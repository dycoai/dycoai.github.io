+++
title = "Expressing a Quantity as a Rational Function"
description = ""
date = 2026-12-25T07:42:11-08:00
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
subjects = ["algebra","precalculus","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Expressing a quantity as a rational function means writing it as one polynomial divided by another, built from the given relationships in a single variable—assigning a variable to the changing quantity, expressing each part of the situation as a polynomial in that variable, forming the quotient by dividing one expression by the other, simplifying while recording any values that make the denominator zero, and carrying the domain restrictions from the original denominators and the physical meaning of the quantity, as shown through examples of average cost expressed as \( A(x) = (300 + 12x)/x \) with domain \( x > 0 \) and concentration expressed as \( C(x) = (1 + 0.4x)/(8 + x) \) with domain \( x \ge 0 \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Expressing a quantity as a rational function means writing that quantity as one polynomial divided by another, using the given relationships to build the numerator and denominator from the same variable. The procedure is to assign a variable to the changing quantity, express each part of the situation as a polynomial in that variable, form the quotient by dividing one expression by the other, and then simplify while recording any values that make the denominator zero. The domain restrictions come from the original denominators and from the physical meaning of the quantity—such as a length or time that cannot be negative—and they must be carried alongside the simplified expression.

**Example 1: Average cost as a rational function.** A workshop has a fixed daily cost of \$300 plus \$12 of materials for each unit produced, and the goal is to express the average cost per unit as a rational function of the number of units. First, assign a variable to the changing quantity; let \(x\) represent the number of units produced. Second, write the total cost \(C\) as a polynomial in \(x\), with the fixed cost as the constant term and the per-unit cost as the linear term:

\[
C(x) = 300 + 12x
\]

Third, write the average cost \(A\) as total cost divided by the number of units:

\[
A(x) = \frac{300 + 12x}{x}
\]

Fourth, split the fraction into its two terms to see the structure more clearly:

\[
A(x) = \frac{300}{x} + 12
\]

Fifth, identify the domain restriction: the denominator \(x\) cannot be zero, and since units produced cannot be negative, the meaningful domain is \(x > 0\). Sixth, check the behavior at a value, say \(x = 60\): the average cost is

\[
A(60) = \frac{300 + 12(60)}{60} = \frac{1020}{60} = 17
\]

so each unit costs \$17 when 60 are made, and the expression approaches \$12 for very large \(x\) without ever dropping below it.

**Example 2: Concentration as a rational function.** A tank holds 8 liters of water with 1 kilogram of salt dissolved in it, and brine containing 0.4 kilograms of salt per liter is added at a steady rate. The goal is to express the concentration of salt as a rational function of the liters added. First, assign a variable; let \(x\) represent the liters of brine added. Second, express the total amount of salt as a polynomial in \(x\), starting with the initial kilogram and adding \(0.4x\) kilograms from the brine:

\[
\text{salt} = 1 + 0.4x
\]

Third, express the total volume as a polynomial in \(x\), starting with the initial 8 liters and adding \(x\) liters:

\[
\text{volume} = 8 + x
\]

Fourth, form the concentration \(C\) as salt divided by volume:

\[
C(x) = \frac{1 + 0.4x}{8 + x}
\]

Fifth, identify the domain restrictions: the denominator \(8 + x\) must not be zero, so \(x \neq -8\), and since added volume cannot be negative, the meaningful domain is \(x \ge 0\). Sixth, check a value, say \(x = 12\): the concentration is

\[
C(12) = \frac{1 + 0.4(12)}{8 + 12} = \frac{1 + 4.8}{20} = \frac{5.8}{20} = 0.29
\]

so the concentration is 0.29 kilograms per liter after adding 12 liters, and for very large \(x\) the expression approaches \(0.4\), the concentration of the incoming brine, without exceeding it.

These examples show how a quantity becomes a rational function. Each part of the situation is written as a polynomial in the chosen variable, and the quantity is formed by dividing one polynomial by the other, which produces the rational form. The original denominators determine the excluded values, and the physical context supplies additional restrictions such as positivity, so the domain should be stated along with the expression rather than left implicit. Simplifying the quotient can make the long-run behavior easier to read—as in the average-cost example, where splitting the fraction reveals the horizontal asymptote of \$12—but simplification can also hide excluded values, so the restrictions should be recorded from the unsimplified form before canceling. Finally, checking the expression at a convenient value confirms that the numerator and denominator were built from the right relationships, and the behavior at a large value confirms that the long-run interpretation makes sense in the original context.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
