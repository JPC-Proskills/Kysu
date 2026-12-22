/* =========================================================
   CDKS · NỘI DUNG (content.js)
   Mọi chữ học viên đọc nằm ở đây. Muốn sửa lời thì sửa file này.
   Cách viết: nói thẳng, câu ngắn, từ quen thuộc, không ẩn dụ.
   [Tên] = tên học viên. need = câu nhắc khi bấm Tiếp mà chưa làm xong.
   Clip: yt = mã clip YouTube, start/end = giây bắt đầu và kết thúc.
   ext = lời dặn khi chủ clip không cho nhúng: màn sẽ hiện nút mở YouTube thay cho khung clip.
   ========================================================= */
var CDKS_VER = '0.1.1';

var CDKS_PARTS = [
  { t: 'Mở đầu', acts: [1] },
  { t: 'Phần 1. Hiểu nghề kỹ sư ở Nhật', acts: [2, 3, 4, 5] },
  { t: 'Phần 2. Mục tiêu của bạn', acts: [6, 7, 8, 9] },
  { t: 'Phần 3. Công ty và tiếng Nhật', acts: [10, 11, 12, 13] },
  { t: 'Phần 4. Sống và làm việc ở Nhật', acts: [14, 15, 16, 17] },
  { t: 'Tổng kết', acts: [18, 19] }
];

var CDKS_HOME = {
  title: 'Career Design cho Kỹ sư',
  hi: 'Chào [Tên]! Khóa này giúp bạn trả lời 3 câu:',
  qs: ['Kỹ sư ở Nhật làm những việc gì?', 'Bây giờ mình cần làm gì?', 'Năm năm tới mình muốn đi đến đâu?'],
  askName: 'Chào bạn, mình là Shin. Bạn tên gì?',
  soon: 'Đang làm'
};

var CDKS_SUBS = {
  vi: 'Clip nói tiếng Anh hoặc tiếng Nhật. Để xem phụ đề tiếng Việt: bấm nút bánh răng trên clip, chọn Phụ đề, chọn Dịch tự động, rồi chọn Tiếng Việt.'
};

var CDKS_ACTS = {

  /* ===================== 1 ===================== */
  1: {
    t: 'Mục tiêu của bạn', sub: 'Vì sao bạn chọn chương trình Kỹ sư?', min: 5,
    steps: [
      { k: 'open', h: 'Shin gửi cho bạn một lá thư', p: 'Vuốt ngang phong bì để mở.', btn: 'Mở thư', need: 'Bạn mở thư trước nhé.' },
      { k: 'read', h: 'Chào [Tên]!', p: 'Trong khóa này, bạn sẽ:',
        list: ['Biết visa Kỹ sư được làm việc gì, không được làm việc gì.', 'Viết rõ mục tiêu của mình trong chương trình này.', 'Lập kế hoạch 5 năm.', 'Hiểu vì sao kỹ sư cần tiếng Nhật và học sao cho đều.'],
        note: 'Khóa có 19 hoạt động, đi cùng 4 buổi học trên lớp. Mỗi hoạt động khoảng 5 đến 7 phút. Các câu hỏi về bạn không có đúng sai, bạn cứ trả lời thật.' },
      { k: 'stamp', key: 'why', max: 2, h: 'Vì sao bạn chọn chương trình Kỹ sư?', p: 'Chọn 2 lý do đúng với bạn nhất.', need: 'Bạn chọn đủ 2 lý do nhé.',
        opts: [
          { v: 'nganh', t: 'Làm đúng ngành đã học', rep: 'Tốt. Hoạt động 3 sẽ cho bạn biết việc nào được tính là đúng ngành.' },
          { v: 'kythuat', t: 'Học kỹ thuật của Nhật', rep: 'Vậy lúc chọn công ty, bạn nhớ hỏi ai sẽ dạy việc cho mình.' },
          { v: 'tien', t: 'Thu nhập tốt hơn', rep: 'Lý do này rất chính đáng. Mình sẽ xem lương thay đổi thế nào khi tay nghề và tiếng Nhật tốt lên.' },
          { v: 'dai', t: 'Sống lâu dài ở Nhật', rep: 'Muốn ở lâu thì cần việc ổn định và tiếng Nhật tốt. Khóa này nói về cả hai.' },
          { v: 'nha', t: 'Gia đình khuyên', rep: 'Gia đình tin bạn làm được. Bạn thử tìm thêm một lý do của riêng mình nhé.' },
          { v: 'tomo', t: 'Tò mò, muốn thử', rep: 'Muốn thử cũng là một lý do tốt để bắt đầu.' },
          { v: 'chua', t: 'Mình chưa rõ lắm', rep: 'Không sao. Học xong Phần 1, bạn quay lại câu này sẽ dễ trả lời hơn.' },
          { v: 'khac', t: 'Lý do khác', own: 1, rep: 'Cảm ơn bạn đã nói ra lý do của mình.' }
        ] },
      { k: 'level', key: 'clear0', h: 'Bạn đã biết mình muốn làm gì sau 5 năm chưa?', p: 'Kéo thanh đến mức đúng với bạn. Cuối khóa mình sẽ hỏi lại câu này.', need: 'Bạn kéo thanh hoặc bấm một mức nhé.',
        lv: ['Chưa biết gì', 'Có nghĩ nhưng chưa rõ', 'Biết ngành, chưa biết việc cụ thể', 'Biết khá rõ', 'Rất rõ rồi'],
        rep: ['Nhiều bạn cũng bắt đầu ở mức này. Phần 1 sẽ cho bạn thông tin để bắt đầu nghĩ.', 'Vậy khóa này đúng lúc với bạn. Mình sẽ làm rõ dần từng bước.', 'Tốt. Hoạt động 5 sẽ cho bạn xem công việc hằng ngày của từng ngành.', 'Tốt. Bạn dùng khóa này để kiểm tra lại kế hoạch của mình nhé.', 'Rất tốt. Bạn thử xem kế hoạch của mình còn thiếu gì không.'] },
      { k: 'seal', key: 'letter', h: 'Viết một lời nhắn cho chính bạn', p: 'Sẽ có lúc bạn học mãi không nhớ từ mới và muốn nghỉ. Lúc đó bạn muốn đọc được câu gì? Viết 1 đến 2 câu.', need: 'Bạn viết một câu rồi bấm Dán thư nhé.',
        ph: 'Ví dụ: Mệt thì nghỉ một hôm, mai học tiếp.', btn: 'Dán thư', after: 'Shin giữ lời nhắn này. Đến hoạt động 12, nói về lúc nản, bạn sẽ mở ra đọc lại.' },
      { k: 'sign', key: 'sign', h: 'Ký tên', p: 'Mình sẽ cố gắng học hết khóa này.', need: 'Bạn ký tên hoặc bấm Dùng tên của mình nhé.',
        word: { ja: '設計', yomi: 'せっけい', vi: 'thiết kế', note: 'Bạn sẽ gặp từ này nhiều khi đi làm kỹ sư.' } }
    ],
    saved: [['why', 'Lý do bạn chọn chương trình'], ['clear0', 'Mức độ rõ về 5 năm tới']]
  },

  /* ===================== 2 ===================== */
  2: {
    t: 'Kỹ sư là làm gì?', sub: 'Từ một vấn đề đến một sản phẩm', min: 7,
    steps: [
      { k: 'age', key: 'age', h: 'Người làm ra trò chơi này bao nhiêu tuổi?', p: 'Đây là một trò chơi điện thoại: xếp búp bê Nhật vào đúng chỗ. Bạn kéo thanh để đoán tuổi người làm ra nó.', need: 'Bạn đoán một số rồi bấm Xem đáp án nhé.', min: 10, max: 100, ans: 81,
        after: 'Đáp án: 81 tuổi. Đó là cô Masako Wakamiya, người Nhật.' },
      { k: 'video', h: 'Xem clip về cô Wakamiya', p: 'Clip dài khoảng 3 phút. Bạn để ý xem: cô gặp vấn đề gì, và cô làm gì để giải quyết?', yt: 'UFYJ2DE9wlM', start: 0, end: 0, title: 'Clip về cô Masako Wakamiya', subs: 1,
        gist: ['Cô thấy điện thoại có rất ít trò chơi hợp với người lớn tuổi.', 'Cô tự học lập trình và làm ra một trò chơi.', 'Lúc đó cô 81 tuổi.'] },
      { k: 'flip', h: 'Cô Wakamiya đã làm thế nào?', p: 'Bấm vào từng thẻ để đọc.', need: 'Bạn mở cả 3 thẻ nhé.',
        cards: [
          { a: 'Vấn đề', b: 'Người lớn tuổi muốn chơi trò chơi trên điện thoại, nhưng không có trò nào hợp với họ.' },
          { a: 'Khó khăn', b: 'Cô chưa từng làm ứng dụng bao giờ.' },
          { a: 'Cách làm', b: 'Cô mua sách về tự học, hỏi thầy qua mạng, rồi làm ra trò chơi.' }
        ],
        after: 'Kỹ sư cũng làm việc theo cách này: thấy một vấn đề, học thứ mình còn thiếu, rồi làm ra cách giải quyết.' },
      { k: 'join', h: 'Kỹ sư nghĩa là gì?', p: 'Kéo chữ Sư lại gần chữ Kỹ để ghép, hoặc bấm nút Ghép lại.', btn: 'Ghép lại', need: 'Bạn ghép hai chữ lại nhé.',
        a: { ja: '技', vi: 'Kỹ', t: 'kỹ thuật' }, b: { ja: '師', vi: 'Sư', t: 'người giỏi nghề, người thầy' },
        after: 'Kỹ sư là người giỏi kỹ thuật, dùng kỹ thuật để giải quyết vấn đề, và chỉ lại được cho người khác. Cô Wakamiya cũng mở lớp dạy máy tính cho người lớn tuổi.' },
      { k: 'reel', key: 'idea', h: 'Bạn muốn tạo ra cái gì?', p: 'Bấm Đổi ngẫu nhiên, hoặc tự chọn từng cột. Khi có câu bạn thích thì bấm Giữ câu này.', need: 'Bạn chọn một câu rồi bấm Giữ câu này nhé.',
        cols: [
          { t: 'Làm ra cái gì?', o: ['một chiếc máy', 'một cảm biến', 'một phần mềm', 'một công trình', 'một bản vẽ tốt hơn'] },
          { t: 'Giúp ai?', o: ['ba mẹ mình', 'công nhân đứng máy', 'người lớn tuổi', 'người đi xe máy', 'cả xưởng'] },
          { t: 'Để bớt điều gì?', o: ['nóng', 'nguy hiểm', 'chờ lâu', 'ồn', 'phải ghi chép tay'] }
        ],
        after: 'Đã giữ câu của bạn. Ý tưởng chưa cần làm được ngay, quan trọng là bạn biết mình muốn giúp ai.' },
      { k: 'two', key: 'want', h: 'Viết điều bạn muốn', p: 'Muốn lương tốt, muốn lo cho gia đình đều chính đáng. Kỹ sư còn có thêm một điều nữa: muốn làm ra một thứ có ích. Bạn viết cả hai nhé.', need: 'Bạn điền cả hai ô nhé.',
        f: [{ k: 'have', l: 'Mình muốn có…', ph: 'Ví dụ: đủ tiền sửa nhà cho ba mẹ' }, { k: 'make', l: 'Mình muốn làm ra…', ph: 'Ví dụ: một chiếc máy giúp công nhân đỡ mệt' }] }
    ],
    saved: [['idea', 'Ý tưởng của bạn'], ['want', 'Điều bạn muốn']],
    src: [['Clip về cô Wakamiya', 'https://www.youtube.com/watch?v=UFYJ2DE9wlM'], ['Business Insider Japan: cô Wakamiya tự học lập trình', 'https://www.businessinsider.jp/article/161128/'], ['Tạp chí của Chính phủ Nhật, 12/2017', 'https://www.gov-online.go.jp/eng/publicity/book/hlj/html/201712/201712_07_jp.html']]
  },

  /* ===================== 3 ===================== */
  3: {
    t: 'Visa Kỹ sư được làm việc gì?', sub: 'Bạn thử làm người xét hồ sơ visa', min: 7,
    steps: [
      { k: 'read', h: 'Bạn là người xét visa', p: 'Hôm nay bạn thử làm nhân viên của Cục Xuất nhập cảnh Nhật. Có 6 hồ sơ xin visa Kỹ sư, bạn sẽ quyết định từng hồ sơ.', word: { ja: '技人国', yomi: 'ぎじんこく', vi: 'tên gọi tắt của visa Kỹ sư' },
        list: ['Công việc phải cần kiến thức chuyên môn.', 'Công việc phải liên quan đến ngành đã học.'], lt: 'Hai điều kiện cần nhớ:' },
      { k: 'files', key: 'files', h: 'Xét 6 hồ sơ', asks: 3, need: 'Bạn xét hết 6 hồ sơ nhé.', p: 'Bạn được bấm Hỏi thêm 3 lần cho cả 6 hồ sơ.',
        opts: [['ok', 'Duyệt'], ['no', 'Từ chối'], ['tt', 'Thiếu thông tin']],
        files: [
          { t: 'Lập bản vẽ thi công và chỉ huy thợ ở công trường.', more: 'Người này học kỹ thuật điện.', r: 'ok', why: 'Có làm ở công trường, nhưng công việc cần kiến thức kỹ thuật và đúng ngành.' },
          { t: 'Xếp cơm hộp trong nhà máy.', more: 'Người này tốt nghiệp ngành sư phạm.', r: 'no', why: 'Công việc không cần kiến thức chuyên môn.' },
          { t: 'Năm đầu học việc. Sau đó chỉnh máy, lập trình và lắp ráp máy.', more: 'Người Nhật làm việc này cũng tốt nghiệp ngành kỹ thuật, lương ngang nhau.', r: 'ok', why: 'Có làm việc tay chân ở xưởng, nhưng công việc cần kiến thức kỹ thuật.' },
          { t: 'Gia công, lắp ráp và đóng gói linh kiện.', more: 'Thực tập sinh trong xưởng làm gần như giống hệt.', r: 'no', why: 'Công việc không cần kiến thức chuyên môn ở mức kỹ sư.' },
          { t: 'Viết chương trình cho hệ thống dùng trong xưởng.', more: 'Người này học phát triển hệ thống thông tin.', r: 'ok', why: 'Công việc đúng với ngành đã học.' },
          { t: 'Kỹ sư xây dựng, năm đầu thi công cùng thực tập sinh.', more: 'Hồ sơ không ghi làm như vậy bao lâu và sau đó làm gì.', r: 'tt', why: 'Phải biết làm bao lâu và sau đó làm gì thì mới quyết định được. Khóa đặt ra ví dụ này, không phải hồ sơ thật.' }
        ] },
      { k: 'results', h: 'So với kết quả', p: 'Hồ sơ 1 đến 5 rút gọn từ ví dụ thật của Cục Xuất nhập cảnh Nhật. Bấm vào từng hồ sơ để xem lý do.' },
      { k: 'read', h: 'Kỹ sư có làm ở hiện trường không?', p: 'Có. Hiện trường là công trường hoặc xưởng. Nhiều Giám đốc muốn kỹ sư mới làm ở đó trước, vì có làm thì mới hiểu việc.',
        lt: 'Visa Kỹ sư cho phép làm ở hiện trường khi:', list: ['Việc đó cần kiến thức kỹ thuật, ví dụ đo đạc, kiểm tra chất lượng, chỉ huy thợ.', 'Hoặc đó là thời gian đào tạo lúc mới vào, nhân viên Nhật tốt nghiệp đại học cũng làm như vậy, và không chiếm phần lớn thời gian bạn ở Nhật.'],
        note: 'Nếu làm lâu dài một việc giống hệt thực tập sinh thì hồ sơ có thể bị từ chối. Vì vậy bạn cần hỏi rõ trước khi ký.' },
      { k: 'ask', key: 'asked', h: 'Tập hỏi công ty', p: 'Giám đốc nói: “Năm đầu em làm ở hiện trường trước nhé.” Bạn muốn hỏi câu nào trước? Bấm loa để nghe, bấm Hỏi để xem câu trả lời mẫu.', need: 'Bạn hỏi ít nhất 1 câu nhé.',
        qs: [
          { ja: '現場の仕事はどのくらいですか。', yomi: 'げんばの しごとは どのくらいですか。', vi: 'Em làm ở hiện trường trong bao lâu ạ?', a: { ja: '6か月くらいです。', yomi: 'ろっかげつくらいです。', vi: 'Khoảng 6 tháng.' }, n: 'Câu trả lời có thời gian cụ thể là tốt. Nếu công ty chỉ nói “còn tùy”, bạn hỏi thêm.' },
          { ja: '日本人の新入社員も同じ仕事をしますか。', yomi: 'にほんじんの しんにゅうしゃいんも おなじ しごとを しますか。', vi: 'Nhân viên Nhật mới vào có làm việc này không ạ?', a: { ja: 'はい、日本人も同じです。', yomi: 'はい、にほんじんも おなじです。', vi: 'Có, người Nhật cũng làm như vậy.' }, n: 'Đây là điểm Cục Xuất nhập cảnh cũng xem khi xét hồ sơ.' },
          { ja: 'そのあと、どんな仕事をしますか。', yomi: 'そのあと、どんな しごとを しますか。', vi: 'Sau đó em làm việc gì ạ?', a: { ja: '設計の仕事をします。', yomi: 'せっけいの しごとを します。', vi: 'Em sẽ làm thiết kế.' }, n: 'Bạn cần nghe được tên một công việc kỹ thuật cụ thể.' }
        ] },
      { k: 'person', h: 'Anh Lê Xuân Long đã đi như thế nào?', p: 'Anh bắt đầu ở một công ty gia công cơ khí. Hai năm sau, anh chuyển sang thiết kế máy xúc.', quote: 'Ở Nhật có một cái hay là bạn sẽ được hướng dẫn từ việc dễ đến khó.', who: 'Lê Xuân Long, kỹ sư cơ khí', after: 'Ba câu hỏi tiếng Nhật đã được lưu vào Sổ của bạn. Bạn tập đọc cho quen nhé.' }
    ],
    saved: [['asked', 'Ba câu hỏi công ty']],
    src: [['Cục Xuất nhập cảnh Nhật: ví dụ được duyệt và bị từ chối (Phụ lục 3)', 'https://www.moj.go.jp/isa/content/001413912.pdf'], ['Cục Xuất nhập cảnh Nhật: quy định về thời gian đào tạo (Phụ lục 1)', 'https://www.moj.go.jp/isa/content/001413640.pdf'], ['Trang visa Kỹ sư của Cục Xuất nhập cảnh Nhật', 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html']]
  },

  /* ===================== 4 ===================== */
  4: {
    t: 'Tin từ Nhật về visa Kỹ sư', sub: 'Vì sao có người làm tốt, có người gặp chuyện?', min: 7,
    steps: [
      { k: 'pair', h: 'Cùng một loại visa, hai công việc khác nhau', p: 'Đây là chuyện của hai người Việt trong phóng sự NHK.', a: { t: 'Người thứ nhất', d: 'Lập trình cho máy làm chi tiết của thiết bị y tế và tên lửa.' }, b: { t: 'Người thứ hai', d: 'Phải đi dọn vệ sinh ở nhà hàng, khách sạn.' }, after: 'Vì sao lại khác nhau như vậy? Màn tiếp theo có phóng sự để bạn xem.' },
      { k: 'video', h: 'Xem phóng sự của NHK', p: 'NHK không cho phát clip này trong trang khác, nên bạn xem trên YouTube. Bạn để ý xem người thứ hai gặp chuyện từ lúc nào.', ext: 'Xem từ 1:05 đến 4:01, khoảng 3 phút, rồi quay lại đây.', yt: 'coHMpWAbFNY', start: 65, end: 241, title: 'Phóng sự của NHK WORLD-JAPAN', from: 'NHK WORLD-JAPAN, 17/4/2025', subs: 1,
        gist: ['Có người làm đúng ngành kỹ thuật, công ty rất cần họ.', 'Có người đóng phí cao cho môi giới, rồi bị giao việc không đúng ngành.', 'Khi mất việc, người đó không biết hỏi ai.'] },
      { k: 'sort', key: 'sort', h: 'Chuyện này nên để ý lúc nào?', p: 'Kéo thẻ vào ô, hoặc bấm vào ô bạn chọn. Muốn đổi thì bấm vào thẻ đã xếp rồi bấm ô khác.', need: 'Bạn xếp hết 8 thẻ nhé.',
        zones: [['a', 'Trước khi ký'], ['b', 'Khi đi làm'], ['c', 'Khi có chuyện']],
        items: [
          { v: 1, t: 'Phí môi giới cao bất thường', z: 'a', why: 'Hỏi rõ mọi khoản phí trước khi ký.' },
          { v: 2, t: 'Công việc không giống ngành đã học', z: 'a', why: 'Hỏi công việc hằng ngày trước khi ký.' },
          { v: 3, t: 'Không biết công ty sẽ giao việc gì', z: 'a', why: 'Chưa biết việc thì chưa nên ký.' },
          { v: 4, t: 'Làm máy móc, đúng ngành đại học', z: 'b', why: 'Đây là điều tốt, bạn kiểm tra xem công việc thật có đúng như lúc phỏng vấn không.' },
          { v: 5, t: 'Nghe hiểu một ít nhưng không nói được', z: 'b', why: 'Ở chỗ làm, không nói được thì khó hỏi và khó báo khi có vấn đề. Học nói từ bây giờ thì tốt hơn.' },
          { v: 6, t: 'Ba tháng không được trả lương', z: 'c', why: 'Tháng đầu chậm lương là phải hỏi và nhờ giúp ngay, không chờ đến 3 tháng.' },
          { v: 7, t: 'Mất việc, không biết hỏi ai', z: 'c', why: 'Lưu sẵn số điện thoại của nơi có thể giúp bạn.' },
          { v: 8, t: 'Công ty thấy mình học được từ nhân viên nước ngoài', z: 'b', why: 'Đây là điều tốt. Bạn góp ý kiến thì công ty cũng có lợi.' }
        ], after: 'Gợi ý của Shin ở bên dưới. Bạn xếp khác cũng được, miễn là bạn có lý do.' },
      { k: 'change', key: 'change', from: 'sort', h: 'Nếu được đổi một điều, bạn đổi điều nào?', p: 'Bạn chọn điều mà theo bạn, nếu làm khác đi thì người thứ hai đã không gặp chuyện.', only: [1, 2, 3, 5, 6, 7], ph: 'Vì sao bạn chọn điều này?', need: 'Bạn chọn 1 điều và viết ngắn lý do nhé.' },
      { k: 'win', key: 'win', n: 15, ans: 13, h: 'Bao nhiêu công ty cần N3 trở lên?', p: 'Bộ Đất đai, Hạ tầng Nhật giới thiệu 15 công ty xây dựng muốn tuyển kỹ sư nước ngoài. Bạn đoán bao nhiêu công ty yêu cầu tiếng Nhật N3 trở lên? Bấm vào ô để tô màu.', need: 'Bạn đoán rồi bấm Xem đáp án nhé.',
        after: 'Đáp án: 13 trên 15 công ty. Bạn đang học tiếng Nhật cơ bản, nên N3 là mốc gần nhất cần đạt.' },
      { k: 'card3', key: 'card', max: 3, h: 'Trước khi ký, bạn sẽ kiểm tra gì?', p: 'Chọn 3 điều bạn hay quên nhất. Shin làm thành một tấm ảnh để bạn lưu vào điện thoại.', need: 'Bạn chọn đủ 3 điều nhé.', head: 'Trước khi ký, mình sẽ kiểm tra',
        opts: ['Tên và địa chỉ công ty ký hợp đồng với mình', 'Công việc mình làm mỗi ngày', 'Thời gian làm ở hiện trường', 'Lương trước và sau khi trừ các khoản', 'Tất cả khoản phí mình phải đóng', 'Số điện thoại để gọi khi có chuyện'],
        more: { t: 'Tin thêm: quy định tiếng Nhật từ 15/4/2026', d: 'Người làm việc chủ yếu bằng ngôn ngữ, như phiên dịch, phải chứng minh tiếng Nhật ở mức khoảng N2. Kỹ sư làm kỹ thuật là chính không nằm trong nhóm được nêu tên, nhưng Cục Xuất nhập cảnh vẫn có thể yêu cầu thêm giấy tờ.' },
        after: 'Có người đang làm rất tốt với visa này, cũng có người gặp chuyện. Biết hỏi trước và nói được tiếng Nhật sẽ giúp bạn tự bảo vệ mình.' }
    ],
    saved: [['change', 'Điều bạn sẽ làm khác đi'], ['card', 'Ba điều kiểm tra trước khi ký']],
    src: [['NHK WORLD-JAPAN, 17/4/2025', 'https://www.youtube.com/watch?v=coHMpWAbFNY'], ['Bộ Đất đai, Hạ tầng Nhật, 31/3/2026, trang 55', 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/content/002003879.pdf'], ['Kyodo, đăng trên Akita Sakigake, 3/4/2026', 'https://www.sakigake.jp/news/article/20260403CO0174/'], ['Cục Xuất nhập cảnh Nhật', 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html']]
  },

  /* ===================== 5 ===================== */
  5: {
    t: 'Một ngày làm việc của kỹ sư', sub: 'Thử một ngày năm đầu ở xưởng cơ khí', min: 7,
    steps: [
      { k: 'read', h: 'Ngày thứ 30 của bạn ở Nhật', p: 'Bạn là kỹ sư mới của một xưởng cơ khí. Bạn sẽ đi qua 6 mốc giờ, mỗi mốc chọn một cách làm.', lt: 'Mỗi lựa chọn làm thay đổi 3 chỉ số:', list: ['Tay nghề', 'Tiếng Nhật', 'Sức khỏe'], note: 'Không có lựa chọn sai. Đây là lịch mẫu, mỗi công ty một khác.' },
      { k: 'day', key: 'day', h: 'Một ngày ở xưởng', need: 'Bạn đi hết 6 mốc giờ nhé.', drag: 'Kéo kim đồng hồ đến', bars: [['t', 'Tay nghề'], ['n', 'Tiếng Nhật'], ['s', 'Sức khỏe']], start: { t: 2, n: 2, s: 7 }, from: 7,
        slots: [
          { h: 8, t: 'Họp đầu ngày. Bạn nghe hiểu được khoảng một nửa.', o: [
            { t: 'Ghi lại từ chưa biết', e: { n: 1 }, r: 'Tối tra lại 3 từ là đủ.' },
            { t: 'Hỏi lại ngay sau họp', e: { n: 1, t: 1, s: -1 }, r: 'Hơi ngại, nhưng đỡ làm sai việc.' },
            { t: 'Nhìn người bên cạnh rồi làm theo', e: { t: 1 }, r: 'Làm theo được, nhưng chỗ nào liên quan đến an toàn thì phải hỏi lại.' } ] },
          { h: 10, t: 'Bạn được giao một chi tiết dễ, giống hệt hôm qua.', o: [
            { t: 'Làm thật đều tay', e: { t: 1 }, r: 'Làm đều và ít lỗi thì sẽ sớm được giao việc khó hơn.' },
            { t: 'Đo và ghi lại từng cái', e: { t: 2, s: -1 }, r: 'Có số liệu, bạn sẽ thấy máy lệch lúc nào.' },
            { t: 'Hỏi chi tiết này nằm ở đâu trong máy', e: { t: 1, n: 1 }, r: 'Biết chi tiết dùng để làm gì thì bạn hiểu bản vẽ nhanh hơn.' } ] },
          { h: 12, t: 'Nghỉ trưa.', o: [
            { t: 'Ăn cùng bàn với đồng nghiệp', e: { n: 1, s: 1 }, r: 'Nói chuyện lúc ăn là cách luyện nói dễ nhất.' },
            { t: 'Chợp mắt 15 phút', e: { s: 2 }, r: 'Buổi chiều bạn sẽ tỉnh táo hơn.' },
            { t: 'Ôn 5 từ mới', e: { n: 1 }, r: 'Mỗi ngày 5 từ, một năm được hơn 1.800 từ.' } ] },
          { h: 15, t: 'Kích thước bạn đo được lệch so với bản vẽ.', o: [
            { t: 'Báo đàn anh ngay', e: { t: 1, n: 1 }, r: 'Báo sớm thì dễ sửa hơn.' },
            { t: 'Đo lại một lần rồi báo', e: { t: 2 }, r: 'Bạn chắc số liệu rồi mới báo, và vẫn báo sớm.' },
            { t: 'Dừng máy, tự tìm lý do', e: { t: 1, s: -2 }, r: 'Dừng máy là đúng. Nhưng bạn nên báo đàn anh, đừng tìm một mình quá lâu.' } ] },
          { h: 17, key: 1, t: 'Hết giờ làm. Bạn mới vào nên chưa có tăng ca.', o: [
            { t: 'Về nghỉ', e: { s: 2 }, r: 'Nghỉ đủ thì mai làm tốt hơn.' },
            { t: 'Ở lại phụ đồng nghiệp', e: { t: 2, n: 1, s: -2 }, r: 'Bạn học thêm được việc. Nhớ hỏi rõ công ty về giờ làm thêm.' },
            { t: 'Đi học tiếng Nhật', e: { n: 2, s: -1 }, r: 'Học đều thì tiến bộ rõ.' } ] },
          { h: 21, t: 'Bạn gọi về nhà.', o: [
            { t: 'Kể chuyện vui trong ngày', e: { s: 1 }, r: 'Gia đình yên tâm, bạn cũng thấy vui hơn.' },
            { t: 'Kể hôm nay mệt', e: { s: 1 }, r: 'Nói thật với người nhà cũng tốt.' },
            { t: 'Nhắn tin rồi ngủ sớm', e: { s: 2 }, r: 'Ngủ đủ là cách giữ sức tốt nhất.' } ] }
        ], after: 'Hết một ngày. Ba chỉ số cho thấy hôm nay bạn dành sức cho việc gì nhiều nhất.' },
      { k: 'video', h: 'Hết giờ làm, anh Thiệu làm gì?', p: 'Lúc 17 giờ bạn chọn: “{day17}”. Bạn xem anh Hoàng Văn Thiệu kể về những ngày đầu ở xưởng của anh. Đoạn này dài hơn 1 phút.', yt: 'pkCX1Z-8Oxs', start: 359, end: 434, title: 'Anh Hoàng Văn Thiệu kể chuyện đi làm ở Nhật', from: 'Anh Hoàng Văn Thiệu, từng làm ở Toyama và Hiroshima, nay là Phó Giám đốc KATO MP Việt Nam',
        gist: ['Hết giờ, anh ở lại phụ các bác lớn tuổi bê đồ, gá đồ lên máy.', 'Nhờ vậy anh học được việc và học được cách nói ngắn của người trong xưởng.', 'Anh được giao bản vẽ từ dễ đến khó.'] },
      { k: 'keep', key: 'keep', h: 'Bạn có muốn đổi lựa chọn lúc 17 giờ không?', p: 'Bạn giữ hay đổi đều được. Mỗi người có sức khỏe và mục tiêu khác nhau.', need: 'Bạn chọn một cách nhé.', slot: 17,
        word: { ja: '段取り', yomi: 'だんどり', vi: 'chuẩn bị trước khi làm', note: 'Ví dụ: chuẩn bị dao, đồ gá và bản vẽ trước khi chạy máy.' } },
      { k: 'field', key: 'field', h: 'Ngành của bạn sẽ làm gì trong 6 năm đầu?', p: 'Chọn ngành, rồi kéo thanh để xem từng năm.', need: 'Bạn chọn một ngành và kéo thanh đến năm 6 nhé.', src: 'Theo Tikme. Lương là số ước tính, 1 man là 10.000 yên.',
        f: [
          { v: 'xd', t: 'Xây dựng, kiến trúc, điện nặng', a: 'Đọc bản vẽ, lập tiến độ, học an toàn ở công trường', b: 'Phụ trách công trình nhỏ', la: '20–30 man/tháng', lb: '4,5–5,5 triệu yên/năm' },
          { v: 'cd', t: 'Cầu đường, hạ tầng', a: 'Đo đạc, làm hồ sơ chất lượng, theo dõi tiến độ', b: 'Phụ trách một hạng mục hoặc gói thầu nhỏ' },
          { v: 'ck', t: 'Cơ khí', a: 'Đọc bản vẽ, hỗ trợ làm bản vẽ gia công, kiểm tra chất lượng', b: 'Thiết kế bằng CAD/CAM' },
          { v: 'dt', t: 'Điện, điện tử, điện nhẹ', a: 'Đọc sơ đồ mạch, kiểm tra và phân tích linh kiện', b: 'Thiết kế mạch cơ bản' },
          { v: 'nh', t: 'Kỹ thuật nhiệt', a: 'Tính tải, chọn máy, theo dõi lắp đặt, chạy thử', b: 'Tự phụ trách phần điều hòa, lạnh của một công trình' },
          { v: 'mt', t: 'Môi trường', a: 'Vận hành trạm xử lý, lấy mẫu, ghi nhật ký', b: 'Làm kỹ sư chính, thi chứng chỉ quản lý ô nhiễm' },
          { v: 'rd', t: 'Nghiên cứu, phát triển', a: 'Chạy thử nghiệm, dùng thiết bị phân tích', b: 'Có đề tài riêng' },
          { v: 'it', t: 'IT', a: 'Phát triển và bảo trì hệ thống', b: 'Phân tích yêu cầu công việc, đề xuất giải pháp' }
        ], la: '20–25 man/tháng', lb: '4,3–5,3 triệu yên/năm' },
      { k: 'two', key: 'feel', h: 'Bạn nghĩ gì về công việc này?', p: 'Bạn viết ngắn thôi. Buổi học trên lớp, thầy cô sẽ hỏi thêm về hai điều này.', need: 'Bạn điền cả hai ô nhé.',
        f: [{ k: 'like', l: 'Điều mình thích', ph: 'Ví dụ: được làm từ việc dễ đến việc khó' }, { k: 'worry', l: 'Điều mình lo', ph: 'Ví dụ: nghe không kịp khi họp sáng' }] }
    ],
    saved: [['day', 'Ngày làm việc của bạn'], ['field', 'Ngành bạn đã xem'], ['feel', 'Điều thích và điều lo']],
    src: [['Clip anh Hoàng Văn Thiệu', 'https://www.youtube.com/watch?v=pkCX1Z-8Oxs'], ['Tikme: visa Kỹ sư', 'https://tikme.com/visa/ky-su'], ['Tikme: chuyện anh Hoàng Văn Thiệu', 'https://tikme.com/cau-chuyen-thanh-cong/hoang-van-thieu']]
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
