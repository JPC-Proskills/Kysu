# Career Design cho Kỹ sư

Khóa e-learning thuộc Học phần 2 của chương trình Kỹ sư, Proskills. Bản chạy thử 0.1.1.

Chạy thử: https://jpc-proskills.github.io/Kysu/

## Đã có gì

- Hoạt động 1 đến 5 chạy đầy đủ, clip xem ngay trong bài. Riêng clip NHK mở trên YouTube, vì NHK không cho nhúng.
- Hoạt động 6 đến 19 mới có tên và mô tả, hiện chữ "Đang làm".
- Bài làm lưu trên máy của người học (localStorage), không gửi đi đâu.

## Cấu trúc

| Tệp | Dùng để |
|---|---|
| `index.html` | Chuyển vào `cdks/` |
| `cdks/content.js` | Toàn bộ chữ, câu hỏi, clip, nguồn. Sửa lời ở đây |
| `cdks/engine.js` | Bộ máy: các kiểu màn, chuyển màn, trang chính, Sổ của bạn |
| `cdks/art.js` | Hình vẽ SVG |
| `cdks/store.js` | Lưu bài. Có `window.PS` thì dùng lõi Proskills Hub |
| `cdks/cdks.css` | Kiểu dáng |
| `core/shin.js` | Gà Shin, chép nguyên từ Proskills Hub |

Thư mục `cdks/` theo cùng quy ước với các module trong Proskills Hub (ES5, art → content → engine) để sau này ghép vào Hub.

## Chạy trên máy

```
python3 -m http.server 8000
```

Rồi mở http://localhost:8000. Không mở thẳng file `index.html`, vì YouTube có thể không cho xem clip.

## Khi sửa

- Đổi số phiên bản ở `CDKS_VER` (content.js) và `?v=` trong `cdks/index.html`, để điện thoại không giữ bản cũ.
- Lời trong khóa: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ.
- Thao tác kéo luôn có cách bấm thay thế.
