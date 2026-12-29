/* =========================================================
   CDKS · NỘI DUNG PHẦN 3 (content-p3.js): ga 10 đến 13. Nạp sau content-p2.js.
   Cùng quy tắc viết như content.js: nói thẳng, câu ngắn, không ẩn dụ, lựa chọn phải gần nhau.
   Người và công ty có trường u (link) là thật, câu tiếng Nhật chép nguyên văn từ bài gốc. Ba ứng viên ở ga 10 và bài nói mẫu ở ga 13 là giả định.
   ========================================================= */
var CDKS_SRC = {
  career: ['Career-tasu: khảo sát công ty về tuyển người nước ngoài, 12/2025', 'https://www.career-tasu.co.jp/wp/wp-content/uploads/2026/01/202512_kigyou-global-report.pdf'],
  stu: ['Career-tasu: khảo sát du học sinh tìm việc, 8/2025', 'https://www.career-tasu.co.jp/wp/wp-content/uploads/2025/09/gaikokujinryugakusei_202508.pdf'],
  toh: ['Cục Kinh tế Tohoku: tập chuyện người nước ngoài đi làm, 2025', 'https://www.tohoku.meti.go.jp/s_kokusai/topics/pdf/250414.pdf'],
  kyu: ['Cục Kinh tế Kyushu: tập chuyện công ty tuyển người nước ngoài, tháng 3/2023 (はじめての高度外国人材採用事例集)', 'https://www.kyushu.meti.go.jp/seisaku/kokusai/ryugakusei.html'],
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
    nige: ['逃げ', 'にげ', 'chạy trốn', 'ここに 逃げを 2ミリ 取って ください。', 'ここに にげを にミリ とって ください。', ['Chừa một khoảng hở 2 mm', 'Dời cả chi tiết đi 2 mm', 'Cắt bớt 2 mm ở mép'], 0, 'Nghĩa là chừa một khoảng hở để lúc lắp, hai phần không bị vướng vào nhau.', 'Ở đây, em lấy “chạy trốn” 2 mm nhé.'],
    yojo: ['養生', 'ようじょう', 'nghỉ ngơi, dưỡng sức', '作業の 前に、床を 養生して ください。', 'さぎょうの まえに、ゆかを ようじょうして ください。', ['Lau sạch sàn', 'Che phủ sàn để không bị trầy xước, dính bẩn', 'Kiểm tra xem sàn có bằng phẳng không'], 1, 'Khi nói về bê tông, từ này còn có nghĩa là giữ ẩm cho đến khi bê tông đủ cứng.', 'Trước khi làm, em cho sàn “dưỡng sức” nhé.'],
    utsu: ['打つ', 'うつ', 'đánh, gõ', '明日 コンクリートを 打ちます。', 'あした コンクリートを うちます。', ['Đục bê tông', 'Thử độ cứng của bê tông', 'Đổ bê tông'], 2, 'Nghe nhầm câu này là chuẩn bị sai cả vật liệu lẫn người làm.', 'Ngày mai mình “đánh” bê tông.'],
    asobi: ['遊び', 'あそび', 'chơi', 'この ハンドルは 遊びが 大きいです。', 'この ハンドルは あそびが おおきいです。', ['Tay quay này nhẹ quá', 'Tay quay này bị rơ nhiều', 'Tay quay này bị kẹt'], 1, 'Bị rơ nghĩa là xoay tay quay một đoạn rồi mà máy vẫn chưa chạy theo.', 'Tay quay này “chơi” nhiều quá.'],
    dan: ['段取り', 'だんどり', 'sắp xếp công việc', '次の 段取りに 30分 かかります。', 'つぎの だんどりに さんじゅっぷん かかります。', ['Họp chuẩn bị mất 30 phút', 'Gia công xong mất 30 phút', 'Thay dao, gá phôi cho mã hàng tiếp theo mất 30 phút'], 2, 'Ở xưởng gia công, từ này thường chỉ việc chuẩn bị máy cho mã hàng tiếp theo.', 'Phần “sắp xếp” tiếp theo mất 30 phút.'],
    otosu: ['落とす', 'おとす', 'làm rơi', '点検の 前に、電源を 落として ください。', 'てんけんの まえに、でんげんを おとして ください。', ['Tắt nguồn', 'Giảm điện áp', 'Tháo bộ nguồn xuống'], 0, 'Ai hiểu nhầm thành tháo bộ nguồn thì sẽ mở máy ra lúc vẫn còn điện.', 'Trước khi kiểm tra, em “làm rơi” nguồn điện nhé.'],
    tobu: ['飛ぶ', 'とぶ', 'bay', 'ヒューズが 飛びました。', 'ヒューズが とびました。', ['Cầu chì bị lỏng', 'Cầu chì bị đứt', 'Cầu chì bị mất'], 1, 'Còn dữ liệu mà “bay” thì có nghĩa là bị mất dữ liệu.', 'Cầu chì “bay” rồi.'],
    uku: ['浮く', 'うく', 'nổi lên', 'この 部品は 足が 浮いて います。', 'この ぶひんは あしが ういて います。', ['Chân linh kiện chưa chạm vào mạch', 'Chân linh kiện quá dài', 'Chân linh kiện bị gãy'], 0, 'Nếu chân linh kiện bị hở như vậy thì hàn xong, mạch vẫn không chạy.', 'Chân của linh kiện này đang “nổi lên”.'],
    hirou: ['拾う', 'ひろう', 'nhặt', '図面から バルブの 数を 拾って ください。', 'ずめんから バルブの かずを ひろって ください。', ['Đánh số van trên bản vẽ', 'Đi lấy số ghi trên từng cái van trong bản vẽ', 'Đếm số van trên bản vẽ để lập bảng'], 2, 'Đây là việc bóc tách khối lượng, kỹ sư mới hay được giao.', 'Em “nhặt” số van trong bản vẽ nhé.'],
    hiki: ['引き抜く', 'ひきぬく', 'rút, nhổ ra', '汚泥を 引き抜いて ください。', 'おでいを ひきぬいて ください。', ['Khuấy bùn trong bể', 'Hút bớt bùn ra khỏi bể', 'Lấy mẫu bùn'], 1, 'Hút thiếu hay hút thừa thì nước xử lý ra cũng không đạt.', 'Em “rút” bùn thải nhé.'],
    tachi: ['立ち上げる', 'たちあげる', 'dựng lên', '来週、新しい 設備を 立ち上げます。', 'らいしゅう、あたらしい せつびを たちあげます。', ['Lắp khung cho thiết bị mới', 'Giới thiệu thiết bị mới', 'Cho thiết bị mới chạy thử đến khi ổn định'], 2, 'Tuần đó thường bận nhất, vì lỗi nào cũng có thể xuất hiện.', 'Tuần sau, mình “dựng” thiết bị mới “lên”.'],
    furu: ['振る', 'ふる', 'vẫy, lắc', '温度を 振って、もう一度 測って ください。', 'おんどを ふって、もういちど はかって ください。', ['Đo lại ở nhiều mức nhiệt độ', 'Lắc mẫu rồi đo nhiệt độ', 'Hạ nhiệt độ rồi đo lại'], 0, '“Lắc” điều kiện nghĩa là thay đổi điều kiện từng chút một để so sánh kết quả.', 'Em “lắc” nhiệt độ rồi đo lại nhé.'],
    tataki: ['たたき台', 'たたきだい', 'cái bàn để đập', '明日までに たたき台を 作って ください。', 'あしたまでに たたきだいを つくって ください。', ['Bản hoàn chỉnh để nộp', 'Bản nháp để mọi người góp ý', 'Mẫu thử độ bền'], 1, 'Bản này chỉ cần làm nhanh và rõ ý là được. Bạn không cần đợi đến khi hoàn hảo rồi mới đưa.', 'Đến mai, em làm “cái bàn để đập” nhé.'],
    ochiru: ['落ちる', 'おちる', 'rơi', 'サーバーが 落ちました。', 'サーバーが おちました。', ['Máy chủ chạy chậm', 'Máy chủ bị rơi vỡ', 'Máy chủ ngừng chạy'], 2, 'Nghe câu này là phải đi kiểm tra ngay.', 'Máy chủ “rơi” rồi.'],
    tataku: ['叩く', 'たたく', 'gõ, đánh', 'この APIを 叩いて みて ください。', 'この エーピーアイを たたいて みて ください。', ['Gọi thử API này', 'Tìm lỗi của API này', 'Tắt API này'], 0, 'Còn “gõ” lệnh thì đúng là gõ lệnh trên bàn phím.', 'Em thử “gõ” API này xem.'],
    nage: ['投げる', 'なげる', 'ném', '確認の メールを 投げて おきます。', 'かくにんの メールを なげて おきます。', ['Xóa email xác nhận', 'Gửi email xác nhận trước', 'Chuyển email xác nhận cho người khác làm'], 1, 'Đây là cách nói thân mật giữa đồng nghiệp với nhau. Với khách hàng thì bạn dùng từ “gửi” (送ります).', 'Tôi “ném” email xác nhận trước.']
  };
  function g() { return [].map.call(arguments, function (k) { return W[k]; }); }
  return { xd: g('yojo', 'utsu', 'nige'), cd: g('utsu', 'yojo', 'nige'), ck: g('asobi', 'dan', 'nige'), dt: g('otosu', 'tobu', 'uku'), nh: g('hirou', 'nige', 'otosu'), mt: g('hiki', 'tachi', 'otosu'), rd: g('furu', 'tataki', 'tachi'), it: g('ochiru', 'tataku', 'nage') };
})();

/* ba tình huống nhận việc theo nơi làm việc, tình huống thứ tư dùng chung (ở ga 11); rp = câu nhắc lại để xác nhận */
var CDKS_EAR = (function () {
  function out(t, ja, yomi, vi, pic, no) { return { t: t, ja: ja + '黄色い 線の 外で 待って ください。', yomi: yomi + 'きいろい せんの そとで まって ください。', vi: vi + ' Bạn đợi ở bên ngoài vạch vàng nhé.', k: 'spot', pic: pic, q: 'Bạn bấm vào chỗ mà mình sẽ đứng.', a: 2, rp: 'Em đợi ở bên ngoài vạch vàng ạ.', no: [no + ' Bạn hỏi lại cho chắc nhé.', 'Bạn đang đứng ngay trên vạch rồi. Phải ra hẳn bên ngoài vạch vàng mới an toàn.'] }; }
  var no = 'Việc được nói trước chưa chắc đã phải làm trước. Bạn để ý chữ “trước khi” và chữ “xong thì” nhé.',
    mm = { t: 'Ghi kích thước', ja: '直径は 12.5ミリです。12.05では ありません。', yomi: 'ちょっけいは じゅうにてんごミリです。じゅうにてんぜろごでは ありません。', say: '直径は、じゅうに てん ご ミリです。じゅうに てん ぜろご では ありません。', vi: 'Đường kính là 12,5 mm nhé. Không phải 12,05 đâu.', k: 'num', u: 'mm', q: 'Bạn ghi số nào lên bản vẽ?', o: ['12,05', '12,5', '15,2', '12,15'], a: 1, rp: 'Đường kính 12,5 mm ạ.', no: 'Sai một chữ số là hỏng cả lô hàng. Không nhớ chắc thì bạn bấm “Hỏi lại” nhé.' },
    fix = { t: 'Bảo trì máy', ja: 'カバーを 開ける 前に、電源を 切って ください。電源を 切ってから、5分 待って ください。', yomi: 'カバーを あける まえに、でんげんを きって ください。でんげんを きってから、ごふん まって ください。', vi: 'Trước khi mở nắp, em tắt nguồn nhé. Tắt nguồn xong thì đợi 5 phút.', k: 'seq', q: 'Bạn bấm theo đúng thứ tự mình sẽ làm.', o: [['wrench', 'Mở nắp'], ['stop', 'Tắt nguồn'], ['calendar', 'Đợi 5 phút']], a: [1, 2, 0], rp: 'Em tắt nguồn, đợi 5 phút, rồi mới mở nắp ạ.', no: no },
    ct = [out('Đi qua chỗ có cần trục', 'クレーンが 動いて います。', 'クレーンが うごいて います。', 'Cần trục đang chạy.', 'crane', 'Cần trục đang chạy ở chỗ này.'),
      { t: 'Buộc thép', ja: '鉄筋の 間は 150ミリです。115では ありません。', yomi: 'てっきんの あいだは ひゃくごじゅうミリです。ひゃくじゅうごでは ありません。', vi: 'Khoảng cách giữa các thanh thép là 150 mm nhé. Không phải 115 đâu.', k: 'num', u: 'mm', q: 'Bạn ghi số nào vào sổ?', o: ['115', '105', '150', '155'], a: 2, rp: 'Khoảng cách 150 mm ạ.', no: 'Sai số này thì phải buộc lại cả mảng thép. Không nhớ chắc thì bạn bấm “Hỏi lại” nhé.' },
      { t: 'Trước khi lên giàn giáo', ja: '足場に 上がる 前に、ヘルメットを かぶって ください。かぶってから、手すりを 確認して ください。', yomi: 'あしばに あがる まえに、ヘルメットを かぶって ください。かぶってから、てすりを かくにんして ください。', vi: 'Trước khi lên giàn giáo, em đội mũ nhé. Đội mũ xong thì kiểm tra tay vịn.', k: 'seq', q: 'Bạn bấm theo đúng thứ tự mình sẽ làm.', o: [['crane', 'Lên giàn giáo'], ['shield', 'Đội mũ'], ['magnify', 'Kiểm tra tay vịn']], a: [1, 2, 0], rp: 'Em đội mũ, kiểm tra tay vịn, rồi mới lên giàn giáo ạ.', no: no }],
    xg = [out('Đi vào khu có robot', 'ロボットが 動いて います。', 'ロボットが うごいて います。', 'Robot đang chạy.', 'robot', 'Khu này robot đang chạy.'), mm, fix],
    dt = [out('Đứng trước tủ điện', 'この 盤は 電気が 入って います。', 'この ばんは でんきが はいって います。', 'Tủ này đang có điện.', 'chip', 'Chỗ này đang có điện.'), mm, fix],
    nm = [out('Vào phòng máy bơm', 'ポンプが 動いて います。', 'ポンプが うごいて います。', 'Máy bơm đang chạy.', 'water', 'Máy bơm đang chạy ở chỗ này.'), mm,
      { t: 'Kiểm tra đường ống', ja: 'バルブを 開ける 前に、ポンプを 止めて ください。ポンプを 止めてから、3分 待って ください。', yomi: 'バルブを あける まえに、ポンプを とめて ください。ポンプを とめてから、さんぷん まって ください。', vi: 'Trước khi mở van, em tắt bơm nhé. Tắt bơm xong thì đợi 3 phút.', k: 'seq', q: 'Bạn bấm theo đúng thứ tự mình sẽ làm.', o: [['water', 'Mở van'], ['stop', 'Tắt bơm'], ['calendar', 'Đợi 3 phút']], a: [1, 2, 0], rp: 'Em tắt bơm, đợi 3 phút, rồi mới mở van ạ.', no: no }],
    it = [{ t: 'Chạy thử chương trình', ja: 'この プログラムは、本番では なくて、テスト環境で 動かして ください。', yomi: 'この プログラムは、ほんばんでは なくて、テストかんきょうで うごかして ください。', vi: 'Chương trình này, em chạy trên máy chủ thử nhé, không chạy trên máy chủ thật.', k: 'num', u: '', q: 'Bạn chạy chương trình ở đâu?', o: ['Máy chủ thật', 'Máy chủ thử'], a: 1, rp: 'Em chỉ chạy trên máy chủ thử ạ.', no: 'Máy chủ thật là máy mà khách hàng đang dùng. Bạn hỏi lại cho chắc nhé.' },
      { t: 'Cài phiên bản mới', ja: 'バージョンは 2.10です。2.1では ありません。', yomi: 'バージョンは にいてんいちぜろです。にいてんいちでは ありません。', say: 'バージョンは、にい てん いち ぜろ です。にい てん いち では ありません。', vi: 'Phiên bản là 2.10 nhé. Không phải 2.1 đâu.', k: 'num', u: '', q: 'Bạn cài phiên bản nào?', o: ['2.1', '2.01', '2.10', '2.11'], a: 2, rp: 'Phiên bản 2.10 ạ, hai chấm mười.', no: '2.1 và 2.10 là hai phiên bản khác nhau. Bạn hỏi lại cho chắc nhé.' },
      { t: 'Cập nhật máy chủ', ja: 'サーバーを 更新する 前に、バックアップを 取って ください。取ってから、みんなに 知らせて ください。', yomi: 'サーバーを こうしんする まえに、バックアップを とって ください。とってから、みんなに しらせて ください。', vi: 'Trước khi cập nhật máy chủ, em sao lưu nhé. Sao lưu xong thì báo cho mọi người.', k: 'seq', q: 'Bạn bấm theo đúng thứ tự mình sẽ làm.', o: [['swap', 'Cập nhật'], ['docok', 'Sao lưu'], ['phone', 'Báo cho mọi người']], a: [1, 2, 0], rp: 'Em sao lưu, báo cho mọi người, rồi mới cập nhật máy chủ ạ.', no: no }];
  return { xd: ct, cd: ct, ck: xg, rd: xg, dt: dt, nh: nm, mt: nm, it: it };
})();

/* ===================== 10 · Khó ===================== */
CDKS_ACTS[10] = {
  t: 'Công ty cần gì ở kỹ sư?', sub: 'Nghe các công ty và kỹ sư thật chia sẻ, rồi thử làm Giám đốc đi tuyển người', min: 12, lv: 'Khó',
  steps: [
    { k: 'guess5', key: 'g10', h: 'Khi tuyển kỹ sư, công ty tìm điều gì?', p: 'Trong một khảo sát, mỗi công ty được chọn tối đa 3 điều. Bạn đoán rồi bấm lần lượt, từ điều được nhiều công ty chọn nhất đến ít nhất nhé.', need: 'Bạn xếp đủ 5 điều rồi bấm Xem kết quả nhé.', max: 60, ord: [3, 2, 4, 0, 1],
      items: [['jp', 'Tiếng Nhật', 51.5, '日本語力'], ['talk', 'Khả năng giao tiếp', 48.5, 'コミュニケーション能力'], ['team', 'Phối hợp với người khác', 35.9, '協調性'], ['blueprint', 'Kiến thức chuyên môn', 35, '専門知識'], ['cap', 'Kiến thức nền', 19.4, '基礎学力']],
      after: 'Cả ba điều đứng đầu đều là về làm chung với người khác, nên chỉ giỏi chuyên môn thôi thì chưa đủ.',
      cmp: { t: 'Còn du học sinh thì muốn công ty nhìn vào điểm nào của mình?', p: '37,8% chọn nhiệt huyết. Nhưng trong 6 điều mà công ty chọn nhiều nhất khi tuyển kỹ sư lại không có điều này.' },
      src: 'Số liệu lấy từ hai khảo sát của Career-tasu: khảo sát 487 công ty lớn ở Nhật, tháng 12/2025, phần tuyển người ngành kỹ thuật; và khảo sát 283 du học sinh, tháng 6–7/2025.' },
    { k: 'panel', key: 'pn10', h: 'Nghe từng công ty nói', p: 'Bạn đọc lời của 3 công ty, rồi chọn xem mỗi công ty để ý điều gì trước nhất.', need: 'Bạn đọc đủ 3 công ty, chọn công ty khó nhất với mình và viết 1 câu nhé.', min: 3,
      tags: [['jp', 'Tiếng Nhật', 'jp'], ['td', 'Thái độ, tính cách', 'smile'], ['cm', 'Chuyên môn', 'blueprint']],
      who: [
        { n: 'Ông Takano', jn: '髙野剛', r: 'Chủ tịch xưởng kết cấu thép Takano Tekko, Miyagi', pic: 'crane', t: 'td', ja: '言葉よりも表情や振る舞いを見て、誠実さが感じられる人を採用するようにしています。', vi: 'Tôi để ý nét mặt và cách cư xử nhiều hơn là lời nói. Tôi chọn người cho tôi thấy được sự chân thành.', w: 'Ông kể rằng ai đi phỏng vấn cũng nói “có chuyện gì em cũng sẽ cố gắng”, nên nghe câu đó, ông không biết nên chọn ai.', s: 'toh' },
        { n: 'Ông Hanaoka', jn: '花岡善仁', r: 'Quản lý phòng Tổng vụ công ty tái chế Seinan Shoji, Aomori', pic: 'factory', t: 'jp', ja: '仕事に支障のないレベルの日本語ができるのが望ましいです。', vi: 'Chúng tôi cần người có tiếng Nhật đủ để làm việc không bị vướng.', w: 'Trong công ty không có ai giỏi ngoại ngữ để giúp bạn.', s: 'toh' },
        { n: 'Công ty Samson', jn: 'サムソン', r: 'Làm nồi hơi và máy chế biến thực phẩm, Kagawa', pic: 'gear', t: 'cm', ja: '研究活動や専門分野への取り組み姿勢、日本で働くことへの意欲を直接確認できたこと', vi: 'Chúng tôi quyết định tuyển vì đã được xem tận mắt bạn ấy làm nghiên cứu, làm chuyên môn, và thấy bạn ấy thật sự muốn làm việc ở Nhật.', w: 'Người được tuyển là một du học sinh, do phòng nghiên cứu ở trường đại học giới thiệu cho công ty.', s: 'shi2' },
        { n: 'Ông Kaneko', jn: '金子昌弘', r: 'Giám đốc công ty phần mềm MSI, Yamagata', pic: 'code', t: 'td', ja: '国を超え、言葉や文化、宗教の壁を乗り越え、日本で働きたいという人たちは、得てしてモチベーションが高く、チャレンジ精神が旺盛だからです。', vi: 'Vì những người chịu vượt qua khác biệt về ngôn ngữ, văn hóa, tôn giáo để sang Nhật làm việc thường rất có động lực, và không ngại thử việc khó.', w: 'Ông thấy nhân viên trẻ trong công ty chỉ thích ổn định, ngại thử cái mới. Vì vậy, ông tuyển thêm kỹ sư nước ngoài.', s: 'toh' },
        { n: 'Xưởng đóng tàu Asakawa', jn: '浅川造船', r: 'Đóng tàu, Ehime', pic: 'bridge', t: 'jp', ja: '一定水準の日本語能力が不可欠である。', vi: 'Bắt buộc phải có tiếng Nhật ở một mức nhất định.', w: 'Trước đây, có người vì tiếng Nhật chưa đủ nên không quen được việc, và phải chuyển sang chỗ khác.', s: 'shi1' },
        { n: 'Ông Hirata', jn: '平田竜一', r: 'Phụ trách nhân sự hãng máy bơm Nikuni Asahi, vùng Tohoku', pic: 'robot', t: 'cm', ja: 'AI・IoT技術、生産技術の知識のスキルがあり、即戦力になる人材', vi: 'Chúng tôi cần người có kiến thức về AI, IoT, kỹ thuật sản xuất, và làm được việc ngay.', w: 'Công ty đang chuyển sang nhà máy thông minh nên cần đúng những kỹ năng này.', s: 'toh' }
      ],
      q: 'Với bạn, công ty nào khó thuyết phục nhất?', wl: 'Bạn cần chuẩn bị gì để công ty đó tin tưởng mình?', ph: 'Ví dụ: Mình sẽ mang theo ảnh đồ án và một bản vẽ do mình tự làm.',
      after: 'Cùng là tuyển kỹ sư, nhưng mỗi công ty lại để ý một điều khác nhau. Vì vậy, trước khi phỏng vấn, bạn hãy tìm hiểu xem công ty đó đang cần gì.' },
    { k: 'boss3', key: 'boss10', h: 'Nếu bạn là Giám đốc', p: 'Bạn là Giám đốc một xưởng gia công linh kiện có 40 người. Bạn cần tuyển 1 kỹ sư: năm đầu làm ở xưởng, sau đó chuyển sang phòng kỹ thuật, và 5 năm nữa có thể hướng dẫn người mới.', need: 'Bạn hỏi đủ 3 câu, chọn 1 người và viết lý do nhé.', note: 'Ba ứng viên này do khóa học nghĩ ra. Còn câu hỏi về thời gian ở Nhật và về bộ phận làm việc là hai câu mà công ty Nhật hay hỏi thật, theo sách hướng dẫn của JASSO, tổ chức hỗ trợ sinh viên của Nhật.', max: 3,
      who: [
        { n: 'Lâm', fc: { hair: 'short', q: 'work', c: '#4472D6', k: '#E2B186' }, c: '#2C5BC4', f: ['27 tuổi', 'Cơ khí', 'N4', '3 năm kiểm tra hàng ở xưởng'] },
        { n: 'Vy', fc: { hair: 'long', q: 'shirt', c: '#7A55D3', bg: '#EEE8FB' }, c: '#7A55D3', f: ['23 tuổi', 'Cơ khí', 'N4', 'Đồ án: tự làm máy đo'] },
        { n: 'Tuấn', fc: { hair: 'side', gl: 1, q: 'suit', c: '#2B3A6B', tie: '#1E9E5A', bg: '#E3F1EA' }, c: '#1E9E5A', f: ['26 tuổi', 'Cơ khí', 'N2', '2 năm làm phiên dịch ở nhà máy'] }
      ],
      qs: [
        { q: 'Em kể về một lần mình làm sai đi.', a: ['Có lần em bỏ sót 1 lô hàng lỗi. Em báo ngay và thêm một bước kiểm tra nữa.', 'Máy đo em làm bị lệch 0,2 mm. Em tự mò 3 tuần mới tìm ra lỗi, không hỏi ai cả.', 'Có lần em dịch nhầm một con số. Từ đó, lúc nào em cũng đọc lại số để kiểm tra.'], w: 'Nghe câu trả lời này, bạn biết khi có lỗi thì người đó sẽ báo sớm hay giấu đi.' },
        { q: 'Em định làm việc ở Nhật bao lâu?', a: ['Em chưa định ngày về. Em nghỉ chỗ trước vì ở đó không được học thêm gì.', 'Ít nhất 5 năm ạ. Em muốn tự mình làm xong một chiếc máy.', 'Em muốn ở lâu dài, nếu được làm kỹ thuật chứ không chỉ đi dịch.'], w: 'Nghe câu trả lời này, bạn biết người đó cần gì thì mới gắn bó lâu dài.' },
        { q: 'Nếu chưa được vào phòng kỹ thuật ngay thì em thấy thế nào?', a: ['Em quen làm ở xưởng rồi ạ. Nhưng em muốn biết khi nào thì mình được chuyển.', 'Em chưa đứng máy bao giờ, nên em cũng muốn học ở xưởng trước.', 'Em làm được ạ, nhưng lâu rồi em không cầm dụng cụ.'], w: 'Nghe câu trả lời này, bạn biết người đó có hiểu năm đầu mình sẽ làm gì hay không.' },
        { q: 'Khi không hiểu lời cấp trên, em làm gì?', a: ['Em hỏi lại ngay, rồi vẽ ra giấy để xác nhận.', 'Em về tra từ điển, hôm sau mới hỏi ạ.', 'Em nhắc lại bằng cách nói của mình để xem có đúng không.'], w: 'Ở xưởng, chỉ hiểu nhầm một câu là có thể hỏng cả lô hàng.' },
        { q: 'Em học tiếng Nhật thế nào?', a: ['Mỗi ngày em học 1 tiếng, tuần nào bận thì nghỉ ạ.', 'Mỗi ngày em học 3 tiếng. Em vừa thi thử N3 được 101 điểm.', 'Em đậu N2 rồi, giờ em đang học từ chuyên ngành.'], w: 'Hôm nay, Lâm và Vy đều ở mức N4, nhưng 1 năm nữa hai bạn có thể đã khác nhau rất nhiều.' },
        { q: 'Năm năm nữa em muốn làm gì?', a: ['Em muốn làm trưởng nhóm. Em từng hướng dẫn 2 người mới rồi ạ.', 'Em muốn tự mình thiết kế một chiếc máy.', 'Em muốn làm công việc kết nối giữa công ty Nhật và nhà máy ở Việt Nam.'], w: 'Bạn đang cần một người mà 5 năm nữa có thể hướng dẫn được người mới.' }
      ],
      end: [
        ['Ngay từ tháng đầu, Lâm đã làm chắc việc ở xưởng.', 'Đến năm 3, Lâm vẫn chưa có N3. Nếu không được học thêm, Lâm có thể nghỉ việc.'],
        ['Vy đậu N3 ngay trong năm đầu, đến năm 3 thì tự thiết kế được đồ gá.', 'Năm đầu, Vy hay để lâu mới hỏi nên có lỗi kéo dài. Đến năm 5, Vy vẫn chưa thích hướng dẫn người khác.'],
        ['Tuấn nói chuyện được với mọi phòng ban, và hướng dẫn người mới rất tốt.', 'Tuấn phải mất 2 năm để học lại tay nghề. Công ty lại hay nhờ Tuấn đi dịch, nên lâu dần Tuấn sẽ chán.']
      ],
      ph: 'Ví dụ: Mình chọn bạn này vì khi có lỗi, bạn ấy báo sớm. Còn tiếng Nhật thì công ty dạy thêm được.', after: 'Ai cũng có điểm yếu. Khi phỏng vấn, bạn cứ nói thật điểm yếu của mình và cách mình đang khắc phục.' },
    { k: 'later', key: 'lt10', h: 'Vào công ty rồi thì cần những gì?', p: 'Càng về sau, công ty càng cần ở bạn những điều khác. Bạn đi qua 4 mốc thời gian để xem nhé.', need: 'Bạn đi hết cả 4 mốc nhé.',
      st: [
        { y: 'Năm 1', t: 'Tiếng Nhật phải giỏi lên', k: 'num', q: 'Lúc tuyển kỹ sư, 33% công ty yêu cầu tiếng Nhật thương mại từ cao cấp trở lên. Vậy sau khi vào làm, có bao nhiêu phần trăm công ty yêu cầu mức đó?', a: 63.1, b: 33, n: [45, 63, 80], s: 'career', w: 'Gần gấp đôi. Nghĩa là sau khi bạn đậu phỏng vấn, công ty vẫn mong bạn học tiếng Nhật tiếp.',
          p: ['Hai kỹ sư người Việt ở Takarada Densan, Shikoku', 'Hai bạn vào làm khi mới có N4. Đến nay, công ty vẫn phải dùng ứng dụng dịch để giải thích bản vẽ cho hai bạn.', 'shi1'] },
        { y: 'Năm 3', t: 'Phối hợp được với người khác', k: 'two', q: 'Theo các công ty đang có nhân viên nước ngoài, vấn đề nào hay gặp hơn?', o: [['Nói chuyện bằng tiếng Nhật trong công ty', 58.4], ['Nói chuyện bằng tiếng Nhật với khách hàng', 35.3]], a: 0, s: 'career', w: 'Khó nhất lại là chuyện trong công ty: nhận việc, báo cáo công việc và hỏi lại.',
          p: ['Anh Nguyễn Hữu Trọng (グェン・ヒュー・チョン), vẽ CAD ở Takano Tekko từ năm 2023', 'Anh từng là thực tập sinh, sau đó quay lại Nhật làm kỹ sư. Anh sắp thi N2 để có thể họp với người phụ trách công trường và với thợ.', 'toh'] },
        { y: 'Năm 5', t: 'Có chứng chỉ và tự phụ trách công việc', k: 'two', q: 'Trong ngành xây dựng, muốn phụ trách công trình lớn thì kỹ sư phải có chứng chỉ quản lý thi công cấp 1 (施工管理, せこうかんり). Ngoài kiến thức chuyên môn, bạn còn cần gì để thi đậu?', o: [['Tiếng Nhật, vì phải viết bài thi bằng tiếng Nhật', 0], ['Thêm một bằng đại học ở Nhật', 0]], a: 0, s: 'shim', w: 'Công ty điện Shimane Denko cũng nói: muốn có chứng chỉ cấp 1 thì bắt buộc phải giỏi tiếng Nhật.',
          p: ['Anh Trần Đình Quý (チャン・ディン・クイ), 30 tuổi, Gifu', 'Anh đậu cấp 1 ngay lần thi đầu tiên, và đang phụ trách một công trình của tỉnh với hàng chục người. Giám đốc nói: “Công việc này đến người Nhật còn thấy căng thẳng, vậy mà anh ấy làm rất tốt.”', 'hata'] },
        { y: 'Năm 7 trở đi', t: 'Lên quản lý, hoặc đi sâu vào chuyên môn', k: 'dir', q: 'Một khảo sát hỏi 6.116 công ty: khi nhân viên đã vững việc, công ty muốn họ đi tiếp hướng nào? Mỗi công ty được chọn nhiều hướng. Còn bạn, bạn muốn đi hướng nào?', o: [['Lên quản lý', 59.6, 'team'], ['Đi sâu vào chuyên môn', 54.3, 'cad']], s: 'jil', w: 'Công ty cần cả hai, nên bạn cứ chọn hướng hợp với mình.',
          p: ['Kỹ sư nước ngoài ở Samson, Kagawa', 'Công ty cho biết, một kỹ sư họ tuyển từ đợt đầu tiên nay đã có cấp dưới là người Nhật.', 'shi2'] }
      ], after: 'Lúc phỏng vấn, công ty xem bạn có học tiếp được không. Những năm sau, họ xem bạn có giúp được người khác không.' },
    { k: 'proof', key: 'ev10', h: 'Bạn có gì để công ty tin mình?', p: 'Kể một chuyện có thật thì công ty dễ tin hơn là nói “em chăm chỉ”. Bạn tự đánh giá xem với mỗi điều dưới đây, mình đã có chuyện để kể chưa.', need: 'Bạn đánh giá đủ 5 điều và viết 1 câu chuyện thật nhé.',
      items: [['jp', 'Tiếng Nhật', 'Điểm thi thử, số giờ học mỗi tuần'], ['talk', 'Giao tiếp', 'Một lần bạn giải thích cho người khác hiểu'], ['team', 'Phối hợp với người khác', 'Một việc cả nhóm cùng làm xong, và phần bạn đã làm'], ['blueprint', 'Chuyên môn', 'Bản vẽ, sản phẩm hoặc đồ án có con số cụ thể'], ['shield', 'Kiên trì đến cùng', 'Một việc khó mà bạn đã làm hơn 6 tháng']],
      lv: ['Chưa có', 'Có, nhưng chưa biết kể', 'Có chuyện thật để kể'], l: 'Bạn viết 1 câu chuyện thật, có con số', ph: 'Ví dụ: Nhóm em có 4 người, cùng làm một chiếc máy phân loại. Em phụ trách phần cảm biến. Trong 5 tuần, em giảm được tỷ lệ sai từ 12% xuống 3%.', after: 'Đến ga 13, bạn sẽ dùng câu chuyện này để giới thiệu bản thân.',
      word: { ja: '即戦力', yomi: 'そくせんりょく', vi: 'người vào là làm được việc ngay', note: 'Bạn hay gặp từ này trong tin tuyển người đã có kinh nghiệm. Còn trong tin tuyển người mới, công ty thường ghi là sẽ đào tạo.' },
      reads: [
        { t: 'Vì sao có người nghỉ việc sớm?', ch: { t: 'Lý do nghỉ việc sớm', u: 'Cứ 100 người thì có bao nhiêu người chọn', r: [['Không hài lòng với cách cấp trên quản lý và chỉ dẫn', 42, 1], ['Công việc được giao khác với những gì mình nghĩ', 34, 1], ['Lương', 31], ['Quan hệ với đồng nghiệp', 31]], k: 'Điều bạn hỏi được trước khi ký', n: 'Daijob hỏi 131 người nước ngoài từng nghỉ việc sớm ở Nhật, năm 2021. Mỗi người được chọn nhiều lý do nên cộng lại hơn 100.' }, m: 2, p: [
          'Lương chưa phải là lý do được chọn nhiều nhất. Nhiều người hơn nói đến cách cấp trên chỉ dẫn, và công việc khác với những gì mình nghĩ.',
          'Các công ty cũng nhận ra điều này. Trong một khảo sát tháng 12/2025, 20,1% công ty nói rằng hướng đi mà nhân viên mong muốn khác với hướng mà công ty nghĩ.',
          'Trong bốn lý do trên, có hai điều bạn hỏi được ngay từ trước khi ký: ai sẽ chỉ việc cho mình, và năm đầu mình làm việc gì cụ thể.'],
          q: 'Trong bốn lý do đó, lý do nào dễ khiến bạn muốn nghỉ việc nhất?', s: ['Daijob: khảo sát tháng 8/2021', 'https://www.daijob.com/uploads/pdfs/a4ebf7-7d94-4f3ea.pdf'] },
        { t: 'Công ty có 8 người nước ngoài, đến nay chưa ai nghỉ', i: 'giunguoi', ia: 'Phòng thiết kế gọi video với một người ở nhà cùng con nhỏ và một người đang về nước', m: 2, p: [
          'Hãng Makita ở tỉnh Kagawa làm động cơ diesel cho tàu thủy. Công ty có 8 nhân viên nước ngoài, trong đó 7 người làm ở phòng thiết kế. Có một kỹ sư người Việt vào công ty năm 2019, có N1, đang làm thiết kế máy.',
          'Đến nay chưa có ai nghỉ việc. Có người kết hôn, sinh con, nghỉ thai sản xong lại quay về làm tiếp. Có người về nước một tuần mà vẫn làm việc từ xa được.',
          'Tuy vậy, công ty vẫn nói thật là họ có một nỗi lo: “Biết đâu một ngày nào đó họ về nước.” Vì thế, công ty chưa biết nên sắp xếp công việc lâu dài cho các bạn ấy thế nào.',
          'Nếu bạn đã biết mình muốn ở lại bao lâu, hãy nói rõ với công ty, như vậy tốt cho cả hai bên. Bạn có thể dùng kế hoạch 5 năm đã làm ở ga 8 để nói chuyện này.'],
          q: 'Nếu công ty hỏi “em định ở Nhật bao lâu?”, bạn sẽ trả lời thế nào?', s: ['Cục Kinh tế Shikoku: báo cáo 2026, phần 2', 'https://www.shikoku.meti.go.jp/03_sesakudocs/0101_jinzai/pdf/highly_skilled_foreign_report2026_2.pdf'] }
      ] }
  ],
  saved: [['pn10', 'Công ty khó thuyết phục nhất'], ['boss10', 'Người bạn chọn khi làm Giám đốc'], ['lt10', 'Hướng đi từ năm thứ 7'], ['ev10', 'Câu chuyện thật của bạn']],
  src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], CDKS_SRC.career, CDKS_SRC.stu, CDKS_SRC.jil, CDKS_SRC.toh, CDKS_SRC.shi1, CDKS_SRC.shi2, CDKS_SRC.shim, CDKS_SRC.gifu, CDKS_SRC.hata, CDKS_SRC.dai]
};

/* ===================== 11 · Vừa ===================== */
CDKS_ACTS[11] = {
  t: 'Kỹ sư dùng tiếng Nhật vào việc gì?', sub: 'Nhận việc rồi làm theo, đoán từ chuyên môn, tập nhắc lại để xác nhận', min: 9, lv: 'Vừa',
  steps: [
    { k: 'ear', key: 'ear11', ph: 'robot', h: 'Nhận việc rồi làm theo', p: 'Có bốn tình huống trong ngành của bạn. Lời giao việc chỉ hiện một lần. Quên thì bạn cứ bấm “Hỏi lại” nhé.', need: 'Bạn làm đủ cả 4 tình huống nhé.',
      items: [
        { t: 'Cấp trên giao thêm việc', ja: 'この 図面、今日中に お願い できますか。', yomi: 'この ずめん、きょうじゅうに おねがい できますか。', vi: 'Bản vẽ này, em làm xong giúp tôi trong hôm nay được không?', k: 'rep', q: 'Bạn đang làm dở một bản vẽ khác, đến tối mới xong. Bạn sẽ trả lời thế nào?', a: 2,
          o: [['はい、がんばります。', 'Dạ vâng, em sẽ cố gắng.', 'Nghe vậy, cấp trên sẽ hiểu là hôm nay bạn làm xong. Đến tối mà vẫn chưa xong thì đã muộn để nhờ người khác.'], ['すみません、今日は できません。', 'Em xin lỗi, hôm nay em không làm được ạ.', 'Câu này đúng và lịch sự. Nhưng cấp trên vẫn chưa biết vì sao bạn không làm được, và khi nào thì có bản vẽ.'], ['今 別の 図面を して います。明日の 朝でも いいですか。', 'Em đang làm bản vẽ khác. Sáng mai em làm có được không ạ?', 'Câu này có lý do và có thời gian cụ thể, nên cấp trên quyết định được ngay.']] }
      ], after: 'Ở chỗ làm, lời giao việc thường chỉ nói một lần. Không nhớ chắc con số hay thứ tự thì bạn hỏi lại ngay. Hỏi lại mất vài giây, làm sai rồi sửa mới mất nhiều thời gian.' },
    { k: 'jarg', key: 'jg11', h: 'Từ quen mà nghĩa lạ', p: 'Ba từ này bình thường rất dễ hiểu, nhưng ở chỗ làm lại có nghĩa khác. Mỗi câu dưới đây được dịch từng chữ, bạn đoán xem cấp trên muốn nói gì nhé.', need: 'Bạn đoán đủ 3 từ nhé.', after: 'Cả ba từ này đều có nghĩa riêng trong ngành của bạn.',
      sub: { k: 'quiz', key: 'q112', h: 'Có N2 rồi mà vẫn hiểu nhầm', p: 'Hãng bánh Ichioka Seika ở tỉnh Tokushima kể về một nhân viên nước ngoài đã có N2. “Đánh kem tám phần” (八分立て) nghĩa là đánh kem đến khoảng 80%, nhưng rất dễ hiểu nhầm thành đánh kem trong 8 phút.', q: 'Vì sao đã có N2 mà vẫn hiểu nhầm?', need: 'Bạn chọn 1 câu nhé.',
      opts: [
        { t: 'Vì người Nhật ở xưởng nói nhanh quá.', w: 'Có nói chậm lại thì câu này vẫn dễ hiểu nhầm. Công ty cho biết ngay cả người Nhật với nhau cũng khó nói cho thật rõ.' },
        { t: 'Vì đây là cách nói riêng trong nghề, sách luyện thi không dạy.', ok: 1, w: 'Trong tiếng Nhật, “8 phút” và “8 phần 10” viết giống hệt nhau (八分). Chỉ người trong nghề mới biết đang nói theo nghĩa nào.' },
        { t: 'Vì N2 chưa đủ, phải có N1 mới làm được.', w: 'Đề thi N1 cũng không có những từ chuyên môn này. Người có N1 vẫn phải vào làm rồi mới học được.' }
      ], after: 'JLPT giúp bạn có nền tảng. Còn từ chuyên môn thì bạn ghi vào sổ, và hỏi lại: “Từ này nghĩa là gì ạ?” (どういう 意味ですか。)' } },
    { k: 'echo', key: 'ec11', h: 'Nhắc lại để chắc là mình hiểu đúng', p: 'Ở công ty Nhật, khi được giao việc, người ta hay nhắc lại lời vừa nghe để xác nhận (復唱). Bạn ghép thành câu nhắc lại nhé.', need: 'Bạn nhắc lại đúng cả 2 lần nhé.',
      items: [
        { ja: 'A3の 図面を、3時までに、2枚 印刷して ください。', yomi: 'エーさんの ずめんを、さんじまでに、にまい いんさつして ください。', say: 'エーさんの図面を、3時までに、2枚、印刷してください。', vi: 'In giúp tôi bản vẽ cỡ A3, 2 bản, trước 3 giờ nhé.',
          v: [['Bản vẽ cỡ A3', 'Bản vẽ cỡ A13', 'Bản vẽ cỡ B3'], ['3 bản', '2 bản'], ['trước 2 giờ', 'trước 3 giờ', 'từ 3 giờ']], ve: ', đúng không ạ?',
          p: [['A3の 図面を', 'A13の 図面を', 'B3の 図面を'], ['3枚', '2枚'], ['2時までに', '3時までに', '3時から']], a: [0, 1, 1], end: 'ですね。', ok: 'はい、お願いします。', okv: 'Đúng rồi, nhờ em nhé.' },
        { ja: '例の データ、早めに 送って ください。', yomi: 'れいの データ、はやめに おくって ください。', vi: 'Cái dữ liệu hôm trước ấy, em gửi sớm giúp tôi nhé.',
          v: [['Dữ liệu hôm trước ạ.', 'Dạ, em hiểu rồi ạ.', 'Có phải dữ liệu kiểm tra hôm qua không ạ?'], ['Em sẽ gửi sớm ạ.', 'Em gửi trước 5 giờ hôm nay được không ạ?', 'Lúc nào đó em sẽ gửi ạ.']], ve: '',
          p: [['例の データですね。', 'はい、わかりました。', '例の データは、昨日の 検査データですか。'], ['早めに 送ります。', '今日の 5時までで いいですか。', 'いつか 送ります。']], a: [2, 1], end: '', ok: 'はい、昨日のです。5時で いいですよ。', okv: 'Ừ, dữ liệu hôm qua đấy. 5 giờ gửi là được.', no: 'Câu này lịch sự, nhưng bạn vẫn chưa biết là dữ liệu nào và phải gửi lúc mấy giờ. Bạn chọn câu hỏi rõ được cả hai điều đó nhé.' }
      ], after: 'Lần đầu, bạn nhắc lại con số. Lần thứ hai, lời giao việc chưa rõ nên bạn hỏi lại bằng câu có sẵn đáp án. Nhờ vậy, người kia chỉ cần trả lời “đúng rồi” hoặc “không phải”.',
      word: { ja: '復唱', yomi: 'ふくしょう', vi: 'nhắc lại lời vừa nghe', note: 'Có hai mẫu câu dễ nhớ: “… đúng không ạ?” (〜ですね。) và “… được không ạ?” (〜で いいですか。)' } },
    { k: 'radar', key: 'jp11', h: 'Bạn còn yếu ở chỗ nào?', p: 'Đây là năm việc mà ngày nào kỹ sư cũng phải dùng tiếng Nhật. Bạn tự chấm nhé: 1 là chưa làm được, 4 là tự tin.', need: 'Bạn chấm đủ 5 việc và chọn 1 việc để tập trước nhé.',
      lv: ['Chưa làm được', 'Cần có người giúp', 'Làm được với câu ngắn', 'Tự tin'],
      items: [
        { v: 'nghe', t: 'Nghe giao việc', pic: 'talk', d: 'Mỗi ngày nghe 1 đoạn dài 30 giây, rồi viết lại các con số và giờ giấc.' },
        { v: 'doc', t: 'Đọc bản vẽ, hướng dẫn', pic: 'blueprint', d: 'Mỗi tuần học 10 chữ Hán hay gặp trên bản vẽ của ngành mình.' },
        { v: 'hoi', t: 'Hỏi lại', pic: 'bulb', d: 'Mỗi buổi học, hỏi lại “… được không ạ?” (〜で いいですか) ít nhất một lần.' },
        { v: 'bao', t: 'Báo cáo, viết email', pic: 'docpen', d: 'Cuối ngày viết 3 câu: hôm nay làm gì, đang vướng ở đâu, ngày mai làm gì.' },
        { v: 'hop', t: 'Họp, trình bày', pic: 'board', d: 'Mỗi tuần tập nói 1 phút về một bản vẽ hoặc đồ án, và thu âm lại.' }
      ], q: 'Bạn sẽ tập việc nào trước?', after: 'Bạn không cần giỏi cả năm việc cùng một lúc. Người mới đi làm thường cần nhất là nghe hiểu việc được giao và biết hỏi lại.',
      reads: [{ t: 'Anh Bảo Lâm: công việc của mình gần như 100% là tiếng Nhật', m: '33 giây', yt: 'HHQaCJMbbCQ', start: 241, end: 274, title: 'Anh Huỳnh Mai Bảo Lâm nói về tiếng Nhật trong công việc', from: 'Anh Huỳnh Mai Bảo Lâm, lớp KS15, kỹ sư ở công trường, sang Nhật năm 2019',
        itv: { i: 'lam11', h: 'Phỏng vấn anh Bảo Lâm', p: 'Xem clip xong, bạn thử hỏi anh 3 câu nhé.',
          chat: { n: 'Anh Huỳnh Mai Bảo Lâm', r: 'Kỹ sư công trường, sang Nhật năm 2019', w: [['Anh Lâm', { c: '#E08A2E', q: 'work', hair: 'short', helm: '#FFF' }]], l: [
            ['Trước khi sang Nhật, anh học tiếng Nhật thế nào ạ?', ['Tụi mình phải học tới tận N3, suốt 1 năm trời.', 'Học trong áp lực, nhưng chính nhờ áp lực đó mà tụi mình mới tiến bộ được.']],
            ['Nhờ học trước, sang Nhật anh thấy khác thế nào ạ?', ['Mình nhanh quen với môi trường và văn hóa ở Nhật hơn. Công việc cũng vậy.']],
            ['Trong công việc, anh dùng tiếng Nhật nhiều không ạ?', ['Rất nhiều, hầu như 100% là tiếng Nhật.', 'Nếu ngày xưa mình không học trước thì đến bây giờ, mình nghĩ vẫn chưa làm được công việc này.']]
          ] }, q: 'Trong 5 việc ở trên, việc nào bạn sẽ gặp ngay từ tuần đầu tiên đi làm?' },
        q: 'Trong 5 việc ở trên, việc nào bạn sẽ gặp ngay từ tuần đầu tiên đi làm?' },
        { t: 'Nhờ một kỹ sư góp ý, công ty sửa lại cách dùng từ', i: 'batu', ia: 'Một nhân viên hỏi cấp trên về ba tập hồ sơ ghi ba từ gần giống nhau', m: 2, p: [
        'Có một bạn người Bangladesh làm quản lý chất lượng ở xưởng Works, tỉnh Fukuoka. Trong công ty có ba từ đều gần giống “danh sách” (一覧表, 台帳, リスト), và bạn ấy không biết khi nào thì dùng từ nào.',
        'Bạn ấy hỏi và được cấp trên giải thích. Bạn ấy cũng góp ý rằng trong công ty, mỗi người đang dùng một kiểu nên rất dễ nhầm.',
        'Công ty xem lại, thống nhất cách dùng các từ này, và cảm ơn bạn ấy.',
        'Người mới vào hay nhìn ra những chỗ mà người làm lâu năm không còn để ý nữa. Vì vậy, một câu hỏi của bạn có thể giúp ích cho cả công ty.'],
        q: 'Gần đây, có lần nào bạn hỏi một câu mà nhờ đó mọi người cùng hiểu rõ hơn không?', s: CDKS_SRC.kyu }] }
  ],
  saved: [['jg11', 'Từ chuyên môn trong nghề'], ['jp11', 'Việc cần tập trước']],
  src: [CDKS_SRC.shi1, CDKS_SRC.kyu, ['Esutech: phỏng vấn kỹ sư tại Nhật Bản', 'https://www.youtube.com/watch?v=HHQaCJMbbCQ']]
};

/* ===================== 12 · Vừa ===================== */
CDKS_ACTS[12] = {
  t: 'Học đến N3, và vượt qua lúc nản', sub: 'Tính điểm đậu, xem clip anh Thiệu, và chuẩn bị sẵn cho những ngày nản', min: 9, lv: 'Vừa',
  steps: [
    { k: 'marks', key: 'mk12', h: 'Ai đậu N3?', p: 'Muốn đậu N3, tổng điểm phải từ 95/180 trở lên. Nhưng còn một điều kiện nữa, bạn thử tự tìm ra nhé.', need: 'Bạn chấm đủ cả 4 bạn nhé.', cols: ['Từ vựng, ngữ pháp', 'Đọc', 'Nghe'], min: 19, sum: 95,
      items: [{ n: 'Hải', p: [38, 31, 26] }, { n: 'Thảo', p: [52, 40, 18], w: 'Tổng được 110 điểm mà vẫn trượt, vì phần nghe chỉ có 18 điểm. Phần nào cũng phải được từ 19 điểm trở lên.' }, { n: 'Khoa', p: [33, 32, 29], w: 'Phần nào điểm cũng đều, nhưng tổng chỉ có 94. Thiếu đúng 1 điểm.' }, { n: 'My', p: [20, 19, 56], w: 'Có hai phần chỉ vừa đủ, 19 và 20 điểm, nhưng tổng được đúng 95. Vậy là đậu.' }],
      after: 'Nếu bỏ hẳn một phần thì các phần khác điểm cao mấy cũng trượt. Vì vậy, bạn hãy dành nhiều giờ học hơn cho phần mình yếu nhất.' },
    { k: 'video', h: 'Lúc anh Thiệu muốn bỏ học', p: 'Đoạn clip này dài hơn 3 phút. Lúc đó, anh vừa đi làm vừa học ở lớp kỹ sư KS3 của Esuhai. Trong lúc xem, bạn thử tìm câu trả lời cho 3 câu hỏi này:', tiles: [['wallet', 'Lúc đó anh đang thiếu gì?'], ['talk', 'Anh đã nói với ai?'], ['team', 'Ai đã giúp anh?']], yt: 'pkCX1Z-8Oxs', start: 126, end: 325, title: 'Anh Hoàng Văn Thiệu kể chuyện học ở lớp KS3', from: 'Anh Hoàng Văn Thiệu, lớp KS3, sang Nhật năm 2009 bằng visa Kỹ sư, nay là Phó Giám đốc KATO MP Việt Nam',
      itv: { i: 'thieu12', h: 'Phỏng vấn anh Thiệu', p: 'Xem clip xong, bạn thử hỏi anh 5 câu nhé.',
        chat: { n: 'Anh Hoàng Văn Thiệu', r: 'Lớp KS3, nay là Phó Giám đốc KATO MP Việt Nam', w: [['Anh Thiệu', { c: '#4A5275', q: 'suit', hair: 'side' }]], l: [
          ['Lúc mới vào lớp KS3, anh gặp khó khăn gì ạ?', ['Các bạn trong lớp vừa ra trường, đang có nhịp học. Còn anh thì bỏ tiếng Nhật 1 năm rồi.', 'Anh không bắt kịp, quên luôn cả bảng chữ cái.']],
          ['Vừa đi làm vừa học thì một ngày của anh thế nào ạ?', ['10 giờ tối anh mới về đến nhà. Tắm rửa, giặt quần áo xong thì gần 12 giờ, anh học đến 2 giờ sáng.', 'Rồi 5 giờ sáng anh lại dậy ôn bài.']],
          ['Lúc đó anh có thiếu tiền không ạ?', ['Học bổng của anh từ 2 triệu giảm dần xuống còn 500 nghìn.', 'Có buổi sáng anh rút 10 nghìn, mua gói xôi 5 nghìn, còn 5 nghìn để dành cho hôm sau.']],
          ['Lúc muốn nghỉ học, anh đã nói với ai ạ?', ['Anh thiếu ngủ liên tục, có điện thoại cũng không nghe. Thầy Bình hỏi thì anh nói thật, rồi xin nghỉ.', 'Thầy hỏi lại: em đã cố gắng hết sức chưa?']],
          ['Vì sao cuối cùng anh vẫn sang được Nhật ạ?', ['Đúng lúc đó, anh được đăng ký phỏng vấn một công ty Nhật. Anh đi phỏng vấn với tâm thế cực kỳ thoải mái, và đậu.', 'Đến lúc chuẩn bị đi thì trong túi anh hết sạch tiền. Anh em lớp KS3 mỗi người góp 200, 300 nghìn để anh sống tiếp.', 'Anh cảm ơn lớp nhiều lắm.']]
        ] }, q: 'Nếu anh Thiệu không nói thật với thầy Bình, chuyện sau đó có thể sẽ ra sao?' },
      note: 'Bạn đừng học theo chuyện thức đến 2 giờ sáng nhé. Điều nên học là anh đã nói thật với thầy. Vì có người biết chuyện, anh mới được giúp.' },
    { k: 'mail', key: 'mail12', h: 'Mở lại lời nhắn ở ga 1', p: 'Đây là lời nhắn bạn đã viết cho chính mình, để đọc lúc nản.', need: 'Bạn mở lời nhắn ra và viết thêm 1 câu nhé.', l: 'Hôm nay, bạn viết thêm 1 câu cho mình', ph: 'Ví dụ: Mình đã đi được 12 ga rồi. Nghỉ một ngày thì được, nhưng bỏ hẳn thì không.' },
    { k: 'ifthen', key: 'low12', h: 'Chuẩn bị trước cho ngày nản', p: 'Đang nản thì khó mà nghĩ ra cách. Vì vậy, bạn hãy chọn sẵn từ bây giờ.', need: 'Bạn chọn một dấu hiệu, một việc nhỏ, rồi ghi tên một người nhé.',
      a: ['Mình bỏ học 3 ngày liền', 'Điểm kiểm tra giảm 2 lần liền', 'Mình thấy ai cũng học nhanh hơn mình', 'Mình ngủ dưới 6 tiếng suốt 3 đêm liền', 'Mình bắt đầu thiếu tiền', 'Mình trượt một buổi phỏng vấn'],
      b: ['chỉ học đúng 10 phút, học xong thì được nghỉ', 'ôn lại bài dễ nhất của tuần trước', 'ngủ đủ một đêm đã, rồi mới tính tiếp', 'nói với Thầy Cô trong vòng 24 giờ', 'mở lại lời nhắn của mình ra đọc', 'viết ra 1 chỗ đang vướng, và chỉ sửa chỗ đó thôi'],
      bad: { 3: [0, 1, 5], 4: [0, 1, 2, 5] }, badt: { 3: 'Đang thiếu ngủ thì có học thêm cũng không vào. Bạn hãy chọn đi ngủ, hoặc nói với Thầy Cô.', 4: 'Đang thiếu tiền thì học thêm cũng không giải quyết được. Bạn cần nói sớm với một người nào đó.' },
      l: 'Người mà bạn sẽ nhắn tin', ph: 'Tên một người', after: 'Bạn gửi trước ảnh này cho người đó. Hôm nào bạn nhắn tin, người đó sẽ biết ngay cần làm gì.' }
  ],
  saved: [['mail12', 'Câu viết thêm cho chính mình'], ['low12', 'Chuẩn bị cho ngày nản']],
  src: [CDKS_SRC.jlpt, CDKS_SRC.clip]
};

/* ===================== 13 · Khó ===================== */
CDKS_ACTS[13] = {
  t: 'Giới thiệu bản thân 60 giây', sub: 'Bỏ câu thừa, ghép bài nói của mình, rồi thu âm hai lần', min: 11, lv: 'Khó',
  steps: [
    { k: 'tries', key: 'try13', h: 'Trượt hai lần rồi mới đậu', p: 'Một bạn nữ người Myanmar học ngành đóng tàu, đã đi làm 4 năm. Năm 2023, bạn ấy phỏng vấn 3 công ty. Bạn đoán xem mỗi lần đã xảy ra chuyện gì.', need: 'Bạn đoán đủ cả 3 lần nhé.', s: 'fast',
      st: [
        { y: 'Lần 1: công ty xây dựng', p: 'Bạn ấy có một người quen đã đậu ở công ty này, nên cũng nộp hồ sơ theo.', q: 'Vì sao bạn ấy trượt?', o: ['Tiếng Nhật mới chỉ có N3', 'Ngành học không hợp với công việc', 'Chưa có nhiều năm đi làm'], a: 1, w: 'Công ty nói chuyên ngành của bạn ấy không hợp với việc đang cần tuyển. Cả tuần sau đó, bạn ấy buồn đến mức không làm được gì.' },
        { y: 'Lần 2: công việc phải gặp khách hàng', p: 'Công ty này cần người nói chuyện tốt với khách hàng.', q: 'Vì sao bạn ấy trượt?', o: ['Hồi hộp quá nên nói được rất ít', 'Chưa tìm hiểu về công ty', 'Chưa từng làm việc với khách hàng'], a: 0, w: 'Bạn ấy run quá, không nói được nhiều, nên công ty không thấy được khả năng thật của bạn ấy.' },
        { y: 'Lần 3: hãng làm cần cẩu, máy xúc', ok: 1, p: 'Lúc này bạn ấy đã mất tự tin. Hồ sơ nộp lần đầu cũng bị loại, vì ngành học hẹp quá.', q: 'Nhờ đâu mà bạn ấy qua được vòng hồ sơ?', o: ['Học tiếp lên N2', 'Nhờ người quen trong công ty giúp', 'Viết rõ mình đã học những gì'], a: 2, w: 'Bạn ấy viết rõ là mình học cả máy móc và điện, chứ không chỉ đóng tàu. Trước buổi phỏng vấn, bạn ấy còn tập nói với bạn bè và người hướng dẫn. Lần này thì đậu.' }
      ], after: 'Kiến thức của bạn ấy gần như không đổi. Lần cuối chỉ khác ở chỗ bạn ấy nói rõ được mình đã học gì, và đã tập nói từ trước.' },
    { k: 'trim', key: 'tr13', h: 'Bài giới thiệu này dài quá', p: 'Đây là bài giới thiệu của Minh, một kỹ sư cơ khí. Bạn bấm vào những câu nên bỏ, để bài còn tối đa 60 giây nhé.', need: 'Bạn bỏ bớt cho đến khi còn tối đa 60 giây, nhưng vẫn giữ đủ 4 ý nhé.', max: 60,
      keys: [['ten', 'Tên và ngành học'], ['lam', 'Đã làm được gì, có con số'], ['vi', 'Vì sao chọn công ty này'], ['sau', 'Sau này muốn làm gì']],
      items: [
        { t: 'Em là Minh, 25 tuổi, kỹ sư cơ khí ạ.', s: 6, k: 'ten' },
        { t: 'Nhà em có 5 người, em là con thứ hai.', s: 7, w: 'Câu này để khi nào được hỏi thì nói. Trong một phút đầu thì chưa cần.' },
        { t: 'Đồ án của em là một chiếc máy phân loại cà phê, tỷ lệ sai dưới 3%.', s: 11, k: 'lam' },
        { t: 'Em chăm chỉ, hòa đồng và chịu được áp lực.', s: 8, w: 'Câu này không sai, nhưng Minh chưa kể chuyện gì để chứng minh. Câu có con số trong bài đã cho công ty thấy điều đó rồi.' },
        { t: 'Em đã làm 2 năm ở xưởng khuôn. Nhóm em giảm được hàng lỗi từ 4% xuống 2,5%.', s: 13, k: 'lam' },
        { t: 'Em rất thích văn hóa Nhật và phim hoạt hình.', s: 8, w: 'Nói với công ty Nhật nào thì câu này cũng đúng, nên công ty không hiểu vì sao bạn lại chọn họ.' },
        { t: 'Công ty mình đang làm khuôn cho xe điện. Em rất muốn học đúng phần này.', s: 11, k: 'vi' },
        { t: 'Năm đầu em sẽ cố gắng làm chắc việc ở xưởng, và 3 năm sau em muốn tự thiết kế khuôn.', s: 13, k: 'sau' },
        { t: 'Có chuyện gì em cũng sẽ cố gắng hết sức.', s: 7, w: 'Bạn còn nhớ lời ông Takano, chủ tịch xưởng kết cấu thép ở ga 10 không? Ai đi phỏng vấn cũng nói câu này.' }
      ], miss: { ten: 'Người nghe chưa biết bạn là ai, học ngành gì.', lam: 'Người nghe chưa biết bạn đã làm được gì.', vi: 'Người nghe chưa biết vì sao bạn chọn công ty này.', sau: 'Người nghe chưa biết sau này bạn muốn làm gì.' },
      after: 'Những câu còn lại đều là chuyện của riêng Minh, người khác không nói giống được. Ở chặng 2, bạn sẽ làm bài của mình, cũng theo 4 ý này.' },
    { k: 'intro', key: 'pr13', h: 'Bài giới thiệu của bạn', p: 'Bạn chọn từng câu một. Chọn xong, bạn có thêm bản tiếng Nhật để tập đọc.', need: 'Bạn chọn đủ cả 4 phần nhé.',
      field: { xd: ['建築', 'けんちく', 'xây dựng', [['建築', 'けんちく', 'xây dựng'], ['電気', 'でんき', 'điện', 'dt']]], cd: ['土木', 'どぼく', 'cầu đường'], ck: ['機械', 'きかい', 'cơ khí'], dt: ['電気電子', 'でんきでんし', 'điện, điện tử'], nh: ['熱工学', 'ねつこうがく', 'kỹ thuật nhiệt'], mt: ['環境', 'かんきょう', 'môi trường'], rd: ['材料', 'ざいりょう', 'vật liệu', [['材料', 'ざいりょう', 'vật liệu'], ['化学', 'かがく', 'hóa học'], ['機械', 'きかい', 'cơ khí']]], it: ['情報', 'じょうほう', 'công nghệ thông tin'] },
      parts: [
        { t: 'Bạn đã làm được gì', o: [
          ['大学で 機械を 作りました。3か月 かかりました。', 'だいがくで きかいを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm một chiếc máy trong 3 tháng.', {
            xd: ['大学で 建物の 模型を 作りました。3か月 かかりました。', 'だいがくで たてものの もけいを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm mô hình một tòa nhà trong 3 tháng.'],
            cd: ['大学で 橋の 模型を 作りました。3か月 かかりました。', 'だいがくで はしの もけいを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm mô hình một cây cầu trong 3 tháng.'],
            dt: ['大学で 電子回路を 作りました。3か月 かかりました。', 'だいがくで でんしかいろを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm một mạch điện tử trong 3 tháng.'],
            nh: ['大学で 冷房の 設計を しました。3か月 かかりました。', 'だいがくで れいぼうの せっけいを しました。さんかげつ かかりました。', 'Ở đại học, em đã thiết kế một hệ thống làm mát trong 3 tháng.'],
            mt: ['大学で 水を きれいに する 装置を 作りました。3か月 かかりました。', 'だいがくで みずを きれいに する そうちを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm một thiết bị lọc nước trong 3 tháng.'],
            rd: ['大学で 新しい 材料の 実験を しました。3か月 かかりました。', 'だいがくで あたらしい ざいりょうの じっけんを しました。さんかげつ かかりました。', 'Ở đại học, em đã làm thí nghiệm với một vật liệu mới trong 3 tháng.'],
            it: ['大学で アプリを 作りました。3か月 かかりました。', 'だいがくで アプリを つくりました。さんかげつ かかりました。', 'Ở đại học, em đã làm một ứng dụng trong 3 tháng.'] }],
          ['ベトナムの 会社で {y} 働きました。毎日 図面を かきました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち ずめんを かきました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng vẽ bản vẽ.', {
            cd: ['ベトナムの 会社で {y} 働きました。毎日 測量を しました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち そくりょうを しました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng đo đạc.'],
            dt: ['ベトナムの 会社で {y} 働きました。毎日 回路図を かきました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち かいろずを かきました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng vẽ sơ đồ mạch.'],
            mt: ['ベトナムの 会社で {y} 働きました。毎日 水の 検査を しました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち みずの けんさを しました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng kiểm tra nước.'],
            rd: ['ベトナムの 会社で {y} 働きました。毎日 実験を しました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち じっけんを しました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng làm thí nghiệm.'],
            it: ['ベトナムの 会社で {y} 働きました。毎日 プログラムを 書きました。', 'ベトナムの かいしゃで {yk} はたらきました。まいにち プログラムを かきました。', 'Em đã làm {yv} ở một công ty Việt Nam. Ngày nào em cũng viết chương trình.'] }],
          ['現場で {y} 働きました。安全を 一番 大切に しました。', 'げんばで {yk} はたらきました。あんぜんを いちばん たいせつに しました。', 'Em đã làm {yv} ở hiện trường. Lúc nào em cũng đặt an toàn lên trước.', {
            lead: ['チームの リーダーを {y} しました。毎日 みんなと 相談しました。', 'チームの リーダーを {yk} しました。まいにち みんなと そうだんしました。', 'Em đã làm trưởng nhóm {yv}. Ngày nào em cũng trao đổi với mọi người trong nhóm.'],
            rd: ['実験室で {y} 働きました。安全を 一番 大切に しました。', 'じっけんしつで {yk} はたらきました。あんぜんを いちばん たいせつに しました。', 'Em đã làm {yv} ở phòng thí nghiệm. Lúc nào em cũng đặt an toàn lên trước.'],
            it: ['ソフトの テストを {y} しました。毎日 バグを 探しました。', 'ソフトの テストを {yk} しました。まいにち バグを さがしました。', 'Em đã làm kiểm thử phần mềm {yv}. Ngày nào em cũng tìm lỗi.'] }],
          ['毎日 日本語を 3時間 勉強して います。{m}に {g}を 受けます。', 'まいにち にほんごを さんじかん べんきょうして います。{mk}に {gk}を うけます。', 'Mỗi ngày em học tiếng Nhật 3 tiếng. {mv} em sẽ thi {g}.']] },
        { t: 'Bạn làm việc thế nào', o: [
          ['わからない ことは、すぐ 聞いて、メモします。', 'わからない ことは、すぐ きいて、メモします。', 'Có gì chưa hiểu, em hỏi ngay và ghi lại.'],
          ['間違えた とき、すぐ 報告します。', 'まちがえた とき、すぐ ほうこくします。', 'Khi làm sai, em báo ngay.'],
          ['作る 前に、図面を 2回 確認します。', 'つくる まえに、ずめんを にかい かくにんします。', 'Trước khi làm, em kiểm tra bản vẽ 2 lần.', {
            mt: ['作業の 前に、手順を 2回 確認します。', 'さぎょうの まえに、てじゅんを にかい かくにんします。', 'Trước khi làm, em kiểm tra các bước 2 lần.'],
            rd: ['実験の 前に、手順を 2回 確認します。', 'じっけんの まえに、てじゅんを にかい かくにんします。', 'Trước khi làm thí nghiệm, em kiểm tra các bước 2 lần.'],
            it: ['出す 前に、プログラムを 2回 確認します。', 'だす まえに、プログラムを にかい かくにんします。', 'Trước khi nộp, em kiểm tra chương trình 2 lần.'] }],
          ['ほかの 人に 教えるのも 好きです。', 'ほかの ひとに おしえるのも すきです。', 'Em cũng thích hướng dẫn người khác làm việc.']] },
        { t: 'Vì sao bạn chọn công ty này', o: [
          ['御社の 製品を 見て、作り方を 学びたいと 思いました。', 'おんしゃの せいひんを みて、つくりかたを まなびたいと おもいました。', 'Em đã xem sản phẩm của công ty, và em muốn học cách làm ra nó.', {
            xd: ['御社の 建物を 見て、作り方を 学びたいと 思いました。', 'おんしゃの たてものを みて、つくりかたを まなびたいと おもいました。', 'Em đã xem những tòa nhà của công ty, và em muốn học cách xây.'],
            cd: ['御社の 橋を 見て、作り方を 学びたいと 思いました。', 'おんしゃの はしを みて、つくりかたを まなびたいと おもいました。', 'Em đã xem những cây cầu của công ty, và em muốn học cách xây.'],
            nh: ['御社の 仕事を 見て、技術を 学びたいと 思いました。', 'おんしゃの しごとを みて、ぎじゅつを まなびたいと おもいました。', 'Em đã xem những việc công ty làm, và em muốn học kỹ thuật ở đó.'],
            mt: ['御社の 仕事を 見て、技術を 学びたいと 思いました。', 'おんしゃの しごとを みて、ぎじゅつを まなびたいと おもいました。', 'Em đã xem những việc công ty làm, và em muốn học kỹ thuật ở đó.'] }],
          ['御社は 現場で 教えて くれると 聞きました。', 'おんしゃは げんばで おしえて くれると ききました。', 'Em nghe nói công ty dạy việc ngay tại hiện trường.', { it: ['御社は 新しい 人に ていねいに 教えて くれると 聞きました。', 'おんしゃは あたらしい ひとに ていねいに おしえて くれると ききました。', 'Em nghe nói công ty chỉ dạy người mới rất kỹ.'] }],
          ['御社は ベトナムにも 工場が あります。将来 役に 立ちたいです。', 'おんしゃは ベトナムにも こうじょうが あります。しょうらい やくに たちたいです。', 'Công ty có nhà máy ở Việt Nam. Sau này em muốn giúp được gì đó cho nhà máy ấy.', { xd: 'it', cd: 'it', nh: 'it', it: ['御社は ベトナムにも 会社が あります。将来 役に 立ちたいです。', 'おんしゃは ベトナムにも かいしゃが あります。しょうらい やくに たちたいです。', 'Công ty có chi nhánh ở Việt Nam. Sau này em muốn giúp được gì đó cho chi nhánh ấy.'] }]] },
        { t: 'Sau này bạn muốn làm gì', o: [
          ['三年後、一人で 設計したいです。', 'さんねんご、ひとりで せっけいしたいです。', 'Ba năm nữa, em muốn tự mình thiết kế.', {
            mt: ['三年後、一人で 設備を 動かしたいです。', 'さんねんご、ひとりで せつびを うごかしたいです。', 'Ba năm nữa, em muốn tự mình vận hành thiết bị.'],
            rd: ['五年後、自分の テーマで 研究したいです。', 'ごねんご、じぶんの テーマで けんきゅうしたいです。', 'Năm năm nữa, em muốn có đề tài nghiên cứu của riêng mình.'] }],
          ['五年後、現場を 任される 人に なりたいです。', 'ごねんご、げんばを まかされる ひとに なりたいです。', 'Năm năm nữa, em muốn trở thành người được giao phụ trách hiện trường.', { rd: 'it', it: ['五年後、チームを 任される 人に なりたいです。', 'ごねんご、チームを まかされる ひとに なりたいです。', 'Năm năm nữa, em muốn trở thành người được giao phụ trách một nhóm.'] }],
          ['五年後、新しい 人に 教えたいです。', 'ごねんご、あたらしい ひとに おしえたいです。', 'Năm năm nữa, em muốn hướng dẫn được người mới.']] }
      ], warn: 'Chọn câu nào thì bạn phải kể thêm được chuyện thật của mình về câu đó. Công ty chắc chắn sẽ hỏi tiếp.' },
    { k: 'rec', key: 'rc13', h: 'Thu âm hai lần', p: 'Lần đầu bạn cứ nói thôi, sai cũng không sao. Nghe lại, chọn một điểm để sửa, rồi thu lần hai.', need: 'Bạn thu 2 lần và tự chấm điểm nhé.', max: 60, priv: 'Bản thu âm chỉ nằm trên máy của bạn, khóa học không gửi đi đâu cả. Khi bạn chuyển sang phần khác, bản thu sẽ mất.',
      chk: ['Nói được từ đầu đến cuối', 'Chào tươi tắn, giọng vui ngay từ câu đầu', 'Đến câu cuối giọng vẫn rõ, không nhỏ dần', 'Nói bằng lời của mình, không đọc theo giấy'],
      fix: ['Nói chậm lại, nghỉ một chút sau mỗi câu', 'Học thuộc câu đầu và câu cuối', 'Nói to hơn một chút', 'Bỏ bớt một câu'], after: 'Theo khảo sát của Mynavi, 62,8% công ty Nhật để ý xem người mới tốt nghiệp có tươi vui không. Trước khi phỏng vấn, mỗi ngày bạn thu âm một lần như thế này nhé.',
      sub: { k: 'askend', key: 'aq13', h: 'Khi công ty hỏi: “Em có muốn hỏi gì không?”', p: 'Cuối buổi phỏng vấn, công ty thường hỏi câu này. Bạn chọn sẵn 1 câu để hỏi lại nhé.', need: 'Bạn chọn 1 câu để hỏi công ty nhé.', lead: { ja: '何か 質問は ありますか。', yomi: 'なにか しつもんは ありますか。', vi: 'Em có muốn hỏi gì không?' },
        /* ba điều chọn ở ga 4, đổi thành câu hỏi tiếng Nhật; hai điều về phí và số điện thoại thì hỏi đơn vị phái cử nên không có ở đây */
        card: { 0: ['勤務地は どこですか。', 'きんむちは どこですか。', 'Em sẽ làm ở đâu ạ?'], 1: ['毎日 どんな 仕事を しますか。', 'まいにち どんな しごとを しますか。', 'Hằng ngày em sẽ làm những việc gì ạ?'], 2: ['現場の 仕事は 何年ぐらいですか。', 'げんばの しごとは なんねんぐらいですか。', 'Em sẽ làm ở hiện trường khoảng mấy năm ạ?'], 3: ['基本給は いくらですか。', 'きほんきゅうは いくらですか。', 'Lương cơ bản là bao nhiêu ạ?', 1], 4: ['手取りは いくらですか。', 'てどりは いくらですか。', 'Trừ hết các khoản rồi thì em nhận được bao nhiêu ạ?', 1], 6: ['契約に 期間は ありますか。', 'けいやくに きかんは ありますか。', 'Hợp đồng có thời hạn không ạ?'] },
        fc: 'Đây là một trong 3 điều bạn đã chọn ở ga 4 để hỏi trước khi ký.', own: 'Câu này hợp với điều quan trọng mà bạn đã chọn ở ga 6: ', pay: ' Đây là chuyện tiền bạc, nên bạn hãy hỏi một câu về công việc trước đã.',
        more: [{ ja: '入社までに、何を 勉強したら いいですか。', yomi: 'にゅうしゃまでに、なにを べんきょうしたら いいですか。', vi: 'Từ giờ đến lúc vào công ty, em nên học thêm những gì ạ?', w: 'Hỏi câu này, bạn cho công ty thấy mình muốn chuẩn bị trước. Còn câu trả lời thì cho bạn biết công ty đang cần gì nhất.' }],
        after: 'Nếu trả lời “dạ em không có câu hỏi nào ạ” thì cũng không sai. Nhưng bạn sẽ mất dịp để hiểu thêm về công ty.' },
      reads: [{ t: 'Lúc đầu nói được ít tiếng Nhật, vì sao vẫn được chọn?', i: 'sanpham', ia: 'Trong buổi phỏng vấn, ứng viên mở sản phẩm của mình trên máy tính cho Giám đốc xem', m: 1, p: [
        'Công ty làm web ANDCO ở tỉnh Saga đã tuyển một kỹ sư người Kyrgyzstan. Lúc phỏng vấn, anh ấy chưa nói được nhiều tiếng Nhật. Nhưng nhìn vào hồ sơ, công ty đã thấy tay nghề của anh ấy.',
        'Giám đốc Eguchi kể vì sao ông chọn anh ấy: qua cách nói chuyện, ông thấy được sự chân thành. Ông tin rằng nếu công ty giúp đỡ, anh ấy sẽ tiến bộ.',
        'Khi anh ấy vào làm, hai bên nhắn tin và chia sẻ màn hình để trao đổi. Chỗ nào khó nói thì chỉ thẳng lên màn hình.',
        'Nếu trong hồ sơ của bạn có sản phẩm thật, nó sẽ giúp bù lại phần tiếng Nhật còn thiếu.'],
        q: 'Nếu chỉ được mang theo 1 thứ để cho công ty xem, bạn sẽ mang gì?', s: CDKS_SRC.kyu }] },
  ],
  saved: [['pr13', 'Bài giới thiệu 60 giây'], ['rc13', 'Hai lần thu âm'], ['aq13', 'Câu bạn sẽ hỏi công ty']],
  src: [['JASSO: sách hướng dẫn tìm việc cho du học sinh, bản 2027', 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html'], CDKS_SRC.fast, CDKS_SRC.kyu, CDKS_SRC.dai]
};

(function () {
  var G = CDKS_GA;
  G.arr[10] = 'Nara có công trình bằng gỗ lâu đời nhất thế giới. Ở ga này, bạn sẽ nghe các công ty nói họ cần gì ở kỹ sư.';
  G.arr[11] = 'Ở Kyoto có một kỹ sư làm trong công ty, không phải giáo sư đại học, mà vẫn được giải Nobel. Ở ga này, bạn sẽ tập nhận việc và hỏi lại cho đúng.';
  G.arr[12] = 'Tỉnh Mie có nhà máy làm bộ nhớ flash. Ở ga này, bạn sẽ tính điểm đậu N3 và chuẩn bị sẵn cho những ngày nản.';
  G.arr[13] = 'Vùng Nagoya có Toyota và có hãng đã làm ra mã QR. Ở ga này, bạn sẽ tập giới thiệu về mình trong 60 giây.';
  G.parts[10] = [['Công ty để ý điều gì', 'Đoán số liệu, rồi đọc lời của 3 công ty thật', 1, 2, 5], ['Nếu bạn là Giám đốc', 'Có ba ứng viên, hỏi ba câu, chọn một người', 3, 3, 3], ['Sau khi vào công ty', 'Năm 1, năm 3, năm 5 và về sau', 4, 5, 4]];
  G.parts[11] = [['Nhận việc rồi làm theo', 'Bốn tình huống trong ngành của bạn', 1, 1, 3], ['Từ chuyên môn trong nghề', 'Từ quen nhưng lại có nghĩa khác', 2, 2, 3], ['Nhắc lại và hỏi lại', 'Tập nhắc lại, rồi chọn việc cần tập trước', 3, 4, 3]];
  G.parts[12] = [['Điểm đậu N3', 'Ai đậu, ai trượt, và vì sao', 1, 1, 2], ['Lúc anh Thiệu muốn bỏ học', 'Clip hơn 3 phút', 2, 2, 4], ['Chuẩn bị cho ngày nản', 'Mở lời nhắn ở ga 1, rồi chọn sẵn việc cần làm', 3, 4, 3]];
  G.parts[13] = [['Nên nói gì, nên bỏ gì', 'Vì sao trượt hai lần, và tập bỏ câu thừa', 1, 2, 4], ['Bài giới thiệu của bạn', 'Chọn từng câu, rồi tập đọc bản tiếng Nhật', 3, 3, 3], ['Thu âm hai lần', 'Rồi chọn câu để hỏi lại công ty', 4, 4, 4]];
  G.keep[10] = { k: ['Mỗi công ty để ý một điều khác nhau. Bạn hãy tìm hiểu xem công ty đó đang cần gì.', 'Một câu chuyện thật có con số sẽ giúp bạn nhiều hơn là nói mình chăm chỉ, hòa đồng.', 'Vào công ty rồi, yêu cầu còn tăng dần: giỏi tiếng Nhật hơn, phối hợp được với mọi người, rồi giúp được người khác.'], do: 'Kể câu chuyện thật của bạn cho một người nghe, rồi hỏi: “Bạn nhớ được con số nào?”', eng: 'Ở chùa Horyu-ji, thợ mộc chỉ thay phần gỗ đã hỏng và giữ lại phần còn tốt. Bạn cũng không cần phải thay đổi hết con người mình, chỉ cần sửa đúng chỗ còn thiếu.' };
  G.keep[11] = { k: ['Ở chỗ làm, hiểu thật đúng một câu quan trọng hơn là biết nhiều câu.', 'JLPT không dạy từ chuyên môn trong nghề. Bạn phải tự ghi lại và hỏi thêm.', 'Được giao việc xong, bạn nhớ nhắc lại con số, thời gian và số lượng.'], do: 'Mỗi buổi học, hỏi lại “… được không ạ?” (〜で いいですか) ít nhất một lần.', eng: 'Ông Tanaka trộn nhầm hai chất, nhưng ông vẫn đo và ghi lại kết quả. Khi lỡ nhầm, bạn hãy kiểm tra và nói ra, đừng giấu đi.' };
  G.keep[12] = { k: ['Muốn đậu N3, tổng điểm phải từ 95 trở lên, và phần nào cũng phải từ 19 điểm trở lên.', 'Khi gặp khó khăn, việc đầu tiên cần làm là nói với một người nào đó.', 'Chuẩn bị cho ngày nản thì phải làm từ lúc mình vẫn đang ổn.'], do: 'Gửi bản chuẩn bị cho ngày nản đến người mà bạn đã ghi tên.', eng: 'Bộ nhớ flash ra đời năm 1987, và đến năm 2025 đã xếp chồng được 332 lớp. Các kỹ sư thêm dần từng lớp qua nhiều năm. Việc học của bạn cũng cần đều đặn như vậy.' };
  G.keep[13] = { k: ['Sáu mươi giây là đủ để nói 4 ý: bạn là ai, đã làm được gì, vì sao chọn công ty này, và sau này muốn làm gì.', 'Câu nào mà ai cũng nói được thì nên bỏ.', 'Nghe lại giọng của mình một lần có ích hơn là đọc thầm nhiều lần.'], do: 'Thu âm mỗi ngày một lần trong 7 ngày, rồi so sánh ngày đầu với ngày thứ 7.', eng: 'Máy dệt của ông Toyoda tự dừng lại khi sợi bị đứt. Lúc tập nói, bạn cũng làm như vậy: vướng chỗ nào thì dừng lại sửa chỗ đó, rồi mới nói tiếp.' };
})();
