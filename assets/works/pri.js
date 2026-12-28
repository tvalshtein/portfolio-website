// The 13-item presumptuous romantic intentions (PRI) scale, with a scoring report.
// Items, order and response labels follow Study 5 of Valshtein, Gollwitzer & Oettingen (2022).
(() => {
  const root = document.getElementById("pri");
  const endpoint = root.dataset.endpoint.trim();
  const LABELS = ["Extremely unlikely", "Moderately unlikely", "Slightly unlikely", "Neither likely nor unlikely", "Slightly likely", "Moderately likely", "Extremely likely"];
  const ITEMS = [ // [text, facet]
    ["Show up before or after they get off work", 0], ["Send explicit images to them", 2],
    ["Use profanity and/or obscenities when talking to them", 2], ["Surprise them by showing up unannounced", 0],
    ["Describe sex acts to them", 2], ["Watch them from a distance", 1],
    ["Ask them about their relationships with other people", 1], ["Check up on them through mutual acquaintances/friends", 1],
    ["Send them cards or letters without telling them", 0], ["Send them lots of gifts", 0],
    ["Go through their private things", 1], ["Show up before/after their social activities", 0], ["Touch them in an intimate way", 2],
  ];
  // Facet averages are the means of the item means in Table 2.
  const FACETS = [["Conspicuous", "Showing up, surprises, gifts", 3.44], ["Insecure", "Checking up, suspicion", 3.00], ["Crude", "Sexual or vulgar behavior", 3.07]];
  const M = 3.28, SD = 1.09; // Overall score, Study 1 validation sample, Table 3

  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  function normalCdf(z) { // Abramowitz & Stegun 26.2.17
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - p : p;
  }

  function intro() {
    root.innerHTML = `<p>${endpoint
      ? "You can choose at the end whether to save your answers. No name, email or other identifying detail is asked for."
      : "Your answers stay in this browser. Nothing is sent or saved."}</p>
      <button class="button" type="button" id="pri-start">I’m 18 or older. Start</button>`;
    root.querySelector("#pri-start").onclick = survey;
  }

  function survey() {
    root.innerHTML = `<form class="survey" novalidate>
      <p tabindex="-1" id="pri-top">Sometimes people engage in a variety of behaviors to get the attention of a romantic or sexual interest or relationship partner. You may have done some of these behaviors before.</p>
      <p><strong>Please indicate how likely you would be to engage in the following behaviors while trying to attract or maintain the interest of a romantic interest or relationship partner.</strong></p>
      ${ITEMS.map(([text], i) => `<fieldset><legend>${text}</legend><div class="scale">${LABELS.map((l, v) =>
        `<label title="${l}"><input type="radio" name="q${i}" value="${v + 1}" aria-label="${v + 1}, ${l}">${v + 1}</label>`).join("")}</div>
        <div class="ends" aria-hidden="true"><span>Extremely unlikely</span><span>Extremely likely</span></div></fieldset>`).join("")}
      ${endpoint ? `<fieldset class="consent"><legend>May I keep your anonymous answers?</legend><div style="clear:both">
        <label><input type="radio" name="keep" value="yes"> Yes. Save my 13 answers and today’s date to Timothy’s private spreadsheet.</label>
        <label><input type="radio" name="keep" value="no"> No. Just show me my report.</label></div></fieldset>` : ""}
      <p class="survey-error" role="alert"></p>
      <button class="button">See my report</button></form>`;
    const form = root.querySelector("form");
    root.querySelector("#pri-top").focus({ preventScroll: true });
    root.scrollIntoView({ block: "start" });
    form.onchange = (e) => e.target.closest("fieldset").classList.remove("missing");
    form.onsubmit = (e) => {
      e.preventDefault();
      const sets = [...form.querySelectorAll("fieldset")];
      sets.forEach((f) => f.classList.toggle("missing", !f.querySelector(":checked")));
      const missing = sets.filter((f) => f.classList.contains("missing"));
      if (missing.length) {
        form.querySelector(".survey-error").textContent = `${missing.length} question${missing.length > 1 ? "s" : ""} left to answer.`;
        missing[0].querySelector("input").focus();
        return;
      }
      const answers = ITEMS.map((_, i) => +form.elements[`q${i}`].value);
      report(answers, endpoint && form.elements.keep.value === "yes");
    };
  }

  function curve(score) {
    const L = 20, R = 500, B = 130, T = 14, x = (v) => L + (v - 1) / 6 * (R - L), y = (v) => B - Math.exp(-(((v - M) / SD) ** 2) / 2) * (B - T);
    const pts = Array.from({ length: 121 }, (_, i) => 1 + i / 20);
    const line = pts.map((v) => `${x(v).toFixed(1)},${y(v).toFixed(1)}`);
    const below = pts.filter((v) => v <= score).map((v) => `${x(v).toFixed(1)},${y(v).toFixed(1)}`);
    const anchor = score > 5.8 ? "end" : score < 2 ? "start" : "middle";
    return `<svg class="chart" viewBox="0 0 520 172" role="img" aria-label="Your score of ${score.toFixed(1)} on the spread of scores in the study sample, which averaged ${M}">
      <polygon points="${x(1)},${B} ${below.join(" ")} ${x(score)},${y(score)} ${x(score)},${B}" fill="#d3e5e9"/>
      <polyline points="${line.join(" ")}" fill="none" stroke="#8a8d91" stroke-width="2"/>
      <line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#a9aaad"/>
      <line x1="${x(score)}" x2="${x(score)}" y1="${T - 6}" y2="${B}" stroke="#17687d" stroke-width="3"/>
      ${[1, 2, 3, 4, 5, 6, 7].map((v) => `<text x="${x(v)}" y="${B + 18}" text-anchor="middle">${v}</text>`).join("")}
      <text class="strong" x="${x(score)}" y="${B + 38}" text-anchor="${anchor}">You: ${score.toFixed(1)}</text></svg>`;
  }

  function report(answers, keep) {
    const score = mean(answers), z = (score - M) / SD;
    const pct = Math.min(99, Math.max(1, Math.round(100 * normalCdf(z))));
    const where = z < -0.5 ? "below the average" : z > 0.5 ? "above the average" : "close to the average";
    const facet = FACETS.map((_, f) => mean(answers.filter((_, i) => ITEMS[i][1] === f)));
    root.innerHTML = `<div class="report"><h3 tabindex="-1">Your report</h3>
      <div class="two"><div>
        <p class="score">${score.toFixed(1)} <small>out of 7</small></p>
        <p>Your overall score is the average of your 13 answers. It is ${where} of ${M} in our study sample, and higher than roughly ${pct}% of people in it.</p>
      </div><div>${curve(score)}<p class="fig-note">The curve approximates the study sample from its average (${M}) and standard deviation (${SD}).</p></div></div>
      <h3>The three flavors</h3>
      ${FACETS.map(([name, about, avg], f) => `<div class="facet"><div><strong>${name}: ${facet[f].toFixed(1)}</strong><span>${about}</span></div>
        <div class="track" role="img" aria-label="You ${facet[f].toFixed(1)}, sample average ${avg.toFixed(1)}, on a scale of 1 to 7"><i class="avg" style="left:${(avg - 1) / 6 * 100}%"></i><i class="you" style="left:${(facet[f] - 1) / 6 * 100}%"></i></div></div>`).join("")}
      <p class="fig-note">Filled dots are you and open dots are the sample average, from 1 to 7. The overall score is much more reliable than these three.</p>
      <h3>How to read this</h3>
      <p>This is a research measure. It can’t diagnose anything or say whether a relationship is healthy, and scores shift a good deal from month to month. It also leaves out what matters most: whether the other person welcomes the attention.</p>
      <p>If someone’s attention is making you feel unsafe, the <a href="https://www.thehotline.org/">National Domestic Violence Hotline</a> is free and confidential in the US at 1-800-799-7233.</p>
      <p id="pri-saved" role="status">${keep ? "Saving your answers…" : "Your answers were not saved."}</p>
      <button class="button quiet" type="button">Start over</button></div>`;
    root.querySelector("button").onclick = intro;
    root.scrollIntoView({ block: "start" });
    root.querySelector("h3").focus({ preventScroll: true });
    if (keep) save(answers);
  }

  async function save(answers) {
    const status = root.querySelector("#pri-saved");
    try { // A plain-text body keeps this a simple request, which Apps Script requires.
      const res = await fetch(endpoint, { method: "POST", body: JSON.stringify({ answers }) });
      if (!(await res.json()).ok) throw new Error("rejected");
      status.textContent = "Your anonymous answers were saved. Thank you.";
    } catch {
      status.textContent = "Your report is fine, but your answers could not be saved.";
    }
  }
  intro();
})();
