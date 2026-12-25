+++
title = "Feasible Domain"
description = ""
date = 2026-12-25T07:07:26-08:00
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
subjects = ["mathematical-modeling","algebra","calculus","optimization"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
The feasible domain of a mathematical model is the set of input values that satisfy every relevant mathematical and contextual constraint at the same time, written as a subset \( D = \{x \mid x \text{ satisfies all constraints}\} \), combining the algebraic restrictions of the expressions involved—such as nonzero denominators and nonnegative radicands—with the physical or practical restrictions of the situation—such as positive lengths or nonnegative time—so the feasible domain is the intersection of all the individual restrictions rather than any single one, as shown through examples of a geometric area model restricted by positive side lengths and a fencing limit to \( D = (0, 30) \) and a concentration model where the algebraic exclusion is already covered by the physical requirement \( x \ge 0 \), leaving \( D = [0, \infty) \).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The feasible domain of a mathematical model is the set of input values that satisfy every relevant mathematical and contextual constraint at the same time, written as a subset \(D\) of the real numbers such as

\[
D = \{x \mid x \text{ satisfies all constraints}\}
\]

and it combines the algebraic restrictions of the expressions involved, such as nonzero denominators and nonnegative radicands, with the physical or practical restrictions of the situation, such as positive lengths, nonnegative time, or a limited budget. A value is in the feasible domain only if it makes every expression defined and every contextual condition true, so the feasible domain is the intersection of all the individual restrictions rather than any single one, and the optimum or solution must lie within this set.

**Example 1: determining the feasible domain of a geometric area model.** A rectangular pen is to be built against a straight barn wall using 60 meters of fencing for the three fenced sides, with the two sides perpendicular to the barn each of length \(x\). Express the area as a function of \(x\) and determine the feasible domain.

Step 1 — Write the constraint that links the dimensions. If the two perpendicular sides each have length \(x\), then the side parallel to the barn has length \(60 - 2x\), since the three fenced sides use the 60 meters of fencing.

Step 2 — Write the area as a function of \(x\). The area is length times width, so

\[
A(x) = x(60 - 2x) = 60x - 2x^2
\]

Step 3 — Apply the contextual constraints. The side lengths must be positive, so \(x > 0\) and the parallel side must satisfy \(60 - 2x > 0\), which gives \(2x < 60\) and \(x < 30\). The fencing length cannot be negative, so \(x\) cannot exceed 30, and \(x = 0\) would give no pen, so the feasible domain is

\[
D = (0, 30)
\]

Step 4 — Interpret the domain. The area function is defined for all real \(x\), but only values in \((0, 30)\) produce a rectangle with positive dimensions and no more than 60 meters of fencing, so the feasible domain is restricted by the geometry rather than by the algebraic formula alone.

**Example 2: determining the feasible domain of a concentration model with algebraic and contextual constraints.** A solution initially contains 20 grams of salt in 10 liters of water, and \(x\) liters of a brine containing 5 grams of salt per liter are added. The concentration is modeled by

\[
C(x) = \frac{20 + 5x}{10 + x}
\]

Determine the feasible domain of the model.

Step 1 — Check the algebraic restriction. The denominator \(10 + x\) must be nonzero, so \(x \ne -10\), which is the only algebraic restriction on the formula.

Step 2 — Apply the contextual restriction on the added volume. The amount of brine added cannot be negative, so \(x \ge 0\), because adding a negative volume is physically meaningless.

Step 3 — Check whether any other contextual restriction applies. The denominator \(10 + x\) is positive for every \(x \ge 0\), so no further exclusion arises, and the numerator \(20 + 5x\) is also positive for every \(x \ge 0\), so the concentration is always a positive quantity.

Step 4 — Combine the restrictions into the feasible domain. The algebraic restriction \(x \ne -10\) is already satisfied by the contextual restriction \(x \ge 0\), so the feasible domain is

\[
D = [0, \infty)
\]

and the model is interpreted only for nonnegative added volumes, even though the algebraic formula is defined for other real values except \(x = -10\).

In both examples the feasible domain was obtained by combining the algebraic restrictions of the formula with the contextual restrictions of the situation and taking their intersection. The area model was algebraically defined for all real numbers but the positive side lengths and the 60-meter fencing limit restricted the feasible domain to \((0, 30)\), while the concentration model's algebraic exclusion of \(x = -10\) was already covered by the physical requirement \(x \ge 0\), leaving the feasible domain \([0, \infty)\). Values outside the feasible domain may still make the formula defined, but they do not correspond to valid situations, so only values inside the feasible domain are used for interpretation or optimization. When both the algebraic and contextual constraints are identified and intersected, the feasible domain of a model is determined accurately.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
