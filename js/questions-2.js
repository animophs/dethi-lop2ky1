/* =========================================================
   NGÂN HÀNG CÂU HỎI – "TOÁN 2 – CUỐI HK1"
   (dựng từ file PDF: MÔN TOÁN 2-CUỐI HK1.pdf – 18 trang,
    gồm Đề 1→5, đề Đường gấp khúc, Phiếu 12, 15, 16)
   ---------------------------------------------------------
   type: "mcq"    -> trắc nghiệm (options + a = chỉ số đáp án)
   type: "number" -> tự luận, trả lời là số (a = số đúng)
   type: "multi"  -> nhiều ô nhập (answers[], labels[])
   group: nhóm câu hỏi (dùng cho pickGroups)
   svg:   hình (SVG) hiển thị kèm câu hỏi
   ---------------------------------------------------------
   GHI CHÚ: Câu hỏi dạng ảnh (đếm hình, đồng hồ, tờ lịch,
   đường gấp khúc, tia số…) được VẼ LẠI bằng SVG.
   ========================================================= */

/* =========================================================
   HÀM TẠO HÌNH BỔ SUNG
   ========================================================= */

/* --- Đường gấp khúc nhiều đoạn (4–5 đỉnh) --- */
function svgZigzagN(labels) {
  var P = [[26, 104], [100, 104], [152, 48], [214, 96], [272, 58]];
  var n = labels.length;
  var pts = [];
  for (var i = 0; i <= n; i++) pts.push(P[i][0] + "," + P[i][1]);
  var s = '<svg class="qh-svg qh-zig" viewBox="0 0 300 132" role="img">';
  s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>';
  var names = ["A", "B", "C", "D", "E", "F"];
  for (var i = 0; i <= n; i++) {
    s += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="3.6" fill="#0f172a"/>';
    s += '<text x="' + P[i][0] + '" y="' + (P[i][1] + (i === 2 || i === 4 ? -12 : 20)) + '" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#1e293b">' + names[i] + "</text>";
  }
  // nhãn độ dài từng đoạn (đặt lệch khỏi trung điểm để không đè lên nét vẽ)
  var off = [[0, -10], [-21, -5], [21, -5], [16, 17]];
  for (var i = 0; i < n; i++) {
    var mx = (P[i][0] + P[i + 1][0]) / 2;
    var my = (P[i][1] + P[i + 1][1]) / 2;
    s += '<text x="' + (mx + off[i][0]) + '" y="' + (my + off[i][1]) + '" text-anchor="middle" font-family="Arial" font-size="12.5" font-weight="800" fill="#b45309">' + labels[i] + "</text>";
  }
  s += "</svg>";
  return s;
}

/* --- Các hình đếm vẽ theo đúng PDF gốc --- */
var B2_STROKE = ' stroke="#334155" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';

/* Hình chữ nhật trống (Đề 1, câu 3): 4 đoạn thẳng */
function svgPlainRect() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 200 110" role="img">' +
    '<rect x="24" y="18" width="152" height="72" fill="#f8fbff"' + B2_STROKE + '/></svg>';
}

/* Hình thang ngược (Đề 5, câu 8 và Phiếu 15, bài 4): 2 tam giác, 4 tứ giác */
function svgTrapSplit() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 218 126" role="img">' +
    '<polygon points="20,18 198,18 153,108 65,108" fill="#f8fbff"' + B2_STROKE + '/>' +
    '<line x1="109" y1="18" x2="65" y2="108"' + B2_STROKE + '/>' +
    '<line x1="109" y1="18" x2="109" y2="108"' + B2_STROKE + '/></svg>';
}

/* Hình chữ nhật chia đôi, nối hai góc dưới (Phiếu 12, câu 4): 3 chữ nhật, 5 tam giác */
function svgRectTent() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 220 104" role="img">' +
    '<rect x="16" y="18" width="188" height="68" fill="#f8fbff"' + B2_STROKE + '/>' +
    '<line x1="110" y1="18" x2="110" y2="86"' + B2_STROKE + '/>' +
    '<line x1="110" y1="18" x2="16" y2="86"' + B2_STROKE + '/>' +
    '<line x1="110" y1="18" x2="204" y2="86"' + B2_STROKE + '/></svg>';
}

/* Tứ giác có cạnh trên nghiêng, chia đôi (Đề 2, câu 4): 3 tứ giác */
function svgSlantQuad() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 200 116" role="img">' +
    '<polygon points="22,36 178,14 178,100 22,100" fill="#f8fbff"' + B2_STROKE + '/>' +
    '<line x1="91" y1="26.3" x2="88" y2="100"' + B2_STROKE + '/></svg>';
}

/* Tứ giác có một đường chéo (Đề 3, câu 12): 2 tam giác, 1 tứ giác */
function svgKite() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 200 140" role="img">' +
    '<polygon points="98,12 40,48 28,122 168,118" fill="#f8fbff"' + B2_STROKE + '/>' +
    '<line x1="40" y1="48" x2="168" y2="118"' + B2_STROKE + '/></svg>';
}

function b2Text(x, y, t, fill) {
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="' + (fill || "#1e293b") + '">' + t + "</text>";
}

/* Hình gồm các đường gấp khúc.
   lines: mảng đường, mỗi đường là mảng [x, y]
   names: [tên điểm, x, y chấm, x, y chữ]; labels: [độ dài, x, y] */
function svgPaths(w, h, lines, names, labels) {
  var s = '<svg class="qh-svg qh-zig" viewBox="0 0 ' + w + " " + h + '" role="img">';
  lines.forEach(function (pts) {
    s += '<polyline points="' + pts.map(function (q) { return q.join(","); }).join(" ") + '" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  });
  names.forEach(function (n) {
    s += '<circle cx="' + n[1] + '" cy="' + n[2] + '" r="3.6" fill="#0f172a"/>' + b2Text(n[3], n[4], n[0]);
  });
  (labels || []).forEach(function (l) { s += b2Text(l[1], l[2], l[0], "#b45309"); });
  return s + "</svg>";
}

/* Ba điểm A, B, C trên một đường thẳng, D nằm ngoài (Đề 3, câu 7) */
function svgPointsABCD() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 230 100" role="img">' +
    '<line x1="10" y1="76" x2="220" y2="76" stroke="#334155" stroke-width="2.4"/>' +
    [["A", 34, 76], ["B", 98, 76], ["C", 184, 76], ["D", 74, 28]].map(function (q) {
      return '<circle cx="' + q[1] + '" cy="' + q[2] + '" r="4" fill="#1d4ed8"/>' + b2Text(q[0] === "D" ? q[1] + 14 : q[1], q[0] === "D" ? q[2] + 5 : q[2] - 12, q[0]);
    }).join("") + "</svg>";
}

/* Đường thẳng, đường cong, đoạn thẳng (Đề 2, câu 6) */
function svgThreeLines() {
  var d = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#1d4ed8"/>'; };
  return '<svg class="qh-svg qh-zig" viewBox="0 0 300 92" role="img">' +
    '<line x1="4" y1="38" x2="98" y2="38"' + B2_STROKE + '/>' + d(26, 38) + d(74, 38) + b2Text(26, 24, "C") + b2Text(74, 24, "D") +
    '<path d="M116 52 Q152 6 188 52" fill="none"' + B2_STROKE + '/>' + b2Text(152, 18, "y") +
    '<line x1="216" y1="38" x2="282" y2="38"' + B2_STROKE + '/>' + d(216, 38) + d(282, 38) + b2Text(216, 24, "A") + b2Text(282, 24, "B") +
    b2Text(50, 80, "Hình 1", "#475569") + b2Text(152, 80, "Hình 2", "#475569") + b2Text(249, 80, "Hình 3", "#475569") + "</svg>";
}

/* Đường gấp khúc của Đề 4 câu 10 và đề Đường gấp khúc câu 2 */
function svgZig4754() {
  return svgPaths(290, 100, [[[16, 72], [92, 20], [112, 80], [212, 74], [274, 22]]], [], [["5cm", 38, 36], ["4cm", 122, 46], ["7cm", 164, 94], ["5cm", 258, 60]]);
}
function svgAnt() {
  return svgPaths(260, 116, [[[24, 88], [86, 28], [140, 78], [232, 34]]],
    [["A", 24, 88, 14, 106], ["B", 86, 28, 86, 18], ["C", 140, 78, 140, 98], ["D", 232, 34, 232, 22]], [["6dm", 38, 50], ["3dm", 130, 46], ["5dm", 196, 74]]);
}
/* Ốc sên đi hai đường từ A đến B (đề Đường gấp khúc, tự luận bài 1) */
function svgTwoWays() {
  return svgPaths(290, 200, [[[36, 66], [92, 22], [160, 122], [252, 122]], [[36, 66], [36, 172], [196, 172], [252, 122]]],
    [["A", 36, 66, 22, 64], ["M", 92, 22, 92, 13], ["N", 160, 122, 170, 112], ["B", 252, 122, 268, 126], ["P", 36, 172, 24, 188], ["Q", 196, 172, 200, 190]],
    [["3dm", 48, 36], ["5dm", 146, 70], ["6dm", 210, 112], ["5dm", 18, 122], ["9dm", 114, 190], ["3dm", 242, 158]]);
}

/* --- Tia số (number ray) --- */
function svgNumRay(from, to, marks) {
  // marks: mảng số cần hiển thị (các số còn lại để trống)
  var W = 300, y = 62, x0 = 26, x1 = 280;
  var n = to - from;
  var step = (x1 - x0) / n;
  var s = '<svg class="qh-svg qh-ray" viewBox="0 0 ' + W + ' 110" role="img">';
  s += '<line x1="' + (x0 - 10) + '" y1="' + y + '" x2="' + (x1 + 14) + '" y2="' + y + '" stroke="#334155" stroke-width="2"/>';
  s += '<polygon points="' + (x1 + 14) + ',' + y + " " + (x1 + 4) + "," + (y - 5) + " " + (x1 + 4) + "," + (y + 5) + '" fill="#334155"/>';
  for (var i = 0; i <= n; i++) {
    var x = x0 + i * step;
    var val = from + i;
    var show = marks.indexOf(val) > -1;
    s += '<line x1="' + x.toFixed(1) + '" y1="' + (y - 7) + '" x2="' + x.toFixed(1) + '" y2="' + (y + 7) + '" stroke="#475569" stroke-width="1.8"/>';
    if (show) {
      s += '<text x="' + x.toFixed(1) + '" y="' + (y + 24) + '" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#1e293b">' + val + "</text>";
    } else if (i % 1 === 0) {
      s += '<text x="' + x.toFixed(1) + '" y="' + (y + 24) + '" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#dc2626">?</text>';
    }
  }
  s += "</svg>";
  return s;
}

/* --- Hai can đựng chất lỏng --- */
function svgCans(big, small) {
  var s = '<svg class="qh-svg qh-cans" viewBox="0 0 220 120" role="img">';
  s += '<rect x="24" y="34" width="62" height="70" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>';
  s += '<rect x="30" y="46" width="50" height="52" rx="4" fill="#93c5fd"/>';
  s += '<text x="55" y="80" text-anchor="middle" font-family="Arial" font-size="17" font-weight="800" fill="#1e3a8a">' + big + "</text>";
  s += '<rect x="134" y="58" width="46" height="46" rx="7" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>';
  s += '<rect x="139" y="68" width="36" height="31" rx="3" fill="#86efac"/>';
  s += '<text x="157" y="90" text-anchor="middle" font-family="Arial" font-size="15" font-weight="800" fill="#14532d">' + small + "</text>";
  s += "</svg>";
  return s;
}

/* =========================================================
   NGÂN HÀNG CÂU HỎI
   ========================================================= */

var EXAMS_BANK2 = {

  toan: {
    name: "Toán",
    short: "Toán",
    timeLimit: 45,
    deSo: 1,
    parts: [
      {
        id: "b2-p1",
        title: "PHẦN I. TRẮC NGHIỆM (6 điểm)",
        subtitle: "Khoanh vào chữ cái đặt trước câu trả lời đúng.",
        points: 6,
        pickGroups: [
          { group: "so", pick: 2 },
          { group: "tinh", pick: 2 },
          { group: "dau", pick: 1 },
          { group: "dungsai", pick: 1 },
          { group: "donvi", pick: 1 },
          { group: "hinh", pick: 1 },
          { group: "gapkhuc", pick: 1 },
          { group: "diem", pick: 1 },
          { group: "thoigian", pick: 2 },
          { group: "ten", pick: 1 },
          { group: "ghepso", pick: 1 }
        ],
        questions: [

          /* ---------- Số và cách đếm ---------- */
          { group: "so", q: "Số lớn nhất có hai chữ số là:",
            options: ["99", "98", "97", "100"], a: 0,
            exp: "Số lớn nhất có hai chữ số là 99." },

          { group: "so", q: "Số tròn chục liền sau số 70 là:",
            options: ["80", "60", "69", "71"], a: 0,
            exp: "Các số tròn chục: 60, 70, 80 … Số liền sau 70 là 80." },

          { group: "so", q: "Số liền trước của số 90 là:",
            options: ["89", "80", "99", "91"], a: 0,
            exp: "Số đứng ngay trước 90 là 89." },

          { group: "so", q: "Số liền sau của 58 là:",
            options: ["59", "60", "57", "69"], a: 0,
            exp: "Số đứng ngay sau 58 là 59." },

          { group: "so", q: "Số liền trước của số 80 là:",
            options: ["79", "70", "75", "82"], a: 0,
            exp: "Số đứng ngay trước 80 là 79." },

          { group: "so", q: "Số liền sau của số 98 là:",
            options: ["99", "90", "87", "91"], a: 0,
            exp: "Số đứng ngay sau 98 là 99." },

          { group: "so", q: "Số liền trước của số lớn nhất có hai chữ số là:",
            options: ["98", "100", "90", "99"], a: 0,
            exp: "Số lớn nhất có hai chữ số là 99; số liền trước là 98." },

          { group: "so", q: "Số gồm 5 chục và 2 đơn vị là:",
            options: ["52", "25", "205", "502"], a: 0,
            exp: "5 chục + 2 đơn vị = 52." },

          { group: "so", q: "Cho dãy số: 23; 34; 12; 36. Số lớn nhất là:",
            options: ["36", "23", "34", "12"], a: 0,
            exp: "So sánh: 36 > 34 > 23 > 12." },

          { group: "so", q: "Hiệu của số chẵn lớn nhất có hai chữ số và 36 là:",
            options: ["62", "99", "98", "90"], a: 0,
            exp: "Số chẵn lớn nhất có hai chữ số là 98; 98 − 36 = 62." },

          { group: "so", q: "Điền chữ số thích hợp vào chỗ chấm: 68 < …5 < 80. Chữ số cần điền là:",
            options: ["7", "6", "8", "5"], a: 0,
            exp: "68 < 75 < 80 → chữ số cần điền là 7." },

          { group: "so", q: "Điền chữ số thích hợp vào chỗ chấm: 88 < 8… < …1. Hai chữ số cần điền lần lượt là:",
            options: ["9 và 9", "8 và 9", "9 và 8", "7 và 9"], a: 0,
            exp: "Số lớn hơn 88 có hàng chục là 8 chỉ có 89; số có hàng đơn vị là 1 lớn hơn 89 là 91 → 88 < 89 < 91." },

          { group: "so", q: "Số lớn nhất có hai chữ số mà tổng hai chữ số bằng 9 là:",
            options: ["90", "81", "72", "63"], a: 0,
            exp: "Các số có tổng chữ số bằng 9: 18, 27, 36, 45, 54, 63, 72, 81, 90. Số lớn nhất là 90." },

          /* ---------- Phép tính ---------- */
          { group: "tinh", q: "Hiệu của 34 và 6 là:",
            options: ["28", "39", "46", "48"], a: 0,
            exp: "34 − 6 = 28." },

          { group: "tinh", q: "Số hạng thứ nhất là 23, số hạng thứ hai là 6. Tổng của hai số là:",
            options: ["29", "2", "20", "86"], a: 0,
            exp: "23 + 6 = 29." },

          { group: "tinh", q: "Kết quả của phép tính 30 − 8 là:",
            options: ["22", "24", "25", "26"], a: 0,
            exp: "30 − 8 = 22." },

          { group: "tinh", q: "Tổng của 25 và 47 là:",
            options: ["72", "71", "74", "75"], a: 0,
            exp: "25 + 47 = 72." },

          { group: "tinh", q: "Kết quả của phép tính 45 + 20 − 42 là:",
            options: ["23", "21", "22", "24"], a: 0,
            exp: "45 + 20 = 65; 65 − 42 = 23." },

          { group: "tinh", q: "Kết quả của phép tính 26 − 8 là:",
            options: ["18", "28", "19", "29"], a: 0,
            exp: "26 − 8 = 18." },

          { group: "tinh", q: "Kết quả của phép tính 34 − 8 là:",
            options: ["26", "12", "35", "42"], a: 0,
            exp: "34 − 8 = 26." },

          { group: "tinh", q: "Tổng của 35 và 55 là:",
            options: ["90", "59", "11", "100"], a: 0,
            exp: "35 + 55 = 90." },

          { group: "tinh", q: "Số cần điền vào chỗ chấm: 55 = … + 5 là:",
            options: ["50", "5", "60", "10"], a: 0,
            exp: "55 − 5 = 50." },

          { group: "tinh", q: "Tính tổng của 47 và 23:",
            options: ["70", "25", "60", "50"], a: 0,
            exp: "47 + 23 = 70." },

          { group: "tinh", q: "Tính tổng của 28 và 46:",
            options: ["74", "64", "54", "75"], a: 0,
            exp: "28 + 46 = 74." },

          { group: "tinh", q: "Hiệu của 37 và 9 là:",
            options: ["28", "38", "46", "18"], a: 0,
            exp: "37 − 9 = 28." },

          { group: "tinh", q: "Kết quả của dãy tính 62 − 28 + 25 là:",
            options: ["59", "69", "79", "89"], a: 0,
            exp: "62 − 28 = 34; 34 + 25 = 59." },

          { group: "tinh", q: "Cho các phép tính: 50 − 15; 60 − 27; 80 − 36; 90 − 43. Phép tính có kết quả lớn nhất là:",
            options: ["90 − 43", "50 − 15", "60 − 27", "80 − 36"], a: 0,
            exp: "50−15=35; 60−27=33; 80−36=44; 90−43=47 → lớn nhất là 90 − 43." },

          /* ---------- Điền dấu ---------- */
          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 63cm + 27cm … 90cm là:",
            options: ["=", ">", "<", "Không có"], a: 0,
            exp: "63 + 27 = 90 → hai vế bằng nhau." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 33 l + 59 l … 95 l là:",
            options: ["<", ">", "=", "Không có"], a: 0,
            exp: "33 + 59 = 92; 92 < 95." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 53kg − 12kg … 14kg + 15kg là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "53 − 12 = 41; 14 + 15 = 29; 41 > 29." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 4 + 31 … 31 + 4 là:",
            options: ["=", ">", "<", "Không có"], a: 0,
            exp: "4 + 31 = 35; 31 + 4 = 35 → hai vế bằng nhau." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 24 − 3 … 19 − 9 là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "24 − 3 = 21; 19 − 9 = 10; 21 > 10." },

          /* ---------- Đúng / Sai ---------- */
          { group: "dungsai", q: "Phát biểu “1 giờ + 30 phút = 90 phút” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "1 giờ = 60 phút; 60 + 30 = 90 phút (đúng)." },

          { group: "dungsai", q: "Phát biểu “1 ngày = 12 giờ” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "1 ngày = 24 giờ (sai)." },

          { group: "dungsai", q: "Phát biểu “8cm + 7cm = 14cm” là:",
            options: ["Đúng", "Sai"], a: 1,
            exp: "8 + 7 = 15 (sai)." },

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

          { group: "dungsai", q: "Phát biểu “10 cân sắt nặng bằng 10kg giấy” là:",
            options: ["Đúng", "Sai"], a: 0,
            exp: "10 cân sắt = 10 kg, bằng khối lượng 10 kg giấy (đúng)." },

          /* ---------- Đơn vị ---------- */
          { group: "donvi", q: "Kết quả của phép tính 15kg + 47kg là:",
            options: ["62kg", "82kg", "72kg", "52kg"], a: 0,
            exp: "15 + 47 = 62 kg." },

          { group: "donvi", q: "Kết quả của phép tính 19kg + 25kg là:",
            options: ["44kg", "34kg", "54kg", "40kg"], a: 0,
            exp: "19 + 25 = 44 kg." },

          { group: "donvi", q: "Kết quả của phép tính 63 l − 35 l là:",
            options: ["28 l", "38 l", "18 l", "32 l"], a: 0,
            exp: "63 − 35 = 28 l." },

          { group: "donvi", q: "Kết quả của phép tính 28cm + 3cm là:",
            options: ["31cm", "21cm", "30cm", "41cm"], a: 0,
            exp: "28 + 3 = 31 cm." },

          { group: "donvi", q: "Cột cờ cao khoảng bao nhiêu?",
            options: ["40dm", "40cm", "4dm", "100cm"], a: 0,
            exp: "Cột cờ cao khoảng 40dm (= 4m)." },

          /* ---------- Hình học ---------- */
          { group: "hinh", q: "Số đoạn thẳng có trong hình là:",
            options: ["4 đoạn thẳng", "2 đoạn thẳng", "3 đoạn thẳng", "5 đoạn thẳng"], a: 0,
            svg: svgPlainRect(),
            exp: "Hình chữ nhật có 4 cạnh, mỗi cạnh là 1 đoạn thẳng → 4 đoạn thẳng." },

          { group: "hinh", q: "Trong hình vẽ bên có bao nhiêu hình tứ giác?",
            options: ["3 hình tứ giác", "1 hình tứ giác", "2 hình tứ giác", "4 hình tứ giác"], a: 0,
            svg: svgSlantQuad(),
            exp: "Có 2 tứ giác nhỏ và 1 tứ giác lớn → 3 hình tứ giác." },

          { group: "gapkhuc", q: "Độ dài đường gấp khúc gồm 4 đoạn 5cm, 4cm, 7cm, 5cm là:",
            options: ["21cm", "20cm", "16cm", "19cm"], a: 0,
            svg: svgZig4754(),
            exp: "5 + 4 + 7 + 5 = 21 cm." },

          { group: "gapkhuc", q: "Độ dài đường gấp khúc gồm 3 đoạn 6dm, 3dm, 5dm là:",
            options: ["14dm", "9dm", "8dm", "15dm"], a: 0,
            svg: svgAnt(),
            exp: "6 + 3 + 5 = 14 dm." },

          { group: "gapkhuc", q: "Độ dài đường gấp khúc ABCDE có AB = BC = 13cm, CD = 15cm, DE = 19cm là bao nhiêu đề-xi-mét?",
            options: ["6dm", "60dm", "47dm", "37dm"], a: 0,
            svg: svgZigzagN(["13cm", "13cm", "15cm", "19cm"]),
            exp: "13 + 13 + 15 + 19 = 60 cm = 6 dm." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình tam giác và hình tứ giác?",
            options: ["2 hình tam giác và 4 hình tứ giác", "2 hình tam giác và 3 hình tứ giác", "3 hình tam giác và 2 hình tứ giác", "4 hình tam giác và 2 hình tứ giác"], a: 0,
            svg: svgTrapSplit(),
            exp: "Có 2 tam giác ở bên trái. Tứ giác: 1 hình ở bên phải, 1 hình ghép 2 tam giác, 1 hình ghép tam giác ở giữa với hình bên phải và cả hình lớn → 4." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình chữ nhật và hình tam giác?",
            options: ["3 hình chữ nhật và 5 hình tam giác", "2 hình chữ nhật và 4 hình tam giác", "2 hình chữ nhật và 5 hình tam giác", "3 hình chữ nhật và 4 hình tam giác"], a: 0,
            svg: svgRectTent(),
            exp: "Chữ nhật: 2 hình nhỏ và 1 hình lớn → 3. Tam giác: 4 hình nhỏ và 1 hình lớn ở giữa → 5." },

          /* ---------- Thời gian ---------- */
          { group: "thoigian", q: "1 giờ chiều hay là:",
            options: ["13 giờ", "12 giờ", "14 giờ", "15 giờ"], a: 0,
            exp: "1 giờ chiều = 12 + 1 = 13 giờ." },

          { group: "thoigian", q: "Một ngày có:",
            options: ["24 giờ", "6 giờ", "12 giờ", "42 giờ"], a: 0,
            exp: "Một ngày có 24 giờ." },

          { group: "thoigian", q: "8 giờ tối còn được gọi là:",
            options: ["20 giờ", "8 giờ sáng", "19 giờ", "8 giờ"], a: 0,
            exp: "8 giờ tối = 12 + 8 = 20 giờ." },

          { group: "thoigian", q: "Năm nhuận có bao nhiêu ngày?",
            options: ["366 ngày", "30 ngày", "365 ngày", "12 tháng"], a: 0,
            exp: "Năm nhuận có 366 ngày." },

          { group: "thoigian", q: "Những tháng có 31 ngày là:",
            options: ["1, 3, 5, 7, 8, 10, 12", "1, 3, 5, 7, 10", "4, 6, 9, 11", "3, 6, 8, 11"], a: 0,
            exp: "Các tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12." },

          { group: "thoigian", q: "Nếu ngày 19 tháng 12 là thứ Hai thì ngày 22 tháng 12 là:",
            options: ["Thứ Năm", "Thứ Tư", "Thứ Sáu", "Thứ Bảy"], a: 0,
            exp: "19 → thứ Hai; 20 → thứ Ba; 21 → thứ Tư; 22 → thứ Năm." },

          { group: "thoigian", q: "Khoảng thời gian từ 8 giờ tối hôm trước đến 10 giờ sáng hôm sau là:",
            options: ["14 giờ", "12 giờ", "10 giờ", "24 giờ"], a: 0,
            exp: "8 giờ tối = 20 giờ; 24 − 20 = 4; 4 + 10 = 14 giờ." },

          { group: "thoigian", q: "Thứ Tư tuần này là ngày 25 tháng 12. Thứ Tư tuần sau là ngày:",
            options: ["1 tháng 1", "18 tháng 12", "31 tháng 12", "2 tháng 1"], a: 0,
            exp: "25/12 + 7 ngày = 1/1." },

          { group: "thoigian", q: "Hôm nay là thứ Sáu ngày 24 tháng 7. 3 ngày trước là sinh nhật mẹ Chi. Sinh nhật mẹ Chi vào thứ:",
            options: ["Thứ Ba", "Thứ Hai", "Thứ Tư", "Thứ Năm"], a: 0,
            exp: "24/7 là thứ Sáu; 23/7 thứ Năm; 22/7 thứ Tư; 21/7 thứ Ba → 3 ngày trước là thứ Ba." },

          { group: "thoigian", q: "Nhà bạn An ăn cơm lúc:",
            options: ["11 giờ 15 phút", "3 giờ 15 phút", "3 giờ 11 phút", "11 giờ 3 phút"], a: 0,
            svg: svgClock(11, 15),
            exp: "Kim giờ trỏ vào 11, kim phút trỏ vào 3 → 11 giờ 15 phút." },

          { group: "thoigian", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["2 giờ 30 phút", "14 giờ", "6 giờ 15 phút", "6 giờ 2 phút"], a: 0,
            svg: svgClock(2, 30),
            exp: "Kim giờ ở giữa 2 và 3, kim phút trỏ vào 6 → 2 giờ 30 phút." },

          /* ---------- Tên gọi ---------- */
          { group: "ten", q: "Trong phép tính 53 + 4 = 57, số 53 được gọi là:",
            options: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Số cộng (số hạng)." },

          { group: "ten", q: "Trong phép tính 63 − 28 = 35, số 28 được gọi là:",
            options: ["Số trừ", "Hiệu", "Số bị trừ", "Số hạng"], a: 0,
            exp: "Số đứng sau dấu trừ gọi là số trừ." },

          { group: "ten", q: "Trong phép tính 25 = 18 + 7, số 25 được gọi là:",
            options: ["Tổng", "Hiệu", "Số hạng", "Số bị trừ"], a: 0,
            exp: "Kết quả của phép cộng gọi là tổng." },

          { group: "ten", q: "Trong phép tính 65 − 47 = 18, số 47 được gọi là:",
            options: ["Số trừ", "Số bị trừ", "Hiệu", "Tổng"], a: 0,
            exp: "Số đứng sau dấu trừ gọi là số trừ." },

          { group: "ten", q: "Phép tính 36 + 12 = 48 có các số hạng là:",
            options: ["36 và 12", "36 và 48", "12 và 48", "48"], a: 0,
            exp: "Các số cộng lại (36 và 12) gọi là số hạng." },

          /* ---------- Ghép số ---------- */
          { group: "ghepso", q: "Ghép hai trong ba số 6, 3, 0 được các số có hai chữ số là:",
            options: ["30, 36, 60, 63", "30, 36, 63, 66", "3, 6, 30, 60", "03, 06, 30, 60"], a: 0,
            exp: "Các số ghép được: 30, 36, 60, 63." },

          { group: "ghepso", q: "Ghép hai trong ba số 5, 0, 8 được các số có hai chữ số là:",
            options: ["50, 58, 80, 85", "50, 58, 85, 88", "5, 8, 50, 80", "05, 08, 50, 80"], a: 0,
            exp: "Các số ghép được: 50, 58, 80, 85." },

          { group: "ghepso", q: "Số lớn nhất và số bé nhất có hai chữ số khác nhau ghép từ 7 và 2 là:",
            options: ["72 và 27", "27 và 72", "72 và 72", "77 và 22"], a: 0,
            exp: "Số lớn nhất là 72, số bé nhất là 27." },

          /* ---------- Bổ sung theo PDF ---------- */
          { group: "donvi", q: "Can to đựng 10 l, can nhỏ đựng 4 l. Can to đựng nhiều hơn can nhỏ bao nhiêu lít?",
            options: ["6 l", "5 l", "10 l", "14 l"], a: 0,
            svg: svgCans("10 l", "4 l"),
            exp: "10 − 4 = 6 l." },

          { group: "dau", q: "Dấu thích hợp vào chỗ chấm: 26cm + 18cm … 28cm + 12cm là:",
            options: [">", "<", "=", "Không có"], a: 0,
            exp: "26 + 18 = 44; 28 + 12 = 40; 44 > 40." },

          { group: "diem", q: "Trong hình vẽ bên có:",
            options: ["3 điểm", "4 điểm", "5 điểm", "6 điểm"], a: 0,
            svg: svgPaths(240, 60, [[[20, 38], [220, 38]]], [["A", 20, 38, 20, 22], ["B", 120, 38, 120, 22], ["C", 220, 38, 220, 22]]),
            exp: "Có 3 điểm là A, B, C." },

          { group: "diem", q: "Hình nào dưới đây là đường thẳng?",
            options: ["Hình 1", "Hình 2", "Hình 3"], a: 0,
            svg: svgThreeLines(),
            exp: "Hình 1 kéo dài mãi về hai phía nên là đường thẳng; Hình 2 là đường cong; Hình 3 là đoạn thẳng AB." },

          { group: "diem", q: "Phát biểu “A, B, C là ba điểm thẳng hàng” là:",
            options: ["Đúng", "Sai"], a: 0,
            svg: svgPointsABCD(),
            exp: "A, B, C cùng nằm trên một đường thẳng (đúng)." },

          { group: "diem", q: "Phát biểu “A, D, C là ba điểm thẳng hàng” là:",
            options: ["Đúng", "Sai"], a: 1,
            svg: svgPointsABCD(),
            exp: "Điểm D không nằm trên đường thẳng đi qua A và C (sai)." },

          { group: "diem", q: "Các đoạn thẳng có trong hình vẽ bên là:",
            options: ["AB và BC", "AB và AC", "AC và BC"], a: 0,
            svg: svgPaths(240, 104, [[[18, 80], [122, 28], [222, 80]]], [["A", 18, 80, 12, 100], ["B", 122, 28, 122, 16], ["C", 222, 80, 228, 100]]),
            exp: "Hình có đoạn thẳng AB và đoạn thẳng BC; A và C không được nối với nhau." },

          { group: "thoigian", q: "Một giờ có bao nhiêu phút?",
            options: ["60 phút", "24 phút", "30 phút", "12 phút"], a: 0,
            exp: "1 giờ = 60 phút." },

          { group: "thoigian", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["7 giờ 15 phút", "2 giờ 30 phút", "3 giờ 35 phút", "7 giờ 3 phút"], a: 0,
            svg: svgClock(7, 15),
            exp: "Kim giờ vừa qua số 7, kim phút trỏ vào 3 → 7 giờ 15 phút." },

          { group: "thoigian", q: "Xem tờ lịch bên. Tháng 2 có bao nhiêu ngày?",
            options: ["28 ngày", "29 ngày", "30 ngày", "31 ngày"], a: 0,
            svg: svgCalendar("THÁNG 2", 1, 28),
            exp: "Ngày cuối cùng trên tờ lịch là ngày 28." },

          { group: "thoigian", q: "Xem tờ lịch bên. Ngày Thầy thuốc Việt Nam 27 tháng 2 là:",
            options: ["Chủ nhật", "Thứ Bảy", "Thứ Hai", "Thứ Sáu"], a: 0,
            svg: svgCalendar("THÁNG 2", 1, 28),
            exp: "Ngày 27 nằm ở cột Chủ nhật." },

          { group: "tinh", q: "Số bị trừ là 16, số trừ là 8. Vậy hiệu là:",
            options: ["8", "18", "28", "38"], a: 0,
            exp: "16 − 8 = 8." },

          { group: "tinh", q: "Sắp xếp các số 45; 40; 5 và các dấu +; = để được phép tính đúng:",
            options: ["40 + 5 = 45", "45 + 5 = 40", "45 + 40 = 5", "5 + 45 = 40"], a: 0,
            exp: "40 + 5 = 45." },

          { group: "tinh", q: "Sắp xếp các số 50; 48; 2 và các dấu −; = để được phép tính đúng:",
            options: ["50 − 48 = 2", "48 − 50 = 2", "48 − 2 = 50", "2 − 48 = 50"], a: 0,
            exp: "50 − 48 = 2." },

          { group: "gapkhuc", q: "Độ dài đường gấp khúc MNPQI là:",
            options: ["12 cm", "3 cm", "9 cm"], a: 0,
            svg: svgPaths(270, 136, [[[28, 28], [72, 108], [140, 28], [188, 108], [244, 28]]], [["M", 28, 28, 28, 17], ["N", 72, 108, 72, 128], ["P", 140, 28, 140, 17], ["Q", 188, 108, 188, 128], ["I", 244, 28, 246, 17]], [["3cm", 28, 76], ["3cm", 86, 62], ["3cm", 144, 78], ["3cm", 238, 78]]),
            exp: "3 + 3 + 3 + 3 = 12 cm." },

          { group: "gapkhuc", q: "Con ốc sên bò từ A đến D (như hình vẽ). Hỏi con ốc sên phải bò đoạn đường dài bao nhiêu?",
            options: ["96cm", "80cm", "100cm", "86cm"], a: 0,
            svg: svgPaths(290, 116, [[[24, 88], [132, 28], [164, 42], [266, 42]]], [["A", 24, 88, 14, 106], ["B", 132, 28, 128, 16], ["C", 164, 42, 172, 30], ["D", 266, 42, 274, 30]], [["48cm", 58, 48], ["12cm", 142, 58], ["36cm", 218, 62]]),
            exp: "48 + 12 = 60; 60 + 36 = 96 cm." },

          { group: "gapkhuc", q: "Độ dài đường gấp khúc ABCDE là:",
            options: ["19dm", "16dm", "12dm", "15dm"], a: 0,
            svg: svgPaths(296, 116, [[[24, 82], [84, 28], [146, 82], [226, 82], [276, 34]]], [["A", 24, 82, 14, 100], ["B", 84, 28, 84, 17], ["C", 146, 82, 146, 102], ["D", 226, 82, 226, 102], ["E", 276, 34, 280, 22]], [["4dm", 36, 48], ["5dm", 134, 48], ["7dm", 186, 74], ["3dm", 268, 72]]),
            exp: "4 + 5 + 7 + 3 = 19 dm." },

          { group: "gapkhuc", q: "Con ốc sên bò từ A đến B theo đường nào ngắn hơn?",
            options: ["Đường gấp khúc AMNB", "Đường gấp khúc APQB", "Hai đường dài bằng nhau"], a: 0,
            svg: svgTwoWays(),
            exp: "AMNB: 3 + 5 + 6 = 14 dm; APQB: 5 + 9 + 3 = 17 dm; 14 < 17 nên đường AMNB ngắn hơn." },

          { group: "gapkhuc", q: "Trong hình bên, đường gấp khúc nào gồm ba đoạn thẳng?",
            options: ["ABCD", "ABC", "ABCDE", "ABCDEG"], a: 0,
            svg: svgPaths(300, 120, [[[24, 94], [82, 24], [122, 90], [186, 90], [218, 24], [274, 90]]], [["A", 24, 94, 14, 112], ["B", 82, 24, 82, 14], ["C", 122, 90, 122, 110], ["D", 186, 90, 186, 110], ["E", 218, 24, 218, 14], ["G", 274, 90, 286, 106]]),
            exp: "Đường gấp khúc ABCD gồm ba đoạn AB, BC, CD." },

          { group: "gapkhuc", q: "Trong hình bên, đường gấp khúc nào gồm bốn đoạn thẳng?",
            options: ["BCDEG", "BCDE", "ABCD", "ABCDEG"], a: 0,
            svg: svgPaths(300, 120, [[[24, 94], [82, 24], [122, 90], [186, 90], [218, 24], [274, 90]]], [["A", 24, 94, 14, 112], ["B", 82, 24, 82, 14], ["C", 122, 90, 122, 110], ["D", 186, 90, 186, 110], ["E", 218, 24, 218, 14], ["G", 274, 90, 286, 106]]),
            exp: "Đường gấp khúc BCDEG gồm bốn đoạn BC, CD, DE, EG." },

          { group: "gapkhuc", q: "Trong hình bên, đường gấp khúc nào gồm hai đoạn thẳng?",
            options: ["ABC", "ABCD", "BCDE", "ABCDEF"], a: 0,
            svg: svgPaths(290, 130, [[[24, 92], [54, 26], [104, 104], [146, 26], [190, 104], [264, 34]]], [["A", 24, 92, 13, 104], ["B", 54, 26, 54, 15], ["C", 104, 104, 104, 123], ["D", 146, 26, 146, 15], ["E", 190, 104, 190, 123], ["F", 264, 34, 272, 24]]),
            exp: "Đường gấp khúc ABC gồm hai đoạn AB, BC." }
        ]
      },

      {
        id: "b2-p2",
        title: "PHẦN II. TỰ LUẬN (4 điểm)",
        subtitle: "Đặt tính rồi tính. Viết đáp án vào ô trống.",
        points: 4,
        pickGroups: [
          { group: "datinh", pick: 2 },
          { group: "tinhbt", pick: 1 },
          { group: "baitoan", pick: 3 },
          { group: "donvi", pick: 1 },
          { group: "hinh", pick: 1 },
          { group: "sonho", pick: 2 }
        ],
        questions: [
          /* ---------- Đặt tính rồi tính ---------- */
          { group: "datinh", q: "Tính: 53 + 29 = …",
            type: "number", a: 82, exp: "53 + 29 = 82." },

          { group: "datinh", q: "Tính: 36 + 28 = …",
            type: "number", a: 64, exp: "36 + 28 = 64." },

          { group: "datinh", q: "Tính: 72 − 38 = …",
            type: "number", a: 34, exp: "72 − 38 = 34." },

          { group: "datinh", q: "Tính: 46 − 27 = …",
            type: "number", a: 19, exp: "46 − 27 = 19." },

          { group: "datinh", q: "Tính: 31 + 36 = …",
            type: "number", a: 67, exp: "31 + 36 = 67." },

          { group: "datinh", q: "Tính: 50 − 28 = …",
            type: "number", a: 22, exp: "50 − 28 = 22." },

          { group: "datinh", q: "Tính: 47 − 25 = …",
            type: "number", a: 22, exp: "47 − 25 = 22." },

          { group: "datinh", q: "Tính: 45 + 16 = …",
            type: "number", a: 61, exp: "45 + 16 = 61." },

          { group: "datinh", q: "Tính: 26 + 38 = …",
            type: "number", a: 64, exp: "26 + 38 = 64." },

          { group: "datinh", q: "Tính: 58 − 9 = …",
            type: "number", a: 49, exp: "58 − 9 = 49." },

          { group: "datinh", q: "Tính: 42 − 24 = …",
            type: "number", a: 18, exp: "42 − 24 = 18." },

          { group: "datinh", q: "Tính: 37 + 54 = …",
            type: "number", a: 91, exp: "37 + 54 = 91." },

          { group: "datinh", q: "Tính: 65 − 29 = …",
            type: "number", a: 36, exp: "65 − 29 = 36." },

          { group: "datinh", q: "Tính: 42 + 8 = …",
            type: "number", a: 50, exp: "42 + 8 = 50." },

          { group: "datinh", q: "Tính: 78 − 19 = …",
            type: "number", a: 59, exp: "78 − 19 = 59." },

          { group: "datinh", q: "Tính: 27 + 28 = …",
            type: "number", a: 55, exp: "27 + 28 = 55." },

          { group: "datinh", q: "Tính: 40 − 9 = …",
            type: "number", a: 31, exp: "40 − 9 = 31." },

          { group: "datinh", q: "Tính: 71 − 2 = …",
            type: "number", a: 69, exp: "71 − 2 = 69." },

          { group: "datinh", q: "Tính: 80 − 8 = …",
            type: "number", a: 72, exp: "80 − 8 = 72." },

          { group: "datinh", q: "Tính: 60 − 18 = …",
            type: "number", a: 42, exp: "60 − 18 = 42." },

          { group: "datinh", q: "Tính: 71 − 19 = …",
            type: "number", a: 52, exp: "71 − 19 = 52." },

          /* ---------- Tính biểu thức ---------- */
          { group: "tinhbt", q: "Tính: 81 − 45 + 37 = …",
            type: "number", a: 73, exp: "81 − 45 = 36; 36 + 37 = 73." },

          { group: "tinhbt", q: "Tính: 45 + 32 − 18 = …",
            type: "number", a: 59, exp: "45 + 32 = 77; 77 − 18 = 59." },

          { group: "tinhbt", q: "Tính: 45 + 17 − 9 = …",
            type: "number", a: 53, exp: "45 + 17 = 62; 62 − 9 = 53." },

          { group: "tinhbt", q: "Tính: 67 + 18 − 15 = …",
            type: "number", a: 70, exp: "67 + 18 = 85; 85 − 15 = 70." },

          /* ---------- Bài toán ---------- */
          { group: "baitoan", q: "Lớp 2A có 35 bạn, lớp 2B có 28 bạn. Hỏi lớp 2B ít hơn lớp 2A bao nhiêu bạn?",
            type: "number", a: 7, exp: "35 − 28 = 7 bạn." },

          { group: "baitoan", q: "Bố An được nghỉ phép 2 chục ngày, bố đã nghỉ hết 7 ngày. Hỏi bố An còn được nghỉ phép bao nhiêu ngày nữa?",
            type: "number", a: 13, exp: "2 chục = 20; 20 − 7 = 13 ngày." },

          { group: "baitoan", q: "Một cửa hàng buổi sáng bán được 45 lít dầu, buổi chiều bán được ít hơn buổi sáng 17 lít. Hỏi buổi chiều cửa hàng bán được bao nhiêu lít dầu?",
            type: "number", a: 28, exp: "45 − 17 = 28 lít." },

          { group: "baitoan", q: "Lớp 2A có 26 học sinh, lớp 2B có nhiều hơn lớp 2A 8 học sinh. Hỏi lớp 2B có bao nhiêu học sinh?",
            type: "number", a: 34, exp: "26 + 8 = 34 học sinh." },

          { group: "baitoan", q: "Nam có 38 viên bi. Rô-bốt có 34 viên bi. Hỏi Nam và Rô-bốt có tất cả bao nhiêu viên bi?",
            type: "number", a: 72, exp: "38 + 34 = 72 viên bi." },

          { group: "baitoan", q: "Năm nay bà 62 tuổi, mẹ kém bà 28 tuổi. Hỏi năm nay mẹ bao nhiêu tuổi?",
            type: "number", a: 34, exp: "62 − 28 = 34 tuổi." },

          { group: "baitoan", q: "Hoa gấp được 15 chiếc thuyền, Hà gấp được nhiều hơn Hoa 8 chiếc thuyền. Hỏi Hà gấp được bao nhiêu chiếc thuyền?",
            type: "number", a: 23, exp: "15 + 8 = 23 chiếc thuyền." },

          { group: "baitoan", q: "An 28 tuổi, bố An hơn An 27 tuổi. Hỏi năm nay bố bao nhiêu tuổi?",
            type: "number", a: 55, exp: "28 + 27 = 55 tuổi." },

          { group: "baitoan", q: "Hà có 3 chục quyển vở. Mai nhiều hơn Hà 5 quyển vở. Hỏi Mai có tất cả bao nhiêu quyển vở?",
            type: "number", a: 35, exp: "3 chục = 30; 30 + 5 = 35 quyển vở." },

          { group: "baitoan", q: "Mảnh vải màu đỏ dài 36dm và dài hơn mảnh vải màu tím 16dm. Hỏi mảnh vải màu tím dài bao nhiêu dm?",
            type: "number", a: 20, exp: "36 − 16 = 20 dm." },

          { group: "baitoan", q: "Em có 14 nhãn vở. Anh ít hơn em 7 nhãn vở. Hỏi anh có bao nhiêu nhãn vở?",
            type: "number", a: 7, exp: "14 − 7 = 7 nhãn vở." },

          { group: "baitoan", q: "Hà có 27 cái kẹo. Lan có ít hơn Hà 1 chục cái kẹo. Hỏi Lan có bao nhiêu cái kẹo?",
            type: "number", a: 17, exp: "1 chục = 10; 27 − 10 = 17 cái kẹo." },

          { group: "baitoan", q: "Hoa có 3 chục quả bóng xanh và đỏ. Trong đó có 13 quả bóng xanh. Hỏi Hoa có bao nhiêu quả bóng đỏ?",
            type: "number", a: 17, exp: "3 chục = 30; 30 − 13 = 17 quả bóng đỏ." },

          { group: "baitoan", q: "Bố 42 tuổi, con kém bố 3 chục tuổi. Hỏi con bao nhiêu tuổi?",
            type: "number", a: 12, exp: "3 chục = 30; 42 − 30 = 12 tuổi." },

          { group: "baitoan", q: "Bố được nghỉ phép 1 chục ngày, bố đã nghỉ hết 7 ngày. Hỏi bố còn được nghỉ mấy ngày nữa?",
            type: "number", a: 3, exp: "1 chục = 10; 10 − 7 = 3 ngày." },

          { group: "baitoan", q: "Lan có 9 chục quả trứng. Mẹ cần cho Lan thêm bao nhiêu quả nữa để Lan có đủ 100 quả trứng?",
            type: "number", a: 10, exp: "9 chục = 90; 100 − 90 = 10 quả." },

          /* ---------- Đơn vị ---------- */
          { group: "donvi", q: "Tính: 12kg − 9kg = … kg",
            type: "number", a: 3, exp: "12 − 9 = 3 kg." },

          { group: "donvi", q: "Tính: 15 l − 9 l = … l",
            type: "number", a: 6, exp: "15 − 9 = 6 l." },

          { group: "donvi", q: "Tính: 16kg − 7kg = … kg",
            type: "number", a: 9, exp: "16 − 7 = 9 kg." },

          { group: "donvi", q: "Tính: 14 l − 7 l = … l",
            type: "number", a: 7, exp: "14 − 7 = 7 l." },

          { group: "donvi", q: "Tính: 8kg + 9kg = … kg",
            type: "number", a: 17, exp: "8 + 9 = 17 kg." },

          { group: "donvi", q: "Tính: 6 l + 7 l = … l",
            type: "number", a: 13, exp: "6 + 7 = 13 l." },

          /* ---------- Hình học ---------- */
          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 4 đoạn 5cm, 4cm, 7cm, 5cm (đơn vị: cm).",
            type: "number", a: 21,
            svg: svgZig4754(),
            exp: "5 + 4 + 7 + 5 = 21 cm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 6dm, 3dm, 5dm (đơn vị: dm).",
            type: "number", a: 14,
            svg: svgAnt(),
            exp: "6 + 3 + 5 = 14 dm." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc gồm 3 đoạn 5cm, 4cm, 2cm (đơn vị: cm).",
            type: "number", a: 11,
            svg: svgZigzagN(["5cm", "4cm", "2cm"]),
            exp: "5 + 4 + 2 = 11 cm." },

          /* ---------- Sơ đồ số ---------- */
          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [62, 53],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(45, [{ op: "+ 17", shape: "triangle" }, { op: "− 9", shape: "circle" }]),
            exp: "45 + 17 = 62; 62 − 9 = 53." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [85, 70],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(67, [{ op: "+ 18", shape: "triangle" }, { op: "− 15", shape: "circle" }]),
            exp: "67 + 18 = 85; 85 − 15 = 70." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [107, 135],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(78, [{ op: "+ 29", shape: "triangle" }, { op: "+ 28", shape: "circle" }]),
            exp: "78 + 29 = 107; 107 + 28 = 135." },

          { group: "sonho", q: "Điền các số thích hợp vào các hình:",
            type: "multi", answers: [84, 92],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(56, [{ op: "+ 28", shape: "triangle" }, { op: "+ 8", shape: "circle" }]),
            exp: "56 + 28 = 84; 84 + 8 = 92." },

          /* ---------- Bổ sung theo PDF ---------- */
          { group: "datinh", q: "Tính: 73 + 27 = …",
            type: "number", a: 100, exp: "73 + 27 = 100." },

          { group: "datinh", q: "Tính: 9 + 46 = …",
            type: "number", a: 55, exp: "9 + 46 = 55." },

          { group: "datinh", q: "Tính: 58 + 13 = …",
            type: "number", a: 71, exp: "58 + 13 = 71." },

          { group: "datinh", q: "Tính: 77 − 54 = …",
            type: "number", a: 23, exp: "77 − 54 = 23." },

          { group: "datinh", q: "Tính: 56 − 27 = …",
            type: "number", a: 29, exp: "56 − 27 = 29." },

          { group: "baitoan", q: "Hiệu của hai số là số nhỏ nhất có hai chữ số. Số trừ là 36. Số bị trừ là bao nhiêu?",
            type: "number", a: 46, exp: "Số nhỏ nhất có hai chữ số là 10; 10 + 36 = 46." },

          { group: "hinh", q: "Tính độ dài đường gấp khúc ABCD (đơn vị: cm).",
            type: "number", a: 11,
            svg: svgPaths(260, 120, [[[24, 94], [94, 32], [204, 32], [230, 94]]], [["A", 24, 94, 14, 112], ["B", 94, 32, 90, 20], ["C", 204, 32, 210, 20], ["D", 230, 94, 242, 110]], [["4cm", 40, 56], ["5cm", 149, 22], ["2cm", 238, 62]]),
            exp: "4 + 5 + 2 = 11 cm." },

          { group: "hinh", q: "Một đoạn dây thép được uốn như hình vẽ. Tính độ dài đoạn dây thép đó (đơn vị: dm).",
            type: "number", a: 12,
            svg: svgPaths(200, 146, [[[100, 14], [30, 122], [170, 122], [100, 14]]], [], [["4dm", 44, 62], ["4dm", 156, 62], ["4dm", 100, 140]]),
            exp: "4 + 4 + 4 = 12 dm." },

          { group: "hinh", q: "Con ốc sên bò từ A đến B theo hai đường như hình vẽ. Tính độ dài mỗi đường gấp khúc (đơn vị: dm).",
            type: "multi", answers: [14, 17], labels: ["AMNB", "APQB"],
            svg: svgTwoWays(),
            exp: "AMNB: 3 + 5 + 6 = 14 dm; APQB: 5 + 9 + 3 = 17 dm." },

          { group: "hinh", q: "Hình bên có bao nhiêu hình tam giác, bao nhiêu hình tứ giác?",
            type: "multi", answers: [2, 1], labels: ["số hình tam giác", "số hình tứ giác"],
            svg: svgKite(),
            exp: "Có 2 tam giác nhỏ; ghép lại được 1 tứ giác lớn." }
        ]
      }
    ]
  }
};

/* Gán số đề ngẫu nhiên */
Object.keys(EXAMS_BANK2).forEach(function (k) {
  EXAMS_BANK2[k].deSo = Math.floor(Math.random() * 20) + 1;
});