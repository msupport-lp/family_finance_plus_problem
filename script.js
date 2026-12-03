/* ============================================================
   家計のおさいふプラス LP — メインスクリプト
   ============================================================ */

document.addEventListener('DOMContentLoaded', initFaq);
document.addEventListener('DOMContentLoaded', initStickyCta);

/* ---------- FAQアコーディオン ---------- */
function initFaq() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const btn = item.querySelector('.faq-item__question');
    const arrow = item.querySelector('.faq-item__arrow');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-item__arrow').textContent = '＋';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        arrow.textContent = '－';
      }
    });
  });
}


/* ---------- 固定CTAの表示制御 ---------- */
function initStickyCta() {
  const stickyCta = document.getElementById('sticky-cta');
  const fvCta = document.querySelector('.cta-pos-fv');
  const finalSection = document.querySelector('.cta-final');

  if (!stickyCta || !fvCta || !finalSection) return;

  let fvCtaPassed = false;
  let finalSectionVisible = false;

  function updateStickyCta() {
    const shouldShow = fvCtaPassed && !finalSectionVisible;
    stickyCta.classList.toggle('is-visible', shouldShow);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

      // FVのCTAが画面を通過したか判定
      if (entry.target === fvCta) {
        if (entry.isIntersecting) {
          fvCtaPassed = false;
        } else if (entry.boundingClientRect.top < 0) {
          fvCtaPassed = true;
        }
      }

      // 最終CTAのセクションに入ったか判定
      if (entry.target === finalSection) {
        finalSectionVisible = entry.isIntersecting;
      }
    });

    updateStickyCta();
  }, {
    threshold: 0
  });

  observer.observe(fvCta);
  observer.observe(finalSection);
}

