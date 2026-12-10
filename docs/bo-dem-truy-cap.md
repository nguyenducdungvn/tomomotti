# Bộ đếm truy cập và Kho câu hỏi

## Kho câu hỏi (trang chủ, `assets/kho.js`)
- Đọc `data/hoi-dap.json`: tổng số câu đã trả lời, số chủ đề, số câu trong 7 ngày gần nhất, số câu theo từng chủ đề.
- Bấm một chủ đề: mở loạt câu hỏi của chủ đề đó, bấm từng câu để đọc câu trả lời ngắn (`description` của bài) ngay tại chỗ, kèm link sang bài đầy đủ.
- Tự cập nhật khi chạy `python3 tools/lap-muc-luc.py`. Chủ đề mới cần thêm biểu tượng trong bảng `EM` ở đầu `assets/kho.js` (thiếu thì hiện ❓).

## Bộ đếm truy cập (`assets/dem.js`)
- Ba con số: **đang online** (toàn trang), **đang xem trang này**, **tổng lượt truy cập**.
- Có ở mọi trang: trang chủ, Hỏi đáp, minh hoạ (thẻ `<script>`), và mọi bài trong `bai/` (do `assets/site.js` tự nạp).
- Máy chủ: Supabase (gói miễn phí).
  - Online / đang xem: Realtime Presence, kênh `tmmt-online`, không lưu dữ liệu.
  - Lượt truy cập: bảng `luot_xem`, chỉ ghi qua hàm `tang_luot_xem` và đọc qua `xem_luot_xem`.
  - Tổng tăng 1 cho mỗi phiên trình duyệt; mỗi trang tăng 1 cho mỗi phiên.
- Chưa cấu hình thì bộ đếm tự ẩn, trang vẫn chạy bình thường.

### Cài đặt một lần
1. supabase.com → New project (vùng Singapore), đăng nhập bằng GitHub `nddzungx@gmail.com`.
2. SQL Editor → dán `supabase/thiet-lap.sql` → Run.
3. Project Settings → API: chép **Project URL** và khoá **publishable / anon**. Không dùng khoá `service_role`.
4. Điền hai giá trị vào `SB_URL`, `SB_KEY` ở đầu `assets/dem.js`, rồi đẩy lên `main`.

### Xem trang đọc nhiều nhất
Chạy trong SQL Editor:

```sql
select duong_dan, so_luot from luot_xem order by so_luot desc limit 20;
```
