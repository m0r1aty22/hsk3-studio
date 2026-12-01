# HSK Studio — Học Tiếng Trung Toàn Diện (HSK 0 → HSK 9)

**Web App Live:** [https://hsk3-studio.vercel.app](https://hsk3-studio.vercel.app)

Nền tảng học tiếng Trung tổng hợp cho mọi trình độ từ người mới tinh (**HSK 0 · Nhập môn**) đến học giả cao cấp (**HSK 7–9**), bám sát đề cương chính thức *《新版HSK考试大纲》* (CLEC 11/2025 – áp dụng 07/2026), chạy hoàn toàn trên trình duyệt (client-side + `localStorage` v2 + Xuất/Nhập JSON sao lưu).

## Điểm nổi bật

- **Không giới hạn trình độ — 8 dải bậc HSK 0 → HSK 7–9**: Thanh chuyển đổi trình độ tức thì ở đầu trang và trên thanh điều hướng.
- **Bài Test Đầu Vào Thích Ứng (`/placement`)**: 15 câu hỏi thích ứng thông minh (từ ngân hàng 70 câu phủ 7 bậc × 3 kỹ năng Từ vựng · Nghe hiểu · Ngữ pháp), có chế độ bỏ qua nghe cho nơi yên tĩnh, trả về Band HSK ước lượng, vốn từ và nút 1-click áp dụng lộ trình.
- **HSK 0 · Nhập môn từ con số 0**: 21 thanh mẫu + 36 vận mẫu bấm nghe trực tiếp, 4 thanh điệu + 3 quy tắc biến điệu, 8 nét cơ bản + tập viết `永`, 40 bộ thủ cốt lõi và 30 câu giao tiếp sinh tồn.
- **Trọn bộ 11.000 mục từ chính thức CLEC (100% tiếng Việt, tải động theo bậc)**:
  - HSK 1 (300) · HSK 2 (200) · HSK 3 (500): biên soạn thủ công kèm 1.000 câu ví dụ riêng và ghi chú dùng từ.
  - HSK 4 (1.000) · HSK 5 (1.600) · HSK 6 (1.800) · HSK 7–9 (5.600): chuẩn hóa đa nguồn CLEC + CVDICT + Hán-Việt phân biệt đa âm, tải động siêu nhẹ.
- **192 điểm ngữ pháp trọng tâm** (576 ví dụ song ngữ + cảnh báo bẫy người Việt).
- **70 bài hội thoại & đọc hiểu tương tác** (210 câu hỏi đọc hiểu, bấm tra từ trực tiếp).
- **3.088/3.088 chữ Hán có thứ tự nét offline** trên khung ô Mễ Tự (米字格).
- **9 đề thi thử chuẩn** phủ đủ 7 bậc thi (HSK 1, 2, 3 ×3, 4, 5, 6, 7–9) + **5 Mini-Game theo bậc** + **SRS SM-2 đa bậc** + **Sổ tay Ôn lại từ hay sai** + **Nút Học tiếp ngay** + **Từ điển 11.000 từ** tìm tức thì không dấu.

## Lệnh sử dụng

```bash
npm install            # Cài đặt dependencies
npm run dev            # Chạy local tại http://localhost:5173
npm run build-corpus   # Tái tạo public/data/vocab/*.json + search-index + hanzi-index
npm run extract-hanzi  # Trích xuất 3.088 file nét chữ Hán vào public/hanzi-data/
npm run validate-data  # Kiểm định toàn vẹn 11.000 từ, 192 ngữ pháp, 70 hội thoại, 9 đề thi, 70 câu placement
npm test               # Chạy 36 unit & UI integration tests
npm run build          # Trích xuất nét + TypeScript strict + Vite production build
```
