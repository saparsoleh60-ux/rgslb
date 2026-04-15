const STORAGE_KEY = "ruang-guru-slb-program-semester";
const SYNC_STORAGE_KEY = "ruang-guru-slb-program-semester-sync";

const MONTH_PRESETS = {
  Ganjil: [
    { key: "jul", name: "Juli", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "agu", name: "Agustus", totalWeeks: 5, effectiveWeeks: 4 },
    { key: "sep", name: "September", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "okt", name: "Oktober", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "nov", name: "November", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "des", name: "Desember", totalWeeks: 3, effectiveWeeks: 2 }
  ],
  Genap: [
    { key: "jan", name: "Januari", totalWeeks: 4, effectiveWeeks: 3 },
    { key: "feb", name: "Februari", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "mar", name: "Maret", totalWeeks: 4, effectiveWeeks: 4 },
    { key: "apr", name: "April", totalWeeks: 4, effectiveWeeks: 3 },
    { key: "mei", name: "Mei", totalWeeks: 5, effectiveWeeks: 4 },
    { key: "jun", name: "Juni", totalWeeks: 3, effectiveWeeks: 2 }
  ]
};

const state = {
  school: "",
  teacher: "",
  subject: "",
  phase: "",
  semester: "Ganjil",
  schoolYear: "2026/2027",
  jpPerWeek: 4,
  notes: "",
  atpSource: "",
  months: cloneMonths("Ganjil"),
  rows: []
};

const elements = {
  schoolInput: document.querySelector("#schoolInput"),
  teacherInput: document.querySelector("#teacherInput"),
  subjectInput: document.querySelector("#subjectInput"),
  phaseInput: document.querySelector("#phaseInput"),
  semesterInput: document.querySelector("#semesterInput"),
  schoolYearInput: document.querySelector("#schoolYearInput"),
  jpPerWeekInput: document.querySelector("#jpPerWeekInput"),
  notesInput: document.querySelector("#notesInput"),
  atpSourceInput: document.querySelector("#atpSourceInput"),
  buildProgramButton: document.querySelector("#buildProgramButton"),
  resetProgramButton: document.querySelector("#resetProgramButton"),
  monthPlanner: document.querySelector("#monthPlanner"),
  resultSection: document.querySelector("#resultSection"),
  summaryChips: document.querySelector("#summaryChips"),
  summaryGrid: document.querySelector("#summaryGrid"),
  programEditorBody: document.querySelector("#programEditorBody"),
  programMatrixContainer: document.querySelector("#programMatrixContainer"),
  addProgramRowButton: document.querySelector("#addProgramRowButton"),
  printProgramButton: document.querySelector("#printProgramButton"),
  exportProgramWordButton: document.querySelector("#exportProgramWordButton"),
  printMeta: document.querySelector("#printMeta")
};

function cloneMonths(semester) {
  return (MONTH_PRESETS[semester] || MONTH_PRESETS.Ganjil).map((month) => ({ ...month }));
}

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
  return String(text || "program-semester")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeLine(text) {
  return String(text || "")
    .replace(/^[\d\-*.()]+\s*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseAtpLines(text) {
  const lines = String(text || "")
    .replace(/\r/g, "\n")
    .split("\n")
    .map(normalizeLine)
    .filter((line) => line.length > 2);

  return [...new Set(lines)];
}

function createRow(index, topic) {
  return {
    id: `prosem-${Date.now()}-${index}`,
    code: `PS.${index + 1}`,
    topic: topic || "Materi pembelajaran",
    objective: topic || "Fokus tujuan pembelajaran",
    scope: "",
    weeks: 1,
    jp: `${state.jpPerWeek} JP`,
    assessment: "Asesmen formatif",
    notes: ""
  };
}

function readForm() {
  state.school = elements.schoolInput.value.trim();
  state.teacher = elements.teacherInput.value.trim();
  state.subject = elements.subjectInput.value.trim();
  state.phase = elements.phaseInput.value.trim();
  state.semester = elements.semesterInput.value;
  state.schoolYear = elements.schoolYearInput.value.trim();
  state.jpPerWeek = clamp(Number(elements.jpPerWeekInput.value) || 4, 1, 20);
  state.notes = elements.notesInput.value.trim();
  state.atpSource = elements.atpSourceInput.value;
}

function writeForm() {
  elements.schoolInput.value = state.school;
  elements.teacherInput.value = state.teacher;
  elements.subjectInput.value = state.subject;
  elements.phaseInput.value = state.phase;
  elements.semesterInput.value = state.semester;
  elements.schoolYearInput.value = state.schoolYear;
  elements.jpPerWeekInput.value = state.jpPerWeek;
  elements.notesInput.value = state.notes;
  elements.atpSourceInput.value = state.atpSource;
}

function loadSyncStore() {
  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    localStorage.removeItem(SYNC_STORAGE_KEY);
    return {};
  }
}

function getSyncEntryKey(schoolYear, semester) {
  return `${schoolYear || "tahun"}__${semester || "semester"}`;
}

function getSyncSnapshot(schoolYear, semester) {
  const store = loadSyncStore();
  return store[getSyncEntryKey(schoolYear, semester)] || null;
}

function applySyncSnapshot(snapshot) {
  if (!snapshot) {
    return false;
  }

  state.school = snapshot.school || state.school;
  state.teacher = snapshot.teacher || state.teacher;
  state.subject = snapshot.subject || state.subject;
  state.phase = snapshot.phase || state.phase;
  state.semester = snapshot.semester === "Genap" ? "Genap" : "Ganjil";
  state.schoolYear = snapshot.schoolYear || state.schoolYear;
  state.jpPerWeek = clamp(Number(snapshot.jpPerWeek) || state.jpPerWeek, 1, 20);
  state.notes = snapshot.notes || "";
  state.months = Array.isArray(snapshot.months) && snapshot.months.length
    ? snapshot.months.map((month, index) => {
        const preset = (MONTH_PRESETS[state.semester] || MONTH_PRESETS.Ganjil)[index] || cloneMonths(state.semester)[0];
        const totalWeeks = clamp(Number(month.totalWeeks) || preset.totalWeeks, 1, 6);
        return {
          key: month.key || preset.key,
          name: month.name || preset.name,
          totalWeeks,
          effectiveWeeks: clamp(Number(month.effectiveWeeks) || preset.effectiveWeeks, 0, totalWeeks)
        };
      })
    : cloneMonths(state.semester);
  state.rows = Array.isArray(snapshot.rows) ? snapshot.rows.map((row, index) => ({
    id: row.id || `prosem-${Date.now()}-${index}`,
    code: row.code || `PS.${index + 1}`,
    topic: row.topic || "",
    objective: row.objective || "",
    scope: row.scope || "",
    weeks: clamp(Number(row.weeks) || 1, 1, 24),
    jp: row.jp || `${state.jpPerWeek} JP`,
    assessment: row.assessment || "",
    notes: row.notes || ""
  })) : [];
  return true;
}

function buildSyncSnapshot() {
  return {
    school: state.school,
    teacher: state.teacher,
    subject: state.subject,
    phase: state.phase,
    semester: state.semester,
    schoolYear: state.schoolYear,
    jpPerWeek: state.jpPerWeek,
    notes: state.notes,
    months: state.months.map((month) => ({ ...month })),
    rows: state.rows.map((row) => ({ ...row })),
    updatedAt: new Date().toISOString()
  };
}

function saveSyncSnapshot() {
  const store = loadSyncStore();
  store[getSyncEntryKey(state.schoolYear, state.semester)] = buildSyncSnapshot();
  localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(store));
}

function removeSyncSnapshot(schoolYear, semester) {
  const store = loadSyncStore();
  const key = getSyncEntryKey(schoolYear, semester);
  if (!(key in store)) {
    return;
  }
  delete store[key];
  localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(store));
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  saveSyncSnapshot();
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
    state.semester = stored.semester === "Genap" ? "Genap" : "Ganjil";
    state.schoolYear = stored.schoolYear || "2026/2027";
    state.jpPerWeek = clamp(Number(stored.jpPerWeek) || 4, 1, 20);
    state.notes = stored.notes || "";
    state.atpSource = stored.atpSource || "";
    state.months = Array.isArray(stored.months) && stored.months.length
      ? stored.months.map((month, index) => {
          const preset = (MONTH_PRESETS[state.semester] || MONTH_PRESETS.Ganjil)[index] || cloneMonths(state.semester)[0];
          const totalWeeks = clamp(Number(month.totalWeeks) || preset.totalWeeks, 1, 6);
          return {
            key: month.key || preset.key,
            name: month.name || preset.name,
            totalWeeks,
            effectiveWeeks: clamp(Number(month.effectiveWeeks) || preset.effectiveWeeks, 0, totalWeeks)
          };
        })
      : cloneMonths(state.semester);
    state.rows = Array.isArray(stored.rows) ? stored.rows.map((row, index) => ({
      id: row.id || `prosem-${Date.now()}-${index}`,
      code: row.code || `PS.${index + 1}`,
      topic: row.topic || "",
      objective: row.objective || "",
      scope: row.scope || "",
      weeks: clamp(Number(row.weeks) || 1, 1, 24),
      jp: row.jp || `${state.jpPerWeek} JP`,
      assessment: row.assessment || "",
      notes: row.notes || ""
    })) : [];
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function syncPrintMeta() {
  const parts = [
    state.subject ? `Mata Pelajaran: ${state.subject}` : "",
    state.phase ? `Fase/Kelas: ${state.phase}` : "",
    `Semester: ${state.semester}`,
    state.schoolYear ? `Tahun Pelajaran: ${state.schoolYear}` : ""
  ].filter(Boolean);

  elements.printMeta.textContent = parts.join(" | ");
}

function renderMonthPlanner() {
  elements.monthPlanner.innerHTML = state.months.map((month, index) => `
    <article class="program-month-card">
      <div>
        <h3 class="program-month-card__title">${escapeHtml(month.name)}</h3>
        <div class="program-month-card__meta">
          <span class="program-month-card__pill">${escapeHtml(state.semester)}</span>
          <span class="program-month-card__pill">${escapeHtml(state.schoolYear || "Tahun pelajaran")}</span>
        </div>
      </div>
      <div class="program-month-card__fields">
        <label class="prompt-panel__field">
          <span class="builder-help">Minggu total</span>
          <input class="prompt-panel__input" data-month-index="${index}" data-field="totalWeeks" type="number" min="1" max="6" value="${escapeHtml(month.totalWeeks)}">
        </label>
        <label class="prompt-panel__field">
          <span class="builder-help">Minggu efektif</span>
          <input class="prompt-panel__input" data-month-index="${index}" data-field="effectiveWeeks" type="number" min="0" max="${escapeHtml(month.totalWeeks)}" value="${escapeHtml(month.effectiveWeeks)}">
        </label>
      </div>
      <div class="program-month-card__hint">Sesuaikan minggu efektif dengan kalender pendidikan, asesmen, libur, dan kegiatan sekolah pada bulan ini.</div>
    </article>
  `).join("");
}

function buildSlots() {
  return state.months.flatMap((month) =>
    Array.from({ length: month.effectiveWeeks }, (_, index) => ({
      id: `${month.key}-${index + 1}`,
      monthKey: month.key,
      monthName: month.name,
      weekNumber: index + 1
    }))
  );
}

function buildSchedule() {
  const slots = buildSlots();
  let cursor = 0;

  return state.rows.map((row) => {
    const duration = clamp(Number(row.weeks) || 1, 1, 24);
    const assignedSlots = slots.slice(cursor, cursor + duration);
    cursor += assignedSlots.length;

    return {
      ...row,
      duration,
      assignedSlots,
      overflow: Math.max(0, duration - assignedSlots.length),
      monthsLabel: [...new Set(assignedSlots.map((slot) => slot.monthName))].join(", ")
    };
  });
}

function buildMonthUsage(scheduleRows) {
  return state.months.map((month) => {
    const used = scheduleRows.reduce((total, row) => {
      return total + row.assignedSlots.filter((slot) => slot.monthKey === month.key).length;
    }, 0);

    return {
      ...month,
      used,
      remaining: Math.max(0, month.effectiveWeeks - used)
    };
  });
}

function renderSummary(scheduleRows, monthUsage) {
  const totalEffective = monthUsage.reduce((total, month) => total + month.effectiveWeeks, 0);
  const totalUsed = scheduleRows.reduce((total, row) => total + row.assignedSlots.length, 0);
  const totalOverflow = scheduleRows.reduce((total, row) => total + row.overflow, 0);
  const chips = [
    state.subject || "Mata pelajaran belum diisi",
    state.phase || "Fase/Kelas belum diisi",
    `Semester ${state.semester}`,
    `${totalEffective} minggu efektif`,
    `${state.rows.length} materi`
  ];

  elements.summaryChips.innerHTML = chips
    .map((chip) => `<span class="tool-chip">${escapeHtml(chip)}</span>`)
    .join("");

  const cards = [
    {
      title: "Minggu Efektif",
      value: totalEffective,
      hint: "Total minggu efektif semester yang bisa dipakai untuk pembelajaran."
    },
    {
      title: "Minggu Terpakai",
      value: totalUsed,
      hint: "Jumlah minggu yang sudah terisi oleh distribusi materi."
    },
    {
      title: "Sisa Slot",
      value: Math.max(0, totalEffective - totalUsed),
      hint: "Sisa minggu efektif yang masih tersedia untuk pengayaan, remedial, atau cadangan."
    },
    {
      title: "Belum Terjadwal",
      value: totalOverflow,
      hint: totalOverflow ? "Ada alokasi materi yang melebihi minggu efektif semester." : "Semua materi sudah tertampung dalam minggu efektif."
    }
  ];

  elements.summaryGrid.innerHTML = cards.map((card) => `
    <article class="prosem-summary-card">
      <h3>${escapeHtml(card.title)}</h3>
      <strong>${escapeHtml(card.value)}</strong>
      <div class="prosem-summary-card__hint">${escapeHtml(card.hint)}</div>
    </article>
  `).join("");
}

function renderEditor(scheduleRows) {
  elements.programEditorBody.innerHTML = scheduleRows.map((row) => `
    <tr>
      <td>
        <input class="prosem-editor__input no-print" data-id="${row.id}" data-field="code" value="${escapeHtml(row.code)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.code)}</div>
      </td>
      <td>
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="topic">${escapeHtml(row.topic)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.topic)}</div>
      </td>
      <td>
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="objective">${escapeHtml(row.objective)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.objective)}</div>
      </td>
      <td>
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="scope">${escapeHtml(row.scope)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.scope)}</div>
      </td>
      <td>
        <input class="prosem-editor__input prosem-editor__input--small no-print" data-id="${row.id}" data-field="weeks" type="number" min="1" max="24" value="${escapeHtml(row.weeks)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.weeks)}</div>
      </td>
      <td>
        <input class="prosem-editor__input prosem-editor__input--small no-print" data-id="${row.id}" data-field="jp" value="${escapeHtml(row.jp)}">
        <div class="prosem-editor__print-value print-only">${escapeHtml(row.jp)}</div>
      </td>
      <td>
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="assessment">${escapeHtml(row.assessment)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.assessment)}</div>
      </td>
      <td>
        <textarea class="prosem-editor__textarea no-print" data-id="${row.id}" data-field="notes">${escapeHtml(row.notes)}</textarea>
        <div class="prosem-editor__print-value prosem-editor__print-value--multiline print-only">${escapeHtml(row.notes)}</div>
      </td>
      <td class="no-print">
        <button class="prosem-delete" data-action="delete-row" data-id="${row.id}" type="button">Hapus</button>
      </td>
    </tr>
  `).join("");
}

function renderMatrix(scheduleRows, monthUsage) {
  const slots = buildSlots();

  if (!slots.length) {
    elements.programMatrixContainer.innerHTML = `
      <div class="prosem-empty">
        Minggu efektif masih 0. Silakan atur minggu efektif pada kalender semester terlebih dahulu.
      </div>
    `;
    return;
  }

  const monthHeaders = state.months
    .filter((month) => month.effectiveWeeks > 0)
    .map((month) => `<th class="prosem-matrix__month" colspan="${month.effectiveWeeks}">${escapeHtml(month.name)}</th>`)
    .join("");

  const weekHeaders = state.months
    .filter((month) => month.effectiveWeeks > 0)
    .map((month) => Array.from({ length: month.effectiveWeeks }, (_, index) => `<th class="prosem-matrix__week">M${index + 1}</th>`).join(""))
    .join("");

  const rowsHtml = scheduleRows.map((row) => {
    const assignedIds = new Set(row.assignedSlots.map((slot) => slot.id));
    const cells = slots.map((slot) => {
      const active = assignedIds.has(slot.id);
      return `
        <td class="prosem-matrix__cell ${active ? "prosem-matrix__cell--active" : ""}">
          ${active ? '<span class="prosem-matrix__dot"></span>' : ""}
        </td>
      `;
    }).join("");

    const noteParts = [
      row.monthsLabel ? `Terjadwal: ${row.monthsLabel}` : "Belum mendapat slot",
      row.notes || "",
      row.overflow ? `Belum tertampung ${row.overflow} minggu.` : ""
    ].filter(Boolean);

    return `
      <tr>
        <td class="prosem-matrix__meta">${escapeHtml(row.code)}</td>
        <td class="prosem-matrix__top">
          <strong>${escapeHtml(row.topic)}</strong>
          <div>${escapeHtml(row.objective)}</div>
        </td>
        <td class="prosem-matrix__meta">${escapeHtml(row.jp)}</td>
        ${cells}
        <td class="prosem-matrix__note">
          ${row.overflow ? `<span class="prosem-overflow">${escapeHtml(`+${row.overflow} minggu`)}</span><br>` : ""}
          ${escapeHtml(noteParts.join(" "))}
        </td>
      </tr>
    `;
  }).join("");

  const footerCells = monthUsage
    .filter((month) => month.effectiveWeeks > 0)
    .map((month) => Array.from({ length: month.effectiveWeeks }, (_, index) => `<td class="prosem-matrix__cell">${index < month.used ? "&#8226;" : ""}</td>`).join(""))
    .join("");

  elements.programMatrixContainer.innerHTML = `
    <div class="prosem-matrix-wrap">
      <table class="prosem-matrix">
        <thead>
          <tr>
            <th rowspan="2">Kode</th>
            <th rowspan="2">Materi / Fokus Pembelajaran</th>
            <th rowspan="2">JP</th>
            ${monthHeaders}
            <th rowspan="2">Keterangan</th>
          </tr>
          <tr>${weekHeaders}</tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
        <tfoot class="prosem-matrix__tfoot">
          <tr>
            <td colspan="3">Pemakaian slot semester</td>
            ${footerCells}
            <td>${escapeHtml(state.notes || "Program semester siap digunakan dan masih bisa disesuaikan.")}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}

function renderResults() {
  const hasRows = state.rows.length > 0;
  elements.resultSection.classList.toggle("is-hidden", !hasRows);
  syncPrintMeta();

  if (!hasRows) {
    elements.programMatrixContainer.innerHTML = "";
    elements.programEditorBody.innerHTML = "";
    elements.summaryChips.innerHTML = "";
    elements.summaryGrid.innerHTML = "";
    return;
  }

  const scheduleRows = buildSchedule();
  const monthUsage = buildMonthUsage(scheduleRows);
  renderSummary(scheduleRows, monthUsage);
  renderEditor(scheduleRows);
  renderMatrix(scheduleRows, monthUsage);
}

function resetState() {
  state.school = "";
  state.teacher = "";
  state.subject = "";
  state.phase = "";
  state.semester = "Ganjil";
  state.schoolYear = "2026/2027";
  state.jpPerWeek = 4;
  state.notes = "";
  state.atpSource = "";
  state.months = cloneMonths("Ganjil");
  state.rows = [];
}

function buildProgramDraft() {
  readForm();
  const topics = parseAtpLines(state.atpSource);

  if (!topics.length) {
    if (!state.rows.length) {
      window.alert("Tempel ATP atau daftar materi terlebih dahulu.");
      return;
    }
    renderResults();
    saveDraft();
    return;
  }

  state.rows = topics.map((topic, index) => createRow(index, topic));
  renderResults();
  saveDraft();
}

function addRow() {
  const index = state.rows.length;
  state.rows.push(createRow(index, ""));
  renderResults();
  saveDraft();
}

function updateRow(id, field, value) {
  const row = state.rows.find((item) => item.id === id);
  if (!row) {
    return;
  }

  if (field === "weeks") {
    row.weeks = clamp(Number(value) || 1, 1, 24);
  } else {
    row[field] = value;
  }

  const scheduleRows = buildSchedule();
  const monthUsage = buildMonthUsage(scheduleRows);
  renderSummary(scheduleRows, monthUsage);
  renderMatrix(scheduleRows, monthUsage);
  saveDraft();
}

function deleteRow(id) {
  state.rows = state.rows.filter((row) => row.id !== id);
  renderResults();
  saveDraft();
}

function updateMonth(index, field, value) {
  const month = state.months[index];
  if (!month) {
    return;
  }

  if (field === "totalWeeks") {
    month.totalWeeks = clamp(Number(value) || month.totalWeeks, 1, 6);
    month.effectiveWeeks = clamp(month.effectiveWeeks, 0, month.totalWeeks);
  } else if (field === "effectiveWeeks") {
    month.effectiveWeeks = clamp(Number(value) || 0, 0, month.totalWeeks);
  }

  renderMonthPlanner();
  renderResults();
  saveDraft();
}

function exportToWord() {
  if (!state.rows.length) {
    return;
  }

  const scheduleRows = buildSchedule();
  const monthUsage = buildMonthUsage(scheduleRows);
  const slots = buildSlots();
  const monthHeaders = state.months
    .filter((month) => month.effectiveWeeks > 0)
    .map((month) => `<th colspan="${month.effectiveWeeks}">${escapeHtml(month.name)}</th>`)
    .join("");
  const weekHeaders = state.months
    .filter((month) => month.effectiveWeeks > 0)
    .map((month) => Array.from({ length: month.effectiveWeeks }, (_, index) => `<th>M${index + 1}</th>`).join(""))
    .join("");

  const rowsHtml = scheduleRows.map((row) => {
    const assignedIds = new Set(row.assignedSlots.map((slot) => slot.id));
    const cells = slots.map((slot) => `<td>${assignedIds.has(slot.id) ? "&#9679;" : ""}</td>`).join("");
    const note = [
      row.monthsLabel ? `Terjadwal: ${row.monthsLabel}` : "Belum mendapat slot",
      row.notes || "",
      row.overflow ? `Belum tertampung ${row.overflow} minggu.` : ""
    ].filter(Boolean).join(" ");

    return `
      <tr>
        <td>${escapeHtml(row.code)}</td>
        <td><strong>${escapeHtml(row.topic)}</strong><br>${escapeHtml(row.objective)}</td>
        <td>${escapeHtml(row.jp)}</td>
        ${cells}
        <td>${escapeHtml(note)}</td>
      </tr>
    `;
  }).join("");

  const monthSummaryHtml = monthUsage.map((month) => `
    <tr>
      <td>${escapeHtml(month.name)}</td>
      <td>${escapeHtml(month.totalWeeks)}</td>
      <td>${escapeHtml(month.effectiveWeeks)}</td>
      <td>${escapeHtml(month.used)}</td>
      <td>${escapeHtml(month.remaining)}</td>
    </tr>
  `).join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Program Semester</title>
        <style>
          @page { size: A4 landscape; margin: 1cm; }
          body { font-family: Arial, sans-serif; font-size: 10pt; }
          h1, h2 { text-align: center; margin: 0 0 8px; }
          table { border-collapse: collapse; width: 100%; margin-bottom: 14px; }
          th, td { border: 1px solid #333; padding: 6px; vertical-align: top; }
          th { background: #eef4fb; }
          .meta td:first-child { width: 170px; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>PROGRAM SEMESTER</h1>
        <table class="meta">
          <tr><td>Sekolah</td><td>${escapeHtml(state.school || "-")}</td></tr>
          <tr><td>Guru</td><td>${escapeHtml(state.teacher || "-")}</td></tr>
          <tr><td>Mata Pelajaran</td><td>${escapeHtml(state.subject || "-")}</td></tr>
          <tr><td>Fase / Kelas</td><td>${escapeHtml(state.phase || "-")}</td></tr>
          <tr><td>Semester</td><td>${escapeHtml(state.semester)}</td></tr>
          <tr><td>Tahun Pelajaran</td><td>${escapeHtml(state.schoolYear || "-")}</td></tr>
          <tr><td>JP per Minggu</td><td>${escapeHtml(`${state.jpPerWeek} JP`)}</td></tr>
          <tr><td>Catatan</td><td>${escapeHtml(state.notes || "-")}</td></tr>
        </table>
        <h2>Rekap Minggu Efektif</h2>
        <table>
          <thead>
            <tr>
              <th>Bulan</th>
              <th>Minggu Total</th>
              <th>Minggu Efektif</th>
              <th>Terpakai</th>
              <th>Sisa</th>
            </tr>
          </thead>
          <tbody>${monthSummaryHtml}</tbody>
        </table>
        <h2>Distribusi Program Semester</h2>
        <table>
          <thead>
            <tr>
              <th rowspan="2">Kode</th>
              <th rowspan="2">Materi / Fokus Pembelajaran</th>
              <th rowspan="2">JP</th>
              ${monthHeaders}
              <th rowspan="2">Keterangan</th>
            </tr>
            <tr>${weekHeaders}</tr>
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
  link.download = `program-semester-${toFileSlug(state.subject || state.phase)}.doc`;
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
    elements.notesInput,
    elements.atpSourceInput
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

  elements.semesterInput.addEventListener("change", () => {
    readForm();
    if (!applySyncSnapshot(getSyncSnapshot(state.schoolYear, state.semester))) {
      state.months = cloneMonths(state.semester);
      state.rows = [];
      state.atpSource = "";
      state.notes = "";
    }
    writeForm();
    renderMonthPlanner();
    renderResults();
    saveDraft();
  });

  elements.buildProgramButton.addEventListener("click", buildProgramDraft);
  elements.resetProgramButton.addEventListener("click", () => {
    const previousSchoolYear = state.schoolYear;
    const previousSemester = state.semester;
    resetState();
    writeForm();
    renderMonthPlanner();
    renderResults();
    localStorage.removeItem(STORAGE_KEY);
    removeSyncSnapshot(previousSchoolYear, previousSemester);
  });
  elements.addProgramRowButton.addEventListener("click", addRow);
  elements.printProgramButton.addEventListener("click", () => window.print());
  elements.exportProgramWordButton.addEventListener("click", exportToWord);

  elements.monthPlanner.addEventListener("change", (event) => {
    const target = event.target;
    const index = Number(target.dataset.monthIndex);
    const field = target.dataset.field;
    if (Number.isNaN(index) || !field) {
      return;
    }
    updateMonth(index, field, target.value);
  });

  elements.programEditorBody.addEventListener("input", (event) => {
    const target = event.target;
    const id = target.dataset.id;
    const field = target.dataset.field;
    if (!id || !field) {
      return;
    }
    updateRow(id, field, target.value);
  });

  elements.programEditorBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='delete-row']");
    if (!button) {
      return;
    }
    deleteRow(button.dataset.id);
  });
}

loadDraft();
writeForm();
renderMonthPlanner();
renderResults();
bindEvents();
