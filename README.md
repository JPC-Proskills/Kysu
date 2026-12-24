# Career Design cho Kỹ sư

Khóa e-learning là phần tự học trước giờ lên lớp của Học phần 1, 2 và 3 trong chương trình Kỹ sư, Proskills. Bản chạy thử 0.19.0.

Chạy thử: https://jpc-proskills.github.io/Kysu/

## Đã có gì

- Chạy như ứng dụng trên điện thoại: thanh điều hướng ở đáy gộp với tiến độ bài, không phóng to, không kéo xuống để tải lại, cài được lên màn hình chính, mở được khi mất mạng (clip và âm đọc thì cần mạng hoặc giọng đọc của máy).
- Trang chính là bản đồ Nhật Bản có 19 ga, từ Okinawa đến Sapporo. Vào ga mới có cảnh tàu vào ga, rồi trang ga: banner, khởi động, các chặng, đúc kết.
- Khởi động (thăm ga) có ở cả 19 ga: địa điểm, văn hóa, chuyện kỹ thuật Nhật Bản, 1 câu đoán.
- Ga 1 đến 19 có đủ các chặng và đúc kết. Clip xem ngay trong bài, riêng clip NHK mở trên YouTube vì NHK không cho nhúng.
- Tab Kỹ thuật (`#/tg`): 23 thành tựu kỹ thuật từ năm 578 đến nay, lọc theo 8 ngành của học viên.
- Mỗi ga có bài đọc thêm (bấm mới mở). Ga 2, 3, 5, 7, 8, 10, 11, 16 và 19 có lời của lãnh đạo công ty Nhật hoặc người đi trước, kèm nguồn và ngày.
- Khóa có 91 màn, khoảng 235 phút. Mỗi ga 7 đến 18 phút, chưa tính 2 phút đúc kết. Góc kỹ năng có ở ga 1 đến 5, 7, 8, 11, 13. Thói quen để rèn có ở ga 1 đến 6, 8, 10, 11; ga 12 có một gợi ý không bắt buộc.
- Màn dài được chia thành từng phần ngắn, bấm Tiếp để sang phần sau, bấm "Phần trước" để quay lại.
- Đúc kết của mỗi ga có ô ghi chú (không bắt buộc) và phần Trước khi đến lớp (ga 1 đến 5, 7, 9, 11, 13). Ga không có thói quen mới thì có một câu hỏi thăm thói quen đang rèn.
- Sổ có Việc đang làm: nhiều nhất 3 việc một lúc, lấy từ mục tiêu, kế hoạch và đúc kết của từng ga.
- Bài làm lưu trên máy của người học (localStorage), không gửi đi đâu.

## Cấu trúc

| Tệp | Dùng để |
|---|---|
| `index.html` | Chuyển vào `cdks/` |
| `cdks/content.js` | Chữ chung và ga 1 đến 5, câu hỏi, clip, nguồn. Sửa lời ở đây |
| `cdks/news.js` | Ba tin báo ở ga 4 (`CDKS_NEWS`). Có tin mới thì thay ở đây, kèm nguồn và ngày |
| `cdks/kinds-p1.js` | Kiểu màn của Phần 1: đường đến ngày bay, tin báo, tiền còn lại mỗi tháng |
| `cdks/content-p2.js` | Chữ của Phần 2 (ga 6 đến 9), 8 điều để so ở ga 6, các mốc và điều kiện của kế hoạch 5 năm ở ga 8 |
| `cdks/kinds-p2.js` | Kiểu màn của Phần 2: so cặp, bìa tạp chí, bảng 5 năm, tính giờ học, kiểm tra mục tiêu |
| `cdks/content-p3.js` | Chữ của Phần 3 (ga 10 đến 13), nguồn khảo sát và lời các công ty, từ trong nghề và tình huống nghe theo 8 ngành |
| `cdks/kinds-p3.js` | Kiểu màn của Phần 3: đoán số liệu, đọc lời công ty, làm Giám đốc, nghe rồi làm, ghép bài giới thiệu, thu âm (tiếng không lưu, không gửi đi) |
| `cdks/content-p4.js` | Chữ của Phần 4 (ga 14 đến 17): năm hướng đi với người thật, thẻ khó khăn, số điện thoại cần gọi, nguồn |
| `cdks/content-p5.js` | Chữ của Phần 5 (ga 18 và 19): câu hỏi xem lại kế hoạch, cách chia 90 giây, câu tiếng Nhật cho trang kế hoạch, nguồn |
| `cdks/kinds-p4.js` | Kiểu màn của Phần 4: xếp lịch tuần, tuần bận, 3 vé, chia giờ chuẩn bị cho kế hoạch A, B, C, rút thẻ, ghép số điện thoại |
| `cdks/content-skill.js` | Chữ của Góc kỹ năng, thói quen và trang Trước khi đến lớp (ga 1 đến 5). Tệp này nối thêm màn vào cuối mỗi ga |
| `cdks/content-skill2.js`, `cdks/kinds-skill2.js` | Chữ và cách chơi của Góc kỹ năng, thói quen, trang Trước khi đến lớp ở ga 6 đến 13 |
| `cdks/kinds-skill.js` | Cách chơi của 5 góc, màn thói quen (nối Shin-routine khi chạy trên Oden Hub), trang Trước khi đến lớp và ảnh của trang |
| `cdks/kinds-p5.js` | Kiểu màn của Phần 5: xem lại từng điểm, sửa kế hoạch, kéo để so hai bản, chia giây, trang kế hoạch thành ảnh, tập nói có đồng hồ |
| `cdks/engine.js` | Bộ máy: các kiểu màn, chuyển màn, trang chính, Sổ của bạn |
| `cdks/shin.js` | Gà Shin, nét vẽ từ Career Design 01. Lớn dần theo số ga: trứng, gà con (1 ga), gà lớn (7 ga), đại bàng (14 ga); đổi mốc ở `at` |
| `cdks/letter.js` | Ga 1: cảnh gấp thư, cất vào phong thư, đóng dấu sáp |
| `cdks/pager.js` | Chia một màn dài thành các phần vừa màn hình điện thoại. Hai khối phải nằm cùng nhau thì thêm vào `KEEP`, muốn sang phần mới thì đặt lớp `pgb` |
| `cdks/puzzle.js` | Trò ghép 12 mảnh hình ở Khởi động. Ga nào có thì thêm số ga vào `CDKS_GA.puz` (content.js), đang thử ở ga 1 |
| `cdks/photos.js`, `cdks/img/` | 42 ảnh thật (39 ảnh ở Khởi động, 3 ảnh ở Góc kỹ năng của ga 5 và ga 7), kèm tên người chụp, giấy phép và trang gốc (Wikimedia Commons). Ảnh đã cắt và thu nhỏ, cả bộ khoảng 1,5 MB, mở ga nào mới tải ảnh ga đó |
| `cdks/art.js` | Hình vẽ SVG: biểu tượng, đồng hồ, phong bì |
| `cdks/pics.js` | Bộ hình nghề, giấy tờ, xưởng, cảnh, Giám đốc. Thêm hình mới ở đây |
| `cdks/stories.js` | 18 hình cho các bài Đọc thêm. Bài đọc gọi hình bằng `i`, lời mô tả ở `ia` |
| `cdks/trip.js` | Hành trình Nhật Bản: 19 ga, chuyện kỹ thuật, nguồn, hình, bản đồ, con dấu |
| `cdks/app.js` | Chạy như ứng dụng: chặn phóng to, bàn phím, cài đặt, âm thanh |
| `cdks/sw.js`, `cdks/manifest.webmanifest`, `cdks/icons/` | Cài lên màn hình chính, mở khi mất mạng. Ra bản mới thì đổi số bản trong `sw.js` |
| `cdks/store.js` | Lưu bài. Có `window.PS` thì dùng lõi Proskills Hub |
| `cdks/cdks.css` | Kiểu dáng |

Thư mục `cdks/` theo cùng quy ước với các module trong Proskills Hub (ES5, art → pics → trip → content → engine) để sau này ghép vào Hub.

## Chạy trên máy

```
python3 -m http.server 8000
```

Rồi mở http://localhost:8000. Không mở thẳng file `index.html`, vì YouTube có thể không cho xem clip.

## Khi sửa

- Đổi số phiên bản ở `CDKS_VER` (content.js) và `?v=` trong `cdks/index.html`, để điện thoại không giữ bản cũ.
- Một màn có hai phần nối tiếp thì đặt phần sau vào `sub` của bước. Làm xong phần trên, phần dưới mới hiện.
- Một người hoặc một clip chỉ dùng ở tối đa 2 ga.
- Lời trong khóa: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ. Người học đã tốt nghiệp đại học, có cả nam và nữ, có người từng đi làm.
- Lựa chọn phải gần nhau, hoặc được cái này thì mất cái kia. Câu về quy định và số liệu có đáp án kèm lý do.
- Ưu tiên hình và thao tác trên hình. Chữ dài thì để trong bài đọc thêm.
- Thao tác kéo luôn có cách bấm thay thế.
