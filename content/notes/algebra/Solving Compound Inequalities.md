+++
title = "Solving Compound Inequalities"
description = ""
date = 2026-12-21T08:17:52-08:00
draft = false
# Empty author fields inherit the site defaults.
# A nonempty author uses its own author_url (empty means no link).
author = ""
author_url = ""
# For multiple authors, replace [] with [{ name = "Name", url = "" }, ...].
authors = []
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to solve a compound inequality by solving each inequality separately and then combining the solution sets according to the logical connective—"and" requires every condition at once and yields the intersection, usually a single bounded interval, while "or" requires at least one condition and yields the union, usually two separate rays—as shown through worked examples that also illustrate reversing the inequality direction only when multiplying or dividing by a negative number and confirming the result with test values.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving a compound inequality means finding every real value of the variable that satisfies a statement combining two or more inequalities, and the logical connective determines how the solution sets are combined. For a compound inequality joined by "and," every condition must hold at the same time, so the solution set is the intersection of the individual solution sets and usually forms a single bounded interval where the shaded regions overlap. For a compound inequality joined by "or," at least one condition must hold, so the solution set is the union of the individual solution sets and usually forms two separate rays. The procedure is to solve each inequality separately using the same steps as a linear inequality, reverse the direction when multiplying or dividing by a negative number, and then combine the results with intersection for "and" or union for "or," writing the final answer in interval notation and checking a test value in each region.

**Worked example 1: a compound inequality joined by "and."** Solve

\[
-3 \le 2x - 1 < 5
\]

Step 1 — Recognize the "and" structure. The statement requires both \(-3 \le 2x - 1\) and \(2x - 1 < 5\) to be true at the same time, so the solution is the intersection of the two conditions.

Step 2 — Isolate \(x\) in all three parts. Add 1 to every part:

\[
-3 + 1 \le 2x < 5 + 1
\]

which simplifies to

\[
-2 \le 2x < 6
\]

Step 3 — Divide every part by the positive coefficient 2, keeping the inequality directions unchanged:

\[
-1 \le x < 3
\]

Step 4 — State the solution as an intersection. The solution is the single bounded interval

\[
[-1, 3)
\]

drawn with a solid dot at \( -1 \) and an open circle at 3, with shading between them, since the left endpoint is included and the right endpoint is excluded. Checking a value such as \(x = 0\) gives \(-3 \le -1 < 5\), which is true, while \(x = 4\) gives \(-3 \le 7 < 5\), which is false, confirming the interval.

**Worked example 2: a compound inequality joined by "or."** Solve

\[
2x + 1 < -3 \qquad \text{or} \qquad 2x + 1 \ge 9
\]

Step 1 — Recognize the "or" structure. The statement requires either \(2x + 1 < -3\) or \(2x + 1 \ge 9\), so the solution is the union of the two separate solution sets.

Step 2 — Solve the first inequality. Subtract 1 from both sides:

\[
2x < -4
\]

and divide by the positive coefficient 2:

\[
x < -2
\]

Step 3 — Solve the second inequality. Subtract 1 from both sides:

\[
2x \ge 8
\]

and divide by 2:

\[
x \ge 4
\]

Step 4 — State the solution as a union. Combining the two results gives

\[
(-\infty, -2) \cup [4, \infty)
\]

drawn with an open circle at \( -2 \) and shading to the left, and a solid dot at 4 with shading to the right, leaving the gap between \( -2 \) and 4 unshaded. Checking a value such as \(x = -3\) gives \(2(-3) + 1 = -5 < -3\), which is true, and checking \(x = 5\) gives \(2(5) + 1 = 11 \ge 9\), which is true, while \(x = 0\) gives \(1\), which satisfies neither condition, confirming the two separate rays.

In both examples each inequality is solved separately using the standard linear inequality steps, and the results are combined according to the connective: "and" takes the intersection and produces one bounded interval, while "or" takes the union and produces two separate rays. The inequality direction reverses only when multiplying or dividing by a negative number, and the endpoints are included or excluded according to the original signs. Test values in each region confirm the final solution set. When these steps are followed, compound inequalities are solved accurately and the solution is written in interval notation.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
