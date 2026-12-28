// Chooses survey questions live in the browser, trading consistency against prediction.
// Selection uses the first half of the respondents; every score shown uses the second half.
(async () => {
  const root = document.getElementById("demo");
  const $ = (id) => document.getElementById(id);
  let data;
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
  } catch {
    root.textContent = "The demo data did not load. Try refreshing the page.";
    return;
  }
  const P = data.items.length;

  function half(from, to) {
    const rows = data.answers.slice(from, to).map((s) => [...s].map(Number));
    const y = [...data.joined.slice(from, to)].map(Number);
    const n = rows.length, mean = Array(P).fill(0);
    rows.forEach((r) => r.forEach((v, j) => { mean[j] += v / n; }));
    const cov = mean.map((_, a) => mean.map((_, b) =>
      rows.reduce((s, r) => s + (r[a] - mean[a]) * (r[b] - mean[b]), 0) / (n - 1)));
    return { rows, y, cov };
  }
  const pick = half(0, data.split), grade = half(data.split, data.answers.length);

  function alpha(d, set) {
    let own = 0, all = 0;
    for (const a of set) { own += d.cov[a][a]; for (const b of set) all += d.cov[a][b]; }
    return (set.length / (set.length - 1)) * (1 - own / all);
  }
  const totals = (d, set) => d.rows.map((r) => set.reduce((t, j) => t + r[j], 0));
  // AUC from counts of each total score, with ties worth half. `extra` is one more question to add in.
  function auc(d, base, extra = -1) {
    const yes = new Float64Array(5 * P + 1), no = new Float64Array(5 * P + 1);
    for (let i = 0; i < base.length; i++) (d.y[i] ? yes : no)[base[i] + (extra < 0 ? 0 : d.rows[i][extra])]++;
    let below = 0, wins = 0, nYes = 0;
    for (let t = 0; t < yes.length; t++) { wins += yes[t] * (below + no[t] / 2); below += no[t]; nYes += yes[t]; }
    return wins / (nYes * below);
  }
  // Worth of `rest` plus question j, given the total scores for `rest`.
  const value = (rest, base, j, w) =>
    (w < 1 && rest.length ? (1 - w) * alpha(pick, [...rest, j]) : 0) + (w > 0 ? w * (2 * auc(pick, base, j) - 1) : 0);

  function bestAddition(rest, allowed, w) {
    const base = totals(pick, rest);
    let j = -1, v = -Infinity;
    for (const c of allowed) if (!rest.includes(c)) { const s = value(rest, base, c, w); if (s > v) { v = s; j = c; } }
    return { j, v };
  }
  // Build a survey one question at a time, then swap questions while that helps.
  // Starting once from each pair of themes keeps it from settling on a poor set.
  const everyone = data.items.map((_, j) => j);
  const names = [...new Set(data.items.map((d) => d.theme))];
  const starts = names.flatMap((a, i) => names.slice(i + 1).map((b) => everyone.filter((j) => [a, b].includes(data.items[j].theme))));
  function search(k, w) {
    let winner = null, top = -Infinity;
    for (const start of starts) {
      let set = [], best = -Infinity;
      while (set.length < k) {
        const add = bestAddition(set, set.length < start.length ? start : everyone, w);
        set.push(add.j); best = add.v;
      }
      for (let moved = true; moved;) {
        moved = false;
        for (let i = 0; i < k; i++) {
          const rest = set.filter((_, n) => n !== i), swap = bestAddition(rest, everyone, w);
          if (swap.v > best + 1e-9) { best = swap.v; set = [...rest, swap.j]; moved = true; }
        }
      }
      if (best > top) { top = best; winner = set; }
    }
    return winner;
  }

  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cache = new Map();
  function forLength(k) {
    if (!cache.has(k)) {
      const score = (set) => ({ set, x: alpha(grade, set), y: auc(grade, totals(grade, set)) });
      const path = Array.from({ length: 11 }, (_, i) => score(search(k, i / 10)));
      const random = Array.from({ length: 120 }, () => {
        const pool = [...Array(P).keys()];
        for (let i = P - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        return score(pool.slice(0, k));
      });
      cache.set(k, { path, random });
    }
    return cache.get(k);
  }

  const X = [0.3, 1], Y = [0.6, 0.85], box = { l: 66, r: 510, t: 10, b: 312 };
  const sx = (v) => box.l + ((v - X[0]) / (X[1] - X[0])) * (box.r - box.l);
  const sy = (v) => box.b - ((v - Y[0]) / (Y[1] - Y[0])) * (box.b - box.t);
  const f = (v) => v.toFixed(2);
  const lean = (i) => (i === 5 ? "Even balance" : `${Math.abs(i - 5) * 20}% toward ${i < 5 ? "consistency" : "prediction"}`);
  const themes = [...new Set(data.items.map((d) => d.theme))];

  function draw() {
    const k = +$("d-k").value, w = +$("d-w").value;
    const { path, random } = forLength(k), now = path[w];
    $("d-k-out").textContent = k;
    $("d-w").setAttribute("aria-valuetext", lean(w));
    $("d-alpha").textContent = f(now.x);
    $("d-auc").textContent = f(now.y);
    const beat = random.filter((r) => r.y < now.y).length;
    $("d-note").textContent = `This survey predicts better than ${beat} of ${random.length} surveys built from ${k} random questions.`;

    let s = "";
    for (const t of [0.7, 0.8]) s += `<line x1="${box.l}" x2="${box.r}" y1="${sy(t)}" y2="${sy(t)}" stroke="#e6e6e5"/><text x="${box.l - 8}" y="${sy(t) + 4}" text-anchor="end">${f(t)}</text>`;
    for (const t of [0.4, 0.6, 0.8, 1]) s += `<text x="${sx(t)}" y="${box.b + 18}" text-anchor="middle">${f(t)}</text>`;
    s += `<line x1="${box.l}" x2="${box.r}" y1="${box.b}" y2="${box.b}" stroke="#a9aaad"/>`;
    s += `<text x="${(box.l + box.r) / 2}" y="${box.b + 40}" text-anchor="middle">Consistency (alpha)</text><text transform="translate(12 ${(box.t + box.b) / 2}) rotate(-90)" text-anchor="middle">Prediction (AUC)</text>`;
    for (const r of random) s += `<circle cx="${sx(r.x)}" cy="${sy(r.y)}" r="3" fill="#c9c9c8"/>`;
    path.forEach((p) => { s += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="5" fill="#fff" stroke="#55575d" stroke-width="2"/>`; });
    s += `<circle cx="${sx(now.x)}" cy="${sy(now.y)}" r="9" fill="#b8122f" stroke="#fff" stroke-width="2"/>`;
    path.forEach((p, i) => { s += `<circle data-i="${i}" cx="${sx(p.x)}" cy="${sy(p.y)}" r="13" fill="transparent"/>`; });
    $("d-plot").innerHTML = s;
    $("d-plot").querySelectorAll("[data-i]").forEach((c) => {
      c.onpointerenter = () => { const p = path[c.dataset.i]; $("d-tip").textContent = `${lean(+c.dataset.i)}: consistency ${f(p.x)}, prediction ${f(p.y)}`; };
    });

    $("d-items").innerHTML = themes.map((t) =>
      `<div><h4>${t}</h4><ul>${data.items.map((d, j) => d.theme === t ? `<li class="${now.set.includes(j) ? "on" : ""}">${d.text}${now.set.includes(j) ? '<span class="visually-hidden"> (kept)</span>' : ""}</li>` : "").join("")}</ul></div>`).join("");
    $("d-table").innerHTML = "<tr><th>Setting</th><th>Consistency</th><th>Prediction</th></tr>" +
      path.map((p, i) => `<tr><td>${lean(i)}</td><td>${f(p.x)}</td><td>${f(p.y)}</td></tr>`).join("");
  }
  $("d-k").addEventListener("input", draw);
  $("d-w").addEventListener("input", draw);
  draw();
})();
