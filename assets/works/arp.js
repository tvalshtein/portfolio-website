// Interactive versions of the two figures in Gresham, Valshtein, Spencer & Simpson (2026), CC BY 4.0.
// Pointing previews a part; clicking, tapping or pressing Enter keeps it open.
function explore(root, selector, key, show, first, preview = () => true) {
  let kept = first;
  const at = (e) => e.target.closest?.(selector)?.dataset[key];
  root.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse" && preview()) { const k = at(e); if (k) show(k); } });
  root.addEventListener("pointerleave", () => { if (preview()) show(kept); });
  root.addEventListener("focusin", (e) => { const k = at(e); if (k && e.target.matches(":focus-visible")) show(kept = k); });
  root.addEventListener("click", (e) => { const k = at(e); if (k) show(kept = k); });
  show(first);
}

// ---- Figure 1: the model ----
(() => {
  const root = document.getElementById("arp"), text = document.getElementById("arp-text");
  const PARTS = { // [name, what it is, Sam and Alex, what follows]
    partnerA: ["Sam: individual pressures", "Each partner’s own characteristics, such as personality, mental health or a history of adversity.",
      "Sam grew up learning that you don’t talk about being scared or ashamed. You get loud, or you leave the room. When the bank calls about the overdraft, the shame comes out as anger, and Alex is the nearest person.", "Gender shapes this too: what Sam was taught a man or a woman should be makes some feelings easier to show than others."],
    partnerB: ["Alex: individual pressures", "Each partner’s own characteristics, such as personality, mental health or a history of adversity.",
      "Alex is quick to sense rejection. A sigh or a slammed cupboard sounds like the start of something. Alex goes quiet, waits for the kids to fall asleep, and drinks until the evening feels further away.", "Drinking takes the edge off the fear. It also lowers inhibition, which raises the risk of violence in the next argument."],
    loop: ["Interdependence", "Partners are not two separate lists of risk factors. What each one does changes what the other faces, over time.",
      "The rent comes up, and Sam gets loud. Alex hears a threat, shuts down and pours a drink. To Sam, the silence looks like not caring, so Sam gets louder still. By midnight, each is reacting to what the other did an hour ago.", "Take either person out and the pattern disappears. Earlier socioecological models rarely consider how two people’s worlds overlap like this."],
    dyad: ["Dyadic pressures", "Patterns that belong to the relationship itself: communication styles, shared goals, how conflict gets resolved, and how much the partners depend on each other.",
      "Two children, one car, one lease, and paychecks that only work when they are added together. When a fight ends, it ends because someone has to pack lunches. Nothing gets settled, so the next one starts where the last one stopped.", "Depending on each other this much may leave them less able, or less motivated, to look for alternatives to the relationship."],
    proximalA: ["Proximal systems: Sam", "The people and institutions close by, such as family, friends and local organizations. Here they press on Sam in particular.",
      "Sam’s family is ten minutes away, and that is part of the trouble. In that house a shove was never called violence, and asking for help meant airing private business. Sam’s brother laughs it off: every couple fights like that.", "Support that is close by isn’t always protective. It depends on what those people treat as normal."],
    proximalS: ["Proximal systems: shared", "The people and institutions close by, such as family, friends and local organizations. Here they press on both partners alike.",
      "The neighbors hear the fights through the wall. The daycare has noticed two worn-out parents at pickup. Nobody has said a word to either of them.", "Both go without the same thing: someone nearby who would say that something is wrong and help."],
    proximalB: ["Proximal systems: Alex", "The people and institutions close by, such as family, friends and local organizations. Here they press on Alex in particular.",
      "Alex left a hometown full of friends for this move. The people in Alex’s life now are mostly Sam’s people. Alex’s sister would drive over tonight if she weren’t five hours away. On the phone, Alex tells her everything is fine.", "Both partners lack support, but for opposite reasons. A study of only one of them would miss that."],
    distalA: ["Distal systems: Sam", "The wider setting: cultural norms, economic conditions and the law. Here it presses on Sam in particular.",
      "Sam was raised with firm ideas about what a man or a woman should be, and which feelings are allowed. Bringing home less money feels like failing at the part.", "Gendered social scripts are one example of a pressure that can operate differently on each partner."],
    distalS: ["Distal systems: shared", "The wider setting: cultural norms, economic conditions and the law. Here it presses on both partners alike.",
      "Work in town has been drying up for years. The clinic’s next opening is months away, and a private therapist costs more than the car payment.", "They didn’t cause any of this, but it limits the help within reach, and it can magnify every pressure closer to home."],
    distalB: ["Distal systems: Alex", "The wider setting: cultural norms, economic conditions and the law. Here it presses on Alex in particular.",
      "Alex’s work license stopped at the state line, and a new one costs money they don’t have. For now, Alex’s health insurance comes through Sam’s job.", "Rules that Sam never has to think about leave Alex with fewer ways to get help alone."],
    contextA: ["Sam’s context, at every level", "Differentiated pressures operate differently on each partner. These are Sam’s.",
      [["Individual", "Shame that comes out as anger"], ["Proximal", "Family nearby who treat a shove as normal"], ["Distal", "Ideas about what a man or a woman should be"]], "Each level feeds the next. What Sam’s family and culture treat as normal shapes what Sam does with a hard feeling."],
    contextB: ["Alex’s context, at every level", "Differentiated pressures operate differently on each partner. These are Alex’s.",
      [["Individual", "Quick to sense rejection, and drinking to cope"], ["Proximal", "Friends and family five hours away"], ["Distal", "A license that didn’t transfer, and insurance through Sam’s job"]], "The same town presses on Alex differently than it does on Sam."],
    shared: ["Shared context, at every level", "Shared pressures operate on both partners, and they are present at every level of the model.",
      [["Individual", "Both are worn out, so neither can step in as the rested one"], ["Dyad", "Two children, one car, one lease, and fights that never get settled"], ["Proximal", "Neighbors and a daycare who notice and say nothing"], ["Distal", "Fewer jobs, and a clinic with a months-long wait"]], "Risk is likely highest when pressures, shared and differentiated, build up and interact across many levels."],
  };
  const STRANDS = { contextA: ["partnerA", "proximalA", "distalA"], shared: ["partnerA", "partnerB", "dyad", "proximalS", "distalS"], contextB: ["partnerB", "proximalB", "distalB"] };

  const parts = [...root.querySelectorAll("[data-part]")];
  parts.forEach((g) => { g.setAttribute("tabindex", 0); g.setAttribute("role", "button"); g.setAttribute("aria-label", PARTS[g.dataset.part][0]); });
  explore(root, "[data-part]", "part", (key) => {
    const [name, what, couple, so] = PARTS[key];
    text.innerHTML = `<h3>${name}</h3><p>${what}</p>${Array.isArray(couple) ? `<dl>${couple.map(([level, t]) => `<div><dt>${level}</dt><dd>${t}</dd></div>`).join("")}</dl>` : `<p><strong>Sam and Alex:</strong> ${couple}</p>`}<p>${so}</p>`;
    const strand = STRANDS[key] || []; // A context lights up at every level it runs through
    parts.forEach((g) => { g.classList.toggle("on", g.dataset.part === key); g.classList.toggle("near", strand.includes(g.dataset.part)); });
  }, "shared");
})();

// ---- Figure 2: the research agenda ----
(() => {
  const root = document.getElementById("agenda");
  const LEFT = [
    ["Definition of Problem Space", "What counts as an ARP, and when does one push a relationship from ordinary friction toward violence?", [
      ["Core Definitional Components", "Which conditions are necessary, and which are sufficient, for a factor to count as an ARP."],
      ["Classification", "Rethinking existing categories, such as situational couple violence, intimate terrorism and coercive control, around the processes behind ARPs."],
      ["Boundary Conditions", "Where normal dynamics, such as having arguments, end and movement toward IPV begins."],
      ["Prevalence and Incidence", "How common ARPs are, and how that differs across populations."]]],
    ["Ethics and Interventions", "Many current interventions show little to no reduction in IPV. The model points to chances to step in earlier, while protecting participants’ safety, confidentiality and autonomy.", [
      ["Adverse Relationship Buffers", "What protects a couple from the pressures they face."],
      ["Promising Interventions", "Evidence-based approaches that act before more serious violence occurs."],
      ["Barriers to Intervention", "What stands between a couple and help. For Sam and Alex, that includes scarce services and unsupportive networks."],
      ["Prospective Assessment", "Assessing risk ahead of time, with safety and security in mind."],
      ["Implications for Law", "How ARPs might be considered in criminal and legal contexts."]]],
    ["Participants and Recruitment", "Both fields have studied a narrow slice of people. Broader samples make for better theory and for prevention that fits more couples.", [
      ["Targeted Recruitment", "Reaching people across the full spectrum of IPV experiences and severity."],
      ["Global Perspectives", "Looking beyond Western, educated, industrialized, rich and democratic samples."],
      ["Sampling Strategies", "Including more kinds of relationships. IPV research has historically focused on women as victims in mixed-gender couples."]]],
    ["Methodological Strategies", "One-time measures of one person can’t show how risk unfolds between two people.", [
      ["Novel Methods", "Dyadic longitudinal designs, ecological momentary assessment and system-informed modeling."],
      ["Collaborative Data Collection", "Team science and coordinated recruitment, because these models need large samples."],
      ["Database of Shared Measures", "Common measures, so findings can be compared. Research on economic risk factors has struggled without them."],
      ["Shared Data Repositories", "Pooled data that both fields can use."]]],
  ];
  const RIGHT = [
    ["Role Separability", "Both partners can and often do engage in violence, and many risk factors raise the odds of being a victim and a perpetrator. What separates the roles, when they separate?", [
      ["Individual Factors", "Insecure attachment, for example, is a risk factor for both perpetration and victimization. What else is present may decide the path."],
      ["Proximal Factors", "Social support, for example, may be a point where paths diverge."],
      ["Distal Factors", "Gender expectations and income inequality may be others."],
      ["Labeling and Terminology", "How the roles of victim and perpetrator, and their overlap, are defined and named."]]],
    ["Integration and Interactivity", "Risk is more than a fixed sum of traits. It unfolds as two people integrate their lives.", [
      ["Trajectories of Integration", "How ARPs develop as a relationship forms and deepens."],
      ["Interdependence", "How shared goals, co-regulation and commitment might function as ARPs."],
      ["Maintenance and Communication", "How couples keep a relationship going, and how their communication styles might add pressure."],
      ["Digitally-Mediated Communication", "Whether it matters that a conversation happens through a screen."]]],
    ["Individual Factors", "Risk factors for each partner are well mapped. The model treats them as evolving influences that work with and through the couple.", [
      ["Demographics", "How demographic factors might function as ARPs."],
      ["Predispositions", "How lasting tendencies, such as attachment insecurity, might function as ARPs."],
      ["Self-Regulation", "How people manage emotion and impulses, especially in conflict."],
      ["Substance Use", "A behavioral tendency that can lower inhibition, and a way some people cope."]]],
    ["Proximal Factors", "The pressures closest to the couple.", [
      ["Close Others", "Friends and family, who can support a couple or treat violence as normal."],
      ["Immediate Social Context", "The setting a couple moves through day to day."],
      ["Digital and Online Communities", "How taking part in online communities might function as an ARP."]]],
    ["Distal Factors", "Broad forces that press differently on each partner, depending on identity and context. How are they internalized, negotiated or resisted?", [
      ["Relational Scripts", "Accepted ideas about how relationships are supposed to go."],
      ["IPV Norms", "What a society treats as acceptable or unremarkable."],
      ["Social Media Norms", "What people come to see as normal online."],
      ["Sociocultural Environment", "Structural racism, state-level reproductive restrictions and ableist systems are examples."]]],
  ];
  const themes = [...LEFT, ...RIGHT], NS = "http://www.w3.org/2000/svg";
  const group = ([name, , topics], i) => `<div class="theme" data-theme="${i}"><button type="button" class="theme-name" data-key="${i}">${name}</button>
    <div>${topics.map(([t], j) => `<button type="button" data-key="${i}.${j}">${t}</button>`).join("")}</div></div>`;
  root.innerHTML = `<svg class="links" aria-hidden="true"></svg>
    <div class="side">${LEFT.map((t, i) => group(t, i)).join("")}</div>
    <div class="middle"><svg class="glyph" viewBox="0 0 200 120" aria-hidden="true"><path d="M20 8 L118 42 V78 L20 112 Z" fill="url(#ag)" stroke="var(--ink)" stroke-width="2"/><circle cx="142" cy="60" r="32" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
      <defs><linearGradient id="ag"><stop offset="0" stop-color="#101112"/><stop offset="1" stop-color="#8b9499"/></linearGradient></defs></svg><div class="detail" aria-live="polite"></div></div>
    <div class="side right">${RIGHT.map((t, i) => group(t, i + LEFT.length)).join("")}</div>`;
  const links = root.querySelector(".links"), glyph = root.querySelector(".glyph"), middle = root.querySelector(".middle"), detail = root.querySelector(".detail");
  const groups = [...root.querySelectorAll(".theme")], narrow = matchMedia("(max-width: 900px)");
  let current;

  function draw() { // Lines from each area to the model in the middle
    const box = root.getBoundingClientRect(), g = glyph.getBoundingClientRect(), ox = box.left + root.clientLeft, oy = box.top + root.clientTop;
    links.innerHTML = "";
    if (narrow.matches) return;
    groups.forEach((el, i) => {
      const left = i < LEFT.length, n = el.querySelector(".theme-name").getBoundingClientRect();
      const x1 = (left ? n.right + 8 : n.left - 8) - ox, y1 = n.top + n.height / 2 - oy;
      const x2 = (left ? g.left + g.width * 0.08 : g.left + g.width * 0.88) - ox, y2 = g.top + g.height / 2 - oy;
      const gx = x1 + (left ? 34 : -34), dir = Math.sign(y2 - y1) || 1, r = Math.min(24, Math.abs(y2 - y1) / 2);
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", `M${x1} ${y1} Q${gx} ${y1} ${gx} ${y1 + r * dir} V${y2 - r * dir} Q${gx} ${y2} ${gx + (left ? r : -r)} ${y2} H${x2}`);
      p.dataset.area = i;
      links.append(p);
    });
  }
  function show(key) {
    current = key;
    const [i, j] = key.split("."), [name, about, topics] = themes[i];
    detail.innerHTML = j === undefined ? `<h3>${name}</h3><p>${about}</p>` : `<p class="fig-note">${name}</p><h3>${topics[j][0]}</h3><p>${topics[j][1]}</p>`;
    groups.forEach((g, n) => g.classList.toggle("on", String(n) === i));
    root.querySelectorAll("[data-key]").forEach((b) => b.classList.toggle("on", b.dataset.key === key));
    for (const p of [...links.children]) { p.classList.toggle("on", p.dataset.area === i); if (p.dataset.area === i) links.append(p); }
    const home = narrow.matches ? groups[i] : middle; // On small screens the text opens under the area you tapped
    if (detail.parentNode !== home) home.append(detail);
  }
  explore(root, "[data-key]", "key", show, "0", () => !narrow.matches); // In the narrow layout a preview would move the page under the pointer
  new ResizeObserver(() => { draw(); show(current); }).observe(root);
  document.fonts?.ready.then(() => { draw(); show(current); });
})();
