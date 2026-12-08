/**
 * DỮ LIỆU CHƯƠNG 3: NGÂN SÁCH NHÀ NƯỚC
 * Nguồn: slide lttctt.pdf (Tr. 24–30), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 5–6, 11),
 *        Chương 3_Ngân sách nhà nước.pdf (47 câu hỏi Đúng/Sai & trắc nghiệm có giải chi tiết).
 * Biến toàn cục: window.DATA_CH3
 */
window.DATA_CH3 = {
  id: 3,
  name: "Ngân sách nhà nước",
  note: "Gồm 7 mục lý thuyết đầy đủ từ Slide Tr. 24–30 & Tóm tắt Tr. 5–6, 16 flashcard và trọn bộ 47 câu trắc nghiệm.",
  keywords: [
    "Ngân sách nhà nước",
    "Thu trong cân đối",
    "Thu ngoài cân đối",
    "Thuế, phí, lệ phí",
    "Chi thường xuyên",
    "Chi đầu tư phát triển",
    "Thâm hụt NSNN",
    "Đồ thị Laffer",
    "Phân cấp NSNN",
    "Năm ngân sách",
    "Chu trình ngân sách",
    "Chính sách tài khóa",
    "Nợ công"
  ],
  theory: [
    {
      id: "c3-t01",
      title: "3.1. Tổng quan, bản chất và vai trò của Ngân sách Nhà nước",
      source: "Slide Ch.3 (Tr. 24–25) · Tóm tắt 2023 (Tr. 5)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm NSNN (Điều 4 – Luật NSNN số 83/2015/QH13)",
          content: "Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nhà nước có thẩm quyền quyết định để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước."
        },
        {
          type: "characteristics",
          label: "Đặc điểm và Bản chất của NSNN",
          items: [
            "Các khoản thu của NSNN không mang tính hoàn trả trực tiếp là chủ yếu; các khoản chi mang tính toàn diện, lâu dài.",
            "Đối tượng sở hữu: Nhà nước. Đối tượng quản lý: Kho bạc Nhà nước. Là quỹ tiền tệ tập trung của Nhà nước, luôn chứa đựng lợi ích chung, lợi ích công cộng.",
            "Hình thức & pháp lý: Là bản dự toán thu và chi, một đạo luật do cơ quan lập pháp (Quốc hội) phê chuẩn và cơ quan hành pháp thực hiện.",
            "Bản chất kinh tế: Hoạt động phân phối tài nguyên quốc gia qua việc hình thành và sử dụng quỹ tiền tệ của Nhà nước.",
            "Phương diện xã hội: Công cụ kinh tế phục vụ thực hiện các chức năng, nhiệm vụ của Nhà nước."
          ]
        },
        {
          type: "classification",
          label: "3 vai trò của Ngân sách Nhà nước",
          items: [
            "Điều tiết lĩnh vực kinh tế: Công cụ thuế (ưu đãi, miễn giảm thuế); chính sách và quy định của Nhà nước (chi kinh tế, đầu tư hạ tầng, thu – chi ngân sách).",
            "Điều tiết lĩnh vực xã hội: Cung cấp hàng hóa công cộng; duy trì bộ máy Nhà nước; an ninh quốc phòng; an ninh xã hội; văn hóa, y tế, giáo dục; phân phối thu nhập (thu nhiều của người giàu, chi nhiều cho người nghèo).",
            "Điều tiết lĩnh vực thị trường: Ổn định giá cả (điều chỉnh thuế, thu/chi NSNN, dùng quỹ dự trữ hàng hóa và tài chính) và kiểm soát lạm phát (điều chỉnh thuế, thắt chặt chi tiêu NSNN)."
          ]
        }
      ]
    },
    {
      id: "c3-t02",
      title: "3.2. Thu Ngân sách Nhà nước (Thuế, Phí & Lệ phí)",
      source: "Slide Ch.3 (Tr. 25–27) · Tóm tắt 2023 (Tr. 5)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm và Đặc điểm thu NSNN",
          content: "Thu NSNN bao gồm các khoản thu từ thuế, phí, lệ phí; các khoản thu từ hoạt động kinh tế của Nhà nước, các khoản đóng góp của tổ chức và cá nhân; các khoản viện trợ; các khoản thu khác theo quy định của pháp luật. Gắn liền với chức năng, nhiệm vụ của Nhà nước và các quá trình kinh tế."
        },
        {
          type: "classification",
          label: "Phân loại thu NSNN",
          items: [
            "Theo phạm vi: Thu trong nước (khâu sản xuất, lưu thông – phân phối, hoạt động dịch vụ) và Thu ngoài nước (vay nợ, viện trợ).",
            "Theo tính chất cân đối ngân sách: Thu trong cân đối (Thuế; Phí, lệ phí; Các hoạt động kinh tế của Nhà nước; Các khoản thu khác như bán/cho thuê tài sản, đầu tư vốn của Nhà nước) và Thu ngoài cân đối (Vay trong nước, Vay nước ngoài — dùng bù đắp bội chi)."
          ]
        },
        {
          type: "characteristics",
          label: "Thuế, Phí và Lệ phí",
          items: [
            "Thuế: Khoản thu có tính bắt buộc, quy định thành luật, không mang tính hoàn trả trực tiếp. Là nguồn thu chủ yếu & quan trọng nhất của NSNN; công cụ quản lý điều tiết vĩ mô và thực hiện công bằng xã hội. Các yếu tố của thuế: đối tượng tính thuế, đối tượng nộp thuế, đối tượng chịu thuế, thuế suất/biểu thuế, miễn giảm thuế.",
            "Lệ phí: Khoản thu khi tổ chức, cá nhân được cơ quan hành chính nhà nước thực hiện một số thủ tục hành chính liên quan đến quyền và lợi ích của họ.",
            "Phí: Khoản thu mang tính chất bù đắp do tổ chức, cá nhân nộp khi được hưởng lợi ích hoặc sử dụng dịch vụ công cộng do Nhà nước cung cấp."
          ]
        },
        {
          type: "classification",
          label: "Phân chia nguồn thu ngân sách Trung ương và Địa phương",
          items: [
            "Ngân sách Trung ương hưởng 100%: Thuế GTGT hàng nhập khẩu; thuế XNK; thuế TTĐB hàng nhập khẩu; thuế TNDN đơn vị hạch toán toàn ngành; thu từ dầu khí; thu hồi vốn/cho vay của NSTW; viện trợ không hoàn lại; phí, lệ phí nộp NSTW; thu kết dư NSTW.",
            "Phân chia theo tỷ lệ % giữa TW và địa phương: Thuế GTGT (trừ hàng nhập khẩu); thuế TNDN (trừ đơn vị hạch toán toàn ngành); thuế thu nhập đối với người có thu nhập cao; thuế chuyển lợi nhuận ra nước ngoài (trừ dầu khí); thuế TTĐB hàng hóa dịch vụ trong nước; phí xăng, dầu."
          ]
        }
      ]
    },
    {
      id: "c3-t03",
      title: "3.3. Chi Ngân sách Nhà nước",
      source: "Slide Ch.3 (Tr. 27–28) · Tóm tắt 2023 (Tr. 6)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm và Đặc điểm chi NSNN",
          content: "Chi NSNN là quá trình phân phối, sử dụng quỹ NSNN theo những nguyên tắc nhất định cho việc thực hiện các chức năng, nhiệm vụ của Nhà nước. Đặc điểm: gắn với nhiệm vụ kinh tế, chính trị, xã hội; là các khoản cấp phát không hoàn trả trực tiếp."
        },
        {
          type: "table",
          label: "Phân loại Chi NSNN theo tính chất các khoản chi",
          headers: ["Nhóm chi", "Bản chất & Nguồn tài trợ", "Ví dụ tiêu biểu"],
          rows: [
            ["Chi thường xuyên", "Các khoản chi thường xuyên duy trì \"đời sống quốc gia\", chiếm tỷ trọng lớn nhất. Phải được tài trợ bằng các khoản thu không mang tính hoàn trả (thu trong cân đối), không dùng vốn vay.", "Chi sự nghiệp kinh tế, y tế, giáo dục – đào tạo, văn hóa xã hội, quản lý nhà nước, an ninh quốc phòng, khắc phục thiên tai, chi trả lãi vay."],
            ["Chi đầu tư phát triển", "Các khoản chi làm tăng thêm tài sản quốc gia hoặc tạo ra lợi ích trong tương lai (nhằm tăng tài sản Nhà nước và tạo lợi nhuận).", "Tu bổ, xây dựng mới cơ sở hạ tầng; thành lập DNNN, hỗ trợ vốn cho DNNN, góp vốn vào công ty."],
            ["Chi trả nợ gốc & lãi vay", "Nghĩa vụ trả nợ của Chính phủ (riêng NSTW đảm bảo chi trả 100% nợ gốc, lãi vay của Chính phủ). Theo giáo trình, chi trả lãi vay xếp vào chi thường xuyên.", "Trả nợ gốc và lãi trái phiếu Chính phủ, các khoản vay trong và ngoài nước."]
          ]
        }
      ]
    },
    {
      id: "c3-t04",
      title: "3.4. Thâm hụt Ngân sách Nhà nước và Biện pháp khắc phục",
      source: "Slide Ch.3 (Tr. 28–30) · Tóm tắt 2023 (Tr. 6)",
      blocks: [
        {
          type: "formula",
          label: "Khái niệm và Công thức đo lường thâm hụt NSNN",
          content: "Thâm hụt NSNN xảy ra khi tổng các khoản chi ngân sách vượt quá các khoản thu trong cân đối: $$\\text{Cán cân ngân sách} = \\text{Thu trong cân đối} - (\\text{Chi thường xuyên} + \\text{Chi đầu tư phát triển})$$ Nếu $> 0$: Thặng dư; nếu $< 0$: Thâm hụt. $$\\text{Tỷ lệ thâm hụt NS} = \\frac{\\text{Mức thâm hụt NS}}{\\text{GDP}} \\times 100\\%$$"
        },
        {
          type: "classification",
          label: "Nguyên nhân và Tác động của thâm hụt NSNN",
          items: [
            "Nguyên nhân chủ quan: Cơ cấu thu chi thay đổi; bất cập quản lý điều hành (thất thu thuế, đầu tư công kém hiệu quả, huy động vốn kích cầu, quy mô chi tiêu Chính phủ quá lớn).",
            "Nguyên nhân khách quan: Diễn biến bất thường chu kỳ kinh doanh; khủng hoảng kinh tế; thiên tai, dịch bệnh, chiến tranh.",
            "Tác động: Gia tăng nợ công (gồm nợ Chính phủ, nợ được Chính phủ bảo lãnh, nợ chính quyền địa phương); lạm phát tăng; lãi suất thị trường tăng; chèn lấn đầu tư trong nước, tăng trưởng chậm; tăng thất nghiệp; thâm hụt cán cân thương mại; giảm uy tín quốc gia."
          ]
        },
        {
          type: "table",
          label: "Ưu, nhược điểm các biện pháp khắc phục thâm hụt NSNN",
          headers: ["Biện pháp", "Ưu điểm", "Nhược điểm"],
          rows: [
            ["(1) Phát hành tiền", "Đáp ứng nhanh chóng, không phải trả lãi, chi phí cơ hội trực tiếp thấp nhất, tốt khi kinh tế suy thoái.", "Nguy cơ tạo tổng cầu quá lớn → gây lạm phát tăng nhanh."],
            ["(2a) Vay trong nước", "Không gây lạm phát; tập trung tiền nhàn rỗi dân cư, dễ triển khai, tránh khủng hoảng nợ nước ngoài.", "Nguy cơ kìm hãm SXKD (chèn lấn đầu tư, tăng lãi suất); gánh nặng trả lãi tương lai."],
            ["(2b) Vay nước ngoài", "Hữu hiệu, không gây lạm phát.", "Gánh nặng nợ tăng, rủi ro tỷ giá, lệ thuộc nước ngoài; vốn ODA ngày càng hiếm."],
            ["(3) Dự trữ ngoại hối", "Tương đối chu toàn: đảm bảo ổn định tỷ giá, không gây lạm phát.", "Cần minh bạch, tính toán kỹ lưỡng; giới hạn bởi quy mô dự trữ."],
            ["(4) Tăng thuế (Đồ thị Laffer)", "Tăng nguồn thu bền vững nếu thuế suất chưa vượt ngưỡng tối ưu.", "Khó áp dụng, tốn kém; nếu thuế suất quá cao thì tổng thu thuế lại giảm."],
            ["(5) Cắt giảm chi tiêu", "Tình thế nhưng rất quan trọng khi bội chi và lạm phát cao.", "Biện pháp \"tiêu cực\" về mặt kinh tế học → làm giảm đầu tư phát triển."]
          ]
        },
        {
          type: "note",
          label: "Biện pháp toàn diện & lâu dài",
          content: "Nâng cao hiệu quả công tác quản lý và điều hành Ngân sách Nhà nước."
        }
      ]
    },
    {
      id: "c3-t05",
      title: "3.5. Tổ chức hệ thống NSNN và Phân cấp NSNN",
      source: "Slide Ch.3 (Tr. 30)",
      blocks: [
        {
          type: "concept",
          label: "Tổ chức hệ thống và Phân cấp NSNN",
          content: "Hệ thống NSNN được tổ chức phù hợp với hệ thống hành chính theo từng nước. Phân cấp NSNN giải quyết mọi mối quan hệ giữa chính quyền trung ương với các cấp địa phương liên quan đến hoạt động ngân sách: (1) Quan hệ về chế độ chính sách; (2) Quan hệ về mặt vật chất; (3) Quan hệ về chu trình ngân sách."
        }
      ]
    },
    {
      id: "c3-t06",
      title: "3.6. Năm ngân sách và Chu trình ngân sách",
      source: "Slide Ch.3 (Tr. 30) · Tóm tắt 2023 (Tr. 5) · Đáp án Ch.3 (Câu 5, 6, 7, 10, 22)",
      blocks: [
        {
          type: "characteristics",
          label: "Phân biệt Năm ngân sách và Chu trình ngân sách",
          items: [
            "Năm ngân sách: Là khoảng thời gian (thường 12 tháng) mà dự toán thu – chi tài chính của Nhà nước đã được Quốc hội phê chuẩn có hiệu lực thi hành. Thời điểm bắt đầu khác nhau giữa các nước: Việt Nam (1/1–31/12), Nhật Bản (1/4–31/3 năm sau), Mỹ & Thái Lan (1/10–30/9 năm sau).",
            "Chu trình ngân sách: Gồm 3 bước: (1) Lập dự toán ngân sách → (2) Thực hiện ngân sách → (3) Quyết toán ngân sách. Chu trình ngân sách dài hơn năm ngân sách (thường khoảng 2–3 năm); năm ngân sách là 1 giai đoạn của chu trình ngân sách."
          ]
        }
      ]
    },
    {
      id: "c3-t07",
      title: "3.7. Chính sách tài khóa",
      source: "Slide Ch.3 (Tr. 30) · Tóm tắt 2023 (Tr. 11) · Đáp án Ch.3 (Câu 39)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Chính sách tài khóa",
          content: "Chính sách tài khóa là hệ thống các chính sách tài chính của Chính phủ thực hiện trong năm tài chính nhằm tác động đến định hướng phát triển, ổn định và tăng trưởng nền kinh tế thông qua 2 công cụ chính là Thuế và Chi tiêu Chính phủ (tác động đến tổng cầu AD)."
        },
        {
          type: "characteristics",
          label: "Mục tiêu và Công cụ của Chính sách tài khóa",
          items: [
            "3 mục tiêu: Tăng trưởng kinh tế; Đảm bảo việc làm; Kiểm soát lạm phát.",
            "2 công cụ chính: Thuế và Chi tiêu Chính phủ."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c3-fc001",
      chapter: 3,
      front: "Khái niệm Ngân sách Nhà nước theo Luật NSNN 2015?",
      back: "Là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nhà nước có thẩm quyền quyết định để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước.",
      source: "Slide Ch.3 (Tr. 24)"
    },
    {
      id: "c3-fc002",
      chapter: 3,
      front: "Cơ quan nào có thẩm quyền cao nhất phê chuẩn dự toán và quyết toán NSNN hàng năm?",
      back: "Quốc hội (cơ quan lập pháp); Chính phủ (cơ quan hành pháp) tổ chức thực hiện; Kho bạc Nhà nước quản lý quỹ NSNN.",
      source: "Slide Ch.3 (Tr. 24) · Đáp án Ch.3 (Câu 47)"
    },
    {
      id: "c3-fc003",
      chapter: 3,
      front: "Phân biệt Thu trong cân đối và Thu ngoài cân đối NSNN?",
      back: "Thu trong cân đối (không hoàn trả): Thuế, phí, lệ phí, thu từ hoạt động kinh tế của Nhà nước, bán/cho thuê tài sản Nhà nước. Thu ngoài cân đối (có hoàn trả): Vay trong nước (phát hành trái phiếu CP) và Vay nước ngoài.",
      source: "Slide Ch.3 (Tr. 26–27) · Tóm tắt 2023 (Tr. 5)"
    },
    {
      id: "c3-fc004",
      chapter: 3,
      front: "Phân biệt Thuế, Phí và Lệ phí?",
      back: "Thuế: bắt buộc theo luật, không hoàn trả trực tiếp, nguồn thu lớn nhất. Phí: mang tính bù đắp khi dùng dịch vụ công cộng. Lệ phí: nộp khi cơ quan hành chính thực hiện thủ tục hành chính.",
      source: "Slide Ch.3 (Tr. 26–27)"
    },
    {
      id: "c3-fc005",
      chapter: 3,
      front: "Nguyên tắc cân đối nguồn thu cho Chi thường xuyên?",
      back: "Chi thường xuyên phải được đảm bảo bằng các khoản thu trong cân đối (không mang tính hoàn trả); KHÔNG được dùng các khoản vay nợ để tài trợ cho chi thường xuyên.",
      source: "Slide Ch.3 (Tr. 27) · Đáp án Ch.3 (Câu 12, 18, 36)"
    },
    {
      id: "c3-fc006",
      chapter: 3,
      front: "Phân biệt Chi thường xuyên và Chi đầu tư phát triển?",
      back: "Chi thường xuyên: duy trì hoạt động thường xuyên của bộ máy Nhà nước & đời sống quốc gia (chiếm tỷ trọng lớn nhất). Chi đầu tư phát triển: làm tăng thêm tài sản quốc gia, tạo lợi ích tương lai (hạ tầng, hỗ trợ vốn DNNN).",
      source: "Slide Ch.3 (Tr. 27–28) · Tóm tắt 2023 (Tr. 6)"
    },
    {
      id: "c3-fc007",
      chapter: 3,
      front: "Công thức tính Cán cân ngân sách và Tỷ lệ thâm hụt ngân sách?",
      back: "$$\\text{Cán cân NS} = \\text{Thu trong cân đối} - (\\text{Chi thường xuyên} + \\text{Chi ĐTPT})$$ $$\\text{Tỷ lệ thâm hụt NS} = \\frac{\\text{Mức thâm hụt NS}}{\\text{GDP}} \\times 100\\%$$",
      source: "Slide Ch.3 (Tr. 28) · Tóm tắt 2023 (Tr. 6)"
    },
    {
      id: "c3-fc008",
      chapter: 3,
      front: "6 biện pháp khắc phục thâm hụt NSNN là gì?",
      back: "1) Tăng thu (tăng thuế); 2) Giảm chi tiêu; 3) Phát hành tiền; 4) Sử dụng dự trữ ngoại hối; 5) Vay nợ trong nước; 6) Vay nợ nước ngoài. Biện pháp toàn diện lâu dài: Nâng cao hiệu quả quản lý & điều hành NSNN.",
      source: "Slide Ch.3 (Tr. 29–30)"
    },
    {
      id: "c3-fc009",
      chapter: 3,
      front: "Ưu và nhược điểm của biện pháp Phát hành tiền bù đắp thâm hụt NSNN?",
      back: "Ưu: Nhanh chóng, không trả lãi, chi phí cơ hội trực tiếp thấp nhất, tốt khi suy thoái. Nhược: Tạo tổng cầu quá lớn → gây lạm phát tăng nhanh.",
      source: "Slide Ch.3 (Tr. 29) · Đáp án Ch.3 (Câu 38)"
    },
    {
      id: "c3-fc010",
      chapter: 3,
      front: "Đồ thị Laffer nói lên điều gì về biện pháp tăng thuế?",
      back: "Tổng thu thuế bằng 0 khi thuế suất là 0% hoặc 100%. Khi thuế suất vượt quá mức tối ưu, tiếp tục tăng thuế sẽ làm tổng thu nhập thuế giảm xuống.",
      source: "Slide Ch.3 (Tr. 29)"
    },
    {
      id: "c3-fc011",
      chapter: 3,
      front: "Nợ công bao gồm những khoản nợ nào?",
      back: "Gồm 3 bộ phận: (1) Nợ Chính phủ, (2) Nợ được Chính phủ bảo lãnh, (3) Nợ chính quyền địa phương. KHÔNG bao gồm nợ của doanh nghiệp Nhà nước tự vay, tự trả.",
      source: "Đáp án Ch.3 (Câu 45)"
    },
    {
      id: "c3-fc012",
      chapter: 3,
      front: "Phân biệt Năm ngân sách và Chu trình ngân sách?",
      back: "Năm ngân sách (12 tháng) là giai đoạn thực hiện dự toán đã phê chuẩn. Chu trình ngân sách gồm 3 bước (Lập dự toán → Thực hiện → Quyết toán), kéo dài khoảng 2–3 năm (dài hơn năm ngân sách).",
      source: "Slide Ch.3 (Tr. 30) · Đáp án Ch.3 (Câu 6, 7, 22)"
    },
    {
      id: "c3-fc013",
      chapter: 3,
      front: "Thời điểm bắt đầu và kết thúc năm ngân sách của Việt Nam, Nhật Bản và Mỹ?",
      back: "Việt Nam: 1/1 – 31/12 (trùng năm dương lịch). Nhật Bản: 1/4 – 31/3 năm sau. Mỹ và Thái Lan: 1/10 – 30/9 năm sau.",
      source: "Đáp án Ch.3 (Câu 5, 21)"
    },
    {
      id: "c3-fc014",
      chapter: 3,
      front: "Chính sách tài khóa có mục tiêu và công cụ gì?",
      back: "Mục tiêu: Tăng trưởng kinh tế, đảm bảo việc làm, kiểm soát lạm phát. Công cụ: Thuế và Chi tiêu Chính phủ (tác động tới tổng cầu AD).",
      source: "Slide Ch.3 (Tr. 30) · Tóm tắt 2023 (Tr. 11)"
    }
  ],
  questions: [
    {
      id: "c3-q001",
      chapter: 3,
      type: "tf",
      question: "Thuế không phải là nguồn thu quan trọng nhất của NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 1 (Tr. 1)",
      explanation: {
        correctReason: "Thuế là khoản thu quan trọng nhất của NSNN: chiếm tỷ trọng lớn nhất trong tổng thu hằng năm và còn là công cụ quản lý vĩ mô nền kinh tế.",
        wrongReasons: { A: "Sai vì thuế luôn giữ vị trí nguồn thu chủ yếu và quan trọng nhất của NSNN." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q002",
      chapter: 3,
      type: "tf",
      question: "Biện pháp khắc phục thâm hụt NSNN hiệu quả nhất là phát hành tiền",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 2 (Tr. 1)",
      explanation: {
        correctReason: "Phát hành tiền để bù đắp thâm hụt dễ gây lạm phát cao, không phải biện pháp hiệu quả nhất. Các biện pháp căn bản là tăng thu hợp lý, cắt giảm chi, nâng cao hiệu quả quản lý NSNN và vay trong/ngoài nước có kiểm soát.",
        wrongReasons: { A: "Sai vì phát hành tiền có nhược điểm rất lớn là đẩy lạm phát tăng nhanh." },
        tip: "Phát hành tiền = chi phí cơ hội trực tiếp thấp nhất, nhưng KHÔNG phải hiệu quả nhất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q003",
      chapter: 3,
      type: "tf",
      question: "Phát hành tiền là biện pháp duy nhất để xử lý bội chi NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 3 (Tr. 1)",
      explanation: {
        correctReason: "Có nhiều biện pháp xử lý bội chi: tăng thu (thuế), cắt giảm chi tiêu, vay trong nước (trái phiếu, tín phiếu), vay nước ngoài, sử dụng dự trữ ngoại hối và phát hành tiền. Phát hành tiền chỉ là một trong số đó.",
        wrongReasons: { A: "Sai ở từ tuyệt đối hóa \"duy nhất\"." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q004",
      chapter: 3,
      type: "tf",
      question: "Vay nợ nước ngoài là biện pháp tốt nhất để xử lý bội chi NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 4 (Tr. 1)",
      explanation: {
        correctReason: "Vay nước ngoài kéo theo gánh nặng trả nợ bằng ngoại tệ, rủi ro tỷ giá, lệ thuộc nước ngoài và có thể kèm điều kiện ràng buộc, nên không phải biện pháp tốt nhất. Mỗi biện pháp đều có ưu, nhược điểm riêng.",
        wrongReasons: { A: "Sai vì vay nước ngoài tiềm ẩn rủi ro tỷ giá và lệ thuộc kinh tế – chính trị." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q005",
      chapter: 3,
      type: "tf",
      question: "Thời điểm bắt đầu và kết thúc năm ngân sách ở các nước trùng năm dương lịch",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 5 (Tr. 1)",
      explanation: {
        correctReason: "Thời điểm bắt đầu và kết thúc năm ngân sách khác nhau giữa các nước: Việt Nam theo năm dương lịch (1/1–31/12), Nhật Bản từ 1/4 đến 31/3 năm sau, Mỹ và Thái Lan từ 1/10 đến 30/9 năm sau.",
        wrongReasons: { A: "Sai vì không phải quốc gia nào cũng trùng năm dương lịch." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q006",
      chapter: 3,
      type: "tf",
      question: "Năm ngân sách là 1 giai đoạn của chu trình ngân sách",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 6 (Tr. 1)",
      explanation: {
        correctReason: "Chu trình ngân sách gồm ba khâu: lập dự toán, chấp hành (thực hiện) và quyết toán NSNN. Năm ngân sách là khoảng thời gian thực hiện dự toán đã được phê chuẩn, nên là một giai đoạn của chu trình ngân sách.",
        wrongReasons: { B: "Sai vì năm ngân sách nằm trong chu trình ngân sách (giai đoạn chấp hành)." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q007",
      chapter: 3,
      type: "tf",
      question: "Chu trình ngân sách là giai đoạn dự toán thu chi NSNN đã được Quốc hội phê chuẩn có hiệu lực thi hành",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 7 (Tr. 1)",
      explanation: {
        correctReason: "Giai đoạn dự toán thu chi đã được Quốc hội phê chuẩn có hiệu lực thi hành là \"năm ngân sách\". Chu trình ngân sách bao gồm toàn bộ quá trình từ lập dự toán, chấp hành đến quyết toán.",
        wrongReasons: { A: "Sai vì đã đánh tráo định nghĩa của \"năm ngân sách\" thành \"chu trình ngân sách\"." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q008",
      chapter: 3,
      type: "tf",
      question: "Khoản chi chiếm tỷ trọng lớn nhất trong cơ cấu chi hàng năm của NSNN là chi thường xuyên",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 8 (Tr. 1)",
      explanation: {
        correctReason: "Ở Việt Nam, chi thường xuyên (lương, hoạt động bộ máy, sự nghiệp giáo dục, y tế, quốc phòng, an ninh...) chiếm tỷ trọng lớn nhất trong cơ cấu chi NSNN hằng năm.",
        wrongReasons: { B: "Sai vì chi thường xuyên luôn chiếm tỷ trọng áp đảo so với chi đầu tư phát triển." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q009",
      chapter: 3,
      type: "tf",
      question: "Một trong những tác động của thâm hụt NSNN là giảm uy tín của quốc gia trên trường quốc tế",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 9 (Tr. 1)",
      explanation: {
        correctReason: "Thâm hụt NSNN kéo dài làm nợ công tăng, gây lo ngại về khả năng trả nợ, có thể bị hạ bậc xếp hạng tín nhiệm, làm giảm uy tín quốc gia trên thị trường quốc tế.",
        wrongReasons: { B: "Sai vì thâm hụt lớn và kéo dài trực tiếp ảnh hưởng xấu tới xếp hạng tín nhiệm quốc gia." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q010",
      chapter: 3,
      type: "tf",
      question: "Năm ngân sách là chu trình ngân sách được xác định là 1 năm",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 10 (Tr. 1)",
      explanation: {
        correctReason: "Năm ngân sách là giai đoạn thực hiện dự toán (thường 12 tháng); chu trình ngân sách (lập – chấp hành – quyết toán) dài hơn một năm, không trùng với năm ngân sách.",
        wrongReasons: { A: "Sai vì đồng nhất năm ngân sách với toàn bộ chu trình ngân sách." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q011",
      chapter: 3,
      type: "tf",
      question: "Thuế, phí, và các khoản tài trợ từ việc phát hành trái phiếu chính phủ đều là những khoản thu trong cân đối của NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 11 (Tr. 1)",
      explanation: {
        correctReason: "Thuế, phí, lệ phí là thu trong cân đối NSNN. Tiền thu từ phát hành trái phiếu Chính phủ là khoản vay có hoàn trả, thuộc thu ngoài cân đối dùng để bù đắp bội chi.",
        wrongReasons: { A: "Sai vì ghép \"phát hành trái phiếu chính phủ\" (thu ngoài cân đối) vào thu trong cân đối." },
        tip: "Phát hành trái phiếu CP = Vay nợ = Thu NGOÀI cân đối."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q012",
      chapter: 3,
      type: "tf",
      question: "Chi thường xuyên là những khoản chi không được tài trợ từ những khoản thu từ vay nợ",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 12 (Tr. 1–2)",
      explanation: {
        correctReason: "Theo nguyên tắc cân đối NSNN, chi thường xuyên phải được bảo đảm bằng các khoản thu trong cân đối (thu không hoàn trả); các khoản vay chỉ được dùng cho chi đầu tư phát triển, không dùng cho chi thường xuyên.",
        wrongReasons: { B: "Sai vì Luật NSNN nghiêm cấm dùng vốn vay để chi thường xuyên." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q013",
      chapter: 3,
      type: "tf",
      question: "Chi đầu tư phát triển là khoản chi quan trọng nhất của NSNN do làm tăng thêm tài sản quốc gia",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 13 (Tr. 2)",
      explanation: {
        correctReason: "Chi đầu tư phát triển có vai trò làm tăng tài sản quốc gia, thúc đẩy tăng trưởng, nhưng không thể khẳng định là khoản chi quan trọng nhất. Chi thường xuyên bảo đảm duy trì bộ máy nhà nước, quốc phòng, an ninh, giáo dục, y tế... cũng không thể thiếu; mỗi khoản chi có vai trò riêng.",
        wrongReasons: { A: "Sai vì tuyệt đối hóa chi đầu tư phát triển là \"quan trọng nhất\"." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q014",
      chapter: 3,
      type: "tf",
      question: "Thâm hụt NSNN khiến đầu tư trong nước giảm sút và thất nghiệp có xu hướng gia tăng",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 14 (Tr. 2)",
      explanation: {
        correctReason: "Thâm hụt NSNN làm tăng cầu vốn vay của Chính phủ, đẩy lãi suất lên, chèn lấn đầu tư tư nhân; đầu tư giảm làm sản xuất thu hẹp và thất nghiệp có xu hướng tăng (khớp Slide Tr. 28).",
        wrongReasons: { B: "Sai vì đây là tác động chèn lấn (crowding-out) điển hình của thâm hụt NSNN." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q015",
      chapter: 3,
      type: "tf",
      question: "Phát hành tín phiếu kho bạc là biện pháp tốt nhất để xử lý bội chi NSNN trong dài hạn",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 15 (Tr. 2)",
      explanation: {
        correctReason: "Tín phiếu kho bạc là công cụ vay ngắn hạn (dưới 1 năm), chỉ phù hợp để bù đắp thiếu hụt tạm thời trong năm. Để xử lý bội chi dài hạn cần cải cách thu, chi và vay dài hạn (trái phiếu Chính phủ).",
        wrongReasons: { A: "Sai vì tín phiếu kho bạc là công cụ ngắn hạn, không dùng cho mục tiêu dài hạn." },
        tip: "Tín phiếu kho bạc = ngắn hạn; Trái phiếu Chính phủ = trung – dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q016",
      chapter: 3,
      type: "tf",
      question: "Thâm hụt NSNN khiến nợ công có xu hướng tăng cao",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 16 (Tr. 2)",
      explanation: {
        correctReason: "Thâm hụt NSNN phải được bù đắp chủ yếu bằng vay nợ (trong và ngoài nước), nên thâm hụt kéo dài làm quy mô nợ công tăng lên.",
        wrongReasons: { B: "Sai vì bội chi ngân sách là nguyên nhân trực tiếp làm tích lũy nợ công." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q017",
      chapter: 3,
      type: "tf",
      question: "Thâm hụt NSNN khiến lãi suất trong nước giảm đi",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 17 (Tr. 2)",
      explanation: {
        correctReason: "Thâm hụt NSNN làm Chính phủ tăng vay nợ (phát hành trái phiếu), cầu vốn vay tăng nên lãi suất trong nước có xu hướng TĂNG, không giảm.",
        wrongReasons: { A: "Sai chiều biến động của lãi suất." },
        tip: "Thâm hụt NSNN ↑ → Cầu vốn vay ↑ → Lãi suất ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q018",
      chapter: 3,
      type: "tf",
      question: "Những khoản chi thường xuyên phải được đảm bảo bằng những khoản thu không mang tính hoàn trả của NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 18 (Tr. 2)",
      explanation: {
        correctReason: "Nguyên tắc cân đối NSNN: thu trong cân đối (thuế, phí, lệ phí — các khoản không hoàn trả) phải lớn hơn hoặc bằng chi thường xuyên; không dùng các khoản vay cho chi thường xuyên.",
        wrongReasons: { B: "Sai vì đây là nguyên tắc bắt buộc trong cân đối NSNN (Slide Tr. 27)." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q019",
      chapter: 3,
      type: "tf",
      question: "Chi thường xuyên là khoản chi quan trọng nhất vì giúp làm tăng thêm tài sản quốc gia, thúc đẩy tăng trưởng kinh tế",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 19 (Tr. 2)",
      explanation: {
        correctReason: "Làm tăng tài sản quốc gia, thúc đẩy tăng trưởng là đặc điểm của chi đầu tư phát triển. Chi thường xuyên nhằm duy trì hoạt động thường xuyên của bộ máy nhà nước, không trực tiếp tạo thêm tài sản quốc gia.",
        wrongReasons: { A: "Sai vì gán đặc trưng của chi đầu tư phát triển cho chi thường xuyên." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q020",
      chapter: 3,
      type: "tf",
      question: "Về cân đối NSNN thì thu thường xuyên (thu trong cân đối) chỉ được dùng cho chi thường xuyên",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 20 (Tr. 2)",
      explanation: {
        correctReason: "Thu trong cân đối phải bảo đảm trước hết cho chi thường xuyên, phần còn dư được dùng cho chi đầu tư phát triển (góp phần tích lũy ngày càng cao cho đầu tư). Không phải \"chỉ được dùng cho chi thường xuyên\".",
        wrongReasons: { A: "Sai ở từ \"chỉ\" — phần thặng dư thu thường xuyên vẫn chi cho đầu tư phát triển." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q021",
      chapter: 3,
      type: "tf",
      question: "Thời điểm tính năm NSNN của các quốc gia là giống nhau",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 21 (Tr. 2)",
      explanation: {
        correctReason: "Thời điểm tính năm ngân sách khác nhau giữa các quốc gia (Việt Nam: 1/1–31/12; Nhật Bản: 1/4–31/3; Mỹ, Thái Lan: 1/10–30/9).",
        wrongReasons: { A: "Sai vì mỗi quốc gia quy định năm tài khóa riêng phù hợp với đặc thù kinh tế – hành chính." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q022",
      chapter: 3,
      type: "tf",
      question: "Một chu trình NSNN có thể kéo dài 5 năm hoặc lâu hơn",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 22 (Tr. 2–3)",
      explanation: {
        correctReason: "Một chu trình NSNN (từ lập dự toán đến quyết toán) dài hơn một năm ngân sách, thường khoảng 2–3 năm, không kéo dài tới 5 năm.",
        wrongReasons: { A: "Sai vì khoảng thời gian 5 năm vượt quá độ dài thông thường của một chu trình ngân sách hằng năm." },
        tip: "Năm NS = 1 năm (12 tháng); Chu trình NS ≈ 2–3 năm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q023",
      chapter: 3,
      type: "tf",
      question: "Dự trữ ngoại hối của quốc gia là một trong các khoản thu của NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 23 (Tr. 3)",
      explanation: {
        correctReason: "Dự trữ ngoại hối là tài sản của quốc gia do NHTW quản lý, không phải khoản thu NSNN.",
        wrongReasons: { A: "Sai vì dự trữ ngoại hối thuộc quản lý của NHTW, chỉ có thể được xem xét sử dụng làm biện pháp hỗ trợ bù đắp thâm hụt chứ không phải khoản thu ngân sách." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q024",
      chapter: 3,
      type: "tf",
      question: "Chi khắc phục hậu quả của thiên tai là chi thường xuyên của NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 24 (Tr. 3)",
      explanation: {
        correctReason: "Chi khắc phục hậu quả thiên tai (cứu trợ, hỗ trợ đời sống, khắc phục thiệt hại) mang tính chất tiêu dùng, duy trì đời sống xã hội, thuộc chi thường xuyên (thường bố trí từ dự phòng ngân sách).",
        wrongReasons: { B: "Sai vì đây là khoản chi mang tính duy trì đời sống xã hội chứ không phải đầu tư xây dựng mới tài sản quốc gia." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q025",
      chapter: 3,
      type: "tf",
      question: "Thâm hụt NSNN tăng cao khiến cho tăng trưởng kinh tế bị đe doạ",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 25 (Tr. 3)",
      explanation: {
        correctReason: "Thâm hụt NSNN cao gây áp lực lạm phát, tăng lãi suất, chèn lấn đầu tư tư nhân và gia tăng nợ công, từ đó đe dọa tăng trưởng kinh tế bền vững.",
        wrongReasons: { B: "Sai vì thâm hụt quá cao gây bất ổn vĩ mô và kìm hãm tăng trưởng dài hạn." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q026",
      chapter: 3,
      type: "tf",
      question: "Nếu thu NSNN vượt nhiều lần so với dự toán, đó là điều tích cực đối với nền kinh tế",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 26 (Tr. 3)",
      explanation: {
        correctReason: "Thu NSNN vượt nhiều lần so với dự toán cho thấy công tác lập dự toán thiếu chính xác, có thể do động viên quá mức vào NSNN làm giảm nguồn lực của doanh nghiệp, dân cư, không hẳn là tích cực.",
        wrongReasons: { A: "Sai vì thu vượt quá xa dự toán phản ánh dự báo kém hoặc gánh nặng thuế quá cao lên khu vực tư nhân." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q027",
      chapter: 3,
      type: "tf",
      question: "Nếu chi NSNN thấp hơn nhiều so với dự toán, điều đó cho thấy hiệu quả trong quản lý NSNN",
      options: [{ key: "A", text: "Đúng" }, { key: "B", text: "Sai" }],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 27 (Tr. 3)",
      explanation: {
        correctReason: "Chi thấp hơn nhiều so với dự toán có thể do không giải ngân được vốn, chậm triển khai dự án, hoặc dự toán thiếu chính xác, chứ không nhất thiết phản ánh hiệu quả quản lý.",
        wrongReasons: { A: "Sai vì giải ngân chậm gây lãng phí nguồn lực và trì trệ đầu tư công." },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q028",
      chapter: 3,
      type: "mcq",
      question: "Những đặc điểm nào sau đây không đúng với bản chất của NSNN:",
      options: [
        { key: "A", text: "NSNN luôn gắn chặt với sở hữu Nhà nước" },
        { key: "B", text: "NSNN nhằm phục vụ lợi ích toàn xã hội" },
        { key: "C", text: "NSNN luôn vận động thường xuyên, liên tục" },
        { key: "D", text: "Hoạt động thu, chi NSNN luôn được thực hiện theo nguyên tắc không hoàn trả trực tiếp" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.3 – Câu 28 (Tr. 3)",
      explanation: {
        correctReason: "Mệnh đề D không đúng: không phải mọi hoạt động thu, chi NSNN đều theo nguyên tắc không hoàn trả trực tiếp (ví dụ vay nợ, cho vay của NSNN là có hoàn trả). Slide Tr. 24 cũng ghi rõ là \"chủ yếu\" chứ không phải \"luôn\".",
        wrongReasons: {
          A: "Đúng với bản chất NSNN (đối tượng sở hữu là Nhà nước).",
          B: "Đúng — NSNN luôn chứa đựng lợi ích chung, lợi ích công cộng.",
          C: "Đúng — quỹ NSNN vận động liên tục theo hoạt động của Nhà nước."
        },
        tip: "Cẩn thận từ tuyệt đối \"luôn\" — thu vay nợ (phát hành TPCP) là có hoàn trả."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q029",
      chapter: 3,
      type: "mcq",
      question: "Những khoản mục thu thường xuyên trong cân đối NSNN bao gồm:",
      options: [
        { key: "A", text: "Thuế, sở hữu tài sản, phí và lệ phí, lợi tức cổ phần, cho thuê tài sản thuộc sở hữu Nhà nước" },
        { key: "B", text: "Thuế, sở hữu tài sản, phí và lệ phí, lợi tức cổ phần" },
        { key: "C", text: "Thuế, sở hữu tài sản, phí và lệ phí, cho thuê tài sản thuộc sở hữu Nhà nước" },
        { key: "D", text: "Thuế, sở hữu tài sản, phí và lệ phí" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 29 (Tr. 3)",
      explanation: {
        correctReason: "Theo giáo trình, thu trong cân đối NSNN gồm: thuế, phí, lệ phí; thu về bán và cho thuê tài sản thuộc sở hữu Nhà nước; thu lợi tức cổ phần của Nhà nước và các khoản thu khác theo luật định — đầy đủ nhất là phương án A.",
        wrongReasons: {
          B: "Đúng nhưng thiếu \"cho thuê tài sản thuộc sở hữu Nhà nước\".",
          C: "Đúng nhưng thiếu \"lợi tức cổ phần\".",
          D: "Đúng nhưng thiếu cả lợi tức cổ phần và cho thuê tài sản Nhà nước."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q030",
      chapter: 3,
      type: "mcq",
      question: "Những khoản chi nào dưới đây của NSNN là chi cho đầu tư phát triển kinh tế xã hội:",
      options: [
        { key: "A", text: "Chi dự trữ Nhà nước, chi chuyển nhượng đầu tư" },
        { key: "B", text: "Chi hỗ trợ vốn cho DNNN, và đầu tư vào cơ sở hạ tầng cơ sở của nền kinh tế" },
        { key: "C", text: "Chi chăm sóc và bảo vệ trẻ em" },
        { key: "D", text: "Tất cả các phương án trên" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 30 (Tr. 3)",
      explanation: {
        correctReason: "Chi đầu tư phát triển là các khoản chi làm tăng tài sản quốc gia: hỗ trợ vốn cho DNNN, đầu tư xây dựng cơ sở hạ tầng...",
        wrongReasons: {
          A: "Chi dự trữ nhà nước thuộc nhóm \"các khoản chi khác\".",
          C: "Chi chăm sóc, bảo vệ trẻ em thuộc chi thường xuyên (văn hóa – xã hội).",
          D: "Sai vì A và C không thuộc chi đầu tư phát triển."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q031",
      chapter: 3,
      type: "mcq",
      question: "Khoản thu nào dưới đây chiếm tỷ trọng lớn nhất trong tổng thu NSNN năm ở Việt Nam:",
      options: [
        { key: "A", text: "Thuế" },
        { key: "B", text: "Phí" },
        { key: "C", text: "Lệ phí" },
        { key: "D", text: "Sở hữu tài sản: DNNN và các tài sản khác" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 31 (Tr. 3)",
      explanation: {
        correctReason: "Thuế là khoản thu chiếm tỷ trọng lớn nhất trong tổng thu NSNN của Việt Nam hằng năm.",
        wrongReasons: {
          B: "Phí chỉ chiếm tỷ trọng nhỏ, mang tính bù đắp dịch vụ công.",
          C: "Lệ phí chỉ chiếm tỷ trọng rất nhỏ từ thủ tục hành chính.",
          D: "Thu từ tài sản Nhà nước chiếm tỷ trọng thấp hơn nhiều so với thuế."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q032",
      chapter: 3,
      type: "mcq",
      question: "Những đặc điểm nào sau đây không đúng với tính chất không hoàn trả trực tiếp của NSNN",
      options: [
        { key: "A", text: "Phần giá trị mà người đó được hưởng thụ có thể nhiều hơn khoản đóng góp mà họ đã nộp vào NSNN" },
        { key: "B", text: "Phần giá trị mà người đó được hưởng luôn ít hơn khoản đóng góp mà họ đã nộp vào NSNN" },
        { key: "C", text: "Người nộp thuế không có quyền đòi hỏi Nhà nước phải cung cấp hàng hóa dịch vụ công cộng trực tiếp cho mình rồi mới nộp thuế cho Nhà nước" },
        { key: "D", text: "Phương án B và C" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 32 (Tr. 4)",
      explanation: {
        correctReason: "Tính không hoàn trả trực tiếp nghĩa là phần giá trị người nộp được hưởng thụ không nhất thiết tương ứng với khoản đã đóng góp — có thể nhiều hơn hoặc ít hơn. Mệnh đề B (\"luôn ít hơn\") là sai.",
        wrongReasons: {
          A: "Đúng với tính không hoàn trả trực tiếp (VD người nghèo đóng thuế ít nhưng hưởng phúc lợi nhiều hơn).",
          C: "Đúng với tính bắt buộc và không hoàn trả trực tiếp của thuế.",
          D: "Sai vì C đúng, chỉ có B sai."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q033",
      chapter: 3,
      type: "mcq",
      question: "Ảnh hưởng của thâm hụt NSNN đối với nền kinh tế thông qua sự tác động tới:",
      options: [
        { key: "A", text: "Lãi suất thị trường" },
        { key: "B", text: "Tổng tiết kiệm quốc gia" },
        { key: "C", text: "Đầu tư và cán cân thương mại quốc tế" },
        { key: "D", text: "Cả A, B, C" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.3 – Câu 33 (Tr. 4)",
      explanation: {
        correctReason: "Thâm hụt NSNN tác động đến nền kinh tế qua lãi suất thị trường (tăng), tổng tiết kiệm quốc gia (giảm), đầu tư và cán cân thương mại quốc tế (chèn lấn đầu tư, thâm hụt thương mại).",
        wrongReasons: {
          A: "Đúng nhưng chưa đủ.",
          B: "Đúng nhưng chưa đủ.",
          C: "Đúng nhưng chưa đủ."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q034",
      chapter: 3,
      type: "mcq",
      question: "Thuế được coi là có vai trò quan trọng đối với nền kinh tế vì:",
      options: [
        { key: "A", text: "Thuế là nguồn thu chủ yếu của NSNN và là công cụ quản lý và điều tiết vĩ mô nền KTQD" },
        { key: "B", text: "Thuế là công cụ để kích thích nhập khẩu và thu hút đầu tư nước ngoài vào Việt Nam, đặc biệt trong giai đoạn công nghiệp hóa, hiện đại hóa hiện nay" },
        { key: "C", text: "Chính sách thuế là một trong những nội dung cơ bản của chính sách tài chính quốc gia" },
        { key: "D", text: "Việc quy định nghĩa vụ đóng thuế về Thuế thường được phổ biến thành Luật hay do Bộ Tài chính trực tiếp ban hành" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 34 (Tr. 4)",
      explanation: {
        correctReason: "Thuế quan trọng vì vừa là nguồn thu chủ yếu của NSNN vừa là công cụ quản lý và điều tiết vĩ mô nền kinh tế quốc dân (khớp Slide Tr. 26).",
        wrongReasons: {
          B: "Sai ở ý \"kích thích nhập khẩu\" — thuế nhập khẩu thường dùng để bảo hộ sản xuất trong nước chứ không kích thích nhập khẩu.",
          C: "Chỉ nêu vị trí của chính sách thuế, chưa giải thích trực tiếp vai trò đối với nền kinh tế.",
          D: "Chỉ nói về hình thức pháp lý (và Luật Thuế do Quốc hội ban hành, không phải Bộ Tài chính)."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q035",
      chapter: 3,
      type: "mcq",
      question: "Trong các khoản chi sau, khoản chi nào là thuộc chi thường xuyên",
      options: [
        { key: "A", text: "Chi về bảo vệ chủ quyền quốc gia" },
        { key: "B", text: "Chi phí chuyển nhượng đầu tư" },
        { key: "C", text: "Chi xây dựng trường học" },
        { key: "D", text: "Chi thành lập doanh nghiệp nhà nước" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 35 (Tr. 4)",
      explanation: {
        correctReason: "Chi về bảo vệ chủ quyền quốc gia (quốc phòng, an ninh, ngoại giao) thuộc chi thường xuyên.",
        wrongReasons: {
          B: "Thuộc chi đầu tư phát triển.",
          C: "Xây dựng mới cơ sở hạ tầng trường học thuộc chi đầu tư phát triển.",
          D: "Thành lập DNNN thuộc chi đầu tư phát triển."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q036",
      chapter: 3,
      type: "mcq",
      question: "Nguồn thu nào sau đây sẽ bảo đảm khoản Chi thường xuyên của NSNN:",
      options: [
        { key: "A", text: "Thu ngoài cân đối NSNN" },
        { key: "B", text: "Thu trong cân đối NSNN" },
        { key: "C", text: "Thu trong cân đối NSNN và vay trong nước" },
        { key: "D", text: "Thu trong cân đối NSNN và vay nước ngoài" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 36 (Tr. 4)",
      explanation: {
        correctReason: "Chi thường xuyên phải được bảo đảm bằng thu trong cân đối NSNN (các khoản thu không hoàn trả); không được dùng các khoản vay trong và ngoài nước cho chi thường xuyên.",
        wrongReasons: {
          A: "Thu ngoài cân đối là vốn vay, không được dùng cho chi thường xuyên.",
          C: "Sai vì có \"vay trong nước\".",
          D: "Sai vì có \"vay nước ngoài\"."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q037",
      chapter: 3,
      type: "mcq",
      question: "Trong các giải pháp nhằm khắc phục thâm hụt NSNN sau đây, giải pháp nào sẽ có ảnh hưởng đến mức cung tiền tệ?",
      options: [
        { key: "A", text: "Phát hành thêm tiền mặt vào lưu thông, phát hành và bán trái phiếu chính phủ cho các NHTM" },
        { key: "B", text: "Vay dân cư trong nước thông qua phát hành trái phiếu Chính phủ và Tín phiếu Kho bạc" },
        { key: "C", text: "Phát hành trái phiếu quốc tế" },
        { key: "D", text: "Tăng thuế, cắt giảm chi tiêu" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 37 (Tr. 4)",
      explanation: {
        correctReason: "Phát hành thêm tiền và bán trái phiếu Chính phủ cho các NHTM (ngân hàng dùng dự trữ/tạo tiền để mua) làm thay đổi lượng tiền cung ứng.",
        wrongReasons: {
          B: "Vay dân cư chỉ chuyển tiền từ khu vực tư nhân sang Chính phủ rồi chi ra, không làm tăng cung tiền.",
          C: "Phát hành trái phiếu quốc tế huy động vốn ngoại tệ từ nước ngoài, không trực tiếp in thêm nội tệ.",
          D: "Tăng thuế, cắt giảm chi tiêu chỉ điều chuyển nguồn lực giữa các chủ thể, không thay đổi cung tiền."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q038",
      chapter: 3,
      type: "mcq",
      question: "Giải pháp bù đắp thâm hụt NSNN có chi phí cơ hội thấp nhất là:",
      options: [
        { key: "A", text: "Chỉ cần phát hành thêm tiền mặt vào lưu thông" },
        { key: "B", text: "Vay tiền của dân cư" },
        { key: "C", text: "Chỉ cần tăng thuế, đặc biệt thuế thu nhập doanh nghiệp" },
        { key: "D", text: "Chỉ cần tăng thuế, đặc biệt là thuế xuất - nhập khẩu" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 38 (Tr. 4)",
      explanation: {
        correctReason: "Phát hành tiền là giải pháp có chi phí cơ hội trực tiếp thấp nhất (không phải trả lãi, không lấy bớt nguồn lực trực tiếp của dân cư, doanh nghiệp), dù tiềm ẩn nguy cơ lạm phát.",
        wrongReasons: {
          B: "Vay dân cư phải chịu chi phí trả lãi và có thể chèn lấn đầu tư tư nhân.",
          C: "Tăng thuế TNDN tốn kém chi phí quản lý và làm giảm động lực đầu tư của doanh nghiệp.",
          D: "Tăng thuế XNK làm méo mó thương mại và tốn chi phí thực thi."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q039",
      chapter: 3,
      type: "mcq",
      question: "Chính sách tài khóa được hiểu là",
      options: [
        { key: "A", text: "Chính sách tiền tệ mở rộng theo quan điểm mới" },
        { key: "B", text: "Chính sách tài chính quốc gia" },
        { key: "C", text: "Là chính sách kinh tế vĩ mô nhằm ổn định và tăng trưởng nền kinh tế thông qua các công cụ Thu, Chi NSNN" },
        { key: "D", text: "Là bộ phận cấu thành chính sách tài chính quốc gia, có các công cụ Thu, Chi NSNN, và các công cụ điều tiết Cung và Cầu tiền tệ" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.3 – Câu 39 (Tr. 4–5)",
      explanation: {
        correctReason: "Chính sách tài khóa là chính sách kinh tế vĩ mô của Chính phủ nhằm ổn định và tăng trưởng nền kinh tế thông qua các công cụ Thu (thuế) và Chi NSNN.",
        wrongReasons: {
          A: "Sai vì chính sách tài khóa khác với chính sách tiền tệ.",
          B: "Quá rộng — chính sách tài chính quốc gia bao gồm nhiều bộ phận hơn.",
          D: "Sai vì các công cụ điều tiết Cung và Cầu tiền tệ thuộc về chính sách tiền tệ (do NHTW thực hiện)."
        },
        tip: "Tài khóa = Chính phủ + Thuế & Chi NSNN; Tiền tệ = NHTW + Cung tiền & Lãi suất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q040",
      chapter: 3,
      type: "mcq",
      question: "Trong các khoản thu sau, khoản thu nào không nằm trong cân đối NSNN",
      options: [
        { key: "A", text: "Thuế, phí và lệ phí" },
        { key: "B", text: "Thu từ phát hành trái phiếu Chính phủ" },
        { key: "C", text: "Thu từ bán và cho thuê tài sản của Nhà nước" },
        { key: "D", text: "Thu từ hoạt động đầu tư vốn của Nhà nước" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 40 (Tr. 5)",
      explanation: {
        correctReason: "Thu từ phát hành trái phiếu Chính phủ là khoản vay có hoàn trả, dùng để bù đắp bội chi, không nằm trong cân đối NSNN (thuộc thu ngoài cân đối).",
        wrongReasons: {
          A: "Thuộc thu trong cân đối NSNN.",
          C: "Thuộc thu trong cân đối NSNN.",
          D: "Thuộc thu trong cân đối NSNN."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q041",
      chapter: 3,
      type: "mcq",
      question: "Chi sự nghiệp giáo dục đào tạo và dạy nghề thuộc nhóm chi nào?",
      options: [
        { key: "A", text: "Chi thường xuyên" },
        { key: "B", text: "Chi đầu tư phát triển" },
        { key: "C", text: "Chi dự trữ quốc gia" },
        { key: "D", text: "Chi dự phòng" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 41 (Tr. 5)",
      explanation: {
        correctReason: "Chi sự nghiệp giáo dục đào tạo và dạy nghề thuộc nhóm chi thường xuyên (Luật NSNN và Slide Tr. 27 liệt kê rõ trong chi thường xuyên).",
        wrongReasons: {
          B: "Chi xây dựng mới cơ sở vật chất trường học mới là chi đầu tư phát triển, còn chi sự nghiệp hoạt động là chi thường xuyên.",
          C: "Chi dự trữ quốc gia là nhóm chi riêng.",
          D: "Chi dự phòng dùng cho các nhiệm vụ phát sinh đột xuất như thiên tai, dịch bệnh."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q042",
      chapter: 3,
      type: "mcq",
      question: "Vai trò nào sau đây không phải của NSNN",
      options: [
        { key: "A", text: "Cung cấp nguồn vốn cho doanh nghiệp" },
        { key: "B", text: "Ổn định thị trường hàng hóa thiết yếu" },
        { key: "C", text: "Cung cấp nguồn lực đảm bảo vận hành bộ máy nhà nước" },
        { key: "D", text: "Điều tiết cơ cấu vùng miền" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 42 (Tr. 5)",
      explanation: {
        correctReason: "NSNN không có vai trò cung cấp nguồn vốn cho (mọi) doanh nghiệp; doanh nghiệp tự huy động vốn trên thị trường tài chính hoặc qua ngân hàng.",
        wrongReasons: {
          B: "Là vai trò điều tiết thị trường của NSNN (ổn định giá cả).",
          C: "Là vai trò duy trì hoạt động bộ máy Nhà nước.",
          D: "Là vai trò điều tiết kinh tế – xã hội, thu hẹp khoảng cách vùng miền."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q043",
      chapter: 3,
      type: "mcq",
      question: "Ngân sách Trung ương phải đảm bảo chi trả nào sau đây 100%?",
      options: [
        { key: "A", text: "Lương giáo viên mầm non" },
        { key: "B", text: "Trả nợ gốc, lãi vay của Chính phủ" },
        { key: "C", text: "Xây dựng trụ sở cho các địa phương sau sáp nhập" },
        { key: "D", text: "Hỗ trợ người có công với cách mạng" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.3 – Câu 43 (Tr. 5)",
      explanation: {
        correctReason: "Trả nợ gốc và lãi các khoản tiền do Chính phủ vay là nhiệm vụ chi do ngân sách Trung ương đảm bảo 100%.",
        wrongReasons: {
          A: "Lương giáo viên mầm non chủ yếu do ngân sách địa phương đảm bảo theo phân cấp.",
          C: "Thuộc nhiệm vụ chi đầu tư của ngân sách địa phương (có thể có hỗ trợ một phần).",
          D: "Thực hiện phối hợp theo phân cấp giữa Trung ương và địa phương."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q044",
      chapter: 3,
      type: "mcq",
      question: "Khoản chi trả nợ lãi vay thuộc loại chi nào?",
      options: [
        { key: "A", text: "Chi thường xuyên" },
        { key: "B", text: "Chi đầu tư phát triển" },
        { key: "C", text: "Chi dự phòng" },
        { key: "D", text: "Chi trả nợ gốc và lãi" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 44 (Tr. 5)",
      explanation: {
        correctReason: "Theo giáo trình, chi trả lãi, trả nợ vay của Chính phủ được xếp vào nhóm chi phí chuyển nhượng thuộc chi thường xuyên (riêng chi trả nợ gốc thuộc \"các khoản chi khác\").",
        wrongReasons: {
          B: "Sai vì trả lãi vay không tạo thêm tài sản quốc gia.",
          C: "Sai vì trả lãi vay là nghĩa vụ định kỳ biết trước, không phải khoản dự phòng bất thường.",
          D: "Không phải nhóm phân loại chuẩn theo tính chất chi trong giáo trình."
        },
        tip: "Lưu ý thi: Theo giáo trình, chi trả LÃI vay xếp vào Chi thường xuyên."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q045",
      chapter: 3,
      type: "mcq",
      question: "Nợ công không bao gồm khoản nợ nào sau đây",
      options: [
        { key: "A", text: "Nợ Chính phủ" },
        { key: "B", text: "Nợ được Chính phủ bảo lãnh" },
        { key: "C", text: "Nợ của doanh nghiệp Nhà nước tự trả" },
        { key: "D", text: "Nợ địa phương" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.3 – Câu 45 (Tr. 5)",
      explanation: {
        correctReason: "Nợ công gồm 3 bộ phận: nợ Chính phủ, nợ được Chính phủ bảo lãnh và nợ chính quyền địa phương. Nợ do doanh nghiệp nhà nước tự vay, tự trả (không được Chính phủ bảo lãnh) không thuộc nợ công.",
        wrongReasons: {
          A: "Thuộc nợ công.",
          B: "Thuộc nợ công.",
          D: "Thuộc nợ công."
        },
        tip: "Nợ công = Nợ CP + Nợ CP bảo lãnh + Nợ địa phương (KHÔNG gồm nợ DNNN tự vay tự trả)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q046",
      chapter: 3,
      type: "mcq",
      question: "Mức độ thâm hụt NSNN tăng cao sẽ khiến cho:",
      options: [
        { key: "A", text: "Lãi suất tăng" },
        { key: "B", text: "Xuất khẩu giảm" },
        { key: "C", text: "Thu nhập của người dân giảm" },
        { key: "D", text: "GDP tăng cao" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.3 – Câu 46 (Tr. 5)",
      explanation: {
        correctReason: "Thâm hụt NSNN cao buộc Chính phủ tăng vay nợ (phát hành trái phiếu), làm cầu vốn vay tăng nên đẩy lãi suất thị trường tăng lên.",
        wrongReasons: {
          B: "Chỉ là hệ quả gián tiếp có thể xảy ra qua tỷ giá, không trực tiếp bằng tác động tăng lãi suất.",
          C: "Không phải tác động trực tiếp tất yếu của thâm hụt NSNN.",
          D: "Sai — thâm hụt cao kéo dài chèn lấn đầu tư và làm tăng trưởng chậm lại."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c3-q047",
      chapter: 3,
      type: "mcq",
      question: "Cơ quan nào có thẩm quyền cao nhất trong quyết định phê chuẩn dự toán, quyết toán hàng năm của NSNN?",
      options: [
        { key: "A", text: "Bộ Tài chính" },
        { key: "B", text: "Chính phủ" },
        { key: "C", text: "Quốc hội" },
        { key: "D", text: "Ủy ban Tài chính Ngân sách của Quốc hội" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.3 – Câu 47 (Tr. 5)",
      explanation: {
        correctReason: "Quốc hội là cơ quan quyền lực nhà nước cao nhất, có thẩm quyền quyết định dự toán NSNN, phân bổ ngân sách Trung ương và phê chuẩn quyết toán NSNN hằng năm.",
        wrongReasons: {
          A: "Bộ Tài chính là cơ quan chuyên môn giúp Chính phủ tổng hợp, lập dự toán và điều hành NSNN.",
          B: "Chính phủ trình dự toán và tổ chức chấp hành (thực hiện) NSNN.",
          D: "Ủy ban Tài chính Ngân sách là cơ quan thẩm tra của Quốc hội, không phải cơ quan quyết định cao nhất."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};