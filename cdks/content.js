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
var CDKS_VER = '0.35.0';
var CDKS_AT = '17:00, 29/12/2026'; /* ngày giờ cập nhật, hiện ở cuối trang chính; đổi cùng lúc với CDKS_VER */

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
  askName: 'Chào bạn, mình là Shin. Bạn tên là gì?',
  soon: 'Đang làm'
};

/* hướng dẫn học ở lần đầu mở khóa: [phần được làm sáng, lời của Shin] */
var CDKS_TOUR = [
  ['#tkf0', 'Chào [Tên]! Đây là Vé hành trình của bạn. Bấm nút vàng để học tiếp, hoặc bấm vào vé để xem mặt sau.'],
  ['#nb', 'Khóa học có 19 ga, đi từ Okinawa đến Sapporo. Bạn bấm vào một vùng để phóng to, rồi bấm vào ga để ghé thăm.'],
  ['#lst .cur', 'Mỗi ga có Khởi động, vài chặng ngắn và Đúc kết. Bạn học xong ga này thì ga sau sẽ mở.'],
  ['.nv a[href="#/so"]', 'Bài bạn làm nằm trong Sổ tay. Bạn có thể nghỉ giữa chừng, lần sau mở ra là học tiếp được ngay.']
];

var CDKS_SUBS = {
  vi: 'Muốn xem phụ đề tiếng Việt, bạn bấm nút bánh răng trên clip, chọn Phụ đề, Dịch tự động, rồi Tiếng Việt.'
};

/* tl: 5 việc trên timeline ở ga 5, theo Tikme: 1 việc trước khi bay, 2 việc ở năm 1 đến 3, 2 việc ở năm 4 đến 6 */
var CDKS_FIELDS = [
  { v: 'xd', pic: 'crane', t: 'Xây dựng, kiến trúc, điện nặng', a: 'Đọc bản vẽ, lập tiến độ, học về an toàn ở công trường', b: 'Phụ trách một công trình nhỏ', la: '20–30 man/tháng', lb: '4,5–5,5 triệu yên/năm', tl: ['Học tiếng Nhật đến N3, ôn chuyên ngành xây dựng', 'Đọc bản vẽ, lập tiến độ cùng kỹ sư Nhật', 'Học về an toàn ở công trường', 'Đạt N2, thi chứng chỉ quản lý thi công cấp 2', 'Phụ trách một công trình nhỏ'] },
  { v: 'cd', pic: 'bridge', t: 'Cầu đường, hạ tầng', a: 'Đo đạc, làm hồ sơ chất lượng, theo dõi tiến độ', b: 'Phụ trách một hạng mục hoặc gói thầu nhỏ', tl: ['Học tiếng Nhật đến N3, tập đọc bản vẽ công trình', 'Đo đạc, theo dõi tiến độ cùng kỹ sư Nhật', 'Lập hồ sơ chất lượng, học cách báo cáo', 'Đạt N2, thi chứng chỉ quốc gia cấp 2', 'Phụ trách một hạng mục hoặc gói thầu nhỏ'] },
  { v: 'ck', pic: 'gear', t: 'Cơ khí', a: 'Đọc bản vẽ, phụ làm bản vẽ gia công, kiểm tra chất lượng', b: 'Thiết kế bằng CAD/CAM', tl: ['Học tiếng Nhật đến N3, tập đọc bản vẽ kỹ thuật', 'Phụ làm bản vẽ gia công cùng kỹ sư Nhật', 'Tham gia kiểm tra chất lượng sản phẩm', 'Đạt N2, học thiết kế CAD/CAM', 'Tham gia thiết kế cải tiến'] },
  { v: 'dt', pic: 'chip', t: 'Điện, điện tử, điện nhẹ', a: 'Đọc sơ đồ mạch, kiểm tra và phân tích linh kiện', b: 'Thiết kế mạch cơ bản', tl: ['Học tiếng Nhật đến N3, tập đọc sơ đồ mạch', 'Phụ kiểm tra, phân tích linh kiện cùng kỹ sư Nhật', 'Làm quen với quy trình thiết kế mạch', 'Đạt N2, học thiết kế mạch', 'Tham gia dự án cải tiến sản phẩm'] },
  { v: 'nh', pic: 'aircon', t: 'Kỹ thuật nhiệt', a: 'Tính công suất, chọn máy, theo dõi lắp đặt và chạy thử', b: 'Tự phụ trách phần điều hòa, làm lạnh của một công trình', tl: ['Học tiếng Nhật đến N3, tập đọc bản vẽ thiết bị', 'Tính công suất, chọn máy cùng kỹ sư Nhật', 'Theo dõi lắp đặt và chạy thử', 'Đạt N2, thi chứng chỉ quốc gia của ngành', 'Tự phụ trách phần điều hòa, làm lạnh của một công trình'] },
  { v: 'mt', pic: 'water', t: 'Môi trường', a: 'Vận hành trạm xử lý, lấy mẫu, ghi nhật ký', b: 'Làm kỹ sư chính và thi chứng chỉ quản lý ô nhiễm', tl: ['Học tiếng Nhật đến N3, ôn cách phân tích mẫu', 'Vận hành trạm xử lý, lấy mẫu cùng kỹ sư Nhật', 'Ghi nhật ký, học cách báo cáo cơ quan quản lý', 'Đạt N2, thi chứng chỉ quản lý ô nhiễm', 'Phụ trách một hệ thống xử lý'] },
  { v: 'rd', pic: 'flask', t: 'Nghiên cứu, phát triển', a: 'Chạy thử nghiệm, dùng thiết bị phân tích', b: 'Có đề tài nghiên cứu của riêng mình', tl: ['Học tiếng Nhật đến N3, tập viết báo cáo kỹ thuật', 'Chạy thử nghiệm cùng kỹ sư Nhật', 'Dùng thiết bị phân tích, ghi chép đúng chuẩn', 'Đạt N2, thi chứng chỉ quản lý chất lượng', 'Tự phụ trách một đề tài cải tiến'] },
  { v: 'it', pic: 'code', t: 'IT', a: 'Phát triển và bảo trì hệ thống', b: 'Tìm hiểu yêu cầu của khách hàng và đề xuất giải pháp', tl: ['Học tiếng Nhật đến N3, ôn kiến thức nền lập trình', 'Phát triển, bảo trì hệ thống cùng kỹ sư Nhật', 'Học quy trình làm việc của công ty Nhật', 'Đạt N2, tham gia phân tích quy trình kinh doanh', 'Đề xuất giải pháp công nghệ cho công ty'] }
];

/* ga 5: một ngày làm việc, ba nơi (viết lại ở 0.27.0). by: ngành nào vào nơi nào.
   Mỗi tình huống: h = giờ, n = tên ngắn, t = chuyện xảy ra, b = cách hợp lý nhất (đếm từ 0), y = vì sao nên làm vậy, o = 3 cách.
   Mỗi cách: t = làm gì, p = điều đang được ưu tiên (a làm chắc chắn, n làm cho nhanh, h học hỏi, s giữ sức), r = vì sao chưa nên. */
var CDKS_DAY21 = { h: 21, n: 'gia đình gọi điện', bg: 'night', sc: [['phone', 118, 14, 1.75], ['moon', 40, 30, 1.1], ['docpen', 232, 48, 1.1]], t: 'Gia đình gọi điện đúng lúc bạn đang mệt và hơi nản.', b: 1,
      y: 'Nói ra thì bạn thấy nhẹ người hơn. Kể thêm một việc làm được thì ở nhà cũng đỡ lo.', o: [
        { t: 'Nói là mọi chuyện vẫn ổn', p: 'a', r: 'Gia đình yên tâm. Nhưng lần nào bạn cũng nói vậy thì lúc khó khăn thật, không ai biết để giúp bạn.' },
        { t: 'Nói là hôm nay mình mệt, rồi kể một việc mình làm được', p: 's' },
        { t: 'Không nghe máy, ngồi học bài tiếp', p: 'h', r: 'Gọi không được thì ở nhà càng lo. Bạn nghe máy 5 phút, hoặc nhắn một tin hẹn giờ gọi lại nhé.' } ] };
var CDKS_DAY = {
  by: { xd: 'ct', cd: 'ct', nh: 'ct', ck: 'xg', dt: 'xg', mt: 'xg', rd: 'xg', it: 'vp' },
  /* ngành có việc khác với tình huống chung thì đổi từ, chỉ ở đúng nơi làm việc của ngành đó */
  byf: {
    nh: { ct: [
      ['chụp ảnh cốt thép trước khi đổ bê tông', 'chụp ảnh đường ống trước khi thợ đóng trần'], ['Đổ bê tông xong thì chỗ đó không sửa được nữa.', 'Đóng trần xong thì muốn sửa phải tháo trần ra.'], ['chiều nay bê tông đã đổ rồi, không sửa được nữa', 'chiều nay trần đã đóng rồi, muốn sửa phải tháo ra'],
      ['đội làm thép', 'đội lắp ống'], ['một phần ba khối bê tông chưa đổ xong', 'một phần ba số máy trên mái chưa lắp xong'], ['"digger"', '"aircon"']] },
    mt: { xg: [
      ['đo 50 chi tiết', 'đo 50 mẫu nước'], ['"caliper"', '"flask"'], ['"jig"', '"water"'], ['"micro"', '"water"'],
      ['Có một chi tiết lệch 0,02 mm, đúng bằng mức tối đa cho phép.', 'Nước sau xử lý có một chỉ số đúng bằng mức tối đa cho phép.'], ['Đo thêm vài cái liền sau', 'Đo thêm vài mẫu liền sau'], ['nên chưa phải hàng lỗi', 'nên nước vẫn đạt'], ['máy đang lệch dần', 'trạm đang xử lý kém dần'],
      ['Theo bản vẽ thì bạn làm đúng.', 'Theo quy định thì bạn làm đúng.'], ['những cái sau sẽ bị lỗi', 'nước sau đó sẽ vượt mức'], ['Tự chỉnh lại máy cho chuẩn', 'Tự chỉnh lại lượng hóa chất'], ['tự chỉnh máy thì rất nguy hiểm, và có thể làm máy lệch thêm', 'tự chỉnh hóa chất thì rất nguy hiểm, và có thể làm nước kém hơn'],
      ['nhóm lắp đồ gá', 'nhóm rửa bể lọc']] },
    rd: { xg: [
      ['đo 50 chi tiết', 'đo 50 mẫu thử'], ['"caliper"', '"flask"'], ['"jig"', '"flask"'],
      ['Có một chi tiết lệch 0,02 mm, đúng bằng mức tối đa cho phép.', 'Có một mẫu thử lệch 0,02 mm, đúng bằng mức tối đa cho phép.'], ['Đo thêm vài cái liền sau', 'Đo thêm vài mẫu liền sau'], ['nên chưa phải hàng lỗi', 'nên kết quả vẫn dùng được'], ['máy đang lệch dần', 'máy đo đang lệch dần'],
      ['Theo bản vẽ thì bạn làm đúng.', 'Theo quy định thì bạn làm đúng.'], ['những cái sau sẽ bị lỗi', 'những mẫu sau sẽ bị sai'], ['Tự chỉnh lại máy cho chuẩn', 'Tự chỉnh lại máy đo cho chuẩn'], ['tự chỉnh máy thì rất nguy hiểm, và có thể làm máy lệch thêm', 'tự chỉnh máy thì kết quả của người khác cũng có thể bị sai theo'],
      ['nhóm lắp đồ gá', 'nhóm chuẩn bị mẫu cho ngày mai']] }
  },
  ct: { t: 'Công trường', pic: 'crane', slots: [
    { h: 8, n: 'họp đầu ngày', bg: 'day', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['crane', 226, 30, 1.5]], t: 'Chỉ huy công trường nói nhanh 4 điểm về an toàn. Bạn chỉ nghe rõ 2 điểm.', b: 1,
      y: 'Nhắc lại thì chỉ huy biết bạn hiểu đến đâu và sửa ngay cho bạn. Việc an toàn thì phải rõ rồi mới vào làm.', o: [
      { t: 'Xem hình trên bảng an toàn rồi tự đoán', p: 'n', r: 'Điểm mới thay đổi sáng nay chưa có trên bảng. Đoán sai thì bạn và người khác có thể bị thương.' },
      { t: 'Họp xong, nhắc lại 4 điểm để chỉ huy sửa cho', p: 'a' },
      { t: 'Vào làm trước, nhìn mọi người để học theo', p: 'h', r: 'Nhìn mọi người thì học được cách làm, nhưng bạn không biết hôm nay có chỗ nào cấm vào.' } ] },
    { h: 10, n: 'chụp ảnh kiểm tra', bg: 'day', sc: [['blueprint', 92, 12, 1.9], ['caliper', 10, 60, 1.1], ['phone', 246, 56, 1]], t: 'Bạn chụp ảnh cốt thép trước khi đổ bê tông, và thấy một chỗ không giống bản vẽ.', b: 0,
      y: 'Đổ bê tông xong thì chỗ đó không sửa được nữa. Bạn báo ngay, kèm ảnh và số đo, để chỉ huy quyết định.', o: [
      { t: 'Báo chỉ huy đến xem ngay', p: 'a' },
      { t: 'Nhờ đội làm thép chỉnh lại luôn cho nhanh', p: 'n', r: 'Bạn chưa hỏi chỉ huy mà đã giao việc cho đội khác. Nếu chỉnh sai thì không ai biết để kiểm tra lại.' },
      { t: 'Ghi lại số đo, tối về tự tìm hiểu thêm', p: 'h', r: 'Tự tìm hiểu là tốt, nhưng chiều nay bê tông đã đổ rồi, không sửa được nữa.' } ] },
    { h: 12, n: 'nghỉ trưa', bg: 'food', sc: [['bento', 104, 24, 1.75], ['water', 16, 34, 1], ['calendar', 246, 46, .95]], t: 'Ngoài trời đang 33 độ. Bạn được nghỉ một tiếng, 13 giờ có cuộc họp với các đội thi công.', b: 2,
      y: 'Trời nóng thì nghỉ đúng giờ cũng là giữ an toàn. Trước giờ họp 10 phút, bạn xem lại bản vẽ là kịp.', o: [
      { t: 'Xem bản vẽ suốt giờ nghỉ để vào họp cho chắc', p: 'h', r: 'Trưa không nghỉ mà chiều lại làm ngoài nắng thì rất dễ bị say nắng.' },
      { t: 'Ăn nhanh rồi làm tiếp việc buổi sáng', p: 'n', r: 'Việc xong sớm hơn một chút, nhưng làm liền cả ngày ngoài nắng thì rất dễ kiệt sức.' },
      { t: 'Ăn trưa, uống nước, nghỉ ở phòng mát', p: 's' } ] },
    { h: 15, n: 'trời sắp mưa', bg: 'dusk', sc: [['digger', 88, 26, 1.8], ['water', 16, 14, 1], ['phone', 246, 54, 1]], t: 'Trời sắp mưa mà còn một phần ba khối bê tông chưa đổ xong. Chỉ huy thì đang nghe điện thoại.', b: 1,
      y: 'Chỉ huy là người quyết định. Bạn có sẵn thông tin và 2 cách thì chỉ huy quyết định được ngay.', o: [
      { t: 'Bảo cả đội làm nhanh hơn cho kịp', p: 'n', r: 'Làm vội thì dễ bị lỗi, mà bạn cũng chưa có quyền quyết định việc này.' },
      { t: 'Xem dự báo mưa, rồi báo chỉ huy kèm 2 cách xử lý', p: 'h' },
      { t: 'Đứng chờ chỉ huy nghe điện thoại xong rồi hỏi', p: 'a', r: 'Bạn không làm sai gì, nhưng trời mưa thì không chờ. Khi gấp, bạn viết ra giấy rồi đưa cho chỉ huy xem.' } ] },
    { h: 17, n: 'hết giờ làm', bg: 'dusk', sc: [['docpen', 96, 22, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Bạn còn 60 tấm ảnh công trường chưa sắp xếp. 18 giờ 30 bạn có lớp tiếng Nhật.', b: 1,
      y: 'Chỉ huy biết việc đang đến đâu và khi nào xong nên yên tâm. Bạn vẫn giữ được buổi học.', o: [
      { t: 'Ở lại làm cho xong hết, nghỉ học một buổi', p: 'n', r: 'Lần nào cũng nghỉ học thì tiếng Nhật không lên được. Muốn ở lại làm thêm, bạn cũng cần cấp trên đồng ý trước.' },
      { t: 'Báo chỉ huy phần còn lại, hẹn giờ xong vào sáng mai, rồi đi học', p: 'h' },
      { t: 'Về luôn, sáng mai làm tiếp', p: 's', r: 'Sáng mai chỉ huy hỏi ảnh thì chưa có. Việc chưa xong thì bạn báo một câu trước khi về nhé.' } ] },
    CDKS_DAY21
  ] },
  xg: { t: 'Xưởng, nhà máy', pic: 'factory', slots: [
    { h: 8, n: 'họp đầu ngày', bg: 'shop', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['gear', 236, 66, 1]], t: 'Leader giao 4 việc. Bạn nghe rõ 2 việc, còn 2 việc thì không chắc.', b: 2,
      y: 'Leader biết bạn hiểu đến đâu và sửa ngay cho bạn. Chỉ mất một phút mà cả ngày không làm nhầm việc.', o: [
        { t: 'Làm trước 2 việc đã nghe rõ, rồi hỏi sau', p: 'n', r: 'Nếu việc bạn không nghe kịp lại là việc gấp thì lúc biết ra đã muộn.' },
        { t: 'Gật đầu, rồi về chỗ tự tra từ để đoán', p: 'h', r: 'Tra từ thì tốt, nhưng bạn vẫn có thể đoán sai. Thấy bạn gật đầu, leader nghĩ là bạn đã hiểu hết.' },
        { t: 'Họp xong, nhắc lại 4 việc để leader sửa cho', p: 'a' } ] },
      { h: 10, n: 'làm việc được giao', bg: 'shop', sc: [['caliper', 88, 12, 2.1], ['jig', 8, 66, 1], ['docok', 252, 62, 1]], t: 'Bạn được giao đo 50 chi tiết. Bạn biết một cách đo nhanh hơn cách trong quy trình.', b: 0,
        y: 'Có quy trình thì ai đo cũng ra kết quả giống nhau. Bạn làm đúng trước, đề xuất sau. Leader đồng ý thì mới đổi cách làm.', o: [
        { t: 'Đo đúng quy trình, xong rồi đề xuất cách mới với leader', p: 'h' },
        { t: 'Đo luôn bằng cách nhanh hơn', p: 'n', r: 'Bạn xong sớm. Nhưng nếu kết quả bị sai thì không ai biết lỗi nằm ở đâu, vì bạn đã làm khác quy trình.' },
        { t: 'Đo đúng quy trình, không nói gì', p: 'a', r: 'Bạn làm đúng, nhưng công ty không biết là có cách tốt hơn. Làm xong, bạn nên nói với leader nhé.' } ] },
      { h: 12, n: 'nghỉ trưa', bg: 'food', sc: [['bento', 104, 24, 1.75], ['moon', 16, 14, .8], ['calendar', 246, 46, .95]], t: 'Tối qua bạn chỉ ngủ 5 tiếng. Bạn được nghỉ 45 phút, 13 giờ lại có cuộc họp.', b: 1,
        y: 'Đang thiếu ngủ thì chợp mắt một lúc giúp bạn tỉnh táo khi họp và khi đứng máy. Tài liệu thì bạn xem lại 5 phút trước giờ họp.', o: [
        { t: 'Tra từ mới trong tài liệu suốt giờ nghỉ', p: 'h', r: 'Đang thiếu ngủ mà không nghỉ thì vào họp khó tập trung. Buổi chiều đứng máy cũng dễ xảy ra tai nạn.' },
        { t: 'Ăn xong rồi ngủ 15 phút', p: 's' },
        { t: 'Ăn thật nhanh rồi vào làm tiếp cho kịp', p: 'n', r: 'Mệt mà vẫn làm thì vừa chậm vừa dễ sai. Giờ nghỉ là để bạn nghỉ.' } ] },
      { h: 15, n: 'số đo sát mức cho phép', bg: 'shop', sc: [['micro', 96, 8, 1.9], ['stop', 22, 60, .9], ['phone', 244, 54, 1]], t: 'Có một chi tiết lệch 0,02 mm, đúng bằng mức tối đa cho phép. Leader đang họp.', b: 2,
        y: 'Vẫn trong mức cho phép nên chưa phải hàng lỗi. Nhưng đây có thể là dấu hiệu máy đang lệch dần. Có thêm số đo, leader quyết định được ngay.', o: [
        { t: 'Cho qua, vì vẫn trong mức cho phép', p: 'n', r: 'Theo bản vẽ thì bạn làm đúng. Nhưng nếu máy đang lệch dần thì những cái sau sẽ bị lỗi mà không ai biết.' },
        { t: 'Tự chỉnh lại máy cho chuẩn', p: 'h', r: 'Chưa được giao mà tự chỉnh máy thì rất nguy hiểm, và có thể làm máy lệch thêm. Thấy bất thường thì bạn báo trước đã.' },
        { t: 'Đo thêm vài cái liền sau, rồi báo leader kèm số đo', p: 'a' } ] },
      { h: 17, n: 'hết giờ làm', bg: 'dusk', sc: [['jig', 96, 24, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Hết giờ làm, nhưng nhóm lắp đồ gá đang thiếu một người. 18 giờ 30 bạn có lớp tiếng Nhật.', b: 2,
        y: 'Bạn cho thấy mình sẵn sàng giúp mà vẫn giữ được buổi học. Leader đồng ý cho ở lại thì giờ đó mới được tính là làm thêm.', o: [
        { t: 'Ở lại phụ đến khi xong, nghỉ học một buổi', p: 'n', r: 'Lần nào cũng nghỉ học thì tiếng Nhật không lên được. Bạn cũng cần hỏi leader trước khi ở lại.' },
        { t: 'Chào mọi người rồi về luôn', p: 's', r: 'Hết giờ thì bạn được về, không có gì sai. Nhưng hỏi thăm một câu thì mọi người biết là bạn có để ý đến nhóm.' },
        { t: 'Hỏi leader có cần mình phụ không, và nói rõ 18 giờ phải đi học', p: 'h' } ] },
    CDKS_DAY21
  ] },
  vp: { t: 'Văn phòng kỹ thuật', pic: 'laptop', slots: [
    { h: 9, n: 'họp đầu ngày', bg: 'day', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['laptop', 240, 62, 1]], t: 'Trưởng nhóm đổi thứ tự 3 việc của bạn. Bạn không chắc giờ phải làm việc nào trước.', b: 0,
      y: 'Bạn viết sẵn thứ tự mình hiểu thì trưởng nhóm chỉ cần trả lời đúng hay sai. Có tin nhắn thì sau này cũng dễ xem lại.', o: [
      { t: 'Nhắn trưởng nhóm: “Em hiểu thứ tự thế này có đúng không ạ?”', p: 'a' },
      { t: 'Làm trước việc mình thấy dễ nhất', p: 'n', r: 'Nếu việc gấp lại là việc khác thì lúc biết ra đã muộn.' },
      { t: 'Mượn ghi chép của đồng nghiệp rồi tự suy ra', p: 'h', r: 'Ghi chép của người khác cũng có thể thiếu. Hỏi thẳng trưởng nhóm thì chỉ mất một phút.' } ] },
    { h: 10, n: 'kiểm tra chéo', bg: 'day', sc: [['pc', 96, 14, 1.9], ['magnify', 14, 60, 1.1], ['docok', 250, 60, 1]], t: 'Bạn kiểm tra phần việc của một đồng nghiệp vào trước bạn 5 năm, và thấy một chỗ hình như sai.', b: 1,
      y: 'Có kết quả trong tay thì dễ nói chuyện hơn. Bạn nên hỏi, đừng nói thẳng là sai, vì cũng có thể bạn hiểu chưa đủ.', o: [
      { t: 'Ghi vào sổ, chờ gặp thêm vài lần nữa', p: 'a', r: 'Bạn tránh được chuyện nói nhầm. Nhưng nếu chỗ đó sai thật thì lỗi sẽ đến tận tay khách hàng.' },
      { t: 'Tự thử lại, rồi hỏi người đó kèm kết quả', p: 'h' },
      { t: 'Sửa luôn cho nhanh', p: 'n', r: 'Người đó không biết phần của mình đã bị sửa. Nếu bạn hiểu chưa đúng thì chỗ đúng lại thành sai.' } ] },
    { h: 12, n: 'nghỉ trưa', bg: 'food', sc: [['bento', 104, 24, 1.75], ['phone', 16, 34, 1], ['calendar', 246, 46, .95]], t: 'Bạn được nghỉ một tiếng. 13 giờ có cuộc họp với khách hàng.', b: 2,
      y: 'Mắt và đầu được nghỉ thì vào họp bạn tỉnh táo hơn. Mười phút xem lại tài liệu là đủ để nhớ ý chính.', o: [
      { t: 'Vừa ăn vừa trả lời cho hết email', p: 'n', r: 'Làm cả giờ nghỉ thì đến chiều bạn dễ mất tập trung, đúng lúc họp với khách hàng.' },
      { t: 'Đọc tài liệu suốt một tiếng', p: 'h', r: 'Bạn nắm tài liệu kỹ hơn, nhưng nhìn màn hình cả ngày không nghỉ thì đến giờ họp sẽ rất mỏi.' },
      { t: 'Ăn trưa, đi bộ một lúc, 10 phút cuối xem lại tài liệu', p: 's' } ] },
    { h: 15, n: 'họp với khách hàng', bg: 'day', sc: [['doc', 100, 12, 1.8], ['talk', 14, 56, 1.1], ['office', 236, 40, 1.2]], t: 'Khách hàng nói phần bạn làm không giống điều họ muốn. Trong tài liệu có một câu hiểu kiểu nào cũng được.', b: 1,
      y: 'Sửa lại thì tốn thời gian và chi phí, nên trưởng nhóm cần biết trước. Hỏi rõ rồi sửa luôn câu đó trong tài liệu thì lần sau không nhầm nữa.', o: [
      { t: 'Đồng ý sửa ngay theo ý khách hàng', p: 'n', r: 'Khách hàng vui lúc đó, nhưng chưa ai trong nhóm đồng ý. Câu dễ nhầm vẫn còn trong tài liệu, nên lần sau lại nhầm tiếp.' },
      { t: 'Xin phép kiểm tra lại, báo trưởng nhóm, rồi cùng hỏi rõ ý khách hàng', p: 'a' },
      { t: 'Giải thích là mình đã làm đúng theo tài liệu', p: 'h', r: 'Khách hàng dễ nghĩ là bạn đang đổ lỗi cho họ. Trước hết, bạn hỏi xem họ thật sự muốn gì nhé.' } ] },
    { h: 17, n: 'hết giờ làm', bg: 'dusk', sc: [['laptop', 96, 22, 1.8], ['jp', 14, 26, 1], ['exit', 240, 48, 1.05]], t: 'Một đồng nghiệp chưa tìm ra lỗi mà sáng mai phải giao hàng. 18 giờ 30 bạn có lớp tiếng Nhật.', b: 1,
      y: 'Hai người cùng xem thì dễ thấy lỗi hơn, mà bạn vẫn giữ được buổi học. Nói rõ giờ từ đầu thì không ai phải chờ.', o: [
      { t: 'Về luôn, vì không phải việc của mình', p: 's', r: 'Hết giờ thì bạn được về, không có gì sai. Nhưng hỏi thăm một câu thì lần sau bạn cần, mọi người cũng sẵn lòng giúp.' },
      { t: 'Hỏi có cần mình xem cùng không, và nói rõ 18 giờ phải đi học', p: 'h' },
      { t: 'Ở lại đến khi tìm ra lỗi, nghỉ học một buổi', p: 'n', r: 'Lần nào cũng nghỉ học thì tiếng Nhật không lên được. Bạn cũng cần hỏi trưởng nhóm trước khi ở lại.' } ] },
    CDKS_DAY21
  ] }
};

var CDKS_ACTS = {

  /* ===================== 1 · Làm quen ===================== */
  1: {
    t: 'Mục tiêu của bạn', sub: 'Vì sao bạn chọn Nhật, và từ giờ đến lúc bay còn bao nhiêu việc?', min: 8, lv: 'Làm quen',
    steps: [
      { k: 'read', h: 'Chào [Tên]!', p: 'Trước khi bắt đầu, bạn xem qua cách học khóa này nhé.',
        rows: [['calendar', 'Mỗi lần một chặng', 'Phần lớn các chặng chỉ mất 2 đến 5 phút, nên bạn học lúc chờ xe hay trước khi ngủ đều được. Dừng giữa chừng thì bài làm vẫn được lưu.'], ['bulb', 'Cuối ga, chọn một điều', 'Bạn chọn một điều để áp dụng ngay trong tuần.'], ['doc', 'Chuẩn bị trước khi đến lớp', 'Có 13 ga cho bạn điền sẵn một trang để mang lên lớp.']],
        note: 'Những câu hỏi về bạn thì không có đúng sai, bạn chỉ cần nói được lý do. Đến ga 19, bạn sẽ có kế hoạch 5 năm gọn trong 1 trang.' },
      { k: 'profile', key: 'pf', h: 'Bạn đã đi làm bao lâu rồi?', p: 'Mình hỏi để chọn tình huống trong khóa cho hợp với bạn.', need: 'Bạn chọn kinh nghiệm và ngành của mình nhé.', fl: 'Ngành của bạn',
        opts: [
          { v: 'new', pic: 'cap', t: 'Mới tốt nghiệp', rep: 'Bạn chưa đi làm nên chưa có gì để so sánh. Vì vậy, bạn hãy đọc kỹ những câu chuyện của người thật trong khóa nhé.' },
          { v: 'y2', pic: 'laptop', t: 'Đi làm 1–2 năm', rep: 'Bạn đã từng đi làm, nên khóa học sẽ có nhiều chỗ để bạn so sánh với công ty Nhật.' },
          { v: 'y4', pic: 'blueprint', t: 'Đi làm từ 3 năm', rep: 'Khi sang Nhật, có thể công ty chưa tính đến kinh nghiệm này ngay. Ở ga 5 có một tình huống nói về chuyện này.' },
          { v: 'lead', pic: 'team', t: 'Từng là Teamleader', rep: 'Bạn đã quen giao việc cho người khác. Nhưng thời gian đầu ở Nhật, bạn sẽ là người được giao việc. Ở ga 5 có một tình huống nói về chuyện này.' }
        ] },
      { k: 'stamp', key: 'why', max: 2, h: 'Hai lý do lớn nhất khiến bạn chọn Nhật là gì?', p: 'Bạn chọn 2 lý do mà nếu thiếu thì bạn sẽ không đi nữa.', need: 'Bạn chọn đủ 2 lý do nhé.',
        opts: [
          { v: 'nganh', pic: 'gear', t: 'Được làm đúng ngành', rep: 'Vậy bạn cần biết việc như thế nào thì được tính là đúng ngành. Ga 3 sẽ nói kỹ phần này.' },
          { v: 'kythuat', pic: 'robot', t: 'Học công nghệ Nhật', rep: 'Vậy khi chọn công ty, bạn hãy để ý xem ai sẽ dạy việc cho mình. Điều này quan trọng hơn tên tuổi công ty.' },
          { v: 'tien', pic: 'coins', t: 'Thu nhập cao hơn', rep: 'Lương kỹ sư mới vào nghề ở các công ty không chênh nhau nhiều. Từ năm thứ 4 trở đi mới khác nhau rõ, tùy vào việc bạn làm được.' },
          { v: 'dai', pic: 'house', t: 'Sống lâu dài ở Nhật', rep: 'Khi bạn gia hạn visa, công việc và thu nhập của bạn sẽ được xem xét. Khi xin vĩnh trú thì còn xét thêm tiếng Nhật.' },
          { v: 've', pic: 'plane', t: 'Tích lũy vốn và tay nghề rồi về nước', rep: 'Anh Hoàng Văn Thiệu cũng đi theo hướng này. Bạn sẽ gặp anh ở ga 12.' },
          { v: 'nha', pic: 'family', t: 'Lo cho gia đình', rep: 'Bạn nên tính trước mỗi tháng gửi về nhà bao nhiêu và giữ lại bao nhiêu để đi học.' },
          { v: 'doi', pic: 'swap', t: 'Muốn thay đổi môi trường', rep: 'Bạn nên viết rõ mình muốn tránh điều gì ở chỗ cũ, vì sang nước khác chưa chắc bạn đã tránh được điều đó.' },
          { v: 'khac', pic: 'pen', t: 'Lý do khác', own: 1, rep: 'Bạn viết càng cụ thể thì sau này càng dễ chọn công ty.' }
        ] },
      { k: 'road', key: 'road', h: 'Từ hôm nay đến ngày bay', p: 'Bạn sẽ đi phỏng vấn ở Việt Nam, đậu rồi mới sang Nhật làm việc. Hiện giờ tiếng Nhật của bạn đến đâu rồi?', need: 'Bạn chọn trình độ tiếng Nhật hiện tại và bước mà bạn thấy khó nhất nhé.',
        /* m: [ít nhất, nhiều nhất] số tháng đào tạo theo Tikme; at = bước bạn đang đứng */
        opts: [{ v: 'n0', t: 'Mới bắt đầu', m: [12, 18], at: 0 }, { v: 'n4', t: 'Khoảng N4', m: [8, 12], at: 0 }, { v: 'n3', t: 'Đã có N3', d: 'và đã có kinh nghiệm đi làm', m: [4, 6], at: 1 }],
        stops: [
          ['jp', 'Học tiếng Nhật đến N3', 'Phần lớn công ty muốn tuyển kỹ sư có tiếng Nhật từ N3 trở lên. Đây là bước mất nhiều thời gian nhất.', 'Đến ga 9, bạn sẽ tính được mình còn phải học bao nhiêu giờ nữa.'],
          ['blueprint', 'Học tiếng Nhật và kỹ thuật chuyên ngành', 'Bạn học từ chuyên ngành, cách đọc bản vẽ theo tiêu chuẩn Nhật (JIS), vẽ CAD, giữ xưởng gọn và sạch (5S), và cải tiến từng chút một (kaizen).', 'Đến ga 11, bạn sẽ được tập nghe những câu người Nhật hay nói ở chỗ làm.'],
          ['talk', 'Làm CV và đi phỏng vấn', 'Công ty sẽ hỏi về những việc bạn đã làm, và để ý xem bạn trả lời thế nào.', 'Đến ga 13, bạn sẽ tập tự giới thiệu và thu âm lại để nghe thử.'],
          ['docpen', 'Nhận lời mời làm việc và xin visa', 'Bạn đọc kỹ hợp đồng rồi mới ký. Sau đó công ty nộp hồ sơ xin visa ở Nhật, còn bạn chuẩn bị giấy tờ của mình.', 'Ga 3 và ga 4 sẽ giúp bạn chuẩn bị cho bước này.'],
          ['plane', 'Bay sang Nhật', 'Đây là lúc bạn bắt đầu đi làm, và kế hoạch 5 năm của bạn cũng bắt đầu từ đây.', 'Đến ga 5, bạn sẽ được thử một ngày đi làm ở Nhật.']
        ],
        ask: 'Bạn thấy bước nào sẽ khó nhất?', cap: 'Đây là thời gian đào tạo theo Tikme, chưa tính lúc chờ phỏng vấn và chờ visa. Bạn hỏi thêm Thầy Cô nhé.', tik: ['Chương trình Kỹ sư', 'https://tikme.com/chuong-trinh/ky-su', 'Nói kỹ hơn về chương trình và thời gian đào tạo.'] },
      { k: 'level', key: 'clear0', art: 'years', h: 'Bạn đã có kế hoạch 5 năm chưa?', p: 'Bạn bấm vào mức đúng với mình lúc này. Đến cuối khóa, mình sẽ hỏi lại.', need: 'Bạn chọn một mức nhé.',
        lv: ['Chưa nghĩ đến bao giờ', 'Có nghĩ rồi nhưng chưa viết ra', 'Biết sẽ làm ngành gì, nhưng chưa biết cụ thể là việc gì', 'Đã có mục tiêu cho 1 đến 2 năm đầu', 'Đã có mục tiêu cho cả 5 năm và biết cách tự kiểm tra'],
        rep: ['Không sao cả. Phần 1 sẽ cho bạn thông tin cần biết, sang Phần 2 bạn sẽ viết ra kế hoạch của mình.', 'Khi viết ra, bạn sẽ thấy ngay mình còn thiếu chỗ nào. Đến ga 8 bạn sẽ viết nhé.', 'Đến ga 5, bạn sẽ được xem từng năm kỹ sư ngành mình làm những việc gì.', 'Bạn đã đi trước nhiều người rồi. Hãy dùng khóa này để kiểm tra xem các mục tiêu đó có hợp lý không.', 'Tốt quá. Trong Phần 1, bạn thử tìm xem có thông tin nào khiến kế hoạch của mình phải thay đổi không nhé.'] },
      { k: 'sign', key: 'sign', h: 'Viết cho chính mình lúc nản', p: 'Nếu có lúc bạn muốn bỏ cuộc, bạn cần nhớ lại điều gì? Bạn viết 1 đến 3 câu rồi ký tên. Đến ga 12, bạn sẽ đọc lại lời nhắn này.', need: 'Bạn viết lời nhắn và ký tên nhé.',
        let: 'letter', nx: 'Cất lời nhắn', vow: 'Mình sẽ học hết khóa này và viết xong kế hoạch 5 năm.',
        reads: [{ t: '20 lần phỏng vấn của anh Hà Ngọc Bách', i: 'lan20', ia: 'Bảng 20 tờ kết quả phỏng vấn: 19 tờ trượt, một người vừa dán tờ thứ 20, đậu', m: 3,
          /* bài dạng trò chuyện: [câu hỏi của học viên, lời anh Bách lấy nguyên văn từ bài gốc (nhiều tin nhắn thì để trong một mảng), dòng kể thêm]. Không tự viết lời cho người thật */
          chat: { n: 'Anh Hà Ngọc Bách', r: 'Kỹ sư, cựu học viên lớp KS5', av: '212 34 40 40', l: [
            ['Hồi sinh viên, anh đã định đi Nhật chưa ạ?', ['Trong những năm học tại trường, mình chưa bao giờ nghĩ rằng sẽ chọn Nhật Bản, thậm chí là chưa được định hướng tương lai.', 'Khi gặp Esuhai tại Đà Nẵng, Bách nhận ra là mình chưa đủ kiến thức và mong muốn được học nhiều hơn nữa.', 'Đặc biệt, Nhật Bản là đất nước khá gần gũi với Việt Nam nên Bách quyết định chọn đây là điểm đến để bản thân được học hỏi.'], 'Lần đó, Esuhai tổ chức hội thảo việc làm Nhật Bản ở trường Bách khoa Đà Nẵng.'],
            ['Anh có bằng đại học rồi, chắc phỏng vấn dễ đậu lắm ạ?', ['Trước đây mình đã từng nghĩ bản thân tốt nghiệp đại học thì rất oai. Nhưng thực chất, bằng cấp chỉ là một điều kiện cần!', 'Bởi, có những việc mà người có bằng cấp lại không thể làm được mà những người không có bằng lại có thể làm tốt hơn, giỏi hơn.'], 'Anh Bách phỏng vấn 20 lần mới đậu, và học hơn 15 tháng.'],
            ['Trượt nhiều như vậy, có lúc nào anh muốn bỏ không ạ?', 'Đã có lúc mình từng rất nản chí, nản rất nhiều! Nhưng điều đó không có nghĩa là sẽ bỏ cuộc.', 'Trước khi bay, anh đã đậu N2. Nhờ vậy, sang Nhật anh có nhiều thời gian hơn để học chuyên môn.'],
            ['Anh khuyên em học tiếng Nhật thế nào ạ?', 'Rào cản ngôn ngữ luôn là yếu tố mà các bạn lo ngại. Cách khắc phục tốt nhất là đọc mỗi ngày, nói bất cứ khi nào có cơ hội.'],
            ['Sang Nhật rồi thì em luyện nói với ai ạ?', ['Ở Nhật bạn hãy cố gắng tham gia các trung tâm tiếng Nhật khi có thời gian rỗi.', 'Còn trong công việc thì tranh thủ những giờ giải lao để nói chuyện với đồng nghiệp, ban đầu là những câu chuyện về cuộc sống để quen với cách nói, cách phát âm và sau đó sẽ mạnh dạn hơn trong giao tiếp.']],
            ['Làm sao để người Nhật tin mình ạ?', 'Bạn hãy tạo niềm tin cho người Nhật bằng cách cố gắng hết mình.', 'Bài viết kể thêm: anh Bách thấy người trẻ thường sợ sai. Theo anh, cứ sai để biết cách sửa, nhưng đừng lặp lại một lỗi quá ba lần. Gặp vấn đề thì tìm nguyên nhân, rồi báo cáo cấp trên để tìm cách giải quyết.'],
            ['Còn học chuyên môn thì sao ạ?', 'Đặc biệt phải kiên trì và bản thân phải đề cao sự tự học vì mỗi người có một phương pháp học riêng, phải tự học mới biết chỗ nào chưa hiểu và đi hỏi người khác, từ đó mới phát triển chuyên môn tốt hơn.'],
            ['Vì sao anh quay về Việt Nam ạ?', 'Bản thân mình quan niệm đã đi phải trở về và khi về sẽ phải mang gì đó.', 'Sau 2,5 năm ở Nhật, anh về Việt Nam và giữ một vị trí chủ chốt ở chi nhánh Đà Nẵng của công ty Nhật. Anh cũng khuyến khích nhân viên của mình sang Nhật học.']] },
          q: 'Nếu trượt phỏng vấn 5 lần liên tiếp, đến lần thứ 6 bạn sẽ thay đổi điều gì?', s: ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html'] }] }
    ],
    saved: [['pf', 'Kinh nghiệm và ngành'], ['why', 'Hai lý do lớn nhất'], ['road', 'Đường đến ngày bay'], ['clear0', 'Kế hoạch 5 năm tới rõ đến đâu']],
    src: [['JP-MIRAI: các cách để có visa này', 'https://portal.jp-mirai.org/vi/work/s/highly-skilled-hr/how-to-get-esi'], ['Tikme: chương trình Kỹ sư', 'https://tikme.com/chuong-trinh/ky-su'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html']]
  },

  /* ===================== 2 · Vừa ===================== */
  2: {
    t: 'Kỹ sư giải quyết vấn đề thế nào?', sub: 'Đọc số liệu, tìm nguyên nhân, rồi báo cáo bằng một tin nhắn', min: 9, lv: 'Vừa',
    steps: [
      { k: 'video', key: 'st2', h: 'Muốn làm ra một sản phẩm, kỹ sư nên bắt đầu từ đâu?', p: 'Câu này không có đáp án sai, bạn chọn theo suy nghĩ của mình nhé.', need: 'Bạn chọn một câu nhé.',
        o: [['cap', 'Học thật giỏi kỹ thuật trước đã'], ['magnify', 'Tìm hiểu xem người dùng đang gặp khó ở đâu'], ['gear', 'Làm thử một bản, sai chỗ nào thì sửa chỗ đó'], ['team', 'Tìm một người giỏi để học theo']],
        after: 'Cô Masako Wakamiya, người Nhật, làm ra trò chơi điện thoại đầu tiên của mình năm 81 tuổi. Trước đó cô chưa từng làm một ứng dụng nào. Bạn xem cô bắt đầu từ đâu nhé.', p2: 'Clip dài khoảng 3 phút. Bạn vừa xem vừa tìm câu trả lời cho 3 câu hỏi này nhé:', tiles: [['magnify', 'Vấn đề ở đây là gì?'], ['team', 'Ai đang gặp vấn đề đó?'], ['bulb', 'Để giải quyết, cô còn thiếu gì?']], yt: 'UFYJ2DE9wlM', start: 0, end: 0, title: 'Clip về cô Masako Wakamiya', subs: 1,
        /* phỏng vấn cô Wakamiya: lời cô lấy từ hai bài phỏng vấn thật, ja là nguyên văn; phần chú thích là lời kể lại */
        itv: { i: 'waka', h: 'Phỏng vấn cô Wakamiya', p: 'Xem clip xong, bạn thử hỏi cô 4 câu nhé.',
          chat: { n: 'Cô Masako Wakamiya', r: 'Làm trò chơi điện thoại đầu tiên năm 81 tuổi', l: [
            ['Sao cô lại tự làm một trò chơi ạ?', ['Cô thấy ứng dụng nào cũng khó dùng với người lớn tuổi. Còn ứng dụng để người lớn tuổi chơi cho vui thì chẳng có cái nào.', 'Nên cô nghĩ: phải làm một trò chơi mà người lớn tuổi thắng được cả người trẻ.', 'Nếu chưa có trò chơi nào dễ dùng cho người lớn tuổi, thì cô làm luôn một trò hợp với cách người lớn tuổi dùng điện thoại.'], 'Trước đó cô đã kể ý tưởng này với nhiều người, nhưng không bạn trẻ nào muốn làm.'],
            ['Người lớn tuổi thấy khó ở chỗ nào ạ?', ['Có tuổi rồi thì khó vuốt màn hình lắm, vì phải cử động đầu ngón tay thật khéo.', 'Với lại, đầu ngón tay cũng khô nữa.', 'Tai thì nghe kém dần, mắt cũng khó nhìn hơn.'], 'Vì vậy, trong trò chơi của cô, người chơi chỉ cần chạm, không phải vuốt.'],
            ['Cô học lập trình thế nào ạ?', ['Cô từng làm trang web rồi, nên từng dòng lệnh thì cô viết được.', 'Nhưng viết cả một chương trình chạy đúng theo câu chuyện mình nghĩ ra thì lại khó theo một kiểu khác hẳn.', 'Cô đọc sách, hết cuốn này đến cuốn khác. Chỗ nào không hiểu thì cô hỏi thầy Koizumi qua Skype, còn lại là cô tự học hết.'], 'Thầy Koizumi là người hướng dẫn cô lập trình. Cô nói nhờ có thầy nên 6 tháng là làm xong.'],
            ['Lúc trò chơi bị lỗi thì cô làm sao ạ?', ['Chuyện gì cô cũng coi là một dịp để học.', 'Lỗi trong trò chơi là cô tự sửa. Nếu không có lỗi nào, chắc cô đã không có dịp học cách sửa lỗi.', 'Có nhiều người sợ thất bại, nghĩ trước quá nhiều nên không dám bắt đầu. Nhưng cô thấy chính thất bại mới giúp mình lớn lên.']]
          ] },
          q: 'Còn ở nơi bạn học hoặc làm việc, ai đang gặp một chuyện bất tiện mà chưa có ai sửa?',
          ja: ['どのアプリも高齢者には使いにくいと感じたから。／シニアが楽しめるアプリが全然なかったから、シニアが若い人たちに勝てるようなゲームを作りたいと思いたちましてね。／シニア世代に使いやすいゲームがないなら、シニア世代のスマホ操作に配慮したゲームをつくっちゃおうと。', '高齢になると、手先の敏感な動きが要求される「スワイプ」はうまくできないんですよ。指先が乾燥しているしね。／年寄りは、耳も少しずつ聞こえなくなるし、目も見えにくくなる。', 'ホームページを作ったことはあって、if文とかwhile文とか、一行コメントを書くことはできた。／でも、自分が作ったストーリーに合った一連のプログラムを書くって、別次元の難しさなんです。／とにかく本を読み漁って。／わからないところがあれば小泉さんにSkypeで聞いたけれど、すべて独学です。', '私はすべて学習する機会と捉えます。／私は「hinadan」に見つかったバグを自分で修正しましたが、もし、私が開発したアプリにバグがなかったら、「バグの修正」ということを学習する機会がなかったと思うんです。／失敗したらどうしようとか、先のことを考えすぎて、何かに踏み出すことが怖いという人もいますよね。／でも、むしろ失敗こそが生きる糧といってもいいんじゃないかしら。'],
          s: [['Business Insider Japan, 1/2/2018', 'https://www.businessinsider.jp/article/161128/'], ['Nikkei BOOK PLUS, 31/8/2022', 'https://bookplus.nikkei.com/atcl/column/041500053/082400040/']] } },
      { k: 'lab', key: 'q21', ph: ['thep', 'dap'], h: 'Hàng lỗi tăng lên. Tại ca đêm hay tại thép?', p: 'Leader nói: “Ca đêm làm ẩu.” Xưởng này dùng thép từ hai lô, A và B. Bạn kiểm tra xem leader nói có đúng không nhé.', how: 'Bấm cửa sổ để đổi ca, bấm cuộn thép để đổi lô nhé.', need: 'Bạn xem số liệu rồi chọn 1 kết luận nhé.', views: 4,
        data: { dA: [2000, 24], dB: [800, 28], nA: [500, 6], nB: [1500, 53] },
        q: 'Dựa vào số liệu, kết luận nào đúng nhất?',
        opts: [
          { t: 'Ca đêm làm lỗi nhiều hơn, nên cần đào tạo lại ca đêm.', w: 'Nếu tính gộp thì đúng là ca đêm lỗi nhiều hơn. Nhưng khi so sánh trên cùng một lô thép thì tỷ lệ lỗi của hai ca bằng nhau.' },
          { t: 'Lô thép B chính là nguyên nhân gây lỗi.', w: 'Gần đúng rồi. Nhưng số liệu chỉ cho thấy là dùng lô B thì lỗi tăng. Có thể đúng lúc đổi sang lô B, xưởng cũng đổi khuôn hoặc chỉnh lại máy.' },
          { t: 'Dùng lô B thì lỗi nhiều. Ca đêm lỗi nhiều hơn là vì ca đêm dùng nhiều lô B hơn.', ok: 1, w: 'Chính xác. Lọc số liệu theo cách nào thì câu này cũng đúng, và nó không khẳng định điều mà số liệu chưa chứng minh được.' },
          { t: 'Số liệu còn ít quá, chưa kết luận được gì.', w: 'Cẩn thận như vậy là tốt. Nhưng ở đây có gần 5.000 sản phẩm, và tỷ lệ lỗi chênh nhau gần 3 lần. Vậy là đủ để biết nên kiểm tra chỗ nào trước.' }
        ], after: 'Ở đây, ca đêm dùng nhiều thép lô B hơn ca ngày. Khi hai nhóm khác nhau như vậy, nếu chỉ so tỷ lệ gộp thì rất dễ kết luận sai. Bạn nên tách số liệu ra trước rồi mới so sánh.' },
      { k: 'msg', key: 'msg2', h: 'Nhắn tin báo cáo cho Trưởng phòng', p: 'Trưởng phòng hỏi vì sao lỗi tăng. Bạn chọn 3 câu để ghép thành một tin nhắn, rồi gửi đi.', need: 'Bạn chọn 3 câu rồi bấm Gửi nhé.', who: 'Trưởng phòng',
        parts: [
          { t: 'Số liệu', o: [['Ca đêm lỗi 3,0%, còn ca ngày lỗi 1,9%.', 'Hai ca có dùng cùng một lô thép không em?'], ['Lô B lỗi 3,5%, lô A lỗi 1,2%, ca nào cũng như vậy.', ''], ['Tỷ lệ lỗi tăng mạnh so với trước ạ.', 'Tăng bao nhiêu? Lô nào, ca nào?']] },
          { t: 'Nguyên nhân', o: [['Nguyên nhân là do thép lô B ạ.', 'Em có chắc không? Còn khuôn và máy thì sao?'], ['Em chưa rõ nguyên nhân ạ.', 'Vậy em nghĩ nên kiểm tra chỗ nào trước?'], ['Em nghi là do thép, nhưng chưa loại trừ khuôn và máy.', '']] },
          { t: 'Việc tiếp theo', o: [['Chiều nay em sẽ chạy thử hai lô trên cùng một máy, và 17 giờ em báo kết quả.', ''], ['Em sẽ kiểm tra thêm rồi báo lại ạ.', 'Kiểm tra cái gì? Mấy giờ báo?'], ['Em xin ý kiến của Trưởng phòng ạ.', 'Trước hết, em đề xuất nên làm gì?']] }
        ],
        ask: 'Trưởng phòng còn hỏi lại, nghĩa là báo cáo của bạn chưa đủ ý. Bạn có muốn báo cáo lại không?', skip: 'Lần sau báo cáo, bạn nhớ nói đủ 3 phần nhé: số liệu tách riêng theo từng lô, điều bạn mới chỉ đoán, và giờ sẽ báo lại.',
        done: { ja: '了解です。17時に待っています。', yomi: 'りょうかいです。じゅうしちじに まっています。', vi: 'Tôi hiểu rồi. 17 giờ tôi chờ kết quả của em.' },
        after: 'Tin nhắn này có đủ 3 phần: số liệu đã tách riêng theo từng lô, điều bạn mới chỉ đoán, và giờ sẽ báo lại.',
        word: { ja: '不良率', yomi: 'ふりょうりつ', vi: 'tỷ lệ lỗi', note: 'Bạn dùng khi báo cáo số liệu, ví dụ: “Tỷ lệ lỗi của lô B là 3,5%.”' },
        voice: { ja: 'ミスは誰にでも起こります。それを隠して後々大きな問題になるよりは正直に報告をしてどのような対応をすべきなのか相談をしましょう。', vi: 'Ai cũng có lúc làm sai. Thay vì giấu đi rồi sau này thành chuyện lớn, hãy cứ nói thật và cùng nhau bàn cách xử lý.', who: 'Suzuki Takamasa (鈴木孝政), công ty thiết kế OGN, viết về việc làm chung với kỹ sư người Việt', d: '3/11/2025', u: 'https://www.ogncorp.com/no17/' },
        reads: [{ t: 'Hỏi “vì sao” 5 lần để tìm ra nguyên nhân', i: 'naze', ia: 'Năm bậc thang, bậc nào cũng có chữ なぜ, nghĩa là vì sao, và dấu hỏi, đi từ sản phẩm bị nứt xuống đến phiếu kiểm tra có thêm mục độ cứng', m: 3, p: [
          'Người Nhật gọi cách này là “phân tích vì sao, vì sao” (なぜなぜ分析, naze naze bunseki). Nhiều công ty sản xuất ở Nhật dùng cách này, nổi tiếng nhất là Toyota. Khi có lỗi, bạn cứ hỏi “vì sao” liên tục, cho đến khi tìm ra một nguyên nhân mà mình sửa được.',
          'Ví dụ: Vì sao sản phẩm bị nứt? Vì thép cứng hơn bình thường. Vì sao dùng thép cứng hơn? Vì lô B có độ cứng khác lô A. Vì sao không ai phát hiện? Vì khi nhập kho chỉ đo độ dày. Vì sao chỉ đo độ dày? Vì phiếu kiểm tra không có mục độ cứng.',
          'Câu trả lời cuối cùng cho bạn biết cần làm gì: thêm mục độ cứng vào phiếu kiểm tra khi nhập kho. Nếu dừng ở câu đầu tiên thì bạn chỉ đổi được một cuộn thép, và lần sau vẫn có thể bị lại.',
          'Khi hỏi “vì sao”, người mới hay mắc hai lỗi. Lỗi thứ nhất là đổ cho con người, ví dụ “vì bạn ấy bất cẩn”. Trả lời như vậy thì bạn vẫn không biết phải sửa cái gì. Lỗi thứ hai là đoán. Mỗi câu trả lời đều phải kiểm tra lại được, bằng số liệu hoặc bằng cách ra tận hiện trường xem.'],
          q: 'Bạn thử nhớ lại một lần gần đây mình bị trễ hạn, rồi hỏi “vì sao” 5 lần. Bạn trả lời được đến câu thứ mấy?' }] },
      { k: 'two', key: 'prob', h: 'Một vấn đề bạn muốn giải quyết', p: 'Bạn viết về một vấn đề có thật mà mình từng thấy lúc đi học hoặc đi làm. Khi phỏng vấn, công ty Nhật rất hay hỏi câu này.', need: 'Bạn viết 1 đến 2 câu nhé.',
        f: [{ k: 'a', pic: 'magnify', l: 'Vấn đề là gì, xảy ra ở đâu, ai bị ảnh hưởng?', ph: 'Ví dụ: Ở xưởng cũ, mọi người ghi số đo bằng tay nên tuần nào cũng sai vài chỗ. Người kiểm tra phải đo lại từ đầu, nên giao hàng bị trễ.' }],
        reads: [{ t: 'Anh Nguyễn Ngọc Dũng: từ màn hình LCD đến máy trao đổi nhiệt', i: 'doi', ia: 'Một kỹ sư ôm bản vẽ đi từ màn hình LCD và máy giặt sang máy trao đổi nhiệt', m: 3, p: [
          'Anh Dũng học lớp KS1 và sang Nhật tháng 9/2009. Ba năm đầu, anh làm ở bộ phận nghiên cứu, phát triển của Panasonic: 2 năm thiết kế màn hình LCD, 1 năm thiết kế máy giặt.',
          'Sau đó anh chuyển sang thiết kế máy trao đổi nhiệt dạng tấm, loại dùng cho nhà máy điện, nhà máy lọc dầu và tàu lớn. Sản phẩm này khác hẳn những gì anh từng làm. Nhưng cách thiết kế và tiếng Nhật thì anh vẫn dùng được.',
          'Lúc viết thư kể lại những chuyện này, anh đang đi công tác ở Hàn Quốc để bàn về kỹ thuật cho một dự án lọc dầu lớn ở Việt Nam.',
          'Tháng 12/2013, anh đậu N1. Cách học của anh là: gặp từ mới thì tra từng chữ Hán, rồi viết lại 10 đến 15 lần cho đến khi không cần mở sách. Mỗi mẫu ngữ pháp, anh đặt một câu mà mình thích. Còn những chủ đề hay gặp, anh viết sẵn vài đoạn ngắn rồi mới đi nói chuyện.'],
          q: 'Nếu phải chuyển sang làm một sản phẩm hoàn toàn khác, kỹ năng nào của bạn vẫn dùng được?', s: ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'] }] }
    ],
    saved: [['msg2', 'Báo cáo của bạn'], ['prob', 'Một vấn đề bạn muốn giải quyết']],
    src: [['Clip về cô Wakamiya', 'https://www.youtube.com/watch?v=UFYJ2DE9wlM'], ['Business Insider Japan: phỏng vấn cô Wakamiya, 1/2/2018', 'https://www.businessinsider.jp/article/161128/'], ['Nikkei BOOK PLUS: phỏng vấn cô Wakamiya, 31/8/2022', 'https://bookplus.nikkei.com/atcl/column/041500053/082400040/'], ['Công ty OGN: Suzuki Takamasa viết về việc làm chung với kỹ sư người Việt, 3/11/2025', 'https://www.ogncorp.com/no17/'], ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'], ['Số liệu của xưởng dập là do khóa học đặt ra để luyện tập', '']]
  },

  /* ===================== 3 · Khó ===================== */
  3: {
    t: 'Visa Kỹ sư: được duyệt hay bị từ chối?', sub: 'Làm đúng chuyên ngành, dùng được tiếng Nhật trong công việc, và hiểu hiện trường', min: 13, lv: 'Khó',
    steps: [
      { k: 'read', h: 'Thử làm người xét visa', p: 'Mỗi lượt, bạn xem hai hồ sơ và chỉ duyệt một. Hồ sơ được duyệt phải đủ 4 điều kiện này:', tiles: [['cap', 'Công việc phù hợp với ngành đã học'], ['bulb', 'Công việc cần có chuyên môn'], ['yen', 'Lương bằng người Nhật'], ['office', 'Công ty ổn định, có đủ việc kỹ thuật để giao']],
        word: { ja: '技人国', yomi: 'ぎじんこく', vi: 'cách gọi tắt của visa Kỹ sư', note: 'Tên đầy đủ: 技術・人文知識・国際業務.' } },
      { k: 'pairs', key: 'pairs3', wide: 1, h: 'Hồ sơ nào được duyệt?', p: 'Có 3 lượt, mỗi lượt hai hồ sơ. Bạn đóng dấu cho phép (許可) lên hồ sơ được duyệt, rồi tìm lý do hồ sơ kia bị từ chối.', need: 'Bạn làm hết 3 lượt nhé.',
        /* pa, pb: gương mặt trên ảnh thẻ của hồ sơ A, B (A.face). rows: [mã, tên dòng, hồ sơ A, hồ sơ B]; r = dòng quyết định; near = dòng gần đúng, kèm lời giải thích */
        items: [
          { n: 'Ngành học và công việc', ok: 'b', pa: { hair: 'long', q: 'shirt', c: '#C46A8C', bg: '#F9E9EF' }, pb: { hair: 'side', gl: 1, q: 'shirt', c: '#4472D6' }, rows: [['ng', 'Ngành học', 'Thiết kế trang sức', 'Phát triển hệ thống thông tin'], ['ct', 'Công ty', 'Dịch vụ máy tính', 'Sản xuất thiết bị điện'], ['vi', 'Công việc', 'Trả lời khách nước ngoài, phiên dịch', 'Viết chương trình, lắp mạng cho hệ thống ở xưởng']],
            r: ['ng', 'vi'], near: { ct: 'Công ty làm ngành nào cũng có thể tuyển kỹ sư. Bạn thử so ngành học với công việc của từng hồ sơ nhé.' }, why: 'Người ở hồ sơ A học thiết kế trang sức, nhưng vào công ty lại trả lời khách và phiên dịch. Công việc không liên quan đến ngành đã học. Còn ở hồ sơ B, những môn đã học dùng được ngay trong công việc.' },
          { n: 'Ai đang làm công việc này', ok: 'a', pa: { hair: 'bob', q: 'work', c: '#6F8BC2', hc: '#3A2C28' }, pb: { hair: 'short', q: 'work', c: '#5E9C86', k: '#E2B186', bg: '#E3F1EA' }, rows: [['ct', 'Công ty', 'Sản xuất máy công cụ', 'Gia công linh kiện điện'], ['vi', 'Công việc', 'Chỉnh máy, lập trình, chọn dao, lắp ráp', 'Gia công, lắp ráp, kiểm tra, đóng gói'], ['ai', 'Ai đang làm công việc này', 'Người Nhật tốt nghiệp ngành kỹ thuật', 'Thực tập sinh']],
            r: ['ai'], near: { vi: 'Gần đúng rồi. Nhưng cả hai đều có việc lắp ráp, nên chỉ nhìn tên công việc thì chưa đủ. Cục Xuất nhập cảnh còn xem những ai đang làm công việc đó.' }, why: 'Công việc của hồ sơ B thì thực tập sinh cũng đang làm. Vì vậy Cục Xuất nhập cảnh không coi đó là việc cần chuyên môn.' },
          { n: 'Thời gian ở hiện trường', ok: 'b', pa: { hair: 'short', hc: '#4A3428', q: 'shirt', c: '#D98A3D', k: '#E2B186', bg: '#FBF0DF' }, pb: { hair: 'bun', q: 'suit', c: '#2B3A6B', hc: '#3A2C28' }, rows: [['ct', 'Nơi tuyển dụng', 'Trụ sở của chuỗi nhà hàng', 'Trụ sở của chuỗi siêu thị'], ['vi', 'Công việc lúc đầu', 'Phục vụ, nấu ăn', 'Xếp hàng, thu ngân'], ['tg', 'Thời gian làm ở cửa hàng', 'Vài năm, chưa có thời hạn rõ', 'Đúng 2 năm'], ['sa', 'Sau đó', 'Chỉ người được chọn mới lên trụ sở', 'Ai cũng được chuyển lên trụ sở, giống nhân viên Nhật']],
            r: ['tg', 'sa'], near: { vi: 'Lúc đầu, cả hai đều làm việc không cần chuyên môn, nên dòng này không phải là chỗ khác nhau.' }, why: 'Công ty được cho nhân viên học việc ở cửa hàng, nếu có thời hạn rõ ràng và ai cũng phải học như nhau.' }
        ] },
      /* một ngày làm việc bằng tiếng Nhật: nghe chỉ thị, dùng phần mềm, đọc bản vẽ (kiểu màn và hình vẽ ở kinds-ga3.js) */
      { k: 'jpw', key: 'jw3', h: 'Một ngày dùng tiếng Nhật', p: 'Làm việc ở Nhật đúng chuyên ngành rồi, nhưng cấp trên chỉ đạo, hướng dẫn công việc, ngôn ngữ phần mềm thiết kế, bản vẽ kỹ thuật... đều bằng tiếng Nhật.', need: 'Bạn làm đủ 3 việc nhé.',
        a: { tm: '9 giờ', h: 'Leader giao việc', ja: 'この穴を8ミリに変更して、3時までに図面を送ってください。', yomi: 'このあなを 8ミリに へんこうして、3じまでに ずめんを おくってください。', vi: 'Em đổi lỗ này thành 8 mm, rồi gửi bản vẽ cho tôi trước 3 giờ nhé.',
          q: 'Bạn làm gì trước?',
          o: [['Sửa luôn cho nhanh', 'Lỡ nghe nhầm “8 mm” thành “8 lỗ” thì tấm này phải bỏ đi, làm lại từ đầu. Nhắc lại một câu là tránh được.'], ['Nhắc lại: “Lỗ này thành 8 mm, gửi trước 3 giờ, đúng không ạ?”', 'Đúng rồi. Chỉ mất vài giây mà bạn chắc chắn mình hiểu đúng, và xưởng làm đúng ngay lần đầu.'], ['Làm việc khác trước, đến 3 giờ thì bắt đầu sửa', '“Trước 3 giờ” nghĩa là đến 3 giờ phải gửi xong rồi. Đến 3 giờ mới bắt đầu sửa thì bị trễ.']], ok: 1 },
        b: { tm: '10 giờ', h: 'Sửa bản vẽ trên máy', p: 'Phần mềm CAD ở công ty dùng tiếng Nhật. Ở đây, nghĩa tiếng Việt được ghi sẵn cho bạn.',
          bt: [['線', 'せん', 'đường thẳng'], ['円', 'えん', 'đường tròn'], ['寸法', 'すんぽう', 'kích thước'], ['削除', 'さくじょ', 'xóa'], ['保存', 'ほぞん', 'lưu']],
          q: [{ t: 'Xưởng phải đọc được là lỗ này 8 mm. Bạn bấm nút nào?', a: 2, w: { 0: 'Nút này để vẽ đường thẳng.', 1: 'Nút này để vẽ thêm một đường tròn.', 3: 'Nút này để xóa. Cái lỗ vừa biến mất rồi. Bạn đừng lo, bấm Ctrl + Z là lấy lại được.', 4: 'Nút này để lưu. Nhưng bản vẽ chưa có kích thước, nên bạn khoan lưu nhé.' } },
            { t: 'Bản vẽ sửa xong rồi. Trước khi gửi cho leader, bạn bấm nút nào?', a: 4, w: { 0: 'Nút này để vẽ đường thẳng.', 1: 'Nút này để vẽ thêm một đường tròn.', 2: 'Nút này để ghi kích thước, bạn vừa dùng rồi.', 3: 'Nút này để xóa. Cái lỗ vừa biến mất rồi. Bạn đừng lo, bấm Ctrl + Z là lấy lại được.' } }],
          done: 'Bạn lưu xong rồi. Khi vào công ty, bạn sẽ thấy những nút này chỉ ghi bằng tiếng Nhật thôi nhé.' },
        c: { tm: '14 giờ', h: 'Xưởng gọi lên hỏi bản vẽ', p: 'Xưởng hỏi câu nào, bạn bấm vào ô có câu trả lời. Bấm vào ô nào thì nghĩa tiếng Việt của ô đó hiện ra.',
          bx: [['図番', 'ずばん', 'số bản vẽ', 'A-102'], ['材質', 'ざいしつ', 'vật liệu', 'SUS304'], ['板厚', 'いたあつ', 'độ dày tấm', '2'], ['公差', 'こうさ', 'sai số cho phép', '±0.1'], ['数量', 'すうりょう', 'số lượng', '50'], ['尺度', 'しゃくど', 'tỷ lệ bản vẽ', '1:1']],
          q: [{ t: 'Cái này làm bằng vật liệu gì?', a: 1 }, { t: 'Phải làm bao nhiêu cái?', a: 4 }, { t: 'Kích thước được phép lệch bao nhiêu?', a: 3 }],
          done: 'Xưởng có đủ thông tin nên bắt đầu làm được ngay.' },
        after: 'Mới một ngày mà bạn đã dùng tiếng Nhật ba lần: nghe chỉ thị, dùng phần mềm và đọc bản vẽ. Chuyên môn giúp bạn làm được việc, còn tiếng Nhật giúp bạn làm đúng việc được giao.',
        word: { ja: '指示', yomi: 'しじ', vi: 'chỉ thị, lời giao việc', note: 'Nghe chưa rõ thì bạn hỏi lại ngay: “Nhờ anh/chị nói lại một lần nữa ạ” (もう一度お願いします。)' },
        voice: { ja: '普通に日常生活の言葉は使えるから、それに少しだけ専門用語をきちんと勉強させれば、問題なく普通に意思疎通できます', vi: 'Các bạn ấy dùng được tiếng Nhật hằng ngày rồi. Chỉ cần học thêm một ít từ chuyên môn cho chắc là trao đổi được bình thường, không có vấn đề gì.', who: 'Giám đốc Kinjo (金城), công ty Sanko Kogyo, nơi có kỹ sư người Việt làm thiết kế', d: 'Factory Lab, 31/3/2023', u: 'https://lab-one.jp/article/t05' },
        reads: [
          { t: 'Kỹ sư Sơn và Giám đốc Kinjo: điều đáng lo nhất là từ chuyên môn', i: 'son', ia: 'Một kỹ sư ngồi vẽ khớp nối ống trên máy tính, bên cạnh là cuốn sổ ghi từ chuyên môn; Giám đốc đứng xem', m: 2, p: [
            'Sơn là kỹ sư người Việt ở công ty Sanko Kogyo, nơi làm khớp nối chính xác cho ống dẫn khí và máy bán dẫn. Ở đại học, Sơn học ngành kỹ thuật ô tô, và từ năm thứ hai thì học thêm tiếng Nhật. Bây giờ, Sơn dùng CAD để vẽ chi tiết và thiết kế sản phẩm mới.',
            'Lúc mới vào, Sơn rất lo, không biết kiến thức ở công ty cũ có dùng được ở đây không. Sơn kể cách mình đã làm: “Lúc không hiểu thì mình chủ động nói là không hiểu, hỏi lại, rồi ghi chép thật nhiều.”',
            'Còn Giám đốc Kinjo thì lo chuyện khác: “Các bạn ấy có nhớ đúng từ chuyên môn hay không, đó là điều tôi lo nhất.” Công ty tuyển người từ N3 trở lên. Theo Giám đốc, vào làm rồi thì công ty nên dạy thêm đều đặn, nhất là từ chuyên môn.',
            'Sơn thấy kính ngữ vẫn còn khó, nên ngày nào cũng học thêm từ dùng trong công việc. Cuối bài viết có ghi chú: sau đó Sơn đã đậu kỳ thi năng lực tiếng Nhật cấp 1.'],
            q: 'Trong ngành của bạn, 5 từ chuyên môn nào được dùng nhiều nhất? Bạn đã biết từ nào bằng tiếng Nhật?', s: ['Factory Lab, 31/3/2023: công ty Sanko Kogyo', 'https://lab-one.jp/article/t05'] },
          { t: 'Anh Long: chỉ giỏi phần mềm thôi thì chưa đủ', m: '1 phút 10 giây', yt: 'a1K8plvezAY', start: 487, end: 557, title: 'Anh Lê Xuân Long nói về chuyên môn và tiếng Nhật', from: 'Anh Lê Xuân Long, kỹ sư thiết kế máy ở Tokyo, sang Nhật cuối năm 2015',
            itv: { i: 'long3', h: 'Phỏng vấn anh Long', p: 'Xem clip xong, bạn thử hỏi anh 3 câu nhé.',
              chat: { n: 'Anh Lê Xuân Long', r: 'Kỹ sư thiết kế máy ở Tokyo', w: [['Anh Long', { c: '#3E7C6B', q: 'shirt', hair: 'short', gl: 1 }]], l: [
                ['Em giỏi phần mềm thiết kế rồi thì đã đủ chưa ạ?', ['Bạn đừng nghĩ chỉ giỏi phần mềm thiết kế là đủ.', 'Phần mềm chỉ là công cụ để bạn vẽ ra ý tưởng của mình thôi.']],
                ['Nếu chuyên môn chưa chắc thì sẽ gặp chuyện gì ạ?', ['Bản vẽ của bạn chưa chắc xưởng đã gia công được.', 'Mà gia công được rồi thì lúc dùng chưa chắc đã bền, lúc lắp chưa chắc đã trơn tru.']],
                ['Còn tiếng Nhật thì quan trọng đến đâu ạ?', ['Mình giỏi cỡ nào mà không nói được ý tưởng của mình cho họ hiểu, rồi họ nói mình cũng không hiểu, thì mình không phát huy được năng lực.', 'Đấy là tầm quan trọng của kiến thức nền và ngôn ngữ khi sang một đất nước hoàn toàn mới.']]
              ] }, q: 'Phần mềm, chuyên môn, tiếng Nhật: bạn thấy mình cần học thêm điều nào nhất?' },
            q: 'Phần mềm, chuyên môn, tiếng Nhật: bạn thấy mình cần học thêm điều nào nhất?' }
        ] },
      { k: 'site', key: 'si3', h: 'Vì sao cần ra hiện trường?', p: 'Trên máy tính, bản vẽ này không có lỗi gì. Bạn bấm “Ra hiện trường” để xem lúc lắp thật thì thế nào nhé.', need: 'Bạn ra hiện trường xem, rồi chọn một ý kiến nhé.',
        v: [['Xem trên máy', 'Con ốc nằm đúng chỗ, kích thước nào cũng đủ. Bản vẽ này nhìn rất ổn.'], ['Ra hiện trường', 'Cờ lê bị vướng vào thành máy nên không siết được con ốc. Ra tận nơi, bạn thấy ngay là phải dời con ốc ra xa hơn.']], made: 'Đây là ví dụ do khóa học đặt ra.',
        /* v: [chữ trên nút, lời giải thích, khóa ảnh trong CDKS_PHOTO.k] */
        real: { h: 'Chuyện có thật: đường ống nằm khác hồ sơ', p: 'Ở Hadano, tỉnh Kanagawa, người ta chuẩn bị đưa dây điện xuống lòng đường.',
          v: [['Xem hồ sơ', 'Hồ sơ ghi có một ống nước (hai vạch xanh) chạy qua chỗ sắp làm hố cáp, nên phải dời ống đi.', 'hs'], ['Đào lên xem', 'Không có ống nước nào ở đó. Nhưng lại có một ống khác và một tấm bê tông mà hồ sơ không ghi.', 'dl']],
          made: 'Cục Phát triển vùng Kanto, thêm chữ Việt.', ph: 'dt',
          h2: 'Vì vậy, kỹ sư ra tận nơi xem trước khi làm', rows: [['doc', 'Nếu chỉ tin vào hồ sơ', 'Tháng 1/2020 ở Shizuoka, ống nước nằm nông hơn hồ sơ ghi nên bị máy xúc làm vỡ. Công trình phải dừng 9 ngày.']] },
        h2: 'Mới vào thì ra hiện trường học việc được không?', p2: 'Với visa Kỹ sư thì được, nếu có đủ 3 điều này:', rows: [['calendar', 'Có thời hạn rõ ràng', 'Công ty nói được là mấy tháng.'], ['team', 'Người Nhật mới vào cũng làm như vậy', 'Không phải chỉ riêng người nước ngoài.'], ['cad', 'Sau đó làm đúng việc của kỹ sư', 'Học việc xong thì chuyển sang công việc đúng chuyên ngành.']],
        q: 'Theo bạn, thời gian làm việc ở hiện trường có cần thiết không? Tại sao?',
        o: [['Rất cần', 'Ra tận nơi thì bạn vẽ và tính toán sát thực tế hơn. Bạn chỉ cần hỏi thêm công ty: làm ở đó bao lâu, và sau đó mình làm việc gì nhé.'], ['Cần, nhưng có thời hạn', 'Đúng vậy, ra hiện trường là để hiểu công việc của mình hơn. Bạn hỏi công ty mấy tháng thì xong, và sau đó mình được làm đúng chuyên ngành không nhé.'], ['Không cần lắm', 'Bạn muốn làm chuyên môn ngay cũng dễ hiểu. Bạn thử đọc bài về ba chữ “hiện” ở bên dưới, xem mình có đổi ý không nhé.']], ph: 'Tại sao bạn nghĩ vậy? Bạn viết một câu, hoặc để trống cũng được.',
        voice: { ja: '日本人の補助ではなく、メインの業務を担当させるべきです。', vi: 'Nên giao cho các bạn ấy công việc chính, chứ không phải những việc phụ giúp người Nhật.', who: 'Ông Shimada Hideki, Giám đốc công ty gia công kim loại Shinei Seiki, Osaka. 13 trong 28 người ở đây có visa Kỹ sư', d: 'Phỏng vấn tháng 8/2021', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf' },
        reads: [
          { t: 'Nguyên tắc Tam hiện: đến tận nơi, xem vật thật, nắm sự thật', i: 'tamhien', ia: 'Ba khung hình: kỹ sư đi tới máy đang dừng; tay cầm bánh răng bị nứt; tay ghi số đo và vẽ biểu đồ', m: 3, p: [
            'Ở công ty Nhật, bạn sẽ hay nghe nói đến nguyên tắc Tam hiện (三現主義, sangen-shugi), còn gọi là 3G. Trước khi kết luận một chuyện gì, bạn phải đến hiện trường, xem vật thật và nắm sự thật.',
            ['現場, genba', 'Hiện trường', 'Đến đúng nơi xảy ra sự việc, không đánh giá qua báo cáo hay lời người khác kể lại.'],
            ['現物, genbutsu', 'Hiện vật', 'Cầm và xem tận tay vật thật, ví dụ chi tiết máy bị lỗi.'],
            ['現実, genjitsu', 'Hiện thực', 'Nắm sự thật dựa trên dữ liệu và quan sát thực tế, không dựa trên suy đoán hay báo cáo đã qua xử lý.'],
            'Năm 2017, khi đang là Giám đốc hãng Honda, ông Hachigo Takahiro viết trên báo Nikkan Kogyo về nguyên tắc này. Ông nói mạng internet giúp mình xem được một nơi ở rất xa, nhưng: “Hình dáng cái cốc thì truyền đi được. Còn vị của thứ ở trong cốc thì đến giờ vẫn chưa truyền được.”',
            'Một kỹ sư sản xuất ở công ty Nippon Steel Chemical & Material kể: cùng một sản phẩm mà chạy ở dây chuyền khác thì tính chất có khi thay đổi một chút. Những lúc đó, kỹ sư này luôn xuống xưởng, tận mắt xem sản phẩm đang chạy, rồi mới quyết định chỉnh ở đâu.'],
            q: 'Lần gần đây nhất có đồ bị hỏng, bạn xem tận nơi hay chỉ nghe kể lại?', s: [['Nikkan Kogyo, 7/2017: bài của ông Hachigo Takahiro', 'https://newswitch.jp/p/9633'], ['Nippon Steel Chemical & Material: phỏng vấn nhân viên', 'https://www.nscm.nipponsteel.com/recruit/people_introduction_08.html']] },
          { t: 'Quy định về đào tạo ở hiện trường, bản rút gọn', i: 'xuong', ia: 'Hai nhân viên mới cùng được chỉ việc ở xưởng. Bên dưới là thanh thời gian: đoạn đào tạo ngắn, đoạn làm công việc chuyên môn dài', m: 3, p: [
          'Cục Xuất nhập cảnh gọi thời gian này là “đào tạo qua công việc thực tế” (実務研修). Bình thường, người có visa Kỹ sư không được làm công nhân nhà máy, công nhân công trường, phục vụ hay dọn dẹp. Nhưng trong thời gian đào tạo này thì được, nếu có đủ các điều kiện dưới đây.',
          'Điều kiện thứ nhất: nhân viên Nhật tốt nghiệp đại học khi mới vào cũng được đào tạo như vậy. Nếu chỉ người nước ngoài phải làm mà công ty không có lý do hợp lý thì hồ sơ không được chấp nhận. Học tiếng Nhật được xem là một lý do hợp lý.',
          'Điều kiện thứ hai: thời gian đào tạo không được chiếm phần lớn thời gian bạn dự kiến làm việc ở Nhật. Cục Xuất nhập cảnh đưa ra ví dụ: hợp đồng chỉ có 3 năm, không gia hạn, mà đào tạo đến 2 năm thì không được.',
          'Nếu đào tạo quá 1 năm, công ty phải nộp kế hoạch đào tạo. Lần đầu, visa thường chỉ được cấp 1 năm. Sau đó, Cục Xuất nhập cảnh sẽ kiểm tra xem bạn có chuyển sang đúng công việc của kỹ sư hay không.',
          'Đến lúc gia hạn, nếu bạn vẫn đang làm những việc của thời gian đào tạo mà không có lý do hợp lý, visa có thể không được gia hạn. Khi đó, người bị ảnh hưởng trực tiếp chính là bạn.'],
          q: 'Nếu công ty chỉ nói “em cứ ra hiện trường trước đã”, bạn sẽ hỏi lại câu nào đầu tiên?', s: ['Cục Xuất nhập cảnh Nhật, Phụ lục 1', 'https://www.moj.go.jp/isa/content/001413640.pdf'] }] },
      { k: 'talk', key: 'itv3', h: 'Phỏng vấn thử', p: 'Đây là 3 câu nên hỏi công ty. Bạn đọc to trước, muốn nghe câu tiếng Nhật thì bấm loa. Khi vào phỏng vấn, bạn được nói 5 lần, và phải hỏi được đủ 3 thông tin.', need: 'Bạn phỏng vấn cho đến hết nhé.', who: 'Giám đốc', max: 5, mood: 3,
        qs: [
          { pic: 'cap', ja: '大学で勉強した専門を使う仕事ですか。', yomi: 'だいがくで べんきょうした せんもんを つかう しごとですか。', vi: 'Công việc này có dùng chuyên ngành em đã học ở đại học không ạ?' },
          { pic: 'talk', ja: '仕事で、日本語をどんなときに使いますか。', yomi: 'しごとで、にほんごを どんなときに つかいますか。', vi: 'Trong công việc, em dùng tiếng Nhật vào những lúc nào ạ?' },
          { pic: 'calendar', ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em sẽ làm ở hiện trường trong bao lâu ạ?' }
        ],
        goals: [['n', 'Đúng ngành không?', 'cap'], ['j', 'Dùng tiếng Nhật lúc nào?', 'talk'], ['t', 'Ở hiện trường bao lâu?', 'calendar']],
        /* n = các đoạn hội thoại; o = câu của bạn: m = không khí, i = thông tin có được, to = đoạn tiếp theo */
        n: {
          start: { ja: 'うちでは、エンジニアとして働いてもらいます。', yomi: 'うちでは、エンジニアとして はたらいて もらいます。', vi: 'Ở công ty tôi, em sẽ làm kỹ sư nhé.', o: [
            { ja: '大学の専門を使えますか。', yomi: 'だいがくの せんもんを つかえますか。', vi: 'Em có được dùng chuyên ngành đã học không ạ?', to: 'spec' },
            { ja: 'はい、がんばります。', yomi: 'はい、がんばります。', vi: 'Vâng, em sẽ cố gắng.', m: 1, to: 'nice' },
            { ja: 'どんな仕事をしますか。', yomi: 'どんな しごとを しますか。', vi: 'Em sẽ làm những việc gì ạ?', to: 'job' } ] },
          nice: { face: 'smile', ja: 'いいですね。日本語は大丈夫ですか。', yomi: 'いいですね。にほんごは だいじょうぶですか。', vi: 'Tốt lắm. Tiếng Nhật của em ổn chứ?', o: [
            { ja: 'はい、大丈夫です。', yomi: 'はい、だいじょうぶです。', vi: 'Dạ, ổn ạ.', to: 'more' },
            { ja: '毎日勉強しています。仕事では、どんなときに使いますか。', yomi: 'まいにち べんきょうしています。しごとでは、どんなときに つかいますか。', vi: 'Ngày nào em cũng học ạ. Trong công việc thì em dùng lúc nào ạ?', m: 1, to: 'jp' } ] },
          more: { ja: 'ほかに、質問はありますか。', yomi: 'ほかに、しつもんは ありますか。', vi: 'Em còn muốn hỏi gì nữa không?', hub: 1 },
          job: { ja: '図面をかく仕事と、現場の仕事です。', yomi: 'ずめんを かく しごとと、げんばの しごとです。', vi: 'Có việc vẽ bản vẽ kỹ thuật và việc ở hiện trường.', o: [
            { ja: 'わかりました。', yomi: 'わかりました。', vi: 'Dạ, em hiểu rồi ạ.', m: 1, to: 'more' },
            { ja: 'どちらが多いですか。', yomi: 'どちらが おおいですか。', vi: 'Việc nào nhiều hơn ạ?', to: 'draw' },
            { ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em sẽ làm ở hiện trường trong bao lâu ạ?', to: 'dep' } ] },
          draw: { face: 'smile', ja: '図面をかく仕事が7割くらいです。機械の設計ですよ。', yomi: 'ずめんを かく しごとが ななわりくらいです。きかいの せっけいですよ。', vi: 'Việc vẽ bản vẽ kỹ thuật chiếm khoảng 70%. Là thiết kế máy đấy.', i: ['n', 'Khoảng 70% là thiết kế máy', 2], hub: 1 },
          spec: { face: 'think', ja: 'うーん、人によりますね。', yomi: 'うーん、ひとに よりますね。', vi: 'Ừm, cái đó thì tùy từng người.', o: [
            { ja: 'わかりました。', yomi: 'わかりました。', vi: 'Dạ, em hiểu rồi ạ.', m: 1, to: 'more' },
            { ja: '先輩は、専門を使っていますか。', yomi: 'せんぱいは、せんもんを つかっていますか。', vi: 'Các anh chị vào trước có dùng đúng chuyên ngành không ạ?', to: 'two' },
            { ja: 'たぶん、使えますよね。', yomi: 'たぶん、つかえますよね。', vi: 'Chắc là dùng được phải không ạ?', to: 'maybe1' } ] },
          two: { face: 'smile', ja: 'はい、2人が設計の仕事をしています。', yomi: 'はい、ふたりが せっけいの しごとを しています。', vi: 'Có chứ, 2 người đang làm thiết kế.', i: ['n', 'Có 2 người vào trước đang làm thiết kế', 2], hub: 1 },
          maybe1: { face: 'think', ja: 'そうですね、だいたい。', yomi: 'そうですね、だいたい。', vi: 'Ừ, đại khái là vậy.', i: ['n', 'Chắc là có, nhưng chưa rõ việc gì', 1], hub: 1 },
          jp: { face: 'smile', ja: '毎日使います。図面を読むときも、会議のときも、日本語です。', yomi: 'まいにち つかいます。ずめんを よむときも、かいぎのときも、にほんごです。', vi: 'Ngày nào cũng dùng. Đọc bản vẽ kỹ thuật hay họp hành đều bằng tiếng Nhật.', i: ['j', 'Mỗi ngày, khi đọc bản vẽ kỹ thuật và khi họp', 2], hub: 1 },
          dep: { ja: '最初は現場で勉強してもらいます。', yomi: 'さいしょは げんばで べんきょうして もらいます。', vi: 'Thời gian đầu, em sẽ học việc ở hiện trường nhé.', o: [
            { ja: 'わかりました。', yomi: 'わかりました。', vi: 'Dạ, em hiểu rồi ạ.', m: 1, to: 'more' },
            { ja: '先輩は、どのくらいでしたか。', yomi: 'せんぱいは、どのくらいでしたか。', vi: 'Các anh chị vào trước thì làm bao lâu ạ?', to: 'six' },
            { ja: '1年くらいですか。', yomi: 'いちねんくらいですか。', vi: 'Chắc khoảng 1 năm phải không ạ?', to: 'maybe' } ] },
          six: { ja: '去年の人は、6か月でした。', yomi: 'きょねんの ひとは、ろっかげつでした。', vi: 'Người vào năm ngoái thì làm 6 tháng.', i: ['t', '6 tháng, giống người vào năm ngoái', 2], hub: 1 },
          maybe: { face: 'think', ja: 'そうですね、だいたい。', yomi: 'そうですね、だいたい。', vi: 'Ừ, khoảng đó.', i: ['t', 'Khoảng 1 năm, nhưng chưa chắc', 1], hub: 1 }
        },
        hub: [
          { g: 'n', ja: '大学で勉強した専門を使う仕事ですか。', yomi: 'だいがくで べんきょうした せんもんを つかう しごとですか。', vi: 'Công việc này có dùng chuyên ngành em đã học ở đại học không ạ?', to: 'spec' },
          { g: 'j', ja: '仕事で、日本語をどんなときに使いますか。', yomi: 'しごとで、にほんごを どんなときに つかいますか。', vi: 'Trong công việc, em dùng tiếng Nhật vào những lúc nào ạ?', to: 'jp' },
          { g: 't', ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em sẽ làm ở hiện trường trong bao lâu ạ?', to: 'dep' },
          { end: 1, ja: 'ありません。ありがとうございます。', yomi: 'ありません。ありがとうございます。', vi: 'Dạ không ạ. Em cảm ơn.', m: 1 }
        ],
        res: { full: 'Bạn đã hỏi được đủ thông tin để quyết định. Vậy bạn có nhận lời làm ở công ty này không? Vì sao?', part: 'Bạn vẫn còn thiếu thông tin để quyết định. Khi công ty trả lời chung chung, bạn hỏi thêm về người đã vào làm trước nhé. Bạn có thể phỏng vấn lại, hoặc đi tiếp cũng được.', soft: 'Có một câu trả lời chưa chắc chắn. Khi bạn tự đoán rồi hỏi “phải không ạ”, người ta rất dễ gật đầu cho qua.' },
        reads: [
          { t: 'Chị Thanh: kỹ sư thiết kế cầu ở Tokyo', i: 'cau', ia: 'Một nữ kỹ sư cầm bản vẽ đứng trước cây cầu', m: 2, p: [
            'Chị Nguyễn Thị Yến Thanh học kỹ thuật xây dựng và tiếng Nhật ở một trường cao đẳng tại Việt Nam. Ra trường, chị làm khoảng 1 năm ở một công ty xây dựng có làm việc với Nhật.',
            'Lúc mới vào công ty I.S.S. ở Tokyo, chị chưa nói được nhiều tiếng Nhật. Khoảng 5 tháng đầu, chị ở Việt Nam làm thử việc từ xa, và có phiên dịch hỗ trợ. Khi mới sang Nhật, chị vẫn phải dùng thêm máy phiên dịch.',
            'Công việc đầu tiên của chị là thiết kế thiết bị hạ tầng: tính tải trọng và bố trí giá đỡ trên bản vẽ. Công ty còn đưa chị đến công trường và nhà máy để chị hiểu công việc hơn. Tháng 2/2025, chị chuyển sang nhóm thiết kế cầu.',
            'Trước đây, công ty khó giao những bản vẽ hạ tầng phức tạp cho công ty đối tác ở Việt Nam. Từ khi có chị, hai bên trao đổi được từng chi tiết bằng tiếng Việt, nên công ty mới giao được những bản vẽ đó.'],
            q: 'Ngoài chuyên môn, bạn có điều gì mà một kỹ sư Nhật không có?', s: ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html'] }
        ] }
    ],
    saved: [['si3', 'Ý kiến của bạn về thời gian ở hiện trường'], ['itv3', 'Thông tin bạn hỏi được khi phỏng vấn thử']],
    src: [['Cục Xuất nhập cảnh Nhật: ví dụ hồ sơ được duyệt và bị từ chối (Phụ lục 3)', 'https://www.moj.go.jp/isa/content/001413912.pdf'], ['Cục Phát triển vùng Kanto: đào thử và dò dưới lòng đất trước khi làm hố cáp', 'https://www.ktr.mlit.go.jp/ktr_content/content/000916103.pdf'], ['Tỉnh Shizuoka, 28/2/2020: máy xúc làm vỡ ống nước', 'https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/029/087/jiko-boushi-news20-20200228.pdf'], ['Cục Xuất nhập cảnh Nhật: quy định về đào tạo (Phụ lục 1)', 'https://www.moj.go.jp/isa/content/001413640.pdf'], ['Cục Kinh tế Kansai: phỏng vấn công ty Shinei Seiki, 8/2021', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf'], ['Esutech: gặp gỡ anh Lê Xuân Long', 'https://www.youtube.com/watch?v=a1K8plvezAY'], ['Factory Lab, 31/3/2023: phỏng vấn công ty Sanko Kogyo', 'https://lab-one.jp/article/t05'], ['Nikkan Kogyo, 7/2017: ông Hachigo Takahiro viết về Tam hiện', 'https://newswitch.jp/p/9633'], ['Nippon Steel Chemical & Material: phỏng vấn nhân viên', 'https://www.nscm.nipponsteel.com/recruit/people_introduction_08.html'], ['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], ['JP-MIRAI: visa Kỹ thuật, Tri thức nhân văn, Nghiệp vụ quốc tế là gì?', 'https://portal.jp-mirai.org/vi/work/s/highly-skilled-hr/gijinkoku-conditions-and-features'], ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html']]
  },

  /* ===================== 4 · Khó ===================== */
  4: {
    t: 'Đọc một lời mời làm việc', sub: 'Tin trên báo Nhật, giấy mời làm việc, và số tiền còn lại mỗi tháng', min: 10, lv: 'Khó',
    steps: [
      { k: 'video', h: 'Cùng một loại visa mà hai công việc khác hẳn nhau', p: 'Hai người Việt trong clip đều có visa Kỹ sư. Một người được lập trình máy, còn một người làm công việc dọn vệ sinh. Bạn thử tìm xem đến lúc nào thì người thứ hai vẫn còn kịp tránh được chuyện này.', ext: 'Bạn xem từ 1:05 đến 4:01, khoảng 3 phút, rồi quay lại đây nhé.', yt: 'coHMpWAbFNY', start: 65, end: 241, title: 'Phóng sự của NHK WORLD-JAPAN', from: 'NHK WORLD-JAPAN, 17/4/2025', subs: 1,
        itv: { i: 'nhk4', h: 'Phỏng vấn những người trong clip', p: 'Xem clip xong, bạn thử hỏi mỗi người một câu nhé.', c: 'Lời trong clip của NHK, dịch từ tiếng Anh và biên tập nhẹ cho dễ đọc. Gương mặt là hình vẽ.',
          chat: { n: 'Bốn người trong phóng sự', r: 'NHK WORLD-JAPAN, 17/4/2025', w: [['Kỹ sư người Việt ở Nagoya', { c: '#2C5BC4', q: 'work', hair: 'short' }], ['Người đại diện công ty', { c: '#4A5275', q: 'suit', hair: 'side', hc: '#5B5F70' }], ['Anh bị mất việc', { c: '#8C97AE', q: 'tee', hair: 'curly' }], ['Nhân viên tổ chức hỗ trợ người Việt', { c: '#3E7C6B', q: 'shirt', hair: 'bob' }]], l: [
            ['Anh đang làm việc gì ở Nhật ạ?', ['Có rất nhiều điều để học từ kỹ thuật Nhật Bản. Đây là một trải nghiệm rất đáng giá.'], 'Anh học ngành cơ khí ở Việt Nam. Bây giờ anh lập trình cho máy làm chi tiết chính xác, dùng trong thiết bị y tế và tên lửa.', 0],
            ['Vì sao công ty tuyển kỹ sư nước ngoài ạ?', ['Nhờ tuyển người từ nhiều nước, chúng tôi hiểu thêm về thị trường nước ngoài.', 'Rồi chúng tôi dùng hiểu biết đó để đưa công ty ra thế giới.'], 'Công ty này có 12 nhân viên người nước ngoài.', 1],
            ['Ở Nhật, điều gì khó nhất với anh ạ?', ['Khó nhất là tiếng Nhật. Người ta nói thì tôi hiểu được phần nào, nhưng tôi không tự nói được.'], 'Anh bị mất việc, và còn 3 tháng lương chưa được trả.', 2],
            ['Có nhiều bạn gặp chuyện như vậy không ạ?', ['Tôi bất ngờ vì có rất nhiều bạn trẻ bị mất việc và phải tìm đến chúng tôi nhờ giúp.', 'Nhiều bạn không nói được tiếng Nhật, nên có công ty lợi dụng điều đó.', 'Visa này lại chưa có nơi nào hỗ trợ các bạn. Khi có chuyện xảy ra thì rất dễ thành chuyện lớn.'], 'Trong số đó có một chị sang Nhật bằng visa Kỹ sư, nhưng công ty lại giao cho chị việc dọn vệ sinh ở quán ăn và khách sạn.', 3]
          ] }, q: 'Theo bạn, đến lúc nào thì chị ấy vẫn còn kịp tránh được chuyện này?' } },
      { k: 'news', key: 'news4', h: 'Báo Nhật nói gì về kỹ sư nước ngoài?', p: 'Đây là ba tin mới. Mỗi tin bị che mất một chỗ, bạn đoán thử trước rồi mở ra xem.', need: 'Bạn mở đủ 3 tin nhé.',
        reads: [{ t: 'Vào làm rồi, công ty đánh giá tiếng Nhật của bạn thế nào?', i: 'lop', ia: 'Lớp tiếng Nhật trong giờ làm việc, một nhân viên đang tập nghe điện thoại', m: 3, p: [
          'Fujikoso là công ty làm thiết bị tự động hóa ở tỉnh Ehime. Công ty có 73 nhân viên, khoảng một phần mười là người nước ngoài. Khi tuyển, công ty nhận người có tiếng Nhật khoảng N3.',
          'Sau khi vào làm, nhân viên nước ngoài được học tiếng Nhật 2 buổi mỗi tuần, mỗi buổi khoảng 4 giờ, ngay trong giờ làm việc. Lớp học này không phải để luyện thi. Mọi người tập nghe điện thoại của khách hàng và tập những tình huống có thật ở công ty.',
          'Công ty cũng nói rõ với nhân viên: học tiếng Nhật là một phần của công việc, và công ty cũng xét kết quả học tập khi đánh giá nhân viên.',
          'Ngành xây dựng cũng cần tiếng Nhật. Báo cáo ngày 31/3/2026 của Bộ Đất đai, Hạ tầng Nhật giới thiệu 15 công ty xây dựng muốn tuyển kỹ sư nước ngoài, trong đó 13 công ty yêu cầu từ N3 trở lên.',
          'Còn một khó khăn mà ít ai nói trước cho bạn: tiếng địa phương. Ở công ty xây dựng Uematsu, tỉnh Saga, một nhân viên người Việt kể rằng điều khó đầu tiên của mình là nghe tiếng địa phương Saga.'],
          q: 'Trong 6 tháng tới, bạn sẽ luyện phần nào trước: nghe, nói hay từ chuyên ngành? Vì sao?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'offer', key: 'offer4', h: 'Tìm những chỗ cần hỏi lại', p: 'Bạn bấm vào những dòng mà mình muốn hỏi lại công ty trước khi ký. Dòng được chọn sẽ có màu vàng.', need: 'Bạn chọn ít nhất 3 dòng rồi bấm Xem nhận xét nhé.', head: 'Lời mời làm việc', job: 'Kỹ sư cơ khí', made: 'Tờ giấy này do khóa học soạn ra để luyện tập.',
        rows: [
          { l: 'Ký hợp đồng với', v: 'Công ty X (dịch vụ nhân lực)', hot: 1, w: 'Đây là hình thức phái cử (派遣, đọc là haken): bạn ký với công ty X nhưng làm việc ở công ty khác. Hình thức này hợp pháp, nhưng bạn phải biết tên công ty mà mình sẽ đến làm.' },
          { l: 'Nơi làm việc', v: 'Theo sự sắp xếp của công ty', hot: 1, w: 'Chưa có địa chỉ thì bạn chưa biết mình sẽ làm việc gì, ở đâu. Hãy hỏi tên nhà máy, và hỏi xem sau này có bị chuyển đi nơi khác không.' },
          { l: 'Công việc', v: 'Kỹ sư cơ khí và các công việc liên quan', hot: 1, w: 'Cụm “các công việc liên quan” rộng quá, việc gì cũng có thể tính vào. Bạn hãy xin công ty ghi rõ hằng ngày làm những việc gì, mỗi việc chiếm bao nhiêu phần thời gian.' },
          { l: 'Lương tháng', v: '230.000 yên, đã gồm 40 giờ làm thêm', hot: 1, w: 'Ở Nhật có cách trả lương này. Nhưng như vậy nghĩa là lương cơ bản thấp hơn con số 230.000 yên khá nhiều. Bạn hãy hỏi lương cơ bản là bao nhiêu, và nếu làm thêm quá 40 giờ thì tính thế nào.' },
          { l: 'Loại hợp đồng', v: '1 năm, có xét gia hạn', hot: 1, w: 'Hợp đồng có thời hạn thì bạn nên hỏi thêm: cần những gì để được gia hạn, và khi nào thì được làm nhân viên chính thức (正社員)? Đến ga 9, anh Huỳnh Tấn Sang sẽ kể anh đã được chuyển thành nhân viên chính thức như thế nào.' },
          { l: 'Các khoản bị trừ', v: 'Thuế, bảo hiểm, tiền nhà 35.000 yên', hot: 0, w: 'Đây là những khoản thường gặp. Nhưng bạn vẫn nên hỏi xem mỗi tháng mình còn nhận được bao nhiêu.' },
          { l: 'Khoản khác', v: 'Đặt cọc 3.000 USD, trả lại sau 2 năm', hot: 1, bad: 'Sai luật', w: 'Bạn đừng đóng khoản này. Luật Việt Nam không cho thu tiền ký quỹ của người sang Nhật làm việc, dù là ngành nào. Luật Nhật cũng cấm công ty bắt nhân viên chịu tiền phạt khi nghỉ việc giữa chừng. Nếu có ai đòi tiền cọc, bạn báo cho Thầy Cô ngay nhé.' },
          { l: 'Đào tạo', v: '6 tháng ở xưởng cùng nhân viên mới người Nhật', hot: 0, w: 'Có thời hạn rõ ràng, và người Nhật cũng làm như vậy. Đúng với điều kiện bạn đã học ở ga 3.' }
        ], after: 'Một lời mời có vài chỗ chưa rõ thì chưa chắc đã là xấu. Quan trọng là khi bạn hỏi, công ty trả lời thế nào. Riêng tiền cọc thì khác: đó là khoản sai luật, bạn đừng đóng.' },
      { k: 'net', key: 'net4', h: 'Mỗi tháng bạn còn lại bao nhiêu tiền?', p: 'Bạn kéo 4 thanh theo cách mà mình định sống ở Nhật. Số tiền còn lại là để dành, và để phòng lúc ốm đau.', need: 'Bạn bấm xem cả năm thứ hai nữa, rồi kéo sao cho số tiền còn lại không bị âm nhé.',
        l: { l: ['Lương', 20, 30], h: ['Tiền nhà', 2, 7], a: ['Ăn uống, đi lại, điện thoại', 4, 10], g: ['Gửi về nhà', 0, 12] }, start: { l: 23, h: 4, a: 6, g: 8 },
        cap: 'Đây là số ước tính theo mức lương 23 man. Số tiền bị trừ thật thì tùy vào tỉnh, công ty và thu nhập năm trước của bạn. 1 man là 10.000 yên.', src: ['axxis, 14/4/2026: lương 23 man bị trừ những khoản nào', 'https://axxis.co.jp/magazine/59237'],
        /* cách tính thuế cư trú, học viên bấm mở mới thấy. rows: [dòng chữ, số tiền, chữ Nhật, kiểu]; kiểu s = dòng tổng, r = kết quả cuối */
        tax: { t: 'Thuế cư trú được tính thế nào?', p: ['Thuế cư trú (住民税) là tiền bạn đóng cho tỉnh và thành phố nơi mình ở. Thuế này tính theo thu nhập của năm trước, nên trong năm đầu ở Nhật, bạn chưa phải đóng.'],
          h: 'Ví dụ: lương 23 man, làm đủ 12 tháng', rows: [['Thu nhập cả năm', '276 man', '', 's'], ['Trừ phần giảm cho người đi làm công ty', '− 91 man', '給与所得控除'], ['Trừ tiền bảo hiểm đã đóng', '− 42 man', '社会保険料控除'], ['Trừ phần giảm cho mọi người', '− 43 man', '基礎控除'], ['Phần phải tính thuế', '100 man', '', 's'], ['Thuế 10% của 100 man', '10 man'], ['Cộng khoản cố định mỗi năm', '0,5 man'], ['Thuế cả năm', '10,5 man', '', 's'], ['Mỗi tháng đóng', 'khoảng 8.700 yên', '', 'r']],
          p2: ['Công ty trừ dần vào lương, từ tháng 6 năm nay đến tháng 5 năm sau.', 'Nếu bạn sang Nhật vào giữa năm thì thu nhập năm đầu ít hơn, nên năm thứ hai đóng ít hơn ví dụ này. Nếu nghỉ việc hoặc về nước, bạn vẫn phải đóng phần thuế còn lại.'],
          s: 'Các con số đã làm tròn cho dễ hiểu.', src: ['Quận Minato, Tokyo: cách tính thuế cư trú', 'https://www.city.minato.tokyo.jp/kazei/kurashi/zekin/juminze/tominze/kesan.html'] } },
      { k: 'card3', key: 'card', max: 3, h: 'Trước khi ký, bạn sẽ hỏi 3 điều gì?', p: 'Ở buổi phỏng vấn trong ga 3, bạn đã tập hỏi về công việc hằng ngày và thời gian ở hiện trường. Lần này, bạn chọn 3 điều về tiền và hợp đồng mà nếu hiểu sai thì bạn sẽ thiệt nhiều nhất.', need: 'Bạn chọn đủ 3 điều nhé.', /* skip: hai điều đã hỏi ở ga 3, không hiện nữa; giữ chỗ trong opts để bài đã lưu không bị lệch */ skip: [1, 2], head: 'Trước khi ký, mình sẽ hỏi', pics: ['office', 'wrench', 'calendar', 'yen', 'wallet', 'nofee', 'docpen', 'phone'],
        opts: ['Mình ký với công ty nào và làm việc ở đâu', 'Hằng ngày làm những việc gì, mỗi việc bao nhiêu thời gian', 'Làm ở hiện trường bao lâu, sau đó làm gì', 'Lương cơ bản và cách tính tiền làm thêm', 'Số tiền thật sự nhận được mỗi tháng', 'Tất cả các khoản phí mình phải đóng', 'Hợp đồng bao lâu, cần gì để được gia hạn', 'Số điện thoại để gọi khi gặp chuyện'],
        after: 'Bạn thử giải thích cho một người bạn nghe: vì sao mình không chọn 3 điều còn lại?',
        word: { ja: '手取り', yomi: 'てどり', vi: 'số tiền thật sự nhận được sau khi trừ các khoản', note: 'Muốn hỏi công ty, bạn nói: “Trừ hết các khoản rồi thì em nhận được bao nhiêu ạ?” (手取りは いくらですか。)' } }
    ],
    saved: [['offer4', 'Những dòng bạn muốn hỏi lại'], ['net4', 'Tiền mỗi tháng'], ['card', 'Ba điều cần hỏi trước khi ký']],
    src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], ['NHK WORLD-JAPAN, 17/4/2025', 'https://www.youtube.com/watch?v=coHMpWAbFNY'], ['Kyodo, đăng trên Kumanichi, 16/10/2026', 'https://kumanichi.com/articles/2047152'], ['Nikkei, 26/11/2026', 'https://ngc.nikkei.com/hclab/article/DGXZQOCD205JB020112026000000/?n_cid=TPRN0002'], ['axxis, 14/4/2026: các khoản trừ từ lương 23 man', 'https://axxis.co.jp/magazine/59237'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'], ['Cục Kinh tế Kyushu: tập chuyện công ty tuyển người nước ngoài, tháng 3/2023 (はじめての高度外国人材採用事例集), công ty Uematsu, trang 5', 'https://www.kyushu.meti.go.jp/seisaku/kokusai/ryugakusei.html'], ['Bộ Đất đai, Hạ tầng Nhật, 31/3/2026, trang 55', 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/content/002003879.pdf'], ['Kyodo, đăng trên Akita Sakigake, 3/4/2026', 'https://www.sakigake.jp/news/article/20260403CO0174/'], ['Cục Xuất nhập cảnh Nhật', 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html'], ['Luật Người lao động Việt Nam đi làm việc ở nước ngoài (69/2020/QH14), Điều 7 và Điều 25', 'https://vbpl.vn/TW/Lists/vbpq/Attachments/146643/69.2020.QH14.doc'], ['Thư viện Pháp luật, 7/3/2024: đi làm việc ở Nhật thì không phải ký quỹ (Nghị định 112/2021, Phụ lục II)', 'https://thuvienphapluat.vn/phap-luat/nguoi-lao-dong-co-phai-ky-quy-voi-doanh-nghiep-dich-vu-dua-nguoi-lao-dong-viet-nam-di-lam-viec-tai--68556-142064.html'], ['Bộ Y tế, Lao động và Phúc lợi Nhật: sổ tay điều kiện lao động cho người nước ngoài, mục 7, Điều 16 Luật Tiêu chuẩn lao động', 'https://www.mhlw.go.jp/content/001648919.pdf'], ['Quận Minato, Tokyo: cách tính thuế cư trú', 'https://www.city.minato.tokyo.jp/kazei/kurashi/zekin/juminze/tominze/kesan.html'], ['Bộ Nội vụ và Truyền thông Nhật: thuế cư trú của người nước ngoài', 'https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/individual-inhabitant-tax.html']]
  },

  /* ===================== 5 · Khó ===================== */
  5: {
    t: 'Năm đầu làm kỹ sư ở Nhật', sub: 'Một ngày có 6 tình huống, bạn chọn cách xử lý hợp lý nhất', min: 11, lv: 'Khó',
    steps: [
      /* pri: bốn điều có thể đang được ưu tiên, tính từ chữ p của các cách học viên chọn. g = điểm tốt, l = điều cần để ý */
      { k: 'day', key: 'day6', h: 'Ngày thứ 30 ở Nhật', p: 'Hôm nay bạn gặp 6 tình huống. Tình huống nào cũng có một cách xử lý hợp lý nhất. Bạn bấm vào nơi làm việc để bắt đầu nhé.', need: 'Bạn trả lời hết 6 tình huống nhé.', vers: CDKS_DAY,
        rt: 'Hôm nay, bạn ưu tiên điều gì?',
        pri: {
          a: { t: 'Làm chắc chắn', pic: 'shield', g: 'Bạn hay hỏi lại và báo trước khi làm. Công ty Nhật rất coi trọng điều này.', l: 'Lúc gấp, bạn nhớ nêu luôn ý kiến của mình, đừng chỉ chờ người khác quyết định.' },
          n: { t: 'Làm cho nhanh', pic: 'clock', g: 'Bạn muốn việc xong sớm, không để ai phải chờ.', l: 'Nhưng ở Nhật, làm đúng và báo trước quan trọng hơn làm nhanh. Trước khi làm, bạn dành một phút để hỏi lại nhé.' },
          h: { t: 'Học hỏi', pic: 'bulb', g: 'Bạn hay tự tìm hiểu và tranh thủ học thêm.', l: 'Có những việc cần báo ngay, tìm hiểu sau cũng được. Bạn cũng nhớ nghỉ cho đủ nhé.' },
          s: { t: 'Giữ sức', pic: 'tea', g: 'Bạn biết nghỉ đúng lúc, nhờ vậy sẽ làm được lâu dài.', l: 'Trước khi nghỉ hoặc ra về, bạn báo một câu để mọi người biết việc đang đến đâu nhé.' }
        },
        even: 'Bạn không nghiêng hẳn về điều nào, mà tùy tình huống để chọn. Lúc đi làm, điều nào không chắc thì bạn cứ hỏi lại trước nhé.',
        say: ['Đúng cả 6 tình huống rồi! Sang Nhật, bạn cứ giữ cách làm này nhé.', 'Bạn bấm vào giờ có dấu chấm than để xem lại cách nên làm nhé. Biết trước từ bây giờ thì lúc đi làm sẽ đỡ bỡ ngỡ.'],
        reads: [{ t: 'Hết giờ làm, ba kỹ sư ở SOLIZE làm gì?', i: 'ngoaigio', ia: 'Ba người ngoài giờ làm: tập yoga, câu cá, leo núi', m: 1, p: [
          'SOLIZE là một công ty Nhật chuyên thiết kế 3D, phân tích và in 3D. Ba kỹ sư nước ngoài làm ở đây kể về cuộc sống của mình.',
          'May là người Myanmar, vào công ty năm 2019. Cuối tuần, May tập yoga và đi ăn ngoài. Lúc đầu May vào làm kỹ sư CAD, nhưng sau đó được chuyển sang nhóm thử nghiệm. Học công nghệ mới thì vất vả, nhưng cấp trên và các anh chị đi trước giúp May rất nhiều.',
          'Mahmoud là người Ai Cập, vào công ty năm 2020. Công ty cho nhân viên tự chọn giờ bắt đầu làm, nên tan làm là Mahmoud đi tập kickboxing. Ngày nghỉ thì Mahmoud đi câu cá ở Kanagawa.',
          'Aurélien là người Pháp, từng làm một năm ở nhà máy điện hạt nhân bên Pháp, rồi vào công ty này năm 2023. Aurélien học tiếng Nhật qua phim, còn cuối tuần thì đi leo núi với bạn bè.'], q: 'Sang Nhật rồi, bạn vẫn muốn giữ thói quen nào của mình?', s: ['Connect Times: kỹ sư nước ngoài ở SOLIZE', 'http://media.connectiu.com/workinjapan/solize'] }] },
      { k: 'video', by: {
          ct: { h: 'Kỹ sư công trường làm những việc gì?', p: 'Hai kỹ sư của Esuhai kể về công việc ở công trường. Bạn thử đếm xem có mấy việc.', yt: 'HHQaCJMbbCQ', start: 68, end: 110, title: 'Hai kỹ sư công trường kể về công việc', from: 'Anh Nguyễn Thanh Huy và anh Huỳnh Mai Bảo Lâm, lớp KS15, sang Nhật năm 2019',
            itv: { i: 'huylam5', h: 'Phỏng vấn anh Huy và anh Lâm', p: 'Xem clip xong, bạn thử hỏi hai anh 3 câu nhé.',
              chat: { n: 'Anh Huy và anh Lâm', r: 'Kỹ sư công trường, sang Nhật năm 2019', w: [['Anh Huy', { c: '#2C5BC4', q: 'work', hair: 'short', helm: '#FFC93C' }], ['Anh Lâm', { c: '#E08A2E', q: 'work', hair: 'short', helm: '#FFF' }]], l: [
                ['Anh Huy ơi, ở công trường anh làm việc gì ạ?', ['Mình quản lý trực tiếp ở công trường. Bên giao công trình gửi bản vẽ tới thì mình xử lý lại.', 'Mình là người kết nối giữa họ và các nhà thầu bên dưới.'], '', 0],
                ['Còn anh Lâm, việc chính của anh là gì ạ?', ['Việc của mình là triển khai kế hoạch thi công theo bản vẽ.', 'Mình làm việc với các bên công nhân để họ thi công đúng tiến độ, đúng chất lượng.'], '', 1],
                ['Ngoài ra, anh còn lo việc gì nữa ạ?', ['Thứ hai, mình quản lý an toàn và vệ sinh của công trình.', 'Thứ ba, mình quản lý ảnh và video của toàn bộ quá trình thi công.'], '', 1]
              ] }, q: 'Bạn đếm được mấy việc? Việc nào làm bạn bất ngờ nhất?' } },
          xg: { h: 'Công ty Nhật dạy việc như thế nào?', p: 'Anh Long từng đi làm ở Việt Nam rồi mới sang Nhật. Anh so sánh cách dạy việc ở hai nước.', yt: 'a1K8plvezAY', start: 220, end: 291, title: 'Anh Lê Xuân Long kể về cách công ty Nhật dạy việc', from: 'Anh Lê Xuân Long, kỹ sư thiết kế máy ở Tokyo, sang Nhật cuối năm 2015',
            itv: { i: 'long5', h: 'Phỏng vấn anh Long', p: 'Xem clip xong, bạn thử hỏi anh 3 câu nhé.',
              chat: { n: 'Anh Lê Xuân Long', r: 'Kỹ sư thiết kế máy ở Tokyo', w: [['Anh Long', { c: '#3E7C6B', q: 'shirt', hair: 'short', gl: 1 }]], l: [
                ['Anh có kinh nghiệm rồi, sang Nhật có phải học lại từ đầu không ạ?', ['Ở Nhật có một điều rất hay. Khi bạn mới sang, dù có kinh nghiệm hay không, họ cũng chỉ dẫn từ cái cơ bản nhất.', 'Họ cho bạn làm việc đơn giản trước, rồi dần dần mới giao việc khó.']],
                ['Như vậy có khác lúc anh làm ở Việt Nam không ạ?', ['Mình cảm thấy điều đó khác rất nhiều so với nhiều công ty ở Việt Nam.', 'Ngày xưa mình đi làm, hầu như nơi nào cũng yêu cầu đã vào là phải làm được việc ngay. Quy trình đào tạo thì gần như không kỹ lắm.']],
                ['Được chỉ dẫn lại từ đầu, anh thấy thế nào ạ?', ['Người mới ra trường hay đã ra trường lâu rồi cũng đều được chỉ dẫn rất cơ bản.', 'Nhờ vậy, mình thấy tự tin hơn khi làm việc.']]
              ] }, q: 'Nếu được chỉ lại những điều mình đã biết, bạn sẽ thấy thế nào?' } },
          vp: { h: 'Chưa biết hết mọi thứ thì có làm được không?', p: 'Một kỹ sư IT của Esuhai trả lời câu hỏi đó.', yt: 'm_Vu5Z2Gnjg', start: 142, end: 179, title: 'Kỹ sư IT ở công ty Technohama kể về công việc', from: 'Kỹ sư IT người Việt ở công ty Technohama',
            itv: { i: 'it5', h: 'Phỏng vấn kỹ sư IT', p: 'Xem clip xong, bạn thử hỏi Senpai 3 câu nhé.',
              chat: { n: 'Kỹ sư IT người Việt', r: 'Công ty Technohama', w: [['Kỹ sư IT', { pic: 'laptop' }]], l: [
                ['Senpai ơi, làm IT ở Nhật có khó không ạ?', ['Mình từng nghĩ làm IT bên Nhật thì rất là khó.', 'Nhưng sau khi vào công ty, mình nghĩ chỉ cần có kiến thức nền từ đại học thì cơ bản cũng làm được việc.']],
                ['Những gì chưa biết thì phải làm sao ạ?', ['Mình vừa làm vừa học thêm kiến thức mới, thì công việc sẽ trôi chảy hơn.']],
                ['Còn tiếng Nhật thì sao ạ?', ['Đặc biệt là tiếng Nhật của mình cũng phải tốt một chút, để có thể trao đổi công việc với mọi người.']]
              ] }, q: 'Trong những môn đã học ở đại học, môn nào bạn thấy mình nắm chắc nhất?' } }
        } },
      { k: 'trade', key: 'senior', h: 'Đã ba tháng mà bạn vẫn chỉ được giao việc đo', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Bạn sẽ mở lời với leader thế nào?', ql: 'Trưởng phòng có thể sẽ hỏi lại',
        /* đổi từ cho đúng nghề */
        byf: {
          mt: [['việc đo', 'việc lấy mẫu'], ['cách đo tốt hơn', 'cách lấy mẫu nhanh hơn'], ['muốn làm thiết kế', 'muốn vận hành trạm'], ['học thêm CAD, rồi xin vẽ thử', 'học thêm về vận hành trạm, rồi xin làm thử một ca'], ['bản vẽ thật', 'nhật ký vận hành thật'], ['Em vẽ được', 'Em vận hành được']],
          rd: [['việc đo', 'việc chuẩn bị mẫu'], ['cách đo tốt hơn', 'cách chuẩn bị mẫu nhanh hơn'], ['muốn làm thiết kế', 'muốn làm nghiên cứu'], ['học thêm CAD, rồi xin vẽ thử', 'học thêm thống kê, rồi xin phân tích thử một bộ số liệu'], ['bản vẽ thật', 'bản phân tích thật'], ['Em vẽ được', 'Em phân tích được']],
          it: [['việc đo', 'việc kiểm thử'], ['cách đo tốt hơn', 'cách kiểm thử nhanh hơn'], ['muốn làm thiết kế', 'muốn lập trình'], ['học thêm CAD, rồi xin vẽ thử', 'học thêm lập trình, rồi xin viết thử một chức năng'], ['bản vẽ thật', 'chương trình thật'], ['Em vẽ được', 'Em viết được']] },
        p: 'Bạn thấy mình làm được nhiều hơn thế. Nhưng nhân viên Nhật vào cùng đợt với bạn cũng đang chỉ làm việc đo. Bạn bấm vào từng hình để xem các cách xử lý.',
        pBy: { y2: 'Ở Việt Nam, bạn đã tự phụ trách một phần việc. Còn ở đây, bạn vẫn chỉ được giao việc đo. Bạn bấm vào từng hình để xem các cách xử lý.', y4: 'Ở Việt Nam, bạn từng tự làm trọn một dự án. Còn ở đây, bạn và nhân viên Nhật vào cùng đợt vẫn chỉ được giao việc đo. Bạn bấm vào từng hình để xem các cách xử lý.', lead: 'Ở Việt Nam, bạn từng dẫn dắt một nhóm 5 người. Còn ở đây, bạn chỉ được giao việc đo, và người hướng dẫn lại nhỏ hơn bạn 3 tuổi. Bạn bấm vào từng hình để xem các cách xử lý.' },
        opts: [
          { v: 'wait', pic: 'caliper', t: 'Làm thật tốt việc đo và chờ được giao việc mới', g: ['Công ty thấy bạn làm việc chắc chắn, đáng tin', 'Bạn đỡ mệt, không phải làm thêm gì'], l: ['Không ai biết bạn muốn gì', 'Có thể phải chờ rất lâu mới được giao việc mới'], q: 'Em muốn làm thiết kế mà sao không nói sớm?' },
          { v: 'tell', pic: 'talk', t: 'Xin gặp riêng cấp trên để nói mong muốn của mình', g: ['Cấp trên biết rõ bạn muốn làm gì', 'Bạn có thể được giao việc mới sớm hơn'], l: ['Nói sớm quá thì dễ bị hiểu lầm là chê việc', 'Phải chuẩn bị kỹ những gì mình sẽ nói'], q: 'Vậy theo em, việc đo hiện nay còn chỗ nào chưa tốt?' },
          { v: 'kaizen', pic: 'chart', t: 'Đề xuất cách đo tốt hơn', g: ['Bạn cho thấy năng lực ngay trong việc đang làm', 'Việc chung của cả nhóm cũng tốt lên'], l: ['Mất thời gian để chuẩn bị', 'Đề xuất đầu tiên có thể bị từ chối'], q: 'Làm theo cách này thì mỗi ngày tiết kiệm được bao nhiêu phút?' },
          { v: 'study', pic: 'cad', t: 'Buổi tối học thêm CAD, rồi xin vẽ thử', g: ['Có bản vẽ thật để cho mọi người xem', 'Bạn giỏi thêm một kỹ năng'], l: ['Ngủ ít hơn nên dễ mệt', 'Còn ít thời gian học tiếng Nhật'] , q: 'Em vẽ được rồi đấy. Nhưng nếu khách hàng gọi điện thì em có trả lời được không?' }
        ],
        voice: { ja: '単にワーカーとして働くことを求めると、本人も面白くないでしょう。', vi: 'Nếu chỉ bảo họ làm những việc tay chân đơn giản thì chính họ cũng chẳng thấy hứng thú gì.', who: 'Ông Nishijima Daisuke, Giám đốc công ty Nakano Seisakusho. Bốn kỹ sư người Việt vào công ty năm 2009, đến lúc phỏng vấn đều đã lên quản lý', d: 'Phỏng vấn tháng 9/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf' },
        reads: [{ t: 'Anh Hòa: từ kỹ sư thiết kế lên trưởng dự án sau 5 năm', i: 'truongda', ia: 'Trưởng dự án đang trình bày tiến độ cho cả nhóm', m: 3, p: [
          'Anh Nguyễn Văn Hòa tốt nghiệp Đại học Bách khoa Hà Nội, vào công ty Fujikoso tháng 2/2019. Công ty này làm thiết bị tự động hóa cho các nhà máy. Đến năm 2024, anh trở thành trưởng dự án.',
          'Hiện nay, anh thiết kế máy bằng CAD 3D theo yêu cầu của khách hàng, lập kế hoạch, theo dõi tiến độ, và là người trao đổi chính với khách hàng.',
          'Điều anh thấy khó nhất là viết email và nghe điện thoại bằng tiếng Nhật, đặc biệt là dùng kính ngữ. Anh cũng thấy làm trưởng dự án khác hẳn với ngồi vẽ, vì mình phải chịu trách nhiệm cho cả nhóm.',
          'Anh nhận ra mọi người trong bộ phận ít nói chuyện với nhau, nên đề xuất công ty tổ chức hoạt động chung để mọi người gần gũi hơn. Công ty đã làm theo đề xuất này.',
          'Công ty cho biết, người được chọn làm trưởng dự án phải có kiến thức về thiết bị và có kinh nghiệm, còn là người nước nào thì không quan trọng.'],
          q: 'Trong 5 năm đó, bạn nghĩ giai đoạn nào quan trọng nhất? Để làm được như anh Hòa, bạn cần có thêm những gì?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'field', key: 'field', tik: ['Visa Kỹ sư', 'https://tikme.com/visa/ky-su', 'Có công việc từng năm của mỗi ngành.'], h: 'Sáu năm đầu của bạn', p: 'Bạn kéo từng thẻ vào đúng giai đoạn, hoặc bấm vào giai đoạn đó.', p0: 'Bạn chọn ngành của mình nhé.', need: 'Bạn xếp hết 5 thẻ nhé.', z: ['Trước khi bay', 'Năm 1 đến năm 3', 'Năm 4 đến năm 6'], no: ['Việc này đến sớm hơn. Bạn thử lại nhé.', 'Việc này đến muộn hơn. Bạn thử lại nhé.'],
        done: 'Ba năm đầu là để học việc cho thật chắc. Khi đã đạt N2 và có chứng chỉ, bạn mới được giao phụ trách.', src: 'Theo Tikme. Mức lương là con số ước tính. 1 man là 10.000 yên, còn 1 triệu yên là 100 man.', la: '20–25 man/tháng', lb: '4,3–5,3 triệu yên/năm' },
      { k: 'two', key: 'feel', h: 'Qua ga này, bạn hiểu thêm điều gì?', p: 'Khi lên lớp, Thầy Cô sẽ hỏi thêm bạn về 2 câu này.', need: 'Bạn điền cả hai ô nhé.',
        f: [{ k: 'like', pic: 'thumb', l: 'Phần việc mà mình thấy hợp với mình', ph: 'Ví dụ: tìm nguyên nhân gây lỗi bằng số liệu' }, { k: 'worry', pic: 'worry', l: 'Điều mình lo nhất là gì, vì sao lo?', ph: 'Ví dụ: mình sợ không theo kịp cuộc họp sáng, vì mình nghe còn yếu' }] }
    ],
    saved: [['day6', 'Sáu tình huống trong một ngày'], ['senior', 'Cách bạn xử lý khi mãi chưa được giao việc mới'], ['field', 'Ngành bạn đã xem'], ['feel', 'Điều bạn hiểu thêm']],
    src: [['Esutech: phỏng vấn kỹ sư tại Nhật Bản', 'https://www.youtube.com/watch?v=HHQaCJMbbCQ'], ['Esutech: gặp gỡ anh Lê Xuân Long', 'https://www.youtube.com/watch?v=a1K8plvezAY'], ['Esutech: phỏng vấn kỹ sư ở công ty Technohama', 'https://www.youtube.com/watch?v=m_Vu5Z2Gnjg'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Cục Kinh tế Kansai: phỏng vấn công ty Nakano Seisakusho, 9/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'], ['Bộ Y tế, Lao động và Phúc lợi Nhật: giáo dục an toàn ở nhà máy, quy tắc “dừng, gọi, chờ” khi có bất thường (止める・呼ぶ・待つ)', 'https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/anzen/dl/120424-13.pdf']]
  },

  /* 6 đến 9 nằm ở content-p2.js, 10 đến 13 ở content-p3.js, 14 đến 17 ở content-p4.js, 18 và 19 ở content-p5.js */
};

/* ---------- MỖI GA (0.6.0) ----------
   arr: lời Shin lúc tàu vào ga. parts: các chặng của ga, [tên, một câu mô tả, màn đầu, màn cuối, số phút], số màn theo CDKS_ACTS[n].steps.
   keep: đúc kết cuối ga. k: 3 điều chính, do: việc trong tuần này, eng: điều rút ra từ chuyện kỹ thuật của ga.
   Ga mới có hoạt động thì thêm parts và keep cho ga đó. */
var CDKS_GA = {
  puz: [1], /* ga có trò ghép 12 mảnh hình ở phần Khởi động (puzzle.js) */
  arr: {
    1: 'Đây là ga đầu tiên, ở Okinawa. Tại đây, bạn sẽ trả lời câu hỏi: vì sao mình chọn Nhật?',
    2: 'Tàu vũ trụ Hayabusa2 được phóng lên từ tỉnh Kagoshima. Ở ga này, bạn sẽ tập tìm nguyên nhân của một lỗi trong xưởng.',
    3: 'Kumamoto là nơi làm ra cảm biến ảnh cho điện thoại. Ở ga này, bạn sẽ thử làm người xét visa Kỹ sư.',
    4: 'Nagasaki có một chiếc cần trục đã hơn 100 tuổi. Ở ga này, bạn sẽ tập đọc một lời mời làm việc.',
    5: 'Vùng này là quê của hãng robot Yaskawa. Ở ga này, bạn sẽ thử làm kỹ sư trong một ngày.',
  },
  parts: {
    1: [['Vì sao bạn chọn Nhật', 'Kinh nghiệm, ngành và hai lý do lớn nhất của bạn', 1, 3, 3], ['Đường đến ngày bay', 'Có năm bước, xem bạn đang ở bước nào', 4, 4, 2], ['Năm năm tới', 'Xem kế hoạch rõ đến đâu, viết lời nhắn và ký tên', 5, 6, 3]],
    2: [['Người lập trình 81 tuổi', 'Xem clip, rồi phỏng vấn cô Wakamiya', 1, 1, 3], ['Tìm nguyên nhân gây lỗi', 'Tự lọc số liệu của xưởng để kiểm tra', 2, 2, 3], ['Báo cáo cho Trưởng phòng', 'Ghép tin nhắn, rồi viết về một vấn đề của bạn', 3, 4, 3]],
    3: [['Xét hồ sơ visa', 'Tìm hồ sơ làm đúng chuyên ngành', 1, 2, 4], ['Tiếng Nhật và hiện trường', 'Nghe chỉ thị, dùng phần mềm, đọc bản vẽ', 3, 4, 5], ['Ba câu hỏi công ty', 'Chuẩn bị 3 câu hỏi, rồi phỏng vấn thử', 5, 5, 4]],
    4: [['Hai người sang Nhật cùng visa Kỹ sư', 'Phóng sự NHK, dài khoảng 3 phút', 1, 1, 4], ['Ba tin trên báo Nhật', 'Đoán chỗ bị che, rồi mở ra xem', 2, 2, 3], ['Lời mời làm việc và tiền lương', 'Tìm dòng cần hỏi lại, tính số tiền còn lại', 3, 4, 4], ['Ba điều cần hỏi trước khi ký', 'Lưu thành ảnh để mang theo', 5, 5, 2]],
    5: [['Một ngày làm việc', 'Sáu tình huống, bạn chọn cách hợp lý nhất', 1, 1, 4], ['Chuyện thật ở chỗ làm', 'Kỹ sư của Esuhai kể, rồi đến một tình huống khó', 2, 3, 4], ['Sáu năm đầu của bạn', 'Xếp việc vào từng giai đoạn, rồi viết điều bạn hiểu thêm', 4, 5, 3]]
  },
  /* xong một chặng thì trang ga nhắc lại ý chính của chặng đó: mỗi số là một điều trong keep[ga].k, đếm từ 0; -1 là không nhắc */
  keep: {
    1: { k: ['Lý do đi Nhật phải là lý do của chính mình. Lúc nản, bạn hãy nhớ lại lý do đó.', 'Từ hôm nay đến ngày bay có 5 bước. Học tiếng Nhật là bước dài nhất, nên bạn bắt đầu ngay nhé.', 'Chưa có kế hoạch 5 năm cũng không sao. Đến cuối khóa, bạn sẽ viết xong.'], do: 'Kể cho một người thân nghe hai lý do mình muốn đi Nhật, rồi hỏi xem người đó nghĩ gì.', eng: 'Muốn làm tấm acrylic dày 60 cm thì phải dán nhiều tấm lại với nhau. Hãng Nippura đã tự làm ra loại keo để dán. Khi chưa có ai làm trước, kỹ sư phải tự tìm ra cách.' },
    2: { k: ['Khi nghe ai đó giải thích, bạn hãy kiểm tra bằng số liệu rồi hãy tin.', 'Muốn so sánh hai nhóm, bạn tách số liệu ra trước: ca nào, lô nào.', 'Một báo cáo tốt có 3 phần: số liệu, điều mình đang đoán, và giờ sẽ báo lại.'], do: 'Chọn một vấn đề ở trường hoặc ở chỗ làm, rồi ghi số liệu trong 3 ngày.', eng: 'Hayabusa2 đặt mục tiêu lấy về 0,1 gam đất đá, và thực tế đã mang về khoảng 5,4 gam. Mục tiêu có con số cụ thể thì mình mới biết là đã đạt hay chưa.' },
    3: { k: ['Với visa Kỹ sư, công việc phải cần chuyên môn và phù hợp với ngành mình đã học. Xem tin tuyển dụng, bạn kiểm tra điều này trước nhé.', 'Kỹ sư dùng tiếng Nhật mỗi ngày: nghe chỉ thị, dùng phần mềm, đọc bản vẽ. Ra hiện trường học việc cũng tốt, miễn là có thời hạn rõ.', 'Khi phỏng vấn, bạn nhớ hỏi 3 điều: công việc có đúng ngành không, dùng tiếng Nhật lúc nào, và làm ở hiện trường bao lâu.'], do: 'Mỗi ngày dành 5 phút đọc to 3 câu hỏi công ty bằng tiếng Nhật.', eng: 'Sony chuyển phần dây dẫn ra phía sau cảm biến, nhờ vậy ánh sáng vào được nhiều hơn. Có khi chỉ cần đổi cách sắp xếp là giải quyết được vấn đề.' },
    4: { k: ['Cùng một loại visa nhưng công việc có thể khác nhau rất nhiều. Vì vậy, bạn cần xem cụ thể mình sẽ làm việc gì.', 'Chỗ nào chưa rõ thì hỏi trước khi ký. Nhìn cách công ty trả lời, bạn sẽ biết thêm nhiều điều về công ty đó.', 'Lương ghi trên giấy khác với số tiền nhận được. Bạn tính xem còn lại bao nhiêu, rồi mới hứa gửi về nhà.'], do: 'Nhờ một người bạn đóng vai công ty, rồi tập hỏi 3 điều cần hỏi trước khi ký.', eng: 'Người ta hạ chiếc cần trục ở Nagasaki xuống để kiểm tra trước, rồi mới tính cách giữ gìn. Kỹ sư kiểm tra từ trước, chứ không đợi đến lúc hỏng.' },
    5: { k: ['Khi chưa chắc, bạn hỏi lại, nhắc lại hoặc báo trước rồi mới làm. Đoán rồi làm luôn thì dễ sai và phải làm lại.', 'Ở lại phụ đồng nghiệp thì học nghề nhanh hơn. Nhưng bạn cần hỏi rõ công ty: những giờ đó có được tính lương làm thêm không?', 'Muốn được giao việc khó hơn, bạn vừa phải làm chắc việc đang có, vừa phải nói rõ mình muốn làm gì.'], do: 'Mỗi tối, ghi lại một việc mình đã làm tốt và một việc mình muốn làm khác đi.', eng: 'Hãng Yaskawa làm động cơ điện từ năm 1915, nhưng đến năm 1977 mới bán con robot chạy điện đầu tiên. Họ làm được robot là nhờ đã giỏi về động cơ từ trước.' }
  }
};
