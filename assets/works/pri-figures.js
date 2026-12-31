// Ridgeline of the 13 PRI items, and correlations between the PRI and 31 validation measures.
// Counts were computed from the public Study 2 data (https://osf.io/6wecp/); no individual answers are stored here.
// Correlations are from Table 7 of the article (https://doi.org/10.1037/pas0001145).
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

  // ---- Correlations with the validation measures ----
  // Each row: overall, conspicuous, insecure, crude, in hundredths. * means p < .05.
  const COLS = [["Overall", "Overall"], ["Conspicuous", "Consp."], ["Insecure", "Insec."], ["Crude", "Crude"]];
  const VALID = [
    ["Personality", [["Extraversion", "12* 10 17* 7"], ["Neuroticism", "16* 9 21* 15*"]]],
    ["Relationships", [["Mate retention", "35* 32* 35* 29*"], ["Commitment to pursue", "27* 28* 26* 21*"], ["Sexual narcissism", "25* 24* 24* 24*"], ["Romantic beliefs", "19* 20* 15* 16*"],
      ["Anxious attachment", "16* 8 13* 26*"], ["Relationship quality", "11* 13* -1 15*"], ["Avoidant attachment", "-7 -10 -7 -1"]]],
    // The article's self-control score runs from good to poor, so it is labeled that way here
    ["Self-regulation", [["Poor self-control", "24* 13* 29* 26*"], ["Impulsiveness: motor", "23* 20* 25* 20*"], ["Behavioral activation", "14* 16* 11 11"], ["Impulsiveness: attention", "12* 4 19* 13*"], ["Impulsiveness: nonplanning", "3 -1 6 4"]]],
    ["Social and emotional", [["Entitlement", "33* 29* 30* 33*"], ["Submissive compassion", "28* 28* 25* 25*"], ["Need to belong", "15* 11* 20* 11*"], ["Need for sharedness", "6 7 15* -5"],
      ["Need for shared reality", "6 6 2 9"], ["Compassion", "2 5 2 -3"], ["Intellectual humility", "-10 -10 -8 -12*"], ["Empathic concern", "-12* -12* -11* -10"]]],
    ["Dark personality", [["Narcissism (SD3)", "31* 35* 23* 25*"], ["Narcissistic grandiosity", "31* 28* 28* 31*"], ["Psychopathy (SD3)", "26* 22* 28* 23*"], ["Narcissistic vulnerability", "22* 14* 23* 26*"],
      ["Narcissistic admiration", "19* 18* 19* 14*"], ["Narcissistic rivalry", "18* 12* 17* 25*"], ["Psychopathy (LSRP)", "18* 14* 18* 19*"], ["Narcissism (NPI)", "17* 14* 13* 20*"], ["Machiavellianism (SD3)", "15* 9 13* 20*"]]],
  ];
  const dec = (v) => (v < 0 ? "−" : "") + "." + String(Math.abs(v)).padStart(2, "0");
  const cell = (code) => {
    const v = parseInt(code, 10), t = Math.min(1, Math.abs(v) / 38), to = v < 0 ? [184, 164, 140] : [32, 112, 136];
    const fill = [32, 36, 38].map((c, i) => Math.round(c + (to[i] - c) * t)).join(",");
    return `<td class="${code.endsWith("*") ? "sig" : ""}" style="background:rgb(${fill})">${dec(v)}</td>`;
  };
  $("pri-valid").innerHTML = VALID.map(([group, rows]) => `<table><thead><tr><th scope="col">${group}</th>${COLS.map(([long, short]) => `<th scope="col"><span class="long">${long}</span><abbr class="short" title="${long}">${short}</abbr></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([name, codes]) => `<tr><th scope="row">${name}</th>${codes.split(" ").map(cell).join("")}</tr>`).join("")}</tbody></table>`).join("");
})();