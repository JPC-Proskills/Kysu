/* =========================================================
   CDKS · NỘI DUNG (content.js)
   Mọi chữ học viên đọc nằm ở đây, riêng ga 6 đến 9 nằm ở content-p2.js, ga 10 đến 13 ở content-p3.js, ga 14 đến 17 ở content-p4.js, ga 18 và 19 ở content-p5.js. Muốn sửa lời thì sửa năm file này.
   Người học: đã tốt nghiệp đại học, có bạn đi làm 1–4 năm, có bạn từng dẫn nhóm; cả nam và nữ.
   Cách viết: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ. Không dùng từ chỉ hướng đến nam.
   Độ khó tăng dần. Lựa chọn phải gần nhau, hoặc được cái này thì mất cái kia.
   Câu về bạn thì không có đúng sai; câu về quy định, số liệu thì có đáp án và lý do.
   [Tên] = tên học viên. need = câu nhắc khi bấm Tiếp mà chưa làm xong.
   Clip: yt = mã clip YouTube, start/end = giây bắt đầu và kết thúc.
   pic = tên hình trong pics.js. Ưu tiên hình và thao tác, chữ chỉ giữ phần cần thiết.
   reads = bài đọc thêm, bấm mới mở. voice = lời thật của lãnh đạo công ty Nhật, luôn ghi nguồn và ngày.
   ext = lời dặn khi chủ clip không cho nhúng: màn sẽ hiện nút mở YouTube thay cho khung clip.
   ========================================================= */
var CDKS_VER = '0.13.0';

var CDKS_PARTS = [
  { t: 'Mở đầu', acts: [1] },
  { t: 'Phần 1. Hiểu nghề kỹ sư ở Nhật', acts: [2, 3, 4, 5] },
  { t: 'Phần 2. Mục tiêu của bạn', acts: [6, 7, 8, 9] },
  { t: 'Phần 3. Công ty và tiếng Nhật', acts: [10, 11, 12, 13] },
  { t: 'Phần 4. Sống và làm việc ở Nhật', acts: [14, 15, 16, 17] },
  { t: 'Tổng kết', acts: [18, 19] }
];

var CDKS_HOME = {
  lab: 'Dành cho kỹ sư chuẩn bị sang Nhật',
  title: 'Career Design cho Kỹ sư',
  hi: 'Chào [Tên]! Khóa này giúp bạn trả lời 3 câu:',
  qs: ['Kỹ sư ở Nhật làm những việc gì?', 'Bây giờ mình cần làm gì?', 'Năm năm tới mình muốn đi đến đâu?'],
  askName: 'Chào bạn, mình là Shin. Bạn tên gì?',
  soon: 'Đang làm'
};

var CDKS_SUBS = {
  vi: 'Clip nói tiếng Anh hoặc tiếng Nhật. Để xem phụ đề tiếng Việt: bấm nút bánh răng trên clip, chọn Phụ đề, chọn Dịch tự động, rồi chọn Tiếng Việt.'
};

var CDKS_FIELDS = [
  { v: 'xd', pic: 'crane', t: 'Xây dựng, kiến trúc, điện nặng', a: 'Đọc bản vẽ, lập tiến độ, học an toàn ở công trường', b: 'Phụ trách công trình nhỏ', la: '20–30 man/tháng', lb: '4,5–5,5 triệu yên/năm' },
  { v: 'cd', pic: 'bridge', t: 'Cầu đường, hạ tầng', a: 'Đo đạc, làm hồ sơ chất lượng, theo dõi tiến độ', b: 'Phụ trách một hạng mục hoặc gói thầu nhỏ' },
  { v: 'ck', pic: 'gear', t: 'Cơ khí', a: 'Đọc bản vẽ, hỗ trợ làm bản vẽ gia công, kiểm tra chất lượng', b: 'Thiết kế bằng CAD/CAM' },
  { v: 'dt', pic: 'chip', t: 'Điện, điện tử, điện nhẹ', a: 'Đọc sơ đồ mạch, kiểm tra và phân tích linh kiện', b: 'Thiết kế mạch cơ bản' },
  { v: 'nh', pic: 'aircon', t: 'Kỹ thuật nhiệt', a: 'Tính tải, chọn máy, theo dõi lắp đặt, chạy thử', b: 'Tự phụ trách phần điều hòa, lạnh của một công trình' },
  { v: 'mt', pic: 'water', t: 'Môi trường', a: 'Vận hành trạm xử lý, lấy mẫu, ghi nhật ký', b: 'Làm kỹ sư chính, thi chứng chỉ quản lý ô nhiễm' },
  { v: 'rd', pic: 'flask', t: 'Nghiên cứu, phát triển', a: 'Chạy thử nghiệm, dùng thiết bị phân tích', b: 'Có đề tài riêng' },
  { v: 'it', pic: 'code', t: 'IT', a: 'Phát triển và bảo trì hệ thống', b: 'Phân tích yêu cầu công việc, đề xuất giải pháp' }
];

/* ga 5: một ngày làm việc, ba nơi. by: ngành nào vào nơi nào. Mỗi mốc giờ: t = tình huống, o = 3 cách, e = chỉ số đổi (t tay nghề, n tiếng Nhật, s sức khỏe, c tin cậy), r = kết quả */
var CDKS_DAY21 = { h: 21, bg: 'night', sc: [['phone', 118, 14, 1.75], ['heart', 34, 46, 1.1], ['docpen', 232, 48, 1.1]], t: 'Gia đình gọi. Hôm nay bạn mệt và hơi nản.', o: [
        { t: 'Kể thật là hôm nay mệt', e: { s: 1 }, r: 'Bạn nhẹ người hơn. Gia đình có thể lo, nên bạn kể thêm một điều đã làm được nhé.' },
        { t: 'Nói mọi chuyện đều ổn', e: { s: -1, c: 0 }, r: 'Gia đình yên tâm. Nhưng nếu lần nào cũng vậy, lúc khó thật sẽ không ai biết.' },
        { t: 'Hẹn mai gọi, ghi 3 dòng về việc hôm nay', e: { t: 1, s: 1 }, r: 'Ngày mai bạn có việc để hỏi leader. Đổi lại, gia đình phải chờ thêm một hôm.' } ] };
var CDKS_DAY = {
  by: { xd: 'ct', cd: 'ct', nh: 'ct', ck: 'xg', dt: 'xg', mt: 'xg', rd: 'xg', it: 'vp' },
  ct: { t: 'Công trường', pic: 'crane', slots: [
    { h: 8, bg: 'day', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['crane', 226, 30, 1.5]], t: 'Họp sáng. Chỉ huy nói nhanh 4 điểm an toàn hôm nay. Bạn nghe rõ 2 điểm.', o: [
      { t: 'Hỏi lại ngay trước cả đội', e: { n: 1, t: 1, s: -1 }, r: 'Bạn nắm đủ 4 điểm, vài người khác cũng được nghe lại. Nhưng cả đội vào việc muộn hơn.' },
      { t: 'Họp xong, đọc lại 4 điểm cho chỉ huy sửa', e: { n: 1, c: 1, s: -1 }, r: 'Chỉ huy biết bạn hiểu đến đâu. Nhưng lúc đó còn ba người khác đang chờ chỉ huy.' },
      { t: 'Xem hình trên bảng an toàn rồi tự hiểu', e: { t: 1, c: -1 }, r: 'Bảng có hình nên bạn hiểu nhanh. Nhưng điểm vừa đổi sáng nay thì chưa có trên bảng.' } ] },
    { h: 10, bg: 'day', sc: [['blueprint', 92, 12, 1.9], ['caliper', 10, 60, 1.1], ['phone', 246, 56, 1]], t: 'Bạn chụp ảnh cốt thép trước khi đổ bê tông. Có một chỗ đo được không giống bản vẽ.', o: [
      { t: 'Chụp đủ, ghi số đo vào ảnh, chưa nói gì', e: { t: 1, c: -1 }, r: 'Hồ sơ của bạn đúng và đủ. Nhưng đổ bê tông xong thì không sửa được nữa.' },
      { t: 'Gọi chỉ huy đến xem', e: { c: 1, n: 1, s: -1 }, r: 'Chỉ huy quyết định có phải sửa không. Nhưng đội thép phải dừng, và họ không vui.' },
      { t: 'Nhờ đội thép chỉnh lại luôn', e: { t: 1, n: 1, c: -1 }, r: 'Chỗ đó được chỉnh nhanh. Nhưng bạn giao việc cho đội khác mà chưa hỏi chỉ huy.' } ] },
    { h: 12, bg: 'food', sc: [['bento', 104, 24, 1.75], ['water', 16, 34, 1], ['calendar', 246, 46, .95]], t: 'Nghỉ trưa một tiếng, ngoài trời 33 độ. 13 giờ họp với các đội thi công.', o: [
      { t: 'Ăn cùng đội thi công', e: { n: 1, c: 1, s: -1 }, r: 'Bạn quen người trước khi họp. Nhưng nghe tiếng Nhật suốt giờ nghỉ cũng mệt.' },
      { t: 'Vào phòng mát ngủ 20 phút', e: { s: 2 }, r: 'Bạn tỉnh táo và đỡ mệt vì nắng. Đổi lại, bạn vào họp mà chưa chuẩn bị gì.' },
      { t: 'Xem trước bản vẽ phần buổi chiều', e: { n: 1, t: 1, s: -2 }, r: 'Bạn theo được cuộc họp. Nhưng chiều nắng mà không nghỉ thì rất dễ mệt.' } ] },
    { h: 15, bg: 'dusk', sc: [['digger', 88, 26, 1.8], ['water', 16, 14, 1], ['phone', 246, 54, 1]], t: 'Trời sắp mưa, còn một phần ba chưa đổ bê tông. Chỉ huy đang nghe điện thoại.', o: [
      { t: 'Bảo đội làm nhanh hơn cho kịp', e: { t: 1, c: -1 }, r: 'Có thể xong trước cơn mưa. Nhưng làm vội dễ có lỗi, và bạn chưa có quyền quyết định.' },
      { t: 'Cho dừng, chờ chỉ huy nghe xong', e: { c: 1, t: -1 }, r: 'Không ai làm sai. Nhưng xe bê tông phải đứng chờ, và bạn chưa đưa ra nhận định nào.' },
      { t: 'Xem dự báo, tính phần còn lại, đưa 2 cách', e: { t: 1, c: 1, s: -1 }, r: 'Chỉ huy quyết định được ngay. Nhưng nếu mưa đến sớm, mấy phút bạn chuẩn bị là quá lâu.' } ] },
    { h: 17, bg: 'dusk', sc: [['docpen', 96, 22, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Hết giờ. Còn nhật ký và 60 tấm ảnh phải sắp xếp. 18 giờ 30 bạn có lớp tiếng Nhật.', o: [
      { t: 'Về nghỉ, sáng mai làm', e: { s: 2, c: -1 }, r: 'Bạn giữ được sức cho cả tuần. Nhưng sáng mai chỉ huy hỏi ảnh thì bạn chưa có.' },
      { t: 'Ở lại làm xong cùng chỉ huy', e: { t: 2, c: 1, s: -2, n: -1 }, r: 'Chỉ huy chỉ cho bạn cách viết nhật ký. Nhưng bạn lỡ buổi học. Nhớ hỏi rõ công ty về giờ làm thêm.' },
      { t: 'Viết nhật ký 20 phút rồi đi học', e: { n: 1, c: 1, s: -2 }, r: 'Được cả hai, mỗi thứ một nửa. Bạn sẽ rất mệt, và không thể làm vậy mỗi ngày.' } ] },
    CDKS_DAY21
  ] },
  xg: { t: 'Xưởng, nhà máy', pic: 'factory', slots: [{ h: 8, bg: 'shop', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['gear', 236, 66, 1]], t: 'Leader giao 4 việc. Bạn nghe rõ 2, nghe lõm bõm 1, và bỏ lỡ 1.', o: [
        { t: 'Hỏi lại ngay trong lúc họp', e: { n: 1, t: 1, s: -1 }, r: 'Bạn nắm đủ 4 việc ngay. Nhưng cả nhóm phải dừng để chờ bạn.' },
        { t: 'Sau họp, nhắc lại 4 việc cho leader sửa', e: { n: 1, c: 1, s: -1 }, r: 'Leader biết bạn hiểu đến đâu. Nhưng bạn giữ leader lại đúng lúc đang vội nhất.' },
        { t: 'Làm 2 việc chắc chắn trước, hỏi sau', e: { t: 1, c: -1 }, r: 'Bạn bắt đầu nhanh. Nhưng nếu việc thứ tư là việc gấp, bạn sẽ biết quá muộn.' } ] },
      { h: 10, bg: 'shop', sc: [['caliper', 88, 12, 2.1], ['jig', 8, 66, 1], ['docok', 252, 62, 1]], t: 'Bạn đo 50 chi tiết, và biết một cách nhanh hơn quy trình.', o: [
        { t: 'Đo đúng quy trình, chưa nói gì', e: { c: 1 }, r: 'An toàn. Nhưng công ty không biết bạn có cách tốt hơn, và bạn dễ quên luôn.' },
        { t: 'Đo đúng, giờ nghỉ viết đề xuất', e: { t: 1, c: 1, s: -2 }, r: 'Vẫn đúng quy trình và có cái để trao đổi. Đổi lại bạn mất giờ nghỉ.' },
        { t: 'Đo thử 10 cái bằng cả hai cách, đưa số liệu', e: { t: 2, c: -1 }, r: 'Có số liệu thì dễ thuyết phục. Nhưng bạn đã làm khác quy trình khi chưa xin phép.' } ] },
      { h: 12, bg: 'food', sc: [['bento', 104, 24, 1.75], ['moon', 16, 14, .8], ['calendar', 246, 46, .95]], t: 'Nghỉ 45 phút. Tối qua bạn ngủ 5 tiếng. 13 giờ họp với phòng thiết kế.', o: [
        { t: 'Ăn cùng phòng thiết kế', e: { n: 1, c: 1, s: -1 }, r: 'Bạn quen người trước khi họp. Nhưng nghe tiếng Nhật suốt giờ nghỉ cũng mệt.' },
        { t: 'Ăn nhanh rồi ngủ 20 phút', e: { s: 2 }, r: 'Bạn tỉnh táo khi họp. Đổi lại, bạn vào họp mà chưa chuẩn bị gì.' },
        { t: 'Tra trước 8 từ trong tài liệu họp', e: { n: 1, t: 1, s: -2 }, r: 'Bạn theo được cuộc họp. Buổi chiều sẽ rất buồn ngủ.' } ] },
      { h: 15, bg: 'shop', sc: [['micro', 96, 8, 1.9], ['stop', 22, 60, .9], ['phone', 244, 54, 1]], t: 'Chi tiết lệch 0,02 mm, đúng bằng giới hạn. Leader bận họp thêm 30 phút.', o: [
        { t: 'Cho qua, ghi lại số đo', e: { t: 1, c: -1 }, r: 'Đúng theo bản vẽ. Nhưng số đo sát giới hạn có thể là dấu hiệu máy đang lệch dần.' },
        { t: 'Dừng máy, chờ leader ra', e: { c: 1, t: -1 }, r: 'Không ra thêm hàng lỗi. Nhưng dây chuyền đứng 30 phút, và bạn chưa đưa ra được nhận định nào.' },
        { t: 'Chạy tiếp, 5 cái đo 1, nhắn leader', e: { t: 1, c: 1, s: -1 }, r: 'Kịp tiến độ và có số liệu. Nhưng nếu máy lệch nhanh, bạn phải chịu trách nhiệm về vài cái lỗi.' } ] },
      { h: 17, bg: 'dusk', sc: [['jig', 96, 24, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Hết giờ. Nhóm gá đồ thiếu một người. 18 giờ 30 bạn có lớp tiếng Nhật.', o: [
        { t: 'Về nghỉ', e: { s: 2, c: -1 }, r: 'Bạn giữ được sức cho cả tuần. Bạn bỏ qua cả buổi học lẫn cơ hội học việc.' },
        { t: 'Ở lại phụ gá đồ', e: { t: 2, c: 1, s: -2, n: -1 }, r: 'Bạn học được việc mà giờ chính không ai dạy. Nhưng bạn lỡ buổi học. Nhớ hỏi rõ công ty về giờ làm thêm.' },
        { t: 'Phụ 20 phút rồi xin đi học', e: { n: 1, c: 1, s: -2 }, r: 'Được cả hai, mỗi thứ một nửa. Bạn sẽ rất mệt, và không thể làm vậy mỗi ngày.' } ] },
    CDKS_DAY21
  ] },
  vp: { t: 'Văn phòng kỹ thuật', pic: 'laptop', slots: [
    { h: 9, bg: 'day', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['laptop', 240, 62, 1]], t: 'Họp ngắn đầu ngày. Trưởng nhóm đổi thứ tự 3 việc của bạn. Bạn không chắc việc nào làm trước.', o: [
      { t: 'Hỏi lại ngay trong lúc họp', e: { n: 1, t: 1, s: -1 }, r: 'Bạn biết ngay thứ tự đúng. Nhưng cả nhóm phải dừng để chờ bạn.' },
      { t: 'Họp xong, nhắn lại thứ tự bạn hiểu', e: { n: 1, c: 1, s: -1 }, r: 'Có chữ để đối chiếu. Nhưng nhóm chat nhiều tin, 30 phút sau mới có người trả lời.' },
      { t: 'Làm việc chắc chắn nhất trước, hỏi sau', e: { t: 1, c: -1 }, r: 'Bạn bắt đầu nhanh. Nhưng nếu việc gấp là việc khác, bạn sẽ biết quá muộn.' } ] },
    { h: 10, bg: 'day', sc: [['pc', 96, 14, 1.9], ['magnify', 14, 60, 1.1], ['docok', 250, 60, 1]], t: 'Bạn kiểm tra phần việc của một đồng nghiệp vào trước 5 năm, và thấy một chỗ có vẻ sai.', o: [
      { t: 'Gửi một câu hỏi, không nói là sai', e: { n: 1, c: 1, t: -1 }, r: 'Người đó dễ trả lời. Nhưng câu hỏi quá nhẹ thì có khi họ trả lời cho xong.' },
      { t: 'Tự thử lại, rồi báo kèm kết quả', e: { t: 2, s: -1 }, r: 'Có kết quả thì dễ nói chuyện. Nhưng bạn mất gần cả buổi sáng cho một chỗ.' },
      { t: 'Ghi vào sổ, chờ thêm vài lần nữa', e: { s: 1, c: -1 }, r: 'Bạn tránh được một lần nói nhầm. Nhưng nếu đúng là sai, lỗi sẽ đi tiếp đến khách hàng.' } ] },
    { h: 12, bg: 'food', sc: [['bento', 104, 24, 1.75], ['phone', 16, 34, 1], ['calendar', 246, 46, .95]], t: 'Nghỉ một tiếng. Mọi người ăn tại bàn, ít ai nói chuyện. 13 giờ họp với khách hàng.', o: [
      { t: 'Rủ một người trong phòng đi ăn', e: { n: 1, c: 1, s: -1 }, r: 'Bạn có người để hỏi khi cần. Nhưng cả giờ nghỉ bạn phải tìm chuyện để nói.' },
      { t: 'Ra ngoài đi bộ, không nhìn màn hình', e: { s: 2 }, r: 'Bạn tỉnh táo hơn cho buổi chiều. Đổi lại, bạn vào họp mà chưa chuẩn bị gì.' },
      { t: 'Đọc trước tài liệu, tra 8 từ', e: { n: 1, t: 1, s: -2 }, r: 'Bạn theo được cuộc họp. Buổi chiều mắt và đầu đều mỏi.' } ] },
    { h: 15, bg: 'day', sc: [['doc', 100, 12, 1.8], ['talk', 14, 56, 1.1], ['office', 236, 40, 1.2]], t: 'Khách hàng nói phần này không giống điều họ muốn. Tài liệu có một câu hiểu được hai cách.', o: [
      { t: 'Nhận sửa ngay theo ý khách hàng', e: { c: 1, t: -1 }, r: 'Khách hàng hài lòng. Nhưng câu trong tài liệu vẫn còn đó, lần sau dễ gặp lại.' },
      { t: 'Chỉ ra câu đó, hỏi lại ý của họ', e: { n: 1, t: 1, s: -1 }, r: 'Hai bên hiểu giống nhau. Nhưng nói không khéo thì giống như bạn đang đổ lỗi.' },
      { t: 'Báo trưởng nhóm, nhờ trả lời giúp', e: { c: 1, n: -1 }, r: 'An toàn cho công ty. Nhưng bạn mất một lần tự nói chuyện với khách hàng.' } ] },
    { h: 17, bg: 'dusk', sc: [['laptop', 96, 22, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Hết giờ. Một đồng nghiệp còn kẹt một lỗi, sáng mai phải giao. 18 giờ 30 bạn có lớp tiếng Nhật.', o: [
      { t: 'Về nghỉ', e: { s: 2, c: -1 }, r: 'Bạn giữ được sức cho cả tuần. Bạn bỏ qua cả buổi học lẫn cơ hội học việc.' },
      { t: 'Ở lại cùng tìm lỗi', e: { t: 2, c: 1, s: -2, n: -1 }, r: 'Bạn học được cách người giỏi tìm lỗi. Nhưng bạn lỡ buổi học. Nhớ hỏi rõ công ty về giờ làm thêm.' },
      { t: 'Xem cùng 20 phút rồi đi học', e: { n: 1, c: 1, s: -2 }, r: 'Được cả hai, mỗi thứ một nửa. Bạn sẽ rất mệt, và không thể làm vậy mỗi ngày.' } ] },
    CDKS_DAY21
  ] }
};

var CDKS_ACTS = {

  /* ===================== 1 · Làm quen ===================== */
  1: {
    t: 'Mục tiêu của bạn', sub: 'Vì sao bạn chọn Nhật, và còn bao lâu nữa thì bay?', min: 8, lv: 'Làm quen',
    steps: [
      { k: 'read', h: 'Chào [Tên]!', p: 'Học xong khóa này, bạn mang về 3 thứ:',
        tiles: [['docok', 'Cách tự kiểm tra một lời mời làm việc'], ['office', 'Cách công ty Nhật nhìn một kỹ sư'], ['plan', 'Kế hoạch 5 năm trên 1 trang']],
        note: 'Có 19 ga, khó dần. Câu về quy định và số liệu có đáp án. Câu về bạn thì không có đúng sai, nhưng cần lý do.' },
      { k: 'profile', key: 'pf', h: 'Bạn đang ở đâu trong nghề?', p: 'Tình huống trong khóa sẽ thay đổi theo lựa chọn này.', need: 'Bạn chọn kinh nghiệm và ngành nhé.', fl: 'Ngành của bạn',
        opts: [
          { v: 'new', pic: 'cap', t: 'Mới tốt nghiệp', rep: 'Bạn chưa có kinh nghiệm để so sánh, nên hãy đọc kỹ các chuyện thật trong khóa.' },
          { v: 'y2', pic: 'laptop', t: 'Đi làm 1–2 năm', rep: 'Bạn đã biết công ty Việt Nam làm việc thế nào. Khóa sẽ có nhiều chỗ để bạn so sánh.' },
          { v: 'y4', pic: 'blueprint', t: 'Đi làm từ 3 năm', rep: 'Sang Nhật, kinh nghiệm này có thể chưa được tính ngay. Ga 5 có một tình huống về chuyện đó.' },
          { v: 'lead', pic: 'team', t: 'Từng là Teamleader', rep: 'Bạn quen giao việc cho người khác. Ở Nhật, thời gian đầu bạn sẽ là người nhận việc. Ga 5 có một tình huống về chuyện đó.' }
        ] },
      { k: 'stamp', key: 'why', max: 2, h: 'Hai lý do chính khiến bạn chọn Nhật là gì?', p: 'Giữ lại 2 lý do mà nếu thiếu, bạn sẽ không đi.', need: 'Bạn chọn đủ 2 lý do nhé.',
        opts: [
          { v: 'nganh', pic: 'gear', t: 'Được làm đúng ngành', rep: 'Bạn cần biết việc nào được tính là đúng ngành. Ga 3 nói kỹ phần này.' },
          { v: 'kythuat', pic: 'robot', t: 'Học công nghệ Nhật', rep: 'Vậy ai dạy việc cho bạn quan trọng hơn tên công ty.' },
          { v: 'tien', pic: 'coins', t: 'Thu nhập cao hơn', rep: 'Lương khởi điểm của kỹ sư mới không chênh nhau nhiều. Lương từ năm 4 mới khác nhau rõ, tùy việc bạn làm được.' },
          { v: 'dai', pic: 'house', t: 'Sống lâu dài ở Nhật', rep: 'Việc gia hạn visa và vĩnh trú phụ thuộc vào công việc, thu nhập và cả tiếng Nhật.' },
          { v: 've', pic: 'plane', t: 'Có vốn, có nghề rồi về nước', rep: 'Anh Hoàng Văn Thiệu đi theo hướng này. Bạn sẽ gặp anh ở ga 12.' },
          { v: 'nha', pic: 'heart', t: 'Lo cho gia đình', rep: 'Bạn nên tính sẵn mỗi tháng gửi bao nhiêu, và giữ lại bao nhiêu để học.' },
          { v: 'doi', pic: 'swap', t: 'Muốn đổi môi trường', rep: 'Bạn nên viết rõ mình không muốn gặp lại điều gì. Đổi nước chưa chắc đã hết điều đó.' },
          { v: 'khac', pic: 'pen', t: 'Lý do khác', own: 1, rep: 'Bạn viết càng cụ thể thì càng dễ chọn công ty.' }
        ] },
      { k: 'road', key: 'road', h: 'Từ hôm nay đến ngày bay', p: 'Có nhiều cách để có visa Kỹ sư. Cách của bạn là được tuyển ở Việt Nam rồi mới sang Nhật. Tiếng Nhật của bạn đang ở đâu?', need: 'Bạn chọn mức tiếng Nhật và bước cần cố nhiều nhất nhé.',
        /* m: [ít nhất, nhiều nhất] số tháng đào tạo theo Tikme; at = bước bạn đang đứng */
        opts: [{ v: 'n0', t: 'Mới bắt đầu', m: [12, 18], at: 0 }, { v: 'n4', t: 'Khoảng N4', m: [8, 12], at: 0 }, { v: 'n3', t: 'Đã có N3', d: 'và có kinh nghiệm làm việc', m: [4, 6], at: 1 }],
        stops: [
          ['jp', 'Học tiếng Nhật đến N3', 'Phần lớn công ty muốn kỹ sư từ N3 trở lên. Đây là bước dài nhất.', 'Ga 9 giúp bạn tính số giờ học còn thiếu.'],
          ['blueprint', 'Tiếng Nhật và kỹ thuật trong nghề', 'Từ trong nghề, bản vẽ theo chuẩn JIS, CAD, 5S, Kaizen.', 'Ga 11 cho bạn tập nghe câu nói thật ở chỗ làm.'],
          ['talk', 'CV và phỏng vấn', 'Công ty hỏi về việc bạn từng làm, và nghe cách bạn trả lời.', 'Ga 13 bạn tập tự giới thiệu và thu âm.'],
          ['docpen', 'Nhận lời mời, xin visa', 'Bạn xem kỹ hợp đồng rồi mới ký. Sau đó công ty nộp hồ sơ ở Nhật, bạn chuẩn bị giấy tờ của mình.', 'Ga 3 và ga 4 dành cho bước này.'],
          ['plane', 'Bay sang Nhật', 'Ngày đầu đi làm. Từ đây kế hoạch 5 năm bắt đầu chạy.', 'Ga 5 cho bạn thử một ngày làm việc.']
        ],
        ask: 'Bước nào bạn sẽ phải cố nhiều nhất?', cap: 'Số tháng là thời gian đào tạo theo Tikme. Thời gian chờ phỏng vấn và chờ visa của mỗi người mỗi khác, bạn hỏi thêm thầy cô.', src: ['Tikme: chương trình Kỹ sư', 'https://tikme.com/chuong-trinh/ky-su'] },
      { k: 'level', key: 'clear0', art: 'years', h: 'Bạn đã có kế hoạch 5 năm chưa?', p: 'Kéo đến mức đúng với bạn hôm nay. Cuối khóa mình hỏi lại.', need: 'Bạn chọn một mức nhé.',
        lv: ['Chưa nghĩ đến', 'Có nghĩ, chưa viết ra', 'Biết ngành, chưa biết vị trí cụ thể', 'Có mốc cho 1–2 năm đầu', 'Có mốc cho cả 5 năm và cách kiểm tra'],
        rep: ['Phần 1 cho bạn thông tin, Phần 2 giúp bạn viết ra.', 'Viết ra thì mới thấy chỗ còn thiếu. Bạn sẽ viết ở ga 8.', 'Ga 5 cho bạn xem việc của từng ngành theo năm.', 'Bạn đã đi trước nhiều người. Hãy dùng khóa này để kiểm tra lại các mốc.', 'Bạn thử tìm một thông tin trong Phần 1 có thể làm kế hoạch phải đổi.'] },
      { k: 'sign', key: 'sign', h: 'Lời nhắn lúc nản, và chữ ký', p: 'Nếu có lúc muốn dừng, bạn cần nhớ điều gì? Viết 1 đến 3 câu rồi ký tên. Bạn sẽ đọc lại ở ga 12.', need: 'Bạn viết lời nhắn và ký tên nhé.',
        let: 'letter', ph: 'Ví dụ: Mình đã bỏ công việc cũ để đi. Trước khi dừng, hãy nói với thầy cô một lần đã.', vow: 'Mình sẽ học hết khóa này và viết xong kế hoạch 5 năm.',
        reads: [{ t: '20 lần phỏng vấn của anh Hà Ngọc Bách', i: 'lan20', ia: 'Bảng 20 tờ kết quả phỏng vấn: 19 tờ trượt, một người vừa dán tờ thứ 20, đậu', m: 2, p: [
          'Anh Hà Ngọc Bách học Bách khoa Đà Nẵng, sau đó vào lớp KS5. Lúc đầu anh nghĩ mình có bằng đại học thì việc học và phỏng vấn sẽ không khó.',
          'Thực tế anh đi phỏng vấn 20 lần mới đậu, và học hơn 15 tháng. Anh nói: “Đã có lúc mình từng rất nản chí, nản rất nhiều! Nhưng điều đó không có nghĩa là sẽ bỏ cuộc.”',
          'Thời gian chờ lâu có một mặt tốt. Trước khi bay, anh đã đạt N2. Sang Nhật, anh không phải vừa làm vừa học lại tiếng Nhật cơ bản, nên có nhiều thời gian cho chuyên môn.',
          'Về bằng cấp, anh nói: “...bằng cấp chỉ là một điều kiện cần! Bởi, có những việc mà người có bằng cấp lại không thể làm được mà những người không có bằng lại có thể làm tốt hơn, giỏi hơn.”',
          'Sau 2,5 năm ở Nhật, anh về Việt Nam và giữ vai trò chủ chốt ở chi nhánh Đà Nẵng của công ty Nhật nơi anh từng làm.'],
          q: 'Nếu bạn trượt 5 lần liên tiếp, bạn sẽ đổi điều gì ở lần thứ 6?', s: ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html'] }] }
    ],
    saved: [['pf', 'Kinh nghiệm và ngành'], ['why', 'Hai lý do chính'], ['road', 'Đường đến ngày bay'], ['clear0', 'Mức độ rõ về 5 năm tới']],
    src: [['JP-MIRAI: các cách lấy visa này', 'https://portal.jp-mirai.org/vi/work/s/highly-skilled-hr/how-to-get-esi'], ['Tikme: chương trình Kỹ sư', 'https://tikme.com/chuong-trinh/ky-su'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html']]
  },

  /* ===================== 2 · Vừa ===================== */
  2: {
    t: 'Kỹ sư giải quyết vấn đề thế nào?', sub: 'Đọc số liệu, tìm nguyên nhân, báo cáo một tin nhắn', min: 9, lv: 'Vừa',
    steps: [
      { k: 'video', key: 'age', h: 'Người lập trình trò chơi này bao nhiêu tuổi?', p: 'Người này trước đó chưa từng học lập trình.', need: 'Bạn đoán một số rồi bấm Xem đáp án nhé.', min: 10, max: 100, ans: 81, after: 'Đáp án: 81 tuổi. Đó là cô Masako Wakamiya, người Nhật.', p2: 'Clip dài khoảng 3 phút. Khi xem, bạn tìm 3 điều:', tiles: [['magnify', 'Vấn đề gì?'], ['team', 'Ai gặp?'], ['bulb', 'Còn thiếu gì?']], yt: 'UFYJ2DE9wlM', start: 0, end: 0, title: 'Clip về cô Masako Wakamiya', subs: 1,
        gist: ['Vấn đề: điện thoại có rất ít trò chơi hợp với người lớn tuổi.', 'Người gặp vấn đề: chính cô và bạn bè cùng tuổi.', 'Còn thiếu: cô chưa biết lập trình, nên mua sách tự học và hỏi thầy qua mạng.'] },
      { k: 'lab', key: 'q21', h: 'Lỗi tăng. Do ca đêm hay do thép?', p: 'Leader nói: “Ca đêm làm ẩu.” Bạn tự kiểm tra. Bấm vào cửa sổ để đổi ca, bấm vào cuộn thép để đổi lô.', need: 'Bạn xem số liệu rồi chọn 1 kết luận nhé.', views: 4,
        data: { dA: [2000, 24], dB: [800, 28], nA: [500, 6], nB: [1500, 53] },
        q: 'Kết luận nào được số liệu ủng hộ tốt nhất?',
        opts: [
          { t: 'Ca đêm lỗi nhiều hơn, nên cần đào tạo lại ca đêm.', w: 'Tính gộp thì đúng là ca đêm lỗi nhiều hơn. Nhưng khi so cùng một lô thép, hai ca có tỷ lệ lỗi bằng nhau.' },
          { t: 'Lô thép B là nguyên nhân gây lỗi.', w: 'Gần đúng. Nhưng số liệu chỉ cho thấy lỗi tăng khi dùng lô B. Có thể lúc đổi lô, xưởng cũng đổi khuôn hoặc chỉnh lại máy.' },
          { t: 'Lỗi đi cùng lô B. Ca đêm lỗi nhiều hơn vì dùng nhiều lô B hơn.', ok: 1, w: 'Đúng với mọi cách lọc, và chưa nói quá điều số liệu chứng minh được.' },
          { t: 'Số liệu quá ít, chưa kết luận được gì.', w: 'Thận trọng là tốt. Nhưng gần 5.000 sản phẩm và chênh gần 3 lần là đủ để chỉ ra nên kiểm tra ở đâu trước.' }
        ], after: 'Khi hai nhóm có thành phần khác nhau, so tỷ lệ gộp rất dễ sai. Bạn cần tách số liệu ra rồi mới so.' },
      { k: 'msg', key: 'msg2', h: 'Nhắn báo cáo cho Trưởng phòng', p: 'Trưởng phòng hỏi vì sao lỗi tăng. Chọn 3 mảnh để ghép tin nhắn, rồi gửi.', need: 'Bạn sửa tin nhắn đến khi Trưởng phòng đồng ý nhé.', who: 'Trưởng phòng',
        parts: [
          { t: 'Số liệu', o: [['Ca đêm lỗi 3,0%, ca ngày 1,9%.', 'Hai ca có dùng cùng một lô thép không?'], ['Lô B lỗi 3,5%, lô A 1,2%, ca nào cũng vậy.', ''], ['Tỷ lệ lỗi tăng mạnh so với trước.', 'Tăng bao nhiêu? Ở lô nào, ca nào?']] },
          { t: 'Nhận định', o: [['Nguyên nhân là thép lô B.', 'Em chắc chưa? Khuôn và máy thì sao?'], ['Em chưa rõ nguyên nhân.', 'Vậy em nghĩ nên kiểm tra chỗ nào trước?'], ['Em nghi do thép, chưa loại trừ khuôn và máy.', '']] },
          { t: 'Việc tiếp theo', o: [['Chiều nay em chạy thử hai lô trên cùng một máy, 17 giờ em báo.', ''], ['Em sẽ kiểm tra thêm rồi báo lại.', 'Kiểm tra gì? Mấy giờ báo?'], ['Nhờ Trưởng phòng cho ý kiến ạ.', 'Em đề xuất làm gì trước đã?']] }
        ],
        done: { ja: '了解です。17時に待っています。', yomi: 'りょうかいです。じゅうしちじに まっています。', vi: 'Tôi hiểu rồi. 17 giờ tôi chờ kết quả.' },
        after: 'Tin nhắn đủ 3 phần: số liệu đã tách theo lô, điều đang đoán được nói rõ là đoán, và giờ báo lại.',
        word: { ja: '不良率', yomi: 'ふりょうりつ', vi: 'tỷ lệ lỗi', note: 'Lô B lỗi 3,5%: Bロットの不良率は3.5％です。' },
        voice: { cap: 'Góc nhìn người Nhật giao việc', ja: 'ミスは誰にでも起こります。それを隠して後々大きな問題になるよりは正直に報告をしてどのような対応をすべきなのか相談をしましょう。', vi: 'Ai cũng có lúc sai. Thay vì giấu rồi sau này thành chuyện lớn, hãy báo thật và cùng bàn xem nên xử lý thế nào.', who: 'Suzuki Takamasa (鈴木孝政), công ty thiết kế OGN, viết về việc làm cùng kỹ sư người Việt', d: '3/11/2025', u: 'https://www.ogncorp.com/no17/' },
        reads: [{ t: 'なぜなぜ分析: hỏi “vì sao” 5 lần', i: 'naze', ia: 'Năm bậc thang hỏi vì sao, từ sản phẩm bị nứt xuống đến phiếu kiểm tra có thêm mục độ cứng', m: 3, p: [
          'Nhiều công ty sản xuất ở Nhật dùng cách này, nổi tiếng nhất là Toyota. Khi có lỗi, bạn hỏi “vì sao” liên tục cho đến khi gặp một nguyên nhân mà mình sửa được.',
          'Ví dụ: Vì sao sản phẩm bị nứt? Vì thép cứng hơn bình thường. Vì sao dùng thép cứng hơn? Vì lô B có độ cứng khác lô A. Vì sao không ai phát hiện? Vì khi nhập kho chỉ đo độ dày. Vì sao chỉ đo độ dày? Vì phiếu kiểm tra không có mục độ cứng.',
          'Câu trả lời cuối cho bạn việc cần làm: thêm mục độ cứng vào phiếu nhập kho. Nếu dừng ở câu đầu, bạn chỉ đổi được một cuộn thép.',
          'Có hai lỗi hay gặp. Một là dừng ở con người, ví dụ “vì bạn ấy bất cẩn”. Câu này không cho bạn việc gì để sửa. Hai là đoán: mỗi câu trả lời phải kiểm tra được bằng số liệu hoặc tận mắt xem ở hiện trường.'],
          q: 'Lấy một lần bạn trễ hạn gần đây và hỏi “vì sao” 5 lần. Bạn dừng ở câu thứ mấy?' }] },
      { k: 'two', key: 'prob', h: 'Vấn đề bạn muốn giải quyết', p: 'Một vấn đề có thật bạn từng thấy khi học hoặc đi làm. Phỏng vấn rất hay hỏi câu này.', need: 'Bạn viết 1 đến 2 câu nhé.',
        f: [{ k: 'a', pic: 'magnify', l: 'Vấn đề gì, ở đâu, ai bị ảnh hưởng?', ph: 'Ví dụ: xưởng cũ ghi số đo bằng tay, mỗi tuần sai vài chỗ. Người kiểm tra phải đo lại, nên giao hàng trễ.' }],
        reads: [{ t: 'Anh Nguyễn Ngọc Dũng: từ màn hình LCD đến máy trao đổi nhiệt', i: 'doi', ia: 'Một kỹ sư ôm bản vẽ đi từ màn hình LCD và máy giặt sang máy trao đổi nhiệt', m: 3, p: [
          'Anh Dũng học lớp KS1, sang Nhật tháng 9/2009. Ba năm đầu anh làm ở phòng nghiên cứu, phát triển của Panasonic: 2 năm thiết kế màn hình LCD, 1 năm thiết kế máy giặt.',
          'Sau đó anh chuyển sang thiết kế máy trao đổi nhiệt dạng tấm cho nhà máy điện, nhà máy lọc dầu và tàu lớn. Đây là một sản phẩm khác hẳn. Thứ anh mang theo được là cách thiết kế và tiếng Nhật.',
          'Khi viết những dòng này, anh đang công tác ở Hàn Quốc để bàn kỹ thuật cho một dự án lọc dầu lớn tại Việt Nam.',
          'Tháng 12/2013 anh đạt N1. Cách học của anh: tra từng chữ kanji trong từ mới; viết lại 10 đến 15 lần cho đến khi không cần mở sách; mỗi mẫu ngữ pháp đặt một câu mình thích; viết sẵn các đoạn ngắn về chủ đề hay gặp rồi mới đi nói chuyện.'],
          q: 'Nếu phải đổi sang một sản phẩm hoàn toàn khác, kỹ năng nào của bạn vẫn dùng được?', s: ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'] }] }
    ],
    saved: [['msg2', 'Báo cáo của bạn'], ['prob', 'Vấn đề bạn muốn giải quyết']],
    src: [['Clip về cô Wakamiya', 'https://www.youtube.com/watch?v=UFYJ2DE9wlM'], ['Công ty OGN: Suzuki Takamasa viết về việc làm cùng kỹ sư người Việt, 3/11/2025', 'https://www.ogncorp.com/no17/'], ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'], ['Số liệu xưởng dập do khóa đặt ra để luyện tập', '']]
  },

  /* ===================== 3 · Khó ===================== */
  3: {
    t: 'Visa Kỹ sư: duyệt hay từ chối?', sub: 'So các hồ sơ gần giống nhau, rồi tự hỏi công ty bằng tiếng Nhật', min: 9, lv: 'Khó',
    steps: [
      { k: 'read', h: 'Bạn là người xét visa', p: 'Trong mỗi cặp hồ sơ, chỉ một hồ sơ được duyệt. Bạn nhớ 4 điều kiện này:', tiles: [['bulb', 'Việc cần chuyên môn'], ['link', 'Việc khớp ngành học'], ['yen', 'Lương ngang người Nhật'], ['office', 'Công ty ổn định, có đủ việc kỹ thuật']],
        word: { ja: '技人国', yomi: 'ぎじんこく', vi: 'tên gọi tắt của visa Kỹ sư', note: 'Tên đầy đủ: 技術・人文知識・国際業務.' } },
      { k: 'pairs', key: 'pairs3', wide: 1, h: 'Hồ sơ nào được duyệt?', p: 'Đóng dấu 許可 (cho phép) lên một hồ sơ. Sau đó tô dòng quyết định.', need: 'Bạn làm hết 3 cặp nhé.',
        /* rows: [mã, tên dòng, hồ sơ A, hồ sơ B]; r = dòng quyết định; near = dòng gần đúng, kèm lời giải thích */
        items: [
          { ok: 'b', pa: 'laptop', pb: 'code', rows: [['ng', 'Ngành học', 'Khối kỹ thuật', 'Phát triển hệ thống thông tin'], ['ct', 'Công ty', 'Dịch vụ máy tính', 'Sản xuất thiết bị điện'], ['vi', 'Công việc', 'Kỹ sư', 'Viết chương trình, dựng mạng cho hệ thống ở xưởng'], ['lu', 'Lương', '135.000 yên. Người Nhật cùng việc: 180.000 yên', 'Ngang người Nhật cùng việc']],
            r: ['lu'], near: { vi: 'Việc của hồ sơ A cũng là việc kỹ sư, nên dòng này đạt.' }, why: 'Việc đúng, nhưng lương thấp hơn người Nhật làm cùng việc.' },
          { ok: 'a', pa: 'gear', pb: 'chip', rows: [['ct', 'Công ty', 'Sản xuất máy công cụ', 'Gia công linh kiện điện'], ['vi', 'Công việc', 'Chỉnh máy, lập trình, chọn dao, lắp ráp', 'Gia công, lắp ráp, kiểm tra, đóng gói'], ['ai', 'Ai đang làm cùng việc này', 'Người Nhật tốt nghiệp kỹ thuật', 'Thực tập sinh']],
            r: ['ai'], near: { vi: 'Gần đúng. Cả hai đều có lắp ráp, nên chỉ nhìn tên việc thì chưa đủ. Cục xem ai đang làm cùng việc đó.' }, why: 'Việc của B, thực tập sinh cũng đang làm. Vì vậy Cục không coi đó là việc cần chuyên môn.' },
          { ok: 'b', pa: 'bento', pb: 'office', rows: [['ct', 'Nơi nhận', 'Trụ sở chuỗi nhà hàng', 'Trụ sở chuỗi siêu thị'], ['vi', 'Việc lúc đầu', 'Phục vụ, nấu ăn', 'Xếp hàng, thu ngân'], ['tg', 'Thời gian ở cửa hàng', 'Vài năm, chưa ấn định', 'Đúng 2 năm'], ['sa', 'Sau đó', 'Ai được chọn mới lên trụ sở', 'Mọi người đều chuyển lên trụ sở, giống nhân viên Nhật']],
            r: ['tg', 'sa'], near: { vi: 'Việc lúc đầu của cả hai đều không cần chuyên môn, nên dòng này không tạo ra khác biệt.' }, why: 'Đào tạo ở cửa hàng được chấp nhận khi có thời hạn rõ và áp dụng cho mọi người.' }
        ] },
      { k: 'sim', key: 'sim3', h: 'Ở hiện trường bao lâu thì được?', p: 'Hồ sơ này đang khó được duyệt. Bạn chỉnh cho đến khi thanh chuyển sang xanh.', need: 'Bạn chỉnh hồ sơ đến khi chuyển sang xanh nhé.', start: { t: 24, n: 3, jp: 1, pl: 0 },
        l: { t: 'Ở hiện trường', n: 'Dự kiến làm ở Nhật', jp: 'Người Nhật mới vào cũng làm như vậy', pl: 'Có kế hoạch đào tạo bằng văn bản' },
        r: { jp: 'Chỉ người nước ngoài phải làm thì khó được chấp nhận.', big: 'Đào tạo chiếm phần lớn thời gian ở Nhật nên khó được chấp nhận.', pl: 'Quá 1 năm thì công ty phải nộp kế hoạch đào tạo.', ok: 'Đủ các điều kiện chính.' },
        after: 'Khi công ty nói “em ra hiện trường trước”, bạn hỏi đúng 4 thứ này. Đây là cách tính đơn giản để học. Cục vẫn xét từng hồ sơ.',
        voice: { ja: '日本人の補助ではなく、メインの業務を担当させるべきです。', vi: 'Nên giao cho họ công việc chính, chứ không phải chỉ phụ việc cho người Nhật.', who: 'Ông Shimada Hideki, Giám đốc công ty Shinei Seiki, gia công kim loại ở Osaka. Công ty có 28 người, 13 người làm việc bằng visa Kỹ sư', d: 'Phỏng vấn tháng 8/2021', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf' },
        reads: [{ t: 'Quy định về đào tạo ở hiện trường, bản rút gọn', i: 'xuong', ia: 'Hai nhân viên mới cùng được chỉ việc ở xưởng; bên dưới là đoạn đào tạo ngắn, đoạn công việc chuyên môn dài', m: 3, p: [
          'Cục Xuất nhập cảnh gọi thời gian này là 実務研修 (じつむけんしゅう). Bình thường, người có visa Kỹ sư không được làm công nhân nhà máy, công nhân công trường, phục vụ hay dọn dẹp. Trong thời gian đào tạo này thì được, nếu đủ các điều kiện dưới đây.',
          'Điều kiện thứ nhất: nhân viên Nhật tốt nghiệp đại học cũng được đào tạo như vậy. Nếu chỉ người nước ngoài phải làm mà không có lý do hợp lý, hồ sơ không được chấp nhận. Học tiếng Nhật được tính là một lý do hợp lý.',
          'Điều kiện thứ hai: thời gian này không chiếm phần lớn thời gian bạn dự kiến làm việc ở Nhật. Cục đưa ví dụ: hợp đồng chỉ 3 năm, không gia hạn, mà đào tạo 2 năm thì không được.',
          'Nếu đào tạo quá 1 năm, công ty phải nộp kế hoạch đào tạo. Lần đầu, visa thường chỉ được cấp 1 năm, để Cục kiểm tra sau đó bạn có chuyển sang đúng công việc hay không.',
          'Khi gia hạn, nếu bạn vẫn còn làm việc của thời gian đào tạo mà không có lý do hợp lý, visa có thể không được gia hạn. Người chịu hậu quả trực tiếp là bạn.'],
          q: 'Trong 4 điểm cần kiểm tra ở trên, điểm nào công ty dễ trả lời chung chung nhất?', s: ['Cục Xuất nhập cảnh Nhật, Phụ lục 1', 'https://www.moj.go.jp/isa/content/001413640.pdf'] }] },
      { k: 'talk', key: 'itv3', h: 'Phỏng vấn thử', p: 'Bấm loa, nghe rồi đọc to 3 câu này trước. Khi vào phỏng vấn, bạn có 5 lượt nói để lấy đủ 3 thông tin.', need: 'Bạn phỏng vấn đến hết nhé.', who: 'Giám đốc', max: 5, mood: 3,
        qs: [
          { pic: 'calendar', ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em làm ở hiện trường trong bao lâu ạ?' },
          { pic: 'team', ja: '日本人の新入社員も同じ仕事をしますか。', yomi: 'にほんじんの しんにゅうしゃいんも おなじ しごとを しますか。', vi: 'Nhân viên Nhật mới vào có làm việc này không ạ?' },
          { pic: 'cad', ja: 'そのあと、どんな仕事をしますか。', yomi: 'そのあと、どんな しごとを しますか。', vi: 'Sau đó em làm việc gì ạ?' }
        ],
        goals: [['t', 'Bao lâu?', 'calendar'], ['j', 'Người Nhật?', 'team'], ['s', 'Sau đó?', 'cad']],
        /* n = các đoạn hội thoại; o = câu của bạn: m = không khí, i = thông tin có được, to = đoạn tiếp theo */
        n: {
          start: { ja: '最初は現場で勉強してもらいます。', yomi: 'さいしょは げんばで べんきょうして もらいます。', vi: 'Thời gian đầu em sẽ học ở hiện trường.', o: [
            { ja: 'どのくらいですか。', yomi: 'どのくらいですか。', vi: 'Bao lâu ạ?', to: 'dep' },
            { ja: 'はい、がんばります。', yomi: 'はい、がんばります。', vi: 'Vâng, em sẽ cố gắng.', m: 1, to: 'nice' },
            { ja: 'そのあと、設計の仕事をしますか。', yomi: 'そのあと、せっけいの しごとを しますか。', vi: 'Sau đó em có làm thiết kế không ạ?', m: -1, to: 'few' } ] },
          nice: { face: 'smile', ja: 'いいですね。質問はありますか。', yomi: 'いいですね。しつもんは ありますか。', vi: 'Tốt lắm. Em có câu hỏi nào không?', hub: 1 },
          more: { ja: 'ほかに、質問はありますか。', yomi: 'ほかに、しつもんは ありますか。', vi: 'Em còn câu hỏi nào khác không?', hub: 1 },
          dep: { face: 'think', ja: '人によりますね。', yomi: 'ひとに よりますね。', vi: 'Còn tùy từng người.', o: [
            { ja: 'わかりました。', yomi: 'わかりました。', vi: 'Em hiểu rồi ạ.', m: 1, to: 'more' },
            { ja: '先輩は、どのくらいでしたか。', yomi: 'せんぱいは、どのくらいでしたか。', vi: 'Các anh chị vào trước thì mất bao lâu ạ?', to: 'six' },
            { ja: '1年くらいですか。', yomi: 'いちねんくらいですか。', vi: 'Khoảng 1 năm phải không ạ?', to: 'maybe' } ] },
          six: { ja: '去年の人は、6か月でした。', yomi: 'きょねんの ひとは、ろっかげつでした。', vi: 'Người vào năm ngoái thì mất 6 tháng.', i: ['t', '6 tháng, theo người vào năm ngoái', 2], hub: 1 },
          maybe: { face: 'think', ja: 'そうですね、だいたい。', yomi: 'そうですね、だいたい。', vi: 'Ừ, khoảng đó.', i: ['t', 'Khoảng 1 năm, nhưng chưa chắc', 1], hub: 1 },
          same: { face: 'smile', ja: 'はい、日本人も同じです。', yomi: 'はい、にほんじんも おなじです。', vi: 'Có, người Nhật cũng làm như vậy.', i: ['j', 'Người Nhật cũng làm', 2], hub: 1 },
          few: { face: 'think', ja: '設計の仕事は、少ないです。', yomi: 'せっけいの しごとは、すくないです。', vi: 'Việc thiết kế ở đây không nhiều.', o: [
            { ja: 'わたしは、設計の仕事がしたいです。', yomi: 'わたしは、せっけいの しごとが したいです。', vi: 'Em muốn làm thiết kế.', to: 'third' },
            { ja: '現場から設計に行った人はいますか。', yomi: 'げんばから せっけいに いった ひとは いますか。', vi: 'Có ai từ hiện trường chuyển sang thiết kế chưa ạ?', m: 1, to: 'two' },
            { ja: 'どんな仕事が多いですか。', yomi: 'どんな しごとが おおいですか。', vi: 'Vậy việc nào nhiều hơn ạ?', to: 'qc' } ] },
          third: { ja: 'わかりました。でも、3年はかかります。', yomi: 'わかりました。でも、さんねんは かかります。', vi: 'Tôi hiểu. Nhưng phải mất 3 năm.', i: ['s', 'Thiết kế, nhưng sau 3 năm', 2], hub: 1 },
          two: { face: 'smile', ja: 'はい、2人います。', yomi: 'はい、ふたり います。', vi: 'Có, 2 người rồi.', i: ['s', 'Đã có 2 người lên thiết kế', 2], hub: 1 },
          qc: { ja: '品質管理の仕事が多いです。', yomi: 'ひんしつかんりの しごとが おおいです。', vi: 'Việc quản lý chất lượng thì nhiều.', i: ['s', 'Chủ yếu là quản lý chất lượng', 2], hub: 1 }
        },
        hub: [
          { g: 't', ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em làm ở hiện trường trong bao lâu ạ?', to: 'dep' },
          { g: 'j', ja: '日本人の新入社員も同じ仕事をしますか。', yomi: 'にほんじんの しんにゅうしゃいんも おなじ しごとを しますか。', vi: 'Nhân viên Nhật mới vào có làm việc này không ạ?', to: 'same' },
          { g: 's', ja: 'そのあと、どんな仕事をしますか。', yomi: 'そのあと、どんな しごとを しますか。', vi: 'Sau đó em làm việc gì ạ?', to: 'few' },
          { end: 1, ja: 'ありません。ありがとうございます。', yomi: 'ありません。ありがとうございます。', vi: 'Không ạ. Em cảm ơn.', m: 1 }
        ],
        res: { full: 'Bạn lấy đủ thông tin để quyết định. Bạn có nhận công ty này không, và vì sao?', part: 'Bạn còn thiếu thông tin. Với chừng này, bạn chưa biết hồ sơ có đúng visa không. Thử lại với cách hỏi khác nhé.', soft: 'Có câu trả lời chưa chắc chắn. Khi bạn đoán hộ con số, người ta dễ đồng ý cho qua.' },
        reads: [
          { t: 'Anh Long: giỏi phần mềm thôi thì chưa đủ', m: '1 phút 10 giây', yt: 'a1K8plvezAY', start: 487, end: 557, title: 'Anh Lê Xuân Long nói về chuyên môn và tiếng Nhật', from: 'Anh Lê Xuân Long, kỹ sư thiết kế máy ở Tokyo, sang Nhật cuối năm 2015',
            gist: ['Phần mềm chỉ là công cụ để vẽ ra ý tưởng.', 'Không chắc chuyên môn thì bản vẽ có thể không gia công được. Gia công được cũng chưa chắc bền, chưa chắc lắp vừa.', 'Hai bên không hiểu nhau thì năng lực của bạn không dùng được.'],
            q: 'Nếu bạn muốn làm thiết kế, 2 năm ở xưởng sẽ giúp gì, và làm chậm điều gì?' },
          { t: 'Chị Thanh: kỹ sư thiết kế cầu ở Tokyo', i: 'cau', ia: 'Một nữ kỹ sư cầm bản vẽ đứng trước cây cầu', m: 2, p: [
            'Chị Nguyễn Thị Yến Thanh học kỹ thuật xây dựng và tiếng Nhật ở một trường cao đẳng Việt Nam, rồi làm khoảng 1 năm ở một công ty xây dựng có liên quan đến Nhật.',
            'Khi vào công ty I.S.S. ở Tokyo, tiếng Nhật của chị còn ít. Chị làm thử khoảng 5 tháng từ Việt Nam, có phiên dịch hỗ trợ. Sang Nhật, thời gian đầu chị dùng thêm máy phiên dịch.',
            'Việc đầu tiên của chị là thiết kế thiết bị hạ tầng: tính tải trọng, bố trí giá đỡ trên bản vẽ. Công ty đưa chị đến công trường và nhà máy để hiểu công việc hơn. Tháng 2/2025, chị chuyển sang nhóm thiết kế cầu.',
            'Nhờ có chị, công ty mới giao được những bản vẽ hạ tầng phức tạp cho công ty đối tác ở Việt Nam, vì hai bên trao đổi được chi tiết bằng tiếng Việt.'],
            q: 'Ngoài chuyên môn, điều gì ở bạn mà một kỹ sư Nhật không có?', s: ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html'] }
        ] }
    ],
    saved: [['itv3', 'Thông tin bạn lấy được khi phỏng vấn thử']],
    src: [['Cục Xuất nhập cảnh Nhật: ví dụ được duyệt và bị từ chối (Phụ lục 3)', 'https://www.moj.go.jp/isa/content/001413912.pdf'], ['Cục Xuất nhập cảnh Nhật: quy định về đào tạo (Phụ lục 1)', 'https://www.moj.go.jp/isa/content/001413640.pdf'], ['Cục Kinh tế Kansai: phỏng vấn công ty Shinei Seiki, 8/2021', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf'], ['Esutech: gặp gỡ anh Lê Xuân Long', 'https://www.youtube.com/watch?v=a1K8plvezAY'], ['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], ['JP-MIRAI: visa Kỹ thuật, Tri thức nhân văn, Nghiệp vụ quốc tế là gì?', 'https://portal.jp-mirai.org/vi/work/s/highly-skilled-hr/gijinkoku-conditions-and-features'], ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html']]
  },

  /* ===================== 4 · Khó ===================== */
  4: {
    t: 'Đọc một lời mời làm việc', sub: 'Tin trên báo Nhật, giấy mời làm việc, và số tiền còn lại mỗi tháng', min: 10, lv: 'Khó',
    steps: [
      { k: 'video', h: 'Cùng một loại visa, hai công việc khác nhau', p: 'Hai người Việt, đều có bằng cấp và visa Kỹ sư. Một người lập trình máy. Một người phải đi dọn vệ sinh. Khi xem, bạn tìm lúc mà người thứ hai còn có thể làm khác đi.', ext: 'Xem từ 1:05 đến 4:01, khoảng 3 phút, rồi quay lại đây.', yt: 'coHMpWAbFNY', start: 65, end: 241, title: 'Phóng sự của NHK WORLD-JAPAN', from: 'NHK WORLD-JAPAN, 17/4/2025', subs: 1,
        gist: ['Có người làm đúng ngành kỹ thuật, công ty rất cần họ.', 'Có người đóng phí cao cho môi giới, rồi bị giao việc không đúng ngành.', 'Khi mất việc, người đó không biết hỏi ai.'] },
      { k: 'news', key: 'news4', h: 'Báo Nhật nói gì về kỹ sư nước ngoài?', p: 'Ba tin mới. Mỗi tin bị che một chỗ, bạn đoán trước rồi mở ra.', need: 'Bạn mở đủ 3 tin nhé.',
        reads: [{ t: 'Công ty đánh giá tiếng Nhật thế nào sau khi bạn vào làm?', i: 'lop', ia: 'Lớp tiếng Nhật trong giờ làm, nhân viên tập nghe điện thoại', m: 3, p: [
          'Fujikoso là công ty làm thiết bị tự động hóa ở tỉnh Ehime, có 73 nhân viên, khoảng 1 phần 10 là người nước ngoài. Công ty nhận người ở mức khoảng N3.',
          'Sau khi vào làm, nhân viên nước ngoài học tiếng Nhật 2 buổi mỗi tuần, mỗi buổi khoảng 4 giờ, ngay trong giờ làm việc. Lớp học không nhằm luyện thi. Họ tập nghe điện thoại của khách hàng và những việc dùng thật ở công ty.',
          'Công ty nói rõ với nhân viên: việc học này là một phần công việc và được tính vào đánh giá.',
          'Ngành xây dựng cũng cần tiếng Nhật. Báo cáo ngày 31/3/2026 của Bộ Đất đai, Hạ tầng Nhật giới thiệu 15 công ty xây dựng muốn tuyển kỹ sư nước ngoài, 13 công ty yêu cầu từ N3 trở lên.',
          'Có một khó khăn ít người nói trước: tiếng địa phương. Ở công ty xây dựng Uematsu, tỉnh Saga, một nhân viên người Việt kể rằng khó khăn đầu tiên là phương ngữ Saga.'],
          q: 'Trong 6 tháng tới, bạn sẽ luyện phần nào trước: nghe, nói, hay từ chuyên ngành? Vì sao?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'offer', key: 'offer4', h: 'Tìm chỗ cần hỏi lại', p: 'Bấm để tô vàng những dòng bạn muốn hỏi lại trước khi ký.', need: 'Bạn chọn ít nhất 3 dòng rồi bấm Xem nhận xét nhé.', head: 'Lời mời làm việc', job: 'Kỹ sư cơ khí', made: 'Giấy này do khóa soạn để luyện tập.',
        rows: [
          { l: 'Ký hợp đồng với', v: 'Công ty X (dịch vụ nhân lực)', hot: 1, w: 'Đây là hình thức phái cử (派遣, đọc là haken): bạn ký với X nhưng làm ở công ty khác. Hình thức này hợp pháp. Bạn phải biết tên công ty nơi mình làm thật. Khi xin visa, cả hai công ty đều phải nộp bản cam kết.' },
          { l: 'Nơi làm việc', v: 'Theo sắp xếp của công ty', hot: 1, w: 'Chưa có địa chỉ thì chưa biết việc thật. Hỏi tên nhà máy và có bị đổi chỗ không.' },
          { l: 'Công việc', v: 'Kỹ sư cơ khí và các công việc liên quan', hot: 1, w: 'Cụm “các công việc liên quan” quá rộng. Xin ghi rõ việc hằng ngày và tỷ lệ thời gian.' },
          { l: 'Lương tháng', v: '230.000 yên, đã gồm 40 giờ làm thêm', hot: 1, w: 'Kiểu trả này có ở Nhật. Nhưng lương cơ bản thật thấp hơn nhiều. Hỏi lương cơ bản là bao nhiêu, và làm quá 40 giờ thì tính thế nào.' },
          { l: 'Loại hợp đồng', v: '1 năm, có xét gia hạn', hot: 1, w: 'Hợp đồng có thời hạn thì hỏi thêm: cần gì để được gia hạn, và khi nào được thành nhân viên chính thức (正社員). Ở ga 9, chị Huyền Trân kể mình đã được chuyển như thế nào.' },
          { l: 'Khấu trừ', v: 'Thuế, bảo hiểm, tiền nhà 35.000 yên', hot: 0, w: 'Các khoản này thường gặp. Bạn vẫn nên hỏi số tiền còn lại mỗi tháng.' },
          { l: 'Khoản khác', v: 'Đặt cọc 3.000 USD, trả lại sau 2 năm', hot: 1, w: 'Tiền cọc làm bạn khó nghỉ khi có chuyện. Đừng đóng khi chưa rõ căn cứ. Hỏi lại thầy cô trước.' },
          { l: 'Đào tạo', v: '6 tháng ở xưởng cùng nhân viên mới người Nhật', hot: 0, w: 'Có thời hạn và người Nhật cũng làm. Đúng điều kiện bạn học ở ga 3.' }
        ], after: 'Một lời mời có chỗ chưa rõ thì chưa hẳn là xấu. Cách công ty trả lời khi bạn hỏi mới cho bạn biết nhiều nhất.' },
      { k: 'net', key: 'net4', h: 'Mỗi tháng bạn còn lại bao nhiêu?', p: 'Kéo 4 thanh theo cuộc sống bạn định sống. Phần còn lại là tiền để dành và tiền phòng khi ốm.', need: 'Bạn xem cả năm thứ hai, và kéo để số còn lại không bị âm nhé.',
        l: { l: ['Lương', 20, 30], h: ['Tiền nhà', 2, 7], a: ['Ăn uống, đi lại, điện thoại', 4, 10], g: ['Gửi về nhà', 0, 12] }, start: { l: 23, h: 4, a: 6, g: 8 },
        cap: 'Tính theo tỷ lệ của mức lương 23 man. Tiền nhà, ăn uống là số bạn tự đặt. Số trừ thật tùy tỉnh, công ty và thu nhập năm trước. 1 man là 10.000 yên.', src: ['axxis, 14/4/2026: lương 23 man bị trừ những khoản nào', 'https://axxis.co.jp/magazine/59237'] },
      { k: 'card3', key: 'card', max: 3, h: 'Ba điều bạn sẽ hỏi trước khi ký', p: 'Chỉ được hỏi 3 điều. Chọn điều mà nếu hiểu sai, bạn thiệt hại lớn nhất.', need: 'Bạn chọn đủ 3 điều nhé.', head: 'Trước khi ký, mình sẽ hỏi', pics: ['office', 'wrench', 'calendar', 'yen', 'wallet', 'nofee', 'docpen', 'phone'],
        opts: ['Mình ký với công ty nào, làm ở đâu', 'Công việc hằng ngày và tỷ lệ thời gian', 'Thời gian ở hiện trường, sau đó làm gì', 'Lương cơ bản và cách tính làm thêm', 'Số tiền còn lại mỗi tháng', 'Mọi khoản phí và tiền cọc', 'Hợp đồng bao lâu, điều kiện gia hạn', 'Số điện thoại để gọi khi có chuyện'],
        after: 'Bạn thử giải thích với một người bạn vì sao 5 điều còn lại xếp sau.',
        word: { ja: '手取り', yomi: 'てどり', vi: 'tiền thật sự nhận về', note: 'Câu để hỏi: 手取りは いくらですか。' } }
    ],
    saved: [['offer4', 'Những dòng bạn muốn hỏi lại'], ['net4', 'Tiền mỗi tháng'], ['card', 'Ba điều hỏi trước khi ký']],
    src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], ['NHK WORLD-JAPAN, 17/4/2025', 'https://www.youtube.com/watch?v=coHMpWAbFNY'], ['Kyodo, đăng trên Kumanichi, 16/10/2026', 'https://kumanichi.com/articles/2047152'], ['Nikkei, 26/11/2026', 'https://ngc.nikkei.com/hclab/article/DGXZQOCD205JB020112026000000/?n_cid=TPRN0002'], ['axxis, 14/4/2026: các khoản trừ từ lương 23 man', 'https://axxis.co.jp/magazine/59237'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'], ['Cục Kinh tế Kyushu, 3/2023: công ty xây dựng Uematsu, trang 5', 'https://www.kyushu.meti.go.jp/jirei/foreign_talent/20230317_hs_oss_prsnl.pdf'], ['Bộ Đất đai, Hạ tầng Nhật, 31/3/2026, trang 55', 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/content/002003879.pdf'], ['Kyodo, đăng trên Akita Sakigake, 3/4/2026', 'https://www.sakigake.jp/news/article/20260403CO0174/'], ['Cục Xuất nhập cảnh Nhật', 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html']]
  },

  /* ===================== 5 · Khó ===================== */
  5: {
    t: 'Năm đầu làm kỹ sư ở Nhật', sub: 'Một ngày, 6 quyết định, 4 chỉ số không thể cùng tăng', min: 11, lv: 'Khó',
    steps: [
      { k: 'day', key: 'day', h: 'Ngày thứ 30 của bạn ở Nhật', p: 'Hôm nay có 6 quyết định. Được chỉ số này thì mất chỉ số kia. Bạn muốn giữ chỉ số nào bằng mọi giá?', need: 'Bạn đi hết 6 mốc giờ nhé.', drag: 'Kéo kim đồng hồ đến', where: 'Bạn làm việc ở đâu?', go: 'Bắt đầu ngày làm việc', note: 'Tin cậy là mức công ty dám giao việc cho bạn.',
        bars: [['t', 'Tay nghề', 'wrench'], ['n', 'Tiếng Nhật', 'jp'], ['s', 'Sức khỏe', 'pulse'], ['c', 'Tin cậy', 'shield']], start: { t: 2, n: 2, s: 6, c: 3 }, from: 7, vers: CDKS_DAY,
        after: 'Nếu ngày nào cũng như hôm nay, sau 3 tháng điều gì sẽ xảy ra?',
        reads: [{ t: 'Hết giờ làm, ba kỹ sư ở SOLIZE làm gì?', i: 'ngoaigio', ia: 'Ba người ngoài giờ làm: tập yoga, câu cá, leo núi', m: 1, p: [
          'SOLIZE là công ty Nhật chuyên thiết kế 3D, phân tích và in 3D. Ba kỹ sư nước ngoài ở đây kể về cuộc sống của mình.',
          'May, người Myanmar, vào công ty năm 2019. Cuối tuần May tập yoga và đi ăn ngoài. Vào làm là kỹ sư CAD, nhưng May được giao sang nhóm thử nghiệm. Học công nghệ mới thì vất vả, nhưng cấp trên và đồng nghiệp đi trước giúp nhiều.',
          'Mahmoud, người Ai Cập, vào năm 2020. Công ty cho tự chọn giờ bắt đầu làm, nên tan làm là đi tập kickboxing. Ngày nghỉ thì đi câu cá ở Kanagawa.',
          'Aurélien, người Pháp, từng làm một năm ở nhà máy điện hạt nhân ở Pháp. Vào công ty năm 2023, Aurélien học tiếng Nhật qua phim, và cuối tuần đi leo núi với bạn.'], q: 'Bạn muốn giữ thói quen nào của mình khi sang Nhật?', s: ['Connect Times: kỹ sư nước ngoài ở SOLIZE', 'http://media.connectiu.com/workinjapan/solize'] }] },
      { k: 'video', by: {
          ct: { h: 'Kỹ sư công trường lo những việc gì?', p: 'Bạn chọn công trường ở màn trước. Hai kỹ sư của Esuhai kể việc của mình trong 42 giây. Bạn đếm thử có mấy việc.', yt: 'HHQaCJMbbCQ', start: 68, end: 110, title: 'Hai kỹ sư công trường kể về công việc', from: 'Anh Nguyễn Thanh Huy và anh Huỳnh Mai Bảo Lâm, lớp KS15, sang Nhật năm 2019',
            gist: ['Nhận bản vẽ từ bên giao công trình, xử lý rồi làm việc với các nhà thầu bên dưới.', 'Lập kế hoạch thi công theo bản vẽ, trao đổi với công nhân để đúng tiến độ và chất lượng.', 'Quản lý an toàn, vệ sinh, và ảnh, video của từng bước thi công.'] },
          xg: { h: 'Công ty Nhật dạy việc thế nào?', p: 'Bạn chọn xưởng ở màn trước. Anh Long từng làm ở Việt Nam rồi mới sang Nhật. Trong 51 giây này, anh so sánh hai nơi.', yt: 'a1K8plvezAY', start: 223, end: 274, title: 'Anh Lê Xuân Long kể về cách công ty Nhật dạy việc', from: 'Anh Lê Xuân Long, kỹ sư thiết kế máy ở Tokyo, sang Nhật cuối năm 2015',
            gist: ['Có kinh nghiệm hay chưa, bạn đều được chỉ từ việc cơ bản nhất.', 'Việc khó được giao dần, sau khi bạn làm chắc việc đơn giản.', 'Ở nhiều công ty Việt Nam, người mới phải làm được việc ngay.'] },
          vp: { h: 'Chưa biết hết thì có làm được không?', p: 'Bạn chọn văn phòng kỹ thuật ở màn trước. Một kỹ sư IT của Esuhai trả lời trong 37 giây.', yt: 'm_Vu5Z2Gnjg', start: 142, end: 179, title: 'Kỹ sư IT ở công ty Technohama kể về công việc', from: 'Kỹ sư IT người Việt ở công ty Technohama',
            gist: ['Lúc đầu, bạn ấy nghĩ làm IT ở Nhật rất khó.', 'Có kiến thức nền từ đại học thì cơ bản làm được, rồi vừa làm vừa học thêm.', 'Tiếng Nhật phải đủ tốt để trao đổi công việc với mọi người.'] }
        } },
      { k: 'trade', key: 'senior', h: 'Tháng thứ ba, bạn vẫn chỉ được giao việc đo', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Bạn sẽ mở lời với leader bằng câu nào?', ql: 'Trưởng phòng có thể hỏi',
        p: 'Bạn thấy mình làm được nhiều hơn thế. Người Nhật vào cùng đợt cũng đang chỉ đo. Bấm từng hình để xem.', ms: ['Có việc mới sớm', 'Giữ quan hệ tốt', 'Đỡ mệt'],
        pBy: { y2: 'Ở Việt Nam bạn đã tự phụ trách một phần việc. Ở đây, bạn và người Nhật cùng đợt vẫn chỉ đo. Bấm từng hình để xem.', y4: 'Bạn từng tự làm trọn một dự án. Ở đây, bạn và người Nhật cùng đợt vẫn chỉ đo. Bấm từng hình để xem.', lead: 'Bạn từng dẫn nhóm 5 người. Ở đây bạn chỉ đo, và người hướng dẫn kém bạn 3 tuổi. Bấm từng hình để xem.' },
        opts: [
          { v: 'wait', pic: 'caliper', m: [1, 4, 5], t: 'Làm tốt việc đo, chờ được giao', g: 'Công ty thấy bạn chắc chắn, đáng tin.', l: 'Không ai biết bạn muốn gì, có thể phải chờ rất lâu.', q: 'Sao em không nói sớm là em muốn làm thiết kế?' },
          { v: 'tell', pic: 'talk', m: [4, 2, 4], t: 'Xin gặp riêng, nói mong muốn', g: 'Cấp trên biết rõ bạn muốn đi đâu.', l: 'Nói sớm quá thì dễ bị hiểu là chê việc.', q: 'Vậy em thấy việc đo hiện nay còn chỗ nào chưa tốt?' },
          { v: 'kaizen', pic: 'chart', m: [3, 4, 2], t: 'Đề xuất cải tiến việc đo', g: 'Cho thấy năng lực ngay trong việc được giao.', l: 'Tốn thời gian. Đề xuất đầu tiên có thể bị từ chối.', q: 'Cách này tiết kiệm bao nhiêu phút mỗi ngày?' },
          { v: 'study', pic: 'cad', m: [4, 3, 1], t: 'Buổi tối học CAD, xin vẽ thử', g: 'Có sản phẩm để chứng minh.', l: 'Giảm giờ ngủ và giờ học tiếng Nhật.', q: 'Em vẽ được rồi, nhưng khách gọi điện thì em trả lời được không?' }
        ],
        voice: { ja: '単にワーカーとして働くことを求めると、本人も面白くないでしょう。', vi: 'Nếu chỉ yêu cầu họ làm như một người lao động đơn thuần thì chính họ cũng không thấy hứng thú.', who: 'Ông Nishijima Daisuke, Giám đốc công ty Nakano Seisakusho. Bốn kỹ sư người Việt vào công ty năm 2009, đến lúc phỏng vấn đã là Giám đốc, Phó Giám đốc chi nhánh Việt Nam và quản lý xưởng ở Nhật', d: 'Phỏng vấn tháng 9/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf' },
        reads: [{ t: 'Anh Hòa: 5 năm từ kỹ sư thiết kế đến trưởng dự án', i: 'truongda', ia: 'Trưởng dự án trình bày tiến độ cho cả nhóm', m: 3, p: [
          'Anh Nguyễn Văn Hòa tốt nghiệp Đại học Bách khoa Hà Nội, vào công ty Fujikoso tháng 2/2019. Công ty làm thiết bị tự động hóa cho nhà máy. Năm 2024, anh trở thành trưởng dự án.',
          'Công việc hiện nay của anh: thiết kế máy bằng CAD 3D theo yêu cầu khách hàng, lập kế hoạch, quản lý tiến độ và chủ trì trao đổi với khách.',
          'Khó khăn của anh là email và điện thoại bằng tiếng Nhật, nhất là kính ngữ. Anh cũng thấy làm trưởng dự án khác hẳn việc ngồi vẽ, vì phải chịu trách nhiệm cho cả nhóm.',
          'Anh nhận ra bộ phận của mình ít nói chuyện với nhau, nên đề xuất công ty tổ chức hoạt động để mọi người gần nhau hơn. Đề xuất này đã được thực hiện.',
          'Theo công ty, người được chọn làm trưởng dự án phải có kiến thức về thiết bị và kinh nghiệm, không phân biệt quốc tịch.'],
          q: 'Trong 5 năm đó, theo bạn giai đoạn nào quyết định nhất? Bạn cần có gì để đi được như vậy?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'field', key: 'field', h: 'Ngành của bạn sẽ làm gì trong 6 năm đầu?', p: 'Chọn ngành, rồi kéo thanh để xem từng năm.', need: 'Bạn chọn ngành và kéo thanh đến năm 6 nhé.', src: 'Theo Tikme. Lương là số ước tính, 1 man là 10.000 yên.', la: '20–25 man/tháng', lb: '4,3–5,3 triệu yên/năm' },
      { k: 'two', key: 'feel', h: 'Bạn rút ra điều gì?', p: 'Trên lớp, thầy cô sẽ hỏi thêm về 2 câu này.', need: 'Bạn điền cả hai ô nhé.',
        f: [{ k: 'like', pic: 'heart', l: 'Phần việc mình thấy hợp', ph: 'Ví dụ: tìm nguyên nhân lỗi bằng số liệu' }, { k: 'worry', pic: 'pulse', l: 'Điều mình lo nhất, và vì sao', ph: 'Ví dụ: không theo kịp họp sáng, vì mình nghe yếu' }] }
    ],
    saved: [['day', 'Sáu quyết định trong ngày'], ['senior', 'Cách bạn xử lý khi chỉ được giao việc đo'], ['field', 'Ngành bạn đã xem'], ['feel', 'Điều bạn rút ra']],
    src: [['Esutech: phỏng vấn kỹ sư tại Nhật Bản', 'https://www.youtube.com/watch?v=HHQaCJMbbCQ'], ['Esutech: gặp gỡ anh Lê Xuân Long', 'https://www.youtube.com/watch?v=a1K8plvezAY'], ['Esutech: phỏng vấn kỹ sư ở công ty Technohama', 'https://www.youtube.com/watch?v=m_Vu5Z2Gnjg'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Cục Kinh tế Kansai: phỏng vấn công ty Nakano Seisakusho, 9/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html']]
  },

  /* 6 đến 9 nằm ở content-p2.js, 10 đến 13 ở content-p3.js, 14 đến 17 ở content-p4.js, 18 và 19 ở content-p5.js */
};

/* ---------- MỖI GA (0.6.0) ----------
   arr: lời Shin lúc tàu vào ga. parts: các chặng của ga, [tên, một câu mô tả, màn đầu, màn cuối, số phút], số màn theo CDKS_ACTS[n].steps.
   keep: đúc kết cuối ga. k: 3 điều chính, do: việc trong tuần này, eng: điều rút ra từ chuyện kỹ thuật của ga.
   Ga mới có hoạt động thì thêm parts và keep cho ga đó. */
var CDKS_GA = {
  arr: {
    1: 'Ga đầu tiên ở Okinawa. Ở đây bạn trả lời: vì sao mình chọn Nhật?',
    2: 'Tỉnh Kagoshima là nơi phóng tàu Hayabusa2. Ở đây bạn tập tìm nguyên nhân một lỗi trong xưởng.',
    3: 'Kumamoto làm ra cảm biến ảnh cho điện thoại. Ở đây bạn thử làm người xét visa Kỹ sư.',
    4: 'Nagasaki có cần trục hơn 100 tuổi. Ở đây bạn tập đọc một lời mời làm việc.',
    5: 'Vùng này có hãng robot Yaskawa. Ở đây bạn thử một ngày làm kỹ sư.',
  },
  parts: {
    1: [['Vì sao bạn chọn Nhật', 'Kinh nghiệm, ngành và hai lý do chính', 1, 3, 3], ['Đường đến ngày bay', 'Năm bước, và bạn đang ở bước nào', 4, 4, 2], ['Năm năm tới', 'Đo mức độ rõ, viết lời nhắn, ký tên', 5, 6, 3]],
    2: [['Người lập trình 81 tuổi', 'Đoán tuổi, rồi xem clip', 1, 1, 3], ['Tìm nguyên nhân lỗi', 'Tự lọc số liệu trong xưởng', 2, 2, 3], ['Báo cáo Trưởng phòng', 'Ghép tin nhắn, viết vấn đề của bạn', 3, 4, 3]],
    3: [['Xét hồ sơ visa', 'Đóng dấu cho phép hoặc từ chối', 1, 3, 5], ['Hỏi công ty bằng tiếng Nhật', 'Đọc to 3 câu, rồi phỏng vấn thử', 4, 4, 4]],
    4: [['Kỹ sư nước ngoài trên báo Nhật', 'Phóng sự NHK và ba tin mới', 1, 2, 4], ['Lời mời làm việc và tiền lương', 'Tô dòng cần hỏi, tính tiền còn lại', 3, 4, 4], ['Ba điều hỏi trước khi ký', 'Lưu thành ảnh để mang theo', 5, 5, 2]],
    5: [['Một ngày làm việc', 'Sáu quyết định, bốn chỉ số, theo ngành của bạn', 1, 1, 4], ['Chỗ làm thật và tháng thứ ba', 'Kỹ sư của Esuhai kể, và một tình huống khó', 2, 3, 4], ['Sáu năm đầu của ngành bạn', 'Xem từng năm, rồi viết điều rút ra', 4, 5, 3]]
  },
  keep: {
    1: { k: ['Lý do đi Nhật phải là của bạn. Lúc nản, bạn cần nhớ lại lý do đó.', 'Từ hôm nay đến ngày bay có 5 bước. Bước tiếng Nhật dài nhất, nên bắt đầu từ bây giờ.', 'Chưa có kế hoạch 5 năm cũng không sao. Bạn sẽ viết xong ở cuối khóa.'], do: 'Kể hai lý do đi Nhật cho một người thân, rồi hỏi người đó nghĩ gì.', eng: 'Hãng Nippura tự làm keo để dán tấm acrylic dày 60 cm. Khi chưa có cách làm sẵn, kỹ sư phải tự tìm cách.' },
    2: { k: ['Nghe một lời giải thích, bạn kiểm tra bằng số liệu rồi mới tin.', 'So hai nhóm thì tách số liệu ra trước: ca nào, lô nào.', 'Báo cáo tốt có 3 phần: số liệu, điều đang đoán, giờ báo lại.'], do: 'Chọn một vấn đề ở trường hoặc chỗ làm, ghi số liệu trong 3 ngày.', eng: 'Mục tiêu của Hayabusa2 là 0,1 gam đất đá, thực tế mang về khoảng 5,4 gam. Mục tiêu có con số thì mới biết mình đạt hay chưa.' },
    3: { k: ['Visa Kỹ sư cần 4 điều: việc cần chuyên môn, khớp ngành học, lương ngang người Nhật, và công ty ổn định, có đủ việc kỹ thuật cho bạn.', 'Vẫn có thể ra hiện trường lúc đầu, nếu đó là đào tạo, có thời hạn và người Nhật mới vào cũng làm.', 'Khi phỏng vấn, bạn hỏi 3 điều: bao lâu, người Nhật có làm không, sau đó làm gì.'], do: 'Đọc to 3 câu hỏi công ty bằng tiếng Nhật, mỗi ngày 5 phút.', eng: 'Sony chuyển dây dẫn ra phía sau cảm biến, nên ánh sáng vào nhiều hơn. Có khi chỉ đổi cách sắp xếp là giải được bài toán.' },
    4: { k: ['Cùng một loại visa, công việc có thể rất khác nhau. Bạn cần xem việc cụ thể.', 'Chỗ nào chưa rõ thì hỏi trước khi ký. Cách công ty trả lời cho bạn biết nhiều điều.', 'Lương ghi trên giấy khác với tiền nhận về. Tính số còn lại trước khi hứa gửi về nhà bao nhiêu.'], do: 'Nhờ một người bạn đóng vai công ty, tập hỏi 3 điều cần hỏi trước khi ký.', eng: 'Cần trục ở Nagasaki được hạ xuống để kiểm tra trước khi tính cách giữ gìn. Kỹ sư kiểm tra trước, không đợi đến lúc hỏng.' },
    5: { k: ['Việc nào cũng có cái được và cái mất. Bạn cần biết mình muốn giữ điều gì.', 'Ở lại phụ đồng nghiệp giúp bạn học nghề nhanh. Nhưng bạn cần hỏi rõ: giờ đó có tính lương làm thêm không?', 'Muốn được giao việc khó hơn, bạn vừa làm chắc việc đang có, vừa nói rõ mong muốn.'], do: 'Mỗi tối, ghi một việc làm tốt và một việc muốn làm khác đi.', eng: 'Hãng Yaskawa làm động cơ điện từ năm 1915, đến năm 1977 mới bán robot chạy điện. Hãng làm robot dựa trên nghề mình đã giỏi.' }
  }
};
