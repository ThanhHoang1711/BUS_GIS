const fs = require('fs'), path = require('path');
module.exports = (K, H) => {
const PL = JSON.parse(fs.readFileSync(path.join(__dirname, 'phu_luc.json'), 'utf8'));
K.chuong = 'PL';
K.h1('Phụ lục');

K.h2('Phụ lục A. Mô hình dữ liệu và đặc tả dữ liệu theo bản cài đặt');
K.p('Hai sơ đồ trung gian của quá trình chuyển đổi mô hình dữ liệu và mô hình quan hệ được giữ từ báo cáo thiết kế {c:nhom5} (Hình {@h_erdkd}, {@h_erdhc}, {@h_rm}). Bảng {@b_dacta} trở đi đặc tả các bảng theo bản cài đặt thật trong lược đồ "xebus", trích tự động từ danh mục hệ thống của PostgreSQL; cột "Ràng buộc" ghi khoá chính (PK), khoá ngoại (FK) và duy nhất (UQ).');
K.hinh('h_erdkd', H('word_image9.jpeg'), 'Sơ đồ ERD kinh điển (nguồn: báo cáo thiết kế của nhóm)');
K.hinh('h_erdhc', H('word_image10.jpeg'), 'Sơ đồ ERD hạn chế (nguồn: báo cáo thiết kế của nhóm)');
K.hinh('h_rm', H('word_image13.jpeg'), 'Mô hình quan hệ (nguồn: báo cáo thiết kế của nhóm)');
const TEN = {
  tuyenbuyt: 'B01. Tuyến buýt', doanduong: 'B02. Đoạn đường', quanhuyen: 'B03. Quận/huyện (không dùng)', phuongxa: 'B04. Phường/xã', loaitram: 'B05. Loại trạm',
  trambuyt: 'B06. Trạm buýt', ctpvkhudancu: 'B06.1. Chi tiết phục vụ khu dân cư', ctpvcongtrinh: 'B06.2. Chi tiết phục vụ công trình', phuongtien: 'B07. Phương tiện',
  khudancu: 'B08. Khu dân cư', congtrinh: 'B09. Công trình', loaicongtrinh: 'B10. Loại công trình', n_ngdung: 'B11. Nhóm người dùng', quyen_nnd: 'B11.1. Quyền của nhóm',
  quyen: 'B12. Quyền', nguoidung: 'B13. Người dùng', ls_dnhap: 'B14. Lịch sử đăng nhập', saoluu: 'B15. Sao lưu', tuyen_tram: 'Bổ sung. Trạm trên tuyến (thứ tự)',
};
const thuTu = ['tuyenbuyt', 'doanduong', 'quanhuyen', 'phuongxa', 'loaitram', 'trambuyt', 'ctpvkhudancu', 'ctpvcongtrinh', 'phuongtien', 'khudancu', 'congtrinh', 'loaicongtrinh', 'tuyen_tram',
               'n_ngdung', 'quyen_nnd', 'quyen', 'nguoidung', 'ls_dnhap', 'saoluu'];
const kieu = k => k.replace('character varying', 'varchar').replace('timestamp without time zone', 'timestamp').replace('timestamp with time zone', 'timestamptz')
                   .replace('double precision', 'float8').replace('geometry', 'geometry (4326)');
thuTu.forEach((t, i) => {
  const b = PL.bang.find(x => x.bang === t); if (!b) return;
  K.bang(i === 0 ? 'b_dacta' : null, `${TEN[t]} – bảng "${t}"`, [{ t: 'Cột', w: 2.2 }, { t: 'Kiểu dữ liệu', w: 2.4 }, { t: 'Rỗng', w: 0.9 }, { t: 'Ràng buộc', w: 1.2 }],
    b.cot.map(c => [c[0], kieu(c[1]), c[2] === 'YES' ? 'có' : 'không', c[3] || '']), { canGiua: [2, 3], coChu: 21 });
});

K.h2('Phụ lục B. Danh sách quyền theo nhóm người dùng');
K.p('Bảng {@b_dsquyen} liệt kê 25 quyền đang có trong CSDL, mã chức năng ứng dụng kiểm tra và các nhóm được cấp.');
K.bang('b_dsquyen', 'Quyền theo chức năng và nhóm được cấp', [{ t: 'Mã chức năng', w: 2.2 }, { t: 'Thao tác', w: 1 }, { t: 'Tên quyền', w: 3.4 }, { t: 'Nhóm được cấp', w: 2.4 }],
  PL.quyen.map(q => [q[0], q[1], q[2].replace('xe tối ưu', 'xe tối ưu (tên gốc trong thiết kế)'), q[3] || '–']), { coChu: 21 });

K.h2('Phụ lục C. Danh mục màn hình của ứng dụng');
K.bang('b_manhinh', 'Màn hình và quyền cần có', [{ t: 'Màn hình', w: 2.4 }, { t: 'Chức năng chính', w: 4.4 }, { t: 'Nhóm dùng', w: 1.8 }], [
  ['Đăng nhập / Đăng ký', 'Đăng nhập, vào với tư cách khách, đăng ký tài khoản chờ duyệt', 'Mọi người'],
  ['Tổng quan', 'Chỉ tiêu toàn mạng, trạm theo phường/xã, phường cần chú ý, trạm cập nhật gần đây', 'Mọi nhóm'],
  ['Bản đồ GIS', 'Lớp bản đồ, chọn đối tượng, đo dài/diện tích, xuất ảnh, đổi bản đồ nền', 'Mọi nhóm'],
  ['Trạm xe buýt', 'Xem, tra cứu theo thuộc tính và không gian, cập nhật thuộc tính trạm', 'QL (cập nhật); KH, QTV (xem)'],
  ['Tuyến xe buýt', 'Xem, tra cứu, cập nhật thuộc tính, gán trạm vào tuyến', 'QL (cập nhật); KH, QTV (xem)'],
  ['Khu vực thiếu trạm', 'Phân tích theo phường/xã, vùng vẽ hoặc toàn thành phố', 'QL'],
  ['Đề xuất trạm mới', 'Wizard 5 bước: vùng, thiếu trạm, ứng viên, so sánh, đề xuất', 'QL'],
  ['Chọn vị trí đặt trạm', 'Năm tiêu chí, trọng số kéo thả, radar, bảng tiêu chí', 'QTV'],
  ['Thống kê, báo cáo', 'Theo khu vực, theo tuyến, phạm vi phục vụ; xuất Excel', 'QL'],
  ['Quản trị', 'Người dùng (có duyệt tài khoản), nhóm và phân quyền, lịch sử truy cập, sao lưu', 'QTV'],
], { coChu: 21 });

K.h2('Phụ lục D. Các hàm phân tích trong CSDL');
const MOTA = {
  fn_vung_phucvu: 'Hợp các vòng phục vụ bán kính r (để hiển thị)', fn_tinh_ctpv: 'Tính bảng chi tiết phục vụ B06.1, B06.2', fn_phucvu_kdc: 'Tỷ lệ phục vụ và phần chưa phục vụ của từng khu dân cư – công thức (2.1)',
  fn_khuvuc_thieutram: 'Khu dân cư có tỷ lệ phục vụ dưới ngưỡng (mục 2.2.3)', fn_ungvien: 'Đề xuất ứng viên v2, chọn tham lam theo phủ – công thức (2.3), (2.4)',
  fn_danhgia_diem: 'Đánh giá một điểm bất kỳ theo công thức (2.4)', fn_duong_dat_duoc_tram: 'Loại hầm, cầu vượt, đường dẫn cầu theo tên đường', fn_tren_mat_nuoc: 'Điểm có nằm trên mặt nước',
  fn_tao_tram_dexuat: 'Ghi ứng viên thành trạm trạng thái "Đề xuất"', fn_dancu_chua_pv: 'Mảnh dân cư chưa được phục vụ và mật độ (dasymetric)', fn_chon_vitri: 'Ứng viên dày và năm tiêu chí chuẩn hoá – công thức (2.5)',
  fn_thongke_phuong: 'Bảng tổng hợp theo phường/xã', fn_thongke_ct_phucvu: 'Tỷ lệ công trình được phục vụ theo loại', fn_thongke_luoi: 'Thống kê theo lưới ô vuông', fn_thongke_phamvi: 'Chỉ tiêu phạm vi phục vụ của vùng',
  fn_duong_di: 'Đường đi ngắn nhất giữa hai điểm (pgRouting)', fn_dinh_gan_nhat: 'Đỉnh mạng đường gần một điểm', fn_dung_hinh_tuyen: 'Dựng hình tuyến từ danh sách trạm', fn_tao_tuyen_mau: 'Tạo tuyến mẫu', fn_ma_tiep: 'Sinh mã kế tiếp',
};
K.bang('b_ham', 'Các hàm trong lược đồ "xebus"', [{ t: 'Hàm', w: 2.3 }, { t: 'Tham số', w: 3.3 }, { t: 'Chức năng', w: 3.4 }],
  PL.ham.map(h => [h[0], h[1].replace(/double precision/g, 'float8').replace(/character varying/g, 'varchar'), MOTA[h[0]] || '']), { coChu: 20 });

K.h2('Phụ lục E. Hướng dẫn cài đặt');
K.ds([
  'Cài PostgreSQL 17 với PostGIS 3.5 và pgRouting 3.8; tạo CSDL chứa dữ liệu gốc OSM trong lược đồ "public".',
  'Chạy các script trong thư mục "database" theo thứ tự 00 → 01 → 02 → 03 → 04 → 05 → 06 → 08; nạp shapefile phường/xã và công trình bằng shp2pgsql vào bảng tạm; chạy tiếp 09 → 10 → 11 → 12 → 13. Mỗi script chạy với tuỳ chọn dừng khi lỗi; script 00 đếm dòng dữ liệu gốc để đối chiếu trước và sau.',
  'Cài MapWinGIS 4.9 bản 64 bit; mở solution trong Visual Studio 2022, cấu hình Debug, khôi phục gói NuGet.',
  'Tạo tệp cấu hình riêng của máy (App.local.config, theo mẫu App.local.config.example) chứa chuỗi kết nối và mật khẩu CSDL; tệp này không đưa vào kho mã.',
  'Biên dịch và chạy; đăng nhập bằng tài khoản mẫu hoặc chọn "Tiếp tục với tư cách khách".',
  'Chạy lại thực nghiệm: các script trong "docs/bao_cao/thuc_nghiem" (e1 – e4), tất cả chỉ đọc hoặc chạy trong giao dịch rồi huỷ.',
], { so: true });

K.h2('Phụ lục F. Nguồn đã tham khảo nhưng chưa trích dẫn chính thức');
K.p('Các nguồn dưới đây đã được tìm thấy và có liên quan tới đề tài, nhưng nhóm chưa đọc được nội dung hoặc chưa đủ thông tin xuất bản, nên không được trích trong văn. Mỗi mục ghi rõ còn thiếu gì.');
K.p('Murray, A. T. (2001). Strategic analysis of public transport coverage. *Socio-Economic Planning Sciences, 35*(3), 175–188. https://doi.org/10.1016/S0038-0121(01)00004-0 (thông tin xuất bản đã kiểm qua Crossref; chưa đọc được toàn văn và tóm tắt).', { khongThut: true });
K.p('Viện Nghiên cứu Điện tử, Tin học, Tự động hoá. (2011). *Xây dựng hệ thống quản lý xe buýt trên địa bàn thành phố Hà Nội ứng dụng công nghệ GPS và GIS* [Báo cáo đề tài nghiên cứu khoa học cấp Bộ Công Thương] (thiếu tên chủ nhiệm đề tài và nơi lưu trữ; thông tin từ trang thứ cấp).', { khongThut: true });
};
