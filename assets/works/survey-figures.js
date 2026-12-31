// Variance treemap for the short surveys page. All numbers are invented.
(() => {
  const $ = (id) => document.getElementById(id);

  // ---- Treemap: where differences in answers come from ----
  const PARTS = { // [label, share, x, y, w, h, color, what it is, an example]; positions fill a 100 x 100 square
    person: ["Person", 34, 0, 0, 56, 60.71, "#2b7083", "Some people are more motivated than others, whatever the class.", "Sam says yes to nearly everything. Alex is lukewarm about it all."],
    pi: ["Person × question", 10, 0, 60.71, 25.45, 39.29, "#24525f", "The same person answers some questions high and others low, in their own pattern.", "Sam always rates “fun” high and “I have time” low, whatever the class."],
    item: ["Question", 12, 25.45, 60.71, 30.55, 39.29, "#1f434e", "Some questions are easier to agree with than others.", "Nearly everyone agrees that a class sounds like fun. Far fewer say they plan their week ahead of time."],
    ps: ["Person × class", 16, 56, 0, 44, 36.36, "#8d7a62", "The same person is keen on one thing and indifferent to another.", "Sam can’t wait to learn photography and has no interest in ceramics. For Alex it’s the reverse."],
    topic: ["Class", 8, 56, 36.36, 25.14, 31.82, "#6f604e", "Some classes excite nearly everyone.", "Cooking may simply draw more enthusiasm than ceramics."],
    ti: ["Class × question", 6, 81.14, 36.36, 18.86, 31.82, "#574c3f", "A question can fit one class better than another.", "“I own the equipment I need” is a real hurdle for photography. For cooking, most people already have a kitchen."],
    noise: ["Everything else", 14, 56, 68.18, 44, 31.82, "#3a3f42", "Mood, distraction, a misread word, chance.", "Sam was tired, or misread a word, and would answer differently tomorrow."],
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
    const [name, share, , , , , , what, example] = PARTS[k];
    $("vd-text").innerHTML = `<div class="stat"><b>${share}%</b>${name}</div><p>${what}</p><p style="color:var(--soft)">${example}</p>`;
    map.querySelectorAll("[data-hit]").forEach((g) => g.querySelector("rect").setAttribute("stroke", g.dataset.hit === k ? "var(--ink)" : "transparent"));
  };
  const at = (e) => e.target.closest("[data-hit]")?.dataset.hit;
  map.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse" && at(e)) showPart(at(e)); });
  map.addEventListener("pointerleave", () => showPart(kept));
  map.addEventListener("click", (e) => { if (at(e)) showPart(kept = at(e)); });
  map.addEventListener("focusin", (e) => { if (at(e) && e.target.matches(":focus-visible")) showPart(kept = at(e)); });
  showPart(kept);
})();
