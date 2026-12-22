+++
title = "Solving Absolute Value Inequalities"
description = ""
date = 2026-12-21T08:27:30-08:00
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
Understand how to solve an absolute value inequality by interpreting \(|A|\) as distance and rewriting the statement as a compound inequality according to its relation and the sign of the bound—less-than forms becoming an "and" inequality that yields a single bounded interval, greater-than forms becoming an "or" inequality that yields two separate rays, and negative or zero bounds producing special cases—as shown through worked examples that also illustrate endpoint inclusion and check results with test values.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving an absolute value inequality means finding every real value of the variable whose distance from a target value satisfies the given bound, using the interpretation of \(|A|\) as the distance between \(A\) and zero on the number line. The procedure is to isolate the absolute value expression, rewrite the inequality as a compound inequality according to its relation, and then solve each part. When the absolute value is less than a positive bound \(k\), the statement \(|A| < k\) means the distance is less than \(k\), so it becomes the compound inequality \(-k < A < k\), which is an "and" statement giving a single bounded interval; the same holds for \(\le\) with endpoints included. When the absolute value is greater than a positive bound \(k\), the statement \(|A| > k\) means the distance is more than \(k\), so it becomes \(A > k\) or \(A < -k\), which is an "or" statement giving two separate rays; the same holds for \(\ge\) with endpoints included. If the bound is negative, the inequality has no solution for a less-than relation and is satisfied by all real numbers for a greater-than relation, while a bound of zero produces a single point or all numbers except that point.

**Worked example 1: a less-than absolute value inequality.** Solve

\[
|2x - 3| \le 7
\]

Step 1 — Recognize the form and the bound. The inequality has the form \(|A| \le k\) with \(A = 2x - 3\) and positive bound \(k = 7\), so it becomes an "and" compound inequality with both endpoints included.

Step 2 — Rewrite as a compound inequality:

\[
-7 \le 2x - 3 \le 7
\]

Step 3 — Isolate \(x\) in all three parts. Add 3 to every part:

\[
-7 + 3 \le 2x \le 7 + 3
\]

which simplifies to

\[
-4 \le 2x \le 10
\]

Step 4 — Divide every part by the positive coefficient 2, keeping the inequality directions unchanged:

\[
-2 \le x \le 5
\]

Step 5 — State the solution and check. The solution is the single closed interval

\[
[-2, 5]
\]

drawn with solid dots at both \( -2 \) and 5 and shading between them. Checking \(x = 0\) gives \(|2(0) - 3| = |-3| = 3 \le 7\), which is true, and checking \(x = 6\) gives \(|12 - 3| = 9 \le 7\), which is false, confirming the interval.

**Worked example 2: a greater-than absolute value inequality.** Solve

\[
|3x + 1| > 8
\]

Step 1 — Recognize the form and the bound. The inequality has the form \(|A| > k\) with \(A = 3x + 1\) and positive bound \(k = 8\), so it becomes an "or" compound inequality with endpoints excluded.

Step 2 — Rewrite as two separate inequalities joined by "or":

\[
3x + 1 > 8 \qquad \text{or} \qquad 3x + 1 < -8
\]

Step 3 — Solve the first inequality. Subtract 1 from both sides and divide by 3:

\[
3x > 7 \quad \Rightarrow \quad x > \frac{7}{3}
\]

Step 4 — Solve the second inequality. Subtract 1 from both sides and divide by 3:

\[
3x < -9 \quad \Rightarrow \quad x < -3
\]

Step 5 — State the solution as a union and check. Combining the two results gives

\[
(-\infty, -3) \cup \left(\frac{7}{3}, \infty\right)
\]

drawn with an open circle at \( -3 \) and shading to the left, and an open circle at \(\frac{7}{3}\) and shading to the right. Checking \(x = -4\) gives \(|3(-4) + 1| = |-11| = 11 > 8\), which is true, and checking \(x = 3\) gives \(|9 + 1| = 10 > 8\), which is true, while \(x = 0\) gives \(|1| = 1 > 8\), which is false, confirming the two separate rays.

In both examples the absolute value inequality is translated into a compound inequality according to its relation: the less-than form becomes an "and" statement giving one bounded interval, and the greater-than form becomes an "or" statement giving two separate rays. The direction of the inequality signs stays the same when adding, subtracting, or dividing by a positive number, and endpoints are solid when equality is included and open when it is strict. The sign of the bound matters: a negative bound makes a less-than inequality impossible and a greater-than inequality true for all real numbers, while a zero bound produces a single point or all numbers except that point. When these steps are followed, absolute value inequalities are solved accurately and the solution is written in interval notation.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
