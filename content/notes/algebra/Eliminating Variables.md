+++
title = "Eliminating Variables"
description = ""
date = 2026-12-25T07:34:52-08:00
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
subjects = ["algebra","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Eliminating variables means reducing the number of unknowns in an equation or model by using given relationships to express one variable in terms of others and then substituting that expression everywhere the variable appears, so a system with several unknowns collapses into a single equation in fewer variables—often one—while any restrictions inherited from the original relationship, such as a denominator that must not be zero or a quantity that must be positive, are carried forward and checked, as shown through worked examples of a fixed-perimeter rectangle model reduced to area as a function of length with domain \( 0 < l < 20 \), and a concentration model reduced to concentration as a function of total volume with domain \( V \ge 5 \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Eliminating variables means reducing the number of unknowns in an equation or model by using given relationships to express one variable in terms of others and then substituting that expression everywhere the variable appears. The purpose is to collapse a system with several unknowns into a single equation in fewer variables—often one variable—so it can be solved or analyzed directly, and the procedure is to choose a relationship that isolates one variable, solve it for that variable, substitute the result into the remaining equations, and simplify. Because the substitution replaces a variable with an expression valid only under the original relationship, any restrictions inherited from that relationship—such as a denominator that must not be zero or a quantity that must be positive—must be carried forward and checked at the end.

**Worked example 1: eliminating a variable in a fixed-perimeter rectangle model.** A rectangle has a fixed perimeter of 40 meters. Eliminate one variable to express the area in terms of the length alone, and state the restrictions.

Step 1 — Name the variables and write the constraint. Let \(l\) be the length and \(w\) the width, both in meters. The perimeter constraint is

\[
2l + 2w = 40
\]

Step 2 — Solve the constraint for the variable to be eliminated. Solve for \(w\) by subtracting \(2l\) from both sides and dividing by 2:

\[
2w = 40 - 2l \qquad \Rightarrow \qquad w = 20 - l
\]

Step 3 — Substitute into the target equation. The area is \(A = lw\), so replacing \(w\) with \(20 - l\) gives

\[
A(l) = l(20 - l) = 20l - l^2
\]

which expresses the area in terms of the single variable \(l\).

Step 4 — Record the restrictions inherited from the geometry. Both dimensions must be positive, so \(l > 0\) and \(w = 20 - l > 0\), which gives \(l < 20\). The restricted domain is therefore

\[
0 < l < 20
\]

and only values in this interval correspond to a genuine rectangle with perimeter 40.

Step 5 — Interpret the result. The single-variable area function \(A(l) = 20l - l^2\) is a downward-opening parabola, and its vertex occurs at \(l = 10\), where \(w = 10\) and the area is \(A(10) = 100\) square meters, which is the maximum area the elimination makes easy to identify.

**Worked example 2: eliminating a variable in a rational concentration model.** A solution initially contains 40 grams of salt in 5 liters of water, and \(x\) liters of a brine containing 8 grams of salt per liter are added. The total volume is \(V = 5 + x\) and the total salt is \(S = 40 + 8x\). Eliminate \(x\) to express the concentration in terms of the total volume \(V\), and state the restrictions.

Step 1 — Write the relationships linking the variables. The relationships are

\[
V = 5 + x \qquad \text{and} \qquad S = 40 + 8x
\]

and the concentration is \(C = S/V\).

Step 2 — Solve the volume relationship for the variable to be eliminated. Solve \(V = 5 + x\) for \(x\):

\[
x = V - 5
\]

Step 3 — Substitute into the salt relationship. Replacing \(x\) with \(V - 5\) in \(S = 40 + 8x\) gives

\[
S = 40 + 8(V - 5) = 40 + 8V - 40 = 8V
\]

so the total salt becomes \(8V\) grams in terms of the total volume.

Step 4 — Substitute into the target equation. The concentration is therefore

\[
C(V) = \frac{S}{V} = \frac{8V}{V} = 8 \qquad \text{for } V \ne 0
\]

which is a constant 8 grams per liter, showing that the mixture is always at the same concentration as the added brine.

Step 5 — Record the restrictions inherited from the original relationships. The added volume must satisfy \(x \ge 0\), so \(V = 5 + x \ge 5\), and the denominator \(V\) must be nonzero, which is already satisfied since \(V \ge 5\). The restricted domain is

\[
V \ge 5
\]

and the elimination is valid only for these volumes, even though the simplified expression \(8\) appears to be defined for all \(V \ne 0\).

In both examples a constraint relationship was solved for one variable and substituted into the target equation, reducing the model to a single variable. The rectangle model eliminated the width to produce the area as a function of the length, with the positivity of both dimensions restricting the domain to \(0 < l < 20\), while the concentration model eliminated the added volume to express the concentration in terms of the total volume, with the nonnegative added volume and nonzero denominator restricting the domain to \(V \ge 5\). The restrictions inherited from the original relationships must always be carried through, since simplifying or cancelling can make the reduced expression look defined at values that were never admissible in the original model. When these steps are followed, variables are eliminated correctly and the resulting single-variable model respects the original constraints.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
