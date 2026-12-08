/**
 * DỮ LIỆU CHƯƠNG 8: NGÂN HÀNG TRUNG ƯƠNG VÀ CHÍNH SÁCH TIỀN TỆ
 * Nguồn: slide lttctt.pdf (Tr. 56–64), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 10–12),
 *        Chương 8_Ngân hàng trung ương và chính sách tiền tệ.pdf (tiêu đề in "Chương 11" theo sách bài tập – 66 câu hỏi có giải chi tiết).
 * Biến toàn cục: window.DATA_CH8
 */
window.DATA_CH8 = {
  id: 8,
  name: "Ngân hàng trung ương và chính sách tiền tệ",
  note: "Gồm 6 mục lý thuyết đầy đủ từ Slide Tr. 56–64 & Tóm tắt Tr. 10–12, 16 flashcard và trọn bộ 66 câu trắc nghiệm (gồm 1 câu chọn nhiều đáp án: Câu 40 [A, B] và 2 câu gắn cờ ⚠ Cần kiểm tra: Câu 25, Câu 31).",
  keywords: [
    "Ngân hàng Trung ương (NHTW)",
    "NHTW độc lập với Chính phủ",
    "NHTW trực thuộc Chính phủ",
    "Chức năng NHTW",
    "Bảng cân đối kế toán NHTW",
    "Cơ số tiền tệ (MB = C + R)",
    "Lượng tiền cung ứng (MS = m × MB)",
    "Chính sách tiền tệ mở rộng & thắt chặt",
    "Mục tiêu cuối cùng & Mục tiêu trung gian",
    "Nghiệp vụ thị trường mở (OMO)",
    "Chính sách chiết khấu",
    "Dự trữ bắt buộc",
    "Hạn mức tín dụng",
    "Kiểm soát lãi suất",
    "Chính sách tỷ giá"
  ],
  theory: [
    {
      id: "c8-t01",
      title: "8.1. Khái niệm và Mô hình tổ chức của Ngân hàng Trung ương",
      source: "Slide Ch.8 (Tr. 56–57) · Tóm tắt 2023 (Tr. 10)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Ngân hàng Trung ương (NHTW)",
          content: "Ngân hàng trung ương là cơ quan đặc trách quản lý hệ thống tiền tệ của quốc gia và chịu trách nhiệm xây dựng, thi hành chính sách tiền tệ. Mô hình tổ chức NHTW ở mỗi nước gắn liền với đặc điểm riêng của mỗi dân tộc như thể chế chính trị, quan điểm phát triển kinh tế và đặc điểm văn hóa."
        },
        {
          type: "table",
          label: "Phân loại các mô hình tổ chức NHTW trên thế giới (đã sửa lỗi đánh máy ECB ở Slide Tr. 57)",
          headers: ["Mô hình", "Ví dụ tiêu biểu", "Đặc điểm, ưu điểm & cơ sở tồn tại"],
          rows: [
            ["NHTW độc lập với Chính phủ", "Mỹ (Cục Dự trữ Liên bang – Fed), Đức, Thụy Sỹ...", "Đặt dưới sự kiểm soát trực tiếp của Quốc hội; tự chủ phát hành tiền và điều hành CSTT; tránh áp lực tài trợ thâm hụt ngân sách. Cơ sở tồn tại: hệ thống NHTM và thị trường tài chính phát triển, yêu cầu kiểm soát lạm phát cao."],
            ["NHTW trực thuộc Chính phủ", "Việt Nam (NHNN Việt Nam – cơ quan ngang bộ của Chính phủ), Hàn Quốc, Indonesia...", "Đặt dưới sự chỉ đạo trực tiếp của Chính phủ; bảo đảm độ tập quyền cần thiết của bộ máy cai trị và giúp phối hợp chặt chẽ CSTT với chính sách tài khóa và các chính sách kinh tế vĩ mô khác."],
            ["NHTW đặc biệt (khu vực)", "Ngân hàng Trung ương Châu Âu (ECB)", "NHTW siêu quốc gia điều hành chính sách tiền tệ chung của khối đồng tiền chung Euro."]
          ]
        }
      ]
    },
    {
      id: "c8-t02",
      title: "8.2. Chức năng của Ngân hàng Trung ương",
      source: "Slide Ch.8 (Tr. 58–59) · Tóm tắt 2023 (Tr. 10)",
      blocks: [
        {
          type: "classification",
          label: "4 chức năng chính của NHTW (lưu ý: một số tài liệu gộp chức năng 4 vào chức năng 3)",
          items: [
            "1. Độc quyền phát hành tiền và điều tiết lượng tiền cung ứng: NHTW là cơ quan duy nhất phát hành tiền giấy và tiền kim loại hợp pháp của quốc gia. Các kênh phát hành tiền: qua kênh tín dụng cho các ngân hàng trung gian (nghiệp vụ phát hành TẠM THỜI vì tiền thu về khi đáo hạn), kênh NSNN, thị trường mở và thị trường ngoại hối. Mức bảo đảm bằng vàng (nếu có) khác nhau ở từng quốc gia.",
            "2. Ngân hàng của các ngân hàng: Mở tài khoản và nhận tiền gửi của các NHTM/TCTD; làm trung gian thanh toán cho các ngân hàng trung gian; cấp tín dụng (tái cấp vốn, cho vay chiết khấu — vai trò người cho vay cuối cùng). Lưu ý: NHTW KHÔNG cho vay trực tiếp và KHÔNG mở tài khoản tiền gửi cho các doanh nghiệp, tập đoàn, tổng công ty Nhà nước hay cá nhân.",
            "3. Ngân hàng của Chính phủ / Nhà nước: Làm đại lý phát hành trái phiếu Chính phủ; thanh toán không dùng tiền mặt cho Kho bạc Nhà nước; bảo quản dự trữ quốc gia về ngoại tệ, vàng, kim khí quý; đại diện cho Chính phủ trong quan hệ tài chính quốc tế; thay mặt Chính phủ quản lý hoạt động hệ thống ngân hàng (xem xét, cấp và thu hồi giấy phép hoạt động của các TCTD).",
            "4. Quản lý nhà nước về tiền tệ và hệ thống tài chính – các TCTD: Xây dựng & thực thi CSTT quốc gia; cấp phép, thanh tra, giám sát bảo đảm hoạt động của các NHTM an toàn và hiệu quả. (Lưu ý: Chính sách tài khóa do Chính phủ/Bộ Tài chính thực hiện, không phải NHTW)."
          ]
        }
      ]
    },
    {
      id: "c8-t03",
      title: "8.3. Bảng cân đối kế toán của NHTW, Cơ số tiền tệ (MB) và Cung tiền (MS)",
      source: "Slide Ch.8 (Tr. 59–60) · Tóm tắt 2023 (Tr. 10–12)",
      blocks: [
        {
          type: "table",
          label: "Bảng cân đối kế toán rút gọn của NHTW",
          headers: ["Bên Tài sản", "Bên Nợ (Cơ số tiền tệ MB)"],
          rows: [
            ["1. Chứng khoán: Trái phiếu Chính phủ, tín phiếu kho bạc (tài sản tài chính mang lại thu nhập cho NHTW).", "1. Tiền lưu hành ngoài hệ thống ngân hàng ($C$): Tiền mặt do NHTW phát hành đang lưu thông."],
            ["2. Cho vay chiết khấu: Các khoản NHTW cho NHTM vay (tái chiết khấu, tái cấp vốn).", "2. Dự trữ của các NHTM ($R$): Tiền mặt tại két của NHTM + Tiền NHTM gửi tại NHTW."]
          ]
        },
        {
          type: "formula",
          label: "Công thức Cơ số tiền tệ (MB), Cung tiền (MS) và Số nhân tiền (m)",
          content: "- **Cơ số tiền tệ ($MB$)**: $MB = C + R$ (tổng các khoản mục bên Nợ trong Bảng CĐKT của NHTW).\n- **Lượng tiền cung ứng ($MS$)**: $MS = C + D = m \\times MB$\n- **Số nhân tiền đơn giản** (không giữ tiền mặt, không dự trữ vượt mức): $m = \\frac{1}{r_d}$\n- **Số nhân tiền đầy đủ**: $m = \\frac{cr + 1}{cr + rr}$ (với $cr$ là tỷ lệ tiền mặt/tiền gửi, $rr$ là tỷ lệ dự trữ thực tế của NHTM).\n- Lưu ý: Khi NHTM rút tiền gửi từ NHTW về két thì $MB$ KHÔNG đổi; khi NHTW mua chứng khoán trên OMO hoặc mở rộng cho vay chiết khấu thì $MB$ TĂNG; khi NHTW bán chứng khoán trên OMO hoặc thu hẹp cho vay chiết khấu thì $MB$ GIẢM."
        }
      ]
    },
    {
      id: "c8-t04",
      title: "8.4. Chính sách tiền tệ: Mục tiêu cuối cùng, Mục tiêu trung gian và Cơ chế truyền dẫn",
      source: "Slide Ch.8 (Tr. 60–61) · Tóm tắt 2023 (Tr. 10–11)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Chính sách tiền tệ (CSTT)",
          content: "Chính sách tiền tệ bao gồm các công cụ và phương pháp mà NHTW sử dụng để làm thay đổi lượng tiền cung ứng ($MS$) cho nền kinh tế nhằm đạt được các mục tiêu vĩ mô. Gồm **CSTT mở rộng** (bành trướng, tăng $MS$) và **CSTT thắt chặt** (thu hẹp, giảm $MS$)."
        },
        {
          type: "classification",
          label: "Hệ thống mục tiêu của Chính sách tiền tệ",
          items: [
            "**Mục tiêu cuối cùng**: (1) Kiểm soát lạm phát, ổn định giá cả (**mục tiêu ưu tiên hàng đầu và chủ yếu trong dài hạn**, hướng tới **lạm phát thấp và ổn định**, KHÔNG phải 0% vì dễ gây giảm phát); (2) Tạo công ăn việc làm cao (duy trì tỷ lệ thất nghiệp ở **mức tự nhiên**, vì thất nghiệp cao gây sụt giảm sản lượng); (3) Tăng trưởng kinh tế bền vững; (4) Ổn định lãi suất, ổn định thị trường tài chính và ổn định tỷ giá. (Điều chỉnh đường cong lãi suất TPCP là biện pháp tác nghiệp, không phải mục tiêu cuối cùng).",
            "**Xung đột mục tiêu**: Trong ngắn hạn các mục tiêu có thể xung đột (ví dụ kiềm chế lạm phát vs tạo việc làm/tăng trưởng kinh tế — lý do CSTT vẫn thường bị chỉ trích); trong dài hạn ổn định giá cả hỗ trợ tăng trưởng và việc làm. Tạo việc làm và tăng trưởng kinh tế bổ sung cho nhau trong ngắn hạn.",
            "**Mục tiêu trung gian**: Có thể là **lãi suất** hoặc **lượng tiền cung ứng** (tùy từng nước, từng thời kỳ — không chỉ duy nhất lượng tiền cung ứng)."
          ]
        },
        {
          type: "characteristics",
          label: "Cơ chế truyền dẫn của CSTT mở rộng và CSTT thắt chặt",
          items: [
            "**CSTT mở rộng**: Tăng lượng tiền cung ứng ($MS\\uparrow$) → Lãi suất giảm ($i\\downarrow$) → Khuyến khích đầu tư ($I\\uparrow$) → Mở rộng sản xuất kinh doanh, tăng sản lượng và tạo việc làm, nhưng lạm phát có thể tăng ($P\\uparrow$).",
            "**CSTT thắt chặt**: Giảm lượng tiền cung ứng ($MS\\downarrow$) → Lãi suất tăng ($i\\uparrow$) → Hạn chế đầu tư ($I\\downarrow$) → Kìm hãm sự phát triển quá nóng của nền kinh tế, chống lạm phát ($P\\downarrow$)."
          ]
        }
      ]
    },
    {
      id: "c8-t05",
      title: "8.5. Các công cụ gián tiếp của Chính sách tiền tệ",
      source: "Slide Ch.8 (Tr. 62–63) · Tóm tắt 2023 (Tr. 11)",
      blocks: [
        {
          type: "table",
          label: "3 Công cụ gián tiếp chủ yếu của Chính sách tiền tệ",
          headers: ["Công cụ", "Cơ chế tác động đến MS", "Ưu điểm & Nhược điểm cốt lõi"],
          rows: [
            ["1. Nghiệp vụ thị trường mở (OMO) — Công cụ QUAN TRỌNG NHẤT", "NHTW mua/bán giấy tờ có giá với NHTM & các TCTD → thay đổi trực tiếp dự trữ và $MB$. **Mua** GTCG → $MB\\uparrow \\Rightarrow MS\\uparrow$; **Bán** GTCG → $MB\\downarrow \\Rightarrow MS\\downarrow$.", "Ưu điểm vượt trội: NHTW hoàn toàn **chủ động** can thiệp, linh hoạt quy mô bất kỳ, nhanh chóng và **dễ dàng đảo ngược** tình thế khi sai sót."],
            ["2. Chính sách chiết khấu (Lãi suất tái chiết khấu)", "NHTW thay đổi lãi suất cho NHTM vay chiết khấu (thường có tài sản bảo đảm là GTCG) → tác động qua **số tiền cho NHTM vay** và **cơ số tiền tệ ($MB$)**. Hạ lãi suất chiết khấu → $MS$ **có thể sẽ tăng** (vì phụ thuộc quyết định vay của NHTM); tăng lãi suất chiết khấu → $MS$ giảm.", "Ưu điểm LỚN NHẤT: NHTW thực hiện vai trò **người cho vay cuối cùng**, giúp NHTM tránh nguy cơ mất thanh khoản dẫn đến phá sản. Nhược điểm: khó kiểm soát chính xác lượng tiền bơm/hút, khó dự đoán tín hiệu, khó khắc phục sai sót (nhưng KHÔNG có nhược điểm 'rủi ro cao vì không có tài sản bảo đảm')."],
            ["3. Tỷ lệ dự trữ bắt buộc (DTBB)", "Tính trên **số dư tiền gửi** của TCTD → tác động trực tiếp đến **số nhân tiền ($m$)** và khả năng tạo tiền của hệ thống NHTM. Tăng tỷ lệ DTBB → $m\\downarrow \\Rightarrow MS\\downarrow$; Giảm tỷ lệ DTBB → $m\\uparrow \\Rightarrow MS\\uparrow$.", "Công cụ có quyền lực rất mạnh nhưng kém linh hoạt, dễ gây xáo trộn thanh khoản cho NHTM nên ít điều chỉnh liên tục."]
          ]
        }
      ]
    },
    {
      id: "c8-t06",
      title: "8.6. Các công cụ trực tiếp và Chính sách tỷ giá",
      source: "Slide Ch.8 (Tr. 63–64) · Tóm tắt 2023 (Tr. 11)",
      blocks: [
        {
          type: "classification",
          label: "Các công cụ trực tiếp của CSTT",
          items: [
            "**Kiểm soát hạn mức tín dụng**: NHTW quy định số tiền tối đa mà các NHTM được phép cho vay đối với nền kinh tế trong một thời kỳ.",
            "**Quản lý / Kiểm soát lãi suất**: NHTW quy định trực tiếp các mức lãi suất kinh doanh (trần, sàn hoặc khung lãi suất) của NHTM.",
            "**Chính sách tỷ giá**: Thay đổi chính sách tỷ giá ảnh hưởng trực tiếp đến xuất nhập khẩu, giá hàng nhập khẩu, lạm phát và cung tiền (qua can thiệp ngoại hối), tác động mạnh tới các mục tiêu của CSTT. (Lưu ý: Dự trữ ngoại hối là tài sản quốc gia, không phải tên một công cụ CSTT)."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c8-fc001",
      chapter: 8,
      front: "Ngân hàng Nhà nước Việt Nam và Cục Dự trữ Liên bang Mỹ (Fed) thuộc mô hình NHTW nào?",
      back: "- Ngân hàng Nhà nước Việt Nam: NHTW trực thuộc Chính phủ (cơ quan ngang bộ, giúp phối hợp chặt chẽ chính sách vĩ mô).\n- Cục Dự trữ Liên bang Mỹ (Fed): NHTW độc lập với Chính phủ (chịu sự kiểm soát trực tiếp của Quốc hội).",
      source: "Tóm tắt 2023 (Tr. 10) · Câu 20, 21, 22, 23"
    },
    {
      id: "c8-fc002",
      chapter: 8,
      front: "NHTW có thực thi Chính sách tài khóa và mở tài khoản cho doanh nghiệp Nhà nước không?",
      back: "KHÔNG. Chính sách tài khóa do Chính phủ/Bộ Tài chính thực hiện. NHTW là ngân hàng của các ngân hàng và Chính phủ, KHÔNG cho vay trực tiếp và KHÔNG mở tài khoản cho doanh nghiệp, tập đoàn, tổng công ty Nhà nước hay cá nhân.",
      source: "Câu 1, 3, 24"
    },
    {
      id: "c8-fc003",
      chapter: 8,
      front: "Công thức Cơ số tiền tệ (MB), Lượng tiền cung ứng (MS) và Số nhân tiền (m)?",
      back: "- MB = C + R (Tiền mặt ngoài hệ thống NH + Dự trữ của NHTM).\n- MS = C + D = m × MB.\n- Số nhân tiền đơn giản: m = 1 / r_d; Đầy đủ: m = (cr + 1) / (cr + rr).",
      source: "Tóm tắt 2023 (Tr. 10–12)"
    },
    {
      id: "c8-fc004",
      chapter: 8,
      front: "Mục tiêu ưu tiên hàng đầu (và chủ yếu trong dài hạn) của CSTT là gì? Có hướng tới lạm phát 0% không?",
      back: "Mục tiêu ưu tiên hàng đầu và dài hạn là Ổn định giá cả, kiềm chế lạm phát — hướng đến LẠM PHÁT THẤP VÀ ỔN ĐỊNH (KHÔNG phải 0%, vì 0% dễ dẫn đến giảm phát và kìm hãm tăng trưởng).",
      source: "Câu 4, 6, 26, 27, 33"
    },
    {
      id: "c8-fc005",
      chapter: 8,
      front: "Mục tiêu tạo công ăn việc làm của NHTW hướng đến mức nào?",
      back: "Duy trì tỷ lệ thất nghiệp ở MỨC TỰ NHIÊN của nền kinh tế (không phải xóa bỏ hoàn toàn thất nghiệp về 0%).",
      source: "Câu 30"
    },
    {
      id: "c8-fc006",
      chapter: 8,
      front: "Mục tiêu trung gian của Chính sách tiền tệ là gì?",
      back: "Có thể là LÃI SUẤT hoặc LƯỢNG TIỀN CUNG ỨNG (tùy từng nước và từng thời kỳ — không chỉ duy nhất lượng tiền cung ứng).",
      source: "Câu 9, 56"
    },
    {
      id: "c8-fc007",
      chapter: 8,
      front: "Cơ chế truyền dẫn của CSTT mở rộng và CSTT thắt chặt?",
      back: "- CSTT mở rộng: MS ↑ → Lãi suất ↓ → Khuyến khích đầu tư → Mở rộng SXKD, tạo việc làm, lạm phát tăng.\n- CSTT thắt chặt: MS ↓ → Lãi suất ↑ → Hạn chế đầu tư → Kìm hãm tăng trưởng nóng, chống lạm phát.",
      source: "Tóm tắt 2023 (Tr. 11) · Câu 34, 35, 36"
    },
    {
      id: "c8-fc008",
      chapter: 8,
      front: "Công cụ quan trọng nhất của Chính sách tiền tệ là gì và vì sao?",
      back: "Nghiệp vụ thị trường mở (OMO) — vì NHTW hoàn toàn chủ động can thiệp, linh hoạt quy mô bất kỳ, nhanh chóng và dễ dàng đảo ngược tình thế khi có sai sót.",
      source: "Câu 10, 16, 38, 39, 40"
    },
    {
      id: "c8-fc009",
      chapter: 8,
      front: "Khi NHTW bán tín phiếu kho bạc trên thị trường mở, MS thay đổi thế nào?",
      back: "NHTW bán GTCG → thu tiền về → Dự trữ NHTM & MB giảm → Lượng tiền cung ứng (MS) GIẢM. (Ngược lại, NHTW mua GTCG → MS TĂNG).",
      source: "Tóm tắt 2023 (Tr. 11) · Câu 41, 66"
    },
    {
      id: "c8-fc010",
      chapter: 8,
      front: "Ưu điểm lớn nhất của Chính sách chiết khấu là gì? Chính sách này tác động đến MS qua đâu?",
      back: "- Ưu điểm lớn nhất: NHTW đóng vai trò NGƯỜI CHO VAY CUỐI CÙNG, giúp NHTM tránh nguy cơ mất khả năng thanh toán dẫn đến phá sản.\n- Tác động đến MS qua: Số tiền cho NHTM vay và Cơ số tiền tệ (MB).",
      source: "Câu 43, 44, 47"
    },
    {
      id: "c8-fc011",
      chapter: 8,
      front: "Khi NHTW hạ lãi suất tái chiết khấu, MS chắc chắn tăng hay chỉ 'có thể sẽ tăng'?",
      back: "Chỉ CÓ THỂ SẼ TĂNG — vì việc hạ lãi suất làm vay NHTW rẻ hơn nhưng quyết định có vay hay không vẫn phụ thuộc vào các NHTM.",
      source: "Câu 46"
    },
    {
      id: "c8-fc012",
      chapter: 8,
      front: "Tăng / giảm tỷ lệ Dự trữ bắt buộc (DTBB) tác động đến Số nhân tiền (m) và Cung tiền (MS) như thế nào?",
      back: "- Tăng tỷ lệ DTBB → Số nhân tiền (m) giảm → Khả năng tạo tiền giảm → MS GIẢM.\n- Giảm tỷ lệ DTBB → Số nhân tiền (m) tăng → MS TĂNG.",
      source: "Câu 49, 50, 51"
    },
    {
      id: "c8-fc013",
      chapter: 8,
      front: "Phát hành tiền qua kênh tín dụng cho các ngân hàng trung gian là nghiệp vụ phát hành tạm thời hay vĩnh viễn?",
      back: "Là nghiệp vụ phát hành TẠM THỜI, vì tiền sẽ được thu về NHTW khi các khoản vay chiết khấu/tái cấp vốn đến hạn hoàn trả.",
      source: "Câu 42"
    },
    {
      id: "c8-fc014",
      chapter: 8,
      front: "Phân biệt 2 công cụ trực tiếp: Kiểm soát hạn mức tín dụng và Quản lý lãi suất của NHTW?",
      back: "- Kiểm soát hạn mức tín dụng: NHTW quy định số tiền tối đa NHTM được phép cho vay trên thị trường trong một thời kỳ.\n- Quản lý lãi suất: NHTW quy định các mức lãi suất kinh doanh (trần/sàn/khung) của NHTM.",
      source: "Câu 54, 55"
    },
    {
      id: "c8-fc015",
      chapter: 8,
      front: "4 kênh phát hành tiền của NHTW và đặc điểm phát hành tiền có vàng đảm bảo?",
      back: "- Các kênh phát hành tiền: Tín dụng (cho NHTM vay), Ngân sách Nhà nước, Thị trường mở và Thị trường ngoại hối.\n- Mức bảo đảm bằng vàng (nếu có) là KHÁC NHAU ở các quốc gia.",
      source: "Câu 62, 65"
    },
    {
      id: "c8-fc016",
      chapter: 8,
      front: "Vì sao dù NHTW kiểm soát hoàn toàn cung tiền thì CSTT vẫn bị chỉ trích?",
      back: "Vì NHTW phải theo đuổi cùng lúc nhiều mục tiêu vĩ mô (ổn định giá, việc làm, tăng trưởng, ổn định tài chính...), trong đó có những mục tiêu mâu thuẫn với nhau trong ngắn hạn (vd: việc làm cao vs ổn định mức giá).",
      source: "Câu 14, 28, 53"
    }
  ],
  questions: [
    {
      id: "c8-q001",
      chapter: 8,
      type: "tf",
      question: "Bên cạnh chính sách tiền tệ, NHTW còn có nhiệm vụ thực thi chính sách tài khóa của quốc gia",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 1",
      explanation: {
        correctReason: "Sai. NHTW xây dựng và thực thi chính sách tiền tệ; còn chính sách tài khóa (thu, chi NSNN) do Chính phủ và Bộ Tài chính thực hiện.",
        wrongReasons: {
          "A": "Nhầm thẩm quyền giữa NHTW (tiền tệ) và Chính phủ/Bộ Tài chính (tài khóa)."
        },
        tip: "NHTW = Chính sách tiền tệ; Chính phủ/Bộ Tài chính = Chính sách tài khóa."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q002",
      chapter: 8,
      type: "tf",
      question: "NHTW là cơ quan độc quyền phát hành tiền của quốc gia",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 2",
      explanation: {
        correctReason: "Đúng. NHTW là cơ quan duy nhất (độc quyền) được phép phát hành tiền giấy và tiền kim loại hợp pháp của quốc gia.",
        wrongReasons: {
          "B": "Không một NHTM hay cơ quan nào khác được phép phát hành đồng tiền pháp định."
        },
        tip: "Độc quyền phát hành tiền = chức năng đặc thù số 1 của NHTW."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q003",
      chapter: 8,
      type: "tf",
      question: "Tất cả các doanh nghiệp đều có thể huy động vốn từ NHTW",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 3",
      explanation: {
        correctReason: "Sai. NHTW là ngân hàng của các ngân hàng và của Chính phủ; NHTW không giao dịch trực tiếp và không cho vay đối với doanh nghiệp, cá nhân.",
        wrongReasons: {
          "A": "Doanh nghiệp vay vốn từ các NHTM hoặc thị trường tài chính, không vay từ NHTW."
        },
        tip: "NHTW KHÔNG giao dịch trực tiếp với doanh nghiệp và dân cư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q004",
      chapter: 8,
      type: "tf",
      question: "Kiềm chế lạm phát là mục tiêu ưu tiên hàng đầu của chính sách tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 4",
      explanation: {
        correctReason: "Đúng. Ổn định giá cả, kiềm chế lạm phát là mục tiêu ưu tiên hàng đầu (và là mục tiêu dài hạn chủ yếu) của chính sách tiền tệ ở hầu hết các quốc gia.",
        wrongReasons: {
          "B": "Các mục tiêu khác như tăng trưởng, việc làm chỉ bền vững khi giá cả ổn định."
        },
        tip: "Mục tiêu số 1 của CSTT = Ổn định giá cả / Kiềm chế lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q005",
      chapter: 8,
      type: "tf",
      question: "Mục tiêu kiềm chế lạm phát và mục tiêu duy trì tỷ lệ thất nghiệp thấp không thể đạt được cùng lúc",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 5",
      explanation: {
        correctReason: "Sai. Trong ngắn hạn hai mục tiêu này có thể mâu thuẫn (đánh đổi theo đường Phillips), nhưng không phải 'không thể đạt được cùng lúc' mọi lúc: trong dài hạn, ổn định giá cả tạo nền tảng duy trì tăng trưởng và việc làm cao.",
        wrongReasons: {
          "A": "Khẳng định tuyệt đối 'không thể đạt được cùng lúc' là sai khi xét dài hạn."
        },
        tip: "Ngắn hạn: có thể xung đột; Dài hạn: ổn định giá hỗ trợ việc làm → nói 'không thể cùng lúc' là Sai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q006",
      chapter: 8,
      type: "tf",
      question: "Chính sách tiền tệ quốc gia có mục tiêu là kiềm chế lạm phát ở mức 0%",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 6",
      explanation: {
        correctReason: "Sai. Mục tiêu của CSTT là giữ lạm phát ở mức thấp và ổn định (ví dụ khoảng 2–3% ở các nước phát triển), không phải 0% — mức 0% dễ rơi vào giảm phát và kìm hãm tăng trưởng.",
        wrongReasons: {
          "A": "Lạm phát 0% không phải mục tiêu thực tế của các NHTW."
        },
        tip: "Mục tiêu lạm phát = Thấp và ổn định (KHÔNG phải 0%)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q007",
      chapter: 8,
      type: "tf",
      question: "Lượng tiền cung ứng có mối quan hệ ngược chiều với tốc độ tăng trưởng kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 7",
      explanation: {
        correctReason: "Sai. Trong ngắn hạn, tăng lượng tiền cung ứng hợp lý làm lãi suất giảm, kích thích đầu tư và thúc đẩy tăng trưởng kinh tế — tức quan hệ CÙNG CHIỀU chứ không ngược chiều.",
        wrongReasons: {
          "A": "Ngược với cơ chế truyền dẫn CSTT mở rộng."
        },
        tip: "MS ↑ → Lãi suất ↓ → Đầu tư ↑ → Tăng trưởng kinh tế ↑ (cùng chiều)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q008",
      chapter: 8,
      type: "tf",
      question: "Chính sách tiền tệ thắt chặt là việc Chính phủ thu hẹp chi tiêu công",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 8",
      explanation: {
        correctReason: "Sai. Chính phủ thu hẹp chi tiêu công là CHÍNH SÁCH TÀI KHÓA thắt chặt. Chính sách tiền tệ thắt chặt là việc NHTW giảm lượng tiền cung ứng, tăng lãi suất.",
        wrongReasons: {
          "A": "Nhầm lẫn giữa chính sách tài khóa (chi tiêu công/thuế) và chính sách tiền tệ (cung tiền/lãi suất)."
        },
        tip: "Thu hẹp chi tiêu công = Chính sách TÀI KHÓA thắt chặt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q009",
      chapter: 8,
      type: "tf",
      question: "Mục tiêu trung gian của chính sách tiền tệ là lượng tiền cung ứng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 9",
      explanation: {
        correctReason: "Sai. Mục tiêu trung gian của chính sách tiền tệ có thể là LƯỢNG TIỀN CUNG ỨNG HOẶC LÃI SUẤT (tùy từng nước, từng thời kỳ), không chỉ duy nhất lượng tiền cung ứng.",
        wrongReasons: {
          "A": "Khẳng định thiếu vế 'lãi suất' nên không đầy đủ/chính xác theo đáp án giáo trình."
        },
        tip: "Mục tiêu trung gian CSTT = Lãi suất HOẶC Lượng tiền cung ứng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q010",
      chapter: 8,
      type: "tf",
      question: "Chính sách chiết khấu là công cụ quan trọng nhất của chính sách tiền tệ vì nó giúp NHTW thực hiện vai trò là người cho vay cuối cùng đối với NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 10",
      explanation: {
        correctReason: "Sai. Nghiệp vụ THỊ TRƯỜNG MỞ (OMO) mới là công cụ quan trọng nhất của CSTT (chủ động, linh hoạt, dễ đảo ngược). Chính sách chiết khấu tuy giúp NHTW đóng vai trò người cho vay cuối cùng nhưng bị động vì phụ thuộc nhu cầu vay của NHTM.",
        wrongReasons: {
          "A": "Nhầm vai trò quan trọng nhất của OMO sang chính sách chiết khấu."
        },
        tip: "Quan trọng nhất = OMO; Người cho vay cuối cùng = Chiết khấu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q011",
      chapter: 8,
      type: "tf",
      question: "NHTW chỉ thực hiện mua bán chứng khoán chính phủ trên thị trường mở đối với các NHTM qua đó nhằm thay đổi dự trữ của NHTM và thay đổi cơ sở tiền",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 11",
      explanation: {
        correctReason: "Sai. NHTW mua bán giấy tờ có giá trên thị trường mở với các tổ chức tín dụng (không chỉ riêng NHTM) và đối tượng giao dịch không chỉ giới hạn ở chứng khoán Chính phủ (còn có tín phiếu NHTW, các GTCG đủ tiêu chuẩn khác).",
        wrongReasons: {
          "A": "Chữ 'chỉ' thu hẹp sai cả đối tượng giao dịch lẫn chủ thể tham gia."
        },
        tip: "Thấy chữ 'chỉ' ở câu OMO → kiểm tra ngay: không chỉ CK Chính phủ và không chỉ NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q012",
      chapter: 8,
      type: "tf",
      question: "Khi lãi suất chiết khấu tăng, lượng tiền cung ứng không thay đổi (giả sử các yếu tố khác không thay đổi)",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 12",
      explanation: {
        correctReason: "Sai. Lãi suất chiết khấu tăng làm chi phí vay chiết khấu đắt hơn, các NHTM giảm vay từ NHTW → dự trữ và cơ số tiền tệ ($MB$) giảm → lượng tiền cung ứng ($MS$) GIẢM.",
        wrongReasons: {
          "A": "Lãi suất chiết khấu là công cụ điều tiết trực tiếp cung tiền nên khi nó thay đổi thì cung tiền thay đổi ngược chiều."
        },
        tip: "Lãi suất chiết khấu ↑ → NHTM vay ít → MB ↓ → MS ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q013",
      chapter: 8,
      type: "tf",
      question: "Chính sách tỷ giá thay đổi không tác động gì đến mục tiêu của chính sách tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 13",
      explanation: {
        correctReason: "Sai. Tỷ giá tác động mạnh đến xuất nhập khẩu, giá hàng nhập khẩu, lạm phát và cung tiền (qua can thiệp mua/bán ngoại hối), nên ảnh hưởng trực tiếp đến các mục tiêu của CSTT.",
        wrongReasons: {
          "A": "Phủ nhận mối liên hệ chặt chẽ giữa tỷ giá và CSTT là sai."
        },
        tip: "Chính sách tỷ giá là một trong 6 công cụ tác động tới CSTT (Tóm tắt Tr. 11)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q014",
      chapter: 8,
      type: "tf",
      question: "Các mục tiêu của chính sách tiền tệ luôn không có xung đột trong ngắn hạn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 14",
      explanation: {
        correctReason: "Sai. Trong ngắn hạn, các mục tiêu của CSTT có thể xung đột với nhau, điển hình là giữa mục tiêu kiềm chế lạm phát (ổn định giá) và mục tiêu tạo công ăn việc làm cao, tăng trưởng kinh tế.",
        wrongReasons: {
          "A": "Ngược hoàn toàn với đặc điểm mâu thuẫn mục tiêu trong ngắn hạn."
        },
        tip: "Ngắn hạn: các mục tiêu CSTT CÓ xung đột (lạm phát vs việc làm)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q015",
      chapter: 8,
      type: "tf",
      question: "Chính phủ không bao giờ can thiệp vào hoạt động của NHTW",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 15",
      explanation: {
        correctReason: "Sai. Ngay cả NHTW độc lập cũng có sự phối hợp chính sách với Chính phủ; còn ở mô hình NHTW trực thuộc Chính phủ (như Việt Nam), Chính phủ trực tiếp chỉ đạo hoạt động của NHTW.",
        wrongReasons: {
          "A": "Từ tuyệt đối 'không bao giờ' sai rõ rệt ở mô hình NHTW trực thuộc Chính phủ."
        },
        tip: "Ở mô hình NHTW trực thuộc Chính phủ, Chính phủ trực tiếp quản lý NHTW."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q016",
      chapter: 8,
      type: "tf",
      question: "Trong dài hạn, nghiệp vụ thị trường mở luôn là công cụ kém hiệu quả nhất trong số các công cụ của chính sách tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 16",
      explanation: {
        correctReason: "Sai. Nghiệp vụ thị trường mở (OMO) là công cụ linh hoạt, chủ động và HIỆU QUẢ NHẤT của chính sách tiền tệ, được sử dụng thường xuyên nhất ở các nước có thị trường tài chính phát triển.",
        wrongReasons: {
          "A": "Nói ngược hoàn toàn ưu thế vượt trội của OMO."
        },
        tip: "OMO = công cụ hiệu quả nhất và quan trọng nhất của CSTT."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q017",
      chapter: 8,
      type: "tf",
      question: "Chức năng của NHTW là cấp tín dụng trực tiếp cho NHTM",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 17",
      explanation: {
        correctReason: "Sai. Cấp tín dụng (tái cấp vốn, cho vay chiết khấu) cho NHTM chỉ là MỘT hoạt động nằm trong chức năng 'Ngân hàng của các ngân hàng', không phải toàn bộ chức năng của NHTW (NHTW còn phát hành tiền, là ngân hàng của Chính phủ và quản lý hệ thống TCTD).",
        wrongReasons: {
          "A": "Đồng nhất một nghiệp vụ nhỏ với toàn bộ chức năng của NHTW là sai."
        },
        tip: "Cấp tín dụng cho NHTM chỉ là 1 nghiệp vụ con trong chức năng 'Ngân hàng của các ngân hàng'."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q018",
      chapter: 8,
      type: "tf",
      question: "Hệ thống NHTM kém phát triển là lý do cơ bản để duy trì NHTW độc lập với Chính phủ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 18",
      explanation: {
        correctReason: "Sai. Hệ thống NHTM và thị trường tài chính PHÁT TRIỂN cùng yêu cầu kiểm soát lạm phát cao mới là cơ sở cho mô hình NHTW độc lập; khi hệ thống ngân hàng kém phát triển, các nước thường duy trì mô hình NHTW trực thuộc Chính phủ.",
        wrongReasons: {
          "A": "Ngược với điều kiện kinh tế của hai mô hình tổ chức NHTW."
        },
        tip: "Hệ thống NH phát triển → Độc lập; Hệ thống NH kém phát triển → Trực thuộc Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q019",
      chapter: 8,
      type: "tf",
      question: "Dự trữ bắt buộc là công cụ duy nhất của chính sách tiền tệ nhằm hỗ trợ duy trì tỷ lệ lạm phát hàng năm bằng 5% ở các quốc gia",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 19",
      explanation: {
        correctReason: "Sai. Dự trữ bắt buộc chỉ là một trong nhiều công cụ của CSTT (cùng OMO, chính sách chiết khấu, hạn mức tín dụng, tỷ giá...), và mục tiêu lạm phát cũng không cố định ở mức 5% cho mọi quốc gia.",
        wrongReasons: {
          "A": "Sai ở cả 'công cụ duy nhất' lẫn 'bằng 5% ở các quốc gia'."
        },
        tip: "DTBB không phải công cụ duy nhất và mỗi nước có mục tiêu lạm phát khác nhau."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q020",
      chapter: 8,
      type: "mcq",
      question: "Ngân hàng Nhà nước Việt Nam được tổ chức theo mô hình nào:",
      options: [
        { key: "A", text: "NHTW độc lập với Chính phủ" },
        { key: "B", text: "NHTW trực thuộc Chính phủ" },
        { key: "C", text: "NHTW trực thuộc Bộ Tài chính" },
        { key: "D", text: "Là một bộ phận của NHTW khu vực" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 20",
      explanation: {
        correctReason: "Ngân hàng Nhà nước Việt Nam là cơ quan ngang bộ của Chính phủ, được tổ chức theo mô hình NHTW trực thuộc Chính phủ.",
        wrongReasons: {
          "A": "Mô hình của Mỹ (Fed), Đức, Thụy Sỹ.",
          "C": "NHNN là cơ quan ngang bộ, ngang hàng Bộ Tài chính chứ không trực thuộc Bộ Tài chính.",
          "D": "Mô hình của ECB (Châu Âu)."
        },
        tip: "NHNN Việt Nam = Trực thuộc Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q021",
      chapter: 8,
      type: "mcq",
      question: "Cục dự trữ Liên bang Mỹ được tổ chức theo mô hình nào:",
      options: [
        { key: "A", text: "NHTW độc lập với Chính phủ" },
        { key: "B", text: "NHTW trực thuộc Chính phủ" },
        { key: "C", text: "NHTW trực thuộc Bộ Tài chính" },
        { key: "D", text: "Là một bộ phận của NHTW khu vực" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 21",
      explanation: {
        correctReason: "Cục Dự trữ Liên bang Mỹ (Fed) là ví dụ điển hình của mô hình NHTW độc lập với Chính phủ (chịu trách nhiệm trước Quốc hội Mỹ).",
        wrongReasons: {
          "B": "Mô hình của Việt Nam, Hàn Quốc, Indonesia.",
          "C": "Fed không trực thuộc Bộ Tài chính Mỹ.",
          "D": "Fed là NHTW quốc gia của Mỹ."
        },
        tip: "Fed (Mỹ) = Độc lập với Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q022",
      chapter: 8,
      type: "mcq",
      question: "Đặc điểm \"Đảm bảo độ tập quyền cần thiết của bộ máy cai trị\" thuộc về mô hình tổ chức của:",
      options: [
        { key: "A", text: "NHTW độc lập với Chính phủ" },
        { key: "B", text: "NHTW trực thuộc Chính phủ" },
        { key: "C", text: "NHTW trực thuộc Bộ Tài chính" },
        { key: "D", text: "Không có đáp án nào đúng" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 22",
      explanation: {
        correctReason: "Mô hình NHTW trực thuộc Chính phủ bảo đảm độ tập quyền cần thiết của bộ máy cai trị, giúp Chính phủ điều phối thống nhất CSTT với các chính sách kinh tế vĩ mô khác.",
        wrongReasons: {
          "A": "Mô hình độc lập phân quyền tách bạch NHTW khỏi Chính phủ.",
          "C": "Không phải mô hình chuẩn trong phân loại giáo trình.",
          "D": "Sai vì B đúng."
        },
        tip: "Độ tập quyền cần thiết = NHTW trực thuộc Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q023",
      chapter: 8,
      type: "mcq",
      question: "Đặc điểm nào dưới đây đúng với mô hình NHTW độc lập với Chính phủ:",
      options: [
        { key: "A", text: "NHTW đặt dưới sự kiểm soát trực tiếp của Quốc hội" },
        { key: "B", text: "NHTW chịu sự kiểm soát trực tiếp của Chính phủ" },
        { key: "C", text: "NHTW không được tự chủ hoàn toàn trong việc phát hành và quản lý lưu thông tiền tệ" },
        { key: "D", text: "NHTW chịu sự kiểm soát của Bộ Tài chính" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 23",
      explanation: {
        correctReason: "Ở mô hình NHTW độc lập với Chính phủ, NHTW đặt dưới sự kiểm soát trực tiếp của Quốc hội và tự chủ trong phát hành tiền, điều hành CSTT.",
        wrongReasons: {
          "B": "Đây là đặc điểm của mô hình trực thuộc Chính phủ.",
          "C": "Ngược lại: NHTW độc lập được tự chủ cao trong phát hành và quản lý tiền tệ.",
          "D": "NHTW độc lập không chịu sự kiểm soát của Bộ Tài chính."
        },
        tip: "Độc lập với Chính phủ = Đặt dưới Quốc hội."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q024",
      chapter: 8,
      type: "mcq",
      question: "Chức năng của NHTW KHÔNG bao gồm:",
      options: [
        { key: "A", text: "Phát hành tiền" },
        { key: "B", text: "Quản lý về mặt nhà nước đối với lĩnh vực lưu thông tiền tệ" },
        { key: "C", text: "Mở tài khoản tiền gửi cho các ngân hàng" },
        { key: "D", text: "Mở tài khoản tiền gửi cho các tập đoàn và tổng công ty Nhà nước" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 24",
      explanation: {
        correctReason: "NHTW KHÔNG mở tài khoản tiền gửi cho các tập đoàn, tổng công ty Nhà nước (đây là đối tượng khách hàng của các NHTM).",
        wrongReasons: {
          "A": "Phát hành tiền là chức năng cốt lõi của NHTW.",
          "B": "Quản lý nhà nước về lưu thông tiền tệ là chức năng của NHTW.",
          "C": "Mở tài khoản cho các ngân hàng thuộc chức năng ngân hàng của các ngân hàng."
        },
        tip: "Tập đoàn, tổng công ty Nhà nước vẫn là doanh nghiệp → mở tài khoản ở NHTM, không ở NHTW."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q025",
      chapter: 8,
      type: "mcq",
      question: "Hoạt động \"Cấp và thu hồi giấy phép hoạt động của các tổ chức tín dụng\" thuộc về chức năng nào của NHTW:",
      options: [
        { key: "A", text: "Phát hành tiền" },
        { key: "B", text: "Ngân hàng của các ngân hàng" },
        { key: "C", text: "Ngân hàng của Nhà nước" },
        { key: "D", text: "Không có đáp án nào đúng" }
      ],
      correct: ["C"],
      source: "Chương 8 (PDF Ch.11) – Câu 25",
      explanation: {
        correctReason: "Theo giáo trình (mô hình 3 chức năng), với vai trò Ngân hàng của Nhà nước (Chính phủ), NHTW thay mặt Chính phủ quản lý hoạt động của hệ thống ngân hàng về mặt pháp luật, trong đó có xem xét, cấp và thu hồi giấy phép hoạt động của các TCTD.",
        wrongReasons: {
          "A": "Phát hành tiền liên quan cung ứng đồng tiền pháp định.",
          "B": "Ngân hàng của các ngân hàng gồm mở tài khoản, trung gian thanh toán và cho vay NHTM.",
          "D": "Đáp án chuẩn theo giáo trình chọn C."
        },
        tip: "Trong đề trắc nghiệm NEU theo giáo trình 3 chức năng: Cấp/thu hồi giấy phép TCTD thuộc 'Ngân hàng của Nhà nước'."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "Tóm tắt 2023 (Tr. 10) liệt kê 4 chức năng (tách riêng 'Quản lý hệ thống tài chính, các TCTD' là chức năng 4, nhưng mục 3 'Ngân hàng của Chính phủ/Nhà nước' vẫn ghi 'Thay mặt Chính phủ thực hiện quản lý hoạt động của hệ thống ngân hàng'). Đáp án gốc chọn C theo giáo trình 3 chức năng — giữ nguyên C và gắn cờ để lưu ý."
    },
    {
      id: "c8-q026",
      chapter: 8,
      type: "mcq",
      question: "Mục tiêu kiềm chế lạm phát của NHTW hướng đến:",
      options: [
        { key: "A", text: "Lạm phát thấp và ổn định" },
        { key: "B", text: "Lạm phát cao và ổn định" },
        { key: "C", text: "Giảm phát thấp và ổn định" },
        { key: "D", text: "Giữ lạm phát ở mức 0%" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 26",
      explanation: {
        correctReason: "Mục tiêu kiềm chế lạm phát của NHTW là duy trì lạm phát ở mức thấp và ổn định (vừa bảo vệ giá trị đồng tiền vừa khuyến khích tăng trưởng).",
        wrongReasons: {
          "B": "Lạm phát cao gây méo mó kinh tế và giảm sức mua.",
          "C": "Giảm phát (giá giảm liên tục) gây trì trệ sản xuất và suy thoái.",
          "D": "Mức 0% dễ trượt sang giảm phát."
        },
        tip: "Kiềm chế lạm phát = Lạm phát thấp và ổn định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q027",
      chapter: 8,
      type: "mcq",
      question: "Tại sao mục tiêu kiềm chế lạm phát lại quan trọng:",
      options: [
        { key: "A", text: "Lạm phát gây ra sự bất ổn và khó khăn đối với việc hoạch định kế hoạch trong tương lai" },
        { key: "B", text: "Tất cả mọi người đều được hưởng lợi khi giá cả ổn định" },
        { key: "C", text: "Mức giá cả ổn định sẽ mang lại lợi nhuận lớn hơn cho NHTW" },
        { key: "D", text: "Lạm phát thấp đảm bảo tất cả mọi người đều có công ăn việc làm" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 27",
      explanation: {
        correctReason: "Lạm phát làm biến động, méo mó tín hiệu giá cả và gây ra sự bất ổn, khó khăn cho doanh nghiệp và hộ gia đình trong việc hoạch định kế hoạch sản xuất, đầu tư, tiêu dùng trong tương lai.",
        wrongReasons: {
          "B": "Không phải 'tất cả' mọi người (vd: người đi vay lãi suất cố định đôi khi hưởng lợi khi lạm phát bất ngờ tăng).",
          "C": "NHTW hoạt động không vì mục tiêu tối đa hóa lợi nhuận.",
          "D": "Lạm phát thấp không tự đảm bảo 100% mọi người có việc làm."
        },
        tip: "Lạm phát gây bất ổn & khó hoạch định kế hoạch tương lai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q028",
      chapter: 8,
      type: "mcq",
      question: "Giả sử thậm chí NHTW có thể kiểm soát hoàn toàn lượng cung tiền, chính sách tiền tệ vẫn bị chỉ trích, vì:",
      options: [
        { key: "A", text: "NHTW có nhiệm vụ phải thực hiện cùng lúc nhiều mục tiêu, trong đó có những mục tiêu mâu thuẫn với nhau" },
        { key: "B", text: "Mục tiêu của NHTW không bao gồm mức công ăn việc làm cao, nên gặp phải sự phản đối của công nhân" },
        { key: "C", text: "Mục tiêu ưu tiên của NHTW là ổn định tỷ giá, nên không chú ý đến tình trạng kinh tế quốc gia" },
        { key: "D", text: "NHTW buộc phải duy trì giá trái phiếu ở mức cao" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 28",
      explanation: {
        correctReason: "CSTT vẫn thường bị chỉ trích vì NHTW phải đồng thời theo đuổi nhiều mục tiêu (ổn định giá, việc làm cao, tăng trưởng kinh tế, ổn định tài chính...), trong đó có những mục tiêu xung đột nhau trong ngắn hạn.",
        wrongReasons: {
          "B": "Sai vì tạo công ăn việc làm cao CÓ nằm trong các mục tiêu của NHTW.",
          "C": "Sai vì mục tiêu ưu tiên hàng đầu là ổn định giá cả/kiềm chế lạm phát, không bỏ qua kinh tế quốc gia.",
          "D": "NHTW không có nhiệm vụ buộc phải giữ giá trái phiếu ở mức cao."
        },
        tip: "CSTT bị chỉ trích vì đa mục tiêu và có mâu thuẫn ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q029",
      chapter: 8,
      type: "mcq",
      question: "Tỷ lệ thất nghiệp cao không có lợi, bởi vì:",
      options: [
        { key: "A", text: "Gây ra sự giảm sút trong sản lượng" },
        { key: "B", text: "Luôn luôn làm tăng lạm phát" },
        { key: "C", text: "Luôn luôn làm tăng lãi suất" },
        { key: "D", text: "Giảm số lượng người không có công ăn việc làm" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 29",
      explanation: {
        correctReason: "Tỷ lệ thất nghiệp cao đồng nghĩa nguồn lực lao động bị lãng phí không được sử dụng vào sản xuất, gây ra sự sụt giảm trong sản lượng quốc gia (cùng các hệ lụy xã hội).",
        wrongReasons: {
          "B": "Không luôn đúng (thất nghiệp cao thường đi kèm tổng cầu yếu, giảm áp lực lạm phát).",
          "C": "Không luôn đúng.",
          "D": "Mâu thuẫn nghĩa (thất nghiệp cao là TĂNG số người không có việc làm)."
        },
        tip: "Thất nghiệp cao → Lãng phí lao động → Giảm sút sản lượng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q030",
      chapter: 8,
      type: "mcq",
      question: "Mục tiêu tạo công ăn việc làm của NHTW hướng đến:",
      options: [
        { key: "A", text: "Đảm bảo tất cả mọi người đều có công ăn việc làm" },
        { key: "B", text: "Duy trì tỷ lệ thất nghiệp ở mức 5%" },
        { key: "C", text: "Duy trì tỷ lệ thất nghiệp ở mức 10%" },
        { key: "D", text: "Duy trì tỷ lệ thất nghiệp ở mức tự nhiên của nền kinh tế" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 30",
      explanation: {
        correctReason: "Mục tiêu tạo công ăn việc làm cao của NHTW hướng tới duy trì tỷ lệ thất nghiệp ở MỨC TỰ NHIÊN của nền kinh tế (luôn tồn tại thất nghiệp cọ xát và cơ cấu).",
        wrongReasons: {
          "A": "Không thể xóa bỏ hoàn toàn thất nghiệp về 0%.",
          "B": "Tỷ lệ thất nghiệp tự nhiên thay đổi theo từng nước, không cố định 5%.",
          "C": "10% là mức thất nghiệp rất cao."
        },
        tip: "Mục tiêu việc làm = Thất nghiệp ở mức TỰ NHIÊN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q031",
      chapter: 8,
      type: "mcq",
      question: "Trong các mục tiêu sau của chính sách tiền tệ, những mục tiêu nào có sự bổ sung cho nhau trong ngắn hạn:",
      options: [
        { key: "A", text: "Tạo công ăn việc làm và tăng trưởng kinh tế" },
        { key: "B", text: "Tạo công ăn việc làm và kiềm chế lạm phát" },
        { key: "C", text: "Tăng trưởng kinh tế và kiềm chế lạm phát" },
        { key: "D", text: "Không có nhóm nào kể trên" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 31",
      explanation: {
        correctReason: "Theo đáp án file gốc, tạo công ăn việc làm và tăng trưởng kinh tế bổ sung cho nhau trong ngắn hạn (mở rộng sản xuất vừa tăng GDP vừa tạo thêm việc làm), còn B và C là hai cặp mục tiêu mâu thuẫn trong ngắn hạn.",
        wrongReasons: {
          "B": "Việc làm và kiềm chế lạm phát thường mâu thuẫn trong ngắn hạn (đường Phillips).",
          "C": "Tăng trưởng kinh tế và kiềm chế lạm phát thường mâu thuẫn trong ngắn hạn.",
          "D": "File đáp án chọn A."
        },
        tip: "Cặp bổ sung ngắn hạn: Việc làm + Tăng trưởng kinh tế; Cặp xung đột: Việc làm/Tăng trưởng vs Kiềm chế lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "Cần đối chiếu với Slide Tr. 61: Slide có nêu trường hợp tăng trưởng kinh tế (nhờ đầu tư máy móc công nghệ cao) có thể tạo xung đột ngắn hạn với tạo công ăn việc làm (thay thế lao động), tuy nhiên file đáp án chính thức Câu 31 chọn A (bổ sung cho nhau, tương đồng với Câu 53). Giữ nguyên đáp án A theo file gốc."
    },
    {
      id: "c8-q032",
      chapter: 8,
      type: "mcq",
      question: "Kết quả nào KHÔNG phải tác động trực tiếp của lạm phát:",
      options: [
        { key: "A", text: "Thu nhập thực tế giảm sút" },
        { key: "B", text: "Phân phối lại thu nhập một cách không bình đẳng" },
        { key: "C", text: "Tính ưu việt của việc sử dụng tiền tệ giảm sút" },
        { key: "D", text: "Sự suy thoái của thị trường bất động sản và thị trường tài chính" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 32",
      explanation: {
        correctReason: "Sự suy thoái của thị trường bất động sản và thị trường tài chính KHÔNG phải tác động trực tiếp của lạm phát (trên thực tế lạm phát thậm chí có thể đẩy giá bất động sản tăng lên khi người dân trú ẩn vào tài sản thực).",
        wrongReasons: {
          "A": "Là tác động trực tiếp của lạm phát (giá tăng làm giảm sức mua).",
          "B": "Là tác động trực tiếp của lạm phát (chuyển của cải từ chủ nợ sang con nợ...).",
          "C": "Là tác động trực tiếp của lạm phát (đồng tiền mất giá làm giảm chức năng cất trữ, thước đo giá trị)."
        },
        tip: "Lạm phát làm giảm thu nhập thực, bất bình đẳng, giảm ưu việt tiền tệ — KHÔNG trực tiếp gây suy thoái BĐS."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q033",
      chapter: 8,
      type: "mcq",
      question: "Trong dài hạn, mục tiêu chủ yếu của chính sách tiền tệ là:",
      options: [
        { key: "A", text: "Ổn định giá cả, kiềm chế lạm phát" },
        { key: "B", text: "Tạo công ăn việc làm" },
        { key: "C", text: "Tăng trưởng kinh tế" },
        { key: "D", text: "Tăng sản lượng sản xuất" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 33",
      explanation: {
        correctReason: "Trong dài hạn, tiền tệ có tính trung lập với sản lượng thực nên mục tiêu chủ yếu của chính sách tiền tệ là Ổn định giá cả, kiềm chế lạm phát.",
        wrongReasons: {
          "B": "Không phải mục tiêu dài hạn chủ yếu nhất của CSTT.",
          "C": "Tăng trưởng dài hạn chủ yếu phụ thuộc năng suất, công nghệ, vốn thực.",
          "D": "Tương tự C."
        },
        tip: "Dài hạn → Mục tiêu chủ yếu của CSTT = Ổn định giá cả, kiềm chế lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q034",
      chapter: 8,
      type: "mcq",
      question: "Chính sách tiền tệ mở rộng có cơ chế truyền dẫn như thế nào:",
      options: [
        { key: "A", text: "Tăng lượng tiền cung ứng → lãi suất giảm → khuyến khích đầu tư → mở rộng sản xuất kinh doanh, tạo công ăn việc làm, lạm phát tăng" },
        { key: "B", text: "Tăng lượng tiền cung ứng → lãi suất giảm → hạn chế đầu tư → mở rộng sản xuất kinh doanh, tạo công ăn việc làm, lạm phát tăng" },
        { key: "C", text: "Giảm lượng tiền cung ứng → lãi suất tăng → hạn chế đầu tư, kìm hãm sự phát triển quá nóng của nền kinh tế; chống lạm phát" },
        { key: "D", text: "Giảm lượng tiền cung ứng → lãi suất tăng → khuyến khích đầu tư, kìm hãm sự phát triển quá nóng của nền kinh tế; chống lạm phát" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 34",
      explanation: {
        correctReason: "Chính sách tiền tệ mở rộng: Tăng lượng tiền cung ứng → lãi suất giảm → khuyến khích đầu tư → mở rộng sản xuất kinh doanh, tạo công ăn việc làm, đồng thời làm lạm phát tăng.",
        wrongReasons: {
          "B": "Sai ở 'hạn chế đầu tư' (lãi suất giảm phải khuyến khích đầu tư).",
          "C": "Đây là cơ chế của CSTT thắt chặt.",
          "D": "Sai cả hai điểm (giảm cung tiền là thắt chặt, và lãi suất tăng không khuyến khích đầu tư)."
        },
        tip: "Mở rộng = MS ↑ → i ↓ → Đầu tư ↑ → SX & việc làm ↑, Lạm phát ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q035",
      chapter: 8,
      type: "mcq",
      question: "Chính sách tiền tệ thắt chặt có cơ chế truyền dẫn như thế nào:",
      options: [
        { key: "A", text: "Tăng lượng tiền cung ứng → lãi suất giảm → khuyến khích đầu tư → mở rộng sản xuất kinh doanh và tạo việc làm cho người lao động" },
        { key: "B", text: "Tăng lượng tiền cung ứng → lãi suất giảm → hạn chế đầu tư → mở rộng sản xuất kinh doanh và tạo việc làm cho người lao động" },
        { key: "C", text: "Giảm lượng tiền cung ứng → lãi suất tăng → hạn chế đầu tư, kìm hãm sự phát triển quá nóng của nền kinh tế; chống lạm phát" },
        { key: "D", text: "Giảm lượng tiền cung ứng → lãi suất tăng → khuyến khích đầu tư, kìm hãm sự phát triển quá nóng của nền kinh tế; chống lạm phát" }
      ],
      correct: ["C"],
      source: "Chương 8 (PDF Ch.11) – Câu 35",
      explanation: {
        correctReason: "Chính sách tiền tệ thắt chặt: Giảm lượng tiền cung ứng → lãi suất tăng → hạn chế đầu tư, kìm hãm sự phát triển quá nóng của nền kinh tế và chống lạm phát.",
        wrongReasons: {
          "A": "Đây là cơ chế của CSTT mở rộng.",
          "B": "Sai cả đầu (tăng cung tiền) lẫn giữa (lãi suất giảm lại ghi hạn chế đầu tư).",
          "D": "Sai ở 'khuyến khích đầu tư' (lãi suất tăng làm hạn chế đầu tư)."
        },
        tip: "Thắt chặt = MS ↓ → i ↑ → Hạn chế đầu tư → Chống lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q036",
      chapter: 8,
      type: "mcq",
      question: "Để thực thi chính sách tiền tệ mở rộng, NHTW sử dụng các công cụ để:",
      options: [
        { key: "A", text: "Làm tăng lượng tiền cung ứng" },
        { key: "B", text: "Làm giảm lượng tiền cung ứng" },
        { key: "C", text: "Giữ mức lượng tiền cung ứng không đổi" },
        { key: "D", text: "Không có đáp án nào đúng" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 36",
      explanation: {
        correctReason: "Chính sách tiền tệ mở rộng (bành trướng) là việc NHTW sử dụng các công cụ nhằm làm TĂNG lượng tiền cung ứng ($MS$).",
        wrongReasons: {
          "B": "Là chính sách tiền tệ thắt chặt.",
          "C": "Không phải chính sách mở rộng.",
          "D": "Sai vì A đúng."
        },
        tip: "CSTT mở rộng = Tăng MS."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q037",
      chapter: 8,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi, cơ sở tiền tệ (MB) sẽ giảm xuống khi nào",
      options: [
        { key: "A", text: "Các NHTM rút tiền từ NHTW" },
        { key: "B", text: "NHTW mở rộng cho vay chiết khấu đối với các ngân hàng thương mại." },
        { key: "C", text: "NHTW mua tín phiếu kho bạc trên thị trường mở" },
        { key: "D", text: "Không có câu nào đúng" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 37",
      explanation: {
        correctReason: "Không có phương án nào làm $MB$ giảm: (A) NHTM rút tiền từ NHTW về két chỉ chuyển đổi hình thức dự trữ nên $MB$ không đổi; (B) mở rộng cho vay chiết khấu làm $MB$ TĂNG; (C) mua tín phiếu trên thị trường mở làm $MB$ TĂNG.",
        wrongReasons: {
          "A": "Làm $MB$ không đổi.",
          "B": "Làm $MB$ tăng.",
          "C": "Làm $MB$ tăng."
        },
        tip: "Muốn MB giảm: NHTW phải BÁN GTCG trên OMO hoặc GIẢM cho vay chiết khấu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q038",
      chapter: 8,
      type: "mcq",
      question: "Công cụ quan trọng nhất của chính sách tiền tệ là:",
      options: [
        { key: "A", text: "Chính sách chiết khấu" },
        { key: "B", text: "Nghiệp vụ thị trường mở" },
        { key: "C", text: "Tỷ lệ dự trữ bắt buộc" },
        { key: "D", text: "Chính sách hạn chế tín dụng" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 38",
      explanation: {
        correctReason: "Nghiệp vụ thị trường mở (OMO) là công cụ quan trọng nhất của CSTT vì NHTW hoàn toàn chủ động, linh hoạt, điều chỉnh quy mô tùy ý và dễ dàng đảo ngược.",
        wrongReasons: {
          "A": "Bị động vì phụ thuộc quyết định vay của NHTM.",
          "C": "Tác động quá mạnh, kém linh hoạt.",
          "D": "Là công cụ hành chính trực tiếp, ít linh hoạt theo cơ chế thị trường."
        },
        tip: "Công cụ số 1 của CSTT = Nghiệp vụ thị trường mở (OMO)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q039",
      chapter: 8,
      type: "mcq",
      question: "Nghiệp vụ thị trường mở là:",
      options: [
        { key: "A", text: "NHTW cho NHTM vay tiền" },
        { key: "B", text: "NHTW mua hoặc bán giấy tờ có giá với NHTM và các tổ chức tín dụng" },
        { key: "C", text: "NHTW thay đổi tỷ lệ dự trữ bắt buộc đối với các NHTM và các tổ chức tài chính trung gian" },
        { key: "D", text: "NHTW quy định lãi suất trần cho vay đối với NHTM và các tổ chức tài chính trung gian" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 39",
      explanation: {
        correctReason: "Nghiệp vụ thị trường mở là việc NHTW mua hoặc bán các giấy tờ có giá với NHTM và các tổ chức tín dụng nhằm điều tiết dự trữ và cung tiền.",
        wrongReasons: {
          "A": "Là chính sách chiết khấu / tái cấp vốn.",
          "C": "Là công cụ dự trữ bắt buộc.",
          "D": "Là công cụ kiểm soát lãi suất trực tiếp."
        },
        tip: "OMO = NHTW mua/bán giấy tờ có giá với NHTM & TCTD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q040",
      chapter: 8,
      type: "multi",
      question: "Nghiệp vụ thị trường mở có những ưu điểm là:",
      options: [
        { key: "A", text: "NHTW có thể chủ động can thiệp vào thị trường" },
        { key: "B", text: "NHTW có thể dễ dàng đảo ngược tình thế" },
        { key: "C", text: "NHTM có thể huy động được số tiền tùy ý từ NHTW" },
        { key: "D", text: "Không có câu trả lời nào đúng" }
      ],
      correct: ["A", "B"],
      source: "Chương 8 (PDF Ch.11) – Câu 40 (Chọn nhiều đáp án: A, B)",
      explanation: {
        correctReason: "Cả A và B đều là ưu điểm cốt lõi của nghiệp vụ thị trường mở: NHTW hoàn toàn chủ động can thiệp vào thị trường (A) và có thể dễ dàng đảo ngược tình thế nếu phát hiện sai sót (B).",
        wrongReasons: {
          "C": "Sai vì quyền chủ động thuộc về NHTW; khả năng NHTM chủ động vay là đặc điểm của cửa sổ chiết khấu (và cũng có giới hạn tài sản bảo đảm).",
          "D": "Sai vì A và B đều đúng."
        },
        tip: "Câu chọn nhiều đáp án duy nhất của Chương 8: chọn cả A và B."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q041",
      chapter: 8,
      type: "mcq",
      question: "Khi NHTW bán ra một lượng tín phiếu kho bạc trên thị trường mở, lượng tiền cung ứng (MS) sẽ thay đổi như thế nào?",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Có thể tăng hoặc giảm" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 41",
      explanation: {
        correctReason: "Khi NHTW bán tín phiếu kho bạc trên thị trường mở, NHTW thu tiền từ hệ thống ngân hàng về làm dự trữ và cơ số tiền tệ ($MB$) giảm → lượng tiền cung ứng ($MS$) GIẢM.",
        wrongReasons: {
          "A": "Xảy ra khi NHTW MUA tín phiếu kho bạc.",
          "C": "Giao dịch OMO làm thay đổi trực tiếp MB và MS.",
          "D": "Chiều tác động hoàn toàn xác định là giảm."
        },
        tip: "NHTW Bán giấy → Hút tiền về → MS giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q042",
      chapter: 8,
      type: "mcq",
      question: "Phát hành tiền thông qua kênh tín dụng cho các ngân hàng trung gian là nghiệp vụ phát hành:",
      options: [
        { key: "A", text: "Tạm thời" },
        { key: "B", text: "Vĩnh viễn" },
        { key: "C", text: "Không xác định được" },
        { key: "D", text: "Ý kiến khác" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 42",
      explanation: {
        correctReason: "Phát hành tiền qua kênh tín dụng (cho vay chiết khấu/tái cấp vốn) cho các ngân hàng trung gian là nghiệp vụ phát hành TẠM THỜI, vì lượng tiền này sẽ quay trở về NHTW khi các khoản vay đến hạn hoàn trả.",
        wrongReasons: {
          "B": "Phát hành vĩnh viễn gắn với việc mua hẳn tài sản/vàng/ngoại tệ không hoàn lại theo kỳ hạn vay.",
          "C": "Xác định rõ ràng là tạm thời.",
          "D": "Sai vì A đúng."
        },
        tip: "Kênh tín dụng (có hoàn trả) → Phát hành TẠM THỜI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q043",
      chapter: 8,
      type: "mcq",
      question: "Ưu điểm của chính sách chiết khấu là:",
      options: [
        { key: "A", text: "NHTW có thể điều tiết lượng tiền cung ứng ở bất cứ mức độ nào mong muốn" },
        { key: "B", text: "NHTM có thể huy động được số tiền tùy ý từ NHTW" },
        { key: "C", text: "NHTM có thể huy động vốn với giá rẻ từ NHTW" },
        { key: "D", text: "NHTM có thể tránh được nguy cơ mất khả năng thanh toán dẫn đến phá sản" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 43",
      explanation: {
        correctReason: "Ưu điểm nổi bật của chính sách chiết khấu là giúp NHTW thực hiện vai trò người cho vay cuối cùng, nhờ đó NHTM có thể tránh nguy cơ mất khả năng thanh toán dẫn đến phá sản.",
        wrongReasons: {
          "A": "Đó là ưu điểm của OMO (chính sách chiết khấu khó kiểm soát chính xác quy mô).",
          "B": "NHTM không thể vay tùy ý không giới hạn.",
          "C": "Lãi suất chiết khấu thường đóng vai trò lãi suất phạt/điều tiết chứ không nhằm cung cấp vốn rẻ."
        },
        tip: "Chính sách chiết khấu → Cứu thanh khoản NHTM (người cho vay cuối cùng)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q044",
      chapter: 8,
      type: "mcq",
      question: "Chính sách chiết khấu ảnh hưởng đến lượng tiền cung ứng thông qua ............ và ............:",
      options: [
        { key: "A", text: "số tiền cho NHTM vay, cơ sở tiền tệ" },
        { key: "B", text: "số dự trữ vượt mức, cơ sở tiền tệ" },
        { key: "C", text: "số dự trữ vượt mức, số nhân tiền" },
        { key: "D", text: "số tiền cho NHTM vay, số nhân tiền" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 44",
      explanation: {
        correctReason: "Chính sách chiết khấu tác động tới lượng tiền cung ứng thông qua việc thay đổi SỐ TIỀN CHO NHTM VAY (vay chiết khấu), từ đó làm thay đổi CƠ SỞ TIỀN TỆ ($MB$).",
        wrongReasons: {
          "B": "Tác động trực tiếp là số tiền cho vay chiết khấu, không phải trực tiếp qua dự trữ vượt mức.",
          "C": "Chính sách chiết khấu không trực tiếp làm thay đổi số nhân tiền như DTBB.",
          "D": "Tác động vào cơ sở tiền tệ ($MB$), không phải số nhân tiền ($m$)."
        },
        tip: "Chiết khấu → Số tiền cho NHTM vay → Cơ sở tiền tệ (MB)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q045",
      chapter: 8,
      type: "mcq",
      question: "Đặc điểm nào KHÔNG PHẢI là nhược điểm của công cụ chính sách chiết khấu:",
      options: [
        { key: "A", text: "Khó dự đoán các tín hiệu của NHTW khi lãi suất chiết khấu thay đổi liên tục" },
        { key: "B", text: "NHTW khó kiểm soát được lượng tiền bơm ra hay hút vào từ kênh chiết khấu" },
        { key: "C", text: "Rủi ro cao và khó thu hồi các món vay vì không có tài sản đảm bảo" },
        { key: "D", text: "NHTW không dễ khắc phục sai sót" }
      ],
      correct: ["C"],
      source: "Chương 8 (PDF Ch.11) – Câu 45",
      explanation: {
        correctReason: "Cho vay chiết khấu của NHTW thường có tài sản bảo đảm là các giấy tờ có giá chất lượng cao nên 'rủi ro cao vì không có tài sản đảm bảo' KHÔNG phải nhược điểm của công cụ này.",
        wrongReasons: {
          "A": "Đúng là nhược điểm của chính sách chiết khấu.",
          "B": "Đúng là nhược điểm của chính sách chiết khấu.",
          "D": "Đúng là nhược điểm của chính sách chiết khấu."
        },
        tip: "Vay chiết khấu CÓ tài sản bảo đảm (GTCG) → C sai sự thật nên là đáp án cần chọn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q046",
      chapter: 8,
      type: "mcq",
      question: "Khi NHTW hạ lãi suất tái chiết khấu, lượng tiền cung ứng (MS) sẽ thay đổi như thế nào? (giả định các yếu tố khác không thay đổi)",
      options: [
        { key: "A", text: "Chắc chắn sẽ tăng" },
        { key: "B", text: "Có thể sẽ tăng" },
        { key: "C", text: "Có thể sẽ giảm" },
        { key: "D", text: "Không thay đổi" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 46",
      explanation: {
        correctReason: "Hạ lãi suất tái chiết khấu làm chi phí vay NHTW rẻ hơn nên lượng tiền cung ứng CÓ THỂ SẼ TĂNG nếu các NHTM tăng vay, nhưng không chắc chắn 100% vì quyết định vay hay không thuộc về các NHTM.",
        wrongReasons: {
          "A": "Sai ở từ 'chắc chắn' (nếu NHTM không có nhu cầu vay thêm thì MS chưa chắc tăng).",
          "C": "Ngược chiều tác động.",
          "D": "Sai vì khi NHTM tăng vay thì MS tăng."
        },
        tip: "NHTW bị động ở kênh chiết khấu → Hạ lãi suất tái chiết khấu chỉ 'CÓ THỂ SẼ TĂNG' MS."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q047",
      chapter: 8,
      type: "mcq",
      question: "Ưu điểm lớn nhất của chính sách chiết khấu là NHTW có thể sử dụng để:",
      options: [
        { key: "A", text: "Kiểm soát tốt hơn lượng tiền cung ứng" },
        { key: "B", text: "Đóng vai trò là người cho vay cuối cùng" },
        { key: "C", text: "Kiểm soát tốt hơn cơ sở tiền tệ" },
        { key: "D", text: "Xử phạt các NHTM và các tổ chức tài chính trung gian" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 47",
      explanation: {
        correctReason: "Ưu điểm lớn nhất của chính sách chiết khấu là giúp NHTW đóng vai trò người cho vay cuối cùng, kịp thời bơm thanh khoản ngăn chặn hoảng loạn ngân hàng.",
        wrongReasons: {
          "A": "OMO mới kiểm soát MS tốt hơn.",
          "C": "OMO mới kiểm soát MB tốt hơn.",
          "D": "Không phải mục đích xử phạt."
        },
        tip: "Ưu điểm lớn nhất của chiết khấu = Người cho vay cuối cùng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q048",
      chapter: 8,
      type: "mcq",
      question: "Dự trữ bắt buộc thường được tính trên khoản mục nào:",
      options: [
        { key: "A", text: "Tiền gửi" },
        { key: "B", text: "Tiền vay từ NHTW" },
        { key: "C", text: "Tiền vay từ các tổ chức tín dụng khác" },
        { key: "D", text: "Vốn chủ sở hữu của các cổ đông" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 48",
      explanation: {
        correctReason: "Dự trữ bắt buộc được tính bằng tỷ lệ % trên số dư TIỀN GỬI của các tổ chức tín dụng.",
        wrongReasons: {
          "B": "Tiền vay NHTW không phải trích DTBB.",
          "C": "Tiền vay liên ngân hàng không phải đối tượng trích DTBB thông thường.",
          "D": "Vốn chủ sở hữu không phải trích DTBB."
        },
        tip: "DTBB tính trên Tiền gửi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q049",
      chapter: 8,
      type: "mcq",
      question: "Khi NHTW tăng tỷ lệ dự trữ bắt buộc, MS giảm thông qua cơ chế nào:",
      options: [
        { key: "A", text: "NHTW tăng tỷ lệ dự trữ bắt buộc → khả năng tạo tiền của hệ thống NHTM tăng" },
        { key: "B", text: "NHTW tăng tỷ lệ dự trữ bắt buộc → khả năng tạo tiền của hệ thống NHTM giảm" },
        { key: "C", text: "NHTW tăng tỷ lệ dự trữ bắt buộc → chi phí sử dụng vốn của NHTM tăng → lãi suất cho vay tăng" },
        { key: "D", text: "NHTW tăng tỷ lệ dự trữ bắt buộc → chi phí sử dụng vốn của NHTM giảm → lãi suất cho vay giảm" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 49",
      explanation: {
        correctReason: "Khi NHTW tăng tỷ lệ dự trữ bắt buộc, số nhân tiền ($m$) giảm nên khả năng tạo tiền gửi của hệ thống NHTM giảm → lượng tiền cung ứng ($MS$) giảm.",
        wrongReasons: {
          "A": "Ngược chiều: khả năng tạo tiền phải giảm.",
          "C": "Không mô tả trực tiếp cơ chế số nhân tiền làm giảm MS như B.",
          "D": "Sai ngược chiều."
        },
        tip: "Tăng tỷ lệ DTBB → Số nhân tiền giảm → Khả năng tạo tiền giảm → MS giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q050",
      chapter: 8,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi, khi NHTW giảm tỷ lệ dự trữ bắt buộc, lượng tiền cung ứng (MS) sẽ thay đổi như thế nào?",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Không đủ cơ sở để xác định" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 50",
      explanation: {
        correctReason: "Giảm tỷ lệ dự trữ bắt buộc làm tăng số nhân tiền ($m = \\frac{cr+1}{cr+rr}$), qua đó làm lượng tiền cung ứng ($MS = m \\times MB$) TĂNG.",
        wrongReasons: {
          "B": "Ngược chiều (tăng DTBB mới làm MS giảm).",
          "C": "MS thay đổi khi số nhân tiền thay đổi.",
          "D": "Xác định rõ ràng là tăng."
        },
        tip: "DTBB ↓ → m ↑ → MS ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q051",
      chapter: 8,
      type: "mcq",
      question: "Khi NHTW tăng tỷ lệ dự trữ bắt buộc, số nhân tiền sẽ thay đổi như thế nào? (giả định các yếu tố khác không thay đổi)",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Không đủ cơ sở để xác định" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 51",
      explanation: {
        correctReason: "Số nhân tiền ($m = \\frac{cr+1}{cr+rr}$ hoặc đơn giản $m = \\frac{1}{r_d}$) tỷ lệ nghịch với tỷ lệ dự trữ bắt buộc, nên khi tỷ lệ DTBB tăng thì số nhân tiền GIẢM.",
        wrongReasons: {
          "A": "Ngược chiều.",
          "C": "DTBB nằm trực tiếp ở mẫu số của $m$.",
          "D": "Xác định rõ ràng là giảm."
        },
        tip: "DTBB ở mẫu số của m → DTBB ↑ thì m ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q052",
      chapter: 8,
      type: "mcq",
      question: "Mục tiêu nào sau đây không được coi là mục tiêu cuối cùng của CSTT",
      options: [
        { key: "A", text: "Điều chỉnh đường cong lãi suất của trái phiếu Chính phủ" },
        { key: "B", text: "Điều tiết lãi suất trên thị trường" },
        { key: "C", text: "Ổn định tỷ giá" },
        { key: "D", text: "Tăng trưởng kinh tế bền vững" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 52",
      explanation: {
        correctReason: "Điều chỉnh đường cong lãi suất của trái phiếu Chính phủ là một biện pháp tác nghiệp (công cụ/can thiệp), KHÔNG phải mục tiêu cuối cùng của CSTT.",
        wrongReasons: {
          "B": "Ổn định/điều tiết lãi suất thị trường nằm trong nhóm mục tiêu cuối cùng.",
          "C": "Ổn định tỷ giá nằm trong nhóm mục tiêu cuối cùng.",
          "D": "Tăng trưởng kinh tế bền vững là mục tiêu cuối cùng."
        },
        tip: "Mục tiêu cuối cùng: Giá cả – Việc làm – Tăng trưởng – Lãi suất – TTTC – Tỷ giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q053",
      chapter: 8,
      type: "mcq",
      question: "Đôi khi, những mục tiêu nào có thể xung đột với nhau trong ngắn hạn?",
      options: [
        { key: "A", text: "Việc làm và tăng trưởng kinh tế cao" },
        { key: "B", text: "Ổn định lãi suất và ổn định thị trường tài chính" },
        { key: "C", text: "Việc làm cao và ổn định mức giá" },
        { key: "D", text: "Ổn định tỷ giá hối đoái và ổn định thị trường tài chính" }
      ],
      correct: ["C"],
      source: "Chương 8 (PDF Ch.11) – Câu 53",
      explanation: {
        correctReason: "Việc làm cao và ổn định mức giá (kiềm chế lạm phát) là cặp mục tiêu điển hình có thể xung đột nhau trong ngắn hạn (đánh đổi lạm phát – thất nghiệp).",
        wrongReasons: {
          "A": "Thường bổ sung nhau trong ngắn hạn.",
          "B": "Thường bổ trợ nhau.",
          "D": "Thường bổ trợ nhau."
        },
        tip: "Xung đột kinh điển ngắn hạn = Việc làm cao vs Ổn định mức giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q054",
      chapter: 8,
      type: "mcq",
      question: "Chính sách kiểm soát hạn mức tín dụng của NHTW là:",
      options: [
        { key: "A", text: "NHTW quy định số tiền tối đa NHTM được vay tại NHTW trong một thời kỳ" },
        { key: "B", text: "NHTW quy định số tiền tối đa NHTM được phép cho vay trên thị trường trong một thời kỳ" },
        { key: "C", text: "NHTW quy định lãi suất cho vay đối với khách hàng của NHTM" },
        { key: "D", text: "NHTW yêu cầu các NHTM gửi thêm tiền tại NHTW" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 54",
      explanation: {
        correctReason: "Kiểm soát hạn mức tín dụng (room tín dụng) là việc NHTW quy định số tiền tối đa mà các NHTM được phép cho vay đối với nền kinh tế (trên thị trường) trong một thời kỳ nhất định.",
        wrongReasons: {
          "A": "Đó là hạn mức tái cấp vốn/chiết khấu, không phải hạn mức tín dụng ra thị trường.",
          "C": "Đó là công cụ kiểm soát lãi suất.",
          "D": "Đó là công cụ dự trữ bắt buộc."
        },
        tip: "Hạn mức tín dụng = Trần cho vay tối đa của NHTM ra thị trường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q055",
      chapter: 8,
      type: "mcq",
      question: "Chính sách quản lý lãi suất đối với các NHTM như là một công cụ của chính sách tiền tệ của NHTW là:",
      options: [
        { key: "A", text: "NHTW quy định mức lãi suất đối với các món vay của NHTM tại NHTW" },
        { key: "B", text: "NHTW quy định các mức lãi suất kinh doanh của NHTM" },
        { key: "C", text: "NHTW yêu cầu NHTM thường xuyên công bố các mức lãi suất kinh doanh" },
        { key: "D", text: "NHTW yêu cầu đảm bảo mức lãi suất thực dương cho người gửi tiền" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 55",
      explanation: {
        correctReason: "Quản lý lãi suất với tư cách công cụ CSTT trực tiếp là việc NHTW quy định các mức lãi suất kinh doanh (trần lãi suất huy động, trần lãi suất cho vay hoặc khung lãi suất) của NHTM.",
        wrongReasons: {
          "A": "Đó là lãi suất tái chiết khấu/tái cấp vốn.",
          "C": "Chỉ là quy định minh bạch thông tin.",
          "D": "Không phải định nghĩa công cụ quản lý lãi suất."
        },
        tip: "Quản lý lãi suất = NHTW quy định mức lãi suất kinh doanh của NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q056",
      chapter: 8,
      type: "mcq",
      question: "Phát biểu nào sau đây về mục tiêu trung gian của chính sách tiền tệ là chính xác",
      options: [
        { key: "A", text: "Mục tiêu trung gian của CSTT là lãi suất" },
        { key: "B", text: "Mục tiêu trung gian của CSTT là cung tiền" },
        { key: "C", text: "Mục tiêu trung gian của CSTT là cung vốn" },
        { key: "D", text: "Mục tiêu trung gian của CSTT có thể là lãi suất hoặc cung tiền" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 56",
      explanation: {
        correctReason: "Mục tiêu trung gian của CSTT có thể là lãi suất hoặc lượng cung tiền, tùy thuộc điều kiện kinh tế từng nước và từng thời kỳ (không chọn đồng thời cả hai cùng lúc).",
        wrongReasons: {
          "A": "Thiếu trường hợp cung tiền.",
          "B": "Thiếu trường hợp lãi suất.",
          "C": "Cung vốn không phải thuật ngữ mục tiêu trung gian chuẩn của CSTT."
        },
        tip: "Mục tiêu trung gian = Lãi suất HOẶC Cung tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q057",
      chapter: 8,
      type: "mcq",
      question: "Cơ quan quản lý hoạt động NHTM có hiệu quả và an toàn là:",
      options: [
        { key: "A", text: "Ngân hàng Trung ương" },
        { key: "B", text: "Bộ Tài chính" },
        { key: "C", text: "Bộ Công an" },
        { key: "D", text: "Không phải tất cả các cơ quan nói trên" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 57",
      explanation: {
        correctReason: "Ngân hàng Trung ương là cơ quan quản lý nhà nước về hoạt động ngân hàng, thực hiện cấp phép, thanh tra và giám sát để bảo đảm các NHTM hoạt động an toàn và hiệu quả.",
        wrongReasons: {
          "B": "Bộ Tài chính quản lý ngân sách, thuế, chứng khoán, bảo hiểm.",
          "C": "Bộ Công an không phải cơ quan quản lý chuyên ngành hoạt động NHTM.",
          "D": "Sai vì A đúng."
        },
        tip: "Cơ quan quản lý & thanh tra NHTM = NHTW."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q058",
      chapter: 8,
      type: "mcq",
      question: "Lãi suất chiết khấu là",
      options: [
        { key: "A", text: "Lãi suất mà NHTW áp dụng cho các khoản cho NHTM vay" },
        { key: "B", text: "Giá mà NHTW trả cho chứng khoán Chính phủ" },
        { key: "C", text: "Lãi suất mà các NHTM tính cho khách hàng doanh nghiệp" },
        { key: "D", text: "Giá mà các NHTM trả cho NHTW để mua chứng khoán Chính phủ" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 58",
      explanation: {
        correctReason: "Lãi suất chiết khấu (discount rate) là lãi suất mà NHTW áp dụng đối với các khoản cho NHTM vay (chiết khấu giấy tờ có giá).",
        wrongReasons: {
          "B": "Nhầm với giá giao dịch trên thị trường mở.",
          "C": "Đó là lãi suất cho vay kinh doanh của NHTM.",
          "D": "Nhầm với giao dịch mua chứng khoán."
        },
        tip: "Lãi suất chiết khấu = NHTW cho NHTM vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q059",
      chapter: 8,
      type: "mcq",
      question: "Mô hình tổ chức của Ngân hàng Trung ương",
      options: [
        { key: "A", text: "Thuộc sự quản lý của Bộ Tài chính" },
        { key: "B", text: "Gắn liền đặc điểm riêng có của mỗi dân tộc như vấn đề thể chế chính trị, quan điểm phát triển kinh tế và đặc điểm văn hoá" },
        { key: "C", text: "Thuộc sự quản lý của Chính phủ" },
        { key: "D", text: "Không có phương án đúng" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 59",
      explanation: {
        correctReason: "Mô hình tổ chức của NHTW ở mỗi quốc gia gắn liền với đặc điểm riêng có của mỗi dân tộc: thể chế chính trị, quan điểm phát triển kinh tế và đặc điểm văn hóa.",
        wrongReasons: {
          "A": "Sai (NHTW không thuộc Bộ Tài chính).",
          "C": "Chỉ đúng với một số nước theo mô hình trực thuộc Chính phủ, không đúng với các nước NHTW độc lập.",
          "D": "Sai vì B đúng."
        },
        tip: "Mô hình NHTW tùy thuộc đặc điểm riêng của mỗi quốc gia (chính trị, kinh tế, văn hóa)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q060",
      chapter: 8,
      type: "mcq",
      question: "Ý kiến ủng hộ Ngân hàng Trung ương trực thuộc Chính phủ cho rằng",
      options: [
        { key: "A", text: "Chính phủ cần quản lý NHTW nhằm phối kết hợp các chính sách kinh tế vĩ mô" },
        { key: "B", text: "Chính phủ cần quản lý NHTW nhằm phục vụ mục tiêu của ngân sách Nhà nước" },
        { key: "C", text: "Chính phủ cần quản lý NHTW nhằm mở rộng quan hệ với các tổ chức tài chính quốc tế" },
        { key: "D", text: "Chính phủ cần quản lý NHTW nhằm phát triển các hoạt động tài chính quốc tế" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 60",
      explanation: {
        correctReason: "Lập luận chính ủng hộ mô hình NHTW trực thuộc Chính phủ là giúp Chính phủ dễ dàng phối hợp chặt chẽ chính sách tiền tệ với chính sách tài khóa và các chính sách kinh tế vĩ mô khác.",
        wrongReasons: {
          "B": "Biến NHTW thành công cụ phục vụ ngân sách là nhược điểm (nguy cơ lạm phát), không phải lý do ủng hộ.",
          "C": "Không phải lý do kinh tế cốt lõi.",
          "D": "Không phải lý do kinh tế cốt lõi."
        },
        tip: "Ưu điểm NHTW trực thuộc Chính phủ = Phối hợp đồng bộ các chính sách kinh tế vĩ mô."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q061",
      chapter: 8,
      type: "mcq",
      question: "Lượng tiền cung ứng thay đổi khi",
      options: [
        { key: "A", text: "NHTW thực hiện hoạt động thanh tra giám sát" },
        { key: "B", text: "NHTW thực hiện hoạt động đào tạo" },
        { key: "C", text: "NHTW thực hiện điều hành chính sách tiền tệ" },
        { key: "D", text: "NHTW thực hiện hoạt động kiểm soát nội bộ" }
      ],
      correct: ["C"],
      source: "Chương 8 (PDF Ch.11) – Câu 61",
      explanation: {
        correctReason: "Lượng tiền cung ứng thay đổi trực tiếp khi NHTW thực hiện điều hành chính sách tiền tệ (qua OMO, DTBB, lãi suất chiết khấu...).",
        wrongReasons: {
          "A": "Thanh tra giám sát không trực tiếp thay đổi cung tiền.",
          "B": "Đào tạo không làm thay đổi cung tiền.",
          "D": "Kiểm soát nội bộ không làm thay đổi cung tiền."
        },
        tip: "Điều hành CSTT → thay đổi MS."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q062",
      chapter: 8,
      type: "mcq",
      question: "NHTW có thể lựa chọn phát hành tiền qua kênh",
      options: [
        { key: "A", text: "Kho bạc Nhà nước" },
        { key: "B", text: "Ngân sách Nhà nước, tín dụng" },
        { key: "C", text: "Bộ Tài chính" },
        { key: "D", text: "Bộ Kế hoạch đầu tư và Bộ Giáo dục" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 62",
      explanation: {
        correctReason: "NHTW phát hành tiền qua các kênh cơ bản: kênh tín dụng (cho NHTM vay), kênh ngân sách Nhà nước (tạm ứng, cho vay Chính phủ), thị trường mở và thị trường ngoại hối.",
        wrongReasons: {
          "A": "Kho bạc Nhà nước là cơ quan quản lý quỹ NSNN, không gọi là tên đầy đủ của kênh phát hành tiền chuẩn như B.",
          "C": "Không phải kênh phát hành tiền.",
          "D": "Không liên quan."
        },
        tip: "Các kênh phát hành tiền: NSNN, Tín dụng, Thị trường mở, Ngoại hối."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q063",
      chapter: 8,
      type: "mcq",
      question: "Lượng tiền cung ứng sẽ không thay đổi khi:",
      options: [
        { key: "A", text: "NHTW bán tín phiếu kho bạc trên thị trường mở" },
        { key: "B", text: "NHTW tăng tỷ lệ dự trữ bắt buộc tăng cho vay chiết khấu" },
        { key: "C", text: "NHTW giảm cho vay chiết khấu" },
        { key: "D", text: "Không có phương án nào đúng" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 63",
      explanation: {
        correctReason: "Không có phương án nào đảm bảo MS không đổi: (A) bán tín phiếu làm MS giảm; (C) giảm cho vay chiết khấu làm MS giảm; (B) tăng DTBB (làm giảm MS) và tăng cho vay chiết khấu (làm tăng MS) tác động ngược chiều nhau nên kết quả không chắc chắn là không đổi.",
        wrongReasons: {
          "A": "Làm MS giảm.",
          "B": "Hai tác động ngược chiều chưa rõ độ lớn, không chắc chắn triệt tiêu nhau để MS không đổi.",
          "C": "Làm MS giảm."
        },
        tip: "B có hai công cụ ngược chiều → không đủ cơ sở nói MS 'sẽ không thay đổi' → chọn D."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q064",
      chapter: 8,
      type: "mcq",
      question: "Công cụ nào sau đây là công cụ của chính sách tiền tệ?",
      options: [
        { key: "A", text: "Dự trữ ngoại hối" },
        { key: "B", text: "Dự trữ bắt buộc" },
        { key: "C", text: "Nghiệp vụ thị trường mở" },
        { key: "D", text: "Phương án B và C" }
      ],
      correct: ["D"],
      source: "Chương 8 (PDF Ch.11) – Câu 64",
      explanation: {
        correctReason: "Cả Dự trữ bắt buộc (B) và Nghiệp vụ thị trường mở (C) đều là công cụ gián tiếp chủ yếu của chính sách tiền tệ.",
        wrongReasons: {
          "A": "Dự trữ ngoại hối là tài sản quốc gia do NHTW nắm giữ, không phải tên một công cụ CSTT.",
          "B": "Đúng nhưng thiếu C.",
          "C": "Đúng nhưng thiếu B."
        },
        tip: "DTBB + OMO = Công cụ CSTT; Dự trữ ngoại hối = Tài sản quốc gia."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q065",
      chapter: 8,
      type: "mcq",
      question: "Phát hành tiền có vàng đảm bảo là:",
      options: [
        { key: "A", text: "Mức bảo đảm giống nhau ở các quốc gia" },
        { key: "B", text: "Mức bảo đảm khác nhau ở các quốc gia" },
        { key: "C", text: "Mức bảo đảm giống nhau ở các quốc gia đang phát triển" },
        { key: "D", text: "Mức bảo đảm giống nhau ở các quốc gia phát triển" }
      ],
      correct: ["B"],
      source: "Chương 8 (PDF Ch.11) – Câu 65",
      explanation: {
        correctReason: "Mức bảo đảm bằng vàng cho tiền phát hành là KHÁC NHAU ở các quốc gia, tùy thuộc chế độ tiền tệ, tiềm lực dự trữ và quy định pháp luật của mỗi nước.",
        wrongReasons: {
          "A": "Không có mức bảo đảm thống nhất giống nhau toàn cầu.",
          "C": "Không giống nhau giữa các nước đang phát triển.",
          "D": "Không giống nhau giữa các nước phát triển."
        },
        tip: "Mức bảo đảm vàng (nếu có) = khác nhau ở từng quốc gia."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c8-q066",
      chapter: 8,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi, khi NHTW mua bán trái phiếu Chính phủ trên thị trường mở, lượng tiền cung ứng sẽ:",
      options: [
        { key: "A", text: "Có thay đổi" },
        { key: "B", text: "Tăng 50%" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Có phương án đúng" }
      ],
      correct: ["A"],
      source: "Chương 8 (PDF Ch.11) – Câu 66",
      explanation: {
        correctReason: "Khi NHTW mua hoặc bán trái phiếu Chính phủ trên thị trường mở sẽ làm thay đổi trực tiếp dự trữ của NHTM và cơ số tiền tệ ($MB$), nên lượng tiền cung ứng ($MS$) chắc chắn CÓ THAY ĐỔI (mua làm tăng, bán làm giảm).",
        wrongReasons: {
          "B": "Không có cơ sở số liệu nào cho mức tăng 50%.",
          "C": "Sai vì OMO tác động trực tiếp đến MB và MS.",
          "D": "Phương án A đã nêu trực tiếp đáp án chính xác."
        },
        tip: "NHTW mua/bán TPCP trên OMO → MS chắc chắn CÓ THAY ĐỔI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
