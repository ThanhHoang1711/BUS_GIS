module.exports = (K, H) => {
K.h1('Chương 2. Mô hình hệ thống, phương pháp phân tích đề xuất trạm và phương pháp đánh giá', { soChuong: 2 });
K.p('Một hệ thống hỗ trợ đặt trạm chỉ dùng được khi nó vừa quản lý đúng dữ liệu nghiệp vụ, vừa tính được các chỉ tiêu phục vụ dân cư ngay trên dữ liệu đó. Chương này vì vậy gồm ba phần: mô hình hệ thống được xây dựng từ báo cáo khảo sát, phân tích, thiết kế của nhóm {c:nhom5} và các chỗ phải điều chỉnh khi cài đặt (mục 2.1); mô hình phân tích phục vụ và đề xuất vị trí trạm, kèm công thức (mục 2.2); kỹ thuật cài đặt và phương pháp đánh giá dùng ở Chương 3 (mục 2.3).');

// =====================================================================
K.h2('2.1. Mô hình hệ thống');
K.h3('2.1.1. Nhiệm vụ, cơ cấu tổ chức và quy trình nghiệp vụ');
K.p('Kết quả khảo sát ở giai đoạn trước {c:nhom5} xác định ba nhiệm vụ cơ bản là quản lý trạm, quản lý tuyến và đề xuất trạm mới, cộng thêm nhiệm vụ thống kê. Hai bộ phận sử dụng hệ thống có nhu cầu khác nhau: bộ phận quản lý cần cả tra cứu, cập nhật lẫn phân tích, còn bộ phận khách hàng chỉ cần xem và tra cứu trạm, tuyến theo thuộc tính hoặc theo không gian. Từ đó báo cáo trước tổng hợp bốn quy trình nghiệp vụ với 18 chức năng, được tóm lại trong Bảng {@b_quytrinh}.');
K.bang('b_quytrinh', 'Bốn quy trình nghiệp vụ và chức năng tương ứng (theo khảo sát của nhóm)', [
  { t: 'Quy trình', w: 2 }, { t: 'Bộ phận', w: 1.3 }, { t: 'Chức năng chính', w: 5 }], [
  ['Quản lý trạm xe buýt', 'Quản lý; khách hàng (chỉ xem, tra cứu)', 'Xem thông tin trạm; tra cứu theo thuộc tính; tra cứu theo không gian; cập nhật thuộc tính trạm'],
  ['Quản lý tuyến xe buýt', 'Quản lý; khách hàng (chỉ xem, tra cứu)', 'Xem thông tin tuyến; tra cứu theo thuộc tính; tra cứu theo không gian; cập nhật thuộc tính tuyến; gán trạm vào tuyến'],
  ['Đề xuất trạm xe mới', 'Quản lý', 'Chọn vùng phân tích; xác định khu vực thiếu trạm; xác định vị trí ứng viên; so sánh các ứng viên; đề xuất vị trí trạm'],
  ['Thống kê trạm xe buýt', 'Quản lý', 'Thống kê trạm theo khu vực; theo tuyến; thống kê phạm vi phục vụ; xuất file báo cáo'],
]);
K.p('Quy trình đề xuất trạm mới là phần mà khảo sát chỉ mô tả ở mức "hệ thống phân tích phân bố dân cư và phạm vi phục vụ của các trạm hiện có để xác định các khu vực có nhu cầu nhưng chưa được phục vụ". Câu mô tả đó chưa nói phân tích bằng chỉ tiêu nào, ứng viên được sinh ra sao và so sánh ứng viên theo tiêu chí gì; mục 2.2 lấp phần còn để ngỏ này.');

K.h3('2.1.2. Mô hình chức năng');
K.p('Sơ đồ phân rã chức năng (BFD) ở Hình {@h_bfd} chia hệ thống thành bốn nhánh ứng với bốn quy trình; sơ đồ luồng dữ liệu mức khung cảnh ở Hình {@h_dfd} đặt hệ thống giữa ba tác nhân ngoài là người quản lý, khách hàng và quản trị viên. Hai sơ đồ được giữ nguyên từ báo cáo thiết kế {c:nhom5}; phần cài đặt bổ sung các chức năng quản trị (người dùng, phân quyền, lịch sử truy cập, sao lưu) và chức năng chọn vị trí đa tiêu chí, được nêu ở mục 2.1.5.');
K.hinh('h_bfd', H('word_image1.jpeg'), 'Sơ đồ phân rã chức năng của hệ thống (nguồn: báo cáo thiết kế của nhóm)');
K.hinh('h_dfd', H('word_image5.jpeg'), 'Sơ đồ luồng dữ liệu mức khung cảnh (nguồn: báo cáo thiết kế của nhóm)', 12);

K.h3('2.1.3. Mô hình dữ liệu');
K.p('Mô hình dữ liệu được dựng theo trình tự chuẩn của phân tích hướng cấu trúc: mô hình thực thể liên kết mở rộng {c:chen} được chuyển về mô hình kinh điển, rồi mô hình hạn chế, và cuối cùng là mô hình quan hệ {c:codd}. Kết quả là 12 bảng nghiệp vụ, từ B01 (tuyến buýt) tới B10 (loại công trình), cộng hai bảng chi tiết B06.1 và B06.2 lưu khoảng cách từ trạm tới khu dân cư và tới công trình. Hình {@h_erd} là sơ đồ ERD mở rộng; hai sơ đồ trung gian và đặc tả dữ liệu đầy đủ được đưa vào Phụ lục A.');
K.hinh('h_erd', H('word_image8.jpeg'), 'Sơ đồ thực thể liên kết mở rộng (nguồn: báo cáo thiết kế của nhóm)');
K.p('Khi cài đặt trên PostgreSQL/PostGIS, mỗi bảng có đối tượng không gian được thêm một cột hình học khai báo hệ toạ độ WGS 84 (EPSG:4326): tuyến và đoạn đường là đường gấp khúc, trạm và công trình là điểm, phường/xã và khu dân cư là vùng. Tên định danh được viết chữ thường không dấu ngoặc kép (thiết kế ghi "maTuyen" thì cột là "matuyen"), và mọi bảng mới nằm trong một lược đồ riêng là "xebus", tách khỏi lược đồ "public" chứa dữ liệu gốc. Mô hình dữ liệu hệ thống sau khi bổ sung các bảng bảo mật được vẽ ở Hình {@h_mhdl}.');
K.hinh('h_mhdl', H('word_image16.jpeg'), 'Mô hình dữ liệu hệ thống gồm 12 bảng nghiệp vụ và 6 bảng bảo mật (nguồn: báo cáo thiết kế của nhóm)');

K.h3('2.1.4. Điểm lệch giữa thiết kế và cài đặt');
K.p('Thiết kế ở giai đoạn trước được lập khi chưa nạp dữ liệu thật, nên một số quyết định không còn đứng được khi gặp dữ liệu Hà Nội. Bảng {@b_lech} ghi lại các điểm lệch đó; mỗi dòng nêu bằng chứng khiến phải đổi và cách đã xử lý. Phần hạn chế của chính báo cáo thiết kế cũng đã dự báo hai điểm trong số này (quan hệ một trạm thuộc một tuyến, và kiểu dữ liệu mới ở mức ước lượng).');
K.bang('b_lech', 'Các điểm lệch giữa thiết kế ban đầu và bản cài đặt', [
  { t: 'Thiết kế ban đầu', w: 2.4 }, { t: 'Bằng chứng khi cài đặt', w: 3.2 }, { t: 'Xử lý trong bản cài đặt', w: 3.2 }], [
  ['Bảng quận/huyện (B03), phường thuộc quận', 'Cấp quận/huyện đã bãi bỏ năm 2025; Hà Nội còn 126 đơn vị cấp xã {c:nqhn}', 'Giữ bảng B03 rỗng; thống kê theo 126 phường/xã (51 phường, 75 xã) nạp từ shapefile'],
  ['Mỗi trạm, mỗi đoạn đường thuộc một tuyến', 'Một trạm thực tế phục vụ nhiều tuyến', 'Thêm bảng "tuyen_tram" (tuyến, trạm, thứ tự); cột "matuyen" của trạm giữ là tuyến chính'],
  ['Công trình (B09) là vùng sử dụng đất', 'Vùng đất thương mại, công viên… không cho biết điểm thu hút chuyến đi', '2 349 điểm công trình từ shapefile + 131 khu công nghiệp lấy điểm đại diện; mã loại theo nhóm thu hút'],
  ['Lớp giao thông gốc', 'Khai báo SRID 0 dù toạ độ là kinh/vĩ độ', 'Gán SRID 4326, không đổi toạ độ (đã kiểm md5) – ngoại lệ duy nhất có tác động vào lược đồ gốc'],
  ['Không có cột truy vết nguồn', 'Cần đối chiếu trạm, đường với bản ghi gốc OSM', 'Thêm "osm_id", "nguon_gid"'],
  ['Dân số khu dân cư nhập tay', 'Không có số liệu dân số theo khu', 'Ước tính bằng phân bổ dasymetric từ dân số phường (mục 2.2.2)'],
]);

K.h3('2.1.5. Thiết kế kiểm soát truy cập');
K.p('Phân quyền được làm ở mức ứng dụng theo mô hình phân quyền dựa trên vai trò {c:sandhu}: quyền gắn với nhóm người dùng chứ không gắn với từng tài khoản. Thiết kế giai đoạn trước xác định ba nhóm (Người quản lý, Khách hàng, Quản trị viên) và quyền C, E, R, D trên từng bảng; Bảng {@b_quyen} tóm tắt phần ma trận này. Mỗi màn hình và mỗi nút trong ứng dụng kiểm tra quyền của phiên làm việc trước khi hiện ra hoặc thực hiện.');
K.bang('b_quyen', 'Quyền dữ liệu theo nhóm người dùng (C: thêm, E: sửa, R: đọc, D: xoá)', [
  { t: 'Bảng', w: 3.6 }, { t: 'Người quản lý', w: 1.5 }, { t: 'Khách hàng', w: 1.5 }, { t: 'Quản trị viên', w: 1.5 }], [
  ['tuyenbuyt', 'E, R', 'R', 'R'],
  ['doanduong, quanhuyen, phuongxa, loaitram', 'R', 'R', 'R'],
  ['trambuyt', 'C, E, R', 'R', 'R'],
  ['phuongtien, khudancu, congtrinh, loaicongtrinh', 'R', '–', 'R'],
  ['ctpvkhudancu, ctpvcongtrinh', 'C, E, R, D', '–', 'R'],
], { canGiua: [1, 2, 3] });
K.p('Bản cài đặt thêm hai cơ chế mà thiết kế chưa có. Thứ nhất, người tự đăng ký tài khoản được xếp vào nhóm Khách hàng với trạng thái "Chờ duyệt" và chỉ đăng nhập được sau khi quản trị viên duyệt hoặc đổi nhóm. Thứ hai, chức năng chọn vị trí đặt trạm theo đa tiêu chí (mục 2.2.5) được cấp riêng cho nhóm Quản trị viên. Theo cấu hình hiện có trong CSDL, nhóm Người quản lý có 18 quyền, nhóm Khách hàng có 6 quyền và nhóm Quản trị viên có 13 quyền thuộc 11 chức năng (Phụ lục B). Ba chốt an toàn được cài trong lớp truy cập dữ liệu: không xoá, khoá hay chuyển nhóm quản trị viên đang hoạt động cuối cùng; người dùng không tự xoá chính mình; nhóm Quản trị viên luôn giữ quyền phân quyền.');

// =====================================================================
K.h2('2.2. Mô hình phân tích phục vụ và đề xuất vị trí trạm');
K.p('Khoảng trống 3 và 4 ở mục 1.3 là việc chấm điểm ứng viên độc lập dẫn tới chồng lấn vùng phủ, và việc thiếu một công cụ cân nhắc nhiều tiêu chí cho người quản lý. Vì vậy mô hình phân tích được dựng quanh một nguyên tắc: mọi chỉ tiêu đều tính trên phần dân cư và công trình **chưa** có trạm trong bán kính phục vụ, và mỗi lựa chọn đã đưa ra làm thay đổi giá trị của các lựa chọn còn lại. Các phép tính diện tích, khoảng cách và vùng đệm đều làm trên hệ toạ độ UTM múi 48N (EPSG:32648) để có đơn vị mét; bán kính phục vụ *r* là tham số, mặc định 500 m (mục 1.1.2).');

K.h3('2.2.1. Vùng phục vụ và tỷ lệ phục vụ khu dân cư');
K.p('Gọi *S* là tập trạm đang hoạt động và *B*(*s*, *r*) là hình tròn bán kính *r* quanh trạm *s*. Vùng phục vụ của mạng là hợp các hình tròn đó, *U*_{r} = ∪_{s∈S} *B*(*s*, *r*). Với khu dân cư *K*_{k}, tỷ lệ phục vụ được định nghĩa theo diện tích:');
K.ct('ct_tyle', '*T*_{k} = *A*(*K*_{k} ∩ *U*_{r}) / *A*(*K*_{k})');
K.p('Trong công thức ({@ct_tyle}), *A*(·) là diện tích (m²) và *T*_{k} nằm trong [0, 1]. Phần chưa được phục vụ của khu là *K*′_{k} = *K*_{k} \\ *U*_{r}; số dân chưa được phục vụ của khu bằng *D*_{k}·(1 − *T*_{k}), với *D*_{k} là dân số ước tính của khu (mục 2.2.2). Cách đo này giả định dân phân bố đều trong khu và dùng khoảng cách đường chim bay chứ không theo mạng đường; đây là một giới hạn của đề tài (mục 3.4).');

K.h3('2.2.2. Ước tính dân số khu dân cư');
K.p('Dữ liệu dân số chỉ có ở cấp phường/xã, dưới dạng thuộc tính đi kèm ranh giới phường/xã trong dữ liệu OSM, trong khi phép tính phục vụ cần dân số ở cấp khu dân cư. Đề tài dùng một dạng đơn giản của phân bổ dasymetric {c:mennis}: dân số phường được chia cho các khu dân cư nằm trong phường theo diện tích giao, với một mật độ trần để tránh dồn toàn bộ dân phường vào vài khu nhỏ (OSM chỉ vẽ một phần khu ở). Dân số của khu *k* là:');
K.ct('ct_dasy', '*D*_{k} = Σ_{p} min( *P*_{p} · *A*(*K*_{k} ∩ *X*_{p}) / *A*^{KDC}_{p} , ρ_{p} · *A*(*K*_{k} ∩ *X*_{p}) )');
K.p('Trong công thức ({@ct_dasy}), tổng lấy trên các phường *X*_{p} giao với khu *K*_{k}; *P*_{p} là dân số của phường theo dữ liệu (người); *A*^{KDC}_{p} là tổng diện tích các khu dân cư trong phường (m²); ρ_{p} là mật độ trần, bằng 40 000 người/km² với phường và 15 000 người/km² với xã. Các giá trị trần này là lựa chọn của nhóm để mật độ không vượt mức đô thị dày đặc, chưa được hiệu chỉnh bằng số liệu điều tra (nhận định, chưa kiểm chứng). Vì có mật độ trần, tổng dân số khu dân cư (2 284 098 người) nhỏ hơn tổng dân số phường (7 942 036 người): phần dân sống ngoài các khu đã vẽ trên OSM không vào phép tính phục vụ khu dân cư.');
K.p('Chức năng chọn vị trí đa tiêu chí (mục 2.2.5) cần thêm phần dân còn lại đó. Ở chức năng này, phần dân còn lại của mỗi phường (dân phường trừ dân các khu dân cư được gán cho phường) được rải đều trên diện tích phường nằm ngoài khu dân cư và ngoài mặt nước, nên về nguyên tắc tổng dân sau phân bổ khớp số liệu phường. Mục 3.3 (E4) kiểm tra mức khớp thực tế của nguyên tắc này.');

K.h3('2.2.3. Xác định khu vực thiếu trạm');
K.p('Một khu dân cư được coi là thiếu trạm khi tỷ lệ phục vụ *T*_{k} nhỏ hơn ngưỡng τ do người dùng chọn (mặc định 80 % ở bước đề xuất và 50 % ở màn hình phân tích thiếu trạm). Kết quả là danh sách khu dân cư thiếu trạm xếp theo số dân chưa được phục vụ, kèm khoảng cách tới trạm gần nhất và hình học phần chưa được phục vụ để tô trên bản đồ. Vùng phân tích có thể là một phường/xã, một vùng người dùng vẽ, hoặc toàn thành phố.');

K.h3('2.2.4. Sinh ứng viên và chọn tham lam theo độ phủ');
K.p('Hiện trạng trước khi sửa: phiên bản đầu (v1) của hàm đề xuất rải điểm dọc đường gần các khu thiếu trạm, chấm điểm từng điểm một lần theo số dân trong bán kính *r* cộng điểm công trình, rồi lấy các điểm điểm cao nhất với ràng buộc cách nhau tối thiểu. Do mỗi điểm được chấm độc lập, hai ứng viên đứng cạnh nhau cùng được tính trọn phần dân chung, nên danh sách đề xuất dễ dồn vào một cụm dân cư. Phiên bản này cũng tính cả công trình đã có trạm phục vụ và không loại các vị trí trên cầu, trong hầm.');
K.p('Phần đề tài cài đặt (v2) gồm tám bước, minh hoạ ở Hình {@h_quytrinh}:');
K.ds([
  'Xác định vùng phân tích (phường/xã, vùng vẽ hoặc toàn thành phố).',
  'Lấy phần chưa được phục vụ *K*′_{k} của các khu dân cư có *T*_{k} < τ (mục 2.2.1).',
  'Lấy các công trình chưa có trạm trong bán kính *r*; mỗi công trình *c* mang điểm *w*_{c}·*m*_{c}, với *w*_{c} là trọng số loại (Bảng {@b_loaict}) và *m*_{c} là mức độ ưu tiên (mặc định 1).',
  'Sinh ứng viên: rải điểm cách nhau 150 m dọc các đoạn đường đặt được trạm; khu thiếu trạm không có đoạn đường nào trong bán kính *r* thì lấy một điểm đại diện trong phần chưa phục vụ lớn nhất của khu.',
  'Loại ứng viên cách trạm hiện có dưới 300 m, nằm trên mặt nước, hoặc thuộc hầm, cầu vượt, đường dẫn lên cầu (nhận biết theo tên đường).',
  'Chấm điểm mọi ứng viên còn lại theo công thức (2.4).',
  'Chọn ứng viên có điểm cao nhất.',
  'Trừ phần đã phủ: cắt hình tròn *B*(*u*, *r*) của ứng viên vừa chọn khỏi phần chưa phục vụ của các khu, xoá các công trình đã được phủ, loại các ứng viên cách ứng viên vừa chọn dưới 300 m; quay lại bước 6 cho tới khi đủ *k* ứng viên hoặc điểm cao nhất không vượt 0,05.',
], { so: true });
K.hinh('h_quytrinh', H('quy_trinh_dexuat.png'), 'Quy trình đề xuất trạm phiên bản 2: bước 6–8 lặp lại sau mỗi lần chọn', 13);
K.p('Số dân mới mà ứng viên *u* phục vụ được và điểm của ứng viên là:');
K.ct('ct_danmoi', '*d*(*u*) = Σ_{k} *D*_{k} · *A*(*K*′_{k} ∩ *B*(*u*, *r*)) / *A*(*K*_{k})');
K.ct('ct_diem', '*S*(*u*) = 3 · *d*(*u*) / 1 000 + Σ_{c ∈ C′ ∩ B(u, r)} *w*_{c} · *m*_{c}');
K.p('Trong công thức ({@ct_danmoi}) và ({@ct_diem}), *K*′_{k} là phần chưa được phục vụ **tại thời điểm chấm** (thu nhỏ dần sau mỗi lần chọn), *C*′ là tập công trình chưa được phục vụ còn lại, hệ số 3 / 1 000 quy đổi 1 000 người mới được phục vụ thành 3 điểm. Với các trọng số ở Bảng {@b_loaict}, một bệnh viện chưa có trạm tương đương khoảng 833 người, một trường học khoảng 667 người. Các hệ số này là lựa chọn của nhóm để hai thành phần cùng thang đo, chưa được hiệu chỉnh bằng khảo sát nhu cầu (nhận định, chưa kiểm chứng).');
K.bang('b_loaict', 'Loại công trình thu hút chuyến đi và trọng số dùng trong công thức (2.4)', [
  { t: 'Mã', w: 0.8 }, { t: 'Loại công trình', w: 3 }, { t: 'Trọng số *w*', w: 1.2 }, { t: 'Số công trình', w: 1.4 }], [
  ['DH', 'Đại học – cao đẳng', '2,50', '20'], ['BV', 'Bệnh viện', '2,50', '41'], ['TH', 'Trường học', '2,00', '393'], ['CN', 'Khu công nghiệp', '2,00', '131'],
  ['TT', 'Trung tâm thương mại – siêu thị', '1,50', '644'], ['BL', 'Chợ', '1,50', '46'], ['HC', 'Hành chính – công cộng', '1,50', '195'],
  ['DL', 'Văn hoá – du lịch', '1,00', '180'], ['GT', 'Thể thao – vui chơi', '1,00', '73'], ['CV', 'Công viên', '1,00', '28'], ['YT', 'Phòng khám – y tế', '1,00', '47'],
  ['LT', 'Lưu trú', '0,30', '682'],
], { canGiua: [0, 2, 3] });
K.p('Việc chọn tham lam rồi trừ phần đã phủ chính là cách giải gần đúng quen thuộc của bài toán phủ cực đại {c:church}. Vì hàm "số dân được phủ" của một tập vị trí có tính dưới mô-đun, lời giải tham lam đạt ít nhất (1 − 1/e) ≈ 63 % giá trị tối ưu {c:nemhauser}; bảo đảm này áp dụng cho thành phần dân số, còn khi cộng thêm điểm công trình và ràng buộc khoảng cách 300 m thì đề tài không chứng minh lại. Như mục 1.3 đã nói, phần mới của đề tài không nằm ở thuật toán mà ở chỗ áp dụng nó trên phần dân **chưa** được phục vụ của dữ liệu Hà Nội, kèm các ràng buộc vị trí đặt được trạm.');
K.p('Hàm đánh giá một điểm bất kỳ do người dùng chọn trên bản đồ dùng cùng công thức ({@ct_diem}), để người quản lý so được vị trí tự đề xuất với các ứng viên của hệ thống. Ứng viên được chọn có thể ghi vào CSDL thành trạm trạng thái "Đề xuất" qua một hàm riêng, sinh mã kế tiếp và gán phường theo vị trí.');

K.h3('2.2.5. Đánh giá vị trí theo đa tiêu chí');
K.p('Công thức (2.4) chỉ có hai thành phần với hệ số cố định, trong khi người quản lý thường muốn cân thêm cấp đường, khoảng cách tới trạm cũ hay an toàn ở nút giao. Đề tài vì vậy thêm một chức năng chọn vị trí theo phân tích quyết định đa tiêu chí trên GIS {c:malczewski}: rải ứng viên dày (mỗi 50 m dọc đường trong vùng), tính năm tiêu chí đã chuẩn hoá về [0, 1] trong CSDL, rồi để ứng dụng cộng chúng theo trọng số người dùng kéo trên giao diện. Bảng {@b_tieuchi} mô tả năm tiêu chí.');
K.bang('b_tieuchi', 'Năm tiêu chí chọn vị trí đặt trạm', [
  { t: 'Tiêu chí', w: 1.7 }, { t: 'Ý nghĩa', w: 3.2 }, { t: 'Cách chuẩn hoá về [0, 1]', w: 3.6 }], [
  ['*c*_{dan} – nhu cầu dân cư', 'Dân chưa có trạm trong bán kính r', 'Dân trong r/2 tính đủ, phần r/2…r tính một nửa; chia cho phân vị 90 của vùng, cắt ở 1'],
  ['*c*_{ct} – công trình thu hút', 'Công trình trong bán kính r', 'Σ w·m·(1 − 0,5·d/r), công trình đã có trạm nhân 0,3; chia cho phân vị 90, cắt ở 1'],
  ['*c*_{tram} – xa trạm hiện có', 'Lấp khoảng trống mạng trạm', '< 150 m → 0; tăng tuyến tính tới 1 khi ≥ 400 m'],
  ['*c*_{gt} – giao thông', 'Cấp đường và tuyến buýt đi qua', '0,6 × (quốc lộ 1; tỉnh lộ 0,85; đường đô thị 0,7) + 0,4 nếu có tuyến buýt trong 30 m'],
  ['*c*_{tc} – tiếp cận an toàn', 'Không đặt sát nút giao', 'Cách nút giao (đỉnh mạng ≥ 3 cạnh) < 25 m → 0; tăng tuyến tính tới 1 khi ≥ 75 m'],
]);
K.p('Hai tiêu chí đầu chuẩn hoá theo phân vị 90 của vùng thay vì giá trị lớn nhất, vì một khu đô thị rất đông dân sẽ kéo mọi ứng viên khác về gần 0 nếu chia cho giá trị lớn nhất. Điểm tổng của ứng viên *u* với trọng số *w*_{i} là:');
K.ct('ct_dtc', 'Điểm(*u*) = 100 · Σ_{i} *w*_{i} · *c*_{i}(*u*) / Σ_{i} *w*_{i}');
K.p('Trong công thức ({@ct_dtc}), *i* chạy qua năm tiêu chí và *w*_{i} là số nguyên 0–10 người dùng đặt. Ứng dụng có sẵn bốn bộ trọng số mẫu (Bảng {@b_mau}); kéo trọng số chỉ làm ứng dụng tính lại điểm tổng, không gọi lại CSDL. Năm vị trí đề xuất được lấy theo điểm tổng giảm dần với ràng buộc cách nhau tối thiểu 400 m. Cần nói rõ rằng chức năng này chọn theo điểm độc lập có ràng buộc khoảng cách, không trừ phần đã phủ như mục 2.2.4; hai chức năng phục vụ hai việc khác nhau (liệt kê nhanh nhiều vị trí phủ rộng, và cân nhắc kỹ một khu vực), và Chương 3 đánh giá chúng bằng hai thí nghiệm riêng. Trọng số được đặt theo bộ mẫu chứ chưa xác định bằng so sánh cặp kiểu AHP {c:saaty}.');
K.bang('b_mau', 'Bốn bộ trọng số mẫu trong ứng dụng (thang 0–10)', [
  { t: 'Bộ trọng số', w: 2.6 }, { t: '*c*_{dan}', w: 1 }, { t: '*c*_{ct}', w: 1 }, { t: '*c*_{tram}', w: 1 }, { t: '*c*_{gt}', w: 1 }, { t: '*c*_{tc}', w: 1 }], [
  ['Cân bằng', '7', '5', '4', '2', '2'], ['Ưu tiên dân cư', '10', '3', '4', '2', '2'], ['Ưu tiên công trình', '4', '10', '3', '2', '2'], ['Lấp khoảng trống', '6', '3', '10', '2', '2'],
], { canGiua: [1, 2, 3, 4, 5] });

K.h3('2.2.6. Dựng hình tuyến bằng định tuyến');
K.p('Dữ liệu gốc không có hình học tuyến buýt, nên hình tuyến được dựng lại từ danh sách trạm theo thứ tự trên tuyến: mạng đường (1 252 đỉnh, 1 782 cạnh) được lập từ bảng đoạn đường bằng pgRouting {c:pgrouting}, mỗi cặp trạm liên tiếp được nối bằng đường đi ngắn nhất, và hình tuyến là ghép các đoạn đó. Sáu tuyến M01–M06 có trong CSDL là **tuyến mẫu do hệ thống sinh** để thử chức năng (102 lượt dừng), không phải lộ trình thật của các tuyến buýt Hà Nội. Mạng đường chỉ gồm các trục chính (quốc lộ, tỉnh lộ, đường đô thị), nên tuyến mẫu đi theo trục chính.');

// =====================================================================
K.h2('2.3. Kỹ thuật, công nghệ và phương pháp kiểm tra, đánh giá');
K.h3('2.3.1. Kiến trúc hệ thống');
K.p('Hệ thống gồm hai tầng chạy trên một máy (Hình {@h_kientruc}). Tầng ứng dụng là chương trình C# WinForms trên .NET Framework 4.7.2, dùng thư viện bản đồ MapWinGIS 4.9 (bản 64 bit) để hiển thị; mỗi lớp nghiệp vụ được nạp thành một shapefile trong bộ nhớ từ hình học dạng WKT đã chiếu sang Web Mercator (EPSG:3857). Tầng dữ liệu là PostgreSQL 17 với PostGIS 3.5 {c:postgis} và pgRouting 3.8; mọi phân tích không gian chạy trong CSDL dưới dạng hàm SQL hoặc PL/pgSQL, ứng dụng chỉ gửi tham số và nhận kết quả. Truy vấn từ ứng dụng luôn dùng tham số, không nối chuỗi với dữ liệu người dùng. Bản đồ nền được lấy qua một máy chủ tile nhỏ chạy cục bộ trong ứng dụng, vì MapWinGIS 4.9 chỉ tải tile qua HTTP trong khi các máy chủ bản đồ nền hiện chỉ phục vụ HTTPS.');
K.hinh('h_kientruc', H('kien_truc.png'), 'Kiến trúc hệ thống');

K.h3('2.3.2. Quy trình nạp và xử lý dữ liệu');
K.p('Dữ liệu được dựng bằng một dãy script SQL đánh số chạy theo thứ tự: tạo lược đồ và bảng, danh mục, chép dữ liệu từ lược đồ gốc, dựng tuyến mẫu, bảng bảo mật, hàm phân tích, gán SRID cho lớp giao thông, nạp phường/xã và công trình từ shapefile, ước tính dân số khu dân cư, hàm tiện ích, hàm đề xuất v2, thống kê, và chức năng chọn vị trí. Mọi script đều chạy lại được nhiều lần mà không nhân đôi dữ liệu, và có một script huỷ toàn bộ lược đồ "xebus" khi cần làm lại.');
K.p('Dữ liệu gốc được bảo vệ bằng một quy tắc cứng: lược đồ "public" chỉ được đọc, mọi bảng và hàm mới nằm trong lược đồ "xebus". Trước mỗi script thay đổi CSDL, nhóm sao lưu bằng pg_dump, đếm số dòng các bảng gốc, chạy script trong một giao dịch với chế độ dừng khi lỗi, rồi đếm lại để đối chiếu. Ngoại lệ duy nhất là việc gán SRID cho lớp giao thông gốc (Bảng {@b_lech}), làm theo yêu cầu của nhóm, không đổi toạ độ và đã kiểm tra bằng mã băm md5.');

K.h3('2.3.3. Kiểm tra tính đúng');
K.p('Tính đúng được kiểm ở ba mức. Ở mức dữ liệu, các phép kiểm gồm: số dòng bảng gốc trước và sau mỗi bước phải trùng nhau; mọi trạm, khu dân cư, công trình và đoạn đường phải được gán phường; mỗi tuyến mẫu phải có hình học. Ở mức phân tích, tổng dân sau phân bổ dasymetric được đối chiếu với tổng dân phường. Ở mức chức năng, các hàm ghi dữ liệu được thử trong giao dịch rồi huỷ (ROLLBACK), còn các hàm của ứng dụng được gọi trực tiếp qua phản chiếu (reflection) trên bản biên dịch mà không cần mở giao diện. Phép kiểm được thực hiện bằng máy, không bằng suy diễn hình thức.');

K.h3('2.3.4. Phương pháp đánh giá');
K.p('Ba câu hỏi nghiên cứu ở Mở đầu được trả lời bằng bốn thí nghiệm có đối chứng chạy trên dữ liệu thật. Bảng {@b_doichung} liệt kê các phương án đối chứng, Bảng {@b_chiso} nêu chỉ số và câu hỏi mà mỗi chỉ số trả lời, còn Bảng {@b_tn} là thiết kế bốn thí nghiệm.');
K.bang('b_doichung', 'Phương án đề xuất và các phương án đối chứng', [
  { t: 'Mã', w: 0.8 }, { t: 'Phương án', w: 4.2 }, { t: 'Đo gì', w: 3.4 }], [
  ['G', 'Đề xuất v2: chọn tham lam, trừ phần đã phủ sau mỗi lần chọn (mục 2.2.4)', 'Dân và công trình chưa phục vụ được phủ thêm'],
  ['I', 'Đối chứng chấm điểm độc lập: cùng tập ứng viên, cùng công thức (2.4), xếp theo điểm ban đầu, chỉ ràng buộc cách nhau ≥ 300 m', 'Phần lợi ích do việc "trừ phần đã phủ"'],
  ['R', 'Đối chứng ngẫu nhiên: chọn ngẫu nhiên trong các ứng viên có điểm > 0,05, cách nhau ≥ 300 m; 30 hạt giống', 'Mức nền khi chỉ dùng tập ứng viên đã lọc'],
  ['P1–P4', 'Bốn bộ trọng số mẫu của chức năng đa tiêu chí (Bảng {@b_mau})', 'Độ ổn định thứ hạng giữa các bộ trọng số'],
  ['B2', 'Xếp hạng chỉ theo tiêu chí dân cư (trọng số 1, 0, 0, 0, 0)', 'Mức khác biệt do bốn tiêu chí còn lại'],
]);
K.p('Đối chứng I dùng chung tập ứng viên, cách chấm và ràng buộc khoảng cách với G, chỉ khác ở việc không trừ phần đã phủ, nên hiệu G − I đo đúng phần đóng góp của bước 8. Đối chứng R chọn trong các ứng viên đã được lọc bằng chính các bước 2–5, nên nó là một mức nền "có hiểu biết", cao hơn việc đặt trạm hoàn toàn ngẫu nhiên.');
K.bang('b_chiso', 'Chỉ số đánh giá', [
  { t: 'Chỉ số', w: 4 }, { t: 'Đơn vị', w: 1.2 }, { t: 'Câu hỏi', w: 1 }], [
  ['Dân chưa được phục vụ nằm trong **hợp** các vòng *r* của bộ vị trí (phần chồng lấn tính một lần)', 'người', 'RQ1'],
  ['Số công trình chưa được phục vụ được phủ', 'công trình', 'RQ1'],
  ['Số trạm đã đặt; dân được phủ trên một trạm', 'trạm; người/trạm', 'RQ1'],
  ['Tỷ lệ chồng lấn = Σ dân phủ riêng từng vị trí ÷ dân phủ của cả bộ − 1', '%', 'RQ1'],
  ['Hệ số Kendall τ-b giữa hai cách xếp hạng {c:kendall}', '–', 'RQ2'],
  ['Tỷ lệ 5 vị trí đề xuất trùng nhau (cách nhau ≤ 200 m)', '%', 'RQ2'],
  ['Thời gian phản hồi của hàm phân tích', 'ms', 'RQ3'],
], { canGiua: [1, 2] });
K.bang('b_tn', 'Thiết kế bốn thí nghiệm', [
  { t: 'Thí nghiệm', w: 1.6 }, { t: 'Giả thuyết', w: 3.2 }, { t: 'Biến thay đổi', w: 2 }, { t: 'Số lượt', w: 2.2 }], [
  ['E1 – chọn tham lam theo phủ', 'H1: với cùng số vị trí, G phủ thêm nhiều dân chưa phục vụ hơn I và R', 'Phương án G / I / R; số vị trí k', '126 phường (k = 5) + toàn thành phố (k = 10, 20); R: 30 hạt giống'],
  ['E2 – độ ổn định đa tiêu chí', 'H2: thứ hạng giữa các bộ trọng số mẫu ổn định (τ ≥ 0,7) và khác rõ với B2', 'Bộ trọng số P1–P4, B2', '125 phường có ≥ 10 ứng viên'],
  ['E3 – thời gian phản hồi', 'H3: một phường < 1 s; toàn thành phố < 10 s', 'Hàm; quy mô vùng', '10 lượt mỗi phép đo, sau 1 lượt làm nóng'],
  ['E4 – tính đúng và an toàn dữ liệu', 'Dữ liệu gốc không đổi; dân sau phân bổ khớp dân phường; phân quyền đúng thiết kế', '–', 'Toàn bộ CSDL'],
]);
K.p('Về thống kê, mỗi chỉ số lặp lại được báo cáo bằng trung vị kèm khoảng tứ phân vị [Q1–Q3]. Hiệu giữa G và từng đối chứng trên các phường được kiểm bằng kiểm định dấu hạng Wilcoxon ghép cặp {c:wilcoxon}, dùng xấp xỉ chuẩn có hiệu chỉnh hạng trùng và bỏ các cặp có hiệu bằng 0. Với E2, hệ số Kendall τ-b được tính trên tối đa 400 ứng viên lấy đều theo mã trong mỗi phường để giới hạn chi phí O(*n*²). Mọi thí nghiệm chạy trong giao dịch rồi huỷ, chỉ tạo đối tượng tạm, và kết quả âm được giữ lại trong báo cáo.');

K.h3('Tiểu kết chương 2');
K.p('Chương này đã chốt ba nhóm nội dung: mô hình hệ thống, mô hình phân tích và phương pháp đánh giá. Với mô hình hệ thống, thiết kế 12 bảng nghiệp vụ và 6 bảng bảo mật của giai đoạn trước được giữ, cộng sáu điểm điều chỉnh khi gặp dữ liệu thật, trong đó quan trọng nhất là chuyển sang 126 phường/xã và tách quan hệ tuyến – trạm thành bảng riêng. Với mô hình phân tích, mọi chỉ tiêu đều tính trên phần dân và công trình chưa được phục vụ; đề xuất trạm dùng chọn tham lam có trừ phần đã phủ theo công thức (2.4), còn chọn vị trí dùng năm tiêu chí chuẩn hoá theo công thức (2.5). Với phương pháp đánh giá, ba đối chứng G, I, R tách riêng được đóng góp của bước trừ phần đã phủ, còn bộ trọng số B2 cho biết bốn tiêu chí phụ làm thay đổi kết quả tới đâu.');
K.p('Các việc còn để ngỏ là: khoảng cách vẫn tính theo đường chim bay, các hệ số quy đổi và mật độ trần chưa được hiệu chỉnh, và trọng số đa tiêu chí chưa xác định bằng ý kiến chuyên gia. Chương 3 đo các phương án trên dữ liệu Hà Nội theo phương pháp ở mục 2.3.4.');
};
