// Sinh các hình biểu đồ / sơ đồ cho báo cáo (HTML + SVG) → chụp PNG bằng Edge headless.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const RA = path.join(__dirname, '..', 'hinh'); fs.mkdirSync(RA, { recursive: true });
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const FONT = "'Segoe UI', Arial, sans-serif";
const MAU = { G: '#0F766E', I: '#94A3B8', R: '#F59E0B', chu: '#0F172A', mo: '#475569', luoi: '#E2E8F0' };
const so = n => Math.round(n).toLocaleString('vi-VN').replace(/\./g, ' ');

function trang(ten, w, h, svg) {
  const html = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}svg{display:block;font-family:${FONT}}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${svg}</svg>`;
  const f = path.join(RA, ten + '.html'); fs.writeFileSync(f, html);
  execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${w},${h}`, `--screenshot=${path.join(RA, ten + '.png')}`, 'file:///' + f.replace(/\\/g, '/')], { stdio: 'ignore' });
  console.log('hinh', ten);
}
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.c || 13}" fill="${o.m || MAU.chu}" text-anchor="${o.a || 'start'}" font-weight="${o.b ? 600 : 400}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${s}</text>`;

// ---------- Hình E1a: toàn TP, dân chưa PV được phủ (k = 10, 20) – G, I, R (trung vị + Q1–Q3)
(() => {
  const d = [{ k: 10, G: 131451, I: 107752, R: [11712, 15626, 22606] }, { k: 20, G: 222108, I: 152934, R: [37507, 40685, 56209] }];
  const W = 760, H = 380, x0 = 90, y0 = 40, ch = 270, cw = 620, max = 250000;
  let s = '';
  for (let v = 0; v <= max; v += 50000) {
    const y = y0 + ch - v / max * ch;
    s += `<line x1="${x0}" x2="${x0 + cw}" y1="${y}" y2="${y}" stroke="${MAU.luoi}"/>` + t(x0 - 8, y + 4, so(v), { a: 'end', c: 12, m: MAU.mo });
  }
  s += t(22, y0 + ch / 2, 'Dân chưa được phục vụ được phủ thêm (người)', { r: -90, a: 'middle', c: 12, m: MAU.mo });
  const nhom = cw / 2, bw = 62;
  d.forEach((g, i) => {
    const cx = x0 + nhom * i + nhom / 2;
    [['G', g.G], ['I', g.I], ['R', g.R[1]]].forEach(([cl, v], j) => {
      const x = cx + (j - 1.5) * (bw + 10) + 5, h = v / max * ch, y = y0 + ch - h;
      const yNhan = cl === 'R' ? Math.min(y, y0 + ch - g.R[2] / max * ch) : y;
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="${MAU[cl]}" rx="2"/>` + t(x + bw / 2, yNhan - 6, so(v), { a: 'middle', c: 12, b: cl === 'G' });
      if (cl === 'R') {
        const yq1 = y0 + ch - g.R[0] / max * ch, yq3 = y0 + ch - g.R[2] / max * ch, xm = x + bw / 2;
        s += `<line x1="${xm}" x2="${xm}" y1="${yq1}" y2="${yq3}" stroke="${MAU.chu}" stroke-width="1.5"/><line x1="${xm - 8}" x2="${xm + 8}" y1="${yq1}" y2="${yq1}" stroke="${MAU.chu}"/><line x1="${xm - 8}" x2="${xm + 8}" y1="${yq3}" y2="${yq3}" stroke="${MAU.chu}"/>`;
      }
    });
    s += t(cx, y0 + ch + 24, `k = ${g.k} trạm mới`, { a: 'middle', c: 14, b: true });
  });
  s += `<line x1="${x0}" x2="${x0 + cw}" y1="${y0 + ch}" y2="${y0 + ch}" stroke="${MAU.mo}"/>`;
  [['G', 'G – tham lam theo phủ (đề xuất)'], ['I', 'I – chấm điểm độc lập'], ['R', 'R – ngẫu nhiên (trung vị, vạch Q1–Q3)']].forEach(([cl, ten], i) => {
    const x = x0 + 10 + i * 215; s += `<rect x="${x}" y="${H - 22}" width="14" height="14" fill="${MAU[cl]}" rx="2"/>` + t(x + 20, H - 10, ten, { c: 12 });
  });
  trang('e1_toantp', W, H, s);
})();

// ---------- Hình E1b: 109 phường (k = 5): Σ dân phủ, Σ trạm dùng, tỷ lệ chồng lấn
(() => {
  const W = 760, H = 300;
  const cot = [
    { ten: 'Tổng dân được phủ thêm (người)', v: { G: 954279, I: 883218, R: 676455 }, max: 1000000, f: so },
    { ten: 'Tổng số trạm đã đặt', v: { G: 366, I: 421, R: 415 }, max: 450, f: so },
    { ten: 'Chồng lấn vùng phủ (%)', v: { G: 13.7, I: 35.9 }, max: 40, f: v => v.toFixed(1).replace('.', ',') + ' %' },
  ];
  let s = '';
  cot.forEach((c, i) => {
    const x0 = 30 + i * 245, y0 = 50, ch = 190, bw = 56;
    s += t(x0 + 100, 28, c.ten, { a: 'middle', c: 13, b: true });
    Object.entries(c.v).forEach(([cl, v], j) => {
      const h = v / c.max * ch, x = x0 + 12 + j * (bw + 14), y = y0 + ch - h;
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="${MAU[cl]}" rx="2"/>` + t(x + bw / 2, y - 6, c.f(v), { a: 'middle', c: 12, b: cl === 'G' }) + t(x + bw / 2, y0 + ch + 18, cl, { a: 'middle', c: 13, b: true });
    });
    s += `<line x1="${x0}" x2="${x0 + 215}" y1="${y0 + ch}" y2="${y0 + ch}" stroke="${MAU.mo}"/>`;
  });
  s += t(30, H - 12, 'G: tham lam theo phủ · I: chấm điểm độc lập · R: ngẫu nhiên (tổng các trung vị từng phường). Chồng lấn = Σ dân phủ riêng từng trạm ÷ dân phủ của cả bộ − 1.', { c: 11, m: MAU.mo });
  trang('e1_phuong', W, H, s);
})();

// ---------- Hình E2: ma trận Kendall τ-b (trung vị) và tỷ lệ trùng top-5
(() => {
  const ten = ['Cân bằng', 'Ưu tiên dân cư', 'Ưu tiên công trình', 'Lấp khoảng trống', 'B2: chỉ dân cư'];
  const tau = [[1, .92, .84, .91, .68], [.92, 1, .75, .92, .77], [.84, .75, 1, .74, .51], [.91, .92, .74, 1, .71], [.68, .77, .51, .71, 1]];
  const top = [[1, 1, .8, 1, .8], [1, 1, .6, 1, .8], [.8, .6, 1, .8, .4], [1, 1, .8, 1, .8], [.8, .8, .4, .8, 1]];
  const W = 900, H = 372, o = 52;
  const mau = v => { const a = Math.max(0, Math.min(1, (v - .4) / .6)); const l = 96 - a * 62; return `hsl(174,${40 + a * 40}%,${l}%)`; };
  let s = '';
  [[tau, '(a) Kendall τ-b giữa hai cách xếp hạng (trung vị 125 phường)', v => v.toFixed(2).replace('.', ',')],
   [top, '(b) Tỷ lệ 5 vị trí đề xuất trùng nhau (≤ 200 m, trung vị)', v => Math.round(v * 100) + ' %']].forEach(([m, tieu, f], k) => {
    const x0 = 140 + k * 440, y0 = 50;
    s += t(x0 - 120, 22, tieu, { c: 13, b: true });
    ten.forEach((n, i) => {
      s += t(x0 - 8, y0 + i * o + o / 2 + 4, n, { a: 'end', c: 11 });
      if (k === 0 || true) s += t(x0 + i * o + o / 2, y0 + 5 * o + 14, ['CB', 'ƯTDC', 'ƯTCT', 'LKT', 'B2'][i], { a: 'middle', c: 11, m: MAU.mo });
      ten.forEach((_, j) => {
        const v = m[i][j];
        s += `<rect x="${x0 + j * o}" y="${y0 + i * o}" width="${o - 2}" height="${o - 2}" fill="${i === j ? '#F1F5F9' : mau(v)}"/>`;
        if (i !== j) s += t(x0 + j * o + o / 2 - 1, y0 + i * o + o / 2 + 4, f(v), { a: 'middle', c: 12, m: v > .8 ? '#fff' : MAU.chu, b: true });
      });
    });
  });
  s += t(20, H - 8, 'Viết tắt cột: CB = Cân bằng, ƯTDC = Ưu tiên dân cư, ƯTCT = Ưu tiên công trình, LKT = Lấp khoảng trống, B2 = chỉ tiêu chí dân cư. Ô càng đậm càng giống nhau.', { c: 11, m: MAU.mo });
  trang('e2_matran', W, H, s);
})();

// ---------- Hình 2.x: kiến trúc hệ thống
(() => {
  const W = 720, H = 560;
  const hop = (x, y, w, h, tieu, dong, nen = '#F8FAFC', vien = '#94A3B8') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${nen}" stroke="${vien}" stroke-width="1.5"/>` + t(x + 12, y + 24, tieu, { c: 16, b: true }) +
    dong.map((d, i) => t(x + 12, y + 48 + i * 20, d, { c: 14, m: MAU.chu })).join('');
  const mui = (x1, y1, x2, y2, nhan) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MAU.chu}" stroke-width="1.6" marker-end="url(#m)"/>` + (nhan ? t((x1 + x2) / 2 + 8, (y1 + y2) / 2 + 4, nhan, { c: 13, m: MAU.chu }) : '');
  let s = `<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="${MAU.chu}"/></marker></defs>`;
  s += hop(10, 10, 700, 150, 'Ứng dụng máy tính để bàn – C# WinForms (.NET 4.7.2)', [
    'Đăng nhập (WPF), Tổng quan, Bản đồ, Trạm, Tuyến, Thiếu trạm,',
    'Đề xuất trạm, Chọn vị trí đa tiêu chí, Thống kê – Excel, Quản trị',
    'Bản đồ: MapWinGIS 4.9 x64 (lớp nạp từ WKT, EPSG:3857)',
    'Phân quyền mức ứng dụng theo nhóm người dùng'], '#F0FDFA', '#0F766E');
  s += hop(10, 240, 440, 190, 'PostgreSQL 17 + PostGIS 3.5 + pgRouting', [
    'public (chỉ đọc): dữ liệu gốc OSM',
    'xebus: 12 bảng nghiệp vụ + tuyen_tram,',
    '          6 bảng bảo mật',
    'Hàm phân tích (UTM 48N): phục vụ, thiếu trạm,',
    '  đề xuất v2, chọn vị trí, thống kê, định tuyến'], '#F8FAFC');
  s += hop(480, 240, 230, 110, 'Máy chủ tile cục bộ', ['127.0.0.1:&lt;cổng&gt;', 'lấy tile HTTPS, đệm', 'trên đĩa']);
  s += hop(480, 380, 230, 170, 'Dữ liệu đầu vào', ['OpenStreetMap: trạm,', 'đường, nhà, sử dụng', 'đất, thuỷ hệ', 'Shapefile phường/xã,', 'công trình']);
  s += mui(230, 160, 230, 238, 'Npgsql, truy vấn có tham số');
  s += mui(595, 160, 595, 238, 'HTTP');
  s += mui(478, 405, 453, 405, '') + t(458, 398, 'nạp', { c: 12, m: MAU.chu, a: 'start' }).replace('x="458"', 'x="452"');
  trang('kien_truc', W, H, s);
})();

// ---------- Hình 2.x: quy trình đề xuất trạm (v2)
(() => {
  const buoc = [
    ['1. Chọn vùng', 'phường/xã, vùng vẽ hoặc toàn TP'],
    ['2. Phần KDC chưa được phục vụ', 'KDC trừ hợp vòng r quanh trạm (tỷ lệ phủ < ngưỡng)'],
    ['3. Công trình chưa được phục vụ', 'không có trạm trong bán kính r; điểm = trọng số × ưu tiên'],
    ['4. Sinh ứng viên', 'mỗi 150 m dọc đường đặt được trạm; KDC xa đường: điểm đại diện'],
    ['5. Loại ứng viên', '< 300 m tới trạm cũ; trên mặt nước, hầm, cầu vượt, dẫn cầu'],
    ['6. Chấm điểm', 'điểm = 3 × dân mới / 1 000 + Σ điểm công trình mới (2.4)'],
    ['7. Chọn ứng viên điểm cao nhất', 'đưa vào danh sách đề xuất'],
    ['8. Trừ phần đã phủ', 'cắt vòng r khỏi KDC, xoá công trình đã phủ, loại ứng viên < 300 m'],
  ];
  const W = 700, h = 56, g = 14, H = 30 + buoc.length * (h + g) + 10;
  let s = `<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="${MAU.mo}"/></marker></defs>`;
  buoc.forEach(([a, b], i) => {
    const y = 20 + i * (h + g), lap = i >= 5;
    s += `<rect x="10" y="${y}" width="560" height="${h}" rx="8" fill="${lap ? '#F0FDFA' : '#F8FAFC'}" stroke="${lap ? '#0F766E' : '#94A3B8'}" stroke-width="1.5"/>` +
      t(24, y + 23, a, { c: 16, b: true }) + t(24, y + 45, b, { c: 13.5, m: MAU.chu });
    if (i < buoc.length - 1) s += `<line x1="290" y1="${y + h}" x2="290" y2="${y + h + g - 1}" stroke="${MAU.chu}" stroke-width="1.5" marker-end="url(#m)"/>`;
  });
  const y6 = 20 + 5 * (h + g) + h / 2, y8 = 20 + 7 * (h + g) + h / 2;
  s += `<path d="M570,${y8} H600 V${y6} H572" fill="none" stroke="${MAU.G}" stroke-width="1.8" marker-end="url(#m)"/>` +
    t(608, (y6 + y8) / 2 - 8, 'lặp tới', { c: 14, m: MAU.G, b: true }) + t(608, (y6 + y8) / 2 + 10, 'khi đủ k', { c: 14, m: MAU.G, b: true }) + t(608, (y6 + y8) / 2 + 28, 'hoặc ≤ 0,05', { c: 14, m: MAU.G, b: true });
  trang('quy_trinh_dexuat', W, H, s);
})();
