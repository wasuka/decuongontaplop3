# Trang Web Đề Cương Ôn Tập Tiểu Học (Đa Môn Học)

Trang web tĩnh (HTML / CSS / JavaScript thuần) giúp học sinh tiểu học ôn tập đề cương nhiều môn ngay trên cùng một trang web. Sau khi bấm **Nộp bài**, kết quả đúng/sai (phần trắc nghiệm) và **Đáp án tham khảo** (phần tự luận) sẽ hiển thị ngay bên cạnh bài làm của học sinh, đúng theo nội dung trong đề cương.

## 1. Cấu trúc thư mục

```text
xaydung-decuong/
├── index.html          # Trang chính (khai báo danh sách file đề cương)
├── css/
│   └── style.css       # Giao diện tươi sáng, thân thiện tiểu học
├── js/
│   └── app.js          # Xử lý đa môn học, tương tác 7 dạng bài, chấm điểm, lưu nháp
├── data/
│   └── tin-hoc.js      # Đề cương môn Tin học Lớp 3 (mỗi môn 1 file riêng)
├── images/             # Hình ảnh minh họa cho các câu hỏi
└── README.md
```

## 2. Cách chạy thử ngay trên máy tính

Bấm đúp vào file `index.html` để mở trực tiếp bằng trình duyệt Chrome, Edge hoặc Safari — không cần cài đặt phần mềm hay chạy lệnh build.

## 3. Cách thêm đề cương của môn học mới

1. Tạo một file mới trong thư mục `data/` (ví dụ `data/toan.js` hoặc `data/tieng-viet.js`) bằng cách sao chép cấu trúc của `data/tin-hoc.js`:
   - Đặt `id` riêng (ví dụ `"toan"`, `"tieng-viet"`).
   - Đặt `subjectName` (ví dụ `"Toán"`), `grade` (`"Lớp 3"`), `icon` (`"🔢"`), `accentColor` (`"#16a34a"`).
   - Đặt `storageKey` riêng cho môn đó để lưu nháp độc lập.
2. Thêm 1 dòng `<script>` nạp file môn mới trong `index.html` (ngay trước `<script src="js/app.js"></script>`):
   ```html
   <script src="data/tin-hoc.js"></script>
   <script src="data/toan.js"></script>
   ```
3. Mở lại trang web: môn mới sẽ tự động hiện trên thanh **Chọn môn ôn tập** ở đầu trang!
   - Có thể gửi link mở thẳng một môn cụ thể cho lớp bằng tham số `?mon=<id>`, ví dụ: `https://.../ ?mon=tin-hoc` hoặc `?mon=toan`.

### 7 dạng câu hỏi được hỗ trợ (`type`)

| `type` | Dạng bài | Cách chấm khi nộp bài |
| --- | --- | --- |
| `multiple_choice` | Chọn đáp án đúng trong các đáp án | Chấm đúng/sai tự động + hiện đáp án bên cạnh |
| `image_choice` | Nhìn hình chọn đáp án đúng (hỗ trợ cả đáp án bằng hình) | Chấm đúng/sai tự động + hiện đáp án bên cạnh |
| `image_fill` | Nhìn hình điền đáp án (1 hoặc nhiều ô) | Chấm từng ô (không phân biệt hoa/thường, hỗ trợ nhiều cách viết trong `accepts`) |
| `word_bank` | Điền cụm từ cho trước vào chỗ trống `{{0}}`, `{{1}}`... | Chấm từng chỗ trống + hỗ trợ bấm chọn hoặc kéo thả |
| `true_false` | Chọn Đúng (Đ) / Sai (S) cho từng mệnh đề | Chấm đúng/sai từng mệnh đề |
| `matching` | Nối câu ở 2 bảng (Cột A – Cột B) | Vẽ đường nối màu tương tác, chấm đúng/sai từng cặp |
| `essay` | Tự luận (1 hoặc nhiều câu hỏi nhỏ) | Hiện khung **Đáp án tham khảo** ngay bên cạnh từng ý |

## 4. Cách đưa trang web lên mạng miễn phí

### Cách A: Deploy lên GitHub Pages
1. Tạo một repository mới trên GitHub và đẩy toàn bộ thư mục dự án lên (nhánh `main`).
2. Vào **Settings → Pages** → **Source: Deploy from a branch** → chọn nhánh `main`, thư mục `/ (root)` → **Save**.

### Cách B: Deploy lên Cloudflare Pages
1. Đăng nhập [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages**.
2. Chọn **Connect to Git** (nối repository GitHub) hoặc **Upload assets** (kéo thả thư mục này).
3. Nếu nối từ Git: **Framework preset**: `None`, **Build command**: để trống, **Build output directory**: `.` → **Save and Deploy**.
