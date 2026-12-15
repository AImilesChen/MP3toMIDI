import type { LocalePagesDictionary } from "@/i18n/types";

export const VI_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "BƯỚC",
  home: {
    metaTitle: "Chuyển MP3 sang MIDI miễn phí trực tuyến — không giới hạn & không cần đăng ký",
    metaDescription:
      "Chuyển tệp âm thanh MP3 và WAV sang MIDI (.mid) chuẩn miễn phí ngay trên trình duyệt. Hỗ trợ cắt đoạn, thu âm micro, xem Piano Roll và không tải lên máy chủ.",
    h1: "Công cụ chuyển MP3 sang MIDI miễn phí trực tuyến",
    subtitle:
      "Mở tệp MP3 hoặc WAV, thu âm từ micro, cắt đoạn mong muốn, kiểm tra nốt nhạc trên Piano Roll và tải xuống tệp .mid chuẩn.",
    howKicker: "01 / CÁCH SỬ DỤNG",
    howHeading: "Chuyển MP3 sang MIDI ngay trên trình duyệt chỉ với 3 bước",
    steps: [
      {
        title: "Chọn tệp âm thanh hoặc thu âm bằng micro",
        desc: "Kéo thả tệp MP3, WAV, M4A, FLAC, OGG hoặc ngân nga giai điệu trực tiếp vào micro. Không có tệp nào bị gửi lên máy chủ.",
      },
      {
        title: "Cắt đoạn giai điệu và chọn độ chính xác",
        desc: "Dùng thanh cắt sóng âm để chọn 15–120 giây giai điệu sạch và chọn mức nhận diện: Gọn, Cân bằng hoặc Chi tiết.",
      },
      {
        title: "Nghe thử trên Piano Roll rồi tải .mid",
        desc: "Kiểm tra cao độ và tiết tấu bằng bộ tổng hợp tích hợp, sau đó tải tệp .mid chuẩn chỉ với một cú nhấp chuột.",
      },
    ],
    casesKicker: "02 / KẾT QUẢ TỐT NHẤT & GIỚI HẠN",
    casesHeading: "Loại âm thanh nào cho kết quả chuyển sang MIDI chính xác nhất?",
    bestTitle: "Nguồn âm thanh lý tưởng",
    bestPoints: [
      "Piano độc tấu, đàn piano điện, guitar thùng rải hợp âm và giọng hát mộc rõ nét",
      "Ý tưởng giai điệu hoặc đoạn ngân nga ghi âm bằng điện thoại",
      "Track nhạc cụ đã tách riêng (stem) như piano, bass hoặc vocal",
      "Tệp WAV không nén hoặc MP3 rõ nét từ 192 kbps trở lên",
    ],
    limitsTitle: "Giới hạn minh bạch",
    limitsPoints: [
      "Bản phối đầy đủ gồm trống, bass, guitar và giọng hát chồng chéo có thể sinh thêm nốt nhiễu",
      "Tiếng vang (reverb) quá dày hoặc tạp âm nền làm giảm độ chuẩn khi bắt đầu nốt",
      "Chỉ xử lý tệp cục bộ trên máy (không trích xuất liên kết từ YouTube hay Spotify)",
      "Chỉ chuyển đổi những bản thu mà bạn có quyền sở hữu hoặc được phép sử dụng",
    ],
    faqs: [
      {
        question: "MP3toMIDI.cc có thực sự miễn phí 100% và không giới hạn ẩn không?",
        lead: "Có, công cụ chuyển MP3 sang MIDI cùng toàn bộ 10 công cụ âm thanh đều miễn phí 100% và không giới hạn lượt dùng.",
        body: "Không cần tạo tài khoản, không cần thẻ ngân hàng và tệp .mid tải về hoàn toàn không bị gắn giới hạn.",
      },
      {
        question: "Tệp âm thanh của tôi có bị tải lên máy chủ không?",
        lead: "Không, tệp âm thanh không bao giờ rời khỏi thiết bị của bạn.",
        body: "Mọi bước giải mã, cắt đoạn, nhận diện nốt bằng AI mã nguồn mở và tạo tệp .mid đều chạy hoàn toàn trong bộ nhớ trình duyệt.",
      },
      {
        question: "Độ chính xác khi chuyển cả bài hát MP3 sang MIDI như thế nào?",
        lead: "Rất chính xác với nhạc cụ độc tấu và giọng hát sạch, nhưng chỉ mang tính tham khảo với bản phối dày nhiều nhạc cụ.",
        body: "Để bản MIDI sạch nhất, hãy cắt đoạn 15–120 giây rõ giai điệu hoặc dùng stem piano/giọng hát đã tách trước.",
      },
      {
        question: "Tôi có thể mở tệp .mid tải về bằng phần mềm nào?",
        lead: "Mở trực tiếp trên mọi phần mềm làm nhạc (DAW) và ứng dụng luyện tập piano.",
        body: "Nhập vào FL Studio, Ableton Live, Logic Pro, Cubase hoặc GarageBand để thay tiếng nhạc cụ ảo, hoặc mở bằng MuseScore và Synthesia.",
      },
      {
        question: "Tại sao nghe thử MIDI có âm thanh khác bản MP3 gốc?",
        lead: "Vì MIDI lưu dữ liệu nốt nhạc (cao độ, trường độ và nhịp), không phải bản ghi âm thanh gốc.",
        body: "Tiếng đàn gọn nhẹ trên web dùng để kiểm tra đúng nốt; khi đưa vào DAW bạn có thể gắn bất kỳ thư viện nhạc cụ nào.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Chuyển WAV sang MIDI miễn phí trực tuyến — không nén & không cần đăng ký",
      metaDescription:
        "Chuyển bản thu WAV (PCM) không nén sang tệp MIDI (.mid) miễn phí trên trình duyệt. Hỗ trợ cắt đoạn, xem Piano Roll và xử lý 100% cục bộ.",
      h1: "Công cụ chuyển WAV sang MIDI miễn phí trực tuyến",
      subtitle:
        "Chuyển bản thu WAV PCM không nén (cũng hỗ trợ MP3) sang tệp .mid dễ chỉnh sửa ngay trên trình duyệt kèm Piano Roll.",
      ctaLabel: "Chọn tệp WAV / âm thanh",
      stepsKicker: "01 / CÁC BƯỚC CHUYỂN ĐỔI",
      stepsHeading: "Chuyển WAV chất lượng cao sang MIDI trong 3 bước",
      steps: [
        {
          title: "Mở tệp WAV PCM của bạn",
          desc: "Kéo thả tệp WAV 16-bit hoặc 24-bit (hoặc MP3). Ngay cả tệp dung lượng lớn cũng mở tức thì mà không phải chờ tải lên.",
        },
        {
          title: "Chọn đoạn giai điệu sạch nhất",
          desc: "Cắt 15–120 giây độc tấu rõ nét để AI nhận diện nhanh hơn và hạn chế nốt thừa.",
        },
        {
          title: "Kiểm tra trên Piano Roll rồi tải .mid",
          desc: "Nghe thử ngay trên trình duyệt và lưu tệp .mid chuẩn để đưa vào DAW.",
        },
      ],
      table: {
        kicker: "02 / SO SÁNH ĐỊNH DẠNG",
        heading: "WAV và MP3 khi chuyển sang MIDI khác nhau ra sao?",
        columns: ["Tiêu chí", "WAV (PCM không nén)", "MP3 (nén có hao hụt)"],
        rows: [
          ["Độ nét đầu nốt & họa âm", "Giữ trọn vẹn điểm khởi phát (transient) và họa âm gốc", "Bitrate thấp dễ làm mờ dải cao và đầu nốt"],
          ["Dung lượng mỗi phút", "~10 MB (44,1 kHz, 16-bit)", "~1–1,5 MB (128–192 kbps)"],
          ["Xử lý cục bộ", "100% tại trình duyệt, không chờ tải lên", "100% tại trình duyệt, không chờ tải lên"],
          ["Phù hợp nhất cho", "Stem xuất từ DAW, thu âm phòng thu, ký âm chi tiết", "Đoạn nhạc phổ thông, ghi âm trên điện thoại"],
        ],
      },
      faqs: [
        {
          question: "Vì sao WAV cho ra bản MIDI sạch hơn MP3 chất lượng thấp?",
          lead: "Định dạng WAV PCM giữ nguyên dạng sóng gốc mà không bị méo do thuật toán nén.",
          body: "Nhờ vậy AI cục bộ nhận diện chính xác hơn thời điểm bắt đầu và độ dài từng nốt piano hay guitar.",
        },
        {
          question: "Tệp WAV dung lượng lớn có làm chậm trình duyệt không?",
          lead: "Không cần tải qua mạng nên tệp được đọc trực tiếp từ máy tính rất nhanh.",
          body: "Khi cắt đoạn 15–120 giây, quá trình chuyển đổi chỉ mất vài giây trên hầu hết trình duyệt.",
        },
        {
          question: "Tôi có thể mở tệp MP3 ngay tại trang WAV sang MIDI này không?",
          lead: "Có, công cụ hỗ trợ đầy đủ cả WAV, MP3, FLAC, M4A và OGG.",
          body: "Bạn không cần chuyển sang trang khác để xử lý định dạng âm thanh tương thích.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Chuyển âm thanh sang MIDI miễn phí trực tuyến — MP3, WAV, M4A, FLAC & giọng hát",
      metaDescription:
        "Ký âm tệp MP3, WAV, M4A, FLAC, OGG hoặc bản thu micro sang MIDI (.mid) miễn phí ngay trên trình duyệt. Xử lý 100% cục bộ, không cần đăng ký.",
      h1: "Công cụ chuyển âm thanh sang MIDI miễn phí",
      subtitle:
        "Chuyển MP3, WAV, M4A, FLAC, OGG hoặc bản thu từ micro sang tệp .mid có thể chỉnh sửa bằng AI cục bộ trên trình duyệt.",
      stepsKicker: "01 / CÁC BƯỚC KÝ ÂM",
      stepsHeading: "Chuyển mọi định dạng âm thanh hỗ trợ sang MIDI trong 3 bước",
      steps: [
        {
          title: "Chọn tệp âm thanh hoặc thu trực tiếp",
          desc: "Hỗ trợ bản ghi âm điện thoại (M4A), tệp FLAC/WAV không nén, MP3 hoặc thu giai điệu qua micro.",
        },
        {
          title: "Cắt đoạn và tùy chỉnh độ chính xác",
          desc: "Chọn đoạn giai điệu rõ nhất rồi chọn mức Gọn, Cân bằng hoặc Chi tiết.",
        },
        {
          title: "Xuất tệp .mid đưa vào DAW",
          desc: "Xem lại trên Piano Roll và mở .mid trong FL Studio, Ableton Live, Logic Pro hay GarageBand.",
        },
      ],
      table: {
        kicker: "02 / ĐỊNH DẠNG HỖ TRỢ",
        heading: "Các định dạng âm thanh xử lý trực tiếp trên trình duyệt",
        columns: ["Định dạng", "Nguồn phổ biến", "Hỗ trợ trình duyệt"],
        rows: [
          ["MP3 (.mp3)", "Bài hát, nhạc beat, podcast", "Hỗ trợ mặc định trên mọi trình duyệt"],
          ["WAV (.wav)", "Xuất từ DAW, máy ghi âm chuyên dụng", "Giải mã không nén trên mọi trình duyệt"],
          ["M4A / AAC", "Ghi âm iPhone và điện thoại di động", "Tương thích Chrome, Edge và Safari"],
          ["FLAC / OGG", "Thư viện nhạc lossless và mã nguồn mở", "Hỗ trợ trực tiếp trên trình duyệt hiện đại"],
        ],
      },
      faqs: [
        {
          question: "Có thể chuyển tệp ghi âm điện thoại (M4A) sang MIDI không?",
          lead: "Có, bạn chỉ cần mở tệp M4A hoặc thu trực tiếp ở tab Thu âm micro.",
          body: "Giai điệu ngân nga đơn âm không nhạc nền thường cho kết quả rất sạch để phác thảo sáng tác.",
        },
        {
          question: "Công cụ có tự tách giọng hát và nhạc cụ thành nhiều track MIDI không?",
          lead: "Hiện tại công cụ xuất ra một track MIDI đa âm hợp nhất.",
          body: "Với bài hát đầy đủ, bạn nên tách stem piano hoặc vocal trước rồi mới chuyển sang MIDI.",
        },
        {
          question: "Có giới hạn số lượt chuyển đổi mỗi ngày không?",
          lead: "Hoàn toàn không giới hạn và không cần đăng nhập.",
          body: "Mọi tác vụ chạy trực tiếp trên trình duyệt thiết bị của bạn.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Trình phát MIDI trực tuyến miễn phí — nghe .mid kèm Piano Roll không cần DAW",
      metaDescription:
        "Phát mọi tệp .mid hoặc .midi ngay trên trình duyệt với bộ tổng hợp âm thanh tích hợp và màn hình Piano Roll đầy đủ. Miễn phí 100%, không cần đăng ký.",
      h1: "Trình phát MIDI trực tuyến miễn phí",
      subtitle:
        "Nghe ngay mọi tệp .mid trên trình duyệt với tiếng đàn tích hợp và lưới nốt Piano Roll toàn dải — không cần cài đặt DAW.",
      stepsKicker: "01 / CÁCH SỬ DỤNG",
      stepsHeading: "Phát tệp MIDI trực tuyến trong 3 bước",
      steps: [
        {
          title: "Kéo thả tệp .mid hoặc .midi",
          desc: "Toàn bộ track và sự kiện nốt nhạc được nạp tức thì ngay trên trình duyệt.",
        },
        {
          title: "Quan sát toàn bộ dải nốt trên Piano Roll",
          desc: "Khung hiển thị tự động căn vừa toàn bộ quãng nốt mà không cần cuộn lên xuống.",
        },
        {
          title: "Nhấn phát và điều chỉnh âm lượng",
          desc: "Nghe trực tiếp bằng bộ tổng hợp web tích hợp và tua nhanh trên thanh thời gian.",
        },
      ],
      table: {
        kicker: "02 / KHI NÀO NÊN DÙNG",
        heading: "Lợi ích của trình phát MIDI trên trình duyệt",
        columns: ["Tình huống", "Bất tiện thường gặp", "Ưu điểm của trình phát trực tuyến"],
        rows: [
          ["Kiểm tra tệp .mid mới tải", "Windows và macOS không phát sẵn tệp .mid", "Nghe thử ngay trong chưa đầy 1 giây"],
          ["Lọc kho mẫu MIDI", "Mở phần mềm DAW nặng chỉ để nghe rất mất thời gian", "Xem nhanh nốt nhạc trên Piano Roll tức thì"],
          ["Dạy và học nhạc", "Máy tính phòng học hoặc điện thoại không có DAW", "Chỉ cần mở trang web là phát cục bộ ngay"],
        ],
      },
      faqs: [
        {
          question: "Tại sao mở tệp .mid trên máy tính lại không có tiếng?",
          lead: "MIDI chỉ chứa dữ liệu nốt nhạc và cần một bộ tổng hợp (synthesizer) để tạo ra âm thanh.",
          body: "Hệ điều hành đời mới đã bỏ trình phát MIDI mặc định, còn trang này tích hợp sẵn bộ phát ngay trong trình duyệt.",
        },
        {
          question: "Trình phát có hỗ trợ tệp MIDI nhiều track không?",
          lead: "Có, toàn bộ track nốt nhạc được gộp để phát ngay lập tức và hiển thị trên Piano Roll.",
          body: "Rất tiện để kiểm tra nhanh bản hòa âm piano hoặc vòng hợp âm.",
        },
        {
          question: "Tôi có thể chuyển tệp MIDI này sang MP3 hoặc bản nhạc luôn không?",
          lead: "Có, hãy chọn mục \"MIDI sang MP3\" hoặc \"Bản nhạc\" trên thanh menu phía trên.",
          body: "Tất cả đều miễn phí và chạy cục bộ trên trình duyệt.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Đo BPM bài hát miễn phí trực tuyến — tìm nhịp độ, máy đếm nhịp & tông nhạc",
      metaDescription:
        "Đo chính xác BPM, nhịp nửa/gấp đôi và tông nhạc của mọi tệp MP3 hoặc WAV miễn phí trên trình duyệt. Tích hợp máy đếm nhịp và Tap Tempo thủ công.",
      h1: "Công cụ đo BPM bài hát miễn phí trực tuyến",
      subtitle:
        "Đo nhịp độ (BPM), nhịp nửa/gấp đôi và tông nhạc từ MP3 hoặc WAV cục bộ trên trình duyệt, kèm máy đếm nhịp và gõ nhịp Tap Tempo.",
      stepsKicker: "01 / CÁCH ĐO BPM",
      stepsHeading: "Tìm chính xác BPM của bài hát trong 3 bước",
      steps: [
        {
          title: "Mở tệp MP3 hoặc WAV",
          desc: "Bộ phân tích DSP cục bộ trên trình duyệt tính toán khoảng cách phách tức thì mà không gửi tệp lên máy chủ.",
        },
        {
          title: "Xem BPM làm tròn, số thập phân và nhịp nửa/gấp đôi",
          desc: "Hiển thị BPM chính, BPM chính xác tới 1 chữ số thập phân, thuật ngữ tốc độ và mốc 0,5× / 2×.",
        },
        {
          title: "Kiểm chứng bằng máy đếm nhịp hoặc Tap Tempo",
          desc: "Bật tiếng gõ metronome song song với bài hát hoặc tự gõ tay theo nhịp để xác nhận.",
        },
      ],
      table: {
        kicker: "02 / THAM KHẢO THEO THỂ LOẠI",
        heading: "Khoảng BPM phổ biến theo từng dòng nhạc",
        columns: ["Thể loại nhạc", "Khoảng BPM thường gặp", "Ứng dụng phổ biến"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Beat rap, nhạc chill làm việc, ballad"],
          ["V-Pop / Pop / Acoustic", "95 – 128 BPM", "Nhạc trẻ thịnh hành, đệm guitar, video ngắn"],
          ["House / EDM / Techno", "120 – 135 BPM", "Set DJ, nhạc club, playlist tập luyện"],
          ["Drum & Bass / Trap nhanh", "140 – 175 BPM", "Nhạc điện tử sôi động và nhịp double-time"],
        ],
      },
      faqs: [
        {
          question: "Tại sao kết quả BPM đôi khi bằng một nửa hoặc gấp đôi cảm nhận thực tế?",
          lead: "Với các dòng nhạc như trap, rock hay EDM, cả nhịp nửa và nhịp gấp đôi đều hợp lý về tiết tấu.",
          body: "Vì vậy báo cáo luôn hiển thị sẵn mốc 0,5× và 2× kèm máy đếm nhịp để bạn chọn đúng cảm giác nhịp.",
        },
        {
          question: "Thanh tốc độ phát (0,5× – 1,5×) dùng để làm gì?",
          lead: "Giúp bạn nghe chậm lại hoặc nhanh lên đồng thời xem BPM mới được quy đổi trực tiếp.",
          body: "Rất hữu ích cho DJ, làm remix và tập những đoạn nhạc nhanh.",
        },
        {
          question: "Bài hát của tôi có bị tải lên máy chủ khi đo không?",
          lead: "Không, toàn bộ quá trình phân tích BPM diễn ra cục bộ ngay trên trình duyệt.",
          body: "Bạn hoàn toàn yên tâm khi kiểm tra các bản demo chưa phát hành.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Tìm tông nhạc miễn phí trực tuyến — giọng trưởng/thứ, âm giai & mã Camelot",
      metaDescription:
        "Xác định tông nhạc (trưởng/thứ), giọng song song, mã Camelot cho DJ, 7 nốt âm giai và biểu đồ 12 cao độ (Chromagram) từ MP3 hoặc WAV miễn phí trên trình duyệt.",
      h1: "Công cụ tìm tông nhạc (Key) miễn phí trực tuyến",
      subtitle:
        "Phát hiện tông nhạc, giọng song song trưởng/thứ, mã Camelot cho DJ, 7 nốt âm giai và biểu đồ 12 nốt cục bộ trên trình duyệt.",
      stepsKicker: "01 / CÁCH PHÂN TÍCH",
      stepsHeading: "Tìm tông và âm giai của bài hát trong 3 bước",
      steps: [
        {
          title: "Chọn tệp MP3 hoặc WAV",
          desc: "Trình duyệt trích xuất cục bộ phân bố năng lượng của 12 bán cung (Chromagram).",
        },
        {
          title: "Xem tông chính, giọng song song và mã Camelot",
          desc: "Nhận ngay tông nhạc khả dĩ nhất, cặp giọng song song và các tông hòa hợp để mix nhạc.",
        },
        {
          title: "Dùng 7 nốt âm giai hoặc cài đặt Auto-Tune",
          desc: "Áp dụng 7 nốt hiển thị để chơi solo, viết câu bass hoặc chỉnh cao độ giọng hát.",
        },
      ],
      table: {
        kicker: "02 / BẢNG MÃ CAMELOT",
        heading: "Các tông nhạc phổ biến và vòng Camelot để mix nhạc hài hòa",
        columns: ["Tông nhạc (Trưởng / Thứ song song)", "Mã Camelot", "Các tông lân cận hòa hợp"],
        rows: [
          ["C Trưởng / A Thứ (Đô trưởng / La thứ)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Trưởng / E Thứ (Sol trưởng / Mi thứ)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Trưởng / B Thứ (Rê trưởng / Si thứ)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Trưởng / D Thứ (Fa trưởng / Rê thứ)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Trưởng / C Thứ (Mi♭ trưởng / Đô thứ)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Mã Camelot (ví dụ 8B hoặc 8A) là gì?",
          lead: "Đây là hệ thống ký hiệu giúp DJ và nhà sản xuất ghép nối hai bài hát mượt mà không bị chỏi tông.",
          body: "Cùng số, lệch ±1 số liền kề (8B→9B) hoặc chuyển A↔B cùng số (8B↔8A) đều hòa hợp về hòa âm.",
        },
        {
          question: "Tại sao giọng song song (như Đô trưởng và La thứ) luôn hiển thị cùng nhau?",
          lead: "Vì giọng trưởng và giọng thứ song song dùng chung chính xác 7 nốt nhạc giống nhau.",
          body: "Hiển thị cả hai giúp bạn dễ xác nhận bài hát mang màu sắc tươi sáng (trưởng) hay trầm lắng (thứ).",
        },
        {
          question: "Áp dụng kết quả vào Auto-Tune hoặc Melodyne như thế nào?",
          lead: "Chọn đúng chủ âm và điệu thức (Major hoặc Minor) vào mục Scale của plugin.",
          body: "Giọng hát sẽ được chỉnh cao độ khớp tự nhiên theo 7 nốt của bài.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Tìm hợp âm bài hát miễn phí trực tuyến — phím piano, dịch tông & xuất .mid",
      metaDescription:
        "Bắt hợp âm bài hát từ MP3 hoặc WAV miễn phí trên trình duyệt. Đồng bộ phím đàn piano trực tiếp, phát chậm 0,5×, dịch tông (capo) và xuất tệp hợp âm .mid.",
      h1: "Công cụ tìm hợp âm bài hát miễn phí trực tuyến",
      subtitle:
        "Nhận diện vòng hợp âm từ MP3 hoặc WAV cục bộ — có phím piano đồng bộ trực tiếp, phát chậm, dịch tông (±6 nửa cung) và xuất tệp .mid.",
      stepsKicker: "01 / CÁCH BẮT HỢP ÂM",
      stepsHeading: "Tìm và đệm theo hợp âm bài hát trong 3 bước",
      steps: [
        {
          title: "Mở bài hát MP3 hoặc WAV của bạn",
          desc: "Phân tích cục bộ trích xuất trục thời gian hợp âm trưởng/thứ cùng tông nhạc và BPM.",
        },
        {
          title: "Tập theo phím piano với phát chậm và lặp đoạn",
          desc: "Hợp âm đang vang và kế tiếp tự động sáng lên khi phát; hỗ trợ 0,5×, lặp đoạn khó và dịch tông ±6 nửa cung.",
        },
        {
          title: "Sao chép hợp âm hoặc xuất track .mid",
          desc: "Sao chép vòng hợp âm kèm mốc thời gian hoặc tải tệp .mid dùng ngay trong DAW.",
        },
      ],
      table: {
        kicker: "02 / VÒNG HỢP ÂM KINH ĐIỂN",
        heading: "Những vòng hợp âm phổ biến nhất trong V-Pop, Ballad và Acoustic",
        columns: ["Vòng hợp âm (tông C)", "Bậc hòa âm", "Cảm xúc & thể loại"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Vòng hợp âm quốc dân cho nhạc pop và ballad"],
          ["Am – F – C – G", "vi – IV – I – V", "Giai điệu sâu lắng cho đệm hát guitar thùng"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Vòng 4536 giàu cảm xúc rất phổ biến trong V-Pop và nhạc phim"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Màu sắc mượt mà cho R&B, soul và jazz pop"],
        ],
      },
      faqs: [
        {
          question: "Tính năng dịch tông ±6 nửa cung hữu ích khi nào?",
          lead: "Giúp chuyển đổi hợp âm tức thì để kẹp capo trên guitar hoặc điều chỉnh theo quãng giọng hát của bạn.",
          body: "Thẻ hợp âm, phím piano minh họa và tệp .mid xuất ra đều được dịch tông đồng bộ ngay lập tức.",
        },
        {
          question: "Bên trong tệp \"Xuất hợp âm .mid\" có gì?",
          lead: "Một track MIDI chuẩn chứa các hợp âm ba đã nhận diện, khớp đúng thời điểm và BPM bài hát.",
          body: "Kéo vào FL Studio, Logic, Ableton hoặc GarageBand là có ngay lớp đệm piano hoặc pad.",
        },
        {
          question: "Tôi có thể lặp đi lặp lại một đoạn hợp âm khó để luyện tay không?",
          lead: "Có, hãy bật \"Lặp lại đoạn\" và hạ tốc độ xuống 0,5× hoặc 0,75×.",
          body: "Nhấn vào bất kỳ thẻ hợp âm nào để trình phát tự động lặp riêng đoạn đó.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Chuyển MIDI sang MP3 miễn phí trực tuyến — xuất MP3 & WAV không cần đăng ký",
      metaDescription:
        "Chuyển tệp MIDI (.mid) sang âm thanh MP3 128 kbps và WAV không nén miễn phí ngay trên trình duyệt. Tiếng piano cục bộ và không tải lên máy chủ.",
      h1: "Công cụ chuyển MIDI sang MP3 miễn phí trực tuyến",
      subtitle:
        "Tổng hợp mọi tệp .mid bằng tiếng piano tích hợp ngay trên trình duyệt và tải xuống MP3 (128 kbps) cùng WAV không nén tức thì.",
      stepsKicker: "01 / CÁC BƯỚC CHUYỂN ĐỔI",
      stepsHeading: "Chuyển MIDI thành tệp âm thanh MP3 và WAV trong 3 bước",
      steps: [
        {
          title: "Chọn tệp .mid của bạn",
          desc: "Kéo thả tệp MIDI chuẩn bất kỳ. Không phải chờ hàng đợi máy chủ hay giới hạn trả phí.",
        },
        {
          title: "Tổng hợp tiếng piano cục bộ & mã hóa MP3",
          desc: "Bộ tổng hợp tích hợp kết xuất toàn bộ nốt nhạc và tự động tạo cả MP3 (128 kbps) lẫn WAV không nén.",
        },
        {
          title: "Nghe thử và tải xuống trong một cú nhấp",
          desc: "Kiểm tra âm thanh ngay trên trang và tải tệp .mp3 hoặc .wav về máy.",
        },
      ],
      table: {
        kicker: "02 / ĐỊNH DẠNG ĐẦU RA",
        heading: "MIDI sang MP3 hay MIDI sang WAV — nên chọn định dạng nào?",
        columns: ["Định dạng", "Dung lượng ước tính", "Nên dùng khi nào"],
        rows: [
          ["MIDI (.mid)", "~1–50 KB", "Chỉnh sửa trong DAW, tập đàn trên Synthesia, xuất bản nhạc MuseScore"],
          ["MP3 (128 kbps)", "~1 MB / phút", "Gửi qua Zalo, Messenger, email, nghe trên điện thoại"],
          ["WAV (PCM 16-bit)", "~5 MB / phút", "Chèn chất lượng gốc vào phần mềm dựng video hoặc mix nhạc"],
        ],
      },
      faqs: [
        {
          question: "Tại sao tệp MP3 chuyển đổi lại có tiếng piano?",
          lead: "Chúng tôi dùng bộ tổng hợp piano gọn nhẹ để chuyển đổi trong vài giây mà không cần tải thư viện âm thanh hàng trăm MB.",
          body: "Nếu muốn tiếng dàn nhạc hay guitar, hãy mở tệp .mid trong DAW và chọn nhạc cụ ảo bạn thích.",
        },
        {
          question: "Tôi có thể gắn tên bài hát, ca sĩ và ảnh bìa cho tệp MP3 mới tạo không?",
          lead: "Có, hãy mở tệp MP3 đó trong Trình chỉnh sửa thẻ MP3 của chúng tôi để cập nhật mà không giảm chất lượng âm thanh.",
          body: "Công cụ này cũng miễn phí và chạy cục bộ trên trình duyệt.",
        },
        {
          question: "Tệp MIDI của tôi có được tải lên máy chủ không?",
          lead: "Không, cả quá trình tổng hợp và mã hóa LAME MP3 đều chạy 100% trên trình duyệt.",
          body: "Bản sáng tác của bạn được bảo mật hoàn toàn.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "Chuyển MIDI sang bản nhạc miễn phí trực tuyến — khuông nhạc PDF, SVG & MusicXML",
      metaDescription:
        "Xem tệp MIDI (.mid) dưới dạng bản nhạc piano tương tác (khóa Sol & khóa Fa) miễn phí trên trình duyệt. Con trỏ chạy trực tiếp, hiện tên nốt, in PDF, SVG & MusicXML.",
      h1: "Công cụ chuyển MIDI sang bản nhạc miễn phí",
      subtitle:
        "Hiển thị tệp .mid thành bản nhạc piano tương tác với con trỏ chạy trực tiếp, nhãn tên nốt, phát chậm, dịch tông, in PDF sạch, tải SVG và MusicXML.",
      stepsKicker: "01 / CÁCH TẠO BẢN NHẠC",
      stepsHeading: "Biến tệp MIDI thành bản nhạc tương tác & PDF trong 3 bước",
      steps: [
        {
          title: "Mở tệp .mid hoặc .midi của bạn",
          desc: "Nốt nhạc tự động tách tại Đô trung tâm (C4) cho tay phải (khóa Sol) và tay trái (khóa Fa).",
        },
        {
          title: "Tùy chỉnh khuông nhạc, bật tên nốt và nghe theo con trỏ",
          desc: "Bật nhãn C D E hoặc Do Re Mi, chọn xem 2 tay hay 1 tay, giảm tốc 0,5× và theo dõi nốt sáng lên trực tiếp.",
        },
        {
          title: "In PDF sạch hoặc tải xuống MusicXML / SVG",
          desc: "Đổi tiêu đề bản nhạc rồi in/lưu trang PDF sạch, tải hình vector .svg hoặc .musicxml cho MuseScore.",
        },
      ],
      table: {
        kicker: "02 / TÙY CHỌN XUẤT BẢN NHẠC",
        heading: "In PDF, ảnh vector SVG và MusicXML khác nhau thế nào?",
        columns: ["Định dạng xuất", "Có sửa tiếp được không?", "Phù hợp nhất với"],
        rows: [
          ["In / Lưu PDF", "Bố cục giấy sạch sẵn sàng in", "Người học piano, giáo viên và đọc bản nhạc trên máy tính bảng/giấy"],
          ["MusicXML (.musicxml)", "Chỉnh sửa 100% (nốt, ngón tay, lời hát)", "Người dùng MuseScore, Sibelius, Finale và Dorico"],
          ["Ảnh vector SVG (.svg)", "Sắc nét ở mọi kích thước phóng to", "Chèn đoạn khuông nhạc vào giáo án hoặc bài thuyết trình"],
        ],
      },
      faqs: [
        {
          question: "Những phần mềm nào mở được tệp MusicXML xuất ra?",
          lead: "Hầu hết các phần mềm ký âm chuyên nghiệp hiện nay.",
          body: "Bạn có thể mở và chỉnh sửa trực tiếp trên MuseScore (miễn phí), Dorico, Sibelius, Finale và Guitar Pro.",
        },
        {
          question: "Có thể chuyển bài hát MP3 thành bản nhạc khuông đôi không?",
          lead: "Có, chỉ với 2 bước miễn phí: trước hết chuyển MP3 sang MIDI tại trang chủ, sau đó mở tệp .mid đó tại đây.",
          body: "Cả hai bước đều chạy cục bộ trên trình duyệt mà không cần đăng ký.",
        },
        {
          question: "Có thể hiện tên nốt (Do, Re, Mi) cho người mới học không?",
          lead: "Có, trên thanh công cụ phía trên hãy chuyển mục \"Tên nốt\" sang \"C D E\" hoặc \"Do Re\".",
          body: "Tên nốt sẽ hiển thị cạnh từng nốt nhạc và được giữ nguyên khi in ra PDF.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Chuyển MP3 sang bản nhạc miễn phí online — PDF, MusicXML & MIDI",
      metaDescription:
        "Chuyển MP3, WAV, M4A hoặc thu âm micro trực tiếp thành bản nhạc piano tương tác ngay trên trình duyệt. 100% miễn phí, không cần tài khoản, in PDF, MusicXML & MIDI.",
      h1: "Công cụ chuyển MP3 sang bản nhạc miễn phí online",
      subtitle:
        "Ký âm trực tiếp MP3, WAV hoặc giai điệu thu từ micro thành bản nhạc piano hai tay tương tác, có con trỏ chạy trực tiếp, tên nốt, in PDF sạch, MusicXML, SVG và .mid.",
      stepsKicker: "01 / Từ âm thanh sang bản nhạc",
      stepsHeading: "Chuyển MP3 thành bản nhạc in PDF trong 3 bước",
      steps: [
        {
          title: "Mở MP3 / WAV hoặc thu âm micro",
          desc: "Tải tệp âm thanh cục bộ hoặc ngân nga giai điệu, sau đó cắt đoạn 15–120 giây rõ nhất.",
        },
        {
          title: "Chọn độ chi tiết và khuôn nhạc",
          desc: "Chọn Sạch, Cân bằng hoặc Chi tiết cùng Piano (khóa Sol & Fa), chỉ khóa Sol hoặc chỉ khóa Fa.",
        },
        {
          title: "Nghe theo con trỏ và xuất PDF / MusicXML / MIDI",
          desc: "Bật tên nốt Do Re hoặc C D E rồi in PDF sạch hoặc tải .musicxml, .svg, .mid chỉ với một cú nhấp.",
        },
      ],
      table: {
        kicker: "02 / Thiết lập khuyên dùng",
        heading: "Cấu hình tối ưu theo từng nguồn âm thanh khi chuyển MP3 sang bản nhạc",
        columns: ["Nguồn âm thanh", "Cấu hình khuyên dùng", "Lý do hiệu quả nhất"],
        rows: [
          ["Piano độc tấu / keyboard", "Cân bằng + Hai tay (Sol & Fa)", "Tự động tách tay phải và tay trái tại nốt Đô giữa (C4)"],
          ["Giọng hát, sáo, violin", "Sạch + Chỉ khóa Sol", "Lọc nhiễu trầm để ra dòng giai điệu rõ ràng"],
          ["Bass / cello / tay trái", "Sạch + Chỉ khóa Fa", "Tập trung dải trầm, hạn chế dòng kẻ phụ rối mắt"],
          ["Bài hát đầy đủ nhiều nhạc cụ", "Cắt 15–60 giây điệp khúc + chế độ Sạch", "Tránh đoạn trống dày hoặc dùng stem piano/vocal giúp bản nhạc sạch hơn nhiều"],
        ],
      },
      faqs: [
        {
          question: "Có thể chuyển MP3 sang bản nhạc piano PDF miễn phí không cần đăng ký không?",
          lead: "Có — 100% miễn phí, không cần tài khoản và không khóa xuất sau 15 giây xem thử.",
          body: "AI cục bộ trên trình duyệt xuất đầy đủ PDF sạch, MusicXML, SVG và .mid ngay lập tức.",
        },
        {
          question: "Vì sao nên cắt đoạn 15–120 giây trước khi chuyển sang bản nhạc?",
          lead: "Đoạn ngắn xử lý nhanh hơn và tạo ra bản nhạc gọn, dễ đọc hơn hẳn.",
          body: "Bỏ qua phần intro trống dày giúp giảm đáng kể các nốt nhiễu.",
        },
        {
          question: "Người mới học có thể hiện tên nốt (Do Re Mi) lên bản nhạc không?",
          lead: "Có, chọn \"Do Re\" hoặc \"C D E\" tại mục \"Tên nốt\" trên thanh công cụ phía trên bản nhạc.",
          body: "Tên nốt hiển thị ngay cạnh từng nốt nhạc và giữ nguyên khi in/lưu PDF.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Chuyển Piano sang MIDI miễn phí online — 2 Track tách tay cho Synthesia",
      metaDescription:
        "Chuyển bản thu piano độc tấu (MP3, WAV, M4A hoặc micro) thành MIDI 2 track tách tay phải/tay trái cho Synthesia và DAW. 100% miễn phí, cục bộ trên trình duyệt.",
      h1: "Công cụ chuyển Piano sang MIDI miễn phí online",
      subtitle:
        "Ký âm bản thu piano thành MIDI 2 track (tay phải & tay trái) chuẩn cho Synthesia — kèm Piano Roll 2 màu, chỉnh điểm tách G3/C4/E4 trực tiếp và nghe riêng từng tay.",
      stepsKicker: "01 / Ký âm piano 2 track",
      stepsHeading: "Chuyển âm thanh piano sang MIDI 2 track trong 3 bước",
      steps: [
        {
          title: "Mở bản thu piano hoặc thu trực tiếp qua micro",
          desc: "Tải tệp MP3, WAV hoặc M4A piano độc tấu và cắt đúng đoạn nhạc cần chuyển.",
        },
        {
          title: "Chỉnh điểm tách tay và nghe riêng từng tay",
          desc: "Tay phải (cam) và tay trái (xanh dương): đổi G3, C4 hoặc E4 tức thì và tập chậm 0.5×–1×.",
        },
        {
          title: "Tải .mid 2 track cho Synthesia hoặc DAW",
          desc: "Xuất tệp .mid 2 track chuẩn sẵn sàng phân màu tự động trong Synthesia, MuseScore, FL Studio hoặc Logic Pro.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 Track vs 1 Track",
        heading: "Vì sao bản nhạc piano nên dùng MIDI 2 track (tách tay phải/trái)?",
        columns: ["Tính năng", "MIDI Piano 2 Track (trang này)", "MIDI 1 Track thông thường"],
        rows: [
          ["Synthesia (nốt rơi)", "Tự động tô 2 màu riêng cho Tay phải (Track 1) và Tay trái (Track 2)", "Tất cả nốt chung một màu"],
          ["Điểm tách hai tay", "Đổi G3, C4 hoặc E4 ngay lập tức không cần chạy lại AI", "Không tách tay"],
          ["Nghe tập từng tay", "Bật riêng tay phải hoặc tay trái ở tốc độ 0.5×–1×", "Chỉ phát gộp cả bài"],
          ["Quãng 88 phím & lực phím", "Lọc đúng quãng A0–C8 và giữ nguyên lực nhấn (velocity)", "Quãng nhạc cụ chung"],
        ],
      },
      faqs: [
        {
          question: "Tệp .mid 2 track có tự động tách màu tay phải và tay trái trong Synthesia không?",
          lead: "Có — tệp gồm 2 track độc lập là Piano Right Hand và Piano Left Hand.",
          body: "Khi mở trong Synthesia, Flowkey hoặc MuseScore, hai tay sẽ tự phân màu để bạn tập riêng từng tay.",
        },
        {
          question: "Nên chọn điểm tách tay G3, C4 hay E4?",
          lead: "Hãy bắt đầu từ Đô giữa (C4), sau đó điều chỉnh theo màu sắc trên Piano Roll.",
          body: "Mọi thay đổi cập nhật màu và tệp xuất ngay lập tức mà không cần phân tích lại.",
        },
        {
          question: "Lực nhấn phím đàn (velocity) có được giữ nguyên không?",
          lead: "Có, từng nốt nhạc đều lưu đầy đủ lực nhấn mạnh nhẹ và trường độ.",
          body: "Sắc thái to nhỏ của bản piano vẫn tự nhiên khi mở trong Synthesia hoặc DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Chuyển giọng hát & ngân nga sang MIDI miễn phí — Khóa đơn âm",
      metaDescription:
        "Chuyển giọng hát, ngân nga, acapella hoặc ghi âm M4A thành giai điệu MIDI đơn âm sạch trên trình duyệt. Khóa đơn âm, lọc hơi thở, quãng giọng & dịch tông ±12.",
      h1: "Chuyển giọng hát sang MIDI miễn phí online",
      subtitle:
        "Hát hoặc ngân nga qua micro — hay thả ghi âm M4A — để trích xuất giai điệu .mid đơn âm sạch với khóa đơn âm, lọc hơi thở và dịch tông ±12 nửa cung.",
      stepsKicker: "01 / Giọng hát sang MIDI",
      stepsHeading: "Chuyển giọng hát hoặc ngân nga thành MIDI sạch trong 3 bước",
      steps: [
        {
          title: "Thu âm giọng hát hoặc mở tệp ghi âm M4A",
          desc: "Ngân nga trực tiếp qua micro hoặc tải MP3, WAV, M4A rồi cắt đúng câu hát cần chuyển.",
        },
        {
          title: "Bật khóa đơn âm, lọc hơi thở và dịch tông tức thì",
          desc: "Loại bỏ nốt nhiễu hơi thở (80/140ms) và dịch tông ±12 nửa cung ngay lập tức không cần chạy lại.",
        },
        {
          title: "Nghe thử và tải .mid đưa vào DAW",
          desc: "Kéo tệp .mid vào FL Studio, Ableton Live, Logic Pro hoặc GarageBand để gán bất kỳ tiếng đàn nào.",
        },
      ],
      table: {
        kicker: "02 / MIDI đơn âm giọng hát vs chuyển đổi thường",
        heading: "Vì sao chế độ đơn âm cho giai điệu giọng hát sạch hơn nhiều?",
        columns: ["Tính năng", "Giọng hát sang MIDI (trang này)", "Bộ chuyển đa âm thông thường"],
        rows: [
          ["Khóa đơn âm (Monophonic)", "Chỉ giữ nốt giai điệu chính mạnh nhất tại mỗi thời điểm", "Dễ tạo hợp âm nhiễu do họa âm giọng"],
          ["Lọc hơi thở (80/140ms)", "Xóa các chấm nốt cực ngắn từ tiếng thở và phụ âm", "Để lại nhiều nốt rác vụn"],
          ["Quãng giọng Nam / Nữ", "Lọc theo E2–G4, F3–C6 hoặc E2–C6", "Bắt cả tiếng ù trầm của phòng"],
          ["Dịch tông tức thì (±12)", "Nâng/hạ nửa cung hoặc quãng tám trước khi tải .mid", "Phải chỉnh tay trong DAW"],
        ],
      },
      faqs: [
        {
          question: "Không biết chơi đàn, chỉ ngân nga vào micro có tạo được MIDI không?",
          lead: "Có — nhấn Bắt đầu thu, ngân nga giai điệu và nhận tệp .mid chuẩn chỉ sau vài giây.",
          body: "Rất tiện cho người viết nhạc không có đàn MIDI.",
        },
        {
          question: "Khóa đơn âm và lọc hơi thở có tác dụng gì?",
          lead: "Giúp loại bỏ tức thì nốt nhiễu do tiếng thở và họa âm giọng mà không cần phân tích lại.",
          body: "Kết quả cập nhật ngay trên Piano Roll.",
        },
        {
          question: "Có dùng được tệp ghi âm giọng nói trên iPhone (.m4a) không?",
          lead: "Có — .m4a, .mp3 và .wav đều xử lý 100% cục bộ ngay trên trình duyệt.",
          body: "Bản demo giọng hát của bạn không bao giờ bị tải lên máy chủ.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Chuyển M4A sang MIDI miễn phí online — Ghi âm iPhone sang .mid",
      metaDescription:
        "Chuyển trực tiếp tệp M4A (AAC) và bản ghi âm iPhone sang nốt MIDI (.mid) ngay trên trình duyệt. 100% miễn phí, không cần chuyển qua MP3 trước.",
      h1: "Chuyển M4A sang MIDI miễn phí online",
      subtitle:
        "Chuyển trực tiếp bản ghi âm iPhone và tệp M4A (AAC) thành nốt .mid chỉnh sửa được ngay trên trình duyệt, kèm cắt đoạn và Piano Roll.",
      ctaLabel: "Chọn M4A / Bản ghi âm",
      stepsKicker: "01 / Ghi âm sang MIDI",
      stepsHeading: "Chuyển M4A & ghi âm iPhone sang MIDI trong 3 bước",
      steps: [
        {
          title: "Mở tệp M4A hoặc bản ghi âm iPhone",
          desc: "Trong Ghi âm iPhone chọn Chia sẻ → Lưu vào Tệp (hoặc AirDrop) rồi thả thẳng tệp .m4a vào đây.",
        },
        {
          title: "Cắt tiếng ồn đầu/cuối và chọn độ chi tiết",
          desc: "Dùng thanh cắt sóng loại bỏ tiếng chạm điện thoại, sau đó chọn Sạch, Cân bằng hoặc Chi tiết.",
        },
        {
          title: "Xem trước Piano Roll và tải .mid",
          desc: "Nhập tệp .mid chuẩn trực tiếp vào GarageBand, Logic Pro, Ableton Live hoặc FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Vì sao chuyển M4A trực tiếp sang MIDI tốt hơn đổi sang MP3 trước?",
        columns: ["Định dạng", "Nguồn phổ biến", "Ghi chú ký âm MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Ghi âm iPhone, Android, xuất âm thanh Apple", "Giải mã trực tiếp tại trình duyệt, tránh nén lại hai lần"],
          ["MP3 (.mp3)", "Bài hát, nhạc nền, bản demo", "Phổ biến rộng rãi, kém hiệu quả hơn AAC một chút ở cùng bitrate"],
          ["WAV (.wav)", "Stem phòng thu & PCM không nén", "Độ chính xác cao nhất với piano đa âm phức tạp"],
        ],
      },
      faqs: [
        {
          question: "Làm sao chuyển bản ghi âm iPhone (.m4a) thành tệp MIDI?",
          lead: "Mở Ghi âm trên iPhone → Chia sẻ → Lưu vào Tệp (hoặc AirDrop) rồi thả tệp .m4a vào trang này.",
          body: "Cắt đoạn nhạc sạch và tải tệp .mid chuẩn chỉ trong vài giây.",
        },
        {
          question: "Có cần chuyển M4A sang MP3 hoặc WAV trước không?",
          lead: "Không cần — trình duyệt giải mã trực tiếp M4A (AAC) cục bộ trên máy bạn.",
          body: "Tránh bước chuyển trung gian giúp giữ âm thanh sạch và ra nốt chính xác hơn.",
        },
        {
          question: "Tệp .mid xuất ra có mở được trên GarageBand và Logic Pro không?",
          lead: "Có, đây là định dạng SMF (.mid) chuẩn tương thích mọi DAW trên Mac, iPad và Windows.",
          body: "Chỉ cần kéo vào track nhạc cụ ảo để đổi tiếng tùy ý.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Chỉnh sửa thẻ MP3 miễn phí trực tuyến — sửa ID3v2 & ảnh bìa không giảm chất lượng",
      metaDescription:
        "Sửa tên bài hát, ca sĩ, album, năm, thể loại, ghi chú và ảnh bìa MP3 miễn phí trên trình duyệt. Lưu chuẩn ID3v2.3 không nén lại âm thanh.",
      h1: "Trình chỉnh sửa thẻ MP3 miễn phí trực tuyến",
      subtitle:
        "Chỉnh sửa tên bài hát, ca sĩ, album, thể loại và ảnh bìa cho tệp MP3 trực tiếp trên trình duyệt — 100% không giảm chất lượng âm thanh, không tải lên máy chủ.",
      stepsKicker: "01 / CÁCH CHỈNH SỬA",
      stepsHeading: "Sửa siêu dữ liệu và ảnh bìa MP3 không nén lại trong 3 bước",
      steps: [
        {
          title: "Kéo thả tệp MP3 của bạn",
          desc: "Thẻ ID3v2.3 / ID3v2.4 / ID3v1 và ảnh bìa sẵn có được đọc ngay lập tức tại trình duyệt.",
        },
        {
          title: "Chỉnh sửa thông tin và chọn ảnh bìa",
          desc: "Cập nhật tên bài, nghệ sĩ, album, năm, số thứ tự, thể loại, ghi chú và chọn ảnh bìa JPG, PNG hoặc WebP.",
        },
        {
          title: "Lưu và tải tệp .mp3 giữ nguyên chất lượng",
          desc: "Chỉ phần đầu ID3v2.3 được ghi lại; dữ liệu âm thanh MP3 gốc được sao chép nguyên vẹn từng bit.",
        },
      ],
      table: {
        kicker: "02 / CÁC TRƯỜNG ID3v2.3 HỖ TRỢ",
        heading: "Siêu dữ liệu MP3 và khung ID3v2 có thể chỉnh sửa",
        columns: ["Trường thông tin", "Khung ID3v2", "Hiển thị trên trình phát nhạc"],
        rows: [
          ["Tên bài hát", "TIT2", "Apple Music, Windows, Android, iOS và đầu phát ô tô"],
          ["Ca sĩ / Nghệ sĩ album", "TPE1 / TPE2", "Hiển thị tên ca sĩ và gom nhóm album tuyển tập"],
          ["Album / Năm / Số thứ tự", "TALB / TYER / TRCK", "Sắp xếp danh sách đĩa đúng thứ tự (VD: 1/12)"],
          ["Thể loại / Ghi chú", "TCON / COMM", "Phân loại dòng nhạc hoặc ghi chú BPM, tông nhạc"],
          ["Ảnh bìa album", "APIC", "Ảnh vuông JPG/PNG gắn trực tiếp vào phần đầu tệp MP3"],
        ],
      },
      faqs: [
        {
          question: "Chỉnh sửa thẻ MP3 có làm giảm chất lượng âm thanh không?",
          lead: "Không, việc sửa thẻ ID3v2 hoàn toàn không nén lại âm thanh (lossless).",
          body: "Chúng tôi chỉ thay phần đầu siêu dữ liệu và giữ nguyên 100% khung âm thanh MP3 ban đầu.",
        },
        {
          question: "Tiếng Việt có dấu có hiển thị đúng trên Windows và đầu phát ô tô không?",
          lead: "Có, thẻ được lưu theo chuẩn tương thích cao nhất ID3v2.3 kèm mã hóa Unicode UTF-16.",
          body: "Tên bài hát và ca sĩ tiếng Việt hiển thị rõ ràng, không lỗi phông trên Windows, macOS, iOS, Android, VLC và màn hình ô tô.",
        },
        {
          question: "Kích thước ảnh bìa album nên chọn bao nhiêu?",
          lead: "Nên dùng ảnh vuông JPG hoặc PNG từ 500×500 đến 1000×1000 pixel.",
          body: "Nếu bạn chọn ảnh WebP, trình duyệt sẽ tự động chuyển sang JPEG tương thích rộng rãi.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Giới thiệu MP3toMIDI.cc — Bộ công cụ âm thanh & MIDI miễn phí trên trình duyệt",
      metaDescription:
        "Tìm hiểu cách MP3toMIDI.cc cung cấp 10 công cụ âm thanh và MIDI miễn phí 100% cục bộ trên trình duyệt cùng ghi nhận mã nguồn mở.",
      kicker: "GIỚI THIỆU",
      h1: "Giới thiệu MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc là bộ công cụ âm thanh và MIDI chạy trực tiếp trên trình duyệt, miễn phí 100% và tôn trọng quyền riêng tư, dành cho nhạc sĩ, nhà sản xuất độc lập, giáo viên và người học nhạc.",
      sections: [
        {
          heading: "Vì sao xử lý 100% cục bộ trên trình duyệt?",
          body: "Để loại bỏ hàng chờ, giới hạn trả phí ẩn và việc gửi tệp lên máy chủ bên thứ ba, toàn bộ 10 công cụ đều được xây dựng để chạy ngay trong trình duyệt của bạn.",
        },
        {
          heading: "Ghi nhận mã nguồn mở",
          body: "Chuyển âm thanh sang MIDI sử dụng @spotify/basic-pitch (Apache-2.0), đọc và tổng hợp MIDI sử dụng @tonejs/midi và Tone.js (MIT), mã hóa MP3 cục bộ sử dụng @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Góp ý, báo lỗi hoặc đề xuất hợp tác:",
    },
    privacy: {
      metaTitle: "Chính sách quyền riêng tư — MP3toMIDI.cc",
      metaDescription:
        "Chính sách quyền riêng tư của MP3toMIDI.cc: mọi tệp âm thanh, MIDI và hình ảnh đều xử lý cục bộ trên trình duyệt, không tải lên máy chủ.",
      kicker: "QUYỀN RIÊNG TƯ",
      h1: "Chính sách quyền riêng tư",
      updatedLabel: "Cập nhật lần cuối: 2026",
      sections: [
        {
          heading: "1. Không tải tệp âm thanh hay dữ liệu lên máy chủ",
          body: "Tất cả công cụ chuyển đổi và phân tích chỉ hoạt động trong bộ nhớ cục bộ trình duyệt của bạn. Không có tệp MP3, WAV, MIDI, bản thu micro hay ảnh bìa nào được gửi hoặc lưu trên máy chủ của chúng tôi.",
        },
        {
          heading: "2. Cookie phân tích tùy chọn",
          body: "Google Analytics 4, Microsoft Clarity và Ahrefs Analytics chỉ được nạp khi bạn nhấn \"Chấp nhận\" trên biểu ngữ cookie. Khi chọn \"Chỉ thiết yếu\", không có mã phân tích nào được chạy.",
        },
      ],
      contactPrompt: "Câu hỏi về quyền riêng tư:",
    },
    "cookie-policy": {
      metaTitle: "Chính sách Cookie — MP3toMIDI.cc",
      metaDescription:
        "Cách MP3toMIDI.cc sử dụng bộ nhớ cục bộ thiết yếu và cookie phân tích tùy chọn.",
      kicker: "COOKIE",
      h1: "Chính sách Cookie",
      sections: [
        {
          heading: "1. Lưu trữ cục bộ thiết yếu",
          body: "Chúng tôi lưu lựa chọn biểu ngữ cookie vào localStorage của trình duyệt để không hiển thị lặp lại. Vì trang không có tài khoản người dùng nên không sử dụng cookie phiên đăng nhập.",
        },
        {
          heading: "2. Cookie thống kê tùy chọn",
          body: "Chỉ kích hoạt khi bạn nhấn \"Chấp nhận\" nhằm giúp chúng tôi cải thiện độ ổn định và tốc độ công cụ.",
        },
      ],
      contactPrompt: "Câu hỏi về cookie:",
    },
    terms: {
      metaTitle: "Điều khoản sử dụng — MP3toMIDI.cc",
      metaDescription:
        "Điều khoản sử dụng MP3toMIDI.cc: xử lý cục bộ, trách nhiệm bản quyền và miễn trừ độ chính xác.",
      kicker: "ĐIỀU KHOẢN",
      h1: "Điều khoản sử dụng",
      sections: [
        {
          heading: "1. Bản quyền và sử dụng hợp pháp",
          body: "Bạn xác nhận mình có quyền sở hữu hoặc được phép sử dụng hợp pháp các tệp âm thanh, MIDI hoặc hình ảnh xử lý trên MP3toMIDI.cc. Việc chuyển một bản nhạc thương mại sang MIDI không chuyển giao bản quyền của tác phẩm gốc.",
        },
        {
          heading: "2. Cung cấp dịch vụ \"nguyên trạng\"",
          body: "Mọi công cụ được cung cấp miễn phí theo hiện trạng. Kết quả phân tích tự động (nốt nhạc, BPM, tông nhạc, hợp âm) có thể có sai số trên bản phối phức tạp và dùng để hỗ trợ sáng tác, luyện tập.",
        },
      ],
      contactPrompt: "Vấn đề pháp lý hoặc bản quyền:",
    },
    contact: {
      metaTitle: "Liên hệ & Bản quyền — MP3toMIDI.cc",
      metaDescription:
        "Liên hệ đội ngũ MP3toMIDI.cc để báo lỗi, góp ý tính năng hoặc gửi thông báo liên quan đến bản quyền.",
      kicker: "HỖ TRỢ",
      h1: "Liên hệ & Bản quyền",
      intro:
        "Nếu bạn gặp lỗi tương thích trình duyệt, muốn đề xuất tính năng mới hoặc gửi yêu cầu liên quan đến bản quyền, vui lòng liên hệ qua email bên dưới.",
      sections: [
        {
          heading: "Thông báo không lưu trữ tệp",
          body: "MP3toMIDI.cc chỉ cung cấp công cụ âm thanh và MIDI chạy cục bộ trên trình duyệt, không lưu trữ, sao lưu hay phân phối tệp của người dùng hoặc nội dung bản quyền từ các nền tảng phát nhạc trực tuyến.",
        },
      ],
      contactPrompt: "Email liên hệ chính thức:",
    },
  },
};
