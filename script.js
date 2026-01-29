document.addEventListener("DOMContentLoaded", () => {
  // --- 1. 要素の取得 ---
  const hamburger = document.getElementById("js-hamburger");
  const nav = document.getElementById("js-nav");
  const overlay = document.getElementById("js-overlay");
  const navLinks = document.querySelectorAll(".nav-list a");
  const header = document.querySelector(".header");
  const pagetop = document.getElementById("js-pagetop");
  const fadeElements = document.querySelectorAll(".js-fade");
  const typingElement = document.getElementById("js-typing");

  // --- 2. ハンバーガーメニューの開閉処理 ---
  if (hamburger && nav) {
    const toggleMenu = () => {
      hamburger.classList.toggle("active");
      nav.classList.toggle("active");
      if (overlay) overlay.classList.toggle("active");
    };

    const closeMenu = () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      if (overlay) overlay.classList.remove("active");
    };

    hamburger.addEventListener("click", toggleMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);
    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // --- 3. スクロール連動イベント ---
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.prepend(progressBar);

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // A. ヘッダーの背景色を切り替える
    if (header) {
      scrollY > 100
        ? header.classList.add("scrolled")
        : header.classList.remove("scrolled");
    }

    // B. トップへ戻るボタンの表示・非表示
    if (pagetop) {
      scrollY > 600
        ? pagetop.classList.add("is-show")
        : pagetop.classList.remove("is-show");
    }

    // C. フェードイン表示の判定
    fadeElements.forEach((el) => {
      const rect = el.getBoundingClientRect().top;
      if (rect < window.innerHeight * 0.85) {
        el.classList.add("is-show");
      }
    });

    // D. スクロール進行状況バーの更新
    const totalHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      progressBar.style.width = (scrollY / totalHeight) * 100 + "%";
    }
  });

  // --- 4. トップへ戻るボタンのクリック動作 ---
  if (pagetop) {
    pagetop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --- 5. タイピング演出 ---
  if (typingElement) {
    const text = "積み上げてきた学びを、形に。";
    let index = 0;
    typingElement.textContent = ""; // 初期化

    function typeEffect() {
      if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 120);
      }
    }
    setTimeout(typeEffect, 800);
  }
});
