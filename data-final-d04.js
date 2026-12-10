// Đề cuối kì số 14 – Lý thuyết Tài chính Tiền tệ (NEU)
window.DATA_FINAL_D04 = {
  id: "d04",
  examNumber: 14,
  title: "Đề cuối kì số 14",
  durationMinutes: 60,
  source: "Đề cuối kì LTTCTT số 14 – Có giải chi tiết (Giáo trình NXB ĐH KTQD 2016)",
  questions: [
    {
      id: "f-d04-q001",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Khoản mục nào sau đây là nợ phải trả trên bảng cân đối kế toán của ngân hàng?",
      options: [
        { key: "A", text: "Tiền vay chiết khấu" },
        { key: "B", text: "Tiền dự trữ" },
        { key: "C", text: "Chứng khoán chính phủ" },
        { key: "D", text: "Tiền cho vay" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 1",
      explanation: {
        correctReason: "Tiền vay chiết khấu (vay tái chiết khấu từ NHTW) là khoản vốn ngân hàng đi vay nên thuộc bên Nguồn vốn (Nợ phải trả) trên bảng cân đối kế toán của NHTM.",
        wrongReasons: {
          B: "Tiền dự trữ (tiền mặt tại quỹ và tiền gửi tại NHTW) thuộc bên Tài sản.",
          C: "Chứng khoán chính phủ do ngân hàng nắm giữ thuộc bên Tài sản.",
          D: "Tiền cho vay khách hàng thuộc bên Tài sản sinh lời chính của ngân hàng."
        },
        tip: "Bên Nguồn vốn (Nợ phải trả + VCSH): tiền gửi, tiền vay (vay chiết khấu, vay liên ngân hàng), vốn tự có; Bên Tài sản: dự trữ, chứng khoán, cho vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q002",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có tỷ suất coupon thấp hơn lãi suất trên thị trường sẽ được bán với giá nào?",
      options: [
        { key: "A", text: "Bằng mệnh giá" },
        { key: "B", text: "Thấp hơn mệnh giá" },
        { key: "C", text: "Cao hơn mệnh giá" },
        { key: "D", text: "Không xác định được giá" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 2",
      explanation: {
        correctReason: "Khi tỷ suất coupon ($i_c$) thấp hơn lãi suất thị trường ($YTM$), trái phiếu kém hấp dẫn hơn so với các trái phiếu mới phát hành, nên thị giá trái phiếu phải giảm xuống thấp hơn mệnh giá ($P < F$) để lợi tức hoàn vốn đạt bằng lãi suất thị trường.",
        wrongReasons: {
          A: "Bán bằng mệnh giá chỉ khi $i_c = YTM$.",
          C: "Bán cao hơn mệnh giá chỉ khi $i_c > YTM$.",
          D: "Hoàn toàn xác định được quan hệ giữa giá bán và mệnh giá."
        },
        tip: "$i_c < i_{\\text{thị trường}} \\Rightarrow P < F$ (bán chiết khấu / thấp hơn mệnh giá)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q003",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Ngân hàng TNHH một thành viên Đại Dương không huy động vốn bằng hình thức nào sau đây?",
      options: [
        { key: "A", text: "Phát hành cổ phiếu" },
        { key: "B", text: "Phát hành chứng chỉ tiền gửi" },
        { key: "C", text: "Vay Ngân hàng trung ương" },
        { key: "D", text: "Phát hành trái phiếu" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 3",
      explanation: {
        correctReason: "Theo Luật Doanh nghiệp và Luật Các tổ chức tín dụng, chỉ công ty cổ phần (ngân hàng TMCP) mới được quyền phát hành cổ phiếu. Ngân hàng TNHH một thành viên không được phát hành cổ phiếu.",
        wrongReasons: {
          B: "Ngân hàng TNHH một thành viên vẫn được phát hành chứng chỉ tiền gửi (CDs) để huy động vốn.",
          C: "Vẫn được vay tái cấp vốn/tái chiết khấu từ Ngân hàng Trung ương.",
          D: "Vẫn được phát hành trái phiếu theo quy định pháp luật."
        },
        tip: "Công ty/Ngân hàng TNHH không được phát hành cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q004",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 3,
      type: "mcq",
      question: "Những khoản mục thu trong cân đối của NSNN bao gồm:",
      options: [
        { key: "A", text: "Thu bù đắp thiếu hụt của NSNN" },
        { key: "B", text: "Thuế, sở hữu tài sản, phí và lệ phí, phát hành trái phiếu chính phủ" },
        { key: "C", text: "Thuế, sở hữu tài sản, phí và lệ phí, lợi tức cổ phần của Nhà nước" },
        { key: "D", text: "Lệ phí và các khoản viện trợ có hoàn lại" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 4",
      explanation: {
        correctReason: "Thu trong cân đối NSNN gồm các khoản thu không hoàn trả trực tiếp như thuế, phí và lệ phí, thu từ sở hữu tài sản, lợi tức cổ phần của Nhà nước, viện trợ không hoàn lại...",
        wrongReasons: {
          A: "Thu bù đắp thiếu hụt NSNN (vay nợ) là nguồn tài trợ bội chi, không nằm trong thu cân đối NSNN.",
          B: "Phát hành trái phiếu chính phủ là vay nợ bù đắp thâm hụt, không phải thu trong cân đối.",
          D: "Các khoản viện trợ có hoàn lại (vay ưu đãi) là nợ vay, không thuộc thu trong cân đối."
        },
        tip: "Thu trong cân đối NSNN không bao gồm các khoản vay nợ (phát hành TPCP, viện trợ có hoàn lại)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q005",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 2,
      type: "mcq",
      question: "Điều nào sau đây không đúng khi nhắc tới hệ thống tài chính?",
      options: [
        { key: "A", text: "Hệ thống tài chính san sẻ rủi ro với chủ thể tham gia thị trường" },
        { key: "B", text: "Hệ thống tài chính hạn chế vấn đề thông tin bất cân xứng" },
        { key: "C", text: "Hệ thống tài chính gia tăng chi phí cơ hội" },
        { key: "D", text: "Hệ thống tài chính thực hiện các chức năng về cung cấp phương tiện thanh toán" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 5",
      explanation: {
        correctReason: "Hệ thống tài chính giúp kết nối vốn nhàn rỗi vào các cơ hội đầu tư sinh lời, làm giảm chi phí giao dịch và giảm chi phí cơ hội của việc nắm giữ vốn nhàn rỗi, chứ không làm gia tăng chi phí cơ hội.",
        wrongReasons: {
          A: "Đúng vì hệ thống tài chính cung cấp công cụ đa dạng hóa và chia sẻ rủi ro.",
          B: "Đúng vì các trung gian tài chính và quy định minh bạch thông tin giúp giảm bất cân xứng thông tin.",
          D: "Đúng vì hệ thống ngân hàng và thanh toán cung cấp phương tiện thanh toán cho nền kinh tế."
        },
        tip: "Hệ thống tài chính giúp GIẢM chi phí giao dịch và GIẢM chi phí cơ hội, không làm gia tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q006",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 2,
      type: "mcq",
      question: "Việc làm giảm rủi ro bằng mua tài sản mà thu nhập của chúng không phải lúc nào cũng thay đổi cùng chiều gọi là?",
      options: [
        { key: "A", text: "Hoạt động trung gian môi giới" },
        { key: "B", text: "Hoạt động đa dạng hóa danh mục đầu tư" },
        { key: "C", text: "Hoạt động chiết khấu" },
        { key: "D", text: "Hoạt động can thiệp vào đầu tư" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 6",
      explanation: {
        correctReason: "Đa dạng hóa danh mục đầu tư (diversification) là việc phân bổ vốn vào nhiều loại tài sản có tỷ suất sinh lời không biến động cùng chiều hoàn toàn (không bỏ tất cả trứng vào một giỏ), giúp giảm rủi ro tổng thể của danh mục.",
        wrongReasons: {
          A: "Hoạt động môi giới là làm trung gian kết nối bên mua và bên bán chứng khoán để hưởng phí.",
          C: "Chiết khấu là việc mua lại giấy tờ có giá trước hạn với giá thấp hơn mệnh giá.",
          D: "Không phải thuật ngữ tài chính mô tả cơ chế giảm rủi ro này."
        },
        tip: "Mua nhiều tài sản không biến động cùng chiều để giảm rủi ro = Đa dạng hóa danh mục đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q007",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 3,
      type: "mcq",
      question: "Tỷ lệ thâm hụt NSNN ở Việt Nam được Quốc hội quyết định là không được vượt quá",
      options: [
        { key: "A", text: "4% so với GDP" },
        { key: "B", text: "5% so với GDP" },
        { key: "C", text: "10% so với GDP" },
        { key: "D", text: "3% so với GDP" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 7",
      explanation: {
        correctReason: "Theo giáo trình LTTCTT (NXB ĐH KTQD 2016), tỷ lệ bội chi (thâm hụt) NSNN ở Việt Nam theo định hướng/quyết định của Quốc hội thường được khống chế ở mức không vượt quá $5\\%$ GDP.",
        wrongReasons: {
          A: "Không phải mốc trần kinh điển trong giáo trình.",
          C: "Mức 10% GDP quá cao, gây mất ổn định vĩ mô và nợ công.",
          D: "3% GDP là tiêu chuẩn Hiệp ước Maastricht của Khu vực đồng tiền chung châu Âu (Eurozone), không phải mốc giáo trình nêu cho Việt Nam."
        },
        tip: "Chuẩn Eurozone (Maastricht) = $3\\%$ GDP; Chuẩn giáo trình LTTCTT cho Việt Nam = $5\\%$ GDP."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q008",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 2,
      type: "mcq",
      question: "Nguyên nhân chính của cuộc khủng hoảng tài chính 2007-2008 là gì?",
      options: [
        { key: "A", text: "Các ngân hàng đầu tư cho vay dưới chuẩn" },
        { key: "B", text: "Cá nhân và hộ gia đình muốn sở hữu nhiều bất động sản" },
        { key: "C", text: "Các nhà đầu tư quá mạo hiểm và rủi ro khi đầu tư trên thị trường chứng khoán" },
        { key: "D", text: "Các ngân hàng thương mại bán các khoản nợ dưới chuẩn cho ngân hàng đầu tư và các khoản đó được đóng gói thành các sản phẩm tài chính được xếp hạng tín nhiệm cao hơn thực tế" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 8",
      explanation: {
        correctReason: "Nguyên nhân trực tiếp cốt lõi của khủng hoảng 2007–2008 là các NHTM cho vay thế chấp bất động sản dưới chuẩn rồi bán lại cho ngân hàng đầu tư để chứng khoán hóa, đóng gói thành các sản phẩm phái sinh/chứng khoán phức tạp (MBS, CDO) được các tổ chức xếp hạng tín nhiệm đánh giá cao hơn thực tế; khi bong bóng nhà đất vỡ, hàng loạt sản phẩm này mất giá gây đổ vỡ dây chuyền.",
        wrongReasons: {
          A: "NHTM và công ty cho vay thế chấp mới là bên trực tiếp cho vay dưới chuẩn rồi bán lại cho ngân hàng đầu tư.",
          B: "Chỉ là một yếu tố tâm lý phía cầu, không phải nguyên nhân hệ thống cốt lõi.",
          C: "Không giải thích cơ chế chứng khoán hóa nợ dưới chuẩn gây khủng hoảng."
        },
        tip: "Khủng hoảng 2007–2008 = Nợ thế chấp dưới chuẩn + Chứng khoán hóa (MBS/CDO) + Xếp hạng tín nhiệm cao hơn thực tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q009",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Đặc điểm nào sau đây là sai khi nhắc tới trái phiếu?",
      options: [
        { key: "A", text: "Người nắm giữ trái phiếu là người sở hữu một phần doanh nghiệp" },
        { key: "B", text: "Trái phiếu là công cụ giúp biến tiết kiệm thành đầu tư" },
        { key: "C", text: "Trái phiếu thường có thời hạn trung hạn, dài hạn" },
        { key: "D", text: "Trái phiếu là công cụ được giao dịch trên thị trường vốn" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 9",
      explanation: {
        correctReason: "Người nắm giữ trái phiếu là chủ nợ của doanh nghiệp/tổ chức phát hành, không phải chủ sở hữu một phần doanh nghiệp (người sở hữu là cổ đông nắm giữ cổ phiếu).",
        wrongReasons: {
          B: "Đúng vì trái phiếu chuyển hóa vốn tiết kiệm thành vốn đầu tư.",
          C: "Đúng vì trái phiếu có kỳ hạn từ 1 năm trở lên (trung và dài hạn).",
          D: "Đúng vì trái phiếu được giao dịch trên thị trường vốn."
        },
        tip: "Trái phiếu = Công cụ nợ (chủ nợ), không phải công cụ vốn (chủ sở hữu)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q010",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Giả sử tỷ lệ dự trữ bắt buộc là 5%, trong mô hình lượng tiền cung ứng đơn giản, khi NHTW mua 200 tỷ chứng khoán từ NHTM, lượng tiền cung ứng sẽ:",
      options: [
        { key: "A", text: "Tăng 2000 tỷ" },
        { key: "B", text: "Giảm 4000 tỷ" },
        { key: "C", text: "Giảm 2000 tỷ" },
        { key: "D", text: "Tăng 4000 tỷ" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 10",
      explanation: {
        correctReason: "Khi NHTW mua 200 tỷ chứng khoán từ NHTM, dự trữ ($R$) và cơ sở tiền tệ ($MB$) tăng thêm $200$ tỷ. Trong mô hình cung tiền giản đơn, số nhân tiền $m = \\frac{1}{r_d} = \\frac{1}{5\\%} = 20$. Do đó lượng tiền cung ứng tăng thêm $\\Delta M = m \\times \\Delta R = 20 \\times 200 = 4000$ tỷ.",
        wrongReasons: {
          A: "Tính sai số nhân tiền (nhầm $m = 10$).",
          B: "Nhầm chiều tác động: NHTW mua chứng khoán là bơm tiền (tăng cung tiền), không phải giảm.",
          C: "Sai cả chiều tác động lẫn số nhân tiền."
        },
        tip: "Mô hình giản đơn: $\\Delta M = \\frac{1}{r_d} \\times \\Delta R$; NHTW mua = Bơm tiền ($+$), NHTW bán = Hút tiền ($-$)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q011",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Một ngân hàng thương mại có tiền mặt tại két là 2 tỷ, tiền gửi tại NHTW là 8 tỷ, trong đó dự trữ bắt buộc là 1 tỷ. Dự trữ vượt mức của ngân hàng là (tỷ đồng):",
      options: [
        { key: "A", text: "9" },
        { key: "B", text: "8" },
        { key: "C", text: "7" },
        { key: "D", text: "6" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 11",
      explanation: {
        correctReason: "Tổng dự trữ của NHTM gồm tiền mặt tại két và tiền gửi tại NHTW: $R = 2 + 8 = 10$ tỷ đồng. Dự trữ vượt mức bằng Tổng dự trữ trừ Dự trữ bắt buộc: $ER = R - RR = 10 - 1 = 9$ tỷ đồng.",
        wrongReasons: {
          B: "Bỏ sót tiền mặt tại két hoặc trừ sai.",
          C: "Quên cộng tiền mặt tại két ($8 - 1 = 7$).",
          D: "Tính toán sai."
        },
        tip: "Tổng dự trữ $R$ = Tiền mặt tại quỹ + Tiền gửi tại NHTW; $ER = R - RR$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q012",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Khi Ngân hàng Trung ương tăng tỷ lệ dự trữ bắt buộc, lượng tiền cung ứng sẽ:",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Không xác định được" },
        { key: "C", text: "Không thay đổi" },
        { key: "D", text: "Giảm" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 12",
      explanation: {
        correctReason: "Khi NHTW tăng tỷ lệ dự trữ bắt buộc ($r_d$), các NHTM phải giữ lại nhiều dự trữ bắt buộc hơn và cho vay ít đi, làm giảm số nhân tiền ($m$) nên lượng tiền cung ứng ($M^s = m \\times MB$) giảm.",
        wrongReasons: {
          A: "Ngược chiều: tăng tỷ lệ dự trữ bắt buộc là thắt chặt tiền tệ, làm giảm cung tiền.",
          B: "Tác động hoàn toàn xác định được là giảm.",
          C: "Số nhân tiền giảm kéo theo cung tiền giảm chứ không giữ nguyên."
        },
        tip: "Tỷ lệ DTBB $r_d \\uparrow \\Rightarrow$ Số nhân tiền $m \\downarrow \\Rightarrow$ Cung tiền $M^s \\downarrow$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q013",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Thị trường mua bán những công cụ vốn cổ phần là:",
      options: [
        { key: "A", text: "Thị trường trái phiếu" },
        { key: "B", text: "Thị trường tiền tệ" },
        { key: "C", text: "Thị trường hàng hóa" },
        { key: "D", text: "Thị trường vốn" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 13",
      explanation: {
        correctReason: "Công cụ vốn cổ phần (cổ phiếu) là công cụ tài chính dài hạn (không có thời hạn đáo hạn), nên được phát hành và mua bán trên thị trường vốn.",
        wrongReasons: {
          A: "Thị trường trái phiếu chỉ giao dịch các công cụ nợ dài hạn, không giao dịch cổ phiếu.",
          B: "Thị trường tiền tệ chỉ giao dịch các công cụ nợ ngắn hạn (kỳ hạn dưới 1 năm).",
          C: "Thị trường hàng hóa giao dịch hàng hóa vật chất, không phải công cụ tài chính."
        },
        tip: "Cổ phiếu (không kỳ hạn / dài hạn) luôn thuộc Thị trường vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q014",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 2,
      type: "mcq",
      question: "Trong hệ thống tài chính, việc chiếm ưu thế của ................ so với ................ là rõ ràng ở các nước trên thế giới",
      options: [
        { key: "A", text: "Các cơ quan của chính phủ; các thị trường tài chính" },
        { key: "B", text: "Các trung gian tài chính; các thị trường tài chính" },
        { key: "C", text: "Các cơ quan của chính phủ; các trung gian tài chính" },
        { key: "D", text: "Các trung gian tài chính; các cơ quan của chính phủ" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 14",
      explanation: {
        correctReason: "Ở hầu hết các quốc gia trên thế giới, kênh tài chính gián tiếp thông qua các trung gian tài chính (ngân hàng, công ty bảo hiểm, quỹ đầu tư...) chiếm ưu thế rõ rệt hơn so với kênh tài chính trực tiếp qua thị trường tài chính.",
        wrongReasons: {
          A: "Không phải cặp so sánh cấu trúc kênh dẫn vốn trong hệ thống tài chính.",
          C: "Tương tự A, cơ quan chính phủ là cơ quan quản lý, không so sánh ưu thế dẫn vốn theo cặp này.",
          D: "Sai đối tượng so sánh."
        },
        tip: "Tài chính gián tiếp (Trung gian tài chính) luôn chiếm ưu thế hơn tài chính trực tiếp (Thị trường tài chính)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q015",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Mệnh đề nào sau đây là sai?",
      options: [
        { key: "A", text: "Tài sản của ngân hàng là tiền đề tạo thu nhập cho ngân hàng" },
        { key: "B", text: "Một ngân hàng phát hành các khoản nợ phải trả để huy động tiền" },
        { key: "C", text: "Tài sản của ngân hàng chính là việc sử dụng vốn của nó" },
        { key: "D", text: "Vốn chủ sở hữu được ghi nhận là một khoản mục bên tài sản trên bảng cân đối của ngân hàng" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 15",
      explanation: {
        correctReason: "Trên bảng cân đối kế toán của ngân hàng, Vốn chủ sở hữu (vốn tự có) được ghi nhận ở bên Nguồn vốn (cùng với Nợ phải trả), không phải bên Tài sản. Do đó D là mệnh đề sai.",
        wrongReasons: {
          A: "Đúng vì các tài sản sinh lời (cho vay, đầu tư chứng khoán) tạo ra thu nhập chính cho ngân hàng.",
          B: "Đúng vì ngân hàng nhận tiền gửi, phát hành giấy tờ có giá (nợ phải trả) để huy động vốn.",
          C: "Đúng vì bên Tài sản phản ánh cách ngân hàng sử dụng các nguồn vốn huy động được."
        },
        tip: "Bảng cân đối NHTM: Tài sản = Nợ phải trả + Vốn chủ sở hữu (VCSH nằm bên Nguồn vốn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q016",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Người nhận lỗ hoặc lợi tức sau cùng là:",
      options: [
        { key: "A", text: "Cổ đông ưu đãi" },
        { key: "B", text: "Trái chủ" },
        { key: "C", text: "Cổ đông thường" },
        { key: "D", text: "Ngân hàng cho vay" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 16",
      explanation: {
        correctReason: "Cổ đông thường là người có quyền yêu cầu còn lại (residual claimant): chỉ được chia cổ tức sau khi doanh nghiệp đã trả đủ lãi cho chủ nợ (ngân hàng, trái chủ) và cổ tức ưu đãi; khi phá sản cũng chỉ được chia phần tài sản còn lại sau cùng.",
        wrongReasons: {
          A: "Cổ đông ưu đãi được ưu tiên nhận cổ tức và thanh toán tài sản trước cổ đông thường.",
          B: "Trái chủ là chủ nợ, được ưu tiên thanh toán trước mọi cổ đông.",
          D: "Ngân hàng cho vay là chủ nợ, được thanh toán trước cổ đông."
        },
        tip: "Thứ tự ưu tiên thanh toán: Chủ nợ (Ngân hàng, Trái chủ) → Cổ đông ưu đãi → Cổ đông thường (sau cùng)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q017",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 9,
      type: "mcq",
      question: "Nếu mức giá tăng từ 200 ở năm 1 lên 220 ở năm 2, tỷ lệ lạm phát từ năm 1 tới năm 2 là bao nhiêu?",
      options: [
        { key: "A", text: "20%" },
        { key: "B", text: "11%" },
        { key: "C", text: "120%" },
        { key: "D", text: "10%" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 17",
      explanation: {
        correctReason: "Tỷ lệ lạm phát từ năm 1 đến năm 2 là $\\pi = \\frac{P_2 - P_1}{P_1} \\times 100\\% = \\frac{220 - 200}{200} \\times 100\\% = 10\\%$.",
        wrongReasons: {
          A: "Lấy hiệu tuyệt đối $220 - 200 = 20$ mà quên chia cho $P_1 = 200$.",
          B: "Sai số tính toán.",
          C: "Nhầm lẫn khi tính chỉ số giá."
        },
        tip: "$\\pi = \\frac{220 - 200}{200} \\times 100\\% = 10\\%$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q018",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 3,
      type: "mcq",
      question: "Số tiền phải nộp cho ngân sách nhà nước để đăng ký kết hôn:",
      options: [
        { key: "A", text: "Phí" },
        { key: "B", text: "Lệ phí" },
        { key: "C", text: "Thuế" },
        { key: "D", text: "Thu bù đắp thiếu hụt của NSNN" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 18",
      explanation: {
        correctReason: "Khoản tiền nộp cho cơ quan nhà nước khi làm thủ tục đăng ký kết hôn (hộ tịch) là lệ phí — khoản thu ấn định gắn liền với việc cơ quan nhà nước cung cấp dịch vụ hành chính công phục vụ công tác quản lý nhà nước.",
        wrongReasons: {
          A: "Phí nhằm bù đắp chi phí cung cấp dịch vụ công (như phí cầu đường, học phí, viện phí), không phải thủ tục hành chính đăng ký hộ tịch.",
          C: "Thuế là khoản đóng góp bắt buộc không mang tính hoàn trả trực tiếp theo từng dịch vụ hành chính cụ thể.",
          D: "Thu bù đắp thiếu hụt NSNN là các khoản vay nợ của Chính phủ."
        },
        tip: "Các thủ tục hành chính nhà nước (đăng ký kết hôn, hộ tịch, cấp giấy phép, trước bạ...) → Lệ phí."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q019",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Điều nào dưới đây không phải là vai trò của thị trường tài chính?",
      options: [
        { key: "A", text: "Là môi trường để thực hiện các chính sách kinh tế vĩ mô" },
        { key: "B", text: "Khuyến khích chuyên môn hóa sản xuất" },
        { key: "C", text: "Nâng cao hiệu quả sử dụng vốn" },
        { key: "D", text: "Tích lũy và tập trung vốn" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 19",
      explanation: {
        correctReason: "Khuyến khích chuyên môn hóa sản xuất và phân công lao động là vai trò kinh điển của tiền tệ (nhờ chức năng phương tiện trao đổi giảm chi phí giao dịch), không phải vai trò đặc trưng của thị trường tài chính.",
        wrongReasons: {
          A: "Là một trong các vai trò quan trọng của thị trường tài chính (ví dụ NHTW thực hiện OMO trên thị trường tiền tệ).",
          C: "Là vai trò cốt lõi của thị trường tài chính thông qua phân bổ vốn vào dự án hiệu quả nhất.",
          D: "Là vai trò cơ bản của thị trường tài chính (huy động, tích tụ và tập trung nguồn vốn xã hội)."
        },
        tip: "Khuyến khích chuyên môn hóa sản xuất → Vai trò của TIỀN TỆ (không phải thị trường tài chính)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q020",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Đặc điểm của cổ phiếu ưu đãi là:",
      options: [
        { key: "A", text: "Được quyền tham gia quản lí doanh nghiệp" },
        { key: "B", text: "Lợi tức cổ phiếu ưu đãi thường cao hơn lợi tức cổ phiếu thường" },
        { key: "C", text: "Pha loãng quyền biểu quyết" },
        { key: "D", text: "Lợi tức cổ phiếu ưu đãi thường cao hơn lợi tức trái phiếu" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 20",
      explanation: {
        correctReason: "Cổ phiếu ưu đãi có mức độ rủi ro cao hơn trái phiếu (khi doanh nghiệp phá sản, cổ đông ưu đãi chỉ được thanh toán sau các chủ nợ/trái chủ), do đó nhà đầu tư đòi hỏi tỷ suất lợi tức cổ phiếu ưu đãi thường cao hơn lợi tức trái phiếu.",
        wrongReasons: {
          A: "Cổ phiếu ưu đãi cổ tức thông thường không có quyền biểu quyết, không tham gia quản lý doanh nghiệp.",
          B: "Cổ phiếu thường có rủi ro cao hơn cổ phiếu ưu đãi nên lợi tức kỳ vọng của cổ phiếu thường mới cao hơn cổ phiếu ưu đãi.",
          C: "Vì không có quyền biểu quyết nên phát hành cổ phiếu ưu đãi không làm pha loãng quyền biểu quyết của cổ đông hiện hữu."
        },
        tip: "Mức độ rủi ro & lợi tức kỳ vọng tăng dần: Trái phiếu < Cổ phiếu ưu đãi < Cổ phiếu thường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q021",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 1,
      type: "mcq",
      question: "Trong chế độ bản vị tiền giấy không chuyển đổi ra vàng:",
      options: [
        { key: "A", text: "Vàng chỉ được sử dụng để thanh toán các khoản nợ quốc tế" },
        { key: "B", text: "Vàng vẫn được sử dụng làm tiền tệ" },
        { key: "C", text: "Mức giá cả chung trong nền kinh tế sẽ tăng cao" },
        { key: "D", text: "Giá trị thực tế của đồng tiền phụ thuộc vào lượng vàng quy đổi" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 21",
      explanation: {
        correctReason: "Theo giáo trình, trong chế độ bản vị tiền giấy không chuyển đổi ra vàng, vàng rút khỏi lưu thông tiền tệ trong nước và chỉ còn được dùng làm dự trữ hoặc thanh toán các khoản nợ quốc tế; giá trị của đồng tiền giấy phụ thuộc vào sức mua thực tế của nó.",
        wrongReasons: {
          B: "Vàng không còn được sử dụng trực tiếp làm tiền tệ trong lưu thông nội địa.",
          C: "Chế độ tiền giấy không mặc nhiên gây tăng giá cao nếu NHTW kiểm soát tốt cung tiền.",
          D: "Tiền giấy không được chuyển đổi ra vàng nên giá trị của nó không phụ thuộc vào lượng vàng quy đổi."
        },
        tip: "Bản vị tiền giấy không đổi ra vàng → Vàng rút khỏi lưu thông nội địa, chỉ dùng thanh toán quốc tế/dự trữ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q022",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Ngân hàng Nhà nước quyết định chi 100 tỷ đồng sửa chữa trụ sở, việc này tác động đến cơ sở tiền tệ (MB)",
      options: [
        { key: "A", text: "Tăng" },
        { key: "B", text: "Không đổi" },
        { key: "C", text: "Không có cơ sở xác định" },
        { key: "D", text: "Giảm" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 22",
      explanation: {
        correctReason: "Khi Ngân hàng Nhà nước (NHTW) chi 100 tỷ đồng để thanh toán chi phí sửa chữa trụ sở, số tiền này đi trực tiếp từ NHTW ra lưu thông (làm tăng tiền mặt ngoài ngân hàng $C$ hoặc tăng tiền gửi/dự trữ $R$ của NHTM nơi nhà thầu mở tài khoản), khiến cơ sở tiền tệ $MB = C + R$ tăng lên.",
        wrongReasons: {
          B: "Sai vì mọi khoản chi tiêu/mua tài sản của NHTW đều bơm tiền cơ sở ra nền kinh tế.",
          C: "Hoàn toàn xác định được chiều tăng của $MB$.",
          D: "Ngược chiều: chỉ khi NHTW thu tiền về (bán tài sản/chứng khoán) thì $MB$ mới giảm."
        },
        tip: "NHTW chi tiền ra nền kinh tế (mua tài sản, sửa trụ sở...) → $MB$ tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q023",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 3,
      type: "mcq",
      question: "Chi đầu tư phát triển của NSNN sẽ được bảo đảm bằng nguồn thu",
      options: [
        { key: "A", text: "Toàn bộ phần thu trong cân đối NSNN" },
        { key: "B", text: "Một phần thu trong cân đối NSNN + Toàn bộ phần thu bù đắp thâm hụt NSNN" },
        { key: "C", text: "Toàn bộ phần thu bù đắp thâm hụt NSNN" },
        { key: "D", text: "Một phần thu trong cân đối NSNN + Một phần thu bù đắp thâm hụt NSNN" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 23",
      explanation: {
        correctReason: "Theo nguyên tắc cân đối NSNN (Luật NSNN), thu trong cân đối phải đảm bảo trang trải toàn bộ chi thường xuyên và để dành một phần tích lũy cho chi đầu tư phát triển; phần thiếu hụt còn lại của chi đầu tư phát triển được bù đắp bằng nguồn thu vay bù đắp thâm hụt NSNN.",
        wrongReasons: {
          A: "Thu trong cân đối còn phải chi cho chi thường xuyên và trả nợ lãi, không thể dành toàn bộ cho chi đầu tư phát triển.",
          B: "Không đúng theo đáp án chuẩn của đề gốc (D: một phần thu trong cân đối + một phần thu bù đắp thâm hụt).",
          C: "Chi đầu tư phát triển còn có nguồn từ phần tích lũy của thu trong cân đối NSNN, không chỉ từ vay bù đắp bội chi."
        },
        tip: "Chi thường xuyên = Thu trong cân đối; Chi đầu tư phát triển = Một phần thu trong cân đối + Một phần thu bù đắp thâm hụt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q024",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 5,
      type: "multi",
      question: "Một trái phiếu bị đánh tụt xếp hạng tín dụng. Điều này có nghĩa là gì?",
      options: [
        { key: "A", text: "Rủi ro của trái phiếu tăng lên" },
        { key: "B", text: "Giá trái phiếu tăng lên" },
        { key: "C", text: "Giá trái phiếu giảm xuống" },
        { key: "D", text: "Rủi ro của trái phiếu giảm xuống" }
      ],
      correct: ["A", "C"],
      source: "Đề cuối kì số 14 – Câu 24",
      explanation: {
        correctReason: "Khi một trái phiếu bị hạ bậc xếp hạng tín dụng, điều đó phản ánh rủi ro vỡ nợ của tổ chức phát hành tăng lên (A). Do rủi ro tăng, cầu trái phiếu giảm mạnh làm thị giá trái phiếu giảm xuống (C) và lợi tức yêu cầu tăng lên.",
        wrongReasons: {
          B: "Ngược chiều: rủi ro tăng làm nhà đầu tư bán tháo khiến giá trái phiếu giảm, không tăng.",
          D: "Ngược chiều: bị tụt hạng tín dụng nghĩa là rủi ro tăng lên, không phải giảm xuống."
        },
        tip: "Hạ bậc tín dụng → Rủi ro vỡ nợ $\\uparrow$ → Cầu trái phiếu $\\downarrow$ → Giá trái phiếu $\\downarrow$ (chọn cả A và C)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q025",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 9,
      type: "mcq",
      question: "Lạm phát tăng lên không gây ra điều gì sau đây?",
      options: [
        { key: "A", text: "Thu nhập thực tế giảm đi" },
        { key: "B", text: "Chi phí thực đơn tăng" },
        { key: "C", text: "Chi phí mòn giày giảm" },
        { key: "D", text: "Sự gia tăng trong mức giá cả" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 25",
      explanation: {
        correctReason: "Khi lạm phát tăng, chi phí cơ hội của việc giữ tiền mặt tăng nên người dân giữ ít tiền mặt hơn và phải đi rút tiền/giao dịch ngân hàng thường xuyên hơn, làm chi phí mòn giày (shoeleather cost) TĂNG lên chứ không giảm đi.",
        wrongReasons: {
          A: "Lạm phát làm giảm sức mua của tiền, khiến thu nhập thực tế giảm nếu thu nhập danh nghĩa không tăng kịp.",
          B: "Doanh nghiệp phải thường xuyên in lại bảng giá, thực đơn nên chi phí thực đơn tăng.",
          D: "Bản chất của lạm phát là sự gia tăng liên tục của mức giá chung."
        },
        tip: "Lạm phát tăng → Chi phí mòn giày TĂNG và Chi phí thực đơn TĂNG."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q026",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Khi doanh nghiệp bổ sung vốn bằng cách phát hành trái phiếu, điều này đồng nghĩa doanh nghiệp đã tham gia thị trường",
      options: [
        { key: "A", text: "Thị trường phi chính thức" },
        { key: "B", text: "Thị trường tiền tệ" },
        { key: "C", text: "Thị trường vốn cổ phần" },
        { key: "D", text: "Thị trường nợ" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 26",
      explanation: {
        correctReason: "Trái phiếu là một công cụ nợ (xác nhận nghĩa vụ trả nợ gốc và lãi của tổ chức phát hành), nên khi phát hành trái phiếu để huy động vốn, doanh nghiệp đang tham gia vào thị trường nợ.",
        wrongReasons: {
          A: "Phát hành trái phiếu doanh nghiệp là hoạt động trên thị trường tài chính chính thức.",
          B: "Trái phiếu có kỳ hạn trung và dài hạn nên thuộc thị trường vốn, không phải thị trường tiền tệ.",
          C: "Phát hành cổ phiếu mới là tham gia thị trường vốn cổ phần."
        },
        tip: "Phát hành trái phiếu = Thị trường nợ; Phát hành cổ phiếu = Thị trường vốn cổ phần."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q027",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Nếu chính phủ tài trợ chi tiêu bằng cách phát hành các công cụ nợ ra ngoài công chúng, lượng tiền cơ sở sẽ .............. và lượng tiền cung ứng sẽ ..............",
      options: [
        { key: "A", text: "Giảm, tăng" },
        { key: "B", text: "Tăng, tăng" },
        { key: "C", text: "Không đổi, không đổi" },
        { key: "D", text: "Tăng, giảm" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 27",
      explanation: {
        correctReason: "Khi Chính phủ vay nợ từ công chúng (bán trái phiếu cho dân cư, doanh nghiệp) rồi dùng số tiền đó để chi tiêu trả lại cho công chúng, tiền chỉ luân chuyển trong khu vực công chúng và NHTM mà không có sự phát hành tiền mới từ NHTW. Do đó cơ sở tiền tệ ($MB$) không đổi và lượng tiền cung ứng ($M^s$) cũng không đổi.",
        wrongReasons: {
          A: "Sai vì không làm giảm $MB$ hay tăng $M^s$.",
          B: "Chỉ khi Chính phủ bán trái phiếu cho NHTW (tiền tệ hóa thâm hụt) thì $MB$ và $M^s$ mới tăng.",
          D: "Sai vì cả hai đại lượng đều không thay đổi."
        },
        tip: "Chính phủ vay dân (công chúng) → $MB$ và $M^s$ không đổi; Chính phủ vay NHTW → $MB$ và $M^s$ tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q028",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Trong bảng tổng kết tài sản rút gọn của Ngân hàng Trung ương, bên nguồn vốn của Ngân hàng Trung ương bao gồm",
      options: [
        { key: "A", text: "Dự trữ và các khoản cho vay chiết khấu" },
        { key: "B", text: "Chứng khoán chính phủ và các khoản cho vay chiết khấu" },
        { key: "C", text: "Tiền mặt đang lưu thông ngoài hệ thống ngân hàng và các khoản cho vay chiết khấu" },
        { key: "D", text: "Tiền mặt lưu thông ngoài hệ thống ngân hàng và dự trữ" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 28",
      explanation: {
        correctReason: "Trong bảng cân đối kế toán rút gọn của NHTW, bên Nguồn vốn (Nợ phải trả tiền tệ) bao gồm: Tiền mặt đang lưu thông ngoài hệ thống ngân hàng ($C$) và Dự trữ của các NHTM ($R$) — tổng của chúng chính là cơ sở tiền tệ $MB = C + R$.",
        wrongReasons: {
          A: "Các khoản cho vay chiết khấu nằm ở bên Tài sản của NHTW.",
          B: "Cả chứng khoán chính phủ và cho vay chiết khấu đều nằm ở bên Tài sản của NHTW.",
          C: "Cho vay chiết khấu nằm ở bên Tài sản của NHTW."
        },
        tip: "Bảng cân đối rút gọn NHTW: Tài sản = Chứng khoán + Cho vay chiết khấu; Nguồn vốn = $C + R = MB$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q029",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 1,
      type: "mcq",
      question: "Việc đưa ra định nghĩa về tiền trở nên khó khăn ................ vì tốc độ đổi mới tài chính ................",
      options: [
        { key: "A", text: "Nhiều hơn – chậm hơn" },
        { key: "B", text: "Nhiều hơn – nhanh hơn" },
        { key: "C", text: "Ít hơn – chậm hơn" },
        { key: "D", text: "Ít hơn – nhanh hơn" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 29",
      explanation: {
        correctReason: "Do tốc độ đổi mới tài chính ngày càng diễn ra nhanh hơn, liên tục xuất hiện các công cụ và tài sản tài chính mới có tính thanh khoản cao gần giống tiền (như tài khoản quỹ thị trường tiền tệ, ví điện tử...), nên ranh giới giữa tiền và tài sản phi tiền ngày càng mờ nhạt, làm việc định nghĩa và đo lường tiền tệ trở nên khó khăn nhiều hơn.",
        wrongReasons: {
          A: "Tốc độ đổi mới tài chính đang diễn ra nhanh hơn, không phải chậm hơn.",
          C: "Sai cả hai vế so với thực tiễn tài chính hiện đại.",
          D: "Đổi mới tài chính nhanh hơn làm việc định nghĩa tiền khó khăn nhiều hơn, không phải ít hơn."
        },
        tip: "Đổi mới tài chính càng NHANH → Định nghĩa và đo lường tiền càng KHÓ NHIỀU HƠN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q030",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Khi một NHTM nhận thêm tiền gửi",
      options: [
        { key: "A", text: "Chứng khoán của Ngân hàng tăng lên đúng bằng số tiền gửi đó" },
        { key: "B", text: "Tiền gửi thanh toán của Ngân hàng giảm xuống đúng bằng số tiền gửi đó" },
        { key: "C", text: "Tiền cho vay của Ngân hàng tăng lên đúng bằng số tiền gửi đó" },
        { key: "D", text: "Dự trữ của Ngân hàng tăng lên đúng bằng số tiền gửi đó" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 30",
      explanation: {
        correctReason: "Khi NHTM nhận thêm một khoản tiền gửi, cả Tiền gửi (bên Nguồn vốn) và Dự trữ (bên Tài sản) của ngân hàng đều tăng lên đúng bằng số tiền gửi đó.",
        wrongReasons: {
          A: "Ngân hàng chưa tự động tăng chứng khoán bằng 100% tiền gửi.",
          B: "Tiền gửi thanh toán tăng chứ không giảm.",
          C: "Ngân hàng phải trích dự trữ bắt buộc nên không thể cho vay toàn bộ 100% số tiền gửi mới."
        },
        tip: "Nhận thêm tiền gửi $\\Delta D \\Rightarrow$ Dự trữ tăng ngay $\\Delta R = \\Delta D$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q031",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 3,
      type: "mcq",
      question: "Chính sách tài khóa của Việt Nam thường được hoạch định theo hướng là",
      options: [
        { key: "A", text: "Chính sách tài khóa thắt chặt" },
        { key: "B", text: "Chính sách tài khóa trung lập" },
        { key: "C", text: "Chính sách tài khóa thắt chặt có kiểm soát" },
        { key: "D", text: "Chính sách tài khóa mở rộng" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 31",
      explanation: {
        correctReason: "Trong quá trình công nghiệp hóa và phát triển hạ tầng, Việt Nam thường xuyên duy trì bội chi NSNN (chi tiêu lớn hơn thu ngân sách) để tăng chi đầu tư phát triển, do đó chính sách tài khóa thường được hoạch định theo hướng mở rộng.",
        wrongReasons: {
          A: "Chính sách tài khóa thắt chặt (giảm chi, tăng thuế) chỉ áp dụng ngắn hạn khi kiềm chế lạm phát nóng.",
          B: "Chính sách trung lập (thu bằng chi) không phải xu hướng thường xuyên của Việt Nam.",
          C: "Không phải định hướng dài hạn thường xuyên nêu trong giáo trình."
        },
        tip: "Việt Nam thường xuyên bội chi cho đầu tư phát triển → Chính sách tài khóa mở rộng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q032",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 2,
      type: "mcq",
      question: "Thời gian và tiền bạc được sử dụng để thực hiện các giao dịch tài chính được gọi là:",
      options: [
        { key: "A", text: "Trung gian tài chính" },
        { key: "B", text: "Các dịch vụ thanh khoản" },
        { key: "C", text: "Lợi thế nhờ quy mô" },
        { key: "D", text: "Các chi phí giao dịch" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 32",
      explanation: {
        correctReason: "Chi phí giao dịch (transaction costs) là toàn bộ thời gian và tiền bạc bỏ ra để tìm kiếm đối tác, thương lượng, soạn thảo hợp đồng và thực hiện các giao dịch tài chính.",
        wrongReasons: {
          A: "Trung gian tài chính là các tổ chức giúp giảm chi phí giao dịch, không phải bản thân chi phí đó.",
          B: "Dịch vụ thanh khoản là dịch vụ giúp khách hàng dễ dàng thanh toán và chuyển đổi tài sản ra tiền.",
          C: "Lợi thế nhờ quy mô là cơ chế giúp trung gian tài chính giảm chi phí giao dịch."
        },
        tip: "Thời gian + Tiền bạc để thực hiện giao dịch tài chính = Chi phí giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q033",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu có tỷ suất coupon bằng với lãi suất trên thị trường sẽ được bán với giá nào?",
      options: [
        { key: "A", text: "Bằng mệnh giá" },
        { key: "B", text: "Thấp hơn mệnh giá" },
        { key: "C", text: "Cao hơn mệnh giá" },
        { key: "D", text: "Không xác định được giá" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 33",
      explanation: {
        correctReason: "Khi tỷ suất coupon bằng với lãi suất thị trường ($i_c = YTM$), giá trị hiện tại của các dòng tiền trái phiếu chiết khấu theo $YTM$ đúng bằng mệnh giá ($P = F$).",
        wrongReasons: {
          B: "Chỉ xảy ra khi $i_c < YTM$.",
          C: "Chỉ xảy ra khi $i_c > YTM$.",
          D: "Hoàn toàn xác định được giá bằng đúng mệnh giá."
        },
        tip: "$i_c = i_{\\text{thị trường}} \\Rightarrow P = F$ (bán ngang mệnh giá)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q034",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Sở giao dịch chứng khoán",
      options: [
        { key: "A", text: "Giao dịch cổ phiếu của các công ty cổ phần có vốn điều lệ 500 triệu đồng trở lên" },
        { key: "B", text: "Giao dịch các loại chứng khoán không đủ điều kiện niêm yết" },
        { key: "C", text: "Giao dịch các loại chứng khoán đủ điều kiện niêm yết" },
        { key: "D", text: "Chỉ giao dịch cổ phiếu" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 34",
      explanation: {
        correctReason: "Sở giao dịch chứng khoán là thị trường thứ cấp tập trung, chỉ tổ chức giao dịch các loại chứng khoán (cổ phiếu, trái phiếu, chứng chỉ quỹ...) đáp ứng đầy đủ các tiêu chuẩn niêm yết nghiêm ngặt.",
        wrongReasons: {
          A: "Mức vốn điều lệ niêm yết trên Sở GDCK cao hơn rất nhiều (ví dụ hàng chục đến hàng trăm tỷ đồng), không phải 500 triệu đồng.",
          B: "Chứng khoán không đủ điều kiện niêm yết được giao dịch trên thị trường phi tập trung (OTC / UPCoM).",
          D: "Sở GDCK còn giao dịch cả trái phiếu, chứng chỉ quỹ, chứng khoán phái sinh..."
        },
        tip: "Sở GDCK = Chứng khoán ĐỦ điều kiện niêm yết; OTC = Chứng khoán chưa/không đủ điều kiện niêm yết."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q035",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 1,
      type: "mcq",
      question: "Khối tiền tệ L bao gồm:",
      options: [
        { key: "A", text: "Khối tiền tệ M2" },
        { key: "B", text: "Giấy tờ có giá có tính lỏng cao" },
        { key: "C", text: "Tiền gửi tiết kiệm có kỳ hạn tại các NHTM và các định chế tài chính" },
        { key: "D", text: "Khối tiền tệ M3 và các chứng từ có giá có tính lỏng cao" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 14 – Câu 35",
      explanation: {
        correctReason: "Khối tiền tệ $L$ (tổng tài sản lỏng) là thước đo cung tiền rộng nhất, bao gồm toàn bộ khối tiền tệ $M3$ cộng với các chứng từ/giấy tờ có giá ngắn hạn có tính lỏng cao (như tín phiếu kho bạc, thương phiếu, chấp phiếu ngân hàng...).",
        wrongReasons: {
          A: "Chưa đầy đủ vì thiếu phần chênh lệch $M3 - M2$ và các giấy tờ có giá tính lỏng cao.",
          B: "Chưa đầy đủ vì thiếu toàn bộ khối tiền tệ $M3$.",
          C: "Chỉ là một bộ phận nằm trong $M2/M3$, chưa đầy đủ."
        },
        tip: "$L = M3 +$ Các giấy tờ/chứng từ có giá có tính lỏng cao."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q036",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 7,
      type: "mcq",
      question: "Vốn chủ sở hữu:",
      options: [
        { key: "A", text: "Có ảnh hưởng đến quy mô hoạt động của ngân hàng" },
        { key: "B", text: "Luôn lớn hơn 10,5%" },
        { key: "C", text: "Giảm rủi ro thông tin bất cân xứng" },
        { key: "D", text: "Luôn nhỏ hơn 9%" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 36",
      explanation: {
        correctReason: "Vốn chủ sở hữu (vốn tự có) của ngân hàng ảnh hưởng trực tiếp đến quy mô hoạt động (hạn mức tín dụng, giới hạn đầu tư, quy mô tài sản có rủi ro thông qua hệ số CAR) và đóng vai trò tấm đệm hấp thụ thua lỗ.",
        wrongReasons: {
          B: "Không phải lúc nào cũng luôn lớn hơn 10,5%.",
          C: "Không trực tiếp giải quyết vấn đề thông tin bất cân xứng.",
          D: "Không có quy định vốn chủ sở hữu luôn nhỏ hơn 9%."
        },
        tip: "Vốn chủ sở hữu ngân hàng quyết định quy mô hoạt động và khả năng chống đỡ rủi ro."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q037",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 8,
      type: "mcq",
      question: "Khi một ngân hàng thương mại mua chứng khoán của Ngân hàng Trung ương, thì",
      options: [
        { key: "A", text: "Dự trữ ngân hàng tăng và cơ sở tiền tệ tăng" },
        { key: "B", text: "Dự trữ ngân hàng giảm và cơ sở tiền tệ giảm" },
        { key: "C", text: "Dự trữ ngân hàng giảm và cơ sở tiền tệ tăng" },
        { key: "D", text: "Dự trữ ngân hàng tăng và cơ sở tiền tệ giảm" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 37",
      explanation: {
        correctReason: "Khi NHTM mua chứng khoán từ NHTW (tức NHTW bán chứng khoán trên thị trường mở), NHTM phải thanh toán bằng cách trích từ tài khoản tiền gửi dự trữ tại NHTW. Do đó dự trữ ngân hàng ($R$) giảm và cơ sở tiền tệ ($MB = C + R$) giảm tương ứng.",
        wrongReasons: {
          A: "Đây là kết quả khi NHTM bán chứng khoán cho NHTW (NHTW mua vào).",
          C: "Dự trữ giảm thì $MB$ phải giảm cùng chiều, không thể tăng.",
          D: "Sai cả hai vế."
        },
        tip: "NHTW bán chứng khoán (= NHTM mua) → Hút tiền về → $R \\downarrow$ và $MB \\downarrow$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q038",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 6,
      type: "mcq",
      question: "Cổ phiếu ghi danh là loại:",
      options: [
        { key: "A", text: "Cổ phiếu được quyền chuyển sang cổ phiếu vô danh" },
        { key: "B", text: "Cổ phiếu được quyền tự do chuyển nhượng" },
        { key: "C", text: "Cổ phiếu có ghi tên người sở hữu" },
        { key: "D", text: "Cổ phiếu không ghi tên người sở hữu" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 14 – Câu 38",
      explanation: {
        correctReason: "Cổ phiếu ghi danh là loại cổ phiếu có ghi rõ họ tên người sở hữu trên tờ cổ phiếu và trong sổ đăng ký cổ đông của doanh nghiệp phát hành.",
        wrongReasons: {
          A: "Không phải định nghĩa của cổ phiếu ghi danh.",
          B: "Cổ phiếu ghi danh thường chịu quy trình/hạn chế chuyển nhượng chặt hơn so với cổ phiếu vô danh.",
          D: "Đây là định nghĩa của cổ phiếu vô danh."
        },
        tip: "Ghi danh = Có ghi tên người sở hữu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q039",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 5,
      type: "mcq",
      question: "Giấy đòi nợ do người bán phát hành yêu cầu người mua thanh toán một khoản tiền vào một thời gian xác định được gọi là",
      options: [
        { key: "A", text: "Lệnh phiếu" },
        { key: "B", text: "Hối phiếu" },
        { key: "C", text: "Tín phiếu kho bạc" },
        { key: "D", text: "Chứng chỉ tiền gửi do ngân hàng thương mại phát hành" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 14 – Câu 39",
      explanation: {
        correctReason: "Hối phiếu là giấy đòi nợ vô điều kiện do người bán chịu (chủ nợ) lập ra, yêu cầu người mua chịu (con nợ) phải thanh toán một số tiền nhất định vào một thời điểm xác định trong tương lai.",
        wrongReasons: {
          A: "Lệnh phiếu là giấy cam kết trả nợ do người mua chịu (con nợ) lập ra.",
          C: "Tín phiếu kho bạc là công cụ nợ ngắn hạn do Chính phủ/Kho bạc phát hành.",
          D: "Chứng chỉ tiền gửi là công cụ huy động vốn của NHTM, không phải giấy đòi nợ thương mại."
        },
        tip: "Người bán lập (đòi nợ) = Hối phiếu; Người mua lập (cam kết trả) = Lệnh phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d04-q040",
      bank: "final",
      examId: "d04",
      examNumber: 14,
      chapter: 5,
      type: "mcq",
      question: "Nhân tố làm giảm cầu trái phiếu:",
      options: [
        { key: "A", text: "Độ rủi ro của cổ phiếu giảm" },
        { key: "B", text: "Mức độ giao động của giá cổ phiếu tăng" },
        { key: "C", text: "Tỷ lệ lạm phát giảm" },
        { key: "D", text: "Thu nhập kỳ vọng của cổ phiếu giảm" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 14 – Câu 40",
      explanation: {
        correctReason: "Khi độ rủi ro của cổ phiếu giảm, cổ phiếu trở nên hấp dẫn hơn tương đối so với trái phiếu. Nhà đầu tư chuyển sang mua cổ phiếu nhiều hơn làm giảm cầu trái phiếu.",
        wrongReasons: {
          B: "Giá cổ phiếu dao động mạnh hơn (rủi ro tăng) khiến nhà đầu tư chuộng trái phiếu hơn → cầu trái phiếu tăng.",
          C: "Lạm phát giảm làm tăng lợi tức thực của trái phiếu → cầu trái phiếu tăng.",
          D: "Thu nhập kỳ vọng của cổ phiếu giảm làm trái phiếu hấp dẫn hơn → cầu trái phiếu tăng."
        },
        tip: "Cổ phiếu bớt rủi ro → Cổ phiếu hấp dẫn hơn → Cầu trái phiếu giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
