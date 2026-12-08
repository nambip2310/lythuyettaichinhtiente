/**
 * DỮ LIỆU CHƯƠNG 2: HỆ THỐNG TÀI CHÍNH
 * Nguồn: TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 3–4),
 *        slide lttctt.pdf (Tr. 9 Slide 52; Tr. 11–12 phần giới thiệu trung gian tài chính),
 *        Chương 2_Hệ thống tài chính.pdf (28 câu hỏi Đúng/Sai & trắc nghiệm có giải chi tiết).
 * Lưu ý: Chương 2 có liên hệ chặt chẽ với Chương 6 (Thị trường tài chính).
 * Biến toàn cục: window.DATA_CH2
 */
window.DATA_CH2 = {
  id: 2,
  name: "Hệ thống tài chính",
  note: "Chương 2 có sự liên hệ chặt chẽ với Chương 6 (Thị trường tài chính). Lý thuyết được tổng hợp từ File Tóm tắt 2023 (Tr. 3–4), Slide Tr. 9 & 11–12 và chuẩn hóa theo bộ câu hỏi Chương 2.",
  keywords: [
    "Hệ thống tài chính",
    "Tài chính trực tiếp",
    "Tài chính gián tiếp",
    "Trung gian tài chính",
    "Chi phí giao dịch",
    "Thông tin bất đối xứng",
    "Lựa chọn đối nghịch",
    "Rủi ro đạo đức",
    "Chia sẻ rủi ro",
    "Đa dạng hóa",
    "Quản lý nhà nước",
    "Nghị định 53/HĐBT"
  ],
  theory: [
    {
      id: "c2-t01",
      title: "2.1. Khái niệm và Cấu trúc Hệ thống tài chính",
      source: "Tóm tắt 2023 (Tr. 3) · Slide Ch.1 (Tr. 9, Slide 52) · Đáp án Ch.2 (Câu 16, 22, 23)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Hệ thống tài chính",
          content: "Hệ thống tài chính là nơi diễn ra quá trình luân chuyển vốn giữa những người thừa vốn tới những người thiếu vốn thông qua việc mua bán các công cụ tài chính (chứng khoán, giấy tờ có giá) theo một cơ chế nhất định (trực tiếp hoặc gián tiếp). Hệ thống tài chính gồm thị trường tài chính, các chủ thể tài chính gắn kết cung – cầu vốn và cơ sở hạ tầng tài chính."
        },
        {
          type: "characteristics",
          label: "Hai nhóm chủ thể đối lập và hai bộ phận quan trọng nhất",
          items: [
            "Hai nhóm chủ thể đối lập: Cá nhân, hộ gia đình (có thặng dư thu nhập/tiết kiệm — người cho vay quan trọng nhất) và Chính phủ, doanh nghiệp (có nhu cầu vốn/thâm hụt ngân sách).",
            "Hai bộ phận quan trọng nhất của hệ thống tài chính: Thị trường tài chính (kênh tài chính trực tiếp) và Hệ thống Ngân hàng thương mại / các trung gian tài chính (kênh tài chính gián tiếp)."
          ]
        }
      ]
    },
    {
      id: "c2-t02",
      title: "2.2. Kênh tài chính trực tiếp và Kênh tài chính gián tiếp",
      source: "Tóm tắt 2023 (Tr. 3) · Đáp án Ch.2 (Câu 1, 2, 9, 10, 12, 13, 17, 20)",
      blocks: [
        {
          type: "table",
          label: "So sánh Tài chính trực tiếp và Tài chính gián tiếp",
          headers: ["Tiêu chí", "Tài chính trực tiếp", "Tài chính gián tiếp"],
          rows: [
            ["Cơ chế dẫn vốn", "Người cần vốn huy động vốn trực tiếp từ người có vốn (người tiết kiệm) thông qua thị trường tài chính bằng cách bán chứng khoán.", "Vốn luân chuyển qua các tổ chức trung gian tài chính (ngân hàng, quỹ đầu tư, bảo hiểm...)."],
            ["Ví dụ điển hình", "Doanh nghiệp phát hành cổ phiếu/trái phiếu mới (sơ cấp); mua cổ phiếu trên thị trường thứ cấp; mua tín phiếu Kho bạc từ Kho bạc.", "Gửi tiền tại ngân hàng; vay thế chấp từ ngân hàng; mua chứng chỉ quỹ tương hỗ."],
            ["Chi phí giao dịch & Rủi ro", "Người tham gia tự gánh chi phí tìm kiếm, giao dịch và rủi ro thông tin bất đối xứng.", "Trung gian tài chính giúp giảm chi phí giao dịch (lợi thế quy mô, chuyên môn hóa) và giảm rủi ro."]
          ]
        }
      ]
    },
    {
      id: "c2-t03",
      title: "2.3. Các tổ chức trung gian tài chính và Vai trò khắc phục khiếm khuyết thị trường",
      source: "Slide Ch.6 (Tr. 12) · Tóm tắt 2023 (Tr. 3) · Đáp án Ch.2 (Câu 4, 11, 19, 21, 24, 27)",
      blocks: [
        {
          type: "classification",
          label: "Phân loại các tổ chức trung gian tài chính",
          items: [
            "Tổ chức nhận tiền gửi: Ngân hàng thương mại (NHTM), Quỹ tín dụng, Hiệp hội tiết kiệm và cho vay. (Cung cấp phương tiện thanh toán rõ nhất qua dịch vụ thanh toán séc và chuyển tiền qua tài khoản).",
            "Các tổ chức tiết kiệm theo hợp đồng: Công ty bảo hiểm, quỹ hưu trí.",
            "Các trung gian đầu tư: Ngân hàng đầu tư (IB), Quỹ đầu tư mạo hiểm (VC), Quỹ đầu tư tương hỗ (MF).",
            "Hệ thống TCTD Việt Nam gồm: Ngân hàng (NHTM Nhà nước, NHTM cổ phần, CN NH nước ngoài, NH liên doanh, NH 100% vốn nước ngoài) và TCTD phi ngân hàng (Công ty tài chính, Công ty cho thuê tài chính, Quỹ TD nhân dân, TCTD quy mô nhỏ)."
          ]
        },
        {
          type: "classification",
          label: "Hai vấn đề trung gian tài chính giúp khắc phục",
          items: [
            "Chi phí giao dịch: Giảm chi phí nhờ lợi thế về quy mô (chi phí bình quân giảm khi quy mô giao dịch tăng) và sự tinh thông về nghiệp vụ (chuyên môn hóa).",
            "Thông tin bất đối xứng (thông tin không cân xứng): Gồm Lựa chọn đối nghịch (xảy ra TRƯỚC giao dịch do thiếu thông tin) và Rủi ro đạo đức (Moral Hazard — xảy ra SAU giao dịch)."
          ]
        },
        {
          type: "characteristics",
          label: "Chia sẻ rủi ro và Đa dạng hóa",
          items: [
            "Chia sẻ rủi ro (chuyển đổi tài sản): Trung gian tài chính tạo ra và bán các tài sản có rủi ro thấp (tiền gửi...) và dùng tiền thu được mua các tài sản có rủi ro cao hơn.",
            "Đa dạng hóa: Giảm rủi ro thông qua việc mua những tài sản mà lợi nhuận của chúng không phải lúc nào cũng biến động cùng nhau."
          ]
        }
      ]
    },
    {
      id: "c2-t04",
      title: "2.4. Công cụ tài chính cơ bản (liên thông Chương 6)",
      source: "Tóm tắt 2023 (Tr. 3–4) · Đáp án Ch.2 (Câu 5, 7, 14, 15, 25)",
      blocks: [
        {
          type: "table",
          label: "Tóm tắt các công cụ tài chính trong Hệ thống tài chính",
          headers: ["Công cụ", "Đặc điểm chính"],
          rows: [
            ["Tín phiếu", "Kỳ hạn ngắn dưới 1 năm, do công ty hoặc Kho bạc Nhà nước phát hành."],
            ["Chứng chỉ tiền gửi (CDs)", "Kỳ hạn đa dạng, do Ngân hàng hoặc tổ chức tín dụng phát hành."],
            ["Thương phiếu", "Kỳ hạn ngắn do các công ty lớn phát hành, gồm Hối phiếu (người bán lập – mệnh lệnh đòi tiền) và Lệnh phiếu/Kỳ phiếu (người mua lập – cam kết trả nợ)."],
            ["Cổ phiếu", "Không kỳ hạn (vô thời hạn), do công ty/ngân hàng phát hành (cổ phiếu thường, cổ phiếu ưu đãi, cổ phiếu quỹ). Khi phá sản được thanh toán sau chủ nợ."],
            ["Trái phiếu", "Thường kỳ hạn dài (trên 1 năm), do công ty, ngân hàng hoặc Chính phủ phát hành. Công cụ nợ trung hạn có thời hạn từ 1 đến 10 năm."]
          ]
        }
      ]
    },
    {
      id: "c2-t05",
      title: "2.5. Quản lý của Nhà nước và Đổi mới Hệ thống ngân hàng Việt Nam",
      source: "Tóm tắt 2023 (Tr. 4) · Đáp án Ch.2 (Câu 6, 26, 28)",
      blocks: [
        {
          type: "characteristics",
          label: "Quản lý của Nhà nước đối với Hệ thống tài chính",
          items: [
            "Mục tiêu chính của Chính phủ: (1) Tăng cường cung cấp thông tin cho các nhà đầu tư (giảm thông tin bất cân xứng) và (2) Đảm bảo hoạt động lành mạnh, an toàn của các trung gian tài chính.",
            "Công cụ quản lý: Quy định về vốn, Thanh tra giám sát, Bảo hiểm tiền gửi."
          ]
        },
        {
          type: "concept",
          label: "Dấu mốc Nghị định 53/HĐBT (tháng 3/1988)",
          content: "Nghị định 53/HĐBT tháng 3/1988 đánh dấu bước đổi mới căn bản: chuyển hệ thống ngân hàng Việt Nam từ mô hình một cấp sang hai cấp, tách dần chức năng quản lý nhà nước của NHNN khỏi chức năng kinh doanh, chuyển hoạt động ngân hàng sang hạch toán kinh tế xã hội chủ nghĩa và thành lập 4 ngân hàng chuyên doanh (Ngân hàng Công thương, Ngân hàng Phát triển Nông nghiệp, Ngân hàng Ngoại thương, Ngân hàng Đầu tư và Xây dựng)."
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c2-fc001",
      chapter: 2,
      front: "Hệ thống tài chính là gì?",
      back: "Là nơi diễn ra quá trình luân chuyển vốn giữa những người thừa vốn tới những người thiếu vốn thông qua việc mua bán các công cụ tài chính theo cơ chế trực tiếp hoặc gián tiếp.",
      source: "Tóm tắt 2023 (Tr. 3)"
    },
    {
      id: "c2-fc002",
      chapter: 2,
      front: "Hai bộ phận quan trọng nhất của hệ thống tài chính là gì?",
      back: "Hệ thống Ngân hàng thương mại (kênh gián tiếp) và Thị trường tài chính (kênh trực tiếp).",
      source: "Đáp án Ch.2 (Câu 23)"
    },
    {
      id: "c2-fc003",
      chapter: 2,
      front: "Phân biệt Kênh tài chính trực tiếp và Kênh tài chính gián tiếp?",
      back: "Trực tiếp: người cần vốn bán chứng khoán trực tiếp cho người có vốn trên thị trường tài chính. Gián tiếp: vốn đi qua các trung gian tài chính (ngân hàng, quỹ đầu tư, bảo hiểm...).",
      source: "Tóm tắt 2023 (Tr. 3) · Đáp án Ch.2 (Câu 1, 12)"
    },
    {
      id: "c2-fc004",
      chapter: 2,
      front: "Chủ thể cho vay quan trọng nhất trong hệ thống tài chính là ai?",
      back: "Hộ gia đình (cá nhân) — chủ thể có thặng dư thu nhập (tiết kiệm) lớn nhất trong nền kinh tế.",
      source: "Đáp án Ch.2 (Câu 16, 22)"
    },
    {
      id: "c2-fc005",
      chapter: 2,
      front: "Phân biệt Lựa chọn đối nghịch và Rủi ro đạo đức (Moral Hazard)?",
      back: "Lựa chọn đối nghịch xảy ra TRƯỚC giao dịch (do thiếu thông tin về bên vay/tổ chức phát hành). Rủi ro đạo đức xảy ra SAU giao dịch (bên vay hành động gây bất lợi cho bên cho vay).",
      source: "Đáp án Ch.2 (Câu 4)"
    },
    {
      id: "c2-fc006",
      chapter: 2,
      front: "Các trung gian tài chính khắc phục 2 vấn đề chính nào của thị trường tài chính?",
      back: "1) Chi phí giao dịch (nhờ lợi thế quy mô và sự tinh thông nghiệp vụ); 2) Thông tin bất cân xứng (lựa chọn đối nghịch và rủi ro đạo đức).",
      source: "Đáp án Ch.2 (Câu 24, 27)"
    },
    {
      id: "c2-fc007",
      chapter: 2,
      front: "Chia sẻ rủi ro (chuyển đổi tài sản) của trung gian tài chính là gì?",
      back: "Quá trình trung gian tài chính tạo ra và bán các tài sản rủi ro thấp (tiền gửi...) rồi dùng tiền thu được mua các tài sản có rủi ro cao hơn.",
      source: "Đáp án Ch.2 (Câu 11)"
    },
    {
      id: "c2-fc008",
      chapter: 2,
      front: "Đa dạng hóa trong đầu tư tài chính là gì?",
      back: "Là việc giảm rủi ro thông qua mua những tài sản mà lợi nhuận của chúng không phải lúc nào cũng biến động cùng nhau.",
      source: "Đáp án Ch.2 (Câu 19)"
    },
    {
      id: "c2-fc009",
      chapter: 2,
      front: "3 nhóm tổ chức trung gian tài chính cơ bản gồm những gì?",
      back: "1) Tổ chức nhận tiền gửi (NHTM, Quỹ tín dụng...); 2) Tổ chức tiết kiệm theo hợp đồng (Bảo hiểm); 3) Trung gian đầu tư (IB, VC, Quỹ tương hỗ MF).",
      source: "Slide Ch.6 (Tr. 12)"
    },
    {
      id: "c2-fc010",
      chapter: 2,
      front: "Phân biệt Hối phiếu và Lệnh phiếu (Kỳ phiếu)?",
      back: "Hối phiếu: do người BÁN phát hành (Mệnh lệnh đòi tiền). Lệnh phiếu / Kỳ phiếu: do người MUA phát hành (Cam kết trả nợ).",
      source: "Tóm tắt 2023 (Tr. 3–4)"
    },
    {
      id: "c2-fc011",
      chapter: 2,
      front: "Hai mục tiêu chính của Chính phủ khi quản lý hệ thống tài chính?",
      back: "1) Tăng cường cung cấp thông tin cho nhà đầu tư (giảm thông tin bất cân xứng); 2) Đảm bảo hoạt động lành mạnh, an toàn của các trung gian tài chính (quy định vốn, thanh tra, bảo hiểm tiền gửi).",
      source: "Tóm tắt 2023 (Tr. 4) · Đáp án Ch.2 (Câu 26)"
    },
    {
      id: "c2-fc012",
      chapter: 2,
      front: "Nghị định 53/HĐBT (tháng 3/1988) có ý nghĩa gì đối với hệ thống ngân hàng Việt Nam?",
      back: "Chuyển hệ thống ngân hàng từ 1 cấp sang 2 cấp, tách chức năng quản lý nhà nước khỏi kinh doanh và thành lập 4 ngân hàng chuyên doanh (Công thương, Phát triển Nông nghiệp, Ngoại thương, Đầu tư & Xây dựng).",
      source: "Đáp án Ch.2 (Câu 6, 28)"
    }
  ],
  questions: [
    {
      id: "c2-q001",
      chapter: 2,
      type: "tf",
      question: "Thị trường tài chính thực hiện hoạt động tài chính gián tiếp trong nền kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 1 (Tr. 1)",
      explanation: {
        correctReason: "Thị trường tài chính thực hiện kênh tài chính trực tiếp: người cần vốn huy động trực tiếp từ người có vốn bằng cách phát hành chứng khoán. Tài chính gián tiếp được thực hiện qua các trung gian tài chính.",
        wrongReasons: {
          A: "Sai vì nhầm vai trò kênh trực tiếp của thị trường tài chính với kênh gián tiếp của các trung gian tài chính."
        },
        tip: "Thị trường tài chính = Trực tiếp; Trung gian tài chính (ngân hàng, quỹ...) = Gián tiếp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q002",
      chapter: 2,
      type: "tf",
      question: "Hoạt động tài chính trực tiếp giúp người tham gia hạn chế chi phí giao dịch và giảm thiểu rủi ro so với hoạt động tài chính gián tiếp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 2 (Tr. 1)",
      explanation: {
        correctReason: "Chính tài chính gián tiếp (qua trung gian tài chính) mới giúp giảm chi phí giao dịch (nhờ lợi thế quy mô, chuyên môn) và giảm rủi ro (đa dạng hóa, giảm thông tin bất cân xứng). Tài chính trực tiếp đòi hỏi người tham gia tự gánh các chi phí và rủi ro này.",
        wrongReasons: {
          A: "Sai vì đã đảo ngược ưu thế của kênh gián tiếp sang kênh trực tiếp."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q003",
      chapter: 2,
      type: "tf",
      question: "Về cơ bản, thị trường tài chính cho phép các cá nhân, hộ gia đình huy động vốn bằng cách phát hành cổ phiếu, trái phiếu trực tiếp tới các nhà đầu tư",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 3 (Tr. 1)",
      explanation: {
        correctReason: "Trên thị trường tài chính, chủ thể phát hành cổ phiếu là các công ty cổ phần, phát hành trái phiếu là doanh nghiệp và Chính phủ; cá nhân, hộ gia đình chủ yếu là người cung ứng vốn (nhà đầu tư) chứ không thể phát hành cổ phiếu, trái phiếu.",
        wrongReasons: {
          A: "Sai vì cá nhân, hộ gia đình không có tư cách phát hành cổ phiếu hay trái phiếu."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q004",
      chapter: 2,
      type: "tf",
      question: "Rủi ro đạo đức (Moral Hazard) trên thị trường tài chính xảy ra trước khi giao dịch chứng khoán được thực hiện, khi nhà đầu tư không có thông tin đầy đủ về công ty phát hành",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 4 (Tr. 1)",
      explanation: {
        correctReason: "Tình huống được mô tả (xảy ra trước giao dịch, do nhà đầu tư thiếu thông tin về tổ chức phát hành) là lựa chọn đối nghịch. Rủi ro đạo đức xảy ra SAU khi giao dịch đã thực hiện.",
        wrongReasons: {
          A: "Sai vì nhầm thời điểm: Trước giao dịch = Lựa chọn đối nghịch; Sau giao dịch = Rủi ro đạo đức."
        },
        tip: "Mẹo: Trước = Lựa chọn (đối nghịch); Sau = Đạo đức (rủi ro đạo đức)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q005",
      chapter: 2,
      type: "tf",
      question: "Các công cụ tài chính có kỳ hạn ban đầu dài hơn một năm, bao gồm cổ phiếu và trái phiếu do Chính phủ phát hành, được giao dịch chủ yếu trên Thị trường Tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 5 (Tr. 1)",
      explanation: {
        correctReason: "Các công cụ có kỳ hạn trên một năm (cổ phiếu, trái phiếu dài hạn) được giao dịch trên thị trường vốn; thị trường tiền tệ giao dịch các công cụ ngắn hạn dưới một năm.",
        wrongReasons: {
          A: "Sai vì đánh tráo giữa Thị trường Vốn (dài hạn > 1 năm) và Thị trường Tiền tệ (ngắn hạn < 1 năm)."
        },
        tip: "Ngắn hạn (<1 năm) = Thị trường tiền tệ; Trung – dài hạn (>1 năm) = Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q006",
      chapter: 2,
      type: "tf",
      question: "Theo Nghị định 53/HĐBT tháng 3/1988, đã có 5 ngân hàng chuyên doanh trực thuộc Ngân hàng Nhà nước được phép hoạt động theo chế độ hạch toán kinh tế và kinh doanh xã hội chủ nghĩa",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 6 (Tr. 1)",
      explanation: {
        correctReason: "Nghị định 53/HĐBT (3/1988) chuyển hệ thống ngân hàng sang mô hình hai cấp, thành lập 4 ngân hàng chuyên doanh: Ngân hàng Công thương, Ngân hàng Phát triển Nông nghiệp, Ngân hàng Ngoại thương và Ngân hàng Đầu tư và Xây dựng — không phải 5.",
        wrongReasons: {
          A: "Sai ở con số \"5 ngân hàng\" — thực tế chỉ có 4 ngân hàng chuyên doanh (Big 4 hiện nay)."
        },
        tip: "Nhớ \"Big 4\": VietinBank, Agribank, Vietcombank, BIDV → 4 ngân hàng, không phải 5."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q007",
      chapter: 2,
      type: "tf",
      question: "Trong trường hợp một công ty bị phá sản, giải thể, ngoài các chủ nợ ưu tiên là nhà nước và người lao động, các cổ đông nắm giữ cổ phiếu sẽ được thanh toán trước các chủ nợ nắm giữ trái phiếu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 7 (Tr. 1)",
      explanation: {
        correctReason: "Khi công ty phá sản, giải thể, sau các khoản ưu tiên (Nhà nước, người lao động), các chủ nợ trong đó có người nắm giữ trái phiếu được thanh toán trước; cổ đông là người nhận phần còn lại sau cùng.",
        wrongReasons: {
          A: "Sai vì cổ đông là chủ sở hữu nên luôn chịu rủi ro cuối cùng và chỉ được chia tài sản sau khi trả hết cho trái chủ (chủ nợ)."
        },
        tip: "Thứ tự thanh toán: Nhà nước & Người lao động → Chủ nợ (Trái phiếu) → Cổ đông ưu đãi → Cổ đông thường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q008",
      chapter: 2,
      type: "mcq",
      question: "Các thị trường cấu thành nên thị trường tài chính đều có đặc điểm nào dưới đây:",
      options: [
        { key: "A", text: "Cho phép quyết định mọi mức lãi suất" },
        { key: "B", text: "Cho phép cổ phiếu thường được giao dịch" },
        { key: "C", text: "Cho phép tạo các khoản vay" },
        { key: "D", text: "Chuyển giao vốn từ người thừa vốn sang người thiếu vốn" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.2 – Câu 8 (Tr. 1–2)",
      explanation: {
        correctReason: "Đặc điểm chung (chức năng cơ bản) của mọi bộ phận cấu thành thị trường tài chính là dẫn vốn từ người thừa vốn (tiết kiệm) sang người thiếu vốn (đầu tư, chi tiêu).",
        wrongReasons: {
          A: "Sai vì không phải mọi thị trường bộ phận đều quyết định mọi mức lãi suất.",
          B: "Sai vì thị trường tiền tệ hay thị trường nợ không giao dịch cổ phiếu thường.",
          C: "Sai vì thị trường vốn cổ phần là quan hệ đồng sở hữu, không tạo khoản vay."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q009",
      chapter: 2,
      type: "mcq",
      question: "Hoạt động nào dưới đây được xem là tài chính trực tiếp",
      options: [
        { key: "A", text: "Một doanh nghiệp phát hành cổ phiếu mới" },
        { key: "B", text: "Mọi người mua cổ phiếu của quỹ tương hỗ" },
        { key: "C", text: "Người quản lý của quỹ hưu trí mua chứng khoán ngắn hạn công ty ở trên thị trường thứ cấp" },
        { key: "D", text: "Một công ty bảo hiểm mua cổ phiếu thường trên thị trường OTC" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.2 – Câu 9 (Tr. 2)",
      explanation: {
        correctReason: "Doanh nghiệp phát hành cổ phiếu mới để huy động vốn trực tiếp từ nhà đầu tư là tài chính trực tiếp.",
        wrongReasons: {
          B: "Có sự tham gia của trung gian tài chính (quỹ tương hỗ).",
          C: "Có sự tham gia của trung gian tài chính (quỹ hưu trí) và giao dịch trên thị trường thứ cấp.",
          D: "Có sự tham gia của trung gian tài chính (công ty bảo hiểm) trên thị trường thứ cấp OTC."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q010",
      chapter: 2,
      type: "mcq",
      question: "Hoạt động nào dưới đây liên quan đến tài chính gián tiếp",
      options: [
        { key: "A", text: "Ông A cho hàng xóm vay" },
        { key: "B", text: "Doanh nghiệp mua cổ phiếu thường được phát hành bởi một công ty khác trên thị trường sơ cấp" },
        { key: "C", text: "Ông A mua tín phiếu kho bạc Mỹ từ kho bạc Mỹ" },
        { key: "D", text: "Ông A gửi tiền tại ngân hàng" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.2 – Câu 10 (Tr. 2)",
      explanation: {
        correctReason: "Gửi tiền tại ngân hàng (để ngân hàng dùng vốn đó cho vay) là kênh tài chính gián tiếp qua trung gian tài chính.",
        wrongReasons: {
          A: "Giao dịch trực tiếp giữa hai cá nhân, không qua trung gian tài chính.",
          B: "Giao dịch trực tiếp giữa người có vốn và doanh nghiệp phát hành trên thị trường sơ cấp.",
          C: "Giao dịch trực tiếp giữa cá nhân và Kho bạc Nhà nước."
        },
        tip: "Cứ có ngân hàng/quỹ/bảo hiểm đứng giữa nhận vốn rồi cho vay → Tài chính gián tiếp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q011",
      chapter: 2,
      type: "mcq",
      question: "Quá trình các trung gian tài chính tạo ra và bán các tài sản có rủi ro thấp và sử dụng số tiền thu được để mua các tài sản có rủi ro cao hơn được gọi là:",
      options: [
        { key: "A", text: "Chia sẻ rủi ro" },
        { key: "B", text: "E ngại rủi ro" },
        { key: "C", text: "Tìm kiếm rủi ro" },
        { key: "D", text: "Bán rủi ro" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.2 – Câu 11 (Tr. 2)",
      explanation: {
        correctReason: "Trung gian tài chính tạo ra và bán các tài sản rủi ro thấp (tiền gửi...) phù hợp với người ngại rủi ro, rồi dùng vốn đó mua các tài sản rủi ro cao hơn — quá trình này gọi là chia sẻ rủi ro (chuyển đổi tài sản).",
        wrongReasons: {
          B: "Là thái độ của nhà đầu tư đối với rủi ro, không phải tên quá trình chuyển đổi tài sản.",
          C: "Không phải thuật ngữ chuẩn cho nghiệp vụ này.",
          D: "Không phải thuật ngữ chuẩn theo giáo trình."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q012",
      chapter: 2,
      type: "mcq",
      question: "Với kênh tài chính……, người cần vốn có thể huy động vốn từ người có vốn bằng cách bán chứng khoán",
      options: [
        { key: "A", text: "Chủ động" },
        { key: "B", text: "Quyết định" },
        { key: "C", text: "Gián tiếp" },
        { key: "D", text: "Trực tiếp" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.2 – Câu 12 (Tr. 2)",
      explanation: {
        correctReason: "Trong kênh tài chính trực tiếp, người cần vốn huy động vốn trực tiếp từ người có vốn bằng cách bán chứng khoán trên thị trường tài chính.",
        wrongReasons: {
          A: "Không phải tên kênh dẫn vốn trong hệ thống tài chính.",
          B: "Không phải tên kênh dẫn vốn trong hệ thống tài chính.",
          C: "Kênh gián tiếp đi qua trung gian tài chính (ngân hàng, quỹ đầu tư...)."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q013",
      chapter: 2,
      type: "mcq",
      question: "Với kênh tài chính trực tiếp, vốn được chuyển thông qua thị trường tài chính từ …… trực tiếp sang……",
      options: [
        { key: "A", text: "Người tiết kiệm, người tiêu dùng" },
        { key: "B", text: "Người tiêu dùng, người đầu tư" },
        { key: "C", text: "Người đi vay, người tiết kiệm" },
        { key: "D", text: "Người đầu tư, người tiết kiệm" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.2 – Câu 13 (Tr. 2)",
      explanation: {
        correctReason: "Trong kênh tài chính trực tiếp, vốn chuyển từ người tiết kiệm (người cho vay – thừa vốn) sang người chi tiêu/tiêu dùng (người đi vay – thiếu vốn) thông qua thị trường tài chính.",
        wrongReasons: {
          B: "Sai chiều luân chuyển vốn.",
          C: "Ngược chiều: vốn phải đi từ người tiết kiệm sang người đi vay.",
          D: "Ngược chiều luân chuyển vốn."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q014",
      chapter: 2,
      type: "mcq",
      question: "Câu nào dưới đây là sai khi nói về đặc điểm của công cụ nợ và vốn cổ phần?",
      options: [
        { key: "A", text: "Chúng có thể là những công cụ tài chính dài hạn" },
        { key: "B", text: "Chúng có thể là những công cụ tài chính ngắn hạn" },
        { key: "C", text: "Chúng có thể đều được hưởng một phần thu nhập của nhà phát hành" },
        { key: "D", text: "Chúng đều là công cụ để doanh nghiệp huy động vốn" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 14 (Tr. 2)",
      explanation: {
        correctReason: "Mệnh đề B sai: công cụ vốn cổ phần (cổ phiếu) không có thời hạn (vô thời hạn), nên không thể nói cả hai đều có thể là công cụ ngắn hạn.",
        wrongReasons: {
          A: "Đúng — trái phiếu dài hạn và cổ phiếu đều là công cụ dài hạn.",
          C: "Đúng — trái chủ nhận lãi, cổ đông nhận cổ tức từ thu nhập của doanh nghiệp.",
          D: "Đúng — doanh nghiệp phát hành cả trái phiếu lẫn cổ phiếu để huy động vốn."
        },
        tip: "Cổ phiếu là vô thời hạn → KHÔNG BAO GIỜ là công cụ ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q015",
      chapter: 2,
      type: "mcq",
      question: "Công cụ nợ nào dưới đây là nợ trung hạn?",
      options: [
        { key: "A", text: "Khoản vay thế chấp 30 năm" },
        { key: "B", text: "Khoản vay mua ô tô 60 tháng" },
        { key: "C", text: "Khoản vay 6 tháng từ công ty tài chính" },
        { key: "D", text: "Tín phiếu Kho bạc Nhà nước" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 15 (Tr. 2)",
      explanation: {
        correctReason: "Công cụ nợ trung hạn có thời hạn từ 1 đến 10 năm. Khoản vay mua ô tô 60 tháng (5 năm) là trung hạn.",
        wrongReasons: {
          A: "30 năm (> 10 năm) là nợ dài hạn.",
          C: "6 tháng (< 1 năm) là nợ ngắn hạn.",
          D: "Tín phiếu Kho bạc có kỳ hạn dưới 1 năm là nợ ngắn hạn."
        },
        tip: "Ngắn hạn: < 1 năm; Trung hạn: 1 – 10 năm; Dài hạn: > 10 năm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q016",
      chapter: 2,
      type: "mcq",
      question: "Người cho vay quan trọng nhất trong hệ thống tài chính là:",
      options: [
        { key: "A", text: "Chính phủ" },
        { key: "B", text: "Doanh nghiệp" },
        { key: "C", text: "Hộ gia đình" },
        { key: "D", text: "Người nước ngoài" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 16 (Tr. 3)",
      explanation: {
        correctReason: "Hộ gia đình là chủ thể có thặng dư thu nhập (tiết kiệm) lớn nhất, nên là người cho vay quan trọng nhất trong hệ thống tài chính.",
        wrongReasons: {
          A: "Chính phủ thường là chủ thể đi vay (bù đắp thâm hụt NSNN).",
          B: "Doanh nghiệp chủ yếu là chủ thể đi vay để đầu tư sản xuất kinh doanh.",
          D: "Chỉ là nguồn bổ sung, không phải người cho vay quan trọng nhất của hệ thống tài chính nội địa."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q017",
      chapter: 2,
      type: "mcq",
      question: "Hoạt động nào dưới đây được xem là tài chính trực tiếp?",
      options: [
        { key: "A", text: "Hoạt động vay thế chấp từ ngân hàng" },
        { key: "B", text: "Bạn mượn tiền từ bạn của bạn" },
        { key: "C", text: "Bạn mua cổ phiếu từ thị trường thứ cấp" },
        { key: "D", text: "Mua chứng chỉ quỹ đầu tư" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 17 (Tr. 3)",
      explanation: {
        correctReason: "Mua cổ phiếu trên thị trường thứ cấp là giao dịch trực tiếp chứng khoán giữa các nhà đầu tư trên thị trường tài chính (thuộc kênh tài chính trực tiếp).",
        wrongReasons: {
          A: "Vay thế chấp qua ngân hàng là tài chính gián tiếp.",
          B: "Mượn tiền bạn bè là quan hệ vay mượn cá nhân phi chính thức, không qua thị trường tài chính.",
          D: "Mua chứng chỉ quỹ đầu tư là qua trung gian tài chính (tài chính gián tiếp)."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q018",
      chapter: 2,
      type: "mcq",
      question: "Chi phí giao dịch tăng khi bán một loại tài sản khiến tài sản đó trở nên",
      options: [
        { key: "A", text: "Có giá trị hơn" },
        { key: "B", text: "Thanh khoản hơn" },
        { key: "C", text: "Ít thanh khoản hơn" },
        { key: "D", text: "Giống tiền mặt hơn" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 18 (Tr. 3)",
      explanation: {
        correctReason: "Chi phí giao dịch khi bán tài sản tăng thì việc chuyển tài sản thành tiền tốn kém hơn, tức tài sản ít thanh khoản hơn.",
        wrongReasons: {
          A: "Sai — chi phí bán cao làm giảm sức hấp dẫn chứ không làm tài sản có giá trị hơn.",
          B: "Ngược lại — chi phí giao dịch giảm mới làm tài sản thanh khoản hơn.",
          D: "Tiền mặt có chi phí giao dịch gần như bằng 0; chi phí tăng làm tài sản càng khác tiền mặt."
        },
        tip: "Chi phí giao dịch ↑ → Tính thanh khoản ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q019",
      chapter: 2,
      type: "mcq",
      question: "Giảm rủi ro thông qua việc mua những tài sản mà lợi nhuận của chúng không phải lúc nào cũng biến động cùng nhau được gọi là:",
      options: [
        { key: "A", text: "Đa dạng hóa" },
        { key: "B", text: "Trung gian" },
        { key: "C", text: "Can thiệp" },
        { key: "D", text: "Chiết khấu" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.2 – Câu 19 (Tr. 3)",
      explanation: {
        correctReason: "Giảm rủi ro bằng cách đầu tư vào danh mục các tài sản có lợi nhuận không biến động cùng chiều được gọi là đa dạng hóa (\"không bỏ tất cả trứng vào một giỏ\").",
        wrongReasons: {
          B: "Trung gian là vai trò kết nối cung – cầu vốn.",
          C: "Can thiệp là hoạt động điều tiết của Nhà nước/NHTW.",
          D: "Chiết khấu là mua lại giấy tờ có giá trước hạn với giá thấp hơn mệnh giá."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q020",
      chapter: 2,
      type: "mcq",
      question: "Microsoft huy động vốn bằng cách bán trái phiếu cho một quỹ đầu tư trên thị trường. Đây là một ví dụ của tài chính.",
      options: [
        { key: "A", text: "Thứ cấp, trực tiếp" },
        { key: "B", text: "Sơ cấp, trực tiếp" },
        { key: "C", text: "Sơ cấp, gián tiếp" },
        { key: "D", text: "Thứ cấp, gián tiếp" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 20 (Tr. 3)",
      explanation: {
        correctReason: "Microsoft phát hành trái phiếu mới để huy động vốn: đây là giao dịch trên thị trường sơ cấp và là tài chính trực tiếp (người cần vốn bán chứng khoán trực tiếp cho người mua — kể cả khi người mua là một quỹ đầu tư).",
        wrongReasons: {
          A: "Sai vì phát hành mới huy động vốn diễn ra ở thị trường sơ cấp, không phải thứ cấp.",
          C: "Sai vì xét giao dịch phát hành trái phiếu trực tiếp của Microsoft trên thị trường là tài chính trực tiếp.",
          D: "Sai cả hai vế (thứ cấp và gián tiếp)."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q021",
      chapter: 2,
      type: "mcq",
      question: "Hệ thống tài chính cung cấp phương tiện thanh toán cho nền kinh tế, thể hiện rõ nhất qua hoạt động nào của NHTM?",
      options: [
        { key: "A", text: "Mua bán trái phiếu Chính phủ" },
        { key: "B", text: "Cung cấp dịch vụ thanh toán séc và dịch vụ chuyển tiền qua tài khoản" },
        { key: "C", text: "Nhận tiền gửi tiết kiệm có kỳ hạn" },
        { key: "D", text: "Phát hành cổ phiếu trên thị trường sơ cấp" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 21 (Tr. 3)",
      explanation: {
        correctReason: "Vai trò cung cấp phương tiện thanh toán thể hiện rõ nhất qua dịch vụ thanh toán của NHTM: thanh toán séc, chuyển tiền qua tài khoản...",
        wrongReasons: {
          A: "Là hoạt động đầu tư chứng khoán của NHTM.",
          C: "Là hoạt động huy động vốn tiết kiệm, không trực tiếp thực hiện thanh toán.",
          D: "Là hoạt động huy động vốn chủ sở hữu."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q022",
      chapter: 2,
      type: "mcq",
      question: "Khi các hoạt động kinh tế phát triển, thu nhập và tiết kiệm tăng lên, trong nền kinh tế xuất hiện hai đối tượng có đặc điểm đối lập nhau là gì?",
      options: [
        { key: "A", text: "Chính phủ có thặng dư và doanh nghiệp có thâm hụt" },
        { key: "B", text: "Cá nhân, hộ gia đình có thặng dư thu nhập và Chính phủ, doanh nghiệp có thâm hụt ngân sách" },
        { key: "C", text: "Tổ chức nhận tiền gửi và Tổ chức tiết kiệm theo hợp đồng" },
        { key: "D", text: "Người cho vay và công ty cổ phần" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.2 – Câu 22 (Tr. 3)",
      explanation: {
        correctReason: "Khi kinh tế phát triển xuất hiện hai nhóm đối lập: những người có thặng dư thu nhập (chủ yếu cá nhân, hộ gia đình) và những người thiếu vốn, thâm hụt ngân sách (doanh nghiệp, Chính phủ). Hệ thống tài chính kết nối hai nhóm này.",
        wrongReasons: {
          A: "Sai vì Chính phủ thường xuyên ở trạng thái thâm hụt ngân sách (đi vay).",
          C: "Đây đều là các tổ chức trung gian tài chính, không phải hai đối tượng thừa/thiếu vốn đối lập.",
          D: "Chưa khái quát đầy đủ các chủ thể thừa vốn và thiếu vốn trong nền kinh tế."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q023",
      chapter: 2,
      type: "mcq",
      question: "Hệ thống tài chính bao gồm hai bộ phận quan trọng nhất là gì?",
      options: [
        { key: "A", text: "Hệ thống NHTM và các trung gian đầu tư" },
        { key: "B", text: "Các Tổ chức Tiết kiệm theo hợp đồng và thị trường tài chính" },
        { key: "C", text: "Hệ thống NHTM và thị trường tài chính" },
        { key: "D", text: "Các Sở Giao dịch chứng khoán và công ty bảo hiểm" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 23 (Tr. 3–4)",
      explanation: {
        correctReason: "Hai bộ phận quan trọng nhất của hệ thống tài chính là thị trường tài chính (kênh trực tiếp) và các trung gian tài chính, trong đó hệ thống NHTM giữ vai trò chủ đạo (kênh gián tiếp).",
        wrongReasons: {
          A: "Cả hai đều thuộc nhóm trung gian tài chính, thiếu thị trường tài chính.",
          B: "Tổ chức tiết kiệm theo hợp đồng chỉ là một nhóm nhỏ trong các trung gian tài chính.",
          D: "Chỉ nêu các tổ chức cụ thể, chưa bao quát hai trụ cột chính."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q024",
      chapter: 2,
      type: "mcq",
      question: "Các trung gian tài chính tham gia vào thị trường để khắc phục hai vấn đề chính nào khiến thị trường tài chính hoạt động không hiệu quả?",
      options: [
        { key: "A", text: "Vấn đề thanh khoản thấp và chi phí vận chuyển cao" },
        { key: "B", text: "Vấn đề lạm phát và vấn đề bội chi NSNN" },
        { key: "C", text: "Vấn đề chi phí giao dịch và thông tin không cân xứng" },
        { key: "D", text: "Vấn đề rủi ro vỡ nợ và rủi ro tỷ giá" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 24 (Tr. 4)",
      explanation: {
        correctReason: "Trung gian tài chính ra đời để khắc phục hai trở ngại chính của thị trường tài chính: chi phí giao dịch và thông tin không cân xứng (lựa chọn đối nghịch, rủi ro đạo đức).",
        wrongReasons: {
          A: "Không phải hai trở ngại lý thuyết cốt lõi theo giáo trình.",
          B: "Đây là các vấn đề kinh tế vĩ mô (Chính sách tiền tệ & Tài khóa).",
          D: "Chỉ là một số loại rủi ro tài chính cụ thể, không phải hai nguyên nhân căn bản."
        },
        tip: "2 từ khóa vàng của Trung gian tài chính: Chi phí giao dịch + Thông tin bất cân xứng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q025",
      chapter: 2,
      type: "mcq",
      question: "Thị trường nào giao dịch các loại chứng khoán đã được phát hành trước đó và có vai trò gia tăng tính thanh khoản cho chứng khoán?",
      options: [
        { key: "A", text: "Thị trường sơ cấp" },
        { key: "B", text: "Thị trường vốn" },
        { key: "C", text: "Thị trường thứ cấp" },
        { key: "D", text: "Thị trường tiền tệ" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 25 (Tr. 4)",
      explanation: {
        correctReason: "Thị trường thứ cấp là nơi mua bán lại các chứng khoán đã phát hành, giúp tăng tính thanh khoản cho chứng khoán.",
        wrongReasons: {
          A: "Thị trường sơ cấp là nơi phát hành chứng khoán lần đầu để huy động vốn.",
          B: "Thị trường vốn phân loại theo kỳ hạn dài hạn, không phân biệt mới/cũ.",
          D: "Thị trường tiền tệ phân loại theo kỳ hạn ngắn hạn."
        },
        tip: "Sơ cấp = phát hành mới; Thứ cấp = mua đi bán lại, tạo thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q026",
      chapter: 2,
      type: "mcq",
      question: "Mục tiêu chính của Chính phủ khi điều hành đối với hệ thống tài chính là gì",
      options: [
        { key: "A", text: "Tăng cường khả năng thu thuế và giảm bội chi NSNN" },
        { key: "B", text: "Cung cấp phương tiện thanh toán và huy động vốn cho các dự án lớn" },
        { key: "C", text: "Tăng cường cung cấp thông tin cho các nhà đầu tư và đảm bảo hoạt động lành mạnh của các trung gian tài chính" },
        { key: "D", text: "Đảm bảo tất cả các công ty phải niêm yết cổ phiếu trên Sở giao dịch" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.2 – Câu 26 (Tr. 4)",
      explanation: {
        correctReason: "Chính phủ can thiệp vào hệ thống tài chính với hai mục tiêu chính: tăng cường thông tin cho nhà đầu tư (giảm thông tin bất cân xứng) và bảo đảm sự an toàn, lành mạnh của các trung gian tài chính.",
        wrongReasons: {
          A: "Là mục tiêu của chính sách tài khóa / ngân sách nhà nước.",
          B: "Là chức năng của NHTM và thị trường tài chính, không phải mục tiêu quản lý nhà nước.",
          D: "Sai vì không bắt buộc mọi công ty phải niêm yết trên Sở giao dịch."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q027",
      chapter: 2,
      type: "mcq",
      question: "Các trung gian tài chính có thể làm giảm chi phí giao dịch một cách hiệu quả nhờ yếu tố nào?",
      options: [
        { key: "A", text: "Lợi thế về quy mô và sự tinh thông về nghiệp vụ" },
        { key: "B", text: "Nhận tiền gửi không kỳ hạn" },
        { key: "C", text: "Cung cấp các công cụ tài chính có độ an toàn thấp" },
        { key: "D", text: "Giám sát chặt chẽ hoạt động của NHTW" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.2 – Câu 27 (Tr. 4)",
      explanation: {
        correctReason: "Trung gian tài chính giảm chi phí giao dịch nhờ lợi thế quy mô (chi phí bình quân giảm khi quy mô giao dịch tăng) và sự tinh thông về nghiệp vụ (chuyên môn hóa).",
        wrongReasons: {
          B: "Chỉ là một nghiệp vụ huy động vốn của NHTM, không phải nguyên nhân giảm chi phí giao dịch.",
          C: "Ngược lại — trung gian tài chính thường phát hành các công cụ an toàn hơn cho người gửi tiền.",
          D: "Sai vì NHTW mới là cơ quan giám sát các trung gian tài chính."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c2-q028",
      chapter: 2,
      type: "mcq",
      question: "Sự kiện nào sau đây đánh dấu sự đổi mới căn bản, chuyển hoạt động của Ngân hàng Nhà nước sang kinh doanh xã hội chủ nghĩa (tách dần chức năng quản lý khỏi chức năng kinh doanh)?",
      options: [
        { key: "A", text: "Quyết định số 218/CT của Chủ tịch Hội đồng Bộ trưởng ngày 3/7/1987" },
        { key: "B", text: "Pháp lệnh Ngân hàng Nhà nước Việt Nam tháng 5/1990" },
        { key: "C", text: "Sự kiện Chủ tịch Hồ Chí Minh ký sắc lệnh số 15/SL năm 1951" },
        { key: "D", text: "Nghị định số 53/HĐBT tháng 3/1988" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.2 – Câu 28 (Tr. 4)",
      explanation: {
        correctReason: "Nghị định 53/HĐBT (3/1988) đánh dấu bước đổi mới căn bản: chuyển hệ thống ngân hàng một cấp sang hai cấp, tách dần chức năng quản lý nhà nước của NHNN khỏi chức năng kinh doanh; chuyển hoạt động ngân hàng sang hạch toán kinh doanh xã hội chủ nghĩa.",
        wrongReasons: {
          A: "Quyết định 218/CT (1987) mới chỉ là bước thí điểm chuyển ngân hàng sang kinh doanh tại TP.HCM.",
          B: "Pháp lệnh Ngân hàng tháng 5/1990 cụ thể hóa và hoàn thiện hành lang pháp lý sau Nghị định 53.",
          C: "Sắc lệnh 15/SL ngày 6/5/1951 là sự kiện thành lập Ngân hàng Quốc gia Việt Nam."
        },
        tip: "Mốc tách hệ thống ngân hàng 2 cấp = Nghị định 53/HĐBT (3/1988)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};