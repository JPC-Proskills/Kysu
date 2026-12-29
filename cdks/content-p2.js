/* =========================================================
   CDKS · NỘI DUNG PHẦN 2 (content-p2.js): ga 6 đến 9. Nạp sau content.js.
   Cùng quy tắc viết như content.js: nói thẳng, câu ngắn, không ẩn dụ, lựa chọn phải gần nhau.
   CDKS_P2.values = 8 điều để so ở ga 6 · stones = các mốc và điều kiện ở ga 8 · field = tên mốc theo ngành.
   Điều kiện của mốc r: [mốc trước, cách ít nhất mấy năm, lời nhắc, 1 = bắt buộc phải có mốc trước] · ['min' hoặc 'max', năm, lời nhắc] = chỉ nhắc, không bắt sửa · z = làm được trước khi bay · i = điều nên biết, hiện khi đặt.
   ========================================================= */
var CDKS_P2 = {
  values: {
    tien: { t: 'Thu nhập', pic: 'coins', bg: 'day', sc: [['wallet', 40, 40, 1.4], ['yen', 150, 30, 1.6], ['coins', 236, 66, .9]], loss: 'suốt 5 năm lương vẫn là 22 man, không tăng',
      sign: [['Lương cơ bản, và số giờ làm thêm đã tính sẵn trong lương', 'Biết hai con số này thì bạn biết mỗi tháng mình chắc chắn nhận được bao nhiêu.'], ['Tháng lương cao nhất mà nhân viên công ty từng nhận', 'Tháng lương cao nhất có thể là tháng phải làm thêm nhiều nhất. Bạn cần biết mức lương của một tháng bình thường.'], ['Dòng chữ “thưởng theo kết quả kinh doanh”', 'Tiền thưởng này có thể có, có thể không. Bạn đừng tính vào khoản chắc chắn nhận được.']], ok: 0,
      ask: { ja: '基本給は いくらですか。', yomi: 'きほんきゅうは いくらですか。', vi: 'Lương cơ bản là bao nhiêu ạ?' } },
    nghe: { t: 'Tay nghề', pic: 'cad', bg: 'day', sc: [['blueprint', 30, 24, 1.6], ['cad', 150, 40, 1.3], ['caliper', 246, 50, 1]], loss: 'suốt 5 năm chỉ làm đúng một việc, không học thêm được gì',
      sign: [['Dòng chữ “môi trường tốt để phát triển bản thân” trong tin tuyển dụng', 'Câu này công ty nào cũng viết được. Đọc xong bạn vẫn chưa biết ai sẽ dạy mình và dạy những gì.'], ['Có người được phân công chỉ việc, và có kế hoạch cho năm đầu', 'Có tên người dạy và có kế hoạch rõ ràng thì bạn mới chắc là mình được dạy.'], ['Ảnh chụp máy móc rất mới', 'Có máy mới nhưng chưa chắc bạn được dùng. Bạn nên hỏi năm đầu mình sẽ làm với máy nào.']], ok: 1,
      ask: { ja: '仕事は だれが 教えて くれますか。', yomi: 'しごとは だれが おしえて くれますか。', vi: 'Ai sẽ dạy việc cho em ạ?' } },
    khoe: { t: 'Sức khỏe và giờ nghỉ', pic: 'pulse', bg: 'dusk', sc: [['house', 30, 26, 1.5], ['pulse', 150, 40, 1.2], ['calendar', 236, 48, 1.1]], loss: 'tháng nào cũng phải làm thêm 45 giờ',
      sign: [['Công ty nói “ít khi phải làm thêm”', 'Ít là bao nhiêu? Phải có con số thì bạn mới so sánh được.'], ['Số ngày nghỉ cả năm ghi trong tin tuyển dụng', 'Thông tin này có ích, nhưng bạn vẫn chưa biết ngày thường mấy giờ mình được về.'], ['Số giờ làm thêm trung bình, và số giờ làm thêm của tháng bận nhất', 'Có cả hai con số, bạn biết được ngày thường thế nào và lúc bận nhất thế nào.']], ok: 2,
      ask: { ja: '残業は 月に 何時間ぐらいですか。', yomi: 'ざんぎょうは つきに なんじかんぐらいですか。', vi: 'Mỗi tháng làm thêm khoảng bao nhiêu giờ ạ?' } },
    nguoi: { t: 'Đồng nghiệp tốt', pic: 'team', bg: 'food', sc: [['team', 30, 22, 1.7], ['talk', 150, 26, 1.3], ['bento', 240, 60, 1]], loss: 'cả ngày gần như không ai nói chuyện với bạn',
      sign: [['Trong 3 năm gần đây, có bao nhiêu người mới vào đã nghỉ việc', 'Nếu nhiều người mới vào đã nghỉ thì thường phải có lý do. Bạn hãy hỏi tiếp xem vì sao.'], ['Ảnh cả công ty đi chơi trên trang web', 'Tấm ảnh chỉ cho thấy một ngày vui. Bạn vẫn chưa biết ngày thường mọi người có giúp nhau không.'], ['Công ty có nhiều người Việt', 'Có người Việt thì dễ nói chuyện hơn, nhưng chưa chắc đã hợp nhau. Có khi bạn còn ít dùng tiếng Nhật hơn.']], ok: 0,
      ask: { ja: 'いっしょに 働く 人は 何人ですか。', yomi: 'いっしょに はたらく ひとは なんにんですか。', vi: 'Em sẽ làm chung với bao nhiêu người ạ?' } },
    nha: { t: 'Gần gũi gia đình', pic: 'family', bg: 'dusk', sc: [['house', 24, 20, 1.6], ['family', 146, 30, 1.2], ['phone', 240, 46, 1]], loss: 'suốt 3 năm không được về thăm nhà',
      sign: [['Giám đốc nói rằng công ty rất quý trọng gia đình', 'Nghe vậy thì tốt, nhưng bạn vẫn cần biết mình được nghỉ mấy ngày.'], ['Lịch nghỉ cả năm, và đợt nghỉ dài nhất được mấy ngày', 'Đợt nghỉ có đủ dài thì bạn mới về Việt Nam được.'], ['Công ty trả vé máy bay lúc sang Nhật', 'Đó chỉ là vé lượt đi. Bạn cần biết về những lần về thăm nhà sau này.']], ok: 1,
      ask: { ja: '長い 休みは いつ ありますか。', yomi: 'ながい やすみは いつ ありますか。', vi: 'Đợt nghỉ dài là vào lúc nào ạ?' } },
    dai: { t: 'Ổn định lâu dài', pic: 'shield', bg: 'day', sc: [['office', 20, 10, 1.8], ['docok', 160, 36, 1.3], ['shield', 246, 52, 1]], loss: 'hợp đồng ký lại từng năm, năm sau chưa chắc còn việc',
      sign: [['Công ty đã thành lập hơn 50 năm', 'Công ty lâu năm vẫn có thể chỉ ký với bạn từng năm một.'], ['Trụ sở lớn, có nhiều chi nhánh', 'Công ty lớn hay nhỏ thì cũng chưa cho bạn biết hợp đồng của mình kéo dài bao lâu.'], ['Hợp đồng có thời hạn hay không, và có ai đã làm trên 5 năm chưa', 'Hợp đồng cho biết công ty cam kết gì. Còn những người đã làm lâu năm cho biết thực tế ra sao.']], ok: 2,
      ask: { ja: '契約に 期間は ありますか。', yomi: 'けいやくに きかんは ありますか。', vi: 'Hợp đồng có thời hạn không ạ?' } },
    dan: { t: 'Được giao phụ trách', pic: 'docpen', bg: 'day', sc: [['board', 24, 18, 1.7], ['team', 156, 44, 1.2], ['docpen', 246, 50, 1]], loss: '5 năm tới chỉ làm theo việc được giao, không được quyết định gì',
      sign: [['Người vào trước bạn 3 năm đang phụ trách việc gì', 'Nhìn vào công việc của người đi trước, bạn dễ hình dung nhất mình sẽ làm gì sau 3 năm.'], ['Công ty nhỏ nên ai cũng phải làm nhiều việc', 'Làm nhiều việc không có nghĩa là được quyết định. Bạn hãy hỏi xem ai là người quyết định.'], ['Tin tuyển dụng ghi “có cơ hội thăng tiến”', 'Đọc câu này, bạn vẫn chưa biết phải mất bao lâu và cần điều kiện gì.']], ok: 0,
      ask: { ja: '三年目の 人は どんな 仕事を して いますか。', yomi: 'さんねんめの ひとは どんな しごとを して いますか。', vi: 'Người đã làm đến năm thứ ba thì đang làm việc gì ạ?' } },
    moi: { t: 'Công nghệ mới', pic: 'robot', bg: 'shop', sc: [['robot', 24, 22, 1.7], ['chip', 160, 44, 1.2], ['flask', 246, 56, .9]], loss: 'phải làm với những chiếc máy đã 30 năm tuổi',
      sign: [['Trang web nói rất nhiều về AI và robot', 'Trang web giới thiệu chung cả công ty. Phòng của bạn có thể chưa dùng đến những thứ đó.'], ['Năm nay công ty có dự án gì, và bạn sẽ làm phần nào', 'Phải hỏi đến đúng phần việc của mình thì bạn mới biết mình có được làm với công nghệ mới không.'], ['Công ty có phòng trưng bày sản phẩm mới', 'Phòng trưng bày là để cho khách xem. Bạn cần biết ai đang làm ra những sản phẩm đó.']], ok: 1,
      ask: { ja: '今年は どんな プロジェクトが ありますか。', yomi: 'ことしは どんな プロジェクトが ありますか。', vi: 'Năm nay công ty có những dự án gì ạ?' } }
  },
  /* lý do ở ga 1 gần với điều nào ở ga 6 */
  why: { nganh: ['nghe'], kythuat: ['moi', 'nghe'], tien: ['tien'], dai: ['dai'], ve: ['tien', 'nghe', 'dan'], nha: ['nha', 'tien'], doi: ['nguoi', 'khoe'] },
  stones: {
    ht: { c: 'ng', pic: 'wrench', t: 'Học việc ở công trường hoặc ở xưởng', byf: { it: 'Học việc trong nhóm làm phần mềm', rd: 'Học việc ở phòng thí nghiệm hoặc ở xưởng', mt: 'Học việc ở trạm xử lý hoặc ở nhà máy' }, r: [['max', 2, 'Nếu học việc kéo dài sang tận năm thứ 3 thì khi gia hạn visa, công ty phải giải thích rõ lý do. Bạn hãy hỏi công ty về kế hoạch đào tạo.']] },
    a: { c: 'ng', r: [['ht', 0, 'Bạn cần học việc trước, hoặc học việc trong cùng năm đó.']] },
    b: { c: 'ng', r: [['a', 1, 'Bạn cần làm được việc ở bước trước ít nhất 1 năm đã.'], ['min', 4, 'Theo Tikme, thường từ năm thứ 4 mới làm việc này. Nếu muốn sớm hơn, bạn cần nói được mình sẽ học nhanh bằng cách nào.']] },
    kem: { c: 'ng', pic: 'team', t: 'Hướng dẫn một người mới vào', r: [['ht', 1, 'Bạn cần làm chắc việc đó ít nhất 1 năm rồi mới hướng dẫn người khác được.']] },
    khach: { c: 'ng', pic: 'talk', t: 'Tự mình làm việc với khách hàng', r: [['n2', 0, 'Muốn làm việc với khách hàng, thường phải có tiếng Nhật khoảng N2. Bạn hãy xếp mốc N2 trước, hoặc trong cùng năm đó.', 1]] },
    n3: { c: 'jp', pic: 'jp', t: 'Đậu N3', z: 1 },
    n2: { c: 'jp', pic: 'jp', t: 'Đậu N2', z: 1, r: [['n3', 1, 'Từ N3 lên N2, bạn cần học thêm ít nhất khoảng 650 giờ. Vì vừa đi làm vừa học, bạn nên để hai kỳ thi cách nhau 1 năm.', 1]] },
    cc1: { c: 'jp', pic: 'docok', z: 0 },
    cc2: { c: 'jp', pic: 'docok', r: [['cc1', 3, 'Muốn thi kỳ 2, bạn cần có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.', 1]] },
    vs: { c: 'gt', pic: 'doc', t: 'Gia hạn visa', i: 'Visa Kỹ sư có loại 3 tháng, 1 năm, 3 năm và 5 năm. Phải đến khi nhận visa lần đầu, bạn mới biết mình được mấy năm và năm nào phải gia hạn.' },
    qd: { c: 'gt', pic: 'exit', t: 'Quyết định ở lại tiếp hay về nước', r: [['min', 3, 'Trong hai năm đầu, bạn chưa biết đủ nhiều để quyết định việc này. Bạn có thể xếp mốc này muộn hơn.']] },
    quy: { c: 'ts', pic: 'wallet', t: 'Để dành đủ tiền sống 3 tháng, phòng khi cần', z: 1 },
    gui: { c: 'ts', pic: 'coins', t: 'Tháng nào cũng gửi tiền về nhà', i: 'Từ tháng 6 của năm thứ hai, lương của bạn bắt đầu bị trừ thêm thuế cư trú. Với mức lương 21 man thì khoảng 6.500 yên mỗi tháng. Bạn hãy trừ khoản này ra trước rồi mới tính tiền gửi về nhà.' },
    tham: { c: 'ts', pic: 'plane', t: 'Về thăm nhà' },
    gd: { c: 'ts', pic: 'family', t: 'Đón vợ, chồng hoặc con sang Nhật', r: [['quy', 0, 'Trước khi đón người nhà sang, bạn nên để dành đủ tiền sống ít nhất 3 tháng.', 1]], i: 'Người sang theo visa Gia đình muốn đi làm thêm thì phải xin phép, và mỗi tuần chỉ được làm tối đa 28 giờ.' }
  },
  /* hiện khi đặt mốc chứng chỉ */
  cert: {
    xd: 'Quản lý thi công (施工管理) là chứng chỉ quốc gia. Kỳ 1 thì chỉ cần đủ 17 tuổi là thi được. Kỳ 2 thì cần có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.',
    cd: 'Quản lý thi công (施工管理) là chứng chỉ quốc gia. Kỳ 1 thì chỉ cần đủ 17 tuổi là thi được. Kỳ 2 thì cần có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.',
    ck: 'Đây là kỳ thi vẽ CAD của Nhật (CAD利用技術者).',
    dt: 'Đây là kỳ thi về quản lý chất lượng của Nhật (QC検定).',
    nh: 'Đây là chứng chỉ dành cho người phụ trách máy lạnh cỡ lớn (冷凍機械責任者).',
    mt: 'Đây là chứng chỉ quốc gia dành cho người quản lý ô nhiễm ở nhà máy (公害防止管理者).',
    rd: 'Đây là kỳ thi về thống kê của Nhật (統計検定).',
    it: 'Đây là chứng chỉ quốc gia về kiến thức IT cơ bản (基本情報技術者).'
  },
  /* [việc 1–3 năm đầu, việc từ năm 4, chứng chỉ, chứng chỉ bước 2 nếu có] */
  field: {
    xd: ['Tự lập tiến độ, đọc chắc bản vẽ', 'Phụ trách một công trình nhỏ', 'Quản lý thi công cấp 2 (施工管理), đậu kỳ 1', 'Quản lý thi công cấp 2 (施工管理), đậu kỳ 2'],
    cd: ['Tự đo đạc và làm hồ sơ chất lượng', 'Phụ trách một hạng mục', 'Quản lý thi công cấp 2 (施工管理), đậu kỳ 1', 'Quản lý thi công cấp 2 (施工管理), đậu kỳ 2'],
    ck: ['Tự làm bản vẽ gia công', 'Tự thiết kế bằng CAD/CAM', 'Chứng chỉ CAD (CAD利用技術者)'],
    dt: ['Tự phân tích lỗi của linh kiện', 'Thiết kế mạch cơ bản', 'Chứng chỉ quản lý chất lượng (QC検定)'],
    nh: ['Tự tính công suất và chọn máy', 'Phụ trách phần điều hòa của một công trình', 'Chứng chỉ máy lạnh (冷凍機械責任者)'],
    mt: ['Tự vận hành trạm và lấy mẫu', 'Làm kỹ sư chính của trạm', 'Chứng chỉ ô nhiễm (公害防止管理者)'],
    rd: ['Tự làm trọn một thử nghiệm', 'Có đề tài nghiên cứu riêng', 'Chứng chỉ thống kê (統計検定)'],
    it: ['Tự sửa và bảo trì hệ thống', 'Tìm hiểu yêu cầu của khách, đề xuất giải pháp', 'Chứng chỉ IT cơ bản (基本情報技術者)']
  }
};
/* đáp án của câu “nhìn vào đâu” đánh dấu ở phần tử thứ ba */
Object.keys(CDKS_P2.values).forEach(function (k) { var v = CDKS_P2.values[k]; v.sign[v.ok][2] = 1; });

/* ===================== 6 · Vừa ===================== */
CDKS_ACTS[6] = {
  t: 'Ba điều quan trọng nhất với bạn', sub: 'So sánh từng cặp, bỏ bớt, rồi thử xem bạn có giữ được đến cùng không', min: 8, lv: 'Vừa',
  steps: [
    { k: 'duel', key: 'duelA', h: 'Bạn chọn công ty nào?', p: 'Trong mỗi cặp, công ty nào cũng có điểm tốt riêng.', end: 'Bốn điều bạn đã giữ lại', need: 'Bạn chọn hết 8 cặp nhé.',
      /* hai nhóm, mỗi nhóm 4 điều và 4 cặp: 2 cặp đầu, cặp giữa hai điều thắng, rồi cặp chọn điều đứng thứ hai. Máy lấy câu trong pairs theo cặp đang so. */
      gs: [['tien', 'nghe', 'khoe', 'nguoi'], ['nha', 'dai', 'dan', 'moi']],
      pairs: [
        [{ v: 'tien', t: 'Lương 26 man, làm việc mình đã quen' }, { v: 'nghe', t: 'Lương 22 man, có người dạy cho việc khó' }],
        [{ v: 'khoe', t: 'Đúng giờ là được về, nhưng mọi người ít nói chuyện với nhau' }, { v: 'nguoi', t: 'Cả nhóm thân nhau, nhưng hay ở lại đến tối để giúp nhau' }],
        [{ v: 'nghe', t: 'Dự án khó, có tháng ngày nào cũng về muộn' }, { v: 'khoe', t: 'Việc vừa sức, cuối tuần nào cũng được nghỉ' }],
        [{ v: 'nguoi', t: 'Đồng nghiệp hay giúp nhau, nhưng lương thấp hơn 3 man' }, { v: 'tien', t: 'Lương cao hơn 3 man, nhưng việc ai nấy làm' }],
        [{ v: 'tien', t: 'Mỗi tháng thêm được 4 man nhờ làm thêm giờ' }, { v: 'khoe', t: 'Gần như ngày nào cũng về trước 19 giờ' }],
        [{ v: 'nghe', t: 'Được học với người rất giỏi, nhưng người đó khó tính' }, { v: 'nguoi', t: 'Mọi người vui vẻ, nhưng ít khi có việc khó để học' }],
        [{ v: 'nha', t: 'Mỗi năm về thăm nhà 2 lần, nhưng hợp đồng phải ký lại từng năm' }, { v: 'dai', t: 'Hợp đồng không thời hạn, nhưng mỗi năm chỉ về nhà 1 lần' }],
        [{ v: 'dan', t: 'Dẫn dắt nhóm 4 người, làm việc đã quen' }, { v: 'moi', t: 'Được thử công nghệ mới, nhưng làm một mình' }],
        [{ v: 'dai', t: 'Công ty đã 60 năm, nhưng lên vị trí mới rất chậm' }, { v: 'dan', t: 'Công ty mới 5 năm, nhưng sớm được phụ trách' }],
        [{ v: 'moi', t: 'Trung tâm công nghệ mới ở Nhật, mỗi năm về nhà 1 lần' }, { v: 'nha', t: 'Chi nhánh ở Việt Nam, nhưng dùng máy đời cũ' }],
        [{ v: 'nha', t: 'Chủ nhật được nghỉ, gọi về nhà đều đặn, nhưng chưa được phụ trách' }, { v: 'dan', t: 'Được phụ trách một nhóm, nhưng cuối tuần hay có việc gấp' }],
        [{ v: 'dai', t: 'Làm sản phẩm đã bán ổn định suốt 20 năm' }, { v: 'moi', t: 'Làm sản phẩm mới, chưa biết có bán được không' }]
      ] },
    { k: 'cut4', key: 'top', from: 'duelA', h: 'Còn 4 điều, bạn chỉ được giữ 3', p: 'Bạn bấm vào từng điều để xem nếu bỏ nó thì mình mất gì.', h2: 'Ba điều của bạn', p2: 'Bạn xếp điều quan trọng nhất lên trên cùng. Bấm mũi tên để đổi chỗ.', need: 'Bạn bỏ 1 điều và viết lý do nhé.',
      reads: [{ t: 'Một kỹ sư người Malaysia đổi việc, và những điều phải bỏ lại', i: 'doiviec', ia: 'Một người vẫy chào bạn bè ở ký túc xá trước khi lái xe đến nhà máy bán dẫn ở vùng quê', m: 2, p: [
        'Một bạn người Malaysia học ngành Hóa phân tích ở Đại học Khoa học Malaysia. Bạn ấy sang Nhật phỏng vấn trong 6 ngày và nghĩ là mình trượt rồi. Nhưng cuối cùng, bạn ấy thấy tên mình nằm ở cuối danh sách đậu.',
        'Ở công ty đầu tiên, bạn ấy làm nghiên cứu, phát triển. Bạn ấy có người hướng dẫn riêng, có những ngày quy định không ai phải làm thêm, và có bạn cùng nước ở chung ký túc xá. Bạn ấy làm ở đó khoảng 3,5 năm.',
        'Sau đó, bạn ấy chuyển sang một công ty lớn trong ngành bán dẫn, đúng ngành mà mình từng đi thực tập. Nhưng bạn ấy phải học việc lại từ đầu và phải xa bạn bè. Nhà máy lại nằm ở vùng quê, đi đâu cũng phải lái xe.',
        'Bạn ấy được làm đúng ngành mình muốn, nhưng mất đi những điều đã quen. Điều đáng học là lúc quyết định đổi việc, bạn ấy biết rõ mình sẽ được gì và mất gì.'],
        q: 'Nếu là bạn, bạn có đổi việc không? Trong 3 điều quan trọng nhất của bạn, điều nào khiến bạn quyết định như vậy?', s: ['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/'] }] },
    { k: 'price', key: 'price', h: 'Trả thêm bao nhiêu thì bạn đồng ý bỏ?', p: 'Một công ty trả lương cao hơn, nhưng bạn sẽ mất điều này. Bạn bấm dấu cộng đến mức mà mình thấy đồng ý được, giữ nút thì số tăng nhanh hơn.', need: 'Bạn chọn mức cho cả 3 điều nhé.' },
    { k: 'sign3', key: 'sign6', h: 'Làm sao biết công ty có điều này?', p: 'Cả ba thông tin đều có ích. Bạn chọn thông tin đáng tin nhất nhé.', need: 'Bạn trả lời cho cả 3 điều nhé.', after: 'Ba câu hỏi tiếng Nhật này đã được lưu vào Sổ tay. Bạn sẽ dùng khi tập phỏng vấn ở ga 13.',
      word: { ja: '優先順位', yomi: 'ゆうせんじゅんい', vi: 'thứ tự ưu tiên', note: 'Ở công ty, cấp trên hay hỏi: “Em định làm việc nào trước?” (優先順位は何ですか。)' } }
  ],
  saved: [['top', 'Ba điều quan trọng nhất'], ['price', 'Mức lương khiến bạn đồng ý đổi'], ['sign6', 'Câu bạn sẽ hỏi công ty']],
  src: [['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/']]
};

/* ===================== 7 · Vừa ===================== */
CDKS_ACTS[7] = {
  t: 'Bạn của 10 năm sau', sub: 'Xem 4 kỹ sư giờ đang làm gì, rồi tự làm một trang bìa tạp chí về mình', min: 7, lv: 'Vừa',
  steps: [
    { k: 'match', key: 'match', h: 'Nhiều năm sau, họ đang làm gì?', p: 'Đây là bốn kỹ sư có thật. Bạn bấm vào một người, rồi bấm vào công việc mà bạn nghĩ người đó đang làm sau nhiều năm.', need: 'Bạn ghép đủ 4 người rồi trả lời câu hỏi nhé.', ord: [2, 0, 3, 1],
      who: [
        { n: 'Yu Zhuo (喩卓)', pic: 'gear', s: 'Tốt nghiệp ngành kỹ thuật ở Nhật, quản lý sản xuất ở nhà máy dây điện ô tô', e: 'Tổng giám đốc nhà máy linh kiện ô tô ở Hồ Bắc', ep: 'office', r: 'Người Trung Quốc, công ty mẹ là Hoyo Seiko', no: 'Yu Zhuo về nước, làm cho nhà máy của một công ty Nhật. Công ty này đang tìm người bản địa để thay người Nhật quản lý.',
          p: [['Đầu tiên', 'Học đại học ngành kỹ thuật ở Nhật, rồi quản lý sản xuất cho một công ty Nhật ở Thượng Hải.'], ['Tiếp theo', 'Chuyển sang công ty con của Hoyo Seiko. Lần lượt phụ trách tài chính, hành chính, rồi bộ phận quản lý.'], ['2018', 'Khoảng 2 năm sau thì lên Tổng giám đốc.'], ['Sau đó', 'Mở thêm một công ty ở Vũ Hán. Khách hàng Nhật giảm từ hơn 80% xuống còn 50%, nên công ty bớt phụ thuộc vào khách Nhật.']] },
        { n: 'Anh Nguyễn Ngọc Dũng', pic: 'pc', s: '2009, thiết kế màn hình LCD ở Panasonic', e: 'Thiết kế máy trao đổi nhiệt cho nhà máy lọc dầu', ep: 'aircon', r: 'Cựu học viên Esuhai, lớp KS1', no: 'Anh Dũng lúc nào cũng làm thiết kế, nhưng sản phẩm thì đã đổi hẳn.',
          p: [['2009', 'Vào bộ phận nghiên cứu, phát triển của Panasonic: làm màn hình 2 năm, làm máy giặt 1 năm.'], ['Tiếp theo', 'Chuyển sang thiết kế máy trao đổi nhiệt, sống ở Higashi Osaka.'], ['12/2013', 'Đậu N1.'], ['Sau đó', 'Tham gia các dự án lọc dầu ở nước ngoài và ở Việt Nam.']] },
        { n: 'Darelihan (ダレリハン)', pic: 'bridge', s: 'Học cao học ở Nhật, từng làm ở 2 công ty xây dựng', e: 'Chủ nhiệm thiết kế kết cấu thép, đang vẽ khung cho một nhà máy ở Mỹ', ep: 'cad', r: 'Người Trung Quốc, công ty PAL Kozo ở Nagasaki', no: 'Darelihan lúc nào cũng làm trong ngành xây dựng. Bạn hãy tìm công việc gần với ngành này.',
          p: [['Đầu tiên', 'Học xong cao học ở Nhật, làm ở 2 công ty xây dựng.'], ['2019', 'Vào công ty PAL Kozo, thiết kế kết cấu thép bằng mô hình 3D.'], ['Bây giờ', 'Làm chủ nhiệm (主任), đang vẽ khung cho một nhà máy lớn ở Mỹ.'], ['Sắp tới', 'Đang ôn thi bằng kiến trúc sư cấp 2, rồi đến cấp 1, và muốn lên trưởng phòng.']] },
        { n: 'Anh Bùi Trung Kiên', pic: 'cap', s: 'Học cơ khí ở Đại học Osaka, vào làm ở hãng dược Nipro Pharma', e: 'Trưởng phòng kỹ thuật thiết bị ở nhà máy Hải Phòng', ep: 'factory', r: 'Đi theo đường du học, không phải học viên Esuhai', no: 'Anh Kiên làm ở một hãng dược, và hãng này có nhà máy ở Việt Nam.',
          p: [['2012', 'Vào khoa Kỹ thuật, Đại học Osaka.'], ['2016', 'Vào Nipro Pharma, làm việc ở trụ sở tại Nhật.'], ['2020', 'Được công ty cử sang nhà máy ở Hải Phòng.'], ['2025', 'Trưởng phòng Kỹ thuật thiết bị (設備技術課長).']] }
      ], quiz: { key: 'q72', q: 'Câu nào đúng với cả 4 người?',
      opts: [
        { t: 'Ngay từ công ty đầu tiên, họ đã chọn đúng công việc cho mình.', w: 'Ba trong bốn người đã từng đổi chỗ làm: Yu Zhuo, anh Dũng và Darelihan.' },
        { t: 'Sau nhiều năm, công việc của họ đã khác so với lúc đầu.', ok: 1, w: 'Có người đổi sản phẩm, có người đổi vị trí, có người đổi cả nước làm việc. Nhưng những gì học được ở công việc đầu tiên thì họ vẫn dùng được.' },
        { t: 'Cả 4 người đều lên làm quản lý.', w: 'Yu Zhuo và anh Kiên làm quản lý, còn anh Dũng và Darelihan thì làm thiết kế. Giỏi chuyên môn cũng là một hướng đi tốt.' },
        { t: 'Họ vẫn giữ nguyên mục tiêu ban đầu.', w: 'Các bài viết về họ không nói như vậy. Chẳng hạn, anh Dũng bắt đầu với màn hình LCD, sau này lại thiết kế thiết bị cho nhà máy lọc dầu.' }
      ], after: 'Bạn sắp làm một trang bìa về mình. Đó không phải là lời hứa. Nó giúp bạn biết bây giờ nên bắt đầu từ đâu, còn sau này bạn đổi ý vẫn được.' } },
    { k: 'cover', key: 'cover', h: 'Trang bìa tạp chí về bạn, 10 năm sau', p: '10 năm nữa, một tạp chí kỹ thuật viết bài về bạn. Bạn chọn từng phần, trang bìa sẽ thay đổi theo.', need: 'Bạn chọn nơi làm việc, vị trí, tiêu đề lớn và con số nhé.',
      places: [
        { v: 'site', t: 'Công trường', bg: 'day', sc: [['crane', 10, 2, 2.1], ['digger', 160, 52, 1.4], ['blueprint', 246, 16, .8]] },
        { v: 'shop', t: 'Xưởng', bg: 'shop', sc: [['robot', 20, 14, 1.8], ['jig', 150, 50, 1.2], ['gear', 236, 14, .8]] },
        { v: 'desk', t: 'Phòng thiết kế', bg: 'day', sc: [['office', 10, 8, 1.8], ['cad', 140, 40, 1.4], ['blueprint', 246, 14, .8]] },
        { v: 'lab', t: 'Phòng thí nghiệm', bg: 'day', sc: [['flask', 16, 22, 1.6], ['micro', 130, 26, 1.6], ['chip', 246, 14, .8]] },
        { v: 'vn', t: 'Nhà máy ở Việt Nam', bg: 'dusk', sc: [['factory', 10, 4, 1.9], ['team', 150, 44, 1.4], ['plane', 246, 10, .8]] },
        { v: 'cls', t: 'Lớp đào tạo kỹ sư', bg: 'food', sc: [['board', 16, 6, 1.8], ['team', 150, 40, 1.5], ['bulb', 250, 12, .8]] }
      ],
      roles: [{ v: 'cg', t: 'Chuyên gia kỹ thuật', pic: 'cad' }, { v: 'tp', t: 'Trưởng phòng kỹ thuật', pic: 'team' }, { v: 'gd', t: 'Giám đốc công ty của mình', pic: 'office' }, { v: 'cn', t: 'Kỹ sư làm cầu nối giữa công ty Nhật và Việt', pic: 'link' }, { v: 'nc', t: 'Người làm ra sản phẩm mới', pic: 'bulb' }, { v: 'gv', t: 'Người đào tạo kỹ sư trẻ', pic: 'board' }],
      heads: ['Từ người học việc trở thành người dạy việc', 'Bản vẽ đầu tiên bị trả lại 7 lần', 'Người nhận những việc khó mà ai cũng ngại', 'Mang cách làm việc của Nhật về quê mình', 'Mười năm chỉ làm một loại máy'],
      units: ['công trình', 'sản phẩm', 'bản vẽ', 'người trong nhóm', 'kỹ sư trẻ đã hướng dẫn', 'năm với một nghề'],
      colors: [['#2149A6', '#FFC93C', 'Xanh và vàng'], ['#18203F', '#F6963F', 'Đen và cam'], ['#0F6237', '#FFE08A', 'Xanh lá và vàng nhạt'], ['#8E2F20', '#FFE3C2', 'Đỏ gạch và kem'], ['#4B2F96', '#9CE0C0', 'Tím và xanh ngọc']],
      voice: { ja: 'マネージャーは、自分でやった方が早いと言って、自分で仕事をしてしまったらマネージャーではない。', vi: 'Người quản lý mà nói ‘để tôi tự làm cho nhanh’ rồi làm luôn việc của nhân viên, thì không còn là quản lý nữa.', who: 'Anh Bùi Trung Kiên (ブイ・チュン・キェン), Trưởng phòng Kỹ thuật thiết bị, Nipro Pharma Việt Nam', d: 'JETRO, 8/7/2025', u: 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html' } },
    { k: 'two', key: 'ask7', h: 'Phóng viên hỏi bạn một câu', p: 'Bạn trả lời như thể mình đang sống ở 10 năm sau.', need: 'Bạn trả lời câu này nhé.',
      f: [{ k: 'a', pic: 'scale', l: 'Để có được ngày hôm nay, bạn đã phải bỏ qua những gì, và ai đã giúp bạn?', ph: 'Ví dụ: Ba năm đầu tôi ít đi chơi, vì tối nào cũng phải học. Người chỉ việc cho tôi năm đầu bắt tôi vẽ đi vẽ lại cho đến khi đúng thì thôi.' }],
      reads: [{ t: 'Mục tiêu 5 đến 10 năm của anh Hà Ngọc Bách', i: 'danang', ia: 'Một nhóm kỹ sư ở Đà Nẵng, ngoài cửa sổ là cầu Rồng', m: 2, p: [
        'Ở ga 1, bạn đã đọc chuyện anh Hà Ngọc Bách phỏng vấn 20 lần mới đậu. Đây là phần tiếp theo của câu chuyện đó.',
        'Anh làm việc ở Nhật 2,5 năm. Anh gợi ý với Giám đốc mở một chi nhánh ở Đà Nẵng, rồi về nước giữ một vị trí chủ chốt ở chi nhánh này. Lúc mới mở, công việc gặp khá nhiều khó khăn.',
        'Anh đặt ra mục tiêu cho 5 đến 10 năm tới: xây dựng một nhóm kỹ sư giỏi để công ty mở rộng, và tạo điều kiện cho nhân viên của mình sang Nhật học.',
        'Trong mục tiêu của anh không chỉ có vị trí của riêng anh, mà còn có những người anh muốn giúp.'],
        q: 'Mục tiêu 10 năm của bạn có giúp được ai khác nữa không?', s: ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html'] }] }
  ],
  saved: [['cover', 'Trang bìa 10 năm sau'], ['ask7', 'Câu trả lời phóng viên']],
  src: [['JETRO: anh Bùi Trung Kiên ở Nipro Pharma', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html'], ['JFC: tập chuyện công ty ra nước ngoài, 10/2025', 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf'], ['JETRO Kyushu: công ty PAL Kozo, 2024', 'https://www.jetro.go.jp/ext_images/hrportal/region/kyusyu/pdf/03.pdf'], ['Esuhai: chuyện anh Nguyễn Ngọc Dũng, anh Hà Ngọc Bách']]
};

/* ===================== 8 · Khó ===================== */
CDKS_ACTS[8] = {
  t: 'Kế hoạch 5 năm, bản đầu tiên', sub: 'Sửa một kế hoạch có lỗi, xếp kế hoạch của bạn, rồi thử xem nếu một mốc bị trễ thì sao', min: 11, lv: 'Khó',
  steps: [
    { k: 'clash', key: 'clash', h: 'Kế hoạch này sai ở đâu?', p: 'Có bốn mốc đang bị xếp sai năm. Bạn tìm ra và chuyển chúng sang năm phù hợp hơn.', need: 'Bạn sửa hết 4 lỗi nhé.', who: 'Minh là kỹ sư xây dựng. Lúc bay sang Nhật, Minh đã có N3, lương 23 man.', note: 'Chứng chỉ quản lý thi công (施工管理) phải thi 2 kỳ.',
      lanes: [[1, 'Năm 1'], [2, 'Năm 2'], [3, 'Năm 3'], [4, 'Năm 4'], [5, 'Năm 5'], [6, 'Sau năm 5']],
      items: [
        { id: 'ht', pic: 'wrench', at: 1, t: 'Làm ở công trường, có kế hoạch đào tạo', why: 'Công ty có kế hoạch đào tạo, và nhân viên Nhật mới vào cũng làm như vậy, nên visa cho phép.' },
        { id: 'k1', pic: 'docok', at: 2, t: 'Đậu kỳ 1 chứng chỉ quản lý thi công cấp 2 (施工管理)', why: 'Kỳ 1 chỉ cần đủ 17 tuổi là thi được, chưa cần kinh nghiệm. Thi sớm như vậy là tốt.' },
        { id: 'kh', pic: 'talk', at: 2, t: 'Tự mình họp với khách hàng', fix: [3, 4, 5, 6], why: 'Đúng rồi. Phải đợi đến năm 3 có N2 thì Minh mới tự họp với khách hàng được.', hint: 'Bạn xem đến năm nào thì tiếng Nhật của Minh đủ để họp.' },
        { id: 'gui', pic: 'coins', at: 2, t: 'Gửi về nhà thêm 2 man mỗi tháng', fix: [3, 4, 5, 6], why: 'Đúng rồi. Từ tháng 6 của năm 2, lương của Minh bị trừ thêm thuế cư trú, nên tiền nhận được ít đi. Đến năm 3, Minh mới được tăng lương.', hint: 'Bạn xem đến năm nào thì tiền Minh nhận được tăng lên.' },
        { id: 'n2', pic: 'jp', at: 3, t: 'Đậu N2', why: 'Lúc bay, Minh đã có N3. Học hai năm để lên N2 là hợp lý.' },
        { id: 'do', pic: 'board', at: 3, t: 'Phụ trách đo đạc, được tăng lương', why: 'Sau 2 năm ở công trường thì việc này vừa sức với Minh.' },
        { id: 'k2', pic: 'docok', at: 3, t: 'Đậu kỳ 2 chứng chỉ quản lý thi công cấp 2', fix: [5, 6], why: 'Đúng rồi. Muốn thi kỳ 2 phải có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1. Minh đậu kỳ 1 ở năm 2, nên sớm nhất cũng phải đến năm 5.', hint: 'Muốn thi kỳ 2 phải có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.' },
        { id: 'kem', pic: 'team', at: 4, t: 'Hướng dẫn một kỹ sư mới sang', why: 'Minh đã làm chắc công việc này được 3 năm.' },
        { id: 'vt', pic: 'house', at: 5, t: 'Xin vĩnh trú', fix: [6], why: 'Đúng rồi. Thông thường phải ở Nhật đủ 10 năm mới xin được. Ngoài ra còn phải xét tiếng Nhật và thu nhập.', hint: 'Thông thường, phải ở Nhật bao nhiêu năm thì mới xin được vĩnh trú?' }
      ], after: 'Cả bốn lỗi đều vì còn thiếu một việc phải làm trước, hoặc chưa đủ thời gian. Khi xếp kế hoạch, bạn hãy tự hỏi: “Muốn làm được việc này, mình cần có gì trước?”' },
    { k: 'plan5', key: 'plan', tik: ['Visa Kỹ sư', 'https://tikme.com/visa/ky-su', 'Bạn xem thêm công việc từng năm của ngành mình để đặt mốc cho sát thực tế.'], min: 7, h: 'Kế hoạch 5 năm của bạn', p: 'Bạn bấm vào một mốc rồi bấm vào năm, hoặc giữ các chấm bên phải để kéo. Kế hoạch cần ít nhất 7 mốc, năm nào cũng có.', need: 'Bạn xem 3 dòng kiểm tra ở dưới bảng kế hoạch nhé.', tabs: [['ng', 'Nghề'], ['jp', 'Bằng cấp'], ['gt', 'Giấy tờ'], ['ts', 'Cuộc sống'], ['own', 'Tự viết']],
      voice: { ja: '外国人は早くキャリアアップしたいという思いが強い', vi: 'Các bạn nước ngoài rất muốn sớm được lên vị trí cao hơn.', who: 'Ông Nishimura Yoshiharu (西村嘉治), Giám đốc công ty xây dựng Nishimuragumi, tỉnh Fukui. Ở đây, đến năm thứ 5 kỹ sư mới được làm phụ tá chỉ huy công trường, và công ty đang xem lại lộ trình này', d: 'JETRO, 8/10/2024', u: 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/213554e6c84444c7.html' } },
    { k: 'slip', key: 'slip', h: 'Mốc nào không được để trễ?', p: 'Trong kế hoạch của bạn, mốc nào mà trễ 1 năm thì sẽ kéo theo nhiều mốc khác bị trễ nhất? Bạn đoán rồi bấm vào mốc đó.', h2: 'Thử xem chuyện gì xảy ra khi từng mốc bị trễ', p2: 'Bạn bấm thêm ít nhất 2 mốc nữa để so sánh. Bạn cũng có thể đổi số năm bị trễ.', need: 'Bạn thử ít nhất 3 mốc, rồi viết việc mình cần làm nhé.', gk: 'guard8', gl: 'Trong 3 tháng tới, bạn sẽ làm gì để mốc này không bị trễ?', gp: 'Ví dụ: Học xong bài 35, và mỗi tuần làm 1 đề nghe N4.',
      reads: [{ t: 'Năm điều nên biết trước khi lập kế hoạch 5 năm', i: 'nammoc', ia: 'Một người xem bảng kế hoạch có mốc thi JLPT, thuế, visa, chứng chỉ và vĩnh trú', m: 3, p: [
        'Ở Nhật, mỗi năm có 2 kỳ thi JLPT, vào Chủ nhật đầu tiên của tháng 7 và tháng 12. Lỡ một kỳ là bạn chậm mất khoảng nửa năm.',
        'Visa Kỹ sư có loại 3 tháng, 1 năm, 3 năm và 5 năm. Từ ngày 1/10/2026, nếu gia hạn tại quầy thì lệ phí là 33.000 yên cho 1 năm, 64.000 yên cho 3 năm và 75.000 yên cho 5 năm.',
        'Thuế cư trú được tính theo thu nhập của năm trước. Vì vậy, người mới đi làm thường đến tháng 6 của năm thứ hai mới bắt đầu bị trừ. Với mức lương 21 man thì khoảng 6.500 yên mỗi tháng.',
        'Chứng chỉ quản lý thi công cấp 2 phải thi 2 kỳ. Theo quy định mới từ năm 2024, muốn thi kỳ 2 phải có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1. Vì vậy, ai đậu kỳ 1 trễ thì kỳ 2 cũng bị trễ theo.',
        'Muốn xin vĩnh trú, thông thường phải ở Nhật đủ 10 năm. Theo hướng dẫn mới, phần lớn áp dụng cho hồ sơ nộp từ ngày 1/4/2027, người ta còn xét thêm tiếng Nhật và thu nhập của gia đình. Vì vậy, đủ 10 năm cũng chưa chắc đã được.'],
        q: 'Trong 5 điều này, điều nào khiến bạn phải sửa lại kế hoạch của mình?', s: ['Bộ Đất đai, Hạ tầng Nhật Bản: thi quản lý thi công từ 2024', 'https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo13_hh_000001_00176.html'] }],
      word: { ja: '計画', yomi: 'けいかく', vi: 'kế hoạch', note: 'Ở công ty, bạn sẽ hay gặp câu: “Đang bị trễ so với kế hoạch.” (計画より 遅れて います。)' } }
  ],
  saved: [['plan', 'Kế hoạch 5 năm, bản đầu tiên'], ['slip', 'Mốc không được để trễ']],
  src: [['Bộ Đất đai, Hạ tầng Nhật Bản: thi quản lý thi công từ 2024', 'https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo13_hh_000001_00176.html'], ['Agaroot: điều kiện thi kỳ 2', 'https://www.agaroot.jp/kentikusekou/column/2nd-class-qualification-to-take-the-exam/'], ['Financial Field: thuế cư trú năm thứ hai', 'https://financial-field.com/income/entry-301258/2'], ['Tokyo: các tư cách lưu trú và thời hạn', 'https://www.hataraku.metro.tokyo.lg.jp/shiryo/12%20status_of_residence_2.pdf'], ['JETRO: công ty Nishimuragumi', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/213554e6c84444c7.html'], ['Tikme: công việc từng năm của mỗi ngành', 'https://tikme.com/visa/ky-su']]
};

/* ===================== 9 · Khó ===================== */
CDKS_ACTS[9] = {
  t: 'Viết mục tiêu cho rõ ràng', sub: 'Viết sao cho ba người đọc đều hiểu giống nhau', min: 9, lv: 'Khó',
  steps: [
    { k: 'judge', key: 'judge', h: 'Vậy là đạt hay chưa đạt?', p: 'Ba người cùng đọc một mục tiêu, cùng xem một kết quả, nhưng mỗi người lại nói một kiểu.', need: 'Bạn sửa mục tiêu cho đến khi cả ba người nói giống nhau nhé.', who: [['Bạn', 'cap'], ['Trưởng phòng', 'office'], ['Giáo viên', 'board']],
      items: [
        { v: 'Mình sẽ vẽ nhanh hơn và ít lỗi hơn.', pic: 'blueprint', rec: ['Tháng 1: vẽ 12 bản, 5 bản bị trả lại.', 'Tháng 6: vẽ 20 bản, 6 bản bị trả lại.'], good: 'Trong tháng 6, số bản vẽ bị trả lại dưới 25%, đếm theo phiếu trả lại.',
          first: [['y', 'Mình vẽ được 20 bản. Nhanh hơn hẳn luôn!'], ['n', 'Nhưng bị trả lại 6 bản, nhiều hơn cả tháng 1.'], ['q', 'Có hai con số mà lại cho ra hai kết luận ngược nhau.']],
          slots: [
            { l: '1. Con số', o: [{ t: 'số bản bị trả lại giảm xuống', v: 'n', s: 'Từ 5 bản tăng lên 6 bản. Nhưng mình vẽ nhiều hơn mà, tính như vậy có đúng không?' }, { t: 'vẽ được ít nhất 20 bản', v: 'y', s: 'Đủ 20 bản, vậy là đạt! Nhưng còn 6 bản bị trả lại thì sao?' }, { t: 'dưới 25% số bản bị trả lại', ok: 1 }] },
            { l: '2. Hạn', o: [{ t: 'tính riêng tháng 6', ok: 1 }, { t: 'sau 6 tháng', v: 'q', s: 'Là tính gộp cả 6 tháng, hay chỉ tính tháng cuối? Hai cách tính sẽ ra hai con số khác nhau.' }, { t: 'khi nào em quen việc', v: 'q', s: 'Theo em, thế nào là quen việc?' }] },
            { l: '3. Cách kiểm tra', o: [{ t: 'hỏi đồng nghiệp xem mình có tiến bộ không', v: 'q', s: 'Đồng nghiệp thường khen cho vui thôi, nên khó dựa vào đó để kết luận.' }, { t: 'đếm phiếu trả lại', ok: 1 }, { t: 'mình tự ghi khi nào nhớ ra', v: 'q', s: 'Lúc bận, em sẽ quên ghi và số liệu sẽ bị thiếu.' }] }
          ],
          end: ['n', ['6/20 bản là 30%. Chưa xuống được dưới 25%.', '30%. Chưa đạt, nhưng hồi tháng 1 là tận 42%.', '30%, giảm từ 42%. Chưa đạt, nhưng đang tốt dần lên.']], done: 'Nhờ mục tiêu có con số, bạn thấy được cả hai điều: mình chưa đạt, nhưng đang đi đúng hướng.' }
      ], after: 'Khi viết mục tiêu, bạn tự hỏi: đọc xong, người khác có biết được là mình đã đạt chưa?' },
    { k: 'pace', key: 'pace', hrs: { n3: [950, 1700], n2: [1600, 2800] }, h: 'Bạn kịp thi kỳ nào?', p: 'Đã chọn kỳ thi thì phải học đủ giờ. Bạn kéo 3 thanh để xem đến ngày thi mình học được bao nhiêu giờ.', need: 'Bạn kéo cho đến khi kịp thi, rồi bấm Chọn giờ học này nhé.',
      after: 'Sang chặng 3, bạn sẽ dùng con số này để viết mục tiêu. Nếu bạn đang học cả ngày ở trường thì nhớ tính luôn giờ học trên lớp.',
      src: 'Người chưa biết chữ Hán thường phải học 950–1.700 giờ để đậu N3, và 1.600–2.800 giờ để đậu N2. Đây là số liệu do người học tự kể (2010–2015), nên mỗi người mỗi khác.',
      reads: [{ t: 'Chị Huyền Trân: đậu N2 rồi được làm nhân viên chính thức', m: '40 giây', yt: 'm_Vu5Z2Gnjg', start: 205, end: 245, title: 'Chị Huyền Trân kể chuyện đậu N2 sau 1 năm ở Nhật', from: 'Chị Nguyễn Thị Huyền Trân, quê Tiền Giang, kỹ sư ở công ty Technohama',
        itv: { i: 'tran9', h: 'Phỏng vấn chị Huyền Trân', p: 'Xem clip xong, bạn thử hỏi chị 3 câu nhé.',
          chat: { n: 'Chị Nguyễn Thị Huyền Trân', r: 'Kỹ sư ở công ty Technohama', w: [['Chị Trân', { c: '#C2577E', q: 'shirt', hair: 'long' }]], l: [
            ['Năm đầu ở Nhật, chị làm việc thế nào ạ?', ['Năm đầu, mình là nhân viên phái cử (haken).', 'Mình vừa có thời gian học công việc mới, vừa có thời gian nâng cao tiếng Nhật.'], 'Nhân viên phái cử (派遣, haken): một công ty tuyển bạn, rồi cử bạn đến làm việc ở công ty khác.'],
            ['Bao lâu thì chị đậu N2 ạ?', ['Sau khi đến Nhật 1 năm thì mình đậu N2.', 'Mình đậu xong thì công ty lập tức chuyển hợp đồng cho mình, từ nhân viên phái cử thành nhân viên chính thức.']],
            ['Lên nhân viên chính thức rồi thì có gì khác ạ?', ['Từ đó, mình bắt đầu có tiền thưởng.', 'Mình cũng được đi sâu hơn vào thiết kế, và làm thêm một số mảng khác của công ty.']]
          ] }, q: 'Nếu muốn đậu N2 sau 1 năm như chị Trân, bạn phải kéo thanh “Mỗi ngày” lên đến mấy giờ?' },
        note: 'Mỗi công ty có điều kiện riêng để chuyển lên nhân viên chính thức. Bạn nhớ hỏi điều này trước khi ký hợp đồng.',
        q: 'Nếu muốn đậu N2 sau 1 năm như chị Trân, bạn phải kéo thanh “Mỗi ngày” lên đến mấy giờ?' }] },
    { k: 'goal', key: 'goal', h: 'Mục tiêu đầu tiên của bạn', p: 'Bạn chọn một mốc gần nhất trong kế hoạch 5 năm của mình. Bạn viết đến đâu, khóa học kiểm tra đến đó.', need: 'Bạn viết cho đến khi đủ 5 dấu xanh, và ghi tên người sẽ kiểm tra giúp mình nhé.', phg: 'Ví dụ: Thi N3 được từ 95 điểm trở lên, mỗi phần từ 19 điểm trở lên.', phw: 'Ví dụ: Mỗi ngày làm 1 đề thi thử và ôn 40 từ.',
      how: [{ v: 'giay', t: 'Giấy báo điểm hoặc chứng chỉ' }, { v: 'thu', t: 'Bài thi thử có chấm điểm' }, { v: 'ky', t: 'Thầy Cô hoặc cấp trên xác nhận' }, { v: 'thay', t: 'Mình tự thấy là đã đạt', no: 1 }],
      word: { ja: '目標', yomi: 'もくひょう', vi: 'mục tiêu', note: 'Bạn tập nói: “Tháng 7, em sẽ thi đậu N3.” (7月に N3に 合格します。)' } }
  ],
  saved: [['pace', 'Kỳ thi và giờ học'], ['goal', 'Mục tiêu đầu tiên']],
  src: [['Wikipedia: số giờ học cho từng cấp JLPT', 'https://en.wikipedia.org/wiki/JLPT'], ['Esutech: phỏng vấn kỹ sư ở công ty Technohama', 'https://www.youtube.com/watch?v=m_Vu5Z2Gnjg']]
};

(function () {
  var G = CDKS_GA;
  G.arr[6] = 'Hãng Mazda ở Hiroshima làm ra động cơ quay. Ở ga này, bạn sẽ tìm ra 3 điều quan trọng nhất với mình.';
  G.arr[7] = 'Đèn LED xanh dương ra đời ở chính đảo Shikoku này. Ở ga này, bạn sẽ làm một trang bìa tạp chí về mình của 10 năm sau.';
  G.arr[8] = 'Gần Himeji có cầu treo Akashi Kaikyo. Ở ga này, bạn sẽ xếp bản đầu tiên của kế hoạch 5 năm.';
  G.arr[9] = 'Osaka có một công ty xây dựng đã hơn 1.400 năm tuổi. Ở ga này, bạn sẽ viết mục tiêu đầu tiên của mình.';
  G.parts[6] = [['So sánh từng cặp', 'Có tám điều, chia thành tám cặp', 1, 1, 3], ['Giữ gì, bỏ gì', 'Chọn 3 điều, rồi thử xem trả thêm bao nhiêu thì bạn chịu đổi', 2, 3, 3], ['Dùng 3 điều để chọn công ty', 'Nên xem thông tin nào, nên hỏi câu gì', 4, 4, 2]];
  G.parts[7] = [['Bốn kỹ sư, bốn kết quả', 'Ghép mỗi người với công việc của họ nhiều năm sau', 1, 1, 3], ['Trang bìa tạp chí về bạn', 'Tự làm, lưu thành ảnh, trả lời phóng viên', 2, 3, 4]];
  G.parts[8] = [['Sửa kế hoạch có lỗi', 'Bốn mốc bị xếp sai năm', 1, 1, 3], ['Kế hoạch của bạn', 'Xếp ít nhất 7 mốc vào 5 năm', 2, 2, 5], ['Nếu một mốc bị trễ', 'Tìm mốc không được để trễ, và nghĩ cách giữ đúng hạn', 3, 3, 3]];
  G.parts[9] = [['Đạt hay chưa đạt?', 'Sửa một mục tiêu để cả ba người nói giống nhau', 1, 1, 3], ['Tính giờ học', 'Bạn kịp thi kỳ nào?', 2, 2, 2], ['Mục tiêu đầu tiên', 'Viết, kiểm tra, rồi lưu thành ảnh', 3, 3, 4]];
  G.keep[6] = { k: ['Bạn có 3 điều cần giữ, và biết trong vài năm đầu có thể tạm thiếu điều nào.', 'Với mỗi điều quan trọng, bạn cần biết xem thông tin nào và hỏi câu gì, chứ không chỉ tin vào lời giới thiệu.', 'Thứ tự 3 điều này có thể thay đổi. Mỗi năm, bạn nên xem lại một lần.'], do: 'Hỏi một người đang đi làm: “Có điều gì trước đây anh chị nghĩ là quan trọng, mà bây giờ thì không còn nữa?”', eng: 'Nhiều hãng xe đã bỏ động cơ quay vì thành bên trong bị mòn. Mazda thì chọn đúng lỗi đó để giải quyết trước, và đến năm 1967 đã bán được xe.' };
  G.keep[7] = { k: ['Công việc của 10 năm sau thường khác lúc đầu. Nhưng những gì bạn học được ở công việc đầu tiên thì vẫn dùng được.', 'Lên làm quản lý và làm chuyên gia giỏi là hai hướng khác nhau. Bạn chọn hướng nào cũng được.', 'Muốn có được trang bìa đó, bạn sẽ phải bỏ qua một số điều, và sẽ cần người giúp mình.'], do: 'Cho một người thân xem trang bìa, rồi hỏi: “Trong này, phần nào giống con nhất?”', eng: 'Ông Nakamura vào làm năm 1979, và đến năm 1993 mới làm ra đèn LED xanh dương đủ sáng để bán. Tức là mất 14 năm.' };
  G.keep[8] = { k: ['Mốc nào cũng có điều kiện đi kèm. Trước khi đặt một mốc, bạn hãy hỏi xem mình cần có gì trước.', 'Có những mốc mà chỉ trễ một năm là kéo theo nhiều mốc khác. Bạn hãy bắt đầu làm những mốc đó sớm nhất.', 'Đây mới là bản đầu tiên. Đến ga 18, bạn sẽ xem lại và sửa thêm.'], do: 'Hỏi Thầy Cô hoặc một người đang ở Nhật: “Trong kế hoạch này của em, chỗ nào khó làm được nhất ạ?”', eng: 'Trận động đất năm 1995 làm hai tháp cầu Akashi cách xa nhau thêm khoảng 1 m. Các kỹ sư tính toán lại phần còn thiếu, và cây cầu vẫn khánh thành vào năm 1998.' };
  G.keep[9] = { k: ['Mục tiêu rõ ràng là khi đọc xong, người khác cũng biết được là bạn đã đạt hay chưa.', 'Đã có con số thì phải có cả hạn và cách kiểm tra. Thiếu một phần thôi là mỗi người hiểu một kiểu.', 'Đặt hạn xong thì phải tính số giờ học. Nếu không đủ giờ, bạn lùi hạn lại hoặc học nhiều giờ hơn.'], do: 'Gửi mục tiêu cho người sẽ kiểm tra giúp bạn, và hẹn ngày xem lại lần đầu tiên.', eng: 'Công ty Kongo Gumi đã xây đền chùa hơn 1.400 năm, vậy mà năm 2005 vẫn suýt phá sản. Giỏi nghề thôi thì chưa đủ, bạn cần có con số để biết mình đang ở đâu.' };
})();
