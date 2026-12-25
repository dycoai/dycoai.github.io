+++
title = "Simplifying an Expression"
description = ""
date = 2026-12-26T05:59:09-08:00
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
subjects = ["algebra","arithmetic"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Simplifying an expression means rewriting it in a shorter, cleaner form that is equivalent to the original wherever both are defined, using the distributive property, combining like terms, cancelling common factors, and applying the exponent rules—while keeping track of any values that made the original expression undefined—so the result is easier to read, evaluate, and use in later steps, and simplification never changes the value of the expression on its domain even though cancelling a common factor can remove a value from the original domain that must still be noted as a restriction, as shown through worked examples of a polynomial expression simplified by distributing and combining like terms into \( -2x^2 - x + 12 \) with no domain restrictions, and of a rational expression factored and cancelled into \( 1/(x - 3) \) with the original restrictions \( x \ne 3 \) and \( x \ne -3 \) retained.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Simplifying an expression means rewriting it in a shorter, cleaner form that is equivalent to the original wherever both are defined, using the distributive property, combining like terms, cancelling common factors, and applying the exponent rules. The procedure is to remove parentheses by distributing, combine like terms by adding or subtracting their coefficients, factor and cancel common factors in fractions, and apply the exponent rules to consolidate powers, while keeping track of any values that made the original expression undefined. The purpose is to obtain an equivalent expression that is easier to read, evaluate, and use in later steps, and simplification never changes the value of the expression on its domain, though cancelling a common factor can remove a value from the original domain that must still be noted as a restriction.

**Worked example 1: simplifying a polynomial expression by distributing and combining like terms.** Simplify

\[
4(x^2 - 2x + 3) - 2(3x^2 - x) + 5x
\]

Step 1 — Apply the distributive property to remove both sets of parentheses. Multiply 4 by each term in the first parentheses and \( -2 \) by each term in the second, watching the signs:

\[
4(x^2 - 2x + 3) = 4x^2 - 8x + 12
\]

and

\[
-2(3x^2 - x) = -6x^2 + 2x
\]

so the expression becomes

\[
4x^2 - 8x + 12 - 6x^2 + 2x + 5x
\]

Step 2 — Identify the like terms. The squared terms are \(4x^2\) and \( -6x^2 \), and the \(x\) terms are \( -8x \), \(2x\), and \(5x\), while 12 is a constant term.

Step 3 — Combine the squared terms:

\[
4x^2 - 6x^2 = -2x^2
\]

Step 4 — Combine the \(x\) terms:

\[
-8x + 2x + 5x = -x
\]

Step 5 — Write the simplified expression with the constant term:

\[
-2x^2 - x + 12
\]

The simplified expression is equivalent to the original for every real \(x\), and no domain restrictions arise because the original expression was a polynomial defined everywhere.

**Worked example 2: simplifying a rational expression while retaining the original domain restrictions.** Simplify

\[
\frac{x^2 - 9}{x^2 - 6x + 9} \cdot \frac{x - 3}{x + 3}
\]

Step 1 — Factor every numerator and denominator. The numerator \(x^2 - 9\) factors as \((x - 3)(x + 3)\), the denominator \(x^2 - 6x + 9\) factors as \((x - 3)^2\), and the second fraction has numerator \(x - 3\) and denominator \(x + 3\). The expression becomes

\[
\frac{(x - 3)(x + 3)}{(x - 3)^2} \cdot \frac{x - 3}{x + 3}
\]

Step 2 — Note the original domain restrictions. The original denominators are \(x^2 - 6x + 9 = (x - 3)^2\) and \(x + 3\), so \(x \ne 3\) and \(x \ne -3\) must be excluded from the domain.

Step 3 — Cancel common factors across the product. The factor \(x + 3\) cancels between the first numerator and the second denominator, and the factor \(x - 3\) cancels between the second numerator and one copy of \(x - 3\) in the first denominator, leaving

\[
\frac{1}{x - 3} \cdot \frac{1}{1} = \frac{1}{x - 3}
\]

Step 4 — Write the simplified expression together with the original restrictions:

\[
\frac{1}{x - 3} \qquad \text{for } x \ne 3 \text{ and } x \ne -3
\]

The simplified expression is equivalent to the original wherever the original was defined, but the restriction \(x \ne 3\) must be retained even though the factor cancelled, because the original expression was undefined at \(x = 3\), and \(x \ne -3\) must also be kept because the original denominator \(x + 3\) vanished there.

In both examples the expressions were rewritten in simpler equivalent forms. The polynomial expression was expanded and combined into \(-2x^2 - x + 12\), which is defined for all real numbers and equals the original everywhere. The rational expression was factored and cancelled into \(1/(x - 3)\), but the original restrictions \(x \ne 3\) and \(x \ne -3\) were retained because cancelling a common factor does not restore a value to the domain of the original expression. Simplification therefore produces an equivalent, cleaner form while preserving the original domain restrictions, and the simplified expression can be evaluated only where the original was defined. When these steps are followed, expressions are simplified accurately and their domain restrictions are respected.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
