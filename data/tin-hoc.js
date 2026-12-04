/**
 * =====================================================================
 * HƯỚNG DẪN ÔN TẬP CUỐI HỌC KÌ I - MÔN TIN HỌC LỚP 3
 * Trường Tiểu học Nam Nha Trang - Năm học: 2026 - 2027
 * =====================================================================
 */

window.DE_CUONG_REGISTRY = window.DE_CUONG_REGISTRY || [];

window.DE_CUONG_REGISTRY.push({
  // Mã định danh môn học (dùng cho link trực tiếp: ?mon=tin-hoc)
  id: "tin-hoc",
  subjectName: "Tin học",
  grade: "Lớp 3",
  icon: "💻",
  accentColor: "#2563eb",

  // Khóa lưu nháp riêng cho đề cương này
  storageKey: "decuong_tinhoc_lop3_hk1_2026_2027",

  // Thông tin đầu trang
  badge: "Trường Tiểu học Nam Nha Trang • Năm học 2026 - 2027",
  title: "Hướng Dẫn Ôn Tập Cuối Học Kì I",
  subtitle: "Môn: Tin học — Lớp 3",
  instructions:
    "Các em hãy hoàn thành đầy đủ Phần I (Trắc nghiệm) và Phần II (Tự luận), sau đó bấm \"Nộp bài\" để xem kết quả và đáp án ngay bên cạnh mỗi câu.",

  sections: [
    // =================================================================
    // PHẦN I. TRẮC NGHIỆM (Câu 1 -> Câu 15)
    // =================================================================
    {
      id: "phan-1",
      badge: "Phần I",
      title: "Trắc nghiệm",
      description: "",
      questions: [
        // Câu 1
        {
          id: "q1",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Bộ phận nào của con người làm nhiệm vụ xử lý thông tin?",
          options: [
            { id: "A", text: "Đôi tai;" },
            { id: "B", text: "Chân tay;" },
            { id: "C", text: "Đôi mắt;" },
            { id: "D", text: "Bộ não." }
          ],
          answer: "D"
        },

        // Câu 2
        {
          id: "q2",
          type: "image_fill",
          typeLabel: "Nhìn hình điền đáp án",
          prompt: "Hãy điền tên các bộ phận của chuột máy tính?",
          image: "images/chuot-may-tinh.svg",
          imageAlt: "Chuột máy tính có các mũi tên chỉ vào ba bộ phận a, b, c",
          blanks: [
            {
              id: "a",
              label: "a)",
              placeholder: "Nhập đáp án...",
              accepts: ["nút trái", "nút chuột trái", "chuột trái", "phím trái"],
              displayAnswer: "Nút trái"
            },
            {
              id: "b",
              label: "b)",
              placeholder: "Nhập đáp án...",
              accepts: ["nút phải", "nút chuột phải", "chuột phải", "phím phải"],
              displayAnswer: "Nút phải"
            },
            {
              id: "c",
              label: "c)",
              placeholder: "Nhập đáp án...",
              accepts: ["nút cuộn", "con lăn", "nút lăn", "bánh xe cuộn"],
              displayAnswer: "Nút cuộn"
            }
          ]
        },

        // Câu 3
        {
          id: "q3",
          type: "word_bank",
          typeLabel: "Điền cụm từ cho trước",
          prompt:
            "Hãy điền các cụm từ: Màn hình, tín hiệu, quan trọng nhất, điều khiển vào chỗ chấm cho thích hợp.",
          wordBank: ["Màn hình", "tín hiệu", "quan trọng nhất", "điều khiển"],
          template:
            "a) {{0}} là nơi hiển thị kết quả làm việc của máy tính.\n" +
            "b) Bàn phím gồm nhiều phím. Khi gõ các phím ta gửi {{1}} vào máy tính.\n" +
            "c) Chuột máy tính giúp em {{2}} máy tính thuận tiện hơn.\n" +
            "d) Thân máy là bộ phận {{3}} của máy tính.",
          answers: ["Màn hình", "tín hiệu", "điều khiển", "quan trọng nhất"]
        },

        // Câu 4
        {
          id: "q4",
          type: "image_choice",
          typeLabel: "Nhìn hình chọn đáp án đúng",
          prompt: "Cho nhóm đồ chơi sau:",
          image: "images/nhom-do-choi.svg",
          imageAlt: "Nhóm 4 đồ chơi: xe buýt, xe ô tô con, cái vợt và xe địa hình",
          subPrompt: "Đồ chơi nào được sắp xếp không phù hợp trong nhóm này?",
          options: [
            { id: "A", text: "Xe buýt", image: "images/do-choi-xe-buyt.svg" },
            { id: "B", text: "Xe ô tô con", image: "images/do-choi-o-to.svg" },
            { id: "C", text: "Cái vợt", image: "images/do-choi-vot.svg" },
            { id: "D", text: "Xe địa hình", image: "images/do-choi-xe-jeep.svg" }
          ],
          answer: "C"
        },

        // Câu 5
        {
          id: "q5",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Lời giảng bài của thầy cô mà em nghe là thông tin ở dạng nào?",
          options: [
            { id: "A", text: "Hình ảnh;" },
            { id: "B", text: "Chữ;" },
            { id: "C", text: "Âm thanh;" },
            { id: "D", text: "Chữ, âm thanh." }
          ],
          answer: "C"
        },

        // Câu 6
        {
          id: "q6",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Internet không thể giúp em trong tình huống nào sau đây?",
          options: [
            {
              id: "A",
              text: "Em muốn xem lại những bàn thắng đẹp mắt của đội bóng mà em yêu thích."
            },
            {
              id: "B",
              text: "Em muốn giúp mẹ quét nhà sau khi học bài xong."
            },
            {
              id: "C",
              text: "Em muốn biết kỉ lục Xoay ru-bíc 3 3 3 hiện nay trên thế giới là bao nhiêu giây và tên người lập kỉ lục."
            },
            {
              id: "D",
              text: "Em muốn nói chuyện, hỏi thăm ông bà, người thân hay bạn bè ở xa."
            }
          ],
          answer: "B"
        },

        // Câu 7
        {
          id: "q7",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Các bộ phận cơ bản của máy tính để bàn là:",
          options: [
            { id: "A", text: "Màn hình, máy in, bàn phím." },
            { id: "B", text: "Màn hình, bàn phím, thân máy, chuột." },
            { id: "C", text: "Thân máy, loa, bàn phím." },
            { id: "D", text: "Thân máy, màn hình, loa, chuột." }
          ],
          answer: "B"
        },

        // Câu 8
        {
          id: "q8",
          type: "true_false",
          typeLabel: "Chọn Đúng / Sai",
          prompt: "Đúng ghi Đ, sai ghi S vào trước mỗi phát biểu sau:",
          statements: [
            {
              id: "s1",
              label: "a",
              text: "Internet là một kho thông tin khổng lồ",
              answer: true
            },
            {
              id: "s2",
              label: "b",
              text: "Thông tin trên internet giúp em xem hướng dẫn cắt dán thủ công, học ngoại ngữ,.....",
              answer: true
            },
            {
              id: "s3",
              label: "c",
              text: "Thông tin mà em tìm trên internet luôn chính xác",
              answer: false
            },
            {
              id: "s4",
              label: "d",
              text: "Mọi thông tin trên internet phù hợp với tất cả các lứa tuổi học sinh",
              answer: false
            }
          ]
        },

        // Câu 9
        {
          id: "q9",
          type: "true_false",
          typeLabel: "Chọn Đúng / Sai",
          prompt: "Điền Đ (Đúng), S (Sai) vào ô trống cho thích hợp.",
          statements: [
            {
              id: "s1",
              label: "a",
              text: "Việc sắp xếp không cần tuân theo các quy tắc.",
              answer: false
            },
            {
              id: "s2",
              label: "b",
              text: "Mỗi người có cách sắp xếp đồ vật khác nhau.",
              answer: true
            },
            {
              id: "s3",
              label: "c",
              text: "Các đồ vật được sắp xếp hợp lí sẽ dễ tìm khi cần.",
              answer: true
            },
            {
              id: "s4",
              label: "d",
              text: "Các đồ vật được sắp xếp hợp lí chỉ để trông đẹp hơn chứ không dễ tìm hơn.",
              answer: false
            }
          ]
        },

        // Câu 10
        {
          id: "q10",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Tư thế ngồi đúng khi làm việc với máy tính là:",
          options: [
            { id: "A", text: "Hai chân đặt thoải mái trên ghế, trên sàn;" },
            { id: "B", text: "Ngồi thoải mái, tay đặt thoải mái;" },
            { id: "C", text: "Ngồi sát màn hình để nhìn rõ hơn;" },
            { id: "D", text: "Lưng thẳng, mắt cách màn hình khoảng 50 cm đến 80 cm." }
          ],
          answer: "D"
        },

        // Câu 11
        {
          id: "q11",
          type: "matching",
          typeLabel: "Nối câu ở 2 bảng",
          prompt:
            "Cho tình huống: “Nhà Minh nuôi một đàn vịt lấy trứng. Minh nghe chị Ngân bảo nếu cho vịt ăn đầy đủ, nó sẽ đẻ trứng đều đặn. Minh nhận nhiệm vụ cho vịt ăn hàng ngày”. Hãy ghép mỗi mục ở cột A với một mục thích hợp ở cột B.",
          leftTitle: "A",
          rightTitle: "B",
          left: [
            { id: "1", text: "Minh nhận nhiệm vụ cho vịt ăn hằng ngày." },
            { id: "2", text: "Nếu được ăn đầy đủ, vịt sẽ đẻ trứng đều đặn." }
          ],
          right: [
            { id: "a", text: "Quyết định." },
            { id: "b", text: "Thông tin" }
          ],
          answers: {
            "1": "a",
            "2": "b"
          }
        },

        // Câu 12
        {
          id: "q12",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Khu vực chính gồm các hàng phím nào?",
          options: [
            { id: "A", text: "Hàng phím số, hàng phím trên, hàng phím cơ sở." },
            { id: "B", text: "Hàng phím dưới, hàng phím chứa dấu cách." },
            { id: "C", text: "Hàng phím chứa dấu cách." },
            {
              id: "D",
              text: "Hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới, hàng phím chứa dấu cách."
            }
          ],
          answer: "D"
        },

        // Câu 13
        {
          id: "q13",
          type: "essay",
          typeLabel: "Điền câu trả lời",
          prompt:
            "Nghe bản tin dự báo thời tiết ngày mai trời mưa, bạn An chuẩn bị sẵn áo mưa cho ngày mai đi học. Trong tình huống này đâu là thông tin? Đâu là quyết định? Em hãy điền câu trả lời vào chỗ chấm(...).",
          subQuestions: [
            {
              id: "q13_thongtin",
              label: "Thông tin",
              prompt: "",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer: "Thời tiết ngày mai trời mưa."
            },
            {
              id: "q13_quyetdinh",
              label: "Quyết định",
              prompt: "",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer: "Bạn An chuẩn bị sẵn áo mưa cho ngày mai đi học."
            }
          ]
        },

        // Câu 14
        {
          id: "q14",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Thao tác nào dưới đây là thao tác nháy đúp chuột?",
          options: [
            { id: "A", text: "Thay đổi vị trí của chuột đến vị trí khác." },
            { id: "B", text: "Dùng ngón trỏ nhấn nút trái chuột một lần." },
            { id: "C", text: "Dùng ngón trỏ nhấn nút trái chuột nhanh hai lần liên tiếp." },
            { id: "D", text: "Nháy chuột nhanh hai lần liên tiếp." }
          ],
          answer: "C"
        },

        // Câu 15
        {
          id: "q15",
          type: "matching",
          typeLabel: "Nối câu ở 2 bảng",
          prompt: "Em hãy ghép mỗi mục ở cột A với một mục thích hợp ở cột B.",
          leftTitle: "A",
          rightTitle: "B",
          left: [
            { id: "1", text: "Chuột" },
            { id: "2", text: "Màn hình" },
            { id: "3", text: "Bộ xử lý trong thân máy" },
            { id: "4", text: "Bàn phím" }
          ],
          right: [
            { id: "a", text: "dùng để nhập thông tin vào máy tính." },
            { id: "b", text: "giúp em điều khiển máy tính thuận lợi hơn." },
            { id: "c", text: "hiển thị kết quả làm việc của máy tính." },
            { id: "d", text: "điều khiển mọi hoạt động của máy tính." }
          ],
          answers: {
            "1": "b",
            "2": "c",
            "3": "d",
            "4": "a"
          }
        }
      ]
    },

    // =================================================================
    // PHẦN II. TỰ LUẬN (Câu 16 -> Câu 19)
    // =================================================================
    {
      id: "phan-2",
      badge: "Phần II",
      title: "Tự luận",
      description: "",
      questions: [
        // Câu 16
        {
          id: "q16",
          type: "essay",
          typeLabel: "Tự luận",
          prompt: "Sắp xếp là gì? Nêu tác dụng của việc sắp xếp các đồ vật hợp lí?",
          subQuestions: [
            {
              id: "q16_a",
              label: "Ý 1",
              prompt: "Sắp xếp là gì?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "Sắp xếp là việc phân loại đồ vật, dữ liệu vào các nhóm sao cho đồ vật, dữ liệu trong mỗi nhóm có một số đặc điểm chung."
            },
            {
              id: "q16_b",
              label: "Ý 2",
              prompt: "Nêu tác dụng của việc sắp xếp các đồ vật hợp lí?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "Sắp xếp các đồ vật hợp lí sẽ giúp em tìm kiếm được nhanh hơn nhờ vào việc tìm kiếm theo quy tắc sắp xếp."
            }
          ]
        },

        // Câu 17
        {
          id: "q17",
          type: "essay",
          typeLabel: "Tự luận",
          prompt: "Em hãy sắp xếp các thiết bị sau thành hai nhóm:",
          image: "images/thiet-bi-8-mon.svg",
          imageAlt:
            "8 thiết bị đánh số: 1 Màn hình, 2 Chuột, 3 Nồi cơm điện, 4 Máy sấy tóc, 5 Thân máy, 6 Tủ lạnh, 7 Bàn phím, 8 Quạt điện",
          subQuestions: [
            {
              id: "q17_nhom1",
              label: "Nhóm 1",
              prompt: "",
              placeholder: "Nhập các thiết bị thuộc Nhóm 1...",
              sampleAnswer: "1. Màn hình, 2. Chuột, 5. Thân máy, 7. Bàn phím."
            },
            {
              id: "q17_nhom2",
              label: "Nhóm 2",
              prompt: "",
              placeholder: "Nhập các thiết bị thuộc Nhóm 2...",
              sampleAnswer: "3. Nồi cơm điện, 4. Máy sấy tóc, 6. Tủ lạnh, 8. Quạt điện."
            }
          ]
        },

        // Câu 18
        {
          id: "q18",
          type: "essay",
          typeLabel: "Tự luận",
          prompt: "Hãy nêu các bước tắt máy tính để bàn?",
          subQuestions: [
            {
              id: "q18_steps",
              label: "",
              prompt: "",
              placeholder: "Nhập các bước tắt máy tính để bàn...",
              sampleAnswer:
                "Các bước tắt máy tính để bàn:\n" +
                "Bước 1: Nháy chuột vào Start ở góc dưới, bên trái màn hình nền để mở bảng chọn\n" +
                "Bước 2: Nháy chuột vào Power\n" +
                "Bước 3: Nháy chuột vào Shut down để tắt máy\n" +
                "Bước 4: Nhấn nút công tắc để tắt màn hình."
            }
          ]
        },

        // Câu 19
        {
          id: "q19",
          type: "essay",
          typeLabel: "Tự luận",
          prompt:
            "Cho tình huống: “Nam đang ngồi học, thấy đồng hồ báo đã 6 giờ chiều, trời bắt đầu tối dần. Nam bật đèn học để không bị hại mắt”. Trong tình huống trên:",
          subQuestions: [
            {
              id: "q19_a",
              label: "a",
              prompt: "Thông tin Nam nhận được là gì?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer: "Nam thấy đồng hồ báo đã 6 giờ chiều, trời bắt đầu tối dần."
            },
            {
              id: "q19_b",
              label: "b",
              prompt: "Nam đã quyết định làm gì?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer: "Nam bật đèn học để không bị hại mắt."
            }
          ]
        }
      ]
    }
  ]
});
