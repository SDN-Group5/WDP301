# Bằng Chứng Kiểm Toán Toàn Bộ Từ Khóa & Danh Mục DB (WDP201 ↔ Qdrant)

- **Tổng số bản ghi MongoDB (`WDP201.medicines`):** `2334`
- **Tổng số vector Qdrant (`medical_knowledge`):** `2334`
- **Tổng số danh mục (`category`) duy nhất:** `130`

## 1. Thống kê `drug_classification`
| Phân loại | Số lượng |
| :--- | ---: |
| COMMON_SUPPLEMENT | 1395 |
| PRESCRIPTION_ANTIBIOTIC | 929 |
| NORMAL | 3 |
| NON_PRESCRIPTION | 3 |
| PRESCRIPTION | 2 |
| PRESCRIPTION_DRUG | 2 |

## 2. Top 30 Danh mục (`category`) trong DB
| Danh mục | Số lượng |
| :--- | ---: |
| Vitamin & Khoáng chất | 275 |
| Thuốc bôi ngoài da | 261 |
| Thuốc trị tiểu đường | 196 |
| Thuốc tiểu đường | 163 |
| Thuốc dị ứng | 154 |
| Thuốc đặt âm đạo | 54 |
| Thuốc trị rối loạn cương dương | 50 |
| Thuốc tim mạch, Huyết áp | 44 |
| Thuốc nội tiết tố | 43 |
| Thuốc tiêu hóa | 39 |
| Thuốc trị bệnh tuyến tiền liệt | 39 |
| Giảm đau, hạ sốt | 34 |
| Thuốc kháng nấm | 28 |
| Thuốc trị mụn | 27 |
| Thuốc sát khuẩn | 26 |
| Thuốc dạ dày, tiêu hóa | 25 |
| Thực phẩm chức năng | 22 |
| Thuốc tim mạch | 21 |
| Thuốc kháng sinh | 14 |
| Thuốc trị giun sán | 14 |
| Cao xoa | 14 |
| Thuốc kháng viêm | 13 |
| Thuốc lợi tiểu | 13 |
| Thuốc kháng virus | 12 |
| Dầu nóng, xoa bóp | 12 |
| Thuốc tránh thai | 12 |
| Thuốc xương khớp | 12 |
| Thuốc trị táo bón | 12 |
| Miếng dán giảm đau | 12 |
| Thuốc trị ho cảm | 12 |

## 3. Các nhóm bất thường đã phát hiện trên toàn bộ 2,334 thuốc
| Loại bất thường | Số lượng |
| :--- | ---: |
| Thiếu / rỗng chỉ định (`indications`) | 48 |
| Dùng chỉ định mẫu chung (`generic_placeholder`) | 274 |
| Tên thuốc ngắn / tiếng Anh cụt (`LACOSAMIDE`, `Glimepiride`, `anti itch`) | 3 |
| Dính ký tự đặc biệt `\xa0` hoặc thẻ HTML | 77 |
| Thuốc chuyên khoa/kê đơn gắn nhầm `COMMON_SUPPLEMENT` | 361 |
