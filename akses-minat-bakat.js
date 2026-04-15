const STORAGE_KEY = "ruang-guru-slb-akses-minat-bakat";

const DIMENSIONS = {
  R: {
    name: "Realistic",
    color: "#ff8a3d",
    description: "Senang aktivitas praktik, alat, benda nyata, dan pekerjaan yang langsung terlihat hasilnya.",
    followUp: [
      "Sediakan aktivitas praktik sederhana, simulasi kerja, dan proyek berbasis benda konkret.",
      "Gunakan instruksi singkat, contoh langsung, dan target langkah demi langkah."
    ]
  },
  I: {
    name: "Investigative",
    color: "#4d7fff",
    description: "Tertarik mengamati, menyelidiki, memecahkan masalah, dan memahami cara kerja sesuatu.",
    followUp: [
      "Berikan tugas observasi, eksperimen sederhana, atau kegiatan mencari sebab-akibat.",
      "Bantu peserta didik mencatat temuan dengan format yang terstruktur."
    ]
  },
  A: {
    name: "Artistic",
    color: "#bf64ff",
    description: "Suka mengekspresikan ide lewat gambar, cerita, musik, warna, atau karya kreatif.",
    followUp: [
      "Sediakan pilihan media berekspresi seperti gambar, kerajinan, lagu, atau drama ringan.",
      "Fokus pada proses dan keberanian berekspresi, bukan hanya hasil akhir."
    ]
  },
  S: {
    name: "Social",
    color: "#20b77d",
    description: "Nyaman membantu orang lain, bekerja sama, dan berinteraksi secara hangat.",
    followUp: [
      "Libatkan aktivitas kolaboratif, teman sebaya, dan tugas membantu yang terarah.",
      "Bangun pengalaman belajar yang menumbuhkan empati dan komunikasi positif."
    ]
  },
  E: {
    name: "Enterprising",
    color: "#ff5e7f",
    description: "Suka memimpin, mengajak, meyakinkan, dan mengambil inisiatif dalam kegiatan.",
    followUp: [
      "Berikan peran sederhana untuk memimpin kelompok kecil atau mempresentasikan hasil.",
      "Bantu peserta didik belajar menyampaikan ide dengan percaya diri dan santun."
    ]
  },
  C: {
    name: "Conventional",
    color: "#1f9ac7",
    description: "Nyaman dengan aturan, pola, kerapian, urutan, dan tugas yang sistematis.",
    followUp: [
      "Gunakan jadwal jelas, format kerja rapi, dan target yang konsisten.",
      "Latih kemandirian lewat checklist, pencatatan, dan pengorganisasian tugas."
    ]
  }
};

const QUESTIONS = [
  { id: "r1", dimension: "R", prompt: "Saya senang merapikan, menyusun, atau memperbaiki benda secara langsung." },
  { id: "r2", dimension: "R", prompt: "Saya tertarik belajar menggunakan alat, bahan, atau media praktik." },
  { id: "r3", dimension: "R", prompt: "Saya suka kegiatan yang melibatkan gerak, praktik, atau kerja tangan." },
  { id: "r4", dimension: "R", prompt: "Saya merasa senang jika hasil kerja saya bisa langsung dilihat." },
  { id: "i1", dimension: "I", prompt: "Saya senang mencari tahu mengapa sesuatu bisa terjadi." },
  { id: "i2", dimension: "I", prompt: "Saya suka memperhatikan detail dan mencoba memahami cara kerja sesuatu." },
  { id: "i3", dimension: "I", prompt: "Saya tertarik memecahkan soal atau tantangan dengan berpikir." },
  { id: "i4", dimension: "I", prompt: "Saya suka bertanya dan membandingkan beberapa kemungkinan jawaban." },
  { id: "a1", dimension: "A", prompt: "Saya suka menggambar, mewarnai, membuat karya, atau menata sesuatu agar indah." },
  { id: "a2", dimension: "A", prompt: "Saya senang mengekspresikan ide dengan cara yang kreatif." },
  { id: "a3", dimension: "A", prompt: "Saya menikmati musik, cerita, drama, atau bentuk seni lainnya." },
  { id: "a4", dimension: "A", prompt: "Saya suka diberi kebebasan untuk membuat karya dengan gaya saya sendiri." },
  { id: "s1", dimension: "S", prompt: "Saya senang membantu teman yang kesulitan." },
  { id: "s2", dimension: "S", prompt: "Saya suka bekerja bersama dan berbicara dengan orang lain." },
  { id: "s3", dimension: "S", prompt: "Saya merasa senang jika bisa membuat orang lain nyaman." },
  { id: "s4", dimension: "S", prompt: "Saya tertarik pada kegiatan yang melibatkan kerja sama dan kepedulian." },
  { id: "e1", dimension: "E", prompt: "Saya suka mengajak teman melakukan kegiatan bersama." },
  { id: "e2", dimension: "E", prompt: "Saya percaya diri saat diminta menyampaikan pendapat." },
  { id: "e3", dimension: "E", prompt: "Saya senang memimpin atau mengatur kegiatan kecil." },
  { id: "e4", dimension: "E", prompt: "Saya tertarik mencoba hal baru dan mengambil inisiatif." },
  { id: "c1", dimension: "C", prompt: "Saya suka kegiatan yang rapi, teratur, dan jelas langkahnya." },
  { id: "c2", dimension: "C", prompt: "Saya nyaman mengerjakan tugas sesuai aturan atau contoh." },
  { id: "c3", dimension: "C", prompt: "Saya senang mencatat, mengelompokkan, atau menyusun sesuatu secara urut." },
  { id: "c4", dimension: "C", prompt: "Saya merasa lebih mudah belajar jika ada jadwal dan pola yang jelas." }
];

const SCALE_LABELS = {
  1: "Sangat Tidak Sesuai",
  2: "Tidak Sesuai",
  3: "Cukup Sesuai",
  4: "Sesuai",
  5: "Sangat Sesuai"
};

const SAMPLE_RESPONSES = {
  r1: 4, r2: 4, r3: 5, r4: 4,
  i1: 3, i2: 4, i3: 3, i4: 3,
  a1: 2, a2: 2, a3: 2, a4: 2,
  s1: 5, s2: 4, s3: 5, s4: 5,
  e1: 3, e2: 3, e3: 2, e4: 3,
  c1: 4, c2: 4, c3: 4, c4: 5
};

function createDefaultState() {
  return {
    studentName: "",
    studentEmail: "",
    accessCode: "",
    studentClass: "",
    schoolName: "",
    supportProfile: "",
    validated: false,
    status: "Masukkan email peserta didik dan kode akses untuk memulai.",
    responses: {},
    history: []
  };
}

const state = loadState();

const elements = {
  studentNameInput: document.querySelector("#studentNameInput"),
  studentEmailInput: document.querySelector("#studentEmailInput"),
  accessCodeInput: document.querySelector("#accessCodeInput"),
  studentClassInput: document.querySelector("#studentClassInput"),
  schoolNameInput: document.querySelector("#schoolNameInput"),
  supportProfileInput: document.querySelector("#supportProfileInput"),
  validateAccessButton: document.querySelector("#validateAccessButton"),
  sampleAssessmentButton: document.querySelector("#sampleAssessmentButton"),
  resetAssessmentButton: document.querySelector("#resetAssessmentButton"),
  accessStatus: document.querySelector("#accessStatus"),
  questionnaireGrid: document.querySelector("#questionnaireGrid"),
  summaryGrid: document.querySelector("#summaryGrid"),
  topCodes: document.querySelector("#topCodes"),
  profileSummary: document.querySelector("#profileSummary"),
  dimensionChart: document.querySelector("#dimensionChart"),
  recommendationList: document.querySelector("#recommendationList"),
  historyList: document.querySelector("#historyList"),
  saveAssessmentButton: document.querySelector("#saveAssessmentButton"),
  exportWordButton: document.querySelector("#exportWordButton"),
  printAssessmentButton: document.querySelector("#printAssessmentButton"),
  printIdentity: document.querySelector("#printIdentity")
};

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

function formatDate(value) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(value);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function getIdentityLine() {
  const parts = [
    state.studentName || "Peserta didik",
    state.studentClass || "Kelas belum diisi",
    state.schoolName || "Sekolah belum diisi"
  ];

  return parts.join(" | ");
}

function getRankedResults() {
  const totals = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const maxPerDimension = QUESTIONS.filter((question) => question.dimension === "R").length * 5;

  QUESTIONS.forEach((question) => {
    totals[question.dimension] += Number(state.responses[question.id] || 0);
  });

  return Object.entries(totals)
    .map(([key, score]) => ({
      key,
      score,
      percent: Math.round((score / maxPerDimension) * 100),
      ...DIMENSIONS[key]
    }))
    .sort((left, right) => right.score - left.score);
}

function getTopCode(results) {
  return results.slice(0, 3).map((item) => item.key).join("");
}

function getCompletedCount() {
  return QUESTIONS.filter((question) => Number(state.responses[question.id] || 0) > 0).length;
}

function getProfileSummary(results) {
  if (!state.validated) {
    return "Validasi akses terlebih dahulu agar kuisioner bisa diisi dan hasil bisa dibaca.";
  }

  const completed = getCompletedCount();
  if (completed === 0) {
    return "Kuisioner belum diisi. Hasil profil akan muncul setelah peserta didik memberikan respons pada pernyataan minat.";
  }

  const [first, second, third] = results;
  return `${state.studentName || "Peserta didik"} menunjukkan kecenderungan utama pada area ${first.name}, diikuti ${second.name} dan ${third.name}. Profil ini dapat menjadi dasar awal untuk memilih aktivitas belajar, layanan BK, dan pengalaman praktik yang lebih sesuai.`;
}

function buildRecommendationMarkup(result) {
  return `
    <article class="interest-recommendation-card">
      <div class="interest-recommendation-card__top">
        <span class="interest-dimension-badge" style="--badge-color:${result.color}">${result.key} - ${escapeHtml(result.name)}</span>
        <strong>${result.percent}%</strong>
      </div>
      <p>${escapeHtml(result.description)}</p>
      <ul class="interest-list">
        ${DIMENSIONS[result.key].followUp.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `;
}

function renderQuestionnaire() {
  elements.questionnaireGrid.innerHTML = QUESTIONS.map((question, index) => {
    const selectedValue = Number(state.responses[question.id] || 0);
    const disabled = state.validated ? "" : "disabled";

    return `
      <article class="interest-question-card ${state.validated ? "" : "interest-question-card--locked"}">
        <div class="interest-question-card__top">
          <span class="interest-question-card__number">${index + 1}</span>
          <span class="interest-dimension-badge" style="--badge-color:${DIMENSIONS[question.dimension].color}">
            ${question.dimension} - ${escapeHtml(DIMENSIONS[question.dimension].name)}
          </span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        <div class="interest-scale-row">
          ${Object.entries(SCALE_LABELS).map(([value, label]) => `
            <label class="interest-scale-option ${selectedValue === Number(value) ? "interest-scale-option--active" : ""}">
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
  const completed = getCompletedCount();

  elements.summaryGrid.innerHTML = results.map((result) => `
    <article class="interest-score-card">
      <div class="interest-score-card__top">
        <span class="interest-dimension-badge" style="--badge-color:${result.color}">${result.key}</span>
        <strong>${result.score}</strong>
      </div>
      <h3>${escapeHtml(result.name)}</h3>
      <p>${result.percent}% dari skor maksimal</p>
    </article>
  `).join("");

  if (completed === 0) {
    elements.summaryGrid.innerHTML = `
      <div class="prosem-empty">
        Isi kuisioner terlebih dahulu agar ringkasan minat muncul di sini.
      </div>
    `;
  }
}

function renderResultProfile(results) {
  const completed = getCompletedCount();
  const topCode = getTopCode(results);

  elements.printIdentity.textContent = `${getIdentityLine()} | Kode minat: ${topCode || "-"}`;
  elements.profileSummary.textContent = getProfileSummary(results);

  if (completed === 0) {
    elements.topCodes.innerHTML = '<span class="interest-code-chip">Belum ada hasil</span>';
    elements.dimensionChart.innerHTML = `
      <div class="prosem-empty">
        Hasil grafik akan muncul setelah kuisioner diisi.
      </div>
    `;
    elements.recommendationList.innerHTML = `
      <div class="prosem-empty">
        Rekomendasi tindak lanjut akan muncul setelah hasil tersedia.
      </div>
    `;
    return;
  }

  elements.topCodes.innerHTML = results.slice(0, 3).map((result) => `
    <span class="interest-code-chip" style="--chip-color:${result.color}">
      ${result.key} - ${escapeHtml(result.name)}
    </span>
  `).join("");

  elements.dimensionChart.innerHTML = results.map((result) => `
    <div class="interest-bar-row">
      <div class="interest-bar-row__label">
        <strong>${result.key}</strong>
        <span>${escapeHtml(result.name)}</span>
      </div>
      <div class="interest-bar">
        <span class="interest-bar__fill" style="width:${result.percent}%; background:${result.color}"></span>
      </div>
      <div class="interest-bar-row__value">${result.score}</div>
    </div>
  `).join("");

  elements.recommendationList.innerHTML = results.slice(0, 3).map(buildRecommendationMarkup).join("");
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = `
      <div class="prosem-empty">
        Belum ada hasil asesmen yang disimpan.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = state.history.map((entry) => `
    <article class="interest-history-card">
      <div>
        <h3>${escapeHtml(entry.studentName || "Peserta didik")}</h3>
        <p>${escapeHtml(entry.studentClass || "-")} | ${escapeHtml(entry.schoolName || "-")}</p>
        <p>Kode minat: <strong>${escapeHtml(entry.topCode)}</strong> | ${escapeHtml(formatDate(new Date(entry.savedAt)))}</p>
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
  elements.accessCodeInput.value = state.accessCode;
  elements.studentClassInput.value = state.studentClass;
  elements.schoolNameInput.value = state.schoolName;
  elements.supportProfileInput.value = state.supportProfile;
  elements.accessStatus.textContent = state.status;
}

function render() {
  syncInputs();
  renderQuestionnaire();
  const results = getRankedResults();
  renderSummary(results);
  renderResultProfile(results);
  renderHistory();
  elements.saveAssessmentButton.disabled = !state.validated || getCompletedCount() === 0;
  saveState();
}

function updateIdentityField(key, value) {
  state[key] = value;
  saveState();
}

function validateAccess() {
  if (!state.studentName.trim()) {
    state.status = "Nama peserta didik perlu diisi terlebih dahulu.";
    state.validated = false;
    render();
    return;
  }

  if (!isValidEmail(state.studentEmail)) {
    state.status = "Format email belum valid. Gunakan format nama@email.com.";
    state.validated = false;
    render();
    return;
  }

  if (!state.accessCode.trim()) {
    state.status = "Kode akses atau kode kelas perlu diisi agar alur akses tetap rapi.";
    state.validated = false;
    render();
    return;
  }

  state.validated = true;
  state.status = "Akses valid. Kuisioner minat bakat siap diisi.";
  render();
}

function fillSample() {
  state.studentName = "Aisyah Nabila";
  state.studentEmail = "aisyah.nabila@example.com";
  state.accessCode = "SLB7A";
  state.studentClass = "VII";
  state.schoolName = "SLB Negeri Harapan";
  state.supportProfile = "Instruksi singkat, visual jelas, penguatan positif, dan pendampingan seperlunya.";
  state.validated = true;
  state.status = "Contoh data dimuat. Anda bisa mengubah identitas dan respons kapan saja.";
  state.responses = { ...SAMPLE_RESPONSES };
  render();
}

function resetAssessment() {
  const fresh = createDefaultState();
  Object.assign(state, fresh);
  render();
}

function saveAssessment() {
  if (!state.validated || getCompletedCount() === 0) {
    state.status = "Validasi akses dan isi kuisioner terlebih dahulu sebelum menyimpan hasil.";
    render();
    return;
  }

  const results = getRankedResults();
  state.history = [
    {
      id: `${Date.now()}`,
      studentName: state.studentName,
      studentClass: state.studentClass,
      schoolName: state.schoolName,
      supportProfile: state.supportProfile,
      topCode: getTopCode(results),
      responses: { ...state.responses },
      validated: true,
      studentEmail: state.studentEmail,
      accessCode: state.accessCode,
      savedAt: new Date().toISOString()
    },
    ...state.history
  ].slice(0, 20);

  state.status = "Hasil asesmen berhasil disimpan ke riwayat lokal browser.";
  render();
}

function loadHistory(id) {
  const entry = state.history.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.studentName = entry.studentName || "";
  state.studentClass = entry.studentClass || "";
  state.schoolName = entry.schoolName || "";
  state.supportProfile = entry.supportProfile || "";
  state.studentEmail = entry.studentEmail || "";
  state.accessCode = entry.accessCode || "";
  state.responses = { ...entry.responses };
  state.validated = true;
  state.status = "Riwayat asesmen dimuat kembali.";
  render();
}

function deleteHistory(id) {
  state.history = state.history.filter((item) => item.id !== id);
  render();
}

function buildWordDocument() {
  const results = getRankedResults();
  const completed = getCompletedCount();

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Hasil Minat Bakat</title>
      </head>
      <body>
        <h1>Hasil Asesmen Minat Bakat</h1>
        <p><strong>Nama:</strong> ${escapeHtml(state.studentName || "-")}</p>
        <p><strong>Email:</strong> ${escapeHtml(state.studentEmail || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.studentClass || "-")}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.schoolName || "-")}</p>
        <p><strong>Kode Akses:</strong> ${escapeHtml(state.accessCode || "-")}</p>
        <p><strong>Catatan Dukungan:</strong> ${escapeHtml(state.supportProfile || "-")}</p>
        <p><strong>Kode Minat Dominan:</strong> ${escapeHtml(completed ? getTopCode(results) : "-")}</p>
        <h2>Ringkasan Profil</h2>
        <p>${escapeHtml(getProfileSummary(results))}</p>
        <h2>Skor Per Dimensi</h2>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead>
            <tr>
              <th>Dimensi</th>
              <th>Nama</th>
              <th>Skor</th>
              <th>Persentase</th>
            </tr>
          </thead>
          <tbody>
            ${results.map((result) => `
              <tr>
                <td>${escapeHtml(result.key)}</td>
                <td>${escapeHtml(result.name)}</td>
                <td>${escapeHtml(result.score)}</td>
                <td>${escapeHtml(`${result.percent}%`)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <h2>Rekomendasi Tindak Lanjut</h2>
        ${results.slice(0, 3).map((result) => `
          <h3>${escapeHtml(result.key)} - ${escapeHtml(result.name)}</h3>
          <p>${escapeHtml(result.description)}</p>
          <ul>
            ${DIMENSIONS[result.key].followUp.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        `).join("")}
      </body>
    </html>
  `;
}

function exportWord() {
  const content = buildWordDocument();
  const blob = new Blob(["\ufeff", content], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = (state.studentName || "hasil-minat-bakat")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${safeName || "hasil-minat-bakat"}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

elements.studentNameInput.addEventListener("input", (event) => updateIdentityField("studentName", event.target.value));
elements.studentEmailInput.addEventListener("input", (event) => updateIdentityField("studentEmail", event.target.value));
elements.accessCodeInput.addEventListener("input", (event) => updateIdentityField("accessCode", event.target.value));
elements.studentClassInput.addEventListener("input", (event) => updateIdentityField("studentClass", event.target.value));
elements.schoolNameInput.addEventListener("input", (event) => updateIdentityField("schoolName", event.target.value));
elements.supportProfileInput.addEventListener("input", (event) => updateIdentityField("supportProfile", event.target.value));

elements.validateAccessButton.addEventListener("click", validateAccess);
elements.sampleAssessmentButton.addEventListener("click", fillSample);
elements.resetAssessmentButton.addEventListener("click", resetAssessment);
elements.saveAssessmentButton.addEventListener("click", saveAssessment);
elements.exportWordButton.addEventListener("click", exportWord);
elements.printAssessmentButton.addEventListener("click", () => window.print());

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
