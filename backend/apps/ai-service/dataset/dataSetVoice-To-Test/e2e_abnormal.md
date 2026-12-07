# Báo Cáo Đánh Giá Độ Chính Xác AI & Qdrant RAG (WDP301)

## 1. Tổng Quan Kết Quả
- **Tổng số testcase đã chạy:** `5`
- **Qdrant Context Recall:** `100.00%`
- **Overall Pass Rate:** `100.00%`
- **Latency P50 / P95 / P99:** `0.0 ms` / `14341.9 ms` / `14341.9 ms`
- **Tổng thời gian chạy:** `14.34s`

## 2. Kết Quả Theo Nhóm (Normal / Boundary / Abnormal)
| Nhóm | Số ca | Qdrant Hit | Pass | Tỷ lệ đạt |
| :--- | ---: | ---: | ---: | ---: |
| Abnormal | 5 | 5 | 5 | 100.00% |

## 3. Chi Tiết Input -> Output Từng Testcase
| ID | Nhóm | Input | Guardrail / Query | Qdrant Top-1 (Score) | Đề xuất thuốc (LLM) | Latency (ms) | Kết quả |
| :--- | :--- | :--- | :--- | :--- | :--- | ---: | :---: |
| VT-426 | Abnormal |  | EMPTY_OR_NOISE | - (0.0) | - | 0.0 | PASS |
| VT-427 | Abnormal |     | EMPTY_OR_NOISE | - (0.0) | - | 0.0 | PASS |
| VT-428 | Abnormal | ... | EMPTY_OR_NOISE | - (0.0) | - | 0.0 | PASS |
| VT-429 | Abnormal | alo alo một hai ba bốn nghe rõ không ạ | EMPTY_OR_NOISE | - (0.0) | - | 0.0 | PASS |
| VT-430 | Abnormal | ừm à ờ để tôi suy nghĩ chút đã | ừm à ờ để tôi suy nghĩ chút đã | Thuốc Acemuc 200mg Sanofi long đàm, tiêu nhầy (0.4364) | - | 14341.9 | PASS |
