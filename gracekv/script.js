const root = document.documentElement;
const isChinese = root.lang.startsWith("zh");
const localize = (en, zh) => (isChinese ? zh : en);
const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const theme = $(".theme");
const sections = all(".section");
const sectionLinks = all("[data-section-link]");
const language = $(".language");
const alternate = language.getAttribute("href");

function applyTheme(mode) {
  const dark = mode === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  theme.title = dark
    ? localize("Switch to light mode", "切换到浅色模式")
    : localize("Switch to dark mode", "切换到深色模式");
  theme.setAttribute("aria-label", theme.title);
  $('meta[name="theme-color"]').content = dark ? "#191a1b" : "#faf9f5";
}
applyTheme(root.dataset.theme);
theme.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  try {
    localStorage.setItem("yuzhe-site-theme", root.dataset.theme);
  } catch {}
});
window.addEventListener("pageshow", () => {
  try {
    applyTheme(localStorage.getItem("yuzhe-site-theme"));
  } catch {}
});
window.addEventListener("storage", (ev) => {
  if (ev.key === "yuzhe-site-theme") applyTheme(ev.newValue);
});
language.addEventListener("click", () => {
  try {
    localStorage.setItem("yuzhe-site-language", isChinese ? "en" : "zh");
  } catch {}
});

function highlightSection() {
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
  let current = sections.filter((sec) => sec.getBoundingClientRect().top <= 155).at(-1)?.id;
  if (atEnd) current = "citation";
  for (const a of sectionLinks) {
    if (a.dataset.sectionLink === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
  language.href = alternate + (current ? "#" + current : "");
}
let scheduled = false;
function refresh() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    highlightSection();
    scheduled = false;
  });
}
window.addEventListener("scroll", refresh, { passive: true });
window.addEventListener("resize", refresh);
all("details").forEach((d) => d.addEventListener("toggle", refresh));
highlightSection();

// The teaching example has a fixed illustrative priority order, not measured data.
const range = $("#budget");
const cells = all("[data-rank]");
function showBudget() {
  const value = range.valueAsNumber;
  cells.forEach((cell) => cell.classList.toggle("filled", Number(cell.dataset.rank) <= value));
  $("#budget-value").textContent = value + " / " + cells.length;
  range.setAttribute("aria-valuetext", localize(value + " of 48 entries", "共 48 格，已分配 " + value + " 个条目"));
  range.style.setProperty("--fill", (100 * (value - 1)) / (cells.length - 1) + "%");
}
range.addEventListener("input", showBudget);
showBudget();

// The published values stay in the table. Ratios are calculated from its raw scores.
// The figure presents few-shot, multi-doc, summarization and single-doc in that order.
const table = $(".table-wrap table");
const bars = all(".retention-row");
const ratios = all("[data-ratio]");
const rows = [3, 1, 2, 0].map((i) => table.tBodies[0].rows[i]);
function showRetention(selected) {
  const col = ratios.indexOf(selected) + 2;
  const ratio = selected.dataset.ratio;
  ratios.forEach((b) => b.setAttribute("aria-pressed", String(b === selected)));
  for (const row of table.rows) {
    Array.from(row.cells).forEach((cell, i) => cell.classList.toggle("selected", i === col));
  }
  bars.forEach((row, i) => {
    const score = Number(rows[i].cells[col].textContent);
    const full = Number(rows[i].cells[1].textContent);
    const percent = ((score / full) * 100).toFixed(1) + "%";
    row.querySelector("strong").textContent = percent;
    row.querySelector("b").style.setProperty("--retention", percent);
  });
  $("#retention-title").textContent = localize(
    "Share of FullKV score at " + ratio + "×",
    ratio + " 倍压缩下的得分保留比例",
  );
}
ratios.forEach((b) => b.addEventListener("click", () => showRetention(b)));
showRetention(ratios.at(-1));
$(".ratios").addEventListener("click", (event) => {
  if (!event.target.closest("[data-ratio]")) return;
  const scroller = $(".scroll-table");
  const cell = table.querySelector("th.selected");
  if (cell && scroller.scrollWidth > scroller.clientWidth) {
    const left = cell.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollLeft = left - (scroller.clientWidth + table.rows[0].cells[0].offsetWidth - cell.offsetWidth) / 2;
  }
});

const viewer = $("#viewer");
if (viewer.showModal) {
  const image = viewer.querySelector("img");
  all(".enlarge").forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      viewer.querySelector(".original").href = link.href;
      image.classList.remove("expanded");
      viewer.showModal();
    }),
  );
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });
  image.addEventListener("click", (e) => {
    const bounds = image.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    image.classList.toggle("expanded");
    const pane = image.parentElement;
    pane.scrollTo(image.offsetWidth * x - pane.clientWidth / 2, image.offsetHeight * y - pane.clientHeight / 2);
  });
}
const citation = $("#bibtex");
for (const button of all("[data-copy-citation]")) {
  const label = button.querySelector("[data-copy-label]");
  const initial = label.textContent;
  const icon = button.querySelector("use");
  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      icon.setAttribute("href", "#icon-check");
      label.textContent = localize("Copied", "已复制");
    } catch {
      location.hash = "citation";
      const selection = getSelection();
      const r = document.createRange();
      r.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(r);
      $(".bibtex-block [data-copy-label]").textContent = localize("Select and copy", "请手动复制");
      setTimeout(() => ($(".bibtex-block [data-copy-label]").textContent = localize("Copy", "复制")), 3000);
    }
    reset = setTimeout(() => {
      icon.setAttribute("href", "#icon-copy");
      label.textContent = initial;
    }, 2000);
  });
}

if (location.hostname === "yz-liu-creater.github.io") {
  const counter = document.createElement("script");
  counter.dataset.goatcounter = "https://yuzheliu.goatcounter.com/count";
  counter.src = "https://gc.zgo.at/count.js";
  counter.async = true;
  document.head.append(counter);
}

const frontierDemo = document.querySelector("[data-frontier-demo]");
const frontierButtons = Array.from(document.querySelectorAll("[data-frontier-level]"));
const frontierTitle = document.querySelector("[data-frontier-title]");
const frontierCount = document.querySelector("[data-frontier-count]");
const frontierDescription = document.querySelector("[data-frontier-description]");

const frontierStates = isChinese
  ? {
      0: {
        title: "丢弃：空前沿",
        count: "0 个条目",
        description: "根节点没有被纳入，因此这个层—头组合不会为该语义槽写入任何物理条目。",
      },
      1: {
        title: "有覆盖：一个粗粒度原型",
        count: "1 个条目",
        description: "一个已存储的原型让整个语义槽仍可被访问，但局部 token 细节被合并。",
      },
      3: {
        title: "混合局部分辨率",
        count: "3 个条目",
        description: "三个互不重叠的前沿节点把更多细节分配给关键区域，同时让其余部分保持粗粒度。",
      },
      8: {
        title: "精确：token 级叶节点",
        count: "8 个条目",
        description: "每个叶节点都保存原始 K/V 对；完全展开后可精确恢复未压缩的语义槽。",
      },
    }
  : {
      0: {
        title: "Dropped: empty frontier",
        count: "0 entries",
        description: "No root was admitted, so this slot writes no physical entry for this layer-head pair.",
      },
      1: {
        title: "Coverage: one coarse prototype",
        count: "1 entry",
        description: "One stored prototype keeps the whole slot addressable, but local token detail is merged.",
      },
      3: {
        title: "Mixed local resolution",
        count: "3 entries",
        description:
          "Three non-overlapping frontier nodes spend more detail on one region while keeping the rest coarse.",
      },
      8: {
        title: "Exact: token-level leaves",
        count: "8 entries",
        description: "Every leaf stores its original K/V pair. Full expansion recovers the uncompressed slot exactly.",
      },
    };

function setFrontierLevel(level) {
  const normalizedLevel = String(level);
  const state = frontierStates[normalizedLevel];
  if (!frontierDemo || !state) return;

  frontierDemo.dataset.level = normalizedLevel;
  if (frontierTitle) frontierTitle.textContent = state.title;
  if (frontierCount) frontierCount.textContent = state.count;
  if (frontierDescription) frontierDescription.textContent = state.description;

  frontierButtons.forEach((button) => {
    const selected = button.dataset.frontierLevel === normalizedLevel;
    button.setAttribute("aria-checked", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
}

frontierButtons.forEach((button) => {
  button.addEventListener("click", () => setFrontierLevel(button.dataset.frontierLevel));
  button.addEventListener("keydown", (event) => {
    const currentIndex = frontierButtons.indexOf(button);
    let nextIndex = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % frontierButtons.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + frontierButtons.length) % frontierButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = frontierButtons.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextButton = frontierButtons[nextIndex];
    setFrontierLevel(nextButton.dataset.frontierLevel);
    nextButton.focus();
  });
});
