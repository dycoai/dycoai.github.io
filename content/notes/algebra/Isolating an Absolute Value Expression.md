+++
title = "Isolating an Absolute Value Expression"
description = ""
date = 2026-12-23T08:47:26-08:00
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
Understand how to isolate an absolute value expression by moving all other terms to the opposite side—adding or subtracting constants and dividing by the absolute value's coefficient—so the statement takes the standard form \(|A| = k\), \(|A| < k\), or \(|A| > k\), while reversing the inequality direction whenever both sides are multiplied or divided by a negative number, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Isolating an absolute value expression means using the properties of equality or inequality to move every other term to the opposite side so that the absolute value appears alone on one side of the equation or inequality. The procedure is to add or subtract the same term from both sides to remove constant terms beside the absolute value, then multiply or divide both sides by the nonzero coefficient of the absolute value to make its coefficient 1, and finally simplify the other side. The purpose is to put the statement into the standard form \(|A| = k\), \(|A| < k\), or \(|A| > k\), where the absolute value can be handled by splitting into cases or rewriting as a compound inequality. The direction of an inequality must be reversed whenever both sides are multiplied or divided by a negative number, while adding, subtracting, or multiplying or dividing by a positive number keeps the direction unchanged.

**Worked example 1: isolating an absolute value in an equation with a coefficient and a constant.** Isolate the absolute value in

\[
3|2x - 1| - 5 = 10
\]

Step 1 — Move the constant term to the other side. Add 5 to both sides:

\[
3|2x - 1| - 5 + 5 = 10 + 5
\]

which simplifies to

\[
3|2x - 1| = 15
\]

Step 2 — Divide by the coefficient of the absolute value. Divide both sides by the positive coefficient 3, keeping the equality unchanged:

\[
\frac{3|2x - 1|}{3} = \frac{15}{3}
\]

which simplifies to

\[
|2x - 1| = 5
\]

Step 3 — State the isolated form. The absolute value is now alone on the left side, giving the standard form

\[
|2x - 1| = 5
\]

which can be solved by splitting into the two cases \(2x - 1 = 5\) and \(2x - 1 = -5\).

**Worked example 2: isolating an absolute value in an inequality with a negative coefficient.** Isolate the absolute value in

\[
-2|4 - x| + 7 \ge 1
\]

Step 1 — Move the constant term to the other side. Subtract 7 from both sides:

\[
-2|4 - x| + 7 - 7 \ge 1 - 7
\]

which simplifies to

\[
-2|4 - x| \ge -6
\]

Step 2 — Divide by the coefficient of the absolute value, reversing the inequality direction. Divide both sides by the negative coefficient \( -2 \), and reverse the inequality sign because the divisor is negative:

\[
\frac{-2|4 - x|}{-2} \le \frac{-6}{-2}
\]

which simplifies to

\[
|4 - x| \le 3
\]

Step 3 — State the isolated form. The absolute value is now alone on the left side with a positive coefficient, giving the standard form

\[
|4 - x| \le 3
\]

which can be rewritten as the compound inequality \(-3 \le 4 - x \le 3\) and solved for \(x\). The direction reversed from \(\ge\) to \(\le\) because dividing by the negative coefficient \( -2 \) flips the inequality relation.

In both examples the absolute value is isolated by first moving the constant term to the other side and then dividing by the coefficient of the absolute value. When the coefficient is positive, the equation or inequality direction stays the same; when the coefficient is negative, the inequality direction reverses, as in the second example. The resulting standard form \(|A| = k\) or \(|A| \le k\) can then be solved by splitting into cases or rewriting as a compound inequality. When these steps are followed, the absolute value expression is isolated correctly and the statement is prepared for solving.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
