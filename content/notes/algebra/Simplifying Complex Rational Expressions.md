+++
title = "Simplifying Complex Rational Expressions"
description = ""
date = 2026-12-18T16:32:14-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to simplify a complex rational expression—a fraction containing inner fractions—into a single ordinary rational expression, and explore this procedure through worked examples that show how to find the common denominator of the inner fractions, multiply the numerator and denominator by it to clear them, simplify each part, and record every value excluded from the domain.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Simplifying a complex rational expression means rewriting a fraction that contains one or more fractions inside its numerator or denominator as a single fraction with no fraction inside another. The procedure can be done in two ways: combine the inner fractions first and then divide the two resulting fractions, or multiply the entire numerator and denominator by the least common denominator of all the inner fractions to clear them in one step. The purpose is to produce an equivalent expression in ordinary rational form that is easier to evaluate and manipulate, while recording every value that makes any inner or outer denominator zero so the simplified form is not used where the original was undefined.

**Worked example 1: simplify \( \frac{\frac{1}{x} + \frac{1}{3}}{\frac{1}{x} - \frac{1}{3}} \).**

Step 1 — Identify the inner denominators. The inner fractions have denominators \( x \) and \( 3 \), so the least common denominator of the inner fractions is \( 3x \).

Step 2 — Multiply numerator and denominator by the common denominator. Multiplying both the top and the bottom by \( 3x \) clears the inner fractions:

\[
\frac{\left(\frac{1}{x} + \frac{1}{3}\right) \cdot 3x}{\left(\frac{1}{x} - \frac{1}{3}\right) \cdot 3x}
\]

Step 3 — Distribute inside the numerator. Multiplying each term by \( 3x \) gives

\[
\frac{1}{x} \cdot 3x = 3 \qquad \text{and} \qquad \frac{1}{3} \cdot 3x = x
\]

so the numerator becomes \( 3 + x \).

Step 4 — Distribute inside the denominator. Multiplying each term by \( 3x \) gives

\[
\frac{1}{x} \cdot 3x = 3 \qquad \text{and} \qquad \frac{1}{3} \cdot 3x = x
\]

so the denominator becomes \( 3 - x \).

Step 5 — Write the simplified expression. The complex fraction becomes

\[
\frac{3 + x}{3 - x}
\]

Step 6 — Note the excluded values. The original expression was undefined at \( x = 0 \) and at \( x = 3 \), and the simplified denominator is zero at \( x = 3 \), so the simplified form is valid for

\[
\frac{x + 3}{3 - x} \qquad \text{for} \quad x \neq 0 \text{ and } x \neq 3
\]

**Worked example 2: simplify \( \frac{\frac{2}{x + 1} - \frac{1}{x - 1}}{\frac{3}{x + 1} + \frac{2}{x - 1}} \).**

Step 1 — Identify the inner denominators. The inner denominators are \( x + 1 \) and \( x - 1 \), so the least common denominator of the inner fractions is \( (x + 1)(x - 1) \).

Step 2 — Multiply numerator and denominator by the common denominator:

\[
\frac{\left(\frac{2}{x + 1} - \frac{1}{x - 1}\right)(x + 1)(x - 1)}{\left(\frac{3}{x + 1} + \frac{2}{x - 1}\right)(x + 1)(x - 1)}
\]

Step 3 — Simplify the numerator. Multiply each inner fraction by the common denominator:

\[
\frac{2}{x + 1} \cdot (x + 1)(x - 1) = 2(x - 1)
\]

and

\[
\frac{1}{x - 1} \cdot (x + 1)(x - 1) = (x + 1)
\]

so the numerator becomes

\[
2(x - 1) - (x + 1) = 2x - 2 - x - 1 = x - 3
\]

Step 4 — Simplify the denominator. Multiply each inner fraction by the common denominator:

\[
\frac{3}{x + 1} \cdot (x + 1)(x - 1) = 3(x - 1)
\]

and

\[
\frac{2}{x - 1} \cdot (x + 1)(x - 1) = 2(x + 1)
\]

so the denominator becomes

\[
3(x - 1) + 2(x + 1) = 3x - 3 + 2x + 2 = 5x - 1
\]

Step 5 — Write the simplified expression. The complex fraction becomes

\[
\frac{x - 3}{5x - 1}
\]

Step 6 — Note the excluded values. The original expression was undefined at \( x = -1 \) and \( x = 1 \), and the simplified denominator is zero at \( x = \frac{1}{5} \), so the simplified form is valid for

\[
\frac{x - 3}{5x - 1} \qquad \text{for} \quad x \neq -1, \ x \neq 1, \ \text{and} \ x \neq \frac{1}{5}
\]

In both examples the procedure is the same: find the least common denominator of all the inner fractions, multiply the entire numerator and denominator by it to clear the inner fractions, simplify each part, and write the result as a single rational expression. The excluded values come from every inner and outer denominator in the original expression and must be stated alongside the simplified form, since cancelling never restores them. The alternative approach of combining the inner fractions first and then dividing by the reciprocal gives the same result. When these steps are followed, complex rational expressions are simplified correctly and their domains are described accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
