# Tổ chức dữ liệu Hỏi đáp

Mục Hỏi đáp sẽ tăng nhanh (mỗi ngày ít nhất 1 câu), nên mọi bài theo cùng một quy ước để tự vào mục lục và ô tìm kiếm.

## Mỗi câu hỏi = một trang
- Đường dẫn: `bai/<slug>.html`. Slug là câu hỏi rút gọn, không dấu, nối gạch ngang (vd `bao-nhieu-muoi`). Không đổi slug sau khi đăng, vì link đã chia sẻ lên Facebook.
- Ảnh: `assets/img/bai/<slug>.jpg`, rộng khoảng 640–1200 px, dưới 150 KB.
- Thẻ bắt buộc trong `<head>`:
  - `<meta name="tmmt:cat">` một chủ đề: Ăn uống · Cơ thể người · Đời sống · Công nghệ · Cơ thể khi yêu · Vũ trụ
  - `<meta name="tmmt:tags">` 4–8 từ khoá có dấu, cách bằng dấu phẩy (gồm cả từ đồng nghĩa: sắn, khoai mì)
  - `<meta name="tmmt:date">` ngày đăng YYYY-MM-DD
  - `<meta name="tmmt:emoji">` một emoji
  - `<meta name="tmmt:age" content="18">` nếu là bài 18+

## Mục lục và tìm kiếm
- Chạy `python3 tools/lap-muc-luc.py` sau khi thêm/sửa bài. Script ghi `data/hoi-dap.json`, `sitemap.xml` và khối "Hỏi đáp mới nhất" trên trang chủ.
- `assets/tim.js` tải `data/hoi-dap.json` và tìm ngay trên trình duyệt, không phân biệt dấu. Điểm: khớp tiêu đề > từ khoá > mô tả và nội dung tầng 1.
- `hoi-dap.html` liệt kê tất cả, lọc theo chủ đề, nhận `?q=` và `?c=`.

## Khi số bài lớn
- Mỗi bài chiếm khoảng 1 KB trong mục lục, nên tới khoảng 1.000 bài (≈1 MB, nén còn ~250 KB) vẫn ổn.
- Trên 1.000 bài: chuyển sang Pagefind (tạo chỉ mục chia nhỏ khi build, tải từng phần khi tìm) hoặc tách `data/hoi-dap-<chu-de>.json`.
- Khi một chủ đề quá 50 bài, thêm chủ đề con bằng từ khoá thay vì tạo thư mục mới, để link cũ không đổi.

## Nội dung
- Bài sức khoẻ: có nguồn, có lời lưu ý cuối bài, không khẳng định chữa bệnh. Nếu tham khảo chương trình của BS Trần Văn Phúc thì ghi nguồn và nêu rõ đây không phải trang của bác sĩ.
