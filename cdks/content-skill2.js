/* =========================================================
   CDKS · GÓC KỸ NĂNG, THÓI QUEN, TRƯỚC KHI ĐẾN LỚP CỦA GA 6 ĐẾN 13 (content-skill2.js), từ bản 0.19.0.
   Nạp sau content-skill.js và dùng lại CDKS_ADDSK ở đó. Cách chơi nằm ở kinds-skill2.js.
   Góc kỹ năng: ga 7, 8, 11, 13. Thói quen: ga 6, 8, 10, 11. Ga 7, 9, 12, 13 chỉ hỏi thăm thói quen đang rèn (CDKS_HCHK).
   s.up = thói quen này là mức khó hơn của ga nào. s.hc = tên thẻ trong Shin-routine khi khác với tên màn.
   ========================================================= */
(function (W) {
  'use strict';
  var SAITO = 'https://og.cm-plus.co.jp/local-insight/261005_ov_2/', NANKAI = 'https://note.nankai.co.jp/n/nf5e401bcdd1a';
  var SK = {
    6: {
      part: ['Mỗi ngày một câu hỏi về nghề', 'Thói quen ghi chép, lên mức khó hơn', 2, 2],
      steps: [
        { k: 'habit', key: 'hb6', note: 'Câu hỏi ngắn cũng được. Hôm nào chưa tìm ra câu trả lời, bạn để đó, hôm sau tìm tiếp.', h: 'Mỗi ngày một câu hỏi về nghề', ic: 'bulb', ga: 6, id: 'memo', hc: 'Quan sát, hỏi và ghi lại', up: 2,
          ut: 'Bây giờ bạn lên mức khó hơn: ngoài việc ghi lại, bạn tự đặt một câu hỏi rồi đi tìm câu trả lời.',
          why: ['Ở ga này, bạn đã chọn 3 điều quan trọng nhất. Nếu “được học nghề” là một trong số đó, bạn không cần đợi đến lúc vào công ty mới bắt đầu.', 'Hai người cùng vào làm một ngày. Một người chỉ làm theo lời chỉ dẫn, một người mỗi ngày hỏi thêm một câu “vì sao”. Sau một năm, người thứ hai đã có hơn 200 câu trả lời về nghề của mình.'],
          w: ['nhìn thấy một chiếc máy hoặc một công trình', 'học xong một từ chuyên môn mới', 'ngồi vào bàn học buổi tối'], a: ['viết một câu hỏi “vì sao” vào sổ', 'viết câu hỏi hôm nay, hôm sau tự tìm câu trả lời', 'hỏi một người trong nghề, rồi ghi lại câu trả lời'] }
      ]
    },
    7: {
      part: ['Nhìn đồ Nhật như một kỹ sư', 'Viết thử hai cây bút, rồi tìm một món đồ quanh bạn', 5],
      steps: [
        { k: 'look', key: 'sk7', ic: 'pen', tg: 'Quan sát như người làm kỹ thuật', h: 'Vì sao cây bút này viết mãi vẫn mảnh?', need: 'Bạn viết thử, trả lời 3 câu, rồi chọn một món đồ của mình nhé.',
          p: 'Người dùng thì chỉ thấy cây bút viết tốt. Kỹ sư thì nhìn vào và hỏi: chi tiết nào làm được việc đó? Bạn thử với cây bút chì bấm này nhé.',
          ph: { f: '07-kurutoga.webp', w: 720, h: 269, by: 'Dinkun Chen', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:MITSUBISHI_PENCIL_UNI_KURU_TOGA_0.5_MECHINICAL_PENCIL.jpg', c: 'Bút chì bấm Kuru Toga, hãng Mitsubishi Pencil, bán từ tháng 3/2008.', alt: 'Đầu bút chì bấm bằng nhựa xanh trong suốt, bên trong thấy một chi tiết màu cam' },
          wt: 'Bạn viết thử hai cây bút', wp: 'Bạn vẽ nhiều nét ngắn lên một trong hai tờ giấy. Hai cây bút sẽ viết cùng lúc.', wb: 'Viết giúp mình 10 nét', wn: 'Hình vẽ này phóng to để bạn dễ thấy sự khác nhau.',
          pn: ['Bút chì bấm thường', 'Bút Kuru Toga'], pt: [['Ruột chì còn nhọn', 'Ruột chì mòn một bên, nét dày dần'], ['Ruột chì chưa xoay', 'Ruột chì đã xoay {d} độ']],
          q1: { q: 'Theo bạn, vì sao nét của bút bên phải không dày lên?', o: ['Ruột chì cứng hơn nên không bị mòn', 'Mỗi lần viết một nét, ruột chì tự xoay một chút', 'Ruột chì nhỏ hơn ruột chì thường'], ok: 1,
            w: 'Chi tiết màu cam trong ảnh là bánh răng nối với ruột chì. Mỗi lần bạn ấn bút xuống giấy, bánh răng xoay 9 độ. Viết 40 nét thì xoay đủ một vòng, nên ruột chì mòn đều các phía và lúc nào cũng nhọn.' },
          q2: { q: 'Có bánh răng thì cũng phải chịu một điều. Theo bạn, người dùng đời bút đầu tiên không thích điểm nào?', o: ['Phải thay pin thường xuyên', 'Khi viết, ruột chì hơi lún xuống', 'Bút nặng nên mỏi tay'], ok: 1,
            w: 'Bánh răng cần ruột chì nhích lên nhích xuống một chút thì mới xoay được. Vì vậy, có người thấy đầu bút hơi lún và không quen. Các đời sau, hãng đã sửa lại để đầu bút bớt lún.' },
          v: { cap: 'Người trong nhóm phát triển kể lại', ja: '数年かけてやっと生まれたアイデア。', vi: 'Đây là ý tưởng mà chúng tôi mất mấy năm trời mới có được.', n: 'Tháng 11/2005, ông mang bộ bánh răng làm bằng tay đến cuộc họp để thuyết phục phòng phát triển sản phẩm. Hơn hai năm sau, bút mới được bán.', who: 'Ông Nakayama (中山協), trưởng phòng ở Trung tâm Nghiên cứu Yokohama, Mitsubishi Pencil', d: 'President Online, 30/6/2010', u: 'https://president.jp/articles/-/2273' },
          kt: 'Ba câu hỏi khi nhìn một món đồ', k3: [['Món đồ này giúp người dùng bớt khó chịu ở chỗ nào?', 'Bút chì: nét chữ dày dần, ruột chì hay gãy.'], ['Chi tiết nào làm được việc đó?', 'Bút chì: ba bánh răng nhỏ làm ruột chì xoay.'], ['Muốn có chi tiết đó thì phải chịu điều gì?', 'Bút chì: đầu bút hơi lún khi viết.']],
          q3: { t: 'Bạn thử với con dao rọc giấy', ph: { f: '07-olfa.webp', w: 640, h: 289, by: 'Quercus acuta', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:L-1_and_180Black_-_OLFA.jpg', c: 'Dao rọc giấy OLFA. Ông Okada Yoshio nghĩ ra lưỡi dao bẻ được năm 1956, ở Osaka.', alt: 'Hai con dao rọc giấy, một cán vàng và một cán đen, trên lưỡi có các vạch chéo' },
            q: 'Lưỡi dao có các vạch khía để bẻ bỏ phần đã cùn. Điều khó nhất khi làm lưỡi dao này là gì?', o: ['Làm cho lưỡi dao thật mỏng', 'Đủ cứng để cắt, nhưng vẫn dễ gãy khi bẻ', 'Chọn màu cán dao cho dễ thấy'], ok: 1,
            w: 'Khía sâu quá thì đang cắt lưỡi dao đã gãy. Khía cạn quá thì bẻ không được. Ông Okada thử nhiều góc và nhiều kích thước, và về sau kích thước đó thành tiêu chuẩn của cả thế giới.' },
          mt: 'Đến lượt món đồ của bạn', mp: 'Bạn tìm một món đồ của hãng Nhật ở gần mình, rồi trả lời ba câu hỏi vừa rồi. Bạn sẽ mang phần này lên lớp.',
          sg: ['Bút', 'Kéo', 'Máy tính cầm tay', 'Xe máy', 'Nồi cơm điện', 'Quạt', 'Dây kéo YKK', 'Đồng hồ'],
          f: [['v', 'Món đồ bạn chọn', 'Ví dụ: Kéo cắt giấy của hãng Plus'], ['a', 'Nó giúp bớt khó chịu ở chỗ nào?', 'Ví dụ: Cắt giấy dày mà không mỏi tay.'], ['b', 'Chi tiết nào làm được việc đó?', 'Ví dụ: Lưỡi kéo hơi cong, nên lực cắt đều từ đầu đến cuối.'], ['c', 'Muốn có chi tiết đó thì phải chịu điều gì? (chưa biết thì bạn để trống)', 'Ví dụ: Khó tự mài lại ở nhà.']],
          im: 'Chụp hoặc chọn ảnh chi tiết đó (không bắt buộc)',
          after: 'Khi phỏng vấn, công ty hay hỏi vì sao bạn thích đồ Nhật hoặc kỹ thuật Nhật. Kể về một chi tiết mà bạn đã tự quan sát thì người nghe sẽ nhớ hơn là nói “vì hàng Nhật bền”.',
          src: [['Impress Watch: cách bút Kuru Toga hoạt động, 30/8/2010', 'https://kaden.watch.impress.co.jp/docs/column_review/yajreview/389808.html'], ['Impress Watch: các đời bút Kuru Toga, 24/4/2026', 'https://www.watch.impress.co.jp/docs/series/yoshimura/2102135.html'], ['President Online: chuyện làm ra bút Kuru Toga, 30/6/2010', 'https://president.jp/articles/-/2273'], ['O-BIC Osaka: dao rọc giấy OLFA', 'https://www.o-bic.net/j/attractive/pdf/bland2.pdf']] }
      ]
    },
    8: {
      part: ['Hai cuộc gọi báo trễ hạn', 'Chọn lúc báo, rồi sửa lại một cuộc gọi', 5],
      steps: [
        { k: 'late', key: 'sk8', ic: 'phone', tg: 'Báo cáo sớm khi sắp trễ hạn', h: 'Bạn biết mình sẽ trễ. Báo lúc nào?', need: 'Bạn xem ít nhất 3 lúc báo, chọn một cuộc gọi, rồi sửa đủ 4 câu nhé.',
          p: 'Bạn phải gửi bản vẽ đồ gá cho xưởng trước 17 giờ thứ Năm. Chiều thứ Ba, kích thước lỗ bị đổi. Bạn tính lại thì thấy phải đến chiều thứ Sáu mới xong.',
          /* [thứ, giờ, số cách còn lại, lời] */
          tp: 'Bạn bấm vào từng lúc để xem Trưởng phòng còn làm được gì.',
          t: [['Thứ Ba', '15 giờ', 5, 'Bạn báo ngay khi vừa tính ra. Còn hai ngày, nên cách nào cũng làm được.'], ['Thứ Tư', '17 giờ', 3, 'Bạn đợi thêm một ngày vì mong là sẽ kịp. Người rảnh đã nhận việc khác, và xưởng đã chốt lịch máy cho thứ Sáu.'], ['Thứ Năm', '16 giờ 30', 1, 'Còn 30 phút là đến hạn. Chỉ còn cách gọi cho khách để xin lỗi và dời ngày.'], ['Thứ Sáu', 'khi bị hỏi', 0, 'Xưởng chờ cả buổi sáng, máy để không. Trưởng phòng biết chuyện từ người khác, và lần sau sẽ phải hỏi bạn từng việc.']],
          /* theo thứ tự mất dần từ dưới lên: cách cuối cùng còn lại đứng đầu */
          y: ['Xin khách dời ngày nhận hàng', 'Gửi trước phần đế để xưởng cắt trước', 'Bạn làm thêm giờ một buổi tối', 'Nhờ thêm một người vẽ phụ', 'Đổi thứ tự máy ở xưởng'],
          why: 'Bản vẽ vẫn trễ đúng một ngày, nhưng báo càng sớm thì mọi người càng còn nhiều cách để xử lý. Ngay khi nghĩ “có lẽ không kịp” là bạn báo được rồi, không cần đợi đến khi chắc chắn.',
          v: { cap: 'Câu mà quản lý Nhật được khuyên nói với nhân viên báo trễ', ja: '次回から、締切に間に合わない可能性がある場合は、少なくとも1日前に知らせてください。', vi: 'Từ lần sau, nếu có khả năng không kịp hạn thì em báo cho tôi trước ít nhất một ngày nhé.', who: 'Ông Saito (齊藤大将), công ty tư vấn ONE-VALUE, viết cho người Nhật làm việc ở Việt Nam', d: 'CM Plus, 28/9/2026', u: 'https://og.cm-plus.co.jp/local-insight/260928_ov_1s/' },
          ct: 'Bạn nghe hai cuộc gọi', cp: 'Hai bạn cùng báo một chuyện, cùng một lúc.',
          c: [
            { n: 'Bạn An gọi', l: [['me', 'Dạ em xin lỗi anh, dạo này em nhiều việc quá ạ.'], ['', 'Ừ. Có chuyện gì vậy em?'], ['me', 'Dạ… bên khách cứ đổi kích thước hoài, với lại máy em chạy chậm.'], ['', 'Vậy bản vẽ có kịp không?'], ['me', 'Dạ em sẽ cố gắng hết sức ạ.']] },
            { n: 'Bạn Bình gọi', l: [['me', 'Anh ơi, bản vẽ đồ gá sẽ trễ một ngày ạ. Em xin lỗi anh.'], ['', 'Vì sao vậy em?'], ['me', 'Kích thước lỗ vừa đổi chiều nay, nên em phải tính lại 2 chi tiết. 17 giờ thứ Sáu em gửi được ạ.'], ['', 'Xưởng thì sao?'], ['me', 'Phần đế xong rồi, em gửi trước cho xưởng cắt được không ạ?']] }
          ],
          cq: 'Nghe cuộc gọi nào xong, Trưởng phòng làm được việc tiếp theo ngay?', ck: 1,
          cw: ['Nghe An nói xong, Trưởng phòng vẫn chưa biết có trễ không, trễ bao lâu và phải báo cho ai. Xin lỗi là cần thiết, nhưng chỉ xin lỗi thì chưa đủ.', 'Bình nói đủ bốn điều: chuyện gì, vì sao, bao giờ xong, và đề nghị làm gì. Trưởng phòng chỉ cần trả lời “được” là xưởng có việc làm tiếp.'],
          ft: 'Bạn sửa giúp cuộc gọi của An', fp: 'Bạn chọn từng câu một. Trưởng phòng sẽ trả lời ngay.',
          /* [tên câu, [câu, đúng?, Trưởng phòng nghĩ gì]] */
          f: [
            ['Câu 1: chuyện gì đang xảy ra', [['“Em xin lỗi anh, em có chuyện hơi khó nói ạ.”', 0, 'Trưởng phòng bắt đầu lo, mà vẫn chưa biết là chuyện gì.'], ['“Bản vẽ đồ gá sẽ trễ một ngày ạ. Em xin lỗi anh.”', 1, '“Ừ, tôi hiểu rồi. Vì sao vậy em?”'], ['“Anh ơi, anh có đang bận không ạ?”', 0, 'Hỏi vậy thì lịch sự, nhưng câu tiếp theo phải nói ngay vào chuyện chính.']]],
            ['Câu 2: vì sao', [['“Tại bên khách cứ đổi hoài ạ.”', 0, 'Trưởng phòng nghe như bạn đang đổ lỗi, và vẫn chưa biết phần nào phải làm lại.'], ['“Máy em chậm, với lại hôm qua em hơi mệt ạ.”', 0, 'Nhiều lý do nhỏ gộp lại nghe giống như biện hộ. Bạn chỉ nên nói một lý do chính.'], ['“Chiều nay kích thước lỗ bị đổi, nên em phải tính lại 2 chi tiết.”', 1, '“Hai chi tiết à? Vậy bao giờ xong?”']]],
            ['Câu 3: bao giờ xong', [['“17 giờ thứ Sáu em gửi được ạ.”', 1, '“Được. Còn xưởng thì sao? Sáng thứ Sáu họ cần có việc để làm.”'], ['“Em sẽ cố gắng sớm nhất ạ.”', 0, 'Trưởng phòng không dời lịch của xưởng được, vì chưa có ngày giờ.'], ['“Chắc khoảng cuối tuần ạ.”', 0, 'Mỗi người hiểu “cuối tuần” một kiểu: chiều thứ Sáu hay Chủ nhật?']]],
            ['Câu 4: bạn đề nghị làm gì', [['“Anh tính giúp em với ạ.”', 0, 'Bạn là người hiểu bản vẽ nhất, nên bạn nên đưa ra một cách trước.'], ['“Lần sau em sẽ không như vậy nữa ạ.”', 0, 'Câu này để sau cũng được. Bây giờ mọi người cần biết hôm nay làm gì.'], ['“Phần đế xong rồi, em gửi xưởng cắt trước được không ạ?”', 1, '“Tốt. Em gửi ngay đi, tôi gọi cho xưởng.”']]]
          ],
          jt: 'Bốn câu này nói bằng tiếng Nhật', jp: 'Bạn bấm loa để nghe. Khi cần, bạn chỉ thay tên việc và ngày giờ.',
          j: [{ ja: 'すみません、図面が 1日 遅れます。', yomi: 'すみません、ずめんが いちにち おくれます。', vi: 'Em xin lỗi, bản vẽ sẽ trễ một ngày ạ.' }, { ja: '今日、穴の サイズが 変わりました。', yomi: 'きょう、あなの サイズが かわりました。', vi: 'Hôm nay, kích thước lỗ bị đổi ạ.' }, { ja: '金曜日の 17時までに 送ります。', yomi: 'きんようびの じゅうしちじまでに おくります。', vi: 'Em sẽ gửi trước 17 giờ thứ Sáu.' }, { ja: '台の 図面は できました。先に 送っても いいですか。', yomi: 'だいの ずめんは できました。さきに おくっても いいですか。', vi: 'Bản vẽ phần đế xong rồi. Em gửi trước được không ạ?' }],
          v2: { cap: 'Lời một quản đốc người Việt ở Osaka', ja: '共に働く皆さんや会社にとって一番大切なことは、仕事に対する報連相だと学びました。', vi: 'Tôi học được rằng, điều quan trọng nhất với những người cùng làm và với công ty là báo cáo, liên lạc và bàn bạc trong công việc.', who: 'Quản đốc Tun (トゥン), công ty Sanei Kinzoku, nơi một nửa trong khoảng 100 nhân viên là người Việt', d: 'PREX, 17/1/2024', u: 'https://www.prex-hrd.or.jp/column/prexisland_ja_8275/' },
          after: 'Bạn nhớ bốn câu này theo thứ tự: chuyện gì, vì sao, bao giờ, đề nghị gì. Nói xong bốn câu chưa đến một phút.',
          word: { ja: '遅れそうです', yomi: 'おくれそうです', vi: 'Có vẻ sẽ bị trễ ạ', note: 'Bạn dùng câu này khi chưa chắc chắn, nhưng thấy là có thể không kịp.' },
          src: [['CM Plus: cách làm việc với nhân viên Việt Nam, 28/9/2026', 'https://og.cm-plus.co.jp/local-insight/260928_ov_1s/'], ['PREX: phỏng vấn công ty Sanei Kinzoku, 17/1/2024', 'https://www.prex-hrd.or.jp/column/prexisland_ja_8275/']] },
        { k: 'habit', key: 'hb8', note: 'Bị nhắc thì ai cũng hơi buồn. Bạn nghe hết, sửa xong rồi báo lại là đủ.', h: 'Lắng nghe và sửa sai', ic: 'swap', ga: 8, id: 'xinloi',
          why: ['Kế hoạch 5 năm nào cũng có lúc trễ. Khi trễ, người giúp được bạn là người đã nghe bạn nói thật từ sớm.', 'Ở công ty Nhật, làm sai một lần thì ít ai trách. Điều người ta để ý là bạn có nghe hết lời góp ý không, và lần sau có sửa không.'],
          w: ['được thầy cô hoặc bạn bè nhắc', 'nhận ra mình làm sai hoặc trễ hẹn', 'thấy mình sắp giải thích để bào chữa'], a: ['nghe hết, nhắc lại ý chính rồi mới trả lời', 'sửa ngay, rồi báo lại là đã sửa xong', 'xin lỗi một câu, rồi nói mình sẽ sửa thế nào'] }
      ]
    },
    10: {
      part: ['Cảm ơn và nói rõ vì điều gì', 'Thói quen chào hỏi, lên mức khó hơn', 2, 2],
      steps: [
        { k: 'habit', key: 'hb10', note: 'Mỗi ngày một câu là đủ. Bạn nói bằng tiếng Việt trước, quen rồi thì nói bằng tiếng Nhật.', h: 'Cảm ơn và nói rõ vì điều gì', ic: 'heart', ga: 10, id: 'chao', hc: 'Chào hỏi và cảm ơn', up: 3,
          ut: 'Bây giờ bạn lên mức khó hơn: khi cảm ơn, bạn nói thêm một câu về việc người đó đã giúp mình.',
          why: ['Ở ga này, bạn thấy công ty rất cần người phối hợp được với người khác. Người ta muốn giúp bạn lần nữa khi biết lần trước mình giúp có ích.', '“Cảm ơn anh” thì ai cũng nói được. “Cảm ơn anh đã chỉ em cách đo hôm qua, hôm nay em tự đo được rồi ạ” thì người nghe sẽ nhớ.'],
          w: ['được ai đó chỉ bài hoặc chỉ việc', 'gặp lại người hôm trước đã giúp mình', 'kết thúc một buổi học'], a: ['cảm ơn và nói rõ người đó đã giúp mình việc gì', 'kể lại kết quả sau khi làm theo lời khuyên', 'nhắn một câu cảm ơn trong ngày hôm đó'] }
      ]
    },
    11: {
      part: ['Người Nhật nói vậy là có ý gì?', 'Đoán ý thật của 4 câu, rồi xem câu của mình bị hiểu thế nào', 5],
      steps: [
        { k: 'hint', key: 'sk11', ic: 'talk', tg: 'Hiểu ý người Nhật ở chỗ làm', h: 'Nghe hiểu từng chữ, nhưng có hiểu ý chưa?', need: 'Bạn đoán đủ 4 câu, rồi sửa 2 câu của mình nhé.',
          p: 'Bốn câu này chữ nào cũng dễ, nhưng ý thật thì khó đoán. Bạn nghe, kéo thanh đến chỗ mình nghĩ, rồi xem ý thật.',
          /* l: hai đầu của thanh, r: khoảng ý thật (0 đến 100), u = 1: thanh đo mức gấp */
          t: [
            { s: 'Bạn đề nghị công ty khách hàng đổi sang loại thép rẻ hơn. Họ trả lời:', ja: '検討します。', yomi: 'けんとうします。', vi: 'Chúng tôi sẽ xem xét.', q: 'Họ đồng ý đến mức nào?', l: ['Không đồng ý', 'Đồng ý'], r: [15, 50], m: 'Họ chưa đồng ý. Có thể họ sẽ xem xét thật, cũng có thể họ đang từ chối nhẹ nhàng. Bạn đừng vội mua thép mới.', d: { ja: 'いつごろ お返事を いただけますか。', yomi: 'いつごろ おへんじを いただけますか。', vi: 'Khoảng khi nào em có thể nhận được câu trả lời ạ?' }, w: 'Nếu họ nói được một ngày cụ thể thì họ đang xem xét thật.' },
            { s: 'Bạn xin lùi hạn nộp bản vẽ thêm 3 ngày. Leader im lặng một lúc rồi nói:', ja: 'それは ちょっと 難しいですね。', yomi: 'それは ちょっと むずかしいですね。', vi: 'Cái đó thì hơi khó nhỉ.', q: 'Leader đồng ý đến mức nào?', l: ['Không đồng ý', 'Đồng ý'], r: [0, 18], m: 'Gần như là “không được”. Chữ “hơi” ở đây chỉ để câu nói nhẹ đi. Bạn đừng hiểu là “hơi khó nhưng vẫn làm được”.', d: { ja: '何日なら だいじょうぶですか。', yomi: 'なんにちなら だいじょうぶですか。', vi: 'Vậy ngày nào thì được ạ?' }, w: 'Bạn hỏi như vậy thì hai bên tìm được một ngày ở giữa.' },
            { s: 'Bạn hỏi senpai có cần mình in thêm một bản nữa không. Senpai xua tay và nói:', ja: 'あ、だいじょうぶです。', yomi: 'あ、だいじょうぶです。', vi: 'À, không sao đâu / được rồi.', q: 'Senpai có cần bản in không?', l: ['Không cần', 'Cần'], r: [0, 15], m: 'Senpai không cần. だいじょうぶです có thể là “được”, cũng có thể là “thôi, không cần”. Bạn phải nhìn tay, nét mặt và nhớ lại mình vừa hỏi câu gì.', d: { ja: 'では、印刷しません。', yomi: 'では、いんさつしません。', vi: 'Vậy em không in nữa ạ.' }, w: 'Nói lại một câu ngắn như vậy là hai bên chắc chắn hiểu giống nhau.' },
            { s: 'Chiều thứ Hai, leader đưa cho bạn một tập số liệu và nói:', ja: 'できるだけ 早く お願いします。', yomi: 'できるだけ はやく おねがいします。', vi: 'Làm càng sớm càng tốt giúp tôi nhé.', q: 'Việc này gấp đến mức nào?', l: ['Không gấp', 'Rất gấp'], u: 1, r: [78, 100], m: 'Rất gấp. Tài liệu của tỉnh Saga ghi rằng người Nhật nói câu này khi việc đang gấp, còn người Việt có thể nghĩ là chưa gấp nên làm việc có hạn trước. Tài liệu kể ví dụ một bạn người Việt bị nhắc vì chuyện này.', d: { ja: '今日の 5時までで いいですか。', yomi: 'きょうの ごじまでで いいですか。', vi: 'Trước 5 giờ hôm nay thì được không ạ?' }, w: 'Khi không ai nói hạn, bạn tự đưa ra một giờ cụ thể.' }
          ],
          bt: 'Còn khi bạn nói thì sao?', bp: 'Ông Saito làm việc với nhiều công ty Nhật ở Việt Nam. Ông viết rằng quản lý Nhật hay hiểu nhầm mấy câu trả lời quen miệng của người Việt. Bạn sửa lại 2 câu nhé.',
          b: [
            { q: { ja: '進み具合は どうですか。', yomi: 'すすみぐあいは どうですか。', vi: 'Công việc đến đâu rồi?' }, y: 'Bạn mới làm được 60%, phần kiểm tra đang chậm. Bạn trả lời: だいじょうぶです。', h: 'Leader hiểu là: “Mọi thứ đều ổn và sẽ xong đúng hạn.” Đến ngày hẹn mà chưa xong thì leader rất bất ngờ.', oq: 'Câu nào nói đúng tình hình hơn?',
              o: [['はい、だいじょうぶだと 思います。', 'Dạ, em nghĩ là ổn ạ.', 0, 'Vẫn chưa có con số nào. Leader nghe câu này cũng giống như câu trước.'], ['今、60％です。検査が 少し 遅れています。', 'Hiện giờ em làm được 60% ạ. Phần kiểm tra đang hơi chậm.', 1, 'Có con số và có chỗ đang chậm, nên leader biết cần giúp bạn ở đâu.'], ['すみません、がんばります。', 'Em xin lỗi, em sẽ cố gắng ạ.', 0, 'Leader không biết vì sao bạn xin lỗi, và vẫn chưa biết công việc đến đâu.']] },
            { q: { ja: 'この プログラム、一人で できますか。', yomi: 'この プログラム、ひとりで できますか。', vi: 'Chương trình này, em làm một mình được không?' }, y: 'Bạn chưa làm bao giờ, nhưng ngại nói “không”. Bạn trả lời: やってみます。', h: 'Leader hiểu là: “Em nhận việc này.” Còn bạn thì đang nghĩ: “Em không chắc, có gì anh giúp em nhé.”', oq: 'Câu nào nói đúng ý của bạn hơn?',
              o: [['初めてです。最初だけ 教えて いただけますか。', 'Đây là lần đầu em làm. Anh chỉ em lúc đầu được không ạ?', 1, 'Bạn vẫn nhận việc, và leader biết bạn cần giúp ở bước đầu.'], ['できません。', 'Em không làm được ạ.', 0, 'Câu này rõ, nhưng leader sẽ giao cho người khác, và bạn mất một cơ hội học.'], ['たぶん、できます。', 'Chắc là được ạ.', 0, 'Leader chỉ nghe được chữ できます. Đến lúc bạn gặp khó thì đã muộn.']] }
          ],
          v: { cap: 'Người Nhật cũng phải học cách nói', ja: '入社してくる彼らに『日本語を勉強しろ』と言うだけではダメだと思ったんです。', vi: 'Tôi nghĩ, chỉ bảo các bạn mới vào làm “hãy học tiếng Nhật đi” thì không được.', n: 'Công ty có kỹ sư người Nepal. Ông đã đi học một khóa dạy tiếng Nhật trong 2 tháng để hiểu người nước ngoài hay vướng ở đâu.', who: 'Ông Marui (圓井), Giám đốc công ty Marui, làm máy thử độ bền vật liệu ở Osaka', d: 'Nankai, 18/12/2026', u: NANKAI },
          after: 'Khi chưa chắc, bạn hỏi thêm một câu có ngày, giờ hoặc con số. Người Nhật không thấy phiền khi bạn hỏi như vậy đâu. Họ phiền hơn khi bạn hiểu sai mà không hỏi.',
          word: { ja: '確認ですが、', yomi: 'かくにんですが、', vi: 'Em xin xác nhận lại ạ, …', note: 'Bạn đặt câu này ở đầu, rồi nói lại điều mình hiểu. Ví dụ: 確認ですが、今日の 5時までですね。' },
          src: [['Tỉnh Saga: làm việc cùng nhân viên người nước ngoài, 26/6/2026', 'https://jsite.mhlw.go.jp/saga-roudoukyoku/content/contents/002701633.pdf'], ['CM Plus: vì sao chỉ dẫn hay bị hiểu nhầm ở Việt Nam, 5/10/2026', SAITO], ['Bộ Kinh tế Nhật (METI): hiểu nhầm trong giao tiếp ở chỗ làm, 2021', 'https://www.meti.go.jp/policy/economy/jinzai/gaikokujin/20210426003-1.pdf'], ['Nankai: ba công ty ở vùng Kansai và kỹ sư người Nepal, 18/12/2026', NANKAI]] },
        { k: 'habit', key: 'hb11', note: 'Một câu thôi, sai cũng được. Hôm nay nói sai thì ngày mai bạn nói lại cho đúng.', h: 'Mỗi ngày nói thử một câu tiếng Nhật', ic: 'jp', ga: 11, id: 'viecko', hc: 'Dám thử việc khó',
          why: ['Biết câu 確認ですが là một chuyện, nói ra được lúc leader đang đứng trước mặt lại là chuyện khác. Miệng phải quen trước thì lúc cần mới nói được.', 'Nói sai với bạn cùng lớp thì cùng lắm là cười một chút. Vì vậy, bây giờ là lúc tập tốt nhất.'],
          w: ['thầy cô hỏi cả lớp', 'gặp bạn cùng lớp trước giờ học', 'muốn hỏi một điều mà định nói bằng tiếng Việt'], a: ['nói thử một câu tiếng Nhật, sai cũng được', 'hỏi lại một câu bằng tiếng Nhật', 'dùng một câu vừa học ở ga này'] }
      ]
    },
    13: {
      part: ['Góp ý cho bài của bạn mình', 'Nghe thử lời góp ý, rồi xem bạn mình sửa bài thế nào', 5],
      steps: [
        { k: 'peer', key: 'sk13', ic: 'docpen', tg: 'Góp ý và nhận góp ý', h: 'Góp ý thế nào để người ta sửa được?', need: 'Bạn chọn lời góp ý có ích, thử 3 cách góp ý, rồi chọn 2 câu để dùng trên lớp nhé.',
          p: 'Ở buổi tới, cả lớp sẽ nghe bài của nhau. Ở công ty Nhật, bản vẽ và báo cáo nào cũng được người khác xem và góp ý, nên đây là việc bạn sẽ làm hằng tuần.',
          rq: 'Giả sử bạn vừa giới thiệu bản thân xong và nhận được 3 lời này. Lời nào giúp bạn sửa bài ngay được?',
          r: [['“Hay lắm! Không có gì để góp ý luôn.”', 0, 'Nghe thì vui, nhưng bạn không biết chỗ nào hay để giữ, chỗ nào cần sửa.'], ['“Nghe hơi chán, giống bài của mấy bạn khác.”', 0, 'Bạn buồn, mà vẫn chưa biết phải sửa câu nào.'], ['“Mình hiểu đoạn làm máy phân loại. Nhưng máy đó giảm được bao nhiêu lỗi vậy bạn?”', 1, 'Bạn biết ngay đoạn nào đã rõ, và cần thêm con số nào.']],
          nm: 'Hạnh', st: 'Bây giờ bạn góp ý cho Hạnh', sp: 'Đây là bài của Hạnh, mới nói 25 giây. Bạn bấm vào câu mà mình muốn góp ý trước.',
          /* câu trong bài. x: [ba cách góp ý, mỗi cách: lời nói, Hạnh nghĩ gì, câu sau khi sửa] */
          s: [
            { t: 'Em tên là Hạnh, học ngành Điện.', no: 'Câu này ngắn và rõ rồi. Bạn tìm câu khác nhé.' },
            { t: 'Em rất chăm chỉ và hòa đồng.', x: [['“Câu này sao sao ấy.”', 'Sao sao là sao nhỉ? Hay mình đọc sai chỗ nào?', 'Em rất, rất chăm chỉ và hòa đồng.'], ['“Ai mà chẳng nói câu này, bỏ đi.”', 'Mình bỏ thì bài còn có mấy câu…', '(Hạnh bỏ câu này. Bài ngắn hơn, nhưng công ty vẫn chưa biết Hạnh làm việc thế nào.)'], ['“Mình muốn hình dung bạn chăm chỉ thế nào. Có việc gì bạn làm đều mỗi ngày không?”', 'À, có! Sáng nào mình cũng dậy lúc 5 giờ học tiếng Nhật.', 'Em dậy lúc 5 giờ mỗi sáng để học tiếng Nhật, đã được 7 tháng.']] },
            { t: 'Đồ án của em là máy tưới cây tự động.', x: [['“Đồ án hay đó!”', 'Vui quá! Vậy giữ nguyên câu này.', 'Đồ án của em là máy tưới cây tự động.'], ['“Máy tưới cây thì đơn giản quá.”', 'Chắc mình không nên nhắc đến đồ án nữa.', '(Hạnh bỏ đoạn đồ án, là phần đáng nói nhất trong bài.)'], ['“Phần này mình thấy thích nhất. Bạn phụ trách phần nào, và máy tiết kiệm được bao nhiêu nước?”', 'Mình làm phần mạch cảm biến. Con số thì mình có trong báo cáo!', 'Đồ án của em là máy tưới cây tự động. Em làm mạch cảm biến, và lượng nước giảm 30%.']] },
            { t: 'Em thích Nhật Bản từ nhỏ.', x: [['“Câu này bình thường.”', 'Bình thường là được hay không được nhỉ?', 'Em rất thích Nhật Bản từ nhỏ.'], ['“Câu này nghe sáo lắm.”', 'Nhưng mình thích thật mà…', '(Hạnh giữ nguyên câu này, và ngại hỏi thêm bạn điều gì nữa.)'], ['“Mình muốn biết bạn thích điều gì cụ thể. Có món đồ hay chuyện nào làm bạn nhớ không?”', 'Có chứ! Cái quạt Nhật của ông mình chạy hơn 20 năm.', 'Nhà em có chiếc quạt Nhật chạy hơn 20 năm. Em muốn học cách làm ra những chiếc máy như vậy.']] },
            { t: 'Mong được công ty giúp đỡ.', no: 'Câu kết này là câu chào quen thuộc của người Nhật, giữ lại được. Bạn tìm câu khác nhé.' }
          ],
          xq: 'Bạn sẽ nói thế nào? Bạn thử cả 3 cách để so sánh nhé.', xl: ['Hạnh nghĩ', 'Hạnh sửa lại thành'],
          why: 'Cách thứ ba có hai phần: nói mình muốn hiểu thêm điều gì, rồi hỏi một câu. Người nghe tự nhớ ra câu trả lời, nên bài vẫn là của họ và họ thấy vui khi sửa.',
          v: { cap: 'Kiểu góp ý mà giám đốc Nhật thích nghe', ja: '指示を待つのではなく、『こうすればもっと良くなります』と自発的に提案してくれる。', vi: 'Bạn ấy không đợi chỉ dẫn mà tự đề xuất: “Làm thế này thì sẽ tốt hơn nữa ạ”.', n: 'Ông đang kể về một kỹ sư người Nepal trong công ty mình.', who: 'Ông Sakaguchi (坂口), Giám đốc công ty Texa Japan, tỉnh Hyogo', d: 'Nankai, 18/12/2026', u: NANKAI },
          gt: 'Hai câu bạn mang lên lớp', gp: 'Bạn chọn một câu để góp ý cho bạn mình, và một câu để nói khi được góp ý.',
          g: [['Khi góp ý', ['Mình nhớ nhất đoạn … Bạn kể thêm một con số được không?', 'Mình chưa hình dung được đoạn … Lúc đó bạn đã làm gì?', 'Nếu thêm … vào đầu bài thì mình nghĩ sẽ dễ nhớ hơn. Bạn thấy sao?']], ['Khi được góp ý', ['Cảm ơn bạn. Bạn nghe đoạn nào thấy chưa rõ nhất?', 'Cảm ơn bạn. Mình sẽ sửa câu đó, rồi nói lại cho bạn nghe nhé.', 'Mình ghi lại rồi. Theo bạn, mình nên bỏ bớt câu nào?']]],
          after: 'Khi được góp ý, bạn đừng giải thích ngay. Bạn ghi lại, cảm ơn, rồi chọn điều mình thấy đúng để sửa.',
          word: { ja: 'こうすれば、もっと よく なると 思います。', yomi: 'こうすれば、もっと よく なると おもいます。', vi: 'Em nghĩ làm thế này thì sẽ tốt hơn ạ.', note: 'Bạn dùng câu này khi góp ý cho bản vẽ hoặc cách làm việc của nhóm.' },
          src: [['Nankai: ba công ty ở vùng Kansai và kỹ sư người Nepal, 18/12/2026', NANKAI]] }
      ]
    }
  };

  var CL = {
    7: { k: 'bia', ses: 'Học phần 2, buổi 1', t: 'Trang bìa và món đồ Nhật', d: 'Trang bìa tạp chí, món đồ bạn đã quan sát và một câu để giới thiệu', at: 'Lớp bày một buổi triển lãm nhỏ. Bạn đứng cạnh trang bìa của mình, nói về món đồ và điều bạn muốn làm ra.',
      q: 'Bạn viết tiếp câu này: 10 năm nữa, tôi muốn làm ra…', ph: 'Ví dụ: một chiếc máy nhỏ giúp người nông dân ở quê đỡ phải khom lưng.', ap: '10 năm nữa, mình muốn làm ra' },
    9: { k: 'kh5', ses: 'Học phần 2, buổi 2', t: 'Kế hoạch 5 năm, bản đầu', d: 'Các mốc từng năm, mục tiêu đầu tiên và chỗ bạn thấy khó nhất', at: 'Hai bạn đổi kế hoạch cho nhau, cùng tìm chỗ khó làm được và nghĩ cách sửa.',
      q: 'Trong kế hoạch này, bạn thấy mốc nào khó làm được nhất?', q2: 'Bạn muốn hỏi người xem kế hoạch của mình điều gì?', ph2: 'Ví dụ: Theo bạn, vừa đi làm vừa học để đậu N2 trong năm 3 thì có kịp không?' },
    11: { k: 'tin3', ses: 'Học phần 2, buổi 3', t: 'Ba điều chứng minh mình phù hợp', d: 'Ba điều công ty cần, mỗi điều kèm một chuyện thật của bạn', at: 'Mỗi nhóm có người đóng vai công ty và người đóng vai ứng viên. Nhóm công ty chọn một người và nói rõ lý do.',
      p: 'Bạn chọn 3 điều, rồi viết cho mỗi điều một chuyện có thật. Câu chuyện bạn viết ở ga 10 đã được điền sẵn.', o: ['Tiếng Nhật', 'Giao tiếp', 'Phối hợp với người khác', 'Chuyên môn', 'Kiên trì đến cùng', 'Cẩn thận'],
      ph: ['Ví dụ: Em học 3 tiếng mỗi ngày, đã được 8 tháng.', 'Ví dụ: Em chỉ cho 2 bạn cùng nhóm cách đọc bản vẽ mạch.', 'Ví dụ: Em làm lại mạch 5 lần thì máy mới chạy ổn định.'] },
    13: { one: 1, k: 'gt60', ses: 'Học phần 2, buổi 4', t: 'Bài giới thiệu 60 giây và mục tiêu đầu tiên', d: 'Bài giới thiệu bằng tiếng Nhật, mục tiêu đầu tiên và điều bạn muốn được góp ý', at: 'Bạn trình bày Career Design bản đầu, mở đầu bằng bài giới thiệu này. Lớp hỏi và góp ý.',
      q: 'Bạn muốn cả lớp góp ý cho mình về điều gì?', o: ['Mình nói có dễ nghe không', 'Câu chuyện của mình có rõ không', 'Mục tiêu của mình có làm được không', 'Có câu nào nên bỏ không'] }
  };

  /* hỏi thăm thói quen ở những ga không có thói quen mới. x = gợi ý thêm cho riêng một ga */
  W.CDKS_HCHK = {
    h: 'Thói quen của bạn đến đâu rồi?',
    o: [['Mình vẫn làm đều', 'Tốt lắm. Khi nào thấy dễ quá, bạn tăng độ khó lên một chút, hoặc rèn thêm một thói quen nữa nhé.'], ['Có ngày mình quên', 'Quên một ngày thì không sao, miễn là đừng quên hai ngày liền. Tối nay bạn làm bản ngắn nhất, chỉ một phút thôi cũng được.'], ['Mình đang dừng', 'Có thể việc này hơi nhiều, hoặc chưa gắn đúng lúc. Bạn mở lại thói quen trong Sổ tay, chọn một lúc khác trong ngày rồi bắt đầu lại nhé.']],
    x: { 12: 'Nếu bạn hay thấy thiếu giờ học, trong Shin-routine có thẻ “Tận dụng 05 phút”: có 5 phút trống thì ôn một nhóm chữ. Thẻ này bạn thấy cần thì hãy thêm.' }
  };
  W.CDKS_ADDSK(SK, CL);
  W.CDKS_ACTS[7].saved.push(['sk7', 'Món đồ Nhật bạn đã quan sát']);
  W.CDKS_ACTS[13].saved.push(['sk13', 'Hai câu góp ý mang lên lớp']);
})(window);
