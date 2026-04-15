const STORAGE_KEY = "ruang-guru-slb-lkpd";

const DIMENSION_OPTIONS = [
  {
    value: "keimanan_dan_ketakwaan_kepada_tuhan_yme",
    label: "Keimanan dan ketakwaan kepada Tuhan Yang Maha Esa"
  },
  { value: "kewargaan", label: "Kewargaan" },
  { value: "penalaran_kritis", label: "Penalaran kritis" },
  { value: "kreativitas", label: "Kreativitas" },
  { value: "kolaborasi", label: "Kolaborasi" },
  { value: "kemandirian", label: "Kemandirian" },
  { value: "kesehatan", label: "Kesehatan" },
  { value: "komunikasi", label: "Komunikasi" }
];

const NEED_TEMPLATES = {
  "Umum SLB": {
    instructions: "Baca petunjuk dengan tenang. Kerjakan kegiatan satu per satu. Jika ada bagian yang sulit, minta bantuan guru.",
    adaptation: "Gunakan kalimat singkat, visual sederhana, contoh konkret, dan waktu kerja yang fleksibel sesuai kebutuhan murid.",
    resources: "LKPD, alat tulis, media visual, dan benda konkret yang terkait dengan topik.",
    studentProfile: "Peserta didik membutuhkan arahan yang runtut, penguatan positif, dan kesempatan mencoba dengan bantuan bertahap.",
    successCriteria: "Peserta didik dapat mengikuti petunjuk, menyelesaikan aktivitas utama, dan menunjukkan pemahaman dasar terhadap topik.",
    diagnostic: "Asesmen awal dilakukan melalui tanya jawab singkat dan observasi pengetahuan awal sebelum kegiatan inti dimulai.",
    processAssessment: "Asesmen proses dilakukan melalui observasi partisipasi, ketepatan langkah kerja, dan dukungan yang diperlukan selama aktivitas.",
    finalAssessment: "Asesmen akhir dilakukan melalui hasil kerja pada LKPD, jawaban akhir, atau unjuk kerja singkat.",
    dimensions: ["kemandirian", "komunikasi"],
    reflectionQuestions: [
      "Bagian mana yang paling mudah untuk saya kerjakan?",
      "Bagian mana yang masih perlu bantuan guru?",
      "Apa yang akan saya coba lebih baik pada kegiatan berikutnya?"
    ],
    activities: [
      {
        stage: "Orientasi",
        title: "Menghubungkan topik dengan pengalaman murid",
        duration: 10,
        teacherPrompt: "Guru mengajak murid mengamati contoh sederhana yang dekat dengan kehidupan sehari-hari.",
        studentTask: "Murid mengamati contoh, menjawab pertanyaan awal, lalu menyebutkan pengalaman yang mirip dengan topik.",
        output: "Jawaban lisan atau cek awal sederhana",
        assessmentFocus: "Pengetahuan awal dan kesiapan belajar",
        differentiation: "Gunakan gambar, benda konkret, atau pilihan jawaban visual bila diperlukan."
      },
      {
        stage: "Memahami",
        title: "Mencermati contoh dan pola utama",
        duration: 15,
        teacherPrompt: "Guru memberi contoh langkah penyelesaian atau cara kerja yang jelas dan singkat.",
        studentTask: "Murid mencermati contoh, menandai informasi penting, lalu mencoba 1-2 soal latihan terbimbing.",
        output: "Catatan sederhana atau latihan terbimbing",
        assessmentFocus: "Pemahaman konsep dasar",
        differentiation: "Pecah langkah kerja menjadi bagian kecil dan beri model visual."
      },
      {
        stage: "Mengaplikasikan",
        title: "Mengerjakan tugas inti LKPD",
        duration: 25,
        teacherPrompt: "Guru mengarahkan murid menyelesaikan tugas utama secara mandiri atau berpasangan sesuai kebutuhan.",
        studentTask: "Murid mengerjakan tugas inti pada LKPD menggunakan strategi yang telah dicontohkan.",
        output: "Hasil kerja tertulis atau produk sederhana",
        assessmentFocus: "Ketepatan hasil, kemandirian, dan partisipasi",
        differentiation: "Sediakan alternatif respons seperti menunjuk, menghubungkan, menempel, atau menjawab lisan."
      },
      {
        stage: "Merefleksi",
        title: "Menyimpulkan hasil belajar",
        duration: 10,
        teacherPrompt: "Guru mengajak murid meninjau kembali hasil pekerjaan dan kesulitan yang muncul.",
        studentTask: "Murid memilih atau menuliskan hal yang sudah dipahami dan hal yang masih perlu dibantu.",
        output: "Refleksi singkat atau exit ticket",
        assessmentFocus: "Pemahaman akhir dan kesiapan tindak lanjut",
        differentiation: "Gunakan emotikon, checklist, atau pilihan visual untuk membantu refleksi."
      }
    ]
  },
  "Tunagrahita Ringan": {
    instructions: "Kerjakan LKPD dari nomor pertama. Baca atau dengarkan petunjuk dengan pelan. Tanyakan pada guru jika ada yang belum jelas.",
    adaptation: "Kurangi jumlah soal, gunakan kalimat sangat sederhana, contoh konkret, dan pengulangan langkah kerja.",
    resources: "Benda konkret, kartu gambar, lembar bantu langkah, dan alat tulis.",
    studentProfile: "Peserta didik membutuhkan instruksi singkat, latihan bertahap, pengulangan, dan penguatan langsung.",
    successCriteria: "Peserta didik mampu mengikuti langkah utama dan menyelesaikan tugas inti dengan bantuan minimal.",
    diagnostic: "Cek kemampuan awal dilakukan dengan contoh konkret atau soal sangat singkat yang relevan dengan topik.",
    processAssessment: "Pantau kemampuan mengikuti instruksi, mengenali contoh, dan menyelesaikan tugas secara bertahap.",
    finalAssessment: "Nilai hasil kerja akhir berdasarkan ketepatan, kerapian, dan kemandirian murid.",
    dimensions: ["kemandirian", "komunikasi"],
    reflectionQuestions: [
      "Saya paling paham bagian yang mana?",
      "Saya masih butuh bantuan pada bagian apa?",
      "Saya senang belajar dengan alat bantu apa?"
    ],
    activities: []
  },
  Autisme: {
    instructions: "Kerjakan satu bagian terlebih dahulu. Fokus pada tugas yang sedang dikerjakan. Ikuti urutan kegiatan dari atas ke bawah.",
    adaptation: "Gunakan jadwal visual, rutinitas yang konsisten, minim distraksi, dan satu instruksi untuk satu langkah kerja.",
    resources: "Visual schedule, kartu gambar, timer, worksheet ringkas, dan alat bantu fokus.",
    studentProfile: "Peserta didik membutuhkan struktur yang jelas, lingkungan tenang, dan petunjuk yang konsisten untuk menjaga fokus.",
    successCriteria: "Peserta didik mampu menyelesaikan aktivitas inti secara terarah dan menunjukkan respons terhadap tugas yang diberikan.",
    diagnostic: "Cek awal dilakukan melalui observasi fokus perhatian, respons terhadap instruksi, dan pengetahuan awal singkat.",
    processAssessment: "Pantau fokus, respons terhadap transisi, dan penyelesaian langkah tugas pada setiap tahap.",
    finalAssessment: "Gunakan hasil kerja inti, respons refleksi, dan catatan observasi sebagai dasar tindak lanjut.",
    dimensions: ["kemandirian", "komunikasi", "kesehatan"],
    reflectionQuestions: [
      "Aktivitas mana yang paling saya sukai hari ini?",
      "Bagian mana yang membuat saya perlu jeda atau bantuan?",
      "Apa yang bisa membantu saya belajar lebih nyaman?"
    ],
    activities: []
  },
  Tunarungu: {
    instructions: "Perhatikan gambar, kata kunci, dan contoh. Baca setiap tugas dengan teliti sebelum menjawab.",
    adaptation: "Perkuat visual, gunakan kalimat lugas, hindari instruksi panjang, dan tampilkan kata kunci dengan jelas.",
    resources: "Gambar, kartu istilah, contoh tertulis, dan media visual pendukung.",
    studentProfile: "Peserta didik membutuhkan dukungan visual yang kuat, penegasan kata kunci, dan instruksi tertulis yang lugas.",
    successCriteria: "Peserta didik dapat memahami petunjuk dan menyelesaikan tugas berdasarkan contoh visual yang disediakan.",
    diagnostic: "Cek awal dilakukan dengan mengaitkan gambar atau kata kunci yang sudah dikenal murid.",
    processAssessment: "Pantau pemahaman instruksi tertulis, penggunaan kosakata, dan ketepatan respons terhadap tugas.",
    finalAssessment: "Gunakan hasil kerja tertulis atau visual sebagai bukti pencapaian tujuan.",
    dimensions: ["komunikasi", "kemandirian"],
    reflectionQuestions: [
      "Kata atau gambar apa yang paling membantu saya hari ini?",
      "Bagian mana yang masih ingin saya tanyakan?",
      "Apa strategi belajar yang paling cocok untuk saya?"
    ],
    activities: []
  },
  Tunanetra: {
    instructions: "Gunakan media akses yang tersedia. Dengarkan petunjuk dengan cermat dan kerjakan langkah demi langkah.",
    adaptation: "Sediakan deskripsi verbal rinci, alternatif audio atau braille, dan ruang kerja yang mudah diakses.",
    resources: "Audio, braille, alat bantu taktil, dan pendampingan verbal seperlunya.",
    studentProfile: "Peserta didik membutuhkan media akses yang sesuai, deskripsi yang jelas, dan orientasi aktivitas secara verbal.",
    successCriteria: "Peserta didik dapat mengikuti alur kerja LKPD dengan media akses yang sesuai dan menghasilkan respons yang dapat dinilai.",
    diagnostic: "Cek awal dilakukan melalui tanya jawab verbal atau identifikasi benda/konsep yang telah dikenal.",
    processAssessment: "Pantau kemandirian penggunaan media akses, ketepatan langkah, dan kualitas respons verbal/taktil.",
    finalAssessment: "Nilai hasil kerja verbal, braille, atau produk taktil sesuai tujuan pembelajaran.",
    dimensions: ["kemandirian", "komunikasi"],
    reflectionQuestions: [
      "Bagian mana yang paling mudah saya pahami?",
      "Media apa yang paling membantu saya belajar?",
      "Apa yang ingin saya latih lagi?"
    ],
    activities: []
  },
  Tunadaksa: {
    instructions: "Kerjakan dengan posisi dan alat yang paling nyaman. Jika perlu, gunakan bantuan alat atau waktu tambahan.",
    adaptation: "Berikan fleksibilitas cara menjawab, penyesuaian posisi kerja, dan waktu tambahan bila dibutuhkan.",
    resources: "Alat bantu tulis, perangkat digital, alas kerja, dan penyesuaian posisi duduk.",
    studentProfile: "Peserta didik memerlukan akses fisik yang nyaman serta fleksibilitas dalam cara memberikan respons.",
    successCriteria: "Peserta didik dapat menyelesaikan aktivitas inti dengan cara respons yang paling sesuai dan nyaman.",
    diagnostic: "Cek awal dilakukan melalui tanya jawab dan percobaan singkat menggunakan alat yang tersedia.",
    processAssessment: "Pantau partisipasi, efektivitas penggunaan alat bantu, dan ketepatan penyelesaian tugas.",
    finalAssessment: "Gunakan hasil kerja akhir dengan mempertimbangkan aksesibilitas dan usaha murid.",
    dimensions: ["kemandirian", "kolaborasi"],
    reflectionQuestions: [
      "Cara kerja apa yang paling nyaman bagi saya?",
      "Alat bantu apa yang paling membantu saya menyelesaikan tugas?",
      "Apa yang ingin saya tingkatkan pada pertemuan berikutnya?"
    ],
    activities: []
  },
  "Hambatan Belajar Spesifik": {
    instructions: "Baca petunjuk pelan-pelan. Tandai kata penting, lalu kerjakan satu tugas sampai selesai sebelum pindah ke tugas berikutnya.",
    adaptation: "Gunakan font jelas, jeda antar tugas, pecah instruksi menjadi potongan kecil, dan contoh yang konsisten.",
    resources: "Penanda kata kunci, kartu bantu, contoh pengerjaan, dan media visual pendukung.",
    studentProfile: "Peserta didik membutuhkan struktur yang konsisten, kata kunci yang dipertegas, dan latihan yang bertahap.",
    successCriteria: "Peserta didik mampu mengidentifikasi informasi penting dan menyelesaikan tugas inti dengan strategi yang sesuai.",
    diagnostic: "Cek awal dilakukan dengan membaca contoh atau menjawab pertanyaan singkat tentang topik.",
    processAssessment: "Pantau kemampuan menemukan kata penting, mengikuti langkah, dan memperbaiki jawaban setelah umpan balik.",
    finalAssessment: "Gunakan hasil kerja akhir dan catatan perbaikan selama proses untuk menilai pencapaian.",
    dimensions: ["penalaran_kritis", "kemandirian"],
    reflectionQuestions: [
      "Kata atau petunjuk mana yang paling membantu saya?",
      "Bagian mana yang perlu saya baca ulang?",
      "Strategi apa yang akan saya gunakan lagi besok?"
    ],
    activities: []
  },
  "Tunagrahita Sedang": {
    instructions: "Ikuti petunjuk guru. Kerjakan satu tugas sederhana setiap kali. Gunakan contoh yang sudah ditunjukkan.",
    adaptation: "Gunakan tugas sangat singkat, bantuan verbal langsung, banyak contoh konkret, dan pilihan respons terbatas.",
    resources: "Benda konkret, kartu gambar besar, contoh jadi, dan media manipulatif.",
    studentProfile: "Peserta didik membutuhkan bantuan intensif, arahan langkah demi langkah, dan penguatan setelah setiap keberhasilan kecil.",
    successCriteria: "Peserta didik mampu merespons tugas inti sesuai target sederhana yang telah ditetapkan guru.",
    diagnostic: "Cek awal dilakukan melalui observasi respons terhadap contoh konkret dan instruksi sederhana.",
    processAssessment: "Pantau kemampuan meniru, mencocokkan, memilih, atau merespons tugas sederhana selama kegiatan.",
    finalAssessment: "Nilai keberhasilan berdasarkan target individual dan respons nyata peserta didik.",
    dimensions: ["kemandirian", "komunikasi"],
    reflectionQuestions: [
      "Tugas mana yang bisa saya lakukan hari ini?",
      "Saya paling senang saat kegiatan apa?",
      "Bantuan apa yang paling saya butuhkan?"
    ],
    activities: []
  }
};

function cloneActivities(list) {
  return list.map((item) => ({
    id: `act-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    ...item
  }));
}

function createDefaultState() {
  return {
    title: "",
    school: "",
    subject: "",
    phase: "",
    semester: "Ganjil",
    topic: "",
    goal: "",
    timeAllocation: "2 x 40 menit",
    specialNeed: "Umum SLB",
    studentProfile: "",
    resources: "",
    instructions: "",
    adaptation: "",
    successCriteria: "",
    diagnostic: "",
    processAssessment: "",
    finalAssessment: "",
    selectedDimensions: [],
    reflectionQuestions: "",
    followUp: "Guru memberikan penguatan singkat dan menyiapkan tindak lanjut berdasarkan hasil kerja murid.",
    showTeacherNotes: true,
    currentActivityId: null,
    stage: "Orientasi",
    activityTitle: "",
    duration: 15,
    teacherPrompt: "",
    studentTask: "",
    output: "",
    assessmentFocus: "",
    differentiation: "",
    activities: [],
    versions: []
  };
}

const state = createDefaultState();

const elements = {
  titleInput: document.querySelector("#titleInput"),
  schoolInput: document.querySelector("#schoolInput"),
  subjectInput: document.querySelector("#subjectInput"),
  phaseInput: document.querySelector("#phaseInput"),
  semesterInput: document.querySelector("#semesterInput"),
  topicInput: document.querySelector("#topicInput"),
  goalInput: document.querySelector("#goalInput"),
  timeInput: document.querySelector("#timeInput"),
  specialNeedInput: document.querySelector("#specialNeedInput"),
  studentProfileInput: document.querySelector("#studentProfileInput"),
  resourcesInput: document.querySelector("#resourcesInput"),
  instructionsInput: document.querySelector("#instructionsInput"),
  adaptationInput: document.querySelector("#adaptationInput"),
  successCriteriaInput: document.querySelector("#successCriteriaInput"),
  diagnosticInput: document.querySelector("#diagnosticInput"),
  processAssessmentInput: document.querySelector("#processAssessmentInput"),
  finalAssessmentInput: document.querySelector("#finalAssessmentInput"),
  reflectionInput: document.querySelector("#reflectionInput"),
  followUpInput: document.querySelector("#followUpInput"),
  dimensionOptions: document.querySelector("#dimensionOptions"),
  applyTemplateButton: document.querySelector("#applyTemplateButton"),
  loadSampleButton: document.querySelector("#loadSampleButton"),
  resetLkpdButton: document.querySelector("#resetLkpdButton"),
  stageInput: document.querySelector("#stageInput"),
  activityTitleInput: document.querySelector("#activityTitleInput"),
  durationInput: document.querySelector("#durationInput"),
  teacherPromptInput: document.querySelector("#teacherPromptInput"),
  studentTaskInput: document.querySelector("#studentTaskInput"),
  outputInput: document.querySelector("#outputInput"),
  assessmentFocusInput: document.querySelector("#assessmentFocusInput"),
  differentiationInput: document.querySelector("#differentiationInput"),
  saveActivityButton: document.querySelector("#saveActivityButton"),
  newActivityButton: document.querySelector("#newActivityButton"),
  summaryGrid: document.querySelector("#summaryGrid"),
  showTeacherNotesInput: document.querySelector("#showTeacherNotesInput"),
  saveVersionButton: document.querySelector("#saveVersionButton"),
  printButton: document.querySelector("#printButton"),
  exportWordButton: document.querySelector("#exportWordButton"),
  activityList: document.querySelector("#activityList"),
  versionList: document.querySelector("#versionList"),
  previewSheet: document.querySelector("#previewSheet"),
  printPreview: document.querySelector("#printPreview"),
  printMeta: document.querySelector("#printMeta")
};

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeLines(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function toFileSlug(text) {
  return String(text || "lkpd")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function clamp(value, min, max) {
  return Math.min(Math.max(Number(value) || min, min), max);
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
    Object.assign(state, createDefaultState(), stored, {
      selectedDimensions: Array.isArray(stored.selectedDimensions) ? stored.selectedDimensions : [],
      activities: Array.isArray(stored.activities) ? stored.activities : [],
      versions: Array.isArray(stored.versions) ? stored.versions : [],
      duration: clamp(stored.duration || 15, 5, 180),
      showTeacherNotes: stored.showTeacherNotes !== false
    });
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function getNeedTemplate() {
  return NEED_TEMPLATES[state.specialNeed] || NEED_TEMPLATES["Umum SLB"];
}

function formatDimensions(list) {
  return list
    .map((value) => DIMENSION_OPTIONS.find((option) => option.value === value)?.label || value)
    .join(", ");
}

function syncMetaForm() {
  elements.titleInput.value = state.title;
  elements.schoolInput.value = state.school;
  elements.subjectInput.value = state.subject;
  elements.phaseInput.value = state.phase;
  elements.semesterInput.value = state.semester;
  elements.topicInput.value = state.topic;
  elements.goalInput.value = state.goal;
  elements.timeInput.value = state.timeAllocation;
  elements.specialNeedInput.value = state.specialNeed;
  elements.studentProfileInput.value = state.studentProfile;
  elements.resourcesInput.value = state.resources;
  elements.instructionsInput.value = state.instructions;
  elements.adaptationInput.value = state.adaptation;
  elements.successCriteriaInput.value = state.successCriteria;
  elements.diagnosticInput.value = state.diagnostic;
  elements.processAssessmentInput.value = state.processAssessment;
  elements.finalAssessmentInput.value = state.finalAssessment;
  elements.reflectionInput.value = state.reflectionQuestions;
  elements.followUpInput.value = state.followUp;
  elements.showTeacherNotesInput.checked = state.showTeacherNotes;
}

function readMetaForm() {
  state.title = elements.titleInput.value.trim();
  state.school = elements.schoolInput.value.trim();
  state.subject = elements.subjectInput.value.trim();
  state.phase = elements.phaseInput.value.trim();
  state.semester = elements.semesterInput.value;
  state.topic = elements.topicInput.value.trim();
  state.goal = elements.goalInput.value.trim();
  state.timeAllocation = elements.timeInput.value.trim();
  state.specialNeed = elements.specialNeedInput.value;
  state.studentProfile = elements.studentProfileInput.value.trim();
  state.resources = elements.resourcesInput.value.trim();
  state.instructions = elements.instructionsInput.value.trim();
  state.adaptation = elements.adaptationInput.value.trim();
  state.successCriteria = elements.successCriteriaInput.value.trim();
  state.diagnostic = elements.diagnosticInput.value.trim();
  state.processAssessment = elements.processAssessmentInput.value.trim();
  state.finalAssessment = elements.finalAssessmentInput.value.trim();
  state.reflectionQuestions = elements.reflectionInput.value.trim();
  state.followUp = elements.followUpInput.value.trim();
  state.showTeacherNotes = elements.showTeacherNotesInput.checked;
}

function syncActivityForm() {
  elements.stageInput.value = state.stage;
  elements.activityTitleInput.value = state.activityTitle;
  elements.durationInput.value = state.duration;
  elements.teacherPromptInput.value = state.teacherPrompt;
  elements.studentTaskInput.value = state.studentTask;
  elements.outputInput.value = state.output;
  elements.assessmentFocusInput.value = state.assessmentFocus;
  elements.differentiationInput.value = state.differentiation;
}

function readActivityForm() {
  state.stage = elements.stageInput.value;
  state.activityTitle = elements.activityTitleInput.value.trim();
  state.duration = clamp(elements.durationInput.value, 5, 180);
  state.teacherPrompt = elements.teacherPromptInput.value.trim();
  state.studentTask = elements.studentTaskInput.value.trim();
  state.output = elements.outputInput.value.trim();
  state.assessmentFocus = elements.assessmentFocusInput.value.trim();
  state.differentiation = elements.differentiationInput.value.trim();
}

function resetActivityForm() {
  state.currentActivityId = null;
  state.stage = "Orientasi";
  state.activityTitle = "";
  state.duration = 15;
  state.teacherPrompt = "";
  state.studentTask = "";
  state.output = "";
  state.assessmentFocus = "";
  state.differentiation = "";
  syncActivityForm();
}

function renderDimensionOptions() {
  elements.dimensionOptions.innerHTML = DIMENSION_OPTIONS.map((option) => `
    <label class="lkpd-dimension-option ${state.selectedDimensions.includes(option.value) ? "lkpd-dimension-option--active" : ""}">
      <input type="checkbox" value="${option.value}" ${state.selectedDimensions.includes(option.value) ? "checked" : ""}>
      <span>${escapeHtml(option.label)}</span>
    </label>
  `).join("");
}

function buildActivityPayload() {
  return {
    id: state.currentActivityId || `act-${Date.now()}`,
    stage: state.stage,
    title: state.activityTitle,
    duration: state.duration,
    teacherPrompt: state.teacherPrompt,
    studentTask: state.studentTask,
    output: state.output,
    assessmentFocus: state.assessmentFocus,
    differentiation: state.differentiation
  };
}

function saveActivity() {
  readActivityForm();
  if (!state.activityTitle || !state.studentTask) {
    window.alert("Judul aktivitas dan tugas murid perlu diisi terlebih dahulu.");
    return;
  }

  const payload = buildActivityPayload();
  const existingIndex = state.activities.findIndex((item) => item.id === payload.id);

  if (existingIndex >= 0) {
    state.activities.splice(existingIndex, 1, payload);
  } else {
    state.activities.push(payload);
  }

  state.activities.sort((left, right) => {
    const stages = ["Orientasi", "Memahami", "Mengaplikasikan", "Merefleksi", "Tindak Lanjut"];
    return stages.indexOf(left.stage) - stages.indexOf(right.stage);
  });

  resetActivityForm();
  render();
}

function editActivity(id) {
  const activity = state.activities.find((item) => item.id === id);
  if (!activity) {
    return;
  }

  state.currentActivityId = activity.id;
  state.stage = activity.stage;
  state.activityTitle = activity.title;
  state.duration = clamp(activity.duration, 5, 180);
  state.teacherPrompt = activity.teacherPrompt;
  state.studentTask = activity.studentTask;
  state.output = activity.output;
  state.assessmentFocus = activity.assessmentFocus;
  state.differentiation = activity.differentiation;
  syncActivityForm();
}

function deleteActivity(id) {
  state.activities = state.activities.filter((item) => item.id !== id);
  if (state.currentActivityId === id) {
    resetActivityForm();
  }
  render();
}

function saveVersion() {
  readMetaForm();
  readActivityForm();
  const { versions, ...rest } = state;
  const snapshot = {
    id: `version-${Date.now()}`,
    savedAt: new Date().toISOString(),
    title: state.title || "LKPD tanpa judul",
    payload: JSON.parse(JSON.stringify({
      ...rest,
      currentActivityId: null
    }))
  };

  state.versions = [snapshot, ...state.versions].slice(0, 12);
  render();
}

function loadVersion(id) {
  const found = state.versions.find((item) => item.id === id);
  if (!found) {
    return;
  }

  const versions = state.versions;
  Object.assign(state, createDefaultState(), found.payload);
  state.versions = versions;
  syncMetaForm();
  renderDimensionOptions();
  syncActivityForm();
  render();
}

function deleteVersion(id) {
  state.versions = state.versions.filter((item) => item.id !== id);
  render();
}

function applyTemplate() {
  readMetaForm();
  const template = getNeedTemplate();

  state.instructions = template.instructions;
  state.adaptation = template.adaptation;
  state.resources = template.resources;
  state.studentProfile = template.studentProfile;
  state.successCriteria = template.successCriteria;
  state.diagnostic = template.diagnostic;
  state.processAssessment = template.processAssessment;
  state.finalAssessment = template.finalAssessment;
  state.selectedDimensions = [...template.dimensions];
  state.reflectionQuestions = template.reflectionQuestions.join("\n");

  if (!state.activities.length) {
    const fallbackActivities = template.activities.length ? template.activities : NEED_TEMPLATES["Umum SLB"].activities;
    state.activities = cloneActivities(fallbackActivities);
  }

  syncMetaForm();
  renderDimensionOptions();
  render();
}

function loadSample() {
  Object.assign(state, createDefaultState(), {
    title: "LKPD Operasi Bilangan Bulat",
    school: "SLB Negeri Harapan",
    subject: "Matematika",
    phase: "Fase D / Kelas 7",
    semester: "Ganjil",
    topic: "Operasi bilangan bulat dalam konteks sehari-hari",
    goal: "Peserta didik mampu membedakan bilangan positif dan negatif serta menyelesaikan penjumlahan sederhana menggunakan bantuan visual dan benda konkret.",
    timeAllocation: "2 x 40 menit",
    specialNeed: "Tunagrahita Ringan",
    studentProfile: "Peserta didik membutuhkan instruksi singkat, pengulangan contoh, dukungan visual, dan tugas bertahap dari mudah ke lebih menantang.",
    selectedDimensions: ["kemandirian", "komunikasi", "penalaran_kritis"],
    reflectionQuestions: [
      "Bagian mana yang paling mudah saya kerjakan?",
      "Bilangan positif dan negatif saya temukan pada contoh apa?",
      "Saya perlu bantuan pada bagian apa?"
    ].join("\n"),
    followUp: "Guru menyiapkan latihan lanjutan dengan tingkat kesulitan bertahap sesuai hasil kerja murid.",
    activities: cloneActivities(NEED_TEMPLATES["Umum SLB"].activities),
    showTeacherNotes: true,
    versions: state.versions
  });

  const template = NEED_TEMPLATES["Tunagrahita Ringan"];
  state.instructions = template.instructions;
  state.adaptation = template.adaptation;
  state.resources = template.resources;
  state.successCriteria = "Peserta didik dapat menyebutkan perbedaan bilangan positif dan negatif serta menyelesaikan minimal 3 soal sederhana dengan bantuan visual.";
  state.diagnostic = template.diagnostic;
  state.processAssessment = template.processAssessment;
  state.finalAssessment = template.finalAssessment;

  syncMetaForm();
  renderDimensionOptions();
  resetActivityForm();
  render();
}

function resetAll() {
  const versions = state.versions;
  Object.assign(state, createDefaultState(), { versions });
  syncMetaForm();
  renderDimensionOptions();
  resetActivityForm();
  render();
}

function renderActivityList() {
  if (!state.activities.length) {
    elements.activityList.innerHTML = '<div class="prosem-empty">Belum ada aktivitas. Tambahkan aktivitas agar preview LKPD terisi.</div>';
    return;
  }

  elements.activityList.innerHTML = state.activities.map((activity, index) => `
    <article class="lkpd-activity-card">
      <div class="lkpd-activity-card__top">
        <span class="lkpd-stage-badge">${escapeHtml(activity.stage)}</span>
        <strong>${index + 1}. ${escapeHtml(activity.title)}</strong>
      </div>
      <p>${escapeHtml(activity.studentTask)}</p>
      <div class="lkpd-activity-card__meta">
        <span>${escapeHtml(`${activity.duration} menit`)}</span>
        <span>${escapeHtml(activity.assessmentFocus || "Fokus asesmen belum diisi")}</span>
      </div>
      <div class="tool-actions">
        <button class="workspace-button workspace-button--ghost" type="button" data-action="edit-activity" data-id="${activity.id}">Edit</button>
        <button class="workspace-button workspace-button--ghost" type="button" data-action="delete-activity" data-id="${activity.id}">Hapus</button>
      </div>
    </article>
  `).join("");
}

function renderVersionList() {
  if (!state.versions.length) {
    elements.versionList.innerHTML = '<div class="prosem-empty">Belum ada versi yang disimpan.</div>';
    return;
  }

  elements.versionList.innerHTML = state.versions.map((item) => `
    <article class="lkpd-version-card">
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.savedAt)))}</p>
      </div>
      <div class="tool-actions">
        <button class="workspace-button workspace-button--ghost" type="button" data-action="load-version" data-id="${item.id}">Muat</button>
        <button class="workspace-button workspace-button--ghost" type="button" data-action="delete-version" data-id="${item.id}">Hapus</button>
      </div>
    </article>
  `).join("");
}

function renderSummary() {
  const totalDuration = state.activities.reduce((sum, activity) => sum + Number(activity.duration || 0), 0);
  const dimensions = state.selectedDimensions.length ? state.selectedDimensions.length : 0;
  const assessmentModes = [state.diagnostic, state.processAssessment, state.finalAssessment].filter(Boolean).length;

  elements.summaryGrid.innerHTML = `
    <article class="prosem-summary-card">
      <strong>${state.activities.length}</strong>
      <span>Aktivitas LKPD</span>
    </article>
    <article class="prosem-summary-card">
      <strong>${totalDuration || 0} menit</strong>
      <span>Total durasi aktivitas</span>
    </article>
    <article class="prosem-summary-card">
      <strong>${dimensions}</strong>
      <span>Dimensi profil lulusan</span>
    </article>
    <article class="prosem-summary-card">
      <strong>${assessmentModes}</strong>
      <span>Ragam asesmen terisi</span>
    </article>
  `;
}

function buildPreviewHtml() {
  const reflectionItems = normalizeLines(state.reflectionQuestions);
  const dimensionsText = formatDimensions(state.selectedDimensions) || "Belum dipilih";
  const studentTitle = state.title || "Lembar Kerja Peserta Didik";
  const activityMarkup = state.activities.length
    ? state.activities.map((activity, index) => `
      <article class="lkpd-preview-activity">
        <div class="lkpd-preview-activity__top">
          <span class="lkpd-stage-badge">${escapeHtml(activity.stage)}</span>
          <strong>${index + 1}. ${escapeHtml(activity.title)}</strong>
          <span>${escapeHtml(`${activity.duration} menit`)}</span>
        </div>
        <div class="lkpd-preview-activity__body">
          ${state.showTeacherNotes ? `
            <div>
              <h4>Arahan Guru</h4>
              <p>${escapeHtml(activity.teacherPrompt || "Guru memberikan arahan singkat sesuai kesiapan murid.")}</p>
            </div>
          ` : ""}
          <div>
            <h4>Tugas Murid</h4>
            <p>${escapeHtml(activity.studentTask || "Tugas belum diisi.")}</p>
          </div>
          <div>
            <h4>Produk / Bukti Belajar</h4>
            <p>${escapeHtml(activity.output || "Produk belajar belum diisi.")}</p>
          </div>
          ${state.showTeacherNotes ? `
            <div>
              <h4>Fokus Asesmen</h4>
              <p>${escapeHtml(activity.assessmentFocus || "Fokus asesmen belum diisi.")}</p>
            </div>
            <div>
              <h4>Diferensiasi</h4>
              <p>${escapeHtml(activity.differentiation || state.adaptation || "Adaptasi umum belum diisi.")}</p>
            </div>
          ` : ""}
        </div>
      </article>
    `).join("")
    : '<div class="prosem-empty">Tambahkan aktivitas agar LKPD siap digunakan.</div>';

  const teacherAssessmentMarkup = state.showTeacherNotes ? `
    <section class="lkpd-preview-section">
      <h3>Catatan Asesmen Guru</h3>
      <div class="lkpd-assessment-cards">
        <article class="lkpd-assessment-card">
          <h4>Asesmen Awal</h4>
          <p>${escapeHtml(state.diagnostic || "Belum diisi.")}</p>
        </article>
        <article class="lkpd-assessment-card">
          <h4>Asesmen Proses</h4>
          <p>${escapeHtml(state.processAssessment || "Belum diisi.")}</p>
        </article>
        <article class="lkpd-assessment-card">
          <h4>Asesmen Akhir</h4>
          <p>${escapeHtml(state.finalAssessment || "Belum diisi.")}</p>
        </article>
      </div>
    </section>
  ` : "";

  return `
    <section class="lkpd-preview">
      <header class="lkpd-preview__header">
        <div>
          <span class="prompt-panel__eyebrow">LKPD</span>
          <h2>${escapeHtml(studentTitle)}</h2>
          <p>${escapeHtml(state.goal || "Tujuan pembelajaran belum diisi.")}</p>
        </div>
        <div class="lkpd-preview__meta">
          <span>${escapeHtml(state.subject || "Mata pelajaran")}</span>
          <span>${escapeHtml(state.phase || "Fase/Kelas")}</span>
          <span>${escapeHtml(state.timeAllocation || "Alokasi waktu")}</span>
        </div>
      </header>

      <section class="lkpd-preview-section lkpd-preview-section--meta">
        <div class="lkpd-meta-grid">
          <article><strong>Sekolah</strong><span>${escapeHtml(state.school || "-")}</span></article>
          <article><strong>Semester</strong><span>${escapeHtml(state.semester || "-")}</span></article>
          <article><strong>Topik</strong><span>${escapeHtml(state.topic || "-")}</span></article>
          <article><strong>Karakteristik</strong><span>${escapeHtml(state.specialNeed || "-")}</span></article>
        </div>
      </section>

      <section class="lkpd-preview-section">
        <h3>Petunjuk Kerja</h3>
        <p>${escapeHtml(state.instructions || "Petunjuk kerja belum diisi.")}</p>
        <div class="lkpd-inline-notes">
          <span><strong>Media:</strong> ${escapeHtml(state.resources || "-")}</span>
          <span><strong>Kriteria Keberhasilan:</strong> ${escapeHtml(state.successCriteria || "-")}</span>
        </div>
      </section>

      <section class="lkpd-preview-section">
        <h3>Profil dan Dukungan Belajar</h3>
        <p>${escapeHtml(state.studentProfile || "Profil peserta didik belum diisi.")}</p>
        <p><strong>Dimensi Profil Lulusan:</strong> ${escapeHtml(dimensionsText)}</p>
        <p><strong>Adaptasi / Diferensiasi:</strong> ${escapeHtml(state.adaptation || "Adaptasi belum diisi.")}</p>
      </section>

      <section class="lkpd-preview-section">
        <h3>Asesmen Awal untuk Murid</h3>
        <p>${escapeHtml(state.diagnostic || "Asesmen awal belum diisi.")}</p>
      </section>

      <section class="lkpd-preview-section">
        <h3>Aktivitas Pembelajaran</h3>
        <div class="lkpd-preview-activity-list">
          ${activityMarkup}
        </div>
      </section>

      <section class="lkpd-preview-section">
        <h3>Refleksi Murid</h3>
        ${reflectionItems.length ? `
          <ol class="lkpd-reflection-list">
            ${reflectionItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ol>
        ` : '<p>Refleksi murid belum diisi.</p>'}
      </section>

      <section class="lkpd-preview-section">
        <h3>Tindak Lanjut</h3>
        <p>${escapeHtml(state.followUp || "Tindak lanjut belum diisi.")}</p>
      </section>

      ${teacherAssessmentMarkup}
    </section>
  `;
}

function renderPreview() {
  const previewHtml = buildPreviewHtml();
  elements.previewSheet.innerHTML = previewHtml;
  elements.printPreview.innerHTML = previewHtml;

  const metaParts = [
    state.title || "LKPD",
    state.subject ? `Mapel: ${state.subject}` : "",
    state.phase ? `Fase/Kelas: ${state.phase}` : "",
    state.specialNeed ? `Karakteristik: ${state.specialNeed}` : ""
  ].filter(Boolean);

  elements.printMeta.textContent = metaParts.join(" | ");
}

function render() {
  renderDimensionOptions();
  renderActivityList();
  renderVersionList();
  renderSummary();
  renderPreview();
  saveDraft();
}

function buildWordDocument() {
  const preview = buildPreviewHtml();
  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>${escapeHtml(state.title || "LKPD")}</title>
        <style>
          body { font-family: Arial, sans-serif; color: #16324f; padding: 20px; }
          h2, h3, h4 { margin-bottom: 8px; }
          p, li, span { line-height: 1.55; }
          .lkpd-preview__meta span,
          .lkpd-inline-notes span { display: inline-block; margin-right: 12px; margin-bottom: 8px; }
          .lkpd-meta-grid article,
          .lkpd-assessment-card,
          .lkpd-preview-activity { border: 1px solid #c8d8ea; padding: 12px; margin-bottom: 12px; }
        </style>
      </head>
      <body>${preview}</body>
    </html>
  `;
}

function exportWord() {
  const blob = new Blob(["\ufeff", buildWordDocument()], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toFileSlug(state.title || "lkpd")}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function bindMetaInput(input) {
  input.addEventListener("input", () => {
    readMetaForm();
    render();
  });

  if (input.tagName === "SELECT") {
    input.addEventListener("change", () => {
      readMetaForm();
      render();
    });
  }
}

loadDraft();
syncMetaForm();
renderDimensionOptions();
syncActivityForm();
render();

[
  elements.titleInput,
  elements.schoolInput,
  elements.subjectInput,
  elements.phaseInput,
  elements.semesterInput,
  elements.topicInput,
  elements.goalInput,
  elements.timeInput,
  elements.specialNeedInput,
  elements.studentProfileInput,
  elements.resourcesInput,
  elements.instructionsInput,
  elements.adaptationInput,
  elements.successCriteriaInput,
  elements.diagnosticInput,
  elements.processAssessmentInput,
  elements.finalAssessmentInput,
  elements.reflectionInput,
  elements.followUpInput
].forEach((input) => bindMetaInput(input));

elements.dimensionOptions.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") {
    return;
  }

  if (target.checked) {
    state.selectedDimensions = [...new Set([...state.selectedDimensions, target.value])];
  } else {
    state.selectedDimensions = state.selectedDimensions.filter((item) => item !== target.value);
  }

  render();
});

[
  elements.stageInput,
  elements.activityTitleInput,
  elements.durationInput,
  elements.teacherPromptInput,
  elements.studentTaskInput,
  elements.outputInput,
  elements.assessmentFocusInput,
  elements.differentiationInput
].forEach((input) => {
  input.addEventListener(input.tagName === "SELECT" ? "change" : "input", () => {
    readActivityForm();
    saveDraft();
  });
});

elements.showTeacherNotesInput.addEventListener("change", () => {
  state.showTeacherNotes = elements.showTeacherNotesInput.checked;
  render();
});

elements.applyTemplateButton.addEventListener("click", applyTemplate);
elements.loadSampleButton.addEventListener("click", loadSample);
elements.resetLkpdButton.addEventListener("click", resetAll);
elements.saveActivityButton.addEventListener("click", saveActivity);
elements.newActivityButton.addEventListener("click", resetActivityForm);
elements.saveVersionButton.addEventListener("click", saveVersion);
elements.printButton.addEventListener("click", () => window.print());
elements.exportWordButton.addEventListener("click", exportWord);

elements.activityList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "edit-activity") {
    editActivity(id);
  }
  if (action === "delete-activity") {
    deleteActivity(id);
  }
});

elements.versionList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "load-version") {
    loadVersion(id);
  }
  if (action === "delete-version") {
    deleteVersion(id);
  }
});
