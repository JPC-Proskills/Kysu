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
  iit: ['note: vì sao một kỹ sư IIT rời Nhật sau nửa năm, 22/11/2025', 'https://note.com/arielgrande/n/ne994331ce02a'],
  jsce: ['Khảo sát 13 kỹ sư nước ngoài ngành xây dựng ở Nhật, phỏng vấn năm 2021', 'https://s-gb.net/site/wp-content/uploads/2022/10/5_yamada.pdf'],
  jcci: ['Nissho Assist Biz: công ty Suzuki Hightech, 2/8/2024', 'https://ab.jcci.or.jp/article/99968/'],
  rod: ['Bộ Lao động Nhật: đường dây tư vấn cho lao động nước ngoài', 'https://www.check-roudou.mhlw.go.jp/soudan/foreigner.html'],
  isa: ['Cục Xuất nhập cảnh Nhật: trung tâm thông tin cho người nước ngoài', 'https://www.moj.go.jp/isa/consultation/center/index.html'],
  yori: ['Yorisoi Hotline: tư vấn bằng tiếng nước ngoài', 'https://www.since2011.net/?p=4579']
};

/* năm hướng đi: dùng ở ga 15 và 16 */
var CDKS_DIRS = [
  { v: 'cg', t: 'Đi sâu chuyên môn', pic: 'cad', c: '#2C5BC4' },
  { v: 'ql', t: 'Lên quản lý', pic: 'team', c: '#7A55D3' },
  { v: 'dc', t: 'Đổi công ty ở Nhật', pic: 'swap', c: '#C46A12' },
  { v: 've', t: 'Về nước, làm cho công ty Nhật', pic: 'plane', c: '#137A45' },
  { v: 'mo', t: 'Mở công ty của mình', pic: 'office', c: '#C2402C' }
];

/* ===================== 14 · Vừa ===================== */
CDKS_ACTS[14] = {
  t: 'Lịch một tuần vừa làm vừa học', sub: 'Xếp lịch 7 ngày, rồi xem lịch có chịu được một tuần bận không', min: 14, lv: 'Vừa',
  steps: [
    { k: 'gnum', key: 'gn14', h: 'Họ học lúc nào?', p: 'Ba con số thật. Bạn kéo thanh để đoán, rồi chốt.', need: 'Bạn đoán đủ 3 con số nhé.',
      items: [
        { pic: 'factory', t: 'Tăng ca trung bình', q: 'Người làm toàn thời gian trong ngành {ng} ở Nhật tăng ca trung bình bao nhiêu giờ mỗi tháng?', max: 60, u: 'giờ', a: 14.7, ax: 13.3, w: 'Tức là hơn 3 giờ mỗi tuần. Đây là số trung bình. Tháng gấp việc sẽ cao hơn nhiều, nên lịch học phải chịu được cả những tuần đó.', s: 'maikin' },
        { pic: 'house', t: 'Kỹ sư quê Nghệ An, thiết kế nhà gỗ ở Shizuoka', q: 'Anh hết giờ làm lúc 17 giờ 30. Mỗi ngày anh tự học bao nhiêu phút?', max: 240, st: 10, u: 'phút', a: 120, w: 'Hơn 2 giờ mỗi ngày, cộng một buổi học online miễn phí mỗi tuần. Anh đậu N3 sau khoảng 1,5 năm ở Nhật.', s: 'kokoro' },
        { pic: 'wrench', t: 'Nigam và Umesh, hai kỹ sư điện người Nepal ở Tokyo', q: 'Công ty mở lớp tiếng Nhật cho hai bạn. Mỗi tuần mấy giờ?', max: 15, u: 'giờ', a: 2, w: 'Chỉ 2 giờ. Phần còn lại hai bạn tự học ở nhà hằng ngày. Sau khoảng 1 năm ở Nhật, Nigam đã đậu bằng thợ điện hạng 2 (第二種電気工事士).', s: 'aki' }
      ], after: 'Lớp học chỉ là phần nhỏ. Phần lớn giờ học nằm sau giờ làm, nên bạn phải tự xếp.' },
    { k: 'week', key: 'week14', h: 'Tuần của bạn ở Nhật', p: 'Chọn một việc, rồi bấm vào ô trống để xếp.', need: 'Bạn xếp gần kín tuần và xử lý các chỗ màu đỏ nhé.',
      pal: [['jp', 'Tiếng Nhật', 'jp', '#2C5BC4'], ['ng', 'Học nghề', 'wrench', '#7A55D3'], ['nha', 'Việc nhà', 'house', '#C46A12'], ['ngh', 'Nghỉ ngơi', 'heart', '#137A45'], ['goi', 'Gọi về nhà', 'phone', '#B03A6A']],
      after: 'Lịch này ổn trong một tuần bình thường. Màn sau là một tuần không bình thường.' },
    { k: 'shock', key: 'shock14', h: 'Tuần này nhiều chuyện xảy ra', p: 'Ba chuyện rơi vào đúng lịch bạn vừa xếp. Với mỗi chuyện, bạn chọn một cách.', need: 'Bạn xử lý đủ 3 chuyện nhé.',
      ev: [
        { t: 'Thứ Ba và thứ Năm tăng ca đến 21 giờ', pic: 'factory', l: [[1, 1], [1, 2], [3, 1], [3, 2]] },
        { t: 'Thứ Tư bạn bị cảm, cả tối phải nằm nghỉ', pic: 'pulse', l: [[2, 1], [2, 2], [2, 3]] },
        { t: 'Chủ Nhật đồng nghiệp rủ đi chơi từ trưa đến chiều', pic: 'team', l: [[6, 1], [6, 2]], soc: 1 }
      ] },
    { k: 'bins', key: 'bin14', h: 'Hỏi ngay, hỏi sau hay tự tra?', p: 'Người chỉ việc của bạn cũng bận. Trong một ngày bạn có 6 điều chưa rõ. Bạn xếp từng điều.', need: 'Bạn xếp đủ 6 điều nhé.',
      bins: [['now', 'Hỏi ngay', 'stop'], ['lat', 'Gom lại, hỏi một lần', 'talk'], ['self', 'Tự tra', 'magnify']],
      items: [
        { t: 'Máy kêu khác mọi ngày.', a: 'now', w: 'Máy có thể đang hỏng, hoặc nguy hiểm cho người đứng gần. Báo ngay, dù bạn chưa chắc.' },
        { t: 'Trên bản vẽ ghi 2-φ12. Bạn chưa biết ký hiệu này.', a: 'self', w: 'Sách vẽ kỹ thuật có: 2 lỗ đường kính 12 mm. Tra rồi ghi vào sổ, lần sau không phải tra nữa.' },
        { t: 'Vì sao chi tiết này phải đo 3 lần, không phải 1 lần?', a: 'lat', w: 'Câu này rất nên hỏi, nhưng không gấp. Hỏi lúc người chỉ việc rảnh thì được giải thích kỹ hơn.' },
        { t: 'Cấp trên dặn 例のやつ (cái hôm trước) phải xong trước 15 giờ. Bạn không biết là cái nào.', a: 'now', w: 'Có giờ phải xong mà chưa rõ việc thì hỏi ngay. Làm nhầm sẽ mất cả buổi.' },
        { t: 'Trong email có một chữ Hán bạn chưa đọc được.', a: 'self', w: 'Điện thoại tra được trong 10 giây. Tra xong mà cả câu vẫn khó hiểu thì mới hỏi.' },
        { t: 'Bản vẽ của bạn bị sửa 5 chỗ. Bạn chưa hiểu 3 chỗ.', a: 'lat', w: 'Bạn đánh dấu 3 chỗ, viết sẵn mình hiểu thế nào, rồi mang bản vẽ ra hỏi một lần.' }
      ], after: 'Hỏi nhiều không có hại. Hỏi lại cùng một câu nhiều lần thì có. Vì vậy, hỏi xong bạn ghi lại ngay.' },
    { k: 'two', key: 'low14', h: 'Hai điều bạn giữ dù bận', p: 'Bạn viết cho tuần bận nhất, đừng viết cho tuần đẹp nhất.', need: 'Bạn viết cả 2 câu nhé.',
      f: [{ k: 'a', pic: 'calendar', l: 'Tuần bận nhất, mình vẫn học gì, lúc nào, bao nhiêu phút?', ph: 'Ví dụ: Nghe 10 phút trên tàu đi làm, thứ Hai đến thứ Sáu.' }, { k: 'b', pic: 'heart', l: 'Buổi nào trong tuần mình không học gì cả?', ph: 'Ví dụ: Tối thứ Sáu, để gọi về nhà và ngủ sớm.' }] }
  ],
  saved: [['week14', 'Lịch một tuần'], ['low14', 'Hai điều giữ dù bận']],
  src: [CDKS_SRC4.maikin, CDKS_SRC4.kokoro, CDKS_SRC4.aki]
};

/* ===================== 15 · Khó ===================== */
CDKS_ACTS[15] = {
  t: 'Năm hướng đi sau này', sub: 'Năm hướng, mỗi hướng một người thật. Bạn có 3 vé', min: 17, lv: 'Khó',
  steps: [
    { k: 'fair', key: 'fair15', h: 'Bạn có 3 vé', p: 'Mỗi hướng có chuyện của một người thật. Mở một hướng thì mất 1 vé.', need: 'Bạn dùng hết 3 vé nhé.', max: 3,
      d: {
        cg: { n: 'Mahmoud', r: 'Người Ai Cập, kỹ sư AI ở công ty SOLIZE',
          p: [['Ở đại học', 'Nghiên cứu năng lượng địa nhiệt, học cao học ở Nhật.'], ['2020', 'Thích lập trình và AI hơn, nên chọn SOLIZE để được làm mảng này.'], ['Bây giờ', 'Làm phần nhận biết đồ vật bằng hình ảnh cho xe nhỏ tự chạy.']],
          q: 'Công ty có hai đường đi lên: chuyên gia và quản lý. Nếu là Mahmoud, bạn chọn đường nào?', o: ['Chuyên gia, chỉ làm AI', 'Quản lý một nhóm làm AI', 'Chưa chọn, làm thêm vài năm'], a: [0],
          w: 'Mahmoud muốn đi đường chuyên gia và trở thành chuyên gia về AI. Công ty có sẵn đường này, nên không cần lên quản lý mới được đi lên.', s: 'sol',
          y: 'Được làm sâu đúng thứ mình thích.', x: 'Phải học mãi. Công nghệ đổi thì mình phải đổi theo.', c: 'Không phải công ty nào cũng có đường riêng cho chuyên gia. Bạn nên hỏi điều này lúc phỏng vấn.',
          e: { n: 'Petrus, tiến sĩ người Indonesia', p: 'Vào công ty mạ Suzuki Hightech ở Yamagata khi chưa biết gì về mạ. Đồng nghiệp Nhật dạy từ đầu. Sau đó Petrus làm trong nhóm phát triển mảng mới về linh kiện siêu nhỏ (MEMS). Đi sâu không có nghĩa là chỉ làm đúng thứ đã học.', s: 'dia' } },
        ql: { n: 'Venkatesh Aditya', jn: 'ベンカティシュ・アディティヤ', r: 'Người Ấn Độ, trưởng nhóm thiết kế ở công ty làm van và bơm nhỏ, Nagoya',
          p: [['2021', 'Vào công ty Takasago Denki Kogyo.'], ['2023', 'Công ty tuyển thêm 4 kỹ sư từ Ấn Độ. Vài kỹ sư Nhật lo khó nói chuyện với nhau.']],
          q: 'Bạn được giao quản lý 4 người mới. Bạn làm gì trước?', o: ['Kèm 4 người mới, để họ hỏi mình trước khi làm', 'Mở lớp tiếng Anh cho đồng nghiệp Nhật', 'Yêu cầu mọi người chỉ nói tiếng Nhật'], a: [0, 1],
          w: 'Aditya làm cả hai việc đầu. Bốn người mới hỏi Aditya trước khi làm. Aditya cũng mở lớp tiếng Anh trong công ty, nên hai bên cùng học tiếng của nhau.', s: 'taka',
          y: 'Được quyết định, và giúp được người đi sau.', x: 'Ít giờ làm kỹ thuật hơn. Người trong nhóm làm sai thì mình cũng chịu trách nhiệm.', c: 'Tiếng Nhật phải đủ để giải thích, xin lỗi và báo cáo thay cho cả nhóm.',
          e: { n: 'Giám đốc nhà máy người Việt ở Daifuku Tekkosho', p: 'Công ty làm chi tiết máy cỡ lớn, 16 người thì 12 người Việt. Một kỹ sư người Việt gắn bó lâu năm đã được giao chức Giám đốc nhà máy. Chủ công ty nói đang nghĩ đến người này như người kế nhiệm mình.', s: 'prex' } },
        dc: { n: 'Soe Lin Htet', jn: 'ソウリンテッ', r: 'Người Myanmar, học cơ khí tàu biển',
          p: [['2019', 'Sang Nhật, làm ở công ty thiết kế tàu, xếp vị trí máy trong buồng máy.'], ['Sau 2,5 năm', 'Muốn tự làm ra máy, không chỉ xếp chỗ cho máy.']],
          q: 'Công ty không có việc bạn muốn. Bạn làm gì?', o: ['Nghỉ, nhận việc nào có trước', 'Ở lại và xin được chuyển việc', 'Vừa làm vừa ôn bằng thiết kế máy, đậu rồi mới đi'], a: [0],
          w: 'Soe Lin Htet chuyển sang một nhà máy thực phẩm đông lạnh, làm cả ca đêm, rồi bị ốm và phải nghỉ. Trong lúc nghỉ, Soe Lin Htet ôn bằng thiết kế máy. Từ tháng 6/2022 mới được thiết kế máy. Nay làm thiết bị cho tàu điện, và đã tự đậu N1.', s: 'sse',
          y: 'Có thể đến gần đúng việc mình muốn hơn.', x: 'Mỗi lần đổi là làm quen lại từ đầu. Đổi vội có thể xa hơn chỗ cũ.', c: 'Nghỉ việc rồi mà 3 tháng liền không làm, cũng không tìm việc, thì có thể bị thu hồi visa. Việc mới khác loại thì phải xin đổi visa.', cs: 'qa',
          e: { n: 'Kỹ sư Darelihan (ダレリハン), người Trung Quốc', p: 'Làm ở 2 công ty xây dựng ở Nhật rồi mới vào PAL Kozo năm 2019. Chỗ thứ ba này có nhiều người giỏi thiết kế 3D để học, nên Darelihan muốn ở lâu dài.', s: 'pal' } },
        ve: { n: 'Vũ Thế Mạnh', jn: 'ブ テ マイン', r: 'Người Việt, công ty Soltec Kogyo',
          p: [['4 năm ở Nhật', 'Làm ở bộ phận nước ngoài của công ty mẹ. Vừa làm vừa học xong bằng MBA của Mỹ.'], ['2022', 'Công ty mở chi nhánh ở Hà Nội với khoảng 20 người. Lúc đầu chưa có khách nào.']],
          q: 'Bạn khoảng 30 tuổi. Công ty muốn giao chi nhánh Hà Nội cho bạn. Bạn chọn thế nào?', o: ['Nhận làm Giám đốc ngay', 'Làm Phó Giám đốc trước', 'Ở lại Nhật thêm vài năm'], a: [1],
          w: 'Anh Mạnh làm Phó Giám đốc trước, rồi thành Giám đốc vào tháng 1/2025. Chi nhánh tăng từ khoảng 20 lên khoảng 160 người. Công ty nói họ chọn anh vì cách nghĩ của người quản lý và vì khách hàng tin anh.', s: 'jfc',
          y: 'Gần gia đình, và có thể lên vị trí cao sớm.', x: 'Phải tự tìm khách, tuyển người. Công ty mẹ ở xa.', c: 'Hỏi công ty có nhà máy hoặc chi nhánh ở nước mình không, và ai đang quản lý nơi đó.',
          e: { n: 'Kỹ sư R, người Malaysia', p: 'Học cơ khí ở Đại học Meiji, thiết kế máy ở Nhật 3 năm rồi muốn về nước. Nhưng nhiều hãng nước ngoài ở Malaysia chỉ sản xuất, còn thiết kế thì làm ở trụ sở. Về nước, R phải đổi hướng nghề. Vì vậy nên tìm hiểu việc ở quê trước khi về.', s: 'mly' } },
        mo: { n: 'Trần Ngọc Phúc', r: 'Người Huế, lập công ty Metran ở Saitama',
          p: [['1968', '21 tuổi, sang Nhật du học. Sau đó tốt nghiệp kỹ sư ở Đại học Tokai.'], ['Đi làm', 'Vào một công ty thiết bị y tế, nhận những mảng khó mà ít ai muốn làm.'], ['1982', 'Máy thở cho trẻ sinh non của ông được giải nhất một cuộc thi ở Mỹ.']],
          q: 'Năm 1984, gia đình bạn có khoảng 6,5 triệu yên tiết kiệm. Bạn làm gì?', o: ['Nghỉ việc, mở công ty', 'Ở lại, xin lập nhóm riêng trong công ty', 'Mang kỹ thuật về Việt Nam'], a: [0],
          w: 'Ông dùng số tiền đó để lập Metran. Nhưng ở Mỹ, máy phải mất gần 20 năm mới được dùng nhiều. Đến năm 2012, máy của Metran có ở khoảng 90% phòng hồi sức sơ sinh tại Nhật.', s: 'met', s2: 'met2',
          y: 'Được làm thứ mình tin là cần.', x: 'Tiền của gia đình cũng chịu rủi ro. Có thể nhiều năm chưa thấy kết quả.', c: 'Từ 16/10/2025, visa Kinh doanh, Quản lý cần vốn từ 30 triệu yên, ít nhất 1 nhân viên toàn thời gian, và 3 năm quản lý hoặc bằng thạc sĩ trở lên. Trong công ty phải có người giỏi tiếng Nhật cỡ N2.', cs: 'biz',
          e: { n: 'Rosen Diankov, sinh ở Bulgaria, lớn lên ở Mỹ', p: 'Sang Đại học Tokyo làm nghiên cứu năm 2010. Năm 2011 cùng Takino Issei, một người làm kinh doanh, lập công ty robot Mujin. Đến 2021, công ty có khoảng 170 người, kỹ sư đến từ 27 nước. Người giỏi kỹ thuật không cần tự làm hết mọi việc.', s: 'muj' } }
      }, after: 'Bạn đã dùng hết vé. Hai hướng còn lại vẫn mở để đọc sau, không bắt buộc.' },
    { k: 'lack', key: 'lack15', h: 'Bạn còn thiếu gì?', p: 'Với mỗi hướng vừa xem, bạn chọn 1 hoặc 2 điều mình còn thiếu nhất.', need: 'Bạn chọn cho cả 3 hướng nhé.',
      o: [['jp', 'Tiếng Nhật N2 trở lên'], ['bang', 'Bằng cấp trong nghề'], ['sau', 'Vài năm làm sâu một việc'], ['nguoi', 'Kinh nghiệm dẫn người'], ['tien', 'Tiền vốn'], ['quen', 'Người quen trong nghề']] },
    { k: 'quiz', key: 'q153', h: 'Nếu sau này muốn mở công ty', p: 'Ba năm nữa bạn có N2, 5 triệu yên và visa Kỹ sư.', q: 'Cách nào khả thi nhất để có công ty của mình ở Nhật?', need: 'Bạn chọn 1 câu nhé.',
      opts: [
        { t: 'Mở công ty ngay, làm một mình cho đỡ tốn.', w: 'Từ 10/2025, visa Kinh doanh, Quản lý cần vốn từ 30 triệu yên và ít nhất 1 nhân viên toàn thời gian.' },
        { t: 'Đi làm tiếp, lên quản lý đủ 3 năm, rồi góp vốn cùng người khác.', ok: 1, w: 'Cách này lo được cả ba điều: kinh nghiệm quản lý, vốn và người cùng làm.' },
        { t: 'Lập công ty, rồi giữ visa Kỹ sư để điều hành.', w: 'Visa Kỹ sư là để làm kỹ thuật theo hợp đồng. Người điều hành công ty cần visa khác.' },
        { t: 'Đợi có vĩnh trú rồi mở.', w: 'Có vĩnh trú thì không cần visa kinh doanh. Nhưng thường phải ở Nhật khoảng 10 năm, nên lâu hơn nhiều.' }
      ], after: 'Luật có thể đổi. Trước khi quyết định, bạn đọc lại trang của Cục Xuất nhập cảnh Nhật.' },
    { k: 'lean', key: 'lean15', h: 'Bạn đang nghiêng về hướng nào?', p: 'Chọn 1 trong 3 hướng đã xem. Ở ga 16, hướng này sẽ là kế hoạch A.', need: 'Bạn chọn 1 hướng và viết cả 2 câu nhé.', l1: 'Vì sao bạn chọn hướng này?', p1: 'Ví dụ: Mình thích ngồi tìm lỗi hơn là họp.', l2: 'Điều gì sẽ làm bạn đổi ý?', p2: 'Ví dụ: Nếu sau 3 năm công ty không có việc thiết kế.' }
  ],
  saved: [['lean15', 'Hướng đang nghiêng về'], ['lack15', 'Điều còn thiếu cho từng hướng']],
  src: [CDKS_SRC4.sol, CDKS_SRC4.dia, CDKS_SRC4.taka, CDKS_SRC4.prex, CDKS_SRC4.sse, CDKS_SRC4.pal, CDKS_SRC4.jfc, CDKS_SRC4.mly, CDKS_SRC4.met, CDKS_SRC4.met2, CDKS_SRC4.muj, CDKS_SRC4.biz, CDKS_SRC4.qa]
};

/* ===================== 16 · Khó ===================== */
CDKS_ACTS[16] = {
  t: 'Kế hoạch A, B, C', sub: 'Mỗi kế hoạch 10 đồng xu, rồi thử với 5 chuyện không may', min: 15, lv: 'Khó',
  steps: [
    { k: 'cross', key: 'cr16', h: 'Kế hoạch của Waseem', p: 'Fares Waseem là kỹ sư xây dựng người Syria. Ba lần phải chọn lại. Bạn đoán từng lần.', need: 'Bạn đi hết 3 lần chọn nhé.', s: 'nin',
      st: [
        { y: 'Syria', pic: 'bridge', p: 'Tốt nghiệp kỹ sư, làm khoảng 2 năm ở tòa thị chính: đường, cống thoát nước. Rồi nội chiến nổ ra.', q: 'Waseem làm gì tiếp?', o: ['Sang Lebanon, giám sát đổ bê tông', 'Ở lại, đổi sang nghề khác', 'Xin học tiếp ở châu Âu'], a: 0, w: 'Ở Lebanon, Waseem học thêm AutoCAD, rồi làm kỹ sư kết cấu cho hơn 15 biệt thự và 5 tòa nhà, có tính cả động đất.' },
        { y: 'Lebanon', pic: 'crane', p: 'Càng làm, Waseem càng muốn học kỹ thuật chống động đất của Nhật. Nhưng không quen ai ở Nhật, và chỉ biết một từ: どうも.', q: 'Làm sao để sang được Nhật?', o: ['Tự học đến N3 rồi xin việc', 'Xin học bổng JICA', 'Nhờ công ty môi giới'], a: 1, w: 'Waseem được học bổng, sang Đại học Ryukyu ở Okinawa và học xong chương trình tiến sĩ. Đề tài cũng là bê tông và động đất.' },
        { y: 'Okinawa', pic: 'plane', p: 'Bốn công ty muốn nhận: ở Okinawa, Gunma, Tokyo và Yamaguchi. Đúng ngày phỏng vấn ở Yamaguchi thì có bão, chuyến bay bị hủy.', q: 'Waseem chọn công ty nào?', o: ['Tokyo, vì nhiều việc', 'Okinawa, vì đã quen', 'Yamaguchi, dù phải đi vòng'], a: 2, w: 'Waseem bay vòng qua Hiroshima, và Giám đốc công ty tự ra sân bay đón. Nay Waseem quản lý thi công ở đó, vừa làm vừa ôn thi bằng cấp.' }
      ], after: 'Kế hoạch đổi ba lần, nơi sống đổi ba nước. Nhưng kiến thức về bê tông và kết cấu thì lần nào cũng dùng được.' },
    { k: 'abc', key: 'abc16', h: 'Ba kế hoạch, mỗi kế hoạch 10 đồng', p: 'Kế hoạch B dùng khi A không đi được. Kế hoạch C dùng khi cả A và B đều không đi được.', need: 'Bạn chọn 3 hướng khác nhau và chia đủ 10 đồng cho mỗi kế hoạch nhé.',
      c: [['t', 'Tiền', 'coins', 'tiền để dành'], ['n', 'Tay nghề', 'wrench', 'bằng cấp, việc khó đã làm'], ['q', 'Người quen', 'team', 'người trong nghề mà bạn giữ liên lạc']] },
    { k: 'storm', key: 'st16', h: 'Năm chuyện không may', p: 'Cả ba kế hoạch đều gặp 5 chuyện này. Bạn đoán trước: kế hoạch nào chịu được nhiều chuyện nhất?', need: 'Bạn đoán, xem kết quả, rồi chọn chuyện sẽ lo thêm nhé.', note: 'Mức cần có do khóa học đặt ra để bạn tập tính, không phải số liệu khảo sát.',
      ev: [
        { t: 'Bố mẹ ốm, bạn phải về nước 1 tháng', k: 't', m: 3, l: 'Tiền từ 3' },
        { t: 'Công ty ít việc, 6 tháng không có tăng ca', k: 't', m: 4, l: 'Tiền từ 4' },
        { t: 'Người chỉ việc cho bạn nghỉ làm', k: 'q', m: 3, l: 'Người quen từ 3' },
        { t: 'Máy mới làm thay việc của bạn', k: 'n', m: 4, l: 'Tay nghề từ 4' },
        { t: 'Công ty đóng cửa, phải tìm chỗ mới', k: 'nq', m: 7, l: 'Tay nghề và người quen, cộng lại từ 7' }
      ], after: 'Mười đồng không đủ cho cả 5 chuyện. Vì vậy bạn cần biết mình đang chưa lo được chuyện nào.' },
    { k: 'two', key: 'sig16', h: 'Khi nào thì đổi kế hoạch?', p: 'Bạn viết lúc đang bình tĩnh. Lúc rối thì khó quyết định đúng.', need: 'Bạn viết cả 2 câu nhé.',
      f: [{ k: 'a', pic: 'swap', l: 'Dấu hiệu nào, vào lúc nào, thì mình chuyển từ A sang B?', ph: 'Ví dụ: Hết năm 3 mà vẫn chưa được giao bản vẽ nào.' }, { k: 'b', pic: 'talk', l: 'Trước khi chuyển, mình sẽ nói với ai?', ph: 'Ví dụ: Cấp trên trực tiếp, và người giới thiệu mình vào công ty.' }],
      voice: { ja: '親会社に頼るのではなく、自分で道を切り開く気概がないと海外では事業を発展させることができません', vi: 'Ở nước ngoài, nếu chỉ dựa vào công ty mẹ mà không quyết tâm tự mở đường thì không phát triển được công việc.', who: 'Người đứng đầu công ty Soltec Kogyo (薛 章彦), nói về việc giao chi nhánh Hà Nội cho một kỹ sư người Việt', d: 'JFC, 10/2025', u: 'https://www.jfc.go.jp/n/findings/pdf/jirei_251030.pdf' },
      reads: [{ t: 'Anh Ahmad: thực tập sinh quay lại làm kỹ sư', m: 2, p: [
        'Anh Ahmad người Indonesia, học cơ khí ở đại học. Trong thời gian học, anh sang Nhật làm thực tập sinh 3 năm và muốn quay lại làm việc lâu dài.',
        'Tốt nghiệp xong, anh làm vận hành máy, rồi làm phiên dịch. Dịch COVID làm đường sang Nhật đóng lại một thời gian. Có nơi hỗ trợ cũng không giúp được anh xin việc kỹ sư.',
        'Anh tự học tiếng Nhật bằng ứng dụng và YouTube. Mùa thu 2023 anh bắt đầu tìm lại, và khoảng 3 tháng sau thì công ty máy Hagio Kikai Kogyo nhận anh.',
        'Trong lúc chưa đi được, anh vẫn làm việc với máy và vẫn giữ tiếng Nhật.'],
        q: 'Nếu kế hoạch A phải đợi 2 năm, trong 2 năm đó bạn giữ việc gì?', s: CDKS_SRC4.ahm }] }
  ],
  saved: [['abc16', 'Ba kế hoạch'], ['st16', 'Chuyện sẽ lo thêm'], ['sig16', 'Khi nào đổi kế hoạch']],
  src: [CDKS_SRC4.nin, CDKS_SRC4.jfc, CDKS_SRC4.ahm]
};

/* ===================== 17 · Khó ===================== */
CDKS_ACTS[17] = {
  t: 'Khi gặp khó khăn', sub: 'Rút thẻ chuyện thật, chọn cách xử lý, lưu số điện thoại cần gọi', min: 15, lv: 'Khó',
  steps: [
    { k: 'deck', key: 'dk17', h: 'Rút thẻ khó khăn', p: 'Sáu chuyện thật. Bạn rút ít nhất 4 thẻ, và chọn cách của mình trước khi xem họ đã làm gì.', need: 'Bạn rút ít nhất 4 thẻ, và giữ lại 2 cách nhé.', min: 4, keep: 2,
      items: [
        { t: 'Không hiểu từ chuyên môn', who: 'Kandasamy (カンダサミー), người Ấn Độ, thiết kế mạch điện ở Wakayama', pic: 'chip', p: 'Đã học tiếng Nhật 1,5 năm ở trường. Vào làm mới thấy tiếng Nhật ở công ty khác hẳn. Không biết nên hỏi ngay, hay tự tìm hiểu trước.',
          o: [['Tự tìm hiểu trước, tối về đọc thêm', 'Đỡ phiền người khác, nhưng dễ hiểu sai mà không biết.'], ['Hỏi ngay, và vẽ ra bảng để kiểm tra', 'Mất thời gian của người khác lúc đầu, nhưng hai bên chắc chắn hiểu giống nhau.'], ['Nhờ một đồng nghiệp nói được tiếng Anh', 'Nhanh, nhưng bạn đó nghỉ thì bạn không biết hỏi ai.']], a: 1,
          r: 'Kandasamy hỏi nhiều lần, và gần đây hay vẽ lên bảng trắng khi giải thích. Công ty nói từ khi có Kandasamy, mọi người chỉ cho nhau nhiều hơn trước.', k: 'Hỏi ngay, vẽ ra để kiểm tra', s: 'han' },
        { t: 'Nghỉ việc rồi mới biết visa có hạn', who: 'Một kỹ sư phần mềm người Indonesia, sang Nhật năm 2017', pic: 'doc', p: 'Làm 3,5 năm, xin nghỉ rồi mới bắt đầu tìm việc. Sau đó mới biết mình chỉ có khoảng 3 tháng. Hai tháng trôi qua, hai công ty môi giới, chưa nơi nào nhận.',
          o: [['Đăng ký thêm vài công ty môi giới', 'Thêm cơ hội, nhưng hồ sơ vẫn như cũ thì kết quả dễ như cũ.'], ['Hỏi đồng nghiệp cũ xem chỗ họ có tuyển không', 'Hơi ngại, nhưng người quen nói tốt cho bạn thì công ty dễ tin hơn.'], ['Nhận bất kỳ việc nào để giữ visa', 'Có thu nhập ngay. Nhưng việc không đúng loại visa là vi phạm.']], a: 1,
          r: 'Một đồng nghiệp cũ vừa đổi việc đã giới thiệu cho công ty mới, và công ty nhận. Luật Nhật nói: đang tích cực tìm việc là lý do chính đáng. Nhưng tốt nhất là có chỗ mới rồi mới nghỉ.', k: 'Có chỗ mới rồi mới nghỉ', s: 'wrk', s2: 'qa' },
        { t: 'Làm sai ở công trường', who: 'Nigam và Umesh, kỹ sư điện người Nepal', pic: 'crane', p: 'Hai bạn sang Nhật được khoảng 1 năm. Ở công trường một trường đại học, hai bạn làm sai một chỗ, và thợ là người phát hiện.',
          o: [['Xin lỗi, rồi nhờ thợ chỉ lại sai ở đâu', 'Lúc đó xấu hổ, nhưng lần sau không sai nữa.'], ['Tự sửa cho xong rồi báo sau', 'Đỡ bị mắng, nhưng sửa sai cách thì hỏng thêm.'], ['Báo người quản lý, để người đó nói với thợ', 'Đúng quy trình, nhưng bạn mất dịp học trực tiếp từ thợ.']], a: 0,
          r: 'Thợ giải thích kỹ sai ở đâu, rồi rủ hai bạn đi ăn. Người quản lý nhận xét hai bạn chân thành, khiêm tốn và biết ơn người khác.', k: 'Nhận sai, nhờ người chỉ lại', s: 'aki' },
        { t: 'Không có bạn ở Nhật', who: 'May, người Myanmar, kỹ sư ở SOLIZE từ 2019', pic: 'heart', p: 'Trước khi sang, May lo nhất là không có bạn. Giám đốc Suzuki, công ty Suzuki Hightech ở Yamagata, cũng nói: với người nước ngoài, khổ nhất là cô đơn.',
          o: [['Chơi với người cùng nước cho đỡ nhớ nhà', 'Dễ chịu ngay, nhưng tiếng Nhật chậm lên.'], ['Tham gia một lớp gần nhà, học môn mình thích', 'Vài buổi đầu ngại, nhưng tuần nào cũng gặp lại cùng những người đó.'], ['Tập trung làm việc, sau này tính', 'Tiến nhanh trong việc, nhưng lúc mệt thì không có ai để nói.']], a: 1,
          r: 'May đi tập yoga và quen bạn ở đó. Kỳ nghỉ dài, May cùng bạn đi chèo thuyền, bay dù lượn.', k: 'Tham gia một lớp gặp mặt mỗi tuần', s: 'sol', s2: 'jcci' },
        { t: 'Đề thi bằng cấp toàn tiếng Nhật', who: 'Hai kỹ sư nước ngoài ngành xây dựng, gọi là F và H trong khảo sát năm 2021', pic: 'docpen', p: 'Muốn lên quản lý, họ cần bằng 技術士. Đề chỉ có tiếng Nhật và phải viết tay bài luận. Người nước ngoài cần nhiều năm hơn để đậu.',
          o: [['Bỏ bằng này, đi hướng khác', 'Đỡ mất nhiều năm, nhưng nhiều vị trí quản lý sẽ đóng lại.'], ['Vẫn ôn, chấp nhận lâu hơn người Nhật', 'Chậm, nhưng càng ôn càng hiểu sâu nghề.'], ['Lấy các bằng dễ hơn trước, rồi mới đến bằng này', 'Có kết quả sớm, nhưng đến đích muộn hơn.']], a: -1,
          r: 'Hai người nhìn khác hẳn nhau. F thấy mình không còn đường đi lên ở Nhật. H xem thời gian ôn dài là dịp để hiểu sâu chuyên môn. Cùng một khó khăn, và không ai sai.', k: 'Hỏi trước: hướng của mình có cần bằng này không?', s: 'jsce' },
        { t: 'Việc chậm và chán', who: 'Một kỹ sư tốt nghiệp IIT Bombay, vào công ty lớn của Nhật', pic: 'calendar', p: 'Mọi quyết định đều chậm, việc được giao không khó. Mỗi ngày trôi qua mà không thấy mình giỏi lên.',
          o: [['Xin cấp trên một việc khó hơn, có thời hạn', 'Có thể bị từ chối, nhưng bạn biết rõ công ty nghĩ gì.'], ['Chờ hết năm đầu rồi tính', 'Năm đầu việc đơn giản là bình thường. Nhưng chờ mà không nói thì không ai biết.'], ['Nghỉ, tìm chỗ nhanh hơn', 'Có thể hợp hơn, nhưng làm chưa lâu thì công ty sau sẽ hỏi lý do.']], a: 2,
          r: 'Bạn này nghỉ sau khoảng nửa năm, về một công ty khởi nghiệp ở Bangalore, lương gần gấp đôi. Rời đi cũng có thể là quyết định đúng, khi bạn biết rõ mình cần gì.', k: 'Xin việc khó hơn trước khi nghĩ đến nghỉ', s: 'iit' }
      ], after: 'Không có cách nào đúng cho mọi người. Nhưng phần lớn chuyện nhẹ đi khi bạn nói với một người khác, thay vì giữ một mình.' },
    { k: 'phone', key: 'ph17', h: 'Gọi cho ai?', p: 'Có chuyện bạn không tự xử lý được. Bấm một chuyện, rồi bấm nơi cần gọi.', need: 'Bạn ghép đủ 5 chuyện nhé.', ord: [2, 4, 0, 3, 1],
      items: [
        { t: 'Ba tháng nay công ty không trả tiền tăng ca.', n: 'Tư vấn điều kiện lao động', num: '0120-531-406', h: 'Miễn phí. Tiếng Việt: thứ Ba, Tư, Sáu 17–22 giờ; thứ Bảy, Chủ Nhật 9–21 giờ.', pic: 'yen', no: 'Đây là chuyện tiền lương và giờ làm.', s: 'rod' },
        { t: 'Bạn sắp đổi việc, không rõ visa có phải đổi không.', n: 'Trung tâm thông tin của Cục Xuất nhập cảnh', num: '0570-013904', h: 'Thứ Hai đến thứ Sáu, 8 giờ 30 đến 17 giờ 15. Có tiếng Việt.', pic: 'doc', no: 'Đây là chuyện visa.', s: 'isa' },
        { t: 'Đồng nghiệp ngã từ giàn giáo, không đứng dậy được.', n: 'Xe cấp cứu', num: '119', h: 'Gọi 24 giờ, miễn phí. Nói: 救急です (Kyūkyū desu), rồi nói địa chỉ.', pic: 'pulse', no: 'Chuyện này gấp từng phút.', s: 0 },
        { t: 'Cả tháng bạn ngủ không được, không muốn gặp ai.', n: 'Đường dây lắng nghe Yorisoi', num: '0120-279-338', h: 'Miễn phí. Nghe hướng dẫn rồi bấm số 2 để chọn tiếng nước ngoài. Có tiếng Việt vào một số ngày, xem lịch trên trang.', pic: 'heart', no: 'Bạn cần người nghe mình nói, bằng tiếng Việt.', s: 'yori' },
        { t: 'Bạn không theo kịp việc mới, tuần nào cũng trễ.', n: 'Cấp trên hoặc người chỉ việc', num: '相談が あります', h: 'Câu mở lời: ちょっと 相談が あります。(Em có chuyện muốn hỏi ý kiến.)', pic: 'team', no: 'Chuyện trong nhóm thì nói với người trong nhóm trước.', s: 0 }
      ], after: 'Bạn lưu ảnh này vào máy trước khi bay. Lúc cần thì không phải tìm.' },
    { k: 'kit', key: 'kit17', h: 'Cách của bạn', p: 'Khó khăn nào dễ gặp nhất với bạn trong năm đầu? Bạn viết sẵn cách xử lý.', need: 'Bạn viết đủ 3 ô nhé.',
      f: [{ k: 'a', l: 'Khó khăn mình dễ gặp nhất', ph: 'Ví dụ: Nghe không kịp trong buổi họp sáng.' }, { k: 'b', l: 'Việc đầu tiên mình làm', ph: 'Ví dụ: Xin tài liệu họp từ hôm trước, đọc sẵn từ mới.' }, { k: 'c', l: 'Người mình nói đầu tiên', ph: 'Ví dụ: Anh Sato, người chỉ việc.' }] }
  ],
  saved: [['dk17', 'Cách xử lý đã giữ lại'], ['kit17', 'Khó khăn dễ gặp nhất']],
  src: [CDKS_SRC4.han, CDKS_SRC4.wrk, CDKS_SRC4.qa, CDKS_SRC4.aki, CDKS_SRC4.sol, CDKS_SRC4.jcci, CDKS_SRC4.jsce, CDKS_SRC4.iit, CDKS_SRC4.rod, CDKS_SRC4.isa, CDKS_SRC4.yori]
};

(function () {
  var G = CDKS_GA;
  G.arr[14] = 'Gần đây có bể nước khổng lồ nằm dưới lòng núi. Ở đây bạn xếp lịch một tuần vừa làm vừa học.';
  G.arr[15] = 'Tỉnh Shizuoka là quê ông Honda Soichiro. Ở đây bạn xem 5 hướng đi, mỗi hướng một người thật.';
  G.arr[16] = 'Ở Tokyo có Shinkansen và máy Walkman đầu tiên. Ở đây bạn làm kế hoạch A, B và C.';
  G.arr[17] = 'Hãng Hitachi ra đời ở tỉnh Ibaraki, ngay cạnh tỉnh này. Ở đây bạn chuẩn bị cho lúc gặp khó khăn.';
  G.parts[14] = [['Xếp lịch 7 ngày', 'Đoán 3 con số thật, rồi xếp tuần của bạn', 1, 2, 6], ['Một tuần nhiều chuyện', 'Tăng ca, bị cảm, đồng nghiệp rủ đi chơi', 3, 3, 3], ['Hỏi và giữ nhịp', 'Hỏi lúc nào, và giữ gì khi bận', 4, 5, 5]];
  G.parts[15] = [['Năm hướng, ba vé', 'Đứng vào chỗ của người thật và chọn', 1, 1, 8], ['Còn thiếu gì', 'Điều cần thêm cho từng hướng', 2, 3, 5], ['Hướng của bạn', 'Chọn 1 hướng để làm kế hoạch A', 4, 4, 4]];
  G.parts[16] = [['Ba lần chọn lại', 'Kỹ sư Waseem, từ Syria đến Yamaguchi', 1, 1, 4], ['Chia 10 đồng xu', 'Rồi thử với 5 chuyện không may', 2, 3, 7], ['Lúc đổi kế hoạch', 'Dấu hiệu, và người cần nói trước', 4, 4, 4]];
  G.parts[17] = [['Rút thẻ khó khăn', 'Sáu chuyện thật của kỹ sư nước ngoài', 1, 1, 7], ['Gọi cho ai', 'Năm nơi giúp được bạn, lưu thành ảnh', 2, 2, 4], ['Cách của bạn', 'Viết sẵn cho năm đầu', 3, 3, 4]];
  G.keep[14] = { k: ['Phần lớn giờ học nằm sau giờ làm, nên bạn phải tự xếp.', 'Lịch tốt là lịch vẫn dùng được trong tuần bận nhất.', 'Chuyện gấp thì hỏi ngay. Chuyện không gấp thì gom lại hỏi một lần.'], do: 'Tuần này bạn thử giữ đúng mức học tối thiểu vừa viết, trong 5 ngày.', eng: 'Super-Kamiokande có khoảng 11.200 cảm biến. Mỗi cái chỉ ghi được một chút ánh sáng, gộp lại mới có kết quả. Mười phút học mỗi ngày của bạn cũng cộng lại như vậy.' };
  G.keep[15] = { k: ['Hướng nào cũng được một thứ và mất một thứ.', 'Người thật ít khi đi thẳng. Nhiều người đổi việc rồi mới tìm được chỗ hợp.', 'Trước khi chọn hướng, hãy hỏi công ty có đường đi đó không.'], do: 'Tìm một người đang đi hướng bạn chọn, và hỏi người đó đã mất gì.', eng: 'Năm 1946, ông Honda chỉ gắn động cơ cũ vào xe đạp. Mười hai năm sau hãng mới có Super Cub. Nhiều người cũng tìm ra hướng của mình trong lúc làm.' };
  G.keep[16] = { k: ['Kế hoạch có thể đổi. Nghề và người quen thì đi theo bạn.', 'Không kế hoạch nào lo được mọi chuyện. Bạn cần biết mình chưa lo được chuyện nào.', 'Dấu hiệu để đổi kế hoạch nên viết từ trước.'], do: 'Kể kế hoạch A và B cho gia đình, rồi hỏi họ lo nhất chuyện gì.', eng: 'Kỹ sư Matsudaira tìm ra nguyên nhân máy bay bị rung. Sau 1945, ông sang ngành đường sắt, và hiểu biết đó giúp Shinkansen chạy êm. Ông đổi ngành nhưng vẫn dùng được nghề cũ.' };
  G.keep[17] = { k: ['Khó khăn của bạn thường đã có người gặp trước.', 'Nói với một người sớm thì chuyện nhỏ không thành chuyện lớn.', 'Có những số điện thoại nghe tiếng Việt. Bạn lưu trước khi bay.'], do: 'Lưu ảnh số điện thoại vào máy, và gửi cho một người bạn cùng lớp.', eng: 'Động cơ mua về ở mỏ Hitachi hay cháy. Ông Odaira sửa nhiều nên hiểu máy, rồi tự làm được động cơ của mình. Mỗi lần gỡ được một chuyện khó, bạn cũng giỏi thêm.' };
})();
