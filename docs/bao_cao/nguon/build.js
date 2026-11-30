// node build.js  → docs/bao_cao/BaoCao_NCKH_XeBus.docx
const fs = require('fs'), path = require('path');
const { Kit, styles, numbering, trangA4, chanTrang, CM, d } = require('./kit');
const { Document, Packer, Paragraph, TextRun, AlignmentType, TableOfContents, NumberFormat, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle } = d;
const TL = require('./tai_lieu');
const H = f => path.join(__dirname, '..', 'hinh', f);
const RA = path.join(__dirname, '..', 'BaoCao_NCKH_XeBus.docx');
const phan = ['mo_dau', 'chuong1', 'chuong2', 'chuong3', 'ket_luan'].map(f => require('./' + f));
const phuLuc = require('./phu_luc');

// Thứ tự theo khuôn §2: thân bài → Tài liệu tham khảo → Phụ lục
function than(K, tltk) {
  for (const f of phan) f(K, H);
  if (tltk) tltk(K);
  phuLuc(K, H);
}

// ---- lượt 1: gom nhãn + thứ tự trích dẫn
const K1 = new Kit(1); than(K1);
const so = K1.so;
for (const k of so.cite) if (!TL[k]) throw new Error('thiếu tài liệu ' + k);
const chuaTrich = Object.keys(TL).filter(k => !so.cite.includes(k));
if (chuaTrich.length) console.log('Tài liệu chưa được trích (không đưa vào danh mục):', chuaTrich.join(', '));

// ---- lượt 2
const K = new Kit(2, so);
// tài liệu tham khảo (cùng vùng đánh số với thân bài), đặt trước Phụ lục
than(K, Kt => {
  Kt.h1('Tài liệu tham khảo');
  so.cite.forEach((k, i) => Kt.out.push(new Paragraph({ style: 'TaiLieu', children: [new TextRun(`[${i + 1}] `), ...Kt.runs(TL[k])] })));
});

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
const doan = t => new Paragraph({ children: K.runs(t) });
const phai = (t, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, indent: { left: Math.round(8 * CM), firstLine: 0 }, spacing: { before: o.tr || 0, after: 60 },
  children: [new TextRun({ text: t, bold: o.b, italics: o.i })] });
const camDoan = [tieuDe('LỜI CAM ĐOAN'),
  doan('Nhóm xin cam đoan đề tài "Xây dựng hệ thống GIS hỗ trợ quản lý, phân tích và thiết lập trạm xe buýt trên địa bàn thành phố Hà Nội" là công trình nghiên cứu của nhóm, được thực hiện dưới sự hướng dẫn của thầy Nguyễn Sách Thành.'),
  doan('Các số liệu và kết quả trình bày trong báo cáo được nhóm tính toán, đo đạc trên dữ liệu và môi trường mô tả ở Chương 3, có thể chạy lại để kiểm tra, và chưa được công bố trong bất kỳ công trình nào khác. Những phần dữ liệu là ước tính hoặc do hệ thống sinh ra đều được ghi rõ là ước tính hoặc dữ liệu mẫu. Các tài liệu, số liệu và kết quả của tác giả khác được sử dụng trong báo cáo đều được trích dẫn và ghi nguồn đầy đủ trong danh mục tài liệu tham khảo.'),
  doan('Nếu phát hiện có bất kỳ sự gian lận nào, nhóm xin hoàn toàn chịu trách nhiệm về nội dung báo cáo của mình.'),
  phai('Hà Nội, ngày … tháng … năm 2026', { i: true, tr: 360 }), phai('Đại diện nhóm thực hiện', { b: true }), phai('(Ký và ghi rõ họ tên)', { i: true }),
  new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 360 }, children: [new TextRun({ text: 'LỜI CẢM ƠN', bold: true, size: 28 })] }),
  doan('Để hoàn thành đề tài này, nhóm đã nhận được nhiều sự giúp đỡ quý báu. Trước hết, nhóm xin bày tỏ lòng biết ơn sâu sắc tới thầy Nguyễn Sách Thành, người đã trực tiếp hướng dẫn nhóm từ khi hình thành ý tưởng, qua giai đoạn khảo sát, phân tích, thiết kế hệ thống cho tới khi cài đặt và hoàn thiện báo cáo. Những góp ý của thầy về cách đặt vấn đề, cách tổ chức dữ liệu và cách đánh giá kết quả đã giúp nhóm định hướng rõ ràng và tránh được nhiều sai sót.'),
  doan('Nhóm xin chân thành cảm ơn Ban Giám hiệu Nhà trường, Ban Chủ nhiệm Khoa cùng các thầy cô trong Khoa đã truyền đạt cho nhóm những kiến thức nền tảng về hệ thống thông tin, cơ sở dữ liệu và hệ thống thông tin địa lý, đồng thời tạo điều kiện để nhóm được tham gia nghiên cứu khoa học sinh viên.'),
  doan('Nhóm cũng xin cảm ơn cộng đồng OpenStreetMap đã xây dựng và chia sẻ nguồn dữ liệu bản đồ mở, cùng các cộng đồng phát triển PostgreSQL, PostGIS, pgRouting và MapWinGIS, những phần mềm mã nguồn mở mà hệ thống của đề tài được xây dựng trên đó.'),
  doan('Cuối cùng, nhóm xin gửi lời cảm ơn tới gia đình và bạn bè đã luôn động viên, ủng hộ nhóm trong suốt quá trình học tập và thực hiện đề tài.'),
  doan('Do thời gian và kiến thức còn hạn chế, báo cáo khó tránh khỏi thiếu sót. Nhóm rất mong nhận được ý kiến đóng góp của các thầy cô và các bạn để đề tài được hoàn thiện hơn.'),
  phai('Nhóm xin chân thành cảm ơn!', { b: true, tr: 240 }), phai('Hà Nội, ngày … tháng … năm 2026', { i: true, tr: 120 }), phai('Nhóm thực hiện', { b: true })];
const mucLuc = [new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, indent: { firstLine: 0 }, spacing: { after: 240 }, children: [new TextRun({ text: 'MỤC LỤC', bold: true, size: 28 })] }),
  new TableOfContents('Mục lục', { hyperlink: true, headingStyleRange: '1-3' })];
// chữ viết tắt
const VT = [['AHP', 'Phương pháp phân tích thứ bậc (Analytic Hierarchy Process)'], ['BFD', 'Sơ đồ phân rã chức năng (Business Function Diagram)'],
  ['CSDL', 'Cơ sở dữ liệu'], ['DFD', 'Sơ đồ luồng dữ liệu (Data Flow Diagram)'], ['ERD', 'Mô hình thực thể liên kết (Entity Relationship Diagram)'],
  ['GIS', 'Hệ thống thông tin địa lý (Geographic Information System)'], ['KDC', 'Khu dân cư'], ['MCLP', 'Bài toán phủ cực đại (Maximal Covering Location Problem)'],
  ['OSM', 'OpenStreetMap'], ['QL, KH, QTV', 'Người quản lý, Khách hàng, Quản trị viên (nhóm người dùng)'], ['RBAC', 'Phân quyền dựa trên vai trò (Role-Based Access Control)'],
  ['RQ', 'Câu hỏi nghiên cứu (Research Question)'], ['SRID', 'Mã hệ quy chiếu không gian (Spatial Reference Identifier)'], ['UTM', 'Phép chiếu Mercator ngang phổ quát'],
  ['WKT', 'Dạng văn bản của hình học (Well-Known Text)'], ['EPSG', 'Bộ mã hệ quy chiếu của European Petroleum Survey Group (vd EPSG:4326)'], ['OGC', 'Hiệp hội Không gian địa lý mở (Open Geospatial Consortium)'],
  ['TCQSM', 'Sổ tay năng lực và chất lượng dịch vụ vận tải công cộng (Transit Capacity and Quality of Service Manual)']].sort((a, b) => a[0].localeCompare(b[0]));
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
