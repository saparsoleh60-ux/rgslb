const STORAGE_KEY = "ruang-guru-slb-bank-soal";

const ADAPTATION_TEMPLATES = {
  "Umum ABK": {
    instruction: "Bacalah soal dengan pelan. Jika perlu, minta guru membacakan ulang satu kali.",
    support: "Gunakan kalimat singkat, satu langkah per instruksi, dan contoh konkret."
  },
  "Tunagrahita Ringan": {
    instruction: "Kerjakan soal satu per satu. Perhatikan contoh sebelum menjawab.",
    support: "Pilihan jawaban sedikit, kalimat sederhana, dan bantuan benda konkret bila diperlukan."
  },
  "Tunagrahita Sedang": {
    instruction: "Dengarkan petunjuk guru, lalu jawab soal yang ditunjuk secara bertahap.",
    support: "Gunakan soal sangat singkat, visual jelas, pengulangan, dan pendampingan verbal."
  },
  Tunarungu: {
    instruction: "Perhatikan kata kunci, gambar, dan contoh pada soal sebelum menjawab.",
    support: "Gunakan instruksi lugas, minim idiom, dan dukungan visual yang kuat."
  },
  Tunanetra: {
    instruction: "Dengarkan soal dengan saksama atau gunakan media akses yang tersedia.",
    support: "Siapkan alternatif audio, braille, atau deskripsi verbal yang rinci."
  },
  Tunadaksa: {
    instruction: "Jawab dengan cara yang paling nyaman dan sesuai bantuan yang tersedia.",
    support: "Sediakan waktu tambahan, alat bantu tulis/klik, dan fleksibilitas respons."
  },
  Autisme: {
    instruction: "Baca petunjuk singkat, fokus pada satu soal, lalu lanjut ke soal berikutnya.",
    support: "Gunakan pola soal konsisten, minim distraksi, dan petunjuk visual yang terstruktur."
  },
  "Hambatan Belajar Spesifik": {
    instruction: "Bacalah soal dengan teliti dan tandai kata penting sebelum menjawab.",
    support: "Gunakan font jelas, frasa sederhana, dan pecah informasi menjadi bagian kecil."
  }
};

const state = {
  packageTitle: "",
  school: "",
  subject: "",
  phase: "",
  semester: "Ganjil",
  topic: "",
  specialNeed: "Umum ABK",
  adaptationLevel: "Ringan",
  assessmentGoal: "",
  instructions: "",
  currentQuestionId: null,
  questionType: "Pilihan Ganda",
  difficulty: "Mudah",
  indicator: "",
  points: 10,
  stimulus: "",
  prompt: "",
  options: "",
  answer: "",
  support: "",
  explanation: "",
  search: "",
  filterType: "",
  filterNeed: "",
  showAnswers: true,
  questions: []
};

const elements = {
  packageTitleInput: document.querySelector("#packageTitleInput"),
  schoolInput: document.querySelector("#schoolInput"),
  subjectInput: document.querySelector("#subjectInput"),
  phaseInput: document.querySelector("#phaseInput"),
  semesterInput: document.querySelector("#semesterInput"),
  topicInput: document.querySelector("#topicInput"),
  specialNeedInput: document.querySelector("#specialNeedInput"),
  adaptationLevelInput: document.querySelector("#adaptationLevelInput"),
  assessmentGoalInput: document.querySelector("#assessmentGoalInput"),
  instructionInput: document.querySelector("#instructionInput"),
  applyAdaptationButton: document.querySelector("#applyAdaptationButton"),
  resetBankButton: document.querySelector("#resetBankButton"),
  questionTypeInput: document.querySelector("#questionTypeInput"),
  difficultyInput: document.querySelector("#difficultyInput"),
  indicatorInput: document.querySelector("#indicatorInput"),
  pointsInput: document.querySelector("#pointsInput"),
  stimulusInput: document.querySelector("#stimulusInput"),
  promptInput: document.querySelector("#promptInput"),
  optionsInput: document.querySelector("#optionsInput"),
  answerInput: document.querySelector("#answerInput"),
  supportInput: document.querySelector("#supportInput"),
  explanationInput: document.querySelector("#explanationInput"),
  questionTypeHelp: document.querySelector("#questionTypeHelp"),
  saveQuestionButton: document.querySelector("#saveQuestionButton"),
  newQuestionButton: document.querySelector("#newQuestionButton"),
  summaryGrid: document.querySelector("#summaryGrid"),
  searchInput: document.querySelector("#searchInput"),
  filterTypeInput: document.querySelector("#filterTypeInput"),
  filterNeedInput: document.querySelector("#filterNeedInput"),
  questionCardList: document.querySelector("#questionCardList"),
  showAnswersInput: document.querySelector("#showAnswersInput"),
  previewSheet: document.querySelector("#previewSheet"),
  printMeta: document.querySelector("#printMeta"),
  printBankButton: document.querySelector("#printBankButton"),
  exportWordButton: document.querySelector("#exportWordButton")
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function toFileSlug(text) {
  return String(text || "bank-soal")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeLines(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function questionTypeHint(type) {
  if (type === "Menjodohkan") {
    return "Gunakan format: kiri = kanan, satu pasangan per baris.";
  }
  if (type === "Benar/Salah") {
    return "Opsional. Anda bisa menulis Benar dan Salah pada dua baris terpisah.";
  }
  if (type === "Isian Singkat" || type === "Uraian") {
    return "Bagian ini opsional untuk jenis soal ini. Kosongkan jika tidak diperlukan.";
  }
  return "Tulis satu opsi jawaban per baris. Disarankan 3-4 opsi saja untuk soal adaptif.";
}

function readPackageForm() {
  state.packageTitle = elements.packageTitleInput.value.trim();
  state.school = elements.schoolInput.value.trim();
  state.subject = elements.subjectInput.value.trim();
  state.phase = elements.phaseInput.value.trim();
  state.semester = elements.semesterInput.value;
  state.topic = elements.topicInput.value.trim();
  state.specialNeed = elements.specialNeedInput.value;
  state.adaptationLevel = elements.adaptationLevelInput.value;
  state.assessmentGoal = elements.assessmentGoalInput.value.trim();
  state.instructions = elements.instructionInput.value.trim();
}

function writePackageForm() {
  elements.packageTitleInput.value = state.packageTitle;
  elements.schoolInput.value = state.school;
  elements.subjectInput.value = state.subject;
  elements.phaseInput.value = state.phase;
  elements.semesterInput.value = state.semester;
  elements.topicInput.value = state.topic;
  elements.specialNeedInput.value = state.specialNeed;
  elements.adaptationLevelInput.value = state.adaptationLevel;
  elements.assessmentGoalInput.value = state.assessmentGoal;
  elements.instructionInput.value = state.instructions;
}

function readQuestionForm() {
  state.questionType = elements.questionTypeInput.value;
  state.difficulty = elements.difficultyInput.value;
  state.indicator = elements.indicatorInput.value.trim();
  state.points = clamp(Number(elements.pointsInput.value) || 10, 1, 100);
  state.stimulus = elements.stimulusInput.value.trim();
  state.prompt = elements.promptInput.value.trim();
  state.options = elements.optionsInput.value;
  state.answer = elements.answerInput.value.trim();
  state.support = elements.supportInput.value.trim();
  state.explanation = elements.explanationInput.value.trim();
}

function writeQuestionForm() {
  elements.questionTypeInput.value = state.questionType;
  elements.difficultyInput.value = state.difficulty;
  elements.indicatorInput.value = state.indicator;
  elements.pointsInput.value = state.points;
  elements.stimulusInput.value = state.stimulus;
  elements.promptInput.value = state.prompt;
  elements.optionsInput.value = state.options;
  elements.answerInput.value = state.answer;
  elements.supportInput.value = state.support;
  elements.explanationInput.value = state.explanation;
  elements.questionTypeHelp.textContent = questionTypeHint(state.questionType);
}

function resetQuestionForm() {
  state.currentQuestionId = null;
  state.questionType = "Pilihan Ganda";
  state.difficulty = "Mudah";
  state.indicator = "";
  state.points = 10;
  state.stimulus = "";
  state.prompt = "";
  state.options = "";
  state.answer = "";
  state.support = "";
  state.explanation = "";
  writeQuestionForm();
}

function getAdaptationTemplate() {
  return ADAPTATION_TEMPLATES[state.specialNeed] || ADAPTATION_TEMPLATES["Umum ABK"];
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    const stored = JSON.parse(raw);
    Object.assign(state, stored, {
      points: clamp(Number(stored.points) || 10, 1, 100),
      showAnswers: stored.showAnswers !== false,
      questions: Array.isArray(stored.questions) ? stored.questions : []
    });
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function syncPrintMeta() {
  const parts = [
    state.packageTitle || "Bank Soal Adaptif",
    state.subject ? `Mata Pelajaran: ${state.subject}` : "",
    state.phase ? `Fase/Kelas: ${state.phase}` : "",
    state.specialNeed ? `Karakteristik: ${state.specialNeed}` : ""
  ].filter(Boolean);
  elements.printMeta.textContent = parts.join(" | ");
}

function buildQuestionPayload() {
  return {
    id: state.currentQuestionId || `q-${Date.now()}`,
    packageTitle: state.packageTitle,
    school: state.school,
    subject: state.subject,
    phase: state.phase,
    semester: state.semester,
    topic: state.topic,
    specialNeed: state.specialNeed,
    adaptationLevel: state.adaptationLevel,
    assessmentGoal: state.assessmentGoal,
    instructions: state.instructions,
    type: state.questionType,
    difficulty: state.difficulty,
    indicator: state.indicator,
    points: state.points,
    stimulus: state.stimulus,
    prompt: state.prompt,
    options: normalizeLines(state.options),
    answer: state.answer,
    support: state.support,
    explanation: state.explanation,
    updatedAt: new Date().toISOString()
  };
}

function filteredQuestions() {
  const search = state.search.toLowerCase();
  return state.questions.filter((question) => {
    const matchesSearch = !search || [
      question.topic,
      question.indicator,
      question.prompt,
      question.answer,
      question.subject
    ].some((value) => String(value || "").toLowerCase().includes(search));

    const matchesType = !state.filterType || question.type === state.filterType;
    const matchesNeed = !state.filterNeed || question.specialNeed === state.filterNeed;
    return matchesSearch && matchesType && matchesNeed;
  });
}

function renderSummary() {
  const current = filteredQuestions();
  const totalPoints = current.reduce((sum, question) => sum + (Number(question.points) || 0), 0);
  const typeCount = new Set(current.map((question) => question.type)).size;
  const cards = [
    { title: "Total Soal", value: state.questions.length, hint: "Jumlah butir soal yang tersimpan di bank soal." },
    { title: "Soal Tampil", value: current.length, hint: "Jumlah soal sesuai hasil pencarian dan filter aktif." },
    { title: "Total Poin", value: totalPoints, hint: "Akumulasi poin dari soal yang sedang ditampilkan." },
    { title: "Ragam Jenis", value: typeCount, hint: "Jumlah variasi jenis soal dalam hasil yang ditampilkan." }
  ];

  elements.summaryGrid.innerHTML = cards.map((card) => `
    <article class="prosem-summary-card">
      <h3>${escapeHtml(card.title)}</h3>
      <strong>${escapeHtml(card.value)}</strong>
      <div class="prosem-summary-card__hint">${escapeHtml(card.hint)}</div>
    </article>
  `).join("");
}

function renderQuestionCards() {
  const questions = filteredQuestions();
  if (!questions.length) {
    elements.questionCardList.innerHTML = '<div class="question-empty">Belum ada soal yang sesuai dengan filter. Tambahkan soal baru untuk mulai mengisi bank soal.</div>';
    return;
  }

  elements.questionCardList.innerHTML = questions.map((question, index) => `
    <article class="question-card">
      <div class="question-card__top">
        <div>
          <div class="question-card__meta">
            <span class="question-tag">${escapeHtml(question.type)}</span>
            <span class="question-tag">${escapeHtml(question.specialNeed)}</span>
            <span class="question-tag">${escapeHtml(`${question.points} poin`)}</span>
          </div>
          <h3>Soal ${index + 1}: ${escapeHtml(question.topic || question.packageTitle || "Tanpa topik")}</h3>
        </div>
      </div>
      <p>${escapeHtml(question.prompt)}</p>
      <div class="question-card__footer">
        <span>${escapeHtml(question.indicator || "Indikator belum diisi")}</span>
        <div class="question-card__actions">
          <button data-action="edit-question" data-id="${question.id}" type="button">Edit</button>
          <button data-action="duplicate-question" data-id="${question.id}" type="button">Duplikat</button>
          <button data-action="delete-question" data-id="${question.id}" type="button">Hapus</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderOptions(question) {
  if (!question.options.length && question.type === "Benar/Salah") {
    return '<ol class="question-option-list"><li>Benar</li><li>Salah</li></ol>';
  }
  if (!question.options.length || question.type === "Isian Singkat" || question.type === "Uraian") {
    return "";
  }
  return `<ol class="question-option-list">${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ol>`;
}

function renderPreviewSheet() {
  const questions = filteredQuestions();
  if (!questions.length) {
    elements.previewSheet.innerHTML = '<div class="question-empty">Preview bank soal akan muncul di sini setelah Anda menyimpan soal.</div>';
    return;
  }

  elements.previewSheet.innerHTML = `
    <div class="question-preview-header">
      <h3>${escapeHtml(state.packageTitle || "Bank Soal Adaptif")}</h3>
      <p>${escapeHtml([state.subject, state.phase, state.semester, state.topic].filter(Boolean).join(" | "))}</p>
      <p>${escapeHtml([state.specialNeed, `Adaptasi ${state.adaptationLevel}`, state.assessmentGoal].filter(Boolean).join(" | "))}</p>
      ${state.instructions ? `<div class="question-answer"><strong>Petunjuk:</strong> ${escapeHtml(state.instructions)}</div>` : ""}
    </div>
    ${questions.map((question, index) => `
      <article class="question-preview-item">
        <div class="question-preview-item__meta">
          <span class="question-tag">${escapeHtml(question.type)}</span>
          <span class="question-tag">${escapeHtml(question.difficulty)}</span>
          <span class="question-tag">${escapeHtml(`${question.points} poin`)}</span>
        </div>
        <h4>${escapeHtml(`Soal ${index + 1}`)}</h4>
        ${question.stimulus ? `<p>${escapeHtml(question.stimulus)}</p>` : ""}
        <p><strong>${escapeHtml(question.prompt)}</strong></p>
        ${renderOptions(question)}
        ${question.support ? `<div class="question-answer"><strong>Dukungan:</strong> ${escapeHtml(question.support)}</div>` : ""}
        ${state.showAnswers ? `
          <div class="question-answer"><strong>Kunci:</strong> ${escapeHtml(question.answer || "-")}</div>
          ${question.explanation ? `<div class="question-answer"><strong>Pembahasan:</strong> ${escapeHtml(question.explanation)}</div>` : ""}
        ` : ""}
      </article>
    `).join("")}
  `;
}

function renderAll() {
  syncPrintMeta();
  renderSummary();
  renderQuestionCards();
  renderPreviewSheet();
}

function saveQuestion() {
  readPackageForm();
  readQuestionForm();
  if (!state.prompt) {
    window.alert("Tuliskan pertanyaan terlebih dahulu.");
    return;
  }

  const payload = buildQuestionPayload();
  const index = state.questions.findIndex((question) => question.id === payload.id);
  if (index >= 0) {
    state.questions[index] = payload;
  } else {
    state.questions.unshift(payload);
  }

  resetQuestionForm();
  renderAll();
  saveDraft();
}

function editQuestion(id) {
  const question = state.questions.find((item) => item.id === id);
  if (!question) {
    return;
  }

  Object.assign(state, {
    currentQuestionId: question.id,
    questionType: question.type,
    difficulty: question.difficulty,
    indicator: question.indicator,
    points: question.points,
    stimulus: question.stimulus,
    prompt: question.prompt,
    options: question.options.join("\n"),
    answer: question.answer,
    support: question.support,
    explanation: question.explanation
  });
  writeQuestionForm();
}

function duplicateQuestion(id) {
  const question = state.questions.find((item) => item.id === id);
  if (!question) {
    return;
  }
  state.questions.unshift({ ...question, id: `q-${Date.now()}`, updatedAt: new Date().toISOString() });
  renderAll();
  saveDraft();
}

function deleteQuestion(id) {
  state.questions = state.questions.filter((question) => question.id !== id);
  if (state.currentQuestionId === id) {
    resetQuestionForm();
  }
  renderAll();
  saveDraft();
}

function applyAdaptationTemplate() {
  readPackageForm();
  readQuestionForm();
  const template = getAdaptationTemplate();
  state.instructions = state.instructions ? `${state.instructions}\n${template.instruction}` : template.instruction;
  state.support = state.support ? `${state.support}; ${template.support}` : template.support;
  writePackageForm();
  writeQuestionForm();
  saveDraft();
}

function exportToWord() {
  const questions = filteredQuestions();
  if (!questions.length) {
    return;
  }

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Bank Soal</title>
        <style>
          @page { size: A4 portrait; margin: 1.2cm; }
          body { font-family: Arial, sans-serif; font-size: 11pt; line-height: 1.5; }
          h1, h2 { text-align: center; margin: 0 0 10px; }
          .meta { margin-bottom: 16px; }
          .item { margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #ccc; }
          ol { margin-top: 8px; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(state.packageTitle || "Bank Soal Adaptif")}</h1>
        <div class="meta">
          <p>${escapeHtml([state.subject, state.phase, state.semester, state.topic].filter(Boolean).join(" | "))}</p>
          <p>${escapeHtml([state.specialNeed, `Adaptasi ${state.adaptationLevel}`, state.assessmentGoal].filter(Boolean).join(" | "))}</p>
          ${state.instructions ? `<p><strong>Petunjuk:</strong> ${escapeHtml(state.instructions)}</p>` : ""}
        </div>
        ${questions.map((question, index) => `
          <div class="item">
            <p><strong>Soal ${index + 1}</strong> (${escapeHtml(question.type)} | ${escapeHtml(`${question.points} poin`)})</p>
            ${question.stimulus ? `<p>${escapeHtml(question.stimulus)}</p>` : ""}
            <p><strong>${escapeHtml(question.prompt)}</strong></p>
            ${question.options.length && question.type !== "Isian Singkat" && question.type !== "Uraian" ? `<ol>${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ol>` : ""}
            ${question.support ? `<p><strong>Dukungan:</strong> ${escapeHtml(question.support)}</p>` : ""}
            ${state.showAnswers ? `<p><strong>Kunci:</strong> ${escapeHtml(question.answer || "-")}</p>` : ""}
            ${state.showAnswers && question.explanation ? `<p><strong>Pembahasan:</strong> ${escapeHtml(question.explanation)}</p>` : ""}
          </div>
        `).join("")}
      </body>
    </html>
  `;

  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `bank-soal-${toFileSlug(state.packageTitle || state.subject || state.topic)}.doc`;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  [
    elements.packageTitleInput,
    elements.schoolInput,
    elements.subjectInput,
    elements.phaseInput,
    elements.semesterInput,
    elements.topicInput,
    elements.specialNeedInput,
    elements.adaptationLevelInput,
    elements.assessmentGoalInput,
    elements.instructionInput
  ].forEach((element) => element.addEventListener("input", () => {
    readPackageForm();
    renderAll();
    saveDraft();
  }));

  [
    elements.questionTypeInput,
    elements.difficultyInput,
    elements.indicatorInput,
    elements.pointsInput,
    elements.stimulusInput,
    elements.promptInput,
    elements.optionsInput,
    elements.answerInput,
    elements.supportInput,
    elements.explanationInput
  ].forEach((element) => element.addEventListener("input", () => {
    readQuestionForm();
    writeQuestionForm();
    saveDraft();
  }));

  elements.searchInput.addEventListener("input", () => {
    state.search = elements.searchInput.value.trim();
    renderAll();
    saveDraft();
  });
  elements.filterTypeInput.addEventListener("change", () => {
    state.filterType = elements.filterTypeInput.value;
    renderAll();
    saveDraft();
  });
  elements.filterNeedInput.addEventListener("change", () => {
    state.filterNeed = elements.filterNeedInput.value;
    renderAll();
    saveDraft();
  });
  elements.showAnswersInput.addEventListener("change", () => {
    state.showAnswers = elements.showAnswersInput.checked;
    renderPreviewSheet();
    saveDraft();
  });

  elements.applyAdaptationButton.addEventListener("click", applyAdaptationTemplate);
  elements.resetBankButton.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  });
  elements.saveQuestionButton.addEventListener("click", saveQuestion);
  elements.newQuestionButton.addEventListener("click", resetQuestionForm);
  elements.printBankButton.addEventListener("click", () => window.print());
  elements.exportWordButton.addEventListener("click", exportToWord);

  elements.questionCardList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }
    const id = button.dataset.id;
    if (button.dataset.action === "edit-question") {
      editQuestion(id);
    }
    if (button.dataset.action === "duplicate-question") {
      duplicateQuestion(id);
    }
    if (button.dataset.action === "delete-question") {
      deleteQuestion(id);
    }
  });
}

loadDraft();
writePackageForm();
writeQuestionForm();
elements.searchInput.value = state.search;
elements.filterTypeInput.value = state.filterType;
elements.filterNeedInput.value = state.filterNeed;
elements.showAnswersInput.checked = state.showAnswers;
renderAll();
bindEvents();
