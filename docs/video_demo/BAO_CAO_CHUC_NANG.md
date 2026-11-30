# Báo cáo chức năng đã trình diễn – Video demo XeBus GIS

**File:** `XeBus_GIS_demo.mp4` · 3:59 · MP4 H.264 · 1920×1080 · 30 FPS · âm thanh AAC stereo · phụ đề tiếng Việt in sẵn và file `phu_de.srt` (37 đoạn).

## Chức năng có trong video

| Thời gian | Chức năng | Nội dung trình diễn | Kết quả thật trong app |
|---|---|---|---|
| 00:00–00:07 | Trang đăng nhập | Giao diện và video nền (không đăng nhập) | 1.258 trạm, 6 tuyến, 126 phường/xã |
| 00:20–00:37 | Tổng quan | Chỉ số hiện trạng, thanh menu | 9 phường/xã chưa có trạm; 35,6% dân KDC trong 500 m |
| 00:37–00:45 | Bản đồ GIS | Toàn thành phố, phóng về trung tâm | 7 lớp dữ liệu |
| 00:45–00:57 | Tra cứu trạm theo thuộc tính | Gõ "cau giay" không dấu | 6 trạm |
| 00:57–01:04 | Tra cứu theo bán kính | Chọn điểm, vòng 500 m | 2 trạm |
| 01:04–01:10 | Tra cứu theo vùng vẽ | Vẽ đa giác 4 đỉnh | 10 trạm |
| 01:10–01:25 | Thẻ thông tin trạm | TR0152, chuyển sang tuyến M01 | Tuyến đi qua: M01, M03 |
| 01:25–01:45 | Xem tuyến | M03, M01 với số thứ tự trạm | M01: 27 trạm, 15,75 km |
| 01:45–02:05 | Trạm trên tuyến, tìm tuyến gần điểm | Chọn trạm trong danh sách; bấm điểm | 2 tuyến trong 300 m |
| 02:05–02:11 | Tìm nhanh | Danh sách gợi ý, chọn kết quả | 7 kết quả |
| 02:11–02:25 | Đo đạc | Đo dài, đo diện tích | 1.287 m; 49,7 ha |
| 02:25–02:40 | Lớp và chú giải | Bật, tắt Khu dân cư, Công trình | 859 khu; 2.480 công trình |
| 02:40–02:53 | Phân tích thiếu trạm | Phường Từ Liêm | 15 khu; 53.453 người (ước tính) |
| 02:53–03:07 | Đề xuất vị trí | Ứng viên, phương án số 1 | Khu đô thị Mỹ Đình 2: 22.566 dân (ước tính), 13 công trình |
| 03:07–03:25 | Chọn vị trí đa tiêu chí | 5 tiêu chí, kéo trọng số, radar (tài khoản Quản trị viên) | Thứ hạng đổi khi trọng số Dân cư giảm từ 7 xuống 2 |
| 03:25–03:50 | Thống kê phạm vi phục vụ | Bản đồ màu theo phường/xã, biểu đồ, bảng | Bán kính 500 m |

## Chức năng không đưa vào video

| Chức năng | Lý do |
|---|---|
| Quản lý phương tiện | Không có module: chỉ 6 xe mẫu và một ô chọn trong form sửa trạm |
| Nhà chờ | Không có dữ liệu riêng |
| Đăng nhập thật; lưu trạm/tuyến; gán trạm; tạo trạm đề xuất; quản trị; sao lưu | Video chỉ đọc, không ghi dữ liệu |
| Xuất Excel thật | Chỉ đưa con trỏ tới nút; hàm xuất được kiểm riêng, ra file 1 MB |

## Giới hạn dữ liệu (đã ghi trong phụ đề cuối)

- Trạm lấy từ OpenStreetMap.
- 6 tuyến M01–M06 là tuyến mẫu do hệ thống sinh, không phải tuyến thật.
- Dân số khu dân cư là số ước tính.

## Cách tạo video

- App chạy ngoài màn hình, thao tác bằng script trên phiên demo, không ghi lịch sử đăng nhập.
- Con trỏ chuột, vòng sáng khi bấm và hiệu ứng bay bản đồ được dựng thêm khi xuất khung hình.
- Chữ trong ô nhập, ô chọn được vẽ lại từ giá trị thật của control, vì cách chụp ngoài màn hình không lấy được phần này.
- Danh sách gợi ý tìm nhanh dùng kết quả truy vấn thật, nạp vào đúng control của app, vì app ngoài màn hình không có tiêu điểm bàn phím.
- Video nền trang đăng nhập được ghép từ chính file `Assets/nen_dangnhap.mp4`.
- Nhạc nền do máy tự tạo bằng FFmpeg, không dùng nhạc có bản quyền.

## Kiểm tra

| Hạng mục | Kết quả |
|---|---|
| Thời lượng, số khung | 239,0 s; 7.170 khung |
| Giải mã toàn bộ file | Không lỗi |
| Âm lượng nhạc | Trung bình −25,5 dB, đỉnh −11,7 dB |
| Phụ đề | 37 đoạn, tối đa 2 dòng, nhanh nhất 16,5 ký tự/giây |
| Dữ liệu CSDL trước và sau | Không đổi |
| Hình ảnh | Soát theo các khung trích từng cảnh, không xem liên tục từ đầu đến cuối |
| Nhạc nền | Chỉ đo được mức âm lượng, chưa có ai nghe thử |
