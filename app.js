const primaryServices = [
  {
    title: "Presensi",
    description: "Presensi murid dan rekap kehadiran.",
    href: "presensi.html",
    iconClass: "fi fi-rr-calendar-check",
    color: "linear-gradient(135deg, #3c9eff, #2563eb)"
  },
  {
    title: "TP_ATP",
    description: "Tujuan pembelajaran dan alur pembelajaran.",
    href: "tp-atp.html",
    iconClass: "fi fi-ts-clipboard-list",
    color: "linear-gradient(135deg, #00b7a8, #0f9b79)"
  },
  {
    title: "Modul_Ajar",
    description: "Modul ajar untuk kegiatan pembelajaran.",
    href: "modul-ajar.html",
    iconClass: "fi fi-ts-book-open-reader",
    color: "linear-gradient(135deg, #7f8cff, #5b59f0)"
  },
  {
    title: "Jurnal_Mengajar",
    description: "Jurnal mengajar dan catatan kegiatan.",
    href: "jurnal-mengajar.html",
    iconClass: "fi fi-rs-file-edit",
    color: "linear-gradient(135deg, #ff8f5c, #f76b45)"
  },
  {
    title: "Bank_Soal",
    description: "Bank soal untuk latihan dan evaluasi.",
    href: "bank-soal.html",
    iconClass: "fi fi-rr-question-square",
    color: "linear-gradient(135deg, #ffb443, #f39200)"
  },
  {
    title: "Program_Semester",
    description: "Program semester dan rencana belajar.",
    href: "program-semester.html",
    iconClass: "fi fi-rs-calendar-lines",
    color: "linear-gradient(135deg, #28c3d4, #1687d9)"
  },
  {
    title: "Program_Tahunan",
    description: "Program tahunan dan target pembelajaran.",
    href: "program-tahunan.html",
    iconClass: "fi fi-ts-books",
    color: "linear-gradient(135deg, #35c76f, #149b4b)"
  },
  {
    title: "Link_Penting",
    description: "Kumpulan tautan penting pendukung.",
    href: "link-penting.html",
    iconClass: "fi fi-br-link-alt",
    color: "linear-gradient(135deg, #ef6fa8, #cf3b7c)"
  }
];

const supportingServices = [
  {
    title: "Deteksi_Dini_Autisme",
    description: "Skrining awal dan catatan indikator autisme.",
    href: "deteksi-dini-autisme.html",
    iconClass: "fi fi-rs-head-side-thinking",
    color: "linear-gradient(135deg, #ff9365, #ff6b4a)"
  },
  {
    title: "LKPD",
    description: "Lembar kerja peserta didik siap pakai.",
    href: "lkpd.html",
    iconClass: "fi fi-rs-document",
    color: "linear-gradient(135deg, #5d8bff, #3157db)"
  },
  {
    title: "Catatan_Anekdot",
    description: "Catatan perilaku dan perkembangan harian.",
    href: "catatan-anekdot.html",
    iconClass: "fi fi-rs-note-sticky",
    color: "linear-gradient(135deg, #36c486, #149f63)"
  },
  {
    title: "Jadwal_Pelajaran",
    description: "Jadwal kelas dan alokasi jam pelajaran.",
    href: "jadwal-pelajaran.html",
    iconClass: "fi fi-rs-calendar-clock",
    color: "linear-gradient(135deg, #21b7d9, #167cc9)"
  },
  {
    title: "Akses_Minat_Bakat",
    description: "Pemetaan minat dan bakat peserta didik.",
    href: "akses-minat-bakat.html",
    iconClass: "fi fi-rs-star",
    color: "linear-gradient(135deg, #ffb347, #ff8a00)"
  },
  {
    title: "Akses_Gaya_Belajar",
    description: "Identifikasi kecenderungan gaya belajar.",
    href: "akses-gaya-belajar.html",
    iconClass: "fi fi-rs-book-alt",
    color: "linear-gradient(135deg, #7a8dff, #4b63f0)"
  },
  {
    title: "Akses_Kecerdasan_Majemuk",
    description: "Pemetaan kecerdasan majemuk siswa.",
    href: "akses-kecerdasan-majemuk.html",
    iconClass: "fi fi-rs-bulb",
    color: "linear-gradient(135deg, #34c98f, #159a69)"
  },
  {
    title: "Akses_Tipe_Kepribadian",
    description: "Profil tipe kepribadian peserta didik.",
    href: "akses-tipe-kepribadian.html",
    iconClass: "fi fi-rs-user",
    color: "linear-gradient(135deg, #ff7ba5, #d94d7c)"
  }
];

const cardGrid = document.querySelector("#cardGrid");
const supportCardGrid = document.querySelector("#supportCardGrid");
const footerNav = document.querySelector("#footerNav");
const template = document.querySelector("#serviceCardTemplate");

function toSlug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatServiceTitle(text) {
  return text
    .replace(/^Akses_/, "")
    .replaceAll("_", " ");
}

function createCard(service) {
  const card = template.content.firstElementChild.cloneNode(true);
  const icon = card.querySelector(".service-card__icon");
  const iconShell = card.querySelector(".service-card__icon-shell");
  const title = card.querySelector("h3");
  const description = card.querySelector("p");
  const action = card.querySelector(".service-card__footer span:first-child");

  const hasRealLink = service.href && service.href !== "#";
  const sectionId = toSlug(service.title);

  card.id = sectionId;
  card.href = service.href || "#";
  card.dataset.ready = hasRealLink ? "true" : "false";

  if (!hasRealLink) {
    card.setAttribute("aria-disabled", "true");
  } else if (/^https?:\/\//.test(service.href)) {
    card.target = "_blank";
    card.rel = "noreferrer noopener";
  } else {
    card.removeAttribute("target");
    card.removeAttribute("rel");
  }

  icon.className = `service-card__icon ${service.iconClass}`;
  iconShell.style.background = service.color;
  title.textContent = formatServiceTitle(service.title);
  description.textContent = service.description;
  action.textContent = hasRealLink && !["Presensi", "Modul_Ajar", "TP_ATP", "Jurnal_Mengajar", "Bank_Soal", "Program_Semester", "Program_Tahunan", "Link_Penting", "Deteksi_Dini_Autisme", "LKPD", "Catatan_Anekdot", "Jadwal_Pelajaran", "Akses_Minat_Bakat", "Akses_Gaya_Belajar", "Akses_Kecerdasan_Majemuk", "Akses_Tipe_Kepribadian"].includes(service.title) ? "Buka layanan" : "";

  return card;
}

function createFooterLink(service) {
  const link = document.createElement("a");
  link.href = `#${toSlug(service.title)}`;
  link.textContent = formatServiceTitle(service.title);
  return link;
}

function renderServices(list, target) {
  list.forEach((service) => {
    target.appendChild(createCard(service));
    if (footerNav) {
      footerNav.appendChild(createFooterLink(service));
    }
  });
}

renderServices(primaryServices, cardGrid);
renderServices(supportingServices, supportCardGrid);

document.addEventListener("click", (event) => {
  const card = event.target.closest(".service-card");

  if (!card || card.dataset.ready === "true") {
    return;
  }

  event.preventDefault();
});
