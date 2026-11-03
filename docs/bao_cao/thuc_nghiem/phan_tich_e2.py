"""E2: độ ổn định xếp hạng đa tiêu chí (fn_chon_vitri + trọng số của UcChonViTri) giữa 4 bộ trọng số mẫu và so với B2 (chỉ dân cư)."""
import csv, math, statistics as st, sys, io, itertools
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
MAU = {"Cân bằng": [7, 5, 4, 2, 2], "Ưu tiên dân cư": [10, 3, 4, 2, 2], "Ưu tiên công trình": [4, 10, 3, 2, 2],
       "Lấp khoảng trống": [6, 3, 10, 2, 2], "B2 chỉ dân cư": [1, 0, 0, 0, 0]}
TOP, CACH = 5, 400.0      # mặc định của app: 5 đề xuất, cách nhau ≥ 400 m

uv = {}
for r in csv.DictReader(open(sys.argv[1], encoding="utf-8")):
    c = [float(r[k]) for k in ("c_dan", "c_ct", "c_tram", "c_gt", "c_tc")]
    uv.setdefault(r["ma_vung"], []).append((int(r["id"]), float(r["kinhdo"]), float(r["vido"]), c))


def kc(a, b):   # m, xấp xỉ phẳng quanh Hà Nội
    dx = (a[1] - b[1]) * 111320 * math.cos(math.radians(21.03)); dy = (a[2] - b[2]) * 110574
    return math.hypot(dx, dy)


def diem(ds, w):
    t = sum(w)
    return {u[0]: 100 * sum(wi / t * ci for wi, ci in zip(w, u[3])) for u in ds}


def top(ds, d):
    chon = []
    for u in sorted(ds, key=lambda u: (-d[u[0]], u[0])):
        if len(chon) >= TOP or d[u[0]] <= 0:
            break
        if any(kc(u, x) < CACH for x in chon):
            continue
        chon.append(u)
    return chon


def kendall_b(x, y):
    n = len(x); c = dd = tx = ty = 0
    for i in range(n):
        for j in range(i + 1, n):
            a = x[i] - x[j]; b = y[i] - y[j]
            if a == 0 and b == 0:
                continue
            if a == 0: tx += 1
            elif b == 0: ty += 1
            elif a * b > 0: c += 1
            else: dd += 1
    den = math.sqrt((c + dd + tx) * (c + dd + ty))
    return (c - dd) / den if den else float("nan")


def q(xs):
    xs = sorted(xs)
    def p(a):
        i = (len(xs) - 1) * a; lo, hi = math.floor(i), math.ceil(i)
        return xs[lo] + (xs[hi] - xs[lo]) * (i - lo)
    return p(0.25), p(0.5), p(0.75)


def trung(a, b):   # số đề xuất của a có đề xuất của b trong vòng 200 m (trùng vị trí xấp xỉ)
    return sum(1 for u in a if any(kc(u, v) <= 200 for v in b))


ten = list(MAU)
tau = {p: [] for p in itertools.combinations(ten, 2)}
khop = {p: [] for p in itertools.combinations(ten, 2)}
co_dinh_top1 = 0; n_vung = 0; n_uv = []
for m, ds in uv.items():
    if len(ds) < 10:
        continue
    n_vung += 1; n_uv.append(len(ds))
    D = {t: diem(ds, MAU[t]) for t in ten}
    T = {t: top(ds, D[t]) for t in ten}
    if len({T[t][0][0] for t in ten[:4] if T[t]}) == 1:
        co_dinh_top1 += 1
    ids = [u[0] for u in ds]
    # Kendall trên tối đa 400 ứng viên đầu theo id (giới hạn O(n²)); đủ đại diện cho mỗi phường
    sub = ids if len(ids) <= 400 else ids[:: max(1, len(ids) // 400)]
    for a, b in tau:
        tau[(a, b)].append(kendall_b([D[a][i] for i in sub], [D[b][i] for i in sub]))
        if T[a] and T[b]:
            khop[(a, b)].append(trung(T[a], T[b]) / len(T[a]))
print(f"Số phường có ≥ 10 ứng viên: {n_vung}; ứng viên / phường trung vị {q(n_uv)[1]:.0f} [{q(n_uv)[0]:.0f}–{q(n_uv)[2]:.0f}], tổng {sum(n_uv)}")
print(f"Hạng 1 giống nhau ở cả 4 bộ trọng số mẫu: {co_dinh_top1}/{n_vung} phường")
print("\nCặp bộ trọng số | Kendall τ-b trung vị [Q1–Q3] | tỷ lệ đề xuất top-5 trùng (≤ 200 m) trung vị [Q1–Q3]")
for p in tau:
    a1, b1, c1 = q(tau[p]); a2, b2, c2 = q(khop[p])
    print(f"{p[0]} ~ {p[1]} | {b1:.2f} [{a1:.2f}–{c1:.2f}] | {b2:.0%} [{a2:.0%}–{c2:.0%}]")
