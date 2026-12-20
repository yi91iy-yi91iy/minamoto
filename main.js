/* ==========================================================================
   MINAMOTO — Data & AI Advisory
   Interactive Prompt Showcase & Form Handling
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

  // 2. Interactive Frosted Glass AI Prompt Card (Figma Signature Cell)
  const prompts = {
    mmm: {
      html: "広告や販促費のうち、本当に純増売上につながっている施策を見極めたい。<strong>どの分析・MMMから始めるべき？</strong>",
      topic: "高度データ分析・統計モデリング（MMM・因果推論等）",
      prefill: "広告・販促の効果検証（MMM・インクリメンタリティ分析）について相談したいです。",
    },
    bi: {
      html: "拠点や店舗ごとの売上・在庫データを統合し、需要予測と利益率を高めたい。<strong>まずどの基盤から整えるべき？</strong>",
      topic: "データ基盤整備・BI可視化",
      prefill: "データ統合・BI可視化・需要予測の進め方について相談したいです。",
    },
    ai: {
      html: "社内マニュアル検索や問い合わせ対応を生成AIで自動化し、現場工数を減らしたい。<strong>安全な導入ステップは？</strong>",
      topic: "AI導入・業務ワークフロー支援",
      prefill: "生成AIの業務導入（RAG・ワークフロー自動化）について相談したいです。",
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
      const companyVal = document.getElementById("contact-company")?.value.trim() || "";
      const roleVal = document.getElementById("contact-role")?.value.trim() || "";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const topicVal = topicEl?.value || "無料相談";
      const messageVal = messageEl?.value.trim() || "";

      if (FORM_ENDPOINT || WEB3FORMS_ACCESS_KEY) {
        const endpoint = FORM_ENDPOINT || "https://api.web3forms.com/submit";
        const payload = {
          name: nameVal,
          company: companyVal,
          role: roleVal,
          email: emailVal,
          topic: topicVal,
          message: messageVal,
          subject: `【MINAMOTO Inquiry】${topicVal}（${companyVal ? companyVal + " " : ""}${nameVal}様）`,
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
          feedbackEl.innerHTML = `
            <strong>${escapeHtml(nameVal)}様${companyVal ? `（${escapeHtml(companyVal)}）` : ""}、お問い合わせありがとうございます。</strong><br>
            「${escapeHtml(topicVal)}」について承りました。通常1営業日以内にご返信いたします。
          `;
          feedbackEl.classList.add("is-visible");
          contactForm.reset();
        } catch {
          feedbackEl.innerHTML =
            "送信処理に失敗しました。恐れ入りますが時間をおいて再度お試しください。";
          feedbackEl.classList.add("is-visible");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "お問い合わせを送信する →";
          }
        }
        return;
      }

      feedbackEl.innerHTML = `
        <strong>お問い合わせフォームの受信連携を最終設定中です。</strong><br>
        ご入力ありがとうございます。現在、受信設定の切り替え作業を行っております。
      `;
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
