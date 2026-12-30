// Ridgeline and correlation heatmap for the 13 PRI items.
// Counts and correlations were computed from the public Study 2 data (https://osf.io/6wecp/); no individual answers are stored here.
(() => {
  const $ = (id) => document.getElementById(id);
  const FACETS = [["Conspicuous", "#56bfdb"], ["Insecure", "#b8a48c"], ["Crude", "#a7adb0"]];
  const ITEMS = [ // [text, short label, facet, how many people chose 1 to 7]
    ["Send them cards or letters without telling them", "Cards or letters", 0, [134, 60, 36, 71, 64, 39, 40]],
    ["Send them lots of gifts", "Lots of gifts", 0, [157, 68, 64, 71, 47, 16, 21]],
    ["Surprise them by showing up unannounced", "Unannounced visit", 0, [100, 72, 64, 75, 57, 42, 35]],
    ["Show up before or after they get off work", "Before/after work", 0, [54, 39, 38, 70, 108, 70, 63]],
    ["Show up before/after their social activities", "Before/after activities", 0, [146, 56, 36, 74, 73, 35, 24]],
    ["Ask them about their relationships with other people", "Ask about others", 1, [93, 61, 74, 82, 68, 40, 27]],
    ["Watch them from a distance", "Watch from a distance", 1, [229, 56, 42, 44, 34, 19, 21]],
    ["Check up on them through mutual acquaintances/friends", "Check via friends", 1, [88, 70, 70, 75, 84, 31, 27]],
    ["Go through their private things", "Private things", 1, [274, 74, 38, 34, 13, 6, 4]],
    ["Send explicit images to them", "Explicit images", 2, [155, 72, 53, 52, 45, 23, 43]],
    ["Touch them in an intimate way", "Intimate touch", 2, [112, 37, 39, 73, 67, 41, 72]],
    ["Describe sex acts to them", "Describe sex acts", 2, [180, 65, 48, 61, 47, 19, 25]],
    ["Use profanity and/or obscenities when talking to them", "Profanity", 2, [102, 79, 57, 73, 52, 32, 47]],
  ];
  const R = [[59],[58,53],[37,37,50],[54,51,61,57],[34,27,38,33,46],[24,27,35,20,36,42],[36,28,32,21,38,47,40],[21,33,34,24,36,43,39,25],[18,12,18,20,20,20,6,4,28],[39,33,36,31,35,43,13,26,33,45],[28,26,35,25,36,37,16,20,34,57,54],[15,14,16,14,11,18,-4,8,8,37,40,40]];
  const total = (c) => c.reduce((a, b) => a + b, 0), avg = (c) => c.reduce((s, n, i) => s + n * (i + 1), 0) / total(c);

  // ---- Ridgeline: smoothed answers to each item, least to most endorsed ----
  const order = [...ITEMS].sort((a, b) => avg(b[3]) - avg(a[3])), narrow = matchMedia("(max-width: 600px)");
  function ridge() {
    const phone = narrow.matches, W = phone ? 420 : 860, L = phone ? 14 : 400, rowH = phone ? 66 : 40, top = 56, x = (v) => L + (v - 0.4) / 7.2 * (W - L - 14), last = top + (order.length - 1) * rowH;
    const svg = $("pri-ridge"); svg.setAttribute("viewBox", `0 0 ${W} ${last + 54}`);
    svg.innerHTML = [1, 2, 3, 4, 5, 6, 7].map((v) => `<line x1="${x(v)}" x2="${x(v)}" y1="16" y2="${last}" stroke="var(--line)"/><text x="${x(v)}" y="${last + 20}" text-anchor="middle">${v}</text>`).join("")
      + `<text x="${x(1)}" y="${last + 42}" text-anchor="${phone ? "start" : "middle"}">Extremely unlikely</text><text x="${x(7)}" y="${last + 42}" text-anchor="${phone ? "end" : "middle"}">Extremely likely</text>`
      + order.map(([text, short, f, c], i) => {
        const y = top + i * rowH, n = total(c), color = FACETS[f][1];
        const height = (v) => c.reduce((s, k, j) => s + k / n * Math.exp(-(((v - j - 1) / 0.55) ** 2) / 2), 0) * 88;
        const pts = Array.from({ length: 73 }, (_, j) => 0.4 + j / 10).map((v) => `${x(v).toFixed(1)} ${(y - height(v)).toFixed(1)}`);
        let sum = 0; const med = c.findIndex((k) => (sum += k) >= n / 2) + 1;
        return `<g><title>${text}: average ${avg(c).toFixed(1)}, median ${med}</title><path d="M${x(0.4)} ${y}L${pts.join("L")}L${x(7.6)} ${y}Z" fill="${color}" fill-opacity=".38"/><path d="M${pts.join("L")}" fill="none" stroke="${color}" stroke-width="2"/><line x1="${x(0.4)}" x2="${x(7.6)}" y1="${y}" y2="${y}" stroke="var(--edge)" stroke-width=".7"/>
          <line x1="${x(med)}" x2="${x(med)}" y1="${y}" y2="${y - height(med)}" stroke="var(--ink)" stroke-width="2"/>
          ${phone ? `<text x="${W - 14}" y="${y - 34}" text-anchor="end" class="strong" stroke="var(--surface)" stroke-width="4" paint-order="stroke">${short}</text>` : `<text x="${L - 16}" y="${y - 3}" text-anchor="end" style="fill:var(--ink)">${text}</text>`}</g>`;
      }).join("");
  }
  ridge(); narrow.addEventListener("change", ridge);

  // ---- Correlation heatmap ----
  // Phones get smaller squares without numbers inside, and numbered columns
  const small = narrow.matches, C = small ? 18 : 33, LX = small ? 182 : 158, T = 8, map = $("pri-heat");
  if (small) map.setAttribute("viewBox", "0 0 402 250");
  const mix = (r) => { const t = Math.min(1, Math.max(0, r) / 0.62), a = [32, 36, 38], b = [86, 191, 219]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`; };
  const dec = (r) => (r < 0 ? "−" : "") + Math.abs(r).toFixed(2).slice(1);
  let s = "";
  R.forEach((row, i) => row.forEach((v, j) => {
    const a = ITEMS[i + 1], b = ITEMS[j], r = v / 100;
    s += `<g data-cell="${i + 1},${j}"><rect x="${LX + j * C + 1}" y="${T + i * C + 1}" width="${C - 2}" height="${C - 2}" fill="${mix(r)}"/>${small ? "" : `<text x="${LX + j * C + C / 2}" y="${T + i * C + C / 2 + 4}" text-anchor="middle" pointer-events="none" style="font-size:11px;fill:${r > 0.36 ? "#101112" : "var(--ink)"}">${dec(r)}</text>`}</g>`;
  }));
  ITEMS.forEach(([, short, f], i) => {
    if (i) s += `<text x="${LX - 8}" y="${T + (i - 1) * C + C / 2 + 4}" text-anchor="end" style="fill:${FACETS[f][1]}">${small ? `${short} ${i + 1}` : short}</text>`;
    if (i < 12) s += small ? `<text x="${LX + i * C + C / 2}" y="${T + 12 * C + 17}" text-anchor="middle" style="font-size:13px;fill:${FACETS[f][1]}">${i + 1}</text>` : `<text transform="translate(${LX + i * C + C / 2 + 4} ${T + 12 * C + 10}) rotate(-52)" text-anchor="end" style="fill:${FACETS[f][1]}">${short}</text>`;
  });
  for (const [from, to] of [[0, 4], [5, 8], [9, 12]]) { // Outline the pairs that belong to the same flavor
    const px = (v) => LX + v * C, py = (v) => T + (v - 1) * C; let d = `M${px(from)} ${py(from + 1)}`;
    for (let k = from; k < to; k++) d += `H${px(k + 1)}V${py(k + 2)}`;
    s += `<path d="${d}H${px(from)}Z" fill="none" stroke="var(--ink)" stroke-width="2" pointer-events="none"/>`;
  }
  map.innerHTML = s;
  const pairs = R.flatMap((row, i) => row.map((v, j) => [ITEMS[i + 1][2] === ITEMS[j][2], v / 100]));
  const m = (same) => { const l = pairs.filter((p) => p[0] === same); return dec(l.reduce((t, p) => t + p[1], 0) / l.length); };
  $("pri-same").textContent = m(true); $("pri-diff").textContent = m(false);
  const tip = $("pri-pair"), rest = tip.innerHTML;
  const read = (e) => { const c = e.target.closest("[data-cell]"); if (!c) return; const [i, j] = c.dataset.cell.split(",").map(Number); tip.innerHTML = `<strong>${dec(R[i - 1][j] / 100)}</strong> ${ITEMS[i][0]}, and ${ITEMS[j][0].charAt(0).toLowerCase() + ITEMS[j][0].slice(1)}.`; };
  map.addEventListener("pointerover", read); map.addEventListener("click", read); map.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") tip.innerHTML = rest; });
})();
