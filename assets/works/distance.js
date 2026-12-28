// Illustrates matching with simulated people. Nothing here is study data.
(() => {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const person = (age, years) => { const z = normal(); return { age: clamp(age + 6 * z, 18, 60), years: clamp(years + 2.2 * (0.6 * z + 0.8 * normal()), 0.2, 16) }; };
  const apart = Array.from({ length: 30 }, () => person(27, 3.2));
  const together = Array.from({ length: 110 }, () => person(36, 7));

  // Pair each long-distance person with the closest unused person who lives with a partner.
  const free = new Set(together), pairs = [];
  for (const a of apart) {
    let best = null, d = Infinity;
    for (const t of free) { const e = ((a.age - t.age) / 7) ** 2 + ((a.years - t.years) / 2.6) ** 2; if (e < d) { d = e; best = t; } }
    if (d < 0.35) { free.delete(best); pairs.push([a, best]); }
  }
  const mean = (g, k) => g.reduce((s, p) => s + p[k], 0) / g.length;
  const x = (age) => 44 + (age - 16) / 46 * 466, y = (yrs) => 280 - yrs / 17 * 268;
  const root = document.getElementById("match"), svg = root.querySelector("svg");

  function show(mode) {
    const matched = mode === "matched";
    const A = matched ? pairs.map((p) => p[0]) : apart, B = matched ? pairs.map((p) => p[1]) : together;
    const inPair = new Set(pairs.flat());
    const dot = (p, own) => {
      const faded = matched && !inPair.has(p);
      return `<circle cx="${x(p.age)}" cy="${y(p.years)}" r="${own ? 5.5 : 5}" fill="${own ? "#17687d" : "#fff"}" stroke="${own ? "#fff" : "#55575d"}" stroke-width="${own ? 1.5 : 2}" opacity="${faded ? 0.15 : 1}"/>`;
    };
    svg.innerHTML = `<line x1="44" x2="510" y1="280" y2="280" stroke="#a9aaad"/>
      ${[20, 30, 40, 50, 60].map((a) => `<text x="${x(a)}" y="298" text-anchor="middle">${a}</text>`).join("")}
      ${[0, 5, 10, 15].map((v) => `<line x1="44" x2="510" y1="${y(v)}" y2="${y(v)}" stroke="#e6e6e5"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}
      <text x="277" y="322" text-anchor="middle">Age</text><text transform="translate(12 146) rotate(-90)" text-anchor="middle">Years together</text>
      ${matched ? pairs.map(([a, b]) => `<line x1="${x(a.age)}" y1="${y(a.years)}" x2="${x(b.age)}" y2="${y(b.years)}" stroke="#17181b" stroke-width="1.5"/>`).join("") : ""}
      ${together.map((p) => dot(p, false)).join("")}${apart.map((p) => dot(p, true)).join("")}`;
    const gap = (k) => Math.abs(mean(A, k) - mean(B, k)).toFixed(1);
    root.querySelector("#match-text").innerHTML = `<div class="stat"><b>${gap("age")} years</b>Difference in average age</div>
      <div class="stat"><b>${gap("years")} years</b>Difference in time together</div>
      <p style="font-size:.92rem">${matched
        ? `Each of ${pairs.length} long-distance people is paired with a similar person who lives with a partner. Everyone else is left out.`
        : "The two groups barely resemble each other, so any difference in passion could really be about age or time."}</p>`;
    root.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  }
  root.addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (b) show(b.dataset.mode); });
  show("all");
  document.getElementById("waffle").innerHTML = Array.from({ length: 100 }, (_, i) => `<i style="aspect-ratio:1;border-radius:50%;background:${i < 19 ? "#17687d" : "#d6d7d8"}"></i>`).join("");
})();
