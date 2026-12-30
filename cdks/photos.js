/* CDKS · ảnh thật trong phần dẫn giải ở Khởi động (engine.js, hàm photo).
   Ảnh lấy từ Wikimedia Commons, giấy phép cho dùng lại nếu ghi tên người chụp. Ảnh đã được cắt và thu nhỏ, để trong cdks/img.
   t: theo hình công nghệ (trường v của trip.js), p: địa điểm theo số ga, q: câu đoán theo số ga,
   k: ảnh trong các chặng (bước ghi tên khóa ở trường ph), r: ảnh người thật trong bài Đọc thêm.
   f tệp, by người chụp, lic giấy phép, u trang gốc của ảnh, c chú thích, alt mô tả hình.
   Thay ảnh: để tệp mới tên khác vào cdks/img rồi sửa dòng tương ứng, vì máy học viên giữ ảnh cũ theo tên tệp.
   Cách tải (từ bản 0.20.5): pre(n) tải trước ảnh của ga n khi học viên mở trang ga. Trong lúc chờ, khung ảnh hiện bản mờ rất nhỏ (Q).
   Lỗi hoặc chờ quá lâu thì tự tải lại tối đa 3 lần, vẫn chưa được thì hiện nút Tải lại ảnh. */
(function (W) {
  'use strict';
  W.CDKS_PHOTO = {
    t: {
      acrylic: { f: '01-be-ca.webp', w: 640, h: 427, by: 'そらみみ', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Main_tank_of_the_Kuroshio_Sea_in_Okinawa_Churaumi_Aquarium.JPG',
        c: 'Bể lớn ở thủy cung Churaumi. Khách đứng xem cá mập voi qua tấm acrylic.', alt: 'Khách đứng trước bể kính rất lớn, cá mập voi bơi bên trong' },
      rocket: { f: '02-ten-lua.webp', w: 640, h: 427, by: 'NORIHIDE SAITOU', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:H-IIA_F26_launching_Hayabusa-2.jpg',
        c: 'Tên lửa H-IIA rời bệ phóng ngày 3/12/2014, mang theo Hayabusa2.', alt: 'Tên lửa đang bay lên khỏi bệ phóng ở Tanegashima' },
      sensor: { f: '03-cam-bien.webp', w: 640, h: 381, by: '456 Photo', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Sony_image_sensors_2014.jpg',
        c: 'Cảm biến ảnh của Sony ở nhiều kích cỡ, trưng bày năm 2014. Cảm biến nhỏ nhất nằm bên trái.', alt: 'Bốn cảm biến ảnh xếp từ nhỏ đến lớn' },
      cranebig: { f: '04-can-truc.webp', w: 640, h: 427, by: 'Marine-Blue', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Mitsubishi_Nagasaki_Giant_Cantilever_Crane.jpg',
        c: 'Cần trục khổng lồ trong xưởng đóng tàu Mitsubishi ở Nagasaki.', alt: 'Cần trục thép cao đứng bên bờ biển, cạnh nhà xưởng' },
      arm: { f: '05-robot-yaskawa.webp', w: 640, h: 427, by: 'Hetarllen Mumriken', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:%E5%AE%89%E5%B7%9D%E9%9B%BB%E6%A9%9F_MOTOMAN_2009_%289049001111%29.jpg',
        c: 'Robot hai tay Motoman của Yaskawa đang xếp hình ở một triển lãm, tháng 11/2009. Chữ 安川電機 là tên công ty.', alt: 'Robot trắng xanh có hai cánh tay đứng trước bàn xếp hình, phía sau là chữ 安川電機' },
      rotary: { f: '06-cosmo.webp', w: 640, h: 427, by: 'Taisyo', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:1967_mazda_cosmo_sport_1_(cropped).jpg',
        c: 'Mazda Cosmo Sport ở bảo tàng Mazda, Hiroshima.', alt: 'Xe thể thao Cosmo Sport màu trắng' },
      led: { f: '07-led.webp', w: 640, h: 427, by: 'Gussisaurio', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Blue_light_emitting_diodes_over_a_proto-board.jpg',
        c: 'Những bóng LED xanh dương đang sáng.', alt: 'Một hàng bóng LED nhỏ phát ánh sáng xanh dương' },
      bridge2: { f: '08-cau-akashi.webp', w: 640, h: 427, by: 'Vickerman625', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Akashi_Kaikyo_Bridge_from_Akashi_side.jpg',
        c: 'Cầu Akashi Kaikyo nhìn từ bờ biển.', alt: 'Cầu treo rất dài bắc qua biển' },
      kongo: { f: '09-shitennoji.webp', w: 640, h: 427, by: 'Saigen Jiro', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:Shitenno-ji,_garan.jpg',
        c: 'Chùa Shitenno-ji ở Osaka. Các tòa nhà hiện nay đã được dựng lại.', alt: 'Tháp năm tầng của chùa Shitenno-ji' },
      pagoda: { f: '10-horyuji.webp', w: 640, h: 427, by: '663highland', lic: 'CC BY 2.5', u: 'https://commons.wikimedia.org/wiki/File:Horyu-ji10s3200.jpg',
        c: 'Tháp năm tầng của chùa Horyu-ji.', alt: 'Tháp năm tầng bằng gỗ giữa hàng thông' },
      nobel: { f: '11-shimadzu.webp', w: 640, h: 427, by: 'Jeff Dahl', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:LCMS-IT-TOF.jpg',
        c: 'Một chiếc máy đo khối lượng phân tử của Shimadzu (máy màu trắng xám ở giữa).', alt: 'Máy đo của Shimadzu đặt trong phòng thí nghiệm' },
      flash: { f: '12-flash.webp', w: 640, h: 427, by: 'Raimond Spekking', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:IPhone_3G_teardown_-Toshiba_TH58NVG6D1DTG80-3299.jpg',
        c: 'Chip nhớ flash NAND 8 GB của Toshiba trong điện thoại iPhone 3G.', alt: 'Chip nhớ màu đen gắn trên bảng mạch xanh' },
      loom: { f: '13-may-det.webp', w: 640, h: 427, by: 'Daderot', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:Toyoda_Automatic_Loom_-_National_Museum_of_Nature_and_Science,_Tokyo_-_DSC07343.JPG',
        c: 'Máy dệt tự động Toyoda, trưng bày ở bảo tàng khoa học tại Tokyo.', alt: 'Máy dệt cổ bằng kim loại, cuộn vải trắng ở phía trước' },
      neutrino: { f: '14-cam-bien.webp', w: 640, h: 427, by: 'Motokoka', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Photomultiplier_Tube_(PMT).jpg',
        c: 'Một cảm biến ánh sáng cỡ lớn, trưng bày ở bảo tàng tại Gifu.', alt: 'Cảm biến ánh sáng hình cầu bằng thủy tinh, tráng bạc' },
      cub: { f: '15-super-cub.webp', w: 640, h: 427, by: 'Mj-bird', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Honda_super_cub,_1st_Gen._1958,_Front_Perspective_View.jpg',
        c: 'Super Cub đời đầu, bán ra năm 1958.', alt: 'Xe Super Cub đời đầu màu xanh xám' },
      shinkansen: { f: '16-shinkansen.webp', w: 640, h: 427, by: 'Daylight9899', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:0_Series_Shinkansen_SCMaglev_and_Railway_Park001.jpg',
        c: 'Shinkansen đời đầu (dòng 0) ở bảo tàng đường sắt tại Nagoya.', alt: 'Đầu tàu Shinkansen tròn màu trắng xanh' },
      walkman: { f: '16-walkman.webp', w: 640, h: 427, by: 'Anna Gerdén', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Walkman_TPS-L2.jpg',
        c: 'Chiếc Walkman đầu tiên, mã TPS-L2.', alt: 'Máy nghe nhạc Walkman màu xanh và bạc' },
      motor: { f: '17-dong-co.webp', w: 640, h: 427, by: 'NEXT-EXIT', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Electric_motor,_Hitachi_HS-266-A.jpg',
        c: 'Một động cơ điện của Hitachi lắp dưới toa tàu điện.', alt: 'Động cơ điện nằm giữa hai bánh tàu' },
      tunnel: { f: '18-ham-seikan.webp', w: 640, h: 427, by: 'Bmazerolles', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Seikan_Tunnel_entrance_-_dual-gauge_track.jpg',
        c: 'Cửa hầm Seikan phía Aomori.', alt: 'Đường ray chạy vào cửa hầm Seikan' },
      fab: { f: '19-rapidus.webp', w: 640, h: 427, by: 'どういたしまして', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Rapidus_factory_under_construction.jpg',
        c: 'Nhà máy Rapidus ở Chitose khi đang xây, tháng 3/2024.', alt: 'Nhiều cần cẩu trên công trường nhà máy Rapidus' }
    },
    k: {
      cvcc: { f: 'k1-cvcc.webp', w: 640, h: 427, by: '韋駄天狗', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:CVCC.JPG',
        c: 'Động cơ CVCC ở nhà trưng bày của Honda. Người ta cắt một phần vỏ để mọi người xem được bên trong.', alt: 'Động cơ CVCC màu bạc, phần vỏ bị cắt để lộ chi tiết màu vàng bên trong' },
      thep: { f: 'k2-toa-thep.webp', w: 480, h: 360, by: 'Olegushka', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:Toki27014_Sekigahara_19960303.jpg',
        c: 'Toa tàu chở cuộn thép ở ga Sekigahara, năm 1996. Chữ コイル専用車 nghĩa là “toa chỉ chở cuộn thép”.', alt: 'Toa tàu chở hàng màu đỏ sẫm, trên thành có chữ コイル専用車' },
      dap: { f: 'k2-xuong.webp', w: 480, h: 360, by: '312mmm', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:%E9%A3%AF%E5%B3%B6%E8%A3%BD%E4%BD%9C%E6%89%80%E6%9C%AC%E7%A4%BE%E5%B7%A5%E5%A0%B4%E8%A3%BD%E9%80%A0%E9%83%A8%E5%86%99%E7%9C%9F.jpg',
        c: 'Bên trong một nhà máy cơ khí ở Nhật, năm 2017. Lối đi được kẻ vạch trắng.', alt: 'Máy lớn màu trắng trong nhà xưởng, sàn đỏ có vạch trắng chia lối đi' },
      hop: { f: 'k3-chorei-rong.webp', w: 800, h: 489, by: 'Nesnad', lic: 'CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:Constructionworkergroup-Tokyo-area-feb2-2013.jpg',
        c: '8 giờ 47 sáng ở một công trường vùng Tokyo. Buổi họp ngắn đầu ngày gọi là 朝礼 (chorei).', alt: 'Khoảng mười hai người đội mũ bảo hộ đứng thành vòng ở công trường giữa phố, xung quanh có máy xúc, xe tải và nhà dân' },
      hs: { f: 'k3-ho-so.webp', w: 800, h: 430, by: 'Cục Phát triển vùng Kanto', lic: 'PDL1.0', u: 'https://www.ktr.mlit.go.jp/ktr_content/content/000916103.pdf', alt: 'Mặt cắt con đường theo hồ sơ: ống nước là hai vạch xanh chạy ngang qua chỗ sắp đào thử' },
      dl: { f: 'k3-dao-len.webp', w: 800, h: 430, by: 'Cục Phát triển vùng Kanto', lic: 'PDL1.0', u: 'https://www.ktr.mlit.go.jp/ktr_content/content/000916103.pdf', alt: 'Mặt cắt sau khi đào thử: một hố không có gì, hố kia có một ống lạ và một tấm bê tông' },
      dt: { f: 'k3-dao-thu.webp', w: 720, h: 480, by: 'Cục Phát triển vùng Kanto', lic: 'PDL1.0', u: 'https://www.ktr.mlit.go.jp/ktr_content/content/000916103.pdf',
        c: 'Đào thử để thấy đường ống thật, rồi mới chốt bản vẽ. Tiếng Nhật gọi việc này là 試掘 (shikutsu).', alt: 'Hai người đội mũ bảo hộ đào đất bằng xẻng và thanh sắt cạnh đường, phía sau là máy xúc' },
      z31: { f: 'z3-1-may-anh.webp', w: 640, h: 640, by: 'Friedrich Haag', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:004_2020_05_12_Sensor.jpg', alt: 'Máy ảnh đã tháo ống kính, bên trong thấy cảm biến ảnh hình chữ nhật ánh xanh' },
      z32: { f: 'z3-2-chip.webp', w: 640, h: 640, by: 'Phiarc', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:CMOS_image_sensor_chip-scale_package_top.jpg', alt: 'Chip cảm biến ảnh nhìn từ trên xuống, phần bắt sáng là hình chữ nhật màu nâu nhạt' },
      z33: { f: 'z3-3-mep-chip.webp', w: 640, h: 640, by: 'Phiarc', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Edge_of_CMOS_image_sensor_chip-scale_package.jpg', alt: 'Góc của chip nhìn gần: lớp kính ở trên, lớp mạch màu xanh ở giữa, chân hàn ở dưới' },
      z34: { f: 'z3-4-luoi-mau.webp', w: 640, h: 640, by: 'Binarysequence', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:An_RGGB_Bayer_Colour_Filter_on_a_1980%27s_vintage_Sony_PAL_Camcorder_CCD.png', alt: 'Bề mặt cảm biến qua kính hiển vi: các ô đỏ, xanh lá, xanh dương xếp đều nhau' },
      ct: { f: 'k5-cong-truong-nhat.webp', w: 400, h: 300, by: 'Nesnad', lic: 'CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:Constructionworkinjapan-sep29-2010.jpg',
        c: 'Công trường ở Nhật.', alt: 'Công trường ở Nhật có máy xúc nhỏ, biển an toàn tiếng Nhật và người đội mũ bảo hộ' },
      xg: { f: 'k5-xuong-nhat.webp', w: 400, h: 300, by: 'm-louis', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E7%94%B0%E9%89%84%E5%B7%A5%E6%89%80_%2852718473760%29.jpg',
        c: 'Xưởng cơ khí ở Toyonaka, Osaka.', alt: 'Hai người mặc đồng phục đang xem giấy tờ bên máy trong một xưởng cơ khí ở Osaka' },
      vp: { f: 'k5-van-phong-nhat.webp', w: 400, h: 300, by: 'Tomer Gabel', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:Yappa_Offices-_Otemachi_Office_(3356255974).jpg',
        c: 'Văn phòng ở Otemachi, Tokyo.', alt: 'Nhân viên làm việc trước máy tính trong một văn phòng ở Tokyo' },
      robot: { f: 'k11-robot.webp', w: 560, h: 374, by: 'KUKA Roboter GmbH, Bachmann', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Factory_Automation_Robotics_Palettizing_Bread.jpg',
        c: 'Khu robot xếp thùng ở một nhà máy bánh mì. Quanh robot có hàng rào lưới, mọi người chỉ đứng ở bên ngoài.', alt: 'Hai cánh tay robot màu cam xếp thùng, xung quanh là hàng rào lưới' },
      s5: { f: 'k19-5s.webp', w: 640, h: 480, by: 'Tasma3197', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:5S_Tools_drawer.jpg',
        c: 'Ngăn dụng cụ ở một xưởng làm theo 5S. Mỗi món có một ô riêng, thiếu món nào là thấy ngay.', alt: 'Ngăn kéo có cờ lê, tua vít, kìm nằm gọn trong từng ô riêng' }
    },
    /* ảnh người thật trong bài Đọc thêm, theo khóa hình (trường i của bài). Có ảnh thì thay hình vẽ ở đầu bài, chưa có thì giữ hình vẽ.
       Chỉ thêm khi người trong ảnh đã đồng ý. Mẫu: doi: { f: 'r-doi.webp', w: 640, h: 427, by: 'nhân vật cung cấp', c: 'Anh Dũng ở nơi làm việc.', alt: '…' } */
    r: {
      doi: { f: 'r-dung.webp', w: 640, h: 450, by: 'nhân vật cung cấp, đăng trên esuhai.vn', u: 'https://esuhai.vn/news/3DBA0/ky-su-nguyen-ngoc-dung-khong-ngung-no-luc-de-thanh-cong.html',
        c: 'Anh Dũng trong công viên thành Osaka.', alt: 'Anh Nguyễn Ngọc Dũng đeo kính, cười và giơ hai ngón tay, phía sau là thành Osaka' }
    },
    p: {
      1: { f: '01-thanh-shuri.webp', w: 640, h: 427, by: '663highland', lic: 'CC BY 2.5', u: 'https://commons.wikimedia.org/wiki/File:Naha_Shuri_Castle51s3s4200.jpg',
        c: 'Chính điện thành Shuri trước khi bị cháy.', alt: 'Tòa chính điện màu đỏ của thành Shuri' },
      2: { f: '02-sakurajima.webp', w: 640, h: 427, by: 'くろふね', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:%E6%A1%9C%E5%B3%B6%E3%83%95%E3%82%A7%E3%83%AA%E3%83%BC%E3%81%8B%E3%82%89%E3%81%AE%E6%A1%9C%E5%B3%B620210923-IMG_6539.jpg',
        c: 'Núi lửa Sakurajima nhìn từ phà.', alt: 'Núi lửa Sakurajima nằm trên mặt biển xanh' },
      3: { f: '03-thanh-kumamoto.webp', w: 640, h: 427, by: '663highland', lic: 'CC BY 2.5', u: 'https://commons.wikimedia.org/wiki/File:Kumamoto_Castle_02n3200.jpg',
        c: 'Tường đá và thành Kumamoto năm 2009, trước trận động đất.', alt: 'Tường đá cong dốc đứng, phía sau là thành Kumamoto' },
      4: { f: '04-cau-megane.webp', w: 640, h: 427, by: '百合の國', lic: 'CC BY 3.0', u: 'https://commons.wikimedia.org/wiki/File:%E7%9C%BC%E9%8F%A1%E6%A9%8B_-_meganebashi_-_panoramio.jpg',
        c: 'Cầu Megane và bóng cầu dưới nước.', alt: 'Cầu đá hai vòm, bóng cầu dưới nước tạo thành hai hình tròn' },
      5: { f: '05-yatai.webp', w: 640, h: 427, by: 'Yoshikazu TAKADA', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Nakasu_Yatai_Stalls_(19979437930).jpg',
        c: 'Quán vỉa hè ở khu Nakasu, Fukuoka vào buổi tối.', alt: 'Dãy quán vỉa hè sáng đèn, khách ngồi kín ghế' },
      6: { f: '06-torii.webp', w: 640, h: 427, by: 'JordyMeow', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Itsukushima_Gate.jpg',
        c: 'Cổng torii lớn ở Miyajima khi nước lên.', alt: 'Cổng torii màu đỏ cam đứng giữa biển' },
      7: { f: '07-dogo.webp', w: 640, h: 427, by: 'Arnaud Malon', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:D%C5%8Dgo_Onsen.jpg',
        c: 'Nhà tắm Dogo Onsen Honkan.', alt: 'Nhà tắm bằng gỗ nhiều tầng mái ở Dogo' },
      8: { f: '08-thanh-himeji.webp', w: 640, h: 427, by: 'Nikos Kitsakis', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg',
        c: 'Thành Himeji năm 2015, sau khi sửa xong mái.', alt: 'Thành Himeji màu trắng nổi trên hàng cây xanh' },
      9: { f: '09-dotonbori.webp', w: 640, h: 427, by: 'Martin Falbisoner', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Dotonbori,_Osaka,_at_night,_November_2016.jpg',
        c: 'Kênh Dotonbori vào buổi tối.', alt: 'Biển hiệu sáng rực hai bên kênh Dotonbori' },
      10: { f: '10-dai-phat.webp', w: 640, h: 427, by: 'Zairon', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Nara_Todai-ji_Daibutsuden_Interior_Daibutsu_05.jpg',
        c: 'Tượng Phật lớn trong chùa Todai-ji.', alt: 'Tượng Phật bằng đồng rất lớn trong chùa' },
      11: { f: '11-fushimi.webp', w: 640, h: 427, by: 'Luka Peternel', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Fushimi-Inari-Shrine-Senbon-Torii-2018-Luka-Peternel.jpg',
        c: 'Lối đi giữa dãy cổng đỏ ở đền Fushimi Inari.', alt: 'Lối đi hẹp giữa hàng cổng đỏ san sát' },
      12: { f: '12-den-ise.webp', w: 640, h: 427, by: 'MaedaAkihiko', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:Ise-Shrine_Itagaki-minami-gomon.jpg',
        c: 'Bậc đá dẫn lên khu chính của đền Ise.', alt: 'Bậc đá và cổng gỗ giữa rừng cây ở đền Ise' },
      13: { f: '13-thanh-nagoya.webp', w: 640, h: 427, by: 'ノボホショコロトソ', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Tenshu_of_Nagoya_Castle_20230111.jpg',
        c: 'Thành Nagoya, trên nóc có cặp shachihoko vàng.', alt: 'Thành Nagoya mái xanh giữa hàng thông' },
      14: { f: '14-shirakawa.webp', w: 640, h: 427, by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Gassho-zukuri_farmhouse-01.jpg',
        c: 'Nhà mái cỏ ở Shirakawa-go.', alt: 'Ngôi nhà mái cỏ dốc cao ở Shirakawa-go' },
      15: { f: '15-phu-si.webp', w: 640, h: 427, by: '名古屋太郎', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:080103_hakkai_fuji.jpg',
        c: 'Núi Phú Sĩ vào mùa đông.', alt: 'Núi Phú Sĩ phủ tuyết trắng dưới trời xanh' },
      16: { f: '16-kaminarimon.webp', w: 640, h: 427, by: 'Daderot', lic: 'Phạm vi công cộng', u: 'https://commons.wikimedia.org/wiki/File:Kaminarimon_(outer_gate),_Sensoji_Temple,_Akakusa,_Tokyo.jpg',
        c: 'Cổng Kaminarimon ở Asakusa.', alt: 'Cổng đỏ treo chiếc đèn lồng lớn' },
      17: { f: '17-yomeimon.webp', w: 640, h: 427, by: 'Jpatokal', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Nikko_Toshogu_Yomeimon_Gate_2024.jpg',
        c: 'Cổng Yomeimon ở đền Toshogu.', alt: 'Cổng Yomeimon chạm khắc dày đặc, màu trắng và vàng' },
      18: { f: '18-nebuta.webp', w: 640, h: 427, by: 'Hiart', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:2025_Aomori_Nebuta_Festival_float_4.jpg',
        c: 'Một kiệu đèn ở lễ hội Nebuta năm 2025.', alt: 'Kiệu đèn nhiều màu sáng rực trong đêm' },
      19: { f: '19-le-hoi-tuyet.webp', w: 640, h: 427, by: 'Cesar I. Martins', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Castelo_do_Snow_Festival_(6814399646).jpg',
        c: 'Một tòa thành đắp bằng tuyết ở lễ hội.', alt: 'Mô hình tòa thành lớn làm bằng tuyết trắng' }
    },
    /* ảnh của câu đoán hỏi chuyện khác trong vùng (trip.js, ask.v = 'x'), theo số ga */
    q: {
      5: { f: '05-vinh-dokai.webp', w: 640, h: 427, by: 'そらみみ', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Dokai_Bay_and_Tobata,_Kitakyushu.jpg',
        c: 'Vịnh Dokai ở Kitakyushu, năm 2016.', alt: 'Mặt nước vịnh Dokai, phía xa là thành phố' },
      9: { f: '09-toa-nha-daikin.webp', w: 640, h: 320, by: 'Tokumeigakarinoaoshima', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:OSAKA_UMEDA_TWIN_TOWERS_SOUTH.jpg',
        c: 'Tòa nhà Osaka Umeda Twin Towers South ở Osaka. Trụ sở của Daikin nằm trong tòa nhà này.', alt: 'Tòa nhà cao tầng màu tối ở khu Umeda, Osaka, phía dưới là cầu đi bộ và đường phố' },
      13: { f: '13-ma-qr.webp', w: 640, h: 427, by: 'Κωνσταντίνος13', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Qr_code_scan.JPG',
        c: 'Quét mã QR bằng điện thoại, năm 2013.', alt: 'Điện thoại đang quét một mã QR' },
      16: { f: '16-skytree.webp', w: 640, h: 427, by: 'David Kernan', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_at_Dusk,_Asakusa.jpg',
        c: 'Tháp Skytree nhìn từ xa lúc hoàng hôn.', alt: 'Tháp Skytree nổi bật trên các tòa nhà lúc hoàng hôn' }
    }
  };

  /* bản mờ rộng 20 px của từng ảnh, tệp mới chưa có ở đây thì khung chỉ hiện màu nền */
  var Q = {
    'r-dung.webp': 'UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoUAA4APu1iqU2ppaOiMAgBMB2JQBOkERhOgG11EpNevqSAAPkkJHlwLLz6sgw7Rz/ID2UFfKedyx371ON8Fn8oUQbsxMYIQM9CSSjG9ZS+cJOZqF2EJYUkTSFnYAf5PRK18TfIvVi0g8M6cIC8juD93QxlIsD2MMZbKZbKXDLwAA==',
    '05-vinh-dokai.webp': 'UklGRmAAAABXRUJQVlA4IFQAAAAQBACdASoUAA0APzmOvlOvKqcisAgB4CcJQBOmUABqQn19IoTSNBVOAAD+rvmfW/cpo3RLdcWAUGC25EjIhnruZCGWWpvnB4ttM1uTIuK1kNDyTgA=',
    '09-toa-nha-daikin.webp': 'UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoUAAoAPxFysFAsJqSisAgBgCIJQBOgA7PkO1qj9bBnmbfwAMvFZb6GnGWaGSpeGYrV9Cxzx4fB6BRL9i2TcjqzhtjMQdq6Mf7c7FHoa03PahZ0Ig9YSEz/AAA=',
    '13-ma-qr.webp': 'UklGRmIAAABXRUJQVlA4IFYAAADQAwCdASoUAA0APzmEuVOvKKWisAgB4CcJZgCdMoAB5SylKpo0yYAA/nDbmZ1W1TcASC3Y2LPKk+pmFmVou2L//+lg3LjANNK6IhYyuDES+rVZt6gAAA==',
    '16-skytree.webp': 'UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoUAA0APzmGulOvKSWisAgB4CcJQBOgBDsv37bOy0vj+AD6WM1CaQeMTCXt8n6itqU83DGI/Qt4AumvcoJe6iwNpSRhEHDKYuW46qO8YAA=',
    'k1-cvcc.webp': 'UklGRm4AAABXRUJQVlA4IGIAAACQAwCdASoUAA0APzmGuVOvKSWisAgB4CcJZwAAXp+9GWn7CcvoAP501bjhl1aUwLWnb2kJi06oGY5dFtsdDVSlYZTuiBE2uVceyWEU3+Euk5AF1yz/Zdsv/5mVPtdaDvjAAA==',
    'k2-toa-thep.webp': 'UklGRoYAAABXRUJQVlA4IHoAAACwAwCdASoUAA8APxFysFAsJqSisAgBgCIJQBOgBFJ95NgDeiVkcADJ79CwdClgNM7GPY3CJ4moWQEw7QiVdh2CCugmxfQERCCFWodFvah0W80+QWeyUIez++n5moS7Y3JWA3gtVA8Y5X1nwc70wpnz2C0UhMGWXRRIAA==',
    'k2-xuong.webp': 'UklGRogAAABXRUJQVlA4IHwAAAAQBACdASoUAA8APxFysFAsJqSisAgBgCIJaACdAB964L7injO8rv4KIAD9aUbBjIugkiZZS+8aVJJ1JZF9Q69pxoccXihoN9CzXhf9tUKIClhKtZCzIvSnoFgzeEO67iorCu6BvBy3PbZDC8Q/72uP7+x+9fdzD+F4AAAA',
    'k3-chorei-rong.webp': 'UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoUAAwAPu1iqU2ppaOiMAgBMB2JQBOgMX/Q9p7vZMZ3hn0AAAD9o3SXVA5f3JoiAY3tl7fjtnYzrpzeIBQZpc80sn5BOvc8kTcLC2/kuAsPrfoBY0/SfEPNT0IxpbOX0heVGtSa1WPvCckvq3pJRPz8fKxBtG+fELXNv0VS6dt74ljeiMAAAA==',
    'k3-ho-so.webp': 'UklGRlYAAABXRUJQVlA4IEoAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBlAA9HQ6XQiyVv3QAD+84LNpEYWvvDbfjCZpZhPLU0SgLs7kvp/rHiU0Cw5kO8AAA==',
    'k3-dao-len.webp': 'UklGRnAAAABXRUJQVlA4IGQAAACQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JYwAAXK93seNt+ovwAP7t3AhlTyJhutnKfC7l2ylHx2ihyRkJ3C2plG07m4YMZfbmylFIQkDwM9WAbpMRgo4RBhZWAU7G2rwWeYAA',
    'k3-dao-thu.webp': 'UklGRpYAAABXRUJQVlA4IIoAAAAwBACdASoUAA0APu1iqU2ppaQiMAgBMB2JYgCdMoACbxTZvk7TFGqvyMAA/Ge4R7fyuE7fhUNTPP/HOuPzWu4LQchlIuK8DTJkg7EHbXrqIbidEpJsYjIZJEyPOp+AUd8fJ/2zdlrH7AYnPOQMmo4S4tdr/Smg4kDb7IzhSDKsUgqyO4iHaUQAAAA=',
    'z3-1-may-anh.webp': 'UklGRpYAAABXRUJQVlA4IIoAAADQBACdASoUABQAPu1urlIppiQiqAgBMB2JaQAAKuDjQUknkX6zef1F+UP2CWqMAAD+7uj/AVfTOU+n1G6lC5hPzJU5eYxmJacCfPEwI/74wDMr4jVdyiswWuUnzENwHyi8Kfl+6Tm0eA02g4xHOg5PMexCLan6RsSw6AoME9znBjdCJBMgK14AAAA=',
    'z3-2-chip.webp': 'UklGRogAAABXRUJQVlA4IHwAAACQBACdASoUABQAPu1qq0+ppiOiKA1RMB2JQBWGZfmBwK4tdMQTcoBdzM+c+gAA/tJ0308rdF++ek7I9r4VmSVcyu+zPf1OOg5jsCIlaQ31YQdsvFQ268ISuQZq7052NNXGbkle6M/570QBqplr7xtpK5lAgWtiuBWnAAAA',
    'z3-3-mep-chip.webp': 'UklGRqAAAABXRUJQVlA4IJQAAADQBACdASoUABQAPu1urlIppiQiqAgBMB2JZwDIXBGjpQz8gWmAaIINXZcMvWkAAADifENXDBjtbRZhd4F8yvq5FkjFguFhWlD1nwblN2RIb9upJ+cByXSz8Q6ji9GjHc3QwWKTVvu+P5XWz+0jL5EkeiLm0ePUaeCieyJr9uqZYRSj2Kf3Hud5i4Rdr90uCANcsaIA',
    'z3-4-luoi-mau.webp': 'UklGRlgAAABXRUJQVlA4IEwAAACQBACdASoUABQAPu1orU2ppqSiMBgIATAdiWcAzNA0b2oRhj4jyGQp5YfG9gAA/m66JLK8JPZqVAa60UHFRj0lYSP31C816HuVAAAA',
    'k5-cong-truong-nhat.webp': 'UklGRngAAABXRUJQVlA4IGwAAADwAwCdASoUAA8APzmEuVOvKKWisAgB4CcJYwDCgBoyeNXstZShP5IQAPQG2VwTZG28+bQiGJK/wx2GLCw68HfINr5CDavkqQTij4pp9b2Q3TXfZlPFpNWd+BGz68BSVzfNyta+y9H2wOItcAA=',
    'k5-xuong-nhat.webp': 'UklGRnYAAABXRUJQVlA4IGoAAAAQBACdASoUAA8APzmEuVOvKKWisAgB4CcJQBfJApi9lVpnFpgryK4I4AD+na9rCbiBIEZKkGv9OGuLWFeHzGlZeVXLxBJfrihaaWsezA5k+vxQRyr5ETyH7uvVOygkuZpE7wjezP+FAAAA',
    'k5-van-phong-nhat.webp': 'UklGRnQAAABXRUJQVlA4IGgAAADQAwCdASoUAA8APzmGuVOvKSWisAgB4CcJZQDDNBmCX3ZValRnYoAA+4gftQRvtBKvQ3Gqzgb1NUFJKXQIk+q6uACkC/kuy6tJThHwg33VUBAXEa4B0iw4xmmMCmFXgj6SXWY/XZEAAA==',
    'k11-robot.webp': 'UklGRn4AAABXRUJQVlA4IHIAAAAQBACdASoUAA0APzmEuVOvKKWisAgB4CcJbACw7BoiHX8z9z5PoKZoAADNK/1/TmA2u+CTboavg4YUz52U6KOKjkCPqyt/o8+J/eQZK86YZwtP/b8J19QQepBW2rH3/HdcZRr08dWiGx0cw9LfH95JQAA=',
    'k19-5s.webp': 'UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoUAA8APzmGuVOvKSWisAgB4CcJYwAAVH5DY4c9Fks0NAD+vkoPEB25C1Y5jeGgCGugO6d78qCeEHpnR3dH3O3LiONWc8S/Qc8eE1YYaszE3Kt0pxqJsF79AAA=',
    '01-be-ca.webp': 'UklGRn4AAABXRUJQVlA4IHIAAADwBACdASoUAA0APwFqrE8rJiQiMAgBYCAJbACdMoRwIr/fM+f/AeON+sCJ6Gq1+iAA/VNq+ApV40JEeZlslRxvjpu7lSNo/zFqzNjouU7flDFloDYz0uIJmtkHN6LlkQv3FunWqdQsI8TfxReCvgUcAAA=',
    '01-thanh-shuri.webp': 'UklGRoQAAABXRUJQVlA4IHgAAABQBACdASoUAA0APwForE6rJaQiMAgBYCAJbACdMoR4GCWWbnGymumCT45AAPGZA1WzRZYaOjhFTSScL8KhNmrXqBNj/iLE3+AtGZcKHbWDK46fE6vTl5OzKlBv/gvP9oTaL3HIuJTF35900gAplEqnxAdJngKIAAA=',
    '02-sakurajima.webp': 'UklGRoAAAABXRUJQVlA4IHQAAABwBACdASoUAA0APwForE6rJiQiMAgBYCAJbACdMoRwIr/S/4EBRMbp+bDdcAD+xRSFuDUtpv1qArf2yTCioMwAnjoyjoc7wFyXgvAMUtwdGoqSezaRhNKSGNqRyFdHjT5wpxmshkfIlKo1FO7sm5Y3igAAAA==',
    '02-ten-lua.webp': 'UklGRlYAAABXRUJQVlA4IEoAAACQAwCdASoUAA0APwForE6rJaQiMAgBYCAJZQC06BcQQkMPhH4AANY+93kbXQjKFahNU9uRobjerd5WP7li9n+RENZ9XGmA6DoAAA==',
    '03-cam-bien.webp': 'UklGRnoAAABXRUJQVlA4IG4AAADQAwCdASoUAAwAPwForE6rJaQiMAgBYCAJaQAAYfrOdznOKN+RsfAA/uGGJO+EW8q0kx0/RNAPL5pcBcqy/zcVzltyy1jqQzn1WrPnyKK6iEvRTVrnUSzBpNGSeGHg3Lj5VsbHnSOhIw9zLwAAAA==',
    '03-thanh-kumamoto.webp': 'UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJZQC2yBxv2U44m45bpPlgAP5M3oY0AT+uXRsY8UjR5HlP2F2LTvr2ikGmjXAb8co1/VLbZhOdiq3gS+k/KzQ/RF34EigAAAA=',
    '04-can-truc.webp': 'UklGRoYAAABXRUJQVlA4IHoAAAAwBACdASoUAA0APwForE6rJaQiMAgBYCAJQBdiP/wHbrDro48lSp2enOAA+//XKr22k/1PxHQ8ta+5u8qkqUBetxc04YRZaijbCZ9mbhxc97kC5qyJuw5/w4JtDk/+D+voqj8trejlk8Jyv+aMB31vzjFyS15w5wAAAA==',
    '04-cau-megane.webp': 'UklGRn4AAABXRUJQVlA4IHIAAACwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJYwAAUzgeziIjK+rGgAD8snoeSg4e1wYUDInoI1arZC7o/K5UBS3B9XKzNzxt30tFawmVXJu9XHeWGpWzlVAuz2xCVXeGvHni//HjDkH9ZM+Nxpn4a2ICAAA=',
    '05-robot-yaskawa.webp': 'UklGRnoAAABXRUJQVlA4IG4AAADQAwCdASoUAA0APxFysFAsJqSisAgBgCIJQBdgBHq7TNhfiqba0gAA/oxfawhCxwSpXPdmxc0k1Zd3eqlUkYKBSbEhBOfiWjG+n36O7lAnzbVeZbttPp/nDigGsszyKnm0JQsnvHIDu5QA45oAAA==',
    '05-yatai.webp': 'UklGRnoAAABXRUJQVlA4IG4AAAAwBACdASoUAA0APwFqrU8rJiQiMAgBYCAJQBOmUGdACCUhUKBsEF85tgAA/uzRuSYK4QV65GQO9mS0hKLMxO7hStaNzIy6oN9VcwKwhxAH235Nb40zT2MEFOwF832AXmnTu6wsyHfvk34qjgAAAA==',
    '06-cosmo.webp': 'UklGRoQAAABXRUJQVlA4IHgAAADQAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJZQAAXGlrcYWyEH6k9egA/j/hu1uWDSg19+DvH/pLHMx3XOr41WO3gG1K9wecTRiPdFT1qP57ykkITaK8xU+zGgTzXF1hw5X/H25OFB8Z+JD4JodIof2PrwgAFgFwAAA=',
    '06-torii.webp': 'UklGRoQAAABXRUJQVlA4IHgAAABQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJbACdMoRwN6SAVdsi02Dsv7sQAP37Ow+G5J4gdyrBzKwHXSI98lTtVUE9MgXpuxXS8OIzn9vMNhX8IclVukOW2EGfW08XbWCUJO6Z800BIzfjqB9DHN3hs09XS6cxAAA=',
    '07-dogo.webp': 'UklGRowAAABXRUJQVlA4IIAAAADQAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJZQCw7CIEabbI1wdPPnAA/uF6maVHj9pMxl5ib72k6SnWuEM4jY/8HKra12pWcInbxFldwPQzRLvW6i806toKk4Jk/swpgjd4hhums1kmjuaFp772WME0E+sjphlRGgUi1wC8I/AAAA==',
    '07-kurutoga.webp': 'UklGRlgAAABXRUJQVlA4IEwAAADQAwCdASoUAAcAPwFssE+rJiSiMAgBYCAJQBdiP/wHkBJjOw6gCIAA/tzhtFe2XZjoWTwhtBj4pjMDM7/SMLJzXWwCgQGN1QwFKwAA',
    '07-led.webp': 'UklGRoQAAABXRUJQVlA4IHgAAADQBACdASoUAA0APwForE6rJiQiMAgBYCAJbACdMoLUD//vowDjd0CwN9JFS5rQgAD+7OEnBF/9IuOvNhwvsE3EpyAxQEZmgjb9OnOWrwjS6Y6m2R1s/kV3tA6Rq9OVGJuQa3xzxyCJT1gqw1JBWi4I2xLUAU1AAAA=',
    '07-olfa.webp': 'UklGRoQAAABXRUJQVlA4IHgAAADwAwCdASoUAAkAPwFqrU8rJaQiMAgBYCAJaACdACPPcK4wMg+54F+YAN4uGhP1FP0BVJkT4jozmMJD7Zg1hrPlcQl52kXwOmAvB5IjhXvQgDot8uQacd7NYbfsNKU4VrjmerxMpJaJ69K0sVHHHIJlNXaLSujUAAA=',
    '08-cau-akashi.webp': 'UklGRlgAAABXRUJQVlA4IEwAAADQAwCdASoUAA0APwForE6rJaQiMAgBYCAJYwCdABuUqJZHBd/fpgAA+MeQu1yvbrt185EJRSSDu9pyD3gSxUOuXvT+NDgCu/Pi8AAA',
    '08-thanh-himeji.webp': 'UklGRmgAAABXRUJQVlA4IFwAAACQAwCdASoUAA0APwFqrU8rJaQiMAgBYCAJagCdABsXATRtRgIAAP6NIYkhImSrilPyA0RYRQM4YgDFnbK5HUndJzg386TmjlkNABF127pWWR4xo79fm7mWuioAAA==',
    '09-dotonbori.webp': 'UklGRoQAAABXRUJQVlA4IHgAAABQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJQAAEMl4E+8LQhgD+wmYoTwEjrzHEYlBAODPc+259Y5H2dPan1kGKi8A7JVOENJkt5e/03OBOVWqRbEQgAvKBrGtq5LE3Z4wUxwrtpMlUfxxgZi6BCyICACEwngaPwAA=',
    '09-shitennoji.webp': 'UklGRoYAAABXRUJQVlA4IHoAAAAQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJbACdLwABZra8RjE8tuyyAAD2lu2vFkJFUhgtG94UCRfd0Ii+Zf44u//pLhUi9HYDqWRpqx24qxvF2h32j4vcJYg6Z+P0ztXlh/GX/PmFId/DrGXoJfpYxmh5qTPi/kAAAA==',
    '10-dai-phat.webp': 'UklGRowAAABXRUJQVlA4IIAAAADwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJagCdMoCiAAgz3dQ/NIHgAPjyvYLyrF9WZezFsznaSaczsX+GeWcUtkxloIu61aNyji4a3oD2S/8wIWbDe0vEnXWmBzBsLygkw2bHEo+Ojmiydbgx5xNH1ANAiPAl1i6UChrEbLZAAA==',
    '10-horyuji.webp': 'UklGRoIAAABXRUJQVlA4IHYAAADwAwCdASoUAA0APwForE6rJaQiMAgBYCAJYgCdIDZC+VM0zVlXOpPAAP5bYcTxdfel2e0w18Jy2mPfd0m83dMgLRNwcJi5m8WLWAQO/zMDY27X9ptbDTXUlnP0q3nySGpwfl9nIYZfGVj0RB1d4K0CzI1FoAAA',
    '11-fushimi.webp': 'UklGRm4AAABXRUJQVlA4IGIAAADQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJbACdAB59J8/Uz7leaAAA/tySROXcUu2bvT1cnVkg/MlE+0TNz4wP0o1JYKfNvIsNZ9qflYPj7TLEDfkTVlaN/UYAPByQVgAAAA==',
    '11-shimadzu.webp': 'UklGRoIAAABXRUJQVlA4IHYAAACwAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJQBdgBCvz64845TiFIAD9uzuvNR2zOpFmdyuIBhelSfB8+LLqZSgfkiS+9ReA7HyPVs3yZqE3YtxSH/E3eBVuchoJaFFpc01GfXvtviVI0aSVreOo+baWzw0vWnwA',
    '12-den-ise.webp': 'UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJYgAAPIwhlic54qCTAAD+pdjg/CtfEa53OJftM3I5HJPnZx4zpUdSWxwicJS8WWQ5mtqL+hkr6LZbXoFuHoPovwVe/9syJqSQoCHgAAA=',
    '12-flash.webp': 'UklGRoIAAABXRUJQVlA4IHYAAACwAwCdASoUAA0APwForE6rJaQiMAgBYCAJYgC/OB5vBt4kYqslgAD9cAcaTyUXwYqyXBKptliI0+mvbZhnYQhieBiNkLm1sf/boLMoA3X3GW9xn+bPEN5P8eFKio2ssVMh2/ZSej9Max2HIDjqty/oLSXIKLgA',
    '13-may-det.webp': 'UklGRpQAAABXRUJQVlA4IIgAAABwBACdASoUAA0APwFqrE8rJiQiMAgBYCAJZQCdAYua37Mhb7ORVJAVOHUtAAD+JgQJmxA1gDY+q6TUZsryd3HEcbLN9OcQd/ZZb0AaTWmX9G8NoWCXCpwCQzAkgB3g5gRu85cRbCJNgGBSznu+QcljGNXyip9upUUpOPteOiqbB+gR4fVBzAAA',
    '13-thanh-nagoya.webp': 'UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJZgCdABQmt5jGYmT2BzzAAPZsQ5XA6wYuk5XJdm5ZLVyeSB4V53aZfvVlSNERoEUs+J7exh+ZwzakMWtdol6ennGoXV3ddLudlPeyQDgnqYfpU6ofxDbbGEOsrJypI8dAAA==',
    '14-cam-bien.webp': 'UklGRnIAAABXRUJQVlA4IGYAAABQAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJZQAAKGcHUmsgAADIYFY1ILVdu8JNEu/4usJdx3016u/6iI8aljCzEzJMDyKuUAL6qQFzG/M3BKglLHSGpHufzjvWudWr5PCREny8AAA=',
    '14-shirakawa.webp': 'UklGRo4AAABXRUJQVlA4IIIAAABQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJQBWGUBRAJWYWEYeGgUvAZw6AAP7tTFyc69pulMWlXprFjenSlrYwMG8LaMN2PyKtNBKqUWos62UDeOrnBxjPHsJb7/jrRMBf4L8vD2lF/ClmsLctZIQTMeKBkNNAOhdOLIEb1ggCyAAA',
    '15-phu-si.webp': 'UklGRnQAAABXRUJQVlA4IGgAAADQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJbACdACGuY+vX8Q++gMAA/iKTTZCwm3dpF9AQ2qID9JF5zufImw/HIWcD3G7JefZOpfNwE2bR7EQvc7qZR2kEzk0JrZVyRmudb7GLw+AAAA==',
    '15-super-cub.webp': 'UklGRogAAABXRUJQVlA4IHwAAADQAwCdASoUAA0APwForE6rJiQiMAgBYCAJQBgbhCukS9uOKDOXPwAA/u1ZfRapmCkoCNCdel9K/azpmY1XXCXLyCEYI1lOAX8+ikLDaLQUgr4atWhzZdhKIWLK7H1fubJ4OQchDfR4S/mWiWlcNRoBPIm3UKQoZb2nBVgA',
    '16-kaminarimon.webp': 'UklGRowAAABXRUJQVlA4IIAAAACwAwCdASoUAA0APwForE6rJaQiMAgBYCAJQBOgBDntUbPxP8HqgAD4YvNrYlw9mP9L4xASJvZuEC5xxwgHLc0VqNe/x2ynvaRjJz8+bgyo9mV1/ZcWrBG0QxlSNFPpG3OhNBFkPM2d0UWWCKMJaGWPiuP/8LDFMMZyPuELfz8QAA==',
    '16-shinkansen.webp': 'UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoUAA0APwFqrU8rJaQiMAgBYCAJYwDE2CHu5rNSPbunxZwAAP7VB28L9LRUh9+i/mBLGdvJzF7ZT5FXjt7AHXx41VX3Pbd7cW//JRJ5zFtFDYrdwUjndQew6r+ey+nA9TMDMobKZvPgAA==',
    '16-walkman.webp': 'UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoUAA0APwFqrU6rJiQiMAgBYCAJYwAAQyDvM1k0MrBAAP7ytDG/hTDT15LOSXHmTCmxwPmmCsPk5vrldFEr5f9dMDJK/Z5tQjEAAA==',
    '17-dong-co.webp': 'UklGRnQAAABXRUJQVlA4IGgAAADQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJQBOgA6STywlZiLCvYcAA/jx+THDlpIiyy/5WIHIutadnZFb7AjWsgevLyIhdoCZ/XFqBvmB9cqHU3D8BkRcbf+lqa7XY/KbYhYExvoAAAA==',
    '17-yomeimon.webp': 'UklGRoQAAABXRUJQVlA4IHgAAADQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJQBOmXnX/wGGnVhM+VgAA/XY5uVWvclyTsib3tiwt+ev9PjYLHRFv9HwDPXvw8wEkj/X9G2Zh+Vrt29+lbXHqrOhiJpeBPACqURpPcBt0w5iRJmBYOx/aztvsj70gAAA=',
    '18-ham-seikan.webp': 'UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJZQDE2CHYPGchyZuyBbQAAP4/3fdnY1ZrMGqyEkq0HDr6oT8El+KkFEg7+FUT9HrMhkiaoc/6QXEKkt/2iiB02zLdv0lAAAA=',
    '18-nebuta.webp': 'UklGRpIAAABXRUJQVlA4IIYAAABwBACdASoUAA0APwForE6rJaQiMAgBYCAJZACdMoGv/gQF+4ehKGQz/SIpQAD+6hgP+PV+hsMox3cSUhGknYVcXhTBt/en24taNNtiGqa9znH2wJofBkBIuCv2KUCVnZF9yxwlNnah3srHtRrFRW74VQUxi8C/PwrmGMwJNJnhYPnFBmIgAA==',
    '19-le-hoi-tuyet.webp': 'UklGRm4AAABXRUJQVlA4IGIAAACwAwCdASoUAA0APwFqrU8rJiQiMAgBYCAJYwCo9BK3hBrXdlUCwAD26XNoh4IktWlzGttRLSa39dmlKGVmKGsWl6+K6Jobd+rRtcVMUDWAaQpakzqq5B0PO/bW54uVCQAAAA==',
    '19-rapidus.webp': 'UklGRlAAAABXRUJQVlA4IEQAAACwAwCdASoUAA0APwFsrU8rJiQiMAgBYCAJZQCdACHESbiHTfu9mAD+UNM1H0h3a2kDnsZT+miY/jA3ryoXGpf2xTFIAA==',
    '45-chi-tay.webp': 'UklGRogAAABXRUJQVlA4IHwAAACwAwCdASoUABAAPwFqrE8rJiQiMAgBYCAJZQAAWW9MeMxoWgofAAD32vQcQ+ntD6+Pn3Sug94xgL5gC31PrpiugF0a/IjHjVcseEz0+6hQyCV55q0VX7ghUEXfTDeXaxF4vzShgurPrNyPgMwhPNSwdbE+/8GWp4KcAAAA'
  };
  var P = W.CDKS_PHOTO, D = W.document, IM = {}, WAIT = [1500, 4000, 9000];
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* IM[tệp]: ok = địa chỉ đã tải xong, on = đang tải, bad = đã thử hết lượt */
  function each(f, fn) { [].forEach.call(D.querySelectorAll('.pht[data-f="' + f + '"]'), fn); }
  function put(f) { var o = IM[f]; each(f, function (e) { var m = e.querySelector('img'); if (o.ok && m.getAttribute('src') !== o.ok) m.src = o.ok; e.classList.toggle('pht--ok', !!o.ok); e.classList.toggle('pht--bad', !!o.bad && !o.ok); }); }
  function load(f, done) {
    var o = IM[f] || (IM[f] = { cb: [] }); if (o.ok) { if (done) done(); return; } if (done) o.cb.push(done); if (o.on) return; o.on = 1; o.bad = 0; o.k = 0; put(f);
    function end() { var l = o.cb; o.cb = []; o.on = 0; put(f); l.forEach(function (x) { x(); }); }
    (function go() {
      var im = new Image(), k = o.k, late, over = 0;
      function fail() { if (over || o.ok) return; over = 1; W.clearTimeout(late); if (k < WAIT.length) W.setTimeout(function () { if (!o.ok) { o.k = k + 1; go(); } }, WAIT[k]); else { o.bad = 1; end(); } }
      im.onload = function () { W.clearTimeout(late); if (o.ok) return; o.ok = im.src; o.im = im; o.bad = 0; end(); };
      im.onerror = fail; late = W.setTimeout(fail, 15000); im.src = 'img/' + f + (k ? '?r=' + k : '');
    })();
  }
  function cre(x) { var t = 'Ảnh: ' + esc(x.by) + (x.lic ? ', ' + esc(x.lic) : ''); return x.u ? '<a target="_blank" rel="noopener" href="' + x.u + '">' + t + '</a>' : '<span class="pht__n">' + t + '</span>'; }
  function get(x) { return typeof x === 'string' ? P.k[x] : x; }
  /* ảnh nhỏ nằm trong nút: không có chú thích, ghi tên người chụp bằng P.by ở dưới */
  P.thumb = function (k) { var x = get(k), o; load(x.f); o = IM[x.f]; return '<span class="pht pht--t' + (o.ok ? ' pht--ok' : '') + '" data-f="' + x.f + '"><span class="pht__i" style="aspect-ratio:' + x.w + '/' + x.h + ';background-image:url(data:image/webp;base64,' + Q[x.f] + ')"><img' + (o.ok ? ' src="' + o.ok + '"' : '') + ' alt=""></span></span>'; };
  P.by = function (l) { return '<p class="pht__l">Ảnh: ' + l.map(function (k) { var x = get(k); return '<a target="_blank" rel="noopener" href="' + x.u + '">' + esc(x.by) + ', ' + esc(x.lic) + '</a>'; }).join('; ') + '</p>'; };
  P.fig = function (x) {
    if (x instanceof Array) return '<div class="pht2">' + x.map(P.fig).join('') + '</div>';
    x = get(x); if (!x) return ''; var o; load(x.f); o = IM[x.f];
    return '<figure class="pht' + (o.ok ? ' pht--ok' : o.bad ? ' pht--bad' : '') + '" data-f="' + x.f + '"><span class="pht__i" style="aspect-ratio:' + x.w + '/' + x.h + (Q[x.f] ? ';background-image:url(data:image/webp;base64,' + Q[x.f] + ')' : '') + '"><img' + (o.ok ? ' src="' + o.ok + '"' : '') + ' width="' + x.w + '" height="' + x.h + '" alt="' + esc(x.alt) + '"><button type="button" class="pht__r">Tải lại ảnh</button></span><figcaption>' + esc(x.c) + ' ' + cre(x) + '</figcaption></figure>';
  };
  /* ảnh của ga n: địa điểm, công nghệ, rồi ảnh trong các chặng */
  P.of = function (n) {
    var s = W.CDKS_TRIP.stops[n], a = (W.CDKS_ACTS || {})[n], l = []; function add(x) { if (x instanceof Array) { x.forEach(add); return; } x = get(x); if (x && x.f && l.indexOf(x.f) < 0) l.push(x.f); }
    if (!s) return l; add(P.p[n]); add((P.q || {})[n]); (s.tech || []).forEach(function (t) { add(P.t[t.v]); if (t.zoom) t.zoom.ph.forEach(add); }); ((a && a.steps) || []).forEach(function (t) { add(t.ph); if (t.real) { t.real.v.forEach(function (y) { add(y[2]); }); add(t.real.ph); } if (t.q3) add(t.q3.ph); (t.reads || []).forEach(function (r) { add(P.r[r.i]); }); }); return l;
  };
  P.all = function () { var l = [], n; for (n = 1; n <= 19; n++) P.of(n).forEach(function (f) { if (l.indexOf('img/' + f) < 0) l.push('img/' + f); }); return l; };
  /* tải trước ga n, xong mới đến ga sau; máy bật chế độ tiết kiệm dữ liệu thì chỉ tải ga n */
  P.pre = function (n) {
    var l = P.of(n), k = l.length, c = W.navigator.connection; function next() { if (--k > 0 || (c && c.saveData)) return; P.of(n + 1).forEach(function (f) { load(f); }); }
    l.forEach(function (f) { load(f, next); });
  };
  D.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.pht__r'); if (b) { e.preventDefault(); load(b.closest('.pht').getAttribute('data-f')); } });
  W.addEventListener('online', function () { Object.keys(IM).forEach(function (f) { if (IM[f].bad) load(f); }); });
})(window);
