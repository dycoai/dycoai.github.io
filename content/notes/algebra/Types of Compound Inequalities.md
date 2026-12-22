+++
title = "Types of Compound Inequalities"
description = ""
date = 2026-12-21T13:03:13-08:00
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
Understand the two types of compound inequalities—those joined by "and," which require every condition at once and yield the intersection as a single bounded interval, and those joined by "or," which require at least one condition and yield the union as two separate rays—and how their logical meanings shape their solution sets, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A compound inequality joined by "and" is a statement that requires two or more inequalities to be true at the same time, written in general form as

\[
a < x < b \qquad \text{or} \qquad x > a \text{ and } x < b
\]

where \(x\) must satisfy every condition simultaneously. Its solution set is the intersection of the individual solution sets, so it consists of the values that lie in all of them at once and typically forms a single bounded interval between the most restrictive bounds, or the empty set if no value can satisfy all conditions.

A compound inequality joined by "or" is a statement that requires at least one of two or more inequalities to be true, written in general form as

\[
x < a \quad \text{or} \quad x > b
\]

where \(x\) only needs to satisfy one of the conditions. Its solution set is the union of the individual solution sets, so it consists of all values that lie in any of them and typically forms two separate rays extending outward, or a single interval if the conditions overlap.

The two types differ in their logical meaning and in the shape of their solutions. An "and" compound inequality is a conjunction requiring every condition, so it narrows the solution to the overlap and usually produces one connected interval, corresponding to intersection. An "or" compound inequality is a disjunction requiring only one condition, so it broadens the solution and usually produces two separate pieces, corresponding to union. Graphically, "and" shades only where the shaded regions overlap, while "or" shades everything covered by either region.

**Example 1: a compound inequality joined by "and."** Solve

\[
-2 < 3x + 1 \le 10
\]

Step 1 — Recognize the "and" structure. The statement requires both \(3x + 1 > -2\) and \(3x + 1 \le 10\) to hold simultaneously, so the solution is the intersection of the two conditions.

Step 2 — Isolate \(x\) in all three parts. Subtract 1 from every part:

\[
-2 - 1 < 3x \le 10 - 1
\]

which simplifies to

\[
-3 < 3x \le 9
\]

Step 3 — Divide every part by the positive coefficient 3, keeping the inequality directions unchanged:

\[
-1 < x \le 3
\]

Step 4 — State the solution. The solution is the single bounded interval

\[
(-1, 3]
\]

which contains all numbers greater than \( -1 \) and less than or equal to 3, showing how the "and" condition narrows the result to one connected region.

**Example 2: a compound inequality joined by "or."** Solve

\[
4x - 3 < -7 \qquad \text{or} \qquad 4x - 3 \ge 9
\]

Step 1 — Recognize the "or" structure. The statement requires either \(4x - 3 < -7\) or \(4x - 3 \ge 9\), so the solution is the union of the two separate solution sets.

Step 2 — Solve the first inequality. Add 3 to both sides and divide by 4:

\[
4x - 3 < -7 \quad \Rightarrow \quad 4x < -4 \quad \Rightarrow \quad x < -1
\]

Step 3 — Solve the second inequality. Add 3 to both sides and divide by 4:

\[
4x - 3 \ge 9 \quad \Rightarrow \quad 4x \ge 12 \quad \Rightarrow \quad x \ge 3
\]

Step 4 — State the solution as a union. Combining the two results gives

\[
(-\infty, -1) \cup [3, \infty)
\]

which consists of two separate rays with a gap between \( -1 \) and 3, showing how the "or" condition produces two disconnected pieces rather than one interval.

In both examples the "and" compound inequality required every condition simultaneously and produced a single bounded interval by keeping only the overlap, while the "or" compound inequality required only one condition and produced two separate rays by keeping the union. The "and" type corresponds to intersection and narrows the solution, while the "or" type corresponds to union and broadens it, and endpoints are included or excluded according to the original inequality signs. When these features are checked, compound inequalities are classified correctly and their solution sets are written in interval notation accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
