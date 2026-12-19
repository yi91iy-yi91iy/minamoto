/* ==========================================================================
   MINAMOTO — Data & AI Advisory
   Client Interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Header elevation on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // 2. Mobile menu drawer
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

  // 3. Subtle editorial scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Confidential Briefing / Contact form handler (hidden-email Web3Forms / Formspree ready)
  const FORM_ENDPOINT = "";
  const WEB3FORMS_ACCESS_KEY = "";

  const contactForm = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit");
  const topicEl = document.getElementById("contact-topic");
  const messageEl = document.getElementById("contact-message");

  if (contactForm && feedbackEl) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("contact-name")?.value.trim() || "お客様";
      const companyVal = document.getElementById("contact-company")?.value.trim() || "";
      const roleVal = document.getElementById("contact-role")?.value.trim() || "";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const topicVal = topicEl?.value || "個別ブリーフィングのご依頼";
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
        if (WEB3FORMS_ACCESS_KEY) {
          payload.access_key = WEB3FORMS_ACCESS_KEY;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "送信中...";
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
            「${escapeHtml(topicVal)}」について承りました。プリンシパルより1営業日以内にご連絡いたします。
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
            submitBtn.textContent = "お問い合わせを送信する";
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
