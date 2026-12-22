+++
title = "Solving Equations in Quadratic Form"
description = ""
date = 2026-12-21T07:44:37-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to solve an equation in quadratic form by substituting a new variable \( u \) for the repeated expression so the equation becomes a standard quadratic, solving for \( u \), and then back-substituting to find and verify all solutions in the original variable, as shown through worked examples that handle repeated powers and fractional expressions.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving an equation in quadratic form means solving an equation that is not obviously quadratic in the given variable but becomes quadratic when a repeated expression is replaced by a single new variable. The procedure is to identify the repeated expression \(u\), substitute \(u\) for it so the equation takes the standard quadratic form \(au^2 + bu + c = 0\), solve that quadratic for \(u\) by factoring or the quadratic formula, and then perform back-substitution by replacing \(u\) with the original expression to solve for the original variable. The roles of substitution and back-substitution are essential: substitution simplifies the structure so the quadratic methods apply, and back-substitution recovers solutions in the original variable, after which every candidate must be checked in the original equation.

**Worked example 1: an equation quadratic in \(x^2\).** Solve

\[
x^4 - 5x^2 + 4 = 0
\]

Step 1 — Identify the repeated expression and substitute. The expression \(x^2\) repeats, so let \(u = x^2\). Substituting gives the quadratic equation

\[
u^2 - 5u + 4 = 0
\]

Step 2 — Factor the quadratic in \(u\). Find two numbers that multiply to 4 and add to \( -5 \), namely \( -1 \) and \( -4 \), giving

\[
(u - 1)(u - 4) = 0
\]

Step 3 — Solve for \(u\). Setting each factor to zero gives \(u = 1\) or \(u = 4\).

Step 4 — Back-substitute \(u = x^2\) and solve for \(x\). For \(u = 1\), the equation is \(x^2 = 1\), giving \(x = 1\) or \(x = -1\). For \(u = 4\), the equation is \(x^2 = 4\), giving \(x = 2\) or \(x = -2\). So the candidates are

\[
x = 1, \ x = -1, \ x = 2, \ x = -2
\]

Step 5 — Check each candidate in the original equation. Substituting \(x = 1\) gives \(1 - 5 + 4 = 0\), substituting \(x = -1\) gives \(1 - 5 + 4 = 0\), substituting \(x = 2\) gives \(16 - 20 + 4 = 0\), and substituting \(x = -2\) gives \(16 - 20 + 4 = 0\), so all four candidates satisfy the original equation and the solution set is

\[
\{-2, -1, 1, 2\}
\]

**Worked example 2: an equation quadratic in a fractional expression.** Solve

\[
\left(x + \frac{1}{x}\right)^2 - 5\left(x + \frac{1}{x}\right) + 6 = 0
\]

Step 1 — Identify the repeated expression and substitute. The expression \(x + 1/x\) repeats, so let \(u = x + 1/x\). Substituting gives the quadratic equation

\[
u^2 - 5u + 6 = 0
\]

Step 2 — Factor the quadratic in \(u\). Find two numbers that multiply to 6 and add to \( -5 \), namely \( -2 \) and \( -3 \), giving

\[
(u - 2)(u - 3) = 0
\]

Step 3 — Solve for \(u\). Setting each factor to zero gives \(u = 2\) or \(u = 3\).

Step 4 — Back-substitute each value of \(u\) and solve for \(x\). For \(u = 2\), the equation is \(x + 1/x = 2\), and multiplying by \(x\) (with \(x \ne 0\)) gives \(x^2 - 2x + 1 = 0\), which factors as \((x - 1)^2 = 0\), so \(x = 1\). For \(u = 3\), the equation is \(x + 1/x = 3\), and multiplying by \(x\) gives \(x^2 - 3x + 1 = 0\), which the quadratic formula solves as

\[
x = \frac{3 \pm \sqrt{9 - 4}}{2} = \frac{3 \pm \sqrt{5}}{2}
\]

so the candidates are \(x = 1\), \(x = \frac{3 + \sqrt{5}}{2}\), and \(x = \frac{3 - \sqrt{5}}{2}\).

Step 5 — Check each candidate against the original domain and equation. None of the candidates is zero, so none is excluded by the denominator \(x\), and substituting each value confirms that \(x + 1/x\) equals 2 or 3 as required, so all three satisfy the original equation. The solution set is

\[
\left\{1, \ \frac{3 - \sqrt{5}}{2}, \ \frac{3 + \sqrt{5}}{2}\right\}
\]

In both examples the repeated expression is replaced by a new variable \(u\) to produce a standard quadratic equation, which is solved by factoring or the quadratic formula. Back-substitution then replaces \(u\) with the original expression and solves for the original variable, which may produce several candidates for each value of \(u\). Every candidate is checked in the original equation and against the original domain, since back-substitution can introduce values that do not satisfy the original statement or that make a denominator zero. When these steps are followed, equations in quadratic form are solved accurately and all solutions in the original variable are verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
