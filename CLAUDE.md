# Hướng dẫn cho Claude (kho tomomotti.com)

## Bắt buộc khi thêm hoặc sửa bài trong `bai/`
- Trong `<head>` phải có `<link rel="canonical" href="https://tomomotti.com/bai/ten-bai.html">`, đúng địa chỉ của chính bài đó. Thiếu dòng này Google dễ bỏ qua bài.
- Thêm bài vào `sitemap.xml` (một khối `<url>` có `<lastmod>`).
- Thêm thẻ `<a class="card">` vào `index.html` như README hướng dẫn.

Kiểm tra nhanh trước khi commit: `grep -L 'rel="canonical"' bai/*.html` phải không in ra gì.
