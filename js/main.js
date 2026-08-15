/**
 * ZAI WorkLab — main.js
 * モバイルナビゲーション・フェードインアニメーション・スムーズスクロール
 */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     モバイルナビゲーション
  ---------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const globalNav = document.querySelector('.global-nav');

  if (navToggle && globalNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = globalNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // ナビリンクをクリックしたらメニューを閉じる
    globalNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        globalNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // メニュー外クリックで閉じる
    document.addEventListener('click', function (e) {
      if (!globalNav.contains(e.target) && !navToggle.contains(e.target)) {
        globalNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----------------------------------------------------------
     フェードインアニメーション（IntersectionObserver）
  ---------------------------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // フォールバック：アニメーション非対応環境ではすべて表示
    fadeElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ----------------------------------------------------------
     現在ページのナビリンクにaria-current="page"を設定
  ---------------------------------------------------------- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list__item a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ----------------------------------------------------------
     スムーズスクロール（#アンカーリンク対応）
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')
          ? document.querySelector('.site-header').offsetHeight
          : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  /* ----------------------------------------------------------
     ヘッダースクロール影
  ---------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 2px 12px rgba(30, 58, 95, 0.12)';
      } else {
        header.style.boxShadow = '0 1px 4px rgba(30, 58, 95, 0.06)';
      }
    }, { passive: true });
  }

})();
