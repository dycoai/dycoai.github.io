+++
title = "Prescribed Zeros for a Polynomial"
description = ""
date = 2026-12-25T06:36:56-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what it means for a polynomial to have prescribed zeros—each prescribed zero \( r \) forces a factor \( (x - r) \) in the polynomial's factored form, with multiplicity \( m \) giving \( (x - r)^m \)—and how these required factors fix the polynomial only up to an unknown nonzero constant \( a \) and any additional factors, so prescribed zeros constrain the algebraic form without necessarily determining the polynomial uniquely, as shown through examples where the constant remains undetermined and where extra factors such as irreducible quadratics may be included without introducing new real zeros.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A polynomial having prescribed zeros means that the polynomial is required to equal zero at a specified list of input values, and each prescribed zero forces a corresponding linear factor to appear in the polynomial's factored form. If \(r\) is a prescribed zero, then \(x - r\) must divide the polynomial, so the polynomial contains a factor of \((x - r)\), and if the zero is prescribed with multiplicity \(m\), the factor \((x - r)^m\) appears instead. The product of all these required factors determines the polynomial up to a single unknown constant multiplier \(a\):

\[
f(x) = a(x - r_1)^{m_1}(x - r_2)^{m_2} \cdots (x - r_k)^{m_k}
\]

so prescribed zeros fix the factors and the degree's minimum, but they do not by themselves pin down the value of \(a\) or rule out additional factors, which is why the zeros constrain the form without necessarily determining the polynomial uniquely.

**Example 1: Prescribed zeros leaving the constant undetermined.** Suppose a polynomial is required to have zeros at \(x = 1\) and \(x = -3\), each with multiplicity \(1\). First, translate each zero into a factor: \(x = 1\) gives \(x - 1\), and \(x = -3\) gives \(x + 3\). Second, assemble the required factors with an unknown constant \(a\):

\[
f(x) = a(x - 1)(x + 3)
\]

Third, note that any nonzero value of \(a\) produces a polynomial with exactly these zeros, so the prescribed zeros alone do not determine the polynomial uniquely. Fourth, expand the product to see the family of possibilities:

\[
f(x) = a(x^2 + 2x - 3) = ax^2 + 2ax - 3a
\]

Choosing \(a = 1\) gives \(f(x) = x^2 + 2x - 3\), while choosing \(a = 5\) gives \(f(x) = 5x^2 + 10x - 15\); both have zeros at \(1\) and \(-3\), but they are different polynomials. A single additional condition, such as a known point or a specified leading coefficient, would fix \(a\) and determine the polynomial uniquely.

**Example 2: Prescribed zeros with multiplicity leaving higher-degree factors possible.** Suppose a polynomial is required to have a zero at \(x = 2\) of multiplicity \(2\) and a zero at \(x = 0\) of multiplicity \(1\). First, translate the multiplicities into factors: \(x = 2\) with multiplicity \(2\) gives \((x - 2)^2\), and \(x = 0\) with multiplicity \(1\) gives \(x\). Second, assemble the required factors with an unknown constant \(a\):

\[
g(x) = ax(x - 2)^2
\]

Third, note that this is only the minimum-degree polynomial satisfying the conditions; because no degree is specified, additional factors could be present as long as they introduce no new real zeros, for example a factor of \((x^2 + 1)\). Fourth, write the more general family:

\[
g(x) = ax(x - 2)^2(x^2 + 1)
\]

which still has exactly the prescribed real zeros, since \(x^2 + 1\) has no real zeros, but has degree \(5\) instead of \(3\). Fifth, expand the minimum-degree form to see its structure:

\[
g(x) = ax(x^2 - 4x + 4) = ax^3 - 4ax^2 + 4ax
\]

so even with the degree fixed at \(3\), the constant \(a\) remains free, and without a stated degree the form is constrained only by the required factors, not determined uniquely.

These examples show how prescribed zeros constrain without fully determining a polynomial. Each prescribed zero supplies a required factor, and its multiplicity supplies the exponent, so the factored form is fixed except for the constant \(a\) and any additional factors. The constant \(a\) can be any nonzero real number and does not change the zeros, so the zeros alone never determine the polynomial uniquely—one more condition, such as a known point, a leading coefficient, or a specified degree, is needed to pin it down. If the degree is specified and equals the total of the prescribed multiplicities, then no additional factors are possible and only \(a\) remains unknown; if the degree is larger or unspecified, extra factors with no real zeros, such as irreducible quadratics, may be included without violating the prescribed zeros. Finally, a prescribed zero with multiplicity \(m\) counts \(m\) times toward the degree, so the total multiplicity of the prescribed zeros sets the minimum possible degree and serves as a check that the constructed polynomial is consistent with the requirements.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
