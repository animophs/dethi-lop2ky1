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

  /* ---------------- Danh sách thí sinh ---------------- */
  // Muốn đổi tên hiển thị thì sửa "label"; giữ nguyên "id" để không mất lịch sử.
  var USERS = [
    { id: "soc", icon: "🐿️", label: "Sóc (Quỳnh Diệp)" },
    { id: "tho", icon: "🐰", label: "Thỏ (Ngọc Diệp)" }
  ];
  function getUser(id) {
    return USERS.filter(function (u) { return u.id === id; })[0] || null;
  }

  /* ---------------- Lưu lịch sử thi (trong trình duyệt) ----------------
     thithu.list.<user> : danh sách tóm tắt các lần thi, mới nhất ở đầu
     thithu.exam.<id>   : bài làm chi tiết của từng lần thi            */
  var store = {
    read: function (key, fallback) {
      try {
        var v = JSON.parse(window.localStorage.getItem("thithu." + key));
        return v === null || v === undefined ? fallback : v;
      } catch (e) { return fallback; }
    },
    write: function (key, value) {
      try {
        window.localStorage.setItem("thithu." + key, JSON.stringify(value));
        return true;
      } catch (e) { return false; }
    },
    remove: function (key) {
      try { window.localStorage.removeItem("thithu." + key); } catch (e) { /* bỏ qua */ }
    }
  };
  function readList(userId) {
    var list = store.read("list." + userId, []);
    return Array.isArray(list) ? list : [];
  }

  // Bộ nhớ đầy: xoá phần chi tiết của lần thi cũ nhất, vẫn giữ lại điểm
  function dropOldestDetail(exceptId) {
    var oldest = null;
    USERS.forEach(function (u) {
      readList(u.id).forEach(function (r) {
        if (r.id !== exceptId && !r.noDetail && (!oldest || r.at < oldest.at)) oldest = { id: r.id, at: r.at, user: u.id };
      });
    });
    if (!oldest) return false;
    store.remove("exam." + oldest.id);
    var list = readList(oldest.user);
    list.forEach(function (r) { if (r.id === oldest.id) r.noDetail = true; });
    return store.write("list." + oldest.user, list);
  }

  function saveRecord(rec) {
    while (!store.write("exam." + rec.id, rec.items)) {
      if (!dropOldestDetail(rec.id)) return false;
    }
    var summary = {};
    Object.keys(rec).forEach(function (k) { if (k !== "items") summary[k] = rec[k]; });
    while (!store.write("list." + rec.user, [summary].concat(readList(rec.user)))) {
      if (!dropOldestDetail(rec.id)) { store.remove("exam." + rec.id); return false; }
    }
    return true;
  }

  /* ---------------- Trạng thái ---------------- */
  var state = {
    user: "",
    name: "",
    subject: "toan",
    bank: "trenlop",
    histUser: "soc",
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

  var EXAM_BANK_LABELS = { morong: "Mở rộng", trenlop: "Ôn tập trên lớp", cuoihk1: "Toán cuối HK1" };

  function getBank(bankKey) {
    if (bankKey === "trenlop") return EXAMS_TRENLOP;
    if (bankKey === "cuoihk1") return EXAMS_BANK2;
    return EXAMS;
  }

  function selectSubject(subjectKey) {
    state.subject = subjectKey;
    $all("#subjectGrid .subject-card").forEach(function (c) {
      c.classList.toggle("is-selected", c.getAttribute("data-subject") === subjectKey);
    });
  }

  // Khoá những môn mà bộ đề đang chọn không có
  function updateSubjects() {
    var bank = getBank(state.bank);
    $all("#subjectGrid .subject-card").forEach(function (c) {
      c.disabled = !bank[c.getAttribute("data-subject")];
    });
    if (!bank[state.subject]) selectSubject(Object.keys(bank)[0]);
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
      deSo: Math.floor(Math.random() * 20) + 1,   // mỗi lần làm bài là một đề khác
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
  function clearNameError() {
    $("#nameError").classList.remove("is-show");
    $("#inputUser").classList.remove("is-invalid");
  }

  function startExam() {
    var user = getUser($("#inputUser").value);
    if (!user) {
      $("#nameError").classList.add("is-show");
      $("#inputUser").classList.add("is-invalid");
      $("#inputUser").focus();
      return;
    }
    state.user = user.id;
    state.name = user.label;
    store.write("lastUser", user.id);
    clearNameError();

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
    var now = Date.now();

    // Bản ghi của lần thi: dùng để hiện kết quả và lưu vào lịch sử
    var rec = {
      id: now.toString(36) + Math.floor(Math.random() * 1296).toString(36),
      user: state.user,
      at: now,
      subject: exam.name,
      bank: exam.bankLabel,
      deSo: exam.deSo,
      score: Math.round(score10 * 10) / 10,
      correct: correct,
      total: exam.total,
      minutes: Math.max(1, Math.round((now - state.startedAt) / 60000)),
      auto: !!auto,
      items: all.map(function (q) {
        return {
          q: q.text,
          svg: q.svg || "",
          user: userText(q, q._user),
          right: q._ok ? "" : correctText(q),
          ok: q._ok ? 1 : 0,
          exp: q.exp
        };
      })
    };

    var saved = saveRecord(rec);
    renderResult(rec, false);
    if (!saved) {
      $("#saveNote").textContent = "Không lưu được bài này vào lịch sử vì trình duyệt đang chặn hoặc hết chỗ lưu. Hãy bấm “In kết quả” nếu muốn giữ lại.";
      $("#saveNote").hidden = false;
    }
  }

  function fmtScore(n) { return Number(n).toFixed(1).replace(".", ","); }

  function fmtDate(ms) {
    var d = new Date(ms);
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " lúc " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  /* ---------------- Hiện kết quả (bài vừa làm hoặc bài trong lịch sử) ---------------- */
  function renderResult(rec, fromHistory) {
    var user = getUser(rec.user);
    $("#resName").textContent = user ? user.label : "";
    $("#resSubject").textContent = "Môn: " + rec.subject + " – Lớp 2 – Đề số " + rec.deSo + " – " + rec.bank;
    $("#resDate").textContent = "Ngày thi: " + fmtDate(rec.at);
    $("#resScore").textContent = fmtScore(rec.score);
    $("#resCorrect").textContent = rec.correct + "/" + rec.total;
    $("#resTime").textContent = rec.minutes + " phút";
    $("#saveNote").hidden = true;

    var comment = getComment(rec.score);
    $("#resComment").textContent = (rec.auto ? "Hết giờ làm bài! Bài thi đã được chấm tự động. " : "") + comment.text;

    var circ = $("#scVal");
    var C = 427.26;
    circ.style.stroke = comment.color;
    // Bắt đầu từ vòng trống rồi animate về điểm số
    circ.style.strokeDashoffset = String(C);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        circ.style.strokeDashoffset = String(C * (1 - Math.min(rec.score, 10) / 10));
      });
    });

    // ---- Xem lại bài làm ----
    $("#reviewList").innerHTML = rec.items.map(function (it, i) {
      var cls = it.ok ? "ok" : "no";
      return '<div class="rv">' +
               '<div class="rv-head">' +
                 '<span class="rv-badge ' + cls + '">' + (i + 1) + '</span>' +
                 '<span class="rv-text">' + escapeHtml(it.q) + '</span>' +
               '</div>' +
               (it.svg ? '<div class="q-diagram">' + it.svg + '</div>' : '') +
               '<div class="rv-ans">' +
                 'Bạn chọn: <b class="' + cls + '">' + escapeHtml(it.user) + '</b>' +
                 (it.ok ? "" : ' &nbsp;|&nbsp; Đáp án đúng: <b class="ok">' + escapeHtml(it.right) + '</b>') +
               '</div>' +
               (it.exp ? '<div class="rv-exp">Gợi ý: ' + escapeHtml(it.exp) + '</div>' : '') +
             '</div>';
    }).join("");

    // Xem từ lịch sử thì chỉ cần nút quay lại và nút in
    $("#btnAgain").hidden = fromHistory;
    $("#btnSwitch").hidden = fromHistory;
    $("#btnResHistory").textContent = fromHistory ? "Quay lại lịch sử" : "Lịch sử thi";
    state.histUser = rec.user;
    showScreen("screenResult");
  }

  /* ---------------- Màn lịch sử thi ---------------- */
  function openHistory(userId) {
    state.histUser = getUser(userId) ? userId : USERS[0].id;
    var list = readList(state.histUser);

    $("#userTabs").innerHTML = USERS.map(function (u) {
      var on = u.id === state.histUser;
      return '<button type="button" class="user-tab' + (on ? " is-selected" : "") + '" aria-pressed="' + on + '" data-user="' + u.id + '">' +
               '<span aria-hidden="true">' + u.icon + '</span> ' + escapeHtml(u.label) + '</button>';
    }).join("");

    var stats = "", rows = "";
    if (list.length) {
      var sum = 0, best = 0;
      list.forEach(function (r) { sum += r.score; best = Math.max(best, r.score); });
      stats = [["Số lần thi", list.length], ["Điểm trung bình", fmtScore(sum / list.length)], ["Điểm cao nhất", fmtScore(best)]].map(function (s) {
        return '<div class="si-row"><span>' + s[0] + '</span><b>' + s[1] + '</b></div>';
      }).join("");
      rows = list.map(function (r) {
        return '<div class="hist-row">' +
                 '<span class="hist-score" style="color:' + getComment(r.score).color + '">' + fmtScore(r.score) + '</span>' +
                 '<div class="hist-info">' +
                   '<b>' + escapeHtml(r.subject) + ' – Đề số ' + Number(r.deSo) + '</b>' +
                   '<span>' + escapeHtml(r.bank) + ' • Đúng ' + Number(r.correct) + '/' + Number(r.total) + ' câu • ' + Number(r.minutes) + ' phút</span>' +
                   '<span>' + fmtDate(r.at) + '</span>' +
                 '</div>' +
                 (r.noDetail ? '<span class="hist-gone">Chỉ còn lưu điểm</span>'
                             : '<button type="button" class="btn btn-ghost hist-open" data-exam="' + escapeHtml(r.id) + '">Xem lại</button>') +
               '</div>';
      }).join("");
    } else {
      rows = '<p class="hist-empty">Bạn này chưa có bài thi nào. Làm xong một bài, kết quả sẽ hiện ở đây.</p>';
    }
    $("#btnHistClear").hidden = !list.length;
    $("#histStats").innerHTML = stats;
    $("#histList").innerHTML = rows;
    showScreen("screenHistory");
  }

  // Xoá toàn bộ lịch sử của bạn đang xem (không ảnh hưởng bạn còn lại)
  function askClearHistory() {
    var user = getUser(state.histUser);
    var count = readList(user.id).length;
    if (!count) return;
    var text = "Toàn bộ " + count + " bài thi của " + user.label + " sẽ bị xóa.\nĐiểm và bài làm mất hẳn, không lấy lại được.";
    var popup = $("#clearPopup");
    if (popup.showModal) {
      $("#clearText").textContent = text;
      popup.showModal();
    } else if (window.confirm(text)) {   // trình duyệt quá cũ
      clearHistory();
    }
  }

  function clearHistory() {
    var userId = state.histUser;
    readList(userId).forEach(function (r) { store.remove("exam." + r.id); });
    store.remove("list." + userId);
    openHistory(userId);
  }

  function openRecord(examId) {
    var rec = readList(state.histUser).filter(function (r) { return r.id === examId; })[0];
    var items = store.read("exam." + examId, null);
    if (!rec || !Array.isArray(items)) {
      window.alert("Không tìm thấy bài làm chi tiết của lần thi này.");
      return;
    }
    rec.items = items;
    renderResult(rec, true);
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
    // Danh sách thí sinh: nhớ bạn đã chọn lần trước
    var sel = $("#inputUser");
    sel.innerHTML = '<option value="">– Chọn tên –</option>' + USERS.map(function (u) {
      return '<option value="' + u.id + '">' + escapeHtml(u.icon + " " + u.label) + '</option>';
    }).join("");
    var last = getUser(store.read("lastUser", ""));
    sel.value = last ? last.id : "";
    sel.addEventListener("change", function () { if (sel.value) clearNameError(); });

    // Lịch sử thi
    $("#btnHistory").addEventListener("click", function () { openHistory(sel.value); });
    $("#btnResHistory").addEventListener("click", function () { openHistory(state.histUser); });
    $("#btnHistHome").addEventListener("click", function () { showScreen("screenStart"); });
    $("#btnHistClear").addEventListener("click", askClearHistory);
    $("#btnClearCancel").addEventListener("click", function () { $("#clearPopup").close(); });
    $("#btnClearOk").addEventListener("click", function () {
      $("#clearPopup").close();
      clearHistory();
    });
    $("#userTabs").addEventListener("click", function (e) {
      var tab = e.target.closest(".user-tab");
      if (tab) openHistory(tab.getAttribute("data-user"));
    });
    $("#histList").addEventListener("click", function (e) {
      var btn = e.target.closest(".hist-open");
      if (btn) openRecord(btn.getAttribute("data-exam"));
    });

    // Chọn môn
    $all("#subjectGrid .subject-card").forEach(function (card) {
      card.addEventListener("click", function () {
        selectSubject(card.getAttribute("data-subject"));
      });
    });

    // Chọn bộ đề
    $all("#bankGrid .bank-card").forEach(function (card) {
      card.addEventListener("click", function () {
        $all("#bankGrid .bank-card").forEach(function (c) { c.classList.remove("is-selected"); });
        card.classList.add("is-selected");
        state.bank = card.getAttribute("data-bank");
        updateSubjects();
      });
    });

    // Bắt đầu
    $("#btnStart").addEventListener("click", startExam);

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
    });

    // In kết quả
    $("#btnPrint").addEventListener("click", function () { window.print(); });
  }

  /* ---------------- Khởi động ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
  });

})();