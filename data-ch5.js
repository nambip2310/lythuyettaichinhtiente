/**
 * DỮ LIỆU CHƯƠNG 5: TÍN DỤNG VÀ LÃI SUẤT
 * Nguồn: slide lttctt.pdf (Tr. 40–49), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 8),
 *        Chương 5_Tín dụng và Lãi suất.pdf (tiêu đề in "Chương 7" theo sách bài tập – 73 câu hỏi có giải chi tiết).
 * Biến toàn cục: window.DATA_CH5
 */
window.DATA_CH5 = {
  id: 5,
  name: "Tín dụng và lãi suất",
  note: "Gồm 6 mục lý thuyết đầy đủ từ Slide Tr. 40–49 & Tóm tắt Tr. 8, 16 flashcard và trọn bộ 73 câu trắc nghiệm (có 2 câu gắn cờ ⚠ Cần kiểm tra: Câu 58 và Câu 65).",
  keywords: [
    "Tín dụng thương mại",
    "Tín dụng ngân hàng",
    "Tín dụng Nhà nước",
    "Tín dụng thuê mua",
    "Thuê vận hành & Thuê tài chính",
    "Lãi suất danh nghĩa & Lãi suất thực",
    "Phương trình Fisher",
    "Lãi đơn & Lãi kép",
    "Lãi suất hoàn vốn (YTM)",
    "Định giá trái phiếu",
    "Tỷ suất lợi tức",
    "Rủi ro lãi suất",
    "Khung ưa thích thanh khoản (Keynes)",
    "4 hiệu ứng tăng cung tiền",
    "Cấu trúc rủi ro & Cấu trúc kỳ hạn lãi suất",
    "Lý thuyết kỳ vọng / Thị trường phân cách / Phần bù thanh khoản"
  ],
  theory: [
    {
      id: "c5-t01",
      title: "5.1. Tổng quan về Tín dụng và Các hình thức Tín dụng",
      source: "Slide Ch.5 (Tr. 40–42) · Tóm tắt 2023 (Tr. 8)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm và nguyên tắc Tín dụng",
          content: "Tín dụng là quan hệ vay mượn sử dụng vốn lẫn nhau giữa các chủ thể (cá nhân, doanh nghiệp, ngân hàng, chính phủ) dựa trên 3 nguyên tắc cơ bản: có hoàn trả, có lãi suất và có thời hạn. Tín dụng là bộ phận quan trọng của hệ thống tài chính và là hoạt động truyền thống, cơ bản mang lại thu nhập chủ yếu của các ngân hàng."
        },
        {
          type: "table",
          label: "4 hình thức Tín dụng chủ yếu trong nền kinh tế",
          headers: ["Hình thức", "Bản chất & Chủ thể", "Đặc điểm cần nhớ"],
          rows: [
            ["Tín dụng thương mại", "Quan hệ cho vay vốn giữa những người sản xuất kinh doanh, thực hiện dưới hình thức mua bán chịu hàng hóa.", "Gắn liền với quá trình mua bán hàng hóa; công cụ là thương phiếu; thường có thời hạn ngắn."],
            ["Tín dụng ngân hàng", "Quan hệ cho vay vốn giữa ngân hàng với các chủ thể trong nền kinh tế.", "Hoạt động truyền thống của ngân hàng; quy mô lớn, kỳ hạn đa dạng (ngắn, trung, dài hạn)."],
            ["Tín dụng Nhà nước", "Quan hệ cho vay vốn giữa Nhà nước với dân cư và các chủ thể khác trong nền kinh tế.", "Nhà nước đi vay để bù đắp thâm hụt ngân sách (phát hành trái phiếu, tín phiếu kho bạc) hoặc cho vay ưu đãi; mang nhiều yếu tố can thiệp của Nhà nước."],
            ["Tín dụng thuê mua", "Quan hệ tín dụng giữa các công ty tài chính với người sản xuất kinh doanh dưới hình thức cho thuê máy móc thiết bị và tài sản khác.", "Gồm 2 loại: (1) Thuê vận hành (ngắn hạn/tạm thời, không chuyển giao phần lớn rủi ro & lợi ích gắn với quyền sở hữu); (2) Thuê tài chính (trung–dài hạn, chuyển giao phần lớn rủi ro & lợi ích, thường có 3 bên: bên cho thuê – bên thuê – nhà cung cấp; trong bán và thuê lại, doanh nghiệp là người bán rồi thuê lại)."]
          ]
        }
      ]
    },
    {
      id: "c5-t02",
      title: "5.2. Khái niệm và Phân loại Lãi suất",
      source: "Slide Ch.5 (Tr. 43–45) · Tóm tắt 2023 (Tr. 8)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Lãi suất",
          content: "Lãi suất là tỷ lệ phần trăm (%) giữa tiền lãi mà người vay phải trả trong một thời kỳ tính trên số tiền gốc. Trên thị trường có nhiều loại lãi suất khác nhau, thường biến động cùng chiều, và lãi suất dài hạn thường cao hơn lãi suất ngắn hạn."
        },
        {
          type: "formula",
          label: "Lãi suất danh nghĩa, Lãi suất thực (Phương trình Fisher) và Lãi đơn – Lãi kép",
          content: "- **Lãi suất danh nghĩa ($i_n$)**: Lãi suất ghi trên các hợp đồng kinh tế, chưa loại trừ lạm phát (biến động lãi suất trái phiếu mặc định hiểu theo lãi suất danh nghĩa).\n- **Lãi suất thực ($i_r$)**: Lãi suất danh nghĩa sau khi đã loại trừ tỷ lệ lạm phát kỳ vọng ($\\pi^e$), áp dụng cho mọi loại lãi suất:\n$$\\text{Khi } \\pi^e < 10\\%: \\quad i_n \\approx i_r + \\pi^e \\iff i_r \\approx i_n - \\pi^e$$\n$$\\text{Công thức chính xác (đặc biệt khi } \\pi^e \\ge 10\\%\\text{):} \\quad i_r = \\frac{i_n - \\pi^e}{1 + \\pi^e}$$\n- **Lãi đơn**: $C_n = C_0 (1 + n \\times i)$\n- **Lãi kép (lãi tích hợp)** (phổ biến hơn nhiều trong tính toán tài chính): $C_n = C_0 (1 + i)^n$"
        },
        {
          type: "classification",
          label: "Các loại lãi suất phổ biến trong nền kinh tế",
          items: [
            "Lãi suất cơ bản: Do Ngân hàng Nhà nước (NHTW) công bố làm cơ sở cho các TCTD ấn định lãi suất kinh doanh (không phải do các NHTM quy định).",
            "Lãi suất tiền gửi (huy động vốn) của NHTM: Phụ thuộc vào nhu cầu về nguồn vốn của ngân hàng và thời hạn của khoản tiền gửi.",
            "Lãi suất cho vay của NHTM: Phụ thuộc vào mức độ rủi ro của món vay, thời hạn vay (ngắn/dài) và đối tượng khách hàng (ưu tiên hay không).",
            "Lãi suất chiết khấu / Tái chiết khấu / Tái cấp vốn: Lãi suất chiết khấu (tái chiết khấu) là công cụ CSTT của NHTW; các NHTM có thể bán lại (tái chiết khấu) giấy tờ có giá cho NHTW với lãi suất này.",
            "Lãi suất liên ngân hàng: Hình thành trên thị trường liên ngân hàng theo cung cầu vốn giữa các ngân hàng, không do NHTW ấn định hàng tháng."
          ]
        }
      ]
    },
    {
      id: "c5-t03",
      title: "5.3. Giá trị thời gian của tiền, Lãi suất hoàn vốn (YTM) và Định giá trái phiếu",
      source: "Slide Ch.5 (Tr. 45–46) · Tóm tắt 2023 (Tr. 8)",
      blocks: [
        {
          type: "concept",
          label: "Giá trị thời gian của tiền và Lãi suất hoàn vốn (Yield to Maturity – YTM)",
          content: "Do giá trị thời gian của tiền (một đồng hôm nay có giá trị khác một đồng trong tương lai), muốn so sánh các khoản tiền ở những thời điểm khác nhau phải quy về cùng một thời điểm. Lãi suất hoàn vốn (YTM) là lãi suất làm cân bằng giá trị hiện tại của toàn bộ dòng tiền thu được từ công cụ nợ với giá thị trường hiện tại của nó."
        },
        {
          type: "formula",
          label: "Các công thức định giá và tính YTM cơ bản",
          content: "- **Giá trị hiện tại của một khoản tiền đơn:** $PV = \\frac{FV_n}{(1 + i)^n}$\n- **Định giá trái phiếu coupon** (trả lãi định kỳ $C$, mệnh giá $F$, kỳ hạn $n$, lãi suất thị trường $i$):\n$$P = \\sum_{t=1}^{n} \\frac{C}{(1+i)^t} + \\frac{F}{(1+i)^n}$$\n- **Trái phiếu chiết khấu (zero-coupon) kỳ hạn 1 năm** (mệnh giá $F$, giá bán $P$):\n$$i = \\frac{F - P}{P}$$"
        },
        {
          type: "characteristics",
          label: "Mối quan hệ giữa Giá trái phiếu, Mệnh giá, Lãi suất coupon và Lãi suất thị trường",
          items: [
            "Giá trái phiếu tỷ lệ nghịch với lãi suất thị trường: lãi suất thị trường tăng → thị giá trái phiếu giảm; lãi suất thị trường giảm → thị giá trái phiếu tăng.",
            "Lãi suất coupon của trái phiếu thường là cố định trong suốt thời gian tồn tại của trái phiếu (riêng trái phiếu chiết khấu không trả lãi định kỳ).",
            "So sánh giá bán ($P$) và mệnh giá ($F$): (1) $P = F \\iff i_{\\text{coupon}} = i_{\\text{YTM}}$; (2) $P > F \\iff i_{\\text{coupon}} > i_{\\text{YTM}}$ (bán có thặng giá); (3) $P < F \\iff i_{\\text{coupon}} < i_{\\text{YTM}}$ (bán chiết khấu). Lưu ý: Trái phiếu bán cao hơn mệnh giá KHÔNG có nghĩa là chất lượng rất cao, mà chỉ phản ánh lãi suất coupon cao hơn lãi suất thị trường."
          ]
        }
      ]
    },
    {
      id: "c5-t04",
      title: "5.4. Tỷ suất lợi tức và Rủi ro lãi suất",
      source: "Slide Ch.5 (Tr. 46–47) · Tóm tắt 2023 (Tr. 8)",
      blocks: [
        {
          type: "formula",
          label: "Công thức Tỷ suất lợi tức (Rate of Return – R)",
          content: "Tỷ suất lợi tức là tỷ lệ phần trăm của tổng thu nhập (tiền lãi/cổ tức + chênh lệch giá) trên tổng vốn bỏ ra ban đầu:\n$$R = \\frac{P_{t+1} - P_t + C}{P_t} \\times 100\\% = \\underbrace{\\frac{C}{P_t}}_{\\text{Lãi suất hiện hành}} + \\underbrace{\\frac{P_{t+1} - P_t}{P_t}}_{\\text{Tỷ lệ tăng giá}}$$"
        },
        {
          type: "characteristics",
          label: "Phân biệt Lãi suất và Tỷ suất lợi tức & Rủi ro lãi suất",
          items: [
            "Tỷ suất lợi tức không nhất thiết bằng lãi suất hoàn vốn (YTM) của trái phiếu: nếu giá trái phiếu giảm giữa $t$ và $t+1$ thì tỷ suất lợi tức sẽ nhỏ hơn lãi suất hoàn vốn (thậm chí âm).",
            "Rủi ro lãi suất: Là rủi ro biến động tỷ suất lợi tức do sự thay đổi của lãi suất thị trường. Trái phiếu có kỳ hạn càng dài thì độ nhạy cảm về giá (rủi ro về giá / rủi ro lãi suất) càng cao.",
            "Không có rủi ro lãi suất khi thời gian nắm giữ trái phiếu trùng với thời hạn đến lúc đáo hạn (vì nhà đầu tư chắc chắn nhận mệnh giá khi đáo hạn, lợi tức thực nhận bằng đúng YTM ban đầu)."
          ]
        }
      ]
    },
    {
      id: "c5-t05",
      title: "5.5. Các yếu tố quyết định Lãi suất thị trường",
      source: "Slide Ch.5 (Tr. 47–48) · Câu hỏi Ch.5 (C27, C38–C41, C48–C52, C55, C59–C62)",
      blocks: [
        {
          type: "characteristics",
          label: "1) Khung Cung – Cầu vốn vay (Thị trường trái phiếu)",
          items: [
            "Nguồn cung vốn cho vay gồm: tiết kiệm của hộ gia đình, quỹ khấu hao TSCĐ của doanh nghiệp, thặng dư ngân sách của Chính phủ và địa phương. (Các khoản đầu tư của doanh nghiệp tạo ra CẦU vốn vay, không phải nguồn cung).",
            "Các yếu tố làm dịch chuyển đường CUNG vốn vay (cầu trái phiếu): thu nhập/của cải, lợi tức kỳ vọng của trái phiếu so với tài sản khác (vd: lãi suất dự kiến giảm trong tương lai → giá trái phiếu dài hạn dự kiến tăng → cầu trái phiếu hôm nay tăng, dịch phải), rủi ro, tính thanh khoản của trái phiếu (thanh khoản tăng → cầu trái phiếu tăng → giá tăng, lãi suất giảm).",
            "Các yếu tố làm dịch chuyển đường CẦU vốn vay (cung trái phiếu): khả năng sinh lời dự kiến của các dự án đầu tư, lạm phát kỳ vọng, hoạt động vay bù đắp thâm hụt NSNN của Chính phủ (thâm hụt NSNN tăng → cầu vốn vay tăng → lãi suất tăng).",
            "Tác động của biến động lãi suất: Lãi suất tăng có lợi cho người gửi tiền/cho vay nhưng bất lợi cho người đi vay (NHTM không phải lúc nào cũng có lợi vì chi phí huy động và rủi ro tín dụng cùng tăng). Lãi suất giảm giúp DN có nhiều cơ hội đầu tư hơn (chi phí vốn giảm), người dân có xu hướng tăng đầu tư vào đất đai/BĐS, đồng thời giảm sức hấp dẫn của nội tệ gây áp lực mất giá."
          ]
        },
        {
          type: "characteristics",
          label: "2) Khung Ưa thích thanh khoản của Keynes và 4 hiệu ứng của tăng Cung tiền",
          items: [
            "Giả định của Keynes: Dân chúng nắm giữ của cải dưới 2 dạng là Tiền và Trái phiếu; tỷ suất lợi nhuận của việc nắm giữ tiền bằng 0. Do đó khi lãi suất tăng, chi phí cơ hội giữ tiền tăng (thu nhập kỳ vọng giữ tiền giảm tương đối so với trái phiếu) → cầu tiền giảm.",
            "4 hiệu ứng lên lãi suất khi cung tiền (MS) tăng: (1) Hiệu ứng thanh khoản (xảy ra ĐẦU TIÊN và NGƯỢC CHIỀU với 3 hiệu ứng còn lại: làm lãi suất GIẢM ngay lập tức); (2) Hiệu ứng thu nhập (làm lãi suất tăng); (3) Hiệu ứng mức giá cả (làm lãi suất tăng); (4) Hiệu ứng lạm phát kỳ vọng (làm lãi suất tăng)."
          ]
        }
      ]
    },
    {
      id: "c5-t06",
      title: "5.6. Cấu trúc rủi ro và Cấu trúc kỳ hạn của Lãi suất",
      source: "Slide Ch.5 (Tr. 48–49) · Câu hỏi Ch.5 (C1, C9–C12, C26, C28–C29, C58, C63–C65)",
      blocks: [
        {
          type: "classification",
          label: "Cấu trúc rủi ro của lãi suất (3 yếu tố làm chênh lệch lãi suất các trái phiếu cùng kỳ hạn)",
          items: [
            "Rủi ro vỡ nợ: Rủi ro vỡ nợ càng cao thì người cho vay đòi phần bù rủi ro càng lớn → lãi suất/lợi tức càng cao. Trái phiếu công ty (kể cả công ty lớn) luôn có rủi ro vỡ nợ và có lợi tức cao hơn trái phiếu Chính phủ.",
            "Tính thanh khoản: Trái phiếu có tính thanh khoản càng cao thì lợi tức càng thấp (và ngược lại, thanh khoản càng kém thì lợi tức càng cao).",
            "Chính sách thuế thu nhập: Chính phủ giảm/miễn thuế thu nhập từ đầu tư trái phiếu → lợi tức sau thuế tăng → cầu trái phiếu tăng → giá tăng → lãi suất trái phiếu giảm."
          ]
        },
        {
          type: "table",
          label: "3 Lý thuyết về Cấu trúc kỳ hạn của lãi suất (Đường cong lãi suất)",
          headers: ["Lý thuyết", "Giả định thay thế giữa các kỳ hạn", "Công thức & Ý nghĩa"],
          rows: [
            ["Lý thuyết Dự tính (Kỳ vọng thuần túy)", "Trái phiếu các kỳ hạn khác nhau là thay thế HOÀN HẢO → KHÔNG có phần bù kỳ hạn.", "$i_{nt} = \\frac{i_t + i^e_{t+1} + \\dots + i^e_{t+n-1}}{n}$. Lãi suất dài hạn bằng trung bình các lãi suất ngắn hạn dự kiến trong tương lai."],
            ["Lý thuyết Thị trường phân cách", "Trái phiếu các kỳ hạn khác nhau KHÔNG THỂ THAY THẾ cho nhau.", "Lãi suất mỗi kỳ hạn được quyết định độc lập bởi cung – cầu riêng của thị trường kỳ hạn đó."],
            ["Lý thuyết Phần bù thanh khoản (Môi trường ưu tiên)", "Trái phiếu các kỳ hạn khác nhau có thể thay thế nhưng KHÔNG HOÀN HẢO.", "$i_{nt} = \\frac{i_t + i^e_{t+1} + \\dots + i^e_{t+n-1}}{n} + l_{nt}$ (với phần bù kỳ hạn $l_{nt} > 0$). Nếu lãi suất ngắn hạn dự kiến không đổi, lãi suất dài hạn > lãi suất ngắn hạn; đường cong lãi suất dốc xuống báo hiệu lãi suất ngắn hạn dự kiến giảm mạnh trong tương lai."]
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c5-fc001",
      chapter: 5,
      front: "Khái niệm Tín dụng và 3 nguyên tắc cơ bản của Tín dụng?",
      back: "Tín dụng là quan hệ vay mượn sử dụng vốn lẫn nhau giữa các chủ thể dựa trên 3 nguyên tắc: (1) Có hoàn trả, (2) Có lãi suất, (3) Có thời hạn.",
      source: "Tóm tắt 2023 (Tr. 8)"
    },
    {
      id: "c5-fc002",
      chapter: 5,
      front: "Phân biệt Thuê vận hành và Thuê tài chính trong Tín dụng thuê mua?",
      back: "- Thuê vận hành: Thời hạn ngắn/tạm thời, KHÔNG chuyển giao phần lớn rủi ro và lợi ích gắn với quyền sở hữu tài sản.\n- Thuê tài chính: Trung và dài hạn, CÓ chuyển giao phần lớn rủi ro và lợi ích cho bên thuê (thường có 3 bên: bên cho thuê, bên thuê, nhà cung cấp).",
      source: "Tóm tắt 2023 (Tr. 8) · Câu 15, 67"
    },
    {
      id: "c5-fc003",
      chapter: 5,
      front: "Phân biệt Lãi suất danh nghĩa và Lãi suất thực (Phương trình Fisher)?",
      back: "- Lãi suất danh nghĩa: Lãi suất ghi trên hợp đồng kinh tế, chưa loại trừ lạm phát.\n- Lãi suất thực: Lãi suất danh nghĩa sau khi đã loại bỏ tỷ lệ lạm phát kỳ vọng:\n  + Khi lạm phát < 10%: i_r ≈ i_n - π^e\n  + Chính xác (≥ 10%): i_r = (i_n - π^e) / (1 + π^e)",
      source: "Tóm tắt 2023 (Tr. 8) · Câu 2, 6, 7, 37"
    },
    {
      id: "c5-fc004",
      chapter: 5,
      front: "Công thức Lãi đơn và Lãi kép (lãi tích hợp)? Loại nào phổ biến hơn trong tính toán tài chính?",
      back: "- Lãi đơn: C_n = C_0 (1 + n × i)\n- Lãi kép: C_n = C_0 (1 + i)^n\nTrong tính toán tài chính (PV, định giá trái phiếu, YTM...), LÃI KÉP phổ biến hơn nhiều so với lãi đơn.",
      source: "Tóm tắt 2023 (Tr. 8) · Câu 17"
    },
    {
      id: "c5-fc005",
      chapter: 5,
      front: "Ai quy định Lãi suất cơ bản tại Việt Nam? Lãi suất liên ngân hàng hình thành như thế nào?",
      back: "- Lãi suất cơ bản: Do Ngân hàng Nhà nước (NHTW) công bố, không phải NHTM quy định.\n- Lãi suất liên ngân hàng: Hình thành theo cung – cầu vốn giữa các ngân hàng trên thị trường liên ngân hàng, không do NHTW ấn định hàng tháng.",
      source: "Câu 8, 20"
    },
    {
      id: "c5-fc006",
      chapter: 5,
      front: "Công thức định giá trái phiếu coupon và công thức YTM trái phiếu chiết khấu (zero-coupon) 1 năm?",
      back: "- Trái phiếu coupon: P = Σ [C / (1+i)^t] + F / (1+i)^n\n- Trái phiếu chiết khấu 1 năm: i = (F - P) / P",
      source: "Slide Ch.5 (Tr. 45–46) · Câu 24, 43, 44"
    },
    {
      id: "c5-fc007",
      chapter: 5,
      front: "Mối quan hệ giữa Giá bán trái phiếu (P), Mệnh giá (F), Lãi suất coupon và Lãi suất thị trường (YTM)?",
      back: "Giá trái phiếu tỷ lệ nghịch với lãi suất thị trường.\n- P = F ⇔ Lãi suất coupon = YTM\n- P > F ⇔ Lãi suất coupon > YTM (YTM thấp hơn coupon)\n- P < F ⇔ Lãi suất coupon < YTM (YTM cao hơn coupon)",
      source: "Câu 22, 30–34, 56, 57"
    },
    {
      id: "c5-fc008",
      chapter: 5,
      front: "Công thức Tỷ suất lợi tức (R) và sự khác biệt giữa Lãi suất hoàn vốn với Tỷ suất lợi tức?",
      back: "R = (P_{t+1} - P_t + C) / P_t × 100% = Lãi suất hiện hành + Tỷ lệ tăng giá.\nTỷ suất lợi tức KHÔNG nhất thiết bằng lãi suất hoàn vốn (nếu giá giảm giữa t và t+1 thì R < YTM).",
      source: "Tóm tắt 2023 (Tr. 8) · Câu 25, 49, 69"
    },
    {
      id: "c5-fc009",
      chapter: 5,
      front: "Khi nào người nắm giữ trái phiếu KHÔNG gặp rủi ro lãi suất?",
      back: "Khi thời gian đến lúc đáo hạn trùng với thời gian nắm giữ trái phiếu (nhà đầu tư chắc chắn nhận mệnh giá khi đáo hạn, lợi tức đúng bằng YTM ban đầu).",
      source: "Câu 54"
    },
    {
      id: "c5-fc010",
      chapter: 5,
      front: "Kể tên các nguồn cung vốn cho vay và phân biệt với cầu vốn vay?",
      back: "- Nguồn cung vốn cho vay: Tiết kiệm hộ gia đình, quỹ khấu hao TSCĐ của DN, thặng dư ngân sách của Chính phủ/địa phương.\n- Các khoản đầu tư của doanh nghiệp và vay bù đắp thâm hụt NSNN là CẦU vốn vay.",
      source: "Câu 27, 50, 51"
    },
    {
      id: "c5-fc011",
      chapter: 5,
      front: "Khi thâm hụt NSNN tăng lên, lãi suất thị trường biến động thế nào và vì sao?",
      back: "Lãi suất thị trường TĂNG lên do Chính phủ phải vay nhiều hơn (phát hành thêm trái phiếu), làm CẦU vốn vay tăng.",
      source: "Câu 50"
    },
    {
      id: "c5-fc012",
      chapter: 5,
      front: "Giả định cơ bản của Lý thuyết Ưa thích thanh khoản (Keynes)?",
      back: "Dân chúng nắm giữ của cải dưới 2 dạng là Tiền và Trái phiếu; tỷ suất lợi nhuận của việc nắm giữ tiền bằng 0 → Khi lãi suất tăng, chi phí cơ hội giữ tiền tăng nên cầu tiền giảm.",
      source: "Câu 59, 60"
    },
    {
      id: "c5-fc013",
      chapter: 5,
      front: "4 hiệu ứng tác động lên lãi suất khi cung tiền tăng? Hiệu ứng nào xảy ra đầu tiên và ngược chiều với 3 hiệu ứng còn lại?",
      back: "4 hiệu ứng: (1) Hiệu ứng thanh khoản (giảm lãi suất), (2) Hiệu ứng thu nhập (tăng lãi suất), (3) Hiệu ứng mức giá cả (tăng lãi suất), (4) Hiệu ứng lạm phát kỳ vọng (tăng lãi suất).\n→ Hiệu ứng THANH KHOẢN xảy ra ĐẦU TIÊN và là hiệu ứng duy nhất làm GIẢM lãi suất.",
      source: "Câu 61, 62"
    },
    {
      id: "c5-fc014",
      chapter: 5,
      front: "3 yếu tố quyết định Cấu trúc rủi ro của lãi suất?",
      back: "1) Rủi ro vỡ nợ (rủi ro cao → lợi tức cao);\n2) Tính thanh khoản (thanh khoản cao → lợi tức thấp);\n3) Chính sách thuế thu nhập (giảm/miễn thuế → cầu trái phiếu tăng → lãi suất giảm).",
      source: "Câu 1, 10, 26, 29, 52, 73"
    },
    {
      id: "c5-fc015",
      chapter: 5,
      front: "So sánh giả định thay thế giữa các kỳ hạn trong 3 lý thuyết Cấu trúc kỳ hạn lãi suất?",
      back: "- Lý thuyết dự tính (kỳ vọng thuần túy): Thay thế HOÀN HẢO (không có phần bù kỳ hạn).\n- Lý thuyết thị trường phân cách: KHÔNG THỂ thay thế.\n- Lý thuyết phần bù thanh khoản / môi trường ưu tiên: Thay thế KHÔNG HOÀN HẢO (có phần bù kỳ hạn dương).",
      source: "Câu 9, 11, 12, 28"
    },
    {
      id: "c5-fc016",
      chapter: 5,
      front: "Theo Lý thuyết phần bù thanh khoản, đường cong lãi suất dốc xuống hàm ý điều gì?",
      back: "Hàm ý lãi suất ngắn hạn dự kiến sẽ GIẢM MẠNH trong tương lai (vì bình thường có phần bù kỳ hạn dương nên đường cong lãi suất có xu hướng dốc lên).",
      source: "Câu 64"
    }
  ],
  questions: [
    {
      id: "c5-q001",
      chapter: 5,
      type: "tf",
      question: "Sự thay đổi về các chính sách thuế của Chính phủ có thể ảnh hưởng tới mức lãi suất trên thị trường",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 1",
      explanation: {
        correctReason: "Đúng. Chính sách thuế ảnh hưởng trực tiếp đến lợi tức sau thuế của các công cụ nợ (ví dụ trái phiếu được miễn thuế thì có lãi suất thấp hơn), đồng thời tác động tới cung, cầu vốn vay nên ảnh hưởng tới lãi suất thị trường.",
        wrongReasons: {
          "B": "Thuế là một trong 3 yếu tố cấu thành cấu trúc rủi ro của lãi suất (cùng rủi ro vỡ nợ và thanh khoản)."
        },
        tip: "Cấu trúc rủi ro lãi suất gồm 3 yếu tố: Vỡ nợ – Thanh khoản – Thuế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q002",
      chapter: 5,
      type: "tf",
      question: "Lãi suất thực là lãi suất tiền gửi của NHTM sau khi đã tính đến yếu tố lạm phát",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 2",
      explanation: {
        correctReason: "Sai. Lãi suất thực là lãi suất danh nghĩa sau khi đã loại trừ tỷ lệ lạm phát ($i_r \\approx i_n - \\pi^e$), áp dụng cho MỌI loại lãi suất (tiền gửi, cho vay, trái phiếu...) chứ không riêng lãi suất tiền gửi của NHTM.",
        wrongReasons: {
          "A": "Thu hẹp phạm vi định nghĩa lãi suất thực chỉ còn lãi suất tiền gửi NHTM là sai."
        },
        tip: "Lãi suất thực áp dụng chung cho mọi lãi suất danh nghĩa, không chỉ tiền gửi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q003",
      chapter: 5,
      type: "tf",
      question: "Mức độ rủi ro của món vay càng lớn thì lãi suất của món vay càng thấp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 3",
      explanation: {
        correctReason: "Sai. Mức độ rủi ro của món vay càng lớn thì người cho vay đòi hỏi phần bù rủi ro càng cao, nên lãi suất càng CAO.",
        wrongReasons: {
          "A": "Ngược hoàn toàn với nguyên lý đánh đổi rủi ro – lợi tức trong tài chính."
        },
        tip: "Rủi ro cao ↔ Lãi suất cao."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q004",
      chapter: 5,
      type: "tf",
      question: "Thời hạn của món vay không tác động gì đến lãi suất của món vay",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 4",
      explanation: {
        correctReason: "Sai. Thời hạn món vay tác động rõ rệt đến lãi suất: thông thường thời hạn càng dài thì rủi ro (lãi suất, lạm phát, vỡ nợ) càng lớn nên lãi suất càng cao.",
        wrongReasons: {
          "A": "Thời hạn là một trong các nhân tố cơ bản quyết định lãi suất (cấu trúc kỳ hạn)."
        },
        tip: "Kỳ hạn dài → rủi ro nhiều → lãi suất thường cao hơn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q005",
      chapter: 5,
      type: "tf",
      question: "Cơ sở cho việc quyết định lãi suất của món vay chỉ là thời hạn của món vay",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 5",
      explanation: {
        correctReason: "Sai. Lãi suất món vay được quyết định bởi nhiều yếu tố: mức độ rủi ro, thời hạn, quy mô món vay, tài sản bảo đảm, tính thanh khoản, lạm phát kỳ vọng, cung cầu vốn... chứ không chỉ thời hạn.",
        wrongReasons: {
          "A": "Từ 'chỉ là' loại trừ sai tất cả các yếu tố quan trọng khác như rủi ro và lạm phát."
        },
        tip: "Gặp từ 'chỉ là' khi nói về yếu tố quyết định lãi suất → Sai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q006",
      chapter: 5,
      type: "tf",
      question: "Lãi suất danh nghĩa là lãi suất thực sau khi đã loại bỏ đi yếu tố lạm phát",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 6",
      explanation: {
        correctReason: "Sai. Mệnh đề bị đảo ngược: Lãi suất THỰC mới là lãi suất danh nghĩa sau khi đã loại bỏ yếu tố lạm phát ($i_r \\approx i_n - \\pi^e$).",
        wrongReasons: {
          "A": "Đảo ngược vai trò giữa lãi suất danh nghĩa và lãi suất thực."
        },
        tip: "Danh nghĩa = Thực + Lạm phát; Thực = Danh nghĩa − Lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q007",
      chapter: 5,
      type: "tf",
      question: "Lãi suất thực là lãi suất ghi trên các hợp đồng kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 7",
      explanation: {
        correctReason: "Sai. Lãi suất ghi trên các hợp đồng kinh tế là lãi suất DANH NGHĨA (chưa loại trừ lạm phát).",
        wrongReasons: {
          "A": "Nhầm lẫn định nghĩa giữa lãi suất thực và lãi suất danh nghĩa."
        },
        tip: "Ghi trên hợp đồng = Lãi suất danh nghĩa."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q008",
      chapter: 5,
      type: "tf",
      question: "Lãi suất liên ngân hàng là lãi suất do ngân hàng trung ương ấn định hàng tháng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 8",
      explanation: {
        correctReason: "Sai. Lãi suất liên ngân hàng được hình thành trên thị trường liên ngân hàng theo quan hệ cung – cầu vốn giữa các ngân hàng, không do NHTW ấn định hàng tháng (NHTW chỉ tác động gián tiếp).",
        wrongReasons: {
          "A": "NHTW ấn định lãi suất điều hành (tái chiết khấu, tái cấp vốn), không ấn định lãi suất liên ngân hàng."
        },
        tip: "Liên ngân hàng = các ngân hàng tự vay nhau theo cung – cầu thị trường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q009",
      chapter: 5,
      type: "tf",
      question: "Theo lý thuyết dự tính, người mua trái phiếu yêu cầu một phần bù đắp để nắm giữ trái phiếu dài hạn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 9",
      explanation: {
        correctReason: "Sai. Lý thuyết dự tính (kỳ vọng thuần túy) giả định trái phiếu các kỳ hạn khác nhau là thay thế hoàn hảo nên KHÔNG có phần bù kỳ hạn. Yêu cầu phần bù để nắm giữ trái phiếu dài hạn là nội dung của Lý thuyết phần bù thanh khoản (môi trường ưu tiên).",
        wrongReasons: {
          "A": "Nhầm nội dung của Lý thuyết phần bù thanh khoản sang Lý thuyết dự tính."
        },
        tip: "Dự tính thuần túy = không phần bù; Phần bù thanh khoản = có phần bù dương."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q010",
      chapter: 5,
      type: "tf",
      question: "Chính phủ giảm thuế thu nhập từ các khoản đầu tư vào trái phiếu sẽ làm lãi suất của trái phiếu giảm xuống",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 10",
      explanation: {
        correctReason: "Đúng. Giảm thuế thu nhập từ trái phiếu làm lợi tức sau thuế của trái phiếu tăng lên → cầu trái phiếu tăng → giá trái phiếu tăng → lãi suất trái phiếu giảm xuống.",
        wrongReasons: {
          "B": "Quên rằng giá trái phiếu tăng sẽ kéo lãi suất (lợi tức) của trái phiếu giảm xuống."
        },
        tip: "Giảm thuế → Cầu TP ↑ → Giá TP ↑ → Lãi suất TP ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q011",
      chapter: 5,
      type: "tf",
      question: "Theo lý thuyết môi trường ưu tiên, nếu trung bình lãi suất ngắn hạn được dự đoán là không đổi trong tương lai, lãi suất dài hạn sẽ cao hơn lãi suất ngắn hạn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 11",
      explanation: {
        correctReason: "Đúng. Theo lý thuyết môi trường ưu tiên (phần bù kỳ hạn), $i_{nt} = \\text{TB lãi suất ngắn hạn dự kiến} + l_{nt}$ với phần bù kỳ hạn $l_{nt} > 0$. Do đó khi lãi suất ngắn hạn dự kiến không đổi, lãi suất dài hạn vẫn cao hơn lãi suất ngắn hạn.",
        wrongReasons: {
          "B": "Chỉ trong lý thuyết dự tính thuần túy (không có phần bù) thì hai lãi suất mới bằng nhau khi lãi suất ngắn hạn dự kiến không đổi."
        },
        tip: "Môi trường ưu tiên có phần bù dương → lãi suất dài hạn > TB ngắn hạn dự kiến."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q012",
      chapter: 5,
      type: "tf",
      question: "Theo lý thuyết phần bù thanh khoản, trái phiếu với các kỳ hạn khác nhau là không thay thế được cho nhau",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 12",
      explanation: {
        correctReason: "Sai. Theo lý thuyết phần bù thanh khoản, trái phiếu các kỳ hạn khác nhau CÓ THỂ thay thế cho nhau nhưng không hoàn hảo. Quan điểm 'không thay thế được cho nhau' thuộc về Lý thuyết thị trường phân cách.",
        wrongReasons: {
          "A": "Nhầm giả định của Lý thuyết thị trường phân cách sang Lý thuyết phần bù thanh khoản."
        },
        tip: "Hoàn hảo = Dự tính; Không thay thế = Phân cách; Thay thế không hoàn hảo = Phần bù thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q013",
      chapter: 5,
      type: "tf",
      question: "Hoạt động tín dụng không liên quan tới hệ thống tài chính",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 13",
      explanation: {
        correctReason: "Sai. Tín dụng là bộ phận cấu thành quan trọng của hệ thống tài chính: tín dụng ngân hàng, tín dụng thương mại, tín dụng nhà nước... là các kênh dẫn vốn chủ yếu trong nền kinh tế.",
        wrongReasons: {
          "A": "Phủ nhận vai trò cốt lõi của tín dụng trong hệ thống tài chính là sai."
        },
        tip: "Tín dụng là kênh dẫn vốn trọng yếu của hệ thống tài chính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q014",
      chapter: 5,
      type: "tf",
      question: "Tín dụng là hoạt động truyền thống của các ngân hàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 14",
      explanation: {
        correctReason: "Đúng. Tín dụng (huy động vốn và cho vay) là hoạt động truyền thống, cơ bản và mang lại nguồn thu nhập chủ yếu của các ngân hàng.",
        wrongReasons: {
          "B": "Ngân hàng ra đời và phát triển gắn liền với hoạt động trung gian tín dụng."
        },
        tip: "Hoạt động truyền thống nhất của ngân hàng = Tín dụng (huy động & cho vay)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q015",
      chapter: 5,
      type: "tf",
      question: "Cho thuê tài chính có thể dùng hỗ trợ việc thuê máy móc, thiết bị tạm thời",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 15",
      explanation: {
        correctReason: "Sai. Cho thuê tài chính là hình thức tín dụng trung và dài hạn, thời hạn thuê thường chiếm phần lớn thời gian sử dụng hữu ích của tài sản. Thuê máy móc, thiết bị tạm thời/ngắn hạn là thuê vận hành (thuê hoạt động).",
        wrongReasons: {
          "A": "Nhầm lẫn giữa thuê vận hành (tạm thời) và thuê tài chính (trung – dài hạn)."
        },
        tip: "Thuê tạm thời = Thuê vận hành; Thuê trung–dài hạn = Thuê tài chính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q016",
      chapter: 5,
      type: "tf",
      question: "Mối quan hệ mua bán chịu giữa các doanh nghiệp với nhau cũng là một hình thức tín dụng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 16",
      explanation: {
        correctReason: "Đúng. Mua bán chịu hàng hóa giữa các doanh nghiệp chính là tín dụng thương mại — một hình thức tín dụng bằng hàng hóa.",
        wrongReasons: {
          "B": "Tín dụng không chỉ bằng tiền mà còn có thể dưới hình thức hàng hóa (tín dụng thương mại)."
        },
        tip: "Mua bán chịu giữa các DN = Tín dụng thương mại."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q017",
      chapter: 5,
      type: "tf",
      question: "Lãi đơn và lãi kép đều phổ biến tương đương trong tính toán tài chính",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 17",
      explanation: {
        correctReason: "Sai. Trong tính toán tài chính (giá trị hiện tại, định giá trái phiếu, lãi suất hoàn vốn...), lãi kép (lãi nhập gốc) được sử dụng phổ biến hơn nhiều so với lãi đơn.",
        wrongReasons: {
          "A": "Lãi đơn chỉ dùng trong một số giao dịch rất ngắn hạn, không phổ biến tương đương lãi kép."
        },
        tip: "Tài chính hiện đại dùng Lãi kép là chủ yếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q018",
      chapter: 5,
      type: "tf",
      question: "Giá trị thời gian của tiền khiến việc so sánh các khoản tiền ở thời điểm khác nhau phải quy về chung 1 thời điểm",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 18",
      explanation: {
        correctReason: "Đúng. Do giá trị thời gian của tiền, một đồng hôm nay có giá trị khác một đồng trong tương lai, nên muốn so sánh hay cộng trừ các khoản tiền ở các thời điểm khác nhau bắt buộc phải quy về cùng một thời điểm (hiện tại hóa hoặc tương lai hóa).",
        wrongReasons: {
          "B": "Không thể so sánh trực tiếp các khoản tiền ở các mốc thời gian khác nhau nếu không chiết khấu/ghép lãi."
        },
        tip: "Nguyên tắc vàng TVM: Khác thời điểm → phải quy về chung 1 thời điểm mới so sánh được."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q019",
      chapter: 5,
      type: "tf",
      question: "Biến động lãi suất trái phiếu được mặc định hiểu liên quan tới lãi suất danh nghĩa",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 19",
      explanation: {
        correctReason: "Đúng. Khi nói về biến động lãi suất trái phiếu trên thị trường, nếu không nêu rõ là lãi suất thực thì mặc định hiểu là lãi suất danh nghĩa (lãi suất hoàn vốn danh nghĩa niêm yết trên thị trường).",
        wrongReasons: {
          "B": "Lãi suất thực chỉ được dùng khi đề cập rõ việc đã loại trừ lạm phát."
        },
        tip: "Mặc định thị trường nói tới lãi suất = Lãi suất danh nghĩa."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q020",
      chapter: 5,
      type: "tf",
      question: "Lãi suất cơ bản được quy định bởi các NHTM Việt Nam",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 20",
      explanation: {
        correctReason: "Sai. Ở Việt Nam, lãi suất cơ bản do Ngân hàng Nhà nước (NHTW) công bố làm cơ sở cho các TCTD ấn định lãi suất kinh doanh, không phải do các NHTM quy định.",
        wrongReasons: {
          "A": "NHTM chỉ ấn định lãi suất huy động và cho vay kinh doanh của riêng mình."
        },
        tip: "Lãi suất cơ bản = Ngân hàng Nhà nước (NHTW) công bố."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q021",
      chapter: 5,
      type: "mcq",
      question: "Những mệnh đề nào dưới đây được coi là đúng:",
      options: [
        { key: "A", text: "Các loại lãi suất thường thay đổi cùng chiều" },
        { key: "B", text: "Trên thị trường có nhiều loại lãi suất khác nhau" },
        { key: "C", text: "Lãi suất dài hạn thường cao hơn lãi suất ngắn hạn" },
        { key: "D", text: "Tất cả các câu trên đều đúng" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 21",
      explanation: {
        correctReason: "Cả ba đặc điểm thực nghiệm của lãi suất đều đúng: các loại lãi suất thường biến động cùng chiều; trên thị trường tồn tại nhiều loại lãi suất khác nhau; và lãi suất dài hạn thường cao hơn lãi suất ngắn hạn.",
        wrongReasons: {
          "A": "Đúng nhưng chưa đủ.",
          "B": "Đúng nhưng chưa đủ.",
          "C": "Đúng nhưng chưa đủ."
        },
        tip: "3 quy luật lãi suất: Nhiều loại – Biến động cùng chiều – Dài hạn thường > Ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q022",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu hiện tại đang được bán với giá cao hơn mệnh giá thì:",
      options: [
        { key: "A", text: "Lợi tức của trái phiếu cao hơn lãi suất coupon" },
        { key: "B", text: "Lợi tức của trái phiếu bằng lãi suất coupon" },
        { key: "C", text: "Lợi tức của trái phiếu thấp hơn lãi suất coupon" },
        { key: "D", text: "Không xác định được lợi tức của trái phiếu" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 22",
      explanation: {
        correctReason: "Giá trái phiếu và lãi suất hoàn vốn (lợi tức) có quan hệ ngược chiều: khi trái phiếu bán cao hơn mệnh giá ($P > F$) thì lãi suất hoàn vốn (YTM) thấp hơn lãi suất coupon.",
        wrongReasons: {
          "A": "Xảy ra khi trái phiếu bán THẤP hơn mệnh giá ($P < F$).",
          "B": "Xảy ra khi trái phiếu bán BẰNG mệnh giá ($P = F$).",
          "D": "Hoàn toàn xác định được quan hệ so sánh giữa YTM và lãi suất coupon."
        },
        tip: "P > F → YTM < Coupon (mua đắt hơn gốc nên lợi tức thực hưởng thấp hơn coupon)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q023",
      chapter: 5,
      type: "mcq",
      question: "Chọn mệnh đề đúng trong các mệnh đề sau đây:",
      options: [
        { key: "A", text: "Lãi suất coupon của trái phiếu thường là cố định trong suốt thời gian tồn tại của trái phiếu" },
        { key: "B", text: "Lợi tức do trái phiếu mang lại luôn cố định" },
        { key: "C", text: "Lãi suất coupon của trái phiếu bằng với mệnh giá trái phiếu" },
        { key: "D", text: "Tất cả các loại trái phiếu đều trả lãi" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 23",
      explanation: {
        correctReason: "Lãi suất coupon ghi trên trái phiếu thường là cố định trong suốt thời gian tồn tại của trái phiếu.",
        wrongReasons: {
          "B": "Lợi tức thực tế (tỷ suất lợi tức) thay đổi theo biến động giá thị trường của trái phiếu.",
          "C": "Lãi suất coupon là tỷ lệ % trên mệnh giá, không thể bằng mệnh giá (đơn vị tiền).",
          "D": "Trái phiếu chiết khấu (zero-coupon) không trả lãi định kỳ."
        },
        tip: "Coupon thường cố định; lợi tức thị trường biến động; zero-coupon không trả lãi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q024",
      chapter: 5,
      type: "mcq",
      question: "Nếu một trái phiếu có lãi suất coupon (trả hàng năm) là 5%, kỳ hạn 4 năm, mệnh giá $1000, các trái phiếu tương tự đang được bán với mức lợi tức 8%, thị giá của trái phiếu này là bao nhiêu?",
      options: [
        { key: "A", text: "$1000" },
        { key: "B", text: "$880,22" },
        { key: "C", text: "$900,64" },
        { key: "D", text: "$910,35" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 24",
      explanation: {
        correctReason: "Tiền lãi coupon mỗi năm $C = 5\\% \\times 1000 = 50$. Chiết khấu ở $i = 8\\%$:\n$$P = \\frac{50}{1{,}08} + \\frac{50}{1{,}08^2} + \\frac{50}{1{,}08^3} + \\frac{1050}{1{,}08^4} \\approx 46{,}30 + 42{,}87 + 39{,}69 + 771{,}78 = \\$900{,}64$$",
        wrongReasons: {
          "A": "1.000 USD chỉ xảy ra khi lãi suất thị trường bằng 5% (bằng lãi suất coupon).",
          "B": "Sai kết quả tính toán chiết khấu.",
          "D": "Sai kết quả tính toán chiết khấu."
        },
        tip: "Vì coupon 5% < lợi tức 8% nên chắc chắn P < 1.000 USD; bấm tổng chiết khấu 4 kỳ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q025",
      chapter: 5,
      type: "mcq",
      question: "Câu nào dưới đây là đúng khi nói về sự khác biệt giữa lãi suất và tỷ suất lợi tức?",
      options: [
        { key: "A", text: "Tỷ suất lợi tức của trái phiếu sẽ không nhất thiết bằng với lãi suất trái phiếu" },
        { key: "B", text: "Tỷ suất lợi tức được tính bằng sự khác biệt giữa lãi hoàn vốn và tỷ lệ tăng giá của trái phiếu" },
        { key: "C", text: "Tỷ suất lợi tức sẽ lớn hơn lãi suất khi giá trái phiếu giảm giữa khoảng thời gian t và t+1" },
        { key: "D", text: "Tỷ suất lợi tức có thể được tính bằng tổng của lãi suất hoàn vốn và tỷ lệ tăng giá trái phiếu" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 25",
      explanation: {
        correctReason: "Tỷ suất lợi tức = Lãi suất hiện hành ($C/P_t$) + Tỷ lệ tăng giá ($(P_{t+1}-P_t)/P_t$), nên không nhất thiết bằng lãi suất hoàn vốn (YTM) của trái phiếu.",
        wrongReasons: {
          "B": "Sai vì dùng lãi suất hoàn vốn và lấy hiệu thay vì tổng với lãi suất hiện hành.",
          "C": "Sai vì khi giá trái phiếu giảm (lỗ vốn), tỷ suất lợi tức sẽ NHỎ hơn lãi suất.",
          "D": "Sai vì công thức dùng LÃI SUẤT HIỆN HÀNH ($C/P_t$), không phải lãi suất hoàn vốn."
        },
        tip: "R = Lãi suất hiện hành + Tỷ lệ tăng giá ≠ YTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q026",
      chapter: 5,
      type: "mcq",
      question: "Chỉ ra mệnh đề không đúng trong các mệnh đề sau:",
      options: [
        { key: "A", text: "Rủi ro vỡ nợ càng cao thì lợi tức của trái phiếu càng cao" },
        { key: "B", text: "Trái phiếu được bán với giá cao hơn mệnh giá có chất lượng rất cao" },
        { key: "C", text: "Trái phiếu có tính thanh khoản càng kém thì lợi tức càng cao" },
        { key: "D", text: "Trái phiếu công ty có lợi tức cao hơn so với trái phiếu Chính phủ" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 26",
      explanation: {
        correctReason: "Mệnh đề B KHÔNG đúng: trái phiếu bán cao hơn mệnh giá chỉ đơn giản phản ánh lãi suất coupon của nó cao hơn lãi suất thị trường hiện tại, hoàn toàn không có nghĩa là chất lượng tín dụng rất cao.",
        wrongReasons: {
          "A": "Đúng theo cấu trúc rủi ro lãi suất (rủi ro vỡ nợ cao → phần bù rủi ro cao).",
          "C": "Đúng vì kém thanh khoản cần phần bù thanh khoản lớn hơn.",
          "D": "Đúng vì trái phiếu công ty có rủi ro vỡ nợ cao hơn và kém thanh khoản hơn trái phiếu Chính phủ."
        },
        tip: "Giá > Mệnh giá chỉ có nghĩa Coupon > Lãi suất thị trường, không đánh giá chất lượng trái phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q027",
      chapter: 5,
      type: "mcq",
      question: "Yếu tố nào không được coi là nguồn cung ứng nguồn vốn cho vay",
      options: [
        { key: "A", text: "Tiết kiệm của hộ gia đình" },
        { key: "B", text: "Quỹ khấu hao tài sản cố định của doanh nghiệp" },
        { key: "C", text: "Thặng dư ngân sách của Chính phủ và địa phương" },
        { key: "D", text: "Các khoản đầu tư của doanh nghiệp" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 27",
      explanation: {
        correctReason: "Các khoản đầu tư của doanh nghiệp là nhu cầu sử dụng vốn (tạo ra CẦU vốn vay), không phải nguồn cung ứng vốn cho vay.",
        wrongReasons: {
          "A": "Tiết kiệm hộ gia đình là nguồn cung vốn cho vay chủ yếu.",
          "B": "Quỹ khấu hao TSCĐ tạm thời nhàn rỗi là nguồn cung vốn cho vay.",
          "C": "Thặng dư ngân sách là nguồn cung vốn cho vay."
        },
        tip: "Tiết kiệm / Khấu hao / Thặng dư NS = CUNG vốn; Đầu tư DN / Thâm hụt NS = CẦU vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q028",
      chapter: 5,
      type: "mcq",
      question: "Theo lý thuyết dự tính về cấu trúc kỳ hạn của lãi suất thì:",
      options: [
        { key: "A", text: "Các nhà đầu tư không có sự khác biệt giữa việc nắm giữ các trái phiếu dài hạn và ngắn hạn" },
        { key: "B", text: "Lãi suất dài hạn phụ thuộc vào dự tính của nhà đầu tư về các lãi suất ngắn hạn trong tương lai" },
        { key: "C", text: "Sự ưa thích của các nhà đầu tư có tổ chức quyết định lãi suất dài hạn" },
        { key: "D", text: "Môi trường ưu tiên và thị trường phân cách làm cho cấu trúc kỳ hạn trở thành không có ý nghĩa" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 28",
      explanation: {
        correctReason: "Theo lý thuyết dự tính (kỳ vọng), lãi suất của trái phiếu dài hạn bằng trung bình các lãi suất ngắn hạn mà nhà đầu tư dự tính sẽ xảy ra trong suốt thời hạn của trái phiếu dài hạn đó.",
        wrongReasons: {
          "A": "Câu này chỉ nêu ý giả định thay thế nhưng đáp án chuẩn nhấn mạnh kết luận cốt lõi của lý thuyết dự tính là phương án B.",
          "C": "Gần với quan điểm thị trường phân cách/môi trường ưu tiên hơn là lý thuyết dự tính.",
          "D": "Sai vì cả 3 lý thuyết đều giải thích cấu trúc kỳ hạn."
        },
        tip: "Lý thuyết dự tính: Lãi suất dài hạn = Trung bình lãi suất ngắn hạn dự tính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q029",
      chapter: 5,
      type: "mcq",
      question: "Chọn các mệnh đề đúng trong các mệnh đề sau:",
      options: [
        { key: "A", text: "Chứng khoán có độ thanh khoản càng cao thì lợi tức càng thấp" },
        { key: "B", text: "Kỳ hạn chứng khoán càng dài thì lợi tức càng cao" },
        { key: "C", text: "Các chứng khoán ngắn hạn có độ rủi ro về giá cao hơn các chứng khoán dài hạn" },
        { key: "D", text: "Các mệnh đề A và B là đúng" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 29",
      explanation: {
        correctReason: "Chứng khoán có độ thanh khoản càng cao (dễ mua bán nhanh với chi phí thấp) thì nhà đầu tư chấp nhận mức lợi tức càng thấp.",
        wrongReasons: {
          "B": "Không phải lúc nào cũng đúng (khi đường cong lãi suất dốc xuống/đảo ngược, kỳ hạn dài lại có lợi tức thấp hơn kỳ hạn ngắn).",
          "C": "Sai vì chứng khoán DÀI HẠN mới có rủi ro biến động giá cao hơn chứng khoán ngắn hạn.",
          "D": "Sai vì B không luôn đúng."
        },
        tip: "Thanh khoản cao → Lợi tức thấp (luôn đúng); Kỳ hạn dài → Lợi tức cao (chỉ 'thường' đúng, không luôn đúng)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q030",
      chapter: 5,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi, khi lãi suất trên thị trường tăng, thị giá của trái phiếu sẽ:",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Không có cơ sở xác định" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 30",
      explanation: {
        correctReason: "Giá trái phiếu tỷ lệ nghịch với lãi suất thị trường (mẫu số $(1+i)^t$ tăng làm $PV$ giảm): khi lãi suất thị trường tăng thì thị giá trái phiếu giảm.",
        wrongReasons: {
          "A": "Ngược chiều với quy luật định giá trái phiếu.",
          "C": "Lãi suất chiết khấu thay đổi chắc chắn làm thay đổi thị giá trái phiếu.",
          "D": "Có đầy đủ cơ sở từ công thức hiện tại hóa dòng tiền."
        },
        tip: "Lãi suất thị trường ↑ → Thị giá trái phiếu ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q031",
      chapter: 5,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi, khi lãi suất trên thị trường giảm, thị giá của trái phiếu sẽ:",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Không có cơ sở xác định" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 31",
      explanation: {
        correctReason: "Giá trái phiếu và lãi suất thị trường biến động ngược chiều: khi lãi suất thị trường giảm, mẫu số $(1+i)^t$ nhỏ đi nên thị giá trái phiếu tăng.",
        wrongReasons: {
          "B": "Ngược chiều với quy luật định giá trái phiếu.",
          "C": "Thị giá thay đổi khi lãi suất chiết khấu giảm.",
          "D": "Xác định được trực tiếp theo công thức định giá."
        },
        tip: "Lãi suất thị trường ↓ → Thị giá trái phiếu ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q032",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có lãi suất coupon bằng với lãi suất trên thị trường sẽ được bán với giá nào?",
      options: [
        { key: "A", text: "Thấp hơn mệnh giá" },
        { key: "B", text: "Cao hơn mệnh giá" },
        { key: "C", text: "Bằng mệnh giá" },
        { key: "D", text: "Không xác định được giá" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 32",
      explanation: {
        correctReason: "Khi lãi suất coupon bằng đúng lãi suất trên thị trường ($i_{\\text{coupon}} = i$), trái phiếu được bán ngang bằng mệnh giá ($P = F$).",
        wrongReasons: {
          "A": "Xảy ra khi lãi suất coupon < lãi suất thị trường.",
          "B": "Xảy ra khi lãi suất coupon > lãi suất thị trường.",
          "D": "Xác định được chính xác là bằng mệnh giá."
        },
        tip: "Coupon = Lãi suất thị trường → Giá = Mệnh giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q033",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có lãi suất coupon cao hơn lãi suất trên thị trường sẽ được bán với giá nào?",
      options: [
        { key: "A", text: "Thấp hơn mệnh giá" },
        { key: "B", text: "Cao hơn mệnh giá" },
        { key: "C", text: "Bằng mệnh giá" },
        { key: "D", text: "Không xác định được giá" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 33",
      explanation: {
        correctReason: "Khi lãi suất coupon cao hơn lãi suất trên thị trường, trái phiếu hấp dẫn hơn mức chung của thị trường nên được bán với giá cao hơn mệnh giá (bán có thặng giá).",
        wrongReasons: {
          "A": "Xảy ra khi coupon < lãi suất thị trường.",
          "C": "Xảy ra khi coupon = lãi suất thị trường.",
          "D": "Hoàn toàn xác định được là cao hơn mệnh giá."
        },
        tip: "Coupon > Lãi suất thị trường → Giá > Mệnh giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q034",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có lãi suất coupon thấp hơn lãi suất trên thị trường sẽ được bán với giá nào?",
      options: [
        { key: "A", text: "Thấp hơn mệnh giá" },
        { key: "B", text: "Cao hơn mệnh giá" },
        { key: "C", text: "Bằng mệnh giá" },
        { key: "D", text: "Không xác định được giá" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 34",
      explanation: {
        correctReason: "Khi lãi suất coupon thấp hơn lãi suất trên thị trường, nhà đầu tư chỉ chấp nhận mua trái phiếu với giá thấp hơn mệnh giá (bán chiết khấu) để đạt lợi tức tương đương thị trường.",
        wrongReasons: {
          "B": "Xảy ra khi coupon > lãi suất thị trường.",
          "C": "Xảy ra khi coupon = lãi suất thị trường.",
          "D": "Xác định được ngay là thấp hơn mệnh giá."
        },
        tip: "Coupon < Lãi suất thị trường → Giá < Mệnh giá."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q035",
      chapter: 5,
      type: "mcq",
      question: "Giả định các yếu tố khác không thay đổi cũng như không kể tới sự ưu tiên và sự phân cách về thị trường, khi mức độ rủi ro của khoản vay càng cao thì lãi suất cho vay sẽ:",
      options: [
        { key: "A", text: "Càng tăng" },
        { key: "B", text: "Càng giảm" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Không có cơ sở xác định" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 35",
      explanation: {
        correctReason: "Rủi ro của khoản vay càng cao thì người cho vay yêu cầu phần bù rủi ro càng lớn để bù đắp nguy cơ mất vốn, do đó lãi suất cho vay càng tăng.",
        wrongReasons: {
          "B": "Trái với nguyên lý rủi ro – lợi tức.",
          "C": "Rủi ro tăng chắc chắn đẩy phần bù rủi ro tăng.",
          "D": "Có cơ sở lý thuyết rõ ràng."
        },
        tip: "Rủi ro khoản vay ↑ → Lãi suất cho vay ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q036",
      chapter: 5,
      type: "mcq",
      question: "Không kể tới các yếu tố khác như: thị trường phân cách hay môi trường ưu tiên, khi thời hạn cho vay càng dài thì lãi suất cho vay sẽ:",
      options: [
        { key: "A", text: "Càng cao" },
        { key: "B", text: "Càng thấp" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Cao gấp đôi" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 36",
      explanation: {
        correctReason: "Thời hạn cho vay càng dài thì rủi ro (rủi ro lãi suất, rủi ro lạm phát, rủi ro vỡ nợ) càng lớn nên lãi suất cho vay càng cao.",
        wrongReasons: {
          "B": "Ngược chiều với quy luật thông thường.",
          "C": "Kỳ hạn dài tạo thêm rủi ro nên lãi suất không thể giữ nguyên.",
          "D": "Không có quy luật cố định nào là 'cao gấp đôi'."
        },
        tip: "Thời hạn cho vay càng dài → Lãi suất càng cao."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q037",
      chapter: 5,
      type: "mcq",
      question: "Lãi suất thực sự có nghĩa là:",
      options: [
        { key: "A", text: "Lãi suất ghi trên các hợp đồng kinh tế" },
        { key: "B", text: "Là lãi suất chiết khấu hay tái chiết khấu" },
        { key: "C", text: "Là lãi suất danh nghĩa sau khi đã loại bỏ tỷ lệ lạm phát" },
        { key: "D", text: "Là lãi suất LIBOR, SIBOR hay PIBOR, v.v..." }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 37",
      explanation: {
        correctReason: "Lãi suất thực (lãi suất thực sự) là lãi suất danh nghĩa sau khi đã loại bỏ tỷ lệ lạm phát ($i_r \\approx i_n - \\pi^e$).",
        wrongReasons: {
          "A": "Đó là định nghĩa lãi suất danh nghĩa.",
          "B": "Đó là lãi suất điều hành / giao dịch chiết khấu, vẫn là lãi suất danh nghĩa.",
          "D": "LIBOR, SIBOR, PIBOR là các lãi suất liên ngân hàng danh nghĩa."
        },
        tip: "Lãi suất thực = Lãi suất danh nghĩa − Lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q038",
      chapter: 5,
      type: "mcq",
      question: "Khi lãi suất giảm, người dân có xu hướng:",
      options: [
        { key: "A", text: "Mua ngoại tệ và vàng để dự trữ" },
        { key: "B", text: "Bán trái phiếu Chính phủ và đầu tư vào các doanh nghiệp" },
        { key: "C", text: "Bán trái phiếu Chính phủ đang nắm giữ và gửi tiền ra nước ngoài với lãi suất cao hơn" },
        { key: "D", text: "Tăng đầu tư vào đất đai hay các bất động sản khác" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 38",
      explanation: {
        correctReason: "Khi lãi suất giảm, gửi tiết kiệm kém hấp dẫn hơn và chi phí vay vốn rẻ hơn, nên người dân có xu hướng chuyển dòng tiền sang tăng đầu tư vào các tài sản thực như đất đai, bất động sản.",
        wrongReasons: {
          "A": "Không phải phản ứng trực tiếp theo đáp án chuẩn giáo trình (vàng/ngoại tệ thường gắn mạnh với kỳ vọng lạm phát/tỷ giá).",
          "B": "Khi lãi suất giảm thì giá trái phiếu tăng lên, không phải xu hướng bán trái phiếu đồng loạt như mô tả.",
          "C": "Cư dân trong nước bị kiểm soát chuyển vốn ra nước ngoài gửi tiết kiệm."
        },
        tip: "Lãi suất giảm → tiền rẻ → đổ vào đất đai, bất động sản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q039",
      chapter: 5,
      type: "mcq",
      question: "Có phải tất cả mọi người đều gặp bất lợi khi lãi suất tăng?",
      options: [
        { key: "A", text: "Đúng, nhất là các tổ chức nhận tiền gửi" },
        { key: "B", text: "Sai, vì các NHTM luôn có lợi do thu nhập từ lãi suất cho vay" },
        { key: "C", text: "Các cá nhân được hưởng lợi còn doanh nghiệp bị bất lợi" },
        { key: "D", text: "Tất cả các nhận định trên đều sai" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 39",
      explanation: {
        correctReason: "Cả A, B, C đều sai: lãi suất tăng có lợi cho người cho vay/người gửi tiết kiệm nhưng bất lợi cho người đi vay; NHTM không phải 'luôn' có lợi vì chi phí huy động tăng và rủi ro nợ xấu tăng; cá nhân đi vay cũng bị bất lợi chứ không phải mọi cá nhân đều hưởng lợi.",
        wrongReasons: {
          "A": "Sai vì người gửi tiền và người cho vay được hưởng lợi.",
          "B": "Sai vì từ 'luôn có lợi' bỏ qua chi phí huy động tăng và rủi ro tín dụng của NHTM.",
          "C": "Sai vì cá nhân đi vay mua nhà/tiêu dùng vẫn bị bất lợi, còn doanh nghiệp có tiền gửi nhàn rỗi lại hưởng lợi."
        },
        tip: "Lãi suất tăng: lợi người cho vay, hại người đi vay — không phân biệt tuyệt đối cá nhân/DN/NHTM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q040",
      chapter: 5,
      type: "mcq",
      question: "Lãi suất trả cho tiền gửi (huy động vốn) của NHTM phụ thuộc vào các yếu tố:",
      options: [
        { key: "A", text: "Nhu cầu về nguồn vốn của ngân hàng và thời hạn của khoản tiền gửi" },
        { key: "B", text: "Nhu cầu và thời hạn vay vốn của khách hàng" },
        { key: "C", text: "Mức độ rủi ro của món vay và thời hạn sử dụng vốn của khách hàng" },
        { key: "D", text: "Quy mô và thời hạn của khoản tiền gửi" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 40",
      explanation: {
        correctReason: "Lãi suất huy động vốn (tiền gửi) của NHTM phụ thuộc trực tiếp vào nhu cầu về nguồn vốn của ngân hàng và thời hạn của khoản tiền gửi (kỳ hạn càng dài, lãi suất thường càng cao).",
        wrongReasons: {
          "B": "Đây là yếu tố thuộc phía cho vay, không phải yếu tố trực tiếp của huy động tiền gửi.",
          "C": "Đây là yếu tố quyết định lãi suất cho vay.",
          "D": "Thiếu yếu tố quyết định hàng đầu là nhu cầu nguồn vốn của ngân hàng."
        },
        tip: "Lãi suất tiền gửi NHTM = Nhu cầu vốn của NH + Thời hạn tiền gửi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q041",
      chapter: 5,
      type: "mcq",
      question: "Trong điều kiện các yếu tố khác không đổi, khi lãi suất thị trường hạ thấp doanh nghiệp sẽ:",
      options: [
        { key: "A", text: "Có nhiều cơ hội đầu tư và chi phí sử dụng vốn tăng lên" },
        { key: "B", text: "Có ít cơ hội đầu tư và chi phí sử dụng vốn giảm xuống" },
        { key: "C", text: "Có nhiều cơ hội đầu tư hơn và chi phí sử dụng vốn giảm xuống" },
        { key: "D", text: "Có ít cơ hội đầu tư hơn và chi phí sử dụng vốn tăng lên" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 41",
      explanation: {
        correctReason: "Khi lãi suất thị trường hạ thấp, chi phí sử dụng vốn (chi phí vay) của doanh nghiệp giảm xuống, nhờ đó nhiều dự án đầu tư trở nên có lãi ($NPV > 0$) nên doanh nghiệp có nhiều cơ hội đầu tư hơn.",
        wrongReasons: {
          "A": "Sai ở 'chi phí sử dụng vốn tăng lên'.",
          "B": "Sai ở 'có ít cơ hội đầu tư'.",
          "D": "Sai hoàn toàn cả hai vế."
        },
        tip: "Lãi suất ↓ → Chi phí vốn ↓ → Cơ hội đầu tư ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q042",
      chapter: 5,
      type: "mcq",
      question: "Lãi suất cho vay của NHTM đối với các món vay khác nhau sẽ khác nhau phụ thuộc vào:",
      options: [
        { key: "A", text: "Mức độ rủi ro của món vay" },
        { key: "B", text: "Thời hạn của món vay dài ngắn khác nhau" },
        { key: "C", text: "Khách hàng vay vốn thuộc đối tượng ưu tiên" },
        { key: "D", text: "Tất cả các trường hợp trên" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 42",
      explanation: {
        correctReason: "Lãi suất cho vay của NHTM phân biệt theo cả 3 yếu tố: mức độ rủi ro của món vay, thời hạn vay (ngắn/trung/dài hạn) và đối tượng khách hàng (có thuộc diện ưu tiên hay không).",
        wrongReasons: {
          "A": "Đúng nhưng chưa đủ.",
          "B": "Đúng nhưng chưa đủ.",
          "C": "Đúng nhưng chưa đủ."
        },
        tip: "Lãi suất cho vay = Rủi ro + Thời hạn + Đối tượng khách hàng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q043",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu Chính phủ có mệnh giá là $3.000. Số tiền coupon được trả cố định hàng năm, lãi suất coupon là 5%. Trái phiếu này đáo hạn sau 3 năm. Với lãi suất hoàn vốn là 10%, thị giá của trái phiếu sẽ là:",
      options: [
        { key: "A", text: "$2.625,79" },
        { key: "B", text: "$2.625,97" },
        { key: "C", text: "$2.662,97" },
        { key: "D", text: "$2.626,97" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 43",
      explanation: {
        correctReason: "Coupon hàng năm $C = 5\\% \\times 3000 = 150$. Chiết khấu với $i = 10\\%$:\n$$P = \\frac{150}{1{,}1} + \\frac{150}{1{,}1^2} + \\frac{3150}{1{,}1^3} = 136{,}36 + 123{,}97 + 2366{,}64 \\approx \\$2.626{,}97$$",
        wrongReasons: {
          "A": "Sai số lẻ tính toán.",
          "B": "Sai hàng đơn vị (2.625 thay vì 2.626).",
          "C": "Sai hàng chục (2.662 thay vì 2.626)."
        },
        tip: "Nhớ năm cuối cộng cả coupon lẫn mệnh giá: $150 + 3000 = 3150$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q044",
      chapter: 5,
      type: "mcq",
      question: "Tính lãi suất hoàn vốn của một tín phiếu kho bạc Mỹ giảm giá (trái phiếu chiết khấu hay trái phiếu zero-coupon), có mệnh giá $1.000, sẽ đáo hạn trong một năm tới và được bán với giá ban đầu là $800",
      options: [
        { key: "A", text: "25%" },
        { key: "B", text: "27%" },
        { key: "C", text: "23%" },
        { key: "D", text: "21%" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 44",
      explanation: {
        correctReason: "Với trái phiếu chiết khấu 1 năm:\n$$i = \\frac{F - P}{P} = \\frac{1000 - 800}{800} = \\frac{200}{800} = 25\\%$$",
        wrongReasons: {
          "B": "Sai phép tính.",
          "C": "Sai phép tính.",
          "D": "Sai phép tính (lưu ý không chia cho mệnh giá $1000$ ra $20\\%$ mà phải chia cho giá mua $800$)."
        },
        tip: "Zero-coupon 1 năm: i = (F − P) / P (chia cho giá mua P, không chia cho F)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q045",
      chapter: 5,
      type: "mcq",
      question: "Tính lãi suất hoàn vốn của trái phiếu coupon B, mệnh giá 100 nghìn, thời hạn 2 năm, lãi suất coupon 10%, đang được bán với giá 95 nghìn",
      options: [
        { key: "A", text: "12,93%" },
        { key: "B", text: "13,00%" },
        { key: "C", text: "12,91%" },
        { key: "D", text: "12,90%" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 45",
      explanation: {
        correctReason: "Coupon mỗi năm $C = 10\\% \\times 100 = 10$ nghìn. Giải phương trình định giá:\n$$95 = \\frac{10}{1+i} + \\frac{110}{(1+i)^2} \\implies i \\approx 12{,}997\\% \\approx 13{,}00\\%$$",
        wrongReasons: {
          "A": "Thay $i=12{,}93\\%$ cho $P \\approx 95{,}11 \\neq 95$.",
          "C": "Thay $i=12{,}91\\%$ cho $P \\approx 95{,}14 \\neq 95$.",
          "D": "Thay $i=12{,}90\\%$ cho $P \\approx 95{,}16 \\neq 95$."
        },
        tip: "Đặt $x = \\frac{1}{1+i}$ giải phương trình bậc hai $110x^2 + 10x - 95 = 0$ sẽ ra ngay kết quả chính xác."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q046",
      chapter: 5,
      type: "mcq",
      question: "Một khoản cho vay có lãi suất hoàn vốn là 10%. Số tiền thu được qua từng năm lần lượt là $1100, $1210 và $1331. Tính giá trị hiện tại của khoản đầu tư",
      options: [
        { key: "A", text: "$3195" },
        { key: "B", text: "$3154" },
        { key: "C", text: "$3000" },
        { key: "D", text: "$3657" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 46",
      explanation: {
        correctReason: "Chiết khấu từng dòng tiền ở $i = 10\\%$:\n$$PV = \\frac{1100}{1{,}1} + \\frac{1210}{1{,}1^2} + \\frac{1331}{1{,}1^3} = 1000 + 1000 + 1000 = \\$3000$$",
        wrongReasons: {
          "A": "Sai kết quả tính chiết khấu.",
          "B": "Sai kết quả tính chiết khấu.",
          "D": "Sai (gần bằng cộng trực tiếp không chiết khấu: $1100+1210+1331=3641$)."
        },
        tip: "Nhận nhanh: $1{,}1^1 = 1{,}1$; $1{,}1^2 = 1{,}21$; $1{,}1^3 = 1{,}331$ → mỗi năm chiết khấu đúng bằng $1000$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q047",
      chapter: 5,
      type: "mcq",
      question: "Tính lãi suất hoàn vốn của một khoản cho vay trị giá 100 triệu, thời gian vay vốn 1 năm, trả lãi trước với lãi suất 15%/năm",
      options: [
        { key: "A", text: "17,65%" },
        { key: "B", text: "16,65%" },
        { key: "C", text: "17,15%" },
        { key: "D", text: "16,65%" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 47",
      explanation: {
        correctReason: "Vì trả lãi trước $15\\%$ nên người vay chỉ thực nhận $100 - 15 = 85$ triệu tại thời điểm ban đầu, nhưng cuối năm phải trả đủ $100$ triệu. Lãi suất hoàn vốn thực tế là:\n$$i = \\frac{15}{85} \\approx 17{,}65\\%$$",
        wrongReasons: {
          "B": "Sai kết quả (lưu ý trong đề gốc phương án B và D đều in 16,65%).",
          "C": "Sai kết quả phép chia $15/85$.",
          "D": "Sai kết quả (trùng với phương án B trong đề gốc)."
        },
        tip: "Trả lãi trước 1 năm: $i_{\\text{YTM}} = \\frac{i}{1 - i} = \\frac{0{,}15}{0{,}85} \\approx 17{,}65\\%$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q048",
      chapter: 5,
      type: "mcq",
      question: "Khi tỷ lệ sinh lời từ việc nắm giữ trái phiếu tăng lên so với các tài sản khác",
      options: [
        { key: "A", text: "Cầu về vốn vay tăng" },
        { key: "B", text: "Cầu về vốn vay giảm" },
        { key: "C", text: "Cung về vốn vay tăng" },
        { key: "D", text: "Cung về vốn vay giảm" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 48",
      explanation: {
        correctReason: "Khi tỷ suất sinh lời của trái phiếu tăng tương đối so với các tài sản khác, người tiết kiệm muốn mua trái phiếu (tức cho vay) nhiều hơn, nên cung về vốn vay tăng (tương đương cầu trái phiếu tăng).",
        wrongReasons: {
          "A": "Cầu vốn vay là hành vi của người đi vay (người phát hành trái phiếu), không phải người mua trái phiếu.",
          "B": "Tương tự, đây là tác động tới cung vốn vay, không phải cầu vốn vay.",
          "D": "Ngược chiều: lợi tức tăng làm người cho vay muốn cung vốn nhiều hơn."
        },
        tip: "Mua trái phiếu = Cho vay = CUNG vốn vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q049",
      chapter: 5,
      type: "mcq",
      question: "Xác định tỷ suất lợi tức của nhà đầu tư đầu năm mua cổ phiếu Vinamilk với giá 110 nghìn, cuối năm dự kiến bán được 150 nghìn và trong năm dự kiến được trả cổ tức là 55%. Biết rằng mệnh giá của cổ phiếu là 10 nghìn đồng",
      options: [
        { key: "A", text: "41,54%" },
        { key: "B", text: "41,36%" },
        { key: "C", text: "41,65%" },
        { key: "D", text: "41,39%" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 49",
      explanation: {
        correctReason: "Cổ tức tính trên MỆNH GIÁ: $C = 55\\% \\times 10 = 5{,}5$ nghìn đồng. Tỷ suất lợi tức:\n$$R = \\frac{P_{t+1} - P_t + C}{P_t} = \\frac{150 - 110 + 5{,}5}{110} = \\frac{45{,}5}{110} \\approx 41{,}36\\%$$",
        wrongReasons: {
          "A": "Sai kết quả tính toán.",
          "C": "Sai kết quả tính toán.",
          "D": "Sai làm tròn."
        },
        tip: "Bẫy kinh điển: Tỷ lệ cổ tức % luôn nhân với MỆNH GIÁ (10 nghìn), KHÔNG nhân với giá mua (110 nghìn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q050",
      chapter: 5,
      type: "mcq",
      question: "Khi có sự tăng lên của thâm hụt NSNN, lãi suất trên thị trường sẽ:",
      options: [
        { key: "A", text: "Giảm do cung vốn vay tăng" },
        { key: "B", text: "Tăng do cung vốn vay tăng" },
        { key: "C", text: "Giảm do cầu vốn vay tăng" },
        { key: "D", text: "Tăng do cầu vốn vay tăng" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 50",
      explanation: {
        correctReason: "Thâm hụt NSNN tăng buộc Chính phủ phải vay mượn nhiều hơn (phát hành thêm trái phiếu Chính phủ), làm CẦU vốn vay tăng (dịch phải) → lãi suất trên thị trường tăng.",
        wrongReasons: {
          "A": "Thâm hụt NSNN tác động vào cầu vốn vay (chính phủ đi vay), không làm cung vốn vay tăng.",
          "B": "Cung vốn vay tăng sẽ làm lãi suất giảm, hơn nữa thâm hụt NSNN làm tăng cầu vốn vay.",
          "C": "Cầu vốn vay tăng sẽ đẩy lãi suất TĂNG, không phải giảm."
        },
        tip: "Thâm hụt NSNN ↑ → Chính phủ vay nhiều → Cầu vốn vay ↑ → Lãi suất ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q051",
      chapter: 5,
      type: "mcq",
      question: "Yếu tố nào không làm dịch chuyển đường cầu của vốn cho vay",
      options: [
        { key: "A", text: "Thu nhập của cải" },
        { key: "B", text: "Hoạt động của Chính phủ nhằm bù đắp thâm hụt NSNN" },
        { key: "C", text: "Khả năng sinh lời của các dự án sử dụng vốn vay" },
        { key: "D", text: "Lạm phát kỳ vọng" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 51",
      explanation: {
        correctReason: "Thu nhập, của cải làm dịch chuyển đường CUNG vốn vay (cầu trái phiếu), không làm dịch chuyển đường cầu vốn vay.",
        wrongReasons: {
          "B": "Bù đắp thâm hụt NSNN làm dịch chuyển đường cầu vốn vay (cung trái phiếu).",
          "C": "Khả năng sinh lời dự án đầu tư làm dịch chuyển đường cầu vốn vay.",
          "D": "Lạm phát kỳ vọng (giảm chi phí vay thực) làm dịch chuyển đường cầu vốn vay."
        },
        tip: "3 yếu tố dịch chuyển Cầu vốn vay (Cung TP): Sinh lời dự án – Lạm phát kỳ vọng – Thâm hụt NSNN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q052",
      chapter: 5,
      type: "mcq",
      question: "Khi tính thanh khoản của trái phiếu tăng lên",
      options: [
        { key: "A", text: "Lãi suất tăng lên do cầu về trái phiếu giảm" },
        { key: "B", text: "Lãi suất giảm xuống do cầu về trái phiếu tăng" },
        { key: "C", text: "Lãi suất tăng lên do cung về trái phiếu giảm" },
        { key: "D", text: "Lãi suất giảm xuống do cung về trái phiếu tặng" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 52",
      explanation: {
        correctReason: "Tính thanh khoản của trái phiếu tăng làm trái phiếu trở nên hấp dẫn hơn → cầu trái phiếu tăng → giá trái phiếu tăng → lãi suất giảm xuống.",
        wrongReasons: {
          "A": "Ngược chiều: thanh khoản tăng làm cầu trái phiếu tăng chứ không giảm.",
          "C": "Thanh khoản tác động trực tiếp vào cầu trái phiếu (người mua), không làm cung giảm.",
          "D": "Cung trái phiếu tăng sẽ làm giá giảm và lãi suất tăng."
        },
        tip: "Thanh khoản TP ↑ → Cầu TP ↑ → Giá TP ↑ → Lãi suất ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q053",
      chapter: 5,
      type: "mcq",
      question: "Xác định giá của một trái phiếu doanh nghiệp có mệnh giá 100,000 đ, lãi suất coupon 12%/năm, kỳ hạn 5 năm, lãi suất trên thị trường là 15%/ năm",
      options: [
        { key: "A", text: "89,542đ" },
        { key: "B", text: "86,265đ" },
        { key: "C", text: "88,325đ" },
        { key: "D", text: "89,944đ" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 53",
      explanation: {
        correctReason: "Tiền lãi coupon mỗi năm $C = 12\\% \\times 100.000 = 12.000$ đ. Chiết khấu 5 năm với $i = 15\\%$:\n$$P = \\sum_{t=1}^{5} \\frac{12.000}{1{,}15^t} + \\frac{100.000}{1{,}15^5} \\approx 40.226 + 49.718 = 89.944\\text{ đ}$$\n(Đề gốc ghi dấu phẩy hàng nghìn theo kiểu tiếng Anh: 89,944đ).",
        wrongReasons: {
          "A": "Sai kết quả chiết khấu.",
          "B": "Sai kết quả chiết khấu.",
          "C": "Sai kết quả chiết khấu."
        },
        tip: "Dùng công thức hiện tại hóa dòng tiền đều: $12.000 \\times \\frac{1 - 1{,}15^{-5}}{0{,}15} + \\frac{100.000}{1{,}15^5} \\approx 89.944$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q054",
      chapter: 5,
      type: "mcq",
      question: "Sẽ......cho trái phiếu nếu như thời gian tới lúc đáo hạn trùng với thời gian nắm giữ trái phiếu",
      options: [
        { key: "A", text: "Không có rủi ro lãi suất" },
        { key: "B", text: "Có rủi ro lãi suất" },
        { key: "C", text: "Rủi ro tỷ suất lợi tức" },
        { key: "D", text: "Rủi ro lãi suất hoàn vốn" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 54",
      explanation: {
        correctReason: "Nếu thời gian nắm giữ trùng với thời hạn đến lúc đáo hạn, nhà đầu tư giữ đến khi nhận đủ mệnh giá nên lợi tức thực nhận bằng đúng lãi suất hoàn vốn đã biết trước, không chịu rủi ro biến động giá do lãi suất (không có rủi ro lãi suất).",
        wrongReasons: {
          "B": "Rủi ro lãi suất chỉ phát sinh khi phải bán trái phiếu trước ngày đáo hạn (thời hạn đáo hạn > thời gian nắm giữ).",
          "C": "Tỷ suất lợi tức lúc này đã cố định bằng YTM nên không có rủi ro tỷ suất lợi tức do lãi suất.",
          "D": "YTM khi mua đã xác định trước."
        },
        tip: "Thời gian nắm giữ = Kỳ hạn đáo hạn → Không có rủi ro lãi suất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q055",
      chapter: 5,
      type: "mcq",
      question: "Giả sử các yếu tố khác không đổi, nếu lãi suất được dự tính giảm trong tương lai, cầu trái phiếu dài hạn hôm nay sẽ...... và đường cầu dịch chuyển sang......",
      options: [
        { key: "A", text: "Tăng; phải" },
        { key: "B", text: "Tăng; trái" },
        { key: "C", text: "Giảm; phải" },
        { key: "D", text: "Giảm; trái" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 55",
      explanation: {
        correctReason: "Lãi suất dự tính giảm trong tương lai → giá trái phiếu dài hạn dự kiến sẽ tăng → tỷ suất lợi tức kỳ vọng tăng → cầu trái phiếu dài hạn hôm nay TĂNG và đường cầu dịch chuyển sang PHẢI.",
        wrongReasons: {
          "B": "Cầu tăng thì đường cầu dịch sang phải, không phải sang trái.",
          "C": "Lãi suất dự tính giảm làm trái phiếu hấp dẫn hơn nên cầu tăng, không giảm.",
          "D": "Sai cả hai vế (đây là trường hợp khi lãi suất dự tính tăng)."
        },
        tip: "Dự tính lãi suất tương lai ↓ → Giá TP tương lai ↑ → Cầu TP hôm nay ↑ (dịch phải)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q056",
      chapter: 5,
      type: "mcq",
      question: "Trong các trái phiếu có mệnh giá $1,000 sau đây, trái phiếu nào sẽ có lãi suất hoàn vốn cao nhất",
      options: [
        { key: "A", text: "Trái phiếu có lãi suất coupon 5%, được bán với giá $1.000" },
        { key: "B", text: "Trái phiếu có lãi suất coupon 10%, được bán với giá $1.000" },
        { key: "C", text: "Trái phiếu có lãi suất coupon 12%, được bán với giá $1.000" },
        { key: "D", text: "Trái phiếu có lãi suất coupon 12%, được bán với giá $1.100" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 56",
      explanation: {
        correctReason: "Trái phiếu bán bằng mệnh giá (1.000 USD) có lãi suất hoàn vốn bằng đúng lãi suất coupon: A có YTM = 5%, B có YTM = 10%, C có YTM = 12%. Riêng D bán cao hơn mệnh giá (1.100 USD > 1.000 USD) nên YTM < 12%. Vậy C có YTM cao nhất.",
        wrongReasons: {
          "A": "YTM = 5%.",
          "B": "YTM = 10%.",
          "D": "Bán trên mệnh giá nên YTM < 12%, thấp hơn C."
        },
        tip: "Không cần bấm máy: P = F → YTM = Coupon; P > F → YTM < Coupon."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q057",
      chapter: 5,
      type: "mcq",
      question: "Trong các trái phiếu có mệnh giá $5,000 sau đây, trái phiếu nào sẽ có lãi suất hoàn vốn cao nhất",
      options: [
        { key: "A", text: "Trái phiếu có lãi suất coupon 6%, được bán với giá $5.000" },
        { key: "B", text: "Trái phiếu có lãi suất coupon 6%, được bán với giá $5.500" },
        { key: "C", text: "Trái phiếu có lãi suất coupon 10%, được bán với giá $5.000" },
        { key: "D", text: "Trái phiếu có lãi suất coupon 12%, được bán với giá $4.500" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 57",
      explanation: {
        correctReason: "Trái phiếu D có coupon 12% và bán thấp hơn mệnh giá (4.500 USD < 5.000 USD) nên có YTM > 12%, cao nhất trong 4 phương án.",
        wrongReasons: {
          "A": "Bán bằng mệnh giá nên YTM = 6%.",
          "B": "Bán trên mệnh giá nên YTM < 6%.",
          "C": "Bán bằng mệnh giá nên YTM = 10%."
        },
        tip: "Coupon cao nhất (12%) lại bán dưới mệnh giá → YTM > 12%, chắc chắn cao nhất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q058",
      chapter: 5,
      type: "mcq",
      question: "Lãi suất trái phiếu kỳ hạn 1 năm và trái phiếu kỳ hạn 2 năm hiện tại đều là 4% và phần bù kỳ hạn 2 năm ước tính là 1%. Lý thuyết kỳ vọng của cấu trúc kỳ hạn dự đoán rằng lãi suất trái phiếu kỳ hạn 1 năm dự kiến vào năm tới là... %.",
      options: [
        { key: "A", text: "4" },
        { key: "B", text: "2" },
        { key: "C", text: "5" },
        { key: "D", text: "2,5" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 58",
      explanation: {
        correctReason: "Theo đáp án file lời giải, áp dụng công thức CÓ phần bù kỳ hạn: $i_2 = \\frac{i_1 + i_1^e}{2} + l_2 \\iff 4 = \\frac{4 + x}{2} + 1 \\implies x = 2\\%$.",
        wrongReasons: {
          "A": "4% là kết quả nếu bỏ qua phần bù kỳ hạn theo Lý thuyết kỳ vọng thuần túy ($4 = (4+x)/2 \\implies x = 4\\%$), nhưng file đáp án chọn B.",
          "C": "Sai kết quả tính toán.",
          "D": "Sai kết quả tính toán."
        },
        tip: "Cần chú ý: đề ghi 'Lý thuyết kỳ vọng' nhưng đáp án lại cộng phần bù kỳ hạn 1% (khác cách làm ở Câu 65)."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "Mâu thuẫn cách áp dụng công thức giữa Câu 58 và Câu 65: Đề Câu 58 hỏi theo 'Lý thuyết kỳ vọng' nhưng đáp án chọn B (2%) bằng cách cộng phần bù kỳ hạn 1% (theo Lý thuyết phần bù thanh khoản). Nếu giải đúng Lý thuyết kỳ vọng thuần túy (như Câu 65) thì đáp án là A (4%). Giữ nguyên đáp án B theo file gốc."
    },
    {
      id: "c5-q059",
      chapter: 5,
      type: "mcq",
      question: "Theo lý thuyết ưa thích thanh khoản của Keynes, dân chúng được giả định rằng họ sẽ nắm giữ của cải của mình dưới hai dạng:",
      options: [
        { key: "A", text: "Tài sản thực và tài sản tài chính" },
        { key: "B", text: "Cổ phiếu và trái phiếu" },
        { key: "C", text: "Tiền và trái phiếu" },
        { key: "D", text: "Tiền và vàng" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 59",
      explanation: {
        correctReason: "Trong mô hình ưa thích thanh khoản của Keynes, của cải của dân chúng được giả định đơn giản hóa thành hai dạng tài sản: Tiền và Trái phiếu.",
        wrongReasons: {
          "A": "Không phải giả định cụ thể của mô hình Keynes.",
          "B": "Mô hình Keynes không chia thành cổ phiếu và trái phiếu.",
          "D": "Mô hình Keynes không dùng vàng làm tài sản sinh lời đối trọng với tiền."
        },
        tip: "Keynes (ưa thích thanh khoản): Của cải = Tiền + Trái phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q060",
      chapter: 5,
      type: "mcq",
      question: "Trong mô hình ưa thích thanh khoản, Keynes giả định rằng tỷ suất lợi nhuận của việc nắm giữ tiền bằng 0, do đó:",
      options: [
        { key: "A", text: "Khi lãi suất tăng, thu nhập kỳ vọng của việc nắm giữ tiền giảm tương đối so với thu nhập kỳ vọng của trái phiếu, dẫn tới cầu về tiền giảm" },
        { key: "B", text: "Khi lãi suất tăng, thu nhập kỳ vọng của việc nắm giữ tiền giảm tương đối so với thu nhập kỳ vọng của trái phiếu, dẫn tới cầu về tiền tăng" },
        { key: "C", text: "Khi lãi suất giảm, thu nhập kỳ vọng của việc nắm giữ tiền giảm tương đối so với thu nhập kỳ vọng của trái phiếu, dẫn tới cầu về tiền giảm" },
        { key: "D", text: "Khi lãi suất giảm, thu nhập kỳ vọng của việc nắm giữ tiền giảm tương đối so với thu nhập kỳ vọng của trái phiếu, dẫn tới cầu về tiền tăng" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 60",
      explanation: {
        correctReason: "Vì lợi tức giữ tiền bằng 0 nên khi lãi suất trái phiếu tăng, thu nhập kỳ vọng của việc nắm giữ tiền giảm tương đối so với trái phiếu (chi phí cơ hội giữ tiền tăng) → dân chúng chuyển từ giữ tiền sang mua trái phiếu → cầu về tiền giảm.",
        wrongReasons: {
          "B": "Sai ở kết luận 'cầu về tiền tăng' (phải là giảm).",
          "C": "Sai vì khi lãi suất giảm thì thu nhập kỳ vọng giữ tiền TĂNG tương đối so với trái phiếu.",
          "D": "Sai vế giữa ('giảm tương đối' phải là 'tăng tương đối')."
        },
        tip: "Lãi suất ↑ → giữ tiền kém hấp dẫn hơn trái phiếu → Cầu tiền ↓."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q061",
      chapter: 5,
      type: "mcq",
      question: "Trong 4 hiệu ứng tác động lên lãi suất từ một sự gia tăng trong lượng tiền cung ứng, thông thường hiệu ứng xảy ra đầu tiên là:",
      options: [
        { key: "A", text: "Hiệu ứng thu nhập" },
        { key: "B", text: "Hiệu ứng thanh khoản" },
        { key: "C", text: "Hiệu ứng mức giá cả" },
        { key: "D", text: "Hiệu ứng lạm phát kỳ vọng" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 61",
      explanation: {
        correctReason: "Khi cung tiền tăng, hiệu ứng thanh khoản xảy ra NGAY LẬP TỨC (đầu tiên) làm lãi suất giảm; các hiệu ứng thu nhập, mức giá cả và lạm phát kỳ vọng có độ trễ nên diễn ra sau.",
        wrongReasons: {
          "A": "Hiệu ứng thu nhập diễn ra sau khi cung tiền kích thích kinh tế tăng trưởng.",
          "C": "Hiệu ứng mức giá cả diễn ra sau khi tổng cầu đẩy giá lên.",
          "D": "Hiệu ứng lạm phát kỳ vọng diễn ra sau (hoặc phụ thuộc tốc độ điều chỉnh kỳ vọng)."
        },
        tip: "Tăng MS → Thanh khoản xảy ra ĐẦU TIÊN (ngay lập tức)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q062",
      chapter: 5,
      type: "mcq",
      question: "Trong 4 hiệu ứng tác động lên lãi suất từ một sự gia tăng trong lượng tiền cung ứng, hiệu ứng có tác động ngược chiều so với các hiệu ứng còn lại là:",
      options: [
        { key: "A", text: "Hiệu ứng thu nhập" },
        { key: "B", text: "Hiệu ứng thanh khoản" },
        { key: "C", text: "Hiệu ứng mức giá cả" },
        { key: "D", text: "Hiệu ứng lạm phát kỳ vọng" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 62",
      explanation: {
        correctReason: "Hiệu ứng thanh khoản làm lãi suất GIẢM, trong khi cả 3 hiệu ứng còn lại (thu nhập, mức giá cả và lạm phát kỳ vọng) đều làm lãi suất TĂNG.",
        wrongReasons: {
          "A": "Làm lãi suất tăng.",
          "C": "Làm lãi suất tăng.",
          "D": "Làm lãi suất tăng."
        },
        tip: "Thanh khoản: Lãi suất ↓; Thu nhập + Mức giá + Lạm phát kỳ vọng: Lãi suất ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q063",
      chapter: 5,
      type: "mcq",
      question: "Nếu lãi suất của trái phiếu 1 năm được dự đoán trong vòng 3 năm tới lần lượt là 4, 2 và 3% và phần bù kỳ hạn cho trái phiếu 3 năm là 1%, khi đó lãi suất của trái phiếu 3 năm sẽ là:",
      options: [
        { key: "A", text: "1%" },
        { key: "B", text: "2%" },
        { key: "C", text: "3%" },
        { key: "D", text: "4%" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 63",
      explanation: {
        correctReason: "Áp dụng công thức phần bù thanh khoản:\n$$i_3 = \\frac{4\\% + 2\\% + 3\\%}{3} + 1\\% = 3\\% + 1\\% = 4\\%$$",
        wrongReasons: {
          "A": "1% mới là phần bù kỳ hạn.",
          "B": "Sai kết quả tính trung bình.",
          "C": "3% là trung bình lãi suất ngắn hạn khi quên cộng phần bù kỳ hạn 1%."
        },
        tip: "i_n = Trung bình cộng lãi suất 1 năm + Phần bù kỳ hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q064",
      chapter: 5,
      type: "mcq",
      question: "Theo lý thuyết phần bù thanh khoản của cấu trúc kỳ hạn, đường cong lãi suất dốc xuống cho thấy lãi suất ngắn hạn dự kiến sẽ:",
      options: [
        { key: "A", text: "Tăng lên trong tương lai" },
        { key: "B", text: "Không thay đổi trong tương lai" },
        { key: "C", text: "Giảm vừa phải trong tương lai" },
        { key: "D", text: "Giảm mạnh trong tương lai" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 64",
      explanation: {
        correctReason: "Vì có phần bù thanh khoản dương, đường cong lãi suất bình thường sẽ dốc lên (ngay cả khi lãi suất ngắn hạn không đổi hoặc giảm nhẹ). Do đó đường cong lãi suất dốc xuống chỉ xảy ra khi lãi suất ngắn hạn dự kiến GIẢM MẠNH trong tương lai (đủ bù đắp và vượt quá phần bù dương).",
        wrongReasons: {
          "A": "Lãi suất ngắn hạn dự kiến tăng làm đường cong dốc lên mạnh.",
          "B": "Không đổi vẫn tạo đường cong dốc lên nhẹ (do có phần bù dương).",
          "C": "Giảm vừa phải/nhẹ thường tạo đường cong đi ngang (phẳng)."
        },
        tip: "Phần bù thanh khoản: Dốc lên mạnh (tăng) – Dốc lên nhẹ (không đổi) – Phẳng (giảm nhẹ) – Dốc xuống (GIẢM MẠNH)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q065",
      chapter: 5,
      type: "mcq",
      question: "Lãi suất trái phiếu kỳ hạn 1 năm, 2 năm và 3 năm hiện tại lần lượt là 3%, 4% và 5% và phần bù thanh khoản cho kỳ hạn 1 năm, 2 năm và 3 năm lần lượt là 0; 0,5% và 1% tương ứng. Lý thuyết kỳ vọng của cấu trúc kỳ hạn dự đoán rằng lãi suất trái phiếu kỳ hạn 1 năm dự kiến là ......% vào năm tới và ......% vào năm tiếp theo.",
      options: [
        { key: "A", text: "2,5; 5" },
        { key: "B", text: "5; 7" },
        { key: "C", text: "5; 2,5" },
        { key: "D", text: "1; 2" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 65",
      explanation: {
        correctReason: "Theo Lý thuyết kỳ vọng (dự tính thuần túy, KHÔNG tính phần bù thanh khoản):\n- Năm tới ($x$): $\\frac{3 + x}{2} = 4 \\implies x = 5\\%$.\n- Năm tiếp theo ($y$): $\\frac{3 + 5 + y}{3} = 5 \\implies y = 7\\%$.",
        wrongReasons: {
          "A": "Sai kết quả tính toán.",
          "C": "Sai kết quả năm tiếp theo.",
          "D": "Sai kết quả tính toán."
        },
        tip: "Đề cho sẵn phần bù thanh khoản làm dữ liệu nhiễu; theo Lý thuyết kỳ vọng thuần túy ta bỏ qua phần bù để ra 5% và 7%."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "Lưu ý đối chiếu với Câu 58: Ở Câu 65, đáp án B (5; 7) áp dụng đúng Lý thuyết kỳ vọng thuần túy (bỏ qua phần bù thanh khoản — nếu tính phần bù sẽ ra 4% và 5%, không có trong đáp án), trong khi Câu 58 dùng cùng cụm 'Lý thuyết kỳ vọng' nhưng lại cộng phần bù kỳ hạn."
    },
    {
      id: "c5-q066",
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây được coi là đúng",
      options: [
        { key: "A", text: "Nhà nước không cần phải đi vay để bù đắp thâm hụt ngân sách" },
        { key: "B", text: "Tín dụng Nhà nước mang nhiều yếu tố can thiệp" },
        { key: "C", text: "Hai câu trên đều đúng" },
        { key: "D", text: "Hai câu trên đều sai" }
      ],
      correct: ["B"],
      source: "Chương 5 (PDF Ch.7) – Câu 66",
      explanation: {
        correctReason: "Tín dụng Nhà nước mang nhiều yếu tố can thiệp của Nhà nước (lãi suất ưu đãi, chỉ định mục tiêu, phục vụ chính sách kinh tế – xã hội).",
        wrongReasons: {
          "A": "Sai vì Nhà nước thường xuyên phải đi vay (trong và ngoài nước) để bù đắp thâm hụt ngân sách.",
          "C": "Sai vì A sai.",
          "D": "Sai vì B đúng."
        },
        tip: "Tín dụng Nhà nước gắn với chính sách công → mang nhiều yếu tố can thiệp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q067",
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây được coi là đúng",
      options: [
        { key: "A", text: "Trong hình thức mua và cho thuê lại, doanh nghiệp sẽ là người mua tài sản cố định để khai thác" },
        { key: "B", text: "Cho thuê tài chính chỉ diễn ra giữa hai bên cho thuê và đi thuê" },
        { key: "C", text: "Hai câu trên đều đúng" },
        { key: "D", text: "Hai câu trên đều sai" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 67",
      explanation: {
        correctReason: "Cả hai mệnh đề đều sai: (A) Trong hình thức bán và thuê lại (sale and leaseback), doanh nghiệp là người BÁN tài sản cố định cho công ty cho thuê rồi thuê lại để sử dụng (không phải người mua); (B) Cho thuê tài chính thông thường có 3 bên (bên cho thuê, bên thuê và nhà cung cấp tài sản).",
        wrongReasons: {
          "A": "Doanh nghiệp là người bán tài sản để thu tiền rồi thuê lại khai thác.",
          "B": "Thiếu bên thứ ba là nhà cung cấp máy móc, thiết bị.",
          "C": "Sai vì cả A và B đều sai."
        },
        tip: "Thuê tài chính chuẩn có 3 bên (Cho thuê – Đi thuê – Nhà cung cấp); Bán & thuê lại thì DN là người bán."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q068",
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có lãi suất coupon là 4% (trả 6 tháng 1 lần), còn 2 năm kỳ hạn, mệnh giá €2000, đang có lãi suất thị trường 2.5%/năm. Xác định thị giá của trái phiếu này",
      options: [
        { key: "A", text: "€2.058,17" },
        { key: "B", text: "€2.070,18" },
        { key: "C", text: "€2.060,33" },
        { key: "D", text: "€2.080,54" }
      ],
      correct: ["A"],
      source: "Chương 5 (PDF Ch.7) – Câu 68",
      explanation: {
        correctReason: "Trả lãi 6 tháng/lần nên có $4$ kỳ, coupon mỗi nửa năm $C = \\frac{4\\%}{2} \\times 2000 = 40\\text{ €}$, lãi suất mỗi kỳ $i = \\frac{2{,}5\\%}{2} = 1{,}25\\%$:\n$$P = \\sum_{t=1}^{4} \\frac{40}{1{,}0125^t} + \\frac{2000}{1{,}0125^4} \\approx €2.058{,}17$$",
        wrongReasons: {
          "B": "Sai kết quả tính chiết khấu.",
          "C": "Sai kết quả tính chiết khấu.",
          "D": "Sai kết quả tính chiết khấu."
        },
        tip: "Trả lãi 6 tháng/lần → nhớ chia đôi cả coupon lẫn lãi suất thị trường và nhân đôi số năm ($n = 4$)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q069",
      chapter: 5,
      type: "mcq",
      question: "Hãy tính tỷ suất lợi nhuận của cổ phiếu Tesla khi được bán ra vào cuối tháng 10/2025 ở mức giá $440,10. Biết 1 năm trước nhà đầu tư đã mua vào ở mức $248,98. Tesla chưa bao giờ công bố cổ tức cho nhà đầu tư",
      options: [
        { key: "A", text: "58,40%" },
        { key: "B", text: "82,15%" },
        { key: "C", text: "65,38%" },
        { key: "D", text: "76,76%" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 69",
      explanation: {
        correctReason: "Vì không có cổ tức ($C = 0$), tỷ suất lợi nhuận là:\n$$R = \\frac{440{,}10 - 248{,}98}{248{,}98} \\times 100\\% = \\frac{191{,}12}{248{,}98} \\times 100\\% \\approx 76{,}76\\%$$",
        wrongReasons: {
          "A": "Sai kết quả tính toán.",
          "B": "Sai kết quả tính toán.",
          "C": "Sai kết quả tính toán."
        },
        tip: "Không cổ tức → $R = (P_1 - P_0) / P_0$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q070",
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây được coi là đúng",
      options: [
        { key: "A", text: "Lãi suất chiết khấu là một công cụ của chính sách tiền tệ để NHTW sử dụng" },
        { key: "B", text: "Các NHTM có thể bán lại giấy tờ có giá cho NHTW với lãi suất tái chiết khấu" },
        { key: "C", text: "Hai câu trên đều đúng" },
        { key: "D", text: "Hai câu trên đều sai" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 70",
      explanation: {
        correctReason: "Cả hai mệnh đề đều đúng: lãi suất chiết khấu (tái chiết khấu) là một trong các công cụ của chính sách tiền tệ do NHTW sử dụng, và các NHTM có thể bán lại (tái chiết khấu) giấy tờ có giá cho NHTW theo lãi suất tái chiết khấu.",
        wrongReasons: {
          "A": "Đúng nhưng thiếu B.",
          "B": "Đúng nhưng thiếu A.",
          "D": "Sai vì cả A và B đều đúng."
        },
        tip: "NHTM đem giấy tờ có giá bán lại cho NHTW = Tái chiết khấu (công cụ CSTT của NHTW)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q071",
      chapter: 5,
      type: "mcq",
      question: "Một khoản đầu tư 3 năm phát sinh dòng tiền cuối năm lần lượt là £800, £1000 và £500. Việc thanh lý tài sản cuối năm 3 đem thêm £200. Với lãi suất chiết khấu 4%, tính giá trị hiện tại của khoản đầu tư này",
      options: [
        { key: "A", text: "£3.059,32" },
        { key: "B", text: "£2.415,84" },
        { key: "C", text: "£2.316,08" },
        { key: "D", text: "£3.539,46" }
      ],
      correct: ["C"],
      source: "Chương 5 (PDF Ch.7) – Câu 71",
      explanation: {
        correctReason: "Dòng tiền cuối năm 3 gồm cả tiền thanh lý tài sản: $500 + 200 = 700\\text{ £}$. Chiết khấu ở $i = 4\\%$:\n$$PV = \\frac{800}{1{,}04} + \\frac{1000}{1{,}04^2} + \\frac{700}{1{,}04^3} \\approx 769{,}23 + 924{,}56 + 622{,}30 = £2.316{,}08$$",
        wrongReasons: {
          "A": "Lớn hơn tổng dòng tiền danh nghĩa (£2.500), vô lý khi chiết khấu với lãi suất dương.",
          "B": "Sai kết quả chiết khấu.",
          "D": "Lớn hơn tổng dòng tiền danh nghĩa (£2.500), vô lý."
        },
        tip: "Loại nhanh A và D vì tổng dòng tiền chỉ có £2.500 nên PV ở lãi suất dương chắc chắn < £2.500."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q072",
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây là đúng",
      options: [
        { key: "A", text: "Mặt bằng lãi suất tăng giúp kích thích vay tiêu dùng cá nhân, hỗ trợ tăng trưởng kinh tế" },
        { key: "B", text: "Hạ mặt bằng lãi suất giúp giữ cho Việt Nam Đồng không mất giá so với các ngoại tệ chủ chốt" },
        { key: "C", text: "Hai câu trên đều đúng" },
        { key: "D", text: "Hai câu trên đều sai" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 72",
      explanation: {
        correctReason: "Cả hai mệnh đề đều sai: (A) Mặt bằng lãi suất tăng làm chi phí vay đắt hơn, hạn chế vay tiêu dùng cá nhân; (B) Hạ mặt bằng lãi suất làm giảm sức hấp dẫn của VND, gây áp lực mất giá VND so với ngoại tệ.",
        wrongReasons: {
          "A": "Lãi suất GIẢM mới kích thích vay tiêu dùng.",
          "B": "TĂNG lãi suất (không phải hạ) mới hỗ trợ giữ giá VND so với ngoại tệ.",
          "C": "Sai vì cả A và B đều sai."
        },
        tip: "Lãi suất ↑ → hạn chế vay + hỗ trợ giữ giá nội tệ; Lãi suất ↓ → kích thích vay + áp lực mất giá nội tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c5-q073",
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây được coi là đúng",
      options: [
        { key: "A", text: "Tính thanh khoản của trái phiếu không ảnh hưởng đáng kể tới lãi suất của loại chứng khoán này." },
        { key: "B", text: "Trái phiếu của công ty Nvidia gần như không có rủi ro vỡ nợ." },
        { key: "C", text: "Hai câu trên đều đúng" },
        { key: "D", text: "Hai câu trên đều sai" }
      ],
      correct: ["D"],
      source: "Chương 5 (PDF Ch.7) – Câu 73",
      explanation: {
        correctReason: "Cả hai mệnh đề đều sai: (A) Tính thanh khoản ảnh hưởng đáng kể đến lãi suất trái phiếu (thanh khoản kém đòi hỏi phần bù thanh khoản cao hơn); (B) Trái phiếu doanh nghiệp dù của tập đoàn rất lớn như Nvidia vẫn luôn có rủi ro vỡ nợ (chỉ trái phiếu Chính phủ mạnh mới được coi gần như phi rủi ro vỡ nợ).",
        wrongReasons: {
          "A": "Thanh khoản là một trong 3 yếu tố chính của cấu trúc rủi ro lãi suất.",
          "B": "Mọi trái phiếu doanh nghiệp đều có rủi ro vỡ nợ cao hơn trái phiếu Chính phủ.",
          "C": "Sai vì cả A và B đều sai."
        },
        tip: "Gần như không có rủi ro vỡ nợ = Trái phiếu Chính phủ, không phải trái phiếu doanh nghiệp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};