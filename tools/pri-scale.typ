// The printable PRI scale. Rebuild with:
//   quarto typst compile tools/pri-scale.typ assets/works/PRI-Scale.pdf
#set document(title: "Presumptuous Romantic Intentions (PRI) Scale", author: "Timothy J. Valshtein")
#set page("us-letter", margin: (x: 0.85in, y: 0.75in), footer: align(center, text(8pt, fill: luma(90))[Valshtein, Gollwitzer, & Oettingen (2022). https:\/\/doi.org\/10.1037\/pas0001145]))
#set text(font: "Segoe UI", size: 10pt)
#set par(leading: 0.62em)
#show heading: set text(weight: "semibold")
#let options = ("Extremely unlikely", "Moderately unlikely", "Slightly unlikely", "Neither likely nor unlikely", "Slightly likely", "Moderately likely", "Extremely likely")
#let items = (
  "Show up before or after they get off work", "Send explicit images to them", "Use profanity and/or obscenities when talking to them",
  "Surprise them by showing up unannounced", "Describe sex acts to them", "Watch them from a distance",
  "Ask them about their relationships with other people", "Check up on them through mutual acquaintances/friends",
  "Send them cards or letters without telling them", "Send them lots of gifts", "Go through their private things",
  "Show up before/after their social activities", "Touch them in an intimate way")
#text(18pt, weight: "semibold")[Presumptuous Romantic Intentions (PRI) Scale]
#v(4pt)
Sometimes people engage in a variety of behaviors to get the attention of a romantic or sexual interest or relationship partner. You may have done some of these behaviors before.

*Please indicate how likely you would be to engage in the following behaviors while trying to attract or maintain the interest of a romantic interest or relationship partner.*
#v(4pt)
#table(
  columns: (1fr, ..(0.62in,) * 7), align: (x, _) => if x == 0 { left + horizon } else { center + horizon }, stroke: (x: none, y: 0.5pt + luma(190)), inset: (x: 3pt, y: 7.5pt),
  table.header([], ..options.map(o => text(7pt, o))),
  ..items.enumerate().map(((i, t)) => ([#(i + 1). #t], ..range(1, 8).map(n => text(fill: luma(60))[#n]))).flatten())
#pagebreak()
= Scoring
Average the 13 answers for an overall score from 1 to 7. Higher scores mean stronger presumptuous romantic intentions. No items are reverse-scored.

#table(columns: (auto, auto, 1fr), stroke: (x: none, y: 0.5pt + luma(190)), inset: (x: 6pt, y: 6pt),
  table.header([*Score*], [*Average of items*], [*What it covers*]),
  [Overall], [1–13], [General presumptuousness],
  [Conspicuous], [1, 4, 9, 10, 12], [Surprising or unexpected appearances],
  [Insecure], [6, 7, 8, 11], [Suspicion and fear of rejection],
  [Crude], [2, 3, 5, 13], [Sexual or vulgar behavior],
  [Five-item short form], [4, 7, 9, 12, 13], [General presumptuousness, when space is limited])

The overall score is more reliable than the three subscores. Scores also change over a few weeks, so treat them as a picture of someone's current intentions and not as a fixed trait. The scale is a research measure. It is not a diagnostic or screening tool, and it does not ask whether the other person welcomes the attention.

= Citation
Please cite this article whenever you use the scale:

#pad(left: 0.3in)[#par(hanging-indent: 0.3in)[Valshtein, T. J., Gollwitzer, P. M., & Oettingen, G. (2022). The gray areas of romance: A measure of presumptuous romantic intentions. _Psychological Assessment_, _34_(8), 763–776. #link("https://doi.org/10.1037/pas0001145")]]

Data, materials and code: #link("https://osf.io/6wecp/")
