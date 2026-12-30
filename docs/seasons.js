// Shared by the season pages and both editions of the match guide.
// Carry the preference in links too, since file: storage can be per document.
(() => {
  const page = new URL(location.href);
  const key = "factorio-arena.language";
  const valid = (l) => l === "zh" || l === "en";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {}
  const explicit = page.searchParams.get("lang");
  const guide = /\/guide(-zh)?\.html$/.test(page.pathname);
  const lang = valid(explicit)
    ? explicit
    : page.pathname.endsWith("/guide-zh.html")
      ? "zh"
      : valid(saved)
        ? saved
        : "en";
  const chinese = lang === "zh";
  const opposite = chinese ? "en" : "zh";
  const guidePath = (l) => (l === "zh" ? "guide-zh.html" : "guide.html");
  const remember = (l) => {
    try {
      localStorage.setItem(key, l);
    } catch {}
  };
  function setLanguage(url, l) {
    url.searchParams.set("lang", l);
    if (/\/guide(-zh)?\.html$/.test(url.pathname))
      url.pathname = url.pathname.replace(/[^/]+$/, guidePath(l));
    return url;
  }
  if (guide && !page.pathname.endsWith("/" + guidePath(lang))) {
    location.replace(setLanguage(page, lang));
    window.arenaLocale = { setup: () => {} };
    return;
  }
  document.documentElement.lang = chinese ? "zh-CN" : "en";
  if (valid(explicit) || page.pathname.endsWith("/guide-zh.html")) remember(lang);
  window.arenaLocale = { lang, t: (zh, en) => (chinese ? zh : en) };
  function setup() {
    const slot = document.querySelector("[data-locale]");
    if (!slot) return;
    slot.setAttribute("aria-label", chinese ? "页面语言" : "Page language");
    for (const [l, name] of [
      ["zh", "中文"],
      ["en", "EN"],
    ]) {
      const active = l === lang;
      const item = document.createElement(active ? "span" : "a");
      item.lang = l === "zh" ? "zh-CN" : "en";
      item.textContent = name;
      item.title = l === "zh" ? "中文" : "English";
      if (active) item.setAttribute("aria-current", "true");
      else {
        item.id = guide ? "language" : "lang";
        item.hreflang = item.lang;
        item.href = setLanguage(new URL(location.href), opposite).href;
        item.addEventListener("click", () => {
          const url = setLanguage(new URL(location.href), opposite);
          const detail = { url };
          window.dispatchEvent(new CustomEvent("arena-language", { detail }));
          item.href = url.href;
          remember(opposite);
        });
      }
      slot.append(item);
    }
    for (const a of document.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href");
      if (
        a.closest("[data-locale]") ||
        !/^(?:(?:\.\.?\/|season1\/|showcase\/)*(?:index|details|skills|guide(?:-zh)?)\.html|\?field=)/.test(
          href,
        )
      )
        continue;
      a.href = setLanguage(new URL(a.href), lang).href;
    }
    for (const el of document.querySelectorAll("[data-" + lang + "]"))
      el.textContent = el.dataset[lang];
    const labels = chinese
      ? {
          Video: "视频",
          "Match footage": "对局实录",
          "Play or pause": "播放或暂停",
          "Video position": "视频进度",
          "Left factory": "左侧工厂",
          "Right factory": "右侧工厂",
          Close: "关闭",
          Match: "比赛",
          "First agent": "第一位选手",
          "Second agent": "第二位选手",
          Stage: "赛别",
          "Chart metric": "对比指标",
          Snapshot: "时间点",
          Player: "选手",
          "Training budget": "训练投入",
          "Close film": "关闭短片",
          "Close blueprint": "关闭蓝图",
          "Placement number": "放置序号",
          "Next placement": "下一件",
          "Previous placement": "上一件",
          "Pieces per second": "每秒放置数",
          "Rush blueprint reveal followed by Steam match footage": "Rush 蓝图演示及比赛实录",
          "Ranked wins and losses by opponent": "排位赛胜负矩阵",
          "Selected metric over game time": "指标随时间的变化",
          "Blueprint placement order with the most recent piece highlighted":
            "蓝图放置顺序，最新部件已高亮",
        }
      : { 选择对局: "Choose match", 播放或暂停: "Play or pause", 时间点: "Match time" };
    for (const el of document.querySelectorAll("[aria-label]")) {
      const key = el.getAttribute("aria-label");
      if (labels[key]) el.setAttribute("aria-label", labels[key]);
    }
  }
  window.arenaLocale.setup = setup;
})();
