const STORAGE_KEY = "ruang-guru-slb-akses-gaya-belajar";

const STYLES = {
  V: {
    label: "Visual",
    color: "#4f83ff",
    description: "Lebih mudah memahami informasi melalui gambar, warna, simbol, video, peta konsep, dan tampilan visual yang terstruktur.",
    strategies: [
      "Gunakan gambar, simbol, warna penanda, bagan, atau kartu visual saat menjelaskan materi.",
      "Tampilkan langkah kerja secara tertulis dan berurutan agar peserta didik dapat mengikuti dengan lebih mandiri."
    ]
  },
  A: {
    label: "Auditori",
    color: "#ff8a4d",
    description: "Lebih mudah belajar melalui penjelasan lisan, diskusi, mendengar contoh, ritme, dan pengulangan verbal.",
    strategies: [
      "Gunakan instruksi lisan yang singkat, pengulangan, diskusi terbimbing, atau pembacaan nyaring.",
      "Libatkan tanya jawab sederhana dan kesempatan mengulang informasi dengan kata-kata sendiri."
    ]
  },
  K: {
    label: "Kinestetik",
    color: "#22b77b",
    description: "Lebih mudah memahami melalui praktik langsung, gerak, sentuhan, manipulasi benda, dan pengalaman nyata.",
    strategies: [
      "Sediakan aktivitas praktik, simulasi, eksperimen sederhana, permainan gerak, atau media konkret.",
      "Bagi pembelajaran menjadi langkah pendek yang melibatkan aksi langsung dan jeda gerak bila diperlukan."
    ]
  }
};

const QUESTIONS = [
  { id: "v1", style: "V", prompt: "Saya lebih mudah paham ketika melihat gambar, simbol, atau contoh tertulis." },
  { id: "v2", style: "V", prompt: "Saya suka membuat catatan berwarna, menandai bagian penting, atau melihat bagan." },
  { id: "v3", style: "V", prompt: "Saya lebih mudah mengingat jika guru menunjukkan gambar atau video." },
  { id: "v4", style: "V", prompt: "Saya nyaman belajar dari tampilan yang rapi dan terstruktur." },
  { id: "v5", style: "V", prompt: "Saya lebih cepat memahami jika instruksi ditulis atau diperagakan secara visual." },
  { id: "a1", style: "A", prompt: "Saya lebih mudah mengerti jika guru menjelaskan dengan suara yang jelas." },
  { id: "a2", style: "A", prompt: "Saya suka belajar sambil mendengarkan, berdiskusi, atau mengulang dengan suara." },
  { id: "a3", style: "A", prompt: "Saya cepat paham jika ada contoh yang dibacakan atau diceritakan." },
  { id: "a4", style: "A", prompt: "Saya terbantu saat guru mengulangi informasi penting secara lisan." },
  { id: "a5", style: "A", prompt: "Saya senang menjawab atau mengingat pelajaran dengan menyebutkannya." },
  { id: "k1", style: "K", prompt: "Saya lebih mudah belajar jika bisa mencoba langsung." },
  { id: "k2", style: "K", prompt: "Saya suka kegiatan yang melibatkan gerak, praktik, atau menyentuh benda." },
  { id: "k3", style: "K", prompt: "Saya lebih cepat paham jika belajar sambil melakukan." },
  { id: "k4", style: "K", prompt: "Saya sulit duduk diam terlalu lama saat belajar." },
  { id: "k5", style: "K", prompt: "Saya terbantu jika guru menyediakan alat atau media konkret untuk latihan." }
];

const SCALE_LABELS = {
  1: "Sangat Tidak Sesuai",
  2: "Tidak Sesuai",
  3: "Cukup Sesuai",
  4: "Sesuai",
  5: "Sangat Sesuai"
};

const SAMPLE_RESPONSES = {
  v1: 5, v2: 4, v3: 5, v4: 4, v5: 5,
  a1: 3, a2: 3, a3: 3, a4: 4, a5: 3,
  k1: 4, k2: 4, k3: 5, k4: 3, k5: 4
};

function createDefaultState() {
  return {
    studentName: "",
    studentEmail: "",
    studentClass: "",
    schoolName: "",
    supportNotes: "",
    teacherNotes: "",
    validated: false,
    status: "Masukkan email peserta didik untuk memulai asesmen gaya belajar.",
    responses: {},
    history: []
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved) {
      return createDefaultState();
    }

    return {
      ...createDefaultState(),
      ...saved,
      responses: saved.responses || {},
      history: Array.isArray(saved.history) ? saved.history : []
    };
  } catch (error) {
    return createDefaultState();
  }
}

const state = loadState();

const elements = {
  studentNameInput: document.querySelector("#studentNameInput"),
  studentEmailInput: document.querySelector("#studentEmailInput"),
  studentClassInput: document.querySelector("#studentClassInput"),
  schoolNameInput: document.querySelector("#schoolNameInput"),
  supportNotesInput: document.querySelector("#supportNotesInput"),
  teacherNotesInput: document.querySelector("#teacherNotesInput"),
  validateAccessButton: document.querySelector("#validateAccessButton"),
  loadSampleButton: document.querySelector("#loadSampleButton"),
  resetAssessmentButton: document.querySelector("#resetAssessmentButton"),
  accessStatus: document.querySelector("#accessStatus"),
  questionnaireGrid: document.querySelector("#questionnaireGrid"),
  summaryGrid: document.querySelector("#summaryGrid"),
  dominantStyles: document.querySelector("#dominantStyles"),
  profileSummary: document.querySelector("#profileSummary"),
  styleChart: document.querySelector("#styleChart"),
  recommendationList: document.querySelector("#recommendationList"),
  historyList: document.querySelector("#historyList"),
  saveResultButton: document.querySelector("#saveResultButton"),
  exportWordButton: document.querySelector("#exportWordButton"),
  printButton: document.querySelector("#printButton"),
  printIdentity: document.querySelector("#printIdentity")
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function formatDate(value) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(value);
}

function getCompletedCount() {
  return QUESTIONS.filter((question) => Number(state.responses[question.id] || 0) > 0).length;
}

function getResults() {
  const totals = { V: 0, A: 0, K: 0 };
  const maxPerStyle = QUESTIONS.filter((question) => question.style === "V").length * 5;

  QUESTIONS.forEach((question) => {
    totals[question.style] += Number(state.responses[question.id] || 0);
  });

  return Object.entries(totals)
    .map(([key, score]) => ({
      key,
      score,
      percent: Math.round((score / maxPerStyle) * 100),
      ...STYLES[key]
    }))
    .sort((left, right) => right.score - left.score);
}

function getDominantCode(results) {
  return results.map((item) => item.key).join("-");
}

function getIdentityLine() {
  return [
    state.studentName || "Peserta didik",
    state.studentClass || "Kelas belum diisi",
    state.schoolName || "Sekolah belum diisi"
  ].join(" | ");
}

function getSummaryText(results) {
  if (!state.validated) {
    return "Validasi email terlebih dahulu agar kuisioner dapat diisi dan hasil dapat dibaca.";
  }

  if (getCompletedCount() === 0) {
    return "Kuisioner belum diisi. Profil gaya belajar akan muncul setelah peserta didik memberikan respons pada setiap pernyataan.";
  }

  const [first, second] = results;
  return `${state.studentName || "Peserta didik"} menunjukkan kecenderungan utama pada gaya belajar ${first.label}, dengan dukungan tambahan dari gaya ${second.label}. Profil ini dapat membantu guru menyesuaikan media, cara menjelaskan, dan bentuk aktivitas belajar.`;
}

function renderQuestionnaire() {
  elements.questionnaireGrid.innerHTML = QUESTIONS.map((question, index) => {
    const selectedValue = Number(state.responses[question.id] || 0);
    const disabled = state.validated ? "" : "disabled";

    return `
      <article class="learning-question-card ${state.validated ? "" : "learning-question-card--locked"}">
        <div class="learning-question-card__top">
          <span class="learning-question-card__number">${index + 1}</span>
          <span class="learning-style-badge" style="--learning-color:${STYLES[question.style].color}">
            ${question.style} - ${escapeHtml(STYLES[question.style].label)}
          </span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        <div class="learning-scale-row">
          ${Object.entries(SCALE_LABELS).map(([value, label]) => `
            <label class="learning-scale-option ${selectedValue === Number(value) ? "learning-scale-option--active" : ""}">
              <input type="radio" name="${question.id}" value="${value}" ${selectedValue === Number(value) ? "checked" : ""} ${disabled}>
              <span>${value}</span>
              <small>${escapeHtml(label)}</small>
            </label>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderSummary(results) {
  if (getCompletedCount() === 0) {
    elements.summaryGrid.innerHTML = `
      <div class="prosem-empty">
        Isi kuisioner terlebih dahulu agar ringkasan gaya belajar muncul di sini.
      </div>
    `;
    return;
  }

  elements.summaryGrid.innerHTML = results.map((result) => `
    <article class="learning-score-card">
      <div class="learning-score-card__top">
        <span class="learning-style-badge" style="--learning-color:${result.color}">${result.key}</span>
        <strong>${result.score}</strong>
      </div>
      <h3>${escapeHtml(result.label)}</h3>
      <p>${result.percent}% dari skor maksimal</p>
    </article>
  `).join("");
}

function renderResults(results) {
  const completed = getCompletedCount();
  elements.printIdentity.textContent = `${getIdentityLine()} | Profil: ${completed ? getDominantCode(results) : "-"}`;
  elements.profileSummary.textContent = getSummaryText(results);

  if (completed === 0) {
    elements.dominantStyles.innerHTML = '<span class="learning-chip">Belum ada hasil</span>';
    elements.styleChart.innerHTML = `
      <div class="prosem-empty">
        Grafik gaya belajar akan muncul setelah kuisioner diisi.
      </div>
    `;
    elements.recommendationList.innerHTML = `
      <div class="prosem-empty">
        Strategi pembelajaran akan muncul setelah hasil tersedia.
      </div>
    `;
    return;
  }

  elements.dominantStyles.innerHTML = results.map((result) => `
    <span class="learning-chip" style="--chip-color:${result.color}">
      ${result.key} - ${escapeHtml(result.label)}
    </span>
  `).join("");

  elements.styleChart.innerHTML = results.map((result) => `
    <div class="learning-bar-row">
      <div class="learning-bar-row__label">
        <strong>${result.key}</strong>
        <span>${escapeHtml(result.label)}</span>
      </div>
      <div class="learning-bar">
        <span class="learning-bar__fill" style="width:${result.percent}%; background:${result.color}"></span>
      </div>
      <div class="learning-bar-row__value">${result.score}</div>
    </div>
  `).join("");

  elements.recommendationList.innerHTML = results.map((result) => `
    <article class="learning-recommendation-card">
      <div class="learning-recommendation-card__top">
        <span class="learning-style-badge" style="--learning-color:${result.color}">
          ${result.key} - ${escapeHtml(result.label)}
        </span>
        <strong>${result.percent}%</strong>
      </div>
      <p>${escapeHtml(result.description)}</p>
      <ul class="learning-list">
        ${result.strategies.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = `
      <div class="prosem-empty">
        Belum ada hasil asesmen gaya belajar yang disimpan.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = state.history.map((entry) => `
    <article class="learning-history-card">
      <div>
        <h3>${escapeHtml(entry.studentName || "Peserta didik")}</h3>
        <p>${escapeHtml(entry.studentClass || "-")} | ${escapeHtml(entry.schoolName || "-")}</p>
        <p>Profil: <strong>${escapeHtml(entry.dominantCode)}</strong> | ${escapeHtml(formatDate(new Date(entry.savedAt)))}</p>
      </div>
      <div class="tool-actions">
        <button class="workspace-button workspace-button--ghost" type="button" data-action="load-history" data-id="${entry.id}">Muat</button>
        <button class="workspace-button workspace-button--ghost" type="button" data-action="delete-history" data-id="${entry.id}">Hapus</button>
      </div>
    </article>
  `).join("");
}

function syncInputs() {
  elements.studentNameInput.value = state.studentName;
  elements.studentEmailInput.value = state.studentEmail;
  elements.studentClassInput.value = state.studentClass;
  elements.schoolNameInput.value = state.schoolName;
  elements.supportNotesInput.value = state.supportNotes;
  elements.teacherNotesInput.value = state.teacherNotes;
  elements.accessStatus.textContent = state.status;
}

function render() {
  syncInputs();
  renderQuestionnaire();
  const results = getResults();
  renderSummary(results);
  renderResults(results);
  renderHistory();
  elements.saveResultButton.disabled = !state.validated || getCompletedCount() === 0;
  saveState();
}

function updateField(key, value) {
  state[key] = value;
  saveState();
}

function validateAccess() {
  if (!state.studentName.trim()) {
    state.validated = false;
    state.status = "Nama peserta didik perlu diisi terlebih dahulu.";
    render();
    return;
  }

  if (!isValidEmail(state.studentEmail)) {
    state.validated = false;
    state.status = "Format email belum valid. Gunakan format nama@email.com.";
    render();
    return;
  }

  state.validated = true;
  state.status = "Email valid. Kuisioner gaya belajar siap diisi.";
  render();
}

function loadSample() {
  state.studentName = "Naufal Pratama";
  state.studentEmail = "naufal.pratama@example.com";
  state.studentClass = "VIII";
  state.schoolName = "SLB Negeri Bina Karya";
  state.supportNotes = "Visual konkret, instruksi singkat, dan kesempatan mencoba langsung.";
  state.teacherNotes = "Perlu variasi media dan aktivitas gerak ringan.";
  state.validated = true;
  state.status = "Contoh data dimuat. Anda dapat langsung melihat hasil atau menyesuaikan jawaban.";
  state.responses = { ...SAMPLE_RESPONSES };
  render();
}

function resetAssessment() {
  Object.assign(state, createDefaultState());
  render();
}

function saveResult() {
  if (!state.validated || getCompletedCount() === 0) {
    state.status = "Validasi email dan isi kuisioner terlebih dahulu sebelum menyimpan hasil.";
    render();
    return;
  }

  const results = getResults();
  state.history = [
    {
      id: `${Date.now()}`,
      studentName: state.studentName,
      studentEmail: state.studentEmail,
      studentClass: state.studentClass,
      schoolName: state.schoolName,
      supportNotes: state.supportNotes,
      teacherNotes: state.teacherNotes,
      responses: { ...state.responses },
      dominantCode: getDominantCode(results),
      savedAt: new Date().toISOString()
    },
    ...state.history
  ].slice(0, 20);

  state.status = "Hasil asesmen gaya belajar berhasil disimpan.";
  render();
}

function loadHistory(id) {
  const entry = state.history.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.studentName = entry.studentName || "";
  state.studentEmail = entry.studentEmail || "";
  state.studentClass = entry.studentClass || "";
  state.schoolName = entry.schoolName || "";
  state.supportNotes = entry.supportNotes || "";
  state.teacherNotes = entry.teacherNotes || "";
  state.responses = { ...entry.responses };
  state.validated = true;
  state.status = "Riwayat asesmen gaya belajar dimuat kembali.";
  render();
}

function deleteHistory(id) {
  state.history = state.history.filter((item) => item.id !== id);
  render();
}

function buildWordDocument() {
  const results = getResults();
  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Hasil Gaya Belajar</title>
      </head>
      <body>
        <h1>Hasil Asesmen Gaya Belajar</h1>
        <p><strong>Nama:</strong> ${escapeHtml(state.studentName || "-")}</p>
        <p><strong>Email:</strong> ${escapeHtml(state.studentEmail || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.studentClass || "-")}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.schoolName || "-")}</p>
        <p><strong>Dukungan:</strong> ${escapeHtml(state.supportNotes || "-")}</p>
        <p><strong>Catatan Guru:</strong> ${escapeHtml(state.teacherNotes || "-")}</p>
        <p><strong>Profil Dominan:</strong> ${escapeHtml(getCompletedCount() ? getDominantCode(results) : "-")}</p>
        <h2>Ringkasan Profil</h2>
        <p>${escapeHtml(getSummaryText(results))}</p>
        <h2>Skor Per Gaya Belajar</h2>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Gaya Belajar</th>
              <th>Skor</th>
              <th>Persentase</th>
            </tr>
          </thead>
          <tbody>
            ${results.map((result) => `
              <tr>
                <td>${escapeHtml(result.key)}</td>
                <td>${escapeHtml(result.label)}</td>
                <td>${escapeHtml(result.score)}</td>
                <td>${escapeHtml(`${result.percent}%`)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <h2>Strategi Pembelajaran</h2>
        ${results.map((result) => `
          <h3>${escapeHtml(result.key)} - ${escapeHtml(result.label)}</h3>
          <p>${escapeHtml(result.description)}</p>
          <ul>
            ${result.strategies.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        `).join("")}
      </body>
    </html>
  `;
}

function exportWord() {
  const blob = new Blob(["\ufeff", buildWordDocument()], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const slug = (state.studentName || "hasil-gaya-belajar")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${slug || "hasil-gaya-belajar"}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

elements.studentNameInput.addEventListener("input", (event) => updateField("studentName", event.target.value));
elements.studentEmailInput.addEventListener("input", (event) => updateField("studentEmail", event.target.value));
elements.studentClassInput.addEventListener("input", (event) => updateField("studentClass", event.target.value));
elements.schoolNameInput.addEventListener("input", (event) => updateField("schoolName", event.target.value));
elements.supportNotesInput.addEventListener("input", (event) => updateField("supportNotes", event.target.value));
elements.teacherNotesInput.addEventListener("input", (event) => updateField("teacherNotes", event.target.value));

elements.validateAccessButton.addEventListener("click", validateAccess);
elements.loadSampleButton.addEventListener("click", loadSample);
elements.resetAssessmentButton.addEventListener("click", resetAssessment);
elements.saveResultButton.addEventListener("click", saveResult);
elements.exportWordButton.addEventListener("click", exportWord);
elements.printButton.addEventListener("click", () => window.print());

elements.questionnaireGrid.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "radio") {
    return;
  }

  state.responses[target.name] = Number(target.value);
  render();
});

elements.historyList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "load-history") {
    loadHistory(id);
  }

  if (action === "delete-history") {
    deleteHistory(id);
  }
});

render();
