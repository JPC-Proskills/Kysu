/* =========================================================
   CDKS · NỘI DUNG (content.js)
   Mọi chữ học viên đọc nằm ở đây. Muốn sửa lời thì sửa file này.
   Người học: đã tốt nghiệp đại học, có bạn đi làm 1–4 năm, có bạn từng dẫn nhóm; cả nam và nữ.
   Cách viết: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ. Không dùng từ chỉ hướng đến nam.
   Độ khó tăng dần. Lựa chọn phải gần nhau, hoặc được cái này thì mất cái kia.
   Câu về bạn thì không có đúng sai; câu về quy định, số liệu thì có đáp án và lý do.
   [Tên] = tên học viên. need = câu nhắc khi bấm Tiếp mà chưa làm xong.
   Clip: yt = mã clip YouTube, start/end = giây bắt đầu và kết thúc.
   reads = bài đọc thêm, bấm mới mở. voice = lời thật của lãnh đạo công ty Nhật, luôn ghi nguồn và ngày.
   ext = lời dặn khi chủ clip không cho nhúng: màn sẽ hiện nút mở YouTube thay cho khung clip.
   ========================================================= */
var CDKS_VER = '0.2.0';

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
  { v: 'xd', t: 'Xây dựng, kiến trúc, điện nặng', a: 'Đọc bản vẽ, lập tiến độ, học an toàn ở công trường', b: 'Phụ trách công trình nhỏ', la: '20–30 man/tháng', lb: '4,5–5,5 triệu yên/năm' },
  { v: 'cd', t: 'Cầu đường, hạ tầng', a: 'Đo đạc, làm hồ sơ chất lượng, theo dõi tiến độ', b: 'Phụ trách một hạng mục hoặc gói thầu nhỏ' },
  { v: 'ck', t: 'Cơ khí', a: 'Đọc bản vẽ, hỗ trợ làm bản vẽ gia công, kiểm tra chất lượng', b: 'Thiết kế bằng CAD/CAM' },
  { v: 'dt', t: 'Điện, điện tử, điện nhẹ', a: 'Đọc sơ đồ mạch, kiểm tra và phân tích linh kiện', b: 'Thiết kế mạch cơ bản' },
  { v: 'nh', t: 'Kỹ thuật nhiệt', a: 'Tính tải, chọn máy, theo dõi lắp đặt, chạy thử', b: 'Tự phụ trách phần điều hòa, lạnh của một công trình' },
  { v: 'mt', t: 'Môi trường', a: 'Vận hành trạm xử lý, lấy mẫu, ghi nhật ký', b: 'Làm kỹ sư chính, thi chứng chỉ quản lý ô nhiễm' },
  { v: 'rd', t: 'Nghiên cứu, phát triển', a: 'Chạy thử nghiệm, dùng thiết bị phân tích', b: 'Có đề tài riêng' },
  { v: 'it', t: 'IT', a: 'Phát triển và bảo trì hệ thống', b: 'Phân tích yêu cầu công việc, đề xuất giải pháp' }
];

var CDKS_ACTS = {

  /* ===================== 1 · Làm quen ===================== */
  1: {
    t: 'Mục tiêu của bạn', sub: 'Vì sao bạn chọn Nhật, và bạn chấp nhận đổi điều gì?', min: 8, lv: 'Làm quen',
    steps: [
      { k: 'read', h: 'Chào [Tên]!', p: 'Khóa này dành cho người đã tốt nghiệp đại học hoặc cao đẳng, kể cả người đã đi làm. Học xong, bạn có:',
        list: ['Hiểu biết đủ chắc về visa Kỹ sư để tự kiểm tra một lời mời làm việc.', 'Cách nhìn của công ty Nhật về một kỹ sư.', 'Một kế hoạch 5 năm viết trên 1 trang.'],
        note: 'Khóa có 19 hoạt động, khó dần. Câu hỏi về quy định và số liệu có đáp án. Câu hỏi về bạn thì không có đúng sai, nhưng bạn cần nói được lý do.' },
      { k: 'profile', key: 'pf', h: 'Bạn đang ở đâu trong nghề?', p: 'Một số tình huống trong khóa sẽ thay đổi theo câu trả lời này.', need: 'Bạn chọn kinh nghiệm và ngành nhé.', fl: 'Ngành của bạn',
        opts: [
          { v: 'new', t: 'Mới tốt nghiệp, chưa đi làm', rep: 'Bạn chưa có kinh nghiệm để so sánh, nên hãy đọc kỹ các chuyện thật trong khóa.' },
          { v: 'y2', t: 'Đã đi làm 1–2 năm', rep: 'Bạn đã biết công ty Việt Nam làm việc thế nào. Khóa sẽ có nhiều chỗ để bạn so sánh.' },
          { v: 'y4', t: 'Đã đi làm từ 3 năm', rep: 'Sang Nhật, kinh nghiệm này có thể chưa được tính ngay. Hoạt động 5 có một tình huống về chuyện đó.' },
          { v: 'lead', t: 'Từng dẫn nhóm (Teamleader)', rep: 'Bạn quen giao việc cho người khác. Ở Nhật, thời gian đầu bạn sẽ là người nhận việc. Hoạt động 5 có một tình huống về chuyện đó.' }
        ] },
      { k: 'stamp', key: 'why', max: 2, h: 'Hai lý do chính khiến bạn chọn Nhật là gì?', p: 'Chọn đúng 2 lý do. Nếu thấy cái nào cũng đúng, hãy giữ lại hai lý do mà thiếu nó bạn sẽ không đi.', need: 'Bạn chọn đủ 2 lý do nhé.',
        opts: [
          { v: 'nganh', t: 'Được làm đúng ngành', rep: 'Bạn cần biết việc nào được tính là đúng ngành. Hoạt động 3 nói kỹ phần này.' },
          { v: 'kythuat', t: 'Học công nghệ và cách làm của Nhật', rep: 'Vậy ai dạy việc cho bạn quan trọng hơn tên công ty.' },
          { v: 'tien', t: 'Thu nhập cao hơn', rep: 'Lương khởi điểm của kỹ sư mới không chênh nhau nhiều. Lương từ năm 4 mới khác nhau rõ, tùy việc bạn làm được.' },
          { v: 'dai', t: 'Sống lâu dài ở Nhật', rep: 'Việc gia hạn visa và vĩnh trú phụ thuộc vào công việc, thu nhập và cả tiếng Nhật.' },
          { v: 've', t: 'Có vốn và nghề để về Việt Nam làm', rep: 'Anh Hoàng Văn Thiệu đi theo hướng này. Bạn sẽ gặp anh ở hoạt động 5.' },
          { v: 'nha', t: 'Lo cho gia đình', rep: 'Bạn nên tính sẵn mỗi tháng gửi bao nhiêu, và giữ lại bao nhiêu để học.' },
          { v: 'doi', t: 'Muốn đổi môi trường', rep: 'Bạn nên viết rõ mình không muốn gặp lại điều gì. Đổi nước chưa chắc đã hết điều đó.' },
          { v: 'khac', t: 'Lý do khác', own: 1, rep: 'Bạn viết càng cụ thể thì càng dễ chọn công ty.' }
        ] },
      { k: 'trade', key: 'offer1', h: 'Bạn chọn công ty nào?', p: 'Ba công ty này do khóa đặt ra. Cả ba đều đúng visa. Không công ty nào có đủ mọi thứ.', need: 'Bạn chọn 1 công ty và viết lý do nhé.', ph: 'Vì sao bạn chấp nhận phần mất này?',
        opts: [
          { v: 'A', t: 'Công ty A', d: 'Lương 25 man. Lập trình và chạy máy theo bản vẽ có sẵn. Có 4 người Việt cùng phòng. Chưa có kế hoạch cho làm thiết kế.', g: 'Thu nhập cao nhất, dễ hòa nhập.', l: 'Tiếng Nhật và tay nghề thiết kế tăng chậm.', q: 'Sau 3 năm, bạn sẽ ghi gì vào CV ngoài vận hành máy?' },
          { v: 'B', t: 'Công ty B', d: 'Lương 20 man. Năm đầu ở xưởng, từ năm thứ hai học thiết kế. Bạn là người nước ngoài duy nhất.', g: 'Có lộ trình rõ, phải dùng tiếng Nhật mỗi ngày.', l: 'Lương thấp nhất, năm đầu dễ cô đơn.', q: 'Mỗi tháng ít hơn 5 man, bạn có gửi tiền về nhà được như dự định không?' },
          { v: 'C', t: 'Công ty C', d: 'Lương 23 man. Làm thiết kế ngay. Công ty 15 người, ở vùng nông thôn, không có lớp tiếng Nhật.', g: 'Vào nghề nhanh, được giao nhiều loại việc.', l: 'Ít người hướng dẫn, phải tự học tiếng Nhật.', q: 'Nếu bản vẽ của bạn sai, ai sẽ phát hiện trước khi đem đi gia công?' }
        ], src: '1 man là 10.000 yên. Mức lương lấy theo khoảng ước tính của Tikme.' },
      { k: 'level', key: 'clear0', h: 'Bạn đã có kế hoạch 5 năm chưa?', p: 'Chọn mức đúng với bạn hôm nay. Cuối khóa mình sẽ hỏi lại.', need: 'Bạn chọn một mức nhé.',
        lv: ['Chưa nghĩ đến', 'Có nghĩ, chưa viết ra', 'Biết ngành, chưa biết vị trí cụ thể', 'Có mốc cho 1–2 năm đầu', 'Có mốc cho cả 5 năm và cách kiểm tra'],
        rep: ['Phần 1 cho bạn thông tin, Phần 2 giúp bạn viết ra.', 'Viết ra thì mới thấy chỗ còn thiếu. Bạn sẽ viết ở hoạt động 8.', 'Hoạt động 5 cho bạn xem việc của từng ngành theo năm.', 'Bạn đã đi trước nhiều người. Hãy dùng khóa này để kiểm tra lại các mốc.', 'Bạn thử tìm một thông tin trong Phần 1 có thể làm kế hoạch phải đổi.'] },
      { k: 'seal', key: 'letter', h: 'Viết cho chính bạn lúc nản', p: 'Phần lớn người đi trước đều có lúc muốn dừng. Lúc đó bạn cần nhớ điều gì? Viết 1 đến 3 câu, càng cụ thể càng tốt.', need: 'Bạn viết rồi bấm Cất lại nhé.',
        ph: 'Ví dụ: Mình đã bỏ công việc cũ để đi. Trước khi dừng, hãy nói với thầy cô một lần đã.', btn: 'Cất lại', after: 'Đã cất. Bạn sẽ mở ra đọc lại ở hoạt động 12, khi học về cách vượt lúc nản.',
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
      { k: 'age', key: 'age', h: 'Người lập trình trò chơi này bao nhiêu tuổi?', p: 'Đây là trò chơi điện thoại xếp búp bê Nhật vào đúng chỗ. Người làm ra nó chưa từng học lập trình trước đó.', need: 'Bạn đoán một số rồi bấm Xem đáp án nhé.', min: 10, max: 100, ans: 81,
        after: 'Đáp án: 81 tuổi. Đó là cô Masako Wakamiya, người Nhật.' },
      { k: 'video', h: 'Xem clip về cô Wakamiya', p: 'Clip dài khoảng 3 phút. Khi xem, bạn tìm 3 điều: cô thấy vấn đề gì, ai gặp vấn đề đó, và cô còn thiếu kiến thức gì.', yt: 'UFYJ2DE9wlM', start: 0, end: 0, title: 'Clip về cô Masako Wakamiya', subs: 1,
        gist: ['Vấn đề: điện thoại có rất ít trò chơi hợp với người lớn tuổi.', 'Người gặp vấn đề: chính cô và bạn bè cùng tuổi.', 'Còn thiếu: cô chưa biết lập trình, nên mua sách tự học và hỏi thầy qua mạng.'] },
      { k: 'quiz', key: 'q21', h: 'Bảng số liệu này cho biết điều gì?', p: 'Xưởng dập vừa đổi sang lô thép B. Tỷ lệ lỗi tăng. Leader nói: “Ca đêm làm ẩu, ca đêm lỗi 3,0%, ca ngày chỉ 1,9%.” Bạn được giao xem lại số liệu.', need: 'Bạn chọn 1 kết luận nhé.',
        table: { h: ['Ca', 'Lô thép', 'Sản lượng', 'Lỗi', 'Tỷ lệ'], r: [['Ngày', 'A', '2.000', '24', '1,2%'], ['Ngày', 'B', '800', '28', '3,5%'], ['Đêm', 'A', '500', '6', '1,2%'], ['Đêm', 'B', '1.500', '53', '3,5%']] },
        q: 'Kết luận nào được số liệu ủng hộ tốt nhất?',
        opts: [
          { t: 'Ca đêm lỗi nhiều hơn, nên cần đào tạo lại ca đêm.', w: 'Tính gộp thì đúng là ca đêm lỗi nhiều hơn. Nhưng khi so cùng một lô thép, hai ca có tỷ lệ lỗi bằng nhau.' },
          { t: 'Lô thép B là nguyên nhân gây lỗi.', w: 'Gần đúng. Nhưng số liệu chỉ cho thấy lỗi tăng khi dùng lô B. Có thể lúc đổi lô, xưởng cũng đổi khuôn hoặc chỉnh lại máy.' },
          { t: 'Lỗi đi cùng lô B. Ca đêm lỗi nhiều hơn vì dùng nhiều lô B hơn.', ok: 1, w: 'Kết luận này đúng với cả 4 dòng, và chưa nói quá điều số liệu chứng minh được.' },
          { t: 'Số liệu quá ít, chưa kết luận được gì.', w: 'Thận trọng là tốt. Nhưng gần 5.000 sản phẩm và chênh gần 3 lần là đủ để chỉ ra nên kiểm tra ở đâu trước.' }
        ], after: 'Khi hai nhóm có thành phần khác nhau, so tỷ lệ gộp rất dễ sai. Bạn cần tách số liệu ra rồi mới so.' },
      { k: 'trade', key: 'act2', h: 'Bạn làm việc nào trước?', p: '15 giờ bạn phải báo cáo. Bây giờ là 13 giờ. Bạn chỉ kịp làm một việc.', need: 'Bạn chọn 1 việc và viết lý do nhé.', ph: 'Bạn sẽ trả lời Trưởng phòng thế nào?', ql: 'Trưởng phòng hỏi lại',
        opts: [
          { v: 'stop', t: 'Ngừng dùng lô B, quay lại lô A', g: 'Nếu đúng do lô B, lỗi giảm ngay.', l: 'Chưa chứng minh được nguyên nhân. Kho lô A có thể không đủ.', q: 'Nếu quay lại lô A mà vẫn lỗi thì sao?' },
          { v: 'test', t: 'Chạy thử 200 cái mỗi lô trên cùng một máy', g: 'Loại được ảnh hưởng của máy và người.', l: 'Mất gần 2 giờ, và trong lúc đó xưởng vẫn ra hàng lỗi.', q: '200 cái có đủ để thấy khác biệt giữa 1,2% và 3,5% không?' },
          { v: 'check', t: 'Kiểm tra hết hàng lô B trước khi giao', g: 'Khách hàng không nhận phải hàng lỗi.', l: 'Tốn người, và nguyên nhân vẫn còn nguyên.', q: 'Ngày mai vẫn còn lô B, em định kiểm tra hết mãi sao?' },
          { v: 'ask', t: 'Gọi nhà cung cấp, xin số liệu độ dày và độ cứng của lô B', g: 'Có thể tìm ra nguyên nhân gốc.', l: 'Phải chờ, và họ có thể chưa nhận là lỗi của họ.', q: 'Trong lúc chờ họ trả lời, xưởng làm gì?' }
        ],
        reads: [{ t: 'なぜなぜ分析: hỏi “vì sao” 5 lần', m: 3, p: [
          'Nhiều công ty sản xuất ở Nhật dùng cách này, nổi tiếng nhất là Toyota. Khi có lỗi, bạn hỏi “vì sao” liên tục cho đến khi gặp một nguyên nhân mà mình sửa được.',
          'Ví dụ: Vì sao sản phẩm bị nứt? Vì thép cứng hơn bình thường. Vì sao dùng thép cứng hơn? Vì lô B có độ cứng khác lô A. Vì sao không ai phát hiện? Vì khi nhập kho chỉ đo độ dày. Vì sao chỉ đo độ dày? Vì phiếu kiểm tra không có mục độ cứng.',
          'Câu trả lời cuối cho bạn việc cần làm: thêm mục độ cứng vào phiếu nhập kho. Nếu dừng ở câu đầu, bạn chỉ đổi được một cuộn thép.',
          'Có hai lỗi hay gặp. Một là dừng ở con người, ví dụ “vì bạn ấy bất cẩn”. Câu này không cho bạn việc gì để sửa. Hai là đoán: mỗi câu trả lời phải kiểm tra được bằng số liệu hoặc tận mắt xem ở hiện trường.'],
          q: 'Lấy một lần bạn trễ hạn gần đây và hỏi “vì sao” 5 lần. Bạn dừng ở câu thứ mấy?' }] },
      { k: 'write', key: 'rep2', h: 'Viết báo cáo cho Trưởng phòng', p: 'Trưởng phòng chỉ có 30 giây. Bạn viết tối đa 3 câu.', need: 'Bạn viết xong rồi bấm So với câu mẫu nhé.', ph: 'Tỷ lệ lỗi…', btn: 'So với câu mẫu',
        checks: ['Có số liệu chính, và đã tách theo lô.', 'Phân biệt được điều đã biết và điều đang đoán.', 'Có việc sẽ làm tiếp và giờ báo lại.'],
        sample: 'Lô B lỗi 3,5%, gần gấp 3 lần lô A (1,2%), và hai ca giống nhau. Em đoán do thép, nhưng chưa loại trừ được máy. Chiều nay em chạy thử hai lô trên cùng một máy, 17 giờ em báo kết quả.',
        word: { ja: '不良率', yomi: 'ふりょうりつ', vi: 'tỷ lệ lỗi', note: 'Lô B lỗi 3,5%: Bロットの不良率は3.5％です。' },
        voice: { ja: '図面を描いたり、新製品を開発したりできる大卒・理科系の人材が欲しいですね。日本語力もある程度必要だと思います。', vi: 'Tôi muốn có người tốt nghiệp đại học khối khoa học kỹ thuật, biết vẽ bản vẽ và phát triển sản phẩm mới. Tôi nghĩ cũng cần tiếng Nhật ở một mức nhất định.', who: 'Ông Nozaki Yasunobu, Giám đốc công ty Fujiya, sản xuất dụng cụ cầm tay ở Osaka', d: 'Phỏng vấn tháng 11/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/fujiya.pdf' } },
      { k: 'two', key: 'prob', h: 'Vấn đề bạn muốn giải quyết', p: 'Chọn một vấn đề có thật mà bạn từng thấy khi học, khi thực tập hoặc đi làm. Khi phỏng vấn, nhiều công ty sẽ hỏi câu này.', need: 'Bạn điền cả ba ô nhé.',
        f: [{ k: 'a', l: 'Vấn đề là gì, xảy ra ở đâu', ph: 'Ví dụ: xưởng cũ ghi số đo bằng tay, mỗi tuần sai vài chỗ' }, { k: 'b', l: 'Ai bị ảnh hưởng, ảnh hưởng thế nào', ph: 'Ví dụ: người kiểm tra phải đo lại, trễ giao hàng' }, { k: 'c', l: 'Mình còn thiếu gì để giải quyết', ph: 'Ví dụ: chưa biết kết nối thước đo với máy tính' }],
        reads: [{ t: 'Anh Nguyễn Ngọc Dũng: từ màn hình LCD đến máy trao đổi nhiệt', m: 3, p: [
          'Anh Dũng học lớp KS1, sang Nhật tháng 9/2009. Ba năm đầu anh làm ở phòng nghiên cứu, phát triển của Panasonic: 2 năm thiết kế màn hình LCD, 1 năm thiết kế máy giặt.',
          'Sau đó anh chuyển sang thiết kế máy trao đổi nhiệt dạng tấm cho nhà máy điện, nhà máy lọc dầu và tàu lớn. Đây là một sản phẩm khác hẳn. Thứ anh mang theo được là cách thiết kế và tiếng Nhật.',
          'Khi viết những dòng này, anh đang công tác ở Hàn Quốc để bàn kỹ thuật cho một dự án lọc dầu lớn tại Việt Nam.',
          'Tháng 12/2013 anh đạt N1. Cách học của anh: tra từng chữ kanji trong từ mới; viết lại 10 đến 15 lần cho đến khi không cần mở sách; mỗi mẫu ngữ pháp đặt một câu mình thích; viết sẵn các đoạn ngắn về chủ đề hay gặp rồi mới đi nói chuyện.'],
          q: 'Nếu phải đổi sang một sản phẩm hoàn toàn khác, kỹ năng nào của bạn vẫn dùng được?', s: ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'] }] }
    ],
    saved: [['act2', 'Cách bạn xử lý và lý do'], ['rep2', 'Báo cáo của bạn'], ['prob', 'Vấn đề bạn muốn giải quyết']],
    src: [['Clip về cô Wakamiya', 'https://www.youtube.com/watch?v=UFYJ2DE9wlM'], ['Cục Kinh tế Kansai: phỏng vấn công ty Fujiya, 11/2020', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/fujiya.pdf'], ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'], ['Số liệu xưởng dập do khóa đặt ra để luyện tập', '']]
  },

  /* ===================== 3 · Khó ===================== */
  3: {
    t: 'Visa Kỹ sư: duyệt hay từ chối?', sub: 'So các hồ sơ gần giống nhau, tìm điểm quyết định', min: 14, lv: 'Khó',
    steps: [
      { k: 'read', h: 'Bạn là người xét visa', p: 'Bạn sẽ xem 5 cặp hồ sơ gần giống nhau. Trong mỗi cặp, chỉ một hồ sơ được duyệt. Bốn cặp đầu ghép từ các ví dụ Cục Xuất nhập cảnh Nhật đã công bố.', word: { ja: '技人国', yomi: 'ぎじんこく', vi: 'tên gọi tắt của visa Kỹ sư', note: 'Tên đầy đủ: 技術・人文知識・国際業務.' },
        lt: 'Ba điều cần kiểm tra:', list: ['Công việc cần kiến thức chuyên môn, không phải việc lặp lại vài lần là làm được.', 'Công việc liên quan đến ngành đã học.', 'Lương bằng hoặc cao hơn người Nhật làm cùng việc.'] },
      { k: 'pairs', key: 'pairs', h: 'Hồ sơ nào được duyệt?', need: 'Bạn làm hết 5 cặp nhé.',
        items: [
          { a: 'Tốt nghiệp khối kỹ thuật, làm kỹ sư ở công ty dịch vụ máy tính. Lương 135.000 yên. Người Nhật vào cùng đợt, làm cùng việc, nhận 180.000 yên.', b: 'Học phát triển hệ thống thông tin, làm ở công ty sản xuất thiết bị điện. Viết chương trình và dựng mạng cho hệ thống dùng tại xưởng.', ok: 'b',
            d: ['Công ty máy tính không phải là nơi làm kỹ thuật', 'Lương thấp hơn người Nhật làm cùng việc', 'Làm việc cho xưởng thì dễ được duyệt hơn'], r: 1, why: 'Việc của hồ sơ A là việc kỹ sư. Lý do bị từ chối nằm ở lương: thấp hơn người Nhật làm cùng việc.' },
          { a: 'Học robot, cơ khí. Năm đầu đào tạo. Sau đó chỉnh độ chính xác của máy, lập trình, chọn dao và lắp ráp máy công cụ.', b: 'Làm ở nhà máy linh kiện điện. Gia công, lắp ráp, kiểm tra và đóng gói linh kiện. Trong nhà máy có thực tập sinh.', ok: 'a',
            d: ['Hồ sơ A không phải làm việc tay chân', 'Hồ sơ A có thời gian đào tạo, hồ sơ B thì không', 'Người Nhật làm việc của A cũng tốt nghiệp kỹ thuật, còn việc của B gần như trùng với thực tập sinh'], r: 2, why: 'Cả hai đều có lắp ráp. Cục xem ai đang làm cùng công việc đó. Việc của A cần người tốt nghiệp kỹ thuật và trả lương ngang nhau. Việc của B thực tập sinh cũng đang làm.' },
          { a: 'Vào công ty chuỗi nhà hàng, là ứng viên quản lý. Vài năm đầu phục vụ và nấu ăn ở cửa hàng. Ai được chọn thì lên làm ở trụ sở.', b: 'Vào trụ sở một chuỗi siêu thị. Hai năm đầu xếp hàng, thu ngân ở cửa hàng. Sau đó chuyển lên bộ phận kinh doanh hoặc quản lý.', ok: 'b',
            d: ['Hai năm ở siêu thị ngắn hơn vài năm ở nhà hàng', 'Hồ sơ B có thời hạn rõ, và nhân viên Nhật tốt nghiệp đại học cũng đi đúng lộ trình đó', 'Thu ngân cần chuyên môn hơn nấu ăn'], r: 1, why: 'Việc ở cửa hàng của cả hai đều không cần chuyên môn. Hồ sơ B được duyệt vì đó là đào tạo có thời hạn, áp dụng cho mọi người. Ở hồ sơ A, không ai biết khi nào hết và có được chuyển hay không.' },
          { a: 'Học kỹ thuật ô tô. Kiểm tra và chẩn đoán lỗi xe ở hãng ô tô. Kế hoạch ghi rõ: trong 3 năm lấy chứng chỉ kỹ thuật viên ô tô hạng 2, 3 năm tiếp theo làm người phụ trách.', b: 'Học ngành kinh doanh. Sửa chữa và độ xe máy. Việc cụ thể: sửa khung, thay lốp.', ok: 'a',
            d: ['Hãng ô tô lớn hơn tiệm xe máy', 'Hồ sơ A phải dùng kiến thức để chẩn đoán, và có lộ trình chứng chỉ', 'Sửa xe máy không nằm trong danh mục ngành nghề'], r: 1, why: 'Cùng là sửa xe, nhưng chẩn đoán lỗi cần kiến thức đã học. Cục cũng xem lộ trình nghề nghiệp có ghi rõ hay không.' },
          { a: 'Kỹ sư xây dựng, hợp đồng 3 năm, không gia hạn. Hai năm đầu làm ở công trường, năm thứ ba quản lý tiến độ.', b: 'Kỹ sư xây dựng, hợp đồng không thời hạn. Năm đầu làm ở công trường cùng nhân viên Nhật mới vào. Sau đó quản lý tiến độ và chất lượng.', ok: 'b', made: 1,
            d: ['Một năm thì được, hai năm thì không', 'Kỹ sư xây dựng không được trực tiếp làm ở công trường', 'Thời gian đào tạo được so với tổng thời gian dự kiến làm ở Nhật'], r: 2, why: 'Quy định không cấm 2 năm. Quy định xem phần đào tạo có chiếm phần lớn tổng thời gian hay không. Hồ sơ A là 2 trên 3 năm.' }
        ] },
      { k: 'read', h: 'Làm ở hiện trường có đúng visa không?', p: 'Có, nếu đúng điều kiện. Nhiều Giám đốc muốn kỹ sư mới ra hiện trường trước, vì chưa thấy sản phẩm được làm thế nào thì khó thiết kế đúng.',
        lt: 'Bạn kiểm tra 4 điểm:', list: ['Người Nhật tốt nghiệp đại học có đi cùng lộ trình không?', 'Thời gian ở hiện trường là bao lâu, trên tổng bao nhiêu năm?', 'Nếu quá 1 năm, công ty có kế hoạch đào tạo bằng văn bản không?', 'Sau đó bạn làm công việc kỹ thuật nào?'],
        voice: { ja: '日本人の補助ではなく、メインの業務を担当させるべきです。', vi: 'Nên giao cho họ công việc chính, chứ không phải chỉ phụ việc cho người Nhật.', who: 'Ông Shimada Hideki, Giám đốc công ty Shinei Seiki, gia công kim loại ở Osaka. Công ty có 28 người, 13 người làm việc bằng visa Kỹ sư', d: 'Phỏng vấn tháng 8/2021', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf' },
        reads: [{ t: 'Quy định về đào tạo ở hiện trường, bản rút gọn', m: 3, p: [
          'Cục Xuất nhập cảnh gọi thời gian này là 実務研修 (じつむけんしゅう). Trong thời gian đó, bạn có thể làm việc mà bình thường visa Kỹ sư không cho phép, ví dụ đứng dây chuyền hoặc bán hàng.',
          'Điều kiện thứ nhất: nhân viên Nhật tốt nghiệp đại học cũng được đào tạo như vậy. Nếu chỉ người nước ngoài phải làm mà không có lý do hợp lý, hồ sơ không được chấp nhận. Học tiếng Nhật được tính là một lý do hợp lý.',
          'Điều kiện thứ hai: thời gian này không chiếm phần lớn thời gian bạn dự kiến làm việc ở Nhật. Cục đưa ví dụ: hợp đồng chỉ 3 năm, không gia hạn, mà đào tạo 2 năm thì không được.',
          'Nếu đào tạo quá 1 năm, công ty phải nộp kế hoạch đào tạo. Lần đầu, visa thường chỉ được cấp 1 năm, để Cục kiểm tra sau đó bạn có chuyển sang đúng công việc hay không.',
          'Khi gia hạn, nếu bạn vẫn còn làm việc của thời gian đào tạo mà không có lý do hợp lý, visa có thể không được gia hạn. Người chịu hậu quả trực tiếp là bạn.'],
          q: 'Trong 4 điểm cần kiểm tra ở trên, điểm nào công ty dễ trả lời chung chung nhất?', s: ['Cục Xuất nhập cảnh Nhật, Phụ lục 1', 'https://www.moj.go.jp/isa/content/001413640.pdf'] }] },
      { k: 'ask', key: 'asked', h: 'Ba câu hỏi cần thuộc', p: 'Bấm loa để nghe, đọc theo, rồi bấm Hỏi để xem câu trả lời mẫu.', need: 'Bạn hỏi ít nhất 1 câu nhé.',
        qs: [
          { ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em làm ở hiện trường trong bao lâu ạ?', a: { ja: '6か月くらいです。', yomi: 'ろっかげつくらいです。', vi: 'Khoảng 6 tháng.' }, n: 'Có con số thì bạn mới so được với tổng thời gian hợp đồng.' },
          { ja: '日本人の新入社員も同じ仕事をしますか。', yomi: 'にほんじんの しんにゅうしゃいんも おなじ しごとを しますか。', vi: 'Nhân viên Nhật mới vào có làm việc này không ạ?', a: { ja: 'はい、日本人も同じです。', yomi: 'はい、にほんじんも おなじです。', vi: 'Có, người Nhật cũng làm như vậy.' }, n: 'Đây là điều kiện thứ nhất trong quy định.' },
          { ja: 'そのあと、どんな仕事をしますか。', yomi: 'そのあと、どんな しごとを しますか。', vi: 'Sau đó em làm việc gì ạ?', a: { ja: '設計の仕事をします。', yomi: 'せっけいの しごとを します。', vi: 'Em sẽ làm thiết kế.' }, n: 'Bạn cần nghe được tên một công việc kỹ thuật cụ thể.' }
        ] },
      { k: 'talk', key: 'talk', h: 'Phỏng vấn thử', p: 'Lần này Giám đốc trả lời không rõ. Mỗi cách nói tiếp đều có được và mất.', need: 'Bạn trả lời hết 3 lượt nhé.', who: 'Giám đốc',
        turns: [
          { ctx: 'Bạn hỏi thời gian đầu mình làm gì. Giám đốc trả lời:', ja: '最初は現場で勉強してもらいます。', yomi: 'さいしょは げんばで べんきょうして もらいます。', vi: 'Thời gian đầu em sẽ học ở hiện trường.', o: [
            { ja: 'どのくらいですか。', yomi: 'どのくらいですか。', vi: 'Bao lâu ạ?', g: 'Ngắn, dễ nói, đúng trọng tâm.', l: 'Dễ nhận lại một câu chung chung.' },
            { ja: 'はい、がんばります。', yomi: 'はい、がんばります。', vi: 'Vâng, em sẽ cố gắng.', g: 'Thái độ tốt, không khí dễ chịu.', l: 'Bạn chưa biết thêm được gì.' },
            { ja: 'そのあと、設計の仕事をしますか。', yomi: 'そのあと、せっけいの しごとを しますか。', vi: 'Sau đó em có làm thiết kế không ạ?', g: 'Hỏi đúng điều quan trọng nhất với bạn.', l: 'Người nghe có thể nghĩ bạn không thích hiện trường.' } ] },
          { ctx: 'Bạn hỏi mình ở hiện trường bao lâu. Giám đốc trả lời:', ja: '人によりますね。', yomi: 'ひとに よりますね。', vi: 'Còn tùy từng người.', o: [
            { ja: 'わかりました。', yomi: 'わかりました。', vi: 'Em hiểu rồi ạ.', g: 'Lịch sự, không gây áp lực.', l: 'Bạn bỏ qua đúng chỗ cần hỏi rõ.' },
            { ja: '先輩は、どのくらいでしたか。', yomi: 'せんぱいは、どのくらいでしたか。', vi: 'Các anh chị vào trước thì mất bao lâu ạ?', g: 'Hỏi chuyện đã xảy ra, nên khó trả lời chung chung.', l: 'Hoàn cảnh của họ chưa chắc giống bạn.' },
            { ja: '1年くらいですか。', yomi: 'いちねんくらいですか。', vi: 'Khoảng 1 năm phải không ạ?', g: 'Dễ trả lời, có con số để bám vào.', l: 'Họ có thể chỉ đồng ý theo bạn.' } ] },
          { ctx: 'Bạn hỏi về việc thiết kế. Giám đốc trả lời:', ja: '設計の仕事は、少ないです。', yomi: 'せっけいの しごとは、すくないです。', vi: 'Việc thiết kế ở đây không nhiều.', o: [
            { ja: 'わたしは設計の仕事がしたいです。', yomi: 'わたしは せっけいの しごとが したいです。', vi: 'Em muốn làm thiết kế.', g: 'Nói rõ mong muốn. Hai bên biết sớm là có hợp hay không.', l: 'Có thể mất cơ hội này.' },
            { ja: '現場から設計に行った人はいますか。', yomi: 'げんばから せっけいに いった ひとは いますか。', vi: 'Có ai từ hiện trường chuyển sang thiết kế chưa ạ?', g: 'Biết được con đường đó có thật hay không.', l: 'Nếu câu trả lời là chưa có, bạn phải quyết định ngay.' },
            { ja: 'どんな仕事が多いですか。', yomi: 'どんな しごとが おおいですか。', vi: 'Vậy việc nào nhiều hơn ạ?', g: 'Biết được công việc thật mỗi ngày.', l: 'Họ chưa biết bạn muốn làm thiết kế.' } ] }
        ], after: 'Bạn nên có cả hai loại câu: một câu cho thấy bạn sẵn sàng làm, và một câu để lấy thông tin cụ thể.' },
      { k: 'person', h: 'Hai người, hai con đường vào nghề', p: 'Anh Lê Xuân Long bắt đầu ở công ty tiện, phay linh kiện chính xác. Hơn 2 năm sau anh chuyển việc, rồi thành người thiết kế hệ thống nhà xe thông minh.', quote: 'Quá trình làm việc tại đây đã giúp mình tích lũy thêm kiến thức thực tế về quy trình tạo ra sản phẩm.', who: 'Ý của anh Lê Xuân Long, lớp KS7 (viết gọn)', after: 'Ba câu hỏi tiếng Nhật đã được lưu vào Sổ của bạn.',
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
    saved: [['asked', 'Ba câu hỏi công ty'], ['talk', 'Cách bạn hỏi tiếp khi câu trả lời chưa rõ']],
    src: [['Cục Xuất nhập cảnh Nhật: ví dụ được duyệt và bị từ chối (Phụ lục 3)', 'https://www.moj.go.jp/isa/content/001413912.pdf'], ['Cục Xuất nhập cảnh Nhật: quy định về đào tạo (Phụ lục 1)', 'https://www.moj.go.jp/isa/content/001413640.pdf'], ['Cục Kinh tế Kansai: phỏng vấn công ty Shinei Seiki, 8/2021', 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/shinneiseiki.pdf'], ['Esuhai: chuyện anh Lê Xuân Long', 'https://esuhai.vn/news/3EED5/le-xuan-long-chang-ky-su-dam-me-nganh-thiet-ke-may-moc-chon-nhat-ban-la-noi-phat-trien-su-nghiep.html'], ['JETRO, 19/3/2025: công ty I.S.S.', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/d025a91175252425.html']]
  },

  /* ===================== 4 · Khó ===================== */
  4: {
    t: 'Đọc một lời mời làm việc', sub: 'Từ phóng sự NHK đến cách tự kiểm tra hợp đồng', min: 14, lv: 'Khó',
    steps: [
      { k: 'pair', h: 'Cùng một loại visa, hai công việc khác nhau', p: 'Đây là chuyện của hai người Việt trong phóng sự NHK.', a: { t: 'Người thứ nhất', d: 'Lập trình cho máy làm chi tiết của thiết bị y tế và tên lửa.' }, b: { t: 'Người thứ hai', d: 'Phải đi dọn vệ sinh ở nhà hàng, khách sạn.' }, after: 'Cả hai đều có bằng cấp và visa hợp lệ. Vậy điều gì làm nên khác biệt? Bạn thử đoán trước khi xem.' },
      { k: 'video', h: 'Xem phóng sự của NHK', p: 'NHK không cho phát clip này trong trang khác, nên bạn xem trên YouTube. Khi xem, bạn ghi lại thời điểm người thứ hai còn có thể làm khác đi.', ext: 'Xem từ 1:05 đến 4:01, khoảng 3 phút, rồi quay lại đây.', yt: 'coHMpWAbFNY', start: 65, end: 241, title: 'Phóng sự của NHK WORLD-JAPAN', from: 'NHK WORLD-JAPAN, 17/4/2025', subs: 1,
        gist: ['Có người làm đúng ngành kỹ thuật, công ty rất cần họ.', 'Có người đóng phí cao cho môi giới, rồi bị giao việc không đúng ngành.', 'Khi mất việc, người đó không biết hỏi ai.'] },
      { k: 'trade', key: 'turn', h: 'Nếu là người thứ hai, bạn làm khác đi ở đâu?', p: 'Cách nào cũng phải trả giá. Bạn chọn cách mà mình thật sự làm được.', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Vì sao bạn làm được cách này?',
        opts: [
          { v: 'fee', t: 'Thấy phí cao bất thường thì dừng, tìm nơi khác', g: 'Không mang nợ, nên sau này dễ quyết định hơn.', l: 'Phải chờ thêm nhiều tháng, trong khi bạn bè đã đi.', q: 'Làm sao bạn biết mức phí nào là bất thường?' },
          { v: 'ask', t: 'Yêu cầu ghi rõ công việc hằng ngày trước khi ký', g: 'Có giấy tờ để đối chiếu khi bị giao việc khác.', l: 'Công ty có thể chọn người ít hỏi hơn.', q: 'Nếu họ chỉ hứa miệng, bạn có ký không?' },
          { v: 'jp', t: 'Học đến khi tự nói được rồi mới đi', g: 'Tự hỏi, tự thương lượng, tự nhờ giúp được.', l: 'Đi muộn 6 đến 12 tháng và tốn thêm chi phí học.', q: 'Mức nào thì bạn coi là tự nói được?' },
          { v: 'out', t: 'Bị giao sai việc thì tìm công ty khác ngay', g: 'Không để thời gian làm sai việc ảnh hưởng đến lần gia hạn visa.', l: 'Khi còn nợ và tiếng Nhật yếu thì rất khó đổi việc. Nghỉ quá 3 tháng mà không có lý do, visa có thể bị thu hồi.', q: 'Bạn cần chuẩn bị gì trước để có thể đi được ngay?' }
        ] },
      { k: 'offer', key: 'offer4', h: 'Tìm chỗ cần hỏi lại', p: 'Đây là lời mời làm việc do khóa soạn, giống loại bạn sẽ gặp. Bấm vào những dòng bạn muốn hỏi lại trước khi ký.', need: 'Bạn chọn ít nhất 3 dòng rồi bấm Xem nhận xét nhé.', head: 'Lời mời làm việc: Kỹ sư cơ khí',
        rows: [
          { l: 'Ký hợp đồng với', v: 'Công ty X (dịch vụ nhân lực)', hot: 1, w: 'Đây là hình thức phái cử: bạn ký với X nhưng làm ở công ty khác. Hình thức này hợp pháp. Bạn phải biết tên công ty nơi mình làm thật. Khi xin visa, cả hai công ty đều phải nộp bản cam kết.' },
          { l: 'Nơi làm việc', v: 'Theo sắp xếp của công ty', hot: 1, w: 'Chưa có địa chỉ thì chưa biết việc thật. Hỏi tên nhà máy và có bị đổi chỗ không.' },
          { l: 'Công việc', v: 'Kỹ sư cơ khí và các công việc liên quan', hot: 1, w: 'Cụm “các công việc liên quan” quá rộng. Xin ghi rõ việc hằng ngày và tỷ lệ thời gian.' },
          { l: 'Lương tháng', v: '230.000 yên, đã gồm 40 giờ làm thêm', hot: 1, w: 'Kiểu trả này có ở Nhật. Nhưng lương cơ bản thật thấp hơn nhiều. Hỏi lương cơ bản là bao nhiêu, và làm quá 40 giờ thì tính thế nào.' },
          { l: 'Thử việc', v: '3 tháng, lương không đổi', hot: 0, w: 'Bình thường. Nhiều công ty Nhật có 3 đến 6 tháng thử việc.' },
          { l: 'Khấu trừ', v: 'Thuế, bảo hiểm, tiền nhà 35.000 yên', hot: 0, w: 'Các khoản này thường gặp. Bạn vẫn nên hỏi số tiền còn lại mỗi tháng.' },
          { l: 'Khoản khác', v: 'Đặt cọc 3.000 USD, trả lại sau 2 năm', hot: 1, w: 'Tiền cọc làm bạn khó nghỉ khi có chuyện. Đừng đóng khi chưa rõ căn cứ. Hỏi lại thầy cô trước.' },
          { l: 'Đào tạo', v: '6 tháng ở xưởng cùng nhân viên mới người Nhật', hot: 0, w: 'Có thời hạn và người Nhật cũng làm. Đúng điều kiện bạn học ở hoạt động 3.' }
        ], after: 'Một lời mời có chỗ chưa rõ thì chưa hẳn là xấu. Cách công ty trả lời khi bạn hỏi mới cho bạn biết nhiều nhất.' },
      { k: 'quiz', key: 'q41', h: 'Công ty Nhật tìm gì nhất ở khối kỹ thuật?', p: 'Một khảo sát tháng 12/2023 hỏi các công ty Nhật họ cần gì ở du học sinh, người nước ngoài tốt nghiệp khối khoa học kỹ thuật.', q: 'Theo bạn, điều nào đứng đầu?', need: 'Bạn chọn 1 câu trả lời nhé.',
        opts: [
          { t: 'Kiến thức chuyên môn', w: 'Nhiều kỹ sư nghĩ như vậy. Nhưng nó không nằm trong hai mục đứng đầu.' },
          { t: 'Năng lực giao tiếp', w: 'Mục này đứng thứ hai, 46,8%.' },
          { t: 'Năng lực tiếng Nhật', ok: 1, w: 'Đứng đầu với 55,0%. Ở khối xã hội, giao tiếp đứng đầu. Ở khối kỹ thuật, tiếng Nhật lại đứng đầu.' },
          { t: 'Tinh thần chịu khó', w: 'Nhiều người nghĩ công ty Nhật coi trọng điều này nhất. Khảo sát cho kết quả khác.' }
        ], after: '59,4% công ty muốn kỹ sư nước ngoài đạt tiếng Nhật mức công việc nâng cao sau khi vào làm. Vì vậy N3 giúp bạn vào được, còn sau đó vẫn phải học tiếp.',
        voice: { ja: 'ただ、戦力になってもらうにはやはり日本語も必要なので、入社後は週1回、日本語の先生に来てもらって社内で日本語教室を開いています。', vi: 'Nhưng muốn họ làm được việc thật sự thì vẫn cần tiếng Nhật. Vì vậy sau khi vào làm, mỗi tuần một buổi, công ty mời giáo viên tiếng Nhật đến mở lớp ngay tại công ty.', who: 'Ông Nishijima Daisuke, Giám đốc công ty Nakano Seisakusho ở Osaka. 25 trên 70 nhân viên là người Việt', d: 'Phỏng vấn tháng 9/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf' },
        reads: [{ t: 'Công ty đánh giá tiếng Nhật thế nào sau khi bạn vào làm?', m: 3, p: [
          'Fujikoso là công ty làm thiết bị tự động hóa ở tỉnh Ehime, có 73 nhân viên, khoảng 1 phần 10 là người nước ngoài. Công ty nhận người ở mức khoảng N3.',
          'Sau khi vào làm, nhân viên nước ngoài học tiếng Nhật 2 buổi mỗi tuần, mỗi buổi khoảng 4 giờ, ngay trong giờ làm việc. Lớp học không nhằm luyện thi. Họ tập nghe điện thoại của khách hàng và những việc dùng thật ở công ty.',
          'Công ty nói rõ với nhân viên: việc học này là một phần công việc và được tính vào đánh giá.',
          'Ngành xây dựng cũng cần tiếng Nhật. Báo cáo ngày 31/3/2026 của Bộ Đất đai, Hạ tầng Nhật giới thiệu 15 công ty xây dựng muốn tuyển kỹ sư nước ngoài, 13 công ty yêu cầu từ N3 trở lên.',
          'Có một khó khăn ít người nói trước: tiếng địa phương. Ở công ty xây dựng Uematsu, tỉnh Saga, một nhân viên người Việt kể rằng khó khăn đầu tiên là phương ngữ Saga.'],
          q: 'Trong 6 tháng tới, bạn sẽ luyện phần nào trước: nghe, nói, hay từ chuyên ngành? Vì sao?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'card3', key: 'card', max: 3, h: 'Ba điều bạn sẽ hỏi trước khi ký', p: 'Điều nào cũng nên hỏi. Nhưng nếu chỉ được hỏi 3 điều, bạn chọn điều mà trả lời sai thì thiệt hại lớn nhất. Shin làm thành ảnh để bạn lưu vào điện thoại.', need: 'Bạn chọn đủ 3 điều nhé.', head: 'Trước khi ký, mình sẽ hỏi',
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
      { k: 'read', h: 'Ngày thứ 30 của bạn ở Nhật', p: 'Bạn là kỹ sư mới ở một xưởng cơ khí. Bạn đi qua 6 mốc giờ. Mỗi quyết định làm thay đổi 4 chỉ số, thường là tăng cái này và giảm cái kia.', lt: 'Bốn chỉ số:', list: ['Tay nghề', 'Tiếng Nhật', 'Sức khỏe', 'Tin cậy: mức công ty dám giao việc cho bạn'], note: 'Trước khi bắt đầu, bạn chọn trong đầu một chỉ số mình muốn giữ bằng mọi giá. Đây là lịch mẫu. Nếu bạn học ngành khác, công việc sẽ khác, nhưng những lúc phải chọn thì khá giống.',
        reads: [{ t: 'Lịch thật của một kỹ sư thiết kế', m: 1, p: [
          'Anh Lê Xuân Long kể về một ngày của mình ở công ty thiết kế nhà xe thông minh.',
          '7 giờ thức dậy và đi làm. 9 giờ kiểm tra email và lịch công việc. Sau đó anh tự kiểm tra bản vẽ, nhờ đồng nghiệp kiểm tra lại, đưa sếp đóng dấu, rồi gửi khách hàng.',
          'Tiếp theo là vẽ bản vẽ chi tiết, bản vẽ lắp ráp. Cuối ngày anh lập bảng theo dõi tiến độ. 18 giờ kết thúc nếu không tăng ca.',
          'Một bản vẽ phải qua ba lần kiểm tra: người vẽ, đồng nghiệp và cấp trên. Nếu bạn quen tự quyết ở công ty cũ, đây sẽ là chỗ phải đổi thói quen.'], s: ['Esuhai: chuyện anh Lê Xuân Long', 'https://esuhai.vn/news/3EED5/le-xuan-long-chang-ky-su-dam-me-nganh-thiet-ke-may-moc-chon-nhat-ban-la-noi-phat-trien-su-nghiep.html'] }] },
      { k: 'day', key: 'day', h: 'Một ngày ở xưởng', need: 'Bạn đi hết 6 mốc giờ nhé.', drag: 'Kéo kim đồng hồ đến', bars: [['t', 'Tay nghề'], ['n', 'Tiếng Nhật'], ['s', 'Sức khỏe'], ['c', 'Tin cậy']], start: { t: 2, n: 2, s: 6, c: 3 }, from: 7,
        slots: [
          { h: 8, t: 'Họp đầu ngày. Leader giao 4 việc. Bạn nghe rõ 2 việc, việc thứ ba nghe được chữ “lô mới”, việc thứ tư không nghe kịp.', o: [
            { t: 'Hỏi lại ngay trong lúc họp', e: { n: 1, t: 1, s: -1 }, r: 'Bạn nắm đủ 4 việc ngay. Nhưng cả nhóm phải dừng để chờ bạn.' },
            { t: 'Sau họp, nhắc lại 4 việc theo cách hiểu của mình để leader sửa', e: { n: 1, c: 1, s: -1 }, r: 'Leader biết bạn hiểu đến đâu. Nhưng bạn giữ leader lại đúng lúc đang vội nhất.' },
            { t: 'Làm 2 việc chắc chắn trước, đến việc thứ ba thì hỏi', e: { t: 1, c: -1 }, r: 'Bạn bắt đầu nhanh. Nhưng nếu việc thứ tư là việc gấp, bạn sẽ biết quá muộn.' } ] },
          { h: 10, t: 'Bạn đo 50 chi tiết. Bạn biết một cách đo nhanh hơn cách ghi trong quy trình.', o: [
            { t: 'Đo đúng quy trình, tạm thời chưa nói gì', e: { c: 1 }, r: 'An toàn. Nhưng công ty không biết bạn có cách tốt hơn, và bạn dễ quên luôn.' },
            { t: 'Đo đúng quy trình, giờ nghỉ viết cách của mình ra để đề xuất', e: { t: 1, c: 1, s: -2 }, r: 'Vẫn đúng quy trình và có cái để trao đổi. Đổi lại bạn mất giờ nghỉ.' },
            { t: 'Đo thử 10 cái bằng cả hai cách rồi đưa số liệu cho leader', e: { t: 2, c: -1 }, r: 'Có số liệu thì dễ thuyết phục. Nhưng bạn đã làm khác quy trình khi chưa xin phép.' } ] },
          { h: 12, t: 'Nghỉ trưa 45 phút. Tối qua bạn chỉ ngủ 5 tiếng. 13 giờ có họp với phòng thiết kế.', o: [
            { t: 'Ăn cùng đồng nghiệp ở phòng thiết kế', e: { n: 1, c: 1, s: -1 }, r: 'Bạn quen người trước khi họp. Nhưng nghe tiếng Nhật suốt giờ nghỉ cũng mệt.' },
            { t: 'Ăn nhanh rồi ngủ 20 phút', e: { s: 2 }, r: 'Bạn tỉnh táo khi họp. Đổi lại, bạn vào họp mà chưa chuẩn bị gì.' },
            { t: 'Tra trước 8 từ chuyên ngành trong tài liệu họp', e: { n: 1, t: 1, s: -2 }, r: 'Bạn theo được cuộc họp. Buổi chiều sẽ rất buồn ngủ.' } ] },
          { h: 15, t: 'Một chi tiết lệch 0,02 mm. Giới hạn cho phép cũng là 0,02 mm. Leader đang họp với khách, 30 phút nữa mới ra.', o: [
            { t: 'Vẫn trong giới hạn nên cho qua, ghi lại số đo', e: { t: 1, c: -1 }, r: 'Đúng theo bản vẽ. Nhưng số đo sát giới hạn có thể là dấu hiệu máy đang lệch dần.' },
            { t: 'Dừng máy, chờ leader ra', e: { c: 1, t: -1 }, r: 'Không ra thêm hàng lỗi. Nhưng dây chuyền đứng 30 phút, và bạn chưa đưa ra được nhận định nào.' },
            { t: 'Chạy tiếp, cứ 5 cái đo 1 cái, nhắn tin cho leader', e: { t: 1, c: 1, s: -1 }, r: 'Kịp tiến độ và có số liệu. Nhưng nếu máy lệch nhanh, bạn phải chịu trách nhiệm về vài cái lỗi.' } ] },
          { h: 17, t: 'Hết giờ. Nhóm bên cạnh đang gá đồ cho ca tối và thiếu một người. 18 giờ 30 bạn có lớp tiếng Nhật.', o: [
            { t: 'Về nghỉ', e: { s: 2, c: -1 }, r: 'Bạn giữ được sức cho cả tuần. Bạn bỏ qua cả buổi học lẫn cơ hội học việc.' },
            { t: 'Ở lại phụ gá đồ', e: { t: 2, c: 1, s: -2, n: -1 }, r: 'Bạn học được việc mà giờ chính không ai dạy. Nhưng bạn lỡ buổi học. Nhớ hỏi rõ công ty về giờ làm thêm.' },
            { t: 'Phụ 20 phút rồi xin đi học', e: { n: 1, c: 1, s: -2 }, r: 'Được cả hai, mỗi thứ một nửa. Bạn sẽ rất mệt, và không thể làm vậy mỗi ngày.' } ] },
          { h: 21, t: 'Gia đình gọi hỏi thăm. Hôm nay bạn mệt và hơi nản.', o: [
            { t: 'Kể thật là hôm nay mệt', e: { s: 1 }, r: 'Bạn nhẹ người hơn. Gia đình có thể lo, nên bạn kể thêm một điều đã làm được nhé.' },
            { t: 'Nói mọi chuyện đều ổn', e: { s: -1, c: 0 }, r: 'Gia đình yên tâm. Nhưng nếu lần nào cũng vậy, lúc khó thật sẽ không ai biết.' },
            { t: 'Nhắn hẹn mai gọi, ghi 3 dòng về công việc hôm nay rồi ngủ', e: { t: 1, s: 1 }, r: 'Ngày mai bạn có việc để hỏi leader. Đổi lại, gia đình phải chờ thêm một hôm.' } ] }
        ], after: 'Nếu ngày nào cũng như hôm nay, sau 3 tháng điều gì sẽ xảy ra? Đó có phải chỉ số bạn muốn giữ không?' },
      { k: 'video', h: 'Hết giờ làm, anh Thiệu làm gì?', p: 'Lúc 17 giờ bạn chọn: “{day17}”. Bạn xem anh Hoàng Văn Thiệu kể về thời gian đầu ở xưởng. Đoạn này dài hơn 1 phút.', yt: 'pkCX1Z-8Oxs', start: 359, end: 434, title: 'Anh Hoàng Văn Thiệu kể chuyện đi làm ở Nhật', from: 'Anh Hoàng Văn Thiệu, lớp KS3, từng làm ở Toyama và Hiroshima, nay là Phó Giám đốc KATO MP Việt Nam',
        gist: ['Hết giờ, anh ở lại phụ những đồng nghiệp lớn tuổi bê đồ, gá đồ lên máy.', 'Nhờ vậy anh học được việc và học được cách nói ngắn của người trong xưởng.', 'Anh được giao bản vẽ từ dễ đến khó.'],
        word: { ja: '段取り', yomi: 'だんどり', vi: 'chuẩn bị trước khi làm', note: 'Ví dụ: chuẩn bị dao, đồ gá và bản vẽ trước khi chạy máy.' } },
      { k: 'trade', key: 'senior', h: 'Tháng thứ ba, bạn vẫn chỉ được giao việc đo', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Bạn sẽ mở lời với leader bằng câu nào?', ql: 'Trưởng phòng có thể hỏi',
        p: 'Bạn tốt nghiệp đại học ngành kỹ thuật và thấy mình làm được nhiều hơn thế. Người Nhật vào cùng đợt cũng đang làm việc giống bạn.',
        pBy: { y2: 'Ở Việt Nam bạn đã tự phụ trách một phần việc. Ở đây, tháng thứ ba bạn vẫn chỉ đo và ghi số liệu. Người Nhật vào cùng đợt cũng vậy.', y4: 'Bạn có hơn 3 năm kinh nghiệm và từng tự làm trọn một dự án. Ở đây, tháng thứ ba bạn vẫn chỉ đo và ghi số liệu. Người Nhật vào cùng đợt cũng vậy.', lead: 'Ở Việt Nam bạn từng dẫn nhóm 5 người. Ở đây, tháng thứ ba bạn vẫn chỉ đo và ghi số liệu. Người hướng dẫn bạn kém bạn 3 tuổi.' },
        opts: [
          { v: 'wait', t: 'Làm thật tốt việc đo, chờ được giao thêm', g: 'Công ty thấy bạn chắc chắn, đáng tin.', l: 'Nếu không ai biết bạn muốn gì, bạn có thể phải chờ rất lâu.', q: 'Sao em không nói sớm là em muốn làm thiết kế?' },
          { v: 'tell', t: 'Xin gặp riêng, nói về kinh nghiệm và mong muốn của mình', g: 'Cấp trên biết rõ bạn muốn đi đâu.', l: 'Nói quá sớm hoặc thiếu khéo léo thì dễ bị hiểu là chê việc.', q: 'Vậy em thấy việc đo hiện nay còn chỗ nào chưa tốt?' },
          { v: 'kaizen', t: 'Đề xuất cải tiến chính việc đo đang làm', g: 'Cho thấy năng lực ngay trong việc được giao.', l: 'Tốn thời gian chuẩn bị. Đề xuất đầu tiên có thể bị từ chối.', q: 'Cách này tiết kiệm bao nhiêu phút mỗi ngày?' },
          { v: 'study', t: 'Buổi tối học CAD theo cách của công ty, rồi xin vẽ thử', g: 'Có sản phẩm để chứng minh.', l: 'Giảm thời gian ngủ và thời gian học tiếng Nhật.', q: 'Em vẽ được rồi, nhưng khách hàng gọi điện thì em trả lời được không?' }
        ],
        voice: { ja: '単にワーカーとして働くことを求めると、本人も面白くないでしょう。', vi: 'Nếu chỉ yêu cầu họ làm như một người lao động đơn thuần thì chính họ cũng không thấy hứng thú.', who: 'Ông Nishijima Daisuke, Giám đốc công ty Nakano Seisakusho. Bốn kỹ sư người Việt vào công ty năm 2009, đến lúc phỏng vấn đã là Giám đốc, Phó Giám đốc chi nhánh Việt Nam và quản lý xưởng ở Nhật', d: 'Phỏng vấn tháng 9/2020', u: 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/nakano.pdf' },
        reads: [{ t: 'Anh Hòa: 5 năm từ kỹ sư thiết kế đến trưởng dự án', m: 3, p: [
          'Anh Nguyễn Văn Hòa tốt nghiệp Đại học Bách khoa Hà Nội, vào công ty Fujikoso tháng 2/2019. Công ty làm thiết bị tự động hóa cho nhà máy. Năm 2024, anh trở thành trưởng dự án.',
          'Công việc hiện nay của anh: thiết kế máy bằng CAD 3D theo yêu cầu khách hàng, lập kế hoạch, quản lý tiến độ và chủ trì trao đổi với khách.',
          'Khó khăn của anh là email và điện thoại bằng tiếng Nhật, nhất là kính ngữ. Anh cũng thấy làm trưởng dự án khác hẳn việc ngồi vẽ, vì phải chịu trách nhiệm cho cả nhóm.',
          'Anh nhận ra bộ phận của mình ít nói chuyện với nhau, nên đề xuất công ty tổ chức hoạt động để mọi người gần nhau hơn. Đề xuất này đã được thực hiện.',
          'Theo công ty, người được chọn làm trưởng dự án phải có kiến thức về thiết bị và kinh nghiệm, không phân biệt quốc tịch.'],
          q: 'Trong 5 năm đó, theo bạn giai đoạn nào quyết định nhất? Bạn cần có gì để đi được như vậy?', s: ['JETRO, 15/7/2025: công ty Fujikoso', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/1c58fe7d5c93877b.html'] }] },
      { k: 'field', key: 'field', h: 'Ngành của bạn sẽ làm gì trong 6 năm đầu?', p: 'Kéo thanh để xem từng năm. Bạn để ý điều gì phải thay đổi giữa năm 3 và năm 4.', need: 'Bạn chọn ngành và kéo thanh đến năm 6 nhé.', src: 'Theo Tikme. Lương là số ước tính, 1 man là 10.000 yên.', la: '20–25 man/tháng', lb: '4,3–5,3 triệu yên/năm' },
      { k: 'two', key: 'feel', h: 'Bạn rút ra điều gì?', p: 'Trên lớp, thầy cô sẽ hỏi thêm về ba câu này.', need: 'Bạn điền cả ba ô nhé.',
        f: [{ k: 'like', l: 'Phần việc mình thấy hợp', ph: 'Ví dụ: tìm nguyên nhân lỗi bằng số liệu' }, { k: 'worry', l: 'Điều mình lo nhất, và vì sao', ph: 'Ví dụ: không theo kịp họp sáng, vì mình nghe yếu' }, { k: 'do', l: 'Một việc mình bắt đầu từ tuần này', ph: 'Ví dụ: mỗi ngày nghe 10 phút, chép lại 3 câu' }] }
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
  12: { t: 'Học đến N3 và cách vượt lúc nản', sub: 'Mở lại lời nhắn bạn viết ở hoạt động 1' },
  13: { t: 'Giới thiệu bản thân 60 giây', sub: 'Thu âm, nghe lại, thu lần hai' },
  14: { t: 'Lịch một tuần vừa làm vừa học', sub: 'Xếp giờ làm, học, ngủ, nghỉ vào 7 ngày' },
  15: { t: 'Năm hướng đi sau này', sub: 'Chọn 3 hướng để tìm hiểu kỹ' },
  16: { t: 'Kế hoạch A, B, C', sub: 'Chia 10 đồng xu cho tiền, tay nghề, mối quan hệ' },
  17: { t: 'Khi gặp khó khăn', sub: 'Rút thẻ tình huống và chọn cách xử lý' },
  18: { t: 'Kế hoạch 5 năm, bản cuối', sub: 'So với bản đầu xem bạn đã đổi gì' },
  19: { t: 'Kế hoạch 1 trang', sub: 'Tập trình bày trong 90 giây' }
};
