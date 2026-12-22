+++
title = "Absolute Value"
description = ""
date = 2026-12-21T06:10:45-08:00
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
Understand what absolute value is—the distance of a real number from zero, defined piecewise so that nonnegative inputs stay unchanged and negative inputs change sign, always producing a nonnegative result—and how this distance interpretation extends to expressions like \(|x - a|\) as the distance between \(x\) and \(a\) on the number line, as shown through worked examples.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The absolute value of a real number is its distance from zero on the real number line, regardless of direction, and it is defined piecewise as

\[
|x| = \begin{cases} x & \text{if } x \ge 0 \\ -x & \text{if } x < 0 \end{cases}
\]

where \( x \) is any real number. The definition says that the absolute value leaves a nonnegative number unchanged and changes the sign of a negative number, so the output is never negative. Interpreting \( |x| \) as distance from zero, the absolute value of 5 is 5 because 5 is 5 units to the right of zero, and the absolute value of \( -5 \) is also 5 because \( -5 \) is 5 units to the left of zero, so direction is ignored and only the size of the distance is reported.

**Example 1: evaluating absolute values of positive, negative, and zero inputs.** Evaluate \( |7| \), \( |-4| \), and \( |0| \).

Step 1 — Evaluate \( |7| \). Since 7 is nonnegative, the first piece of the definition applies and leaves the number unchanged:

\[
|7| = 7
\]

Step 2 — Evaluate \( |-4| \). Since \( -4 \) is negative, the second piece applies and changes the sign:

\[
|-4| = -(-4) = 4
\]

Step 3 — Evaluate \( |0| \). Since 0 is nonnegative, the first piece applies and leaves it unchanged:

\[
|0| = 0
\]

The three results show that the absolute value of a positive number is itself, the absolute value of a negative number is its opposite, and the absolute value of zero is zero, with all outputs nonnegative.

**Example 2: interpreting an absolute value expression as a distance between two points.** Evaluate \( |x - 3| \) when \( x = 8 \) and when \( x = -2 \), and interpret each result as a distance.

Step 1 — Evaluate at \( x = 8 \). Substituting gives

\[
|8 - 3| = |5| = 5
\]

which is the distance between the numbers 8 and 3 on the number line, since 8 is 5 units to the right of 3.

Step 2 — Evaluate at \( x = -2 \). Substituting gives

\[
|-2 - 3| = |-5| = 5
\]

which is the distance between \( -2 \) and 3 on the number line, since \( -2 \) is 5 units to the left of 3.

Step 3 — Interpret the pattern. Both results equal 5, showing that the expression \( |x - 3| \) measures the distance from \( x \) to 3 regardless of whether \( x \) lies to the right or the left, because subtracting and taking the absolute value removes the direction and keeps only the distance.

In both examples the absolute value is evaluated by applying the piecewise definition, leaving nonnegative inputs unchanged and negating negative inputs, so the result is always nonnegative. Interpreted as distance, \( |x| \) is the distance from \( x \) to zero and \( |x - a| \) is the distance from \( x \) to \( a \), with direction ignored. Zero is the only number whose absolute value is zero, and opposite numbers share the same absolute value. When these ideas are applied, absolute value expressions are evaluated correctly and their distance meaning is clear.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
