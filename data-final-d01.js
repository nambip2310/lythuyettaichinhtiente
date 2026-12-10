// Dữ liệu Đề thi cuối kì số 11 (Kho final - tách biệt hoàn toàn với kho chương)
window.DATA_FINAL_D01 = {
  id: "d01",
  examNumber: 11,
  title: "Đề cuối kì số 11",
  durationMinutes: 60,
  source: "Đề cuối kì LTTCTT số 11 – Có giải chi tiết (Giáo trình NXB ĐH KTQD 2016)",
  questions: [
    {
      id: "f-d01-q001",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Tính lãi suất hoàn vốn của trái phiếu chiết khấu kỳ hạn 2 năm có mệnh giá 2.000.000 đồng và giá tại thời điểm phát hành là 1.800.000 đồng",
      options: [
        { key: "A", text: "4,87%/năm" },
        { key: "B", text: "6,02%/năm" },
        { key: "C", text: "5,72%/năm" },
        { key: "D", text: "5,41%/năm" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 1",
      explanation: {
        correctReason: "Với trái phiếu chiết khấu kỳ hạn $n = 2$ năm: $P = \\frac{F}{(1+i)^2} \\Rightarrow 1.800.000 = \\frac{2.000.000}{(1+i)^2} \\Rightarrow i = \\sqrt{\\frac{2.000.000}{1.800.000}} - 1 \\approx 0{,}05409 \\approx 5{,}41\\%/\\text{năm}$.",
        wrongReasons: {
          A: "Sai kết quả tính căn bậc hai.",
          B: "Sai kết quả (nhầm nếu tính theo lãi đơn chia sai mẫu số).",
          C: "Sai kết quả tính toán."
        },
        tip: "Trái phiếu chiết khấu nhiều năm: $i = (F/P)^{1/n} - 1$. Lưu ý lấy căn bậc $n$, không chia thẳng cho $n$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q002",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 3,
      type: "mcq",
      question: "Nguồn thu quan trọng nhất cho NSNN là:",
      options: [
        { key: "A", text: "Thu từ khâu sản xuất" },
        { key: "B", text: "Thu từ hoạt động dịch vụ" },
        { key: "C", text: "Thu từ nước ngoài" },
        { key: "D", text: "Thu từ khâu lưu thông phân phối" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 2",
      explanation: {
        correctReason: "Theo giáo trình, nguồn thu hình thành và thực hiện trong khâu sản xuất là nguồn thu quan trọng nhất, chiếm tỷ trọng lớn và phản ánh trực tiếp sự tăng trưởng của nền kinh tế.",
        wrongReasons: {
          B: "Hoạt động dịch vụ chỉ là một bộ phận nguồn thu, không giữ vai trò quyết định nhất.",
          C: "Thu từ nước ngoài (vay nợ, viện trợ) mang tính bổ sung, không bền vững.",
          D: "Khâu lưu thông phân phối chỉ thực hiện giá trị được tạo ra từ khâu sản xuất."
        },
        tip: "Sản xuất tạo ra giá trị vật chất mới → nguồn thu bền vững và quan trọng nhất của NSNN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q003",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Hoạt động nào dưới đây liên quan đến tài chính gián tiếp?",
      options: [
        { key: "A", text: "Doanh nghiệp phi tài chính mua cổ phiếu thường được phát hành bởi một công ty khác trên thị trường sơ cấp" },
        { key: "B", text: "Bạn mua bảo hiểm của công ty bảo hiểm" },
        { key: "C", text: "Bạn mua tín phiếu kho bạc từ kho bạc nhà nước" },
        { key: "D", text: "Bạn cho người hàng xóm vay" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 3",
      explanation: {
        correctReason: "Mua bảo hiểm là gửi vốn vào trung gian tài chính (công ty bảo hiểm), sau đó công ty bảo hiểm dùng phí bảo hiểm để đầu tư — đây là kênh tài chính gián tiếp.",
        wrongReasons: {
          A: "Mua trực tiếp cổ phiếu phát hành trên thị trường sơ cấp là tài chính trực tiếp.",
          C: "Mua tín phiếu kho bạc trực tiếp từ tổ chức phát hành là tài chính trực tiếp.",
          D: "Cho vay trực tiếp giữa hai cá nhân không qua trung gian tài chính là tài chính trực tiếp."
        },
        tip: "Có sự tham gia của trung gian tài chính (ngân hàng, công ty bảo hiểm, quỹ đầu tư) → tài chính gián tiếp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q004",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Hình thức nào sau đây là hình thức tổ chức của thị trường sơ cấp?",
      options: [
        { key: "A", text: "OTC" },
        { key: "B", text: "NYSE" },
        { key: "C", text: "NASDAQ" },
        { key: "D", text: "IPO" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 4",
      explanation: {
        correctReason: "IPO (phát hành lần đầu ra công chúng) là hình thức phát hành chứng khoán mới trên thị trường sơ cấp.",
        wrongReasons: {
          A: "OTC là thị trường phi tập trung thuộc thị trường thứ cấp.",
          B: "NYSE (Sở giao dịch chứng khoán New York) là thị trường thứ cấp tập trung.",
          C: "NASDAQ là thị trường giao dịch chứng khoán thứ cấp."
        },
        tip: "IPO = Initial Public Offering → phát hành mới lần đầu → thị trường sơ cấp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q005",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Chọn mệnh đề đúng trong các mệnh đề sau đây:",
      options: [
        { key: "A", text: "Lợi tức do trái phiếu mang lại luôn cố định" },
        { key: "B", text: "Tỷ suất coupon của trái phiếu thường là cố định trong suốt thời gian tồn tại của trái phiếu" },
        { key: "C", text: "Tất cả các loại trái phiếu đều trả lãi" },
        { key: "D", text: "Tỷ suất coupon của trái phiếu bằng với mệnh giá trái phiếu" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 5",
      explanation: {
        correctReason: "Tỷ suất coupon thường được ấn định cố định ngay khi phát hành và giữ nguyên trong suốt thời hạn tồn tại của trái phiếu.",
        wrongReasons: {
          A: "Lợi tức thực tế (tỷ suất sinh lời) của nhà đầu tư thay đổi theo biến động giá thị trường của trái phiếu.",
          C: "Trái phiếu chiết khấu (zero-coupon) không trả lãi định kỳ mà bán thấp hơn mệnh giá.",
          D: "Tỷ suất coupon là tỷ lệ phần trăm (%) tính trên mệnh giá, không bằng mệnh giá."
        },
        tip: "Phân biệt: tỷ suất coupon cố định, còn lợi tức/thị giá biến động theo lãi suất thị trường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q006",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Rủi ro đạo đức là rủi ro",
      options: [
        { key: "A", text: "Xảy ra khi người đi vay sử dụng vốn vay sai mục đích làm gia tăng khả năng mất vốn" },
        { key: "B", text: "Xảy ra trước khi giao dịch" },
        { key: "C", text: "Xảy ra khi người có rủi ro vỡ nợ cao là người có khả năng được lựa chọn để cho vay" },
        { key: "D", text: "Làm gia tăng chi phí giao dịch của khoản vay" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 6",
      explanation: {
        correctReason: "Rủi ro đạo đức xảy ra sau khi giao dịch: người đi vay sử dụng vốn sai mục đích hoặc đầu tư mạo hiểm làm tăng nguy cơ không trả được nợ.",
        wrongReasons: {
          B: "Vấn đề xảy ra trước khi giao dịch là lựa chọn đối nghịch.",
          C: "Mô tả bản chất của lựa chọn đối nghịch, không phải rủi ro đạo đức.",
          D: "Đây là hệ quả của chi phí giao dịch, không phải định nghĩa rủi ro đạo đức."
        },
        tip: "Trước giao dịch = Lựa chọn đối nghịch; Sau giao dịch (dùng vốn sai mục đích) = Rủi ro đạo đức."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q007",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 8,
      type: "mcq",
      question: "Về cơ bản lãi suất tái cấp vốn và tái chiết khấu đều:",
      options: [
        { key: "A", text: "Do các NHTM và các TCTD ban hành" },
        { key: "B", text: "Là việc chiết khấu các giấy tờ có giá" },
        { key: "C", text: "Bằng nhau vì đều là việc chiết khấu giấy tờ có giá" },
        { key: "D", text: "Do NHTW ban hành" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 7",
      explanation: {
        correctReason: "Cả lãi suất tái cấp vốn và lãi suất tái chiết khấu đều là các lãi suất điều hành do Ngân hàng Trung ương ban hành để thực thi chính sách tiền tệ.",
        wrongReasons: {
          A: "NHTM và TCTD là đối tượng vay vốn từ NHTW, không ban hành hai loại lãi suất này.",
          B: "Tái cấp vốn rộng hơn, bao gồm cho vay lại theo hồ sơ tín dụng, không chỉ chiết khấu GTCG.",
          C: "Hai mức lãi suất này thường khác nhau (lãi suất tái cấp vốn thường cao hơn lãi suất tái chiết khấu)."
        },
        tip: "Tái cấp vốn & tái chiết khấu = bộ đôi lãi suất điều hành của NHTW."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q008",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 3,
      type: "mcq",
      question: "Trong các giải pháp nhằm khắc phục thâm hụt NSNN sau đây, giải pháp nào sẽ có ảnh hưởng đến mức cung tiền tệ?",
      options: [
        { key: "A", text: "Phát hành thêm tiền mặt vào lưu thông, phát hành và bán trái phiếu chính phủ cho các NHTM" },
        { key: "B", text: "Phát hành trái phiếu quốc tế" },
        { key: "C", text: "Tăng thuế, cắt giảm chi tiêu" },
        { key: "D", text: "Vay dân cư trong nước thông qua phát hành trái phiếu Chính phủ và tín phiếu Kho bạc" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 8",
      explanation: {
        correctReason: "Phát hành thêm tiền mặt trực tiếp làm tăng cơ sở tiền tệ và cung tiền; bán trái phiếu Chính phủ cho hệ thống NHTM (khi NHTM mua rồi Chính phủ chi tiêu) cũng tác động đến dự trữ và cung tiền.",
        wrongReasons: {
          B: "Vay nợ quốc tế không trực tiếp phát hành nội tệ nếu không đi kèm NHTW mua ngoại tệ.",
          C: "Tăng thuế, giảm chi tiêu chỉ điều chuyển dòng tiền giữa khu vực tư nhân và Nhà nước, không làm thay đổi cung tiền.",
          D: "Vay từ dân cư chỉ chuyển tiền từ công chúng sang Chính phủ rồi chi trở lại, không làm tăng cung tiền."
        },
        tip: "Vay dân cư / tăng thuế = chuyển tiền qua lại; chỉ phát hành tiền hoặc qua hệ thống ngân hàng mới làm đổi cung tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q009",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 1,
      type: "mcq",
      question: "Số lượng tiền tệ trong lưu thông không phụ thuộc vào yếu tố nào sau đây?",
      options: [
        { key: "A", text: "Giá cả hàng hóa và dịch vụ trong lưu thông cao hay thấp" },
        { key: "B", text: "Sự hình thành của các quỹ phúc lợi" },
        { key: "C", text: "Số lượng hàng hóa và dịch vụ được sản xuất và trao đổi trên thị trường" },
        { key: "D", text: "Tốc độ lưu thông trung bình của tiền tệ" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 9",
      explanation: {
        correctReason: "Theo quy luật lưu thông tiền tệ $M = \\frac{P \\times Q}{V}$, lượng tiền cần thiết phụ thuộc vào mức giá ($P$), khối lượng hàng hóa dịch vụ ($Q$) và tốc độ lưu thông tiền tệ ($V$), không phụ thuộc vào việc hình thành các quỹ phúc lợi.",
        wrongReasons: {
          A: "Giá cả ($P$) tỷ lệ thuận với lượng tiền cần thiết.",
          C: "Số lượng hàng hóa, dịch vụ ($Q$) tỷ lệ thuận với lượng tiền cần thiết.",
          D: "Tốc độ lưu thông tiền tệ ($V$) tỷ lệ nghịch với lượng tiền cần thiết."
        },
        tip: "Nhớ công thức $M = P \\times Q / V$: chỉ có 3 biến $P, Q, V$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q010",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 1,
      type: "mcq",
      question: "Trong chế độ bản vị tiền pháp định, giá trị đồng tiền được xác định bởi",
      options: [
        { key: "A", text: "Sức mua của đồng tiền" },
        { key: "B", text: "Vàng" },
        { key: "C", text: "Độ phát triển của nền kinh tế" },
        { key: "D", text: "Ngoại tệ" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 10",
      explanation: {
        correctReason: "Trong chế độ tiền pháp định (tiền giấy không chuyển đổi ra vàng), giá trị của đồng tiền không gắn với vàng mà được xác định bởi sức mua của nó (lượng hàng hóa, dịch vụ mua được).",
        wrongReasons: {
          B: "Gắn với vàng là đặc trưng của chế độ bản vị vàng.",
          C: "Mức độ phát triển kinh tế là yếu tố vĩ mô ảnh hưởng gián tiếp, không phải thước đo trực tiếp xác định giá trị tiền.",
          D: "Gắn với ngoại tệ là đặc trưng của chế độ bản vị ngoại tệ."
        },
        tip: "Tiền pháp định (fiat money) → giá trị = sức mua ($1/P$)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q011",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 3,
      type: "mcq",
      question: "Nguyên nhân khách quan của thâm hụt NSNN có thể là",
      options: [
        { key: "A", text: "Do cơ cấu thu, chi NSNN" },
        { key: "B", text: "Do tác động của dịch bệnh" },
        { key: "C", text: "Do khả năng đầu tư công của Nhà nước" },
        { key: "D", text: "Do khả năng điều hành NSNN" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 11",
      explanation: {
        correctReason: "Dịch bệnh, thiên tai, chu kỳ suy thoái kinh tế là các nguyên nhân khách quan làm giảm nguồn thu và tăng đột biến chi ngân sách.",
        wrongReasons: {
          A: "Cơ cấu thu chi là yếu tố chính sách mang tính chủ quan của Nhà nước.",
          C: "Khả năng/hiệu quả đầu tư công là nguyên nhân chủ quan.",
          D: "Năng lực điều hành NSNN là nguyên nhân chủ quan."
        },
        tip: "Khách quan = thiên tai, dịch bệnh, chu kỳ kinh tế; Chủ quan = cơ cấu thu chi, điều hành."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q012",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Đặc trưng nào không đúng đối với cổ đông ưu đãi?",
      options: [
        { key: "A", text: "Quyền nhận lại phần giá trị tài sản còn lại khi doanh nghiệp phá sản đứng trước cổ đông thường" },
        { key: "B", text: "Thu nhập thường được biết trước" },
        { key: "C", text: "Có quyền chuyển đổi cổ phiếu ưu đãi thành cổ phiếu thường" },
        { key: "D", text: "Có quyền biểu quyết chi phối" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 12",
      explanation: {
        correctReason: "Cổ đông ưu đãi (ưu đãi cổ tức) thông thường không có quyền biểu quyết, nên không có quyền biểu quyết chi phối công ty.",
        wrongReasons: {
          A: "Đúng: khi thanh lý/phá sản, cổ đông ưu đãi được chia tài sản trước cổ đông thường (sau chủ nợ).",
          B: "Đúng: cổ tức ưu đãi thường cố định nên nhà đầu tư biết trước thu nhập.",
          C: "Đúng: nhiều loại cổ phiếu ưu đãi cho phép chuyển đổi sang cổ phiếu thường."
        },
        tip: "Cổ phiếu ưu đãi = ưu tiên cổ tức & chia tài sản, nhưng KHÔNG có quyền biểu quyết."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q013",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 3,
      type: "mcq",
      question: "Thâm hụt NSNN có thể dẫn đến",
      options: [
        { key: "A", text: "Lãi suất thị trường thay đổi nhưng không có cơ sở để xác định chiều hướng" },
        { key: "B", text: "Lãi suất trên thị trường giảm" },
        { key: "C", text: "Lãi suất trên thị trường tăng" },
        { key: "D", text: "Lãi suất trên thị trường không đổi" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 11 – Câu 13",
      explanation: {
        correctReason: "Thâm hụt NSNN buộc Chính phủ tăng vay nợ (phát hành thêm trái phiếu), làm cung trái phiếu tăng (cầu vốn vay tăng), kéo lãi suất thị trường tăng lên.",
        wrongReasons: {
          A: "Chiều hướng tác động theo lý thuyết cung cầu vốn là tăng lãi suất, có cơ sở xác định.",
          B: "Ngược chiều với tác động tăng cầu vốn vay của Chính phủ.",
          D: "Việc phát hành lượng lớn trái phiếu Chính phủ làm dịch chuyển cung trái phiếu nên lãi suất thay đổi."
        },
        tip: "Thâm hụt NSNN → Chính phủ vay nhiều → cầu vốn vay tăng → lãi suất tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q014",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 1,
      type: "mcq",
      question: "Chế độ tiền tệ được xác định không dựa trên căn bản nào sau đây?",
      options: [
        { key: "A", text: "Khối tiền tệ" },
        { key: "B", text: "Đơn vị tiền tệ" },
        { key: "C", text: "Công cụ tiền tệ" },
        { key: "D", text: "Bản vị tiền tệ" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 14",
      explanation: {
        correctReason: "Chế độ tiền tệ gồm 3 yếu tố cơ bản: bản vị tiền tệ, đơn vị tiền tệ và công cụ trao đổi (công cụ tiền tệ). Khối tiền tệ (M1, M2, M3, L) là thước đo lượng cung tiền, không phải yếu tố của chế độ tiền tệ.",
        wrongReasons: {
          B: "Đơn vị tiền tệ là một trong 3 yếu tố cấu thành chế độ tiền tệ.",
          C: "Công cụ tiền tệ (công cụ trao đổi) là yếu tố cấu thành chế độ tiền tệ.",
          D: "Bản vị tiền tệ là yếu tố cốt lõi của chế độ tiền tệ."
        },
        tip: "3 yếu tố chế độ tiền tệ: Bản vị – Đơn vị – Công cụ trao đổi (loại 'Khối tiền tệ')."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q015",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 7,
      type: "mcq",
      question: "Lý do khiến cho sự phá sản ngân hàng được coi là nghiêm trọng đối với nền kinh tế là:",
      options: [
        { key: "A", text: "Các cuộc phá sản ngân hàng làm giảm lượng tiền cung ứng trong nền kinh tế" },
        { key: "B", text: "Một ngân hàng phá sản sẽ gây khó khăn trong việc quản lý các tổ chức tài chính trung gian của chính phủ" },
        { key: "C", text: "Một số lượng nhất định các doanh nghiệp và công chúng bị thiệt hại" },
        { key: "D", text: "Một ngân hàng phá sản sẽ gây nên mối lo sợ về sự phá sản của hàng loạt các ngân hàng khác" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 15",
      explanation: {
        correctReason: "Do đặc thù thông tin không cân xứng và tính liên kết hệ thống, sự sụp đổ của một ngân hàng dễ gây tâm lý hoảng loạn, rút tiền hàng loạt (bank run) và dẫn tới đổ vỡ dây chuyền cả hệ thống ngân hàng.",
        wrongReasons: {
          A: "Đây chỉ là một hệ quả kinh tế thứ phát, không phải lý do cốt lõi về rủi ro hệ thống.",
          B: "Khó khăn quản lý không phải tác hại nghiêm trọng nhất đối với nền kinh tế.",
          C: "Thiệt hại cục bộ cũng xảy ra ở doanh nghiệp thường, chưa giải thích tính đặc thù nghiêm trọng của ngân hàng."
        },
        tip: "Từ khóa đặc trưng của khủng hoảng ngân hàng: hiệu ứng lan truyền / đổ vỡ hàng loạt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q016",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Mệnh đề nào sau đây không đúng khi nói về cổ phiếu thường?",
      options: [
        { key: "A", text: "Thu nhập nhà đầu tư nhận được từ cổ phiếu chỉ gồm cổ tức" },
        { key: "B", text: "Cổ phiếu thường là công cụ tài chính mua bán trên thị trường vốn cổ phần" },
        { key: "C", text: "Cổ phiếu thường có thu nhập không cố định" },
        { key: "D", text: "Người nắm giữ cổ phiếu là chủ sở hữu của doanh nghiệp" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 16",
      explanation: {
        correctReason: "Thu nhập của nhà đầu tư cổ phiếu gồm 2 phần: cổ tức được chia và chênh lệch giá (lãi vốn) khi mua bán cổ phiếu trên thị trường, nên nói 'chỉ gồm cổ tức' là sai.",
        wrongReasons: {
          B: "Đúng: cổ phiếu thường là công cụ chủ yếu của thị trường vốn cổ phần.",
          C: "Đúng: cổ tức phụ thuộc kết quả kinh doanh và giá cổ phiếu biến động liên tục.",
          D: "Đúng: cổ đông là đồng chủ sở hữu doanh nghiệp."
        },
        tip: "Thu nhập cổ phiếu = Cổ tức + Chênh lệch giá (lãi vốn)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q017",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 7,
      type: "mcq",
      question: "Ngân hàng TNHH một thành viên Đại Dương không huy động vốn bằng hình thức nào sau đây?",
      options: [
        { key: "A", text: "Phát hành chứng chỉ tiền gửi" },
        { key: "B", text: "Phát hành cổ phiếu" },
        { key: "C", text: "Phát hành trái phiếu" },
        { key: "D", text: "Vay Ngân hàng trung ương" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 17",
      explanation: {
        correctReason: "Ngân hàng TNHH một thành viên không phải công ty cổ phần nên theo Luật Doanh nghiệp không được quyền phát hành cổ phiếu.",
        wrongReasons: {
          A: "Ngân hàng TNHH vẫn được phát hành chứng chỉ tiền gửi để huy động vốn.",
          C: "Ngân hàng TNHH vẫn được phát hành trái phiếu (công cụ nợ).",
          D: "Ngân hàng TNHH vẫn có thể vay tái cấp vốn, chiết khấu từ NHTW."
        },
        tip: "Chỉ công ty cổ phần (NHTM cổ phần) mới được phát hành cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q018",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Giả sử các nhân tố khác không đổi, khi tỷ lệ lạm phát kỳ vọng tăng:",
      options: [
        { key: "A", text: "Cung trái phiếu tăng, lãi suất tăng" },
        { key: "B", text: "Cung trái phiếu giảm, lãi suất giảm" },
        { key: "C", text: "Cung trái phiếu giảm, lãi suất tăng" },
        { key: "D", text: "Cung trái phiếu tăng, lãi suất giảm" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 18",
      explanation: {
        correctReason: "Lạm phát kỳ vọng tăng làm chi phí vay thực giảm nên người đi vay tăng phát hành trái phiếu (cung trái phiếu tăng); đồng thời lợi tức thực của trái phiếu giảm làm cầu trái phiếu giảm → giá trái phiếu giảm và lãi suất tăng (hiệu ứng Fisher).",
        wrongReasons: {
          B: "Sai cả chiều cung trái phiếu lẫn chiều lãi suất.",
          C: "Chi phí vay thực giảm khuyến khích phát hành thêm trái phiếu (cung tăng chứ không giảm).",
          D: "Cung trái phiếu tăng và cầu giảm làm giá trái phiếu giảm → lãi suất phải tăng."
        },
        tip: "Hiệu ứng Fisher: $\\pi^e \\uparrow \\Rightarrow$ Cung TP $\\uparrow$, Cầu TP $\\downarrow \\Rightarrow P \\downarrow \\Rightarrow i \\uparrow$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q019",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Bộ Tài chính quản lý hệ thống tài chính thông qua",
      options: [
        { key: "A", text: "Giám sát hoạt động của Ngân hàng trung ương" },
        { key: "B", text: "Giám sát hoạt động của Công ty bảo hiểm" },
        { key: "C", text: "Giám sát hoạt động của các Ngân hàng thương mại" },
        { key: "D", text: "Giám sát hoạt động thanh toán của các Ngân hàng thương mại" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 19",
      explanation: {
        correctReason: "Bộ Tài chính quản lý lĩnh vực ngân sách, thuế, chứng khoán (qua UBCKNN) và kinh doanh bảo hiểm (giám sát các công ty bảo hiểm).",
        wrongReasons: {
          A: "Ngân hàng Nhà nước (NHTW) là cơ quan ngang bộ trực thuộc Chính phủ, không chịu sự giám sát của Bộ Tài chính.",
          C: "Giám sát hoạt động các NHTM thuộc thẩm quyền của Ngân hàng Nhà nước.",
          D: "Giám sát hệ thống thanh toán của các NHTM thuộc Ngân hàng Nhà nước."
        },
        tip: "Bộ Tài chính → Bảo hiểm, Chứng khoán, Ngân sách; NHNN → NHTM và Hệ thống thanh toán."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q020",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Thị trường thứ cấp được tổ chức thành",
      options: [
        { key: "A", text: "Thị trường nợ và thị trường vốn cổ phần" },
        { key: "B", text: "Thị trường cấp 1 và thị trường cấp 2" },
        { key: "C", text: "Thị trường tiền tệ và thị trường vốn" },
        { key: "D", text: "Thị trường tập trung và phi tập trung" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 20",
      explanation: {
        correctReason: "Xét theo cách thức tổ chức giao dịch, thị trường thứ cấp gồm 2 bộ phận: thị trường tập trung (Sở giao dịch chứng khoán) và thị trường phi tập trung (OTC).",
        wrongReasons: {
          A: "Là cách phân loại TTTC theo tính chất công cụ tài chính.",
          B: "Thị trường cấp 1 là sơ cấp, cấp 2 là thứ cấp (không phải cấu trúc bên trong thứ cấp).",
          C: "Là cách phân loại TTTC theo thời hạn luân chuyển vốn."
        },
        tip: "Thị trường thứ cấp = Tập trung (Sở GDCK) + Phi tập trung (OTC)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q021",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 1,
      type: "mcq",
      question: "Khi một người bán trái phiếu chính phủ lấy tiền mặt:",
      options: [
        { key: "A", text: "M1 và M2 đều không đổi" },
        { key: "B", text: "M1 tăng và M2 tăng" },
        { key: "C", text: "M1 không đổi và M2 giảm" },
        { key: "D", text: "M1 tăng và M2 không đổi" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 21",
      explanation: {
        correctReason: "Tiền mặt tăng lên làm M1 tăng; vì trái phiếu chính phủ không nằm trong M2 nên khi M1 tăng thì M2 (bao gồm M1) cũng tăng theo.",
        wrongReasons: {
          A: "Tiền mặt thuộc M1 nên M1 phải tăng.",
          C: "M1 tăng và M2 chứa M1 nên M2 không thể giảm.",
          D: "Trái phiếu chính phủ không thuộc M2 (chỉ thuộc khối L nếu ngắn hạn) nên M2 không bù trừ mà tăng cùng M1."
        },
        tip: "Bán tài sản ngoài M2 lấy tiền mặt → cả M1 và M2 cùng tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q022",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 7,
      type: "mcq",
      question: "Tài sản trong bảng cân đối kế toán của NHTM không bao gồm",
      options: [
        { key: "A", text: "Chứng khoán nắm giữ" },
        { key: "B", text: "Tiền vay NHTM khác" },
        { key: "C", text: "Tài sản cố định" },
        { key: "D", text: "Dự trữ bắt buộc" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 22",
      explanation: {
        correctReason: "Tiền vay từ NHTM khác là khoản nợ phải trả (nằm bên Nguồn vốn của bảng cân đối kế toán NHTM), không phải tài sản.",
        wrongReasons: {
          A: "Chứng khoán nắm giữ là khoản đầu tư (Tài sản).",
          C: "Tài sản cố định là Tài sản của ngân hàng.",
          D: "Dự trữ bắt buộc là một phần tiền dự trữ (Tài sản)."
        },
        tip: "Đi vay (tiền gửi, vay NHTM khác, vay NHTW) → Nguồn vốn (Nợ phải trả)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q023",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 7,
      type: "mcq",
      question: "Khoản mục có rủi ro cao nhất trong các tài sản của NHTM là",
      options: [
        { key: "A", text: "Các món cho vay" },
        { key: "B", text: "Dự trữ vượt mức" },
        { key: "C", text: "Chứng khoán chính phủ" },
        { key: "D", text: "Tài sản cố định" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 23",
      explanation: {
        correctReason: "Các món cho vay chịu rủi ro tín dụng (nguy cơ khách hàng vỡ nợ, không trả được gốc/lãi) cao nhất trong danh mục tài sản của NHTM, đổi lại mang lại nguồn thu nhập chính.",
        wrongReasons: {
          B: "Dự trữ vượt mức là tiền mặt/tiền gửi tại NHTW nên gần như không có rủi ro vỡ nợ.",
          C: "Chứng khoán chính phủ có độ an toàn rất cao, thanh khoản tốt.",
          D: "Tài sản cố định phục vụ hoạt động, không mang rủi ro vỡ nợ tín dụng như các khoản cho vay."
        },
        tip: "Cho vay của NHTM = sinh lời cao nhất nhưng rủi ro tín dụng cao nhất và thanh khoản thấp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q024",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Khi giá của trái phiếu giảm, giả sử các yếu tố khác đều cân bằng, đường cầu trái phiếu sẽ",
      options: [
        { key: "A", text: "Dịch trái" },
        { key: "B", text: "Dịch phải" },
        { key: "C", text: "Đảo ngược" },
        { key: "D", text: "Không dịch chuyển" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 24",
      explanation: {
        correctReason: "Giá trái phiếu là biến nội sinh trên trục tung; khi giá thay đổi chỉ gây ra sự di chuyển dọc theo đường cầu (thay đổi lượng cầu), chứ không làm dịch chuyển đường cầu.",
        wrongReasons: {
          A: "Đường cầu chỉ dịch trái khi các yếu tố ngoại sinh (của cải, lợi tức kỳ vọng, rủi ro, tính lỏng) thay đổi bất lợi.",
          B: "Đường cầu chỉ dịch phải khi các yếu tố ngoại sinh thay đổi thuận lợi.",
          C: "Không có hiện tượng đảo ngược đường cầu khi giá thay đổi."
        },
        tip: "Giá thay đổi → di chuyển DỌC đường cầu (KHÔNG dịch chuyển)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q025",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 1,
      type: "mcq",
      question: "Giá cả trong nền kinh tế trao đổi bằng hiện vật được tính dựa trên cơ sở:",
      options: [
        { key: "A", text: "Một cách ngẫu nhiên" },
        { key: "B", text: "Theo giá cả của thị trường quốc tế" },
        { key: "C", text: "Theo cung cầu hàng hóa" },
        { key: "D", text: "Theo cung cầu hàng hóa và sự điều tiết của Chính phủ" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 11 – Câu 25",
      explanation: {
        correctReason: "Trong nền kinh tế trao đổi trực tiếp bằng hiện vật, tỷ lệ trao đổi (giá cả) giữa các hàng hóa hình thành tự phát dựa trên quan hệ cung – cầu giữa các bên tham gia trao đổi.",
        wrongReasons: {
          A: "Tỷ lệ trao đổi phản ánh giá trị tương đối và cung cầu, không hoàn toàn ngẫu nhiên.",
          B: "Nền kinh tế hiện vật mang tính sơ khai, chưa có thị trường quốc tế chuẩn hóa.",
          D: "Ở giai đoạn trao đổi hiện vật chưa có sự điều tiết giá cả của Chính phủ."
        },
        tip: "Kinh tế hiện vật → giá hình thành theo cung cầu hàng hóa trực tiếp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q026",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 3,
      type: "mcq",
      question: "Thuế được coi là có vai trò quan trọng đối với nền kinh tế vì:",
      options: [
        { key: "A", text: "Chính sách Thuế là một trong những nội dung cơ bản của chính sách tài chính quốc gia" },
        { key: "B", text: "Việc quy định nghĩa vụ đóng thuế về Thuế thường được phổ biến thành Luật hay do Bộ Tài chính trực tiếp ban hành" },
        { key: "C", text: "Thuế là công cụ để kích thích nhập khẩu và thu hút đầu tư nước ngoài vào Việt Nam, đặc biệt trong giai đoạn công nghiệp hóa, hiện đại hóa hiện nay" },
        { key: "D", text: "Thuế là nguồn thu chủ yếu của Ngân sách Nhà nước và là công cụ quản lý và điều tiết vĩ mô nền KTQD" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 26",
      explanation: {
        correctReason: "Thuế giữ hai vai trò cốt lõi: là nguồn thu chủ yếu, ổn định nhất của NSNN và là công cụ quan trọng để Nhà nước quản lý, điều tiết vĩ mô nền kinh tế quốc dân (sản xuất, tiêu dùng, phân phối thu nhập).",
        wrongReasons: {
          A: "Chỉ nêu vị trí của chính sách thuế, chưa nêu trực tiếp hai vai trò kinh tế cốt lõi.",
          B: "Sai về thẩm quyền (Luật thuế do Quốc hội ban hành, không phải Bộ Tài chính tự ban hành luật).",
          C: "Chính sách thuế không chỉ nhằm 'kích thích nhập khẩu' mà còn bảo hộ sản xuất trong nước và nhiều mục tiêu vĩ mô khác."
        },
        tip: "2 vai trò vàng của Thuế: (1) Nguồn thu chủ yếu của NSNN; (2) Công cụ điều tiết vĩ mô."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q027",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Trái phiếu coupon có mệnh giá 1.000.000 đồng, lãi suất coupon 7%/năm có thị giá là 1.200.000 đồng. Lãi suất hoàn vốn của trái phiếu có thể là:",
      options: [
        { key: "A", text: "10,2%/năm" },
        { key: "B", text: "8,3%/năm" },
        { key: "C", text: "9,5%/năm" },
        { key: "D", text: "6,5%/năm" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 27",
      explanation: {
        correctReason: "Thị giá (1.200.000đ) cao hơn mệnh giá (1.000.000đ) nên lãi suất hoàn vốn phải thấp hơn lãi suất coupon (7%/năm). Trong 4 phương án chỉ có 6,5%/năm < 7%/năm.",
        wrongReasons: {
          A: "10,2% > 7% (khi đó thị giá phải thấp hơn mệnh giá).",
          B: "8,3% > 7% (thị giá phải thấp hơn mệnh giá).",
          C: "9,5% > 7% (thị giá phải thấp hơn mệnh giá)."
        },
        tip: "Nhớ nhanh: $P > F \\iff \\text{YTM} < \\text{coupon}$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q028",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Tính lãi suất hoàn vốn của một tín phiếu chiết khấu có mệnh giá $1,000, sẽ đáo hạn trong một năm tới và được bán với giá ban đầu là $800.",
      options: [
        { key: "A", text: "23%" },
        { key: "B", text: "25%" },
        { key: "C", text: "21%" },
        { key: "D", text: "27%" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 28",
      explanation: {
        correctReason: "Lãi suất hoàn vốn của tín phiếu chiết khấu 1 năm là: $i = \\frac{F - P}{P} = \\frac{1.000 - 800}{800} = \\frac{200}{800} = 25\\%$.",
        wrongReasons: {
          A: "Sai phép chia.",
          C: "Sai phép chia.",
          D: "Sai phép chia."
        },
        tip: "Luôn chia cho giá mua $P$ (800), không chia cho mệnh giá $F$ (1.000)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q029",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Nếu một trái phiếu có lãi suất coupon trả hàng năm là 5%, kỳ hạn 4 năm, mệnh giá $\\text{\\$1000}$. Nếu các trái phiếu tương tự đang được bán với mức lợi tức là 8% thì trái phiếu này sẽ được bán với giá bao nhiêu?",
      options: [
        { key: "A", text: "$\\text{\\$900.64}$" },
        { key: "B", text: "$\\text{\\$880.22}$" },
        { key: "C", text: "$\\text{\\$910.94}$" },
        { key: "D", text: "$\\text{\\$1000}$" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 29",
      explanation: {
        correctReason: "Coupon hằng năm $C = 5\\% \\times 1.000 = 50$ USD. Thị giá trái phiếu: $$P = \\frac{50}{1{,}08} + \\frac{50}{1{,}08^2} + \\frac{50}{1{,}08^3} + \\frac{1.050}{1{,}08^4} \\approx 46{,}30 + 42{,}87 + 39{,}69 + 771{,}78 \\approx 900{,}64\\text{ USD}$$",
        wrongReasons: {
          B: "Sai kết quả chiết khấu.",
          C: "Sai kết quả chiết khấu.",
          D: "Chỉ bằng 1.000 USD khi lãi suất thị trường bằng đúng 5%."
        },
        tip: "Coupon 5% < lợi tức 8% nên giá chắc chắn thấp hơn 1.000 USD."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q030",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Trong tín dụng thương mại, người mua chịu hàng hóa lập ra giấy cam kết trả nợ, còn gọi là",
      options: [
        { key: "A", text: "Hóa đơn" },
        { key: "B", text: "Lệnh phiếu" },
        { key: "C", text: "Biên lai mua hàng" },
        { key: "D", text: "Hối phiếu" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 30",
      explanation: {
        correctReason: "Lệnh phiếu (kỳ phiếu thương mại) là giấy cam kết trả nợ vô điều kiện do người mua chịu (con nợ) lập ra.",
        wrongReasons: {
          A: "Hóa đơn là chứng từ ghi nhận giao dịch mua bán, không phải giấy cam kết trả nợ thương phiếu.",
          C: "Biên lai mua hàng chỉ xác nhận đã mua/thanh toán.",
          D: "Hối phiếu là giấy đòi nợ do người bán chịu (chủ nợ) lập ra."
        },
        tip: "Người MUA lập = Lệnh phiếu (cam kết trả); Người BÁN lập = Hối phiếu (đòi nợ)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q031",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Tại sao các nhà đầu tư lựa chọn đầu tư vào các công cụ tài chính thuộc thị trường tiền tệ?",
      options: [
        { key: "A", text: "Vì mục tiêu lợi nhuận" },
        { key: "B", text: "Vì mục tiêu hưởng lợi từ lãi suất cao" },
        { key: "C", text: "Vì mục tiêu đầu tư dài hạn" },
        { key: "D", text: "Vì mục tiêu thanh khoản" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 31",
      explanation: {
        correctReason: "Công cụ thị trường tiền tệ có kỳ hạn ngắn (dưới 1 năm), rủi ro thấp và dễ chuyển đổi thành tiền mặt nên nhà đầu tư nắm giữ chủ yếu vì mục tiêu thanh khoản (quản lý vốn tạm thời nhàn rỗi).",
        wrongReasons: {
          A: "Mục tiêu lợi nhuận cao gắn với thị trường vốn (cổ phiếu, trái phiếu dài hạn).",
          B: "Lãi suất của công cụ thị trường tiền tệ thường thấp vì rủi ro thấp.",
          C: "Thị trường tiền tệ chỉ giao dịch công cụ ngắn hạn (dưới 1 năm)."
        },
        tip: "Thị trường tiền tệ → Thanh khoản & an toàn; Thị trường vốn → Thu nhập cao & dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q032",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Thị trường tài chính mà trên đó chỉ có các công cụ nợ ngắn hạn được giao dịch được gọi là?",
      options: [
        { key: "A", text: "Thị trường cổ phiếu" },
        { key: "B", text: "Thị trường trái phiếu" },
        { key: "C", text: "Thị trường vốn" },
        { key: "D", text: "Thị trường tiền tệ" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 32",
      explanation: {
        correctReason: "Thị trường tiền tệ là thị trường tài chính chỉ giao dịch các công cụ nợ ngắn hạn (thời hạn đáo hạn dưới 1 năm).",
        wrongReasons: {
          A: "Thị trường cổ phiếu giao dịch công cụ vốn không có thời hạn (thuộc thị trường vốn).",
          B: "Thị trường trái phiếu giao dịch công cụ nợ trung và dài hạn.",
          C: "Thị trường vốn giao dịch các công cụ trung và dài hạn (trên 1 năm)."
        },
        tip: "Công cụ nợ ngắn hạn (< 1 năm) → Thị trường tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q033",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 6,
      type: "mcq",
      question: "Khi người mua ..............., người mua đã sở hữu một phần công ty và có quyền biểu quyết những vấn đề quan trọng của công ty và bầu giám đốc.",
      options: [
        { key: "A", text: "Hối phiếu" },
        { key: "B", text: "Kì phiếu" },
        { key: "C", text: "Cổ phiếu" },
        { key: "D", text: "Trái phiếu" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 11 – Câu 33",
      explanation: {
        correctReason: "Người mua cổ phiếu (cổ phiếu thường) trở thành cổ đông, sở hữu một phần công ty và có quyền biểu quyết các vấn đề quan trọng cũng như bầu Hội đồng quản trị.",
        wrongReasons: {
          A: "Hối phiếu là công cụ nợ thương mại ngắn hạn.",
          B: "Kì phiếu là công cụ nợ, không mang quyền sở hữu công ty.",
          D: "Trái phiếu là công cụ nợ, người nắm giữ là chủ nợ chứ không phải chủ sở hữu."
        },
        tip: "Sở hữu công ty + quyền biểu quyết → Cổ phiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q034",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Mệnh đề nào sau đây đúng với các khoản vay đơn?",
      options: [
        { key: "A", text: "Người đi vay trả gốc và lãi vào ngày đáo hạn" },
        { key: "B", text: "Người đi vay hoàn trả khoản vay bằng việc trả những khoản cố định hàng tháng" },
        { key: "C", text: "Không có phương án đúng" },
        { key: "D", text: "Người đi vay hoàn trả lãi cố định vào các kỳ và trả gốc vào ngày đáo hạn" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 34",
      explanation: {
        correctReason: "Khoản vay đơn (simple loan) là hình thức người đi vay nhận vốn ban đầu và hoàn trả toàn bộ cả gốc lẫn lãi một lần vào ngày đáo hạn.",
        wrongReasons: {
          B: "Mô tả khoản vay hoàn trả cố định (fixed-payment loan).",
          C: "Sai vì A đã đúng.",
          D: "Mô tả trái phiếu coupon."
        },
        tip: "Vay đơn = trả 1 lần cả gốc + lãi lúc đáo hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q035",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Trung gian tài chính nào sau đây không được phép nhận tiền gửi theo quy định pháp luật?",
      options: [
        { key: "A", text: "Ngân hàng thương mại" },
        { key: "B", text: "Quỹ tín dụng nhân dân" },
        { key: "C", text: "Ngân hàng chính sách" },
        { key: "D", text: "Công ty tài chính" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 11 – Câu 35",
      explanation: {
        correctReason: "Theo Luật Các tổ chức tín dụng, công ty tài chính là tổ chức tín dụng phi ngân hàng nên không được phép nhận tiền gửi của cá nhân (chỉ huy động từ tổ chức, phát hành giấy tờ có giá).",
        wrongReasons: {
          A: "NHTM là tổ chức nhận tiền gửi điển hình.",
          B: "Quỹ tín dụng nhân dân được nhận tiền gửi của thành viên và cá nhân.",
          C: "Ngân hàng chính sách xã hội được phép nhận tiền gửi theo quy định."
        },
        tip: "TCTD phi ngân hàng (Công ty tài chính, Công ty cho thuê tài chính) không được nhận tiền gửi cá nhân."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q036",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Một trái phiếu coupon có mệnh giá 1.000.000 đồng, kỳ hạn 3 năm, lãi suất coupon 7%/năm có thị giá 935.000 đồng sẽ có mức lãi suất hoàn vốn là:",
      options: [
        { key: "A", text: "9,6%/năm" },
        { key: "B", text: "6,6%/năm" },
        { key: "C", text: "8,3%/năm" },
        { key: "D", text: "10,2%/năm" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 36",
      explanation: {
        correctReason: "Coupon hằng năm $C = 70.000$ đồng. Thử với $i = 9{,}6\\%$: $$P = 70.000 \\times \\frac{1 - 1{,}096^{-3}}{0{,}096} + \\frac{1.000.000}{1{,}096^3} \\approx 175.300 + 759.600 \\approx 934.900 \\approx 935.000\\text{ đồng}$$",
        wrongReasons: {
          B: "Loại ngay vì thị giá thấp hơn mệnh giá nên YTM phải lớn hơn 7%.",
          C: "Với $i = 8{,}3\\%$, giá trái phiếu ra khoảng 966.500 đồng (lớn hơn 935.000 đồng).",
          D: "Với $i = 10{,}2\\%$, giá trái phiếu ra khoảng 920.700 đồng (nhỏ hơn 935.000 đồng)."
        },
        tip: "Mẹo trắc nghiệm: loại ngay 6,6% (< 7%), rồi thay từng đáp án vào công thức $P$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q037",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Khối lượng vốn luân chuyển qua kênh tài chính gián tiếp",
      options: [
        { key: "A", text: "Nhỏ hơn kênh tài chính trực tiếp" },
        { key: "B", text: "Lớn hơn kênh tài chính trực tiếp" },
        { key: "C", text: "Không thể so sánh với kênh tài chính trực tiếp vì cách thức luân chuyển vốn khác nhau" },
        { key: "D", text: "Bằng kênh tài chính trực tiếp" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 11 – Câu 37",
      explanation: {
        correctReason: "Theo giáo trình, trên thực tế ở hầu hết các quốc gia, kênh tài chính gián tiếp (qua trung gian tài chính) có khối lượng vốn luân chuyển lớn hơn nhiều lần so với kênh tài chính trực tiếp.",
        wrongReasons: {
          A: "Ngược với thực tế: phần lớn vốn bên ngoài của doanh nghiệp đến từ ngân hàng và trung gian tài chính.",
          C: "Vẫn so sánh được quy mô luân chuyển vốn giữa hai kênh.",
          D: "Quy mô hai kênh không bằng nhau; kênh gián tiếp chiếm ưu thế rõ rệt."
        },
        tip: "Tài chính gián tiếp > Tài chính trực tiếp (vì TGTC giải quyết tốt thông tin bất đối xứng và chi phí giao dịch)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q038",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 5,
      type: "mcq",
      question: "Anh A vay của anh B số tiền 30 triệu đồng, trả góp hàng tháng 1,3tr đồng, thời hạn 36 tháng. Theo pháp luật Việt Nam đây là món vay ..............., anh A ...............",
      options: [
        { key: "A", text: "nặng lãi; vẫn phải trả đúng hạn gốc và một phần tiền lãi" },
        { key: "B", text: "thỏa thuận; phải trả đúng hạn cả gốc và lãi" },
        { key: "C", text: "nặng lãi; có thể khởi kiện để không phải trả lãi" },
        { key: "D", text: "thỏa thuận; có thể trì hoãn trả nợ" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 11 – Câu 38",
      explanation: {
        correctReason: "Tổng trả góp $1{,}3 \\times 36 = 46{,}8$ triệu (lãi suất thực tế khoảng $2{,}63\\%/\\text{tháng} \\approx 31{,}6\\%/\\text{năm}$), vượt trần $20\\%/\\text{năm}$ theo Bộ luật Dân sự áp dụng cho vay giữa các cá nhân nên là vay nặng lãi. Phần lãi vượt trần không có hiệu lực, nhưng anh A vẫn phải trả đủ gốc và phần lãi trong giới hạn luật định.",
        wrongReasons: {
          B: "Giữa hai cá nhân phải tuân theo trần lãi suất 20%/năm của Bộ luật Dân sự (khác với công ty tài chính).",
          C: "Chỉ phần lãi vượt trần bị vô hiệu, người vay không được miễn toàn bộ tiền lãi.",
          D: "Không có quyền trì hoãn trả nợ gốc."
        },
        tip: "Cá nhân cho cá nhân vay > 20%/năm = vay nặng lãi (trả gốc + phần lãi hợp pháp); Công ty tài chính cho vay = vay thỏa thuận."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q039",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 2,
      type: "mcq",
      question: "Trong hệ thống tài chính, chủ thể tài chính có quan hệ hữu cơ với tài chính doanh nghiệp là:",
      options: [
        { key: "A", text: "Tài chính quốc tế" },
        { key: "B", text: "Tài chính cá nhân" },
        { key: "C", text: "Trung gian tài chính" },
        { key: "D", text: "Tài chính nhà nước" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 11 – Câu 39",
      explanation: {
        correctReason: "Doanh nghiệp gửi tiền, vay vốn, thanh toán, thuê tài sản, phát hành chứng khoán thông qua các trung gian tài chính; ngược lại trung gian tài chính lấy doanh nghiệp làm đối tượng huy động và cấp vốn chủ yếu — hai bộ phận gắn bó hữu cơ chặt chẽ.",
        wrongReasons: {
          A: "Tài chính quốc tế không phải chủ thể gắn bó trực tiếp, thường xuyên nhất với mọi TCDN.",
          B: "Tài chính cá nhân chủ yếu là nguồn cung vốn tiết kiệm.",
          D: "Tài chính nhà nước có quan hệ nộp thuế/hỗ trợ, không phải chủ thể trung gian gắn kết hữu cơ luân chuyển vốn kinh doanh."
        },
        tip: "TCDN ↔ Trung gian tài chính: mối quan hệ hữu cơ trong luân chuyển vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d01-q040",
      bank: "final",
      examId: "d01",
      examNumber: 11,
      chapter: 4,
      type: "mcq",
      question: "Tại Việt Nam, doanh nghiệp chỉ được kinh doanh các ngành, nghề:",
      options: [
        { key: "A", text: "Tất cả các ngành nghề và lĩnh vực" },
        { key: "B", text: "Ghi trong giấy chứng nhận đăng ký doanh nghiệp" },
        { key: "C", text: "Không thuộc danh mục cấm kinh doanh" },
        { key: "D", text: "Không thuộc các ngành, nghề kinh doanh có điều kiện" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 11 – Câu 40",
      explanation: {
        correctReason: "Theo Luật Doanh nghiệp Việt Nam, doanh nghiệp có quyền tự do kinh doanh trong tất cả những ngành, nghề mà luật không cấm (nếu thuộc ngành nghề có điều kiện thì phải đáp ứng đủ điều kiện).",
        wrongReasons: {
          A: "Sai vì không được kinh doanh các ngành nghề bị pháp luật cấm.",
          B: "Giấy chứng nhận đăng ký doanh nghiệp hiện hành không còn ghi danh mục ngành nghề kinh doanh.",
          D: "Doanh nghiệp vẫn được kinh doanh ngành nghề có điều kiện nếu đáp ứng đủ điều kiện luật định."
        },
        tip: "Nguyên tắc Luật Doanh nghiệp: được làm mọi ngành nghề pháp luật KHÔNG CẤM."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
