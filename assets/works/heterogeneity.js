// Redraws Figure 2 of DiGiovanni, Valshtein et al. (2026) from the preprint (CC BY 4.0) and its OSF materials.
// Each pair is one person's [conflict slope, passion slope] x 10,000, read from the published figure (N = 221).
// Fixed effects, ellipse and histogram counts are the paper's own.
(() => {
  const PEOPLE = {"cohabitating":[[-1027,1318],[-859,616],[-790,926],[-217,486],[-513,126],[-187,-935],[-899,453],[-365,-20],[-810,208],[-592,306],[-108,-1490],[-395,45],[-2005,1351],[-2044,1204],[59,-331],[-1086,2739],[-2173,1531],[-1807,959],[-642,45],[59,126],[10,747],[-523,371],[-652,600],[-879,388],[-553,273],[-434,175],[-721,535],[-2429,1400],[-928,437],[-652,224],[-1610,616],[-1096,241],[-1116,1220],[-1679,763],[-1254,404],[-612,420],[-79,355],[-10,192],[-523,-37],[-987,437],[-652,143],[-899,845],[-582,877],[-582,567],[-326,-151],[-1136,551],[-99,5],[-1323,1498],[-849,420],[-1985,975],[-29,420],[-573,241],[-237,61],[-1303,-151],[-415,633],[-1274,-69],[-257,-4],[30,-20],[-1659,486],[-276,-37],[-1442,616],[-1017,1237],[-257,28],[-128,28],[-118,192],[-207,-331],[-454,12],[-424,159],[-158,126],[-49,110],[40,-200],[-464,241],[-415,192],[-750,502],[-474,-429],[-1086,1514],[-444,502],[-395,567],[-1037,-184],[-1145,894],[-434,322],[-533,45],[-1363,731],[-168,-4],[-612,192],[-908,453],[-2232,1482],[-503,241],[-5,-53],[-948,518],[-987,502],[-1649,535],[-582,535],[-503,355],[-395,110],[-1570,1416],[-494,306],[-908,355],[-2084,747],[-523,224],[-257,-184],[-168,404],[-622,910],[-523,224],[-839,518],[89,355],[-1116,714],[-543,175],[-839,649]],"distance":[[-108,5],[-1995,2690],[-494,1057],[-1955,2069],[-178,682],[-770,1416],[-770,1204],[-227,616],[-128,975],[-454,600],[178,502],[-415,747],[494,-216],[-266,502],[-790,1449],[-168,845],[-938,1220],[-138,861],[-533,763],[-20,1547],[-306,469],[129,763],[-395,355],[-49,535],[-365,1106],[-39,975],[178,306],[-474,1939],[99,567],[-1066,-363],[-39,698],[-1116,910],[-1708,2069],[-237,682],[-29,600],[-1847,1694],[603,-69],[-5,224],[287,780],[-1284,1188],[-158,731],[-642,714],[-128,600],[-2163,192],[227,208],[-444,12],[-662,1547],[0,682],[-29,600],[218,845],[-138,45],[30,-412],[-662,1090],[-138,567],[-543,682],[-49,747],[-29,322],[-2271,126],[-464,1759],[-99,1139],[-1541,2118],[-276,780],[-20,551],[138,469],[-671,992],[-968,975],[59,1024],[-20,584],[-523,780],[-89,1351],[-168,780],[-513,910],[-365,665],[-128,502],[-227,192],[553,-37],[-316,714],[129,-69],[-306,616],[-1343,2004],[-178,616],[-820,1024],[-316,2575],[-247,796],[-266,894],[-711,1400],[385,780],[-1027,682],[-138,1171],[-958,1024],[-326,665],[-691,1645],[79,1694],[-395,567],[-29,747],[89,877],[-642,731],[-266,257],[-336,682],[-1343,2118],[-266,845],[-454,926],[-424,535],[-1412,1269],[-29,992],[-503,845],[138,1204],[-1778,1482],[-780,1253],[-207,257],[-326,339],[-20,633]]};
  const mean = [-0.069, 0.0692], sd = [0.13, 0.14], r = -0.16, $ = (id) => document.getElementById(id);
  const QUADS = { // [name, share, what happened, note]
    q2: ["Thriving Lovers", "81.5%", "Less conflict and more passion when they spent more time together.", "This is the average pattern, and most people follow it."],
    q1: ["Fiery Lovers", "7.7%", "More conflict, and more passion too.", "Time together turned everything up."],
    q3: ["Apathetic Lovers", "7.2%", "Less conflict, but also less passion.", "Time together turned everything down."],
    q4: ["Troubled Lovers", "3.6%", "More conflict and less passion.", "For this small group, extra time together was a cost on both counts."],
  };

  // ---- Average effects, with 95% credible intervals ----
  const FX = [
    ["Being long-distance", "Conflict", -0.47, -0.936, -0.001], ["", "Passion", 1.04, 0.639, 1.433],
    ["More time than usual", "Conflict", -0.07, -0.135, -0.003], ["", "Passion", 0.07, 0.013, 0.126],
  ];
  const fx = (v) => 290 + (v + 1) / 2.6 * 330, fmt = (v) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(2);
  $("het-fixed").innerHTML = [-1, -0.5, 0, 0.5, 1, 1.5].map((v) => `<line x1="${fx(v)}" x2="${fx(v)}" y1="8" y2="172" stroke="var(${v ? "--line" : "--edge"})"/><text x="${fx(v)}" y="192" text-anchor="middle">${v ? fmt(v).replace(/0$/, "") : 0}</text>`).join("")
    + FX.map(([group, name, b, lo, hi], i) => { const y = 28 + i * 38 + (i > 1 ? 10 : 0); return `<text x="0" y="${y + 5}" class="strong">${group}</text><text x="190" y="${y + 5}">${name}</text>
      <line x1="${fx(lo)}" x2="${fx(hi)}" y1="${y}" y2="${y}" stroke="var(--lake)" stroke-width="3"/><circle cx="${fx(b)}" cy="${y}" r="6" fill="var(--lake)" stroke="var(--surface)" stroke-width="2"/><text x="640" y="${y + 5}" class="strong">${fmt(b)}</text>`; }).join("")
    + `<text x="${fx(0.25)}" y="214" text-anchor="middle">Difference in points, on a 0 to 10 scale</text>`;

  // ---- Spread of each effect ----
  const W = 0.8 / 29, hx = (v) => 20 + (v + 0.3) / 0.6 * 380, hy = (n) => 190 - n / 58 * 160;
  function hist(id, start, counts, avg, lo, hi, less, more) {
    $(id).innerHTML = counts.map((n, i) => n ? `<rect x="${hx(start + i * W) + 1}" width="${W / 0.6 * 380 - 2}" y="${hy(n)}" height="${190 - hy(n)}" fill="var(--dots)"/>` : "").join("")
      + `<line x1="20" x2="400" y1="190" y2="190" stroke="var(--edge)"/><line x1="${hx(0)}" x2="${hx(0)}" y1="22" y2="190" stroke="var(--soft)" stroke-width="1.5"/><text x="${hx(0)}" y="208" text-anchor="middle">0</text>
      <text x="20" y="208">← ${less}</text><text x="400" y="208" text-anchor="end">${more} →</text>
      <line x1="${hx(avg)}" x2="${hx(avg)}" y1="22" y2="190" stroke="var(--lake)" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${hx(avg)}" y="14" text-anchor="middle" class="strong">Average ${fmt(avg)}</text>
      <path d="M${hx(lo)} 218 v6 H${hx(hi)} v-6" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="${(hx(lo) + hx(hi)) / 2}" y="242" text-anchor="middle">95% of people: ${fmt(lo)} to ${fmt(hi)}</text>`;
  }
  hist("het-conflict", -0.4 + 5 * W, [1, 5, 7, 8, 10, 16, 23, 51, 50, 40, 7, 3], mean[0], -0.2067, 0.0225, "Less conflict", "More");
  hist("het-passion", -0.4 + 9 * W, [1, 0, 1, 1, 10, 24, 41, 54, 38, 21, 14, 7, 3, 3, 1, 2], mean[1], -0.0327, 0.2064, "Less passion", "More");

  // ---- Both at once, with the ellipse ----
  const L = 46, T = 10, N = 470, x = (v) => L + (v + 0.45) / 0.8 * N, y = (v) => T + (0.45 - v) / 0.8 * N, plot = $("het-plot"), text = $("het-text");
  const ellipse = Array.from({ length: 120 }, (_, i) => { // 95% region of a bivariate normal
    const k = Math.sqrt(5.991), d = Math.acos(r), a = i / 60 * Math.PI;
    return `${x(mean[0] + k * sd[0] * Math.cos(a + d / 2)).toFixed(1)} ${y(mean[1] + k * sd[1] * Math.cos(a - d / 2)).toFixed(1)}`;
  });
  const area = { q2: [L, T, x(0) - L, y(0) - T], q1: [x(0), T, L + N - x(0), y(0) - T], q3: [L, y(0), x(0) - L, T + N - y(0)], q4: [x(0), y(0), L + N - x(0), T + N - y(0)] };
  const dots = (list, own) => list.map(([a, b]) => `<circle cx="${x(a / 1e4).toFixed(1)}" cy="${y(b / 1e4).toFixed(1)}" r="4" ${own ? 'fill="var(--lake)" fill-opacity=".55" stroke="var(--lake)"' : 'fill="var(--surface)" fill-opacity=".35" stroke="var(--ink)"'} stroke-opacity=".75" stroke-width="1.2"/>`).join("");
  plot.innerHTML = Object.entries(area).map(([k, [ax, ay, w, h]]) => {
    const right = k === "q1" || k === "q4", top = k === "q1" || k === "q2", tx = right ? ax + w - 10 : ax + 10, ty = top ? ay + 24 : ay + h - 28;
    return `<g data-quad="${k}" tabindex="0" role="button" aria-label="${QUADS[k][0]}, ${QUADS[k][1]}"><rect x="${ax}" y="${ay}" width="${w}" height="${h}"/><text x="${tx}" y="${ty}" text-anchor="${right ? "end" : "start"}" class="strong">${QUADS[k][0]}</text><text x="${tx}" y="${ty + 18}" text-anchor="${right ? "end" : "start"}">${QUADS[k][1]}</text></g>`;
  }).join("")
    + `<g pointer-events="none"><rect x="${L}" y="${T}" width="${N}" height="${N}" fill="none" stroke="var(--edge)"/><path d="M${x(0)} ${T}V${T + N}M${L} ${y(0)}H${L + N}" stroke="var(--soft)" stroke-width="1.5"/>
      ${dots(PEOPLE.cohabitating, false)}${dots(PEOPLE.distance, true)}
      <path d="M${ellipse.join("L")}Z" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M${x(mean[0])} ${y(mean[1]) - 10}l10 10-10 10-10-10z" fill="var(--ink)" stroke="var(--surface)" stroke-width="2.5"/>
      ${[-0.4, -0.2, 0, 0.2].map((v) => `<text x="${x(v)}" y="${T + N + 18}" text-anchor="middle">${v ? fmt(v).replace(/0$/, "") : 0}</text>`).join("")}${[-0.2, 0, 0.2, 0.4].map((v) => `<text x="${L - 6}" y="${y(v) + 5}" text-anchor="end">${v ? fmt(v).replace(/0$/, "") : 0}</text>`).join("")}
      <text x="${L + N / 2}" y="${T + N + 42}" text-anchor="middle">← Less conflict with more time together. More conflict →</text></g>`;
  let kept = "q2";
  function show(k) {
    const [name, share, what, note] = QUADS[k];
    text.innerHTML = `<div class="stat"><b>${share}</b>${name}</div><p>${what}</p><p>${note}</p>`;
    plot.querySelectorAll("[data-quad]").forEach((g) => g.classList.toggle("on", g.dataset.quad === k));
  }
  const at = (e) => e.target.closest("[data-quad]")?.dataset.quad;
  plot.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse" && at(e)) show(at(e)); });
  plot.addEventListener("pointerleave", () => show(kept));
  plot.addEventListener("click", (e) => { if (at(e)) show(kept = at(e)); });
  plot.addEventListener("focusin", (e) => { if (at(e) && e.target.matches(":focus-visible")) show(kept = at(e)); });
  show(kept);
})();
