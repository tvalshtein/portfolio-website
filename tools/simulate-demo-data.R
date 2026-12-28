# Simulates the fictional "tool library" survey behind the interactive demo.
# Nothing here comes from a real study or client. Base R only:
#   Rscript tools/simulate-demo-data.R
set.seed(2026)
n <- 1600

items <- read.csv(text = "
theme,loading,text
Liking the idea,.86,A tool library is a good idea
Liking the idea,.85,I like the thought of sharing tools with neighbors
Liking the idea,.83,A tool library would be good for this area
Liking the idea,.84,Borrowing tools makes sense to me
Liking the idea,.82,I feel positive about the tool library
What others think,.74,My friends would approve of me joining
What others think,.72,People like me use services like this
What others think,.70,My neighbors would expect me to take part
What others think,.68,Someone close to me would want me to join
What others think,.66,Most people I respect would join
Being able to,.62,I could get there during opening hours
Being able to,.58,I know how to sign up
Being able to,.60,Carrying tools home would be easy for me
Being able to,.54,The fee fits my budget
Being able to,.56,Nothing would stop me from joining
Existing habits,.60,I fixed something at home last month
Existing habits,.56,I borrow things instead of buying them
Existing habits,.52,I have a project planned
Existing habits,.50,I visit the regular library often
Existing habits,.54,I usually sign up for things I plan to join
", strip.white = TRUE)

themes <- unique(items$theme)
R <- matrix(.50, 4, 4); diag(R) <- 1
traits <- matrix(rnorm(n * 4), n) %*% chol(R)
colnames(traits) <- themes

answers <- sapply(seq_len(nrow(items)), function(j) {
  l <- items$loading[j]
  y <- l * traits[, items$theme[j]] + sqrt(1 - l^2) * rnorm(n)
  findInterval(y, c(-1.4, -.5, .4, 1.3)) + 1L          # 1 to 5 agreement scale
})

# Joining depends mostly on ability and habit, and only slightly on liking the idea.
eta <- -1 + traits %*% c(.05, .25, .75, 1.00)
joined <- rbinom(n, 1, plogis(eta))

q <- function(x) paste0('"', x, '"')
json <- paste0(
  '{"items":[', paste0('{"theme":', q(items$theme), ',"text":', q(items$text), '}', collapse = ","),
  '],"split":', n / 2,
  ',"answers":[', paste(q(apply(answers, 1, paste, collapse = "")), collapse = ","),
  '],"joined":"', paste(joined, collapse = ""), '"}')
writeLines(json, "behavioral-science/works/short-surveys/data.json", useBytes = TRUE)
cat("Wrote", n, "simulated respondents;", round(100 * mean(joined)), "% joined\n")
