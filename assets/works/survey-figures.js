// Treemap and model diagrams for the short surveys page. All numbers are invented.
(() => {
  const $ = (id) => document.getElementById(id);

  // ---- Treemap: where differences in answers come from ----
  const PARTS = { // [label, share, x, y, w, h, color, what it is, why it matters]; positions fill a 100 x 100 square
    person: ["Person", 34, 0, 0, 56, 60.71, "#2b7083", "Some people are more motivated than others, whatever you ask them about.", "This is the signal a general measure of motivation is after."],
    pi: ["Person × question", 10, 0, 60.71, 25.45, 39.29, "#24525f", "People have their own way with a question. Someone may always rate “fun” high and “time” low.", "Several questions per idea keep one person’s quirks from driving the score."],
    item: ["Question", 12, 25.45, 60.71, 30.55, 39.29, "#1f434e", "Some questions are easier to agree with than others.", "A mix of easy and hard questions separates people at every level, and not only at the extremes."],
    ps: ["Person × topic", 16, 56, 0, 44, 36.36, "#8d7a62", "The same person is keen on one thing and indifferent to another.", "A good measure should pick this up. A measure made only of this can’t travel to a new topic."],
    topic: ["Topic", 8, 56, 36.36, 25.14, 31.82, "#6f604e", "Some topics excite nearly everyone.", "Comparing topics is fair only if the questions work the same way for each one."],
    ti: ["Topic × question", 6, 81.14, 36.36, 18.86, 31.82, "#574c3f", "A question can fit one topic better than another.", "Questions that change meaning between topics are candidates for cutting."],
    noise: ["Everything else", 14, 56, 68.18, 44, 31.82, "#3a3f42", "Mood, distraction, a misread word, chance.", "Every survey has some. More questions average it out, and a short survey can’t afford many noisy ones."],
  };
  const map = $("vd-map"), phone = matchMedia("(max-width: 600px)").matches, W = phone ? 400 : 500, H = phone ? 400 : 340, pad = phone ? 8 : 12;
  map.setAttribute("viewBox", `0 0 ${W} ${H}`);
  map.innerHTML = Object.entries(PARTS).map(([k, [name, share, x, y, w, h, color]]) => {
    const px = x / 100 * W, py = y / 100 * H, narrow = w < 26;
    const words = narrow && name.includes(" × ") ? [name.split(" × ")[0] + " ×", name.split(" × ")[1]] : [name];
    return `<g data-hit="${k}" tabindex="0" role="button" aria-label="${name}, ${share}%"><rect x="${px + 1.5}" y="${py + 1.5}" width="${w / 100 * W - 3}" height="${h / 100 * H - 3}" fill="${color}" stroke="transparent" stroke-width="2.5"/>
      ${words.map((t, i) => `<text x="${px + pad}" y="${py + 24 + i * 18}" class="strong">${t}</text>`).join("")}<text x="${px + pad}" y="${py + 25 + words.length * 18}" style="fill:var(--ink)">${share}%</text></g>`;
  }).join("");
  let kept = "person";
  const showPart = (k) => {
    const [name, share, , , , , , what, why] = PARTS[k];
    $("vd-text").innerHTML = `<div class="stat"><b>${share}%</b>${name}</div><p>${what}</p><p>${why}</p>`;
    map.querySelectorAll("[data-hit]").forEach((g) => g.querySelector("rect").setAttribute("stroke", g.dataset.hit === k ? "var(--ink)" : "transparent"));
  };
  const at = (e) => e.target.closest("[data-hit]")?.dataset.hit;
  map.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse" && at(e)) showPart(at(e)); });
  map.addEventListener("pointerleave", () => showPart(kept));
  map.addEventListener("click", (e) => { if (at(e)) showPart(kept = at(e)); });
  map.addEventListener("focusin", (e) => { if (at(e) && e.target.matches(":focus-visible")) showPart(kept = at(e)); });
  showPart(kept);

  // ---- Three rival structures ----
  const box = (x, y) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" fill="var(--surface)" stroke="var(--soft)" stroke-width="1.5"/>`;
  const oval = (x, y, on) => `<ellipse cx="${x}" cy="${y}" rx="${on ? 40 : 28}" ry="17" fill="${on ? "#1f5563" : "#2b3134"}" stroke="${on ? "var(--lake)" : "var(--edge)"}" stroke-width="2"/>`;
  const wire = (a, b, on) => `<path d="M${a.join(" ")}L${b.join(" ")}" stroke="${on ? "var(--lake)" : "var(--edge)"}" stroke-width="${on ? 1.3 : 1.6}"/>`;
  const q = Array.from({ length: 9 }, (_, i) => 26 + i * 31), g = [57, 150, 243], word = (x, y, t) => `<text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:var(--ink)">${t}</text>`;
  const facets = (y) => g.map((x, i) => oval(x, y) + word(x, y, "ABC"[i])).join("");
  const draw = (id, s) => { $(id).innerHTML = s; };
  draw("m-corr", `<path d="M57 62Q103 14 150 62M150 62Q197 14 243 62M57 62Q150 -34 243 62" fill="none" stroke="var(--lake)" stroke-width="2"/>${q.map((x, i) => wire([g[Math.floor(i / 3)], 80], [x, 150])).join("")}${facets(80)}${q.map((x) => box(x, 150)).join("")}`);
  draw("m-high", `${g.map((x) => wire([150, 24], [x, 84], true)).join("")}${q.map((x, i) => wire([g[Math.floor(i / 3)], 84], [x, 150])).join("")}${oval(150, 24, true)}${word(150, 24, "Overall")}${facets(84)}${q.map((x) => box(x, 150)).join("")}`);
  draw("m-bi", `${q.map((x) => wire([150, 24], [x, 88], true)).join("")}${q.map((x, i) => wire([g[Math.floor(i / 3)], 152], [x, 88])).join("")}${oval(150, 24, true)}${word(150, 24, "Overall")}${facets(152)}${q.map((x) => box(x, 88)).join("")}`);
})();
