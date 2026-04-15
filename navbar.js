document.addEventListener("DOMContentLoaded", () => {
  const shell = document.querySelector(".page-shell");
  if (!shell) {
    return;
  }

  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const mainServices = [
    { label: "Presensi", href: "presensi.html", matches: ["presensi.html"] },
    { label: "TP ATP", href: "tp-atp.html", matches: ["tp-atp.html"] },
    { label: "Modul Ajar", href: "modul-ajar.html", matches: ["modul-ajar.html"] },
    { label: "Jurnal Mengajar", href: "jurnal-mengajar.html", matches: ["jurnal-mengajar.html"] },
    { label: "Bank Soal", href: "bank-soal.html", matches: ["bank-soal.html"] },
    { label: "Program Semester", href: "program-semester.html", matches: ["program-semester.html"] },
    { label: "Program Tahunan", href: "program-tahunan.html", matches: ["program-tahunan.html"] }
  ];
  const supportServices = [
    { label: "Deteksi Dini Autisme", href: "deteksi-dini-autisme.html", matches: ["deteksi-dini-autisme.html"] },
    { label: "LKPD", href: "lkpd.html", matches: ["lkpd.html"] },
    { label: "Catatan Anekdot", href: "catatan-anekdot.html", matches: ["catatan-anekdot.html"] },
    { label: "Jadwal Pelajaran", href: "jadwal-pelajaran.html", matches: ["jadwal-pelajaran.html"] },
    { label: "Minat Bakat", href: "akses-minat-bakat.html", matches: ["akses-minat-bakat.html"] },
    { label: "Gaya Belajar", href: "akses-gaya-belajar.html", matches: ["akses-gaya-belajar.html"] },
    { label: "Kecerdasan Majemuk", href: "akses-kecerdasan-majemuk.html", matches: ["akses-kecerdasan-majemuk.html"] },
    { label: "Tipe Kepribadian", href: "akses-tipe-kepribadian.html", matches: ["akses-tipe-kepribadian.html"] }
  ];
  const dropdowns = [
    { label: "Layanan Utama", items: mainServices },
    { label: "Layanan Pendukung", items: supportServices }
  ];
  const simpleLinks = [
    { label: "Beranda", href: "index.html", matches: ["index.html"] }
  ];

  const navbar = document.createElement("div");
  navbar.className = "site-navbar no-print";
  navbar.dataset.open = "false";

  const simpleLinksHtml = simpleLinks.map((item) => {
    const isActive = item.matches.includes(currentPath);
    return `<a class="site-navbar__link ${isActive ? "site-navbar__link--active" : ""}" href="${item.href}">${item.label}</a>`;
  }).join("");
  const dropdownsHtml = dropdowns.map((group) => {
    const isActive = group.items.some((item) => item.matches.includes(currentPath));
    const items = group.items.map((item) => {
      const childActive = item.matches.includes(currentPath);
      return `<a class="site-navbar__dropdown-link ${childActive ? "site-navbar__dropdown-link--active" : ""}" href="${item.href}">${item.label}</a>`;
    }).join("");

    return `
      <div class="site-navbar__dropdown ${isActive ? "site-navbar__dropdown--active" : ""}">
        <button class="site-navbar__dropdown-toggle" type="button" aria-expanded="false">
          <span>${group.label}</span>
          <span class="site-navbar__dropdown-caret" aria-hidden="true"></span>
        </button>
        <div class="site-navbar__dropdown-menu">
          ${items}
        </div>
      </div>
    `;
  }).join("");

  navbar.innerHTML = `
    <div class="site-navbar__inner">
      <a class="site-navbar__brand" href="index.html" aria-label="Ruang Guru SLB">
        <span class="site-navbar__logo" aria-hidden="true"><span class="site-navbar__logo-r">R</span><span class="site-navbar__logo-g">G</span></span>
        <span class="site-navbar__brand-copy">
          <strong><span class="brand-accent">Ruang</span> Guru SLB</strong>
          <span>Portal Guru Luar Biasa</span>
        </span>
      </a>
      <button class="site-navbar__toggle" type="button" aria-expanded="false" aria-label="Buka menu navigasi">
        <span class="site-navbar__toggle-line"></span>
        <span class="site-navbar__toggle-line"></span>
        <span class="site-navbar__toggle-line"></span>
      </button>
      <div class="site-navbar__nav">
        <nav class="site-navbar__links" aria-label="Navigasi utama">
          ${simpleLinksHtml}
          ${dropdownsHtml}
          <a class="site-navbar__link ${currentPath === "link-penting.html" ? "site-navbar__link--active" : ""}" href="link-penting.html">Link Penting</a>
        </nav>
      </div>
    </div>
  `;

  document.body.classList.add("has-navbar");
  document.body.insertBefore(navbar, shell);

  const toggle = navbar.querySelector(".site-navbar__toggle");
  const closeNavbar = () => {
    navbar.dataset.open = "false";
    toggle.setAttribute("aria-expanded", "false");
    navbar.querySelectorAll(".site-navbar__dropdown").forEach((dropdown) => {
      dropdown.dataset.open = "false";
      dropdown.querySelector(".site-navbar__dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  };

  toggle.addEventListener("click", () => {
    const nextState = navbar.dataset.open !== "true";
    navbar.dataset.open = nextState ? "true" : "false";
    toggle.setAttribute("aria-expanded", nextState ? "true" : "false");
  });

  navbar.querySelectorAll(".site-navbar__dropdown-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const dropdown = button.closest(".site-navbar__dropdown");
      if (!dropdown) {
        return;
      }

      const willOpen = dropdown.dataset.open !== "true";
      navbar.querySelectorAll(".site-navbar__dropdown").forEach((item) => {
        item.dataset.open = "false";
        item.querySelector(".site-navbar__dropdown-toggle")?.setAttribute("aria-expanded", "false");
      });

      dropdown.dataset.open = willOpen ? "true" : "false";
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavbar);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) {
      closeNavbar();
    }
  });
});
