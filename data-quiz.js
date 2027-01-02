window.EMBEDDED_QUESTIONS = {
  "questions": [
    {
      "id": "q-m10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "math",
      "topic": "Mệnh đề & Tập hợp",
      "prompt": "Phủ định của mệnh đề P: \"∀x ∈ ℝ, x² + 1 > 0\" là mệnh đề nào sau đây?",
      "options": [
        "∃x ∈ ℝ, x² + 1 < 0",
        "∀x ∈ ℝ, x² + 1 ≤ 0",
        "∃x ∈ ℝ, x² + 1 ≤ 0",
        "∀x ∈ ℝ, x² + 1 < 0"
      ],
      "answer": 2,
      "explanation": "Phủ định của lượng từ ∀ là ∃, và phủ định của dấu '>' là '≤'. Do đó P̄ là \"∃x ∈ ℝ, x² + 1 ≤ 0\".",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-m10-2",
      "type": "true_false",
      "grade": 10,
      "subject": "math",
      "topic": "Hàm số bậc hai",
      "prompt": "Cho hàm số bậc hai y = x² − 4x + 3 có đồ thị là Parabol (P). Xét tính Đúng/Sai của các khẳng định sau:",
      "statements": [
        {
          "text": "Đỉnh của Parabol (P) có tọa độ I(2; −1).",
          "correct": true,
          "answer": true
        },
        {
          "text": "Hàm số đồng biến trên khoảng (−∞; 2).",
          "correct": false,
          "answer": false
        },
        {
          "text": "Đồ thị (P) cắt trục hoành tại hai điểm x = 1 và x = 3.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Với mọi x ∈ (1; 3) thì y > 0.",
          "correct": false,
          "answer": false
        }
      ],
      "explanation": "a = 1 > 0 nên bề lõm hướng lên, đỉnh I(2; −1). Hàm số nghịch biến trên (−∞; 2) và đồng biến trên (2; +∞). Hai nghiệm là 1 và 3 nên trong khoảng (1; 3), tam thức trái dấu với a → y < 0.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-m10-3",
      "type": "fill",
      "grade": 10,
      "subject": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "prompt": "Cho tam giác ABC có b = 6, c = 8 và góc A = 60°. Tính độ dài cạnh a (làm tròn đến 2 chữ số thập phân, dùng dấu chấm thập phân, ví dụ 7.21).",
      "acceptedAnswers": [
        "7.21",
        "7,21"
      ],
      "numericTolerance": 0.02,
      "explanation": "Áp dụng định lí Côsin: a² = b² + c² − 2bc·cos A = 36 + 64 − 2·6·8·(1/2) = 52 ⇒ a = √52 ≈ 7,21.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-m10-4",
      "type": "essay",
      "grade": 10,
      "subject": "math",
      "topic": "Tập hợp",
      "prompt": "Cho hai tập hợp A = [−2; 5) và B = (1; 7]. Hãy tìm A ∩ B, A ∪ B và A \\ B, giải thích ngắn gọn cách xác định đầu mút.",
      "rubricKeywords": [
        "(1; 5)",
        "[−2; 7]",
        "[-2; 7]",
        "[−2; 1]",
        "[-2; 1]"
      ],
      "sampleAnswer": "• A ∩ B = (1; 5) vì phần tử vừa lớn hơn 1 vừa nhỏ hơn 5.\n• A ∪ B = [−2; 7] vì hợp kéo dài từ đầu mút nhỏ nhất −2 (lấy) đến lớn nhất 7 (lấy).\n• A \\ B = [−2; 1] vì 1 không thuộc B nên vẫn được giữ lại trong A \\ B.",
      "explanation": "Cần biểu diễn hai khoảng trên trục số thực và chú ý phần tử biên x = 1 không thuộc B nên thuộc A \\ B.",
      "level": 4,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-p10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "phys",
      "topic": "Động học",
      "prompt": "Một vật được ném ngang từ độ cao h = 20 m với vận tốc ban đầu v₀ = 15 m/s (lấy g = 10 m/s², bỏ qua sức cản không khí). Tầm bay xa của vật là:",
      "options": [
        "20 m",
        "45 m",
        "15 m",
        "30 m"
      ],
      "answer": 3,
      "explanation": "Thời gian rơi t = √(2h/g) = √(40/10) = 2 s. Tầm bay xa L = v₀·t = 15 × 2 = 30 m.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 3
    },
    {
      "id": "q-p10-2",
      "type": "true_false",
      "grade": 10,
      "subject": "phys",
      "topic": "Định luật Newton",
      "prompt": "Xét các phát biểu về ba định luật Newton:",
      "statements": [
        {
          "text": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Lực và phản lực trong định luật III Newton cân bằng nhau vì ngược chiều và cùng độ lớn.",
          "correct": false,
          "answer": false
        },
        {
          "text": "Nếu hợp lực tác dụng lên vật bằng 0 thì gia tốc của vật bằng 0.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Gia tốc của vật luôn cùng hướng với hợp lực tác dụng lên nó.",
          "correct": true,
          "answer": true
        }
      ],
      "explanation": "Lực và phản lực KHÔNG cân bằng nhau vì chúng đặt vào hai vật khác nhau.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-c10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "chem",
      "topic": "Cấu tạo nguyên tử",
      "prompt": "Nguyên tử Sodium (Na) có số hiệu nguyên tử Z = 11 và số khối A = 23. Số neutron trong hạt nhân Na là:",
      "options": [
        "11",
        "23",
        "34",
        "12"
      ],
      "answer": 3,
      "explanation": "Số neutron N = A − Z = 23 − 11 = 12.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 3
    },
    {
      "id": "q-c10-2",
      "type": "fill",
      "grade": 10,
      "subject": "chem",
      "topic": "Phân tử khối & Mol",
      "prompt": "Tính phân tử khối (g/mol) của axit sunfuric H₂SO₄ (biết H = 1, S = 32, O = 16).",
      "acceptedAnswers": [
        "98"
      ],
      "numericTolerance": 0.1,
      "explanation": "M(H₂SO₄) = 2×1 + 32 + 4×16 = 98 g/mol.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-b10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "bio",
      "topic": "Axit nucleic",
      "prompt": "Một đoạn phân tử DNA có 300 nucleotide loại A và 450 nucleotide loại G. Số liên kết hydrogen của đoạn DNA này là:",
      "options": [
        "1800",
        "1500",
        "1950",
        "2100"
      ],
      "answer": 2,
      "explanation": "Áp dụng công thức H = 2A + 3G = 2×300 + 3×450 = 600 + 1350 = 1950 liên kết hydrogen.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-h10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "hist",
      "topic": "Sử học & SGK 2026",
      "prompt": "Nguồn sử liệu nào sau đây được coi là sử liệu gốc có giá trị xác thực cao nhất khi nghiên cứu lịch sử?",
      "options": [
        "Sách tham khảo luyện thi",
        "Phim điện ảnh tái hiện lịch sử",
        "Bài viết tổng hợp lại sau sự kiện 100 năm",
        "Hiện vật, văn bản, ghi chép được tạo ra vào đúng thời điểm sự kiện diễn ra"
      ],
      "answer": 3,
      "explanation": "Sử liệu gốc ra đời trực tiếp từ thời điểm diễn ra sự kiện nên giữ độ tin cậy và tính xác thực cao nhất.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 3
    },
    {
      "id": "q-m11-1",
      "type": "mcq",
      "grade": 11,
      "subject": "math",
      "topic": "Lượng giác",
      "prompt": "Phương trình sin x = 1/2 có các họ nghiệm là:",
      "options": [
        "x = π/3 + k2π và x = 2π/3 + k2π (k ∈ ℤ)",
        "x = π/6 + kπ (k ∈ ℤ)",
        "x = ±π/6 + k2π (k ∈ ℤ)",
        "x = π/6 + k2π và x = 5π/6 + k2π (k ∈ ℤ)"
      ],
      "answer": 3,
      "explanation": "Vì sin(π/6) = 1/2 nên nghiệm là x = π/6 + k2π hoặc x = π − π/6 + k2π = 5π/6 + k2π.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answerIndex": 3
    },
    {
      "id": "q-p11-1",
      "type": "fill",
      "grade": 11,
      "subject": "phys",
      "topic": "Dao động điều hòa",
      "prompt": "Một chất điểm dao động điều hòa với phương trình x = 5·cos(4πt) (cm). Tốc độ cực đại v_max của chất điểm bằng bao nhiêu cm/s? (Lấy π ≈ 3,14, nhập số gần đúng đến 1 chữ số thập phân).",
      "acceptedAnswers": [
        "62.8",
        "62,8"
      ],
      "numericTolerance": 0.2,
      "explanation": "v_max = ω·A = 4π × 5 = 20π ≈ 62,8 cm/s.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)"
    },
    {
      "id": "q-m12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Đạo hàm & Cực trị",
      "prompt": "Cho hàm số y = x³ − 3x + 2. Hàm số nghịch biến trên khoảng nào sau đây?",
      "options": [
        "(−1; 1)",
        "(1; +∞)",
        "(0; 2)",
        "(−∞; −1)"
      ],
      "answer": 0,
      "explanation": "y' = 3x² − 3 = 0 ⇔ x = ±1. Vì hệ số a = 3 > 0 nên y' < 0 trên khoảng (−1; 1).",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answerIndex": 0
    },
    {
      "id": "q-g12-1",
      "type": "true_false",
      "grade": 12,
      "subject": "geo",
      "topic": "Cập nhật SGK Địa lí 12 (2026)",
      "prompt": "Xét các nhận định về việc sử dụng SGK Địa lí 12 năm học 2026–2027:",
      "statements": [
        {
          "text": "Địa lí 12 thuộc danh mục 11 đầu sách được Bộ GD&ĐT phê duyệt chỉnh sửa năm 2026 theo Thông tư 17/2025/TT-BGDĐT.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Mọi môn học từ lớp 1 đến lớp 12 đều bắt buộc đổi toàn bộ sách mới in năm 2026.",
          "correct": false,
          "answer": false
        },
        {
          "text": "Học sinh có thể tra cứu bản cập nhật PDF chính thức của NXBGDVN miễn phí tại taphuan.nxbgd.vn.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Chuyên đề học tập Địa lí 12 cũng nằm trong danh mục 11 đầu sách chỉnh sửa năm 2026.",
          "correct": true,
          "answer": true
        }
      ],
      "explanation": "Theo thông báo của NXBGDVN, chỉ 11 đầu sách theo Thông tư 17/2025/TT-BGDĐT được phê duyệt chỉnh sửa năm 2026 (trong đó có Địa lí 12 và Chuyên đề học tập Địa lí 12); các môn khác không thay đổi vẫn tiếp tục tái sử dụng bản ≤2025.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)"
    },
    {
      "id": "q-tin10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "tin",
      "topic": "Hệ nhị phân & Dữ liệu (Tin 10)",
      "prompt": "Số thập phân 13 được biểu diễn trong hệ nhị phân là dãy bit nào sau đây?",
      "options": [
        "1101",
        "1011",
        "1110",
        "1001"
      ],
      "answer": 0,
      "explanation": "13 = 8 + 4 + 0 + 1 = 1·2³ + 1·2² + 0·2¹ + 1·2⁰ = (1101)₂.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 0
    },
    {
      "id": "q-tin10-2",
      "type": "mcq",
      "grade": 10,
      "subject": "tin",
      "topic": "Lập trình Python (Tin 10)",
      "prompt": "Trong Python, kết quả của biểu thức `17 // 5 + 17 % 5` là bao nhiêu?",
      "options": [
        "3",
        "5",
        "6",
        "4"
      ],
      "answer": 1,
      "explanation": "Phép chia lấy nguyên 17 // 5 = 3; phép chia lấy dư 17 % 5 = 2. Vậy 3 + 2 = 5.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 1
    },
    {
      "id": "q-tin10-3",
      "type": "true_false",
      "grade": 10,
      "subject": "tin",
      "topic": "Dữ liệu lôgic & An toàn mạng (Tin 10)",
      "prompt": "Xét các phát biểu sau về dữ liệu lôgic và an toàn trên không gian mạng (Tin học 10):",
      "statements": [
        {
          "text": "Phép toán AND chỉ cho kết quả 1 (Đúng) khi tất cả đầu vào đều bằng 1.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Phép toán OR cho kết quả 0 (Sai) khi một đầu vào bằng 1 và đầu vào kia bằng 0.",
          "correct": false,
          "answer": false
        },
        {
          "text": "Bảng mã Unicode (UTF-8) cho phép biểu diễn văn bản tiếng Việt có dấu thống nhất trên toàn cầu.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Đồ họa vectơ (SVG) khi phóng to sẽ bị vỡ hạt (răng cưa) giống như ảnh Bitmap.",
          "correct": false,
          "answer": false
        }
      ],
      "explanation": "AND cần cả hai đầu vào bằng 1; OR chỉ sai khi cả hai đều 0; Unicode hỗ trợ tiếng Việt; đồ họa vectơ biểu diễn bằng công thức toán học nên phóng to không vỡ hình.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-tin11-1",
      "type": "mcq",
      "grade": 11,
      "subject": "tin",
      "topic": "Cơ sở dữ liệu quan hệ (Tin 11)",
      "prompt": "Trong cơ sở dữ liệu quan hệ, Khóa chính (Primary Key) của một bảng có đặc điểm bắt buộc nào?",
      "options": [
        "Chỉ dùng để trang trí bảng dữ liệu",
        "Xác định duy nhất mỗi bản ghi và không được chứa giá trị NULL",
        "Luôn phải là cột chứa dữ liệu kiểu văn bản",
        "Có thể nhận giá trị rỗng (NULL) ở một số bản ghi"
      ],
      "answer": 1,
      "explanation": "Khóa chính dùng để định danh duy nhất từng hàng (bản ghi) trong bảng, do đó giá trị phải duy nhất (UNIQUE) và không được rỗng (NOT NULL).",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answerIndex": 1
    },
    {
      "id": "q-tin11-2",
      "type": "mcq",
      "grade": 11,
      "subject": "tin",
      "topic": "Thuật toán Tìm kiếm & Sắp xếp (Tin 11)",
      "prompt": "Điều kiện tiên quyết để áp dụng thuật toán tìm kiếm nhị phân (Binary Search) trên một danh sách là gì?",
      "options": [
        "Danh sách không quá 100 phần tử",
        "Danh sách đã được sắp xếp theo thứ tự tăng dần hoặc giảm dần",
        "Danh sách phải chứa toàn số nguyên dương",
        "Danh sách phải có số phần tử chẵn"
      ],
      "answer": 1,
      "explanation": "Tìm kiếm nhị phân liên tục chia đôi phạm vi tìm kiếm dựa trên so sánh với phần tử giữa, nên bắt buộc dãy phải được sắp xếp trước.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answerIndex": 1
    },
    {
      "id": "q-tin11-3",
      "type": "fill",
      "grade": 11,
      "subject": "tin",
      "topic": "Ngôn ngữ truy vấn SQL (Tin 11)",
      "prompt": "Trong ngôn ngữ SQL, từ khóa nào dùng để truy xuất (lọc lấy) dữ liệu từ một hoặc nhiều bảng? (Viết 1 từ tiếng Anh in hoa, ví dụ UPDATE)",
      "acceptedAnswers": [
        "SELECT",
        "select"
      ],
      "explanation": "Câu lệnh `SELECT cột FROM bảng WHERE điều_kiện;` là câu lệnh DQL cơ bản dùng để truy vấn dữ liệu trong SQL.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)"
    },
    {
      "id": "q-tin12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "tin",
      "topic": "Mạng máy tính & Thiết bị mạng (Tin 12)",
      "prompt": "Thiết bị mạng nào có chức năng định tuyến (chọn đường đi cho gói tin) giữa các mạng khác nhau, chẳng hạn nối mạng LAN gia đình ra Internet?",
      "options": [
        "Router (Bộ định tuyến)",
        "Hub",
        "Card âm thanh",
        "Cáp đồng trục"
      ],
      "answer": 0,
      "explanation": "Router hoạt động ở tầng mạng (IP), đọc địa chỉ IP đích để chuyển tiếp và định tuyến gói tin giữa các mạng khác nhau.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answerIndex": 0
    },
    {
      "id": "q-tin12-2",
      "type": "mcq",
      "grade": 12,
      "subject": "tin",
      "topic": "HTML & CSS (Tin 12)",
      "prompt": "Trong HTML5, thẻ nào dùng để tạo một siêu liên kết (hyperlink) trỏ tới một trang web khác?",
      "options": [
        "<a>",
        "<link>",
        "<href>",
        "<p>"
      ],
      "answer": 0,
      "explanation": "Thẻ `<a href=\"URL\">Văn bản liên kết</a>` được dùng để tạo siêu liên kết trong nội dung trang web HTML.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answerIndex": 0
    },
    {
      "id": "q-tin12-3",
      "type": "true_false",
      "grade": 12,
      "subject": "tin",
      "topic": "Trí tuệ nhân tạo & CSS (Tin 12)",
      "prompt": "Xét tính Đúng/Sai của các nhận định sau trong chương trình Tin học 12:",
      "statements": [
        {
          "text": "Hệ thống AI hẹp (ANI) được thiết kế để thực hiện xuất sắc một nhiệm vụ cụ thể như dịch máy hoặc nhận dạng khuôn mặt.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Trong CSS, bộ chọn theo `#id` có độ ưu tiên cao hơn bộ chọn theo `.class`.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Giao thức HTTPS không mã hóa dữ liệu truyền giữa trình duyệt và máy chủ web.",
          "correct": false,
          "answer": false
        },
        {
          "text": "Học có giám sát (Supervised Learning) sử dụng dữ liệu huấn luyện đã được gắn nhãn.",
          "correct": true,
          "answer": true
        }
      ],
      "explanation": "HTTPS có lớp mã hóa TLS/SSL để bảo vệ dữ liệu truyền tải; các khẳng định còn lại đều chính xác theo SGK Tin học 12 KNTT.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)"
    },
    {
      "id": "q-gdqp10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "gdqp",
      "topic": "Truyền thống LLVT nhân dân (GDQP 10)",
      "prompt": "Ngày thành lập Quân đội nhân dân Việt Nam là ngày tháng năm nào?",
      "options": [
        "19/8/1945",
        "07/5/1954",
        "22/12/1944",
        "02/9/1945"
      ],
      "answer": 2,
      "explanation": "Ngày 22/12/1944, Đội Việt Nam Tuyên truyền Giải phóng quân (tiền thân của QĐND Việt Nam) được thành lập tại khu rừng Trần Hưng Đạo (Cao Bằng).",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-gdqp10-2",
      "type": "mcq",
      "grade": 10,
      "subject": "gdqp",
      "topic": "An ninh mạng & Pháp luật (GDQP 10)",
      "prompt": "Hành vi nào sau đây bị nghiêm cấm theo Luật An ninh mạng Việt Nam?",
      "options": [
        "Tra cứu tài liệu học tập trên cổng thông tin chính thức",
        "Chia sẻ kiến thức kỹ năng sống tích cực trên mạng xã hội",
        "Đăng tải thông tin sai sự thật gây hoang mang trong nhân dân, xâm phạm quyền lợi hợp pháp của tổ chức, cá nhân",
        "Sử dụng xác thực hai yếu tố để bảo vệ tài khoản cá nhân"
      ],
      "answer": 2,
      "explanation": "Luật An ninh mạng nghiêm cấm đưa thông tin bịa đặt, sai sự thật gây hoang mang, kích động hoặc xâm phạm lợi ích hợp pháp của nhà nước, tổ chức, cá nhân.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-gdqp10-3",
      "type": "true_false",
      "grade": 10,
      "subject": "gdqp",
      "topic": "Đội ngũ & Cấp cứu chuyển thương (GDQP 10)",
      "prompt": "Xét các khẳng định sau về Điều lệnh đội ngũ và Kĩ thuật cấp cứu (GDQP-AN 10):",
      "statements": [
        {
          "text": "Ngày truyền thống của Công an nhân dân Việt Nam là ngày 19/8/1945.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Khi phát hiện người bị gãy xương cẳng tay, cần nắn kéo mạnh xương về vị trí cũ trước khi cố định.",
          "correct": false,
          "answer": false
        },
        {
          "text": "Khi đi đều, bước chân trái trước và đánh tay phải lên phía trước.",
          "correct": true,
          "answer": true
        },
        {
          "text": "Ma túy tổng hợp không gây nghiện và không ảnh hưởng đến hệ thần kinh trung ương.",
          "correct": false,
          "answer": false
        }
      ],
      "explanation": "Tuyệt đối không tự ý nắn kéo xương gãy mà phải cố định tạm thời đúng tư thế; ma túy tổng hợp gây nghiện và tổn thương nặng hệ thần kinh.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)"
    },
    {
      "id": "q-gdqp11-1",
      "type": "mcq",
      "grade": 11,
      "subject": "gdqp",
      "topic": "Luật Nghĩa vụ quân sự (GDQP 11)",
      "prompt": "Theo Luật Nghĩa vụ quân sự 2015, thời hạn phục vụ tại ngũ trong thời bình của hạ sĩ quan, binh sĩ là bao nhiêu tháng?",
      "options": [
        "18 tháng",
        "36 tháng",
        "24 tháng",
        "12 tháng"
      ],
      "answer": 2,
      "explanation": "Điều 21 Luật Nghĩa vụ quân sự 2015 quy định thời hạn phục vụ tại ngũ trong thời bình của hạ sĩ quan, binh sĩ là 24 tháng.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-gdqp11-2",
      "type": "mcq",
      "grade": 11,
      "subject": "gdqp",
      "topic": "Chủ quyền lãnh thổ & Biên giới (GDQP 11)",
      "prompt": "Lãnh thổ quốc gia nước Cộng hòa xã hội chủ nghĩa Việt Nam bao gồm những bộ phận cấu thành nào?",
      "options": [
        "Chỉ bao gồm vùng đất liền và các đảo",
        "Vùng đất, vùng nước, vùng trời và lòng đất",
        "Chỉ bao gồm vùng biển và thềm lục địa",
        "Vùng đất liền và vùng đặc quyền kinh tế"
      ],
      "answer": 1,
      "explanation": "Lãnh thổ quốc gia là một chỉnh thể thống nhất, bất khả xâm phạm gồm 4 bộ phận: vùng đất, vùng nước (nội thủy, lãnh hải), vùng trời phía trên và lòng đất phía dưới.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answerIndex": 1
    },
    {
      "id": "q-gdqp11-3",
      "type": "fill",
      "grade": 11,
      "subject": "gdqp",
      "topic": "Luật Nghĩa vụ quân sự (GDQP 11)",
      "prompt": "Công dân nam đủ bao nhiêu tuổi thì thuộc độ tuổi bắt đầu gọi nhập ngũ theo Luật Nghĩa vụ quân sự Việt Nam? (Nhập một số nguyên, ví dụ 20)",
      "acceptedAnswers": [
        "18"
      ],
      "explanation": "Công dân đủ 18 tuổi được gọi nhập ngũ; độ tuổi gọi nhập ngũ từ đủ 18 tuổi đến hết 25 tuổi (đến hết 27 tuổi với công dân được đào tạo trình độ cao đẳng, đại học đã tạm hoãn).",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)"
    },
    {
      "id": "q-gdqp12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "gdqp",
      "topic": "Phòng chống diễn biến hòa bình (GDQP 12)",
      "prompt": "Chiến lược \"diễn biến hòa bình\" của các thế lực thù địch chủ yếu sử dụng biện pháp nào để chống phá?",
      "options": [
        "Chỉ sử dụng chiến tranh hạt nhân quy mô lớn",
        "Không tác động đến lĩnh vực thông tin và giới trẻ",
        "Chỉ tiến hành phong tỏa thương mại ngắn hạn",
        "Biện pháp phi quân sự là chủ yếu (tư tưởng, văn hóa, kinh tế, ngoại giao, không gian mạng) kết hợp răn đe quân sự"
      ],
      "answer": 3,
      "explanation": "\"Diễn biến hòa bình\" lấy biện pháp phi quân sự làm chủ yếu nhằm làm suy yếu từ bên trong về tư tưởng, chính trị, văn hóa và lòng tin xã hội.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answerIndex": 3
    },
    {
      "id": "q-gdqp12-2",
      "type": "mcq",
      "grade": 12,
      "subject": "gdqp",
      "topic": "Kĩ thuật bắn súng AK & Phương hướng (GDQP 12)",
      "prompt": "Trong kĩ thuật ngắm bắn súng tiểu liên AK, \"đường ngắm cơ bản\" được định nghĩa là đường thẳng đi từ đâu?",
      "options": [
        "Từ nòng súng song song với mặt đất",
        "Từ mắt người ngắm trực tiếp tới tâm bia bỏ qua đầu ngắm",
        "Từ mắt người ngắm qua chính giữa mép trên khe ngắm đến điểm chính giữa mép trên đầu ngắm",
        "Từ báng súng thẳng tới mục tiêu không cần qua khe ngắm"
      ],
      "answer": 2,
      "explanation": "Đường ngắm cơ bản là đường thẳng từ mắt người ngắm qua chính giữa mép trên khe ngắm đến điểm chính giữa mép trên đầu ngắm (khi mặt súng không nghiêng).",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answerIndex": 2
    },
    {
      "id": "q-gdqp12-3",
      "type": "essay",
      "grade": 12,
      "subject": "gdqp",
      "topic": "Tìm và giữ phương hướng (GDQP 12)",
      "prompt": "Nêu ít nhất 2 cách xác định phương hướng ngoài thực địa khi không có địa bàn (la bàn) hoặc điện thoại.",
      "rubricKeywords": [
        "Mặt Trời",
        "mọc",
        "Đông",
        "Tây",
        "Bắc Đẩu",
        "bóng"
      ],
      "sampleAnswer": "• Dựa vào Mặt Trời: Mặt Trời mọc hướng Đông và lặn hướng Tây; kết hợp đồng hồ kim hoặc bóng cọc cắm thẳng đứng để xác định trục Bắc – Nam.\n• Dựa vào sao Bắc Đẩu (ban đêm): Tìm chòm sao Đại Hùng (Gấu Lớn) gồm 7 ngôi hình cái gàu, kéo dài đoạn thẳng nối 2 ngôi sao ở miệng gàu gấp 5 lần sẽ gặp sao Bắc Đẩu chỉ chính hướng Bắc.",
      "explanation": "Kiến thức Bài 7 GDQP-AN 12: Xác định phương hướng bằng thiên thể (Mặt Trời, Mặt Trăng, sao Bắc Đẩu) và đặc điểm tự nhiên.",
      "level": 4,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)"
    },
    {
      "id": "q-m10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "math",
      "topic": "Hàm số bậc hai",
      "prompt": "Đỉnh của parabol y = x² − 4x + 3 có tọa độ là?",
      "options": [
        "(1; 0)",
        "(4; 3)",
        "(2; −1)",
        "(−2; 15)"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "x_I = −b/(2a) = 4/2 = 2; y_I = 4 − 8 + 3 = −1.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-m10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "math",
      "topic": "Hệ thức lượng",
      "prompt": "Trong tam giác vuông có hai cạnh góc vuông là 6 cm và 8 cm, độ dài cạnh huyền là?",
      "options": [
        "9 cm",
        "14 cm",
        "10 cm",
        "12 cm"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "Theo Pythagore: c = √(6² + 8²) = √100 = 10 cm.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-m11-e1",
      "type": "mcq",
      "grade": 11,
      "subject": "math",
      "topic": "Cấp số cộng",
      "prompt": "Cấp số cộng có u₁ = 3, công sai d = 4. Giá trị của u₅ là?",
      "options": [
        "20",
        "19",
        "23",
        "15"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "u₅ = u₁ + 4d = 3 + 16 = 19.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-m11-e2",
      "type": "mcq",
      "grade": 11,
      "subject": "math",
      "topic": "Logarit",
      "prompt": "Giá trị của log₂(32) bằng bao nhiêu?",
      "options": [
        "5",
        "16",
        "4",
        "6"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Vì 2⁵ = 32 nên log₂(32) = 5.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-m12-e1",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Đạo hàm",
      "prompt": "Đạo hàm của hàm số y = x³ − 3x + 2 là?",
      "options": [
        "y' = x² − 3",
        "y' = 3x − 3",
        "y' = 3x² − 3",
        "y' = 3x² + 2"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "Áp dụng (xⁿ)' = n·xⁿ⁻¹ và (c)' = 0 ta được y' = 3x² − 3.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-m12-e2",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Nguyên hàm",
      "prompt": "Họ nguyên hàm của hàm số f(x) = 2x là?",
      "options": [
        "x + C",
        "2x² + C",
        "x² + C",
        "2 + C"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "Vì (x² + C)' = 2x nên ∫2x dx = x² + C.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-p10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "phys",
      "topic": "Chuyển động",
      "prompt": "Đổi tốc độ 72 km/h sang đơn vị m/s ta được?",
      "options": [
        "7,2 m/s",
        "25 m/s",
        "18 m/s",
        "20 m/s"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Chia cho 3,6: 72 / 3,6 = 20 m/s.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-p10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "phys",
      "topic": "Định luật Newton",
      "prompt": "Một vật khối lượng 2 kg chịu hợp lực 10 N. Gia tốc của vật là?",
      "options": [
        "20 m/s²",
        "0,2 m/s²",
        "8 m/s²",
        "5 m/s²"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "a = F / m = 10 / 2 = 5 m/s².",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-p11-e1",
      "type": "mcq",
      "grade": 11,
      "subject": "phys",
      "topic": "Điện học",
      "prompt": "Đặt hiệu điện thế U = 12 V vào điện trở R = 4 Ω. Cường độ dòng điện là?",
      "options": [
        "3 A",
        "0,33 A",
        "8 A",
        "48 A"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Theo định luật Ôm: I = U / R = 12 / 4 = 3 A.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-p11-e2",
      "type": "mcq",
      "grade": 11,
      "subject": "phys",
      "topic": "Sóng cơ",
      "prompt": "Sóng có tốc độ truyền v = 340 m/s và tần số f = 170 Hz có bước sóng λ bằng?",
      "options": [
        "0,5 m",
        "510 m",
        "2 m",
        "170 m"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "λ = v / f = 340 / 170 = 2 m.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-p12-e1",
      "type": "mcq",
      "grade": 12,
      "subject": "phys",
      "topic": "Nhiệt học",
      "prompt": "Nhiệt lượng cần để đun 1 kg nước (c = 4200 J/kg·K) tăng thêm 10°C là?",
      "options": [
        "4 200 J",
        "420 J",
        "42 000 J",
        "420 000 J"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "Q = m·c·Δt = 1 × 4200 × 10 = 42 000 J.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-c10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "chem",
      "topic": "Khối lượng mol",
      "prompt": "Khối lượng mol (M) của phân tử H₂SO₄ là bao nhiêu?",
      "options": [
        "64 g/mol",
        "98 g/mol",
        "49 g/mol",
        "96 g/mol"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "M(H₂SO₄) = 2×1 + 32 + 4×16 = 98 g/mol.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-c10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "chem",
      "topic": "Số mol",
      "prompt": "Số mol của 36 g nước (H₂O, M = 18 g/mol) là?",
      "options": [
        "2 mol",
        "1 mol",
        "0,5 mol",
        "3 mol"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "n = m / M = 36 / 18 = 2 mol.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-c10-e3",
      "type": "mcq",
      "grade": 10,
      "subject": "chem",
      "topic": "Axit – Bazơ",
      "prompt": "Giấy quỳ tím chuyển sang màu gì khi nhúng vào dung dịch axit (HCl, H₂SO₄)?",
      "options": [
        "Vàng",
        "Không đổi màu",
        "Đỏ",
        "Xanh"
      ],
      "answerIndex": 2,
      "points": 1,
      "explanation": "Môi trường axit (pH < 7) làm quỳ tím hóa đỏ.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 2
    },
    {
      "id": "q-c11-e1",
      "type": "mcq",
      "grade": 11,
      "subject": "chem",
      "topic": "Khí ở đkc",
      "prompt": "Ở điều kiện chuẩn (25°C, 1 bar), thể tích của 1 mol khí bất kì xấp xỉ là?",
      "options": [
        "25,0 lít",
        "22,4 lít",
        "12,4 lít",
        "24,79 lít"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Theo chương trình GDPT 2018 (đkc 25°C, 1 bar): V = 24,79 × n.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 11 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-c12-e1",
      "type": "mcq",
      "grade": 12,
      "subject": "chem",
      "topic": "Este – Lipit",
      "prompt": "Phản ứng thủy phân chất béo trong dung dịch kiềm (NaOH, KOH) gọi là phản ứng gì?",
      "options": [
        "Oxi hóa hoàn toàn",
        "Cộng hợp",
        "Trùng ngưng",
        "Xà phòng hóa"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Thủy phân este/chất béo trong môi trường kiềm tạo xà phòng nên gọi là phản ứng xà phòng hóa.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-b10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "bio",
      "topic": "Tế bào",
      "prompt": "Bào quan nào được ví là 'nhà máy năng lượng' (tạo ATP) của tế bào nhân thực?",
      "options": [
        "Bộ máy Golgi",
        "Ti thể",
        "Lưới nội chất",
        "Không bào"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "Ti thể thực hiện hô hấp hiếu khí tạo ra phần lớn ATP cho tế bào.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-b10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "bio",
      "topic": "Quang hợp",
      "prompt": "Quá trình quang hợp ở thực vật diễn ra chủ yếu tại bào quan nào?",
      "options": [
        "Ribôxôm",
        "Lục lạp",
        "Ti thể",
        "Nhân tế bào"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "Lục lạp chứa sắc tố diệp lục hấp thụ ánh sáng cho quang hợp.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-b12-e1",
      "type": "mcq",
      "grade": 12,
      "subject": "bio",
      "topic": "Di truyền học",
      "prompt": "Theo nguyên tắc bổ sung trong cấu trúc DNA, nuclêôtit loại A liên kết với loại nào?",
      "options": [
        "T",
        "U",
        "G",
        "C"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Trong DNA: A liên kết với T (2 liên kết hiđrô), G với C (3 liên kết hiđrô).",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-b12-e2",
      "type": "mcq",
      "grade": 12,
      "subject": "bio",
      "topic": "Sinh thái",
      "prompt": "Trong hệ sinh thái, mỗi bậc dinh dưỡng thường chỉ truyền khoảng bao nhiêu % năng lượng lên bậc cao hơn?",
      "options": [
        "90%",
        "50%",
        "70%",
        "10%"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Khoảng 90% năng lượng bị hao phí qua hô hấp, nhiệt... chỉ ~10% truyền lên bậc kế tiếp.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-h10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "hist",
      "topic": "Văn minh thế giới",
      "prompt": "Thành tựu toán học nổi bật nào do người Ấn Độ cổ đại sáng tạo ra?",
      "options": [
        "La bàn từ tính",
        "Hệ chữ số thập phân (có số 0)",
        "Bàn tính gỗ",
        "Máy hơi nước"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "Người Ấn Độ sáng tạo hệ 10 chữ số (gồm số 0), sau đó người Ả Rập truyền bá sang châu Âu.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-h10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "hist",
      "topic": "Văn minh Đại Việt",
      "prompt": "Trường đại học đầu tiên của Việt Nam (Quốc Tử Giám) được thành lập vào năm nào?",
      "options": [
        "1076",
        "1428",
        "1010",
        "1070"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Năm 1070 dựng Văn Miếu; năm 1076 mở Quốc Tử Giám dưới triều Lý.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-h10-e3",
      "type": "mcq",
      "grade": 10,
      "subject": "hist",
      "topic": "Văn minh cổ Việt Nam",
      "prompt": "Văn minh Phù Nam gắn liền với nền văn hóa khảo cổ nào?",
      "options": [
        "Văn hóa Đông Sơn",
        "Văn hóa Óc Eo",
        "Văn hóa Hòa Bình",
        "Văn hóa Sa Huỳnh"
      ],
      "answerIndex": 1,
      "points": 1,
      "explanation": "Đông Sơn → Văn Lang–Âu Lạc; Sa Huỳnh → Chăm-pa; Óc Eo → Phù Nam.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 1
    },
    {
      "id": "q-kt10-e1",
      "type": "mcq",
      "grade": 10,
      "subject": "gdktpl",
      "topic": "Các chủ thể kinh tế",
      "prompt": "Trong nền kinh tế, ngân hàng và sàn thương mại điện tử đóng vai trò là chủ thể nào?",
      "options": [
        "Chủ thể sản xuất",
        "Chủ thể Nhà nước",
        "Chủ thể tiêu dùng",
        "Chủ thể trung gian"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Chủ thể trung gian giúp kết nối người mua và người bán trên thị trường.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-kt10-e2",
      "type": "mcq",
      "grade": 10,
      "subject": "gdktpl",
      "topic": "Thuế",
      "prompt": "Thuế giá trị gia tăng (VAT) thuộc loại thuế nào?",
      "options": [
        "Thuế gián thu",
        "Tiền phạt hành chính",
        "Thuế trực thu",
        "Lệ phí giao thông"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "VAT được cộng vào giá bán hàng hóa/dịch vụ nên người tiêu dùng cuối cùng là người chịu thuế.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-kt10-e3",
      "type": "mcq",
      "grade": 10,
      "subject": "gdktpl",
      "topic": "Hiến pháp",
      "prompt": "Văn bản quy phạm pháp luật có hiệu lực pháp lí cao nhất ở Việt Nam là?",
      "options": [
        "Thông tư",
        "Nghị định",
        "Quyết định",
        "Hiến pháp"
      ],
      "answerIndex": 3,
      "points": 1,
      "explanation": "Hiến pháp 2013 là đạo luật cơ bản, mọi văn bản khác phải phù hợp với Hiến pháp.",
      "level": 1,
      "source": "Bám sát SGK KNTT Lớp 10 (GDPT 2018)",
      "answer": 3
    },
    {
      "id": "q-g12-e1",
      "type": "mcq",
      "grade": 12,
      "subject": "geo",
      "topic": "Vị trí địa lí",
      "prompt": "Việt Nam nằm ở múi giờ thứ mấy theo giờ quốc tế?",
      "options": [
        "Múi giờ thứ 7 (UTC+7)",
        "Múi giờ thứ 6 (UTC+6)",
        "Múi giờ thứ 8 (UTC+8)",
        "Múi giờ thứ 9 (UTC+9)"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Việt Nam thống nhất dùng múi giờ UTC+7 trên toàn quốc.",
      "level": 2,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-g12-e2",
      "type": "mcq",
      "grade": 12,
      "subject": "geo",
      "topic": "Khí hậu",
      "prompt": "Ranh giới tự nhiên chia miền khí hậu phía Bắc và phía Nam nước ta là dãy núi nào?",
      "options": [
        "Dãy Bạch Mã",
        "Dãy Hoàng Liên Sơn",
        "Dãy Hoành Sơn",
        "Dãy Trường Sơn Bắc"
      ],
      "answerIndex": 0,
      "points": 1,
      "explanation": "Dãy Bạch Mã (~16°B) ngăn ảnh hưởng gió mùa Đông Bắc tạo ranh giới khí hậu Bắc – Nam.",
      "level": 3,
      "source": "Bám sát SGK KNTT Lớp 12 (GDPT 2018)",
      "answer": 0
    },
    {
      "id": "q-mm-chem10-1",
      "type": "multi_mcq",
      "grade": 10,
      "subject": "chem",
      "level": 2,
      "topic": "Axit – Bazơ & Nhận biết",
      "source": "Bám sát SGK KNTT Hóa 10",
      "prompt": "Chọn TẤT CẢ các chất làm giấy quỳ tím chuyển sang màu ĐỎ (môi trường axit):",
      "options": [
        "Dung dịch HCl",
        "Dung dịch H₂SO₄ loãng",
        "Dung dịch NaOH",
        "Dung dịch Ba(OH)₂"
      ],
      "answerIndices": [
        0,
        1
      ],
      "points": 2,
      "explanation": "HCl và H₂SO₄ là các axit (pH < 7) làm quỳ tím hóa đỏ; NaOH và Ba(OH)₂ là bazơ làm quỳ tím hóa xanh."
    },
    {
      "id": "q-mm-phys10-1",
      "type": "multi_mcq",
      "grade": 10,
      "subject": "phys",
      "level": 2,
      "topic": "Đại lượng Vật lí",
      "source": "Bám sát SGK KNTT Vật lí 10",
      "prompt": "Chọn TẤT CẢ các đại lượng VECTƠ (có cả độ lớn và hướng):",
      "options": [
        "Vận tốc (v)",
        "Lực (F)",
        "Khối lượng (m)",
        "Gia tốc (a)"
      ],
      "answerIndices": [
        0,
        1,
        3
      ],
      "points": 2,
      "explanation": "Vận tốc, lực và gia tốc là đại lượng vectơ; khối lượng là đại lượng vô hướng."
    },
    {
      "id": "q-mm-tin10-1",
      "type": "multi_mcq",
      "grade": 10,
      "subject": "tin",
      "level": 2,
      "topic": "An toàn thông tin mạng",
      "source": "Bám sát SGK KNTT Tin học 10",
      "prompt": "Chọn TẤT CẢ các biện pháp giúp bảo vệ tài khoản trực tuyến an toàn:",
      "options": [
        "Bật xác thực 2 yếu tố (2FA)",
        "Dùng mật khẩu mạnh có chữ, số, kí tự đặc biệt",
        "Chia sẻ mã OTP cho người lạ qua tin nhắn",
        "Cập nhật phần mềm và hệ điều hành thường xuyên"
      ],
      "answerIndices": [
        0,
        1,
        3
      ],
      "points": 2,
      "explanation": "Tuyệt đối không bao giờ chia sẻ mã OTP; 2FA, mật khẩu mạnh và cập nhật hệ thống giúp chống xâm nhập."
    },
    {
      "id": "q-mm-bio10-1",
      "type": "multi_mcq",
      "grade": 10,
      "subject": "bio",
      "level": 3,
      "topic": "Cấu tạo tế bào thực vật",
      "source": "Bám sát SGK KNTT Sinh học 10",
      "prompt": "Chọn TẤT CẢ các thành phần CÓ ở tế bào thực vật nhưng KHÔNG có ở tế bào động vật:",
      "options": [
        "Thành tế bào bằng xenlulôzơ",
        "Lục lạp",
        "Màng sinh chất",
        "Không bào trung tâm lớn"
      ],
      "answerIndices": [
        0,
        1,
        3
      ],
      "points": 2,
      "explanation": "Cả tế bào động vật và thực vật đều có màng sinh chất; thành xenlulôzơ, lục lạp và không bào trung tâm lớn là đặc trưng của tế bào thực vật."
    },
    {
      "id": "q-mm-gdkt10-1",
      "type": "multi_mcq",
      "grade": 10,
      "subject": "gdktpl",
      "level": 2,
      "topic": "Ngân sách & Thuế",
      "source": "Bám sát SGK KNTT GDKT&PL 10 (2026)",
      "prompt": "Chọn TẤT CẢ các loại thuế thuộc nhóm THUẾ TRỰC THU:",
      "options": [
        "Thuế thu nhập cá nhân (TNCN)",
        "Thuế thu nhập doanh nghiệp (TNDN)",
        "Thuế giá trị gia tăng (VAT)",
        "Thuế tiêu thụ đặc biệt"
      ],
      "answerIndices": [
        0,
        1
      ],
      "points": 2,
      "explanation": "Thuế TNCN và TNDN đánh trực tiếp vào thu nhập (thuế trực thu); VAT và thuế tiêu thụ đặc biệt cộng vào giá bán (thuế gián thu)."
    },
    {
      "id": "q-mt-hist10-1",
      "type": "match",
      "grade": 10,
      "subject": "hist",
      "level": 2,
      "topic": "Văn minh cổ trên đất nước Việt Nam",
      "source": "Bám sát SGK KNTT Lịch sử 10 (2026)",
      "prompt": "Nối mỗi nền văn hóa khảo cổ (Cột A) với nền văn minh cổ tương ứng (Cột B):",
      "pairs": [
        {
          "left": "Văn hóa Đông Sơn (Bắc Bộ)",
          "right": "Văn minh Văn Lang – Âu Lạc"
        },
        {
          "left": "Văn hóa Sa Huỳnh (Miền Trung)",
          "right": "Văn minh Chăm-pa"
        },
        {
          "left": "Văn hóa Óc Eo (Nam Bộ)",
          "right": "Văn minh Phù Nam"
        }
      ],
      "points": 2,
      "explanation": "Bắc Bộ: Đông Sơn ↔ Văn Lang–Âu Lạc; Miền Trung: Sa Huỳnh ↔ Chăm-pa; Nam Bộ: Óc Eo ↔ Phù Nam."
    },
    {
      "id": "q-mt-phys11-1",
      "type": "match",
      "grade": 11,
      "subject": "phys",
      "level": 2,
      "topic": "Đơn vị đo lường Vật lí",
      "source": "Bám sát SGK KNTT Vật lí 11",
      "prompt": "Nối mỗi đại lượng Vật lí với đơn vị đo chuẩn SI tương ứng:",
      "pairs": [
        {
          "left": "Cường độ dòng điện (I)",
          "right": "Ampe (A)"
        },
        {
          "left": "Hiệu điện thế (U)",
          "right": "Vôn (V)"
        },
        {
          "left": "Điện trở (R)",
          "right": "Ôm (Ω)"
        },
        {
          "left": "Công suất điện (P)",
          "right": "Oát (W)"
        }
      ],
      "points": 2,
      "explanation": "I đo bằng Ampe (A), U đo bằng Vôn (V), R đo bằng Ôm (Ω), P đo bằng Oát (W)."
    },
    {
      "id": "q-mt-gdkt10-1",
      "type": "match",
      "grade": 10,
      "subject": "gdktpl",
      "level": 3,
      "topic": "Bộ máy nhà nước CHXHCN Việt Nam",
      "source": "Bám sát SGK KNTT GDKT&PL 10 (2026)",
      "prompt": "Nối mỗi cơ quan Nhà nước với quyền hạn chức năng chính:",
      "pairs": [
        {
          "left": "Quốc hội",
          "right": "Thực hiện quyền lập hiến, lập pháp"
        },
        {
          "left": "Chính phủ",
          "right": "Thực hiện quyền hành pháp"
        },
        {
          "left": "Tòa án nhân dân",
          "right": "Thực hiện quyền tư pháp (xét xử)"
        }
      ],
      "points": 2,
      "explanation": "Quốc hội lập pháp, Chính phủ hành pháp, Tòa án nhân dân xét xử (tư pháp)."
    },
    {
      "id": "q-mt-tin12-1",
      "type": "match",
      "grade": 12,
      "subject": "tin",
      "level": 2,
      "topic": "Thiết bị & Thành phần máy tính",
      "source": "Bám sát SGK KNTT Tin học 12",
      "prompt": "Nối mỗi thành phần phần cứng / mạng với chức năng đúng:",
      "pairs": [
        {
          "left": "CPU",
          "right": "Bộ xử lí trung tâm thực hiện tính toán"
        },
        {
          "left": "RAM",
          "right": "Bộ nhớ tạm, mất dữ liệu khi tắt nguồn"
        },
        {
          "left": "Router",
          "right": "Định tuyến gói tin giữa các mạng"
        },
        {
          "left": "HTML",
          "right": "Tạo cấu trúc nội dung trang web"
        }
      ],
      "points": 2,
      "explanation": "CPU xử lí, RAM lưu tạm, Router định tuyến mạng, HTML dựng khung trang web."
    },
    {
      "id": "q-mt-gdqp10-1",
      "type": "match",
      "grade": 10,
      "subject": "gdqp",
      "level": 1,
      "topic": "Số điện thoại khẩn cấp & Ngày truyền thống",
      "source": "Bám sát SGK KNTT GDQP-AN 10",
      "prompt": "Nối mỗi mốc / số khẩn cấp với ý nghĩa đúng:",
      "pairs": [
        {
          "left": "Số 113",
          "right": "Gọi Cảnh sát / Công an khẩn cấp"
        },
        {
          "left": "Số 114",
          "right": "Gọi Cứu hỏa & Cứu nạn cứu hộ"
        },
        {
          "left": "Số 115",
          "right": "Gọi Cấp cứu y tế"
        },
        {
          "left": "Ngày 22/12/1944",
          "right": "Ngày thành lập QĐND Việt Nam"
        }
      ],
      "points": 2,
      "explanation": "Ghi nhớ nhanh: 113 Công an, 114 Cứu hỏa, 115 Cấp cứu, 22/12/1944 thành lập QĐND Việt Nam."
    },
    {
      "id": "q-ord-hist10-1",
      "type": "order",
      "grade": 10,
      "subject": "hist",
      "level": 3,
      "topic": "Các cuộc Cách mạng công nghiệp",
      "source": "Bám sát SGK KNTT Lịch sử 10 (2026)",
      "prompt": "Sắp xếp 4 cuộc Cách mạng công nghiệp theo ĐÚNG trình tự thời gian từ sớm đến muộn (1 → 4):",
      "correctOrder": [
        "CMCN lần 1: Cơ khí hóa bằng máy hơi nước (cuối TK XVIII)",
        "CMCN lần 2: Điện khí hóa & dây chuyền hàng loạt (cuối TK XIX)",
        "CMCN lần 3: Tự động hóa, máy tính & Internet (giữa TK XX)",
        "CMCN lần 4: Trí tuệ nhân tạo AI, IoT & Dữ liệu lớn (TK XXI)"
      ],
      "points": 2,
      "explanation": "Trình tự lịch sử: Hơi nước (1) → Điện năng (2) → Máy tính & Internet (3) → AI & IoT (4)."
    },
    {
      "id": "q-ord-gdkt10-1",
      "type": "order",
      "grade": 10,
      "subject": "gdktpl",
      "level": 3,
      "topic": "Hệ thống văn bản quy phạm pháp luật",
      "source": "Bám sát SGK KNTT GDKT&PL 10 (2026)",
      "prompt": "Sắp xếp các văn bản quy phạm pháp luật theo thứ bậc hiệu lực GIẢM DẦN (từ cao nhất → thấp hơn):",
      "correctOrder": [
        "Hiến pháp (do Quốc hội ban hành)",
        "Luật / Bộ luật (do Quốc hội ban hành)",
        "Nghị định (do Chính phủ ban hành)",
        "Thông tư (do Bộ trưởng ban hành)"
      ],
      "points": 2,
      "explanation": "Thứ bậc hiệu lực pháp lí chuẩn: Hiến pháp > Luật/Bộ luật > Nghị định > Thông tư."
    },
    {
      "id": "q-ord-bio10-1",
      "type": "order",
      "grade": 10,
      "subject": "bio",
      "level": 3,
      "topic": "Phân bào Nguyên phân",
      "source": "Bám sát SGK KNTT Sinh học 10",
      "prompt": "Sắp xếp các kì của quá trình Nguyên phân theo ĐÚNG trình tự diễn ra:",
      "correctOrder": [
        "Kì đầu (NST co xoắn, màng nhân tiêu biến)",
        "Kì giữa (NST kép xếp 1 hàng trên mặt phẳng xích đạo)",
        "Kì sau (Các crômatit tách nhau về 2 cực tế bào)",
        "Kì cuối (Tạo 2 nhân mới và phân chia tế bào chất)"
      ],
      "points": 2,
      "explanation": "Trình tự nguyên phân chuẩn: Kì đầu → Kì giữa → Kì sau → Kì cuối."
    },
    {
      "id": "q-ord-gdqp12-1",
      "type": "order",
      "grade": 12,
      "subject": "gdqp",
      "level": 2,
      "topic": "Kĩ thuật bắn súng tiểu liên AK",
      "source": "Bám sát SGK KNTT GDQP-AN 12",
      "prompt": "Sắp xếp thứ tự các bước thực hiện động tác bắn súng tiểu liên AK chuẩn xác:",
      "correctOrder": [
        "Nằm chuẩn bị đúng tư thế có bệ tì",
        "Lấy đường ngắm cơ bản và đường ngắm đúng vào mục tiêu",
        "Nín thở tự nhiên để giữ súng ổn định",
        "Bóp cò êm đều từ từ theo trục nòng súng"
      ],
      "points": 2,
      "explanation": "Thứ tự chuẩn: Tư thế nằm → Lấy đường ngắm đúng → Nín thở → Bóp cò êm đều."
    },
    {
      "id": "q-ch-math12-1",
      "type": "fill",
      "grade": 12,
      "subject": "math",
      "level": 4,
      "topic": "Cực trị hàm số (Vận dụng cao)",
      "source": "Bám sát SGK KNTT Toán 12",
      "prompt": "Cho hàm số y = x³ − 3x² + 2. Giá trị cực tiểu của hàm số bằng bao nhiêu? (Chỉ nhập số)",
      "acceptedAnswers": [
        "-2",
        "−2"
      ],
      "points": 2,
      "explanation": "y' = 3x² − 6x = 0 ⇔ x = 0 hoặc x = 2. Xét dấu y': đạt cực đại tại x = 0 (y = 2), đạt cực tiểu tại x = 2 ⇒ y_CT = 8 − 12 + 2 = −2."
    },
    {
      "id": "q-ch-chem11-1",
      "type": "fill",
      "grade": 11,
      "subject": "chem",
      "level": 4,
      "topic": "Tính toán theo phương trình hóa học",
      "source": "Bám sát SGK KNTT Hóa 11",
      "prompt": "Cho 6,5 gam Zn (M = 65) tác dụng hoàn toàn với dung dịch HCl dư: Zn + 2HCl → ZnCl₂ + H₂↑. Tính thể tích khí H₂ thu được ở đkc (24,79 L/mol, làm tròn 3 chữ số thập phân)?",
      "acceptedAnswers": [
        "2.479",
        "2,479"
      ],
      "points": 2,
      "explanation": "n(Zn) = 6,5 / 65 = 0,1 mol ⇒ n(H₂) = 0,1 mol ⇒ V(H₂) = 0,1 × 24,79 = 2,479 lít."
    },
    {
      "id": "q-ch-phys12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "phys",
      "level": 5,
      "topic": "Thử thách Dao động & Bảo toàn năng lượng",
      "source": "Bám sát SGK KNTT Vật lí 12",
      "prompt": "Một con lắc đơn dao động điều hòa với chu kì T = 2 s. Nếu tăng chiều dài dây treo lên gấp 4 lần (tại cùng một nơi) thì chu kì mới bằng bao nhiêu?",
      "options": [
        "2√2 s",
        "1 s",
        "8 s",
        "4 s"
      ],
      "answerIndex": 3,
      "points": 2,
      "explanation": "Chu kì T = 2π√(l/g) tỉ lệ thuận với √l. Khi l tăng 4 lần thì √l tăng 2 lần ⇒ T' = 2T = 4 s.",
      "answer": 3
    },
    {
      "id": "q-es-gdkt10-1",
      "type": "essay",
      "grade": 10,
      "subject": "gdktpl",
      "level": 4,
      "topic": "Phân tích tình huống Tài chính cá nhân",
      "source": "Bám sát SGK KNTT GDKT&PL 10 (2026)",
      "prompt": "Tình huống: Minh là học sinh lớp 10, mỗi tháng có 600.000đ tiền tiết kiệm nhưng muốn mua chiếc tai nghe 1.800.000đ và đang định vay qua app lãi suất cao. Hãy phân tích rủi ro và lập kế hoạch tài chính an toàn giúp Minh.",
      "rubric": [
        {
          "label": "Chỉ rõ rủi ro vay app lãi suất cao / tín dụng đen",
          "keywords": [
            "lãi",
            "rủi ro",
            "tín dụng đen",
            "nợ",
            "không nên vay",
            "mất khả năng"
          ]
        },
        {
          "label": "Đề xuất kế hoạch tiết kiệm theo tháng (khoảng 3 tháng)",
          "keywords": [
            "tiết kiệm",
            "3 tháng",
            "mục tiêu",
            "kế hoạch",
            "dành dụm"
          ]
        },
        {
          "label": "Nhắc nguyên tắc cân đối chi tiêu thiết yếu / dự phòng",
          "keywords": [
            "thiết yếu",
            "chi tiêu",
            "dự phòng",
            "50",
            "20",
            "cân đối"
          ]
        }
      ],
      "points": 3,
      "explanation": "Câu phân tích tình huống thực tế đánh giá khả năng nhận diện rủi ro tín dụng và lập kế hoạch tài chính cá nhân.",
      "sampleAnswer": "1. Rủi ro: Vay qua app không chính thống có lãi suất cắt cổ, dễ rơi vào bẫy tín dụng đen và mất khả năng chi trả vì Minh chưa có thu nhập ổn định.\n2. Giải pháp: Lập kế hoạch tiết kiệm trong 3 tháng (600.000đ × 3 = 1.800.000đ), hoặc dành 450.000đ/tháng trong 4 tháng để vẫn giữ quỹ dự phòng 150.000đ/tháng cho chi tiêu thiết yếu."
    },
    {
      "id": "q-es-geo12-1",
      "type": "essay",
      "grade": 12,
      "subject": "geo",
      "level": 5,
      "topic": "Vận dụng thực tế Phát triển bền vững ĐBSCL",
      "source": "Bám sát SGK KNTT Địa lí 12 (2026)",
      "prompt": "Phân tích 2 thách thức lớn nhất về tự nhiên hiện nay đối với nông nghiệp Đồng bằng sông Cửu Long và đề xuất giải pháp thích ứng bền vững.",
      "rubric": [
        {
          "label": "Nêu đúng thách thức biến đổi khí hậu / nước biển dâng / xâm nhập mặn",
          "keywords": [
            "xâm nhập mặn",
            "biến đổi khí hậu",
            "nước biển dâng",
            "hạn hán",
            "thiếu nước ngọt"
          ]
        },
        {
          "label": "Đề xuất giải pháp chuyển đổi cơ cấu cây trồng / thủy sản thích ứng",
          "keywords": [
            "chuyển đổi",
            "chịu mặn",
            "thủy sản",
            "tôm",
            "công nghệ",
            "thích ứng"
          ]
        },
        {
          "label": "Nêu giải pháp công trình thủy lợi / giữ nước ngọt / bảo vệ rừng ngập mặn",
          "keywords": [
            "thủy lợi",
            "trữ nước",
            "rừng ngập mặn",
            "bền vững",
            "đê"
          ]
        }
      ],
      "points": 3,
      "explanation": "Kiến thức trọng tâm Địa lí 12 về vùng kinh tế trọng điểm nông nghiệp ĐBSCL gắn với thích ứng biến đổi khí hậu.",
      "sampleAnswer": "1. Thách thức chính: Xâm nhập mặn sâu vào mùa khô kết hợp thiếu nước ngọt thượng nguồn; biến đổi khí hậu, nước biển dâng và sụt lún đất.\n2. Giải pháp bền vững: Chuyển đổi giống lúa chịu mặn – mô hình lúa–tôm linh hoạt; xây dựng hệ thống cống ngăn mặn – trữ ngọt; trồng và bảo vệ rừng ngập mặn ven biển."
    },
    {
      "id": "q-ch-tin12-1",
      "type": "fill",
      "grade": 12,
      "subject": "tin",
      "level": 5,
      "topic": "Thử thách Biểu diễn nhị phân & Thuật toán",
      "source": "Bám sát SGK KNTT Tin học 12",
      "prompt": "Chuyển số thập phân 45 sang hệ nhị phân (viết liền các chữ số 0 và 1):",
      "acceptedAnswers": [
        "101101"
      ],
      "points": 2,
      "explanation": "45 = 32 + 8 + 4 + 1 = 2⁵ + 2³ + 2² + 2⁰ ⇒ 101101₂."
    },
    {
      "id": "q-lit10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "lit",
      "topic": "Thần thoại & Sử thi",
      "prompt": "Nhân vật trung tâm trong sử thi 'Đăm Săn' (dân tộc Ê-đê) tiêu biểu cho phẩm chất nào?",
      "options": [
        "Người ẩn sĩ xa lánh cuộc đời",
        "Thương nhân giàu có thời phong kiến",
        "Nhà bác học nghiên cứu thiên văn",
        "Người anh hùng cộng đồng giàu khát vọng, trọng danh dự và sức mạnh tập thể"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 1,
      "source": "SGK Ngữ văn 10 (GDPT 2018)",
      "explanation": "Đăm Săn là hình tượng người anh hùng sử thi đại diện cho sức mạnh, khát vọng chinh phục và danh dự của cộng đồng buôn làng Tây Nguyên."
    },
    {
      "id": "q-lit10-2",
      "type": "mcq",
      "grade": 10,
      "subject": "lit",
      "topic": "Thơ Đường luật",
      "prompt": "Thể thơ thất ngôn bát cú Đường luật có đặc điểm niêm luật nào sau đây?",
      "options": [
        "8 câu, mỗi câu 7 chữ, gieo vần chân ở cuối các câu 1, 2, 4, 6, 8 và đối ở cặp câu 3–4, 5–6",
        "4 câu, mỗi câu 5 chữ, không cần đối",
        "Tự do số chữ, không gieo vần",
        "6 câu luân phiên 6 chữ và 8 chữ"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 2,
      "source": "SGK Ngữ văn 10 (GDPT 2018)",
      "explanation": "Thất ngôn bát cú Đường luật gồm 8 câu 7 chữ, đối chuẩn ở hai cặp Thực (3–4) và Luận (5–6), gieo vần ở các câu 1, 2, 4, 6, 8."
    },
    {
      "id": "q-lit11-1",
      "type": "mcq",
      "grade": 11,
      "subject": "lit",
      "topic": "Truyện thơ Nôm",
      "prompt": "Tác phẩm 'Truyện Kiều' của Nguyễn Du được viết bằng thể thơ nào?",
      "options": [
        "Lục bát",
        "Ngũ ngôn",
        "Song thất lục bát",
        "Thất ngôn tứ tuyệt"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 1,
      "source": "SGK Ngữ văn 11 (GDPT 2018)",
      "explanation": "Truyện Kiều gồm 3.254 câu thơ lục bát (6–8) bằng chữ Nôm."
    },
    {
      "id": "q-lit11-2",
      "type": "mcq",
      "grade": 11,
      "subject": "lit",
      "topic": "Truyện ngắn hiện đại",
      "prompt": "Trong truyện ngắn 'Chí Phèo' của Nam Cao, chi tiết bát cháo hành của Thị Nở có ý nghĩa nổi bật nào?",
      "options": [
        "Thể hiện sự giàu sang của nhân vật",
        "Đánh thức phần nhân tính và khát khao được làm người lương thiện trong Chí Phèo",
        "Khởi đầu cho âm mưu trả thù Bá Kiến",
        "Chỉ là món ăn bình thường không mang ý nghĩa nghệ thuật"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 2,
      "source": "SGK Ngữ văn 11 (GDPT 2018)",
      "explanation": "Bát cháo hành là biểu tượng tình người mộc mạc, lần đầu tiên Chí Phèo được chăm sóc vô tư, khơi dậy bản chất lương thiện."
    },
    {
      "id": "q-lit12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "lit",
      "topic": "Nghị luận & Tác phẩm 12",
      "prompt": "Tác phẩm 'Tuyên ngôn Độc lập' (2/9/1945) của Hồ Chí Minh mở đầu bằng việc trích dẫn hai bản tuyên ngôn nào?",
      "options": [
        "Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Pháp (1791)",
        "Tuyên ngôn của Cách mạng tháng Mười Nga và Hiến pháp 1946",
        "Hiến chương Liên Hợp Quốc và Công ước Geneva",
        "Bình Ngô đại cáo và Nam quốc sơn hà"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử THPT • Ngữ văn 12",
      "explanation": "Hồ Chí Minh trích dẫn Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền & Dân quyền Pháp (1791) làm cơ sở pháp lí vững chắc."
    },
    {
      "id": "q-lit12-2",
      "type": "true_false",
      "grade": 12,
      "subject": "lit",
      "topic": "Kĩ năng đọc hiểu THPT",
      "prompt": "Xét các nhận định về biện pháp tu từ trong Tiếng Việt:",
      "statements": [
        {
          "text": "Ẩn dụ là gọi tên sự vật, hiện tượng này bằng tên sự vật, hiện tượng khác có nét tương đồng.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Hoán dụ dựa trên quan hệ tương cận (gần gũi) giữa hai đối tượng.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Điệp ngữ là việc chỉ dùng mỗi từ đúng một lần trong cả đoạn văn.",
          "answer": false,
          "correct": false
        },
        {
          "text": "Nhân hóa là gán thuộc tính, hành động của con người cho vật vô tri hoặc loài vật.",
          "answer": true,
          "correct": true
        }
      ],
      "points": 1,
      "level": 2,
      "source": "Đề thi thử THPT • Ngữ văn 12",
      "explanation": "Ẩn dụ dựa trên tương đồng, hoán dụ dựa trên tương cận, nhân hóa thổi hồn người vào vật; còn điệp ngữ là lặp lại từ ngữ để nhấn mạnh."
    },
    {
      "id": "q-eng10-1",
      "type": "mcq",
      "grade": 10,
      "subject": "eng",
      "topic": "Tenses (Các thì)",
      "prompt": "Choose the correct answer: 'While I ______ dinner last night, the phone suddenly rang.'",
      "options": [
        "cooked",
        "was cooking",
        "have cooked",
        "am cooking"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "SGK Tiếng Anh 10 (Global Success)",
      "explanation": "Hành động đang diễn ra trong quá khứ (Past Continuous: was cooking) bị hành động khác xen vào (Past Simple: rang)."
    },
    {
      "id": "q-eng10-2",
      "type": "mcq",
      "grade": 10,
      "subject": "eng",
      "topic": "Passive Voice",
      "prompt": "Choose the correct passive sentence: 'People speak English all over the world.'",
      "options": [
        "English was spoken all over the world.",
        "English has spoken all over the world.",
        "English is speaking all over the world.",
        "English is spoken all over the world."
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 2,
      "source": "SGK Tiếng Anh 10",
      "explanation": "Bị động hiện tại đơn: S + am/is/are + V3/ed → English is spoken all over the world."
    },
    {
      "id": "q-eng11-1",
      "type": "mcq",
      "grade": 11,
      "subject": "eng",
      "topic": "Modal Verbs",
      "prompt": "Choose the best option: 'Students ______ wear helmets when riding electric motorbikes.'",
      "options": [
        "could have",
        "needn't",
        "might",
        "must"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 1,
      "source": "SGK Tiếng Anh 11",
      "explanation": "'must' diễn tả nghĩa vụ bắt buộc theo quy định an toàn giao thông."
    },
    {
      "id": "q-eng11-2",
      "type": "mcq",
      "grade": 11,
      "subject": "eng",
      "topic": "Participle Clauses",
      "prompt": "Choose the correct option: '______ by the heavy rain, the match was postponed.'",
      "options": [
        "Affecting",
        "Affect",
        "To affect",
        "Affected"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 3,
      "source": "SGK Tiếng Anh 11",
      "explanation": "Rút gọn mệnh đề trạng ngữ mang nghĩa bị động dùng quá khứ phân từ (V3/ed): Affected."
    },
    {
      "id": "q-eng12-1",
      "type": "mcq",
      "grade": 12,
      "subject": "eng",
      "topic": "Conditional Sentences",
      "prompt": "Choose the correct answer: 'If she had studied harder, she ______ the scholarship.'",
      "options": [
        "would win",
        "will win",
        "won",
        "would have won"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử THPT • Tiếng Anh 12",
      "explanation": "Câu điều kiện loại 3 (trái với quá khứ): If + S + had + V3/ed, S + would have + V3/ed."
    },
    {
      "id": "q-eng12-2",
      "type": "true_false",
      "grade": 12,
      "subject": "eng",
      "topic": "Grammar Check THPT",
      "prompt": "Determine whether each English grammar statement is True (Đúng) or False (Sai):",
      "statements": [
        {
          "text": "'Since' is used with a specific point in time (e.g., since 2020).",
          "answer": true,
          "correct": true
        },
        {
          "text": "'Despite' is followed directly by a clause (Subject + Verb).",
          "answer": false,
          "correct": false
        },
        {
          "text": "In reported speech, 'now' usually changes to 'then'.",
          "answer": true,
          "correct": true
        },
        {
          "text": "'The more you practice, the better you become' is a double comparative.",
          "answer": true,
          "correct": true
        }
      ],
      "points": 1,
      "level": 2,
      "source": "Đề thi thử THPT • Tiếng Anh 12",
      "explanation": "'Despite' đi với danh từ/V-ing (không đi trực tiếp với mệnh đề S+V); các mệnh đề còn lại đều đúng."
    },
    {
      "id": "q-thpt-m1",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Khảo sát hàm số",
      "prompt": "Cho hàm số y = x³ − 3x² + 2. Điểm cực tiểu của hàm số là:",
      "options": [
        "x = -1",
        "x = 2",
        "x = 1",
        "x = 0"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "y' = 3x² - 6x = 0 ⇔ x = 0 hoặc x = 2. y''(2) = 6 > 0 nên x = 2 là điểm cực tiểu."
    },
    {
      "id": "q-thpt-m2",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Tích phân",
      "prompt": "Giá trị của tích phân ∫₀² 3x² dx bằng:",
      "options": [
        "4",
        "8",
        "6",
        "12"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "Nguyên hàm của 3x² là x³. Thế cận từ 0 đến 2: 2³ - 0³ = 8."
    },
    {
      "id": "q-thpt-m3",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Hình học Oxyz",
      "prompt": "Trong không gian Oxyz, vectơ pháp tuyến của mặt phẳng 2x − y + 3z − 5 = 0 là:",
      "options": [
        "(2; -1; 3)",
        "(2; 1; 3)",
        "(-1; 3; -5)",
        "(2; -1; -5)"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến n = (A; B; C) = (2; -1; 3)."
    },
    {
      "id": "q-thpt-m4",
      "type": "mcq",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Xác suất có điều kiện",
      "prompt": "Gieo một con xúc xắc cân đối đồng chất một lần. Xác suất để xuất hiện mặt có số chấm chẵn là:",
      "options": [
        "0,33",
        "0,67",
        "0,5",
        "0,25"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "Các mặt chẵn là {2, 4, 6} (3 kết quả) trên tổng 6 mặt ⇒ P = 3/6 = 0,5."
    },
    {
      "id": "q-thpt-m5",
      "type": "true_false",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Hàm số (Phần II)",
      "prompt": "Cho hàm số f(x) = x² − 4x + 3. Xét tính Đúng/Sai của các khẳng định sau:",
      "statements": [
        {
          "text": "Đạo hàm của hàm số là f'(x) = 2x - 4.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Hàm số nghịch biến trên khoảng (2; +∞).",
          "answer": false,
          "correct": false
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số trên ℝ bằng -1.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Đồ thị hàm số cắt trục hoành tại hai điểm phân biệt x = 1 và x = 3.",
          "answer": true,
          "correct": true
        }
      ],
      "points": 1,
      "level": 3,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "f'(x) = 2x - 4 > 0 khi x > 2 nên hàm đồng biến trên (2; +∞), đạt GTNN = f(2) = -1 và có nghiệm x = 1, x = 3."
    },
    {
      "id": "q-thpt-m6",
      "type": "fill",
      "grade": 12,
      "subject": "math",
      "topic": "Thi thử THPT • Trả lời ngắn (Phần III)",
      "prompt": "(Phần III - Trả lời ngắn) Tính giá trị của log₃(81) + log₂(8).",
      "acceptedAnswers": [
        "7"
      ],
      "numericTolerance": 0.01,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Toán",
      "explanation": "log₃(81) = 4 và log₂(8) = 3 ⇒ 4 + 3 = 7."
    },
    {
      "id": "q-thpt-p1",
      "type": "mcq",
      "grade": 12,
      "subject": "phys",
      "topic": "Thi thử THPT • Vật lí nhiệt",
      "prompt": "Trong hệ SI, đơn vị đo nhiệt dung riêng của một chất là:",
      "options": [
        "J/K",
        "J/kg",
        "J/(kg·K)",
        "W/(m·K)"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Vật lí",
      "explanation": "Từ Q = m·c·ΔT ⇒ c = Q/(m·ΔT), đơn vị là J/(kg·K)."
    },
    {
      "id": "q-thpt-p2",
      "type": "mcq",
      "grade": 12,
      "subject": "phys",
      "topic": "Thi thử THPT • Khí lí tưởng",
      "prompt": "Trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, khi thể tích giảm 2 lần thì áp suất của khí:",
      "options": [
        "Không đổi",
        "Tăng 2 lần",
        "Tăng 4 lần",
        "Giảm 2 lần"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Vật lí",
      "explanation": "Theo định luật Boyle: p·V = hằng số ⇒ p tỉ lệ nghịch với V."
    },
    {
      "id": "q-thpt-p3",
      "type": "mcq",
      "grade": 12,
      "subject": "phys",
      "topic": "Thi thử THPT • Vật lí hạt nhân",
      "prompt": "Hạt nhân ²³⁵₉₂U có số neutron (nơtron) bằng bao nhiêu?",
      "options": [
        "235",
        "92",
        "143",
        "327"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Vật lí",
      "explanation": "Số neutron N = A - Z = 235 - 92 = 143."
    },
    {
      "id": "q-thpt-p4",
      "type": "true_false",
      "grade": 12,
      "subject": "phys",
      "topic": "Thi thử THPT • Từ trường (Phần II)",
      "prompt": "Xét các phát biểu về từ trường và cảm ứng điện từ:",
      "statements": [
        {
          "text": "Đường sức từ bên ngoài nam châm đi ra từ cực Bắc (N) và đi vào cực Nam (S).",
          "answer": true,
          "correct": true
        },
        {
          "text": "Đơn vị đo cảm ứng từ B trong hệ SI là Tesla (T).",
          "answer": true,
          "correct": true
        },
        {
          "text": "Dòng điện cảm ứng xuất hiện ngay cả khi từ thông qua mạch kín hoàn toàn không đổi.",
          "answer": false,
          "correct": false
        },
        {
          "text": "Suất điện động cảm ứng tỉ lệ thuận với tốc độ biến thiên của từ thông.",
          "answer": true,
          "correct": true
        }
      ],
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Vật lí",
      "explanation": "Dòng điện cảm ứng chỉ xuất hiện khi từ thông qua mạch kín biến thiên (định luật Faraday)."
    },
    {
      "id": "q-thpt-p5",
      "type": "fill",
      "grade": 12,
      "subject": "phys",
      "topic": "Thi thử THPT • Trả lời ngắn (Phần III)",
      "prompt": "(Phần III - Trả lời ngắn) Đun nóng 2 kg nước (c = 4200 J/kg·K) tăng thêm 10 °C. Nhiệt lượng cần cung cấp bằng bao nhiêu kJ?",
      "acceptedAnswers": [
        "84",
        "84 kJ"
      ],
      "numericTolerance": 0.1,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Vật lí",
      "explanation": "Q = m·c·ΔT = 2 × 4200 × 10 = 84 000 J = 84 kJ."
    },
    {
      "id": "q-thpt-c1",
      "type": "mcq",
      "grade": 12,
      "subject": "chem",
      "topic": "Thi thử THPT • Ester - Lipid",
      "prompt": "Công thức cấu tạo thu gọn của ethyl acetate là:",
      "options": [
        "HCOOC₂H₅",
        "CH₃COOC₂H₅",
        "C₂H₅COOCH₃",
        "CH₃COOCH₃"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Hóa học",
      "explanation": "Ethyl acetate tạo từ acetic acid (CH₃COOH) và ethanol (C₂H₅OH) ⇒ CH₃COOC₂H₅."
    },
    {
      "id": "q-thpt-c2",
      "type": "mcq",
      "grade": 12,
      "subject": "chem",
      "topic": "Thi thử THPT • Carbohydrate",
      "prompt": "Chất nào sau đây thuộc loại disaccharide?",
      "options": [
        "Glucose (C₆H₁₂O₆)",
        "Saccharose (C₁₂H₂₂O₁₁)",
        "Cellulose",
        "Tinh bột"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Hóa học",
      "explanation": "Saccharose (đường mía) là disaccharide cấu tạo từ 1 gốc α-glucose và 1 gốc β-fructose."
    },
    {
      "id": "q-thpt-c3",
      "type": "mcq",
      "grade": 12,
      "subject": "chem",
      "topic": "Thi thử THPT • Đại cương Kim loại",
      "prompt": "Trong các kim loại sau: Fe, Cu, Ag, Zn — kim loại nào KHÔNG phản ứng được với dung dịch HCl loãng?",
      "options": [
        "Fe và Zn",
        "Cu và Ag",
        "Zn và Cu",
        "Chỉ có Ag"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Hóa học",
      "explanation": "Cu và Ag đứng sau H trong dãy hoạt động hóa học nên không đẩy được H₂ khỏi dung dịch HCl."
    },
    {
      "id": "q-thpt-c4",
      "type": "true_false",
      "grade": 12,
      "subject": "chem",
      "topic": "Thi thử THPT • Pin điện & Điện phân (Phần II)",
      "prompt": "Xét các phát biểu về ăn mòn kim loại và điện phân:",
      "statements": [
        {
          "text": "Kim loại đứng trước H trong dãy thế điện cực chuẩn đẩy được H₂ ra khỏi dung dịch HCl.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Để bảo vệ vỏ tàu biển bằng thép, người ta thường gắn các tấm kẽm (Zn) vào phần chìm dưới nước.",
          "answer": true,
          "correct": true
        },
        {
          "text": "Cho đinh sắt (Fe) vào dung dịch CuSO₄ thì không có hiện tượng gì xảy ra.",
          "answer": false,
          "correct": false
        },
        {
          "text": "Ở cathode (cực âm) của bình điện phân luôn xảy ra quá trình khử.",
          "answer": true,
          "correct": true
        }
      ],
      "points": 1,
      "level": 3,
      "source": "Đề thi thử Tốt nghiệp THPT • Hóa học",
      "explanation": "Fe đứng trước Cu nên đẩy được Cu ra khỏi CuSO₄ (đồng màu đỏ bám lên đinh sắt)."
    },
    {
      "id": "q-thpt-c5",
      "type": "fill",
      "grade": 12,
      "subject": "chem",
      "topic": "Thi thử THPT • Trả lời ngắn (Phần III)",
      "prompt": "(Phần III - Trả lời ngắn) Cho 6,5 gam Zn (M = 65) tác dụng hoàn toàn với dung dịch HCl dư. Số mol khí H₂ thu được là bao nhiêu?",
      "acceptedAnswers": [
        "0.1",
        "0,1"
      ],
      "numericTolerance": 0.005,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • Hóa học",
      "explanation": "n(Zn) = 6,5 / 65 = 0,1 mol. Zn + 2HCl → ZnCl₂ + H₂↑ ⇒ n(H₂) = 0,1 mol."
    },
    {
      "id": "q-thpt-b1",
      "type": "mcq",
      "grade": 12,
      "subject": "bio",
      "topic": "Thi thử THPT • Di truyền học",
      "prompt": "Trong quá trình nhân đôi DNA, enzyme nào có vai trò tổng hợp mạch DNA mới theo chiều 5' → 3'?",
      "options": [
        "Restrictase",
        "RNA polymerase",
        "Amylase",
        "DNA polymerase"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Sinh học",
      "explanation": "DNA polymerase lắp ráp các nucleotide tự do theo nguyên tắc bổ sung theo chiều 5' → 3'."
    },
    {
      "id": "q-thpt-b2",
      "type": "mcq",
      "grade": 12,
      "subject": "bio",
      "topic": "Thi thử THPT • Sinh thái học",
      "prompt": "Mối quan hệ giữa vi khuẩn cố định đạm Rhizobium và rễ cây họ Đậu là quan hệ:",
      "options": [
        "Kí sinh",
        "Cộng sinh",
        "Ức chế - cảm nhiễm",
        "Cạnh tranh"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Sinh học",
      "explanation": "Cả hai loài đều có lợi và gắn bó chặt chẽ (cộng sinh)."
    },
    {
      "id": "q-thpt-h1",
      "type": "mcq",
      "grade": 12,
      "subject": "hist",
      "topic": "Thi thử THPT • Lịch sử 12",
      "prompt": "Tổ chức Liên Hợp Quốc (UN) chính thức được thành lập vào năm nào?",
      "options": [
        "1954",
        "1945",
        "1941",
        "1967"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Lịch sử 12",
      "explanation": "Hiến chương Liên Hợp Quốc chính thức có hiệu lực ngày 24/10/1945."
    },
    {
      "id": "q-thpt-h2",
      "type": "mcq",
      "grade": 12,
      "subject": "hist",
      "topic": "Thi thử THPT • Lịch sử Việt Nam",
      "prompt": "Chiến thắng Điện Biên Phủ 'lừng lẫy năm châu, chấn động địa cầu' kết thúc thắng lợi vào ngày nào?",
      "options": [
        "19/08/1945",
        "02/09/1945",
        "07/05/1954",
        "30/04/1975"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Lịch sử 12",
      "explanation": "Chiều 07/05/1954, quân ta bắt sống tướng De Castries, kết thúc toàn thắng chiến dịch Điện Biên Phủ."
    },
    {
      "id": "q-thpt-h3",
      "type": "mcq",
      "grade": 11,
      "subject": "hist",
      "topic": "Lịch sử 11",
      "prompt": "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập năm 1967 tại thủ đô nước nào?",
      "options": [
        "Hà Nội (Việt Nam)",
        "Singapore",
        "Jakarta (Indonesia)",
        "Băng Cốc (Thái Lan)"
      ],
      "answerIndex": 3,
      "answer": 3,
      "points": 1,
      "level": 1,
      "source": "SGK Lịch sử 11 (GDPT 2018)",
      "explanation": "ASEAN được thành lập ngày 08/08/1967 tại Băng Cốc (Thái Lan) với 5 nước sáng lập."
    },
    {
      "id": "q-thpt-g1",
      "type": "mcq",
      "grade": 12,
      "subject": "geo",
      "topic": "Thi thử THPT • Địa lí 12",
      "prompt": "Nước ta có đường bờ biển dài khoảng 3.260 km trải dài từ tỉnh nào đến tỉnh nào?",
      "options": [
        "Từ Lạng Sơn đến Cà Mau",
        "Từ Thanh Hóa đến Bình Thuận",
        "Từ Quảng Ninh đến An Giang",
        "Từ Hải Phòng đến Bà Rịa - Vũng Tàu"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Địa lí 12",
      "explanation": "Đường bờ biển Việt Nam hình chữ S dài 3.260 km từ Móng Cái (Quảng Ninh) đến Hà Tiên (Kiên Giang)."
    },
    {
      "id": "q-thpt-g2",
      "type": "mcq",
      "grade": 10,
      "subject": "geo",
      "topic": "Địa lí 10",
      "prompt": "Việt Nam nằm hoàn toàn ở múi giờ số mấy theo giờ quốc tế GMT/UTC?",
      "options": [
        "Múi giờ số 8 (UTC+8)",
        "Múi giờ số 7 (UTC+7)",
        "Múi giờ số 0 (UTC+0)",
        "Múi giờ số 6 (UTC+6)"
      ],
      "answerIndex": 1,
      "answer": 1,
      "points": 1,
      "level": 1,
      "source": "SGK Địa lí 10 (GDPT 2018)",
      "explanation": "Toàn bộ lãnh thổ Việt Nam sử dụng múi giờ UTC+7 (sớm hơn giờ chuẩn quốc tế 7 giờ)."
    },
    {
      "id": "q-thpt-k1",
      "type": "mcq",
      "grade": 12,
      "subject": "gdktpl",
      "topic": "Thi thử THPT • GDKT&PL 12",
      "prompt": "Tổng sản phẩm trong nước (GDP) là thước đo phản ánh điều gì của một nền kinh tế?",
      "options": [
        "Tổng giá trị bằng tiền của toàn bộ hàng hóa, dịch vụ cuối cùng sản xuất trong phạm vi lãnh thổ quốc gia trong một thời kì nhất định",
        "Tổng số tiền thuế nhà nước thu được",
        "Chỉ tính giá trị hàng xuất khẩu ra nước ngoài",
        "Tổng thu nhập của công dân đang sống ở nước ngoài"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 2,
      "source": "Đề thi thử Tốt nghiệp THPT • GDKT&PL 12",
      "explanation": "GDP đo tổng giá trị hàng hóa và dịch vụ cuối cùng tạo ra trong phạm vi lãnh thổ một nước trong một khoảng thời gian (thường 1 năm)."
    },
    {
      "id": "q-thpt-k2",
      "type": "mcq",
      "grade": 11,
      "subject": "gdktpl",
      "topic": "GDKT&PL 11",
      "prompt": "Lạm phát xảy ra khi nền kinh tế có biểu hiện đặc trưng nào sau đây?",
      "options": [
        "Mức giá chung của hàng hóa và dịch vụ tăng liên tục trong một thời gian, làm giảm sức mua của đồng tiền",
        "Giá mọi mặt hàng đều giảm mạnh",
        "Xuất khẩu luôn lớn hơn nhập khẩu",
        "Tỉ lệ thất nghiệp giảm về 0%"
      ],
      "answerIndex": 0,
      "answer": 0,
      "points": 1,
      "level": 1,
      "source": "SGK GDKT&PL 11 (GDPT 2018)",
      "explanation": "Lạm phát là sự tăng mức giá chung liên tục của hàng hóa, dịch vụ theo thời gian và sự mất giá trị của một loại tiền tệ."
    },
    {
      "id": "q-thpt-t1",
      "type": "mcq",
      "grade": 12,
      "subject": "tin",
      "topic": "Thi thử THPT • Tin học 12",
      "prompt": "Trong HTML5, thẻ nào dùng để tạo một siêu liên kết (hyperlink) dẫn sang trang web khác?",
      "options": [
        "<url>",
        "<link src=\"...\">",
        "<a href=\"...\">",
        "<href>"
      ],
      "answerIndex": 2,
      "answer": 2,
      "points": 1,
      "level": 1,
      "source": "Đề thi thử Tốt nghiệp THPT • Tin học 12",
      "explanation": "Thẻ <a href=\"URL\">...</a> là thẻ tạo siêu liên kết chuẩn trong HTML."
    }
  ]
};
