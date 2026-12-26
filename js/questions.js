/* =========================================================
   NGÂN HÀNG CÂU HỎI – ĐỀ THI THỬ LỚP 2
   ---------------------------------------------------------
   type: "mcq"    -> trắc nghiệm (options + a = chỉ số đáp án)
   type: "number" -> tự luận, trả lời là số (a = số đúng)
   type: "multi"  -> nhiều ô nhập (answers[], labels[])
   group: nhóm câu hỏi (gắn đoạn văn / lấy mẫu theo nhóm)
   svg:   hình (SVG) hiển thị kèm câu hỏi
   ---------------------------------------------------------
   QUY ƯỚC: mọi phép cộng / trừ đều có kết quả DƯỚI 100.
   Đơn vị đo chiều dài chỉ dùng cm và dm.
   ========================================================= */

/* =========================================================
   HÀM TẠO HÌNH (SVG)
   ========================================================= */

/* --- Mặt đồng hồ --- */
function svgClock(hour, minute) {
  var c = 70, R = 62, s = "";
  s += '<svg class="qh-svg qh-clock" viewBox="0 0 140 140" role="img" aria-label="Mat dong ho">';
  s += '<circle cx="70" cy="70" r="62" fill="#ffffff" stroke="#46536b" stroke-width="3"/>';
  for (var i = 0; i < 12; i++) {
    var a = (i * 30) * Math.PI / 180;
    var x1 = 70 + Math.sin(a) * 62, y1 = 70 - Math.cos(a) * 62;
    var x2 = 70 + Math.sin(a) * 53, y2 = 70 - Math.cos(a) * 53;
    var big = (i % 3) === 0;
    s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#5a6579" stroke-width="' + (big ? "2.6" : "1.4") + '"/>';
    var nx = 70 + Math.sin(a) * 45, ny = 70 - Math.cos(a) * 45;
    s += '<text x="' + nx.toFixed(1) + '" y="' + (ny + 4.4).toFixed(1) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12.5" font-weight="700" fill="#1f2a44">' + (i === 0 ? 12 : i) + "</text>";
  }
  var ha = ((hour % 12) * 30 + minute * 0.5) * Math.PI / 180;
  s += '<line x1="70" y1="70" x2="' + (70 + Math.sin(ha) * 30).toFixed(1) + '" y2="' + (70 - Math.cos(ha) * 30).toFixed(1) + '" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>';
  var ma = (minute * 6) * Math.PI / 180;
  s += '<line x1="70" y1="70" x2="' + (70 + Math.sin(ma) * 44).toFixed(1) + '" y2="' + (70 - Math.cos(ma) * 44).toFixed(1) + '" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>';
  s += '<circle cx="70" cy="70" r="4.2" fill="#0f172a"/>';
  s += "</svg>";
  return s;
}

/* --- Vẽ một hình (rect / triangle / circle) --- */
function svgShape(shape, x, y, w, h, label, fill, stroke) {
  var cx = x + w / 2, cy = y + h / 2, out = "";
  if (shape === "circle") {
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (w / 2 - 1) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.6"/>';
  } else if (shape === "triangle") {
    out += '<polygon points="' + cx + "," + (y + 2) + " " + (x + w - 2) + "," + (y + h - 2) + " " + (x + 2) + "," + (y + h - 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.6" stroke-linejoin="round"/>';
  } else {
    out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.6"/>';
  }
  out += '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="800" fill="' + stroke + '">' + label + "</text>";
  return out;
}

/* --- Sơ đồ số --- */
function svgFlow(start, steps) {
  var nw = 66, nh = 66, gap = 108, pad = 14, top = 32;
  var n = steps.length + 1;
  var W = pad * 2 + n * nw + (n - 1) * gap;
  var H = top + nh + 30;
  var cy = top + nh / 2;
  var s = '<svg class="qh-svg qh-flow" viewBox="0 0 ' + W + " " + H + '" role="img">';
  var x = pad;
  s += svgShape("rect", x, top, nw, nh, String(start), "#e8f0ff", "#1d4ed8");
  x += nw;
  for (var i = 0; i < steps.length; i++) {
    var ax1 = x + 6, ax2 = x + gap - 9;
    s += '<line x1="' + ax1 + '" y1="' + cy + '" x2="' + ax2 + '" y2="' + cy + '" stroke="#7c8aa5" stroke-width="2.2"/>';
    s += '<polygon points="' + ax2 + "," + cy + " " + (ax2 - 9) + "," + (cy - 5.5) + " " + (ax2 - 9) + "," + (cy + 5.5) + '" fill="#7c8aa5"/>';
    s += '<text x="' + ((ax1 + ax2) / 2) + '" y="' + (cy - 11) + '" text-anchor="middle" font-family="Arial" font-size="16" font-weight="800" fill="#334155">' + steps[i].op + "</text>";
    x += gap;
    s += svgShape(steps[i].shape, x, top, nw, nh, "?", "#fff7e6", "#b45309");
    x += nw;
  }
  s += "</svg>";
  return s;
}

/* --- Đường gấp khúc 3 đoạn: M - a - N - b - P - c - Q --- */
function svgZigzag(a, b, c) {
  var M = [36, 100], N = [130, 100], P = [186, 44], Q = [258, 92];
  var pts = [M, N, P, Q].map(function (p) { return p[0] + "," + p[1]; }).join(" ");
  var s = '<svg class="qh-svg qh-zig" viewBox="0 0 292 142" role="img">';
  s += '<polyline points="' + pts + '" fill="none" stroke="#2563eb" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>';
  var dots = [[M, "M", 36, 122], [N, "N", 130, 122], [P, "P", 186, 32], [Q, "Q", 266, 96]];
  for (var i = 0; i < dots.length; i++) {
    s += '<circle cx="' + dots[i][0][0] + '" cy="' + dots[i][0][1] + '" r="3.8" fill="#0f172a"/>';
    s += '<text x="' + dots[i][2] + '" y="' + dots[i][3] + '" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#1e293b">' + dots[i][1] + "</text>";
  }
  s += '<text x="83" y="86" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#b45309">' + a + "</text>";
  s += '<text x="146" y="58" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#b45309">' + b + "</text>";
  s += '<text x="228" y="54" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#b45309">' + c + "</text>";
  s += "</svg>";
  return s;
}

/* --- Cân cân bằng: rows = [{left:[...], right:[...]}] --- */
function svgBalItems(cx, cy, labels, color) {
  var n = labels.length, gap = 58, r = 25;
  var sx = cx - (n - 1) * gap / 2, s = "";
  for (var i = 0; i < n; i++) {
    var x = sx + i * gap;
    var fs = labels[i].length > 4 ? 11.5 : 13;
    s += '<circle cx="' + x.toFixed(1) + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" stroke="#3f4a5f" stroke-width="1.8"/>';
    s += '<text x="' + x.toFixed(1) + '" y="' + (cy + 4.4) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="' + fs + '" font-weight="800" fill="#10203c">' + labels[i] + "</text>";
  }
  return s;
}

function svgBalance(rows) {
  var rowH = 120, W = 360, H = rows.length * rowH + 6;
  var s = '<svg class="qh-svg qh-bal" viewBox="0 0 ' + W + " " + H + '" role="img">';
  for (var r = 0; r < rows.length; r++) {
    var y = r * rowH + 42;
    var row = rows[r];
    // thanh cân
    s += '<line x1="70" y1="' + y + '" x2="290" y2="' + y + '" stroke="#475569" stroke-width="3.4" stroke-linecap="round"/>';
    // chân cân
    s += '<polygon points="180,' + y + " 162," + (y + 36) + " 198," + (y + 36) + '" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>';
    s += '<circle cx="180" cy="' + y + '" r="4" fill="#1d4ed8"/>';
    // móc trái
    s += '<line x1="90" y1="' + y + '" x2="90" y2="' + (y + 20) + '" stroke="#94a3b8" stroke-width="2.2"/>';
    s += '<path d="M48 ' + (y + 20) + " L132 " + (y + 20) + " L122 " + (y + 42) + " L58 " + (y + 42) + ' Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/>';
    // móc phải
    s += '<line x1="270" y1="' + y + '" x2="270" y2="' + (y + 20) + '" stroke="#94a3b8" stroke-width="2.2"/>';
    s += '<path d="M228 ' + (y + 20) + " L312 " + (y + 20) + " L302 " + (y + 42) + " L238 " + (y + 42) + ' Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/>';
    // vật
    s += svgBalItems(90, y - 10, row.left, "#fde68a");
    s += svgBalItems(270, y - 10, row.right, "#bbf7d0");
  }
  s += "</svg>";
  return s;
}

/* --- Hình đếm: tam giác có đường từ đỉnh xuống đáy --- */
function svgTri1() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 200 158" role="img">' +
    '<polygon points="100,22 28,130 172,130" fill="#f8fbff" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<line x1="100" y1="22" x2="100" y2="130" stroke="#334155" stroke-width="1.8"/>' +
    '<circle cx="100" cy="130" r="2.8" fill="#334155"/>' +
    '<text x="100" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">A</text>' +
    '<text x="22" y="146" font-size="13" fill="#475569" font-family="Arial">B</text>' +
    '<text x="100" y="146" text-anchor="middle" font-size="13" fill="#475569" font-family="Arial">H</text>' +
    '<text x="178" y="146" text-anchor="end" font-size="13" fill="#475569" font-family="Arial">C</text>' +
    "</svg>";
}

/* --- Hình đếm: tam giác bị 2 đường chia đáy thành 3 --- */
function svgTri2() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 200 158" role="img">' +
    '<polygon points="100,20 18,130 182,130" fill="#f8fbff" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<line x1="100" y1="20" x2="72" y2="130" stroke="#334155" stroke-width="1.7"/>' +
    '<line x1="100" y1="20" x2="128" y2="130" stroke="#334155" stroke-width="1.7"/>' +
    '<circle cx="72" cy="130" r="2.6" fill="#334155"/>' +
    '<circle cx="128" cy="130" r="2.6" fill="#334155"/>' +
    '<text x="100" y="14" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">A</text>' +
    '<text x="12" y="146" font-size="13" fill="#475569" font-family="Arial">B</text>' +
    '<text x="72" y="146" text-anchor="middle" font-size="13" fill="#475569" font-family="Arial">D</text>' +
    '<text x="128" y="146" text-anchor="middle" font-size="13" fill="#475569" font-family="Arial">E</text>' +
    '<text x="188" y="146" text-anchor="end" font-size="13" fill="#475569" font-family="Arial">C</text>' +
    "</svg>";
}

/* --- Hình đếm: hình thang chia dọc (3 tứ giác) --- */
function svgQuad1() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 220 150" role="img">' +
    '<polygon points="46,28 158,28 190,124 14,124" fill="#f8fbff" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<line x1="102" y1="28" x2="102" y2="124" stroke="#334155" stroke-width="1.8"/>' +
    "</svg>";
}

/* --- Hình đếm: hình chữ nhật có 1 đường chéo (2 tam giác) --- */
function svgRect1() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 220 150" role="img">' +
    '<rect x="46" y="30" width="128" height="90" fill="#f8fbff" stroke="#334155" stroke-width="2.4"/>' +
    '<line x1="46" y1="30" x2="174" y2="120" stroke="#334155" stroke-width="1.8"/>' +
    "</svg>";
}

/* --- Hình đếm: hình vuông chia thành 4 (5 hình vuông) --- */
function svgSquares() {
  return '<svg class="qh-svg qh-fig" viewBox="0 0 160 160" role="img">' +
    '<rect x="20" y="20" width="120" height="120" fill="#f8fbff" stroke="#334155" stroke-width="2.6"/>' +
    '<line x1="80" y1="20" x2="80" y2="140" stroke="#334155" stroke-width="1.9"/>' +
    '<line x1="20" y1="80" x2="140" y2="80" stroke="#334155" stroke-width="1.9"/>' +
    "</svg>";
}

/* --- Hình đếm: n điểm trên một đường thẳng --- */
function svgSeg(n) {
  var xs = [], i, s = "";
  var span = 190, start = 20, step = span / (n - 1);
  for (i = 0; i < n; i++) xs.push(start + i * step);
  s += '<svg class="qh-svg qh-fig" viewBox="0 0 230 90" role="img">';
  s += '<line x1="' + (start - 12) + '" y1="48" x2="' + (xs[n - 1] + 12) + '" y2="48" stroke="#334155" stroke-width="2"/>';
  var names = ["A", "B", "C", "D", "E", "F"];
  for (i = 0; i < n; i++) {
    s += '<circle cx="' + xs[i].toFixed(1) + '" cy="48" r="3.2" fill="#1d4ed8"/>';
    s += '<text x="' + xs[i].toFixed(1) + '" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">' + names[i] + "</text>";
  }
  s += "</svg>";
  return s;
}

/* --- Hình: ba điểm thẳng hàng / không thẳng hàng --- */
function svgCollinear(onLine) {
  var s = '<svg class="qh-svg qh-fig" viewBox="0 0 230 120" role="img">';
  if (onLine) {
    s += '<line x1="18" y1="64" x2="212" y2="64" stroke="#334155" stroke-width="2"/>';
    s += '<circle cx="55" cy="64" r="3.6" fill="#1d4ed8"/><circle cx="115" cy="64" r="3.6" fill="#1d4ed8"/><circle cx="175" cy="64" r="3.6" fill="#1d4ed8"/>';
    s += '<text x="55" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">A</text>';
    s += '<text x="115" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">B</text>';
    s += '<text x="175" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">C</text>';
  } else {
    s += '<line x1="18" y1="78" x2="212" y2="78" stroke="#334155" stroke-width="2"/>';
    s += '<circle cx="55" cy="78" r="3.6" fill="#1d4ed8"/><circle cx="115" cy="78" r="3.6" fill="#1d4ed8"/>';
    s += '<circle cx="175" cy="44" r="3.6" fill="#dc2626"/>';
    s += '<line x1="115" y1="78" x2="175" y2="44" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<text x="55" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">A</text>';
    s += '<text x="115" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="Arial">B</text>';
    s += '<text x="175" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626" font-family="Arial">C</text>';
  }
  s += "</svg>";
  return s;
}

/* --- Tờ lịch --- */
function svgCalendar(title, firstWeekday, days) {
  var heads = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  var cw = 38, ch = 24, ox = 8, oy = 30, headH = 20;
  var total = firstWeekday + days;
  var rows = Math.max(1, Math.ceil(total / 7));
  var W = ox * 2 + cw * 7;
  var H = oy + headH + rows * ch + 8;
  var y0 = oy + headH;
  var s = '<svg class="qh-svg qh-cal" viewBox="0 0 ' + W + " " + H + '" role="img">';
  s += '<text x="' + (W / 2) + '" y="19" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#1d4ed8">' + title + "</text>";
  var i, r, c, x, y, tx, ty, idx, rr, cc;
  for (i = 0; i < 7; i++) {
    x = ox + i * cw + cw / 2;
    s += '<text x="' + x + '" y="' + (oy + 14) + '" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="' + (i === 6 ? "#dc2626" : "#475569") + '">' + heads[i] + "</text>";
  }
  s += '<rect x="' + ox + '" y="' + y0 + '" width="' + cw * 7 + '" height="' + rows * ch + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';
  for (r = 0; r <= rows; r++) {
    s += '<line x1="' + ox + '" y1="' + (y0 + r * ch) + '" x2="' + (ox + cw * 7) + '" y2="' + (y0 + r * ch) + '" stroke="#e2e8f0" stroke-width="1"/>';
  }
  for (c = 0; c <= 7; c++) {
    s += '<line x1="' + (ox + c * cw) + '" y1="' + y0 + '" x2="' + (ox + c * cw) + '" y2="' + (y0 + rows * ch) + '" stroke="#e2e8f0" stroke-width="1"/>';
  }
  for (i = 1; i <= days; i++) {
    idx = firstWeekday + i - 1;
    rr = Math.floor(idx / 7);
    cc = idx % 7;
    tx = ox + cc * cw + cw / 2;
    ty = y0 + rr * ch + ch / 2 + 4.2;
    s += '<text x="' + tx + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="' + (cc === 6 ? "#dc2626" : "#1e293b") + '">' + i + "</text>";
  }
  s += "</svg>";
  return s;
}

/* =========================================================
   NGÂN HÀNG CÂU HỎI
   ========================================================= */

var EXAMS = {

  /* ====================== MÔN TOÁN ====================== */
  toan: {
    name: "Toán",
    short: "Toán",
    timeLimit: 45,
    deSo: 1,
    parts: [
      {
        id: "toan-p1",
        title: "PHẦN I. TRẮC NGHIỆM (6 điểm)",
        subtitle: "Khoanh vào chữ cái đặt trước đáp án đúng.",
        points: 6,
        pickGroups: [
          { group: "so", pick: 1 },
          { group: "dayso", pick: 1 },
          { group: "sodieu", pick: 1 },
          { group: "tinh", pick: 1 },
          { group: "dungsai", pick: 1 },
          { group: "dienphep", pick: 1 },
          { group: "daucau", pick: 1 },
          { group: "ten", pick: 1 },
          { group: "demhinh", pick: 1 },
          { group: "zig", pick: 1 },
          { group: "thanghang", pick: 1 },
          { group: "can", pick: 1 },
          { group: "lich", pick: 1 },
          { group: "dv", pick: 1 },
          { group: "dongho", pick: 1 },
          { group: "gio", pick: 1 }
        ],
        questions: [

          /* ---------- Số và cách đếm ---------- */
          { group: "so", q: "Số liền trước của số 50 là:",
            options: ["49", "40", "51", "60"], a: 0,
            exp: "Số đứng ngay bên trước 50 là 49." },

          { group: "so", q: "Số liền sau của số 63 là:",
            options: ["62", "64", "74", "65"], a: 1,
            exp: "Số đứng ngay bên sau 63 là 64." },

          { group: "so", q: "Số tròn chục bé nhất mà có hai chữ số là:",
            options: ["10", "20", "11", "90"], a: 0,
            exp: "Các số tròn chục hai chữ số: 10, 20, 30 … Số bé nhất là 10." },

          { group: "so", q: "Số tròn chục lớn nhất mà có hai chữ số là:",
            options: ["90", "99", "80", "100"], a: 0,
            exp: "Số tròn chục hai chữ số lớn nhất là 90." },

          { group: "so", q: "Chữ số đứng hàng chục của số 48 là:",
            options: ["4", "8", "40", "12"], a: 0,
            exp: "48 = 4 chục + 8 đơn vị, hàng chục là 4." },

          { group: "so", q: "Chữ số đứng hàng đơn vị của số 76 là:",
            options: ["7", "6", "16", "70"], a: 1,
            exp: "76 = 7 chục + 6 đơn vị, hàng đơn vị là 6." },

          { group: "so", q: "Số 58 được tạo thành từ:",
            options: ["5 chục và 8 đơn vị", "8 chục và 5 chục", "5 chục và 5 đơn vị", "8 chục và 5 đơn vị"], a: 0,
            exp: "58 = 5 chục + 8 đơn vị." },

          { group: "so", q: "Sắp xếp các số 21, 34, 58 theo thứ tự từ bé đến lớn:",
            options: ["21, 34, 58", "34, 58, 21", "58, 34, 21", "21, 58, 34"], a: 0,
            exp: "So sánh hàng chục: 2 < 3 < 5 nên thứ tự là 21, 34, 58." },

          { group: "so", q: "Số lớn nhất trong các số 81, 59, 24, 77 là:",
            options: ["81", "77", "59", "24"], a: 0,
            exp: "So sánh hàng chục: 8 > 7 > 5 > 2 nên số lớn nhất là 81." },

          { group: "so", q: "Số bé nhất trong các số 34, 58, 21, 47 là:",
            options: ["21", "34", "47", "58"], a: 0,
            exp: "So sánh hàng chục: 2 < 3 < 4 < 5 nên số bé nhất là 21." },

          { group: "so", q: "Có bao nhiêu số lớn hơn 15 và bé hơn 20?",
            options: ["4", "5", "6", "3"], a: 0,
            exp: "Các số là 16, 17, 18, 19 → có 4 số." },

          { group: "dayso", q: "Điền hai số thích hợp vào chỗ chấm của dãy số: 1; 4; 7; …; 16; 19.",
            options: ["10 và 13", "9 và 12", "11 và 14", "8 và 11"], a: 0,
            exp: "Dãy tăng dần 3: 1, 4, 7, 10, 13, 16, 19 → hai số cần điền là 10 và 13." },

          { group: "dayso", q: "Điền hai số thích hợp vào chỗ chấm của dãy số: 3; 6; 9; …; 18; 21.",
            options: ["12 và 15", "11 và 14", "13 và 16", "10 và 13"], a: 0,
            exp: "Dãy tăng dần 3: 3, 6, 9, 12, 15, 18, 21 → hai số cần điền là 12 và 15." },

          { group: "dayso", q: "Điền hai số thích hợp vào chỗ chấm của dãy số: 2; 5; 8; …; 17; 20.",
            options: ["11 và 14", "10 và 13", "12 và 15", "9 và 12"], a: 0,
            exp: "Dãy tăng dần 3: 2, 5, 8, 11, 14, 17, 20 → hai số cần điền là 11 và 14." },

          { group: "sodieu", q: "Số lớn nhất có hai chữ số mà tổng các chữ số bằng 9 là:",
            options: ["81", "90", "72", "63"], a: 1,
            exp: "Các số có tổng chữ số bằng 9: 18, 27, 36, 45, 54, 63, 72, 81, 90. Số lớn nhất là 90." },

          { group: "sodieu", q: "Tổng của số có hai chữ số giống nhau và số có một chữ số bằng 20. Hai số đó là:",
            options: ["11 và 9", "22 và 8", "11 và 8", "33 và 7"], a: 0,
            exp: "Số hai chữ số giống nhau: 11, 22, 33 … Chỉ 11 + 9 = 20 phù hợp." },

          /* ---------- Phép tính ---------- */
          { group: "tinh", q: "Kết quả của phép tính 34 + 45 là:",
            options: ["79", "69", "89", "78"], a: 0,
            exp: "Đơn vị: 4 + 5 = 9; chục: 3 + 4 = 7 → 79." },

          { group: "tinh", q: "Kết quả của phép tính 68 − 25 là:",
            options: ["43", "33", "53", "44"], a: 0,
            exp: "Đơn vị: 8 − 5 = 3; chục: 6 − 2 = 4 → 43." },

          { group: "tinh", q: "Kết quả của phép tính 27 + 61 là:",
            options: ["88", "78", "87", "98"], a: 0,
            exp: "Đơn vị: 7 + 1 = 8; chục: 2 + 6 = 8 → 88." },

          { group: "tinh", q: "Kết quả của phép tính 89 − 37 là:",
            options: ["52", "42", "53", "62"], a: 0,
            exp: "Đơn vị: 9 − 7 = 2; chục: 8 − 3 = 5 → 52." },

          { group: "tinh", q: "Kết quả của phép tính 28 + 45 là:",
            options: ["73", "63", "72", "83"], a: 0,
            exp: "Đơn vị: 8 + 5 = 13, nhớ 1; chục: 2 + 4 + 1 = 7 → 73." },

          { group: "tinh", q: "Kết quả của phép tính 46 + 38 là:",
            options: ["84", "74", "83", "94"], a: 0,
            exp: "Đơn vị: 6 + 8 = 14, nhớ 1; chục: 4 + 3 + 1 = 8 → 84." },

          { group: "tinh", q: "Kết quả của phép tính 37 + 46 là:",
            options: ["83", "73", "93", "84"], a: 0,
            exp: "Đơn vị: 7 + 6 = 13, nhớ 1; chục: 3 + 4 + 1 = 8 → 83." },

          { group: "tinh", q: "Kết quả của phép tính 52 − 37 là:",
            options: ["15", "25", "13", "23"], a: 0,
            exp: "Đơn vị: 12 − 7 = 5 (mượn 1 chục); chục: 4 − 3 = 1 → 15." },

          { group: "tinh", q: "Kết quả của phép tính 63 − 28 là:",
            options: ["35", "45", "37", "33"], a: 0,
            exp: "Đơn vị: 13 − 8 = 5; chục: 5 − 2 = 3 → 35." },

          { group: "tinh", q: "Kết quả của phép tính 72 − 48 là:",
            options: ["24", "34", "26", "36"], a: 0,
            exp: "Đơn vị: 12 − 8 = 4; chục: 6 − 4 = 2 → 24." },

          { group: "tinh", q: "Kết quả của phép tính 86 − 26 − 17 là:",
            options: ["43", "53", "33", "63"], a: 0,
            exp: "86 − 26 = 60; 60 − 17 = 43." },

          { group: "tinh", q: "Kết quả của phép tính 69 + 9 − 48 là:",
            options: ["30", "40", "20", "50"], a: 0,
            exp: "69 + 9 = 78; 78 − 48 = 30." },

          { group: "tinh", q: "Kết quả của phép tính 45 + 23 + 18 là:",
            options: ["86", "76", "96", "66"], a: 0,
            exp: "45 + 23 = 68; 68 + 18 = 86." },

          { group: "tinh", q: "Kết quả của phép tính 90 − 35 + 27 là:",
            options: ["82", "72", "92", "62"], a: 0,
            exp: "90 − 35 = 55; 55 + 27 = 82." },

          { group: "tinh", q: "Kết quả của phép tính 74 − 32 − 21 là:",
            options: ["21", "31", "11", "41"], a: 0,
            exp: "74 − 32 = 42; 42 − 21 = 21." },

          { group: "tinh", q: "Kết quả của phép tính 58 + 26 + 12 là:",
            options: ["96", "86", "106", "76"], a: 0,
            exp: "58 + 26 = 84; 84 + 12 = 96." },

          { group: "tinh", q: "Kết quả của phép tính 96 − 48 + 17 là:",
            options: ["65", "55", "75", "45"], a: 0,
            exp: "96 − 48 = 48; 48 + 17 = 65." },

          { group: "tinh", q: "Kết quả của phép tính 87 − 39 − 28 là:",
            options: ["20", "30", "10", "40"], a: 0,
            exp: "87 − 39 = 48; 48 − 28 = 20." },

          { group: "tinh", q: "Tính nhanh: 16 + 24 + 27 + 3 = …",
            options: ["70", "60", "80", "90"], a: 0,
            exp: "(16 + 24 = 40) và (27 + 3 = 30) → 40 + 30 = 70." },

          { group: "tinh", q: "Tính nhanh: 34 + 26 + 19 + 11 = …",
            options: ["90", "80", "100", "70"], a: 0,
            exp: "(34 + 26 = 60) và (19 + 11 = 30) → 60 + 30 = 90." },

          { group: "daucau", q: "Dấu thích hợp cần điền vào chỗ chấm: 19 + 15 … 33 là:",
            options: ["<", ">", "=", "Không có"], a: 1,
            exp: "19 + 15 = 34, mà 34 > 33 nên điền dấu >." },

          { group: "daucau", q: "Dấu thích hợp cần điền vào chỗ chấm: 56 − 37 … 19 là:",
            options: ["=", "<", ">", "Không có"], a: 0,
            exp: "56 − 37 = 19 nên điền dấu =." },

          { group: "ten", q: "Trong phép tính 45 + 26 = 71, số 26 được gọi là:",
            options: ["Số hạng", "Tổng", "Hiệu", "Số bị trừ"], a: 0,
            exp: "Trong phép cộng, các số cộng lại gọi là số hạng; kết quả gọi là tổng." },

          { group: "ten", q: "Trong phép tính 100 − 70 = 30, số 30 được gọi là:",
            options: ["Hiệu", "Tổng", "Số hạng", "Số trừ"], a: 0,
            exp: "Kết quả của phép trừ được gọi là hiệu." },

          { group: "ten", q: "Trong phép tính 65 − 27 = 38, số 65 được gọi là:",
            options: ["Số bị trừ", "Số trừ", "Hiệu", "Số hạng"], a: 0,
            exp: "Số đứng trước dấu trừ gọi là số bị trừ." },

          { group: "dienphep", q: "Điền phép tính thích hợp vào chỗ chấm: 45 … 23 = 22.",
            options: ["−", "+", "Không có"], a: 0,
            exp: "45 − 23 = 22 nên điền dấu trừ." },

          { group: "dienphep", q: "Điền phép tính thích hợp vào chỗ chấm: 36 … 18 = 54.",
            options: ["+", "−", "Không có"], a: 0,
            exp: "36 + 18 = 54 nên điền dấu cộng." },

          { group: "dienphep", q: "Điền phép tính thích hợp vào chỗ chấm: 40 … 20 … 6 = 54.",
            options: ["+ rồi −", "− rồi +", "+ rồi +", "− rồi −"], a: 0,
            exp: "40 + 20 − 6 = 54 nên điền dấu + rồi dấu −." },

          { group: "dungsai", q: "Câu nào sau đây ĐÚNG?",
            options: ["68 l − 45 l = 23 l", "70 kg − 28 kg = 52", "8 dm = 800 cm", "Một ngày có 12 giờ"], a: 0,
            exp: "68 l − 45 l = 23 l là đúng. Các câu kia sai: 70 − 28 = 42; 8 dm = 80 cm; một ngày có 24 giờ." },

          { group: "dungsai", q: "Câu nào sau đây SAI?",
            options: ["Tháng 3 có 31 ngày", "8 dm = 80 cm", "Một ngày có 24 giờ", "70 kg − 28 kg = 52 kg"], a: 3,
            exp: "70 kg − 28 kg = 42 kg, không phải 52 kg. Các câu kia đều đúng." },

          /* ---------- Hình học, đếm hình ---------- */
          { group: "demhinh", q: "Hình bên có bao nhiêu hình tam giác?",
            options: ["3", "2", "4", "5"], a: 0,
            svg: svgTri1(),
            exp: "Các tam giác là ABH, AHC và ABC → 3 tam giác." },

          { group: "demhinh", q: "Hình bên có bao nhiêu hình tam giác?",
            options: ["6", "4", "5", "3"], a: 0,
            svg: svgTri2(),
            exp: "Các tam giác: ABD, ADE, AEC, ABE, ADC, ABC → 6 tam giác." },

          { group: "demhinh", q: "Hình bên có bao nhiêu hình tứ giác?",
            options: ["3", "2", "4", "5"], a: 0,
            svg: svgQuad1(),
            exp: "Có 2 hình thang nhỏ và 1 hình thang lớn → 3 tứ giác." },

          { group: "demhinh", q: "Hình bên có bao nhiêu hình tam giác?",
            options: ["2", "1", "3", "4"], a: 0,
            svg: svgRect1(),
            exp: "Đường chéo chia hình chữ nhật thành 2 tam giác." },

          { group: "demhinh", q: "Hình bên có bao nhiêu hình vuông?",
            options: ["5", "4", "6", "3"], a: 0,
            svg: svgSquares(),
            exp: "Có 4 hình vuông nhỏ và 1 hình vuông lớn → 5 hình vuông." },

          { group: "demhinh", q: "Hình bên có bao nhiêu đoạn thẳng?",
            options: ["6", "4", "5", "3"], a: 0,
            svg: svgSeg(4),
            exp: "Các đoạn thẳng: AB, AC, AD, BC, BD, CD → 6 đoạn." },

          { group: "demhinh", q: "Hình bên có bao nhiêu đoạn thẳng?",
            options: ["3", "2", "4", "6"], a: 0,
            svg: svgSeg(3),
            exp: "Các đoạn thẳng: AB, AC, BC → 3 đoạn." },

          { group: "zig", q: "Tính độ dài đường gấp khúc MNPQ trên hình.",
            options: ["9 cm", "8 cm", "10 cm", "7 cm"], a: 0,
            svg: svgZigzag("4cm", "2cm", "3cm"),
            exp: "MN + NP + PQ = 4 + 2 + 3 = 9 cm." },

          { group: "zig", q: "Tính độ dài đường gấp khúc MNPQ trên hình.",
            options: ["12 cm", "11 cm", "13 cm", "10 cm"], a: 0,
            svg: svgZigzag("3cm", "5cm", "4cm"),
            exp: "MN + NP + PQ = 3 + 5 + 4 = 12 cm." },

          { group: "zig", q: "Tính độ dài đường gấp khúc MNPQ trên hình.",
            options: ["14 cm", "13 cm", "15 cm", "12 cm"], a: 0,
            svg: svgZigzag("5cm", "3cm", "6cm"),
            exp: "MN + NP + PQ = 5 + 3 + 6 = 14 cm." },

          { group: "thanghang", q: "Ba điểm A, B, C trên hình có thẳng hàng với nhau không?",
            options: ["Có", "Không", "Chưa rõ", "Chỉ A và B thẳng hàng"], a: 0,
            svg: svgCollinear(true),
            exp: "Cả ba điểm A, B, C nằm cùng trên một đường thẳng → thẳng hàng." },

          { group: "thanghang", q: "Ba điểm A, B, C trên hình có thẳng hàng với nhau không?",
            options: ["Không", "Có", "Chưa rõ", "Cả ba đều thẳng hàng"], a: 0,
            svg: svgCollinear(false),
            exp: "Điểm C không nằm trên đường thẳng đi qua A và B → ba điểm không thẳng hàng." },

          /* ---------- Cân đỗ ---------- */
          { group: "can", q: "Quan sát hai cân cân bằng bên. Con vật nào nặng nhất?",
            options: ["Chó", "Thỏ", "Gà", "Không xác định"], a: 0,
            svg: svgBalance([{ left: ["Thỏ"], right: ["Gà", "Gà"] }, { left: ["Chó"], right: ["Thỏ", "Thỏ"] }]),
            exp: "1 thỏ = 2 gà; 1 chó = 2 thỏ = 4 gà → chó nặng nhất." },

          { group: "can", q: "Quan sát hai cân cân bằng bên. Con thỏ nặng bằng bao nhiêu con gà?",
            options: ["2", "1", "3", "4"], a: 0,
            svg: svgBalance([{ left: ["Thỏ"], right: ["Gà", "Gà"] }, { left: ["Chó"], right: ["Thỏ", "Thỏ"] }]),
            exp: "Cân 1: 1 thỏ cân bằng 2 gà → con thỏ nặng bằng 2 con gà." },

          { group: "can", q: "Quan sát hai cân cân bằng bên. Xếp các con vật theo trình tự từ nhẹ đến nặng:",
            options: ["Gà, Thỏ, Chó", "Chó, Thỏ, Gà", "Gà, Chó, Thỏ", "Thỏ, Gà, Chó"], a: 0,
            svg: svgBalance([{ left: ["Thỏ"], right: ["Gà", "Gà"] }, { left: ["Chó"], right: ["Thỏ", "Thỏ"] }]),
            exp: "Gà nhẹ nhất, thỏ trung bình, chó nặng nhất → Gà, Thỏ, Chó." },

          { group: "can", q: "Quan sát hai cân cân bằng bên. Con chó nặng bằng bao nhiêu con gà?",
            options: ["4", "2", "3", "6"], a: 0,
            svg: svgBalance([{ left: ["Thỏ"], right: ["Gà", "Gà"] }, { left: ["Chó"], right: ["Thỏ", "Thỏ"] }]),
            exp: "1 chó = 2 thỏ; mỗi thỏ = 2 gà nên 1 chó = 4 gà." },

          { group: "can", q: "Quan sát hai cân cân bằng bên. Con chó nặng bằng bao nhiêu con chuột?",
            options: ["6", "3", "4", "2"], a: 0,
            svg: svgBalance([{ left: ["Mèo"], right: ["Chuột", "Chuột", "Chuột"] }, { left: ["Chó"], right: ["Mèo", "Mèo"] }]),
            exp: "1 mèo = 3 chuột; 1 chó = 2 mèo = 6 chuột." },

          { group: "can", q: "Quan sát hai cân cân bằng bên. Con vật nào nhẹ nhất?",
            options: ["Chuột", "Mèo", "Chó", "Không xác định"], a: 0,
            svg: svgBalance([{ left: ["Mèo"], right: ["Chuột", "Chuột", "Chuột"] }, { left: ["Chó"], right: ["Mèo", "Mèo"] }]),
            exp: "Chuột nhẹ nhất, mèo trung bình, chó nặng nhất." },

          /* ---------- Đơn vị đo chiều dài ---------- */
          { group: "dv", q: "1 dm bằng bao nhiêu cm?",
            options: ["10 cm", "100 cm", "1 cm", "20 cm"], a: 0,
            exp: "1 dm = 10 cm." },

          { group: "dv", q: "10 cm bằng bao nhiêu dm?",
            options: ["1 dm", "10 dm", "100 dm", "2 dm"], a: 0,
            exp: "10 cm = 10 ÷ 10 = 1 dm." },

          { group: "dv", q: "5 dm bằng bao nhiêu cm?",
            options: ["50 cm", "5 cm", "15 cm", "500 cm"], a: 0,
            exp: "5 dm = 5 chục = 50 cm." },

          { group: "dv", q: "60 cm bằng bao nhiêu dm?",
            options: ["6 dm", "60 dm", "600 dm", "16 dm"], a: 0,
            exp: "60 cm = 60 ÷ 10 = 6 dm." },

          { group: "dv", q: "70 cm bằng bao nhiêu dm?",
            options: ["7 dm", "70 dm", "17 dm", "700 dm"], a: 0,
            exp: "70 cm = 70 ÷ 10 = 7 dm." },

          { group: "dv", q: "7 dm bằng bao nhiêu cm?",
            options: ["70 cm", "7 cm", "17 cm", "700 cm"], a: 0,
            exp: "7 dm = 7 chục = 70 cm." },

          { group: "dv", q: "90 cm bằng bao nhiêu dm?",
            options: ["9 dm", "90 dm", "900 dm", "19 dm"], a: 0,
            exp: "90 cm = 90 ÷ 10 = 9 dm." },

          { group: "dv", q: "6 dm + 4 cm bằng bao nhiêu cm?",
            options: ["64 cm", "10 cm", "604 cm", "46 cm"], a: 0,
            exp: "6 dm = 60 cm; 60 + 4 = 64 cm." },

          { group: "dv", q: "9 dm − 5 cm bằng bao nhiêu cm?",
            options: ["85 cm", "4 cm", "95 cm", "58 cm"], a: 0,
            exp: "9 dm = 90 cm; 90 − 5 = 85 cm." },

          { group: "dv", q: "8 dm + 3 cm bằng bao nhiêu cm?",
            options: ["83 cm", "11 cm", "803 cm", "38 cm"], a: 0,
            exp: "8 dm = 80 cm; 80 + 3 = 83 cm." },

          { group: "dv", q: "7 dm − 30 cm bằng bao nhiêu cm?",
            options: ["40 cm", "37 cm", "73 cm", "30 cm"], a: 0,
            exp: "7 dm = 70 cm; 70 − 30 = 40 cm." },

          { group: "dv", q: "45 cm + 20 cm bằng bao nhiêu cm?",
            options: ["65 cm", "25 cm", "425 cm", "54 cm"], a: 0,
            exp: "45 + 20 = 65 cm." },

          /* ---------- Đồng hồ và quy đổi giờ ---------- */
          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["3 giờ", "6 giờ", "9 giờ", "12 giờ"], a: 0,
            svg: svgClock(3, 0),
            exp: "Kim giờ trỏ vào 3, kim phút trỏ vào 12 → 3 giờ." },

          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["6 giờ 30 phút", "3 giờ 30 phút", "6 giờ 15 phút", "9 giờ 30 phút"], a: 0,
            svg: svgClock(6, 30),
            exp: "Kim giờ ở giữa 6 và 7, kim phút trỏ vào 6 → 6 giờ 30 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["9 giờ 15 phút", "3 giờ 15 phút", "9 giờ 45 phút", "12 giờ 15 phút"], a: 0,
            svg: svgClock(9, 15),
            exp: "Kim giờ trỏ vào 9, kim phút trỏ vào 3 → 9 giờ 15 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["12 giờ", "6 giờ", "3 giờ", "1 giờ"], a: 0,
            svg: svgClock(12, 0),
            exp: "Cả hai kim đều trỏ vào 12 → 12 giờ." },

          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["4 giờ 5 phút", "4 giờ 50 phút", "5 giờ 4 phút", "4 giờ 25 phút"], a: 0,
            svg: svgClock(4, 5),
            exp: "Kim giờ trỏ vào 4, kim phút trỏ vào 1 → 4 giờ 5 phút." },

          { group: "dongho", q: "Đồng hồ bên chỉ mấy giờ?",
            options: ["10 giờ 45 phút", "9 giờ 45 phút", "10 giờ 15 phút", "3 giờ 45 phút"], a: 0,
            svg: svgClock(10, 45),
            exp: "Kim phút trỏ vào 9 → 45 phút; kim giờ sát 11 → 10 giờ 45 phút." },

          { group: "gio", q: "13 giờ hay được gọi là:",
            options: ["1 giờ chiều", "3 giờ chiều", "1 giờ sáng", "13 giờ sáng"], a: 0,
            exp: "13 giờ = 12 + 1 → 1 giờ chiều." },

          { group: "gio", q: "15 giờ hay được gọi là:",
            options: ["3 giờ chiều", "5 giờ chiều", "3 giờ sáng", "15 giờ chiều"], a: 0,
            exp: "15 giờ = 12 + 3 → 3 giờ chiều." },

          { group: "gio", q: "22 giờ hay được gọi là:",
            options: ["10 giờ tối", "2 giờ tối", "10 giờ sáng", "22 giờ tối"], a: 0,
            exp: "22 giờ = 12 + 10 → 10 giờ tối." },

          { group: "gio", q: "16 giờ hay được gọi là:",
            options: ["4 giờ chiều", "6 giờ chiều", "4 giờ sáng", "16 giờ chiều"], a: 0,
            exp: "16 giờ = 12 + 4 → 4 giờ chiều." },

          { group: "gio", q: "4 giờ chiều viết theo kiểu 24 giờ là:",
            options: ["16 giờ", "4 giờ", "14 giờ", "18 giờ"], a: 0,
            exp: "4 giờ chiều = 12 + 4 = 16 giờ." },

          { group: "gio", q: "10 giờ tối viết theo kiểu 24 giờ là:",
            options: ["22 giờ", "10 giờ", "20 giờ", "24 giờ"], a: 0,
            exp: "10 giờ tối = 12 + 10 = 22 giờ." },

          { group: "gio", q: "7 giờ sáng viết theo kiểu 24 giờ là:",
            options: ["7 giờ", "19 giờ", "17 giờ", "5 giờ"], a: 0,
            exp: "Buổi sáng giữ nguyên số giờ → 7 giờ." },

          { group: "gio", q: "2 giờ chiều viết theo kiểu 24 giờ là:",
            options: ["14 giờ", "2 giờ", "12 giờ", "16 giờ"], a: 0,
            exp: "2 giờ chiều = 12 + 2 = 14 giờ." },

          { group: "gio", q: "11 giờ đêm viết theo kiểu 24 giờ là:",
            options: ["23 giờ", "11 giờ", "21 giờ", "13 giờ"], a: 0,
            exp: "11 giờ đêm = 12 + 11 = 23 giờ." },

          { group: "gio", q: "9 giờ tối viết theo kiểu 24 giờ là:",
            options: ["21 giờ", "9 giờ", "19 giờ", "20 giờ"], a: 0,
            exp: "9 giờ tối = 12 + 9 = 21 giờ." },

          /* ---------- Tờ lịch ---------- */
          { group: "lich", q: "Xem tờ lịch bên. Tháng 12 có bao nhiêu ngày?",
            options: ["31", "30", "29", "28"], a: 0,
            svg: svgCalendar("THÁNG 12", 3, 31),
            exp: "Đếm trên tờ lịch: tháng 12 có 31 ngày." },

          { group: "lich", q: "Xem tờ lịch bên. Ngày đầu tiên của tháng 12 là thứ mấy?",
            options: ["Thứ năm", "Thứ hai", "Thứ bảy", "Chủ nhật"], a: 0,
            svg: svgCalendar("THÁNG 12", 3, 31),
            exp: "Ngày 1 nằm trong cột Thứ năm." },

          { group: "lich", q: "Xem tờ lịch bên. Tháng 2 có bao nhiêu ngày?",
            options: ["28", "29", "30", "31"], a: 0,
            svg: svgCalendar("THÁNG 2", 1, 28),
            exp: "Đếm trên tờ lịch: tháng 2 có 28 ngày." },

          { group: "lich", q: "Xem tờ lịch bên. Ngày 1 tháng 4 là thứ mấy?",
            options: ["Thứ sáu", "Thứ hai", "Thứ bảy", "Chủ nhật"], a: 0,
            svg: svgCalendar("THÁNG 4", 4, 30),
            exp: "Ngày 1 nằm trong cột Thứ sáu." }
        ]
      },

      {
        id: "toan-p2",
        title: "PHẦN II. TỰ LUẬN (4 điểm)",
        subtitle: "Đặt tính rồi tính. Viết đáp án vào ô trống.",
        points: 4,
        pickGroups: [
          { group: "2so", pick: 1 },
          { group: "3so", pick: 1 },
          { group: "nhanh", pick: 1 },
          { group: "dv", pick: 1 },
          { group: "sonho", pick: 2 },
          { group: "baitoan", pick: 1 },
          { group: "tuoi", pick: 1 }
        ],
        questions: [
          /* ---------- Cộng, trừ 2 số ---------- */
          { group: "2so", q: "Tính: 45 + 23 = …",
            type: "number", a: 68,
            exp: "45 + 23 = 68." },

          { group: "2so", q: "Tính: 76 − 34 = …",
            type: "number", a: 42,
            exp: "76 − 34 = 42." },

          { group: "2so", q: "Tính: 39 + 47 = …",
            type: "number", a: 86,
            exp: "Đơn vị: 9 + 7 = 16, nhớ 1; chục: 3 + 4 + 1 = 8 → 86." },

          { group: "2so", q: "Tính: 84 − 29 = …",
            type: "number", a: 55,
            exp: "Đơn vị: 14 − 9 = 5; chục: 7 − 2 = 5 → 55." },

          { group: "2so", q: "Tính: 58 + 16 = …",
            type: "number", a: 74,
            exp: "Đơn vị: 8 + 6 = 14, nhớ 1; chục: 5 + 1 + 1 = 7 → 74." },

          { group: "2so", q: "Tính: 70 − 45 = …",
            type: "number", a: 25,
            exp: "Đơn vị: 10 − 5 = 5; chục: 6 − 4 = 2 → 25." },

          /* ---------- Cộng, trừ 3 số ---------- */
          { group: "3so", q: "Tính: 86 − 26 − 17 = …",
            type: "number", a: 43,
            exp: "86 − 26 = 60; 60 − 17 = 43." },

          { group: "3so", q: "Tính: 69 + 9 − 48 = …",
            type: "number", a: 30,
            exp: "69 + 9 = 78; 78 − 48 = 30." },

          { group: "3so", q: "Tính: 45 + 23 + 18 = …",
            type: "number", a: 86,
            exp: "45 + 23 = 68; 68 + 18 = 86." },

          { group: "3so", q: "Tính: 78 − 25 − 13 = …",
            type: "number", a: 40,
            exp: "78 − 25 = 53; 53 − 13 = 40." },

          { group: "3so", q: "Tính: 36 + 24 − 15 = …",
            type: "number", a: 45,
            exp: "36 + 24 = 60; 60 − 15 = 45." },

          { group: "3so", q: "Tính: 90 − 35 + 27 = …",
            type: "number", a: 82,
            exp: "90 − 35 = 55; 55 + 27 = 82." },

          { group: "3so", q: "Tính: 54 + 26 + 15 = …",
            type: "number", a: 95,
            exp: "54 + 26 = 80; 80 + 15 = 95." },

          { group: "3so", q: "Tính: 85 − 30 − 25 = …",
            type: "number", a: 30,
            exp: "85 − 30 = 55; 55 − 25 = 30." },

          { group: "3so", q: "Tính: 27 + 38 + 16 = …",
            type: "number", a: 81,
            exp: "27 + 38 = 65; 65 + 16 = 81." },

          { group: "3so", q: "Tính: 92 − 45 − 18 = …",
            type: "number", a: 29,
            exp: "92 − 45 = 47; 47 − 18 = 29." },

          { group: "3so", q: "Tính: 64 + 18 − 27 = …",
            type: "number", a: 55,
            exp: "64 + 18 = 82; 82 − 27 = 55." },

          { group: "3so", q: "Tính: 75 − 38 + 24 = …",
            type: "number", a: 61,
            exp: "75 − 38 = 37; 37 + 24 = 61." },

          /* ---------- Tính nhanh ---------- */
          { group: "nhanh", q: "Tính nhanh: 17 + 23 + 14 + 6 = …",
            type: "number", a: 60,
            exp: "(17 + 23 = 40); (14 + 6 = 20) → 40 + 20 = 60." },

          { group: "nhanh", q: "Tính nhanh: 32 + 18 + 26 + 4 = …",
            type: "number", a: 80,
            exp: "(32 + 18 = 50); (26 + 4 = 30) → 50 + 30 = 80." },

          { group: "nhanh", q: "Tính nhanh: 45 + 15 + 19 + 11 = …",
            type: "number", a: 90,
            exp: "(45 + 15 = 60); (19 + 11 = 30) → 60 + 30 = 90." },

          { group: "nhanh", q: "Tính nhanh: 23 + 27 + 15 + 5 = …",
            type: "number", a: 70,
            exp: "(23 + 27 = 50); (15 + 5 = 20) → 50 + 20 = 70." },

          { group: "nhanh", q: "Tính nhanh: 19 + 31 + 25 + 15 = …",
            type: "number", a: 90,
            exp: "(19 + 31 = 50); (25 + 15 = 40) → 50 + 40 = 90." },

          { group: "nhanh", q: "Tính nhanh: 28 + 12 + 13 + 7 = …",
            type: "number", a: 60,
            exp: "(28 + 12 = 40); (13 + 7 = 20) → 40 + 20 = 60." },

          { group: "nhanh", q: "Tính nhanh: 42 + 18 + 6 − 7 + 14 − 3 = …",
            type: "number", a: 70,
            exp: "(42 + 18 = 60); (6 + 14 = 20); (7 + 3 = 10) → 60 + 20 − 10 = 70." },

          { group: "nhanh", q: "Tính nhanh: 35 + 15 + 9 − 6 + 11 − 4 = …",
            type: "number", a: 60,
            exp: "(35 + 15 = 50); (9 + 11 = 20); (6 + 4 = 10) → 50 + 20 − 10 = 60." },

          /* ---------- Đơn vị đo chiều dài ---------- */
          { group: "dv", q: "Tính: 5 dm + 7 cm = … cm",
            type: "number", a: 57,
            exp: "5 dm = 50 cm; 50 + 7 = 57 cm." },

          { group: "dv", q: "Tính: 4 dm + 6 cm = … cm",
            type: "number", a: 46,
            exp: "4 dm = 40 cm; 40 + 6 = 46 cm." },

          { group: "dv", q: "Tính: 8 dm − 7 cm = … cm",
            type: "number", a: 73,
            exp: "8 dm = 80 cm; 80 − 7 = 73 cm." },

          { group: "dv", q: "Tính: 6 dm + 9 cm = … cm",
            type: "number", a: 69,
            exp: "6 dm = 60 cm; 60 + 9 = 69 cm." },

          { group: "dv", q: "Tính: 9 dm − 40 cm = … cm",
            type: "number", a: 50,
            exp: "9 dm = 90 cm; 90 − 40 = 50 cm." },

          { group: "dv", q: "Tính: 3 dm − 15 cm = … cm",
            type: "number", a: 15,
            exp: "3 dm = 30 cm; 30 − 15 = 15 cm." },

          { group: "dv", q: "Tính: 57 cm + 28 cm = … cm",
            type: "number", a: 85,
            exp: "57 + 28 = 85 cm." },

          { group: "dv", q: "Tính: 84 cm − 36 cm = … cm",
            type: "number", a: 48,
            exp: "84 − 36 = 48 cm." },

          { group: "dv", q: "Tính: 9 dm − 4 dm = … dm",
            type: "number", a: 5,
            exp: "9 − 4 = 5 dm." },

          { group: "dv", q: "Tính: 46 cm + 27 cm = … cm",
            type: "number", a: 73,
            exp: "46 + 27 = 73 cm." },

          { group: "dv", q: "Tính: 63 cm − 29 cm = … cm",
            type: "number", a: 34,
            exp: "63 − 29 = 34 cm." },

          { group: "dv", q: "Tính: 5 dm + 30 cm = … cm",
            type: "number", a: 80,
            exp: "5 dm = 50 cm; 50 + 30 = 80 cm." },

          { group: "dv", q: "Tính: 8 dm + 6 cm = … cm",
            type: "number", a: 86,
            exp: "8 dm = 80 cm; 80 + 6 = 86 cm." },

          { group: "dv", q: "Tính: 7 dm − 35 cm = … cm",
            type: "number", a: 35,
            exp: "7 dm = 70 cm; 70 − 35 = 35 cm." },

          /* ---------- Sơ đồ số (điền số vào hình) ---------- */
          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [76, 72],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(71, [{ op: "+ 5", shape: "triangle" }, { op: "− 4", shape: "circle" }]),
            exp: "71 + 5 = 76; 76 − 4 = 72." },

          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [71, 54],
            labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(48, [{ op: "+ 23", shape: "rect" }, { op: "− 17", shape: "circle" }]),
            exp: "48 + 23 = 71; 71 − 17 = 54." },

          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [56, 72],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(85, [{ op: "− 29", shape: "triangle" }, { op: "+ 16", shape: "circle" }]),
            exp: "85 − 29 = 56; 56 + 16 = 72." },

          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [83, 55],
            labels: ["hình tròn", "hình vuông"],
            svg: svgFlow(36, [{ op: "+ 47", shape: "circle" }, { op: "− 28", shape: "rect" }]),
            exp: "36 + 47 = 83; 83 − 28 = 55." },

          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [81, 46],
            labels: ["hình tam giác", "hình tròn"],
            svg: svgFlow(62, [{ op: "+ 19", shape: "triangle" }, { op: "− 35", shape: "circle" }]),
            exp: "62 + 19 = 81; 81 − 35 = 46." },

          { group: "sonho",
            q: "Điền các số thích hợp vào các hình:",
            type: "multi",
            answers: [45, 72],
            labels: ["hình vuông", "hình tròn"],
            svg: svgFlow(90, [{ op: "− 45", shape: "rect" }, { op: "+ 27", shape: "circle" }]),
            exp: "90 − 45 = 45; 45 + 27 = 72." },

          /* ---------- Bài toán ---------- */
          { group: "baitoan", q: "43 − ? = 28. Số cần điền vào chỗ trống là:",
            type: "number", a: 15,
            exp: "43 − 28 = 15 nên số cần điền là 15." },

          { group: "baitoan", q: "? + 37 = 90. Số cần điền vào chỗ trống là:",
            type: "number", a: 53,
            exp: "90 − 37 = 53 nên số cần điền là 53." },

          { group: "baitoan", q: "An có 35 viên bi, Bình có 48 viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?",
            type: "number", a: 83,
            exp: "35 + 48 = 83 viên bi." },

          { group: "baitoan", q: "Một cửa hàng có 75 quyển vở, đã bán được 38 quyển. Hỏi còn lại bao nhiêu quyển vở?",
            type: "number", a: 37,
            exp: "75 − 38 = 37 quyển vở." },

          { group: "baitoan", q: "Mẹ Lan hái được 52 quả cam, gia đình ăn đi 19 quả. Hỏi còn lại bao nhiêu quả cam?",
            type: "number", a: 33,
            exp: "52 − 19 = 33 quả cam." },

          { group: "baitoan", q: "Sóc đã leo lên 27 bậc thang, cần leo thêm 18 bậc nữa thì vào nhà. Hỏi cầu thang có tất cả bao nhiêu bậc?",
            type: "number", a: 45,
            exp: "27 + 18 = 45 bậc thang." },

          { group: "baitoan", q: "Mẹ mua 30 quả táo, bố mua thêm 24 quả nữa. Hỏi gia đình có tất cả bao nhiêu quả táo?",
            type: "number", a: 54,
            exp: "30 + 24 = 54 quả táo." },

          { group: "baitoan", q: "Sóc Nâu nhặt được 9 hạt dẻ. Mẹ cho thêm 8 hạt nữa. Hỏi Sóc Nâu có tất cả bao nhiêu hạt dẻ?",
            type: "number", a: 17,
            exp: "9 + 8 = 17 hạt dẻ." },

          { group: "tuoi", q: "Bác Hồng năm nay 48 tuổi. Cô Hoa kém bác 14 tuổi. Hỏi năm nay cô Hoa bao nhiêu tuổi?",
            type: "number", a: 34,
            exp: "48 − 14 = 34 tuổi." },

          { group: "tuoi", q: "Mẹ năm nay 36 tuổi, con 8 tuổi. Hỏi mẹ lớn hơn con bao nhiêu tuổi?",
            type: "number", a: 28,
            exp: "36 − 8 = 28 tuổi." },

          { group: "tuoi", q: "Bạn An năm nay 7 tuổi. Hỏi 3 năm nữa bạn bao nhiêu tuổi?",
            type: "number", a: 10,
            exp: "7 + 3 = 10 tuổi." }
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
        id: "tv-p1",
        title: "PHẦN I. ĐỌC HIỂU (6 điểm)",
        subtitle: "Đọc kỹ đoạn văn rồi chọn đáp án đúng.",
        points: 6,
        questions: [
          {
            group: "tv-bai1",
            passageTitle: "Buổi sáng ở sân trường",
            passage: "Buổi sáng thứ hai, sân trường em rộn ràng tiếng nói cười. Những hàng cây bàng tỏa bóng mát. Trên cành, mấy chú chim sâu chuyền từ lá này sang lá khác. Các bạn học sinh vui vẻ xếp hàng ngay ngắn trước lớp. Bạn Minh nhặt chiếc lá khô bỏ vào thùng rác. Cô giáo mỉm cười khen Minh giữ gìn trường học sạch đẹp.",
            q: "Sân trường rộn ràng tiếng cười vào lúc nào?",
            options: ["Buổi tối", "Buổi chiều", "Buổi sáng", "Nửa đêm"], a: 2,
            exp: "Bài viết mở đầu: “Buổi sáng thứ hai, sân trường em rộn ràng tiếng nói cười.”"
          },
          {
            group: "tv-bai1",
            q: "Những hàng cây nào tỏa bóng mát trên sân trường?",
            options: ["Cây bàng", "Cây dừa", "Cây mít", "Cây sồi"], a: 0,
            exp: "Trong bài có câu: “Những hàng cây bàng tỏa bóng mát.”"
          },
          {
            group: "tv-bai1",
            q: "Mấy chú chim trên cành đang làm gì?",
            options: ["Bay ra xa", "Chuyền từ lá này sang lá khác", "Đang ngủ", "Đang tắm nắng"], a: 1,
            exp: "Trong bài có câu: “mấy chú chim sâu chuyền từ lá này sang lá khác.”"
          },
          {
            group: "tv-bai1",
            q: "Bạn Minh nhặt chiếc gì bỏ vào thùng rác?",
            options: ["Lá khô", "Bao giấy", "Vỏ kẹo", "Cành cây"], a: 0,
            exp: "Trong bài có câu: “Bạn Minh nhặt chiếc lá khô bỏ vào thùng rác.”"
          },
          {
            group: "tv-bai1",
            q: "Cô giáo khen bạn Minh vì điều gì?",
            options: ["Minh đi học sớm", "Minh giữ gìn trường học sạch đẹp", "Minh hát hay", "Minh vẽ tranh đẹp"], a: 1,
            exp: "Trong bài có câu: “Cô giáo mỉm cười khen Minh giữ gìn trường học sạch đẹp.”"
          },

          {
            group: "tv-bai2",
            passageTitle: "Ngày hội sách",
            passage: "Thứ sáu hàng tuần, trường em tổ chức ngày hội sách. Sân trường đầy bóng cờ nhiều màu. Mỗi lớp mang đến một bàn sách nhỏ. Các bạn chọn đọc truyện về những bạn thân thiết. Hòa thích sách về các loài hoa, Bình thích sách khám phá vũ trụ. Cuối buổi, các bạn đổi sách và chia sẻ cảm nhận.",
            q: "Ngày hội sách diễn ra vào thứ mấy?",
            options: ["Thứ hai", "Thứ ba", "Thứ sáu", "Chủ nhật"], a: 2,
            exp: "Trong bài có câu: “Thứ sáu hàng tuần, trường em tổ chức ngày hội sách.”"
          },
          {
            group: "tv-bai2",
            q: "Mỗi lớp mang đến một cái gì?",
            options: ["Bàn sách nhỏ", "Máy tính", "Ghế xếp", "Quạt điện"], a: 0,
            exp: "Trong bài có câu: “Mỗi lớp mang đến một bàn sách nhỏ.”"
          },
          {
            group: "tv-bai2",
            q: "Bạn Hòa thích đọc sách về chủ đề nào?",
            options: ["Các loài hoa", "Khám phá vũ trụ", "Truyện cười", "Thơ ca"], a: 0,
            exp: "Trong bài có câu: “Hòa thích sách về các loài hoa.”"
          },
          {
            group: "tv-bai2",
            q: "Ai thích đọc sách khám phá vũ trụ?",
            options: ["Hòa", "Bình", "Minh", "Lan"], a: 1,
            exp: "Trong bài có câu: “Bình thích sách khám phá vũ trụ.”"
          },
          {
            group: "tv-bai2",
            q: "Cuối buổi hội sách, các em làm gì?",
            options: ["Đổi sách và chia sẻ cảm nhận", "Đi thi đua chạy", "Về nhà ăn trưa", "Dọn dẹp lớp học"], a: 0,
            exp: "Trong bài có câu: “Cuối buổi, các bạn đổi sách và chia sẻ cảm nhận.”"
          }
        ]
      },

      {
        id: "tv-p2",
        title: "PHẦN II. LUYỆN TỪ VÀ CHÍNH TẢ (4 điểm)",
        subtitle: "Chọn đáp án đúng nhất.",
        points: 4,
        pickGroups: [
          { group: "tv-loai", pick: 4 },
          { group: "tv-chinh", pick: 3 },
          { group: "tv-dau", pick: 3 },
          { group: "tv-xacdinh", pick: 2 },
          { group: "tv-timtu", pick: 2 }
        ],
        questions: [
          /* ---------- Phân loại từ ---------- */
          { group: "tv-loai", q: "Từ nào dưới đây chỉ sự vật, hiện tượng?",
            options: ["Nhảy", "Bàn", "Xanh", "Nhanh"], a: 1,
            exp: "“Bàn” là từ chỉ sự vật; “nhảy” chỉ hoạt động; “xanh, nhanh” chỉ đặc điểm." },

          { group: "tv-loai", q: "Từ nào dưới đây chỉ hoạt động?",
            options: ["Ghế", "To", "Chạy", "Sách"], a: 2,
            exp: "“Chạy” là từ chỉ hoạt động." },

          { group: "tv-loai", q: "Từ nào dưới đây chỉ đặc điểm?",
            options: ["Đẹp", "Ăn", "Người", "Nhà"], a: 0,
            exp: "“Đẹp” là từ chỉ đặc điểm." },

          { group: "tv-loai", q: "Tìm từ chỉ con người trong các từ sau:",
            options: ["Bàn", "Nông dân", "Nhạc", "Cao"], a: 1,
            exp: "“Nông dân” là từ chỉ con người." },

          { group: "tv-loai", q: "Nhóm từ nào sau đây đều chỉ hoạt động?",
            options: ["Bàn, ghế, sách", "Chạy, nhảy, đọc", "Xanh, đỏ, to", "Mẹ, bố, con"], a: 1,
            exp: "Nhóm “chạy, nhảy, đọc” đều là từ chỉ hoạt động." },

          { group: "tv-loai", q: "Các từ “hẹp, to, xanh” thuộc nhóm từ nào?",
            options: ["Từ chỉ đặc điểm", "Từ chỉ sự vật", "Từ chỉ hoạt động", "Từ chỉ người"], a: 0,
            exp: "“Hẹp, to, xanh” là từ chỉ đặc điểm." },

          { group: "tv-loai", q: "Các từ “núi, sông, cây” thuộc nhóm từ nào?",
            options: ["Từ chỉ sự vật", "Từ chỉ hoạt động", "Từ chỉ đặc điểm", "Từ chỉ người"], a: 0,
            exp: "“Núi, sông, cây” là từ chỉ sự vật, hiện tượng." },

          /* ---------- Chính tả ---------- */
          { group: "tv-chinh", q: "Câu nào sau đây viết đúng chính tả?",
            options: ["em đi học", "Em Đi Học", "Em đi học.", "Em đi hoc"], a: 2,
            exp: "Câu viết đúng: “Em đi học.” (viết hoa đầu câu và có dấu chấm cuối câu)." },

          { group: "tv-chinh", q: "Từ nào sau đây viết đúng chính tả?",
            options: ["Chim bói cá", "Chim bời cá", "Chim bôi cá", "Chim bới cá"], a: 0,
            exp: "Đúng là “chim bói cá”." },

          { group: "tv-chinh", q: "Chọn âm còn thiếu để điền vào chỗ trống: “…ắn” (trái nghĩa với “dài”).",
            options: ["ng", "g", "n", "gh"], a: 0,
            exp: "Điền “ng” ta được chữ “ngắn”." },

          { group: "tv-chinh", q: "Chọn chữ còn thiếu để điền vào chỗ trống: “…ít” (tiếng phanh xe kêu).",
            options: ["c", "k", "g", "q"], a: 1,
            exp: "Điền “k” ta được chữ “kít”." },

          { group: "tv-chinh", q: "Từ nào sau đây viết đúng chính tả?",
            options: ["Cô giáo", "Cô giao", "Cô gáo", "Cô dáo"], a: 0,
            exp: "Đúng là “cô giáo”." },

          /* ---------- Dấu câu ---------- */
          { group: "tv-dau", q: "Dấu câu thích hợp để đặt vào chỗ chấm: “Bạn có thích đọc sách không…” là:",
            options: ["?", ".", "!", ","], a: 0,
            exp: "Câu nói có chữ “không” đặt ở cuối là câu hỏi nên dùng dấu chấm hỏi." },

          { group: "tv-dau", q: "Dấu câu thích hợp để đặt vào chỗ chấm: “Trời hôm nay rất đẹp…” là:",
            options: [".", "?", "!", "…"], a: 0,
            exp: "Câu không phải câu hỏi, không phải câu cảm thán nên dùng dấu chấm." },

          { group: "tv-dau", q: "Dấu câu thích hợp để đặt vào chỗ chấm: “Anh ơi, ra sau lớp đi…” là:",
            options: ["!", "?", ".", "…"], a: 0,
            exp: "Câu mệnh lệnh, mời gọi nên dùng dấu chấm than." },

          /* ---------- Xác định câu nêu đặc điểm / hoạt động ---------- */
          { group: "tv-xacdinh", q: "Câu “Người học trò liền mở bẫy cứu hổ” là câu nêu điều gì?",
            options: ["Hoạt động", "Đặc điểm", "Sự vật", "Không phải câu"], a: 0,
            exp: "Câu nói về việc người học trò làm (mở bẫy cứu hổ) → nêu hoạt động." },

          { group: "tv-xacdinh", q: "Câu “Anh ấy cao lớn, gương mặt phẫn nộ” là câu nêu điều gì?",
            options: ["Đặc điểm", "Hoạt động", "Sự vật", "Không phải câu"], a: 0,
            exp: "Câu nói về nét ngoài hình dáng của người đó → nêu đặc điểm." },

          { group: "tv-xacdinh", q: "Câu “Bé Lan chăm sóc chú mèo nhỏ” là câu nêu điều gì?",
            options: ["Hoạt động", "Đặc điểm", "Sự vật", "Không phải câu"], a: 0,
            exp: "Câu nói về việc Bé Lan làm (chăm sóc mèo) → nêu hoạt động." },

          { group: "tv-xacdinh", q: "Câu “Cái bẫy rất hẹp và cũ kỹ” là câu nêu điều gì?",
            options: ["Đặc điểm", "Hoạt động", "Sự vật", "Không phải câu"], a: 0,
            exp: "Câu nói về tính chất của cái bẫy → nêu đặc điểm." },

          /* ---------- Tìm từ trong câu ---------- */
          { group: "tv-timtu", q: "Tìm từ chỉ người trong câu “Bé Lan chăm sóc chú mèo nhỏ”:",
            options: ["Lan", "chăm sóc", "mèo", "nhỏ"], a: 0,
            exp: "“Lan” là từ chỉ người; “chăm sóc” chỉ hoạt động; “nhỏ” chỉ đặc điểm." },

          { group: "tv-timtu", q: "Tìm từ chỉ hoạt động trong câu “Bé Lan chăm sóc chú mèo nhỏ”:",
            options: ["chăm sóc", "Lan", "mèo", "nhỏ"], a: 0,
            exp: "“Chăm sóc” là từ chỉ hoạt động." },

          { group: "tv-timtu", q: "Tìm từ chỉ đặc điểm trong câu “Bé Lan chăm sóc chú mèo nhỏ”:",
            options: ["nhỏ", "Lan", "chăm sóc", "mèo"], a: 0,
            exp: "“Nhỏ” là từ chỉ đặc điểm." },

          { group: "tv-timtu", q: "Tìm từ chỉ sự vật trong câu “Các bạn chơi bóng trên sân trường”:",
            options: ["bóng", "chơi", "chơi bóng", "trên"], a: 0,
            exp: "“Bóng” là từ chỉ sự vật; “chơi” chỉ hoạt động." }
        ]
      }
    ]
  }
};

/* Gắn đoạn văn cho mọi câu cùng nhóm, để đoạn văn luôn hiện
   trước câu hỏi dù thứ tự câu bị xáo trộn (chỉ cần khai báo ở 1 câu) */
Object.keys(EXAMS).forEach(function (k) {
  EXAMS[k].parts.forEach(function (part) {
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
Object.keys(EXAMS).forEach(function (k) {
  EXAMS[k].deSo = Math.floor(Math.random() * 20) + 1;
});