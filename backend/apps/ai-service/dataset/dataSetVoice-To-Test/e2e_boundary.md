# Báo Cáo Đánh Giá Độ Chính Xác AI & Qdrant RAG (WDP301)

## 1. Tổng Quan Kết Quả
- **Tổng số testcase đã chạy:** `5`
- **Qdrant Context Recall:** `60.00%`
- **Overall Pass Rate:** `60.00%`
- **Latency P50 / P95 / P99:** `4649.6 ms` / `23686.9 ms` / `23686.9 ms`
- **Tổng thời gian chạy:** `48.55s`

## 2. Kết Quả Theo Nhóm (Normal / Boundary / Abnormal)
| Nhóm | Số ca | Qdrant Hit | Pass | Tỷ lệ đạt |
| :--- | ---: | ---: | ---: | ---: |
| Boundary | 5 | 3 | 3 | 60.00% |

## 3. Chi Tiết Input -> Output Từng Testcase
| ID | Nhóm | Input | Guardrail / Query | Qdrant Top-1 (Score) | Đề xuất thuốc (LLM) | Latency (ms) | Kết quả |
| :--- | :--- | :--- | :--- | :--- | :--- | ---: | :---: |
| VT-301 | Boundary | đau đầu | đau đầu | Dầu gừng Thái Dương điều trị đau đầu, đau lưn (0.5926) | Dầu gừng Thái Dương điều trị đau đầu, đau lưng, đa | 17604.3 | FAIL |
| VT-302 | Boundary | sốt | sốt | Welset 650mg (Vỉ 10 viên) (0.4785) | Welset 650mg (Vỉ 10 viên) | 1176.2 | PASS |
| VT-303 | Boundary | ho đờm | ho đờm | Thuốc Eugica MEGA We care điều trị ho đờm, cả (0.5484) | Thuốc Eugica MEGA We care điều trị ho đờm, cảm cúm | 23686.9 | PASS |
| VT-304 | Boundary | đau bao tử | đau bao tử | Viên mật nghệ Cholapan OPC điều trị các chứng (0.5432) | Viên mật nghệ Cholapan OPC điều trị các chứng gan  | 1434.2 | FAIL |
| VT-305 | Boundary | tiêu chảy | tiêu chảy | Bột pha hỗn dịch uống Lactéol 340mg điều trị  (0.6324) | Thuốc bột pha hỗn dịch uống Smecta Ipsen hương cam | 4649.6 | PASS |
