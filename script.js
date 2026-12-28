const translations = {
  ms: {
    "nav.about":"Tentang","nav.platform":"Bahagian","nav.projects":"Karya","nav.careers":"Kerjaya","nav.contact":"Hubungi <span>↗</span>",
    "hero.eyebrow":"Sistem aktif / Organisasi 2026","hero.title":"Membina apa yang seterusnya.",
    "hero.lede":"Pendidikan, perkhidmatan digital dan merchandise — diurus melalui satu organisasi berwawasan.",
    "hero.primary":"Teroka bahagian kami","hero.secondary":"Bercakap dengan pasukan <span>↗</span>",
    "node.education":"Pendidikan","node.services":"Perkhidmatan Digital","node.merch":"Merchandise","panel.footer":"Satu organisasi",
    "index.education":"Pendidikan","index.services":"Perkhidmatan digital","index.merch":"Merchandise","index.status":"Organisasi sedang berkembang",
    "about.label":"Profil organisasi","about.kicker":"Kenapa Hiruko Yuki wujud","about.title":"Organisasi yang dibina untuk hasil berguna dan berpusatkan manusia.",
    "about.lead":"Hiruko Yuki Corp sedang membangunkan pendekatan bersepadu untuk pendidikan, sokongan digital dan merchandise.",
    "about.body":"Kami bermula dengan asas yang jelas: komunikasi boleh dipercayai, perkhidmatan praktikal dan budaya pasukan yang membolehkan pertumbuhan teliti. Organisasi ini disusun untuk berkembang tanpa kehilangan tujuan.",
    "platform.label":"Bahagian utama","platform.title":"Tiga sistem.<br>Satu piawaian operasi.",
    "platform.educationLabel":"Pembelajaran & pembangunan","platform.education":"Pendidikan",
    "platform.educationBody":"Sumber pembelajaran mudah diakses dan peluang perkembangan untuk individu serta kumpulan.",
    "platform.servicesLabel":"Operasi digital","platform.services":"Perkhidmatan Dalam Talian",
    "platform.servicesBody":"Sokongan digital praktikal dan perkhidmatan pelanggan yang jelas untuk pelbagai keperluan dalam talian.",
    "platform.merchLabel":"Objek & identiti","platform.merch":"Merchandise",
    "platform.merchBody":"Produk tersuai yang bermakna untuk komuniti, organisasi, acara dan projek beridentiti.",
    "projects.label":"Karya terpilih","projects.title":"Apa yang sedang dibina.","projects.education":"Pendidikan","projects.educationTitle":"Pembelajaran lebih mudah dicapai",
    "projects.services":"Perkhidmatan Digital","projects.servicesTitle":"Sistem sokongan yang lebih manusiawi","projects.merch":"Merchandise","projects.merchTitle":"Objek dengan identiti organisasi",
    "news.label":"Isyarat terkini","news.first":"Hiruko Yuki Corp memulakan pembangunan organisasi.","news.firstBody":"Pendidikan dan perkhidmatan dalam talian sedang dibina di bawah satu identiti operasi.",
    "news.second":"Kemas kini struktur pasukan dan pengambilan.","news.secondBody":"Maklumat bahagian dan kolaborasi akan diterbitkan selepas pasukan disahkan.",
    "careers.kicker":"Kerjaya / Kolaborasi","careers.title":"Bina sistem bersama kami.",
    "careers.body":"Kami mencari individu boleh dipercayai dalam pembangunan, pendidikan, operasi dan perkhidmatan pelanggan — khususnya mereka yang bersedia membina sebelum struktur lengkap.",
    "careers.button":"Perkenalkan diri","contact.label":"Mulakan dialog","contact.title":"Beritahu keperluan anda.",
    "contact.body":"Pilih topik dan kongsi konteks yang cukup supaya pasukan berkaitan boleh bertindak.",
    "form.topic":"Topik","form.general":"Pertanyaan umum","form.education":"Pendidikan","form.services":"Perkhidmatan dalam talian","form.merch":"Merchandise","form.careers":"Kerjaya","form.name":"Nama","form.email":"Emel","form.message":"Mesej","form.submit":"Hantar pertanyaan",
    "footer.summary":"Pendidikan / Perkhidmatan Digital / Merchandise","footer.status":"Organisasi bebas / Malaysia"
  }
};

const languageButton = document.querySelector(".nav-menu");
let currentLanguage = "en";
document.querySelectorAll("[data-i18n]").forEach((el) => el.dataset.original = el.innerHTML);

const langControl = document.querySelector(".nav-menu");
let languageButtonEl = null;
const toggle = document.createElement("button");
toggle.type = "button";
toggle.className = "language-toggle";
toggle.textContent = "BM";
toggle.style.cssText = "width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:white;font-size:10px;cursor:pointer";
langControl.appendChild(toggle);

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "ms" ? "ms" : "en";
  toggle.textContent = language === "ms" ? "EN" : "BM";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = language === "ms" && translations.ms[el.dataset.i18n] ? translations.ms[el.dataset.i18n] : el.dataset.original;
  });
  localStorage.setItem("hyc-language", language);
}
toggle.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "ms" : "en"));
if (localStorage.getItem("hyc-language") === "ms") applyLanguage("ms");

const menuButton = document.querySelector(".menu-button");
const navMenu = document.querySelector(".nav-menu");
menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  navMenu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});
navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.classList.remove("open"); navMenu.classList.remove("open"); menuButton.setAttribute("aria-expanded","false");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
}, { threshold:.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const form = document.querySelector("#contact-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.querySelector(".form-status").textContent = currentLanguage === "ms"
    ? "Pertanyaan telah direkodkan dalam pratonton ini."
    : "Your enquiry has been captured in this preview.";
  form.reset();
});
document.querySelector("#year").textContent = new Date().getFullYear();
