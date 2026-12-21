/* ==========================================================================
   MINAMOTO — Data & AI Advisory
   Interactive Prompt Showcase & Minimal Form Handling
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("nav-mobile");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Interactive Frosted Glass AI Prompt Card
  const prompts = {
    mmm: {
      html: "広告・販促の純増売上を見極めたい。<strong>どの分析・MMMから始めるべき？</strong>",
      topic: "高度データ分析・MMM・効果検証",
      prefill: "広告・販促の効果検証（MMM・インクリメンタリティ分析）について相談したいです。",
    },
    bi: {
      html: "拠点ごとの売上・在庫データを統合したい。<strong>まず何から整えるべき？</strong>",
      topic: "データ基盤・BI整備",
      prefill: "データ統合・BI可視化・需要予測について相談したいです。",
    },
    ai: {
      html: "社内マニュアル検索や定型業務を自動化したい。<strong>安全なAI導入ステップは？</strong>",
      topic: "AI導入・業務自動化",
      prefill: "生成AIの業務導入（RAG・自動化ワークフロー）について相談したいです。",
    },
  };

  let activePromptKey = "mmm";
  const glassTabs = document.querySelectorAll("[data-prompt-key]");
  const glassText = document.getElementById("glass-prompt-text");
  const glassCta = document.getElementById("glass-prompt-cta");
  const topicEl = document.getElementById("contact-topic");
  const messageEl = document.getElementById("contact-message");

  glassTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-prompt-key");
      if (!key || !prompts[key]) return;
      activePromptKey = key;
      glassTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      if (glassText) glassText.innerHTML = prompts[key].html;
    });
  });

  if (glassCta) {
    glassCta.addEventListener("click", () => {
      const current = prompts[activePromptKey];
      if (current && topicEl) topicEl.value = current.topic;
      if (current && messageEl && !messageEl.value.trim()) {
        messageEl.value = current.prefill;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      messageEl?.focus();
    });
  }

  // 3. Contact form handler (hidden-email Web3Forms / Formspree ready)
  const FORM_ENDPOINT = "";
  const WEB3FORMS_ACCESS_KEY = "";

  const contactForm = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit");

  if (contactForm && feedbackEl) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("contact-name")?.value.trim() || "お客様";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const topicVal = topicEl?.value || "無料相談";
      const messageVal = messageEl?.value.trim() || "";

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
          submitBtn.textContent = "SENDING...";
        }

        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Request failed");
          feedbackEl.innerHTML = `<strong>${escapeHtml(nameVal)}様、ありがとうございます。</strong>1営業日以内にご返信いたします。`;
          feedbackEl.classList.add("is-visible");
          contactForm.reset();
        } catch {
          feedbackEl.textContent = "送信に失敗しました。時間をおいて再度お試しください。";
          feedbackEl.classList.add("is-visible");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "送信する →";
          }
        }
        return;
      }

      feedbackEl.textContent = "現在、お問い合わせフォームの受信連携を設定中です。";
      feedbackEl.classList.add("is-visible");
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
});
