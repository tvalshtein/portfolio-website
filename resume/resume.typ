// Public resume. Rebuild the PDF after editing, from the project folder:
//   quarto typst compile resume/resume.typ resume/TJValshtein-Resume.pdf
// The phone number is left out on purpose, because this file is public.
#set document(title: "Timothy J. Valshtein, Ph.D. - Resume", author: "Timothy J. Valshtein")
#set page("us-letter", margin: (top: 0.5in, bottom: 0.45in, x: 0.9in))
#set text(font: "Arial", size: 9.5pt)
#set par(leading: 0.52em, spacing: 0.6em)
#set list(indent: 6pt, body-indent: 6pt, spacing: 0.6em)
#show link: it => it
#let section(t) = { v(5pt); text(11pt, weight: "bold", upper(t)); v(-2pt) }
#let job(title, org, dates) = { v(3pt); grid(columns: (1fr, auto), [*#title*  |  #org], dates) }
#let school(degree, years, place, note) = { v(2pt); grid(columns: (1fr, auto), [*#degree*], years); [#emph(place)  #text(9pt)[#note]] }

#text(15pt, weight: "bold")[Timothy J. Valshtein, Ph.D.] \
#text(10.5pt)[Behavioral Scientist (Ph.D.)  —  Applied Research from Study Design to Executive Insight] \
#text(8.5pt)[#link("mailto:valshteint@gmail.com")[valshteint\@gmail.com]  •  #link("https://www.instagram.com/tjvalshtein/")[\@tjvalshtein]  •  #link("https://www.linkedin.com/in/timothy-valshtein-348185145/")[LinkedIn]  •  #link("https://scholar.google.com/citations?user=xlmflx0AAAAJ")[Google Scholar]  •  New York, NY]

#v(4pt)
Behavioral scientist (Ph.D.) with 10+ years leading applied research from study design to executive insight, now focused on how organizations make pay decisions. Expertise in causal inference, psychometrics, and survey design on large, messy, real-world data, with 16 peer-reviewed publications.

#section[Skills]
*Research Design & Measurement:* Causal & Quasi-Experimental Methods, Propensity Score Matching, RCTs, Survey Design, Mixed Methods, Psychometrics & Scale Validation, Sampling & Weighting

*Statistics & Modeling:* Regression (Linear/Logistic), Multilevel & SEM Modeling, Survival Analysis, Predictive Modeling (ML), Multiple Imputation, Bayesian Estimation, Cluster Analysis

*Tools:* R (tidyverse, lme4, brms, lavaan), Python (pandas, scikit-learn, statsmodels), SQL, dbt, Airflow, AWS (S3, Glue), Mplus, Qualtrics, GitHub

#section[Professional Experience]
#job[Senior Research Scientist][Syndio][Nov 2026 – Present]
- Own the annual State of Pay Decisions study, a mixed-methods study of CHROs, CFOs, and total rewards leaders, from recruitment through analysis and personalized reports for VIP participants.
- Building an AI-native source of truth for research insights, customer proof points, and thought leadership, so GTM, product marketing, and design teams tell one coherent, evidence-backed story.
- Developing the ROI methodology that shows the value Syndio generates for customers: hardening existing calculations and extending them to Syndi, its single-product AI platform.
- Run ad hoc analyses (SQL, Python, R) for category creation, thought leadership, and field assets.

#job[Director of Data Science][Hive Science][Sep 2025 – Nov 2026]
- Led a four-person interdisciplinary team as product owner of Hive Core, the research platform feeding every downstream product; launched two new behavioral science products.
- Turned enterprise customer questions into executive-ready findings on a five-day turnaround.
- Built a psychometric pipeline extending proprietary propensity measures to new use cases.

#job[Computational Social Scientist][Hive Science][Aug 2024 – Sep 2025]
- Scaled the analytics function from inception to \$3M ARR in one year.
- Joined behavioral and survey data in SQL and R via propensity score matching, mixed-effects models, and multiple imputation; built a geo-stratified predictive model launched as a new product offering.
- Built a central database of research assets in dbt and Airflow, spanning question library, automated processing, psychometric scoring, and report content; cut run time 66% and reporting time 80%.

#job[Assistant Professor of Psychology][Yeshiva University][Aug 2023 – Oct 2024]
- Directed a lab running 36 quantitative studies with teams of 2–10; secured \$30,000 in funding.
- Published a validated measure in _Psychological Assessment_ and cross-national research on gender beliefs across 62 countries; delivered 44 conference presentations.

#job[Postdoctoral College Fellow][Harvard University][Jul 2021 – Aug 2023]
- Designed quantitative studies on motivation and relationships using longitudinal and dyadic data; developed a novel assessment tool explaining 14% of variance in subsequent behavior.
- Taught _Using Data for Justice_; earned four consecutive Harvard Certificates of Teaching Excellence.

#job[UX Research Intern, Enterprise Engineering][Facebook (Meta)][May 2019 – Aug 2019]
- Designed Facebook’s first recurring quantitative survey of recruiting operations, a quarterly instrument spanning all recruiters, sourcers, and HR personnel that informed executive decisions.
- Led a high-priority qualitative study guiding the global expansion of internal recruiting tools.

#section[Education]
#school[Ph.D. in Psychology, Certificate in Advanced Quantitative Methods][2016 – 2021][New York University][  |  McCracken Fellowship (full tuition + stipend); Graduate Teacher of the Year nominee]
#school[M.A. in Psychology][2014 – 2016][Wake Forest University][  |  Gordon A. Melson Outstanding Graduate Student Award]
#school[B.A. in Psychology (Minors: Jewish Studies, Hebrew)][2010 – 2014][Temple University][  |  Summa Cum Laude; Phi Beta Kappa]
