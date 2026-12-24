# Tò Mò Một Tí · tomomotti.com

Trang web tĩnh (HTML, CSS, JS thuần, không cần build) của **Tò Mò Một Tí**: hỏi một câu, khám phá cả một thế giới.

## Cấu trúc
- `index.html`: trang chủ
- `bai/`: bài viết (Loạt 2 18+: `y-nghi-va-dong-mau.html`, `nam-va-nu.html`, `lech-nhip.html`) (mỗi bài: đoán trước → đọc 3 tầng → thử tay → thu hoạch → câu hỏi tiếp → nguồn)
  - `bam-phim.html`, `con-chuot.html`, `noi-alo.html` (Loạt 1 · Tín hiệu đi đâu?)
- `minh-hoa/`: minh họa tương tác đầy đủ (Hành trình của một phím bấm, của một cuộc gọi)
- `assets/style.css`, `assets/site.js`: kiểu dáng và tương tác dùng chung
- `assets/kho.js`: khối Kho câu hỏi trên trang chủ (thống kê, chủ đề, đọc nhanh)
- `assets/dem.js` + `supabase/thiet-lap.sql`: bộ đếm truy cập, đang online, đang xem (xem `docs/bo-dem-truy-cap.md`)
- `CNAME`: tên miền tomomotti.com (DNS trên Cloudflare: 4 bản ghi A về GitHub Pages, www là CNAME về nguyenducdungvn.github.io, tắt proxy)

## Thêm bài mới
Sao chép một file trong `bai/`, đổi nội dung, rồi thêm một thẻ `<a class="card">` vào `index.html`.
Nhớ đổi thẻ `<link rel="canonical">` trong `<head>` thành đúng địa chỉ bài (https://tomomotti.com/bai/ten-bai.html) và thêm bài vào `sitemap.xml`, để Google nhận bài.

## Kênh
- Facebook: https://www.facebook.com/tomomottivn
- Nhóm: https://www.facebook.com/groups/tomomottivn
- YouTube: https://www.youtube.com/@tomomottivn
