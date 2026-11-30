// Bộ dựng báo cáo NCKH (.docx) theo KHUON_VIET_BAO_CAO_NCKH.md §7.
// Nội dung viết bằng hàm (K) => void; chạy 2 lượt: lượt 1 gom nhãn bảng/hình/công thức + thứ tự trích dẫn, lượt 2 dựng docx.
// Cú pháp trong chuỗi: **đậm**, *nghiêng*, _{chỉ số dưới}, ^{chỉ số trên}, {c:khoa1,khoa2} trích dẫn, {@nhan} số bảng/hình/công thức.
const fs = require('fs'), path = require('path');
const d = require('docx');
const { Paragraph, TextRun, AlignmentType, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
        ImageRun, TabStopType, Tab, PageBreak, Bookmark, PageReference, TableOfContents, Footer, PageNumber, NumberFormat,
        LevelFormat, VerticalAlign, PositionalTab, PositionalTabAlignment, PositionalTabRelativeTo, PositionalTabLeader } = d;

const CM = 567;                       // twip / cm
const RONG_CHU = 15.5;                // cm – vùng chữ
const FONT = 'Times New Roman';

function kichThuocAnh(buf) {
  if (buf[0] === 0x89) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), type: 'png' };
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xC3) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7), type: 'jpg' };
    i += 2 + len;
  }
  throw new Error('không đọc được kích thước ảnh');
}

class Kit {
  constructor(luot, so) { this.luot = luot; this.so = so || { nhan: {}, cite: [] }; this.out = []; this.chuong = 0; this.dem = {}; this.dsBang = []; this.dsHinh = []; this.bm = 0; }

  // ---------------------------------------------------------------- chữ trong đoạn
  runs(s, base = {}) {
    s = String(s);
    // trích dẫn
    s = s.replace(/\{c:([^}]+)\}/g, (_, ks) => {
      const so = ks.split(',').map(k => k.trim()).map(k => {
        let i = this.so.cite.indexOf(k);
        if (this.luot === 1 && i < 0) { this.so.cite.push(k); i = this.so.cite.length - 1; }
        return i + 1;
      }).sort((a, b) => a - b);
      // gộp dãy liên tiếp: [3–5]
      const nhom = []; for (const n of so) { const g = nhom[nhom.length - 1]; if (g && n === g[1] + 1) g[1] = n; else nhom.push([n, n]); }
      return '[' + nhom.map(([a, b]) => b > a + 1 ? `${a}–${b}` : (b > a ? `${a}, ${b}` : `${a}`)).join(', ') + ']';
    });
    s = s.replace(/\{@([\w.-]+)\}/g, (_, k) => this.so.nhan[k] || (this.luot === 2 ? (() => { throw new Error('thiếu nhãn ' + k); })() : '?'));
    s = s.replace(/`/g, '');
    const out = [];
    // nhãn đánh dấu khi viết (khuôn §9) được tô vàng để dễ thấy và dọn trước khi nộp
    const re = /(\[(?:CẦN BỔ SUNG|CẦN KIỂM|NGUỒN MỚI ĐỀ XUẤT|ĐỀ XUẤT ĐỔI CẤU TRÚC|CHÈN HÌNH|KIỂM THỨ TỰ)[^\]]*\]|\*\*[^*]+\*\*|\*[^*]+\*|_\{[^}]*\}|\^\{[^}]*\})/g;
    let last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) out.push(new TextRun({ text: s.slice(last, m.index), ...base }));
      const t = m[0];
      if (t.startsWith('[')) { out.push(new TextRun({ text: t, highlight: 'yellow', ...base })); this.soNhan = (this.soNhan || 0) + 1; }
      else if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
      else if (t.startsWith('*')) out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
      else if (t.startsWith('_{')) out.push(new TextRun({ text: t.slice(2, -1), subScript: true, ...base }));
      else out.push(new TextRun({ text: t.slice(2, -1), superScript: true, ...base }));
      last = m.index + t.length;
    }
    if (last < s.length) out.push(new TextRun({ text: s.slice(last), ...base }));
    return out;
  }

  // ---------------------------------------------------------------- khối
  h1(t, { soChuong } = {}) { if (soChuong !== undefined) { this.chuong = soChuong; } this.out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: this.runs(t) })); }
  h2(t) { this.out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: this.runs(t) })); }
  h3(t) { this.out.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: this.runs(t) })); }
  p(t, o = {}) {
    this.out.push(new Paragraph({ children: this.runs(t), alignment: o.giua ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
      indent: o.khongThut || o.giua ? { firstLine: 0 } : undefined, keepNext: o.giuSau }));
  }
  ds(items, { so = false } = {}) {
    const instance = so ? (this.dsSo = (this.dsSo || 0) + 1) : 0;   // mỗi danh sách số bắt đầu lại từ 1
    for (const it of items) this.out.push(new Paragraph({ children: this.runs(it), numbering: { reference: so ? 'so' : 'gach', level: 0, instance },
      indent: { left: Math.round(1.0 * CM), hanging: Math.round(0.6 * CM), firstLine: 0 } }));
  }
  ngat() { this.out.push(new Paragraph({ children: [new PageBreak()] })); }
  nhan(loai, id) {   // gán số cho bảng / hình / công thức theo chương
    const k = (loai + this.chuong);
    this.dem[k] = (this.dem[k] || 0) + 1;
    const tienTo = this.chuong === 'MĐ' ? 'MĐ.' : this.chuong === 'PL' ? 'PL.' : this.chuong + '.';
    const so = tienTo + this.dem[k];
    if (id) {
      if (this.luot === 1) this.so.nhan[id] = so;
      else if (this.so.nhan[id] !== so) throw new Error(`nhãn ${id} lệch: ${this.so.nhan[id]} vs ${so}`);
    }
    return so;
  }
  chuThich(loai, so, ten) {
    const id = 'bm' + (++this.bm);
    (loai === 'Bảng' ? this.dsBang : this.dsHinh).push({ id, nhan: `${loai} ${so}.`, ten });
    return new Paragraph({ style: 'ChuThich', keepNext: loai === 'Bảng', keepLines: true,
      children: [new Bookmark({ id, children: [new TextRun({ text: `${loai} ${so}.`, bold: true })] }), new TextRun(' '), ...this.runs(ten)] });
  }
  // bảng: cot = [{t:'Tiêu đề', w: tỉ lệ}], hang = [[...]]
  bang(id, ten, cot, hang, { nguon, coChu = 24, canGiua = [] } = {}) {
    const so = this.nhan('b', id);
    this.out.push(this.chuThich('Bảng', so, ten));
    const tong = cot.reduce((a, c) => a + (c.w || 1), 0);
    const rongTong = Math.round(RONG_CHU * CM);
    const ws = cot.map(c => Math.floor(rongTong * (c.w || 1) / tong)); ws[ws.length - 1] += rongTong - ws.reduce((a, b) => a + b, 0);
    const vien = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
    const borders = { top: vien, bottom: vien, left: vien, right: vien };
    // giữ hàng với hàng sau: tiêu đề luôn đi cùng hàng đầu; bảng ngắn (≤ 10 hàng) giữ trọn một trang
    const giu = r => r === 0 || r === 1 || (hang.length <= 10 && r < hang.length);
    const o = (txt, i, dau, r) => new TableCell({
      width: { size: ws[i], type: WidthType.DXA }, borders, verticalAlign: VerticalAlign.CENTER,
      shading: dau ? { type: ShadingType.CLEAR, fill: 'D9D9D9', color: 'auto' } : undefined,
      margins: { top: 40, bottom: 40, left: 90, right: 90 },
      children: String(txt).split('\n').map(dong => new Paragraph({ style: 'TrongBang', keepNext: giu(r),
        alignment: dau || canGiua.includes(i) ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: this.runs(dong, { bold: dau || undefined, size: coChu }) })),
    });
    this.out.push(new Table({ width: { size: rongTong, type: WidthType.DXA }, columnWidths: ws,
      rows: [new TableRow({ tableHeader: true, cantSplit: true, children: cot.map((c, i) => o(c.t, i, true, 0)) }),
             ...hang.map((h, r) => new TableRow({ cantSplit: true, children: h.map((x, i) => o(x, i, false, r + 1)) }))] }));
    if (nguon) this.out.push(new Paragraph({ style: 'ChuThich', alignment: AlignmentType.LEFT, children: this.runs('*Nguồn: ' + nguon + '*') }));
    else this.out.push(new Paragraph({ style: 'SauBang', children: [] }));
  }
  hinh(id, file, ten, rongCm = RONG_CHU) {
    const so = this.nhan('h', id);
    const buf = fs.readFileSync(file);
    const k = kichThuocAnh(buf);
    const w = Math.min(rongCm, RONG_CHU) / 2.54 * 96;
    let h = w * k.h / k.w;
    const hMax = 19 / 2.54 * 96;            // không cao quá ~19 cm
    const ws = h > hMax ? w * hMax / h : w; h = Math.min(h, hMax);
    this.out.push(new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60, line: 240 }, indent: { firstLine: 0 },
      children: [new ImageRun({ type: k.type, data: buf, transformation: { width: Math.round(ws), height: Math.round(h) } })] }));
    this.out.push(this.chuThich('Hình', so, ten));
  }
  // công thức: các phần là chuỗi có cú pháp chữ (biến *nghiêng*)
  ct(id, bieuThuc) {
    const so = this.nhan('c', id);
    this.out.push(new Paragraph({ indent: { firstLine: 0 }, spacing: { before: 60, after: 120 },
      tabStops: [{ type: TabStopType.CENTER, position: Math.round(7.75 * CM) }, { type: TabStopType.RIGHT, position: Math.round(RONG_CHU * CM) }],
      children: [new TextRun({ children: [new Tab()] }), ...this.runs(bieuThuc), new TextRun({ children: [new Tab(), `(${so})`] })] }));
  }
  // danh mục bảng / hình với số trang (PAGEREF tới bookmark chú thích)
  danhMuc(ds) {
    for (const x of ds) this.out.push(new Paragraph({ indent: { left: Math.round(1.6 * CM), hanging: Math.round(1.6 * CM), firstLine: 0 }, alignment: AlignmentType.LEFT, spacing: { after: 60, line: 300 },
      children: [new TextRun({ text: x.nhan + ' ', bold: true }), ...this.runs(x.ten),
        new TextRun({ children: [new PositionalTab({ alignment: PositionalTabAlignment.RIGHT, relativeTo: PositionalTabRelativeTo.MARGIN, leader: PositionalTabLeader.DOT })] }),
        new PageReference(x.id)] }));
  }
}

function styles() {
  const coBan = { run: { font: FONT, size: 26, color: '000000' }, paragraph: { spacing: { line: 360, after: 120 } } };
  return {
    default: { document: { run: { font: FONT, size: 26, color: '000000' } } },
    paragraphStyles: [
      { id: 'Normal', name: 'Normal', run: { font: FONT, size: 26 },
        paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 120 }, indent: { firstLine: CM }, widowControl: true } },
      { id: 'Heading1', name: 'heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 28, bold: true, allCaps: true, color: '000000' },
        paragraph: { alignment: AlignmentType.CENTER, pageBreakBefore: true, keepNext: true, keepLines: true, indent: { firstLine: 0 }, spacing: { before: 0, after: 360, line: 360 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 26, bold: true, color: '000000' },
        paragraph: { alignment: AlignmentType.LEFT, keepNext: true, keepLines: true, indent: { firstLine: 0 }, spacing: { before: 240, after: 120, line: 360 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 26, bold: true, italics: true, color: '000000' },
        paragraph: { alignment: AlignmentType.LEFT, keepNext: true, keepLines: true, indent: { firstLine: 0 }, spacing: { before: 180, after: 120, line: 360 }, outlineLevel: 2 } },
      { id: 'ChuThich', name: 'Caption', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 24 }, paragraph: { alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { before: 60, after: 160, line: 240 } } },
      { id: 'TrongBang', name: 'Trong bang', basedOn: 'Normal', run: { font: FONT, size: 24 },
        paragraph: { indent: { firstLine: 0 }, spacing: { before: 0, after: 0, line: 240 } } },
      { id: 'SauBang', name: 'Sau bang', basedOn: 'Normal', paragraph: { spacing: { before: 0, after: 60, line: 240 }, indent: { firstLine: 0 } } },
      { id: 'TaiLieu', name: 'Tai lieu', basedOn: 'Normal', paragraph: { alignment: AlignmentType.LEFT, indent: { left: CM, hanging: CM, firstLine: 0 }, spacing: { line: 276, after: 80 } } },
    ],
  };
}

const numbering = {
  config: [
    { reference: 'gach', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT }] },
    { reference: 'so', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT }] },
  ],
};

const trangA4 = (pageNumbers) => ({
  page: { size: { width: 11906, height: 16838 }, margin: { top: Math.round(3.5 * CM), bottom: Math.round(3 * CM), left: Math.round(3.5 * CM), right: Math.round(2 * CM), footer: Math.round(1.2 * CM) },
          pageNumbers },
});
const chanTrang = () => ({ default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, children: [new TextRun({ children: [PageNumber.CURRENT], size: 24 })] })] }) });

module.exports = { Kit, styles, numbering, trangA4, chanTrang, CM, FONT, d };
