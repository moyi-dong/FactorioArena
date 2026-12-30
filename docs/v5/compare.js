"use strict";
window.arenaComparison = (() => {
  const { t } = window.arenaLocale;
  const el = (id) => document.getElementById(id);
  const shades = {
    sol: "#c94b00",
    astra: "#135c9f",
    luna: "#9064be",
    deepseek: "#00867c",
    hydrogen: "#ad356d",
    argon: "#967318",
    qwen: "#4247b5",
    glm: "#568133",
    kimi: "#4f535b",
  };
  function season(raw, query) {
    const stage = el("stage");
    if (stage) {
      if (!raw.upgraded) stage.querySelector('[value="B"]').remove();
      stage.querySelector('[value="R"]').textContent = raw.upgraded
        ? t("进化后排位", "Final league")
        : t("初始排位", "Initial league");
      if (!raw.combined) stage.querySelector('[value="M"]').remove();
    }
    if (!raw.combined) return raw;
    const vendors = query.get("field") === "6";
    const mode = query.get("mode") === "league" ? "league" : "combined";
    const withMaps = mode === "combined";
    for (const a of document.querySelectorAll(
      "#fields a, #ranking-mode [data-mode]",
    )) {
      const link = new URL(a.href);
      if (a.dataset.mode) {
        if (a.dataset.mode === mode) a.setAttribute("aria-current", "page");
        if (vendors) link.searchParams.set("field", "6");
      } else if (!withMaps) link.searchParams.set("mode", mode);
      link.searchParams.set("lang", window.arenaLocale.lang);
      a.href = link.href;
    }
    if (stage) return withMaps ? { ...raw, ...raw.combined, withMaps } : raw;
    el("method-note").textContent = vendors
      ? t(
          "厂商榜排除同厂对局，加赛不计入。",
          "Vendor scores exclude games within the same vendor.",
        )
      : withMaps
        ? t(
            "144 场联赛 + 40 场加赛 · 每个对手等权",
            "144 league games + 40 extra games · Equal weight per opponent",
          )
        : t(
            "原联赛 · 逐局 Elo，K = 32",
            "Original league · Sequential Elo, K = 32",
          );
    if (vendors)
      el("sample-note").textContent = t(
        "每组厂商对阵等权",
        "Equal weight per vendor pair",
      );
    else if (withMaps)
      el("sample-note").textContent = t(
        "Astra 和 Sol 各 72 场，其余各 32 场",
        "72 games each for Astra and Sol, 32 for everyone else",
      );
    return withMaps ? { ...raw, ...raw.combined, withMaps } : raw;
  }

  function duels(data, openMatch) {
    const extra = data.combined.maps;
    function grouped(stage) {
      const seeds = new Map();
      for (const [id, seed, north, , south, , side] of data.games) {
        if (
          id[0] !== stage ||
          ![north, south].includes("astra") ||
          ![north, south].includes("sol")
        )
          continue;
        if (!seeds.has(seed)) seeds.set(seed, { seed, games: [] });
        const winner =
          side === "draw" ? "draw" : side === "north" ? north : south;
        seeds.get(seed).games.push({ id, north, winner });
      }
      return [...seeds.values()];
    }
    const sets = {
      series: [...grouped("R"), ...extra],
      extra,
      training: grouped("D"),
    };
    el("map-trend").hidden = false;
    const training = el("training-duel");
    const formal = el("league-duel");
    for (const panel of [training, formal]) {
      panel.append(el("duel-panel").content.cloneNode(true));
    }
    mapChart(training, sets.training, "training", openMatch);
    const toggle = el("extra-only");
    const heading = formal.querySelector("h3");
    const originalHeading = heading.textContent;
    function showFormal(extraOnly) {
      const mode = extraOnly ? "extra" : "series";
      toggle.setAttribute("aria-pressed", String(extraOnly));
      heading.textContent = extraOnly
        ? t("加赛 · 40 局", "Extra matches · 40 games")
        : originalHeading;
      toggle.textContent = extraOnly
        ? t("恢复全部 44 局", "Show all 44")
        : t("只看加赛 · 40 局", "Extra only · 40");
      mapChart(formal, sets[mode], mode, openMatch, data.replays);
    }
    toggle.onclick = () => {
      const extraOnly = toggle.getAttribute("aria-pressed") !== "true";
      showFormal(extraOnly);
      const url = new URL(location.href);
      if (extraOnly) url.searchParams.set("phase", "extra");
      else url.searchParams.delete("phase");
      url.hash = "league-duel";
      if (location.protocol !== "file:")
        history.replaceState(history.state, "", url);
    };
    const phase = new URLSearchParams(location.search).get("phase");
    showFormal(phase === "extra");
    if (location.hash === "#map-trend" && ["extra", "series"].includes(phase))
      formal.scrollIntoView();
  }
  function mapChart(root, maps, mode, openMatch, replays) {
    const practice = mode === "training";
    const league = mode === "series";
    const step = root.querySelector(".map-step"),
      plot = root.querySelector(".map-chart"),
      info = root.querySelector(".map-info");
    step.setAttribute(
      "aria-label",
      practice
        ? t("训练轮次", "Training round")
        : t("正式对战地图", "Ranked map"),
    );
    const note = root.querySelector(".map-note");
    note.nextElementSibling.hidden = practice;
    note.nextElementSibling.textContent = t(
      "查看加赛地形和赛果 ↗",
      "Extra maps and results (中文) ↗",
    );
    // The chart uses one point per swapped pair. Read each game's own final
    // snapshot for combat highlights, without combining stats across sides.
    function winnerStats(game) {
      const last = replays.frames[game.id].at(-1);
      const start = game.north === game.winner ? 1 : 1 + replays.keys.length;
      const value = (key) => last[start + replays.keys.indexOf(key)];
      return {
        seconds: last[0],
        silo: value("silo"),
        sent: value("sent"),
        loaded: value("loaded"),
      };
    }
    const ids = ["astra", "sol"];
    const totals = { astra: 0, sol: 0 };
    const sweeps = { astra: 0, sol: 0 };
    const points = [{ ...totals }];
    for (const map of maps) {
      const [a, b] = map.games;
      if (a.winner === b.winner && a.winner !== "draw") sweeps[a.winner]++;
      for (const g of map.games) if (g.winner !== "draw") totals[g.winner]++;
      points.push({ ...totals });
    }
    const split = maps.length - sweeps.astra - sweeps.sol;
    const interval = practice ? 3 : 5;
    const max =
      Math.ceil(Math.max(...Object.values(totals)) / interval) * interval;
    const bottom = practice ? 360 : 400;
    const top = practice ? 48 : 55;
    const x = (i) => 55 + (790 * i) / maps.length,
      y = (n) => bottom - ((bottom - top) * n) / max;
    const name = (id) => (id === "sol" ? "Sol" : "Astra");
    root.querySelector(".map-score").innerHTML =
      ids
        .map(
          (id) =>
            `<span style="color:${shades[id]}">${name(id)} <b>${totals[id]}</b> ${t("胜", "wins")}</span>`,
        )
        .join("") +
      `<span class="muted">${practice ? t("每轮换边打两局，折线显示累计胜场", "Two games per round, switching sides. Lines show cumulative wins.") : t("双方沿用上榜策略，图中标注实际战况", "Fixed strategies. Labels mark events in the games.")}</span>`;
    const story = root.querySelector(".duel-story");
    const beats = practice
      ? [
          [1, t("初始 · Astra 领先", "Start · Astra leads")],
          [2, t("首轮 · Sol 追平", "Round 1 · Sol draws level")],
          [3, t("第 2 轮 · Sol 反超", "Round 2 · Sol leads")],
          [7, t("训练结束", "End of training")],
        ]
      : league
        ? [
            [2, t("联赛结束", "League ends")],
            [3, t("加赛首图 · 追平", "Extra map 1 · Tied")],
            [4, t("加赛第 2 图 · 反超", "Extra map 2 · Lead change")],
            [22, t("最终比分", "Final score")],
          ]
        : [];
    story.innerHTML = beats
      .map(
        ([i, label]) =>
          `<button data-at="${i}"><span>${label}</span><strong><i class="story-sol">Sol ${points[i].sol}</i> – <i class="story-astra">${points[i].astra} Astra</i></strong></button>`,
      )
      .join("");
    story.hidden = !beats.length;
    note.textContent = practice
      ? t(
          "初版和六次改写，每轮只与对方当轮版本交手。每轮地图不同，训练不计入排名。",
          "Each round pairs the two current attempts on a different map. Training games do not count toward standings.",
        )
      : league
        ? t(
            "前两张是联赛地图，之后按抽签顺序展示 20 张加赛地图。两人没有在这 44 局之间改写策略。",
            "Two league maps followed by 20 extra maps in draw order. Neither agent revised its strategy during these 44 games.",
          )
        : t(
            `只统计新图。Astra 双胜 ${sweeps.astra} 张，Sol 双胜 ${sweeps.sol} 张，${split} 张各胜一局。双方全程使用各自的上榜策略。`,
            `New maps only. Astra swept ${sweeps.astra}, Sol swept ${sweeps.sol}, and they split ${split}. Both used their final league strategies throughout.`,
          );
    let svg = "";
    for (let n = 0; n <= max; n += interval)
      svg += `<text x="0" y="${y(n) + 6}" fill="#606365">${n}</text><path d="M55 ${y(n)}H845" stroke="#d7d7cf"/>`;
    if (league)
      svg += `<rect x="${x(0)}" y="${top}" width="${x(2) - x(0)}" height="${bottom - top}" fill="#e8e5dc" opacity=".64"/><path d="M${x(2)} ${top}V${bottom}" stroke="#8a8b83" stroke-dasharray="4 4"/>`;
    const ticks = practice
      ? [1, 2, 3, 4, 5, 6, 7]
      : league
        ? [2, 7, 12, 17, 22]
        : [0, 5, 10, 15, 20];
    for (const i of ticks)
      svg += `<text x="${x(i)}" y="${bottom + 36}" text-anchor="middle" fill="#606365">${practice ? (i === 1 ? t("初始", "Start") : t("第 " + (i - 1) + " 轮", "R" + (i - 1))) : league ? t(i * 2 + " 局", i * 2 + " games") : i === 0 ? t("开局", "Start") : t("第 " + i + " 张", "Map " + i)}</text>`;
    for (const id of ids) {
      const color = shades[id];
      svg += `<g data-series="${id}" fill="${color}"><polyline fill="none" stroke="${color}" stroke-width="3.5" stroke-linejoin="round" points="${points.map((p, i) => [x(i), y(p[id])].join(",")).join(" ")}"/>`;
      svg += points
        .slice(1)
        .map(
          (p, i) =>
            `<circle cx="${x(i + 1)}" cy="${y(p[id])}" r="4.6" stroke="var(--paper)" stroke-width="1.3"><title>${name(id)} · ${p[id]} / ${(i + 1) * 2}</title></circle>`,
        )
        .join("");
      svg += `<text x="866" y="${y(totals[id]) + 6}" font-weight="600">${name(id)} ${totals[id]}</text></g>`;
    }
    // The first point is the original pair of skills. Only training uses new skills each round.
    const labels = practice
      ? [
          [1, "astra", -90, t("近战快攻", "Melee rush")],
          [2, "sol", -205, t("提前环防", "Early defense")],
          [4, "astra", 54, t("攒 24 巢再攻", "24-nest waves")],
          [6, "sol", -68, t("提前扩弹药线", "Earlier ammo")],
        ]
      : [];
    // These highlights refer to specific recorded maps, independent of whether
    // the four opening league games are included in the running score.
    if (!practice) {
      const highlights = [
        [1878725799, "astra", 138, () => t("满血双胜", "Two full-HP wins")],
        [
          614255246,
          "sol",
          366,
          ({ silo }) => t(`${silo} 血险胜`, `${silo} HP left`),
        ],
        [
          1923401122,
          "astra",
          55,
          ({ sent }) => t(`投出 ${sent} 巢`, `${sent} nests`),
        ],
        [
          1257057417,
          "sol",
          315,
          ({ loaded }) => t(`${loaded} 炮守井`, `${loaded} turrets`),
        ],
        [1862220612, "astra", 31, () => t("锁定胜局", "Clinches series")],
      ];
      for (const [seed, id, labelY, describe] of highlights) {
        const i = maps.findIndex((m) => m.seed === seed) + 1;
        const game = maps[i - 1]?.games.find((g) => g.winner === id);
        if (game)
          labels.push([
            i,
            id,
            labelY - y(points[i][id]),
            describe(winnerStats(game)),
          ]);
      }
    }
    for (const [i, id, offset, label] of labels) {
      const px = x(i),
        py = y(points[i][id]),
        color = shades[id];
      svg += `<g class="tactic-label" data-at="${i}" fill="${color}">
        <path d="M${px} ${py + Math.sign(offset) * 9} V${py + offset + (offset < 0 ? 12 : -26)}" stroke="${color}" opacity=".68" stroke-dasharray="4 4" stroke-width="1.5"/>
        <text x="${px}" y="${py + offset}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="var(--paper)" stroke-width="6">${name(id)} · ${label}</text>
      </g>`;
    }
    const tactics = root.querySelector(".duel-tactics");
    plot.innerHTML = `<svg viewBox="0 0 975 ${bottom + 55}" role="img" aria-label="${t("累计胜场", "Cumulative wins")} · Astra ${totals.astra}, Sol ${totals.sol}"><path class="map-cursor" stroke="#888880" stroke-dasharray="4 4"/>${svg}</svg>`;
    function selectMap() {
      const i = Number(step.value),
        m = maps[i - 1],
        score = points[i];
      plot
        .querySelector(".map-cursor")
        .setAttribute("d", `M${x(i)} 18V${bottom + 2}`);
      const stage = practice
        ? i === 1
          ? t("初始", "Start")
          : t(`第 ${i - 1} 轮`, `Round ${i - 1}`)
        : league && i <= 2
          ? t(`联赛第 ${i} 图`, `League map ${i}`)
          : t(
              `加赛第 ${league ? i - 2 : i} 图`,
              `Extra map ${league ? i - 2 : i}`,
            );
      const title =
        stage +
        t(" · 累计", " · Total") +
        `  Sol ${score.sol} – ${score.astra} Astra`;
      for (const button of story.children)
        button.setAttribute("aria-pressed", String(+button.dataset.at === i));
      step.setAttribute("aria-valuetext", title);
      if (practice) {
        tactics.innerHTML = ids
          .map(
            (id) =>
              `<div><b style="color:${shades[id]}">${stage} · ${name(id)}</b> ${window.arenaTactics[id][i - 1].replace(new RegExp("^" + name(id) + " "), "")}</div>`,
          )
          .join("");
      } else {
        tactics.innerHTML = m.games
          .map((g) => {
            const id = g.winner;
            const side = name(g.north) + t(" 在北", " north");
            if (id === "draw")
              return `<div><b>${side}</b> ${t("未决", "Unresolved")}</div>`;
            const { silo: hp, sent: nests, loaded, seconds } = winnerStats(g);
            const clock =
              Math.floor(seconds / 60) +
              ":" +
              String(Math.floor(seconds % 60)).padStart(2, "0");
            return `<div><b style="color:${shades[id]}">${side} · ${name(id)}${t(" 胜", " wins")} · ${clock}</b> ${t(
              `${name(id)} 累计投出 ${nests} 座虫巢，终局有 ${loaded} 门带弹炮塔，发射井剩 ${hp} 血。`,
              `${nests} nests deployed. At the finish, ${loaded} loaded turrets and ${hp} silo HP.`,
            )}</div>`;
          })
          .join("");
      }
      info.innerHTML =
        `<div><b>${title}</b><small>${t("地图种子", "Seed")} ${m.seed}</small></div>` +
        m.games
          .map((g) => {
            const text =
              g.winner === "draw"
                ? t("平局", "Draw")
                : name(g.winner) + t(" 胜", " wins");
            return `<button data-game="${g.id}">${name(g.north)} ${t("在北", "north")} · ${practice ? text : t("看回放", "Replay")} ↗</button>`;
          })
          .join("");
    }
    story.onclick = (e) => {
      const button = e.target.closest("[data-at]");
      if (!button) return;
      step.value = button.dataset.at;
      selectMap();
    };
    step.max = maps.length;
    // The slider starts at the first played pair, not the zero-win origin.
    step.style.marginLeft = (100 * x(1)) / 975 + "%";
    step.style.width = (100 * (x(maps.length) - x(1))) / 975 + "%";
    step.value = practice ? 2 : league ? 4 : maps.length;
    step.oninput = selectMap;
    plot.onclick = (e) => {
      const svg = plot.firstElementChild;
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        svg.getScreenCTM().inverse(),
      );
      step.value =
        e.target.closest(".tactic-label")?.dataset.at ??
        Math.round((pt.x - x(0)) / (x(1) - x(0)));
      selectMap();
    };
    info.onclick = (e) => {
      const id = e.target.closest("[data-game]")?.dataset.game;
      if (!id) return;
      openMatch(id);
    };
    selectMap();
  }
  function line(rows, x, y, color, labels = false) {
    let path = "",
      points = "",
      connected = false;
    for (const r of rows) {
      if (r.elo == null) {
        connected = false;
        continue;
      }
      const X = x(r.v),
        Y = y(r.elo);
      path += (connected ? "L" : "M") + X + " " + Y;
      connected = true;
      points += `<circle cx="${X}" cy="${Y}" r="4.5" fill="${color}" stroke="#f8f7f3" stroke-width="1.4"><title>${t("第 " + r.v + " 轮", "Round " + r.v)} · ${r.elo}</title></circle>`;
      if (labels) {
        const trough =
          rows[r.v - 1]?.elo > r.elo && Y > 155 && rows[r.v + 1]?.elo > r.elo;
        points += `<text x="${X}" y="${Y + (trough ? 34 : -14)}" text-anchor="middle" paint-order="stroke" stroke="#f8f7f3" stroke-width="4" fill="${color}">${r.elo}</text>`;
      }
    }
    return `<path d="${path}" stroke="${color}" fill="none" stroke-width="3" stroke-linejoin="round"/>${points}`;
  }
  function smallChart(rows) {
    const wins = el("budget").value === "win";
    const pts = rows.map((r) => ({
      ...r,
      elo: r.elo == null ? null : wins ? r.win : r.elo,
    }));
    const x = (i) => 32 + 67 * i,
      y = (v) => (wins ? 119 - (90 * v) / 8 : 119 - (90 * (v - 1000)) / 1000);
    el("curve").innerHTML = pts.some((r) => r.elo != null)
      ? `<svg viewBox="0 0 468 157">${line(pts, x, y, "#c44b00", true)}${pts.map((r) => `<text x="${x(r.v)}" y="150" text-anchor="middle" font-size="13">v${r.v}</text>`).join("")}</svg>`
      : t("每轮八场打满后显示得分。", "Scores appear after all eight games.");
  }
  function render(data, board, names, openSkill, openMatch) {
    if (data.combined) duels(data, openMatch);
    if (
      data.withMaps &&
      new URL(location.href).searchParams.get("field") !== "6"
    )
      el("numbers").textContent = data.rank + t(" 场对战", " GAMES");
    const ids = board.map((p) => p.id);
    const rows = data.series;
    const available = ids.filter((n) => rows[n].some((p) => p.elo != null));
    const trend = el("trend");
    const progress = el("progress");
    if (data.status !== "complete") {
      progress.hidden = false;
      progress.textContent =
        (data.status === "stopped"
          ? t("已暂停", "Paused")
          : t("进行中", "In progress")) +
        " · " +
        t(
          `新增策略 ${data.revised}/42　训练 ${data.trained}/140　最终排位 ${data.rank}/144　固定对手 ${data.tested}/504`,
          `Revisions ${data.revised}/42 · Training ${data.trained}/140 · Final league ${data.rank}/144 · Fixed panel ${data.tested}/504`,
        );
      const refresh = document.createElement("button");
      refresh.textContent = t("刷新 ↻", "Refresh ↻");
      refresh.onclick = () => location.reload();
      progress.append(refresh);
    }
    trend.innerHTML = `
      <div class="evo-header">
        <div id="current-lines"></div>
        <details id="line-picker">
          <summary>${t("选择模型", "Compare agents")}</summary>
          <div class="picker-panel">
            <div class="evo-controls">
              <span role="status"></span>
              <button type="button" data-action="duo">Sol + Astra</button>
              <button type="button" data-action="all">${t("全选", "Select all")}</button>
              <button type="button" data-action="clear">${t("清空", "Clear")}</button>
            </div>
            <div class="legend" role="group" aria-label="${t("选择要对比的模型", "Select agents to compare")}"></div>
          </div>
        </details>
      </div>
      <div class="evo-plot" id="evo-plot"></div>
      <details id="tactics">
        <summary>${t("逐轮查看打法变化", "Explore changes by round")}</summary>
        <div id="round-notes" hidden></div>
      </details>`;
    const picker = el("line-picker");
    const tactics = el("tactics");
    tactics.open = new URLSearchParams(location.search).has("round");
    document.addEventListener("click", (e) => {
      if (!picker.contains(e.target)) picker.open = false;
    });
    picker.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        picker.open = false;
        picker.querySelector("summary").focus();
      }
    });
    const inspectRound = window.arenaRevisions(data, names, shades, openSkill);
    const duo = trend.querySelector('[data-action="duo"]');
    const canvas = el("evo-plot"),
      legend = trend.querySelector(".legend"),
      status = trend.querySelector('[role="status"]'),
      all = trend.querySelector('[data-action="all"]'),
      clear = trend.querySelector('[data-action="clear"]');
    const filter = new URL(location.href).searchParams.get("lines");
    const requested =
      filter?.split(",").filter((n) => available.includes(n)) || [];
    const shown = new Set(
      requested.length || filter === "none"
        ? requested
        : filter !== "all" && available.includes("qwen")
          ? ["qwen"]
          : available,
    );
    const narrow = matchMedia("(max-width: 540px)");
    const x = (i) => (narrow.matches ? 132 + 130 * i : 88 + 139 * i);
    const y = (v) =>
      narrow.matches ? 50 + (2000 - v) * 0.42 : 36 + (2000 - v) * 0.26;
    narrow.addEventListener("change", paint);
    let focus = null;
    function paint() {
      const active = available.filter((n) => shown.has(n));
      const selected =
        active.length === 1
          ? active[0]
          : active.length > 2 && shown.has(focus)
            ? focus
            : null;
      status.textContent = t(
        `已选 ${active.length} / ${available.length}`,
        `${active.length} of ${available.length} selected`,
      );
      inspectRound(active);
      tactics.hidden = el("round-notes").hidden;
      const current = el("current-lines");
      current.innerHTML = active
        .map(
          (id) =>
            `<span style="--agent-color:${shades[id]}">${names[id]}</span>`,
        )
        .join("");
      duo.disabled = !available.includes("astra") || !available.includes("sol");
      duo.setAttribute(
        "aria-pressed",
        String(active.length === 2 && shown.has("sol") && shown.has("astra")),
      );
      all.disabled = active.length === available.length;
      clear.disabled = active.length === 0;
      for (const key of legend.children) {
        key.setAttribute("aria-pressed", String(shown.has(key.dataset.key)));
        key.classList.toggle("highlight", key.dataset.key === selected);
      }
      const compact = narrow.matches;
      const height = compact ? 554 : 343;
      let svg = `<svg viewBox="0 0 960 ${height}" role="img" aria-label="${t("六轮策略演化表现分", "Skill performance across six rounds")} · ${active.map((n) => names[n]).join(", ")}">`;
      const inspectable = !el("round-notes").hidden;
      canvas.classList.toggle("interactive", inspectable);
      if (inspectable && tactics.open)
        svg += `<path d="M${x(+el("round-notes").dataset.round)} 18V${y(1000) + 6}" stroke="#e7e5df" stroke-width="42" />`;
      for (let v = 1000; v <= 2000; v += 250)
        svg += `<text x="0" y="${y(v) + 6}" fill="#606365">${v}</text><path d="M${x(0)} ${y(v)} H930" stroke="${v === 1500 ? "#aaa99f" : "#d7d7cf"}" />`;
      if (!inspectable || !tactics.open)
        for (let i = 0; i < 7; i++)
          svg += `<text x="${x(i)}" y="${height - 11}" text-anchor="middle" fill="#606365">${i ? t("第 " + i + " 轮", (compact ? "R" : "Round ") + i) : t("初始", "Start")}</text>`;
      if (!active.length)
        svg += `<text x="504" y="138" text-anchor="middle" fill="#606365">${available.length ? t("点击“选择模型”开始对比", "Choose agents to compare") : t("首组八场后显示曲线", "Waiting for eight games")}</text>`;
      for (const n of [
        ...active.filter((n) => n !== selected),
        ...(selected ? [selected] : []),
      ])
        svg += `<g data-line="${n}" opacity="${selected && n !== selected ? 0.2 : 1}"><title>${names[n]}</title>${line(rows[n], x, y, shades[n], selected === n)}</g>`;
      if (active.length === 2) {
        // Keep both labels legible when the two models tie or finish close together.
        const [a, b] = active;
        for (let i = 0; i < 7; i++) {
          const values = [a, b].map((n) => rows[n][i]?.elo);
          if (values[0] != null && values[0] === values[1])
            svg += `<path d="M${x(i)} ${y(values[0]) - 7}a7 7 0 1 0 .01 0" fill="none" stroke="${shades[a]}" stroke-width="2.5"/>`;
          values.forEach((v, k) => {
            if (v == null) return;
            const other = values[1 - k];
            const top = other == null || v > other || (v === other && k === 0);
            svg += `<text x="${x(i)}" y="${y(v) + (top ? -13 : compact ? 36 : 26)}" font-weight="600" text-anchor="middle" paint-order="stroke" stroke="var(--paper)" stroke-width="4" fill="${shades[active[k]]}">${v}</text>`;
          });
        }
      }
      canvas.innerHTML = svg + "</svg>";
      if (inspectable && tactics.open)
        canvas.firstElementChild.setAttribute(
          "viewBox",
          compact ? "0 0 960 516" : "0 0 960 316",
        );
    }
    tactics.ontoggle = () => {
      paint();
      syncLinks();
      const url = new URL(location.href);
      updateURL(url);
      if (location.protocol !== "file:" && url.href !== location.href)
        history.replaceState(history.state, "", url);
    };
    canvas.onclick = (e) => {
      const host = el("round-notes");
      if (host.hidden) return;
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        canvas.firstElementChild.getScreenCTM().inverse(),
      );
      const round = Math.min(
        6,
        Math.max(0, Math.round((pt.x - x(0)) / (x(1) - x(0)))),
      );
      tactics.open = true;
      host.querySelector(`[data-round="${round}"]`).click();
    };
    el("round-notes").addEventListener("round-select", () =>
      changeSelection([...shown]),
    );
    function updateURL(url) {
      if (!tactics.hidden && tactics.open && el("round-notes").dataset.round)
        url.searchParams.set("round", el("round-notes").dataset.round);
      else url.searchParams.delete("round");
      const ids = available.filter((n) => shown.has(n));
      if (ids.length === available.length) url.searchParams.set("lines", "all");
      else url.searchParams.set("lines", ids.length ? ids.join(",") : "none");
    }
    function syncLinks() {
      for (const a of document.querySelectorAll(
        '#fields a, a[href*="details.html"]',
      )) {
        const link = new URL(a.href);
        const state = new URLSearchParams(location.search);
        if (link.pathname.endsWith("/details.html")) {
          for (const key of ["field", "mode"])
            if (state.has(key)) link.searchParams.set(key, state.get(key));
        }
        updateURL(link);
        a.href = link.href;
      }
    }
    function changeSelection(ids) {
      shown.clear();
      for (const n of ids) shown.add(n);
      paint();
      const url = new URL(location.href);
      updateURL(url);
      url.hash = "ratings";
      if (location.protocol !== "file:")
        history.replaceState(history.state, "", url);
      syncLinks();
    }
    window.addEventListener("arena-language", ({ detail: { url } }) =>
      updateURL(url),
    );
    duo.onclick = () => changeSelection(["sol", "astra"]);
    all.onclick = () => changeSelection(available);
    clear.onclick = () => changeSelection([]);
    for (const n of ids) {
      const key = document.createElement("button");
      key.type = "button";
      key.dataset.key = n;
      key.disabled = !available.includes(n);
      key.setAttribute("aria-controls", canvas.id);
      key.style.setProperty("--agent-color", shades[n]);
      key.title =
        names[n] + " · " + rows[n].map((r) => r.elo ?? "—").join(" → ");
      key.innerHTML = `<span class="check" aria-hidden="true"></span>${names[n]}`;
      key.onpointerenter = (e) => {
        if (e.pointerType === "mouse") {
          focus = n;
          paint();
        }
      };
      key.onpointerleave = () => {
        focus = null;
        paint();
      };
      key.onfocus = () => {
        focus = n;
        paint();
      };
      key.onblur = () => {
        focus = null;
        paint();
      };
      key.ondblclick = () => changeSelection([n]);
      key.onclick = () =>
        changeSelection(
          shown.has(n) ? [...shown].filter((id) => id !== n) : [...shown, n],
        );
      legend.append(key);
    }
    paint();
    syncLinks();
  }
  function download() {
    const link = el("matrix-download");
    link.href = "#matrix";
    link.removeAttribute("download");
    link.onclick = (e) => {
      e.preventDefault();
      const table = el("grid"),
        rows = [...table.rows];
      const canvas = document.createElement("canvas");
      canvas.width = 2400;
      canvas.height = 1400;
      const ctx = canvas.getContext("2d");
      ctx.scale(2, 2);
      ctx.fillStyle = "#f8f7f3";
      ctx.fillRect(0, 0, 1200, 700);
      ctx.fillStyle = "#191a1c";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(
        "FACTORIO ARENA     ·     " + el("matrix-title").textContent,
        32,
        54,
      );
      ctx.font = "16px sans-serif";
      ctx.fillText(
        (new URLSearchParams(location.search).get("mode") === "league"
          ? t("原联赛", "Original league")
          : t("综合榜", "Combined")) +
          "   /   " +
          el("matrix-count").textContent,
        32,
        90,
      );
      rows.forEach((row, i) =>
        [...row.cells].forEach((c, j) => {
          const left = j ? 238 + (j - 1) * 104 : 32,
            top = 113 + i * 56;
          const btn = c.querySelector("button");
          ctx.fillStyle = btn
            ? btn.classList.contains("positive")
              ? "#ffd5bb"
              : btn.classList.contains("negative")
                ? "#d6e2e8"
                : "#ebe9e3"
            : "#f8f7f3";
          ctx.fillRect(left, top, 100, 52);
          ctx.fillStyle = "#191a1c";
          ctx.font = (i && j ? "bold " : "") + "16px sans-serif";
          ctx.textAlign = j ? "center" : "left";
          ctx.fillText(
            btn
              ? btn.innerText.replace(/\s+/g, " ")
              : c.firstElementChild?.textContent || c.textContent,
            left + (j ? 50 : 0),
            top + 32,
            j ? 98 : 200,
          );
        }),
      );
      const a = document.createElement("a");
      a.download = "factorio-arena-matrix.png";
      a.href = canvas.toDataURL();
      a.click();
    };
  }
  return { season, smallChart, render, download };
})();
