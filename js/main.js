/**
 * 呼吸之间修炼指南 - 主脚本
 */

(function () {
  "use strict";

  /* ---------- 页面加载完成后执行 ---------- */
  document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. 外部链接添加 target="_blank"
       ======================================== */
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      // 判断是否为外部链接（以 http:// 或 https:// 开头，且不包含当前域名）
      if (
        href &&
        (href.indexOf("http://") === 0 || href.indexOf("https://") === 0) &&
        href.indexOf(location.hostname) === -1
      ) {
        links[i].setAttribute("target", "_blank");
        links[i].setAttribute("rel", "noopener noreferrer");
      }
    }

    /* ========================================
       2. 锚点链接平滑滚动
       ======================================== */
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var j = 0; j < anchors.length; j++) {
      anchors[j].addEventListener("click", function (e) {
        var targetId = this.getAttribute("href");
        if (targetId && targetId.length > 1) {
          var targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            // 计算固定导航栏偏移量
            var navHeight = document.querySelector(".nav-header")
              ? document.querySelector(".nav-header").offsetHeight
              : 0;
            var targetTop =
              targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;

            window.scrollTo({
              top: targetTop,
              behavior: "smooth",
            });

            // 更新 URL hash（不触发跳转）
            if (history.pushState) {
              history.pushState(null, null, targetId);
            }
          }
        }
      });
    }

    /* ========================================
       3. 侧边导航当前页面高亮
       ======================================== */
    highlightSidebar();

    /* ========================================
       4. 返回顶部按钮
       ======================================== */
    createBackToTop();
  });

  /* ---------- 侧边导航高亮函数 ---------- */
  function highlightSidebar() {
    var sidebarLinks = document.querySelectorAll(".sidebar-nav a");
    if (sidebarLinks.length === 0) return;

    var currentPage = window.location.pathname.split("/").pop() || "index.html";

    for (var i = 0; i < sidebarLinks.length; i++) {
      var linkHref = sidebarLinks[i].getAttribute("href");
      if (!linkHref) continue;

      // 提取链接中的文件名
      var linkPage = linkHref.split("/").pop();

      // 匹配当前页面
      if (
        linkPage === currentPage ||
        (currentPage === "" && (linkPage === "index.html" || linkPage === ""))
      ) {
        sidebarLinks[i].classList.add("active");
      } else {
        sidebarLinks[i].classList.remove("active");
      }
    }

    // 同时处理顶部导航的高亮
    var navLinks = document.querySelectorAll(".nav-links a");
    for (var j = 0; j < navLinks.length; j++) {
      var navHref = navLinks[j].getAttribute("href");
      if (!navHref) continue;

      var navPage = navHref.split("/").pop();

      if (
        navPage === currentPage ||
        (currentPage === "" && (navPage === "index.html" || navPage === ""))
      ) {
        navLinks[j].classList.add("active");
      } else {
        navLinks[j].classList.remove("active");
      }
    }
  }

  /* ---------- 创建返回顶部按钮 ---------- */
  function createBackToTop() {
    // 如果页面中已有返回顶部按钮，则不重复创建
    if (document.querySelector(".back-to-top")) {
      initBackToTopScroll();
      return;
    }

    var btn = document.createElement("button");
    btn.className = "back-to-top";
    btn.setAttribute("aria-label", "返回顶部");
    btn.innerHTML = "&#8593;"; // 向上箭头
    document.body.appendChild(btn);

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    initBackToTopScroll();
  }

  function initBackToTopScroll() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;

    var scrollThreshold = 300;

    // 使用 throttle 避免频繁触发
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (window.pageYOffset > scrollThreshold) {
            btn.classList.add("visible");
          } else {
            btn.classList.remove("visible");
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    // 初始检查（页面刷新时可能已经滚动）
    if (window.pageYOffset > scrollThreshold) {
      btn.classList.add("visible");
    }
  }
})();
