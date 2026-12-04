/**
 * =====================================================================
 * HƯỚNG DẪN ÔN TẬP CUỐI HỌC KÌ I - MÔN CÔNG NGHỆ LỚP 3
 * Trường Tiểu học Nam Nha Trang - Năm học: 2026 - 2027
 * =====================================================================
 */

window.DE_CUONG_REGISTRY = window.DE_CUONG_REGISTRY || [];

window.DE_CUONG_REGISTRY.push({
  // Mã định danh môn học (dùng cho link trực tiếp: ?mon=cong-nghe)
  id: "cong-nghe",
  subjectName: "Công nghệ",
  grade: "Lớp 3",
  icon: "💡",
  accentColor: "#d97706",

  // Khóa lưu nháp riêng cho đề cương này
  storageKey: "decuong_congnghe_lop3_hk1_2026_2027",

  // Thông tin đầu trang
  badge: "Trường Tiểu học Nam Nha Trang • Năm học 2026 - 2027",
  title: "Hướng Dẫn Ôn Tập Cuối Học Kì I",
  subtitle: "Môn: Công nghệ — Lớp 3",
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
          prompt: "Vật nào sau đây là sản phẩm công nghệ?",
          options: [
            { id: "A", text: "Cây xoài." },
            { id: "B", text: "Hòn đá." },
            { id: "C", text: "Chiếc nón lá." },
            { id: "D", text: "Con mèo." }
          ],
          answer: "C"
        },

        // Câu 2
        {
          id: "q2",
          type: "image_fill",
          typeLabel: "Nhìn hình điền đáp án",
          prompt:
            "Em hãy quan sát hình sau điền số thứ tự bộ phận đèn học lên thẻ tên tương ứng:",
          image: "images/den-hoc-6-bo-phan.svg",
          imageAlt:
            "Hình đèn học gồm 6 bộ phận được đánh số từ 1 đến 6: 1 Chụp đèn, 2 Thân đèn, 3 Dây nguồn, 4 Bóng đèn, 5 Đế đèn, 6 Công tắc",
          blanks: [
            {
              id: "cong_tac",
              label: "... Công tắc",
              placeholder: "Nhập số (1-6)...",
              accepts: ["6", "(6)", "số 6"],
              displayAnswer: "(6) Công tắc"
            },
            {
              id: "bong_den",
              label: "... Bóng đèn",
              placeholder: "Nhập số (1-6)...",
              accepts: ["4", "(4)", "số 4"],
              displayAnswer: "(4) Bóng đèn"
            },
            {
              id: "chup_den",
              label: "... Chụp đèn",
              placeholder: "Nhập số (1-6)...",
              accepts: ["1", "(1)", "số 1"],
              displayAnswer: "(1) Chụp đèn"
            },
            {
              id: "than_den",
              label: "... Thân đèn",
              placeholder: "Nhập số (1-6)...",
              accepts: ["2", "(2)", "số 2"],
              displayAnswer: "(2) Thân đèn"
            },
            {
              id: "day_nguon",
              label: "... Dây nguồn",
              placeholder: "Nhập số (1-6)...",
              accepts: ["3", "(3)", "số 3"],
              displayAnswer: "(3) Dây nguồn"
            },
            {
              id: "de_den",
              label: "... Đế đèn",
              placeholder: "Nhập số (1-6)...",
              accepts: ["5", "(5)", "số 5"],
              displayAnswer: "(5) Đế đèn"
            }
          ]
        },

        // Câu 3
        {
          id: "q3",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Tác dụng của máy thu thanh là:",
          options: [
            { id: "A", text: "Để nghe các chương trình phát thanh." },
            { id: "B", text: "Để xem các chương trình phát thanh." },
            { id: "C", text: "Để nghe các chương trình truyền hình." },
            { id: "D", text: "Để xem các chương trình truyền hình." }
          ],
          answer: "A"
        },

        // Câu 4
        {
          id: "q4",
          type: "multi_select",
          typeLabel: "Đánh dấu X vào ô vuông",
          prompt: "Đánh dấu X vào ☐ chỉ những việc nên làm khi sử dụng quạt điện:",
          options: [
            { id: "1", text: "Không để quạt nơi ẩm ướt, nhiều bụi" },
            { id: "2", text: "Di chuyển quạt khi quạt đang quay" },
            { id: "3", text: "Không để quạt gần các đồ vật dễ bị quấn vào cánh quạt" },
            { id: "4", text: "Bật quạt hướng thẳng vào người trong thời gian dài" }
          ],
          answers: ["1", "3"]
        },

        // Câu 5
        {
          id: "q5",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Nút ON/OFF của điều khiển tivi được dùng để làm gì?",
          options: [
            { id: "A", text: "Dùng để tăng âm lượng." },
            { id: "B", text: "Dùng để giảm âm lượng." },
            { id: "C", text: "Dùng để bật hoặc tắt ti vi." },
            { id: "D", text: "Dùng để điều chỉnh kênh." }
          ],
          answer: "C"
        },

        // Câu 6
        {
          id: "q6",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Máy thu thanh được dùng để làm gì?",
          options: [
            { id: "A", text: "Xem các chương trình truyền hình." },
            { id: "B", text: "Nghe các chương trình phát thanh." },
            { id: "C", text: "Chiếu sáng góc học tập." },
            { id: "D", text: "Làm mát căn phòng." }
          ],
          answer: "B"
        },

        // Câu 7
        {
          id: "q7",
          type: "word_bank",
          typeLabel: "Điền cụm từ cho trước",
          prompt:
            "Cho các từ Máy thu hình, Đài truyền hình, em hãy điền từ thích hợp và hoàn thiện câu dưới đây:",
          wordBank: ["Máy thu hình", "Đài truyền hình"],
          template:
            "{{0}} là nơi sản xuất các chương trình truyền hình, phát tín hiệu truyền hình qua ăng ten hoặc truyền qua cáp truyền hình.\n" +
            "{{1}} là thiết bị thu tín hiệu truyền hình, phát hình ảnh trên màn hình và âm thanh ra loa.",
          answers: ["Đài truyền hình", "Máy thu hình"]
        },

        // Câu 8
        {
          id: "q8",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt:
            "Máy thu thanh đang phát đúng chương trình Mai muốn nghe nhưng tiếng quá nhỏ. Mai nên làm gì?",
          options: [
            { id: "A", text: "Tắt nguồn của máy." },
            { id: "B", text: "Chuyển sang kênh khác." },
            { id: "C", text: "Điều chỉnh âm lượng lớn hơn, vừa đủ nghe." },
            { id: "D", text: "Giữ nguyên âm lượng." }
          ],
          answer: "C"
        },

        // Câu 9
        {
          id: "q9",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Bộ phận nào của quạt điện tạo ra gió?",
          options: [
            { id: "A", text: "Cánh quạt." },
            { id: "B", text: "Lồng quạt." },
            { id: "C", text: "Đế quạt." },
            { id: "D", text: "Dây nguồn." }
          ],
          answer: "A"
        },

        // Câu 10
        {
          id: "q10",
          type: "matching",
          typeLabel: "Nối câu ở 2 bảng",
          prompt: "Nối mỗi bộ phận của đèn học ở cột A với tác dụng phù hợp ở cột B.",
          leftTitle: "Cột A. Bộ phận",
          rightTitle: "Cột B. Tác dụng",
          left: [
            { id: "1", text: "Bóng đèn" },
            { id: "2", text: "Chụp đèn" },
            { id: "3", text: "Thân đèn" },
            { id: "4", text: "Đế đèn" },
            { id: "5", text: "Công tắc" },
            { id: "6", text: "Dây nguồn" }
          ],
          right: [
            { id: "a", text: "Giữ cho đèn đứng vững." },
            { id: "b", text: "Bật và tắt đèn." },
            { id: "c", text: "Nối đèn với nguồn điện." },
            { id: "d", text: "Phát ra ánh sáng." },
            { id: "e", text: "Điều chỉnh hướng chiếu sáng." },
            { id: "g", text: "Bảo vệ bóng đèn, tập trung ánh sáng." }
          ],
          answers: {
            "1": "d",
            "2": "g",
            "3": "e",
            "4": "a",
            "5": "b",
            "6": "c"
          }
        },

        // Câu 11
        {
          id: "q11",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Sản phẩm công nghệ là:",
          options: [
            { id: "A", text: "Cái quạt, hòn Trống Mái/ chỏm đá." },
            { id: "B", text: "Cái cây, hòn Trống Mái/ chỏm đá." },
            { id: "C", text: "Đèn học, cái cây." },
            { id: "D", text: "Đèn học, cái quạt, ti vi." }
          ],
          answer: "D"
        },

        // Câu 12
        {
          id: "q12",
          type: "true_false",
          typeLabel: "Chọn Đúng / Sai",
          prompt: "Đúng ghi Đ, sai ghi S vào ô trống (Việc làm khi sử dụng quạt điện):",
          statements: [
            {
              id: "s1",
              label: "a",
              text: "Đặt quạt trên mặt bàn bằng phẳng, chắc chắn.",
              answer: true
            },
            {
              id: "s2",
              label: "b",
              text: "Đưa ngón tay vào lồng quạt khi quạt đang quay.",
              answer: false
            },
            {
              id: "s3",
              label: "c",
              text: "Khi quạt rung lắc bất thường, vẫn tiếp tục sử dụng.",
              answer: false
            },
            {
              id: "s4",
              label: "d",
              text: "Tắt quạt khi không sử dụng.",
              answer: true
            }
          ]
        },

        // Câu 13
        {
          id: "q13",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Tác dụng của lồng quạt là gì?",
          options: [
            { id: "A", text: "Bảo vệ cánh quạt, an toàn cho người sử dụng." },
            { id: "B", text: "Tạo ra gió." },
            { id: "C", text: "Giúp thay đổi hướng gió." },
            { id: "D", text: "Chứa động cơ của quạt." }
          ],
          answer: "A"
        },

        // Câu 14
        {
          id: "q14",
          type: "word_bank",
          typeLabel: "Điền cụm từ cho trước",
          prompt:
            "Chọn các từ đài truyền hình, máy thu hình điền vào chỗ trống cho phù hợp. Mỗi từ dùng một lần.",
          wordBank: ["Đài truyền hình", "Máy thu hình"],
          template:
            "a) {{0}} là nơi sản xuất các chương trình truyền hình và phát tín hiệu truyền hình.\n" +
            "b) {{1}} thu tín hiệu truyền hình, phát hình ảnh trên màn hình và âm thanh ra loa.",
          answers: ["Đài truyền hình", "Máy thu hình"]
        },

        // Câu 15
        {
          id: "q15",
          type: "multiple_choice",
          typeLabel: "Chọn đáp án đúng",
          prompt: "Khi sử dụng máy thu thanh, em có thể nghe được những thông tin nào?",
          options: [
            { id: "A", text: "Hình ảnh về các loài động vật." },
            { id: "B", text: "Tin tức, dự báo thời tiết và các chương trình ca nhạc." },
            { id: "C", text: "Các trang sách được in ra giấy." },
            { id: "D", text: "Hình ảnh trực tiếp từ camera." }
          ],
          answer: "B"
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
          prompt:
            "Khi sử dụng quạt điện nếu quạt phát ra tiếng kêu khác thường hoặc rung lắc, em cần làm gì?",
          subQuestions: [
            {
              id: "q16_ans",
              label: "",
              prompt: "",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "Khi sử dụng quạt điện nếu quạt phát ra tiếng kêu khác thường hoặc rung lắc, em cần: Nhanh chóng tắt quạt và báo cho người lớn để đảm bảo an toàn."
            }
          ]
        },

        // Câu 17
        {
          id: "q17",
          type: "essay",
          typeLabel: "Tự luận",
          prompt:
            "Minh thấy dây điện của một đồ dùng bị hở, vẫn đang cắm vào ổ điện. Bạn định chạm tay vào chỗ hở để kiểm tra.",
          subQuestions: [
            {
              id: "q17_a",
              label: "a",
              prompt: "Em có đồng ý với việc làm của Minh không? Vì sao?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "Không đồng ý (0,5 điểm), vì chạm vào chỗ dây điện bị hở có thể bị điện giật (0,5 điểm)."
            },
            {
              id: "q17_b",
              label: "b",
              prompt: "Em sẽ làm gì để giữ an toàn trong tình huống này?",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "Không chạm vào dây điện, không sử dụng hoặc tự sửa đồ dùng đó (0,5 điểm); báo ngay cho người lớn để xử lí."
            }
          ]
        },

        // Câu 18
        {
          id: "q18",
          type: "essay",
          typeLabel: "Tự luận",
          prompt: "Em hãy hướng dẫn cho bạn Nam một số lưu ý an toàn khi sử dụng đèn học.",
          subQuestions: [
            {
              id: "q18_ans",
              label: "",
              prompt: "",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "- Không để đèn chiếu thẳng vào mắt khi học bài.\n" +
                "- Không để đèn ở nơi ẩm ướt, chênh vênh, không chắc chắn.\n" +
                "- Không sờ tay vào bóng đèn khi đèn đang sáng.\n" +
                "- Tắt đèn khi không sử dụng, không giật dây nguồn để tắt.\n" +
                "- Báo cho người lớn khi có dấu hiệu bất thường: đèn học nhấp nháy, không nhìn rõ,..."
            }
          ]
        },

        // Câu 19
        {
          id: "q19",
          type: "essay",
          typeLabel: "Tự luận",
          prompt:
            "Lan đặt đèn học trên mặt bàn bị ướt và để ánh sáng đèn chiếu thẳng vào mắt. Em hãy chỉ ra hai việc làm chưa đúng và hướng dẫn Lan sửa từng việc để học an toàn.",
          subQuestions: [
            {
              id: "q19_ans",
              label: "",
              prompt: "",
              placeholder: "Nhập câu trả lời...",
              sampleAnswer:
                "• Chưa đúng: đặt đèn trên mặt bàn bị ướt. Sửa: đặt đèn ở nơi khô ráo, bằng phẳng và chắc chắn.\n" +
                "• Chưa đúng: để ánh sáng đèn chiếu thẳng vào mắt. Sửa: điều chỉnh hướng chiếu sáng vào sách, vở, không chiếu thẳng vào mắt."
            }
          ]
        }
      ]
    }
  ]
});
