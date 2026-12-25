+++
title = "Membership in a Solution Set"
description = ""
date = 2026-12-25T06:18:14-08:00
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
subjects = ["algebra","set-theory","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what membership in a solution set means—deciding whether a given value belongs to the collection of all values that satisfy a mathematical statement, written \( x \in S \) or \( x \notin S \)—and how a value belongs to a solution set exactly when it is admissible under the original domain restrictions and substituting it into the original equation or inequality produces a true statement, as shown through examples that test candidates against the original conditions for a radical equation and a rational inequality.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Membership in a solution set means deciding whether a given value belongs to the collection of all values that satisfy a mathematical statement, written with the element-of symbol as

\[
x \in S
\]

where \(x\) is the value being tested and \(S\) is the solution set, and the notation \(x \notin S\) means the value does not belong to the set. A value belongs to a solution set exactly when it is admissible and satisfies the original mathematical conditions: it must lie in the domain of the original statement, so no denominator is zero and no even-index radical has a negative radicand, and substituting it into the original equation or inequality must produce a true statement. Checking membership therefore requires testing the value against the original conditions rather than against a simplified or transformed version, since transformations can enlarge the set of candidates.

**Example 1: determining membership in the solution set of an equation.** Consider the equation

\[
\sqrt{x + 3} = x - 3
\]

and test whether \(x = 1\) and \(x = 6\) belong to its solution set.

Step 1 — Determine the admissible values from the original conditions. The radicand requires \(x + 3 \ge 0\), so \(x \ge -3\), and since the principal square root is nonnegative, the right side must satisfy \(x - 3 \ge 0\), so \(x \ge 3\). Admissible values must satisfy \(x \ge 3\).

Step 2 — Test \(x = 1\) for admissibility and satisfaction. The value \(x = 1\) satisfies \(x \ge -3\) but fails \(x \ge 3\), so it is not admissible, and substituting directly gives \(\sqrt{1 + 3} = \sqrt{4} = 2\) on the left and \(1 - 3 = -2\) on the right, and \(2 \ne -2\), so the original equation is false. Therefore

\[
1 \notin S
\]

and \(x = 1\) does not belong to the solution set.

Step 3 — Test \(x = 6\) for admissibility and satisfaction. The value \(x = 6\) satisfies \(x \ge 3\), so it is admissible, and substituting gives \(\sqrt{6 + 3} = \sqrt{9} = 3\) on the left and \(6 - 3 = 3\) on the right, so both sides agree. Therefore

\[
6 \in S
\]

and the solution set is \(S = \{6\}\).

**Example 2: determining membership in the solution set of an inequality.** Consider the inequality

\[
\frac{x + 1}{x - 2} > 0
\]

and test whether \(x = -3\), \(x = 0\), and \(x = 4\) belong to its solution set.

Step 1 — Determine the admissible values from the original condition. The denominator \(x - 2\) cannot be zero, so \(x = 2\) is excluded from the domain, and every other real number is admissible for testing.

Step 2 — Test \(x = -3\). Substituting gives

\[
\frac{-3 + 1}{-3 - 2} = \frac{-2}{-5} = \frac{2}{5} > 0
\]

which is true and \(x = -3\) is admissible, so \(-3 \in S\).

Step 3 — Test \(x = 0\). Substituting gives

\[
\frac{0 + 1}{0 - 2} = \frac{1}{-2} = -\frac{1}{2} > 0
\]

which is false because \(-\frac{1}{2}\) is negative, so \(0 \notin S\).

Step 4 — Test \(x = 4\). Substituting gives

\[
\frac{4 + 1}{4 - 2} = \frac{5}{2} > 0
\]

which is true and \(x = 4\) is admissible, so \(4 \in S\).

Step 5 — Interpret the membership results. The values \(x = -3\) and \(x = 4\) belong to the solution set because they are admissible and satisfy the inequality, while \(x = 0\) does not because it makes the inequality false. The solution set is

\[
S = (-\infty, -2) \cup (2, \infty)
\]

which contains all admissible values satisfying the inequality, and \(x = 2\) is excluded from the domain entirely.

In both examples membership in the solution set was decided by two checks: first, whether the value is admissible under the original domain restrictions, and second, whether substituting it into the original equation or inequality produces a true statement. A value that fails either check does not belong to the solution set, even if it satisfies a transformed version of the statement, and a value that passes both checks belongs to the set. The element-of notation \(x \in S\) and \(x \notin S\) records the conclusion for each tested value. When these checks are applied, membership in a solution set is determined accurately and the solution set is described correctly.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
