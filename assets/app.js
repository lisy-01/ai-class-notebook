(() => {
  "use strict";

  const chapters = [...document.querySelectorAll(".chapter")];
  const lessonLinks = [...document.querySelectorAll(".lesson-link")];
  const menuToggle = document.querySelector(".menu-toggle");
  const sidebarClose = document.querySelector(".sidebar-close");
  const sidebarScrim = document.querySelector(".sidebar-scrim");
  const searchDialog = document.querySelector("#searchDialog");
  const searchInput = document.querySelector("#searchInput");
  const searchResults = document.querySelector("#searchResults");
  const closeSearch = document.querySelector("#closeSearch");
  const searchTriggers = [...document.querySelectorAll(".search-trigger")];
  const toast = document.querySelector("#toast");
  const progressItems = [...document.querySelectorAll("[data-progress-item]")];
  const progressLabel = document.querySelector("#progressLabel");
  const progressBar = document.querySelector("#progressBar");
  const progressTrack = document.querySelector(".progress-track");
  const progressHint = document.querySelector("#progressHint");
  const storageKey = "ai-class-notebook-progress";

  let activeChapter = "chapter-1";
  let toastTimer;

  const getStoredProgress = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  };

  const saveProgress = () => {
    const checked = progressItems
      .filter((item) => item.checked)
      .map((item) => item.dataset.progressItem);
    localStorage.setItem(storageKey, JSON.stringify(checked));
  };

  const updateCheckGroups = () => {
    document.querySelectorAll(".knowledge-check").forEach((group) => {
      const checks = [...group.querySelectorAll("[data-progress-item]")];
      const checked = checks.filter((item) => item.checked).length;
      group.querySelector(".check-count").textContent = `${checked} / ${checks.length}`;
    });
  };

  const updateProgress = () => {
    const checked = progressItems.filter((item) => item.checked).length;
    const total = progressItems.length;
    const percentage = total ? (checked / total) * 100 : 0;

    progressLabel.textContent = `${checked} / ${total}`;
    progressBar.style.width = `${percentage}%`;
    progressTrack.setAttribute("aria-valuenow", String(checked));
    progressTrack.setAttribute("aria-valuemax", String(total));
    progressHint.textContent =
      checked === total
        ? "三节课的掌握检查全部完成。下一步：把网址发给同学并收集反馈。"
        : "勾选每节的“掌握检查”，进度会自动保存在本机。";

    updateCheckGroups();
  };

  const closeSidebar = () => {
    document.body.classList.remove("sidebar-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const openSidebar = () => {
    document.body.classList.add("sidebar-open");
    menuToggle.setAttribute("aria-expanded", "true");
    sidebarClose.focus();
  };

  const setChapter = (chapterId, options = {}) => {
    const target = document.querySelector(`#${chapterId}`);
    if (!target) return;

    activeChapter = chapterId;
    chapters.forEach((chapter) => {
      chapter.classList.toggle("is-active", chapter.id === chapterId);
    });
    lessonLinks.forEach((link) => {
      const isActive = link.dataset.chapter === chapterId;
      link.classList.toggle("is-active", isActive);
      link.setAttribute("aria-current", isActive ? "page" : "false");
    });

    document.title = `${target.dataset.title} | AI 课堂笔记本`;
    history.replaceState(null, "", `#${chapterId.replace("chapter-", "lesson-")}`);

    if (options.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.querySelector("#mainContent").focus({ preventScroll: true });
    }

    closeSidebar();
  };

  const showToast = (message) => {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 1800);
  };

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Some browsers only permit the legacy fallback inside a click handler.
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.width = "1px";
    textarea.style.height = "1px";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  };

  const searchIndex = chapters.map((chapter) => {
    const sections = [...chapter.querySelectorAll(".content-section")].map((section) => {
      const heading = section.querySelector("h2");
      const text = section.textContent.replace(/\s+/g, " ").trim();
      return {
        id: section.id,
        title: heading ? heading.textContent.trim() : "",
        text
      };
    });
    const title = chapter.dataset.title;
    return { chapterId: chapter.id, title, sections };
  });

  const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };
      return entities[character];
    });

  const highlightText = (text, query) => {
    const escaped = escapeHtml(text);
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escaped.replace(new RegExp(escapedQuery, "gi"), (match) => `<mark>${match}</mark>`);
  };

  const renderSearch = (query) => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      searchResults.innerHTML =
        '<p class="search-empty">输入关键词开始搜索，例如“Token”“API Key”或“GitHub Pages”。</p>';
      return;
    }

    const results = [];
    searchIndex.forEach((chapter) => {
      chapter.sections.forEach((section) => {
        const titleMatch = section.title.toLowerCase().includes(normalized);
        const textMatch = section.text.toLowerCase().includes(normalized);
        if (titleMatch || textMatch) {
          const index = section.text.toLowerCase().indexOf(normalized);
          const start = Math.max(0, index - 42);
          const snippet =
            index >= 0
              ? `${start > 0 ? "..." : ""}${section.text.slice(start, start + 125)}${
                  start + 125 < section.text.length ? "..." : ""
                }`
              : section.text.slice(0, 125);
          results.push({ ...section, chapterId: chapter.chapterId, chapterTitle: chapter.title, snippet });
        }
      });
    });

    if (!results.length) {
      searchResults.innerHTML = `<p class="search-empty">没有找到“${escapeHtml(
        query
      )}”。试试更短的关键词。</p>`;
      return;
    }

    searchResults.innerHTML = results
      .slice(0, 12)
      .map(
        (result) => `
          <button
            class="search-result"
            type="button"
            data-result-chapter="${result.chapterId}"
            data-result-section="${result.id}"
          >
            <small>${escapeHtml(result.chapterTitle)}</small>
            <strong>${highlightText(result.title, query)}</strong>
            <p>${highlightText(result.snippet, query)}</p>
          </button>
        `
      )
      .join("");
  };

  const openSearch = () => {
    if (!searchDialog.open) {
      searchDialog.showModal();
      document.body.classList.add("search-open");
      searchInput.focus();
      renderSearch(searchInput.value);
    }
  };

  const closeSearchDialog = () => {
    if (searchDialog.open) {
      searchDialog.close();
      document.body.classList.remove("search-open");
    }
  };

  lessonLinks.forEach((link) => {
    link.addEventListener("click", () => setChapter(link.dataset.chapter));
  });

  document.querySelectorAll("[data-go-chapter]").forEach((button) => {
    button.addEventListener("click", () => setChapter(button.dataset.goChapter));
  });

  menuToggle.addEventListener("click", openSidebar);
  sidebarClose.addEventListener("click", closeSidebar);
  sidebarScrim.addEventListener("click", closeSidebar);

  progressItems.forEach((item) => {
    item.addEventListener("change", () => {
      saveProgress();
      updateProgress();
    });
  });

  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", async () => {
      const container = button.closest(".code-block, .prompt-card, .skill-file");
      const code = container?.querySelector("pre code")?.textContent || "";
      if (!code) return;
      const copied = await copyText(code);
      if (copied) {
        button.querySelector("span").textContent = "已复制";
        showToast("已复制到剪贴板");
        window.setTimeout(() => {
          button.querySelector("span").textContent = "复制";
        }, 1500);
      } else {
        showToast("复制失败，请手动选择代码");
      }
    });
  });

  searchTriggers.forEach((trigger) => trigger.addEventListener("click", openSearch));
  closeSearch.addEventListener("click", closeSearchDialog);
  searchInput.addEventListener("input", (event) => renderSearch(event.target.value));

  searchDialog.addEventListener("click", (event) => {
    if (event.target === searchDialog) closeSearchDialog();
  });

  searchDialog.addEventListener("close", () => {
    document.body.classList.remove("search-open");
  });

  searchResults.addEventListener("click", (event) => {
    const result = event.target.closest("[data-result-section]");
    if (!result) return;
    closeSearchDialog();
    setChapter(result.dataset.resultChapter, { scroll: false });
    window.setTimeout(() => {
      document.querySelector(`#${result.dataset.resultSection}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 40);
  });

  document.querySelector("#printButton").addEventListener("click", () => window.print());

  document.addEventListener("keydown", (event) => {
    const isSearchShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (isSearchShortcut) {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") closeSidebar();
  });

  const storedProgress = getStoredProgress();
  progressItems.forEach((item) => {
    item.checked = storedProgress.includes(item.dataset.progressItem);
  });
  updateProgress();

  const hashMap = {
    "#lesson-1": "chapter-1",
    "#lesson-2": "chapter-2",
    "#lesson-3": "chapter-3"
  };
  if (hashMap[window.location.hash]) {
    setChapter(hashMap[window.location.hash], { scroll: false });
  }
})();
