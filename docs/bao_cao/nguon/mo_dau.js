module.exports = (K, H) => {
K.chuong = 'MĐ';
K.h1('Mở đầu');
K.p('Đề tài xây dựng một hệ thống thông tin địa lý (GIS) quản lý trạm, tuyến xe buýt của Hà Nội và nghiên cứu cách chọn vị trí trạm mới theo phần dân cư, công trình **chưa** được trạm hiện có phục vụ, để người quản lý biết nên đặt *k* trạm mới ở đâu thì phủ thêm được nhiều người nhất.');

K.h2('1. Tính cấp thiết của đề tài');
K.p('Xe buýt là phương tiện vận tải công cộng chủ lực của Hà Nội, và một tuyến xe buýt chỉ phục vụ được những người đi bộ tới được trạm của nó. Vì vậy, chất lượng phục vụ của mạng xe buýt phụ thuộc không chỉ vào số tuyến mà còn vào việc trạm được đặt ở đâu so với nơi người dân sống và nơi họ cần đến. Khi thành phố mở rộng các khu đô thị mới và sắp xếp lại đơn vị hành chính, câu hỏi "khu nào còn thiếu trạm và nên đặt trạm mới ở đâu" phải được trả lời lại trên dữ liệu mới, thay vì dựa vào kinh nghiệm hay khảo sát thủ công từng khu.');
K.p('Các công cụ để trả lời câu hỏi đó đã có từ lâu nhưng nằm rải rác. Hệ quản trị CSDL không gian như PostgreSQL/PostGIS cho phép lưu và phân tích trạm, đường, khu dân cư ngay trong CSDL {c:postgis}; lý thuyết chọn vị trí theo độ phủ cho biết cách chọn một tập vị trí phủ được nhiều nhu cầu nhất {c:church}; phân tích đa tiêu chí trên GIS cho phép cân nhắc nhiều yếu tố cùng lúc {c:malczewski}. Tuy vậy, các công cụ này để ngỏ việc ghép chúng thành một hệ thống mà người quản lý dùng được hằng ngày: dựng dân số ở cấp khu dân cư khi số liệu chỉ có theo phường, sinh ứng viên ở những chỗ thực sự đặt được trạm, và cho người quản lý thay đổi tiêu chí rồi xem ngay kết quả.');
K.p('Hiện trạng ở Hà Nội cho thấy rõ nhu cầu đó. Thứ nhất, với bán kính phục vụ 500 m, chỉ khoảng 35,6 % dân của các khu dân cư (theo ước tính trên dữ liệu OpenStreetMap) có trạm trong bán kính, và 9 trên 126 phường/xã chưa có trạm nào (mục 3.2.2). Thứ hai, thiết kế hệ thống ở giai đoạn trước của nhóm {c:nhom5} đã xác định quy trình "đề xuất trạm xe mới" nhưng dừng ở mô tả nghiệp vụ, chưa nêu chỉ tiêu, cách sinh và cách so sánh ứng viên, và chưa được cài đặt, kiểm thử với dữ liệu thật. Thứ ba, cấp quận/huyện đã bãi bỏ năm 2025 và Hà Nội còn 126 đơn vị cấp xã {c:nqhn}, nên mọi thống kê theo quận trong các thiết kế cũ cần làm lại theo phường/xã (mục 2.1.4). Thứ tư, khi thử chấm điểm từng ứng viên độc lập rồi lấy các ứng viên điểm cao nhất, các ứng viên dồn vào cùng một cụm dân cư; trên toàn thành phố với 20 trạm, phần chồng lấn lên tới 69,9 % (mục 3.3).');
K.p('Vì vậy, cần có một hệ thống vừa quản lý dữ liệu trạm, tuyến theo đúng phân quyền nghiệp vụ, vừa phân tích được phần dân cư chưa được phục vụ và đề xuất vị trí trạm mới theo độ phủ, với kết quả được kiểm chứng trên dữ liệu thật. Đó là nội dung của đề tài.');

K.h2('2. Tổng quan tình hình nghiên cứu');
K.p('Chương 1 trình bày chi tiết; dưới đây là ba điểm chính. Trên thế giới, bài toán chọn vị trí theo độ phủ đã được phát biểu từ những năm 1970 dưới dạng phủ tập hợp {c:toregas} và phủ cực đại {c:church}, với lời giải gần đúng bằng thuật toán tham lam có bảo đảm lý thuyết {c:nemhauser}; các mô hình phủ được dùng để đánh giá khả năng tiếp cận giao thông công cộng {c:murray1998}, trong khi phân tích đa tiêu chí {c:malczewski} và bản đồ dân số dasymetric {c:mennis} cung cấp các đầu vào cho bài toán.');
K.p('Trong nước, các công trình đã khảo sát tập trung vào CSDL quản lý và tra cứu tuyến xe buýt {c:doNu}, đánh giá khả năng tiếp cận của mạng hiện có ở Hà Nội và TP. Hồ Chí Minh {c:buczek, lePL, vuTuan}, và chọn vị trí trạm bằng chồng lớp đa tiêu chí cho một tuyến xe buýt nhanh {c:phanVu}. Chưa thấy công trình nào gắn đánh giá phục vụ với việc chọn một tập trạm mới trong cùng một hệ thống quản lý, trên ranh giới phường/xã của Hà Nội sau năm 2025.');
K.p('Từ đó có thể chỉ ra bốn khoảng trống (mục 1.3): thiếu hệ thống tích hợp quản lý và phân tích phục vụ trên dữ liệu Hà Nội sau năm 2025; thiếu dân số ở cấp khu dân cư; chấm điểm ứng viên độc lập gây chồng lấn; và thiếu công cụ đa tiêu chí tương tác có kiểm tra độ ổn định. Đề tài nhận cả bốn, trong đó khoảng trống 2 chỉ được đáp ứng một phần, còn tối ưu mạng tuyến và dữ liệu nhu cầu đi lại thật nằm ngoài phạm vi vì cần dữ liệu mà nhóm chưa có. Nhận định này chỉ dựa trên các công trình đã khảo sát, không phải khẳng định về mọi công trình hiện có.');

K.h2('3. Mục tiêu nghiên cứu');
K.p('Mục tiêu chung của đề tài là xây dựng hệ thống GIS hỗ trợ quản lý, phân tích và thiết lập trạm xe buýt trên địa bàn thành phố Hà Nội, nhằm giúp người quản lý xác định khu vực thiếu trạm và chọn vị trí trạm mới dựa trên phần dân cư, công trình chưa được phục vụ. Để đạt mục tiêu đó, đề tài đặt ra ba mục tiêu cụ thể:');
K.ds([
  'Xây dựng CSDL không gian và phần mềm quản lý trạm, tuyến có phân quyền theo nhóm người dùng, trên dữ liệu thật của 126 phường/xã Hà Nội.',
  'Đề xuất và cài đặt quy trình chọn vị trí trạm mới theo độ phủ phần dân cư, công trình chưa được phục vụ, có ràng buộc vị trí đặt được trạm.',
  'Xây dựng công cụ đánh giá vị trí theo năm tiêu chí có trọng số điều chỉnh được, và đánh giá cả hai phương pháp bằng thực nghiệm có đối chứng.',
], { so: true });

K.h2('4. Đối tượng và phạm vi nghiên cứu');
K.ds([
  '**Đối tượng nghiên cứu:** mạng trạm xe buýt, khu dân cư, công trình thu hút chuyến đi và các phương pháp đánh giá phục vụ, chọn vị trí trạm.',
  '**Phạm vi nghiên cứu:** toàn thành phố Hà Nội theo 126 đơn vị cấp xã sau sắp xếp năm 2025; vùng phục vụ theo khoảng cách đường chim bay (mục 1.1.2); phân quyền ở mức ứng dụng.',
  '**Ngoài phạm vi:** tối ưu lộ trình tuyến, lịch chạy, dữ liệu nhu cầu đi lại (điểm đi – điểm đến, thẻ vé), vị trí xe theo thời gian thực. Các hướng này chỉ được nêu ở phần kiến nghị.',
  '**Khu vực và dữ liệu thực nghiệm:** 1 258 trạm, 1 782 đoạn đường, 859 khu dân cư, 2 480 công trình từ OpenStreetMap; dân số phường theo dữ liệu OSM, dân số khu dân cư ước tính; 6 tuyến mẫu do hệ thống sinh (mục 3.1).',
]);

K.h2('5. Nội dung nghiên cứu');
K.p('Các nội dung nghiên cứu, vị trí trình bày và kết quả tương ứng được ghi ở Bảng {@b_noidung}.');
K.bang('b_noidung', 'Nội dung nghiên cứu, vị trí trình bày và kết quả', [
  { t: 'Nội dung', w: 3.4 }, { t: 'Chương/mục', w: 1.4 }, { t: 'Kết quả', w: 3.4 }], [
  ['Tổng quan cơ sở lý luận và các công trình liên quan; xác định khoảng trống', '1.1 – 1.3', 'Bốn khoảng trống và ba đóng góp hướng tới'],
  ['Khảo sát, phân tích, thiết kế hệ thống; điều chỉnh khi cài đặt', '2.1', 'Mô hình 19 bảng, sáu điểm lệch đã xử lý, ma trận phân quyền'],
  ['Mô hình phân tích phục vụ, đề xuất trạm, đánh giá đa tiêu chí', '2.2', 'Năm công thức, quy trình tám bước, năm tiêu chí'],
  ['Cài đặt CSDL và phần mềm', '2.3, 3.2.1', 'Hệ thống chạy trên dữ liệu thật'],
  ['Thực nghiệm có đối chứng E1–E4', '3.3', 'Trả lời RQ1–RQ3, kiểm tra tính đúng'],
  `[CẦN BỔ SUNG: đối chiếu với nội dung trên phiếu đề tài đã duyệt]`.split('|').concat(['–', '–']),
]);

K.h2('6. Câu hỏi nghiên cứu và giả thuyết');
K.p('Ba câu hỏi nghiên cứu dưới đây được đặt ra trước khi đo; Chương 3 kiểm chứng giả thuyết, kể cả khi kết quả bác bỏ giả thuyết (Bảng {@b_rq}).');
K.bang('b_rq', 'Câu hỏi nghiên cứu và giả thuyết', [{ t: 'Câu hỏi', w: 4 }, { t: 'Giả thuyết (chỉ số)', w: 4 }], [
  ['RQ1. Với cùng số trạm mới, chọn tham lam có trừ phần đã phủ có phủ thêm nhiều dân chưa được phục vụ hơn chấm điểm độc lập và chọn ngẫu nhiên không?', 'H1: phương án G phủ thêm nhiều dân hơn I và R (dân được phủ trong hợp các vòng phục vụ; số trạm; tỷ lệ chồng lấn)'],
  ['RQ2. Xếp hạng vị trí theo năm tiêu chí có ổn định khi đổi giữa các bộ trọng số mẫu không, và khác bao nhiêu so với xếp chỉ theo dân cư?', 'H2: Kendall τ-b giữa các bộ mẫu ≥ 0,7; khác rõ so với xếp chỉ theo dân cư (τ-b; tỷ lệ trùng 5 vị trí đề xuất)'],
  ['RQ3. Các phân tích có trả lời đủ nhanh để dùng tương tác trên máy để bàn không?', 'H3: một phường/xã < 1 s; toàn thành phố < 10 s (thời gian trung vị 10 lượt)'],
]);

K.h2('7. Phương pháp nghiên cứu');
K.p('Về nghiên cứu tài liệu, đề tài tổng hợp lý thuyết chọn vị trí theo độ phủ, phân tích đa tiêu chí trên GIS, bản đồ dân số dasymetric và mô hình phân quyền dựa trên vai trò, rồi đối chiếu với thiết kế hệ thống ở giai đoạn trước của nhóm.');
K.p('Về thiết kế và kiểm tra tính đúng, hệ thống được phân tích, thiết kế theo hướng cấu trúc (sơ đồ phân rã chức năng BFD, sơ đồ luồng dữ liệu DFD, mô hình thực thể liên kết ERD và mô hình quan hệ), cài đặt trên PostgreSQL/PostGIS/pgRouting và C# WinForms; tính đúng được kiểm bằng máy: đếm dòng dữ liệu gốc trước và sau, đối chiếu tổng dân sau phân bổ với dân phường, thử các hàm ghi dữ liệu trong giao dịch rồi huỷ.');
K.p('Về thực nghiệm có đối chứng, phương án đề xuất được so với hai đối chứng (chấm điểm độc lập, chọn ngẫu nhiên) trên toàn bộ 126 phường/xã và trên toàn thành phố; đối chứng ngẫu nhiên lặp 30 hạt giống; kết quả báo cáo bằng trung vị [Q1–Q3], hiệu ghép cặp kiểm bằng kiểm định Wilcoxon; thời gian đo 10 lượt sau một lượt làm nóng. Kết quả âm được giữ lại và công bố.');

K.h2('8. Đóng góp của đề tài');
K.p('Đề tài có ba đóng góp, mỗi đóng góp được kiểm chứng ở các mục nêu kèm theo.');
K.p('Thứ nhất, đề tài xây dựng một hệ thống GIS tích hợp quản lý trạm, tuyến, phân tích phục vụ, đề xuất trạm và thống kê, chạy trên dữ liệu thật của 126 phường/xã Hà Nội sau sắp xếp năm 2025, có phân quyền cho ba nhóm người dùng. Đóng góp này ứng với khoảng trống 1 và một phần khoảng trống 2, được kiểm bằng thí nghiệm E4 (mục 3.3).');
K.p('Thứ hai, đề tài đề xuất và cài đặt quy trình chọn vị trí trạm mới theo phần dân cư, công trình chưa được phục vụ, chọn tham lam có trừ phần đã phủ và có ràng buộc vị trí đặt được trạm. Đóng góp này ứng với khoảng trống 3, được kiểm bằng thí nghiệm E1 (mục 3.3).');
K.p('Thứ ba, đề tài xây dựng công cụ đánh giá vị trí theo năm tiêu chí chuẩn hoá có trọng số điều chỉnh tức thời, kèm phép đo độ ổn định thứ hạng giữa các bộ trọng số. Đóng góp này ứng với khoảng trống 4, được kiểm bằng thí nghiệm E2 và E3 (mục 3.3).');
K.p('Về ý nghĩa thực tiễn, người quản lý có thể dùng hệ thống để xem ngay khu nào thiếu trạm và so sánh các vị trí trạm mới trên bản đồ, với số liệu được nêu rõ là ước tính. Việc dùng mô hình phủ cực đại và thuật toán tham lam đã có tiền lệ nên không phải là điểm mới của đề tài.');

K.h2('9. Bố cục của báo cáo');
K.p('Ngoài Mở đầu, Kết luận và kiến nghị, Tài liệu tham khảo và Phụ lục, báo cáo gồm ba chương. Chương 1 trình bày cơ sở lý luận về GIS, vùng phục vụ, bài toán chọn vị trí theo độ phủ, phân tích đa tiêu chí, dân số dasymetric, tổng quan các công trình liên quan và khoảng trống nghiên cứu. Chương 2 trình bày mô hình hệ thống, mô hình phân tích phục vụ và đề xuất vị trí trạm, kỹ thuật cài đặt và phương pháp đánh giá. Chương 3 trình bày dữ liệu thực nghiệm, kết quả xây dựng hệ thống, bốn thí nghiệm E1–E4 và phần thảo luận trả lời các câu hỏi nghiên cứu.');
};
