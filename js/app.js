/**
 * =====================================================================
 * ỨNG DỤNG LÀM ĐỀ CƯƠNG ÔN TẬP TIỂU HỌC (ĐA MÔN HỌC)
 * Hỗ trợ nhiều môn trên cùng 1 trang web, lưu nháp độc lập từng môn,
 * chấm trắc nghiệm tự động và hiển thị đáp án ngay bên cạnh khi nộp bài.
 * =====================================================================
 */

(function () {
  "use strict";

  // Thu thập danh sách môn học từ DE_CUONG_REGISTRY (tương thích ngược DE_CUONG_DATA)
  const SUBJECTS = Array.isArray(window.DE_CUONG_REGISTRY) && window.DE_CUONG_REGISTRY.length > 0
    ? window.DE_CUONG_REGISTRY
    : window.DE_CUONG_DATA
      ? [window.DE_CUONG_DATA]
      : [];

  if (SUBJECTS.length === 0) {
    document.getElementById("quizContainer").innerHTML =
      '<div class="question-card"><p>Không tìm thấy dữ liệu đề cương. Vui lòng kiểm tra các file trong thư mục <code>data/</code>.</p></div>';
    return;
  }

  const PROFILE_STORAGE_KEY = "decuong_student_profile_v1";
  const LAST_SUBJECT_KEY = "decuong_last_subject_id_v1";

  // Bảng màu sinh động cho các cặp nối ở dạng bài Matching
  const MATCH_COLORS = [
    "#2563eb", // xanh dương
    "#ea580c", // cam
    "#9333ea", // tím
    "#0d9488", // xanh ngọc
    "#db2777", // hồng đậm
    "#4f46e5"  // chàm
  ];

  // Thông tin học sinh dùng chung cho tất cả các môn
  const profile = {
    studentName: "",
    studentClass: ""
  };

  // Môn học hiện tại và dữ liệu phẳng các câu hỏi của môn đó
  let currentSubject = null;
  let allQuestions = [];
  let activeResizeObservers = [];

  // Trạng thái bài làm của môn hiện tại
  const state = {
    submitted: false,
    answers: {}
  };

  // Trạng thái tương tác tạm thời
  const uiState = {
    wordBankActiveSlot: {},
    matchingSelected: {}
  };

  // Tham chiếu DOM chính
  const dom = {
    sectionPills: document.getElementById("sectionPills"),
    progressCount: document.getElementById("progressCount"),
    progressFill: document.getElementById("progressFill"),
    stickySubmitBtn: document.getElementById("stickySubmitBtn"),
    subjectSwitcher: document.getElementById("subjectSwitcher"),
    subjectTabs: document.getElementById("subjectTabs"),
    outlineBadge: document.getElementById("outlineBadge"),
    outlineTitle: document.getElementById("outlineTitle"),
    outlineSubtitle: document.getElementById("outlineSubtitle"),
    outlineInstructions: document.getElementById("outlineInstructions"),
    autosaveStatus: document.getElementById("autosaveStatus"),
    studentName: document.getElementById("studentName"),
    studentClass: document.getElementById("studentClass"),
    resultBanner: document.getElementById("resultBanner"),
    resultStars: document.getElementById("resultStars"),
    resultHeadline: document.getElementById("resultHeadline"),
    resultMessage: document.getElementById("resultMessage"),
    resultStats: document.getElementById("resultStats"),
    editAgainBtn: document.getElementById("editAgainBtn"),
    resetBtn: document.getElementById("resetBtn"),
    printBtn: document.getElementById("printBtn"),
    quizContainer: document.getElementById("quizContainer"),
    submitFooter: document.getElementById("submitFooter"),
    mainSubmitBtn: document.getElementById("mainSubmitBtn"),
    footerResetBtn: document.getElementById("footerResetBtn"),
    confirmModal: document.getElementById("confirmModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalDesc: document.getElementById("modalDesc"),
    modalCancelBtn: document.getElementById("modalCancelBtn"),
    modalConfirmBtn: document.getElementById("modalConfirmBtn")
  };

  // -------------------------------------------------------------------
  // Tiện ích chung
  // -------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str ?? "")
      .replace(/[’‘]/g, "'")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function normalizeLoose(str) {
    return normalizeText(str)
      .replace(/[.!?]+$/g, "")
      .replace(/\s*,\s*/g, ", ")
      .trim();
  }

  function getSubjectStorageKey(subject) {
    return subject.storageKey || `decuong_${subject.id || "default"}_v1`;
  }

  function getSubjectQuestions(subject) {
    const list = [];
    let counter = 0;
    (subject.sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => {
        counter += 1;
        q._number = counter;
        q._sectionId = sec.id;
        list.push(q);
      });
    });
    return list;
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        profile.studentName = saved.studentName || "";
        profile.studentClass = saved.studentClass || "";
      }
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      // Bỏ qua
    }
  }

  function readSubjectSavedState(subject) {
    try {
      const raw = localStorage.getItem(getSubjectStorageKey(subject));
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function initDefaultAnswersFor(questions, answersObj) {
    questions.forEach((q) => {
      if (answersObj[q.id] !== undefined) return;
      switch (q.type) {
        case "multiple_choice":
        case "image_choice":
          answersObj[q.id] = "";
          break;
        case "multi_select":
          answersObj[q.id] = [];
          break;
        case "image_fill":
          answersObj[q.id] = {};
          q.blanks.forEach((b) => {
            answersObj[q.id][b.id] = "";
          });
          break;
        case "word_bank":
          answersObj[q.id] = new Array(q.answers.length).fill("");
          break;
        case "true_false":
          answersObj[q.id] = {};
          break;
        case "matching":
          answersObj[q.id] = {};
          break;
        case "essay":
          answersObj[q.id] = {};
          q.subQuestions.forEach((sq) => {
            answersObj[q.id][sq.id] = "";
          });
          break;
      }
    });
  }

  function saveCurrentSubjectState() {
    if (!currentSubject) return;
    try {
      localStorage.setItem(
        getSubjectStorageKey(currentSubject),
        JSON.stringify({
          submitted: state.submitted,
          answers: state.answers
        })
      );
      dom.autosaveStatus.textContent = "Đã lưu bài làm";
    } catch (e) {
      // Bỏ qua
    }
    renderSubjectTabs();
  }

  function loadCurrentSubjectState(subject) {
    state.submitted = false;
    state.answers = {};
    const saved = readSubjectSavedState(subject);
    if (saved && typeof saved === "object") {
      state.submitted = Boolean(saved.submitted);
      if (saved.answers && typeof saved.answers === "object") {
        state.answers = saved.answers;
      }
      // Chuyển đổi dữ liệu cũ nếu có lưu tên học sinh bên trong đề cương
      if (!profile.studentName && saved.studentName) {
        profile.studentName = saved.studentName;
        saveProfile();
      }
      if (!profile.studentClass && saved.studentClass) {
        profile.studentClass = saved.studentClass;
        saveProfile();
      }
    }
    initDefaultAnswersFor(allQuestions, state.answers);
  }

  // -------------------------------------------------------------------
  // Kiểm tra tiến độ hoàn thành từng câu
  // -------------------------------------------------------------------
  function isQuestionCompletedIn(q, answersMap) {
    const ans = answersMap ? answersMap[q.id] : undefined;
    if (!ans) return false;

    switch (q.type) {
      case "multiple_choice":
      case "image_choice":
        return Boolean(ans);
      case "multi_select":
        return Array.isArray(ans) && ans.length > 0;
      case "image_fill":
        return q.blanks.every((b) => normalizeText(ans[b.id]).length > 0);
      case "word_bank":
        return Array.isArray(ans) && ans.length === q.answers.length && ans.every((v) => Boolean(v));
      case "true_false":
        return q.statements.every((s) => typeof ans[s.id] === "boolean");
      case "matching":
        return q.left.every((l) => Boolean(ans[l.id]));
      case "essay":
        return q.subQuestions.every((sq) => normalizeText(ans[sq.id]).length > 0);
      default:
        return false;
    }
  }

  function isQuestionCompleted(q) {
    return isQuestionCompletedIn(q, state.answers);
  }

  function updateProgress() {
    const total = allQuestions.length;
    const completed = allQuestions.filter(isQuestionCompleted).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    dom.progressCount.textContent = `Đã làm ${completed}/${total} câu`;
    dom.progressFill.style.width = `${pct}%`;
  }

  // -------------------------------------------------------------------
  // Thanh chọn môn học (Đa môn học)
  // -------------------------------------------------------------------
  function getSubjectProgressSummary(subject) {
    const qs = getSubjectQuestions(subject);
    const total = qs.length;
    if (currentSubject && subject.id === currentSubject.id) {
      const done = qs.filter((q) => isQuestionCompletedIn(q, state.answers)).length;
      return { done, total, submitted: state.submitted };
    }
    const saved = readSubjectSavedState(subject);
    const ansMap = saved && saved.answers ? saved.answers : {};
    const done = qs.filter((q) => isQuestionCompletedIn(q, ansMap)).length;
    return { done, total, submitted: Boolean(saved && saved.submitted) };
  }

  function renderSubjectTabs() {
    if (!dom.subjectTabs) return;
    dom.subjectTabs.innerHTML = SUBJECTS.map((subj) => {
      const isActive = currentSubject && subj.id === currentSubject.id;
      const summary = getSubjectProgressSummary(subj);
      const statusText = summary.submitted
        ? "✓ Đã nộp"
        : `${summary.done}/${summary.total} câu`;
      const accentStyle = subj.accentColor
        ? `style="--subject-accent: ${escapeHtml(subj.accentColor)};"`
        : "";

      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
          class="subject-tab ${isActive ? "is-active" : ""}"
          data-subject-id="${escapeHtml(subj.id)}"
          ${accentStyle}
        >
          <span class="subject-tab-icon" aria-hidden="true">${escapeHtml(subj.icon || "📘")}</span>
          <span class="subject-tab-info">
            <span class="subject-tab-name">${escapeHtml(subj.subjectName || subj.title)}</span>
            ${subj.grade ? `<span class="subject-tab-meta">${escapeHtml(subj.grade)}</span>` : ""}
          </span>
          <span class="subject-tab-status ${summary.submitted ? "is-done" : ""}">${escapeHtml(statusText)}</span>
        </button>
      `;
    }).join("");

    dom.subjectTabs.querySelectorAll(".subject-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.subjectId;
        if (currentSubject && targetId === currentSubject.id) return;
        handleSubjectSwitchRequest(targetId);
      });
    });
  }

  function clearCurrentSubjectProgress() {
    if (!currentSubject) return;
    state.submitted = false;
    state.answers = {};
    uiState.wordBankActiveSlot = {};
    uiState.matchingSelected = {};
    initDefaultAnswersFor(allQuestions, state.answers);
    try {
      localStorage.removeItem(getSubjectStorageKey(currentSubject));
    } catch (e) {
      // Bỏ qua
    }
  }

  function handleSubjectSwitchRequest(targetId) {
    const targetSubject = SUBJECTS.find((s) => s.id === targetId);
    if (!targetSubject) return;

    // Nếu chưa làm câu nào hoặc đã nộp bài rồi thì chuyển môn ngay
    if (state.submitted || !hasAnyAnswer()) {
      selectSubjectById(targetId, true);
      return;
    }

    const curName = currentSubject.subjectName || "hiện tại";
    const targetName = targetSubject.subjectName || "khác";
    openConfirmModal({
      title: "Thoát bài làm hiện tại?",
      desc: `Em đang làm dở môn ${curName} và chưa nộp bài. Nếu chuyển sang môn ${targetName}, bài đang làm ở môn ${curName} sẽ bị xóa. Em có chắc muốn thoát để chuyển môn không?`,
      cancelText: "Ở lại làm tiếp",
      confirmText: "Thoát & chuyển môn",
      onConfirm: () => {
        clearCurrentSubjectProgress();
        selectSubjectById(targetId, true);
      }
    });
  }

  function syncUrlWithSubject(subjectId) {
    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        const url = new URL(window.location.href);
        url.searchParams.set("mon", subjectId);
        window.history.replaceState(null, "", url.toString());
      }
    } catch (e) {
      // Bỏ qua nếu mở trực tiếp qua file://
    }
    try {
      localStorage.setItem(LAST_SUBJECT_KEY, subjectId);
    } catch (e) {
      // Bỏ qua
    }
  }

  function resolveInitialSubjectId() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get("mon");
      if (fromQuery && SUBJECTS.some((s) => s.id === fromQuery)) {
        return fromQuery;
      }
    } catch (e) {
      // Bỏ qua
    }
    try {
      const last = localStorage.getItem(LAST_SUBJECT_KEY);
      if (last && SUBJECTS.some((s) => s.id === last)) {
        return last;
      }
    } catch (e) {
      // Bỏ qua
    }
    return SUBJECTS[0].id;
  }

  function selectSubjectById(subjectId, shouldScrollTop) {
    const found = SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
    currentSubject = found;
    allQuestions = getSubjectQuestions(currentSubject);
    uiState.wordBankActiveSlot = {};
    uiState.matchingSelected = {};

    loadCurrentSubjectState(currentSubject);
    syncUrlWithSubject(currentSubject.id);

    dom.resultBanner.classList.add("hidden");
    dom.submitFooter.classList.remove("hidden");
    dom.stickySubmitBtn.textContent = "Nộp bài";

    renderSubjectTabs();
    renderHeader();
    renderQuiz();
    updateProgress();

    if (state.submitted) {
      applySubmittedView(false);
    }

    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // -------------------------------------------------------------------
  // Chấm điểm câu hỏi
  // -------------------------------------------------------------------
  function gradeQuestion(q) {
    const ans = state.answers[q.id];

    if (q.type === "essay") {
      const filledCount = q.subQuestions.filter(
        (sq) => normalizeText(ans && ans[sq.id]).length > 0
      ).length;
      return {
        isEssay: true,
        filledCount,
        totalSub: q.subQuestions.length
      };
    }

    if (q.type === "multiple_choice" || q.type === "image_choice") {
      const ok = ans === q.answer;
      return {
        isEssay: false,
        correct: ok ? 1 : 0,
        total: 1,
        status: ok ? "correct" : "wrong"
      };
    }

    if (q.type === "multi_select") {
      const selectedArr = Array.isArray(ans) ? ans : [];
      const selectedSet = new Set(selectedArr);
      const correctSet = new Set(q.answers || []);
      let rightPicks = 0;
      let wrongPicks = 0;
      selectedArr.forEach((id) => {
        if (correctSet.has(id)) rightPicks += 1;
        else wrongPicks += 1;
      });
      const total = correctSet.size;
      const correct = Math.max(0, rightPicks - wrongPicks);
      const exact = rightPicks === total && wrongPicks === 0;
      return {
        isEssay: false,
        correct,
        total,
        status: exact ? "correct" : correct === 0 ? "wrong" : "partial",
        selectedSet,
        correctSet
      };
    }

    if (q.type === "image_fill") {
      let correct = 0;
      const details = q.blanks.map((b) => {
        const userVal = normalizeText(ans && ans[b.id]);
        const userLoose = normalizeLoose(ans && ans[b.id]);
        const rawList = Array.isArray(b.accepts)
          ? b.accepts
          : [b.answer || b.displayAnswer];
        const acceptedExact = rawList.map(normalizeText);
        const acceptedLoose = rawList.map(normalizeLoose);
        const ok =
          userVal.length > 0 &&
          (acceptedExact.includes(userVal) || acceptedLoose.includes(userLoose));
        if (ok) correct += 1;
        return { blank: b, userRaw: (ans && ans[b.id]) || "", ok };
      });
      const total = q.blanks.length;
      return {
        isEssay: false,
        correct,
        total,
        status: correct === total ? "correct" : correct === 0 ? "wrong" : "partial",
        details
      };
    }

    if (q.type === "word_bank") {
      let correct = 0;
      const details = q.answers.map((expected, idx) => {
        const userVal = (Array.isArray(ans) && ans[idx]) || "";
        const ok = normalizeText(userVal) === normalizeText(expected);
        if (ok) correct += 1;
        return { idx, expected, userVal, ok };
      });
      const total = q.answers.length;
      return {
        isEssay: false,
        correct,
        total,
        status: correct === total ? "correct" : correct === 0 ? "wrong" : "partial",
        details
      };
    }

    if (q.type === "true_false") {
      let correct = 0;
      const details = q.statements.map((st, idx) => {
        const userVal = ans ? ans[st.id] : undefined;
        const ok = typeof userVal === "boolean" && userVal === st.answer;
        if (ok) correct += 1;
        return { idx, st, userVal, ok };
      });
      const total = q.statements.length;
      return {
        isEssay: false,
        correct,
        total,
        status: correct === total ? "correct" : correct === 0 ? "wrong" : "partial",
        details
      };
    }

    if (q.type === "matching") {
      let correct = 0;
      const details = q.left.map((leftItem) => {
        const expectedRightId = q.answers[leftItem.id];
        const userRightId = (ans && ans[leftItem.id]) || "";
        const ok = userRightId === expectedRightId;
        if (ok) correct += 1;
        return { leftItem, expectedRightId, userRightId, ok };
      });
      const total = q.left.length;
      return {
        isEssay: false,
        correct,
        total,
        status: correct === total ? "correct" : correct === 0 ? "wrong" : "partial",
        details
      };
    }

    return { isEssay: false, correct: 0, total: 0, status: "wrong" };
  }

  // -------------------------------------------------------------------
  // Render giao diện đầu trang & các phần
  // -------------------------------------------------------------------
  function renderHeader() {
    const subjTitle = currentSubject.subjectName
      ? `${currentSubject.title} — ${currentSubject.subjectName}`
      : currentSubject.title || "Đề Cương Ôn Tập Tiểu Học";
    document.title = subjTitle;

    dom.outlineBadge.textContent = currentSubject.badge || "Ôn tập Tiểu học";
    dom.outlineTitle.textContent = currentSubject.title || "Đề Cương Ôn Tập";
    dom.outlineSubtitle.textContent = currentSubject.subtitle || "";

    if (currentSubject.instructions) {
      dom.outlineInstructions.textContent = currentSubject.instructions;
      dom.outlineInstructions.classList.remove("hidden");
    } else {
      dom.outlineInstructions.classList.add("hidden");
    }

    dom.studentName.value = profile.studentName;
    dom.studentClass.value = profile.studentClass;

    dom.sectionPills.innerHTML = currentSubject.sections
      .map(
        (sec) =>
          `<a class="section-pill" href="#${escapeHtml(sec.id)}">${escapeHtml(sec.badge)}: ${escapeHtml(sec.title)}</a>`
      )
      .join("");
  }

  function renderMediaHtml(q) {
    if (!q.image) return "";
    const caption = q.imageCaption
      ? `<figcaption>${escapeHtml(q.imageCaption)}</figcaption>`
      : "";
    return `
      <figure class="question-media">
        <img src="${escapeHtml(q.image)}" alt="${escapeHtml(q.imageAlt || "Hình minh họa câu hỏi")}" />
        ${caption}
      </figure>
    `;
  }

  function renderContextBoxHtml(q) {
    if (!q.contextBox) return "";
    return `<div class="context-box">${escapeHtml(q.contextBox)}</div>`;
  }

  function renderQuestionBody(q) {
    switch (q.type) {
      case "multiple_choice":
      case "image_choice":
        return renderMultipleChoice(q);
      case "multi_select":
        return renderMultiSelect(q);
      case "image_fill":
        return renderImageFill(q);
      case "word_bank":
        return renderWordBank(q);
      case "true_false":
        return renderTrueFalse(q);
      case "matching":
        return renderMatching(q);
      case "essay":
        return renderEssay(q);
      default:
        return `<p>Dạng câu hỏi chưa hỗ trợ: ${escapeHtml(q.type)}</p>`;
    }
  }

  // Dạng 1 & 2: Trắc nghiệm chọn đáp án đúng (có hoặc không có hình)
  function renderMultipleChoice(q) {
    const selected = state.answers[q.id] || "";
    const hasVisualOptions = q.options.some((opt) => Boolean(opt.image));
    const subPromptHtml = q.subPrompt
      ? `<p class="question-subprompt">${escapeHtml(q.subPrompt)}</p>`
      : "";

    const optionsHtml = q.options
      .map((opt) => {
        const isSel = selected === opt.id;
        const imgHtml = opt.image
          ? `<img class="mc-opt-img" src="${escapeHtml(opt.image)}" alt="${escapeHtml(opt.text || opt.id)}" />`
          : "";
        return `
          <label class="mc-option ${isSel ? "is-selected" : ""}" data-option-id="${escapeHtml(opt.id)}">
            <input
              type="radio"
              name="q_${escapeHtml(q.id)}"
              value="${escapeHtml(opt.id)}"
              ${isSel ? "checked" : ""}
            />
            <span class="mc-letter">${escapeHtml(opt.id)}</span>
            ${imgHtml}
            ${opt.text ? `<span class="mc-text">${escapeHtml(opt.text)}</span>` : ""}
          </label>
        `;
      })
      .join("");

    return `
      ${renderContextBoxHtml(q)}
      ${renderMediaHtml(q)}
      ${subPromptHtml}
      <div class="mc-options ${hasVisualOptions ? "mc-options-visual" : ""}">${optionsHtml}</div>
    `;
  }

  // Dạng bổ sung: Chọn nhiều ô vuông (Đánh dấu X vào ☐)
  function renderMultiSelect(q) {
    const selectedArr = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
    const selectedSet = new Set(selectedArr);
    const optionsHtml = q.options
      .map((opt) => {
        const isSel = selectedSet.has(opt.id);
        return `
          <label class="mc-option ${isSel ? "is-selected" : ""}" data-option-id="${escapeHtml(opt.id)}">
            <input
              type="checkbox"
              name="q_${escapeHtml(q.id)}"
              value="${escapeHtml(opt.id)}"
              ${isSel ? "checked" : ""}
            />
            <span class="ms-box" aria-hidden="true">✕</span>
            <span class="mc-text">${escapeHtml(opt.text)}</span>
          </label>
        `;
      })
      .join("");

    return `
      ${renderMediaHtml(q)}
      <div class="mc-options">${optionsHtml}</div>
    `;
  }

  // Dạng 3: Nhìn hình điền đáp án (hỗ trợ cả ô chữ dạng lưới hoặc danh sách kèm ảnh từng dòng)
  function renderImageFill(q) {
    const ansObj = state.answers[q.id] || {};
    const listClass = q.layout === "list" ? "fill-list" : "";
    const blanksHtml = q.blanks
      .map((b) => {
        const val = ansObj[b.id] || "";
        const imgHtml = b.image
          ? `<img class="fill-thumb" src="${escapeHtml(b.image)}" alt="${escapeHtml(b.imageAlt || b.label)}" />`
          : "";
        const inner = `
          <div class="fill-item-body">
            <label class="fill-label" for="input_${escapeHtml(q.id)}_${escapeHtml(b.id)}">
              <span>${escapeHtml(b.label)}</span>
              <span class="fill-mini-status"></span>
            </label>
            <input
              type="text"
              class="fill-input"
              id="input_${escapeHtml(q.id)}_${escapeHtml(b.id)}"
              data-blank-id="${escapeHtml(b.id)}"
              value="${escapeHtml(val)}"
              placeholder="${escapeHtml(b.placeholder || "Nhập đáp án...")}"
              autocomplete="off"
            />
          </div>
        `;
        return `
          <div class="fill-item" data-blank-id="${escapeHtml(b.id)}">
            ${imgHtml ? `<div class="fill-item-row">${imgHtml}${inner}</div>` : inner}
          </div>
        `;
      })
      .join("");

    return `
      ${renderContextBoxHtml(q)}
      ${renderMediaHtml(q)}
      <div class="fill-grid ${listClass}">${blanksHtml}</div>
    `;
  }

  // Dạng 4: Điền cụm từ cho trước vào câu
  function renderWordBank(q) {
    const filledArr = Array.isArray(state.answers[q.id])
      ? state.answers[q.id]
      : new Array(q.answers.length).fill("");

    if (uiState.wordBankActiveSlot[q.id] === undefined) {
      const firstEmpty = filledArr.findIndex((v) => !v);
      uiState.wordBankActiveSlot[q.id] = firstEmpty >= 0 ? firstEmpty : 0;
    }

    const usedCounts = {};
    filledArr.forEach((w) => {
      if (w) usedCounts[w] = (usedCounts[w] || 0) + 1;
    });
    const consumedCounts = {};

    const chipsHtml = q.wordBank
      .map((word, chipIdx) => {
        const alreadyConsumed = consumedCounts[word] || 0;
        const totalUsed = usedCounts[word] || 0;
        const isUsed = alreadyConsumed < totalUsed;
        if (isUsed) consumedCounts[word] = alreadyConsumed + 1;

        return `
          <button
            type="button"
            class="word-chip ${isUsed ? "is-used" : ""}"
            data-chip-idx="${chipIdx}"
            data-word="${escapeHtml(word)}"
            draggable="true"
          >
            ${escapeHtml(word)}
          </button>
        `;
      })
      .join("");

    const passageHtml = escapeHtml(q.template)
      .replace(/\n/g, "<br/>")
      .replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
        const idx = Number(numStr);
        const val = filledArr[idx] || "";
        const isActive = !state.submitted && uiState.wordBankActiveSlot[q.id] === idx;
        const label = val ? escapeHtml(val) : `(${idx + 1}) ......`;
        return `<button
          type="button"
          class="wb-slot ${val ? "is-filled" : ""} ${isActive ? "is-active" : ""}"
          data-slot-idx="${idx}"
          title="${val ? "Bấm để bỏ từ này ra khỏi ô trống" : "Bấm chọn ô trống này"}"
        >${label}</button>`;
      });

    return `
      ${renderContextBoxHtml(q)}
      <div class="word-bank-box">
        <span class="word-bank-label">Các cụm từ cho trước:</span>
        <div class="word-bank-chips">${chipsHtml}</div>
      </div>
      <div class="wb-passage">${passageHtml}</div>
      <div class="wb-hint">💡 Mẹo: Bấm vào 1 cụm từ ở khung trên để điền vào ô đang chọn, hoặc bấm vào ô đã điền để lấy từ ra.</div>
    `;
  }

  // Dạng 5: Chọn Đúng / Sai cho các mệnh đề
  function renderTrueFalse(q) {
    const ansObj = state.answers[q.id] || {};
    const trueLabel = q.trueLabel || "Đúng (Đ)";
    const falseLabel = q.falseLabel || "Sai (S)";
    const rowsHtml = q.statements
      .map((st, idx) => {
        const val = ansObj[st.id];
        const rowLabel = st.label ? `${escapeHtml(st.label)})` : `${idx + 1}.`;
        return `
          <div class="tf-row" data-st-id="${escapeHtml(st.id)}">
            <div class="tf-text">
              <span class="tf-index">${rowLabel}</span>${escapeHtml(st.text)}
            </div>
            <div class="tf-buttons">
              <button
                type="button"
                class="tf-btn ${val === true ? "is-selected-true" : ""}"
                data-st-id="${escapeHtml(st.id)}"
                data-val="true"
              >
                ${escapeHtml(trueLabel)}
              </button>
              <button
                type="button"
                class="tf-btn ${val === false ? "is-selected-false" : ""}"
                data-st-id="${escapeHtml(st.id)}"
                data-val="false"
              >
                ${escapeHtml(falseLabel)}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      ${renderContextBoxHtml(q)}
      <div class="tf-list">${rowsHtml}</div>
    `;
  }

  // Dạng 6: Nối câu ở 2 bảng
  function renderMatching(q) {
    const pairs = state.answers[q.id] || {};
    const sel = uiState.matchingSelected[q.id] || null;

    const rightToLeft = {};
    q.left.forEach((l, idx) => {
      const rId = pairs[l.id];
      if (rId) {
        rightToLeft[rId] = {
          leftId: l.id,
          color: MATCH_COLORS[idx % MATCH_COLORS.length]
        };
      }
    });

    const leftHtml = q.left
      .map((item, idx) => {
        const color = MATCH_COLORS[idx % MATCH_COLORS.length];
        const pairedRightId = pairs[item.id];
        const isActive = sel && sel.side === "left" && sel.id === item.id;
        const styleAttr = pairedRightId
          ? `style="border-color: ${color}; background: ${color}12;"`
          : "";
        const tagHtml = pairedRightId
          ? `<span class="match-pair-tag" style="background: ${color};">→ ${escapeHtml(pairedRightId)}</span>`
          : "";

        return `
          <button
            type="button"
            class="match-node ${isActive ? "is-active" : ""}"
            data-side="left"
            data-node-id="${escapeHtml(item.id)}"
            ${styleAttr}
          >
            <span class="match-id-badge" ${pairedRightId ? `style="background:${color};color:#fff;"` : ""}>
              ${escapeHtml(item.id)}
            </span>
            <span>${escapeHtml(item.text)}</span>
            ${tagHtml}
          </button>
        `;
      })
      .join("");

    const rightHtml = q.right
      .map((item) => {
        const matchInfo = rightToLeft[item.id];
        const isActive = sel && sel.side === "right" && sel.id === item.id;
        const styleAttr = matchInfo
          ? `style="border-color: ${matchInfo.color}; background: ${matchInfo.color}12;"`
          : "";
        const tagHtml = matchInfo
          ? `<span class="match-pair-tag" style="background: ${matchInfo.color};">${escapeHtml(matchInfo.leftId)} ←</span>`
          : "";

        return `
          <button
            type="button"
            class="match-node ${isActive ? "is-active" : ""}"
            data-side="right"
            data-node-id="${escapeHtml(item.id)}"
            ${styleAttr}
          >
            <span class="match-id-badge" ${matchInfo ? `style="background:${matchInfo.color};color:#fff;"` : ""}>
              ${escapeHtml(item.id)}
            </span>
            <span>${escapeHtml(item.text)}</span>
            ${tagHtml}
          </button>
        `;
      })
      .join("");

    return `
      ${renderContextBoxHtml(q)}
      <div class="matching-instruction">
        <span>👉 Bấm 1 ô ở Cột A, sau đó bấm 1 ô ở Cột B để nối thành cặp.</span>
        <button type="button" class="matching-clear-btn" data-action="clear-matching">
          Xóa các đường nối
        </button>
      </div>
      <div class="matching-stage" data-matching-stage="${escapeHtml(q.id)}">
        <svg class="matching-svg" aria-hidden="true"></svg>
        <div class="matching-col matching-col-left">
          <div class="matching-col-title">${escapeHtml(q.leftTitle || "Cột A")}</div>
          ${leftHtml}
        </div>
        <div class="matching-gap" aria-hidden="true"></div>
        <div class="matching-col matching-col-right">
          <div class="matching-col-title">${escapeHtml(q.rightTitle || "Cột B")}</div>
          ${rightHtml}
        </div>
      </div>
    `;
  }

  // Dạng 7: Tự luận gồm các câu hỏi nhỏ (chỉ hiển thị đáp án tham khảo từ đề cương)
  function renderEssay(q) {
    const ansObj = state.answers[q.id] || {};
    const contextHtml = q.contextBox
      ? `<div class="context-box">${escapeHtml(q.contextBox)}</div>`
      : "";

    const subsHtml = q.subQuestions
      .map((sq) => {
        const val = ansObj[sq.id] || "";
        const labelHtml = sq.label
          ? `<span class="essay-sub-label">${escapeHtml(sq.label)}</span>`
          : "";
        const promptHtml =
          sq.label || sq.prompt
            ? `<p class="essay-sub-prompt">${labelHtml}${escapeHtml(sq.prompt || "")}</p>`
            : "";

        return `
          <div class="essay-sub-card" data-sub-id="${escapeHtml(sq.id)}">
            ${promptHtml}
            <div class="essay-sub-grid">
              <div class="essay-student-col">
                <div class="essay-student-col-title">Bài làm của em</div>
                <textarea
                  class="essay-textarea"
                  data-sub-id="${escapeHtml(sq.id)}"
                  placeholder="${escapeHtml(sq.placeholder || "Em hãy viết câu trả lời vào đây...")}"
                >${escapeHtml(val)}</textarea>
                <div class="essay-empty-note">Em chưa viết câu trả lời cho ý này.</div>
              </div>
              <aside class="essay-ref-box" aria-label="Đáp án tham khảo">
                <h4 class="essay-ref-title">💡 Đáp án tham khảo</h4>
                <p class="essay-ref-text">${escapeHtml(sq.sampleAnswer)}</p>
              </aside>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      ${renderMediaHtml(q)}
      ${contextHtml}
      <div class="essay-sub-list">${subsHtml}</div>
    `;
  }

  // Render toàn bộ khung đề cương của môn hiện tại
  function renderQuiz() {
    disconnectMatchingResizeObservers();

    dom.quizContainer.innerHTML = currentSubject.sections
      .map((sec, sIdx) => {
        const isEssaySection =
          sec.questions.length > 0 && sec.questions.every((q) => q.type === "essay");
        const questionsHtml = sec.questions
          .map((q) => {
            const isEssay = q.type === "essay";
            const badgeText = q.numberLabel || `Câu ${q._number}`;
            return `
              <article class="question-card" id="card_${escapeHtml(q.id)}" data-qid="${escapeHtml(q.id)}" data-type="${escapeHtml(q.type)}">
                <div class="question-head">
                  <div class="question-meta">
                    <span class="question-number">${escapeHtml(badgeText)}</span>
                    <span class="question-type-tag">${escapeHtml(q.typeLabel || "")}</span>
                  </div>
                  <span class="question-status-badge" id="badge_${escapeHtml(q.id)}"></span>
                </div>
                <p class="question-prompt">${escapeHtml(q.prompt)}</p>
                <div class="question-layout">
                  <div class="student-column">
                    ${isEssay ? "" : '<div class="column-heading">Bài làm của em</div>'}
                    <div class="question-interactive" id="interactive_${escapeHtml(q.id)}">
                      ${renderQuestionBody(q)}
                    </div>
                  </div>
                  ${isEssay ? "" : `<aside class="answer-column" id="answer_${escapeHtml(q.id)}" aria-label="Đáp án và kết quả"></aside>`}
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="quiz-section" id="${escapeHtml(sec.id)}">
            <div class="section-header ${isEssaySection || sIdx === 1 ? "section-essay" : ""}">
              <span class="section-badge">${escapeHtml(sec.badge)}</span>
              <div>
                <h2 class="section-title">${escapeHtml(sec.title)}</h2>
                ${sec.description ? `<p class="section-desc">${escapeHtml(sec.description)}</p>` : ""}
              </div>
            </div>
            <div class="question-list">
              ${questionsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    attachInteractiveEvents();
    setupMatchingResizeObservers();
    requestAnimationFrame(drawAllMatchingLines);
  }

  // -------------------------------------------------------------------
  // Vẽ đường nối SVG cho dạng bài Matching
  // -------------------------------------------------------------------
  function drawMatchingLinesForQuestion(q) {
    const stage = document.querySelector(`[data-matching-stage="${q.id}"]`);
    if (!stage) return;
    const svg = stage.querySelector(".matching-svg");
    if (!svg) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0) return;

    const pairs = state.answers[q.id] || {};
    const paths = [];

    q.left.forEach((leftItem, idx) => {
      const rightId = pairs[leftItem.id];
      if (!rightId) return;

      const leftEl = stage.querySelector(`.match-node[data-side="left"][data-node-id="${leftItem.id}"]`);
      const rightEl = stage.querySelector(`.match-node[data-side="right"][data-node-id="${rightId}"]`);
      if (!leftEl || !rightEl) return;

      const lRect = leftEl.getBoundingClientRect();
      const rRect = rightEl.getBoundingClientRect();

      const x1 = lRect.right - stageRect.left;
      const y1 = lRect.top + lRect.height / 2 - stageRect.top;
      const x2 = rRect.left - stageRect.left;
      const y2 = rRect.top + rRect.height / 2 - stageRect.top;

      const cpOffset = Math.max(20, (x2 - x1) * 0.45);
      const d = `M ${x1} ${y1} C ${x1 + cpOffset} ${y1}, ${x2 - cpOffset} ${y2}, ${x2} ${y2}`;

      let stroke = MATCH_COLORS[idx % MATCH_COLORS.length];
      let dash = "";
      if (state.submitted) {
        const isCorrect = q.answers[leftItem.id] === rightId;
        stroke = isCorrect ? "#16a34a" : "#dc2626";
        dash = isCorrect ? "" : 'stroke-dasharray="7 5"';
      }

      paths.push(`
        <path d="${d}" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round" ${dash} />
        <circle cx="${x1}" cy="${y1}" r="5" fill="${stroke}" />
        <circle cx="${x2}" cy="${y2}" r="5" fill="${stroke}" />
      `);
    });

    svg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
    svg.innerHTML = paths.join("");
  }

  function drawAllMatchingLines() {
    allQuestions
      .filter((q) => q.type === "matching")
      .forEach(drawMatchingLinesForQuestion);
  }

  function disconnectMatchingResizeObservers() {
    activeResizeObservers.forEach((ro) => ro.disconnect());
    activeResizeObservers = [];
  }

  function setupMatchingResizeObservers() {
    if (typeof ResizeObserver === "undefined") return;
    allQuestions
      .filter((q) => q.type === "matching")
      .forEach((q) => {
        const stage = document.querySelector(`[data-matching-stage="${q.id}"]`);
        if (!stage) return;
        const ro = new ResizeObserver(() => drawMatchingLinesForQuestion(q));
        ro.observe(stage);
        activeResizeObservers.push(ro);
      });
  }

  // -------------------------------------------------------------------
  // Gắn sự kiện tương tác cho từng dạng bài
  // -------------------------------------------------------------------
  function rerenderSingleQuestion(q) {
    const container = document.getElementById(`interactive_${q.id}`);
    if (!container) return;
    container.innerHTML = renderQuestionBody(q);
    attachQuestionEvents(q);
    if (q.type === "matching") {
      requestAnimationFrame(() => drawMatchingLinesForQuestion(q));
    }
    if (state.submitted) {
      applySubmittedStateToQuestion(q);
    }
  }

  function attachQuestionEvents(q) {
    const card = document.getElementById(`card_${q.id}`);
    if (!card) return;

    if (q.type === "multiple_choice" || q.type === "image_choice") {
      card.querySelectorAll(".mc-option input").forEach((input) => {
        input.addEventListener("change", () => {
          if (state.submitted) return;
          state.answers[q.id] = input.value;
          card.querySelectorAll(".mc-option").forEach((optEl) => {
            optEl.classList.toggle("is-selected", optEl.dataset.optionId === input.value);
          });
          saveCurrentSubjectState();
          updateProgress();
        });
      });
    }

    if (q.type === "multi_select") {
      card.querySelectorAll(".mc-option input").forEach((input) => {
        input.addEventListener("change", () => {
          if (state.submitted) return;
          const current = new Set(Array.isArray(state.answers[q.id]) ? state.answers[q.id] : []);
          if (input.checked) current.add(input.value);
          else current.delete(input.value);
          state.answers[q.id] = Array.from(current);
          card.querySelectorAll(".mc-option").forEach((optEl) => {
            optEl.classList.toggle("is-selected", current.has(optEl.dataset.optionId));
          });
          saveCurrentSubjectState();
          updateProgress();
        });
      });
    }

    if (q.type === "image_fill") {
      card.querySelectorAll(".fill-input").forEach((input) => {
        input.addEventListener("input", () => {
          if (state.submitted) return;
          const bId = input.dataset.blankId;
          state.answers[q.id][bId] = input.value;
          saveCurrentSubjectState();
          updateProgress();
        });
      });
    }

    if (q.type === "word_bank") {
      const assignWordToSlot = (slotIdx, word) => {
        const arr = state.answers[q.id];
        arr[slotIdx] = word;
        const nextEmpty = arr.findIndex((v) => !v);
        uiState.wordBankActiveSlot[q.id] = nextEmpty >= 0 ? nextEmpty : slotIdx;
        saveCurrentSubjectState();
        updateProgress();
        rerenderSingleQuestion(q);
      };

      card.querySelectorAll(".word-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          if (state.submitted) return;
          const word = chip.dataset.word;
          const arr = state.answers[q.id];

          if (chip.classList.contains("is-used")) {
            const idx = arr.lastIndexOf(word);
            if (idx >= 0) {
              arr[idx] = "";
              uiState.wordBankActiveSlot[q.id] = idx;
              saveCurrentSubjectState();
              updateProgress();
              rerenderSingleQuestion(q);
            }
            return;
          }

          let targetSlot = uiState.wordBankActiveSlot[q.id];
          if (targetSlot === undefined || targetSlot < 0 || targetSlot >= arr.length) {
            targetSlot = arr.findIndex((v) => !v);
            if (targetSlot < 0) targetSlot = 0;
          }
          assignWordToSlot(targetSlot, word);
        });

        chip.addEventListener("dragstart", (e) => {
          if (state.submitted || chip.classList.contains("is-used")) {
            e.preventDefault();
            return;
          }
          e.dataTransfer.setData("text/plain", chip.dataset.word);
        });
      });

      card.querySelectorAll(".wb-slot").forEach((slotBtn) => {
        const slotIdx = Number(slotBtn.dataset.slotIdx);

        slotBtn.addEventListener("click", () => {
          if (state.submitted) return;
          const arr = state.answers[q.id];
          if (arr[slotIdx]) {
            arr[slotIdx] = "";
            uiState.wordBankActiveSlot[q.id] = slotIdx;
            saveCurrentSubjectState();
            updateProgress();
            rerenderSingleQuestion(q);
          } else {
            uiState.wordBankActiveSlot[q.id] = slotIdx;
            rerenderSingleQuestion(q);
          }
        });

        slotBtn.addEventListener("dragover", (e) => {
          if (state.submitted) return;
          e.preventDefault();
          slotBtn.classList.add("is-dragover");
        });

        slotBtn.addEventListener("dragleave", () => {
          slotBtn.classList.remove("is-dragover");
        });

        slotBtn.addEventListener("drop", (e) => {
          if (state.submitted) return;
          e.preventDefault();
          slotBtn.classList.remove("is-dragover");
          const word = e.dataTransfer.getData("text/plain");
          if (word) assignWordToSlot(slotIdx, word);
        });
      });
    }

    if (q.type === "true_false") {
      card.querySelectorAll(".tf-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.submitted) return;
          const stId = btn.dataset.stId;
          const val = btn.dataset.val === "true";
          state.answers[q.id][stId] = val;
          saveCurrentSubjectState();
          updateProgress();
          rerenderSingleQuestion(q);
        });
      });
    }

    if (q.type === "matching") {
      const clearBtn = card.querySelector('[data-action="clear-matching"]');
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          if (state.submitted) return;
          state.answers[q.id] = {};
          uiState.matchingSelected[q.id] = null;
          saveCurrentSubjectState();
          updateProgress();
          rerenderSingleQuestion(q);
        });
      }

      card.querySelectorAll(".match-node").forEach((node) => {
        node.addEventListener("click", () => {
          if (state.submitted) return;
          const side = node.dataset.side;
          const nodeId = node.dataset.nodeId;
          const currentSel = uiState.matchingSelected[q.id];
          const pairs = state.answers[q.id];

          if (!currentSel) {
            uiState.matchingSelected[q.id] = { side, id: nodeId };
            rerenderSingleQuestion(q);
            return;
          }

          if (currentSel.side === side && currentSel.id === nodeId) {
            uiState.matchingSelected[q.id] = null;
            rerenderSingleQuestion(q);
            return;
          }

          if (currentSel.side === side) {
            uiState.matchingSelected[q.id] = { side, id: nodeId };
            rerenderSingleQuestion(q);
            return;
          }

          const leftId = side === "left" ? nodeId : currentSel.id;
          const rightId = side === "right" ? nodeId : currentSel.id;

          if (pairs[leftId] === rightId) {
            delete pairs[leftId];
          } else {
            Object.keys(pairs).forEach((k) => {
              if (pairs[k] === rightId) delete pairs[k];
            });
            pairs[leftId] = rightId;
          }

          uiState.matchingSelected[q.id] = null;
          saveCurrentSubjectState();
          updateProgress();
          rerenderSingleQuestion(q);
        });
      });
    }

    if (q.type === "essay") {
      card.querySelectorAll(".essay-textarea").forEach((ta) => {
        ta.addEventListener("input", () => {
          if (state.submitted) return;
          const subId = ta.dataset.subId;
          state.answers[q.id][subId] = ta.value;
          saveCurrentSubjectState();
          updateProgress();
        });
      });
    }
  }

  function attachInteractiveEvents() {
    allQuestions.forEach(attachQuestionEvents);
  }

  // -------------------------------------------------------------------
  // Hiển thị kết quả & đáp án bên cạnh từng câu sau khi nộp bài
  // (Chỉ hiển thị đúng đáp án có trong đề cương, không thêm giải thích)
  // -------------------------------------------------------------------
  function applySubmittedStateToQuestion(q) {
    const card = document.getElementById(`card_${q.id}`);
    const badge = document.getElementById(`badge_${q.id}`);
    const answerCol = document.getElementById(`answer_${q.id}`);
    if (!card || !badge) return;

    const result = gradeQuestion(q);

    card.classList.add("is-submitted");
    card.classList.remove("status-correct", "status-wrong", "status-partial", "status-reference");

    card.querySelectorAll("input, textarea, button").forEach((el) => {
      el.disabled = true;
    });

    if (result.isEssay) {
      card.classList.add("status-reference");
      badge.className = "question-status-badge badge-reference";
      badge.textContent = "💡 Xem đáp án tham khảo bên cạnh";

      q.subQuestions.forEach((sq) => {
        const subCard = card.querySelector(`.essay-sub-card[data-sub-id="${sq.id}"]`);
        if (!subCard) return;
        const val = normalizeText(state.answers[q.id] && state.answers[q.id][sq.id]);
        const emptyNote = subCard.querySelector(".essay-empty-note");
        if (emptyNote) {
          emptyNote.classList.toggle("show-empty", val.length === 0);
        }
      });
      return;
    }

    card.classList.add(`status-${result.status}`);
    if (result.status === "correct") {
      badge.className = "question-status-badge badge-correct";
      badge.textContent =
        result.total > 1 ? `✓ Đúng hết (${result.correct}/${result.total} ý)` : "✓ Chính xác!";
    } else if (result.status === "partial") {
      badge.className = "question-status-badge badge-partial";
      badge.textContent = `⚡ Đúng ${result.correct}/${result.total} ý`;
    } else {
      badge.className = "question-status-badge badge-wrong";
      badge.textContent =
        result.total > 1 ? `✗ Đúng 0/${result.total} ý` : "✗ Chưa đúng";
    }

    if (q.type === "multiple_choice" || q.type === "image_choice") {
      const userAns = state.answers[q.id] || "";
      const correctOpt = q.options.find((o) => o.id === q.answer);
      const userOpt = q.options.find((o) => o.id === userAns);

      card.querySelectorAll(".mc-option").forEach((optEl) => {
        optEl.classList.add("is-locked");
        const id = optEl.dataset.optionId;
        if (id === q.answer) optEl.classList.add("is-correct-choice");
        else if (id === userAns && userAns !== q.answer) optEl.classList.add("is-wrong-choice");
      });

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">
          ${result.status === "correct" ? "✅ Kết quả: Chính xác!" : "❌ Kết quả: Chưa đúng"}
        </h3>
        <ul class="answer-key-list">
          <li class="answer-key-item ${result.status === "correct" ? "item-ok" : "item-bad"}">
            <span><strong>Em chọn:</strong> ${userOpt ? `${escapeHtml(userOpt.id)}. ${escapeHtml(userOpt.text)}` : "<em>Chưa chọn</em>"}</span>
            <span class="mini-pill ${result.status === "correct" ? "ok" : "bad"}">${result.status === "correct" ? "Đúng" : "Sai"}</span>
          </li>
          <li class="answer-key-item item-ok">
            <span><strong>Đáp án đúng:</strong> ${correctOpt ? `${escapeHtml(correctOpt.id)}. ${escapeHtml(correctOpt.text)}` : escapeHtml(q.answer)}</span>
          </li>
        </ul>
      `;
    }

    if (q.type === "multi_select") {
      card.querySelectorAll(".mc-option").forEach((optEl) => {
        optEl.classList.add("is-locked");
        const id = optEl.dataset.optionId;
        const isSel = result.selectedSet.has(id);
        const isRight = result.correctSet.has(id);
        if (isSel && isRight) optEl.classList.add("is-correct-choice");
        else if (isSel && !isRight) optEl.classList.add("is-wrong-choice");
        else if (!isSel && isRight) optEl.classList.add("is-missed-choice");
      });

      const items = [];
      q.options.forEach((opt) => {
        const isRight = result.correctSet.has(opt.id);
        const isSel = result.selectedSet.has(opt.id);
        if (isRight) {
          items.push(`
            <li class="answer-key-item ${isSel ? "item-ok" : "item-bad"}">
              <span><strong>[✕]</strong> ${escapeHtml(opt.text)}</span>
              <span class="mini-pill ${isSel ? "ok" : "bad"}">${isSel ? "✓ Đúng" : "✗ Chưa chọn"}</span>
            </li>
          `);
        } else if (isSel) {
          items.push(`
            <li class="answer-key-item item-bad">
              <span>${escapeHtml(opt.text)}<br/><small>Em đã đánh dấu X (không nên chọn)</small></span>
              <span class="mini-pill bad">✗ Sai</span>
            </li>
          `);
        }
      });

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">📋 Các ý cần đánh dấu X (${result.correct}/${result.total} ý)</h3>
        <ul class="answer-key-list">${items.join("")}</ul>
      `;
    }

    if (q.type === "image_fill") {
      const itemsHtml = result.details
        .map((d) => {
          const fillItem = card.querySelector(`.fill-item[data-blank-id="${d.blank.id}"]`);
          if (fillItem) {
            fillItem.classList.add(d.ok ? "is-ok" : "is-bad");
            const mini = fillItem.querySelector(".fill-mini-status");
            if (mini) {
              mini.innerHTML = d.ok
                ? '<span class="mini-pill ok">✓ Đúng</span>'
                : '<span class="mini-pill bad">✗ Sai</span>';
            }
          }
          return `
            <li class="answer-key-item ${d.ok ? "item-ok" : "item-bad"}">
              <span>
                <strong>${escapeHtml(d.blank.label)}</strong> ${escapeHtml(d.blank.displayAnswer || d.blank.accepts[0])}
                ${!d.ok ? `<br/><small>Em điền: ${d.userRaw ? escapeHtml(d.userRaw) : "<em>(trống)</em>"}</small>` : ""}
              </span>
              <span class="mini-pill ${d.ok ? "ok" : "bad"}">${d.ok ? "✓ Đúng" : "✗ Sai"}</span>
            </li>
          `;
        })
        .join("");

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">📋 Đáp án đúng (${result.correct}/${result.total} ô)</h3>
        <ul class="answer-key-list">${itemsHtml}</ul>
      `;
    }

    if (q.type === "word_bank") {
      const itemsHtml = result.details
        .map((d) => {
          const slotBtn = card.querySelector(`.wb-slot[data-slot-idx="${d.idx}"]`);
          if (slotBtn) {
            slotBtn.classList.remove("is-active");
            slotBtn.classList.add(d.ok ? "is-ok" : "is-bad");
          }
          return `
            <li class="answer-key-item ${d.ok ? "item-ok" : "item-bad"}">
              <span>
                <strong>Ô (${d.idx + 1}):</strong> ${escapeHtml(d.expected)}
                ${!d.ok ? `<br/><small>Em điền: ${d.userVal ? escapeHtml(d.userVal) : "<em>(trống)</em>"}</small>` : ""}
              </span>
              <span class="mini-pill ${d.ok ? "ok" : "bad"}">${d.ok ? "✓ Đúng" : "✗ Sai"}</span>
            </li>
          `;
        })
        .join("");

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">📋 Đáp án đúng (${result.correct}/${result.total} ô)</h3>
        <ul class="answer-key-list">${itemsHtml}</ul>
      `;
    }

    if (q.type === "true_false") {
      const trueLabel = q.trueLabel || "Đúng (Đ)";
      const falseLabel = q.falseLabel || "Sai (S)";
      const itemsHtml = result.details
        .map((d) => {
          const row = card.querySelector(`.tf-row[data-st-id="${d.st.id}"]`);
          if (row) {
            row.classList.add(d.ok ? "is-ok" : "is-bad");
            const selectedBtn = row.querySelector(
              `.tf-btn[data-val="${d.userVal === true ? "true" : d.userVal === false ? "false" : "none"}"]`
            );
            if (selectedBtn) {
              selectedBtn.classList.remove("is-selected-true", "is-selected-false");
              selectedBtn.classList.add(d.ok ? "is-ok-selected" : "is-bad-selected");
            }
          }
          const ansText = d.st.answer ? trueLabel : falseLabel;
          const userText =
            d.userVal === true ? trueLabel : d.userVal === false ? falseLabel : "Chưa chọn";
          const stTitle = d.st.label ? `${escapeHtml(d.st.label)})` : `Ý ${d.idx + 1}`;
          return `
            <li class="answer-key-item ${d.ok ? "item-ok" : "item-bad"}">
              <span>
                <strong>${stTitle}</strong> ${escapeHtml(ansText)}
                ${!d.ok ? `<br/><small>Em chọn: ${escapeHtml(userText)}</small>` : ""}
              </span>
              <span class="mini-pill ${d.ok ? "ok" : "bad"}">${d.ok ? "✓ Đúng" : "✗ Sai"}</span>
            </li>
          `;
        })
        .join("");

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">📋 Đáp án (${result.correct}/${result.total} ý)</h3>
        <ul class="answer-key-list">${itemsHtml}</ul>
      `;
    }

    if (q.type === "matching") {
      const rightMap = {};
      q.right.forEach((r) => {
        rightMap[r.id] = r.text;
      });

      const itemsHtml = result.details
        .map((d) => {
          const leftNode = card.querySelector(
            `.match-node[data-side="left"][data-node-id="${d.leftItem.id}"]`
          );
          if (leftNode) {
            leftNode.classList.add(d.ok ? "is-ok" : "is-bad");
          }
          return `
            <li class="answer-key-item ${d.ok ? "item-ok" : "item-bad"}">
              <span>
                <strong>${escapeHtml(d.leftItem.id)} → ${escapeHtml(d.expectedRightId)}:</strong>
                ${escapeHtml(d.leftItem.text)} — ${escapeHtml(rightMap[d.expectedRightId] || "")}
                ${!d.ok ? `<br/><small>Em nối: ${d.userRightId ? `${escapeHtml(d.leftItem.id)} → ${escapeHtml(d.userRightId)}` : "<em>Chưa nối</em>"}</small>` : ""}
              </span>
              <span class="mini-pill ${d.ok ? "ok" : "bad"}">${d.ok ? "✓ Đúng" : "✗ Sai"}</span>
            </li>
          `;
        })
        .join("");

      answerCol.innerHTML = `
        <h3 class="answer-panel-title">📋 Các cặp nối đúng (${result.correct}/${result.total} cặp)</h3>
        <ul class="answer-key-list">${itemsHtml}</ul>
      `;
    }
  }

  function renderResultBanner() {
    let totalCorrectItems = 0;
    let totalAutoItems = 0;
    let totalEssayFilled = 0;
    let totalEssaySub = 0;

    allQuestions.forEach((q) => {
      const r = gradeQuestion(q);
      if (r.isEssay) {
        totalEssayFilled += r.filledCount;
        totalEssaySub += r.totalSub;
      } else {
        totalCorrectItems += r.correct;
        totalAutoItems += r.total;
      }
    });

    const pct = totalAutoItems > 0 ? Math.round((totalCorrectItems / totalAutoItems) * 100) : 100;
    const nameGreeting = profile.studentName ? ` ${profile.studentName}` : "";

    let stars = "⭐⭐⭐";
    let headline = `Hoan hô${nameGreeting}! Em làm bài rất tốt!`;
    const msg =
      "Đáp án đúng/sai và đáp án tham khảo đã hiện ngay bên cạnh mỗi câu để em xem lại.";

    if (pct === 100) {
      stars = "🌟🌟🌟🌟🌟";
      headline = `Xuất sắc tuyệt đối${nameGreeting}!`;
    } else if (pct >= 80) {
      stars = "⭐⭐⭐⭐";
      headline = `Giỏi lắm${nameGreeting}! Em làm rất tốt!`;
    } else if (pct >= 50) {
      stars = "⭐⭐⭐";
      headline = `Khá tốt rồi${nameGreeting}! Cố gắng thêm chút nữa nhé!`;
    } else {
      stars = "⭐⭐";
      headline = `Cố lên nhé${nameGreeting}! Hãy xem kỹ đáp án bên cạnh để ôn lại nào!`;
    }

    dom.resultStars.textContent = stars;
    dom.resultHeadline.textContent = headline;
    dom.resultMessage.textContent = msg;

    const statsParts = [];
    if (totalAutoItems > 0) {
      statsParts.push(
        `<span class="stat-chip">✅ Phần chấm tự động: Đúng ${totalCorrectItems} / ${totalAutoItems} ý (${pct}%)</span>`
      );
    }
    if (totalEssaySub > 0) {
      statsParts.push(
        `<span class="stat-chip stat-essay">📝 Phần tự luận: Đã viết ${totalEssayFilled} / ${totalEssaySub} ý (xem đáp án tham khảo bên cạnh)</span>`
      );
    }
    dom.resultStats.innerHTML = statsParts.join("");
    dom.resultBanner.classList.remove("hidden");
  }

  function applySubmittedView(scrollToTop) {
    state.submitted = true;
    saveCurrentSubjectState();

    uiState.matchingSelected = {};
    allQuestions.forEach((q) => {
      if (q.type === "matching" || q.type === "word_bank") {
        rerenderSingleQuestion(q);
      } else {
        applySubmittedStateToQuestion(q);
      }
    });

    renderResultBanner();
    dom.submitFooter.classList.add("hidden");
    dom.stickySubmitBtn.textContent = "Xem tổng kết";

    requestAnimationFrame(() => {
      drawAllMatchingLines();
      setTimeout(drawAllMatchingLines, 120);
    });

    if (scrollToTop) {
      dom.resultBanner.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function enterEditMode() {
    state.submitted = false;
    saveCurrentSubjectState();
    dom.resultBanner.classList.add("hidden");
    dom.submitFooter.classList.remove("hidden");
    dom.stickySubmitBtn.textContent = "Nộp bài";
    renderQuiz();
    updateProgress();
  }

  function resetAll() {
    state.submitted = false;
    state.answers = {};
    uiState.wordBankActiveSlot = {};
    uiState.matchingSelected = {};
    initDefaultAnswersFor(allQuestions, state.answers);
    saveCurrentSubjectState();
    dom.resultBanner.classList.add("hidden");
    dom.submitFooter.classList.remove("hidden");
    dom.stickySubmitBtn.textContent = "Nộp bài";
    renderQuiz();
    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------------------
  // Hộp thoại xác nhận dùng chung (nộp bài chưa đủ hoặc làm lại)
  // -------------------------------------------------------------------
  let pendingModalAction = null;

  function openConfirmModal({ title, desc, cancelText, confirmText, onConfirm }) {
    dom.modalTitle.textContent = title;
    dom.modalDesc.textContent = desc;
    dom.modalCancelBtn.textContent = cancelText;
    dom.modalConfirmBtn.textContent = confirmText;
    pendingModalAction = onConfirm;
    dom.confirmModal.classList.remove("hidden");
  }

  function closeConfirmModal() {
    dom.confirmModal.classList.add("hidden");
    pendingModalAction = null;
  }

  function hasAnyAnswer() {
    return allQuestions.some((q) => {
      const ans = state.answers[q.id];
      if (!ans) return false;
      if (typeof ans === "string") return ans.trim().length > 0;
      if (Array.isArray(ans)) return ans.some((v) => Boolean(v));
      if (typeof ans === "object") {
        return Object.values(ans).some((v) =>
          typeof v === "boolean" ? true : String(v ?? "").trim().length > 0
        );
      }
      return false;
    });
  }

  function handleResetRequest() {
    if (!hasAnyAnswer() && !state.submitted) {
      resetAll();
      return;
    }
    openConfirmModal({
      title: "Làm lại từ đầu?",
      desc: `Tất cả câu trả lời môn ${currentSubject.subjectName || "này"} sẽ được xóa để em làm lại từ đầu nhé.`,
      cancelText: "Giữ lại bài làm",
      confirmText: "Đồng ý làm lại",
      onConfirm: resetAll
    });
  }

  function handleSubmitRequest() {
    if (state.submitted) {
      dom.resultBanner.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const unanswered = allQuestions.filter((q) => !isQuestionCompleted(q));
    if (unanswered.length > 0) {
      const listNums = unanswered.map((q) => q.numberLabel || `Câu ${q._number}`).join(", ");
      openConfirmModal({
        title: "Em vẫn còn câu chưa làm!",
        desc: `Em còn ${unanswered.length} câu chưa hoàn thành đủ (${listNums}). Em muốn quay lại làm tiếp hay vẫn nộp bài ngay?`,
        cancelText: "Quay lại làm tiếp",
        confirmText: "Vẫn nộp bài",
        onConfirm: () => applySubmittedView(true)
      });
    } else {
      applySubmittedView(true);
    }
  }

  // -------------------------------------------------------------------
  // Khởi tạo ứng dụng
  // -------------------------------------------------------------------
  function bindGlobalEvents() {
    dom.studentName.addEventListener("input", () => {
      profile.studentName = dom.studentName.value;
      saveProfile();
    });

    dom.studentClass.addEventListener("input", () => {
      profile.studentClass = dom.studentClass.value;
      saveProfile();
    });

    dom.mainSubmitBtn.addEventListener("click", handleSubmitRequest);
    dom.stickySubmitBtn.addEventListener("click", handleSubmitRequest);

    dom.modalCancelBtn.addEventListener("click", closeConfirmModal);

    dom.confirmModal.addEventListener("click", (e) => {
      if (e.target === dom.confirmModal) {
        closeConfirmModal();
      }
    });

    dom.modalConfirmBtn.addEventListener("click", () => {
      const action = pendingModalAction;
      closeConfirmModal();
      if (typeof action === "function") action();
    });

    dom.editAgainBtn.addEventListener("click", enterEditMode);
    dom.resetBtn.addEventListener("click", handleResetRequest);
    dom.footerResetBtn.addEventListener("click", handleResetRequest);
    dom.printBtn.addEventListener("click", () => window.print());

    window.addEventListener("resize", () => {
      requestAnimationFrame(drawAllMatchingLines);
    });
  }

  loadProfile();
  bindGlobalEvents();
  selectSubjectById(resolveInitialSubjectId(), false);
})();
