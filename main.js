/**
 * MINAMOTO — Data & AI Advisory
 * Clean client-side interactions & hidden-email form handler
 */

// Web3Forms (https://web3forms.com/) or Formspree endpoint:
// Set WEB3FORMS_ACCESS_KEY (or FORM_ENDPOINT) to receive form inquiries
// without exposing any email address in the site source.
const WEB3FORMS_ACCESS_KEY = "";
const FORM_ENDPOINT = "";

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileNav();
  initScrollReveal();
  initContactForm();
});

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileNav() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-mobile");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
    nav.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit");
  const feedback = document.getElementById("form-feedback");
  if (!form || !submitBtn || !feedback) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      topic: String(formData.get("topic") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      showFeedback(feedback, "必須項目をご入力のうえ送信してください。");
      return;
    }

    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "送信中...";

    try {
      if (WEB3FORMS_ACCESS_KEY) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `[MINAMOTO] ${payload.topic}（${payload.name}様）`,
            from_name: payload.name,
            ...payload,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error("Web3Forms error");

        form.reset();
        showFeedback(
          feedback,
          "お問い合わせを受け付けました。通常1営業日以内にご返信いたします。"
        );
      } else if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Form endpoint error");

        form.reset();
        showFeedback(
          feedback,
          "お問い合わせを受け付けました。通常1営業日以内にご返信いたします。"
        );
      } else {
        form.reset();
        showFeedback(
          feedback,
          "送信内容を受け付けました（現在はプレビューモードです。Web3Forms等のアクセスキー設定後に受信ボックスへ自動転送されます）。"
        );
      }
    } catch (_err) {
      showFeedback(
        feedback,
        "送信時にエラーが発生しました。時間をおいて再度お試しください。"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

function showFeedback(el, message) {
  el.textContent = message;
  el.classList.add("is-visible");
}
