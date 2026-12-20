/* ==========================================================================
   MINAMOTO — Minimal Interactions (Hero 2-Slide Switcher + Mobile Nav + Form)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile full-screen menu
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");
  const mobileNav = document.getElementById("nav-mobile");

  if (menuOpen && mobileNav) {
    menuOpen.addEventListener("click", () => mobileNav.classList.add("is-open"));
  }
  if (menuClose && mobileNav) {
    menuClose.addEventListener("click", () => mobileNav.classList.remove("is-open"));
  }
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mobileNav.classList.remove("is-open"));
    });
  }

  // 2. Hero 2-Slide Switcher (Exact OH! ← / → controls)
  const slides = [
    {
      meta: "DATA & AI ADVISORY",
      title: "データ分析とAIを、<br>九州の現場へ。",
      credit: "MINAMOTO — Kumamoto",
      img: "assets/aso-mist.jpg",
      alt: "朝霧の阿蘇の山並み",
      slide2: false,
    },
    {
      meta: "12 YEARS · 4 DOMAINS",
      title: "MMM・因果推論から、<br>業務AI実装まで。",
      credit: "Direct Principal Advisory",
      img: "assets/studio-space.jpg",
      alt: "光が差し込むミニマルな日本の空間",
      slide2: true,
    },
  ];

  let current = 0;
  const metaEl = document.getElementById("hero-meta");
  const titleEl = document.getElementById("hero-title");
  const creditEl = document.getElementById("hero-credit");
  const imgEl = document.getElementById("hero-img");
  const rightPanel = document.getElementById("hero-right");

  function renderSlide() {
    if (!titleEl || !imgEl) return;
    const s = slides[current];
    if (metaEl) metaEl.textContent = s.meta;
    titleEl.innerHTML = s.title;
    if (creditEl) creditEl.textContent = s.credit;
    imgEl.src = s.img;
    imgEl.alt = s.alt;
    if (rightPanel) rightPanel.classList.toggle("is-slide-2", s.slide2);
  }

  document.getElementById("hero-prev")?.addEventListener("click", () => {
    current = (current + slides.length - 1) % slides.length;
    renderSlide();
  });

  document.getElementById("hero-next")?.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    renderSlide();
  });

  // 3. Minimal Contact Form Handler (hidden-email Web3Forms / Formspree ready)
  const FORM_ENDPOINT = "";
  const WEB3FORMS_ACCESS_KEY = "";

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit");

  if (form && feedback) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("contact-name")?.value.trim() || "お客様";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const topicVal = document.getElementById("contact-topic")?.value || "お問い合わせ";
      const messageVal = document.getElementById("contact-message")?.value.trim() || "";

      if (FORM_ENDPOINT || WEB3FORMS_ACCESS_KEY) {
        const endpoint = FORM_ENDPOINT || "https://api.web3forms.com/submit";
        const payload = {
          name: nameVal,
          email: emailVal,
          topic: topicVal,
          message: messageVal,
          subject: `【MINAMOTO】${topicVal}（${nameVal}様）`,
        };
        if (WEB3FORMS_ACCESS_KEY) payload.access_key = WEB3FORMS_ACCESS_KEY;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }

        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Failed");
          feedback.textContent = `${nameVal}様、お問い合わせありがとうございます。1営業日以内にご返信いたします。`;
          feedback.classList.add("is-visible");
          form.reset();
        } catch {
          feedback.textContent = "送信に失敗しました。時間をおいて再度お試しください。";
          feedback.classList.add("is-visible");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = "<span>Send</span><span>&rarr;</span>";
          }
        }
        return;
      }

      feedback.textContent = "現在、お問い合わせフォームの受信連携を設定中です。";
      feedback.classList.add("is-visible");
    });
  }
});
