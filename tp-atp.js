const STORAGE_KEY = "ruang-guru-slb-tp-atp";
const VERBS = [
  "Menjelaskan",
  "Mengidentifikasi",
  "Menganalisis",
  "Menerapkan",
  "Membandingkan",
  "Menentukan",
  "Mengomunikasikan",
  "Mengevaluasi"
];

const state = {
  subject: "",
  grade: "Fase A (Kelas 1-2 SDLB)",
  schoolYear: "2026/2027",
  tpCount: 4,
  includeIndicators: true,
  cp: "",
  rows: [],
  currentTab: "table"
};

const elements = {
  subjectInput: document.querySelector("#subjectInput"),
  gradeLevelInput: document.querySelector("#gradeLevelInput"),
  schoolYearInput: document.querySelector("#schoolYearInput"),
  tpCountInput: document.querySelector("#tpCountInput"),
  cpInput: document.querySelector("#cpInput"),
  includeIndicatorsInput: document.querySelector("#includeIndicatorsInput"),
  generateButton: document.querySelector("#generateButton"),
  resetButton: document.querySelector("#resetButton"),
  resultSection: document.querySelector("#resultSection"),
  tableHeaderRow: document.querySelector("#tableHeaderRow"),
  tableBody: document.querySelector("#tableBody"),
  visualView: document.querySelector("#visualView"),
  summaryChips: document.querySelector("#summaryChips"),
  addRowButton: document.querySelector("#addRowButton"),
  printButton: document.querySelector("#printButton"),
  exportWordButton: document.querySelector("#exportWordButton"),
  tableTabButton: document.querySelector("#tableTabButton"),
  visualTabButton: document.querySelector("#visualTabButton"),
  tableView: document.querySelector("#tableView"),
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
  return String(text || "tp-atp")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function sentenceCase(text) {
  const value = String(text || "").trim();
  if (!value) {
    return "";
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function lowerFirst(text) {
  const value = String(text || "").trim();
  if (!value) {
    return "";
  }
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function normalizeIdea(text) {
  return String(text || "")
    .replace(/^[\d\-*.()]+\s*/g, "")
    .replace(/\s+/g, " ")
    .replace(/^(dan|serta|atau)\s+/i, "")
    .replace(/^(peserta didik|murid|siswa)\s+(mampu|dapat|diharapkan mampu)\s+/i, "")
    .replace(/[;:.,]+$/g, "")
    .trim();
}

function splitCpToIdeas(cpText) {
  const normalized = String(cpText || "")
    .replace(/\r/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();

  if (!normalized) {
    return [];
  }

  const chunks = normalized
    .split(/\n|(?<=[.;:])\s+/)
    .map(normalizeIdea)
    .filter((item) => item.length > 12);

  return [...new Set(chunks)];
}

function buildObjective(source, index) {
  const clean = normalizeIdea(source);
  if (!clean) {
    return "Menjelaskan capaian pembelajaran utama sesuai kebutuhan peserta didik.";
  }

  if (/^(menjelaskan|mengidentifikasi|menganalisis|menerapkan|membandingkan|menentukan|mengomunikasikan|mengevaluasi|menciptakan)\b/i.test(clean)) {
    return sentenceCase(clean);
  }

  const verb = VERBS[index % VERBS.length];
  return `${verb} ${lowerFirst(clean)}`;
}

function buildIndicator(objective) {
  const clean = String(objective || "").replace(/[.]+$/g, "").trim();
  if (!clean) {
    return "";
  }
  return `Peserta didik menunjukkan kemampuan untuk ${lowerFirst(clean)} dengan dukungan yang sesuai.`;
}

function buildCriteria() {
  return "Mencapai tujuan dengan ketuntasan yang disepakati dan bantuan minimal sesuai kebutuhan.";
}

function makeRow(index, source) {
  return {
    id: `tp-${Date.now()}-${index}`,
    code: `TP.${index + 1}`,
    objective: buildObjective(source, index),
    indicator: buildIndicator(buildObjective(source, index)),
    criteria: buildCriteria(),
    semester: index < Math.ceil(state.tpCount / 2) ? 1 : 2,
    allocation: "2 JP"
  };
}

function readForm() {
  state.subject = elements.subjectInput.value.trim();
  state.grade = elements.gradeLevelInput.value;
  state.schoolYear = elements.schoolYearInput.value.trim();
  state.tpCount = clamp(Number(elements.tpCountInput.value) || 4, 1, 20);
  state.includeIndicators = elements.includeIndicatorsInput.checked;
  state.cp = elements.cpInput.value.trim();
}

function writeForm() {
  elements.subjectInput.value = state.subject;
  elements.gradeLevelInput.value = state.grade;
  elements.schoolYearInput.value = state.schoolYear;
  elements.tpCountInput.value = state.tpCount;
  elements.includeIndicatorsInput.checked = state.includeIndicators;
  elements.cpInput.value = state.cp;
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
    Object.assign(state, stored, {
      tpCount: clamp(Number(stored.tpCount) || 4, 1, 20),
      includeIndicators: stored.includeIndicators !== false,
      rows: Array.isArray(stored.rows) ? stored.rows : [],
      currentTab: stored.currentTab === "visual" ? "visual" : "table"
    });
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function syncPrintMeta() {
  const meta = [
    state.subject ? `Mata Pelajaran: ${state.subject}` : "",
    state.grade ? `Jenjang: ${state.grade}` : "",
    state.schoolYear ? `Tahun Pelajaran: ${state.schoolYear}` : ""
  ].filter(Boolean);

  elements.printMeta.textContent = meta.join(" | ");
}

function renderSummary() {
  const chips = [
    state.subject || "Mata pelajaran belum diisi",
    state.grade,
    `${state.rows.length} TP`,
    state.includeIndicators ? "Dengan indikator & KKTP" : "Tanpa indikator & KKTP"
  ];

  elements.summaryChips.innerHTML = chips
    .map((chip) => `<span class="tool-chip">${escapeHtml(chip)}</span>`)
    .join("");
}

function renderTable() {
  elements.tableHeaderRow.innerHTML = `
    <th>Kode</th>
    <th>Tujuan Pembelajaran</th>
    ${state.includeIndicators ? "<th>Indikator</th><th>Kriteria (KKTP)</th>" : ""}
    <th>Sem</th>
    <th>JP</th>
    <th class="no-print">Aksi</th>
  `;

  elements.tableBody.innerHTML = state.rows
    .map((row) => {
      return `
        <tr>
          <td>
            <input class="tp-table__input no-print" data-id="${row.id}" data-field="code" value="${escapeHtml(row.code)}">
            <div class="tp-table__print-value print-only">${escapeHtml(row.code)}</div>
          </td>
          <td>
            <textarea class="tp-table__textarea no-print" data-id="${row.id}" data-field="objective">${escapeHtml(row.objective)}</textarea>
            <div class="tp-table__print-value tp-table__print-value--multiline print-only">${escapeHtml(row.objective)}</div>
          </td>
          ${state.includeIndicators ? `
            <td>
              <textarea class="tp-table__textarea tp-table__textarea--small no-print" data-id="${row.id}" data-field="indicator">${escapeHtml(row.indicator)}</textarea>
              <div class="tp-table__print-value tp-table__print-value--multiline print-only">${escapeHtml(row.indicator)}</div>
            </td>
            <td>
              <textarea class="tp-table__textarea tp-table__textarea--small no-print" data-id="${row.id}" data-field="criteria">${escapeHtml(row.criteria)}</textarea>
              <div class="tp-table__print-value tp-table__print-value--multiline print-only">${escapeHtml(row.criteria)}</div>
            </td>
          ` : ""}
          <td>
            <input class="tp-table__input tp-table__input--small no-print" data-id="${row.id}" data-field="semester" type="number" min="1" max="2" value="${escapeHtml(row.semester)}">
            <div class="tp-table__print-value print-only">${escapeHtml(row.semester)}</div>
          </td>
          <td>
            <input class="tp-table__input tp-table__input--small no-print" data-id="${row.id}" data-field="allocation" value="${escapeHtml(row.allocation)}">
            <div class="tp-table__print-value print-only">${escapeHtml(row.allocation)}</div>
          </td>
          <td class="no-print">
            <button class="tp-table__delete" data-action="delete-row" data-id="${row.id}" type="button">Hapus</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderVisual() {
  const bySemester = [1, 2].map((semester) => ({
    semester,
    rows: state.rows.filter((row) => Number(row.semester) === semester)
  }));

  elements.visualView.innerHTML = bySemester
    .map((group) => {
      const items = group.rows.length
        ? group.rows.map((row, index) => `
            <article class="atp-item">
              <div class="atp-item__badge">${index + 1}</div>
              <div class="atp-item__body">
                <div class="atp-item__meta">
                  <span>${escapeHtml(row.code)}</span>
                  <span>${escapeHtml(row.allocation)}</span>
                </div>
                <p>${escapeHtml(row.objective)}</p>
              </div>
            </article>
          `).join("")
        : `<div class="atp-empty">Belum ada TP untuk semester ${group.semester}.</div>`;

      return `
        <section class="atp-column">
          <h3>Semester ${group.semester}</h3>
          <div class="atp-column__list">${items}</div>
        </section>
      `;
    })
    .join("");
}

function renderResults() {
  const hasRows = state.rows.length > 0;
  elements.resultSection.classList.toggle("is-hidden", !hasRows);
  if (!hasRows) {
    return;
  }
  syncPrintMeta();
  renderSummary();
  renderTable();
  renderVisual();
  switchTab(state.currentTab);
}

function switchTab(tab) {
  state.currentTab = tab === "visual" ? "visual" : "table";
  const isTable = state.currentTab === "table";
  elements.tableView.classList.toggle("is-hidden", !isTable);
  elements.visualView.classList.toggle("is-hidden", isTable);
  elements.tableTabButton.classList.toggle("is-active", isTable);
  elements.visualTabButton.classList.toggle("is-active", !isTable);
  saveDraft();
}

function generateTpAtp() {
  readForm();
  if (!state.cp) {
    window.alert("Masukkan teks CP terlebih dahulu.");
    return;
  }

  const ideas = splitCpToIdeas(state.cp);
  if (!ideas.length) {
    window.alert("Teks CP belum cukup jelas untuk diolah. Tambahkan uraian CP yang lebih lengkap.");
    return;
  }

  state.rows = Array.from({ length: state.tpCount }, (_, index) => {
    const source = ideas[index % ideas.length];
    return makeRow(index, source);
  });

  renderResults();
  saveDraft();
}

function resetTool() {
  state.subject = "";
  state.grade = "Fase A (Kelas 1-2 SDLB)";
  state.schoolYear = "2026/2027";
  state.tpCount = 4;
  state.includeIndicators = true;
  state.cp = "";
  state.rows = [];
  state.currentTab = "table";
  writeForm();
  renderResults();
  localStorage.removeItem(STORAGE_KEY);
}

function updateRow(id, field, value) {
  const row = state.rows.find((item) => item.id === id);
  if (!row) {
    return;
  }

  if (field === "semester") {
    row[field] = clamp(Number(value) || 1, 1, 2);
  } else {
    row[field] = value;
  }

  renderSummary();
  renderVisual();
  saveDraft();
}

function deleteRow(id) {
  state.rows = state.rows.filter((row) => row.id !== id);
  renderResults();
  saveDraft();
}

function addRow() {
  const nextIndex = state.rows.length;
  state.rows.push({
    id: `tp-${Date.now()}-${nextIndex}`,
    code: `TP.${nextIndex + 1}`,
    objective: "Tujuan pembelajaran baru.",
    indicator: state.includeIndicators ? "Peserta didik menunjukkan kemampuan yang diharapkan." : "",
    criteria: state.includeIndicators ? buildCriteria() : "",
    semester: nextIndex < Math.ceil((nextIndex + 1) / 2) ? 1 : 2,
    allocation: "2 JP"
  });
  renderResults();
  saveDraft();
}

function exportToWord() {
  if (!state.rows.length) {
    return;
  }

  const rowsHtml = state.rows.map((row) => `
    <tr>
      <td>${escapeHtml(row.code)}</td>
      <td>${escapeHtml(row.objective)}</td>
      ${state.includeIndicators ? `<td>${escapeHtml(row.indicator)}</td><td>${escapeHtml(row.criteria)}</td>` : ""}
      <td>${escapeHtml(row.semester)}</td>
      <td>${escapeHtml(row.allocation)}</td>
    </tr>
  `).join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>TP ATP</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 11pt; }
          h1 { text-align: center; font-size: 15pt; margin-bottom: 8px; }
          .meta { margin-bottom: 12px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #222; padding: 8px; vertical-align: top; }
          th { background: #f1f5f9; }
        </style>
      </head>
      <body>
        <h1>TUJUAN PEMBELAJARAN DAN ALUR TUJUAN PEMBELAJARAN</h1>
        <div class="meta">
          <p><strong>Mata Pelajaran:</strong> ${escapeHtml(state.subject || "-")}</p>
          <p><strong>Fase / Jenjang:</strong> ${escapeHtml(state.grade)}</p>
          <p><strong>Tahun Pelajaran:</strong> ${escapeHtml(state.schoolYear || "-")}</p>
          <p><strong>Capaian Pembelajaran:</strong> ${escapeHtml(state.cp || "-")}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Tujuan Pembelajaran</th>
              ${state.includeIndicators ? "<th>Indikator</th><th>Kriteria (KKTP)</th>" : ""}
              <th>Sem</th>
              <th>JP</th>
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
  link.download = `tp-atp-${toFileSlug(state.subject || state.grade)}.doc`;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  elements.subjectInput.addEventListener("input", () => {
    readForm();
    saveDraft();
    syncPrintMeta();
  });
  elements.gradeLevelInput.addEventListener("change", () => {
    readForm();
    saveDraft();
    syncPrintMeta();
    renderSummary();
  });
  elements.schoolYearInput.addEventListener("input", () => {
    readForm();
    saveDraft();
    syncPrintMeta();
  });
  elements.tpCountInput.addEventListener("input", () => {
    readForm();
    saveDraft();
  });
  elements.cpInput.addEventListener("input", () => {
    readForm();
    saveDraft();
  });
  elements.includeIndicatorsInput.addEventListener("change", () => {
    readForm();
    state.rows = state.rows.map((row) => ({
      ...row,
      indicator: state.includeIndicators ? row.indicator || buildIndicator(row.objective) : "",
      criteria: state.includeIndicators ? row.criteria || buildCriteria() : ""
    }));
    renderResults();
    saveDraft();
  });

  elements.generateButton.addEventListener("click", generateTpAtp);
  elements.resetButton.addEventListener("click", resetTool);
  elements.addRowButton.addEventListener("click", addRow);
  elements.printButton.addEventListener("click", () => window.print());
  elements.exportWordButton.addEventListener("click", exportToWord);
  elements.tableTabButton.addEventListener("click", () => switchTab("table"));
  elements.visualTabButton.addEventListener("click", () => switchTab("visual"));

  elements.tableBody.addEventListener("input", (event) => {
    const target = event.target;
    const id = target.dataset.id;
    const field = target.dataset.field;
    if (!id || !field) {
      return;
    }
    updateRow(id, field, target.value);
  });

  elements.tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='delete-row']");
    if (!button) {
      return;
    }
    deleteRow(button.dataset.id);
  });
}

loadDraft();
writeForm();
bindEvents();
renderResults();
syncPrintMeta();
