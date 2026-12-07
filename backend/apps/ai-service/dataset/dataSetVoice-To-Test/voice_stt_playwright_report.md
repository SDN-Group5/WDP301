# Báo Cáo Kiểm Thử Voice-to-Text Bằng Playwright (WDP301)

- **Tổng số ca đã chạy:** `15`
- **Tỷ lệ đạt (Pass Rate):** `86.67%` (13/15)
- **WER trung bình (Word Error Rate):** `3.02%`
- **Keyword Recall trung bình:** `88.89%`

| ID | Nhóm | Input gốc | Output STT (Whisper/Gemini) | WER | Keyword Recall | Latency (ms) | Kết quả |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | :---: |
| VT-001 | Normal | Tôi bị sốt nhẹ và đau đầu từ sáng nay, cho tôi mua | Tôi bị sốt nhẹ và đau đầu từ sáng nay, cho tôi mua | 0.0% | 67% | 996.8 | PASS |
| VT-002 | Normal | Bác sĩ ơi em đang sốt nhẹ và đau đầu quá, đang đi  | Bác sĩ ơi em đang sốt nhẹ và đau đầu quá, đang đi  | 5.3% | 67% | 877.9 | PASS |
| VT-003 | Normal | Cho mình hỏi sốt nhẹ và đau đầu kèm hơi mệt mỏi nê | Cho mình hỏi sốt nhẹ và đau đầu kèm hơi mệt mỏi nê | 0.0% | 67% | 4142.2 | PASS |
| VT-004 | Normal | Nhà có người bị sốt nhẹ và đau đầu mấy tiếng nay,  | Nhà có người bị sốt nhẹ và đau đầu mấy tiếng nay,  | 0.0% | 67% | 872.7 | PASS |
| VT-005 | Normal | Anh bị sốt nhẹ và đau đầu từ tối qua, không rõ ngu | Anh bị sốt nhẹ và đau đầu từ tối qua, không rõ ngu | 0.0% | 67% | 2322.8 | PASS |
| VT-301 | Boundary | đau đầu | Đau đầu. | 0.0% | 100% | 541.4 | PASS |
| VT-302 | Boundary | sốt | Sốt, | 0.0% | 100% | 1031.5 | PASS |
| VT-303 | Boundary | ho đờm | Ho đờm. | 0.0% | 100% | 712.0 | PASS |
| VT-304 | Boundary | đau bao tử | Đau bao tử. | 0.0% | 100% | 1057.8 | PASS |
| VT-305 | Boundary | tiêu chảy | Tiêu chảy | 0.0% | 100% | 605.5 | PASS |
| VT-426 | Abnormal |  |  | 0.0% | 100% | 4.5 | PASS |
| VT-427 | Abnormal |     |  | 0.0% | 100% | 5.3 | PASS |
| VT-428 | Abnormal | ... |  | 0.0% | 100% | 5171.9 | FAIL |
| VT-429 | Abnormal | alo alo một hai ba bốn nghe rõ không ạ | Alo Alo 1234 nghe rõ không ạ? | 40.0% | 100% | 1498.8 | FAIL |
| VT-430 | Abnormal | ừm à ờ để tôi suy nghĩ chút đã | Ừm à ờ để tôi suy nghĩ chút đã. | 0.0% | 100% | 1610.6 | PASS |
