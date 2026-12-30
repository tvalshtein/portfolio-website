// Illustrates matching with simulated people. Nothing here is study data.
(() => {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const person = (school, strain) => { const z = normal(); return { school: clamp(school + 2 * z, 8, 23), strain: clamp(strain + 1.8 * (-0.4 * z + 0.92 * normal()), 0, 10) }; };
  const apart = Array.from({ length: 90 }, () => person(16.8, 5.6));
  const together = Array.from({ length: 330 }, () => person(14.2, 4));

  // Pair each long-distance person with the closest unused cohabitating person.
  const free = new Set(together), pairs = [];
  for (const a of apart) {
    let best = null, d = Infinity;
    for (const t of free) { const e = ((a.school - t.school) / 2.2) ** 2 + ((a.strain - t.strain) / 1.9) ** 2; if (e < d) { d = e; best = t; } }
    if (d < 0.12) { free.delete(best); pairs.push([a, best]); }
  }
  const mean = (g, k) => g.reduce((s, p) => s + p[k], 0) / g.length;
  const x = (v) => 44 + (v - 7) / 17 * 466, y = (v) => 280 - v / 10.5 * 268;
  const typical = (k) => pairs.reduce((s, [a, b]) => s + Math.abs(a[k] - b[k]), 0) / pairs.length;
  const root = document.getElementById("match"), svg = root.querySelector("svg");

  function show(mode) {
    const matched = mode === "matched";
    const A = matched ? pairs.map((p) => p[0]) : apart, B = matched ? pairs.map((p) => p[1]) : together;
    const inPair = new Set(pairs.flat());
    const dot = (p, own) => {
      const faded = matched && !inPair.has(p);
      return `<circle cx="${x(p.school)}" cy="${y(p.strain)}" r="${own ? 4.5 : 4}" fill="${own ? "var(--lake)" : "var(--surface)"}" stroke="${own ? "var(--surface)" : "var(--ink)"}" stroke-width="${own ? 1 : 1.5}" opacity="${faded ? 0.15 : 1}"/>`;
    };
    svg.innerHTML = `<line x1="44" x2="510" y1="280" y2="280" stroke="var(--edge)"/>
      ${[8, 12, 16, 20].map((a) => `<text x="${x(a)}" y="298" text-anchor="middle">${a}</text>`).join("")}
      ${[0, 5, 10].map((v) => `<line x1="44" x2="510" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}
      <text x="277" y="322" text-anchor="middle">Years of schooling</text><text transform="translate(12 146) rotate(-90)" text-anchor="middle">Financial strain</text>
      ${matched ? pairs.map(([a, b]) => `<line x1="${x(a.school)}" y1="${y(a.strain)}" x2="${x(b.school)}" y2="${y(b.strain)}" stroke="var(--ink)" stroke-width="1"/>`).join("") : ""}
      ${together.map((p) => dot(p, false)).join("")}${apart.map((p) => dot(p, true)).join("")}`;
    const gap = (k) => Math.abs(mean(A, k) - mean(B, k)).toFixed(1);
    root.querySelector("#match-text").innerHTML = `<div class="stat"><b>${gap("school")} years</b>Difference in average schooling</div>
      <div class="stat"><b>${gap("strain")} points</b>Difference in average financial strain</div>
      <p style="font-size:.92rem">${matched
        ? `${pairs.length} long-distance people are each paired with a similar cohabitating person. Within a pair, the two differ by about ${typical("school").toFixed(1)} years of schooling and ${typical("strain").toFixed(1)} points of strain. Everyone else is left out.`
        : "The two groups differ before you compare how they are doing, so any difference in passion could really be about schooling or money."}</p>`;
    root.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  }
  root.addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (b) show(b.dataset.mode); });
  show("all");
})();
