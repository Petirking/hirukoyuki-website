const translations = {
  en: {},
  ms: {
    "nav.about": "Tentang",
    "nav.services": "Perkhidmatan",
    "nav.work": "Karya",
    "nav.careers": "Kerjaya",
    "nav.contact": "Hubungi kami",
    "hero.eyebrow": "Pendidikan • Perkhidmatan digital • Merchandise",
    "hero.title": "Hiruko Yuki<br><em>Corp.</em>",
    "hero.tagline": "Idea berguna, dibina untuk kehidupan sebenar.",
    "hero.lede": "Hiruko Yuki Corp menyatukan pembelajaran, khidmat digital dan produk bermakna.",
    "hero.explore": "Teroka bidang kami",
    "hero.contact": "Bercakap dengan pasukan <span aria-hidden=\"true\">→</span>",
    "visual.label": "Organisasi kami",
    "visual.education": "Pendidikan",
    "visual.educationSub": "Belajar dan berkembang",
    "visual.services": "Perkhidmatan Dalam Talian",
    "visual.servicesSub": "Dapatkan sokongan praktikal",
    "visual.merchandise": "Merchandise",
    "visual.merchandiseSub": "Dibuat untuk dikenang",
    "trust.people": "Utamakan manusia",
    "trust.peopleSub": "Sokongan jelas dan teliti",
    "trust.practical": "Praktikal",
    "trust.practicalSub": "Solusi yang benar-benar digunakan",
    "trust.growth": "Tumbuh bersama",
    "trust.growthSub": "Ruang untuk kemahiran dan idea",
    "about.eyebrow": "Tentang Hiruko Yuki Corp",
    "about.title": "Satu organisasi dengan ruang untuk berkembang.",
    "about.lead": "Kami membangunkan organisasi pelbagai perkhidmatan dalam bidang pendidikan, sokongan dalam talian dan produk bermakna.",
    "about.body": "Pendekatan kami ringkas: dengar dengan teliti, berkomunikasi dengan jelas dan bina perkara yang berguna. Pasukan dan setiap bahagian sedang berkembang dengan tujuan.",
    "about.link": "Ikuti perjalanan kami <span aria-hidden=\"true\">→</span>",
    "services.eyebrow": "Apa yang kami lakukan",
    "services.title": "Tiga bidang. Satu piawaian.",
    "services.education": "Pendidikan",
    "services.educationBody": "Sokongan pembelajaran, sumber dan peluang perkembangan yang mudah difahami dan diakses.",
    "services.learn": "Belajar bersama kami <span aria-hidden=\"true\">→</span>",
    "services.online": "Perkhidmatan Dalam Talian",
    "services.onlineBody": "Sokongan pelanggan dan perkhidmatan digital praktikal yang jelas, selamat dan bersifat peribadi.",
    "services.explore": "Teroka perkhidmatan <span aria-hidden=\"true\">→</span>",
    "services.merchandise": "Merchandise",
    "services.merchandiseBody": "Merchandise berguna dan mudah diingati untuk komuniti, acara dan organisasi.",
    "services.see": "Lihat pilihan <span aria-hidden=\"true\">→</span>",
    "work.eyebrow": "Arah terpilih",
    "work.title": "Apa yang kami bina.",
    "work.body": "Bahagian kami disusun untuk menyokong keperluan sebenar, dengan projek baharu ditambah seiring pertumbuhan pasukan.",
    "work.educationType": "Pendidikan",
    "work.educationTitle": "Pembelajaran lebih mudah",
    "work.servicesType": "Perkhidmatan Dalam Talian",
    "work.servicesTitle": "Sokongan manusia, dalam talian",
    "work.merchType": "Merchandise",
    "work.merchTitle": "Produk dengan identiti",
    "products.eyebrow": "Pertanyaan produk",
    "products.title": "Mulakan dengan satu idea.",
    "products.body": "Beritahu keperluan anda. Kami akan sahkan ketersediaan dan menyediakan sebut harga jelas sebelum bermula.",
    "products.custom": "Merchandise tersuai",
    "products.customBody": "Untuk pasukan, komuniti dan acara.",
    "products.learning": "Sumber pembelajaran",
    "products.learningBody": "Untuk individu dan kumpulan pembelajaran.",
    "products.support": "Sokongan dalam talian",
    "products.supportBody": "Bincangkan perkhidmatan mengikut keperluan.",
    "products.request": "Minta sebut harga",
    "news.eyebrow": "Berita dan kemas kini",
    "news.title": "Daripada pasukan kami.",
    "news.first": "Hiruko Yuki Corp memasuki 2027 dengan hala tuju yang lebih jelas.",
    "news.firstBody": "Pendidikan, perkhidmatan dalam talian dan merchandise berkembang di bawah satu identiti yang jelas.",
    "news.second": "Kemaskini pasukan dan bahagian akan menyusul.",
    "news.secondBody": "Ikuti halaman kerjaya kami ketika kami membina pasukan.",
    "careers.eyebrow": "Kerjaya dan kolaborasi",
    "careers.title": "Bantu kami membina perkara seterusnya.",
    "careers.body": "Kami mencari individu boleh dipercayai, ingin tahu dan bersedia menyumbang dalam pendidikan, sokongan pelanggan, pembangunan dan operasi.",
    "careers.button": "Perkenalkan diri anda",
    "contact.eyebrow": "Hubungi kami",
    "contact.title": "Beritahu kami apa yang anda cari.",
    "contact.body": "Pilih topik dan kongsi sedikit konteks. Kami akan membimbing perbualan seterusnya.",
    "contact.whatsapp": "Teruskan di WhatsApp",
    "form.topic": "Topik",
    "form.optionGeneral": "Pertanyaan umum",
    "form.optionEducation": "Pendidikan",
    "form.optionService": "Perkhidmatan dalam talian",
    "form.optionMerch": "Merchandise",
    "form.optionCareer": "Kerjaya",
    "form.name": "Nama",
    "form.email": "Emel",
    "form.message": "Mesej",
    "form.submit": "Hantar pertanyaan",
    "footer.tagline": "Pendidikan • Merchandise • Perkhidmatan Dalam Talian • Sokongan Pelanggan",
    "footer.contact": "Hubungi",
    "footer.privacy": "Privasi",
    "footer.terms": "Terma",
    "footer.rights": "Hak cipta terpelihara."
  }
};

const languageButton = document.querySelector(".language-toggle");
let currentLanguage = "en";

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
      element.removeAttribute("data-current-ms");
    }
  });

  if (language === "en") {
    const englishNodes = document.querySelectorAll("[data-i18n]");
    englishNodes.forEach((element) => {
      const key = element.dataset.i18n;
      const original = translations.en[key];
      if (original) element.innerHTML = original;
    });
    restoreEnglishPage();
  }
  localStorage.setItem("hyc-language", language);
}

function restoreEnglishPage() {
  const map = {};
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (!element.dataset.original) element.dataset.original = element.innerHTML;
  });
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (!map[element.dataset.i18n]) map[element.dataset.i18n] = element.dataset.original;
  });
  Object.entries(map).forEach(([key, value]) => {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach((element) => {
      element.innerHTML = value;
    });
  });
}

languageButton.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "ms" : "en"));

const savedLanguage = localStorage.getItem("hyc-language");
if (savedLanguage === "ms") {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.original = element.innerHTML;
  });
  applyLanguage("ms");
} else {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.original = element.innerHTML;
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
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

document.querySelectorAll(".product-button").forEach((button) => {
  button.addEventListener("click", () => {
    const topic = document.querySelector("#topic");
    const message = document.querySelector("textarea[name='message']");
    const productNames = {
      "Custom merchandise": "Merchandise tersuai",
      "Learning resources": "Sumber pembelajaran",
      "Online support": "Sokongan dalam talian"
    };
    topic.value = button.dataset.topic;
    message.value = currentLanguage === "ms"
      ? `Saya berminat dengan: ${productNames[button.dataset.product]}`
      : `I am interested in: ${button.dataset.product}`;
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    message.focus({ preventScroll: true });
  });
});

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  const formData = new FormData(contactForm);
  const enquiry = [
    `Topic: ${document.querySelector("#topic").selectedOptions[0].textContent}`,
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    "",
    formData.get("message")
  ].join("\n");
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(enquiry)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  const prompt = document.createTextNode(currentLanguage === "ms"
    ? "Jika WhatsApp tidak dibuka, gunakan pautan ini untuk meneruskan dan menghantar pertanyaan. "
    : "If WhatsApp did not open, use this link to continue and send your enquiry. ");
  const link = document.createElement("a");
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = currentLanguage === "ms" ? "Buka WhatsApp" : "Open WhatsApp";
  status.replaceChildren(prompt, link);
});

document.querySelector("#year").textContent = new Date().getFullYear();
