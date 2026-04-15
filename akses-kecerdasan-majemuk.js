const STORAGE_KEY = "ruang-guru-slb-akses-kecerdasan-majemuk";

const INTELLIGENCES = {
  LIN: {
    label: "Linguistik",
    color: "#4f83ff",
    description: "Kuat pada bahasa, bercerita, membaca, menulis, menyimak, dan mengolah kata.",
    strategies: [
      "Gunakan cerita pendek, kartu kata, percakapan terarah, dan aktivitas membaca/menyusun kalimat.",
      "Sediakan kesempatan menjelaskan kembali dengan kata-kata sendiri secara lisan atau tertulis."
    ]
  },
  LOG: {
    label: "Logis-Matematis",
    color: "#22b77b",
    description: "Kuat pada pola, urutan, pengelompokan, angka, penalaran, dan pemecahan masalah.",
    strategies: [
      "Gunakan tugas mengelompokkan, mencocokkan pola, langkah berurutan, atau pemecahan masalah sederhana.",
      "Berikan alasan dan hubungan sebab-akibat agar peserta didik melihat struktur materi."
    ]
  },
  VIS: {
    label: "Visual-Spasial",
    color: "#a25fff",
    description: "Kuat pada gambar, warna, bentuk, arah, tata letak, dan imajinasi visual.",
    strategies: [
      "Gunakan peta konsep, gambar, warna penanda, kartu visual, atau sketsa langkah kerja.",
      "Tampilkan materi dalam bentuk yang mudah dilihat dan dibedakan secara visual."
    ]
  },
  KIN: {
    label: "Kinestetik",
    color: "#ff8a4d",
    description: "Kuat pada gerak, praktik langsung, sentuhan, manipulasi benda, dan belajar sambil melakukan.",
    strategies: [
      "Sediakan aktivitas praktik, simulasi, permainan gerak, atau eksperimen sederhana.",
      "Pecah pembelajaran menjadi langkah pendek yang melibatkan aksi langsung."
    ]
  },
  MUS: {
    label: "Musikal",
    color: "#ff5e7f",
    description: "Kuat pada ritme, nada, lagu, pola bunyi, dan pembelajaran melalui unsur musikal.",
    strategies: [
      "Gunakan lagu, tepukan ritmis, pengulangan berirama, atau tanda suara untuk membantu mengingat.",
      "Bolehkan peserta didik belajar dengan irama sederhana yang terstruktur."
    ]
  },
  INTER: {
    label: "Interpersonal",
    color: "#1f9ac7",
    description: "Kuat pada kerja sama, memahami orang lain, interaksi sosial, dan kegiatan kelompok.",
    strategies: [
      "Gunakan kerja berpasangan, diskusi terbimbing, dan kegiatan kolaboratif yang jelas perannya.",
      "Latih keterampilan sosial positif lewat tugas membantu dan berbagi tanggung jawab."
    ]
  },
  INTRA: {
    label: "Intrapersonal",
    color: "#7b6ef6",
    description: "Kuat pada refleksi diri, memahami perasaan sendiri, dan bekerja mandiri dengan tujuan pribadi.",
    strategies: [
      "Berikan ruang refleksi singkat, pilihan tugas, dan target pribadi yang sederhana.",
      "Bantu peserta didik mengenali kekuatan dan strategi belajar yang paling nyaman baginya."
    ]
  },
  NAT: {
    label: "Naturalis",
    color: "#5da83d",
    description: "Kuat pada pengamatan alam, makhluk hidup, lingkungan, pengelompokan benda, dan konteks nyata.",
    strategies: [
      "Gunakan benda nyata, lingkungan sekitar, dan contoh yang dekat dengan kehidupan sehari-hari.",
      "Ajak peserta didik mengamati, membandingkan, dan mengelompokkan berdasarkan ciri."
    ]
  }
};

const QUESTIONS = [
  { id: "lin1", key: "LIN", prompt: "Saya senang mendengarkan cerita, membaca, atau bermain dengan kata-kata." },
  { id: "lin2", key: "LIN", prompt: "Saya suka menceritakan kembali pengalaman atau pelajaran dengan bahasa saya sendiri." },
  { id: "lin3", key: "LIN", prompt: "Saya lebih mudah mengingat jika ada kata, kalimat, atau percakapan yang jelas." },
  { id: "log1", key: "LOG", prompt: "Saya senang mencari pola, urutan, atau hubungan antarbagian." },
  { id: "log2", key: "LOG", prompt: "Saya tertarik menyelesaikan soal atau tantangan dengan berpikir langkah demi langkah." },
  { id: "log3", key: "LOG", prompt: "Saya suka mengelompokkan benda atau informasi berdasarkan aturan tertentu." },
  { id: "vis1", key: "VIS", prompt: "Saya lebih mudah paham jika melihat gambar, warna, atau bagan." },
  { id: "vis2", key: "VIS", prompt: "Saya suka memperhatikan bentuk, posisi, atau tata letak benda." },
  { id: "vis3", key: "VIS", prompt: "Saya lebih cepat mengingat jika ada contoh visual atau demonstrasi." },
  { id: "kin1", key: "KIN", prompt: "Saya lebih mudah belajar jika bisa mencoba langsung." },
  { id: "kin2", key: "KIN", prompt: "Saya suka aktivitas yang melibatkan gerak, praktik, atau menyentuh benda." },
  { id: "kin3", key: "KIN", prompt: "Saya merasa lebih paham jika belajar sambil melakukan." },
  { id: "mus1", key: "MUS", prompt: "Saya senang dengan lagu, irama, atau bunyi yang berulang." },
  { id: "mus2", key: "MUS", prompt: "Saya mudah mengingat sesuatu jika diucapkan dengan irama atau nyanyian." },
  { id: "mus3", key: "MUS", prompt: "Saya peka terhadap perbedaan nada, suara, atau pola bunyi." },
  { id: "inter1", key: "INTER", prompt: "Saya suka bekerja bersama teman atau membantu orang lain." },
  { id: "inter2", key: "INTER", prompt: "Saya nyaman berbicara dan berinteraksi dengan orang lain." },
  { id: "inter3", key: "INTER", prompt: "Saya senang kegiatan yang melibatkan kerja sama." },
  { id: "intra1", key: "INTRA", prompt: "Saya suka mengenali apa yang saya rasakan atau saya sukai." },
  { id: "intra2", key: "INTRA", prompt: "Saya nyaman belajar sendiri untuk beberapa kegiatan." },
  { id: "intra3", key: "INTRA", prompt: "Saya punya cara sendiri yang membuat saya lebih mudah belajar." },
  { id: "nat1", key: "NAT", prompt: "Saya suka mengamati tumbuhan, hewan, atau lingkungan sekitar." },
  { id: "nat2", key: "NAT", prompt: "Saya senang membandingkan dan mengelompokkan benda berdasarkan cirinya." },
  { id: "nat3", key: "NAT", prompt: "Saya tertarik pada kegiatan belajar yang memakai benda nyata atau situasi sehari-hari." }
];

const SCALE_LABELS = {
  1: "Sangat Tidak Sesuai",
  2: "Tidak Sesuai",
  3: "Cukup Sesuai",
  4: "Sesuai",
  5: "Sangat Sesuai"
};

const SAMPLE_RESPONSES = {
  lin1: 4, lin2: 5, lin3: 4,
  log1: 3, log2: 4, log3: 3,
  vis1: 5, vis2: 4, vis3: 5,
  kin1: 4, kin2: 4, kin3: 5,
  mus1: 2, mus2: 2, mus3: 2,
  inter1: 4, inter2: 4, inter3: 4,
  intra1: 3, intra2: 3, intra3: 4,
  nat1: 3, nat2: 4, nat3: 4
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
    status: "Masukkan email peserta didik untuk memulai asesmen kecerdasan majemuk.",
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
  dominantIntelligences: document.querySelector("#dominantIntelligences"),
  profileSummary: document.querySelector("#profileSummary"),
  intelligenceChart: document.querySelector("#intelligenceChart"),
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
  const totals = Object.keys(INTELLIGENCES).reduce((carry, key) => {
    carry[key] = 0;
    return carry;
  }, {});
  const maxPerType = QUESTIONS.filter((question) => question.key === "LIN").length * 5;

  QUESTIONS.forEach((question) => {
    totals[question.key] += Number(state.responses[question.id] || 0);
  });

  return Object.entries(totals)
    .map(([key, score]) => ({
      key,
      score,
      percent: Math.round((score / maxPerType) * 100),
      ...INTELLIGENCES[key]
    }))
    .sort((left, right) => right.score - left.score);
}

function getDominantCode(results) {
  return results.slice(0, 3).map((item) => item.key).join("-");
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
    return "Kuisioner belum diisi. Profil kecerdasan majemuk akan muncul setelah peserta didik memberikan respons.";
  }

  const [first, second, third] = results;
  return `${state.studentName || "Peserta didik"} menunjukkan kekuatan utama pada area ${first.label}, diikuti ${second.label} dan ${third.label}. Profil ini dapat membantu guru memilih media, aktivitas, dan pendekatan pembelajaran yang lebih sesuai dengan kekuatan peserta didik.`;
}

function renderQuestionnaire() {
  elements.questionnaireGrid.innerHTML = QUESTIONS.map((question, index) => {
    const selectedValue = Number(state.responses[question.id] || 0);
    const disabled = state.validated ? "" : "disabled";

    return `
      <article class="mi-question-card ${state.validated ? "" : "mi-question-card--locked"}">
        <div class="mi-question-card__top">
          <span class="mi-question-card__number">${index + 1}</span>
          <span class="mi-badge" style="--mi-color:${INTELLIGENCES[question.key].color}">
            ${question.key} - ${escapeHtml(INTELLIGENCES[question.key].label)}
          </span>
        </div>
        <p>${escapeHtml(question.prompt)}</p>
        <div class="mi-scale-row">
          ${Object.entries(SCALE_LABELS).map(([value, label]) => `
            <label class="mi-scale-option ${selectedValue === Number(value) ? "mi-scale-option--active" : ""}">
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
        Isi kuisioner terlebih dahulu agar ringkasan kecerdasan majemuk muncul di sini.
      </div>
    `;
    return;
  }

  elements.summaryGrid.innerHTML = results.map((result) => `
    <article class="mi-score-card">
      <div class="mi-score-card__top">
        <span class="mi-badge" style="--mi-color:${result.color}">${result.key}</span>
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
    elements.dominantIntelligences.innerHTML = '<span class="mi-chip">Belum ada hasil</span>';
    elements.intelligenceChart.innerHTML = `
      <div class="prosem-empty">
        Grafik kecerdasan majemuk akan muncul setelah kuisioner diisi.
      </div>
    `;
    elements.recommendationList.innerHTML = `
      <div class="prosem-empty">
        Rekomendasi pembelajaran akan muncul setelah hasil tersedia.
      </div>
    `;
    return;
  }

  elements.dominantIntelligences.innerHTML = results.slice(0, 3).map((result) => `
    <span class="mi-chip" style="--chip-color:${result.color}">
      ${result.key} - ${escapeHtml(result.label)}
    </span>
  `).join("");

  elements.intelligenceChart.innerHTML = results.map((result) => `
    <div class="mi-bar-row">
      <div class="mi-bar-row__label">
        <strong>${result.key}</strong>
        <span>${escapeHtml(result.label)}</span>
      </div>
      <div class="mi-bar">
        <span class="mi-bar__fill" style="width:${result.percent}%; background:${result.color}"></span>
      </div>
      <div class="mi-bar-row__value">${result.score}</div>
    </div>
  `).join("");

  elements.recommendationList.innerHTML = results.slice(0, 4).map((result) => `
    <article class="mi-recommendation-card">
      <div class="mi-recommendation-card__top">
        <span class="mi-badge" style="--mi-color:${result.color}">
          ${result.key} - ${escapeHtml(result.label)}
        </span>
        <strong>${result.percent}%</strong>
      </div>
      <p>${escapeHtml(result.description)}</p>
      <ul class="mi-list">
        ${result.strategies.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = `
      <div class="prosem-empty">
        Belum ada hasil asesmen kecerdasan majemuk yang disimpan.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = state.history.map((entry) => `
    <article class="mi-history-card">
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
  state.status = "Email valid. Tes kecerdasan majemuk siap diisi.";
  render();
}

function loadSample() {
  state.studentName = "Fathin Rahma";
  state.studentEmail = "fathin.rahma@example.com";
  state.studentClass = "VI";
  state.schoolName = "SLB Negeri Bina Insani";
  state.supportNotes = "Visual konkret, pengulangan singkat, dan aktivitas langsung.";
  state.teacherNotes = "Perlu lebih banyak aktivitas visual dan praktik berpasangan.";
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

  state.status = "Hasil asesmen kecerdasan majemuk berhasil disimpan.";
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
  state.status = "Riwayat asesmen kecerdasan majemuk dimuat kembali.";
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
        <title>Hasil Kecerdasan Majemuk</title>
      </head>
      <body>
        <h1>Hasil Asesmen Kecerdasan Majemuk</h1>
        <p><strong>Nama:</strong> ${escapeHtml(state.studentName || "-")}</p>
        <p><strong>Email:</strong> ${escapeHtml(state.studentEmail || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.studentClass || "-")}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.schoolName || "-")}</p>
        <p><strong>Dukungan:</strong> ${escapeHtml(state.supportNotes || "-")}</p>
        <p><strong>Catatan Guru:</strong> ${escapeHtml(state.teacherNotes || "-")}</p>
        <p><strong>Profil Dominan:</strong> ${escapeHtml(getCompletedCount() ? getDominantCode(results) : "-")}</p>
        <h2>Ringkasan Profil</h2>
        <p>${escapeHtml(getSummaryText(results))}</p>
        <h2>Skor Per Area Kecerdasan</h2>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Kecerdasan</th>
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
        <h2>Rekomendasi Pembelajaran</h2>
        ${results.slice(0, 4).map((result) => `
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
  const slug = (state.studentName || "hasil-kecerdasan-majemuk")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${slug || "hasil-kecerdasan-majemuk"}.doc`;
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
