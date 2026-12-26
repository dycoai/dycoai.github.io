+++
title = "Domains of Arithmetic Combinations of Functions"
description = ""
date = 2026-12-26T13:10:55-08:00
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
subjects = ["algebra","precalculus","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how the domain of an arithmetic combination of functions—such as \( f + g \), \( f - g \), \( fg \), or \( f/g \)—is determined by the domains of the constituent functions together with any extra restrictions imposed by the operation: for addition, subtraction, and multiplication the domain is the intersection of the individual domains, while for division the intersection is further restricted by excluding every input where the denominator is zero—as shown through worked examples of a sum involving a square root and a rational function, a quotient of two polynomials, and a product involving a square root and a polynomial.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The domain of an arithmetic combination of functions—such as \(f + g\), \(f - g\), \(fg\), or \(f/g\)—is determined by the domains of the constituent functions together with any extra restrictions introduced by the operation itself. For addition, subtraction, and multiplication, the domain is the intersection of the domains of the functions involved, meaning an input must be valid for both \(f\) and \(g\):

\[
\text{dom}(f + g) = \text{dom}(f) \cap \text{dom}(g)
\]

\[
\text{dom}(fg) = \text{dom}(f) \cap \text{dom}(g)
\]

For division, the domain is the intersection of the two domains with the additional requirement that the denominator not be zero:

\[
\text{dom}\!\left(\frac{f}{g}\right) = \text{dom}(f) \cap \text{dom}(g) \cap \{x : g(x) \neq 0\}
\]

The intersection rule applies because both functions must be evaluated at the input before the operation can be carried out, and the extra restriction for division applies because a zero denominator makes the quotient undefined even when both functions are individually defined.

**Example 1: A sum of two functions.** Let

\[
f(x) = \sqrt{x - 1}, \qquad g(x) = \frac{1}{x - 4}
\]

First, determine the domain of \(f\). The expression under the square root must be nonnegative:

\[
x - 1 \ge 0 \ \Rightarrow \ x \ge 1
\]

so \(\text{dom}(f) = [1, \infty)\). Second, determine the domain of \(g\). The denominator cannot be zero:

\[
x - 4 \neq 0 \ \Rightarrow \ x \neq 4
\]

so \(\text{dom}(g) = (-\infty, 4) \cup (4, \infty)\). Third, for the sum \(f + g\), take the intersection of the two domains:

\[
\text{dom}(f + g) = [1, \infty) \cap \big((-\infty, 4) \cup (4, \infty)\big)
\]

Fourth, simplify the intersection. The interval \([1, \infty)\) already excludes all numbers below \(1\), and the exclusion of \(4\) removes that single point:

\[
\text{dom}(f + g) = [1, 4) \cup (4, \infty)
\]

The value \(x = 4\) is excluded even though \(f(4)\) is defined, because \(g(4)\) is not, so the sum cannot be formed there.

**Example 2: A quotient of two functions.** Let

\[
f(x) = x^2, \qquad g(x) = x^2 - 9
\]

First, determine the domain of \(f\). Since \(x^2\) is defined for every real number,

\[
\text{dom}(f) = (-\infty, \infty)
\]

Second, determine the domain of \(g\). The expression \(x^2 - 9\) is a polynomial, so it is also defined for every real number:

\[
\text{dom}(g) = (-\infty, \infty)
\]

Third, for the quotient \(f/g\), take the intersection of the two domains and then exclude the values where the denominator \(g(x)\) is zero. The intersection is all real numbers, so the only additional restriction comes from the denominator:

\[
x^2 - 9 = 0 \ \Rightarrow \ (x - 3)(x + 3) = 0 \ \Rightarrow \ x = 3 \ \text{or} \ x = -3
\]

Fourth, remove those two values from the domain:

\[
\text{dom}\!\left(\frac{f}{g}\right) = (-\infty, -3) \cup (-3, 3) \cup (3, \infty)
\]

The quotient simplifies to \(\frac{x^2}{x^2 - 9}\), which is a rational function whose domain is indeed all real numbers except \(x = \pm 3\), confirming the result.

**Example 3: A product with a square root and a polynomial.** Let

\[
f(x) = \sqrt{2x + 6}, \qquad g(x) = x - 5
\]

First, find the domain of \(f\). The expression under the root must be nonnegative:

\[
2x + 6 \ge 0 \ \Rightarrow \ 2x \ge -6 \ \Rightarrow \ x \ge -3
\]

so \(\text{dom}(f) = [-3, \infty)\). Second, find the domain of \(g\). The polynomial \(x - 5\) is defined for all real numbers, so \(\text{dom}(g) = (-\infty, \infty)\). Third, for the product \(fg\), take the intersection:

\[
\text{dom}(fg) = [-3, \infty) \cap (-\infty, \infty) = [-3, \infty)
\]

Fourth, confirm that multiplication introduces no new restriction, since neither factor has a denominator or a logarithm, so the domain is simply the more restrictive of the two original domains.

These examples show how the domain of an arithmetic combination is built. The intersection rule applies to addition, subtraction, and multiplication because both functions must be evaluated at the input, so any input outside either domain is excluded immediately. Division adds the requirement that the denominator be nonzero, which may exclude points that lie in both original domains, as with \(x = 4\) in Example 1 and \(x = \pm 3\) in Example 2. The restrictions must be applied to the original functions before simplification, since canceling a common factor can hide an excluded value—for instance, simplifying \(\frac{x^2 - 4}{x - 2}\) to \(x + 2\) would suggest a domain of all reals, but the original quotient excludes \(x = 2\). Finally, when more than two functions are combined, the intersection is taken over all the domains at once and any denominator restrictions are collected, so the resulting domain is the set of inputs valid for every function and every operation in the expression.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
