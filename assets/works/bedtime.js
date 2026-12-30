// The if-then plan, and two line charts from Valshtein, Oettingen & Gollwitzer (2020), Study 1.
(() => {
  const plan = document.getElementById("plan"), out = plan.querySelector(".plan-out");
  const tidy = (name) => plan.querySelector(`[name=${name}]`).value.trim().replace(/[.!]+$/, "");
  // Keep "I", "I'm" and names as typed; only lower a leading "The", "My", "When" and so on.
  const lower = (s) => (/^I\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
  function write() {
    const obstacle = tidy("obstacle"), action = tidy("action").replace(/^(I will|I'll|I’ll|I can) /i, "");
    out.textContent = `If ${obstacle ? lower(obstacle) : "my obstacle comes up"}, then I will ${action ? lower(action) : "do what overcomes it"}.`;
  }
  plan.addEventListener("input", write);
  write();

  const MCII = "var(--lake)", CONTROL = "var(--soft)";
  function chart(id, { times, range, ticks, digits, series }) {
    const L = 40, R = 378, T = 12, B = 262;
    const x = (i) => L + 24 + i / (times.length - 1) * (R - L - 24);
    const y = (v) => B - (v - range[0]) / (range[1] - range[0]) * (B - T);
    let s = ticks.map((t) => `<line x1="${L}" x2="${R}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${t}</text>`).join("");
    s += times.map((t, i) => `<text x="${x(i)}" y="${B + 24}" text-anchor="middle">${t}</text>`).join("");
    for (const { name, color, mean, se } of series) {
      s += `<polyline points="${mean.map((v, i) => `${x(i)},${y(v)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
      mean.forEach((v, i) => {
        s += `<g><title>${name}, ${times[i].toLowerCase()}: ${v.toFixed(digits)} (standard error ${se[i].toFixed(digits || 1)})</title>
          <line x1="${x(i)}" x2="${x(i)}" y1="${y(v - se[i])}" y2="${y(v + se[i])}" stroke="${color}" stroke-width="1.5"/>
          <circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${color}" stroke="var(--surface)" stroke-width="2"/><circle cx="${x(i)}" cy="${y(v)}" r="16" fill="transparent"/></g>`;
      });
      const last = mean.length - 1;
      s += `<text class="strong" x="${x(last) + 14}" y="${y(mean[last]) + 5}">${mean[last].toFixed(digits)}</text>`;
    }
    document.getElementById(id).innerHTML = s;
  }
  chart("minutes", { times: ["Before", "3 weeks later"], range: [0, 120], ticks: [0, 30, 60, 90, 120], digits: 0, series: [
    { name: "Positive thinking", color: CONTROL, mean: [104.254, 90.914], se: [5.261, 5.923] },
    { name: "MCII", color: MCII, mean: [96.608, 63.483], se: [5.22, 5.877] }] });
  chart("commitment", { times: ["Before", "Right after", "3 weeks later"], range: [3, 4.5], ticks: [3, 3.5, 4, 4.5], digits: 2, series: [
    { name: "Positive thinking", color: CONTROL, mean: [3.52, 3.99, 3.49], se: [0.098, 0.069, 0.067] },
    { name: "MCII", color: MCII, mean: [3.55, 4.18, 3.84], se: [0.099, 0.071, 0.069] }] });
})();
