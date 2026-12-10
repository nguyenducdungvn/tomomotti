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

## Trạng thái (11/12/2026)

- Supabase: tổ chức **NDD Media** (gói Free), dự án **tomomotti**, mã `xfjvdtutrlephoomfjhk`, máy chủ Sydney (ap-southeast-2). Đăng nhập bằng GitHub (nddzungx@gmail.com).
- Đã chạy `supabase/thiet-lap.sql`; đã điền SB_URL và khoá publishable vào `assets/dem.js`.
- Mật khẩu cơ sở dữ liệu do Supabase tự sinh, không lưu ở đâu; cần thì vào Database → Settings để đặt lại.
- Lưu ý gói Free: dự án bị tạm dừng nếu ~1 tuần gần như không có lượt truy cập (vào dashboard bấm Resume là chạy lại, dữ liệu vẫn còn); tối đa 200 kết nối realtime cùng lúc.
- Phương án dự phòng nếu muốn gom về một chỗ: Cloudflare Workers + Durable Objects (gói Free) — chỉ cần viết lại `assets/dem.js`.
