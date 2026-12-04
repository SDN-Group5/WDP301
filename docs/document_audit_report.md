
# Báo Cáo Kiểm Tra Lỗi Tài Liệu — Nhóm `2662_DN_SE_06_DN`

- **Thư mục kiểm tra:** `/Users/tranhongphuoc/Downloads/Progress reports`
- **Ngày kiểm tra:** `2026-12-02`
- **Tổng quan:** Không có tệp nào bị hỏng định dạng hay lỗi encoding/font. Tuy nhiên, có **5 nhóm lỗi nghiêm trọng (sai lệch chéo giữa các tài liệu)** và nhiều lỗi chi tiết về **mục lục (TOC), đánh số đề mục, sót template, sai tên thương hiệu và sai lệch số liệu kiểm thử**.

---

## 1. Nhóm Lỗi Nghiêm Trọng (Cần Sửa Trước & Đồng Bộ Toàn Bộ)

> [!CAUTION]
> Các lỗi dưới đây ảnh hưởng trực tiếp đến tính nhất quán khi Hội đồng / Giảng viên đối chiếu chéo giữa các báo cáo, file Excel và Slide.

- [ ] **Sai tên thương hiệu (`ACB pharmacy` / `ABc pharmacy` → `ABC Pharmacy`):**

  - `2662_DN_SE_06_DN_Report1_Project_Introduction.pdf` (trang 4, mục `1.1`): ghi `ACB pharmacy`, cuối trang 4 lại ghi `ABC Pharmacy`.
  - `2662_DN_SE_06_DN_Report3_Software_Requirement_Specification.pdf` (trang 6): ghi `ACB Pharmacy in Da Nang`.
  - `2662_DN_SE_06_DN_Report7_Final_Project_Report.pdf`: ghi `ACB pharmacy` tại **trang bìa (trang 1)**, **trang 18**, và **toàn bộ header từ trang 2 đến trang 341**.
  - `2662_DN_SE_06_DN_slide.pptx` (**Slide 1**): ghi `ABc pharmacy` (sai chữ `c` thường).
- [ ] **Sót mã nhóm `[SE_08]` & chưa thống nhất mã dự án (`WPE` vs `WDP301`):**

  - `Report6_Software_User_Guides.pdf` (trang 11) & `Report7_Final_Project_Report.pdf` (trang 282): bảng *Deliverable Package* vẫn còn `[SE_08] Report2...`, `[SE_08] Report3...`, `[SE_08] Report5...`.
  - `Report5_Unit_Test_Functions.xlsx` (`Cover` ô `B5`): ghi Project Code **`WPE`** trong khi sheet `Statistics` và `Functions` ghi **`WDP301`**.
  - `Report7_Final_Project_Report.pdf` (trang 1, trang 18 và footer trang 2–341): ghi `Capstone Project Code: WPE` — cần xác nhận lại mã đề tài chuẩn là `WPE` hay `WDP301` để đồng bộ.
- [ ] **Sai lệch số liệu Test Round 3 giữa PDF và Excel:**

  - `Report5_Test_Documentation.pdf` (trang 9, Table 10) & `Report7` (trang 280) ghi: **360 cases | 357 Passed | 3 Failed | 0 Pending (99.2%)** (chỉ liệt kê `UC07-TC2`, `UC28-TC2`, `UC64-TC2`).
  - `Report5_Test_Report.xlsx` (`Cover` R13, `Test Statistics` R19–22) thực tế là: **360 cases | 353 Passed | 7 Failed | 0 Pending (98.06%)** (7 case Failed gồm: `UC07-TC2`, `UC109-TC3`, `UC28-TC2`, `UC33-TC3`, `UC115-TC3`, `UC119-TC3`, `UC64-TC2`).
  - `Report5_Unit_Test_Functions.xlsx` (`Statistics` R74–76) ghi **4 Sprints** (65 functions, 195 TCs: 187 Passed, 8 Failed, 95.9%), chưa được cập nhật/đối soát trong `Test_Documentation.pdf` (vốn ghi 8 Sprints).
- [ ] **Mâu thuẫn phạm vi Mobile App & Tech Stack:**

  - `Report1` (trang 7–8, `LI-1`): loại trừ hoàn toàn Mobile App (*"no dedicated mobile application"*, *"Native applications for iOS and Android are not included"*).
  - Nhưng `Report1` (trang 4) lại ghi `Software type: Web, Mobile App`; `Report2` (trang 15–16) ghi `Flutter (Mobile)`; `Report3_SRS` có `UC-66` & `UC-79` (`Flutter Mobile App`); `Report3_Project_Tracking.xlsx` (`WBS`) có `Staff Mobile App (Flutter)` & `Zalo Mini App`; còn `Report6/7/Slide` lại dùng **Expo React Native**.
  - `Report3_Project_Tracking.xlsx` (`Issues` R004, R008): nhắc `SELECT FOR UPDATE` và `SQL materialized views` (SQL), mâu thuẫn với **MongoDB** ở `Report2`–`7`. Dòng `WBS` `R023 (16.0)` ghi nhầm **`FIFO`** thay vì **`FEFO`**.
- [ ] **Thiếu tuần & lệch mốc thời gian:**

  - `weekly_report/`: **thiếu hoàn toàn `Weekly report - Week 7.docx`** (`2026-10-20 ~ 2026-10-25`).
  - `Report2_Sample_Project_Schedule.pdf`: còn chữ `Sample` trong tên tệp, footer còn placeholder `ProjectCode - page1/2`, mốc thời gian `13/05/26 – 31/12/26` lệch với `08/2026 – 11/2026` trong Report 1–2.

---

## 2. Chi Tiết Lỗi Từng Tệp

### 2.1. `2662_DN_SE_06_DN_Report1_Project_Introduction.pdf` (9 trang)

- [ ] Trang 4 (`1.1`): sửa `ACB pharmacy` → `ABC Pharmacy`.
- [ ] Trang 4 & Trang 7–8 (`LI-1`): thống nhất có làm Mobile App (Expo React Native) hay chỉ Web.
- [ ] Trang 5 (`3.2` KiotViet/Sapo): mục `Pros:` đang chứa 2 gạch đầu dòng nhược điểm (`Lack of Holistic Pharmaceutical Support...`, `Passive Learning Databases...`), còn mục `Cons:` ở cuối trang bị bỏ trống.

### 2.2. `2662_DN_SE_06_DN_Report2_Project_Management_Plan.pdf` (16 trang)

- [ ] Trang 4–7 (WBS `1.1`): sửa lỗi mất số `0` cuối (`1.10` bị thành `1.1`, `2.10` → `2.1`, `3.10` → `3.1`, `4.10` → `4.1`, `7.10` → `7.1`).
- [ ] Trang 2 (Mục lục): cập nhật lại số trang từ mục `3.` đến `6.3` (đang lệch 1–2 trang).
- [ ] Trang 13 (Bảng RACI):
  - Dòng `Prepare SRS Document`, cột `NamNV` và `PhucDA` đang ghi mã **`D`** (không tồn tại trong quy ước `R/A/C/I`).
  - Sửa chính tả `Prepare Software User Guiders` → `Guides`.
- [ ] Trang 15: sửa `Github` → `GitHub`; đồng bộ công nghệ Mobile ở trang 15–16 (`Flutter` vs `Expo React Native`).

### 2.3. `2662_DN_SE_06_DN_Report2_Sample_Project_Schedule.pdf` (2 trang)

- [ ] Bỏ chữ `Sample` trong tên file.
- [ ] Thay placeholder `ProjectCode - page1` / `ProjectCode - page2` ở footer.
- [ ] Đồng bộ lại timeline (`13/05/26 – 31/12/26`) với mốc thực tế của dự án (`08/2026 – 11/2026`).

### 2.4. `2662_DN_SE_06_DN_Report3_Project_Tracking.xlsx` (4 sheets)

- [ ] Sheet `WBS`:
  - Đối chiếu lại tổng số chức năng (`123` màn hình/chức năng vs `65` features ở Report 1 và `80` UCs ở SRS).
  - Sửa dòng `R023 (16.0)`: `FIFO` → `FEFO`.
  - Xóa dòng lặp `R136`–`R137` (`fields: screen components or database table fields`), bổ sung dòng giải thích `transactions`.
- [ ] Sheet `Issues`: sửa `R004` (`SELECT FOR UPDATE`), `R008` (`SQL materialized views`) cho đúng kiến trúc MongoDB; kiểm tra lại mốc ngày `06–07/2026` so với ngày khởi tạo Report 1–2 (`08/2026`).
- [ ] Sheet `Defects`: bổ sung cột `Notes` đang trống toàn bộ 24 dòng (`R004`–`R027`).

### 2.5. `2662_DN_SE_06_DN_Report3_Software_Requirement_Specification.pdf` (131 trang)

*(Lưu ý: các trang 23–31 có sơ đồ dạng ảnh nhúng, không phải trang trắng).*

- [ ] Trang 2–4 (Mục lục): cập nhật lại toàn bộ TOC vì từ mục `3.` trở đi bị **lệch 9–13 trang**, **thiếu `3.8.14 Receive Notifications (UC-65)`**, và tên mục `3.9.3`–`3.9.14` không khớp nội dung.
- [ ] Trang 125: bổ sung tiêu đề `4. Non-Functional Requirements` và `4.1` (đang nhảy thẳng từ `3.9.15` sang `4.2 Quality Attributes`).
- [ ] Trang 13–16 & 32–34: sửa trùng đánh số `Figure 7–11` (Screen flow cần đánh tiếp `Figure 13–17`); sửa chính tả `Supplier Managerment` → `Management` (trang 14).
- [ ] Trang 5 (`Record of Changes`): cập nhật số lượng thực tế (`UC-01 to UC-80`, `BR-01 to BR-23` thay vì `UC-66` / `BR-21`) và đồng bộ ngày `05–07/2026`.
- [ ] Trang 6: sửa `ACB Pharmacy` → `ABC Pharmacy` và sửa lỗi ngữ pháp tiếng Anh (*"specialize in... It’s familiar name..."*).

### 2.6. `2662_DN_SE_06_DN_Report4_Software_Design_Document.pdf` (132 trang)

- [ ] Trang 2–7: trang 2 gần như trống (chỉ có chữ `Table of Contents`), TOC bị đẩy sang trang 3–7, **không có số trang**, và **thiếu toàn bộ từ `UC-66` đến `UC-114`** (trang 86–132). Cần `Update Field` toàn bộ TOC trong Word trước khi xuất PDF.
- [ ] Trang 90–92: bổ sung hoặc đánh số lại vì đang **thiếu `UC-71` và `UC-73`** (nhảy `UC-70` → `UC-72` → `UC-74`), đồng thời thiếu `UC-115`–`UC-120` so với `Test_Report.xlsx` (120 UCs).
- [ ] Trang 3 & Trang 8: sửa trùng tên `1.1.1 System Architecture Explanation` và `1.1.2 System Architecture Explanation`.
- [ ] Trang 7: điền dữ liệu cho bảng `I. Record of Changes` (hiện đang trống hoàn toàn).

### 2.7. `2662_DN_SE_06_DN_Report5_Test_Documentation.pdf` (10 trang)

- [ ] Trang 9 (Table 10): đồng bộ số liệu Round 3 với `Test_Report.xlsx` (`353 Passed / 7 Failed / 98.06%` hoặc cập nhật lại Excel nếu 4 case kia đã pass).
- [ ] Trang 8 (mục 4): sửa tên tệp tham chiếu `Report5_Unit Test.xls` → `2662_DN_SE_06_DN_Report5_Unit_Test_Functions.xlsx` và `Report5_Test Report.xlsx` → `2662_DN_SE_06_DN_Report5_Test_Report.xlsx`.
- [ ] Trang 5–6: đồng bộ phiên bản môi trường test (`Ubuntu 24.04` / `Kafka v7.4.0` / `Supertest v7.2.2` / `MongoDB Atlas v6.8+`) với `Unit_Test_Functions.xlsx` (`Ubuntu 22.04` / `Kafka 3.6.1` / `Supertest 6.3` / `MongoDB 7.0 Cluster`).

### 2.8. `2662_DN_SE_06_DN_Report5_Test_Report.xlsx` (11 sheets)

- *(Không có lỗi công thức, không có sheet trống, không sót template).*

- [ ] Kiểm tra và đồng bộ lại 7 test case `Failed` (`UC07-TC2`, `UC109-TC3`, `UC28-TC2`, `UC33-TC3`, `UC115-TC3`, `UC119-TC3`, `UC64-TC2`) với `Test_Documentation.pdf` và `Report7`.

### 2.9. `2662_DN_SE_06_DN_Report5_Unit_Test_Functions.xlsx` (69 sheets)

- *(Không có lỗi công thức, không có sheet trống).*

- [ ] Sheet `Cover` (`B5`): sửa Project Code `WPE` → `WDP301`.
- [ ] Đồng bộ Document Code: `Cover` R6 (`Report5_Unit_Test_Report_v1.0`) vs `Statistics` R6 (`WDP301_Unit_Test_Report_v1.0`).
- [ ] Sheet `Statistics` (R4–R5): điền tên `Creator` và `Reviewer/Approver`.
- [ ] Sheet `Cover` (R11): sửa tên file SRS tham chiếu `Report3_SRS_SE_06.docx`.

### 2.10. `2662_DN_SE_06_DN_Report6_Software_User_Guides.pdf` (92 trang)

- [ ] Xóa **trang trắng hoàn toàn tại trang 2**.
- [ ] Trang 11: sửa `[SE_08]` → `SE_06`.
- [ ] Trang 3 (TOC): sửa số trang `I. Record of Changes` (đang ghi trang 5 nhưng nằm ở trang 3) và cập nhật lại toàn bộ TOC.
- [ ] Trang 4–6 & nội dung: bổ sung hoặc đánh số lại các mục bị nhảy cóc (`3.2.4`, `3.8.1`, `3.8.4`, `3.10.2`).
- [ ] Trang 64, 83, 90: xóa ký tự Markdown thô `**...**` và định dạng in đậm lại trong Word.

### 2.11. `2662_DN_SE_06_DN_Report7_Final_Project_Report.pdf` (341 trang)

- [ ] Sửa `ACB pharmacy` → `ABC Pharmacy` tại bìa (trang 1), trang 18 và toàn bộ header trang 2–341.
- [ ] Trang 282: sửa `[SE_08]` → `SE_06`.
- [ ] Trang 153–154 (`UC-80`): xóa các dòng template rỗng (`• Function Trigger:`, `• Function Description:`, `• Data:`, `• Validation:`, lặp 2 lần `• Data:`).
- [ ] Trang 154: bổ sung tiêu đề `4. Non-Functional Requirements` và `4.1` (đang nhảy từ `3.9.15` sang `4.2`).
- [ ] Phần VI (trang 282–341): sửa các lỗi nhảy số mục và sót `**...**` (trang 317, 335, 339) kế thừa từ Report 6.
- [ ] Cuối tài liệu (sau trang 341): bổ sung chương **`Conclusion`** (hiện đang kết thúc đột ngột ở `3.10.4` / `Figure 350`).

### 2.12. `2662_DN_SE_06_DN_slide.pptx` (55 slides)

- [ ] **Slide 1:** sửa `ABc pharmacy` → `ABC Pharmacy`.
- [ ] **Slide 2 & 3:** xóa text template Canva (`www.reallygreatsite.com`, `BORCELLE`); **xóa Slide 3** (slide `Our Team` nháp thừa).
- [ ] **Slide 4:** sửa `AI pipeline && Testing report` → `&`.
- [ ] **Slide 40:** sửa chính tả `BUSSINESS FLOW` → `BUSINESS FLOW`.
- [ ] **Slide 53:** sửa `conclusion` → `Conclusion` (đồng bộ viết hoa).
- [ ] **Slide 27 & 55:** cập nhật nhãn `Review 3` cho đúng đợt bảo vệ cuối.
- [ ] **Slide 45 & 46:** thu nhỏ chiều cao sơ đồ (`15.6M` và `19.0M` EMU) cho vừa khung slide (`10.28M` EMU) để tránh bị cắt khi trình chiếu.

---

## 3. Thư Mục `weekly_report/` & `weekly_meeting/`

### 3.1. `weekly_report/` (hiện có 10 tệp `.docx`: Week 1–6, Week 8–11)

- [ ] **Bổ sung `Weekly report - Week 7.docx`** (tuần `2026-10-20 ~ 2026-10-25`).
- [ ] **Week 1:** sửa ngày (`2026-03-09 ~ 2026-06-09` & `02/06` → đúng mốc tháng 09/2026), điền các bảng/mục trống (`T0`, `T2`, `T3`, `KEY NOTES`, `TODO`), xóa 6 dòng hướng dẫn.
- [ ] **Week 2, 3, 4, 6, 8, 9, 10:** xóa toàn bộ dòng comment hướng dẫn `// ...` và cú pháp Markdown thô (`**`, `- [ ]`, `****`).
- [ ] **Week 5:** sửa ngày Meeting notes (`04/10/2026` copy nhầm từ Week 4); bổ sung cột `Commit deadline` cho bảng `Issue`.
- [ ] **Week 8:** sửa ngày Meeting notes (`19/10/2026` copy nhầm từ Week 6); điền bảng `Issue` đang trống.
- [ ] **Week 9:** bổ sung nội dung mục `Deliverables / Shipables this week` (đang trống).
- [ ] **Week 10:** bổ sung `Thời gian, địa điểm, thành phần tham dự` ở phần Meeting notes và xóa dòng trống ở `T0`.
- [ ] **Week 11:** điền phần `Meeting notes` → `KEY NOTES` → `TODO` (đang trống hoàn toàn) và 2 ô `Actual` ở bảng `T1`.

### 3.2. `weekly_meeting/` (1 `.docx` + 13 `.txt`)

- [ ] `Bien_ban_hop_nhom_SEP490_SE06.docx`:
  - Sửa trùng nhãn **Tuần 5** (Mục 5 ngày `05/10/2026` và Mục 6 ngày `12/10/2026`).
  - Bổ sung/đánh lại số **Tuần 10** ở tiêu đề mục (`TUẦN 9` đang nhảy sang `BUỔI BẢO VỆ NHÁP REVIEW 3` rồi `TUẦN 11`).
  - Bổ sung cột Host ở `Table 0` dòng `R11` và `R12`.
- [ ] **13 tệp log Discord `.txt`:**
  - Đổi tên file `FA_26 ABC Pharmacy - meeting - 2026.10.12 weekly meeting [1566569336703815851].txt` vì nội dung bên trong là log ngày **`02 Nov`** (đang bị trùng ngày `2026-10-12` với file log ngày `12 Oct`).
  - Chuẩn hóa định dạng ngày trong tên file về một chuẩn duy nhất `YYYY-MM-DD` (hiện đang trộn lẫn `YYYY-MM-DD`, `YYYY.MM.DD`, `D-MM-YYYY`, `YYYY-MM-D`).
