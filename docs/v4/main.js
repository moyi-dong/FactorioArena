"use strict";
const { t, lang } = window.arenaLocale,
  zh = lang === "zh";
const $ = (id) => document.getElementById(id),
  query = new URLSearchParams(location.search),
  comparison = window.arenaComparison,
  data = comparison ? comparison.season(window.arenaV5, query) : window.arenaV4,
  archive = data.replays || window.replays,
  vendors = query.get("field") === "6",
  expanded = true;
const names = {
  sol: "GPT-6.2 Sol",
  astra: "GPT-6.3 Astra",
  luna: "GPT-6 Luna",
  deepseek: "DeepSeek Flash",
  argon: "Gemini 4 Argon",
  hydrogen: "Gemini 4 Hydrogen",
  kimi: "Kimi K3.1 Pro",
  qwen: "Qwen4 Max",
  glm: "GLM-5.4",
  ranged: t("远程陪练", "Ranged"),
  dsnew: t("DeepSeek 强攻", "DeepSeek Rush"),
  ggnew: t("Hydrogen 持久战", "Hydrogen Siege"),
  sol10: t("Sol 陪练", "Sol benchmark"),
};
const shortNames = {
  sol: "Sol",
  astra: "Astra",
  luna: "Luna",
  deepseek: "DS Flash",
  argon: "Argon",
  hydrogen: "Hydrogen",
  kimi: "Kimi",
  qwen: "Qwen",
  glm: "GLM",
};
const { ratings, scores, groups } = data.upgraded || data.initial;
const board = Object.keys(ratings)
  .sort((a, b) => ratings[b] - ratings[a])
  .map((id) => ({
    id,
    elo: ratings[id],
    w: scores[id].win || 0,
    l: scores[id].loss || 0,
    u: scores[id].draw || 0,
  }));
const D = {
  board,
  games: {},
  count: { R: data.upgraded ? data.rank : 144 },
  harness: {},
};
for (const p of board)
  D.harness[p.id] =
    data.models[p.id][0] === "OpenAI" ? "Codex CLI" : "Penguin MMSP";
const snapshot = (values) =>
  Object.fromEntries(archive.keys.map((k, i) => [k, values[i]]));
for (const [rawId, seed, north, nv, south, sv, outcome, , path] of data.games) {
  const id = rawId.replace(/^L-/, "R-");
  const samples = archive.frames[rawId];
  let frames;
  D.games[id] = {
    id,
    seed,
    north,
    south,
    nv,
    sv,
    get frames() {
      return (frames ??= samples.map(([t, ...values]) => ({
        t,
        north: snapshot(values),
        south: snapshot(values.slice(archive.keys.length)),
      })));
    },
    duration: samples.at(-1)[0],
    winner: outcome === "draw" ? null : outcome === "north" ? north : south,
    path,
  };
}
document.body.classList.add("expanded");

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const fmt = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)]
    .map((x) => ("0" + x).slice(-2))
    .join(":");
const option = (key, title) =>
  `<option value="${esc(key)}">${esc(title)}</option>`;
const movie = $("movie"),
  modal = $("screen");
function play(src) {
  $("hero")?.pause();
  movie.src = src;
  modal.showModal();
  movie.play().catch(() => {});
}
modal.onclose = () => {
  movie.pause();
  movie.removeAttribute("src");
  movie.load();
};

function openDetail(section, values) {
  const url = new URL("details.html", location.href);
  const state = new URLSearchParams(location.search);
  for (const key of ["field", "mode", "round", "lines"])
    if (state.has(key)) url.searchParams.set(key, state.get(key));
  for (const [key, value] of Object.entries({ lang, ...values }))
    url.searchParams.set(key, value);
  url.hash = section;
  location.assign(url);
}
function openSkill(player, version = data.champ[player] || 0) {
  openDetail("lab", { player, version });
}
function initRankings() {
  $("fields").children[vendors ? 1 : 0].setAttribute("aria-current", "page");
  $("watch").onclick = () =>
    play(comparison ? `forge/match-${lang}.mp4` : "media/film.mp4");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) $("hero").pause();
  $("numbers").textContent =
    D.count.R +
    t(" 场排位 / ", " RANKED / ") +
    D.board.reduce((v, p) => v + p.w, 0) +
    t(" 场分出胜负", " DECIDED");

  const vendorNames = {
    阿里: "Alibaba",
    月之暗面: "Moonshot AI",
    智谱: "Zhipu AI",
  };
  const ranking = !vendors
    ? board
    : groups.map((group) => {
        const records = data.games.filter(
          ([id, , a, , b]) =>
            /^[LR]-/.test(id) &&
            group.members.includes(a) !== group.members.includes(b),
        );
        const w = records.filter(
          ([, , a, , b, , winner]) =>
            winner !== "draw" &&
            group.members.includes(winner === "north" ? a : b),
        ).length;
        const u = records.filter((g) => g[6] === "draw").length;
        return {
          id: board.find((p) => group.members.includes(p.id)).id,
          label: zh ? group.name : vendorNames[group.name] || group.name,
          sub: group.members.map((n) => shortNames[n]).join(" · "),
          elo: group.elo,
          w,
          l: records.length - w - u,
          u,
        };
      });
  const minElo = vendors ? 800 : 1000;
  const maxElo = Math.ceil(ranking[0].elo / 100) * 100;
  $("floor").textContent = minElo;
  if (vendors) {
    $("model-key").textContent = t("厂商 / 模型", "VENDOR / MODELS");
    $("numbers").textContent =
      groups.reduce((s, g) => s + g.count, 0) / 2 +
      t(" 场跨厂对局", " CROSS-VENDOR GAMES");
  }
  $("scale").textContent = maxElo;
  $("rank").innerHTML = ranking
    .map(
      (
        p,
        i,
      ) => `<button class="row entrant" data-player="${p.id}" title="${t("查看策略", "Inspect skills")}">
  <span class="index">0${i + 1}</span><span><b>${p.label || names[p.id]}</b><small>${p.sub || D.harness[p.id]}</small></span>
  <div class="track" style="--base:${(100 * (1500 - minElo)) / (maxElo - minElo)}%"><div class="fill" style="width:${(100 * (p.elo - minElo)) / (maxElo - minElo)}%"></div></div>
  <span class="rating">${Math.round(p.elo)}</span><span>${p.w}</span><span>${p.l}</span><span>${p.u}</span><span>${comparison ? "↗" : "↘"}</span></button>`,
    )
    .join("");
  $("rank").onclick = (e) => {
    let item = e.target.closest("[data-player]");
    if (item) {
      if (!$("lab")) return openSkill(item.dataset.player);
      $("player").value = item.dataset.player;
      $("player").dispatchEvent(new Event("change"));
      $("lab").scrollIntoView();
    }
  };
  const ranked = Object.values(D.games).filter(
    (g) => g.id.startsWith("R") || (data.withMaps && g.id.startsWith("M")),
  );
  const record = (a, b) => {
    const games = ranked.filter(
      (g) =>
        (g.north === a && g.south === b) || (g.north === b && g.south === a),
    );
    const count = (n) => games.filter((g) => g.winner === n).length;
    const w = count(a),
      l = count(b),
      u = count(null);
    return {
      games,
      w,
      l,
      u,
      score: zh
        ? `${w} 胜 · ${l} 负 · ${u} 未决`
        : [
            w + (w === 1 ? " win" : " wins"),
            l + (l === 1 ? " loss" : " losses"),
            u + " unresolved",
          ].join(" · "),
    };
  };
  function gridCell(a, b) {
    if (a === b) return '<td class="self" aria-label="Same player">—</td>';
    const { w, l, u, score } = record(a, b);
    const label = esc(names[a] + t(" 对 ", " vs ") + names[b] + " · " + score);
    const tone = w === l ? "equal" : w > l ? "positive" : "negative";
    const margin = Math.abs(w - l);
    return `<td><button class="${tone} ${margin >= 7 ? "strong" : ""}" style="--shade:${16 + margin * 8}%" data-a="${a}" data-b="${b}" title="${label}" aria-label="${label}" aria-controls="head-to-head">
      <b>${w}<em>–</em>${l}</b>${u ? `<span>${u} ${t("未决", "U")}</span>` : ""}
    </button></td>`;
  }
  $("grid").innerHTML =
    '<thead><tr><th scope="col">' +
    t("胜负", "W–L") +
    "</th>" +
    D.board
      .map(
        (p) =>
          `<th scope="col" title="${names[p.id]}"><span>${shortNames[p.id]}</span></th>`,
      )
      .join("") +
    "</tr></thead><tbody>" +
    D.board
      .map(
        ({ id }) =>
          `<tr><th scope="row" aria-label="${names[id]}"><span>${names[id]}</span><span class="compact-name">${shortNames[id]}</span></th>${D.board.map((p) => gridCell(id, p.id)).join("")}</tr>`,
      )
      .join("") +
    "</tbody>";

  if (comparison) comparison.download();
  else $("matrix-download").href = "v4/matrix-" + lang + ".png";
  $("matrix-count").textContent =
    ranked.length +
    (data.withMaps ? t(" 场对战", " GAMES") : t(" 场排位赛", " RANKED GAMES"));
  $("grid").onclick = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    $("first").value = button.dataset.a;
    $("head-to-head").open = true;
    pickRival(button.dataset.b);
    $("head-to-head").scrollIntoView({ block: "nearest" });
    $("head-to-head").querySelector("summary").focus({ preventScroll: true });
  };
  function highlightPair() {
    const a = $("first").value,
      b = $("second").value;
    for (const btn of $("grid").querySelectorAll("button")) {
      btn.classList.toggle(
        "picked",
        $("head-to-head").open && btn.dataset.a === a && btn.dataset.b === b,
      );
    }
  }
  $("head-to-head").ontoggle = highlightPair;

  // The left column always puts the selected first player on the north side.
  function showPair() {
    const a = $("first").value,
      b = $("second").value;
    const { games, score } = record(a, b);
    $("pair-score").textContent = score;
    highlightPair();
    const cell = (g) => {
      const result = !g.winner
        ? t("未决", "Unresolved")
        : g.winner === a
          ? t("胜", "Win")
          : t("负", "Loss");
      return `<button data-match="${g.id}" title="${t("查看", "Inspect")} ${g.id}"><b>${result}</b> ${fmt(g.duration)} ↗</button>`;
    };
    $("pair-games").innerHTML =
      (zh
        ? '<div class="mono muted">地图</div><div class="mono muted">北方</div><div class="mono muted">南方</div>'
        : '<div class="mono muted">MAP</div><div class="mono muted">AS NORTH</div><div class="mono muted">AS SOUTH</div>') +
      [...new Set(games.map((g) => g.seed))]
        .sort((x, y) => x - y)
        .map(
          (seed) =>
            `<div>${seed}</div>` +
            [a, b]
              .map((n) =>
                cell(games.find((g) => g.seed === seed && g.north === n)),
              )
              .join(""),
        )
        .join("");
  }
  function pickRival(preferred) {
    const rivals = D.board.filter((p) => p.id !== $("first").value);
    $("second").innerHTML = rivals
      .map((p) => option(p.id, names[p.id]))
      .join("");
    if (rivals.some((p) => p.id === preferred)) $("second").value = preferred;
    showPair();
  }
  $("first").innerHTML = board.map((p) => option(p.id, names[p.id])).join("");
  if (expanded) $("first").value = "astra";
  pickRival(expanded ? "sol" : null);
  $("first").onchange = () => pickRival($("second").value);
  $("second").onchange = showPair;
  $("pair-games").onclick = (e) => {
    const button = e.target.closest("[data-match]");
    if (!button) return;
    if (!$("matches"))
      return openDetail("matches", { match: button.dataset.match });
    $("stage").value = button.dataset.match[0];
    $("stage").dispatchEvent(new Event("change"));
    $("game").value = button.dataset.match;
    $("game").dispatchEvent(new Event("change"));
    $("matches").scrollIntoView();
  };
  if (Object.hasOwn(ratings, query.get("first"))) {
    $("first").value = query.get("first");
    pickRival(query.get("second"));
    $("head-to-head").open = query.get("show") === "1";
  }

  if (comparison) {
    comparison.render(data, board, names, openSkill, (match) =>
      openDetail("matches", { match }),
    );
    const reveal = () => {
      if (
        ["#records", "#matrix", "#head-to-head"].includes(location.hash) ||
        $("head-to-head").open
      )
        $("records").open = true;
      if (location.hash === "#head-to-head") $("head-to-head").open = true;
    };
    reveal();
    window.addEventListener("hashchange", reveal);
  } else plotElo();
  window.addEventListener("arena-language", ({ detail: { url } }) => {
    url.searchParams.set("first", $("first").value);
    url.searchParams.set("second", $("second").value);
    url.searchParams.set("show", +$("head-to-head").open);
    if ($("records")?.open) url.searchParams.set("records", "1");
    else url.searchParams.delete("records");
  });
  if ($("records") && query.get("records") === "1") $("records").open = true;
}
let version = 0;
function skill(v) {
  const n = $("player").value,
    rows = data.series[n],
    entry = rows?.[v];
  version = entry ? v : 0;
  const skillPath = data.paths
    ? "trials/" + data.paths[n][version]
    : "trials/" +
      (rows ? "rivals" : "league") +
      "/skills/" +
      n +
      "/v" +
      version +
      "/GAME_SKILL.md";
  const record = entry || {
    win: scores[n].win || 0,
    loss: scores[n].loss || 0,
    draw: scores[n].draw || 0,
    elo: ratings[n],
  };
  $("versions").innerHTML =
    '<div class="vrow mono"><span>' +
    t("版本", "SKILL") +
    "</span><span>" +
    t("胜 / 负 / 平", "W / L / D") +
    "</span><span>ELO</span><span>" +
    t("对局", "GAMES") +
    "</span></div>" +
    (rows || [record])
      .map(
        (q, i) =>
          '<button class="vrow ' +
          (i === version ? "active" : "") +
          '" aria-pressed="' +
          (i === version) +
          '" data-v="' +
          i +
          '"><strong>v' +
          i +
          "</strong><span>" +
          q.win +
          " / " +
          q.loss +
          " / " +
          q.draw +
          "</span><span>" +
          (q.elo ?? "—") +
          "</span><span>" +
          (q.count ?? (rows ? 22 : 32)) +
          "</span></button>",
      )
      .join("");
  $("skills").innerHTML =
    '<a href="' +
    skillPath +
    '">' +
    esc(names[n]) +
    " · Game Skill ↗</a><p>" +
    esc(rows ? data.skills[n][version] : archive.notes[n]) +
    '</p><a href="' +
    skillPath +
    '" download>' +
    t("下载策略 ↓", "Download skill ↓") +
    "</a>";
  $("training").querySelector(".efficiency").hidden = !rows;
  if (comparison) return comparison.smallChart(rows);
  if (rows) {
    const key = $("budget").value;
    const vals = rows.map((p) => p[key]),
      max = Math.max(...vals),
      min = Math.min(...vals);
    const points = vals.map((a, i) => [
      32 + i * 67,
      118 - (90 * (a - min)) / (max - min || 1),
    ]);
    $("curve").innerHTML =
      '<svg viewBox="0 0 468 157"><polyline fill="none" stroke="#cf5000" stroke-width="3" points="' +
      points.join(" ") +
      '"/>' +
      points
        .map(
          ([x, y], i) =>
            '<circle cx="' +
            x +
            '" cy="' +
            y +
            '" r="4" fill="#cf5000"/><text x="' +
            x +
            '" y="' +
            (y - 10) +
            '" font-size="13" text-anchor="middle">' +
            vals[i] +
            '</text><text x="' +
            x +
            '" y="150" text-anchor="middle" font-size="13">v' +
            i +
            "</text>",
        )
        .join("") +
      "</svg>";
  }
}

function initSkills() {
  $("player").innerHTML = D.board
    .map((p) => option(p.id, names[p.id]))
    .join("");

  $("budget").onchange = () => skill(version);
  const selected = () => data.champ[$("player").value] || 0;
  $("versions").onclick = (e) => {
    let b = e.target.closest("[data-v]");
    if (b) skill(+b.dataset.v);
  };
  $("player").onchange = () => skill(selected());

  if (Object.hasOwn(ratings, query.get("player")))
    $("player").value = query.get("player");
  if (query.get("budget") === "win") $("budget").value = "win";
  skill(
    /^[0-6]$/.test(query.get("version"))
      ? Number(query.get("version"))
      : selected(),
  );

  window.addEventListener("arena-language", ({ detail: { url } }) => {
    url.searchParams.set("player", $("player").value);
    url.searchParams.set("version", version);
    url.searchParams.set("budget", $("budget").value);
  });
}
function initMatches() {
  const metrics = {
    silo: t("发射井血量", "Silo HP"),
    sent: t("已投虫巢", "Nests deployed"),
    incoming: t("附近敌虫", "Nearby hostiles"),
    loaded: t("带弹炮塔", "Loaded turrets"),
    assemblers: t("装配机", "Assemblers"),
    ammo: t("弹药库存", "Ammo stock"),
    power_pct: t("供电率 %", "Power %"),
    steel: t("钢材库存", "Steel stock"),
    peak: t("来袭峰值", "Peak hostiles"),
  };
  $("metric").innerHTML = Object.entries(metrics)
    .map(([m, name]) => option(m, name))
    .join("");
  if (Object.hasOwn(metrics, query.get("metric")))
    $("metric").value = query.get("metric");
  let game;
  function selectStage(prefer) {
    let games = Object.values(D.games).filter(
      (g) => g.id[0] === $("stage").value,
    );
    $("game").innerHTML = games
      .map((g) =>
        option(
          g.id,
          g.id +
            "  /  " +
            names[g.north] +
            (/[RBM]/.test(g.id[0]) ? "" : " v" + g.nv) +
            t(" 对 ", " vs ") +
            names[g.south] +
            (/[RBM]/.test(g.id[0]) ? "" : " v" + g.sv),
        ),
      )
      .join("");
    if (!games.length) return;
    if (prefer && games.some((g) => g.id === prefer)) $("game").value = prefer;
    selectGame();
  }
  function selectGame() {
    game = D.games[$("game").value];
    if (!game) return;
    $("duel").innerHTML =
      `<span class="north">${t("北", "N")} &nbsp; ${names[game.north]}</span><span class="mono muted">${t("对", "VS")}</span><span class="south">${names[game.south]} &nbsp; ${t("南", "S")}</span>`;
    $("result").textContent = [
      game.id,

      t("种子 ", "Seed ") + game.seed,
      game.winner
        ? names[game.winner] + t(" 摧毁发射井获胜", " won by silo destruction")
        : t("平局", "Draw"),
      fmt(game.duration),
    ].join("  ·  ");
    $("raw").href = "trials/" + game.path;
    const rng = $("moment");
    rng.max = game.frames.length - 1;
    rng.value = rng.max;
    $("end").textContent = fmt(game.duration);
    draw();
  }
  function draw() {
    const f = game.frames,
      i = +$("moment").value,
      metric = $("metric").value,
      sel = f[i];
    const max = Math.max(
      1,
      ...f.flatMap((r) => [r.north[metric], r.south[metric]]),
    );
    const x = (r) => 4 + (712 * r.t) / game.duration,
      y = (r, s) => 192 - (170 * r[s][metric]) / max;
    $("clock").textContent = fmt(sel.t);
    $("chart").innerHTML =
      [22, 107, 192]
        .map(
          (y) =>
            `<path d="M4 ${y}H716" stroke="#474a4c" stroke-dasharray="4 6"/>`,
        )
        .join("") +
      `<path d="M${x(sel)} 4V196" stroke="#bbb"/>` +
      ["north", "south"]
        .map(
          (s, j) =>
            `<g stroke="${j ? "#74c8fa" : "#ff944f"}"><polyline points="${f.map((r) => x(r) + "," + y(r, s)).join(" ")}" fill="none" stroke-width="3.2" stroke-linejoin="round" ${j ? 'stroke-dasharray="9 4"' : ""}/><circle cx="${x(sel)}" cy="${y(sel, s)}" r="${j ? 4 : 7}" fill="#191b1d" stroke-width="3"/></g>`,
        )
        .join("");
    $("stats").innerHTML = Array.from(
      new Set([
        metric,
        "silo",
        "sent",
        "incoming",
        "loaded",
        "assemblers",
        "ammo",
        "power_pct",
      ]),
    )
      .slice(0, 7)
      .map(
        (k) =>
          `<div class="stat"><b class="north">${sel.north[k]}</b><span>${metrics[k]}</span><b class="south">${sel.south[k]}</b></div>`,
      )
      .join("");
    $("orders").innerHTML = "";
  }
  $("stage").onchange = () => selectStage();
  $("game").onchange = selectGame;
  $("metric").onchange = draw;
  $("moment").oninput = draw;
  $("chart").onclick = (e) => {
    const box = e.currentTarget.getBoundingClientRect(),
      t = (game.duration * (e.clientX - box.left)) / box.width;
    $("moment").value = game.frames.reduce(
      (best, r, i) =>
        Math.abs(r.t - t) < Math.abs(game.frames[best].t - t) ? i : best,
      0,
    );
    draw();
  };
  const requestedMatch = query.get("match");
  if (Object.hasOwn(D.games, requestedMatch)) {
    $("stage").value = requestedMatch[0];
    selectStage(requestedMatch);
    if (query.has("at")) {
      const checkpoint = game.frames.findIndex(
        (frame) => frame.t === Number(query.get("at")),
      );
      if (checkpoint >= 0) {
        $("moment").value = checkpoint;
        draw();
      }
    }
  } else selectStage("R-6101-sol-astra");
  const films = [
    ["R1-2B", t("穿过树林", "Through the trees")],
    ["R1-6A", t("最后一波", "The last wave")],
    ["P1-deepseek", t("停工的虫巢生产线", "The silent nest line")],
  ];
  $("films").innerHTML = films
    .map(
      ([id, title]) =>
        `<button class="clip" data-id="${id}"><img loading="lazy" src="media/${id}.jpg" alt=""><span>▶ &nbsp; ${title}</span><small>${id} / ${id[0] === "P" ? t("练习赛示例", "PRACTICE EXAMPLE") : t("排位赛示例", "RANKED EXAMPLE")} · 18 ${t("秒", "S")}</small></button>`,
    )
    .join("");
  $("films").onclick = (e) => {
    let item = e.target.closest("[data-id]");
    if (item) {
      let id = item.dataset.id;
      play(`media/${id}.mp4`);
    }
  };

  $("mirror").onclick = () => {
    const other = Object.values(D.games).find(
      (g) =>
        g.id[0] === game.id[0] &&
        g.north === game.south &&
        g.south === game.north &&
        g.seed === game.seed &&
        g.sv === game.nv &&
        g.nv === game.sv,
    );
    if (other) selectStage(other.id);
  };

  window.addEventListener("arena-language", ({ detail: { url } }) => {
    url.searchParams.set("metric", $("metric").value);
    url.searchParams.set("match", game.id);
    url.searchParams.set("at", game.frames[+$("moment").value].t);
  });
}
function plotElo() {
  const color = ["#cf5000", "#14699b"];
  const lines = Object.entries(data.series);
  const step = 858 / 6;
  const y = (v) => 24 + (202 * (2400 - v)) / 1600;
  let str =
    '<svg viewBox="0 0 960 278" role="img" aria-label="' +
    t("策略演化表现分", "Elo by skill version") +
    '">';
  for (let v = 800; v <= 2400; v += 400)
    str +=
      '<text x="0" y="' +
      (y(v) + 6) +
      '" fill="#606365">' +
      v +
      '</text><path d="M66 ' +
      y(v) +
      'h870" stroke="#ccc"/>';
  for (let i = 0; i <= 6; i++)
    str +=
      '<text x="' +
      (66 + step * i) +
      '" y="260" text-anchor="middle" fill="#606365">v' +
      i +
      "</text>";
  lines.forEach(([n, rows], i) => {
    str +=
      '<polyline points="' +
      rows.map((r) => [66 + step * r.v, y(r.elo)].join(",")).join(" ") +
      '" fill="none" stroke="' +
      color[i] +
      '" stroke-width="3"/>';
  });
  lines.forEach(([n, rows], i) =>
    rows.forEach((r) => {
      const x = 66 + step * r.v,
        above = r.elo > lines[1 - i][1][r.v].elo;
      str +=
        '<g fill="' +
        color[i] +
        '"><title>' +
        names[n] +
        " v" +
        r.v +
        " · " +
        r.elo +
        " [" +
        r.low +
        ", " +
        r.high +
        ']</title><circle cx="' +
        x +
        '" cy="' +
        y(r.elo) +
        '" r="' +
        (i ? 4 : 5) +
        '"/><text paint-order="stroke" stroke="var(--paper)" stroke-width="3" x="' +
        x +
        '" y="' +
        (y(r.elo) + (above ? (r.v === 0 ? -24 : -11) : 22)) +
        '" text-anchor="middle">' +
        r.elo +
        "</text></g>";
    }),
  );
  $("trend").innerHTML =
    str +
    '</svg><div class="flex">' +
    lines
      .map(
        ([n], i) =>
          '<span><span class="swatch" style="background:' +
          color[i] +
          '"></span>' +
          names[n] +
          "</span>",
      )
      .join("") +
    "</div>";
}

function initDetails() {
  const tabs = document.querySelectorAll("#details .tabs a");
  const show = () => {
    const section = ["#matches", "#lab", "#rules"].includes(location.hash)
      ? location.hash
      : "#matches";
    for (const tab of tabs) {
      const active = tab.hash === section;
      $(tab.hash.slice(1)).hidden = !active;
      if (active) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
  };
  show();
  window.addEventListener("hashchange", show);
  for (const link of document.querySelectorAll('a[href*="index.html"]')) {
    const url = new URL(link.href);
    for (const key of ["mode", "lines", "round", "field"])
      if (query.has(key) && !url.searchParams.has(key))
        url.searchParams.set(key, query.get(key));
    link.href = url.href;
  }
}
if ($("rank")) initRankings();
if ($("lab")) initSkills();
if ($("matches")) initMatches();
if ($("details")) initDetails();
