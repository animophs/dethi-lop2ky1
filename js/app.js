/* =========================================================
   ỨNG DỤNG THI THỬ – Toán & Tiếng Việt lớp 2
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- Tiện ích ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normKeep(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[.,!?;:]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function normLoose(s) {
    return normKeep(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  var OPT_KEYS = ["A", "B", "C", "D", "E"];

  /* ---------------- Trạng thái ---------------- */
  var state = {
    name: "",
    subject: "toan",
    bank: "trenlop",
    exam: null,        // { subjectKey, deSo, timeLimit, parts:[{...questions:[]}] }
    answers: {},       // qid -> answer (index cho mcq, string cho number/text)
    startedAt: 0,
    remaining: 0,
    timerId: null,
    graded: false
  };

  /* ---------------- Xây dựng đề ---------------- */
  function prepareQuestion(raw, uid) {
    var item = {
      id: uid,
      type: raw.type || "mcq",
      text: raw.q,
      group: raw.group || null,
      passage: raw.passage || null,
      passageTitle: raw.passageTitle || null,
      exp: raw.exp || "",
      points: raw._points || 1,
      options: null,
      answer: null,
      accepted: raw.accepted || null,
      answers: raw.answers || null,
      labels: raw.labels || null,
      svg: raw.svg || null
    };

    if (item.type === "mcq") {
      var idx = raw.options.map(function (_, i) { return i; });
      shuffle(idx);
      item.options = idx.map(function (i) { return raw.options[i]; });
      item.answer = idx.indexOf(raw.a);
    } else if (item.type === "number") {
      item.answer = raw.a;
    }
    return item;
  }

  function buildPart(part) {
    // Gom theo nhóm (để giữ đoạn văn đi cùng câu hỏi)
    var groups = {};
    var order = [];
    part.questions.forEach(function (q) {
      var gid = q.group || "_";
      if (!groups[gid]) { groups[gid] = []; order.push(gid); }
      groups[gid].push(q);
    });

    var chosen = [];

    if (part.pickGroups) {
      // Lấy mẫu theo từng nhóm -> đảm bảo có đủ mọi dạng bài
      part.pickGroups.forEach(function (cfg) {
        var list = shuffle((groups[cfg.group] || []).slice());
        chosen = chosen.concat(list.slice(0, cfg.pick));
      });
      // Những nhóm không khai báo thì lấy hết
      order.forEach(function (gid) {
        var declared = part.pickGroups.some(function (c) { return c.group === gid; });
        if (!declared) chosen = chosen.concat(shuffle(groups[gid].slice()));
      });
    } else {
      // Lấy ngẫu nhiên một số bài đọc (nếu phần đề có khai báo pickPassages)
      if (part.pickPassages) order = shuffle(order.slice()).slice(0, part.pickPassages);
      order.forEach(function (gid) {
        var list = shuffle(groups[gid].slice());
        if (part.perPassage) list = list.slice(0, part.perPassage);
        // Chỉ lấy mẫu khi phần đề có MỘT nhóm duy nhất (không có đoạn văn)
        if (part.pick && order.length === 1) list = list.slice(0, part.pick);
        chosen = chosen.concat(list);
      });
    }

    var per = chosen.length ? part.points / chosen.length : 0;
    return chosen.map(function (q) {
      q._points = per;
      return q;
    });
  }

  var EXAM_BANK_LABELS = { morong: "Mở rộng", trenlop: "Ôn tập trên lớp" };

  function getBank(bankKey) {
    return bankKey === "trenlop" ? EXAMS_TRENLOP : EXAMS;
  }

  function buildExam(bankKey, subjectKey) {
    var cfg = getBank(bankKey)[subjectKey];
    var counter = 0;
    var parts = cfg.parts.map(function (part) {
      return {
        id: part.id,
        title: part.title,
        subtitle: part.subtitle,
        points: part.points,
        questions: buildPart(part).map(function (q) {
          counter += 1;
          return prepareQuestion(q, "q" + counter);
        })
      };
    });

    var total = 0;
    parts.forEach(function (p) { total += p.questions.length; });

    return {
      subjectKey: subjectKey,
      bankKey: bankKey,
      bankLabel: EXAM_BANK_LABELS[bankKey] || "",
      name: cfg.name,
      short: cfg.short,
      deSo: cfg.deSo,
      timeLimit: cfg.timeLimit,
      parts: parts,
      total: total
    };
  }

  function flattenQuestions(exam) {
    var out = [];
    exam.parts.forEach(function (p) { p.questions.forEach(function (q) { out.push(q); }); });
    return out;
  }

  /* ---------------- Chuyển màn hình ---------------- */
  function showScreen(id) {
    $all(".screen").forEach(function (s) { s.classList.remove("is-active"); });
    var el = document.getElementById(id);
    if (el) el.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- Chấm điểm ---------------- */
  function isCorrect(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (typeof ans === "string" && ans.trim() === "") return false;

    if (q.type === "mcq") return ans === q.answer;

    if (q.type === "number") {
      var v = parseFloat(String(ans).replace(",", "."));
      return isFinite(v) && Math.abs(v - q.answer) < 1e-9;
    }

    if (q.type === "multi") {
      if (!Array.isArray(ans) || ans.length !== q.answers.length) return false;
      return q.answers.every(function (expected, i) {
        var v = parseFloat(String(ans[i]).replace(",", "."));
        return isFinite(v) && Math.abs(v - expected) < 1e-9;
      });
    }

    if (q.type === "text") {
      var list = q.accepted || [];
      var k = normKeep(ans), l = normLoose(ans);
      return list.some(function (a) {
        return normKeep(a) === k || normLoose(a) === l;
      });
    }
    return false;
  }

  function correctText(q) {
    if (q.type === "mcq") return q.options[q.answer];
    if (q.type === "multi") return q.answers.join("; ");
    return String(q.answer);
  }

  function userText(q, ans) {
    if (ans === undefined || ans === null || ans === "") return "— (chưa làm)";
    if (q.type === "multi") {
      if (!Array.isArray(ans)) return "— (chưa làm)";
      var filled = ans.filter(function (v) { return String(v).trim() !== ""; });
      if (!filled.length) return "— (chưa điền)";
      return ans.map(function (v) {
        return String(v).trim() === "" ? "(bỏ trống)" : String(v).trim();
      }).join("; ");
    }
    if (q.type === "mcq") return q.options[ans];
    return String(ans);
  }

  /* ---------------- Render đề ---------------- */
  function renderExam() {
    var exam = state.exam;
    var host = $("#questionList");
    var html = "";
    var n = 0;
    var renderedGroups = {};

    exam.parts.forEach(function (part) {
      html += '<div class="part-head">' +
                '<h3 class="part-title">' + escapeHtml(part.title) + '</h3>' +
                (part.subtitle ? '<p class="part-sub">' + escapeHtml(part.subtitle) + '</p>' : '') +
              '</div>';

      part.questions.forEach(function (q) {
        n += 1;

        // Đoạn văn: chỉ in một lần cho mỗi nhóm
        if (q.passage && q.group && !renderedGroups[q.group]) {
          renderedGroups[q.group] = true;
          html += '<div class="passage">' +
                    '<div class="passage-title">' + escapeHtml(q.passageTitle || "Đoạn văn") + '</div>' +
                    '<p>' + escapeHtml(q.passage) + '</p>' +
                  '</div>';
        }

        html += '<div class="q" data-id="' + q.id + '">';
        html += '<div class="q-head"><span class="q-num">' + n + '.</span>' +
                '<span class="q-text">' + escapeHtml(q.text) + '</span></div>';

        if (q.svg) {
          html += '<div class="q-diagram">' + q.svg + '</div>';
        }

        if (q.type === "mcq") {
          html += '<div class="opts">';
          q.options.forEach(function (opt, i) {
            html += '<button type="button" class="opt" data-id="' + q.id + '" data-opt="' + i + '">' +
                      '<span class="opt-key">' + OPT_KEYS[i] + '</span>' +
                      '<span class="opt-txt">' + escapeHtml(opt) + '</span>' +
                    '</button>';
          });
          html += '</div>';
        } else if (q.type === "multi") {
          html += '<div class="multi-inputs">';
          for (var bi = 0; bi < q.answers.length; bi++) {
            var blabel = (q.labels && q.labels[bi]) || ("Ô " + (bi + 1));
            html += '<label class="multi-item">' +
                      '<span class="multi-label">' + escapeHtml(blabel) + '</span>' +
                      '<input class="answer-input multi-input" type="text" inputmode="decimal" data-id="' + q.id + '" data-idx="' + bi + '" placeholder="Số …" autocomplete="off" />' +
                    '</label>';
          }
          html += '</div>';
        } else {
          var ph = q.type === "number" ? "Viết số vào đây…" : "Viết đáp án…";
          var mode = q.type === "number" ? 'inputmode="decimal"' : 'inputmode="text"';
          html += '<input class="answer-input" type="text" ' + mode + ' data-id="' + q.id + '" placeholder="' + ph + '" autocomplete="off" />';
        }

        html += '<div class="q-exp"></div>';
        html += '</div>';
      });
    });

    host.innerHTML = html;
    updateProgress();
  }

  /* ---------------- Tiến độ ---------------- */
  function updateProgress() {
    var exam = state.exam;
    var all = flattenQuestions(exam);
    function isFilled(q) {
      var a = state.answers[q.id];
      if (Array.isArray(a)) {
        return a.length === q.answers.length && a.every(function (v) { return String(v).trim() !== ""; });
      }
      return a !== undefined && a !== null && String(a).trim() !== "";
    }
    var done = all.filter(isFilled).length;

    $("#ebProgress").textContent = done + " / " + exam.total;
    $("#ebBarFill").style.width = (exam.total ? (done / exam.total) * 100 : 0) + "%";

    var hint = $("#submitHint");
    if (done < exam.total) {
      hint.textContent = "Bạn còn " + (exam.total - done) + " câu chưa làm. Bạn vẫn có thể chấm điểm ngay.";
      hint.classList.add("is-warn");
    } else {
      hint.textContent = "Bạn đã làm đủ " + exam.total + " câu. Hãy kiểm tra lại rồi chấm điểm nhé!";
      hint.classList.remove("is-warn");
    }
  }

  /* ---------------- Đồng hồ ---------------- */
  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function startTimer() {
    stopTimer();
    state.remaining = state.exam.timeLimit * 60;
    var el = $("#ebTimer");
    el.textContent = fmt(state.remaining);
    el.classList.remove("is-warn", "is-danger");

    state.timerId = setInterval(function () {
      state.remaining -= 1;
      el.textContent = fmt(Math.max(state.remaining, 0));

      el.classList.toggle("is-warn", state.remaining <= 300 && state.remaining > 60);
      el.classList.toggle("is-danger", state.remaining <= 60);

      if (state.remaining <= 0) {
        stopTimer();
        gradeExam(true);
      }
    }, 1000);
  }
  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }

  /* ---------------- Bắt đầu bài thi ---------------- */
  function startExam() {
    state.name = $("#inputName").value.trim();
    if (!state.name) {
      $("#nameError").classList.add("is-show");
      $("#inputName").classList.add("is-invalid");
      $("#inputName").focus();
      return;
    }
    $("#nameError").classList.remove("is-show");
    $("#inputName").classList.remove("is-invalid");

    state.subject = state.subject || "toan";
    state.exam = buildExam(state.bank, state.subject);
    state.answers = {};
    state.graded = false;
    state.startedAt = Date.now();

    $("#ebSubject").textContent = state.exam.short;
    $("#ebBank").textContent = state.exam.bankLabel;
    $("#ebName").textContent = "Thí sinh: " + state.name;
    $("#ehName").textContent = state.name;
    $("#ehMon").textContent = state.exam.short;
    $("#ehDe").textContent = state.exam.deSo;

    renderExam();
    showScreen("screenExam");
    startTimer();
  }

  /* ---------------- Chấm điểm ---------------- */
  function gradeExam(auto) {
    if (state.graded) return;
    state.graded = true;
    stopTimer();

    var exam = state.exam;
    var all = flattenQuestions(exam);

    var correct = 0;
    var totalPoints = 0;
    var gotPoints = 0;

    all.forEach(function (q) {
      var ans = state.answers[q.id];
      var ok = isCorrect(q, ans);
      q._ok = ok;
      q._user = ans;
      totalPoints += q.points;
      if (ok) { correct += 1; gotPoints += q.points; }
    });

    var score10 = totalPoints ? (gotPoints / totalPoints) * 10 : 0;
    var scoreRounded = Math.round(score10 * 10) / 10;
    var elapsedMin = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));

    // ---- Điền kết quả ----
    $("#resName").textContent = state.name;
    $("#resSubject").textContent = "Môn: " + exam.name + " – Lớp 2 – Đề số " + exam.deSo + " – " + exam.bankLabel;
    $("#resScore").textContent = scoreRounded.toFixed(1).replace(".", ",");
    $("#resCorrect").textContent = correct + "/" + exam.total;
    $("#resTime").textContent = elapsedMin + " phút";

    var comment = getComment(scoreRounded);
    $("#resComment").textContent = comment.text;

    var circ = $("#scVal");
    var C = 427.26;
    circ.style.stroke = comment.color;
    // Bắt đầu từ vòng trống rồi animate về điểm số
    circ.style.strokeDashoffset = String(C);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        circ.style.strokeDashoffset = String(C * (1 - Math.min(scoreRounded, 10) / 10));
      });
    });

    // ---- Xem lại bài làm ----
    var host = $("#reviewList");
    var html = "";
    var idx = 0;
    exam.parts.forEach(function (part) {
      part.questions.forEach(function (q) {
        idx += 1;
        var ok = q._ok;
        html += '<div class="rv">' +
                  '<div class="rv-head">' +
                    '<span class="rv-badge ' + (ok ? "ok" : "no") + '">' + idx + '</span>' +
                    '<span class="rv-text">' + escapeHtml(q.text) + '</span>' +
                  '</div>' +
                  (q.svg ? '<div class="q-diagram">' + q.svg + '</div>' : '') +
                  '<div class="rv-ans">' +
                    'Bạn chọn: <b class="' + (ok ? "ok" : "no") + '">' + escapeHtml(userText(q, q._user)) + '</b>' +
                    (ok ? "" : ' &nbsp;|&nbsp; Đáp án đúng: <b class="ok">' + escapeHtml(correctText(q)) + '</b>') +
                  '</div>' +
                  (q.exp ? '<div class="rv-exp">Gợi ý: ' + escapeHtml(q.exp) + '</div>' : '') +
                '</div>';
      });
    });
    host.innerHTML = html;

    showScreen("screenResult");

    if (auto) {
      $("#resComment").textContent = "Hết giờ làm bài! Bài thi đã được chấm tự động. " + comment.text;
    }
  }

  function getComment(s) {
    if (s >= 9)   return { text: "Xuất sắc! Bạn là học sinh giỏi, tiếp tục phát huy nhé!", color: "#16a34a" };
    if (s >= 8)   return { text: "Giỏi! Bạn làm bài rất tốt, chỉ cần cẩn thận hơn nữa.", color: "#22c55e" };
    if (s >= 6.5) return { text: "Khá! Bạn nắm được phần lớn kiến thức, hãy ôn lại những chỗ chưa rõ.", color: "#0ea5e9" };
    if (s >= 5)   return { text: "Trung bình khá! Hãy ôn lại phép tính và các dạng bài toán.", color: "#f59e0b" };
    if (s >= 3.5) return { text: "Trung bình! Cần dành nhiều thời gian ôn tập thêm nhé.", color: "#fb923c" };
    return { text: "Cần chú ý! Hãy ôn lại kiến thức cơ bản và thử làm bài một lần nữa.", color: "#ef4444" };
  }

  /* ---------------- Sự kiện ---------------- */
  function bindEvents() {
    // Nhập tên -> xoá lỗi
    $("#inputName").addEventListener("input", function () {
      if (this.value.trim()) {
        $("#nameError").classList.remove("is-show");
        this.classList.remove("is-invalid");
      }
    });

    // Chọn môn
    $all("#subjectGrid .subject-card").forEach(function (card) {
      card.addEventListener("click", function () {
        $all("#subjectGrid .subject-card").forEach(function (c) { c.classList.remove("is-selected"); });
        card.classList.add("is-selected");
        state.subject = card.getAttribute("data-subject");
      });
    });

    // Chọn bộ đề
    $all("#bankGrid .bank-card").forEach(function (card) {
      card.addEventListener("click", function () {
        $all("#bankGrid .bank-card").forEach(function (c) { c.classList.remove("is-selected"); });
        card.classList.add("is-selected");
        state.bank = card.getAttribute("data-bank");
      });
    });

    // Bắt đầu
    $("#btnStart").addEventListener("click", startExam);
    $("#inputName").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); startExam(); }
    });

    // Chọn đáp án trắc nghiệm (dùng uỷ quyền sự kiện)
    $("#questionList").addEventListener("click", function (e) {
      var btn = e.target.closest(".opt");
      if (!btn) return;
      var id = btn.getAttribute("data-id");
      var val = parseInt(btn.getAttribute("data-opt"), 10);
      state.answers[id] = val;

      $all('.opt[data-id="' + id + '"]').forEach(function (o) { o.classList.remove("is-selected"); });
      btn.classList.add("is-selected");
      updateProgress();
    });

    // Nhập đáp án tự luận
    $("#questionList").addEventListener("input", function (e) {
      var el = e.target;
      if (!el.classList || !el.classList.contains("answer-input")) return;
      var id = el.getAttribute("data-id");
      if (el.classList.contains("multi-input")) {
        var idx = parseInt(el.getAttribute("data-idx"), 10);
        if (!Array.isArray(state.answers[id])) state.answers[id] = [];
        state.answers[id][idx] = el.value;
      } else {
        state.answers[id] = el.value;
      }
      updateProgress();
    });

    // Chấm điểm
    $("#btnGrade").addEventListener("click", function () {
      var all = flattenQuestions(state.exam);
      var done = all.filter(function (q) {
        var a = state.answers[q.id];
        return a !== undefined && a !== null && String(a).trim() !== "";
      }).length;
      var missing = state.exam.total - done;

      if (missing > 0) {
        var ok = window.confirm("Bạn còn " + missing + " câu chưa làm.\n\nBấm “OK” để chấm điểm ngay, hoặc “Hủy” để quay lại làm tiếp.");
        if (!ok) return;
      }
      gradeExam(false);
    });

    // Làm bài mới (cùng môn, tên cũ)
    $("#btnAgain").addEventListener("click", function () {
      startExam();
    });

    // Đổi môn
    $("#btnSwitch").addEventListener("click", function () {
      showScreen("screenStart");
      $("#inputName").value = state.name;
    });

    // In kết quả
    $("#btnPrint").addEventListener("click", function () { window.print(); });
  }

  /* ---------------- Khởi động ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
  });

})();