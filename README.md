# Career Design cho Kỹ sư

Khóa e-learning là phần tự học trước giờ lên lớp của Học phần 1, 2 và 3 trong chương trình Kỹ sư, Proskills. Bản 0.37.0.

Chạy thử: https://jpc-proskills.github.io/Kysu/

## Đã có gì

- Chạy như ứng dụng trên điện thoại: thanh điều hướng ở đáy, thanh bước chia đoạn ở đầu mỗi màn như Career Design 01, không phóng to, không kéo xuống để tải lại, cài được lên màn hình chính, mở được khi mất mạng (clip và âm đọc thì cần mạng hoặc giọng đọc của máy).
- Trang chính: vé hành trình ở trên, kéo xuống là bản đồ Nhật Bản có 19 ga, từ Okinawa đến Sapporo, rồi đến các Phần thu gọn (mở Phần nào thì Phần đang mở tự thu lại). Vé được in ra, có âm thanh, khi học viên vừa nhập tên và mỗi khi qua thêm một ga.
- Học theo thứ tự: xong ga này mới mở ga sau. Vào ga mới có cảnh tàu vào ga, rồi trang ga chỉ có banner và Khởi động; xong Khởi động thì các chặng, Góc kỹ năng, Thói quen, Đúc kết hiện ra, xong chặng này mới mở chặng sau. Phần chưa mở chỉ có tên chung và ổ khóa.
- Lần đầu mở khóa có hướng dẫn 4 bước (`CDKS_TOUR` trong content.js, `tour` trong engine.js). Xem lại ở Sổ tay, mục Cài đặt.
- Chế độ demo: nhập tên có chữ “oden” thì mở hết ga và chặng, để Thầy Cô xem trước. Muốn thoát thì vào Sổ tay, mục Cài đặt, xóa bài làm rồi nhập tên khác.
- Khởi động (thăm ga) có ở cả 19 ga: địa điểm, văn hóa, chuyện kỹ thuật Nhật Bản, 1 câu đoán. Từ ga 2 có thêm một câu “Bạn còn nhớ không?” hỏi lại bài của ga trước.
- Học theo từng chặng ngắn, phần lớn 2 đến 5 phút: trang chính mở thẳng chặng tiếp theo, trang ga ghi số phút còn lại. Trang còn việc chưa làm thì nút Tiếp cuộn tới chỗ đó và nhắc, chưa chuyển trang (`hold` của từng kiểu màn). Đang học dở thì vào lại đúng trang đang xem.
- Ga 1 đến 19 có đủ các chặng và đúc kết. Clip xem ngay trong bài, riêng clip NHK mở trên YouTube vì NHK không cho nhúng.
- Tab Kỹ thuật (`#/tg`): 23 thành tựu kỹ thuật từ năm 578 đến nay, lọc theo 8 ngành của học viên.
- Ga 2, chặng 1: câu hỏi mở đầu không có đáp án sai, clip, rồi phỏng vấn cô Wakamiya (`itv` trong content.js). Lời cô dịch từ hai bài phỏng vấn thật, nguyên văn tiếng Nhật và nguồn nằm trong mục gập; hình cô là hình vẽ (`A.waka` trong art.js).
- Ga 3 có 3 trọng tâm: làm đúng chuyên ngành đã học (`pairs`), tiếng Nhật trong công việc (`jpw`), hiện trường (`site`); phỏng vấn thử (`talk`) hỏi đủ 3 điều này. Máy đang học dở bản cũ được chuyển số màn và số chặng bằng `cut22` trong engine.js.
- Đây là môn Kỹ năng, nên tiếng Việt luôn đứng trước, tiếng Nhật chỉ là chú thích nhỏ bên dưới hoặc trong ngoặc. Dùng `E.jpH` cho lời thoại, `E.oj(vi, ja)` cho câu để chọn, `E.jl(ja, yomi)` cho dòng chữ Nhật (bấm vào thì hiện cách đọc), `E.jaBox` cho câu gốc tiếng Nhật trong hộp Bài học. Ga 11 tập hỏi lại và nhắc lại để xác nhận, phần nghe tiếng Nhật không bắt buộc (`rp` là câu nhắc lại, trong `CDKS_EAR`; phần tử thứ 9 của mỗi từ trong `CDKS_JARGON` là câu dịch từng chữ). Ga 13 soạn bài bằng tiếng Việt trước, bản tiếng Nhật để tập đọc nằm ở trang sau.
- Lời trích của người Nhật và công ty nằm trong hộp Bài học, giống tờ giấy memo đính kim (`voiceH` trong engine.js). Câu nói của người khác trong “ ” tự in nghiêng ở mọi màn (`quote.js`).
- Khởi động ga 3 có phần phóng to cảm biến ảnh qua 5 mức (`zoom.js`, dữ liệu là trường `zoom` trong trip.js). Ga khác muốn có thì thêm trường này.
- Mỗi ga có bài đọc thêm (bấm mới mở). Bài về anh Bách ở ga 1 là dạng trò chuyện (`chat` trong content.js): học viên bấm câu hỏi, câu trả lời lấy nguyên văn từ bài gốc, câu dài thì tách thành nhiều tin nhắn. Ga 2, 3, 5, 7, 8, 10, 11, 16 và 19 có lời của lãnh đạo công ty Nhật hoặc người đi trước, kèm nguồn và ngày.
- Khóa có 82 chặng (100 màn), khoảng 280 phút, chưa tính 2 phút đúc kết mỗi ga. Góc kỹ năng có ở ga 1 đến 5, 7, 8, 11, 13, 14, 17, 18, 19. Thói quen để rèn có ở ga 1 đến 6, 8, 10, 11, 14, 17, 18, 19; ga 12 và 14 có thêm một gợi ý không bắt buộc.
- Màn dài được chia thành từng phần ngắn, bấm Tiếp để sang phần sau, nút lùi ở thanh đáy và nút back của điện thoại đều về đúng bước ngay trước đó, ở bước đầu tiên thì về trang ga. Nút "Trang ga" ở góc trên để ra ngoài ngay.
- Đúc kết của mỗi ga có ô ghi chú (không bắt buộc) và phần Trước khi đến lớp (ga 1 đến 5, 7, 9, 11, 13, 15, 17, 18, 19). Ga không có thói quen mới thì có một câu hỏi thăm thói quen đang rèn.
- Vé hành trình ở trang chính bấm vào thì lật mặt sau: các ga đã qua và câu slogan của học viên (không bắt buộc). Qua đủ 19 ga thì có trang vé hoàn thành (`#/ve`): vé ghi nhận, mục tiêu mang theo và báo cáo gửi thầy cô.
- Sổ tay theo kiểu của Career Design 01 và 02, có 4 mục: Tổng quan, Bài làm, Đọc thêm, Cài đặt. Trong Tổng quan có Việc đang làm: nhiều nhất 3 việc một lúc, lấy từ mục tiêu, kế hoạch và đúc kết của từng ga.
- Bài làm lưu trên máy của người học (localStorage). Khóa không tự gửi gì đi; học viên tự bấm Gửi báo cáo thì mới gửi, qua ứng dụng nhắn tin trên máy hoặc qua Oden Hub.

## Cấu trúc

| Tệp | Dùng để |
|---|---|
| `index.html` | Chuyển vào `cdks/` |
| `cdks/content.js` | Chữ chung và ga 1 đến 5, câu hỏi, clip, nguồn. Sửa lời ở đây |
| `cdks/news.js` | Ba tin báo ở ga 4 (`CDKS_NEWS`). Có tin mới thì thay ở đây, kèm nguồn và ngày |
| `cdks/zoom.js` | Phóng to một vật qua nhiều mức ở Khởi động |
| `cdks/quote.js` | In nghiêng lời người nói |
| `cdks/kinds-ga3.js` | Kiểu màn của ga 3: một ngày dùng tiếng Nhật, xem trên máy và ra hiện trường |
| `cdks/kinds-p1.js` | Kiểu màn của Phần 1: đường đến ngày bay, tin báo, tiền còn lại mỗi tháng |
| `cdks/content-p2.js` | Chữ của Phần 2 (ga 6 đến 9), ba vòng tròn (niềm vui, điểm mạnh, cơ hội phát triển thu nhập) ở ga 6, các mốc và điều kiện của kế hoạch 5 năm ở ga 8 |
| `cdks/kinds-p2.js` | Kiểu màn của Phần 2: so cặp, bìa tạp chí, bảng 5 năm, tính giờ học, kiểm tra mục tiêu |
| `cdks/content-p3.js` | Chữ của Phần 3 (ga 10 đến 13), nguồn khảo sát và lời các công ty, từ trong nghề và tình huống nghe theo 8 ngành |
| `cdks/kinds-p3.js` | Kiểu màn của Phần 3: đoán số liệu, đọc lời công ty, làm Giám đốc, nghe rồi làm, ghép bài giới thiệu, thu âm (tiếng không lưu, không gửi đi) |
| `cdks/content-p4.js` | Chữ của Phần 4 (ga 14 đến 17): năm hướng đi với người thật, thẻ khó khăn, số điện thoại cần gọi, nguồn |
| `cdks/content-p5.js` | Chữ của Phần 5 (ga 18 và 19): câu hỏi xem lại kế hoạch, cách chia 90 giây, câu tiếng Nhật cho trang kế hoạch, nguồn |
| `cdks/kinds-p4.js` | Kiểu màn của Phần 4: xếp lịch tuần, tuần bận, 3 vé, chia giờ chuẩn bị cho kế hoạch A, B, C, rút thẻ, ghép số điện thoại |
| `cdks/content-skill.js` | Chữ của Góc kỹ năng, thói quen và trang Trước khi đến lớp (ga 1 đến 5). Tệp này nối thêm màn vào cuối mỗi ga |
| `cdks/content-skill2.js`, `cdks/kinds-skill2.js` | Chữ và cách chơi của Góc kỹ năng, thói quen, trang Trước khi đến lớp ở ga 6 đến 13 |
| `cdks/recall.js` | 18 câu “Bạn còn nhớ không?” ở đầu Khởi động, từ ga 2 đến ga 19 |
| `cdks/content-skill3.js`, `cdks/kinds-skill3.js` | Như trên, cho ga 14 đến 19 (Học phần 3) |
| `cdks/setting.js` | Cài đặt trong Sổ tay, cùng khuôn với CD01, CD02: thông tin học viên, cỡ chữ, sao lưu, học khi mất mạng. Chạy trong Oden Hub thì dùng `PS.settingsHTML` của Hub |
| `cdks/finish.js` | Mặt sau vé, câu slogan, vé hoàn thành, báo cáo gửi thầy cô. Trên Oden Hub thì gửi qua `PS.evidence` và `PS.sendReport` |
| `cdks/kinds-skill.js` | Cách chơi của 5 góc, màn thói quen (nối Shin-routine khi chạy trên Oden Hub), trang Trước khi đến lớp và ảnh của trang |
| `cdks/kinds-p5.js` | Kiểu màn của Phần 5: xem lại từng điểm, sửa kế hoạch, kéo để so hai bản, chia giây, trang kế hoạch thành ảnh, tập nói có đồng hồ |
| `cdks/engine.js` | Bộ máy: các kiểu màn, chuyển màn, trang chính, Sổ tay |
| `cdks/shin.js` | Gà Shin, nét vẽ từ Career Design 01. Lớn dần theo số ga: trứng, gà con (1 ga), gà lớn (7 ga), đại bàng (14 ga); đổi mốc ở `at` |
| `cdks/letter.js` | Ga 1: cảnh gấp thư, cất vào phong thư, đóng dấu sáp |
| `cdks/pager.js` | Chia một màn dài thành các phần vừa màn hình điện thoại. Hai khối phải nằm cùng nhau thì thêm vào `KEEP`, muốn sang phần mới thì đặt lớp `pgb`, muốn đi liền khối trước thì đặt `pgj`. Chỗ ngắt được chọn ở hàm `split` |
| `cdks/puzzle.js` | Trò ghép 12 mảnh hình ở Khởi động. Ga nào có thì thêm số ga vào `CDKS_GA.puz` (content.js), đang thử ở ga 1 |
| `cdks/photos.js`, `cdks/img/` | 55 ảnh thật (43 ảnh ở Khởi động, 12 ảnh trong các chặng và Góc kỹ năng), kèm tên người chụp, giấy phép và trang gốc (Wikimedia Commons). Ảnh đã cắt và thu nhỏ, cả bộ khoảng 1,8 MB, mở ga nào thì tải trước ảnh của ga đó và ga kế tiếp; lỗi mạng thì tự tải lại; mục `r` để thay hình vẽ ở bài Đọc thêm bằng ảnh người thật; ảnh nằm ở kho riêng trên máy nên ra bản mới không phải tải lại |
| `cdks/art.js` | Hình vẽ SVG: biểu tượng, đồng hồ, phong bì |
| `cdks/pics.js` | Bộ hình nghề, giấy tờ, xưởng, cảnh, Giám đốc. Thêm hình mới ở đây |
| `cdks/stories.js` | 18 hình cho các bài Đọc thêm. Bài đọc gọi hình bằng `i`, lời mô tả ở `ia` |
| `cdks/move.js` | Hình kỹ thuật có chuyển động ở Khởi động: hình `V`, lời giải thích `C`. Tên có số 2 ở cuối (acrylic2, tunnel2) là hình chỉ hiện sau khi học viên trả lời câu đoán |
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

- Đổi số phiên bản ở `CDKS_VER`, ngày giờ ở `CDKS_AT` (content.js) và `?v=` trong `cdks/index.html`, để điện thoại không giữ bản cũ.
- Một màn có hai phần nối tiếp thì đặt phần sau vào `sub` của bước. Làm xong phần trên, phần dưới mới hiện.
- Một người hoặc một clip chỉ dùng ở tối đa 2 ga.
- Lời trong khóa: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ. Người học đã tốt nghiệp đại học, có cả nam và nữ, có người từng đi làm.
- Lựa chọn phải gần nhau, hoặc được cái này thì mất cái kia. Câu về quy định và số liệu có đáp án kèm lý do.
- Ưu tiên hình và thao tác trên hình. Chữ dài thì để trong bài đọc thêm.
- Thao tác kéo luôn có cách bấm thay thế.
