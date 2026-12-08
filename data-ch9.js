/**
 * DỮ LIỆU CHƯƠNG 9: LẠM PHÁT
 * Nguồn: slide lttctt.pdf (Tr. 65–68), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 13),
 *        Chương 9_Lạm phát.pdf (tiêu đề in "Chương 13" theo sách bài tập – 66 câu gốc -> 64 câu sau khi gộp Câu 35 trùng Câu 23 và Câu 43 trùng Câu 31).
 * Biến toàn cục: window.DATA_CH9
 */
window.DATA_CH9 = {
  id: 9,
  name: "Lạm phát",
  note: "Gồm 5 mục lý thuyết đầy đủ từ Slide Tr. 65–68 & Tóm tắt Tr. 13 (đã sửa lỗi đánh máy ngưỡng siêu lạm phát ≥ 100%), 14 flashcard và 64 câu trắc nghiệm (đã rút gọn 2 câu trùng lặp: Câu 35 gộp vào Câu 23; Câu 43 gộp vào Câu 31).",
  keywords: [
    "Lạm phát",
    "Giảm phát & Thiểu phát",
    "Lạm phát vừa phải",
    "Lạm phát phi mã",
    "Siêu lạm phát",
    "Lạm phát cân bằng & không cân bằng",
    "Lạm phát dự đoán trước & bất thường",
    "Milton Friedman (hiện tượng tiền tệ)",
    "Lạm phát cầu kéo",
    "Lạm phát chi phí đẩy",
    "Tiền tệ hóa thâm hụt NSNN",
    "Hiệu ứng Fisher",
    "Biện pháp tình thế & Biện pháp chiến lược"
  ],
  theory: [
    {
      id: "c9-t01",
      title: "9.1. Khái niệm Lạm phát, Giảm phát, Thiểu phát và Công thức đo lường",
      source: "Slide Ch.9 (Tr. 65) · Tóm tắt 2023 (Tr. 13)",
      blocks: [
        {
          type: "concept",
          label: "Các định nghĩa cốt lõi",
          content: "- **Lạm phát**: Là trạng thái mức giá chung của nền kinh tế gia tăng liên tục trong một thời gian nhất định (đồng nghĩa giá trị/sức mua của đồng nội tệ giảm).\n- **Theo C. Mác**: Lạm phát là việc tràn đầy các kênh, các luồng lưu thông những tờ giấy bạc thừa, dẫn đến giá cả tăng vọt.\n- **Theo Milton Friedman**: \"Lạm phát ở đâu và bao giờ cũng là một hiện tượng tiền tệ\" (đúng khi lạm phát được hiểu là tình trạng mức giá tăng liên tục, hầu hết các nhà kinh tế đều đồng ý).\n- **Giảm phát**: Là sự sụt giảm của mức giá chung thời kỳ sau so với thời kỳ trước (tỷ lệ lạm phát âm).\n- **Thiểu phát (theo giáo trình)**: Là sự sụt giảm của tỷ lệ lạm phát (lạm phát vốn đã thấp lại tiếp tục giảm)."
        },
        {
          type: "formula",
          label: "Công thức tính tỷ lệ lạm phát",
          content: "$$\\pi_t = \\frac{P_t - P_{t-1}}{P_{t-1}} \\times 100\\%$$\n(Ví dụ: mức giá tăng từ $300$ lên $330$ thì $\\pi = \\frac{330 - 300}{300} \\times 100\\% = 10\\%$)."
        }
      ]
    },
    {
      id: "c9-t02",
      title: "9.2. Phân loại Lạm phát (Định lượng và Định tính)",
      source: "Slide Ch.9 (Tr. 65–66) · Tóm tắt 2023 (Tr. 13)",
      blocks: [
        {
          type: "table",
          label: "Phân loại Lạm phát theo Định lượng (đã sửa lỗi đánh máy ≥ 100% ở Tóm tắt Tr. 13)",
          headers: ["Mức độ", "Tỷ lệ lạm phát / năm", "Đặc điểm"],
          rows: [
            ["Lạm phát vừa phải", "1 chữ số (dưới 10%/năm)", "Giá cả tăng chậm, có thể kích thích sản xuất, đầu tư và giảm thất nghiệp; tác động tiêu cực không lớn."],
            ["Lạm phát phi mã", "2 chữ số (từ 10% đến dưới 100%/năm)", "Tiền mất giá nhanh; người dân chỉ giữ lượng tiền tối thiểu vừa đủ cho giao dịch hằng ngày, chuyển sang nắm giữ hàng hóa, vàng, ngoại tệ."],
            ["Siêu lạm phát", "3 chữ số trở lên (từ 100%/năm trở lên)", "Đặc điểm chung của mọi cuộc siêu lạm phát (như Đức 1921–1923) là sự gia tăng quá mức của cung tiền do Chính phủ in tiền tài trợ thâm hụt NSNN khổng lồ."]
          ]
        },
        {
          type: "classification",
          label: "Phân loại Lạm phát theo Định tính",
          items: [
            "Lạm phát cân bằng vs Lạm phát không cân bằng: Căn cứ về mặt ĐỊNH TÍNH (không phải định lượng). Trên thực tế phần lớn các quốc gia gặp lạm phát KHÔNG cân bằng (tỷ lệ lạm phát không tăng tương ứng với thu nhập).",
            "Lạm phát dự đoán trước vs Lạm phát bất thường: Lạm phát xảy ra trong thời gian tương đối dài với tỷ lệ ổn định, đều đặn là lạm phát dự đoán trước (tác động tiêu cực không lớn vì người dân đã thích nghi); lạm phát bất thường xảy ra đột biến, trước đó chưa xuất hiện."
          ]
        }
      ]
    },
    {
      id: "c9-t03",
      title: "9.3. Nguyên nhân của Lạm phát (Mô hình AD–AS & Tài trợ thâm hụt NSNN)",
      source: "Slide Ch.9 (Tr. 66–67) · Tóm tắt 2023 (Tr. 13)",
      blocks: [
        {
          type: "classification",
          label: "Các nguyên nhân chủ yếu trong mô hình Tổng cung (AS) – Tổng cầu (AD)",
          items: [
            "**Lạm phát cầu kéo**: Xảy ra khi nền kinh tế chi tiêu nhiều hơn năng lực sản xuất (tổng cầu $AD$ tăng, đường $AD$ dịch sang PHẢI) → giá tăng, sản lượng tăng, thất nghiệp thực tế THẤP hơn tỷ lệ thất nghiệp tự nhiên.",
            "**Lạm phát chi phí đẩy**: Bắt nguồn từ sự tăng lên của chi phí sản xuất (tiền lương, giá nguyên liệu, cú sốc cung tiêu cực) làm đường tổng cung ngắn hạn ($AS$) dịch chuyển LÊN TRÊN VÀ SANG TRÁI → giá tăng đồng thời sản lượng GIẢM (đình lạm), thất nghiệp thực tế CAO hơn tỷ lệ thất nghiệp tự nhiên. Hình thành vòng xoáy lạm phát chi phí đẩy khi công nhân đòi tăng lương thành công kết hợp với cam kết của Chính phủ mở rộng tổng cầu duy trì việc làm cao.",
            "**Vai trò của Cung tiền (Friedman & AD–AS)**: Cú sốc cung tiêu cực hay tăng chi tiêu tài khóa một lần chỉ làm mức giá tăng một lần (nếu không tăng cung tiền, thất nghiệp cao sẽ kéo tiền lương giảm, tổng cung dịch trở lại mức sản lượng tự nhiên và mức giá ban đầu). Lạm phát kéo dài (mức giá tăng liên tục) chỉ xảy ra khi có sự gia tăng liên tục của cung tiền (CSTT mở rộng liên tục)."
          ]
        },
        {
          type: "table",
          label: "So sánh các phương thức tài trợ chi tiêu / thâm hụt NSNN đến MB, MS và Lạm phát",
          headers: ["Phương thức tài trợ", "Tác động đến MB & MS", "Gây lạm phát?"],
          rows: [
            ["Tài trợ bằng Thuế", "Không ảnh hưởng ròng đến $MB$ và $MS$ (tiền chuyển từ dân sang Chính phủ rồi chi lại).", "Không gây lạm phát tiền tệ."],
            ["Bán trái phiếu ra công chúng (vay trong/ngoài nước)", "Không làm thay đổi $MB$ và $MS$ (tiền chuyển từ công chúng sang Chính phủ rồi chi lại).", "Không trực tiếp gây lạm phát (nếu không bán cho NHTW)."],
            ["Bán trái phiếu cho NHTW / In tiền (Tiền tệ hóa thâm hụt)", "Làm tăng dự trữ, tăng $MB$ và tăng $MS$ → Tổng cầu $AD$ tăng liên tục.", "Gây lạm phát cầu kéo và là nguyên nhân căn bản của các cuộc siêu lạm phát."]
          ]
        }
      ]
    },
    {
      id: "c9-t04",
      title: "9.4. Tác động của Lạm phát đến nền kinh tế",
      source: "Slide Ch.9 (Tr. 67) · Tóm tắt 2023 (Tr. 13)",
      blocks: [
        {
          type: "characteristics",
          label: "Các ảnh hưởng chủ yếu của Lạm phát",
          items: [
            "**Đến lãi suất (Hiệu ứng Fisher)**: $i_r \\approx i_n - \\pi^e$. Khi lạm phát dự đoán tăng lên thì **lãi suất danh nghĩa tăng**. Với hợp đồng vay lãi suất danh nghĩa cố định, khi lạm phát tăng làm lãi suất thực giảm → **người đi vay được lợi, người cho vay bị thiệt**.",
            "**Đến thu nhập và phân phối thu nhập**: Làm giảm sức mua/thu nhập thực tế, đặc biệt tác động xấu nhất đến những người có **thu nhập cố định** (người làm công ăn lương cố định, người hưởng lương hưu); phân phối lại thu nhập không bình đẳng; thu nhập của người dân chuyển sang tay Chính phủ (qua thuế thu nhập tăng theo thu nhập danh nghĩa và 'thuế lạm phát').",
            "**Đến nợ quốc gia**: Chính phủ chỉ được lợi với khoản nợ trong nước (bằng nội tệ), còn bị THIỆT (nặng nề hơn) với khoản nợ nước ngoài (tính bằng ngoại tệ do nội tệ mất giá, tỷ giá tăng).",
            "**Đến doanh nghiệp và đầu tư**: Doanh nghiệp tốn thêm chi phí điều chỉnh giá (chi phí thực đơn), tốn chi phí quản lý tiền mặt cẩn thận hơn; môi trường bất ổn khiến doanh nghiệp **hạn chế đầu tư vào các dự án dài hạn**, chuyển sang đầu tư ngắn hạn."
          ]
        }
      ]
    },
    {
      id: "c9-t05",
      title: "9.5. Các biện pháp kiềm chế và chống Lạm phát",
      source: "Slide Ch.9 (Tr. 68) · Tóm tắt 2023 (Tr. 13)",
      blocks: [
        {
          type: "classification",
          label: "2 nhóm biện pháp chống Lạm phát",
          items: [
            "**Biện pháp tình thế (trong ngắn hạn)**: Thực hiện chính sách thắt chặt (CSTT thắt chặt: giảm tốc độ tăng cung tiền — phương án đơn giản nhất theo Friedman, NHTW BÁN chứng khoán trên OMO, tăng lãi suất, tăng DTBB; CSTK thắt chặt: giảm chi tiêu công, tăng thuế) → làm giảm Tổng cầu $AD$ → giảm mức giá $P$ (kiềm chế lạm phát) nhưng có thể làm giảm sản lượng $Y$ trong ngắn hạn.",
            "**Biện pháp chiến lược (về lâu dài, căn bản)**: Thúc đẩy phát triển sản xuất hàng hóa và mở rộng lưu thông hàng hóa, làm tăng Tổng cung ($AS$) tương xứng với lượng tiền trong lưu thông → vừa tăng sản lượng $Y$ vừa giảm mức giá $P$."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c9-fc001",
      chapter: 9,
      front: "Phân biệt Lạm phát, Giảm phát và Thiểu phát (theo giáo trình)?",
      back: "- Lạm phát: Trạng thái mức giá chung gia tăng liên tục.\n- Giảm phát: Sự sụt giảm của mức giá chung (tỷ lệ lạm phát âm).\n- Thiểu phát: Sự sụt giảm của tỷ lệ lạm phát (lạm phát vốn đã thấp lại tiếp tục giảm).",
      source: "Tóm tắt 2023 (Tr. 13) · Câu 9, 38, 60"
    },
    {
      id: "c9-fc002",
      chapter: 9,
      front: "Phân loại lạm phát theo định lượng (3 mức độ) và theo định tính?",
      back: "- Định lượng: Vừa phải (< 10%), Phi mã (2 chữ số: 10% đến < 100%), Siêu lạm phát (3 chữ số: ≥ 100%).\n- Định tính: Lạm phát cân bằng vs không cân bằng (phổ biến thực tế); Lạm phát dự đoán trước (tác động tiêu cực không lớn) vs bất thường.",
      source: "Tóm tắt 2023 (Tr. 13) · Câu 3, 4, 10, 11, 56"
    },
    {
      id: "c9-fc003",
      chapter: 9,
      front: "Quan điểm của C. Mác và Milton Friedman về Lạm phát?",
      back: "- C. Mác: Lạm phát là việc tràn đầy các kênh, các luồng lưu thông những tờ giấy bạc thừa, dẫn đến giá cả tăng vọt.\n- Milton Friedman: \"Lạm phát ở đâu và bao giờ cũng là một hiện tượng tiền tệ\" (đúng khi lạm phát là mức giá tăng liên tục) → Giải pháp đơn giản nhất là giảm sự gia tăng của cung tiền.",
      source: "Câu 8, 32, 33, 36, 37, 39, 59"
    },
    {
      id: "c9-fc004",
      chapter: 9,
      front: "Phân biệt Lạm phát cầu kéo và Lạm phát chi phí đẩy theo đường AD–AS và tỷ lệ thất nghiệp?",
      back: "- Cầu kéo: AD dịch sang PHẢI (chi tiêu > năng lực SX) → P ↑, Y ↑, thất nghiệp thực tế THẤP hơn thất nghiệp tự nhiên.\n- Chi phí đẩy: AS dịch LÊN TRÊN VÀ SANG TRÁI (tăng lương/chi phí) → P ↑, Y ↓ (đình lạm), thất nghiệp thực tế CAO hơn thất nghiệp tự nhiên.",
      source: "Câu 2, 12, 13, 20, 63, 64"
    },
    {
      id: "c9-fc005",
      chapter: 9,
      front: "Tác động của một cú sốc cung tiêu cực đơn lẻ (nếu không tăng cung tiền)?",
      back: "Làm mức giá tăng MỘT LẦN nhưng không làm tăng tỷ lệ lạm phát lâu dài; sau đó thất nghiệp cao kéo tiền lương giảm → tổng cung dịch trở lại, nền kinh tế quay về mức việc làm đầy đủ và mức giá ban đầu.",
      source: "Câu 17, 27, 29"
    },
    {
      id: "c9-fc006",
      chapter: 9,
      front: "Sự kết hợp nào tạo ra vòng xoáy Lạm phát chi phí đẩy?",
      back: "Công nhân đòi tăng lương thành công (làm tổng cung ngắn hạn dịch trái) kết hợp với cam kết của Chính phủ mở rộng tổng cầu để duy trì mức công ăn việc làm cao.",
      source: "Câu 18, 19, 30"
    },
    {
      id: "c9-fc007",
      chapter: 9,
      front: "Tài trợ thâm hụt NSNN bằng Thuế / Bán trái phiếu ra công chúng vs Bán trái phiếu cho NHTW tác động thế nào đến MB và MS?",
      back: "- Thuế hoặc Bán trái phiếu ra công chúng: MB và MS KHÔNG ĐỔI.\n- Bán trái phiếu cho NHTW (tiền tệ hóa thâm hụt / in tiền): Dự trữ, MB và MS đều TĂNG → AD tăng → gây lạm phát cầu kéo / siêu lạm phát.",
      source: "Câu 21, 31, 44–50"
    },
    {
      id: "c9-fc008",
      chapter: 9,
      front: "Nguyên nhân căn bản chung của các cuộc Siêu lạm phát (như Đức 1921–1923)?",
      back: "Thâm hụt NSNN khổng lồ kéo dài được Chính phủ tài trợ bằng cách IN TIỀN (tăng cung tiền quá mức).",
      source: "Câu 34, 52, 53, 61"
    },
    {
      id: "c9-fc009",
      chapter: 9,
      front: "Khi lạm phát tăng với hợp đồng vay lãi suất cố định, ai được lợi và ai bị thiệt?",
      back: "Lãi suất thực giảm nên NGƯỜI ĐI VAY được lợi, còn NGƯỜI CHO VAY bị thiệt.",
      source: "Câu 65"
    },
    {
      id: "c9-fc010",
      chapter: 9,
      front: "Lạm phát cao tác động thế nào đến Nợ nước ngoài và thu nhập giữa người dân với Chính phủ?",
      back: "- Với nợ nước ngoài (tính bằng ngoại tệ): Chính phủ bị THIỆT (nặng nề hơn do nội tệ mất giá, tỷ giá tăng); chỉ được lợi với nợ trong nước.\n- Với người dân: Thu nhập thực chuyển sang tay Chính phủ (thuế thu nhập tăng + thuế lạm phát); người có thu nhập cố định chịu tác động xấu nhất.",
      source: "Câu 14, 15, 57"
    },
    {
      id: "c9-fc011",
      chapter: 9,
      front: "Theo hiệu ứng Fisher, khi lạm phát dự đoán tăng lên thì lãi suất danh nghĩa thay đổi thế nào?",
      back: "Theo phương trình Fisher (i = r + π^e), khi lạm phát dự đoán tăng lên thì LÃI SUẤT DANH NGHĨA TĂNG.",
      source: "Câu 55"
    },
    {
      id: "c9-fc012",
      chapter: 9,
      front: "Trong bối cảnh lạm phát phi mã, hành vi nắm giữ tiền của người dân thay đổi ra sao?",
      back: "Tiền mất giá rất nhanh nên người dân chỉ giữ LƯỢNG TIỀN TỐI THIỂU vừa đủ cho các giao dịch hằng ngày, chuyển phần còn lại sang hàng hóa, vàng, ngoại tệ.",
      source: "Câu 62"
    },
    {
      id: "c9-fc013",
      chapter: 9,
      front: "Biện pháp chiến lược (lâu dài) và Biện pháp tình thế (ngắn hạn) để chống lạm phát?",
      back: "- Biện pháp chiến lược (lâu dài): Thúc đẩy phát triển sản xuất hàng hóa và mở rộng lưu thông hàng hóa (tăng tổng cung AS).\n- Biện pháp tình thế (ngắn hạn): CSTT và CSTK thắt chặt (vd: NHTW BÁN chứng khoán trên OMO để hút tiền về, giảm tổng cầu AD).",
      source: "Tóm tắt 2023 (Tr. 13) · Câu 1, 16"
    },
    {
      id: "c9-fc014",
      chapter: 9,
      front: "Khi xảy ra lạm phát, doanh nghiệp có tăng cường đầu tư vào các dự án dài hạn không?",
      back: "KHÔNG. Lạm phát làm môi trường kinh doanh bất ổn, rủi ro cao nên doanh nghiệp có xu hướng HẠN CHẾ đầu tư dài hạn và chuyển sang đầu tư ngắn hạn (đồng thời tốn chi phí điều chỉnh giá và quản lý tiền).",
      source: "Câu 66"
    }
  ],
  questions: [
    {
      id: "c9-q001",
      chapter: 9,
      type: "tf",
      question: "Biện pháp chiến lược để kiềm chế lạm phát là thúc đẩy phát triển hàng hóa và mở rộng lưu thông hàng hóa",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 1",
      explanation: {
        correctReason: "Đúng. Về lâu dài, biện pháp chiến lược (căn bản) để kiềm chế lạm phát là thúc đẩy sản xuất phát triển hàng hóa và mở rộng lưu thông hàng hóa nhằm tăng tổng cung ($AS$) tương xứng với lượng tiền trong lưu thông.",
        wrongReasons: {
          "B": "Thắt chặt tiền tệ/tài khóa chỉ là biện pháp tình thế trong ngắn hạn."
        },
        tip: "Chiến lược (lâu dài) = Tăng sản xuất & lưu thông hàng hóa (Tăng AS)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q002",
      chapter: 9,
      type: "tf",
      question: "Lạm phát cầu kéo xảy ra do những cuộc đấu tranh đòi tăng lương gây ra",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 2",
      explanation: {
        correctReason: "Sai. Lạm phát do các cuộc đấu tranh đòi tăng lương (làm tăng chi phí sản xuất, giảm tổng cung) là lạm phát CHI PHÍ ĐẨY. Lạm phát cầu kéo do tổng cầu tăng vượt quá khả năng sản xuất.",
        wrongReasons: {
          "A": "Nhầm lạm phát chi phí đẩy sang lạm phát cầu kéo."
        },
        tip: "Đòi tăng lương → Chi phí sản xuất tăng → Chi phí đẩy."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q003",
      chapter: 9,
      type: "tf",
      question: "Xét về mặt định lượng, người ta chia lạm phát ra thành lạm phát cân bằng và lạm phát không cân bằng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 3",
      explanation: {
        correctReason: "Sai. Theo giáo trình, phân loại lạm phát cân bằng và không cân bằng là căn cứ về mặt ĐỊNH TÍNH. Căn cứ định lượng gồm: lạm phát vừa phải, lạm phát phi mã và siêu lạm phát.",
        wrongReasons: {
          "A": "Nhầm tiêu chí định tính với tiêu chí định lượng."
        },
        tip: "Định lượng = Con số (vừa phải, phi mã, siêu); Định tính = Cân bằng/không cân bằng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q004",
      chapter: 9,
      type: "tf",
      question: "Lạm phát bất thường xảy ra trong một thời gian tương đối dài với tỷ lệ lạm phát hằng năm khá ổn định và đều đặn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 4",
      explanation: {
        correctReason: "Sai. Lạm phát xảy ra trong thời gian tương đối dài với tỷ lệ hằng năm khá ổn định, đều đặn là lạm phát DỰ ĐOÁN TRƯỚC. Lạm phát bất thường xảy ra đột biến, trước đó chưa xuất hiện.",
        wrongReasons: {
          "A": "Nhầm định nghĩa lạm phát dự đoán trước với lạm phát bất thường."
        },
        tip: "Ổn định, đều đặn, lâu dài = Dự đoán trước; Đột biến = Bất thường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q005",
      chapter: 9,
      type: "tf",
      question: "Lạm phát chi phí đẩy là một hiện tượng tài chính",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 5",
      explanation: {
        correctReason: "Sai. Lạm phát chi phí đẩy bắt nguồn từ sự tăng lên của chi phí sản xuất (tiền lương, giá nguyên liệu, năng lượng...), và theo Friedman lạm phát kéo dài là một hiện tượng TIỀN TỆ (không gọi là 'hiện tượng tài chính').",
        wrongReasons: {
          "A": "Sai thuật ngữ ('hiện tượng tiền tệ' và nguyên nhân chi phí sản xuất)."
        },
        tip: "Lạm phát là hiện tượng TIỀN TỆ, không phải 'hiện tượng tài chính'."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q006",
      chapter: 9,
      type: "tf",
      question: "Lạm phát luôn có ảnh hưởng tiêu cực tới nền kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 6",
      explanation: {
        correctReason: "Sai. Lạm phát vừa phải (vài phần trăm mỗi năm) có thể mang lại tác động tích cực như kích thích sản xuất, đầu tư và giảm thất nghiệp; chỉ lạm phát cao, bất thường mới gây tác động tiêu cực lớn.",
        wrongReasons: {
          "A": "Từ 'luôn' sai vì bỏ qua tác động tích cực của lạm phát vừa phải."
        },
        tip: "Lạm phát vừa phải (1 chữ số thấp) có thể kích thích kinh tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q007",
      chapter: 9,
      type: "tf",
      question: "Chính phủ các nước luôn tìm mọi biện pháp nhằm kiềm chế lạm phát ở mức 0%",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 7",
      explanation: {
        correctReason: "Sai. Các nước thường đặt mục tiêu duy trì lạm phát ở mức thấp và ổn định (ví dụ 2–3% ở các nước phát triển), không phải 0% vì mức 0% dễ rơi vào giảm phát và làm đình trệ tăng trưởng.",
        wrongReasons: {
          "A": "Không quốc gia nào đặt mục tiêu lạm phát bằng 0%."
        },
        tip: "Mục tiêu lạm phát = Thấp và ổn định, KHÔNG phải 0%."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q008",
      chapter: 9,
      type: "tf",
      question: "Lạm phát luôn có nguyên nhân sâu xa từ việc tăng cung ứng tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 8",
      explanation: {
        correctReason: "Đúng. Theo quan điểm của Milton Friedman, lạm phát (giá cả tăng liên tục) ở đâu và bao giờ cũng là một hiện tượng tiền tệ: dù cú sốc ban đầu là gì, lạm phát chỉ kéo dài được khi có sự gia tăng liên tục của cung tiền.",
        wrongReasons: {
          "B": "Trái với mệnh đề kinh điển của Friedman được sử dụng làm nền tảng trong giáo trình."
        },
        tip: "Nguyên nhân sâu xa của lạm phát kéo dài = Tăng cung ứng tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q009",
      chapter: 9,
      type: "tf",
      question: "Thiểu phát là tình trạng nền kinh tế có tỷ lệ lạm phát nhỏ hơn không.",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 9",
      explanation: {
        correctReason: "Sai. Theo giáo trình, thiểu phát (disinflation) là sự sụt giảm của tỷ lệ lạm phát (lạm phát vốn đã thấp lại tiếp tục giảm); còn tình trạng mức giá chung giảm (tỷ lệ lạm phát nhỏ hơn 0) gọi là GIẢM PHÁT (deflation).",
        wrongReasons: {
          "A": "Nhầm giữa thiểu phát (tỷ lệ lạm phát giảm) và giảm phát (lạm phát < 0)."
        },
        tip: "Lạm phát < 0 = Giảm phát; Tỷ lệ lạm phát giảm xuống = Thiểu phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q010",
      chapter: 9,
      type: "tf",
      question: "Phần lớn các quốc gia trên thế giới đều có lạm phát cân bằng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 10",
      explanation: {
        correctReason: "Sai. Theo giáo trình, trong thực tế lạm phát KHÔNG CÂN BẰNG (tỷ lệ lạm phát không tăng tương ứng với thu nhập) mới là loại thường xuyên xảy ra ở phần lớn các quốc gia.",
        wrongReasons: {
          "A": "Lạm phát cân bằng rất hiếm trong thực tế."
        },
        tip: "Thực tế phổ biến = Lạm phát KHÔNG cân bằng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q011",
      chapter: 9,
      type: "tf",
      question: "Tác động tiêu cực của lạm phát dự đoán trước đến nền kinh tế là không lớn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 11",
      explanation: {
        correctReason: "Đúng. Với lạm phát dự đoán trước, người dân và doanh nghiệp đã quen và chủ động thích nghi (điều chỉnh lãi suất danh nghĩa, tiền lương, hợp đồng) nên tác động tiêu cực đến nền kinh tế là không lớn.",
        wrongReasons: {
          "B": "Lạm phát bất thường (không dự đoán trước) mới gây xáo trộn và thiệt hại lớn."
        },
        tip: "Dự đoán trước → đã thích nghi → tác động tiêu cực không lớn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q012",
      chapter: 9,
      type: "tf",
      question: "Lạm phát do cầu kéo xảy ra do tổng cầu dịch sang trái",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 12",
      explanation: {
        correctReason: "Sai. Lạm phát cầu kéo xảy ra do tổng cầu TĂNG, tức đường tổng cầu ($AD$) dịch chuyển sang PHẢI (không phải sang trái).",
        wrongReasons: {
          "A": "Tổng cầu dịch sang trái là tổng cầu giảm, làm giá giảm chứ không gây lạm phát."
        },
        tip: "Cầu kéo = AD tăng = Dịch sang PHẢI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q013",
      chapter: 9,
      type: "tf",
      question: "Lạm phát do chi phí đẩy làm tăng sản lượng của nền kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 13",
      explanation: {
        correctReason: "Sai. Lạm phát chi phí đẩy làm đường tổng cung ngắn hạn ($AS$) dịch sang trái, khiến giá tăng đồng thời sản lượng GIẢM (tình trạng đình lạm).",
        wrongReasons: {
          "A": "Chỉ lạm phát cầu kéo mới đi kèm tăng sản lượng trong ngắn hạn."
        },
        tip: "Chi phí đẩy: P ↑, Y ↓ (đình lạm)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q014",
      chapter: 9,
      type: "tf",
      question: "Khi xảy ra lạm phát, thu nhập của người dân sẽ chuyển sang tay Chính phủ.",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 14",
      explanation: {
        correctReason: "Đúng. Theo giáo trình, lạm phát cao làm Chính phủ được lợi nhờ số thu thuế thu nhập tăng lên (thu nhập danh nghĩa tăng đẩy vào bậc thuế cao hơn), đồng thời việc in tiền tạo ra 'thuế lạm phát' chuyển một phần thu nhập thực tế từ người dân sang Chính phủ.",
        wrongReasons: {
          "B": "Cơ chế thuế thu nhập lũy tiến và thuế lạm phát làm dịch chuyển thu nhập thực sang Chính phủ."
        },
        tip: "Lạm phát → 'Thuế lạm phát' + tăng bậc thuế → thu nhập dân chuyển sang Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q015",
      chapter: 9,
      type: "tf",
      question: "Lạm phát cao làm cho Chính phủ được lợi với những khoản nợ nước ngoài.",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 15",
      explanation: {
        correctReason: "Sai. Lạm phát cao làm đồng nội tệ mất giá và tỷ giá tăng, nên các khoản nợ nước ngoài (tính bằng ngoại tệ) trở nên NẶNG NỀ HƠN (Chính phủ bị thiệt). Chính phủ chỉ được lợi với nợ trong nước bằng nội tệ.",
        wrongReasons: {
          "A": "Nhầm tác động của lạm phát đối với nợ trong nước (nội tệ) sang nợ nước ngoài (ngoại tệ)."
        },
        tip: "Nợ trong nước = Lợi; Nợ nước ngoài (ngoại tệ) = Thiệt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q016",
      chapter: 9,
      type: "tf",
      question: "Để kiểm soát lạm phát bằng chính sách tiền tệ, NHTW sẽ gia tăng việc mua vào các chứng khoán ngắn hạn trên thị trường tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 16",
      explanation: {
        correctReason: "Sai. Để kiểm soát lạm phát, NHTW phải thực hiện CSTT thắt chặt, tức BÁN chứng khoán trên thị trường mở để hút tiền về. Mua chứng khoán sẽ bơm tiền ra và làm lạm phát tăng thêm.",
        wrongReasons: {
          "A": "Mua chứng khoán = CSTT mở rộng (bơm tiền), ngược với mục tiêu chống lạm phát."
        },
        tip: "Chống lạm phát → Thắt chặt → NHTW BÁN chứng khoán hút tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q017",
      chapter: 9,
      type: "mcq",
      question: "Giả sử các yếu tố khác không đổi, khi sản lượng ở mức ............. mức tự nhiên, tiền lương sẽ bắt đầu ............., làm tăng tổng cung ngắn hạn.",
      options: [
        { key: "A", text: "Cao hơn; giảm" },
        { key: "B", text: "Cao hơn; tăng lên" },
        { key: "C", text: "Thấp hơn; giảm" },
        { key: "D", text: "Thấp hơn; tăng lên" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 17",
      explanation: {
        correctReason: "Khi sản lượng THẤP HƠN mức tự nhiên (thất nghiệp cao), áp lực dư thừa lao động làm tiền lương bắt đầu GIẢM, chi phí sản xuất giảm nên tổng cung ngắn hạn tăng (dịch phải), đưa nền kinh tế trở về mức sản lượng tự nhiên.",
        wrongReasons: {
          "A": "Sản lượng cao hơn mức tự nhiên thì thất nghiệp thấp, tiền lương tăng chứ không giảm.",
          "B": "Tiền lương tăng làm tổng cung ngắn hạn GIẢM, không phải tăng.",
          "D": "Sản lượng thấp hơn mức tự nhiên thì tiền lương giảm chứ không tăng."
        },
        tip: "Y < Y* → Thất nghiệp cao → Lương giảm → AS tăng (dịch phải)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q018",
      chapter: 9,
      type: "mcq",
      question: "Sự kết hợp của việc công nhân đòi tăng lương thành công và cam kết của Chính phủ về mức công ăn việc làm cao dẫn tới?",
      options: [
        { key: "A", text: "Lạm phát cầu kéo" },
        { key: "B", text: "Lạm phát do cung kéo" },
        { key: "C", text: "Lạm phát do cú sốc cung" },
        { key: "D", text: "Lạm phát chi phí đẩy" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 18",
      explanation: {
        correctReason: "Công nhân đòi tăng lương thành công (tổng cung giảm, thất nghiệp tăng) kết hợp với cam kết của Chính phủ duy trì việc làm cao (mở rộng tổng cầu để bù lại) tạo thành vòng xoáy Lạm phát chi phí đẩy.",
        wrongReasons: {
          "A": "Lạm phát cầu kéo bắt nguồn từ phía tổng cầu (mở rộng tiền tệ/tài khóa quá mức), không từ đòi tăng lương.",
          "B": "Không phải thuật ngữ chuẩn.",
          "C": "Cú sốc cung đơn lẻ chỉ làm giá tăng một lần; khi kết hợp cam kết việc làm cao của Chính phủ tạo ra lạm phát chi phí đẩy kéo dài (D)."
        },
        tip: "Đòi tăng lương + Cam kết việc làm cao = Lạm phát chi phí đẩy."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q019",
      chapter: 9,
      type: "mcq",
      question: "Nếu như người làm công không tin rằng các nhà tạo lập chính sách không hề nghiêm túc trong vấn đề đẩy lùi lạm phát, họ sẽ có xu hướng đòi tăng lương cao hơn, điều này sẽ làm ............. tổng ............. và dẫn tới tình trạng thất nghiệp hoặc lạm phát hoặc cả hai, với điều kiện tất cả các yếu tố khác không đổi.",
      options: [
        { key: "A", text: "Giảm/ cầu" },
        { key: "B", text: "Tăng/ cầu" },
        { key: "C", text: "Giảm/ cung" },
        { key: "D", text: "Tăng/ cung" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 19",
      explanation: {
        correctReason: "Khi người lao động đòi tăng lương cao hơn, chi phí sản xuất tăng làm tổng CUNG ngắn hạn GIẢM (đường $AS$ dịch trái), dẫn đến thất nghiệp (nếu Chính phủ giữ nguyên $AD$) hoặc lạm phát (nếu Chính phủ mở rộng $AD$), hoặc cả hai.",
        wrongReasons: {
          "A": "Tiền lương tác động trực tiếp vào chi phí sản xuất (tổng cung), không phải giảm tổng cầu.",
          "B": "Tương tự, tác động trực tiếp vào tổng cung.",
          "D": "Tăng lương làm tổng cung GIẢM chứ không tăng."
        },
        tip: "Đòi tăng lương → Chi phí ↑ → Giảm tổng cung."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q020",
      chapter: 9,
      type: "mcq",
      question: "Về mặt lý thuyết, người ta có thể phân biệt lạm phát cầu kéo và lạm phát chi phí đẩy bằng cách so sánh?",
      options: [
        { key: "A", text: "Tốc độ tăng nhanh của giá cả so với lương" },
        { key: "B", text: "Tỷ lệ thất nghiệp thực tế với tỷ lệ thất nghiệp tự nhiên" },
        { key: "C", text: "Thời điểm gia tăng của giá cả so với lương" },
        { key: "D", text: "Nợ chính phủ/ GDP thực tế" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 20",
      explanation: {
        correctReason: "Lạm phát cầu kéo đi kèm tỷ lệ thất nghiệp thực tế THẤP hơn tỷ lệ thất nghiệp tự nhiên ($Y > Y^*$), còn lạm phát chi phí đẩy đi kèm tỷ lệ thất nghiệp thực tế CAO hơn tỷ lệ thất nghiệp tự nhiên ($Y < Y^*$). Do đó về lý thuyết có thể phân biệt bằng cách so sánh tỷ lệ thất nghiệp thực tế với tỷ lệ thất nghiệp tự nhiên.",
        wrongReasons: {
          "A": "Trong thực tế cả giá và lương đều tăng liên tục nên khó phân biệt chỉ bằng tốc độ tăng.",
          "C": "Khó xác định thời điểm nào có trước trong vòng xoáy lương – giá.",
          "D": "Không phải tiêu chí phân biệt hai loại lạm phát này."
        },
        tip: "Phân biệt Cầu kéo vs Chi phí đẩy: So sánh Thất nghiệp thực tế với Thất nghiệp tự nhiên."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q021",
      chapter: 9,
      type: "mcq",
      question: "Lạm phát cầu kéo có thể xảy ra khi?",
      options: [
        { key: "A", text: "Các nhà hoạch định chính sách đặt mục tiêu về tỷ lệ thất nghiệp quá cao" },
        { key: "B", text: "Sự thâm hụt NSNN liên tục được tài trợ bằng việc bán trái phiếu ra công chúng" },
        { key: "C", text: "Sự thâm hụt NSNN liên tục được tài trợ bằng việc bán trái phiếu cho NHTW" },
        { key: "D", text: "Người lao động được trả lương cao hơn" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 21",
      explanation: {
        correctReason: "Thâm hụt NSNN liên tục được tài trợ bằng cách bán trái phiếu cho NHTW (tiền tệ hóa thâm hụt) làm cung tiền tăng liên tục → tổng cầu tăng liên tục → gây lạm phát cầu kéo.",
        wrongReasons: {
          "A": "Đặt mục tiêu thất nghiệp quá THẤP (không phải quá cao) mới dẫn tới mở rộng tiền tệ gây lạm phát cầu kéo.",
          "B": "Bán trái phiếu ra công chúng không làm tăng $MB$ và $MS$.",
          "D": "Trả lương cao hơn liên quan đến lạm phát chi phí đẩy."
        },
        tip: "Bán trái phiếu cho NHTW = In tiền = Cung tiền ↑ liên tục → Lạm phát cầu kéo."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q022",
      chapter: 9,
      type: "mcq",
      question: "Dựa vào phân tích tổng cung và tổng cầu, lạm phát được gây ra bởi?",
      options: [
        { key: "A", text: "Các cú sốc cung" },
        { key: "B", text: "Chính sách tài khóa mở rộng" },
        { key: "C", text: "Chính sách tiền tệ mở rộng" },
        { key: "D", text: "Giá cả tăng" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 22",
      explanation: {
        correctReason: "Theo phân tích $AD–AS$, lạm phát (sự gia tăng liên tục của mức giá) chỉ có thể xảy ra kéo dài khi có CHÍNH SÁCH TIỀN TỆ MỞ RỘNG liên tục (tăng cung tiền liên tục).",
        wrongReasons: {
          "A": "Cú sốc cung đơn lẻ chỉ làm giá tăng một lần, không tạo lạm phát liên tục.",
          "B": "Chính sách tài khóa mở rộng (không có in tiền đi kèm) chỉ làm tổng cầu và giá tăng một lần.",
          "D": "Giá cả tăng là biểu hiện/định nghĩa của lạm phát chứ không phải nguyên nhân."
        },
        tip: "Lạm phát liên tục theo AD–AS = Chính sách tiền tệ mở rộng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q023",
      chapter: 9,
      type: "mcq",
      question: "Với giả định các yếu tố khác không đổi, phân tích tổng cung và tổng cầu cho thấy, sự tăng lên liên tục trong lượng tiền cung ứng sẽ gây ra ............. trong tổng cầu",
      options: [
        { key: "A", text: "Sự gia tăng liên tục" },
        { key: "B", text: "Sự sụt giảm liên tục" },
        { key: "C", text: "Gia tăng trong một thời gian" },
        { key: "D", text: "Sụt giảm trong một thời gian" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 23 (đã gộp Câu 35 trùng lặp)",
      explanation: {
        correctReason: "Sự gia tăng liên tục trong lượng tiền cung ứng làm đường tổng cầu ($AD$) dịch sang phải liên tục, tức gây ra SỰ GIA TĂNG LIÊN TỤC trong tổng cầu.",
        wrongReasons: {
          "B": "Ngược chiều.",
          "C": "Vì cung tiền tăng LIÊN TỤC nên tổng cầu cũng tăng liên tục, không chỉ tăng một thời gian.",
          "D": "Ngược chiều."
        },
        tip: "Cung tiền tăng liên tục → Tổng cầu tăng liên tục → Mức giá tăng liên tục (lạm phát)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q024",
      chapter: 9,
      type: "mcq",
      question: "Phân tích tổng cung và tổng cầu với giả định rằng với các yếu tố không đổi, sự gia tăng liên tục trong cung tiền gây ra",
      options: [
        { key: "A", text: "Mức giá cả tăng, nhưng không có ảnh hưởng lâu dài tới tỷ lệ lạm phát" },
        { key: "B", text: "Mức giá cả giảm xuống" },
        { key: "C", text: "Lạm phát" },
        { key: "D", text: "Sản lượng tăng, mức giá cả và lạm phát giữ nguyên" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 24",
      explanation: {
        correctReason: "Sự gia tăng liên tục trong cung tiền làm tổng cầu dịch phải liên tục và gây ra sự gia tăng liên tục của mức giá chung, tức LẠM PHÁT.",
        wrongReasons: {
          "A": "Đó là kết quả của cú sốc cung hoặc tăng chi tiêu chính phủ một lần, không phải cung tiền tăng liên tục.",
          "B": "Ngược chiều.",
          "D": "Sai vì mức giá và lạm phát tăng."
        },
        tip: "Tăng cung tiền liên tục = Lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q025",
      chapter: 9,
      type: "mcq",
      question: "Phân tích tổng cung và tổng cầu với giả định rằng với các yếu tố không đổi, sự gia tăng trong chi tiêu chính phủ có thể làm tổng cầu ............. và sản lượng .............",
      options: [
        { key: "A", text: "Tăng, giảm" },
        { key: "B", text: "Tăng, tăng" },
        { key: "C", text: "Giảm, giảm" },
        { key: "D", text: "Giảm, tăng" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 25",
      explanation: {
        correctReason: "Vì $AD = C + I + G + NX$, sự gia tăng trong chi tiêu Chính phủ ($G\\uparrow$) làm tổng cầu TĂNG (dịch phải) và trong ngắn hạn làm sản lượng TĂNG.",
        wrongReasons: {
          "A": "Sai vế sau.",
          "C": "Sai cả hai vế.",
          "D": "Sai vế đầu."
        },
        tip: "G ↑ → AD ↑ → Y ↑ (Tăng, tăng)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q026",
      chapter: 9,
      type: "mcq",
      question: "Điều nào sau đây có thể dẫn tới chính sách tiền tệ lạm phát?",
      options: [
        { key: "A", text: "Sự sụt giảm trong giá dầu" },
        { key: "B", text: "Giải quyết mâu thuẫn ở Trung Đông" },
        { key: "C", text: "Sự ban hành hiệp định tự do thương mại với Mexico" },
        { key: "D", text: "Sự gia tăng thất nghiệp" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 26",
      explanation: {
        correctReason: "Sự gia tăng thất nghiệp có thể gây sức ép khiến NHTW theo đuổi mục tiêu việc làm cao bằng cách mở rộng cung tiền quá mức, dẫn tới chính sách tiền tệ lạm phát.",
        wrongReasons: {
          "A": "Giá dầu giảm là cú sốc cung tích cực, giúp giảm áp lực lạm phát.",
          "B": "Ổn định Trung Đông giúp giảm giá năng lượng (cú sốc cung tích cực).",
          "C": "Tự do thương mại giúp giảm chi phí hàng hóa (cú sốc cung tích cực)."
        },
        tip: "Thất nghiệp tăng → áp lực bơm tiền kích thích → CSTT lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q027",
      chapter: 9,
      type: "mcq",
      question: "Phân tích tổng cầu và tổng cung chỉ ra rằng các cú sốc cung tiêu cực làm",
      options: [
        { key: "A", text: "Giảm mức giá, nhưng không làm giảm tỷ lệ lạm phát" },
        { key: "B", text: "Tăng mức giá, nhưng không làm giảm tỷ lệ lạm phát" },
        { key: "C", text: "Tăng trong cả mức giá và tỷ lệ lạm phát" },
        { key: "D", text: "Giảm trong cả mức giá và tỷ lệ lạm phát" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 27",
      explanation: {
        correctReason: "Cú sốc cung tiêu cực làm đường tổng cung ngắn hạn dịch sang trái khiến MỨC GIÁ TĂNG (một lần), nhưng nếu không có sự gia tăng cung tiền đi kèm thì không tạo ra tỷ lệ lạm phát kéo dài (theo đề gốc chọn B).",
        wrongReasons: {
          "A": "Sai vì cú sốc cung tiêu cực làm mức giá TĂNG, không phải giảm.",
          "C": "Không làm tăng tỷ lệ lạm phát kéo dài nếu cung tiền không đổi.",
          "D": "Sai ngược."
        },
        tip: "Cú sốc cung tiêu cực → Tăng mức giá (một lần), không tạo lạm phát lâu dài."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q028",
      chapter: 9,
      type: "mcq",
      question: "Phân tích tổng cung và tổng cầu kết luận rằng sự gia tăng liên tục trong ............. sẽ gây ra sự gia tăng liên tục trong mức giá cả, từ đó gây ra lạm phát",
      options: [
        { key: "A", text: "Cung tiền" },
        { key: "B", text: "Chi tiêu Chính phủ" },
        { key: "C", text: "Lãi suất" },
        { key: "D", text: "Tiêu dùng cá nhân" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 28",
      explanation: {
        correctReason: "Theo mô hình $AD–AS$, chỉ có sự gia tăng liên tục trong CUNG TIỀN mới duy trì được sự gia tăng liên tục của mức giá chung (lạm phát).",
        wrongReasons: {
          "B": "Chi tiêu Chính phủ không thể tăng mãi nếu không có tăng cung tiền.",
          "C": "Tăng lãi suất làm giảm tổng cầu.",
          "D": "Tiêu dùng cá nhân bị giới hạn bởi thu nhập nếu cung tiền không tăng."
        },
        tip: "Gia tăng liên tục trong CUNG TIỀN → Lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q029",
      chapter: 9,
      type: "mcq",
      question: "Giả định rằng nền kinh tế đang ở mức sản lượng tự nhiên. Nếu như không có sự gia tăng của lượng tiền cung ứng và các yếu tố khác không đổi, kết quả của cú sốc cung sẽ là?",
      options: [
        { key: "A", text: "Nền kinh tế quay về trạng thái công ăn việc làm đầy đủ và mức giá ban đầu" },
        { key: "B", text: "Nền kinh tế về trạng thái việc làm đầy đủ và mức giá cao hơn" },
        { key: "C", text: "Nền kinh tế quay về trạng thái công ăn việc làm đầy đủ và mức giá thấp hơn" },
        { key: "D", text: "Tổng sản lượng vượt quá mức sản lượng tự nhiên, nhưng chỉ trong ngắn hạn" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 29",
      explanation: {
        correctReason: "Nếu cung tiền không tăng, sau cú sốc cung tiêu cực thì thất nghiệp cao làm tiền lương giảm xuống, đẩy đường tổng cung ngắn hạn dịch trở lại vị trí cũ → nền kinh tế tự điều chỉnh quay về trạng thái việc làm đầy đủ và mức giá ban đầu.",
        wrongReasons: {
          "B": "Mức giá chỉ cao hơn nếu có CSTT mở rộng (tăng cung tiền).",
          "C": "Đường $AD$ không đổi nên cân bằng dài hạn quay về đúng mức giá ban đầu.",
          "D": "Cú sốc cung tiêu cực làm sản lượng giảm dưới mức tự nhiên, không vượt quá."
        },
        tip: "Cú sốc cung + Cung tiền không đổi → Quay về việc làm đầy đủ & mức giá ban đầu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q030",
      chapter: 9,
      type: "mcq",
      question: "Nếu người lao động tin tưởng rằng Chính phủ sẽ tăng tổng cầu để tránh sự gia tăng thất nghiệp khi người lao động đòi tăng lương, người lao động sẽ không sợ mức thất nghiệp cao hơn và nhu cầu lương của họ sẽ gây ra?",
      options: [
        { key: "A", text: "Lạm phát cầu kéo" },
        { key: "B", text: "Siêu lạm phát" },
        { key: "C", text: "Giảm phát" },
        { key: "D", text: "Lạm phát chi phí đẩy" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 30",
      explanation: {
        correctReason: "Khi tin Chính phủ sẽ mở rộng tổng cầu để tránh thất nghiệp, người lao động liên tục đòi tăng lương cao hơn → chi phí sản xuất tăng và tổng cung dịch trái lặp đi lặp lại → gây ra Lạm phát chi phí đẩy.",
        wrongReasons: {
          "A": "Khởi phát từ đòi tăng lương (chi phí) là chi phí đẩy, không phải cầu kéo.",
          "B": "Không tự động dẫn tới siêu lạm phát (3 chữ số).",
          "C": "Ngược chiều."
        },
        tip: "Đòi tăng lương + Tin Chính phủ sẽ cứu việc làm = Lạm phát chi phí đẩy."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q031",
      chapter: 9,
      type: "mcq",
      question: "Nếu Chính phủ tài trợ chi tiêu bằng cách phát hành các công cụ nợ ra công chúng, cơ sở tiền tệ sẽ ............. và lượng tiền cung ứng sẽ .............",
      options: [
        { key: "A", text: "Tăng, tăng" },
        { key: "B", text: "Tăng, giảm" },
        { key: "C", text: "Giảm, tăng" },
        { key: "D", text: "Không đổi, không đổi" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 31 (đã gộp Câu 43 trùng lặp)",
      explanation: {
        correctReason: "Phát hành công cụ nợ (trái phiếu) ra công chúng chỉ chuyển tiền từ công chúng sang Chính phủ rồi Chính phủ chi tiêu trả lại vào nền kinh tế, nên KHÔNG làm thay đổi cơ sở tiền tệ ($MB$) và KHÔNG làm thay đổi lượng tiền cung ứng ($MS$).",
        wrongReasons: {
          "A": "Chỉ xảy ra khi bán trái phiếu cho NHTW.",
          "B": "Sai cả hai vế.",
          "C": "Sai cả hai vế."
        },
        tip: "Bán trái phiếu ra công chúng → MB không đổi, MS không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q032",
      chapter: 9,
      type: "mcq",
      question: "Nhà kinh tế học Milton Friedman đã phát biểu rằng “Lạm phát ở đâu và bao giờ cũng là một hiện tượng .............”",
      options: [
        { key: "A", text: "Tiền tệ" },
        { key: "B", text: "Chính trị" },
        { key: "C", text: "Ngoại giao" },
        { key: "D", text: "Mang tính ngân sách" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 32",
      explanation: {
        correctReason: "Câu nói nổi tiếng của Milton Friedman: \"Lạm phát ở đâu và bao giờ cũng là một hiện tượng tiền tệ\" (Inflation is always and everywhere a monetary phenomenon).",
        wrongReasons: {
          "B": "Không phải nguyên văn câu nói của Friedman.",
          "C": "Không liên quan.",
          "D": "Không phải nguyên văn câu nói của Friedman."
        },
        tip: "Friedman = Hiện tượng TIỀN TỆ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q033",
      chapter: 9,
      type: "mcq",
      question: "Phương án giải quyết đơn giản nhất để chống lại lạm phát là?",
      options: [
        { key: "A", text: "Giảm sự gia tăng của cung tiền" },
        { key: "B", text: "Giảm số lượng những nhà ngoại giao hoạt động trong bộ máy Nhà nước" },
        { key: "C", text: "Quay trở lại thời kì nền kinh tế hàng đổi hàng" },
        { key: "D", text: "Ngăn cản sự gia tăng về giá cả bằng cách đặt chính sách quản lý giá cả" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 33",
      explanation: {
        correctReason: "Vì lạm phát kéo dài là một hiện tượng tiền tệ (theo Friedman), phương án đơn giản nhất để chống lại lạm phát là GIẢM SỰ GIA TĂNG CỦA CUNG TIỀN.",
        wrongReasons: {
          "B": "Không liên quan.",
          "C": "Phi thực tế và phá hủy hiệu quả nền kinh tế.",
          "D": "Áp giá trần hành chính chỉ gây khan hiếm hàng hóa, không triệt tiêu nguyên nhân tiền tệ."
        },
        tip: "Chống lạm phát đơn giản nhất (Friedman) = Giảm tốc độ tăng cung tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q034",
      chapter: 9,
      type: "mcq",
      question: "Siêu lạm phát Đức năm 1921-1923 là bằng chứng quan trọng giúp ủng hộ quan điểm tỷ lệ gia tăng tiền cao xảy ra khi?",
      options: [
        { key: "A", text: "Chính phủ đặt mục tiêu công ăn việc làm cao" },
        { key: "B", text: "Chính phủ gia tăng cung tiền để tài trợ chi tiêu" },
        { key: "C", text: "Chính phủ tăng thuế để tài trợ chi tiêu" },
        { key: "D", text: "Chính phủ bán trái phiếu ra công chúng" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 34",
      explanation: {
        correctReason: "Siêu lạm phát Đức 1921–1923 là minh chứng lịch sử kinh điển: Chính phủ Đức in tiền (gia tăng cung tiền ồ ạt) để tài trợ chi tiêu/bồi thường chiến phí và thâm hụt ngân sách.",
        wrongReasons: {
          "A": "Không phải nguyên nhân chính của siêu lạm phát Đức 1921–1923.",
          "C": "Tăng thuế không làm tăng cung tiền.",
          "D": "Bán trái phiếu ra công chúng không làm tăng cung tiền."
        },
        tip: "Siêu lạm phát Đức 1921–1923 = In tiền tài trợ chi tiêu Chính phủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q035",
      chapter: 9,
      type: "mcq",
      question: "Đề xuất của Milton Friedman về nguyên nhân của lạm phát cũng ám chỉ một cách giải quyết đơn giản cho vấn đề lạm phát chính là:",
      options: [
        { key: "A", text: "Giảm thâm hụt NSNN" },
        { key: "B", text: "Giới hạn sự ảnh hưởng của các chính sách tài khóa và chính sách tiền tệ" },
        { key: "C", text: "Giới hạn số lượng các nhà ngoại giao" },
        { key: "D", text: "Giảm sự gia tăng trong cung tiền" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 36",
      explanation: {
        correctReason: "Vì Friedman khẳng định lạm phát là hiện tượng tiền tệ, cách giải quyết đơn giản hàm ý trực tiếp từ đề xuất của ông là GIẢM SỰ GIA TĂNG TRONG CUNG TIỀN.",
        wrongReasons: {
          "A": "Giảm thâm hụt chỉ tác động khi thâm hụt được tài trợ bằng in tiền; trực tiếp nhất vẫn là giảm tăng cung tiền.",
          "B": "Không chính xác.",
          "C": "Không liên quan."
        },
        tip: "Friedman → Giải pháp trực tiếp = Giảm sự gia tăng cung tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q036",
      chapter: 9,
      type: "mcq",
      question: "Nhà kinh tế học đề xuất “Lạm phát bao giờ và ở đâu cũng là một hiện tượng tiền tệ” là ai?",
      options: [
        { key: "A", text: "John Maynard Keynes" },
        { key: "B", text: "John R. Hicks" },
        { key: "C", text: "Milton Friedman" },
        { key: "D", text: "Franco Modigliani" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 37",
      explanation: {
        correctReason: "Milton Friedman (nhà kinh tế học đại diện trường phái Trọng tiền) là người đưa ra mệnh đề kinh điển này.",
        wrongReasons: {
          "A": "Keynes gắn với lý thuyết ưa thích thanh khoản và vai trò tổng cầu/tài khóa.",
          "B": "Hicks gắn với mô hình IS–LM.",
          "D": "Modigliani gắn với giả thuyết vòng đời và cấu trúc vốn doanh nghiệp."
        },
        tip: "Lạm phát là hiện tượng tiền tệ = Milton Friedman."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q037",
      chapter: 9,
      type: "mcq",
      question: "Trạng thái gia tăng liên tục trong mức giá được định nghĩa là",
      options: [
        { key: "A", text: "Thiểu phát" },
        { key: "B", text: "Giảm phát" },
        { key: "C", text: "Không có lạm phát" },
        { key: "D", text: "Lạm phát" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 38",
      explanation: {
        correctReason: "Trạng thái mức giá chung gia tăng liên tục theo thời gian được định nghĩa là Lạm phát.",
        wrongReasons: {
          "A": "Thiểu phát là tỷ lệ lạm phát giảm xuống.",
          "B": "Giảm phát là mức giá chung giảm xuống.",
          "C": "Sai nghĩa."
        },
        tip: "Mức giá tăng liên tục = Lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q038",
      chapter: 9,
      type: "mcq",
      question: "Đề xuất của Milton Friedman rằng “Lạm phát ở đâu và bao giờ cũng là một hiện tượng tiền tệ” đúng khi:",
      options: [
        { key: "A", text: "Thâm hụt NSNN không tăng liên tục" },
        { key: "B", text: "Tỷ lệ thất nghiệp không tăng liên tục" },
        { key: "C", text: "Mức giá tăng liên tục" },
        { key: "D", text: "Nước Mỹ không gặp phải nhiều hơn 01 cú sốc cung mỗi 01 thập kì" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 39",
      explanation: {
        correctReason: "Mệnh đề của Friedman đúng khi lạm phát được định nghĩa là tình trạng MỨC GIÁ TĂNG LIÊN TỤC (phân biệt với hiện tượng mức giá tăng một lần do cú sốc cung).",
        wrongReasons: {
          "A": "Không phải điều kiện định nghĩa của mệnh đề Friedman.",
          "B": "Không phải điều kiện định nghĩa.",
          "D": "Không liên quan."
        },
        tip: "Mệnh đề Friedman đúng khi lạm phát = Mức giá tăng LIÊN TỤC."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q039",
      chapter: 9,
      type: "mcq",
      question: "Đề xuất rằng lạm phát là kết quả của sự gia tăng tiền tệ?",
      options: [
        { key: "A", text: "Không được ủng hộ qua nghiên cứu khủng hoảng tại Đức" },
        { key: "B", text: "Chỉ được đồng tình bởi một số nhà khoa học xã hội, sau đó đã bị hầu hết các nhà kinh tế bác bỏ" },
        { key: "C", text: "Được ủng hộ bằng rất nhiều ví dụ từ các cuộc khủng hoảng liên quan tới lạm phát trên toàn thế giới" },
        { key: "D", text: "Được các nhà đối ngoại tạo ra nhằm chỉ ra sự yếu kém trong quản lý tài khóa" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 40",
      explanation: {
        correctReason: "Mệnh đề lạm phát là kết quả của tăng trưởng tiền tệ được ủng hộ mạnh mẽ bởi rất nhiều bằng chứng thực nghiệm từ các cuộc khủng hoảng lạm phát trên toàn thế giới (Đức 1921–1923, các nước Mỹ Latinh...).",
        wrongReasons: {
          "A": "Ngược lại: khủng hoảng Đức 1921–1923 là bằng chứng ủng hộ mạnh nhất.",
          "B": "Ngược lại: được hầu hết các nhà kinh tế đồng ý.",
          "D": "Không đúng sự thật."
        },
        tip: "Mệnh đề tiền tệ về lạm phát được chứng minh qua rất nhiều khủng hoảng lạm phát thế giới."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q040",
      chapter: 9,
      type: "mcq",
      question: "Khi lạm phát được định nghĩa là tình trạng gia tăng liên tục trong mức giá, ............. nhà kinh tế học đồng ý với đề xuất của Milton Friedman rằng lạm phát là hiện tượng tiền tệ",
      options: [
        { key: "A", text: "Không có" },
        { key: "B", text: "Rất ít" },
        { key: "C", text: "Một nửa" },
        { key: "D", text: "Hầu hết" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 41",
      explanation: {
        correctReason: "Khi lạm phát được hiểu là sự gia tăng liên tục của mức giá chung, HẦU HẾT các nhà kinh tế học (kể cả trường phái Keynes lẫn Trọng tiền) đều đồng ý với Friedman rằng lạm phát là một hiện tượng tiền tệ.",
        wrongReasons: {
          "A": "Sai.",
          "B": "Sai.",
          "C": "Sai."
        },
        tip: "Với định nghĩa 'giá tăng liên tục' → HẦU HẾT nhà kinh tế học đồng ý với Friedman."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q041",
      chapter: 9,
      type: "mcq",
      question: "Nói rằng lạm phát là một hiện tượng tiền tệ có thể là để gợi mở câu hỏi nào sau đây?",
      options: [
        { key: "A", text: "Tại sao lại tồn tại chính sách tiền tệ lạm phát?" },
        { key: "B", text: "Tại sao các nhà chính trị lại muốn bầu cử?" },
        { key: "C", text: "Tại sao Fed độc lập?" },
        { key: "D", text: "Tại sao Quỹ dự trữ Liên bang Mỹ lại in nhiều tiền đến thế?" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 42",
      explanation: {
        correctReason: "Nếu lạm phát bắt nguồn từ tăng trưởng cung tiền cao, câu hỏi sâu xa hơn được gợi mở trong kinh tế học là: Tại sao các NHTW/Chính phủ lại theo đuổi chính sách tiền tệ lạm phát (để cung tiền tăng quá mức)?",
        wrongReasons: {
          "B": "Không phải câu hỏi kinh tế học trực tiếp từ mệnh đề trên.",
          "C": "Không phải câu hỏi gợi mở chính.",
          "D": "Quá hẹp vào riêng Fed (câu hỏi mang tính tổng quát cho mọi nền kinh tế là A)."
        },
        tip: "Lạm phát là hiện tượng tiền tệ → Câu hỏi tiếp theo: Tại sao lại tồn tại CSTT lạm phát?"
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q042",
      chapter: 9,
      type: "mcq",
      question: "Khi Chính phủ tài trợ chi tiêu bằng cách bán trái phiếu cho NHTW, lượng tiền cơ sở sẽ ............. và lượng tiền cung ứng sẽ .............",
      options: [
        { key: "A", text: "Tăng, tăng" },
        { key: "B", text: "Tăng, giảm" },
        { key: "C", text: "Giảm, tăng" },
        { key: "D", text: "Không đổi, không đổi" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 44",
      explanation: {
        correctReason: "Khi Chính phủ bán trái phiếu cho NHTW, NHTW mua trái phiếu bằng cách tạo thêm tiền mới (tiền tệ hóa nợ) → lượng tiền cơ sở ($MB$) TĂNG và lượng tiền cung ứng ($MS$) TĂNG.",
        wrongReasons: {
          "B": "Sai vế sau.",
          "C": "Sai vế đầu.",
          "D": "Đó là trường hợp bán trái phiếu ra công chúng."
        },
        tip: "Bán trái phiếu cho NHTW → MB ↑, MS ↑ (Tăng, tăng)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q043",
      chapter: 9,
      type: "mcq",
      question: "Tài trợ chi tiêu Chính phủ bằng thuế sẽ:",
      options: [
        { key: "A", text: "Làm tăng dự trữ và tăng lượng tiền cơ sở" },
        { key: "B", text: "Làm giảm dự trữ và giảm lượng tiền cơ sở" },
        { key: "C", text: "Làm dự trữ tăng, lượng tiền cơ sở giảm" },
        { key: "D", text: "Không có ảnh hưởng ròng tới lượng tiền cơ sở" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 45",
      explanation: {
        correctReason: "Tài trợ chi tiêu Chính phủ bằng thuế chỉ dịch chuyển tiền từ người nộp thuế sang Chính phủ rồi Chính phủ chi trả lại vào nền kinh tế, nên KHÔNG có ảnh hưởng ròng tới lượng tiền cơ sở ($MB$).",
        wrongReasons: {
          "A": "Không tạo thêm tiền cơ sở mới.",
          "B": "Khi Chính phủ chi lại tiền thuế thì dự trữ và $MB$ quay về mức cũ.",
          "C": "Vô lý vì dự trữ là một cấu phần của $MB$."
        },
        tip: "Thuế → Không ảnh hưởng ròng đến MB."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q044",
      chapter: 9,
      type: "mcq",
      question: "Tài trợ chi tiêu Chính phủ bằng cách bán trái phiếu ra công chúng sẽ dẫn tới:",
      options: [
        { key: "A", text: "Tình trạng sụt giảm vĩnh viễn trong cơ sở tiền tệ" },
        { key: "B", text: "Tình trạng gia tăng vĩnh viễn trong cơ sở tiền tệ" },
        { key: "C", text: "Tình trạng gia tăng tạm thời trong cơ sở tiền tệ" },
        { key: "D", text: "Không có ảnh hưởng ròng lên cơ sở tiền tệ" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 46",
      explanation: {
        correctReason: "Bán trái phiếu ra công chúng để tài trợ chi tiêu chỉ chuyển tiền từ công chúng sang Chính phủ rồi đưa trở lại nền kinh tế khi Chính phủ chi tiêu → KHÔNG có ảnh hưởng ròng lên cơ sở tiền tệ ($MB$).",
        wrongReasons: {
          "A": "Sai.",
          "B": "Chỉ xảy ra khi bán trái phiếu cho NHTW.",
          "C": "Sai."
        },
        tip: "Bán trái phiếu ra công chúng = Không ảnh hưởng ròng lên MB."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q045",
      chapter: 9,
      type: "mcq",
      question: "Tài trợ chi tiêu Chính phủ bằng cách phát hành nợ qua việc bán trái phiếu Chính phủ mà sau đó những trái phiếu này sẽ được NHTW mua lại sẽ:",
      options: [
        { key: "A", text: "Tăng cả dự trữ và cơ sở tiền tệ" },
        { key: "B", text: "Giảm cả dự trữ và cơ sở tiền tệ" },
        { key: "C", text: "Tăng dự trữ và giảm cơ sở tiền tệ" },
        { key: "D", text: "Không có ảnh hưởng ròng lên cơ sở tiền tệ" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 47",
      explanation: {
        correctReason: "Khi trái phiếu Chính phủ được NHTW mua lại (tiền tệ hóa nợ), NHTW bơm tiền mới ra hệ thống ngân hàng nên làm TĂNG CẢ DỰ TRỮ VÀ CƠ SỞ TIỀN TỆ ($MB$).",
        wrongReasons: {
          "B": "Ngược chiều.",
          "C": "Dự trữ tăng làm $MB$ tăng (vì $MB = C + R$).",
          "D": "Chỉ đúng nếu công chúng giữ trái phiếu chứ không phải NHTW mua lại."
        },
        tip: "NHTW mua lại trái phiếu Chính phủ = In tiền → Dự trữ ↑ và MB ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q046",
      chapter: 9,
      type: "mcq",
      question: "Chỉ khi thâm hụt NSNN được tài trợ bằng sự tạo tiền, gia tăng trong chi tiêu Chính phủ sẽ dẫn tới ............. trong .............",
      options: [
        { key: "A", text: "Sự sụt giảm, lượng tiền cơ sở" },
        { key: "B", text: "Sự gia tăng, lượng tiền cơ sở" },
        { key: "C", text: "Sự sụt giảm, số nhân tiền tệ" },
        { key: "D", text: "Sự gia tăng, số nhân tiền tệ" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 48",
      explanation: {
        correctReason: "Chỉ khi thâm hụt NSNN được tài trợ bằng tạo tiền (in tiền / bán trái phiếu cho NHTW), gia tăng chi tiêu Chính phủ mới dẫn tới SỰ GIA TĂNG trong LƯỢNG TIỀN CƠ SỞ ($MB$).",
        wrongReasons: {
          "A": "Ngược chiều.",
          "C": "Không tác động trực tiếp vào số nhân tiền.",
          "D": "Không tác động trực tiếp vào số nhân tiền."
        },
        tip: "Tài trợ thâm hụt bằng tạo tiền → Gia tăng lượng tiền cơ sở (MB)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q047",
      chapter: 9,
      type: "mcq",
      question: "Nếu như thâm hụt được tài trợ bởi bán trái phiếu cho ............., lượng tiền cung ứng sẽ ............., làm tăng tổng cầu, dẫn tới gia tăng trong mức giá",
      options: [
        { key: "A", text: "Công chúng, tăng" },
        { key: "B", text: "Công chúng, giảm" },
        { key: "C", text: "NHTW, tăng" },
        { key: "D", text: "NHTW, giảm" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 49",
      explanation: {
        correctReason: "Khi thâm hụt NSNN được tài trợ bằng cách bán trái phiếu cho NHTW, lượng tiền cung ứng ($MS$) sẽ TĂNG, làm tăng tổng cầu ($AD$) và dẫn tới gia tăng mức giá chung.",
        wrongReasons: {
          "A": "Bán trái phiếu cho công chúng không làm tăng cung tiền.",
          "B": "Bán trái phiếu cho công chúng không làm giảm cung tiền ròng.",
          "D": "Bán cho NHTW làm cung tiền TĂNG chứ không giảm."
        },
        tip: "Bán trái phiếu cho NHTW → Cung tiền tăng → Tổng cầu tăng → Giá tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q048",
      chapter: 9,
      type: "mcq",
      question: "Nếu thâm hụt NSNN được tài trợ bằng cách bán trái phiếu cho ............., lượng tiền cung ứng sẽ ............., làm cho tổng cầu .............",
      options: [
        { key: "A", text: "Công chúng, tăng, tăng" },
        { key: "B", text: "Công chúng, giảm, giảm" },
        { key: "C", text: "NHTW, tăng, tăng" },
        { key: "D", text: "NHTW, giảm, giảm" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 50",
      explanation: {
        correctReason: "Bán trái phiếu cho NHTW làm lượng tiền cung ứng TĂNG, từ đó làm cho tổng cầu TĂNG.",
        wrongReasons: {
          "A": "Bán cho công chúng không làm tăng cung tiền.",
          "B": "Sai cả hai vế sau.",
          "D": "Ngược chiều."
        },
        tip: "NHTW, tăng, tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q049",
      chapter: 9,
      type: "mcq",
      question: "Sự giảm nguồn cung nguyên liệu thô làm tăng mức giá được gọi là cú sốc .............",
      options: [
        { key: "A", text: "Cầu tiêu cực" },
        { key: "B", text: "Cầu tích cực" },
        { key: "C", text: "Cung tiêu cực" },
        { key: "D", text: "Cung tích cực" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 51",
      explanation: {
        correctReason: "Giảm nguồn cung nguyên liệu thô làm chi phí đầu vào tăng, tổng cung giảm (dịch trái) và mức giá tăng — đó là cú sốc CUNG TIÊU CỰC.",
        wrongReasons: {
          "A": "Tác động vào phía sản xuất/cung, không phải tổng cầu.",
          "B": "Không phải cú sốc cầu.",
          "D": "Cú sốc cung tích cực làm chi phí giảm và mức giá giảm."
        },
        tip: "Thiếu nguyên liệu thô → Giá tăng, AS giảm = Cú sốc CUNG TIÊU CỰC."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q050",
      chapter: 9,
      type: "mcq",
      question: "Bằng chứng trong các cuộc siêu lạm phát đã chỉ ra rằng:",
      options: [
        { key: "A", text: "Nhu cầu đòi tăng lương chính là nguyên nhân căn bản dẫn tới chính sách tiền tệ lạm phát" },
        { key: "B", text: "Các cú sốc cung là nguyên nhân căn bản dẫn tới chính sách tiền tệ lạm phát" },
        { key: "C", text: "Thâm hụt NSNN quá nhiều là nguyên nhân căn bản dẫn tới chính sách tiền tệ lạm phát" },
        { key: "D", text: "Không có nguồn căn bản nào cho các chính sách tiền tệ lạm phát" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 52",
      explanation: {
        correctReason: "Bằng chứng lịch sử từ các cuộc siêu lạm phát trên thế giới cho thấy THÂM HỤT NSNN QUÁ NHIỀU (buộc Chính phủ phải tài trợ bằng in tiền) là nguyên nhân căn bản dẫn tới chính sách tiền tệ lạm phát.",
        wrongReasons: {
          "A": "Đòi tăng lương không tự gây ra siêu lạm phát 3–4 chữ số.",
          "B": "Cú sốc cung chỉ làm giá tăng một lần.",
          "D": "Sai vì có nguyên nhân rất rõ ràng là thâm hụt NSNN khổng lồ."
        },
        tip: "Siêu lạm phát ↔ Thâm hụt NSNN quá lớn + In tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q051",
      chapter: 9,
      type: "mcq",
      question: "Phân tích về các cuộc siêu lạm phát đã chỉ ra rằng sự tăng nhanh của tiền tệ dẫn tới tình trạng lạm phát là kết quả của:",
      options: [
        { key: "A", text: "Chính phủ tài trợ tình trạng vô cùng thâm hụt bằng cách in tiền" },
        { key: "B", text: "Nỗ lực của NHTW trong việc nâng lãi suất" },
        { key: "C", text: "Nỗ lực của NHTW trong việc nâng tỷ giá hối đoái" },
        { key: "D", text: "Gia tăng thuế" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 53",
      explanation: {
        correctReason: "Tăng trưởng cung tiền cực nhanh trong mọi cuộc siêu lạm phát đều là kết quả của việc Chính phủ tài trợ tình trạng thâm hụt ngân sách khổng lồ bằng cách IN TIỀN.",
        wrongReasons: {
          "B": "Nâng lãi suất là thắt chặt tiền tệ, ngược chiều.",
          "C": "Không phải nguyên nhân gây tăng cung tiền quá mức.",
          "D": "Tăng thuế là thắt chặt tài khóa, không gây tăng cung tiền."
        },
        tip: "Siêu lạm phát = Chính phủ tài trợ thâm hụt khổng lồ bằng IN TIỀN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q052",
      chapter: 9,
      type: "mcq",
      question: "Nếu người lao động yêu cầu và nhận được mức lương thực tế cao hơn (tăng lương thành công), chi phí sản xuất ............. và đường tổng cung ngắn hạn sẽ dịch chuyển .............",
      options: [
        { key: "A", text: "Tăng lên; sang trái" },
        { key: "B", text: "Tăng lên; sang phải" },
        { key: "C", text: "Giảm xuống; sang trái" },
        { key: "D", text: "Giảm xuống; sang phải" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 54",
      explanation: {
        correctReason: "Tăng lương thực tế làm chi phí sản xuất TĂNG LÊN, khiến doanh nghiệp thu hẹp sản xuất và đường tổng cung ngắn hạn ($AS$) dịch chuyển SANG TRÁI.",
        wrongReasons: {
          "B": "Chi phí tăng làm $AS$ dịch sang trái, không phải sang phải.",
          "C": "Lương tăng làm chi phí tăng, không giảm.",
          "D": "Sai cả hai vế."
        },
        tip: "Lương ↑ → Chi phí SX ↑ → AS dịch sang trái."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q053",
      chapter: 9,
      type: "mcq",
      question: "Trong một nền kinh tế, khi lạm phát được dự đoán tăng lên thì:",
      options: [
        { key: "A", text: "Lãi suất danh nghĩa tăng" },
        { key: "B", text: "Lãi suất danh nghĩa giảm" },
        { key: "C", text: "Lãi suất thực tăng" },
        { key: "D", text: "Lãi suất thực giảm" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 55",
      explanation: {
        correctReason: "Theo hiệu ứng Fisher ($i_n = i_r + \\pi^e$), khi lạm phát dự đoán ($\\pi^e$) tăng lên thì LÃI SUẤT DANH NGHĨA TĂNG theo để bù đắp mất giá tiền tệ cho người cho vay.",
        wrongReasons: {
          "B": "Ngược chiều với hiệu ứng Fisher.",
          "C": "Hiệu ứng Fisher phản ánh sự điều chỉnh tăng của lãi suất danh nghĩa, không phải tăng lãi suất thực.",
          "D": "Lãi suất thực chỉ giảm khi lạm phát tăng bất ngờ (chưa dự đoán trước) với lãi suất danh nghĩa cố định."
        },
        tip: "Lạm phát dự đoán ↑ → Lãi suất danh nghĩa ↑ (Hiệu ứng Fisher)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q054",
      chapter: 9,
      type: "mcq",
      question: "Lạm phát phi mã là lạm phát ở mức:",
      options: [
        { key: "A", text: "Nền kinh tế ở mức tiềm năng" },
        { key: "B", text: "Tỷ lệ lạm phát ở mức ba chữ số" },
        { key: "C", text: "Tỷ lệ lạm phát ở mức hai chữ số nhưng dưới mức ba chữ số" },
        { key: "D", text: "Nền kinh tế cân bằng dưới mức tiềm năng" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 56",
      explanation: {
        correctReason: "Theo giáo trình, lạm phát phi mã có tỷ lệ từ 10% đến dưới 100%/năm, tức ở mức HAI CHỮ SỐ nhưng dưới mức ba chữ số.",
        wrongReasons: {
          "A": "Không phải định nghĩa lạm phát phi mã.",
          "B": "Mức ba chữ số trở lên là Siêu lạm phát.",
          "D": "Không phải định nghĩa lạm phát phi mã."
        },
        tip: "1 chữ số = Vừa phải | 2 chữ số = Phi mã | 3 chữ số trở lên = Siêu lạm phát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q055",
      chapter: 9,
      type: "mcq",
      question: "Lạm phát sẽ tác động xấu đến:",
      options: [
        { key: "A", text: "Thu nhập của các NHTM và tổ chức tín dụng" },
        { key: "B", text: "Thu nhập của mọi tầng lớp dân cư" },
        { key: "C", text: "Thu nhập của chuyên gia nước ngoài" },
        { key: "D", text: "Thu nhập cố định của những người làm công" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 57",
      explanation: {
        correctReason: "Lạm phát làm xói mòn nghiêm trọng sức mua thực tế của những người có thu nhập cố định (người làm công ăn lương cố định, người hưởng lương hưu) vì thu nhập danh nghĩa không tăng kịp tốc độ tăng giá.",
        wrongReasons: {
          "A": "NHTM có thể điều chỉnh lãi suất danh nghĩa theo lạm phát.",
          "B": "Không phải 'mọi' tầng lớp đều bị thiệt (vd: người đi vay lãi suất cố định hoặc sở hữu tài sản thực có thể được lợi).",
          "C": "Chuyên gia nước ngoài thường nhận thu nhập bằng ngoại tệ mạnh nên ít bị ảnh hưởng."
        },
        tip: "Nạn nhân chịu tác động xấu nhất của lạm phát = Người có thu nhập cố định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q056",
      chapter: 9,
      type: "mcq",
      question: "Nếu mức giá tăng từ 300 ở năm thứ nhất lên 330 ở năm thứ hai thì tỷ lệ lạm phát từ năm thứ nhất đến năm thứ hai là:",
      options: [
        { key: "A", text: "10%" },
        { key: "B", text: "11%" },
        { key: "C", text: "20%" },
        { key: "D", text: "22%" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 58",
      explanation: {
        correctReason: "Áp dụng công thức tỷ lệ lạm phát:\n$$\\pi = \\frac{330 - 300}{300} \\times 100\\% = \\frac{30}{300} \\times 100\\% = 10\\%$$",
        wrongReasons: {
          "B": "Sai phép chia.",
          "C": "Sai phép chia.",
          "D": "Sai phép chia."
        },
        tip: "Chia cho mức giá năm gốc (300), không chia cho 330."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q057",
      chapter: 9,
      type: "mcq",
      question: "Theo C. Marx, lạm phát là:",
      options: [
        { key: "A", text: "Việc tràn đầy các kênh, các luồng lưu thông tờ giấy bạc thừa, dẫn đến giá cả tăng vọt" },
        { key: "B", text: "Việc tràn đầy các kênh, các luồng lưu thông các chứng khoán ngắn hạn, dẫn đến giá cả tăng vọt" },
        { key: "C", text: "Là hiện tượng tiền tệ, xuất hiện khi cung tiền tăng nhanh hơn sản lượng" },
        { key: "D", text: "Là hiện tượng tài chính, xuất hiện khi cung tiền tăng nhanh hơn cầu tiền" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 59",
      explanation: {
        correctReason: "Theo C. Mác, lạm phát là việc tràn đầy các kênh, các luồng lưu thông những tờ giấy bạc thừa, dẫn đến giá cả tăng vọt.",
        wrongReasons: {
          "B": "Sai đối tượng ('chứng khoán ngắn hạn' thay vì 'tờ giấy bạc thừa').",
          "C": "Là quan điểm kinh tế học hiện đại / Trọng tiền, không phải định nghĩa của C. Mác.",
          "D": "Sai thuật ngữ ('hiện tượng tài chính')."
        },
        tip: "C. Mác = Tràn đầy các kênh lưu thông tờ giấy bạc thừa → giá cả tăng vọt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q058",
      chapter: 9,
      type: "mcq",
      question: "Thiểu phát là",
      options: [
        { key: "A", text: "Tình trạng nền kinh tế có tỷ lệ lạm phát nhỏ hơn không" },
        { key: "B", text: "Sự sụt giảm của tỷ lệ lạm phát" },
        { key: "C", text: "Sự sụt giảm của mức giá chung thời kỳ sau so với thời kỳ trước" },
        { key: "D", text: "Sự gia tăng của mức giá chung thời kỳ sau so với thời kỳ trước" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 60",
      explanation: {
        correctReason: "Theo giáo trình, thiểu phát là sự sụt giảm của tỷ lệ lạm phát (tốc độ tăng giá chậm lại, lạm phát vốn đã thấp lại tiếp tục giảm).",
        wrongReasons: {
          "A": "Tỷ lệ lạm phát nhỏ hơn 0 là Giảm phát.",
          "C": "Sự sụt giảm của mức giá chung là Giảm phát.",
          "D": "Sự gia tăng của mức giá chung là Lạm phát."
        },
        tip: "Thiểu phát = Sụt giảm TỶ LỆ lạm phát; Giảm phát = Sụt giảm MỨC GIÁ chung."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q059",
      chapter: 9,
      type: "mcq",
      question: "Đặc điểm chung của các cuộc siêu lạm phát là:",
      options: [
        { key: "A", text: "Sự gia tăng của sản lượng" },
        { key: "B", text: "Sản lượng sụt giảm mạnh" },
        { key: "C", text: "Sự gia tăng quá mức của cung tiền" },
        { key: "D", text: "Sự gia tăng quá mức của cầu tiền" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 61",
      explanation: {
        correctReason: "Đặc điểm chung nhất của mọi cuộc siêu lạm phát là sự gia tăng quá mức của CUNG TIỀN (thường do Chính phủ in tiền tài trợ thâm hụt ngân sách).",
        wrongReasons: {
          "A": "Siêu lạm phát làm rối loạn sản xuất chứ không tăng sản lượng.",
          "B": "Không phải đặc trưng định nghĩa nguyên nhân tiền tệ chung nhất như C.",
          "D": "Khi siêu lạm phát, người dân né tránh giữ tiền nên cầu tiền thực giảm mạnh."
        },
        tip: "Siêu lạm phát = Gia tăng quá mức của CUNG TIỀN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q060",
      chapter: 9,
      type: "mcq",
      question: "Trong bối cảnh lạm phát phi mã, người dân sẽ:",
      options: [
        { key: "A", text: "Tăng cường sử dụng tiền tệ để làm phương tiện cất giữ giá trị" },
        { key: "B", text: "Tăng đầu tư vào tín phiếu Kho bạc" },
        { key: "C", text: "Giữ lượng tiền tối đa cho các giao dịch trong tương lai" },
        { key: "D", text: "Giữ lượng tiền tối thiểu vừa đủ cho các giao dịch hàng ngày" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 62",
      explanation: {
        correctReason: "Trong lạm phát phi mã (2 chữ số), đồng tiền mất giá rất nhanh nên người dân chỉ giữ LƯỢNG TIỀN TỐI THIỂU vừa đủ cho giao dịch hằng ngày, phần còn lại chuyển sang hàng hóa, vàng, ngoại tệ.",
        wrongReasons: {
          "A": "Ngược lại: tiền mất chức năng cất trữ giá trị.",
          "B": "Tài sản định danh bằng nội tệ bị mất giá nhanh.",
          "C": "Ngược lại: tránh giữ tiền mặt càng nhiều càng tốt."
        },
        tip: "Lạm phát phi mã → Chỉ giữ lượng tiền tối thiểu cho giao dịch hằng ngày."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q061",
      chapter: 9,
      type: "mcq",
      question: "Lạm phát do cầu kéo xảy ra do:",
      options: [
        { key: "A", text: "Nền kinh tế chi tiêu nhiều hơn năng lực sản xuất" },
        { key: "B", text: "Tổng cầu giảm" },
        { key: "C", text: "Xảy ra tình trạng thiếu cầu" },
        { key: "D", text: "Tổng cầu dịch về bên trái" }
      ],
      correct: ["A"],
      source: "Chương 9 (PDF Ch.13) – Câu 63",
      explanation: {
        correctReason: "Lạm phát cầu kéo xảy ra khi tổng cầu (tổng chi tiêu của nền kinh tế) vượt quá năng lực sản xuất (tổng cung tiềm năng), kéo mức giá chung lên cao.",
        wrongReasons: {
          "B": "Tổng cầu giảm làm giá giảm.",
          "C": "Thiếu cầu gây suy thoái/giảm phát.",
          "D": "Tổng cầu dịch trái là tổng cầu giảm."
        },
        tip: "Cầu kéo = Chi tiêu > Năng lực sản xuất (AD dịch phải)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q062",
      chapter: 9,
      type: "mcq",
      question: "Nếu lạm phát xảy ra do chi phí đẩy:",
      options: [
        { key: "A", text: "Tổng cung dịch chuyển xuống dưới và sang bên trái" },
        { key: "B", text: "Tổng cung dịch chuyển lên trên và sang bên trái" },
        { key: "C", text: "Tổng cung dịch chuyển lên trên và sang bên phải" },
        { key: "D", text: "Tổng cung dịch chuyển xuống dưới và sang bên phải" }
      ],
      correct: ["B"],
      source: "Chương 9 (PDF Ch.13) – Câu 64",
      explanation: {
        correctReason: "Lạm phát chi phí đẩy (chi phí đầu vào tăng) làm đường tổng cung ngắn hạn ($AS$) dịch chuyển LÊN TRÊN VÀ SANG BÊN TRÁI (mức giá tăng, sản lượng giảm).",
        wrongReasons: {
          "A": "Dịch xuống dưới là giá giảm, sai chiều.",
          "C": "Dịch sang phải là tổng cung tăng, sai chiều.",
          "D": "Dịch xuống dưới và sang phải là cú sốc cung tích cực."
        },
        tip: "Chi phí đẩy → AS dịch LÊN TRÊN và SANG TRÁI (P ↑, Y ↓)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q063",
      chapter: 9,
      type: "mcq",
      question: "Khi tỷ lệ lạm phát tăng và hợp đồng vay có lãi suất cố định thì:",
      options: [
        { key: "A", text: "Người đi vay sẽ bị thiệt và người cho vay sẽ được lợi" },
        { key: "B", text: "Người đi vay và người cho vay đều được lợi" },
        { key: "C", text: "Người đi vay được lợi và người cho vay bị thiệt" },
        { key: "D", text: "Cả người cho vay và đi vay đều bị thiệt" }
      ],
      correct: ["C"],
      source: "Chương 9 (PDF Ch.13) – Câu 65",
      explanation: {
        correctReason: "Khi lãi suất danh nghĩa cố định mà lạm phát tăng lên, lãi suất thực ($i_r = i_n - \\pi$) giảm xuống nên NGƯỜI ĐI VAY ĐƯỢC LỢI (trả nợ bằng tiền mất giá hơn) còn NGƯỜI CHO VAY BỊ THIỆT.",
        wrongReasons: {
          "A": "Ngược chiều (đây là trường hợp giảm phát / lạm phát giảm mạnh).",
          "B": "Không thể cả hai cùng lợi trong quan hệ chuyển giao giá trị thực này.",
          "D": "Sai vì người đi vay được lợi."
        },
        tip: "Lạm phát tăng + Lãi suất cố định → Người đi vay LỢI, Người cho vay THIỆT."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c9-q064",
      chapter: 9,
      type: "mcq",
      question: "Chọn đáp án sai: Khi xảy ra lạm phát",
      options: [
        { key: "A", text: "Những ngành có giá tăng nhanh sẽ nâng tỷ trọng của ngành trong tổng sản lượng" },
        { key: "B", text: "Doanh nghiệp tốn thêm chi phí điều chỉnh giá" },
        { key: "C", text: "Doanh nghiệp tốn kém cho việc xây dựng kế hoạch quản lý tiền cẩn thận hơn" },
        { key: "D", text: "Doanh nghiệp tăng cường đầu tư vào các dự án dài hạn" }
      ],
      correct: ["D"],
      source: "Chương 9 (PDF Ch.13) – Câu 66",
      explanation: {
        correctReason: "Mệnh đề D SAI: khi xảy ra lạm phát, môi trường kinh doanh bất ổn và rủi ro cao nên doanh nghiệp có xu hướng HẠN CHẾ đầu tư dài hạn, chuyển sang đầu tư ngắn hạn.",
        wrongReasons: {
          "A": "Đúng (biến dạng cơ cấu sản xuất theo giá tương đối).",
          "B": "Đúng (chi phí thực đơn — menu costs).",
          "C": "Đúng (chi phí quản lý tiền mặt — shoe-leather costs)."
        },
        tip: "Lạm phát làm doanh nghiệp SỢ đầu tư dài hạn → D sai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
