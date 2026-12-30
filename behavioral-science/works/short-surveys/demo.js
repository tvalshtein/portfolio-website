// "Pick four questions": every possible four-question survey, scored on consistency, coverage and prediction.
// The students are invented by tools/simulate-demo-data.R.
(async () => {
  const root = document.getElementById("demo"), $ = (id) => document.getElementById(id), K = 4;
  let data;
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
  } catch {
    root.textContent = "The demo data did not load. Try refreshing the page.";
    return;
  }
  const P = data.items.length, rows = data.answers.map((s) => [...s].map(Number)), stayed = [...data.stayed].map(Number);
  const mean = data.items.map((_, j) => rows.reduce((t, r) => t + r[j], 0) / rows.length);
  const cov = mean.map((_, a) => mean.map((_, b) => rows.reduce((t, r) => t + (r[a] - mean[a]) * (r[b] - mean[b]), 0) / (rows.length - 1)));

  function alpha(set) { // Cronbach's alpha
    let own = 0, all = 0;
    for (const a of set) { own += cov[a][a]; for (const b of set) all += cov[a][b]; }
    return (K / (K - 1)) * (1 - own / all);
  }
  function auc(set) { // Chance that someone who stayed outscores someone who quit, with ties worth half
    const yes = Array(5 * K + 1).fill(0), no = [...yes];
    rows.forEach((r, i) => { (stayed[i] ? yes : no)[set.reduce((t, j) => t + r[j], 0)]++; });
    let below = 0, wins = 0, n = 0;
    yes.forEach((y, t) => { wins += y * (below + no[t] / 2); below += no[t]; n += y; });
    return wins / (n * below);
  }
  const all = [];
  for (let a = 0; a < P; a++) for (let b = a + 1; b < P; b++) for (let c = b + 1; c < P; c++) for (let d = c + 1; d < P; d++) {
    const set = [a, b, c, d];
    all.push({ set, x: alpha(set), y: auc(set), cover: new Set(set.map((j) => data.items[j].theme)).size });
  }
  const top = (list, key) => list.reduce((m, s) => (s[key] > m[key] ? s : m));
  const PRESETS = {
    consistent: [top(all, "x"), "This is the survey that looks best on paper: short, tidy, and clearly about one thing. But that thing is excitement, and most people who sign up are already excited, whether or not they last. Try swapping any one question. Consistency always falls, so a search that rewards only consistency stops here."],
    predictive: [top(all, "y"), "The best predictor of all 495. But it skips excitement, its questions agree only loosely, so a low score would not tell the school much about what to fix."],
    both: [top(all.filter((s) => s.cover === 3 && s.x >= 0.7), "y"), "The best predictor among surveys that touch all three topics and keep consistency at .70 or higher, a common rule of thumb. It gives up some tidiness and a little prediction, and it says something about each reason people stay or quit."],
  };

  const themes = [...new Set(data.items.map((d) => d.theme))];
  const COLORS = { 1: "var(--sand)", 2: "var(--edge)", 3: "var(--lake)" };
  const box = { l: 58, r: 505, t: 12, b: 292 }, X = [0.45, 0.95], Y = [0.66, 0.9];
  const sx = (v) => box.l + (v - X[0]) / (X[1] - X[0]) * (box.r - box.l), sy = (v) => box.b - (v - Y[0]) / (Y[1] - Y[0]) * (box.b - box.t);
  const dec = (v) => v.toFixed(2).replace(/^0/, ""), per100 = (v) => Math.round(100 * v);
  $("d-plot").innerHTML = [70, 80, 90].map((v) => `<line x1="${box.l}" x2="${box.r}" y1="${sy(v / 100)}" y2="${sy(v / 100)}" stroke="var(--line)"/><text x="${box.l - 8}" y="${sy(v / 100) + 4}" text-anchor="end">${v}</text>`).join("")
    + [0.5, 0.6, 0.7, 0.8, 0.9].map((v) => `<text x="${sx(v)}" y="${box.b + 18}" text-anchor="middle">${dec(v)}</text>`).join("")
    + `<line x1="${box.l}" x2="${box.r}" y1="${box.b}" y2="${box.b}" stroke="var(--edge)"/>
       <text x="${(box.l + box.r) / 2}" y="${box.b + 42}" text-anchor="middle">More consistent →</text><text transform="translate(14 ${(box.t + box.b) / 2}) rotate(-90)" text-anchor="middle">Predicts better →</text>`
    + [...all].sort((a, b) => b.cover - a.cover).map((s) => `<circle cx="${sx(s.x).toFixed(1)}" cy="${sy(s.y).toFixed(1)}" r="${s.cover === 1 ? 5 : 3}" fill="${COLORS[s.cover]}" opacity="${s.cover === 1 ? 0.9 : 0.6}"/>`).join("")
    + all.filter((s) => s.cover === 1).map((s) => { const t = data.items[s.set[0]].theme, up = t === themes[2]; return `<text x="${sx(s.x).toFixed(1)}" y="${(sy(s.y) + (up ? -13 : 21)).toFixed(1)}" text-anchor="middle" stroke="var(--surface)" stroke-width="4" paint-order="stroke">All ${t.toLowerCase()}</text>`; }).join("")
    + `<circle id="d-near" r="6" fill="none" stroke="var(--ink)" stroke-width="2" visibility="hidden"/><circle id="d-you" r="9" fill="var(--ink)" stroke="var(--surface)" stroke-width="3"/>`;

  $("d-items").innerHTML = themes.map((t) => `<fieldset><legend>${t}</legend>${data.items.map((d, j) => d.theme === t
    ? `<label><input type="checkbox" value="${j}"> ${d.text}</label>` : "").join("")}</fieldset>`).join("");
  const boxes = [...$("d-items").querySelectorAll("input")];

  let last; // the previous complete survey, to describe what a swap did
  function show(note = "") {
    const set = boxes.filter((b) => b.checked).map((b) => +b.value), full = set.length === K;
    boxes.forEach((b) => { b.disabled = full && !b.checked; });
    const now = full && all.find((s) => s.set.every((j, i) => j === set[i]));
    $("d-count").textContent = full ? "Four chosen. Untick one to swap it." : `Choose ${K - set.length} more.`;
    $("d-alpha").textContent = now ? dec(now.x) : "–";
    $("d-auc").textContent = now ? `${per100(now.y)} in 100` : "–";
    $("d-alpha-bar").style.width = now ? `${Math.max(0, now.x) * 100}%` : 0;
    $("d-auc-bar").style.width = now ? `${now.y * 100}%` : 0;
    $("d-you").setAttribute("visibility", now ? "visible" : "hidden");
    if (now) { $("d-you").setAttribute("cx", sx(now.x)); $("d-you").setAttribute("cy", sy(now.y)); }
    $("d-cover").textContent = set.length ? `${new Set(set.map((j) => data.items[j].theme)).size} of 3` : "–";
    $("d-pips").innerHTML = themes.map((t) => `<i class="${set.some((j) => data.items[j].theme === t) ? "on" : ""}"></i>`).join("");
    if (!note && now && last && now !== last) {
      const move = (a, b, f) => (f(a) === f(b) ? `stays at ${f(b)}` : `${b > a ? "rises" : "falls"} from ${f(a)} to ${f(b)}`);
      note = `Consistency ${move(last.x, now.x, dec)}, and prediction ${move(last.y, now.y, per100)} in 100. This survey predicts better than ${all.filter((s) => s.y < now.y).length} of the other ${all.length - 1}.`;
    }
    if (now) last = now;
    $("d-note").textContent = note || (now ? "Untick a question to swap it." : "Pick four questions to see how your survey does.");
    root.querySelectorAll("[data-preset]").forEach((b) => b.setAttribute("aria-pressed", !!now && PRESETS[b.dataset.preset][0] === now));
  }
  function load(set, note) { boxes.forEach((b) => { b.checked = set.includes(+b.value); }); show(note); }

  $("d-items").addEventListener("change", () => show());
  root.querySelectorAll("[data-preset]").forEach((b) => { b.onclick = () => { const [s, note] = PRESETS[b.dataset.preset]; load(s.set, note); }; });

  // Point at the cloud to read the nearest survey, and click to load it.
  const plot = $("d-plot"), near = $("d-near"), TIP = $("d-tip").textContent;
  function nearest(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(plot.getScreenCTM().inverse());
    let best = null, d = 400;
    for (const s of all) { const q = (sx(s.x) - p.x) ** 2 + (sy(s.y) - p.y) ** 2; if (q < d) { d = q; best = s; } }
    return best;
  }
  plot.addEventListener("pointermove", (e) => {
    const s = nearest(e);
    near.setAttribute("visibility", s ? "visible" : "hidden");
    plot.style.cursor = s ? "pointer" : "";
    if (s) { near.setAttribute("cx", sx(s.x)); near.setAttribute("cy", sy(s.y)); }
    $("d-tip").textContent = s ? `${s.cover} of 3 topics, consistency ${dec(s.x)}, right ${per100(s.y)} times in 100. Click to load it.` : TIP;
  });
  plot.addEventListener("pointerleave", () => { near.setAttribute("visibility", "hidden"); $("d-tip").textContent = TIP; });
  plot.addEventListener("click", (e) => { const s = nearest(e); if (s) load(s.set); });

  load(PRESETS.consistent[0].set, PRESETS.consistent[1]);
})();
