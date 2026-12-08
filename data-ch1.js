/**
 * DỮ LIỆU CHƯƠNG 1: TỔNG QUAN TÀI CHÍNH TIỀN TỆ
 * Nguồn: slide lttctt.pdf (Tr. 1–10), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 3),
 *        Chương 1_Tổng quan về tài chính tiền tệ.pdf (63 câu gốc, đã rút gọn Câu 58 trùng Câu 18 Ch.2 -> 62 câu).
 * Biến toàn cục: window.DATA_CH1
 */
window.DATA_CH1 = {
  id: 1,
  name: "Tổng quan tài chính tiền tệ",
  note: "Đã rút gọn Câu 58 bản gốc (trùng nội dung Câu 18 Chương 2). Câu 19 có cờ kiểm tra do khác biệt diễn đạt giữa slide và file đáp án.",
  keywords: [
    "Tiền tệ",
    "Chức năng tiền tệ",
    "Hình thái tiền tệ",
    "Chế độ bản vị tiền tệ",
    "Quy luật Gresham",
    "Bretton Woods",
    "Tiền pháp định",
    "Khối tiền tệ (M1, M2, M3, L)",
    "Tính thanh khoản",
    "Tài chính",
    "Chức năng phân phối",
    "Chức năng giám đốc"
  ],
  theory: [
    {
      id: "c1-t01",
      title: "1.1. Sự ra đời, định nghĩa và bản chất tiền tệ",
      source: "Slide Ch.1 (Tr. 1–2, Slide 3–7) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "classification",
          label: "Sự ra đời của tiền tệ (4 hình thái biểu hiện giá trị trong trao đổi)",
          items: [
            "Hình thái giá trị giản đơn / ngẫu nhiên: trao đổi trực tiếp vật lấy vật (VD: 1 rìu = 20kg thóc).",
            "Hình thái giá trị toàn bộ / mở rộng: 1 hàng hóa biểu hiện giá trị qua nhiều hàng hóa khác (VD: 1 rìu = 20kg thóc, hoặc 10kg ngô, hoặc 23kg bông).",
            "Hình thái giá trị chung: nhiều hàng hóa cùng biểu hiện giá trị qua một vật ngang giá chung.",
            "Hình thái tiền tệ: vật ngang giá chung được cố định ở một hàng hóa đặc biệt (tiền tệ ra đời)."
          ]
        },
        {
          type: "concept",
          label: "Định nghĩa tiền tệ (F.S. Mishkin)",
          content: "Tiền tệ là bất cứ cái gì được chấp nhận chung trong việc thanh toán để nhận hàng hóa, dịch vụ, hoặc trong việc trả nợ."
        },
        {
          type: "characteristics",
          label: "Bản chất / Đặc điểm của tiền tệ",
          items: [
            "Dễ dàng được tiêu chuẩn hóa, xác định giá trị.",
            "Được chấp nhận rộng rãi.",
            "Dễ dàng chia nhỏ.",
            "Dễ vận chuyển, mang theo.",
            "Không bị hư hỏng dễ dàng."
          ]
        },
        {
          type: "formula",
          label: "Số mức giá trong nền kinh tế trao đổi hiện vật (barter)",
          content: "Với $n$ hàng hóa trong nền kinh tế trao đổi trực tiếp bằng hiện vật, số tỷ lệ trao đổi (mức giá) cần tính là: $$\\text{Số mức giá} = \\frac{n(n-1)}{2}$$ Khi có tiền làm đơn vị đo lường giá trị chung, chỉ cần $n$ mức giá."
        }
      ]
    },
    {
      id: "c1-t02",
      title: "1.2. Chức năng của tiền tệ",
      source: "Slide Ch.1 (Tr. 2, Slide 8–9) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "classification",
          label: "Quan điểm của Karl Marx (5 chức năng)",
          items: [
            "Thước đo giá trị",
            "Phương tiện lưu thông",
            "Phương tiện thanh toán",
            "Phương tiện cất trữ",
            "Tiền tệ quốc tế"
          ]
        },
        {
          type: "classification",
          label: "Quan điểm của các nhà kinh tế học hiện đại (3 chức năng)",
          items: [
            "Phương tiện trao đổi (chức năng quan trọng nhất, đặc trưng phân biệt tiền với các tài sản khác, giúp tiết kiệm thời gian và chi phí giao dịch).",
            "Thước đo giá trị (đơn vị đo lường giá trị, giúp giảm số lượng giá cả cần tính toán).",
            "Phương tiện cất trữ (tách rời thời điểm có thu nhập và thời điểm chi tiêu)."
          ]
        }
      ]
    },
    {
      id: "c1-t03",
      title: "1.3. Hình thái tiền tệ và Phân biệt Tiền tệ – Của cải – Thu nhập",
      source: "Slide Ch.1 (Tr. 2–3, Slide 10–14) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "classification",
          label: "Sự phát triển các hình thái tiền tệ",
          items: [
            "Tiền bằng hàng hóa (hiện vật)",
            "Tiền bằng kim loại quý (vàng, bạc)",
            "Tiền giấy",
            "Tiền ghi sổ (séc, tài khoản ngân hàng)",
            "Tiền điện tử (hệ thống chuyển khoản điện tử)"
          ]
        },
        {
          type: "table",
          label: "Phân biệt Tiền tệ, Của cải và Thu nhập",
          headers: ["Khái niệm", "Bản chất theo tài liệu"],
          rows: [
            ["Tiền tệ", "Tài sản có thể sử dụng ngay để tiêu dùng (mua sắm hàng hóa, dịch vụ và thanh toán nợ)."],
            ["Của cải", "Toàn bộ tài sản của một cá nhân (hoặc nền kinh tế) trừ đi các nghĩa vụ nợ của cá nhân (nền kinh tế) đó."],
            ["Thu nhập", "Dòng giá trị kiếm được theo thời gian; có thể biểu hiện dưới dạng tiền bạc hoặc dưới dạng hàng hóa."]
          ]
        }
      ]
    },
    {
      id: "c1-t04",
      title: "1.4. Chế độ tiền tệ và các chế độ bản vị tiền tệ",
      source: "Slide Ch.1 (Tr. 3–8, Slide 15–43) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm chế độ tiền tệ",
          content: "Chế độ tiền tệ là hình thức tổ chức quản lý, lưu thông và sử dụng tiền tệ của một quốc gia được quy định bằng luật pháp."
        },
        {
          type: "characteristics",
          label: "3 yếu tố cấu thành chế độ tiền tệ",
          items: [
            "Đơn vị tiền tệ: mỗi quốc gia có đơn vị tiền tệ riêng được pháp luật quy định.",
            "Bản vị tiền tệ: cơ sở định giá đồng tiền quốc gia.",
            "Hình thức lưu thông / hình thái tiền tệ: tiền giấy, tiền xu, thanh toán điện tử."
          ]
        },
        {
          type: "table",
          label: "6 chế độ bản vị tiền tệ trong lịch sử",
          headers: ["Chế độ bản vị", "Đặc điểm cốt lõi", "Hạn chế / Ghi chú"],
          rows: [
            ["1. Song bản vị (trước TK XIX)", "Dùng 2 kim loại quý (vàng & bạc) định giá đồng tiền; tỷ lệ chuyển đổi quy định chính thức; được đổi vàng/bạc ra tiền và ngược lại.", "Khan hiếm kim loại, đồng xu bị bào mòn, Quy luật Gresham (\"Đồng tiền xấu đuổi đồng tiền tốt\")."],
            ["2. Bản vị tiền vàng (TK XIX–XX)", "Đồng tiền đảm bảo bằng lượng vàng nhất định theo luật (VD: 1 oz vàng = 35 USD); vàng & tiền giấy cùng lưu thông, tự do đổi ra vàng.", "Hạn chế sự năng động của NHTW trong điều tiết cung tiền; bất ổn khi điều chỉnh cán cân thanh toán."],
            ["3. Bản vị vàng thỏi (Anh 1925, Pháp 1928)", "Vẫn dùng vàng làm cơ sở, nhưng vàng đúc thành thỏi để dự trữ và thanh toán quốc tế, không đúc thành tiền lưu thông.", "Tiền giấy chỉ đổi ra vàng khi đủ lượng lớn tương ứng thỏi vàng."],
            ["4. Bản vị vàng hối đoái (Ấn Độ, Đức, Hà Lan)", "Biến thể của bản vị vàng; không được dùng tiền giấy quốc gia đổi trực tiếp ra vàng.", "Phải thông qua ngoại tệ tự do chuyển đổi ra vàng (USD, Pound) đủ lớn (~1 thỏi vàng)."],
            ["5. Bản vị ngoại tệ / Bretton Woods (1944–1971)", "Dùng 1 đồng tiền mạnh (USD, Pound) có khả năng đổi ra vàng làm cơ sở định giá. Gắn với sự ra đời của World Bank và IMF.", "Mỹ bội chi, cạn kiệt dự trữ vàng; năm 1971 Tổng thống Nixon chấm dứt chế độ bản vị vàng."],
            ["6. Bản vị tiền giấy không chuyển đổi ra vàng (Tiền pháp định)", "Không có cơ sở đảm bảo bằng vàng; giá trị thực tế phụ thuộc lượng hàng hóa/dịch vụ mua được.", "Mức giá chung càng cao thì sức mua đồng tiền càng thấp; giúp NHTW dễ điều tiết cung tiền."]
          ]
        }
      ]
    },
    {
      id: "c1-t05",
      title: "1.5. Khối tiền tệ (M1, M2, M3, L)",
      source: "Slide Ch.1 (Tr. 8, Slide 44–48) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "classification",
          label: "Cách đo lường các khối tiền tệ",
          items: [
            "Khối tiền tệ M1: Tiền đang lưu hành (tiền mặt do NHTW phát hành lưu hành ngoài hệ thống ngân hàng) + Tiền gửi không kỳ hạn ở NHTM (tiền gửi có thể phát hành séc).",
            "Khối tiền tệ M2: M1 + Tiền gửi tiết kiệm (không kỳ hạn) ở các NHTM.",
            "Khối tiền tệ M3: M2 + Tiền gửi có kỳ hạn ở các NHTM (chứng chỉ tiền gửi).",
            "Khối tiền tệ L: M3 + Chứng từ có giá có tính lỏng cao (chứng chỉ tiền gửi, thương phiếu, tín phiếu, trái phiếu)."
          ]
        },
        {
          type: "formula",
          label: "So sánh khối lượng và tính thanh khoản",
          content: "Về khối lượng: $$L > M_3 > M_2 > M_1$$ Về tính thanh khoản (tính lỏng): $$M_1 > M_2 > M_3 > L$$"
        }
      ]
    },
    {
      id: "c1-t06",
      title: "1.6. Bản chất của tài chính và Hệ thống tài chính",
      source: "Slide Ch.1 (Tr. 9, Slide 49–52) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm tài chính",
          content: "Tài chính là tổng hợp các mối quan hệ kinh tế biểu hiện dưới hình thái tiền tệ, thông qua quá trình tạo lập và sử dụng các quỹ tiền tệ của các chủ thể trong nền kinh tế."
        },
        {
          type: "concept",
          label: "Bản chất của tài chính (theo Slide)",
          content: "Tài chính là sự vận động tương đối của tiền tệ, với chức năng phương tiện thanh toán và phương tiện tích lũy trong lĩnh vực phân phối, nhằm tạo lập và sử dụng các quỹ tiền tệ trong nền kinh tế."
        },
        {
          type: "concept",
          label: "Hệ thống tài chính",
          content: "Hệ thống tài chính gồm thị trường tài chính, các chủ thể tài chính thực hiện chức năng gắn kết cung – cầu về vốn và cơ sở hạ tầng tài chính."
        }
      ]
    },
    {
      id: "c1-t07",
      title: "1.7. Chức năng của tài chính",
      source: "Slide Ch.1 (Tr. 9–10, Slide 53–60) · Tóm tắt 2023 (Tr. 3)",
      blocks: [
        {
          type: "classification",
          label: "1.7.1. Chức năng phân phối",
          items: [
            "Khái niệm: Nhờ đó các nguồn tài lực đại diện cho bộ phận của cải xã hội được đưa vào các quỹ tiền tệ khác nhau để sử dụng cho mục đích đã định.",
            "Đối tượng phân phối: Các nguồn tài chính (GDP, phần tiết kiệm, tài sản từ nước ngoài chuyển về/ra, tài nguyên).",
            "Chủ thể phân phối: Chủ thể có quyền sở hữu nguồn tài chính; quyền sử dụng nguồn tài chính; quyền lực chính trị; hoặc chịu ràng buộc quan hệ xã hội.",
            "Phân phối lần đầu: Phân phối tổng sản phẩm xã hội cho các chủ thể tham gia sản xuất vật chất và dịch vụ.",
            "Phân phối lại: Tiếp tục phân phối các phần thu nhập cơ bản đã hình thành ở phân phối lần đầu ra phạm vi rộng hơn (cả lĩnh vực không sản xuất).",
            "Kết quả: Hình thành (tạo lập) hoặc sử dụng các quỹ tiền tệ."
          ]
        },
        {
          type: "classification",
          label: "1.7.2. Chức năng giám đốc (giám sát)",
          items: [
            "Khái niệm: Kiểm tra bằng đồng tiền đối với quá trình vận động của các nguồn tài chính để tạo lập và sử dụng các quỹ tiền tệ theo mục đích đã định.",
            "Đối tượng: Quá trình vận động của các nguồn tài chính, quá trình tạo lập và sử dụng các quỹ tiền tệ.",
            "Chủ thể: Chính là các chủ thể phân phối.",
            "Kết quả: Phát hiện các mặt được và chưa được của quá trình phân phối.",
            "Đặc điểm: Là giám đốc sống bằng đồng tiền; mang tính toàn diện, thường xuyên, liên tục và rộng rãi."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c1-fc001",
      chapter: 1,
      front: "Định nghĩa tiền tệ theo F.S. Mishkin?",
      back: "Là bất cứ cái gì được chấp nhận chung trong việc thanh toán để nhận hàng hóa, dịch vụ, hoặc trong việc trả nợ.",
      source: "Slide Ch.1 (Tr. 1, Slide 6)"
    },
    {
      id: "c1-fc002",
      chapter: 1,
      front: "5 đặc điểm bản chất của tiền tệ là gì?",
      back: "1) Dễ tiêu chuẩn hóa, xác định giá trị; 2) Được chấp nhận rộng rãi; 3) Dễ chia nhỏ; 4) Dễ vận chuyển mang theo; 5) Không bị hư hỏng dễ dàng.",
      source: "Slide Ch.1 (Tr. 2, Slide 7)"
    },
    {
      id: "c1-fc003",
      chapter: 1,
      front: "4 hình thái biểu hiện giá trị dẫn tới sự ra đời của tiền tệ?",
      back: "1) Giản đơn/ngẫu nhiên → 2) Toàn bộ/mở rộng → 3) Giá trị chung → 4) Hình thái tiền tệ.",
      source: "Slide Ch.1 (Tr. 1, Slide 3–5)"
    },
    {
      id: "c1-fc004",
      chapter: 1,
      front: "Theo Karl Marx, tiền tệ có mấy chức năng? Kể tên.",
      back: "5 chức năng: Thước đo giá trị, Phương tiện lưu thông, Phương tiện thanh toán, Phương tiện cất trữ, Tiền tệ quốc tế.",
      source: "Slide Ch.1 (Tr. 2, Slide 9)"
    },
    {
      id: "c1-fc005",
      chapter: 1,
      front: "Theo các nhà kinh tế học hiện đại, tiền tệ có mấy chức năng? Chức năng nào quan trọng nhất?",
      back: "3 chức năng: Phương tiện trao đổi (quan trọng nhất, đặc trưng của tiền), Thước đo giá trị, Phương tiện cất trữ.",
      source: "Slide Ch.1 (Tr. 2, Slide 8) · Đáp án Ch.1 Câu 29"
    },
    {
      id: "c1-fc006",
      chapter: 1,
      front: "Trình tự phát triển 5 hình thái tiền tệ?",
      back: "Tiền bằng hàng hóa → Tiền bằng kim loại quý → Tiền giấy → Tiền ghi sổ → Tiền điện tử.",
      source: "Slide Ch.1 (Tr. 2, Slide 10)"
    },
    {
      id: "c1-fc007",
      chapter: 1,
      front: "Phân biệt Tiền tệ và Của cải?",
      back: "Tiền là tài sản dùng ngay để mua sắm và trả nợ. Của cải là toàn bộ tài sản của cá nhân/nền kinh tế trừ đi các nghĩa vụ nợ.",
      source: "Slide Ch.1 (Tr. 2, Slide 12)"
    },
    {
      id: "c1-fc008",
      chapter: 1,
      front: "3 yếu tố cấu thành chế độ tiền tệ là gì?",
      back: "1) Đơn vị tiền tệ; 2) Bản vị tiền tệ (cơ sở định giá đồng tiền); 3) Hình thức lưu thông / hình thái tiền tệ.",
      source: "Slide Ch.1 (Tr. 3, Slide 15)"
    },
    {
      id: "c1-fc009",
      chapter: 1,
      front: "Quy luật Gresham trong chế độ song bản vị phát biểu thế nào?",
      back: "\"Bad money drives good money\" — Đồng tiền xấu đuổi đồng tiền tốt ra khỏi lưu thông.",
      source: "Slide Ch.1 (Tr. 3–4, Slide 18, 22)"
    },
    {
      id: "c1-fc010",
      chapter: 1,
      front: "Điểm khác biệt cốt lõi giữa Bản vị tiền vàng và Bản vị vàng thỏi?",
      back: "Bản vị tiền vàng: vàng đúc thành tiền và lưu thông cùng tiền giấy. Bản vị vàng thỏi: vàng đúc thành thỏi để dự trữ & thanh toán quốc tế, không lưu thông trong nước.",
      source: "Slide Ch.1 (Tr. 5, Slide 27–28)"
    },
    {
      id: "c1-fc011",
      chapter: 1,
      front: "Đặc điểm của chế độ bản vị ngoại tệ (Hệ thống Bretton Woods 1944–1971)?",
      back: "Dùng ngoại tệ mạnh (USD, Pound) có thể đổi ra vàng làm cơ sở định giá; gắn với sự ra đời của WB và IMF; chấm dứt năm 1971 khi Tổng thống Nixon ngừng đổi USD ra vàng.",
      source: "Slide Ch.1 (Tr. 6–7, Slide 31–33)"
    },
    {
      id: "c1-fc012",
      chapter: 1,
      front: "Đặc điểm của chế độ bản vị tiền pháp định (tiền giấy không chuyển đổi ra vàng)?",
      back: "Không có cơ sở đảm bảo bằng vàng; giá trị thực tế phụ thuộc lượng hàng hóa/dịch vụ mua được; mức giá tăng thì sức mua giảm; dễ điều tiết cung tiền.",
      source: "Slide Ch.1 (Tr. 7, Slide 41)"
    },
    {
      id: "c1-fc013",
      chapter: 1,
      front: "Công thức số mức giá trong nền kinh tế trao đổi hiện vật có $n$ hàng hóa?",
      back: "$$\\frac{n(n-1)}{2}$$ Ví dụ: với $n = 10$ hàng hóa cần $\\frac{10 \\times 9}{2} = 45$ mức giá.",
      source: "Đáp án Ch.1 Câu 22, Câu 54"
    },
    {
      id: "c1-fc014",
      chapter: 1,
      front: "Khối tiền tệ $M_1$ bao gồm những gì?",
      back: "Tiền đang lưu hành (tiền mặt ngoài hệ thống ngân hàng) + Tiền gửi không kỳ hạn ở NHTM (tiền gửi có thể phát hành séc).",
      source: "Slide Ch.1 (Tr. 8, Slide 45)"
    },
    {
      id: "c1-fc015",
      chapter: 1,
      front: "Cấu tạo các khối tiền $M_2$, $M_3$ và $L$?",
      back: "$M_2 = M_1 +$ tiền gửi tiết kiệm (không kỳ hạn); $M_3 = M_2 +$ tiền gửi có kỳ hạn; $L = M_3 +$ chứng từ có giá tính lỏng cao (CDs, thương phiếu, tín phiếu, trái phiếu).",
      source: "Slide Ch.1 (Tr. 8, Slide 46–48) · Tóm tắt 2023 (Tr. 3)"
    },
    {
      id: "c1-fc016",
      chapter: 1,
      front: "So sánh khối lượng và tính thanh khoản của $M_1, M_2, M_3, L$?",
      back: "Khối lượng: $L > M_3 > M_2 > M_1$. Tính thanh khoản: $M_1 > M_2 > M_3 > L$.",
      source: "Tóm tắt 2023 (Tr. 3)"
    },
    {
      id: "c1-fc017",
      chapter: 1,
      front: "Khái niệm Tài chính là gì?",
      back: "Là tổng hợp các mối quan hệ kinh tế biểu hiện dưới hình thái tiền tệ, thông qua quá trình tạo lập và sử dụng các quỹ tiền tệ của các chủ thể trong nền kinh tế.",
      source: "Slide Ch.1 (Tr. 9, Slide 49)"
    },
    {
      id: "c1-fc018",
      chapter: 1,
      front: "Tài chính có mấy chức năng? Kể tên.",
      back: "2 chức năng: Chức năng phân phối và Chức năng giám đốc (giám sát).",
      source: "Slide Ch.1 (Tr. 9–10) · Tóm tắt 2023 (Tr. 3)"
    },
    {
      id: "c1-fc019",
      chapter: 1,
      front: "Phân biệt Phân phối lần đầu và Phân phối lại của tài chính?",
      back: "Phân phối lần đầu: phân phối tổng sản phẩm xã hội cho chủ thể tham gia sản xuất vật chất & dịch vụ. Phân phối lại: tiếp tục phân phối các thu nhập cơ bản ra phạm vi rộng hơn (gồm cả lĩnh vực không sản xuất).",
      source: "Slide Ch.1 (Tr. 10, Slide 56)"
    },
    {
      id: "c1-fc020",
      chapter: 1,
      front: "Đối tượng và đặc điểm của chức năng giám đốc tài chính?",
      back: "Đối tượng: quá trình vận động của các nguồn tài chính (tạo lập và sử dụng quỹ tiền tệ). Đặc điểm: giám đốc sống bằng đồng tiền; toàn diện, thường xuyên, liên tục và rộng rãi.",
      source: "Slide Ch.1 (Tr. 10, Slide 58–60)"
    }
  ],
  questions: [
    {
      id: "c1-q001",
      chapter: 1,
      type: "tf",
      question: "Hai phạm trù \"tiền tệ\" và \"tài chính\" là giống nhau vì cùng đề cập đến tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 1 (Tr. 1)",
      explanation: {
        correctReason: "Tiền tệ là vật ngang giá chung làm phương tiện trao đổi, đo lường giá trị...; còn tài chính là hệ thống các quan hệ phân phối dưới hình thức giá trị gắn với việc tạo lập và sử dụng các quỹ tiền tệ. Tài chính có sử dụng tiền nhưng không đồng nhất với tiền tệ.",
        wrongReasons: {
          A: "Sai vì tuy cùng liên quan đến tiền nhưng tiền tệ là một loại tài sản/phương tiện, còn tài chính là các mối quan hệ kinh tế trong quá trình tạo lập và sử dụng quỹ tiền tệ."
        },
        tip: "Nhớ ngắn: Tiền tệ = công cụ/vật ngang giá; Tài chính = quan hệ phân phối quỹ tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q002",
      chapter: 1,
      type: "tf",
      question: "Tiền mặt thường là loại tài sản được ưa chuộng do nó có tính thanh khoản thấp nhất",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 2 (Tr. 1)",
      explanation: {
        correctReason: "Tiền mặt được ưa chuộng chính vì có tính thanh khoản CAO nhất: nó là phương tiện thanh toán trực tiếp, không mất chi phí và thời gian chuyển đổi.",
        wrongReasons: {
          A: "Sai ở từ \"thấp nhất\" — tiền mặt có tính thanh khoản cao nhất trong mọi loại tài sản."
        },
        tip: "Thanh khoản = mức độ dễ chuyển thành tiền mặt → bản thân tiền mặt có thanh khoản cao nhất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q003",
      chapter: 1,
      type: "tf",
      question: "Trong các khối tiền tệ, khối tiền tệ $M_1$ bao gồm các phương tiện thanh toán có tính thanh khoản cao nhất",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 3 (Tr. 1)",
      explanation: {
        correctReason: "$M_1$ (tiền giao dịch) gồm tiền mặt lưu hành ngoài hệ thống ngân hàng và tiền gửi không kỳ hạn/tiền gửi có thể phát séc — những phương tiện có thể dùng ngay để thanh toán, nên có tính thanh khoản cao nhất trong các khối tiền.",
        wrongReasons: {
          B: "Sai vì theo thứ tự thanh khoản $M_1 > M_2 > M_3 > L$, $M_1$ đứng đầu."
        },
        tip: "M1 nhỏ nhất về khối lượng nhưng cao nhất về tính thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q004",
      chapter: 1,
      type: "tf",
      question: "Chế độ tiền tệ và khối tiền tệ là các phạm trù khác nhau có liên quan đến tiền tệ",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 4 (Tr. 1)",
      explanation: {
        correctReason: "Chế độ tiền tệ là hình thức tổ chức lưu thông tiền tệ của một quốc gia được pháp luật quy định; khối tiền tệ là các nhóm phương tiện thanh toán dùng để đo lường tiền cung ứng. Hai phạm trù khác nhau nhưng đều liên quan đến tiền tệ.",
        wrongReasons: {
          B: "Sai vì nhận định trong đề là hoàn toàn chính xác."
        },
        tip: "Chế độ = luật lệ tổ chức; Khối tiền = thước đo lượng tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q005",
      chapter: 1,
      type: "tf",
      question: "Trong chế độ tiền pháp định, giá trị của tiền luôn được đảm bảo bằng giá trị của vàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 5 (Tr. 1)",
      explanation: {
        correctReason: "Trong chế độ tiền pháp định (tiền giấy bất khả hoán), tiền không được bảo đảm bằng vàng và không đổi được ra vàng; giá trị của tiền dựa trên sự tín nhiệm và quy định pháp luật của Nhà nước.",
        wrongReasons: {
          A: "Sai vì đảm bảo bằng vàng là đặc điểm của chế độ bản vị vàng, không phải tiền pháp định."
        },
        tip: "Pháp định = dựa vào pháp luật & sức mua hàng hóa, KHÔNG gắn với vàng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q006",
      chapter: 1,
      type: "tf",
      question: "Chế độ tiền tệ là không quan trọng vì nó phụ thuộc vào mỗi quốc gia",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 6 (Tr. 1)",
      explanation: {
        correctReason: "Chế độ tiền tệ quy định đơn vị tiền tệ, bản vị, cách thức phát hành và lưu thông tiền nên ảnh hưởng trực tiếp đến sự ổn định tiền tệ và nền kinh tế; việc mỗi quốc gia có chế độ riêng không làm giảm tầm quan trọng của nó.",
        wrongReasons: {
          A: "Sai vì chế độ tiền tệ có vai trò cực kỳ quan trọng đối với ổn định vĩ mô của mỗi quốc gia."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q007",
      chapter: 1,
      type: "tf",
      question: "Lạm phát là hiện tượng mức giá cả giảm xuống và giá trị của tiền tăng lên",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 7 (Tr. 1)",
      explanation: {
        correctReason: "Lạm phát là hiện tượng mức giá chung tăng lên liên tục, kéo theo giá trị (sức mua) của tiền giảm xuống; trường hợp mô tả trong câu là giảm phát.",
        wrongReasons: {
          A: "Sai vì đề đã đảo ngược định nghĩa: giá giảm & giá trị tiền tăng là giảm phát, không phải lạm phát."
        },
        tip: "Lạm phát: Giá ↑ → Sức mua tiền ↓. Giảm phát: Giá ↓ → Sức mua tiền ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q008",
      chapter: 1,
      type: "tf",
      question: "Trong chế độ bản vị tiền vàng, NHTW hoàn toàn có quyền ấn định lượng tiền cung ứng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 8 (Tr. 1)",
      explanation: {
        correctReason: "Trong bản vị tiền vàng, lượng tiền lưu thông gắn với lượng vàng dự trữ và được điều tiết tự phát (tiền vàng tự do đúc, tự do cất trữ), NHTW không thể tùy ý ấn định lượng tiền cung ứng.",
        wrongReasons: {
          A: "Sai vì việc phát hành tiền bị ràng buộc chặt bởi lượng vàng dự trữ."
        },
        tip: "Bản vị vàng → NHTW bị hạn chế sự năng động trong điều tiết cung tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q009",
      chapter: 1,
      type: "tf",
      question: "Trong chế độ bản vị tiền vàng, hiện tượng lạm phát tiền giấy không xảy ra",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 9 (Tr. 2)",
      explanation: {
        correctReason: "Trong bản vị tiền vàng, tiền giấy được tự do đổi ra vàng theo giá cố định và tiền vàng tự do lưu thông, nên tiền giấy không thể phát hành quá mức, không xảy ra lạm phát tiền giấy.",
        wrongReasons: {
          B: "Sai vì cơ chế tự do chuyển đổi ra vàng ngăn chặn việc in tiền giấy vượt quá lượng vàng bảo đảm."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q010",
      chapter: 1,
      type: "tf",
      question: "Trong chế độ bản vị vàng thỏi, vàng và tiền giấy đều được tự do lưu hành và chuyển đổi qua lại",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 10 (Tr. 2)",
      explanation: {
        correctReason: "Trong bản vị vàng thỏi, vàng không còn lưu thông; chỉ có tiền giấy lưu hành và tiền giấy chỉ được đổi ra vàng thỏi khi đạt một số lượng lớn nhất định.",
        wrongReasons: {
          A: "Sai vì đặc điểm \"vàng và tiền giấy cùng tự do lưu hành và chuyển đổi\" thuộc về chế độ bản vị tiền vàng."
        },
        tip: "Vàng thỏi = vàng đúc thỏi để cất trữ/thanh toán quốc tế, KHÔNG lưu thông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q011",
      chapter: 1,
      type: "tf",
      question: "Trong các chức năng của tiền, chức năng đo lường giá trị là chức năng quan trọng nhất vì giúp tiết kiệm thời gian và chi phí giao dịch",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 11 (Tr. 2)",
      explanation: {
        correctReason: "Theo các nhà kinh tế hiện đại, chức năng quan trọng nhất là phương tiện trao đổi (chính chức năng này giúp tiết kiệm thời gian và chi phí giao dịch so với trao đổi hiện vật). Chức năng đo lường giá trị chủ yếu giúp giảm số lượng giá cả cần tính toán.",
        wrongReasons: {
          A: "Sai vì nhầm vai trò quan trọng nhất của \"phương tiện trao đổi\" sang \"đo lường giá trị\"."
        },
        tip: "Quan trọng nhất = Phương tiện trao đổi; Giảm số mức giá = Đo lường giá trị."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q012",
      chapter: 1,
      type: "tf",
      question: "Khối tiền tệ quyết định cách thức tổ chức, lưu thông và sử dụng tiền của một quốc gia được quy định trong luật pháp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 12 (Tr. 2)",
      explanation: {
        correctReason: "Cách thức tổ chức, lưu thông và sử dụng tiền của một quốc gia được pháp luật quy định là khái niệm \"chế độ tiền tệ\", không phải \"khối tiền tệ\".",
        wrongReasons: {
          A: "Sai vì đã đánh tráo khái niệm \"chế độ tiền tệ\" thành \"khối tiền tệ\"."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q013",
      chapter: 1,
      type: "tf",
      question: "Ưu điểm của tiền giấy so với tiền bằng hàng hóa là nó được chấp nhận rộng rãi hơn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 13 (Tr. 2)",
      explanation: {
        correctReason: "Ưu điểm của tiền giấy là chi phí sản xuất thấp, gọn nhẹ, dễ vận chuyển, dễ chia nhỏ. Tiền giấy được chấp nhận là nhờ pháp luật và lòng tin, chứ không phải vì được chấp nhận rộng rãi hơn tiền hàng hóa.",
        wrongReasons: {
          A: "Sai vì bản thân tiền hàng hóa (như vàng, bạc) có giá trị nội tại nên cũng được chấp nhận rất rộng rãi, thậm chí vượt biên giới."
        },
        tip: "Ưu điểm nổi bật của tiền giấy: rẻ (tiết kiệm chi phí lưu thông), nhẹ, dễ chia nhỏ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q014",
      chapter: 1,
      type: "tf",
      question: "Khi thực hiện chức năng phương tiện đo lường giá trị, tiền tệ giúp tiết kiệm chi phí cho nền kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 14 (Tr. 2)",
      explanation: {
        correctReason: "Khi có đơn vị đo lường giá trị chung, mọi hàng hóa chỉ cần một mức giá bằng tiền (thay vì $n(n-1)/2$ tỷ lệ trao đổi), giúp giảm chi phí thông tin, chi phí giao dịch cho nền kinh tế.",
        wrongReasons: {
          B: "Sai vì giảm số mức giá cần niêm yết giúp tiết kiệm đáng kể chi phí thông tin và giao dịch."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q015",
      chapter: 1,
      type: "tf",
      question: "Người ta vẫn nắm giữ tiền trong điều kiện lạm phát cao vì tiền có thể tách rời thời gian có thu nhập và thời gian sử dụng thu nhập",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 15 (Tr. 2)",
      explanation: {
        correctReason: "Khi lạm phát cao, tiền là phương tiện cất trữ giá trị kém. Người ta vẫn giữ tiền vì tiền có tính thanh khoản cao nhất (phục vụ chức năng phương tiện trao đổi), chứ không phải vì chức năng cất trữ (tách rời thời gian có và sử dụng thu nhập).",
        wrongReasons: {
          A: "Sai vì lý do \"tách rời thời gian có thu nhập và sử dụng thu nhập\" là chức năng cất trữ giá trị — chức năng bị suy giảm mạnh khi lạm phát cao."
        },
        tip: "Lạm phát cao vẫn giữ tiền → vì THANH KHOẢN CAO NHẤT (xem thêm Câu 37)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q016",
      chapter: 1,
      type: "tf",
      question: "Việt Nam đang sử dụng chế độ bản vị tiền pháp định",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 16 (Tr. 2)",
      explanation: {
        correctReason: "Việt Nam (như hầu hết các nước hiện nay) sử dụng chế độ tiền pháp định: Đồng Việt Nam do NHNN phát hành, không bảo đảm và không chuyển đổi ra vàng.",
        wrongReasons: {
          B: "Sai vì hiện nay hầu hết các quốc gia trên thế giới, bao gồm Việt Nam, đều dùng tiền pháp định."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q017",
      chapter: 1,
      type: "tf",
      question: "Sự giống nhau của chế độ bản vị tiền vàng và chế độ bản vị vàng thỏi là vàng và tiền giấy cùng được sử dụng trong lưu thông",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 17 (Tr. 2)",
      explanation: {
        correctReason: "Trong bản vị vàng thỏi, vàng không còn được sử dụng trong lưu thông mà chỉ có tiền giấy; vàng và tiền giấy cùng lưu thông là đặc điểm của bản vị tiền vàng.",
        wrongReasons: {
          A: "Sai vì đây là điểm KHÁC nhau, không phải điểm giống nhau giữa hai chế độ."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q018",
      chapter: 1,
      type: "tf",
      question: "Các khối tiền tệ sẽ thay đổi khi có người sử dụng tài khoản tiền gửi thanh toán của họ để mua hàng hóa bằng hình thức chuyển khoản cho người bán",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 18 (Tr. 3)",
      explanation: {
        correctReason: "Khi người mua chuyển khoản từ tài khoản tiền gửi thanh toán của mình sang tài khoản của người bán, tiền gửi chỉ chuyển từ người này sang người khác; tổng tiền gửi và do đó $M_1, M_2$ không thay đổi.",
        wrongReasons: {
          A: "Sai vì giao dịch chỉ thay đổi chủ sở hữu của khoản tiền gửi không kỳ hạn, không làm thay đổi tổng lượng tiền trong các khối tiền."
        },
        tip: "Chuyển khoản giữa 2 tài khoản thanh toán → tổng $M_1, M_2$ KHÔNG ĐỔI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q019",
      chapter: 1,
      type: "tf",
      question: "Tài chính là sự vận động của tiền tệ với chức năng phương tiện thanh toán và phương tiện tích lũy",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 19 (Tr. 3)",
      explanation: {
        correctReason: "Theo file đáp án: Phương tiện thanh toán và phương tiện tích lũy là các chức năng của tiền tệ. Tài chính là quá trình phân phối các nguồn tài chính gắn với việc tạo lập và sử dụng các quỹ tiền tệ; chức năng của tài chính là phân phối và giám đốc.",
        wrongReasons: {
          A: "Theo file đáp án, nhận định này thiếu vế bản chất \"trong lĩnh vực phân phối, nhằm tạo lập và sử dụng các quỹ tiền tệ\" nên bị coi là Sai."
        },
        tip: "Cẩn thận câu này khi thi: File đáp án chọn B (Sai) vì câu dẫn thiếu vế \"trong lĩnh vực phân phối, nhằm tạo lập và sử dụng quỹ tiền tệ\" so với Slide 50."
      },
      explanationSource: "AI soạn",
      flagCheck: true,
      flagNote: "⚠ Cần kiểm tra: Slide Tr. 9 (Slide 50) ghi 'Tài chính là sự vận động tương đối của tiền tệ, với chức năng phương tiện thanh toán và phương tiện tích lũy trong lĩnh vực phân phối, nhằm tạo lập và sử dụng các quỹ tiền tệ', trong khi file đáp án chọn B (Sai). Giữ đáp án B theo file đáp án gốc."
    },
    {
      id: "c1-q020",
      chapter: 1,
      type: "tf",
      question: "Đối tượng giám sát của tài chính là các chủ thể của mối quan hệ kinh tế",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 20 (Tr. 3)",
      explanation: {
        correctReason: "Đối tượng của chức năng giám đốc tài chính là quá trình vận động của các nguồn tài chính (quá trình tạo lập và sử dụng các quỹ tiền tệ), chứ không phải bản thân các chủ thể của quan hệ kinh tế.",
        wrongReasons: {
          A: "Sai vì các chủ thể là \"chủ thể giám đốc\", còn \"đối tượng\" là quá trình vận động của các nguồn tài chính."
        },
        tip: "Đối tượng giám đốc = quá trình vận động nguồn tài chính; Chủ thể = các chủ thể phân phối."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q021",
      chapter: 1,
      type: "mcq",
      question: "Mức độ thanh khoản của một tài sản được xác định bởi:",
      options: [
        { key: "A", text: "Chi phí thời gian để chuyển tài sản đó thành tiền mặt" },
        { key: "B", text: "Chi phí tài chính để chuyển tài sản đó thành tiền mặt" },
        { key: "C", text: "Khả năng tài sản có thể được bán một cách dễ dàng với giá thị trường" },
        { key: "D", text: "Cả A và B" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 21 (Tr. 3)",
      explanation: {
        correctReason: "Tính thanh khoản (tính lỏng) phản ánh mức độ dễ hay khó khi chuyển đổi tài sản thành tiền mặt. Mức độ đó được đo bằng chi phí thời gian và chi phí tài chính (phí giao dịch, mất giá khi bán gấp) để chuyển tài sản thành tiền: chi phí càng thấp, thanh khoản càng cao.",
        wrongReasons: {
          A: "Chưa đủ vì mới xét chi phí thời gian, thiếu chi phí tài chính.",
          B: "Chưa đủ vì mới xét chi phí tài chính, thiếu chi phí thời gian.",
          C: "Chỉ là một biểu hiện của việc chi phí chuyển đổi thấp, không đầy đủ bằng cả hai tiêu chí đo lường ở A và B."
        },
        tip: "Thanh khoản đo bằng 2 chi phí: Thời gian + Tài chính."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q022",
      chapter: 1,
      type: "mcq",
      question: "Khi có nhiều loại hàng hóa trong một nền kinh tế trao đổi bằng hiện vật (barter system), thì:",
      options: [
        { key: "A", text: "Chi phí giao dịch được giảm thiểu" },
        { key: "B", text: "Có nhiều mức giá khác nhau cho mỗi loại hàng hóa" },
        { key: "C", text: "Chỉ có một phương tiện lưu trữ giá trị duy nhất" },
        { key: "D", text: "Việc trao đổi dịch vụ là không thể" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 22 (Tr. 3)",
      explanation: {
        correctReason: "Trong nền kinh tế hiện vật không có thước đo chung, mỗi hàng hóa phải có nhiều mức giá tính theo từng hàng hóa khác; với $n$ hàng hóa cần $n(n-1)/2$ tỷ lệ trao đổi.",
        wrongReasons: {
          A: "Sai vì trao đổi hiện vật làm chi phí giao dịch rất cao (phải tìm sự trùng khớp kép về nhu cầu).",
          C: "Sai vì mọi hàng hóa bền đều có thể dùng để cất trữ, không có một phương tiện duy nhất.",
          D: "Sai vì vẫn có thể trao đổi dịch vụ lấy hàng hóa hoặc dịch vụ khác, chỉ là khó khăn hơn."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q023",
      chapter: 1,
      type: "mcq",
      question: "Cho các tài sản sau đây: (1) Tiền mặt; (2) Cổ phiếu; (3) Tài khoản tiền gửi tiết kiệm; (4) Ngôi nhà cấp bốn. Trật tự sắp xếp theo mức độ thanh khoản giảm dần của các tài sản đó là:",
      options: [
        { key: "A", text: "1-4-3-2" },
        { key: "B", text: "4-3-1-2" },
        { key: "C", text: "2-1-4-3" },
        { key: "D", text: "Không có câu nào ở trên là đúng" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 23 (Tr. 3)",
      explanation: {
        correctReason: "Thứ tự đúng theo thanh khoản giảm dần là: tiền mặt (1) – tiền gửi tiết kiệm (3) – cổ phiếu (2) – ngôi nhà (4), tức 1-3-2-4, không trùng phương án nào.",
        wrongReasons: {
          A: "Sai vì xếp ngôi nhà (4) thanh khoản cao hơn tiền gửi tiết kiệm (3) và cổ phiếu (2).",
          B: "Sai vì xếp ngôi nhà (4) có thanh khoản cao nhất.",
          C: "Sai vì xếp cổ phiếu (2) có thanh khoản cao hơn tiền mặt (1)."
        },
        tip: "Thanh khoản giảm dần: Tiền mặt > Tiền gửi > Chứng khoán (cổ phiếu) > Bất động sản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q024",
      chapter: 1,
      type: "mcq",
      question: "Mức cung tiền tệ thực hiện chức năng làm phương tiện trao đổi tốt nhất là:",
      options: [
        { key: "A", text: "$M_1$" },
        { key: "B", text: "$M_2$" },
        { key: "C", text: "$M_3$" },
        { key: "D", text: "Không có phương án nào đúng" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 24 (Tr. 3)",
      explanation: {
        correctReason: "$M_1$ gồm tiền mặt và tiền gửi có thể phát séc — những thứ trực tiếp dùng để thanh toán, nên thực hiện tốt nhất chức năng phương tiện trao đổi.",
        wrongReasons: {
          B: "Sai vì $M_2$ chứa thêm tiền gửi tiết kiệm phải chuyển đổi mới thanh toán được.",
          C: "Sai vì $M_3$ chứa thêm tiền gửi có kỳ hạn, tính thanh khoản còn thấp hơn $M_2$.",
          D: "Sai vì phương án A đã chính xác."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q025",
      chapter: 1,
      type: "mcq",
      question: "Mệnh đề nào không đúng trong các mệnh đề sau đây:",
      options: [
        { key: "A", text: "Giá trị của tiền là lượng hàng hóa mà tiền có thể mua được" },
        { key: "B", text: "Lạm phát làm giảm giá trị của tiền tệ" },
        { key: "C", text: "Lạm phát là tình trạng giá cả tăng lên" },
        { key: "D", text: "Nguyên nhân của lạm phát là do giá cả tăng lên" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 25 (Tr. 3)",
      explanation: {
        correctReason: "Mệnh đề D sai: \"giá cả tăng\" chính là biểu hiện (định nghĩa) của lạm phát, không phải nguyên nhân; nguyên nhân có thể là cầu kéo, chi phí đẩy, tăng cung tiền...",
        wrongReasons: {
          A: "Đúng — đây là định nghĩa sức mua (giá trị thực tế) của tiền.",
          B: "Đúng — giá tăng thì mỗi đơn vị tiền mua được ít hàng hóa hơn.",
          C: "Đúng — phản ánh biểu hiện cơ bản của lạm phát."
        },
        tip: "Đề hỏi mệnh đề KHÔNG ĐÚNG: đừng nhầm \"biểu hiện\" (giá tăng) với \"nguyên nhân\"."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q026",
      chapter: 1,
      type: "mcq",
      question: "Điều kiện để một hàng hóa được chấp nhận là tiền trong nền kinh tế là:",
      options: [
        { key: "A", text: "Thuận lợi trong việc sản xuất ra hàng loạt và dễ dàng trong việc xác định giá trị" },
        { key: "B", text: "Được chấp nhận rộng rãi" },
        { key: "C", text: "Có thể chia nhỏ và sử dụng lâu dài mà không bị hư hỏng" },
        { key: "D", text: "Không có phương án nào đúng" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 26 (Tr. 4)",
      explanation: {
        correctReason: "Điều kiện cốt lõi để một hàng hóa trở thành tiền là được chấp nhận rộng rãi trong trao đổi.",
        wrongReasons: {
          A: "Chỉ là yếu tố hỗ trợ giúp hàng hóa dễ được sử dụng, không phải điều kiện quyết định.",
          C: "Chỉ là đặc tính vật lý thuận lợi, không đủ để một vật trở thành tiền nếu xã hội không chấp nhận rộng rãi.",
          D: "Sai vì phương án B là điều kiện cốt lõi."
        },
        tip: "Nhớ định nghĩa Mishkin: \"bất cứ cái gì ĐƯỢC CHẤP NHẬN CHUNG (rộng rãi)\"."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q027",
      chapter: 1,
      type: "mcq",
      question: "Mệnh đề nào dưới đây là đúng khi nói về đặc điểm của chế độ bản vị vàng:",
      options: [
        { key: "A", text: "Nhà nước không hạn chế việc đúc tiền vàng" },
        { key: "B", text: "Tiền giấy được tự do chuyển đổi ra vàng với số lượng không hạn chế" },
        { key: "C", text: "Tiền giấy và tiền vàng cùng được lưu thông không hạn chế" },
        { key: "D", text: "Cả ba phương án trên" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 27 (Tr. 4)",
      explanation: {
        correctReason: "Bản vị tiền vàng có đầy đủ các đặc điểm: Nhà nước không hạn chế việc đúc tiền vàng; tiền giấy tự do đổi ra vàng không hạn chế; tiền vàng và tiền giấy cùng lưu thông không hạn chế.",
        wrongReasons: {
          A: "Đúng nhưng chưa đầy đủ.",
          B: "Đúng nhưng chưa đầy đủ.",
          C: "Đúng nhưng chưa đầy đủ."
        },
        tip: "Bản vị tiền vàng = 3 \"không hạn chế\" (đúc vàng, đổi vàng, lưu thông)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q028",
      chapter: 1,
      type: "mcq",
      question: "Trong thời kỳ chế độ bản vị vàng:",
      options: [
        { key: "A", text: "Chế độ tỷ giá cố định và xác định dựa trên cơ sở \"ngang giá vàng\"" },
        { key: "B", text: "Thương mại giữa các nước được khuyến khích" },
        { key: "C", text: "Ngân hàng Trung ương hoàn toàn có thể ấn định được lượng tiền cung ứng" },
        { key: "D", text: "Cả A và B" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 28 (Tr. 4)",
      explanation: {
        correctReason: "Thời kỳ bản vị vàng, tỷ giá cố định dựa trên ngang giá vàng giữa các đồng tiền, nên rủi ro tỷ giá thấp và thương mại quốc tế được khuyến khích.",
        wrongReasons: {
          A: "Đúng nhưng còn thiếu ý B.",
          B: "Đúng nhưng còn thiếu ý A.",
          C: "Sai vì NHTW không thể tùy ý ấn định lượng tiền do bị ràng buộc bởi dự trữ vàng."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q029",
      chapter: 1,
      type: "mcq",
      question: "Chức năng nào của tiền tệ được các nhà kinh tế học hiện đại cho rằng quan trọng nhất:",
      options: [
        { key: "A", text: "Phương tiện trao đổi" },
        { key: "B", text: "Phương tiện đo lường và biểu hiện giá trị" },
        { key: "C", text: "Phương tiện lưu trữ giá trị" },
        { key: "D", text: "Phương tiện thanh toán quốc tế" },
        { key: "E", text: "Không phải các ý trên" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 29 (Tr. 4)",
      explanation: {
        correctReason: "Các nhà kinh tế hiện đại cho rằng phương tiện trao đổi là chức năng quan trọng nhất, vì nó phân biệt tiền với các tài sản khác và giúp giảm chi phí giao dịch, thúc đẩy chuyên môn hóa.",
        wrongReasons: {
          B: "Quan trọng trong việc giảm số mức giá, nhưng không phải chức năng đặc trưng/quan trọng nhất.",
          C: "Nhiều tài sản khác (vàng, nhà đất, cổ phiếu) cũng làm phương tiện lưu trữ giá trị tốt hơn tiền.",
          D: "Là cách phân loại của Karl Marx, không phải chức năng quan trọng nhất theo kinh tế học hiện đại.",
          E: "Sai vì A đã đúng."
        },
        tip: "Câu này có 5 phương án (A–E) theo đúng bản gốc."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q030",
      chapter: 1,
      type: "mcq",
      question: "Việc chuyển từ loại tiền tệ có giá trị thực (commodities money) sang tiền pháp định (fiat money) được xem là một bước phát triển trong lịch sử tiền tệ vì:",
      options: [
        { key: "A", text: "Tiết kiệm chi phí lưu thông tiền tệ" },
        { key: "B", text: "Tăng cường khả năng kiểm soát của các cơ quan chức năng của Nhà nước đối với các hoạt động kinh tế" },
        { key: "C", text: "Chỉ như vậy mới có thể đáp ứng nhu cầu của sản xuất và trao đổi hàng hóa trong nền kinh tế" },
        { key: "D", text: "Tiết kiệm được khối lượng vàng đáp ứng cho các mục đích sử dụng khác" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 30 (Tr. 4)",
      explanation: {
        correctReason: "Tiền pháp định có chi phí sản xuất, bảo quản, vận chuyển rất thấp so với tiền có giá trị thực (vàng, bạc), giúp tiết kiệm chi phí lưu thông tiền tệ cho xã hội — đây là lý do cơ bản để coi đây là bước phát triển.",
        wrongReasons: {
          B: "Không phải nguyên nhân kinh tế căn bản nhất dẫn đến sự chuyển đổi trong lịch sử tiền tệ.",
          C: "Diễn đạt tuyệt đối hóa (\"Chỉ như vậy...\") là chưa chính xác.",
          D: "Chỉ là một khía cạnh phụ, chưa bao quát bằng \"tiết kiệm chi phí lưu thông tiền tệ\"."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q031",
      chapter: 1,
      type: "mcq",
      question: "Giá cả trong nền kinh tế trao đổi bằng hiện vật được tính dựa trên cơ sở:",
      options: [
        { key: "A", text: "Theo cung cầu hàng hóa" },
        { key: "B", text: "Theo cung cầu hàng hóa và sự điều tiết của Chính phủ" },
        { key: "C", text: "Một cách ngẫu nhiên" },
        { key: "D", text: "Theo giá cả của thị trường quốc tế" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 31 (Tr. 4)",
      explanation: {
        correctReason: "Trong trao đổi hiện vật, tỷ lệ trao đổi (giá cả) giữa các hàng hóa được hình thành tự phát dựa trên quan hệ cung – cầu của các bên tham gia trao đổi.",
        wrongReasons: {
          B: "Sai vì ở nền kinh tế trao đổi hiện vật sơ khai chưa có sự điều tiết giá cả của Chính phủ.",
          C: "Sai vì tỷ lệ trao đổi phản ánh nhu cầu và độ khan hiếm (cung – cầu), không hoàn toàn ngẫu nhiên.",
          D: "Sai vì nền kinh tế hiện vật mang tính tự cung tự cấp, địa phương, không gắn với thị trường quốc tế."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q032",
      chapter: 1,
      type: "mcq",
      question: "\"Giấy bạc ngân hàng\" thực chất là:",
      options: [
        { key: "A", text: "Một loại tín tệ" },
        { key: "B", text: "Tiền được làm bằng giấy" },
        { key: "C", text: "Tiền được ra đời thông qua hoạt động tín dụng và ghi trên hệ thống tài khoản của ngân hàng" },
        { key: "D", text: "Tiền gửi ban đầu và tiền gửi do các NHTM tạo ra" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 32 (Tr. 4)",
      explanation: {
        correctReason: "Giấy bạc ngân hàng là tiền giấy do ngân hàng phát hành dựa trên tín dụng — về bản chất là một loại tín tệ (dấu hiệu giá trị, không có giá trị nội tại).",
        wrongReasons: {
          B: "Chỉ mô tả chất liệu bên ngoài, không nêu bản chất kinh tế.",
          C: "Mô tả bút tệ (tiền ghi sổ), không phải giấy bạc ngân hàng.",
          D: "Mô tả tiền gửi ngân hàng (tiền ghi sổ do NHTM tạo ra)."
        },
        tip: "Giấy bạc ngân hàng = Tín tệ; Ghi trên tài khoản ngân hàng = Bút tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q033",
      chapter: 1,
      type: "mcq",
      question: "Trong số các chức năng của tiền tệ, chức năng nào làm cho tiền khác với các hàng hóa khác:",
      options: [
        { key: "A", text: "Phương tiện cất giữ giá trị" },
        { key: "B", text: "Thước đo giá trị" },
        { key: "C", text: "Phương tiện thanh toán quốc tế" },
        { key: "D", text: "Phương tiện trao đổi" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 33 (Tr. 4–5)",
      explanation: {
        correctReason: "Chức năng phương tiện trao đổi là chức năng đặc trưng phân biệt tiền với các hàng hóa khác.",
        wrongReasons: {
          A: "Các hàng hóa khác (vàng, đất đai, tranh quý...) cũng có thể làm phương tiện cất trữ giá trị.",
          B: "Không phải chức năng phân biệt cốt lõi nhất giữa tiền và tài sản khác trong giao dịch.",
          C: "Vàng hoặc hàng hóa quý cũng từng được dùng để thanh toán quốc tế."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q034",
      chapter: 1,
      type: "mcq",
      question: "Khi giá cả tính bằng tiền tệ được sử dụng để so sánh giá trị thì tiền tệ đang thực hiện chức năng nào:",
      options: [
        { key: "A", text: "Đơn vị đo lường giá trị" },
        { key: "B", text: "Phương tiện trao đổi" },
        { key: "C", text: "Phương tiện cất giữ giá trị" },
        { key: "D", text: "Thước đo của hệ thống thanh toán" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 34 (Tr. 5)",
      explanation: {
        correctReason: "Khi giá cả bằng tiền được dùng để so sánh giá trị các hàng hóa, tiền đang thực hiện chức năng đơn vị đo lường (thước đo) giá trị.",
        wrongReasons: {
          B: "Phương tiện trao đổi chỉ diễn ra khi thực sự dùng tiền để mua bán hàng hóa.",
          C: "Cất giữ giá trị là giữ tiền lại để chi tiêu trong tương lai.",
          D: "Không phải một trong các chức năng chuẩn của tiền tệ."
        },
        tip: "So sánh giá / niêm yết giá → Đơn vị đo lường giá trị."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q035",
      chapter: 1,
      type: "mcq",
      question: "Do tiền là đơn vị đo lường giá trị nên nó:",
      options: [
        { key: "A", text: "Làm tăng các chi phí giao dịch" },
        { key: "B", text: "Làm giảm số lượng giá cả cần phải được tính toán" },
        { key: "C", text: "Không thu được lãi" },
        { key: "D", text: "Không khuyến khích chuyên môn hóa" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 35 (Tr. 5)",
      explanation: {
        correctReason: "Nhờ có đơn vị đo lường chung, mỗi hàng hóa chỉ cần một mức giá bằng tiền, nên số lượng giá cả cần tính toán giảm mạnh (từ $n(n-1)/2$ xuống $n$), qua đó giảm chi phí giao dịch.",
        wrongReasons: {
          A: "Ngược lại — tiền làm GIẢM chi phí giao dịch.",
          C: "Tiền mặt không sinh lãi không phải hệ quả của chức năng đo lường giá trị.",
          D: "Ngược lại — tiền khuyến khích chuyên môn hóa và phân công lao động."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q036",
      chapter: 1,
      type: "mcq",
      question: "Do tiền có chức năng phương tiện cất giữ giá trị nên nó:",
      options: [
        { key: "A", text: "Không thu được lãi" },
        { key: "B", text: "Không thể là một tài sản lâu bền" },
        { key: "C", text: "Phải là tiền mặt" },
        { key: "D", text: "Là một cách để tiết kiệm cho việc mua bán trao đổi trong tương lai" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 36 (Tr. 5)",
      explanation: {
        correctReason: "Chức năng cất trữ giá trị cho phép tách rời thời điểm có thu nhập và thời điểm chi tiêu — tức là một cách để tiết kiệm sức mua cho việc mua bán, trao đổi trong tương lai.",
        wrongReasons: {
          A: "Không phải hệ quả của chức năng cất trữ (tiền gửi tiết kiệm vẫn có lãi).",
          B: "Sai vì tiền vẫn là tài sản có thể lưu giữ qua thời gian.",
          C: "Sai vì tiền gửi ngân hàng cũng thực hiện chức năng cất trữ giá trị."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q037",
      chapter: 1,
      type: "mcq",
      question: "Người ta vẫn giữ tiền kể cả trong thời kỳ lạm phát cao trong khi mà các tài sản khác có thể là phương tiện cất giữ giá trị tốt hơn. Điều này có thể được giải thích bởi:",
      options: [
        { key: "A", text: "Tiền có tính lỏng cao nhất" },
        { key: "B", text: "Tiền là hàng hóa độc nhất và không thể thay thế được bằng hàng hóa khác" },
        { key: "C", text: "Do thói quen" },
        { key: "D", text: "Tiền được đảm bảo bằng vàng" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 37 (Tr. 5)",
      explanation: {
        correctReason: "Mặc dù lạm phát làm tiền mất giá, người ta vẫn giữ tiền vì tiền có tính lỏng (thanh khoản) cao nhất, dùng được ngay để thanh toán mà không mất chi phí chuyển đổi.",
        wrongReasons: {
          B: "Sai vì trong siêu lạm phát người dân vẫn có thể dùng ngoại tệ, vàng hoặc hàng hóa thay thế.",
          C: "Không phải lý do kinh tế bản chất.",
          D: "Sai vì tiền pháp định hiện đại không được đảm bảo bằng vàng."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q038",
      chapter: 1,
      type: "mcq",
      question: "Một sự giảm xuống trong mức giá cả thì:",
      options: [
        { key: "A", text: "Không ảnh hưởng đến giá trị của tiền" },
        { key: "B", text: "Có một tác động khó có thể đoán trước lên giá trị của tiền" },
        { key: "C", text: "Làm tăng giá trị của tiền" },
        { key: "D", text: "Làm giảm giá trị của tiền" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 38 (Tr. 5)",
      explanation: {
        correctReason: "Giá trị của tiền là lượng hàng hóa mà một đơn vị tiền mua được, tỷ lệ nghịch với mức giá. Mức giá giảm thì giá trị (sức mua) của tiền tăng.",
        wrongReasons: {
          A: "Sai vì mức giá tác động trực tiếp đến sức mua của tiền.",
          B: "Sai vì quan hệ nghịch biến giữa mức giá và giá trị tiền hoàn toàn xác định.",
          D: "Sai — mức giá TĂNG mới làm giảm giá trị của tiền."
        },
        tip: "Sức mua của tiền = $1/P$ → $P$ giảm thì $1/P$ tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q039",
      chapter: 1,
      type: "mcq",
      question: "Khi mức giá cả chung tăng gấp đôi, giá trị của tiền sẽ:",
      options: [
        { key: "A", text: "Tăng gấp đôi" },
        { key: "B", text: "Tăng hơn gấp đôi tùy theo quy mô nền kinh tế" },
        { key: "C", text: "Tăng nhưng không đến mức gấp đôi, do lợi tức giảm đi" },
        { key: "D", text: "Giảm đi 50%" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 39 (Tr. 5)",
      explanation: {
        correctReason: "Giá trị của tiền tỷ lệ nghịch với mức giá: khi mức giá chung tăng gấp đôi ($P' = 2P$), mỗi đơn vị tiền chỉ mua được một nửa lượng hàng hóa như trước, tức giá trị của tiền giảm 50%.",
        wrongReasons: {
          A: "Sai chiều biến động (tăng thay vì giảm).",
          B: "Sai chiều biến động và không phụ thuộc quy mô nền kinh tế.",
          C: "Sai chiều biến động."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q040",
      chapter: 1,
      type: "mcq",
      question: "Trong thời kỳ siêu lạm phát thì:",
      options: [
        { key: "A", text: "Giá trị của tiền tăng giảm mạnh" },
        { key: "B", text: "Tiền không thực hiện được chức năng là phương tiện cất giữ giá trị tốt nữa và người ta sẽ có thể phải sử dụng hình thức trao đổi bằng hiện vật ở quy mô lớn" },
        { key: "C", text: "Những người tiết kiệm ở tầng lớp trung lưu sẽ được lợi khi giá cả tăng" },
        { key: "D", text: "Giá trị của tiền sẽ được cố định với mức giá, nghĩa là, nếu giá cả tăng gấp đôi thì giá trị của tiền cũng tăng gấp đôi" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 40 (Tr. 5)",
      explanation: {
        correctReason: "Trong siêu lạm phát, giá trị của tiền giảm rất nhanh nên tiền không còn thực hiện tốt chức năng cất trữ giá trị (thậm chí cả phương tiện trao đổi); người dân có xu hướng quay lại trao đổi bằng hiện vật hoặc dùng ngoại tệ, vàng.",
        wrongReasons: {
          A: "Sai vì giá trị của tiền GIẢM rất mạnh, không phải \"tăng giảm mạnh\".",
          C: "Sai vì người tiết kiệm bằng tiền bị thiệt hại nặng khi lạm phát cao.",
          D: "Sai vì giá cả và giá trị tiền tỷ lệ nghịch, không tỷ lệ thuận."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q041",
      chapter: 1,
      type: "mcq",
      question: "Trật tự nào sau đây là đúng khi diễn tả sự phát triển của hệ thống thanh toán:",
      options: [
        { key: "A", text: "Hiện vật, tiền bằng kim loại quý, tiền giấy, séc, hệ thống chuyển khoản điện tử" },
        { key: "B", text: "Hiện vật, tiền bằng kim loại quý, séc, tiền giấy, hệ thống chuyển khoản điện tử" },
        { key: "C", text: "Hiện vật, séc, tiền giấy, tiền bằng kim loại quý, hệ thống chuyển khoản điện tử" },
        { key: "D", text: "Hiện vật, séc, tiền giấy, hệ thống chuyển khoản điện tử" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 41 (Tr. 5–6)",
      explanation: {
        correctReason: "Hệ thống thanh toán phát triển theo trình tự: hàng hóa (hiện vật) → tiền kim loại quý → tiền giấy → séc → hệ thống chuyển khoản điện tử.",
        wrongReasons: {
          B: "Sai vì xếp séc xuất hiện trước tiền giấy.",
          C: "Sai vì xếp tiền kim loại quý sau séc và tiền giấy.",
          D: "Sai vì thiếu tiền kim loại quý và xếp séc trước tiền giấy."
        },
        tip: "Hàng hóa → Kim loại quý → Tiền giấy → Séc (tiền ghi sổ) → Điện tử."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q042",
      chapter: 1,
      type: "mcq",
      question: "Các khối tiền tệ là:",
      options: [
        { key: "A", text: "Công cụ đo lường lượng tiền cung ứng được báo cáo bởi NHTW" },
        { key: "B", text: "Công cụ đo lường của cải của các cá nhân" },
        { key: "C", text: "Công cụ đo lường của hệ thống NHTM" },
        { key: "D", text: "Công cụ phản ánh sự phát triển của thị trường tiền tệ" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 42 (Tr. 6)",
      explanation: {
        correctReason: "Các khối tiền tệ ($M_1, M_2, M_3...$) là các phép đo lường lượng tiền cung ứng trong nền kinh tế, do NHTW xác định và công bố.",
        wrongReasons: {
          B: "Sai vì của cải bao gồm cả bất động sản, tài sản thực... trừ nợ, không chỉ tiền tệ.",
          C: "Sai vì chủ thể xác định và công bố các khối tiền là NHTW, không phải NHTM.",
          D: "Sai vì đây là thước đo lượng tiền cung ứng, không phải thước đo trực tiếp sự phát triển TTTT."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q043",
      chapter: 1,
      type: "mcq",
      question: "Lượng tiền cung ứng theo nghĩa hẹp nhất mà NHTW công bố là:",
      options: [
        { key: "A", text: "$M_0$" },
        { key: "B", text: "$M_1$" },
        { key: "C", text: "$M_2$" },
        { key: "D", text: "$M_3$" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 43 (Tr. 6)",
      explanation: {
        correctReason: "Theo giáo trình, phép đo lường tiền cung ứng hẹp nhất được công bố là $M_1$, gồm tiền mặt lưu hành và tiền gửi có thể phát séc (tiền gửi không kỳ hạn).",
        wrongReasons: {
          A: "Theo giáo trình môn học, hệ thống đo lường các khối tiền bắt đầu từ $M_1$ ($M_1, M_2, M_3, L$).",
          C: "$M_2$ rộng hơn $M_1$ (gồm thêm tiền gửi tiết kiệm).",
          D: "$M_3$ rộng hơn cả $M_1$ và $M_2$."
        },
        tip: "Trong giáo trình: Hẹp nhất là $M_1$, rộng nhất là $L$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q044",
      chapter: 1,
      type: "mcq",
      question: "Loại tiền nào sau đây không có trong cách đo lường tiền cung ứng $M_1$ nhưng lại có trong cách đo lường tiền cung ứng $M_2$:",
      options: [
        { key: "A", text: "Tiền mặt đang lưu hành" },
        { key: "B", text: "Tiền gửi thanh toán" },
        { key: "C", text: "Tiền gửi tiết kiệm không kỳ hạn" },
        { key: "D", text: "Tiền gửi có kỳ hạn" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 44 (Tr. 6)",
      explanation: {
        correctReason: "Theo giáo trình: $M_1$ = tiền mặt lưu hành + tiền gửi không kỳ hạn (có thể phát séc); $M_2 = M_1 +$ tiền gửi tiết kiệm không kỳ hạn; $M_3 = M_2 +$ tiền gửi tiết kiệm có kỳ hạn. Vậy tiền gửi tiết kiệm không kỳ hạn không có trong $M_1$ nhưng có trong $M_2$.",
        wrongReasons: {
          A: "Đã nằm sẵn trong $M_1$.",
          B: "Đã nằm sẵn trong $M_1$.",
          D: "Tiền gửi có kỳ hạn chỉ bắt đầu tính từ $M_3$."
        },
        tip: "Khoảng chênh $M_2 - M_1$ = Tiền gửi tiết kiệm (không kỳ hạn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q045",
      chapter: 1,
      type: "mcq",
      question: "Loại nào sau đây không được bao gồm trong khối tiền tệ $M_2$:",
      options: [
        { key: "A", text: "Tiền mặt đang lưu hành" },
        { key: "B", text: "Trái phiếu tiết kiệm" },
        { key: "C", text: "Tiền gửi thanh toán" },
        { key: "D", text: "Tiền gửi không kỳ hạn" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 45 (Tr. 6)",
      explanation: {
        correctReason: "$M_2$ chỉ gồm tiền mặt lưu hành, tiền gửi không kỳ hạn/tiền gửi thanh toán và tiền gửi tiết kiệm không kỳ hạn. Trái phiếu tiết kiệm là chứng từ có giá, chỉ được tính trong khối tiền rộng nhất $L$.",
        wrongReasons: {
          A: "Thuộc $M_1$ nên có trong $M_2$.",
          C: "Thuộc $M_1$ nên có trong $M_2$.",
          D: "Thuộc $M_1$ nên có trong $M_2$."
        },
        tip: "Các loại chứng từ có giá (trái phiếu, tín phiếu, thương phiếu) → thuộc khối $L$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q046",
      chapter: 1,
      type: "mcq",
      question: "Khi một người gửi tiền mặt vào một tài khoản tiền gửi không kỳ hạn thì:",
      options: [
        { key: "A", text: "$M_1$ giảm và $M_2$ không đổi" },
        { key: "B", text: "$M_1$ không đổi và $M_2$ tăng" },
        { key: "C", text: "$M_1$ không đổi và $M_2$ cũng không đổi" },
        { key: "D", text: "$M_1$ tăng và $M_2$ không đổi" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 46 (Tr. 6)",
      explanation: {
        correctReason: "Tiền mặt lưu hành và tiền gửi không kỳ hạn đều thuộc $M_1$ (và do đó thuộc $M_2$). Chuyển tiền mặt vào tài khoản tiền gửi không kỳ hạn chỉ thay đổi cơ cấu bên trong $M_1$, nên $M_1$ và $M_2$ đều không đổi.",
        wrongReasons: {
          A: "Sai vì tiền mặt giảm đúng bằng tiền gửi không kỳ hạn tăng nên $M_1$ không giảm.",
          B: "Sai vì tổng $M_2$ không tăng thêm.",
          D: "Sai vì $M_1$ không tăng."
        },
        tip: "Di chuyển giữa 2 thành phần CÙNG nằm trong $M_1$ → cả $M_1$ lẫn $M_2$ không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q047",
      chapter: 1,
      type: "mcq",
      question: "Tiền mặt đang lưu hành là tiền mặt đang được giữ ở:",
      options: [
        { key: "A", text: "Két của các ngân hàng" },
        { key: "B", text: "Các máy rút tiền tự động (ATMs)" },
        { key: "C", text: "Trong tay của các tổ chức, cá nhân phi ngân hàng" },
        { key: "D", text: "Ngân hàng Trung ương" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 47 (Tr. 6)",
      explanation: {
        correctReason: "Tiền mặt đang lưu hành là tiền mặt nằm ngoài hệ thống ngân hàng, trong tay các tổ chức, cá nhân phi ngân hàng.",
        wrongReasons: {
          A: "Tiền trong két NHTM là dự trữ của ngân hàng, không tính là tiền đang lưu hành.",
          B: "Tiền trong máy ATM vẫn thuộc quản lý của ngân hàng, chưa lưu hành ngoài dân chúng.",
          D: "Tiền tại NHTW chưa được đưa ra lưu thông."
        },
        tip: "Tiền lưu hành = tiền mặt NGOÀI hệ thống ngân hàng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q048",
      chapter: 1,
      type: "mcq",
      question: "Nhược điểm của ... là nặng và khó mang theo từ nơi này sang nơi khác",
      options: [
        { key: "A", text: "Tiền bằng hàng hóa" },
        { key: "B", text: "Tiền phù hiệu" },
        { key: "C", text: "Tiền điện tử" },
        { key: "D", text: "Tiền giấy" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 48 (Tr. 6)",
      explanation: {
        correctReason: "Tiền bằng hàng hóa (hiện vật, đặc biệt là kim loại) có nhược điểm cồng kềnh, nặng, khó vận chuyển và cất giữ.",
        wrongReasons: {
          B: "Tiền phù hiệu (tiền dấu hiệu, tiền giấy) gọn nhẹ.",
          C: "Tiền điện tử không có hình thái vật lý nên cực kỳ dễ chuyển giao.",
          D: "Tiền giấy nhẹ và dễ mang theo."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q049",
      chapter: 1,
      type: "mcq",
      question: "So với tiền điện tử, tiền giấy và tiền xu có nhược điểm là",
      options: [
        { key: "A", text: "Dễ bị lấy cắp" },
        { key: "B", text: "Khó làm giả" },
        { key: "C", text: "Không phải loại tài sản có tính thanh khoản cao nhất" },
        { key: "D", text: "Dễ dàng chuyển đổi ra vàng" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 49 (Tr. 6–7)",
      explanation: {
        correctReason: "So với tiền điện tử, tiền giấy và tiền xu (tiền mặt vật lý) dễ bị mất cắp, thất lạc khi mang theo.",
        wrongReasons: {
          B: "Sai vì tiền mặt dễ bị làm giả hơn (và \"khó làm giả\" nếu có cũng là ưu điểm, không phải nhược điểm).",
          C: "Sai vì tiền mặt vẫn là loại tài sản có tính thanh khoản cao nhất.",
          D: "Sai vì tiền pháp định không đổi được ra vàng."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q050",
      chapter: 1,
      type: "mcq",
      question: "Nếu bạn mua đặt phòng khách sạn bằng thẻ tín dụng của mình, điều này đồng nghĩa với việc:",
      options: [
        { key: "A", text: "Bạn đang vay NHTM khoản tiền thanh toán cho tiền phòng khách sạn mà không cần trả lãi" },
        { key: "B", text: "Tiền trong tài khoản ngân hàng của bạn sẽ giảm ngay sau khi thanh toán" },
        { key: "C", text: "Bạn sẽ phải trả thêm một khoản lãi và khoản tiền phòng khách sạn cho ngân hàng" },
        { key: "D", text: "Không có câu nào hoàn toàn đúng" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 50 (Tr. 7)",
      explanation: {
        correctReason: "Khi thanh toán bằng thẻ tín dụng, bạn được ngân hàng cấp tín dụng. Nếu trả đủ trong thời gian miễn lãi thì không phải trả lãi; nếu trả chậm thì phải chịu lãi. Do đó cả A và C đều không đúng trong mọi trường hợp.",
        wrongReasons: {
          A: "Không hoàn toàn đúng vì nếu quá hạn miễn lãi vẫn phải trả lãi.",
          B: "Sai vì đây là đặc điểm của thẻ ghi nợ (debit card), không phải thẻ tín dụng (credit card).",
          C: "Không hoàn toàn đúng vì nếu trả đúng hạn trong kỳ miễn lãi thì không mất lãi."
        },
        tip: "Thẻ tín dụng = vay ngắn hạn ngân hàng, có thời gian miễn lãi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q051",
      chapter: 1,
      type: "mcq",
      question: "Nhận định nào sau đây là đúng:",
      options: [
        { key: "A", text: "Sức mua của tiền không bao giờ suy giảm" },
        { key: "B", text: "Tiền mặt là loại tài sản có tính thanh khoản cao nhất" },
        { key: "C", text: "Tiền mặt là loại tài sản có khả năng lưu giữ giá trị tốt nhất" },
        { key: "D", text: "Tiền là tổng lượng của cải mà một cá nhân sở hữu" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 51 (Tr. 7)",
      explanation: {
        correctReason: "Tiền mặt là tài sản có tính thanh khoản cao nhất vì dùng để thanh toán trực tiếp không mất chi phí chuyển đổi.",
        wrongReasons: {
          A: "Sai vì sức mua của tiền giảm khi có lạm phát.",
          C: "Sai vì tiền mặt mất giá khi có lạm phát, không phải nơi lưu giữ giá trị tốt nhất.",
          D: "Sai vì tiền chỉ là một bộ phận của của cải."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q052",
      chapter: 1,
      type: "mcq",
      question: "Loại tiền nào sau đây không do NHTW phát hành và quản lý:",
      options: [
        { key: "A", text: "Tiền pháp định" },
        { key: "B", text: "Bitcoin" },
        { key: "C", text: "Tiền kỹ thuật số NHTW (CBDC)" },
        { key: "D", text: "Tất cả các loại tiền trên" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 52 (Tr. 7)",
      explanation: {
        correctReason: "Bitcoin là tiền mã hóa phi tập trung, không do NHTW nào phát hành và quản lý.",
        wrongReasons: {
          A: "Tiền pháp định do NHTW độc quyền phát hành.",
          C: "CBDC (Central Bank Digital Currency) chính là tiền kỹ thuật số do NHTW phát hành.",
          D: "Sai vì A và C đều do NHTW phát hành."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q053",
      chapter: 1,
      type: "mcq",
      question: "Khi so sánh với nền kinh tế sử dụng tiền tệ, nhược điểm của nền kinh tế trao đổi bằng hàng hóa là:",
      options: [
        { key: "A", text: "Sự đòi hỏi về trùng khớp nhu cầu trao đổi" },
        { key: "B", text: "Giảm chi phí trao đổi hàng hóa" },
        { key: "C", text: "Giảm chi phí trao đổi cho những người chuyên môn hóa" },
        { key: "D", text: "Khuyến khích sự chuyên môn hóa và phân công lao động" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 53 (Tr. 7)",
      explanation: {
        correctReason: "Nhược điểm lớn nhất của trao đổi hàng hóa trực tiếp là đòi hỏi sự trùng khớp kép về nhu cầu (người bán phải cần đúng hàng hóa người mua có).",
        wrongReasons: {
          B: "Đây là ưu điểm của nền kinh tế có tiền tệ.",
          C: "Đây là ưu điểm của nền kinh tế có tiền tệ.",
          D: "Đây là ưu điểm của nền kinh tế có tiền tệ."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q054",
      chapter: 1,
      type: "mcq",
      question: "Số giá cần phải có nếu trong nền kinh tế trao đổi bằng hàng hóa có 10 hàng hóa:",
      options: [
        { key: "A", text: "20" },
        { key: "B", text: "25" },
        { key: "C", text: "30" },
        { key: "D", text: "45" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 54 (Tr. 7)",
      explanation: {
        correctReason: "Với $n$ hàng hóa, số giá cần có là $\\frac{n(n-1)}{2} = \\frac{10 \\times 9}{2} = 45$.",
        wrongReasons: {
          A: "Sai công thức (20 không bằng $10 \\times 9 / 2$).",
          B: "Sai công thức.",
          C: "Sai công thức."
        },
        tip: "Áp dụng công thức tổ hợp $C_n^2 = n(n-1)/2$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q055",
      chapter: 1,
      type: "mcq",
      question: "Trong những tài sản sau, tài sản có tính thanh khoản thấp nhất là:",
      options: [
        { key: "A", text: "Cổ phiếu" },
        { key: "B", text: "Séc ngân hàng" },
        { key: "C", text: "Tiền gửi thanh toán" },
        { key: "D", text: "Bất động sản" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 55 (Tr. 7)",
      explanation: {
        correctReason: "Bất động sản có tính thanh khoản thấp nhất vì cần nhiều thời gian và chi phí (môi giới, thuế, thủ tục) để chuyển thành tiền.",
        wrongReasons: {
          A: "Cổ phiếu có thể bán nhanh trên sàn chứng khoán, thanh khoản cao hơn nhiều so với bất động sản.",
          B: "Séc ngân hàng nằm trong $M_1$, thanh khoản rất cao.",
          C: "Tiền gửi thanh toán nằm trong $M_1$, thanh khoản rất cao."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q056",
      chapter: 1,
      type: "mcq",
      question: "Sự phát triển của hệ thống thanh toán là kết quả của:",
      options: [
        { key: "A", text: "Các quy định của Chính phủ nhằm tăng tính hiệu quả của hệ thống thanh toán" },
        { key: "B", text: "Các quy định của Chính phủ nhằm thúc đẩy tính an toàn của hệ thống thanh toán" },
        { key: "C", text: "Những đổi mới giúp giảm chi phí trao đổi hàng hóa và dịch vụ" },
        { key: "D", text: "Cạnh tranh giữa các công ty để giúp khách hàng mua sản phẩm của họ dễ dàng hơn" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 56 (Tr. 7)",
      explanation: {
        correctReason: "Hệ thống thanh toán phát triển do các đổi mới (từ tiền hàng hóa đến tiền giấy, séc, thanh toán điện tử) giúp giảm chi phí trao đổi hàng hóa và dịch vụ.",
        wrongReasons: {
          A: "Quy định Chính phủ chỉ mang tính hỗ trợ/quản lý, không phải động lực lịch sử chính.",
          B: "Tương tự, không phải nguyên nhân gốc rễ thúc đẩy sự tiến hóa các hình thái thanh toán.",
          D: "Chỉ phản ánh khía cạnh thương mại nhỏ lẻ, không bao quát toàn hệ thống thanh toán."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q057",
      chapter: 1,
      type: "mcq",
      question: "Bạn A nhận thấy rằng áo khoác đang được giảm giá còn 990.000đ. Trong trường hợp này tiền đang đóng vai trò là:",
      options: [
        { key: "A", text: "Phương tiện trao đổi" },
        { key: "B", text: "Đơn vị đo lường giá trị" },
        { key: "C", text: "Phương tiện lưu trữ giá trị" },
        { key: "D", text: "Thước đo của hệ thống thanh toán" }
      ],
      correct: ["B"],
      source: "Đáp án chi tiết Ch.1 – Câu 57 (Tr. 7–8)",
      explanation: {
        correctReason: "Giá 990.000đ dùng để biểu hiện và so sánh giá trị chiếc áo — tiền đang làm đơn vị đo lường giá trị; việc mua bán chưa diễn ra.",
        wrongReasons: {
          A: "Chưa có hành vi trả tiền để mua áo nên chưa phải phương tiện trao đổi.",
          C: "Không có hành vi giữ tiền để chi tiêu trong tương lai.",
          D: "Không phải tên chức năng chuẩn của tiền tệ."
        },
        tip: "Mới \"nhìn thấy giá niêm yết\" → Đơn vị đo lường giá trị; \"trả tiền mua\" → Phương tiện trao đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q059",
      chapter: 1,
      type: "mcq",
      question: "Tiền đang lưu hành là:",
      options: [
        { key: "A", text: "Tiền nằm trong tay các cá nhân, tổ chức phi ngân hàng và ngân hàng" },
        { key: "B", text: "Tiền đang được dự trữ tại các NHTM" },
        { key: "C", text: "Toàn bộ tiền do NHTW phát hành" },
        { key: "D", text: "Tiền trong tay dân chúng, cơ quan, tổ chức phi ngân hàng" }
      ],
      correct: ["D"],
      source: "Đáp án chi tiết Ch.1 – Câu 59 (Tr. 8)",
      explanation: {
        correctReason: "Tiền đang lưu hành là tiền mặt trong tay dân chúng, các cơ quan, tổ chức phi ngân hàng (ngoài hệ thống ngân hàng).",
        wrongReasons: {
          A: "Sai vì bao gồm cả tiền nằm trong ngân hàng.",
          B: "Sai vì tiền dự trữ tại NHTM không tính vào tiền đang lưu hành.",
          C: "Sai vì tiền NHTW phát hành gồm cả tiền dự trữ trong hệ thống ngân hàng."
        },
        tip: "Đã rút gọn Câu 58 bản gốc (trùng Câu 18 Chương 2)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q060",
      chapter: 1,
      type: "mcq",
      question: "Bạn B mua vé hòa nhạc bằng một tờ 500.000 đồng là một ví dụ về chức năng ... của tiền",
      options: [
        { key: "A", text: "Phương tiện trao đổi" },
        { key: "B", text: "Đơn vị đo lường giá trị" },
        { key: "C", text: "Phương tiện lưu trữ giá trị" },
        { key: "D", text: "Chuyên môn hóa" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 60 (Tr. 8)",
      explanation: {
        correctReason: "Dùng tiền để trả trực tiếp lấy vé hòa nhạc là tiền làm phương tiện trao đổi.",
        wrongReasons: {
          B: "Ở đây giao dịch mua bán thực tế đã diễn ra, không chỉ xem/so sánh giá.",
          C: "Không phải hành vi cất giữ tiền cho tương lai.",
          D: "Chuyên môn hóa là hệ quả kinh tế, không phải chức năng của tiền."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q061",
      chapter: 1,
      type: "mcq",
      question: "Khi một người sử dụng sổ tiền tiết kiệm 1 năm với giá trị 1 tỷ đồng trong ngân hàng của mình để mua ô tô thì:",
      options: [
        { key: "A", text: "Phép đo lượng tiền cung ứng $M_1$ tăng lên" },
        { key: "B", text: "Phép đo lượng tiền cung ứng $M_1$ giảm đi" },
        { key: "C", text: "Phép đo lượng tiền cung ứng $M_1$ không đổi" },
        { key: "D", text: "Phép đo lượng tiền cung ứng $M_3$ giảm đi" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 61 (Tr. 8)",
      explanation: {
        correctReason: "Tiền gửi tiết kiệm kỳ hạn 1 năm chỉ thuộc $M_3$ ($M_3 = M_2 +$ tiền gửi tiết kiệm có kỳ hạn). Khi rút ra để trả tiền mua ô tô, số tiền này chuyển thành tiền mặt/tiền gửi thanh toán của người bán — thuộc $M_1$ và $M_2$. Vì vậy $M_1$ và $M_2$ tăng lên, còn $M_3$ không đổi.",
        wrongReasons: {
          B: "Sai chiều — tiền chuyển từ $M_3$ vào $M_1$ nên $M_1$ TĂNG.",
          C: "Sai vì trước khi rút, sổ tiết kiệm 1 năm chưa nằm trong $M_1$.",
          D: "Sai vì cả tiền gửi có kỳ hạn lẫn $M_1$ đều nằm trong $M_3$, nên $M_3$ không đổi."
        },
        tip: "Rút tiền gửi có kỳ hạn ($M_3$) sang tiền mặt/thanh toán ($M_1$) → $M_1 \\uparrow$, $M_3$ không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q062",
      chapter: 1,
      type: "mcq",
      question: "Vai trò của tiền tệ trong hoạt động kinh tế vi mô thể hiện ở",
      options: [
        { key: "A", text: "Tiền tệ là công cụ để hình thành các quan hệ tài chính doanh nghiệp" },
        { key: "B", text: "Tiền tệ là công cụ để Nhà nước thực hiện chức năng kiểm tra, giám sát hoạt động kinh tế" },
        { key: "C", text: "Tiền tệ là phương tiện để hoạch định và tổ chức chính sách kinh tế" },
        { key: "D", text: "Tiền tệ là phương tiện để lượng hóa các khoản mục, chỉ tiêu kinh tế - xã hội" }
      ],
      correct: ["A"],
      source: "Đáp án chi tiết Ch.1 – Câu 62 (Tr. 8)",
      explanation: {
        correctReason: "Ở cấp độ vi mô (doanh nghiệp, hộ gia đình), tiền tệ là công cụ để hình thành các quan hệ tài chính doanh nghiệp (huy động vốn, thanh toán, phân phối).",
        wrongReasons: {
          B: "Là vai trò của tiền tệ ở cấp độ kinh tế vĩ mô (Nhà nước).",
          C: "Là vai trò ở cấp độ vĩ mô (hoạch định chính sách).",
          D: "Là vai trò ở cấp độ vĩ mô (chỉ tiêu kinh tế – xã hội)."
        },
        tip: "Vi mô = gắn với Doanh nghiệp / Cá nhân; Vĩ mô = gắn với Nhà nước / Toàn nền kinh tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c1-q063",
      chapter: 1,
      type: "mcq",
      question: "Tiền tệ được sử dụng làm phương tiện lưu trữ giá trị trong trường hợp nào sau đây?",
      options: [
        { key: "A", text: "Bạn C sử dụng 100.000 đồng để thanh toán cho khoản nợ của mình" },
        { key: "B", text: "Bạn C mua chiếc áo giảm giá 100.000 đồng ở cửa hàng" },
        { key: "C", text: "Bạn C gửi tiết kiệm 1 triệu đồng để mua quà sinh nhật cho mẹ" },
        { key: "D", text: "Bạn C nhận thấy chiếc áo giảm giá 100.000 đồng rất hợp lý để mua" }
      ],
      correct: ["C"],
      source: "Đáp án chi tiết Ch.1 – Câu 63 (Tr. 8)",
      explanation: {
        correctReason: "Gửi tiết kiệm để dành tiền mua quà trong tương lai là dùng tiền làm phương tiện lưu trữ (cất trữ) giá trị.",
        wrongReasons: {
          A: "Trả nợ là chức năng phương tiện thanh toán.",
          B: "Mua áo trực tiếp là chức năng phương tiện trao đổi.",
          D: "Nhận xét mức giá là chức năng đơn vị đo lường giá trị."
        },
        tip: ""
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
