/* =========================================================
   CDKS · NỘI DUNG PHẦN 2 (content-p2.js): ga 6 đến 9. Nạp sau content.js.
   Cùng quy tắc viết như content.js: nói thẳng, câu ngắn, không ẩn dụ, lựa chọn phải gần nhau.
   CDKS_P2.values = ba vòng tròn ở ga 6 · stones = các mốc và điều kiện ở ga 8 · field = tên mốc theo ngành.
   Điều kiện của mốc r: [mốc trước, cách ít nhất mấy năm, lời nhắc, 1 = bắt buộc phải có mốc trước] · ['min' hoặc 'max', năm, lời nhắc] = chỉ nhắc, không bắt sửa · z = làm được trước khi bay · i = điều nên biết, hiện khi đặt.
   ========================================================= */
var CDKS_P2 = {
  /* ga 6: ba vòng tròn của một công việc tốt (theo slide “Năng lực làm việc phát triển theo thời gian”). l = viết giữa câu · s = dòng nhỏ trong vòng · mean, loss = nghĩa, và nếu thiếu thì sao ·
     g, d = ưu tiên nó thì được gì, có thể mất gì · sign, ok, ask = thông tin đáng tin và câu nên hỏi công ty (ga 13 dùng lại ask) · act = việc nhỏ để vòng này lớn lên */
  values: {
    vui: { t: 'Niềm vui', l: 'niềm vui', s: 'Đi làm là phải vui', pic: 'smile',
      mean: 'Bạn thích việc mình làm, và làm cùng những người mình nói chuyện được.', loss: 'lương ổn, việc cũng quen, nhưng sáng nào bạn cũng không muốn đi làm.',
      g: ['Bạn dễ gắn bó lâu với công việc', 'Gặp việc khó, bạn vẫn muốn thử tiếp'], d: ['Lương tăng chậm mà bạn không để ý', 'Ngại nhận việc khó vì sợ mất vui'],
      sign: [['Ảnh cả công ty đi chơi trên trang web', 'Tấm ảnh chỉ cho thấy một ngày vui. Bạn vẫn chưa biết ngày thường mọi người làm việc với nhau ra sao.'], ['Lời kể của một người trong nhóm về một ngày làm việc của họ', 'Nghe người đang làm kể về một ngày bình thường, bạn dễ hình dung mình có thấy vui hay không.'], ['Dòng chữ “không khí làm việc vui vẻ” trong tin tuyển dụng', 'Câu này công ty nào cũng viết được. Đọc xong bạn vẫn chưa biết thực tế thế nào.']], ok: 1,
      ask: { ja: '一日の 仕事の 流れを 教えて いただけますか。', yomi: 'いちにちの しごとの ながれを おしえて いただけますか。', vi: 'Anh chị kể giúp em một ngày làm việc bình thường được không ạ?' },
      act: ['Cuối mỗi ngày, ghi lại một việc làm mình thấy vui', 'Mỗi tuần ăn trưa cùng một đồng nghiệp mình chưa quen', 'Xin làm thử một việc mà mình tò mò'] },
    manh: { t: 'Điểm mạnh', l: 'điểm mạnh', s: 'Phù hợp công việc', pic: 'wrench',
      mean: 'Bạn làm việc này tốt hơn những việc khác, và mọi người yên tâm giao cho bạn.', loss: 'đồng nghiệp vui, lương ổn, nhưng bạn hay làm sai và lúc nào cũng lo.',
      g: ['Bạn làm được việc sớm, ít sai', 'Cấp trên nhanh tin tưởng bạn'], d: ['Chỉ làm việc đã quen, ít học thêm việc mới', 'Lương khó tăng nếu bạn không nhận việc khó hơn'],
      sign: [['Bản mô tả công việc của năm đầu, và ai sẽ hướng dẫn', 'Biết rõ mình sẽ làm gì thì bạn mới so được với những việc mình làm tốt.'], ['Tên công việc ghi là “Kỹ sư thiết kế”', 'Cùng một tên, mỗi công ty giao một việc khác nhau. Có nơi năm đầu bạn chỉ kiểm tra bản vẽ.'], ['Dòng chữ “không cần kinh nghiệm”', 'Câu này cho biết ai cũng nộp hồ sơ được. Bạn vẫn chưa biết việc có hợp với mình không.']], ok: 0,
      ask: { ja: '入社して 一年目は どんな 仕事を しますか。', yomi: 'にゅうしゃして いちねんめは どんな しごとを しますか。', vi: 'Năm đầu tiên vào công ty, em sẽ làm việc gì ạ?' },
      act: ['Cuối tuần, ghi lại việc mình làm nhanh và việc mình hay sai', 'Mỗi tháng hỏi cấp trên: “Phần nào em làm tốt, phần nào chưa ạ?”', 'Mỗi quý nhận một việc mình chưa làm bao giờ'] },
    thu: { t: 'Cơ hội phát triển thu nhập', l: 'cơ hội phát triển thu nhập', s: 'Lương tốt, và còn tăng', pic: 'coins',
      mean: 'Không chỉ là lương hiện tại. Sau này bạn có chuyên môn cao hơn, lên quản lý, hoặc cả hai, thì lương có tăng theo không?', loss: 'bạn làm vui, làm giỏi, nhưng 5 năm sau lương vẫn gần như cũ.',
      g: ['Bạn chủ động học việc khó, thi chứng chỉ', 'Có tiền để dành và lo cho gia đình'], d: ['Việc khó nên năm đầu bạn dễ mệt', 'Dễ đổi công ty chỉ vì lương hơn 1 hoặc 2 man'],
      sign: [['Mức lương tháng đầu cao hơn công ty khác 2 man', 'Con số này chỉ cho biết lương của hiện tại. Bạn vẫn chưa biết vài năm nữa lương sẽ thế nào.'], ['Tháng lương cao nhất mà nhân viên từng nhận', 'Đó có thể là tháng phải làm thêm nhiều nhất. Bạn cần biết mức lương của một tháng bình thường.'], ['Điều kiện để lên bậc lương tiếp theo, và mức lương của người vào trước 3 năm', 'Biết cần làm được gì thì lương tăng, bạn mới lên kế hoạch được.']], ok: 2,
      ask: { ja: 'どんな ことが できると、給料が 上がりますか。', yomi: 'どんな ことが できると、きゅうりょうが あがりますか。', vi: 'Em cần làm được những gì thì lương sẽ tăng ạ?' },
      act: ['Hỏi cấp trên: “Muốn lên bậc lương tiếp theo thì em cần làm được gì ạ?”', 'Chọn một chứng chỉ mà công ty có trả phụ cấp, rồi lên lịch thi', 'Xin làm cùng người giỏi hơn trong một việc khó'] }
  },
  /* r = điều kiện [mốc cần có, cách mấy năm, lời nhắc, mức, lời nhắc khi thiếu mốc đó]. Mức: không ghi = nhắc nhẹ khi sai năm · 1 = nhắc nhẹ cả khi thiếu mốc · 2 = không làm được khi sai năm hoặc thiếu · 3 = không làm được khi sai năm */
  stones: {
    tu: { c: 'jp', pic: 'doc', t: 'Học từ vựng chuyên ngành cơ bản', z: 1 },
    noi: { c: 'jp', pic: 'talk', t: 'Luyện nói tiếng Nhật mỗi ngày', z: 1 },
    n4: { c: 'jp', pic: 'jp', t: 'Đậu N4', z: 1 },
    on: { c: 'ng', pic: 'blueprint', t: 'Ôn lại kiến thức chuyên ngành', z: 1 },
    bc: { c: 'jp', pic: 'docpen', t: 'Tự viết email và báo cáo bằng tiếng Nhật', z: 1 },
    ht: { c: 'ng', pic: 'wrench', t: 'Học việc ở công trường hoặc ở xưởng', byf: { it: 'Học việc trong nhóm làm phần mềm', rd: 'Học việc ở phòng thí nghiệm hoặc ở xưởng', mt: 'Học việc ở trạm xử lý hoặc ở nhà máy' }, r: [['max', 2, 'Nếu học việc kéo dài sang tận năm thứ 3 thì khi gia hạn visa, công ty phải giải thích rõ lý do. Bạn hãy hỏi công ty về kế hoạch đào tạo.']] },
    a: { c: 'ng', r: [['ht', 0, 'Bạn cần học việc trước, hoặc học việc trong cùng năm đó.']] },
    b: { c: 'ng', r: [['a', 1, 'Bạn cần làm được việc ở bước trước ít nhất 1 năm đã.'], ['min', 4, 'Theo Tikme, thường từ năm thứ 4 mới làm việc này. Nếu muốn sớm hơn, bạn cần nói được mình sẽ học nhanh bằng cách nào.']] },
    kem: { c: 'ng', pic: 'team', t: 'Hướng dẫn một người mới vào', r: [['ht', 1, 'Bạn cần làm chắc việc đó ít nhất 1 năm rồi mới hướng dẫn người khác được.']] },
    khach: { c: 'ng', pic: 'talk', t: 'Tự mình làm việc với khách hàng', r: [['n2', 0, 'Muốn làm việc với khách hàng, thường phải có tiếng Nhật khoảng N2. Bạn nên xếp mốc N2 trước, hoặc trong cùng năm đó.', 1]] },
    n3: { c: 'jp', pic: 'jp', t: 'Đậu N3', z: 1 },
    n2: { c: 'jp', pic: 'jp', t: 'Đậu N2', z: 1, r: [['n3', 0, 'N3 phải đậu trước, hoặc cùng năm với N2.', 3], ['n3', 1, 'Từ N3 lên N2, bạn cần học thêm ít nhất khoảng 650 giờ. Vì vừa đi làm vừa học, bạn nên để hai kỳ thi cách nhau 1 năm.', 1, 'Kế hoạch của bạn chưa có mốc N3. Nếu bạn đã đậu N3 rồi thì không sao.']] },
    cc1: { c: 'jp', pic: 'docok', z: 0 },
    cc2: { c: 'jp', pic: 'docok', r: [['cc1', 3, 'Muốn thi kỳ 2, bạn cần có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.', 2]] },
    vs: { c: 'gt', pic: 'doc', t: 'Gia hạn visa', i: 'Visa Kỹ sư có loại 3 tháng, 1 năm, 3 năm và 5 năm. Phải đến khi nhận visa lần đầu, bạn mới biết mình được mấy năm và năm nào phải gia hạn.' },
    qd: { c: 'gt', pic: 'exit', t: 'Quyết định ở lại tiếp hay về nước', r: [['min', 3, 'Trong hai năm đầu, bạn chưa biết đủ nhiều để quyết định việc này. Bạn có thể xếp mốc này muộn hơn.']] },
    quy: { c: 'ts', pic: 'wallet', t: 'Để dành đủ tiền sống 3 tháng, phòng khi cần', z: 1, r: [['max', 2, 'Khoản tiền này nên có sớm, tốt nhất là trong 2 năm đầu, vì lúc ốm hoặc phải về nhà gấp là bạn cần đến ngay.']] },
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
  t: 'Bạn ưu tiên điều gì ở công việc đầu tiên?', sub: 'Niềm vui, điểm mạnh, cơ hội phát triển thu nhập, và cách để cả ba lớn dần khi đi làm', min: 11, lv: 'Vừa',
  steps: [
    { k: 'ven', key: 'top', h: 'Thế nào là công việc tốt?', need: 'Bạn xem ba vòng tròn và chọn hết 5 tình huống nhé.',
      /* 5 lần chọn, mỗi lần 3 câu ứng với 3 vòng tròn. Không câu nào sai; máy đếm xem vòng nào được chọn nhiều nhất */
      sit: [
        { n: 'Có ba lời mời làm việc', t: 'Lương ba nơi gần bằng nhau. Bạn chọn nơi nào?', bg: 'day', sc: [['office', 132, 22, 1.500], ['doc', 236, 40, 1.200]], o: [{ v: 'manh', t: 'Đúng phần mình học giỏi nhất ở trường' }, { v: 'thu', t: 'Việc khó hơn, nhưng ghi rõ làm được gì thì tăng lương' }, { v: 'vui', t: 'Nhóm 6 người thân thiện, làm sản phẩm mình thích' }] },
        { n: 'Sau 3 tháng học việc', t: 'Công ty hỏi bạn muốn vào nhóm nào.', bg: 'shop', sc: [['team', 130, 26, 1.500], ['gear', 238, 48, 1.100]], o: [{ v: 'thu', t: 'Nhóm dự án lớn, áp lực hơn, nhưng dễ được lên vị trí cao' }, { v: 'vui', t: 'Nhóm làm mẫu thử, ngày nào cũng được tự tay làm' }, { v: 'manh', t: 'Nhóm kiểm tra chất lượng, vì mình làm cẩn thận, ít sai' }] },
        { n: 'Công ty trả tiền cho một khóa học', t: 'Bạn chỉ được chọn một khóa.', bg: 'day', sc: [['laptop', 128, 44, 1.400], ['cad', 232, 44, 1.100]], o: [{ v: 'vui', t: 'Khóa về robot, vì mình tò mò từ lâu' }, { v: 'manh', t: 'Khóa nâng cao về phần mềm mình đang dùng tốt nhất' }, { v: 'thu', t: 'Khóa luyện thi chứng chỉ, đậu thì có thêm phụ cấp' }] },
        { n: 'Cấp trên khen bạn', t: 'Bạn vui nhất khi nghe câu nào?', bg: 'day', sc: [['talk', 132, 30, 1.400], ['thumb', 236, 46, 1.100]], o: [{ v: 'manh', t: '“Phần này không ai làm chắc bằng em.”' }, { v: 'thu', t: '“Năm sau em nhận việc khó hơn, lương cũng tăng nhé.”' }, { v: 'vui', t: '“Từ ngày có em, cả nhóm làm việc vui hẳn lên.”' }] },
        { n: 'Đến năm thứ ba', t: 'Điều gì khiến bạn muốn ở lại công ty nhất?', bg: 'dusk', sc: [['house', 134, 28, 1.300], ['calendar', 226, 46, 1]], o: [{ v: 'thu', t: 'Biết rõ 3 năm nữa mình có thể lên đến mức lương nào' }, { v: 'vui', t: 'Sáng dậy vẫn thấy muốn đi làm' }, { v: 'manh', t: 'Được làm đúng việc mà mình làm tốt' }] }
      ],
      say: 'Ưu tiên điều nào trước cũng được, miễn là bạn biết mình đang chọn gì. Hai vòng tròn còn lại vẫn cần, và chặng 2 sẽ cho bạn thấy cách làm chúng lớn lên.' },
    { k: 'grow', key: 'grow6', h: 'Làm gì để ba vòng tròn lớn lên?', need: 'Bạn chọn đủ 4 lần nhé.',
      sit: [
        { n: 'Tháng 1 ở công ty', t: 'Cấp trên giao bạn kiểm tra lại {X}. Bạn nghĩ việc này không hợp với mình.', bg: 'day', sc: [['blueprint', 128, 26, 1.500], ['magnify', 236, 44, 1.200]], b: 1, up: { manh: 30 },
          o: [{ t: 'Xin đổi sang việc khác ngay', r: 'Bạn mới nghĩ là không hợp chứ chưa làm. Phải làm thì mới biết.' }, { t: 'Làm thử một tháng, ghi lại phần mình làm nhanh và phần hay sai' }, { t: 'Cứ làm cho xong, đợi đến lúc được giao việc khác', r: 'Làm mà không để ý thì hết một tháng, bạn vẫn chưa biết mình làm tốt phần nào.' }],
          y: 'Sau một tháng, bạn có bằng chứng để biết mình làm tốt cái gì. Vòng Điểm mạnh lớn lên.' },
        { n: 'Tháng 3', t: 'Bạn ghi nhầm một con số, cả nhóm phải làm lại mất nửa ngày.', bg: 'shop', sc: [['board', 128, 22, 1.500], ['worry', 240, 46, 1.100]], b: 2, up: { manh: 14, vui: 18 },
          o: [{ t: 'Xin lỗi, rồi tối ở lại tự sửa, không nói với ai', r: 'Bạn có cố gắng, nhưng không ai biết lỗi do đâu, nên lần sau vẫn dễ sai.' }, { t: 'Xin lỗi, rồi chờ cấp trên chỉ cách sửa', r: 'Xin lỗi là đúng. Nhưng nếu chỉ chờ, cấp trên sẽ khó thấy bạn muốn học.' }, { t: 'Báo ngay, cùng sửa, rồi hỏi cách kiểm tra để lần sau không sai' }],
          y: 'Người mới sai là chuyện bình thường. Chịu học thì bạn làm chắc hơn, và mọi người vui vẻ giúp bạn hơn.' },
        { n: 'Tháng 6', t: 'Bạn cùng khóa đã được giao việc khó. Còn bạn vẫn làm việc cũ và bắt đầu nản.', bg: 'day', sc: [['team', 126, 26, 1.500], ['chart', 238, 46, 1.100]], b: 0, up: { thu: 34, vui: 8 },
          o: [{ t: 'Hỏi cấp trên: “Em cần làm được gì thì được giao việc khó hơn ạ?”' }, { t: 'Tìm công ty khác ngay trong tháng này', r: 'Sáu tháng chưa đủ để bạn biết mình làm được đến đâu. Sang công ty mới, bạn lại học từ đầu.' }, { t: 'Đợi công ty tự sắp xếp', r: 'Cấp trên có thể nghĩ là bạn đang hài lòng với việc hiện tại.' }],
          y: 'Bạn biết rõ mình còn thiếu gì. Làm được việc khó hơn thì cơ hội tăng thu nhập cũng lớn hơn.' },
        { n: 'Tháng 12', t: 'Cấp trên hỏi: “Năm sau em muốn làm gì?”', bg: 'dusk', sc: [['talk', 130, 30, 1.400], ['docpen', 236, 42, 1.100]], b: 1, up: { vui: 26, manh: 16, thu: 26 },
          o: [{ t: '“Việc gì em cũng làm được ạ.”', r: 'Nghe chăm chỉ, nhưng cấp trên vẫn chưa biết nên giao việc gì cho bạn.' }, { t: 'Nói việc mình đã làm tốt, việc muốn thử, và hẹn ngày xem lại' }, { t: 'Xin tăng lương trước, rồi mới nói đến công việc', r: 'Hỏi về lương là bình thường. Nhưng bạn nên nói trước mình đã làm được gì và sẽ làm gì.' }],
          y: 'Bạn dựa vào việc đã làm thật để nói, và có cam kết rõ ràng. Cả ba vòng tròn cùng lớn lên.' }
      ],
      rt: ['Sau 12 tháng, ba vòng tròn đã lớn lên', 'Bạn chọn cách hợp lý nhất ở {n}/4 lần'], rp: 'Vòng tròn nào còn nhỏ thì phần chung ở giữa cũng nhỏ. Bạn có thể làm lại để xem ba vòng tròn lớn lên.',
      kq: 'Đi làm sau 6 đến 12 tháng, khả năng của bạn mới rõ ràng hơn. Phỏng vấn chỉ là bước đầu tiên.',
      kn: [['magnify', 'Phát hiện bạn làm tốt cái gì', 'Làm thử rồi ghi lại, như ở tháng 1'], ['bulb', 'Thái độ làm việc', 'Nỗ lực, chịu khó, học hỏi'], ['docok', 'Cam kết của bản thân', 'Hẹn ngày xem lại, như ở tháng 12']],
      reads: [{ t: '3,5 năm ở công ty đầu tiên của một kỹ sư người Malaysia', i: 'baruoi', ia: 'Một kỹ sư trẻ và người hướng dẫn đứng trên các bậc năm 1, năm 2, năm 3, bậc cao nhất là 3,5 năm', m: 2, p: [
        'Một bạn người Malaysia học ngành Hóa phân tích ở Đại học Khoa học Malaysia, rồi sang Nhật làm nghiên cứu, phát triển. Bạn ấy gắn bó với công ty đầu tiên suốt 3,5 năm.',
        'Lúc mới vào, bạn ấy có một người hướng dẫn riêng, cùng làm dự án và chỉ cho biết công ty làm việc thế nào. Gặp khó thì bạn ấy hỏi, nên những ngày đầu ít khi thấy quá sức. Khoảng một năm sau, có thêm một bạn cùng nước vào làm và ở chung ký túc xá.',
        'Sau 3,5 năm, bạn ấy mới chuyển sang ngành bán dẫn, ngành mà mình từng đi thực tập, với mong muốn có thu nhập tốt hơn. Dù đã có kinh nghiệm, bạn ấy vẫn phải học việc lại từ đầu, xa bạn bè và làm quen với cuộc sống ở vùng quê.',
        'Điều bạn có thể học: công ty nào cũng có lúc khó. Nếu đổi việc chỉ sau 1 đến 2 năm, bạn cũng phải làm quen lại từ đầu, mà kinh nghiệm thì chưa nhiều. Khi gặp khó, bạn hãy hỏi người hướng dẫn và cố gắng thêm trước đã nhé.'],
        q: 'Nếu năm đầu đi làm gặp khó khăn, bạn sẽ hỏi ai và thử làm gì trước khi nghĩ đến chuyện đổi việc?', s: ['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/'] }] },
    { k: 'path', key: 'thu6', h: 'Bạn chọn công ty A hay B?', need: 'Bạn đoán một năm, rồi xem cả hai cách nhé.',
      /* ví dụ tự tính. A: mỗi năm tăng 0,2 man. B: mỗi năm tăng 0,8 man, từ năm 2 có thêm phụ cấp chứng chỉ 2 man */
      a: [24, 24.2, 24.4, 24.6, 24.8, 25], b: [21, 23.8, 24.6, 25.4, 26.2, 27], at: 2, ok: 1, gs: ['Năm 2', 'Năm 3', 'Năm 5'],
      co: [['Công ty A', 'Việc quen tay. Mỗi năm tăng 2.000 yên.'], ['Công ty B', 'Việc khó hơn. Mỗi năm tăng 8.000 yên. Năm 2 đậu chứng chỉ: thêm 20.000 yên.']],
      q: 'Lương tháng của B vượt A vào năm nào?', alt: 'Công ty A đi từ 24 lên 25 man. Công ty B đi từ 21 lên 27 man, vượt A ở năm thứ 3',
      why: 'Đến năm 3, B trả 24,6 man, còn A trả 24,4 man. Cộng cả 5 năm thì hai nơi gần bằng nhau, và từ năm 6 trở đi thì B hơn hẳn. Đây là ví dụ, nên bạn cần hỏi công ty con số thật.',
      h2: 'Hai cách để thu nhập tăng', p2: 'Giả sử lương của bạn là 22 man. Bạn bấm vào từng cách để xem nhé.',
      ways: [{ k: 'cm', pic: 'docok', t: 'Chuyên môn cao hơn', n: 2.15, d: 'Phụ cấp tay nghề, chứng chỉ: 21.500 yên' }, { k: 'ql', pic: 'team', t: 'Lên quản lý', n: 4.35, d: 'Phụ cấp chức vụ: 43.500 yên' }],
      c2: 'Đây là mức trung bình mỗi tháng của những người được nhận, ở mọi ngành.',
      h3: 'Vị trí khó hơn thì lương cao hơn', lv: [['Nhân viên', 31.1], ['Tổ trưởng', 39.9, '係長'], ['Trưởng phòng', 52.9, '課長'], ['Trưởng bộ phận', 63.6, '部長']],
      cap: 'Lương tháng trung bình ở Nhật năm 2025, mọi ngành, chưa tính làm thêm. Tổ trưởng trung bình 45 tuổi, trưởng phòng 50 tuổi, nên bạn cần nhiều năm.',
      say: 'Bạn có thể đi theo chuyên môn, theo quản lý, hoặc cả hai. Ở ga 7, bạn sẽ gặp những người đã đi từng hướng.' },
    { k: 'sign3', key: 'sign6', h: 'Làm sao biết công ty có điều này?', p: 'Cả ba thông tin đều có ích. Bạn chọn thông tin đáng tin nhất nhé.', need: 'Bạn trả lời cho cả 3 vòng tròn nhé.', after: 'Ba câu hỏi này đã được lưu vào Sổ tay. Bạn sẽ dùng khi tập phỏng vấn ở ga 13.',
      word: { ja: '優先順位', yomi: 'ゆうせんじゅんい', vi: 'thứ tự ưu tiên', note: 'Ở công ty, cấp trên hay hỏi: “Em định làm việc nào trước?” (優先順位は何ですか。)' } },
    { k: 'camk', key: 'cam6', h: '{v} đang là vòng nhỏ nhất của bạn', p: 'Trong 6 tháng đầu đi làm, bạn sẽ làm gì để vòng này lớn lên?', need: 'Bạn chọn một việc nhé.', own: 'Mình tự viết', ol: 'Việc mình sẽ làm', oh: 'Ví dụ: Mỗi tuần hỏi cấp trên một câu về việc mình chưa hiểu.',
      after: 'Mình đã lưu vào Sổ tay. Đi làm được 6 tháng, bạn mở ga này ra và chọn lại 5 tình huống, xem vòng tròn nào đã thay đổi nhé.' }
  ],
  saved: [['top', 'Điều bạn ưu tiên ở công việc đầu tiên'], ['sign6', 'Câu bạn sẽ hỏi công ty'], ['cam6', 'Việc bạn sẽ làm trong 6 tháng đầu']],
  src: [['FAST OFFER: kỹ sư người Malaysia kể chuyện', 'https://fastoffer.co.jp/candidates-stories/engineering-career-in-japan-as-a-malaysian/'], ['Bộ Y tế, Lao động và Phúc lợi Nhật: khảo sát điều kiện làm việc năm 2025, phụ cấp chức vụ và phụ cấp tay nghề, chứng chỉ (tháng 11/2024)', 'https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou02.pdf'], ['Bộ Y tế, Lao động và Phúc lợi Nhật: khảo sát tiền lương năm 2025, lương theo chức vụ', 'https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/08.pdf']]
};

/* ===================== 7 · Vừa ===================== */
CDKS_ACTS[7] = {
  t: 'Bạn của 10 năm sau', sub: 'Xem 4 kỹ sư giờ đang làm gì, rồi tự làm một trang bìa tạp chí về mình', min: 7, lv: 'Vừa',
  steps: [
    { k: 'match', key: 'match', h: 'Nhiều năm sau, họ làm gì?', p: 'Bạn đọc manh mối rồi đoán nhé.', need: 'Bạn đoán đủ 4 người rồi trả lời câu hỏi nhé.',
      /* p = các mốc trên đường thời gian, at = mốc là đáp án, op = ba câu để chọn (số thứ tự người), a và b = lúc đầu và sau này, viết gọn cho trang tổng kết */
      who: [
        { n: 'Yu Zhuo (喩卓)', at: 2, op: [2, 0, 3], y: 'Lúc đầu', a: 'Quản lý sản xuất', b: 'Tổng giám đốc', pic: 'gear', s: 'Quản lý sản xuất dây điện ô tô', e: 'Tổng giám đốc nhà máy linh kiện ô tô', ep: 'office', r: 'Người Trung Quốc, công ty mẹ là Hoyo Seiko', c: ['Về quê, vào công ty con của Hoyo Seiko, làm qua nhiều bộ phận.', 'Công ty mẹ muốn để người địa phương điều hành.'], no: 'Chưa đúng. Yu Zhuo về nước, làm cho nhà máy của một công ty Nhật. Công ty này đang tìm người bản địa để thay người Nhật quản lý.',
          p: [['Đầu tiên', 'Học kỹ thuật ở Nhật, rồi quản lý sản xuất ở Thượng Hải.'], ['Tiếp theo', 'Sang công ty con của Hoyo Seiko, phụ trách tài chính, hành chính.'], ['2018', 'Lên Tổng giám đốc nhà máy linh kiện ô tô ở Hồ Bắc.'], ['Sau đó', 'Mở thêm một công ty ở Vũ Hán, tìm thêm khách ngoài các công ty Nhật.']],
          rd: { t: 'Yu Zhuo: từ việc chưa biết làm đến Tổng giám đốc', i: 'phongban', ia: 'Một người đi qua ba bộ phận tài chính, tổng vụ, hành chính rồi đến nhà máy', m: 2, p: [
            'Yu Zhuo học khoa học kỹ thuật ở một trường đại học Nhật, rồi làm quản lý sản xuất ở Thượng Hải, cho một công ty Nhật làm dây điện ô tô. Khoảng năm 2015, Yu Zhuo muốn về quê ở tỉnh Hồ Bắc. Một người quen giới thiệu Yu Zhuo với Hoyo Seiko.',
            'Việc đầu tiên được giao lại là tài chính, việc mà Yu Zhuo chưa làm bao giờ. “Lúc đầu, mình cũng lo không biết có làm được không.” Yu Zhuo hỏi đồng nghiệp cũ và những người làm tài chính ở công ty khác để học cho nhanh.',
            'Sau khoảng 2 năm làm ở nhiều bộ phận, năm 2018, Yu Zhuo lên Tổng giám đốc. Trong công ty cũng có người phản đối, vì thấy 2 năm là quá ngắn. Nhưng người phụ trách ở công ty mẹ vẫn chọn tin Yu Zhuo.',
            'Bây giờ, Yu Zhuo thấy những gì học được ở bộ phận tài chính giúp ích rất nhiều cho việc quản lý công ty.'],
            q: 'Nếu được giao một việc mình chưa làm bao giờ, bạn sẽ hỏi ai đầu tiên?', s: ['JFC: tập chuyện công ty ra nước ngoài, 10/2025 (tiếng Nhật)', 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf'] } },
        { n: 'Anh Nguyễn Ngọc Dũng', at: 1, op: [1, 3, 2], y: '2009', a: 'Thiết kế màn hình LCD', b: 'Thiết kế máy trao đổi nhiệt', pic: 'pc', s: 'Thiết kế màn hình LCD ở Panasonic', e: 'Thiết kế máy trao đổi nhiệt', ep: 'aircon', r: 'Cựu học viên Esuhai, lớp KS1', c: ['Sau 2 năm làm màn hình, anh thiết kế máy giặt 1 năm.', 'Sản phẩm sau này của anh dùng cho nhà máy điện và nhà máy lọc dầu.'], no: 'Chưa đúng. Anh Dũng lúc nào cũng làm thiết kế, nhưng sản phẩm thì đã đổi hẳn.',
          p: [['2009', 'Vào bộ phận nghiên cứu, phát triển của Panasonic: làm màn hình 2 năm, làm máy giặt 1 năm.'], ['Tiếp theo', 'Chuyển sang thiết kế máy trao đổi nhiệt, sống ở Higashi Osaka.'], ['12/2013', 'Đậu N1.'], ['Sau đó', 'Tham gia các dự án lọc dầu ở nước ngoài và ở Việt Nam.']],
          rd: { t: 'Anh Dũng: đổi sản phẩm, giữ lại cách làm', i: 'doi', ia: 'Một kỹ sư ôm bản vẽ đi từ màn hình LCD và máy giặt sang máy trao đổi nhiệt', m: 2, p: [
            'Tháng 9/2009, anh Dũng sang Nhật và vào bộ phận nghiên cứu, phát triển của Panasonic. Trong 3 năm đầu, anh làm hai sản phẩm khác nhau: màn hình LCD, rồi máy giặt.',
            'Sau đó, anh chuyển sang máy trao đổi nhiệt dạng tấm, loại máy lớn dùng trong nhà máy điện, nhà máy lọc dầu và tàu biển. Sản phẩm thì mới hoàn toàn, nhưng cách thiết kế và tiếng Nhật thì anh vẫn dùng được.',
            'Vừa đi làm, anh vừa học tiếng Nhật, và đậu N1 vào tháng 12/2013, tức là hơn 4 năm sau khi sang Nhật. Gặp từ mới, anh tra từng chữ Hán rồi viết lại 10 đến 15 lần cho đến khi nhớ.',
            'Lúc viết thư kể chuyện cho Esuhai, anh đang đi công tác ở Hàn Quốc để bàn kỹ thuật cho một dự án lọc dầu lớn ở Việt Nam.'],
            q: 'Trong 3 năm đầu đi làm, bạn muốn học chắc điều gì để sau này làm sản phẩm nào cũng dùng được?', s: ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'] } },
        { n: 'Darelihan (ダレリハン)', at: 2, op: [0, 1, 2], y: 'Lúc đầu', a: 'Kỹ sư ở công ty xây dựng', b: 'Chủ nhiệm thiết kế', pic: 'bridge', s: 'Học xong cao học ở Nhật, làm ở công ty xây dựng', e: 'Chủ nhiệm thiết kế kết cấu thép', ep: 'cad', r: 'Người Trung Quốc, công ty PAL Kozo ở Nagasaki', c: ['Khoảng 7 năm sau, đổi công ty vì muốn học thêm việc thiết kế.', 'Công ty mới dùng mô hình 3D để vẽ khung cho các nhà máy lớn.'], no: 'Chưa đúng. Darelihan lúc nào cũng làm trong ngành xây dựng. Bạn hãy tìm công việc gần với ngành này.',
          p: [['Đầu tiên', 'Học xong cao học ở Nhật, làm ở 2 công ty xây dựng.'], ['2019', 'Vào công ty PAL Kozo, thiết kế kết cấu thép bằng mô hình 3D.'], ['Bây giờ', 'Làm chủ nhiệm (主任), đang vẽ khung cho một nhà máy lớn ở Mỹ.'], ['Sắp tới', 'Đang ôn thi bằng kiến trúc sư cấp 2, rồi đến cấp 1, và muốn lên trưởng phòng.']],
          rd: { t: 'Darelihan: 7 năm trong nghề rồi vẫn học việc mới', i: 'khung3d', ia: 'Một kỹ sư ngồi trước màn hình có khung thép 3D của một nhà máy', m: 2, p: [
            'Darelihan học xong cao học ở Nhật, rồi làm khoảng 7 năm trong ngành xây dựng. Năm 2019, Darelihan vào PAL Kozo ở Nagasaki: “Mình muốn học thêm việc thiết kế và thử sức, nên mình vào công ty này.”',
            'Ở đây, Darelihan dựng mô hình 3D và thiết kế khung thép. Nay Darelihan đã lên chủ nhiệm (主任), và đang vẽ khung cho một nhà máy hóa chất lớn ở Mỹ.',
            'Công ty trả lương và xét lên chức cho người nước ngoài giống như người Nhật. Ai đi thi chứng chỉ thì công ty trả lệ phí, thi đậu thì có thêm phụ cấp.',
            'Darelihan đang ôn thi kiến trúc sư cấp 2, sau đó là cấp 1. Darelihan muốn làm ở đây lâu dài, vì xung quanh có nhiều người giỏi thiết kế 3D để học hỏi.'],
            q: 'Khi chọn công ty, bạn muốn hỏi gì về việc học và thi chứng chỉ?', s: ['JETRO Kyushu: công ty PAL Kozo, 2024 (tiếng Nhật)', 'https://www.jetro.go.jp/ext_images/hrportal/region/kyusyu/pdf/03.pdf'] } },
        { n: 'Anh Bùi Trung Kiên', at: 3, op: [1, 3, 0], y: '2016', a: 'Làm ở trụ sở tại Nhật', b: 'Trưởng phòng ở Hải Phòng', pic: 'cap', s: 'Tốt nghiệp Đại học Osaka, vào hãng dược Nipro Pharma', e: 'Trưởng phòng kỹ thuật thiết bị', ep: 'factory', r: 'Du học sinh, không phải học viên Esuhai', c: ['Anh học ngành cơ khí, và muốn làm về thiết bị y tế.', 'Năm 2020, anh được cử sang nhà máy mới của công ty ở Việt Nam.'], no: 'Chưa đúng. Anh Kiên làm ở một hãng dược, và hãng này có nhà máy ở Việt Nam.',
          p: [['2012', 'Vào khoa Kỹ thuật, Đại học Osaka.'], ['2016', 'Vào Nipro Pharma, làm việc ở trụ sở tại Nhật.'], ['2020', 'Được công ty cử sang nhà máy ở Hải Phòng.'], ['2025', 'Trưởng phòng Kỹ thuật thiết bị của nhà máy này (設備技術課長).']],
          rd: { t: 'Anh Kiên: chỉ việc cho người khác bằng hình và video', i: 'chiviec', ia: 'Một quản lý cho hai nhân viên xem hình trên máy tính bảng, bên cạnh một cái máy trong nhà máy', m: 2, p: [
            'Anh Kiên quê ở Thanh Hóa. Anh học tiếng Nhật 3 năm, rồi vào Đại học Osaka, ngành cơ khí. Ở một hội chợ việc làm, anh thấy một gian hàng có cờ Việt Nam. Đó là lần đầu anh biết đến công ty Nipro.',
            'Khi biết công ty Nipro Pharma sắp mở nhà máy ở Việt Nam, anh nộp đơn vào đúng công ty này. Anh làm ở trụ sở tại Nhật 4 năm, rồi năm 2020 mới sang nhà máy ở Hải Phòng.',
            'Nhà máy có khoảng 320 người. Cái khó là giải thích cách làm của Nhật cho những người chưa từng đến Nhật. Anh nói ngắn, nói chậm, và dùng thêm hình với video.',
            'Anh nói: “Quản lý mà bảo tự mình làm thì nhanh hơn, rồi làm hết một mình, thì không phải là quản lý.”'],
            q: 'Nếu phải chỉ một việc khó cho người mới, bạn sẽ dùng cách nào?', s: ['JETRO: anh Bùi Trung Kiên ở Nipro Pharma, 8/7/2025 (tiếng Nhật)', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html'] } }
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
  src: [['JETRO: anh Bùi Trung Kiên ở Nipro Pharma', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/4235ab9a7309a812.html'], ['JFC: tập chuyện công ty ra nước ngoài, 10/2025', 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf'], ['JETRO Kyushu: công ty PAL Kozo, 2024', 'https://www.jetro.go.jp/ext_images/hrportal/region/kyusyu/pdf/03.pdf'], ['Esuhai: thư của anh Nguyễn Ngọc Dũng', 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html'], ['Esuhai: chuyện anh Hà Ngọc Bách', 'https://esuhai.vn/news/3E5F0/ban-nan-chi-vi-rot-phong-van-xem-ngay-ky-luc-gia-20-lan-rot-phong-van-di-nhat-nay-nhe.html']]
};

/* ===================== 8 · Khó ===================== */
CDKS_ACTS[8] = {
  t: 'Kế hoạch 5 năm, bản đầu tiên', sub: 'Xếp thử kế hoạch của một kỹ sư, xếp kế hoạch của bạn, rồi thử xem nếu một mốc bị trễ thì sao', min: 11, lv: 'Khó',
  steps: [
    { k: 'clash', key: 'clash', h: 'Xếp kế hoạch 5 năm cho Minh', p: 'Minh là kỹ sư xây dựng, lúc bay đã có N3. Bạn xếp giúp Minh 5 thẻ còn lại nhé.', need: 'Bạn xếp hết 5 thẻ nhé.', tip: 'Bạn kéo thẻ vào một năm, hoặc bấm thẳng vào năm đó nhé.',
      lanes: [[1, 'Năm 1'], [2, 'Năm 2'], [3, 'Năm 3'], [4, 'Năm 4'], [5, 'Năm 5'], [6, 'Sau năm 5']],
      /* at = mốc có sẵn · fix = các năm hợp lý của thẻ học viên phải xếp · aft = [mốc, n]: phải sau mốc đó n năm · st = tên ngắn trên timeline */
      items: [
        { id: 'ht', pic: 'wrench', at: 1, t: 'Học việc ở công trường' },
        { id: 'k1', pic: 'docok', fix: [1, 2], t: 'Đậu kỳ 1 quản lý thi công', why: 'Đúng rồi. Chứng chỉ này (施工管理) thi 2 kỳ. Kỳ 1 chưa cần kinh nghiệm, đủ 17 tuổi là thi được, nên thi sớm.', hint: 'Kỳ 1 chưa cần kinh nghiệm, đủ 17 tuổi là thi được. Vì vậy, Minh nên thi sớm hơn.' },
        { id: 'kh', pic: 'talk', fix: [2, 3, 4, 5, 6], t: 'Tự mình họp với khách hàng', st: 'Tự họp với khách hàng', why: 'Đúng rồi. Phải có N2 thì Minh mới tự họp với khách hàng được.', hint: 'Muốn tự họp với khách hàng thì phải có N2. Bạn xem năm nào Minh đậu N2 nhé.' },
        { id: 'gui', pic: 'coins', fix: [3, 4, 5, 6], t: 'Gửi về nhà thêm 2 man mỗi tháng', st: 'Gửi thêm 2 man về nhà', why: 'Đúng rồi. Năm 2, lương bị trừ thêm thuế cư trú. Đến năm 3, Minh mới được tăng lương.', hint: 'Từ năm 2, lương bị trừ thêm thuế cư trú. Bạn xem năm nào Minh được tăng lương nhé.' },
        { id: 'n2', pic: 'jp', at: 2, t: 'Đậu N2' },
        { id: 'do', pic: 'board', at: 3, t: 'Phụ trách đo đạc, tăng lương', st: 'Đo đạc, được tăng lương' },
        { id: 'k2', pic: 'docok', fix: [4, 5, 6], aft: ['k1', 3], t: 'Đậu kỳ 2 quản lý thi công', why: 'Đúng rồi. Sau khi đậu kỳ 1, phải có thêm 3 năm kinh nghiệm thì mới thi kỳ 2 được.', hint: 'Muốn thi kỳ 2 thì phải có 3 năm kinh nghiệm, tính từ sau khi đậu kỳ 1.' },
        { id: 'kem', pic: 'team', at: 4, t: 'Hướng dẫn một kỹ sư mới' },
        { id: 'vt', pic: 'house', fix: [6], t: 'Xin vĩnh trú', why: 'Đúng rồi. Thông thường phải ở Nhật đủ 10 năm mới xin được.', hint: 'Thông thường, phải ở Nhật đủ 10 năm thì mới xin được vĩnh trú.' }
      ], after: 'Mốc nào cũng cần có một việc xong trước, hoặc cần đủ thời gian. Khi xếp kế hoạch, bạn tự hỏi: “Muốn làm được việc này, mình cần có gì trước?”' },
    { k: 'plan5', key: 'plan', tik: ['Visa Kỹ sư', 'https://tikme.com/visa/ky-su', 'Bạn xem thêm công việc từng năm của ngành mình để đặt mốc cho sát thực tế.'], h: 'Kế hoạch 5 năm của bạn', p: 'Mỗi trang là một năm. Bạn tự viết việc mình muốn làm trong năm đó nhé.', need: 'Bạn xem lại năm còn trống hoặc chỗ màu đỏ nhé.',
      eg: ['Ví dụ: Học 300 từ mới', 'Ví dụ: Nhớ tên dụng cụ', 'Ví dụ: Tự làm một bản vẽ', 'Ví dụ: Đi thi chứng chỉ', 'Ví dụ: Dạy việc bạn mới', 'Ví dụ: Phụ trách dự án'],
      yr: ['Việc bạn muốn làm xong trước khi lên máy bay', 'Năm làm quen với công việc và cuộc sống mới', 'Năm bạn bắt đầu tự làm được nhiều việc', 'Năm bạn làm chắc công việc của mình', 'Năm bạn có thể nhận việc khó hơn', 'Sau 5 năm, bạn muốn mình đến được đâu?'],
      voice: { ja: '外国人は早くキャリアアップしたいという思いが強い', vi: 'Các bạn nước ngoài rất muốn sớm được lên vị trí cao hơn.', who: 'Ông Nishimura Yoshiharu (西村嘉治), Giám đốc công ty xây dựng Nishimuragumi, tỉnh Fukui. Ở đây, đến năm thứ 5 kỹ sư mới được làm phụ tá chỉ huy công trường, và công ty đang xem lại lộ trình này', d: 'JETRO, 8/10/2024', u: 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/213554e6c84444c7.html' } },
    { k: 'slip', key: 'slip', h: 'Nếu một mốc bị trễ thì sao?', p: 'Mốc màu cam là mốc đang bị trễ.', h2: 'Vậy bạn cần giữ mốc nào đúng hạn nhất?', need: 'Bạn chọn hoặc viết một việc mình sẽ làm nhé.', gk: 'guard8', gl: 'Trong 3 tháng tới, bạn sẽ làm gì để mốc này không bị trễ?', gp: 'Ví dụ: Học xong bài 35, và mỗi tuần làm 1 đề nghe N4.',
      act: { jp: ['Mỗi ngày học tiếng Nhật thêm 1 tiếng', 'Mỗi tuần làm 1 đề nghe', 'Đăng ký kỳ thi JLPT gần nhất'], cc: ['Tìm hiểu lịch thi và nội dung thi', 'Mỗi tuần học 10 từ chuyên ngành', 'Hỏi một người đã thi đậu xem họ học thế nào'], ng: ['Mỗi tuần học 10 từ chuyên ngành bằng tiếng Nhật', 'Ôn lại kiến thức chuyên ngành vào cuối tuần', 'Hỏi một người đang làm ở Nhật về năm đầu của họ'], gt: ['Tìm hiểu các loại visa và thời hạn', 'Hỏi Thầy Cô về giấy tờ cần chuẩn bị'], ts: ['Mỗi tháng để dành một khoản cố định', 'Ghi lại tiền mình tiêu mỗi ngày'] },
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
  t: 'Viết mục tiêu cho rõ ràng', sub: 'Viết sao cho ai đọc cũng hiểu, rồi dùng nó để trả lời phỏng vấn', min: 14, lv: 'Khó',
  steps: [
    { k: 'clear9', key: 'clear9', h: 'Mục tiêu nào rõ ràng?', p: 'Câu rõ ràng là câu mà ba người đọc đều hiểu giống nhau.', need: 'Bạn chọn đủ 4 cặp, rồi chữa giúp Minh một câu nhé.',
      /* o: hai câu, phần trong ngoặc nhọn được tô đậm sau khi bấm · a: câu rõ hơn · h: ba người hiểu câu kia ra sao */
      items: [
        { o: ['Mình sẽ học tiếng Nhật chăm hơn.', 'Mình học {20 từ mới} mỗi ngày.'], a: 1, h: ['Mỗi ngày 30 phút?', 'Mỗi ngày 3 giờ?', 'Học từ hay luyện nghe?'], w: 'Có con số thì cuối ngày ai cũng đếm được.' },
        { o: ['Mình để dành được 5 triệu đồng {trước ngày 31/12}.', 'Mình sẽ sớm để dành được 5 triệu đồng.'], a: 0, h: ['Tháng sau?', 'Cuối năm?', 'Hai năm nữa?'], w: 'Có hạn thì mới biết lúc nào phải xong.' },
        { o: ['Tháng 7, tiếng Nhật của mình giỏi ngang N3.', 'Tháng 7, mình {làm đề thi thử N3} được từ 95 điểm.'], a: 1, h: ['Đọc được truyện tranh?', 'Họp được với khách hàng?', 'Đậu kỳ thi N3?'], w: 'Có bài thi chấm điểm thì người khác cũng kiểm tra được, không phải mình tự thấy là giỏi.' },
        { o: ['Tháng 7, mình đậu N3. {Mỗi tuần, mình làm 1 đề thi thử.}', 'Tháng 7, mình đậu N3. Mình sẽ cố gắng hết sức.'], a: 0, h: ['Tuần này làm gì?', 'Bắt đầu từ đâu?', 'Lúc nào thì học?'], w: 'Có việc làm mỗi tuần thì hôm nay bạn đã bắt đầu được rồi.' }
      ],
      /* b: ba chỗ trống. o: [chữ, 1 = rõ, leader hỏi lại gì nếu chưa rõ] · k: leader nói gì khi đã rõ */
      fix: { h: 'Bạn chữa câu này giúp Minh nhé', v: 'Em sẽ viết báo cáo nhanh hơn và ít lỗi hơn.', t: '{0}, em viết 20 báo cáo, {1}, và {2}.', b: [
        { l: 'khi nào?', q: 'Khi nào?', o: [['Khi nào em quen việc', 0, 'Thế nào là quen việc? Không biết lúc nào thì hỏi em được.'], ['Trong tháng 6', 1]], k: 'Tháng 6 à, vậy cuối tháng mình cùng xem nhé.' },
        { l: 'ít lỗi là mấy?', q: 'Ít lỗi là mấy lỗi?', o: [['dưới 5 báo cáo bị trả lại', 1], ['ít báo cáo bị trả lại hơn', 0, 'Ít hơn là mấy báo cáo? Tháng trước em bị trả lại mấy cái?']], k: 'Dưới 5 cái, rõ rồi.' },
        { l: 'ai kiểm tra?', q: 'Kiểm tra bằng cách nào?', o: [['em tự thấy là đạt', 0, 'Vậy leader dựa vào đâu để biết em đã đạt?'], ['leader đếm lại vào cuối tháng', 1]], k: 'Được, cuối tháng leader sẽ đếm cùng em.' }
      ] }, after: 'Leader không phải hỏi lại câu nào. Mục tiêu của bạn cũng cần đủ: con số, hạn, cách kiểm tra và việc làm mỗi tuần.' },
    { k: 'pace', key: 'pace', hrs: { n4: [575, 1000], n3: [950, 1700], n2: [1600, 2800] }, lv: { n4: 'Tiếng Nhật cơ bản', n3: 'Mức nhiều công ty cần', n2: 'Dễ họp với khách hơn' }, h: 'Bạn kịp thi kỳ nào?', p: 'Trước hết, bạn chọn mục tiêu nhé.', need: 'Bạn chọn cấp và kỳ thi nhé.',
      after: 'Sang chặng 3, bạn dùng kỳ thi này để viết mục tiêu. Nếu đang học cả ngày ở trường thì bạn nhớ tính luôn giờ học trên lớp.',
      src: 'Số giờ trong biểu đồ là số giờ mà người chưa biết chữ Hán thường phải học: 575–1.000 giờ để đậu N4, 950–1.700 giờ để đậu N3, 1.600–2.800 giờ để đậu N2. Đây là số liệu do người học tự kể (2010–2015), nên mỗi người mỗi khác.',
      rd9: [{ t: 'Anh Huỳnh Tấn Sang: đậu N2 rồi được làm nhân viên chính thức', m: '40 giây', yt: 'm_Vu5Z2Gnjg', start: 205, end: 245, title: 'Anh Huỳnh Tấn Sang kể chuyện đậu N2 sau 1 năm ở Nhật', from: 'Anh Huỳnh Tấn Sang, kỹ sư ở công ty Technohama',
        itv: { i: 'sang9', h: 'Phỏng vấn anh Sang', p: 'Xem clip xong, bạn thử hỏi anh 3 câu nhé.',
          chat: { n: 'Anh Huỳnh Tấn Sang', r: 'Kỹ sư ở công ty Technohama', w: [['Anh Sang', { c: '#2F7D6B', q: 'shirt', hair: 'short', gl: 1 }]], l: [
            ['Năm đầu ở Nhật, anh làm việc thế nào ạ?', ['Năm đầu, mình là nhân viên phái cử (haken).', 'Mình vừa có thời gian học công việc mới, vừa có thời gian nâng cao tiếng Nhật.'], 'Nhân viên phái cử (派遣, haken): một công ty tuyển bạn, rồi cử bạn đến làm việc ở công ty khác.'],
            ['Bao lâu thì anh đậu N2 ạ?', ['Sau khi đến Nhật 1 năm thì mình đậu N2.', 'Mình đậu xong thì công ty lập tức chuyển hợp đồng cho mình, từ nhân viên phái cử thành nhân viên chính thức.']],
            ['Lên nhân viên chính thức rồi thì có gì khác ạ?', ['Từ đó, mình bắt đầu có tiền thưởng.', 'Mình cũng được đi sâu hơn vào thiết kế, và làm thêm một số mảng khác của công ty.']]
          ] }, q: 'Nếu muốn đậu N2 sau 1 năm như anh Sang, mỗi ngày bạn cần học mấy giờ?' },
        note: 'Mỗi công ty có điều kiện riêng để chuyển lên nhân viên chính thức. Bạn nhớ hỏi điều này trước khi ký hợp đồng.' }] },
    { k: 'goal', key: 'goal', h: 'Mục tiêu đầu tiên', p: '', need: 'Bạn viết đủ mục tiêu, hạn, người kiểm tra và việc làm mỗi tuần nhé.', phg: 'Ví dụ: Đậu N3, được từ 95 điểm trở lên', phw: 'Ví dụ: Mỗi ngày làm 1 đề nghe và ôn 40 từ',
      /* câu gợi ý theo mốc trong kế hoạch; x: các mốc còn lại */
      eg: { ht: ['Tự làm được 5 việc ở xưởng mà không cần nhắc', 'Nhớ tên 50 dụng cụ bằng tiếng Nhật'], tu: ['Nhớ 300 từ chuyên ngành, đọc và viết được', 'Làm bài kiểm tra 100 từ, đúng từ 80 từ trở lên'], quy: ['Để dành mỗi tháng 3 man trong 6 tháng', 'Để dành đủ tiền sống 3 tháng'], x: ['Làm xong 3 lần mà không bị trả lại', 'Mỗi tuần làm 1 lần, đủ 10 lần'] },
      egw: ['Mỗi tuần làm 3 buổi, mỗi buổi 1 giờ', 'Mỗi tối ghi lại 1 việc đã làm được'],
      how: [{ v: 'giay', t: 'Giấy báo điểm hoặc chứng chỉ' }, { v: 'thu', t: 'Bài thi thử có chấm điểm' }, { v: 'ky', t: 'Thầy Cô hoặc cấp trên xác nhận' }, { v: 'thay', t: 'Mình tự thấy là đã đạt', no: 1 }],
      word: { ja: '目標', yomi: 'もくひょう', vi: 'mục tiêu', note: 'Bạn tập nói: “Tháng 7, em sẽ thi đậu N3.” (7月に N3に 合格します。)' } },
    { k: 'ask9', key: 'ask9', h: 'Công ty hỏi về mục tiêu', p: '', need: 'Bạn trả lời đủ 3 câu, rồi viết câu trả lời của mình nhé.',
      /* o: [câu trả lời, 2 = hiểu rõ · 1 = muốn hỏi thêm · 0 = lo, người phỏng vấn nghĩ gì] */
      items: [
        { q: 'Em muốn làm gì ở Nhật?', ja: '日本で 何を したいですか。', yo: 'にほんで なにを したいですか。', o: [
          ['Công ty giao gì em làm nấy ạ.', 1, 'Nghe chăm chỉ đấy. Nhưng chưa biết em ấy thích việc gì để xếp cho đúng chỗ.'],
          ['Em muốn học việc thật chắc trước, rồi {a} ạ.', 2, 'Việc này công ty mình đang có. Em ấy biết mình cần bắt đầu từ đâu.'],
          ['Em muốn kiếm thật nhiều tiền gửi về nhà ạ.', 1, 'Lo cho gia đình là điều tốt. Nhưng em ấy muốn làm công việc gì ở đây?']] },
        { q: '5 năm nữa, em muốn mình như thế nào?', ja: '5年後、どう なりたいですか。', yo: 'ごねんご、どう なりたいですか。', o: [
          ['Em muốn {b}, và hướng dẫn được kỹ sư mới ạ.', 2, 'Có hướng đi rõ ràng, lại làm được ngay ở công ty mình. Bạn này có thể gắn bó lâu dài.'],
          ['Em muốn về nước mở công ty riêng ạ.', 0, 'Vậy là học xong việc thì em ấy sẽ nghỉ à? Có nên đào tạo lâu dài không nhỉ?'],
          ['Em chưa nghĩ tới ạ, nhưng em sẽ cố gắng.', 1, 'Thật thà đấy. Nhưng chưa biết em ấy có định làm lâu dài hay không.']] },
        { q: 'Để làm được điều đó, bây giờ em đang làm gì?', ja: 'そのために、今 何を していますか。', yo: 'そのために、いま なにを していますか。', o: [
          ['Em đang cố gắng học tiếng Nhật ạ.', 1, 'Cố gắng là mỗi ngày học bao nhiêu? Phải hỏi thêm một câu nữa mới rõ.'],
          ['Khi nào sang Nhật thì em bắt đầu ạ.', 0, 'Bây giờ chưa làm gì thì sang Nhật liệu có làm không?'],
          ['{m}, em thi {n} ạ. Mỗi ngày em học {d} giờ, mỗi tuần làm 1 đề thi thử.', 2, 'Có hạn, có con số. Em ấy đang làm thật, chứ không chỉ nói.']] }
      ],
      why: [['wrench', 'Việc bạn muốn làm có ở công ty họ không?', 'Không có thì bạn vào làm rồi cũng dễ thất vọng.'], ['calendar', 'Bạn có nghĩ đến chuyện lâu dài không?', 'Công ty mất nhiều thời gian để đào tạo một kỹ sư, nên họ mong bạn gắn bó.'], ['blueprint', 'Bạn đã có kế hoạch cụ thể chưa?', 'Có hạn và có việc đang làm thì họ tin là bạn sẽ làm được.']],
      src9: ['JAC Recruitment: khi nhà tuyển dụng hỏi về kế hoạch nghề nghiệp, 24/8/2026 (tiếng Nhật)', 'https://www.jac-recruitment.jp/market/knowhow/interview/interview-career-plan/'],
      f: [['y', 'Sau 5 năm, em muốn…', 'Ví dụ: phụ trách một dự án nhỏ'], ['g', 'Trước mắt, mục tiêu của em là…', 'Ví dụ: đậu N3 vào tháng 7'], ['w', 'Hiện giờ, em…', 'Ví dụ: mỗi tuần làm 1 đề thi thử']],
      after: 'Đến ga 13, bạn sẽ có thêm bài giới thiệu 60 giây. Bạn giữ câu trả lời này để dùng cùng nhé.' }
  ],
  saved: [['pace', 'Kỳ thi và giờ học'], ['goal', 'Mục tiêu đầu tiên'], ['ask9', 'Câu trả lời khi được hỏi về mục tiêu']],
  src: [['Wikipedia: số giờ học cho từng cấp JLPT', 'https://en.wikipedia.org/wiki/JLPT'], ['Esutech: phỏng vấn kỹ sư ở công ty Technohama', 'https://www.youtube.com/watch?v=m_Vu5Z2Gnjg'], ['JAC Recruitment: khi nhà tuyển dụng hỏi về kế hoạch nghề nghiệp, 24/8/2026 (tiếng Nhật)', 'https://www.jac-recruitment.jp/market/knowhow/interview/interview-career-plan/']]
};

(function () {
  var G = CDKS_GA;
  G.arr[6] = 'Hãng Mazda ở Hiroshima làm ra động cơ quay. Ở ga này, bạn sẽ tìm ra điều mình ưu tiên ở công việc đầu tiên.';
  G.arr[7] = 'Đèn LED xanh dương ra đời ở chính đảo Shikoku này. Ở ga này, bạn sẽ làm một trang bìa tạp chí về mình của 10 năm sau.';
  G.arr[8] = 'Gần Himeji có cầu treo Akashi Kaikyo. Ở ga này, bạn sẽ xếp bản đầu tiên của kế hoạch 5 năm.';
  G.arr[9] = 'Osaka có một công ty xây dựng đã hơn 1.400 năm tuổi. Ở ga này, bạn sẽ viết mục tiêu đầu tiên của mình.';
  G.parts[6] = [['Ba vòng tròn của công việc tốt', 'Chọn 5 lần để biết mình đang ưu tiên điều gì', 1, 1, 4], ['Phải làm thì mới biết', '12 tháng đầu đi làm, và cách để thu nhập tăng', 2, 3, 5], ['Chọn công ty và cam kết', 'Nên xem thông tin nào, hỏi câu gì, và bạn sẽ làm gì', 4, 5, 3]];
  G.parts[7] = [['Bốn kỹ sư, bốn kết quả', 'Ghép mỗi người với công việc của họ nhiều năm sau', 1, 1, 3], ['Trang bìa tạp chí về bạn', 'Tự làm, lưu thành ảnh, trả lời phóng viên', 2, 3, 4]];
  G.parts[8] = [['Xếp kế hoạch cho Minh', 'Kéo 5 thẻ vào đúng năm', 1, 1, 3], ['Kế hoạch của bạn', 'Mỗi trang một năm, tự viết việc mình muốn làm', 2, 2, 5], ['Nếu một mốc bị trễ', 'Tìm mốc phải giữ đúng hạn, và chọn việc cần làm', 3, 3, 3]];
  G.parts[9] = [['Mục tiêu nào rõ ràng?', 'Chọn câu rõ hơn, rồi chữa một câu giúp Minh', 1, 1, 3], ['Bạn kịp thi kỳ nào?', 'Chọn kỳ thi, rồi xem mỗi ngày cần học mấy giờ', 2, 2, 3], ['Mục tiêu đầu tiên', 'Viết từng phần, rồi lưu thành ảnh', 3, 3, 4], ['Công ty hỏi về mục tiêu', 'Chọn cách trả lời, rồi nói câu của mình', 4, 4, 4, 0, 1]];
  G.keep[6] = { k: ['Một công việc tốt có niềm vui, đúng điểm mạnh, và có cơ hội phát triển thu nhập. Ở công việc đầu tiên, bạn được phép ưu tiên một điều trước.', 'Phải làm thì mới biết khả năng của mình. Sau 6 đến 12 tháng, bạn mới thấy rõ mình làm tốt cái gì.', 'Khi hỏi về thu nhập, bạn hãy hỏi cả cơ hội phát triển trong tương lai, chứ không chỉ mức lương năm đầu.'], do: 'Hỏi một người đang đi làm: “Sau năm đầu đi làm, anh chị mới biết mình làm tốt việc gì?”', eng: 'Nhiều hãng xe đã bỏ động cơ quay vì thành bên trong bị mòn. Mazda thì chọn đúng lỗi đó để giải quyết trước, và đến năm 1967 đã bán được xe.' };
  G.keep[7] = { k: ['Công việc của 10 năm sau thường khác lúc đầu. Nhưng những gì bạn học được ở công việc đầu tiên thì vẫn dùng được.', 'Lên làm quản lý và làm chuyên gia giỏi là hai hướng khác nhau. Bạn chọn hướng nào cũng được.', 'Muốn có được trang bìa đó, bạn sẽ phải bỏ qua một số điều, và sẽ cần người giúp mình.'], do: 'Cho một người thân xem trang bìa, rồi hỏi: “Trong này, phần nào giống con nhất?”', eng: 'Ông Nakamura vào làm năm 1979, và đến năm 1993 mới làm ra đèn LED xanh dương đủ sáng để bán. Tức là mất 14 năm.' };
  G.keep[8] = { k: ['Mốc nào cũng có điều kiện đi kèm. Trước khi đặt một mốc, bạn hãy hỏi xem mình cần có gì trước.', 'Có những mốc mà chỉ trễ một năm là kéo theo nhiều mốc khác. Bạn hãy bắt đầu làm những mốc đó sớm nhất.', 'Đây mới là bản đầu tiên. Đến ga 18, bạn sẽ xem lại và sửa thêm.'], do: 'Hỏi Thầy Cô hoặc một người đang ở Nhật: “Trong kế hoạch này của em, chỗ nào khó làm được nhất ạ?”', eng: 'Trận động đất năm 1995 làm hai tháp cầu Akashi cách xa nhau thêm khoảng 1 m. Các kỹ sư tính toán lại phần còn thiếu, và cây cầu vẫn khánh thành vào năm 1998.' };
  G.keep[9] = { k: ['Mục tiêu rõ ràng là khi đọc xong, người khác cũng biết được là bạn đã đạt hay chưa.', 'Đã có con số thì phải có cả hạn và cách kiểm tra. Thiếu một phần thôi là mỗi người hiểu một kiểu.', 'Đặt hạn xong thì phải tính số giờ học. Nếu không đủ giờ, bạn lùi hạn lại hoặc học nhiều giờ hơn.'], do: 'Gửi mục tiêu cho người sẽ kiểm tra giúp bạn, và hẹn ngày xem lại lần đầu tiên.', eng: 'Công ty Kongo Gumi đã xây đền chùa hơn 1.400 năm, vậy mà năm 2005 vẫn suýt phá sản. Giỏi nghề thôi thì chưa đủ, bạn cần có con số để biết mình đang ở đâu.' };
})();
