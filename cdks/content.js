/* =========================================================
   CDKS · NỘI DUNG (content.js)
   Mọi chữ học viên đọc nằm ở đây. Muốn sửa lời thì sửa file này.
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
var CDKS_VER = '0.6.0';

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

var CDKS_ACTS = {

  /* ===================== 1 · Làm quen ===================== */
  1: {
    t: 'Mục tiêu của bạn', sub: 'Vì sao bạn chọn Nhật, và bạn chấp nhận đổi điều gì?', min: 8, lv: 'Làm quen',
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
          { v: 've', pic: 'plane', t: 'Có vốn, có nghề rồi về nước', rep: 'Anh Hoàng Văn Thiệu đi theo hướng này. Bạn sẽ gặp anh ở ga 5.' },
          { v: 'nha', pic: 'heart', t: 'Lo cho gia đình', rep: 'Bạn nên tính sẵn mỗi tháng gửi bao nhiêu, và giữ lại bao nhiêu để học.' },
          { v: 'doi', pic: 'swap', t: 'Muốn đổi môi trường', rep: 'Bạn nên viết rõ mình không muốn gặp lại điều gì. Đổi nước chưa chắc đã hết điều đó.' },
          { v: 'khac', pic: 'pen', t: 'Lý do khác', own: 1, rep: 'Bạn viết càng cụ thể thì càng dễ chọn công ty.' }
        ] },
      { k: 'weigh', key: 'offer1', h: 'Bạn chọn công ty nào?', p: 'Kéo 4 thanh theo mức quan trọng với bạn. Thứ hạng của 3 công ty đổi ngay.', need: 'Bạn chọn 1 công ty và viết lý do nhé.', ph: 'Vì sao bạn chấp nhận phần mất này?',
        w: [['l', 'Lương', 'coins'], ['t', 'Làm thiết kế sớm', 'cad'], ['n', 'Dùng nhiều tiếng Nhật', 'jp'], ['h', 'Có người chỉ việc', 'talk']], lv: ['Không cần', 'Hơi cần', 'Cần', 'Rất cần'],
        opts: [
          { v: 'A', t: 'Công ty A', bg: 'shop', sc: [['factory', 20, 14, 1.65], ['robot', 142, 40, 1.35], ['team', 236, 58, 1]], m: { l: 5, t: 1, n: 2, h: 5 }, f: ['25 man', 'Lập trình, chạy máy', '4 người Việt cùng phòng'], l: 'Chưa có kế hoạch cho làm thiết kế.', q: 'Sau 3 năm, bạn sẽ ghi gì vào CV ngoài vận hành máy?' },
          { v: 'B', t: 'Công ty B', bg: 'day', sc: [['office', 24, 12, 1.7], ['jig', 150, 60, 1], ['cad', 230, 52, 1.1]], m: { l: 2, t: 3, n: 5, h: 4 }, f: ['20 man', 'Năm 1 ở xưởng, năm 2 học thiết kế', 'Bạn là người nước ngoài duy nhất'], l: 'Lương thấp nhất. Năm đầu dễ cô đơn.', q: 'Mỗi tháng ít hơn công ty A 5 man, bạn có gửi tiền về nhà được như dự định không?' },
          { v: 'C', t: 'Công ty C', bg: 'day', sc: [['valley', -10, 30, 1.6], ['rural', 90, 20, 1.6], ['blueprint', 228, 50, 1.1]], m: { l: 4, t: 5, n: 3, h: 1 }, f: ['23 man', 'Làm thiết kế ngay', '15 người, ở nông thôn'], l: 'Ít người chỉ việc, không có lớp tiếng Nhật.', q: 'Nếu bản vẽ của bạn sai, ai phát hiện trước khi đem đi gia công?' }
        ], src: 'Ba công ty do khóa đặt ra, cả ba đều đúng visa. 1 man là 10.000 yên, theo khoảng lương của Tikme.' },
      { k: 'level', key: 'clear0', art: 'years', h: 'Bạn đã có kế hoạch 5 năm chưa?', p: 'Kéo đến mức đúng với bạn hôm nay. Cuối khóa mình hỏi lại.', need: 'Bạn chọn một mức nhé.',
        lv: ['Chưa nghĩ đến', 'Có nghĩ, chưa viết ra', 'Biết ngành, chưa biết vị trí cụ thể', 'Có mốc cho 1–2 năm đầu', 'Có mốc cho cả 5 năm và cách kiểm tra'],
        rep: ['Phần 1 cho bạn thông tin, Phần 2 giúp bạn viết ra.', 'Viết ra thì mới thấy chỗ còn thiếu. Bạn sẽ viết ở ga 8.', 'Ga 5 cho bạn xem việc của từng ngành theo năm.', 'Bạn đã đi trước nhiều người. Hãy dùng khóa này để kiểm tra lại các mốc.', 'Bạn thử tìm một thông tin trong Phần 1 có thể làm kế hoạch phải đổi.'] },
      { k: 'seal', key: 'letter', h: 'Viết cho chính bạn lúc nản', p: 'Nếu có lúc muốn dừng, bạn cần nhớ điều gì? Viết 1 đến 3 câu.', need: 'Bạn viết rồi bấm Cất lại nhé.',
        ph: 'Ví dụ: Mình đã bỏ công việc cũ để đi. Trước khi dừng, hãy nói với thầy cô một lần đã.', btn: 'Cất lại', after: 'Đã cất. Bạn sẽ mở ra đọc lại ở ga 12, khi học về cách vượt lúc nản.',
        reads: [{ t: '20 lần phỏng vấn của anh Hà Ngọc Bách', m: 2, p: [
          'Anh Hà Ngọc Bách học Bách khoa Đà Nẵng, sau đó vào lớp KS5. Lúc đầu anh nghĩ mình có bằng đại học thì việc học và phỏng vấn sẽ không khó.',
          'Thực tế anh đi phỏng vấn 20 lần mới đậu, và học hơn 15 tháng. Anh nói: “Đã có lúc mình từng rất nản chí, nản rất nhiều! Nhưng điều đó không có nghĩa là sẽ bỏ cuộc.”',
          'Thời gian chờ lâu có một mặt tốt. Trước khi bay, anh đã đạt N2. Sang Nhật, anh không phải vừa làm vừa học lại tiếng Nhật cơ bản, nên có nhiều thời gian cho chuyên môn.',
          'Về bằng cấp, anh nói: “...bằng cấp chỉ là một điều kiện cần! Bởi, có những việc mà người có bằng cấp lại không thể làm được mà những người không có bằng lại có thể làm tốt hơn, giỏi hơn.”',
          'Sau 2,5 năm ở Nhật, anh về Việt Nam và giữ vai trò chủ chốt ở chi nhánh Đà Nẵng của công ty Nhật nơi anh từng làm.'],
          q: 'Nếu bạn trượt 5 lần liên tiếp, bạn sẽ đổi điều gì ở lần thứ 6?', s: ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html'] }] },
      { k: 'sign', key: 'sign', h: 'Ký tên', p: 'Mình sẽ học hết khóa này và viết xong kế hoạch 5 năm.', need: 'Bạn ký tên hoặc bấm Dùng tên của mình nhé.',
        word: { ja: '設計', yomi: 'せっけい', vi: 'thiết kế', note: 'Từ này dùng cho bản vẽ, và cả cho kế hoạch nghề nghiệp: キャリア設計.' } }
    ],
    saved: [['pf', 'Kinh nghiệm và ngành'], ['why', 'Hai lý do chính'], ['offer1', 'Công ty bạn chọn và lý do'], ['clear0', 'Mức độ rõ về 5 năm tới']],
    src: [['Tikme: lương theo ngành kỹ sư', 'https://tikme.com/visa/ky-su'], ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html']]
  },

  /* ===================== 2 · Vừa ===================== */
  2: {
    t: 'Kỹ sư giải quyết vấn đề thế nào?', sub: 'Đọc số liệu, chọn cách xử lý, báo cáo một câu', min: 12, lv: 'Vừa',
    steps: [
      { k: 'age', key: 'age', h: 'Người lập trình trò chơi này bao nhiêu tuổi?', p: 'Người này trước đó chưa từng học lập trình.', need: 'Bạn đoán một số rồi bấm Xem đáp án nhé.', min: 10, max: 100, ans: 81,
        after: 'Đáp án: 81 tuổi. Đó là cô Masako Wakamiya, người Nhật.' },
      { k: 'video', h: 'Xem clip về cô Wakamiya', p: 'Dài khoảng 3 phút. Khi xem, bạn tìm 3 điều:', tiles: [['magnify', 'Vấn đề gì?'], ['team', 'Ai gặp?'], ['bulb', 'Còn thiếu gì?']], yt: 'UFYJ2DE9wlM', start: 0, end: 0, title: 'Clip về cô Masako Wakamiya', subs: 1,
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
      { k: 'trade', key: 'act2', h: 'Bạn làm việc nào trước?', p: 'Bây giờ là 13 giờ. 15 giờ bạn phải báo cáo. Bạn chỉ kịp làm một việc. Bấm từng hình để xem.', need: 'Bạn chọn 1 việc và viết lý do nhé.', ph: 'Bạn sẽ trả lời Trưởng phòng thế nào?', ql: 'Trưởng phòng hỏi lại', ms: ['Chặn hàng lỗi', 'Rõ nguyên nhân', 'Đỡ tốn công'],
        opts: [
          { v: 'stop', pic: 'stop', m: [4, 2, 4], t: 'Ngừng lô B, quay lại lô A', g: 'Nếu đúng do lô B, lỗi giảm ngay.', l: 'Chưa chứng minh được gì. Kho lô A có thể không đủ.', q: 'Nếu quay lại lô A mà vẫn lỗi thì sao?' },
          { v: 'test', pic: 'test', m: [1, 4, 2], t: 'Chạy thử 200 cái mỗi lô', g: 'Cùng một máy, nên loại được ảnh hưởng của máy và người.', l: 'Mất gần 2 giờ, trong lúc đó xưởng vẫn ra hàng lỗi.', q: '200 cái có đủ để thấy khác biệt giữa 1,2% và 3,5% không?' },
          { v: 'check', pic: 'magnify', m: [5, 1, 1], t: 'Kiểm tra hết hàng lô B', g: 'Khách hàng không nhận phải hàng lỗi.', l: 'Tốn người. Nguyên nhân vẫn còn nguyên.', q: 'Ngày mai vẫn còn lô B, em định kiểm tra hết mãi sao?' },
          { v: 'ask', pic: 'phone', m: [1, 3, 5], t: 'Hỏi nhà cung cấp thép', g: 'Có số liệu độ dày, độ cứng thì dễ tìm nguyên nhân gốc.', l: 'Phải chờ. Họ có thể chưa nhận là lỗi của họ.', q: 'Trong lúc chờ họ trả lời, xưởng làm gì?' }
        ],
        reads: [{ t: 'なぜなぜ分析: hỏi “vì sao” 5 lần', m: 3, p: [
          'Nhiều công ty sản xuất ở Nhật dùng cách này, nổi tiếng nhất là Toyota. Khi có lỗi, bạn hỏi “vì sao” liên tục cho đến khi gặp một nguyên nhân mà mình sửa được.',
          'Ví dụ: Vì sao sản phẩm bị nứt? Vì thép cứng hơn bình thường. Vì sao dùng thép cứng hơn? Vì lô B có độ cứng khác lô A. Vì sao không ai phát hiện? Vì khi nhập kho chỉ đo độ dày. Vì sao chỉ đo độ dày? Vì phiếu kiểm tra không có mục độ cứng.',
          'Câu trả lời cuối cho bạn việc cần làm: thêm mục độ cứng vào phiếu nhập kho. Nếu dừng ở câu đầu, bạn chỉ đổi được một cuộn thép.',
          'Có hai lỗi hay gặp. Một là dừng ở con người, ví dụ “vì bạn ấy bất cẩn”. Câu này không cho bạn việc gì để sửa. Hai là đoán: mỗi câu trả lời phải kiểm tra được bằng số liệu hoặc tận mắt xem ở hiện trường.'],
          q: 'Lấy một lần bạn trễ hạn gần đây và hỏi “vì sao” 5 lần. Bạn dừng ở câu thứ mấy?' }] },
      { k: 'msg', key: 'msg2', h: 'Nhắn báo cáo cho Trưởng phòng', p: 'Chọn 3 mảnh để ghép tin nhắn, rồi gửi. Trưởng phòng sẽ hỏi lại đến khi đủ ý.', need: 'Bạn sửa tin nhắn đến khi Trưởng phòng đồng ý nhé.', who: 'Trưởng phòng',
        parts: [
          { t: 'Số liệu', o: [['Ca đêm lỗi 3,0%, ca ngày 1,9%.', 'Hai ca có dùng cùng một lô thép không?'], ['Lô B lỗi 3,5%, lô A 1,2%, ca nào cũng vậy.', ''], ['Tỷ lệ lỗi tăng mạnh so với trước.', 'Tăng bao nhiêu? Ở lô nào, ca nào?']] },
          { t: 'Nhận định', o: [['Nguyên nhân là thép lô B.', 'Em chắc chưa? Khuôn và máy thì sao?'], ['Em chưa rõ nguyên nhân.', 'Vậy em nghĩ nên kiểm tra chỗ nào trước?'], ['Em nghi do thép, chưa loại trừ khuôn và máy.', '']] },
          { t: 'Việc tiếp theo', o: [['Chiều nay em chạy thử hai lô trên cùng một máy, 17 giờ em báo.', ''], ['Em sẽ kiểm tra thêm rồi báo lại.', 'Kiểm tra gì? Mấy giờ báo?'], ['Nhờ Trưởng phòng cho ý kiến ạ.', 'Em đề xuất làm gì trước đã?']] }
        ],
        done: { ja: '了解です。17時に待っています。', yomi: 'りょうかいです。じゅうしちじに まっています。', vi: 'Tôi hiểu rồi. 17 giờ tôi chờ kết quả.' },
        after: 'Tin nhắn đủ 3 phần: số liệu đã tách theo lô, điều đang đoán được nói rõ là đoán, và giờ báo lại.',
        word: { ja: '不良率', yomi: 'ふりょうりつ', vi: 'tỷ lệ lỗi', note: 'Lô B lỗi 3,5%: Bロットの不良率は3.5％です。' },
        voice: { ja: '図面を描いたり、新製品を開発したりできる大卒・理科系の人材が欲しいですね。日本語力もある程度必要だと思います。', vi: 'Tôi muốn có người tốt nghiệp đại học khối khoa học kỹ thuật, biết vẽ bản vẽ và phát triển sản phẩm mới. Tôi nghĩ cũng cần tiếng Nhật ở một mức nhất định.', who: 'Ông Nozaki Yasunobu, Giám đốc công ty Fujiya, sản xuất dụng cụ cầm tay ở Osaka', d: 'Phỏng vấn tháng 11/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/fujiya.pdf' } },
      { k: 'two', key: 'prob', h: 'Vấn đề bạn muốn giải quyết', p: 'Một vấn đề có thật bạn từng thấy khi học hoặc đi làm. Phỏng vấn rất hay hỏi câu này.', need: 'Bạn điền cả ba ô nhé.',
        f: [{ k: 'a', pic: 'magnify', l: 'Vấn đề gì, ở đâu?', ph: 'Ví dụ: xưởng cũ ghi số đo bằng tay, mỗi tuần sai vài chỗ' }, { k: 'b', pic: 'team', l: 'Ai bị ảnh hưởng?', ph: 'Ví dụ: người kiểm tra phải đo lại, trễ giao hàng' }, { k: 'c', pic: 'bulb', l: 'Mình còn thiếu gì để giải quyết?', ph: 'Ví dụ: chưa biết kết nối thước đo với máy tính' }],
        reads: [{ t: 'Anh Nguyễn Ngọc Dũng: từ màn hình LCD đến máy trao đổi nhiệt', m: 3, p: [
          'Anh Dũng học lớp KS1, sang Nhật tháng 9/2009. Ba năm đầu anh làm ở phòng nghiên cứu, phát triển của Panasonic: 2 năm thiết kế màn hình LCD, 1 năm thiết kế máy giặt.',
          'Sau đó anh chuyển sang thiết kế máy trao đổi nhiệt dạng tấm cho nhà máy điện, nhà máy lọc dầu và tàu lớn. Đây là một sản phẩm khác hẳn. Thứ anh mang theo được là cách thiết kế và tiếng Nhật.',
          'Khi viết những dòng này, anh đang công tác ở Hàn Quốc để bàn kỹ thuật cho một dự án lọc dầu lớn tại Việt Nam.',
          'Tháng 12/2013 anh đạt N1. Cách học của anh: tra từng chữ kanji trong từ mới; viết lại 10 đến 15 lần cho đến khi không cần mở sách; mỗi mẫu ngữ pháp đặt một câu mình thích; viết sẵn các đoạn ngắn về chủ đề hay gặp rồi mới đi nói chuyện.'],
          q: 'Nếu phải đổi sang một sản phẩm hoàn toàn khác, kỹ năng nào của bạn vẫn dùng được?', s: ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'] }] }
    ],
    saved: [['act2', 'Cách bạn xử lý và lý do'], ['msg2', 'Báo cáo của bạn'], ['prob', 'Vấn đề bạn muốn giải quyết']],
    src: [['Clip về cô Wakamiya', 'https://www.youtube.com/watch?v=UFYJ2DE9wlM'], ['Cục Kinh tế Kansai: phỏng vấn công ty Fujiya, 11/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/fujiya.pdf'], ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'], ['Số liệu xưởng dập do khóa đặt ra để luyện tập', '']]
  },

  /* ===================== 3 · Khó ===================== */
  3: {
    t: 'Visa Kỹ sư: duyệt hay từ chối?', sub: 'So các hồ sơ gần giống nhau, tìm điểm quyết định', min: 14, lv: 'Khó',
    steps: [
      { k: 'read', h: 'Bạn là người xét visa', p: 'Trong mỗi cặp hồ sơ, chỉ một hồ sơ được duyệt. Bạn nhớ 3 điều kiện này:', tiles: [['bulb', 'Việc cần chuyên môn'], ['link', 'Việc khớp ngành học'], ['yen', 'Lương ngang người Nhật']],
        word: { ja: '技人国', yomi: 'ぎじんこく', vi: 'tên gọi tắt của visa Kỹ sư', note: 'Tên đầy đủ: 技術・人文知識・国際業務.' } },
      { k: 'pairs', key: 'pairs3', wide: 1, h: 'Hồ sơ nào được duyệt?', p: 'Đóng dấu 許可 (cho phép) lên một hồ sơ. Sau đó tô dòng quyết định.', need: 'Bạn làm hết 5 cặp nhé.',
        /* rows: [mã, tên dòng, hồ sơ A, hồ sơ B]; r = dòng quyết định; near = dòng gần đúng, kèm lời giải thích */
        items: [
          { ok: 'b', pa: 'laptop', pb: 'code', rows: [['ng', 'Ngành học', 'Khối kỹ thuật', 'Phát triển hệ thống thông tin'], ['ct', 'Công ty', 'Dịch vụ máy tính', 'Sản xuất thiết bị điện'], ['vi', 'Công việc', 'Kỹ sư', 'Viết chương trình, dựng mạng cho hệ thống ở xưởng'], ['lu', 'Lương', '135.000 yên. Người Nhật cùng việc: 180.000 yên', 'Ngang người Nhật cùng việc']],
            r: ['lu'], near: { vi: 'Việc của hồ sơ A cũng là việc kỹ sư, nên dòng này đạt.' }, why: 'Việc đúng, nhưng lương thấp hơn người Nhật làm cùng việc.' },
          { ok: 'a', pa: 'gear', pb: 'chip', rows: [['ct', 'Công ty', 'Sản xuất máy công cụ', 'Gia công linh kiện điện'], ['vi', 'Công việc', 'Chỉnh máy, lập trình, chọn dao, lắp ráp', 'Gia công, lắp ráp, kiểm tra, đóng gói'], ['ai', 'Ai đang làm cùng việc này', 'Người Nhật tốt nghiệp kỹ thuật', 'Thực tập sinh']],
            r: ['ai'], near: { vi: 'Gần đúng. Cả hai đều có lắp ráp, nên chỉ nhìn tên việc thì chưa đủ. Cục xem ai đang làm cùng việc đó.' }, why: 'Việc của B, thực tập sinh cũng đang làm. Vì vậy Cục không coi đó là việc cần chuyên môn.' },
          { ok: 'b', pa: 'bento', pb: 'office', rows: [['ct', 'Nơi nhận', 'Trụ sở chuỗi nhà hàng', 'Trụ sở chuỗi siêu thị'], ['vi', 'Việc lúc đầu', 'Phục vụ, nấu ăn', 'Xếp hàng, thu ngân'], ['tg', 'Thời gian ở cửa hàng', 'Vài năm, chưa ấn định', 'Đúng 2 năm'], ['sa', 'Sau đó', 'Ai được chọn mới lên trụ sở', 'Mọi người đều chuyển lên trụ sở, giống nhân viên Nhật']],
            r: ['tg', 'sa'], near: { vi: 'Việc lúc đầu của cả hai đều không cần chuyên môn, nên dòng này không tạo ra khác biệt.' }, why: 'Đào tạo ở cửa hàng được chấp nhận khi có thời hạn rõ và áp dụng cho mọi người.' },
          { ok: 'a', pa: 'magnify', pb: 'wrench', rows: [['ng', 'Ngành học', 'Kỹ thuật ô tô', 'Kinh doanh'], ['ct', 'Công ty', 'Hãng ô tô', 'Sửa và độ xe máy'], ['vi', 'Công việc', 'Kiểm tra, chẩn đoán lỗi xe', 'Sửa khung, thay lốp'], ['lu', 'Lương', 'Khoảng 200.000 yên', '190.000 yên']],
            r: ['vi'], near: { ng: 'Ngành học của B cũng yếu. Nhưng lý do Cục ghi là việc này không cần kiến thức chuyên môn.' }, why: 'Cùng là sửa xe, nhưng chẩn đoán lỗi phải dùng kiến thức đã học.' },
          { ok: 'b', made: 1, pa: 'crane', pb: 'crane', rows: [['vi', 'Công việc chính', 'Quản lý tiến độ', 'Quản lý tiến độ, chất lượng'], ['hd', 'Hợp đồng', '3 năm, không gia hạn', 'Không thời hạn'], ['tg', 'Ở công trường', '2 năm đầu', '1 năm đầu, cùng nhân viên Nhật mới vào'], ['lu', 'Lương', 'Ngang người Nhật cùng việc', 'Ngang người Nhật cùng việc']],
            r: ['hd', 'tg'], near: {}, why: 'Quy định không cấm 2 năm. Nhưng 2 trên 3 năm thì đào tạo chiếm phần lớn thời gian ở Nhật.' }
        ] },
      { k: 'sim', key: 'sim3', h: 'Ở hiện trường bao lâu thì được?', p: 'Hồ sơ này đang khó được duyệt. Bạn chỉnh cho đến khi thanh chuyển sang xanh.', need: 'Bạn chỉnh hồ sơ đến khi chuyển sang xanh nhé.', start: { t: 24, n: 3, jp: 1, pl: 0 },
        l: { t: 'Ở hiện trường', n: 'Dự kiến làm ở Nhật', jp: 'Người Nhật mới vào cũng làm như vậy', pl: 'Có kế hoạch đào tạo bằng văn bản' },
        r: { jp: 'Chỉ người nước ngoài phải làm thì khó được chấp nhận.', big: 'Đào tạo chiếm phần lớn thời gian ở Nhật nên khó được chấp nhận.', pl: 'Quá 1 năm thì công ty phải nộp kế hoạch đào tạo.', ok: 'Đủ các điều kiện chính.' },
        after: 'Khi công ty nói “em ra hiện trường trước”, bạn hỏi đúng 4 thứ này. Đây là cách tính đơn giản để học. Cục vẫn xét từng hồ sơ.',
        voice: { ja: '日本人の補助ではなく、メインの業務を担当させるべきです。', vi: 'Nên giao cho họ công việc chính, chứ không phải chỉ phụ việc cho người Nhật.', who: 'Ông Shimada Hideki, Giám đốc công ty Shinei Seiki, gia công kim loại ở Osaka. Công ty có 28 người, 13 người làm việc bằng visa Kỹ sư', d: 'Phỏng vấn tháng 8/2021', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf' },
        reads: [{ t: 'Quy định về đào tạo ở hiện trường, bản rút gọn', m: 3, p: [
          'Cục Xuất nhập cảnh gọi thời gian này là 実務研修 (じつむけんしゅう). Trong thời gian đó, bạn có thể làm việc mà bình thường visa Kỹ sư không cho phép, ví dụ đứng dây chuyền hoặc bán hàng.',
          'Điều kiện thứ nhất: nhân viên Nhật tốt nghiệp đại học cũng được đào tạo như vậy. Nếu chỉ người nước ngoài phải làm mà không có lý do hợp lý, hồ sơ không được chấp nhận. Học tiếng Nhật được tính là một lý do hợp lý.',
          'Điều kiện thứ hai: thời gian này không chiếm phần lớn thời gian bạn dự kiến làm việc ở Nhật. Cục đưa ví dụ: hợp đồng chỉ 3 năm, không gia hạn, mà đào tạo 2 năm thì không được.',
          'Nếu đào tạo quá 1 năm, công ty phải nộp kế hoạch đào tạo. Lần đầu, visa thường chỉ được cấp 1 năm, để Cục kiểm tra sau đó bạn có chuyển sang đúng công việc hay không.',
          'Khi gia hạn, nếu bạn vẫn còn làm việc của thời gian đào tạo mà không có lý do hợp lý, visa có thể không được gia hạn. Người chịu hậu quả trực tiếp là bạn.'],
          q: 'Trong 4 điểm cần kiểm tra ở trên, điểm nào công ty dễ trả lời chung chung nhất?', s: ['Cục Xuất nhập cảnh Nhật, Phụ lục 1', 'https://www.moj.go.jp/isa/content/001413640.pdf'] }] },
      { k: 'build', key: 'asked', h: 'Ghép 3 câu để hỏi công ty', p: 'Bấm các mảnh theo đúng thứ tự.', need: 'Bạn ghép xong cả 3 câu nhé.',
        qs: [
          { pic: 'calendar', ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em làm ở hiện trường trong bao lâu ạ?', w: [['現場の', 'げんばの'], ['仕事は', 'しごとは'], ['どのくらい', ''], ['ですか。', '']] },
          { pic: 'team', ja: '日本人の新入社員も同じ仕事をしますか。', yomi: 'にほんじんの しんにゅうしゃいんも おなじ しごとを しますか。', vi: 'Nhân viên Nhật mới vào có làm việc này không ạ?', w: [['日本人の', 'にほんじんの'], ['新入社員も', 'しんにゅうしゃいんも'], ['同じ仕事を', 'おなじ しごとを'], ['しますか。', '']] },
          { pic: 'cad', ja: 'そのあと、どんな仕事をしますか。', yomi: 'そのあと、どんな しごとを しますか。', vi: 'Sau đó em làm việc gì ạ?', w: [['そのあと、', ''], ['どんな', ''], ['仕事を', 'しごとを'], ['しますか。', '']] }
        ] },
      { k: 'talk', key: 'itv3', h: 'Phỏng vấn thử', p: 'Bạn có 5 lượt nói. Hãy lấy đủ 3 thông tin và giữ không khí tốt. Đọc to câu bạn chọn nhé.', need: 'Bạn phỏng vấn đến hết nhé.', who: 'Giám đốc', max: 5, mood: 3,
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
        res: { full: 'Bạn lấy đủ thông tin để quyết định. Bạn có nhận công ty này không, và vì sao?', part: 'Bạn còn thiếu thông tin. Với chừng này, bạn chưa biết hồ sơ có đúng visa không. Thử lại với cách hỏi khác nhé.', soft: 'Có câu trả lời chưa chắc chắn. Khi bạn đoán hộ con số, người ta dễ đồng ý cho qua.' } },
      { k: 'path', h: 'Hai người, hai con đường vào nghề', p: 'Bấm từng hình để xem mỗi chặng.',
        who: [
          { t: 'Anh Lê Xuân Long', sub: 'Cơ khí', n: [['mold', 'Việt Nam', 'Thiết kế khuôn. Khó thăng tiến vì yếu tiếng Anh, anh chọn học tiếng Nhật.'], ['gear', 'Hơn 2 năm đầu', 'Gia công linh kiện chính xác. Anh hiểu một chi tiết được làm ra thế nào.'], ['digger', 'Chuyển việc', 'Sang công ty làm máy xúc.'], ['parking', 'Sau đó', 'Thiết kế hệ thống nhà xe thông minh. Sau 3 tháng làm quen, anh nhận dự án đầu tiên.']] },
          { t: 'Chị Nguyễn Thị Yến Thanh', sub: 'Xây dựng', n: [['cap', 'Việt Nam', 'Học xây dựng và tiếng Nhật, rồi đi làm khoảng 1 năm.'], ['laptop', '5 tháng', 'Làm thử từ Việt Nam, có phiên dịch hỗ trợ.'], ['blueprint', 'Sang Tokyo', 'Thiết kế thiết bị hạ tầng, đi xem công trường và nhà máy.'], ['bridge', 'Từ 2/2025', 'Vào nhóm thiết kế cầu.']] }
        ], after: 'Cả hai đều dành thời gian ở xưởng hoặc công trường để hiểu sản phẩm được làm ra thế nào.',
        reads: [
          { t: 'Anh Long: vì sao thiết kế cần hiểu gia công', m: 3, p: [
            'Anh Long học Cơ khí chế tạo máy ở Đại học Công nghiệp TP.HCM. Trước khi đi Nhật, anh làm ở một công ty thiết kế khuôn tại Bình Dương. Anh thấy mình khó thăng tiến vì tiếng Anh yếu, nên chọn học tiếng Nhật.',
            'Anh vào học tháng 8/2014 và trúng tuyển tháng 10/2014, khi tiếng Nhật chưa vững. Sau đó anh phải học rất nhiều để đạt yêu cầu N3–N2 trước khi bay.',
            'Ở công ty thiết kế, ba tháng đầu anh làm quen phần mềm, xuống xưởng xem sản phẩm và vẽ bản vẽ chi tiết. Sau đó anh mới cùng một đồng nghiệp làm dự án đầu tiên.',
            'Lời khuyên của anh cho người muốn làm thiết kế: ngoài học vẽ, bạn phải nắm được nguyên lý gia công, để bản vẽ của mình làm ra được sản phẩm thật.',
            'Về giao tiếp, 6 tháng đầu anh khá lúng túng. Anh học từ vựng chuyên ngành trước, và tham gia câu lạc bộ cầu lông cùng người Nhật để có dịp nói chuyện.'],
            q: 'Nếu bạn muốn làm thiết kế, 2 năm ở xưởng sẽ giúp gì, và làm chậm điều gì?', s: ['Esuhai: chuyện anh Lê Xuân Long', 'https://esuhai.vn/news/3EED5/le-xuan-long-chang-ky-su-dam-me-nganh-thiet-ke-may-moc-chon-nhat-ban-la-noi-phat-trien-su-nghiep.html'] },
          { t: 'Chị Thanh: kỹ sư thiết kế cầu ở Tokyo', m: 2, p: [
            'Chị Nguyễn Thị Yến Thanh học kỹ thuật xây dựng và tiếng Nhật ở một trường cao đẳng Việt Nam, rồi làm khoảng 1 năm ở một công ty xây dựng có liên quan đến Nhật.',
            'Khi vào công ty I.S.S. ở Tokyo, tiếng Nhật của chị còn ít. Chị làm thử khoảng 5 tháng từ Việt Nam, có phiên dịch hỗ trợ. Sang Nhật, thời gian đầu chị dùng thêm máy phiên dịch.',
            'Việc đầu tiên của chị là thiết kế thiết bị hạ tầng: tính tải trọng, bố trí giá đỡ trên bản vẽ. Công ty đưa chị đến công trường và nhà máy để hiểu công việc hơn. Tháng 2/2025, chị chuyển sang nhóm thiết kế cầu.',
            'Nhờ có chị, công ty mới giao được những bản vẽ hạ tầng phức tạp cho công ty đối tác ở Việt Nam, vì hai bên trao đổi được chi tiết bằng tiếng Việt.'],
            q: 'Ngoài chuyên môn, điều gì ở bạn mà một kỹ sư Nhật không có?', s: ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html'] }
        ] }
    ],
    saved: [['asked', 'Ba câu hỏi công ty'], ['itv3', 'Thông tin bạn lấy được khi phỏng vấn thử']],
    src: [['Cục Xuất nhập cảnh Nhật: ví dụ được duyệt và bị từ chối (Phụ lục 3)', 'https://www.moj.go.jp/isa/content/001413912.pdf'], ['Cục Xuất nhập cảnh Nhật: quy định về đào tạo (Phụ lục 1)', 'https://www.moj.go.jp/isa/content/001413640.pdf'], ['Cục Kinh tế Kansai: phỏng vấn công ty Shinei Seiki, 8/2021', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf'], ['Esuhai: chuyện anh Lê Xuân Long', 'https://esuhai.vn/news/3EED5/le-xuan-long-chang-ky-su-dam-me-nganh-thiet-ke-may-moc-chon-nhat-ban-la-noi-phat-trien-su-nghiep.html'], ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html']]
  },

  /* ===================== 4 · Khó ===================== */
  4: {
    t: 'Đọc một lời mời làm việc', sub: 'Từ phóng sự NHK đến cách tự kiểm tra hợp đồng', min: 14, lv: 'Khó',
    steps: [
      { k: 'pair', h: 'Cùng một loại visa, hai công việc khác nhau', p: 'Đây là chuyện của hai người Việt trong phóng sự NHK.', a: { t: 'Người thứ nhất', d: 'Lập trình cho máy làm chi tiết của thiết bị y tế và tên lửa.' }, b: { t: 'Người thứ hai', d: 'Phải đi dọn vệ sinh ở nhà hàng, khách sạn.' }, after: 'Cả hai đều có bằng cấp và visa hợp lệ. Vậy điều gì làm nên khác biệt? Bạn thử đoán trước khi xem.' },
      { k: 'video', h: 'Xem phóng sự của NHK', p: 'Khi xem, bạn tìm lúc mà người thứ hai còn có thể làm khác đi.', ext: 'Xem từ 1:05 đến 4:01, khoảng 3 phút, rồi quay lại đây.', yt: 'coHMpWAbFNY', start: 65, end: 241, title: 'Phóng sự của NHK WORLD-JAPAN', from: 'NHK WORLD-JAPAN, 17/4/2025', subs: 1,
        gist: ['Có người làm đúng ngành kỹ thuật, công ty rất cần họ.', 'Có người đóng phí cao cho môi giới, rồi bị giao việc không đúng ngành.', 'Khi mất việc, người đó không biết hỏi ai.'] },
      { k: 'trade', key: 'turn', h: 'Nếu là người thứ hai, bạn làm khác đi ở đâu?', p: 'Bấm từng hình để xem. Chọn cách mà bạn thật sự làm được.', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Vì sao bạn làm được cách này?', ms: ['Tránh mất tiền', 'Đi sớm', 'Tự lo được'],
        opts: [
          { v: 'fee', pic: 'nofee', m: [5, 1, 2], t: 'Phí cao thì dừng, tìm nơi khác', g: 'Không mang nợ, sau này dễ quyết định.', l: 'Chờ thêm nhiều tháng, trong khi bạn bè đã đi.', q: 'Làm sao bạn biết mức phí nào là bất thường?' },
          { v: 'ask', pic: 'docpen', m: [3, 3, 3], t: 'Bắt ghi rõ việc trước khi ký', g: 'Có giấy tờ để đối chiếu khi bị giao việc khác.', l: 'Công ty có thể chọn người ít hỏi hơn.', q: 'Nếu họ chỉ hứa miệng, bạn có ký không?' },
          { v: 'jp', pic: 'jp', m: [3, 1, 5], t: 'Tự nói được rồi mới đi', g: 'Tự hỏi, tự thương lượng, tự nhờ giúp được.', l: 'Đi muộn 6 đến 12 tháng, tốn thêm chi phí học.', q: 'Mức nào thì bạn coi là tự nói được?' },
          { v: 'out', pic: 'exit', m: [1, 5, 4], t: 'Bị giao sai việc thì đổi công ty', g: 'Việc sai không kéo dài đến lần gia hạn visa.', l: 'Còn nợ và yếu tiếng Nhật thì rất khó đổi. Nghỉ quá 3 tháng không lý do, visa có thể bị thu hồi.', q: 'Bạn cần chuẩn bị gì trước để có thể đi được ngay?' }
        ] },
      { k: 'offer', key: 'offer4', h: 'Tìm chỗ cần hỏi lại', p: 'Bấm để tô vàng những dòng bạn muốn hỏi lại trước khi ký.', need: 'Bạn chọn ít nhất 3 dòng rồi bấm Xem nhận xét nhé.', head: 'Lời mời làm việc', job: 'Kỹ sư cơ khí', made: 'Giấy này do khóa soạn để luyện tập.',
        rows: [
          { l: 'Ký hợp đồng với', v: 'Công ty X (dịch vụ nhân lực)', hot: 1, w: 'Đây là hình thức phái cử: bạn ký với X nhưng làm ở công ty khác. Hình thức này hợp pháp. Bạn phải biết tên công ty nơi mình làm thật. Khi xin visa, cả hai công ty đều phải nộp bản cam kết.' },
          { l: 'Nơi làm việc', v: 'Theo sắp xếp của công ty', hot: 1, w: 'Chưa có địa chỉ thì chưa biết việc thật. Hỏi tên nhà máy và có bị đổi chỗ không.' },
          { l: 'Công việc', v: 'Kỹ sư cơ khí và các công việc liên quan', hot: 1, w: 'Cụm “các công việc liên quan” quá rộng. Xin ghi rõ việc hằng ngày và tỷ lệ thời gian.' },
          { l: 'Lương tháng', v: '230.000 yên, đã gồm 40 giờ làm thêm', hot: 1, w: 'Kiểu trả này có ở Nhật. Nhưng lương cơ bản thật thấp hơn nhiều. Hỏi lương cơ bản là bao nhiêu, và làm quá 40 giờ thì tính thế nào.' },
          { l: 'Thử việc', v: '3 tháng, lương không đổi', hot: 0, w: 'Bình thường. Nhiều công ty Nhật có 3 đến 6 tháng thử việc.' },
          { l: 'Khấu trừ', v: 'Thuế, bảo hiểm, tiền nhà 35.000 yên', hot: 0, w: 'Các khoản này thường gặp. Bạn vẫn nên hỏi số tiền còn lại mỗi tháng.' },
          { l: 'Khoản khác', v: 'Đặt cọc 3.000 USD, trả lại sau 2 năm', hot: 1, w: 'Tiền cọc làm bạn khó nghỉ khi có chuyện. Đừng đóng khi chưa rõ căn cứ. Hỏi lại thầy cô trước.' },
          { l: 'Đào tạo', v: '6 tháng ở xưởng cùng nhân viên mới người Nhật', hot: 0, w: 'Có thời hạn và người Nhật cũng làm. Đúng điều kiện bạn học ở ga 3.' }
        ], after: 'Một lời mời có chỗ chưa rõ thì chưa hẳn là xấu. Cách công ty trả lời khi bạn hỏi mới cho bạn biết nhiều nhất.' },
      { k: 'quiz', key: 'q41', h: 'Công ty Nhật tìm gì nhất ở khối kỹ thuật?', p: 'Khảo sát tháng 12/2023, hỏi các công ty Nhật cần gì ở du học sinh khối kỹ thuật.', q: 'Theo bạn, điều nào đứng đầu?', need: 'Bạn chọn 1 câu trả lời nhé.',
        opts: [
          { t: 'Kiến thức chuyên môn', pic: 'bulb', w: 'Không nằm trong hai mục đứng đầu.' },
          { t: 'Năng lực giao tiếp', pic: 'talk', n: 46.8, w: 'Đứng thứ hai.' },
          { t: 'Năng lực tiếng Nhật', pic: 'jp', n: 55, ok: 1, w: 'Đứng đầu. Ở khối xã hội thì giao tiếp mới đứng đầu.' },
          { t: 'Tinh thần chịu khó', pic: 'pulse', w: 'Không nằm trong hai mục đứng đầu.' }
        ], crowd: { t: 'Số công ty cần tiếng Nhật mức công việc nâng cao, trên 100 công ty', a: ['Lúc nhận vào', 44, '44,1%'], b: ['Sau khi vào làm', 59, '59,4%'] }, after: 'N3 giúp bạn vào được. Sau khi vào, yêu cầu còn tăng.',
        voice: { ja: 'ただ、戦力になってもらうにはやはり日本語も必要なので、入社後は週1回、日本語の先生に来てもらって社内で日本語教室を開いています。', vi: 'Nhưng muốn họ làm được việc thật sự thì vẫn cần tiếng Nhật. Vì vậy sau khi vào làm, mỗi tuần một buổi, công ty mời giáo viên tiếng Nhật đến mở lớp ngay tại công ty.', who: 'Ông Nishijima Daisuke, Giám đốc công ty Nakano Seisakusho ở Osaka. 25 trên 70 nhân viên là người Việt', d: 'Phỏng vấn tháng 9/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf' },
        reads: [{ t: 'Công ty đánh giá tiếng Nhật thế nào sau khi bạn vào làm?', m: 3, p: [
          'Fujikoso là công ty làm thiết bị tự động hóa ở tỉnh Ehime, có 73 nhân viên, khoảng 1 phần 10 là người nước ngoài. Công ty nhận người ở mức khoảng N3.',
          'Sau khi vào làm, nhân viên nước ngoài học tiếng Nhật 2 buổi mỗi tuần, mỗi buổi khoảng 4 giờ, ngay trong giờ làm việc. Lớp học không nhằm luyện thi. Họ tập nghe điện thoại của khách hàng và những việc dùng thật ở công ty.',
          'Công ty nói rõ với nhân viên: việc học này là một phần công việc và được tính vào đánh giá.',
          'Ngành xây dựng cũng cần tiếng Nhật. Báo cáo ngày 31/3/2026 của Bộ Đất đai, Hạ tầng Nhật giới thiệu 15 công ty xây dựng muốn tuyển kỹ sư nước ngoài, 13 công ty yêu cầu từ N3 trở lên.',
          'Có một khó khăn ít người nói trước: tiếng địa phương. Ở công ty xây dựng Uematsu, tỉnh Saga, một nhân viên người Việt kể rằng khó khăn đầu tiên là phương ngữ Saga.'],
          q: 'Trong 6 tháng tới, bạn sẽ luyện phần nào trước: nghe, nói, hay từ chuyên ngành? Vì sao?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'card3', key: 'card', max: 3, h: 'Ba điều bạn sẽ hỏi trước khi ký', p: 'Chỉ được hỏi 3 điều. Chọn điều mà nếu hiểu sai, bạn thiệt hại lớn nhất.', need: 'Bạn chọn đủ 3 điều nhé.', head: 'Trước khi ký, mình sẽ hỏi', pics: ['office', 'wrench', 'calendar', 'yen', 'wallet', 'nofee', 'docpen', 'phone'],
        opts: ['Mình ký với công ty nào, làm ở đâu', 'Công việc hằng ngày và tỷ lệ thời gian', 'Thời gian ở hiện trường, sau đó làm gì', 'Lương cơ bản và cách tính làm thêm', 'Số tiền còn lại mỗi tháng', 'Mọi khoản phí và tiền cọc', 'Hợp đồng bao lâu, điều kiện gia hạn', 'Số điện thoại để gọi khi có chuyện'],
        after: 'Bạn thử giải thích với một người bạn vì sao 5 điều còn lại xếp sau.',
        reads: [{ t: 'Quy định tiếng Nhật từ 15/4/2026', m: 1, p: [
          'Người làm việc chủ yếu bằng ngôn ngữ, như phiên dịch hoặc tiếp khách, phải chứng minh tiếng Nhật ở mức B2, ví dụ JLPT N2.',
          'Kỹ sư làm kỹ thuật là chính không nằm trong nhóm được nêu tên. Tuy vậy, Cục Xuất nhập cảnh vẫn có thể yêu cầu thêm giấy tờ.'], s: ['Kyodo, đăng trên Akita Sakigake, 3/4/2026', 'https://www.sakigake.jp/news/article/20260403CO0174/'] }] }
    ],
    saved: [['turn', 'Điều bạn sẽ làm khác đi'], ['offer4', 'Những dòng bạn muốn hỏi lại'], ['card', 'Ba điều hỏi trước khi ký']],
    src: [['NHK WORLD-JAPAN, 17/4/2025', 'https://www.youtube.com/watch?v=coHMpWAbFNY'], ['Kankeiren, 2/2025: dẫn khảo sát của Disco, 12/2023', 'https://kankeiren.or.jp/geppou/202502rensai.pdf'], ['Cục Kinh tế Kansai: phỏng vấn công ty Nakano Seisakusho, 9/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'], ['Cục Kinh tế Kyushu, 3/2023: công ty xây dựng Uematsu, trang 5', 'https://www.kyushu.meti.go.jp/jirei/foreign_talent/20230317_hs_oss_prsnl.pdf'], ['Bộ Đất đai, Hạ tầng Nhật, 31/3/2026, trang 55', 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/content/002003879.pdf'], ['Kyodo, đăng trên Akita Sakigake, 3/4/2026', 'https://www.sakigake.jp/news/article/20260403CO0174/'], ['Cục Xuất nhập cảnh Nhật', 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html']]
  },

  /* ===================== 5 · Khó ===================== */
  5: {
    t: 'Năm đầu làm kỹ sư ở Nhật', sub: 'Một ngày, 6 quyết định, 4 chỉ số không thể cùng tăng', min: 14, lv: 'Khó',
    steps: [
      { k: 'guard', key: 'guard', h: 'Ngày thứ 30 của bạn ở Nhật', p: 'Bạn là kỹ sư mới ở xưởng cơ khí. Hôm nay có 6 quyết định, mỗi quyết định làm chỉ số này tăng thì chỉ số kia giảm. Bạn muốn giữ chỉ số nào bằng mọi giá?', need: 'Bạn chọn 1 chỉ số nhé.',
        opts: [['t', 'Tay nghề', 'wrench'], ['n', 'Tiếng Nhật', 'jp'], ['s', 'Sức khỏe', 'pulse'], ['c', 'Tin cậy', 'shield']], note: 'Tin cậy là mức công ty dám giao việc cho bạn. Ngành khác thì việc khác, nhưng lúc phải chọn thì khá giống.',
        reads: [{ t: 'Lịch thật của một kỹ sư thiết kế', m: 1, p: [
          'Anh Lê Xuân Long kể về một ngày của mình ở công ty thiết kế nhà xe thông minh.',
          '7 giờ thức dậy và đi làm. 9 giờ kiểm tra email và lịch công việc. Sau đó anh tự kiểm tra bản vẽ, nhờ đồng nghiệp kiểm tra lại, đưa sếp đóng dấu, rồi gửi khách hàng.',
          'Tiếp theo là vẽ bản vẽ chi tiết, bản vẽ lắp ráp. Cuối ngày anh lập bảng theo dõi tiến độ. 18 giờ kết thúc nếu không tăng ca.',
          'Một bản vẽ phải qua ba lần kiểm tra: người vẽ, đồng nghiệp và cấp trên. Nếu bạn quen tự quyết ở công ty cũ, đây sẽ là chỗ phải đổi thói quen.'], s: ['Esuhai: chuyện anh Lê Xuân Long', 'https://esuhai.vn/news/3EED5/le-xuan-long-chang-ky-su-dam-me-nganh-thiet-ke-may-moc-chon-nhat-ban-la-noi-phat-trien-su-nghiep.html'] }] },
      { k: 'day', key: 'day', h: 'Một ngày ở xưởng', need: 'Bạn đi hết 6 mốc giờ nhé.', drag: 'Kéo kim đồng hồ đến', bars: [['t', 'Tay nghề', 'wrench'], ['n', 'Tiếng Nhật', 'jp'], ['s', 'Sức khỏe', 'pulse'], ['c', 'Tin cậy', 'shield']], start: { t: 2, n: 2, s: 6, c: 3 }, from: 7,
        slots: [
          { h: 8, bg: 'shop', sc: [['board', 92, 8, 1.75], ['team', 10, 62, 1.1], ['gear', 236, 66, 1]], t: 'Leader giao 4 việc. Bạn nghe rõ 2, nghe lõm bõm 1, và bỏ lỡ 1.', o: [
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
          { h: 21, bg: 'night', sc: [['phone', 118, 14, 1.75], ['heart', 34, 46, 1.1], ['docpen', 232, 48, 1.1]], t: 'Gia đình gọi. Hôm nay bạn mệt và hơi nản.', o: [
            { t: 'Kể thật là hôm nay mệt', e: { s: 1 }, r: 'Bạn nhẹ người hơn. Gia đình có thể lo, nên bạn kể thêm một điều đã làm được nhé.' },
            { t: 'Nói mọi chuyện đều ổn', e: { s: -1, c: 0 }, r: 'Gia đình yên tâm. Nhưng nếu lần nào cũng vậy, lúc khó thật sẽ không ai biết.' },
            { t: 'Hẹn mai gọi, ghi 3 dòng về việc hôm nay', e: { t: 1, s: 1 }, r: 'Ngày mai bạn có việc để hỏi leader. Đổi lại, gia đình phải chờ thêm một hôm.' } ] }
        ], after: 'Nếu ngày nào cũng như hôm nay, sau 3 tháng điều gì sẽ xảy ra?' },
      { k: 'video', h: 'Hết giờ làm, anh Thiệu làm gì?', p: 'Lúc 17 giờ bạn chọn: “{day17}”. Còn anh Hoàng Văn Thiệu, sang Nhật năm 2009 bằng visa Kỹ sư, đã làm khác. Đoạn này dài hơn 1 phút.', yt: 'pkCX1Z-8Oxs', start: 359, end: 434, title: 'Anh Hoàng Văn Thiệu kể chuyện đi làm ở Nhật', from: 'Anh Hoàng Văn Thiệu, lớp KS3, từng làm ở Toyama và Hiroshima, nay là Phó Giám đốc KATO MP Việt Nam',
        gist: ['Hết giờ, anh ở lại phụ những đồng nghiệp lớn tuổi bê đồ, gá đồ lên máy.', 'Nhờ vậy anh học được việc và học được cách nói ngắn của người trong xưởng.', 'Anh được giao bản vẽ từ dễ đến khó.'],
        word: { ja: '段取り', yomi: 'だんどり', vi: 'chuẩn bị trước khi làm', note: 'Ví dụ: chuẩn bị dao, đồ gá và bản vẽ trước khi chạy máy.' } },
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
        reads: [{ t: 'Anh Hòa: 5 năm từ kỹ sư thiết kế đến trưởng dự án', m: 3, p: [
          'Anh Nguyễn Văn Hòa tốt nghiệp Đại học Bách khoa Hà Nội, vào công ty Fujikoso tháng 2/2019. Công ty làm thiết bị tự động hóa cho nhà máy. Năm 2024, anh trở thành trưởng dự án.',
          'Công việc hiện nay của anh: thiết kế máy bằng CAD 3D theo yêu cầu khách hàng, lập kế hoạch, quản lý tiến độ và chủ trì trao đổi với khách.',
          'Khó khăn của anh là email và điện thoại bằng tiếng Nhật, nhất là kính ngữ. Anh cũng thấy làm trưởng dự án khác hẳn việc ngồi vẽ, vì phải chịu trách nhiệm cho cả nhóm.',
          'Anh nhận ra bộ phận của mình ít nói chuyện với nhau, nên đề xuất công ty tổ chức hoạt động để mọi người gần nhau hơn. Đề xuất này đã được thực hiện.',
          'Theo công ty, người được chọn làm trưởng dự án phải có kiến thức về thiết bị và kinh nghiệm, không phân biệt quốc tịch.'],
          q: 'Trong 5 năm đó, theo bạn giai đoạn nào quyết định nhất? Bạn cần có gì để đi được như vậy?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'field', key: 'field', h: 'Ngành của bạn sẽ làm gì trong 6 năm đầu?', p: 'Chọn ngành, rồi kéo thanh để xem từng năm.', need: 'Bạn chọn ngành và kéo thanh đến năm 6 nhé.', src: 'Theo Tikme. Lương là số ước tính, 1 man là 10.000 yên.', la: '20–25 man/tháng', lb: '4,3–5,3 triệu yên/năm' },
      { k: 'two', key: 'feel', h: 'Bạn rút ra điều gì?', p: 'Trên lớp, thầy cô sẽ hỏi thêm về 3 câu này.', need: 'Bạn điền cả ba ô nhé.',
        f: [{ k: 'like', pic: 'heart', l: 'Phần việc mình thấy hợp', ph: 'Ví dụ: tìm nguyên nhân lỗi bằng số liệu' }, { k: 'worry', pic: 'pulse', l: 'Điều mình lo nhất, và vì sao', ph: 'Ví dụ: không theo kịp họp sáng, vì mình nghe yếu' }, { k: 'do', pic: 'calendar', l: 'Một việc mình bắt đầu từ tuần này', ph: 'Ví dụ: mỗi ngày nghe 10 phút, chép lại 3 câu' }] }
    ],
    saved: [['day', 'Sáu quyết định trong ngày'], ['senior', 'Cách bạn xử lý khi chỉ được giao việc đo'], ['field', 'Ngành bạn đã xem'], ['feel', 'Điều bạn rút ra']],
    src: [['Clip anh Hoàng Văn Thiệu', 'https://www.youtube.com/watch?v=pkCX1Z-8Oxs'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Esuhai: chuyện anh Hoàng Văn Thiệu', 'https://esuhai.vn/news/3F6C7/myroad-cuu-ky-su-hoang-van-thieu-tu-nhung-ngay-chat-vat-chi-co-10-ngan-trong-tui-den-pho-giam-doc-cong-ty-co-khi.html'], ['Cục Kinh tế Kansai: phỏng vấn công ty Nakano Seisakusho, 9/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf'], ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html']]
  },

  /* ===================== 6–19: mới có tên và mô tả ===================== */
  6: { t: 'Ba điều quan trọng nhất với bạn', sub: 'So từng cặp để chọn ra 3 điều' },
  7: { t: 'Bạn của 10 năm sau', sub: 'Tự làm một trang bìa tạp chí về mình' },
  8: { t: 'Kế hoạch 5 năm, bản đầu', sub: 'Vẽ đường 5 năm và ghi mốc từng năm' },
  9: { t: 'Viết mục tiêu cho rõ', sub: 'Thêm con số, thời hạn và cách đo' },
  10: { t: 'Công ty cần gì ở kỹ sư?', sub: 'Bạn làm Giám đốc và chọn 1 trong 3 ứng viên' },
  11: { t: 'Kỹ sư dùng tiếng Nhật làm gì?', sub: 'Nghe 4 tình huống ở xưởng' },
  12: { t: 'Học đến N3 và cách vượt lúc nản', sub: 'Mở lại lời nhắn bạn viết ở ga 1' },
  13: { t: 'Giới thiệu bản thân 60 giây', sub: 'Thu âm, nghe lại, thu lần hai' },
  14: { t: 'Lịch một tuần vừa làm vừa học', sub: 'Xếp giờ làm, học, ngủ, nghỉ vào 7 ngày' },
  15: { t: 'Năm hướng đi sau này', sub: 'Chọn 3 hướng để tìm hiểu kỹ' },
  16: { t: 'Kế hoạch A, B, C', sub: 'Chia 10 đồng xu cho tiền, tay nghề, mối quan hệ' },
  17: { t: 'Khi gặp khó khăn', sub: 'Rút thẻ tình huống và chọn cách xử lý' },
  18: { t: 'Kế hoạch 5 năm, bản cuối', sub: 'So với bản đầu xem bạn đã đổi gì' },
  19: { t: 'Kế hoạch 1 trang', sub: 'Tập trình bày trong 90 giây' }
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
    5: 'Vùng này có hãng robot Yaskawa. Ở đây bạn thử một ngày làm kỹ sư ở xưởng.',
    6: 'Hãng Mazda ở Hiroshima làm ra động cơ quay. Bạn ghé xem nhé.',
    7: 'Đèn LED xanh dương ra đời ở đảo Shikoku này. Bạn ghé xem nhé.',
    8: 'Gần Himeji có cầu treo Akashi Kaikyo. Bạn ghé xem nhé.',
    9: 'Osaka có công ty xây dựng hơn 1.400 tuổi. Bạn ghé xem nhé.',
    10: 'Nara có công trình gỗ lâu đời nhất thế giới. Bạn ghé xem nhé.',
    11: 'Ở Kyoto, một kỹ sư công ty đã nhận giải Nobel. Bạn ghé xem nhé.',
    12: 'Tỉnh Mie có nhà máy làm bộ nhớ flash. Bạn ghé xem nhé.',
    13: 'Vùng Nagoya có Toyota và hãng làm ra mã QR. Bạn ghé xem nhé.',
    14: 'Gần đây có bể nước khổng lồ nằm dưới lòng núi. Bạn ghé xem nhé.',
    15: 'Tỉnh Shizuoka là quê ông Honda Soichiro. Bạn ghé xem nhé.',
    16: 'Ở Tokyo, bạn xem Shinkansen và máy Walkman đầu tiên nhé.',
    17: 'Hãng Hitachi ra đời ở tỉnh Ibaraki, ngay cạnh tỉnh này. Bạn ghé xem nhé.',
    18: 'Aomori có hầm Seikan chạy dưới đáy biển. Bạn ghé xem nhé.',
    19: 'Ga cuối ở Hokkaido. Gần Sapporo có nhà máy chip 2 nm. Bạn ghé xem nhé.'
  },
  parts: {
    1: [['Vì sao bạn chọn Nhật', 'Kinh nghiệm, ngành và hai lý do chính', 1, 3, 3], ['Chọn một công ty', 'Ba công ty, công ty nào cũng có điểm mất', 4, 4, 2], ['Năm năm tới', 'Đo mức độ rõ, viết lời nhắn, ký tên', 5, 7, 3]],
    2: [['Người lập trình 81 tuổi', 'Đoán tuổi, rồi xem clip', 1, 2, 4], ['Tìm nguyên nhân lỗi', 'Tự lọc số liệu trong xưởng', 3, 4, 5], ['Báo cáo Trưởng phòng', 'Ghép tin nhắn, viết vấn đề của bạn', 5, 6, 3]],
    3: [['Xét hồ sơ visa', 'Đóng dấu cho phép hoặc từ chối', 1, 3, 6], ['Hỏi công ty bằng tiếng Nhật', 'Ghép 3 câu, rồi phỏng vấn thử', 4, 5, 6], ['Hai con đường vào nghề', 'Chuyện của hai kỹ sư người Việt', 6, 6, 2]],
    4: [['Hai người, hai công việc', 'Phóng sự NHK về người Việt ở Nhật', 1, 3, 6], ['Đọc lời mời làm việc', 'Tô những dòng cần hỏi lại', 4, 4, 4], ['Ba điều hỏi trước khi ký', 'Lưu thành ảnh để mang theo', 5, 6, 4]],
    5: [['Một ngày ở xưởng', 'Sáu quyết định, bốn chỉ số', 1, 2, 6], ['Sau giờ làm và tháng thứ ba', 'Clip anh Thiệu và một tình huống khó', 3, 4, 5], ['Sáu năm đầu của ngành bạn', 'Xem từng năm, rồi viết điều rút ra', 5, 6, 3]]
  },
  keep: {
    1: { k: ['Lý do đi Nhật phải là của bạn. Lúc nản, bạn cần nhớ lại lý do đó.', 'Không công ty nào tốt ở mọi mặt. Bạn cần biết mình chấp nhận mất điều gì.', 'Chưa có kế hoạch 5 năm cũng không sao. Bạn sẽ viết xong ở cuối khóa.'], do: 'Kể hai lý do của bạn cho một người thân, rồi hỏi người đó nghĩ gì.', eng: 'Hãng Nippura tự làm keo để dán tấm acrylic dày 60 cm. Khi chưa có cách làm sẵn, kỹ sư phải tự tìm cách.' },
    2: { k: ['Nghe một lời giải thích, bạn kiểm tra bằng số liệu rồi mới tin.', 'So hai nhóm thì tách số liệu ra trước: ca nào, lô nào.', 'Báo cáo tốt có 3 phần: số liệu, điều đang đoán, giờ báo lại.'], do: 'Chọn một vấn đề ở trường hoặc chỗ làm, rồi ghi số liệu trong 3 ngày.', eng: 'Mục tiêu của Hayabusa2 là 0,1 gam đất đá, thực tế mang về khoảng 5,4 gam. Mục tiêu có con số thì mới biết mình đạt hay chưa.' },
    3: { k: ['Visa Kỹ sư cần 3 điều: việc cần chuyên môn, khớp ngành học, lương ngang người Nhật.', 'Vẫn có thể ra hiện trường lúc đầu, nếu đó là đào tạo, có thời hạn và người Nhật mới vào cũng làm.', 'Khi phỏng vấn, bạn hỏi 3 điều: bao lâu, người Nhật có làm không, sau đó làm gì.'], do: 'Đọc to 3 câu tiếng Nhật bạn vừa ghép, mỗi ngày 5 phút.', eng: 'Sony chuyển dây dẫn ra phía sau cảm biến, nên ánh sáng vào nhiều hơn. Có khi chỉ đổi cách sắp xếp là giải được bài toán.' },
    4: { k: ['Cùng một loại visa, công việc có thể rất khác nhau. Bạn cần xem việc cụ thể.', 'Chỗ nào chưa rõ thì hỏi trước khi ký. Cách công ty trả lời cho bạn biết nhiều điều.', 'N3 giúp bạn vào được công ty. Sau khi vào, yêu cầu tiếng Nhật còn tăng.'], do: 'Nhờ một người bạn đóng vai công ty, rồi tập hỏi 3 điều bạn đã chọn.', eng: 'Cần trục ở Nagasaki được hạ xuống để kiểm tra trước khi tính cách giữ gìn. Kỹ sư kiểm tra trước, không đợi đến lúc hỏng.' },
    5: { k: ['Việc nào cũng có cái được và cái mất. Bạn cần biết mình muốn giữ điều gì.', 'Những việc ngoài phần được giao cũng giúp bạn học nghề. Anh Thiệu học được nhiều khi ở lại phụ đồng nghiệp.', 'Muốn được giao việc khó hơn, bạn vừa làm chắc việc đang có, vừa nói rõ mong muốn.'], do: 'Mỗi tối, ghi một việc bạn làm tốt và một việc bạn muốn làm khác đi.', eng: 'Hãng Yaskawa làm động cơ điện từ năm 1915, đến năm 1977 mới bán robot chạy điện. Hãng làm robot dựa trên nghề mình đã giỏi.' }
  }
};
