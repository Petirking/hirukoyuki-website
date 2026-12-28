const translations = {
  ms: {
    "nav.organisation": "Organisasi",
    "nav.divisions": "Bahagian",
    "nav.work": "Karya",
    "nav.careers": "Kerjaya",
    "nav.contact": "Hubungi",
    "hero.kicker": "Organisasi bebas / Malaysia",
    "hero.title": "Membina kerja berguna merentasi pendidikan dan perkhidmatan digital.",
    "hero.summary": "Hiruko Yuki Corp menyatukan pembelajaran, sokongan pelanggan dan merchandise dalam satu organisasi yang jelas dan teratur.",
    "hero.divisions": "Teroka bahagian",
    "hero.contact": "Hubungi pasukan <span>→</span>",
    "panel.label": "Profil organisasi",
    "panel.education": "Pendidikan",
    "panel.educationText": "Pembelajaran dan perkembangan",
    "panel.services": "Perkhidmatan Dalam Talian",
    "panel.servicesText": "Sokongan digital dan pelanggan",
    "panel.merch": "Merchandise",
    "panel.merchText": "Produk tersuai dan bermakna",
    "panel.status": "Pembangunan pasukan sedang berjalan",
    "principles.one": "Berpusatkan manusia",
    "principles.two": "Komunikasi jelas",
    "principles.three": "Hasil praktikal",
    "organisation.kicker": "Organisasi",
    "organisation.title": "Satu organisasi, dengan bidang kerja yang jelas.",
    "organisation.lead": "Hiruko Yuki Corp dibangunkan sebagai organisasi praktikal dan berpusatkan manusia, bukan kumpulan aktiviti yang tidak berkaitan.",
    "organisation.body": "Keutamaan kami kini ialah membina pendidikan dan perkhidmatan digital dengan baik, diikuti merchandise dan kolaborasi baharu seiring pertumbuhan pasukan.",
    "divisions.kicker": "Bidang kerja",
    "divisions.title": "Bahagian kami",
    "divisions.education": "Pendidikan",
    "divisions.educationText": "Sokongan pembelajaran dan sumber pendidikan",
    "divisions.educationBody": "Peluang pembelajaran yang jelas dan mudah diikuti untuk individu serta kumpulan.",
    "divisions.services": "Perkhidmatan Dalam Talian",
    "divisions.servicesText": "Sokongan digital dan pelanggan",
    "divisions.servicesBody": "Bantuan dalam talian dan sokongan pelanggan yang praktikal, teliti serta mudah difahami.",
    "divisions.merch": "Merchandise",
    "divisions.merchText": "Produk berguna dan tersuai",
    "divisions.merchBody": "Merchandise yang difikirkan secara teliti untuk organisasi, komuniti dan acara.",
    "work.kicker": "Arah semasa",
    "work.title": "Karya dalam perhatian",
    "work.education": "Pendidikan",
    "work.educationTitle": "Sumber pembelajaran tersusun",
    "work.services": "Perkhidmatan Dalam Talian",
    "work.servicesTitle": "Sokongan pelanggan yang jelas",
    "work.merch": "Merchandise",
    "work.merchTitle": "Identiti melalui objek",
    "updates.kicker": "Kemas kini terkini",
    "updates.first": "Hiruko Yuki Corp memulakan bab organisasi baharu.",
    "updates.firstText": "Organisasi sedang membina pendidikan dan perkhidmatan dalam talian di bawah satu identiti yang jelas.",
    "updates.second": "Kemaskini pasukan dan bahagian sedang dibangunkan.",
    "updates.secondText": "Maklumat pengambilan dan operasi akan diterbitkan selepas pasukan disahkan.",
    "careers.kicker": "Kerjaya / Kolaborasi",
    "careers.title": "Bantu membina organisasi.",
    "careers.body": "Kami terbuka kepada individu yang mempunyai pertimbangan baik, rasa ingin tahu dan komitmen dalam pembangunan, pendidikan, operasi serta sokongan pelanggan.",
    "careers.button": "Perkenalkan diri",
    "contact.kicker": "Pertanyaan",
    "contact.title": "Mulakan perbualan.",
    "contact.body": "Pilih topik dan berikan penerangan ringkas tentang keperluan anda.",
    "form.topic": "Topik",
    "form.general": "Pertanyaan umum",
    "form.education": "Pendidikan",
    "form.services": "Perkhidmatan dalam talian",
    "form.merch": "Merchandise",
    "form.careers": "Kerjaya",
    "form.name": "Nama",
    "form.email": "Emel",
    "form.message": "Mesej",
    "form.submit": "Hantar pertanyaan",
    "footer.summary": "Pendidikan / Perkhidmatan Digital / Merchandise",
    "footer.contact": "Hubungi",
    "footer.privacy": "Privasi",
    "footer.terms": "Terma",
    "footer.rights": "Hak cipta terpelihara."
  }
};

const languageButton = document.querySelector(".language-button");
let currentLanguage = "en";

document.querySelectorAll("[data-i18n]").forEach((element) => {
  element.dataset.original = element.innerHTML;
});

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "ms" ? "ms" : "en";
  languageButton.textContent = language === "ms" ? "EN" : "BM";
  languageButton.setAttribute("aria-label", language === "ms" ? "Switch to English" : "Switch to Bahasa Melayu");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (language === "ms" && translations.ms[key]) {
      element.innerHTML = translations.ms[key];
    } else if (language === "en") {
      element.innerHTML = element.dataset.original;
    }
  });
  localStorage.setItem("hyc-language", language);
}

languageButton.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "ms" : "en"));

if (localStorage.getItem("hyc-language") === "ms") applyLanguage("ms");

const menuButton = document.querySelector(".menu-button");
const navMenu = document.querySelector(".nav-menu");
menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  navMenu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});
navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.classList.remove("open");
  navMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  status.textContent = currentLanguage === "ms"
    ? "Maklumat pertanyaan telah direkodkan dalam pratonton ini."
    : "Your enquiry has been captured in this preview.";
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
