/* =========================================================
   CDKS · NỘI DUNG PHẦN 3 (content-p3.js): ga 10 đến 13. Nạp sau content-p2.js.
   Cùng quy tắc viết như content.js: nói thẳng, câu ngắn, không ẩn dụ, lựa chọn phải gần nhau.
   Người và công ty có trường u (link) là thật, câu tiếng Nhật chép nguyên văn từ bài gốc. Ba ứng viên ở ga 10 và bài nói mẫu ở ga 13 là giả định.
   ========================================================= */
var CDKS_SRC = {
  career: ['Career-tasu: khảo sát công ty về tuyển người nước ngoài, 12/2025', 'https://www.career-tasu.co.jp/wp/wp-content/uploads/2026/01/202512_kigyou-global-report.pdf'],
  stu: ['Career-tasu: khảo sát du học sinh tìm việc, 8/2025', 'https://www.career-tasu.co.jp/wp/wp-content/uploads/2025/09/gaikokujinryugakusei_202508.pdf'],
  toh: ['Cục Kinh tế Tohoku: tập chuyện người nước ngoài đi làm, 2025', 'https://www.tohoku.meti.go.jp/s_kokusai/topics/pdf/250414.pdf'],
  kyu: ['Cục Kinh tế Kyushu: tập chuyện công ty tuyển người nước ngoài, 3/2023', 'https://www.kyushu.meti.go.jp/jirei/foreign_talent/20230317_hs_oss_prsnl.pdf'],
  shi1: ['Cục Kinh tế Shikoku: báo cáo 2026, phần 1', 'https://www.shikoku.meti.go.jp/03_sesakudocs/0101_jinzai/pdf/highly_skilled_foreign_report2026_1.pdf'],
  shi2: ['Cục Kinh tế Shikoku: báo cáo 2026, phần 2', 'https://www.shikoku.meti.go.jp/03_sesakudocs/0101_jinzai/pdf/highly_skilled_foreign_report2026_2.pdf'],
  jil: ['JILPT: khảo sát công ty về đào tạo nhân viên, 11/2025', 'https://www.jil.go.jp/institute/research/2025/documents/0257.pdf'],
  gifu: ['Báo Gifu: anh Trần Đình Quý đậu 1級土木, 7/2/2025', 'https://www.gifu-np.co.jp/articles/-/499359'],
  hata: ['Hata Consultant: chuyện một kỹ sư Việt phụ trách công trình, 27/10/2025', 'https://hata-web.com/blog/%E5%A4%96%E5%9B%BD%E4%BA%BA%E6%8A%80%E8%A1%93%E8%80%85%E3%81%8C%E3%80%8C%E7%8F%8D%E3%81%97%E3%81%8F%E3%81%AA%E3%81%84%E3%80%8D%E6%99%82%E4%BB%A3%E3%81%B8-%EF%BD%9E1%E7%B4%9A%E5%9C%9F%E6%9C%A8%E5%8F%96/'],
  dai: ['Daijob: khảo sát người nước ngoài nghỉ việc ở Nhật, 8/2021', 'https://www.daijob.com/uploads/pdfs/a4ebf7-7d94-4f3ea.pdf'],
  shim: ['JETRO: Shimane Denko tuyển 8 kỹ sư, 7/9/2026', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/60ce0ed483a62636.html'],
  clip: ['Clip anh Hoàng Văn Thiệu', 'https://www.youtube.com/watch?v=pkCX1Z-8Oxs'],
  fast: ['FAST OFFER: kỹ sư người Myanmar kể chuyện, 15/3/2024', 'https://fastoffer.co.jp/candidates-stories/bridging-cultures-a-myanmar-graduates-pursuit-of-a-japanese-work-dream/'],
  jlpt: ['Coto Academy: điểm đậu JLPT từng cấp', 'https://cotoacademy.com/ja/jlpt-passing-score/']
};

/* từ hằng ngày có nghĩa riêng trong nghề, theo ngành: [từ, cách đọc, nghĩa hằng ngày, câu ở chỗ làm, cách đọc câu, [3 nghĩa, nghĩa đúng ở vị trí thứ], giải thích] */
var CDKS_JARGON = (function () {
  var W = {
    nige: ['逃げ', 'にげ', 'chạy trốn', 'ここに 逃げを 2ミリ 取って ください。', 'ここに にげを にミリ とって ください。', ['Chừa một khoảng hở 2 mm', 'Dời cả chi tiết đi 2 mm', 'Cắt bớt 2 mm ở mép'], 0, 'Khoảng hở để lúc lắp hai phần không vướng nhau.'],
    yojo: ['養生', 'ようじょう', 'nghỉ ngơi, dưỡng sức', '作業の 前に、床を 養生して ください。', 'さぎょうの まえに、ゆかを ようじょうして ください。', ['Lau sạch sàn', 'Che phủ sàn để không bị xước, bẩn', 'Kiểm tra sàn có bằng không'], 1, 'Với bê tông, 養生 còn có nghĩa là giữ ẩm cho đến khi bê tông đủ cứng.'],
    utsu: ['打つ', 'うつ', 'đánh, gõ', '明日 コンクリートを 打ちます。', 'あした コンクリートを うちます。', ['Đục bê tông', 'Thử độ cứng của bê tông', 'Đổ bê tông'], 2, 'Nghe nhầm câu này là chuẩn bị sai cả vật liệu lẫn người.'],
    asobi: ['遊び', 'あそび', 'chơi', 'この ハンドルは 遊びが 大きいです。', 'この ハンドルは あそびが おおきいです。', ['Tay quay này nhẹ quá', 'Tay quay này có độ rơ lớn', 'Tay quay này bị kẹt'], 1, 'Độ rơ là phần xoay mà máy chưa chạy theo.'],
    dan: ['段取り', 'だんどり', 'sắp xếp công việc', '次の 段取りに 30分 かかります。', 'つぎの だんどりに さんじゅっぷん かかります。', ['Họp chuẩn bị mất 30 phút', 'Gia công xong mất 30 phút', 'Thay dao, gá phôi cho mã hàng sau mất 30 phút'], 2, 'Ở xưởng gia công, từ này thường chỉ việc chuẩn bị máy cho mã hàng tiếp theo.'],
    otosu: ['落とす', 'おとす', 'làm rơi', '点検の 前に、電源を 落として ください。', 'てんけんの まえに、でんげんを おとして ください。', ['Tắt nguồn', 'Giảm điện áp', 'Tháo bộ nguồn xuống'], 0, 'Ai hiểu là tháo bộ nguồn thì sẽ mở máy lúc còn điện.'],
    tobu: ['飛ぶ', 'とぶ', 'bay', 'ヒューズが 飛びました。', 'ヒューズが とびました。', ['Cầu chì bị lỏng', 'Cầu chì bị đứt', 'Cầu chì bị mất'], 1, 'データが 飛ぶ thì có nghĩa là mất dữ liệu.'],
    uku: ['浮く', 'うく', 'nổi lên', 'この 部品は 足が 浮いて います。', 'この ぶひんは あしが ういて います。', ['Chân linh kiện chưa chạm vào mạch', 'Chân linh kiện quá dài', 'Chân linh kiện bị gãy'], 0, 'Chân bị hở như vậy thì hàn xong mạch vẫn không chạy.'],
    hirou: ['拾う', 'ひろう', 'nhặt', '図面から バルブの 数を 拾って ください。', 'ずめんから バルブの かずを ひろって ください。', ['Đánh số van trên bản vẽ', 'Đi lấy số van ghi trên bản vẽ', 'Đếm số van trên bản vẽ để lập bảng'], 2, 'Đây là việc bóc tách khối lượng, kỹ sư mới hay được giao.'],
    hiki: ['引き抜く', 'ひきぬく', 'rút, nhổ ra', '汚泥を 引き抜いて ください。', 'おでいを ひきぬいて ください。', ['Khuấy bùn trong bể', 'Hút bớt bùn ra khỏi bể', 'Lấy mẫu bùn'], 1, '汚泥 là bùn thải. Hút thiếu hoặc thừa đều làm nước ra không đạt.'],
    tachi: ['立ち上げる', 'たちあげる', 'dựng lên', '来週、新しい 設備を 立ち上げます。', 'らいしゅう、あたらしい せつびを たちあげます。', ['Lắp khung cho thiết bị mới', 'Giới thiệu thiết bị mới', 'Cho thiết bị mới chạy thử đến khi ổn định'], 2, 'Tuần đó thường bận nhất, vì lỗi nào cũng có thể xuất hiện.'],
    furu: ['振る', 'ふる', 'vẫy, lắc', '温度を 振って、もう一度 測って ください。', 'おんどを ふって、もういちど はかって ください。', ['Đo lại ở nhiều mức nhiệt độ', 'Lắc mẫu rồi đo nhiệt độ', 'Hạ nhiệt độ rồi đo lại'], 0, '条件を 振る là thay đổi điều kiện từng bước để so kết quả.'],
    tataki: ['たたき台', 'たたきだい', 'cái bàn để đập', '明日までに たたき台を 作って ください。', 'あしたまでに たたきだいを つくって ください。', ['Bản hoàn chỉnh để nộp', 'Bản nháp để mọi người góp ý', 'Mẫu thử độ bền'], 1, 'Làm nhanh và rõ ý là được. Bạn không cần đợi đến khi hoàn hảo.'],
    ochiru: ['落ちる', 'おちる', 'rơi', 'サーバーが 落ちました。', 'サーバーが おちました。', ['Máy chủ chạy chậm', 'Máy chủ bị rơi vỡ', 'Máy chủ ngừng chạy'], 2, 'Nghe câu này là phải kiểm tra ngay.'],
    tataku: ['叩く', 'たたく', 'gõ, đánh', 'この APIを 叩いて みて ください。', 'この エーピーアイを たたいて みて ください。', ['Gọi thử API này', 'Tìm lỗi của API này', 'Tắt API này'], 0, 'コマンドを 叩く thì có nghĩa là gõ lệnh.'],
    nage: ['投げる', 'なげる', 'ném', '確認の メールを 投げて おきます。', 'かくにんの メールを なげて おきます。', ['Xóa email xác nhận', 'Gửi email xác nhận trước', 'Chuyển email xác nhận cho người khác làm'], 1, 'Cách nói thân mật giữa đồng nghiệp. Với khách hàng thì dùng 送ります.']
  };
  function g() { return [].map.call(arguments, function (k) { return W[k]; }); }
  return { xd: g('yojo', 'utsu', 'nige'), cd: g('utsu', 'yojo', 'nige'), ck: g('asobi', 'dan', 'nige'), dt: g('otosu', 'tobu', 'uku'), nh: g('hirou', 'nige', 'otosu'), mt: g('hiki', 'tachi', 'otosu'), rd: g('furu', 'tataki', 'tachi'), it: g('ochiru', 'tataku', 'nage') };
})();

/* ba tình huống nghe theo nơi làm việc, tình huống thứ tư dùng chung (ở ga 11) */
var CDKS_EAR = (function () {
  function out(t, ja, yomi, vi, pic, no) { return { t: t, ja: ja + '黄色い 線の 外で 待って ください。', yomi: yomi + 'きいろい せんの そとで まって ください。', vi: vi + ' Bạn đợi ở ngoài vạch vàng nhé.', k: 'spot', pic: pic, q: 'Bấm vào chỗ bạn sẽ đứng.', a: 2, no: [no + ' Bạn nghe lại từ 線の 外.', 'Bạn đứng ngay trên vạch. Người nói dùng từ nào, 外 hay 上?'] }; }
  var no = 'Việc được nói trước chưa chắc phải làm trước. Bạn để ý 前に và てから.',
    mm = { t: 'Nhận kích thước', ja: '直径は 12.5ミリです。12.05では ありません。', yomi: 'ちょっけいは じゅうにてんごミリです。じゅうにてんぜろごでは ありません。', say: '直径は、じゅうに てん ご ミリです。じゅうに てん ぜろご では ありません。', vi: 'Đường kính là 12,5 mm. Không phải 12,05.', k: 'num', u: 'mm', q: 'Bạn ghi số nào lên bản vẽ?', o: ['12,05', '12,5', '15,2', '12,15'], a: 1, no: 'Sai một chữ số là hỏng cả lô. Bạn nghe lại phần sau chữ てん.' },
    fix = { t: 'Bảo trì máy', ja: 'カバーを 開ける 前に、電源を 切って ください。電源を 切ってから、5分 待って ください。', yomi: 'カバーを あける まえに、でんげんを きって ください。でんげんを きってから、ごふん まって ください。', vi: 'Trước khi mở nắp, bạn tắt nguồn. Tắt nguồn xong, bạn đợi 5 phút.', k: 'seq', q: 'Bấm theo thứ tự bạn sẽ làm.', o: [['wrench', 'Mở nắp'], ['stop', 'Tắt nguồn'], ['calendar', 'Đợi 5 phút']], a: [1, 2, 0], no: no },
    ct = [out('Đi qua chỗ có cần trục', 'クレーンが 動いて います。', 'クレーンが うごいて います。', 'Cần trục đang chạy.', 'crane', 'Chỗ này cần trục đang chạy.'),
      { t: 'Nghe khoảng cách thép', ja: '鉄筋の 間は 150ミリです。115では ありません。', yomi: 'てっきんの あいだは ひゃくごじゅうミリです。ひゃくじゅうごでは ありません。', vi: 'Khoảng cách giữa các thanh thép là 150 mm. Không phải 115.', k: 'num', u: 'mm', q: 'Bạn ghi số nào vào sổ?', o: ['115', '105', '150', '155'], a: 2, no: 'Sai số này thì phải buộc lại cả mảng thép. Bạn nghe lại ごじゅう và じゅうご.' },
      { t: 'Trước khi lên giàn giáo', ja: '足場に 上がる 前に、ヘルメットを かぶって ください。かぶってから、手すりを 確認して ください。', yomi: 'あしばに あがる まえに、ヘルメットを かぶって ください。かぶってから、てすりを かくにんして ください。', vi: 'Trước khi lên giàn giáo, bạn đội mũ. Đội mũ xong, bạn kiểm tra tay vịn.', k: 'seq', q: 'Bấm theo thứ tự bạn sẽ làm.', o: [['crane', 'Lên giàn giáo'], ['shield', 'Đội mũ'], ['magnify', 'Kiểm tra tay vịn']], a: [1, 2, 0], no: no }],
    xg = [out('Vào khu robot', 'ロボットが 動いて います。', 'ロボットが うごいて います。', 'Robot đang chạy.', 'robot', 'Chỗ này là khu robot đang chạy.'), mm, fix],
    dt = [out('Đứng trước tủ điện', 'この 盤は 電気が 入って います。', 'この ばんは でんきが はいって います。', 'Tủ này đang có điện.', 'chip', 'Chỗ này đang có điện.'), mm, fix],
    nm = [out('Vào phòng máy bơm', 'ポンプが 動いて います。', 'ポンプが うごいて います。', 'Máy bơm đang chạy.', 'water', 'Chỗ này máy bơm đang chạy.'), mm,
      { t: 'Kiểm tra đường ống', ja: 'バルブを 開ける 前に、ポンプを 止めて ください。ポンプを 止めてから、3分 待って ください。', yomi: 'バルブを あける まえに、ポンプを とめて ください。ポンプを とめてから、さんぷん まって ください。', vi: 'Trước khi mở van, bạn tắt bơm. Tắt bơm xong, bạn đợi 3 phút.', k: 'seq', q: 'Bấm theo thứ tự bạn sẽ làm.', o: [['water', 'Mở van'], ['stop', 'Tắt bơm'], ['calendar', 'Đợi 3 phút']], a: [1, 2, 0], no: no }],
    it = [{ t: 'Chạy thử chương trình', ja: 'この プログラムは、本番では なくて、テスト環境で 動かして ください。', yomi: 'この プログラムは、ほんばんでは なくて、テストかんきょうで うごかして ください。', vi: 'Chương trình này, bạn chạy ở máy chủ thử, không chạy ở máy chủ thật.', k: 'num', u: '', q: 'Bạn chạy chương trình ở đâu?', o: ['Máy chủ thật', 'Máy chủ thử'], a: 1, no: '本番 là máy chủ khách đang dùng. Bạn nghe lại phần trước và sau では なくて.' },
      { t: 'Nhận số phiên bản', ja: 'バージョンは 2.10です。2.1では ありません。', yomi: 'バージョンは にいてんいちぜろです。にいてんいちでは ありません。', say: 'バージョンは、にい てん いち ぜろ です。にい てん いち では ありません。', vi: 'Phiên bản là 2.10. Không phải 2.1.', k: 'num', u: '', q: 'Bạn cài bản nào?', o: ['2.1', '2.01', '2.10', '2.11'], a: 2, no: '2.1 và 2.10 là hai bản khác nhau. Bạn nghe lại phần sau chữ てん.' },
      { t: 'Cập nhật máy chủ', ja: 'サーバーを 更新する 前に、バックアップを 取って ください。取ってから、みんなに 知らせて ください。', yomi: 'サーバーを こうしんする まえに、バックアップを とって ください。とってから、みんなに しらせて ください。', vi: 'Trước khi cập nhật máy chủ, bạn sao lưu. Sao lưu xong, bạn báo cho mọi người.', k: 'seq', q: 'Bấm theo thứ tự bạn sẽ làm.', o: [['swap', 'Cập nhật'], ['docok', 'Sao lưu'], ['phone', 'Báo mọi người']], a: [1, 2, 0], no: no }];
  return { xd: ct, cd: ct, ck: xg, rd: xg, dt: dt, nh: nm, mt: nm, it: it };
})();

/* ===================== 10 · Khó ===================== */
CDKS_ACTS[10] = {
  t: 'Công ty cần gì ở kỹ sư?', sub: 'Nghe công ty và kỹ sư thật nói, rồi thử làm Giám đốc', min: 12, lv: 'Khó',
  steps: [
    { k: 'guess5', key: 'g10', h: 'Công ty tìm điều gì ở kỹ sư?', p: 'Mỗi công ty được chọn tối đa 3 điều. Bạn đoán: trong 100 công ty, bao nhiêu công ty chọn điều này?', need: 'Bạn kéo cả 5 thanh rồi bấm Xem kết quả nhé.', max: 80,
      items: [['jp', 'Tiếng Nhật', 51.5, '日本語力'], ['talk', 'Giao tiếp', 48.5, 'コミュニケーション能力'], ['team', 'Phối hợp với người khác', 35.9, '協調性'], ['blueprint', 'Kiến thức chuyên môn', 35, '専門知識'], ['cap', 'Kiến thức nền', 19.4, '基礎学力']],
      after: 'Ba điều đầu đều là chuyện làm việc với người khác. Chỉ có chuyên môn thì chưa đủ.',
      cmp: { t: 'Còn du học sinh muốn công ty nhìn vào điều gì ở mình?', p: '37,8% chọn nhiệt huyết. Nhưng điều này không nằm trong 6 điều công ty chọn nhiều nhất cho kỹ sư.' },
      src: 'Khảo sát 487 công ty lớn ở Nhật, tháng 12/2025, phần tuyển người ngành kỹ thuật. Khảo sát 283 du học sinh, tháng 6–7/2025. Đều của Career-tasu.' },
    { k: 'panel', key: 'pn10', h: 'Từng công ty nói gì?', p: 'Bạn đọc lời của 3 công ty, rồi chọn điều họ nhìn vào trước.', need: 'Bạn đọc 3 công ty, chọn công ty khó nhất và viết 1 câu nhé.', min: 3,
      tags: [['jp', 'Tiếng Nhật', 'jp'], ['td', 'Thái độ, tính cách', 'heart'], ['cm', 'Chuyên môn', 'blueprint']],
      who: [
        { n: 'Ông Takano', jn: '髙野剛', r: 'Chủ tịch xưởng kết cấu thép Takano Tekko, Miyagi', pic: 'crane', t: 'td', ja: '言葉よりも表情や振る舞いを見て、誠実さが感じられる人を採用するようにしています。', vi: 'Tôi nhìn nét mặt và cách cư xử nhiều hơn lời nói, và chọn người cho tôi thấy sự chân thành.', w: 'Ông kể: ai đi phỏng vấn cũng nói “có chuyện gì em cũng sẽ cố gắng”, nên câu đó không giúp ông chọn được người.', s: 'toh' },
        { n: 'Ông Hanaoka', jn: '花岡善仁', r: 'Quản lý phòng Tổng vụ công ty tái chế Seinan Shoji, Aomori', pic: 'factory', t: 'jp', ja: '仕事に支障のないレベルの日本語ができるのが望ましいです。', vi: 'Chúng tôi muốn người có tiếng Nhật đủ để công việc không bị vướng.', w: 'Trong công ty không có ai giỏi ngoại ngữ để giúp bạn.', s: 'toh' },
        { n: 'Công ty Samson', jn: 'サムソン', r: 'Làm nồi hơi và máy chế biến thực phẩm, Kagawa', pic: 'gear', t: 'cm', ja: '研究活動や専門分野への取り組み姿勢、日本で働くことへの意欲を直接確認できたこと', vi: 'Điều quyết định là chúng tôi xem trực tiếp được cách làm nghiên cứu, làm chuyên môn, và mong muốn làm việc ở Nhật.', w: 'Công ty gặp kỹ sư ở phòng nghiên cứu của trường đại học, trước khi phỏng vấn.', s: 'shi2' },
        { n: 'Ông Mieno', jn: '三重野計滋', r: 'Giám đốc xưởng linh kiện chính xác Works, Fukuoka', pic: 'caliper', t: 'td', ja: '「あぁ、この人となら一緒に仕事がしたい」と思うような熱意を感じる人材', vi: 'Người có nhiệt huyết đến mức tôi nghĩ: “À, mình muốn làm việc cùng người này.”', w: 'Ông tuyển để sau này có người quản lý chi nhánh ở nước ngoài.', s: 'kyu' },
        { n: 'Xưởng đóng tàu Asakawa', jn: '浅川造船', r: 'Đóng tàu, Ehime', pic: 'bridge', t: 'jp', ja: '一定水準の日本語能力が不可欠である。', vi: 'Bắt buộc phải có tiếng Nhật ở một mức nhất định.', w: 'Trước đây có người không quen được việc vì tiếng Nhật và phải đổi chỗ làm.', s: 'shi1' },
        { n: 'Ông Hirata', jn: '平田竜一', r: 'Phụ trách nhân sự hãng máy bơm Nikuni Asahi, vùng Tohoku', pic: 'robot', t: 'cm', ja: 'AI・IoT技術、生産技術の知識のスキルがあり、即戦力になる人材', vi: 'Người có kiến thức về AI, IoT, kỹ thuật sản xuất, và làm được việc ngay.', w: 'Công ty đang chuyển sang nhà máy thông minh nên cần đúng kỹ năng này.', s: 'toh' }
      ],
      q: 'Với bạn, công ty nào khó thuyết phục nhất?', wl: 'Bạn cần chuẩn bị gì để công ty đó tin bạn?', ph: 'Ví dụ: Mang theo ảnh đồ án và một bản vẽ mình tự làm.',
      after: 'Cùng tuyển kỹ sư, mỗi công ty nhìn một chỗ. Trước khi phỏng vấn, bạn tìm hiểu công ty đó đang thiếu gì.' },
    { k: 'boss3', key: 'boss10', h: 'Bạn là Giám đốc', p: 'Xưởng gia công linh kiện, 40 người. Bạn cần 1 kỹ sư: năm đầu ở xưởng, sau đó sang phòng kỹ thuật, và 5 năm nữa kèm được người mới.', need: 'Bạn hỏi đủ 3 câu, chọn 1 người và viết lý do nhé.', note: 'Ba ứng viên này là giả định. Câu hỏi về thời gian ở Nhật và về bộ phận là hai câu công ty Nhật hay hỏi, theo sách của JASSO.', max: 3,
      who: [
        { n: 'Lâm', pic: 'wrench', c: '#2C5BC4', f: ['27 tuổi', 'Cơ khí', 'N4', '3 năm làm QC ở xưởng'] },
        { n: 'Vy', pic: 'cap', c: '#7A55D3', f: ['23 tuổi', 'Cơ khí', 'N4', 'Đồ án: máy đo tự làm'] },
        { n: 'Tuấn', pic: 'jp', c: '#1E9E5A', f: ['26 tuổi', 'Cơ khí', 'N2', '2 năm phiên dịch ở nhà máy'] }
      ],
      qs: [
        { q: 'Kể một lần em làm sai.', a: ['Em bỏ sót 1 lô lỗi. Em báo ngay và thêm một bước kiểm tra.', 'Máy đo của em lệch 0,2 mm. Em tự tìm 3 tuần mới ra, không hỏi ai.', 'Em dịch nhầm một con số. Từ đó em luôn đọc lại số.'], w: 'Câu này cho biết khi có lỗi, người đó báo sớm hay giấu.' },
        { q: 'Em định làm ở Nhật bao lâu?', a: ['Em chưa định ngày về. Nơi trước em nghỉ vì không được học thêm.', 'Ít nhất 5 năm. Em muốn tự làm xong một chiếc máy.', 'Em muốn ở lâu dài, nếu được làm kỹ thuật chứ không chỉ dịch.'], w: 'Câu này cho biết người đó cần gì để ở lại lâu.' },
        { q: 'Nếu chưa được vào phòng kỹ thuật thì em thấy sao?', a: ['Em quen việc ở xưởng rồi. Nhưng em muốn biết khi nào được chuyển.', 'Em chưa đứng máy bao giờ, nên em muốn học ở xưởng trước.', 'Em làm được, nhưng lâu rồi em không cầm dụng cụ.'], w: 'Câu này cho biết người đó có hiểu việc năm đầu không.' },
        { q: 'Không hiểu lời cấp trên thì em làm gì?', a: ['Em hỏi lại ngay, và vẽ ra giấy.', 'Em về tra từ điển, hôm sau mới hỏi.', 'Em nhắc lại bằng câu của em.'], w: 'Ở xưởng, hiểu nhầm một câu có thể hỏng cả lô hàng.' },
        { q: 'Em học tiếng Nhật thế nào?', a: ['Mỗi ngày 1 tiếng, tuần bận thì nghỉ.', 'Mỗi ngày 3 tiếng. Em thi thử N3 được 101 điểm.', 'Em đậu N2 rồi, giờ học từ chuyên ngành.'], w: 'N4 hôm nay của hai người có thể khác nhau nhiều sau 1 năm.' },
        { q: 'Năm năm nữa em muốn làm gì?', a: ['Em muốn làm trưởng nhóm. Em từng kèm 2 người mới.', 'Em muốn tự thiết kế một chiếc máy.', 'Em muốn làm việc giữa công ty Nhật và nhà máy ở Việt Nam.'], w: 'Bạn đang tìm người kèm được người mới sau 5 năm.' }
      ],
      end: [
        ['Làm chắc việc ở xưởng ngay từ tháng đầu.', 'Năm 3 vẫn chưa có N3. Không được học thêm thì Lâm có thể nghỉ.'],
        ['Có N3 trong năm đầu, năm 3 tự thiết kế được đồ gá.', 'Năm đầu hỏi muộn nên có lỗi kéo dài. Năm 5 vẫn chưa thích kèm người khác.'],
        ['Nói chuyện được với mọi phòng, kèm người mới tốt.', 'Tay nghề phải học lại 2 năm. Công ty hay nhờ đi dịch, và Tuấn sẽ chán.']
      ],
      ph: 'Ví dụ: Mình chọn vì bạn đó báo lỗi sớm. Tiếng Nhật thì công ty dạy thêm được.', after: 'Ai cũng có điểm yếu. Giám đốc chọn người có điểm yếu mà công ty giúp được. Khi phỏng vấn, bạn nói rõ điểm yếu của mình và cách mình đang sửa.' },
    { k: 'later', key: 'lt10', h: 'Vào công ty rồi thì cần gì?', p: 'Yêu cầu thay đổi theo từng năm. Bạn đi qua 4 mốc.', need: 'Bạn đi hết 4 mốc nhé.',
      st: [
        { y: 'Năm 1', t: 'Tiếng Nhật phải khá lên', k: 'num', q: 'Lúc tuyển kỹ sư, 33% công ty đòi tiếng Nhật thương mại từ cao cấp trở lên. Sau khi vào làm thì bao nhiêu phần trăm công ty đòi mức đó?', a: 63.1, b: 33, s: 'career', w: 'Gần gấp đôi. Đậu rồi thì công ty vẫn chờ bạn học tiếp.',
          p: ['Hai kỹ sư người Việt ở Takarada Densan, Shikoku', 'Vào làm với N4. Đến nay, công ty vẫn phải dùng ứng dụng dịch để truyền đạt bản vẽ.', 'shi1'] },
        { y: 'Năm 3', t: 'Làm việc được với người khác', k: 'two', q: 'Công ty đã có nhân viên nước ngoài gặp vấn đề nào nhiều hơn?', o: [['Nói chuyện bằng tiếng Nhật trong công ty', 58.4], ['Nói chuyện bằng tiếng Nhật với khách hàng', 35.3]], a: 0, s: 'career', w: 'Khó nhất là chuyện trong công ty: nhận việc, báo việc, hỏi lại.',
          p: ['Anh Nguyễn Hữu Trọng (グェン・ヒュー・チョン), vẽ CAD ở Takano Tekko từ 2023', 'Từng là thực tập sinh, quay lại Nhật làm kỹ sư. Anh sắp thi N2 để họp được với người phụ trách công trường và thợ.', 'toh'] },
        { y: 'Năm 5', t: 'Có chứng chỉ, tự phụ trách', k: 'two', q: 'Muốn lấy chứng chỉ 施工管理 cấp 1 để phụ trách công trình lớn, kỹ sư cần thêm gì ngoài kiến thức?', o: [['Tiếng Nhật, vì phải viết bài thi bằng tiếng Nhật', 0], ['Thêm một bằng đại học ở Nhật', 0]], a: 0, s: 'shim', w: 'Công ty điện Shimane Denko cũng nói: muốn có cấp 1 thì bắt buộc phải có tiếng Nhật.',
          p: ['Anh Trần Đình Quý (チャン・ディン・クイ), 30 tuổi, Gifu', 'Đậu cấp 1 ngay lần đầu, phụ trách công trình của tỉnh với hàng chục người. Giám đốc nói: “Việc mà người Nhật cũng thấy căng thẳng, anh ấy làm rất tốt.”', 'hata'] },
        { y: 'Năm 7 trở đi', t: 'Quản lý, hoặc đi sâu chuyên môn', k: 'dir', q: 'Hỏi 6.116 công ty muốn nhân viên đã làm chắc việc đi tiếp hướng nào, được chọn nhiều hướng. Bạn thì muốn hướng nào?', o: [['Lên quản lý', 59.6, 'team'], ['Đi sâu chuyên môn', 54.3, 'cad']], s: 'jil', w: 'Công ty cần cả hai, nên bạn chọn hướng hợp với mình.',
          p: ['Kỹ sư nước ngoài ở Samson, Kagawa', 'Công ty cho biết một kỹ sư họ tuyển từ đợt đầu nay đã có cấp dưới là người Nhật.', 'shi2'] }
      ], after: 'Lúc phỏng vấn, công ty xem bạn có học tiếp được không. Những năm sau, họ xem bạn có giúp được người khác không.' },
    { k: 'proof', key: 'ev10', h: 'Bạn có gì để công ty tin?', p: 'Công ty tin một chuyện thật hơn câu “em chăm chỉ”. Bạn đánh giá từng điều.', need: 'Bạn đánh giá đủ 5 điều và viết 1 chuyện thật nhé.',
      items: [['jp', 'Tiếng Nhật', 'Điểm thi thử, số giờ học mỗi tuần'], ['talk', 'Giao tiếp', 'Một lần bạn giải thích cho người khác hiểu'], ['team', 'Phối hợp', 'Một việc cả nhóm làm xong, và phần của bạn'], ['blueprint', 'Chuyên môn', 'Bản vẽ, sản phẩm, đồ án có con số'], ['shield', 'Theo đến cùng', 'Một việc khó bạn làm hơn 6 tháng']],
      lv: ['Chưa có', 'Có, chưa kể được', 'Có chuyện thật'], l: 'Viết 1 chuyện thật có con số', ph: 'Ví dụ: Nhóm em 4 người làm máy phân loại. Em phụ trách phần cảm biến, giảm sai từ 12% xuống 3% trong 5 tuần.', after: 'Bạn sẽ dùng chuyện này ở ga 13, lúc giới thiệu bản thân.',
      word: { ja: '即戦力', yomi: 'そくせんりょく', vi: 'người làm được việc ngay', note: 'Từ này hay có trong tin tuyển người đã đi làm. Tin tuyển người mới thì công ty thường viết là sẽ đào tạo.' },
      reads: [
        { t: 'Vì sao có người nghỉ việc sớm?', i: 'hoitruoc', ia: 'Trước khi ký, một ứng viên hỏi ai sẽ chỉ việc và năm đầu làm gì', m: 2, p: [
          'Năm 2021, trang tuyển dụng Daijob hỏi 131 người nước ngoài từng nghỉ việc sớm ở Nhật. Mỗi người được chọn nhiều lý do.',
          '42% không hài lòng với cách cấp trên quản lý và chỉ dẫn. 34% thấy việc được giao khác với việc mình nghĩ. 31% nói đến lương. 31% nói đến quan hệ với đồng nghiệp.',
          'Phía công ty cũng thấy điều này. Trong khảo sát tháng 12/2025, 20,1% công ty nói hướng đi mà nhân viên muốn khác với hướng công ty nghĩ.',
          'Hai trong bốn lý do trên có thể hỏi trước khi ký: ai chỉ việc cho mình, và việc năm đầu cụ thể là gì.'],
          q: 'Trong bốn lý do đó, lý do nào dễ làm bạn muốn nghỉ nhất?', s: ['Daijob: khảo sát tháng 8/2021', 'https://www.daijob.com/uploads/pdfs/a4ebf7-7d94-4f3ea.pdf'] },
        { t: 'Công ty có 8 người nước ngoài, chưa ai nghỉ', i: 'giunguoi', ia: 'Phòng thiết kế gọi video với một người ở nhà cùng con nhỏ và một người đang về nước', m: 2, p: [
          'Hãng Makita ở Kagawa làm động cơ diesel cho tàu thủy. Công ty có 8 nhân viên nước ngoài, 7 người ở phòng thiết kế. Một kỹ sư người Việt vào năm 2019, có N1, làm thiết kế máy.',
          'Đến nay chưa ai nghỉ việc. Có người đã kết hôn, sinh con, nghỉ thai sản rồi quay lại làm. Có người về nước một tuần mà vẫn làm việc từ xa.',
          'Công ty vẫn nói thật một nỗi lo: “Biết đâu một ngày nào đó họ về nước.” Vì vậy họ chưa biết nên xếp hướng đi lâu dài thế nào.',
          'Nếu bạn đã có ý định ở lại bao lâu, nói rõ với công ty sẽ giúp cả hai bên. Kế hoạch 5 năm ở ga 8 dùng được cho việc này.'],
          q: 'Nếu công ty hỏi “em định ở Nhật bao lâu?”, bạn trả lời thế nào?', s: ['Cục Kinh tế Shikoku: báo cáo 2026, phần 2', 'https://www.shikoku.meti.go.jp/03_sesakudocs/0101_jinzai/pdf/highly_skilled_foreign_report2026_2.pdf'] }
      ] }
  ],
  saved: [['pn10', 'Công ty khó thuyết phục nhất'], ['boss10', 'Người bạn chọn khi làm Giám đốc'], ['lt10', 'Hướng đi sau năm 7'], ['ev10', 'Chuyện thật của bạn']],
  src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], CDKS_SRC.career, CDKS_SRC.stu, CDKS_SRC.jil, CDKS_SRC.toh, CDKS_SRC.kyu, CDKS_SRC.shi1, CDKS_SRC.shi2, CDKS_SRC.shim, CDKS_SRC.gifu, CDKS_SRC.hata, CDKS_SRC.dai]
};

/* ===================== 11 · Vừa ===================== */
CDKS_ACTS[11] = {
  t: 'Kỹ sư dùng tiếng Nhật làm gì?', sub: 'Nghe rồi làm theo, đoán từ trong nghề, tập nhắc lại', min: 9, lv: 'Vừa',
  steps: [
    { k: 'ear', key: 'ear11', h: 'Nghe rồi làm theo', p: 'Bốn tình huống trong ngành của bạn. Bạn nghe trước, chưa xem chữ.', need: 'Bạn làm đủ 4 tình huống nhé.',
      items: [
        { t: 'Cấp trên giao thêm việc', ja: 'この 図面、今日中に お願い できますか。', yomi: 'この ずめん、きょうじゅうに おねがい できますか。', vi: 'Bản vẽ này, trong hôm nay em làm xong giúp được không?', k: 'rep', q: 'Bạn đang làm bản vẽ khác, đến tối mới xong. Bạn trả lời câu nào?', a: 2,
          o: [['はい、がんばります。', 'Vâng, em sẽ cố gắng.', 'Cấp trên hiểu là hôm nay sẽ xong. Đến tối chưa xong thì đã muộn để nhờ người khác.'], ['すみません、今日は できません。', 'Xin lỗi, hôm nay em không làm được.', 'Câu này đúng và lịch sự. Nhưng cấp trên chưa biết vì sao, và khi nào thì có.'], ['今 別の 図面を して います。明日の 朝でも いいですか。', 'Em đang làm bản vẽ khác. Sáng mai có được không ạ?', 'Có lý do, có giờ cụ thể. Cấp trên quyết định được ngay.']] }
      ], after: 'Bốn câu này chỉ khoảng trình độ N4. Cái khó là nghe một lần rồi làm đúng ngay.' },
    { k: 'jarg', key: 'jg11', h: 'Từ quen, nghĩa lạ', p: 'Ba từ này bạn có thể đã gặp trong sách. Ở chỗ làm, chúng có nghĩa khác. Bạn đoán theo câu.', need: 'Bạn đoán đủ 3 từ nhé.', after: 'Ba từ này đều có nghĩa riêng trong nghề của bạn.',
      sub: { k: 'quiz', key: 'q112', h: 'Có N2 mà vẫn hiểu nhầm', p: 'Hãng bánh Ichioka Seika ở Tokushima kể về một nhân viên nước ngoài đã có N2. クリームの 八分立て là đánh kem đến khoảng 80%, nhưng dễ hiểu nhầm là đánh kem trong 8 phút.', q: 'Vì sao đã có N2 mà vẫn hiểu nhầm?', need: 'Bạn chọn 1 câu nhé.',
      opts: [
        { t: 'Vì người Nhật ở xưởng nói quá nhanh.', w: 'Nói chậm lại thì câu này vẫn dễ hiểu nhầm. Công ty nói ngay cả người Nhật với nhau cũng khó nói cho rõ.' },
        { t: 'Vì đây là cách nói trong nghề, sách luyện thi không dạy.', ok: 1, w: '八分 có thể là 8 phút, cũng có thể là 8 phần 10. Chỉ người trong nghề mới biết đang nói nghĩa nào.' },
        { t: 'Vì N2 chưa đủ, phải N1 mới làm được.', w: 'N1 cũng không thi từ trong nghề. Người có N1 vẫn phải học những từ này ở chỗ làm.' }
      ], after: 'JLPT giúp bạn có nền. Từ trong nghề thì ghi vào sổ, và hỏi: どういう 意味ですか。' } },
    { k: 'echo', key: 'ec11', h: 'Nhắc lại để chắc là hiểu đúng', p: 'Ở công ty Nhật, nhận việc xong người ta hay nhắc lại (復唱). Bạn nghe rồi ghép câu nhắc lại.', need: 'Bạn nhắc lại đúng cả 2 lần nhé.',
      items: [
        { ja: 'A3の 図面を、3時までに、2枚 印刷して ください。', yomi: 'エーさんの ずめんを、さんじまでに、にまい いんさつして ください。', say: 'エーさんの図面を、3時までに、2枚、印刷してください。', vi: 'In giúp 2 bản của bản vẽ A3, trước 3 giờ.',
          p: [['A3の 図面を', 'A13の 図面を', 'B3の 図面を'], ['3枚', '2枚'], ['2時までに', '3時までに', '3時から']], a: [0, 1, 1], end: 'ですね。', ok: 'はい、お願いします。', okv: 'Đúng rồi, nhờ em nhé.' },
        { ja: '例の データ、早めに 送って ください。', yomi: 'れいの データ、はやめに おくって ください。', vi: 'Dữ liệu đó, gửi sớm giúp tôi nhé.',
          p: [['例の データですね。', 'はい、わかりました。', '例の データは、昨日の 検査データですか。'], ['早めに 送ります。', '今日の 5時までで いいですか。', 'いつか 送ります。']], a: [2, 1], end: '', ok: 'はい、昨日のです。5時で いいですよ。', okv: 'Ừ, dữ liệu hôm qua. 5 giờ là được.', no: 'Câu này lịch sự, nhưng bạn vẫn chưa biết là dữ liệu nào, và mấy giờ. Bạn chọn câu làm rõ hai điều đó.' }
      ], after: 'Lần một bạn nhắc lại con số. Lần hai lời giao việc chưa rõ, nên bạn hỏi bằng câu có sẵn đáp án. Người nghe chỉ cần trả lời “đúng” hoặc “không”.',
      word: { ja: '復唱', yomi: 'ふくしょう', vi: 'nhắc lại lời vừa nghe', note: 'Công thức dễ nhớ: 〜ですね。 hoặc 〜で いいですか。' } },
    { k: 'radar', key: 'jp11', h: 'Bạn yếu nhất ở đâu?', p: 'Năm việc kỹ sư dùng tiếng Nhật mỗi ngày. Bạn chấm từng việc.', need: 'Bạn chấm đủ 5 việc và chọn 1 việc để tập trước nhé.',
      lv: ['Chưa làm được', 'Cần người giúp', 'Làm được câu ngắn', 'Tự tin'],
      items: [
        { v: 'nghe', t: 'Nghe chỉ việc', pic: 'talk', d: 'Mỗi ngày nghe 1 đoạn 30 giây, viết lại con số và giờ.' },
        { v: 'doc', t: 'Đọc bản vẽ, hướng dẫn', pic: 'blueprint', d: 'Mỗi tuần học 10 chữ Hán trên bản vẽ của ngành mình.' },
        { v: 'hoi', t: 'Hỏi lại', pic: 'bulb', d: 'Trong lớp, mỗi buổi dùng 〜で いいですか một lần.' },
        { v: 'bao', t: 'Báo cáo, viết email', pic: 'docpen', d: 'Cuối ngày viết 3 câu: hôm nay làm gì, vướng gì, mai làm gì.' },
        { v: 'hop', t: 'Họp, trình bày', pic: 'board', d: 'Mỗi tuần nói 1 phút về một bản vẽ hoặc đồ án, có thu âm.' }
      ], q: 'Bạn tập việc nào trước?', after: 'Không cần giỏi cả năm việc cùng lúc. Người mới đi làm thường cần nghe chỉ việc và hỏi lại trước.',
      reads: [{ t: 'Anh Bảo Lâm: việc của mình gần như 100% bằng tiếng Nhật', m: '33 giây', yt: 'HHQaCJMbbCQ', start: 241, end: 274, title: 'Anh Huỳnh Mai Bảo Lâm nói về tiếng Nhật trong công việc', from: 'Anh Huỳnh Mai Bảo Lâm, lớp KS15, kỹ sư ở công trường, sang Nhật năm 2019',
        gist: ['Trước khi sang Nhật, anh học 1 năm, đến N3. Có áp lực nên anh tiến bộ.', 'Nhờ vậy anh quen với chỗ làm và cuộc sống ở Nhật nhanh hơn.', 'Công việc của anh gần như 100% bằng tiếng Nhật. Anh nói nếu không học trước thì đến giờ vẫn chưa làm được.'],
        q: 'Trong 5 việc ở trên, việc nào bạn sẽ gặp ngay trong tuần đầu tiên?' },
        { t: 'Một kỹ sư góp ý, công ty sửa lại từ trong công ty', i: 'batu', ia: 'Một nhân viên hỏi cấp trên về ba tập hồ sơ ghi ba từ gần giống nhau', m: 2, p: [
        'Một nhân viên người Bangladesh ở xưởng Works, Fukuoka, làm quản lý chất lượng. Bạn ấy không biết khi nào thì dùng 一覧表, 台帳 và リスト. Cả ba đều gần với nghĩa “danh sách”.',
        'Bạn ấy hỏi cấp trên và được chỉ. Bạn ấy cũng nói lại rằng cách dùng trong công ty đang lộn xộn, dễ nhầm.',
        'Công ty xem lại, thống nhất các từ đang dùng, và cảm ơn bạn ấy.',
        'Người mới hay thấy những chỗ mà người làm lâu năm không để ý nữa. Câu hỏi của bạn có thể giúp cả công ty.'],
        q: 'Lần gần nhất bạn hỏi một câu và nhờ đó mọi người cùng hiểu rõ hơn là khi nào?', s: ['Cục Kinh tế Kyushu, 3/2023', 'https://www.kyushu.meti.go.jp/jirei/foreign_talent/20230317_hs_oss_prsnl.pdf'] }] }
  ],
  saved: [['jg11', 'Từ trong nghề'], ['jp11', 'Việc cần tập trước']],
  src: [CDKS_SRC.shi1, CDKS_SRC.kyu, ['Esutech: phỏng vấn kỹ sư tại Nhật Bản', 'https://www.youtube.com/watch?v=HHQaCJMbbCQ']]
};

/* ===================== 12 · Vừa ===================== */
CDKS_ACTS[12] = {
  t: 'Học đến N3 và cách vượt lúc nản', sub: 'Tính điểm đậu, xem clip anh Thiệu, và chuẩn bị cho ngày nản', min: 9, lv: 'Vừa',
  steps: [
    { k: 'marks', key: 'mk12', h: 'Ai đậu N3?', p: 'N3 cần tổng từ 95 trên 180 điểm. Còn một điều kiện nữa, bạn tự tìm ra nhé.', need: 'Bạn chấm đủ 4 bạn nhé.', cols: ['Từ vựng, ngữ pháp', 'Đọc', 'Nghe'], min: 19, sum: 95,
      items: [{ n: 'Hải', p: [38, 31, 26] }, { n: 'Thảo', p: [52, 40, 18], w: 'Tổng 110 điểm mà vẫn trượt. Phần nghe chỉ có 18 điểm. Mỗi phần phải từ 19 điểm trở lên.' }, { n: 'Khoa', p: [33, 32, 29], w: 'Phần nào cũng đều, nhưng tổng là 94. Thiếu 1 điểm.' }, { n: 'My', p: [20, 19, 56], w: 'Hai phần chỉ vừa đủ 19 và 20, nhưng tổng đúng 95. Đậu.' }],
      after: 'Bỏ hẳn một phần thì phần khác cao mấy cũng trượt. Bạn dành thêm giờ học cho phần yếu nhất của mình.' },
    { k: 'video', h: 'Lúc anh Thiệu muốn nghỉ', p: 'Đoạn này hơn 3 phút. Anh vừa đi làm vừa học ở lớp KS3. Khi xem, bạn tìm 3 điều:', tiles: [['wallet', 'Anh thiếu gì?'], ['talk', 'Anh nói với ai?'], ['team', 'Ai giúp anh?']], yt: 'pkCX1Z-8Oxs', start: 126, end: 325, title: 'Anh Hoàng Văn Thiệu kể chuyện học ở lớp KS3', from: 'Anh Hoàng Văn Thiệu, lớp KS3, sang Nhật năm 2009 bằng visa Kỹ sư, nay là Phó Giám đốc KATO MP Việt Nam',
      gist: ['Anh bỏ tiếng Nhật 1 năm nên vào lớp thì theo không kịp, quên cả bảng chữ cái.', '10 giờ tối anh mới về đến nhà, học đến 2 giờ sáng, 5 giờ lại dậy ôn bài.', 'Học bổng giảm dần từ 2 triệu xuống 500 nghìn. Có hôm anh rút 10 nghìn, mua gói xôi 5 nghìn, để dành 5 nghìn cho hôm sau.', 'Anh thiếu ngủ đến mức không nghe điện thoại. Thầy Bình hỏi, anh nói thật và xin nghỉ. Thầy hỏi lại anh đã cố hết sức chưa.', 'Đúng lúc đó anh được đăng ký phỏng vấn một công ty Nhật. Anh đi với tâm thế thoải mái và đậu.', 'Hết sạch tiền trước ngày bay, bạn bè lớp KS3 mỗi người góp 200–300 nghìn để anh sống tiếp.'],
      note: 'Bạn đừng học theo chuyện thức đến 2 giờ sáng. Điều nên làm theo là nói thật với thầy: vì có người biết, anh mới được giúp.' },
    { k: 'mail', key: 'mail12', h: 'Mở lại lời nhắn ở ga 1', p: 'Bạn đã viết lời nhắn này cho mình lúc nản.', need: 'Bạn mở lời nhắn và viết thêm 1 câu nhé.', l: 'Hôm nay bạn viết thêm 1 câu cho mình', ph: 'Ví dụ: Mình đã đi được 12 ga rồi. Nghỉ một ngày thì được, nghỉ hẳn thì không.' },
    { k: 'ifthen', key: 'low12', h: 'Kế hoạch cho ngày nản', p: 'Lúc nản thì khó nghĩ ra cách. Bạn chọn sẵn từ bây giờ.', need: 'Bạn chọn dấu hiệu, việc nhỏ và ghi tên một người nhé.',
      a: ['Mình bỏ học 3 ngày liền', 'Điểm kiểm tra giảm 2 lần liền', 'Mình thấy ai cũng học nhanh hơn mình', 'Mình ngủ dưới 6 tiếng 3 đêm liền', 'Mình bắt đầu thiếu tiền', 'Mình rớt một buổi phỏng vấn'],
      b: ['học đúng 10 phút, xong thì được nghỉ', 'ôn lại bài dễ nhất tuần trước', 'ngủ đủ một đêm rồi mới tính tiếp', 'nói với giáo viên trong 24 giờ', 'mở lại lời nhắn của mình', 'viết ra 1 chỗ vướng, chỉ sửa chỗ đó'],
      bad: { 3: [0, 1, 5], 4: [0, 1, 2, 5] }, badt: { 3: 'Đang thiếu ngủ thì học thêm không vào. Bạn chọn ngủ, hoặc nói với giáo viên.', 4: 'Thiếu tiền thì học thêm không giải quyết được. Bạn cần nói với một người sớm.' },
      l: 'Người bạn sẽ nhắn', ph: 'Tên một người', after: 'Bạn lưu ảnh này, và gửi cho người đó xem trước. Hôm nào bạn nhắn thì người đó biết phải làm gì.' }
  ],
  saved: [['mail12', 'Câu viết thêm cho mình'], ['low12', 'Kế hoạch cho ngày nản']],
  src: [CDKS_SRC.jlpt, CDKS_SRC.clip]
};

/* ===================== 13 · Khó ===================== */
CDKS_ACTS[13] = {
  t: 'Giới thiệu bản thân 60 giây', sub: 'Bỏ câu thừa, ghép bài tiếng Nhật, thu âm hai lần', min: 11, lv: 'Khó',
  steps: [
    { k: 'tries', key: 'try13', h: 'Trượt hai lần, rồi đậu', p: 'Một bạn nữ người Myanmar học đóng tàu, từng làm 4 năm ở chi nhánh một công ty Nhật. Năm 2023, bạn ấy phỏng vấn 3 công ty. Bạn thử đoán từng lần.', need: 'Bạn đoán đủ 3 lần nhé.', s: 'fast',
      st: [
        { y: 'Lần 1: công ty xây dựng', p: 'Một người bạn đã đậu ở đây, nên bạn ấy cũng nộp.', q: 'Vì sao bạn ấy trượt?', o: ['Tiếng Nhật mới có N3', 'Ngành học không khớp với việc', 'Chưa đi làm nhiều năm'], a: 1, w: 'Công ty nói chuyên ngành của bạn ấy không hợp với việc cần tuyển. Cả tuần sau bạn ấy không làm được gì.' },
        { y: 'Lần 2: việc phải gặp khách hàng', p: 'Công ty cần người nói chuyện tốt với khách.', q: 'Vì sao bạn ấy trượt?', o: ['Quá hồi hộp nên nói được rất ít', 'Chưa tìm hiểu về công ty', 'Chưa làm việc với khách bao giờ'], a: 0, w: 'Bạn ấy run, không nói được nhiều, nên công ty không thấy được khả năng thật.' },
        { y: 'Lần 3: hãng làm cần cẩu, máy xúc', ok: 1, p: 'Bạn ấy đã mất tự tin. Hồ sơ lúc đầu cũng bị loại vì ngành học quá riêng.', q: 'Điều gì giúp bạn ấy qua vòng hồ sơ?', o: ['Học thêm lên N2', 'Nhờ người quen trong công ty', 'Viết rõ đã học những gì'], a: 2, w: 'Bạn ấy viết rõ mình học cả máy móc và điện, không chỉ đóng tàu. Trước buổi phỏng vấn, bạn ấy tập nói với bạn bè và người hướng dẫn. Lần này đậu.' }
      ], after: 'Giữa ba lần, kiến thức của bạn ấy gần như vẫn vậy. Lần cuối khác ở chỗ bạn ấy nói rõ mình đã học gì, và đã tập nói trước.' },
    { k: 'trim', key: 'tr13', h: 'Bài này dài quá', p: 'Đây là bài của Minh, kỹ sư cơ khí. Bạn bỏ bớt câu để còn tối đa 60 giây.', need: 'Bạn bỏ bớt đến khi còn tối đa 60 giây, và giữ đủ 4 ý nhé.', max: 60,
      keys: [['ten', 'Tên, ngành'], ['lam', 'Đã làm được gì, có con số'], ['vi', 'Vì sao là công ty này'], ['sau', 'Sau này muốn làm gì']],
      items: [
        { t: 'Em là Minh, 25 tuổi, kỹ sư cơ khí.', s: 6, k: 'ten' },
        { t: 'Nhà em có 5 người, em là con thứ hai.', s: 7, w: 'Có thể nói khi được hỏi. Một phút đầu thì chưa cần.' },
        { t: 'Đồ án của em là máy phân loại cà phê, sai dưới 3%.', s: 11, k: 'lam' },
        { t: 'Em chăm chỉ, hòa đồng và chịu được áp lực.', s: 8, w: 'Câu này không sai, nhưng chưa có chuyện nào chứng minh. Hai câu có con số đã nói thay rồi.' },
        { t: 'Em làm 2 năm ở xưởng khuôn. Nhóm em giảm hàng lỗi từ 4% xuống 2,5%.', s: 13, k: 'lam' },
        { t: 'Em rất thích văn hóa Nhật và phim hoạt hình.', s: 8, w: 'Lý do này đúng với mọi công ty ở Nhật, nên công ty chưa thấy vì sao bạn chọn họ.' },
        { t: 'Công ty mình đang làm khuôn cho xe điện. Em muốn học đúng phần này.', s: 11, k: 'vi' },
        { t: 'Năm đầu em làm chắc việc ở xưởng, sau 3 năm em muốn tự thiết kế khuôn.', s: 13, k: 'sau' },
        { t: 'Có chuyện gì em cũng sẽ cố gắng hết sức.', s: 7, w: 'Bạn nhớ lời ông Takano ở ga 10 không? Ai đi phỏng vấn cũng nói câu này.' }
      ], miss: { ten: 'Người nghe chưa biết bạn là ai, học ngành gì.', lam: 'Người nghe chưa biết bạn đã làm được gì.', vi: 'Người nghe chưa biết vì sao bạn chọn công ty này.', sau: 'Người nghe chưa biết bạn định đi đến đâu.' },
      after: 'Các câu còn lại đều là chuyện chỉ Minh mới có. Màn sau bạn làm bài của mình, cũng theo 4 ý này.' },
    { k: 'intro', key: 'pr13', h: 'Bài tiếng Nhật của bạn', p: 'Bạn chọn từng câu. Câu nào cũng ngắn để dễ nhớ.', need: 'Bạn chọn đủ 4 phần nhé.',
      field: { xd: ['建築', 'けんちく', 'xây dựng'], cd: ['土木', 'どぼく', 'cầu đường'], ck: ['機械', 'きかい', 'cơ khí'], dt: ['電気電子', 'でんきでんし', 'điện, điện tử'], nh: ['熱工学', 'ねつこうがく', 'kỹ thuật nhiệt'], mt: ['環境', 'かんきょう', 'môi trường'], rd: ['材料', 'ざいりょう', 'vật liệu'], it: ['情報', 'じょうほう', 'công nghệ thông tin'] },
      parts: [
        { t: 'Đã làm được gì', o: [
          ['大学で 機械を 作りました。3か月 かかりました。', 'だいがくで きかいを つくりました。さんかげつ かかりました。', 'Ở đại học em đã làm một chiếc máy. Mất 3 tháng.'],
          ['ベトナムの 会社で {y} 働きました。毎日 図面を かきました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち ずめんを かきました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng vẽ bản vẽ.'],
          ['現場で {y} 働きました。安全を 一番 大切に しました。', 'げんばで {yk} はたらきました。あんぜんを いちばん たいせつに しました。', 'Em đã làm {yv} ở hiện trường. Em luôn đặt an toàn lên trước.'],
          ['毎日 日本語を 3時間 勉強して います。7月に N3を 受けます。', 'まいにち にほんごを さんじかん べんきょうして います。しちがつに エヌさんを うけます。', 'Mỗi ngày em học tiếng Nhật 3 tiếng. Tháng 7 em thi N3.']] },
        { t: 'Cách làm việc của bạn', o: [
          ['わからない ことは、すぐ 聞いて、メモします。', 'わからない ことは、すぐ きいて、メモします。', 'Có điều chưa hiểu, em hỏi ngay và ghi lại.'],
          ['間違えた とき、すぐ 報告します。', 'まちがえた とき、すぐ ほうこくします。', 'Khi làm sai, em báo ngay.'],
          ['作る 前に、図面を 2回 確認します。', 'つくる まえに、ずめんを にかい かくにんします。', 'Trước khi làm, em kiểm tra bản vẽ 2 lần.'],
          ['ほかの 人に 教えるのも 好きです。', 'ほかの ひとに おしえるのも すきです。', 'Em cũng thích chỉ việc cho người khác.']] },
        { t: 'Vì sao là công ty này', o: [
          ['御社の 製品を 見て、作り方を 学びたいと 思いました。', 'おんしゃの せいひんを みて、つくりかたを まなびたいと おもいました。', 'Em xem sản phẩm của công ty và muốn học cách làm.'],
          ['御社は 現場で 教えて くれると 聞きました。', 'おんしゃは げんばで おしえて くれると ききました。', 'Em nghe nói công ty dạy việc ngay tại hiện trường.'],
          ['御社は ベトナムにも 工場が あります。将来 役に 立ちたいです。', 'おんしゃは ベトナムにも こうじょうが あります。しょうらい やくに たちたいです。', 'Công ty có nhà máy ở Việt Nam. Sau này em muốn giúp được ở đó.']] },
        { t: 'Sau này muốn làm gì', o: [
          ['三年後、一人で 設計したいです。', 'さんねんご、ひとりで せっけいしたいです。', 'Ba năm nữa, em muốn tự thiết kế.'],
          ['五年後、現場を 任される 人に なりたいです。', 'ごねんご、げんばを まかされる ひとに なりたいです。', 'Năm năm nữa, em muốn là người được giao phụ trách hiện trường.'],
          ['五年後、新しい 人に 教えたいです。', 'ごねんご、あたらしい ひとに おしえたいです。', 'Năm năm nữa, em muốn chỉ việc cho người mới.']] }
      ], warn: 'Chọn câu nào thì phải kể tiếp được chuyện thật. Công ty chắc chắn sẽ hỏi thêm.' },
    { k: 'rec', key: 'rc13', h: 'Thu âm hai lần', p: 'Lần một cứ nói, sai cũng được. Nghe lại, sửa một điểm, rồi thu lần hai.', need: 'Bạn thu 2 lần và tự chấm nhé.', max: 60, priv: 'Bản thu chỉ nằm trên máy bạn. Rời màn này là mất, khóa học không gửi đi đâu.',
      chk: ['Nói được từ đầu đến cuối', 'Chào tươi, giọng vui ngay câu đầu', 'Câu cuối vẫn rõ, không nhỏ dần', 'Nói bằng lời của mình, không đọc giấy'],
      fix: ['Nói chậm lại, nghỉ một nhịp sau mỗi câu', 'Thuộc câu đầu và câu cuối', 'Nói to hơn một chút', 'Bỏ bớt một câu'], after: 'Khi tuyển sinh viên mới tốt nghiệp, 62,8% công ty Nhật nhìn vào nét tươi vui, cao nhất trong bảng (Mynavi, tính cho mọi ngành). Trước phỏng vấn, bạn thu như vậy mỗi ngày một lần.',
      sub: { k: 'askend', key: 'aq13', h: 'Công ty hỏi lại bạn', p: 'Cuối buổi phỏng vấn thường có câu này. Bạn chọn 1 câu để hỏi.', need: 'Bạn chọn 1 câu để hỏi công ty nhé.', lead: { ja: '何か 質問は ありますか。', yomi: 'なにか しつもんは ありますか。', vi: 'Bạn có câu hỏi nào không?' },
        /* ba điều chọn ở ga 4, đổi thành câu hỏi tiếng Nhật; hai điều về phí và số điện thoại thì hỏi đơn vị phái cử nên không có ở đây */
        card: { 0: ['勤務地は どこですか。', 'きんむちは どこですか。', 'Em sẽ làm ở đâu ạ?'], 1: ['毎日 どんな 仕事を しますか。', 'まいにち どんな しごとを しますか。', 'Mỗi ngày em sẽ làm việc gì ạ?'], 2: ['現場の 仕事は 何年ぐらいですか。', 'げんばの しごとは なんねんぐらいですか。', 'Em làm ở hiện trường khoảng mấy năm ạ?'], 3: ['基本給は いくらですか。', 'きほんきゅうは いくらですか。', 'Lương cơ bản là bao nhiêu ạ?', 1], 4: ['手取りは いくらですか。', 'てどりは いくらですか。', 'Tiền thật sự nhận về là bao nhiêu ạ?', 1], 6: ['契約に 期間は ありますか。', 'けいやくに きかんは ありますか。', 'Hợp đồng có thời hạn không ạ?'] },
        fc: 'Bạn chọn điều này ở ga 4, trước khi ký.', own: 'Câu này đi cùng điều quan trọng với bạn ở ga 6: ', pay: ' Đây là chuyện tiền, bạn nên hỏi sau một câu về công việc.',
        more: [{ ja: '入社までに、何を 勉強したら いいですか。', yomi: 'にゅうしゃまでに、なにを べんきょうしたら いいですか。', vi: 'Từ giờ đến lúc vào công ty, em nên học gì ạ?', w: 'Câu này cho thấy bạn muốn chuẩn bị. Câu trả lời cho bạn biết công ty cần gì nhất.' }],
        after: 'Nói “không có câu hỏi nào ạ” thì không sai, nhưng bạn mất dịp biết thêm về công ty.' },
      reads: [{ t: 'Ban đầu tiếng Nhật ít, vì sao vẫn được chọn?', i: 'sanpham', ia: 'Trong buổi phỏng vấn, ứng viên mở sản phẩm của mình trên máy tính cho Giám đốc xem', m: 1, p: [
        'Công ty web ANDCO ở Saga tuyển một kỹ sư người Kyrgyzstan. Lúc phỏng vấn, tiếng Nhật của anh ấy còn ít. Hồ sơ thì đã cho thấy tay nghề.',
        'Giám đốc Eguchi nói lý do chọn: qua cách trao đổi, ông thấy được sự chân thành. Ông tin người này sẽ lớn lên nếu công ty giúp.',
        'Vào làm rồi, hai bên nói chuyện qua tin nhắn và chia sẻ màn hình. Chỗ nào khó nói thì chỉ thẳng lên màn hình.',
        'Hồ sơ của bạn có thể nói thay phần tiếng Nhật còn thiếu, nếu trong đó có sản phẩm thật.'],
        q: 'Nếu chỉ được mang theo 1 thứ để cho công ty xem, bạn mang gì?', s: ['Cục Kinh tế Kyushu, 3/2023', 'https://www.kyushu.meti.go.jp/jirei/foreign_talent/20230317_hs_oss_prsnl.pdf'] }] },
  ],
  saved: [['pr13', 'Bài giới thiệu 60 giây'], ['rc13', 'Hai lần thu âm'], ['aq13', 'Câu sẽ hỏi công ty']],
  src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], CDKS_SRC.fast, CDKS_SRC.kyu, CDKS_SRC.dai]
};

(function () {
  var G = CDKS_GA;
  G.arr[10] = 'Nara có công trình gỗ lâu đời nhất thế giới. Ở đây bạn nghe các công ty nói họ cần gì ở kỹ sư.';
  G.arr[11] = 'Ở Kyoto, một kỹ sư công ty đã nhận giải Nobel. Ở đây bạn tập nghe việc bằng tiếng Nhật.';
  G.arr[12] = 'Tỉnh Mie có nhà máy làm bộ nhớ flash. Ở đây bạn tính điểm đậu N3 và chuẩn bị cho ngày nản.';
  G.arr[13] = 'Vùng Nagoya có Toyota và hãng làm ra mã QR. Ở đây bạn tập giới thiệu mình trong 60 giây.';
  G.parts[10] = [['Công ty nhìn vào đâu', 'Đoán số liệu, rồi đọc lời 3 công ty thật', 1, 2, 5], ['Bạn là Giám đốc', 'Ba ứng viên, ba câu hỏi, chọn một người', 3, 3, 3], ['Sau khi vào công ty', 'Năm 1, năm 3, năm 5 và về sau', 4, 5, 4]];
  G.parts[11] = [['Nghe rồi làm theo', 'Bốn tình huống trong ngành của bạn', 1, 1, 3], ['Từ trong nghề', 'Từ quen nhưng nghĩa khác', 2, 2, 3], ['Nhắc lại và hỏi lại', 'Rồi chọn việc cần tập trước', 3, 4, 3]];
  G.parts[12] = [['Điểm đậu N3', 'Ai đậu, ai trượt, và vì sao', 1, 1, 2], ['Lúc anh Thiệu muốn nghỉ', 'Clip hơn 3 phút', 2, 2, 4], ['Ngày nản của bạn', 'Mở lời nhắn ở ga 1, viết kế hoạch', 3, 4, 3]];
  G.parts[13] = [['Nói gì, bỏ gì', 'Vì sao trượt hai lần, và bỏ câu thừa', 1, 2, 4], ['Bài tiếng Nhật của bạn', 'Chọn từng câu, nghe thử', 3, 3, 3], ['Thu âm hai lần', 'Rồi chọn câu hỏi lại công ty', 4, 4, 4]];
  G.keep[10] = { k: ['Mỗi công ty nhìn một chỗ khác nhau. Bạn cần biết công ty đó đang thiếu gì.', 'Một chuyện thật có con số giúp bạn hơn nhiều tính từ như chăm chỉ, hòa đồng.', 'Vào công ty rồi thì yêu cầu còn tăng: tiếng Nhật, phối hợp, rồi giúp được người khác.'], do: 'Kể chuyện thật của bạn cho một người nghe, rồi hỏi: “Bạn nhớ được con số nào?”', eng: 'Ở chùa Horyu-ji, thợ chỉ thay phần gỗ đã hỏng và giữ phần còn tốt. Bạn cũng không cần đổi hết con người mình, chỉ cần sửa đúng chỗ còn thiếu.' };
  G.keep[11] = { k: ['Ở chỗ làm, hiểu đúng một câu quan trọng hơn biết nhiều câu.', 'JLPT không dạy từ trong nghề. Bạn phải tự ghi lại và hỏi.', 'Nhận việc xong thì nhắc lại con số, giờ và số lượng.'], do: 'Mỗi buổi học, dùng 〜で いいですか ít nhất một lần.', eng: 'Ông Tanaka trộn nhầm hai chất nhưng vẫn đo và ghi lại. Có nhầm lẫn thì kiểm tra và nói ra, đừng giấu đi.' };
  G.keep[12] = { k: ['Đậu N3 cần tổng 95 điểm, và mỗi phần từ 19 điểm.', 'Lúc khó, việc đầu tiên là nói với một người.', 'Kế hoạch cho ngày nản phải viết lúc mình còn khỏe.'], do: 'Gửi kế hoạch ngày nản cho người bạn đã ghi tên.', eng: 'Bộ nhớ flash ra đời năm 1987, đến 2025 thì xếp được 332 lớp. Kỹ sư thêm từng lớp một qua nhiều năm, và việc học của bạn cũng cần đều như vậy.' };
  G.keep[13] = { k: ['Sáu mươi giây đủ cho 4 ý: bạn là ai, đã làm gì, vì sao là công ty này, sau này muốn gì.', 'Câu nào ai cũng nói được thì bỏ.', 'Nghe lại giọng mình một lần có ích hơn đọc thầm nhiều lần.'], do: 'Thu âm mỗi ngày một lần trong 7 ngày, rồi so ngày 1 với ngày 7.', eng: 'Máy dệt của ông Toyoda tự dừng khi sợi đứt. Khi tập nói cũng vậy: vướng ở đâu thì dừng, sửa chỗ đó, rồi nói tiếp.' };
})();
