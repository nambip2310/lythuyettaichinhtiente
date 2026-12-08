/**
 * DỮ LIỆU CHƯƠNG 6: THỊ TRƯỜNG TÀI CHÍNH
 * Nguồn: slide lttctt.pdf (Tr. 11–23), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 3–4),
 *        Chương 6_Thị trường tài chính.pdf (tiêu đề in "Chương 5" theo sách bài tập – 86 câu hỏi có giải chi tiết).
 * Lưu ý: Chương 6 (Thị trường tài chính) có mối liên hệ chặt chẽ với Chương 2 (Hệ thống tài chính) — trong file Tóm tắt 2023 hai chương được ghép chung để dễ hệ thống hóa.
 * Biến toàn cục: window.DATA_CH6
 */
window.DATA_CH6 = {
  id: 6,
  name: "Thị trường tài chính",
  note: "Lưu ý: Chương 6 có mối liên hệ chặt chẽ với Chương 2 (Hệ thống tài chính) về kênh dẫn vốn và công cụ tài chính. Gồm 6 mục lý thuyết đầy đủ từ Slide Tr. 11–23 & Tóm tắt Tr. 3–4, 16 flashcard và trọn bộ 86 câu trắc nghiệm.",
  keywords: [
    "Thị trường tài chính",
    "Thị trường tiền tệ",
    "Thị trường vốn",
    "Thị trường nợ & Thị trường vốn cổ phần",
    "Thị trường sơ cấp (cấp 1)",
    "Thị trường thứ cấp (cấp 2)",
    "Sở giao dịch (tập trung)",
    "Thị trường OTC (phi tập trung)",
    "Tín phiếu kho bạc",
    "Thương phiếu",
    "Chứng chỉ tiền gửi (CD)",
    "Hợp đồng mua lại (Repo)",
    "Cổ phiếu & Trái phiếu",
    "Thị trường phái sinh",
    "Thông tin bất cân xứng"
  ],
  theory: [
    {
      id: "c6-t01",
      title: "6.1. Tổng quan, Chức năng và Vai trò của Thị trường tài chính",
      source: "Slide Ch.6 (Tr. 11–13) · Tóm tắt 2023 (Tr. 3–4) · Liên hệ Chương 2",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm và Chức năng cơ bản của Thị trường tài chính",
          content: "Thị trường tài chính là nơi diễn ra quá trình luân chuyển vốn từ những người thừa vốn (tiết kiệm) sang những người cần vốn (đầu tư, chi tiêu) thông qua việc mua bán các công cụ tài chính (giấy tờ có giá, chứng khoán). Chức năng cơ bản nhất (duy nhất mang tính bản chất) của thị trường tài chính / thị trường chứng khoán là chuyển giao vốn, biến tiết kiệm thành đầu tư."
        },
        {
          type: "characteristics",
          label: "Vai trò và Giới hạn của Thị trường tài chính",
          items: [
            "Huy động vốn và phân bổ vốn hiệu quả, giúp tăng nguồn vốn dài hạn cho doanh nghiệp, giảm chi phí vốn và khuyến khích tiết kiệm.",
            "Giảm chi phí giao dịch, chi phí tìm kiếm và chi phí thông tin nhờ tập trung người mua – người bán và chuẩn hóa công cụ; góp phần giảm rủi ro thông tin (thông tin bất cân xứng) thông qua cơ chế minh bạch và công bố thông tin.",
            "Định giá tài sản và tạo tính thanh khoản cho các công cụ tài chính.",
            "Lưu ý quan trọng: Thị trường tài chính KHÔNG thể làm giảm rủi ro hệ thống (rủi ro thị trường) về 0 (đa dạng hóa chỉ loại bỏ được rủi ro phi hệ thống). Trên thực tế do thông tin bất cân xứng và chi phí giao dịch, giá tài sản không phải lúc nào cũng phản ánh đầy đủ và kịp thời mọi thông tin sẵn có.",
            "Quan hệ với hệ thống ngân hàng (liên hệ Chương 2): Hệ thống ngân hàng (kênh gián tiếp) và thị trường chứng khoán (kênh trực tiếp) tồn tại song song để bổ sung cho nhau, đáp ứng đầy đủ nhu cầu vốn và phù hợp với mức độ ưa chuộng rủi ro khác nhau của công chúng."
          ]
        }
      ]
    },
    {
      id: "c6-t02",
      title: "6.2. Phân loại Thị trường tài chính (5 tiêu chí chuẩn)",
      source: "Slide Ch.6 (Tr. 14–16) · Tóm tắt 2023 (Tr. 4)",
      blocks: [
        {
          type: "table",
          label: "Bảng phân loại Thị trường tài chính theo 5 tiêu chí",
          headers: ["Tiêu chí phân loại", "Phân nhóm 1", "Phân nhóm 2"],
          rows: [
            ["1. Thời hạn chuyển giao vốn", "Thị trường tiền tệ: Công cụ nợ ngắn hạn (dưới 1 năm: tín phiếu kho bạc, CD ngắn hạn, thương phiếu, hối phiếu ngân hàng chấp nhận, hợp đồng mua lại Repo...); rủi ro thấp hơn, thanh khoản cao.", "Thị trường vốn: Công cụ dài hạn (trên 1 năm hoặc vô thời hạn: cổ phiếu, trái phiếu dài hạn, khoản vay thế chấp/cầm cố...); rủi ro cao hơn nhưng thu nhập kỳ vọng cao hơn."],
            ["2. Tính chất công cụ tài chính", "Thị trường nợ: Mua bán công cụ nợ (trái phiếu, tín phiếu, vay thế chấp...); rủi ro thấp hơn.", "Thị trường vốn cổ phần: Mua bán cổ phiếu (cổ đông là người nhận thanh toán sau cùng); rủi ro cao hơn."],
            ["3. Quá trình phát hành và lưu thông", "Thị trường cấp 1 (Sơ cấp): Mua bán chứng khoán lần đầu mới phát hành (IPO), trực tiếp tạo vốn cho tổ chức phát hành (qua ngân hàng đầu tư/CTCK bảo lãnh); công chúng ít thông tin và cơ hội tham gia.", "Thị trường cấp 2 (Thứ cấp): Mua bán lại chứng khoán đã phát hành giữa các nhà đầu tư; KHÔNG tạo vốn trực tiếp cho DN nhưng quyết định tính thanh khoản và định giá chứng khoán."],
            ["4. Phương thức tổ chức", "Thị trường tập trung (Sở giao dịch — vd: HOSE, HNX): Có địa điểm giao dịch tập trung, khớp lệnh công khai, công bố thông tin chặt chẽ, minh bạch và thanh khoản cao hơn OTC.", "Thị trường phi tập trung (OTC): Không có địa điểm giao dịch tập trung, giao dịch qua mạng lưới nhà môi giới/tự doanh bằng cơ chế thương lượng trực tiếp; chủ yếu chứng khoán chưa đủ chuẩn niêm yết."],
            ["5. Mức độ can thiệp của Chính phủ", "Thị trường chính thức: Do Nhà nước quy định và giám sát chặt chẽ.", "Thị trường không chính thức: Không do Nhà nước trực tiếp quy định."]
          ]
        }
      ]
    },
    {
      id: "c6-t03",
      title: "6.3. Thị trường Tiền tệ và Các công cụ ngắn hạn",
      source: "Slide Ch.6 (Tr. 17–18) · Tóm tắt 2023 (Tr. 3–4)",
      blocks: [
        {
          type: "concept",
          label: "Đặc trưng Thị trường tiền tệ",
          content: "Thị trường tiền tệ là thị trường chỉ giao dịch các công cụ nợ ngắn hạn (thời hạn đáo hạn dưới 1 năm). Lưu ý: Thị trường tiền tệ KHÔNG phải là thị trường giao dịch các loại ngoại tệ (ngoại tệ giao dịch trên thị trường ngoại hối)."
        },
        {
          type: "classification",
          label: "Các công cụ chủ yếu của Thị trường tiền tệ",
          items: [
            "Tín phiếu kho bạc (Treasury Bills): Công cụ QUAN TRỌNG NHẤT, có tính lỏng (thanh khoản) và độ an toàn cao nhất trên thị trường tiền tệ vì do Chính phủ phát hành (gần như không có rủi ro vỡ nợ), kỳ hạn dưới 1 năm, bán dưới dạng chiết khấu (không trả lãi định kỳ).",
            "Chứng chỉ tiền gửi có thể chuyển nhượng (Negotiable CD): Do NHTM bán cho người gửi tiền, trả lãi định kỳ và hoàn trả toàn bộ gốc khi đáo hạn.",
            "Thương phiếu (Commercial Paper): Công cụ nợ ngắn hạn do các công ty lớn, uy tín phát hành để huy động vốn ngắn hạn (gồm Hối phiếu do người bán phát hành và Kỳ phiếu/Lệnh phiếu do người mua phát hành).",
            "Hợp đồng mua lại (Repo): Thỏa thuận bán giấy tờ có giá kèm cam kết mua lại với kỳ hạn rất ngắn (vài ngày đến vài tuần).",
            "Hối phiếu được ngân hàng chấp nhận (Banker's Acceptance) và Thị trường tiền tệ liên ngân hàng (thị trường vốn ngắn hạn dành cho các ngân hàng và TCTD vay mượn lẫn nhau). Thị trường mở (OMO) là nơi NHTW mua bán giấy tờ có giá với các TCTD để điều hành CSTT."
          ]
        }
      ]
    },
    {
      id: "c6-t04",
      title: "6.4. Thị trường Vốn: Công cụ Nợ dài hạn và Vốn cổ phần",
      source: "Slide Ch.6 (Tr. 19–21) · Tóm tắt 2023 (Tr. 4)",
      blocks: [
        {
          type: "classification",
          label: "Các công cụ chủ yếu của Thị trường vốn",
          items: [
            "Cổ phiếu (cổ phiếu phổ thông, cổ phiếu ưu đãi): Chứng khoán vốn vô thời hạn (không thể là công cụ ngắn hạn); cổ đông là chủ sở hữu, có quyền biểu quyết (cổ phiếu phổ thông), hưởng lợi trực tiếp từ lợi nhuận (cổ tức + chênh lệch giá) và là người nhận thanh toán sau cùng khi phá sản.",
            "Trái phiếu (trái phiếu Chính phủ, trái phiếu chính quyền địa phương, trái phiếu công ty, trái phiếu ngân hàng): Chứng khoán nợ trung và dài hạn. Lưu ý: Trái phiếu không phải lúc nào cũng có thu nhập cố định (có trái phiếu lãi suất thả nổi, thu nhập khi bán trước hạn phụ thuộc thị giá); trái phiếu dài hạn chịu rủi ro giá (rủi ro lãi suất) cao nhất khi lãi suất tăng mạnh; khi bị hạ xếp hạng tín dụng, rủi ro vỡ nợ tăng nên giá trái phiếu giảm.",
            "Các khoản vay thế chấp / món cầm cố (Mortgages) và Chứng khoán đảm bảo bằng khoản vay thế chấp (MBS — tương tự trái phiếu nhưng gốc và lãi được bảo đảm bởi tập hợp khoản vay thế chấp).",
            "Phân kỳ hạn công cụ nợ tại Việt Nam (theo giáo trình): Ngắn hạn (< 1 năm), Trung hạn (từ 1 đến 10 năm — vd: vay mua ô tô 24 tháng), Dài hạn (trên 10 năm — vd: khoản cầm cố 30 năm)."
          ]
        },
        {
          type: "characteristics",
          label: "Thứ tự độ an toàn giảm dần của các công cụ tài chính",
          items: [
            "An toàn cao nhất: Tín phiếu kho bạc / Trái phiếu Chính phủ (bảo đảm bằng uy tín và nguồn thu Nhà nước).",
            "Thứ tự an toàn giảm dần chuẩn theo đề thi: **Tín phiếu kho bạc → Chứng chỉ tiền gửi (ngân hàng) → Trái phiếu công ty → Cổ phiếu**.",
            "Độ an toàn thấp nhất: Cổ phiếu (cổ tức không cố định, giá biến động mạnh, nhận thanh toán sau cùng khi giải thể/phá sản)."
          ]
        }
      ]
    },
    {
      id: "c6-t05",
      title: "6.5. Thị trường Sơ cấp, Thứ cấp, Sở giao dịch và OTC",
      source: "Slide Ch.6 (Tr. 15, 21–22) · Câu hỏi Ch.6 (C12–C23, C31–C36, C51–C58, C63, C69, C77, C85)",
      blocks: [
        {
          type: "characteristics",
          label: "Quan hệ giữa Thị trường sơ cấp và Thị trường thứ cấp",
          items: [
            "Chứng khoán được bán lần đầu trên thị trường sơ cấp (IPO — thông qua công ty chứng khoán / ngân hàng đầu tư bảo lãnh phát hành), sau đó được giao dịch lại giữa các nhà đầu tư trên thị trường thứ cấp (vd: Sở GDCK Hà Nội HNX và TP.HCM HOSE đều là thị trường thứ cấp và thị trường vốn).",
            "Trên thị trường sơ cấp, giá chứng khoán chủ yếu do tổ chức phát hành (cùng tổ chức bảo lãnh) xác định hoặc qua đấu thầu/bảo lãnh; giá do cung – cầu quyết định trực tiếp là đặc trưng của thị trường thứ cấp.",
            "Vì sao công ty vẫn quan tâm đến thị trường thứ cấp? Vì thị trường thứ cấp tạo tính thanh khoản và định giá chứng khoán; giá cổ phiếu trên thị trường thứ cấp càng cao thì công ty càng huy động được nhiều vốn khi phát hành mới trên thị trường sơ cấp."
          ]
        },
        {
          type: "characteristics",
          label: "So sánh Sở giao dịch (tập trung) và Thị trường OTC (phi tập trung)",
          items: [
            "Sở giao dịch: Có địa điểm giao dịch tập trung, cơ chế khớp lệnh công khai, giám sát chặt chẽ, minh bạch cao → phù hợp hơn với nhà đầu tư ngại rủi ro.",
            "Thị trường OTC: Không có địa điểm giao dịch tập trung; các nhà buôn bán (tự doanh, môi giới) giao dịch trực tiếp qua cơ chế thương lượng giá; giao dịch chủ yếu các chứng khoán chưa đủ điều kiện niêm yết trên sở giao dịch."
          ]
        }
      ]
    },
    {
      id: "c6-t06",
      title: "6.6. Thị trường Phái sinh và Khái niệm Chứng khoán",
      source: "Slide Ch.6 (Tr. 22–23) · Câu hỏi Ch.6 (C6, C17, C64–C65, C74, C81, C83)",
      blocks: [
        {
          type: "concept",
          label: "Công cụ tài chính, Chứng khoán và Công cụ phái sinh",
          content: "- **Công cụ tài chính**: Các loại giấy tờ có giá được mua bán trên thị trường tài chính.\n- **Chứng khoán**: Các giấy tờ có giá, mang lại thu nhập, xác nhận quyền tham gia sở hữu (cổ phiếu) hoặc quyền đòi nợ (trái phiếu) và được mua bán trên thị trường.\n- **Công cụ phái sinh** (Hợp đồng kỳ hạn, hợp đồng tương lai, hợp đồng quyền chọn, hợp đồng hoán đổi): Không có giá trị nội tại tự thân mà giá trị phụ thuộc vào tài sản cơ sở. Thị trường phái sinh được dùng cho cả 3 mục đích: phòng ngừa rủi ro (hedging), kinh doanh chênh lệch giá (arbitrage) và đầu cơ (speculation)."
        },
        {
          type: "characteristics",
          label: "Đặc trưng 'may rủi' của Thị trường chứng khoán",
          items: [
            "Thị trường chứng khoán đôi khi bị ví có tính chất 'may rủi' giống 'sòng bạc' bởi vì giá chứng khoán chịu tác động của nhiều yếu tố khó dự đoán nên **tất cả tính toán, phân tích đều chỉ mang tính tương đối**."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c6-fc001",
      chapter: 6,
      front: "Chức năng cơ bản nhất (duy nhất mang tính bản chất) của Thị trường tài chính / Thị trường chứng khoán?",
      back: "Chuyển giao vốn từ những người thừa vốn (tiết kiệm) sang những người cần vốn (đầu tư), biến tiết kiệm thành đầu tư.",
      source: "Câu 50, 66, 67"
    },
    {
      id: "c6-fc002",
      chapter: 6,
      front: "Tiêu chí phân biệt Thị trường tiền tệ và Thị trường vốn là gì?",
      back: "Căn cứ vào THỜI HẠN của các công cụ tài chính được giao dịch:\n- Thị trường tiền tệ: công cụ nợ ngắn hạn (< 1 năm).\n- Thị trường vốn: công cụ dài hạn (> 1 năm) và cổ phiếu (vô thời hạn).\n(KHÔNG phải dựa vào lãi suất, rủi ro hay ngoại tệ).",
      source: "Tóm tắt 2023 (Tr. 4) · Câu 1, 5, 37, 47"
    },
    {
      id: "c6-fc003",
      chapter: 6,
      front: "Công cụ quan trọng nhất, an toàn nhất và có tính lỏng cao nhất trên Thị trường tiền tệ?",
      back: "Tín phiếu kho bạc (do Chính phủ phát hành, gần như không có rủi ro vỡ nợ, kỳ hạn ngắn, bán dưới dạng chiết khấu).",
      source: "Câu 9, 10, 39, 40, 56"
    },
    {
      id: "c6-fc004",
      chapter: 6,
      front: "Kể tên 5 công cụ điển hình của Thị trường tiền tệ?",
      back: "1) Tín phiếu kho bạc;\n2) Chứng chỉ tiền gửi có thể chuyển nhượng (CD ngắn hạn);\n3) Thương phiếu (do công ty lớn phát hành);\n4) Hối phiếu được ngân hàng chấp nhận;\n5) Hợp đồng mua lại (Repo).",
      source: "Câu 2, 41–45"
    },
    {
      id: "c6-fc005",
      chapter: 6,
      front: "Phân biệt công cụ Thị trường tiền tệ và Thị trường vốn: Món cầm cố, Trái phiếu công ty, Cổ phiếu thuộc thị trường nào?",
      back: "Cả 3 (Món cầm cố, Trái phiếu công ty/Chính phủ, Cổ phiếu) đều là công cụ của THỊ TRƯỜNG VỐN (dài hạn / vô thời hạn).",
      source: "Câu 3, 19, 46, 48, 49"
    },
    {
      id: "c6-fc006",
      chapter: 6,
      front: "Phân biệt Thị trường sơ cấp (cấp 1) và Thị trường thứ cấp (cấp 2)?",
      back: "- Sơ cấp (cấp 1): Bán chứng khoán lần đầu (IPO) qua ngân hàng đầu tư/CTCK → TRỰC TIẾP huy động vốn cho DN; công chúng ít thông tin.\n- Thứ cấp (cấp 2): Mua bán lại chứng khoán giữa các nhà đầu tư → KHÔNG tạo vốn mới cho DN nhưng tạo tính thanh khoản và định giá chứng khoán.",
      source: "Câu 12, 20, 23, 31–35, 51, 52, 63, 77"
    },
    {
      id: "c6-fc007",
      chapter: 6,
      front: "Sở giao dịch Chứng khoán Hà Nội (HNX) thuộc những loại thị trường nào?",
      back: "Đồng thời là Thị trường THỨ CẤP, Thị trường VỐN và Thị trường TẬP TRUNG (Sở giao dịch).",
      source: "Câu 22, 36, 85"
    },
    {
      id: "c6-fc008",
      chapter: 6,
      front: "3 đặc điểm của Thị trường phi tập trung (OTC)?",
      back: "1) Không có địa điểm giao dịch tập trung (giao dịch qua mạng lưới nhà môi giới/tự doanh);\n2) Chủ yếu giao dịch chứng khoán chưa đủ tiêu chuẩn niêm yết;\n3) Cơ chế xác lập giá là thương lượng trực tiếp giữa bên mua và bên bán.\n(Tính minh bạch thấp hơn Sở giao dịch).",
      source: "Câu 13, 15, 58, 69"
    },
    {
      id: "c6-fc009",
      chapter: 6,
      front: "Sắp xếp thứ tự độ an toàn GIẢM DẦN của 4 công cụ tài chính chuẩn theo giáo trình?",
      back: "Tín phiếu kho bạc (an toàn nhất) → Chứng chỉ tiền gửi → Trái phiếu công ty → Cổ phiếu (an toàn thấp nhất).",
      source: "Câu 70, 71, 72"
    },
    {
      id: "c6-fc010",
      chapter: 6,
      front: "Công cụ phái sinh là gì và Thị trường phái sinh phục vụ những mục đích nào?",
      back: "Công cụ phái sinh (hợp đồng kỳ hạn, tương lai, quyền chọn, hoán đổi) không có giá trị nội tại mà giá trị phụ thuộc tài sản cơ sở. Dùng cho 3 mục đích: phòng ngừa rủi ro (hedging), kinh doanh chênh lệch giá và đầu cơ (KHÔNG chỉ để đầu cơ).",
      source: "Câu 6, 17, 81, 83"
    },
    {
      id: "c6-fc011",
      chapter: 6,
      front: "Thị trường tài chính có thể loại bỏ rủi ro hệ thống về 0 không?",
      back: "KHÔNG. Thị trường tài chính giúp huy động vốn, phân bổ vốn hiệu quả, định giá tài sản và phân tán rủi ro phi hệ thống, nhưng KHÔNG thể làm giảm rủi ro hệ thống (rủi ro thị trường) về 0.",
      source: "Câu 80"
    },
    {
      id: "c6-fc012",
      chapter: 6,
      front: "Thông tin bất cân xứng trên thị trường tài chính là gì và thị trường giảm rủi ro thông tin bằng cách nào?",
      back: "Là tình trạng người cho vay có ít thông tin về khả năng trả nợ của người đi vay hơn chính người đi vay. Thị trường tài chính giảm rủi ro thông tin thông qua cơ chế minh bạch và công bố thông tin.",
      source: "Câu 60, 86"
    },
    {
      id: "c6-fc013",
      chapter: 6,
      front: "Định nghĩa đầy đủ về Chứng khoán?",
      back: "Là các giấy tờ có giá, mang lại thu nhập, xác nhận quyền tham gia sở hữu (cổ phiếu) hoặc quyền đòi nợ (trái phiếu) và được mua bán trên thị trường.",
      source: "Câu 65"
    },
    {
      id: "c6-fc014",
      chapter: 6,
      front: "Chủ thể nào tham gia điều hành Thị trường mở (OMO)? Thị trường tiền tệ liên ngân hàng dành cho ai?",
      back: "- Thị trường mở: Ngân hàng Trung ương mua bán giấy tờ có giá với các TCTD để điều hành CSTT.\n- Thị trường tiền tệ liên ngân hàng: Thị trường vốn ngắn hạn dành cho các ngân hàng và TCTD vay mượn lẫn nhau.",
      source: "Câu 59, 73"
    },
    {
      id: "c6-fc015",
      chapter: 6,
      front: "Khi nào nhà đầu tư mua trái phiếu để tận dụng chênh lệch giá? Khi trái phiếu bị hạ xếp hạng tín dụng thì giá biến động thế nào?",
      back: "- Mua trái phiếu kiếm chênh lệch giá khi dự báo LÃI SUẤT GIẢM (giá trái phiếu sẽ tăng).\n- Khi trái phiếu bị hạ xếp hạng tín dụng → rủi ro vỡ nợ tăng → nhà đầu tư đòi lợi tức cao hơn → GIÁ TRÁI PHIẾU GIẢM.",
      source: "Câu 55, 62"
    },
    {
      id: "c6-fc016",
      chapter: 6,
      front: "Tại sao hệ thống ngân hàng và thị trường chứng khoán tồn tại song song?",
      back: "Vì hai kênh truyền dẫn vốn (gián tiếp và trực tiếp) bổ sung cho nhau, đáp ứng đầy đủ nhu cầu vốn đầu tư và thỏa mãn mọi đối tượng có mức độ ưa chuộng rủi ro khác nhau trong nền kinh tế.",
      source: "Câu 68"
    }
  ],
  questions: [
    {
      id: "c6-q001",
      chapter: 6,
      type: "tf",
      question: "Căn cứ vào lãi suất và độ rủi ro của các công cụ được giao dịch mà người ta chia thị trường tài chính thành thị trường tiền tệ và thị trường vốn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 1",
      explanation: {
        correctReason: "Sai. Thị trường tài chính được chia thành thị trường tiền tệ và thị trường vốn căn cứ vào THỜI HẠN của các công cụ được giao dịch (dưới 1 năm và trên 1 năm), không phải căn cứ vào lãi suất và độ rủi ro.",
        wrongReasons: {
          "A": "Lãi suất và độ rủi ro chỉ là hệ quả khác nhau giữa hai thị trường, không phải tiêu chí phân loại."
        },
        tip: "Tiền tệ vs Vốn = phân loại theo THỜI HẠN (< 1 năm vs > 1 năm)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q002",
      chapter: 6,
      type: "tf",
      question: "Hàng hóa được giao dịch trên thị trường tiền tệ bao gồm tín phiếu kho bạc, chứng chỉ tiền gửi ngắn hạn ngân hàng, thương phiếu, hối phiếu được ngân hàng chấp nhận",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 2",
      explanation: {
        correctReason: "Đúng. Tất cả các công cụ được liệt kê đều là công cụ nợ ngắn hạn (dưới 1 năm), thuộc hàng hóa của thị trường tiền tệ (cùng với hợp đồng mua lại Repo...).",
        wrongReasons: {
          "B": "Không có công cụ dài hạn nào trong danh sách trên."
        },
        tip: "Thị trường tiền tệ: Tín phiếu KB, CD ngắn hạn, Thương phiếu, Hối phiếu NH chấp nhận, Repo."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q003",
      chapter: 6,
      type: "tf",
      question: "Cổ phiếu là loại hàng hóa được giao dịch trên thị trường vốn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 3",
      explanation: {
        correctReason: "Đúng. Cổ phiếu là chứng khoán vốn, vô thời hạn (dài hạn), nên được giao dịch trên thị trường vốn.",
        wrongReasons: {
          "B": "Cổ phiếu không bao giờ thuộc thị trường tiền tệ."
        },
        tip: "Cổ phiếu (vô thời hạn) → Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q004",
      chapter: 6,
      type: "tf",
      question: "Thị trường vốn cổ phần có rủi ro cao hơn thị trường nợ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 4",
      explanation: {
        correctReason: "Đúng. Cổ đông chỉ được thanh toán sau các chủ nợ, cổ tức không cố định và giá cổ phiếu biến động mạnh nên thị trường vốn cổ phần rủi ro cao hơn thị trường nợ.",
        wrongReasons: {
          "B": "Thị trường nợ (trái phiếu, tín phiếu) luôn có mức độ an toàn cao hơn cổ phiếu."
        },
        tip: "Rủi ro: Thị trường vốn cổ phần > Thị trường nợ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q005",
      chapter: 6,
      type: "tf",
      question: "Sự khác biệt giữa thị trường tiền tệ và thị trường vốn là các loại ngoại tệ được giao dịch",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 5",
      explanation: {
        correctReason: "Sai. Sự khác biệt giữa thị trường tiền tệ và thị trường vốn là thời hạn của công cụ tài chính được giao dịch. Ngoại tệ được mua bán trên thị trường ngoại hối.",
        wrongReasons: {
          "A": "Nhầm thị trường tiền tệ với thị trường ngoại hối."
        },
        tip: "Mua bán ngoại tệ = Thị trường ngoại hối (KHÔNG phải thị trường tiền tệ)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q006",
      chapter: 6,
      type: "tf",
      question: "Các công cụ phái sinh không có giá trị nội tại mà giá trị phụ thuộc vào tài sản cơ sở",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 6",
      explanation: {
        correctReason: "Đúng. Công cụ phái sinh (quyền chọn, hợp đồng kỳ hạn, tương lai, hoán đổi) không có giá trị tự thân; giá trị của chúng phát sinh và phụ thuộc vào giá của tài sản cơ sở.",
        wrongReasons: {
          "B": "Đây chính là định nghĩa cốt lõi của chứng khoán phái sinh (derivatives)."
        },
        tip: "Phái sinh = giá trị 'phái sinh' từ tài sản cơ sở."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q007",
      chapter: 6,
      type: "tf",
      question: "Trái phiếu là công cụ tài chính luôn có thu nhập cố định",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 7",
      explanation: {
        correctReason: "Sai. Không phải trái phiếu nào cũng có thu nhập cố định: có trái phiếu lãi suất thả nổi (lãi thay đổi theo thị trường) và nếu nhà đầu tư bán trái phiếu trước hạn thì thu nhập còn phụ thuộc biến động giá thị trường.",
        wrongReasons: {
          "A": "Chữ 'luôn' loại trừ sai trường hợp trái phiếu lãi suất thả nổi và bán trước đáo hạn."
        },
        tip: "Trái phiếu KHÔNG 'luôn' có thu nhập cố định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q008",
      chapter: 6,
      type: "tf",
      question: "Trái phiếu có khả năng chuyển đổi là loại trái phiếu có thể được chuyển đổi thành tiền mặt một cách dễ dàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 8",
      explanation: {
        correctReason: "Sai. Trái phiếu có khả năng chuyển đổi là trái phiếu cho phép chuyển đổi thành cổ phiếu phổ thông của công ty phát hành, không phải chuyển đổi thành tiền mặt.",
        wrongReasons: {
          "A": "Chuyển đổi thành tiền mặt dễ dàng là khái niệm tính thanh khoản."
        },
        tip: "Trái phiếu chuyển đổi → chuyển thành cổ phiếu phổ thông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q009",
      chapter: 6,
      type: "tf",
      question: "Công cụ quan trọng nhất trên thị trường tiền tệ là chứng chỉ tiền gửi do các ngân hàng thương mại lớn phát hành",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 9",
      explanation: {
        correctReason: "Sai. Công cụ quan trọng nhất trên thị trường tiền tệ là TÍN PHIẾU KHO BẠC (tính thanh khoản cao nhất, gần như không có rủi ro vỡ nợ), không phải chứng chỉ tiền gửi.",
        wrongReasons: {
          "A": "Chứng chỉ tiền gửi vẫn có rủi ro tín dụng của NHTM và kém lỏng hơn tín phiếu kho bạc."
        },
        tip: "Vua của Thị trường tiền tệ = Tín phiếu kho bạc."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q010",
      chapter: 6,
      type: "tf",
      question: "Tín phiếu kho bạc là công cụ quan trọng nhất trên thị trường vốn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 10",
      explanation: {
        correctReason: "Sai. Tín phiếu kho bạc là công cụ ngắn hạn (dưới 1 năm) nên thuộc THỊ TRƯỜNG TIỀN TỆ, không thuộc thị trường vốn.",
        wrongReasons: {
          "A": "Nhầm thị trường tiền tệ với thị trường vốn."
        },
        tip: "Tín phiếu kho bạc = ngắn hạn → Thị trường tiền tệ (trái phiếu mới là thị trường vốn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q011",
      chapter: 6,
      type: "tf",
      question: "Thị trường tiền tệ là thị trường giao dịch các loại ngoại tệ của các nước",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 11",
      explanation: {
        correctReason: "Sai. Thị trường tiền tệ là thị trường mua bán các công cụ nợ ngắn hạn (dưới 1 năm). Thị trường giao dịch các loại ngoại tệ là thị trường ngoại hối.",
        wrongReasons: {
          "A": "Nhầm lẫn phổ biến giữa 'tiền tệ' (công cụ nợ ngắn hạn) và 'ngoại hối' (ngoại tệ)."
        },
        tip: "Thị trường tiền tệ ≠ Thị trường ngoại hối."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q012",
      chapter: 6,
      type: "tf",
      question: "Thị trường cấp 2 là thị trường giúp chuyển giao vốn trực tiếp cho chủ thể phát hành",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 12",
      explanation: {
        correctReason: "Sai. Thị trường cấp 2 (thứ cấp) là nơi mua bán lại chứng khoán đã phát hành giữa các nhà đầu tư; tiền không chảy về tổ chức phát hành. Chuyển giao vốn trực tiếp cho chủ thể phát hành diễn ra trên thị trường cấp 1 (sơ cấp).",
        wrongReasons: {
          "A": "Đảo ngược vai trò giữa thị trường cấp 1 (sơ cấp) và cấp 2 (thứ cấp)."
        },
        tip: "Cấp 1 (Sơ cấp) = Tạo vốn cho DN; Cấp 2 (Thứ cấp) = Đổi chủ giữa nhà đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q013",
      chapter: 6,
      type: "tf",
      question: "Thị trường OTC là thị trường có địa điểm giao dịch hiện hữu, cụ thể",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 13",
      explanation: {
        correctReason: "Sai. Thị trường OTC (phi tập trung) KHÔNG có địa điểm giao dịch tập trung hiện hữu; giao dịch diễn ra phân tán qua mạng lưới các nhà môi giới, tự doanh kết nối bằng hệ thống điện tử/viễn thông.",
        wrongReasons: {
          "A": "Có địa điểm giao dịch tập trung là đặc điểm của Sở giao dịch (thị trường tập trung)."
        },
        tip: "OTC = Phi tập trung = Không có sàn giao dịch vật lý tập trung."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q014",
      chapter: 6,
      type: "tf",
      question: "Thị trường tài chính giúp giảm chi phí giao dịch và chi phí thông tin cho các chủ thể kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 14",
      explanation: {
        correctReason: "Đúng. Thị trường tài chính tập trung người mua và người bán, chuẩn hóa công cụ và quy định công bố thông tin, nhờ đó giảm chi phí tìm kiếm, chi phí giao dịch và chi phí thông tin cho các chủ thể kinh tế.",
        wrongReasons: {
          "B": "Đây là một trong những lợi ích kinh tế cơ bản nhất của thị trường tài chính."
        },
        tip: "Thị trường tài chính → chuẩn hóa & tập trung → giảm chi phí giao dịch và thông tin."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q015",
      chapter: 6,
      type: "tf",
      question: "Thị trường tập trung (sở giao dịch) có tính minh bạch thấp hơn thị trường OTC",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 15",
      explanation: {
        correctReason: "Sai. Thị trường tập trung (sở giao dịch) có tính minh bạch CAO HƠN thị trường OTC vì giá hình thành qua khớp lệnh công khai và các công ty niêm yết phải tuân thủ nghĩa vụ công bố thông tin nghiêm ngặt.",
        wrongReasons: {
          "A": "Đảo ngược mức độ minh bạch giữa Sở giao dịch và OTC."
        },
        tip: "Minh bạch: Sở giao dịch > OTC."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q016",
      chapter: 6,
      type: "tf",
      question: "Trong thị trường sơ cấp, giá chứng khoán hình thành chủ yếu do quan hệ cung – cầu quyết định",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 16",
      explanation: {
        correctReason: "Sai. Trên thị trường sơ cấp, giá phát hành chủ yếu do tổ chức phát hành (cùng tổ chức bảo lãnh) ấn định hoặc thông qua đấu thầu/bảo lãnh phát hành; giá do cung – cầu thị trường quyết định trực tiếp là đặc trưng của thị trường thứ cấp.",
        wrongReasons: {
          "A": "Nhầm cơ chế định giá của thị trường thứ cấp sang thị trường sơ cấp."
        },
        tip: "Sơ cấp: định giá phát hành/bảo lãnh; Thứ cấp: cung – cầu thị trường quyết định giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q017",
      chapter: 6,
      type: "tf",
      question: "Thị trường phái sinh chỉ được dùng cho mục đích đầu cơ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 17",
      explanation: {
        correctReason: "Sai. Thị trường phái sinh phục vụ cả 3 mục đích: phòng ngừa rủi ro (hedging), kinh doanh chênh lệch giá (arbitrage) và đầu cơ — trong đó phòng ngừa rủi ro là mục đích kinh tế rất quan trọng.",
        wrongReasons: {
          "A": "Từ 'chỉ' loại trừ sai mục đích phòng ngừa rủi ro."
        },
        tip: "Phái sinh: Phòng ngừa rủi ro (hedging) + Chênh lệch giá + Đầu cơ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q018",
      chapter: 6,
      type: "tf",
      question: "Trong thị trường tài chính, giá tài sản luôn phản ánh đầy đủ và kịp thời mọi thông tin sẵn có",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 18",
      explanation: {
        correctReason: "Sai. Đây chỉ là giả thuyết thị trường hiệu quả ở dạng mạnh; trên thực tế do tồn tại thông tin bất cân xứng và chi phí giao dịch, giá tài sản không phải lúc nào cũng phản ánh đầy đủ và kịp thời mọi thông tin.",
        wrongReasons: {
          "A": "Nhầm giả thuyết lý thuyết với thực tế thị trường tài chính."
        },
        tip: "Thực tế có thông tin bất cân xứng → giá không 'luôn' phản ánh đầy đủ mọi thông tin."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q019",
      chapter: 6,
      type: "tf",
      question: "Cổ phiếu ưu đãi và trái phiếu đều là công cụ của thị trường vốn vì chúng cung cấp vốn trung và dài hạn cho doanh nghiệp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 19",
      explanation: {
        correctReason: "Đúng. Cổ phiếu ưu đãi (vô thời hạn) và trái phiếu (trung, dài hạn) đều cung cấp nguồn vốn trung và dài hạn cho doanh nghiệp nên đều là công cụ của thị trường vốn.",
        wrongReasons: {
          "B": "Cả hai đều có kỳ hạn trên 1 năm hoặc không kỳ hạn."
        },
        tip: "Cổ phiếu (thường/ưu đãi) + Trái phiếu = Công cụ Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q020",
      chapter: 6,
      type: "tf",
      question: "Thị trường sơ cấp là nơi quyết định tính thanh khoản của chứng khoán",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 20",
      explanation: {
        correctReason: "Sai. Tính thanh khoản của chứng khoán do THỊ TRƯỜNG THỨ CẤP quyết định — nơi nhà đầu tư có thể mua đi bán lại chứng khoán dễ dàng. Thị trường sơ cấp chỉ là nơi phát hành lần đầu để huy động vốn.",
        wrongReasons: {
          "A": "Đảo ngược vai trò giữa thị trường sơ cấp và thứ cấp."
        },
        tip: "Thanh khoản + Định giá = Vai trò của Thị trường THỨ CẤP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q021",
      chapter: 6,
      type: "mcq",
      question: "Thị trường nào không phải thị trường thứ cấp?",
      options: [
        { key: "A", text: "Thị trường ngoại hối" },
        { key: "B", text: "Thị trường tương lai" },
        { key: "C", text: "Thị trường quyền chọn" },
        { key: "D", text: "Thị trường IPO" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 21",
      explanation: {
        correctReason: "Thị trường IPO (Initial Public Offering — phát hành cổ phiếu lần đầu ra công chúng) là thị trường SƠ CẤP, không phải thị trường thứ cấp.",
        wrongReasons: {
          "A": "Thị trường ngoại hối mua bán lại các đồng tiền đã lưu hành (thứ cấp).",
          "B": "Thị trường tương lai là nơi mua bán lại các hợp đồng tương lai (thứ cấp).",
          "C": "Thị trường quyền chọn là nơi giao dịch các hợp đồng quyền chọn (thứ cấp)."
        },
        tip: "IPO = Phát hành lần đầu = Thị trường SƠ CẤP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q022",
      chapter: 6,
      type: "mcq",
      question: "Sở giao dịch Chứng khoán Hà Nội (HNX) là một thị trường ................... đồng thời là một thị trường ...................",
      options: [
        { key: "A", text: "Sơ cấp, tiền tệ" },
        { key: "B", text: "Thứ cấp, tiền tệ" },
        { key: "C", text: "Thứ cấp, vốn" },
        { key: "D", text: "Sơ cấp, vốn" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 22",
      explanation: {
        correctReason: "HNX là nơi giao dịch mua đi bán lại các chứng khoán đã phát hành (thị trường thứ cấp) và chủ yếu giao dịch cổ phiếu, trái phiếu dài hạn (thị trường vốn).",
        wrongReasons: {
          "A": "Sai cả hai vế.",
          "B": "Sai ở 'tiền tệ' (cổ phiếu, trái phiếu thuộc thị trường vốn).",
          "D": "Sai ở 'sơ cấp' (sở giao dịch là thị trường thứ cấp)."
        },
        tip: "Sở GDCK (HOSE, HNX, NYSE) = Thị trường Thứ cấp + Thị trường Vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q023",
      chapter: 6,
      type: "mcq",
      question: "Công ty chỉ huy động được vốn thông qua việc phát hành chứng khoán trên thị trường sơ cấp, vậy tại sao công ty vẫn cần quan tâm đến chứng khoán do công ty phát hành trên thị trường thứ cấp?",
      options: [
        { key: "A", text: "Vì chứng khoán trên thị trường thứ cấp rẻ hơn" },
        { key: "B", text: "Vì chứng khoán trên thị trường thứ cấp đắt hơn" },
        { key: "C", text: "Vì chứng khoán trên thị trường thứ cấp bằng giá với các chứng khoán giao dịch trên thị trường sơ cấp" },
        { key: "D", text: "Vì thị trường thứ cấp giúp tăng tính thanh khoản và định giá chứng khoán" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 23",
      explanation: {
        correctReason: "Thị trường thứ cấp tạo tính thanh khoản (làm chứng khoán hấp dẫn hơn) và xác định giá chứng khoán; giá trên thị trường thứ cấp càng cao thì công ty càng huy động được nhiều vốn trong các đợt phát hành mới trên thị trường sơ cấp.",
        wrongReasons: {
          "A": "Không có quy luật chứng khoán thứ cấp luôn rẻ hơn.",
          "B": "Không có quy luật chứng khoán thứ cấp luôn đắt hơn.",
          "C": "Giá thứ cấp biến động liên tục theo cung – cầu, không luôn bằng giá sơ cấp."
        },
        tip: "2 lý do DN quan tâm thị trường thứ cấp: Thanh khoản + Định giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q024",
      chapter: 6,
      type: "mcq",
      question: "Tại sao các nhà đầu tư lựa chọn đầu tư vào các công cụ tài chính thuộc thị trường vốn?",
      options: [
        { key: "A", text: "Vì mục tiêu giảm thiểu rủi ro" },
        { key: "B", text: "Vì mục tiêu thanh khoản" },
        { key: "C", text: "Vì mục tiêu đầu tư ngắn hạn" },
        { key: "D", text: "Vì mục tiêu hưởng nguồn thu nhập cao hơn" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 24",
      explanation: {
        correctReason: "Các công cụ thị trường vốn (cổ phiếu, trái phiếu dài hạn) có rủi ro cao hơn và thanh khoản kém hơn công cụ thị trường tiền tệ, nhưng bù lại mang đến nguồn thu nhập kỳ vọng cao hơn.",
        wrongReasons: {
          "A": "Muốn giảm thiểu rủi ro sẽ chọn thị trường tiền tệ.",
          "B": "Muốn thanh khoản cao sẽ chọn thị trường tiền tệ.",
          "C": "Đầu tư ngắn hạn thuộc thị trường tiền tệ."
        },
        tip: "Thị trường tiền tệ → An toàn, thanh khoản; Thị trường vốn → Thu nhập cao hơn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q025",
      chapter: 6,
      type: "mcq",
      question: "Trái phiếu có khả năng chuyển đổi?",
      options: [
        { key: "A", text: "Là loại trái phiếu có thể chuyển đổi thành thương phiếu" },
        { key: "B", text: "Là loại trái phiếu có thể chuyển đổi thành cổ phiếu" },
        { key: "C", text: "Là loại trái phiếu có thể chuyển đổi thành tín phiếu kho bạc" },
        { key: "D", text: "Là loại trái phiếu có thể chuyển đổi thành hối phiếu" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 25",
      explanation: {
        correctReason: "Trái phiếu có khả năng chuyển đổi là loại trái phiếu cho phép người nắm giữ chuyển đổi thành cổ phiếu (phổ thông) của chính công ty phát hành.",
        wrongReasons: {
          "A": "Không chuyển đổi thành thương phiếu.",
          "C": "Không chuyển đổi thành tín phiếu kho bạc.",
          "D": "Không chuyển đổi thành hối phiếu."
        },
        tip: "Trái phiếu chuyển đổi ↔ Cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q026",
      chapter: 6,
      type: "mcq",
      question: "Điều nào sau đây là đúng khi nói đến những đặc tính của vốn nợ và vốn chủ sở hữu?",
      options: [
        { key: "A", text: "Chúng đều có thể là những công cụ tài chính dài hạn" },
        { key: "B", text: "Những người nắm giữ trái phiếu là những người có quyền yêu cầu bồi thường còn lại" },
        { key: "C", text: "Thu nhập từ trái phiếu thường thay đổi nhiều hơn các công cụ vốn cổ phần" },
        { key: "D", text: "Trái phiếu chi trả cổ tức" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 26",
      explanation: {
        correctReason: "Cả công cụ nợ (trái phiếu dài hạn, khoản vay dài hạn) và công cụ vốn chủ sở hữu (cổ phiếu) đều có thể là công cụ tài chính dài hạn.",
        wrongReasons: {
          "B": "Người có quyền yêu cầu bồi thường còn lại (residual claimant) là cổ đông, không phải trái chủ.",
          "C": "Ngược lại: thu nhập từ cổ phiếu thay đổi nhiều hơn trái phiếu.",
          "D": "Trái phiếu chi trả lãi suất (coupon), không chi trả cổ tức."
        },
        tip: "Cả Nợ và Vốn CSH đều có thể là dài hạn (nhưng chỉ Nợ mới có ngắn hạn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q027",
      chapter: 6,
      type: "mcq",
      question: "Điều nào sau đây là đúng khi nói tới thị trường tài chính và công cụ tài chính giao dịch trên thị trường?",
      options: [
        { key: "A", text: "Trái phiếu là chứng khoán dài hạn và hứa trả những khoản tiền theo kì được gọi là cổ tức cho những người yêu cầu bồi thường còn lại của công ty" },
        { key: "B", text: "Công cụ nợ là công cụ trung hạn có thời gian đáo hạn nhỏ hơn một năm" },
        { key: "C", text: "Công cụ nợ là công cụ trung hạn có thời gian đáo hạn từ 10 năm trở lên" },
        { key: "D", text: "Cổ phiếu được giao dịch trên thị trường vốn" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 27",
      explanation: {
        correctReason: "Cổ phiếu là chứng khoán vốn vô thời hạn nên được giao dịch trên thị trường vốn.",
        wrongReasons: {
          "A": "Trái phiếu trả lãi cho chủ nợ (không trả cổ tức, không phải người yêu cầu bồi thường còn lại).",
          "B": "Công cụ nợ có kỳ hạn nhỏ hơn 1 năm là công cụ NGẮN hạn.",
          "C": "Công cụ nợ có kỳ hạn từ 10 năm trở lên là công cụ DÀI hạn (trung hạn là từ 1 đến 10 năm)."
        },
        tip: "Kỳ hạn công cụ nợ (Mishkin): Ngắn < 1 năm | Trung 1–10 năm | Dài ≥ 10 năm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q028",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào dưới đây là công cụ nợ trung hạn ở Việt Nam?",
      options: [
        { key: "A", text: "Một khoản cầm cố 30 năm" },
        { key: "B", text: "Một món vay mua ô tô 24 tháng" },
        { key: "C", text: "Một món vay 06 tháng từ một công ty tài chính" },
        { key: "D", text: "Trái phiếu kho bạc" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 28",
      explanation: {
        correctReason: "Công cụ nợ trung hạn có thời hạn từ 1 đến 10 năm (tại Việt Nam thường 1–5 năm); món vay mua ô tô 24 tháng (2 năm) thuộc nhóm trung hạn.",
        wrongReasons: {
          "A": "Khoản cầm cố 30 năm là công cụ nợ dài hạn.",
          "C": "Món vay 6 tháng là công cụ nợ ngắn hạn.",
          "D": "Trái phiếu kho bạc thường là công cụ dài hạn (không nêu cụ thể kỳ hạn trung hạn như B)."
        },
        tip: "24 tháng = 2 năm → Công cụ nợ trung hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q029",
      chapter: 6,
      type: "mcq",
      question: "Khi người mua ..............., người mua đã sở hữu một phần công ty và có quyền biểu quyết những vấn đề quan trọng của công ty và bầu giám đốc.",
      options: [
        { key: "A", text: "Trái phiếu" },
        { key: "B", text: "Kì phiếu" },
        { key: "C", text: "Hối phiếu" },
        { key: "D", text: "Cổ phiếu" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 29",
      explanation: {
        correctReason: "Mua cổ phiếu (phổ thông) đồng nghĩa trở thành chủ sở hữu một phần công ty, có quyền biểu quyết các vấn đề quan trọng và bầu Hội đồng quản trị/ban điều hành.",
        wrongReasons: {
          "A": "Trái phiếu là công cụ nợ, người mua là chủ nợ không có quyền biểu quyết.",
          "B": "Kỳ phiếu là công cụ nợ ngắn hạn.",
          "C": "Hối phiếu là công cụ nợ ngắn hạn."
        },
        tip: "Quyền sở hữu + Quyền biểu quyết = Cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q030",
      chapter: 6,
      type: "mcq",
      question: "Nắm giữ công cụ nào sau đây có thể được hưởng lợi trực tiếp từ lợi nhuận của công ty?",
      options: [
        { key: "A", text: "Trái phiếu" },
        { key: "B", text: "Thương phiếu" },
        { key: "C", text: "Cổ phiếu" },
        { key: "D", text: "Trái phiếu kho bạc" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 30",
      explanation: {
        correctReason: "Cổ đông (người nắm giữ cổ phiếu) là chủ sở hữu nên hưởng lợi trực tiếp khi lợi nhuận công ty tăng thông qua cổ tức và tăng giá cổ phiếu.",
        wrongReasons: {
          "A": "Trái chủ chỉ hưởng lãi theo thỏa thuận ban đầu.",
          "B": "Thương phiếu chỉ trả khoản nợ cố định khi đáo hạn.",
          "D": "Trái phiếu kho bạc do Nhà nước phát hành, không gắn với lợi nhuận doanh nghiệp."
        },
        tip: "Hưởng lợi trực tiếp từ lợi nhuận công ty = Cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q031",
      chapter: 6,
      type: "mcq",
      question: "Thị trường nào giúp các nhà đầu tư có thể chuyển giao quyền sở hữu các loại chứng khoán với nhau",
      options: [
        { key: "A", text: "Thị trường sơ cấp" },
        { key: "B", text: "Thị trường thứ cấp" },
        { key: "C", text: "Thị trường cấp ba" },
        { key: "D", text: "Thị trường của các chứng khoán đã sử dụng" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 31",
      explanation: {
        correctReason: "Thị trường thứ cấp là nơi các nhà đầu tư mua đi bán lại, chuyển giao quyền sở hữu các chứng khoán đã được phát hành cho nhau.",
        wrongReasons: {
          "A": "Thị trường sơ cấp là nơi tổ chức phát hành bán chứng khoán lần đầu cho nhà đầu tư.",
          "C": "Không phải thuật ngữ chuẩn cho chức năng này.",
          "D": "Không phải tên gọi học thuật chuẩn."
        },
        tip: "Chuyển giao quyền sở hữu giữa các nhà đầu tư = Thị trường thứ cấp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q032",
      chapter: 6,
      type: "mcq",
      question: "Định chế tài chính quan trọng hỗ trợ việc bán ra ban đầu các chứng khoán trên thị trường sơ cấp là?",
      options: [
        { key: "A", text: "Công ty chứng khoán" },
        { key: "B", text: "Ngân hàng thương mại" },
        { key: "C", text: "Sở giao dịch" },
        { key: "D", text: "Trung tâm môi giới" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 32",
      explanation: {
        correctReason: "Công ty chứng khoán (hoặc ngân hàng đầu tư) thực hiện nghiệp vụ tư vấn và bảo lãnh phát hành, hỗ trợ doanh nghiệp bán chứng khoán lần đầu trên thị trường sơ cấp.",
        wrongReasons: {
          "B": "NHTM chuyên nhận tiền gửi và cho vay, không phải định chế bảo lãnh phát hành chính.",
          "C": "Sở giao dịch tổ chức giao dịch trên thị trường thứ cấp.",
          "D": "Môi giới chủ yếu kết nối giao dịch trên thị trường thứ cấp."
        },
        tip: "Hỗ trợ phát hành sơ cấp = Công ty chứng khoán / Ngân hàng đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q033",
      chapter: 6,
      type: "mcq",
      question: "Chứng khoán đảm bảo bằng các khoản cho vay thế chấp cũng tương tự như .............. nhưng tiền lãi và tiền gốc được đảm bảo bởi các khoản thế chấp riêng lẻ trong chứng khoán đó",
      options: [
        { key: "A", text: "trái phiếu" },
        { key: "B", text: "cổ phiếu" },
        { key: "C", text: "hợp đồng mua lại" },
        { key: "D", text: "chứng chỉ tiền gửi" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 33",
      explanation: {
        correctReason: "Chứng khoán đảm bảo bằng các khoản vay thế chấp (MBS) có cấu trúc tương tự TRÁI PHIẾU (trả lãi và gốc định kỳ), nhưng dòng tiền được bảo đảm bởi tập hợp các khoản vay thế chấp.",
        wrongReasons: {
          "B": "Cổ phiếu là chứng khoán vốn không có tiền gốc và lãi định kỳ.",
          "C": "Repo là công cụ vay ngắn hạn có kỳ hạn vài ngày đến vài tuần.",
          "D": "CD do NHTM phát hành từ tiền gửi, không bảo đảm bằng tập hợp khoản vay thế chấp."
        },
        tip: "MBS (Chứng khoán bảo đảm bằng thế chấp) tương tự Trái phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q034",
      chapter: 6,
      type: "mcq",
      question: "Chức năng quan trọng của thị trường thứ cấp là?",
      options: [
        { key: "A", text: "Giúp cho việc bán các công cụ tài chính trở nên dễ dàng hơn, từ đó dễ dàng tăng vốn" },
        { key: "B", text: "Tăng vốn cho doanh nghiệp bằng cách bán chứng khoán" },
        { key: "C", text: "Giúp Chính phủ dễ dàng tăng thuế" },
        { key: "D", text: "Tạo dựng một thị trường cho các trung tâm mới xây dựng" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 34",
      explanation: {
        correctReason: "Thị trường thứ cấp giúp bán lại các công cụ tài chính dễ dàng hơn (tạo tính thanh khoản), làm chứng khoán hấp dẫn hơn và nhờ đó doanh nghiệp dễ dàng huy động vốn hơn trên thị trường sơ cấp.",
        wrongReasons: {
          "B": "Bán chứng khoán tăng vốn trực tiếp cho DN là chức năng của thị trường SƠ CẤP.",
          "C": "Không phải chức năng của thị trường thứ cấp.",
          "D": "Không liên quan."
        },
        tip: "Thứ cấp không trực tiếp tăng vốn mà tạo thanh khoản → gián tiếp giúp DN dễ tăng vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q035",
      chapter: 6,
      type: "mcq",
      question: "Giá cả của chứng khoán trên thị trường thứ cấp càng cao thì các công ty có thể huy động càng...... vốn bằng cách bán chứng khoán trên thị trường......",
      options: [
        { key: "A", text: "Nhiều, sơ cấp" },
        { key: "B", text: "Nhiều, thứ cấp" },
        { key: "C", text: "Ít, sơ cấp" },
        { key: "D", text: "Ít, thứ cấp" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 35",
      explanation: {
        correctReason: "Giá chứng khoán trên thị trường thứ cấp càng cao chứng tỏ thị trường định giá công ty cao, nên khi công ty phát hành thêm trên thị trường SƠ CẤP sẽ bán được giá cao và huy động được càng NHIỀU vốn.",
        wrongReasons: {
          "B": "Công ty không trực tiếp huy động vốn trên thị trường thứ cấp.",
          "C": "Ngược chiều: giá càng cao thì huy động càng nhiều, không phải ít.",
          "D": "Sai cả hai vế."
        },
        tip: "Giá thứ cấp ↑ → Huy động NHIỀU vốn hơn trên thị trường SƠ CẤP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q036",
      chapter: 6,
      type: "mcq",
      question: "Khi trên thị trường thứ cấp, những người bán và mua chứng khoán gặp nhau tại một địa điểm trung tâm để thực hiện mua bán trao đổi, thị trường đó được gọi là?",
      options: [
        { key: "A", text: "Sở giao dịch" },
        { key: "B", text: "Thị trường OTC" },
        { key: "C", text: "Thị trường chung" },
        { key: "D", text: "Thị trường hàng hóa" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 36",
      explanation: {
        correctReason: "Thị trường thứ cấp nơi người mua và người bán (thông qua thành viên môi giới) gặp nhau tại một địa điểm trung tâm để giao dịch được gọi là Sở giao dịch (thị trường tập trung).",
        wrongReasons: {
          "B": "Thị trường OTC là thị trường phi tập trung, không có địa điểm trung tâm.",
          "C": "Không phải thuật ngữ phân loại thị trường tài chính.",
          "D": "Thị trường hàng hóa giao dịch hàng hóa vật chất, không phải chứng khoán."
        },
        tip: "Địa điểm trung tâm = Sở giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q037",
      chapter: 6,
      type: "mcq",
      question: "Thị trường tài chính mà trên đó chỉ có các công cụ nợ ngắn hạn được giao dịch được gọi là?",
      options: [
        { key: "A", text: "Thị trường trái phiếu" },
        { key: "B", text: "Thị trường tiền tệ" },
        { key: "C", text: "Thị trường vốn" },
        { key: "D", text: "Thị trường cổ phiếu" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 37",
      explanation: {
        correctReason: "Thị trường chỉ giao dịch các công cụ nợ ngắn hạn (thời hạn đáo hạn dưới 1 năm) được gọi là Thị trường tiền tệ.",
        wrongReasons: {
          "A": "Trái phiếu là công cụ nợ trung và dài hạn.",
          "C": "Thị trường vốn giao dịch công cụ nợ dài hạn và vốn cổ phần.",
          "D": "Cổ phiếu là công cụ vốn vô thời hạn."
        },
        tip: "Chỉ công cụ nợ ngắn hạn = Thị trường tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q038",
      chapter: 6,
      type: "mcq",
      question: "Các công cụ vốn cổ phần được giao dịch trên thị trường?",
      options: [
        { key: "A", text: "Tiền tệ" },
        { key: "B", text: "Trái phiếu" },
        { key: "C", text: "Vốn" },
        { key: "D", text: "Hàng hóa" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 38",
      explanation: {
        correctReason: "Các công cụ vốn cổ phần (cổ phiếu) không có thời hạn nên được giao dịch trên Thị trường vốn.",
        wrongReasons: {
          "A": "Thị trường tiền tệ chỉ giao dịch công cụ nợ ngắn hạn.",
          "B": "Thị trường trái phiếu chỉ giao dịch công cụ nợ dài hạn.",
          "D": "Thị trường hàng hóa không giao dịch cổ phiếu."
        },
        tip: "Vốn cổ phần (cổ phiếu) → Thị trường Vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q039",
      chapter: 6,
      type: "mcq",
      question: "Trái phiếu kho bạc Mỹ không trả lãi nhưng được bán ở dạng ............... Điều này có nghĩa là, bạn sẽ mua nó với giá thấp hơn so với lúc bạn nhận được khi đáo hạn",
      options: [
        { key: "A", text: "Cao hơn" },
        { key: "B", text: "Ký quỹ" },
        { key: "C", text: "Mặc định" },
        { key: "D", text: "Chiết khấu" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 39",
      explanation: {
        correctReason: "Tín phiếu / trái phiếu chiết khấu không trả lãi định kỳ mà được bán ở dạng CHIẾT KHẤU (giá mua thấp hơn mệnh giá); phần chênh lệch giữa mệnh giá nhận được khi đáo hạn và giá mua chính là tiền lãi.",
        wrongReasons: {
          "A": "Bán cao hơn mệnh giá không phải hình thức của công cụ không trả lãi.",
          "B": "Ký quỹ là hình thức bảo đảm giao dịch.",
          "C": "Không phải thuật ngữ tài chính đúng nghĩa."
        },
        tip: "Không trả lãi định kỳ, mua giá thấp hơn mệnh giá = Bán CHIẾT KHẤU."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q040",
      chapter: 6,
      type: "mcq",
      question: "Tín phiếu kho bạc Mỹ được coi là công cụ an toàn nhất trong tất cả các công cụ trên thị trường tiền tệ bởi vì nó không có rủi ro",
      options: [
        { key: "A", text: "Lạm phát" },
        { key: "B", text: "Vỡ nợ" },
        { key: "C", text: "Thanh khoản" },
        { key: "D", text: "Chính sách" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 40",
      explanation: {
        correctReason: "Tín phiếu kho bạc Mỹ do Chính phủ Mỹ phát hành (có quyền thu thuế và phát hành tiền) nên được coi là gần như không có rủi ro VỠ NỢ — an toàn nhất trên thị trường tiền tệ.",
        wrongReasons: {
          "A": "Tín phiếu kho bạc vẫn chịu rủi ro lạm phát làm giảm sức mua thực tế.",
          "C": "Tính thanh khoản rất cao nhưng lý do cốt lõi khiến nó 'an toàn nhất' là không có rủi ro vỡ nợ.",
          "D": "Không phải loại rủi ro chính được nhắc đến."
        },
        tip: "Tín phiếu kho bạc Mỹ = Không có rủi ro VỠ NỢ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q041",
      chapter: 6,
      type: "mcq",
      question: "Một công cụ nợ ngắn hạn được phát hành bởi các công ty lớn được gọi là?",
      options: [
        { key: "A", text: "Thương phiếu" },
        { key: "B", text: "Trái phiếu công ty" },
        { key: "C", text: "Trái phiếu địa phương" },
        { key: "D", text: "Khoản thế chấp thương mại" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 41",
      explanation: {
        correctReason: "Thương phiếu (Commercial Paper) là công cụ nợ ngắn hạn do các công ty lớn, có uy tín tín dụng cao phát hành để huy động vốn ngắn hạn.",
        wrongReasons: {
          "B": "Trái phiếu công ty là công cụ nợ dài hạn.",
          "C": "Trái phiếu địa phương do chính quyền địa phương phát hành và là dài hạn.",
          "D": "Khoản thế chấp thương mại là công cụ dài hạn."
        },
        tip: "Nợ ngắn hạn + Công ty lớn phát hành = Thương phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q042",
      chapter: 6,
      type: "mcq",
      question: "Loại công cụ nợ bán ra bởi NHTM cho những người gửi tiền mà trả lãi suất hàng năm theo số lượng nhất định và trả lại toàn bộ giá trị mua ban đầu khi đáo hạn được gọi là?",
      options: [
        { key: "A", text: "Thương phiếu" },
        { key: "B", text: "Chứng chỉ tiền gửi có thể chuyển nhượng" },
        { key: "C", text: "Trái phiếu địa phương" },
        { key: "D", text: "Quỹ liên bang" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 42",
      explanation: {
        correctReason: "Chứng chỉ tiền gửi có thể chuyển nhượng (CD) do NHTM bán cho người gửi tiền, trả lãi định kỳ theo tỷ lệ xác định và hoàn trả toàn bộ số tiền gốc ban đầu khi đáo hạn.",
        wrongReasons: {
          "A": "Thương phiếu do công ty lớn phát hành, không phải bán cho người gửi tiền NHTM.",
          "C": "Trái phiếu địa phương do chính quyền địa phương phát hành.",
          "D": "Quỹ liên bang là khoản vay qua đêm giữa các ngân hàng tại Fed."
        },
        tip: "NHTM bán cho người gửi tiền → Chứng chỉ tiền gửi (CD)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q043",
      chapter: 6,
      type: "mcq",
      question: "Trong các công cụ dưới đây, đâu là công cụ tài chính ngắn hạn?",
      options: [
        { key: "A", text: "Hợp đồng mua lại" },
        { key: "B", text: "Cổ phiếu của hãng Walt Disney" },
        { key: "C", text: "Trái phiếu chính phủ với thời gian đáo hạn là 4 năm" },
        { key: "D", text: "Món cầm cố" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 43",
      explanation: {
        correctReason: "Hợp đồng mua lại (Repo) thường có kỳ hạn rất ngắn (vài ngày đến vài tuần), là công cụ tài chính ngắn hạn của thị trường tiền tệ.",
        wrongReasons: {
          "B": "Cổ phiếu là công cụ vô thời hạn (thị trường vốn).",
          "C": "Trái phiếu kỳ hạn 4 năm là công cụ trung/dài hạn (thị trường vốn).",
          "D": "Món cầm cố là công cụ dài hạn (thị trường vốn)."
        },
        tip: "Repo (Hợp đồng mua lại) = siêu ngắn hạn (thị trường tiền tệ)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q044",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây được giao dịch trên thị trường tiền tệ?",
      options: [
        { key: "A", text: "Trái phiếu Chính phủ" },
        { key: "B", text: "Tín phiếu kho bạc Mỹ" },
        { key: "C", text: "Trái phiếu công ty" },
        { key: "D", text: "Chứng khoán của một tổ chức Chính phủ Mỹ" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 44",
      explanation: {
        correctReason: "Tín phiếu kho bạc Mỹ là công cụ nợ ngắn hạn (< 1 năm) nên được giao dịch trên thị trường tiền tệ.",
        wrongReasons: {
          "A": "Trái phiếu Chính phủ là công cụ dài hạn (thị trường vốn).",
          "C": "Trái phiếu công ty là công cụ dài hạn (thị trường vốn).",
          "D": "Chứng khoán cơ quan Chính phủ Mỹ là công cụ thị trường vốn."
        },
        tip: "Tín phiếu = Tiền tệ; Trái phiếu = Vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q045",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây được giao dịch trên thị trường tiền tệ?",
      options: [
        { key: "A", text: "Khoản cho vay thương mại của NHTM" },
        { key: "B", text: "Thương phiếu" },
        { key: "C", text: "Trái phiếu Chính phủ" },
        { key: "D", text: "Món cầm cố" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 45",
      explanation: {
        correctReason: "Thương phiếu là công cụ nợ ngắn hạn được mua bán giao dịch trên thị trường tiền tệ.",
        wrongReasons: {
          "A": "Khoản cho vay thương mại của NHTM (theo phân loại giáo trình Mishkin) xếp vào công cụ thị trường vốn / hợp đồng tín dụng.",
          "C": "Trái phiếu Chính phủ thuộc thị trường vốn.",
          "D": "Món cầm cố thuộc thị trường vốn."
        },
        tip: "Thương phiếu là công cụ điển hình của Thị trường tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q046",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây không được giao dịch trên thị trường tiền tệ?",
      options: [
        { key: "A", text: "Món cầm cố" },
        { key: "B", text: "Tín phiếu kho bạc Mỹ" },
        { key: "C", text: "Chứng chỉ tiền gửi có thể chuyển nhượng" },
        { key: "D", text: "Thương phiếu" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 46",
      explanation: {
        correctReason: "Món cầm cố (vay thế chấp bất động sản) là công cụ dài hạn thuộc thị trường vốn, không giao dịch trên thị trường tiền tệ.",
        wrongReasons: {
          "B": "Tín phiếu kho bạc Mỹ là công cụ thị trường tiền tệ.",
          "C": "CD có thể chuyển nhượng là công cụ thị trường tiền tệ.",
          "D": "Thương phiếu là công cụ thị trường tiền tệ."
        },
        tip: "Món cầm cố = dài hạn → Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q047",
      chapter: 6,
      type: "mcq",
      question: "Những công cụ vốn cổ phần và nợ với thời gian đáo hạn hơn một năm được gọi là những công cụ giao dịch trên thị trường",
      options: [
        { key: "A", text: "Thị trường vốn" },
        { key: "B", text: "Thị trường tiền tệ" },
        { key: "C", text: "Dự trữ liên bang" },
        { key: "D", text: "Thị trường liên ngân hàng" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 47",
      explanation: {
        correctReason: "Các công cụ vốn cổ phần và công cụ nợ có thời hạn đáo hạn trên 1 năm đều được giao dịch trên Thị trường vốn.",
        wrongReasons: {
          "B": "Thị trường tiền tệ chỉ giao dịch công cụ nợ dưới 1 năm.",
          "C": "Dự trữ liên bang (Fed) là NHTW Mỹ, không phải tên thị trường.",
          "D": "Thị trường liên ngân hàng là thị trường vốn ngắn hạn giữa các ngân hàng."
        },
        tip: "Vốn cổ phần + Nợ > 1 năm = Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q048",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây được giao dịch trên thị trường vốn?",
      options: [
        { key: "A", text: "Trái phiếu công ty" },
        { key: "B", text: "Tín phiếu kho bạc Nhà nước" },
        { key: "C", text: "Chứng chỉ tiền gửi có thể chuyển nhượng" },
        { key: "D", text: "Hợp đồng mua lại" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 48",
      explanation: {
        correctReason: "Trái phiếu công ty là công cụ nợ trung và dài hạn, được giao dịch trên thị trường vốn.",
        wrongReasons: {
          "B": "Tín phiếu kho bạc thuộc thị trường tiền tệ.",
          "C": "CD có thể chuyển nhượng thuộc thị trường tiền tệ.",
          "D": "Hợp đồng mua lại (Repo) thuộc thị trường tiền tệ."
        },
        tip: "Thấy 'Trái phiếu' → Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q049",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây không được giao dịch trên thị trường vốn?",
      options: [
        { key: "A", text: "Chứng khoán của các công ty Chính phủ Mỹ" },
        { key: "B", text: "Trái phiếu Chính phủ và chính quyền địa phương" },
        { key: "C", text: "Hợp đồng mua lại" },
        { key: "D", text: "Trái phiếu công ty" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 49",
      explanation: {
        correctReason: "Hợp đồng mua lại (Repo) là công cụ nợ rất ngắn hạn của thị trường tiền tệ, không giao dịch trên thị trường vốn.",
        wrongReasons: {
          "A": "Chứng khoán cơ quan Chính phủ Mỹ là công cụ thị trường vốn.",
          "B": "Trái phiếu Chính phủ và địa phương là công cụ thị trường vốn.",
          "D": "Trái phiếu công ty là công cụ thị trường vốn."
        },
        tip: "Hợp đồng mua lại (Repo) luôn thuộc Thị trường tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q050",
      chapter: 6,
      type: "mcq",
      question: "Thị trường mà tại đó vốn được chuyển từ những người thừa vốn sang những người cần vốn được gọi là?",
      options: [
        { key: "A", text: "Thị trường hàng hóa" },
        { key: "B", text: "Thị trường vốn khả dụng" },
        { key: "C", text: "Thị trường phái sinh" },
        { key: "D", text: "Thị trường tài chính" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 50",
      explanation: {
        correctReason: "Thị trường tài chính là nơi luân chuyển vốn từ những người thừa vốn (tiết kiệm) sang những người cần vốn (đầu tư, chi tiêu).",
        wrongReasons: {
          "A": "Thị trường hàng hóa trao đổi hàng hóa – dịch vụ vật chất.",
          "B": "Không phải định nghĩa bao quát của thị trường dẫn vốn.",
          "C": "Thị trường phái sinh chỉ là một phân khúc giao dịch hợp đồng phái sinh."
        },
        tip: "Thừa vốn → Cần vốn = Định nghĩa Thị trường tài chính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q051",
      chapter: 6,
      type: "mcq",
      question: "Thị trường mà công chúng đầu tư ít có thông tin và cơ hội tham gia là?",
      options: [
        { key: "A", text: "Thị trường sơ cấp" },
        { key: "B", text: "Thị trường thứ cấp" },
        { key: "C", text: "Thị trường cấp 3" },
        { key: "D", text: "Thị trường bất động sản" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 51",
      explanation: {
        correctReason: "Trên thị trường sơ cấp, chứng khoán mới phát hành thường được phân phối qua tổ chức bảo lãnh phát hành (ngân hàng đầu tư) tới các nhà đầu tư lớn/tổ chức, nên công chúng đầu tư ít có thông tin và cơ hội tham gia hơn so với thị trường thứ cấp.",
        wrongReasons: {
          "B": "Thị trường thứ cấp mở rộng công khai cho mọi nhà đầu tư cá nhân tham gia.",
          "C": "Không phải đáp án chuẩn theo giáo trình.",
          "D": "Không thuộc phân loại thị trường chứng khoán."
        },
        tip: "Công chúng ít thông tin & ít cơ hội tham gia = Thị trường SƠ CẤP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q052",
      chapter: 6,
      type: "mcq",
      question: "Nhận định nào sau đây là sai khi nói tới thị trường thứ cấp?",
      options: [
        { key: "A", text: "Huy động vốn đầu tư" },
        { key: "B", text: "Tạo cơ hội đầu tư cho công chúng" },
        { key: "C", text: "Tạo tính thanh khoản cho chứng khoán" },
        { key: "D", text: "Là nơi chuyển đổi sở hữu chứng khoán" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 52",
      explanation: {
        correctReason: "Thị trường thứ cấp KHÔNG trực tiếp huy động vốn đầu tư cho tổ chức phát hành (tiền chỉ luân chuyển giữa các nhà đầu tư với nhau); huy động vốn là vai trò của thị trường sơ cấp.",
        wrongReasons: {
          "B": "Đúng với thị trường thứ cấp.",
          "C": "Đúng với thị trường thứ cấp.",
          "D": "Đúng với thị trường thứ cấp."
        },
        tip: "Thị trường thứ cấp: KHÔNG huy động vốn mới cho DN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q053",
      chapter: 6,
      type: "mcq",
      question: "Cổ phiếu của Ngân hàng Vietcombank được giao dịch trên:",
      options: [
        { key: "A", text: "Thị trường tiền tệ" },
        { key: "B", text: "Thị trường nợ" },
        { key: "C", text: "Thị trường chứng khoán" },
        { key: "D", text: "Thị trường phái sinh" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 53",
      explanation: {
        correctReason: "Cổ phiếu Vietcombank (mã VCB) được niêm yết và giao dịch trên thị trường chứng khoán (Sở GDCK TP.HCM – HOSE).",
        wrongReasons: {
          "A": "Thị trường tiền tệ chỉ giao dịch công cụ nợ ngắn hạn.",
          "B": "Cổ phiếu là công cụ vốn, không thuộc thị trường nợ.",
          "D": "Cổ phiếu cơ sở không phải hợp đồng phái sinh."
        },
        tip: "Cổ phiếu niêm yết (VCB) → Thị trường chứng khoán."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q054",
      chapter: 6,
      type: "mcq",
      question: "Giả định rằng bạn là nhà đầu tư chứng khoán ngại rủi ro, bạn sẽ chọn phương án nào sau đây?",
      options: [
        { key: "A", text: "Đầu tư vào chứng khoán trên thị trường phi tập trung" },
        { key: "B", text: "Đầu tư vào chứng khoán của công ty niêm yết trên sở giao dịch" },
        { key: "C", text: "Giao dịch trực tiếp với người bán cổ phiếu công ty" },
        { key: "D", text: "Cả ba phương án trên đều rủi ro như nhau" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 54",
      explanation: {
        correctReason: "Nhà đầu tư ngại rủi ro nên chọn chứng khoán niêm yết trên Sở giao dịch vì các công ty niêm yết phải đáp ứng tiêu chuẩn chặt chẽ, công bố thông tin minh bạch, được giám sát tốt và có thanh khoản cao hơn.",
        wrongReasons: {
          "A": "Thị trường phi tập trung (OTC) có yêu cầu niêm yết và minh bạch thấp hơn, rủi ro cao hơn.",
          "C": "Giao dịch trực tiếp có rủi ro đối tác và thiếu thông tin rất lớn.",
          "D": "Mức rủi ro giữa 3 kênh khác nhau rõ rệt."
        },
        tip: "Ngại rủi ro → Chọn cổ phiếu niêm yết trên Sở giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q055",
      chapter: 6,
      type: "mcq",
      question: "Nhà đầu tư mua trái phiếu để tận dụng chênh lệch giá khi?",
      options: [
        { key: "A", text: "Dự báo lãi suất tăng trong thời gian tới" },
        { key: "B", text: "Dự báo lãi suất giảm trong thời gian tới" },
        { key: "C", text: "Dự báo lãi suất không đổi trong thời gian tới" },
        { key: "D", text: "Sự thay đổi lãi suất không có ảnh hưởng gì tới quyết định của nhà đầu tư" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 55",
      explanation: {
        correctReason: "Giá trái phiếu biến động ngược chiều với lãi suất thị trường: khi dự báo lãi suất giảm trong thời gian tới, giá trái phiếu sẽ tăng lên, nên nhà đầu tư mua vào để hưởng chênh lệch giá (lãi vốn).",
        wrongReasons: {
          "A": "Nếu lãi suất tăng thì giá trái phiếu sẽ giảm (bị lỗ vốn).",
          "C": "Lãi suất không đổi thì không có chênh lệch giá do lãi suất.",
          "D": "Lãi suất là nhân tố ảnh hưởng trực tiếp nhất tới giá trái phiếu."
        },
        tip: "Dự báo lãi suất ↓ → Giá TP ↑ → Mua TP ăn chênh lệch giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q056",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây có tính lỏng và độ an toàn cao nhất?",
      options: [
        { key: "A", text: "Tín phiếu kho bạc" },
        { key: "B", text: "Chứng chỉ tiền gửi" },
        { key: "C", text: "Thương phiếu" },
        { key: "D", text: "Hợp đồng mua lại" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 56",
      explanation: {
        correctReason: "Tín phiếu kho bạc có tính lỏng (thanh khoản) và độ an toàn cao nhất trong các công cụ thị trường tiền tệ vì do Chính phủ phát hành, kỳ hạn ngắn và thị trường thứ cấp rất sôi động.",
        wrongReasons: {
          "B": "CD do NHTM phát hành, độ an toàn thấp hơn Chính phủ.",
          "C": "Thương phiếu do doanh nghiệp phát hành, có rủi ro vỡ nợ cao hơn.",
          "D": "Repo kém lỏng hơn tín phiếu kho bạc trên thị trường thứ cấp."
        },
        tip: "Tính lỏng + An toàn cao nhất = Tín phiếu kho bạc."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q057",
      chapter: 6,
      type: "mcq",
      question: "Trong trường hợp công ty cổ phần phá sản hoặc giải thể thì:",
      options: [
        { key: "A", text: "Người nắm giữ cổ phiếu phổ thông sẽ được trả trước cổ phiếu ưu đãi" },
        { key: "B", text: "Người nắm giữ trái phiếu được trả trước cổ phiếu" },
        { key: "C", text: "Người nắm giữ trái phiếu được đảm bảo rằng mình sẽ thu hồi được vốn cho vay" },
        { key: "D", text: "Tất cả các phương án trên đều sai" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 57",
      explanation: {
        correctReason: "Khi công ty cổ phần phá sản hoặc giải thể, người nắm giữ trái phiếu (chủ nợ) được ưu tiên thanh toán trước các cổ đông (người nắm giữ cổ phiếu).",
        wrongReasons: {
          "A": "Sai ngược: cổ phiếu ưu đãi được thanh toán trước cổ phiếu phổ thông.",
          "C": "Sai vì trái chủ chỉ được ưu tiên thanh toán trước chứ không chắc chắn 100% thu hồi đủ vốn nếu tài sản thanh lý không đủ.",
          "D": "Sai vì B đúng."
        },
        tip: "Khi phá sản: Chủ nợ (trái phiếu) → Cổ phiếu ưu đãi → Cổ phiếu phổ thông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q058",
      chapter: 6,
      type: "mcq",
      question: "Thị trường phi tập trung (OTC) có đặc điểm là:",
      options: [
        { key: "A", text: "Không có địa điểm giao dịch tập trung giữa người mua và người bán" },
        { key: "B", text: "Chứng khoán được giao dịch trên thị trường là các chứng khoán chưa đủ tiêu chuẩn niêm yết trên sở giao dịch" },
        { key: "C", text: "Cơ chế xác lập giá là thương lượng giá giữa bên mua và bên bán" },
        { key: "D", text: "Tất cả các phương án trên" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 58",
      explanation: {
        correctReason: "Cả 3 đặc điểm trên đều đúng với thị trường OTC: không có địa điểm giao dịch tập trung, chủ yếu giao dịch chứng khoán chưa đủ điều kiện niêm yết trên sở giao dịch, và giá được xác lập theo cơ chế thương lượng trực tiếp.",
        wrongReasons: {
          "A": "Đúng nhưng chưa đủ.",
          "B": "Đúng nhưng chưa đủ.",
          "C": "Đúng nhưng chưa đủ."
        },
        tip: "OTC = Không sàn tập trung + CK chưa đủ chuẩn niêm yết + Thương lượng giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q059",
      chapter: 6,
      type: "mcq",
      question: "Thị trường tiền tệ liên ngân hàng là thị trường?",
      options: [
        { key: "A", text: "Thị trường vốn ngắn hạn" },
        { key: "B", text: "Thị trường vốn dài hạn" },
        { key: "C", text: "Thị trường dành cho các NHTM" },
        { key: "D", text: "Là thị trường vốn ngắn hạn và là nơi dành cho các ngân hàng, các tổ chức tín dụng khác" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 59",
      explanation: {
        correctReason: "Thị trường tiền tệ liên ngân hàng là thị trường vốn ngắn hạn chuyên dành cho các ngân hàng và các tổ chức tín dụng khác vay mượn lẫn nhau để điều hòa thanh khoản.",
        wrongReasons: {
          "A": "Đúng nhưng thiếu đối tượng tham gia.",
          "B": "Sai vì là thị trường vốn ngắn hạn.",
          "C": "Thiếu tính chất ngắn hạn và các tổ chức tín dụng khác."
        },
        tip: "Liên ngân hàng = Vốn ngắn hạn + Ngân hàng & TCTD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q060",
      chapter: 6,
      type: "mcq",
      question: "Người cho vay luôn có ít thông tin về khả năng trả nợ của những người đi vay, điều này phản ánh?",
      options: [
        { key: "A", text: "Tính kinh tế nhờ quy mô" },
        { key: "B", text: "Tính kinh tế nhờ phạm vi" },
        { key: "C", text: "Thông tin bất cân xứng" },
        { key: "D", text: "Tỷ suất lợi nhuận cận biên giảm dần" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 60",
      explanation: {
        correctReason: "Tình trạng một bên giao dịch (người cho vay) có ít thông tin hơn bên kia (người đi vay) về rủi ro và khả năng trả nợ được gọi là Thông tin bất cân xứng (asymmetric information).",
        wrongReasons: {
          "A": "Tính kinh tế nhờ quy mô nói về giảm chi phí bình quân khi quy mô tăng.",
          "B": "Tính kinh tế nhờ phạm vi nói về lợi thế cung cấp nhiều dịch vụ cùng lúc.",
          "D": "Quy luật trong kinh tế vi mô về sản xuất."
        },
        tip: "Một bên biết nhiều, một bên biết ít = Thông tin bất cân xứng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q061",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nào sau đây không có thời hạn cụ thể?",
      options: [
        { key: "A", text: "Tín phiếu" },
        { key: "B", text: "Trái phiếu kho bạc" },
        { key: "C", text: "Cổ phiếu phổ thông" },
        { key: "D", text: "Tất cả các phương án trên" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 61",
      explanation: {
        correctReason: "Cổ phiếu phổ thông là công cụ vốn vô thời hạn, tồn tại cùng với sự tồn tại của doanh nghiệp.",
        wrongReasons: {
          "A": "Tín phiếu có thời hạn ngắn cụ thể (dưới 1 năm).",
          "B": "Trái phiếu kho bạc có kỳ hạn đáo hạn cụ thể.",
          "D": "Sai vì A và B có thời hạn."
        },
        tip: "Vô thời hạn = Cổ phiếu phổ thông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q062",
      chapter: 6,
      type: "mcq",
      question: "Một trái phiếu bị đánh tụt xếp hạng tín dụng. Điều này có nghĩa là?",
      options: [
        { key: "A", text: "Giá trái phiếu tăng lên" },
        { key: "B", text: "Giá trái phiếu giảm xuống" },
        { key: "C", text: "Rủi ro của trái phiếu tăng lên" },
        { key: "D", text: "Rủi ro của trái phiếu giảm xuống" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 62",
      explanation: {
        correctReason: "Khi trái phiếu bị hạ xếp hạng tín dụng, rủi ro vỡ nợ cao hơn nên nhà đầu tư yêu cầu lợi tức (lãi suất) cao hơn → thị giá của trái phiếu giảm xuống (đáp án chuẩn chọn B).",
        wrongReasons: {
          "A": "Ngược chiều: hạ xếp hạng làm giá giảm.",
          "C": "Mặc dù rủi ro vỡ nợ cao hơn là nguyên nhân, nhưng đáp án gốc của giáo trình chọn kết quả trực tiếp trên thị trường là B (giá trái phiếu giảm xuống).",
          "D": "Sai ngược."
        },
        tip: "Tụt xếp hạng tín dụng → Lợi tức yêu cầu ↑ → Giá trái phiếu ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q063",
      chapter: 6,
      type: "mcq",
      question: "Chứng khoán được bán lần đầu tiên trên thị trường .............., rồi sau đó được giao dịch trên thị trường ..............",
      options: [
        { key: "A", text: "Thị trường tiền tệ, thị trường vốn" },
        { key: "B", text: "Thị trường vốn, thị trường tiền tệ" },
        { key: "C", text: "Thị trường ngân hàng, thị trường thứ cấp" },
        { key: "D", text: "Thị trường sơ cấp, thị trường thứ cấp" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 63",
      explanation: {
        correctReason: "Chứng khoán được phát hành bán lần đầu trên thị trường SƠ CẤP, sau đó được các nhà đầu tư mua đi bán lại trên thị trường THỨ CẤP.",
        wrongReasons: {
          "A": "Tiền tệ và vốn phân chia theo kỳ hạn, không theo trình tự phát hành.",
          "B": "Tương tự, sai tiêu chí.",
          "C": "Không có khái niệm 'thị trường ngân hàng' cho việc bán lần đầu chứng khoán."
        },
        tip: "Lần đầu = Sơ cấp → Mua bán lại = Thứ cấp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q064",
      chapter: 6,
      type: "mcq",
      question: "Các công cụ tài chính bao gồm?",
      options: [
        { key: "A", text: "Các loại giấy tờ có giá được mua bán trên thị trường tài chính" },
        { key: "B", text: "Cổ phiếu ưu đãi và phiếu nợ chuyển đổi" },
        { key: "C", text: "Thương phiếu và những bảo lãnh của ngân hàng" },
        { key: "D", text: "Các phương tiện thanh toán không dùng tiền mặt" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 64",
      explanation: {
        correctReason: "Công cụ tài chính là khái niệm bao quát chỉ tất cả các loại giấy tờ có giá được mua bán trên thị trường tài chính.",
        wrongReasons: {
          "B": "Chỉ là một vài ví dụ cụ thể, không bao quát.",
          "C": "Chỉ là một vài ví dụ cụ thể, không bao quát.",
          "D": "Phương tiện thanh toán không dùng tiền mặt (thẻ, ủy nhiệm chi...) không đồng nghĩa với công cụ tài chính."
        },
        tip: "Công cụ tài chính = Các loại giấy tờ có giá mua bán trên TTTC."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q065",
      chapter: 6,
      type: "mcq",
      question: "Chứng khoán là gì?",
      options: [
        { key: "A", text: "Các giấy tờ có giá được mua bán trên thị trường tài chính" },
        { key: "B", text: "Cổ phiếu và trái phiếu các loại" },
        { key: "C", text: "Các giấy tờ có giá, mang lại thu nhập, quyền tham gia sở hữu hoặc đòi nợ, và được mua bán trên thị trường" },
        { key: "D", text: "Tín phiếu kho bạc và các loại thương phiếu" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 65",
      explanation: {
        correctReason: "Phương án C định nghĩa đầy đủ nhất bản chất chứng khoán: giấy tờ có giá, mang lại thu nhập, xác nhận quyền sở hữu (cổ phiếu) hoặc quyền đòi nợ (trái phiếu) và có thể mua bán trên thị trường.",
        wrongReasons: {
          "A": "Mới nêu hình thức, chưa nêu đầy đủ quyền lợi pháp lý (thu nhập, sở hữu/đòi nợ).",
          "B": "Mới liệt kê một phần ví dụ.",
          "D": "Mới liệt kê một phần công cụ ngắn hạn."
        },
        tip: "Chứng khoán = Giấy tờ có giá + Thu nhập + Quyền sở hữu/đòi nợ + Mua bán được."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q066",
      chapter: 6,
      type: "mcq",
      question: "Chức năng cơ bản nhất của thị trường chứng khoán là:",
      options: [
        { key: "A", text: "Cung cấp thông tin và định giá các doanh nghiệp" },
        { key: "B", text: "Chuyển giao vốn, biến tiết kiệm thành đầu tư" },
        { key: "C", text: "Dự báo \"sức khỏe\" của nền kinh tế, là kênh dẫn chuyển vốn quan trọng bậc nhất của nền kinh tế thị trường" },
        { key: "D", text: "Định giá doanh nghiệp, cung cấp thông tin, tạo khả năng giám sát của nhà nước" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 66",
      explanation: {
        correctReason: "Chức năng cơ bản nhất của thị trường chứng khoán là dẫn vốn: chuyển giao vốn từ người tiết kiệm sang người đầu tư, biến tiết kiệm thành đầu tư.",
        wrongReasons: {
          "A": "Là chức năng phụ trợ, không phải cơ bản nhất.",
          "C": "Mô tả vai trò phong vũ biểu, không phải chức năng cơ bản nhất.",
          "D": "Là các vai trò đi kèm."
        },
        tip: "Chức năng cơ bản nhất của TTCK & TTTC = Chuyển giao vốn, biến tiết kiệm thành đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q067",
      chapter: 6,
      type: "mcq",
      question: "Chức năng duy nhất của thị trường tài chính là:",
      options: [
        { key: "A", text: "Chuyển giao vốn, biến tiết kiệm thành đầu tư" },
        { key: "B", text: "Tổ chức hoạt động tài chính" },
        { key: "C", text: "Tạo điều kiện cho các doanh nghiệp được quảng bá hoạt động và sản phẩm" },
        { key: "D", text: "Đáp ứng nhu cầu vay và cho vay của các chủ thể khác nhau trong nền kinh tế" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 67",
      explanation: {
        correctReason: "Chức năng cơ bản (duy nhất mang tính bản chất) của thị trường tài chính là chuyển giao vốn từ người tiết kiệm sang người đầu tư, biến tiết kiệm thành đầu tư.",
        wrongReasons: {
          "B": "Không phải định nghĩa chức năng TTTC.",
          "C": "Quảng bá sản phẩm không phải chức năng của TTTC.",
          "D": "Chưa bao quát cả huy động vốn cổ phần (không phải vay)."
        },
        tip: "Gặp câu 'chức năng cơ bản nhất / duy nhất của TTTC' → chọn ngay 'Chuyển giao vốn, biến tiết kiệm thành đầu tư'."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q068",
      chapter: 6,
      type: "mcq",
      question: "Sự hình thành và tồn tại song song giữa hoạt động của hệ thống ngân hàng và thị trường chứng khoán là vì:",
      options: [
        { key: "A", text: "Hai kênh truyền dẫn vốn này sẽ cạnh tranh tích cực với nhau, và kênh có hiệu quả hơn sẽ được tồn tại và phát triển" },
        { key: "B", text: "Hai kênh này sẽ bổ sung cho nhau do vậy đáp ứng đầy đủ nhu cầu về vốn đầu tư vì thỏa mãn mọi đối tượng có đặc điểm về ưa chuộng rủi ro của công chúng trong nền kinh tế" },
        { key: "C", text: "Thị trường chứng khoán là một đặc trưng cơ bản của nền kinh tế thị trường" },
        { key: "D", text: "Các ngân hàng sẽ bị phá sản nếu không có hoạt động của thị trường chứng khoán và ngược lại" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 68",
      explanation: {
        correctReason: "Hệ thống ngân hàng (kênh gián tiếp) và thị trường chứng khoán (kênh trực tiếp) bổ sung cho nhau, đáp ứng đầy đủ nhu cầu vốn và phù hợp với các mức độ ưa chuộng rủi ro khác nhau của công chúng.",
        wrongReasons: {
          "A": "Hai kênh không loại trừ nhau mà cùng tồn tại bổ trợ.",
          "C": "Chưa giải thích lý do kinh tế của sự tồn tại song song.",
          "D": "Khẳng định cực đoan, không đúng thực tế."
        },
        tip: "Ngân hàng + TTCK = Bổ sung cho nhau, thỏa mãn mọi khẩu vị rủi ro."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q069",
      chapter: 6,
      type: "mcq",
      question: "Thị trường OTC là?",
      options: [
        { key: "A", text: "Là thị trường vô hình, hoạt động suốt ngày đêm và ở khắp mọi nơi" },
        { key: "B", text: "Là sở giao dịch thứ hai của các nước có thị trường chứng khoán phát triển" },
        { key: "C", text: "Là thị trường mà các nhà buôn bán chứng khoán đứng ra mua bán chứng khoán theo kiểu giao dịch trực tiếp" },
        { key: "D", text: "Là thị trường bán buôn các loại chứng khoán" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 69",
      explanation: {
        correctReason: "Thị trường OTC là thị trường phi tập trung mà tại đó các nhà buôn bán (tự doanh, môi giới) chứng khoán đứng ra mua bán chứng khoán theo kiểu giao dịch trực tiếp, thương lượng với nhau.",
        wrongReasons: {
          "A": "Mô tả chung chung, không nêu bản chất giao dịch qua nhà buôn chứng khoán.",
          "B": "OTC không phải là một sở giao dịch tập trung.",
          "D": "Không chỉ bán buôn mà là giao dịch phi tập trung qua thương lượng."
        },
        tip: "OTC = Nhà buôn chứng khoán đứng ra mua bán trực tiếp/thương lượng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q070",
      chapter: 6,
      type: "mcq",
      question: "Trong các công cụ sau đây, công cụ nào có tính an toàn cao nhất",
      options: [
        { key: "A", text: "Thương phiếu" },
        { key: "B", text: "Chứng chỉ tiền gửi" },
        { key: "C", text: "Cổ phiếu" },
        { key: "D", text: "Trái phiếu Chính phủ" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 70",
      explanation: {
        correctReason: "Trái phiếu Chính phủ có tính an toàn cao nhất trong 4 phương án vì được bảo đảm bằng uy tín và nguồn thu của Nhà nước (gần như không có rủi ro vỡ nợ).",
        wrongReasons: {
          "A": "Do doanh nghiệp phát hành, có rủi ro vỡ nợ cao hơn.",
          "B": "Do NHTM phát hành, kém an toàn hơn Chính phủ.",
          "C": "Cổ phiếu có độ an toàn thấp nhất."
        },
        tip: "An toàn nhất: Công cụ do Chính phủ phát hành (Tín phiếu KB / Trái phiếu CP)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q071",
      chapter: 6,
      type: "mcq",
      question: "Trong các công cụ tài chính sau, công cụ nào có độ an toàn thấp nhất?",
      options: [
        { key: "A", text: "Tín phiếu kho bạc" },
        { key: "B", text: "Trái phiếu Chính phủ" },
        { key: "C", text: "Trái phiếu ngân hàng" },
        { key: "D", text: "Cổ phiếu" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 71",
      explanation: {
        correctReason: "Cổ phiếu có độ an toàn thấp nhất vì cổ tức không cố định, giá biến động mạnh và cổ đông là người được thanh toán sau cùng khi công ty phá sản.",
        wrongReasons: {
          "A": "Tín phiếu kho bạc an toàn cao nhất.",
          "B": "Trái phiếu Chính phủ rất an toàn.",
          "C": "Trái phiếu ngân hàng là công cụ nợ, an toàn hơn cổ phiếu."
        },
        tip: "Độ an toàn thấp nhất = Cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q072",
      chapter: 6,
      type: "mcq",
      question: "Sắp xếp thứ tự theo mức độ an toàn giảm dần của các công cụ tài chính",
      options: [
        { key: "A", text: "Tín phiếu kho bạc, trái phiếu công ty, chứng chỉ tiền gửi, cổ phiếu" },
        { key: "B", text: "Tín phiếu kho bạc, chứng chỉ tiền gửi, trái phiếu chính phủ, trái phiếu công ty, cổ phiếu" },
        { key: "C", text: "Tín phiếu kho bạc, chứng chỉ tiền gửi, trái phiếu công ty, cổ phiếu" },
        { key: "D", text: "Tín phiếu kho bạc, chứng chỉ tiền gửi, cổ phiếu, trái phiếu công ty" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 72",
      explanation: {
        correctReason: "Thứ tự an toàn giảm dần đúng là: Tín phiếu kho bạc (Chính phủ, ngắn hạn) → Chứng chỉ tiền gửi (ngân hàng) → Trái phiếu công ty (doanh nghiệp, nợ) → Cổ phiếu (vốn chủ sở hữu, rủi ro cao nhất).",
        wrongReasons: {
          "A": "Sai khi xếp trái phiếu công ty an toàn hơn chứng chỉ tiền gửi ngân hàng.",
          "B": "Sai khi xếp chứng chỉ tiền gửi ngân hàng an toàn hơn trái phiếu Chính phủ.",
          "D": "Sai khi xếp cổ phiếu an toàn hơn trái phiếu công ty."
        },
        tip: "Chính phủ (TPKB) > Ngân hàng (CD) > Nợ DN (TP công ty) > Vốn DN (Cổ phiếu)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q073",
      chapter: 6,
      type: "mcq",
      question: "Chủ thể nào sau đây tham gia thị trường mở?",
      options: [
        { key: "A", text: "Ngân hàng Trung ương" },
        { key: "B", text: "Hộ gia đình" },
        { key: "C", text: "Doanh nghiệp nhà nước dưới hình thức các Tổng công ty" },
        { key: "D", text: "Doanh nghiệp ngoài quốc doanh với quy mô rất lớn" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 73",
      explanation: {
        correctReason: "Thị trường mở (OMO) là nơi Ngân hàng Trung ương mua bán giấy tờ có giá với các tổ chức tín dụng để điều hành chính sách tiền tệ; NHTW là chủ thể trung tâm tham gia và điều hành thị trường này.",
        wrongReasons: {
          "B": "Hộ gia đình không trực tiếp tham gia thị trường mở.",
          "C": "Doanh nghiệp nhà nước không tham gia thị trường mở.",
          "D": "Doanh nghiệp ngoài quốc doanh không tham gia thị trường mở."
        },
        tip: "Thị trường mở (OMO) = NHTW + các TCTD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q074",
      chapter: 6,
      type: "mcq",
      question: "Đặc trưng nào khiến cho thị trường chứng khoán bị coi là có tính chất \"may rủi\" giống với \"sòng bạc\"?",
      options: [
        { key: "A", text: "Rủi ro cao và tất cả người tham gia đều giàu lên nhanh chóng" },
        { key: "B", text: "Tất cả tính toán đều mang tính tương đối" },
        { key: "C", text: "Rất nhộn nhịp và hấp dẫn, thích hợp với người thích mạo hiểm và có nhiều tiền" },
        { key: "D", text: "Nếu có vốn và bản lĩnh thì chắc chắn thắng" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 74",
      explanation: {
        correctReason: "Thị trường chứng khoán bị ví có tính 'may rủi' giống sòng bạc vì giá chứng khoán chịu tác động của rất nhiều yếu tố bất định nên mọi tính toán, phân tích dự báo đều chỉ mang tính tương đối.",
        wrongReasons: {
          "A": "Sai vì không phải tất cả người tham gia đều giàu lên nhanh chóng.",
          "C": "Mô tả cảm tính, không phải bản chất rủi ro.",
          "D": "Sai vì không có gì đảm bảo 'chắc chắn thắng' trên TTCK."
        },
        tip: "TTCK giống sòng bạc ở chỗ: Tất cả tính toán đều mang tính tương đối."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q075",
      chapter: 6,
      type: "mcq",
      question: "Mệnh đề nào dưới đây không đúng khi nói về công cụ nợ và công cụ vốn cổ phần?",
      options: [
        { key: "A", text: "Đều có thể là công cụ tài chính dài hạn" },
        { key: "B", text: "Đều có thể là công cụ tài chính ngắn hạn" },
        { key: "C", text: "Đều có quyền nhận thanh toán đối với một phần thu nhập của nhà phát hành" },
        { key: "D", text: "Đều giúp doanh nghiệp huy động vốn" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 75",
      explanation: {
        correctReason: "Mệnh đề B KHÔNG đúng: công cụ vốn cổ phần (cổ phiếu) không có thời hạn (vô thời hạn) nên KHÔNG thể là công cụ tài chính ngắn hạn.",
        wrongReasons: {
          "A": "Đúng vì cả hai đều có thể là công cụ dài hạn.",
          "C": "Đúng vì trái chủ nhận lãi, cổ đông nhận cổ tức từ thu nhập của nhà phát hành.",
          "D": "Đúng vì cả hai đều là kênh huy động vốn của doanh nghiệp."
        },
        tip: "Cổ phiếu vô thời hạn → KHÔNG thể là công cụ ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q076",
      chapter: 6,
      type: "mcq",
      question: "Cổ đông của doanh nghiệp được xem là:",
      options: [
        { key: "A", text: "Chủ nợ của doanh nghiệp" },
        { key: "B", text: "Các nhà môi giới của doanh nghiệp" },
        { key: "C", text: "Người nhận phần thanh toán sau cùng" },
        { key: "D", text: "Nhà bảo lãnh phát hành của doanh nghiệp" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 76",
      explanation: {
        correctReason: "Cổ đông là chủ sở hữu doanh nghiệp và là người nhận phần thanh toán sau cùng (residual claimant) — chỉ nhận thu nhập và tài sản còn lại sau khi doanh nghiệp đã thanh toán hết cho các chủ nợ.",
        wrongReasons: {
          "A": "Trái chủ / ngân hàng mới là chủ nợ.",
          "B": "Nhà môi giới là trung gian giao dịch chứng khoán.",
          "D": "Nhà bảo lãnh phát hành là công ty chứng khoán / ngân hàng đầu tư."
        },
        tip: "Cổ đông = Chủ sở hữu = Người nhận phần thanh toán sau cùng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q077",
      chapter: 6,
      type: "mcq",
      question: "Doanh nghiệp chỉ có thể huy động thêm vốn khi chứng khoán doanh nghiệp được bán trên:",
      options: [
        { key: "A", text: "Thị trường thứ cấp bởi ngân hàng đầu tư" },
        { key: "B", text: "Thị trường sơ cấp bởi ngân hàng đầu tư" },
        { key: "C", text: "Thị trường thứ cấp bởi môi giới chứng khoán" },
        { key: "D", text: "Thị trường thứ cấp bởi NHTM" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 77",
      explanation: {
        correctReason: "Doanh nghiệp chỉ huy động thêm vốn khi chứng khoán được bán lần đầu trên THỊ TRƯỜNG SƠ CẤP, thường thông qua ngân hàng đầu tư (tổ chức bảo lãnh phát hành).",
        wrongReasons: {
          "A": "Sai vì giao dịch trên thị trường thứ cấp không tạo vốn mới cho doanh nghiệp.",
          "C": "Sai vì thị trường thứ cấp chỉ chuyển nhượng giữa các nhà đầu tư.",
          "D": "Sai vì là thị trường thứ cấp."
        },
        tip: "Huy động vốn mới = Thị trường SƠ CẤP + Ngân hàng đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q078",
      chapter: 6,
      type: "mcq",
      question: "Công cụ nợ ngắn hạn thường được phát hành bởi các công ty lớn là",
      options: [
        { key: "A", text: "Thương phiếu" },
        { key: "B", text: "Trái phiếu doanh nghiệp" },
        { key: "C", text: "Trái phiếu chính quyền địa phương" },
        { key: "D", text: "Vay thế chấp" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 78",
      explanation: {
        correctReason: "Thương phiếu là công cụ nợ ngắn hạn thường do các công ty lớn, có uy tín tín dụng phát hành.",
        wrongReasons: {
          "B": "Trái phiếu doanh nghiệp là công cụ nợ trung và dài hạn.",
          "C": "Do chính quyền địa phương phát hành và là dài hạn.",
          "D": "Vay thế chấp là công cụ dài hạn."
        },
        tip: "Công cụ nợ ngắn hạn của công ty lớn = Thương phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q079",
      chapter: 6,
      type: "mcq",
      question: "Một thị trường vốn phát triển sẽ góp phần",
      options: [
        { key: "A", text: "Giảm tỷ lệ tiết kiệm quốc gia" },
        { key: "B", text: "Tăng nguồn vốn dài hạn cho doanh nghiệp" },
        { key: "C", text: "Tăng chi phí vốn" },
        { key: "D", text: "Giảm cơ hội phân tán rủi ro" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 79",
      explanation: {
        correctReason: "Thị trường vốn phát triển giúp doanh nghiệp huy động nguồn vốn dài hạn dễ dàng hơn, đồng thời giảm chi phí vốn, tăng cơ hội phân tán rủi ro và khuyến khích tiết kiệm.",
        wrongReasons: {
          "A": "Ngược lại, thị trường vốn phát triển khuyến khích tiết kiệm.",
          "C": "Ngược lại, giúp giảm chi phí vốn.",
          "D": "Ngược lại, giúp tăng cơ hội đa dạng hóa phân tán rủi ro."
        },
        tip: "Thị trường vốn phát triển → Tăng vốn dài hạn cho DN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q080",
      chapter: 6,
      type: "mcq",
      question: "Thị trường tài chính không thực hiện chức năng nào sau đây?",
      options: [
        { key: "A", text: "Huy động vốn" },
        { key: "B", text: "Phân bổ vốn hiệu quả" },
        { key: "C", text: "Làm giảm rủi ro hệ thống về 0" },
        { key: "D", text: "Định giá tài sản" }
      ],
      correct: ["C"],
      source: "Chương 6 (PDF Ch.5) – Câu 80",
      explanation: {
        correctReason: "Thị trường tài chính KHÔNG thể làm giảm rủi ro hệ thống (rủi ro chung của toàn thị trường) về 0; đa dạng hóa chỉ có thể giảm rủi ro phi hệ thống.",
        wrongReasons: {
          "A": "Huy động vốn là chức năng của TTTC.",
          "B": "Phân bổ vốn hiệu quả là chức năng của TTTC.",
          "D": "Định giá tài sản là chức năng của TTTC."
        },
        tip: "Rủi ro hệ thống KHÔNG thể triệt tiêu về 0."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q081",
      chapter: 6,
      type: "mcq",
      question: "Trong các công cụ sau, công cụ phái sinh là:",
      options: [
        { key: "A", text: "Hợp đồng quyền chọn" },
        { key: "B", text: "Trái phiếu kho bạc" },
        { key: "C", text: "Cổ phiếu ưu đãi" },
        { key: "D", text: "Tín phiếu ngân hàng" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 81",
      explanation: {
        correctReason: "Hợp đồng quyền chọn (Option) là công cụ phái sinh có giá trị phụ thuộc vào tài sản cơ sở.",
        wrongReasons: {
          "B": "Trái phiếu kho bạc là công cụ cơ sở (nợ dài hạn).",
          "C": "Cổ phiếu ưu đãi là công cụ cơ sở (vốn).",
          "D": "Tín phiếu ngân hàng là công cụ cơ sở (nợ ngắn hạn)."
        },
        tip: "4 công cụ phái sinh: Kỳ hạn – Tương lai – Quyền chọn – Hoán đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q082",
      chapter: 6,
      type: "mcq",
      question: "Nhà đầu tư trên thị trường vốn cổ phần chủ yếu tìm kiếm:",
      options: [
        { key: "A", text: "Lợi nhuận từ chênh lệch tỷ giá" },
        { key: "B", text: "Thu nhập từ lãi suất" },
        { key: "C", text: "Lợi nhuận ngắn hạn" },
        { key: "D", text: "Lợi nhuận từ cổ tức và chênh lệch giá cổ phiếu" }
      ],
      correct: ["D"],
      source: "Chương 6 (PDF Ch.5) – Câu 82",
      explanation: {
        correctReason: "Nhà đầu tư cổ phiếu trên thị trường vốn cổ phần tìm kiếm lợi nhuận từ hai nguồn: cổ tức được chia và chênh lệch giá cổ phiếu (lãi vốn).",
        wrongReasons: {
          "A": "Chênh lệch tỷ giá thuộc thị trường ngoại hối.",
          "B": "Thu nhập từ lãi suất thuộc công cụ nợ (trái phiếu, tiền gửi).",
          "C": "Thị trường vốn cổ phần gắn với đầu tư dài hạn, không chỉ ngắn hạn."
        },
        tip: "Đầu tư cổ phiếu = Cổ tức + Chênh lệch giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q083",
      chapter: 6,
      type: "mcq",
      question: "Hợp đồng kỳ hạn là công cụ:",
      options: [
        { key: "A", text: "Thuộc thị trường phái sinh" },
        { key: "B", text: "Thuộc thị trường tiền tệ" },
        { key: "C", text: "Thuộc thị trường vốn" },
        { key: "D", text: "Thuộc thị trường sơ cấp" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 83",
      explanation: {
        correctReason: "Hợp đồng kỳ hạn (Forward) là một trong 4 công cụ phái sinh cơ bản, thuộc thị trường phái sinh.",
        wrongReasons: {
          "B": "Không phải công cụ nợ ngắn hạn của thị trường tiền tệ.",
          "C": "Không phải công cụ cơ sở của thị trường vốn.",
          "D": "Không phải công cụ phát hành lần đầu trên thị trường sơ cấp."
        },
        tip: "Hợp đồng kỳ hạn (Forward) → Thị trường phái sinh."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q084",
      chapter: 6,
      type: "mcq",
      question: "Khi lãi suất thị trường tăng mạnh, công cụ chịu rủi ro giá cao nhất là:",
      options: [
        { key: "A", text: "Tín phiếu Kho bạc" },
        { key: "B", text: "Trái phiếu dài hạn" },
        { key: "C", text: "Cổ phiếu ưu đãi" },
        { key: "D", text: "Chứng chỉ quỹ" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 84",
      explanation: {
        correctReason: "Trái phiếu dài hạn có thời gian đáo hạn dài nên giá rất nhạy cảm với biến động lãi suất thị trường — chịu rủi ro lãi suất (rủi ro giá) cao nhất khi lãi suất tăng mạnh.",
        wrongReasons: {
          "A": "Tín phiếu kho bạc kỳ hạn rất ngắn nên rủi ro giá rất thấp.",
          "C": "Đáp án chuẩn theo giáo trình nhấn mạnh trái phiếu dài hạn là công cụ nợ nhạy cảm lãi suất cao nhất.",
          "D": "Chứng chỉ quỹ phụ thuộc danh mục đầu tư đa dạng, không mặc định nhạy lãi suất như trái phiếu dài hạn."
        },
        tip: "Kỳ hạn càng dài → Rủi ro biến động giá do lãi suất càng lớn → Trái phiếu dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q085",
      chapter: 6,
      type: "mcq",
      question: "Giá cả minh bạch, cơ chế giao dịch tập trung là đặc điểm của:",
      options: [
        { key: "A", text: "Thị trường OTC" },
        { key: "B", text: "Thị trường tập trung (sở giao dịch)" },
        { key: "C", text: "Thị trường tiền tệ" },
        { key: "D", text: "Thị trường tín dụng chính thức" }
      ],
      correct: ["B"],
      source: "Chương 6 (PDF Ch.5) – Câu 85",
      explanation: {
        correctReason: "Cơ chế giao dịch tập trung (khớp lệnh công khai) và giá cả minh bạch là đặc điểm tiêu biểu của Thị trường tập trung (Sở giao dịch).",
        wrongReasons: {
          "A": "Thị trường OTC là phi tập trung, thương lượng giá, kém minh bạch hơn.",
          "C": "Thị trường tiền tệ chủ yếu giao dịch phi tập trung giữa các định chế.",
          "D": "Không có cơ chế khớp lệnh tập trung công khai giá."
        },
        tip: "Tập trung + Minh bạch giá = Sở giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c6-q086",
      chapter: 6,
      type: "mcq",
      question: "Thị trường tài chính góp phần giảm rủi ro thông tin thông qua:",
      options: [
        { key: "A", text: "Cơ chế minh bạch thông tin" },
        { key: "B", text: "Tăng thuế" },
        { key: "C", text: "Giảm số lượng công ty niêm yết" },
        { key: "D", text: "Giảm nhu cầu vay vốn" }
      ],
      correct: ["A"],
      source: "Chương 6 (PDF Ch.5) – Câu 86",
      explanation: {
        correctReason: "Thị trường tài chính góp phần giảm rủi ro thông tin (thông tin bất cân xứng) thông qua các cơ chế, quy định chặt chẽ về minh bạch và công bố thông tin.",
        wrongReasons: {
          "B": "Tăng thuế không giúp giảm rủi ro thông tin.",
          "C": "Giảm số công ty niêm yết không phải cơ chế giảm rủi ro thông tin.",
          "D": "Giảm nhu cầu vay vốn không liên quan đến minh bạch thông tin."
        },
        tip: "Giảm rủi ro thông tin ↔ Cơ chế minh bạch & công bố thông tin."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
