"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const { t } = window.arenaLocale;
  const query = new URLSearchParams(location.search);
  const movie = $("match");
  const clock = (time) =>
    [Math.floor(time / 60), Math.floor(time % 60)].map((v) => String(v).padStart(2, "0")).join(":");
  const beats = [
    ["anchor", t("发射井", "The silo")],
    ["science", t("建厂", "Production")],
    ["study", t("科研", "Research")],
    ["place", t("投巢", "Deployment")],
    ["flight", t("进攻", "The swarm")],
    ["finish", t("决胜", "Final attack")],
  ].map(([slug, title]) => ({ at: window.LESSON.find((c) => c.slug === slug).at, title }));
  for (const c of beats) {
    const button = document.createElement("button");
    button.dataset.at = c.at;
    const time = document.createElement("span");
    time.className = "mono";
    time.textContent = clock(c.at);
    button.append(time, c.title);
    $("chapters").append(button);
  }
  function mark() {
    const i = beats.filter((c) => c.at <= movie.currentTime).length - 1;
    Array.from($("chapters").children).forEach((b, j) =>
      b.setAttribute("aria-current", String(i === j)),
    );
  }
  movie.addEventListener("timeupdate", mark);
  mark();
  for (const b of document.querySelectorAll("[data-at]")) {
    const at = Number(b.dataset.at);
    const label = b.querySelector(".scene-time");
    if (label) label.textContent = clock(at);
    b.onclick = () => {
      movie.currentTime = at;
      movie.play().catch(() => {});
      if (label) $("playback").scrollIntoView();
    };
  }
  const game = window.FORGE.games.find((g) => g.id === "P0-00A");
  const attackers = Array.from(document.querySelectorAll(".attacker button"));
  let attacker = query.get("attacker") === "1" ? 1 : 0;
  function showDeployment(side) {
    attacker = side;
    const events = game.events[side];
    const time = events[0][0];
    const first = events.filter((e) => e[0] === time);
    attackers.forEach((b, i) => b.setAttribute("aria-pressed", String(i === side)));
    document.querySelector(".target").textContent =
      attackers[1 - side].textContent + t(" 的发射井", "’s silo");
    const edges = [];
    document.querySelectorAll(".deployment .edge").forEach((edge, i) => {
      const count = first.filter((e) => e[2] === "NESW"[i]).length;
      edge.textContent = count || "";
      if (count) edges.push(t("北东南西"[i], ["North", "East", "South", "West"][i]) + " " + count);
    });
    $("distribution").textContent = edges.join(" · ");
    $("first-wave").textContent = clock(time) + " · " + first.length + t(" 座虫巢", " nests");
  }
  attackers.forEach((b, i) => (b.onclick = () => showDeployment(i)));
  showDeployment(attacker);
  const start = Number(query.get("at"));
  if (start > 0) movie.currentTime = start;
  if (query.get("play") === "1") movie.play().catch(() => {});
  const speed = Number(query.get("rate"));
  if (speed >= 0.25 && speed <= 4) movie.playbackRate = speed;
  window.addEventListener("arena-language", ({ detail: { url } }) => {
    for (const [key, v] of Object.entries({
      at: movie.currentTime,
      play: +!movie.paused,
      rate: movie.playbackRate,
      attacker,
    }))
      url.searchParams.set(key, v);
    if (!url.hash && window.scrollY > 0)
      url.hash = $("rules").getBoundingClientRect().top < innerHeight / 2 ? "rules" : "playback";
  });
})();
