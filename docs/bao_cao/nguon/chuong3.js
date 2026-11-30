module.exports = (K, H) => {
K.h1('Chương 3. Thực nghiệm, kết quả và đánh giá', { soChuong: 3 });
K.p('Chương này kiểm chứng mô hình hệ thống và mô hình phân tích đã đề xuất ở Chương 2 trên dữ liệu thật của Hà Nội. Dữ liệu và môi trường đo được mô tả ở mục 3.1; trên nền đó, mục 3.2 trình bày kết quả xây dựng CSDL và phần mềm cùng hiện trạng phục vụ của mạng trạm, mục 3.3 thực hiện bốn thí nghiệm E1–E4, và mục 3.4 dùng các kết quả đó để trả lời RQ1–RQ3 và nêu giới hạn của đề tài. Mọi số đo được thực hiện trên một máy, và phần nào chưa đo được thì được nói rõ là chưa đo.');

// =====================================================================
K.h2('3.1. Dữ liệu và khu vực thực nghiệm');
K.p('Khu vực thực nghiệm là toàn bộ thành phố Hà Nội sau sắp xếp đơn vị hành chính năm 2025, gồm 126 đơn vị cấp xã (51 phường và 75 xã) với tổng diện tích theo dữ liệu ranh giới khoảng 4 623 km². Chọn cả thành phố thay vì một quận nội thành vì bài toán thiếu trạm có hai dạng khác nhau: ở nội thành, trạm dày nhưng khu đô thị mới chưa có trạm; ở các xã ngoại thành, nhiều khu dân cư cách mọi trạm hàng cây số. Bảng {@b_dulieu} liệt kê các lớp dữ liệu.');
K.bang('b_dulieu', 'Các lớp dữ liệu dùng trong thực nghiệm', [
  { t: 'Lớp', w: 2 }, { t: 'Nguồn', w: 2.6 }, { t: 'Quy mô', w: 2.2 }, { t: 'Ghi chú', w: 2.6 }], [
  ['Trạm xe buýt', 'OpenStreetMap {c:osm}', '1 258 trạm', '1 245 trạm dừng, 13 bến/điểm trung chuyển'],
  ['Mạng đường', 'OpenStreetMap', '1 782 đoạn, 1 769 km', 'Quốc lộ 485 km, tỉnh lộ 588 km, đường đô thị 695 km; chỉ trục chính'],
  ['Khu dân cư', 'OSM (sử dụng đất "residential")', '859 khu, 120,6 km²', 'Dân số **ước tính** (mục 2.2.2), tổng 2 284 098 người'],
  ['Phường/xã', 'OpenStreetMap (shapefile ranh giới hành chính)', '126 đơn vị', 'Có thuộc tính dân số (theo OSM), tổng 7 942 036 người'],
  ['Công trình thu hút', 'OpenStreetMap (shapefile điểm quan tâm POI; vùng khu công nghiệp)', '2 480 điểm', '2 349 POI, 131 khu công nghiệp (điểm đại diện); quy mô **ước tính** theo loại'],
  ['Nhà', 'OpenStreetMap', '53 094 công trình', 'Chỉ dùng khi nhập khu dân cư (đếm số nhà); không dùng trong ước tính dân số hiện hành'],
  ['Thuỷ hệ', 'OpenStreetMap', '4 954 vùng', 'Loại ứng viên trên mặt nước'],
  ['Tuyến buýt', '**Do hệ thống sinh** (mục 2.2.6)', '6 tuyến, 102 lượt dừng', 'Tuyến mẫu, không phải lộ trình thật'],
]);
K.p('Cần nói rõ ba phần dữ liệu không phải số đo thực địa. Dân số khu dân cư là ước tính bằng phân bổ diện tích (mục 2.2.2), không phải điều tra; quy mô công trình được gán theo loại; sáu tuyến buýt là tuyến mẫu do hệ thống dựng bằng định tuyến. Bên cạnh đó, dân số phường/xã cũng lấy từ thuộc tính của dữ liệu OSM và chưa được đối chiếu với số liệu thống kê chính thức. Vì vậy các con số về dân được phục vụ trong chương này là con số **ước tính trên mô hình**, dùng để so sánh các phương án với nhau chứ không phải để báo cáo số dân thật.');
K.p('Môi trường đo được ghi ở Bảng {@b_moitruong}. CSDL và ứng dụng chạy trên cùng một máy, kết nối qua localhost.');
K.bang('b_moitruong', 'Môi trường đo', [{ t: 'Thành phần', w: 2 }, { t: 'Thông số', w: 5 }], [
  ['Bộ xử lý, bộ nhớ', 'Intel Core 5 210H; 15,6 GB RAM; ổ NVMe 512 GB'],
  ['Hệ điều hành', 'Windows 11 Home (64 bit)'],
  ['CSDL', 'PostgreSQL 17.4; PostGIS 3.5.3 (GEOS 3.13.1, PROJ 8.2.1); pgRouting 3.8.0'],
  ['Ứng dụng', 'C# WinForms, .NET Framework 4.7.2, x64; MapWinGIS 4.9; Npgsql 4.1'],
]);

// =====================================================================
K.h2('3.2. Kết quả nghiên cứu');
K.h3('3.2.1. Kết quả xây dựng CSDL và phần mềm');
K.p('Bảng {@b_xaydung} liệt kê các hạng mục đã xây dựng, trạng thái và bằng chứng; cách làm của mỗi hạng mục nằm ở các mục của Chương 2 mà bảng dẫn tới, nên không nhắc lại ở đây.');
K.bang('b_xaydung', 'Kết quả xây dựng hệ thống', [
  { t: 'Hạng mục', w: 2.6 }, { t: 'Trạng thái', w: 1.4 }, { t: 'Bằng chứng', w: 4.4 }], [
  ['CSDL lược đồ "xebus" (mục 2.1.3)', 'Đã cài đặt', '19 bảng (12 nghiệp vụ + tuyen_tram + 6 bảo mật), 20 hàm phân tích; Phụ lục A, D'],
  ['Đăng nhập, đăng ký chờ duyệt (mục 2.1.5)', 'Đã cài đặt', 'Hình {@h_dangnhap}; tài khoản tự đăng ký ở trạng thái "Chờ duyệt"'],
  ['Tổng quan', 'Đã cài đặt', 'Hình {@h_tongquan}; chỉ đọc'],
  ['Bản đồ GIS, tra cứu, đo đạc', 'Đã cài đặt', 'Hình {@h_bando}'],
  ['Quản lý trạm, quản lý tuyến, gán trạm vào tuyến', 'Đã cài đặt', 'Chức năng cập nhật kiểm tra quyền; tuyến không tạo/xoá trong ứng dụng (theo thiết kế chỉ E, R)'],
  ['Phân tích khu vực thiếu trạm (mục 2.2.3)', 'Đã cài đặt', 'Hình {@h_phantich}'],
  ['Đề xuất trạm mới v2 (mục 2.2.4)', 'Đã cài đặt, đã đo', 'Hình {@h_dexuat}; E1, E3'],
  ['Chọn vị trí đa tiêu chí (mục 2.2.5)', 'Đã cài đặt, đã đo', 'Hình {@h_chonvitri}; E2, E3'],
  ['Thống kê, xuất Excel', 'Đã cài đặt', 'Hình {@h_thongke}; E3'],
  ['Quản trị: người dùng, phân quyền, lịch sử, sao lưu', 'Đã cài đặt', 'Hình {@h_quantri}; E4'],
  ['Định tuyến dựng hình tuyến (mục 2.2.6)', 'Đã cài đặt', '6 tuyến mẫu có hình học; E4'],
]);
K.p('Các hình dưới đây là ảnh chụp ứng dụng chạy trên dữ liệu thật, đăng nhập bằng phiên thử nghiệm (không ghi lịch sử đăng nhập). Ảnh được chụp bằng chức năng vẽ lại cửa sổ của WinForms, nên ô nhập liệu và ô chọn có thể hiện trống dù đang có giá trị; phần bản đồ do MapWinGIS tự xuất rồi ghép vào đúng vị trí. Ảnh chỉ để minh hoạ giao diện, không dùng làm bằng chứng định lượng.');
K.hinh('h_dangnhap', H('dangnhap.jpg'), 'Trang đăng nhập: số liệu trạm, tuyến, phường/xã đọc trực tiếp từ CSDL; nền là video dựng từ dữ liệu khu vực Hồ Gươm (ảnh tĩnh)');
K.hinh('h_tongquan', H('tongquan.jpg'), 'Màn hình Tổng quan: chỉ tiêu toàn mạng, số trạm theo phường/xã, phường/xã cần chú ý');
K.hinh('h_bando', H('bando.jpg'), 'Màn hình Bản đồ GIS với 1 258 trạm và ranh giới 126 phường/xã');
K.hinh('h_quantri', H('quantri.jpg'), 'Màn hình Quản trị – tab Người dùng (chỉ có các tài khoản mẫu)');

K.h3('3.2.2. Hiện trạng phục vụ của mạng trạm Hà Nội');
K.p('Với bán kính phục vụ 500 m, 35,6 % dân khu dân cư (812 369 trên 2 284 098 người ước tính) có trạm trong bán kính. Tỷ lệ này nhạy với bán kính: Bảng {@b_hientrang} cho thấy nó gần gấp đôi khi bán kính tăng từ 300 m lên 500 m và tăng thêm khoảng một nửa khi lên 800 m. Vì chưa có quy chuẩn trong nước về bán kính phục vụ trong các tài liệu nhóm đã thu thập, báo cáo giữ cả ba mức để người đọc thấy độ nhạy thay vì chỉ một con số.');
K.bang('b_hientrang', 'Dân khu dân cư có trạm trong bán kính r (toàn thành phố)', [
  { t: 'Bán kính r', w: 1.5 }, { t: 'Dân KDC ước tính (người)', w: 2.2 }, { t: 'Dân có trạm trong r (người)', w: 2.2 }, { t: 'Tỷ lệ', w: 1.2 }], [
  ['300 m', '2 284 098', '430 617', '18,9 %'], ['500 m', '2 284 098', '812 369', '35,6 %'], ['800 m', '2 284 098', '1 227 869', '53,8 %'],
], { canGiua: [0, 1, 2, 3] });
K.p('Theo phường/xã, độ phủ phân hoá mạnh. Trong 126 đơn vị, 9 đơn vị chưa có trạm nào (Phường Lĩnh Nam, Phường Vĩnh Hưng, Xã Ba Vì, Xã Hồng Sơn, Xã Kim Anh, Xã Minh Châu, Xã Thư Lâm, Xã Trung Giã, Xã Ứng Hòa), 34 đơn vị không có khu dân cư nào trên OSM nên không tính được tỷ lệ, 43 đơn vị có dưới 25 % dân khu dân cư được phục vụ, 14 đơn vị từ 25 tới dưới 50 %, 17 đơn vị từ 50 tới dưới 75 % và 18 đơn vị từ 75 % trở lên. Trung vị mật độ trạm là 0,40 trạm/km² và trung vị số dân trên một trạm là 7 011 người. Con số 34 đơn vị không có khu dân cư cho thấy dữ liệu OSM ở ngoại thành còn thưa, và đây là một giới hạn đáng kể của chỉ tiêu phục vụ khu dân cư. Hình {@h_thongke} là màn hình thống kê phạm vi phục vụ, tô màu phường theo tỷ lệ dân được phục vụ.');
K.hinh('h_thongke', H('thongke_phamvi.jpg'), 'Thống kê phạm vi phục vụ 500 m: phường tô theo % dân KDC được phục vụ, viền đen là vùng phục vụ, biểu đồ % công trình có trạm theo loại');

K.h3('3.2.3. Kết quả phân tích và đề xuất trên một phường mẫu');
K.p('Phường Từ Liêm được chọn làm ví dụ vì có nhiều khu đô thị mới và nằm ngoài nhóm 10 phường có dân khu dân cư ước tính vượt dân phường (mục 3.3, E4). Với bán kính 500 m, màn hình phân tích (Hình {@h_phantich}) tìm được 15 khu dân cư thiếu trạm với khoảng 53 453 người chưa có trạm trong bán kính (ước tính), và 34,9 % dân khu dân cư của phường được phục vụ. Phần đỏ trên bản đồ tập trung ở khu đô thị Mỹ Đình 2 và các khu phía tây đường Phạm Hùng, nơi các vòng phục vụ (màu xanh) của trạm trên trục chính chưa vươn tới.');
K.hinh('h_phantich', H('phantich.jpg'), 'Phân tích khu vực thiếu trạm, Phường Từ Liêm, r = 500 m: khu thiếu trạm (đỏ), vùng đã được phục vụ (xanh)');
K.p('Trên cùng phường, bước 3 của chức năng đề xuất (Hình {@h_dexuat}) chọn 10 ứng viên. Ứng viên đầu tiên đặt trong khu đô thị Mỹ Đình 2, phủ thêm khoảng 22 566 người và 13 công trình chưa có trạm (108,80 điểm theo công thức (2.4)); các ứng viên sau có điểm giảm nhanh (23,88; 21,48; 20,31…) vì phần dân quanh chúng đã bị trừ sau mỗi lần chọn. Hai ứng viên cuối có điểm 5,00 và 1,00 chỉ nhờ công trình, không còn phủ thêm dân. Chức năng chọn vị trí đa tiêu chí (Hình {@h_chonvitri}) với bộ trọng số "Cân bằng" chấm 297 vị trí ứng viên trong phường; năm vị trí đề xuất đều được 86 điểm, đứng đầu là khu Vinhomes Gardenia với tiêu chí dân cư và công trình đều đạt 100/100.');
K.hinh('h_dexuat', H('dexuat_b3.jpg'), 'Đề xuất trạm mới, bước 3: 10 ứng viên đánh số theo thứ tự chọn tham lam, Phường Từ Liêm');
K.hinh('h_chonvitri', H('chonvitri.jpg'), 'Chọn vị trí đặt trạm theo đa tiêu chí, bộ trọng số "Cân bằng", Phường Từ Liêm: bảng xếp hạng, thanh đóng góp 5 tiêu chí, biểu đồ radar của vị trí đang xem');
K.p('Ca phường mẫu gợi ý hai điều mà thí nghiệm ở mục 3.3 kiểm lại trên toàn bộ dữ liệu: việc trừ phần đã phủ làm điểm của các ứng viên sau giảm nhanh (tránh dồn đề xuất vào một cụm), và chức năng đa tiêu chí có thể cho nhiều vị trí điểm bằng nhau khi hai tiêu chí chính cùng chạm trần chuẩn hoá. Đây chỉ là ca thử, chưa phải đánh giá.');

// =====================================================================
K.h2('3.3. Thử nghiệm và đánh giá');
K.p('Bốn thí nghiệm ánh xạ vào ba câu hỏi nghiên cứu như sau: E1 trả lời RQ1, E2 trả lời RQ2, E3 trả lời RQ3, còn E4 là kiểm tra tính đúng làm nền cho cả ba. Cả bốn đã chạy xong. Thiết kế thí nghiệm ở Bảng {@b_tn} và phương pháp thống kê đã nêu ở mục 2.3.4 nên không nhắc lại. Mọi thí nghiệm chạy trong một giao dịch rồi huỷ; số dòng các bảng gốc trước và sau toàn bộ đợt thí nghiệm trùng nhau (E4).');

K.p('**E1 — Chọn tham lam theo phủ.** E1 chạy trên từng phường/xã với *k* = 5 và trên toàn thành phố với *k* = 10 và *k* = 20; đối chứng R lặp 30 hạt giống ở cấp phường và 10 hạt giống ở cấp thành phố. Trước khi đo, bộ đo được kiểm khớp: tập ứng viên do thí nghiệm dựng lại bằng chính các điều kiện của hàm đề xuất v2, và ở bốn phường thử (Hoàn Kiếm, Từ Liêm, Dương Nội, An Khánh), ứng viên đầu tiên của G trùng đúng vị trí (cách 0 m) và cùng điểm với ứng viên điểm cao nhất của I, ở Từ Liêm là 108,80 điểm như trên màn hình ứng dụng (Hình {@h_dexuat}), tức bộ đo dùng đúng tập ứng viên và cách chấm của hệ thống. Trong 126 phường/xã, 17 đơn vị không có ứng viên nào (đã được phục vụ đủ ngưỡng hoặc không có đường đặt được trạm), nên phép so sánh ghép cặp dùng 109 đơn vị còn lại. Bảng {@b_e1phuong} tổng hợp kết quả cấp phường, Hình {@h_e1phuong} vẽ cùng số liệu.');
K.bang('b_e1phuong', 'E1 – tổng hợp 109 phường/xã có ứng viên, k = 5', [
  { t: 'Chỉ số', w: 3.2 }, { t: 'G (đề xuất)', w: 1.6 }, { t: 'I (độc lập)', w: 1.6 }, { t: 'R (ngẫu nhiên)', w: 1.8 }], [
  ['Tổng dân chưa phục vụ được phủ thêm (người)', '954 279', '883 218', '676 455 ¹'],
  ['Tổng số trạm đã đặt', '366', '421', '415 ¹'],
  ['Tổng công trình chưa phục vụ được phủ', '677', '651', '576 ¹'],
  ['Tỷ lệ chồng lấn', '13,7 %', '35,9 %', '–'],
  ['Dân phủ trên một trạm, trung vị [Q1–Q3]', '1 160 [72–3 440]', '988 [29–2 911]', '786 [0–2 066]'],
  ['Số phường G hơn / bằng / kém (dân phủ)', '–', '36 / 69 / 4', '56 / 51 / 2'],
  ['Wilcoxon ghép cặp G so với đối chứng', '–', 'n = 59; z = 4,99; p ≈ 6·10^{−7}', 'n = 66; z = 6,79; p ≈ 1·10^{−11}'],
], { canGiua: [1, 2, 3], coChu: 22 });
K.p('¹ Tổng các trung vị 30 hạt giống của từng phường. "Bằng" nghĩa là hiệu dưới 0,5 người; kiểm định Wilcoxon bỏ các cặp có hiệu đúng bằng 0, nên số cặp n lớn hơn số phường "hơn" cộng "kém".', { khongThut: true });
K.hinh('h_e1phuong', H('e1_phuong.png'), 'E1, cấp phường (109 phường/xã, k = 5): tổng dân được phủ thêm, tổng số trạm đã đặt và tỷ lệ chồng lấn của ba phương án', 14);
K.p('Ở cấp phường, G phủ thêm nhiều dân hơn I ở 36 phường, bằng I ở 69 phường và kém I ở 4 phường; tổng dân được phủ thêm tăng từ 883 218 lên 954 279 người (+8,0 %), trong khi số trạm phải đặt giảm từ 421 xuống 366 (−13,1 %). Nguyên nhân của hai chiều thay đổi này là cùng một cơ chế: khi phần dân quanh một ứng viên đã bị trừ, các ứng viên lân cận mất điểm, nên G dừng sớm (điểm cao nhất ≤ 0,05) ở 39 phường mà I vẫn đặt thêm trạm vào chỗ đã được phủ. Tỷ lệ chồng lấn của bộ vị trí giảm từ 35,9 % xuống 13,7 %. So với R, G phủ nhiều dân hơn ở 56 phường và kém ở 2 phường.');
K.p('Kết quả âm cần giữ lại: G kém I ở 4 đơn vị. Ở Xã Thuận An (kém 1 641 người), Phường Tây Hồ (kém 1 304 người) và Xã Vân Đình (kém 1 276 người), cả hai phương án đều đặt đủ số trạm, nên đây là trường hợp lựa chọn tham lam từng bước không dẫn tới bộ vị trí tốt nhất, đúng với việc thuật toán tham lam chỉ bảo đảm một tỷ lệ của lời giải tối ưu (mục 2.2.4). Ở Phường Thanh Xuân, G kém 18 người nhưng chỉ dùng 1 trạm so với 3 trạm của I. Kết quả âm này được giữ trong báo cáo vì nó khoanh đúng phạm vi đóng góp của bước trừ phần đã phủ, là giảm chồng lấn và số trạm thừa, chứ không phải bảo đảm phủ nhiều nhất ở mọi phường.');
K.p('Ở cấp toàn thành phố, có 2 376 ứng viên sau khi lọc. Bảng {@b_e1tp} và Hình {@h_e1tp} cho thấy khoảng cách giữa G và I rộng hơn nhiều so với cấp phường, và tăng theo *k*.');
K.bang('b_e1tp', 'E1 – toàn thành phố (2 376 ứng viên)', [
  { t: 'Chỉ số', w: 2.6 }, { t: 'G', w: 1.4 }, { t: 'I', w: 1.4 }, { t: 'R: trung vị [Q1–Q3]', w: 2.4 }, { t: 'G / I', w: 0.9 }, { t: 'G / R', w: 0.9 }], [
  ['k = 10: dân được phủ thêm (người)', '131 451', '107 752', '15 626 [11 712–22 606]', '1,22', '8,41'],
  ['k = 10: công trình được phủ', '194', '182', '10 [6–12]', '1,07', '–'],
  ['k = 10: tỷ lệ chồng lấn', '3,0 %', '29,6 %', '–', '–', '–'],
  ['k = 20: dân được phủ thêm (người)', '222 108', '152 934', '40 685 [37 507–56 209]', '1,45', '5,46'],
  ['k = 20: công trình được phủ', '258', '195', '20 [16–29]', '1,32', '–'],
  ['k = 20: tỷ lệ chồng lấn', '5,5 %', '69,9 %', '–', '–', '–'],
], { canGiua: [1, 2, 3, 4, 5], coChu: 22 });
K.hinh('h_e1tp', H('e1_toantp.png'), 'E1, toàn thành phố: dân chưa được phục vụ được phủ thêm với k = 10 và k = 20 (vạch đen trên cột R là khoảng Q1–Q3 của 10 hạt giống)', 14);
K.p('Với *k* = 20, I chỉ phủ thêm 152 934 người dù đặt đủ 20 trạm, vì tỷ lệ chồng lấn lên tới 69,9 %: các ứng viên điểm cao nhất của toàn thành phố đứng sát nhau trong vài khu đô thị đông dân, và ràng buộc cách nhau 300 m không đủ tách chúng ra. G phủ thêm 222 108 người (gấp 1,45 lần) với chồng lấn 5,5 %. Đổi lại, G chạy chậm hơn nhiều vì phải chấm lại toàn bộ ứng viên sau mỗi lần chọn (E3). Đối chứng R chỉ phủ 15 626 và 40 685 người, thấp hơn G 8,4 và 5,5 lần, cho thấy phần lớn ứng viên đã lọc vẫn nằm ở nơi ít dân chưa được phục vụ.');

K.p('**E2 — Độ ổn định của xếp hạng đa tiêu chí.** E2 chạy chức năng chọn vị trí trên cả 126 phường/xã (r = 500 m, bước 50 m), thu được 35 536 ứng viên; 125 phường có ít nhất 10 ứng viên được đưa vào phân tích (trung vị 240 [136–363] ứng viên mỗi phường). Mỗi ứng viên được chấm theo năm cách: bốn bộ trọng số mẫu và B2. Trước khi đo, bộ đo được kiểm khớp: điểm tổng tính lại theo công thức (2.5) với bộ "Cân bằng" cho cùng năm vị trí đề xuất với màn hình ứng dụng ở Phường Từ Liêm (Hình {@h_chonvitri}). Hình {@h_e2} cho hai ma trận: hệ số Kendall τ-b giữa hai cách xếp hạng (cao hơn là giống nhau hơn) và tỷ lệ năm vị trí đề xuất trùng nhau.');
K.hinh('h_e2', H('e2_matran.png'), 'E2: (a) Kendall τ-b giữa các cách xếp hạng và (b) tỷ lệ 5 vị trí đề xuất trùng nhau trong 200 m, trung vị trên 125 phường/xã');
K.p('Giữa bốn bộ trọng số mẫu, τ-b trung vị nằm trong khoảng 0,74 – 0,92: cao nhất giữa "Cân bằng", "Ưu tiên dân cư" và "Lấp khoảng trống" (0,91 – 0,92), thấp nhất giữa "Ưu tiên công trình" với hai bộ còn lại (0,74 – 0,75). Ở 76 trên 125 phường (61 %), cả bốn bộ trọng số chọn cùng một vị trí hạng nhất. So với B2, τ-b giảm xuống 0,51 – 0,77, tức thứ hạng toàn bộ ứng viên thay đổi rõ khi thêm bốn tiêu chí phụ. Tuy vậy, ở năm vị trí đề xuất, bộ "Cân bằng" vẫn trùng B2 ở 4 trên 5 vị trí (trung vị 80 %); chỉ bộ "Ưu tiên công trình" khác rõ (trung vị 40 %).');

K.p('**E3 — Thời gian phản hồi.** Mỗi hàm được gọi một lần làm nóng rồi 10 lượt đo liên tiếp; ba phường được chọn theo phân vị 25, 50 và 75 của diện tích. Phép đo chạy riêng, không có tải song song. Bảng {@b_e3} cho kết quả.');
K.bang('b_e3', 'E3 – thời gian phản hồi (ms), 10 lượt, sau 1 lượt làm nóng', [
  { t: 'Hàm', w: 2.2 }, { t: 'Vùng', w: 3.2 }, { t: 'Số dòng kết quả', w: 1.3 }, { t: 'Trung vị [Q1–Q3]', w: 1.9 }, { t: 'Lớn nhất', w: 1.1 }], [
  ['Đề xuất v2, k = 10', 'Xã Tam Hưng (29,5 km²)', '1', '113 [93–123]', '148'],
  ['', 'Phường Dương Nội (7,9 km²)', '3', '192 [166–220]', '281'],
  ['', 'Xã An Khánh (45,1 km²)', '6', '256 [246–280]', '285'],
  ['', 'Toàn thành phố', '10', '13 069 [12 641–13 451]', '14 173'],
  ['Chọn vị trí đa tiêu chí', 'Phường Dương Nội', '154', '192 [168–218]', '276'],
  ['', 'Xã Tam Hưng', '279', '360 [348–375]', '500'],
  ['', 'Xã An Khánh', '392', '504 [467–539]', '661'],
  ['', 'Vùng tròn 50 km² quanh Hồ Gươm', '1 686', '4 527 [4 118–4 650]', '4 800'],
  ['Khu vực thiếu trạm', 'Toàn thành phố', '542', '985 [955–1 082]', '1 160'],
  ['Thống kê theo phường', 'Toàn thành phố (126 đơn vị)', '126', '560 [516–617]', '843'],
  ['Vùng phục vụ', 'Toàn thành phố', '1', '179 [162–190]', '256'],
], { canGiua: [2, 3, 4], coChu: 22 });
K.p('Ở cấp phường, mọi hàm đều trả lời dưới 0,7 s ở lượt chậm nhất. Ở cấp thành phố, thống kê, phân tích thiếu trạm và vùng phục vụ trả lời trong khoảng 1 s, nhưng đề xuất v2 với *k* = 10 mất 13,1 s (trung vị), chậm nhất trong các phép đo. Chức năng chọn vị trí trên vùng tròn 50 km² ở trung tâm mất 4,5 s vì vùng này có 1 686 ứng viên. Đáng chú ý là thời gian chọn vị trí tăng theo số ứng viên chứ không theo diện tích: Xã Tam Hưng rộng gấp gần 4 lần Phường Dương Nội nhưng chỉ chậm hơn chưa tới 2 lần.');

K.p('**E4 — Tính đúng và an toàn dữ liệu.** Các phép kiểm chỉ đọc cho kết quả ở Bảng {@b_e4}.');
K.bang('b_e4', 'E4 – kết quả kiểm tra tính đúng', [
  { t: 'Phép kiểm', w: 3.4 }, { t: 'Kết quả', w: 3.6 }, { t: 'Đánh giá', w: 1.4 }], [
  ['Số dòng 9 bảng lược đồ gốc trước và sau toàn bộ thí nghiệm', 'Trùng khớp (vd. tramxebus 1 258, giaothong 1 782, nha 53 094)', 'Đạt'],
  ['Trạm, khu dân cư, công trình, đoạn đường chưa gán phường', '0 / 0 / 0 / 0', 'Đạt'],
  ['Tuyến mẫu có hình học', '6 / 6 tuyến; dài 5,2 – 16,2 km; 11 – 27 trạm mỗi tuyến', 'Đạt'],
  ['Số quyền theo nhóm so với thiết kế', 'Người quản lý 18; Khách hàng 6; Quản trị viên 13 quyền (11 chức năng)', 'Đạt'],
  ['Tổng dân sau phân bổ (chọn vị trí, r = 1 m) so với tổng dân phường', '8 067 203 so với 7 942 036 người (101,6 %); tỷ số từng phường 0,69 – 2,07', 'Đạt ở mức tổng, chưa đạt từng phường'],
  ['Dân KDC ước tính theo phường gán so với dân phường', '10 phường có tổng dân KDC lớn hơn dân phường (vd. Xuân Đỉnh 113 031 so với 48 658)', 'Chưa đạt'],
], { coChu: 22 });
K.p('Hai dòng cuối là kết quả âm, và chúng có cùng một nguyên nhân. Theo công thức (2.2), một khu dân cư vắt qua ranh giới nhận dân từ mọi phường mà nó cắt; nhưng khi thống kê, cả khu được gán cho một phường duy nhất là phường chứa điểm đại diện của nó. Ở phường nhận gán, tổng dân khu dân cư vì vậy có thể vượt dân số của phường, còn ở phường bên cạnh thì bị hụt. Hệ quả là phần dân "còn lại" rải đều ở chức năng chọn vị trí bị tính sai theo từng phường, dù tổng toàn thành phố chỉ lệch 1,6 %. Các con số dân của 10 phường này (trong đó có Phường Xuân Đỉnh và Phường Phú Diễn, hai phường có số dân được phủ thêm lớn nhất trong E1) vì vậy cần đọc thận trọng. Đây là một giới hạn của đề tài (mục 3.4), và cách sửa là gán dân theo phần giao thay vì gán cả khu cho một phường.');

// =====================================================================
K.h2('3.4. Thảo luận');
K.p('**RQ1 — ủng hộ, với điều kiện đo.** Với cùng số vị trí, chọn tham lam có trừ phần đã phủ (G) phủ thêm nhiều dân chưa được phục vụ hơn chấm điểm độc lập (I): +8,0 % trên tổng 109 phường (Wilcoxon z = 4,99), gấp 1,22 lần ở toàn thành phố với *k* = 10 và 1,45 lần với *k* = 20; so với chọn ngẫu nhiên, mức chênh là 5,5 – 8,4 lần ở toàn thành phố. Đổi lại, G dùng ít trạm hơn ở 39 phường và giảm chồng lấn từ 35,9 % xuống 13,7 %. Cái giá của G là thời gian: 13,1 s cho toàn thành phố. Vế "G phủ nhiều hơn ở mọi vùng" của giả thuyết không được ủng hộ, vì G kém I ở 4 phường. Giới hạn của kết luận này là: dân số là ước tính trên mô hình, độ phủ đo theo đường chim bay, và chỉ số chính chính là đại lượng G được thiết kế để tăng, nên kết quả cho biết mức chênh trên dữ liệu Hà Nội chứ không chứng minh G tốt hơn theo mọi nghĩa; hiệu quả với người đi xe buýt thật chưa đo.');
K.p('**RQ2 — ủng hộ một phần.** Giữa bốn bộ trọng số mẫu, thứ hạng ổn định (τ-b trung vị 0,74 – 0,92, đạt ngưỡng 0,7 của giả thuyết H2), nên người dùng đổi qua lại giữa các bộ mẫu không làm kết quả đảo lộn. Vế "khác rõ với B2" chỉ đúng ở thứ hạng toàn bộ (τ-b 0,51 – 0,77), còn ở năm vị trí đề xuất, ba trong bốn bộ mẫu trùng B2 ở trung vị 4 trên 5 vị trí. Nói cách khác, bốn tiêu chí phụ chủ yếu sắp xếp lại các vị trí hạng trung bình, còn các vị trí đứng đầu vẫn do nhu cầu dân cư quyết định, trừ khi người dùng chủ động chọn "Ưu tiên công trình". Giới hạn là trọng số mẫu do nhóm đặt, chưa có ý kiến chuyên gia, và việc trùng vị trí được tính với ngưỡng 200 m.');
K.p('**RQ3 — ủng hộ một phần.** Vế cấp phường được ủng hộ: mọi hàm phân tích trả lời dưới 0,7 s ở lượt chậm nhất (đề xuất v2 113 – 256 ms, chọn vị trí 192 – 504 ms theo trung vị). Vế toàn thành phố được ủng hộ với thống kê, phân tích thiếu trạm và vùng phục vụ (dưới 1,2 s), nhưng không được ủng hộ với đề xuất v2 (13,1 s, vượt ngưỡng 10 s). Nguyên nhân nằm ở bước chấm lại toàn bộ 2 376 ứng viên sau mỗi lần chọn; ghi chú cũ trong mã nguồn ước tính khoảng 5 s cho phép tính này đã không còn đúng khi đo lại. Giới hạn là mọi phép đo chạy trên một máy, CSDL và ứng dụng cùng máy, với bộ nhớ đệm đã nóng; thời gian khi nhiều người dùng đồng thời chưa đo.');
K.p('**Đối chiếu với khoảng trống nghiên cứu (mục 1.3).** Với khoảng trống 1, đề tài đã có một hệ thống chạy được trên dữ liệu thật, tích hợp quản lý, phân tích và thống kê theo 126 phường/xã sau sắp xếp năm 2025 (mục 3.2.1, E4); tuy vậy, khoảng trống này chỉ được xác lập trong phạm vi các công trình trong nước đã khảo sát (mục 1.2.2). Với khoảng trống 2, phân bổ dasymetric đã được cài đặt nhưng chỉ khớp ở mức tổng, chưa khớp từng phường (E4), nên khoảng trống này mới được đáp ứng một phần. Với khoảng trống 3, E1 đo được lợi ích của việc trừ phần đã phủ. Với khoảng trống 4, công cụ đa tiêu chí đã có và ổn định giữa các bộ trọng số mẫu (E2), nhưng chưa được người quản lý thật sử dụng thử.');
K.p('**So với công trình liên quan.** Kết quả E1 phù hợp về chiều với lập luận của mô hình phủ cực đại {c:church} và với bảo đảm của thuật toán tham lam {c:nemhauser}: chọn theo phần chưa phủ cho bộ vị trí ít chồng lấn hơn. Số liệu của các công trình đó đo trên dữ liệu và bài toán khác nên chỉ dùng để tham chiếu thiết kế thí nghiệm, không so trực tiếp với số của đề tài. Với phần hiện trạng ở mục 3.2.2, các công trình trong nước cũng chỉ là tham chiếu về cách đo: Vu Anh Tuan và Duong Thanh Son {c:vuTuan} tính tỷ lệ dân số trong vùng đệm 500 m ở TP. Hồ Chí Minh, còn Buczek và cs. {c:buczek} đánh giá mức phủ khu dân cư ở Hà Nội; các công trình này dùng mạng trạm, nguồn dân số và thời điểm khác, trong khi đề tài tính trên dân khu dân cư ước tính, nên không so trực tiếp các tỷ lệ. Đề tài cũng chưa so G với lời giải tối ưu của bài toán quy hoạch nguyên, nên không biết G cách tối ưu bao xa trên dữ liệu này.');
K.p('**Hạn chế.** Các hạn chế chính của đề tài là:');
K.ds([
  'dân số khu dân cư là ước tính bằng phân bổ diện tích với mật độ trần chưa hiệu chỉnh; 34 phường/xã không có khu dân cư trên OSM; 10 phường có dân khu dân cư gán vượt dân phường (E4);',
  'dân số phường/xã lấy từ thuộc tính của dữ liệu OSM, chưa đối chiếu với số liệu thống kê chính thức, nên mọi con số về dân (kể cả dân khu dân cư ước tính từ đó) chỉ đúng tới mức của nguồn này;',
  'độ phủ tính theo đường chim bay quanh trạm, chưa theo mạng đường đi bộ; mạng đường chỉ có trục chính;',
  'sáu tuyến là tuyến mẫu do hệ thống sinh, nên tiêu chí "có tuyến buýt đi qua" và các thống kê theo tuyến không phản ánh mạng tuyến thật;',
  'không có dữ liệu nhu cầu đi lại (điểm đi – điểm đến, thẻ vé), nên "dân được phục vụ" là chỉ tiêu tiếp cận, không phải lượng hành khách;',
  'các hệ số quy đổi trong công thức (2.4), trọng số loại công trình và bốn bộ trọng số mẫu do nhóm đặt, chưa có ý kiến chuyên gia;',
  'mọi phép đo chạy trên một máy, một người dùng; ứng viên chỉ so giữa các phương án heuristic, chưa so với lời giải tối ưu.',
]);
K.p('**Phạm vi áp dụng.** Kết quả chỉ đúng với dữ liệu Hà Nội đã mô tả ở mục 3.1, bán kính 500 m và các tham số mặc định (bước rải 150 m, cách tối thiểu 300 m, ngưỡng 80 %). Muốn khái quát cho việc ra quyết định đặt trạm thật, cần thay dân số ước tính bằng dữ liệu dân cư chi tiết hơn, dùng mạng đường đầy đủ và khoảng cách theo mạng, nạp tuyến thật, và kiểm lại E1 – E3 trên dữ liệu đó.');
};
