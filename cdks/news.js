/* =========================================================
   CDKS · TIN BÁO NHẬT (news.js): 3 tin ở ga 4. Có tin mới thì chỉ sửa tệp này.
   Mỗi tin: d = ngày đăng, s = báo, u = link, a và b = câu trước và sau chỗ bị che, o = 3 lựa chọn, ok = đáp án (đếm từ 0), full = chữ điền vào chỗ che,
   w = giải thích thêm, me = tin này nói gì với kỹ sư sắp sang Nhật.
   Đổi tin thì đổi cả nguồn trong CDKS_ACTS[4].src (content.js).
   ========================================================= */
var CDKS_NEWS = [
  { d: '16/10/2026', s: 'Kyodo, đăng trên Kumanichi', u: 'https://kumanichi.com/articles/2047152', pic: 'team',
    a: 'Cuối tháng 6/2026, có', b: 'người ở Nhật bằng visa 技人国, loại visa Kỹ sư đang dùng.', o: ['khoảng 96.000', 'khoảng 236.000', 'khoảng 516.000'], ok: 2, full: '516.184',
    w: 'Tăng 8,5% chỉ trong nửa năm. Con số này gồm cả người làm văn phòng và phiên dịch, vì chung một loại visa.', me: 'Công ty có nhiều người để chọn. Ga 10 cho bạn thấy họ chọn dựa vào điều gì.' },
  { d: '26/11/2026', s: 'Nikkei', u: 'https://ngc.nikkei.com/hclab/article/DGXZQOCD205JB020112026000000/?n_cid=TPRN0002', pic: 'office',
    a: 'Nikkei hỏi các công ty lớn vì sao tuyển người nước ngoài trình độ cao. Lý do nhiều công ty chọn nhất là', b: '', o: ['đang thiếu người', 'cần cho việc ở nước ngoài', 'muốn công ty đa dạng hơn'], ok: 1, full: 'cần cho việc ở nước ngoài',
    w: '63% chọn lý do này, 52% chọn đa dạng, chỉ 25% chọn thiếu người. Trong ngành sản xuất, 52% công ty đã tuyển.', me: 'Bạn hiểu Việt Nam và sẽ hiểu cách làm của Nhật. Bạn chuẩn bị sẵn một câu về điều này để nói khi phỏng vấn.' },
  { d: '3/4/2026', s: 'Kyodo, đăng trên Akita Sakigake', u: 'https://www.sakigake.jp/news/article/20260403CO0174/', pic: 'jp',
    a: 'Từ 15/4/2026, khi xin visa này,', b: 'phải chứng minh tiếng Nhật ở mức B2, ví dụ N2.', o: ['mọi kỹ sư', 'người làm việc chủ yếu bằng ngôn ngữ', 'người đổi công ty'], ok: 1, full: 'người làm việc chủ yếu bằng ngôn ngữ',
    w: 'Ví dụ: phiên dịch, tiếp khách. Kỹ sư làm kỹ thuật là chính không nằm trong nhóm được nêu tên.', me: 'Bạn chưa bắt buộc có N2 để xin visa. Nhưng Cục Xuất nhập cảnh vẫn có thể yêu cầu thêm giấy tờ, và phần lớn công ty vẫn muốn từ N3 trở lên.' }
];
