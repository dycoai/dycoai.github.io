+++
title = "Concentration Models Using Rational Functions"
description = ""
date = 2026-12-24T06:47:33-08:00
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
Understand how a concentration model is expressed as a rational function, \( C(x) = P(x)/Q(x) \), where the numerator tracks the amount of a substance and the denominator tracks the total quantity of the mixture, and how this ratio gives a meaningful concentration where the mixture is uniform and the denominator is positive—as shown through worked examples of a fixed amount of solute diluted as volume changes and of mixing two solutions, with the results interpreted in context and the long-run behavior explained by the horizontal asymptote.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A concentration model using a rational function expresses the concentration of a substance as the amount of that substance divided by the total quantity of the mixture, giving the general form

\[
C(x) = \frac{P(x)}{Q(x)}
\]

where the numerator \(P(x)\) represents the amount of the substance and the denominator \(Q(x)\) represents the total volume, mass, or mixture size, with both being polynomials in the changing quantity \(x\). The ratio measures how much of the substance is present per unit of the total, such as grams per liter or percent by volume, and it is a rational function because the total quantity often changes with \(x\) while the substance amount may change or stay fixed. The model applies where the mixture is uniform and the denominator is positive, so the concentration is a meaningful physical quantity.

**Worked example 1: dilution of a fixed amount of solute as volume changes.** A solution contains 40 grams of salt dissolved in water, and additional water is added so the total volume becomes \(v\) liters. Construct a concentration model and find the concentration when the volume is 8 liters and when it is 20 liters.

Step 1 — Identify the numerator and denominator. The amount of salt stays fixed at 40 grams, so the numerator is the constant 40, and the total volume is \(v\) liters, so the denominator is \(v\).

Step 2 — Write the concentration model:

\[
C(v) = \frac{40}{v}
\]

where \(C(v)\) is the concentration in grams per liter and \(v > 0\) because volume must be positive.

Step 3 — Apply the model at 8 liters. Substituting \(v = 8\) gives

\[
C(8) = \frac{40}{8} = 5
\]

so the concentration is 5 grams per liter when the volume is 8 liters.

Step 4 — Apply the model at 20 liters. Substituting \(v = 20\) gives

\[
C(20) = \frac{40}{20} = 2
\]

so the concentration is 2 grams per liter when the volume is 20 liters.

Step 5 — Interpret the results. Increasing the volume from 8 liters to 20 liters dilutes the same 40 grams of salt, so the concentration falls from 5 grams per liter to 2 grams per liter. As \(v\) grows large the concentration approaches 0, corresponding to a horizontal asymptote, while as \(v\) approaches 0 the concentration grows without bound, corresponding to a vertical asymptote at \(v = 0\), but the physical model requires \(v > 0\) so only positive volumes are interpreted.

**Worked example 2: mixing two solutions to reach a target concentration.** A tank initially holds 10 liters of a solution containing 2 grams of salt per liter, so it contains 20 grams of salt. A brine containing 5 grams of salt per liter is added at \(x\) liters. Construct a model for the concentration after \(x\) liters are added and find the concentration when 5 liters are added.

Step 1 — Determine the amount of salt in the initial solution. Multiply the concentration by the volume:

\[
2 \cdot 10 = 20 \text{ grams}
\]

so the initial amount is 20 grams of salt in 10 liters.

Step 2 — Determine the amount of salt in the added brine. Adding \(x\) liters at 5 grams per liter adds \(5x\) grams of salt and \(x\) liters of volume.

Step 3 — Write the total amount of salt and total volume. The total salt is

\[
20 + 5x \text{ grams}
\]

and the total volume is

\[
10 + x \text{ liters}
\]

Step 4 — Write the concentration model as a ratio of polynomials:

\[
C(x) = \frac{20 + 5x}{10 + x}
\]

where \(C(x)\) is the concentration in grams per liter and \(x \ge 0\) because the added volume cannot be negative.

Step 5 — Apply the model when 5 liters are added. Substituting \(x = 5\) gives

\[
C(5) = \frac{20 + 5(5)}{10 + 5} = \frac{20 + 25}{15} = \frac{45}{15} = 3
\]

so the concentration is 3 grams per liter after 5 liters of brine are added.

Step 6 — Interpret the result and the long-run behavior. The concentration rises from the initial 2 grams per liter to 3 grams per liter after adding 5 liters of the stronger brine, moving toward the added brine's concentration of 5 grams per liter. As \(x\) grows large, the ratio approaches the leading-coefficient ratio \(5/1 = 5\), so the concentration approaches 5 grams per liter as a horizontal asymptote, which makes sense because adding a large volume of 5-grams-per-liter brine dominates the mixture. The denominator \(10 + x\) is positive for all \(x \ge 0\), so no vertical asymptote occurs in the physical domain.

In both examples the concentration model is a rational function whose numerator tracks the amount of substance and whose denominator tracks the total quantity of the mixture, and the ratio gives the concentration in appropriate units. The horizontal asymptote describes the long-run concentration as the changing quantity grows large, while any vertical asymptote marks a value where the total quantity would be zero and is excluded from the physical domain. The models apply when the mixture is uniform and the total quantity is positive, and the results are interpreted in context as concentrations that rise or fall as the added quantity changes. When these steps are followed, concentration models are constructed and applied accurately, and the results are interpreted meaningfully in their physical contexts.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
