/* =========================================================
   CDKS · NỘI DUNG PHẦN 2 (content-p2.js): ga 6 đến 9. Nạp sau content.js.
   Cùng quy tắc viết như content.js: nói thẳng, câu ngắn, không ẩn dụ, lựa chọn phải gần nhau.
   CDKS_P2.values = 8 điều để so ở ga 6 · stones = các mốc và điều kiện ở ga 8 · field = tên mốc theo ngành.
   Điều kiện của mốc r: [mốc trước, cách ít nhất mấy năm, lời nhắc, 1 = bắt buộc phải có mốc trước] · ['min' hoặc 'max', năm, lời nhắc] = chỉ nhắc, không bắt sửa · z = làm được trước khi bay · i = điều nên biết, hiện khi đặt.
   ========================================================= */
var CDKS_P2 = {
  values: {
    tien: { t: 'Thu nhập', pic: 'coins', bg: 'day', sc: [['wallet', 40, 40, 1.4], ['yen', 150, 30, 1.6], ['coins', 236, 66, .9]], loss: 'lương giữ nguyên 22 man trong 5 năm',
      sign: [['Lương cơ bản, và số giờ tăng ca đã tính trong lương', 'Hai con số này cho bạn biết mức chắc chắn nhận mỗi tháng.'], ['Tháng nhận cao nhất từng có của nhân viên', 'Tháng cao nhất có thể là tháng tăng ca nhiều nhất. Bạn cần mức bình thường.'], ['Tiền thưởng ghi “theo kết quả kinh doanh”', 'Thưởng có thể có hoặc không. Bạn không nên tính vào khoản chắc chắn.']], ok: 0,
      ask: { ja: '基本給は いくらですか。', yomi: 'きほんきゅうは いくらですか。', vi: 'Lương cơ bản là bao nhiêu ạ?' } },
    nghe: { t: 'Tay nghề', pic: 'cad', bg: 'day', sc: [['blueprint', 30, 24, 1.6], ['cad', 150, 40, 1.3], ['caliper', 246, 50, 1]], loss: '5 năm làm đúng một việc, không học thêm',
      sign: [['Tin tuyển ghi “môi trường phát triển bản thân”', 'Công ty nào cũng viết được câu này. Bạn chưa biết ai dạy, dạy gì.'], ['Có người phụ trách chỉ việc và kế hoạch cho năm đầu', 'Có tên người, có kế hoạch thì việc dạy mới xảy ra thật.'], ['Máy móc trong ảnh rất mới', 'Máy mới chưa chắc bạn được dùng. Bạn hỏi năm đầu mình dùng máy nào.']], ok: 1,
      ask: { ja: '仕事は だれが 教えて くれますか。', yomi: 'しごとは だれが おしえて くれますか。', vi: 'Ai sẽ dạy việc cho em ạ?' } },
    khoe: { t: 'Sức khỏe và giờ nghỉ', pic: 'pulse', bg: 'dusk', sc: [['house', 30, 26, 1.5], ['pulse', 150, 40, 1.2], ['calendar', 236, 48, 1.1]], loss: 'tháng nào cũng tăng ca 45 giờ',
      sign: [['Công ty nói “ít tăng ca”', 'Ít là bao nhiêu? Bạn cần con số để so.'], ['Số ngày nghỉ cả năm ghi trong tin tuyển', 'Có ích, nhưng chưa cho biết ngày thường bạn về lúc mấy giờ.'], ['Giờ tăng ca trung bình, và giờ tăng ca của tháng bận nhất', 'Có cả hai số, bạn biết ngày thường ra sao và lúc nặng nhất ra sao.']], ok: 2,
      ask: { ja: '残業は 月に 何時間ぐらいですか。', yomi: 'ざんぎょうは つきに なんじかんぐらいですか。', vi: 'Mỗi tháng tăng ca khoảng bao nhiêu giờ ạ?' } },
    nguoi: { t: 'Đồng nghiệp tốt', pic: 'team', bg: 'food', sc: [['team', 30, 22, 1.7], ['talk', 150, 26, 1.3], ['bento', 240, 60, 1]], loss: 'cả ngày gần như không ai nói chuyện với bạn',
      sign: [['Trong 3 năm gần đây, bao nhiêu người mới vào đã nghỉ', 'Người mới nghỉ nhiều thường có lý do. Bạn hỏi tiếp lý do là gì.'], ['Ảnh cả công ty đi chơi trên trang web', 'Ảnh cho biết một ngày vui, chưa cho biết ngày thường mọi người giúp nhau thế nào.'], ['Công ty có nhiều người Việt', 'Dễ nói chuyện hơn, nhưng chưa chắc hợp nhau. Có khi bạn còn ít dùng tiếng Nhật hơn.']], ok: 0,
      ask: { ja: 'いっしょに 働く 人は 何人ですか。', yomi: 'いっしょに はたらく ひとは なんにんですか。', vi: 'Em sẽ làm cùng bao nhiêu người ạ?' } },
    nha: { t: 'Gần gũi gia đình', pic: 'heart', bg: 'dusk', sc: [['house', 24, 20, 1.6], ['heart', 146, 30, 1.2], ['phone', 240, 46, 1]], loss: '3 năm liền không về thăm nhà',
      sign: [['Giám đốc nói rất quý trọng gia đình', 'Lời nói tốt, nhưng bạn vẫn cần biết mình được nghỉ mấy ngày.'], ['Lịch nghỉ cả năm, và đợt nghỉ dài nhất được mấy ngày', 'Đợt nghỉ dài quyết định bạn có về Việt Nam được không.'], ['Công ty trả vé máy bay lúc sang', 'Đó là vé đi. Bạn cần biết về các lần về thăm nhà.']], ok: 1,
      ask: { ja: '長い 休みは いつ ありますか。', yomi: 'ながい やすみは いつ ありますか。', vi: 'Đợt nghỉ dài là khi nào ạ?' } },
    dai: { t: 'Ổn định lâu dài', pic: 'shield', bg: 'day', sc: [['office', 20, 10, 1.8], ['docok', 160, 36, 1.3], ['shield', 246, 52, 1]], loss: 'hợp đồng ký lại từng năm, năm sau chưa chắc còn việc',
      sign: [['Công ty thành lập hơn 50 năm', 'Công ty lâu năm vẫn có thể ký với bạn từng năm một.'], ['Trụ sở lớn, nhiều chi nhánh', 'Quy mô không cho biết hợp đồng của bạn kéo dài bao lâu.'], ['Hợp đồng có thời hạn hay không, và ai đã làm trên 5 năm', 'Hợp đồng cho biết cam kết trên giấy, người ở lâu cho biết thực tế.']], ok: 2,
      ask: { ja: '契約に 期間は ありますか。', yomi: 'けいやくに きかんは ありますか。', vi: 'Hợp đồng có thời hạn không ạ?' } },
    dan: { t: 'Được giao phụ trách', pic: 'docpen', bg: 'day', sc: [['board', 24, 18, 1.7], ['team', 156, 44, 1.2], ['docpen', 246, 50, 1]], loss: '5 năm tới chỉ nhận việc, không được quyết định gì',
      sign: [['Người vào trước bạn 3 năm đang phụ trách việc gì', 'Việc của người đi trước là hình ảnh gần nhất với việc của bạn sau 3 năm.'], ['Công ty nhỏ nên ai cũng làm nhiều việc', 'Làm nhiều việc khác với được quyết định. Bạn hỏi ai là người quyết.'], ['Tin tuyển ghi “có cơ hội thăng tiến”', 'Có cơ hội chưa cho biết bao lâu và cần điều kiện gì.']], ok: 0,
      ask: { ja: '三年目の 人は どんな 仕事を して いますか。', yomi: 'さんねんめの ひとは どんな しごとを して いますか。', vi: 'Người làm năm thứ ba đang làm việc gì ạ?' } },
    moi: { t: 'Công nghệ mới', pic: 'robot', bg: 'shop', sc: [['robot', 24, 22, 1.7], ['chip', 160, 44, 1.2], ['flask', 246, 56, .9]], loss: 'làm với máy đã 30 năm tuổi',
      sign: [['Trang web nói nhiều về AI và robot', 'Trang web nói về cả công ty. Phòng của bạn có thể chưa dùng đến.'], ['Dự án năm nay là gì, và bạn sẽ vào phần nào', 'Hỏi đến phần việc của mình thì bạn mới biết có được chạm vào công nghệ mới không.'], ['Công ty có phòng trưng bày sản phẩm mới', 'Phòng trưng bày cho khách xem. Bạn cần biết ai đang làm ra các sản phẩm đó.']], ok: 1,
      ask: { ja: '今年は どんな プロジェクトが ありますか。', yomi: 'ことしは どんな プロジェクトが ありますか。', vi: 'Năm nay công ty có dự án gì ạ?' } }
  },
  /* lý do ở ga 1 gần với điều nào ở ga 6 */
  why: { nganh: ['nghe'], kythuat: ['moi', 'nghe'], tien: ['tien'], dai: ['dai'], ve: ['tien', 'nghe', 'dan'], nha: ['nha', 'tien'], doi: ['nguoi', 'khoe'] },
  /* công ty ở ga 1: [câu khi khớp, câu khi không khớp, các điều công ty đó có] */
  offer1: {
    A: ['Công ty đó trả lương cao và có người chỉ việc, đúng với điều bạn cần.', 'Công ty đó mạnh về lương và người chỉ việc, nhưng hai điều này không nằm trong 3 điều hôm nay.', ['tien', 'nguoi']],
    B: ['Công ty đó cho bạn học thiết kế từ năm 2, hợp với điều bạn cần.', 'Công ty đó mạnh về học nghề và tiếng Nhật, nhưng hai điều này không nằm trong 3 điều hôm nay.', ['nghe', 'dai']],
    C: ['Công ty đó cho bạn làm thiết kế ngay, hợp với điều bạn cần.', 'Công ty đó cho làm thiết kế ngay nhưng ít người chỉ việc. Điều này không nằm trong 3 điều hôm nay.', ['nghe', 'dan', 'moi']]
  },
  stones: {
    ht: { c: 'ng', pic: 'wrench', t: 'Học việc ở hiện trường hoặc xưởng', r: [['max', 2, 'Học việc ở hiện trường kéo dài sau năm 2 thì công ty phải giải thích rõ khi gia hạn visa. Bạn hỏi kế hoạch đào tạo.']] },
    a: { c: 'ng', r: [['ht', 0, 'Bạn cần học việc ở hiện trường trước, hoặc trong cùng năm.']] },
    b: { c: 'ng', r: [['a', 1, 'Bạn cần làm được việc trước đó ít nhất 1 năm.'], ['min', 4, 'Theo Tikme, việc này thường từ năm 4. Đặt sớm hơn thì bạn cần nói được mình sẽ học nhanh bằng cách nào.']] },
    kem: { c: 'ng', pic: 'team', t: 'Kèm một người mới vào', r: [['ht', 1, 'Bạn cần làm chắc việc đó ít nhất 1 năm rồi mới kèm người khác.']] },
    khach: { c: 'ng', pic: 'talk', t: 'Tự làm việc với khách hàng', r: [['n2', 0, 'Làm việc với khách hàng thường cần khoảng N2. Bạn đặt mốc N2 trước, hoặc trong cùng năm.', 1]] },
    n3: { c: 'jp', pic: 'jp', t: 'Đậu N3', z: 1 },
    n2: { c: 'jp', pic: 'jp', t: 'Đậu N2', z: 1, r: [['n3', 1, 'Từ N3 lên N2 cần thêm ít nhất khoảng 650 giờ học. Vừa đi làm vừa học thì bạn nên để cách nhau 1 năm.', 1]] },
    cc1: { c: 'jp', pic: 'docok', z: 0 },
    cc2: { c: 'jp', pic: 'docok', r: [['cc1', 3, 'Kỳ 2 cần 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.', 1]] },
    vs: { c: 'gt', pic: 'doc', t: 'Gia hạn visa', i: 'Visa Kỹ sư được cấp 3 tháng, 1 năm, 3 năm hoặc 5 năm. Lần đầu bạn được mấy năm thì mới biết năm nào phải gia hạn.' },
    qd: { c: 'gt', pic: 'exit', t: 'Quyết định ở tiếp hay về nước', r: [['min', 3, 'Hai năm đầu bạn chưa có nhiều thông tin để quyết định. Bạn có thể để muộn hơn.']] },
    quy: { c: 'ts', pic: 'wallet', t: 'Có đủ tiền sống 3 tháng khi cần', z: 1 },
    gui: { c: 'ts', pic: 'coins', t: 'Gửi tiền về nhà đều mỗi tháng', i: 'Từ tháng 6 của năm thứ hai, lương bắt đầu bị trừ thuế cư trú. Lương 21 man thì khoảng 6.500 yên mỗi tháng. Bạn tính tiền gửi về sau khi trừ khoản này.' },
    tham: { c: 'ts', pic: 'plane', t: 'Về thăm nhà' },
    gd: { c: 'ts', pic: 'heart', t: 'Đón vợ, chồng hoặc con sang', r: [['quy', 0, 'Trước khi đón người nhà, bạn nên có đủ tiền sống ít nhất 3 tháng.', 1]], i: 'Người đi theo visa Gia đình muốn đi làm thêm thì phải xin phép, và được làm tối đa 28 giờ mỗi tuần.' }
  },
  /* hiện khi đặt mốc chứng chỉ */
  cert: {
    xd: '施工管理 (せこうかんり) là chứng chỉ quốc gia về quản lý thi công. Kỳ 1 chỉ cần đủ 17 tuổi. Kỳ 2 cần 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.',
    cd: '施工管理 (せこうかんり) là chứng chỉ quốc gia về quản lý thi công. Kỳ 1 chỉ cần đủ 17 tuổi. Kỳ 2 cần 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.'
  },
  /* [việc 1–3 năm đầu, việc từ năm 4, chứng chỉ, chứng chỉ bước 2 nếu có] */
  field: {
    xd: ['Tự lập tiến độ, đọc chắc bản vẽ', 'Phụ trách công trình nhỏ', '施工管理 cấp 2, đậu kỳ 1', '施工管理 cấp 2, đậu kỳ 2'],
    cd: ['Tự đo đạc, làm hồ sơ chất lượng', 'Phụ trách một hạng mục', '施工管理 cấp 2, đậu kỳ 1', '施工管理 cấp 2, đậu kỳ 2'],
    ck: ['Tự làm bản vẽ gia công', 'Tự thiết kế bằng CAD/CAM', 'Chứng chỉ CAD (CAD利用技術者)'],
    dt: ['Tự phân tích lỗi linh kiện', 'Thiết kế mạch cơ bản', 'Chứng chỉ quản lý chất lượng (QC検定)'],
    nh: ['Tự tính tải, chọn máy', 'Phụ trách phần điều hòa một công trình', 'Chứng chỉ máy lạnh (冷凍機械責任者)'],
    mt: ['Tự vận hành trạm, lấy mẫu', 'Làm kỹ sư chính của trạm', 'Chứng chỉ ô nhiễm (公害防止管理者)'],
    rd: ['Tự chạy một thử nghiệm', 'Có đề tài riêng', 'Chứng chỉ thống kê (統計検定)'],
    it: ['Tự sửa và bảo trì hệ thống', 'Phân tích yêu cầu, đề xuất giải pháp', 'Chứng chỉ IT cơ bản (基本情報技術者)']
  }
};
/* đáp án của câu “nhìn vào đâu” đánh dấu ở phần tử thứ ba */
Object.keys(CDKS_P2.values).forEach(function (k) { var v = CDKS_P2.values[k]; v.sign[v.ok][2] = 1; });

/* ===================== 6 · Vừa ===================== */
CDKS_ACTS[6] = {
  t: 'Ba điều quan trọng nhất với bạn', sub: 'So từng cặp, bỏ bớt, rồi thử xem bạn giữ được đến đâu', min: 12, lv: 'Vừa',
  steps: [
    { k: 'duel', key: 'duelA', h: 'Bạn chọn công ty nào?', p: 'Trong mỗi cặp, công ty nào cũng có điểm tốt.', end: 'Nhóm 1 xong', need: 'Bạn chọn đủ 6 cặp nhé.', g: ['tien', 'nghe', 'khoe', 'nguoi'],
      pairs: [
        [{ v: 'tien', t: '26 man, làm việc bạn đã quen' }, { v: 'nghe', t: '22 man, có người dạy việc khó' }],
        [{ v: 'khoe', t: 'Đúng giờ là về, ít nói chuyện với nhau' }, { v: 'nguoi', t: 'Cả nhóm thân nhau, hay ở lại giúp nhau đến tối' }],
        [{ v: 'nghe', t: 'Dự án khó, có tháng về muộn liên tục' }, { v: 'khoe', t: 'Việc vừa sức, cuối tuần luôn được nghỉ' }],
        [{ v: 'nguoi', t: 'Đồng nghiệp hay giúp nhau, lương thấp hơn 3 man' }, { v: 'tien', t: 'Lương cao hơn 3 man, mỗi người một việc riêng' }],
        [{ v: 'tien', t: 'Thêm 4 man mỗi tháng nhờ tăng ca' }, { v: 'khoe', t: 'Gần như ngày nào cũng về trước 19 giờ' }],
        [{ v: 'nghe', t: 'Học được người rất giỏi, nhưng người đó khó tính' }, { v: 'nguoi', t: 'Mọi người vui vẻ, việc ít khi khó' }]
      ] },
    { k: 'duel', key: 'duelB', h: 'Bốn điều nữa', p: 'Vẫn so từng cặp. Bạn nghĩ đến 5 năm tới.', end: 'Nhóm 2 xong', need: 'Bạn chọn đủ 6 cặp nhé.', g: ['nha', 'dai', 'dan', 'moi'],
      pairs: [
        [{ v: 'nha', t: 'Về thăm nhà 2 lần mỗi năm, hợp đồng ký từng năm' }, { v: 'dai', t: 'Hợp đồng không thời hạn, mỗi năm về 1 lần' }],
        [{ v: 'dan', t: 'Dẫn nhóm 4 người, làm việc đã quen' }, { v: 'moi', t: 'Thử công nghệ mới, làm một mình' }],
        [{ v: 'dai', t: 'Công ty 60 năm tuổi, lên vị trí mới chậm' }, { v: 'dan', t: 'Công ty mới 5 năm, được phụ trách sớm' }],
        [{ v: 'moi', t: 'Trung tâm công nghệ mới ở Nhật, 1 năm về 1 lần' }, { v: 'nha', t: 'Chi nhánh ở Việt Nam, máy đời cũ' }],
        [{ v: 'nha', t: 'Chủ nhật nghỉ, gọi về nhà đều, chưa được phụ trách' }, { v: 'dan', t: 'Được phụ trách một nhóm, cuối tuần hay có việc gấp' }],
        [{ v: 'dai', t: 'Làm sản phẩm đã bán đều 20 năm' }, { v: 'moi', t: 'Làm sản phẩm mới, chưa biết có bán được không' }]
      ] },
    { k: 'cut4', key: 'top', from: ['duelA', 'duelB'], h: 'Còn 4 điều, chỉ giữ 3', p: 'Bạn bấm vào một điều để xem mình mất gì nếu bỏ nó.', h2: 'Ba điều của bạn', p2: 'Điều quan trọng nhất đặt ở trên. Bấm mũi tên để đổi chỗ.', need: 'Bạn bỏ 1 điều và viết lý do nhé.' },
    { k: 'price', key: 'price', h: 'Bao nhiêu thì bạn đồng ý bỏ?', p: 'Một công ty đề nghị trả thêm, đổi lại bạn mất điều này. Kéo đến mức bạn bắt đầu đồng ý.', need: 'Bạn kéo cả 3 thanh nhé.' },
    { k: 'sign3', key: 'sign6', h: 'Nhìn vào đâu để biết công ty có điều này?', p: 'Ba chỗ nhìn đều có ích. Bạn chọn chỗ đáng tin nhất.', need: 'Bạn trả lời cho cả 3 điều nhé.', after: 'Ba câu tiếng Nhật này đã vào Sổ. Bạn sẽ dùng khi tập phỏng vấn ở Phần 3.',
      word: { ja: '優先順位', yomi: 'ゆうせんじゅんい', vi: 'thứ tự ưu tiên', note: 'Ở công ty, cấp trên hay hỏi: 優先順位は何ですか。(Việc nào làm trước?)' } },
    { k: 'recall', key: 'say6', h: 'So với lúc bắt đầu', p: 'Màu xanh là chỗ khớp nhau.', l: 'Khi chọn công ty, mình ưu tiên điều gì, và chấp nhận thiếu điều gì?', ph: 'Ví dụ: Mình ưu tiên được dạy nghề. Hai năm đầu lương thấp hơn bạn bè cũng được.', need: 'Bạn viết 1 câu nhé.',
      reads: [{ t: 'Một kỹ sư người Malaysia đổi việc và những thứ phải bỏ lại', m: 2, p: [
        'Một bạn người Malaysia học Hóa phân tích ở Đại học Khoa học Malaysia. Bạn sang Nhật phỏng vấn 6 ngày, nghĩ là mình trượt, nhưng tên bạn nằm ở cuối danh sách đậu.',
        'Công ty đầu tiên giao bạn việc nghiên cứu, phát triển. Có người kèm riêng, có ngày không tăng ca, có bạn cùng nước ở chung ký túc xá. Bạn làm ở đó khoảng 3,5 năm.',
        'Sau đó bạn chuyển sang một công ty lớn trong ngành bán dẫn, ngành bạn từng thực tập. Đổi lại, bạn phải học việc lại từ đầu, xa bạn bè, và nhà máy nằm ở vùng quê, đi đâu cũng cần lái xe.',
        'Bạn có đúng ngành mình muốn, và mất những thứ đang quen. Lúc đổi việc, bạn biết rõ mình đang đổi cái gì.'],
        q: 'Nếu là bạn, bạn có đổi không? Điều nào trong 3 điều quan trọng nhất của bạn quyết định?', s: ['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/'] }] }
  ],
  saved: [['top', 'Ba điều quan trọng nhất'], ['price', 'Mức bạn đồng ý đổi'], ['sign6', 'Câu sẽ hỏi công ty'], ['say6', 'Điều bạn ưu tiên']],
  src: [['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/']]
};

/* ===================== 7 · Vừa ===================== */
CDKS_ACTS[7] = {
  t: 'Bạn của 10 năm sau', sub: 'Xem 4 kỹ sư đã đi đến đâu, rồi tự làm trang bìa về mình', min: 12, lv: 'Vừa',
  steps: [
    { k: 'match', key: 'match', h: 'Ai đã đi đến đâu?', p: 'Hai kỹ sư người Việt và hai kỹ sư người Trung Quốc, đều là chuyện thật. Bấm một người, rồi bấm công việc của người đó nhiều năm sau.', need: 'Bạn ghép đủ 4 người nhé.', ord: [2, 0, 3, 1],
      who: [
        { n: 'Yu Zhuo (喩卓)', pic: 'gear', s: 'Tốt nghiệp kỹ thuật ở Nhật, quản lý sản xuất ở nhà máy dây điện ô tô', e: 'Tổng giám đốc nhà máy linh kiện ô tô ở Hồ Bắc', ep: 'office', r: 'Người Trung Quốc, công ty mẹ là Hoyo Seiko', no: 'Yu Zhuo về làm cho nhà máy của công ty Nhật ở nước mình. Công ty đang tìm người bản địa lên thay người Nhật.',
          p: [['Đầu tiên', 'Học đại học kỹ thuật ở Nhật, rồi quản lý sản xuất ở một công ty Nhật tại Thượng Hải.'], ['Tiếp theo', 'Sang công ty con của Hoyo Seiko. Lần lượt phụ trách tài chính, hành chính, rồi bộ phận quản lý.'], ['2018', 'Lên Tổng giám đốc, sau khoảng 2 năm.'], ['Sau đó', 'Mở thêm một công ty ở Vũ Hán. Khách hàng Nhật giảm từ hơn 80% xuống 50%, nên ít phụ thuộc hơn.']] },
        { n: 'Anh Nguyễn Ngọc Dũng', pic: 'pc', s: '2009, thiết kế màn hình LCD ở Panasonic', e: 'Thiết kế máy trao đổi nhiệt cho nhà máy lọc dầu', ep: 'aircon', r: 'Cựu học viên Esuhai, lớp KS1', no: 'Anh Dũng luôn làm thiết kế, nhưng sản phẩm thì đã đổi hẳn.',
          p: [['2009', 'Vào phòng nghiên cứu, thiết kế của Panasonic: 2 năm với màn hình, 1 năm với máy giặt.'], ['Tiếp theo', 'Chuyển sang thiết kế máy trao đổi nhiệt, sống ở Higashi Osaka.'], ['12/2013', 'Đạt N1.'], ['Sau đó', 'Tham gia các dự án lọc dầu ở nước ngoài và ở Việt Nam.']] },
        { n: 'Darelihan (ダレリハン)', pic: 'bridge', s: 'Học cao học ở Nhật, làm ở 2 công ty xây dựng', e: 'Chủ nhiệm thiết kế kết cấu thép, vẽ khung nhà máy ở Mỹ', ep: 'cad', r: 'Người Trung Quốc, công ty PAL Kozo ở Nagasaki', no: 'Darelihan luôn làm trong ngành xây dựng. Bạn tìm việc gần với ngành này.',
          p: [['Đầu tiên', 'Học xong cao học ở Nhật, làm ở 2 công ty xây dựng.'], ['2019', 'Vào PAL Kozo, thiết kế kết cấu thép bằng mô hình 3D.'], ['Bây giờ', 'Là chủ nhiệm (主任), vẽ khung cho một nhà máy lớn ở Mỹ.'], ['Sắp tới', 'Đang ôn bằng kiến trúc sư cấp 2, rồi cấp 1, và muốn lên trưởng phòng.']] },
        { n: 'Anh Bùi Trung Kiên', pic: 'cap', s: 'Học cơ khí ở Đại học Osaka, vào hãng dược Nipro Pharma', e: 'Trưởng phòng kỹ thuật thiết bị ở nhà máy Hải Phòng', ep: 'factory', r: 'Du học sinh, không phải học viên Esuhai', no: 'Công ty của anh Kiên là hãng dược và có nhà máy ở Việt Nam.',
          p: [['2012', 'Vào khoa Kỹ thuật, Đại học Osaka.'], ['2016', 'Vào Nipro Pharma, làm ở trụ sở tại Nhật.'], ['2020', 'Được cử sang nhà máy ở Hải Phòng.'], ['2025', 'Trưởng phòng Kỹ thuật thiết bị (設備技術課長).']] }
      ], after: 'Bốn người, bốn kết quả khác nhau. Màn sau có một câu hỏi về điểm chung.' },
    { k: 'quiz', key: 'q72', h: 'Bốn người có điểm gì chung?', p: 'Bạn nhớ lại 4 con đường vừa ghép.', q: 'Câu nào đúng với cả 4 người?', need: 'Bạn chọn 1 câu nhé.',
      opts: [
        { t: 'Họ chọn đúng công việc ngay từ công ty đầu tiên.', w: 'Ba trong bốn người đã đổi chỗ làm: Yu Zhuo, anh Dũng và Darelihan.' },
        { t: 'Sau nhiều năm, việc họ làm đã khác việc lúc đầu.', ok: 1, w: 'Người đổi sản phẩm, người đổi vị trí, người đổi cả nước làm việc. Điều họ học ở việc đầu tiên vẫn dùng được.' },
        { t: 'Họ đều lên làm quản lý.', w: 'Yu Zhuo và anh Kiên làm quản lý. Anh Dũng và Darelihan làm thiết kế. Giỏi chuyên môn cũng là một hướng đi.' },
        { t: 'Họ đều giữ nguyên mục tiêu ban đầu.', w: 'Bài viết về họ không nói như vậy. Anh Dũng bắt đầu với màn hình LCD, sau đó thiết kế thiết bị cho nhà máy lọc dầu.' }
      ], after: 'Trang bìa bạn sắp làm không phải lời hứa. Nó giúp bạn biết bây giờ nên bắt đầu từ đâu, và sau này đổi vẫn được.' },
    { k: 'cover', key: 'cover', h: 'Trang bìa về bạn, 10 năm sau', p: 'Một tạp chí kỹ thuật viết về bạn. Bạn chọn từng phần, trang bìa đổi theo.', need: 'Bạn chọn nơi làm, vị trí, tít lớn và con số nhé.',
      places: [
        { v: 'site', t: 'Công trường', bg: 'day', sc: [['crane', 10, 2, 2.1], ['digger', 160, 52, 1.4], ['blueprint', 246, 16, .8]] },
        { v: 'shop', t: 'Xưởng', bg: 'shop', sc: [['robot', 20, 14, 1.8], ['jig', 150, 50, 1.2], ['gear', 236, 14, .8]] },
        { v: 'desk', t: 'Phòng thiết kế', bg: 'day', sc: [['office', 10, 8, 1.8], ['cad', 140, 40, 1.4], ['blueprint', 246, 14, .8]] },
        { v: 'lab', t: 'Phòng thí nghiệm', bg: 'day', sc: [['flask', 16, 22, 1.6], ['micro', 130, 26, 1.6], ['chip', 246, 14, .8]] },
        { v: 'vn', t: 'Nhà máy ở Việt Nam', bg: 'dusk', sc: [['factory', 10, 4, 1.9], ['team', 150, 44, 1.4], ['plane', 246, 10, .8]] },
        { v: 'cls', t: 'Lớp đào tạo kỹ sư', bg: 'food', sc: [['board', 16, 6, 1.8], ['team', 150, 40, 1.5], ['bulb', 250, 12, .8]] }
      ],
      roles: [{ v: 'cg', t: 'Chuyên gia kỹ thuật', pic: 'cad' }, { v: 'tp', t: 'Trưởng phòng kỹ thuật', pic: 'team' }, { v: 'gd', t: 'Giám đốc công ty của mình', pic: 'office' }, { v: 'cn', t: 'Kỹ sư nối công ty Nhật và Việt', pic: 'link' }, { v: 'nc', t: 'Người làm ra sản phẩm mới', pic: 'bulb' }, { v: 'gv', t: 'Người đào tạo kỹ sư trẻ', pic: 'board' }],
      heads: ['Từ người học việc đến người dạy việc', 'Bản vẽ đầu tiên bị trả lại 7 lần', 'Nhận việc khó mà ai cũng ngại', 'Mang cách làm việc ở Nhật về quê mình', 'Mười năm chỉ làm một loại máy'],
      units: ['công trình', 'sản phẩm', 'bản vẽ', 'người trong nhóm', 'kỹ sư trẻ đã kèm', 'năm với một nghề'],
      colors: [['#2149A6', '#FFC93C', 'Xanh và vàng'], ['#18203F', '#F6963F', 'Đen và cam'], ['#0F6237', '#FFE08A', 'Xanh lá và vàng nhạt'], ['#8E2F20', '#FFE3C2', 'Đỏ gạch và kem'], ['#4B2F96', '#9CE0C0', 'Tím và xanh ngọc']],
      voice: { cap: 'Góc nhìn người đi trước', ja: 'マネージャーは、自分でやった方が早いと言って、自分で仕事をしてしまったらマネージャーではない。', vi: 'Người quản lý mà nói ‘tự làm cho nhanh’ rồi làm luôn việc của nhân viên, thì không còn là quản lý nữa.', who: 'Anh Bùi Trung Kiên (ブイ・チュン・キェン), Trưởng phòng Kỹ thuật thiết bị, Nipro Pharma Việt Nam', d: 'JETRO, 8/7/2025', u: 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html' } },
    { k: 'mirror', key: 'mirror', h: 'Ba điều của bạn có trên trang bìa không?', p: 'Bạn nhìn trang bìa và trả lời cho từng điều ở ga 6.', need: 'Bạn trả lời cho cả 3 điều nhé.' },
    { k: 'two', key: 'ask7', h: 'Phóng viên hỏi bạn 2 câu', p: 'Bạn trả lời như đang ở 10 năm sau.', need: 'Bạn trả lời cả 2 câu nhé.',
      f: [{ k: 'a', pic: 'scale', l: 'Để đến được đây, bạn đã bỏ qua điều gì?', ph: 'Ví dụ: Ba năm đầu tôi ít đi chơi, vì tối nào cũng học.' }, { k: 'b', pic: 'team', l: 'Ai giúp bạn nhiều nhất, và giúp việc gì?', ph: 'Ví dụ: Người chỉ việc năm đầu. Người đó bắt tôi vẽ lại cho đến khi đúng.' }],
      reads: [{ t: 'Mục tiêu 5 đến 10 năm của anh Hà Ngọc Bách', m: 2, p: [
        'Ở ga 1, bạn đã đọc chuyện 20 lần phỏng vấn của anh Hà Ngọc Bách. Đây là phần sau của chuyện đó.',
        'Anh làm ở Nhật 2,5 năm. Anh gợi ý với Giám đốc về việc mở chi nhánh tại Đà Nẵng, và sau đó về nước giữ vai trò chủ chốt ở chi nhánh này. Lúc mới mở, công việc gặp khá nhiều khó khăn.',
        'Anh đặt mục tiêu dài hạn 5 đến 10 năm: xây dựng một nhóm kỹ sư giỏi để công ty mở rộng, và tạo điều kiện cho nhân viên của mình sang Nhật học.',
        'Mục tiêu của anh không dừng ở vị trí của riêng anh. Nó nói rõ anh sẽ giúp được ai.'],
        q: 'Mục tiêu 10 năm của bạn có giúp được ai khác ngoài bạn không?', s: ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html'] }] }
  ],
  saved: [['cover', 'Trang bìa 10 năm sau'], ['mirror', 'Điều chưa có trên trang bìa'], ['ask7', 'Trả lời phóng viên']],
  src: [['JETRO: anh Bùi Trung Kiên ở Nipro Pharma', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html'], ['JFC: tập chuyện công ty ra nước ngoài, 10/2025', 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf'], ['JETRO Kyushu: công ty PAL Kozo, 2024', 'https://www.jetro.go.jp/ext_images/hrportal/region/kyusyu/pdf/03.pdf'], ['Esuhai: chuyện anh Nguyễn Ngọc Dũng, anh Hà Ngọc Bách']]
};

/* ===================== 8 · Khó ===================== */
CDKS_ACTS[8] = {
  t: 'Kế hoạch 5 năm, bản đầu', sub: 'Sửa một kế hoạch có lỗi, xếp kế hoạch của bạn, rồi thử cho một mốc bị trễ', min: 15, lv: 'Khó',
  steps: [
    { k: 'clash', key: 'clash', h: 'Kế hoạch này sai ở đâu?', p: 'Bốn mốc đang đặt sai năm. Bạn tìm và chuyển sang năm làm được.', need: 'Bạn sửa hết 4 lỗi nhé.', who: 'Minh, kỹ sư xây dựng. Lúc bay đã có N3, lương 23 man.', note: '施工管理 (せこうかんり) là chứng chỉ quản lý thi công, thi 2 kỳ.',
      lanes: [[1, 'Năm 1'], [2, 'Năm 2'], [3, 'Năm 3'], [4, 'Năm 4'], [5, 'Năm 5'], [6, 'Sau năm 5']],
      items: [
        { id: 'ht', pic: 'wrench', at: 1, t: 'Làm ở công trường, có kế hoạch đào tạo', why: 'Công ty có kế hoạch đào tạo và nhân viên Nhật mới vào cũng làm, nên visa cho phép.' },
        { id: 'k1', pic: 'docok', at: 2, t: 'Đậu 施工管理 cấp 2, kỳ 1', why: 'Kỳ 1 chỉ cần đủ 17 tuổi, chưa cần kinh nghiệm. Thi sớm là tốt.' },
        { id: 'kh', pic: 'talk', at: 2, t: 'Tự họp với khách hàng', fix: [3, 4, 5, 6], why: 'Đúng. Đợi có N2 ở năm 3 thì Minh mới tự họp được.', hint: 'Bạn xem năm nào Minh đủ tiếng Nhật.' },
        { id: 'gui', pic: 'coins', at: 2, t: 'Gửi về nhà thêm 2 man mỗi tháng', fix: [3, 4, 5, 6], why: 'Đúng. Từ tháng 6 của năm 2, lương bắt đầu bị trừ thuế cư trú, nên tiền nhận về giảm. Năm 3 Minh mới được tăng lương.', hint: 'Bạn xem năm nào tiền nhận về của Minh tăng lên.' },
        { id: 'n2', pic: 'jp', at: 3, t: 'Đậu N2', why: 'Minh có N3 lúc bay. Hai năm để lên N2 là hợp lý.' },
        { id: 'do', pic: 'board', at: 3, t: 'Phụ trách đo đạc, được tăng lương', why: 'Sau 2 năm ở công trường, việc này vừa sức.' },
        { id: 'k2', pic: 'docok', at: 3, t: 'Đậu 施工管理 cấp 2, kỳ 2', fix: [5, 6], why: 'Đúng. Kỳ 2 cần 3 năm kinh nghiệm tính từ sau khi đậu kỳ 1. Đậu kỳ 1 ở năm 2 thì sớm nhất là năm 5.', hint: 'Kỳ 2 cần 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.' },
        { id: 'kem', pic: 'team', at: 4, t: 'Kèm một kỹ sư mới sang', why: 'Minh đã làm chắc việc này 3 năm.' },
        { id: 'vt', pic: 'house', at: 5, t: 'Xin vĩnh trú', fix: [6], why: 'Đúng. Thông thường cần ở Nhật đủ 10 năm. Tiếng Nhật và thu nhập cũng được xét.', hint: 'Thông thường, vĩnh trú cần ở Nhật bao nhiêu năm?' }
      ], after: 'Bốn lỗi này giống nhau ở một điểm: có việc phải xong trước, hoặc phải đủ thời gian. Khi xếp kế hoạch của mình, bạn hỏi: “Muốn làm việc này, mình cần có gì trước?”' },
    { k: 'trade', key: 'wait8', h: 'Công ty nói bạn phải chờ', p: 'Bạn muốn phụ trách công việc từ năm 3. Trưởng phòng nói: “Ở đây thường phải từ năm 5.” Bạn làm gì?', need: 'Bạn chọn 1 cách và viết lý do nhé.', ph: 'Bạn sẽ nói gì với Trưởng phòng?', ql: 'Trưởng phòng hỏi lại', ms: ['Được giao việc sớm', 'Công ty tin bạn', 'Học thêm được nhiều'],
      opts: [
        { v: 'step', pic: 'docpen', m: [3, 4, 3], t: 'Xin nhận một phần nhỏ trước', g: 'Bạn có việc để chứng minh, công ty ít rủi ro.', l: 'Bạn làm thêm việc mà chưa có chức danh hay lương mới.', q: 'Phần nào em làm được ngay mà không cần tôi kiểm tra lại từ đầu?' },
        { v: 'cert', pic: 'docok', m: [2, 5, 4], t: 'Theo lịch công ty, thi chứng chỉ', g: 'Chứng chỉ là của bạn, đi công ty nào cũng dùng được.', l: 'Hai năm tới vẫn làm việc cũ. Buổi tối phải học.', q: 'Em định thi chứng chỉ nào, vào tháng mấy?' },
        { v: 'ask', pic: 'talk', m: [3, 3, 2], t: 'Hỏi rõ vì sao là năm 5', g: 'Biết điều kiện thật thì bạn biết cần làm gì.', l: 'Hỏi không khéo thì dễ bị hiểu là nóng vội.', q: 'Em nghĩ mình còn thiếu điều gì so với người đang phụ trách?' },
        { v: 'move', pic: 'exit', m: [4, 1, 3], t: 'Tìm công ty cho làm sớm hơn', g: 'Có thể được giao việc sớm hơn 1–2 năm.', l: 'Phải bắt đầu lại với người mới. Đổi công ty phải báo Cục Xuất nhập cảnh.', q: 'Nếu công ty mới cũng nói như vậy, em làm thế nào?' }
      ],
      voice: { ja: '外国人は早くキャリアアップしたいという思いが強い', vi: 'Người nước ngoài rất muốn được lên vị trí cao hơn sớm.', who: 'Ông Nishimura Yoshiharu (西村嘉治), Giám đốc công ty xây dựng Nishimuragumi, Fukui. Ở công ty này, từ năm 5 kỹ sư mới phụ giúp người chỉ huy công trường và hướng đến chứng chỉ cấp 1. Công ty đang xem lại lộ trình này', d: 'JETRO, 8/10/2024', u: 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/213554e6c84444c7.html' } },
    { k: 'plan5', key: 'plan', min: 7, h: 'Kế hoạch 5 năm của bạn', p: 'Xếp ít nhất 7 mốc, năm nào cũng có. Máy báo ngay chỗ mâu thuẫn.', need: 'Bạn xem 3 dòng kiểm tra ở cuối nhé.', tabs: [['ng', 'Nghề'], ['jp', 'Bằng cấp'], ['gt', 'Giấy tờ'], ['ts', 'Cuộc sống'], ['own', 'Tự viết']] },
    { k: 'slip', key: 'slip', h: 'Mốc nào không được trễ?', p: 'Trong kế hoạch của bạn, nếu một mốc trễ 1 năm thì mốc nào kéo theo nhiều mốc khác nhất? Bấm vào mốc bạn đoán.', h2: 'Thử cho từng mốc bị trễ', p2: 'Bấm thêm ít nhất 2 mốc nữa để so. Bạn cũng có thể đổi số năm trễ.', need: 'Bạn thử ít nhất 3 mốc nhé.',
      word: { ja: '計画', yomi: 'けいかく', vi: 'kế hoạch', note: 'Câu hay gặp ở công ty: 計画より 遅れて います。(Đang trễ hơn kế hoạch.)' } },
    { k: 'two', key: 'guard8', h: 'Giữ mốc quan trọng nhất', p: 'Chọn mốc mà bạn không muốn bị trễ nhất.', need: 'Bạn viết cả 2 ô nhé.',
      f: [{ k: 'a', pic: 'calendar', l: 'Trong 3 tháng tới, mình làm gì cho mốc này?', ph: 'Ví dụ: Học xong bài 35, mỗi tuần làm 1 đề nghe N4.' }, { k: 'b', pic: 'swap', l: 'Nếu vẫn trễ 1 năm, mình đổi điều gì?', ph: 'Ví dụ: Dời việc gặp khách hàng sang năm 4, vẫn thi chứng chỉ đúng hạn.' }],
      reads: [{ t: 'Năm điều nên biết trước khi xếp 5 năm', m: 3, p: [
        'JLPT ở Nhật có 2 kỳ mỗi năm, chủ nhật đầu tiên của tháng 7 và tháng 12. Trễ một kỳ là chậm khoảng nửa năm.',
        'Visa Kỹ sư được cấp 3 tháng, 1 năm, 3 năm hoặc 5 năm. Từ 1/10/2026, lệ phí gia hạn tại quầy là 33.000 yên cho 1 năm, 64.000 yên cho 3 năm, 75.000 yên cho 5 năm.',
        'Thuế cư trú tính theo thu nhập của năm trước, nên người mới đi làm thường bắt đầu bị trừ từ tháng 6 của năm thứ hai. Lương 21 man thì khoảng 6.500 yên mỗi tháng.',
        'Chứng chỉ 施工管理 cấp 2 có 2 kỳ. Theo quy định mới từ 2024, kỳ 2 cần 3 năm kinh nghiệm tính từ sau khi đậu kỳ 1. Ai đậu kỳ 1 trễ thì kỳ 2 cũng trễ theo.',
        'Vĩnh trú thường cần ở Nhật đủ 10 năm. Hướng dẫn mới, phần lớn áp dụng cho hồ sơ nộp từ 1/4/2027, xét thêm tiếng Nhật và thu nhập của gia đình. Đủ 10 năm chưa chắc đã được.'],
        q: 'Trong 5 điều này, điều nào làm kế hoạch của bạn phải đổi?', s: ['Bộ Đất đai, Hạ tầng Nhật Bản: thi 施工管理 từ 2024', 'https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo13_hh_000001_00176.html'] }] }
  ],
  saved: [['plan', 'Kế hoạch 5 năm, bản đầu'], ['slip', 'Mốc không được trễ'], ['guard8', 'Cách giữ mốc đó'], ['wait8', 'Khi công ty nói phải chờ']],
  src: [['Bộ Đất đai, Hạ tầng Nhật Bản: thi 施工管理 từ 2024', 'https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo13_hh_000001_00176.html'], ['Agaroot: điều kiện thi kỳ 2', 'https://www.agaroot.jp/kentikusekou/column/2nd-class-qualification-to-take-the-exam/'], ['Financial Field: thuế cư trú năm thứ hai', 'https://financial-field.com/income/entry-301258/2'], ['Tokyo: các tư cách lưu trú và thời hạn', 'https://www.hataraku.metro.tokyo.lg.jp/shiryo/12%20status_of_residence_2.pdf'], ['JETRO: công ty Nishimuragumi', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/213554e6c84444c7.html'], ['Tikme: việc theo năm của từng ngành', 'https://tikme.com/visa/ky-su']]
};

/* ===================== 9 · Khó ===================== */
CDKS_ACTS[9] = {
  t: 'Viết mục tiêu cho rõ', sub: 'Viết sao cho ba người đọc đều hiểu giống nhau', min: 13, lv: 'Khó',
  steps: [
    { k: 'judge', key: 'judge', h: 'Đạt hay chưa đạt?', p: 'Ba người đọc cùng một mục tiêu và cùng một kết quả, nhưng nói khác nhau.', h2: 'Hai mục tiêu đã rõ', need: 'Bạn sửa cả 2 mục tiêu nhé.', who: [['Bạn', 'cap'], ['Trưởng phòng', 'office'], ['Giáo viên', 'board']],
      items: [
        { v: 'Mình sẽ giỏi tiếng Nhật hơn.', pic: 'jp', rec: ['Thi N3 tháng 7: 92 điểm. Điểm đậu là 95.', '20 trên 26 tuần có học đủ từ mới.'], good: 'Đạt từ 95 điểm N3, kỳ thi tháng 7, xem bằng giấy báo điểm.',
          first: [['y', 'Mình nói được nhiều hơn trước. Mình thấy đạt.'], ['q', 'Giỏi hơn là sao? Đến bao giờ?'], ['n', 'Em ấy trượt N3 mà.']],
          slots: [
            { l: '1. Con số', o: [{ t: 'học 2 giờ mỗi ngày', v: 'y', s: 'Ngày nào mình cũng học 2 giờ. Vậy là đạt, dù thi trượt?' }, { t: 'đạt từ 95 điểm N3', ok: 1 }, { t: 'nói được với người Nhật', v: 'y', s: 'Hôm qua mình hỏi đường được rồi. Đạt!' }] },
            { l: '2. Hạn', o: [{ t: 'trong năm nay', v: 'q', s: 'Tháng 12 còn một kỳ thi. Vậy bây giờ kết luận hay chờ?' }, { t: 'càng sớm càng tốt', v: 'q', s: 'Không có ngày thì tôi không biết lúc nào nên hỏi em.' }, { t: 'kỳ thi tháng 7', ok: 1 }] },
            { l: '3. Cách kiểm tra', o: [{ t: 'giấy báo điểm của kỳ thi', ok: 1 }, { t: 'ứng dụng báo đã học hết bài', v: 'q', s: 'Học hết bài chưa chắc đã nhớ. Cô chưa kết luận được.' }, { t: 'mình tự thấy tiến bộ', v: 'q', s: 'Em thấy tiến bộ, nhưng cô không xem được điều đó.' }] }
          ],
          end: ['n', ['92 điểm, thiếu 3 điểm. Chưa đạt.', '92 điểm, thiếu 3 điểm. Chưa đạt.', '92 điểm, thiếu 3 điểm. Chưa đạt.']], done: 'Cả ba nói giống nhau. Mục tiêu rõ không có nghĩa là đạt. Nó cho bạn biết mình thiếu đúng 3 điểm, và cần sửa phần nào trước kỳ tháng 12.' },
        { v: 'Mình sẽ vẽ nhanh hơn và ít lỗi hơn.', pic: 'blueprint', rec: ['Tháng 1: vẽ 12 bản, 5 bản bị trả lại.', 'Tháng 6: vẽ 20 bản, 6 bản bị trả lại.'], good: 'Dưới 25% số bản vẽ bị trả lại, tính riêng tháng 6, đếm theo phiếu trả lại.',
          first: [['y', 'Mình vẽ được 20 bản. Nhanh hơn hẳn!'], ['n', 'Bị trả lại 6 bản, nhiều hơn tháng 1.'], ['q', 'Hai con số cho hai kết luận ngược nhau.']],
          slots: [
            { l: '1. Con số', o: [{ t: 'số bản bị trả lại giảm xuống', v: 'n', s: 'Từ 5 lên 6 bản. Nhưng mình vẽ nhiều hơn mà, tính vậy có đúng không?' }, { t: 'vẽ được ít nhất 20 bản', v: 'y', s: 'Đủ 20 bản, đạt! Còn 6 bản bị trả lại thì sao nhỉ?' }, { t: 'dưới 25% số bản bị trả lại', ok: 1 }] },
            { l: '2. Hạn', o: [{ t: 'tính riêng tháng 6', ok: 1 }, { t: 'sau 6 tháng', v: 'q', s: 'Tính gộp cả 6 tháng, hay chỉ tháng cuối? Hai cách ra hai số khác nhau.' }, { t: 'khi nào em quen việc', v: 'q', s: 'Theo em thì khi nào là quen?' }] },
            { l: '3. Cách kiểm tra', o: [{ t: 'hỏi đồng nghiệp xem có tiến bộ không', v: 'q', s: 'Đồng nghiệp thường khen cho vui. Khó dùng để kết luận.' }, { t: 'đếm phiếu trả lại', ok: 1 }, { t: 'mình tự ghi khi nhớ ra', v: 'q', s: 'Lúc bận em sẽ quên ghi, và số liệu bị thiếu.' }] }
          ],
          end: ['n', ['6 trên 20 là 30%. Chưa đạt 25%.', '30%. Chưa đạt, nhưng tháng 1 là 42%.', '30%, giảm từ 42%. Chưa đạt, và đang tốt lên.']], done: 'Tháng 1 là 42%, tháng 6 là 30%. Mục tiêu có con số cho bạn thấy cả hai điều: chưa đạt, và đang đi đúng hướng.' }
      ], after: 'Trước khi nộp một mục tiêu, bạn thử hỏi: nếu mình vắng mặt, người khác có kết luận được đạt hay chưa không?' },
    { k: 'pace', key: 'pace', hrs: { n3: [950, 1700], n2: [1600, 2800] }, h: 'Kỳ thi nào thì bạn kịp?', p: 'Mục tiêu có hạn rồi thì phải đủ giờ. Kéo 3 thanh để xem bạn đến kỳ thi với bao nhiêu giờ học.', need: 'Bạn chọn một mức kịp rồi bấm Chọn mức này nhé.',
      after: 'Bạn mang con số này sang màn sau để viết mục tiêu. Nếu bạn đang học cả ngày ở trường, tính luôn giờ học trên lớp.',
      src: 'Người chưa biết chữ Hán thường học 950–1.700 giờ để đậu N3 và 1.600–2.800 giờ để đậu N2. Đây là số người học tự kể (2010–2015), mỗi người mỗi khác.',
      reads: [{ t: 'Từ số 0 đến N1 sau khoảng một năm', m: 2, p: [
        'Một bạn người Trung Quốc học kỹ thuật bắt đầu học tiếng Nhật vào mùa hè năm thứ hai đại học, và đậu N1 sau khoảng một năm. Lúc đó bạn còn đi học, chưa đi làm.',
        'Bạn thuộc hai bảng chữ trong 5 ngày: 3 ngày học, 2 ngày ôn. Sau đó mỗi ngày học 3 giờ, học từ vựng trước, rồi học cách dùng trong câu.',
        'Bạn có một lợi thế lớn: đã biết chữ Hán. Người Việt thường cần nhiều thời gian hơn. Khó nhất với bạn lại là các bài có nhiều chữ Katakana.',
        'Có N1 rồi, bạn vẫn trượt hai công ty. Một nơi có bài thi SPI (toán, suy luận) mà bạn chưa ôn. Một nơi báo trượt chỉ nửa giờ sau buổi phỏng vấn. Bạn tập phỏng vấn thử, rồi được công ty mình muốn nhất nhận.'],
        q: 'Bạn chưa đi làm ở Nhật, nên bây giờ là lúc bạn có nhiều giờ học nhất. Mỗi ngày bạn dành được mấy giờ?', s: ['FAST OFFER: kỹ sư người Trung Quốc kể chuyện', 'https://fastoffer.co.jp/candidates-stories/chinese-mechanical-engineer-in-japan-determination-led-to-jlpt-n1-certification/'] }] },
    { k: 'goal', key: 'goal', h: 'Mục tiêu đầu tiên của bạn', p: 'Lấy một mốc gần nhất trong kế hoạch 5 năm. Máy kiểm tra từng phần khi bạn viết.', need: 'Bạn viết đến khi đủ 5 dấu xanh, và ghi tên người kiểm tra giúp nhé.', phg: 'Ví dụ: Đạt từ 95 điểm N3, từng phần từ 19 điểm.', phw: 'Ví dụ: Làm 1 đề thi thử và ôn 40 từ mỗi ngày.',
      how: [{ v: 'giay', t: 'Giấy báo điểm hoặc chứng chỉ' }, { v: 'thu', t: 'Bài thi thử có chấm điểm' }, { v: 'ky', t: 'Giáo viên hoặc cấp trên xác nhận' }, { v: 'thay', t: 'Mình tự thấy đã đạt', no: 1 }],
      word: { ja: '目標', yomi: 'もくひょう', vi: 'mục tiêu', note: 'Tập nói: 7月に N3に 合格します。(Tháng 7 em sẽ đậu N3.)' } }
  ],
  saved: [['pace', 'Kỳ thi và giờ học'], ['goal', 'Mục tiêu đầu tiên']],
  src: [['Wikipedia: số giờ học cho từng cấp JLPT', 'https://en.wikipedia.org/wiki/JLPT'], ['FAST OFFER: kỹ sư người Trung Quốc kể chuyện', 'https://fastoffer.co.jp/candidates-stories/chinese-mechanical-engineer-in-japan-determination-led-to-jlpt-n1-certification/']]
};

(function () {
  var G = CDKS_GA;
  G.arr[6] = 'Hãng Mazda ở Hiroshima làm ra động cơ quay. Ở đây bạn tìm 3 điều quan trọng nhất với mình.';
  G.arr[7] = 'Đèn LED xanh dương ra đời ở đảo Shikoku này. Ở đây bạn làm trang bìa về mình 10 năm sau.';
  G.arr[8] = 'Gần Himeji có cầu treo Akashi Kaikyo. Ở đây bạn xếp kế hoạch 5 năm, bản đầu.';
  G.arr[9] = 'Osaka có công ty xây dựng hơn 1.400 tuổi. Ở đây bạn viết mục tiêu đầu tiên.';
  G.parts[6] = [['So từng cặp', 'Tám điều, mười hai cặp', 1, 2, 4], ['Giữ gì, bỏ gì', 'Chọn 3 điều, rồi thử xem bao nhiêu thì bạn đổi', 3, 4, 4], ['Dùng 3 điều để chọn công ty', 'Nhìn vào đâu, và hỏi câu gì', 5, 6, 4]];
  G.parts[7] = [['Bốn kỹ sư, bốn kết quả', 'Ghép người với công việc nhiều năm sau', 1, 2, 4], ['Trang bìa về bạn', 'Tự làm, rồi lưu thành ảnh', 3, 3, 4], ['Phóng viên hỏi bạn', 'So với 3 điều ở ga 6, trả lời 2 câu', 4, 5, 4]];
  G.parts[8] = [['Sửa kế hoạch có lỗi', 'Bốn mốc đặt sai năm, và một lần phải chờ', 1, 2, 5], ['Kế hoạch của bạn', 'Xếp ít nhất 7 mốc vào 5 năm', 3, 3, 5], ['Nếu một mốc bị trễ', 'Tìm mốc không được trễ, và cách giữ', 4, 5, 5]];
  G.parts[9] = [['Đạt hay chưa đạt?', 'Sửa 2 mục tiêu để ba người nói giống nhau', 1, 1, 5], ['Tính giờ học', 'Kỳ thi nào thì bạn kịp?', 2, 2, 3], ['Mục tiêu đầu tiên', 'Viết, kiểm tra, rồi lưu thành ảnh', 3, 3, 5]];
  G.keep[6] = { k: ['Bạn có 3 điều cần giữ, và biết điều nào mình chịu thiếu trong vài năm.', 'Điều quan trọng phải kèm một chỗ để nhìn và một câu để hỏi, không chỉ dựa vào lời giới thiệu.', 'Thứ tự này có thể đổi. Mỗi năm bạn nên xem lại một lần.'], do: 'Hỏi một người đang đi làm: “Điều gì anh chị từng nghĩ là quan trọng, nhưng bây giờ thì không?”', eng: 'Nhiều hãng bỏ động cơ quay vì thành trong bị mòn. Mazda chọn đúng lỗi đó để giải quyết trước, và năm 1967 đã bán được xe.' };
  G.keep[7] = { k: ['Việc sau 10 năm thường khác việc lúc đầu. Điều bạn học ở việc đầu tiên vẫn dùng được.', 'Lên quản lý và giỏi chuyên môn là hai hướng khác nhau, hướng nào cũng được.', 'Muốn có trang bìa đó, bạn phải bỏ qua một số điều và cần người giúp.'], do: 'Cho một người thân xem trang bìa, rồi hỏi: “Phần nào giống mình nhất?”', eng: 'Ông Nakamura vào làm năm 1979, đến năm 1993 mới có LED xanh dương đủ sáng để bán. Đó là 14 năm.' };
  G.keep[8] = { k: ['Mốc nào cũng có điều kiện. Trước khi đặt, bạn hỏi mình cần có gì trước.', 'Có mốc trễ một năm sẽ kéo theo nhiều mốc khác. Bạn bắt đầu mốc đó sớm nhất.', 'Đây là bản đầu. Bạn sẽ sửa lại ở ga 18.'], do: 'Hỏi thầy cô hoặc một người đang ở Nhật: “Trong kế hoạch này, chỗ nào khó làm được nhất?”', eng: 'Động đất năm 1995 làm hai tháp cầu Akashi xa nhau thêm khoảng 1 m. Kỹ sư tính lại phần còn thiếu, và cầu vẫn mở năm 1998.' };
  G.keep[9] = { k: ['Mục tiêu rõ là khi người khác cũng kết luận được đạt hay chưa.', 'Con số phải đi với hạn và cách kiểm tra. Thiếu một phần là mỗi người hiểu một kiểu.', 'Đặt hạn xong thì tính giờ. Không đủ giờ thì đổi hạn, hoặc tăng giờ học.'], do: 'Gửi mục tiêu cho người kiểm tra giúp, và hẹn ngày xem lại lần đầu.', eng: 'Kongo Gumi xây đền chùa hơn 1.400 năm, vậy mà năm 2005 vẫn gần phá sản. Giỏi nghề chưa đủ, bạn cần con số để biết mình đang ở đâu.' };
})();
