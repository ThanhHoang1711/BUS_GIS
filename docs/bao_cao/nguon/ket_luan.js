module.exports = (K, H) => {
K.chuong = 'KL';
K.h1('Kết luận và kiến nghị');
K.h2('Kết luận');
K.p('Đề tài đã xây dựng một hệ thống GIS quản lý, phân tích và thiết lập trạm xe buýt chạy trên dữ liệu thật của Hà Nội: CSDL PostgreSQL/PostGIS gồm 19 bảng và 20 hàm phân tích trong một lược đồ riêng, phần mềm C# WinForms với các chức năng quản lý trạm, tuyến, phân tích khu vực thiếu trạm, đề xuất trạm mới, chọn vị trí đa tiêu chí, thống kê và quản trị, phân quyền cho ba nhóm người dùng. Thiết kế của giai đoạn trước được giữ, kèm sáu điểm điều chỉnh khi gặp dữ liệu thật; dữ liệu gốc không bị thay đổi trong toàn bộ quá trình thực nghiệm. Trên dữ liệu này, 35,6 % dân khu dân cư (ước tính) có trạm trong 500 m và 9 trên 126 phường/xã chưa có trạm.');
K.p('Câu hỏi RQ1 được ủng hộ, với điều kiện đo. Chọn tham lam có trừ phần đã phủ phủ thêm nhiều dân chưa được phục vụ hơn chấm điểm độc lập: +8,0 % trên tổng 109 phường/xã có ứng viên, gấp 1,22 lần ở toàn thành phố với 10 trạm và 1,45 lần với 20 trạm; đồng thời dùng ít trạm hơn 13,1 % ở cấp phường và giảm chồng lấn từ 35,9 % xuống 13,7 %. Phương án đề xuất vẫn kém chấm điểm độc lập ở 4 phường/xã, nên vế "phủ nhiều hơn ở mọi vùng" không được ủng hộ.');
K.p('Câu hỏi RQ2 được ủng hộ một phần. Thứ hạng giữa bốn bộ trọng số mẫu ổn định (Kendall τ-b trung vị 0,74 – 0,92), nhưng năm vị trí đề xuất của ba trong bốn bộ mẫu vẫn trùng trung vị 4 trên 5 vị trí với cách xếp chỉ theo dân cư; các tiêu chí phụ chủ yếu sắp xếp lại các vị trí hạng trung bình.');
K.p('Câu hỏi RQ3 được ủng hộ một phần. Mọi phân tích ở cấp phường/xã trả lời dưới 0,7 s; ở cấp toàn thành phố, thống kê và phân tích thiếu trạm dưới 1,2 s, nhưng đề xuất trạm với 10 vị trí mất 13,1 s, vượt ngưỡng 10 s đặt ra.');
K.p('Thí nghiệm kiểm tra tính đúng cho thấy phân bổ dân số dasymetric chỉ khớp dân phường ở mức tổng (lệch 1,6 %), chưa khớp từng phường do cách gán khu dân cư vắt qua ranh giới. Ba đóng góp nêu ở mục 1.3 vì vậy được kiểm chứng ở các mức khác nhau: hệ thống tích hợp là có, với giới hạn của dữ liệu dân số ước tính; quy trình chọn vị trí theo độ phủ là có, trong điều kiện đo trên mô hình dân số và khoảng cách đường chim bay; công cụ đa tiêu chí là có, nhưng mức khác biệt so với xếp theo dân cư ở các vị trí đứng đầu nhỏ hơn giả thuyết.');
K.p('Về sản phẩm, đề tài bàn giao mã nguồn ứng dụng, bộ script dựng CSDL chạy lại được, và bộ script thực nghiệm E1–E4 cùng số liệu gốc để kiểm lại các con số trong báo cáo.');

K.h2('Kiến nghị và hướng phát triển');
K.ds([
  'Gán dân khu dân cư theo phần giao với từng phường thay vì gán cả khu cho một phường, để phân bổ dasymetric khớp dân từng phường (mục 3.3, E4).',
  'Thay khoảng cách đường chim bay bằng khoảng cách theo mạng đường đi bộ khi có mạng đường đầy đủ hơn (mục 1.1.2).',
  'Nạp lộ trình và danh sách trạm của các tuyến buýt thật thay cho sáu tuyến mẫu (mục 2.2.6).',
  'Hiệu chỉnh hệ số quy đổi trong công thức (2.4) và trọng số đa tiêu chí bằng ý kiến chuyên gia theo phương pháp AHP (mục 2.2.5).',
  'Đo bổ sung khi có dữ liệu nhu cầu đi lại (điểm đi – điểm đến, thẻ vé) để chuyển chỉ tiêu "dân được phục vụ" thành lượng hành khách tiềm năng.',
  'Tăng tốc đề xuất trạm toàn thành phố bằng cách chỉ chấm lại các ứng viên nằm trong bán kính 2r quanh vị trí vừa chọn (nhận định, chưa kiểm chứng).',
  'So sánh lời giải tham lam với lời giải tối ưu của bài toán quy hoạch nguyên trên một số phường để biết khoảng cách tới tối ưu (mục 3.4).',
  'Chuyển giao diện tra cứu cho khách hàng sang WebGIS để hành khách dùng được trên điện thoại.',
]);
};
