+++
title = "Factoring Out the Greatest Common Factor"
description = ""
date = 2026-12-18T15:34:58-08:00
draft = false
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
Understand what a multivariate polynomial is—a polynomial involving more than one variable with nonnegative whole-number exponents and real coefficients—and explore this concept through examples that identify its variables, terms, and degree, while noting that expressions with variables in denominators, negative exponents, or variables under radicals are not multivariate polynomials.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A multivariate polynomial is a polynomial that involves more than one variable, with each term made of a coefficient multiplied by variables raised to nonnegative whole-number powers. Its general mathematical form is

\[
\sum_{i,j,\ldots} a_{ij\cdots} x^i y^j \cdots
\]

where \( x \), \( y \), and any additional variables appear with nonnegative whole-number exponents, the coefficients are real numbers, and only finitely many terms are present. The degree of a multivariate polynomial is the largest sum of exponents in any single term, and the polynomial is classified by the number of variables it contains, such as bivariate for two variables or trivariate for three. The same rules about nonnegative whole-number exponents apply, so variables in denominators, negative exponents, and variables under radicals are still excluded.

**Example 1: a bivariate polynomial.** The expression \( 3x^2 y + 4xy^2 - 5xy + 7 \) is a multivariate polynomial in the two variables \( x \) and \( y \). Each term has nonnegative whole-number exponents, and the degree of the polynomial is the largest exponent sum among its terms, which is

\[
\deg(3x^2 y) = 2 + 1 = 3 \qquad \text{and} \qquad \deg(4xy^2) = 1 + 2 = 3
\]

so the polynomial has degree 3, making it a bivariate cubic polynomial.

**Example 2: a trivariate polynomial and a non-example.** The expression \( 2x^2 yz + 5xy - z^3 + 6 \) is a multivariate polynomial in the three variables \( x \), \( y \), and \( z \). The degree is the largest exponent sum in any term, and the term \( 2x^2 yz \) has exponent sum

\[
2 + 1 + 1 = 4
\]

so the polynomial has degree 4. By contrast, the expression \( \frac{x}{y} + 3x \) is not a multivariate polynomial because the term \( \frac{x}{y} \) places the variable \( y \) in the denominator, violating the requirement that exponents be nonnegative whole numbers. Similarly, \( \sqrt{x} + y \) is not a multivariate polynomial because the variable \( x \) appears under a radical.

In both examples the multivariate polynomial consists of finitely many terms with real coefficients and nonnegative whole-number exponents on every variable, and its degree is the largest sum of exponents in any single term. A multivariate polynomial may involve two, three, or more variables, and the same variable may appear in several terms with different powers. Expressions with variables in denominators, negative exponents, or variables under radicals fall outside the multivariate polynomial family. When these features are checked, any expression involving several variables can be identified as a multivariate polynomial and its degree and variables read directly from its terms.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
