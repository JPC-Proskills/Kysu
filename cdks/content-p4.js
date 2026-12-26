/* =========================================================
   CDKS · NỘI DUNG PHẦN 4 (content-p4.js), ga 14 đến 17: lịch tuần, năm hướng đi, kế hoạch A B C, lúc gặp khó khăn.
   Mỗi người thật chỉ xuất hiện 1 đến 2 lần trong cả khóa. Trước khi thêm ai, tìm tên người đó trong các tệp content*.js.
   Tên viết lại từ chữ katakana là phỏng đoán, nên luôn để kèm tên gốc.
   ========================================================= */
var CDKS_SRC4 = {
  maikin: ['Bộ Lao động Nhật: giờ làm trung bình, năm tài chính 2025', 'https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25fr/mk07fr.html'],
  kokoro: ['KOKORO: kỹ sư thiết kế nhà gỗ ở Shizuoka, 9/7/2021', 'https://www.kokoro-vj.org/ja/post_13638'],
  aki: ['Connect Times: hai kỹ sư Nepal ở Akitem', 'https://media.connectiu.com/workinjapan/akitem_interview_nepal'],
  sol: ['Connect Times: kỹ sư nước ngoài ở SOLIZE', 'http://media.connectiu.com/workinjapan/solize'],
  dia: ['Diamond Online: công ty Suzuki Hightech, 26/5/2022', 'https://diamond.jp/articles/-/303419?page=3'],
  taka: ['JETRO: công ty Takasago Denki Kogyo, 19/3/2024', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/94b7577df1b2fa87.html'],
  prex: ['PREX: công ty Daifuku Tekkosho, 13/2/2025', 'https://prex-hrd.or.jp/column/prexisland_ja_9338/'],
  sse: ['talentbook: kỹ sư người Myanmar ở Staff Service, 16/4/2024', 'https://www.talent-book.jp/staffservice/stories/54682'],
  pal: ['JETRO Kyushu: công ty PAL Kozo, 2024', 'https://www.jetro.go.jp/ext_images/hrportal/region/kyusyu/pdf/03.pdf'],
  jfc: ['Quỹ Tài chính Chính sách Nhật (JFC): tập chuyện công ty ra nước ngoài, 10/2025', 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf'],
  mly: ['Career Diversity: kỹ sư thiết kế máy người Malaysia, 13/8/2021', 'https://career-diversity.com/2021/08/13/article-malaysia-engineer/'],
  met: ['Vietcetera: ông Trần Ngọc Phúc, 19/9/2025', 'https://vietcetera.com/en/inventor-tran-ngoc-phuc-a-lifes-journey-in-search-of-lifes-breath'],
  met2: ['Chính phủ Nhật, Highlighting Japan: công ty Metran, 6/2012', 'https://www.gov-online.go.jp/eng/publicity/book/hlj/html/201206/201206_05j.html'],
  muj: ['Đại học Tokyo: phỏng vấn Rosen Diankov, 12/5/2022', 'https://www.u-tokyo.ac.jp/focus/en/features/entrepreneurs13.html'],
  biz: ['Cục Xuất nhập cảnh Nhật: điều kiện mới của visa Kinh doanh, Quản lý', 'https://www.moj.go.jp/isa/applications/resources/10_00237.html'],
  qa: ['Cục Xuất nhập cảnh Nhật: hỏi đáp về tư cách lưu trú', 'https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html'],
  nin: ['NINJA: anh Fares Waseem, người Syria', 'https://nextinjapan.com/interviews/109'],
  ahm: ['Connect Times: anh Ahmad, người Indonesia', 'https://media.connectiu.com/workinjapan/cji_interview10'],
  wrk: ['THE WORKERS: kỹ sư người Indonesia, 9/6/2025', 'https://theworkers.jp/career-story-interview-07/'],
  han: ['JETRO: công ty Hanwa Denshi Kogyo, 27/3/2024', 'https://www.jetro.go.jp/biz/areareports/special/2024/0304/484e8392e7fea36e.html'],
  vne: ['VnExpress International: thư của một kỹ sư ở Nhật, 18/2/2025', 'https://e.vnexpress.net/news/business/money/should-i-leave-japan-despite-earning-over-35k-annually-4850227.html'],
  jsce: ['Khảo sát 13 kỹ sư nước ngoài ngành xây dựng ở Nhật, phỏng vấn năm 2021', 'https://s-gb.net/site/wp-content/uploads/2022/10/5_yamada.pdf'],
  jcci: ['Nissho Assist Biz: công ty Suzuki Hightech, 2/8/2024', 'https://ab.jcci.or.jp/article/99968/'],
  rod: ['Bộ Lao động Nhật: đường dây tư vấn cho lao động nước ngoài', 'https://www.check-roudou.mhlw.go.jp/soudan/foreigner.html'],
  isa: ['Cục Xuất nhập cảnh Nhật: trung tâm thông tin cho người nước ngoài', 'https://www.moj.go.jp/isa/consultation/center/index.html'],
  yori: ['Yorisoi Hotline: tư vấn bằng tiếng nước ngoài', 'https://www.since2011.net/?p=4579']
};

/* năm hướng đi: dùng ở ga 15 và 16 */
var CDKS_DIRS = [
  { v: 'cg', t: 'Đi sâu vào chuyên môn', pic: 'cad', c: '#2C5BC4' },
  { v: 'ql', t: 'Lên quản lý', pic: 'team', c: '#7A55D3' },
  { v: 'dc', t: 'Đổi sang công ty khác ở Nhật', pic: 'swap', c: '#C46A12' },
  { v: 've', t: 'Về nước làm cho công ty Nhật', pic: 'plane', c: '#137A45' },
  { v: 'mo', t: 'Mở công ty của riêng mình', pic: 'office', c: '#C2402C' }
];

/* ===================== 14 · Vừa ===================== */
CDKS_ACTS[14] = {
  t: 'Lịch một tuần vừa làm vừa học', sub: 'Xếp lịch cho 7 ngày, rồi xem đến tuần bận, bạn có còn theo được lịch đó không', min: 10, lv: 'Vừa',
  steps: [
    { k: 'gnum', key: 'gn14', h: 'Họ học vào lúc nào?', p: 'Đây là ba con số có thật. Mỗi câu, bạn chọn con số mà mình nghĩ là gần đúng nhất.', need: 'Bạn đoán đủ 3 con số nhé.',
      items: [
        { pic: 'factory', t: 'Số giờ làm thêm trung bình', q: 'Người làm toàn thời gian trong ngành {ng} ở Nhật làm thêm trung bình bao nhiêu giờ mỗi tháng?', max: 40, o: [5, 14, 30], u: 'giờ', a: 14.7, ax: 13.3, w: 'Tức là hơn 3 giờ mỗi tuần. Tháng nào gấp việc thì sẽ cao hơn nhiều, nên bạn xếp lịch học sao cho những tuần đó vẫn theo được.', s: 'maikin' },
        { pic: 'house', t: 'Một kỹ sư quê Nghệ An, thiết kế nhà gỗ ở Shizuoka', q: '17 giờ 30 là anh hết giờ làm. Mỗi ngày anh tự học bao nhiêu phút?', max: 150, o: [30, 60, 120], u: 'phút', a: 120, w: 'Hơn 2 giờ mỗi ngày, cộng thêm một buổi học online miễn phí mỗi tuần. Sau khoảng 1,5 năm ở Nhật, anh đậu N3.', s: 'kokoro' },
        { pic: 'wrench', t: 'Nigam và Umesh, hai kỹ sư điện người Nepal ở Tokyo', q: 'Công ty mở lớp tiếng Nhật cho hai bạn ấy. Mỗi tuần học mấy giờ?', max: 15, o: [2, 6, 12], u: 'giờ', a: 2, w: 'Chỉ 2 giờ thôi. Phần còn lại, ngày nào hai bạn cũng tự học ở nhà. Sau khoảng 1 năm ở Nhật, Nigam đã đậu bằng thợ điện hạng 2 (第二種電気工事士).', s: 'aki' }
      ], after: 'Giờ học trên lớp chỉ là một phần nhỏ. Phần lớn thời gian học là sau giờ làm, nên bạn cần tự xếp lịch cho mình.' },
    { k: 'week', key: 'week14', h: 'Một tuần của bạn ở Nhật', p: 'Bạn chọn một việc rồi bấm vào ô trống, bấm lần nữa để xóa. Ngày thường, mỗi ô là 1 giờ. Cuối tuần, mỗi ô là 2 giờ.', need: 'Bạn xếp cho gần kín cả tuần và sửa những chỗ màu đỏ nhé.',
      pal: [['jp', 'Tiếng Nhật', 'jp', '#2C5BC4'], ['ng', 'Học chuyên môn', 'wrench', '#7A55D3'], ['nha', 'Việc nhà', 'house', '#C46A12'], ['ngh', 'Nghỉ ngơi', 'heart', '#137A45'], ['goi', 'Gọi về nhà', 'phone', '#B03A6A']],
      after: 'Với một tuần bình thường thì lịch này ổn rồi. Ở chặng 2, bạn sẽ gặp một tuần có nhiều chuyện xảy ra.' },
    { k: 'shock', key: 'shock14', h: 'Tuần này có nhiều chuyện xảy ra', p: 'Có ba chuyện rơi vào đúng lịch mà bạn vừa xếp. Mỗi chuyện, bạn chọn một cách xử lý.', need: 'Bạn xử lý đủ cả 3 chuyện nhé.',
      ev: [
        { t: 'Thứ Ba và thứ Năm phải làm thêm đến 21 giờ', pic: 'factory', l: [[1, 1], [1, 2], [3, 1], [3, 2]] },
        { t: 'Thứ Tư bạn bị cảm, cả buổi tối phải nằm nghỉ', pic: 'pulse', l: [[2, 1], [2, 2], [2, 3]] },
        { t: 'Chủ nhật, đồng nghiệp rủ đi chơi từ trưa đến chiều', pic: 'team', l: [[6, 1], [6, 2]], soc: 1 }
      ],
      sub: { k: 'two', key: 'low14', h: 'Hai điều bạn vẫn giữ dù bận đến đâu', p: 'Bạn hãy nghĩ đến một tuần bận nhất, như tuần vừa rồi, rồi viết.', need: 'Bạn viết đủ cả 2 câu nhé.',
      f: [{ k: 'a', pic: 'calendar', l: 'Trong tuần bận nhất, mình vẫn học gì, vào lúc nào, bao nhiêu phút?', ph: 'Ví dụ: Nghe tiếng Nhật 10 phút trên tàu lúc đi làm, từ thứ Hai đến thứ Sáu.' }, { k: 'b', pic: 'heart', l: 'Buổi nào trong tuần mình nghỉ hẳn, không học gì cả?', ph: 'Ví dụ: Tối thứ Sáu, để gọi về nhà và ngủ sớm.' }] } },
    { k: 'bins', key: 'bin14', h: 'Hỏi ngay, để sau hãy hỏi, hay tự tra?', p: 'Người chỉ việc cho bạn cũng rất bận. Trong một ngày, bạn có 6 điều chưa rõ. Với từng điều, bạn chọn cách xử lý nhé.', need: 'Bạn xếp đủ cả 6 điều nhé.',
      bins: [['now', 'Hỏi ngay', 'stop'], ['lat', 'Gom lại rồi hỏi một lần', 'talk'], ['self', 'Tự tra', 'magnify']],
      items: [
        { t: 'Máy kêu khác với mọi ngày.', a: 'now', w: 'Có thể máy đang hỏng, hoặc đang nguy hiểm cho người đứng gần. Bạn hãy báo ngay, dù chưa chắc chắn.' },
        { t: 'Trên bản vẽ có ghi 2-φ12. Bạn chưa biết ký hiệu này nghĩa là gì.', a: 'self', w: 'Ký hiệu này có trong sách vẽ kỹ thuật: 2 lỗ, đường kính 12 mm. Bạn tra xong thì ghi vào sổ, lần sau khỏi phải tra lại.' },
        { t: 'Vì sao chi tiết này phải đo đến 3 lần, chứ không phải 1 lần?', a: 'lat', w: 'Câu này rất nên hỏi, nhưng không gấp. Bạn đợi lúc người chỉ việc rảnh rồi hỏi thì sẽ được giải thích kỹ hơn.' },
        { t: 'Cấp trên dặn “cái hôm trước ấy” (例のやつ) phải xong trước 15 giờ. Bạn không biết đó là cái nào.', a: 'now', w: 'Việc có giờ phải xong mà bạn chưa rõ là việc gì thì phải hỏi ngay. Làm nhầm là mất cả buổi.' },
        { t: 'Trong email có một chữ Hán mà bạn chưa đọc được.', a: 'self', w: 'Bạn dùng điện thoại tra 10 giây là ra. Tra xong mà vẫn không hiểu cả câu thì lúc đó mới hỏi.' },
        { t: 'Bản vẽ của bạn bị sửa 5 chỗ. Có 3 chỗ bạn chưa hiểu vì sao.', a: 'lat', w: 'Bạn đánh dấu 3 chỗ đó, viết sẵn ra mình đang hiểu thế nào, rồi mang bản vẽ đi hỏi một lần.' }
      ], after: 'Hỏi nhiều thì không sao, nhưng đừng hỏi lại một câu nhiều lần. Hỏi xong, bạn ghi lại ngay nhé.' }
  ],
  saved: [['week14', 'Lịch một tuần'], ['low14', 'Hai điều vẫn giữ dù bận']],
  src: [CDKS_SRC4.maikin, CDKS_SRC4.kokoro, CDKS_SRC4.aki]
};

/* ===================== 15 · Khó ===================== */
CDKS_ACTS[15] = {
  t: 'Năm hướng đi sau này', sub: 'Có năm hướng, mỗi hướng là chuyện của một người thật. Bạn có 3 vé để mở', min: 11, lv: 'Khó',
  steps: [
    { k: 'fair', key: 'fair15', h: 'Bạn có 3 vé', p: 'Mỗi hướng là câu chuyện của một người có thật. Bạn mở một hướng thì hết 1 vé.', need: 'Bạn dùng hết cả 3 vé nhé.', max: 3,
      d: {
        cg: { n: 'Mahmoud', r: 'Người Ai Cập, kỹ sư AI ở công ty SOLIZE',
          p: [['Ở đại học', 'Học cao học ở Nhật, nghiên cứu về năng lượng địa nhiệt.'], ['2020', 'Nhận ra mình thích lập trình và AI hơn, nên chọn SOLIZE để được làm công việc này.'], ['Bây giờ', 'Làm phần giúp xe nhỏ tự chạy nhận biết đồ vật qua hình ảnh.']],
          q: 'Ở công ty này có hai cách để đi lên: làm chuyên gia hoặc làm quản lý. Nếu là Mahmoud, bạn chọn cách nào?', o: ['Làm chuyên gia, chỉ tập trung vào AI', 'Quản lý một nhóm làm về AI', 'Chưa chọn vội, làm thêm vài năm đã'], a: [0],
          w: 'Mahmoud chọn trở thành chuyên gia về AI. Công ty có sẵn con đường này, nên Mahmoud không cần làm quản lý mà vẫn đi lên được.', s: 'sol',
          y: 'Được làm thật sâu điều mình thích.', x: 'Phải học suốt. Công nghệ thay đổi thì mình cũng phải thay đổi theo.', c: 'Không phải công ty nào cũng có con đường riêng cho chuyên gia. Bạn nên hỏi điều này lúc phỏng vấn.',
          e: { n: 'Petrus, tiến sĩ người Indonesia', p: 'Petrus vào công ty mạ Suzuki Hightech ở Yamagata khi chưa biết gì về nghề mạ. Đồng nghiệp người Nhật dạy cho Petrus từ đầu. Sau đó, bạn ấy vào nhóm phát triển một mảng mới về linh kiện siêu nhỏ (MEMS). Đi sâu vào chuyên môn không có nghĩa là chỉ được làm đúng ngành mình đã học.', s: 'dia' } },
        ql: { n: 'Venkatesh Aditya', jn: 'ベンカティシュ・アディティヤ', r: 'Người Ấn Độ, trưởng nhóm thiết kế ở một công ty làm van và bơm nhỏ, Nagoya',
          p: [['2021', 'Vào công ty Takasago Denki Kogyo.'], ['2023', 'Công ty tuyển thêm 4 kỹ sư từ Ấn Độ. Một vài kỹ sư người Nhật lo là sẽ khó nói chuyện với nhau.']],
          q: 'Bạn được giao quản lý 4 người mới này. Bạn làm gì trước?', o: ['Theo sát 4 người mới, để họ hỏi mình trước khi làm', 'Mở lớp tiếng Anh cho đồng nghiệp người Nhật', 'Yêu cầu mọi người chỉ được nói tiếng Nhật'], a: [0, 1],
          w: 'Aditya làm cả hai việc đầu tiên. Bốn người mới hỏi Aditya trước khi làm. Bạn ấy còn mở lớp tiếng Anh ngay trong công ty, nhờ vậy hai bên cùng học tiếng của nhau.', s: 'taka',
          y: 'Được quyền quyết định, và giúp được những người đến sau.', x: 'Có ít thời gian làm kỹ thuật hơn. Người trong nhóm làm sai thì mình cũng phải chịu trách nhiệm.', c: 'Tiếng Nhật của bạn phải đủ để giải thích, xin lỗi và báo cáo thay cho cả nhóm.',
          e: { n: 'Giám đốc nhà máy người Việt ở Daifuku Tekkosho', p: 'Công ty này làm chi tiết máy cỡ lớn, có 16 người, trong đó 12 người là người Việt. Một kỹ sư người Việt gắn bó lâu năm đã được giao làm Giám đốc nhà máy. Chủ công ty nói rằng ông đang nghĩ đến việc để người này nối tiếp mình.', s: 'prex' } },
        dc: { n: 'Soe Lin Htet', jn: 'ソウリンテッ', r: 'Người Myanmar, học cơ khí tàu biển',
          p: [['2019', 'Sang Nhật, vào một công ty thiết kế tàu, làm việc sắp xếp vị trí máy trong buồng máy.'], ['Sau 2,5 năm', 'Muốn tự mình làm ra máy, chứ không chỉ sắp xếp chỗ đặt máy.']],
          q: 'Công ty không có công việc mà bạn muốn làm. Bạn sẽ làm gì?', o: ['Nghỉ việc, có việc nào nhận trước thì làm việc đó', 'Ở lại và xin được chuyển sang việc khác', 'Vừa làm vừa ôn thi bằng thiết kế máy, đậu rồi mới nghỉ'], a: [0],
          w: 'Soe Lin Htet chuyển sang một nhà máy thực phẩm đông lạnh, phải làm cả ca đêm, rồi bị ốm và phải nghỉ. Trong lúc nghỉ, Soe Lin Htet ôn thi bằng thiết kế máy. Đến tháng 6/2022, Soe Lin Htet mới được làm đúng công việc này. Hiện nay, Soe Lin Htet làm thiết bị cho tàu điện, và đã tự học đậu N1.', s: 'sse',
          y: 'Có thể tìm được công việc gần với điều mình muốn hơn.', x: 'Mỗi lần đổi là phải làm quen lại từ đầu. Nếu đổi vội, chỗ mới có khi còn không bằng chỗ cũ.', c: 'Nếu đã nghỉ việc mà suốt 3 tháng không đi làm, cũng không tìm việc, bạn có thể bị thu hồi visa. Còn nếu việc mới thuộc loại khác thì phải xin đổi visa.', cs: 'qa',
          e: { n: 'Kỹ sư Darelihan (ダレリハン), người Trung Quốc', p: 'Darelihan từng làm ở 2 công ty xây dựng ở Nhật, rồi mới vào PAL Kozo năm 2019. Ở công ty thứ ba này có nhiều người giỏi thiết kế 3D để học hỏi, nên Darelihan muốn làm ở đây lâu dài.', s: 'pal' } },
        ve: { n: 'Vũ Thế Mạnh', jn: 'ブ テ マイン', r: 'Người Việt, công ty Soltec Kogyo',
          p: [['4 năm ở Nhật', 'Làm ở bộ phận nước ngoài của công ty mẹ. Vừa đi làm vừa học xong bằng MBA của Mỹ.'], ['2022', 'Công ty mở chi nhánh ở Hà Nội với khoảng 20 người. Lúc đầu chưa có khách hàng nào.']],
          q: 'Bạn đang khoảng 30 tuổi. Công ty muốn giao chi nhánh Hà Nội cho bạn. Bạn chọn thế nào?', o: ['Nhận làm Giám đốc luôn', 'Làm Phó Giám đốc trước đã', 'Ở lại Nhật thêm vài năm'], a: [1],
          w: 'Anh Mạnh làm Phó Giám đốc trước, rồi đến tháng 1/2025 thì làm Giám đốc. Chi nhánh tăng từ khoảng 20 người lên khoảng 160 người. Công ty cho biết họ chọn anh vì anh biết nghĩ như một người quản lý, và vì khách hàng tin anh.', s: 'jfc',
          y: 'Được ở gần gia đình, và có thể sớm lên vị trí cao.', x: 'Phải tự đi tìm khách hàng và tuyển người, mà công ty mẹ thì ở xa.', c: 'Bạn hãy hỏi xem công ty có nhà máy hay chi nhánh ở Việt Nam không, và ai đang quản lý ở đó.',
          e: { n: 'Kỹ sư R, người Malaysia', p: 'R học cơ khí ở Đại học Meiji, thiết kế máy ở Nhật 3 năm rồi muốn về nước. Nhưng nhiều hãng nước ngoài ở Malaysia chỉ làm sản xuất, còn thiết kế thì vẫn làm ở trụ sở chính. Vì vậy, khi về nước, R phải chuyển sang làm việc khác. Trước khi về, bạn nên tìm hiểu xem ở quê mình có công việc nào phù hợp không.', s: 'mly' } },
        mo: { n: 'Trần Ngọc Phúc', r: 'Người gốc Huế, lập công ty Metran ở Saitama',
          p: [['1968', 'Năm 21 tuổi, sang Nhật du học. Sau đó tốt nghiệp ngành kỹ thuật ở Đại học Tokai.'], ['Đi làm', 'Vào một công ty thiết bị y tế, nhận làm những phần khó mà ít ai muốn làm.'], ['1982', 'Máy thở cho trẻ sinh non do ông làm ra đã thắng giải nhất trong một cuộc thi ở Mỹ.']],
          q: 'Năm 1984, gia đình bạn để dành được khoảng 6,5 triệu yên. Bạn sẽ làm gì?', o: ['Nghỉ việc và mở công ty', 'Ở lại, xin lập một nhóm riêng trong công ty', 'Mang kỹ thuật này về Việt Nam'], a: [0],
          w: 'Ông dùng số tiền đó để lập công ty Metran. Nhưng ở Mỹ, phải mất gần 20 năm thì máy của ông mới được dùng nhiều. Đến năm 2012, khoảng 90% phòng hồi sức sơ sinh ở Nhật có máy của Metran.', s: 'met', s2: 'met2',
          y: 'Được làm điều mà mình tin là cần thiết.', x: 'Tiền của gia đình cũng gặp rủi ro theo, và có thể nhiều năm liền chưa có kết quả.', c: 'Từ ngày 16/10/2025, muốn có visa Kinh doanh, Quản lý thì phải có vốn từ 30 triệu yên, ít nhất 1 nhân viên toàn thời gian, và 3 năm kinh nghiệm quản lý hoặc bằng thạc sĩ trở lên. Trong công ty cũng phải có người giỏi tiếng Nhật ở mức khoảng N2.', cs: 'biz',
          quiz: { key: 'q153', q: 'Giả sử ba năm nữa bạn có N2, 5 triệu yên và visa Kỹ sư. Muốn có công ty của mình ở Nhật thì cách nào dễ làm được nhất?',
      opts: [
        { t: 'Mở công ty ngay, làm một mình cho đỡ tốn tiền.', w: 'Từ tháng 10/2025, muốn có visa Kinh doanh, Quản lý thì phải có vốn từ 30 triệu yên và ít nhất 1 nhân viên toàn thời gian.' },
        { t: 'Đi làm tiếp, làm quản lý đủ 3 năm, rồi góp vốn với người khác.', ok: 1, w: 'Cách này lo được cả ba điều: kinh nghiệm quản lý, tiền vốn và người cùng làm.' },
        { t: 'Lập công ty, rồi vẫn giữ visa Kỹ sư để điều hành.', w: 'Visa Kỹ sư là để làm công việc kỹ thuật theo hợp đồng. Muốn điều hành công ty thì cần loại visa khác.' },
        { t: 'Đợi có vĩnh trú rồi mới mở.', w: 'Có vĩnh trú thì không cần visa kinh doanh nữa. Nhưng thường phải ở Nhật khoảng 10 năm mới xin được, nên cách này lâu hơn nhiều.' }
      ], after: 'Luật có thể thay đổi. Trước khi quyết định, bạn hãy xem lại trang web của Cục Xuất nhập cảnh Nhật.' },
          e: { n: 'Rosen Diankov, sinh ở Bulgaria, lớn lên ở Mỹ', p: 'Năm 2010, Rosen sang Đại học Tokyo làm nghiên cứu. Năm 2011, Rosen cùng Takino Issei, một người chuyên về kinh doanh, lập công ty robot Mujin. Đến năm 2021, công ty có khoảng 170 người, kỹ sư đến từ 27 nước. Như vậy, người giỏi kỹ thuật không cần phải tự làm hết mọi việc.', s: 'muj' } }
      }, after: 'Bạn đã dùng hết vé rồi. Hai hướng còn lại vẫn mở để bạn đọc sau, không đọc cũng không sao.' },
    { k: 'lean', key: 'lean15', h: 'Bây giờ bạn đang nghiêng về hướng nào?', p: 'Bạn chọn 1 trong 3 hướng đã xem. Đến ga 16, hướng này sẽ là kế hoạch A của bạn.', need: 'Bạn chọn 1 hướng, chọn điều mình còn thiếu, và viết đủ 2 câu nhé.',
      lk: 'Để đi hướng này, bạn còn thiếu gì? Chọn 1 hoặc 2 điều.', o: [['jp', 'Tiếng Nhật N2 trở lên'], ['bang', 'Bằng cấp chuyên ngành'], ['sau', 'Vài năm làm thật sâu một việc'], ['nguoi', 'Kinh nghiệm dẫn dắt người khác'], ['tien', 'Tiền vốn'], ['quen', 'Người quen trong ngành']], l1: 'Vì sao bạn chọn hướng này?', p1: 'Ví dụ: Mình thích ngồi tìm lỗi hơn là đi họp.', l2: 'Nếu có chuyện gì thì bạn sẽ đổi ý?', p2: 'Ví dụ: Nếu sau 3 năm mà công ty vẫn không có việc thiết kế cho mình.' }
  ],
  saved: [['lean15', 'Hướng bạn đang nghiêng về']],
  src: [CDKS_SRC4.sol, CDKS_SRC4.dia, CDKS_SRC4.taka, CDKS_SRC4.prex, CDKS_SRC4.sse, CDKS_SRC4.pal, CDKS_SRC4.jfc, CDKS_SRC4.mly, CDKS_SRC4.met, CDKS_SRC4.met2, CDKS_SRC4.muj, CDKS_SRC4.biz, CDKS_SRC4.qa]
};

/* ===================== 16 · Khó ===================== */
CDKS_ACTS[16] = {
  t: 'Kế hoạch A, B, C', sub: 'Tiền để dành, chứng chỉ, người quen: chuẩn bị bao nhiêu thì đủ?', min: 10, lv: 'Khó',
  steps: [
    { k: 'abc', key: 'abc16', h: 'Ba kế hoạch, mỗi kế hoạch cần chuẩn bị gì?', p: 'Kế hoạch B dùng khi A không thực hiện được, C dùng khi cả A và B đều không được. Trong 3 năm, mỗi tuần bạn có khoảng 10 giờ để chuẩn bị.', need: 'Bạn chọn 3 hướng khác nhau, và dùng hết 10 giờ cho mỗi kế hoạch nhé.',
      /* [mã, tên, hình, giờ mỗi tuần cho một lần bấm +, số lượng một lần bấm +, đơn vị, câu giải thích] */
      c: [['t', 'Tiền để dành', 'coins', 1, 1, 'tháng', 'Mỗi tuần dành 1 giờ thì có thêm 1 tháng tiền sống'], ['n', 'Chứng chỉ', 'docok', 2, 1, 'chứng chỉ', 'Mỗi tuần dành 2 giờ thì lấy được 1 chứng chỉ'], ['q', 'Người quen trong ngành', 'team', 1, 2, 'người', 'Mỗi tuần dành 1 giờ thì giữ liên lạc được với 2 người']], note: 'Số giờ này do khóa học đặt ra để bạn tập tính. Trên thực tế thì mỗi người mỗi khác.' },
    { k: 'storm', key: 'st16', h: 'Năm chuyện không may', p: 'Cả ba kế hoạch đều gặp phải 5 chuyện này. Bạn đoán trước xem: kế hoạch nào vượt qua được nhiều chuyện nhất?', need: 'Bạn đoán, xem kết quả, rồi chọn chuyện mà mình sẽ chuẩn bị thêm nhé.', note: 'Mức cần có này cũng do khóa học đặt ra, không phải số liệu khảo sát.',
      ev: [
        { t: 'Bố mẹ ốm, bạn phải về nước 1 tháng', k: 't', m: { t: 3 }, l: 'đủ tiền sống 3 tháng' },
        { t: 'Công ty ít việc, suốt 6 tháng không được làm thêm giờ', k: 't', m: { t: 4 }, l: 'đủ tiền sống 4 tháng' },
        { t: 'Người chỉ việc cho bạn nghỉ làm', k: 'q', m: { q: 2 }, l: '4 người quen' },
        { t: 'Có máy mới làm thay công việc của bạn', k: 'n', m: { n: 2 }, l: '2 chứng chỉ' },
        { t: 'Công ty đóng cửa, bạn phải tìm chỗ mới', k: 'nq', m: { n: 1, q: 3 }, l: '1 chứng chỉ và 6 người quen' }
      ], after: 'Mười giờ không đủ để chuẩn bị cho cả 5 chuyện. Vì vậy, bạn cần biết mình vẫn chưa lo được chuyện nào.' },
    { k: 'two', key: 'sig16', h: 'Khi nào thì bạn đổi kế hoạch?', p: 'Bạn hãy viết ra ngay từ lúc còn bình tĩnh. Đến lúc rối thì khó mà quyết định đúng.', need: 'Bạn viết đủ cả 2 câu nhé.',
      f: [{ k: 'a', pic: 'swap', l: 'Thấy dấu hiệu nào, vào lúc nào, thì mình sẽ chuyển từ A sang B?', ph: 'Ví dụ: Làm hết năm thứ 3 mà vẫn chưa được giao một bản vẽ nào.' }, { k: 'b', pic: 'talk', l: 'Trước khi chuyển, mình sẽ nói chuyện với ai?', ph: 'Ví dụ: Cấp trên trực tiếp, và người đã giới thiệu mình vào công ty.' }],
      voice: { ja: '親会社に頼るのではなく、自分で道を切り開く気概がないと海外では事業を発展させることができません', vi: 'Làm việc ở nước ngoài mà chỉ trông chờ vào công ty mẹ, không quyết tâm tự mình mở lối đi, thì công việc không thể phát triển được.', who: 'Người đứng đầu công ty Soltec Kogyo (薛 章彦), nói về việc giao chi nhánh Hà Nội cho một kỹ sư người Việt', d: 'JFC, 10/2025', u: 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf' },
      reads: [{ t: 'Kỹ sư Waseem: ba lần chọn lại, qua ba nước', i: 'banuoc', ia: 'Một kỹ sư mang bản vẽ đi qua ba nơi: làm đường, xây nhà, và nhà chống động đất ở Nhật', m: 2, p: [
        'Fares Waseem là kỹ sư xây dựng người Syria. Tốt nghiệp xong, anh làm đường và cống thoát nước cho tòa thị chính. Được khoảng 2 năm thì nội chiến nổ ra.',
        'Anh sang Lebanon, học thêm AutoCAD, rồi làm kỹ sư kết cấu cho hơn 15 căn biệt thự và 5 tòa nhà. Càng làm, anh càng muốn học kỹ thuật chống động đất của Nhật, dù lúc đó anh chỉ biết đúng một từ tiếng Nhật: “dōmo” (どうも).',
        'Nhờ học bổng của JICA (Cơ quan Hợp tác Quốc tế Nhật Bản), anh học xong tiến sĩ ở Okinawa, và có bốn công ty muốn nhận anh. Hôm anh đi phỏng vấn ở Yamaguchi thì có bão, chuyến bay bị hủy. Anh bay vòng qua Hiroshima, và chính Giám đốc ra sân bay đón. Hiện nay, anh đang quản lý thi công ở công ty đó.',
        'Anh Waseem đã sống ở ba nước khác nhau. Nhưng kiến thức về bê tông và kết cấu thì ở đâu cũng dùng được.'],
        q: 'Nếu phải chuyển đến một nơi khác để sống, kiến thức nào của bạn vẫn dùng được?', s: CDKS_SRC4.nin }, { t: 'Anh Ahmad: từ thực tập sinh quay lại làm kỹ sư', i: 'trongluccho', ia: 'Buổi tối, một người ngồi cạnh máy học tiếng Nhật bằng điện thoại. Ngoài cửa sổ, máy bay chưa cất cánh', m: 2, p: [
        'Anh Ahmad là người Indonesia, học ngành cơ khí ở đại học. Trong thời gian học, anh sang Nhật làm thực tập sinh 3 năm, và muốn sau này quay lại làm việc lâu dài.',
        'Tốt nghiệp xong, anh làm vận hành máy, rồi làm phiên dịch. Vì dịch COVID, có một thời gian anh không thể sang Nhật. Anh cũng đã tìm đến một nơi hỗ trợ, nhưng nơi đó không giúp anh xin được việc kỹ sư.',
        'Anh tự học tiếng Nhật bằng ứng dụng và YouTube. Đến mùa thu năm 2023, anh bắt đầu tìm việc lại. Khoảng 3 tháng sau, công ty máy Hagio Kikai Kogyo nhận anh.',
        'Trong thời gian chưa đi được, anh vẫn làm việc với máy móc và vẫn học tiếng Nhật đều.'],
        q: 'Nếu kế hoạch A phải đợi thêm 2 năm, trong 2 năm đó bạn sẽ vẫn làm đều việc gì?', s: CDKS_SRC4.ahm }] }
  ],
  saved: [['abc16', 'Ba kế hoạch'], ['st16', 'Chuyện bạn sẽ chuẩn bị thêm'], ['sig16', 'Khi nào thì đổi kế hoạch']],
  src: [CDKS_SRC4.nin, CDKS_SRC4.jfc, CDKS_SRC4.ahm]
};

/* ===================== 17 · Khó ===================== */
CDKS_ACTS[17] = {
  t: 'Khi gặp khó khăn', sub: 'Rút thẻ chuyện thật, chọn cách xử lý, lưu lại số điện thoại cần gọi', min: 10, lv: 'Khó',
  steps: [
    { k: 'deck', key: 'dk17', h: 'Rút thẻ khó khăn', p: 'Đây là sáu chuyện có thật. Bạn rút 3 thẻ, tự chọn cách xử lý trước, rồi xem người thật đã làm gì.', need: 'Bạn rút đủ 3 thẻ, và giữ lại ít nhất 1 cách mà mình sẽ dùng nhé.', min: 3, keep: 1,
      items: [
        { t: 'Không hiểu từ chuyên môn', who: 'Kandasamy (カンダサミー), người Ấn Độ, thiết kế mạch điện ở Wakayama', pic: 'chip', p: 'Kandasamy đã học tiếng Nhật 1,5 năm ở trường. Nhưng vào làm rồi mới thấy tiếng Nhật ở công ty khác hẳn. Bạn ấy không biết nên hỏi ngay, hay nên tự tìm hiểu trước đã.',
          o: [['Tự tìm hiểu trước, tối về đọc thêm', 'Đỡ làm phiền người khác, nhưng dễ hiểu sai mà không biết.'], ['Hỏi ngay, và vẽ lên bảng để kiểm tra lại', 'Lúc đầu mất thời gian của người khác, nhưng chắc chắn là hai bên hiểu giống nhau.'], ['Nhờ một đồng nghiệp biết tiếng Anh', 'Nhanh, nhưng hôm nào người đó nghỉ thì bạn không biết hỏi ai.']], a: 1,
          r: 'Kandasamy chịu khó hỏi nhiều lần, và gần đây hay vẽ lên bảng trắng khi giải thích. Công ty nói từ khi có Kandasamy, mọi người chỉ bảo cho nhau nhiều hơn trước.', k: 'Hỏi ngay, và vẽ ra để kiểm tra lại', s: 'han' },
        { t: 'Nghỉ việc rồi mới biết visa có thời hạn', who: 'Một kỹ sư phần mềm người Indonesia, sang Nhật năm 2017', pic: 'doc', p: 'Người này đã làm được 3,5 năm, xin nghỉ rồi mới bắt đầu tìm việc mới. Lúc đó, người này mới biết mình chỉ có khoảng 3 tháng. Hai tháng trôi qua, người này đã nhờ hai công ty môi giới mà vẫn chưa nơi nào nhận.',
          o: [['Đăng ký thêm vài công ty môi giới nữa', 'Có thêm cơ hội, nhưng nếu hồ sơ vẫn như cũ thì kết quả có thể cũng vẫn như cũ.'], ['Hỏi đồng nghiệp cũ xem công ty họ có đang tuyển không', 'Hơi ngại một chút, nhưng có người quen nói tốt cho mình thì công ty dễ tin hơn.'], ['Việc gì cũng nhận, miễn là giữ được visa', 'Có thu nhập ngay. Nhưng làm việc không đúng với loại visa là vi phạm luật.']], a: 1,
          r: 'Một đồng nghiệp cũ vừa đổi việc đã giới thiệu người này vào công ty mới, và công ty đã nhận. Theo luật Nhật, nếu bạn đang tích cực tìm việc thì đó là lý do chính đáng. Nhưng tốt nhất là tìm được chỗ mới rồi mới nghỉ.', k: 'Tìm được chỗ mới rồi mới nghỉ việc', s: 'wrk', s2: 'qa' },
        { t: 'Làm sai ở công trường', who: 'Nigam và Umesh, kỹ sư điện người Nepal', pic: 'crane', p: 'Lúc đó, hai bạn mới sang Nhật được khoảng 1 năm. Khi làm ở công trường của một trường đại học, hai bạn làm sai một chỗ, và người phát hiện ra là một bác thợ.',
          o: [['Xin lỗi, rồi nhờ thợ chỉ cho mình sai ở đâu', 'Lúc đó thì xấu hổ, nhưng lần sau sẽ không sai nữa.'], ['Tự sửa cho xong rồi mới báo', 'Đỡ bị mắng, nhưng nếu sửa không đúng cách thì còn hỏng thêm.'], ['Báo cho người quản lý, để người đó nói với thợ', 'Làm vậy là đúng quy trình, nhưng bạn mất dịp được học trực tiếp từ thợ.']], a: 0,
          r: 'Bác thợ giải thích kỹ là sai ở đâu, rồi còn rủ hai bạn đi ăn. Người quản lý nhận xét hai bạn chân thành, khiêm tốn và biết ơn người khác.', k: 'Nhận là mình sai, và nhờ người khác chỉ lại', s: 'aki' },
        { t: 'Không có bạn bè ở Nhật', who: 'May, người Myanmar, kỹ sư ở SOLIZE từ 2019', pic: 'heart', p: 'Trước khi sang Nhật, May lo nhất là không có bạn. Giám đốc Suzuki của công ty Suzuki Hightech ở Yamagata cũng nói: với người nước ngoài, khổ nhất là cô đơn.',
          o: [['Chơi với người cùng nước cho đỡ nhớ nhà', 'Thấy dễ chịu ngay, nhưng tiếng Nhật sẽ chậm tiến bộ.'], ['Tham gia một lớp gần nhà, học môn mình thích', 'Vài buổi đầu sẽ ngại, nhưng tuần nào bạn cũng gặp lại những người đó nên dần dần sẽ quen.'], ['Tập trung làm việc đã, bạn bè để sau hãy tính', 'Công việc tiến bộ nhanh, nhưng lúc mệt thì không có ai để nói chuyện.']], a: 1,
          r: 'May đi tập yoga và quen được bạn ở đó. Đến kỳ nghỉ dài, May cùng bạn đi chèo thuyền và bay dù lượn.', k: 'Tham gia một lớp để tuần nào cũng gặp mọi người', s: 'sol', s2: 'jcci' },
        { t: 'Đề thi lấy bằng toàn tiếng Nhật', who: 'Hai kỹ sư nước ngoài ngành xây dựng, gọi là F và H trong khảo sát năm 2021', pic: 'docpen', p: 'Muốn lên quản lý, hai người này cần có bằng quốc gia cấp cao dành cho kỹ sư (技術士, gijutsushi). Nhưng đề thi chỉ có tiếng Nhật, và phải viết tay bài luận. Vì vậy, người nước ngoài phải mất nhiều năm hơn mới đậu.',
          o: [['Bỏ bằng này, đi hướng khác', 'Đỡ mất nhiều năm, nhưng bạn sẽ không vào được nhiều vị trí quản lý.'], ['Vẫn ôn thi, chấp nhận lâu hơn người Nhật', 'Chậm, nhưng càng ôn thì càng hiểu sâu nghề của mình.'], ['Lấy các bằng dễ hơn trước, rồi mới thi bằng này', 'Sớm có kết quả, nhưng lấy được bằng này thì muộn hơn.']], a: -1,
          r: 'Hai người này nghĩ khác hẳn nhau. F thấy mình không còn cách nào để đi lên ở Nhật nữa. Còn H thì xem thời gian ôn thi dài là dịp để hiểu sâu chuyên môn. Cùng một khó khăn, mỗi người nghĩ một cách, và không ai sai cả.', k: 'Tự hỏi trước: hướng đi của mình có cần bằng này không?', s: 'jsce' },
        { t: 'Việc gì cũng làm, mà không giỏi hẳn việc nào', who: 'Một kỹ sư điều hòa, thông gió 28 tuổi, tốt nghiệp Bách khoa Hà Nội, hơn 4 năm ở Nhật', pic: 'aircon', p: 'Kỹ sư này có thu nhập khoảng 900 triệu đồng mỗi năm, làm quản lý thi công điều hòa và đường ống. Nhưng ngày nào người này cũng thấy mình “như một cái máy”, việc gì cũng biết một ít mà không sâu việc nào. Bố mẹ thì lại ở xa.',
          o: [['Xin công ty cho làm sâu vào một mảng', 'Vẫn giữ được thu nhập. Nhưng nếu công ty đang cần người lo chung nhiều việc thì có thể sẽ không đồng ý.'], ['Chuyển sang công ty chỉ chuyên một mảng', 'Học được sâu hơn, nhưng phải làm quen lại từ đầu.'], ['Về Việt Nam để ở gần bố mẹ', 'Được ở gần gia đình. Nhưng kỹ sư này lo là lương chỉ còn khoảng 20 triệu đồng mỗi tháng.']], a: -1,
          r: 'Kỹ sư này viết thư hỏi ý kiến độc giả báo VnExpress, và lúc viết thì vẫn chưa quyết định. Lương cao thôi thì chưa đủ để thấy vui với nghề. Mỗi năm, bạn nên tự hỏi xem mình đang giỏi lên ở việc nào.', k: 'Mỗi năm chọn một việc để làm thật sâu', s: 'vne' }
      ], after: 'Không có cách nào đúng với tất cả mọi người. Nhưng phần lớn chuyện khó sẽ nhẹ đi khi bạn nói ra với một người khác.' },
    { k: 'phone', key: 'ph17', h: 'Gọi cho ai bây giờ?', p: 'Có những chuyện bạn không tự xử lý được. Bạn bấm vào một chuyện, rồi bấm vào nơi cần gọi.', need: 'Bạn ghép đủ cả 5 chuyện nhé.', ord: [2, 4, 0, 3, 1],
      items: [
        { t: 'Đã ba tháng nay công ty không trả tiền làm thêm giờ.', n: 'Tư vấn điều kiện lao động', num: '0120-531-406', h: 'Miễn phí. Tiếng Việt: thứ Ba, Tư, Sáu 17–22 giờ; thứ Bảy, Chủ nhật 9–21 giờ.', pic: 'yen', no: 'Đây là chuyện về tiền lương và giờ làm.', s: 'rod' },
        { t: 'Bạn sắp đổi việc, nhưng không rõ visa có phải đổi theo không.', n: 'Trung tâm thông tin của Cục Xuất nhập cảnh', num: '0570-013904', h: 'Thứ Hai đến thứ Sáu, 8 giờ 30 đến 17 giờ 15. Có tiếng Việt.', pic: 'doc', no: 'Đây là chuyện về visa.', s: 'isa' },
        { t: 'Đồng nghiệp bị ngã từ giàn giáo xuống, không đứng dậy được.', n: 'Xe cấp cứu', num: '119', h: 'Gọi được 24 giờ, miễn phí. Bạn nói “Kyūkyū desu” (救急です, em gọi cấp cứu), rồi đọc địa chỉ.', pic: 'pulse', no: 'Chuyện này gấp lắm, chậm từng phút cũng nguy hiểm.', s: 0 },
        { t: 'Cả tháng nay bạn không ngủ được, cũng không muốn gặp ai.', n: 'Đường dây lắng nghe Yorisoi', num: '0120-279-338', h: 'Miễn phí. Bạn nghe hướng dẫn rồi bấm số 2 để chọn tiếng nước ngoài. Một số ngày có người nói tiếng Việt, bạn xem lịch trên trang web.', pic: 'heart', no: 'Lúc này bạn cần một người lắng nghe mình, bằng tiếng Việt.', s: 'yori' },
        { t: 'Bạn không theo kịp công việc mới, tuần nào cũng bị trễ.', n: 'Cấp trên hoặc người chỉ việc', num: 'Em có chuyện muốn xin ý kiến ạ.', h: 'Bạn có thể mở lời bằng câu này. Tiếng Nhật là: ちょっと 相談が あります。', pic: 'team', no: 'Chuyện trong nhóm thì nên nói với người trong nhóm trước.', s: 0 }
      ], after: 'Bạn lưu ảnh này vào máy trước khi bay nhé. Đến lúc cần thì không phải đi tìm nữa.' }
  ],
  saved: [['dk17', 'Cách mình sẽ dùng khi gặp khó khăn']],
  src: [CDKS_SRC4.han, CDKS_SRC4.wrk, CDKS_SRC4.qa, CDKS_SRC4.aki, CDKS_SRC4.sol, CDKS_SRC4.jcci, CDKS_SRC4.jsce, CDKS_SRC4.vne, CDKS_SRC4.rod, CDKS_SRC4.isa, CDKS_SRC4.yori]
};

(function () {
  var G = CDKS_GA;
  G.arr[14] = 'Gần đây có một bể nước khổng lồ nằm sâu trong lòng núi. Ở ga này, bạn sẽ xếp lịch một tuần vừa làm vừa học.';
  G.arr[15] = 'Tỉnh Shizuoka là quê của ông Honda Soichiro. Ở ga này, bạn sẽ xem 5 hướng đi, mỗi hướng là chuyện của một người thật.';
  G.arr[16] = 'Tokyo là nơi có Shinkansen và chiếc máy Walkman đầu tiên. Ở ga này, bạn sẽ làm kế hoạch A, B và C.';
  G.arr[17] = 'Hãng Hitachi ra đời ở tỉnh Ibaraki, ngay cạnh tỉnh này. Ở ga này, bạn sẽ chuẩn bị trước cho những lúc gặp khó khăn.';
  G.parts[14] = [['Xếp lịch 7 ngày', 'Đoán 3 con số thật, rồi xếp lịch một tuần của bạn', 1, 2, 5], ['Một tuần nhiều chuyện xảy ra', 'Làm thêm giờ, bị cảm, và hai điều bạn vẫn giữ', 3, 3, 3], ['Khi nào nên hỏi', 'Hỏi ngay, để sau hãy hỏi, hay tự tra', 4, 4, 2]];
  G.parts[15] = [['Năm hướng đi, ba vé', 'Đặt mình vào vị trí của người thật rồi chọn', 1, 1, 8], ['Hướng của bạn', 'Chọn 1 hướng, và xem mình còn thiếu điều gì', 2, 2, 3]];
  G.parts[16] = [['Chuẩn bị cho A, B, C', 'Tiền để dành, chứng chỉ, người quen trong ngành', 1, 1, 4], ['Năm chuyện không may', 'Kế hoạch nào vượt qua được nhiều chuyện nhất', 2, 2, 3], ['Khi nào thì đổi kế hoạch', 'Dấu hiệu để đổi, và người cần nói chuyện trước', 3, 3, 3]];
  G.parts[17] = [['Rút thẻ khó khăn', 'Chuyện thật của các kỹ sư nước ngoài', 1, 1, 6], ['Gọi cho ai bây giờ', 'Năm nơi có thể giúp bạn, lưu lại thành ảnh', 2, 2, 4]];
  G.keep[14] = { k: ['Phần lớn thời gian học là sau giờ làm, nên bạn cần tự xếp lịch cho mình.', 'Lịch tốt là lịch mà đến tuần bận nhất bạn vẫn theo được.', 'Chuyện gấp thì hỏi ngay. Chuyện không gấp thì gom lại rồi hỏi một lần.'], do: 'Trong 5 ngày tới, bạn thử học đúng mức tối thiểu mà mình vừa viết.', eng: 'Super-Kamiokande có khoảng 11.200 cảm biến. Mỗi cái chỉ ghi được một chút ánh sáng, phải gộp tất cả lại mới có kết quả. Mỗi ngày bạn học mười phút thì lâu dần cũng cộng lại thành nhiều như vậy.' };
  G.keep[15] = { k: ['Đi hướng nào thì cũng được điều này và mất điều kia.', 'Ngoài đời ít ai đi thẳng một mạch. Nhiều người phải đổi việc rồi mới tìm được chỗ hợp với mình.', 'Trước khi chọn một hướng, bạn hãy hỏi xem công ty có tạo điều kiện để đi theo hướng đó không.'], do: 'Tìm một người đang đi theo hướng bạn chọn, và hỏi xem người đó đã phải đánh đổi những gì.', eng: 'Năm 1946, ông Honda chỉ mới gắn động cơ cũ vào xe đạp. Mười hai năm sau, hãng mới làm ra chiếc Super Cub. Nhiều người cũng vậy, vừa làm vừa tìm ra hướng đi của mình.' };
  G.keep[16] = { k: ['Kế hoạch có thể thay đổi. Còn tay nghề và những người bạn quen thì vẫn luôn đi theo bạn.', 'Không có kế hoạch nào lo được hết mọi chuyện. Bạn cần biết mình còn chưa lo được chuyện nào.', 'Dấu hiệu để đổi kế hoạch thì nên viết ra từ trước.'], do: 'Kể cho gia đình nghe kế hoạch A và B của bạn, rồi hỏi xem mọi người lo nhất chuyện gì.', eng: 'Kỹ sư Matsudaira là người tìm ra nguyên nhân khiến máy bay bị rung. Sau năm 1945, ông chuyển sang ngành đường sắt, và nhờ hiểu biết đó mà Shinkansen chạy êm. Ông đổi ngành nhưng vẫn dùng được kiến thức cũ.' };
  G.keep[17] = { k: ['Khó khăn mà bạn gặp thường đã có người gặp trước rồi.', 'Nếu bạn nói sớm với một ai đó thì chuyện nhỏ sẽ không thành chuyện lớn.', 'Có những số điện thoại nghe được tiếng Việt. Bạn nhớ lưu lại trước khi bay nhé.'], do: 'Lưu ảnh số điện thoại vào máy, rồi gửi cho một người bạn cùng lớp.', eng: 'Động cơ mua về dùng ở mỏ Hitachi hay bị cháy. Ông Odaira sửa nhiều nên hiểu rõ máy, rồi tự làm ra được động cơ của mình. Mỗi lần giải quyết được một chuyện khó, bạn cũng giỏi lên thêm một chút.' };
})();
