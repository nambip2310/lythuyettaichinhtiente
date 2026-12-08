/**
 * DỮ LIỆU CHƯƠNG 7: NGÂN HÀNG THƯƠNG MẠI
 * Nguồn: slide lttctt.pdf (Tr. 50–55), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 9, 12),
 *        Chương 7_Ngân hàng thương mại.pdf (tiêu đề in "Chương 8" theo sách bài tập – 44 câu hỏi có giải chi tiết).
 * Biến toàn cục: window.DATA_CH7
 */
window.DATA_CH7 = {
  id: 7,
  name: "Ngân hàng thương mại",
  note: "Gồm 5 mục lý thuyết đầy đủ từ Slide Tr. 50–55 & Tóm tắt Tr. 9, 12, 14 flashcard và trọn bộ 44 câu trắc nghiệm (gồm 1 câu chọn nhiều đáp án: Câu 28 [A, B, C] và 1 câu gắn cờ ⚠ Cần kiểm tra: Câu 15).",
  keywords: [
    "Ngân hàng thương mại (NHTM)",
    "Trung gian tài chính",
    "Trung gian thanh toán",
    "Chức năng tạo tiền gửi",
    "Bảng cân đối kế toán NHTM",
    "Tiền gửi giao dịch & Phi giao dịch",
    "Dự trữ bắt buộc",
    "Dự trữ vượt mức",
    "Dự trữ sơ cấp & Dự trữ thứ cấp",
    "Quản lý thanh khoản",
    "Chuyển đổi tài sản",
    "Rủi ro tín dụng & Đạo đức",
    "Số dư bù trừ & Tài sản thế chấp",
    "ROE, ROA & Vốn ngân hàng"
  ],
  theory: [
    {
      id: "c7-t01",
      title: "7.1. Khái niệm, Chức năng và Hoạt động cơ bản của NHTM",
      source: "Slide Ch.7 (Tr. 50–51) · Tóm tắt 2023 (Tr. 9)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Ngân hàng thương mại",
          content: "Ngân hàng thương mại (NHTM) là loại hình ngân hàng được thực hiện tất cả các hoạt động ngân hàng và các hoạt động kinh doanh khác theo quy định của luật nhằm mục tiêu lợi nhuận. NHTM hiện đại được quan niệm là một loại hình trung gian tài chính."
        },
        {
          type: "classification",
          label: "3 chức năng và 3 nhóm hoạt động của NHTM",
          items: [
            "3 chức năng: (1) Trung gian tài chính (nhận tiền gửi và cho vay); (2) Trung gian thanh toán; (3) Chức năng tạo tiền (tạo tiền gửi, mở rộng khả năng cho vay cho cả hệ thống — điểm khác biệt căn bản giữa NHTM với các tổ chức tài chính trung gian phi ngân hàng như công ty bảo hiểm).",
            "3 nhóm hoạt động: (1) Hoạt động huy động vốn (tiền gửi, đi vay, vốn chủ sở hữu); (2) Hoạt động sử dụng vốn (ngân quỹ, cho vay, đầu tư, hoạt động khác); (3) Hoạt động cung cấp dịch vụ (sản phẩm phái sinh, chuyển tiền, ủy thác, thanh toán; quan hệ ngân hàng đại lý cung cấp thanh toán, giao dịch ngoại hối, mua chứng khoán cho ngân hàng nhỏ)."
          ]
        },
        {
          type: "characteristics",
          label: "Vì sao phá sản NHTM đặc biệt nghiêm trọng với nền kinh tế?",
          items: [
            "Một ngân hàng phá sản có thể gây tâm lý hoảng loạn khiến người gửi tiền rút tiền ồ ạt ở các ngân hàng khác (**hiệu ứng lây lan** — bank run), đe dọa làm phá sản hàng loạt các ngân hàng khác và đổ vỡ hệ thống tài chính."
          ]
        }
      ]
    },
    {
      id: "c7-t02",
      title: "7.2. Bảng cân đối kế toán của Ngân hàng thương mại",
      source: "Slide Ch.7 (Tr. 52) · Tóm tắt 2023 (Tr. 9)",
      blocks: [
        {
          type: "formula",
          label: "Phương trình Bảng cân đối kế toán NHTM",
          content: "$$\\text{Tổng Tài sản (Sử dụng vốn)} = \\text{Tổng Nguồn vốn (Huy động vốn)} = \\text{Tổng Nợ phải trả} + \\text{Vốn chủ sở hữu}$$"
        },
        {
          type: "table",
          label: "Cấu trúc Tài sản (Sử dụng vốn) và Nguồn vốn (Huy động vốn) của NHTM",
          headers: ["Bên Tài sản (Sử dụng vốn)", "Bên Nguồn vốn (Huy động vốn)"],
          rows: [
            ["1. Tiền dự trữ / Ngân quỹ (thanh khoản cao nhất): Tiền mặt tại két + Tiền NHTM gửi tại NHTW (gồm Dự trữ bắt buộc và Dự trữ vượt mức) + Tiền gửi tại các TCTD khác (Dự trữ sơ cấp).", "1. Tiền gửi giao dịch (tiền gửi thanh toán): Có thể rút theo yêu cầu (viết séc, thẻ ATM); chi phí huy động THẤP NHẤT nhưng biến động mạnh, KHÓ QUẢN LÝ NHẤT."],
            ["2. Chứng khoán (đầu tư): Đặc biệt chứng khoán Chính phủ ngắn hạn (tín phiếu kho bạc) tạo thành **Dự trữ thứ cấp (dự trữ cấp 2)** có thanh khoản cao và sinh lời.", "2. Tiền gửi phi giao dịch (tiền gửi tiết kiệm, tiền gửi có kỳ hạn, chứng chỉ tiền gửi CD): Là nguồn vốn huy động QUAN TRỌNG NHẤT (thường > 50% tổng nguồn vốn)."],
            ["3. Các khoản cho vay: Chiếm tỷ trọng LỚN NHẤT trong tổng tài sản, mang lại lợi nhuận chủ yếu nhưng tính thanh khoản THẤP và tiềm ẩn nhiều rủi ro.", "3. Các khoản tiền vay: Vay NHTW (gọi là **các khoản vay chiết khấu**, nằm bên nguồn vốn) và vay các ngân hàng khác (liên ngân hàng)."],
            ["4. Tài sản khác: Tòa nhà thuộc sở hữu ngân hàng, trụ sở, máy móc, thiết bị...", "4. Vốn chủ sở hữu và các quỹ: Gồm vốn điều lệ, vốn góp bổ sung, thặng dư vốn cổ phần, các quỹ dự trữ và lợi nhuận chưa phân phối (không gồm vốn pháp định như một khoản cộng thêm)."]
          ]
        },
        {
          type: "characteristics",
          label: "Quy tắc biến động Bảng cân đối kế toán cần nhớ",
          items: [
            "Tổng dự trữ của NHTM = Tiền mặt tại két + Tiền gửi tại NHTW. Do đó khi NHTM rút tiền từ NHTW về két hoặc nộp tiền từ két vào NHTW thì **tổng dự trữ KHÔNG ĐỔI**.",
            "Chuyển khoản bằng séc giữa hai NHTM (vd: mở tài khoản tại Vietinbank bằng séc 100 triệu phát hành ở Vietcombank): Tiền gửi (nguồn vốn) và Dự trữ của Vietcombank cùng giảm 100 triệu; Tiền gửi và Dự trữ của Vietinbank cùng tăng 100 triệu.",
            "Nhận tiền gửi mới $\\Delta D$ với tỷ lệ DTBB $r_d$, không giữ dự trữ vượt mức: Nợ phải trả (nguồn vốn) tăng $\\Delta D$, Tổng tài sản tăng $\\Delta D$, trong đó Dự trữ tăng $r_d \\cdot \\Delta D$ và Cho vay tối đa tăng $(1 - r_d) \\cdot \\Delta D$."
          ]
        }
      ]
    },
    {
      id: "c7-t03",
      title: "7.3. Quản lý Thanh khoản và Dự trữ của NHTM",
      source: "Slide Ch.7 (Tr. 53) · Câu hỏi Ch.7 (C5, C12, C15–C18, C24, C33, C37, C41–C42)",
      blocks: [
        {
          type: "characteristics",
          label: "Nguyên tắc Quản lý thanh khoản",
          items: [
            "Trong hoạt động quản trị NHTM, vấn đề được các nhà quản lý quan tâm HÀNG ĐẦU là **quản lý thanh khoản** (bảo đảm đủ tiền đáp ứng nhu cầu rút tiền và thanh toán).",
            "Quản lý thanh khoản là việc kết hợp tối ưu giữa dự trữ vượt mức, dự trữ thứ cấp (bán chứng khoán ngắn hạn), vay NHTW (vay chiết khấu) và vay ngân hàng khác để đối phó với dòng tiền gửi bị rút ra.",
            "Tỷ lệ dự trữ bắt buộc (DTBB) do NHTW quy định, tính bằng tỷ lệ % trên **số dư tiền gửi** (các loại tiền gửi phải dự trữ), không tính trên tổng nguồn vốn.",
            "Dự trữ vượt mức là phần dự trữ tự nguyện vượt trên mức bắt buộc, do từng NHTM tự quyết định tùy điều kiện kinh doanh (không cố định 10%). Dự trữ vượt mức giúp hạn chế chi phí khi có dòng tiền rút ra đột ngột; NHTM sẽ muốn giữ NHIỀU dự trữ vượt mức hơn khi chi phí huy động/bán tài sản tăng (ví dụ phí môi giới bán trái phiếu tăng lên)."
          ]
        },
        {
          type: "formula",
          label: "Công thức tính dòng tiền gửi rút ra tối đa không làm thay đổi bảng cân đối",
          content: "Khi ngân hàng có tiền gửi $D$, dự trữ thực tế $R$, tỷ lệ DTBB $r_d$, dòng tiền gửi rút ra tối đa $X$ mà ngân hàng vẫn đáp ứng đủ DTBB mà không cần bán tài sản/đi vay thêm thỏa mãn:\n$$R - X \\ge r_d (D - X) \\iff X \\le \\frac{R - r_d D}{1 - r_d}$$"
        }
      ]
    },
    {
      id: "c7-t04",
      title: "7.4. Quản lý Tài sản, Nguồn vốn, Rủi ro tín dụng và Vốn ngân hàng",
      source: "Slide Ch.7 (Tr. 54–55) · Câu hỏi Ch.7 (C2–C4, C13–C14, C38–C39, C43–C44)",
      blocks: [
        {
          type: "characteristics",
          label: "Quản lý tài sản, chuyển đổi kỳ hạn và rủi ro lãi suất",
          items: [
            "**Chuyển đổi tài sản (chuyển hóa kỳ hạn)**: NHTM huy động (vay) ngắn hạn và cho vay dài hạn.",
            "**Rủi ro lãi suất**: Vì nguồn vốn nhạy cảm lãi suất thường lớn hơn tài sản nhạy cảm lãi suất, khi lãi suất thị trường tăng lên thường làm chi phí vốn tăng nhanh hơn thu nhập, làm xấu đi bảng cân đối kế toán của NHTM.",
            "**Quản lý cho vay & rủi ro tín dụng**: Điều kiện quan trọng nhất để NHTM quyết định cho vay là **khả năng trả nợ của khách hàng** (phương án khả thi, nguồn trả nợ); tài sản bảo đảm chỉ là nguồn trả nợ thứ hai. Các nguyên tắc hạn chế lựa chọn đối nghịch và rủi ro đạo đức gồm: thẩm định/sàng lọc, **tài sản thế chấp**, **số dư bù trừ** (giúp giám sát hoạt động thanh toán séc của khách hàng vay thương mại), các điều khoản hạn chế kèm **giám sát và thực thi**."
          ]
        },
        {
          type: "formula",
          label: "Đánh đổi Vốn ngân hàng (An toàn vs ROE)",
          content: "$$\\text{ROE} = \\text{ROA} \\times \\text{EM} \\quad \\left(\\text{Hệ số nhân vốn } \\text{EM} = \\frac{\\text{Tổng Tài sản}}{\\text{Vốn chủ sở hữu}}\\right)$$\n- Vốn ngân hàng cao hơn làm **GIẢM** khả năng phá sản (tăng đệm chống thua lỗ), nhưng đồng thời làm **GIẢM** ROE với một mức ROA nhất định (vì hệ số nhân vốn giảm). Phát hành thêm cổ phiếu làm tăng VCSH, không làm tăng áp lực trả nợ."
        }
      ]
    },
    {
      id: "c7-t05",
      title: "7.5. Chức năng tạo tiền của hệ thống NHTM",
      source: "Slide Ch.7 (Tr. 55) · Tóm tắt 2023 (Tr. 12)",
      blocks: [
        {
          type: "formula",
          label: "Quá trình tạo tiền gửi mở rộng của hệ thống NHTM",
          content: "Với một khoản tiền gửi ban đầu $\\Delta D$ vào hệ thống ngân hàng, tỷ lệ dự trữ bắt buộc $r_d$, một NHTM đơn lẻ chỉ có thể cho vay tối đa $(1 - r_d)\\Delta D$, nhưng toàn bộ hệ thống NHTM tạo ra lượng tiền gửi mở rộng thông qua số nhân tiền tệ $m$:\n$$MS = m \\times MB, \\qquad m = \\frac{cr + 1}{cr + rr}$$\n(Trong đó $cr$ là tỷ lệ tiền mặt so với tiền gửi, $rr$ là tỷ lệ dự trữ thực tế của NHTM)."
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c7-fc001",
      chapter: 7,
      front: "3 chức năng cơ bản của Ngân hàng thương mại và điểm khác biệt căn bản với tổ chức tài chính phi ngân hàng?",
      back: "3 chức năng: Trung gian tài chính, Trung gian thanh toán, Chức năng tạo tiền.\nĐiểm khác biệt căn bản với phi ngân hàng (như công ty bảo hiểm): NHTM được nhận tiền gửi và cho vay bằng tiền, qua đó có khả năng TẠO TIỀN GỬI cho cả hệ thống.",
      source: "Tóm tắt 2023 (Tr. 9) · Câu 7, 25"
    },
    {
      id: "c7-fc002",
      chapter: 7,
      front: "Lý do cơ bản khiến phá sản NHTM được coi là đặc biệt nghiêm trọng với nền kinh tế?",
      back: "Một ngân hàng phá sản có thể gây hoảng loạn rút tiền ồ ạt ở các ngân hàng khác (hiệu ứng lây lan), dẫn đến nguy cơ phá sản hàng loạt các ngân hàng khác.",
      source: "Câu 19"
    },
    {
      id: "c7-fc003",
      chapter: 7,
      front: "So sánh Tiền gửi giao dịch (thanh toán) và Tiền gửi phi giao dịch (tiết kiệm, có kỳ hạn) của NHTM?",
      back: "- Tiền gửi giao dịch: Chi phí huy động THẤP NHẤT, rút theo yêu cầu nhưng biến động lớn nên KHÓ QUẢN LÝ NHẤT.\n- Tiền gửi phi giao dịch: Nguồn vốn huy động QUAN TRỌNG NHẤT (> 50% tổng nguồn vốn).",
      source: "Tóm tắt 2023 (Tr. 9) · Câu 22, 34"
    },
    {
      id: "c7-fc004",
      chapter: 7,
      front: "Các khoản vay chiết khấu (NHTM vay từ NHTW) và Tòa nhà ngân hàng nằm bên nào của Bảng CĐKT NHTM?",
      back: "- Các khoản vay chiết khấu (vay NHTW), chứng chỉ tiền gửi, tiền gửi khách hàng: nằm bên NGUỒN VỐN (Nợ phải trả).\n- Tòa nhà sở hữu, ngân quỹ/dự trữ, chứng khoán đầu tư, cho vay: nằm bên TÀI SẢN.",
      source: "Câu 23, 26, 30"
    },
    {
      id: "c7-fc005",
      chapter: 7,
      front: "Phân biệt Dự trữ sơ cấp và Dự trữ thứ cấp (dự trữ cấp 2) của NHTM?",
      back: "- Dự trữ sơ cấp: Tiền mặt tại két, tiền gửi tại NHTW (DTBB + dự trữ vượt mức), tiền gửi tại NHTM khác.\n- Dự trữ thứ cấp (cấp 2): Các chứng khoán Chính phủ ngắn hạn có tính thanh khoản cao và sinh lời (như tín phiếu kho bạc).",
      source: "Câu 1, 29, 35"
    },
    {
      id: "c7-fc006",
      chapter: 7,
      front: "Khi NHTM rút tiền từ NHTW về két (hoặc nộp tiền từ két vào NHTW), tổng dự trữ của NHTM thay đổi thế nào?",
      back: "KHÔNG ĐỔI. Vì Tổng dự trữ của NHTM = Tiền mặt trong két + Tiền gửi tại NHTW; thao tác đó chỉ chuyển đổi hình thức giữa hai bộ phận của dự trữ.",
      source: "Câu 9, 10"
    },
    {
      id: "c7-fc007",
      chapter: 7,
      front: "Tỷ lệ dự trữ bắt buộc (DTBB) được tính trên cơ sở nào? Tỷ lệ dự trữ vượt mức có cố định 10% không?",
      back: "- Tỷ lệ DTBB tính bằng % trên SỐ DƯ TIỀN GỬI (các loại tiền gửi phải dự trữ), KHÔNG tính trên tổng nguồn vốn.\n- Dự trữ vượt mức KHÔNG cố định 10%, mà do từng NHTM tự quyết định tùy điều kiện kinh doanh và nhu cầu thanh khoản.",
      source: "Câu 12, 16, 21, 24"
    },
    {
      id: "c7-fc008",
      chapter: 7,
      front: "Đặc điểm của Các khoản cho vay trong Bảng CĐKT của NHTM?",
      back: "Chiếm tỷ trọng LỚN NHẤT trong tổng tài sản, mang lại lợi nhuận lớn, tiềm ẩn nhiều rủi ro nhưng có tính thanh khoản THẤP (không dễ chuyển thành tiền trước đáo hạn).",
      source: "Tóm tắt 2023 (Tr. 9) · Câu 3, 36"
    },
    {
      id: "c7-fc009",
      chapter: 7,
      front: "Công thức tính dòng tiền gửi tối đa X có thể rút ra mà không làm thay đổi bảng cân đối kế toán NHTM?",
      back: "R - X ≥ r_d × (D - X) ⇔ X ≤ (R - r_d × D) / (1 - r_d)\n(Với D là tiền gửi giao dịch, R là dự trữ hiện có, r_d là tỷ lệ DTBB).",
      source: "Câu 33, 41"
    },
    {
      id: "c7-fc010",
      chapter: 7,
      front: "Chuyển đổi tài sản (chuyển hóa kỳ hạn) của NHTM là gì?",
      back: "Là việc NHTM huy động (vay) nguồn vốn ngắn hạn và sử dụng để cho vay dài hạn.",
      source: "Câu 38"
    },
    {
      id: "c7-fc011",
      chapter: 7,
      front: "Vấn đề được các nhà quản lý NHTM quan tâm HÀNG ĐẦU là gì?",
      back: "Quản lý thanh khoản (kết hợp tối ưu dự trữ vượt mức, dự trữ thứ cấp, vay NHTW và vay ngân hàng khác để đáp ứng kịp thời nhu cầu rút tiền).",
      source: "Câu 17, 37"
    },
    {
      id: "c7-fc012",
      chapter: 7,
      front: "Điều kiện quan trọng nhất để NHTM quyết định cho vay? Vai trò của tài sản thế chấp và số dư bù trừ?",
      back: "- Quan trọng nhất: Khả năng trả nợ của khách hàng (phương án khả thi, nguồn trả nợ); tài sản bảo đảm chỉ là nguồn trả nợ thứ hai.\n- Tài sản thế chấp & Số dư bù trừ (giúp theo dõi dòng tiền thanh toán séc) là các công cụ quản trị rủi ro tín dụng, hạn chế lựa chọn đối nghịch và rủi ro đạo đức.",
      source: "Câu 2, 13, 39, 44"
    },
    {
      id: "c7-fc013",
      chapter: 7,
      front: "Vốn ngân hàng cao hơn tác động thế nào đến khả năng phá sản và ROE (với ROA nhất định)?",
      back: "Vốn ngân hàng cao hơn làm GIẢM khả năng phá sản (tăng đệm vốn chống thua lỗ), đồng thời làm GIẢM ROE đối với một mức ROA nhất định (vì ROE = ROA × Hệ số nhân vốn).",
      source: "Câu 43"
    },
    {
      id: "c7-fc014",
      chapter: 7,
      front: "Khi lãi suất thị trường tăng lên, bảng cân đối kế toán của NHTM thường biến động thế nào?",
      back: "Thường bị XẤU ĐI vì NHTM có nguồn vốn nhạy cảm lãi suất nhiều hơn tài sản nhạy cảm lãi suất (huy động ngắn hạn, cho vay dài hạn) → chi phí vốn tăng nhanh hơn thu nhập và giá trị tài sản giảm.",
      source: "Câu 14"
    }
  ],
  questions: [
    {
      id: "c7-q001",
      chapter: 7,
      type: "tf",
      question: "Ngân quỹ là các tài sản có tính thanh khoản cao nhất trong bảng cân đối kế toán của NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 1",
      explanation: {
        correctReason: "Đúng. Ngân quỹ (tiền mặt tại két, tiền gửi tại NHTW và tại các TCTD khác) là nhóm tài sản có tính thanh khoản cao nhất trong bảng cân đối kế toán của NHTM, dùng để đáp ứng ngay nhu cầu rút tiền và thanh toán.",
        wrongReasons: {
          "B": "Chứng khoán và cho vay đều có thanh khoản thấp hơn ngân quỹ."
        },
        tip: "Ngân quỹ (tiền mặt + dự trữ) = tài sản lỏng nhất của NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q002",
      chapter: 7,
      type: "tf",
      question: "Tài sản thế chấp là một trong những nguyên tắc giúp NHTM quản lý các khoản cho vay hiệu quả",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 2",
      explanation: {
        correctReason: "Đúng. Yêu cầu tài sản thế chấp (cùng với số dư bù trừ, sàng lọc, giám sát) là một trong những nguyên tắc quản lý rủi ro tín dụng giúp NHTM giảm thiệt hại khi khách hàng vỡ nợ và hạn chế lựa chọn đối nghịch, rủi ro đạo đức.",
        wrongReasons: {
          "B": "Tuy không phải điều kiện quan trọng nhất để cho vay, nhưng tài sản thế chấp vẫn là một nguyên tắc quản lý cho vay hiệu quả."
        },
        tip: "Tài sản thế chấp = công cụ quan trọng quản trị rủi ro cho vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q003",
      chapter: 7,
      type: "tf",
      question: "Một trong những hoạt động quan trọng nhất trong quản lý tài sản của NHTM là quản lý tiền cho vay",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 3",
      explanation: {
        correctReason: "Đúng. Các khoản cho vay chiếm tỷ trọng lớn nhất trong tổng tài sản, mang lại nguồn thu nhập chủ yếu nhưng cũng tiềm ẩn rủi ro cao nhất, nên quản lý tiền cho vay là một trong những hoạt động quan trọng nhất trong quản lý tài sản NHTM.",
        wrongReasons: {
          "B": "Phân biệt với Câu 17: Câu 3 nói về 'một trong những hoạt động quan trọng nhất trong quản lý tài sản' (Đúng), còn Câu 17 nói 'vấn đề quan tâm hàng đầu trong hoạt động NHTM' là quản lý thanh khoản."
        },
        tip: "Trong quản lý TÀI SẢN: quản lý cho vay là cực kỳ quan trọng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q004",
      chapter: 7,
      type: "tf",
      question: "Việc phát hành thêm cổ phiếu trên thị trường chứng khoán sẽ làm gia tăng áp lực trả nợ của các ngân hàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 4",
      explanation: {
        correctReason: "Sai. Phát hành thêm cổ phiếu làm tăng Vốn chủ sở hữu; ngân hàng không có nghĩa vụ hoàn trả vốn gốc cổ phần nên không làm tăng áp lực trả nợ (ngược lại còn tăng đệm vốn chống đỡ rủi ro).",
        wrongReasons: {
          "A": "Nhầm phát hành cổ phiếu (vốn CSH) với phát hành trái phiếu/đi vay (nợ phải trả)."
        },
        tip: "Phát hành cổ phiếu → VCSH ↑ → KHÔNG tăng áp lực trả nợ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q005",
      chapter: 7,
      type: "tf",
      question: "Tiền dự trữ vượt quá giúp các NHTM hạn chế chi phí khi có dòng tiền đột ngột rút ra",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 5",
      explanation: {
        correctReason: "Đúng. Dự trữ vượt mức là tài sản lỏng nhất, giúp ngân hàng đáp ứng ngay dòng tiền rút ra đột ngột mà không phải chịu các chi phí phát sinh như bán gấp chứng khoán, thu hồi khoản vay hay vay chiết khấu với lãi suất cao.",
        wrongReasons: {
          "B": "Đây chính là chức năng bảo hiểm thanh khoản của dự trữ vượt mức."
        },
        tip: "Dự trữ vượt mức = tấm đệm giảm chi phí khi bị rút tiền đột ngột."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q006",
      chapter: 7,
      type: "tf",
      question: "Vốn chủ sở hữu của NHTM sẽ tăng lên khi NHTM gia tăng việc phát hành chứng chỉ tiền gửi trên thị trường tài chính",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 6",
      explanation: {
        correctReason: "Sai. Phát hành chứng chỉ tiền gửi (CD) là huy động vốn vay (nợ phải trả), KHÔNG làm tăng vốn chủ sở hữu của NHTM.",
        wrongReasons: {
          "A": "Chứng chỉ tiền gửi là công cụ nợ, không phải cổ phiếu."
        },
        tip: "Phát hành CD = Tăng Nợ phải trả, VCSH không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q007",
      chapter: 7,
      type: "tf",
      question: "Một trong những điểm khác biệt giữa NHTM và các tổ chức tài chính trung gian phi ngân hàng là chức năng tạo tiền gửi",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 7",
      explanation: {
        correctReason: "Đúng. NHTM được phép nhận tiền gửi thanh toán và cho vay, qua đó có khả năng tạo tiền gửi (mở rộng tiền gửi) cho cả hệ thống — đây là điểm khác biệt căn bản so với các trung gian tài chính phi ngân hàng.",
        wrongReasons: {
          "B": "Các tổ chức phi ngân hàng (bảo hiểm, quỹ đầu tư, công ty tài chính) không có chức năng tạo tiền gửi."
        },
        tip: "Đặc quyền của NHTM so với phi ngân hàng = Chức năng tạo tiền gửi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q008",
      chapter: 7,
      type: "tf",
      question: "Vốn chủ sở hữu của NHTM chính là nguồn vốn được ghi trong điều lệ ban đầu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 8",
      explanation: {
        correctReason: "Sai. Vốn chủ sở hữu của NHTM không chỉ gồm vốn điều lệ ban đầu mà còn bao gồm vốn góp bổ sung, thặng dư vốn cổ phần, các quỹ dự trữ và lợi nhuận chưa phân phối.",
        wrongReasons: {
          "A": "Đồng nhất Vốn chủ sở hữu với Vốn điều lệ ban đầu là thiếu."
        },
        tip: "VCSH NHTM > Vốn điều lệ ban đầu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q009",
      chapter: 7,
      type: "tf",
      question: "Giả sử các yếu tố khác không thay đổi, dự trữ của NHTM tăng lên khi ngân hàng rút tiền gửi từ NHTW để làm dự trữ tại ngân hàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 9",
      explanation: {
        correctReason: "Sai. Dự trữ của NHTM gồm tiền gửi tại NHTW cộng với tiền mặt trong két. Rút tiền gửi từ NHTW về két chỉ chuyển từ dạng dự trữ này sang dạng dự trữ khác nên tổng dự trữ KHÔNG ĐỔI.",
        wrongReasons: {
          "A": "Quên rằng tiền gửi tại NHTW đã là một bộ phận của tổng dự trữ NHTM."
        },
        tip: "Dự trữ NHTM = Tiền tại két + Tiền gửi tại NHTW → Chuyển qua lại không đổi tổng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q010",
      chapter: 7,
      type: "tf",
      question: "Giả sử các yếu tố khác không thay đổi, NHTM lấy tiền mặt trong két để gửi vào NHTW thì dự trữ của NHTM giảm xuống",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 10",
      explanation: {
        correctReason: "Sai. Lấy tiền mặt trong két gửi vào NHTW chỉ chuyển đổi hình thức giữa hai bộ phận cấu thành dự trữ; tổng dự trữ của NHTM KHÔNG thay đổi.",
        wrongReasons: {
          "A": "Cả tiền mặt trong két và tiền gửi tại NHTW đều được tính vào dự trữ của NHTM."
        },
        tip: "Két ↔ NHTW: Tổng dự trữ luôn KHÔNG đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q011",
      chapter: 7,
      type: "tf",
      question: "Vốn chủ sở hữu của NHTM bao gồm vốn điều lệ và vốn pháp định",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 11",
      explanation: {
        correctReason: "Sai. Vốn pháp định chỉ là mức vốn tối thiểu pháp luật yêu cầu để thành lập ngân hàng, không phải một bộ phận cộng thêm vào vốn chủ sở hữu. Vốn chủ sở hữu gồm vốn điều lệ, thặng dư vốn, các quỹ và lợi nhuận giữ lại.",
        wrongReasons: {
          "A": "Hiểu nhầm vốn pháp định là một khoản mục kế toán riêng bên cạnh vốn điều lệ."
        },
        tip: "Vốn pháp định = ngưỡng sàn pháp luật, KHÔNG phải khoản mục cộng thêm vào VCSH."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q012",
      chapter: 7,
      type: "tf",
      question: "Tỷ lệ dự trữ vượt quá của NHTM luôn ở mức 10%",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 12",
      explanation: {
        correctReason: "Sai. Tỷ lệ dự trữ vượt mức do từng ngân hàng tự quyết định tùy theo nhu cầu thanh khoản và điều kiện kinh doanh, không cố định ở mức 10%.",
        wrongReasons: {
          "A": "Không có quy định nào ấn định dự trữ vượt mức ở 10%."
        },
        tip: "Dự trữ vượt mức = tùy điều kiện từng ngân hàng, không cố định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q013",
      chapter: 7,
      type: "tf",
      question: "Điều kiện quan trọng nhất để NHTM quyết định cho vay là tài sản đảm bảo",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 13",
      explanation: {
        correctReason: "Sai. Điều kiện quan trọng nhất để NHTM quyết định cho vay là KHẢ NĂNG TRẢ NỢ của khách hàng (phương án sử dụng vốn khả thi, dòng tiền/nguồn trả nợ). Tài sản bảo đảm chỉ là nguồn trả nợ thứ hai (dự phòng).",
        wrongReasons: {
          "A": "Đặt sai vị trí của tài sản bảo đảm lên trên khả năng trả nợ."
        },
        tip: "Cho vay: Số 1 = Khả năng trả nợ; Tài sản bảo đảm chỉ là nguồn thu hồi thứ hai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q014",
      chapter: 7,
      type: "tf",
      question: "Lãi suất thị trường tăng lên thường làm xấu đi bảng cân đối kế toán của các NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 14",
      explanation: {
        correctReason: "Đúng. NHTM thường có nguồn vốn nhạy cảm với lãi suất nhiều hơn tài sản nhạy cảm với lãi suất (huy động ngắn hạn, cho vay dài hạn), nên khi lãi suất tăng thì chi phí vốn tăng nhanh hơn thu nhập lãi, đồng thời giá trị thị trường của tài sản tài chính giảm.",
        wrongReasons: {
          "B": "Lãi suất tăng không tự động có lợi cho NHTM mà thường làm giảm thu nhập ròng và giá trị tài sản."
        },
        tip: "NHTM vay ngắn – cho vay dài → Lãi suất tăng thường làm xấu bảng CĐKT."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q015",
      chapter: 7,
      type: "tf",
      question: "Dự trữ bắt buộc nhằm mục đích đảm bảo tính thanh khoản của NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 15",
      explanation: {
        correctReason: "Sai (theo đáp án file gốc). Theo giáo trình, dự trữ bắt buộc chủ yếu là công cụ để NHTW điều tiết lượng tiền cung ứng và bảo đảm an toàn chung hệ thống ngân hàng; việc bảo đảm khả năng thanh khoản, chi trả thường xuyên của NHTM là mục đích của dự trữ vượt mức.",
        wrongReasons: {
          "A": "File đáp án coi đảm bảo thanh khoản thường xuyên là vai trò của dự trữ vượt mức, còn DTBB là công cụ kiểm soát cung tiền của NHTW."
        },
        tip: "Đề NEU phân biệt: DTBB = kiểm soát cung tiền (công cụ NHTW); Dự trữ vượt mức = đảm bảo thanh khoản NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "Cần đối chiếu với Slide Tr. 62 (Chương 8): Slide có nêu một trong các mục đích ban đầu của DTBB là bảo đảm khả năng thanh khoản/an toàn hệ thống, trong khi file Tóm tắt (Tr. 9) và đáp án Câu 15 Chương 7 chọn B (Sai) vì nhấn mạnh DTBB nhằm kiểm soát tạo tiền/cung tiền, còn bảo đảm thanh khoản của NHTM là dự trữ vượt mức. Giữ nguyên đáp án B theo file gốc."
    },
    {
      id: "c7-q016",
      chapter: 7,
      type: "tf",
      question: "Tỷ lệ dự trữ bắt buộc do NHTW quy định được tính trên tổng nguồn vốn của các NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 16",
      explanation: {
        correctReason: "Sai. Tỷ lệ dự trữ bắt buộc được tính trên SỐ DƯ TIỀN GỬI (các loại tiền gửi thuộc diện phải dự trữ), không tính trên tổng nguồn vốn (vốn CSH và nhiều khoản vay không phải trích DTBB).",
        wrongReasons: {
          "A": "Tổng nguồn vốn rộng hơn nhiều so với số dư tiền gửi phải dự trữ."
        },
        tip: "DTBB tính trên SỐ DƯ TIỀN GỬI, không phải tổng nguồn vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q017",
      chapter: 7,
      type: "tf",
      question: "Trong hoạt động của NHTM, vấn đề các nhà quản lý quan tâm hàng đầu là quản lý các món vay",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 17",
      explanation: {
        correctReason: "Sai. Trong hoạt động quản trị ngân hàng, vấn đề được quan tâm HÀNG ĐẦU là QUẢN LÝ THANH KHOẢN (bảo đảm đủ tiền đáp ứng nhu cầu rút tiền), bên cạnh quản lý tài sản, nguồn vốn và vốn chủ sở hữu.",
        wrongReasons: {
          "A": "Quản lý cho vay rất quan trọng trong quản lý tài sản, nhưng quản lý thanh khoản mới là quan tâm hàng đầu để tránh đổ vỡ tức thì."
        },
        tip: "Quan tâm HÀNG ĐẦU của NHTM = Quản lý thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q018",
      chapter: 7,
      type: "tf",
      question: "Dự trữ vượt mức là số tiền mà NHTM phải gửi tại NHTW",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 18",
      explanation: {
        correctReason: "Sai. Số tiền NHTM bắt buộc phải gửi tại NHTW theo tỷ lệ luật định là DỰ TRỮ BẮT BUỘC. Dự trữ vượt mức là phần dự trữ tự nguyện vượt trên mức bắt buộc do ngân hàng tự quyết định giữ.",
        wrongReasons: {
          "A": "Nhầm định nghĩa dự trữ bắt buộc với dự trữ vượt mức."
        },
        tip: "Bắt buộc gửi tại NHTW = Dự trữ bắt buộc; Tự nguyện giữ thêm = Dự trữ vượt mức."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q019",
      chapter: 7,
      type: "mcq",
      question: "Lý do khiến cho sự phá sản NHTM được coi là nghiêm trọng đối với nền kinh tế là:",
      options: [
        { key: "A", text: "Một ngân hàng phá sản sẽ gây nên mối lo sợ về sự phá sản của hàng loạt các ngân hàng khác" },
        { key: "B", text: "Các cuộc phá sản ngân hàng làm giảm lượng tiền cung ứng trong nền kinh tế" },
        { key: "C", text: "Một số lượng nhất định các doanh nghiệp và công chúng bị thiệt hại" },
        { key: "D", text: "Tất cả các ý trên đều sai" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 19",
      explanation: {
        correctReason: "Sự phá sản của một ngân hàng dễ kích hoạt tâm lý hoảng loạn khiến người gửi tiền rút tiền ồ ạt ở các ngân hàng khác (hiệu ứng lây lan – domino), gây nguy cơ phá sản hàng loạt hệ thống ngân hàng.",
        wrongReasons: {
          "B": "Là hệ quả phụ, không phải lý do đặc thù cốt lõi nhất theo giáo trình.",
          "C": "Mọi doanh nghiệp lớn phá sản đều gây thiệt hại cho một nhóm đối tác; đặc thù của NHTM là tính lây lan hệ thống (A).",
          "D": "Sai vì A đúng."
        },
        tip: "Phá sản NHTM nghiêm trọng nhất vì hiệu ứng LÂY LAN hàng loạt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q020",
      chapter: 7,
      type: "mcq",
      question: "NHTM hiện đại được quan niệm là:",
      options: [
        { key: "A", text: "công ty cổ phần thật sự lớn" },
        { key: "B", text: "công ty đa quốc gia thuộc sở hữu Nhà nước" },
        { key: "C", text: "một Tổng công ty đặc biệt được chuyên môn hoá vào hoạt động kinh doanh tín dụng" },
        { key: "D", text: "một loại hình trung gian tài chính" }
      ],
      correct: ["D"],
      source: "Chương 7 (PDF Ch.8) – Câu 20",
      explanation: {
        correctReason: "NHTM hiện đại được quan niệm là một loại hình trung gian tài chính (thực hiện huy động tiền gửi, cho vay và cung cấp đa dạng dịch vụ tài chính).",
        wrongReasons: {
          "A": "Không phải mọi NHTM đều là công ty cổ phần quy mô lớn.",
          "B": "NHTM không nhất thiết là công ty đa quốc gia hay thuộc sở hữu Nhà nước.",
          "C": "NHTM hiện đại cung cấp rất nhiều dịch vụ tài chính ngoài tín dụng thuần túy."
        },
        tip: "NHTM hiện đại = Một loại hình trung gian tài chính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q021",
      chapter: 7,
      type: "mcq",
      question: "Tỷ lệ dự trữ bắt buộc đối với các NHTM được tính",
      options: [
        { key: "A", text: "bằng tỷ lệ % số dư tiền gửi của NHTM" },
        { key: "B", text: "bằng tỷ lệ % Nguồn vốn" },
        { key: "C", text: "bằng tỷ lệ % Doanh số cho vay" },
        { key: "D", text: "bằng tỷ lệ % Tiền gửi không kỳ hạn" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 21",
      explanation: {
        correctReason: "Tỷ lệ dự trữ bắt buộc được tính bằng tỷ lệ % trên số dư tiền gửi (các loại tiền gửi phải dự trữ) của NHTM.",
        wrongReasons: {
          "B": "Không tính trên tổng nguồn vốn.",
          "C": "Không tính trên doanh số cho vay.",
          "D": "Không chỉ tính trên tiền gửi không kỳ hạn (tùy quy định từng nước có thể áp dụng cho cả tiền gửi có kỳ hạn)."
        },
        tip: "DTBB = % số dư tiền gửi của NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q022",
      chapter: 7,
      type: "mcq",
      question: "Câu nào sau đây là sai?",
      options: [
        { key: "A", text: "Tiền gửi thanh toán có chi phí huy động thấp nhất" },
        { key: "B", text: "Tiền gửi thanh toán là nguồn huy động vốn quan trọng nhất của NHTM" },
        { key: "C", text: "Tiền gửi thanh toán có thể được rút ra theo yêu cầu của người gửi tiền" },
        { key: "D", text: "Cả 3 câu trên" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 22",
      explanation: {
        correctReason: "Mệnh đề B SAI: tiền gửi phi giao dịch (tiền gửi tiết kiệm, tiền gửi có kỳ hạn — thường chiếm > 50% tổng nguồn vốn) mới là nguồn vốn huy động quan trọng nhất của NHTM, không phải tiền gửi thanh toán.",
        wrongReasons: {
          "A": "Đúng vì tiền gửi thanh toán (không kỳ hạn) có lãi suất rất thấp.",
          "C": "Đúng vì đặc trưng của tiền gửi thanh toán là rút theo yêu cầu bất cứ lúc nào.",
          "D": "Sai vì A và C đúng."
        },
        tip: "Rẻ nhất + khó quản lý nhất = Tiền gửi thanh toán; Quan trọng nhất (>50%) = Tiền gửi phi giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q023",
      chapter: 7,
      type: "mcq",
      question: "Khoản mục nào nằm bên nguồn vốn trong bảng cân đối của NHTM?",
      options: [
        { key: "A", text: "Dự trữ" },
        { key: "B", text: "Tiền gửi thanh toán" },
        { key: "C", text: "Cho vay" },
        { key: "D", text: "Tiền gửi tại ngân hàng khác" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 23",
      explanation: {
        correctReason: "Tiền gửi thanh toán của khách hàng là khoản NHTM huy động (nợ phải trả khách hàng) nên nằm bên NGUỒN VỐN.",
        wrongReasons: {
          "A": "Dự trữ nằm bên Tài sản.",
          "C": "Cho vay nằm bên Tài sản.",
          "D": "Tiền gửi tại ngân hàng khác (NHTM đi gửi) nằm bên Tài sản."
        },
        tip: "Khách gửi vào NH = Nguồn vốn (Nợ); NH đem đi gửi/cho vay = Tài sản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q024",
      chapter: 7,
      type: "mcq",
      question: "Các NHTM nhất thiết phải có tỷ lệ dự trữ vượt quá ở mức:",
      options: [
        { key: "A", text: "8% trên tổng tài sản" },
        { key: "B", text: "40% trên tổng nguồn vốn" },
        { key: "C", text: "10% trên tổng nguồn vốn" },
        { key: "D", text: "tuỳ theo các điều kiện kinh doanh từng ngân hàng" }
      ],
      correct: ["D"],
      source: "Chương 7 (PDF Ch.8) – Câu 24",
      explanation: {
        correctReason: "Không có một tỷ lệ dự trữ vượt mức cố định bắt buộc nào; mức dự trữ vượt mức do từng ngân hàng tự quyết định tùy theo điều kiện kinh doanh và nhu cầu thanh khoản.",
        wrongReasons: {
          "A": "8% là chuẩn tỷ lệ an toàn vốn tối thiểu (CAR theo Basel), không phải dự trữ vượt mức.",
          "B": "Không có quy định mức 40%.",
          "C": "Không có quy định mức 10%."
        },
        tip: "Dự trữ vượt mức = tùy điều kiện kinh doanh từng ngân hàng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q025",
      chapter: 7,
      type: "mcq",
      question: "Sự khác nhau căn bản giữa một NHTM và một công ty bảo hiểm là:",
      options: [
        { key: "A", text: "NHTM không được thu phí của khách hàng" },
        { key: "B", text: "NHTM được phép nhận tiền gửi và cho vay bằng tiền, trên cơ sở đó có thể tạo tiền gửi, tăng khả năng cho vay của cả hệ thống" },
        { key: "C", text: "NHTM không được phép dùng tiền gửi của khách hàng để đầu tư trung dài hạn, trừ trường hợp đầu tư trực tiếp vào các doanh nghiệp" },
        { key: "D", text: "NHTM không được phép tham gia hoạt động kinh doanh trên thị trường chứng khoán" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 25",
      explanation: {
        correctReason: "Khác biệt căn bản nhất là NHTM được nhận tiền gửi và cho vay bằng tiền, nhờ đó có chức năng tạo tiền gửi, mở rộng khả năng cho vay của cả hệ thống — điều mà công ty bảo hiểm không có.",
        wrongReasons: {
          "A": "Sai vì NHTM vẫn thu phí dịch vụ (chuyển tiền, thẻ, bảo lãnh...).",
          "C": "Sai vì NHTM vẫn cho vay trung dài hạn và bị hạn chế đầu tư trực tiếp vào doanh nghiệp.",
          "D": "Sai vì NHTM vẫn đầu tư/giao dịch trái phiếu, tín phiếu trên thị trường chứng khoán."
        },
        tip: "Khác biệt căn bản NHTM vs Công ty bảo hiểm = Nhận tiền gửi, cho vay & TẠO TIỀN GỬI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q026",
      chapter: 7,
      type: "mcq",
      question: "Khoản mục nào sau đây là tài sản của NHTM?",
      options: [
        { key: "A", text: "Toà nhà được sở hữu bởi ngân hàng" },
        { key: "B", text: "Khoản vay chiết khấu" },
        { key: "C", text: "Chứng chỉ tiền gửi do ngân hàng phát hành" },
        { key: "D", text: "Tài khoản thanh toán của khách hàng" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 26",
      explanation: {
        correctReason: "Tòa nhà thuộc sở hữu của ngân hàng là tài sản cố định, nằm bên TÀI SẢN của NHTM.",
        wrongReasons: {
          "B": "Khoản vay chiết khấu (vay NHTW) là nợ phải trả (nguồn vốn).",
          "C": "Chứng chỉ tiền gửi phát hành là nợ phải trả (nguồn vốn).",
          "D": "Tài khoản thanh toán của khách hàng là nợ phải trả (nguồn vốn)."
        },
        tip: "Tòa nhà sở hữu = Tài sản; Vay chiết khấu, CD, Tiền gửi KH = Nguồn vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q027",
      chapter: 7,
      type: "mcq",
      question: "Khi khách hàng đến Vietinbank để mở tài khoản bằng 1 tờ séc 100 triệu phát hành ở Vietcombank, khi đó:",
      options: [
        { key: "A", text: "Nguồn vốn của Vietcombank giảm 100 triệu" },
        { key: "B", text: "Dự trữ của Vietcombank tăng 100 triệu" },
        { key: "C", text: "Nguồn vốn của Vietinbank giảm 100 triệu" },
        { key: "D", text: "Tài sản của Vietinbank giảm 100 triệu" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 27",
      explanation: {
        correctReason: "Vietinbank thu tiền tờ séc 100 triệu từ Vietcombank: tiền gửi khách hàng (nguồn vốn) và dự trữ của Vietcombank cùng GIẢM 100 triệu; ngược lại tiền gửi (nguồn vốn) và dự trữ (tài sản) của Vietinbank cùng TĂNG 100 triệu.",
        wrongReasons: {
          "B": "Dự trữ của Vietcombank GIẢM 100 triệu, không tăng.",
          "C": "Nguồn vốn của Vietinbank TĂNG 100 triệu, không giảm.",
          "D": "Tài sản (dự trữ) của Vietinbank TĂNG 100 triệu, không giảm."
        },
        tip: "Tiền chảy từ Vietcombank → Vietinbank: Vietcombank (−100tr Nguồn vốn & Dự trữ); Vietinbank (+100tr)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q028",
      chapter: 7,
      type: "multi",
      question: "Nếu có 1,000,000 đồng được gửi vào NHTM, tỷ lệ DTBB là 20%, và NHTM không giữ dự trữ vượt mức mà cho vay hết, khi đó bảng cân đối kế toán cuối cùng của NHTM sẽ là:",
      options: [
        { key: "A", text: "Tài sản tăng 1,000,000 đồng" },
        { key: "B", text: "Nguồn vốn của ngân hàng tăng 1,000,000 đồng" },
        { key: "C", text: "Dự trữ tăng 200,000 đồng" },
        { key: "D", text: "Nguồn vốn tăng 200,000 đồng" }
      ],
      correct: ["A", "B", "C"],
      source: "Chương 7 (PDF Ch.8) – Câu 28 (Chọn nhiều đáp án: A, B, C)",
      explanation: {
        correctReason: "Khi nhận 1.000.000đ tiền gửi: Nguồn vốn (tiền gửi) tăng 1.000.000đ (B đúng); bên Tài sản gồm Dự trữ bắt buộc $20\\% \\times 1.000.000 = 200.000$đ (C đúng) và Cho vay tăng 800.000đ → Tổng Tài sản tăng 1.000.000đ (A đúng).",
        wrongReasons: {
          "D": "Nguồn vốn tăng đủ 1.000.000đ (bằng khoản tiền gửi nhận được), không phải 200.000đ."
        },
        tip: "Câu chọn nhiều đáp án duy nhất của Chương 7: A, B, C đều đúng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q029",
      chapter: 7,
      type: "mcq",
      question: "Nguồn dự trữ thứ cấp của NHTM bao gồm:",
      options: [
        { key: "A", text: "Tiền gửi tại NHTW" },
        { key: "B", text: "Tiền gửi tại ngân hàng lớn khác" },
        { key: "C", text: "Chứng khoán Chính phủ ngắn hạn" },
        { key: "D", text: "Chứng khoán chính quyền địa phương" }
      ],
      correct: ["C"],
      source: "Chương 7 (PDF Ch.8) – Câu 29",
      explanation: {
        correctReason: "Dự trữ thứ cấp gồm các tài sản tài chính có tính thanh khoản cao và sinh lời như chứng khoán Chính phủ ngắn hạn (tín phiếu kho bạc).",
        wrongReasons: {
          "A": "Tiền gửi tại NHTW thuộc dự trữ sơ cấp.",
          "B": "Tiền gửi tại ngân hàng khác thuộc dự trữ sơ cấp.",
          "D": "Chứng khoán chính quyền địa phương thường là dài hạn và thanh khoản thấp hơn nhiều."
        },
        tip: "Dự trữ thứ cấp = Chứng khoán Chính phủ ngắn hạn (Tín phiếu kho bạc)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q030",
      chapter: 7,
      type: "mcq",
      question: "Các khoản NHTM vay từ NHTW được gọi là ............ và nằm bên ............ trong bảng cân đối kế toán của NHTM.",
      options: [
        { key: "A", text: "Các khoản vay chiết khấu; tài sản" },
        { key: "B", text: "Các khoản vay chiết khấu; nguồn vốn" },
        { key: "C", text: "Các khoản vay liên ngân hàng; tài sản" },
        { key: "D", text: "Các khoản vay liên ngân hàng; nguồn vốn" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 30",
      explanation: {
        correctReason: "Các khoản NHTM vay từ NHTW được gọi là 'các khoản vay chiết khấu' (discount loans) và vì là nợ phải trả nên nằm bên NGUỒN VỐN trong bảng cân đối kế toán của NHTM.",
        wrongReasons: {
          "A": "Sai bên (khoản đi vay là nợ phải trả, nằm bên nguồn vốn, không phải tài sản).",
          "C": "Sai cả tên gọi lẫn bên hạch toán.",
          "D": "Vay liên ngân hàng là vay từ các NHTM khác, không phải vay từ NHTW."
        },
        tip: "Vay NHTW = Khoản vay chiết khấu → bên Nguồn vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q031",
      chapter: 7,
      type: "mcq",
      question: "Khi 1 triệu USD được gửi tại NHTM, tỷ lệ dự trữ bắt buộc là 20% và NHTM chọn không giữ bất kỳ khoản dự trữ vượt mức nào mà thay vào đó sẽ cho vay. Bảng cân đối kế toán của NHTM sẽ thay đổi như sau:",
      options: [
        { key: "A", text: "Tài sản tại ngân hàng tăng thêm 800.000 USD" },
        { key: "B", text: "Nợ phải trả của ngân hàng tăng thêm 1.000.000 USD" },
        { key: "C", text: "Nợ phải trả của ngân hàng tăng thêm 800.000 USD" },
        { key: "D", text: "Dự trữ tăng thêm 160.000 USD" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 31",
      explanation: {
        correctReason: "Khi nhận 1.000.000 USD tiền gửi: Nợ phải trả (tiền gửi) tăng 1.000.000 USD (B đúng); bên Tài sản gồm Dự trữ tăng 200.000 USD và Cho vay tăng 800.000 USD → Tổng tài sản tăng 1.000.000 USD.",
        wrongReasons: {
          "A": "Tổng tài sản tăng 1.000.000 USD (chỉ riêng cho vay tăng 800.000 USD).",
          "C": "Nợ phải trả tăng đủ 1.000.000 USD.",
          "D": "Dự trữ tăng $20\\% \\times 1.000.000 = 200.000$ USD, không phải 160.000 USD."
        },
        tip: "Nhận 1tr USD: Nợ phải trả +1tr, Tổng Tài sản +1tr (Dự trữ +200k, Cho vay +800k)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q032",
      chapter: 7,
      type: "mcq",
      question: "Với tỷ lệ dự trữ bắt buộc là 10%, khoản tiền gửi 100 USD vào NHTM ABC có nghĩa là số tiền tối đa mà NHTM ABC có thể cho vay là",
      options: [
        { key: "A", text: "90 USD" },
        { key: "B", text: "100 USD" },
        { key: "C", text: "10 USD" },
        { key: "D", text: "110 USD" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 32",
      explanation: {
        correctReason: "Dự trữ bắt buộc $= 10\\% \\times 100 = 10$ USD, nên số tiền tối đa mà NHTM ABC có thể cho vay là $100 - 10 = 90$ USD.",
        wrongReasons: {
          "B": "Phải giữ lại 10% DTBB nên không thể cho vay cả 100 USD.",
          "C": "10 USD là số tiền dự trữ bắt buộc, không phải số tiền cho vay.",
          "D": "Một ngân hàng đơn lẻ không thể cho vay vượt số tiền gửi nhận vào."
        },
        tip: "Cho vay tối đa của 1 NHTM đơn lẻ = Tiền gửi × (1 − r_d)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q033",
      chapter: 7,
      type: "mcq",
      question: "Một NHTM có 100.000 USD tiền gửi giao dịch, tỷ lệ dự trữ bắt buộc là 20% và ngân hàng đang giữ 40.000 USD dự trữ. Số tiền gửi giao dịch tối đa có thể rút ra mà không làm thay đổi bảng cân đối kế toán là:",
      options: [
        { key: "A", text: "30.000 USD" },
        { key: "B", text: "25.000 USD" },
        { key: "C", text: "20.000 USD" },
        { key: "D", text: "10.000 USD" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 33",
      explanation: {
        correctReason: "Gọi số tiền gửi bị rút là $X$. Sau khi rút, dự trữ còn $40.000 - X$ phải đáp ứng đủ DTBB của số dư tiền gửi còn lại $20\\%(100.000 - X)$:\n$$40.000 - X \\ge 20.000 - 0{,}2X \\iff 20.000 \\ge 0{,}8X \\iff X \\le 25.000\\text{ USD}$$",
        wrongReasons: {
          "A": "Rút 30.000 thì dự trữ còn 10.000 < 20% × 70.000 = 14.000 (thiếu DTBB).",
          "C": "20.000 là dự trữ vượt mức ban đầu, nhưng khi rút tiền thì DTBB yêu cầu cũng giảm theo nên rút được nhiều hơn 20.000.",
          "D": "Chưa phải mức tối đa."
        },
        tip: "Rút tối đa $X = \\frac{\\text{Dự trữ vượt mức}}{1 - r_d} = \\frac{20.000}{0{,}8} = 25.000$ USD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q034",
      chapter: 7,
      type: "mcq",
      question: "Nguồn vốn khó quản lý nhất trong NHTM là:",
      options: [
        { key: "A", text: "Nguồn vốn chủ sở hữu" },
        { key: "B", text: "Nguồn vốn vay NHTW" },
        { key: "C", text: "Nguồn vốn từ tiền gửi phi giao dịch" },
        { key: "D", text: "Nguồn vốn từ tiền gửi giao dịch" }
      ],
      correct: ["D"],
      source: "Chương 7 (PDF Ch.8) – Câu 34",
      explanation: {
        correctReason: "Tiền gửi giao dịch (thanh toán) có thể bị khách hàng rút ra hoặc chuyển khoản bất cứ lúc nào, biến động lớn và khó dự đoán nên là nguồn vốn khó quản lý nhất của NHTM.",
        wrongReasons: {
          "A": "VCSH ổn định nhất.",
          "B": "Vay NHTW có kỳ hạn và lịch trả nợ xác định trước.",
          "C": "Tiền gửi phi giao dịch (có kỳ hạn) ổn định và dễ dự đoán hơn nhiều."
        },
        tip: "Tiền gửi giao dịch = Rẻ nhất nhưng KHÓ QUẢN LÝ NHẤT."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q035",
      chapter: 7,
      type: "mcq",
      question: "Dự trữ thứ cấp (dự trữ cấp 2) trong bảng cân đối rút gọn của NHTM là:",
      options: [
        { key: "A", text: "Vàng và đá quý" },
        { key: "B", text: "Dự trữ vượt mức" },
        { key: "C", text: "Tiền gửi tại các NHTM khác" },
        { key: "D", text: "Tín phiếu kho bạc" }
      ],
      correct: ["D"],
      source: "Chương 7 (PDF Ch.8) – Câu 35",
      explanation: {
        correctReason: "Dự trữ thứ cấp (cấp 2) là các chứng khoán ngắn hạn của Chính phủ có tính thanh khoản rất cao như Tín phiếu kho bạc.",
        wrongReasons: {
          "A": "Không phải cấu phần dự trữ thứ cấp tiêu chuẩn.",
          "B": "Dự trữ vượt mức thuộc dự trữ sơ cấp.",
          "C": "Tiền gửi tại các NHTM khác thuộc dự trữ sơ cấp."
        },
        tip: "Dự trữ thứ cấp = Tín phiếu kho bạc."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q036",
      chapter: 7,
      type: "mcq",
      question: "Điều nào sau đây là sai khi nói về các khoản cho vay:",
      options: [
        { key: "A", text: "Các khoản cho vay chiếm tỷ trọng lớn nhất trong tổng tài sản của các NHTM." },
        { key: "B", text: "Các khoản cho vay của NHTM có tính thanh khoản cao." },
        { key: "C", text: "Các khoản cho vay mang lại lợi nhuận lớn cho NHTM" },
        { key: "D", text: "Các khoản cho vay tiềm ẩn nhiều rủi ro" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 36",
      explanation: {
        correctReason: "Mệnh đề B SAI: các khoản cho vay của NHTM có tính thanh khoản THẤP (khó chuyển đổi nhanh thành tiền mặt trước ngày đáo hạn).",
        wrongReasons: {
          "A": "Đúng (cho vay chiếm tỷ trọng lớn nhất trong tổng tài sản NHTM).",
          "C": "Đúng (cho vay mang lại thu nhập lãi chủ yếu).",
          "D": "Đúng (cho vay tiềm ẩn rủi ro tín dụng/vỡ nợ cao)."
        },
        tip: "Khoản cho vay: Tỷ trọng lớn nhất + Lợi nhuận cao + Nhiều rủi ro + Thanh khoản THẤP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q037",
      chapter: 7,
      type: "mcq",
      question: "Mối quan ngại của các ngân hàng về sự kết hợp tối ưu giữa dự trữ vượt mức, dự trữ thứ cấp, vay từ Cục Dự trữ Liên bang (Fed) và vay từ các ngân hàng khác để đối phó với dòng tiền gửi bị rút ra là một ví dụ về:",
      options: [
        { key: "A", text: "Quản lý nợ" },
        { key: "B", text: "Quản lý thanh khoản" },
        { key: "C", text: "Quản lý rủi ro lãi suất" },
        { key: "D", text: "Quản lý rủi ro tín dụng" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 37",
      explanation: {
        correctReason: "Lựa chọn kết hợp tối ưu giữa dự trữ vượt mức, bán dự trữ thứ cấp, vay NHTW (Fed) và vay liên ngân hàng để đối phó dòng tiền gửi bị rút ra chính là nội dung cốt lõi của Quản lý thanh khoản.",
        wrongReasons: {
          "A": "Quản lý nợ tập trung vào huy động nguồn vốn với chi phí thấp.",
          "C": "Quản lý rủi ro lãi suất tập trung vào chênh lệch kỳ hạn/nhạy cảm lãi suất.",
          "D": "Quản lý rủi ro tín dụng tập trung vào khả năng trả nợ của người vay."
        },
        tip: "Đối phó dòng tiền rút ra = Quản lý thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q038",
      chapter: 7,
      type: "mcq",
      question: "Chuyển đổi tài sản có thể được mô tả như sau:",
      options: [
        { key: "A", text: "Vay dài hạn và cho vay ngắn hạn" },
        { key: "B", text: "Vay ngắn hạn và cho vay dài hạn" },
        { key: "C", text: "Vay và cho vay ngắn hạn" },
        { key: "D", text: "Vay và cho vay dài hạn" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 38",
      explanation: {
        correctReason: "Chuyển đổi tài sản (asset transformation / chuyển hóa kỳ hạn) của ngân hàng là huy động (vay) ngắn hạn (như tiền gửi thanh toán/ngắn hạn) và cho vay dài hạn (như vay mua nhà, đầu tư dự án).",
        wrongReasons: {
          "A": "Ngược với hoạt động điển hình của NHTM.",
          "C": "Không có sự chuyển hóa kỳ hạn.",
          "D": "Không có sự chuyển hóa kỳ hạn."
        },
        tip: "Chuyển đổi tài sản của NHTM = Vay ngắn hạn, cho vay dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q039",
      chapter: 7,
      type: "mcq",
      question: "Để giảm thiểu các vấn đề rủi ro đạo đức, các ngân hàng đưa các điều khoản hạn chế vào hợp đồng cho vay. Để các điều khoản hạn chế này có hiệu lực, các ngân hàng cũng phải:",
      options: [
        { key: "A", text: "Giám sát và thực thi chúng" },
        { key: "B", text: "Sẵn sàng soạn thảo lại hợp đồng nếu người vay không tuân thủ các yêu cầu hạn chế" },
        { key: "C", text: "Tin tưởng người vay sẽ làm đúng" },
        { key: "D", text: "Sẵn sàng gia hạn thời hạn khi người vay cần thêm thời gian để tuân thủ yêu cầu" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 39",
      explanation: {
        correctReason: "Các điều khoản hạn chế trong hợp đồng tín dụng chỉ có tác dụng giảm rủi ro đạo đức khi ngân hàng chủ động GIÁM SÁT việc tuân thủ và THỰC THI (cưỡng chế) chúng khi có vi phạm.",
        wrongReasons: {
          "B": "Soạn thảo lại hợp đồng nới lỏng khi vi phạm sẽ làm trầm trọng thêm rủi ro đạo đức.",
          "C": "Chỉ tin tưởng mà không giám sát sẽ không ngăn được rủi ro đạo đức.",
          "D": "Tự động gia hạn không giúp ràng buộc kỷ luật người vay."
        },
        tip: "Điều khoản hạn chế đi kèm Giám sát và thực thi (Monitoring & Enforcement)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q040",
      chapter: 7,
      type: "mcq",
      question: "Thông qua ngân hàng đại lý, các ngân hàng lớn cung cấp dịch vụ cho các ngân hàng nhỏ, bao gồm:",
      options: [
        { key: "A", text: "Bảo lãnh vay vốn" },
        { key: "B", text: "Giao dịch ngoại hối" },
        { key: "C", text: "Phát hành cổ phiếu" },
        { key: "D", text: "Giảm nợ" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 40",
      explanation: {
        correctReason: "Thông qua quan hệ ngân hàng đại lý (correspondent banking), các ngân hàng lớn cung cấp cho ngân hàng nhỏ các dịch vụ như thanh toán bù trừ séc, giao dịch ngoại hối, mua bán chứng khoán...",
        wrongReasons: {
          "A": "Không phải dịch vụ đặc trưng của quan hệ ngân hàng đại lý.",
          "C": "Là nghiệp vụ của ngân hàng đầu tư/CTCK.",
          "D": "Không phải dịch vụ ngân hàng đại lý."
        },
        tip: "Ngân hàng đại lý: thanh toán, giao dịch ngoại hối, mua chứng khoán."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q041",
      chapter: 7,
      type: "mcq",
      question: "Nếu một ngân hàng có 200.000 đô la tiền gửi có thể phát séc, tỷ lệ dự trữ bắt buộc là 20%, và nắm giữ 80.000 đô la tiền dự trữ, thì dòng tiền rút ra tối đa mà ngân hàng có thể duy trì mà không làm thay đổi bảng cân đối kế toán là",
      options: [
        { key: "A", text: "50.000 đô la" },
        { key: "B", text: "40.000 đô la" },
        { key: "C", text: "30.000 đô la" },
        { key: "D", text: "25.000 đô la" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 41",
      explanation: {
        correctReason: "Dự trữ sau khi rút $X$ phải thỏa mãn:\n$$80.000 - X \\ge 20\\%(200.000 - X) \\iff 40.000 \\ge 0{,}8X \\iff X \\le 50.000\\text{ đô la}$$",
        wrongReasons: {
          "B": "40.000 chỉ là dự trữ vượt mức ban đầu ($80.000 - 40.000$), chưa tính phần DTBB giảm theo khi tiền gửi giảm.",
          "C": "Chưa phải mức tối đa.",
          "D": "Chưa phải mức tối đa."
        },
        tip: "Dự trữ vượt mức $= 40.000 \\implies X_{\\max} = \\frac{40.000}{1 - 0{,}2} = 50.000$ USD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q042",
      chapter: 7,
      type: "mcq",
      question: "Một ngân hàng sẽ muốn nắm giữ nhiều dự trữ vượt mức hơn (giả sử các yếu tố khác không đổi) khi:",
      options: [
        { key: "A", text: "Ngân hàng dự kiến sẽ có dòng tiền gửi vào trong tương lai gần" },
        { key: "B", text: "Phí môi giới khi bán trái phiếu tăng lên" },
        { key: "C", text: "Chi phí bán khoản vay giảm xuống" },
        { key: "D", text: "Lãi suất chiết khấu giảm xuống" }
      ],
      correct: ["B"],
      source: "Chương 7 (PDF Ch.8) – Câu 42",
      explanation: {
        correctReason: "Khi phí môi giới bán trái phiếu tăng lên, chi phí thanh lý dự trữ thứ cấp để bù đắp dòng tiền rút ra trở nên đắt đỏ hơn, nên ngân hàng muốn giữ NHIỀU dự trữ vượt mức hơn để tránh phải bán trái phiếu.",
        wrongReasons: {
          "A": "Dự kiến có dòng tiền vào thì ít lo thiếu thanh khoản → giữ ít dự trữ vượt mức hơn.",
          "C": "Chi phí bán khoản vay giảm giúp xoay xở thanh khoản rẻ hơn → giữ ít dự trữ vượt mức hơn.",
          "D": "Lãi suất chiết khấu giảm làm vay NHTW rẻ hơn → giữ ít dự trữ vượt mức hơn."
        },
        tip: "Chi phí xoay xở thanh khoản (bán trái phiếu, vay NHTW) ↑ → Giữ nhiều dự trữ vượt mức hơn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q043",
      chapter: 7,
      type: "mcq",
      question: "Vốn ngân hàng mang lại cả lợi ích và chi phí cho chủ sở hữu ngân hàng. Vốn ngân hàng cao hơn làm ............. khả năng phá sản, đồng thời làm ............. ROE đối với một mức ROA nhất định",
      options: [
        { key: "A", text: "Giảm; giảm" },
        { key: "B", text: "Tăng; tăng" },
        { key: "C", text: "Giảm; tăng" },
        { key: "D", text: "Tăng; giảm" }
      ],
      correct: ["A"],
      source: "Chương 7 (PDF Ch.8) – Câu 43",
      explanation: {
        correctReason: "Vốn ngân hàng cao hơn tạo đệm chống đỡ thua lỗ lớn hơn nên làm GIẢM khả năng phá sản; đồng thời làm giảm hệ số nhân vốn ($\\text{EM} = \\text{Tài sản} / \\text{VCSH}$), từ đó làm GIẢM $\\text{ROE} = \\text{ROA} \\times \\text{EM}$ với một mức ROA nhất định.",
        wrongReasons: {
          "B": "Sai cả hai vế.",
          "C": "Sai vế sau (vốn tăng làm giảm ROE chứ không tăng ROE).",
          "D": "Sai vế đầu (vốn tăng làm giảm khả năng phá sản)."
        },
        tip: "Vốn NH ↑ → Phá sản ↓, ROE ↓ (Giảm; giảm)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c7-q044",
      chapter: 7,
      type: "mcq",
      question: "Để ngăn ngừa rủi ro đạo đức, một ngân hàng muốn giám sát các hoạt động thanh toán bằng séc của các khách hàng vay thương mại, sẽ yêu cầu khách hàng vay phải:",
      options: [
        { key: "A", text: "Bổ nhiệm một cán bộ ngân hàng vào hội đồng quản trị của họ" },
        { key: "B", text: "Bổ nhiệm một cán bộ của doanh nghiệp vào hội đồng quản trị của ngân hàng" },
        { key: "C", text: "Duy trì số dư bù trừ trong tài khoản tại ngân hàng" },
        { key: "D", text: "Mua chứng chỉ tiền gửi (CD) của ngân hàng" }
      ],
      correct: ["C"],
      source: "Chương 7 (PDF Ch.8) – Câu 44",
      explanation: {
        correctReason: "Yêu cầu khách hàng vay duy trì số dư bù trừ (compensating balance) trong tài khoản thanh toán tại chính ngân hàng cho vay giúp ngân hàng dễ dàng theo dõi dòng tiền và hoạt động thanh toán séc của doanh nghiệp, qua đó phát hiện sớm dấu hiệu rủi ro đạo đức.",
        wrongReasons: {
          "A": "Không phải biện pháp phổ biến để giám sát thanh toán séc.",
          "B": "Vô lý (người vay không vào HĐQT ngân hàng để ngân hàng giám sát mình).",
          "D": "Mua CD là tiền gửi có kỳ hạn, không phản ánh hoạt động thanh toán séc hàng ngày."
        },
        tip: "Giám sát thanh toán séc khách hàng vay → Duy trì số dư bù trừ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
