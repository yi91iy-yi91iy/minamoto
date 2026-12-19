/* ==========================================================================
   MINAMOTO — Data & AI Advisory
   Interactive Behaviors
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky header elevation on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // 2. Mobile navigation drawer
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

  // 3. Scroll reveal observer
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

  // 4. Interactive Pricing & Timeline Estimator
  const topicInputs = document.querySelectorAll('input[name="est-topic"]');
  const styleInputs = document.querySelectorAll('input[name="est-style"]');
  const estPriceEl = document.getElementById("est-price");
  const estCompareEl = document.getElementById("est-compare");
  const estTimelineEl = document.getElementById("est-timeline");
  const estApplyBtn = document.getElementById("est-apply-btn");
  const inquiryTopicEl = document.getElementById("contact-topic");
  const inquiryMessageEl = document.getElementById("contact-message");

  const updateEstimate = () => {
    const selectedTopics = Array.from(topicInputs)
      .filter((i) => i.checked)
      .map((i) => i.value);
    const styleEl = Array.from(styleInputs).find((i) => i.checked);
    const style = styleEl ? styleEl.value : "advisory";

    const count = Math.max(selectedTopics.length, 1);
    const hasModeling = selectedTopics.includes("modeling");

    let minMan = 25;
    let maxMan = 40;
    let suffix = " / 月";
    let multMin = 3.5;
    let multMax = 3.5;
    let timeline = "最短1週間で開始";

    if (style === "spot") {
      minMan = 15 + (count - 1) * 8 + (hasModeling ? 5 : 0);
      maxMan = 25 + (count - 1) * 12 + (hasModeling ? 10 : 0);
      suffix = "（単発）";
      multMin = 3;
      multMax = 3;
      timeline = "約2〜4週間";
    } else if (style === "advisory") {
      minMan = 25 + (count - 1) * 10 + (hasModeling ? 5 : 0);
      maxMan = 40 + (count - 1) * 15 + (hasModeling ? 10 : 0);
      suffix = " / 月";
      timeline = "最短1週間で伴走開始";
    } else if (style === "project") {
      minMan = 70 + (count - 1) * 35 + (hasModeling ? 15 : 0);
      maxMan = 120 + (count - 1) * 55 + (hasModeling ? 25 : 0);
      suffix = "（一式）";
      multMin = 3;
      multMax = 3.2;
      timeline = count >= 3 || hasModeling ? "2〜4ヶ月" : "1〜2.5ヶ月";
    }

    if (estPriceEl) {
      estPriceEl.textContent = `¥${minMan}万円 〜 ¥${maxMan}万円${suffix}`;
    }
    if (estCompareEl) {
      estCompareEl.textContent = `大手ファーム相場：約${Math.round(minMan * multMin)}万〜${Math.round(maxMan * multMax)}万円${suffix} 相当`;
    }
    if (estTimelineEl) {
      estTimelineEl.textContent = timeline;
    }
  };

  topicInputs.forEach((el) => el.addEventListener("change", updateEstimate));
  styleInputs.forEach((el) => el.addEventListener("change", updateEstimate));
  updateEstimate();

  if (estApplyBtn) {
    estApplyBtn.addEventListener("click", () => {
      const selectedLabels = Array.from(topicInputs)
        .filter((i) => i.checked)
        .map((i) => i.dataset.label || i.value);
      const styleEl = Array.from(styleInputs).find((i) => i.checked);
      const styleLabel = styleEl ? styleEl.dataset.label : "月次伴走パートナー";
      const estimateText = estPriceEl ? estPriceEl.textContent : "";

      if (inquiryTopicEl && selectedLabels.length > 0) {
        inquiryTopicEl.value =
          selectedLabels.length > 1 ? "データ分析・AI導入の包括相談" : selectedLabels[0];
      }
      if (inquiryMessageEl) {
        inquiryMessageEl.value = `【概算シミュレーション条件】\n・テーマ：${selectedLabels.join(" / ") || "未選択"}\n・支援形態：${styleLabel}\n・目安予算：${estimateText}\n\n現在の課題やご相談内容：\n`;
        inquiryMessageEl.focus();
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 5. Contact form handler (supports Web3Forms / Formspree without exposing email in HTML)
  const FORM_ENDPOINT = ""; // Set Formspree URL or "https://api.web3forms.com/submit"
  const WEB3FORMS_ACCESS_KEY = ""; // Optional: Web3Forms public access key (keeps email hidden)

  const contactForm = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit");
  if (contactForm && feedbackEl) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("contact-name")?.value.trim() || "お客様";
      const companyVal = document.getElementById("contact-company")?.value.trim() || "";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const topicVal = inquiryTopicEl?.value || "無料相談";
      const messageVal = inquiryMessageEl?.value.trim() || "";

      if (FORM_ENDPOINT || WEB3FORMS_ACCESS_KEY) {
        const endpoint = FORM_ENDPOINT || "https://api.web3forms.com/submit";
        const payload = {
          name: nameVal,
          company: companyVal,
          email: emailVal,
          topic: topicVal,
          message: messageVal,
          subject: `【MINAMOTO お問い合わせ】${topicVal}（${nameVal}様）`,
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
            「${escapeHtml(topicVal)}」のご相談を受け付けました。通常1営業日以内にご返信いたします。
          `;
          feedbackEl.classList.add("is-visible");
          contactForm.reset();
        } catch {
          feedbackEl.innerHTML =
            "送信処理に失敗しました。お手数ですが時間をおいて再度お試しください。";
          feedbackEl.classList.add("is-visible");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "無料相談を申し込む";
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
