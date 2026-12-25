+++
title = "Transformed Equation"
description = ""
date = 2026-12-26T06:09:41-08:00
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
subjects = ["algebra","mathematical-methodology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
A transformed equation is an equation obtained from an original equation by applying algebraic operations such as adding or subtracting the same quantity on both sides, multiplying or dividing both sides by a nonzero quantity, squaring both sides, or factoring and cancelling—and these transformations may preserve the original solution set exactly, as when the same nonzero quantity is added, subtracted, multiplied, or divided on both sides, or they may change it, as when both sides are squared or multiplied by an expression that can be zero, which can introduce extraneous solutions or, if a factor is cancelled, remove values from the domain—so the relationship between an original equation and its transformed versions is judged by comparing their solution sets, and every candidate obtained from a transformed equation must be checked against the original equation and its domain, as shown through examples of the transformations \( 3x - 7 = 8 \) to \( 3x = 15 \) to \( x = 5 \) that preserve the solution set \( \{5\} \), and of \( \sqrt{x + 3} = x - 3 \) squared to \( x + 3 = (x - 3)^2 \) whose solution set \( \{1, 6\} \) enlarges the original solution set \( \{6\} \) and introduces the extraneous solution \( x = 1 \), which is rejected after checking the original equation and its sign condition \( x \ge 3 \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A transformed equation is an equation obtained from an original equation by applying algebraic operations such as adding or subtracting the same quantity on both sides, multiplying or dividing both sides by a nonzero quantity, squaring both sides, or factoring and cancelling. These transformations may preserve the original solution set exactly, as when the same nonzero quantity is added, subtracted, multiplied, or divided on both sides, or they may change it, as when both sides are squared or multiplied by an expression that can be zero, which can introduce extraneous solutions or, if a factor is cancelled, remove values from the domain. The relationship between an original equation and its transformed versions is therefore judged by comparing their solution sets, and every candidate obtained from a transformed equation must be checked against the original equation and its domain.

**Example 1: a transformation that preserves the solution set.** Start with the original equation

\[
3x - 7 = 8
\]

Step 1 — Apply the addition property by adding 7 to both sides:

\[
3x - 7 + 7 = 8 + 7
\]

which gives the transformed equation

\[
3x = 15
\]

Step 2 — Apply the division property by dividing both sides by the nonzero number 3:

\[
\frac{3x}{3} = \frac{15}{3}
\]

which gives the transformed equation

\[
x = 5
\]

Step 3 — Compare the solution sets. The original equation has the solution set \(\{5\}\), the transformed equation \(3x = 15\) also has the solution set \(\{5\}\), and the final equation \(x = 5\) has the same solution set \(\{5\}\). Both transformations added or divided by the same nonzero quantity on both sides, so the solution set was preserved exactly, and \(x = 5\) is a valid solution of the original equation because \(3(5) - 7 = 15 - 7 = 8\).

**Example 2: a transformation that changes the solution set by introducing an extraneous solution.** Start with the original equation

\[
\sqrt{x + 3} = x - 3
\]

Step 1 — State the original domain and sign conditions. The radicand requires \(x + 3 \ge 0\), so \(x \ge -3\), and the principal square root is nonnegative, so the right side must satisfy \(x - 3 \ge 0\), giving \(x \ge 3\). Valid solutions must satisfy \(x \ge 3\).

Step 2 — Square both sides to obtain the transformed equation:

\[
x + 3 = (x - 3)^2
\]

Step 3 — Expand and rearrange the transformed equation:

\[
x + 3 = x^2 - 6x + 9
\]

which gives

\[
0 = x^2 - 7x + 6
\]

and factoring yields

\[
(x - 1)(x - 6) = 0
\]

so the transformed equation has the solution set \(\{1, 6\}\).

Step 4 — Compare the solution sets and check each candidate. The original equation's conditions require \(x \ge 3\), and testing \(x = 1\) in the original gives \(\sqrt{1 + 3} = \sqrt{4} = 2\) on the left and \(1 - 3 = -2\) on the right, and \(2 \ne -2\), so \(x = 1\) does not satisfy the original equation. Testing \(x = 6\) gives \(\sqrt{6 + 3} = \sqrt{9} = 3\) on the left and \(6 - 3 = 3\) on the right, so \(x = 6\) is valid. The transformed equation had the larger solution set \(\{1, 6\}\), while the original equation has the solution set \(\{6\}\), showing that squaring both sides enlarged the solution set and introduced the extraneous solution \(x = 1\), which must be rejected because it fails the original equation and its sign condition.

In both examples the transformed equations were obtained from the original equations by standard algebraic operations, but the relationship to the original solution set differed. Adding 7 and dividing by 3 preserved the solution set exactly, so the transformed equations \(3x = 15\) and \(x = 5\) had the same solution \(\{5\}\) as the original equation. Squaring both sides enlarged the solution set from \(\{6\}\) to \(\{1, 6\}\), so the transformed equation's extra solution \(x = 1\) was extraneous and had to be rejected after checking the original equation and its conditions. Transformations that add, subtract, multiply, or divide by the same nonzero quantity on both sides preserve the solution set, while squaring both sides or multiplying by a variable expression can change it, so every candidate from a transformed equation must be verified in the original equation. When this comparison is made, the relationship between a transformed equation and its original is understood accurately and extraneous solutions are eliminated.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
