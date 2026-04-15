const STORAGE_KEY = "ruang-guru-slb-program-tahunan";
const PROSEM_SYNC_KEY = "ruang-guru-slb-program-semester-sync";

const YEAR_MONTHS = [
  { key: "jul", name: "Juli", semester: "Ganjil" },
  { key: "agu", name: "Agustus", semester: "Ganjil" },
  { key: "sep", name: "September", semester: "Ganjil" },
  { key: "okt", name: "Oktober", semester: "Ganjil" },
  { key: "nov", name: "November", semester: "Ganjil" },
  { key: "des", name: "Desember", semester: "Ganjil" },
  { key: "jan", name: "Januari", semester: "Genap" },
  { key: "feb", name: "Februari", semester: "Genap" },
  { key: "mar", name: "Maret", semester: "Genap" },
  { key: "apr", name: "April", semester: "Genap" },
  { key: "mei", name: "Mei", semester: "Genap" },
  { key: "jun", name: "Juni", semester: "Genap" }
];

const MONTH_ALIAS = YEAR_MONTHS.reduce((map, month) => {
  map[month.name.toLowerCase()] = month.key;
  map[month.name.slice(0, 3).toLowerCase()] = month.key;
  return map;
}, {});

const state = {
  school: "",
  teacher: "",
  subject: "",
  phase: "",
  schoolYear: "2026/2027",
  jpPerWeek: 4,
  notes: "",
  rows: [],
  syncInfo: null
};

const elements = {
  schoolInput: document.querySelector("#schoolInput"),
  teacherInput: document.querySelector("#teacherInput"),
  subjectInput: document.querySelector("#subjectInput"),
  phaseInput: document.querySelector("#phaseInput"),
  schoolYearInput: document.querySelector("#schoolYearInput"),
  jpPerWeekInput: document.querySelector("#jpPerWeekInput"),
  annualNotesInput: document.querySelector("#annualNotesInput"),
  syncProgramButton: document.querySelector("#syncProgramButton"),
  resetAnnualButton: document.querySelector("#resetAnnualButton"),
  syncStatusBox: document.querySelector("#syncStatusBox"),
  syncStatusText: document.querySelector("#syncStatusText"),
  annualResultSection: document.querySelector("#annualResultSection"),
  annualSummaryChips: document.querySelector("#annualSummaryChips"),
  annualSummaryGrid: document.querySelector("#annualSummaryGrid"),
  annualEditorBody: document.querySelector("#annualEditorBody"),
  annualMatrixContainer: document.querySelector("#annualMatrixContainer"),
  addAnnualRowButton: document.querySelector("#addAnnualRowButton"),
  printAnnualButton: document.querySelector("#printAnnualButton"),
  exportAnnualWordButton: document.querySelector("#exportAnnualWordButton"),
  printMeta: document.querySelector("#printMeta")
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
  return String(text || "program-tahunan")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function readForm() {
  state.school = elements.schoolInput.value.trim();
  state.teacher = elements.teacherInput.value.trim();
  state.subject = elements.subjectInput.value.trim();
  state.phase = elements.phaseInput.value.trim();
  state.schoolYear = elements.schoolYearInput.value.trim();
  state.jpPerWeek = clamp(Number(elements.jpPerWeekInput.value) || 4, 1, 20);
  state.notes = elements.annualNotesInput.value.trim();
}

function writeForm() {
  elements.schoolInput.value = state.school;
  elements.teacherInput.value = state.teacher;
  elements.subjectInput.value = state.subject;
  elements.phaseInput.value = state.phase;
  elements.schoolYearInput.value = state.schoolYear;
  elements.jpPerWeekInput.value = state.jpPerWeek;
  elements.annualNotesInput.value = state.notes;
}

function parseMonthsText(text) {
  const normalized = String(text || "").toLowerCase();
  const parts = normalized.split(/[,;/\n]+/).map((part) => part.trim()).filter(Boolean);
  const keys = [];

  parts.forEach((part) => {
    part.split(/\s*-\s*|\s+/).forEach((token) => {
      const key = MONTH_ALIAS[token];
      if (key && !keys.includes(key)) {
        keys.push(key);
      }
    });
  });

  return YEAR_MONTHS.filter((month) => keys.includes(month.key)).map((month) => month.key);
}

function monthsTextFromKeys(keys) {
  return YEAR_MONTHS
    .filter((month) => keys.includes(month.key))
    .map((month) => month.name)
    .join(", ");
}

function loadProsemSyncStore() {
  try {
    const raw = localStorage.getItem(PROSEM_SYNC_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    localStorage.removeItem(PROSEM_SYNC_KEY);
    return {};
  }
}

function getProsemSnapshots(schoolYear) {
  const store = loadProsemSyncStore();
  return {
    ganjil: store[`${schoolYear}__Ganjil`] || null,
    genap: store[`${schoolYear}__Genap`] || null
  };
}

function buildSemesterSchedule(snapshot) {
  const slots = (snapshot.months || []).flatMap((month) =>
    Array.from({ length: Number(month.effectiveWeeks) || 0 }, (_, index) => ({
      id: `${month.key}-${index + 1}`,
      monthKey: month.key,
      monthName: month.name
    }))
  );

  let cursor = 0;
  return (snapshot.rows || []).map((row) => {
    const weeks = clamp(Number(row.weeks) || 1, 1, 24);
    const assignedSlots = slots.slice(cursor, cursor + weeks);
    cursor += assignedSlots.length;
    return {
      ...row,
      weeks,
      assignedSlots,
      overflow: Math.max(0, weeks - assignedSlots.length)
    };
  });
}

function createAnnualRow(index, overrides = {}) {
  const monthKeys = Array.isArray(overrides.monthKeys) ? overrides.monthKeys : [];
  return {
    id: overrides.id || `protah-${Date.now()}-${index}`,
    code: overrides.code || `PT.${index + 1}`,
    semester: overrides.semester || "Ganjil",
    topic: overrides.topic || "Materi pembelajaran",
    objective: overrides.objective || "Fokus tujuan pembelajaran",
    monthsText: overrides.monthsText || monthsTextFromKeys(monthKeys),
    monthKeys,
    jp: overrides.jp || `${state.jpPerWeek} JP`,
    notes: overrides.notes || ""
  };
}

function importFromSnapshot(snapshot, startIndex) {
  const scheduleRows = buildSemesterSchedule(snapshot);
  return scheduleRows.map((row, index) => {
    const monthKeys = [...new Set(row.assignedSlots.map((slot) => slot.monthKey))];
    const notes = [
      row.assessment ? `Asesmen: ${row.assessment}` : "",
      row.notes || "",
      row.overflow ? `Belum tertampung ${row.overflow} minggu.` : ""
    ].filter(Boolean).join(" ");

    return createAnnualRow(startIndex + index, {
      code: `${snapshot.semester === "Genap" ? "GN" : "GG"}-${row.code}`,
      semester: snapshot.semester,
      topic: row.topic,
      objective: row.objective || row.scope || row.topic,
      monthKeys,
      jp: row.jp || `${snapshot.jpPerWeek || state.jpPerWeek} JP`,
      notes
    });
  });
}

function updateSyncStatus(message, tone = "neutral") {
  elements.syncStatusText.textContent = message;
  elements.syncStatusBox.dataset.tone = tone;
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
    state.school = stored.school || "";
    state.teacher = stored.teacher || "";
    state.subject = stored.subject || "";
    state.phase = stored.phase || "";
    state.schoolYear = stored.schoolYear || "2026/2027";
    state.jpPerWeek = clamp(Number(stored.jpPerWeek) || 4, 1, 20);
    state.notes = stored.notes || "";
    state.rows = Array.isArray(stored.rows) ? stored.rows.map((row, index) => createAnnualRow(index, {
      id: row.id,
      code: row.code,
      semester: row.semester,
      topic: row.topic,
      objective: row.objective,
      monthKeys: Array.isArray(row.monthKeys) ? row.monthKeys : parseMonthsText(row.monthsText),
      monthsText: row.monthsText,
      jp: row.jp,
      notes: row.notes
    })) : [];
    state.syncInfo = stored.syncInfo || null;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function syncPrintMeta() {
  const meta = [
    state.subject ? `Mata Pelajaran: ${state.subject}` : "",
    state.phase ? `Fase/Kelas: ${state.phase}` : "",
    state.schoolYear ? `Tahun Pelajaran: ${state.schoolYear}` : ""
  ].filter(Boolean);
  elements.printMeta.textContent = meta.join(" | ");
}

function renderSummary() {
  const totalRows = state.rows.length;
  const ganjilCount = state.rows.filter((row) => row.semester === "Ganjil").length;
  const genapCount = state.rows.filter((row) => row.semester === "Genap").length;
  const activeMonths = [...new Set(state.rows.flatMap((row) => row.monthKeys))].length;
  const chips = [
    state.subject || "Mata pelajaran belum diisi",
    state.phase || "Fase/Kelas belum diisi",
    state.schoolYear || "Tahun pelajaran belum diisi",
    `${totalRows} materi`
  ];

  elements.annualSummaryChips.innerHTML = chips
    .map((chip) => `<span class="tool-chip">${escapeHtml(chip)}</span>`)
    .join("");

  const cards = [
    { title: "Total Materi", value: totalRows, hint: "Jumlah materi/topik yang masuk ke Program Tahunan." },
    { title: "Semester Ganjil", value: ganjilCount, hint: "Materi yang diambil atau disusun untuk semester ganjil." },
    { title: "Semester Genap", value: genapCount, hint: "Materi yang diambil atau disusun untuk semester genap." },
    { title: "Bulan Aktif", value: activeMonths, hint: "Jumlah bulan yang terisi distribusi pembelajaran sepanjang tahun." }
  ];

  elements.annualSummaryGrid.innerHTML = cards.map((card) => `
    <article class="prosem-summary-card">
      <h3>${escapeHtml(card.title)}</h3>
      <strong>${escapeHtml(card.value)}</strong>
      <div class="prosem-summary-card__hint">${escapeHtml(card.hint)}</div>
    </article>
  `).join("");
}

function renderEditor() {
  elements.annualEditorBody.innerHTML = state.rows.map((row) => `
    <tr>
      <td class="protah-editor__cell protah-editor__cell--code">
        <input class="prosem-editor__input no-print" data-id="${row.id}" data-field="code" value="${escapeHtml(row.code)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.code)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--semester">
        <input class="prosem-editor__input no-print" data-id="${row.id}" data-field="semester" value="${escapeHtml(row.semester)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.semester)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--topic">
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="topic">${escapeHtml(row.topic)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.topic)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--objective">
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="objective">${escapeHtml(row.objective)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.objective)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--months">
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="monthsText">${escapeHtml(row.monthsText)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.monthsText)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--jp">
        <input class="prosem-editor__input prosem-editor__input--small no-print" data-id="${row.id}" data-field="jp" value="${escapeHtml(row.jp)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.jp)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--notes">
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="notes">${escapeHtml(row.notes)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.notes)}</div>
      </td>
      <td class="protah-editor__cell protah-editor__cell--actions no-print">
        <button class="prosem-delete" data-action="delete-row" data-id="${row.id}" type="button">Hapus</button>
      </td>
    </tr>
  `).join("");
}

function renderMatrix() {
  if (!state.rows.length) {
    elements.annualMatrixContainer.innerHTML = "";
    return;
  }

  const semesterHeaders = ["Ganjil", "Genap"].map((semester) => {
    const count = YEAR_MONTHS.filter((month) => month.semester === semester).length;
    return `<th class="prosem-matrix__month" colspan="${count}">${semester}</th>`;
  }).join("");

  const monthHeaders = YEAR_MONTHS.map((month) => `<th class="prosem-matrix__week">${month.name.slice(0, 3)}</th>`).join("");
  const rowsHtml = state.rows.map((row) => {
    const activeMonths = new Set(row.monthKeys);
    const cells = YEAR_MONTHS.map((month) => `
      <td class="prosem-matrix__cell protah-matrix__cell ${activeMonths.has(month.key) ? "prosem-matrix__cell--active protah-matrix__cell--active" : ""}">
        ${activeMonths.has(month.key) ? '<span class="prosem-matrix__dot"></span>' : ""}
      </td>
    `).join("");

    return `
      <tr>
        <td class="prosem-matrix__meta protah-matrix__meta">${escapeHtml(row.code)}</td>
        <td class="prosem-matrix__meta protah-matrix__meta">${escapeHtml(row.semester)}</td>
        <td class="prosem-matrix__top protah-matrix__topic">
          <strong>${escapeHtml(row.topic)}</strong>
          <div>${escapeHtml(row.objective)}</div>
        </td>
        ${cells}
        <td class="prosem-matrix__meta protah-matrix__meta">${escapeHtml(row.jp)}</td>
        <td class="prosem-matrix__note protah-matrix__note">${escapeHtml(row.notes || "-")}</td>
      </tr>
    `;
  }).join("");

  elements.annualMatrixContainer.innerHTML = `
    <section class="protah-matrix-panel">
      <div class="protah-matrix-head">
        <div>
          <span class="prompt-panel__eyebrow">Matriks</span>
          <h3>Distribusi 12 Bulan</h3>
        </div>
        <div class="protah-matrix-legend">
          <span><i class="prosem-matrix__dot"></i> Bulan aktif</span>
        </div>
      </div>
      <div class="prosem-matrix-wrap protah-matrix-wrap">
        <table class="prosem-matrix protah-matrix">
        <thead>
          <tr>
            <th rowspan="2">Kode</th>
            <th rowspan="2">Semester</th>
            <th rowspan="2">Materi / Fokus Pembelajaran</th>
            ${semesterHeaders}
            <th rowspan="2">JP</th>
            <th rowspan="2">Keterangan</th>
          </tr>
          <tr>${monthHeaders}</tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderResults() {
  const hasRows = state.rows.length > 0;
  elements.annualResultSection.classList.toggle("is-hidden", !hasRows);
  syncPrintMeta();

  if (!hasRows) {
    elements.annualSummaryChips.innerHTML = "";
    elements.annualSummaryGrid.innerHTML = "";
    elements.annualEditorBody.innerHTML = "";
    elements.annualMatrixContainer.innerHTML = "";
    return;
  }

  renderSummary();
  renderEditor();
  renderMatrix();
}

function synchronizeFromProsem(auto = false) {
  readForm();
  const { ganjil, genap } = getProsemSnapshots(state.schoolYear);
  const available = [ganjil, genap].filter((snapshot) => snapshot && Array.isArray(snapshot.rows) && snapshot.rows.length);

  if (!available.length) {
    updateSyncStatus("Belum ada data Program Semester yang tersimpan untuk tahun pelajaran ini.", "warn");
    if (!auto) {
      window.alert("Data Program Semester untuk tahun pelajaran ini belum ditemukan.");
    }
    return;
  }

  const base = ganjil || genap;
  state.school = state.school || base.school || "";
  state.teacher = state.teacher || base.teacher || "";
  state.subject = state.subject || base.subject || "";
  state.phase = state.phase || base.phase || "";
  state.jpPerWeek = clamp(Number(base.jpPerWeek) || state.jpPerWeek, 1, 20);
  if (!state.notes) {
    state.notes = [ganjil?.notes, genap?.notes].filter(Boolean).join(" | ");
  }

  let index = 0;
  state.rows = [];
  if (ganjil && Array.isArray(ganjil.rows) && ganjil.rows.length) {
    state.rows.push(...importFromSnapshot(ganjil, index));
    index = state.rows.length;
  }
  if (genap && Array.isArray(genap.rows) && genap.rows.length) {
    state.rows.push(...importFromSnapshot(genap, index));
  }

  state.syncInfo = {
    schoolYear: state.schoolYear,
    importedAt: new Date().toISOString(),
    semesters: {
      ganjil: Boolean(ganjil && ganjil.rows && ganjil.rows.length),
      genap: Boolean(genap && genap.rows && genap.rows.length)
    }
  };

  const statusParts = [
    state.syncInfo.semesters.ganjil ? "semester ganjil siap" : "semester ganjil belum ada",
    state.syncInfo.semesters.genap ? "semester genap siap" : "semester genap belum ada"
  ];

  writeForm();
  renderResults();
  updateSyncStatus(`Sinkron berhasil untuk ${state.schoolYear}: ${statusParts.join(", ")}.`, state.syncInfo.semesters.ganjil && state.syncInfo.semesters.genap ? "ok" : "warn");
  saveDraft();
}

function addRow() {
  state.rows.push(createAnnualRow(state.rows.length, {}));
  renderResults();
  saveDraft();
}

function updateRow(id, field, value) {
  const row = state.rows.find((item) => item.id === id);
  if (!row) {
    return;
  }

  row[field] = value;
  if (field === "semester") {
    row.semester = value.toLowerCase().includes("genap") ? "Genap" : "Ganjil";
  }
  if (field === "monthsText") {
    row.monthKeys = parseMonthsText(value);
  }

  renderSummary();
  renderMatrix();
  saveDraft();
}

function deleteRow(id) {
  state.rows = state.rows.filter((row) => row.id !== id);
  renderResults();
  saveDraft();
}

function exportToWord() {
  if (!state.rows.length) {
    return;
  }

  const monthHeaders = YEAR_MONTHS.map((month) => `<th>${month.name.slice(0, 3)}</th>`).join("");
  const rowsHtml = state.rows.map((row) => {
    const activeMonths = new Set(row.monthKeys);
    const cells = YEAR_MONTHS.map((month) => `<td>${activeMonths.has(month.key) ? "&#9679;" : ""}</td>`).join("");
    return `
      <tr>
        <td>${escapeHtml(row.code)}</td>
        <td>${escapeHtml(row.semester)}</td>
        <td><strong>${escapeHtml(row.topic)}</strong><br>${escapeHtml(row.objective)}</td>
        ${cells}
        <td>${escapeHtml(row.jp)}</td>
        <td>${escapeHtml(row.notes || "-")}</td>
      </tr>
    `;
  }).join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Program Tahunan</title>
        <style>
          @page { size: A4 landscape; margin: 1cm; }
          body { font-family: Arial, sans-serif; font-size: 10pt; }
          h1 { text-align: center; margin: 0 0 10px; }
          table { border-collapse: collapse; width: 100%; margin-bottom: 14px; }
          th, td { border: 1px solid #333; padding: 6px; vertical-align: top; }
          th { background: #eef4fb; }
          .meta td:first-child { width: 170px; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>PROGRAM TAHUNAN</h1>
        <table class="meta">
          <tr><td>Sekolah</td><td>${escapeHtml(state.school || "-")}</td></tr>
          <tr><td>Guru</td><td>${escapeHtml(state.teacher || "-")}</td></tr>
          <tr><td>Mata Pelajaran</td><td>${escapeHtml(state.subject || "-")}</td></tr>
          <tr><td>Fase / Kelas</td><td>${escapeHtml(state.phase || "-")}</td></tr>
          <tr><td>Tahun Pelajaran</td><td>${escapeHtml(state.schoolYear || "-")}</td></tr>
          <tr><td>JP per Minggu</td><td>${escapeHtml(`${state.jpPerWeek} JP`)}</td></tr>
          <tr><td>Catatan</td><td>${escapeHtml(state.notes || "-")}</td></tr>
        </table>
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Semester</th>
              <th>Materi / Fokus Pembelajaran</th>
              ${monthHeaders}
              <th>JP</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `program-tahunan-${toFileSlug(state.subject || state.phase)}.doc`;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  [
    elements.schoolInput,
    elements.teacherInput,
    elements.subjectInput,
    elements.phaseInput,
    elements.schoolYearInput,
    elements.annualNotesInput
  ].forEach((element) => {
    element.addEventListener("input", () => {
      readForm();
      renderResults();
      saveDraft();
    });
  });

  elements.jpPerWeekInput.addEventListener("input", () => {
    readForm();
    renderResults();
    saveDraft();
  });

  elements.syncProgramButton.addEventListener("click", () => synchronizeFromProsem(false));
  elements.resetAnnualButton.addEventListener("click", () => {
    state.school = "";
    state.teacher = "";
    state.subject = "";
    state.phase = "";
    state.schoolYear = "2026/2027";
    state.jpPerWeek = 4;
    state.notes = "";
    state.rows = [];
    state.syncInfo = null;
    writeForm();
    renderResults();
    updateSyncStatus("Belum mengambil data Program Semester.", "neutral");
    localStorage.removeItem(STORAGE_KEY);
  });
  elements.addAnnualRowButton.addEventListener("click", addRow);
  elements.printAnnualButton.addEventListener("click", () => window.print());
  elements.exportAnnualWordButton.addEventListener("click", exportToWord);

  elements.annualEditorBody.addEventListener("input", (event) => {
    const target = event.target;
    const id = target.dataset.id;
    const field = target.dataset.field;
    if (!id || !field) {
      return;
    }
    updateRow(id, field, target.value);
  });

  elements.annualEditorBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='delete-row']");
    if (!button) {
      return;
    }
    deleteRow(button.dataset.id);
  });
}

loadDraft();
writeForm();
renderResults();

if (state.syncInfo) {
  const bothReady = state.syncInfo.semesters?.ganjil && state.syncInfo.semesters?.genap;
  updateSyncStatus(`Draft tahunan terakhir tersimpan untuk ${state.schoolYear}.`, bothReady ? "ok" : "warn");
} else {
  synchronizeFromProsem(true);
}

bindEvents();
