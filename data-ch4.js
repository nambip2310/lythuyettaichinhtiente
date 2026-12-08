/**
 * DỮ LIỆU CHƯƠNG 4: TÀI CHÍNH DOANH NGHIỆP
 * Nguồn: slide lttctt.pdf (Tr. 31–39), TÓM TẮT TÀI CHÍNH TIỀN TỆ 2023.pdf (Tr. 7),
 *        Chương 4_Tài chính doanh nghiệp.pdf (64 câu gốc -> 63 câu sau khi gộp câu 51 trùng nguyên văn câu 48).
 * Biến toàn cục: window.DATA_CH4
 */
window.DATA_CH4 = {
  id: 4,
  name: "Tài chính doanh nghiệp",
  note: "Gồm 6 mục lý thuyết đầy đủ từ Slide Tr. 31–39 & Tóm tắt Tr. 7, 15 flashcard và 63 câu trắc nghiệm (đã rút gọn 1 câu trùng lặp: Câu 51 trùng nguyên văn Câu 48).",
  keywords: [
    "Tài chính doanh nghiệp",
    "Phân loại doanh nghiệp",
    "Bảng cân đối kế toán",
    "Vốn chủ sở hữu",
    "Vốn điều lệ",
    "Vốn pháp định",
    "Cổ phiếu phổ thông",
    "Cổ phiếu ưu đãi",
    "Cổ phiếu quỹ",
    "Trái phiếu doanh nghiệp",
    "Lá chắn thuế",
    "Vốn lưu động",
    "Vốn cố định",
    "Chu kỳ chuyển đổi tiền mặt (CCC)",
    "EPS và P/E"
  ],
  theory: [
    {
      id: "c4-t01",
      title: "4.1. Tổng quan về Doanh nghiệp và Tài chính doanh nghiệp",
      source: "Slide Ch.4 (Tr. 31–32) · Tóm tắt 2023 (Tr. 7)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Tài chính doanh nghiệp",
          content: "Tài chính doanh nghiệp là tổng hòa các mối quan hệ kinh tế, tiền tệ gắn liền với việc tạo lập, phân phối và sử dụng các nguồn lực tài chính trong quá trình sản xuất kinh doanh của doanh nghiệp."
        },
        {
          type: "table",
          label: "Phân loại các loại hình doanh nghiệp chủ yếu",
          headers: ["Loại hình", "Đặc điểm sở hữu & trách nhiệm", "Vốn & quyền phát hành chứng khoán"],
          rows: [
            ["Doanh nghiệp tư nhân (DNTN)", "Do 1 cá nhân bỏ vốn làm chủ; chịu trách nhiệm vô hạn bằng toàn bộ tài sản; có thể tự hoặc thuê người điều hành nhưng vẫn phải chịu trách nhiệm.", "Không có tư cách pháp nhân, không được phát hành chứng khoán."],
            ["Công ty TNHH", "Do 1 hay nhiều thành viên sở hữu (cá nhân hoặc tổ chức); chịu trách nhiệm hữu hạn trong phạm vi vốn góp.", "Vốn được chia thành nhiều phần không bằng nhau; không được phát hành cổ phiếu."],
            ["Công ty cổ phần (CTCP)", "Thuộc sở hữu của các cổ đông; chịu trách nhiệm hữu hạn trong phạm vi vốn góp. Bắt buộc phải có cổ phiếu phổ thông.", "Vốn chia thành các phần bằng nhau (cổ phần); có quyền phát hành chứng khoán (cổ phiếu, trái phiếu); huy động vốn nhanh chóng."],
            ["Công ty hợp danh", "Phải có ít nhất 2 thành viên hợp danh (cá nhân, chịu trách nhiệm vô hạn bằng toàn bộ tài sản); có thể có thành viên góp vốn (chịu trách nhiệm hữu hạn).", "Không được phát hành chứng khoán."]
          ]
        },
        {
          type: "characteristics",
          label: "Mục tiêu, vai trò và 3 quyết định chiến lược của Quản trị TCDN",
          items: [
            "Mục tiêu tài chính phù hợp nhất của công ty cổ phần: Tối đa hóa giá trị công ty cho các cổ đông (tối đa hóa giá trị cổ phiếu trên thị trường), không chỉ đơn thuần tối đa hóa lợi nhuận hay doanh số.",
            "Vai trò của quản trị TCDN: (1) Huy động đảm bảo đầy đủ và kịp thời vốn cho hoạt động kinh doanh; (2) Tổ chức sử dụng vốn tiết kiệm và hiệu quả; (3) Giám sát, kiểm tra chặt chẽ các mặt hoạt động sản xuất kinh doanh.",
            "3 nội dung (quyết định chiến lược) của nhà quản trị tài chính: (1) Quyết định đầu tư (tạo giá trị cho doanh nghiệp); (2) Quyết định tài trợ / quyết định nguồn vốn (huy động vốn, lựa chọn cơ cấu vốn); (3) Quyết định phân chia lợi nhuận / chính sách cổ tức. (Quyết định dự trữ vốn bằng tiền là quyết định tác nghiệp trong quản lý vốn lưu động)."
          ]
        }
      ]
    },
    {
      id: "c4-t02",
      title: "4.2. Hệ thống Báo cáo tài chính doanh nghiệp",
      source: "Slide Ch.4 (Tr. 33) · Tóm tắt 2023 (Tr. 7)",
      blocks: [
        {
          type: "classification",
          label: "4 thành phần Báo cáo tài chính của doanh nghiệp",
          items: [
            "Bảng cân đối kế toán: Phản ánh tình hình Tài sản (đầu ra) và Nguồn vốn (đầu vào) của doanh nghiệp tại một thời điểm nhất định.",
            "Báo cáo kết quả hoạt động kinh doanh: Phản ánh Doanh thu – Chi phí – Lợi nhuận trong một kỳ kế toán.",
            "Báo cáo lưu chuyển tiền tệ: Phản ánh Dòng tiền vào – Dòng tiền ra của doanh nghiệp trong kỳ.",
            "Thuyết minh báo cáo tài chính: Giải trình, bổ sung chi tiết cho các chỉ tiêu trên báo cáo tài chính."
          ]
        },
        {
          type: "formula",
          label: "Phương trình kế toán cơ bản trên Bảng cân đối kế toán",
          content: "$$\\text{Tổng Tài sản (Đầu ra)} = \\text{Tổng Nguồn vốn (Đầu vào)}$$\n$$\\text{Tài sản lưu động} + \\text{Tài sản cố định} = \\text{Nợ phải trả (Vốn vay)} + \\text{Vốn chủ sở hữu}$$"
        }
      ]
    },
    {
      id: "c4-t03",
      title: "4.3. Nguồn vốn của doanh nghiệp: Vốn chủ sở hữu và Vốn vay",
      source: "Slide Ch.4 (Tr. 34–37) · Tóm tắt 2023 (Tr. 7)",
      blocks: [
        {
          type: "classification",
          label: "Phân loại nguồn vốn doanh nghiệp",
          items: [
            "Căn cứ vào đặc điểm luân chuyển vốn: Vốn ngắn hạn và Vốn dài hạn.",
            "Căn cứ vào hình thái tồn tại: Vốn hữu hình và Vốn vô hình.",
            "Căn cứ vào tính chất sở hữu: Nguồn vốn chủ sở hữu và Các nguồn vốn vay (Nợ phải trả). Vốn là điều kiện tiền đề, đảm bảo sự tồn tại ổn định và phát triển của doanh nghiệp."
          ]
        },
        {
          type: "table",
          label: "Phân biệt Vốn điều lệ và Vốn pháp định",
          headers: ["Tiêu chí", "Vốn điều lệ", "Vốn pháp định"],
          rows: [
            ["Khái niệm", "Là số vốn do các chủ sở hữu đóng góp hoặc cam kết góp vốn và được ghi vào điều lệ công ty.", "Là mức vốn tối thiểu phải có theo quy định của pháp luật để thành lập doanh nghiệp."],
            ["Quy định / Ví dụ trong tài liệu", "Theo Luật DN 2014: các cổ đông sáng lập chỉ cần đăng ký mua tối thiểu 20% tổng số cổ phần phổ thông được quyền chào bán tại thời điểm ĐKKD; 80% còn lại chào bán trong thời hạn 3 năm.", "Một số ngành nghề có vốn pháp định: NH TMCP (3.000 tỷ đồng), Công ty tài chính (500 tỷ), Kinh doanh BĐS (6 tỷ), Đưa người lao động ra nước ngoài (5 tỷ)."]
          ]
        },
        {
          type: "characteristics",
          label: "Các kênh huy động Vốn chủ sở hữu",
          items: [
            "Vốn góp ban đầu của chủ sở hữu / cổ đông sáng lập (vốn góp cổ đông, quỹ đầu tư phát triển, quỹ đầu tư XDCB, thặng dư vốn cổ phần đều thuộc vốn chủ sở hữu).",
            "Phát hành cổ phiếu (cổ phiếu phổ thông, cổ phiếu ưu đãi): làm tăng vốn chủ sở hữu. Lưu ý: mua cổ phiếu quỹ làm GIẢM vốn chủ sở hữu (cổ phiếu quỹ không được chia cổ tức, không có quyền biểu quyết). Tại Việt Nam, mệnh giá cổ phiếu chào bán ra công chúng theo luật chứng khoán là 10.000 đồng.",
            "Tài trợ nội bộ (lợi nhuận giữ lại tái đầu tư): làm tăng vốn chủ sở hữu nhưng KHÔNG làm tăng vốn điều lệ (trừ khi chia cổ tức bằng cổ phiếu) và không làm thiệt hại cho cổ đông vì làm tăng giá trị cổ phần."
          ]
        },
        {
          type: "characteristics",
          label: "Các kênh huy động Vốn vay (Nợ phải trả)",
          items: [
            "Tín dụng thương mại (mua bán chịu giữa các doanh nghiệp; nợ phải trả nhà cung cấp): phương thức huy động vốn ngắn hạn.",
            "Tín dụng ngân hàng: phổ biến cho mọi loại hình doanh nghiệp (đặc biệt quan trọng với doanh nghiệp vừa và nhỏ và là nguồn vốn quan trọng nhất đáp ứng nhu cầu đầu tư phát triển, hiện đại hóa của doanh nghiệp Việt Nam); giúp doanh nghiệp bảo toàn quyền kiểm soát và thúc đẩy sử dụng vốn hiệu quả.",
            "Phát hành trái phiếu: làm tăng nợ phải trả và tài sản, KHÔNG làm thay đổi vốn chủ sở hữu. Trái phiếu có khả năng chuyển đổi cho phép chuyển sang cổ phiếu phổ thông (không phải chuyển thành tiền mặt). Lãi trái phiếu không phải lúc nào cũng cố định (có loại lãi suất thả nổi, zero-coupon).",
            "Tín dụng thuê mua (thuê tài chính): giúp thực hiện nhanh dự án đầu tư, tiếp cận vốn dễ hơn vay truyền thống, cung cấp vốn trung và dài hạn.",
            "Lưu ý đòn bẩy tài chính: Tăng tỷ lệ nợ chỉ làm tăng ROE khi tỷ suất sinh lời trên tài sản (ROA) lớn hơn lãi suất vay; nếu ngược lại sẽ làm giảm ROE và tăng rủi ro tài chính."
          ]
        }
      ]
    },
    {
      id: "c4-t04",
      title: "4.4. So sánh Cổ phiếu – Trái phiếu và Chỉ tiêu định giá (EPS, P/E)",
      source: "Slide Ch.4 (Tr. 36–37) · Câu hỏi Ch.4 (C46–C53)",
      blocks: [
        {
          type: "table",
          label: "So sánh Cổ phiếu phổ thông, Cổ phiếu ưu đãi và Trái phiếu",
          headers: ["Tiêu chí", "Cổ phiếu phổ thông", "Cổ phiếu ưu đãi", "Trái phiếu"],
          rows: [
            ["Bản chất & thời hạn", "Chứng khoán vốn, vô thời hạn, không hoàn trả gốc.", "Chứng khoán vốn lai nợ, không bắt buộc trả cổ tức đúng kỳ như lãi trái phiếu.", "Chứng khoán nợ, có thời hạn, bắt buộc hoàn trả mệnh giá khi đáo hạn và trả lãi đúng hạn."],
            ["Quyền biểu quyết & hưởng lợi", "Đầy đủ quyền của chủ sở hữu (có quyền biểu quyết); hưởng lợi trực tiếp khi lợi nhuận DN tăng.", "Ưu tiên về cổ tức và thanh toán khi giải thể, nhưng thường KHÔNG có quyền biểu quyết.", "Là chủ nợ, không có quyền biểu quyết; chỉ nhận lãi cố định/thỏa thuận, ưu tiên thanh toán trước cổ đông."],
            ["Lá chắn thuế", "Không (cổ tức trả từ LNST).", "Không (cổ tức ưu đãi không được trừ vào thu nhập chịu thuế → chi phí cao hơn trái phiếu).", "Có tận dụng lá chắn thuế (lãi vay được trừ khi tính thuế TNDN)."],
            ["Mức độ rủi ro", "Rủi ro cao nhất với nhà đầu tư; thấp hơn với DN phát hành.", "Rủi ro trung bình với nhà đầu tư.", "Rủi ro THẤP NHẤT với nhà đầu tư; rủi ro CAO NHẤT với doanh nghiệp phát hành."]
          ]
        },
        {
          type: "formula",
          label: "Công thức chỉ số EPS và P/E",
          content: "$$\\text{EPS} = \\frac{\\text{Lợi nhuận sau thuế} - \\text{Cổ tức cổ phần ưu đãi}}{\\text{Số lượng cổ phần phổ thông đang lưu hành}}$$\n$$P/E = \\frac{\\text{Thị giá cổ phiếu}}{\\text{EPS}}$$"
        }
      ]
    },
    {
      id: "c4-t05",
      title: "4.5. Tài sản lưu động và Quản trị Vốn lưu động",
      source: "Slide Ch.4 (Tr. 38) · Câu hỏi Ch.4 (C18–C27, C55–C61)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Vốn lưu động và cấu phần Tài sản lưu động",
          content: "Theo nguyên lý chung, vốn lưu động là giá trị biểu hiện bằng tiền của toàn bộ tài sản lưu động của doanh nghiệp. Tài sản lưu động bao gồm: tiền mặt, các khoản tương đương tiền (như chứng khoán ngắn hạn dễ bán, tín phiếu kho bạc, kỳ phiếu ngân hàng ngắn hạn), đầu tư tài chính ngắn hạn, các khoản phải thu, hàng tồn kho và tài sản lưu động khác (chi phí trả trước, tạm ứng...)."
        },
        {
          type: "characteristics",
          label: "Nguyên tắc quản trị Vốn lưu động",
          items: [
            "Mục tiêu quan trọng nhất của quản trị vốn lưu động: Đảm bảo khả năng thanh khoản và sự liên tục của hoạt động sản xuất kinh doanh với chi phí hợp lý.",
            "Chi phí cơ hội của vốn lưu động tăng khi doanh nghiệp dự trữ tiền mặt quá nhiều hoặc tồn kho tăng quá mức (vốn bị ứ đọng không sinh lời).",
            "Tăng tốc độ luân chuyển vốn lưu động (vòng quay nhanh hơn) giúp giảm quy mô vốn lưu động cần thiết với cùng một mức doanh thu.",
            "Quản trị tồn kho, DSO và DPO đều phải đạt mức TỐI ƯU chứ không cực đoan: tồn kho quá thấp gây thiếu hàng/gián đoạn SX; ép giảm DSO quá mức gây mất khách hàng; kéo dài DPO quá mức gây mất chiết khấu thanh toán sớm và tổn hại uy tín với nhà cung cấp.",
            "Nguyên tắc tương thích kỳ hạn: Nhu cầu vốn lưu động tạm thời (theo mùa vụ) có thể được tài trợ bằng vốn vay ngắn hạn (vay ngân hàng, tín dụng thương mại) và nội lực doanh nghiệp. Tài sản dài hạn vẫn có thể dùng làm tài sản thế chấp cho khoản vay ngắn hạn."
          ]
        },
        {
          type: "formula",
          label: "Chu kỳ chuyển đổi tiền mặt (Cash Conversion Cycle – CCC)",
          content: "$$CCC = \\text{Kỳ tồn kho (DIO)} + \\text{Kỳ thu tiền (DSO)} - \\text{Kỳ thanh toán cho nhà cung cấp (DPO)}$$\n(Kéo dài DPO giúp giảm CCC; tăng DIO hoặc tăng DSO làm tăng CCC)."
        }
      ]
    },
    {
      id: "c4-t06",
      title: "4.6. Tài sản cố định và Vốn cố định",
      source: "Slide Ch.4 (Tr. 39) · Câu hỏi Ch.4 (C41, C43, C64)",
      blocks: [
        {
          type: "concept",
          label: "Khái niệm Tài sản cố định và Vốn cố định",
          content: "Vốn cố định là biểu hiện bằng tiền của tài sản cố định. Tài sản cố định tham gia vào nhiều chu kỳ sản xuất kinh doanh, giữ nguyên hình thái vật chất ban đầu và giá trị của nó được chuyển dịch dần từng phần vào giá trị sản phẩm thông qua khấu hao."
        },
        {
          type: "classification",
          label: "Phân loại Tài sản cố định (đã chuẩn hóa từ lỗi đánh máy ở Slide Tr. 39)",
          items: [
            "Tài sản cố định hữu hình: Máy móc, thiết bị, nhà xưởng, phương tiện vận tải, máy chủ và thiết bị phần cứng...",
            "Tài sản cố định vô hình: Quyền sử dụng đất, bản quyền, bằng sáng chế, thương hiệu, quyền sở hữu trí tuệ và chi phí phát triển phần mềm (chiếm tỷ trọng lớn nhất và quyết định năng lực cạnh tranh ở doanh nghiệp công nghệ – phần mềm)."
          ]
        },
        {
          type: "characteristics",
          label: "Sự khác nhau căn bản và ý nghĩa phân biệt Vốn cố định – Vốn lưu động",
          items: [
            "Khác nhau căn bản ở 3 tiêu chí: (1) Đặc điểm luân chuyển (vốn cố định luân chuyển từng phần qua nhiều chu kỳ; vốn lưu động luân chuyển toàn bộ trong một chu kỳ); (2) Hình thái tồn tại (TSCĐ giữ nguyên hình thái; TSLĐ thay đổi hình thái liên tục); (3) Thời gian sử dụng (dài hạn – ngắn hạn).",
            "Ý nghĩa nghiên cứu sự phân biệt: Giúp doanh nghiệp tìm ra các biện pháp quản lý, sử dụng hiệu quả nhất đối với từng loại vốn, phù hợp với đặc điểm luân chuyển của mỗi loại."
          ]
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "c4-fc001",
      chapter: 4,
      front: "Khái niệm Tài chính doanh nghiệp?",
      back: "Là tổng hòa các mối quan hệ kinh tế, tiền tệ gắn liền với việc tạo lập, phân phối và sử dụng các nguồn lực tài chính trong quá trình sản xuất kinh doanh của doanh nghiệp.",
      source: "Tóm tắt 2023 (Tr. 7)"
    },
    {
      id: "c4-fc002",
      chapter: 4,
      front: "Mục tiêu tài chính phù hợp nhất của một công ty cổ phần là gì?",
      back: "Tối đa hóa giá trị công ty cho các cổ đông (tối đa hóa giá trị cổ phiếu trên thị trường), không chỉ đơn thuần là tối đa hóa lợi nhuận hiện tại hay doanh số.",
      source: "Slide Ch.4 · Câu 32, 33"
    },
    {
      id: "c4-fc003",
      chapter: 4,
      front: "3 quyết định chiến lược của nhà quản trị tài chính doanh nghiệp là gì?",
      back: "1) Quyết định đầu tư (tạo giá trị cho DN);\n2) Quyết định tài trợ / nguồn vốn (huy động vốn, cơ cấu vốn);\n3) Quyết định phân chia lợi nhuận (chính sách cổ tức).",
      source: "Câu 31, 34, 54"
    },
    {
      id: "c4-fc004",
      chapter: 4,
      front: "Phân biệt 4 loại hình doanh nghiệp: DNTN, TNHH, Cổ phần, Hợp danh về quyền phát hành cổ phiếu?",
      back: "Chỉ Công ty cổ phần có quyền phát hành cổ phiếu (và bắt buộc phải có cổ phiếu phổ thông). DNTN, Công ty TNHH và Công ty hợp danh KHÔNG được phát hành cổ phiếu.",
      source: "Tóm tắt 2023 (Tr. 7) · Câu 29"
    },
    {
      id: "c4-fc005",
      chapter: 4,
      front: "4 thành phần Báo cáo tài chính và phương trình Bảng cân đối kế toán?",
      back: "4 báo cáo: Bảng CĐKT, Báo cáo KQ HĐKD, Báo cáo lưu chuyển tiền tệ, Thuyết minh BCTC.\nPhương trình: Tổng Tài sản (TSLĐ + TSCĐ) = Tổng Nguồn vốn (Nợ phải trả + Vốn chủ sở hữu).",
      source: "Tóm tắt 2023 (Tr. 7)"
    },
    {
      id: "c4-fc006",
      chapter: 4,
      front: "Phân biệt Vốn điều lệ và Vốn pháp định?",
      back: "- Vốn điều lệ: Số vốn chủ sở hữu đóng góp hoặc cam kết góp, ghi vào điều lệ công ty.\n- Vốn pháp định: Mức vốn tối thiểu phải có theo quy định của pháp luật để thành lập doanh nghiệp trong một số ngành nghề (vd: NHTMCP 3.000 tỷ, Cty tài chính 500 tỷ).",
      source: "Tóm tắt 2023 (Tr. 7)"
    },
    {
      id: "c4-fc007",
      chapter: 4,
      front: "Cổ phiếu quỹ là gì và tác động thế nào đến Vốn chủ sở hữu?",
      back: "Là cổ phiếu đã phát hành và được chính tổ chức phát hành mua lại trên thị trường. Mua cổ phiếu quỹ làm GIẢM vốn chủ sở hữu; cổ phiếu quỹ không được chia cổ tức và không có quyền biểu quyết.",
      source: "Câu 8, 40"
    },
    {
      id: "c4-fc008",
      chapter: 4,
      front: "Phát hành trái phiếu tác động thế nào đến Vốn chủ sở hữu và Nợ phải trả?",
      back: "Phát hành trái phiếu chỉ làm tăng Nợ phải trả và Tài sản (tiền), KHÔNG làm thay đổi (không tăng, không giảm) Vốn chủ sở hữu.",
      source: "Câu 2, 6, 7"
    },
    {
      id: "c4-fc009",
      chapter: 4,
      front: "Trái phiếu có khả năng chuyển đổi là gì?",
      back: "Là trái phiếu cho phép người nắm giữ chuyển đổi thành cổ phiếu phổ thông của công ty phát hành theo tỷ lệ và điều kiện xác định (KHÔNG phải chuyển đổi thành tiền mặt).",
      source: "Câu 1"
    },
    {
      id: "c4-fc010",
      chapter: 4,
      front: "So sánh rủi ro của Trái phiếu với Cổ phiếu đối với nhà đầu tư và doanh nghiệp phát hành?",
      back: "- Đối với nhà đầu tư: Trái phiếu có rủi ro THẤP NHẤT (lãi xác định, hoàn gốc đáo hạn, ưu tiên thanh toán trước cổ đông).\n- Đối với doanh nghiệp phát hành: Trái phiếu có rủi ro CAO NHẤT (bắt buộc trả lãi và gốc đúng hạn bất kể KQKD).",
      source: "Câu 49, 50"
    },
    {
      id: "c4-fc011",
      chapter: 4,
      front: "Tại sao phát hành cổ phiếu không tận dụng được 'lá chắn thuế' như trái phiếu?",
      back: "Lãi vay trái phiếu được tính vào chi phí hợp lý để trừ trước khi tính thuế TNDN (tạo lá chắn thuế), còn cổ tức (kể cả cổ tức ưu đãi) được chi trả từ lợi nhuận sau thuế nên không được trừ thuế.",
      source: "Câu 46, 47"
    },
    {
      id: "c4-fc012",
      chapter: 4,
      front: "Công thức tính chỉ số EPS và P/E?",
      back: "EPS = (Lợi nhuận sau thuế – Cổ tức cổ phần ưu đãi) / Số lượng cổ phần phổ thông đang lưu hành.\nP/E = Thị giá cổ phiếu / EPS.",
      source: "Câu 52, 53"
    },
    {
      id: "c4-fc013",
      chapter: 4,
      front: "Mục tiêu quan trọng nhất của quản trị vốn lưu động và công thức Chu kỳ chuyển đổi tiền mặt (CCC)?",
      back: "Mục tiêu: Đảm bảo khả năng thanh khoản và hoạt động liên tục với chi phí hợp lý.\nCông thức: CCC = Kỳ tồn kho (DIO) + Kỳ thu tiền (DSO) – Kỳ thanh toán nhà cung cấp (DPO).",
      source: "Câu 56, 58"
    },
    {
      id: "c4-fc014",
      chapter: 4,
      front: "Khi nào việc tăng tỷ lệ nợ (đòn bẩy tài chính) làm tăng ROE?",
      back: "Chỉ khi tỷ suất sinh lời trên tài sản (ROA) lớn hơn lãi suất vay. Nếu ROA nhỏ hơn lãi suất vay, tăng nợ sẽ làm giảm ROE và tăng rủi ro tài chính.",
      source: "Câu 24"
    },
    {
      id: "c4-fc015",
      chapter: 4,
      front: "Sự khác nhau căn bản giữa Vốn lưu động và Vốn cố định?",
      back: "Khác nhau căn bản ở 3 tiêu chí: Đặc điểm luân chuyển (toàn bộ 1 chu kỳ vs từng phần nhiều chu kỳ), Hình thức tồn tại (thay đổi hình thái vs giữ nguyên hình thái) và Thời gian sử dụng (ngắn hạn vs dài hạn).",
      source: "Slide Ch.4 (Tr. 38–39) · Câu 41"
    }
  ],
  questions: [
    {
      id: "c4-q001",
      chapter: 4,
      type: "tf",
      question: "Trái phiếu có khả năng chuyển đổi là trái phiếu có thể chuyển thành tiền mặt một cách dễ dàng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 1",
      explanation: {
        correctReason: "Sai. Trái phiếu có khả năng chuyển đổi (convertible bond) là trái phiếu cho phép người nắm giữ chuyển đổi thành cổ phiếu phổ thông của công ty phát hành theo tỷ lệ và điều kiện xác định, không phải chuyển thành tiền mặt.",
        wrongReasons: {
          "A": "Khả năng chuyển đổi thành tiền mặt dễ dàng là 'tính thanh khoản', không phải định nghĩa của trái phiếu chuyển đổi."
        },
        tip: "Trái phiếu chuyển đổi = chuyển từ Nợ (trái phiếu) sang Vốn (cổ phiếu phổ thông)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q002",
      chapter: 4,
      type: "tf",
      question: "Khi doanh nghiệp phát hành trái phiếu, vốn chủ sở hữu của doanh nghiệp sẽ tăng lên",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 2",
      explanation: {
        correctReason: "Sai. Phát hành trái phiếu là vay nợ nên chỉ làm tăng Nợ phải trả (và tăng tài sản tiền) của doanh nghiệp, còn Vốn chủ sở hữu không thay đổi.",
        wrongReasons: {
          "A": "Chỉ phát hành cổ phiếu, góp thêm vốn hoặc giữ lại lợi nhuận mới làm tăng vốn chủ sở hữu."
        },
        tip: "Trái phiếu = Nợ phải trả; Cổ phiếu = Vốn chủ sở hữu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q003",
      chapter: 4,
      type: "tf",
      question: "Lãi thu được từ các loại trái phiếu đều được biết trước và là cố định",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 3",
      explanation: {
        correctReason: "Sai. Không phải mọi trái phiếu đều có lãi cố định: trên thực tế có trái phiếu lãi suất thả nổi (điều chỉnh theo lãi suất thị trường) và trái phiếu chiết khấu (zero-coupon) không trả lãi định kỳ.",
        wrongReasons: {
          "A": "Khẳng định tuyệt đối 'đều... cố định' là sai vì bỏ sót trái phiếu lãi suất thả nổi."
        },
        tip: "Gặp từ tuyệt đối 'đều' với trái phiếu → nhớ ngay trái phiếu lãi suất thả nổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q004",
      chapter: 4,
      type: "tf",
      question: "Vốn chủ sở hữu của doanh nghiệp cổ phần không đổi khi doanh nghiệp phát hành cổ phiếu trên thị trường tài chính",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 4",
      explanation: {
        correctReason: "Sai. Khi công ty cổ phần phát hành thêm cổ phiếu (trên thị trường sơ cấp), vốn góp của cổ đông tăng lên nên vốn chủ sở hữu tăng lên.",
        wrongReasons: {
          "A": "Vốn chủ sở hữu chỉ không đổi khi cổ phiếu được mua đi bán lại giữa các nhà đầu tư trên thị trường thứ cấp, còn khi doanh nghiệp phát hành mới thì VCSH tăng."
        },
        tip: "DN phát hành cổ phiếu mới → tiền chảy vào DN → VCSH tăng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q005",
      chapter: 4,
      type: "tf",
      question: "Khi huy động vốn chủ sở hữu bằng nguồn tài trợ nội bộ, các cổ đông của doanh nghiệp sẽ bị thiệt do không nhận được cổ tức",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 5",
      explanation: {
        correctReason: "Sai. Tài trợ nội bộ bằng lợi nhuận giữ lại không làm cổ đông bị thiệt: phần lợi nhuận không chia được tái đầu tư làm tăng vốn chủ sở hữu, từ đó tăng giá trị cổ phần mà cổ đông đang nắm giữ.",
        wrongReasons: {
          "A": "Cổ đông tuy không nhận tiền mặt ngay nhưng vẫn là chủ sở hữu của phần lợi nhuận giữ lại tái đầu tư đó."
        },
        tip: "Lợi nhuận giữ lại vẫn thuộc về cổ đông (chuyển từ túi tiền mặt sang giá trị cổ phiếu)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q006",
      chapter: 4,
      type: "tf",
      question: "Khi doanh nghiệp cổ phần phát hành trái phiếu sẽ không ảnh hưởng gì đến vốn chủ sở hữu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 6",
      explanation: {
        correctReason: "Đúng. Phát hành trái phiếu chỉ làm tăng nợ phải trả và tài sản (tiền) của doanh nghiệp, không ảnh hưởng trực tiếp đến vốn chủ sở hữu.",
        wrongReasons: {
          "B": "Trái phiếu là công cụ nợ nên không ghi nhận vào vốn chủ sở hữu."
        },
        tip: "Phát hành trái phiếu: Nợ ↑, Tài sản ↑, VCSH không đổi."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q007",
      chapter: 4,
      type: "tf",
      question: "Phát hành trái phiếu sẽ làm giảm vốn chủ sở hữu của doanh nghiệp cổ phần",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 7",
      explanation: {
        correctReason: "Sai. Phát hành trái phiếu chỉ làm tăng nợ phải trả (và tăng tiền), không làm giảm vốn chủ sở hữu.",
        wrongReasons: {
          "A": "Vốn chủ sở hữu chỉ giảm khi chia cổ tức, mua cổ phiếu quỹ hoặc kinh doanh thua lỗ."
        },
        tip: "Phát hành trái phiếu không làm tăng cũng không làm giảm VCSH."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q008",
      chapter: 4,
      type: "tf",
      question: "Công ty cổ phần thực hiện các đợt mua cổ phiếu quỹ nhằm huy động vốn chủ sở hữu cho doanh nghiệp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 8",
      explanation: {
        correctReason: "Sai. Mua cổ phiếu quỹ là công ty dùng tiền mua lại cổ phiếu đã phát hành của chính mình, làm GIẢM vốn chủ sở hữu, không phải huy động vốn.",
        wrongReasons: {
          "A": "Chỉ khi bán lại cổ phiếu quỹ hoặc phát hành cổ phiếu mới thì công ty mới thu tiền (huy động vốn); mua lại thì tiền đi ra."
        },
        tip: "Mua cổ phiếu quỹ = chi tiền mua lại cổ phiếu mình → VCSH giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q009",
      chapter: 4,
      type: "tf",
      question: "Khi doanh nghiệp tiến hành các biện pháp huy động vốn chủ sở hữu, vốn điều lệ của công ty sẽ tăng lên",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 9",
      explanation: {
        correctReason: "Sai. Không phải mọi biện pháp huy động vốn chủ sở hữu đều làm tăng vốn điều lệ: ví dụ giữ lại lợi nhuận để tái đầu tư làm tăng vốn chủ sở hữu nhưng vốn điều lệ không đổi (trừ khi chia cổ tức bằng cổ phiếu).",
        wrongReasons: {
          "A": "Đã đồng nhất Vốn chủ sở hữu với Vốn điều lệ (VCSH rộng hơn vốn điều lệ, còn gồm lợi nhuận chưa phân phối, các quỹ, thặng dư vốn cổ phần)."
        },
        tip: "VCSH > Vốn điều lệ; giữ lại lợi nhuận tăng VCSH nhưng không tăng vốn điều lệ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q010",
      chapter: 4,
      type: "tf",
      question: "Tại Việt Nam, mệnh giá cổ phiếu do công ty cổ phần tự quy định và được ghi vào điều lệ công ty",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 10",
      explanation: {
        correctReason: "Sai. Tại Việt Nam, cổ phiếu chào bán ra công chúng phải có mệnh giá thống nhất theo quy định của pháp luật chứng khoán là 10.000 đồng, không do công ty cổ phần tự quy định.",
        wrongReasons: {
          "A": "Doanh nghiệp không được tự đặt mệnh giá cổ phiếu chào bán ra công chúng trái quy định của Luật Chứng khoán."
        },
        tip: "Mệnh giá cổ phiếu đại chúng tại Việt Nam = cố định 10.000 đồng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q011",
      chapter: 4,
      type: "tf",
      question: "Những nhà phát hành cổ phiếu phải có trách nhiệm thanh toán tiền gốc cho người mua cổ phiếu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 11",
      explanation: {
        correctReason: "Sai. Cổ phiếu là chứng khoán vốn, không có thời hạn và công ty phát hành không có nghĩa vụ hoàn trả tiền gốc cho cổ đông; cổ đông muốn thu hồi vốn phải bán cổ phiếu trên thị trường thứ cấp.",
        wrongReasons: {
          "A": "Trách nhiệm hoàn trả tiền gốc khi đáo hạn là đặc điểm của trái phiếu (công cụ nợ), không phải cổ phiếu."
        },
        tip: "Cổ phiếu: không đáo hạn, không hoàn gốc."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q012",
      chapter: 4,
      type: "tf",
      question: "Những người sở hữu cổ phiếu của doanh nghiệp thường được nhận phần thanh toán cổ tức trước các chủ nợ do cổ phiếu có độ rủi ro cao hơn các món vay",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 12",
      explanation: {
        correctReason: "Sai. Cổ đông chỉ được nhận cổ tức sau khi doanh nghiệp đã trả lãi cho các chủ nợ; khi phá sản, cổ đông cũng được thanh toán sau cùng. Chính vì đứng sau chủ nợ nên cổ phiếu mới có rủi ro cao hơn các món vay.",
        wrongReasons: {
          "A": "Đảo ngược thứ tự ưu tiên thanh toán: chủ nợ luôn được ưu tiên trước chủ sở hữu (cổ đông)."
        },
        tip: "Thứ tự thanh toán: Chủ nợ → Cổ đông ưu đãi → Cổ đông phổ thông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q013",
      chapter: 4,
      type: "tf",
      question: "Cổ phiếu là những công cụ tài chính có thời hạn xác định trùng với thời hạn mà nhà đầu tư thực hiện bán cổ phiếu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 13",
      explanation: {
        correctReason: "Sai. Cổ phiếu là công cụ vô thời hạn, tồn tại cùng với sự tồn tại của công ty; việc nhà đầu tư bán cổ phiếu chỉ là chuyển nhượng quyền sở hữu cho người khác chứ không làm cổ phiếu đáo hạn.",
        wrongReasons: {
          "A": "Nhầm lẫn giữa thời gian nắm giữ của một nhà đầu tư với thời hạn của công cụ tài chính."
        },
        tip: "Cổ phiếu = vô thời hạn; bán đi chỉ là đổi chủ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q014",
      chapter: 4,
      type: "tf",
      question: "Tín dụng thương mại là phương thức huy động vốn trung và dài hạn của doanh nghiệp",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 14",
      explanation: {
        correctReason: "Sai. Tín dụng thương mại (mua bán chịu hàng hóa giữa các doanh nghiệp) là phương thức huy động vốn ngắn hạn.",
        wrongReasons: {
          "A": "Vốn trung và dài hạn thường huy động qua tín dụng ngân hàng trung/dài hạn, thuê tài chính, phát hành trái phiếu hoặc cổ phiếu."
        },
        tip: "Tín dụng thương mại (mua bán chịu) = ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q015",
      chapter: 4,
      type: "tf",
      question: "Tín dụng ngân hàng là hình thức huy động vốn vay chủ yếu dành cho những doanh nghiệp lớn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 15",
      explanation: {
        correctReason: "Sai. Tín dụng ngân hàng là kênh huy động vốn vay phổ biến cho mọi loại hình doanh nghiệp, đặc biệt quan trọng với doanh nghiệp vừa và nhỏ vốn khó tiếp cận trực tiếp thị trường chứng khoán.",
        wrongReasons: {
          "A": "Các doanh nghiệp lớn có nhiều lựa chọn phát hành cổ phiếu/trái phiếu hơn, trong khi SME phụ thuộc rất lớn vào tín dụng ngân hàng."
        },
        tip: "Tín dụng ngân hàng phục vụ mọi DN, đặc biệt thiết yếu với doanh nghiệp vừa và nhỏ."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q016",
      chapter: 4,
      type: "tf",
      question: "Cổ đông sở hữu cổ phiếu ưu đãi là cổ đông có đầy đủ quyền lợi nhất, được ưu tiên về các quyền lợi so với cổ đông sở hữu cổ phiếu thường",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 16",
      explanation: {
        correctReason: "Sai. Cổ đông ưu đãi (cổ tức) được ưu tiên về cổ tức và thứ tự thanh toán khi giải thể, nhưng thường KHÔNG có quyền biểu quyết; cổ đông phổ thông mới là người có đầy đủ quyền của chủ sở hữu.",
        wrongReasons: {
          "A": "Cổ đông ưu đãi bị hạn chế quyền biểu quyết nên không thể gọi là 'có đầy đủ quyền lợi nhất'."
        },
        tip: "Ưu đãi cổ tức = đánh đổi quyền biểu quyết lấy ưu tiên tiền."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q017",
      chapter: 4,
      type: "tf",
      question: "Người phát hành trái phiếu có trách nhiệm thanh toán mệnh giá trái phiếu cho người nắm giữ tại thời điểm trái phiếu đáo hạn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 17",
      explanation: {
        correctReason: "Đúng. Trái phiếu là chứng khoán nợ có thời hạn nên khi trái phiếu đáo hạn, tổ chức phát hành có nghĩa vụ hoàn trả mệnh giá (tiền gốc) cho người nắm giữ.",
        wrongReasons: {
          "B": "Nhầm với cổ phiếu (không phải hoàn trả gốc)."
        },
        tip: "Đáo hạn trái phiếu → bắt buộc trả mệnh giá (gốc)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q018",
      chapter: 4,
      type: "tf",
      question: "Tài sản lưu động của doanh nghiệp bao gồm tiền mặt và các khoản phải thu",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 18",
      explanation: {
        correctReason: "Sai. Tài sản lưu động không chỉ gồm tiền mặt và các khoản phải thu mà còn gồm các khoản tương đương tiền, đầu tư tài chính ngắn hạn, hàng tồn kho và tài sản lưu động khác.",
        wrongReasons: {
          "A": "Liệt kê thiếu các cấu phần quan trọng như hàng tồn kho và đầu tư tài chính ngắn hạn."
        },
        tip: "TSLĐ = Tiền & tương đương tiền + ĐTTC ngắn hạn + Phải thu + Hàng tồn kho + TSLĐ khác."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q019",
      chapter: 4,
      type: "tf",
      question: "Hàng tồn kho luôn được coi là tài sản có tính thanh khoản thấp nhất trong toàn bộ tài sản lưu động",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 19",
      explanation: {
        correctReason: "Sai. Hàng tồn kho thường có thanh khoản thấp trong nhóm tài sản lưu động, nhưng không phải 'luôn' thấp nhất: vẫn có những khoản như chi phí trả trước, tạm ứng hoặc các khoản phải thu khó đòi còn kém thanh khoản hơn.",
        wrongReasons: {
          "A": "Từ tuyệt đối 'luôn' là sai vì còn các tài sản ngắn hạn khác kém thanh khoản hơn hàng tồn kho."
        },
        tip: "Thấy chữ 'luôn' trong trắc nghiệm Đúng/Sai → kiểm tra ngoại lệ (chi phí trả trước, phải thu khó đòi)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q020",
      chapter: 4,
      type: "tf",
      question: "Tăng tốc độ luân chuyển vốn lưu động giúp giảm quy mô vốn lưu động cần thiết",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 20",
      explanation: {
        correctReason: "Đúng. Tốc độ luân chuyển vốn lưu động tăng (vòng quay nhanh hơn) thì với cùng một mức doanh thu, doanh nghiệp cần ít vốn lưu động hơn, tức tiết kiệm được vốn.",
        wrongReasons: {
          "B": "Vòng quay vốn lưu động = Doanh thu / VLĐ bình quân, nên khi vòng quay tăng với doanh thu không đổi thì VLĐ cần thiết giảm."
        },
        tip: "Quay vốn càng nhanh → càng cần ít vốn để đạt cùng doanh thu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q021",
      chapter: 4,
      type: "tf",
      question: "Tài sản dài hạn không bao giờ được sử dụng để thế chấp cho các khoản vay ngắn hạn",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 21",
      explanation: {
        correctReason: "Sai. Tài sản dài hạn (nhà xưởng, máy móc, bất động sản) hoàn toàn có thể được dùng làm tài sản thế chấp cho các khoản vay ngắn hạn.",
        wrongReasons: {
          "A": "Pháp luật và ngân hàng hoàn toàn cho phép dùng bất động sản, máy móc bảo đảm cho hạn mức tín dụng ngắn hạn."
        },
        tip: "Tài sản dài hạn thế chấp được cho cả vay ngắn hạn lẫn dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q022",
      chapter: 4,
      type: "tf",
      question: "Khi doanh nghiệp tăng mức dự trữ tiền mặt, chi phí cơ hội của vốn sẽ tăng theo",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 22",
      explanation: {
        correctReason: "Đúng. Tiền mặt không sinh lời (hoặc sinh lời rất thấp); giữ nhiều tiền mặt hơn đồng nghĩa với việc bỏ qua lợi nhuận từ các cơ hội đầu tư khác, nên chi phí cơ hội của vốn tăng lên.",
        wrongReasons: {
          "B": "Giữ tiền mặt giúp tăng thanh khoản nhưng đánh đổi bằng chi phí cơ hội tăng lên."
        },
        tip: "Tiền mặt nhàn rỗi ↑ → lợi nhuận bỏ lỡ (chi phí cơ hội) ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q023",
      chapter: 4,
      type: "tf",
      question: "Doanh nghiệp có thể dùng vốn vay ngắn hạn để tài trợ nhu cầu vốn tạm thời của tài sản lưu động",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 23",
      explanation: {
        correctReason: "Đúng. Theo nguyên tắc tương thích kỳ hạn, nhu cầu vốn lưu động tạm thời (theo mùa vụ) phù hợp để tài trợ bằng nguồn vốn vay ngắn hạn.",
        wrongReasons: {
          "B": "Tài trợ TSLĐ tạm thời bằng nợ ngắn hạn vừa tiết kiệm chi phí vốn vừa khớp dòng tiền hoàn trả."
        },
        tip: "Tương thích kỳ hạn: TSLĐ tạm thời ↔ Nợ ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q024",
      chapter: 4,
      type: "tf",
      question: "Việc doanh nghiệp tăng tỷ lệ nợ luôn làm tăng ROE",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 24",
      explanation: {
        correctReason: "Sai. Đòn bẩy tài chính chỉ làm tăng ROE khi tỷ suất sinh lời trên tài sản (ROA) lớn hơn lãi suất vay; nếu ngược lại, tăng nợ sẽ khuếch đại lỗ, làm giảm ROE và tăng rủi ro tài chính.",
        wrongReasons: {
          "A": "Đòn bẩy tài chính là con dao hai lưỡi, không phải 'luôn' làm tăng ROE."
        },
        tip: "Tăng nợ chỉ tăng ROE khi ROA > lãi suất vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q025",
      chapter: 4,
      type: "tf",
      question: "Dự trữ tồn kho thấp luôn tốt cho quản lý vốn lưu động",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 25",
      explanation: {
        correctReason: "Sai. Tồn kho quá thấp làm tăng nguy cơ thiếu hàng, gián đoạn sản xuất, mất doanh thu và tăng chi phí đặt hàng; doanh nghiệp cần duy trì mức tồn kho tối ưu chứ không phải càng thấp càng tốt.",
        wrongReasons: {
          "A": "Chỉ nhìn thấy lợi ích giảm chi phí lưu kho mà bỏ qua rủi ro đứt gãy sản xuất/bán hàng."
        },
        tip: "Quản trị tồn kho hướng tới mức TỐI ƯU, không phải cực tiểu."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q026",
      chapter: 4,
      type: "tf",
      question: "Việc giảm kỳ thu tiền trung bình (DSO) luôn giúp doanh nghiệp tăng lợi nhuận",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 26",
      explanation: {
        correctReason: "Sai. Rút ngắn kỳ thu tiền giúp cải thiện dòng tiền, nhưng nếu thắt chặt chính sách bán chịu quá mức có thể làm mất khách hàng, giảm doanh thu và làm giảm lợi nhuận.",
        wrongReasons: {
          "A": "Từ 'luôn' sai vì không tính đến đánh đổi sụt giảm doanh số khi siết tín dụng thương mại."
        },
        tip: "Siết DSO quá chặt → mất khách → doanh thu và lợi nhuận có thể giảm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q027",
      chapter: 4,
      type: "tf",
      question: "Việc doanh nghiệp kéo dài kỳ thanh toán cho nhà cung cấp (DPO) luôn cải thiện dòng tiền và giúp giảm nhu cầu vốn lưu động ròng",
      options: [
        { key: "A", text: "Đúng" },
        { key: "B", text: "Sai" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 27",
      explanation: {
        correctReason: "Sai. Kéo dài kỳ thanh toán cho nhà cung cấp tuy giúp giữ tiền lâu hơn trước mắt nhưng có thể làm mất chiết khấu thanh toán sớm, tổn hại uy tín, quan hệ với nhà cung cấp và dẫn đến điều kiện mua hàng kém thuận lợi hơn (thậm chí bị cắt bán chịu).",
        wrongReasons: {
          "A": "Từ 'luôn' sai vì kéo dài DPO quá mức sẽ gây phản tác dụng về chi phí và điều kiện mua hàng."
        },
        tip: "DPO, DSO, tồn kho đều có sự đánh đổi — gặp chữ 'luôn' ở 3 câu này đều là Sai."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q028",
      chapter: 4,
      type: "mcq",
      question: "Thông thường công ty cổ phần được sở hữu bởi:",
      options: [
        { key: "A", text: "Các nhà quản lý của chính công ty" },
        { key: "B", text: "Các cổ đông" },
        { key: "C", text: "Hội đồng quản trị" },
        { key: "D", text: "Ngân hàng" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 28",
      explanation: {
        correctReason: "Công ty cổ phần thuộc sở hữu của các cổ đông (những người góp vốn nắm giữ cổ phần).",
        wrongReasons: {
          "A": "Các nhà quản lý là người được thuê điều hành, không đương nhiên là chủ sở hữu.",
          "C": "Hội đồng quản trị chỉ là cơ quan đại diện do cổ đông bầu ra và ủy quyền quản trị.",
          "D": "Ngân hàng là chủ nợ nếu công ty vay vốn, không phải chủ sở hữu."
        },
        tip: "Công ty cổ phần = sở hữu bởi cổ đông; HĐQT và ban giám đốc là người đại diện điều hành."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q029",
      chapter: 4,
      type: "mcq",
      question: "Công ty cổ phần bắt buộc phải có:",
      options: [
        { key: "A", text: "Cổ phiếu phổ thông" },
        { key: "B", text: "Cổ phiếu ưu đãi" },
        { key: "C", text: "Trái phiếu" },
        { key: "D", text: "Tất cả các loại chứng khoán trên" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 29",
      explanation: {
        correctReason: "Theo Luật Doanh nghiệp, công ty cổ phần bắt buộc phải có cổ phần (cổ phiếu) phổ thông.",
        wrongReasons: {
          "B": "Cổ phiếu ưu đãi là tùy chọn, công ty có thể có hoặc không.",
          "C": "Trái phiếu là công cụ vay nợ, không bắt buộc phải phát hành.",
          "D": "Sai vì B và C không bắt buộc."
        },
        tip: "CTCP bắt buộc có Cổ phiếu phổ thông; ưu đãi và trái phiếu là tùy chọn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q030",
      chapter: 4,
      type: "mcq",
      question: "Quản trị tài chính doanh nghiệp có vai trò:",
      options: [
        { key: "A", text: "Huy động đảm bảo đầy đủ và kịp thời vốn cho hoạt động kinh doanh của doanh nghiệp" },
        { key: "B", text: "Tổ chức sử dụng vốn tiết kiệm và hiệu quả" },
        { key: "C", text: "Giám sát, kiểm tra chặt chẽ các mặt hoạt động sản xuất kinh doanh của doanh nghiệp" },
        { key: "D", text: "Bao gồm cả A, B, C" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 30",
      explanation: {
        correctReason: "Quản trị tài chính doanh nghiệp đồng thời đảm nhận cả 3 vai trò: huy động vốn đầy đủ kịp thời, tổ chức sử dụng vốn tiết kiệm hiệu quả và giám sát kiểm tra chặt chẽ hoạt động SXKD.",
        wrongReasons: {
          "A": "Đúng nhưng mới nêu vai trò huy động vốn, chưa đủ.",
          "B": "Đúng nhưng mới nêu vai trò sử dụng vốn, chưa đủ.",
          "C": "Đúng nhưng mới nêu vai trò giám sát, chưa đủ."
        },
        tip: "3 vai trò quản trị TCDN: Huy động – Sử dụng – Giám sát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q031",
      chapter: 4,
      type: "mcq",
      question: "Quyết định huy động vốn của một công ty còn được gọi là:",
      options: [
        { key: "A", text: "Quyết định tài trợ" },
        { key: "B", text: "Quyết định đầu tư" },
        { key: "C", text: "Quyết định chính sách cổ tức" },
        { key: "D", text: "Không câu nào đúng" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 31",
      explanation: {
        correctReason: "Quyết định huy động vốn (lựa chọn nguồn vốn và cơ cấu vốn) còn được gọi là quyết định tài trợ (quyết định nguồn vốn).",
        wrongReasons: {
          "B": "Quyết định đầu tư liên quan đến việc sử dụng vốn để mua sắm tài sản, thực hiện dự án.",
          "C": "Quyết định chính sách cổ tức liên quan đến phân phối lợi nhuận sau thuế.",
          "D": "Sai vì A đúng."
        },
        tip: "Huy động vốn = Quyết định tài trợ (Financing decision)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q032",
      chapter: 4,
      type: "mcq",
      question: "Mục tiêu về tài chính của một công ty cổ phần là:",
      options: [
        { key: "A", text: "Doanh số tối đa" },
        { key: "B", text: "Tối đa hóa lợi nhuận" },
        { key: "C", text: "Tối đa hóa giá trị công ty cho các cổ đông" },
        { key: "D", text: "Tối đa hóa thu nhập cho các nhà quản lý" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 32",
      explanation: {
        correctReason: "Mục tiêu tài chính của công ty cổ phần là tối đa hóa giá trị công ty cho các cổ đông (tối đa hóa giá trị tài sản của chủ sở hữu), bao hàm cả lợi nhuận, dòng tiền, giá trị thời gian và rủi ro.",
        wrongReasons: {
          "A": "Doanh số cao chưa chắc có lãi nếu chi phí lớn hoặc bán chịu không thu được tiền.",
          "B": "Tối đa hóa lợi nhuận ngắn hạn bỏ qua yếu tố rủi ro và giá trị thời gian của tiền.",
          "D": "Nhà quản lý là người đại diện, mục tiêu không phải tối đa hóa thu nhập cá nhân của họ (xung đột đại diện)."
        },
        tip: "Mục tiêu tối thượng của CTCP = Tối đa hóa giá trị công ty / giá cổ phiếu cho cổ đông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q033",
      chapter: 4,
      type: "mcq",
      question: "Mục tiêu nào sau đây là phù hợp nhất đối với nhà quản trị tài chính một công ty cổ phần:",
      options: [
        { key: "A", text: "Tối đa hóa giá trị cổ phiếu trên thị trường của công ty" },
        { key: "B", text: "Tối đa hóa thị phần của công ty" },
        { key: "C", text: "Tối đa hóa lợi nhuận hiện tại của công ty" },
        { key: "D", text: "Tối thiểu hóa các khoản nợ của công ty" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 33",
      explanation: {
        correctReason: "Đối với công ty cổ phần, tối đa hóa giá trị cổ phiếu trên thị trường phản ánh trực tiếp việc tối đa hóa giá trị tài sản của cổ đông — mục tiêu phù hợp nhất của nhà quản trị tài chính.",
        wrongReasons: {
          "B": "Tăng thị phần bằng mọi giá (như bán lỗ) có thể làm giảm giá trị công ty.",
          "C": "Lợi nhuận hiện tại bỏ qua rủi ro và triển vọng dài hạn.",
          "D": "Tối thiểu hóa nợ làm mất lợi ích lá chắn thuế và đòn bẩy tài chính."
        },
        tip: "Giá cổ phiếu trên thị trường chính là thước đo tài sản cổ đông."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q034",
      chapter: 4,
      type: "mcq",
      question: "Các nội dung của nhà quản trị tài chính là:",
      options: [
        { key: "A", text: "Huy động vốn" },
        { key: "B", text: "Tạo giá trị cho doanh nghiệp" },
        { key: "C", text: "Quyết định chính sách cổ tức" },
        { key: "D", text: "Cả 3 ý trên" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 34",
      explanation: {
        correctReason: "Nhà quản trị tài chính đảm nhận cả 3 nội dung lớn: huy động vốn (quyết định tài trợ), tạo giá trị cho doanh nghiệp (quyết định đầu tư) và quyết định chính sách cổ tức (phân phối lợi nhuận).",
        wrongReasons: {
          "A": "Mới là 1 trong 3 nội dung.",
          "B": "Mới là 1 trong 3 nội dung.",
          "C": "Mới là 1 trong 3 nội dung."
        },
        tip: "3 trụ cột: Huy động vốn + Tạo giá trị (đầu tư) + Chính sách cổ tức."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q035",
      chapter: 4,
      type: "mcq",
      question: "Vốn kinh doanh của doanh nghiệp được hình thành từ các nguồn nào sau đây:",
      options: [
        { key: "A", text: "Nguồn vốn chủ sở hữu, các nguồn vốn vay" },
        { key: "B", text: "Nguồn vốn chủ sở hữu và nguồn vốn vay ngân hàng" },
        { key: "C", text: "Nguồn vốn chủ sở hữu, nợ phải trả và các khoản khác" },
        { key: "D", text: "Nguồn vốn tự có và nguồn vốn vay" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 35",
      explanation: {
        correctReason: "Theo giáo trình và tóm tắt (căn cứ vào tính chất sở hữu), vốn kinh doanh của doanh nghiệp được hình thành từ hai nguồn cơ bản: nguồn vốn chủ sở hữu và các nguồn vốn vay (nợ).",
        wrongReasons: {
          "B": "Thiếu các nguồn vốn vay khác ngoài ngân hàng (trái phiếu, tín dụng thương mại, thuê mua).",
          "C": "Không khớp phân loại chuẩn theo tính chất sở hữu trong giáo trình ('các khoản khác' thừa/không rõ).",
          "D": "Thuật ngữ chuẩn trong giáo trình là 'Nguồn vốn chủ sở hữu' chứ không chỉ 'vốn tự có'."
        },
        tip: "Nhớ sơ đồ phân loại theo tính chất sở hữu (Tóm tắt Tr. 7): Vốn chủ sở hữu + Vốn vay."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q036",
      chapter: 4,
      type: "mcq",
      question: "Vốn nào không thuộc vốn chủ sở hữu:",
      options: [
        { key: "A", text: "Vốn góp của cổ đông" },
        { key: "B", text: "Nợ phải trả nhà cung cấp" },
        { key: "C", text: "Quỹ đầu tư phát triển" },
        { key: "D", text: "Thặng dư vốn cổ phần" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 36",
      explanation: {
        correctReason: "Nợ phải trả nhà cung cấp là khoản Nợ phải trả (tín dụng thương mại), không thuộc vốn chủ sở hữu.",
        wrongReasons: {
          "A": "Vốn góp của cổ đông là thành phần cốt lõi của vốn chủ sở hữu.",
          "C": "Quỹ đầu tư phát triển được trích từ lợi nhuận sau thuế, thuộc vốn chủ sở hữu.",
          "D": "Thặng dư vốn cổ phần (chênh lệch giá phát hành cao hơn mệnh giá) thuộc vốn chủ sở hữu."
        },
        tip: "Thấy chữ 'Nợ phải trả...' → chắc chắn là Nợ, không thuộc VCSH."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q037",
      chapter: 4,
      type: "mcq",
      question: "Vốn nào không thuộc nợ phải trả:",
      options: [
        { key: "A", text: "Nợ thuế phải nộp cho Nhà nước" },
        { key: "B", text: "Vốn vay ngân hàng" },
        { key: "C", text: "Quỹ đầu tư xây dựng cơ bản" },
        { key: "D", text: "Phải trả nhà cung cấp" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 37",
      explanation: {
        correctReason: "Quỹ đầu tư xây dựng cơ bản là quỹ doanh nghiệp thuộc Vốn chủ sở hữu, không thuộc nợ phải trả.",
        wrongReasons: {
          "A": "Thuế phải nộp Nhà nước là nghĩa vụ nợ phải trả.",
          "B": "Vốn vay ngân hàng là nợ phải trả.",
          "D": "Phải trả nhà cung cấp là nợ phải trả ngắn hạn."
        },
        tip: "Các Quỹ trích từ lợi nhuận (đầu tư phát triển, đầu tư XDCB...) đều thuộc VCSH."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q038",
      chapter: 4,
      type: "mcq",
      question: "Vai trò của vốn đối với các doanh nghiệp là:",
      options: [
        { key: "A", text: "Điều kiện tiền đề, đảm bảo sự tồn tại ổn định và phát triển" },
        { key: "B", text: "Điều kiện để doanh nghiệp ra đời và chiến thắng trong cạnh tranh" },
        { key: "C", text: "Điều kiện để sản xuất kinh doanh diễn ra liên tục và ổn định" },
        { key: "D", text: "Điều kiện để đầu tư và phát triển" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 38",
      explanation: {
        correctReason: "Vốn là điều kiện tiền đề không thể thiếu để thành lập doanh nghiệp, đồng thời đảm bảo sự tồn tại ổn định và phát triển của doanh nghiệp. Phương án A bao quát đầy đủ nhất.",
        wrongReasons: {
          "B": "Có vốn không tự động đảm bảo 'chiến thắng trong cạnh tranh'.",
          "C": "Mới đề cập khía cạnh duy trì ổn định, thiếu tiền đề ra đời và phát triển.",
          "D": "Mới đề cập khía cạnh đầu tư phát triển, chưa bao quát."
        },
        tip: "Vai trò của vốn: Tiền đề → Tồn tại ổn định → Phát triển."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q039",
      chapter: 4,
      type: "mcq",
      question: "Vốn lưu động của doanh nghiệp theo nguyên lý chung có thể được hiểu là:",
      options: [
        { key: "A", text: "Giá trị của toàn bộ tài sản lưu động của doanh nghiệp đó" },
        { key: "B", text: "Giá trị của tài sản lưu động và một số tài sản khác có thời gian luân chuyển từ 5 đến 10 năm" },
        { key: "C", text: "Giá trị của công cụ lao động và nguyên nhiên vật liệu có thời gian sử dụng ngắn" },
        { key: "D", text: "Giá trị của tài sản lưu động, bằng phát minh sáng chế và các loại chứng khoán Nhà nước khác" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 39",
      explanation: {
        correctReason: "Vốn lưu động theo nguyên lý chung là biểu hiện bằng tiền (giá trị) của toàn bộ tài sản lưu động của doanh nghiệp.",
        wrongReasons: {
          "B": "Tài sản luân chuyển 5–10 năm là tài sản dài hạn/cố định, không phải vốn lưu động.",
          "C": "Thiếu tiền mặt, khoản phải thu, thành phẩm và đầu tư ngắn hạn.",
          "D": "Bằng phát minh sáng chế là tài sản cố định vô hình, không thuộc vốn lưu động."
        },
        tip: "Vốn lưu động = Giá trị của toàn bộ tài sản lưu động."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q040",
      chapter: 4,
      type: "mcq",
      question: "Cổ phiếu quỹ:",
      options: [
        { key: "A", text: "Được chia cổ tức" },
        { key: "B", text: "Là loại cổ phiếu đã được phát hành và được tổ chức phát hành mua lại trên thị trường" },
        { key: "C", text: "Người sở hữu có quyền biểu quyết" },
        { key: "D", text: "Là một phần cổ phiếu chưa được phép phát hành" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 40",
      explanation: {
        correctReason: "Cổ phiếu quỹ là cổ phiếu đã được công ty phát hành ra thị trường và sau đó được chính tổ chức phát hành mua lại.",
        wrongReasons: {
          "A": "Cổ phiếu quỹ KHÔNG được chia cổ tức.",
          "C": "Cổ phiếu quỹ KHÔNG có quyền biểu quyết.",
          "D": "Cổ phiếu chưa phát hành là cổ phiếu được quyền chào bán, không phải cổ phiếu quỹ."
        },
        tip: "Cổ phiếu quỹ = đã phát hành → mua lại → không cổ tức, không biểu quyết."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q041",
      chapter: 4,
      type: "mcq",
      question: "Sự khác nhau căn bản của vốn lưu động và vốn cố định là:",
      options: [
        { key: "A", text: "Quy mô và đặc điểm luân chuyển" },
        { key: "B", text: "Đặc điểm luân chuyển, vai trò và hình thức tồn tại" },
        { key: "C", text: "Quy mô và hình thức tồn tại" },
        { key: "D", text: "Đặc điểm luân chuyển, hình thức tồn tại, thời gian sử dụng" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 41",
      explanation: {
        correctReason: "Vốn cố định và vốn lưu động khác nhau căn bản ở 3 điểm: đặc điểm luân chuyển (từng phần qua nhiều chu kỳ – toàn bộ trong một chu kỳ), hình thức tồn tại (TSCĐ giữ nguyên – TSLĐ thay đổi hình thái) và thời gian sử dụng (dài – ngắn).",
        wrongReasons: {
          "A": "Quy mô không phải tiêu chí phân biệt bản chất (tùy ngành nghề mà VLĐ hay VCĐ lớn hơn).",
          "B": "Cả hai đều có vai trò quan trọng trong SXKD; thiếu tiêu chí thời gian sử dụng.",
          "C": "Quy mô không phải sự khác nhau căn bản và thiếu đặc điểm luân chuyển."
        },
        tip: "3 điểm khác căn bản: Luân chuyển – Hình thức tồn tại – Thời gian sử dụng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q042",
      chapter: 4,
      type: "mcq",
      question: "Nguồn vốn quan trọng nhất đáp ứng nhu cầu đầu tư phát triển và hiện đại hoá các doanh nghiệp Việt Nam là:",
      options: [
        { key: "A", text: "Vốn chủ sở hữu" },
        { key: "B", text: "NSNN hỗ trợ" },
        { key: "C", text: "Tín dụng ngân hàng" },
        { key: "D", text: "Tín dụng thương mại" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 42",
      explanation: {
        correctReason: "Trong thực tế Việt Nam, tín dụng ngân hàng là nguồn vốn quan trọng nhất đáp ứng nhu cầu đầu tư phát triển và hiện đại hóa của doanh nghiệp do thị trường vốn còn hạn chế và quy mô vốn chủ sở hữu của doanh nghiệp còn nhỏ.",
        wrongReasons: {
          "A": "Vốn chủ sở hữu của đa số doanh nghiệp Việt Nam còn mỏng, khó tự đáp ứng nhu cầu đầu tư lớn.",
          "B": "NSNN chỉ hỗ trợ ở phạm vi hạn chế, không phải nguồn chính của khu vực doanh nghiệp.",
          "D": "Tín dụng thương mại chỉ là vốn ngắn hạn, không dùng cho đầu tư phát triển dài hạn."
        },
        tip: "Tại Việt Nam, kênh dẫn vốn chủ lực cho doanh nghiệp hiện nay vẫn là Tín dụng ngân hàng."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q043",
      chapter: 4,
      type: "mcq",
      question: "Ý nghĩa của việc nghiên cứu sự phân biệt giữa vốn cố định và vốn lưu động của một doanh nghiệp là:",
      options: [
        { key: "A", text: "Tìm ra các biện pháp quản lý, sử dụng để thực hiện khấu hao tài sản cố định nhanh chóng nhất" },
        { key: "B", text: "Tìm ra các biện pháp để quản lý và tăng nhanh vòng quay của vốn lưu động" },
        { key: "C", text: "Tìm ra các biện pháp để tiết kiệm vốn" },
        { key: "D", text: "Tìm ra các biện pháp quản lý sử dụng hiệu quả nhất đối với mỗi loại" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 43",
      explanation: {
        correctReason: "Phân biệt vốn cố định và vốn lưu động giúp doanh nghiệp tìm ra các biện pháp quản lý, sử dụng hiệu quả nhất đối với từng loại vốn, phù hợp với đặc điểm luân chuyển riêng của mỗi loại.",
        wrongReasons: {
          "A": "Chỉ đề cập riêng vốn cố định (và khấu hao nhanh nhất không phải lúc nào cũng tối ưu).",
          "B": "Chỉ đề cập riêng vốn lưu động.",
          "C": "Mục tiêu chung chung, chưa gắn với đặc thù quản lý riêng của từng loại vốn."
        },
        tip: "Phân biệt 2 loại vốn → để quản lý hiệu quả nhất đối với MỖI LOẠI."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q044",
      chapter: 4,
      type: "mcq",
      question: "Vốn tín dụng ngân hàng có những vai trò đối với doanh nghiệp cụ thể là:",
      options: [
        { key: "A", text: "Bổ sung thêm vốn lưu động cho các doanh nghiệp theo thời vụ và củng cố hạch toán kinh tế" },
        { key: "B", text: "Tăng cường hiệu quả kinh tế và bổ sung nhu cầu về vốn trong quá trình sản xuất kinh doanh của các doanh nghiệp" },
        { key: "C", text: "Bổ sung thêm vốn cố định cho các doanh nghiệp, nhất là các doanh nghiệp Việt Nam trong giai đoạn hiện nay" },
        { key: "D", text: "Tăng cường hiệu quả kinh tế và khả năng cạnh tranh cho các doanh nghiệp" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 44",
      explanation: {
        correctReason: "Tín dụng ngân hàng bổ sung nhu cầu vốn (cả ngắn hạn và dài hạn) cho quá trình sản xuất kinh doanh, đồng thời thúc đẩy doanh nghiệp tăng cường hiệu quả kinh tế vì có áp lực trả lãi và hoàn trả gốc đúng hạn.",
        wrongReasons: {
          "A": "Phiến diện vì chỉ nói đến bổ sung vốn lưu động theo thời vụ.",
          "C": "Phiến diện vì chỉ nói đến bổ sung vốn cố định.",
          "D": "Thiếu vai trò trực tiếp quan trọng nhất là bổ sung nhu cầu vốn cho SXKD."
        },
        tip: "Tín dụng ngân hàng = Bổ sung vốn (cả VLĐ & VCĐ) + Tăng cường hiệu quả kinh tế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q045",
      chapter: 4,
      type: "mcq",
      question: "Ưu điểm của thuê tài sản theo phương thức thuê tài chính:",
      options: [
        { key: "A", text: "Giúp doanh nghiệp thực hiện nhanh chóng dự án đầu tư" },
        { key: "B", text: "Huy động và sử dụng vốn vay dễ dàng hơn" },
        { key: "C", text: "Là công cụ tài chính giúp doanh nghiệp có thêm vốn trung và dài hạn để mở rộng hoạt động kinh doanh" },
        { key: "D", text: "Cả 3 ý trên" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 45",
      explanation: {
        correctReason: "Thuê tài chính giúp doanh nghiệp nhanh chóng có tài sản để triển khai dự án đầu tư, tiếp cận vốn dễ hơn vay truyền thống (không đòi hỏi nhiều tài sản thế chấp độc lập) và là kênh vốn trung – dài hạn mở rộng kinh doanh.",
        wrongReasons: {
          "A": "Đúng nhưng chưa đủ.",
          "B": "Đúng nhưng chưa đủ.",
          "C": "Đúng nhưng chưa đủ."
        },
        tip: "Thuê tài chính = Nhanh có tài sản + Dễ tiếp cận vốn + Vốn trung/dài hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q046",
      chapter: 4,
      type: "mcq",
      question: "Điều nào sau đây không phải là ưu điểm của việc phát hành cổ phiếu so với trái phiếu:",
      options: [
        { key: "A", text: "Không có áp lực trả nợ gốc" },
        { key: "B", text: "Không phải trả lãi" },
        { key: "C", text: "Không có khả năng huy động vốn nhanh chóng" },
        { key: "D", text: "Không tận dụng được lá chắn thuế" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 46",
      explanation: {
        correctReason: "Phát hành trái phiếu được tận dụng lá chắn thuế (lãi vay được trừ khi tính thuế TNDN), còn cổ tức của cổ phiếu thì không. Vì vậy 'không tận dụng được lá chắn thuế' là nhược điểm của cổ phiếu so với trái phiếu, không phải ưu điểm.",
        wrongReasons: {
          "A": "Không có áp lực trả nợ gốc đúng là ưu điểm của cổ phiếu.",
          "B": "Không phải trả lãi cố định đúng là ưu điểm của cổ phiếu.",
          "C": "Phát biểu không đúng bản chất công ty cổ phần (CTCP huy động vốn nhanh), và đáp án chuẩn theo giáo trình nhấn mạnh nhược điểm điển hình là mất lá chắn thuế (D)."
        },
        tip: "Cổ phiếu mất lá chắn thuế; Trái phiếu có lá chắn thuế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q047",
      chapter: 4,
      type: "mcq",
      question: "Bất lợi đối với doanh nghiệp khi huy động vốn bằng phát hành cổ phiếu ưu đãi:",
      options: [
        { key: "A", text: "Lợi tức cổ phiếu ưu đãi thường cao hơn lợi tức trái phiếu" },
        { key: "B", text: "Lợi tức cổ phiếu ưu đãi không được trừ vào thu nhập chịu thuế làm chi phí sử dụng cổ phiếu ưu đãi lớn hơn chi phí sử dụng trái phiếu" },
        { key: "C", text: "Phải trả lợi tức đúng kỳ hạn" },
        { key: "D", text: "Chỉ A và B" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 47",
      explanation: {
        correctReason: "Hai bất lợi của cổ phiếu ưu đãi đối với doanh nghiệp là: (A) cổ tức ưu đãi thường cao hơn lãi suất trái phiếu (do rủi ro với nhà đầu tư cao hơn trái phiếu) và (B) cổ tức ưu đãi không được trừ vào thu nhập chịu thuế nên chi phí vốn sau thuế lớn hơn trái phiếu.",
        wrongReasons: {
          "A": "Đúng nhưng thiếu ý B.",
          "B": "Đúng nhưng thiếu ý A.",
          "C": "Sai vì doanh nghiệp không bị bắt buộc trả cổ tức ưu đãi đúng kỳ hạn như lãi trái phiếu (có thể hoãn nếu kinh doanh khó khăn)."
        },
        tip: "Cổ phiếu ưu đãi đắt hơn trái phiếu vì: tỷ suất cao hơn + không có lá chắn thuế."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q048",
      chapter: 4,
      type: "mcq",
      question: "Ai sẽ là người hưởng lợi ích từ việc gia tăng lợi nhuận của doanh nghiệp?",
      options: [
        { key: "A", text: "Người nắm giữ trái phiếu doanh nghiệp" },
        { key: "B", text: "Người nắm giữ thương phiếu do doanh nghiệp phát hành" },
        { key: "C", text: "Người nắm giữ cổ phiếu doanh nghiệp" },
        { key: "D", text: "Người nắm giữ trái phiếu chính phủ" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 48 (đã gộp Câu 51 trùng nguyên văn)",
      explanation: {
        correctReason: "Người nắm giữ cổ phiếu (cổ đông) là chủ sở hữu doanh nghiệp nên được hưởng lợi trực tiếp khi lợi nhuận doanh nghiệp gia tăng (qua cổ tức tăng và thị giá cổ phiếu tăng).",
        wrongReasons: {
          "A": "Trái chủ là chủ nợ, chỉ nhận lãi theo thỏa thuận ban đầu dù lợi nhuận DN tăng mạnh.",
          "B": "Người nắm giữ thương phiếu chỉ nhận khoản nợ ngắn hạn cố định khi đáo hạn.",
          "D": "Trái phiếu Chính phủ do Nhà nước phát hành, không liên quan đến lợi nhuận của doanh nghiệp."
        },
        tip: "Lợi nhuận tăng → Chủ sở hữu (cổ đông) hưởng; Chủ nợ chỉ nhận lãi cố định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q049",
      chapter: 4,
      type: "mcq",
      question: "Loại chứng khoán nào có mức rủi ro thấp nhất đối với nhà đầu tư?",
      options: [
        { key: "A", text: "Cổ phiếu ưu đãi" },
        { key: "B", text: "Cổ phiếu thường" },
        { key: "C", text: "Trái phiếu" },
        { key: "D", text: "Rủi ro như nhau" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 49",
      explanation: {
        correctReason: "Đối với nhà đầu tư, trái phiếu có mức rủi ro thấp nhất vì có lãi suất xác định, được hoàn vốn gốc khi đáo hạn và được ưu tiên thanh toán trước cổ đông nếu doanh nghiệp phá sản.",
        wrongReasons: {
          "A": "Cổ phiếu ưu đãi vẫn đứng sau trái chủ khi thanh toán và có thể bị hoãn trả cổ tức.",
          "B": "Cổ phiếu thường rủi ro cao nhất với nhà đầu tư vì nhận thanh toán sau cùng và cổ tức biến động theo lợi nhuận.",
          "D": "Mức rủi ro của 3 loại chứng khoán khác nhau rõ rệt."
        },
        tip: "Với nhà đầu tư: Rủi ro Trái phiếu < Cổ phiếu ưu đãi < Cổ phiếu thường."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q050",
      chapter: 4,
      type: "mcq",
      question: "Loại chứng khoán nào có mức rủi ro cao nhất đối với doanh nghiệp phát hành",
      options: [
        { key: "A", text: "Cổ phiếu ưu đãi" },
        { key: "B", text: "Cổ phiếu thường" },
        { key: "C", text: "Trái phiếu" },
        { key: "D", text: "Rủi ro như nhau" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 50",
      explanation: {
        correctReason: "Đối với doanh nghiệp phát hành, trái phiếu có rủi ro cao nhất vì doanh nghiệp bắt buộc phải trả lãi định kỳ và hoàn trả gốc đúng hạn bất kể kết quả kinh doanh; nếu mất khả năng thanh toán có thể bị phá sản.",
        wrongReasons: {
          "A": "Cổ tức ưu đãi không bắt buộc trả ngay nếu không có lãi và không có áp lực hoàn gốc.",
          "B": "Cổ phiếu thường rủi ro thấp nhất với DN phát hành vì không phải trả gốc và có thể không chia cổ tức.",
          "D": "Rủi ro đối với DN phát hành ngược chiều với rủi ro đối với nhà đầu tư."
        },
        tip: "Rủi ro với DN phát hành NGƯỢC với nhà đầu tư: Trái phiếu cao nhất."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q051",
      chapter: 4,
      type: "mcq",
      question: "Chỉ số P/E có công thức tính:",
      options: [
        { key: "A", text: "Mệnh giá / EPS" },
        { key: "B", text: "Mệnh giá / Cổ tức tính trên mỗi cổ phần" },
        { key: "C", text: "Thị giá / EPS" },
        { key: "D", text: "Thị giá / Cổ tức tính trên mỗi cổ phần" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 52",
      explanation: {
        correctReason: "Chỉ số $P/E = \\frac{\\text{Thị giá cổ phiếu}}{\\text{EPS}}$ (Price to Earnings ratio), phản ánh nhà đầu tư sẵn sàng trả bao nhiêu đồng cho một đồng thu nhập của công ty.",
        wrongReasons: {
          "A": "Sai vì dùng mệnh giá thay vì thị giá cổ phiếu.",
          "B": "Sai cả tử số (mệnh giá) lẫn mẫu số (cổ tức).",
          "D": "Sai mẫu số vì dùng cổ tức thay vì EPS (thu nhập trên mỗi cổ phần)."
        },
        tip: "P = Price (Thị giá), E = Earnings per Share (EPS)."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q052",
      chapter: 4,
      type: "mcq",
      question: "Chỉ số EPS (thu nhập trên mỗi cổ phần) có công thức tính:",
      options: [
        { key: "A", text: "Lợi nhuận sau thuế / Vốn chủ sở hữu" },
        { key: "B", text: "Cổ tức / Vốn chủ sở hữu" },
        { key: "C", text: "Lợi nhuận sau thuế – Cổ tức cho cổ phần ưu đãi / Số lượng cổ phần lưu hành" },
        { key: "D", text: "Lợi nhuận sau thuế / Số lượng cổ phần lưu hành" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 53",
      explanation: {
        correctReason: "Công thức đầy đủ là $\\text{EPS} = \\frac{\\text{Lợi nhuận sau thuế} - \\text{Cổ tức cổ phần ưu đãi}}{\\text{Số lượng cổ phần phổ thông đang lưu hành}}$ (phần lợi nhuận thuộc về cổ đông phổ thông chia cho số cổ phần phổ thông lưu hành).",
        wrongReasons: {
          "A": "Lợi nhuận sau thuế / Vốn chủ sở hữu là công thức ROE.",
          "B": "Không phải công thức EPS.",
          "D": "Chỉ đúng trong trường hợp đặc biệt công ty không có cổ phần ưu đãi; công thức tổng quát phải trừ cổ tức cổ phần ưu đãi."
        },
        tip: "EPS dành cho cổ đông phổ thông → phải trừ cổ tức ưu đãi ở tử số."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q053",
      chapter: 4,
      type: "mcq",
      question: "Quyết định nào sau đây không thuộc quyết định chiến lược của doanh nghiệp:",
      options: [
        { key: "A", text: "Quyết định đầu tư" },
        { key: "B", text: "Quyết định nguồn vốn" },
        { key: "C", text: "Quyết định phân chia lợi nhuận" },
        { key: "D", text: "Quyết định dự trữ vốn bằng tiền" }
      ],
      correct: ["D"],
      source: "Chương 4 – Câu 54",
      explanation: {
        correctReason: "Ba quyết định tài chính chiến lược của doanh nghiệp gồm: quyết định đầu tư, quyết định nguồn vốn (tài trợ) và quyết định phân chia lợi nhuận (cổ tức). Quyết định dự trữ vốn bằng tiền là quyết định tác nghiệp (ngắn hạn) trong quản lý vốn lưu động.",
        wrongReasons: {
          "A": "Là một trong 3 quyết định chiến lược.",
          "B": "Là một trong 3 quyết định chiến lược.",
          "C": "Là một trong 3 quyết định chiến lược."
        },
        tip: "3 quyết định chiến lược: Đầu tư – Nguồn vốn – Phân chia lợi nhuận; dự trữ tiền mặt là quản trị ngắn hạn."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q054",
      chapter: 4,
      type: "mcq",
      question: "Yếu tố nào không thuộc cấu phần tài sản lưu động?",
      options: [
        { key: "A", text: "Tiền mặt" },
        { key: "B", text: "Khoản phải thu" },
        { key: "C", text: "Máy móc thiết bị" },
        { key: "D", text: "Hàng tồn kho" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 55",
      explanation: {
        correctReason: "Máy móc thiết bị là tài sản cố định (tài sản dài hạn), không thuộc cấu phần tài sản lưu động.",
        wrongReasons: {
          "A": "Tiền mặt là tài sản lưu động có thanh khoản cao nhất.",
          "B": "Khoản phải thu là tài sản lưu động.",
          "D": "Hàng tồn kho là tài sản lưu động."
        },
        tip: "Máy móc, nhà xưởng = Tài sản cố định."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q055",
      chapter: 4,
      type: "mcq",
      question: "Mục tiêu quan trọng nhất của quản trị vốn lưu động là",
      options: [
        { key: "A", text: "Tối đa hóa lợi nhuận" },
        { key: "B", text: "Đảm bảo thanh khoản và hoạt động liên tục" },
        { key: "C", text: "Tối đa hóa doanh thu" },
        { key: "D", text: "Giảm toàn bộ chi phí tồn kho" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 56",
      explanation: {
        correctReason: "Mục tiêu quan trọng nhất của quản trị vốn lưu động là bảo đảm khả năng thanh toán (thanh khoản) và sự liên tục của hoạt động sản xuất kinh doanh với chi phí hợp lý.",
        wrongReasons: {
          "A": "Tối đa hóa lợi nhuận không phải mục tiêu đặc thù hàng đầu của quản trị vốn lưu động ngắn hạn.",
          "C": "Tối đa hóa doanh thu có thể dẫn tới nợ khó đòi và mất thanh khoản.",
          "D": "Không thể giảm toàn bộ chi phí tồn kho về 0 vì sẽ gây đứt gãy sản xuất."
        },
        tip: "Quản trị VLĐ = Đảm bảo thanh khoản + Hoạt động liên tục."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q056",
      chapter: 4,
      type: "mcq",
      question: "Loại tài sản lưu động có khả năng chuyển đổi thành tiền nhanh nhất",
      options: [
        { key: "A", text: "Hàng tồn kho" },
        { key: "B", text: "Chứng khoán ngắn hạn" },
        { key: "C", text: "Khoản phải thu" },
        { key: "D", text: "Nguyên vật liệu" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 57",
      explanation: {
        correctReason: "Chứng khoán ngắn hạn dễ bán (thuộc nhóm tương đương tiền) có tính thanh khoản cao nhất, chuyển đổi thành tiền nhanh nhất trong 4 phương án.",
        wrongReasons: {
          "A": "Hàng tồn kho phải bán được hàng mới thu tiền, thanh khoản thấp hơn.",
          "C": "Khoản phải thu phải chờ đến hạn thanh toán và có rủi ro khách hàng chậm trả.",
          "D": "Nguyên vật liệu phải qua sản xuất thành hàng rồi mới bán được."
        },
        tip: "Thứ tự thanh khoản: Tiền mặt → Chứng khoán ngắn hạn → Phải thu → Hàng tồn kho."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q057",
      chapter: 4,
      type: "mcq",
      question: "Biện pháp nào sau đây giúp giảm chu kỳ chuyển đổi tiền mặt (CCC)?",
      options: [
        { key: "A", text: "Tăng thời gian thu tiền bán hàng" },
        { key: "B", text: "Tăng mức dự trữ hàng tồn kho" },
        { key: "C", text: "Kéo dài kỳ thanh toán cho nhà cung cấp" },
        { key: "D", text: "Rút ngắn thời hạn thanh toán cho nhà cung cấp" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 58",
      explanation: {
        correctReason: "Theo công thức $CCC = \\text{Kỳ tồn kho} + \\text{Kỳ thu tiền} - \\text{Kỳ thanh toán cho nhà cung cấp}$, việc kéo dài kỳ thanh toán cho nhà cung cấp (tăng số trừ) sẽ làm CCC giảm.",
        wrongReasons: {
          "A": "Tăng kỳ thu tiền (DSO) làm CCC tăng.",
          "B": "Tăng tồn kho (tăng DIO) làm CCC tăng.",
          "D": "Rút ngắn kỳ thanh toán cho nhà cung cấp (giảm DPO) làm CCC tăng."
        },
        tip: "CCC = DIO + DSO − DPO → Muốn CCC giảm thì giảm DIO/DSO hoặc tăng DPO."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q058",
      chapter: 4,
      type: "mcq",
      question: "Chi phí cơ hội của vốn lưu động tăng khi",
      options: [
        { key: "A", text: "Doanh nghiệp giảm dự trữ tiền mặt" },
        { key: "B", text: "Tồn kho tăng quá mức" },
        { key: "C", text: "Rút ngắn thời gian thu hồi công nợ" },
        { key: "D", text: "Tăng tốc độ luân chuyển vốn" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 59",
      explanation: {
        correctReason: "Tồn kho tăng quá mức làm vốn bị ứ đọng nhiều hơn trong tài sản không sinh lời, bỏ lỡ cơ hội đầu tư khác nên chi phí cơ hội của vốn lưu động tăng lên.",
        wrongReasons: {
          "A": "Giảm dự trữ tiền mặt làm giảm vốn nhàn rỗi nên giảm chi phí cơ hội.",
          "C": "Thu hồi công nợ nhanh giải phóng vốn bị chiếm dụng nên giảm chi phí cơ hội.",
          "D": "Tăng tốc độ luân chuyển vốn giúp tiết kiệm vốn nên giảm chi phí cơ hội."
        },
        tip: "Vốn ứ đọng ↑ (tiền mặt dư, tồn kho lớn) → Chi phí cơ hội ↑."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q059",
      chapter: 4,
      type: "mcq",
      question: "Trong phân loại tài sản lưu động theo khả năng chuyển đổi, \"tài sản tương đương tiền\" gồm:",
      options: [
        { key: "A", text: "Tín phiếu kho bạc, kỳ phiếu ngân hàng ngắn hạn" },
        { key: "B", text: "Tiền gửi có kỳ hạn trên 1 năm" },
        { key: "C", text: "Trái phiếu doanh nghiệp dài hạn" },
        { key: "D", text: "Hàng hóa thành phẩm" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 60",
      explanation: {
        correctReason: "Tài sản tương đương tiền gồm các tài sản tài chính ngắn hạn, độ an toàn cao và dễ chuyển đổi thành tiền như tín phiếu kho bạc, kỳ phiếu ngân hàng ngắn hạn.",
        wrongReasons: {
          "B": "Tiền gửi kỳ hạn trên 1 năm là đầu tư tài chính dài hạn.",
          "C": "Trái phiếu doanh nghiệp dài hạn là tài sản tài chính dài hạn và có rủi ro biến động giá.",
          "D": "Hàng hóa thành phẩm thuộc nhóm hàng tồn kho, không phải tương đương tiền."
        },
        tip: "Tương đương tiền = công cụ tài chính ngắn hạn, an toàn cao, thanh khoản gần như tiền mặt."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q060",
      chapter: 4,
      type: "mcq",
      question: "Quyết định tài trợ vốn lưu động chủ yếu liên quan đến",
      options: [
        { key: "A", text: "Cơ cấu nợ dài hạn" },
        { key: "B", text: "Chính sách cổ tức" },
        { key: "C", text: "Sử dụng vốn vay ngắn hạn và nội lực của doanh nghiệp" },
        { key: "D", text: "Lập kế hoạch đầu tư máy móc" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 61",
      explanation: {
        correctReason: "Quyết định tài trợ vốn lưu động chủ yếu gắn với việc huy động và cân đối vốn vay ngắn hạn (vay ngân hàng ngắn hạn, tín dụng thương mại) cùng nguồn lực nội bộ của doanh nghiệp.",
        wrongReasons: {
          "A": "Cơ cấu nợ dài hạn thuộc quyết định cấu trúc vốn dài hạn.",
          "B": "Chính sách cổ tức thuộc quyết định phân phối lợi nhuận.",
          "D": "Đầu tư máy móc thuộc quyết định đầu tư tài sản cố định dài hạn."
        },
        tip: "Tài trợ VLĐ (ngắn hạn) ↔ Vốn vay ngắn hạn + nội lực DN."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q061",
      chapter: 4,
      type: "mcq",
      question: "Hình thức huy động vốn nào giúp doanh nghiệp bảo toàn quyền kiểm soát",
      options: [
        { key: "A", text: "Phát hành cổ phiếu" },
        { key: "B", text: "Gọi góp vốn từ nhà đầu tư mới" },
        { key: "C", text: "Vay ngân hàng" },
        { key: "D", text: "Phát hành cổ phiếu cho nhân viên" }
      ],
      correct: ["C"],
      source: "Chương 4 – Câu 62",
      explanation: {
        correctReason: "Vay ngân hàng là huy động vốn nợ, không làm thay đổi cơ cấu cổ đông/chủ sở hữu nên giúp doanh nghiệp bảo toàn quyền kiểm soát.",
        wrongReasons: {
          "A": "Phát hành cổ phiếu mới làm pha loãng tỷ lệ sở hữu và quyền biểu quyết của cổ đông hiện hữu.",
          "B": "Gọi góp vốn từ nhà đầu tư mới phải chia sẻ quyền sở hữu và quyền kiểm soát.",
          "D": "Phát hành cổ phiếu cho nhân viên (ESOP) cũng làm pha loãng tỷ lệ sở hữu."
        },
        tip: "Vay nợ (vay ngân hàng, phát hành trái phiếu) = không pha loãng quyền kiểm soát."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q062",
      chapter: 4,
      type: "mcq",
      question: "Khi doanh nghiệp sử dụng chiết khấu thương phiếu tại ngân hàng để huy động vốn, bản chất chi phí tài chính phát sinh chủ yếu phụ thuộc vào yếu tố nào",
      options: [
        { key: "A", text: "Lãi suất và thời hạn còn lại của thương phiếu tại thời điểm chiết khấu" },
        { key: "B", text: "Lợi nhuận kế toán sau thuế của doanh nghiệp" },
        { key: "C", text: "Tỷ lệ cổ tức dự kiến của doanh nghiệp" },
        { key: "D", text: "Giá trị tài sản bảo đảm mà doanh nghiệp thế chấp" }
      ],
      correct: ["A"],
      source: "Chương 4 – Câu 63",
      explanation: {
        correctReason: "Khi chiết khấu thương phiếu, ngân hàng trừ đi số tiền chiết khấu tính dựa trên mệnh giá, lãi suất chiết khấu và thời hạn còn lại của thương phiếu; đây chính là chi phí tài chính chủ yếu của doanh nghiệp.",
        wrongReasons: {
          "B": "Lợi nhuận kế toán sau thuế không quyết định số tiền chiết khấu thương phiếu.",
          "C": "Tỷ lệ cổ tức dự kiến không liên quan đến giao dịch chiết khấu thương phiếu.",
          "D": "Chiết khấu thương phiếu dựa trên chính thương phiếu (giấy tờ có giá), không tính lãi theo giá trị tài sản thế chấp."
        },
        tip: "Tiền chiết khấu thương phiếu phụ thuộc: Mệnh giá, Lãi suất chiết khấu, Thời hạn còn lại."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    },
    {
      id: "c4-q063",
      chapter: 4,
      type: "mcq",
      question: "Trong doanh nghiệp công nghệ - phần mềm, tài sản vô hình nào dưới đây thường chiếm tỷ trọng lớn nhất trong tổng tài sản dài hạn và ảnh hưởng trực tiếp đến năng lực cạnh tranh",
      options: [
        { key: "A", text: "Máy chủ và thiết bị phần cứng" },
        { key: "B", text: "Quyền sở hữu trí tuệ và chi phí phát triển phần mềm" },
        { key: "C", text: "Tồn kho sản phẩm phần mềm đóng gói" },
        { key: "D", text: "Tiền gửi ngắn hạn" }
      ],
      correct: ["B"],
      source: "Chương 4 – Câu 64",
      explanation: {
        correctReason: "Ở doanh nghiệp công nghệ – phần mềm, quyền sở hữu trí tuệ (bản quyền, sáng chế, mã nguồn) và chi phí phát triển phần mềm là tài sản cố định vô hình chiếm tỷ trọng lớn nhất và quyết định trực tiếp năng lực cạnh tranh.",
        wrongReasons: {
          "A": "Máy chủ và thiết bị phần cứng là tài sản cố định hữu hình, không phải vô hình.",
          "C": "Tồn kho phần mềm đóng gói thuộc tài sản lưu động (hàng tồn kho).",
          "D": "Tiền gửi ngắn hạn là tài sản lưu động, không phải tài sản dài hạn vô hình."
        },
        tip: "Doanh nghiệp công nghệ – phần mềm: tài sản vô hình cốt lõi = Quyền SHTT & chi phí phát triển phần mềm."
      },
      explanationSource: "AI soạn",
      flagCheck: false,
      flagNote: ""
    }
  ]
};
