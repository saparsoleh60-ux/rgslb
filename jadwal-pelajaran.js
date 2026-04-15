const STORAGE_KEY = "ruang-guru-slb-jadwal-pelajaran";

const DAYS = [
  { key: "senin", label: "Senin" },
  { key: "selasa", label: "Selasa" },
  { key: "rabu", label: "Rabu" },
  { key: "kamis", label: "Kamis" },
  { key: "jumat", label: "Jumat" },
  { key: "sabtu", label: "Sabtu" }
];

function createRow(index, previous = {}) {
  return {
    id: previous.id || `schedule-${Date.now()}-${index}`,
    label: previous.label || `Jam ${index + 1}`,
    days: DAYS.reduce((accumulator, day) => {
      accumulator[day.key] = previous.days?.[day.key] || "";
      return accumulator;
    }, {})
  };
}

function createDefaultState() {
  return {
    school: "",
    teacher: "",
    className: "",
    semester: "Ganjil",
    schoolYear: "2026/2027",
    room: "",
    notes: "",
    dayCount: 6,
    startTime: "07:00",
    duration: 35,
    periodCount: 8,
    breakAfter: 4,
    breakDuration: 15,
    breakLabel: "Istirahat",
    rows: Array.from({ length: 8 }, (_, index) => createRow(index))
  };
}

const state = createDefaultState();

const elements = {
  schoolInput: document.querySelector("#schoolInput"),
  teacherInput: document.querySelector("#teacherInput"),
  classInput: document.querySelector("#classInput"),
  semesterInput: document.querySelector("#semesterInput"),
  schoolYearInput: document.querySelector("#schoolYearInput"),
  roomInput: document.querySelector("#roomInput"),
  notesInput: document.querySelector("#notesInput"),
  dayCountInput: document.querySelector("#dayCountInput"),
  startTimeInput: document.querySelector("#startTimeInput"),
  durationInput: document.querySelector("#durationInput"),
  periodCountInput: document.querySelector("#periodCountInput"),
  breakAfterInput: document.querySelector("#breakAfterInput"),
  breakDurationInput: document.querySelector("#breakDurationInput"),
  breakLabelInput: document.querySelector("#breakLabelInput"),
  loadSampleButton: document.querySelector("#loadSampleButton"),
  resetScheduleButton: document.querySelector("#resetScheduleButton"),
  rebuildTableButton: document.querySelector("#rebuildTableButton"),
  scheduleEditorHead: document.querySelector("#scheduleEditorHead"),
  scheduleEditorBody: document.querySelector("#scheduleEditorBody"),
  summaryGrid: document.querySelector("#summaryGrid"),
  previewSheet: document.querySelector("#previewSheet"),
  dayConfigNote: document.querySelector("#dayConfigNote"),
  printMeta: document.querySelector("#printMeta"),
  printButton: document.querySelector("#printButton"),
  exportWordButton: document.querySelector("#exportWordButton")
};

function clamp(value, min, max) {
  return Math.min(Math.max(Number(value) || min, min), max);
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
  return String(text || "jadwal-pelajaran")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseTimeToMinutes(value) {
  const parts = String(value || "07:00").split(":").map(Number);
  const hours = Number.isFinite(parts[0]) ? parts[0] : 7;
  const minutes = Number.isFinite(parts[1]) ? parts[1] : 0;
  return (hours * 60) + minutes;
}

function getActiveDays() {
  return DAYS.slice(0, state.dayCount === 5 ? 5 : 6);
}

function formatMinutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function computeSlots() {
  const slots = [];
  let currentTime = parseTimeToMinutes(state.startTime);

  for (let index = 0; index < state.rows.length; index += 1) {
    const start = currentTime;
    const end = start + state.duration;
    slots.push({
      start: formatMinutesToTime(start),
      end: formatMinutesToTime(end)
    });
    currentTime = end;

    if (state.breakAfter > 0 && index + 1 === state.breakAfter) {
      currentTime += state.breakDuration;
    }
  }

  return slots;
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
      dayCount: stored.dayCount === 5 ? 5 : 6,
      duration: clamp(stored.duration || 35, 20, 90),
      periodCount: clamp(stored.periodCount || 8, 4, 14),
      breakAfter: clamp(stored.breakAfter || 4, 0, 14),
      breakDuration: clamp(stored.breakDuration || 15, 0, 60),
      rows: Array.isArray(stored.rows)
        ? stored.rows.map((row, index) => createRow(index, row))
        : createDefaultState().rows
    });
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function syncForm() {
  elements.schoolInput.value = state.school;
  elements.teacherInput.value = state.teacher;
  elements.classInput.value = state.className;
  elements.semesterInput.value = state.semester;
  elements.schoolYearInput.value = state.schoolYear;
  elements.roomInput.value = state.room;
  elements.notesInput.value = state.notes;
  elements.dayCountInput.value = String(state.dayCount);
  elements.startTimeInput.value = state.startTime;
  elements.durationInput.value = state.duration;
  elements.periodCountInput.value = state.periodCount;
  elements.breakAfterInput.value = state.breakAfter;
  elements.breakDurationInput.value = state.breakDuration;
  elements.breakLabelInput.value = state.breakLabel;
  elements.dayConfigNote.textContent = state.dayCount === 5
    ? "Jadwal disusun untuk hari Senin sampai Jumat. Nama mata pelajaran bisa Anda isi langsung pada tabel editor."
    : "Jadwal disusun untuk hari Senin, Selasa, Rabu, Kamis, Jumat, dan Sabtu. Nama mata pelajaran bisa Anda isi langsung pada tabel editor.";
}

function readForm() {
  state.school = elements.schoolInput.value.trim();
  state.teacher = elements.teacherInput.value.trim();
  state.className = elements.classInput.value.trim();
  state.semester = elements.semesterInput.value;
  state.schoolYear = elements.schoolYearInput.value.trim();
  state.room = elements.roomInput.value.trim();
  state.notes = elements.notesInput.value.trim();
  state.dayCount = elements.dayCountInput.value === "5" ? 5 : 6;
  state.startTime = elements.startTimeInput.value || "07:00";
  state.duration = clamp(elements.durationInput.value, 20, 90);
  state.periodCount = clamp(elements.periodCountInput.value, 4, 14);
  state.breakAfter = clamp(elements.breakAfterInput.value, 0, state.periodCount);
  state.breakDuration = clamp(elements.breakDurationInput.value, 0, 60);
  state.breakLabel = elements.breakLabelInput.value.trim() || "Istirahat";
}

function rebuildRows() {
  readForm();
  state.rows = Array.from({ length: state.periodCount }, (_, index) => createRow(index, state.rows[index]));
  render();
}

function loadSample() {
  Object.assign(state, createDefaultState(), {
    school: "SLB Negeri Harapan",
    teacher: "Ibu Sari, S.Pd.",
    className: "Kelas 5 SDLB",
    semester: "Ganjil",
    schoolYear: "2026/2027",
    room: "Ruang A",
    notes: "Jumat untuk penguatan ibadah dan Sabtu untuk pengayaan literasi serta seni.",
    rows: Array.from({ length: 8 }, (_, index) => createRow(index))
  });

  state.rows[0].days = {
    senin: "Matematika",
    selasa: "Bahasa Indonesia",
    rabu: "PPKn",
    kamis: "IPA",
    jumat: "PAI",
    sabtu: "Literasi"
  };
  state.rows[1].days = {
    senin: "Bahasa Indonesia",
    selasa: "Matematika",
    rabu: "Seni Budaya",
    kamis: "Bahasa Indonesia",
    jumat: "PAI",
    sabtu: "Seni Musik"
  };
  state.rows[2].days = {
    senin: "IPA",
    selasa: "PJOK",
    rabu: "Matematika",
    kamis: "PPKn",
    jumat: "Keterampilan",
    sabtu: "Kegiatan Proyek"
  };
  state.rows[3].days = {
    senin: "SBDP",
    selasa: "IPA",
    rabu: "Bahasa Indonesia",
    kamis: "Matematika",
    jumat: "Keterampilan",
    sabtu: "Proyek Profil"
  };
  state.rows[4].days = {
    senin: "Bahasa Indonesia",
    selasa: "IPA",
    rabu: "Literasi",
    kamis: "Keterampilan",
    jumat: "Keagamaan",
    sabtu: "Numerasi"
  };
  state.rows[5].days = {
    senin: "Keterampilan",
    selasa: "Bahasa Indonesia",
    rabu: "PJOK",
    kamis: "SBDP",
    jumat: "Kegiatan Keagamaan",
    sabtu: "Penguatan Karakter"
  };
  state.rows[6].days = {
    senin: "PJOK",
    selasa: "Keterampilan",
    rabu: "IPA",
    kamis: "Bahasa Indonesia",
    jumat: "Literasi",
    sabtu: "Penguatan Numerasi"
  };
  state.rows[7].days = {
    senin: "Penguatan Literasi",
    selasa: "SBDP",
    rabu: "Keterampilan",
    kamis: "PJOK",
    jumat: "Refleksi Mingguan",
    sabtu: "Penutup Pekan"
  };

  syncForm();
  render();
}

function resetAll() {
  Object.assign(state, createDefaultState());
  syncForm();
  render();
}

function renderEditor() {
  const activeDays = getActiveDays();
  const slots = computeSlots();
  elements.scheduleEditorHead.innerHTML = `
    <tr>
      <th>Jam</th>
      <th>Waktu</th>
      ${activeDays.map((day) => `<th>${day.label}</th>`).join("")}
    </tr>
  `;
  elements.scheduleEditorBody.innerHTML = state.rows.map((row, index) => `
    <tr>
      <td>
        <input
          class="schedule-editor-input schedule-editor-input--short"
          type="text"
          value="${escapeHtml(row.label)}"
          data-row-id="${row.id}"
          data-field="label"
        >
      </td>
      <td>
        <div class="schedule-time-badge">${escapeHtml(`${slots[index].start} - ${slots[index].end}`)}</div>
      </td>
      ${activeDays.map((day) => `
        <td>
          <input
            class="schedule-editor-input"
            type="text"
            value="${escapeHtml(row.days[day.key] || "")}"
            data-row-id="${row.id}"
            data-day="${day.key}"
            placeholder="-"
          >
        </td>
      `).join("")}
    </tr>
  `).join("");
}

function renderSummary() {
  const activeDays = getActiveDays();
  const filledSlots = state.rows.reduce((count, row) => {
    return count + activeDays.filter((day) => String(row.days[day.key] || "").trim()).length;
  }, 0);
  const totalSlots = state.rows.length * activeDays.length;

  elements.summaryGrid.innerHTML = `
    <article class="schedule-summary-card">
      <strong>${state.rows.length}</strong>
      <span>Jam per hari</span>
    </article>
    <article class="schedule-summary-card">
      <strong>${activeDays.length}</strong>
      <span>Hari aktif</span>
    </article>
    <article class="schedule-summary-card">
      <strong>${filledSlots}</strong>
      <span>Slot terisi</span>
    </article>
    <article class="schedule-summary-card">
      <strong>${totalSlots}</strong>
      <span>Total slot mingguan</span>
    </article>
  `;
}

function buildPreviewTable() {
  const activeDays = getActiveDays();
  const slots = computeSlots();
  return `
    <div class="schedule-table-wrap">
      <table class="schedule-table">
        <thead>
          <tr>
            <th>Jam</th>
            <th>Waktu</th>
            ${activeDays.map((day) => `<th>${day.label}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${state.rows.map((row, index) => `
            <tr>
              <td>${escapeHtml(row.label)}</td>
              <td>${escapeHtml(`${slots[index].start} - ${slots[index].end}`)}</td>
              ${activeDays.map((day) => `<td>${escapeHtml(row.days[day.key] || "-")}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderPreview() {
  const activeDays = getActiveDays();
  const meta = [
    state.school || "Sekolah",
    state.className || "Kelas",
    state.teacher ? `Guru: ${state.teacher}` : "",
    state.schoolYear ? `TP: ${state.schoolYear}` : ""
  ].filter(Boolean).join(" | ");
  const breakNote = state.breakAfter > 0
    ? `${state.breakLabel} setelah ${state.rows[Math.max(state.breakAfter - 1, 0)]?.label || `Jam ${state.breakAfter}`} selama ${state.breakDuration} menit.`
    : "Tidak ada jeda istirahat khusus pada struktur jam ini.";

  elements.printMeta.textContent = meta;
  elements.previewSheet.innerHTML = `
    <section class="schedule-preview">
      <header class="schedule-preview__header">
        <div>
          <span class="prompt-panel__eyebrow">Jadwal</span>
          <h2>${escapeHtml(state.className || "Jadwal Pelajaran")}</h2>
          <p>${escapeHtml(state.school || "Nama sekolah belum diisi.")}</p>
        </div>
        <div class="schedule-meta-list">
          <span>${escapeHtml(state.semester)}</span>
          <span>${escapeHtml(state.schoolYear || "-")}</span>
          <span>${escapeHtml(state.room || "Ruang belum diisi")}</span>
        </div>
      </header>

      <div class="schedule-inline-note">
        <strong>Struktur Jam:</strong> ${escapeHtml(`${activeDays.length} hari belajar, ${state.rows.length} jam pelajaran per hari, durasi ${state.duration} menit per jam.`)}
      </div>

      <div class="schedule-inline-note">
        <strong>Istirahat:</strong> ${escapeHtml(breakNote)}
      </div>

      <div class="schedule-inline-note">
        <strong>Catatan:</strong> ${escapeHtml(state.notes || "Belum ada catatan tambahan untuk jadwal ini.")}
      </div>

      ${buildPreviewTable()}
    </section>
  `;
}

function render() {
  syncForm();
  renderEditor();
  renderSummary();
  renderPreview();
  saveDraft();
}

function buildWordDocument() {
  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Jadwal Pelajaran</title>
        <style>
          body { font-family: Arial, sans-serif; color: #16324f; padding: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #cbd9e6; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #eef5fb; }
        </style>
      </head>
      <body>
        <h1>Jadwal Pelajaran</h1>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.school || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.className || "-")}</p>
        <p><strong>Guru:</strong> ${escapeHtml(state.teacher || "-")}</p>
        <p><strong>Semester:</strong> ${escapeHtml(state.semester || "-")}</p>
        <p><strong>Tahun Pelajaran:</strong> ${escapeHtml(state.schoolYear || "-")}</p>
        <p><strong>Ruang:</strong> ${escapeHtml(state.room || "-")}</p>
        <p><strong>Struktur Jam:</strong> ${escapeHtml(`${getActiveDays().length} hari belajar, ${state.rows.length} jam per hari, ${state.duration} menit per jam`)}</p>
        <p><strong>Istirahat:</strong> ${escapeHtml(state.breakAfter > 0 ? `${state.breakLabel} setelah ${state.rows[Math.max(state.breakAfter - 1, 0)]?.label || `Jam ${state.breakAfter}`} selama ${state.breakDuration} menit` : "Tidak ada jeda istirahat khusus")}</p>
        <p><strong>Catatan:</strong> ${escapeHtml(state.notes || "-")}</p>
        ${buildPreviewTable()}
      </body>
    </html>
  `;
}

function exportWord() {
  const blob = new Blob(["\ufeff", buildWordDocument()], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toFileSlug(`${state.className || "jadwal-pelajaran"}-${state.schoolYear || ""}`)}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

loadDraft();
syncForm();
render();

[
  elements.schoolInput,
  elements.teacherInput,
  elements.classInput,
  elements.semesterInput,
  elements.schoolYearInput,
  elements.roomInput,
  elements.notesInput,
  elements.dayCountInput,
  elements.startTimeInput,
  elements.durationInput,
  elements.periodCountInput,
  elements.breakAfterInput,
  elements.breakDurationInput,
  elements.breakLabelInput
].forEach((element) => {
  element.addEventListener(element.tagName === "SELECT" ? "change" : "input", () => {
    readForm();
    render();
  });
});

elements.rebuildTableButton.addEventListener("click", rebuildRows);
elements.loadSampleButton.addEventListener("click", loadSample);
elements.resetScheduleButton.addEventListener("click", resetAll);
elements.printButton.addEventListener("click", () => window.print());
elements.exportWordButton.addEventListener("click", exportWord);

elements.scheduleEditorBody.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  const row = state.rows.find((item) => item.id === target.dataset.rowId);
  if (!row) {
    return;
  }

  if (target.dataset.field === "label") {
    row.label = target.value;
  }

  if (target.dataset.day) {
    row.days[target.dataset.day] = target.value;
  }

  renderPreview();
  renderSummary();
  saveDraft();
});
