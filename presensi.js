const STORAGE_KEY = "ruang-guru-slb-presensi-murid";
const STATUS_OPTIONS = ["Hadir", "Sakit", "Izin", "Alfa", "Terlambat"];

function createTodayValue() {
  return new Date().toISOString().slice(0, 10);
}

function createStudentRow(index, overrides = {}) {
  return {
    id: overrides.id || `student-${Date.now()}-${index}`,
    nis: overrides.nis || "",
    name: overrides.name || "",
    status: overrides.status || "Hadir",
    note: overrides.note || ""
  };
}

function createDefaultState() {
  return {
    date: createTodayValue(),
    school: "",
    className: "",
    teacher: "",
    semester: "Ganjil",
    schoolYear: "2026/2027",
    session: "",
    generalNote: "",
    studentListText: "",
    students: []
  };
}

const state = createDefaultState();

const elements = {
  dateInput: document.querySelector("#dateInput"),
  schoolInput: document.querySelector("#schoolInput"),
  classInput: document.querySelector("#classInput"),
  teacherInput: document.querySelector("#teacherInput"),
  semesterInput: document.querySelector("#semesterInput"),
  schoolYearInput: document.querySelector("#schoolYearInput"),
  sessionInput: document.querySelector("#sessionInput"),
  noteInput: document.querySelector("#noteInput"),
  studentListInput: document.querySelector("#studentListInput"),
  loadSampleButton: document.querySelector("#loadSampleButton"),
  resetAttendanceButton: document.querySelector("#resetAttendanceButton"),
  applyStudentListButton: document.querySelector("#applyStudentListButton"),
  setAllPresentButton: document.querySelector("#setAllPresentButton"),
  addStudentButton: document.querySelector("#addStudentButton"),
  printButton: document.querySelector("#printButton"),
  exportCsvButton: document.querySelector("#exportCsvButton"),
  exportWordButton: document.querySelector("#exportWordButton"),
  attendanceSummaryGrid: document.querySelector("#attendanceSummaryGrid"),
  attendanceTableBody: document.querySelector("#attendanceTableBody"),
  attendancePreview: document.querySelector("#attendancePreview"),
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

function toFileSlug(text) {
  return String(text || "presensi-murid")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(value) {
  if (!value) {
    return "-";
  }

  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(new Date(`${value}T00:00:00`));
  } catch (error) {
    return value;
  }
}

function readForm() {
  state.date = elements.dateInput.value || createTodayValue();
  state.school = elements.schoolInput.value.trim();
  state.className = elements.classInput.value.trim();
  state.teacher = elements.teacherInput.value.trim();
  state.semester = elements.semesterInput.value;
  state.schoolYear = elements.schoolYearInput.value.trim();
  state.session = elements.sessionInput.value.trim();
  state.generalNote = elements.noteInput.value.trim();
  state.studentListText = elements.studentListInput.value;
}

function syncForm() {
  elements.dateInput.value = state.date;
  elements.schoolInput.value = state.school;
  elements.classInput.value = state.className;
  elements.teacherInput.value = state.teacher;
  elements.semesterInput.value = state.semester;
  elements.schoolYearInput.value = state.schoolYear;
  elements.sessionInput.value = state.session;
  elements.noteInput.value = state.generalNote;
  elements.studentListInput.value = state.studentListText;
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
      students: Array.isArray(stored.students)
        ? stored.students.map((student, index) => createStudentRow(index, student))
        : []
    });
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function parseStudentLine(line, index) {
  const parts = line.split(/\s*[|;-]\s*/).map((part) => part.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return createStudentRow(index, {
      nis: parts[0],
      name: parts.slice(1).join(" ")
    });
  }

  return createStudentRow(index, { name: line.trim() });
}

function applyStudentList() {
  readForm();
  const lines = state.studentListText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  state.students = lines.map((line, index) => parseStudentLine(line, index));
  render();
}

function addStudentRow() {
  state.students.push(createStudentRow(state.students.length, {}));
  render();
}

function setAllPresent() {
  state.students = state.students.map((student, index) => createStudentRow(index, {
    ...student,
    status: "Hadir"
  }));
  render();
}

function resetAll() {
  Object.assign(state, createDefaultState());
  render();
}

function loadSample() {
  Object.assign(state, createDefaultState(), {
    school: "SLB Negeri Harapan",
    className: "Kelas 4 SDLB",
    teacher: "Ibu Sari, S.Pd.",
    semester: "Ganjil",
    schoolYear: "2026/2027",
    session: "Pagi",
    generalNote: "Pendampingan visual diberikan pada awal sesi.",
    studentListText: [
      "24001 | Ananda Fikri",
      "24002 | Ananda Nisa",
      "24003 | Ananda Raka",
      "24004 | Ananda Hana",
      "24005 | Ananda Bagas"
    ].join("\n")
  });

  state.students = [
    createStudentRow(0, { nis: "24001", name: "Ananda Fikri", status: "Hadir", note: "Aktif mengikuti kegiatan." }),
    createStudentRow(1, { nis: "24002", name: "Ananda Nisa", status: "Terlambat", note: "Datang 10 menit setelah apel." }),
    createStudentRow(2, { nis: "24003", name: "Ananda Raka", status: "Sakit", note: "Izin melalui orang tua." }),
    createStudentRow(3, { nis: "24004", name: "Ananda Hana", status: "Hadir", note: "" }),
    createStudentRow(4, { nis: "24005", name: "Ananda Bagas", status: "Izin", note: "Mengikuti terapi." })
  ];

  render();
}

function renderSummary() {
  const total = state.students.length;
  const count = (status) => state.students.filter((student) => student.status === status).length;

  elements.attendanceSummaryGrid.innerHTML = `
    <article class="attendance-summary-card">
      <strong>${total}</strong>
      <span>Total murid</span>
    </article>
    <article class="attendance-summary-card">
      <strong>${count("Hadir")}</strong>
      <span>Hadir</span>
    </article>
    <article class="attendance-summary-card">
      <strong>${count("Sakit") + count("Izin")}</strong>
      <span>Sakit / Izin</span>
    </article>
    <article class="attendance-summary-card">
      <strong>${count("Alfa")}</strong>
      <span>Alfa</span>
    </article>
    <article class="attendance-summary-card">
      <strong>${count("Terlambat")}</strong>
      <span>Terlambat</span>
    </article>
  `;
}

function renderTable() {
  if (!state.students.length) {
    elements.attendanceTableBody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="attendance-empty-state">Belum ada daftar murid. Muat daftar siswa terlebih dahulu agar presensi bisa diisi.</div>
        </td>
      </tr>
    `;
    return;
  }

  elements.attendanceTableBody.innerHTML = state.students.map((student, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>
        <input class="attendance-input attendance-input--small no-print" data-id="${student.id}" data-field="nis" value="${escapeHtml(student.nis)}" placeholder="-">
        <div class="attendance-print-value print-only">${escapeHtml(student.nis || "-")}</div>
      </td>
      <td>
        <input class="attendance-input no-print" data-id="${student.id}" data-field="name" value="${escapeHtml(student.name)}" placeholder="Nama murid">
        <div class="attendance-print-value print-only">${escapeHtml(student.name || "-")}</div>
      </td>
      <td>
        <select class="attendance-input attendance-input--status no-print" data-id="${student.id}" data-field="status">
          ${STATUS_OPTIONS.map((status) => `<option value="${status}" ${student.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
        <div class="attendance-print-value print-only">${escapeHtml(student.status)}</div>
      </td>
      <td>
        <input class="attendance-input no-print" data-id="${student.id}" data-field="note" value="${escapeHtml(student.note)}" placeholder="Keterangan singkat">
        <div class="attendance-print-value print-only">${escapeHtml(student.note || "-")}</div>
      </td>
      <td class="no-print">
        <button class="attendance-delete" data-action="delete-row" data-id="${student.id}" type="button">Hapus</button>
      </td>
    </tr>
  `).join("");
}

function renderPreview() {
  const meta = [
    state.school || "Sekolah",
    state.className || "Kelas",
    state.teacher ? `Guru: ${state.teacher}` : "",
    state.date ? formatDate(state.date) : ""
  ].filter(Boolean).join(" | ");

  elements.printMeta.textContent = meta;

  const summaryList = [
    `Total Murid: ${state.students.length}`,
    `Hadir: ${state.students.filter((student) => student.status === "Hadir").length}`,
    `Sakit: ${state.students.filter((student) => student.status === "Sakit").length}`,
    `Izin: ${state.students.filter((student) => student.status === "Izin").length}`,
    `Alfa: ${state.students.filter((student) => student.status === "Alfa").length}`,
    `Terlambat: ${state.students.filter((student) => student.status === "Terlambat").length}`
  ];

  elements.attendancePreview.innerHTML = `
    <section class="attendance-preview">
      <header class="attendance-preview__header">
        <div>
          <span class="prompt-panel__eyebrow">Preview</span>
          <h2>${escapeHtml(state.className || "Presensi Murid")}</h2>
          <p>${escapeHtml(state.school || "Nama sekolah belum diisi.")}</p>
        </div>
        <div class="attendance-preview__chips">
          <span class="attendance-chip">${escapeHtml(state.semester)}</span>
          <span class="attendance-chip">${escapeHtml(state.schoolYear || "-")}</span>
          <span class="attendance-chip">${escapeHtml(state.session || "Sesi belum diisi")}</span>
        </div>
      </header>

      <div class="attendance-meta-grid">
        <article><strong>Tanggal</strong><span>${escapeHtml(formatDate(state.date))}</span></article>
        <article><strong>Wali Kelas / Guru</strong><span>${escapeHtml(state.teacher || "-")}</span></article>
        <article><strong>Catatan Umum</strong><span>${escapeHtml(state.generalNote || "-")}</span></article>
        <article><strong>Rekap</strong><span>${escapeHtml(summaryList.join(" | "))}</span></article>
      </div>
    </section>
  `;
}

function render() {
  syncForm();
  renderSummary();
  renderTable();
  renderPreview();
  saveDraft();
}

function updateStudent(id, field, value) {
  const student = state.students.find((item) => item.id === id);
  if (!student) {
    return;
  }

  student[field] = value;
  renderSummary();
  renderPreview();
  saveDraft();
}

function deleteStudent(id) {
  state.students = state.students.filter((student) => student.id !== id);
  render();
}

function buildCsvRows() {
  const header = ["Tanggal", "Sekolah", "Kelas", "Guru", "NIS", "Nama Murid", "Status", "Keterangan"];
  const rows = state.students.map((student) => [
    formatDate(state.date),
    state.school,
    state.className,
    state.teacher,
    student.nis,
    student.name,
    student.status,
    student.note
  ]);
  return [header, ...rows];
}

function exportCsv() {
  const rows = buildCsvRows();
  const csv = rows
    .map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toFileSlug(`presensi-${state.className || "murid"}-${state.date}`)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function buildWordDocument() {
  const rows = state.students.map((student, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(student.nis || "-")}</td>
      <td>${escapeHtml(student.name || "-")}</td>
      <td>${escapeHtml(student.status || "-")}</td>
      <td>${escapeHtml(student.note || "-")}</td>
    </tr>
  `).join("");

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Presensi Murid</title>
        <style>
          body { font-family: Arial, sans-serif; color: #16324f; padding: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #cbd9e6; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #eef5fb; }
        </style>
      </head>
      <body>
        <h1>Presensi Murid</h1>
        <p><strong>Tanggal:</strong> ${escapeHtml(formatDate(state.date))}</p>
        <p><strong>Sekolah:</strong> ${escapeHtml(state.school || "-")}</p>
        <p><strong>Kelas:</strong> ${escapeHtml(state.className || "-")}</p>
        <p><strong>Guru:</strong> ${escapeHtml(state.teacher || "-")}</p>
        <p><strong>Sesi:</strong> ${escapeHtml(state.session || "-")}</p>
        <p><strong>Catatan:</strong> ${escapeHtml(state.generalNote || "-")}</p>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>NIS</th>
              <th>Nama Murid</th>
              <th>Status</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>
  `;
}

function exportWord() {
  const blob = new Blob(["\ufeff", buildWordDocument()], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toFileSlug(`presensi-${state.className || "murid"}-${state.date}`)}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

loadDraft();
render();

[
  elements.dateInput,
  elements.schoolInput,
  elements.classInput,
  elements.teacherInput,
  elements.semesterInput,
  elements.schoolYearInput,
  elements.sessionInput,
  elements.noteInput,
  elements.studentListInput
].forEach((element) => {
  element.addEventListener(element.tagName === "SELECT" ? "change" : "input", () => {
    readForm();
    renderPreview();
    saveDraft();
  });
});

elements.applyStudentListButton.addEventListener("click", applyStudentList);
elements.loadSampleButton.addEventListener("click", loadSample);
elements.resetAttendanceButton.addEventListener("click", resetAll);
elements.setAllPresentButton.addEventListener("click", setAllPresent);
elements.addStudentButton.addEventListener("click", addStudentRow);
elements.printButton.addEventListener("click", () => window.print());
elements.exportCsvButton.addEventListener("click", exportCsv);
elements.exportWordButton.addEventListener("click", exportWord);

elements.attendanceTableBody.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  updateStudent(target.dataset.id, target.dataset.field, target.value);
});

elements.attendanceTableBody.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement)) {
    return;
  }

  updateStudent(target.dataset.id, target.dataset.field, target.value);
});

elements.attendanceTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='delete-row']");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  deleteStudent(button.dataset.id);
});
