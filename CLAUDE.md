# Quy định khi sửa bài của cô Loan (kho msloan-baitap)

Cô Loan là giáo viên, không rành kỹ thuật. Trả lời cô bằng tiếng Việt, xưng "tôi", gọi "cô", ngắn gọn, mỗi lần hỏi tối đa 1 câu.

## Bắt buộc trước khi đẩy (push) lên GitHub
1. Chạy bộ kiểm tra: `node kiem-tra/kiem-tra.js` (khoảng 7–10 phút; cần Playwright + Chromium).
   Chạy thêm `node kiem-tra/tien-do.js` (khoảng 3 phút): mọi trang gửi tiến độ làm dở về Sổ tay, mở máy khác bài vẫn còn, đúng Mức cho từng lớp.
2. Có dòng **LỖI** → **không được đẩy**. Sửa cho hết lỗi rồi chạy lại.
3. Bộ kiểm tra tự đếm số tuần/ngày/mức và tự tìm nhóm bài mới (`phonics/<nhóm>/`, `starters/<unit>/`).
   Nếu thêm kiểu bài mới mà bộ kiểm tra không tự nhận ra thì **phải bổ sung bộ kiểm tra** trước.
4. Hỏi cô trước khi đẩy. Đẩy lên GitHub thì miễn phí; việc gì tốn credit Netlify thì phải báo trước.
5. Báo cô bằng lời dễ hiểu: đã kiểm tra những gì, bao nhiêu bài đạt.

## Không được làm hỏng những phần đang chạy
- Thu âm → bấm "Gửi cô" → file về Google Drive của cô (Apps Script trong `UP`).
- Trên iPad/iPhone/Safari: giữ nguyên cách thu âm gốc (xem `mic.js`, nhánh `WK`).
- Ghi nhớ tiến độ (`rq:` / `dn:` trong localStorage) **và** bản sao lưu lên Google Sheet (sự kiện `rq`),
  để mở lại trong Zalo (bị xoá bộ nhớ) vẫn còn bài đã làm.
- Nút NỘP BÀI gửi sự kiện `submit` (bot Zalo chỉ báo khi có `submit`); không gửi `submit` khi em chưa nộp.
- Biến chỉ có trong một hàm (ví dụ `LVK` trong `renderDay`) thì không dùng ở hàm bên ngoài —
  lỗi bị `try/catch` nuốt mất, em không nộp được bài (sự cố 9/12/2026).

## Không ghi vào kho này
Kho đang công khai: không ghi mật khẩu, mã bí mật, khoá riêng.

## Hệ thống chung, nội dung riêng
- **Hệ thống giống nhau ở mọi nhóm bài**: thu âm, gửi cô, lưu bài dở, nộp bài, điểm và câu sai, gửi tiến độ về Sổ tay.
- **Nội dung do cô chọn cho từng nhóm**: bài, dạng bài, độ khó, phần thêm (ví dụ giới thiệu bản thân). Phần cô thêm cho một nhóm hiện ở đúng nhóm đó.
- Trang Starters có 2 mức: em tự nhận bài theo level ở Google Sheet, tab Học sinh, qua `starters/level.js` (xem `starters/README.md`). Trang mới làm theo `starters/clothes/`: phần nào khác nhau thì soạn đủ cho cả 2 mức. Chạy `node kiem-tra/level.js` trước khi đẩy.
- Trang Starters dùng chung `starters/tiendo.js` để lưu và gửi tiến độ. Trang Starters mới gọi `TIENDO({...})` như `starters/newyear/app.js`.
- Trang Phonics mới: chép từ trang mới nhất đang chạy (`phonics/k4`), chỉ thay phần nội dung.
- Sửa phần hệ thống ở một trang Phonics thì sửa cùng lúc ở mọi trang Phonics.
