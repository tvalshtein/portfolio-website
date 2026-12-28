// Public resume. Rebuild the PDF after editing, from the project folder:
//   quarto typst compile resume/resume.typ resume/TJValshtein-Resume.pdf
// The phone number is left out on purpose, because this file is public.
#set document(title: "Timothy J. Valshtein, Ph.D. - Resume", author: "Timothy J. Valshtein")
#set page("us-letter", margin: (top: 0.6in, bottom: 0.5in, x: 0.9in))
#set text(font: "Arial", size: 9.7pt)
#set par(leading: 0.55em, spacing: 0.7em)
#set list(indent: 6pt, body-indent: 6pt, spacing: 0.65em)
#show link: it => it
#let section(t) = { v(7pt); text(11pt, weight: "bold", upper(t)); v(-2pt) }
#let job(title, org, dates) = { v(4pt); grid(columns: (1fr, auto), [*#title*  |  #org], dates) }
#let school(degree, years, place, note) = { v(2pt); grid(columns: (1fr, auto), [*#degree*], years); [#emph(place)  #text(9pt)[#note]] }

#text(15pt, weight: "bold")[Timothy J. Valshtein, Ph.D.] \
#text(10.5pt)[Behavioral Scientist  |  Applied Social and Quantitative Research] \
#text(8.5pt)[#link("mailto:valshteint@gmail.com")[valshteint\@gmail.com]  •  ORCID #link("https://orcid.org/0000-0002-5523-239X")[0000-0002-5523-239X]  •  New York, NY]

#v(4pt)
Behavioral scientist with 10+ years applying social psychology, motivation science, and advanced quantitative methods to understand and change human behavior. Expertise spans experimental and survey research, scale development, and randomized trials, with 16 peer-reviewed publications.

#section[Skills]
*Behavioral Science & Methods:* Experimental Design, Causal Inference, Randomized Controlled Trials, Propensity Score Matching, Survey Design, Scale Development & Validation, Longitudinal & Dyadic Data

*Statistics & Machine Learning:* Regression, Multilevel & SEM Modeling, Psychometrics, Time-Series & Forecasting, Bayesian Estimation, Cluster Analysis, Survey Weighting, ML (scikit-learn)

*Tools:* R (tidyverse, lme4, brms, lavaan), Python (pandas, scikit-learn, statsmodels), SQL, Mplus, AWS (S3, Glue), Qualtrics, Alchemer, Prolific, CloudResearch, GitHub

#section[Professional Experience]
#job[Director of Data Science][Hive Science][Sep 2025 – Present]
- Lead a four-person interdisciplinary team setting core behavioral science strategy across customer experience and engineering.
- Own the full product roadmap; designed, validated, and launched two new behavioral science products.
- Built a repeatable psychometric pipeline for generating and validating new survey measures, drawing on thousands of responses.
- Migrated legacy analytics to an AWS-integrated pipeline, automating work from data collection through reporting.

#job[Computational Social Scientist][Hive Science][Aug 2024 – Sep 2025]
- Integrated behavioral science theory with quantitative methods to strengthen predictive modeling.
- Automated workflows, reducing analytic run time by 66% and report generation time by 80%.
- Built a documented library of thousands of survey items, with templates covering nearly all in-production research.

#job[Assistant Professor of Psychology][Yeshiva University][Aug 2023 – Oct 2024]
- Directed a research lab running 36 quantitative studies on motivation, relationships, and behavior.
- Delivered 44 conference presentations, secured \$30,000 in research funding, and mentored teams of 2–10 researchers.
- Developed 8 undergraduate courses with an average satisfaction rating of 4.64/5.00.

#job[Postdoctoral College Fellow][Harvard University][Jul 2021 – Aug 2023]
- Published a 13-item behavioral measure validated in five studies (N = 2,137), explaining 14% of variance in subsequent behavior.
- Earned four consecutive Certificates of Teaching Excellence.

#job[UX Research Intern, Enterprise Engineering][Facebook (Meta)][May 2019 – Aug 2019]
- Designed the first recurring quantitative survey of recruiting-team needs, creating a quarterly feedback pipeline.
- Ran a high-priority qualitative study to support global expansion of recruiting tools.

#section[Education]
#school[Ph.D. in Psychology, Certificate in Advanced Quantitative Methods][2016 – 2021][New York University][  |  MacCracken Fellowship. First-authored two randomized trials on bedtime procrastination.]
#school[M.A. in Psychology][2014 – 2016][Wake Forest University][  |  Gordon A. Melson Outstanding Graduate Student Award]
#school[B.A. in Psychology (Minors: Jewish Studies, Hebrew)][2010 – 2014][Temple University][  |  Summa Cum Laude; Phi Beta Kappa]
