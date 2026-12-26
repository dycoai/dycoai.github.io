+++
title = "Homomorphism"
description = ""
date = 2026-12-26T09:58:55-08:00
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
subjects = ["abstract-algebra","group-theory","linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what a homomorphism between algebraic structures of the same type is—a function that preserves the operations of the structures, so that applying an operation in the source and then mapping the result gives the same element as mapping each element first and then applying the corresponding operation in the target—written for groups as \(\phi(a * b) = \phi(a) \cdot \phi(b)\) and for rings as preserving both addition and multiplication, with the structure type determining which operations must be preserved—and explore this through examples of the reduction-modulo-5 map from \((\mathbb{Z}, +)\) to \((\mathbb{Z}_5, + \bmod 5)\), which preserves addition and multiplication, and the map \(n \mapsto 3n\) on \((\mathbb{Z}, +)\), which preserves addition, is not surjective, and fails to preserve multiplication.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A homomorphism between two algebraic structures of the same type is a function that preserves the operations of the structures, meaning it maps the result of an operation on elements of the first structure to the result of the same operation on their images in the second. For two groups \((G, *)\) and \((H, \cdot)\), a homomorphism is a function \(\phi: G \to H\) satisfying

\[
\phi(a * b) = \phi(a) \cdot \phi(b)
\]

for all \(a\) and \(b\) in \(G\), so applying the operation in \(G\) and then mapping the result gives the same element as mapping each element first and then applying the operation in \(H\). For two rings \((R, +, \cdot)\) and \((S, +, \cdot)\), a homomorphism \(\phi: R \to S\) must preserve both operations, so

\[
\phi(a + b) = \phi(a) + \phi(b) \qquad \text{and} \qquad \phi(a \cdot b) = \phi(a) \cdot \phi(b)
\]

for all \(a\) and \(b\) in \(R\), and the definition of the structure determines which operations must be preserved. A homomorphism therefore respects the algebraic structure by carrying products, sums, or other operations in the source to the corresponding operations in the target.

**Example 1: the homomorphism from the integers to the integers modulo 5.** Consider the groups \((\mathbb{Z}, +)\) and \((\mathbb{Z}_5, + \bmod 5)\), and define the map \(\phi: \mathbb{Z} \to \mathbb{Z}_5\) by reducing each integer modulo 5, so \(\phi(n)\) is the remainder of \(n\) upon division by 5. For any integers \(a\) and \(b\), reducing the sum is the same as reducing each number and then adding modulo 5:

\[
\phi(a + b) = (a + b) \bmod 5 = (a \bmod 5 + b \bmod 5) \bmod 5 = \phi(a) + \phi(b) \bmod 5
\]

so the map preserves addition and is a group homomorphism. For example, with \(a = 17\) and \(b = 8\), \(\phi(17 + 8) = \phi(25) = 0 \bmod 5\), while \(\phi(17) + \phi(8) = 2 + 3 = 5 \equiv 0 \bmod 5\), confirming the operation-preserving condition. The map also preserves multiplication when the rings \((\mathbb{Z}, +, \cdot)\) and \((\mathbb{Z}_5, + \bmod 5, \cdot \bmod 5)\) are considered, since \((a \cdot b) \bmod 5 = (a \bmod 5)(b \bmod 5) \bmod 5\), so it is a ring homomorphism as well, and it sends the identity \(1\) of the integers to the identity \(1\) of \(\mathbb{Z}_5\).

**Example 2: a non-surjective group homomorphism from the integers to the integers.** Consider the group \((\mathbb{Z}, +)\) and the same group \((\mathbb{Z}, +)\), and define the map \(\phi: \mathbb{Z} \to \mathbb{Z}\) by \(\phi(n) = 3n\). For any integers \(a\) and \(b\),

\[
\phi(a + b) = 3(a + b) = 3a + 3b = \phi(a) + \phi(b)
\]

so the map preserves addition and is a group homomorphism. It maps \(0\) to \(0\) and sends \(a\) to \(3a\), so its image consists of the multiples of 3, which is only part of the target, showing that a homomorphism need not be surjective. For example, with \(a = 4\) and \(b = 5\), \(\phi(4 + 5) = \phi(9) = 27\), while \(\phi(4) + \phi(5) = 12 + 15 = 27\), confirming the operation-preserving condition, and the target element \(1\) is not hit by any integer, showing that the map is not onto. The same map is not a ring homomorphism from \((\mathbb{Z}, +, \cdot)\) to itself, because it preserves addition but not multiplication: \(\phi(2 \cdot 3) = \phi(6) = 18\), while \(\phi(2) \cdot \phi(3) = 6 \cdot 9 = 54\), and \(18 \ne 54\), so the multiplicative condition fails and the map is only a group homomorphism.

In both examples the homomorphisms preserved the relevant operations of the structures. The reduction map modulo 5 preserved addition and multiplication and carried the integers onto the whole set \(\mathbb{Z}_5\), while the map \(n \mapsto 3n\) preserved addition but had an image consisting only of multiples of 3, showing that homomorphisms need not be surjective, and it failed to preserve multiplication, showing that whether a map is a homomorphism depends on which operations the structures carry. A homomorphism therefore respects the operations it is required to preserve, and the type of structure determines which conditions must hold. When the operation-preserving equations are checked for the given structures, a map is identified as a homomorphism or shown to fail, and its behavior such as image size and preservation of additional operations is determined accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
