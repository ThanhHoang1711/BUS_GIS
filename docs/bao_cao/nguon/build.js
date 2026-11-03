// node build.js  → docs/bao_cao/BaoCao_NCKH_XeBus.docx
const fs = require('fs'), path = require('path');
const { Kit, styles, numbering, trangA4, chanTrang, CM, d } = require('./kit');
const { Document, Packer, Paragraph, TextRun, AlignmentType, TableOfContents, NumberFormat, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle } = d;
const TL = require('./tai_lieu');
const H = f => path.join(__dirname, '..', 'hinh', f);
const RA = path.join(__dirname, '..', 'BaoCao_NCKH_XeBus.docx');
const phan = ['mo_dau', 'chuong1', 'chuong2', 'chuong3', 'ket_luan', 'phu_luc'].map(f => require('./' + f));

function than(K) {
  for (const f of phan) f(K, H);
}

// ---- lượt 1: gom nhãn + thứ tự trích dẫn
const K1 = new Kit(1); than(K1);
const so = K1.so;
for (const k of so.cite) if (!TL[k]) throw new Error('thiếu tài liệu ' + k);
const chuaTrich = Object.keys(TL).filter(k => !so.cite.includes(k));
if (chuaTrich.length) console.log('Tài liệu chưa được trích (không đưa vào danh mục):', chuaTrich.join(', '));

// ---- lượt 2
const K = new Kit(2, so); than(K);
// tài liệu tham khảo (cùng vùng đánh số với thân bài)
K.h1('Tài liệu tham khảo');
K.p('`[CẦN KIỂM: danh mục do người viết đề xuất từ các tài liệu kinh điển; nhóm cần đối chiếu từng mục với bản gốc (tác giả, năm, tên, tập, trang, DOI) trước khi nộp và bổ sung tài liệu tiếng Việt cho mục 1.2.2]`', { khongThut: true });
so.cite.forEach((k, i) => K.out.push(new Paragraph({ style: 'TaiLieu', children: [new TextRun(`[${i + 1}] `), ...K.runs(TL[k])] })));

// ---- phần đầu (bìa, cam đoan, cảm ơn, mục lục, danh mục)
const P = (t, o = {}) => new Paragraph({ alignment: o.a ?? AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { before: o.tr || 0, after: o.sau ?? 120, line: o.dong || 300 },
  children: K.runs(t, { bold: o.b, size: o.c, allCaps: o.hoa }) });
const bia = [
  P('[CẦN BỔ SUNG: TÊN TRƯỜNG]', { b: true, c: 28 }), P('[CẦN BỔ SUNG: TÊN KHOA]', { b: true, c: 26, sau: 1600 }),
  P('BÁO CÁO TỔNG KẾT', { b: true, c: 28 }), P('ĐỀ TÀI NGHIÊN CỨU KHOA HỌC SINH VIÊN', { b: true, c: 28, sau: 900 }),
  P('XÂY DỰNG HỆ THỐNG GIS HỖ TRỢ QUẢN LÝ, PHÂN TÍCH VÀ THIẾT LẬP TRẠM XE BUÝT TRÊN ĐỊA BÀN THÀNH PHỐ HÀ NỘI', { b: true, c: 32, dong: 400, sau: 200 }),
  P('[CẦN KIỂM: tên đề tài theo phiếu đã duyệt]', { c: 24, sau: 1600 }),
  P('Nhóm thực hiện: Nhóm 5 – [CẦN BỔ SUNG: họ tên, mã sinh viên, lớp của các thành viên]', { c: 26, a: AlignmentType.LEFT }),
  P('Giảng viên hướng dẫn: thầy Nguyễn Sách Thành', { c: 26, a: AlignmentType.LEFT, sau: 2400 }),
  P('Hà Nội, 2026', { b: true, c: 26 }),
];
const tieuDe = t => new Paragraph({ alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 360 }, children: [new TextRun({ text: t, bold: true, size: 28 })] });
const camDoan = [tieuDe('LỜI CAM ĐOAN'), new Paragraph({ children: K.runs('`[CẦN BỔ SUNG: lời cam đoan theo mẫu của trường]`') }),
  new Paragraph({ children: [new TextRun({ text: '', break: 1 })] }), tieuDe('LỜI CẢM ƠN'),
  new Paragraph({ children: K.runs('Nhóm xin chân thành cảm ơn thầy Nguyễn Sách Thành đã hướng dẫn nhóm trong suốt quá trình thực hiện đề tài. `[CẦN BỔ SUNG: lời cảm ơn đầy đủ]`') })];
const mucLuc = [new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 240 }, children: [new TextRun({ text: 'MỤC LỤC', bold: true, size: 28 })] }),
  new TableOfContents('Mục lục', { hyperlink: true, headingStyleRange: '1-3' })];
// chữ viết tắt
const VT = [['AHP', 'Phương pháp phân tích thứ bậc (Analytic Hierarchy Process)'], ['BFD', 'Sơ đồ phân rã chức năng (Business Function Diagram)'],
  ['CSDL', 'Cơ sở dữ liệu'], ['DFD', 'Sơ đồ luồng dữ liệu (Data Flow Diagram)'], ['ERD', 'Mô hình thực thể liên kết (Entity Relationship Diagram)'],
  ['GIS', 'Hệ thống thông tin địa lý (Geographic Information System)'], ['KDC', 'Khu dân cư'], ['MCLP', 'Bài toán phủ cực đại (Maximal Covering Location Problem)'],
  ['OSM', 'OpenStreetMap'], ['QL, KH, QTV', 'Người quản lý, Khách hàng, Quản trị viên (nhóm người dùng)'], ['RBAC', 'Phân quyền dựa trên vai trò (Role-Based Access Control)'],
  ['RQ', 'Câu hỏi nghiên cứu (Research Question)'], ['SRID', 'Mã hệ quy chiếu không gian (Spatial Reference Identifier)'], ['UTM', 'Phép chiếu Mercator ngang phổ quát'],
  ['WKT', 'Dạng văn bản của hình học (Well-Known Text)']];
const Kvt = new Kit(2, so); Kvt.chuong = 'VT';
Kvt.out.push(new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 240 }, children: [new TextRun({ text: 'DANH MỤC CHỮ VIẾT TẮT', bold: true, size: 28 })] }));
const vien = { style: BorderStyle.SINGLE, size: 4, color: '000000' }, bd = { top: vien, bottom: vien, left: vien, right: vien };
const w1 = Math.round(3.2 * CM), w2 = Math.round(15.5 * CM) - w1;
Kvt.out.push(new Table({ width: { size: w1 + w2, type: WidthType.DXA }, columnWidths: [w1, w2], rows: VT.map(([a, b]) => new TableRow({ children: [
  new TableCell({ width: { size: w1, type: WidthType.DXA }, borders: bd, children: [new Paragraph({ style: 'TrongBang', children: [new TextRun({ text: a, bold: true, size: 24 })] })] }),
  new TableCell({ width: { size: w2, type: WidthType.DXA }, borders: bd, children: [new Paragraph({ style: 'TrongBang', children: [new TextRun({ text: b, size: 24 })] })] })] })) }));
const dm = (ten, ds) => { const Kd = new Kit(2, so); Kd.out.push(new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 240 }, children: [new TextRun({ text: ten, bold: true, size: 28 })] })); Kd.danhMuc(ds); return Kd.out; };

const doc = new Document({
  creator: 'Nhóm 5', title: 'Báo cáo NCKH – Hệ thống GIS hỗ trợ quản lý, phân tích, thiết lập trạm xe buýt Hà Nội',
  features: { updateFields: true }, styles: styles(), numbering,
  sections: [
    { properties: trangA4(), children: bia },
    { properties: { ...trangA4({ start: 1, formatType: NumberFormat.LOWER_ROMAN }) }, footers: chanTrang(),
      children: [...camDoan, ...mucLuc, ...Kvt.out, ...dm('DANH MỤC BẢNG', K.dsBang), ...dm('DANH MỤC HÌNH', K.dsHinh)] },
    { properties: { ...trangA4({ start: 1, formatType: NumberFormat.DECIMAL }) }, footers: chanTrang(), children: K.out },
  ],
});
Packer.toBuffer(doc).then(b => {
  fs.writeFileSync(RA, b);
  console.log('XONG', RA, (b.length / 1e6).toFixed(1) + ' MB', '| bảng', K.dsBang.length, '| hình', K.dsHinh.length, '| tài liệu', so.cite.length, '| nhãn cần xử lý', K.soNhan || 0);
});
