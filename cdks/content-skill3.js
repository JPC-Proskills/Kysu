/* =========================================================
   CDKS · GÓC KỸ NĂNG, THÓI QUEN, TRƯỚC KHI ĐẾN LỚP CỦA GA 14 ĐẾN 19 (content-skill3.js), từ bản 0.20.0.
   Nạp sau content-skill2.js và dùng lại CDKS_ADDSK ở content-skill.js. Cách chơi nằm ở kinds-skill3.js.
   Góc kỹ năng: ga 14, 17, 18, 19. Thói quen: ga 14, 17, 18, 19. Ga 15, 16 chỉ hỏi thăm thói quen đang rèn (CDKS_HCHK).
   ========================================================= */
(function (W) {
  'use strict';
  var OTSUKA = 'https://www.otksm.co.jp/wp-content/uploads/2023/03/%E3%82%AB%E3%82%A4%E3%82%BC%E3%83%B3%E6%88%A6%E5%A3%AB.pdf', YATABE = 'https://www.yatabenp.jp/blog/think/5104/', DAIKO = 'https://www.kansai.meti.go.jp/2kokuji/jireishokai/img/daiko.pdf', KAWAI = 'https://www.itmedia.co.jp/business/spv/1803/27/news033.html', PERSOL = 'https://client.persol-hrpartners.co.jp/case/vietnam_02';
  var SK = {
    14: {
      part: ['Một bản vẽ, bốn người', 'Mỗi người biết một phần, cả nhóm mới làm xong', 5],
      steps: [
        { k: 'quad', key: 'sk14', ic: 'team', tg: 'Làm việc nhóm: hỏi đúng người', h: 'Bản vẽ còn thiếu 4 chỗ. Bạn hỏi ai?', need: 'Bạn điền đủ 4 chỗ, chọn bu lông, rồi trả lời 2 câu cuối nhé.',
          p: 'Nhóm bạn làm một giá đỡ để gắn máy ảnh lên bệ máy của khách. Bạn giữ bản vẽ lắp. Ba người còn lại, mỗi người biết một phần mà bạn không biết.',
          tp: 'Bạn bấm vào một chỗ có dấu hỏi, rồi chọn người để hỏi.',
          who: [['Minh', 'Lo vật liệu, biết trong kho có gì', '#2C5BC4'], ['Hoa', 'Nói chuyện với khách qua điện thoại', '#B4477A'], ['Anh Tanaka', 'Thợ ở xưởng, sẽ cắt, khoan và đi lắp', '#1B7F4B']],
          /* n: tên chỗ trống, v: chữ điền vào hình, r: số thứ tự người biết, a: câu trả lời của ba người */
          b: [
            { n: 'Tấm thép dày bao nhiêu?', v: '6 mm', r: 0, a: ['“Trong kho còn tấm 6 mm. Muốn tấm 8 mm thì phải đợi 2 tuần.”', '“Cái này mình không rõ. Bạn hỏi người lo vật liệu thử xem.”', '“Có tấm nào thì anh cắt tấm đó. Em hỏi Minh nhé.”'] },
            { n: 'Lỗ khoan rộng bao nhiêu?', v: '9 mm', r: 2, a: ['“Mình chỉ biết trong kho có bu lông M8 thôi. Khoan bao nhiêu thì bạn hỏi xưởng nhé.”', '“Khách không nói gì về chuyện này.”', '“Bu lông M8 thì bên anh khoan 9 mm. Rộng hơn một chút cho dễ lắp.”'] },
            { n: 'Bệ máy của khách dày bao nhiêu?', v: '12 mm', r: 2, a: ['“Bệ máy của khách thì mình chưa thấy bao giờ.”', '“Mình chỉ gọi điện thôi, chưa đến đó. Tuần trước anh Tanaka có đến tận nơi đấy.”', '“Tuần trước anh đến đo rồi. Dày 12 mm.”'] },
            { n: 'Bề mặt sơn hay mạ kẽm?', v: 'Mạ kẽm', r: 1, a: ['“Trong kho có cả hai. Bạn hỏi xem khách muốn gì.”', '“Khách gắn máy ngoài trời, gần biển, nên họ muốn mạ kẽm cho đỡ gỉ.”', '“Sơn hay mạ anh cũng làm được. Phải xem khách dùng ở đâu.”'] }
          ],
          bt: 'Bây giờ bạn chọn được bu lông', bp: 'Bu lông phải đi qua tấm thép, bệ máy, vòng đệm và đai ốc, rồi dư ra khoảng 2 đến 3 vòng ren.', sum: [['Tấm thép (Minh)', 6], ['Bệ máy (anh Tanaka)', 12], ['Vòng đệm', 1.6], ['Đai ốc M8', 6.5]], tot: 'Cộng lại',
          bq: 'Trong kho có 4 loại bu lông M8. Bạn chọn loại dài bao nhiêu?', bo: [['20 mm', 0, 'Ngắn quá, chưa chạm tới đai ốc.'], ['25 mm', 0, 'Thiếu một chút nên đai ốc không siết hết ren, dễ tuột ra.'], ['30 mm', 1, 'Dư gần 4 mm, tức là khoảng 3 vòng ren. Vừa đẹp.'], ['40 mm', 0, 'Siết được, nhưng dư ra gần 14 mm, dễ vướng dây điện của máy ảnh.']],
          bw: 'Con số này phải ghép từ hai người. Minh không biết bệ máy dày bao nhiêu, còn anh Tanaka không biết trong kho còn tấm nào. Không ai trong nhóm tự tính ra được.',
          cq: 'Bản vẽ đủ số rồi, xưởng đang chờ. Bạn làm gì tiếp?', co: [['Gửi ngay cho xưởng để kịp giờ', 0, 'Xưởng cắt xong 20 cái. Hôm sau Hoa mới nhắc là khách đã đổi khoảng cách hai lỗ. Cả 20 cái phải làm lại.'], ['Tự đọc lại bản vẽ thêm một lần', 0, 'Đọc lại thì tốt, nhưng bạn chỉ thấy được những gì mình đã biết. Chỗ sai lại nằm ở điều bạn chưa biết.'], ['Hỏi cả nhóm: “Còn điều gì mà mình chưa biết không?”', 1, 'Hoa giật mình: “À, hôm qua khách đổi máy ảnh. Hai lỗ phải cách nhau 50 mm, không phải 40. Mình tưởng mọi người biết rồi.”']],
          p0: '40', p1: '50',
          dq: 'Bạn nói gì với Hoa?', dl: [['“Chuyện quan trọng vậy mà sao giờ bạn mới nói?”', 0, 'Hoa xin lỗi. Nhưng lần sau, Hoa sẽ ngại nói ra những điều mình không chắc.'], ['“Thôi được rồi, để mình tự sửa.”', 0, 'Bản vẽ sửa xong, nhưng chuyện này sẽ xảy ra lần nữa, vì nhóm chưa có chỗ chung để báo thay đổi.'], ['“May quá, vẫn chưa cắt. Lần sau khách đổi gì thì mình nhắn ngay vào nhóm chung nhé.”', 1, 'Hoa thấy nhẹ người, và cả nhóm có một cách làm mới. Sau này ai nghe được gì cũng nhắn vào đó.']],
          why: 'Trong nhóm, ai cũng hay nghĩ “chắc mọi người biết rồi”. Vì vậy, trước khi chốt một việc, bạn hỏi thêm một câu: còn ai biết điều gì mà cả nhóm chưa biết không?',
          v: { cap: 'Một trưởng phòng kỹ thuật nói về ba kỹ sư người Việt', ja: '疑問に思った部分は納得するまで聞いてくるし、他部署とも積極的にやりとりしています。', vi: 'Chỗ nào thắc mắc thì các bạn hỏi đến khi hiểu mới thôi, và cũng chủ động trao đổi với các phòng khác.', who: 'Ông Motomura (本村), trưởng phòng kỹ thuật một công ty làm xe công trình có khoảng 200 nhân viên', d: 'Trang của Persol Excel HR Partners, trang không ghi ngày', u: PERSOL },
          jt: 'Hai câu dùng được ngay trong nhóm', j: [{ ja: 'ほかに 変わった ことは ありますか。', yomi: 'ほかに かわった ことは ありますか。', vi: 'Còn gì thay đổi nữa không ạ?' }, { ja: '終わりました。何か 手伝う ことは ありますか。', yomi: 'おわりました。なにか てつだう ことは ありますか。', vi: 'Em làm xong rồi ạ. Có việc gì em giúp được không?' }],
          after: 'Ở công ty Nhật, phần của bạn xong thì vẫn chưa gọi là xong. Cả nhóm xong thì mới là xong.',
          word: { ja: '共有します', yomi: 'きょうゆうします', vi: 'Em xin chia sẻ để cả nhóm cùng biết', note: 'Bạn dùng khi gửi một thông tin vào nhóm chung. Ví dụ: 変更を 共有します。' },
          src: [['Persol Excel HR Partners: ba kỹ sư Việt Nam ở công ty làm xe công trình', PERSOL]] },
        { k: 'habit', key: 'hb14', h: 'Giúp đỡ một việc', ic: 'team', ga: 14, id: 'giup',
          why: ['Tuần nào cũng có người bận hơn bạn, và cũng có tuần bạn là người bận nhất. Người hay giúp người khác thì lúc cần cũng dễ nhờ hơn.', 'Giúp một việc nhỏ còn cho bạn biết người khác đang làm gì. Biết việc của nhau thì cả nhóm ít bị sót.'],
          w: ['làm xong phần của mình', 'thấy một bạn đang loay hoay', 'học nhóm xong'], a: ['hỏi “có việc gì mình giúp được không?”', 'nhận giúp một việc nhỏ', 'chỉ lại một điều mà mình vừa hiểu'],
          note: 'Giúp một việc nhỏ thôi là đủ, đừng nhận nhiều đến mức mình không kịp học. À, ga này cũng nói về sức khỏe. Nếu bạn hay thức khuya thì trong Shin-routine có thẻ “Ngủ đủ giấc”, bạn thấy cần thì thêm nhé.' }
      ]
    },
    17: {
      part: ['Một sự cố, báo cho bốn người', 'Cùng một chuyện, mỗi người cần nghe một phần khác', 5],
      steps: [
        { k: 'four', key: 'sk17', ic: 'wrench', tg: 'Báo cáo, liên lạc, xác nhận', h: 'Có 12 cái bị lỗi. Bạn báo thế nào?', need: 'Bạn chọn người báo đầu tiên, rồi gửi đủ 4 tin nhé.',
          p: '10 giờ 20 sáng. Bạn đo lại và thấy 12 trong 200 cái giá đỡ có lỗ lệch 0,3 mm. Lô hàng đã giao cho khách lúc 9 giờ. Chương trình của máy số 3 mới được đổi hôm qua.',
          fq: 'Bạn báo cho ai trước tiên?', fo: [['Khách hàng, vì hàng đang ở chỗ họ', 0, 'Khách hỏi ngay: “Bao giờ đổi? Có phải dừng lắp không?” Bạn chưa trả lời được, vì chưa ai trong công ty quyết định. Bạn mới vào làm thì nên báo cấp trên trước.'], ['Trưởng phòng, dù chưa biết hết nguyên nhân', 1, 'Đúng rồi. Trưởng phòng quyết định được việc báo khách và cho xe đi đổi. Báo sớm 10 phút có ích hơn là đợi 1 tiếng để tìm cho ra nguyên nhân.'], ['Chưa báo ai, đo lại hết 200 cái cho chắc', 0, 'Hàng đang ở chỗ khách, bạn không đo hết được. Trong lúc đó, khách có thể đã lắp cái bị lỗi vào máy.']],
          /* mẩu thông tin để chọn */
          c: { a: '12 cái có lỗ lệch 0,3 mm', b: 'Hàng đã giao cho khách lúc 9 giờ', d: 'Em đã cho dừng máy số 3', n: 'Có thể là do chương trình mới đổi hôm qua', k: 'Cách tìm cái bị lỗi: đo lỗ bên trái', e: 'Đề nghị: đổi 12 cái trong chiều nay', x: 'Tên người đã đổi chương trình', o: 'Từ giờ đến 15 giờ, chạy máy số 2 thay', h: 'Công ty xin lỗi và sẽ đổi 12 cái trước 16 giờ', i: 'Xin tạm dừng mạ lô này, để riêng ra', g: '16 giờ sẽ cho người đến lấy về kiểm tra', t: 'Các bước sửa chương trình của máy số 3' },
          sp: 'Mỗi người chỉ có một phút để nghe. Bạn chọn 3 điều mà người đó cần nhất rồi bấm Gửi.',
          /* o: các mẩu hiện ra, y: ba mẩu cần, m: người nhận hỏi gì khi thiếu, z: phản ứng khi thừa, ok: khi đủ */
          to: [
            { n: 'Trưởng phòng', w: 'cấp trên', s: 'Nghe xong, Trưởng phòng phải quyết định.', pic: 'office', o: ['a', 'x', 'b', 't', 'e'], y: ['a', 'b', 'e'],
              m: { a: '“Lỗi gì, bao nhiêu cái?”', b: '“Hàng đang ở đâu? Khách đã nhận chưa?”', e: '“Vậy em định xử lý thế nào?”' }, z: { x: '“Ai làm thì để sau. Bây giờ cần lo cho khách trước.”', t: '“Phần sửa máy thì em nói với tổ máy nhé.”' }, ok: '“Được. Em chuẩn bị 12 cái mới, tôi gọi cho khách trước để xin lỗi.”',
              j: { ja: 'すみません、不良が 12個 ありました。もう お客様に 送りました。', yomi: 'すみません、ふりょうが じゅうにこ ありました。もう おきゃくさまに おくりました。', vi: 'Em xin lỗi, có 12 cái bị lỗi ạ. Hàng đã gửi cho khách rồi ạ.' } },
            { n: 'Bạn làm ca chiều', w: 'đồng nghiệp', s: 'Nghe xong, bạn ấy phải làm tiếp ở máy.', pic: 'gear', o: ['h', 'd', 'n', 'x', 'o'], y: ['d', 'n', 'o'],
              m: { d: '“Ủa, máy số 3 đang chạy hay đang dừng vậy?”', n: '“Vì sao dừng? Mình bật lại có được không?”', o: '“Vậy chiều nay mình làm ở máy nào?”' }, z: { h: '“Mình không gặp khách nên chưa cần biết phần này.”', x: '“Nói tên vậy bạn ấy ngại lắm. Mình chỉ cần biết máy bị gì.”' }, ok: '“Mình hiểu rồi. Mình chạy máy số 2, không đụng đến máy số 3.”',
              j: { ja: '3番の 機械は 止めて います。使わないで ください。', yomi: 'さんばんの きかいは とめて います。つかわないで ください。', vi: 'Máy số 3 đang dừng. Bạn đừng dùng nhé.' } },
            { n: 'Công ty khách', w: 'khách hàng', s: 'Trưởng phòng đã gọi xin lỗi, và nhờ bạn viết thư gửi theo.', pic: 'plan', o: ['a', 'n', 'k', 'd', 'h'], y: ['a', 'k', 'h'],
              m: { a: '“Lỗi ở đâu, bao nhiêu cái?”', k: '“Trong 200 cái, làm sao biết cái nào bị lỗi?”', h: '“Bao giờ có hàng mới?”' }, z: { n: '“Có thể là do…? Vậy là chưa chắc à?” Khi chưa kiểm tra xong, bạn viết là sẽ báo nguyên nhân sau.', d: '“Chuyện máy móc bên trong thì công ty mình lo. Tôi cần biết hàng của tôi thế nào.”' }, ok: '“Chúng tôi sẽ để riêng 12 cái đó. Cảm ơn đã báo ngay trong buổi sáng.”',
              j: { ja: 'ご迷惑を おかけして、申し訳ありません。今日中に 交換いたします。', yomi: 'ごめいわくを おかけして、もうしわけありません。きょうじゅうに こうかんいたします。', vi: 'Chúng tôi xin lỗi vì đã gây phiền. Trong hôm nay, chúng tôi sẽ đổi hàng.' } },
            { n: 'Công ty mạ kẽm', w: 'đối tác', s: 'Họ đang giữ 60 cái cùng lô để mạ.', pic: 'swap', o: ['i', 'b', 'k', 'x', 'g'], y: ['i', 'k', 'g'],
              m: { i: '“Vậy bên tôi mạ tiếp hay dừng?”', k: '“Có cần bên tôi xem giúp cái nào bị lỗi không?”', g: '“Bao giờ bên bạn đến lấy? Kho của tôi chật lắm.”' }, z: { b: '“Chuyện của khách bên bạn thì tôi không cần biết đâu.” Chuyện với khách hàng nào thì chỉ nói với khách hàng đó.', x: '“Ai làm thì tôi đâu có biết.”' }, ok: '“May quá, chưa mạ. Bên tôi để riêng ra rồi, 16 giờ bạn đến nhé.”',
              j: { ja: 'すみませんが、作業を いったん 止めて いただけますか。', yomi: 'すみませんが、さぎょうを いったん とめて いただけますか。', vi: 'Xin lỗi, bên anh tạm dừng công việc giúp chúng tôi được không ạ?' } }
          ],
          why: 'Bốn người nghe bốn tin khác nhau, nhưng không tin nào nói sai. Trước khi báo, bạn tự hỏi một câu: nghe xong thì người này phải làm gì? Trả lời được câu đó thì bạn biết cần nói gì và bỏ gì.',
          v: { cap: 'Điều một Giám đốc dặn nhân viên', ja: '失敗したことを隠すと大変な問題につながります', vi: 'Nếu giấu chuyện mình làm sai thì sẽ dẫn đến vấn đề rất lớn.', n: 'Ở công ty của ông, quy tắc là: “Làm sai thì báo cáo cho đàng hoàng.”', who: 'Ông Sawai Hiroshi (沢井弘志), Giám đốc công ty Daiko Seisakusho', d: 'Cục Kinh tế Kansai, phỏng vấn tháng 7/2021', u: DAIKO },
          after: 'Gửi xong bốn tin thì vẫn còn một bước: xác nhận. Đến 16 giờ, bạn hỏi lại xem khách đã nhận hàng mới chưa, rồi báo cho Trưởng phòng một câu là đã xong.',
          word: { ja: '不良', yomi: 'ふりょう', vi: 'Hàng lỗi', note: 'Ở xưởng, bạn sẽ nghe từ này hằng ngày. 不良が 3個 あります là “có 3 cái bị lỗi”.' },
          src: [['Cục Kinh tế Kansai: phỏng vấn Daiko Seisakusho, 7/2021', DAIKO]] },
        { k: 'habit', key: 'hb17', note: 'Một câu ngắn là đủ: việc gì, đã xong chưa, còn vướng chỗ nào.', h: 'Báo cáo và xác nhận', ic: 'talk', ga: 17, id: 'horenso',
          why: ['Gặp khó khăn mà nói sớm với một người thì chuyện nhỏ không thành chuyện lớn. Nhưng lúc đang rối thì khó mở miệng lắm. Ngày thường quen báo rồi thì lúc đó mới nói được.', 'Bạn tập ngay ở lớp được: thầy cô giao bài, bạn làm xong thì báo một câu. Đừng đợi thầy cô hỏi.'],
          w: ['làm xong một việc được giao', 'thấy mình sắp trễ hoặc làm sai', 'biết có người đang đợi việc của mình'], a: ['báo ngay trong ngày hôm đó', 'nhắn một câu có con số và có giờ', 'báo một câu, rồi hỏi người đó cần gì thêm không'] }
      ]
    },
    18: {
      part: ['Kaizen 5 phút', 'Tìm chỗ mất công trong xưởng, rồi viết một phiếu đề xuất', 5],
      steps: [
        { k: 'kzn', key: 'sk18', ic: 'bulb', tg: 'Dám hỏi, dám cải tiến', h: 'Trong xưởng này, chỗ nào đang mất công?', need: 'Bạn tìm ít nhất 4 chỗ, chọn một đề xuất, rồi viết phiếu của mình nhé.',
          p: 'Ở ga này, bạn vừa sửa kế hoạch của mình cho tốt hơn. Người Nhật gọi việc sửa từng chút một như vậy là kaizen (改善, cải tiến). Bạn thử nhìn một xưởng nhỏ như người làm kaizen nhé.',
          tp: 'Bạn bấm vào những chỗ làm người ta mất thời gian hoặc mất sức. Có 5 chỗ.', no: 'Chỗ này đang ổn. Bạn nhìn xem ai đang phải đi, tìm, đợi, cúi hoặc làm lại nhé.',
          s: [
            { k: 'di', n: 'Đi xa để lấy cờ lê', d: 'Tủ dụng cụ ở tận cuối xưởng. Mỗi lần cần cờ lê là phải đi 20 bước, rồi 20 bước quay về.' },
            { k: 'tim', n: 'Tìm trong thùng lộn xộn', d: 'Ốc các cỡ để chung một thùng. Muốn lấy ốc M8 thì phải bới một lúc.' },
            { k: 'cui', n: 'Cúi xuống sàn nhiều lần', d: 'Thùng hàng để dưới sàn. Mỗi lần lấy một cái là phải cúi một lần, đến chiều thì đau lưng.' },
            { k: 'doi', n: 'Đứng đợi máy chạy', d: 'Máy chạy 3 phút thì người đứng nhìn 3 phút, trong khi bàn bên cạnh còn việc lau và đo.' },
            { k: 'du', n: 'Làm dư, chất đống', d: 'Xưởng làm trước rất nhiều cái mà chưa ai cần. Hàng chiếm lối đi, và nếu có lỗi thì cả đống cùng bị lỗi.' }
          ],
          pq: 'Ba đề xuất đang nằm trên bàn Trưởng xưởng. Bạn duyệt cái nào trước?',
          po: [
            { t: 'Treo cờ lê lên bảng ngay cạnh máy', q: ['0 yên', 'Bớt 48 giờ mỗi năm'], ok: 1, w: 'Làm được ngay chiều nay, không tốn tiền. Nếu thấy không hợp thì ngày mai treo lại chỗ cũ.' },
            { t: 'Mua một cánh tay robot để lấy hàng', q: ['5.000.000 yên', 'Bớt 100 giờ mỗi năm'], w: 'Ý này không sai, nhưng phải xin tiền, chọn máy và đợi mấy tháng. Bạn thử cách rẻ trước, rồi mới biết có cần robot không.' },
            { t: 'Tháo nắp che máy cho đỡ phải mở', q: ['0 yên', 'Bớt 30 giờ mỗi năm'], w: 'Không được. Nắp che là để tay không chạm vào dao đang quay. Cải tiến mà kém an toàn hơn thì không phải là cải tiến.' }
          ],
          cal: '24 giây × 30 lần mỗi ngày × 240 ngày = 48 giờ mỗi năm. Chuyện chỉ 24 giây mà cộng lại thành 6 ngày làm việc.',
          v2: { cap: 'Trước khi bỏ một bước, hãy hỏi người làm lâu năm', ja: 'これは良いけど、これは止めろ', vi: 'Cái này thì tốt, còn cái này thì dừng lại.', n: 'Ông kể rằng có những bước mà kỹ sư trẻ thấy thừa, nhưng thợ lâu năm biết vì sao phải có. Vì vậy, kỹ sư và thợ cùng bàn xem giữ cái gì, bỏ cái gì.', who: 'Ông Kawai Mitsuru (河合満), lúc đó là Phó Giám đốc Toyota, đi lên từ thợ ở xưởng', d: 'ITmedia, 27/3/2018', u: KAWAI },
          mt: 'Phiếu đề xuất của bạn', mp: 'Bạn không cần đợi đến lúc vào công ty. Bạn chọn một việc mà ngày nào mình cũng làm và thấy mất công, ở nhà hoặc ở lớp đều được.',
          sg: ['Tìm chìa khóa hoặc thẻ', 'Tìm tài liệu trong điện thoại', 'Xếp hàng lấy cơm', 'Đợi máy tính mở lên', 'Tìm vở và bút trước giờ học'],
          f: { v: ['Việc đang mất công', 'Ví dụ: Tìm vở và bút trước giờ học'], w: ['Bạn đề xuất làm thế nào?', 'Ví dụ: Để hết đồ học tiếng Nhật vào một túi, treo ở cửa.'] }, mn: ['Bây giờ mất', 'Sau khi sửa còn', 'phút mỗi ngày'], sv: 'Mỗi năm bớt được khoảng {h} giờ', sv0: 'Bạn bấm dấu cộng, dấu trừ để tính', svn: 'Thời gian sau khi sửa phải ít hơn bây giờ nhé.',
          v: { cap: 'Người Nhật cũng không cần viết phiếu cho hay', ja: '極端にいえば写真だけでも構いません。', vi: 'Nói thẳng ra thì chỉ nộp một tấm ảnh cũng được.', n: 'Công ty của ông nhận cả phiếu viết bằng tiếng nước ngoài hoặc chữ La-tinh, và cả ý tưởng học theo phòng khác. Trước đây mỗi năm có khoảng 100 phiếu, đến năm 2021 thì hơn 10.000 phiếu.', who: 'Ông Otsuka Keiichiro (大塚敬一郎), Chủ tịch công ty Otsuka Sangyo Material, tỉnh Shiga', d: 'Tạp chí Kojo Kanri, số tháng 1/2023', u: OTSUKA },
          after: 'Vào công ty, bạn là người mới nên thấy được những chỗ mà người làm lâu năm đã quen mắt. Vài tháng đầu là lúc bạn nên ghi lại nhiều nhất.',
          word: { ja: 'こう したら どうですか', yomi: 'こう したら どうですか', vi: 'Làm như thế này thì sao ạ?', note: 'Bạn dùng câu này khi đưa ra một ý, rồi chỉ vào hình hoặc ảnh. Trước đó, bạn nên hỏi vì sao đang làm theo cách cũ: どうして この やり方ですか。' },
          src: [['Tạp chí Kojo Kanri 1/2023: phong trào kaizen ở Otsuka Sangyo Material', OTSUKA], ['ITmedia: phỏng vấn ông Kawai Mitsuru, Toyota, 27/3/2018', KAWAI]] },
        { k: 'habit', key: 'hb18', note: 'Tuần nào chưa nghĩ ra, bạn hỏi một người bạn: “Việc nào làm bạn mất thời gian nhất?”', h: 'Mỗi tuần đề xuất một cải tiến', ic: 'bulb', ga: 18, id: 'viecko', hc: 'Dám thử việc khó', up: 11,
          ut: 'Bây giờ bạn lên mức khó hơn: ngoài việc dám nói, bạn đưa ra một ý để việc chung tốt hơn.',
          why: ['Đưa ra một ý thì ai cũng ngại, vì sợ người khác chê. Tập với những chuyện nhỏ ở lớp trước thì vào công ty bạn sẽ bớt ngại.', 'Ý của bạn không cần lớn. Bớt được một phút mỗi ngày cho cả lớp 20 người thì một tháng cũng được mấy tiếng rồi.'],
          w: ['phải làm lại một việc lần thứ hai', 'mất thời gian đi tìm đồ hoặc tìm bài', 'học xong buổi cuối tuần'], a: ['viết một câu đề xuất vào sổ', 'nghĩ một cách nhanh hơn rồi thử luôn', 'kể với thầy cô hoặc cả nhóm một ý để làm tốt hơn'] }
      ]
    },
    19: {
      part: ['Khách muốn nhận hàng sớm 3 ngày', 'Giữ chất lượng, chi phí và ngày giao cùng một lúc', 5],
      steps: [
        { k: 'qcd', key: 'sk19', ic: 'scale', tg: 'Chất lượng, chi phí, ngày giao', h: 'Khách muốn sớm 3 ngày. Bạn trả lời sao?', need: 'Bạn trả lời khách, tìm ra cách làm mà cả 3 người đều đồng ý, rồi chọn câu cuối nhé.',
          p: 'Công ty bạn đang làm 300 cái giá đỡ, hẹn giao sau 10 ngày. Sáng nay, khách gọi: “Bên tôi cần sớm hơn 3 ngày, được không?” Trưởng phòng hỏi ý bạn.',
          rq: 'Bạn trả lời khách thế nào?', ro: [['“Vâng, được ạ. Chúng tôi sẽ cố gắng.”', 0, 'Khách mừng và xếp lịch theo 7 ngày. Nhưng bạn chưa hỏi xưởng. Nếu không kịp, khách còn giận hơn là bị từ chối từ đầu.'], ['“Không được ạ. Đã hẹn 10 ngày rồi.”', 0, 'Nói rõ thì tốt, nhưng khách chưa biết là còn cách nào khác không. Lần sau, có thể họ tìm công ty khác.'], ['“Tôi sẽ kiểm tra với xưởng và trả lời trước 15 giờ hôm nay ạ.”', 1, 'Khách biết khi nào có câu trả lời, còn bạn có thời gian để tính. Bây giờ bạn tính thử nhé.']],
          st: 'Bạn thử tính với xưởng', sp: 'Bạn đổi từng dòng rồi xem ba người nói gì. Các con số ở đây là giả định, để bạn tập tính.',
          l: { ot: ['Làm thêm buổi tối', 'buổi'], ex: ['Thuê công ty khác hàn giúp', ['Không', 'Có']], in: ['Kiểm tra', ['Cả 300 cái', 'Một phần', 'Bỏ qua']], sp: ['Giao hàng', ['Một lần', 'Giao trước 100 cái']] },
          ask: 'Hỏi khách: ngày thứ 7 cần bao nhiêu cái?', asked: 'Khách trả lời: “Ngày thứ 7 bên tôi chỉ lắp thử, cần 100 cái thôi. Phần còn lại 10 ngày cũng được.”', askt: 'Vẫn có người chưa đồng ý. Có một điều bạn chưa hỏi khách.',
          g: ['Ngày giao', 'Chi phí thêm', 'Lỗi có thể lọt'],
          f: [['Khách hàng', 'plan'], ['Giám đốc', 'office'], ['Tổ trưởng ở xưởng', 'wrench']],
          say: { k0: '“Vẫn trễ hơn ngày tôi cần.”', k1: '“Kịp ngày, nhưng nếu có hàng lỗi thì tôi phải dừng cả dây chuyền.”', k2: '“100 cái đầu kịp ngày lắp thử. Cảm ơn nhé.”', k3: '“Kịp ngày rồi, cảm ơn nhé.”', k4: '“Khoan đã. Ngày thứ 7 tôi mới cần 100 cái, sớm hơn thì tôi không có chỗ để.”', g0: '“Lô này lãi khoảng 250.000 yên. Tốn thêm vậy thì gần như làm không công.”', g1: '“Chi phí như vậy thì được.”', x0: '“Làm thêm nhiều tối liền như vậy, anh em mệt thì dễ bị thương.”', x1: '“Được, xưởng làm được.”' },
          win: 'Cả ba người đều đồng ý. Bạn không làm nhanh hơn bao nhiêu, bạn chỉ hỏi đúng một câu. Khách cần đúng ngày cho 100 cái, chứ không phải cho cả 300 cái.',
          v: { cap: 'Một Giám đốc viết cho nhân viên của mình', ja: '物理的に無理なものは「できません」と言うべき。', vi: 'Việc gì thực sự không làm được thì nên nói là “không làm được”.', n: 'Ông viết thêm: “Đáp ứng yêu cầu của khách thì tất nhiên là quan trọng, nhưng điều gì họ nói cũng ‘vâng, vâng’ thì là tự làm khó mình.”', who: 'Ông Yatabe Tsuyoshi (谷田部剛), Giám đốc công ty làm bảng tên máy Yatabe Meiban', d: 'Blog của công ty, 28/8/2026', u: YATABE },
          mq: 'Khi bị giục, bạn hay làm gì nhất?', mo: [['Mình hay nhận lời ngay', 'Lần sau, bạn nói: “Em kiểm tra rồi trả lời trước 15 giờ nhé.” Nhận lời chậm một chút thì giữ lời dễ hơn.'], ['Mình hay làm nhanh và bỏ bước kiểm tra', 'Bạn chọn trước một bước không bao giờ bỏ, ví dụ đọc lại con số một lần. Gấp đến đâu cũng giữ bước đó.'], ['Mình hay tự làm hết, không nhờ ai', 'Khi thấy không kịp, bạn chia việc ra và nhờ đúng một phần nhỏ. Người khác dễ nhận lời giúp hơn.']],
          j: [{ ja: '確認して、3時までに お返事します。', yomi: 'かくにんして、さんじまでに おへんじします。', vi: 'Tôi sẽ kiểm tra và trả lời trước 3 giờ ạ.' }, { ja: '100個だけ 先に 送っても いいですか。', yomi: 'ひゃっこだけ さきに おくっても いいですか。', vi: 'Chúng tôi gửi trước 100 cái có được không ạ?' }],
          after: 'Kế hoạch 5 năm của bạn cũng có ba thứ này: làm cho tốt, tốn bao nhiêu tiền và sức, và xong khi nào. Khi phải đổi một thứ, bạn nhớ xem hai thứ còn lại.',
          word: { ja: '納期', yomi: 'のうき', vi: 'Hạn giao hàng', note: '納期を 守る là “giữ đúng hạn giao”. Công ty Nhật rất coi trọng điều này.' },
          src: [['Blog công ty Yatabe Meiban, 28/8/2026', YATABE]] },
        { k: 'habit', key: 'hb19', ph: 's5', h: '5S: gọn và sạch mỗi ngày', ic: 'board', ga: 19, id: '5s', hc: '5S',
          why: ['5S là bỏ bớt, sắp xếp, quét dọn, giữ sạch và tập thành nếp. Xưởng nào ở Nhật cũng có, và người mới được dạy việc này trước cả việc dùng máy.', 'Bàn gọn thì bạn tìm đồ nhanh, ít nhầm và ít hỏng. Khách Nhật đến xem xưởng cũng nhìn chỗ này đầu tiên.'],
          w: ['học xong, trước khi đứng lên', 'về đến phòng', 'chuẩn bị đi ngủ'], a: ['dọn bàn trong một phút', 'đặt ba món đồ về đúng chỗ', 'bỏ đi một thứ mình không dùng nữa'],
          note: 'Đây là thói quen cuối của khóa này. Bạn không cần giữ tất cả các thói quen cùng lúc. Bạn chọn một hoặc hai cái hợp với mình nhất, và mang theo sang Nhật nhé.' }
      ]
    }
  };

  /* ================= bốn buổi của Học phần 3 ================= */
  var CL = {
    15: { k: 'tuan', ses: 'Học phần 3, buổi 1', t: 'Lịch một tuần của mình', d: 'Lịch vừa làm vừa học, hai điều vẫn giữ khi bận, và chỗ bạn cần người khác giúp', at: 'Nhóm 1 trình bày trước. Sau đó, mỗi nhóm 4 người cùng lắp một bản vẽ, mỗi người chỉ giữ một phần thông tin.',
      q: 'Trong lịch này, chỗ nào bạn khó tự làm một mình?', ph: 'Ví dụ: Tối thứ Năm mệt nên hay bỏ học. Mình cần một bạn học cùng qua điện thoại.', q2: 'Bạn giúp được gì cho các bạn khác?', ph2: 'Ví dụ: Mình dậy sớm được, nên có thể gọi các bạn dậy học.' },
    17: { k: 'dau', ses: 'Học phần 3, buổi 2', t: 'Dấu hiệu cần đổi kế hoạch', d: 'Dấu hiệu bạn đã viết ở ga 16, và một sự cố để tập báo cáo', at: 'Nhóm 2 trình bày trước. Sau đó, các nhóm bốc thăm một sự cố, rồi diễn cảnh báo cho cấp trên, đồng nghiệp, khách hàng và đối tác.',
      q: 'Bạn nghĩ sẵn một sự cố có thể xảy ra với mình', ph: 'Ví dụ: Mình làm hỏng thước đo của xưởng.', oq: 'Bạn muốn tập báo cho ai?', o: ['Cấp trên', 'Đồng nghiệp', 'Khách hàng', 'Đối tác'], q2: 'Câu đầu tiên bạn sẽ nói', ph2: 'Ví dụ: Em xin lỗi, em vừa làm rơi thước đo, và nó bị lệch 0,1 mm ạ.' },
    18: { k: 'hai', ses: 'Học phần 3, buổi 3', t: 'Kế hoạch đã sửa và một đề xuất cải tiến', d: 'Chỗ bạn đã đổi trong kế hoạch, và phiếu đề xuất của bạn', at: 'Nhóm 3 trình bày trước. Sau đó, cả lớp thi đề xuất cải tiến cho chính lớp học này. Ý nào được chọn thì tuần sau lớp làm thử.',
      q: 'Ở lớp mình, bạn muốn cải tiến điều gì?', ph: 'Ví dụ: Để một hộp bút chung ở bàn đầu, ai quên thì mượn.' },
    19: { one: 1, k: 'mot', ses: 'Học phần 3, buổi 4', t: 'Kế hoạch 1 trang', d: 'Trang kế hoạch, mục tiêu đầu tiên và câu hỏi bạn thấy khó nhất', at: 'Nhóm 4 trình bày trước, rồi từng bạn nói kế hoạch của mình trong 90 giây. Thầy cô và cả lớp hỏi lại.',
      q: 'Nói xong 90 giây, bạn muốn người nghe nhớ điều gì nhất?', ph: 'Ví dụ: Mình đang học 2 tiếng mỗi ngày để thi N3 vào tháng 7.' }
  };

  W.CDKS_ADDSK(SK, CL);
  W.CDKS_ACTS[14].saved.push(['sk14', 'Bản vẽ cả nhóm cùng làm']);
  W.CDKS_ACTS[18].saved.push(['sk18', 'Phiếu đề xuất cải tiến']);
  W.CDKS_ACTS[19].saved.push(['sk19', 'Khi bị giục, bạn sẽ làm gì']);
  /* số bước (số lần bấm Tiếp) của từng màn, đo trên điện thoại cao 760 điểm. Thanh tiến độ cần số này để chia đoạn,
     vì có màn làm xong phần trên thì phần dưới mới hiện. Thêm hay bớt nội dung nhiều thì đo lại; lệch một hai bước cũng không sao. */
  W.CDKS_GA.pg = { 1: [1, 2, 1, 2, 1, 1, 7, 3], 2: [2, 3, 3, 1, 3, 3], 3: [1, 2, 2, 2, 3, 3], 4: [2, 3, 2, 2, 2, 5, 3], 5: [2, 1, 3, 2, 1, 6, 3], 6: [1, 2, 3, 3, 3], 7: [4, 2, 1, 9], 8: [2, 2, 2, 9, 3], 9: [2, 2, 2], 10: [2, 2, 5, 4, 3, 3], 11: [2, 1, 3, 2, 10, 3], 12: [3, 2, 1, 2], 13: [3, 2, 3, 5, 6], 14: [3, 1, 4, 3, 6, 3], 15: [1, 2], 16: [1, 2, 2], 17: [1, 3, 7, 3], 18: [5, 2, 1, 3, 7, 3], 19: [1, 4, 1, 3, 5, 3] };
})(window);
