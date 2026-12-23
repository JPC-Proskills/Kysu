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
  t: 'Kế hoạch 5 năm, bản cuối', sub: 'Kiểm tra bản đầu, sửa, rồi xem bạn đã đổi gì', min: 12, lv: 'Khó',
  steps: [
    { k: 'audit', key: 'aud18', h: 'Kế hoạch cũ có còn đúng không?', p: 'Bạn viết kế hoạch ở ga 8. Sau đó bạn biết thêm nhiều điều. Bạn so từng điều với kế hoạch.', need: 'Bạn xem hết từng điều nhé.',
      o: [['keep', 'Vẫn đúng'], ['move', 'Cần dời năm'], ['add', 'Cần thêm hoặc bỏ mốc']],
      q: {
        jp: { t: 'Tiếng Nhật', pic: 'jp', q: 'Với số giờ học này, năm đặt mốc còn hợp lý không?' },
        dir: { t: 'Hướng đi', pic: 'plan', q: 'Kế hoạch đã có mốc nào dẫn đến hướng này chưa?' },
        bad: { t: 'Chuyện không may', pic: 'shield', q: 'Kế hoạch đã có mốc nào giúp bạn chịu được chuyện này chưa?' },
        week: { t: 'Thời gian mỗi tuần', pic: 'calendar', q: 'Năm nhiều mốc nhất có làm kịp với số giờ này không?' },
        hard: { t: 'Khó khăn năm đầu', pic: 'pulse', q: 'Năm 1 có đang xếp quá nhiều việc không?' }
      } },
    { k: 'plan6', key: 'fin18', min: 6, h: 'Sửa kế hoạch của bạn', p: 'Đây là bản sao của kế hoạch ở ga 8. Bản cũ vẫn được giữ nguyên để so.', need: 'Bạn bấm vào các việc đã sửa, và xem 3 dòng kiểm tra ở cuối nhé.', tabs: [['ng', 'Nghề'], ['jp', 'Bằng cấp'], ['gt', 'Giấy tờ'], ['ts', 'Cuộc sống'], ['own', 'Tự viết']] },
    { k: 'wipe', key: 'wip18', h: 'Bản đầu và bản cuối', p: 'Kéo thanh ở giữa để so hai bản.', need: 'Bạn kéo thanh, chọn 1 thay đổi và viết lý do nhé.', ph: 'Ví dụ: Ở ga 14 mình thấy mỗi tuần chỉ có 6 giờ học, nên dời N2 sang năm 4.',
      reads: [{ t: 'Hai người có công việc khác hẳn dự định lúc đầu', i: 'haire', ia: 'Hai người ở công trường và ở văn phòng, đường đi của cả hai đều rẽ khác dự định', m: 2, p: [
        'Mostafa Elmankabady là kỹ sư xây dựng người Ai Cập, sang Nhật học thạc sĩ từ 2018 đến 2020 bằng chương trình của JICA. Elmankabady kể rằng lúc đó mình không thật sự tìm việc ở Nhật. Mình chỉ muốn hiểu cách người Nhật làm việc, để sau này hợp tác với công ty Nhật.',
        'Rồi Elmankabady thực tập ở công ty Kani Construction. Thực tập xong, công ty mời ở lại, và Elmankabady thành kỹ sư ở đó. Lúc trả lời phỏng vấn, Elmankabady nói tiếng Nhật của mình khoảng N5 và đang tập viết giấy tờ từng chút một.',
        'Tian Bin (田彬), người Trung Quốc, vào công ty Chuo Denki Keiki Seisakusho ở Osaka năm 2009 để phát triển thị trường Trung Quốc. Đến năm 2025, khoảng 90% công việc của Tian không còn liên quan đến nước ngoài. Tian là trưởng phòng kế hoạch, lo hồ sơ xin trợ cấp và kế hoạch ứng phó thiên tai.',
        'Kế hoạch của hai người đều đổi khi họ biết thêm về công việc, hoặc công ty biết thêm về họ.'],
        q: 'Thông tin nào, nếu có, sẽ làm bạn đổi kế hoạch lần nữa?', s: CDKS_SRC5.jica }] },
    { k: 'level2', key: 'clear18', h: 'Bây giờ bạn rõ đến mức nào?', p: 'Ở ga 1 bạn đã trả lời câu này. Bạn chọn lại theo hôm nay, đừng cố chọn cao hơn.', need: 'Bạn chọn một mức nhé.',
      up: 'Bạn rõ hơn {n} mức so với ga 1. Phần rõ thêm đang nằm trong Sổ của bạn.', eq: 'Bạn chọn cùng mức với ga 1. Có thể lúc đó bạn chưa thấy hết chỗ khó. Bây giờ bạn đã có một bản kế hoạch để sửa.', dn: 'Bạn chọn thấp hơn ga 1. Chuyện này hay gặp: biết nhiều hơn thì mới thấy chỗ mình chưa chắc.',
      sub: { k: 'vow', key: 'vow18', h: 'Lời hứa của bạn ở ga 1', p: 'Bạn đã ký tên dưới câu này. Kế hoạch 5 năm giờ đã viết xong.', need: 'Bạn đóng dấu, rồi điền đủ 3 phần nhé.', txt: 'Mình sẽ học hết khóa này và viết xong kế hoạch 5 năm.', st: 'Đã làm',
      h2: 'Giữ kế hoạch sau khóa học', p2: 'Trong một nghiên cứu với 149 người ở Mỹ, có 5 nhóm. Sau 4 tuần, nhóm viết mục tiêu và mỗi tuần báo tiến độ cho một người bạn đạt kết quả cao nhất.', s: 'goal',
      l1: 'Mỗi tuần mình báo tiến độ cho', ph1: 'Tên một người', l2: 'Vào', l3: 'Mình mở lại cả kế hoạch này khi',
      re: ['Có kết quả phỏng vấn', 'Còn 1 tháng nữa là bay', 'Đủ 1 năm ở Nhật'], after: 'Kế hoạch này là bản cuối của khóa, không phải bản cuối của bạn. Có thông tin mới thì bạn sửa tiếp.' } }
  ],
  saved: [['fin18', 'Kế hoạch 5 năm, bản cuối'], ['wip18', 'Thay đổi quan trọng nhất'], ['clear18', 'Mức độ rõ, so với ga 1'], ['vow18', 'Cách giữ kế hoạch']],
  src: [CDKS_SRC5.jica, CDKS_SRC5.chuo, CDKS_SRC5.goal]
};

/* ===================== 19 · Khó ===================== */
CDKS_ACTS[19] = {
  t: 'Kế hoạch 1 trang', sub: 'Làm một trang kế hoạch, rồi tập trình bày trong 90 giây', min: 14, lv: 'Khó',
  steps: [
    { k: 'split90', key: 'sp19', h: 'Chia 90 giây', p: 'Bài nói có 5 phần. Kéo các vạch để chia giờ, đến khi cả ba người nghe đều hài lòng.', need: 'Bạn chia đến khi cả 3 người đều gật đầu nhé.', st: [30, 8, 42, 6, 4],
      ps: [['me', 'Mình là ai', '#2C5BC4'], ['why', 'Vì sao chọn hướng này', '#7A55D3'], ['ms', 'Các mốc chính', '#C46A12'], ['now', 'Việc đang làm', '#137A45'], ['help', 'Điều cần giúp', '#B03A6A']],
      who: [
        { n: 'Cô giáo', pic: 'board', ok: 'Cô biết em đang làm gì và cần gì. Cô giúp được.', r: [['help', '<', 8, 'Em nói cần giúp nhanh quá. Cô chưa kịp hiểu là giúp việc gì.'], ['now', '<', 12, 'Tuần này em đang làm gì? Cô chưa nghe rõ.']] },
        { n: 'Bạn cùng lớp', pic: 'team', ok: 'Mình nhớ được các mốc của bạn, và hiểu vì sao bạn chọn.', r: [['ms', '<', 24, 'Mốc nào cũng lướt qua. Mình không nhớ được năm nào làm gì.'], ['ms', '>', 40, 'Nhiều mốc quá. Nghe đến cuối thì mình quên mất đoạn đầu.'], ['why', '<', 12, 'Sao bạn chọn hướng đó? Mình chưa thấy lý do.']] },
        { n: 'Giám đốc người Nhật', pic: 'office', ok: 'Tôi biết em muốn làm gì, và em đã bắt đầu rồi.', r: [['me', '>', 15, 'Giới thiệu dài quá. Tôi có hồ sơ của em rồi.'], ['me', '<', 6, 'Em học ngành gì? Tôi chưa nghe kịp.'], ['now', '<', 14, 'Kế hoạch thì hay. Nhưng bây giờ em đang làm gì cho nó?']] }
      ], cap: 'Ba người nghe do khóa học đặt ra. Nói chậm và rõ thì 10 giây được khoảng 20 tiếng. Đây là ước tính.', after: 'Cách chia này không phải duy nhất. Phần giới thiệu ngắn lại, thì có giờ cho việc bạn đang làm.' },
    { k: 'page', key: 'pg19', h: 'Trang kế hoạch của bạn', p: 'Máy đã điền những gì bạn viết ở các ga trước. Bạn sửa cho ngắn và rõ.', need: 'Bạn chọn 3 hoặc 4 mốc, viết đủ các ô và chọn câu tiếng Nhật nhé.', max: 4, low: 3,
      l: { why: ['Vì sao mình chọn hướng này', 'Ví dụ: Mình thích tìm nguyên nhân lỗi, và ngành này đang thiếu người.'], now: ['Việc mình đang làm bây giờ', 'Ví dụ: Mỗi tuần làm 1 đề N3 và học 40 từ chuyên ngành.'], help: ['Điều mình cần thầy cô hoặc bạn giúp', 'Ví dụ: Cần người nghe mình tập phỏng vấn mỗi thứ Sáu.'] },
      ja: {
        cg: [['技術の プロに なりたいです。', 'ぎじゅつの プロに なりたいです。', 'Em muốn giỏi hẳn về kỹ thuật.'], ['一つの 技術を 深く 勉強したいです。', 'ひとつの ぎじゅつを ふかく べんきょうしたいです。', 'Em muốn học thật sâu một kỹ thuật.']],
        ql: [['チームの リーダーに なりたいです。', 'チームの リーダーに なりたいです。', 'Em muốn làm trưởng nhóm.'], ['新しい 人に 仕事を 教えたいです。', 'あたらしい ひとに しごとを おしえたいです。', 'Em muốn chỉ việc cho người mới.']],
        dc: [['いろいろな 技術を 勉強したいです。', 'いろいろな ぎじゅつを べんきょうしたいです。', 'Em muốn học nhiều kỹ thuật khác nhau.'], ['もっと 難しい 仕事が したいです。', 'もっと むずかしい しごとが したいです。', 'Em muốn làm việc khó hơn.']],
        ve: [['国に ある 日本の 会社で 働きたいです。', 'くにに ある にほんの かいしゃで はたらきたいです。', 'Em muốn làm cho công ty Nhật ở nước em.'], ['国で 日本の 技術を 使いたいです。', 'くにで にほんの ぎじゅつを つかいたいです。', 'Em muốn dùng kỹ thuật Nhật ở nước em.']],
        mo: [['自分の 会社を 作りたいです。', 'じぶんの かいしゃを つくりたいです。', 'Em muốn lập công ty của mình.'], ['新しい ものを 作りたいです。', 'あたらしい ものを つくりたいです。', 'Em muốn làm ra sản phẩm mới.']]
      }, five: ['5年後、', 'ごねんご、', '5 năm sau, '], after: 'Bạn gửi ảnh này cho thầy cô trước buổi trình bày. Bạn cũng có thể in ra để dán ở bàn học.',
      reads: [{ t: 'Nói thẳng điều mình muốn với công ty', i: 'noithang', ia: 'Một nhân viên nói kế hoạch 5 năm của mình với cấp trên', m: 1, p: [
        'Munkhbat Ariunbold, người Mông Cổ, học đại học và cao học ở Nagano. Năm nhất cao học, Ariunbold thực tập 1 tháng ở công ty xây dựng Iijima Construction, rồi vào làm luôn. Nay Ariunbold quản lý công trình: nhà thầu phụ, chi phí và tiến độ.',
        'Ariunbold thích công ty nhỏ vì nói chuyện được trực tiếp với Giám đốc. Kế hoạch của Ariunbold rất ngắn: ở lại Nhật ít nhất 5 năm nữa, và hiểu sâu hơn về ngành xây dựng Nhật.',
        'Ở công ty IT Cograph tại Tokyo, mỗi tháng nhân viên có 1 đến 2 lần nói chuyện riêng với trưởng nhóm về việc mình muốn làm sau này. Một nhân viên người Mexico nói mình muốn thử làm trưởng nhóm. Khoảng nửa năm sau khi vào công ty, người này được làm trưởng nhóm.'],
        q: 'Câu nào trong trang kế hoạch của bạn nói được với cấp trên ngay năm đầu?', s: CDKS_SRC5.iij }] },
    { k: 'talk90', key: 'tk19', h: 'Tập nói với đồng hồ', p: 'Đứng lên và nói thành tiếng. Hết một phần thì bấm sang phần tiếp theo.', need: 'Bạn nói hết 5 phần ít nhất 1 lần nhé.', low: 45,
      cue: { me: 'Tên, ngành, bạn từng làm gì', help: 'Nói rõ một việc, và nhờ ai' }, good: 'Bạn nói gần đúng giờ. Lần sau bạn thử nói mà không nhìn chữ.', long: 'Bạn nói quá 90 giây. Bạn cắt bớt ở phần dài hơn dự kiến nhiều nhất: {p}.', short: 'Bạn nói xong sớm. Bạn thêm một ví dụ ở phần: {p}.' },
    { k: 'askback', key: 'qa19', h: 'Người nghe hỏi lại', p: 'Bốn câu hỏi lấy từ kế hoạch của bạn. Lật thẻ, trả lời thành tiếng trong 20 giây, rồi tự chấm.', need: 'Bạn lật đủ 4 thẻ, và viết câu trả lời cho câu còn lúng túng nhé.',
      l: 'Câu trả lời của bạn', tip: 'Trả lời thẳng trước, rồi đến lý do, rồi một ví dụ.', ph: 'Ví dụ: Em vẫn thi lại kỳ sau. Trong lúc đó em làm việc ở xưởng, chưa gặp khách hàng. Năm ngoái em trượt N4 một lần rồi đậu.', after: 'Trên lớp, nếu gặp câu chưa trả lời được, bạn nói: “Em chưa nghĩ đến điều này, em sẽ tìm hiểu.” Câu đó tốt hơn trả lời cho có.',
      voice: { ja: '本人の希望と会社の要求をすり合わせながら、本人がやりがいを持って働くことのできる仕事と職場環境を提供したいと思います。', vi: 'Chúng tôi muốn vừa nghe nguyện vọng của nhân viên, vừa so với điều công ty cần, để giao công việc và môi trường mà người đó thấy đáng làm.', who: 'Công ty sản xuất Kaneda Corporation ở Okayama, 38 người, trong đó có 15 người nước ngoài', d: 'JETRO', u: 'https://www.jetro.go.jp/ext_images/hrportal/region/chugoku/pdf/02.pdf' } }
  ],
  saved: [['pg19', 'Trang kế hoạch'], ['tk19', 'Tập nói 90 giây'], ['qa19', 'Câu hỏi khó nhất và câu trả lời']],
  src: [CDKS_SRC5.iij, CDKS_SRC5.cog, CDKS_SRC5.kan]
};

(function () {
  var G = CDKS_GA;
  G.arr[18] = 'Aomori có hầm Seikan chạy dưới đáy biển. Ở đây bạn sửa kế hoạch 5 năm lần cuối.';
  G.arr[19] = 'Ga cuối ở Hokkaido. Gần Sapporo có nhà máy chip 2 nm. Ở đây bạn làm trang kế hoạch và tập trình bày.';
  G.parts[18] = [['Kiểm tra kế hoạch cũ', 'So với những điều bạn biết thêm sau ga 8', 1, 1, 3], ['Sửa và so hai bản', 'Sửa trên bản sao, rồi kéo để thấy chỗ đã đổi', 2, 3, 5], ['Lời hứa ở ga 1', 'Xem lại mức độ rõ và chữ ký của bạn', 4, 4, 4]];
  G.parts[19] = [['Chia 90 giây', 'Năm phần, ba người nghe', 1, 1, 3], ['Trang kế hoạch', 'Làm xong thì lưu thành ảnh', 2, 2, 5], ['Tập trình bày', 'Nói với đồng hồ, rồi trả lời câu hỏi', 3, 4, 6]];
  G.keep[18] = { k: ['Sửa kế hoạch khi có thông tin mới là việc bình thường.', 'Dời một mốc thì xem các mốc sau có phải dời theo không.', 'Có một người để báo tiến độ mỗi tuần thì dễ giữ kế hoạch hơn.'], do: 'Gửi tin đầu tiên cho người bạn đã chọn: tuần này mình làm gì.', eng: 'Nước biển luôn thấm vào hầm Seikan. Kỹ sư biết trước điều đó, nên làm sẵn ba trạm bơm. Kế hoạch của bạn cũng sẽ có chỗ trễ, và bạn đã chuẩn bị cách sửa.' };
  G.keep[19] = { k: ['Người nghe chỉ nhớ vài điều. Bạn chọn trước điều muốn họ nhớ.', 'Việc bạn đang làm bây giờ khiến người khác tin vào kế hoạch.', 'Nói rõ mình cần giúp gì thì người khác mới giúp được.'], do: 'Gửi trang kế hoạch cho thầy cô, rồi tập nói thêm 2 lần trước buổi trình bày.', eng: 'Hãng Rapidus đặt hạn sản xuất chip 2 nm vào năm 2027, và báo Nhật nói có thể chậm. Có hạn rõ ràng nên ai cũng biết đang chậm bao nhiêu. Kế hoạch của bạn cũng cần như vậy.' };
})();
