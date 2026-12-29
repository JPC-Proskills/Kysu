/* =========================================================
   CDKS · GÓC KỸ NĂNG, THÓI QUEN, TRƯỚC KHI ĐẾN LỚP (content-skill.js) — chữ của ga 1 đến 5, có từ bản 0.17.0.
   Nạp sau content.js. Tệp này nối thêm màn vào CUỐI danh sách màn của ga, nên số thứ tự các màn cũ không đổi.
   CDKS_SKILL[ga] = { part: chặng thêm vào CDKS_GA.parts, steps: hai màn thêm vào (góc kỹ năng và thói quen) }.
   CDKS_CLASS[ga] = trang Trước khi đến lớp: buổi học nào, mang gì, ở lớp sẽ làm gì. Cách chơi nằm ở kinds-skill.js.
   Thẻ Shin-routine dùng ở đây: id trong bộ 14 thẻ của Oden Hub (memo, chao, camxuc, som). Ga 1 là thẻ mẫu, không có id.
   ========================================================= */
var CDKS_SKILL = {
  1: {
    part: ['Vì sao sếp Nhật nghiêm khắc?', 'Đoán rồi nghe chuyện ở Honda', 3],
    steps: [
      { k: 'strict', key: 'sk1', ph: 'cvcc', ic: 'office', tg: 'Hiểu người hướng dẫn mình', h: 'Vì sao sếp Nhật nghiêm khắc?', need: 'Bạn đoán 2 câu, rồi xem đủ 6 tình huống nhé.',
        p: 'Hồi còn là kỹ sư trẻ ở Honda, ông Fukui Takeo làm động cơ CVCC, loại thải ra ít khí độc hơn. Hầu như ngày nào ông Honda Soichiro, người lập ra công ty, cũng xuống giao một bài toán khó.',
        g: [
          { q: 'Hôm sau, ông Honda quay lại mà bài toán vẫn chưa giải xong. Bạn đoán ông nói gì?', o: ['“Cứ làm tiếp đi, xong thì báo tôi.”', '“Vẫn còn loay hoay à, đồ ngốc!”', '“Để tôi gọi người khác làm thay.”'], ok: 1,
            ja: '次の日もやってきて解決できていないと、『まだやっているのか、バカ野郎』と怒鳴られる。', vi: 'Hôm sau ông lại đến, thấy chưa giải quyết được là quát: “Vẫn còn loay hoay à, đồ ngốc!”' },
          { q: 'Bị quát như vậy, các kỹ sư trẻ làm gì tiếp theo?', o: ['Hỏi ông Honda cách giải', 'Xin chuyển sang nhóm khác', 'Tự lao vào học để tìm cách giải'], ok: 2,
            ja: '現場で仕事に取り組むと壁にぶつかり、突破しようと貪欲に勉強する。誰も教えてくれない。', vi: 'Làm việc ở hiện trường thì sẽ gặp chỗ bế tắc, và để vượt qua, chúng tôi học ngấu nghiến. Không có ai chỉ cho cả.' }
        ],
        end: { ja: 'こうした修羅場体験を経て、ひと皮も、ふた皮もむけて力をつける。', vi: 'Trải qua những lúc khốc liệt như vậy, người ta trưởng thành hẳn lên và có được năng lực.', who: 'Ông Fukui Takeo, Chủ tịch Honda từ 2003 đến 2009', d: 'President Online, 13/2/2014', u: 'https://president.jp/articles/-/11863' },
        why: 'Một con số sai trên bản vẽ có thể thành hàng nghìn sản phẩm lỗi, hoặc thành tai nạn. Vì vậy sếp hay hỏi tới cùng và bắt làm lại. Nhưng đây là chuyện hơn 50 năm trước. Ngày nay, quát “đồ ngốc” ở chỗ làm là không được.',
        st: 'Nghiêm khắc trong công việc, hay không chấp nhận được?', sp: 'Bạn kéo thẻ sang trái hoặc sang phải, hoặc bấm nút ở dưới.', l: ['Nghiêm khắc', 'Không chấp nhận được'],
        c: [
          ['cad', '“Bản vẽ này thiếu dung sai ở 3 chỗ. Em sửa lại, 3 giờ chiều đưa tôi xem.”', 0, 'Sếp nói rõ chỗ sai và giờ xem lại. Lời nói chỉ nhắm vào bản vẽ.'],
          ['talk', 'Sếp hỏi “Vì sao?” đến lần thứ năm và vẫn chưa cho qua.', 0, 'Đây là cách tìm nguyên nhân rất phổ biến ở nhà máy Nhật. Sếp đang cùng bạn đi tìm nguyên nhân thật.'],
          ['swap', '“Người như em thì không làm kỹ sư được đâu.”', 1, 'Câu này không nói về việc cần sửa mà hạ thấp con người bạn. Bộ Lao động Nhật xếp vào loại tấn công tinh thần.'],
          ['stop', 'Bạn đi trễ lần thứ ba dù đã được nhắc hai lần. Sếp gọi vào phòng họp và nhắc khá gay gắt.', 0, 'Hướng dẫn của Bộ Lao động Nhật ghi rõ: với người đi trễ nhiều lần, nhắc mãi không sửa, thì nhắc gay gắt ở một mức nhất định không phải là quấy rối.'],
          ['team', 'Tuần nào cũng vậy, sếp quát lớn bạn trước mặt cả tổ.', 1, 'Lỗi có thể là của bạn, nhưng quát lớn trước mặt người khác nhiều lần để gây áp lực thì đã vượt quá mức.'],
          ['exit', 'Sau lần cãi nhau, sếp không giao việc và cũng không trả lời khi bạn chào. Đã hai tuần rồi.', 1, 'Lờ đi và không giao việc mà không có lý do cũng là một dạng quấy rối, dù không có lời nặng nào.']
        ],
        after: 'Khi bị nhắc về công việc, bạn nghe hết, hỏi lại chỗ cần sửa, sửa xong thì báo. Còn nếu bị xúc phạm nhiều lần, bạn ghi lại ngày giờ và lời nói, rồi kể với người phụ trách hoặc quầy tư vấn lao động. Ở đó có hỗ trợ tiếng Việt.',
        src: ['Bộ Lao động Nhật, hướng dẫn về quấy rối ở chỗ làm', 'https://www.mhlw.go.jp/content/11900000/000605661.pdf'] },
      { k: 'habit', key: 'hb1',
          sh: 'Tối nào mình cũng xem trước ngày mai tàu đi đâu. Nhờ vậy, sáng dậy mình không bị cuống.', h: 'Chuẩn bị cho ngày mai', ic: 'plan', ga: 1,
        p: 'Từ ga này, mỗi ga sẽ mời bạn rèn một thói quen nhỏ mà kỹ sư cần đến. Đây là thói quen đầu tiên.',
        why: ['Nhiều công ty Nhật họp ngắn mỗi sáng. Leader hay hỏi: “Hôm nay em làm gì?” Ai viết sẵn từ tối hôm trước thì trả lời được ngay.', 'Còn bây giờ, bạn vừa học tiếng Nhật vừa chuẩn bị phỏng vấn, có khi còn đi làm. Biết trước ngày mai cần làm gì thì bạn sẽ đỡ bỏ sót.'],
        w: ['cắm sạc điện thoại buổi tối', 'ăn tối xong', 'dọn bàn học trước khi đi ngủ'], a: ['viết nhiều nhất 3 việc cho ngày mai', 'viết 1 việc quan trọng nhất của ngày mai', 'chuẩn bị sẵn sách vở và quần áo cho ngày mai'],
        note: 'Mốc đầu tiên là 21 ngày. Theo một nghiên cứu, trung bình phải khoảng 66 ngày thì một việc mới thành nếp. Vì vậy, nếu 21 ngày mà chưa quen, bạn cứ làm tiếp nhé.', nsrc: ['Đại học Surrey', 'https://www.surrey.ac.uk/news/does-it-really-take-66-days-form-habit-we-asked-expert-dr-pippa-lally'] }
    ]
  },
  2: {
    part: ['Ba việc quan trọng hôm nay', 'Xếp việc buổi sáng ở xưởng, giữa chừng có việc gấp chen vào', 3],
    steps: [
      { k: 'plan3', key: 'sk2', ic: 'plan', tg: 'Sắp xếp công việc', h: 'Sáng nay bạn làm việc nào trước?', need: 'Bạn xếp 3 việc, xem kết quả, rồi xử lý việc gấp nhé.',
        p: 'Bây giờ là 8 giờ sáng. Trên bàn có 8 việc, nhưng trước 11 giờ bạn chỉ kịp làm 3 việc. Bạn bấm chọn theo thứ tự sẽ làm.',
        /* v: tên, m: số phút, by: hạn (phút tính từ 0 giờ), bt: chữ của hạn, x: việc gì xảy ra nếu không làm kịp */
        t: [
          { v: 'mail', pic: 'talk', t: 'Trả lời email hỏi lịch họp tuần sau', m: 10, bt: 'Trả lời trong ngày' },
          { v: 'do', pic: 'caliper', t: 'Đo lại 20 chi tiết của lô bị lỗi', m: 90, by: 600, bt: 'Trưởng phòng cần số liệu lúc 10 giờ', x: 'Trưởng phòng vào họp lúc 10 giờ mà chưa có số liệu của lô bị lỗi.' },
          { v: 'don', pic: 'doc', t: 'Dọn lại thư mục bản vẽ cũ', m: 60, bt: 'Không có hạn' },
          { v: 'gui', pic: 'plan', t: 'Gửi bản vẽ đã sửa cho xưởng gia công', m: 30, by: 630, bt: 'Bên đó bắt đầu cắt lúc 10 giờ 30', x: 'Lúc 10 giờ 30, xưởng gia công cắt theo bản vẽ cũ. Cả lô phải làm lại.' },
          { v: 'hop', pic: 'chart', t: 'Làm biểu đồ cho cuộc họp sáng mai', m: 60, bt: 'Cần xong trong chiều nay' },
          { v: 'hoc', pic: 'magnify', t: 'Nhờ senpai (người vào làm trước) chỉ cách dùng máy đo mới', m: 40, bt: 'Senpai rảnh đến 3 giờ chiều' },
          { v: 'ga', pic: 'jig', t: 'Kiểm tra đồ gá (dụng cụ giữ chi tiết), vì hôm qua bị báo lệch', m: 30, by: 660, bt: 'Máy chạy lại lúc 11 giờ', x: 'Máy chạy lại lúc 11 giờ với đồ gá đang lệch, nên hàng lỗi lại ra tiếp.' },
          { v: 'bao', pic: 'pen', t: 'Viết báo cáo ngày', m: 20, bt: 'Nộp trước khi về' }
        ],
        good: 'Bạn chọn đúng 3 việc mà có người khác đang chờ, và việc nào cũng kịp giờ. Năm việc còn lại vẫn làm được vào buổi chiều.',
        bad: 'Việc nhanh, việc dễ hay việc mình thích thường được làm trước. Nhưng ở chỗ làm, việc cần làm trước là việc mà nếu trễ thì người khác phải dừng lại. Bạn thử xếp lại nhé.',
        late: 'Bạn chọn đúng việc, nhưng làm theo thứ tự này thì bị trễ hạn. Bạn thử xem việc nào có hạn sớm nhất và mất bao lâu nhé.',
        ur: { h: '8 giờ 40, leader gọi', t: 'Máy số 3 dừng rồi. Em ra đo giúp để tìm nguyên nhân nhé, chắc mất khoảng 1 tiếng.', now: 'Giả sử bạn bắt đầu đo 20 chi tiết từ 8 giờ, nên còn 50 phút nữa mới xong. Trưởng phòng cần số liệu lúc 10 giờ. Bạn làm thế nào?',
          o: [
            ['Đo nốt cho xong rồi mới ra máy số 3, vì mình đã hứa với Trưởng phòng trước.', 0, 'Giữ lời hứa là tốt. Nhưng máy số 3 sẽ dừng thêm 50 phút, và leader không biết để gọi người khác. Nếu chọn cách này, bạn phải nói với leader ngay.'],
            ['Ra máy số 3 ngay và nhắn Trưởng phòng: “Số liệu sẽ xong lúc 10 giờ 30 ạ.”', 1, 'Bạn chọn đúng việc gấp hơn, và Trưởng phòng biết trước 80 phút nên còn kịp đổi thứ tự cuộc họp.'],
            ['Ra máy số 3 ngay. Lúc nộp số liệu trễ thì mình xin lỗi và giải thích.', 0, 'Bạn chọn đúng việc cần làm trước, nhưng đến khi ngồi họp, Trưởng phòng mới biết là không có số liệu. Báo trước thì chỉ mất một phút.'],
            ['Nói với leader: “10 giờ em phải nộp số liệu cho Trưởng phòng. Em nên làm việc nào trước ạ?”', 1, 'Người mới vào làm nên hỏi như vậy. Leader biết hết các việc nên sẽ quyết định nhanh hơn, và có thể gọi thêm người.']
          ] },
        after: 'Có việc gấp thì đổi thứ tự là bình thường. Bạn nhớ báo cho người đang chờ, và báo trước giờ hẹn.',
        word: { ja: '段取り八分、仕事二分', yomi: 'だんどり はちぶ、しごと にぶ', vi: 'Chuẩn bị tám phần, làm hai phần', note: 'Câu này người Nhật hay nói ở xưởng và công trường: chuẩn bị và xếp thứ tự tốt thì coi như xong 80% công việc.' },
        reads: [{ t: 'Trưởng phòng Tanaka: dồn sức cho phần chuẩn bị', i: 'dandori', ia: 'Một người quản lý công trường đánh dấu vào bảng việc cần chuẩn bị, vật liệu đã xếp sẵn. Bên dưới là thanh chia 8 phần chuẩn bị, 2 phần làm', m: 2, p: [
          'Tanaka Ryuhei (田中隆平) là Trưởng phòng ở bộ phận thi công nhà gỗ của công ty Open House Architect. Trước khi vào đây năm 2010, Tanaka đã quản lý thi công nhà ở được 9 năm.',
          'Được hỏi về cách làm việc, Tanaka trả lời bằng đúng câu bạn vừa học: “Điều tôi coi trọng là chuẩn bị tám phần, làm hai phần.” Vì vậy, Tanaka dồn nhiều công sức cho phần chuẩn bị, trước khi vào công trường.',
          'Chuẩn bị là để cho người khác làm việc tốt hơn: “Tôi lo sẵn mọi thứ, để người thợ dùng được hết 100% sức của mình.” Có lần gặp điều kiện rất khó, nhờ xếp việc thật kỹ, Tanaka và các đội thợ đã xong công trình với thời gian ngắn nhất từ trước đến lúc đó của công ty.',
          'Chuẩn bị xong, Tanaka vẫn ra công trường theo từng công đoạn, xem tận mắt và hỏi thợ: “Chỗ này mình làm thế nào?” Thấy sai sớm thì thợ dễ sửa hơn nhiều so với lúc gần xong.',
          'Nghề khác cũng vậy. Uchiki Noriaki (内木教彰), Giám đốc một công ty lắp điều hòa, có hơn 20 năm trong nghề, viết: “Chuẩn bị giỏi không phải là tài năng, cũng không phải là kinh nghiệm. Đó là thói quen chuẩn bị đều đặn.”'],
          q: 'Ngày mai bạn có việc gì quan trọng? Tối nay, bạn chuẩn bị trước được gì?', s: [['Open House Architect, 29/9/2023: phỏng vấn Tanaka Ryuhei', 'https://oha.openhouse-group.com/architectnow/interview/797/'], ['Uchiki Noriaki, 7/11/2025', 'https://note.com/noritaroo/n/n54446c584fc5']] }] },
      { k: 'habit', key: 'hb2',
          sh: 'Mình lúc nào cũng mang theo một cuốn sổ nhỏ. Thấy gì lạ là mình ghi lại ngay.', h: 'Quan sát, hỏi và ghi lại', ic: 'pen', ga: 2, id: 'memo',
        why: ['Ở ga này, bạn tìm ra nguyên nhân gây lỗi vì xưởng đã ghi số liệu theo từng ca và từng lô thép. Không ai ghi thì chỉ còn cách đoán.', 'Khi mới vào làm, mỗi ngày bạn được chỉ rất nhiều việc. Ghi lại thì bạn không phải hỏi lại cùng một câu.'],
        w: ['Thầy Cô hoặc senpai hướng dẫn', 'thấy một cách làm hay', 'chưa hiểu một lời dặn'], a: ['ghi lại ít nhất một ý vào sổ tay', 'ghi: việc gì, khi nào, cần lưu ý gì', 'hỏi lại một câu rồi ghi câu trả lời'] }
    ]
  },
  3: {
    part: ['15 phút trước giờ phỏng vấn', 'Sửa những chỗ chưa ổn trong phòng chờ', 4],
    steps: [
      { k: 'room', key: 'sk3', ic: 'calendar', tg: 'Tác phong khi đi phỏng vấn', h: 'Trong phòng chờ có 6 chỗ chưa ổn', need: 'Bạn tìm đủ 6 chỗ, rồi xếp lại 4 việc nhé.',
        p: 'Cuộc phỏng vấn bắt đầu lúc 10 giờ. Một ứng viên đang ngồi chờ với 8 thứ dưới đây. Bạn bấm vào chỗ mà mình thấy cần sửa.',
        /* [hình trong kinds-skill.js, tên, 1 = cần sửa, lời, tên sau khi sửa] */
        s: [
          ['clock', 'Đến lúc 9:25', 1, 'Nếu bạn đến sớm hơn 30 phút thì người phỏng vấn chưa kịp chuẩn bị để đón bạn. Bạn chờ ở gần đó, rồi báo với anh/chị phụ trách trước giờ hẹn khoảng 5 phút.', 'Báo đã đến lúc 9:55'],
          ['phone', 'Điện thoại đang reo', 1, 'Bạn tắt máy hoặc để im lặng, rồi cất vào túi trước khi vào công ty.', 'Tắt chuông và cất đi'],
          ['note', 'Mở sổ đọc lại câu muốn hỏi', 0, 'Trong sổ có ghi sẵn 3 câu mà bạn muốn hỏi công ty. Đọc lại trong lúc chờ thì lát nữa bạn hỏi trôi chảy hơn.', ''],
          ['coat', 'Áo khoác vứt trên ghế', 1, 'Ở Nhật, bạn cởi áo khoác trước khi bước vào tòa nhà. Áo gấp gọn thì không chiếm ghế của người khác.', 'Gấp lại, cầm trên tay'],
          ['cv', 'Hồ sơ nhăn, có vết nước', 1, 'Bạn để hồ sơ trong bìa cứng thì lúc lấy ra sẽ phẳng và sạch.', 'Để trong bìa cứng'],
          ['bag', 'Cặp đặt cạnh chân', 0, 'Cặp dựng đứng dưới sàn, ngay cạnh chân, không chiếm ghế của người khác.', ''],
          ['cup', 'Hộp cơm và ly nước', 1, 'Ăn uống trong phòng chờ dễ để lại mùi và rác. Bạn ăn xong từ trước, ở ngoài công ty nhé.', 'Ăn xong từ trước'],
          ['shoe', 'Giày bẩn, tuột dây', 1, 'Người phỏng vấn nhìn thấy đôi giày ngay từ lúc bạn bước vào. Bạn mang theo khăn giấy để lau.', 'Lau sạch, buộc dây']
        ],
        ot: 'Bây giờ bạn xếp lại 15 phút trước giờ phỏng vấn', op: 'Bấm lần lượt từ việc làm trước đến việc làm sau.',
        o: [['Đến trước tòa nhà, cởi áo khoác', '9:45'], ['Tắt điện thoại, chỉnh lại quần áo và giày', '9:50'], ['Báo với anh/chị phụ trách: tên mình, hẹn 10 giờ', '9:55'], ['Ngồi chờ, đọc lại 3 câu muốn hỏi công ty', '9:57']],
        sh: [2, 0, 3, 1],
        after: '15 phút này là để sửa những chỗ nhỏ và bình tĩnh lại. Phỏng vấn online cũng vậy: trước giờ hẹn 15 phút, bạn mở máy, thử mic và tắt thông báo.',
        word: { ja: '10時に面接のお約束をいただいている[Tên]です。', yomi: '10じに めんせつの おやくそくを いただいている [Tên]です。', vi: 'Tôi là [Tên], có hẹn phỏng vấn lúc 10 giờ ạ.', note: 'Đây là câu bạn nói với anh/chị phụ trách.' },
        src: [['Mynavi Agent, giờ đến và cách báo khi tới nơi, 7/10/2026', 'https://mynavi-agent.jp/knowledge/interview/1539.html'], ['Recruit Agent, cách ứng xử khi phỏng vấn, 13/8/2026', 'https://www.r-agent.com/guide/?p=2555']] },
      { k: 'habit', key: 'hb3',
          sh: 'Đến ga nào mình cũng chào thật to. Bạn có nghe thấy không?', note: 'Ngày đầu có thể hơi ngại. Bạn bắt đầu với một người quen trước nhé.', ph: 'hop', h: 'Chào hỏi và cảm ơn', ic: 'talk', ga: 3, id: 'chao',
        why: ['Khi đi phỏng vấn, công ty bắt đầu nhìn bạn từ lúc bạn chào anh/chị phụ trách, chứ không đợi đến câu hỏi đầu tiên. Lúc hồi hộp, mình thường chỉ làm được những gì đã quen.', 'Ở nhà máy và công trường Nhật, mỗi sáng mọi người chào nhau bằng câu chúc làm việc an toàn: “go-anzen ni” (ご安全に). Khi bạn chưa nói được nhiều tiếng Nhật, lời chào là cách dễ nhất để mọi người nhớ bạn.'],
        w: ['bước qua cổng trường hoặc cổng công ty', 'vào lớp và gặp Thầy Cô', 'được ai đó giúp'], a: ['nhìn vào mắt và chào trước bằng tiếng Nhật', 'dừng lại, cúi chào rồi mới đi tiếp', 'cảm ơn và nói rõ vì điều gì'] }
    ]
  },
  4: {
    part: ['Đổi nỗi lo thành câu hỏi', 'Lật thẻ, chọn câu hỏi và người để hỏi', 4],
    steps: [
      { k: 'worry', key: 'sk4', ic: 'bulb', tg: 'Biến nỗi lo thành việc làm được', h: 'Bạn đang lo điều gì nhất?', need: 'Bạn đổi 2 nỗi lo thành câu hỏi, xem người quản lý Nhật nghĩ gì, rồi chọn một câu mang lên lớp nhé.',
        p: 'Lo trước khi đi Nhật là chuyện bình thường. Người Nhật mới đi làm cũng lo: hơn một nửa sợ mình không làm được việc. Bạn lật 2 thẻ đúng với mình nhất.',
        src: ['Công ty Alue, khảo sát 412 nhân viên mới ở Nhật, tháng 4/2025', 'https://webtan.impress.co.jp/n/2025/05/23/49263'],
        who: { sp: ['Senpai đang ở Nhật', 'team'], gv: ['Thầy Cô', 'board'], ct: ['Công ty, lúc phỏng vấn', 'office'], ld: ['Leader ở chỗ làm', 'crane'] },
        c: [
          { v: 'nghe', pic: 'jp', t: 'Sợ nghe không hiểu khi được giao việc', o: [['Em nghe chưa tốt thì có sao không ạ?', 0, 'Người ta sẽ trả lời “không sao đâu”, và bạn vẫn chưa biết phải làm gì.'], ['Khi chưa nghe rõ, em nhắc lại điều em hiểu để anh chị kiểm tra được không ạ?', 1, 'Câu này nói rõ bạn sẽ làm gì, và người nghe chỉ cần gật đầu.'], ['Anh chị nói chậm lại được không ạ?', 0, 'Câu này dùng được một lần. Nhưng lần sau bạn vẫn có thể hiểu sai mà không biết.']], w: ['ld', 'sp'] },
          { v: 'viec', pic: 'cad', t: 'Sợ mình không làm được việc', o: [['Trong 3 tháng đầu, em cần tự làm được những việc gì ạ?', 1, 'Có thời hạn và có việc cụ thể, nên bạn biết cần học gì trước từ bây giờ.'], ['Em chưa có kinh nghiệm, công ty có đào tạo không ạ?', 0, 'Công ty nào cũng sẽ trả lời là có. Bạn cần biết đào tạo cái gì và trong bao lâu.'], ['Việc này có khó không ạ?', 0, 'Khó hay dễ còn tùy từng người, nên câu trả lời không giúp bạn chuẩn bị.']], w: ['ct', 'sp'] },
          { v: 'nguoi', pic: 'talk', t: 'Sợ không hợp với sếp và đồng nghiệp', o: [['Sếp có dễ tính không ạ?', 0, 'Mỗi người thấy một kiểu, và người trong công ty cũng khó trả lời thật.'], ['Mọi người có thân thiện với người nước ngoài không ạ?', 0, 'Bạn sẽ nhận được câu trả lời chung chung là “rất thân thiện”.'], ['Khi có điều chưa hiểu, em nên hỏi ai và hỏi vào lúc nào thì tiện ạ?', 1, 'Biết hỏi ai và hỏi lúc nào thì bạn có lý do để nói chuyện mỗi ngày, rồi dần dần quen nhau.']], w: ['ct', 'ld'] },
          { v: 'tien', pic: 'yen', t: 'Sợ không đủ tiền gửi về nhà', o: [['Lương như vậy có đủ sống không ạ?', 0, 'Đủ hay không còn tùy bạn tiêu gì và gửi về bao nhiêu.'], ['Sau khi trừ thuế, bảo hiểm và tiền nhà, người mới vào nhận khoảng bao nhiêu ạ?', 1, 'Bạn hỏi đúng con số mình cần để tính, như đã làm ở chặng 3.'], ['Có nhiều giờ làm thêm không ạ?', 0, 'Bạn cũng cần biết điều này, nhưng số giờ làm thêm thay đổi theo tháng, nên không dựa vào đó để hứa với gia đình được.']], w: ['ct', 'sp'] },
          { v: 'tieng', pic: 'calendar', t: 'Sợ học tiếng Nhật không kịp', o: [['Muốn đậu N3 trong 12 tháng thì mỗi tuần em cần tự học mấy giờ ạ?', 1, 'Có đích, có thời hạn, nên Thầy Cô tính giúp bạn được ngay.'], ['Em học chậm, không biết có đậu không ạ?', 0, 'Thầy Cô chỉ có thể động viên bạn, vì chưa biết bạn cần giúp chỗ nào.'], ['Có cách nào học nhanh không ạ?', 0, 'Bạn sẽ được chỉ rất nhiều cách, nhưng vẫn chưa biết mình thiếu bao nhiêu giờ học.']], w: ['gv', 'sp'] },
          { v: 'mot', pic: 'house', t: 'Sợ ở một mình, lúc buồn không có ai', o: [['Anh chị có buồn không ạ?', 0, 'Ai cũng có lúc buồn. Biết vậy thì bạn đỡ tủi, nhưng chưa biết phải làm gì.'], ['Tháng đầu ở Nhật, lúc buồn nhất anh chị đã làm gì và gọi cho ai ạ?', 1, 'Bạn sẽ nghe được một chuyện thật và một cách đã giúp được người khác.'], ['Ở đó có nhiều người Việt không ạ?', 0, 'Có người Việt ở gần thì tốt, nhưng chưa chắc đã giúp được bạn lúc cần.']], w: ['sp'] }
        ],
        mg: { h: 'Người quản lý Nhật nghĩ gì khi bạn nói ra nỗi lo?', p: 'Nhiều bạn ngại nói vì sợ bị đánh giá là yếu. Theo bạn, giám đốc của một công ty Nhật có nhân viên nước ngoài sẽ nghĩ thế nào?',
          o: ['Người mới nào cũng lo, cứ để vài tháng là quen', 'Hay lo như vậy thì chưa nên giao việc quan trọng', 'Phải hỏi han thường xuyên, đừng để họ tự xoay xở'], ok: 2,
          v: [{ ja: '外国人材は日本での業務や仕事に様々な不安を抱えています。そこで、活躍のためには、とにかく放ったらかしにしないことが大切です。', vi: 'Nhân viên nước ngoài có nhiều nỗi lo về công việc ở Nhật. Vì vậy, muốn họ làm tốt thì quan trọng nhất là đừng bỏ mặc họ.', who: 'Ông 元山二九郎, giám đốc điều hành công ty máy móc Daichi Trade ở Nagasaki', d: 'Cục Kinh tế Kyushu, 3/2021', u: 'https://www.kyushu.meti.go.jp/seisaku/kokusai/ryugakusei.html' },
            { ja: '1か月に1回のヒアリングを行って、こまめにフォローする体制をつくっています。', vi: 'Mỗi tháng chúng tôi hỏi chuyện nhân viên một lần, để theo sát và giúp kịp thời.', who: 'Ông 北口功幸, chủ tịch công ty điện Kameyama Denki (亀山電機)', d: 'Cục Kinh tế Kyushu, 3/2021', u: 'https://www.kyushu.meti.go.jp/seisaku/kokusai/ryugakusei.html' }],
          s: 'Không phải công ty nào cũng làm được như vậy. Nhưng khi quản lý hỏi “Dạo này em thế nào?”, bạn đừng chỉ trả lời “Dạ, em ổn ạ”. Đó là lúc hợp nhất để đưa ra câu hỏi mà bạn vừa viết.' },
        keep: 'Bạn mang câu nào lên lớp?', kp: 'Bạn chọn một câu, rồi sửa lại theo cách nói của mình nếu muốn.',
        after: 'Nỗi lo để trong đầu thì cứ lặp đi lặp lại. Viết thành câu hỏi rồi thì bạn biết mình cần hỏi ai, và hỏi xong là có việc để làm.' },
      { k: 'habit', key: 'hb4',
          sh: 'Mình cũng có lúc lo và bực lắm. Những lúc đó, mình dừng lại, hít thở vài cái rồi mới làm tiếp.', note: 'Bạn vẫn còn lo cũng không sao. Gọi được tên cảm xúc của mình là bạn đã làm được rồi.', h: 'Nhận biết và điều chỉnh cảm xúc', ic: 'smile', ga: 4, id: 'camxuc',
        why: ['Lúc đang lo hoặc đang bực, mình dễ đọc sót một dòng trong hợp đồng, dễ gật đầu khi chưa hiểu, và dễ trả lời tin nhắn quá nhanh.', 'Kỹ sư còn phải quyết định khi có sự cố, lúc ai cũng đang vội. Gọi được tên cảm xúc của mình rồi dừng lại một chút thì đầu óc sẽ rõ hơn.'],
        w: ['nhận ra mình nghĩ đi nghĩ lại một chuyện', 'sắp trả lời một tin nhắn làm mình bực', 'thấy hồi hộp trước khi nói tiếng Nhật'], a: ['viết điều đang lo và một việc mình có thể làm', 'dừng lại, thở chậm 3 nhịp rồi mới làm tiếp', 'gọi tên cảm xúc: mình đang lo, đang bực hay đang mệt'] }
    ]
  },
  5: {
    part: ['Kiểm tra trước khi gửi', 'Tìm lỗi trong một lá thư gửi bản vẽ', 4],
    steps: [
      { k: 'point', key: 'sk5', ic: 'magnify', tg: 'Làm việc cẩn thận', h: 'Kiểm tra từng điểm', need: 'Bạn kiểm tra đủ 6 điểm, rồi chọn một chỗ để dùng cách này nhé.',
        ph: { f: '45-chi-tay.webp', w: 640, h: 512, by: 'mrhayata', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:Keio_Inokashira_Line_train_conductor_pointing_finger_Shimo-Kitazawa_Station_2020-08-16_.jpg', c: 'Ga Shimo-Kitazawa, Tokyo, năm 2020.', alt: 'Nhân viên tàu điện mặc đồng phục, đeo găng trắng, đứng ở cửa tàu và chỉ tay về phía trước' },
        q: 'Theo bạn, nhân viên tàu điện này đang làm gì?', o: ['Chỉ đường cho một hành khách ở xa', 'Chỉ vào chỗ cần kiểm tra trước khi tàu chạy', 'Ra hiệu cho hành khách lùi lại'], ok: 1,
        w: 'Trước khi tàu chạy, họ chỉ tay vào từng chỗ cần xem để chắc là mình có nhìn thật. Kỹ sư cũng dùng cách này trước khi gửi bản vẽ. Bạn thử nhé.',
        t1: 'Lượt 1: bạn nhìn lướt lá thư', t2h: 'Lượt 2: bạn kiểm tra từng điểm', t3h: 'Kết quả kiểm tra', lt: 'Leader nhờ bạn', l: 'Em gửi bản vẽ giá đỡ động cơ MB-204, bản sửa lần C, cho anh Mori Kenji ở công ty Yamada nhé. Thép SS400, 20 cái, họ cần hàng ngày 19/1.',
        mt: 'Thư bạn sắp gửi', q1: 'Nhìn khoảng 5 giây, bạn thấy mấy chỗ chưa đúng lời leader?', a1: ['0 chỗ', '1 chỗ', '2 chỗ', '3 chỗ', '4 chỗ'],
        t2: 'Bây giờ bạn đi lần lượt từng điểm. Mỗi điểm, bạn nhìn lại lời leader rồi mới bấm.',
        /* [điểm, lời leader, trong thư, 1 = khớp, chuyện xảy ra nếu gửi luôn, hình] */
        c: [
          ['Người nhận', 'leader dặn gửi anh Mori Kenji.', 'Mori Kenta, công ty Yamada', 0, 'Công ty Yamada có hai người họ Mori. Bản vẽ nằm trong hộp thư của người khác, còn anh Kenji vẫn đang chờ.', 'team'],
          ['Số bản vẽ', 'cả hai chỗ đều là MB-204.', 'MB-204, giá đỡ động cơ', 1],
          ['Tệp đính kèm', 'leader dặn gửi bản sửa lần C.', 'MB-204_B.pdf', 0, 'Xưởng làm theo bản B, là bản cũ. 20 cái làm xong có thể phải bỏ hết.', 'plan'],
          ['Vật liệu', 'cả hai chỗ đều là SS400.', 'Thép SS400', 1],
          ['Số lượng', 'cả hai chỗ đều là 20 cái.', '20 cái', 1],
          ['Ngày cần hàng', 'họ cần hàng ngày 19/1.', 'Ngày 29/1', 0, 'Hàng đến trễ 10 ngày, và dây chuyền của khách phải chờ.', 'calendar']
        ],
        bt: 'Nếu gửi luôn thì chuyện gì xảy ra?',
        ct: 'Chỉ tay có giúp bớt nhầm thật không?', ch: { t: 'Số lần bấm nhầm trong 100 lần', u: 'Thí nghiệm của Viện Nghiên cứu Đường sắt Nhật Bản, năm 1994', r: [['Không làm gì', 2.38], ['Gọi tên, không chỉ tay', 1], ['Chỉ tay, không gọi tên', .75, 1], ['Vừa chỉ tay vừa gọi tên', .38]], k: 'Chỉ tay, không gọi tên: số lần nhầm còn khoảng 1/3', n: 'Người tham gia bấm nút theo tín hiệu hiện ra.' },
        quiet: 'Ở nhà hay trong lớp, bạn không cần nói to. Chỉ dùng ngón tay chạm vào từng điểm là đã bớt nhầm nhiều rồi. Khi vào xưởng Nhật, bạn làm theo mọi người: vừa chỉ, vừa nói “Yoshi!” (よし), nghĩa là “Được rồi!”.',
        src: ['Bộ Lao động Nhật, trang An toàn ở chỗ làm', 'https://anzeninfo.mhlw.go.jp/yougo/yougo72_1.html'],
        ut: 'Tuần này bạn thử cách này ở đâu?', up: 'Bạn chọn một chỗ mà mình hay làm nhanh cho xong.',
        use: [['doc', 'Trước khi nộp bài hoặc gửi hồ sơ', 'Chạm vào tên, ngày sinh, số điện thoại, tệp đính kèm'], ['talk', 'Trước khi gửi một tin nhắn quan trọng', 'Chạm vào tên người nhận, giờ hẹn, địa điểm'], ['door', 'Trước khi ra khỏi nhà', 'Chỉ vào bếp, cửa sổ, ổ khóa, ví và điện thoại']],
        after: 'Người mới hay nghĩ kiểm tra nhiều là chậm. Thật ra 30 giây kiểm tra đỡ mất công hơn nhiều so với một ngày làm lại.',
        word: { ja: '指差確認', yomi: 'ゆびさし かくにん', vi: 'Chỉ tay để kiểm tra', note: 'Ở nhà máy, mọi người thường vừa chỉ vừa nói to (指差呼称).' } },
      { k: 'habit', key: 'hb5',
          sh: 'Mình lái tàu nên sợ nhất là đến trễ. Trễ một phút thôi là cả ga phải chờ.', note: 'Nếu biết mình sẽ trễ mà bạn báo sớm, hôm đó vẫn tính là làm được nhé.', h: 'Đúng giờ, đúng hẹn', ic: 'calendar', ga: 5, id: 'som',
        why: ['Ở nhà máy, một người đến trễ thì máy sau phải chờ. Ở công trường, xe bê tông đến lúc 8 giờ thì mọi người phải sẵn sàng từ trước 8 giờ.', 'Khi biết mình sẽ trễ, bạn báo sớm và nói rõ mấy giờ xong. Nhờ vậy, người khác mới tin và giao việc khó hơn cho bạn.'],
        w: ['có giờ học hoặc giờ hẹn', 'nhận một việc có hạn nộp', 'biết là mình sẽ trễ'], a: ['đến nơi trước 5 phút', 'ghi ngay hạn nộp vào lịch, và đặt nhắc trước một ngày', 'nhắn ngay cho người đang chờ và nói rõ mấy giờ mình tới'] }
    ]
  }
};

/* 0.29.0: tạm ẩn phần Trước khi đến lớp ở Đúc kết, Sổ tay và báo cáo. Đổi thành 0 thì hiện lại, bài học viên đã làm vẫn còn. */
window.CDKS_CLASS_OFF = 1;
/* ---------- Trước khi đến lớp: mỗi buổi học một trang, lưu được thành ảnh. k = kiểu trang trong kinds-skill.js ---------- */
var CDKS_CLASS = {
  1: { one: 1, k: 'loi', ses: 'Buổi khai giảng', t: 'Lý do và lời hứa của mình', d: 'Hai lý do, lời nhắn đã ký và một câu để kể trước lớp', at: 'Bạn đọc câu này cho nhóm nghe, rồi nghe lý do của các bạn khác.', q: 'Nếu chỉ được nói một câu về lý do đi Nhật, bạn sẽ nói gì?', ph: 'Ví dụ: Mình muốn 5 năm nữa tự thiết kế được một dây chuyền nhỏ.' },
  2: { one: 1, k: 'so3', ses: 'Học phần 1, buổi 1', t: 'Số liệu 3 ngày', d: 'Một vấn đề của bạn và ba con số đã ghi', at: 'Bạn cho nhóm xem số liệu. Cả nhóm cùng hỏi “vì sao” để tìm nguyên nhân.', q: 'Bạn đếm hoặc đo cái gì?', ph: 'Ví dụ: số phút học tiếng Nhật mỗi tối', u: 'Ba con số', q2: 'Nhìn ba con số, bạn thấy điều gì?', ph2: 'Ví dụ: Ngày thứ hai chỉ còn 10 phút, vì mình về muộn.' },
  3: { one: 1, k: 'hoi3', ses: 'Học phần 1, buổi 2', t: 'Ba câu hỏi công ty', d: 'Đọc to từng câu, rồi mang lên lớp để tập phỏng vấn', at: 'Hai bạn thay nhau làm người phỏng vấn. Bạn chào, giới thiệu tên, rồi hỏi ba câu này.', q: 'Bạn đọc to từng câu 3 lần. Đọc trôi chảy câu nào thì đánh dấu câu đó.' },
  4: { k: 'lo1', ses: 'Học phần 1, buổi 3', t: 'Một nỗi lo đã đổi thành câu hỏi', d: 'Câu hỏi của bạn và người bạn sẽ hỏi', at: 'Bạn hỏi câu này với Thầy Cô hoặc senpai được mời đến, rồi ghi lại câu trả lời.', q: 'Nếu đã hỏi được rồi, bạn ghi câu trả lời ở đây', ph: 'Chưa hỏi thì để trống cũng được nhé.' },
  5: { k: 'bao', ses: 'Học phần 1, buổi 4', t: 'Báo cáo thói quen', d: 'Một trang để nói trong 1 phút ở cuối Học phần 1', at: 'Mỗi bạn nói 1 phút theo trang này. Nói đúng những gì mình đã làm, kể cả những ngày không làm được.',
    pick: 'Bạn báo cáo về thói quen nào?', none: 'Bạn chưa chọn thói quen nào để rèn. Bạn mở phần thói quen của một ga, chọn một thói quen, rồi quay lại đây sau vài ngày nhé.',
    days: 'Trong 21 ngày gần đây, bạn làm được mấy ngày?', dn: 'Bạn mở Shin-routine trên Oden Hub để đếm cho đúng. Chưa rèn đủ 21 ngày thì bạn đếm số ngày đã làm.',
    ch: 'Bạn thấy có gì thay đổi?', cp: 'Ví dụ: Sáng dậy mình biết ngay việc đầu tiên cần làm.',
    hd: 'Những ngày không làm được thì thường là vì sao?',
    /* [lý do, các cách sửa] */
    h: [['Mình quên', ['Làm ngay sau một việc ngày nào cũng làm', 'Dán giấy nhắc ở chỗ mình hay nhìn']], ['Mệt hoặc về muộn', ['Hôm nào mệt thì chỉ làm trong 1 phút', 'Chuyển sang buổi sáng hoặc giờ nghỉ trưa']], ['Việc hơi nhiều so với sức mình', ['Bớt lại còn một nửa', 'Tạm dừng một thói quen khác để tập trung']], ['Ngại, sợ người khác để ý', ['Bắt đầu với một người mình thấy dễ nói chuyện', 'Rủ một bạn trong lớp cùng làm']], ['Mình không bỏ ngày nào', ['Giữ như cũ thêm 21 ngày nữa', 'Tăng độ khó lên một chút']]],
    fx: 'Từ tuần sau, bạn sẽ sửa thế nào?', sp: 'Tập nói 1 phút', sh: 'Bạn đọc theo dàn ý này, rồi thêm lời của mình.' }
};

/* nối các màn mới vào ga; content-skill2.js dùng lại hàm này. part[3] = 2: chặng chỉ có thói quen, không có góc kỹ năng.
   Từ 0.20.21, ga có cả hai thì tách thành hai chặng: Góc kỹ năng (số phút ở part[2]) và Thói quen (2 phút). */
window.CDKS_ADDSK = function (SK, CL) {
  'use strict';
  var W = window, n, p, a, z, e, h; W.CDKS_CLASS = W.CDKS_CLASS || {};
  for (n in SK) {
    z = SK[n]; a = W.CDKS_ACTS[n]; p = W.CDKS_GA.parts[n];
    e = a.steps.length + z.steps.length; h = z.steps[z.steps.length - 1]; h = z.steps.length > 1 && h.k === 'habit' ? h : null;
    p.push([z.part[0], z.part[1], a.steps.length + 1, h ? e - 1 : e, z.part[2], z.part[3] || 1]); /* số ở cuối: 1 là Góc kỹ năng, 2 là Thói quen */
    if (h) p.push([h.h, 'Chọn một việc nhỏ để làm mỗi ngày', e, e, 2, 2]);
    a.steps = a.steps.concat(z.steps); a.src = (a.src || []).concat(z.steps.reduce(function (l, s) { var x = s.end ? [[s.end.d, s.end.u]] : s.mg ? [[s.mg.v[0].d + ', chuyện các công ty có nhân viên nước ngoài', s.mg.v[0].u]] : []; if (s.src) x = x.concat(typeof s.src[0] === 'string' ? [s.src] : s.src); return l.concat(x, s.nsrc ? [s.nsrc] : []); }, []));
  }
  for (n in CL) W.CDKS_CLASS[n] = CL[n];
};
window.CDKS_ADDSK(CDKS_SKILL, CDKS_CLASS);
window.CDKS_ACTS[4].saved.push(['sk4', 'Nỗi lo đã đổi thành câu hỏi']);
