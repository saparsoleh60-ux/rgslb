const JOURNAL_STORAGE_KEY = "ruang-guru-slb-jurnal-mengajar";
const JOURNAL_DRAFT_KEY = "ruang-guru-slb-jurnal-draft";

const journalState = {
  entries: [],
  editingId: null,
  filters: {
    search: "",
    status: "",
    month: ""
  }
};

const journalElements = {
  form: document.querySelector("#journalForm"),
  journalDate: document.querySelector("#journalDate"),
  teacherName: document.querySelector("#teacherName"),
  subjectName: document.querySelector("#subjectName"),
  classLevel: document.querySelector("#classLevel"),
  semesterValue: document.querySelector("#semesterValue"),
  timeAllocation: document.querySelector("#timeAllocation"),
  topicMaterial: document.querySelector("#topicMaterial"),
  learningObjectives: document.querySelector("#learningObjectives"),
  learningMethod: document.querySelector("#learningMethod"),
  learningMedia: document.querySelector("#learningMedia"),
  attendancePresent: document.querySelector("#attendancePresent"),
  attendanceExcused: document.querySelector("#attendanceExcused"),
  attendanceSick: document.querySelector("#attendanceSick"),
  attendanceAbsent: document.querySelector("#attendanceAbsent"),
  attendanceTotal: document.querySelector("#attendanceTotal"),
  teachingStatus: document.querySelector("#teachingStatus"),
  assessmentType: document.querySelector("#assessmentType"),
  activitySummary: document.querySelector("#activitySummary"),
  teacherReflection: document.querySelector("#teacherReflection"),
  followUpPlan: document.querySelector("#followUpPlan"),
  saveJournalButton: document.querySelector("#saveJournalButton"),
  resetJournalButton: document.querySelector("#resetJournalButton"),
  printJournalButton: document.querySelector("#printJournalButton"),
  exportJournalWordButton: document.querySelector("#exportJournalWordButton"),
  exportCsvButton: document.querySelector("#exportCsvButton"),
  copySheetsButton: document.querySelector("#copySheetsButton"),
  searchJournalInput: document.querySelector("#searchJournalInput"),
  statusFilterInput: document.querySelector("#statusFilterInput"),
  monthFilterInput: document.querySelector("#monthFilterInput"),
  journalTableBody: document.querySelector("#journalTableBody"),
  journalStats: document.querySelector("#journalStats"),
  sheetPreview: document.querySelector("#sheetPreview")
};

function getTodayValue() {
  return new Date().toISOString().slice(0, 10);
}

function clampNumber(value) {
  return Math.max(Number(value) || 0, 0);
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
  return String(text || "jurnal-mengajar")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(dateValue) {
  if (!dateValue) {
    return "-";
  }

  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(date);
}

function getAttendanceTotal() {
  return clampNumber(journalElements.attendancePresent.value)
    + clampNumber(journalElements.attendanceExcused.value)
    + clampNumber(journalElements.attendanceSick.value)
    + clampNumber(journalElements.attendanceAbsent.value);
}

function renderAttendanceTotal() {
  journalElements.attendanceTotal.textContent = String(getAttendanceTotal());
}

function buildEntryFromForm() {
  return {
    id: journalState.editingId || `jurnal-${Date.now()}`,
    date: journalElements.journalDate.value || getTodayValue(),
    teacher: journalElements.teacherName.value.trim(),
    subject: journalElements.subjectName.value.trim(),
    classLevel: journalElements.classLevel.value.trim(),
    semester: journalElements.semesterValue.value,
    timeAllocation: journalElements.timeAllocation.value.trim(),
    topic: journalElements.topicMaterial.value.trim(),
    objectives: journalElements.learningObjectives.value.trim(),
    method: journalElements.learningMethod.value.trim(),
    media: journalElements.learningMedia.value.trim(),
    attendancePresent: clampNumber(journalElements.attendancePresent.value),
    attendanceExcused: clampNumber(journalElements.attendanceExcused.value),
    attendanceSick: clampNumber(journalElements.attendanceSick.value),
    attendanceAbsent: clampNumber(journalElements.attendanceAbsent.value),
    status: journalElements.teachingStatus.value,
    assessment: journalElements.assessmentType.value.trim(),
    activitySummary: journalElements.activitySummary.value.trim(),
    reflection: journalElements.teacherReflection.value.trim(),
    followUp: journalElements.followUpPlan.value.trim(),
    updatedAt: new Date().toISOString()
  };
}

function writeEntryToForm(entry) {
  journalElements.journalDate.value = entry.date || getTodayValue();
  journalElements.teacherName.value = entry.teacher || "";
  journalElements.subjectName.value = entry.subject || "";
  journalElements.classLevel.value = entry.classLevel || "";
  journalElements.semesterValue.value = entry.semester || "Ganjil";
  journalElements.timeAllocation.value = entry.timeAllocation || "";
  journalElements.topicMaterial.value = entry.topic || "";
  journalElements.learningObjectives.value = entry.objectives || "";
  journalElements.learningMethod.value = entry.method || "";
  journalElements.learningMedia.value = entry.media || "";
  journalElements.attendancePresent.value = entry.attendancePresent ?? 0;
  journalElements.attendanceExcused.value = entry.attendanceExcused ?? 0;
  journalElements.attendanceSick.value = entry.attendanceSick ?? 0;
  journalElements.attendanceAbsent.value = entry.attendanceAbsent ?? 0;
  journalElements.teachingStatus.value = entry.status || "Terlaksana";
  journalElements.assessmentType.value = entry.assessment || "";
  journalElements.activitySummary.value = entry.activitySummary || "";
  journalElements.teacherReflection.value = entry.reflection || "";
  journalElements.followUpPlan.value = entry.followUp || "";
  renderAttendanceTotal();
}

function resetForm() {
  journalState.editingId = null;
  writeEntryToForm({
    date: getTodayValue(),
    semester: "Ganjil",
    status: "Terlaksana",
    attendancePresent: 0,
    attendanceExcused: 0,
    attendanceSick: 0,
    attendanceAbsent: 0
  });
  saveDraft();
}

function saveEntries() {
  localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journalState.entries));
}

function saveDraft() {
  localStorage.setItem(JOURNAL_DRAFT_KEY, JSON.stringify({
    editingId: journalState.editingId,
    draft: buildEntryFromForm()
  }));
}

function loadEntries() {
  try {
    const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
    journalState.entries = raw ? JSON.parse(raw) : [];
  } catch (error) {
    journalState.entries = [];
    localStorage.removeItem(JOURNAL_STORAGE_KEY);
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(JOURNAL_DRAFT_KEY);
    if (!raw) {
      resetForm();
      return;
    }

    const parsed = JSON.parse(raw);
    journalState.editingId = parsed.editingId || null;
    writeEntryToForm(parsed.draft || {});
  } catch (error) {
    resetForm();
    localStorage.removeItem(JOURNAL_DRAFT_KEY);
  }
}

function validateEntry(entry) {
  if (!entry.teacher || !entry.subject || !entry.classLevel || !entry.topic) {
    window.alert("Lengkapi minimal nama guru, mata pelajaran, kelas/fase, dan materi/topik.");
    return false;
  }
  return true;
}

function getFilteredEntries() {
  const search = journalState.filters.search.trim().toLowerCase();
  return [...journalState.entries]
    .filter((entry) => {
      if (journalState.filters.status && entry.status !== journalState.filters.status) {
        return false;
      }
      if (journalState.filters.month && !String(entry.date || "").startsWith(journalState.filters.month)) {
        return false;
      }
      if (!search) {
        return true;
      }
      const haystack = [
        entry.teacher,
        entry.subject,
        entry.classLevel,
        entry.topic,
        entry.activitySummary,
        entry.reflection
      ].join(" ").toLowerCase();
      return haystack.includes(search);
    })
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function buildStats(entries) {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const entriesThisMonth = entries.filter((entry) => String(entry.date || "").startsWith(currentMonth));
  const followUpCount = entries.filter((entry) => entry.status === "Perlu Tindak Lanjut").length;
  const totalPresent = entries.reduce((sum, entry) => sum + clampNumber(entry.attendancePresent), 0);

  return [
    { label: "Total jurnal", value: entries.length },
    { label: "Bulan ini", value: entriesThisMonth.length },
    { label: "Perlu tindak lanjut", value: followUpCount },
    { label: "Total hadir tercatat", value: totalPresent }
  ];
}

function renderStats(entries) {
  const stats = buildStats(entries);
  journalElements.journalStats.innerHTML = stats
    .map((item) => `
      <article class="journal-stat">
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item.value)}</strong>
      </article>
    `)
    .join("");
}

function buildAttendanceText(entry) {
  return `H:${entry.attendancePresent} | I:${entry.attendanceExcused} | S:${entry.attendanceSick} | A:${entry.attendanceAbsent}`;
}

function renderSheetPreview(entries) {
  const header = ["Tanggal", "Guru", "Mata Pelajaran", "Kelas/Fase", "Semester", "Alokasi", "Materi", "Status", "Kehadiran", "Asesmen", "Refleksi", "Tindak Lanjut"];
  const rows = entries.map((entry) => [
    entry.date,
    entry.teacher,
    entry.subject,
    entry.classLevel,
    entry.semester,
    entry.timeAllocation,
    entry.topic,
    entry.status,
    buildAttendanceText(entry),
    entry.assessment,
    entry.reflection,
    entry.followUp
  ]);

  const tsv = [header, ...rows]
    .map((row) => row.map((cell) => String(cell ?? "").replace(/\t/g, " ")).join("\t"))
    .join("\n");

  journalElements.sheetPreview.innerHTML = `
    <div class="sheet-preview__header">
      <h3>Preview untuk Google Sheets</h3>
      <p>Format ini bisa langsung disalin ke spreadsheet.</p>
    </div>
    <textarea id="sheetPreviewText" class="prompt-panel__textarea prompt-panel__textarea--compact">${escapeHtml(tsv)}</textarea>
  `;
}

function renderTable() {
  const entries = getFilteredEntries();
  renderStats(entries);
  renderSheetPreview(entries);

  if (!entries.length) {
    journalElements.journalTableBody.innerHTML = `
      <tr>
        <td colspan="7">
          <div class="journal-empty">Belum ada jurnal yang sesuai filter. Mulai simpan jurnal pertama Anda.</div>
        </td>
      </tr>
    `;
    return;
  }

  journalElements.journalTableBody.innerHTML = entries
    .map((entry) => `
      <tr>
        <td>${escapeHtml(formatDate(entry.date))}</td>
        <td>${escapeHtml(entry.teacher)}</td>
        <td>
          <div class="journal-inline">
            <strong>${escapeHtml(entry.subject)}</strong>
            <span>${escapeHtml(entry.classLevel)}</span>
          </div>
        </td>
        <td>${escapeHtml(entry.topic)}</td>
        <td><span class="journal-status journal-status--${escapeHtml(entry.status.toLowerCase().replace(/\s+/g, "-"))}">${escapeHtml(entry.status)}</span></td>
        <td>${escapeHtml(buildAttendanceText(entry))}</td>
        <td class="no-print">
          <div class="journal-actions">
            <button class="journal-action-button" data-action="edit" data-id="${escapeHtml(entry.id)}" type="button">Edit</button>
            <button class="journal-action-button journal-action-button--danger" data-action="delete" data-id="${escapeHtml(entry.id)}" type="button">Hapus</button>
          </div>
        </td>
      </tr>
    `)
    .join("");
}

function saveJournal() {
  const entry = buildEntryFromForm();
  if (!validateEntry(entry)) {
    return;
  }

  const index = journalState.entries.findIndex((item) => item.id === entry.id);
  if (index >= 0) {
    journalState.entries[index] = entry;
  } else {
    journalState.entries.push(entry);
  }

  saveEntries();
  renderTable();
  resetForm();
}

function editJournal(id) {
  const entry = journalState.entries.find((item) => item.id === id);
  if (!entry) {
    return;
  }
  journalState.editingId = id;
  writeEntryToForm(entry);
  saveDraft();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteJournal(id) {
  journalState.entries = journalState.entries.filter((item) => item.id !== id);
  saveEntries();
  renderTable();
}

function exportCsv() {
  const entries = getFilteredEntries();
  if (!entries.length) {
    return;
  }

  const rows = [
    ["Tanggal", "Guru", "Mata Pelajaran", "Kelas/Fase", "Semester", "Alokasi", "Materi", "Tujuan", "Metode", "Media", "Status", "Kehadiran", "Asesmen", "Kegiatan", "Refleksi", "Tindak Lanjut"],
    ...entries.map((entry) => [
      entry.date,
      entry.teacher,
      entry.subject,
      entry.classLevel,
      entry.semester,
      entry.timeAllocation,
      entry.topic,
      entry.objectives,
      entry.method,
      entry.media,
      entry.status,
      buildAttendanceText(entry),
      entry.assessment,
      entry.activitySummary,
      entry.reflection,
      entry.followUp
    ])
  ];

  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `jurnal-mengajar-${toFileSlug(getTodayValue())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function exportWord() {
  const entries = getFilteredEntries();
  if (!entries.length) {
    return;
  }

  const rows = entries.map((entry) => `
    <tr>
      <td>${escapeHtml(formatDate(entry.date))}</td>
      <td>${escapeHtml(entry.teacher)}</td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(entry.classLevel)}</td>
      <td>${escapeHtml(entry.topic)}</td>
      <td>${escapeHtml(entry.status)}</td>
      <td>${escapeHtml(buildAttendanceText(entry))}</td>
      <td>${escapeHtml(entry.reflection)}</td>
      <td>${escapeHtml(entry.followUp)}</td>
    </tr>
  `).join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Jurnal Mengajar</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 11pt; }
          h1 { text-align: center; font-size: 15pt; margin-bottom: 10px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #222; padding: 7px; vertical-align: top; }
          th { background: #f2f5f8; }
        </style>
      </head>
      <body>
        <h1>JURNAL MENGAJAR</h1>
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Guru</th>
              <th>Mapel</th>
              <th>Kelas/Fase</th>
              <th>Materi</th>
              <th>Status</th>
              <th>Kehadiran</th>
              <th>Refleksi</th>
              <th>Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `jurnal-mengajar-${toFileSlug(getTodayValue())}.doc`;
  link.click();
  URL.revokeObjectURL(url);
}

async function copyToSheets() {
  const textArea = document.querySelector("#sheetPreviewText");
  if (!textArea) {
    return;
  }

  try {
    await navigator.clipboard.writeText(textArea.value);
    window.alert("Format Google Sheets berhasil disalin.");
  } catch (error) {
    window.alert("Gagal menyalin format Google Sheets.");
  }
}

function handleTableActions(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const id = button.dataset.id;
  if (button.dataset.action === "edit") {
    editJournal(id);
  }
  if (button.dataset.action === "delete") {
    deleteJournal(id);
  }
}

function bindEvents() {
  [
    journalElements.journalDate,
    journalElements.teacherName,
    journalElements.subjectName,
    journalElements.classLevel,
    journalElements.semesterValue,
    journalElements.timeAllocation,
    journalElements.topicMaterial,
    journalElements.learningObjectives,
    journalElements.learningMethod,
    journalElements.learningMedia,
    journalElements.attendancePresent,
    journalElements.attendanceExcused,
    journalElements.attendanceSick,
    journalElements.attendanceAbsent,
    journalElements.teachingStatus,
    journalElements.assessmentType,
    journalElements.activitySummary,
    journalElements.teacherReflection,
    journalElements.followUpPlan
  ].forEach((field) => {
    field.addEventListener("input", () => {
      renderAttendanceTotal();
      saveDraft();
    });
    field.addEventListener("change", () => {
      renderAttendanceTotal();
      saveDraft();
    });
  });

  journalElements.saveJournalButton.addEventListener("click", saveJournal);
  journalElements.resetJournalButton.addEventListener("click", resetForm);
  journalElements.printJournalButton.addEventListener("click", () => window.print());
  journalElements.exportJournalWordButton.addEventListener("click", exportWord);
  journalElements.exportCsvButton.addEventListener("click", exportCsv);
  journalElements.copySheetsButton.addEventListener("click", copyToSheets);

  journalElements.searchJournalInput.addEventListener("input", (event) => {
    journalState.filters.search = event.target.value;
    renderTable();
  });
  journalElements.statusFilterInput.addEventListener("change", (event) => {
    journalState.filters.status = event.target.value;
    renderTable();
  });
  journalElements.monthFilterInput.addEventListener("change", (event) => {
    journalState.filters.month = event.target.value;
    renderTable();
  });

  journalElements.journalTableBody.addEventListener("click", handleTableActions);
}

loadEntries();
loadDraft();
renderAttendanceTotal();
renderTable();
bindEvents();
