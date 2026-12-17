# Thiệp mời Noel Master Chef

Trang thiệp mời tĩnh (HTML, CSS, JavaScript thuần), không cần máy chủ.

## Cấu trúc
- `index.html`: nội dung trang
- `css/style.css`: giao diện
- `js/app.js`: hộp quà, đếm ngược, xác nhận tham dự, bóc số bí mật
- `js/roster.js`: danh sách người và số bí mật đã mã hóa (do script tạo ra)
- `assets/team.jpg`: ảnh cả team
- `tools/generate_roster.py`: tạo lại `js/roster.js` khi thêm/bớt người

## Chạy thử
Mở `index.html` bằng Live Server trong VS Code.

## Thay đổi thường gặp
- Giờ và ngày: sửa `TARGET` trong `js/app.js` và các dòng chữ trong `index.html`
- Địa điểm, quà tặng: sửa trong `index.html`
- Thêm người: sửa `PEOPLE` trong `tools/generate_roster.py`, chạy `python tools/generate_roster.py`
  (số của mọi người sẽ được bốc lại)
