/* =========================================================
   CDKS · NỘI DUNG PHẦN 5 (content-p5.js), ga 18 và 19: kế hoạch 5 năm bản cuối, trang kế hoạch và bài nói 90 giây.
   Hai ga này dùng lại bài học viên đã viết ở các ga trước. Chỗ {…} là phần máy điền vào, xem kinds-p5.js.
   ========================================================= */
var CDKS_SRC5 = {
  goal: ['Đại học Dominican (Mỹ): nghiên cứu về viết mục tiêu của Gail Matthews', 'https://www.dominican.edu/sites/default/files/2020-02/gailmatthews-harvard-goals-researchsummary.pdf'],
  jica: ['JICA Chubu: kỹ sư Mostafa Elmankabady ở công ty Kani Construction', 'https://www.jica.go.jp/chubu/story/story_162_220224.html'],
  chuo: ['JETRO: công ty Chuo Denki Keiki Seisakusho, 10/6/2025', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/849437dc8c6e9675.html'],
  cog: ['JETRO: công ty Cograph, 18/9/2024', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/bb75e45877725f96.html'],
  iij: ['JETRO: kỹ sư Munkhbat Ariunbold ở công ty Iijima Construction, 1/3/2025', 'https://www.jetro.go.jp/en/hrportal/voice_of_senpai/iijima.html'],
  kan: ['JETRO: công ty Kaneda Corporation', 'https://www.jetro.go.jp/ext_images/hrportal/region/chugoku/pdf/02.pdf']
};

/* ===================== 18 · Khó ===================== */
CDKS_ACTS[18] = {
  t: 'Kế hoạch 5 năm, bản cuối', sub: 'Kiểm tra bản đầu, sửa lại, rồi xem mình đã đổi những gì', min: 12, lv: 'Khó',
  steps: [
    { k: 'audit', key: 'aud18', h: 'Kế hoạch cũ có còn hợp không?', p: 'Bạn lập kế hoạch này từ ga 8. Từ đó đến giờ, bạn đã biết thêm nhiều điều. Bạn hãy so từng điều với kế hoạch cũ nhé.', need: 'Bạn xem hết từng điều nhé.',
      o: [['keep', 'Vẫn hợp'], ['move', 'Cần dời sang năm khác'], ['add', 'Cần thêm hoặc bỏ mốc']],
      q: {
        jp: { t: 'Tiếng Nhật', pic: 'jp', q: 'Với số giờ học này, bạn đặt mốc vào năm đó có còn hợp lý không?' },
        dir: { t: 'Hướng đi', pic: 'plan', q: 'Trong kế hoạch đã có mốc nào giúp bạn đi theo hướng này chưa?' },
        bad: { t: 'Chuyện không may', pic: 'shield', q: 'Trong kế hoạch đã có mốc nào giúp bạn lo được chuyện này chưa?' },
        week: { t: 'Thời gian mỗi tuần', pic: 'calendar', q: 'Vào năm có nhiều mốc nhất, với số giờ này thì bạn có làm kịp không?' },
        hard: { t: 'Khó khăn năm đầu', pic: 'pulse', q: 'Năm 1 có đang bị xếp quá nhiều việc không?' }
      } },
    { k: 'plan6', key: 'fin18', min: 6, h: 'Sửa kế hoạch của bạn', p: 'Đây là bản chép lại từ kế hoạch ở ga 8. Bản cũ vẫn còn nguyên để lát nữa bạn so.', need: 'Bạn sửa xong việc nào thì bấm vào việc đó, rồi xem 3 dòng kiểm tra ở cuối nhé.', tabs: [['ng', 'Nghề'], ['jp', 'Bằng cấp'], ['gt', 'Giấy tờ'], ['ts', 'Cuộc sống'], ['own', 'Tự viết']] },
    { k: 'wipe', key: 'wip18', h: 'So bản đầu với bản cuối', p: 'Bạn kéo thanh ở giữa để so hai bản.', need: 'Bạn kéo thanh để so, chọn 1 thay đổi rồi viết lý do nhé.', ph: 'Ví dụ: Ở ga 14, mình thấy mỗi tuần chỉ học được 6 giờ, nên mình dời N2 sang năm 4.',
      reads: [{ t: 'Hai người làm công việc khác hẳn dự định ban đầu', i: 'haire', ia: 'Hai người, một ở công trường và một ở văn phòng, đều đi theo con đường khác với dự định', m: 2, p: [
        'Mostafa Elmankabady là kỹ sư xây dựng người Ai Cập, sang Nhật học thạc sĩ từ năm 2018 đến 2020 theo chương trình của JICA. Elmankabady kể rằng lúc đó mình không thật sự muốn tìm việc ở Nhật, chỉ muốn hiểu cách người Nhật làm việc để sau này hợp tác với công ty Nhật.',
        'Sau đó, Elmankabady đi thực tập ở công ty Kani Construction. Thực tập xong thì công ty mời ở lại, và Elmankabady trở thành kỹ sư ở đó. Lúc trả lời phỏng vấn, Elmankabady nói tiếng Nhật của mình khoảng N5, và đang tập viết giấy tờ từng chút một.',
        'Tian Bin (田彬) là người Trung Quốc, vào công ty Chuo Denki Keiki Seisakusho ở Osaka năm 2009 để phát triển thị trường Trung Quốc. Đến năm 2025, khoảng 90% công việc của Tian không còn liên quan đến nước ngoài nữa. Hiện nay, Tian là trưởng phòng kế hoạch, lo hồ sơ xin trợ cấp và kế hoạch ứng phó thiên tai.',
        'Cả hai đều đổi kế hoạch, hoặc vì hiểu công việc hơn, hoặc vì công ty hiểu họ hơn.'],
        q: 'Nếu biết thêm điều gì thì bạn sẽ đổi kế hoạch một lần nữa?', s: CDKS_SRC5.jica }] },
    { k: 'level2', key: 'clear18', h: 'Bây giờ bạn thấy rõ hướng đi của mình đến đâu?', p: 'Ở ga 1, bạn đã trả lời câu này rồi. Bây giờ bạn chọn lại theo đúng cảm nhận hôm nay, đừng cố chọn cao hơn nhé.', need: 'Bạn chọn một mức nhé.',
      up: 'So với ga 1, bạn đã rõ hơn {n} mức. Những gì giúp bạn rõ hơn đều có trong Sổ của bạn.', eq: 'Bạn chọn đúng mức như ở ga 1. Có thể lúc đó bạn chưa thấy hết chỗ khó. Còn bây giờ thì bạn đã có một bản kế hoạch trong tay để sửa dần.', dn: 'Bạn chọn thấp hơn ở ga 1. Nhiều người cũng vậy. Khi biết nhiều hơn, mình mới thấy còn những chỗ chưa chắc.',
      sub: { k: 'vow', key: 'vow18', h: 'Lời hứa của bạn ở ga 1', p: 'Bạn đã ký tên dưới câu này. Và bây giờ, kế hoạch 5 năm của bạn đã viết xong rồi.', need: 'Bạn đóng dấu, rồi điền đủ cả 3 phần nhé.', txt: 'Mình sẽ học hết khóa này và viết xong kế hoạch 5 năm.', st: 'Đã làm',
      h2: 'Theo tiếp kế hoạch sau khóa học', p2: 'Trong một nghiên cứu ở Mỹ, 149 người được chia thành 5 nhóm. Sau 4 tuần, nhóm đạt kết quả cao nhất là nhóm vừa viết mục tiêu ra giấy, vừa báo tiến độ mỗi tuần cho một người bạn.', s: 'goal',
      l1: 'Mỗi tuần, mình sẽ báo tiến độ cho', ph1: 'Tên một người bạn tin tưởng', l2: 'Vào', l3: 'Mình sẽ mở lại toàn bộ kế hoạch này khi',
      re: ['Có kết quả phỏng vấn', 'Còn 1 tháng nữa là bay', 'Đủ 1 năm ở Nhật'], after: 'Đây là bản cuối của khóa học, nhưng chưa phải là bản cuối của đời bạn. Sau này có thông tin mới thì bạn cứ sửa tiếp nhé.' } }
  ],
  saved: [['fin18', 'Kế hoạch 5 năm, bản cuối'], ['wip18', 'Thay đổi quan trọng nhất'], ['clear18', 'Mức độ rõ ràng, so với ga 1'], ['vow18', 'Cách mình theo tiếp kế hoạch']],
  src: [CDKS_SRC5.jica, CDKS_SRC5.chuo, CDKS_SRC5.goal]
};

/* ===================== 19 · Khó ===================== */
CDKS_ACTS[19] = {
  t: 'Kế hoạch 1 trang', sub: 'Làm một trang kế hoạch, rồi tập trình bày trong 90 giây', min: 14, lv: 'Khó',
  steps: [
    { k: 'split90', key: 'sp19', h: 'Chia 90 giây', p: 'Bài nói có 5 phần. Bạn kéo các vạch để chia thời gian cho từng phần, cho đến khi cả ba người nghe đều hài lòng.', need: 'Bạn chia lại cho đến khi cả 3 người đều gật đầu nhé.', st: [30, 8, 42, 6, 4],
      ps: [['me', 'Mình là ai', '#2C5BC4'], ['why', 'Vì sao mình chọn hướng này', '#7A55D3'], ['ms', 'Các mốc chính', '#C46A12'], ['now', 'Việc đang làm', '#137A45'], ['help', 'Điều mình cần giúp', '#B03A6A']],
      who: [
        { n: 'Cô giáo', pic: 'board', ok: 'Cô hiểu em đang làm gì và cần gì rồi. Cô giúp được em.', r: [['help', '<', 8, 'Đoạn em nhờ giúp nhanh quá. Cô chưa kịp hiểu là em cần giúp việc gì.'], ['now', '<', 12, 'Dạo này em đang làm gì cho kế hoạch? Đoạn đó cô nghe chưa rõ.']] },
        { n: 'Bạn cùng lớp', pic: 'team', ok: 'Mình nhớ được các mốc của bạn, và hiểu vì sao bạn chọn hướng này.', r: [['ms', '<', 24, 'Mốc nào bạn cũng chỉ nói lướt qua, nên mình không nhớ được năm nào bạn làm gì.'], ['ms', '>', 40, 'Bạn nói về các mốc dài quá. Nghe đến cuối thì mình quên mất đoạn đầu rồi.'], ['why', '<', 12, 'Sao bạn lại chọn hướng đó? Mình nghe mà chưa thấy lý do.']] },
        { n: 'Giám đốc người Nhật', pic: 'office', ok: 'Tôi biết em muốn làm gì, và tôi thấy em đã bắt đầu làm rồi.', r: [['me', '>', 15, 'Phần giới thiệu dài quá. Hồ sơ của em thì tôi có rồi.'], ['me', '<', 6, 'Em học ngành gì nhỉ? Tôi chưa nghe kịp.'], ['now', '<', 14, 'Kế hoạch thì hay đấy. Nhưng hiện giờ em đang làm gì để thực hiện nó?']] }
      ], cap: 'Ba người nghe này do khóa học đặt ra. Nếu nói chậm và rõ thì trong 10 giây, bạn nói được khoảng 20 tiếng (chữ). Đây chỉ là con số ước tính.', after: 'Đây không phải là cách chia duy nhất. Nhưng nếu giới thiệu ngắn lại, bạn sẽ có thêm thời gian để nói về việc mình đang làm.' },
    { k: 'page', key: 'pg19', h: 'Trang kế hoạch của bạn', p: 'Khóa học đã điền sẵn những gì bạn viết ở các ga trước. Bạn sửa lại cho ngắn gọn và rõ ràng nhé.', need: 'Bạn chọn 3 hoặc 4 mốc, viết đủ các ô và chọn một câu tiếng Nhật nhé.', max: 4, low: 3,
      l: { why: ['Vì sao mình chọn hướng này', 'Ví dụ: Mình thích đi tìm nguyên nhân gây lỗi, và ngành này đang thiếu người.'], now: ['Việc mình đang làm hiện giờ', 'Ví dụ: Mỗi tuần mình làm 1 đề N3 và học 40 từ chuyên ngành.'], help: ['Điều mình cần thầy cô hoặc bạn bè giúp', 'Ví dụ: Mình cần một người nghe mình tập phỏng vấn vào mỗi thứ Sáu.'] },
      ja: {
        cg: [['技術の プロに なりたいです。', 'ぎじゅつの プロに なりたいです。', 'Em muốn thật giỏi về kỹ thuật.'], ['一つの 技術を 深く 勉強したいです。', 'ひとつの ぎじゅつを ふかく べんきょうしたいです。', 'Em muốn học thật sâu một kỹ thuật.']],
        ql: [['チームの リーダーに なりたいです。', 'チームの リーダーに なりたいです。', 'Em muốn làm trưởng nhóm.'], ['新しい 人に 仕事を 教えたいです。', 'あたらしい ひとに しごとを おしえたいです。', 'Em muốn hướng dẫn cho người mới.']],
        dc: [['いろいろな 技術を 勉強したいです。', 'いろいろな ぎじゅつを べんきょうしたいです。', 'Em muốn học nhiều kỹ thuật khác nhau.'], ['もっと 難しい 仕事が したいです。', 'もっと むずかしい しごとが したいです。', 'Em muốn được thử những việc khó hơn.']],
        ve: [['国に ある 日本の 会社で 働きたいです。', 'くにに ある にほんの かいしゃで はたらきたいです。', 'Em muốn làm cho công ty Nhật ở nước em.'], ['国で 日本の 技術を 使いたいです。', 'くにで にほんの ぎじゅつを つかいたいです。', 'Em muốn mang kỹ thuật của Nhật về dùng ở nước em.']],
        mo: [['自分の 会社を 作りたいです。', 'じぶんの かいしゃを つくりたいです。', 'Em muốn mở công ty của mình.'], ['新しい ものを 作りたいです。', 'あたらしい ものを つくりたいです。', 'Em muốn làm ra sản phẩm mới.']]
      }, five: ['5年後、', 'ごねんご、', '5 năm sau, '], after: 'Bạn gửi ảnh này cho thầy cô trước buổi trình bày nhé. Bạn cũng có thể in ra và dán ở bàn học.',
      reads: [{ t: 'Họ nói thẳng với công ty điều mình muốn', i: 'noithang', ia: 'Một nhân viên đang nói với cấp trên về kế hoạch 5 năm của mình', m: 1, p: [
        'Munkhbat Ariunbold là người Mông Cổ, học đại học và cao học ở Nagano. Năm nhất cao học, Ariunbold thực tập 1 tháng ở công ty xây dựng Iijima Construction, sau đó vào làm luôn ở đây. Hiện nay, Ariunbold quản lý công trình, từ nhà thầu phụ, chi phí đến tiến độ.',
        'Ariunbold thích công ty nhỏ, vì ở đây được nói chuyện trực tiếp với Giám đốc. Kế hoạch của Ariunbold rất ngắn gọn: ở lại Nhật ít nhất 5 năm nữa, và hiểu sâu hơn về ngành xây dựng của Nhật.',
        'Ở công ty IT Cograph tại Tokyo, mỗi tháng nhân viên được nói chuyện riêng với trưởng nhóm 1 đến 2 lần về việc mình muốn làm sau này. Có một nhân viên người Mexico nói rằng mình muốn thử làm trưởng nhóm. Khoảng nửa năm sau khi vào công ty, người này đã được làm trưởng nhóm.'],
        q: 'Trong trang kế hoạch của bạn, câu nào có thể nói với cấp trên ngay từ năm đầu?', s: CDKS_SRC5.iij }] },
    { k: 'talk90', key: 'tk19', h: 'Tập nói có bấm giờ', p: 'Bạn đứng lên và nói thành tiếng nhé. Nói xong một phần thì bấm để sang phần tiếp theo.', need: 'Bạn nói hết cả 5 phần, ít nhất 1 lần nhé.', low: 45,
      cue: { me: 'Tên, ngành học, và những việc bạn từng làm', help: 'Nói rõ bạn cần giúp việc gì, và nhờ ai' }, good: 'Bạn nói gần đúng giờ rồi. Lần sau, bạn thử nói mà không nhìn chữ xem sao.', long: 'Bạn nói quá 90 giây rồi. Phần bị dài nhất so với dự kiến là: {p}. Bạn thử cắt bớt ở phần đó nhé.', short: 'Bạn nói xong hơi sớm. Bạn có thể thêm một ví dụ ở phần: {p}.' },
    { k: 'askback', key: 'qa19', h: 'Người nghe hỏi lại', p: 'Có bốn câu hỏi, lấy từ chính kế hoạch của bạn. Bạn lật thẻ, trả lời thành tiếng trong 20 giây, rồi tự chấm.', need: 'Bạn lật đủ cả 4 thẻ, rồi viết câu trả lời cho câu mà mình còn lúng túng nhé.',
      l: 'Câu trả lời của bạn', tip: 'Bạn trả lời thẳng vào câu hỏi trước, rồi nói lý do, sau đó cho một ví dụ.', ph: 'Ví dụ: Em sẽ thi lại vào kỳ sau. Trong thời gian đó, em làm việc ở xưởng và chưa gặp khách hàng. Năm ngoái em cũng trượt N4 một lần rồi mới đậu.', after: 'Hôm trình bày trên lớp, nếu gặp câu chưa trả lời được, bạn cứ nói: “Em chưa nghĩ đến điều này, em sẽ tìm hiểu thêm ạ.” Nói như vậy tốt hơn là trả lời cho có.',
      voice: { ja: '本人の希望と会社の要求をすり合わせながら、本人がやりがいを持って働くことのできる仕事と職場環境を提供したいと思います。', vi: 'Chúng tôi muốn vừa lắng nghe nguyện vọng của nhân viên, vừa so với điều mà công ty đang cần, để mỗi người được giao công việc và được làm trong môi trường mà họ thấy đáng làm.', who: 'Công ty sản xuất Kaneda Corporation ở Okayama, có 38 người, trong đó 15 người là người nước ngoài', d: 'JETRO', u: 'https://www.jetro.go.jp/ext_images/hrportal/region/chugoku/pdf/02.pdf' } }
  ],
  saved: [['pg19', 'Trang kế hoạch'], ['tk19', 'Tập nói 90 giây'], ['qa19', 'Câu hỏi khó nhất và câu trả lời']],
  src: [CDKS_SRC5.iij, CDKS_SRC5.cog, CDKS_SRC5.kan]
};

(function () {
  var G = CDKS_GA;
  G.arr[18] = 'Aomori có hầm Seikan chạy dưới đáy biển. Ở ga này, bạn sẽ sửa kế hoạch 5 năm lần cuối.';
  G.arr[19] = 'Đây là ga cuối, nằm ở Hokkaido. Gần Sapporo có nhà máy chip 2 nm. Ở ga này, bạn sẽ làm trang kế hoạch và tập trình bày.';
  G.parts[18] = [['Kiểm tra lại kế hoạch cũ', 'So với những điều bạn đã biết thêm từ sau ga 8', 1, 1, 3], ['Sửa rồi so hai bản', 'Sửa trên bản chép lại, rồi kéo để xem mình đã đổi chỗ nào', 2, 3, 5], ['Lời hứa ở ga 1', 'Xem lại mức độ rõ ràng và chữ ký của bạn', 4, 4, 4]];
  G.parts[19] = [['Chia 90 giây', 'Bài nói năm phần cho ba người nghe', 1, 1, 3], ['Trang kế hoạch', 'Làm xong thì lưu lại thành ảnh', 2, 2, 5], ['Tập trình bày', 'Nói có bấm giờ, rồi trả lời câu hỏi', 3, 4, 6]];
  G.keep[18] = { k: ['Có thông tin mới thì sửa kế hoạch là chuyện bình thường.', 'Khi dời một mốc, bạn hãy xem các mốc sau có phải dời theo không.', 'Mỗi tuần có một người để báo tiến độ thì bạn sẽ dễ theo kế hoạch hơn.'], do: 'Nhắn tin cho người bạn mà mình đã chọn, kể xem tuần này mình làm gì.', eng: 'Nước biển lúc nào cũng thấm vào hầm Seikan. Các kỹ sư biết trước điều đó nên đã làm sẵn ba trạm bơm. Kế hoạch của bạn rồi cũng sẽ có chỗ bị trễ, và bạn đã chuẩn bị sẵn cách sửa.' };
  G.keep[19] = { k: ['Người nghe chỉ nhớ được vài điều. Vì vậy, bạn nên chọn trước điều mà mình muốn họ nhớ.', 'Khi thấy bạn đang bắt tay vào làm, người khác sẽ tin vào kế hoạch của bạn hơn.', 'Bạn nói rõ mình cần giúp gì thì người khác mới giúp được.'], do: 'Gửi trang kế hoạch cho thầy cô, rồi tập nói thêm 2 lần nữa trước buổi trình bày.', eng: 'Hãng Rapidus đặt hạn sản xuất chip 2 nm vào năm 2027, và báo Nhật nói rằng có thể bị chậm. Nhờ có hạn rõ ràng nên ai cũng biết đang chậm bao nhiêu. Kế hoạch của bạn cũng cần có hạn rõ ràng như vậy.' };
})();
