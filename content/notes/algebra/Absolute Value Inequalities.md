+++
title = "Absolute Value Inequalities"
description = ""
date = 2026-12-21T05:59:31-08:00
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
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what an absolute value inequality is and how the distance interpretation of \(|A|\) determines its two general forms—a "less than" form that becomes a compound "and" inequality giving a bounded interval between \(-k\) and \(k\), and a "greater than" form that splits into an "or" inequality giving two unbounded rays outside that interval—as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An absolute value inequality is an inequality in which the variable appears inside absolute value bars, and it has two general mathematical forms: the "less than" form

\[
|A| < k \quad \text{or} \quad |A| \le k
\]

and the "greater than" form

\[
|A| > k \quad \text{or} \quad |A| \ge k
\]

where \(A\) is an expression in the variable and \(k\) is a positive constant. The defining characteristic comes from the distance interpretation: \(|A|\) measures the distance between \(A\) and zero on the number line, so \(|A| < k\) describes all values of \(A\) whose distance from zero is less than \(k\), which is the interval between \(-k\) and \(k\), while \(|A| > k\) describes all values whose distance from zero is greater than \(k\), which lies outside that interval. The less-than form becomes a compound inequality joined by "and," requiring both conditions at once, while the greater-than form splits into two inequalities joined by "or," requiring either condition.

**Example 1: an absolute value inequality in less-than form.** Solve

\[
|x - 2| < 4
\]

Step 1 — Interpret the inequality as a distance statement. The expression \(|x - 2|\) is the distance between \(x\) and 2, so the inequality says that \(x\) is within 4 units of 2.

Step 2 — Rewrite as a compound inequality. The less-than form becomes the "and" statement

\[
-4 < x - 2 < 4
\]

Step 3 — Isolate \(x\). Add 2 to all three parts:

\[
-4 + 2 < x < 4 + 2
\]

which simplifies to

\[
-2 < x < 6
\]

Step 4 — State the solution in interval notation. The solution set is the interval

\[
(-2, 6)
\]

which is exactly the set of numbers within 4 units of 2, drawn on the number line as open circles at \(-2\) and 6 with shading between them.

**Example 2: an absolute value inequality in greater-than form.** Solve

\[
|2x + 1| \ge 5
\]

Step 1 — Interpret the inequality as a distance statement. The expression \(|2x + 1|\) is the distance between \(2x + 1\) and zero, so the inequality says that this distance is at least 5.

Step 2 — Split into two inequalities joined by "or." The greater-than form becomes

\[
2x + 1 \ge 5 \qquad \text{or} \qquad 2x + 1 \le -5
\]

Step 3 — Solve the first inequality. Subtracting 1 from both sides gives \(2x \ge 4\), and dividing by 2 gives

\[
x \ge 2
\]

Step 4 — Solve the second inequality. Subtracting 1 from both sides gives \(2x \le -6\), and dividing by 2 gives

\[
x \le -3
\]

Step 5 — State the solution in interval notation. The solution is the union of the two rays

\[
(-\infty, -3] \cup [2, \infty)
\]

drawn on the number line as a solid dot at \(-3\) with shading to the left and a solid dot at 2 with shading to the right, leaving the gap between \(-3\) and 2 unshaded.

In both examples the absolute value inequality is translated into a distance statement and then rewritten as a compound inequality: the less-than form becomes an "and" statement giving a single bounded interval between \(-k\) and \(k\), while the greater-than form becomes an "or" statement giving two unbounded rays outside that interval. The endpoints are solid when the inequality includes equality and open when it is strict, and the solution is written in interval notation and drawn on the number line. When these steps are followed, absolute value inequalities are solved accurately and the solution set is described completely.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
