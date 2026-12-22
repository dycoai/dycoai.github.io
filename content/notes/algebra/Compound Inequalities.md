+++
title = "Compound Inequalities"
description = ""
date = 2026-12-21T07:08:19-08:00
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
subjects = ["algebra","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what compound inequalities joined by "and" and by "or" are, how their general forms differ, and how their logical meanings shape their solution sets—an "and" inequality requires every condition at once and yields an intersection, usually a single bounded interval, while an "or" inequality requires at least one condition and yields a union, usually two separate rays—as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A compound inequality joined by "and" is a statement that requires two or more inequalities to be true at the same time, written in general form as

\[
a < x < b \qquad \text{or} \qquad x > a \text{ and } x < b
\]

where \(x\) must satisfy every condition simultaneously. The solution set is the intersection of the individual solution sets, so it consists of the values that lie in all of them at once, which typically forms a single bounded interval between the most restrictive lower and upper bounds. If no value can satisfy both conditions at the same time, the solution set is empty.

A compound inequality joined by "or" is a statement that requires at least one of two or more inequalities to be true, written in general form as

\[
x < a \quad \text{or} \quad x > b
\]

where \(x\) only needs to satisfy one of the conditions. The solution set is the union of the individual solution sets, so it consists of all values that lie in any of them, which typically forms two separate rays extending outward from the boundary values. If the two conditions overlap, the union merges into a single interval.

The two types differ in their logical meaning and in the shape of their solutions. An "and" compound inequality is a conjunction that requires every condition, so it narrows the solution to the overlap and usually produces one connected interval; an "or" compound inequality is a disjunction that requires only one condition, so it broadens the solution and usually produces two separate pieces. Graphically, "and" shades only where the shaded regions overlap, while "or" shades everything covered by either region. The "and" type corresponds to intersection and the "or" type corresponds to union.

**Example 1: a compound inequality joined by "and."** Solve

\[
-1 < 2x + 3 \le 7
\]

Step 1 — Recognize the "and" structure. The statement requires both \(2x + 3 > -1\) and \(2x + 3 \le 7\) to hold at the same time.

Step 2 — Isolate \(x\) in all three parts. Subtract 3 from every part:

\[
-1 - 3 < 2x \le 7 - 3
\]

which simplifies to

\[
-4 < 2x \le 4
\]

Step 3 — Divide every part by the positive coefficient 2, keeping the inequality signs unchanged:

\[
-2 < x \le 2
\]

Step 4 — State the solution. The solution is the single bounded interval

\[
(-2, 2]
\]

which contains all numbers greater than \( -2 \) and less than or equal to 2, showing how the "and" condition narrows the result to one connected region.

**Example 2: a compound inequality joined by "or."** Solve

\[
3x - 2 < -5 \qquad \text{or} \qquad 3x - 2 \ge 7
\]

Step 1 — Recognize the "or" structure. The statement requires either \(3x - 2 < -5\) or \(3x - 2 \ge 7\), so the solution is the union of the two separate solution sets.

Step 2 — Solve the first inequality. Add 2 to both sides and divide by 3:

\[
3x - 2 < -5 \quad \Rightarrow \quad 3x < -3 \quad \Rightarrow \quad x < -1
\]

Step 3 — Solve the second inequality. Add 2 to both sides and divide by 3:

\[
3x - 2 \ge 7 \quad \Rightarrow \quad 3x \ge 9 \quad \Rightarrow \quad x \ge 3
\]

Step 4 — State the solution as a union. Combining the two results gives

\[
(-\infty, -1) \cup [3, \infty)
\]

which consists of two separate rays with a gap between \( -1 \) and 3, showing how the "or" condition produces two disconnected pieces rather than one interval.

In both examples the "and" compound inequality required every condition simultaneously and produced a single bounded interval by keeping only the overlap, while the "or" compound inequality required only one condition and produced two separate rays by keeping the union. The "and" type corresponds to intersection and narrows the solution, while the "or" type corresponds to union and broadens it. Endpoints are included or excluded according to the inequality signs in the original statement. When these features are checked, compound inequalities are classified correctly and their solution sets are written in interval notation accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
