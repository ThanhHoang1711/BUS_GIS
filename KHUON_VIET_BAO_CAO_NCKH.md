# Khuôn viết báo cáo nghiên cứu khoa học: cấu trúc, văn phong, cách diễn đạt

Tệp này rút từ báo cáo NCKH đã viết xong (`BaoCao_NCKH.docx`, đề tài WebGIS 3D) và các quy tắc viết đi kèm, để dùng lại cho một đề tài khác. Bố cục,
giọng văn và cách lập luận giữ như cũ; nội dung thì thay. Các câu "Ví dụ" được chép nguyên văn từ báo cáo cũ để làm mẫu giọng, khi viết đề tài mới
**chỉ mượn khuôn câu**, không mượn sự thật trong đó.

Cách dùng:
- **Viết bằng AI (Claude trong Word, ChatGPT…):** đưa tệp này cùng tài liệu nội dung của đề tài mới (đề cương, số liệu, danh mục tham khảo), rồi viết từng mục một.
- **Viết tay:** dùng §2 làm khung đề mục, §4 làm bảng kiểm giọng văn, §5 làm kho câu mẫu.

---

## 1. Năm nguyên tắc chi phối mọi thứ còn lại

1. **Không bịa.** Không tạo số liệu, kết quả, tài liệu tham khảo, tác giả, năm, DOI, hình hay chức năng. Thiếu thì để nhãn `[CẦN BỔ SUNG: …]` (§9).
2. **Viết đúng mức chắc chắn của bằng chứng.**
   - "cho thấy" khi có số đo;
   - "gợi ý" khi chỉ có một ca thử;
   - "có thể" khi là suy luận;
   - "chưa kiểm", "chưa đo" khi không có số.
3. **Tách bạch bốn trạng thái:** mục tiêu dự kiến, chức năng đã xây dựng, kết quả đã kiểm thử, hướng tương lai. Đừng dùng thì tương lai trong chương
   kết quả, cũng đừng viết "hệ thống cho phép…" cho chức năng chưa có.
4. **Giữ kết quả âm.** Giả thuyết bị bác thì nói thẳng là bị bác, kèm điều kiện. Nêu hạn chế một cách trung thực.
5. **Không đổi cấu trúc đề cương đã duyệt.** Giữ đúng tên, thứ tự và phạm vi của các chương, mục. Thấy cần đổi thì ghi `[ĐỀ XUẤT ĐỔI CẤU TRÚC: …]` để
   người có thẩm quyền quyết.

---

## 2. Bố cục tổng thể

```
Bìa → (Lời cam đoan, Lời cảm ơn — theo mẫu của trường)
→ Mục lục → Danh mục chữ viết tắt → Danh mục bảng → Danh mục hình
→ Mở đầu (9 mục đánh số 1–9)
→ Chương 1. Cơ sở lý luận và thực tiễn
     1.1. Các cơ sở lý luận về <đối tượng>         (1.1.1 … 1.1.n: khái niệm, chuẩn, kỹ thuật nền)
     1.2. Tổng quan nghiên cứu trong nước và trên thế giới
          1.2.1. Trên thế giới   1.2.2. Trong nước   1.2.3. Nhận xét chung
     1.3. Khoảng trống nghiên cứu
→ Chương 2. <Mô hình / phương pháp đề xuất> và phương pháp đánh giá
     2.1. <Mô hình đề xuất>                        (quy trình, nguyên tắc, định nghĩa, cấu trúc dữ liệu…)
     2.2. <Cơ chế / thuật toán đề xuất>             (nguyên lý, công thức, điểm lệch, phương án, bất biến, hướng mở rộng)
     2.3. Kỹ thuật, công nghệ và phương pháp kiểm tra, đánh giá
          (kiến trúc; quy trình xử lý; kiểm tra tính đúng; đánh giá hiệu quả; Tiểu kết chương 2)
→ Chương 3. Thực nghiệm, kết quả và đánh giá
     3.1. Dữ liệu và khu vực thực nghiệm
     3.2. Kết quả nghiên cứu (3.2.1 xây dựng mô hình và phần mềm; 3.2.2 kết quả sơ bộ; 3.2.3 kết quả trên dữ liệu thật)
     3.3. Thử nghiệm và đánh giá
     3.4. Thảo luận
→ Kết luận và kiến nghị (Kết luận; Kiến nghị và hướng phát triển)
→ Tài liệu tham khảo
→ Phụ lục (kể cả "Nguồn đã tham khảo nhưng chưa trích dẫn chính thức")
```

**Vai trò của từng chương. Đừng viết lấn sang chương khác.**

| Phần | Chứa | Không chứa |
|---|---|---|
| Mở đầu | Vì sao làm; mục tiêu, câu hỏi, phạm vi, phương pháp, đóng góp, bố cục | Chi tiết tổng quan (chỉ tóm 3 ý, chi tiết để ở 1.2) |
| Chương 1 | Khái niệm, chuẩn, công trình của người khác, khoảng trống | Công thức, thuật toán, số đo của đề tài; mô tả chi tiết hệ thống của đề tài |
| Chương 2 | Mô hình, cơ chế, công thức, thuật toán, phương pháp đánh giá; tách rõ **hiện trạng** và **đề xuất** | Bảng kết quả đo đầy đủ (chỉ dẫn sang Chương 3) |
| Chương 3 | Dữ liệu, kết quả, đánh giá, thảo luận, trả lời câu hỏi nghiên cứu | Lý thuyết đã có ở Chương 1, phương pháp đã có ở Chương 2 (dẫn mục, không nhắc lại) |
| Kết luận | Trả lời từng câu hỏi nghiên cứu bằng số; sản phẩm; kiến nghị | Số mới chưa có ở Chương 3; đóng góp chưa được chứng minh |

**Mạch xuyên suốt cần giữ:**
- Mỗi khoảng trống ở 1.3 phải có:
  - một đóng góp tương ứng;
  - một câu hỏi nghiên cứu (RQ);
  - một thí nghiệm ở Chương 3;
  - một câu trả lời ở Kết luận.
- Lập bảng truy vết ở §8 trước khi viết Chương 3.

---

## 3. Khuôn từng phần

### 3.1. Mở đầu

Câu đầu tiên ngay dưới tiêu đề "Mở đầu" nói gọn đề tài làm gì:
> Ví dụ: "Đề tài nghiên cứu cách tổ chức và cách lựa chọn dữ liệu 3D đa mức chi tiết trên một cây phân cấp không gian thích nghi, để WebGIS 3D chỉ
> truyền tải và vẽ phần dữ liệu cần cho góc nhìn hiện tại."

| Mục | Cách viết |
|---|---|
| **1. Tính cấp thiết** | Bốn đoạn theo chiều từ rộng đến hẹp: (a) xu hướng dữ liệu hay nhu cầu, cùng giới hạn khiến cách làm cũ không đủ; (b) công nghệ hoặc chuẩn hiện có giải quyết được gì và **để ngỏ** điều gì; (c) hiện trạng của hệ thống hay đối tượng cụ thể, với hạn chế đánh số "Thứ nhất… Thứ hai… Thứ ba…", mỗi hạn chế kèm số đo và mục dẫn chi tiết; (d) một câu chốt "Vì vậy, cần có … Đó là nội dung của đề tài." |
| **2. Tổng quan tình hình nghiên cứu** | Câu mở "Chương 1 trình bày chi tiết; dưới đây là ba điểm chính." Sau đó viết ba đoạn: thế giới, trong nước, khoảng trống (liệt kê các khoảng trống trong một câu, nói đề tài nhận khoảng trống nào và vì sao bỏ khoảng trống còn lại). Kết bằng câu giới hạn: "Nhận định này chỉ dựa trên các công trình đã khảo sát, không phải khẳng định về mọi công trình hiện có." |
| **3. Mục tiêu nghiên cứu** | "Mục tiêu chung của đề tài là nghiên cứu, đề xuất … nhằm …. Để đạt mục tiêu đó, đề tài đặt ra ba mục tiêu cụ thể:", tiếp theo là danh sách 3 ý, mỗi ý mở bằng động từ (Đề xuất…, Đề xuất…, Cài đặt … và đánh giá …). |
| **4. Đối tượng và phạm vi** | Danh sách 4 ý, mỗi ý mở bằng nhãn đậm: *Đối tượng nghiên cứu: …*; *Phạm vi nghiên cứu: …* (kèm giới hạn đã biết và mục dẫn); *Ngoài phạm vi: …. Các hướng này chỉ được nêu ở phần kiến nghị.*; *Khu vực và dữ liệu thực nghiệm: …* |
| **5. Nội dung nghiên cứu** | Một câu dẫn, rồi một bảng 3 cột: Nội dung (theo phiếu đề tài), Chương/mục, Kết quả. |
| **6. Câu hỏi nghiên cứu và giả thuyết** | Câu dẫn: "Ba câu hỏi nghiên cứu dưới đây được đặt ra trước khi đo; Chương 3 kiểm chứng giả thuyết, kể cả khi kết quả bác bỏ giả thuyết." Sau đó là bảng Câu hỏi và Giả thuyết; mỗi giả thuyết phải đo được và nêu chỉ số. |
| **7. Phương pháp nghiên cứu** | Ba đoạn, mỗi đoạn mở bằng "Về …,": nghiên cứu tài liệu; thiết kế và kiểm tra tính đúng; thực nghiệm có đối chứng (đối chứng, dữ liệu, số lần lặp, thống kê dùng, cam kết công bố kết quả âm). |
| **8. Đóng góp của đề tài** | Câu mở "Đề tài có ba đóng góp, mỗi đóng góp được kiểm chứng ở các mục nêu kèm theo." Ba đoạn "Thứ nhất / Thứ hai / Thứ ba, đề tài …. Đóng góp này ứng với khoảng trống X, được kiểm bằng thí nghiệm EX (mục 3.x)." Một đoạn "Về ý nghĩa thực tiễn, …", kết bằng câu loại trừ: "Việc … đã có tiền lệ nên không phải là điểm mới của đề tài." |
| **9. Bố cục của báo cáo** | "Ngoài Mở đầu, Kết luận và kiến nghị, Tài liệu tham khảo và Phụ lục, báo cáo gồm ba chương. Chương 1 trình bày … Chương 2 trình bày … Chương 3 trình bày …" |

### 3.2. Chương 1

**1.1. Cơ sở lý luận (mỗi mục con là một khái niệm hay chuẩn nền).**
- Đoạn đầu mục mở bằng **vì sao khái niệm này quan trọng với bài toán**, chưa định nghĩa ngay.
  > Ví dụ: "Dữ liệu 3D địa không gian phục vụ WebGIS 3D hiếm khi đến từ một nguồn duy nhất. … nên trước khi bàn tới việc chọn dữ liệu nào để hiển
  > thị, cần làm rõ đặc điểm của các định dạng mà một hệ thống như vậy phải tiếp nhận."
  > Ví dụ: "Bài toán chọn dữ liệu để vẽ trên web có gốc từ một ý tưởng của đồ hoạ máy tính: cùng một đối tượng không nhất thiết phải luôn được vẽ
  > với độ chính xác như nhau."
- Đi từ khái niệm gốc tới khái niệm dẫn xuất, với câu nối kiểu "Với …, ý tưởng trên được mở rộng từ … sang …".
- Khi chuẩn chỉ nêu thông lệ chứ không bắt buộc, nói rõ: "đặc tả mô tả đây là thông lệ chứ không đặt thành ràng buộc bắt buộc".
- Khi một khái niệm có hai nghĩa, tách ra ở Chương 1 và hẹn chốt nghĩa ở Chương 2.

**1.2.1. Trên thế giới.**
- Mở đoạn bằng câu nêu các hướng nghiên cứu chính.
- Nói vì sao cần bảng: các công trình thử trên dữ liệu riêng nên không đặt cạnh nhau được.
- Bảng tổng hợp có 4 cột: Công trình, Cách làm, Kết quả chính (theo tác giả), Hạn chế đối với đề tài.

**1.2.2. Trong nước.** Mỗi công trình viết một đoạn ngắn (ai, làm gì, ở đâu, dữ liệu gì, đạt gì). Đoạn cuối:
- nêu trọng tâm chung;
- nêu điều "chưa thấy" kèm phạm vi đã tìm;
- nêu lý do chọn khu vực, nếu có;
- nói rõ công bố nào chỉ đọc được tóm tắt thì đưa vào Phụ lục.

**1.2.3. Nhận xét chung.** Mỗi đoạn là một nhận xét xuyên suốt các công trình. Mở bằng "Đặt các công trình ở mục 1.2.1 cạnh nhau, điều đầu tiên thấy
được là …". Mỗi nhận xét phải là tiền đề cho một khoảng trống ở 1.3.

**1.3. Khoảng trống nghiên cứu.**
- Câu mở: "Từ các nhận xét ở mục 1.2.3 có thể chỉ ra năm khoảng trống nghiên cứu, đánh số từ 1 đến 5 để tiện đối chiếu ở các chương sau."
- Mỗi khoảng trống viết một đoạn, gồm:
  - việc đã có (có nguồn);
  - việc chưa thấy (kèm "trong các công trình đã khảo sát");
  - nguồn nào chưa đủ làm bằng chứng và vì sao.
- Đoạn chọn khoảng trống:
  - đề tài nhận khoảng trống nào;
  - cái gì **không** phải điểm mới;
  - đóng góp nằm ở đâu;
  - khoảng trống nào chỉ đáp ứng một phần;
  - khoảng trống nào nằm ngoài phạm vi.
- Đoạn cuối chương nêu ba đóng góp hướng tới, kèm khoảng trống tương ứng. Câu chuyển sang chương sau: "Chương 2 trình bày cách đề tài áp dụng các khái niệm của chương này trong …"

### 3.3. Chương 2

**Mỗi mục tách bốn lớp, đặt nhãn khi cần:**
- **Cơ sở** (dẫn nguồn);
- **Hiện trạng** (hệ thống trước đề tài, kèm số đo);
- **Đề xuất / Phần đề tài cài đặt**;
- **Kết quả** (chỉ dẫn mục ở Chương 3).

> Ví dụ mở đoạn hiện trạng: "Hiện trạng: mỗi node có nội dung được ghi thành một tệp …"
> Ví dụ mở đoạn đề xuất: "Phần đề tài cài đặt gồm hai việc. Ở phía máy chủ, … Ở phía trình duyệt, … Trước đây, …"

**Các khuôn đoạn hay dùng ở Chương 2:**
- **Nối với khoảng trống:** "Khoảng trống 5 ở mục 1.3 là …, nên quy trình của hệ thống được dựng quanh một nguyên tắc: …"
- **Chốt định nghĩa đã hẹn:** "Mục 1.1.3 đã tách chữ "thích nghi" thành hai nghĩa, … và hẹn chốt nghĩa dùng trong đề tài ở mục này. Trong đề tài, …"
- **Quy trình nhiều bước:** một câu dẫn ("Quy trình gồm năm bước sau."), rồi danh sách đánh số; mỗi bước là một cụm động từ, kèm mục dẫn.
- **Công thức:**
  - câu dẫn kết thúc bằng dấu hai chấm;
  - dòng công thức có số (2.x) căn phải;
  - đoạn sau mở bằng "Trong công thức (2.x), L là …, ge₀ = … là …" và giải nghĩa **mọi** ký hiệu, kèm đơn vị.
- **Lý do chọn phương án:** "Trong ba biến thể, biến thể … được chọn cho … vì trên dữ liệu thật nó có … thấp nhất (mục 3.2.3)."
- **Tiền lệ:** "Chia theo mật độ vốn đã có tiền lệ: Li [3] (bài blog, không bình duyệt) cho rằng …, còn Usta và cs. [5] dùng …"
- **Yêu cầu và bất biến:** đặt mã R1–Rn và I1–In; nói vì sao chọn ký hiệu đó ("để không trùng với các phương án đối chứng B0–B4"). Mỗi bất biến
  có một đoạn: phát biểu, cơ chế bảo đảm, đã kiểm thế nào (mục).
- **Điểm lệch / vấn đề:** câu dẫn nói vì sao bảng là bằng chứng ("… và bảy điểm lệch trong Bảng 2.5 là bằng chứng cụ thể, ngay trong hệ thống thực nghiệm,
  cho khoảng trống 4 ở mục 1.3."). Bảng gồm 3 cột: Vấn đề, Bằng chứng, Tình trạng.
- **Phương pháp đánh giá:**
  - Bảng phương án đối chứng có 3 cột: Mã, Phương án, Đo gì.
  - Bảng chỉ số có 3 cột: Chỉ số, Đơn vị, Câu hỏi nghiên cứu.
  - Thiết kế thí nghiệm E1–En.
  - Thống kê: trung vị [Q1–Q3], kiểm định ghép cặp, hiệu chỉnh đa so sánh, công bố kết quả âm.
- **Tiểu kết chương 2:**
  - Đoạn 1: "Chương này đã chốt ba nhóm nội dung: …", tóm mỗi nhóm bằng các quyết định đã chốt.
  - Đoạn 2: các việc còn để ngỏ, và câu chuyển "Chương 3 đo … theo phương pháp ở mục 2.3.4."

### 3.4. Chương 3

**Đoạn mở chương** nói bản đồ chương và ánh xạ giữa thí nghiệm và RQ:
> Ví dụ: "Chương này kiểm chứng … đã đề xuất ở Chương 2 trên … Dữ liệu và môi trường đo được mô tả ở mục 3.1; trên nền đó, mục 3.2 trình bày …,
> mục 3.3 thực hiện bốn thí nghiệm E1–E4 …, và mục 3.4 dùng các kết quả đó để trả lời RQ1–RQ3 và nêu giới hạn của đề tài. … Mọi số đo được thực
> hiện trên một máy, và phần nào chưa đo được thì được nói rõ là chưa đo."

**3.1. Dữ liệu và khu vực.**
- Lý do chọn khu vực, dẫn công trình ở 1.2.
- Nguồn gốc dữ liệu: tự thu thập, dữ liệu mở (kèm giấy phép) hay giả lập.
- Quy mô (bằng số).
- Ghi rõ phần nào do máy sinh: "Phần lớn mô hình … do máy sinh, không phải đo đạc thực địa."
- Bảng dữ liệu theo mức hay lớp.
- Môi trường đo: phần mềm, phiên bản, máy, mạng.

**3.2.1. Kết quả xây dựng.** Đoạn dẫn ngắn, rồi bảng Hạng mục, Trạng thái, Bằng chứng. "… cách làm của mỗi hạng mục nằm ở các mục của Chương 2 mà bảng
dẫn tới, nên không nhắc lại ở đây."

**3.3. Thử nghiệm và đánh giá.**
- Đoạn mở: ánh xạ E–RQ, tình trạng chạy ("Cả bốn đã chạy xong"), bảng thiết kế (Giả thuyết, Biến thay đổi, Chỉ số chính, Số lượt), kịch bản đo.
  "Phương pháp thống kê đã nêu ở mục 2.3.4 nên không nhắc lại."
- Mỗi thí nghiệm mở đoạn bằng nhãn **"E1 — <tên>."** rồi lần lượt nêu:
  - số lần chạy;
  - bước kiểm khớp bộ đo trước khi đo ("Trước khi đo, bộ đo được kiểm khớp: …");
  - hình hoặc bảng, kèm câu dặn cách đọc ("Gini thấp hơn là cân bằng hơn");
  - nhận xét kèm số và điều kiện.

**3.4. Thảo luận.** Viết theo thứ tự cố định, mỗi đoạn mở bằng một nhãn:
1. **"RQ1 — <mức kết luận>."** Dùng một trong các mức: *ủng hộ* / *ủng hộ, với điều kiện đo* / *ủng hộ một phần* / *không được ủng hộ trên tập dữ liệu này*.
   Sau nhãn là số chính, kèm "Đổi lại, …" và "Cái giá của … là …". Tách rõ vế nào của giả thuyết được ủng hộ, vế nào không.
   Kết đoạn bằng giới hạn của kết luận ("Giới hạn của kết luận này là …; … chưa đo.").
2. RQ2, RQ3 làm tương tự. Thí nghiệm bổ trợ có kết quả âm thì giữ, kèm câu "Kết quả âm này được giữ trong báo cáo vì nó khoanh đúng phạm vi đóng góp của …".
3. **"Đối chiếu với khoảng trống nghiên cứu (mục 1.3)."** Đi qua từng khoảng trống: đã làm gì, còn thiếu gì.
4. **"So với công trình liên quan."** Chỉ tham chiếu, không đặt số cạnh nhau: "Số liệu của các công trình đó đo trên dữ liệu và phần cứng khác nên chỉ dùng
   để tham chiếu thiết kế thí nghiệm, không so trực tiếp với số của đề tài."
5. **"Hạn chế."** Liệt kê điều kiện đo thật: một máy, một trình duyệt, mạng cục bộ, dữ liệu giả lập, số hạt giống hay số lượt ít, phương án không thực hiện.
6. **"Phạm vi áp dụng."** "Kết quả chỉ đúng với …; muốn khái quát cần …"

### 3.5. Kết luận và kiến nghị

**Kết luận** (văn xuôi, mỗi đoạn một ý):
1. Đề tài đã làm được gì (sản phẩm chính kèm số then chốt và tình trạng kiểm tra).
2. Mỗi RQ một đoạn, mở bằng "Câu hỏi RQ1 được ủng hộ một phần.", lặp lại **đúng** số ở 3.4, không thêm số mới.
3. Thí nghiệm bổ trợ, rồi đóng góp được kiểm chứng tới mức nào: "Ba đóng góp nêu ở mục 1.3 vì vậy được kiểm chứng ở các mức khác nhau: … là có, với
   giới hạn …; … là có, trong điều kiện đo; … chỉ đáp ứng một phần …"
4. "Về sản phẩm, …"

**Kiến nghị và hướng phát triển** (danh sách): mỗi ý mở bằng động từ (Đưa…, Gắn lại…, Đo bổ sung…, Chuyển…), cuối ý ghi mục dẫn "(mục 2.1.6)". Nhận
định chưa kiểm thì ghi "(nhận định, chưa kiểm chứng)".

---

## 4. Văn phong

Viết như một nghiên cứu sinh người Việt viết luận văn: **văn lập luận**, không phải văn liệt kê định nghĩa.

**Đoạn văn**
- Mỗi đoạn mở bằng **câu chủ đề** nói đoạn đó chứng minh hay giải thích điều gì. Các câu sau triển khai ý đó. Câu cuối chốt ý hoặc nối sang đoạn sau.
- Câu dài ngắn xen nhau. Gộp các ý cùng loại vào một câu bằng dấu phẩy, dấu hai chấm hoặc các từ nối "còn", "trong khi", "nhưng", "nên", "vì vậy", "do đó",
  "tuy nhiên", "đáng chú ý là", "điều này dẫn tới". Không viết chuỗi câu cụt cùng một khuôn.
- Mỗi đoạn phải trả lời ngầm câu hỏi "điều này liên quan gì tới bài toán của đề tài?".
- Câu dài quá khoảng 40 từ hoặc có hơn ba mệnh đề thì tách ra, trừ khi tách làm mất quan hệ lập luận.

**Cấm (dấu hiệu văn máy) và cách thay**

| Không viết | Thay bằng |
|---|---|
| "Mục này trình bày…", "Phần dưới đây sẽ…", "Như đã nói ở trên…" | Vào thẳng ý bằng câu chủ đề |
| "Như vậy, …" / "Tóm lại, …" ở cuối nhiều đoạn | Chỉ dùng một lần ở cuối mục nếu thật cần; còn lại nối bằng quan hệ nhân quả |
| Chuỗi "X là A. Y là B. Z là C." | Một câu: "…gồm năm mức: LoD0 là mặt bằng, LoD1 là khối nhà, … và LoD4 thêm nội thất [11]." |
| "Dạng thứ nhất là… Dạng thứ hai là…" | "Một bên là…, bên kia là…" hoặc "…, trong khi…" (mỗi khuôn dùng tối đa một lần mỗi chương) |
| "đóng vai trò quan trọng", "ngày càng phát triển mạnh mẽ", "không thể phủ nhận", "nhằm mục đích", "một cách hiệu quả", "đa dạng và phong phú", "trong bối cảnh hiện nay" | Nói cụ thể vai trò gì, hiệu quả theo nghĩa nào |
| "vượt trội", "tối ưu", "hiệu năng cao", "đột phá", "toàn diện", "hoàn hảo", "lần đầu tiên", "chưa có ai" | Mô tả trung tính kèm số; về tính mới thì viết "trong các công trình đã khảo sát, chưa thấy …" |
| Gạch đầu dòng trong phần thân | Văn xuôi; chỉ dùng danh sách cho quy trình nhiều bước, mục tiêu cụ thể, phạm vi, kiến nghị |
| Gạch ngang dài "—" để chêm ý giữa câu | Dấu phẩy, ngoặc đơn, hoặc tách câu (riêng nhãn mở đoạn "E1 — …", "RQ1 — …" thì giữ) |
| Câu cuối mục kiểu "…điều được xem xét ở mục X" | Bỏ; đề mục đã làm việc đó. Chỉ chuyển ý ở ranh giới lớn (cuối 1.1, 1.2, cuối chương) |
| Gán động cơ cho công trình khác ("…vì muốn…") | Chỉ nói công trình đó làm gì; động cơ chỉ nêu khi chính bài đó tự nói |
| "Hệ thống có khả năng xử lý dữ liệu lớn" | "Với 10⁶ đối tượng giả lập, cây được dựng trong X s (Bảng Y); quy mô lớn hơn chưa được đo." |
| "Phương pháp đề xuất vượt trội hoàn toàn" | "Phương án đề xuất có … thấp hơn ở mọi quy mô đã đo (Bảng Y), nhưng không giảm …" |

**Mức chắc chắn**

| Tình huống | Cách viết |
|---|---|
| Nguồn đã đọc toàn văn | "X và cs. [n] cho thấy …", "theo [n] …" |
| Nguồn mới đọc tóm tắt | "theo tóm tắt của [n] …", "[n] giới thiệu …", không trích số chi tiết |
| Tài liệu hãng, blog, luận văn | Ghi rõ "(bài blog, không bình duyệt)", "(tài liệu của hãng, không bình duyệt)", "(luận văn thạc sĩ)" |
| Nói "chưa có công trình" | Luôn kèm "trong các công trình đã khảo sát" hoặc "trong phạm vi các công bố đã thu thập" |
| Giả thuyết, dự kiến | Viết là giả thuyết; không biến thành kết quả |
| Một ca thử | "Ca thử sơ bộ cho thấy …", "Chỉ là ca thử, chưa phải đánh giá" |
| Suy luận chưa kiểm | "(nhận định, chưa kiểm chứng)" |
| Kết quả do máy sinh hoặc giả lập | Gọi đúng tên, không gọi là dữ liệu đo đạc thực địa |

**Thuật ngữ, số, đơn vị**
- Một khái niệm chỉ có một tên trong toàn báo cáo; lập bảng thuật ngữ trước khi viết.
- Thuật ngữ tiếng Anh ghi nguyên văn ở lần đầu, kèm nghĩa tiếng Việt: "sai số màn hình (screen-space error, SSE)".
- Chữ viết tắt định nghĩa ở lần đầu xuất hiện trong văn, không chỉ trong danh mục.
- Số viết theo kiểu Việt:
  - dấu phẩy thập phân (0,6 m);
  - khoảng trắng nhóm nghìn (253 578);
  - đơn vị cách số một khoảng (20 000 m, 120 FPS, 92–99 %);
  - dấu âm là "−".
- Tuyên bố cơ số đơn vị một lần (KB = 1 024 byte; MB = 10⁶ byte…) rồi dùng thống nhất.
- Tên hàm, tệp, bảng CSDL chỉ dùng khi thật cần, đặt trong ngoặc kép ("spatial_node"). Thân bài mô tả bằng khái niệm.

---

## 5. Kho câu mẫu theo chức năng

Chép từ báo cáo cũ. Chữ trong `<…>` là chỗ thay bằng nội dung mới.

**Mở đoạn bằng vấn đề, không bằng định nghĩa**
- "<Đối tượng> phục vụ <mục đích> hiếm khi đến từ một nguồn duy nhất."
- "Khi khối lượng dữ liệu tăng tới quy mô <…>, việc <…> trở thành yêu cầu bắt buộc, và <chuẩn/kỹ thuật> ra đời để đáp ứng yêu cầu đó."
- "Bài toán <…> có gốc từ một ý tưởng của <lĩnh vực>: <ý tưởng>."
- "<Dữ liệu đầu vào> của <hệ thống> không đồng nhất: có …, có …, có … và có …"
- "Hai <thành phần> ở mục <x.y> không phải lúc nào cũng khớp nhau, và <n> điểm lệch trong Bảng <x.y> là bằng chứng cụ thể …"
- "<Cơ chế> ở các mục trước chỉ có giá trị nếu giữ được ba bất biến dưới đây."

**Nối ý, đối lập, nhân quả**
- "Tuy vậy, <chuẩn> để mở <điều chưa quy định> cho <người dùng>, nên <hệ quả> phụ thuộc vào các lựa chọn đó."
- "Đáng chú ý, <chuẩn> chỉ quy định <A>, còn <B> do <bên khác> tự quyết định."
- "Tuy vậy, bản thân <khái niệm> chưa cho biết <…>, vì <…>. Do đó <…>."
- "Từ đó có thể thấy <kết luận lập luận>." (đoạn này không gắn nguồn, vì là ý của tác giả)
- "Điểm chung của hai <…> là <…>."
- "Cũng theo hướng <…>, <tác giả> [n] đề xuất <…>."
- "Đặt các công trình ở mục <x.y> cạnh nhau, điều đầu tiên thấy được là <…>."

**Giới hạn nhận định (dùng nhiều, đúng chỗ)**
- "Trong phạm vi các công bố đã thu thập (<nơi đã tìm>), chưa thấy công bố <…>."
- "Trong các công trình đã khảo sát, chưa thấy công trình nào <…>."
- "Nhận định này chỉ dựa trên các công trình đã khảo sát, không phải khẳng định về mọi công trình hiện có."
- "<Nguồn> mới đọc được phần tóm tắt (xem Phụ lục) nên chưa dùng làm bằng chứng."
- "Việc <…> đã có tiền lệ nên không được coi là điểm mới."
- "Đóng góp này chỉ đáp ứng một phần khoảng trống <n>, vì <…>."
- "Đây là một giới hạn của đề tài (mục <x.y>)."
- "Phép kiểm được thực hiện bằng máy, không bằng suy diễn hình thức."

**Dẫn chéo trong báo cáo**
- "… (mục 2.1.3)", "… (mục 2.2.5 và 3.2.2)", "… ở Bảng 2.7", "… theo công thức (2.2)".
- "Mục <x.y> đã <…> và hẹn <…> ở mục này."
- "Phương pháp thống kê đã nêu ở mục <x.y> nên không nhắc lại."
- "… cách làm của mỗi hạng mục nằm ở các mục của Chương 2 mà bảng dẫn tới, nên không nhắc lại ở đây."

**Báo kết quả**
- "<Chỉ số> giảm từ <a> xuống <b> (Bảng <x.y>)."
- "<A> không làm giảm <chỉ số> (<kịch bản>: <a> với <đối chứng> và <b> với <đề xuất>)."
- "Đổi lại, <chỉ số khác> của <A> cao hơn ở <kịch bản> (<a> so với <b>)."
- "Cái giá của <A> là <chi phí> chậm hơn tới <k> lần ở <quy mô>."
- "Vế "<…>" của giả thuyết vì vậy không được ủng hộ trên tập dữ liệu này, còn phần <…> được ủng hộ có điều kiện."
- "Với <trường hợp 1>, <…>. Với <trường hợp 2>, lợi ích gần như mất (<…>), đúng giả thuyết rằng <…>."
- "Trước khi đo, bộ đo được kiểm khớp: <…>, tức bộ đo dùng đúng <…> của hệ thống."
- "Hình <x.y> vẽ <…> (<cách đọc>), và Bảng <x.y> cho số chính xác."

**Kết quả âm và hạn chế**
- "Kết quả âm này được giữ trong báo cáo vì nó khoanh đúng phạm vi đóng góp của <…>, là <…>."
- "Giới hạn của kết luận này là <điều kiện đo>; <phần chưa đo> chưa đo."
- "Mọi phép đo chạy trên <…>; <…>. Ở <quy mô> chỉ có <n> hạt giống; <phương án> không thực hiện."
- "Kết quả chỉ đúng với <dữ liệu, khung nhìn, kịch bản đã đo>; muốn khái quát cần <…>."
- "Số liệu của các công trình đó đo trên dữ liệu và phần cứng khác nên chỉ dùng để tham chiếu thiết kế thí nghiệm, không so trực tiếp với số của đề tài."
- "… đây là đối chứng quy trình, không cho phép suy ra <…>."

**Chốt chương, chuyển chương**
- "Chương này đã chốt ba nhóm nội dung: <…>, <…> và <…>. Với <nhóm 1>, …"
- "Về kỹ thuật, các việc chính còn để ngỏ là <…>."
- "Chương 3 đo <…> trên <…> theo phương pháp ở mục <x.y>."
- "Các đóng góp này được đánh giá bằng thực nghiệm có đối chứng trên <…> ở Chương 3."

---

## 6. Trích dẫn

- Dùng kiểu số [n] theo thứ tự xuất hiện (tính từ Mở đầu). Danh mục viết theo APA 7. Một câu dẫn nhiều nguồn ghi [3, 5]; nhiều nguồn liên tiếp ghi [29–32].
  Chỉ đánh số lại **một lần** ở cuối, khi đã có đủ Mở đầu và các chương.
- **Mọi khẳng định về sự thật bên ngoài** (định dạng, chuẩn, kết quả của người khác) đều phải có nguồn. Câu lập luận của tác giả thì **không** gắn nguồn.
- **Không gắn [n] máy móc vào cuối mọi câu.** Nêu nguồn ở câu đầu bằng cách lồng vào câu ("Theo đặc tả 3D Tiles [2], …", "Biljecki và cs. [11] đề xuất …").
  Các câu sau cùng nguồn không cần lặp lại. Khi chuyển sang nguồn khác hoặc sang ý của tác giả, phải rõ ranh giới.
- Xen kẽ hai cách trích:
  - lồng tên ("Zhan và cs. [6] cho thấy …") khi công trình là chủ thể của câu;
  - số cuối câu khi chỉ dẫn nguồn cho một sự thật.
- Viết "và cs." cho nhóm từ 3 tác giả, "và" cho 2 tác giả.
- Số của công trình khác phải chép **đúng** cả đơn vị và điều kiện; không làm tròn lại, không quy đổi.
- Mỗi mục trong danh mục phải được trích ít nhất một lần. Nguồn chỉ đọc tóm tắt hoặc thiếu thông tin xuất bản để ở **Phụ lục "Nguồn đã tham khảo nhưng chưa trích dẫn
  chính thức"**, mỗi mục ghi rõ còn thiếu gì ("(năm và tên hội nghị cần kiểm tra)", "(thông tin từ trang thứ cấp)").
- Mẫu mục danh mục:
  - `[2] Open Geospatial Consortium. (2023). OGC 3D Tiles specification 1.1 (OGC 22-025r4). https://…`
  - `[4] Merchant, A., Weigert, A., Dennis, C., & Fai, S. (2026). <Tên bài>. <Tạp chí>, <tập>, <trang>. https://doi.org/…`
  - `[3] Li, G. (2017, March 30). <Tên bài blog>. Cesium. https://…`

---

## 7. Bảng, hình, công thức và trình bày Word

**Đánh số theo chương:** Bảng 2.1, Hình 3.4, công thức (2.3).
- Tên bảng đặt **trên** bảng, tên hình đặt **dưới** hình.
- Mọi bảng, hình phải được nhắc trong văn **trước** khi xuất hiện, nhắc bằng câu có nội dung ("Bảng 1.2 ghi lại cho từng công trình …"), không chỉ "(xem Bảng 1.2)".
- Hình minh hoạ không theo số liệu thật ghi "(minh hoạ)" trong chú thích. Ảnh chụp không dùng làm bằng chứng định lượng.
- Hình không được lộ thông tin nhạy cảm (tên tài khoản, toạ độ chưa được phép công bố).
- Bảng tự làm không cần dòng "Nguồn". Bảng lấy của người khác ghi "Nguồn: …" dưới bảng.
- Chú thích dài viết theo kiểu mô tả từng phần: "Hình 1.8. Chiến lược nạp …: (a) …; (b) …; (c) …"

**Thông số Word.** Đây là thông lệ; nếu trường có mẫu riêng thì theo mẫu của trường.

| Mục | Giá trị |
|---|---|
| Trang | A4 đứng; lề trên 3,5, dưới 3,0, trái 3,5, phải 2,0 cm; vùng chữ rộng 15,5 cm |
| Phông | Times New Roman cho mọi kiểu, chữ đen |
| Normal | 13 pt, căn đều, thụt dòng đầu 1,0 cm, cách sau 6 pt, giãn dòng 1,5, bật kiểm soát dòng mồ côi (Widow/Orphan) |
| Heading 1 (chương) | 14 pt, đậm, IN HOA (đặt trong kiểu), căn giữa, ngắt trang trước, giữ với đoạn sau |
| Heading 2 / Heading 3 | 13 pt đậm / 13 pt đậm nghiêng, căn trái, giữ với đoạn sau; số mục gõ tay, không bật đánh số tự động |
| Caption | 12 pt; nhãn "Bảng 2.1." đậm, tên thường; căn giữa; giãn dòng 1,0 |
| Bảng | Rộng 100 % vùng chữ, viền đơn 0,5 pt, hàng tiêu đề nền xám nhạt, chữ đậm, lặp hàng tiêu đề khi sang trang; chữ trong bảng 12 pt, giãn dòng 1,0 |
| Hình | Đặt cùng dòng với chữ (In line with text), căn giữa, rộng ≤ 15,5 cm; đoạn ảnh và đoạn chú thích là hai đoạn riêng |
| Công thức | Tab giữa ở 7,75 cm, tab phải ở 15,5 cm; số (2.x) căn phải |
| Tài liệu tham khảo | Thụt treo 1,0 cm, giãn dòng 1,15 |
| Số trang | Chân trang, giữa. Phần đầu đánh i, ii…; từ Mở đầu đánh 1, 2… (ngắt vùng Next Page, tắt Link to Previous) |
| Mục lục, danh mục | Dùng trường tự động (TOC 3 cấp; Table of Figures cho "Bảng" và "Hình"); cập nhật sau khi dán hết ảnh |

---

## 8. Bảng truy vết (lập trước khi viết Chương 3)

| Khoảng trống (1.3) | Đóng góp (Mở đầu §8) | Câu hỏi / giả thuyết (Mở đầu §6) | Mục phương pháp (Ch.2) | Thí nghiệm (3.3) | Câu trả lời (3.4, Kết luận) |
|---|---|---|---|---|---|
| 1 | Thứ nhất | RQ1 | 2.1, 2.3.4 | E1 | ủng hộ một phần … |
| … | | | | | |

Ô nào trống thì đó là lỗi logic cần sửa trước khi nộp. Khoảng trống nào nằm ngoài phạm vi thì ghi lý do ngay trong bảng.

---

## 9. Nhãn đánh dấu khi viết

In đúng nguyên văn các nhãn sau, trong ngoặc vuông. Dọn hết trước khi nộp.

- `[CẦN BỔ SUNG: …]` — thiếu thông tin, không được tự điền.
- `[CẦN KIỂM: …]` — người viết không chắc một khẳng định.
- `[NGUỒN MỚI ĐỀ XUẤT: tác giả, năm, tên, DOI]` — nguồn ngoài danh mục, phải kiểm có thật không.
- `[ĐỀ XUẤT ĐỔI CẤU TRÚC: …]`
- `[KIỂM THỨ TỰ TRÍCH DẪN]`
- `[CHÈN HÌNH: tên tệp]`

---

## 10. Kiểm trước khi nộp (bản rút gọn)

- [ ] Tóm được đề tài trong 5–7 dòng: vấn đề, mục tiêu, RQ, đối tượng, phạm vi, phương pháp, kết quả chính.
- [ ] Mỗi số xuất hiện ở nhiều nơi (văn, bảng, hình, Mở đầu, Kết luận) đều trùng nhau. Tính lại các tỉ số "gấp k lần", "giảm x %" từ bảng.
- [ ] Mọi câu nêu "đã cài đặt", "đã đạt" đều có bằng chứng (bảng, số đo, mục).
- [ ] Không còn từ trong danh sách cấm ở §4. Tìm cụ thể: "tối ưu", "vượt trội", "hiệu quả cao", "Như vậy", "Mục này trình bày", "lần đầu tiên".
- [ ] Mỗi câu "chưa có công trình" đều có kèm "trong các công trình đã khảo sát".
- [ ] Kết quả âm và hạn chế có mặt ở 3.4 và Kết luận.
- [ ] Mỗi mục danh mục được trích ít nhất một lần; mỗi [n] trong văn có trong danh mục; nguồn chỉ đọc tóm tắt đã chuyển sang Phụ lục.
- [ ] Bảng truy vết §8 không còn ô trống.
- [ ] Không còn nhãn ở §9, không còn `[CHÈN HÌNH …]`, không còn ô giữ chỗ trên bìa.
- [ ] Đã cập nhật mục lục và danh mục bảng, hình; đã xuất PDF thử để xem trang có bảng, hình, công thức.

**Quy định riêng đã áp ở đề tài cũ.** Giữ lại nếu đơn vị cũng yêu cầu:
- văn không ghi ngày đo hay ngày quyết định;
- không ghi tên tệp hay thư mục kết quả trong văn;
- không ghi toạ độ chính xác của khu vực nhạy cảm;
- dữ liệu chưa được phép nêu nguồn thì gọi là "dữ liệu tự thu thập";
- không đặt "Tiểu kết" ở chương kết quả.
