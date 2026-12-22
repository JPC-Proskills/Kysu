# Career Design cho Kỹ sư

Khóa e-learning thuộc Học phần 2 của chương trình Kỹ sư, Proskills. Bản chạy thử 0.5.0.

Chạy thử: https://jpc-proskills.github.io/Kysu/

## Đã có gì

- Hoạt động 1 đến 5 chạy đầy đủ, clip xem ngay trong bài. Riêng clip NHK mở trên YouTube, vì NHK không cho nhúng.
- Hoạt động 6 đến 19 mới có tên và mô tả, hiện chữ "Đang làm".
- Trang chính là bản đồ Nhật Bản có 19 ga, từ Okinawa đến Sapporo. Mỗi hoạt động là một ga ở một địa điểm nổi tiếng, có chuyện kỹ thuật Nhật Bản của vùng đó, 1 điểm văn hóa, 1 câu đoán, 1 con dấu. Xem được cả 19 ga.
- Dòng thời gian `#/tg`: 23 thành tựu kỹ thuật từ năm 578 đến nay, lọc theo 8 ngành của học viên.
- Mỗi hoạt động có bài đọc thêm (bấm mới mở). Hoạt động 2 đến 5 có lời của lãnh đạo công ty Nhật, kèm nguồn và ngày.
- Bài làm lưu trên máy của người học (localStorage), không gửi đi đâu.

## Cấu trúc

| Tệp | Dùng để |
|---|---|
| `index.html` | Chuyển vào `cdks/` |
| `cdks/content.js` | Toàn bộ chữ, câu hỏi, clip, nguồn. Sửa lời ở đây |
| `cdks/engine.js` | Bộ máy: các kiểu màn, chuyển màn, trang chính, Sổ của bạn |
| `cdks/art.js` | Hình vẽ SVG: Shin, đồng hồ, phong bì |
| `cdks/pics.js` | Bộ hình nghề, giấy tờ, xưởng, cảnh, Giám đốc. Thêm hình mới ở đây |
| `cdks/trip.js` | Hành trình Nhật Bản: 19 ga, chuyện kỹ thuật, nguồn, hình, bản đồ, con dấu |
| `cdks/store.js` | Lưu bài. Có `window.PS` thì dùng lõi Proskills Hub |
| `cdks/cdks.css` | Kiểu dáng |
| `core/shin.js` | Gà Shin, chép nguyên từ Proskills Hub |

Thư mục `cdks/` theo cùng quy ước với các module trong Proskills Hub (ES5, art → pics → trip → content → engine) để sau này ghép vào Hub.

## Chạy trên máy

```
python3 -m http.server 8000
```

Rồi mở http://localhost:8000. Không mở thẳng file `index.html`, vì YouTube có thể không cho xem clip.

## Khi sửa

- Đổi số phiên bản ở `CDKS_VER` (content.js) và `?v=` trong `cdks/index.html`, để điện thoại không giữ bản cũ.
- Lời trong khóa: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ. Người học đã tốt nghiệp đại học, có cả nam và nữ, có người từng đi làm.
- Lựa chọn phải gần nhau, hoặc được cái này thì mất cái kia. Câu về quy định và số liệu có đáp án kèm lý do.
- Ưu tiên hình và thao tác trên hình. Chữ dài thì để trong bài đọc thêm.
- Thao tác kéo luôn có cách bấm thay thế.
