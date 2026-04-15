const STORAGE_KEY = "ruang-guru-slb-akses-tipe-kepribadian";

const TYPES = {
  SAN: {
    label: "Sanguinis",
    color: "#ff8a4d",
    description: "Cenderung ekspresif, mudah bergaul, antusias, dan nyaman belajar melalui interaksi yang hidup.",
    strategies: [
      "Gunakan aktivitas kolaboratif, diskusi singkat, dan penguatan positif yang hangat.",
      "Buat aturan sederhana agar energi sosialnya tetap terarah pada tujuan belajar."
    ]
  },
  KOL: {
    label: "Koleris",
    color: "#ff5e7f",
    description: "Cenderung tegas, cepat mengambil inisiatif, suka tantangan, dan nyaman jika diberi target yang jelas.",
    strategies: [
      "Berikan peran, tanggung jawab kecil, dan target yang terukur.",
      "Arahkan cara memimpin dan menyampaikan pendapat dengan tetap tenang dan menghargai orang lain."
    ]
  },
  MEL: {
    label: "Melankolis",
    color: "#4f83ff",
    description: "Cenderung teliti, teratur, berhati-hati, dan nyaman dengan struktur yang jelas.",
    strategies: [
      "Sediakan langkah kerja rapi, contoh jelas, dan waktu yang cukup untuk menyelesaikan tugas.",
      "Berikan apresiasi pada ketelitian, sambil membantu peserta didik agar tidak terlalu takut salah."
    ]
  },
  PLE: {
    label: "Plegmatis",
    color: "#22b77b",
    description: "Cenderung tenang, stabil, mudah menyesuaikan diri, dan nyaman dalam suasana belajar yang aman.",
    strategies: [
      "Bangun suasana belajar yang tenang, ritme stabil, dan instruksi yang tidak terburu-buru.",
      "Dorong partisipasi secara bertahap agar peserta didik lebih berani menyampaikan pendapat."
    ]
  }
};

const QUESTIONS = [
  { id: "san1", key: "SAN", prompt: "Saya senang berbicara, bercerita, atau berbagi pengalaman dengan orang lain." },
  { id: "san2", key: "SAN", prompt: "Saya mudah bersemangat jika kegiatan belajar terasa hidup dan menyenangkan." },
  { id: "san3", key: "SAN", prompt: "Saya merasa nyaman jika banyak berinteraksi dengan teman atau guru." },
  { id: "san4", key: "SAN", prompt: "Saya senang menjadi bagian dari kegiatan yang ramai dan aktif." },
  { id: "kol1", key: "KOL", prompt: "Saya suka mengambil inisiatif dan ingin menyelesaikan sesuatu dengan cepat." },
  { id: "kol2", key: "KOL", prompt: "Saya nyaman saat diberi tanggung jawab atau peran tertentu." },
  { id: "kol3", key: "KOL", prompt: "Saya tertarik memimpin atau mengarahkan kegiatan kelompok kecil." },
  { id: "kol4", key: "KOL", prompt: "Saya senang dengan tantangan dan target yang jelas." },
  { id: "mel1", key: "MEL", prompt: "Saya suka bekerja dengan rapi, teliti, dan mengikuti langkah yang jelas." },
  { id: "mel2", key: "MEL", prompt: "Saya merasa nyaman jika ada aturan, jadwal, atau contoh yang terstruktur." },
  { id: "mel3", key: "MEL", prompt: "Saya memperhatikan detail dan ingin hasil kerja saya baik." },
  { id: "mel4", key: "MEL", prompt: "Saya lebih tenang jika diberi waktu cukup untuk memahami dan menyelesaikan tugas." },
  { id: "ple1", key: "PLE", prompt: "Saya suka suasana belajar yang tenang dan tidak terlalu terburu-buru." },
  { id: "ple2", key: "PLE", prompt: "Saya cenderung menghindari konflik dan lebih suka suasana yang damai." },
  { id: "ple3", key: "PLE", prompt: "Saya bisa bekerja dengan stabil jika guru memberi arahan secara pelan dan jelas." },
  { id: "ple4", key: "PLE", prompt: "Saya lebih nyaman jika diberi kesempatan menyesuaikan diri secara bertahap." }
];

const SCALE_LABELS = {
  1: "Sangat Tidak Sesuai",
  2: "Tidak Sesuai",
  3: "Cukup Sesuai",
  4: "Sesuai",
  5: "Sangat Sesuai"
};

const SAMPLE_RESPONSES = {
  san1: 4, san2: 5, san3: 4, san4: 4,
  kol1: 3, kol2: 3, kol3: 2, kol4: 3,
  mel1: 4, mel2: 4, mel3: 5, mel4: 4,
  ple1: 3, ple2: 4, ple3: 4, ple4: 3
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
    status: "Masukkan email peserta didik untuk memulai asesmen tipe kepribadian.",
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
  dominantTypes: document.querySelector("#dominantTypes"),
  profileSummary: document.querySelector("#profileSummary"),
  typeChart: document.querySelector("#typeChart"),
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
  const totals = { SAN: 0, KOL: 0, MEL: 0, PLE: 0 };
  const maxPerType = QUESTIONS.filter((question) => question.key === "SAN").length * 5;

  QUESTIONS.forEach((question) => {
    totals[question.key] += Number(state.responses[question.id] || 0);
  });

  return Object.entries(totals)
    .map(([key, score]) => ({
      key,
      score,
      percent: Math.round((score / maxPerType) * 100),
      ...TYPES[key]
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
    return "Kuisioner belum diisi. Profil tipe kepribadian akan muncul setelah peserta didik memberikan respons.";
  }

  const [first, second] = results;
  return `${state.studentName || "Peserta didik"} menunjukkan kecenderungan utama pada tipe ${first.label}, dengan dukungan karakter ${second.label}. Profil ini dapat membantu guru menyesuaikan cara komunikasi, penguatan, dan strategi pendampingan belajar.`;
}

function renderQuestionnaire() {
  elements.questionnaireGrid.innerHTML = QUESTIONS.map((question, index) => {
    const selectedValue = Number(state.responses[question.id] || 0);
    const disabled = state.validated ? "" : "disabled";

    return `
      <article class="personality-question-card ${state.validated ? "" : "personality-question-card--locked"}">
        <div class="personality-question-card__top">
          <span class="personality-question-card__number">${index + 1}</span>
          <span class="personality-badge" style="--personality-color:${TYPES[question.key].color}">
            ${question.key} - ${escapeHtml(TYPES[question.key].label)}
          </span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        <div class="personality-scale-row">
          ${Object.entries(SCALE_LABELS).map(([value, label]) => `
            <label class="personality-scale-option ${selectedValue === Number(value) ? "personality-scale-option--active" : ""}">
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
        Isi kuisioner terlebih dahulu agar ringkasan tipe kepribadian muncul di sini.
      </div>
    `;
    return;
  }

  elements.summaryGrid.innerHTML = results.map((result) => `
    <article class="personality-score-card">
      <div class="personality-score-card__top">
        <span class="personality-badge" style="--personality-color:${result.color}">${result.key}</span>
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
    elements.dominantTypes.innerHTML = '<span class="personality-chip">Belum ada hasil</span>';
    elements.typeChart.innerHTML = `
      <div class="prosem-empty">
        Grafik tipe kepribadian akan muncul setelah kuisioner diisi.
      </div>
    `;
    elements.recommendationList.innerHTML = `
      <div class="prosem-empty">
        Strategi pendampingan akan muncul setelah hasil tersedia.
      </div>
    `;
    return;
  }

  elements.dominantTypes.innerHTML = results.map((result) => `
    <span class="personality-chip" style="--chip-color:${result.color}">
      ${result.key} - ${escapeHtml(result.label)}
    </span>
  `).join("");

  elements.typeChart.innerHTML = results.map((result) => `
    <div class="personality-bar-row">
      <div class="personality-bar-row__label">
        <strong>${result.key}</strong>
        <span>${escapeHtml(result.label)}</span>
      </div>
      <div class="personality-bar">
        <span class="personality-bar__fill" style="width:${result.percent}%; background:${result.color}"></span>
      </div>
      <div class="personality-bar-row__value">${result.score}</div>
    </div>
  `).join("");

  elements.recommendationList.innerHTML = results.map((result) => `
    <article class="personality-recommendation-card">
      <div class="personality-recommendation-card__top">
        <span class="personality-badge" style="--personality-color:${result.color}">
          ${result.key} - ${escapeHtml(result.label)}
        </span>
        <strong>${result.percent}%</strong>
      </div>
      <p>${escapeHtml(result.description)}</p>
      <ul class="personality-list">
        ${result.strategies.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = `
      <div class="prosem-empty">
        Belum ada hasil asesmen tipe kepribadian yang disimpan.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = state.history.map((entry) => `
    <article class="personality-history-card">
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
  state.status = "Email valid. Tes tipe kepribadian siap diisi.";
  render();
}

function loadSample() {
  state.studentName = "Zafira Khansa";
  state.studentEmail = "zafira.khansa@example.com";
  state.studentClass = "IX";
  state.schoolName = "SLB Negeri Harapan Jaya";
  state.supportNotes = "Penguatan positif, arahan singkat, dan suasana belajar yang aman.";
  state.teacherNotes = "Butuh penyesuaian komunikasi dan ritme belajar yang lebih personal.";
  state.validated = true;
  state.status = "Contoh data dimuat. Anda dapat melihat hasil atau menyesuaikan jawaban.";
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

  state.status = "Hasil asesmen tipe kepribadian berhasil disimpan.";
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
  state.status = "Riwayat asesmen tipe kepribadian dimuat kembali.";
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
        <title>Hasil Tipe Kepribadian</title>
      </head>
      <body>
        <h1>Hasil Asesmen Tipe Kepribadian</h1>
        <p><strong>Nama:</strong> ${escapeHtml(state.studentName || "-")}</p>
        <p><strong>Email:</strong> ${escapeHtml(state.studentEmail || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.studentClass || "-")}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.schoolName || "-")}</p>
        <p><strong>Dukungan:</strong> ${escapeHtml(state.supportNotes || "-")}</p>
        <p><strong>Catatan Guru:</strong> ${escapeHtml(state.teacherNotes || "-")}</p>
        <p><strong>Profil Dominan:</strong> ${escapeHtml(getCompletedCount() ? getDominantCode(results) : "-")}</p>
        <h2>Ringkasan Profil</h2>
        <p>${escapeHtml(getSummaryText(results))}</p>
        <h2>Skor Per Tipe</h2>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Tipe</th>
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
        <h2>Strategi Pendampingan</h2>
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
  const slug = (state.studentName || "hasil-tipe-kepribadian")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${slug || "hasil-tipe-kepribadian"}.doc`;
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
