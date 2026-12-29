# Bài về nhà lớp Starters

- `unit3/index.html`: bài về nhà Starters Unit 3 (các ngày `#hw-w1-d1` …). Sổ tay (msloanphonics.netlify.app/starters-t7-cn) mở bài tại đây, kèm thông tin em ở cuối link (`~X…`).
- Sửa bài: sửa file này rồi đẩy lên GitHub, trang tự cập nhật sau 1–2 phút, không tốn credit Netlify.
- `unit3/img/`: ảnh dùng trong bài.

## Luyện IOE lớp 3 (`ioe/`)
- `ioe/index.html`: trang luyện IOE theo ngày. Mở bài theo link `#hw-ioe-w1d2` (tuần 1, thứ 3 = 15/12) … `#hw-ioe-w4d3` (6/1).
- `ioe/data.js`: câu hỏi từng ngày (mỗi ngày có `hw:"w…d…"` để nối link). Thêm ngày mới: thêm một khối `{id, date, hw, title, s1…s9}` vào `DAYS`.
- `ioe/art.js`: tranh vẽ SVG dùng trong câu hỏi.
- Phần nghe dùng file thu sẵn trong `ioe/audio/` (vai nữ giọng nữ, vai nam giọng nam); tên file tính từ lời nghe `say`, đổi lời nghe thì thu lại file. File không tải được mới dùng giọng của máy. Nộp bài gửi điểm và câu sai về Sheet qua Sổ tay như Unit 4.

## Trang có 2 mức (`level.js`)
- Level của từng em ghi ở Google Sheet, tab **Học sinh**: Mã em | Tên | Lớp | Level (1 hoặc 2). Ô Level trống là Level 2. Mỗi ngày vẫn một link cho cả lớp.
- Trang nào có 2 mức thì nạp `../level.js` và lấy level bằng `LEVEL.theo(...)` như `clothes/app.js`. Em mở từ Sổ tay chỉ thấy bài của mình; cô mở xem thì có nút xem thử từng mức.
- Trang mới có 2 mức: thêm vào danh sách `TRANG` trong `kiem-tra/level.js`.
