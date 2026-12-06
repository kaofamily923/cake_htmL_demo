/* ==========================================================================
   暖意手作 Mellow Bakehouse — 主互動腳本 (js/main.js)
   包含：手機選單開關、產品分類篩選、FAQ 展開、GA4 / GTM dataLayer 追蹤
   ========================================================================== */

(function () {
  'use strict';

  // 確保 dataLayer 已初始化（即使尚未貼上 GTM ID 亦不會報錯）
  window.dataLayer = window.dataLayer || [];

  /* 1. 手機版導覽列開關 */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 2. WhatsApp 點擊追蹤：推送 whatsapp_click 事件到 GTM dataLayer */
  document.addEventListener('click', function (event) {
    const waLink = event.target.closest('a[href*="wa.me"]');
    if (!waLink) return;

    const buttonLocation = waLink.dataset.location || 'general';
    const cakeName = waLink.dataset.cake || '一般查詢';

    window.dataLayer.push({
      event: 'whatsapp_click',
      button_location: buttonLocation,
      cake_name: cakeName,
      link_url: waLink.href,
      page_path: window.location.pathname
    });
  });

  /* 3. 產品頁分類篩選 (products.html) */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const selected = btn.dataset.filter;

        filterButtons.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');

        productCards.forEach(function (card) {
          const category = card.dataset.category;
          if (selected === 'all' || category === selected) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  /* 4. 常見問題手風琴 (about.html) */
  const faqQuestions = document.querySelectorAll('.faq-question');
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }
})();
