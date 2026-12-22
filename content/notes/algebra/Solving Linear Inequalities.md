+++
title = "Solving Linear Inequalities"
description = ""
date = 2026-12-21T08:12:12-08:00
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
Understand how to solve a linear inequality in one variable by simplifying each side, collecting variable terms on one side and constants on the other, and dividing by the coefficient to isolate the variable—while keeping the inequality direction when adding, subtracting, or multiplying or dividing by a positive number, and reversing it only when multiplying or dividing by a negative number—and explore this procedure through worked examples that express the solution as an interval with the correct endpoint and shading.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Solving a linear inequality in one variable means finding every real value of the variable that makes a first-degree inequality true, and the result is an interval of values rather than a single number. The procedure is to simplify each side by distributing and combining like terms, collect the variable terms on one side and the constant terms on the other, and isolate the variable by dividing by its coefficient, exactly as with a linear equation. The purpose is to describe the entire set of satisfying values on the number line, and the key condition is that the inequality direction must be reversed whenever both sides are multiplied or divided by a negative number, while it stays the same when adding, subtracting, or multiplying or dividing by a positive number. Endpoints are included with a bracket for \( \le \) or \( \ge \) and excluded with a parenthesis for \( < \) or \( > \).

**Worked example 1: a linear inequality with a positive coefficient.** Solve

\[
4(x - 2) + 3 \le 2x + 7
\]

Step 1 — Distribute to remove the parentheses. Multiply 4 by each term inside:

\[
4x - 8 + 3 \le 2x + 7
\]

which simplifies to

\[
4x - 5 \le 2x + 7
\]

Step 2 — Collect the variable terms on one side. Subtract \(2x\) from both sides:

\[
4x - 5 - 2x \le 7
\]

which simplifies to

\[
2x - 5 \le 7
\]

Step 3 — Collect the constant terms on the other side. Add 5 to both sides:

\[
2x \le 12
\]

Step 4 — Isolate the variable. Divide both sides by the positive coefficient 2, keeping the inequality direction unchanged:

\[
x \le 6
\]

Step 5 — State the solution and graph it. The solution is the interval

\[
(-\infty, 6]
\]

drawn with a solid dot at 6 and shading to the left, since equality is included.

**Worked example 2: a linear inequality with a negative coefficient.** Solve

\[
-3x + 5 > 14
\]

Step 1 — Collect the constant terms on one side. Subtract 5 from both sides:

\[
-3x > 9
\]

Step 2 — Isolate the variable. Divide both sides by the negative coefficient \( -3 \), and reverse the inequality direction because the divisor is negative:

\[
x < -3
\]

Step 3 — State the solution and graph it. The solution is the interval

\[
(-\infty, -3)
\]

drawn with an open circle at \( -3 \) and shading to the left, since the inequality is strict. Checking a value such as \(x = -4\) gives \(-3(-4) + 5 = 12 + 5 = 17 > 14\), which is true, while a value such as \(x = 0\) gives \(5 > 14\), which is false, confirming that the direction reversal was correct.

In both examples the procedure is the same: simplify each side, collect the variable terms on one side and the constants on the other, and divide by the coefficient to isolate the variable. The inequality direction stays the same when adding or subtracting and when multiplying or dividing by a positive number, and it reverses only when multiplying or dividing by a negative number, as in the second example. The solution is an interval written with parentheses for strict inequalities and brackets when equality is included, and a test value confirms the direction. When these steps are followed, linear inequalities in one variable are solved accurately and the solution is described on the number line.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
