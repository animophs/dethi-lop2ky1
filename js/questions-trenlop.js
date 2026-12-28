/* =========================================================
   NGÂN HÀNG CÂU HỎI – BỘ ĐỀ "ÔN TẬP TRÊN LỚP"
   (dựng từ các đề ôn tập viết tay trong thư mục trenlop)
   ---------------------------------------------------------
   type: "mcq"    -> trắc nghiệm (options + a = chỉ số đáp án)
   type: "number" -> tự luận, trả lời là số (a = số đúng)
   type: "multi"  -> nhiều ô nhập (answers[], labels[])
   group: nhóm câu hỏi (gắn đoạn văn / lấy mẫu theo nhóm)
   svg:   hình (SVG) hiển thị kèm câu hỏi
   ========================================================= */

/* =========================================================
   HÌNH VẼ RIÊNG CỦA BỘ "ÔN TẬP TRÊN LỚP"
   (các hàm svgClock, svgBalance… dùng chung nằm ở questions.js)
   ========================================================= */

function tlText(x, y, t, size, fill) {
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="' + size + '" font-weight="700" fill="' + (fill || "#1e293b") + '">' + t + "</text>";
}
function tlLine(x1, y1, x2, y2, w) {
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#334155" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
}
function tlFig(w, h, body) {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 ' + w + " " + h + '" role="img">' + body + "</svg>";
}

/* --- Tia số: từ "from" đến "to"; shown = các số hiện sẵn; ask = vị trí dấu ? --- */
function tlNumberLine(from, to, shown, ask) {
  var step = 28, x0 = 20, s = "", W = x0 * 2 + (to - from) * step + 14;
  s += tlLine(x0 - 8, 24, W - 10, 24);
  s += '<polygon points="' + (W - 2) + ",24 " + (W - 12) + ",19 " + (W - 12) + ',29" fill="#334155"/>';
  for (var n = from; n <= to; n++) {
    var x = x0 + (n - from) * step;
    s += tlLine(x, 18, x, 30, 1.8);
    if (n === ask) s += tlText(x, 48, "?", 17, "#dc2626");
    else if (shown.indexOf(n) >= 0) s += tlText(x, 47, n, 13);
  }
  return tlFig(W, 58, s);
}

/* --- Phép tính dọc có ô trống; chữ cái A, B là ô cần điền --- */
function tlColumn(top, op, bottom, result) {
  function row(str, y) {
    var out = "";
    for (var i = 0; i < 2; i++) {
      var ch = str.charAt(i), x = 70 + i * 34;
      if (ch === " " || ch === "") continue;
      if (/[AB]/.test(ch)) {
        out += '<rect x="' + (x - 14) + '" y="' + (y - 21) + '" width="28" height="28" rx="5" fill="#fff7e6" stroke="#b45309" stroke-width="2"/>';
        out += tlText(x, y, ch, 17, "#b45309");
      } else out += tlText(x, y, ch, 23);
    }
    return out;
  }
  return tlFig(150, 132, row(top, 32) + row(bottom, 70) + tlText(34, 52, op, 24) + tlLine(24, 86, 124, 86, 2.4) + row(result, 114));
}

/* --- Tháp số: mỗi ô bằng tổng hai ô ngay dưới; rows từ đỉnh xuống đáy --- */
function tlPyramid(rows) {
  var s = "", w = 46, W = rows[rows.length - 1].length * w + 20;
  rows.forEach(function (row, r) {
    row.forEach(function (v, i) {
      var x = W / 2 - (row.length - 1) * w / 2 + i * w, y = 28 + r * 42, ask = /[A-F]/.test(String(v));
      s += '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (ask ? "#fff7e6" : "#e8f0ff") + '" stroke="' + (ask ? "#b45309" : "#1d4ed8") + '" stroke-width="2"/>';
      s += tlText(x, y + 5, v, 15, ask ? "#b45309" : "#1e293b");
    });
  });
  return tlFig(W, rows.length * 42 + 14, s);
}

/* --- Đoạn thẳng AB có điểm C ở giữa, chia theo đúng tỉ lệ --- */
function tlSegment(a, b) {
  var x = Math.round(20 + 220 * a / (a + b)), s = tlLine(20, 34, 240, 34);
  s += tlLine(20, 26, 20, 42) + tlLine(x, 26, x, 42) + tlLine(240, 26, 240, 42);
  s += '<path d="M20 22 Q' + (20 + x) / 2 + " 4 " + x + " 22 M" + x + " 22 Q" + (x + 240) / 2 + ' 4 240 22" fill="none" stroke="#b45309" stroke-width="1.6"/>';
  s += tlText((20 + x) / 2, 10, a + "cm", 12, "#b45309") + tlText((x + 240) / 2, 10, b + "cm", 12, "#b45309");
  return tlFig(260, 60, s + tlText(20, 56, "A", 13) + tlText(x, 56, "C", 13) + tlText(240, 56, "B", 13));
}

/* --- Đường gấp khúc ABCDE (4 đoạn) --- */
function tlZigzag4(a, b, c, d) {
  var p = [[24, 100], [84, 34], [148, 100], [208, 34], [270, 100]], n = "ABCDE", s = "";
  s += '<polyline points="' + p.join(" ") + '" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>';
  p.forEach(function (q, i) {
    s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.6" fill="#0f172a"/>' + tlText(q[0], q[1] < 60 ? 24 : 120, n.charAt(i), 14);
  });
  [[a, 34, 62], [b, 105, 86], [c, 190, 86], [d, 262, 62]].forEach(function (t) { s += tlText(t[1], t[2], t[0], 13, "#b45309"); });
  return tlFig(296, 128, s);
}

/* --- Các hình để đếm --- */
function tlTriCross() {   // tam giác có đường dọc và đường ngang
  return tlFig(200, 150, tlLine(100, 14, 24, 134) + tlLine(100, 14, 176, 134) + tlLine(24, 134, 176, 134) + tlLine(100, 14, 100, 134) + tlLine(62, 74, 138, 74));
}
function tlTwoSquares() { // hai hình vuông cạnh nhau, mỗi hình có một đường chéo
  return tlFig(220, 120, '<rect x="20" y="15" width="180" height="90" fill="none" stroke="#334155" stroke-width="2.4"/>' + tlLine(110, 15, 110, 105) + tlLine(110, 15, 20, 105) + tlLine(110, 15, 200, 105));
}
function tlTrapezoid(mid) { // hình thang có các đoạn thẳng nối từ một điểm ở đáy
  return tlFig(220, 120, '<polygon points="58,16 162,16 204,104 16,104" fill="none" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>' + tlLine(58, 16, 120, 104) + tlLine(162, 16, 120, 104) + (mid ? tlLine(108, 16, 120, 104) : ""));
}
function tlQuadSplit() {  // tứ giác DGFE bị chia bởi đoạn HI
  return tlFig(230, 130, '<polygon points="30,26 150,26 200,106 30,106" fill="none" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>' + tlLine(94, 26, 74, 106) +
    tlText(24, 18, "D", 13) + tlText(94, 18, "H", 13) + tlText(154, 18, "G", 13) + tlText(24, 124, "E", 13) + tlText(74, 124, "I", 13) + tlText(206, 124, "F", 13));
}

var EXAMS_TRENLOP = {

  /* ====================== MÔN TOÁN ====================== */
  toan: {
    name: "Toán",
    short: "Toán",
    timeLimit: 45,
    deSo: 1,
    parts: [
      {
        id: "tl-toan-p1",
        title: "PHẦN I. TRẮC NGHIỆM (6 điểm)",
        subtitle: "Khoanh vào chữ cái đặt trước đáp án đúng.",
        points: 6,
        pickGroups: [
          { group: "so", pick: 1 },
          { group: "tinh", pick: 1 },
          { group: "chonpt", pick: 1 },
          { group: "dau", pick: 1 },
          { group: "giua", pick: 1 },
          { group: "dungsai", pick: 1 },
          { group: "donvi", pick: 1 },
          { group: "hinh", pick: 1 },
          { group: "ghepso", pick: 1 },
          { group: "tiaso", pick: 1 },
          { group: "can", pick: 1 },
          { group: "ten", pick: 1 },
          { group: "dongho", pick: 1 },
          { group: "thoigian", pick: 1 }
        ],
        questions: [

          /* ---------- Số và cách đếm ---------- */
          { group: "so", q: "Số liền trước của 49 là:",
            options: ["48", "50", "39", "59"], a: 0,
            exp: "Số đứng ngay trước 49 là 48." },

          { group: "so", q: "Số liền sau của số lớn nhất có hai chữ số là:",
            options: ["100", "99", "98", "90"], a: 0,
            exp: "Số lớn nhất có hai chữ số là 99; số liền sau là 100." },

          { group: "so", q: "Số liền trước của 69 là:",
            options: ["68", "70", "59", "79"], a: 0,
            exp: "Số đứng ngay trước 69 là 68." },

          { group: "so", q: "Số 60 là số liền trước của số nào?",
            options: ["61", "59", "70", "50"], a: 0,
            exp: "60 + 1 = 61 nên 60 là số liền trước của 61." },

          { group: "so", q: "Số 90 là số liền trước của số nào?",
            options: ["91", "89", "80", "100"], a: 0,
            exp: "90 + 1 = 91." },

          { group: "so", q: "Số 87 gồm:",
            options: ["8 chục và 7 đơn vị", "7 chục và 8 đơn vị", "8 chục và 8 đơn vị", "7 chục và 7 đơn vị"], a: 0,
            exp: "87 = 8 chục + 7 đơn vị." },

          { group: "so", q: "Trong số 92, chữ số hàng đơn vị là:",
            options: ["2", "9", "90", "20"], a: 0,
            exp: "92 = 9 chục + 2 đơn vị." },

          { group: "so", q: "Số tròn chục liền sau của 70 là:",
            options: ["80", "60", "71", "69"], a: 0,
            exp: "Các số tròn chục: 60, 70, 80 … Số liền sau 70 là 80." },

          { group: "so", q: "Số 95 gồm:",
            options: ["9 chục và 5 đơn vị", "5 chục và 9 đơn vị", "9 chục và 9 đơn vị", "5 chục và 5 đơn vị"], a: 0,
            exp: "95 = 9 chục + 5 đơn vị." },

          { group: "so", q: "Số 47 có chữ số hàng chục là:",
            options: ["4", "7", "40", "70"], a: 0,
            exp: "47 = 4 chục + 7 đơn vị." },

          { group: "so", q: "Số gồm 7 đơn vị và 8 chục là:",
            options: ["87", "78", "70", "80"], a: 0,
            exp: "8 chục + 7 đơn vị = 87." },

          { group: "so", q: "Sắp xếp các số 59, 67, 43, 82 theo thứ tự từ lớn đến bé:",
            options: ["82, 67, 59, 43", "43, 59, 67, 82", "82, 59, 67, 43", "67, 82, 59, 43"], a: 0,
            exp: "So sánh hàng chục: 8 > 6 > 5 > 4." },

          { group: "so", q: "Sắp xếp các số 85, 33, 58, 72 theo thứ tự từ bé đến lớn:",
            options: ["33, 58, 72, 85", "85, 72, 58, 33", "33, 72, 58, 85", "58, 33, 72, 85"], a: 0,
            exp: "So sánh hàng chục: 3 < 5 < 7 < 8." },

          { group: "so", q: "Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 5?",
            options: ["5", "4", "6", "3"], a: 0,
            exp: "Các số là 14, 23, 32, 41, 50 → có 5 số." },

          { group: "so", q: "Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 9 là:",
            options: ["90", "81", "72", "63"], a: 0,
            exp: "Các số có tổng chữ số bằng 9: 18, 27, 36, 45, 54, 63, 72, 81, 90. Số lớn nhất là 90." },

          { group: "so", q: "Hiệu của số tròn chục lớn nhất có hai chữ số và số nhỏ nhất có hai chữ số giống nhau là:",
            options: ["79", "89", "80", "78"], a: 0,
            exp: "Số tròn chục lớn nhất hai chữ số là 90; số nhỏ nhất hai chữ số giống nhau là 11; hiệu = 90 − 11 = 79." },

          /* ---------- Phép tính ---------- */
          { group: "tinh", q: "Số thích hợp điền vào chỗ chấm: … − 35 = 57 là:",
            options: ["92", "91", "22", "32"], a: 0,
            exp: "57 + 35 = 92." },

          { group: "tinh", q: "Hiệu của 90 và 24 là:",
            options: ["66", "76", "75", "86"], a: 0,
            exp: "90 − 24 = 66." },

          { group: "tinh", q: "Tổng của hai số 56 và 9 là:",
            options: ["65", "55", "47", "48"], a: 0,
            exp: "56 + 9 = 65." },

          { group: "tinh", q: "Hiệu của 33 và 8 là:",
            options: ["25", "38", "46", "17"], a: 0,
            exp: "33 − 8 = 25." },

          { group: "tinh", q: "Số thích hợp điền vào chỗ chấm: … − 6 + 2 = 17 là:",
            options: ["21", "9", "13", "25"], a: 0,
            exp: "… − 6 + 2 = 17 → … = 17 + 6 − 2 = 21." },

          { group: "tinh", q: "Kết quả của phép tính 54 − 27 là:",
            options: ["27", "37", "28", "43"], a: 0,
            exp: "54 − 27 = 27." },

          { group: "tinh", q: "Kết quả của phép tính 34 + 17 − 8 là:",
            options: ["43", "53", "44", "48"], a: 0,
            exp: "34 + 17 = 51; 51 − 8 = 43." },

          { group: "tinh", q: "Kết quả của phép tính 92 − 45 là:",
            options: ["47", "57", "37", "53"], a: 0,
            exp: "92 − 45 = 47." },

          { group: "tinh", q: "Kết quả của phép tính 48 + 47 là:",
            options: ["95", "85", "91", "105"], a: 0,
            exp: "48 + 47 = 95." },

          { group: "chonpt", q: "Phép tính nào dưới đây có kết quả không bằng 13?",
            options: ["7 + 7", "8 + 5", "4 + 9", "65 − 52"], a: 0,
            exp: "7 + 7 = 14; các phép còn lại đều bằng 13." },

          { group: "chonpt", q: "Phép trừ nào dưới đây có kết quả lớn nhất?",
            options: ["15 − 7", "11 − 5", "12 − 5", "13 − 8"], a: 0,
            exp: "15 − 7 = 8; 11 − 5 = 6; 12 − 5 = 7; 13 − 8 = 5." },

          { group: "tinh", q: "Kết quả của phép tính 52 − 8 + 26 là:",
            options: ["70", "44", "60", "80"], a: 0,
            exp: "52 − 8 = 44; 44 + 26 = 70." },

          { group: "tinh", q: "Kết quả của phép tính 37 + 25 − 13 là:",
            options: ["49", "59", "39", "29"], a: 0,
            exp: "37 + 25 = 62; 62 − 13 = 49." },

          { group: "tinh", q: "Kết quả của phép tính 90 − 38 − 45 là:",
            options: ["7", "17", "27", "37"], a: 0,
            exp: "90 − 38 = 52; 52 − 45 = 7." },

          /* ---------- Điền dấu ---------- */
          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 26 + 37 … 98 − 45 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "26 + 37 = 63; 98 − 45 = 53; 63 > 53." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 24 − 3 … 19 − 9 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "24 − 3 = 21; 19 − 9 = 10; 21 > 10." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 39 + 47 … 47 + 47 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "39 + 47 = 86; 47 + 47 = 94; 86 < 94." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 58 + 37 … 38 + 57 là:",
            options: ["=", ">", "<", "Không có"], a: 0,
            exp: "58 + 37 = 95 và 38 + 57 = 95 → hai vế bằng nhau." },

          /* ---------- Đúng / Sai ---------- */
          { group: "dungsai", q: "Phát biểu “39 + 47 < 47 + 47” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "39 + 47 = 86; 47 + 47 = 94 → 86 < 94 (đúng)." },

          { group: "dungsai", q: "Phát biểu “58 + 37 > 38 + 57” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "58 + 37 = 95; 38 + 57 = 95 → hai vế bằng nhau (sai)." },

          { group: "dungsai", q: "Phát biểu “19 + 57 = 16 + 66” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "19 + 57 = 76; 16 + 66 = 82 → hai vế khác nhau (sai)." },

          { group: "dungsai", q: "Phát biểu “Một ngày có 24 giờ” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "Một ngày có 24 giờ (đúng)." },

          { group: "dungsai", q: "Phát biểu “Một giờ có 24 phút” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "Một giờ có 60 phút (sai)." },

          { group: "dungsai", q: "Phát biểu “Tháng 3 có 30 ngày” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "Tháng 3 có 31 ngày (sai)." },

          { group: "dungsai", q: "Phát biểu “68 l − 45 l = 23 l” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "68 − 45 = 23 (đúng)." },

          { group: "dungsai", q: "Phát biểu “8cm + 7cm = 14cm” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "8 + 7 = 15 (sai)." },

          { group: "dungsai", q: "Phát biểu “10 cân sắt nặng bằng 10kg giấy” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "10 cân sắt = 10 kg, bằng khối lượng 10 kg giấy (đúng)." },

          { group: "dungsai", q: "Phát biểu “Con gà 2kg nặng hơn con voi 100kg” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "2kg < 100kg nên con gà nhẹ hơn con voi (sai)." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 19 + 57 … 16 + 66 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "19 + 57 = 76; 16 + 66 = 82; 76 < 82." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 36kg + 7kg … 46kg + 5kg là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "36 + 7 = 43; 46 + 5 = 51; 43 < 51." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 57kg + 16kg … 49kg + 24kg là:",
            options: ["=", ">", "<", "Không có"], a: 0,
            exp: "57 + 16 = 73; 49 + 24 = 73 → hai vế bằng nhau." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 45 + 7 … 62 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "45 + 7 = 52; 52 < 62." },

          /* ---------- Đơn vị ---------- */
          { group: "donvi", q: "Kết quả của phép tính 32cm + 10cm là:",
            options: ["42cm", "33cm", "43cm", "42dm"], a: 0,
            exp: "32 + 10 = 42 cm." },

          { group: "donvi", q: "Một thanh gỗ dài 45cm, cắt đi 19cm còn lại bao nhiêu?",
            options: ["26cm", "23cm", "24cm", "25cm"], a: 0,
            exp: "45 − 19 = 26 cm." },

          { group: "donvi", q: "Kết quả của phép tính 20cm + 4cm là:",
            options: ["24cm", "24dm", "16cm", "204cm"], a: 0,
            exp: "20 + 4 = 24 cm." },

          { group: "donvi", q: "Kết quả của phép tính 72l − 27l là:",
            options: ["45l", "55l", "45kg", "35l"], a: 0,
            exp: "72 − 27 = 45 l." },

          { group: "donvi", q: "Kết quả của phép tính 32kg + 48kg − 23kg là:",
            options: ["57kg", "47kg", "67kg", "37kg"], a: 0,
            exp: "32 + 48 = 80; 80 − 23 = 57 kg." },

          { group: "donvi", q: "Kết quả của phép tính 67kg − 43kg + 27kg là:",
            options: ["51kg", "61kg", "41kg", "71kg"], a: 0,
            exp: "67 − 43 = 24; 24 + 27 = 51 kg." },

          { group: "donvi", q: "Kết quả của phép tính 30cm + 6cm là:",
            options: ["36cm", "24cm", "36dm", "306cm"], a: 0,
            exp: "30 + 6 = 36 cm." },

          /* ---------- Hình học ---------- */
          { group: "hinh", q: "Đoạn thẳng AB có AC = 27cm, CB = 33cm. Đoạn thẳng AB dài:",
            options: ["60cm", "50cm", "51cm", "45cm"], a: 0,
            svg: '<svg class="qh-svg qh-fig" viewBox="0 0 260 60" role="img">' +
                 '<line x1="20" y1="34" x2="240" y2="34" stroke="#334155" stroke-width="2"/>' +
                 '<line x1="20" y1="26" x2="20" y2="42" stroke="#334155" stroke-width="2"/>' +
                 '<line x1="130" y1="26" x2="130" y2="42" stroke="#334155" stroke-width="2"/>' +
                 '<line x1="240" y1="26" x2="240" y2="42" stroke="#334155" stroke-width="2"/>' +
                 '<path d="M20 22 Q75 4 130 22" fill="none" stroke="#b45309" stroke-width="1.6"/>' +
                 '<path d="M130 22 Q185 4 240 22" fill="none" stroke="#b45309" stroke-width="1.6"/>' +
                 '<text x="75" y="10" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309" font-family="Arial">27cm</text>' +
                 '<text x="185" y="10" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309" font-family="Arial">33cm</text>' +
                 '<text x="20" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">A</text>' +
                 '<text x="130" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">C</text>' +
                 '<text x="240" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">B</text>' +
                 '</svg>',
            exp: "AB = AC + CB = 27 + 33 = 60 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 4cm, 2cm, 5cm là:",
            options: ["11cm", "6cm", "7cm", "9cm"], a: 0,
            svg: svgZigzag("4cm", "2cm", "5cm"),
            exp: "4 + 2 + 5 = 11 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 5cm, 4cm, 7cm là:",
            options: ["16cm", "14cm", "17cm", "11cm"], a: 0,
            svg: svgZigzag("5cm", "4cm", "7cm"),
            exp: "5 + 4 + 7 = 16 cm." },

          { group: "hinh", q: "Hình bên có bao nhiêu đoạn thẳng?",
            options: ["6", "4", "5", "3"], a: 0,
            svg: svgSeg(4),
            exp: "Bốn điểm trên đường thẳng tạo thành 6 đoạn thẳng." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình tứ giác?",
            options: ["3", "2", "4", "5"], a: 0,
            svg: svgQuad1(),
            exp: "Có 2 hình thang nhỏ và 1 hình thang lớn → 3 tứ giác." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình tam giác?",
            options: ["2", "1", "3", "4"], a: 0,
            svg: svgRect1(),
            exp: "Đường chéo chia hình chữ nhật thành 2 tam giác." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình vuông?",
            options: ["5", "4", "6", "3"], a: 0,
            svg: svgSquares(),
            exp: "Có 4 hình vuông nhỏ và 1 hình vuông lớn → 5 hình vuông." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình tam giác?",
            options: ["3", "2", "4", "5"], a: 0,
            svg: svgTri1(),
            exp: "Các tam giác là ABH, AHC và ABC → 3 tam giác." },

          /* ---------- Ghép số ---------- */
          { group: "ghepso", q: "Ghép hai trong ba số 6, 3, 0 được các số có hai chữ số là:",
            options: ["30, 36, 60, 63", "30, 36, 63, 66", "3, 6, 30, 60", "03, 06, 30, 60"], a: 0,
            exp: "Các số ghép được: 30, 36, 60, 63 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số ghép từ 6, 3, 0 là:",
            options: ["33", "27", "30", "36"], a: 0,
            exp: "Số lớn nhất là 63, số bé nhất là 30 → hiệu = 63 − 30 = 33." },

          /* ---------- Tia số ---------- */
          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 45; 46; 47; …; 49; 50 là:",
            options: ["48", "44", "49", "51"], a: 0,
            exp: "Dãy tăng dần 1: 45, 46, 47, 48, 49, 50." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 70; 71; 72; …; 74; 75; 76 là:",
            options: ["73", "74", "72", "75"], a: 0,
            exp: "Dãy tăng dần 1: 70, 71, 72, 73, 74, 75, 76." },

          /* ---------- Cân đỗ ---------- */
          { group: "can", q: "Con gà nặng bao nhiêu ki-lô-gam?",
            options: ["2kg", "1kg", "3kg", "5kg"], a: 0,
            svg: svgBalance([{ left: ["Gà"], right: ["1kg", "1kg"] }]),
            exp: "Con gà cân bằng 2 quả 1kg → con gà nặng 2kg." },

          { group: "can", q: "Con chó nặng bao nhiêu ki-lô-gam?",
            options: ["7kg", "5kg", "2kg", "10kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "5kg"] }, { left: ["Gà"], right: ["1kg", "1kg"] }]),
            exp: "Con gà nặng 2kg; con chó = con gà + 5kg = 7kg." },

          { group: "can", q: "Quả dưa hấu nặng bao nhiêu ki-lô-gam? (Biết 2 quả lê nặng 2kg)",
            options: ["5kg", "3kg", "2kg", "7kg"], a: 0,
            svg: svgBalance([{ left: ["Dưa"], right: ["Lê", "Lê", "3kg"] }]),
            exp: "Dưa hấu = 2 quả lê + 3kg = 2 + 3 = 5kg." },

          /* ---------- Thời gian ---------- */
          { group: "thoigian", q: "21 giờ còn được gọi là:",
            options: ["9 giờ tối", "9 giờ sáng", "3 giờ chiều", "4 giờ chiều"], a: 0,
            exp: "21 − 12 = 9 → 9 giờ tối." },

          { group: "thoigian", q: "16 giờ còn được gọi là:",
            options: ["4 giờ chiều", "6 giờ chiều", "4 giờ sáng", "16 giờ chiều"], a: 0,
            exp: "16 − 12 = 4 → 4 giờ chiều." },

          { group: "thoigian", q: "14 giờ còn được gọi là:",
            options: ["2 giờ chiều", "4 giờ chiều", "2 giờ sáng", "14 giờ chiều"], a: 0,
            exp: "14 − 12 = 2 → 2 giờ chiều." },

          { group: "thoigian", q: "19 giờ còn được gọi là:",
            options: ["7 giờ tối", "9 giờ tối", "7 giờ sáng", "19 giờ tối"], a: 0,
            exp: "19 − 12 = 7 → 7 giờ tối." },

          { group: "thoigian", q: "Một ngày có bao nhiêu giờ?",
            options: ["24", "12", "8", "10"], a: 0,
            exp: "Một ngày có 24 giờ." },

          { group: "thoigian", q: "Một giờ có bao nhiêu phút?",
            options: ["60", "10", "30", "100"], a: 0,
            exp: "Một giờ có 60 phút." },

          { group: "thoigian", q: "Tháng 1 có bao nhiêu ngày?",
            options: ["31", "28", "29", "30"], a: 0,
            exp: "Tháng 1 có 31 ngày." },

          { group: "thoigian", q: "Ngày 10 tháng 3 là thứ Tư. Ngày 18 tháng 3 là thứ:",
            options: ["Thứ Năm", "Thứ Tư", "Thứ Ba", "Thứ Sáu"], a: 0,
            exp: "Từ 10 đến 18 là 8 ngày; 8 = 7 + 1 nên ngày 18 là thứ Năm." },

          { group: "thoigian", q: "Hôm nay là thứ Năm ngày 14 tháng 12. Thứ Tư tuần sau là ngày:",
            options: ["20", "21", "22", "23"], a: 0,
            exp: "Thứ Tư tuần sau cách thứ Năm hôm nay 6 ngày → 14 + 6 = 20." },

          { group: "thoigian", q: "Hôm nay là thứ Ba ngày 15 tháng 6. Thứ Ba tuần trước là ngày:",
            options: ["8 tháng 6", "7 tháng 6", "9 tháng 6", "6 tháng 6"], a: 0,
            exp: "15 − 7 = 8 tháng 6." },

          { group: "thoigian", q: "Khoảng thời gian nào dưới đây dài nhất?",
            options: ["1 tháng", "1 tuần", "1 ngày", "1 giờ"], a: 0,
            exp: "1 tháng dài nhất." },

          { group: "thoigian", q: "Tuấn đến trường lúc 7 giờ sáng và về nhà lúc 5 giờ chiều. Tuấn ở trường bao nhiêu giờ?",
            options: ["10 giờ", "2 giờ", "12 giờ", "6 giờ"], a: 0,
            exp: "5 giờ chiều = 17 giờ; 17 − 7 = 10 giờ." },

          /* ---------- Tên gọi trong phép tính ---------- */
          { group: "ten", q: "Trong phép tính 38 = 65 − 27, số 65 được gọi là:",
            options: ["Số bị trừ", "Hiệu", "Số trừ", "Tổng"], a: 0,
            exp: "Số đứng trước dấu trừ gọi là số bị trừ." },

          { group: "ten", q: "Trong phép tính 56 − 23 = 33, số 56 được gọi là:",
            options: ["Số bị trừ", "Số hạng", "Hiệu", "Số trừ"], a: 0,
            exp: "Số đứng trước dấu trừ gọi là số bị trừ." },

          { group: "ten", q: "Trong phép tính 25 = 18 + 7, số 25 được gọi là:",
            options: ["Tổng", "Hiệu", "Số hạng", "Số bị trừ"], a: 0,
            exp: "Kết quả của phép cộng gọi là tổng." },

          { group: "ten", q: "Trong phép tính 65 − 47 = 18, số 47 được gọi là:",
            options: ["Số trừ", "Số bị trừ", "Hiệu", "Tổng"], a: 0,
            exp: "Số đứng sau dấu trừ gọi là số trừ." },

          { group: "ten", q: "Phép tính 36 + 12 = 48 có các số hạng là:",
            options: ["36 và 12", "36 và 48", "12 và 48", "48"], a: 0,
            exp: "Các số cộng lại (36 và 12) gọi là số hạng." },

          /* ---------- Bổ sung: số ---------- */
          { group: "so", q: "Số liền sau của số lớn nhất có hai chữ số khác nhau là:",
            options: ["99", "98", "97", "96"], a: 0,
            exp: "Số lớn nhất có hai chữ số khác nhau là 98; số liền sau là 99." },

          { group: "so", q: "Số 95 đọc là:",
            options: ["chín mươi lăm", "chín mươi năm", "chín năm", "năm mươi chín"], a: 0,
            exp: "95 đọc là chín mươi lăm." },

          /* ---------- Chọn phép tính theo điều kiện ---------- */
          { group: "chonpt", q: "Số liền trước của 66 là kết quả của phép tính nào?",
            options: ["29 + 36", "17 + 58", "82 − 37", "91 − 36"], a: 0,
            exp: "Số liền trước của 66 là 65; 29 + 36 = 65." },

          { group: "chonpt", q: "Phép tính có kết quả là số liền sau của 74 là:",
            options: ["91 − 16", "29 + 56", "47 + 27", "82 − 9"], a: 0,
            exp: "Số liền sau của 74 là 75; 91 − 16 = 75." },

          { group: "chonpt", q: "Hiệu lớn nhất trong các phép tính sau là:",
            options: ["82 − 48", "28 − 17", "75 − 59", "39 − 6"], a: 0,
            exp: "82 − 48 = 34; 28 − 17 = 11; 75 − 59 = 16; 39 − 6 = 33. Lớn nhất là 34." },

          { group: "chonpt", q: "Phép tính có kết quả bé nhất là:",
            options: ["36 + 17", "29 + 28", "24 + 34", "56 + 3"], a: 0,
            exp: "36 + 17 = 53; 29 + 28 = 57; 24 + 34 = 58; 56 + 3 = 59. Bé nhất là 53." },

          { group: "chonpt", q: "Phép tính có kết quả lớn nhất là:",
            options: ["88 − 36", "54 − 15", "61 − 27", "92 − 43"], a: 0,
            exp: "88 − 36 = 52; 54 − 15 = 39; 61 − 27 = 34; 92 − 43 = 49. Lớn nhất là 52." },

          { group: "chonpt", q: "92 là tổng của hai số nào?",
            options: ["45 và 47", "32 và 50", "36 và 46", "37 và 45"], a: 0,
            exp: "45 + 47 = 92; các cặp còn lại đều có tổng bằng 82." },

          { group: "chonpt", q: "Tổng nào dưới đây bé hơn 56?",
            options: ["35 + 7", "50 + 8", "49 + 7", "36 + 29"], a: 0,
            exp: "35 + 7 = 42 < 56; 50 + 8 = 58; 49 + 7 = 56; 36 + 29 = 65." },

          { group: "chonpt", q: "Kết quả của 65 − 47 bằng kết quả của phép tính nào?",
            options: ["79 − 61", "22 − 12", "9 + 15", "41 − 25"], a: 0,
            exp: "65 − 47 = 18 và 79 − 61 = 18." },

          { group: "chonpt", q: "Phép tính nào dưới đây có kết quả đúng?",
            options: ["73 − 65 = 8", "9 + 8 = 16", "49 + 46 = 85", "48 + 47 = 85"], a: 0,
            exp: "73 − 65 = 8 (đúng); 9 + 8 = 17; 49 + 46 = 95; 48 + 47 = 95." },

          { group: "chonpt", q: "Ga-ra chỉ dành cho xe gắn phép tính có kết quả bằng 7. Xe nào đã đỗ sai chỗ?",
            options: ["Xe gắn 14 − 5", "Xe gắn 15 − 8", "Xe gắn 13 − 6", "Xe gắn 11 − 4"], a: 0,
            exp: "14 − 5 = 9; ba phép tính còn lại đều bằng 7." },

          /* ---------- Điền số ở giữa ---------- */
          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 17 + 25 < … < 95 − 40 là:",
            options: ["43", "42", "64", "55"], a: 0,
            exp: "17 + 25 = 42; 95 − 40 = 55. Số lớn hơn 42 và bé hơn 55 là 43." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 28 + 18 < … < 75 − 27 là:",
            options: ["47", "42", "44", "55"], a: 0,
            exp: "28 + 18 = 46; 75 − 27 = 48. Số ở giữa là 47." },

          { group: "giua", q: "Số tròn chục thích hợp điền vào chỗ chấm: 48 < … < 52 là:",
            options: ["50", "51", "49", "67"], a: 0,
            exp: "Giữa 48 và 52 có 49, 50, 51; số tròn chục là 50." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 81 − 19 > … > 24 + 36 là:",
            options: ["61", "41", "71", "51"], a: 0,
            exp: "81 − 19 = 62; 24 + 36 = 60. Số ở giữa là 61." },

          { group: "giua", q: "Các số có thể điền vào chỗ chấm: 12 − 3 < 8 + … < 4 + 9 là:",
            options: ["2, 3, 4", "1, 2, 3", "3, 4, 5", "1, 3, 6"], a: 0,
            exp: "12 − 3 = 9; 4 + 9 = 13. 8 + 2 = 10, 8 + 3 = 11, 8 + 4 = 12 đều nằm giữa 9 và 13." },

          /* ---------- Đồng hồ ---------- */
          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["9 giờ 30 phút", "6 giờ 9 phút", "10 giờ 30 phút", "9 giờ 6 phút"], a: 0,
            svg: svgClock(9, 30),
            exp: "Kim giờ ở giữa 9 và 10, kim phút chỉ vào 6 → 9 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["1 giờ 30 phút", "6 giờ 5 phút", "2 giờ 30 phút", "6 giờ 1 phút"], a: 0,
            svg: svgClock(1, 30),
            exp: "Kim giờ ở giữa 1 và 2, kim phút chỉ vào 6 → 1 giờ 30 phút." },

          { group: "dongho", q: "Bây giờ là buổi chiều. Viết theo kiểu 24 giờ, đồng hồ bên chỉ:",
            options: ["16 giờ 30 phút", "4 giờ 30 phút", "16 giờ 6 phút", "4 giờ 6 phút"], a: 0,
            svg: svgClock(4, 30),
            exp: "Đồng hồ chỉ 4 giờ 30 phút; buổi chiều là 16 giờ 30 phút." },

          { group: "dongho", q: "Buổi tối, Tú đi ngủ lúc mấy giờ (viết theo kiểu 24 giờ)?",
            options: ["21 giờ 30 phút", "9 giờ 6 phút", "22 giờ 30 phút", "9 giờ 30 phút"], a: 0,
            svg: svgClock(9, 30),
            exp: "Đồng hồ chỉ 9 giờ 30 phút; buổi tối là 21 giờ 30 phút." },

          { group: "dongho", q: "Vào buổi chiều, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["14:00", "16:00", "20:00", "23:00"], a: 0,
            svg: svgClock(2, 0),
            exp: "2 giờ chiều = 14 giờ." },

          { group: "dongho", q: "Vào buổi chiều, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["16:00", "14:00", "20:00", "23:00"], a: 0,
            svg: svgClock(4, 0),
            exp: "4 giờ chiều = 16 giờ." },

          { group: "dongho", q: "Vào buổi tối, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["20:00", "14:00", "16:00", "23:00"], a: 0,
            svg: svgClock(8, 0),
            exp: "8 giờ tối = 20 giờ." },

          { group: "dongho", q: "Vào buổi đêm, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["23:00", "14:00", "16:00", "20:00"], a: 0,
            svg: svgClock(11, 0),
            exp: "11 giờ đêm = 23 giờ." },

          { group: "dongho", q: "Vào buổi tối, đồng hồ bên chỉ mấy giờ?",
            options: ["19 giờ hay 7 giờ tối", "17 giờ hay 5 giờ tối", "20 giờ hay 8 giờ tối", "21 giờ hay 9 giờ tối"], a: 0,
            svg: svgClock(7, 0),
            exp: "Kim giờ chỉ 7, kim phút chỉ 12 → 7 giờ tối hay 19 giờ." },

          /* ---------- Tia số có hình ---------- */
          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["76", "77", "75", "73"], a: 0,
            svg: tlNumberLine(70, 80, [70, 71, 72, 78, 79, 80], 76),
            exp: "Đếm tiếp trên tia số: 72, 73, 74, 75, 76." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["65", "63", "64", "66"], a: 0,
            svg: tlNumberLine(60, 70, [60, 61, 62, 67, 68, 69], 65),
            exp: "Đếm tiếp trên tia số: 62, 63, 64, 65." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["90", "89", "91", "92"], a: 0,
            svg: tlNumberLine(90, 100, [93, 99], 90),
            exp: "Đếm lùi từ 93: 92, 91, 90." },

          /* ---------- Hình học (bổ sung) ---------- */
          { group: "hinh", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["21cm", "16cm", "20cm", "22cm"], a: 0,
            svg: tlZigzag4("6cm", "4cm", "6cm", "5cm"),
            exp: "6 + 4 + 6 + 5 = 21 cm." },

          { group: "hinh", q: "Hình bên có mấy hình tứ giác?",
            options: ["3", "2", "4", "1"], a: 0,
            svg: tlTriCross(),
            exp: "Có 2 tứ giác nhỏ và 1 tứ giác lớn ghép từ hai tứ giác nhỏ → 3 tứ giác." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình vuông và hình tam giác?",
            options: ["2 hình vuông và 5 hình tam giác", "2 hình vuông và 4 hình tam giác", "3 hình vuông và 4 hình tam giác"], a: 0,
            svg: tlTwoSquares(),
            exp: "Có 2 hình vuông; 4 tam giác nhỏ và 1 tam giác lớn → 5 tam giác." },

          { group: "hinh", q: "Hình bên có số hình tứ giác là:",
            options: ["3", "1", "2", "4"], a: 0,
            svg: tlTrapezoid(false),
            exp: "Có 2 tứ giác, mỗi tứ giác ghép từ hai tam giác cạnh nhau, và 1 hình lớn → 3 tứ giác." },

          { group: "hinh", q: "Hình bên có số hình tam giác là:",
            options: ["5", "3", "4", "6"], a: 0,
            svg: tlTrapezoid(true),
            exp: "Có 4 tam giác nhỏ và 1 tam giác ghép từ hai tam giác ở giữa → 5 tam giác." },

          { group: "hinh", q: "Hình bên có số hình tứ giác là:",
            options: ["5", "3", "4", "2"], a: 0,
            svg: tlTrapezoid(true),
            exp: "Ghép 2 tam giác ở bên trái, ghép 2 tam giác ở bên phải, ghép 3 tam giác từ bên trái, ghép 3 tam giác từ bên phải và cả hình lớn → 5 tứ giác." },

          { group: "hinh", q: "Hình bên có bao nhiêu đoạn thẳng?",
            options: ["9", "7", "8", "6"], a: 0,
            svg: tlQuadSplit(),
            exp: "DH, HG, DG; EI, IF, EF; DE, HI, GF → 9 đoạn thẳng." },

          /* ---------- Cân nặng, thời gian (bổ sung) ---------- */
          { group: "can", q: "Con chó nặng hơn con gà bao nhiêu ki-lô-gam?",
            options: ["5kg", "2kg", "7kg", "3kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "5kg"] }, { left: ["Gà"], right: ["1kg", "1kg"] }]),
            exp: "Gà nặng 2kg, chó nặng 7kg; 7 − 2 = 5 kg." },

          { group: "dungsai", q: "Phát biểu “Túi gạo 12kg nhẹ hơn túi ngô 21kg” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "12 < 21 nên túi gạo nhẹ hơn (đúng)." },

          { group: "thoigian", q: "Hôm nay là thứ Ba ngày 23 tháng 4. Thứ Ba tuần sau là ngày:",
            options: ["30 tháng 4", "29 tháng 4", "1 tháng 5", "16 tháng 4"], a: 0,
            exp: "23 + 7 = 30 → ngày 30 tháng 4." },

          { group: "thoigian", q: "Hôm nay là thứ Ba ngày 23 tháng 4. Ngày 1 tháng 5 cùng năm là thứ:",
            options: ["Thứ Tư", "Thứ Ba", "Thứ Năm", "Thứ Hai"], a: 0,
            exp: "Ngày 30 tháng 4 là thứ Ba. Tháng 4 có 30 ngày nên ngày 1 tháng 5 là thứ Tư." },

          /* =====  CÂU THAY SỐ: giữ nguyên dạng đề trên lớp, chỉ đổi số  ===== */
          { group: "so", q: "Số liền trước của 36 là:",
            options: ["35", "37", "26", "46"], a: 0,
            exp: "Số đứng ngay trước 36 là 35." },

          { group: "so", q: "Số liền trước của 61 là:",
            options: ["60", "62", "51", "71"], a: 0,
            exp: "Số đứng ngay trước 61 là 60." },

          { group: "so", q: "Số liền trước của 85 là:",
            options: ["84", "86", "75", "95"], a: 0,
            exp: "Số đứng ngay trước 85 là 84." },

          { group: "so", q: "Số 86 là số liền trước của số nào?",
            options: ["87", "85", "88", "76"], a: 0,
            exp: "86 + 1 = 87 nên 86 là số liền trước của 87." },

          { group: "so", q: "Số 34 là số liền trước của số nào?",
            options: ["35", "33", "36", "24"], a: 0,
            exp: "34 + 1 = 35 nên 34 là số liền trước của 35." },

          { group: "so", q: "Số 49 là số liền trước của số nào?",
            options: ["50", "48", "51", "39"], a: 0,
            exp: "49 + 1 = 50 nên 49 là số liền trước của 50." },

          { group: "so", q: "Số 89 gồm:",
            options: ["8 chục và 9 đơn vị", "9 chục và 8 đơn vị", "8 chục và 8 đơn vị", "9 chục và 9 đơn vị"], a: 0,
            exp: "89 = 8 chục + 9 đơn vị." },

          { group: "so", q: "Số 98 gồm:",
            options: ["9 chục và 8 đơn vị", "8 chục và 9 đơn vị", "9 chục và 9 đơn vị", "8 chục và 8 đơn vị"], a: 0,
            exp: "98 = 9 chục + 8 đơn vị." },

          { group: "so", q: "Số 51 gồm:",
            options: ["5 chục và 1 đơn vị", "1 chục và 5 đơn vị", "5 chục và 5 đơn vị", "1 chục và 1 đơn vị"], a: 0,
            exp: "51 = 5 chục + 1 đơn vị." },

          { group: "so", q: "Số gồm 2 đơn vị và 3 chục là:",
            options: ["32", "23", "30", "20"], a: 0,
            exp: "3 chục + 2 đơn vị = 32." },

          { group: "so", q: "Số gồm 2 đơn vị và 6 chục là:",
            options: ["62", "26", "60", "20"], a: 0,
            exp: "6 chục + 2 đơn vị = 62." },

          { group: "so", q: "Số gồm 1 đơn vị và 9 chục là:",
            options: ["91", "19", "90", "10"], a: 0,
            exp: "9 chục + 1 đơn vị = 91." },

          { group: "so", q: "Trong số 96, chữ số hàng đơn vị là:",
            options: ["6", "9", "90", "60"], a: 0,
            exp: "96 = 9 chục + 6 đơn vị." },

          { group: "so", q: "Trong số 57, chữ số hàng đơn vị là:",
            options: ["7", "5", "50", "70"], a: 0,
            exp: "57 = 5 chục + 7 đơn vị." },

          { group: "so", q: "Số tròn chục liền sau của 40 là:",
            options: ["50", "30", "41", "39"], a: 0,
            exp: "Các số tròn chục: 30, 40, 50. Số liền sau 40 là 50." },

          { group: "so", q: "Số tròn chục liền sau của 80 là:",
            options: ["90", "70", "81", "79"], a: 0,
            exp: "Các số tròn chục: 70, 80, 90. Số liền sau 80 là 90." },

          { group: "so", q: "Sắp xếp các số 86, 72, 69, 29 theo thứ tự từ bé đến lớn:",
            options: ["29, 69, 72, 86", "86, 72, 69, 29", "29, 72, 69, 86", "69, 29, 72, 86"], a: 0,
            exp: "So sánh hàng chục: 2 < 6 < 7 < 8." },

          { group: "so", q: "Sắp xếp các số 95, 31, 76, 66 theo thứ tự từ bé đến lớn:",
            options: ["31, 66, 76, 95", "95, 76, 66, 31", "31, 76, 66, 95", "66, 31, 76, 95"], a: 0,
            exp: "So sánh hàng chục: 3 < 6 < 7 < 9." },

          { group: "so", q: "Sắp xếp các số 38, 52, 67, 79 theo thứ tự từ lớn đến bé:",
            options: ["79, 67, 52, 38", "38, 52, 67, 79", "79, 52, 67, 38", "67, 79, 52, 38"], a: 0,
            exp: "So sánh hàng chục: 7 > 6 > 5 > 3." },

          { group: "so", q: "Sắp xếp các số 97, 58, 69, 49 theo thứ tự từ lớn đến bé:",
            options: ["97, 69, 58, 49", "49, 58, 69, 97", "97, 58, 69, 49", "69, 97, 58, 49"], a: 0,
            exp: "So sánh hàng chục: 9 > 6 > 5 > 4." },

          { group: "so", q: "Sắp xếp các số 59, 82, 37, 28 theo thứ tự từ bé đến lớn:",
            options: ["28, 37, 59, 82", "82, 59, 37, 28", "28, 59, 37, 82", "37, 28, 59, 82"], a: 0,
            exp: "So sánh hàng chục: 2 < 3 < 5 < 8." },

          { group: "so", q: "Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 4?",
            options: ["4", "3", "5", "6"], a: 0,
            exp: "Các số là 13, 22, 31, 40 → có 4 số." },

          { group: "so", q: "Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 3?",
            options: ["3", "2", "4", "5"], a: 0,
            exp: "Các số là 12, 21, 30 → có 3 số." },

          { group: "so", q: "Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 8?",
            options: ["8", "7", "9", "10"], a: 0,
            exp: "Các số là 17, 26, 35, 44, 53, 62, 71, 80 → có 8 số." },

          { group: "so", q: "Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 7 là:",
            options: ["70", "61", "52", "16"], a: 0,
            exp: "Chữ số hàng chục lớn nhất có thể là 7, hàng đơn vị là 0 → số 70." },

          { group: "so", q: "Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 8 là:",
            options: ["80", "71", "62", "17"], a: 0,
            exp: "Chữ số hàng chục lớn nhất có thể là 8, hàng đơn vị là 0 → số 80." },

          { group: "so", q: "Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 6 là:",
            options: ["60", "51", "42", "15"], a: 0,
            exp: "Chữ số hàng chục lớn nhất có thể là 6, hàng đơn vị là 0 → số 60." },

          { group: "tinh", q: "Hiệu của 82 và 45 là:",
            options: ["37", "47", "38", "39"], a: 0,
            exp: "82 − 45 = 37." },

          { group: "tinh", q: "Hiệu của 97 và 68 là:",
            options: ["29", "39", "38", "49"], a: 0,
            exp: "97 − 68 = 29." },

          { group: "tinh", q: "Hiệu của 86 và 77 là:",
            options: ["9", "11", "29", "10"], a: 0,
            exp: "86 − 77 = 9." },

          { group: "tinh", q: "Tổng của hai số 69 và 16 là:",
            options: ["85", "87", "75", "86"], a: 0,
            exp: "69 + 16 = 85." },

          { group: "tinh", q: "Tổng của hai số 24 và 17 là:",
            options: ["41", "42", "61", "39"], a: 0,
            exp: "24 + 17 = 41." },

          { group: "tinh", q: "Tổng của hai số 27 và 44 là:",
            options: ["71", "61", "70", "91"], a: 0,
            exp: "27 + 44 = 71." },

          { group: "tinh", q: "Số thích hợp điền vào chỗ chấm: … − 26 = 58 là:",
            options: ["84", "82", "94", "93"], a: 0,
            exp: "58 + 26 = 84." },

          { group: "tinh", q: "Số thích hợp điền vào chỗ chấm: … − 12 = 28 là:",
            options: ["40", "39", "30", "49"], a: 0,
            exp: "28 + 12 = 40." },

          { group: "tinh", q: "Số thích hợp điền vào chỗ chấm: … − 44 = 28 là:",
            options: ["72", "62", "70", "81"], a: 0,
            exp: "28 + 44 = 72." },

          { group: "tinh", q: "Kết quả của phép tính 86 − 49 là:",
            options: ["37", "35", "38", "46"], a: 0,
            exp: "86 − 49 = 37." },

          { group: "tinh", q: "Kết quả của phép tính 34 + 7 là:",
            options: ["41", "43", "61", "42"], a: 0,
            exp: "34 + 7 = 41." },

          { group: "tinh", q: "Kết quả của phép tính 51 + 29 là:",
            options: ["80", "78", "70", "90"], a: 0,
            exp: "51 + 29 = 80." },

          { group: "tinh", q: "Kết quả của phép tính 75 − 28 là:",
            options: ["47", "67", "57", "37"], a: 0,
            exp: "75 − 28 = 47." },

          { group: "tinh", q: "Kết quả của phép tính 60 + 6 là:",
            options: ["66", "86", "76", "68"], a: 0,
            exp: "60 + 6 = 66." },

          { group: "tinh", q: "Kết quả của phép tính 87 − 23 − 48 là:",
            options: ["16", "6", "14", "18"], a: 0,
            exp: "87 − 23 = 64; 64 − 48 = 16." },

          { group: "tinh", q: "Kết quả của phép tính 35 + 22 − 22 là:",
            options: ["35", "25", "33", "37"], a: 0,
            exp: "35 + 22 = 57; 57 − 22 = 35." },

          { group: "tinh", q: "Kết quả của phép tính 45 + 7 − 25 là:",
            options: ["27", "37", "26", "47"], a: 0,
            exp: "45 + 7 = 52; 52 − 25 = 27." },

          { group: "tinh", q: "Kết quả của phép tính 47 − 30 + 24 là:",
            options: ["41", "43", "42", "31"], a: 0,
            exp: "47 − 30 = 17; 17 + 24 = 41." },

          { group: "tinh", q: "Kết quả của phép tính 52 − 13 + 25 là:",
            options: ["64", "54", "63", "84"], a: 0,
            exp: "52 − 13 = 39; 39 + 25 = 64." },

          { group: "tinh", q: "Kết quả của phép tính 30 − 8 − 14 là:",
            options: ["8", "17", "10", "9"], a: 0,
            exp: "30 − 8 = 22; 22 − 14 = 8." },

          { group: "chonpt", q: "Số liền sau của 57 là kết quả của phép tính nào?",
            options: ["74 − 16", "94 − 26", "87 − 39", "89 − 30"], a: 0,
            exp: "Số liền sau của 57 là 58; 74 − 16 = 58." },

          { group: "chonpt", q: "Số liền trước của 51 là kết quả của phép tính nào?",
            options: ["25 + 25", "45 + 15", "88 − 58", "7 + 45"], a: 0,
            exp: "Số liền trước của 51 là 50; 25 + 25 = 50." },

          { group: "chonpt", q: "Số liền sau của 76 là kết quả của phép tính nào?",
            options: ["89 − 12", "33 + 42", "97 − 18", "52 + 15"], a: 0,
            exp: "Số liền sau của 76 là 77; 89 − 12 = 77." },

          { group: "chonpt", q: "Số liền sau của 60 là kết quả của phép tính nào?",
            options: ["34 + 27", "85 − 22", "93 − 42", "25 + 56"], a: 0,
            exp: "Số liền sau của 60 là 61; 34 + 27 = 61." },

          { group: "chonpt", q: "Phép tính có kết quả bé nhất là:",
            options: ["77 − 55", "27 + 47", "28 + 13", "93 − 9"], a: 0,
            exp: "77 − 55 = 22; 27 + 47 = 74; 28 + 13 = 41; 93 − 9 = 84. Bé nhất là 22." },

          { group: "chonpt", q: "Phép tính có kết quả bé nhất là:",
            options: ["65 − 41", "17 + 22", "21 + 13", "96 − 47"], a: 0,
            exp: "65 − 41 = 24; 17 + 22 = 39; 21 + 13 = 34; 96 − 47 = 49. Bé nhất là 24." },

          { group: "chonpt", q: "Phép tính có kết quả lớn nhất là:",
            options: ["94 − 7", "82 − 40", "56 − 21", "56 − 24"], a: 0,
            exp: "94 − 7 = 87; 82 − 40 = 42; 56 − 21 = 35; 56 − 24 = 32. Lớn nhất là 87." },

          { group: "chonpt", q: "Phép tính có kết quả lớn nhất là:",
            options: ["86 − 27", "40 − 13", "75 − 29", "59 − 17"], a: 0,
            exp: "86 − 27 = 59; 40 − 13 = 27; 75 − 29 = 46; 59 − 17 = 42. Lớn nhất là 59." },

          { group: "chonpt", q: "60 là tổng của hai số nào?",
            options: ["16 và 44", "45 và 35", "39 và 11", "14 và 56"], a: 0,
            exp: "16 + 44 = 60; 45 + 35 = 80; 39 + 11 = 50; 14 + 56 = 70." },

          { group: "chonpt", q: "70 là tổng của hai số nào?",
            options: ["24 và 46", "18 và 53", "39 và 29", "24 và 56"], a: 0,
            exp: "24 + 46 = 70; 18 + 53 = 71; 39 + 29 = 68; 24 + 56 = 80." },

          { group: "chonpt", q: "75 là tổng của hai số nào?",
            options: ["53 và 22", "38 và 35", "43 và 34", "20 và 65"], a: 0,
            exp: "53 + 22 = 75; 38 + 35 = 73; 43 + 34 = 77; 20 + 65 = 85." },

          { group: "chonpt", q: "82 là tổng của hai số nào?",
            options: ["49 và 33", "15 và 69", "13 và 68", "16 và 76"], a: 0,
            exp: "49 + 33 = 82; 15 + 69 = 84; 13 + 68 = 81; 16 + 76 = 92." },

          { group: "chonpt", q: "Kết quả của 88 − 51 bằng kết quả của phép tính nào?",
            options: ["63 − 26", "20 + 7", "16 + 41", "19 + 19"], a: 0,
            exp: "88 − 51 = 37 và 63 − 26 = 37." },

          { group: "chonpt", q: "Kết quả của 94 − 75 bằng kết quả của phép tính nào?",
            options: ["12 + 7", "64 − 47", "53 − 32", "6 + 12"], a: 0,
            exp: "94 − 75 = 19 và 12 + 7 = 19." },

          { group: "chonpt", q: "Kết quả của 59 − 37 bằng kết quả của phép tính nào?",
            options: ["7 + 15", "24 − 12", "23 + 9", "11 + 13"], a: 0,
            exp: "59 − 37 = 22 và 7 + 15 = 22." },

          { group: "chonpt", q: "Phép tính nào dưới đây có kết quả đúng?",
            options: ["18 + 30 = 48", "72 − 37 = 25", "45 + 9 = 64", "40 + 21 = 71"], a: 0,
            exp: "18 + 30 = 48; 72 − 37 = 35; 45 + 9 = 54; 40 + 21 = 61." },

          { group: "chonpt", q: "Phép tính nào dưới đây có kết quả đúng?",
            options: ["26 + 13 = 39", "24 + 38 = 52", "31 + 17 = 58", "94 − 15 = 89"], a: 0,
            exp: "26 + 13 = 39; 24 + 38 = 62; 31 + 17 = 48; 94 − 15 = 79." },

          { group: "chonpt", q: "Phép tính nào dưới đây có kết quả đúng?",
            options: ["91 − 37 = 54", "93 − 20 = 72", "51 − 26 = 26", "25 + 18 = 42"], a: 0,
            exp: "91 − 37 = 54; 93 − 20 = 73; 51 − 26 = 25; 25 + 18 = 43." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 39 + 42 … 23 + 59 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "39 + 42 = 81; 23 + 59 = 82; 81 < 82." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 42 + 38 … 82 + 6 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "42 + 38 = 80; 82 + 6 = 88; 80 < 88." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 17 + 35 … 18 + 39 là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "17 + 35 = 52; 18 + 39 = 57; 52 < 57." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 14 + 46 … 44 + 6 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "14 + 46 = 60; 44 + 6 = 50; 60 > 50." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 58 + 17 … 18 + 46 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "58 + 17 = 75; 18 + 46 = 64; 75 > 64." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 81 − 35 … 94 − 59 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "81 − 35 = 46; 94 − 59 = 35; 46 > 35." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 71 − 65 … 58 − 52 là:",
            options: ["=", "<", ">", "Không có"], a: 0,
            exp: "71 − 65 = 6; 58 − 52 = 6; 6 = 6." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 81 − 25 … 72 − 16 là:",
            options: ["=", "<", ">", "Không có"], a: 0,
            exp: "81 − 25 = 56; 72 − 16 = 56; 56 = 56." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 49 + 13 … 90 − 28 là:",
            options: ["=", "<", ">", "Không có"], a: 0,
            exp: "49 + 13 = 62; 90 − 28 = 62; 62 = 62." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 25kg + 19kg … 74kg − 28kg là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "25 + 19 = 44; 74 − 28 = 46; 44 < 46." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 36kg + 46kg … 44kg + 28kg là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "36 + 46 = 82; 44 + 28 = 72; 82 > 72." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 19kg + 34kg … 95kg − 42kg là:",
            options: ["=", "<", ">", "Không có"], a: 0,
            exp: "19 + 34 = 53; 95 − 42 = 53; 53 = 53." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 80 − 26 < … < 19 + 37 là:",
            options: ["55", "65", "54", "45"], a: 0,
            exp: "80 − 26 = 54; 19 + 37 = 56. Số ở giữa là 55." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 17 + 32 < … < 79 − 28 là:",
            options: ["50", "51", "49", "40"], a: 0,
            exp: "17 + 32 = 49; 79 − 28 = 51. Số ở giữa là 50." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 14 + 61 < … < 97 − 20 là:",
            options: ["76", "77", "66", "75"], a: 0,
            exp: "14 + 61 = 75; 97 − 20 = 77. Số ở giữa là 76." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 28 + 15 < … < 26 + 19 là:",
            options: ["44", "45", "54", "43"], a: 0,
            exp: "28 + 15 = 43; 26 + 19 = 45. Số ở giữa là 44." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 11 + 52 < … < 18 + 47 là:",
            options: ["64", "65", "54", "74"], a: 0,
            exp: "11 + 52 = 63; 18 + 47 = 65. Số ở giữa là 64." },

          { group: "giua", q: "Số thích hợp điền vào chỗ chấm: 78 − 9 < … < 5 + 66 là:",
            options: ["70", "80", "71", "60"], a: 0,
            exp: "78 − 9 = 69; 5 + 66 = 71. Số ở giữa là 70." },

          { group: "giua", q: "Số tròn chục thích hợp điền vào chỗ chấm: 68 < … < 72 là:",
            options: ["70", "80", "60", "71"], a: 0,
            exp: "Số tròn chục lớn hơn 68 và bé hơn 72 là 70." },

          { group: "giua", q: "Số tròn chục thích hợp điền vào chỗ chấm: 58 < … < 64 là:",
            options: ["60", "70", "61", "50"], a: 0,
            exp: "Số tròn chục lớn hơn 58 và bé hơn 64 là 60." },

          { group: "giua", q: "Số tròn chục thích hợp điền vào chỗ chấm: 36 < … < 47 là:",
            options: ["40", "41", "30", "39"], a: 0,
            exp: "Số tròn chục lớn hơn 36 và bé hơn 47 là 40." },

          { group: "giua", q: "Số tròn chục thích hợp điền vào chỗ chấm: 38 < … < 43 là:",
            options: ["40", "39", "41", "50"], a: 0,
            exp: "Số tròn chục lớn hơn 38 và bé hơn 43 là 40." },

          { group: "dungsai", q: "Phát biểu “90 − 68 > 5 + 17” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "90 − 68 = 22; 5 + 17 = 22 (sai)." },

          { group: "dungsai", q: "Phát biểu “29 + 53 > 89 − 7” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "29 + 53 = 82; 89 − 7 = 82 (sai)." },

          { group: "dungsai", q: "Phát biểu “93 − 45 > 71 − 30” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "93 − 45 = 48; 71 − 30 = 41 (đúng)." },

          { group: "dungsai", q: "Phát biểu “18 + 47 < 85 − 16” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "18 + 47 = 65; 85 − 16 = 69 (đúng)." },

          { group: "dungsai", q: "Phát biểu “15 + 25 < 69 − 29” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "15 + 25 = 40; 69 − 29 = 40 (sai)." },

          { group: "dungsai", q: "Phát biểu “74 − 55 = 53 − 27” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "74 − 55 = 19; 53 − 27 = 26 (sai)." },

          { group: "dungsai", q: "Phát biểu “19 + 36 < 75 − 20” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "19 + 36 = 55; 75 − 20 = 55 (sai)." },

          { group: "dungsai", q: "Phát biểu “67l + 15l = 83l” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "67 + 15 = 82 (sai)." },

          { group: "dungsai", q: "Phát biểu “26l + 5l = 31l” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "26 + 5 = 31 (đúng)." },

          { group: "dungsai", q: "Phát biểu “14l + 6l = 20l” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "14 + 6 = 20 (đúng)." },

          { group: "dungsai", q: "Phát biểu “Túi gạo 40kg nhẹ hơn túi ngô 59kg” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "40 < 59 nên túi gạo nhẹ hơn túi ngô (đúng)." },

          { group: "dungsai", q: "Phát biểu “Túi gạo 8kg nhẹ hơn túi ngô 39kg” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "8 < 39 nên túi gạo nhẹ hơn túi ngô (đúng)." },

          { group: "dungsai", q: "Phát biểu “Túi gạo 13kg nặng hơn túi ngô 48kg” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "13 < 48 nên túi gạo nhẹ hơn túi ngô (sai)." },

          { group: "dungsai", q: "Phát biểu “18 cân sắt nặng bằng 18kg bông” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "18 cân sắt = 18 kg, bằng khối lượng 18 kg bông (đúng)." },

          { group: "donvi", q: "Kết quả của phép tính 46kg + 18kg là:",
            options: ["64kg", "74kg", "66kg", "64l"], a: 0,
            exp: "46 + 18 = 64 kg." },

          { group: "donvi", q: "Kết quả của phép tính 38kg + 12kg là:",
            options: ["50kg", "40kg", "60kg", "50l"], a: 0,
            exp: "38 + 12 = 50 kg." },

          { group: "donvi", q: "Kết quả của phép tính 39cm + 59cm là:",
            options: ["98cm", "88cm", "96cm", "98dm"], a: 0,
            exp: "39 + 59 = 98 cm." },

          { group: "donvi", q: "Kết quả của phép tính 81l − 62l là:",
            options: ["19l", "21l", "18l", "19kg"], a: 0,
            exp: "81 − 62 = 19 l." },

          { group: "donvi", q: "Kết quả của phép tính 23cm + 19cm là:",
            options: ["42cm", "40cm", "44cm", "42dm"], a: 0,
            exp: "23 + 19 = 42 cm." },

          { group: "donvi", q: "Kết quả của phép tính 15cm + 47cm là:",
            options: ["62cm", "52cm", "61cm", "62dm"], a: 0,
            exp: "15 + 47 = 62 cm." },

          { group: "donvi", q: "Kết quả của phép tính 77kg − 24kg + 16kg là:",
            options: ["69kg", "89kg", "79kg", "67kg"], a: 0,
            exp: "77 − 24 = 53; 53 + 16 = 69 kg." },

          { group: "donvi", q: "Kết quả của phép tính 66cm − 19cm + 24cm là:",
            options: ["71cm", "73cm", "69cm", "61cm"], a: 0,
            exp: "66 − 19 = 47; 47 + 24 = 71 cm." },

          { group: "donvi", q: "Kết quả của phép tính 51kg − 32kg − 8kg là:",
            options: ["11kg", "10kg", "21kg", "1kg"], a: 0,
            exp: "51 − 32 = 19; 19 − 8 = 11 kg." },

          { group: "donvi", q: "Kết quả của phép tính 81kg − 26kg + 13kg là:",
            options: ["68kg", "69kg", "67kg", "66kg"], a: 0,
            exp: "81 − 26 = 55; 55 + 13 = 68 kg." },

          { group: "donvi", q: "Một thanh gỗ dài 64cm, cắt đi 9cm còn lại bao nhiêu?",
            options: ["55cm", "53cm", "45cm", "64cm"], a: 0,
            exp: "64 − 9 = 55 cm." },

          { group: "donvi", q: "Một thanh gỗ dài 40cm, cắt đi 13cm còn lại bao nhiêu?",
            options: ["27cm", "37cm", "26cm", "47cm"], a: 0,
            exp: "40 − 13 = 27 cm." },

          { group: "donvi", q: "Một thanh gỗ dài 77cm, cắt đi 19cm còn lại bao nhiêu?",
            options: ["58cm", "67cm", "78cm", "68cm"], a: 0,
            exp: "77 − 19 = 58 cm." },

          { group: "hinh", q: "Đoạn thẳng AB có AC = 33cm, CB = 27cm. Đoạn thẳng AB dài:",
            options: ["60cm", "59cm", "69cm", "61cm"], a: 0,
            svg: tlSegment(33, 27),
            exp: "AB = AC + CB = 33 + 27 = 60 cm." },

          { group: "hinh", q: "Đoạn thẳng AB có AC = 19cm, CB = 23cm. Đoạn thẳng AB dài:",
            options: ["42cm", "44cm", "41cm", "62cm"], a: 0,
            svg: tlSegment(19, 23),
            exp: "AB = AC + CB = 19 + 23 = 42 cm." },

          { group: "hinh", q: "Đoạn thẳng AB có AC = 46cm, CB = 34cm. Đoạn thẳng AB dài:",
            options: ["80cm", "79cm", "78cm", "70cm"], a: 0,
            svg: tlSegment(46, 34),
            exp: "AB = AC + CB = 46 + 34 = 80 cm." },

          { group: "hinh", q: "Đoạn thẳng AB có AC = 58cm, CB = 38cm. Đoạn thẳng AB dài:",
            options: ["96cm", "97cm", "86cm", "94cm"], a: 0,
            svg: tlSegment(58, 38),
            exp: "AB = AC + CB = 58 + 38 = 96 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 7cm, 4cm, 6cm là:",
            options: ["17cm", "11cm", "10cm", "18cm"], a: 0,
            svg: svgZigzag("7cm", "4cm", "6cm"),
            exp: "7 + 4 + 6 = 17 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 7cm, 8cm, 3cm là:",
            options: ["18cm", "15cm", "11cm", "19cm"], a: 0,
            svg: svgZigzag("7cm", "8cm", "3cm"),
            exp: "7 + 8 + 3 = 18 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 8cm, 5cm, 6cm là:",
            options: ["19cm", "13cm", "11cm", "20cm"], a: 0,
            svg: svgZigzag("8cm", "5cm", "6cm"),
            exp: "8 + 5 + 6 = 19 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 2cm, 7cm, 8cm là:",
            options: ["17cm", "9cm", "15cm", "18cm"], a: 0,
            svg: svgZigzag("2cm", "7cm", "8cm"),
            exp: "2 + 7 + 8 = 17 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc gồm 3 đoạn 3cm, 5cm, 7cm là:",
            options: ["15cm", "8cm", "12cm", "16cm"], a: 0,
            svg: svgZigzag("3cm", "5cm", "7cm"),
            exp: "3 + 5 + 7 = 15 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["26cm", "18cm", "25cm", "27cm"], a: 0,
            svg: tlZigzag4("9cm", "7cm", "2cm", "8cm"),
            exp: "9 + 7 + 2 + 8 = 26 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["26cm", "18cm", "25cm", "27cm"], a: 0,
            svg: tlZigzag4("6cm", "4cm", "8cm", "8cm"),
            exp: "6 + 4 + 8 + 8 = 26 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["19cm", "14cm", "18cm", "20cm"], a: 0,
            svg: tlZigzag4("3cm", "6cm", "5cm", "5cm"),
            exp: "3 + 6 + 5 + 5 = 19 cm." },

          { group: "hinh", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["21cm", "15cm", "20cm", "22cm"], a: 0,
            svg: tlZigzag4("3cm", "9cm", "3cm", "6cm"),
            exp: "3 + 9 + 3 + 6 = 21 cm." },

          { group: "ghepso", q: "Ghép hai trong ba số 5, 1, 0 được các số có hai chữ số là:",
            options: ["10, 15, 50, 51", "10, 15, 50, 55", "1, 5, 10, 50", "01, 05, 10, 50"], a: 0,
            exp: "Các số ghép được: 10, 15, 50, 51 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Ghép hai trong ba số 9, 5, 0 được các số có hai chữ số là:",
            options: ["50, 59, 90, 95", "50, 59, 90, 99", "5, 9, 50, 90", "05, 09, 50, 90"], a: 0,
            exp: "Các số ghép được: 50, 59, 90, 95 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Ghép hai trong ba số 9, 8, 0 được các số có hai chữ số là:",
            options: ["80, 89, 90, 98", "80, 89, 90, 99", "8, 9, 80, 90", "08, 09, 80, 90"], a: 0,
            exp: "Các số ghép được: 80, 89, 90, 98 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Ghép hai trong ba số 9, 7, 0 được các số có hai chữ số là:",
            options: ["70, 79, 90, 97", "70, 79, 90, 99", "7, 9, 70, 90", "07, 09, 70, 90"], a: 0,
            exp: "Các số ghép được: 70, 79, 90, 97 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Ghép hai trong ba số 5, 9, 0 được các số có hai chữ số là:",
            options: ["50, 59, 90, 95", "50, 59, 90, 99", "5, 9, 50, 90", "05, 09, 50, 90"], a: 0,
            exp: "Các số ghép được: 50, 59, 90, 95 (không viết số 0 ở đầu)." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số có hai chữ số ghép từ 8, 2, 0 là:",
            options: ["62", "61", "52", "64"], a: 0,
            exp: "Số lớn nhất là 82, số bé nhất là 20 → hiệu = 82 − 20 = 62." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số có hai chữ số ghép từ 3, 4, 0 là:",
            options: ["13", "11", "22", "3"], a: 0,
            exp: "Số lớn nhất là 43, số bé nhất là 30 → hiệu = 43 − 30 = 13." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số có hai chữ số ghép từ 3, 5, 0 là:",
            options: ["23", "33", "13", "43"], a: 0,
            exp: "Số lớn nhất là 53, số bé nhất là 30 → hiệu = 53 − 30 = 23." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số có hai chữ số ghép từ 3, 9, 0 là:",
            options: ["63", "65", "83", "53"], a: 0,
            exp: "Số lớn nhất là 93, số bé nhất là 30 → hiệu = 93 − 30 = 63." },

          { group: "ghepso", q: "Hiệu của số lớn nhất và số bé nhất trong các số có hai chữ số ghép từ 9, 3, 0 là:",
            options: ["63", "53", "83", "73"], a: 0,
            exp: "Số lớn nhất là 93, số bé nhất là 30 → hiệu = 93 − 30 = 63." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["83", "84", "82", "85"], a: 0,
            svg: tlNumberLine(80, 90, [80, 81, 82, 88, 89, 90], 83),
            exp: "Đếm tiếp trên tia số từ 82: 83." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["40", "41", "39", "42"], a: 0,
            svg: tlNumberLine(35, 45, [35, 36, 37, 43, 44, 45], 40),
            exp: "Đếm tiếp trên tia số từ 37: 38, 39, 40." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["64", "65", "63", "66"], a: 0,
            svg: tlNumberLine(60, 70, [60, 61, 62, 68, 69, 70], 64),
            exp: "Đếm tiếp trên tia số từ 62: 63, 64." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["77", "78", "76", "79"], a: 0,
            svg: tlNumberLine(70, 80, [70, 71, 72, 78, 79, 80], 77),
            exp: "Đếm tiếp trên tia số từ 72: 73, 74, 75, 76, 77." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["25", "26", "24", "27"], a: 0,
            svg: tlNumberLine(20, 30, [20, 21, 22, 28, 29, 30], 25),
            exp: "Đếm tiếp trên tia số từ 22: 23, 24, 25." },

          { group: "tiaso", q: "Số thích hợp thay cho dấu ? trên tia số là:",
            options: ["91", "92", "90", "93"], a: 0,
            svg: tlNumberLine(85, 95, [85, 86, 87, 93, 94, 95], 91),
            exp: "Đếm tiếp trên tia số từ 87: 88, 89, 90, 91." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 60; 61; 62; 63; …; 65; 66 là:",
            options: ["64", "65", "63", "66"], a: 0,
            exp: "Dãy tăng dần 1: 60, 61, 62, 63, 64, 65, 66." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 64; 65; 66; 67; 68; …; 70 là:",
            options: ["69", "70", "68", "71"], a: 0,
            exp: "Dãy tăng dần 1: 64, 65, 66, 67, 68, 69, 70." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 44; 45; 46; 47; 48; …; 50 là:",
            options: ["49", "50", "48", "51"], a: 0,
            exp: "Dãy tăng dần 1: 44, 45, 46, 47, 48, 49, 50." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 23; 24; 25; 26; 27; …; 29 là:",
            options: ["28", "29", "27", "30"], a: 0,
            exp: "Dãy tăng dần 1: 23, 24, 25, 26, 27, 28, 29." },

          { group: "tiaso", q: "Số thích hợp điền vào chỗ chấm của dãy số: 85; 86; 87; 88; …; 90; 91 là:",
            options: ["89", "90", "88", "91"], a: 0,
            exp: "Dãy tăng dần 1: 85, 86, 87, 88, 89, 90, 91." },

          { group: "can", q: "Con chó nặng bao nhiêu ki-lô-gam?",
            options: ["9kg", "7kg", "2kg", "10kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "7kg"] }, { left: ["Gà"], right: ["1kg", "1kg"] }]),
            exp: "Con gà nặng 2kg; con chó nặng 2 + 7 = 9 kg." },

          { group: "can", q: "Con chó nặng bao nhiêu ki-lô-gam?",
            options: ["8kg", "7kg", "1kg", "9kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "7kg"] }, { left: ["Gà"], right: ["1kg"] }]),
            exp: "Con gà nặng 1kg; con chó nặng 1 + 7 = 8 kg." },

          { group: "can", q: "Con chó nặng bao nhiêu ki-lô-gam?",
            options: ["11kg", "8kg", "3kg", "12kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "8kg"] }, { left: ["Gà"], right: ["1kg", "1kg", "1kg"] }]),
            exp: "Con gà nặng 3kg; con chó nặng 3 + 8 = 11 kg." },

          { group: "can", q: "Con chó nặng hơn con gà bao nhiêu ki-lô-gam?",
            options: ["9kg", "3kg", "12kg", "10kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "9kg"] }, { left: ["Gà"], right: ["1kg", "1kg", "1kg"] }]),
            exp: "Gà nặng 3kg, chó nặng 12kg; 12 − 3 = 9 kg." },

          { group: "can", q: "Con chó nặng bao nhiêu ki-lô-gam?",
            options: ["4kg", "3kg", "1kg", "5kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "3kg"] }, { left: ["Gà"], right: ["1kg"] }]),
            exp: "Con gà nặng 1kg; con chó nặng 1 + 3 = 4 kg." },

          { group: "can", q: "Con chó nặng hơn con gà bao nhiêu ki-lô-gam?",
            options: ["6kg", "1kg", "7kg", "8kg"], a: 0,
            svg: svgBalance([{ left: ["Chó"], right: ["Gà", "6kg"] }, { left: ["Gà"], right: ["1kg"] }]),
            exp: "Gà nặng 1kg, chó nặng 7kg; 7 − 1 = 6 kg." },

          { group: "can", q: "Quả dưa hấu nặng bao nhiêu ki-lô-gam? (Biết 2 quả lê nặng 2kg)",
            options: ["11kg", "9kg", "2kg", "12kg"], a: 0,
            svg: svgBalance([{ left: ["Dưa"], right: ["Lê", "Lê", "9kg"] }]),
            exp: "Dưa hấu = 2 quả lê + 9kg = 2 + 9 = 11 kg." },

          { group: "can", q: "Quả dưa hấu nặng bao nhiêu ki-lô-gam? (Biết 2 quả lê nặng 2kg)",
            options: ["8kg", "6kg", "2kg", "9kg"], a: 0,
            svg: svgBalance([{ left: ["Dưa"], right: ["Lê", "Lê", "6kg"] }]),
            exp: "Dưa hấu = 2 quả lê + 6kg = 2 + 6 = 8 kg." },

          { group: "can", q: "Quả dưa hấu nặng bao nhiêu ki-lô-gam? (Biết 2 quả lê nặng 2kg)",
            options: ["7kg", "5kg", "2kg", "8kg"], a: 0,
            svg: svgBalance([{ left: ["Dưa"], right: ["Lê", "Lê", "5kg"] }]),
            exp: "Dưa hấu = 2 quả lê + 5kg = 2 + 5 = 7 kg." },

          { group: "ten", q: "Trong phép tính 52 − 23 = 29, số 29 được gọi là:",
            options: ["Hiệu", "Số bị trừ", "Số trừ", "Tổng"], a: 0,
            exp: "Kết quả của phép trừ gọi là hiệu." },

          { group: "ten", q: "Trong phép tính 72 − 64 = 8, số 64 được gọi là:",
            options: ["Số trừ", "Số bị trừ", "Hiệu", "Tổng"], a: 0,
            exp: "Số đứng sau dấu trừ gọi là số trừ." },

          { group: "ten", q: "Trong phép tính 91 − 68 = 23, số 68 được gọi là:",
            options: ["Số trừ", "Số bị trừ", "Hiệu", "Tổng"], a: 0,
            exp: "Số đứng sau dấu trừ gọi là số trừ." },

          { group: "ten", q: "Trong phép tính 95 − 49 = 46, số 46 được gọi là:",
            options: ["Hiệu", "Số bị trừ", "Số trừ", "Tổng"], a: 0,
            exp: "Kết quả của phép trừ gọi là hiệu." },

          { group: "ten", q: "Trong phép tính 91 − 17 = 74, số 91 được gọi là:",
            options: ["Số bị trừ", "Số trừ", "Hiệu", "Tổng"], a: 0,
            exp: "Số đứng trước dấu trừ gọi là số bị trừ." },

          { group: "ten", q: "Trong phép tính 55 = 26 + 29, số 26 được gọi là:",
            options: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Các số cộng lại gọi là số hạng." },

          { group: "ten", q: "Trong phép tính 91 = 39 + 52, số 39 được gọi là:",
            options: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Các số cộng lại gọi là số hạng." },

          { group: "ten", q: "Trong phép tính 62 = 29 + 33, số 29 được gọi là:",
            options: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Các số cộng lại gọi là số hạng." },

          { group: "ten", q: "Trong phép tính 65 = 47 + 18, số 65 được gọi là:",
            options: ["Tổng", "Số hạng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Kết quả của phép cộng gọi là tổng." },

          { group: "ten", q: "Phép tính 38 + 36 = 74 có các số hạng là:",
            options: ["38 và 36", "38 và 74", "36 và 74", "74"], a: 0,
            exp: "Các số cộng lại (38 và 36) gọi là số hạng." },

          { group: "ten", q: "Phép tính 29 + 19 = 48 có các số hạng là:",
            options: ["29 và 19", "29 và 48", "19 và 48", "48"], a: 0,
            exp: "Các số cộng lại (29 và 19) gọi là số hạng." },

          { group: "ten", q: "Phép tính 46 + 28 = 74 có các số hạng là:",
            options: ["46 và 28", "46 và 74", "28 và 74", "74"], a: 0,
            exp: "Các số cộng lại (46 và 28) gọi là số hạng." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["3 giờ 30 phút", "4 giờ 30 phút", "6 giờ 3 phút", "3 giờ 6 phút"], a: 0,
            svg: svgClock(3, 30),
            exp: "Kim giờ ở giữa 3 và 4, kim phút chỉ vào 6 → 3 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["8 giờ 30 phút", "9 giờ 30 phút", "6 giờ 8 phút", "8 giờ 6 phút"], a: 0,
            svg: svgClock(8, 30),
            exp: "Kim giờ ở giữa 8 và 9, kim phút chỉ vào 6 → 8 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["2 giờ 30 phút", "3 giờ 30 phút", "6 giờ 2 phút", "2 giờ 6 phút"], a: 0,
            svg: svgClock(2, 30),
            exp: "Kim giờ ở giữa 2 và 3, kim phút chỉ vào 6 → 2 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["4 giờ 30 phút", "5 giờ 30 phút", "6 giờ 4 phút", "4 giờ 6 phút"], a: 0,
            svg: svgClock(4, 30),
            exp: "Kim giờ ở giữa 4 và 5, kim phút chỉ vào 6 → 4 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["12 giờ 30 phút", "1 giờ 30 phút", "6 giờ 12 phút", "12 giờ 6 phút"], a: 0,
            svg: svgClock(12, 30),
            exp: "Kim giờ ở giữa 12 và 1, kim phút chỉ vào 6 → 12 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ lúc mấy giờ?",
            options: ["5 giờ 30 phút", "6 giờ 30 phút", "6 giờ 5 phút", "5 giờ 6 phút"], a: 0,
            svg: svgClock(5, 30),
            exp: "Kim giờ ở giữa 5 và 6, kim phút chỉ vào 6 → 5 giờ 30 phút." },

          { group: "dongho", q: "Bây giờ là buổi chiều. Viết theo kiểu 24 giờ, đồng hồ bên chỉ:",
            options: ["15 giờ 30 phút", "3 giờ 30 phút", "15 giờ 6 phút", "3 giờ 6 phút"], a: 0,
            svg: svgClock(3, 30),
            exp: "Đồng hồ chỉ 3 giờ 30 phút; buổi chiều là 15 giờ 30 phút." },

          { group: "dongho", q: "Bây giờ là buổi chiều. Viết theo kiểu 24 giờ, đồng hồ bên chỉ:",
            options: ["13 giờ 30 phút", "1 giờ 30 phút", "13 giờ 6 phút", "1 giờ 6 phút"], a: 0,
            svg: svgClock(1, 30),
            exp: "Đồng hồ chỉ 1 giờ 30 phút; buổi chiều là 13 giờ 30 phút." },

          { group: "dongho", q: "Bây giờ là buổi chiều. Viết theo kiểu 24 giờ, đồng hồ bên chỉ:",
            options: ["14 giờ 30 phút", "2 giờ 30 phút", "14 giờ 6 phút", "2 giờ 6 phút"], a: 0,
            svg: svgClock(2, 30),
            exp: "Đồng hồ chỉ 2 giờ 30 phút; buổi chiều là 14 giờ 30 phút." },

          { group: "dongho", q: "Vào buổi chiều, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["13:00", "23:00", "20:00", "18:00"], a: 0,
            svg: svgClock(1, 0),
            exp: "1 giờ chiều = 13 giờ." },

          { group: "dongho", q: "Vào buổi chiều, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["15:00", "22:00", "16:00", "18:00"], a: 0,
            svg: svgClock(3, 0),
            exp: "3 giờ chiều = 15 giờ." },

          { group: "dongho", q: "Vào buổi tối, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["22:00", "14:00", "17:00", "18:00"], a: 0,
            svg: svgClock(10, 0),
            exp: "10 giờ tối = 22 giờ." },

          { group: "dongho", q: "Vào buổi tối, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["21:00", "17:00", "23:00", "14:00"], a: 0,
            svg: svgClock(9, 0),
            exp: "9 giờ tối = 21 giờ." },

          { group: "dongho", q: "Vào buổi chiều, đồng hồ bên chỉ cùng thời gian với đồng hồ điện tử nào?",
            options: ["17:00", "22:00", "20:00", "23:00"], a: 0,
            svg: svgClock(5, 0),
            exp: "5 giờ chiều = 17 giờ." },

          { group: "thoigian", q: "15 giờ còn được gọi là:",
            options: ["3 giờ chiều", "3 giờ sáng", "5 giờ chiều", "15 giờ chiều"], a: 0,
            exp: "15 − 12 = 3 → 3 giờ chiều." },

          { group: "thoigian", q: "23 giờ còn được gọi là:",
            options: ["11 giờ đêm", "11 giờ sáng", "10 giờ tối", "23 giờ đêm"], a: 0,
            exp: "23 − 12 = 11 → 11 giờ đêm." },

          { group: "thoigian", q: "20 giờ còn được gọi là:",
            options: ["8 giờ tối", "8 giờ sáng", "10 giờ tối", "20 giờ tối"], a: 0,
            exp: "20 − 12 = 8 → 8 giờ tối." },

          { group: "thoigian", q: "18 giờ còn được gọi là:",
            options: ["6 giờ tối", "6 giờ sáng", "8 giờ tối", "18 giờ tối"], a: 0,
            exp: "18 − 12 = 6 → 6 giờ tối." },

          { group: "thoigian", q: "13 giờ còn được gọi là:",
            options: ["1 giờ chiều", "1 giờ sáng", "3 giờ chiều", "13 giờ chiều"], a: 0,
            exp: "13 − 12 = 1 → 1 giờ chiều." },

          { group: "thoigian", q: "Hôm nay là thứ Bảy ngày 19 tháng 5. Thứ Bảy tuần sau là ngày:",
            options: ["26 tháng 5", "27 tháng 5", "28 tháng 5", "25 tháng 5"], a: 0,
            exp: "19 + 7 = 26 → ngày 26 tháng 5." },

          { group: "thoigian", q: "Hôm nay là thứ Năm ngày 13 tháng 1. Thứ Năm tuần trước là ngày:",
            options: ["6 tháng 1", "7 tháng 1", "8 tháng 1", "5 tháng 1"], a: 0,
            exp: "13 − 7 = 6 → ngày 6 tháng 1." },

          { group: "thoigian", q: "Hôm nay là thứ Bảy ngày 18 tháng 12. Thứ Bảy tuần sau là ngày:",
            options: ["25 tháng 12", "26 tháng 12", "27 tháng 12", "24 tháng 12"], a: 0,
            exp: "18 + 7 = 25 → ngày 25 tháng 12." },

          { group: "thoigian", q: "Hôm nay là thứ Năm ngày 10 tháng 7. Thứ Năm tuần sau là ngày:",
            options: ["17 tháng 7", "18 tháng 7", "19 tháng 7", "16 tháng 7"], a: 0,
            exp: "10 + 7 = 17 → ngày 17 tháng 7." },

          { group: "thoigian", q: "Hôm nay là thứ Sáu ngày 13 tháng 8. Thứ Sáu tuần trước là ngày:",
            options: ["6 tháng 8", "7 tháng 8", "8 tháng 8", "5 tháng 8"], a: 0,
            exp: "13 − 7 = 6 → ngày 6 tháng 8." },

          { group: "thoigian", q: "Ngày 11 tháng 3 là thứ Bảy. Ngày 19 tháng 3 là:",
            options: ["Chủ nhật", "Thứ Hai", "Thứ Bảy", "Thứ Ba"], a: 0,
            exp: "Từ 11 đến 19 là 8 ngày; 8 = 7 + 1 nên đếm thêm 1 ngày: chủ nhật." },

          { group: "thoigian", q: "Ngày 14 tháng 1 là thứ Năm. Ngày 22 tháng 1 là:",
            options: ["Thứ Sáu", "Thứ Bảy", "Thứ Năm", "Chủ nhật"], a: 0,
            exp: "Từ 14 đến 22 là 8 ngày; 8 = 7 + 1 nên đếm thêm 1 ngày: thứ Sáu." },

          { group: "thoigian", q: "Ngày 7 tháng 9 là thứ Bảy. Ngày 15 tháng 9 là:",
            options: ["Chủ nhật", "Thứ Hai", "Thứ Bảy", "Thứ Ba"], a: 0,
            exp: "Từ 7 đến 15 là 8 ngày; 8 = 7 + 1 nên đếm thêm 1 ngày: chủ nhật." },

          { group: "thoigian", q: "Ngày 7 tháng 9 là thứ Năm. Ngày 17 tháng 9 là:",
            options: ["Chủ nhật", "Thứ Hai", "Thứ Bảy", "Thứ Ba"], a: 0,
            exp: "Từ 7 đến 17 là 10 ngày; 10 = 7 + 3 nên đếm thêm 3 ngày: chủ nhật." },

          { group: "thoigian", q: "Hôm nay là thứ Tư ngày 25 tháng 11. Ngày 1 tháng 12 cùng năm là:",
            options: ["Thứ Ba", "Thứ Tư", "Thứ Hai", "Thứ Năm"], a: 0,
            exp: "Tháng 11 có 30 ngày nên từ ngày 25 tháng 11 đến ngày 1 tháng 12 là 6 ngày → thứ Ba." },

          { group: "thoigian", q: "Hôm nay là thứ Tư ngày 25 tháng 9. Ngày 1 tháng 10 cùng năm là:",
            options: ["Thứ Ba", "Thứ Tư", "Thứ Hai", "Thứ Năm"], a: 0,
            exp: "Tháng 9 có 30 ngày nên từ ngày 25 tháng 9 đến ngày 1 tháng 10 là 6 ngày → thứ Ba." },

          { group: "thoigian", q: "Hôm nay là thứ Bảy ngày 25 tháng 3. Ngày 1 tháng 4 cùng năm là:",
            options: ["Thứ Bảy", "Chủ nhật", "Thứ Sáu", "Thứ Hai"], a: 0,
            exp: "Tháng 3 có 31 ngày nên từ ngày 25 tháng 3 đến ngày 1 tháng 4 là 7 ngày → thứ Bảy." },

          { group: "thoigian", q: "Hôm nay là thứ Hai ngày 25 tháng 4. Ngày 1 tháng 5 cùng năm là:",
            options: ["Chủ nhật", "Thứ Hai", "Thứ Bảy", "Thứ Ba"], a: 0,
            exp: "Tháng 4 có 30 ngày nên từ ngày 25 tháng 4 đến ngày 1 tháng 5 là 6 ngày → chủ nhật." },

          { group: "thoigian", q: "Tuấn đến trường lúc 7 giờ sáng và về nhà lúc 3 giờ chiều. Tuấn ở trường bao nhiêu giờ?",
            options: ["8 giờ", "4 giờ", "9 giờ", "7 giờ"], a: 0,
            exp: "3 giờ chiều = 15 giờ; 15 − 7 = 8 giờ." },

          { group: "thoigian", q: "Tuấn đến trường lúc 6 giờ sáng và về nhà lúc 4 giờ chiều. Tuấn ở trường bao nhiêu giờ?",
            options: ["10 giờ", "2 giờ", "11 giờ", "9 giờ"], a: 0,
            exp: "4 giờ chiều = 16 giờ; 16 − 6 = 10 giờ." },

          { group: "thoigian", q: "Tuấn đến trường lúc 6 giờ sáng và về nhà lúc 5 giờ chiều. Tuấn ở trường bao nhiêu giờ?",
            options: ["11 giờ", "1 giờ", "12 giờ", "10 giờ"], a: 0,
            exp: "5 giờ chiều = 17 giờ; 17 − 6 = 11 giờ." }
        ]
      },

      {
        id: "tl-toan-p2",
        title: "PHẦN II. TỰ LUẬN (4 điểm)",
        subtitle: "Đặt tính rồi tính. Viết đáp án vào ô trống.",
        points: 4,
        pickGroups: [
          { group: "datinh", pick: 2 },
          { group: "bt", pick: 1 },
          { group: "timso", pick: 1 },
          { group: "chuso", pick: 1 },
          { group: "baitoan", pick: 1 },
          { group: "btnguoc", pick: 1 },
          { group: "donvi", pick: 1 },
          { group: "hinh", pick: 1 },
          { group: "sonho", pick: 1 }
        ],
        questions: [
          /* ---------- Đặt tính rồi tính ---------- */
          { group: "datinh", q: "Tính: 46 + 5 = …",
            type: "number", a: 51, exp: "46 + 5 = 51." },

          { group: "datinh", q: "Tính: 81 − 38 = …",
            type: "number", a: 43, exp: "81 − 38 = 43." },

          { group: "datinh", q: "Tính: 52 − 24 = …",
            type: "number", a: 28, exp: "52 − 24 = 28." },

          { group: "datinh", q: "Tính: 36 + 44 = …",
            type: "number", a: 80, exp: "36 + 44 = 80." },

          { group: "datinh", q: "Tính: 36 + 19 = …",
            type: "number", a: 55, exp: "36 + 19 = 55." },

          { group: "datinh", q: "Tính: 54 + 17 = …",
            type: "number", a: 71, exp: "54 + 17 = 71." },

          { group: "datinh", q: "Tính: 80 − 37 = …",
            type: "number", a: 43, exp: "80 − 37 = 43." },

          { group: "datinh", q: "Tính: 92 − 46 = …",
            type: "number", a: 46, exp: "92 − 46 = 46." },

          { group: "datinh", q: "Tính: 47 + 24 = …",
            type: "number", a: 71, exp: "47 + 24 = 71." },

          { group: "datinh", q: "Tính: 56 + 31 = …",
            type: "number", a: 87, exp: "56 + 31 = 87." },

          { group: "datinh", q: "Tính: 78 − 56 = …",
            type: "number", a: 22, exp: "78 − 56 = 22." },

          { group: "datinh", q: "Tính: 58 − 17 = …",
            type: "number", a: 41, exp: "58 − 17 = 41." },

          { group: "datinh", q: "Tính: 71 + 19 = …",
            type: "number", a: 90, exp: "71 + 19 = 90." },

          { group: "datinh", q: "Tính: 5 + 83 = …",
            type: "number", a: 88, exp: "5 + 83 = 88." },

          { group: "datinh", q: "Tính: 62 − 18 = …",
            type: "number", a: 44, exp: "62 − 18 = 44." },

          { group: "datinh", q: "Tính: 78 − 17 = …",
            type: "number", a: 61, exp: "78 − 17 = 61." },

          /* ---------- Tính biểu thức ---------- */
          { group: "bt", q: "Tính: 53 − 29 + 16 = …",
            type: "number", a: 40, exp: "53 − 29 = 24; 24 + 16 = 40." },

          { group: "bt", q: "Tính: 25 + 65 − 48 = …",
            type: "number", a: 42, exp: "25 + 65 = 90; 90 − 48 = 42." },

          { group: "bt", q: "Tính: 19cm + 25cm − 23cm = … cm",
            type: "number", a: 21, exp: "19 + 25 = 44; 44 − 23 = 21 cm." },

          { group: "bt", q: "Tính: 63kg − 35kg + 26kg = … kg",
            type: "number", a: 54, exp: "63 − 35 = 28; 28 + 26 = 54 kg." },

          { group: "bt", q: "Tính: 84kg + 12kg − 27kg = … kg",
            type: "number", a: 69, exp: "84 + 12 = 96; 96 − 27 = 69 kg." },

          { group: "bt", q: "Tính: 85cm − 50cm − 29cm = … cm",
            type: "number", a: 6, exp: "85 − 50 = 35; 35 − 29 = 6 cm." },

          /* ---------- Tìm số cần điền ---------- */
          { group: "timso", q: "Số cần điền vào chỗ trống: … + 9 = 14 là:",
            type: "number", a: 5, exp: "14 − 9 = 5." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 15 − … = 8 là:",
            type: "number", a: 7, exp: "15 − 8 = 7." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 6 = 7 + … − 8 là:",
            type: "number", a: 7, exp: "7 + 7 − 8 = 6 → số cần điền là 7." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 6 + 2 = 17 là:",
            type: "number", a: 21, exp: "17 + 6 − 2 = 21." },

          /* ---------- Bài toán ---------- */
          { group: "baitoan", q: "Nhà Lan nuôi bò sữa. Ngày thứ nhất vắt được 43 lít sữa, ngày thứ hai vắt được nhiều hơn ngày thứ nhất 18 lít. Hỏi ngày thứ hai vắt được bao nhiêu lít sữa?",
            type: "number", a: 61, exp: "43 + 18 = 61 lít sữa." },

          { group: "baitoan", q: "Nhi bật xa được 87cm. Khôi bật xa hơn Nhi 5cm. Hỏi Khôi bật xa được bao nhiêu cm?",
            type: "number", a: 92, exp: "87 + 5 = 92 cm." },

          { group: "baitoan", q: "Bao thứ nhất đựng 36kg ngô, bao thứ hai đựng nhiều hơn bao thứ nhất 8kg. Hỏi bao thứ hai đựng bao nhiêu kg ngô?",
            type: "number", a: 44, exp: "36 + 8 = 44 kg." },

          { group: "baitoan", q: "Năm nay mẹ Mai 38 tuổi. Mẹ kém bố 7 tuổi. Hỏi năm nay bố Mai bao nhiêu tuổi?",
            type: "number", a: 45, exp: "38 + 7 = 45 tuổi." },

          { group: "baitoan", q: "Đàn gà thứ nhất có 52 con, đàn gà thứ hai có ít hơn đàn gà thứ nhất 15 con. Hỏi đàn gà thứ hai có bao nhiêu con gà?",
            type: "number", a: 37, exp: "52 − 15 = 37 con gà." },

          { group: "baitoan", q: "An có 5 chục viên bi, Bình có 32 viên bi. Hỏi An nhiều hơn Bình bao nhiêu viên bi?",
            type: "number", a: 18, exp: "5 chục = 50; 50 − 32 = 18 viên bi." },

          { group: "baitoan", q: "Nam có 38 viên bi. Rô-bốt có 34 viên bi. Hỏi Nam và Rô-bốt có tất cả bao nhiêu viên bi?",
            type: "number", a: 72, exp: "38 + 34 = 72 viên bi." },

          { group: "baitoan", q: "Lớp 2A có 38 học sinh, lớp 2B có nhiều hơn lớp 2A là 7 học sinh. Hỏi lớp 2B có bao nhiêu học sinh?",
            type: "number", a: 45, exp: "38 + 7 = 45 học sinh." },

          { group: "baitoan", q: "Bao gạo nặng 47kg, bao ngô nặng hơn bao gạo 2 chục kg. Hỏi bao ngô nặng bao nhiêu kg?",
            type: "number", a: 67, exp: "2 chục = 20; 47 + 20 = 67 kg." },

          { group: "baitoan", q: "Năm nay Minh 6 tuổi, bố hơn Minh 28 tuổi. Hỏi năm nay bố bao nhiêu tuổi?",
            type: "number", a: 34, exp: "6 + 28 = 34 tuổi." },

          { group: "baitoan", q: "Một cửa hàng buổi sáng bán được 68kg gạo, buổi chiều bán nhiều hơn buổi sáng 17kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu kg gạo?",
            type: "number", a: 85, exp: "68 + 17 = 85 kg gạo." },

          { group: "baitoan", q: "Lan có 16 quyển vở. Mẹ cho Lan thêm 14 quyển vở. Hỏi Lan có tất cả bao nhiêu quyển vở?",
            type: "number", a: 30, exp: "16 + 14 = 30 quyển vở." },

          { group: "baitoan", q: "Hà làm được 25 bông hoa, Lan làm được 2 chục bông hoa. Hỏi Hà làm được nhiều hơn Lan bao nhiêu bông hoa?",
            type: "number", a: 5, exp: "2 chục = 20; 25 − 20 = 5 bông hoa." },

          { group: "baitoan", q: "Chú ốc sên bò 65cm để đến trường rồi lại bò tiếp 30cm nữa để đến thư viện. Tính độ dài quãng đường mà ốc sên đã bò?",
            type: "number", a: 95, exp: "65 + 30 = 95 cm." },

          { group: "baitoan", q: "Một thanh gỗ dài 51cm, người ta đã cắt đi 7cm. Hỏi thanh gỗ đó còn lại bao nhiêu cm?",
            type: "number", a: 44, exp: "51 − 7 = 44 cm." },

          /* ---------- Đơn vị ---------- */
          { group: "donvi", q: "Tính: 5dm + 7cm = … cm",
            type: "number", a: 57, exp: "5 dm = 50 cm; 50 + 7 = 57 cm." },

          { group: "donvi", q: "Tính: 8dm − 7cm = … cm",
            type: "number", a: 73, exp: "8 dm = 80 cm; 80 − 7 = 73 cm." },

          { group: "donvi", q: "Tính: 3dm − 15cm = … cm",
            type: "number", a: 15, exp: "3 dm = 30 cm; 30 − 15 = 15 cm." },

          { group: "donvi", q: "Tính: 57cm + 28cm = … cm",
            type: "number", a: 85, exp: "57 + 28 = 85 cm." },

          /* ---------- Hình học ---------- */
          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 4cm, 2cm, 5cm.",
            type: "number", a: 11, exp: "4 + 2 + 5 = 11 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 5cm, 4cm, 7cm.",
            type: "number", a: 16, exp: "5 + 4 + 7 = 16 cm." },

          /* ---------- Sơ đồ số ---------- */
          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [31, 22],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(14, [{ op: "+ 17cm", shape: "triangle" }, { op: "− 9cm", shape: "circle" }]),
            exp: "14 + 17 = 31; 31 − 9 = 22." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [88, 10],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(30, [{ op: "+ 58l", shape: "triangle" }, { op: "− 78l", shape: "circle" }]),
            exp: "30 + 58 = 88; 88 − 78 = 10." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [56, 31],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(25, [{ op: "+ 31", shape: "triangle" }, { op: "− 25", shape: "circle" }]),
            exp: "25 + 31 = 56; 56 − 25 = 31." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [44, 75],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(63, [{ op: "− 19", shape: "triangle" }, { op: "+ 31", shape: "circle" }]),
            exp: "63 − 19 = 44; 44 + 31 = 75." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCDE (đơn vị: cm).",
            type: "number", a: 21,
            svg: tlZigzag4("6cm", "4cm", "6cm", "5cm"),
            exp: "6 + 4 + 6 + 5 = 21 cm." },

          /* ---------- Điền chữ số còn thiếu ---------- */
          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [7, 4], labels: ["ô A", "ô B"],
            svg: tlColumn("36", "+", " A", "B3"),
            exp: "6 + 7 = 13, viết 3 nhớ 1; 3 + 1 = 4. Phép tính: 36 + 7 = 43." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [4, 4], labels: ["ô A", "ô B"],
            svg: tlColumn("A9", "+", "45", "9B"),
            exp: "9 + 5 = 14, viết 4 nhớ 1; 4 + 4 + 1 = 9. Phép tính: 49 + 45 = 94." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A:",
            type: "number", a: 3,
            svg: tlColumn("90", "−", " A", "87"),
            exp: "90 − 87 = 3. Phép tính: 90 − 3 = 87." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [5, 2], labels: ["ô A", "ô B"],
            svg: tlColumn("7A", "−", "B9", "46"),
            exp: "15 − 9 = 6, nhớ 1; 2 thêm 1 bằng 3, 7 − 3 = 4. Phép tính: 75 − 29 = 46." },

          /* ---------- Tháp số, xếp kết quả ---------- */
          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [17, 25, 31, 56], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [11, 14, "A"], [5, 6, 8, 9]]),
            exp: "A = 8 + 9 = 17; B = 11 + 14 = 25; C = 14 + 17 = 31; D = 25 + 31 = 56." },

          { group: "sonho", q: "Tính 61 − 18; 19 + 27; 26 + 9; 73 − 45 rồi xếp các kết quả từ bé đến lớn:",
            type: "multi", answers: [28, 35, 43, 46], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "61 − 18 = 43; 19 + 27 = 46; 26 + 9 = 35; 73 − 45 = 28 → 28, 35, 43, 46." },

          { group: "sonho", q: "Tính 61 − 18; 19 + 27; 26 + 9; 73 − 45 rồi xếp các kết quả từ lớn đến bé:",
            type: "multi", answers: [46, 43, 35, 28], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "61 − 18 = 43; 19 + 27 = 46; 26 + 9 = 35; 73 − 45 = 28 → 46, 43, 35, 28." },

          /* ---------- Bài toán (bổ sung) ---------- */
          { group: "baitoan", q: "Xuân nặng 32kg. Thu nhẹ hơn Xuân 3kg. Hỏi Thu nặng bao nhiêu kg?",
            type: "number", a: 29, exp: "32 − 3 = 29 kg." },

          { group: "baitoan", q: "Năm nay An 12 tuổi. Bình kém An 4 tuổi. Hỏi năm nay Bình bao nhiêu tuổi?",
            type: "number", a: 8, exp: "12 − 4 = 8 tuổi." },

          /* ---------- Bài toán ngược, tổng – hiệu thay đổi ---------- */
          { group: "btnguoc", q: "Lan cho Thu 12 viên phấn thì Lan còn lại ba chục viên phấn. Hỏi lúc đầu Lan có bao nhiêu viên phấn?",
            type: "number", a: 42, exp: "Ba chục = 30; 30 + 12 = 42 viên phấn." },

          { group: "btnguoc", q: "Vườn nhà Lan có 17 quả bí xanh và bí đỏ, trong đó có 8 quả bí xanh. Hỏi vườn nhà Lan có bao nhiêu quả bí đỏ?",
            type: "number", a: 9, exp: "17 − 8 = 9 quả bí đỏ." },

          { group: "btnguoc", q: "Hoa có 5 chục quả bóng xanh và đỏ, trong đó có 16 quả bóng xanh. Hỏi Hoa có bao nhiêu quả bóng đỏ?",
            type: "number", a: 34, exp: "5 chục = 50; 50 − 16 = 34 quả bóng đỏ." },

          { group: "btnguoc", q: "Anh cân nặng 45kg. Anh nặng hơn em 5kg. Hỏi em cân nặng bao nhiêu kg?",
            type: "number", a: 40, exp: "Anh nặng hơn em nên em nhẹ hơn anh: 45 − 5 = 40 kg." },

          { group: "btnguoc", q: "Một cửa hàng bán được 18l dầu ăn. Số dầu ăn nhiều hơn số nước mắm 6l. Hỏi cửa hàng bán được bao nhiêu lít nước mắm?",
            type: "number", a: 12, exp: "Số nước mắm ít hơn số dầu ăn: 18 − 6 = 12 lít." },

          { group: "btnguoc", q: "Lan cân nặng 29kg. Nếu Lan nặng thêm 6kg nữa thì bằng cân nặng của Thu. Hỏi Thu cân nặng bao nhiêu kg?",
            type: "number", a: 35, exp: "29 + 6 = 35 kg." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 42, tổng là 81. Số hạng thứ hai là:",
            type: "number", a: 39, exp: "81 − 42 = 39." },

          { group: "btnguoc", q: "Tổng của hai số là 65. Nếu bớt một số hạng đi 7 đơn vị và giữ nguyên số hạng kia thì tổng mới là:",
            type: "number", a: 58, exp: "Bớt một số hạng 7 đơn vị thì tổng cũng bớt 7: 65 − 7 = 58." },

          { group: "btnguoc", q: "Sau khi thêm vào số lớn 19 đơn vị và bớt ở số bé 7 đơn vị thì tổng hai số bằng 72. Tổng hai số ban đầu là:",
            type: "number", a: 60, exp: "72 − 19 + 7 = 60." },

          { group: "btnguoc", q: "Một phép trừ có số bị trừ bằng số trừ và bằng 16. Hiệu là:",
            type: "number", a: 0, exp: "16 − 16 = 0." },

          { group: "btnguoc", q: "Hiệu của 35 và số lớn nhất có một chữ số là:",
            type: "number", a: 26, exp: "Số lớn nhất có một chữ số là 9; 35 − 9 = 26." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 38, số hạng thứ hai là số lớn nhất có một chữ số. Tổng là:",
            type: "number", a: 47, exp: "38 + 9 = 47." },

          { group: "btnguoc", q: "Số bị trừ là số lớn nhất có hai chữ số khác nhau, số trừ là số liền trước của 54. Hiệu là:",
            type: "number", a: 45, exp: "Số bị trừ là 98, số trừ là 53; 98 − 53 = 45." },

          /* =====  CÂU THAY SỐ: giữ nguyên dạng đề trên lớp, chỉ đổi số  ===== */
          { group: "datinh", q: "Tính: 74 − 38 = …",
            type: "number", a: 36, exp: "74 − 38 = 36." },

          { group: "datinh", q: "Tính: 74 − 6 = …",
            type: "number", a: 68, exp: "74 − 6 = 68." },

          { group: "datinh", q: "Tính: 28 − 14 = …",
            type: "number", a: 14, exp: "28 − 14 = 14." },

          { group: "datinh", q: "Tính: 97 − 58 = …",
            type: "number", a: 39, exp: "97 − 58 = 39." },

          { group: "datinh", q: "Tính: 91 − 57 = …",
            type: "number", a: 34, exp: "91 − 57 = 34." },

          { group: "datinh", q: "Tính: 35 + 56 = …",
            type: "number", a: 91, exp: "35 + 56 = 91." },

          { group: "datinh", q: "Tính: 15 + 37 = …",
            type: "number", a: 52, exp: "15 + 37 = 52." },

          { group: "datinh", q: "Tính: 47 + 25 = …",
            type: "number", a: 72, exp: "47 + 25 = 72." },

          { group: "datinh", q: "Tính: 38 + 12 = …",
            type: "number", a: 50, exp: "38 + 12 = 50." },

          { group: "datinh", q: "Tính: 73 − 19 = …",
            type: "number", a: 54, exp: "73 − 19 = 54." },

          { group: "datinh", q: "Tính: 55 + 35 = …",
            type: "number", a: 90, exp: "55 + 35 = 90." },

          { group: "datinh", q: "Tính: 83 + 8 = …",
            type: "number", a: 91, exp: "83 + 8 = 91." },

          { group: "datinh", q: "Tính: 43 − 34 = …",
            type: "number", a: 9, exp: "43 − 34 = 9." },

          { group: "datinh", q: "Tính: 75 − 6 = …",
            type: "number", a: 69, exp: "75 − 6 = 69." },

          { group: "datinh", q: "Tính: 81 − 54 = …",
            type: "number", a: 27, exp: "81 − 54 = 27." },

          { group: "datinh", q: "Tính: 80 − 44 = …",
            type: "number", a: 36, exp: "80 − 44 = 36." },

          { group: "datinh", q: "Tính: 90 − 64 = …",
            type: "number", a: 26, exp: "90 − 64 = 26." },

          { group: "datinh", q: "Tính: 36 + 29 = …",
            type: "number", a: 65, exp: "36 + 29 = 65." },

          { group: "datinh", q: "Tính: 87 − 48 = …",
            type: "number", a: 39, exp: "87 − 48 = 39." },

          { group: "datinh", q: "Tính: 36 − 18 = …",
            type: "number", a: 18, exp: "36 − 18 = 18." },

          { group: "datinh", q: "Tính: 36 − 5 = …",
            type: "number", a: 31, exp: "36 − 5 = 31." },

          { group: "datinh", q: "Tính: 63 − 56 = …",
            type: "number", a: 7, exp: "63 − 56 = 7." },

          { group: "datinh", q: "Tính: 42 + 18 = …",
            type: "number", a: 60, exp: "42 + 18 = 60." },

          { group: "datinh", q: "Tính: 70 − 6 = …",
            type: "number", a: 64, exp: "70 − 6 = 64." },

          { group: "bt", q: "Tính: 79cm − 36cm + 7cm = … cm",
            type: "number", a: 50, exp: "79 − 36 = 43; 43 + 7 = 50 cm." },

          { group: "bt", q: "Tính: 51l + 22l − 48l = … l",
            type: "number", a: 25, exp: "51 + 22 = 73; 73 − 48 = 25 l." },

          { group: "bt", q: "Tính: 73 − 20 + 32 = …",
            type: "number", a: 85, exp: "73 − 20 = 53; 53 + 32 = 85." },

          { group: "bt", q: "Tính: 56cm + 33cm − 26cm = … cm",
            type: "number", a: 63, exp: "56 + 33 = 89; 89 − 26 = 63 cm." },

          { group: "bt", q: "Tính: 68kg + 8kg − 9kg = … kg",
            type: "number", a: 67, exp: "68 + 8 = 76; 76 − 9 = 67 kg." },

          { group: "bt", q: "Tính: 64 − 17 − 34 = …",
            type: "number", a: 13, exp: "64 − 17 = 47; 47 − 34 = 13." },

          { group: "bt", q: "Tính: 69kg − 31kg − 33kg = … kg",
            type: "number", a: 5, exp: "69 − 31 = 38; 38 − 33 = 5 kg." },

          { group: "bt", q: "Tính: 76kg − 18kg + 10kg = … kg",
            type: "number", a: 68, exp: "76 − 18 = 58; 58 + 10 = 68 kg." },

          { group: "bt", q: "Tính: 84cm − 42cm − 12cm = … cm",
            type: "number", a: 30, exp: "84 − 42 = 42; 42 − 12 = 30 cm." },

          { group: "bt", q: "Tính: 74l − 24l + 45l = … l",
            type: "number", a: 95, exp: "74 − 24 = 50; 50 + 45 = 95 l." },

          { group: "bt", q: "Tính: 85 − 7 − 37 = …",
            type: "number", a: 41, exp: "85 − 7 = 78; 78 − 37 = 41." },

          { group: "bt", q: "Tính: 67 − 44 + 28 = …",
            type: "number", a: 51, exp: "67 − 44 = 23; 23 + 28 = 51." },

          { group: "bt", q: "Tính: 53 − 19 + 44 = …",
            type: "number", a: 78, exp: "53 − 19 = 34; 34 + 44 = 78." },

          { group: "bt", q: "Tính: 53cm − 6cm + 15cm = … cm",
            type: "number", a: 62, exp: "53 − 6 = 47; 47 + 15 = 62 cm." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 12 − … = 5 là:",
            type: "number", a: 7, exp: "12 − 5 = 7." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 6 + 8 = 19 là:",
            type: "number", a: 17, exp: "19 + 6 − 8 = 17." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 17 − … = 12 là:",
            type: "number", a: 5, exp: "17 − 12 = 5." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 16 − … = 13 là:",
            type: "number", a: 3, exp: "16 − 13 = 3." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … + 6 = 13 là:",
            type: "number", a: 7, exp: "13 − 6 = 7." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … + 8 = 15 là:",
            type: "number", a: 7, exp: "15 − 8 = 7." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 8 + 5 = 17 là:",
            type: "number", a: 20, exp: "17 + 8 − 5 = 20." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 3 + 6 = 39 là:",
            type: "number", a: 36, exp: "39 + 3 − 6 = 36." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 9 + 3 = 53 là:",
            type: "number", a: 59, exp: "53 + 9 − 3 = 59." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 8 + 4 = 21 là:",
            type: "number", a: 25, exp: "21 + 8 − 4 = 25." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 4 + 6 = 61 là:",
            type: "number", a: 59, exp: "61 + 4 − 6 = 59." },

          { group: "timso", q: "Số cần điền vào chỗ trống: 12 − … = 4 là:",
            type: "number", a: 8, exp: "12 − 4 = 8." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 3 + 9 = 62 là:",
            type: "number", a: 56, exp: "62 + 3 − 9 = 56." },

          { group: "timso", q: "Số cần điền vào chỗ trống: … − 5 + 6 = 35 là:",
            type: "number", a: 34, exp: "35 + 5 − 6 = 34." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [8, 4], labels: ["ô A", "ô B"],
            svg: tlColumn("32", "+", " A", "B0"),
            exp: "32 + 8 = 40 nên A = 8, B = 4." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [9, 5], labels: ["ô A", "ô B"],
            svg: tlColumn("49", "+", " A", "B8"),
            exp: "49 + 9 = 58 nên A = 9, B = 5." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [0, 4], labels: ["ô A", "ô B"],
            svg: tlColumn("6A", "−", "B7", "13"),
            exp: "60 − 47 = 13 nên A = 0, B = 4." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [3, 0], labels: ["ô A", "ô B"],
            svg: tlColumn("A7", "+", "23", "6B"),
            exp: "37 + 23 = 60 nên A = 3, B = 0." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [6, 2], labels: ["ô A", "ô B"],
            svg: tlColumn("A8", "+", "14", "8B"),
            exp: "68 + 14 = 82 nên A = 6, B = 2." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [5, 4], labels: ["ô A", "ô B"],
            svg: tlColumn("A5", "+", "29", "8B"),
            exp: "55 + 29 = 84 nên A = 5, B = 4." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [9, 3], labels: ["ô A", "ô B"],
            svg: tlColumn("28", "+", " A", "B7"),
            exp: "28 + 9 = 37 nên A = 9, B = 3." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [3, 1], labels: ["ô A", "ô B"],
            svg: tlColumn("5A", "−", "B5", "38"),
            exp: "53 − 15 = 38 nên A = 3, B = 1." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [4, 2], labels: ["ô A", "ô B"],
            svg: tlColumn("A5", "+", "37", "8B"),
            exp: "45 + 37 = 82 nên A = 4, B = 2." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [6, 7], labels: ["ô A", "ô B"],
            svg: tlColumn("A9", "+", "28", "9B"),
            exp: "69 + 28 = 97 nên A = 6, B = 7." },

          { group: "chuso", q: "Điền chữ số thích hợp vào ô A và ô B:",
            type: "multi", answers: [9, 8], labels: ["ô A", "ô B"],
            svg: tlColumn("78", "+", " A", "B7"),
            exp: "78 + 9 = 87 nên A = 9, B = 8." },

          { group: "baitoan", q: "Nhà Lan nuôi bò sữa. Ngày thứ nhất vắt được 61 lít sữa, ngày thứ hai vắt được nhiều hơn ngày thứ nhất 26 lít. Hỏi ngày thứ hai vắt được bao nhiêu lít sữa?",
            type: "number", a: 87, exp: "61 + 26 = 87 lít sữa." },

          { group: "baitoan", q: "Nhà Lan nuôi bò sữa. Ngày thứ nhất vắt được 64 lít sữa, ngày thứ hai vắt được nhiều hơn ngày thứ nhất 23 lít. Hỏi ngày thứ hai vắt được bao nhiêu lít sữa?",
            type: "number", a: 87, exp: "64 + 23 = 87 lít sữa." },

          { group: "baitoan", q: "Nhi bật xa được 82cm. Khôi bật xa hơn Nhi 6cm. Hỏi Khôi bật xa được bao nhiêu cm?",
            type: "number", a: 88, exp: "82 + 6 = 88 cm." },

          { group: "baitoan", q: "Nhi bật xa được 83cm. Khôi bật xa hơn Nhi 8cm. Hỏi Khôi bật xa được bao nhiêu cm?",
            type: "number", a: 91, exp: "83 + 8 = 91 cm." },

          { group: "baitoan", q: "Bao thứ nhất đựng 55kg ngô, bao thứ hai đựng nhiều hơn bao thứ nhất 14kg. Hỏi bao thứ hai đựng bao nhiêu kg ngô?",
            type: "number", a: 69, exp: "55 + 14 = 69 kg." },

          { group: "baitoan", q: "Bao thứ nhất đựng 30kg ngô, bao thứ hai đựng nhiều hơn bao thứ nhất 6kg. Hỏi bao thứ hai đựng bao nhiêu kg ngô?",
            type: "number", a: 36, exp: "30 + 6 = 36 kg." },

          { group: "baitoan", q: "Năm nay mẹ Mai 33 tuổi. Mẹ kém bố 2 tuổi. Hỏi năm nay bố Mai bao nhiêu tuổi?",
            type: "number", a: 35, exp: "33 + 2 = 35 tuổi." },

          { group: "baitoan", q: "Năm nay mẹ Mai 34 tuổi. Mẹ kém bố 3 tuổi. Hỏi năm nay bố Mai bao nhiêu tuổi?",
            type: "number", a: 37, exp: "34 + 3 = 37 tuổi." },

          { group: "baitoan", q: "Đàn gà thứ nhất có 49 con, đàn gà thứ hai có ít hơn đàn gà thứ nhất 14 con. Hỏi đàn gà thứ hai có bao nhiêu con gà?",
            type: "number", a: 35, exp: "49 − 14 = 35 con gà." },

          { group: "baitoan", q: "Đàn gà thứ nhất có 80 con, đàn gà thứ hai có ít hơn đàn gà thứ nhất 19 con. Hỏi đàn gà thứ hai có bao nhiêu con gà?",
            type: "number", a: 61, exp: "80 − 19 = 61 con gà." },

          { group: "baitoan", q: "Nam có 26 viên bi. Rô-bốt có 43 viên bi. Hỏi Nam và Rô-bốt có tất cả bao nhiêu viên bi?",
            type: "number", a: 69, exp: "26 + 43 = 69 viên bi." },

          { group: "baitoan", q: "Nam có 36 viên bi. Rô-bốt có 33 viên bi. Hỏi Nam và Rô-bốt có tất cả bao nhiêu viên bi?",
            type: "number", a: 69, exp: "36 + 33 = 69 viên bi." },

          { group: "baitoan", q: "Lớp 2A có 35 học sinh, lớp 2B có nhiều hơn lớp 2A là 9 học sinh. Hỏi lớp 2B có bao nhiêu học sinh?",
            type: "number", a: 44, exp: "35 + 9 = 44 học sinh." },

          { group: "baitoan", q: "Lớp 2A có 35 học sinh, lớp 2B có nhiều hơn lớp 2A là 3 học sinh. Hỏi lớp 2B có bao nhiêu học sinh?",
            type: "number", a: 38, exp: "35 + 3 = 38 học sinh." },

          { group: "baitoan", q: "Một cửa hàng buổi sáng bán được 49kg gạo, buổi chiều bán nhiều hơn buổi sáng 28kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu kg gạo?",
            type: "number", a: 77, exp: "49 + 28 = 77 kg gạo." },

          { group: "baitoan", q: "Một cửa hàng buổi sáng bán được 52kg gạo, buổi chiều bán nhiều hơn buổi sáng 21kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu kg gạo?",
            type: "number", a: 73, exp: "52 + 21 = 73 kg gạo." },

          { group: "baitoan", q: "Lan có 25 quyển vở. Mẹ cho Lan thêm 10 quyển vở. Hỏi Lan có tất cả bao nhiêu quyển vở?",
            type: "number", a: 35, exp: "25 + 10 = 35 quyển vở." },

          { group: "baitoan", q: "Lan có 27 quyển vở. Mẹ cho Lan thêm 18 quyển vở. Hỏi Lan có tất cả bao nhiêu quyển vở?",
            type: "number", a: 45, exp: "27 + 18 = 45 quyển vở." },

          { group: "baitoan", q: "Một thanh gỗ dài 92cm, người ta đã cắt đi 11cm. Hỏi thanh gỗ đó còn lại bao nhiêu cm?",
            type: "number", a: 81, exp: "92 − 11 = 81 cm." },

          { group: "baitoan", q: "Một thanh gỗ dài 44cm, người ta đã cắt đi 28cm. Hỏi thanh gỗ đó còn lại bao nhiêu cm?",
            type: "number", a: 16, exp: "44 − 28 = 16 cm." },

          { group: "baitoan", q: "Xuân nặng 30kg. Thu nhẹ hơn Xuân 4kg. Hỏi Thu nặng bao nhiêu kg?",
            type: "number", a: 26, exp: "30 − 4 = 26 kg." },

          { group: "baitoan", q: "Xuân nặng 29kg. Thu nhẹ hơn Xuân 3kg. Hỏi Thu nặng bao nhiêu kg?",
            type: "number", a: 26, exp: "29 − 3 = 26 kg." },

          { group: "btnguoc", q: "Lan cho Thu 25 viên phấn thì Lan còn lại 20 viên phấn. Hỏi lúc đầu Lan có bao nhiêu viên phấn?",
            type: "number", a: 45, exp: "25 + 20 = 45 viên phấn." },

          { group: "btnguoc", q: "Lan cho Thu 17 viên phấn thì Lan còn lại 21 viên phấn. Hỏi lúc đầu Lan có bao nhiêu viên phấn?",
            type: "number", a: 38, exp: "17 + 21 = 38 viên phấn." },

          { group: "btnguoc", q: "Vườn nhà Lan có 38 quả bí xanh và bí đỏ, trong đó có 14 quả bí xanh. Hỏi vườn nhà Lan có bao nhiêu quả bí đỏ?",
            type: "number", a: 24, exp: "38 − 14 = 24 quả bí đỏ." },

          { group: "btnguoc", q: "Vườn nhà Lan có 25 quả bí xanh và bí đỏ, trong đó có 10 quả bí xanh. Hỏi vườn nhà Lan có bao nhiêu quả bí đỏ?",
            type: "number", a: 15, exp: "25 − 10 = 15 quả bí đỏ." },

          { group: "btnguoc", q: "Hoa có 59 quả bóng xanh và đỏ, trong đó có 20 quả bóng xanh. Hỏi Hoa có bao nhiêu quả bóng đỏ?",
            type: "number", a: 39, exp: "59 − 20 = 39 quả bóng đỏ." },

          { group: "btnguoc", q: "Hoa có 52 quả bóng xanh và đỏ, trong đó có 28 quả bóng xanh. Hỏi Hoa có bao nhiêu quả bóng đỏ?",
            type: "number", a: 24, exp: "52 − 28 = 24 quả bóng đỏ." },

          { group: "btnguoc", q: "Anh cân nặng 40kg. Anh nặng hơn em 4kg. Hỏi em cân nặng bao nhiêu kg?",
            type: "number", a: 36, exp: "40 − 4 = 36 kg." },

          { group: "btnguoc", q: "Anh cân nặng 34kg. Anh nặng hơn em 5kg. Hỏi em cân nặng bao nhiêu kg?",
            type: "number", a: 29, exp: "34 − 5 = 29 kg." },

          { group: "btnguoc", q: "Một cửa hàng bán được 34l dầu ăn. Số dầu ăn nhiều hơn số nước mắm 8l. Hỏi cửa hàng bán được bao nhiêu lít nước mắm?",
            type: "number", a: 26, exp: "34 − 8 = 26 lít." },

          { group: "btnguoc", q: "Một cửa hàng bán được 35l dầu ăn. Số dầu ăn nhiều hơn số nước mắm 17l. Hỏi cửa hàng bán được bao nhiêu lít nước mắm?",
            type: "number", a: 18, exp: "35 − 17 = 18 lít." },

          { group: "btnguoc", q: "Lan cân nặng 22kg. Nếu Lan nặng thêm 8kg nữa thì bằng cân nặng của Thu. Hỏi Thu cân nặng bao nhiêu kg?",
            type: "number", a: 30, exp: "22 + 8 = 30 kg." },

          { group: "btnguoc", q: "Lan cân nặng 28kg. Nếu Lan nặng thêm 6kg nữa thì bằng cân nặng của Thu. Hỏi Thu cân nặng bao nhiêu kg?",
            type: "number", a: 34, exp: "28 + 6 = 34 kg." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 28, tổng là 54. Số hạng thứ hai là:",
            type: "number", a: 26, exp: "54 − 28 = 26." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 14, tổng là 50. Số hạng thứ hai là:",
            type: "number", a: 36, exp: "50 − 14 = 36." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 58, tổng là 91. Số hạng thứ hai là:",
            type: "number", a: 33, exp: "91 − 58 = 33." },

          { group: "btnguoc", q: "Tổng của hai số là 66. Nếu thêm vào một số hạng 4 đơn vị và giữ nguyên số hạng kia thì tổng mới là:",
            type: "number", a: 70, exp: "Tổng cũng tăng 4: 66 + 4 = 70." },

          { group: "btnguoc", q: "Tổng của hai số là 67. Nếu bớt ở một số hạng 6 đơn vị và giữ nguyên số hạng kia thì tổng mới là:",
            type: "number", a: 61, exp: "Tổng cũng giảm 6: 67 − 6 = 61." },

          { group: "btnguoc", q: "Tổng của hai số là 56. Nếu thêm vào một số hạng 8 đơn vị và giữ nguyên số hạng kia thì tổng mới là:",
            type: "number", a: 64, exp: "Tổng cũng tăng 8: 56 + 8 = 64." },

          { group: "btnguoc", q: "Sau khi thêm vào số lớn 12 đơn vị và bớt ở số bé 3 đơn vị thì tổng hai số bằng 85. Tổng hai số ban đầu là:",
            type: "number", a: 76, exp: "85 − 12 + 3 = 76." },

          { group: "btnguoc", q: "Sau khi thêm vào số lớn 22 đơn vị và bớt ở số bé 8 đơn vị thì tổng hai số bằng 67. Tổng hai số ban đầu là:",
            type: "number", a: 53, exp: "67 − 22 + 8 = 53." },

          { group: "btnguoc", q: "Hiệu của 72 và số lớn nhất có một chữ số là:",
            type: "number", a: 63, exp: "Số lớn nhất có một chữ số là 9; 72 − 9 = 63." },

          { group: "btnguoc", q: "Hiệu của 45 và số lớn nhất có một chữ số là:",
            type: "number", a: 36, exp: "Số lớn nhất có một chữ số là 9; 45 − 9 = 36." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 28, số hạng thứ hai là số lớn nhất có một chữ số. Tổng là:",
            type: "number", a: 37, exp: "28 + 9 = 37." },

          { group: "btnguoc", q: "Số hạng thứ nhất là 49, số hạng thứ hai là số lớn nhất có một chữ số. Tổng là:",
            type: "number", a: 58, exp: "49 + 9 = 58." },

          { group: "donvi", q: "Tính: 8dm + 6cm = … cm",
            type: "number", a: 86, exp: "8 dm = 80 cm; 80 + 6 = 86 cm." },

          { group: "donvi", q: "Tính: 29cm + 35cm = … cm",
            type: "number", a: 64, exp: "29 + 35 = 64 cm." },

          { group: "donvi", q: "Tính: 5dm + 4cm = … cm",
            type: "number", a: 54, exp: "5 dm = 50 cm; 50 + 4 = 54 cm." },

          { group: "donvi", q: "Tính: 8dm + 3cm = … cm",
            type: "number", a: 83, exp: "8 dm = 80 cm; 80 + 3 = 83 cm." },

          { group: "donvi", q: "Tính: 16cm + 8cm = … cm",
            type: "number", a: 24, exp: "16 + 8 = 24 cm." },

          { group: "donvi", q: "Tính: 6dm + 5cm = … cm",
            type: "number", a: 65, exp: "6 dm = 60 cm; 60 + 5 = 65 cm." },

          { group: "donvi", q: "Tính: 25cm + 5cm = … cm",
            type: "number", a: 30, exp: "25 + 5 = 30 cm." },

          { group: "donvi", q: "Tính: 53cm + 17cm = … cm",
            type: "number", a: 70, exp: "53 + 17 = 70 cm." },

          { group: "donvi", q: "Tính: 6dm + 6cm = … cm",
            type: "number", a: 66, exp: "6 dm = 60 cm; 60 + 6 = 66 cm." },

          { group: "donvi", q: "Tính: 4dm − 5cm = … cm",
            type: "number", a: 35, exp: "4 dm = 40 cm; 40 − 5 = 35 cm." },

          { group: "donvi", q: "Tính: 26cm + 9cm = … cm",
            type: "number", a: 35, exp: "26 + 9 = 35 cm." },

          { group: "donvi", q: "Tính: 7dm + 2cm = … cm",
            type: "number", a: 72, exp: "7 dm = 70 cm; 70 + 2 = 72 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 3cm, 8cm, 6cm (đơn vị: cm).",
            type: "number", a: 17,
            svg: svgZigzag("3cm", "8cm", "6cm"),
            exp: "3 + 8 + 6 = 17 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 6cm, 7cm, 7cm (đơn vị: cm).",
            type: "number", a: 20,
            svg: svgZigzag("6cm", "7cm", "7cm"),
            exp: "6 + 7 + 7 = 20 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 6cm, 3cm, 7cm (đơn vị: cm).",
            type: "number", a: 16,
            svg: svgZigzag("6cm", "3cm", "7cm"),
            exp: "6 + 3 + 7 = 16 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 9cm, 2cm, 5cm (đơn vị: cm).",
            type: "number", a: 16,
            svg: svgZigzag("9cm", "2cm", "5cm"),
            exp: "9 + 2 + 5 = 16 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCDE (đơn vị: cm).",
            type: "number", a: 19,
            svg: tlZigzag4("6cm", "2cm", "5cm", "6cm"),
            exp: "6 + 2 + 5 + 6 = 19 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCDE (đơn vị: cm).",
            type: "number", a: 17,
            svg: tlZigzag4("5cm", "6cm", "3cm", "3cm"),
            exp: "5 + 6 + 3 + 3 = 17 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCDE (đơn vị: cm).",
            type: "number", a: 16,
            svg: tlZigzag4("2cm", "9cm", "2cm", "3cm"),
            exp: "2 + 9 + 2 + 3 = 16 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCDE (đơn vị: cm).",
            type: "number", a: 25,
            svg: tlZigzag4("6cm", "9cm", "6cm", "4cm"),
            exp: "6 + 9 + 6 + 4 = 25 cm." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [39, 12], labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(59, [{ op: "− 20", shape: "triangle" }, { op: "− 27", shape: "circle" }]),
            exp: "59 − 20 = 39; 39 − 27 = 12." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [90, 75], labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(64, [{ op: "+ 26", shape: "triangle" }, { op: "− 15", shape: "circle" }]),
            exp: "64 + 26 = 90; 90 − 15 = 75." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [15, 23], labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(40, [{ op: "− 25", shape: "rect" }, { op: "+ 8", shape: "circle" }]),
            exp: "40 − 25 = 15; 15 + 8 = 23." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [63, 34], labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(51, [{ op: "+ 12", shape: "rect" }, { op: "− 29", shape: "circle" }]),
            exp: "51 + 12 = 63; 63 − 29 = 34." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [37, 57], labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(57, [{ op: "− 20", shape: "rect" }, { op: "+ 20", shape: "circle" }]),
            exp: "57 − 20 = 37; 37 + 20 = 57." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [78, 69], labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(63, [{ op: "+ 15", shape: "triangle" }, { op: "− 9", shape: "circle" }]),
            exp: "63 + 15 = 78; 78 − 9 = 69." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [20, 61], labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(27, [{ op: "− 7", shape: "rect" }, { op: "+ 41", shape: "circle" }]),
            exp: "27 − 7 = 20; 20 + 41 = 61." },

          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [13, 22, 26, 48], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [9, 13, "A"], [6, 3, 10, 3]]),
            exp: "A = 10 + 3 = 13; B = 9 + 13 = 22; C = 13 + 13 = 26; D = 22 + 26 = 48." },

          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [14, 19, 26, 45], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [7, 12, "A"], [3, 4, 8, 6]]),
            exp: "A = 8 + 6 = 14; B = 7 + 12 = 19; C = 12 + 14 = 26; D = 19 + 26 = 45." },

          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [7, 38, 23, 61], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [22, 16, "A"], [10, 12, 4, 3]]),
            exp: "A = 4 + 3 = 7; B = 22 + 16 = 38; C = 16 + 7 = 23; D = 38 + 23 = 61." },

          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [15, 29, 30, 59], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [14, 15, "A"], [4, 10, 5, 10]]),
            exp: "A = 5 + 10 = 15; B = 14 + 15 = 29; C = 15 + 15 = 30; D = 29 + 30 = 59." },

          { group: "sonho", q: "Mỗi ô tròn bằng tổng hai ô ngay dưới nó. Điền số thích hợp vào các ô:",
            type: "multi", answers: [10, 29, 25, 54], labels: ["ô A", "ô B", "ô C", "ô D"],
            svg: tlPyramid([["D"], ["B", "C"], [14, 15, "A"], [4, 10, 5, 5]]),
            exp: "A = 5 + 5 = 10; B = 14 + 15 = 29; C = 15 + 10 = 25; D = 29 + 25 = 54." },

          { group: "sonho", q: "Tính 14 + 46; 82 − 20; 75 − 17; 23 + 6 rồi xếp các kết quả từ lớn đến bé:",
            type: "multi", answers: [62, 60, 58, 29], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "14 + 46 = 60; 82 − 20 = 62; 75 − 17 = 58; 23 + 6 = 29 → 62, 60, 58, 29." },

          { group: "sonho", q: "Tính 29 − 7; 53 − 12; 91 − 15; 86 − 30 rồi xếp các kết quả từ bé đến lớn:",
            type: "multi", answers: [22, 41, 56, 76], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "29 − 7 = 22; 53 − 12 = 41; 91 − 15 = 76; 86 − 30 = 56 → 22, 41, 56, 76." },

          { group: "sonho", q: "Tính 22 + 48; 89 − 17; 86 − 49; 96 − 47 rồi xếp các kết quả từ lớn đến bé:",
            type: "multi", answers: [72, 70, 49, 37], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "22 + 48 = 70; 89 − 17 = 72; 86 − 49 = 37; 96 − 47 = 49 → 72, 70, 49, 37." },

          { group: "sonho", q: "Tính 95 − 11; 13 + 55; 6 + 28; 64 + 16 rồi xếp các kết quả từ lớn đến bé:",
            type: "multi", answers: [84, 80, 68, 34], labels: ["số thứ nhất", "số thứ hai", "số thứ ba", "số thứ tư"],
            exp: "95 − 11 = 84; 13 + 55 = 68; 6 + 28 = 34; 64 + 16 = 80 → 84, 80, 68, 34." }
        ]
      }
    ]
  },

  /* ====================== MÔN TIẾNG VIỆT ====================== */
  tiengvat: {
    name: "Tiếng Việt",
    short: "Tiếng Việt",
    timeLimit: 45,
    deSo: 1,
    parts: [
      {
        id: "tl-tv-p1",
        title: "PHẦN I. ĐỌC HIỂU (6 điểm)",
        subtitle: "Đọc kỹ đoạn văn rồi chọn đáp án đúng.",
        points: 6,
        pickPassages: 4,   // mỗi đề lấy ngẫu nhiên 4 bài đọc
        perPassage: 3,     // mỗi bài đọc lấy 3 câu hỏi
        questions: [
          {
            group: "tl-bai1",
            passageTitle: "Chuyện trong vườn",
            passage: "Có một cây hoa giấy và một cây táo cùng sống trong một khu vườn. Mùa xuân, cây hoa giấy đâm chồi, nảy lộc. Hàng trăm bông hoa thắm đỏ nở đồng loạt trông như một bức thảm tuyệt đẹp. Hoa giấy thích lắm, nó nói với cây táo: – Táo ơi! Cậu làm xấu cả khu vườn này đấy. Cậu nên đi khỏi đây để lấy chỗ cho tớ trổ hoa. Cây táo im lặng. Một thời gian sau, cây táo bắt đầu trổ hoa. Rồi hoa tàn và kết thành quả. Đến mùa thu, thì những quả táo đã to và chín vàng. Khi thấy chủ vườn vui mừng bên cây táo, hoa giấy rất buồn. Thấy vậy, cây táo thì thầm: Bạn đừng buồn, hai chúng ta mỗi người một việc. Tôi thì cho quả ngọt, bạn thì cho sắc hoa và bóng mát.",
            q: "Mùa xuân, hoa giấy:",
            options: ["Đâm chồi, nảy lộc", "Đâm chồi, nở hoa", "Rụng lá, đâm chồi"], a: 0,
            exp: "Trong bài: “cây hoa giấy đâm chồi, nảy lộc”."
          },
          {
            group: "tl-bai1",
            q: "Hoa giấy nói: “Cậu làm xấu cả khu vườn này đấy” với cây táo vì:",
            options: ["Không ra nhiều hoa đỏ thắm", "Có hoa đẹp hơn hoa giấy", "Chiếm chỗ ở của hoa giấy", "Cây táo không kết quả"], a: 0,
            exp: "Hoa giấy nói vậy vì cây táo ít hoa, không đẹp bằng mình."
          },
          {
            group: "tl-bai1",
            q: "Thấy hoa giấy buồn, cây táo đã an ủi bạn:",
            options: ["Mỗi cây đều có ích cho mọi người", "Đừng buồn, mình sẽ đi nơi khác", "Không sao, mình không giận đâu", "Cậu cứ buồn đi"], a: 0,
            exp: "Cây táo nói: “Mỗi người một việc. Tôi thì cho quả ngọt, bạn thì cho sắc hoa và bóng mát.”"
          },
          {
            group: "tl-bai1",
            q: "Cây táo trong bài đã làm gì vào mùa thu?",
            options: ["Kết những quả to và chín vàng", "Nở hoa rực rỡ", "Rụng hết lá", "Đâm chồi, nảy lộc"], a: 0,
            exp: "Trong bài: “Đến mùa thu, thì những quả táo đã to và chín vàng.”"
          },

          {
            group: "tl-bai2",
            passageTitle: "Soi đèn tìm bạn",
            passage: "Một tối mùa hè, những vì sao trên trời tình nghịch chớp mắt, một chú đom đóm cầm chiếc đèn lồng màu xanh bay qua bay lại để tìm bạn. Đom đóm bay mãi, bay mãi, tới gần mấy bạn bướm đêm liền nói: “Bướm ơi, cậu có thể làm bạn với tớ không?” Bướm vẫy vẫy đôi cánh, bảo: “Được thôi! Nhưng bây giờ bọn tớ phải đi tìm em gái đã. Cậu giúp bọn tớ được không?” Đom đóm vội từ chối: – Không được đâu, tớ phải đi tìm bạn cho mình trước chứ. Nói xong, đom đóm liền bay đi mất hút. Đom đóm lại bay tới bờ ao gặp ếch xanh và đề nghị kết bạn. Ếch xanh ồm ộp đáp lời: “Được thôi! Nhưng bây giờ tớ đang bị lạc đường, cậu soi đèn giúp tớ tìm đường về nhà đã nhé.” Nghe thế, đom đóm lắc đầu nguầy nguậy và lại cầm đèn bay đi mất hút. Đom đóm đi khắp nơi để tìm bạn nhưng cậu chẳng tìm được người bạn nào cả. Thế là cậu đến gặp ông cây, cậu buồn bã khóc nấc lên và kể lại tất cả những việc đã xảy ra cho ông cây nghe. Ông cây nghe xong đầu đuôi câu chuyện thì mỉm cười hiền từ rồi bảo đom đóm: “Cháu à, trong lúc người khác cần giúp đỡ, cháu lại không chịu giúp người ta, như thế thì người ta làm sao muốn kết bạn với cháu được? Bạn bè tốt thì phải giúp đỡ lẫn nhau đấy cháu ạ”. Đom đóm nghe ông cây nói thế thì xấu hổ đỏ mặt tía tai. Cậu đưa tay gạt nước mắt và vội cúi đầu xuống.",
            q: "Đèn lồng của chú đom đóm có màu gì?",
            options: ["Màu xanh", "Màu vàng", "Màu trắng", "Màu đỏ"], a: 0,
            exp: "Trong bài: “một chú đom đóm cầm chiếc đèn lồng màu xanh”."
          },
          {
            group: "tl-bai2",
            q: "Bạn bướm đã nhờ bạn đom đóm điều gì?",
            options: ["Bạn bướm đã nhờ bạn đom đóm đi tìm em gái giúp mình", "Bạn bướm đã nhờ bạn đom đóm làm bạn với mình", "Bạn bướm đã nhờ bạn đom đóm đi tìm bạn giúp mình", "Bạn bướm nhờ đom đóm soi đường"], a: 0,
            exp: "Bướm nói: “bọn tớ phải đi tìm em gái đã. Cậu giúp bọn tớ được không?”"
          },
          {
            group: "tl-bai2",
            q: "Vì sao bạn ếch xanh và bạn đom đóm lại không trở thành bạn?",
            options: ["Vì bạn đom đóm đã không giúp đỡ bạn ếch xanh và bạn bướm", "Vì bạn ếch xanh đã không giúp đỡ bạn đom đóm", "Vì bạn ếch xanh đã từ chối bạn đom đóm", "Vì đom đóm không thích ếch"], a: 0,
            exp: "Đom đóm từ chối giúp bướm và ếch nên cũng không được kết bạn."
          },
          {
            group: "tl-bai2",
            q: "Ông cây đã dạy đom đóm điều gì?",
            options: ["Bạn bè tốt thì phải giúp đỡ lẫn nhau", "Đừng kết bạn với bướm và ếch", "Hãy tìm bạn ở nơi khác", "Đừng mang đèn lồng đi"], a: 0,
            exp: "Ông cây nói: “Bạn bè tốt thì phải giúp đỡ lẫn nhau đấy cháu ạ”."
          },

          {
            group: "tl-bai3",
            passageTitle: "Thần đồng Lương Thế Vinh",
            passage: "Lương Thế Vinh từ nhỏ đã nổi tiếng thông minh. Có lần, cậu đang chơi bên gốc đa cùng các bạn thì thấy một bà gánh bưởi đi qua. Đến gần gốc đa, bà bán bưởi vấp ngã, bưởi lăn tung tóe dưới đất. Có mấy trái lăn xuống một cái hố sâu bên đường. Bà bán bưởi chưa biết làm cách nào lấy bưởi lên thì Lương Thế Vinh đã bảo các bạn lấy nước đổ vào hố. Nước dâng đến đâu, bưởi nổi lên đến đó. Mới 23 tuổi, Lương Thế Vinh đã đỗ Trạng nguyên. Ông được gọi là “Trạng Lường” vì rất giỏi tính toán.",
            q: "Lương Thế Vinh là ai?",
            options: ["Là Trạng nguyên thời xưa, giỏi tính toán", "Là một cậu bé rất nghịch ngợm", "Là một thanh niên 23 tuổi", "Là một vị quan đi săn"], a: 0,
            exp: "Trong bài: “Lương Thế Vinh đã đỗ Trạng nguyên… rất giỏi tính toán.”"
          },
          {
            group: "tl-bai3",
            q: "Lương Thế Vinh từ nhỏ đã thế nào?",
            options: ["Nổi tiếng thông minh", "Rất ngoan", "Rất nghịch", "Rất hiền lành"], a: 0,
            exp: "Trong bài: “Lương Thế Vinh từ nhỏ đã nổi tiếng thông minh.”"
          },
          {
            group: "tl-bai3",
            q: "Cậu bé Vinh đã thể hiện trí thông minh như thế nào?",
            options: ["Đổ nước vào hố để bưởi nổi lên", "Nhặt bưởi trên đường trả bà bán bưởi", "Nghĩ ra một trò chơi hay", "Giúp bà bán bưởi xách gánh"], a: 0,
            exp: "Trong bài: “Lương Thế Vinh đã bảo các bạn lấy nước đổ vào hố. Nước dâng đến đâu, bưởi nổi lên đến đó”."
          },
          {
            group: "tl-bai3",
            q: "Lương Thế Vinh đỗ Trạng nguyên năm bao nhiêu tuổi?",
            options: ["23 tuổi", "12 tuổi", "18 tuổi", "30 tuổi"], a: 0,
            exp: "Trong bài: “Mới 23 tuổi, Lương Thế Vinh đã đỗ Trạng nguyên.”"
          },

          {
            group: "tl-bai4",
            passageTitle: "Ông bác sĩ già",
            passage: "Đêm ấy, Vân sốt cao, mẹ đưa em vào bệnh viện. Em lo lắng nhìn ông bác sĩ già đeo kính trắng, cổ đeo cái ống nghe như chiếc vòng bạc. Khi khám cho Vân, đôi mày ông cứ nhíu lại, như nghĩ ngợi điều gì. Ông đặt ống nghe lên ngực, lên bụng của Vân hồi lâu. Cuối cùng, đôi mắt ông sáng lên làm mẹ và Vân thấy nhẹ cả người, ông bảo: – Cháu bị cảm thôi! Chị cứ yên tâm. Mẹ thức cả đêm trông Vân, Vân thức dậy mấy lần, lần nào mẹ cũng cho em uống nước theo hướng dẫn của ông bác sĩ. Lần nào Vân thức giấc, em cũng thấy cái bóng áo trắng và những bước chân vội vã của ông đi qua. Mẹ bảo: – Đêm nay, có bốn, năm ca cấp cứu. Bác sĩ phải làm việc suốt đêm! Đến bây giờ, mỗi khi nhớ lại, Vân vẫn không quên được khuôn mặt hiền từ, mái tóc đen đã điểm những sợi bạc trắng, đôi mắt đầy yêu thương và lo lắng của ông bác sĩ.",
            q: "Khi khám bệnh cho Vân, đôi lông mày ông bác sĩ thế nào?",
            options: ["Cứ nhíu lại", "Cứ giương lên", "Cứ nhảy múa", "Cứ chớp chớp"], a: 0,
            exp: "Trong bài: “đôi mày ông cứ nhíu lại, như nghĩ ngợi điều gì”."
          },
          {
            group: "tl-bai4",
            q: "Ông bác sĩ đã đặt cái gì lên ngực, lên bụng của Vân?",
            options: ["Ống nghe", "Bàn tay", "Găng tay", "Khăn ấm"], a: 0,
            exp: "Trong bài: “Ông đặt ống nghe lên ngực, lên bụng của Vân hồi lâu.”"
          },
          {
            group: "tl-bai4",
            q: "Ông bác sĩ già có đặc điểm gì đáng kính trọng?",
            options: ["Ông rất yêu thương và luôn lo lắng cho bệnh nhân", "Ông thức cả đêm trông Vân", "Ông kính trọng và yêu mến bệnh nhân", "Ông đeo kính trắng"], a: 0,
            exp: "Ông luôn lo lắng, yêu thương bệnh nhân và làm việc suốt đêm."
          },
          {
            group: "tl-bai4",
            q: "Việc nào cho thấy bác sĩ làm việc rất vất vả?",
            options: ["Lần nào thức giấc, Vân cũng thấy bóng ông vội vã đi qua", "Ông đặt ống nghe lên ngực, lên bụng Vân", "Ông khám và nhắc mẹ cho Vân uống nhiều nước"], a: 0,
            exp: "Ông vội vã đi lại suốt đêm vì có bốn, năm ca cấp cứu."
          },
          {
            group: "tl-bai4",
            q: "Chi tiết nhớ về ông bác sĩ nói lên tình cảm gì của Vân đối với ông?",
            options: ["Vân kính trọng và biết ơn ông bác sĩ", "Vân rất hiếu thảo với ông bác sĩ", "Vân tự hào về ông bác sĩ"], a: 0,
            exp: "Vân không quên được khuôn mặt hiền từ của ông vì kính trọng và biết ơn ông."
          },

          {
            group: "tl-bai5",
            passageTitle: "Bài học đầu tiên của Gấu con",
            passage: "Chủ nhật, Gấu con xin mẹ ra đường chơi. Gấu mẹ dặn:\n– Con chơi ngoan nhé. Nếu làm sai điều gì, con phải xin lỗi. Được ai giúp đỡ thì con phải cảm ơn.\nGấu con mải nghe Sơn Ca hót nên va phải bạn Sóc khiến giỏ nấm văng ra đất. Gấu con vội vàng khoanh tay và nói cảm ơn làm Sóc rất ngạc nhiên.\nMải nhìn Khỉ mẹ ngồi chải lông nên Gấu con bị rơi xuống hố sâu. Gấu con sợ quá kêu to:\n– Cứu tôi với!\nBác Voi ở đâu đi tới liền đưa vòi xuống hố, nhấc bổng Gấu con lên. Gấu con luôn miệng:\n– Cháu xin lỗi bác Voi!\nVề nhà, Gấu con kể lại chuyện cho mẹ nghe. Gấu mẹ ôn tồn giảng giải:\n– Con nói như vậy là sai rồi. Khi làm đổ nấm của bạn Sóc, con phải xin lỗi. Còn khi bác Voi cứu con, con phải cảm ơn.\n(Theo Lê Bạch Tuyết)",
            q: "Trước khi Gấu con đi chơi, Gấu mẹ đã dặn điều gì?",
            options: ["Nếu làm sai điều gì phải xin lỗi, được ai giúp đỡ phải cảm ơn", "Nếu làm sai hoặc được ai giúp đỡ, con phải xin lỗi", "Nếu làm sai điều gì phải cảm ơn, được ai giúp đỡ phải xin lỗi", "Nếu làm sai hoặc được ai giúp đỡ, con phải cảm ơn"], a: 0,
            exp: "Gấu mẹ dặn: “Nếu làm sai điều gì, con phải xin lỗi. Được ai giúp đỡ thì con phải cảm ơn.”"
          },
          {
            group: "tl-bai5",
            q: "Vì sao Sóc lại ngạc nhiên khi Gấu con nói lời cảm ơn?",
            options: ["Vì Gấu con va vào Sóc mà lại nói cảm ơn", "Vì Sóc thấy Gấu con lễ phép quá", "Vì Gấu con biết nhặt nấm bỏ vào giỏ giúp Sóc", "Vì Gấu con ngoan ngoãn"], a: 0,
            exp: "Gấu con làm đổ nấm của Sóc thì phải xin lỗi, nhưng lại nói cảm ơn."
          },
          {
            group: "tl-bai5",
            q: "Vì sao Gấu mẹ lại bảo Gấu con phải nói lời cảm ơn bác Voi chứ không phải nói lời xin lỗi?",
            options: ["Vì Gấu con được bác Voi giúp đỡ chứ Gấu con không làm gì sai", "Vì bác Voi không thích nghe những lời xin lỗi", "Vì bác Voi luôn muốn người khác phải nói lời cảm ơn mình", "Vì Gấu con phải đi chơi"], a: 0,
            exp: "Bác Voi cứu Gấu con nên Gấu con phải cảm ơn."
          },
          {
            group: "tl-bai5",
            q: "Qua bài học của Gấu con, khi một bạn giúp em, em sẽ nói:",
            options: ["Tớ cảm ơn cậu nhé!", "Tớ xin lỗi cậu!", "Cứu tôi với!"], a: 0,
            exp: "Được ai giúp đỡ thì phải nói lời cảm ơn."
          },
          {
            group: "tl-bai5",
            q: "Qua bài học của Gấu con, khi em mắc lỗi với bạn, em sẽ nói:",
            options: ["Tớ xin lỗi cậu!", "Tớ cảm ơn cậu nhé!", "Cứu tôi với!"], a: 0,
            exp: "Khi làm sai điều gì thì phải nói lời xin lỗi."
          },

          {
            group: "tl-bai6",
            passageTitle: "Những bức tranh em vẽ",
            passage: "Em vẽ ngôi nhà em\nBên dòng kênh xanh mát\nNhững chị gió nô đùa\nTrên cánh đồng lúa hát.\n\nEm vẽ ngôi trường em\nBạn bè em tới lớp\nTựa như bầy chim non\nTrong nắng mai ríu rít.\n\nEm ngồi vẽ ông Tiên\nTheo lời cô giáo kể\nVẽ cô Tấm thảo hiền\nDịu dàng như dáng mẹ.\n\nChiếc bút chì xanh đỏ\nTô ước mơ tháng ngày\nEm vẽ hình đất nước\nNhư cánh diều đang bay.\n(Huệ Triệu)",
            q: "Trong bức tranh ngôi trường, bạn nhỏ KHÔNG vẽ hình ảnh nào?",
            options: ["Cô Tấm", "Bạn bè", "Nắng mai", "Ngôi trường"], a: 0,
            exp: "Cô Tấm ở khổ thơ thứ ba, không có trong bức tranh ngôi trường."
          },
          {
            group: "tl-bai6",
            q: "Trong khổ thơ cuối, bạn nhỏ kể mình vẽ gì?",
            options: ["Hình đất nước", "Chiếc bút chì", "Dáng mẹ", "Ông Tiên"], a: 0,
            exp: "Trong bài: “Em vẽ hình đất nước”."
          },
          {
            group: "tl-bai6",
            q: "Trong bài thơ, ai nô đùa trên cánh đồng lúa?",
            options: ["Những chị gió", "Bầy chim non", "Bạn bè", "Cánh diều"], a: 0,
            exp: "Trong bài: “Những chị gió nô đùa”."
          },
          {
            group: "tl-bai6",
            q: "Bạn nhỏ vẽ ông Tiên theo lời kể của ai?",
            options: ["Cô giáo", "Mẹ", "Bạn bè", "Cô Tấm"], a: 0,
            exp: "Trong bài: “Theo lời cô giáo kể”."
          },

          {
            group: "tl-bai7",
            passageTitle: "Người bạn nhỏ",
            passage: "Trong những con chim rừng, Lan thích nhất con nộc thua. Có hôm Lan dậy thật sớm, ra suối lấy nước, chưa có con chim nào ra khỏi tổ. Thế mà con nộc thua đã hót ở trên cành. Có những hôm trời mưa gió rất to, những con chim khác đi trú mưa hết. Nhưng con nộc thua vẫn bay đi kiếm mồi hoặc đậu trên cành cao hót một mình. Trong rừng chỉ nghe có tiếng mưa và tiếng con chim chịu thương, chịu khó ấy hót mà thôi. Thành ra, có hôm Lan đi học một mình mà cũng thấy vui như có bạn đi cùng.\n(Theo Trần Mạnh Hùng)",
            q: "Bạn Lan sống và học tập ở vùng nào?",
            options: ["Vùng rừng núi", "Vùng nông thôn", "Vùng thành phố"], a: 0,
            exp: "Trong bài có chim rừng, có suối, Lan đi học qua rừng nên Lan sống ở vùng rừng núi."
          },
          {
            group: "tl-bai7",
            q: "Chi tiết nào cho thấy nộc thua là con chim “chịu thương, chịu khó”?",
            options: ["Dậy sớm đi kiếm mồi hoặc hót trên cành cao", "Dậy sớm, bay khỏi tổ để ra suối uống nước", "Đi trú mưa khi trời mưa gió"], a: 0,
            exp: "Trời mưa gió, nộc thua “vẫn bay đi kiếm mồi hoặc đậu trên cành cao hót một mình”."
          },
          {
            group: "tl-bai7",
            q: "Khi trời mưa gió, Lan nghe thấy những âm thanh gì trong rừng?",
            options: ["Tiếng mưa rơi, tiếng nộc thua hót", "Tiếng mưa rơi, tiếng suối reo vui", "Tiếng suối reo, tiếng nộc thua hót"], a: 0,
            exp: "Trong rừng chỉ có tiếng mưa và tiếng nộc thua hót."
          },
          {
            group: "tl-bai7",
            q: "Vì sao trong những con chim rừng, Lan thích nhất nộc thua?",
            options: ["Vì nộc thua hót hay và chịu thương, chịu khó", "Vì nộc thua hót hay và luôn cùng Lan đi học", "Vì nộc thua hay hót trên con đường Lan đi học"], a: 0,
            exp: "Nộc thua chăm hót, chăm kiếm mồi cả khi trời mưa gió."
          },
          {
            group: "tl-bai7",
            q: "Vì sao đi học một mình mà Lan vẫn thấy vui?",
            options: ["Vì nghe tiếng nộc thua hót, Lan thấy như có bạn đi cùng", "Vì Lan được ra suối lấy nước", "Vì trời mưa gió rất to"], a: 0,
            exp: "Tiếng chim hót làm Lan thấy “vui như có bạn đi cùng”."
          },

          {
            group: "tl-bai8",
            passageTitle: "Đại bàng và chim sẻ",
            passage: "Ở khu rừng nọ, có một con đại bàng luôn khoe khoang rằng nó là con chim bay cao nhất. Một chú sẻ con bèn thách đại bàng thi xem ai bay cao hơn. Cuộc thi bắt đầu. Đại bàng gắng sức bay thật cao. Khi đã bay cao hơn cả những ngọn cây cao nhất, đại bàng gọi: “Chim sẻ đâu rồi?”. Chim sẻ đáp: “Tôi ở trên đầu anh này.” Đại bàng cố sức bay cao hơn nữa và gọi chim sẻ, tiếng đáp của chim sẻ vẫn ở trên đầu đại bàng. Đại bàng lấy hết sức tàn rướn lên cao nhưng không được nữa. Đại bàng tắt thở và rơi thẳng xuống vực. Khi ấy, chú sẻ nhỏ bé chỉ việc xòe cánh ra, từ từ hạ xuống giữa các loài chim đang nóng lòng chờ kết quả của cuộc đọ sức. Thì ra ngay từ lúc cuộc thi bắt đầu, sẻ non đã đậu trên lưng của đại bàng rồi. Đại bàng đã mất công sức chở chim sẻ trên lưng mà không hề hay biết.\n(Theo Truyện ngụ ngôn)",
            q: "Đại bàng luôn khoe khoang điều gì?",
            options: ["Nó là con chim bay cao nhất", "Nó là con chim giỏi giang nhất", "Nó là con chim khỏe nhất", "Nó là con chim bay nhanh nhất"], a: 0,
            exp: "Đại bàng luôn khoe khoang rằng “nó là con chim bay cao nhất”."
          },
          {
            group: "tl-bai8",
            q: "Chi tiết nào cho thấy chim sẻ luôn ở trên đầu đại bàng?",
            options: ["Đại bàng cố sức bay cao hơn nữa nhưng tiếng đáp của chim sẻ vẫn ở trên đầu nó", "Chú sẻ thách đại bàng thi xem ai bay cao hơn", "Đại bàng bay cao hơn ngọn cây cao nhất thì chim sẻ bay cao vút lên tận mây xanh", "Chim sẻ chỉ việc xòe cánh ra, từ từ hạ xuống giữa các loài chim"], a: 0,
            exp: "Trong bài: “tiếng đáp của chim sẻ vẫn ở trên đầu đại bàng”."
          },
          {
            group: "tl-bai8",
            q: "Chim sẻ đã làm thế nào để thắng được đại bàng?",
            options: ["Lúc bắt đầu cuộc thi, sẻ đậu ngay trên lưng đại bàng để bay cao mà không mất sức", "Chim sẻ nhờ các loài chim khác hỗ trợ", "Chim sẻ cố bay thật cao để đại bàng tắt thở mà rơi xuống vực", "Chim sẻ bay qua ngọn cây cao nhất để đại bàng không thể đuổi theo kịp"], a: 0,
            exp: "Trong bài: “sẻ non đã đậu trên lưng của đại bàng rồi”."
          },
          {
            group: "tl-bai8",
            q: "Theo bài đọc, câu “Một con sẻ già thách đại bàng thi xem ai bay cao hơn” là đúng hay sai?",
            options: ["Đúng", "Sai"], a: 1,
            exp: "Chim thách đại bàng là “một chú sẻ con” (sai)."
          },
          {
            group: "tl-bai8",
            q: "Theo bài đọc, câu “Đại bàng đã bay qua ngọn cây cao nhất nhưng không vượt qua được chim sẻ” là đúng hay sai?",
            options: ["Đúng", "Sai"], a: 0,
            exp: "Đại bàng bay cao hơn ngọn cây cao nhất nhưng chim sẻ vẫn ở trên đầu nó (đúng)."
          },
          {
            group: "tl-bai8",
            q: "Theo bài đọc, câu “Suốt cuộc thi, chim sẻ luôn tìm mọi cách để bay nhanh và cao hơn đại bàng” là đúng hay sai?",
            options: ["Đúng", "Sai"], a: 1,
            exp: "Chim sẻ chỉ đậu trên lưng đại bàng (sai)."
          },
          {
            group: "tl-bai8",
            q: "Theo bài đọc, câu “Đại bàng đã bị chim sẻ lừa cho thua cuộc” là đúng hay sai?",
            options: ["Đúng", "Sai"], a: 0,
            exp: "Chim sẻ đậu trên lưng mà đại bàng không hề hay biết (đúng)."
          },

          {
            group: "tl-bai9",
            passageTitle: "Ngọt ngào tình bạn",
            passage: "Một hôm, Hoa nhờ Ong giúp mình kết thành quả ngọt. Ong bảo:\n– Tôi có thể giúp bạn nhưng bạn sẽ cho tôi một ít mật hoa nhé.\nHoa đồng ý, mừng rỡ nói:\n– Thế bạn giúp tôi mời Bướm và các bạn khác nhé!\nOng đáp:\n– Các bạn cứ làm ra thật nhiều phấn hoa, cả mật hoa. Hãy tỏa hương thơm và phô hết vẻ đẹp của mình nữa.\nCác loài hoa tỏa hương thơm và sửa soạn sẵn thứ mật ngọt dịu để đón khách. Chỉ ít lâu sau, Ong, Bướm và các bạn khác kéo đến thăm rất đông.\nHoa rắc phấn lên đầy mình các bạn. Ong, Bướm đã mang theo phấn hoa của bông hoa này làm cho bông hoa khác kết quả. Ong, Bướm hút mật và làm cho Hoa kết thành quả.\nVườn cây trĩu quả. Quả nào cũng ngọt ngào tình bạn.\n(Theo Viết Linh)",
            q: "Để mời các bạn đến giúp mình kết thành quả ngọt, Hoa đã chuẩn bị những gì đón khách?",
            options: ["Làm phấn hoa, mật hoa ngọt ngào và tỏa hương thơm", "Lấy áo đẹp ra mặc, khoe vẻ đẹp của mình", "Chuẩn bị bánh ngọt, cắm hoa, trang trí nhà cửa"], a: 0,
            exp: "Các loài hoa “tỏa hương thơm và sửa soạn sẵn thứ mật ngọt dịu để đón khách”."
          },
          {
            group: "tl-bai9",
            q: "Ong, Bướm đã làm gì để giúp đỡ Hoa kết quả?",
            options: ["Mang phấn hoa từ hoa này sang hoa khác làm cho hoa kết thành quả ngọt", "Hút mật hoa", "Đến thăm và chơi với hoa"], a: 0,
            exp: "Ong, Bướm mang phấn của bông hoa này làm cho bông hoa khác kết quả."
          },
          {
            group: "tl-bai9",
            q: "Hình ảnh “Quả nào cũng ngọt ngào tình bạn” nói lên điều gì?",
            options: ["Bạn bè biết yêu thương giúp đỡ lẫn nhau đã tạo ra những quả ngọt ngào", "Hoa nào cũng kết thành quả ngọt ngào", "Vườn cây có nhiều quả ngọt"], a: 0,
            exp: "Nhờ các bạn giúp đỡ lẫn nhau mà vườn cây trĩu quả ngọt."
          },

          {
            group: "tl-bai10",
            passageTitle: "Mèo con và quyển sách",
            passage: "Mèo con ngồi bên một gốc cây, trên tay chú là quyển sách mới rất đẹp. Mèo con ngắm nghía một lúc rồi “soạt! soạt!”, chú ta xé quyển sách. Thấy vậy, bác gà trống đang kiếm mồi gần đó liền hỏi:\n– Cháu làm gì thế?\n– Dạ cháu xé sách để gấp đồ chơi đấy ạ! – Mèo con trả lời.\nBác gà trống chậm rãi bảo:\n– Sách là người bạn tốt, luôn mang đến cho chúng ta nhiều điều bổ ích. Sao cháu lại làm vậy?\nTối hôm đó, nằm trên giường, mèo con cứ suy nghĩ mãi về lời nói của bác gà trống. Rồi chú ngủ thiếp đi. Trong giấc mơ, mèo con thấy các bức tranh và những dòng chữ quen thuộc của quyển sách hiện ra. Quyển sách buồn rầu nói không muốn làm bạn với chú nữa. Tỉnh dậy, mèo con tìm lọ keo, cẩn thận dán lại quyển sách, rồi chú đưa cho bác gà trống xem:\n– Bác gà trống ơi! Cháu đã dán lại quyển sách rồi này!\nBác gà trống xoa đầu mèo con dặn dò:\n– Hãy giữ gìn sách cẩn thận! Nếu lỡ tay làm rách cháu hãy dán lại nhé!",
            q: "Mèo con xé quyển sách mới để làm gì?",
            options: ["Làm đồ chơi", "Gấp thuyền", "Gấp máy bay"], a: 0,
            exp: "Mèo con nói: “cháu xé sách để gấp đồ chơi đấy ạ”."
          },
          {
            group: "tl-bai10",
            q: "Trong câu chuyện, bác gà trống đã nói về ích lợi của sách như thế nào?",
            options: ["Sách là người bạn tốt, luôn mang đến cho chúng ta nhiều điều bổ ích", "Sách là người bạn tốt mang lại cho chúng ta nhiều điều lí thú", "Sách là kho kiến thức quý giá, giúp chúng ta có nhiều kiến thức"], a: 0,
            exp: "Bác nói: “Sách là người bạn tốt, luôn mang đến cho chúng ta nhiều điều bổ ích.”"
          },
          {
            group: "tl-bai10",
            q: "Mèo con đã làm gì vào sáng hôm sau?",
            options: ["Mèo con dán lại quyển sách và mang cho bác gà trống xem", "Mèo con cất cuốn sách lên giá rồi đi gặp bác gà trống", "Mèo con mang cuốn sách tặng cho bác gà trống"], a: 0,
            exp: "Tỉnh dậy, mèo con “cẩn thận dán lại quyển sách”, rồi đưa cho bác gà trống xem."
          },
          {
            group: "tl-bai10",
            q: "Việc mèo con dán lại quyển sách cho thấy:",
            options: ["Mèo con đã nhận ra lỗi của mình và muốn sửa lỗi", "Mèo con muốn được bác gà trống khen", "Mèo con muốn quyển sách chơi với mình"], a: 0,
            exp: "Mèo con suy nghĩ về lời bác gà trống, nhận ra lỗi và sửa lỗi."
          },
          {
            group: "tl-bai10",
            q: "Câu chuyện “Mèo con và quyển sách” cho em biết điều gì?",
            options: ["Em phải trân trọng và luôn giữ gìn sách vở cẩn thận", "Cần học tập tốt và nghe lời người lớn", "Em phải dán lại vở cẩn thận sau khi làm rách"], a: 0,
            exp: "Bác gà trống dặn: “Hãy giữ gìn sách cẩn thận!”"
          }
        ]
      },

      {
        id: "tl-tv-p2",
        title: "PHẦN II. LUYỆN TỪ VÀ CHÍNH TẢ (4 điểm)",
        subtitle: "Chọn đáp án đúng nhất.",
        points: 4,
        pickGroups: [
          { group: "tl-loai", pick: 2 },
          { group: "tl-chinh", pick: 2 },
          { group: "tl-dienam", pick: 1 },
          { group: "tl-dientu", pick: 1 },
          { group: "tl-dau", pick: 2 },
          { group: "tl-xacdinh", pick: 2 },
          { group: "tl-timtu", pick: 2 }
        ],
        questions: [
          /* ---------- Phân loại từ ---------- */
          { group: "tl-loai", q: "Dòng nào dưới đây gồm các từ chỉ sự vật?",
            options: ["vòng bạc, cái túi, quấn quýt, ngạc nhiên", "Bác Hồ, em bé, vòng bạc, cảm động", "vòng bạc, cái túi, em bé, Bác Hồ", "cảm động, ngạc nhiên, vui, buồn"], a: 2,
            exp: "“Vòng bạc, cái túi, em bé, Bác Hồ” đều là từ chỉ sự vật; “quấn quýt, ngạc nhiên, cảm động” không phải từ chỉ sự vật." },

          { group: "tl-loai", q: "Các từ “nhìn, hái, vẽ” thuộc nhóm từ nào?",
            options: ["Từ chỉ hoạt động", "Từ chỉ sự vật", "Từ chỉ đặc điểm", "Từ chỉ người"], a: 0,
            exp: "“Nhìn, hái, vẽ” là từ chỉ hoạt động." },

          { group: "tl-loai", q: "Các từ “xinh, tinh nghịch, xanh” thuộc nhóm từ nào?",
            options: ["Từ chỉ đặc điểm", "Từ chỉ sự vật", "Từ chỉ hoạt động", "Từ chỉ người"], a: 0,
            exp: "“Xinh, tinh nghịch, xanh” là từ chỉ đặc điểm." },

          { group: "tl-loai", q: "Chọn nhóm từ chỉ hoạt động:",
            options: ["bảo, cho, mời, rắc, mang", "bảo, cho, giúp, mật ngọt", "cho, giúp, mật ngọt, ngọt ngào", "ngọt ngào, kéo đến, hút, làm"], a: 0,
            exp: "“Bảo, cho, mời, rắc, mang” đều là từ chỉ hoạt động." },

          { group: "tl-loai", q: "Những từ nào không cùng nhóm với các từ còn lại: sách, vở, bút, mực, bóng, búp bê, bảng con, phấn?",
            options: ["bóng, búp bê", "sách, vở", "bút, mực", "bảng con, phấn"], a: 0,
            exp: "“Bóng, búp bê” là đồ chơi; các từ còn lại chỉ đồ dùng học tập." },

          { group: "tl-loai", q: "Tìm từ chỉ đặc điểm trong các từ sau: to, chạy, sách, mẹ.",
            options: ["to", "chạy", "sách", "mẹ"], a: 0,
            exp: "“To” là từ chỉ đặc điểm." },

          /* ---------- Chính tả ---------- */
          { group: "tl-chinh", q: "Đáp án nào có từ viết sai chính tả?",
            options: ["giấu giếm, yêu dấu, dấu vết, giải thưởng", "buồn dầu, ngẩng ngơ, dàn mướp, rục giã", "vầng trán, dàn hàng, nâng niu, ngẩng đầu", "cây bàng, giặt giũ, cô tiên, giàn mướp"], a: 1,
            exp: "Viết đúng là: buồn rầu, ngẩn ngơ, giàn mướp, giục giã." },

          { group: "tl-chinh", q: "Chọn từ viết đúng chính tả:",
            options: ["buồn rầu", "buồn rậu", "buồn ràu", "buồn rao"], a: 0,
            exp: "Đúng là “buồn rầu”." },

          { group: "tl-chinh", q: "Chọn từ viết đúng chính tả:",
            options: ["ngẩn ngơ", "ngẩng ngơ", "ngẫn ngơ", "ngẩn nghơ"], a: 0,
            exp: "Đúng là “ngẩn ngơ”." },

          /* ---------- Dấu câu ---------- */
          { group: "tl-dau", q: "Điền dấu phẩy, dấu chấm hỏi hoặc dấu chấm than vào ô trống: “Nhân bánh khúc được làm từ đậu xanh … mỡ … hạt tiêu.”",
            options: [",", "?", "!", "…"], a: 0,
            exp: "Liệt kê nhiều thành phần nên dùng dấu phẩy." },

          { group: "tl-dau", q: "Điền dấu câu thích hợp: “Cậu đã làm bài tập chưa …”",
            options: ["?", ".", "!", ","], a: 0,
            exp: "Câu hỏi nên dùng dấu chấm hỏi." },

          { group: "tl-dau", q: "Điền dấu câu thích hợp: “Bạn Nam Phong lớp mình thông minh quá …”",
            options: ["!", "?", ".", ","], a: 0,
            exp: "Câu cảm thán nên dùng dấu chấm than." },

          /* ---------- Xác định câu ---------- */
          { group: "tl-xacdinh", q: "Câu nào là câu nêu đặc điểm?",
            options: ["Chim nộc thua chịu thương, chịu khó.", "Nộc thua là con chim “chịu thương, chịu khó”.", "Lan ra suối lấy nước."], a: 0,
            exp: "“Chịu thương, chịu khó” nêu đặc điểm của chim nộc thua. Câu có từ “là” là câu giới thiệu; “Lan ra suối lấy nước” là câu nêu hoạt động." },

          { group: "tl-xacdinh", q: "Câu “Chim sẻ chuyền cành, bắt sâu” là câu:",
            options: ["nêu hoạt động", "nêu đặc điểm", "giới thiệu", "không phải câu"], a: 0,
            exp: "Câu nói về việc chim sẻ làm (chuyền cành, bắt sâu)." },

          { group: "tl-xacdinh", q: "Câu “Sách là người bạn tốt, luôn mang đến cho chúng ta nhiều điều bổ ích” là câu:",
            options: ["nêu đặc điểm", "nêu hoạt động", "giới thiệu", "không phải câu"], a: 2,
            exp: "Câu có dạng “… là …”, dùng để giới thiệu về sách → câu giới thiệu." },

          /* ---------- Tìm từ trong câu ---------- */
          { group: "tl-timtu", q: "Từ “khoe khoang” trong câu “Ở khu rừng nọ, có một con đại bàng luôn khoe khoang rằng nó là con chim bay cao nhất” thuộc từ loại nào?",
            options: ["Từ chỉ hoạt động", "Từ chỉ đặc điểm", "Từ chỉ sự vật", "Từ chỉ người"], a: 0,
            exp: "“Khoe khoang” là từ chỉ hoạt động (việc đại bàng làm: khoe rằng mình bay cao nhất)." },

          { group: "tl-timtu", q: "Tìm 2 từ chỉ hoạt động của loài chim trong câu: “Chim sẻ chuyền cành, bắt sâu”.",
            options: ["chuyền, bắt", "chim, cành", "sẻ, sâu", "cành, sâu"], a: 0,
            exp: "“Chuyền” và “bắt” là từ chỉ hoạt động." },

          { group: "tl-timtu", q: "Tìm từ chỉ sự vật trong câu: “Một tối mùa hè, một chú đom đóm cầm chiếc đèn lồng màu xanh”.",
            options: ["đèn lồng", "cầm", "xanh", "bay"], a: 0,
            exp: "“Đèn lồng” là từ chỉ sự vật." },

          /* ---------- Phân loại từ (bổ sung) ---------- */
          { group: "tl-loai", q: "Dòng nào dưới đây chỉ gồm các từ ngữ chỉ hoạt động?",
            options: ["chơi, dâng, lăn, nổi lên", "nước, dâng, lăn, nổi lên", "thông minh, dâng, nổi lên, lăn"], a: 0,
            exp: "“Nước” là từ chỉ sự vật; “thông minh” là từ chỉ đặc điểm." },

          { group: "tl-loai", q: "Từ nào không cùng nhóm với các từ còn lại: học bài, làm bài, diều, tập vẽ, đọc bài?",
            options: ["diều", "học bài", "tập vẽ", "đọc bài"], a: 0,
            exp: "“Diều” là từ chỉ sự vật; các từ còn lại chỉ hoạt động." },

          { group: "tl-loai", q: "Dòng nào gồm các từ ngữ chỉ tình cảm gia đình?",
            options: ["kính trọng, chia sẻ, yêu thương", "thước, bút, tẩy", "chạy, nhảy, bơi"], a: 0,
            exp: "“Kính trọng, chia sẻ, yêu thương” là từ ngữ chỉ tình cảm gia đình." },

          { group: "tl-loai", q: "Dòng nào gồm các từ ngữ chỉ cảm xúc?",
            options: ["vui, buồn, giận", "xanh, đỏ, vàng", "thước, bút, tẩy"], a: 0,
            exp: "“Vui, buồn, giận” là từ ngữ chỉ cảm xúc." },

          { group: "tl-loai", q: "Dòng nào gồm các từ ngữ chỉ đồ dùng học tập?",
            options: ["thước, bút, tẩy", "bóng, búp bê, diều", "vui, buồn, giận"], a: 0,
            exp: "“Thước, bút, tẩy” là đồ dùng học tập." },

          /* ---------- Điền âm, điền tiếng ---------- */
          { group: "tl-dienam", q: "Điền l hay n vào chỗ trống: “Đêm tháng …ăm chưa nằm đã sáng.”",
            options: ["n", "l"], a: 0, exp: "Đêm tháng năm chưa nằm đã sáng." },

          { group: "tl-dienam", q: "Điền l hay n vào chỗ trống: “Ở hiền gặp …ành.”",
            options: ["l", "n"], a: 0, exp: "Ở hiền gặp lành." },

          { group: "tl-dienam", q: "Điền l hay n vào chỗ trống: “…ời nói đi đôi với việc …àm.”",
            options: ["l và l", "n và l", "l và n", "n và n"], a: 0, exp: "Lời nói đi đôi với việc làm." },

          { group: "tl-dienam", q: "Điền l hay n vào chỗ trống: “…ên thác xuống ghềnh.”",
            options: ["L", "N"], a: 0, exp: "Lên thác xuống ghềnh." },

          { group: "tl-dienam", q: "Điền ra, gia hay da vào chỗ chấm: “Giờ … chơi, chúng em nô đùa trên sân.”",
            options: ["ra", "gia", "da"], a: 0, exp: "Giờ ra chơi, chúng em nô đùa trên sân." },

          { group: "tl-dienam", q: "Điền ra, gia hay da vào chỗ chấm: “Bạn Ngọc có nước … trắng hồng.”",
            options: ["da", "gia", "ra"], a: 0, exp: "Bạn Ngọc có nước da trắng hồng." },

          { group: "tl-dienam", q: "Điền Ra, Gia hay Da vào chỗ chấm: “… đình là nơi ấm áp yêu thương.”",
            options: ["Gia", "Ra", "Da"], a: 0, exp: "Gia đình là nơi ấm áp yêu thương." },

          /* ---------- Điền từ ngữ thích hợp ---------- */
          { group: "tl-dientu", q: "Chọn từ thích hợp điền vào chỗ trống: “Chú chó phi như …, chặn đầu đàn cừu, lùa chúng trở về trang trại.”",
            options: ["bay", "sóc", "cáo"], a: 0, exp: "“Phi như bay” nghĩa là chạy rất nhanh." },

          { group: "tl-dientu", q: "Chọn từ ngữ thích hợp: “Tình bạn giữa Hoa, Ong và Bướm thật …”",
            options: ["đáng quý", "giúp đỡ", "thành công", "trái ngọt"], a: 0, exp: "Tình bạn thật đáng quý." },

          { group: "tl-dientu", q: "Chọn từ ngữ thích hợp: “Nhờ có tình bạn đó mà Hoa đã kết thành …”",
            options: ["trái ngọt", "đáng quý", "giúp đỡ", "thành công"], a: 0, exp: "Hoa đã kết thành trái ngọt." },

          { group: "tl-dientu", q: "Chọn từ ngữ thích hợp: “Khi bạn bè biết … lẫn nhau thì việc gì cũng thành công.”",
            options: ["giúp đỡ", "trái ngọt", "đáng quý"], a: 0, exp: "Bạn bè biết giúp đỡ lẫn nhau thì việc gì cũng thành công." },

          { group: "tl-dientu", q: "Chọn từ chỉ hoạt động thích hợp: “Đi làm về, mẹ lại … cơm.”",
            options: ["nấu", "giặt", "quét", "đọc"], a: 0, exp: "Mẹ nấu cơm." },

          /* ---------- Dấu câu (bổ sung) ---------- */
          { group: "tl-dau", q: "Điền dấu câu thích hợp: “Sau trận mưa rào … mọi vật đều sáng và tươi.”",
            options: [",", ".", "?", "!"], a: 0, exp: "Dấu phẩy ngăn cách “Sau trận mưa rào” với phần còn lại của câu." },

          { group: "tl-dau", q: "Câu nào đặt dấu phẩy đúng?",
            options: ["Hoa hồng, hoa huệ, hoa lan đều có hương thơm ngát.", "Hoa, hồng hoa huệ hoa lan đều có hương thơm ngát.", "Hoa hồng hoa huệ hoa lan, đều có hương thơm ngát."], a: 0,
            exp: "Dấu phẩy ngăn cách tên các loài hoa." },

          { group: "tl-dau", q: "Câu nào đặt dấu phẩy đúng?",
            options: ["Tùng là một cậu bé ngoan ngoãn, đáng yêu.", "Tùng là, một cậu bé ngoan ngoãn đáng yêu.", "Tùng là một cậu, bé ngoan ngoãn đáng yêu."], a: 0,
            exp: "Dấu phẩy ngăn cách hai từ chỉ đặc điểm “ngoan ngoãn” và “đáng yêu”." },

          { group: "tl-dau", q: "Câu nào đặt dấu phẩy đúng?",
            options: ["Núi đồi, thung lũng, làng bản chìm trong biển mây mù.", "Núi, đồi thung, lũng làng bản chìm trong biển mây mù.", "Núi đồi thung lũng làng bản, chìm trong biển mây mù."], a: 0,
            exp: "Dấu phẩy ngăn cách các từ chỉ sự vật được liệt kê." },

          { group: "tl-dau", q: "Câu nào đặt dấu phẩy đúng?",
            options: ["Ô tô, xe máy, xe đạp cứ nối đuôi nhau chạy ùn ùn về trung tâm thành phố.", "Ô tô xe, máy xe, đạp cứ nối đuôi nhau chạy ùn ùn về trung tâm thành phố.", "Ô tô xe máy xe đạp, cứ nối đuôi nhau chạy ùn ùn về trung tâm thành phố."], a: 0,
            exp: "Dấu phẩy ngăn cách tên các loại xe." },

          /* ---------- Xác định câu (bổ sung) ---------- */
          { group: "tl-xacdinh", q: "Câu “Lan ra suối lấy nước” là câu:",
            options: ["nêu hoạt động", "nêu đặc điểm", "giới thiệu"], a: 0,
            exp: "Câu nói về việc Lan làm (ra suối lấy nước)." },

          { group: "tl-xacdinh", q: "Câu “Chim chích bông là loài động vật ăn sâu” là câu:",
            options: ["giới thiệu", "nêu hoạt động", "nêu đặc điểm"], a: 0,
            exp: "Câu có dạng “… là …”, dùng để giới thiệu chim chích bông." },

          /* ---------- Tìm từ trong câu (bổ sung) ---------- */
          { group: "tl-timtu", q: "Tìm từ chỉ đặc điểm trong câu: “Dòng sông nhoẻn miệng cười hiền hậu.”",
            options: ["hiền hậu", "dòng sông", "cười", "miệng"], a: 0,
            exp: "“Hiền hậu” là từ chỉ đặc điểm." },

          { group: "tl-timtu", q: "Dòng nào gồm các từ chỉ đặc điểm trong đoạn: “Mùa xuân xôn xao, rực rỡ. Mùa hè chói chang.”?",
            options: ["xôn xao, rực rỡ, chói chang", "mùa xuân, mùa hè", "mùa xuân, rực rỡ, chói chang", "mùa hè, chói chang"], a: 0,
            exp: "“Xôn xao, rực rỡ, chói chang” là từ chỉ đặc điểm; “mùa xuân, mùa hè” là từ chỉ sự vật." },

          { group: "tl-timtu", q: "Các từ ngữ chỉ hoạt động trong câu “Gấu con mải nghe Sơn Ca hót nên va phải bạn Sóc khiến giỏ nấm văng ra đất” là:",
            options: ["nghe, hót, va, văng", "Gấu con, Sơn Ca, Sóc", "giỏ nấm, đất", "nghe, hót, giỏ nấm"], a: 0,
            exp: "“Nghe, hót, va, văng” là từ chỉ hoạt động." },

          { group: "tl-timtu", q: "Tìm từ chỉ đặc điểm trong câu: “Mèo con cẩn thận dán lại quyển sách.”",
            options: ["cẩn thận", "dán", "quyển sách", "mèo con"], a: 0,
            exp: "“Cẩn thận” là từ chỉ đặc điểm." }
        ]
      }
    ]
  }
};

/* Gắn đoạn văn cho mọi câu cùng nhóm, để đoạn văn luôn hiện
   trước câu hỏi dù thứ tự câu bị xáo trộn (chỉ cần khai báo ở 1 câu) */
Object.keys(EXAMS_TRENLOP).forEach(function (k) {
  EXAMS_TRENLOP[k].parts.forEach(function (part) {
    var byGroup = {};
    part.questions.forEach(function (q) {
      if (q.group && q.passage) byGroup[q.group] = q;
    });
    part.questions.forEach(function (q) {
      var src = byGroup[q.group];
      if (src && !q.passage) {
        q.passage = src.passage;
        q.passageTitle = src.passageTitle;
      }
    });
  });
});

/* Gán số đề ngẫu nhiên cho mỗi môn (1 -> 20) */
Object.keys(EXAMS_TRENLOP).forEach(function (k) {
  EXAMS_TRENLOP[k].deSo = Math.floor(Math.random() * 20) + 1;
});