const educationMalay = {
  "nav.organization": "Organisasi Kami",
  "nav.projects": "Projek",
  "nav.team": "Pasukan Kami",
  "nav.vision": "Visi & Misi",
  "nav.contact": "Hubungi kami",
  "hero.eyebrow": "HIRUKO YUKI CORP • PENDIDIKAN",
  "hero.title": "Pembelajaran dengan tujuan.",
  "hero.lede": "Inisiatif pendidikan kami memberi tumpuan kepada projek bermakna untuk pelajar sekolah menengah dan calon SPM.",
  "hero.button": "Teroka projek kami",
  "status.eyebrow": "Status projek semasa",
  "status.projects": "Projek",
  "status.live": "Sedang berjalan",
  "status.incoming": "Akan dibuka",
  "organization.eyebrow": "Mengenali kami",
  "organization.title": "Organisasi Kami",
  "organization.body": "Halaman ini ialah bahagian Pendidikan Hiruko Yuki Corp. Di sini, anda boleh mengenali projek pembelajaran kami untuk pelajar sekolah menengah dan calon SPM, melihat projek yang sudah bermula atau akan datang, serta mendapatkan maklumat yang disahkan tentang penyertaan dalam Pasukan Pendidikan.",
  "organization.disclaimer": "Kami ialah inisiatif bebas, bukan sekolah atau badan peperiksaan. Butiran projek dan peluang menyertai pasukan akan dikongsi di sini selepas disahkan.",
  "projects.eyebrow": "Status pelancaran projek",
  "projects.title": "Projek Kami",
  "projects.lede": "Dua projek pendidikan: SPM SCOREE 2027 sudah dilancarkan, manakala Keperluan Pasukan Pendidikan dibuka pada 4 Januari 2027.",
  "projects.numberOne": "Projek 01",
  "projects.live": "SEDANG BERJALAN",
  "projects.scoreeBody": "SPM SCOREE 2027 kini sudah dilancarkan untuk menyokong pelajar membuat persediaan bagi SPM 2027.",
  "projects.numberTwo": "Projek 02",
  "projects.opening": "DIBUKA 4 JANUARI 2027",
  "projects.teamTitle": "Keperluan Pasukan Pendidikan",
  "projects.teamBody": "Maklumat tentang keperluan dan cara menyertai Pasukan Pendidikan akan dikongsi apabila projek ini dibuka pada 4 Januari 2027.",
  "team.eyebrow": "Pasukan di sebalik usaha ini",
  "team.title": "Pasukan Kami",
  "team.body": "Nama ahli, jawatan dan tanggungjawab akan ditambah selepas disahkan. Projek keperluan pasukan dijadualkan dibuka pada 4 Januari 2027; buat masa ini, tiada jawatan khusus diumumkan di halaman ini.",
  "team.panelEyebrow": "Maklumat pasukan",
  "team.status": "KEMAS KINI MULAI 4 JAN 2027",
  "team.positionsLabel": "Jawatan",
  "team.positions": "Akan diumumkan",
  "team.requirementsLabel": "Keperluan",
  "team.requirements": "Maklumat tersedia mulai 4 Januari 2027",
  "vision.eyebrow": "Panduan kami",
  "vision.title": "Visi & Misi",
  "vision.label": "Visi Kami",
  "vision.body": "Masa depan di mana pelajar sekolah menengah dan calon SPM dapat mencapai matlamat pembelajaran dengan yakin.",
  "mission.label": "Misi Kami",
  "mission.body": "Membangunkan projek pendidikan yang bertujuan jelas dan sokongan pembelajaran praktikal dengan mengutamakan pelajar.",
  "footer.tagline": "Pendidikan • SPM • Projek berfokuskan pelajar",
  "footer.about": "Tentang Hiruko Yuki Corp",
  "footer.rights": "Hak cipta terpelihara."
};

const languageButton = document.querySelector(".language-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigation = document.querySelector(".nav");
const statusPanel = document.querySelector(".education-status-panel");
const teamPanel = document.querySelector(".education-team-panel");
const translatableElements = document.querySelectorAll("[data-edu-i18n]");
let currentLanguage = localStorage.getItem("hyc-language") === "ms" ? "ms" : "en";

translatableElements.forEach((element) => {
  element.dataset.english = element.textContent;
});

function applyEducationLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "ms" ? "ms" : "en";

  translatableElements.forEach((element) => {
    const key = element.dataset.eduI18n;
    element.textContent = language === "ms" ? educationMalay[key] : element.dataset.english;
  });

  languageButton.textContent = language === "ms" ? "EN" : "BM";
  languageButton.setAttribute("aria-label", language === "ms" ? "Switch to English" : "Switch to Bahasa Melayu");
  navigation.setAttribute("aria-label", language === "ms" ? "Navigasi Pendidikan" : "Education navigation");
  statusPanel.setAttribute("aria-label", language === "ms" ? "Status projek pendidikan semasa" : "Current education project status");
  teamPanel.setAttribute("aria-label", language === "ms" ? "Maklumat Pasukan Pendidikan" : "Education team information");
  document.querySelectorAll(".brand").forEach((brand) => {
    brand.setAttribute("aria-label", language === "ms" ? "Laman utama Hiruko Yuki Corp" : "Hiruko Yuki Corp home");
  });
  menuToggle.setAttribute("aria-label", getMenuLabel(menuToggle.classList.contains("open")));
  localStorage.setItem("hyc-language", language);
}

function getMenuLabel(open) {
  if (currentLanguage === "ms") return open ? "Tutup menu" : "Buka menu";
  return open ? "Close menu" : "Open menu";
}

languageButton.addEventListener("click", () => {
  applyEducationLanguage(currentLanguage === "en" ? "ms" : "en");
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", getMenuLabel(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", getMenuLabel(false));
  });
});

window.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 20);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

applyEducationLanguage(currentLanguage);
