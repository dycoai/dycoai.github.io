+++
title = "Complex Conjugate Theorem"
description = ""
date = 2026-12-13T07:58:58-08:00
draft = false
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
State the complex conjugate theorem, illustrate with five examples, and state the conditions under which it applies.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The Complex Conjugate Theorem states that if a polynomial has real coefficients and a non-real complex number \(a + bi\) is a zero, then its complex conjugate \(a - bi\) must also be a zero. In other words, non-real zeros of polynomials with real coefficients always come in mirror-image pairs, one with a plus sign on the imaginary part and one with a minus sign. This means a polynomial with real coefficients can never have exactly one non-real zero—if one appears, its partner is guaranteed, which is why non-real zeros are counted in pairs when checking against the degree.

**Example 1: A quadratic with a complex pair.** Consider \(f(x) = x^2 + 1\). The zeros are \(x = i\) and \(x = -i\), which are conjugates of each other since \(i\) has real part \(0\) and imaginary part \(1\). Here the variable \(x\) takes two non-real values that mirror each other, and the polynomial has real coefficients throughout.

**Example 2: A quadratic built from a known zero.** Suppose a quadratic with real coefficients has \(x = 2 + 3i\) as a zero. The theorem guarantees that \(x = 2 - 3i\) is also a zero, so the polynomial must contain the factors

\[
(x - (2 + 3i))(x - (2 - 3i))
\]

Multiplying these out gives

\[
(x - 2)^2 + 9 = x^2 - 4x + 13
\]

which has real coefficients, confirming the pair is consistent. The variable \(x\) has two zeros, \(2 + 3i\) and \(2 - 3i\), with the same real part \(2\) and opposite imaginary parts.

**Example 3: A quartic with two complex pairs.** Consider \(f(x) = x^4 - 1\). Factoring gives zeros \(x = 1\), \(x = -1\), \(x = i\), and \(x = -i\). The non-real zeros \(i\) and \(-i\) form a conjugate pair, while the real zeros \(1\) and \(-1\) are their own conjugates since they have no imaginary part. Here \(x\) takes four values, and the non-real ones appear in a matched pair.

**Example 4: A cubic with one real and one complex pair.** Consider \(f(x) = x^3 + x\). Factoring gives \(x(x^2 + 1) = 0\), so the zeros are \(x = 0\), \(x = i\), and \(x = -i\). The real zero \(0\) stands alone, while the non-real zeros form a conjugate pair. The variable \(x\) has three values total, with the complex ones appearing in a pair as the theorem requires.

**Example 5: Building a cubic from a real zero and a complex pair.** Suppose a cubic with real coefficients has zeros \(x = 1\) and \(x = 2 + i\). The theorem requires \(x = 2 - i\) as well, so the polynomial is

\[
(x - 1)(x - (2 + i))(x - (2 - i))
\]

Multiplying the complex pair first gives

\[
(x - 2)^2 + 1 = x^2 - 4x + 5
\]

and multiplying by \(x - 1\) gives

\[
x^3 - 5x^2 + 9x - 5
\]

which has real coefficients. The variable \(x\) has one real zero \(1\) and one complex pair \(2 \pm i\), and the total of three zeros matches the cubic's degree.

The theorem applies only when the polynomial has real coefficients, since a polynomial with complex coefficients can have a non-real zero without its conjugate also being a zero. It requires the non-real zero to be written in the standard form \(a + bi\) with \(b \neq 0\), so that its conjugate \(a - bi\) is a genuinely different number; a real zero is its own conjugate and does not generate a new zero. The theorem guarantees the partner zero but does not supply it directly—the conjugate must be identified by flipping the sign of the imaginary part—and it accounts for multiplicity, so if \(a + bi\) is a zero of multiplicity \(m\), then \(a - bi\) is also a zero of multiplicity \(m\). Because non-real zeros come in pairs, a polynomial with real coefficients and odd degree must have at least one real zero, which is a useful check when counting zeros against the degree. Finally, the theorem is a statement about zeros and factors, not about the coefficients themselves, though it explains why polynomials with real coefficients can factor completely into real linear factors and real irreducible quadratics.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
