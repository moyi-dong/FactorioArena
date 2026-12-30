"use strict";
// Short editorial summaries of the orders in the saved Game Skills. Measured values
// and win/loss records below come from the independent eight-game panels.
window.arenaTactics = (() => {
  const { t } = window.arenaLocale;
  return {
    sol: [
      t(
        "开局扩弹药线。发现虫群靠近或发射井受损后，再加强环形防线。",
        "Expand ammunition production and switch to ring defense when enemies approach or the silo takes damage.",
      ),
      t(
        "两次失守时还剩大量弹药。Sol 开局就设环防，6 分钟后把常备目标提到 44 门炮，同时增建实验室。",
        "Both losses left ammunition unused. Sol starts with a ring defense, targets 44 turrets at six minutes and adds labs.",
      ),
      t(
        "前一轮齿轮短缺，Sol 开局加一条齿轮线，弹药紧张时降低应急炮塔目标。",
        "Sol adds a gear line after a shortage and lowers its emergency turret target when ammo is scarce.",
      ),
      t(
        "第 15 分钟增建两条弹药线，第 16 分半暂停红瓶和绿瓶生产，给后续扩建留料。",
        "Sol adds two ammo lines at 15 minutes and pauses red and green science at 16:30 to free up materials.",
      ),
      t(
        "上轮防线在最后十几秒迅速崩溃。Sol 尝试在第 18 分钟再建两条炮塔生产线。",
        "After losing turrets rapidly in the closing seconds, Sol tries adding two turret production lines at 18 minutes.",
      ),
      t(
        "上一轮补建炮塔线缺铜。Sol 回到第三轮的开局，把两条弹药线提前到第 12 分半钟。",
        "After a copper shortage blocked turret production, Sol returns to its third-round opening and moves two ammo lines up to 12:30.",
      ),
      t(
        "Sol 在第 14 分半钟增加弹药线，等施工队列清空后再尝试增建炮塔生产线。",
        "Sol adds an ammo line at 14:30 and waits for an empty construction queue before requesting more turret production.",
      ),
    ],
    astra: [
      t(
        "优先研究近战虫巢，开局加建七台近战虫巢机，从东侧集中进攻。",
        "Research melee nests first, add seven melee nest assemblers and attack from the east.",
      ),
      t(
        "Astra 保留近战抢攻，提前扩建远程虫巢生产线，首分钟就要求增建六座实验室。",
        "Astra keeps the melee rush, moves ranged nest production earlier and requests six extra labs at one minute.",
      ),
      t(
        "上轮远程虫巢机建了不少，却没发出远程虫巢。Astra 先建五台，把铁板优先给炮塔。",
        "Ranged assemblers failed to launch nests. Astra now starts with five and prioritizes iron for turrets.",
      ),
      t(
        "Astra 把常备炮塔目标从 22 门提到 34 门，达标后再扩虫巢。第 5 分钟起改为攒够 24 巢再出击。",
        "Astra raises the turret target from 22 to 34 before expanding nests. From minute five it waits for 24 nests per wave.",
      ),
      t(
        "Astra 在第 5 分钟追加四台近战虫巢机，后期逐步减小进攻批次，避免虫巢积压。",
        "Astra orders four more melee nest assemblers at minute five and reduces the launch threshold late in the game.",
      ),
      t(
        "Astra 尝试把近战虫巢机扩到 21 台，提前研究弹药升级，推迟远程科技。",
        "Astra targets 21 melee nest assemblers, prioritizes bullet upgrades and delays ranged research.",
      ),
      t(
        "上轮激进扩产导致缺铁。Astra 回到 13 台近战机开局，检查带弹炮塔和余弹后才追加近战产能。",
        "An aggressive expansion ran short of iron. Astra returns to 13 melee assemblers and checks armed turrets and ammo before expanding.",
      ),
    ],
  };
})();
window.arenaRevisions = function (data, names, shades, openSkill) {
  const { t } = window.arenaLocale;
  const notes = window.arenaTactics;
  const host = document.getElementById("round-notes");
  const initial = new URL(location.href).searchParams.get("round");
  let round = /^[0-6]$/.test(initial) ? +initial : 1;
  let active = [];
  const roundName = (i) =>
    i ? t(`第 ${i} 轮`, `Round ${i}`) : t("初始", "Start");
  function select(i) {
    round = i;
    host.dataset.round = i;
    for (const b of host.querySelectorAll("[data-round]"))
      b.setAttribute("aria-pressed", String(+b.dataset.round === i));
    const body = host.querySelector(".round-body");
    body.replaceChildren();
    for (const id of active) {
      const rows = data.series[id];
      const current = rows[i];
      const previous = rows[Math.max(0, i - 1)];
      const metrics = data.minuteEight[id];
      const change = (a, b) => (i ? `${a} → ${b}` : String(b));
      const entry = document.createElement("div");
      entry.style.setProperty("--agent", shades[id]);
      const wins = change(previous.win, current.win);
      entry.innerHTML = `<div class="round-head"><b>${names[id]}</b><span>${t("胜场", "Wins")} ${wins} / 8</span></div><p class="tactic"></p>
        <div class="tactical-stats">${t("带弹炮塔", "Armed turrets")} <b>${change(metrics[previous.v].loaded, metrics[i].loaded)}</b> · ${t("装配机", "Assemblers")} <b>${change(metrics[previous.v].assemblers, metrics[i].assemblers)}</b></div>
        <button data-review="${id}">${t("查看这一轮的策略和复盘 ↘", "View this skill and review ↘")}</button>`;
      entry.querySelector(".tactic").textContent =
        notes[id]?.[i] || data.skills[id][i];
      body.append(entry);
    }
  }
  host.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.review) openSkill(b.dataset.review, round);
    else if (b.hasAttribute("data-round")) {
      select(+b.dataset.round);
      host.dispatchEvent(new Event("round-select"));
    }
  };
  return function show(ids) {
    if (
      !data.minuteEight ||
      !ids.length ||
      ids.length > 2 ||
      ids.some((n) => data.minuteEight[n].some((p) => !p))
    ) {
      host.hidden = true;
      return;
    }
    if (
      !host.hidden &&
      ids.length === active.length &&
      ids.every((id) => active.includes(id))
    )
      return;
    active = ids;
    host.hidden = false;
    const pair = ids.includes("sol") && ids.includes("astra");
    host.innerHTML = `<div class="round-tabs" role="group" aria-label="${t("查看各轮改动", "Inspect a revision")}">${Array.from({ length: 7 }, (_, i) => `<button data-round="${i}">${roundName(i)}</button>`).join("")}</div>
      <div class="round-body" aria-live="polite"></div>
      <div class="round-foot">${t("箭头对比上一轮与本轮。炮塔和装配机数量取 8 场对局第 8 分钟的中位数。", "Arrows compare consecutive rounds. Turrets and assemblers are medians at minute eight across eight games.")}</div>`;
    if (pair) active = ["sol", "astra"];
    select(round);
  };
};
