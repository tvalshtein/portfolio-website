# Invents the photography class survey behind the "Pick four questions" demo.
# The numbers are chosen to make the trade-offs easy to see. Nothing here comes from a real study or client.
# Base R only:  Rscript tools/simulate-demo-data.R
set.seed(2026)
n <- 1000

# loading: how much a question shares with the rest of its topic.
# extra: how much it matters for sticking with the class beyond its topic.
items <- read.csv(text = "
theme,loading,extra,text
Excitement,.90,0,I love looking at great photographs
Excitement,.91,0,Taking pictures sounds like fun
Excitement,.90,0,I am excited to learn photography
Excitement,.88,0,I would be proud to take a great photo
Time and means,.90,0,I have a few free hours most weeks
Time and means,.90,0,I can get to class without much trouble
Time and means,.45,.70,I already own a camera I like
Time and means,.87,0,I can comfortably afford the class
Follow-through,.89,0,I usually finish what I start
Follow-through,.89,0,I practice even when I don't feel like it
Follow-through,.45,.70,I have kept up a hobby for over a year
Follow-through,.89,0,I plan my week ahead of time
", strip.white = TRUE)

themes <- unique(items$theme)
matters <- c(.3, 1.4, 1.4)                         # how much each topic matters for sticking with it
R <- matrix(.45, 3, 3); diag(R) <- 1             # the topics are related, but they are not the same thing
lift <- ifelse(items$theme == themes[1], .7, 0)  # most people who sign up are already excited
draw <- function() {
  traits <- matrix(rnorm(n * 3), n) %*% chol(R)
  colnames(traits) <- themes
  own <- matrix(rnorm(n * nrow(items)), n)       # what is particular to each question
  strength <- sapply(seq_len(nrow(items)), function(j) items$loading[j] * traits[, items$theme[j]] + sqrt(1 - items$loading[j]^2) * own[, j])
  list(answers = sapply(seq_len(nrow(items)), function(j) findInterval(strength[, j] + lift[j], c(-1.4, -.5, .4, 1.3)) + 1L),  # 1 to 5 agreement
       stayed = rbinom(n, 1, plogis(traits %*% matters + own %*% items$extra)))  # still coming to class after three months
}
first <- draw(); answers <- first$answers; stayed <- first$stayed

q <- function(x) paste0('"', x, '"')
json <- paste0(
  '{"items":[', paste0('{"theme":', q(items$theme), ',"text":', q(items$text), '}', collapse = ","),
  '],"answers":[', paste(q(apply(answers, 1, paste, collapse = "")), collapse = ","),
  '],"stayed":"', paste(stayed, collapse = ""), '"}')
writeLines(json, "behavioral-science/works/short-surveys/data.json", useBytes = TRUE)
cat("Wrote", n, "simulated students;", round(100 * mean(stayed)), "% still coming\n")

# The final test on the page: pick surveys using the first 1,000 students, then grade them on 1,000 new ones.
new <- draw()
alpha <- function(a) ncol(a) / (ncol(a) - 1) * (1 - sum(apply(a, 2, var)) / var(rowSums(a)))
auc <- function(d, set) {                        # chance that someone who stayed outscores someone who left
  r <- rank(rowSums(d$answers[, set, drop = FALSE])); s <- d$stayed == 1
  (mean(r[s]) - (sum(s) + 1) / 2) / sum(!s)
}
sets <- combn(nrow(items), 4, simplify = FALSE)
a <- sapply(sets, function(s) alpha(answers[, s])); p <- sapply(sets, function(s) auc(first, s))
reach <- sapply(sets, function(s) length(unique(items$theme[s])))
ok <- which(reach == 3 & a >= .7)
picks <- list("One question (excited to learn)" = 3, "Tidiest" = sets[[which.max(a)]], "Best predictor" = sets[[which.max(p)]], "Balanced" = sets[[ok[which.max(p[ok])]]])
for (k in names(picks)) cat(sprintf("%-32s first %.3f  new %.3f  questions %s\n", k, auc(first, picks[[k]]), auc(new, picks[[k]]), toString(picks[[k]])))
