const translations = {
  en: {
    "nav.about": "About",
    "nav.researchs": "Researchs",
    "nav.projects": "Projects",
    "nav.blogs": "Blogs",
    "nav.friends": "Friends",
    "friends.exchange": "Exchange links",
    "friends.instructions": "To add my site to your links page, copy the details below.",
    "friends.copy": "Copy",
    "friends.manual": "Text selected. Copy it manually.",
    "nav.label": "Main navigation",
    "nav.skip": "Skip to content",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "action.email": "Email",
    "action.copy": "Copy email address",
    "action.copied": "Copied",
    "action.manual": "Select and copy the address",
    "action.top": "Back to top",
    "action.enlarge": "View full portrait",
    "action.close": "Close portrait",
    "home.photo": "Yuzhe Liu holding a camera",
    "home.school": "Tsinghua University",
    "home.study": "I’m an undergraduate studying Computer Science and Finance at {school}.",
    "home.focus": "At {lab}, I study how large language models can store and reuse long contexts more efficiently.",
    "home.selected": "Selected work",
    "work.paper": "Research",
    "work.project": "Project",
    "work.acct": "Asymmetric cross-LLM context transfer",
    "work.gracekv": "KV cache compression under a fixed budget",
    "work.data": "Predicting 28-day U.S. stock returns",
    "entry.researchs.title":
      "Every Cache Entry Earns Its Place: Global Allocation of Resolution and Coverage for KV Cache Compression",
    "entry.researchs.acct.title": "ACCT: Asymmetric Cross-LLM Context Transfer",
    "entry.projects.kicker": "Data Mining Course Project",
    "entry.projects.title": "DataCrunch-2 Stock Return Prediction",
    "entry.projects.link": "View repository",
    "entry.researchs.copy":
      "As a co-first author, I helped develop GraceKV. Given a fixed memory budget, it decides which parts of a context to keep and how precisely to store them across layers and KV heads. It runs entirely on the GPU without additional training. At 128× compression, the amount of performance retained varies by task.",
    "entry.researchs.acct.copy":
      "As a principal researcher on ACCT, I worked on transferring context between language models of different sizes within the same family. ACCT selects tokens relevant to a query, distributes a shared cache budget across the target model’s layers and heads, and transforms the source cache into a sparse target cache. The target model can then skip reprocessing the original context.",
    "entry.researchs.paper": "Read paper",
    "entry.researchs.project": "Project page",
    "entry.projects.copy":
      "For the CrunchDAO DataCrunch-2 challenge, I used anonymized features to predict U.S. stock returns over the next 28 days. I compared models using rolling validation with a gap between training and validation periods. The Extra Trees model placed 186th with a score of 0.0556.",
    "empty.blogs": "No posts yet.",
  },
  zh: {
    "nav.about": "关于",
    "nav.researchs": "研究",
    "nav.projects": "项目",
    "nav.blogs": "博客",
    "nav.friends": "友链",
    "friends.exchange": "交换友链",
    "friends.instructions": "想添加本站为友链，可以直接复制下面的信息。",
    "friends.copy": "复制",
    "friends.manual": "已选中友链信息，请手动复制",
    "nav.label": "主导航",
    "nav.skip": "跳到正文",
    "theme.toDark": "切换到深色模式",
    "theme.toLight": "切换到浅色模式",
    "action.email": "邮箱",
    "action.copy": "复制邮箱地址",
    "action.copied": "已复制",
    "action.manual": "请选择并复制邮箱地址",
    "action.top": "回到顶部",
    "action.enlarge": "查看完整照片",
    "action.close": "关闭照片",
    "home.photo": "手持相机的刘宇哲",
    "home.school": "清华大学",
    "home.study": "我在{school}攻读计算机与金融双学位。",
    "home.focus": "我在 {lab} 研究如何让大语言模型更高效地存储和复用长上下文。",
    "home.selected": "代表作",
    "work.paper": "研究",
    "work.project": "项目",
    "work.acct": "非对称跨模型上下文迁移",
    "work.gracekv": "固定预算下的 KV 缓存压缩",
    "work.data": "美股 28 天收益预测",
    "entry.researchs.title": "每个缓存条目各得其所：面向 KV 缓存压缩的分辨率与覆盖度全局分配",
    "entry.researchs.acct.title": "ACCT：非对称跨大语言模型上下文迁移",
    "entry.projects.kicker": "数据挖掘课程大作业",
    "entry.projects.title": "DataCrunch-2 股票收益预测",
    "entry.projects.link": "查看 GitHub 仓库",
    "entry.researchs.copy":
      "作为共同第一作者，我参与提出了 GraceKV。在固定的缓存预算下，它为不同层和 KV 头分配空间，决定保留哪些上下文，以及用多高的精度存储。整个过程在 GPU 上完成，无需额外训练。在 128 倍压缩的压力测试中，不同任务的性能损失有所差异。",
    "entry.researchs.acct.copy":
      "作为主要研究者，我参与提出了 ACCT，让同一模型家族中不同规模的模型能够复用上下文计算。ACCT 先选出与查询有关的词元，再为目标模型的各层和注意力头分配缓存预算，将源模型的 KV 缓存转换为稀疏的目标缓存。这样，目标模型就无需重新处理原始上下文。",
    "entry.researchs.paper": "阅读论文",
    "entry.researchs.project": "项目主页",
    "entry.projects.copy":
      "在 CrunchDAO DataCrunch-2 项目中，我用匿名化特征预测美股未来 28 天的收益。我用滚动验证比较不同模型，在训练期和验证期之间留出隔离期。最终使用的 Extra Trees 模型以 0.0556 的得分位列第 186 名。",
    "empty.blogs": "还没有公开的文章。",
  },
};

const root = document.documentElement;
const { body } = document;
const themeStorageKey = "yuzhe-site-theme";
const languageStorageKey = "yuzhe-site-language";
const themeButton = document.querySelector(".theme");
const langButton = document.querySelector(".lang");
const copyButton = document.querySelector(".copy");
const address = document.querySelector(".address a");
let language;

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Keep the controls usable when storage is blocked.
  }
}
function label(el, text) {
  el.setAttribute("aria-label", text);
  el.title = text;
}
function themeLabel() {
  label(themeButton, translations[language][root.dataset.theme === "dark" ? "theme.toLight" : "theme.toDark"]);
}

function applyLanguage(lang) {
  language = lang;
  const strings = translations[lang];
  const zh = lang === "zh";
  root.lang = zh ? "zh-CN" : "en";
  document.title = zh ? body.dataset.titleZh : body.dataset.titleEn;
  document.querySelector('meta[name="description"]').content = zh
    ? body.dataset.descriptionZh
    : body.dataset.descriptionEn;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = strings[el.dataset.i18n];
  });
  document.querySelectorAll("[data-label]").forEach((el) => {
    const value = strings[el.dataset.label];
    el.setAttribute("aria-label", value);
    if (el.matches("button, a")) el.title = value;
  });
  // Language-specific word order, while keeping emphasized names as text.
  document.querySelectorAll("[data-bio]").forEach((el) => {
    const [start, name, end] = strings[el.dataset.bio].split(/[{}]/);
    const strong = document.createElement("strong");
    strong.textContent = name === "school" ? strings["home.school"] : "THU College AI ΔI Lab";
    el.replaceChildren(start, strong, end);
  });
  document.querySelectorAll("[data-portrait]").forEach((img) => (img.alt = strings["home.photo"]));
  const project = document.querySelector("[data-grace]");
  if (project) project.href = zh ? "gracekv/zh.html" : "gracekv/index.html";
  langButton.textContent = zh ? "EN" : "中文";
  langButton.lang = zh ? "en" : "zh-CN";
  label(langButton, zh ? "EN · Switch to English" : "切换到中文");
  document.querySelectorAll('[role="status"]').forEach((el) => (el.textContent = ""));
  themeLabel();
}
function initPreferences() {
  const saved = readPreference(languageStorageKey);
  const isChinese = (navigator.languages || [navigator.language]).some((locale) => /^zh/i.test(locale));
  root.dataset.theme = readPreference(themeStorageKey) === "dark" ? "dark" : "light";
  applyLanguage(saved === "zh" || saved === "en" ? saved : isChinese ? "zh" : "en");
}
initPreferences();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) initPreferences();
});
window.addEventListener("storage", (event) => {
  if ([themeStorageKey, languageStorageKey, null].includes(event.key)) initPreferences();
});
langButton.addEventListener("click", () => {
  applyLanguage(language === "zh" ? "en" : "zh");
  savePreference(languageStorageKey, language);
});
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  savePreference(themeStorageKey, root.dataset.theme);
  themeLabel();
});

function bindCopy(button, source, status, manualKey) {
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      status.textContent = translations[language]["action.copied"];
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = translations[language][manualKey];
    }
    timer = setTimeout(() => (status.textContent = ""), 2300);
  });
}

bindCopy(copyButton, address, document.querySelector('.address [role="status"]'), "action.manual");
const snippet = document.querySelector(".link-snippet");
if (snippet) {
  bindCopy(
    snippet.querySelector(".copy-link"),
    snippet.querySelector("code"),
    snippet.querySelector('[role="status"]'),
    "friends.manual",
  );
}

const portrait = document.querySelector(".portrait");
const lightbox = document.querySelector("#lightbox");
if (portrait && lightbox?.showModal) {
  portrait.setAttribute("aria-haspopup", "dialog");
  portrait.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lightbox.showModal();
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

// Local file previews need an explicit filename for directory links.
if (location.protocol === "file:") {
  const friendsLink = document.querySelector('nav [data-i18n="nav.friends"]');
  friendsLink.href = body.dataset.page === "friends" ? "index.html" : "friends/index.html";
}

document.querySelectorAll(".avatar img").forEach((img) => {
  // Show the initials underneath if the avatar host is unavailable.
  const fallback = () => img.remove();
  img.addEventListener("error", fallback, { once: true });
  if (img.complete && !img.naturalWidth) fallback();
});

// Do not count local previews.
if (location.hostname === "yz-liu-creater.github.io") {
  const counter = document.createElement("script");
  counter.dataset.goatcounter = "https://yuzheliu.goatcounter.com/count";
  counter.src = "https://gc.zgo.at/count.js";
  counter.async = true;
  document.head.append(counter);
}
