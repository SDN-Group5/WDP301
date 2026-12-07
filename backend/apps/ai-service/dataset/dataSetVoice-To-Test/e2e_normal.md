# Báo Cáo Đánh Giá Độ Chính Xác AI & Qdrant RAG (WDP301)

## 1. Tổng Quan Kết Quả
- **Tổng số testcase đã chạy:** `5`
- **Qdrant Context Recall:** `100.00%`
- **Overall Pass Rate:** `100.00%`
- **Latency P50 / P95 / P99:** `1882.7 ms` / `16136.8 ms` / `16136.8 ms`
- **Tổng thời gian chạy:** `26.41s`

## 2. Kết Quả Theo Nhóm (Normal / Boundary / Abnormal)
| Nhóm | Số ca | Qdrant Hit | Pass | Tỷ lệ đạt |
| :--- | ---: | ---: | ---: | ---: |
| Normal | 5 | 5 | 5 | 100.00% |

## 3. Chi Tiết Input -> Output Từng Testcase
| ID | Nhóm | Input | Guardrail / Query | Qdrant Top-1 (Score) | Đề xuất thuốc (LLM) | Latency (ms) | Kết quả |
| :--- | :--- | :--- | :--- | :--- | :--- | ---: | :---: |
| VT-001 | Normal | Tôi bị sốt nhẹ và đau đầu từ sáng nay, cho tôi mua thuốc gì  | sốt nhẹ đau đầu | Viên nén Panactol 500mg Khapharco giảm đau, h (0.6053) | Viên nén Panactol 500mg Khapharco giảm đau, hạ sốt | 1777.2 | PASS |
| VT-002 | Normal | Bác sĩ ơi em đang sốt nhẹ và đau đầu quá, đang đi làm thì uố | sốt nhẹ đau đầu | Viên nén Panactol 500mg Khapharco giảm đau, h (0.6053) | Viên nén Panactol 500mg Khapharco giảm đau, hạ sốt | 1882.7 | PASS |
| VT-003 | Normal | Cho mình hỏi sốt nhẹ và đau đầu kèm hơi mệt mỏi nên dùng thu | sốt nhẹ đau đầu mệt mỏi | Viên nén Panactol 500mg Khapharco giảm đau, h (0.5822) | Viên nén Panactol 500mg Khapharco giảm đau, hạ sốt | 1737.3 | PASS |
| VT-004 | Normal | Nhà có người bị sốt nhẹ và đau đầu mấy tiếng nay, cần mua th | sốt nhẹ đau đầu | Viên nén Panactol 500mg Khapharco giảm đau, h (0.6053) | Viên nén Panactol 500mg Khapharco giảm đau, hạ sốt | 4873.6 | PASS |
| VT-005 | Normal | Anh bị sốt nhẹ và đau đầu từ tối qua, không rõ nguyên nhân,  | sốt nhẹ đau đầu | Viên nén Panactol 500mg Khapharco giảm đau, h (0.6053) | Viên nén Panactol 500mg Khapharco giảm đau, hạ sốt | 16136.8 | PASS |
