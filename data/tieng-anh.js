/**
 * =====================================================================
 * ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KÌ I - MÔN TIẾNG ANH LỚP 3
 * Bao gồm: II. READING AND WRITING (Task 1 -> Task 11)
 *          III. SPEAKING TEST (Part 1, Part 2, Part 3)
 * =====================================================================
 */

window.DE_CUONG_REGISTRY = window.DE_CUONG_REGISTRY || [];

window.DE_CUONG_REGISTRY.push({
  // Mã định danh môn học (link trực tiếp: ?mon=tieng-anh)
  id: "tieng-anh",
  subjectName: "Tiếng Anh",
  grade: "Lớp 3",
  icon: "🇬🇧",
  accentColor: "#16a34a",

  // Khóa lưu nháp riêng cho đề cương này
  storageKey: "decuong_tienganh_lop3_hk1_2026_2027",

  // Thông tin đầu trang
  badge: "Trường Tiểu học Nam Nha Trang • Năm học 2026 - 2027",
  title: "Hướng Dẫn Ôn Tập Cuối Học Kì I",
  subtitle: "Môn: Tiếng Anh — Lớp 3 (Reading, Writing & Speaking)",
  instructions:
    "Các em hãy hoàn thành phần II. Reading and Writing và luyện tập phần III. Speaking Test, sau đó bấm \"Nộp bài\" để xem kết quả và đáp án ngay bên cạnh mỗi câu.",

  sections: [
    // =================================================================
    // II. READING AND WRITING (Task 1 -> Task 11)
    // =================================================================
    {
      id: "reading-writing",
      badge: "Phần II",
      title: "READING AND WRITING",
      description: "",
      questions: [
        // -------------------------------------------------------------
        // Task 1: Choose the best answer (1 -> 8)
        // -------------------------------------------------------------
        {
          id: "t1_1",
          numberLabel: "Task 1 — 1",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          contextBox: "Example: 0. I ______ eight years old. → B. am",
          prompt: "1. What ______ your name?",
          options: [
            { id: "A", text: "am" },
            { id: "B", text: "are" },
            { id: "C", text: "is" },
            { id: "D", text: "do" }
          ],
          answer: "C"
        },
        {
          id: "t1_2",
          numberLabel: "Task 1 — 2",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "2. This is ______ ear.",
          options: [
            { id: "A", text: "an" },
            { id: "B", text: "a" },
            { id: "C", text: "the" },
            { id: "D", text: "two" }
          ],
          answer: "A"
        },
        {
          id: "t1_3",
          numberLabel: "Task 1 — 3",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "3. She ______ swimming.",
          options: [
            { id: "A", text: "like" },
            { id: "B", text: "liking" },
            { id: "C", text: "to like" },
            { id: "D", text: "likes" }
          ],
          answer: "D"
        },
        {
          id: "t1_4",
          numberLabel: "Task 1 — 4",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "4. ______ I come in, please?",
          options: [
            { id: "A", text: "Do" },
            { id: "B", text: "May" },
            { id: "C", text: "Does" },
            { id: "D", text: "Am" }
          ],
          answer: "B"
        },
        {
          id: "t1_5",
          numberLabel: "Task 1 — 5",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "5. What colour ______ the rulers?",
          options: [
            { id: "A", text: "are" },
            { id: "B", text: "is" },
            { id: "C", text: "am" },
            { id: "D", text: "do" }
          ],
          answer: "A"
        },
        {
          id: "t1_6",
          numberLabel: "Task 1 — 6",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "6. Do you have a pencil? – Yes, I ______.",
          options: [
            { id: "A", text: "does" },
            { id: "B", text: "am" },
            { id: "C", text: "is" },
            { id: "D", text: "do" }
          ],
          answer: "D"
        },
        {
          id: "t1_7",
          numberLabel: "Task 1 — 7",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "7. Let’s go to the library. – ______",
          options: [
            { id: "A", text: "No, I isn’t." },
            { id: "B", text: "OK, let’s go." },
            { id: "C", text: "I am nine." },
            { id: "D", text: "It’s red." }
          ],
          answer: "B"
        },
        {
          id: "t1_8",
          numberLabel: "Task 1 — 8",
          type: "multiple_choice",
          typeLabel: "Choose the best answer",
          prompt: "8. ______ your nose, please!",
          options: [
            { id: "A", text: "Touches" },
            { id: "B", text: "Touching" },
            { id: "C", text: "Touch" },
            { id: "D", text: "To touch" }
          ],
          answer: "C"
        },

        // -------------------------------------------------------------
        // Task 2: Fill in: am / is / are / do / does / can / May
        // -------------------------------------------------------------
        {
          id: "t2",
          numberLabel: "Task 2",
          type: "image_fill",
          typeLabel: "Fill in the blanks",
          prompt: "Fill in: am / is / are / do / does / can / May. There is one example.",
          contextBox: "Example: 0. I am eight years old.",
          blanks: [
            { id: "b1", label: "1. My name ______ Ben.", placeholder: "am / is / are / do / does / can / May", accepts: ["is"], displayAnswer: "is" },
            { id: "b2", label: "2. We ______ pupils.", placeholder: "Nhập từ cần điền...", accepts: ["are"], displayAnswer: "are" },
            { id: "b3", label: "3. ______ you have a ruler?", placeholder: "Nhập từ cần điền...", accepts: ["do"], displayAnswer: "Do" },
            { id: "b4", label: "4. ______ he like singing?", placeholder: "Nhập từ cần điền...", accepts: ["does"], displayAnswer: "Does" },
            { id: "b5", label: "5. Yes, you ______.", placeholder: "Nhập từ cần điền...", accepts: ["can"], displayAnswer: "can" },
            { id: "b6", label: "6. The pencils ______ green.", placeholder: "Nhập từ cần điền...", accepts: ["are"], displayAnswer: "are" },
            { id: "b7", label: "7. This ______ my classroom.", placeholder: "Nhập từ cần điền...", accepts: ["is"], displayAnswer: "is" },
            { id: "b8", label: "8. ______ I come in?", placeholder: "Nhập từ cần điền...", accepts: ["may"], displayAnswer: "May" },
            { id: "b9", label: "9. ______ she play chess?", placeholder: "Nhập từ cần điền...", accepts: ["does"], displayAnswer: "Does" },
            { id: "b10", label: "10. They ______ my friends.", placeholder: "Nhập từ cần điền...", accepts: ["are"], displayAnswer: "are" },
            { id: "b11", label: "11. ______ you like dancing?", placeholder: "Nhập từ cần điền...", accepts: ["do"], displayAnswer: "Do" }
          ]
        },

        // -------------------------------------------------------------
        // Task 3: Read and match
        // -------------------------------------------------------------
        {
          id: "t3",
          numberLabel: "Task 3",
          type: "matching",
          typeLabel: "Read and match",
          prompt: "Read and match. There is one example.",
          contextBox: "Example: 0. What’s your name? → C. My name’s Mary.",
          leftTitle: "Questions",
          rightTitle: "Answers",
          left: [
            { id: "1", text: "How old are you?" },
            { id: "2", text: "Is this our library?" },
            { id: "3", text: "Do you have an eraser?" },
            { id: "4", text: "What’s your hobby?" },
            { id: "5", text: "What colour is the bag?" },
            { id: "6", text: "May I come in?" }
          ],
          right: [
            { id: "A", text: "It’s yellow." },
            { id: "B", text: "Yes, I do." },
            { id: "D", text: "Yes, it is." },
            { id: "E", text: "I’m nine years old." },
            { id: "F", text: "I like painting." },
            { id: "G", text: "Yes, you can." }
          ],
          answers: {
            "1": "E",
            "2": "D",
            "3": "B",
            "4": "F",
            "5": "A",
            "6": "G"
          }
        },

        // -------------------------------------------------------------
        // Task 4: Read and complete. Use each word ONCE.
        // -------------------------------------------------------------
        {
          id: "t4",
          numberLabel: "Task 4",
          type: "word_bank",
          typeLabel: "Read and complete",
          prompt: "Read and complete. Use each word ONCE. There is one example.",
          contextBox: "Example: (0) nine",
          wordBank: ["library", "swimming", "3A", "school", "pencil", "green", "chess"],
          template:
            "Hello! My name is Kim. I am (0) nine years old. I study at Happy Primary {{0}}. I’m in class {{1}}. This is our {{2}}. We read books there. This is my pencil case. I have a {{3}} and a ruler. My bag is {{4}}. My hobby is {{5}}. At break time, I play {{6}} with my friends.",
          answers: ["school", "3A", "library", "pencil", "green", "swimming", "chess"]
        },

        // -------------------------------------------------------------
        // Task 5: Read and tick True (T) or False (F)
        // -------------------------------------------------------------
        {
          id: "t5",
          numberLabel: "Task 5",
          type: "true_false",
          typeLabel: "True (T) or False (F)",
          prompt: "Read and tick True (T) or False (F). There is one example.",
          contextBox:
            "Hello! I’m Anna. I’m eight years old. This is my friend, Peter. He is nine. We study at Sunshine Primary School. We have a library and a music room. I like drawing and painting. Peter likes singing. At break time, I play badminton and Peter plays football. My school bag is red. His bag is blue.\n\nExample: 0. Anna is nine years old. → False (F)",
          trueLabel: "True (T)",
          falseLabel: "False (F)",
          statements: [
            { id: "s1", label: "1", text: "Her friend is Peter.", answer: true },
            { id: "s2", label: "2", text: "They have a library at school.", answer: true },
            { id: "s3", label: "3", text: "Anna likes singing.", answer: false },
            { id: "s4", label: "4", text: "Peter likes singing.", answer: true },
            { id: "s5", label: "5", text: "Anna plays football at break time.", answer: false }
          ]
        },

        // -------------------------------------------------------------
        // Task 6: Complete the missing letters
        // -------------------------------------------------------------
        {
          id: "t6",
          numberLabel: "Task 6",
          type: "image_fill",
          typeLabel: "Complete the missing letters",
          prompt: "Complete the missing letters. There is one example.",
          contextBox: "Example: 0. goodbye (chữ cái còn thiếu: o)",
          blanks: [
            { id: "m1", label: "1. t _ acher", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["e", "teacher"], displayAnswer: "e (teacher)" },
            { id: "m2", label: "2. n _ se", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["o", "nose"], displayAnswer: "o (nose)" },
            { id: "m3", label: "3. sw _ mming", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["i", "swimming"], displayAnswer: "i (swimming)" },
            { id: "m4", label: "4. l _ brary", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["i", "library"], displayAnswer: "i (library)" },
            { id: "m5", label: "5. cl _ ssroom", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["a", "classroom"], displayAnswer: "a (classroom)" },
            { id: "m6", label: "6. p _ ncil", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["e", "pencil"], displayAnswer: "e (pencil)" },
            { id: "m7", label: "7. y _ llow", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["e", "yellow"], displayAnswer: "e (yellow)" },
            { id: "m8", label: "8. y _ llow", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["e", "yellow"], displayAnswer: "e (yellow)" },
            { id: "m9", label: "9. n _ tebook", placeholder: "Nhập chữ còn thiếu hoặc cả từ...", accepts: ["o", "notebook"], displayAnswer: "o (notebook)" }
          ]
        },

        // -------------------------------------------------------------
        // Task 7: Reorder the letters
        // -------------------------------------------------------------
        {
          id: "t7",
          numberLabel: "Task 7",
          type: "image_fill",
          typeLabel: "Reorder the letters",
          prompt: "Reorder the letters. There are examples.",
          image: "images/en-task7-reorder.svg",
          imageAlt: "Pictures for Task 7: 0 inen (nine), 1 gnicoko (cooking), 2 arlriyb (library), 3 wims (swim), 4 okobteno (notebook)",
          blanks: [
            { id: "r1", label: "1. gnicoko", placeholder: "Sắp xếp lại chữ cái...", accepts: ["cooking"], displayAnswer: "cooking" },
            { id: "r2", label: "2. arlriyb", placeholder: "Sắp xếp lại chữ cái...", accepts: ["library"], displayAnswer: "library" },
            { id: "r3", label: "3. wims", placeholder: "Sắp xếp lại chữ cái...", accepts: ["swim"], displayAnswer: "swim" },
            { id: "r4", label: "4. okobteno", placeholder: "Sắp xếp lại chữ cái...", accepts: ["notebook"], displayAnswer: "notebook" }
          ]
        },

        // -------------------------------------------------------------
        // Task 8: Look at the pictures and write the correct words
        // -------------------------------------------------------------
        {
          id: "t8",
          numberLabel: "Task 8",
          type: "image_fill",
          typeLabel: "Look and write words",
          prompt: "Look at the pictures and write the correct words.",
          image: "images/en-task8-words.svg",
          imageAlt: "8 pictures: 0 computer room, 1 eraser, 2 chess, 3 nose, 4 go out, 5 ruler, 6 swimming, 7 drawing",
          blanks: [
            { id: "w1", label: "1.", placeholder: "Write the word...", accepts: ["eraser", "rubber", "an eraser"], displayAnswer: "eraser" },
            { id: "w2", label: "2.", placeholder: "Write the word...", accepts: ["chess", "play chess", "playing chess"], displayAnswer: "chess / play chess" },
            { id: "w3", label: "3.", placeholder: "Write the word...", accepts: ["nose", "a nose"], displayAnswer: "nose" },
            { id: "w4", label: "4.", placeholder: "Write the word...", accepts: ["go out", "may i go out", "may i go out?"], displayAnswer: "go out" },
            { id: "w5", label: "5.", placeholder: "Write the word...", accepts: ["ruler", "a ruler"], displayAnswer: "ruler" },
            { id: "w6", label: "6.", placeholder: "Write the word...", accepts: ["swimming", "swim"], displayAnswer: "swimming" },
            { id: "w7", label: "7.", placeholder: "Write the word...", accepts: ["drawing", "draw", "painting", "paint"], displayAnswer: "drawing" }
          ]
        },

        // -------------------------------------------------------------
        // Task 9: Look at the pictures and write complete sentences
        // -------------------------------------------------------------
        {
          id: "t9",
          numberLabel: "Task 9",
          type: "image_fill",
          layout: "list",
          typeLabel: "Look and write sentences",
          prompt: "Look at the pictures and write complete sentences. There is one example.",
          contextBox: "Example: 0. Let’s go to the playground.",
          blanks: [
            {
              id: "s1",
              label: "1. May I ....................................?\nYes, you can.",
              image: "images/en-t9-1-standup.svg",
              imageAlt: "Boy standing up",
              placeholder: "Điền phần còn thiếu (hoặc cả câu)...",
              accepts: ["stand up", "may i stand up", "may i stand up?"],
              displayAnswer: "stand up (May I stand up?)"
            },
            {
              id: "s2",
              label: "2. Touch your ....................................",
              image: "images/en-t9-2-face.svg",
              imageAlt: "Girl touching her face",
              placeholder: "Điền phần còn thiếu (hoặc cả câu)...",
              accepts: ["face", "touch your face"],
              displayAnswer: "face (Touch your face!)"
            },
            {
              id: "s3",
              label: "3. I have ....................................",
              image: "images/en-t9-3-pen.svg",
              imageAlt: "A pen",
              placeholder: "Điền phần còn thiếu (hoặc cả câu)...",
              accepts: ["a pen", "pen", "i have a pen"],
              displayAnswer: "a pen (I have a pen.)"
            },
            {
              id: "s4",
              label: "4. Do you have a notebook?\n....................................",
              image: "images/en-t9-4-notebook.svg",
              imageAlt: "Notebook with checkmark",
              placeholder: "Write the answer...",
              accepts: ["yes, i do", "yes i do"],
              displayAnswer: "Yes, I do."
            },
            {
              id: "s5",
              label: "5. ...................................., please!",
              image: "images/en-t9-5-closebook.svg",
              imageAlt: "Close your book",
              placeholder: "Điền phần còn thiếu (hoặc cả câu)...",
              accepts: ["close your book", "close your book, please", "close your book please"],
              displayAnswer: "Close your book (Close your book, please!)"
            },
            {
              id: "s6",
              label: "6. What’s your hobby?\nI like ....................................",
              image: "images/en-t9-6-walking.svg",
              imageAlt: "Boy walking",
              placeholder: "Điền phần còn thiếu (hoặc cả câu)...",
              accepts: ["walking", "i like walking"],
              displayAnswer: "walking (I like walking.)"
            }
          ]
        },

        // -------------------------------------------------------------
        // Task 10: Reorder the words to make sentences
        // -------------------------------------------------------------
        {
          id: "t10",
          numberLabel: "Task 10",
          type: "image_fill",
          layout: "list",
          typeLabel: "Reorder the words",
          prompt: "Reorder the words to make sentences. There is one example.",
          contextBox: "Example: 0. old. / years / I / eight / am → I am eight years old.",
          blanks: [
            {
              id: "o1",
              label: "1. name? / is / her / What",
              placeholder: "Write the complete sentence...",
              accepts: ["what is her name?"],
              displayAnswer: "What is her name?"
            },
            {
              id: "o2",
              label: "2. Is / this / library? / our /",
              placeholder: "Write the complete sentence...",
              accepts: ["is this our library?"],
              displayAnswer: "Is this our library?"
            },
            {
              id: "o3",
              label: "3. art / room. / the / Let’s / go / to",
              placeholder: "Write the complete sentence...",
              accepts: ["let's go to the art room."],
              displayAnswer: "Let’s go to the art room."
            },
            {
              id: "o4",
              label: "4. colour / is / the / pen? / What",
              placeholder: "Write the complete sentence...",
              accepts: ["what colour is the pen?"],
              displayAnswer: "What colour is the pen?"
            },
            {
              id: "o5",
              label: "5. have / a / Do / ruler? / you",
              placeholder: "Write the complete sentence...",
              accepts: ["do you have a ruler?"],
              displayAnswer: "Do you have a ruler?"
            },
            {
              id: "o6",
              label: "6. bag / My / is / green. / school",
              placeholder: "Write the complete sentence...",
              accepts: ["my school bag is green."],
              displayAnswer: "My school bag is green."
            },
            {
              id: "o7",
              label: "7. your / please! / book, / Open",
              placeholder: "Write the complete sentence...",
              accepts: ["open your book, please!", "open your book please!"],
              displayAnswer: "Open your book, please!"
            },
            {
              id: "o8",
              label: "8. painting. / like / I / and / dancing",
              placeholder: "Write the complete sentence...",
              accepts: ["i like painting and dancing.", "i like dancing and painting."],
              displayAnswer: "I like painting and dancing."
            },
            {
              id: "o9",
              label: "9. go / out? / I / May",
              placeholder: "Write the complete sentence...",
              accepts: ["may i go out?"],
              displayAnswer: "May I go out?"
            },
            {
              id: "o10",
              label: "10. are / yellow. / and / They / blue",
              placeholder: "Write the complete sentence...",
              accepts: ["they are yellow and blue.", "they are blue and yellow."],
              displayAnswer: "They are yellow and blue."
            }
          ]
        },

        // -------------------------------------------------------------
        // Task 11: Write about yourself
        // -------------------------------------------------------------
        {
          id: "t11",
          numberLabel: "Task 11",
          type: "essay",
          typeLabel: "Write about yourself",
          prompt: "Write about yourself.",
          subQuestions: [
            {
              id: "y1",
              label: "1",
              prompt: "What’s your name?",
              placeholder: "My name is ...",
              sampleAnswer: "My name is ... / I’m ..."
            },
            {
              id: "y2",
              label: "2",
              prompt: "How old are you?",
              placeholder: "I’m ... years old.",
              sampleAnswer: "I’m eight years old. / I’m nine years old."
            },
            {
              id: "y3",
              label: "3",
              prompt: "What’s your hobby?",
              placeholder: "I like ... / It’s ...",
              sampleAnswer: "I like painting. / It’s swimming. (Trả lời theo sở thích của em)"
            },
            {
              id: "y4",
              label: "4",
              prompt: "What colour is your school bag?",
              placeholder: "It’s ...",
              sampleAnswer: "It’s blue. / My school bag is red. (Trả lời theo màu cặp của em)"
            },
            {
              id: "y5",
              label: "5",
              prompt: "Do you have a pencil case?",
              placeholder: "Yes, I do. / No, I don’t.",
              sampleAnswer: "Yes, I do. / No, I don’t."
            }
          ]
        }
      ]
    },

    // =================================================================
    // III. SPEAKING TEST (Part 1, Part 2, Part 3)
    // =================================================================
    {
      id: "speaking",
      badge: "Phần III",
      title: "SPEAKING TEST",
      description:
        "Các em hãy tập trả lời to rõ bằng tiếng Anh (có thể gõ câu trả lời vào ô bên dưới để luyện trước rồi bấm Nộp bài xem mẫu câu tham khảo).",
      questions: [
        // PART 1: Interview
        {
          id: "sp_part1",
          numberLabel: "PART 1",
          type: "essay",
          typeLabel: "Interview",
          prompt:
            "PART 1: Interview — Teacher asks 3 questions / 1 student. These questions are related to personal information.",
          contextBox:
            "Greeting and test taker’s name check.\nThe teacher says: “Hello, my name is ............ It’s nice to talk to you today.”",
          subQuestions: [
            {
              id: "sp1_1",
              label: "1",
              prompt: "What’s your name?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "My name’s ... / I’m ..."
            },
            {
              id: "sp1_2",
              label: "2",
              prompt: "How old are you?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "I’m eight years old. / I’m nine years old."
            },
            {
              id: "sp1_3",
              label: "3",
              prompt: "How are you today?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "I’m fine, thank you. / I’m good, thanks."
            },
            {
              id: "sp1_4",
              label: "4",
              prompt: "What’s this?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "It’s a / an ... (Ví dụ: It’s a pen. / It’s an eraser.)"
            },
            {
              id: "sp1_5",
              label: "5",
              prompt: "What’s your hobby?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "It’s ... / I like ... (Ví dụ: I like painting. / It’s swimming.)"
            },
            {
              id: "sp1_6",
              label: "6",
              prompt: "Do you have a pencil / a pencil case / a notebook...?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "Yes, I do. / No, I don’t."
            },
            {
              id: "sp1_7",
              label: "7",
              prompt: "What colour is your schoolbag / ruler / pen...?",
              placeholder: "Luyện tập trả lời...",
              sampleAnswer: "It’s ... (Ví dụ: It’s blue. / It’s yellow.)"
            }
          ]
        },

        // PART 2: Look, point and say
        {
          id: "sp_part2",
          numberLabel: "PART 2",
          type: "essay",
          typeLabel: "Look, point and say",
          prompt:
            "PART 2: Look, point and say — Teacher shows 2 flashcards / 1 question. Student listens to the teacher, points to the flashcard and says. Teacher asks 3 questions / 1 student.",
          image: "images/en-speaking-part2.svg",
          imageAlt: "3 pairs of flashcards: 1A pencil - 1B nose; 2A mouth - 2B painting; 3A book - 3B library",
          subQuestions: [
            {
              id: "sp2_1",
              label: "Example 1",
              prompt: "Teacher: I have a............... (Flashcard 1A / 1B)",
              placeholder: "Luyện nói và gõ câu trả lời...",
              sampleAnswer: "Student points to flashcard 1 and says: I have a pencil!"
            },
            {
              id: "sp2_2",
              label: "Example 2",
              prompt: "Teacher: What’s your hobby? (Flashcard 2A / 2B)",
              placeholder: "Luyện nói và gõ câu trả lời...",
              sampleAnswer: "Student points to flashcard 2 and says: It’s painting. / I like painting."
            },
            {
              id: "sp2_3",
              label: "Example 3",
              prompt: "Teacher: Let’s go to the ............... (Flashcard 3A / 3B)",
              placeholder: "Luyện nói và gõ câu trả lời...",
              sampleAnswer: "Student points to flashcard 2 and says: Let’s go to the library!"
            }
          ]
        },

        // PART 3: Let's talk
        {
          id: "sp_part3",
          numberLabel: "PART 3",
          type: "essay",
          typeLabel: "Let’s talk",
          prompt:
            "PART 3: Let’s talk — Teacher shows one picture and cues. Student uses the cues to talk about the picture.",
          contextBox:
            "The teacher says: “Now you have 30 seconds to look at this picture and say.”",
          subQuestions: [
            {
              id: "sp3_1",
              label: "Practice",
              prompt: "Em hãy tập giới thiệu tranh theo các gợi ý của cô giáo (30 giây):",
              placeholder: "Ví dụ: Hello! This is ... I have ... I like ...",
              sampleAnswer: "That’s the end of the speaking test. You did a great job. Thank you."
            }
          ]
        }
      ]
    }
  ]
});
