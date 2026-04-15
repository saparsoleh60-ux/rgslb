const STORAGE_KEY = "ruang-guru-slb-catatan-anekdot";

function createTodayValue() {
  return new Date().toISOString().slice(0, 10);
}

function createDefaultForm() {
  return {
    date: createTodayValue(),
    student: "",
    className: "",
    observer: "",
    location: "",
    category: "Perilaku Positif",
    priority: "Rendah",
    tag: "",
    title: "",
    observation: "",
    trigger: "",
    response: "",
    strength: "",
    followUp: ""
  };
}

const state = {
  form: createDefaultForm(),
  filters: {
    search: "",
    category: "",
    priority: "",
    className: ""
  },
  entries: [],
  editingId: null
};

const elements = {
  dateInput: document.querySelector("#dateInput"),
  studentInput: document.querySelector("#studentInput"),
  classInput: document.querySelector("#classInput"),
  observerInput: document.querySelector("#observerInput"),
  locationInput: document.querySelector("#locationInput"),
  categoryInput: document.querySelector("#categoryInput"),
  priorityInput: document.querySelector("#priorityInput"),
  tagInput: document.querySelector("#tagInput"),
  titleInput: document.querySelector("#titleInput"),
  observationInput: document.querySelector("#observationInput"),
  triggerInput: document.querySelector("#triggerInput"),
  responseInput: document.querySelector("#responseInput"),
  strengthInput: document.querySelector("#strengthInput"),
  followUpInput: document.querySelector("#followUpInput"),
  sampleButton: document.querySelector("#sampleButton"),
  resetButton: document.querySelector("#resetButton"),
  saveButton: document.querySelector("#saveButton"),
  formStatus: document.querySelector("#formStatus"),
  searchInput: document.querySelector("#searchInput"),
  filterCategoryInput: document.querySelector("#filterCategoryInput"),
  filterPriorityInput: document.querySelector("#filterPriorityInput"),
  filterClassInput: document.querySelector("#filterClassInput"),
  summaryGrid: document.querySelector("#summaryGrid"),
  previewPanel: document.querySelector("#previewPanel"),
  entryList: document.querySelector("#entryList"),
  printMeta: document.querySelector("#printMeta"),
  printButton: document.querySelector("#printButton"),
  exportCsvButton: document.querySelector("#exportCsvButton"),
  exportWordButton: document.querySelector("#exportWordButton")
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
  return String(text || "catatan-anekdot")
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

function getPriorityTone(priority) {
  if (priority === "Tinggi") {
    return "high";
  }
  if (priority === "Sedang") {
    return "medium";
  }
  return "low";
}

function syncForm() {
  elements.dateInput.value = state.form.date;
  elements.studentInput.value = state.form.student;
  elements.classInput.value = state.form.className;
  elements.observerInput.value = state.form.observer;
  elements.locationInput.value = state.form.location;
  elements.categoryInput.value = state.form.category;
  elements.priorityInput.value = state.form.priority;
  elements.tagInput.value = state.form.tag;
  elements.titleInput.value = state.form.title;
  elements.observationInput.value = state.form.observation;
  elements.triggerInput.value = state.form.trigger;
  elements.responseInput.value = state.form.response;
  elements.strengthInput.value = state.form.strength;
  elements.followUpInput.value = state.form.followUp;
}

function syncFilters() {
  elements.searchInput.value = state.filters.search;
  elements.filterCategoryInput.value = state.filters.category;
  elements.filterPriorityInput.value = state.filters.priority;
  elements.filterClassInput.value = state.filters.className;
}

function readForm() {
  state.form.date = elements.dateInput.value || createTodayValue();
  state.form.student = elements.studentInput.value.trim();
  state.form.className = elements.classInput.value.trim();
  state.form.observer = elements.observerInput.value.trim();
  state.form.location = elements.locationInput.value.trim();
  state.form.category = elements.categoryInput.value;
  state.form.priority = elements.priorityInput.value;
  state.form.tag = elements.tagInput.value.trim();
  state.form.title = elements.titleInput.value.trim();
  state.form.observation = elements.observationInput.value.trim();
  state.form.trigger = elements.triggerInput.value.trim();
  state.form.response = elements.responseInput.value.trim();
  state.form.strength = elements.strengthInput.value.trim();
  state.form.followUp = elements.followUpInput.value.trim();
}

function readFilters() {
  state.filters.search = elements.searchInput.value.trim().toLowerCase();
  state.filters.category = elements.filterCategoryInput.value;
  state.filters.priority = elements.filterPriorityInput.value;
  state.filters.className = elements.filterClassInput.value.trim().toLowerCase();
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
    state.form = { ...createDefaultForm(), ...(stored.form || {}) };
    state.filters = {
      search: "",
      category: "",
      priority: "",
      className: "",
      ...(stored.filters || {})
    };
    state.entries = Array.isArray(stored.entries) ? stored.entries : [];
    state.editingId = stored.editingId || null;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function getFilteredEntries() {
  return state.entries.filter((entry) => {
    const haystack = [
      entry.student,
      entry.className,
      entry.title,
      entry.category,
      entry.tag,
      entry.observation
    ].join(" ").toLowerCase();

    if (state.filters.search && !haystack.includes(state.filters.search)) {
      return false;
    }

    if (state.filters.category && entry.category !== state.filters.category) {
      return false;
    }

    if (state.filters.priority && entry.priority !== state.filters.priority) {
      return false;
    }

    if (state.filters.className && !String(entry.className || "").toLowerCase().includes(state.filters.className)) {
      return false;
    }

    return true;
  });
}

function createEntryFromForm() {
  return {
    id: state.editingId || `anecdote-${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...state.form
  };
}

function validateForm() {
  if (!state.form.student || !state.form.className || !state.form.title || !state.form.observation) {
    elements.formStatus.textContent = "Lengkapi nama peserta didik, kelas, judul catatan, dan observasi objektif terlebih dahulu.";
    return false;
  }

  return true;
}

function clearForm() {
  state.form = createDefaultForm();
  state.editingId = null;
  syncForm();
  renderPreview();
  saveDraft();
  updateStatus();
}

function updateStatus(message) {
  if (message) {
    elements.formStatus.textContent = message;
    return;
  }

  elements.formStatus.textContent = state.editingId
    ? "Mode edit aktif. Simpan catatan untuk memperbarui data."
    : "Siap menambahkan catatan anekdot baru.";
}

function saveEntry() {
  readForm();
  if (!validateForm()) {
    return;
  }

  const entry = createEntryFromForm();
  const existingIndex = state.entries.findIndex((item) => item.id === entry.id);

  if (existingIndex >= 0) {
    state.entries[existingIndex] = entry;
    updateStatus("Catatan berhasil diperbarui.");
  } else {
    state.entries.unshift(entry);
    updateStatus("Catatan baru berhasil disimpan.");
  }

  state.editingId = null;
  state.form = createDefaultForm();
  syncForm();
  renderAll();
}

function fillSample() {
  state.form = {
    date: createTodayValue(),
    student: "Ananda Fikri",
    className: "Kelas 4 SDLB",
    observer: "Ibu Sari, S.Pd.",
    location: "Kelas saat kegiatan literasi",
    category: "Perilaku Positif",
    priority: "Sedang",
    tag: "literasi, fokus, visual",
    title: "Menyelesaikan bacaan pendek dengan dukungan visual",
    observation: "Peserta didik duduk tenang selama kurang lebih 12 menit, memperhatikan kartu kata, lalu menyebutkan tiga kata kunci secara benar setelah ditunjuk guru.",
    trigger: "Kegiatan diawali dengan apersepsi menggunakan gambar dan kartu kata berukuran besar.",
    response: "Guru memberi penguatan verbal, mengulang instruksi singkat, dan menunjuk kartu satu per satu.",
    strength: "Mampu mempertahankan perhatian lebih lama ketika media visual digunakan secara bertahap.",
    followUp: "Gunakan strategi visual yang sama pada kegiatan membaca berikutnya dan informasikan perkembangan ini kepada orang tua."
  };
  state.editingId = null;
  syncForm();
  renderPreview();
  updateStatus("Contoh catatan sudah dimuat. Silakan sesuaikan sebelum disimpan.");
  saveDraft();
}

function editEntry(id) {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.editingId = id;
  state.form = { ...createDefaultForm(), ...entry };
  syncForm();
  renderPreview();
  updateStatus();
  saveDraft();
}

function deleteEntry(id) {
  state.entries = state.entries.filter((item) => item.id !== id);
  if (state.editingId === id) {
    state.editingId = null;
    state.form = createDefaultForm();
    syncForm();
  }
  renderAll();
  updateStatus("Catatan berhasil dihapus.");
}

function renderSummary() {
  const filtered = getFilteredEntries();
  const highPriority = filtered.filter((item) => item.priority === "Tinggi").length;
  const positiveNotes = filtered.filter((item) => item.category === "Perilaku Positif").length;
  const classCount = new Set(filtered.map((item) => item.className).filter(Boolean)).size;

  elements.summaryGrid.innerHTML = `
    <article class="anecdote-summary-card">
      <strong>${filtered.length}</strong>
      <span>Catatan tampil</span>
    </article>
    <article class="anecdote-summary-card">
      <strong>${highPriority}</strong>
      <span>Prioritas tinggi</span>
    </article>
    <article class="anecdote-summary-card">
      <strong>${positiveNotes}</strong>
      <span>Perilaku positif</span>
    </article>
    <article class="anecdote-summary-card">
      <strong>${classCount}</strong>
      <span>Kelas terlibat</span>
    </article>
  `;
}

function renderPreview() {
  readForm();
  const meta = [
    state.form.student || "Peserta didik",
    state.form.className || "Kelas",
    state.form.observer ? `Observer: ${state.form.observer}` : "",
    state.form.date ? formatDate(state.form.date) : ""
  ].filter(Boolean).join(" | ");

  elements.printMeta.textContent = meta;

  elements.previewPanel.innerHTML = `
    <section class="anecdote-preview">
      <header class="anecdote-preview__header">
        <div>
          <span class="prompt-panel__eyebrow">Preview</span>
          <h2>${escapeHtml(state.form.title || "Judul catatan anekdot")}</h2>
          <p>${escapeHtml(state.form.student || "Nama peserta didik belum diisi.")}</p>
        </div>
        <div class="anecdote-preview__chips">
          <span class="anecdote-chip">${escapeHtml(state.form.category)}</span>
          <span class="anecdote-chip anecdote-chip--${getPriorityTone(state.form.priority)}">${escapeHtml(state.form.priority)}</span>
        </div>
      </header>

      <div class="anecdote-meta-grid">
        <article><strong>Tanggal</strong><span>${escapeHtml(formatDate(state.form.date))}</span></article>
        <article><strong>Kelas</strong><span>${escapeHtml(state.form.className || "-")}</span></article>
        <article><strong>Observer</strong><span>${escapeHtml(state.form.observer || "-")}</span></article>
        <article><strong>Lokasi</strong><span>${escapeHtml(state.form.location || "-")}</span></article>
      </div>

      <section class="anecdote-preview-section">
        <h3>Observasi Objektif</h3>
        <p>${escapeHtml(state.form.observation || "Tuliskan deskripsi perilaku atau kejadian yang diamati.")}</p>
      </section>

      <section class="anecdote-preview-section">
        <h3>Pemicu / Konteks</h3>
        <p>${escapeHtml(state.form.trigger || "Belum diisi.")}</p>
      </section>

      <section class="anecdote-preview-section">
        <h3>Respon Guru / Pendamping</h3>
        <p>${escapeHtml(state.form.response || "Belum diisi.")}</p>
      </section>

      <section class="anecdote-preview-section">
        <h3>Kekuatan yang Terlihat</h3>
        <p>${escapeHtml(state.form.strength || "Belum diisi.")}</p>
      </section>

      <section class="anecdote-preview-section">
        <h3>Tindak Lanjut</h3>
        <p>${escapeHtml(state.form.followUp || "Belum diisi.")}</p>
      </section>

      <div class="anecdote-inline-note">
        <strong>Tag:</strong> ${escapeHtml(state.form.tag || "-")}
      </div>
    </section>
  `;
}

function renderEntries() {
  const filtered = getFilteredEntries();

  if (!filtered.length) {
    elements.entryList.innerHTML = `
      <div class="anecdote-empty-state">
        <strong>Belum ada catatan yang cocok.</strong>
        <span>Simpan catatan pertama atau ubah filter pencarian agar daftar muncul di sini.</span>
      </div>
    `;
    return;
  }

  elements.entryList.innerHTML = filtered.map((entry) => `
    <article class="anecdote-entry-card">
      <div class="anecdote-entry-card__top">
        <div>
          <h3>${escapeHtml(entry.title)}</h3>
          <p>${escapeHtml(entry.student)} - ${escapeHtml(entry.className || "-")}</p>
        </div>
        <div class="anecdote-entry-card__chips">
          <span class="anecdote-chip">${escapeHtml(entry.category)}</span>
          <span class="anecdote-chip anecdote-chip--${getPriorityTone(entry.priority)}">${escapeHtml(entry.priority)}</span>
        </div>
      </div>
      <p>${escapeHtml(entry.observation)}</p>
      <div class="anecdote-entry-card__meta">
        <span>${escapeHtml(formatDate(entry.date))}</span>
        <span>${escapeHtml(entry.location || "Lokasi belum diisi")}</span>
        <span>${escapeHtml(entry.tag || "Tanpa tag")}</span>
      </div>
      <div class="anecdote-entry-card__actions no-print">
        <button class="workspace-button workspace-button--ghost" type="button" data-action="edit" data-id="${entry.id}">Edit</button>
        <button class="workspace-button workspace-button--ghost" type="button" data-action="delete" data-id="${entry.id}">Hapus</button>
      </div>
    </article>
  `).join("");
}

function buildExportRows() {
  const filtered = getFilteredEntries();
  const header = [
    "Tanggal",
    "Nama Peserta Didik",
    "Kelas",
    "Observer",
    "Kategori",
    "Prioritas",
    "Judul",
    "Observasi",
    "Pemicu",
    "Respon Guru",
    "Kekuatan",
    "Tindak Lanjut",
    "Tag"
  ];

  const rows = filtered.map((entry) => [
    formatDate(entry.date),
    entry.student,
    entry.className,
    entry.observer,
    entry.category,
    entry.priority,
    entry.title,
    entry.observation,
    entry.trigger,
    entry.response,
    entry.strength,
    entry.followUp,
    entry.tag
  ]);

  return [header, ...rows];
}

function exportCsv() {
  const rows = buildExportRows();
  const csv = rows
    .map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toFileSlug(`catatan-anekdot-${createTodayValue()}`)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function buildWordDocument() {
  const rows = getFilteredEntries().map((entry) => `
    <tr>
      <td>${escapeHtml(formatDate(entry.date))}</td>
      <td>${escapeHtml(entry.student)}</td>
      <td>${escapeHtml(entry.className)}</td>
      <td>${escapeHtml(entry.category)}</td>
      <td>${escapeHtml(entry.priority)}</td>
      <td>${escapeHtml(entry.title)}</td>
      <td>${escapeHtml(entry.observation)}</td>
      <td>${escapeHtml(entry.followUp || "-")}</td>
    </tr>
  `).join("");

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Catatan Anekdot</title>
        <style>
          body { font-family: Arial, sans-serif; color: #16324f; padding: 20px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #cbd9e6; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #eef5fb; }
        </style>
      </head>
      <body>
        <h1>Catatan Anekdot</h1>
        <p><strong>Jumlah catatan:</strong> ${getFilteredEntries().length}</p>
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Nama Peserta Didik</th>
              <th>Kelas</th>
              <th>Kategori</th>
              <th>Prioritas</th>
              <th>Judul</th>
              <th>Observasi</th>
              <th>Tindak Lanjut</th>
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
  link.download = `${toFileSlug(`catatan-anekdot-${createTodayValue()}`)}.doc`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function renderAll() {
  syncForm();
  syncFilters();
  renderSummary();
  renderPreview();
  renderEntries();
  saveDraft();
}

loadDraft();
syncForm();
renderAll();
updateStatus();

[
  elements.dateInput,
  elements.studentInput,
  elements.classInput,
  elements.observerInput,
  elements.locationInput,
  elements.categoryInput,
  elements.priorityInput,
  elements.tagInput,
  elements.titleInput,
  elements.observationInput,
  elements.triggerInput,
  elements.responseInput,
  elements.strengthInput,
  elements.followUpInput
].forEach((element) => {
  element.addEventListener(element.tagName === "SELECT" ? "change" : "input", () => {
    readForm();
    renderPreview();
    saveDraft();
  });
});

[
  elements.searchInput,
  elements.filterCategoryInput,
  elements.filterPriorityInput,
  elements.filterClassInput
].forEach((element) => {
  element.addEventListener(element.tagName === "SELECT" ? "change" : "input", () => {
    readFilters();
    renderSummary();
    renderEntries();
    saveDraft();
  });
});

elements.sampleButton.addEventListener("click", fillSample);
elements.resetButton.addEventListener("click", () => {
  clearForm();
  updateStatus("Form berhasil direset.");
});
elements.saveButton.addEventListener("click", saveEntry);
elements.printButton.addEventListener("click", () => window.print());
elements.exportCsvButton.addEventListener("click", exportCsv);
elements.exportWordButton.addEventListener("click", exportWord);

elements.entryList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "edit") {
    editEntry(id);
  }
  if (action === "delete") {
    deleteEntry(id);
  }
});
