# Báo cáo NCKH – Hệ thống GIS hỗ trợ quản lý, phân tích, thiết lập trạm xe buýt Hà Nội

- `BaoCao_NCKH_XeBus.docx` – bản Word (mở bằng Word: chọn **Yes** khi được hỏi cập nhật trường để làm mới mục lục, số trang).
- `BaoCao_NCKH_XeBus.pdf` – bản xem nhanh.
- Viết theo `KHUON_VIET_BAO_CAO_NCKH.md`. Chỗ tô vàng `[CẦN BỔ SUNG …]`, `[CẦN KIỂM …]` là phần nhóm phải điền/đối chiếu trước khi nộp.

## Dựng lại

```
cd docs/bao_cao/nguon
npm install            # thư viện docx
node hinh.js           # biểu đồ, sơ đồ (cần Microsoft Edge)
node build.js          # → ../BaoCao_NCKH_XeBus.docx
powershell -File xuat_pdf.ps1 -Docx ..\BaoCao_NCKH_XeBus.docx -Pdf ..\BaoCao_NCKH_XeBus.pdf   # cần Word hoặc WPS
```

Nội dung: `mo_dau.js`, `chuong1.js` … `phu_luc.js`; tài liệu tham khảo `tai_lieu.js` (đánh số tự động theo thứ tự trích dẫn); định dạng `kit.js`.
Ảnh chụp ứng dụng: `chup_main.ps1` (+ `kich_ban.ps1`), `chup_dn.ps1` – chạy app từ `bin\Debug` ngoài màn hình, không ghi lịch sử đăng nhập.

## Thực nghiệm (`thuc_nghiem/`)

Chỉ đọc hoặc chạy trong giao dịch rồi ROLLBACK; `pg.sh` lấy mật khẩu từ `XeBus_GIS/App.local.config`.

| Thí nghiệm | Script | Kết quả |
|---|---|---|
| E1 – tham lam theo phủ vs độc lập vs ngẫu nhiên | `e1.sql`, `e1_chay.sql`, `phan_tich_e1.py` | `e1_kq.csv`, `e1_tonghop.txt` |
| E2 – độ ổn định đa tiêu chí | `e2.sql`, `phan_tich_e2.py` | `e2_uv.csv.gz`, `e2_tonghop.txt` |
| E3 – thời gian phản hồi | `e3.sql` | `e3_kq.csv` |
| E4 – tính đúng, an toàn dữ liệu | `e4.sql` | `e4_kiemtra.txt` |
| Kiểm khớp bộ đo E1 | `kiem_khop.sql` | (in ra màn hình) |
