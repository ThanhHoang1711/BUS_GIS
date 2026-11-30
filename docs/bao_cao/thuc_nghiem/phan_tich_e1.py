"""Tổng hợp E1 (e1_kq.csv): G (tham lam v2) vs I (độc lập) vs R (ngẫu nhiên, trung vị 30 hạt)."""
import csv, math, statistics as st, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8")))
for r in rows:
    for k in ("k", "hat", "n", "so_ct", "n_ungvien"):
        r[k] = int(r[k])
    for k in ("dan", "diem_ct", "dan_rieng"):
        r[k] = float(r[k])
    r["ms"] = float(r["ms"]) if r["ms"] else None


def q(xs):
    xs = sorted(xs)
    if not xs:
        return (float("nan"),) * 3
    def p(a):
        i = (len(xs) - 1) * a
        lo, hi = math.floor(i), math.ceil(i)
        return xs[lo] + (xs[hi] - xs[lo]) * (i - lo)
    return p(0.25), p(0.5), p(0.75)


def wilcoxon(d):
    """Wilcoxon ký hiệu hạng ghép cặp, xấp xỉ chuẩn có hiệu chỉnh hạng trùng; bỏ cặp hiệu = 0."""
    d = [x for x in d if abs(x) > 1e-9]
    n = len(d)
    if n == 0:
        return n, 0, float("nan"), float("nan")
    a = sorted((abs(x), x) for x in d)
    hang = [0.0] * n
    i = 0
    tie = 0.0
    while i < n:
        j = i
        while j + 1 < n and abs(a[j + 1][0] - a[i][0]) < 1e-9:
            j += 1
        h = (i + j) / 2 + 1
        for t in range(i, j + 1):
            hang[t] = h
        c = j - i + 1
        tie += c ** 3 - c
        i = j + 1
    wp = sum(h for h, (_, x) in zip(hang, a) if x > 0)
    mu = n * (n + 1) / 4
    sd = math.sqrt(n * (n + 1) * (2 * n + 1) / 24 - tie / 48)
    z = (wp - mu) / sd if sd > 0 else float("nan")
    p = math.erfc(abs(z) / math.sqrt(2))
    return n, wp, z, p


vung = {}
for r in rows:
    vung.setdefault((r["ma"], r["k"]), {"G": None, "I": None, "R": []})
    v = vung[(r["ma"], r["k"])]
    if r["cl"] == "R":
        v["R"].append(r)
    else:
        v[r["cl"]] = r
    v["ten"] = r["vung"]

# ---- phường (k = 5)
ph = {m: v for (m, k), v in vung.items() if m != "TP"}
co_uv = {m: v for m, v in ph.items() if v["G"]["n_ungvien"] > 0}
print("Phường: tổng", len(ph), "| có ứng viên", len(co_uv), "| không có ứng viên (đã được phục vụ ≥ 80 % hoặc không có đường đặt được)", len(ph) - len(co_uv))
G = {m: v["G"] for m, v in co_uv.items()}
I = {m: v["I"] for m, v in co_uv.items()}
Rm = {m: st.median(x["dan"] for x in v["R"]) for m, v in co_uv.items()}
Rn = {m: st.median(x["n"] for x in v["R"]) for m, v in co_uv.items()}
Rct = {m: st.median(x["so_ct"] for x in v["R"]) for m, v in co_uv.items()}
for ten, X in (("G", G), ("I", I)):
    print(f"{ten}: Σ dân phủ = {sum(x['dan'] for x in X.values()):,.0f} | Σ trạm = {sum(x['n'] for x in X.values())} | Σ CT chưa PV phủ = {sum(x['so_ct'] for x in X.values())}"
          f" | chồng lấn (Σ riêng / hợp − 1) = {sum(x['dan_rieng'] for x in X.values()) / max(1, sum(x['dan'] for x in X.values())) - 1:.1%}")
print(f"R (trung vị 30 hạt từng phường): Σ dân phủ = {sum(Rm.values()):,.0f} | Σ trạm = {sum(Rn.values()):.0f} | Σ CT = {sum(Rct.values()):.0f}")
for ten, Y in (("I", {m: x["dan"] for m, x in I.items()}), ("R", Rm)):
    d = [G[m]["dan"] - Y[m] for m in co_uv]
    hon = sum(1 for x in d if x > 0.5); bang = sum(1 for x in d if abs(x) <= 0.5); kem = sum(1 for x in d if x < -0.5)
    n, w, z, p = wilcoxon(d)
    print(f"G − {ten} (dân phủ): G hơn {hon} | bằng {bang} | kém {kem} phường; hiệu trung vị [Q1–Q3] = {q(d)[1]:,.0f} [{q(d)[0]:,.0f}–{q(d)[2]:,.0f}];"
          f" Wilcoxon n={n} W+={w:.0f} z={z:.2f} p={p:.2g}")
    if ten == "I":
        dn = [G[m]["n"] - I[m]["n"] for m in co_uv]
        print(f"   số trạm G − I: ít hơn ở {sum(1 for x in dn if x < 0)} phường, bằng {sum(1 for x in dn if x == 0)}, nhiều hơn {sum(1 for x in dn if x > 0)};"
              f" Σ trạm G {sum(G[m]['n'] for m in co_uv)} vs I {sum(I[m]['n'] for m in co_uv)}")
        kem_ds = sorted(((G[m]["dan"] - Y[m], co_uv[m]["ten"], G[m]["n"], I[m]["n"]) for m in co_uv if G[m]["dan"] - Y[m] < -0.5))
        for x in kem_ds:
            print("   G kém I ở:", x[1], f"hiệu {x[0]:,.0f} dân, trạm G {x[2]} / I {x[3]}")
# dân/trạm
for ten, X in (("G", G), ("I", I)):
    v = [X[m]["dan"] / X[m]["n"] for m in co_uv if X[m]["n"] > 0]
    a, b, c = q(v)
    print(f"dân phủ / trạm {ten}: trung vị {b:,.0f} [{a:,.0f}–{c:,.0f}]")
v = [st.median(x["dan"] / x["n"] for x in co_uv[m]["R"] if x["n"] > 0) for m in co_uv if any(x["n"] > 0 for x in co_uv[m]["R"])]
a, b, c = q(v)
print(f"dân phủ / trạm R: trung vị {b:,.0f} [{a:,.0f}–{c:,.0f}]")
ms = [G[m]["ms"] for m in co_uv]
a, b, c = q(ms)
print(f"thời gian fn_ungvien / phường (ms, gồm cả phường có ứng viên): trung vị {b:.0f} [{a:.0f}–{c:.0f}], max {max(ms):.0f}")

# ---- toàn TP
for (m, k), v in sorted(vung.items()):
    if m != "TP":
        continue
    g, i, R = v["G"], v["I"], v["R"]
    rd = q([x["dan"] for x in R]); rn = st.median(x["n"] for x in R); rc = q([x["so_ct"] for x in R])
    print(f"\nTOÀN TP k={k}: ứng viên {g['n_ungvien']}")
    print(f"  G: {g['n']} trạm, dân {g['dan']:,.0f}, CT {g['so_ct']}, chồng lấn {g['dan_rieng'] / max(1, g['dan']) - 1:.1%}, {g['ms'] / 1000:.1f} s")
    print(f"  I: {i['n']} trạm, dân {i['dan']:,.0f}, CT {i['so_ct']}, chồng lấn {i['dan_rieng'] / max(1, i['dan']) - 1:.1%}")
    print(f"  R: {rn:.0f} trạm, dân trung vị {rd[1]:,.0f} [{rd[0]:,.0f}–{rd[2]:,.0f}], CT {rc[1]:.0f} [{rc[0]:.0f}–{rc[2]:.0f}]")
    print(f"  G/I = {g['dan'] / max(1, i['dan']):.2f} ; G/R(trung vị) = {g['dan'] / max(1, rd[1]):.2f}")
