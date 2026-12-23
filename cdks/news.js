/* =========================================================
   CDKS · TIN BÁO NHẬT (news.js): 3 tin ở ga 4. Có tin mới thì chỉ sửa tệp này.
   Mỗi tin: d = ngày đăng, s = báo, u = link, a và b = câu trước và sau chỗ bị che, o = 3 lựa chọn, ok = đáp án (đếm từ 0), full = chữ điền vào chỗ che,
   w = giải thích thêm, me = tin này nói gì với kỹ sư sắp sang Nhật.
   Đổi tin thì đổi cả nguồn trong CDKS_ACTS[4].src (content.js).
   ========================================================= */
var CDKS_NEWS = [
  { d: '16/10/2026', s: 'Kyodo, đăng trên Kumanichi', u: 'https://kumanichi.com/articles/2047152', pic: 'team',
    a: 'Tính đến cuối tháng 6/2026, có', b: 'người đang ở Nhật bằng visa 技人国, là loại visa mà Kỹ sư đang dùng.', o: ['khoảng 96.000', 'khoảng 236.000', 'khoảng 516.000'], ok: 2, full: '516.184',
    w: 'Chỉ trong nửa năm đã tăng 8,5%. Con số này tính cả người làm văn phòng và phiên dịch, vì họ dùng chung một loại visa với Kỹ sư.', me: 'Như vậy, công ty có nhiều người để lựa chọn. Đến ga 10, bạn sẽ thấy họ chọn người dựa vào những điều gì.' },
  { d: '26/11/2026', s: 'Nikkei', u: 'https://ngc.nikkei.com/hclab/article/DGXZQOCD205JB020112026000000/?n_cid=TPRN0002', pic: 'office',
    a: 'Báo Nikkei hỏi các công ty lớn vì sao họ tuyển người nước ngoài có trình độ cao. Lý do được nhiều công ty chọn nhất là', b: '', o: ['đang thiếu người', 'cần cho việc ở nước ngoài', 'muốn công ty đa dạng hơn'], ok: 1, full: 'cần cho việc ở nước ngoài',
    w: 'Có 63% công ty chọn lý do này, 52% chọn lý do đa dạng, và chỉ 25% chọn lý do thiếu người. Riêng trong ngành sản xuất, 52% công ty đã tuyển người nước ngoài trình độ cao.', me: 'Bạn hiểu Việt Nam, và sau này sẽ hiểu cả cách làm việc của Nhật. Đây là một điểm mạnh, nên bạn hãy chuẩn bị sẵn một câu để nói khi phỏng vấn.' },
  { d: '3/4/2026', s: 'Kyodo, đăng trên Akita Sakigake', u: 'https://www.sakigake.jp/news/article/20260403CO0174/', pic: 'jp',
    a: 'Từ ngày 15/4/2026, khi xin visa này,', b: 'phải chứng minh tiếng Nhật ở mức B2, ví dụ N2.', o: ['mọi kỹ sư', 'người làm việc chủ yếu bằng ngôn ngữ', 'người đổi công ty'], ok: 1, full: 'người làm việc chủ yếu bằng ngôn ngữ',
    w: 'Đó là những người như phiên dịch hay nhân viên tiếp khách. Kỹ sư làm công việc kỹ thuật là chính thì không nằm trong nhóm được nêu tên.', me: 'Hiện nay, bạn chưa bắt buộc phải có N2 mới xin được visa. Nhưng Cục Xuất nhập cảnh vẫn có thể yêu cầu thêm giấy tờ, và phần lớn công ty vẫn muốn bạn có từ N3 trở lên.' }
];
