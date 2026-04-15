const STORAGE_KEY = "ruang-guru-slb-deteksi-dini-autisme";

const DOMAINS = {
  SOC: {
    label: "Interaksi Sosial",
    color: "#4f83ff",
    description: "Mencakup kontak mata, respons terhadap interaksi, minat berbagi perhatian, dan keterlibatan sosial.",
    recommendations: [
      "Perbanyak permainan tatap muka sederhana, giliran, dan aktivitas berbagi perhatian dengan dukungan visual.",
      "Gunakan nama anak secara konsisten, ekspresi wajah jelas, dan penguatan positif saat ada respons sosial."
    ]
  },
  COM: {
    label: "Komunikasi",
    color: "#ff8a4d",
    description: "Mencakup respons terhadap panggilan, penggunaan bahasa, isyarat, dan kemampuan menyampaikan kebutuhan.",
    recommendations: [
      "Gunakan instruksi singkat, pilihan visual, kartu komunikasi, atau dukungan gambar jika diperlukan.",
      "Berikan waktu tunggu yang cukup agar anak sempat merespons sebelum bantuan tambahan diberikan."
    ]
  },
  REP: {
    label: "Fleksibilitas & Perilaku Berulang",
    color: "#ff5e7f",
    description: "Mencakup ketertarikan yang sangat terbatas, pola berulang, kesulitan perubahan, dan rigiditas aktivitas.",
    recommendations: [
      "Siapkan jadwal visual, transisi bertahap, dan peringatan sebelum perubahan aktivitas.",
      "Catat pemicu perilaku berulang dan sediakan alternatif aktivitas yang menenangkan."
    ]
  },
  SEN: {
    label: "Regulasi Sensorik",
    color: "#22b77b",
    description: "Mencakup respons berlebih atau kurang terhadap suara, sentuhan, gerak, tekstur, atau lingkungan.",
    recommendations: [
      "Atur lingkungan belajar agar lebih tenang, kurangi distraksi, dan sediakan jeda regulasi bila diperlukan.",
      "Amati pola sensitivitas sensorik untuk membantu menyesuaikan media, tempat duduk, dan rutinitas."
    ]
  }
};

const QUESTIONS = [
  { id: "soc1", key: "SOC", prompt: "Anak jarang menatap wajah atau mengikuti ekspresi ketika diajak berinteraksi." },
  { id: "soc2", key: "SOC", prompt: "Anak tampak kurang tertarik berbagi perhatian atau menunjukkan sesuatu kepada orang lain." },
  { id: "soc3", key: "SOC", prompt: "Anak sering terlihat berada di dunianya sendiri saat diajak bermain sosial." },
  { id: "soc4", key: "SOC", prompt: "Anak tampak kesulitan merespons saat diajak permainan timbal balik sederhana." },
  { id: "com1", key: "COM", prompt: "Anak sering tidak merespons saat namanya dipanggil meskipun pendengaran tampak baik." },
  { id: "com2", key: "COM", prompt: "Anak kesulitan menggunakan kata, gestur, atau cara lain untuk menyampaikan kebutuhan." },
  { id: "com3", key: "COM", prompt: "Bahasa anak cenderung berulang, tidak sesuai konteks, atau sulit digunakan untuk berkomunikasi dua arah." },
  { id: "com4", key: "COM", prompt: "Anak tampak kesulitan memahami instruksi sosial sederhana tanpa bantuan tambahan." },
  { id: "rep1", key: "REP", prompt: "Anak sering melakukan gerakan atau aktivitas yang berulang secara menonjol." },
  { id: "rep2", key: "REP", prompt: "Anak sangat tidak nyaman ketika rutinitas atau urutan kegiatan berubah." },
  { id: "rep3", key: "REP", prompt: "Anak memiliki minat yang sangat sempit dan sulit dialihkan ke aktivitas lain." },
  { id: "rep4", key: "REP", prompt: "Anak cenderung terpaku pada cara tertentu dalam bermain atau menggunakan benda." },
  { id: "sen1", key: "SEN", prompt: "Anak tampak sangat terganggu oleh suara, cahaya, sentuhan, atau keramaian tertentu." },
  { id: "sen2", key: "SEN", prompt: "Anak mencari sensasi tertentu secara berulang, seperti memutar benda, meloncat, atau menatap objek dekat." },
  { id: "sen3", key: "SEN", prompt: "Anak menunjukkan reaksi yang tidak biasa terhadap tekstur, makanan, atau pakaian tertentu." },
  { id: "sen4", key: "SEN", prompt: "Anak tampak sulit menenangkan diri ketika lingkungan terasa terlalu ramai atau berubah." }
];

const SCALE_LABELS = {
  1: "Sangat Jarang",
  2: "Jarang",
  3: "Kadang",
  4: "Sering",
  5: "Sangat Sering"
};

const SAMPLE_RESPONSES = {
  soc1: 4, soc2: 4, soc3: 5, soc4: 4,
  com1: 3, com2: 4, com3: 3, com4: 4,
  rep1: 4, rep2: 4, rep3: 3, rep4: 4,
  sen1: 3, sen2: 4, sen3: 3, sen4: 4
};

function createDefaultState() {
  return {
    childName: "",
    userEmail: "",
    ageMonths: "",
    groupName: "",
    schoolName: "",
    observer: "",
    supportNotes: "",
    teacherNotes: "",
    validated: false,
    status: "Masukkan email pengguna dan data anak untuk memulai skrining awal.",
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
  childNameInput: document.querySelector("#childNameInput"),
  userEmailInput: document.querySelector("#userEmailInput"),
  ageMonthsInput: document.querySelector("#ageMonthsInput"),
  groupInput: document.querySelector("#groupInput"),
  schoolNameInput: document.querySelector("#schoolNameInput"),
  observerInput: document.querySelector("#observerInput"),
  supportNotesInput: document.querySelector("#supportNotesInput"),
  teacherNotesInput: document.querySelector("#teacherNotesInput"),
  validateAccessButton: document.querySelector("#validateAccessButton"),
  loadSampleButton: document.querySelector("#loadSampleButton"),
  resetAssessmentButton: document.querySelector("#resetAssessmentButton"),
  accessStatus: document.querySelector("#accessStatus"),
  questionnaireGrid: document.querySelector("#questionnaireGrid"),
  summaryGrid: document.querySelector("#summaryGrid"),
  riskBadges: document.querySelector("#riskBadges"),
  profileSummary: document.querySelector("#profileSummary"),
  domainChart: document.querySelector("#domainChart"),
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

function getDomainResults() {
  const totals = { SOC: 0, COM: 0, REP: 0, SEN: 0 };
  const maxPerDomain = QUESTIONS.filter((question) => question.key === "SOC").length * 5;

  QUESTIONS.forEach((question) => {
    totals[question.key] += Number(state.responses[question.id] || 0);
  });

  return Object.entries(totals)
    .map(([key, score]) => ({
      key,
      score,
      percent: Math.round((score / maxPerDomain) * 100),
      ...DOMAINS[key]
    }))
    .sort((left, right) => right.score - left.score);
}

function getRiskAssessment(results) {
  const total = results.reduce((sum, item) => sum + item.score, 0);
  const highFlags = QUESTIONS.filter((question) => Number(state.responses[question.id] || 0) >= 4).length;

  if (total >= 56 || highFlags >= 8) {
    return {
      level: "Perlu Rujukan Segera",
      color: "#d94d6a",
      note: "Terlihat banyak indikator yang perlu segera dikonsultasikan ke profesional tumbuh kembang."
    };
  }

  if (total >= 42 || highFlags >= 5) {
    return {
      level: "Perlu Pemantauan Lanjut",
      color: "#ff8a3d",
      note: "Ada beberapa indikator yang cukup menonjol. Lanjutkan observasi terstruktur dan diskusikan dengan profesional."
    };
  }

  return {
    level: "Tetap Pantau Berkala",
    color: "#22b77b",
    note: "Indikator yang muncul relatif ringan, namun pemantauan perkembangan tetap penting dilakukan."
  };
}

function getIdentityLine() {
  return [
    state.childName || "Anak",
    state.groupName || "Kelompok belum diisi",
    `${state.ageMonths || "-"} bulan`
  ].join(" | ");
}

function getSummaryText(results, risk) {
  if (!state.validated) {
    return "Validasi email dan data anak terlebih dahulu agar kuisioner bisa diisi dan hasil dapat dibaca.";
  }

  if (getCompletedCount() === 0) {
    return "Kuisioner belum diisi. Hasil skrining akan muncul setelah indikator diamati dan dinilai.";
  }

  const topDomain = results[0];
  return `${state.childName || "Anak"} menunjukkan perhatian tertinggi pada area ${topDomain.label}. Level hasil saat ini adalah ${risk.level}. Hasil ini tidak menegakkan diagnosis, namun dapat menjadi dasar untuk observasi lanjutan dan konsultasi profesional bila diperlukan.`;
}

function renderQuestionnaire() {
  elements.questionnaireGrid.innerHTML = QUESTIONS.map((question, index) => {
    const selectedValue = Number(state.responses[question.id] || 0);
    const disabled = state.validated ? "" : "disabled";

    return `
      <article class="autism-question-card ${state.validated ? "" : "autism-question-card--locked"}">
        <div class="autism-question-card__top">
          <span class="autism-question-card__number">${index + 1}</span>
          <span class="autism-badge" style="--autism-color:${DOMAINS[question.key].color}">
            ${question.key} - ${escapeHtml(DOMAINS[question.key].label)}
          </span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        <div class="autism-scale-row">
          ${Object.entries(SCALE_LABELS).map(([value, label]) => `
            <label class="autism-scale-option ${selectedValue === Number(value) ? "autism-scale-option--active" : ""}">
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

function renderSummary(results, risk) {
  if (getCompletedCount() === 0) {
    elements.summaryGrid.innerHTML = `
      <div class="prosem-empty">
        Isi kuisioner terlebih dahulu agar ringkasan skrining muncul di sini.
      </div>
    `;
    return;
  }

  const total = results.reduce((sum, item) => sum + item.score, 0);
  const highFlags = QUESTIONS.filter((question) => Number(state.responses[question.id] || 0) >= 4).length;

  elements.summaryGrid.innerHTML = `
    <article class="autism-score-card">
      <div class="autism-score-card__top">
        <span class="autism-badge" style="--autism-color:${risk.color}">Risiko</span>
        <strong>${escapeHtml(risk.level)}</strong>
      </div>
      <p>${escapeHtml(risk.note)}</p>
    </article>
    <article class="autism-score-card">
      <div class="autism-score-card__top">
        <span class="autism-badge" style="--autism-color:#4f83ff">Total</span>
        <strong>${total}</strong>
      </div>
      <p>Total skor seluruh indikator yang teramati.</p>
    </article>
    <article class="autism-score-card">
      <div class="autism-score-card__top">
        <span class="autism-badge" style="--autism-color:#ff8a4d">Red Flag</span>
        <strong>${highFlags}</strong>
      </div>
      <p>Jumlah indikator dengan nilai tinggi yang perlu perhatian lebih.</p>
    </article>
    <article class="autism-score-card">
      <div class="autism-score-card__top">
        <span class="autism-badge" style="--autism-color:#22b77b">Usia</span>
        <strong>${escapeHtml(state.ageMonths || "-")} bln</strong>
      </div>
      <p>Skrining ini paling relevan untuk pemantauan dini dan observasi perkembangan.</p>
    </article>
  `;
}

function renderResults(results, risk) {
  const completed = getCompletedCount();
  elements.printIdentity.textContent = `${getIdentityLine()} | Level: ${completed ? risk.level : "-"}`;
  elements.profileSummary.textContent = getSummaryText(results, risk);

  if (completed === 0) {
    elements.riskBadges.innerHTML = '<span class="autism-chip">Belum ada hasil</span>';
    elements.domainChart.innerHTML = `
      <div class="prosem-empty">
        Grafik domain akan muncul setelah kuisioner diisi.
      </div>
    `;
    elements.recommendationList.innerHTML = `
      <div class="prosem-empty">
        Rekomendasi tindak lanjut akan muncul setelah hasil tersedia.
      </div>
    `;
    return;
  }

  elements.riskBadges.innerHTML = `
    <span class="autism-chip" style="--chip-color:${risk.color}">
      ${escapeHtml(risk.level)}
    </span>
    ${results.slice(0, 2).map((result) => `
      <span class="autism-chip" style="--chip-color:${result.color}">
        ${result.key} - ${escapeHtml(result.label)}
      </span>
    `).join("")}
  `;

  elements.domainChart.innerHTML = results.map((result) => `
    <div class="autism-bar-row">
      <div class="autism-bar-row__label">
        <strong>${result.key}</strong>
        <span>${escapeHtml(result.label)}</span>
      </div>
      <div class="autism-bar">
        <span class="autism-bar__fill" style="width:${result.percent}%; background:${result.color}"></span>
      </div>
      <div class="autism-bar-row__value">${result.score}</div>
    </div>
  `).join("");

  elements.recommendationList.innerHTML = `
    <article class="autism-recommendation-card">
      <div class="autism-recommendation-card__top">
        <span class="autism-badge" style="--autism-color:${risk.color}">Interpretasi</span>
        <strong>${escapeHtml(risk.level)}</strong>
      </div>
      <p>${escapeHtml(risk.note)}</p>
      <ul class="autism-list">
        <li>Gunakan hasil ini hanya sebagai skrining awal, bukan label diagnosis.</li>
        <li>Dokumentasikan contoh perilaku nyata yang mendasari penilaian.</li>
        <li>Diskusikan hasil dengan keluarga secara hati-hati dan suportif.</li>
      </ul>
    </article>
    ${results.slice(0, 2).map((result) => `
      <article class="autism-recommendation-card">
        <div class="autism-recommendation-card__top">
          <span class="autism-badge" style="--autism-color:${result.color}">
            ${result.key} - ${escapeHtml(result.label)}
          </span>
          <strong>${result.percent}%</strong>
        </div>
        <p>${escapeHtml(result.description)}</p>
        <ul class="autism-list">
          ${result.recommendations.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    `).join("")}
  `;
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = `
      <div class="prosem-empty">
        Belum ada hasil skrining yang disimpan.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = state.history.map((entry) => `
    <article class="autism-history-card">
      <div>
        <h3>${escapeHtml(entry.childName || "Anak")}</h3>
        <p>${escapeHtml(entry.groupName || "-")} | ${escapeHtml(entry.ageMonths || "-")} bulan</p>
        <p>Level: <strong>${escapeHtml(entry.riskLevel)}</strong> | ${escapeHtml(formatDate(new Date(entry.savedAt)))}</p>
      </div>
      <div class="tool-actions">
        <button class="workspace-button workspace-button--ghost" type="button" data-action="load-history" data-id="${entry.id}">Muat</button>
        <button class="workspace-button workspace-button--ghost" type="button" data-action="delete-history" data-id="${entry.id}">Hapus</button>
      </div>
    </article>
  `).join("");
}

function syncInputs() {
  elements.childNameInput.value = state.childName;
  elements.userEmailInput.value = state.userEmail;
  elements.ageMonthsInput.value = state.ageMonths;
  elements.groupInput.value = state.groupName;
  elements.schoolNameInput.value = state.schoolName;
  elements.observerInput.value = state.observer;
  elements.supportNotesInput.value = state.supportNotes;
  elements.teacherNotesInput.value = state.teacherNotes;
  elements.accessStatus.textContent = state.status;
}

function render() {
  syncInputs();
  renderQuestionnaire();
  const results = getDomainResults();
  const risk = getRiskAssessment(results);
  renderSummary(results, risk);
  renderResults(results, risk);
  renderHistory();
  elements.saveResultButton.disabled = !state.validated || getCompletedCount() === 0;
  saveState();
}

function updateField(key, value) {
  state[key] = value;
  saveState();
}

function validateAccess() {
  const ageMonths = Number(state.ageMonths || 0);

  if (!state.childName.trim()) {
    state.validated = false;
    state.status = "Nama anak perlu diisi terlebih dahulu.";
    render();
    return;
  }

  if (!isValidEmail(state.userEmail)) {
    state.validated = false;
    state.status = "Format email belum valid. Gunakan format nama@email.com.";
    render();
    return;
  }

  if (!ageMonths || ageMonths < 12 || ageMonths > 72) {
    state.validated = false;
    state.status = "Masukkan usia anak dalam rentang 12 sampai 72 bulan agar skrining lebih relevan.";
    render();
    return;
  }

  state.validated = true;
  state.status = "Email valid. Skrining deteksi dini siap diisi.";
  render();
}

function loadSample() {
  state.childName = "Nara Azzahra";
  state.userEmail = "nara.parent@example.com";
  state.ageMonths = "36";
  state.groupName = "TK B";
  state.schoolName = "TK Inklusi Harapan";
  state.observer = "Guru Kelas";
  state.supportNotes = "Instruksi singkat, visual konkret, dan suasana tenang.";
  state.teacherNotes = "Perlu pemantauan sosial dan transisi kegiatan.";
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
    state.status = "Validasi data dan isi kuisioner terlebih dahulu sebelum menyimpan hasil.";
    render();
    return;
  }

  const results = getDomainResults();
  const risk = getRiskAssessment(results);
  state.history = [
    {
      id: `${Date.now()}`,
      childName: state.childName,
      userEmail: state.userEmail,
      ageMonths: state.ageMonths,
      groupName: state.groupName,
      schoolName: state.schoolName,
      observer: state.observer,
      supportNotes: state.supportNotes,
      teacherNotes: state.teacherNotes,
      responses: { ...state.responses },
      riskLevel: risk.level,
      savedAt: new Date().toISOString()
    },
    ...state.history
  ].slice(0, 20);

  state.status = "Hasil skrining berhasil disimpan.";
  render();
}

function loadHistory(id) {
  const entry = state.history.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.childName = entry.childName || "";
  state.userEmail = entry.userEmail || "";
  state.ageMonths = entry.ageMonths || "";
  state.groupName = entry.groupName || "";
  state.schoolName = entry.schoolName || "";
  state.observer = entry.observer || "";
  state.supportNotes = entry.supportNotes || "";
  state.teacherNotes = entry.teacherNotes || "";
  state.responses = { ...entry.responses };
  state.validated = true;
  state.status = "Riwayat skrining dimuat kembali.";
  render();
}

function deleteHistory(id) {
  state.history = state.history.filter((item) => item.id !== id);
  render();
}

function buildWordDocument() {
  const results = getDomainResults();
  const risk = getRiskAssessment(results);

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Hasil Skrining Deteksi Dini Autisme</title>
      </head>
      <body>
        <h1>Hasil Skrining Deteksi Dini Autisme</h1>
        <p><strong>Nama Anak:</strong> ${escapeHtml(state.childName || "-")}</p>
        <p><strong>Email Pengguna:</strong> ${escapeHtml(state.userEmail || "-")}</p>
        <p><strong>Usia:</strong> ${escapeHtml(state.ageMonths || "-")} bulan</p>
        <p><strong>Kelompok/Kelas:</strong> ${escapeHtml(state.groupName || "-")}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.schoolName || "-")}</p>
        <p><strong>Pengamat:</strong> ${escapeHtml(state.observer || "-")}</p>
        <p><strong>Catatan Dukungan:</strong> ${escapeHtml(state.supportNotes || "-")}</p>
        <p><strong>Catatan Pengamat:</strong> ${escapeHtml(state.teacherNotes || "-")}</p>
        <p><strong>Level Perhatian:</strong> ${escapeHtml(risk.level)}</p>
        <p><strong>Catatan Penting:</strong> Hasil ini bukan diagnosis medis dan perlu ditindaklanjuti secara profesional bila indikator menonjol.</p>
        <h2>Ringkasan Skrining</h2>
        <p>${escapeHtml(getSummaryText(results, risk))}</p>
        <h2>Skor Per Domain</h2>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Domain</th>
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
        <h2>Rekomendasi Tindak Lanjut</h2>
        <p>${escapeHtml(risk.note)}</p>
        ${results.slice(0, 2).map((result) => `
          <h3>${escapeHtml(result.key)} - ${escapeHtml(result.label)}</h3>
          <p>${escapeHtml(result.description)}</p>
          <ul>
            ${result.recommendations.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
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
  const slug = (state.childName || "hasil-skrining-autisme")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${slug || "hasil-skrining-autisme"}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

elements.childNameInput.addEventListener("input", (event) => updateField("childName", event.target.value));
elements.userEmailInput.addEventListener("input", (event) => updateField("userEmail", event.target.value));
elements.ageMonthsInput.addEventListener("input", (event) => updateField("ageMonths", event.target.value));
elements.groupInput.addEventListener("input", (event) => updateField("groupName", event.target.value));
elements.schoolNameInput.addEventListener("input", (event) => updateField("schoolName", event.target.value));
elements.observerInput.addEventListener("input", (event) => updateField("observer", event.target.value));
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
