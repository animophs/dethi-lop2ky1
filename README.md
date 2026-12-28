# Trang thi thử – Toán & Tiếng Việt (Lớp 2)

Trang web thi thử được làm theo phong cách các đề thi tham khảo (Trường TH / Tiểu học,
năm học 2026 – 2027), gồm 2 môn: **Toán** và **Tiếng Việt**, và **3 bộ đề** riêng biệt:

| Bộ đề | Nguồn | Đặc điểm |
|---|---|---|
| **Ôn tập trên lớp** | Dựng từ các đề ôn tập viết tay trong thư mục `trenlop` | Các dạng bài đã luyện tập trên lớp |
| **Toán cuối HK1** | Dựng từ file `MÔN TOÁN 2-CUỐI HK1.pdf` | Chỉ có môn Toán |
| **Mở rộng** | Bộ đề gốc (mục `De thi`) | Bài tập mở rộng, thử thách thêm |

## Cách dùng

1. Mở file `index.html` bằng trình duyệt (Chrome / Edge / Firefox).
2. Chọn tên trong danh sách: **Sóc (Quỳnh Diệp)** hoặc **Thỏ (Ngọc Diệp)**.
3. Chọn **bộ đề**: **Ôn tập trên lớp**, **Toán cuối HK1** (chỉ có môn Toán) hoặc **Mở rộng**.
4. Chọn môn muốn thi: **Môn Toán** hoặc **Tiếng Việt**.
5. Bấm **Bắt đầu thi thử**.
6. Làm bài (mỗi môn **24 câu hỏi**, thời gian 45 phút, đồng hồ đếm ngược).
7. Bấm **Chấm điểm** → hệ thống hiện ngay **điểm thi** (thang 10),
   số câu đúng, thời gian làm và lời nhận xét.
8. Mục **Xem lại bài làm** cho biết câu nào đúng, câu nào sai,
   đáp án đúng và gợi ý lời giải.

Nút bổ sung ở màn kết quả:
- **Làm bài mới**: ra một đề khác (xáo trộn câu hỏi và đáp án).
- **Đổi môn**: quay lại chọn bộ đề và môn.
- **Lịch sử thi**: xem các bài đã làm.
- **In kết quả**: in ra giấy.

## Lịch sử thi

- Mỗi bài chấm xong được tự lưu theo từng bạn: ngày giờ, môn, bộ đề, đề số, điểm, số câu đúng,
  thời gian và toàn bộ đáp án đã chọn. Bấm **Xem lại** để mở lại đúng như màn kết quả.
- Lịch sử lưu trong **trình duyệt của máy đang dùng** (localStorage): máy khác hoặc trình duyệt khác
  có lịch sử riêng, và xoá dữ liệu trình duyệt thì mất lịch sử.
- Khi hết chỗ lưu, bài cũ nhất chỉ còn giữ điểm, không còn chi tiết.
- Nút **Xóa lịch sử** xoá hết bài của bạn đang xem (hiện popup xác nhận trước), không ảnh hưởng bạn còn lại.
- Danh sách tên nằm ở biến `USERS` đầu file `js/app.js`.

> Tên bộ đề đang chọn được hiển thị dưới dạng nhãn màu tím cạnh môn thi
> (ví dụ: `Toán` `Ôn tập trên lớp`) ở thanh làm bài, và ở màn kết quả.

## Cấu trúc đề

### Môn Toán (24 câu – 10 điểm)

**PHẦN I. TRẮC NGHIỆM (6 điểm) – 16 câu.** Mỗi đề luôn có đúng 1 câu của mỗi nhóm sau:

| Nhóm | Nội dung |
|---|---|
| Số cơ bản | Số liền trước/sau, số tròn chục, hàng chục/đơn vị, sắp xếp, số lớn nhất/bé nhất, đếm số |
| Dãy số | Điền số còn thiếu của một dãy có quy luật |
| Số có điều kiện | Số lớn nhất có 2 chữ số mà tổng chữ số = 9; tổng số 2 chữ số giống nhau + số 1 chữ số = 20 |
| Phép tính | Cộng/trừ 2 số, 3 số, tính nhanh |
| Đúng/Sai | Ghi Đ hoặc S cho các phát biểu |
| Điền phép tính | Điền dấu `+` hoặc `−` vào chỗ chấm |
| Điền dấu so sánh | Điền `>` `<` `=` (đáp án nhiễu là "Không có") |
| Tên gọi phép tính | Số hạng, tổng, số bị trừ, số trừ, hiệu |
| Đếm hình | Hình tam giác, tứ giác, hình vuông, đoạn thẳng |
| Đường gấp khúc | Tính độ dài đường gấp khúc MNPQ |
| Ba điểm thẳng hàng | Nhận biết ba điểm thẳng hàng |
| Cân đỗ | So sánh trọng lượng qua hai cân cân bằng |
| Tờ lịch | Tháng có bao nhiêu ngày, ngày đầu là thứ mấy |
| Đơn vị cm/dm | Đổi đơn vị và tính đơn vị |
| Xem giờ | Đọc mặt đồng hồ có kim |
| Quy đổi giờ | 13 giờ = 1 giờ chiều, 22 giờ = 10 giờ tối… |

**PHẦN II. TỰ LUẬN (4 điểm) – 8 câu:**
1 câu cộng/trừ 2 số · 1 câu cộng/trừ 3 số · 1 câu tính nhanh · 1 câu đơn vị ·
2 câu sơ đồ số (điền số vào hình, nhiều ô nhập) · 1 câu bài toán · 1 câu bài toán về tuổi

#### Các dạng bài có hình (vẽ bằng SVG)
- **Xem giờ**: mặt đồng hồ có kim giờ (xanh) và kim phút (đỏ) — "Đồng hồ bên chỉ mấy giờ?"
- **Đếm hình**: số hình tam giác, tứ giác, hình vuông, đoạn thẳng trong một hình
- **Đường gấp khúc**: đường nét gấp khúc M→N→P→Q với độ dài từng đoạn
- **Ba điểm thẳng hàng**: ba điểm A, B, C có nằm trên cùng một đường thẳng không
- **Cân đỗ**: hai cân cân bằng chứng minh 1 thỏ = 2 gà, 1 chó = 2 thỏ…
- **Sơ đồ số**: điền số vào hình tam giác / hình tròn / hình vuông (vd: 71 → +5 → △ → −4 → ○).
  Mỗi sơ đồ có **nhiều ô nhập** (mỗi hình "?" một ô), có nhãn tên hình; chỉ tính đúng khi **cả các ô đều đúng**.
- **Đọc tờ lịch**: tháng có bao nhiêu ngày, ngày đầu tiên là thứ mấy

### Môn Tiếng Việt (24 câu – 10 điểm)

**PHẦN I. ĐỌC HIỂU (6 điểm) – 10 câu:** 2 đoạn văn ("Buổi sáng ở sân trường", "Ngày hội sách") kèm câu hỏi.

**PHẦN II. LUYỆN TỪ VÀ CHÍNH TẢ (4 điểm) – 14 câu**, gồm 5 nhóm (mỗi đề luôn có):
| Nhóm | Số câu | Nội dung |
|---|---|---|
| Phân loại từ | 4 | Từ chỉ sự vật / hoạt động / đặc điểm / người |
| Chính tả | 3 | Chọn từ viết đúng, điền âm c/k/g/gh/ng/ngh |
| Dấu câu | 3 | Dấu chấm, chấm hỏi, chấm than |
| Xác định câu | 2 | Câu nêu đặc điểm hay câu nêu hoạt động |
| Tìm từ trong câu | 2 | Tìm từ chỉ người / hoạt động / đặc điểm / sự vật trong một câu |

---

## Bộ đề "Ôn tập trên lớp"

Dựng từ 44 trang đề ôn tập viết tay (thư mục `trenlop`).
**Đáp án do người làm bài tự xác định** (không dựa vào nét chữ học sinh).

### Môn Toán (24 câu – 10 điểm)

**PHẦN I. TRẮC NGHIỆM (6 điểm) – 14 câu.** Mỗi đề luôn có 1 câu của mỗi nhóm:

| Nhóm | Nội dung |
|---|---|
| Số cơ bản | Số liền trước/sau, số tròn chục, hàng chục/đơn vị, sắp xếp, tổng chữ số |
| Phép tính | Cộng/trừ, hiệu/tổng, tìm số cần điền |
| Chọn phép tính | Phép tính có kết quả lớn nhất/bé nhất, bằng số cho trước, đúng/sai |
| Số ở giữa | Điền số vào giữa hai phép tính, ví dụ 17 + 25 < … < 95 − 40 |
| Điền dấu so sánh | `>` `<` `=` |
| Đúng/Sai | Các phát biểu đúng/sai |
| Đơn vị | cm, dm, kg, l |
| Hình học | Đếm hình, đoạn thẳng, đường gấp khúc |
| Ghép số | Ghép số từ các chữ số cho trước |
| Tia số | Điền số còn thiếu của dãy số, tia số có hình |
| Cân đỗ | So sánh trọng lượng qua cân cân bằng |
| Tên gọi | Số bị trừ, số trừ, tổng, số hạng |
| Đồng hồ | Xem đồng hồ kim, đối chiếu với giờ kiểu 24 giờ |
| Thời gian | Quy đổi giờ, ngày/tháng/thứ |

**PHẦN II. TỰ LUẬN (4 điểm) – 10 câu:**
2 câu đặt tính · 1 câu tính biểu thức · 1 câu tìm số cần điền · 1 câu điền chữ số còn thiếu ·
1 câu bài toán · 1 câu bài toán ngược · 1 câu đơn vị · 1 câu hình học ·
1 câu sơ đồ số / tháp số / xếp kết quả

### Môn Tiếng Việt (24 câu – 10 điểm)

**PHẦN I. ĐỌC HIỂU (6 điểm) – 12 câu:** mỗi đề lấy ngẫu nhiên 4 trong 10 bài đọc, mỗi bài 3 câu hỏi
(chỉnh bằng `pickPassages` và `perPassage` trong `js/questions-trenlop.js`). Các bài đọc:
"Chuyện trong vườn", "Soi đèn tìm bạn", "Thần đồng Lương Thế Vinh", "Ông bác sĩ già",
"Bài học đầu tiên của Gấu con", "Những bức tranh em vẽ", "Người bạn nhỏ", "Đại bàng và chim sẻ",
"Ngọt ngào tình bạn", "Mèo con và quyển sách".

**PHẦN II. LUYỆN TỪ VÀ CHÍNH TẢ (4 điểm) – 12 câu:** phân loại từ (2), chính tả (2), điền âm/tiếng (1),
điền từ ngữ (1), dấu câu (2), xác định câu (2), tìm từ trong câu (2).

## Chú thích kỹ thuật
- Mỗi lần làm bài, câu hỏi và các đáp án A–B–C–D đều được **xoáo trộn ngẫu nhiên**
  nên các bạn làm cùng lúc vẫn có đề khác nhau.
- Ngân hàng câu hỏi nằm trong `js/questions.js` (bộ **Mở rộng**) và
  `js/questions-trenlop.js` (bộ **Ôn tập trên lớp**). Tổng cộng **984 câu**:
  - Toán cuối HK1 (`js/questions-2.js`): 156 câu Toán
  - Mở rộng: 186 câu (Toán 153, Tiếng Việt 33)
  - Ôn tập trên lớp: 642 câu (Toán 550, trong đó 349 câu thay số cùng dạng đề; Tiếng Việt 92)
- Mỗi khi sửa file trong `js/` hoặc `css/`, đổi số sau `?v=` trong `index.html` để máy tải bản mới.
- **Quy ước:** mọi phép cộng/trừ đều có kết quả **dưới 100**; đơn vị đo chiều dài chỉ dùng **cm và dm**.
- Bộ Mở rộng: cả hai phần Toán dùng cơ chế **lấy mẫu theo nhóm** (`pickGroups`): mỗi đề luôn có đủ
  **22 dạng bài Toán** và **6 dạng bài Tiếng Việt**, không bao giờ thiếu dạng.
- Hình trong đề được **vẽ bằng SVG** (không cần ảnh), hiển thị sharp ở mọi kích thước và in được đẹp.
- Chấm điểm **tự động**: đáp án trắc nghiệm so khớp lựa chọn, đáp án tự luận
  (số hoặc chữ) so khớp không dấu để dễ chấp nhận.

## Cấu trúc thư mục
```
thi-thu/
├── index.html          (giao diện)
├── css/
│   └── style.css       (kiểu dáng)
└── js/
    ├── questions.js          (ngân hàng: Mở rộng)
    ├── questions-2.js        (ngân hàng: Toán cuối HK1)
    ├── questions-trenlop.js  (ngân hàng: Ôn tập trên lớp)
    └── app.js                (logic thi + chấm điểm)
```