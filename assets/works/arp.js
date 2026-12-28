// Walks through the hypothetical couple in Gresham, Valshtein, Spencer & Simpson (2026).
(() => {
  const root = document.getElementById("arp"), nav = root.querySelector(".choices"), text = root.querySelector("#arp-text");
  const LEVELS = {
    individual: ["Individual", "What each partner brings: personality, mental health, a history of adversity.",
      "A has trouble regulating emotion. B is quick to sense threat during conflict and uses substances heavily.",
      "These pressures differ between partners, and they feed each other. A handles conflict badly, B withdraws and turns to substances to cope, and the risk grows."],
    dyadic: ["Dyadic", "Patterns that belong to the couple: how they communicate, resolve conflict and depend on one another.",
      "A and B are married with two young children, and each one’s outcomes depend heavily on the other.",
      "Both share this pressure. It may leave them less able, or less willing, to look for alternatives to the relationship."],
    proximal: ["Proximal systems", "The people and institutions close by, such as family, friends and local organizations.",
      "A’s family and friends treat violence as normal and discourage asking for help. B’s live far away.",
      "The sources differ, and the result is the same: neither partner has a supportive network."],
    distal: ["Distal systems", "The wider setting: cultural norms, economic conditions and the law.",
      "They live in a community with little economic security and few mental health services.",
      "Both share this pressure. It limits the help within reach and magnifies everything above it."],
  };
  function show(key) {
    const [name, what, couple, so] = LEVELS[key];
    text.innerHTML = `<h3>${name}</h3><p>${what}</p><p><strong>For A and B:</strong> ${couple}</p><p>${so}</p>`;
    nav.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.level === key));
    root.querySelectorAll("svg [data-level]").forEach((g) => {
      (g.tagName === "g" ? [...g.children] : [g]).forEach((s) => s.classList.toggle("on", g.dataset.level === key));
    });
  }
  nav.innerHTML = Object.entries(LEVELS).map(([k, [name]]) => `<button type="button" data-level="${k}">${name}</button>`).join("");
  root.addEventListener("click", (e) => { const t = e.target.closest("[data-level]"); if (t) show(t.dataset.level); });
  show("individual");
})();
