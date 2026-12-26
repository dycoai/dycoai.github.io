+++
title = "Isomorphism"
description = ""
date = 2026-12-26T10:01:14-08:00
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
subjects = ["abstract-algebra","group-theory","linear-algebra","graph-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what an isomorphism between two algebraic structures of the same type is—a bijective homomorphism, meaning a function that is both one-to-one and onto and that preserves the relevant operations, so that for groups \(\phi(a * b) = \phi(a) \cdot \phi(b)\) and for rings both addition and multiplication are preserved, with the defining characteristic being that the bijection together with structure preservation makes the two structures structurally identical and ensures the inverse is also a homomorphism, so the structure is preserved in both directions—and explore this through examples of the isomorphism \(\phi(n) = i^n\) from \((\mathbb{Z}_4, + \bmod 4)\) to the fourth roots of unity, and of the map \(n \mapsto 2n\), which is a homomorphism but not onto, and the map \(x \mapsto x^3\), which is a bijection but fails to preserve addition, showing that both bijectivity and operation preservation are essential.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An isomorphism between two algebraic structures of the same type is a bijective homomorphism, meaning a function that is both one-to-one and onto and that preserves the relevant operations of the structures. For two groups \((G, *)\) and \((H, \cdot)\), an isomorphism is a bijection \(\phi: G \to H\) satisfying

\[
\phi(a * b) = \phi(a) \cdot \phi(b)
\]

for all \(a\) and \(b\) in \(G\), and for two rings \((R, +, \cdot)\) and \((S, +, \cdot)\) the bijection must preserve both operations, so

\[
\phi(a + b) = \phi(a) + \phi(b) \qquad \text{and} \qquad \phi(a \cdot b) = \phi(a) \cdot \phi(b)
\]

for all \(a\) and \(b\) in \(R\). The defining characteristic is that the bijection and the operation-preserving condition together make the two structures structurally identical: every element and operation in one has a unique matching element and operation in the other, and because \(\phi\) is a bijection its inverse \(\phi^{-1}\) is also a homomorphism, so the structure is preserved in both directions and the two structures are called isomorphic.

**Example 1: an isomorphism between the integers modulo 4 under addition and the fourth roots of unity under multiplication.** Let \(G = (\mathbb{Z}_4, + \bmod 4)\) with elements \(0, 1, 2, 3\), and let \(H = (\{1, i, -1, -i\}, \cdot)\) be the set of fourth roots of unity under ordinary multiplication. Define \(\phi: G \to H\) by

\[
\phi(n) = i^n
\]

so \(\phi(0) = 1\), \(\phi(1) = i\), \(\phi(2) = -1\), and \(\phi(3) = -i\).

Step 1 — Check bijectivity. The four values \(1, i, -1, -i\) are all distinct, so \(\phi\) is one-to-one, and every element of \(H\) is hit by exactly one element of \(G\), so \(\phi\) is onto; hence \(\phi\) is a bijection between the two four-element sets.

Step 2 — Check the operation-preserving condition. For any \(m\) and \(n\) in \(\mathbb{Z}_4\),

\[
\phi(m + n \bmod 4) = i^{m + n \bmod 4} = i^{m + n} = i^m \cdot i^n = \phi(m) \cdot \phi(n)
\]

because \(i^4 = 1\) makes the exponent reduce modulo 4, so the map carries addition modulo 4 to multiplication of the roots of unity. For example, \(\phi(2 + 3 \bmod 4) = \phi(1) = i\), while \(\phi(2) \cdot \phi(3) = (-1)(-i) = i\), confirming the condition.

Step 3 — Conclude and note the inverse. Since \(\phi\) is a bijection and preserves the operation, it is an isomorphism, and its inverse \(\phi^{-1}\) sends \(1 \mapsto 0\), \(i \mapsto 1\), \(-1 \mapsto 2\), and \(-i \mapsto 3\) and is also operation-preserving, so the two groups are isomorphic and have the same structure.

**Example 2: a map that is a homomorphism but not an isomorphism, and a bijective homomorphism that is an isomorphism.** Consider the map \(\psi: \mathbb{Z} \to \mathbb{Z}\) defined by \(\psi(n) = 2n\) on the additive groups \((\mathbb{Z}, +)\), and consider the map \(\theta: \mathbb{R} \to \mathbb{R}\) defined by \(\theta(x) = x^3\) on the additive groups \((\mathbb{R}, +)\).

Step 1 — Check whether \(\psi\) is a homomorphism. For any integers \(a\) and \(b\),

\[
\psi(a + b) = 2(a + b) = 2a + 2b = \psi(a) + \psi(b)
\]

so \(\psi\) preserves addition and is a homomorphism.

Step 2 — Check whether \(\psi\) is bijective. The map \(\psi(n) = 2n\) is one-to-one because \(2a = 2b\) implies \(a = b\), but it is not onto because odd integers such as 1 are not of the form \(2n\) for any integer \(n\). Therefore \(\psi\) is not a bijection and is not an isomorphism, even though it is a homomorphism.

Step 3 — Check whether \(\theta(x) = x^3\) is a bijection. The map \(\theta\) is one-to-one because \(a^3 = b^3\) implies \(a = b\) for real numbers, and it is onto because every real number \(y\) has the real cube root \(y^{1/3}\) with \(\theta(y^{1/3}) = y\); hence \(\theta\) is a bijection.

Step 4 — Check whether \(\theta\) preserves addition. For real numbers \(a\) and \(b\),

\[
\theta(a + b) = (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
\]

while

\[
\theta(a) + \theta(b) = a^3 + b^3
\]

and the two are not equal in general, since \((a + b)^3 \ne a^3 + b^3\) when \(a\) and \(b\) are both nonzero, for example \((1 + 1)^3 = 8\) while \(1^3 + 1^3 = 2\). Therefore \(\theta\) is a bijection but not a homomorphism for addition, so it is not an isomorphism, showing that bijectivity alone is not enough and the operation-preserving condition must also hold.

In both examples the isomorphism required both bijectivity and preservation of the relevant operation. The map \(\phi(n) = i^n\) from \(\mathbb{Z}_4\) to the fourth roots of unity was a bijection and satisfied \(\phi(m + n) = \phi(m)\phi(n)\), so it was an isomorphism and its inverse was also operation-preserving. By contrast, \(\psi(n) = 2n\) was a homomorphism but not onto and therefore not an isomorphism, while \(\theta(x) = x^3\) was a bijection but failed to preserve addition and therefore was not an isomorphism, showing that both conditions are essential. When bijectivity and the operation-preserving equations are verified, a map is identified as an isomorphism and the two structures are shown to have the same algebraic form.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
