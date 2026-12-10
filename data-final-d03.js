// Đề cuối kì số 13 – Lý thuyết Tài chính Tiền tệ (NEU)
window.DATA_FINAL_D03 = {
  id: "d03",
  examNumber: 13,
  title: "Đề cuối kì số 13",
  durationMinutes: 60,
  source: "Đề cuối kì LTTCTT số 13 – Có giải chi tiết (Giáo trình NXB ĐH KTQD 2016)",
  questions: [
    {
      id: "f-d03-q001",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Các quan hệ nào sau đây không thuộc phạm trù tài chính:",
      options: [
        { key: "A", text: "Quan hệ kinh tế giữa các doanh nghiệp và cơ quan thuế" },
        { key: "B", text: "Quan hệ kinh tế giữa các quốc gia trên thế giới" },
        { key: "C", text: "Quan hệ giữa Nhà trường và sinh viên Viện Ngân hàng – tài chính" },
        { key: "D", text: "Quan hệ kinh tế giữa Nhà nước với các cơ quan, đơn vị kinh tế, dân cư" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 1",
      explanation: {
        correctReason: "Quan hệ giữa Nhà trường và sinh viên về mặt tổng quát là quan hệ giáo dục – đào tạo, không phải là quan hệ kinh tế gắn với quá trình tạo lập và sử dụng quỹ tiền tệ nên không thuộc phạm trù tài chính.",
        wrongReasons: {
          A: "Quan hệ nộp thuế giữa doanh nghiệp và cơ quan thuế là quan hệ tài chính điển hình (tạo lập quỹ NSNN).",
          B: "Quan hệ kinh tế gắn với dòng vốn, thanh toán giữa các quốc gia thuộc phạm trù tài chính quốc tế.",
          D: "Quan hệ kinh tế gắn với thu - chi ngân sách giữa Nhà nước và các chủ thể khác thuộc phạm trù tài chính."
        },
        tip: "Phạm trù tài chính luôn gắn với quan hệ kinh tế trong phân phối dưới hình thức giá trị (tạo lập và sử dụng quỹ tiền tệ)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q002",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Số tiền lãi nhận được trong kỳ cuối cùng từ một khoản tiết kiệm có số tiền gửi ban đầu 100 triệu đồng, kỳ hạn 2 tháng, lãi suất 2%/2 tháng và tất toán sau 8 tháng là (Biết hết 1 kỳ hạn, ngân hàng gộp lãi vào gốc để tính lãi cho kỳ tiếp theo)",
      options: [
        { key: "A", text: "108,24 triệu đồng" },
        { key: "B", text: "2,16 triệu đồng" },
        { key: "C", text: "8,24 triệu đồng" },
        { key: "D", text: "2,12 triệu đồng" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 2",
      explanation: {
        correctReason: "Tổng thời gian gửi là 8 tháng, mỗi kỳ 2 tháng nên có 4 kỳ. Sau 3 kỳ đầu (6 tháng), số dư gốc đã nhập lãi là $100 \\times (1 + 0{,}02)^3 = 106{,}1208$ triệu đồng. Tiền lãi của kỳ thứ 4 (kỳ cuối cùng) là $106{,}1208 \\times 2\\% = 2{,}1224 \\approx 2{,}12$ triệu đồng.",
        wrongReasons: {
          A: "$108{,}24$ triệu đồng là tổng cả gốc và lãi nhận được sau 8 tháng, không phải riêng tiền lãi kỳ cuối.",
          B: "Sai số tính toán (tính nhầm sang kỳ thứ 5).",
          C: "$8{,}24$ triệu đồng là tổng tiền lãi của cả 4 kỳ ($108{,}24 - 100$), không phải riêng kỳ cuối cùng."
        },
        tip: "Đọc kỹ đề hỏi 'lãi kỳ cuối cùng' chứ không phải 'tổng lãi' hay 'tổng gốc + lãi': $I_n = P_0(1+i)^{n-1} \\cdot i$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q003",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 3,
      type: "mcq",
      question: "Thuế suất xác định mức độ động viên trên mỗi đối tượng chịu thuế. Ở Việt Nam, các sắc thuế thường áp dụng thuế suất",
      options: [
        { key: "A", text: "Thuế suất lũy tiến toàn phần" },
        { key: "B", text: "Thuế cố định một mức (kiểu mức khoán)" },
        { key: "C", text: "Thuế suất tỷ lệ cố định" },
        { key: "D", text: "Thuế suất lũy tiến từng phần" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 3",
      explanation: {
        correctReason: "Ở Việt Nam, phần lớn các sắc thuế hiện hành (như thuế GTGT, thuế TNDN, thuế TTĐB, thuế xuất nhập khẩu...) áp dụng thuế suất tỷ lệ cố định (tỷ lệ phần trăm không đổi theo quy mô cơ sở thuế).",
        wrongReasons: {
          A: "Thuế suất lũy tiến toàn phần hầu như không áp dụng vì gây bước nhảy thuế bất hợp lý ở ranh giới bậc thuế.",
          B: "Thuế cố định một mức (thuế tuyệt đối) chỉ áp dụng cho một số ít loại như lệ phí môn bài hoặc thuế bảo vệ môi trường.",
          D: "Thuế suất lũy tiến từng phần chỉ áp dụng chủ yếu cho thuế thu nhập cá nhân từ tiền lương, tiền công."
        },
        tip: "Phần lớn sắc thuế ở VN = Thuế suất tỷ lệ cố định; riêng thuế TNCN từ tiền lương = Lũy tiến từng phần."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q004",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 2,
      type: "mcq",
      question: "Phương pháp tiết kiệm cho quy mô giúp các trung gian tài chính trong việc:",
      options: [
        { key: "A", text: "Giảm thiểu rủi ro đạo đức" },
        { key: "B", text: "Tránh được vấn đề về thông tin không cân xứng" },
        { key: "C", text: "Tránh được các vấn đề về sự lựa chọn đối nghịch" },
        { key: "D", text: "Giảm các chi phí giao dịch" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 4",
      explanation: {
        correctReason: "Nhờ tính kinh tế theo quy mô (tập hợp vốn từ nhiều người tiết kiệm và thực hiện khối lượng giao dịch lớn), các trung gian tài chính dàn trải chi phí cố định (soạn thảo hợp đồng, công nghệ, thẩm định) trên mỗi đồng vốn, qua đó giảm mạnh chi phí giao dịch.",
        wrongReasons: {
          A: "Giảm rủi ro đạo đức dựa vào năng lực giám sát và các điều khoản hạn chế trong hợp đồng vay, không phải trực tiếp từ tiết kiệm theo quy mô.",
          B: "Trung gian tài chính chỉ làm giảm chứ không tránh được hoàn toàn thông tin không cân xứng.",
          C: "Giảm lựa chọn đối nghịch nhờ chuyên môn hóa sàng lọc, thu thập thông tin tín dụng."
        },
        tip: "Tính kinh tế theo quy mô (economies of scale) → Giảm chi phí giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q005",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Yếu tố làm dịch chuyển đường cầu trái phiếu",
      options: [
        { key: "A", text: "Khả năng sinh lời của các cơ hội đầu tư" },
        { key: "B", text: "Các doanh nghiệp mở rộng hoạt động đầu tư" },
        { key: "C", text: "Tỷ lệ lạm phát dự tính" },
        { key: "D", text: "Chính phủ phát hành trái phiếu để huy động vốn trong dân chúng" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 5",
      explanation: {
        correctReason: "Tỷ lệ lạm phát dự tính ($\\pi^e$) ảnh hưởng đến lợi tức thực kỳ vọng của trái phiếu so với tài sản thực, nên làm dịch chuyển đường cầu trái phiếu (đồng thời cũng dịch chuyển đường cung trái phiếu).",
        wrongReasons: {
          A: "Khả năng sinh lời của các cơ hội đầu tư thực của doanh nghiệp làm dịch chuyển đường cung trái phiếu.",
          B: "Doanh nghiệp mở rộng đầu tư làm tăng nhu cầu phát hành trái phiếu, tức dịch chuyển đường cung trái phiếu.",
          D: "Chính phủ phát hành thêm trái phiếu làm tăng lượng cung trái phiếu (dịch chuyển đường cung trái phiếu sang phải)."
        },
        tip: "Cầu trái phiếu dịch chuyển bởi: Của cải, Lợi tức kỳ vọng (gồm lạm phát dự tính), Rủi ro, Tính thanh khoản."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q006",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Xác định lãi suất hoàn vốn của một khoản tiết kiệm trả lãi trước có thông tin ghi trên sổ tiết kiệm là: số tiền gửi 200 triệu đồng, lãi suất 10%/năm, kỳ hạn 1 năm.",
      options: [
        { key: "A", text: "8,91%/năm" },
        { key: "B", text: "10%/năm" },
        { key: "C", text: "11,11%/năm" },
        { key: "D", text: "9,09%/năm" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 6",
      explanation: {
        correctReason: "Vì là tiết kiệm trả lãi trước, tiền lãi $200 \\times 10\\% = 20$ triệu đồng được nhận ngay tại thời điểm gửi. Do đó số tiền thực bỏ ra ban đầu chỉ là $200 - 20 = 180$ triệu đồng, và cuối năm nhận về $200$ triệu đồng. Lãi suất hoàn vốn là $i = \\frac{200 - 180}{180} = \\frac{20}{180} \\approx 11{,}11\\%/\\text{năm}$.",
        wrongReasons: {
          A: "Kết quả tính sai công thức.",
          B: "$10\\%/\\text{năm}$ là lãi suất danh nghĩa ghi trên sổ, không phải lãi suất hoàn vốn thực tế khi trả lãi trước.",
          D: "$9{,}09\\%$ là kết quả của phép chia ngược $\\frac{20}{220}$."
        },
        tip: "Trả lãi trước kỳ hạn 1 năm: $i_{\\text{thực}} = \\frac{i}{1 - i} = \\frac{0{,}1}{1 - 0{,}1} = 11{,}11\\%$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q007",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Khi khách hàng A gửi tiền mặt vào tài khoản tiền gửi không kỳ hạn của mình tại NHTM thì:",
      options: [
        { key: "A", text: "M1 không đổi và M2 không đổi" },
        { key: "B", text: "M1 tăng và M2 tăng" },
        { key: "C", text: "M1 không đổi và M2 tăng" },
        { key: "D", text: "M1 tăng và M2 không đổi" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 7",
      explanation: {
        correctReason: "Cả tiền mặt ngoài ngân hàng ($C$) và tiền gửi không kỳ hạn ($D$) đều nằm trong $M1$ (và $M2$). Khi gửi tiền mặt vào tài khoản không kỳ hạn, $C$ giảm và $D$ tăng một lượng bằng nhau nên tổng $M1$ và $M2$ đều không thay đổi.",
        wrongReasons: {
          B: "Sai vì không có tiền mới được tạo thêm, chỉ chuyển hình thái trong cùng khối $M1$.",
          C: "Sai vì $M2$ bao gồm $M1$ nên cũng không thay đổi.",
          D: "Sai vì $M1$ không tăng."
        },
        tip: "Đổi giữa tiền mặt ($C$) và tiền gửi không kỳ hạn ($D$) → Cả $M1$ và $M2$ đều không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q008",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Theo quan điểm của kinh tế học, ................ là bất cứ thứ gì được chấp nhận trong thanh toán và chi trả cho các khoản nợ.",
      options: [
        { key: "A", text: "Thu nhập" },
        { key: "B", text: "Tín dụng" },
        { key: "C", text: "Tiền tệ" },
        { key: "D", text: "Của cải" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 8",
      explanation: {
        correctReason: "Theo định nghĩa kinh tế học (Mishkin / giáo trình LTTCTT), tiền tệ là bất cứ thứ gì được chấp nhận chung trong thanh toán để đổi lấy hàng hóa, dịch vụ hoặc để hoàn trả các khoản nợ.",
        wrongReasons: {
          A: "Thu nhập là luồng tiền kiếm được trong một đơn vị thời gian, không phải phương tiện thanh toán.",
          B: "Tín dụng là quan hệ vay mượn có hoàn trả, không phải vật ngang giá chung.",
          D: "Của cải bao gồm toàn bộ tài sản (nhà đất, cổ phiếu, tiền...), rộng hơn khái niệm tiền tệ."
        },
        tip: "'Bất cứ thứ gì được chấp nhận chung trong thanh toán và trả nợ' = Định nghĩa chuẩn của Tiền tệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q009",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 7,
      type: "mcq",
      question: "Thu nhập từ dịch vụ thẻ của ngân hàng thương mại:",
      options: [
        { key: "A", text: "Được xác định từ phí sử dụng thẻ của khách hàng" },
        { key: "B", text: "Từ hỗ trợ của NHTW" },
        { key: "C", text: "Chiếm tỷ trọng lớn nhất trong tổng thu nhập của NHTM" },
        { key: "D", text: "Chịu rủi ro lãi suất" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 9",
      explanation: {
        correctReason: "Thu nhập từ dịch vụ thẻ là thu nhập ngoài lãi (thu nhập từ phí dịch vụ), được xác định từ các loại phí sử dụng thẻ của khách hàng và đơn vị chấp nhận thẻ (phí phát hành, phí thường niên, phí rút tiền, phí thanh toán...).",
        wrongReasons: {
          B: "NHTW không hỗ trợ thu nhập dịch vụ thẻ cho NHTM.",
          C: "Thu nhập lãi từ hoạt động tín dụng (cho vay) mới chiếm tỷ trọng lớn nhất trong tổng thu nhập của NHTM.",
          D: "Thu nhập phí dịch vụ không chịu rủi ro lãi suất như hoạt động cho vay/đầu tư trái phiếu."
        },
        tip: "Dịch vụ thẻ → Thu nhập ngoài lãi từ phí sử dụng thẻ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q010",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 7,
      type: "mcq",
      question: "Khi một NHTM nhận thêm tiền gửi",
      options: [
        { key: "A", text: "Chứng khoán của Ngân hàng tăng lên đúng bằng số tiền gửi đó" },
        { key: "B", text: "Tiền cho vay của Ngân hàng tăng lên đúng bằng số tiền gửi đó" },
        { key: "C", text: "Dự trữ của Ngân hàng tăng lên đúng bằng số tiền gửi đó" },
        { key: "D", text: "Tiền gửi thanh toán của Ngân hàng giảm xuống đúng bằng số tiền gửi đó" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 10",
      explanation: {
        correctReason: "Ngay khi NHTM nhận thêm một khoản tiền gửi, trên bảng cân đối kế toán, bên Nguồn vốn tăng khoản mục Tiền gửi và bên Tài sản tăng khoản mục Dự trữ (tiền mặt tại quỹ/tiền gửi tại NHTW) đúng bằng số tiền gửi đó.",
        wrongReasons: {
          A: "Ngân hàng chưa ngay lập tức mua chứng khoán và cũng phải trích dự trữ bắt buộc trước.",
          B: "Ngân hàng chỉ có thể cho vay tối đa phần dự trữ vượt mức (sau khi trừ dự trữ bắt buộc), không thể cho vay đúng bằng 100% số tiền gửi mới.",
          D: "Tiền gửi thanh toán tăng lên chứ không giảm xuống."
        },
        tip: "Nhận thêm tiền gửi $\\Delta D \\Rightarrow$ Dự trữ tăng ngay $\\Delta R = \\Delta D$ (tài khoản chữ T)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q011",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 8,
      type: "mcq",
      question: "Khi lượng tiền cung ứng trong nền kinh tế tăng lên, điều nào sau đây xảy ra đầu tiên?",
      options: [
        { key: "A", text: "Đường tổng cầu dịch chuyển sang trái" },
        { key: "B", text: "Đường tổng cung dịch chuyển sang phải" },
        { key: "C", text: "Đường tổng cầu dịch chuyển sang phải" },
        { key: "D", text: "Đường tổng cung dịch chuyển sang trái" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 11",
      explanation: {
        correctReason: "Khi cung tiền tăng, lãi suất giảm kích thích chi tiêu tiêu dùng và đầu tư tăng lên, nên tác động đầu tiên là đường tổng cầu ($AD$) dịch chuyển sang phải.",
        wrongReasons: {
          A: "Đường tổng cầu dịch trái xảy ra khi cung tiền giảm (chính sách tiền tệ thắt chặt).",
          B: "Chính sách tiền tệ tác động trực tiếp đến tổng cầu trước, không trực tiếp đẩy tổng cung sang phải.",
          D: "Đường tổng cung ngắn hạn chỉ có thể dịch trái sau đó nếu kỳ vọng lạm phát và tiền lương danh nghĩa tăng."
        },
        tip: "Cung tiền $M^s \\uparrow \\Rightarrow i \\downarrow \\Rightarrow C, I \\uparrow \\Rightarrow AD$ dịch phải đầu tiên."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q012",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Nếu lãi suất trên thị trường được dự đoán tăng lên, các nhà đầu tư nên nắm giữ trái phiếu có thời hạn như thế nào?",
      options: [
        { key: "A", text: "Dài hạn" },
        { key: "B", text: "Không nên đầu tư trái phiếu" },
        { key: "C", text: "Ngắn hạn" },
        { key: "D", text: "Trung hạn" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 12",
      explanation: {
        correctReason: "Khi lãi suất thị trường tăng, giá trái phiếu giảm, và trái phiếu kỳ hạn càng dài thì mức giảm giá (rủi ro lãi suất) càng lớn. Do đó nhà đầu tư nên nắm giữ trái phiếu ngắn hạn để hạn chế rủi ro lãi suất và sớm tái đầu tư ở mức lãi suất cao hơn.",
        wrongReasons: {
          A: "Trái phiếu dài hạn bị mất giá mạnh nhất khi lãi suất tăng.",
          B: "Trong danh mục trái phiếu, giải pháp quản trị rủi ro lãi suất chuẩn là rút ngắn kỳ hạn nắm giữ.",
          D: "Trái phiếu trung hạn vẫn có rủi ro lãi suất cao hơn trái phiếu ngắn hạn."
        },
        tip: "Dự đoán lãi suất tăng → giữ trái phiếu ngắn hạn; dự đoán lãi suất giảm → giữ trái phiếu dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q013",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Đặc điểm nào sau đây là sai khi nhắc tới trái phiếu?",
      options: [
        { key: "A", text: "Trái phiếu là công cụ giúp biến tiết kiệm thành đầu tư" },
        { key: "B", text: "Người nắm giữ trái phiếu là người sở hữu một phần doanh nghiệp" },
        { key: "C", text: "Trái phiếu là công cụ được giao dịch trên thị trường vốn" },
        { key: "D", text: "Trái phiếu thường có thời hạn trung hạn, dài hạn" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 13",
      explanation: {
        correctReason: "Trái phiếu là công cụ nợ nên người nắm giữ trái phiếu (trái chủ) là chủ nợ của doanh nghiệp/tổ chức phát hành, không phải người sở hữu một phần doanh nghiệp (đó là cổ đông nắm giữ cổ phiếu).",
        wrongReasons: {
          A: "Đúng vì trái phiếu dẫn vốn từ người tiết kiệm sang người cần vốn đầu tư.",
          C: "Đúng vì trái phiếu là công cụ nợ trung và dài hạn giao dịch trên thị trường vốn.",
          D: "Đúng vì kỳ hạn trái phiếu thường từ 1 năm trở lên (trung và dài hạn)."
        },
        tip: "Trái chủ = Chủ nợ; Cổ đông = Chủ sở hữu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q014",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Cổ phiếu ghi danh là loại:",
      options: [
        { key: "A", text: "Cổ phiếu được quyền tự do chuyển nhượng" },
        { key: "B", text: "Cổ phiếu có ghi tên người sở hữu" },
        { key: "C", text: "Cổ phiếu không ghi tên người sở hữu" },
        { key: "D", text: "Cổ phiếu được quyền chuyển sang cổ phiếu vô danh" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 14",
      explanation: {
        correctReason: "Cổ phiếu ghi danh (cổ phiếu đích danh) là loại cổ phiếu có ghi rõ tên người sở hữu trên tờ cổ phiếu và trong sổ đăng ký cổ đông của công ty phát hành.",
        wrongReasons: {
          A: "Cổ phiếu ghi danh thường chịu điều kiện/thủ tục chuyển nhượng chặt chẽ hơn so với cổ phiếu vô danh.",
          C: "Cổ phiếu không ghi tên người sở hữu là cổ phiếu vô danh.",
          D: "Không phải định nghĩa bản chất của cổ phiếu ghi danh."
        },
        tip: "Ghi danh = có ghi tên người sở hữu; Vô danh = không ghi tên."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q015",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Nắm giữ công cụ tài chính nào sau đây có thể được hưởng lợi trực tiếp từ lợi nhuận công ty?",
      options: [
        { key: "A", text: "Trái phiếu" },
        { key: "B", text: "Cổ phiếu thường" },
        { key: "C", text: "Thương phiếu" },
        { key: "D", text: "Tín phiếu kho bạc" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 15",
      explanation: {
        correctReason: "Người nắm giữ cổ phiếu thường là chủ sở hữu công ty; cổ tức và giá trị cổ phiếu tăng trực tiếp khi lợi nhuận công ty tăng trưởng.",
        wrongReasons: {
          A: "Trái phiếu chỉ nhận lãi suất cố định đã cam kết, không tăng thêm khi lợi nhuận công ty tăng đột biến.",
          C: "Thương phiếu là công cụ nợ ngắn hạn trả số tiền cố định khi đáo hạn.",
          D: "Tín phiếu kho bạc do Chính phủ phát hành và trả lợi tức chiết khấu cố định, không gắn với lợi nhuận công ty."
        },
        tip: "Hưởng lợi trực tiếp từ lợi nhuận doanh nghiệp = Cổ phiếu thường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q016",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Một thị trường tài chính hoạt động tốt sẽ thúc đẩy:",
      options: [
        { key: "A", text: "Lạm phát" },
        { key: "B", text: "Thất nghiệp" },
        { key: "C", text: "Tăng trưởng" },
        { key: "D", text: "Giảm phát" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 16",
      explanation: {
        correctReason: "Thị trường tài chính hoạt động hiệu quả giúp phân bổ nguồn vốn tiết kiệm đến các dự án đầu tư có năng suất và khả năng sinh lời cao nhất, qua đó thúc đẩy tăng trưởng kinh tế.",
        wrongReasons: {
          A: "Không thúc đẩy lạm phát.",
          B: "Ngược lại, thúc đẩy đầu tư sẽ giúp tạo thêm việc làm, giảm thất nghiệp.",
          D: "Không gây ra giảm phát."
        },
        tip: "Thị trường tài chính hiệu quả → Phân bổ vốn tối ưu → Tăng trưởng kinh tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q017",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 2,
      type: "mcq",
      question: "Vấn đề gây ra bởi thông tin không cân xứng trước khi diễn ra các giao dịch được gọi là ................ trong khi vấn đề gây ra sau khi diễn ra các giao dịch được gọi là ................",
      options: [
        { key: "A", text: "Sự lựa chọn đối nghịch; rủi ro đạo đức" },
        { key: "B", text: "Tốn kém trong việc giải trình với cơ quan Nhà nước; sự hưởng lợi tự do" },
        { key: "C", text: "Vấn đề người ăn theo; rủi ro đạo đức" },
        { key: "D", text: "Rủi ro đạo đức; sự lựa chọn đối nghịch" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 17",
      explanation: {
        correctReason: "Thông tin không cân xứng xuất hiện trước khi giao dịch tạo ra vấn đề lựa chọn đối nghịch (adverse selection), còn xuất hiện sau khi giao dịch tạo ra vấn đề rủi ro đạo đức (moral hazard).",
        wrongReasons: {
          B: "Không phải cặp thuật ngữ kinh tế chuẩn về hai hệ quả của thông tin bất cân xứng.",
          C: "Vấn đề người ăn theo (free-rider) chỉ là hệ quả liên quan đến sản xuất thông tin công cộng, không phải khái niệm chung cho giai đoạn trước giao dịch.",
          D: "Đảo ngược thứ tự trước – sau của hai khái niệm."
        },
        tip: "Trước giao dịch = Lựa chọn đối nghịch; Sau giao dịch = Rủi ro đạo đức."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q018",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 8,
      type: "mcq",
      question: "Công cụ linh hoạt nhất của chính sách tiền tệ là:",
      options: [
        { key: "A", text: "Kiểm soát lãi suất" },
        { key: "B", text: "Tỷ lệ dự trữ bắt buộc" },
        { key: "C", text: "Hạn mức tín dụng" },
        { key: "D", text: "Nghiệp vụ thị trường mở" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 18",
      explanation: {
        correctReason: "Nghiệp vụ thị trường mở (OMO) là công cụ linh hoạt nhất vì NHTW hoàn toàn chủ động về thời điểm và quy mô (lớn hay nhỏ), dễ dàng đảo ngược khi cần thiết và tác động nhanh chóng tới dự trữ và lãi suất thị trường.",
        wrongReasons: {
          A: "Kiểm soát lãi suất là công cụ trực tiếp, kém linh hoạt và dễ gây méo mó thị trường.",
          B: "Dự trữ bắt buộc có tác động rất mạnh, thiếu linh hoạt và dễ gây sốc thanh khoản cho các NHTM.",
          C: "Hạn mức tín dụng là công cụ trực tiếp mang tính hành chính, kém linh hoạt."
        },
        tip: "Linh hoạt nhất, chủ động nhất, dễ đảo ngược nhất = Nghiệp vụ thị trường mở (OMO)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q019",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Mọi thị trường tài chính đều có đặc điểm nào dưới đây:",
      options: [
        { key: "A", text: "Nó cho phép cổ phiếu được giao dịch" },
        { key: "B", text: "Chuyển giao vốn từ người thừa vốn sang người thiếu vốn" },
        { key: "C", text: "Nó cho phép tạo các khoản vay" },
        { key: "D", text: "Nó quyết định mọi mức lãi suất" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 19",
      explanation: {
        correctReason: "Chức năng cơ bản chung của mọi thị trường tài chính là dẫn vốn (chuyển giao vốn) từ những chủ thể thừa vốn (người tiết kiệm) sang những chủ thể thiếu vốn (người có cơ hội đầu tư sinh lời).",
        wrongReasons: {
          A: "Chỉ đúng với thị trường cổ phiếu, không đúng với thị trường tiền tệ hay thị trường trái phiếu.",
          C: "Tạo khoản vay trực tiếp là chức năng đặc trưng của ngân hàng thương mại, không phải mọi thị trường tài chính.",
          D: "Không phải mọi thị trường tài chính đều quyết định mọi mức lãi suất (ví dụ thị trường cổ phiếu không quyết định lãi suất)."
        },
        tip: "Bản chất cốt lõi của mọi thị trường tài chính = Dẫn vốn từ nơi thừa sang nơi thiếu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q020",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 6,
      type: "mcq",
      question: "Cổ phiếu quỹ là cổ phiếu:",
      options: [
        { key: "A", text: "Đã được phát hành và được tổ chức phát hành mua lại trên thị trường" },
        { key: "B", text: "Doanh nghiệp mua được trên thị trường" },
        { key: "C", text: "Là một phần cổ phiếu chưa được phép phát hành" },
        { key: "D", text: "Được chia cổ tức" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 20",
      explanation: {
        correctReason: "Cổ phiếu quỹ là loại cổ phiếu đã được công ty phát hành ra thị trường và sau đó được chính tổ chức phát hành mua lại và nắm giữ (không có quyền biểu quyết và không được chia cổ tức).",
        wrongReasons: {
          B: "Nếu doanh nghiệp mua cổ phiếu của công ty khác thì đó là khoản đầu tư tài chính, không phải cổ phiếu quỹ.",
          C: "Cổ phiếu chưa phát hành không phải cổ phiếu quỹ.",
          D: "Cổ phiếu quỹ không được chia cổ tức."
        },
        tip: "Cổ phiếu quỹ = Đã phát hành + Chính công ty mua lại (không cổ tức, không biểu quyết)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q021",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 9,
      type: "mcq",
      question: "Trong thế kỷ 20, quốc gia nào sau đây từng đối mặt với hiện tượng giảm phát?",
      options: [
        { key: "A", text: "Venezuela" },
        { key: "B", text: "Nhật Bản" },
        { key: "C", text: "Việt Nam" },
        { key: "D", text: "Zimbabwe" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 21",
      explanation: {
        correctReason: "Nhật Bản là trường hợp kinh điển phải đối mặt với hiện tượng giảm phát kéo dài từ cuối thập niên 1990 sau khi bong bóng bất động sản và chứng khoán vỡ.",
        wrongReasons: {
          A: "Venezuela nổi tiếng với tình trạng siêu lạm phát.",
          C: "Việt Nam từng trải qua lạm phát cao giai đoạn thập niên 1980, không phải trường hợp giảm phát kinh điển.",
          D: "Zimbabwe là ví dụ kinh điển về siêu lạm phát."
        },
        tip: "Nhật Bản = Giảm phát kinh điển; Zimbabwe & Venezuela = Siêu lạm phát kinh điển."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q022",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 7,
      type: "mcq",
      question: "Vốn chủ sở hữu của NHTM tăng nếu NHTM phát hành",
      options: [
        { key: "A", text: "Cổ phiếu" },
        { key: "B", text: "Trái phiếu" },
        { key: "C", text: "Chứng chỉ tiền gửi" },
        { key: "D", text: "Kỳ phiếu" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 22",
      explanation: {
        correctReason: "Phát hành cổ phiếu làm tăng vốn điều lệ và thặng dư vốn cổ phần, trực tiếp làm tăng vốn chủ sở hữu của NHTM.",
        wrongReasons: {
          B: "Trái phiếu là công cụ nợ, làm tăng vốn huy động/nợ phải trả (một số trái phiếu thứ cấp được tính vào vốn cấp 2 nhưng không phải vốn chủ sở hữu).",
          C: "Chứng chỉ tiền gửi (CDs) là công cụ huy động nợ ngắn hạn.",
          D: "Kỳ phiếu là công cụ huy động nợ, làm tăng nợ phải trả."
        },
        tip: "Tăng vốn chủ sở hữu → Phát hành cổ phiếu (hoặc giữ lại lợi nhuận)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q023",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 4,
      type: "mcq",
      question: "Để phản ánh 1 đồng vốn cố định bình quân tạo ra được bao nhiêu doanh thu thuần, chỉ tiêu được sử dụng là:",
      options: [
        { key: "A", text: "Hiệu suất sử dụng vốn cố định" },
        { key: "B", text: "Hiệu suất sử dụng vốn lưu động" },
        { key: "C", text: "Hiệu suất sử dụng vốn chủ sở hữu" },
        { key: "D", text: "Hiệu suất lợi nhuận trước thuế lãi vay" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 23",
      explanation: {
        correctReason: "Hiệu suất sử dụng vốn cố định được tính bằng $\\frac{\\text{Doanh thu thuần}}{\\text{Vốn cố định bình quân}}$, phản ánh bình quân 1 đồng vốn cố định trong kỳ tạo ra bao nhiêu đồng doanh thu thuần.",
        wrongReasons: {
          B: "Phản ánh doanh thu thuần trên 1 đồng vốn lưu động bình quân.",
          C: "Phản ánh doanh thu thuần trên 1 đồng vốn chủ sở hữu bình quân.",
          D: "Không phải chỉ tiêu đo doanh thu thuần trên vốn cố định."
        },
        tip: "Hiệu suất sử dụng vốn X = Doanh thu thuần / Vốn X bình quân."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q024",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Lãi suất ngân hàng thương mại phải trả ra khi đi vay ngân hàng thương mại khác là:",
      options: [
        { key: "A", text: "Lãi suất tái chiết khấu" },
        { key: "B", text: "Lãi suất cho vay của ngân hàng khác" },
        { key: "C", text: "Lãi suất liên ngân hàng" },
        { key: "D", text: "Lãi suất tiền gửi tiết kiệm cùng kỳ hạn" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 24",
      explanation: {
        correctReason: "Lãi suất liên ngân hàng là mức lãi suất áp dụng cho các khoản vay mượn vốn ngắn hạn giữa các ngân hàng thương mại với nhau trên thị trường liên ngân hàng.",
        wrongReasons: {
          A: "Lãi suất tái chiết khấu là lãi suất NHTW cho các NHTM vay qua nghiệp vụ chiết khấu giấy tờ có giá.",
          B: "Không phải thuật ngữ chuẩn trong hệ thống lãi suất.",
          D: "Lãi suất tiền gửi tiết kiệm áp dụng cho khách hàng dân cư gửi tiền tại NHTM."
        },
        tip: "NHTM vay NHTM = Lãi suất liên ngân hàng; NHTM vay NHTW = Lãi suất chiết khấu/tái cấp vốn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q025",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 8,
      type: "mcq",
      question: "Phương án nào là đúng khi nói về một trong những hoạt động của Ngân hàng Trung ương?",
      options: [
        { key: "A", text: "Quản lý hoạt động của Bộ Giáo dục" },
        { key: "B", text: "Quản lý hoạt động của Bộ Kế hoạch Đầu tư" },
        { key: "C", text: "Quản lý hoạt động của Bộ Tài chính" },
        { key: "D", text: "Quản lý dự trữ quốc gia" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 25",
      explanation: {
        correctReason: "Một trong những chức năng, hoạt động quan trọng của Ngân hàng Trung ương là quản lý dự trữ ngoại hối nhà nước (dự trữ quốc gia bằng ngoại tệ và vàng).",
        wrongReasons: {
          A: "NHTW không có thẩm quyền quản lý Bộ Giáo dục.",
          B: "NHTW không quản lý Bộ Kế hoạch và Đầu tư.",
          C: "NHTW và Bộ Tài chính là hai cơ quan ngang cấp phối hợp chính sách, NHTW không quản lý Bộ Tài chính."
        },
        tip: "NHTW là cơ quan quản lý dự trữ ngoại hối quốc gia."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q026",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 2,
      type: "mcq",
      question: "Hệ thống tài chính là một bộ phận:",
      options: [
        { key: "A", text: "Không thể tách rời nền kinh tế" },
        { key: "B", text: "Không thể tách rời Quốc hội" },
        { key: "C", text: "Không thể tách rời Chính phủ" },
        { key: "D", text: "Không thể tách rời NHTW" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 26",
      explanation: {
        correctReason: "Hệ thống tài chính là tổng thể các bộ phận (thị trường tài chính, trung gian tài chính, các chủ thể tài chính và cơ sở hạ tầng tài chính) gắn liền với mọi hoạt động sản xuất, phân phối, tiêu dùng, nên là một bộ phận không thể tách rời của nền kinh tế.",
        wrongReasons: {
          B: "Quốc hội chỉ là cơ quan lập pháp giám sát tài chính công, không phải toàn bộ phạm vi chứa hệ thống tài chính.",
          C: "Chính phủ chỉ là một chủ thể điều tiết và tham gia trong hệ thống tài chính.",
          D: "NHTW chỉ là một định chế trong hệ thống tài chính."
        },
        tip: "Hệ thống tài chính là 'mạch máu' không thể tách rời của nền kinh tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q027",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 9,
      type: "mcq",
      question: "Nếu CPI năm 2004 là 200, CPI năm 2005 là 180, vậy tỷ lệ lạm phát từ năm 2004 đến năm 2005 là bao nhiêu?",
      options: [
        { key: "A", text: "10%" },
        { key: "B", text: "0%" },
        { key: "C", text: "20%" },
        { key: "D", text: "-10%" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 27",
      explanation: {
        correctReason: "Tỷ lệ lạm phát được tính theo công thức $\\pi = \\frac{CPI_{2005} - CPI_{2004}}{CPI_{2004}} \\times 100\\% = \\frac{180 - 200}{200} \\times 100\\% = -10\\%$ (mức giá chung giảm nên đây là giảm phát).",
        wrongReasons: {
          A: "Quên dấu âm khi mức giá giảm từ 200 xuống 180.",
          B: "Sai vì CPI đã thay đổi đáng kể.",
          C: "Lấy hiệu tuyệt đối $200 - 180 = 20$ mà không chia cho $CPI_{2004}$."
        },
        tip: "$\\pi_t = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\\%$; CPI giảm thì tỷ lệ lạm phát mang dấu âm (giảm phát)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q028",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 3,
      type: "mcq",
      question: "Việc phân định nguồn thu của NSNN được quy định trong Luật NSNN. Cụ thể: Khoản thu từ thuế xuất nhập khẩu là",
      options: [
        { key: "A", text: "Khoản thu của NSĐP cấp Tỉnh/TP được hưởng 100%" },
        { key: "B", text: "Khoản thu phân chia tỷ lệ phần trăm (%) giữa NSTW và NSĐP" },
        { key: "C", text: "Khoản thu của NSTW được hưởng 100%" },
        { key: "D", text: "Khoản thu của NSĐP cấp Huyện/Quận được hưởng 100%" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 28",
      explanation: {
        correctReason: "Theo Luật Ngân sách nhà nước Việt Nam, thuế xuất khẩu, thuế nhập khẩu (cùng thuế GTGT hàng nhập khẩu, thuế TTĐB hàng nhập khẩu...) là khoản thu ngân sách trung ương được hưởng 100%.",
        wrongReasons: {
          A: "Ngân sách cấp tỉnh không hưởng 100% thuế xuất nhập khẩu.",
          B: "Các khoản thu phân chia theo tỷ lệ % gồm thuế GTGT (trừ hàng nhập khẩu), thuế TNDN, thuế TNCN, thuế TTĐB hàng trong nước...",
          D: "Ngân sách cấp huyện không hưởng khoản thu này."
        },
        tip: "Mọi sắc thuế gắn với hàng xuất nhập khẩu → NSTW hưởng 100%."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q029",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 8,
      type: "mcq",
      question: "Nhược điểm của công cụ dự trữ bắt buộc trong điều hành chính sách tiền tệ",
      options: [
        { key: "A", text: "Áp lực về khả năng thanh khoản với những ngân hàng thương mại có dự trữ vượt quá ở mức thấp" },
        { key: "B", text: "Làm mất khả năng đầu tư của các ngân hàng thương mại" },
        { key: "C", text: "Làm lãi suất liên ngân hàng giảm" },
        { key: "D", text: "Không cạnh tranh bình đẳng giữa các ngân hàng thương mại" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 29",
      explanation: {
        correctReason: "Khi NHTW tăng tỷ lệ dự trữ bắt buộc, các NHTM đang có dự trữ vượt mức thấp lập tức chịu áp lực thanh khoản gay gắt, phải bán gấp chứng khoán hoặc đi vay nóng để bù đắp dự trữ.",
        wrongReasons: {
          B: "Nói 'làm mất khả năng đầu tư' là quá cực đoan và không chính xác.",
          C: "Tăng dự trữ bắt buộc làm tăng cầu dự trữ nên đẩy lãi suất liên ngân hàng tăng, không phải giảm.",
          D: "Tỷ lệ dự trữ bắt buộc áp dụng thống nhất theo loại hình tiền gửi/tổ chức tín dụng, không phải nhược điểm cốt lõi như áp lực thanh khoản."
        },
        tip: "Nhược điểm của DTBB: tác động quá mạnh, kém linh hoạt và gây sốc thanh khoản cho NHTM có dự trữ vượt mức thấp."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q030",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 3,
      type: "mcq",
      question: "Chu trình ngân sách là toàn bộ các hoạt động ngân sách được sắp xếp theo trật tự như sau:",
      options: [
        { key: "A", text: "Lập dự toán NSNN, giao dự toán NSNN, phê duyệt dự toán NSNN, thực hiện NSNN và quyết toán NSNN" },
        { key: "B", text: "Lập dự toán NSNN, phê duyệt dự toán NSNN, giao dự toán NSNN, thực hiện dự toán NSNN và quyết toán NSNN" },
        { key: "C", text: "Lập dự toán NSNN, phê duyệt dự toán NSNN, thực hiện NSNN và quyết toán NSNN" },
        { key: "D", text: "Lập dự toán NSNN, giao dự toán NSNN, thực hiện dự toán NSNN, và quyết toán NSNN" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 30",
      explanation: {
        correctReason: "Theo giáo trình, chu trình ngân sách nhà nước diễn ra theo đúng trình tự logic: Lập dự toán NSNN → Phê duyệt dự toán NSNN → Giao dự toán NSNN → Chấp hành (thực hiện) dự toán NSNN → Quyết toán NSNN.",
        wrongReasons: {
          A: "Sai trình tự vì phải phê duyệt dự toán trước rồi mới giao dự toán.",
          C: "Thiếu bước giao dự toán NSNN.",
          D: "Thiếu bước phê duyệt dự toán NSNN."
        },
        tip: "Thứ tự chuẩn: Lập → Phê duyệt → Giao → Thực hiện → Quyết toán."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q031",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 5,
      type: "mcq",
      question: "Nhân tố làm giảm cung vốn vay:",
      options: [
        { key: "A", text: "Rủi ro của cổ phiếu giảm" },
        { key: "B", text: "Tỷ lệ lạm phát giảm" },
        { key: "C", text: "Mức độ biến động giá của cổ phiếu tăng" },
        { key: "D", text: "Thu nhập kỳ vọng của bất động sản giảm" }
      ],
      correct: ["A"],
      source: "Đề cuối kì số 13 – Câu 31",
      explanation: {
        correctReason: "Khi rủi ro của cổ phiếu giảm, cổ phiếu trở nên hấp dẫn hơn so với trái phiếu. Nhà đầu tư chuyển vốn sang cổ phiếu làm giảm cầu trái phiếu, tức là làm giảm cung vốn vay.",
        wrongReasons: {
          B: "Lạm phát giảm làm tăng lợi tức thực của trái phiếu → cầu trái phiếu (cung vốn vay) tăng.",
          C: "Giá cổ phiếu biến động mạnh hơn (rủi ro cổ phiếu tăng) làm trái phiếu an toàn hơn tương đối → cung vốn vay tăng.",
          D: "Thu nhập kỳ vọng của bất động sản giảm làm trái phiếu hấp dẫn hơn → cung vốn vay tăng."
        },
        tip: "Tài sản thay thế (cổ phiếu, BĐS) trở nên hấp dẫn hơn → Cầu trái phiếu (Cung vốn vay) giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q032",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 7,
      type: "mcq",
      question: "Tiền gửi có thể phát séc của NHTM là",
      options: [
        { key: "A", text: "DTBB" },
        { key: "B", text: "Tiền gửi giao dịch" },
        { key: "C", text: "Tiền gửi phi giao dịch" },
        { key: "D", text: "Dự trữ vượt mức" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 32",
      explanation: {
        correctReason: "Tiền gửi có thể phát séc (checkable deposits) chính là tiền gửi giao dịch (tiền gửi thanh toán, không kỳ hạn), cho phép chủ tài khoản rút tiền hoặc phát hành séc thanh toán bất cứ lúc nào.",
        wrongReasons: {
          A: "Dự trữ bắt buộc (DTBB) là khoản tài sản dự trữ NHTM gửi tại NHTW, không phải tiền gửi của khách hàng.",
          C: "Tiền gửi phi giao dịch là tiền gửi tiết kiệm và tiền gửi có kỳ hạn, không được phát séc thanh toán trực tiếp.",
          D: "Dự trữ vượt mức là phần tài sản dự trữ còn lại sau khi trừ DTBB."
        },
        tip: "Tiền gửi phát séc = Tiền gửi giao dịch (thanh toán); Tiền gửi tiết kiệm/có kỳ hạn = Tiền gửi phi giao dịch."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q033",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Trong các tài sản sau: (1) Tiền mặt, (2) Cổ phiếu, (3) Vàng, (4) Ngôi nhà. Trật tự sắp xếp theo mức độ thanh khoản giảm dần của các tài sản đó là:",
      options: [
        { key: "A", text: "1-2-3-4" },
        { key: "B", text: "1-4-3-2" },
        { key: "C", text: "2-1-4-3" },
        { key: "D", text: "1-3-2-4" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 33",
      explanation: {
        correctReason: "Tiền mặt (1) có tính thanh khoản cao nhất (100%); tiếp theo là Vàng (3) dễ bán nhanh với giá tương đối ổn định; sau đó là Cổ phiếu (2) bán được nhưng giá biến động rủi ro hơn; và thấp nhất là Ngôi nhà (4) vì bất động sản khó bán nhanh và chi phí giao dịch cao. Thứ tự giảm dần là 1-3-2-4.",
        wrongReasons: {
          A: "Đặt cổ phiếu có thanh khoản cao hơn vàng là không phù hợp theo đáp án giáo trình.",
          B: "Đặt ngôi nhà đứng thứ hai là sai vì bất động sản có tính thanh khoản thấp nhất.",
          C: "Đặt cổ phiếu đứng trước tiền mặt là sai vì tiền mặt luôn có thanh khoản cao nhất."
        },
        tip: "Thanh khoản giảm dần: Tiền mặt > Vàng > Cổ phiếu > Bất động sản (Ngôi nhà)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q034",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 3,
      type: "mcq",
      question: "Trong các khoản chi sau, khoản chi nào là thuộc chi thường xuyên?",
      options: [
        { key: "A", text: "Chi xây dựng trường học" },
        { key: "B", text: "Chi phí chuyển nhượng đầu tư" },
        { key: "C", text: "Chi thành lập doanh nghiệp nhà nước" },
        { key: "D", text: "Chi về bảo vệ chủ quyền quốc gia" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 34",
      explanation: {
        correctReason: "Chi về bảo vệ chủ quyền quốc gia (quốc phòng, an ninh) là khoản chi nhằm duy trì hoạt động thường xuyên của bộ máy nhà nước và bảo vệ Tổ quốc, thuộc nhóm chi thường xuyên của NSNN.",
        wrongReasons: {
          A: "Chi xây dựng cơ bản (xây dựng trường học) thuộc chi đầu tư phát triển.",
          B: "Gắn với hoạt động đầu tư phát triển.",
          C: "Chi cấp vốn thành lập doanh nghiệp nhà nước thuộc chi đầu tư phát triển."
        },
        tip: "Quốc phòng, an ninh, quản lý hành chính, sự nghiệp = Chi thường xuyên; Xây dựng cơ bản, góp vốn DNNN = Chi đầu tư phát triển."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q035",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 9,
      type: "mcq",
      question: "Lạm phát tác động như thế nào đến hiệu quả kinh tế?",
      options: [
        { key: "A", text: "Phản ánh đúng tín hiệu của giá" },
        { key: "B", text: "Kích thích đầu tư nước ngoài" },
        { key: "C", text: "Làm giảm giá hàng hóa trong nước" },
        { key: "D", text: "Làm biến dạng cơ cấu đầu tư" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 35",
      explanation: {
        correctReason: "Lạm phát làm sai lệch tín hiệu giá cả, khiến các nhà đầu tư chuyển dòng vốn khỏi sản xuất dài hạn sang các lĩnh vực đầu cơ ngắn hạn, tích trữ tài sản (vàng, ngoại tệ, bất động sản), từ đó làm biến dạng cơ cấu đầu tư và giảm hiệu quả kinh tế.",
        wrongReasons: {
          A: "Ngược lại, lạm phát làm sai lệch (bóp méo) tín hiệu giá cả.",
          B: "Lạm phát cao làm gia tăng bất ổn vĩ mô, hạn chế thu hút đầu tư nước ngoài.",
          C: "Lạm phát là sự tăng lên của mức giá chung, không làm giảm giá hàng hóa."
        },
        tip: "Lạm phát → Méo mó tín hiệu giá → Đầu cơ ngắn hạn → Biến dạng cơ cấu đầu tư."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q036",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 4,
      type: "mcq",
      question: "Khoản nào sau đây không thuộc vốn chủ sở hữu?",
      options: [
        { key: "A", text: "Vốn góp của cổ đông" },
        { key: "B", text: "Các khoản nợ phải trả" },
        { key: "C", text: "Quỹ đầu tư phát triển" },
        { key: "D", text: "Thặng dư vốn cổ phần" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 36",
      explanation: {
        correctReason: "Trên bảng cân đối kế toán, nguồn vốn gồm hai phần tách biệt là Nợ phải trả và Vốn chủ sở hữu. Do đó các khoản nợ phải trả không thuộc vốn chủ sở hữu.",
        wrongReasons: {
          A: "Vốn góp của chủ sở hữu/cổ đông là bộ phận cốt lõi của vốn chủ sở hữu.",
          C: "Quỹ đầu tư phát triển được trích lập từ lợi nhuận sau thuế, thuộc vốn chủ sở hữu.",
          D: "Thặng dư vốn cổ phần thuộc vốn chủ sở hữu."
        },
        tip: "Nguồn vốn = Nợ phải trả + Vốn chủ sở hữu (hai bộ phận hoàn toàn tách biệt)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q037",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 7,
      type: "mcq",
      question: "Khi khách hàng thực hiện hoạt động thanh toán cho người khác thuộc cùng hệ thống ngân hàng, bảng cân đối kế toán của NHTM sẽ thay đổi như thế nào?",
      options: [
        { key: "A", text: "Dự trữ bắt buộc của NHTM giảm xuống" },
        { key: "B", text: "Dự trữ bắt buộc của NHTM không đổi" },
        { key: "C", text: "Tổng tài sản của NHTM tăng lên" },
        { key: "D", text: "Tổng nguồn vốn của NHTM giảm xuống" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 37",
      explanation: {
        correctReason: "Thanh toán chuyển khoản giữa hai khách hàng trong cùng một hệ thống ngân hàng chỉ là bút toán chuyển số dư tiền gửi từ tài khoản người trả sang tài khoản người thụ hưởng. Tổng tiền gửi không đổi nên dự trữ bắt buộc (và tổng tài sản, tổng nguồn vốn) của NHTM đều không đổi.",
        wrongReasons: {
          A: "Sai vì tổng tiền gửi không giảm.",
          C: "Sai vì không có dòng tiền mới chảy vào ngân hàng.",
          D: "Sai vì tiền không rời khỏi hệ thống ngân hàng đó."
        },
        tip: "Chuyển khoản nội bộ cùng ngân hàng → Chỉ đổi tên chủ tài khoản, tổng tiền gửi & DTBB không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q038",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 8,
      type: "mcq",
      question: "Cơ sở tiền tệ (MB) tăng lên khi:",
      options: [
        { key: "A", text: "Ngân hàng thương mại phát hành chứng chỉ tiền gửi" },
        { key: "B", text: "Ngân hàng thương mại phát hành trái phiếu" },
        { key: "C", text: "Ngân hàng thương mại bán trái phiếu chính phủ trên thị trường mở" },
        { key: "D", text: "Ngân hàng thương mại tăng vốn chủ sở hữu" }
      ],
      correct: ["C"],
      source: "Đề cuối kì số 13 – Câu 38",
      explanation: {
        correctReason: "Khi NHTM bán trái phiếu chính phủ trên thị trường mở (nghĩa là NHTW mua vào trái phiếu chính phủ), NHTW thanh toán bằng cách ghi có vào tài khoản dự trữ ($R$) của NHTM, làm cơ sở tiền tệ $MB = C + R$ tăng lên.",
        wrongReasons: {
          A: "Phát hành chứng chỉ tiền gửi chỉ chuyển tiền từ công chúng vào NHTM, không làm tăng $MB$.",
          B: "NHTM phát hành trái phiếu huy động tiền từ công chúng không làm thay đổi $MB$.",
          D: "Tăng vốn chủ sở hữu từ cổ đông chỉ dịch chuyển tiền trong khu vực tư nhân/NHTM, không do NHTW bơm tiền nên $MB$ không tăng."
        },
        tip: "NHTW mua TPCP (= NHTM bán TPCP trên thị trường mở) → NHTW bơm tiền vào dự trữ $R \\Rightarrow MB \\uparrow$."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q039",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Để một hàng hóa hoạt động hiệu quả như tiền thì nó phải:",
      options: [
        { key: "A", text: "Khó mang theo" },
        { key: "B", text: "Bị hư hỏng nhanh chóng để nguồn cung của nó không trở nên quá lớn" },
        { key: "C", text: "Có tính chất quý hiếm" },
        { key: "D", text: "Dễ dàng tiêu chuẩn hóa và dễ dàng trong việc xác định giá trị" }
      ],
      correct: ["D"],
      source: "Đề cuối kì số 13 – Câu 39",
      explanation: {
        correctReason: "Để hoạt động hiệu quả như phương tiện trao đổi (tiền tệ), một hàng hóa phải đáp ứng 5 tiêu chuẩn: dễ tiêu chuẩn hóa (dễ xác định giá trị), được chấp nhận rộng rãi, dễ chia nhỏ, dễ mang theo và không bị hư hỏng nhanh (bền).",
        wrongReasons: {
          A: "Ngược lại, tiền phải dễ mang theo (gọn nhẹ).",
          B: "Ngược lại, tiền phải bền, không dễ hư hỏng.",
          C: "Quý hiếm không phải điều kiện đủ theo 5 tiêu chuẩn của phương tiện trao đổi hiệu quả (tiền pháp định ngày nay không phải hàng hóa quý hiếm)."
        },
        tip: "5 tiêu chuẩn của tiền: Dễ tiêu chuẩn hóa – Chấp nhận rộng rãi – Dễ chia nhỏ – Dễ mang theo – Bền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "f-d03-q040",
      bank: "final",
      examId: "d03",
      examNumber: 13,
      chapter: 1,
      type: "mcq",
      question: "Các khối tiền tệ là:",
      options: [
        { key: "A", text: "Công cụ đo lường của cải của các cá nhân, doanh nghiệp" },
        { key: "B", text: "Công cụ đo lường lượng tiền cung ứng được báo cáo bởi NHTW" },
        { key: "C", text: "Công cụ đo lường lượng tiền huy động của các NHTM" },
        { key: "D", text: "Công cụ quy định về hình thức lưu thông tiền tệ của quốc gia, được quy định bằng pháp luật" }
      ],
      correct: ["B"],
      source: "Đề cuối kì số 13 – Câu 40",
      explanation: {
        correctReason: "Các khối tiền tệ ($M1, M2, M3, L$) là các thước đo lượng tiền cung ứng trong nền kinh tế được sắp xếp theo mức độ thanh khoản giảm dần và do Ngân hàng Trung ương thống kê, công bố để phục vụ điều hành chính sách tiền tệ.",
        wrongReasons: {
          A: "Khối tiền tệ không đo toàn bộ của cải (như bất động sản, cổ phiếu, máy móc).",
          C: "Khối tiền tệ bao gồm cả tiền mặt ngoài ngân hàng, không chỉ lượng tiền huy động của NHTM.",
          D: "Quy định hình thức lưu thông tiền tệ thuộc chế độ lưu thông tiền tệ, không phải khái niệm khối tiền tệ."
        },
        tip: "Khối tiền tệ ($M1, M2, M3, L$) = Thước đo lượng cung tiền do NHTW báo cáo."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
