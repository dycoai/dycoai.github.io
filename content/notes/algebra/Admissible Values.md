+++
title = "Admissible Values"
description = ""
date = 2026-12-25T08:28:36-08:00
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
subjects = ["algebra","mathematical-modeling","optimization"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Admissible values are the values of the variable that are permitted by all the domain restrictions and relevant constraints of a mathematical statement or model—meaning the values that make every expression defined and every contextual condition true—so a value is admissible only when it lies in the domain of the original expressions (no denominator zero, no even-index radical with a negative radicand, any logarithm having a positive argument) and satisfies any physical or practical constraints, with the set of admissible values being the intersection of all the individual restrictions so that a value failing even one restriction is excluded before any solving, testing, or interpretation takes place—as shown through examples identifying admissible values \( [-2, 1) \cup (1, \infty) \) for an equation with a radical and a denominator and \( (0, 12) \) for a geometric model with positivity constraints.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Admissible values are the values of the variable that are permitted by all the domain restrictions and relevant constraints of a mathematical statement or model, meaning the values that make every expression defined and every contextual condition true. A value is admissible only when it lies in the domain of the original expressions, so no denominator is zero, no even-index radical has a negative radicand, and any logarithm has a positive argument, and when it satisfies any physical or practical constraints such as nonnegative lengths, positive time, or a limited budget. The set of admissible values is therefore the intersection of all the individual restrictions, and a value that fails even one restriction is inadmissible and is excluded before any solving, testing, or interpretation takes place.

**Example 1: identifying admissible values from an equation with a radical and a denominator.** Consider the equation

\[
\frac{\sqrt{x + 2}}{x - 1} = 3
\]

and determine the admissible values of \(x\).

Step 1 — Apply the radical restriction. The radicand \(x + 2\) must be nonnegative for a real square root, so \(x + 2 \ge 0\), which gives \(x \ge -2\).

Step 2 — Apply the denominator restriction. The denominator \(x - 1\) cannot be zero, so \(x \ne 1\).

Step 3 — Intersect the restrictions. A value is admissible only if it satisfies both \(x \ge -2\) and \(x \ne 1\), so the admissible values are

\[
D = [-2, 1) \cup (1, \infty)
\]

Step 4 — Interpret the result. The value \(x = -3\) is inadmissible because it makes the radicand negative, the value \(x = 1\) is inadmissible because it makes the denominator zero, and values such as \(x = 0\) and \(x = 4\) are admissible because they satisfy both restrictions, so any candidate solution must lie in \(D\) to be considered.

**Example 2: identifying admissible values from a geometric model with contextual constraints.** A rectangular pen is to be built against a barn wall using 24 meters of fencing for the three fenced sides, and the two sides perpendicular to the barn each have length \(x\). Determine the admissible values of \(x\) for the area model.

Step 1 — Write the constraint that links the dimensions. The two perpendicular sides use \(2x\) meters of fencing, so the side parallel to the barn has length \(24 - 2x\) meters.

Step 2 — Apply the positivity constraint on the perpendicular sides. Each perpendicular side must have positive length, so \(x > 0\).

Step 3 — Apply the positivity constraint on the parallel side. The parallel side must have positive length, so \(24 - 2x > 0\), which gives \(2x < 24\) and \(x < 12\).

Step 4 — Intersect the contextual restrictions. Both conditions must hold, so the admissible values of \(x\) are

\[
D = (0, 12)
\]

Step 5 — Interpret the result. The value \(x = 0\) is inadmissible because it produces no pen, the value \(x = 12\) is inadmissible because the parallel side would have length zero, and any value strictly between 0 and 12 produces a valid rectangle that uses exactly 24 meters of fencing, so the area model is interpreted only for admissible values in \((0, 12)\).

In both examples the admissible values were determined by collecting every domain restriction and contextual constraint, expressing each as an inequality or exclusion, and intersecting them into a single set. For the radical equation the admissible values were \([-2, 1) \cup (1, \infty)\) because of the nonnegative radicand and the nonzero denominator, and for the geometric model the admissible values were \((0, 12)\) because both dimensions had to be positive. Values outside the admissible set may still make some parts of the expression meaningful, but they do not satisfy all the restrictions and are therefore excluded from consideration. When these restrictions are identified and intersected, the admissible values for a statement or model are determined accurately.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
