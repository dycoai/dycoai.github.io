+++
title = "Fields"
description = ""
date = 2026-12-25T09:17:48-08:00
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
subjects = ["abstract-algebra","linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
A field is a set \(F\) equipped with two operations, addition and multiplication, that satisfy the field axioms: addition is commutative and associative with an additive identity \(0\) and an additive inverse \(-a\) for every \(a\); multiplication is commutative and associative with a multiplicative identity \(1 \neq 0\) and a multiplicative inverse \(a^{-1}\) for every nonzero \(a\); and multiplication distributes over addition, \(a(b + c) = ab + ac\)—so both operations are defined on the same set, both have identities and inverses, and division by any nonzero element is always possible, making ordinary algebra work without exception, as shown through examples of the rational numbers \(\mathbb{Q}\) with ordinary addition and multiplication and the integers modulo \(5\), \(\mathbb{Z}_5\), where every nonzero element has an inverse, contrasted with \(\mathbb{Z}_6\), where \(2\) has no inverse and the field axioms fail.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A field is a set \(F\) equipped with two operations, addition and multiplication, that satisfy a list of axioms making the two operations behave like ordinary arithmetic on the real numbers. Addition must be commutative and associative, with an additive identity \(0\) and an additive inverse \(-a\) for every \(a\):

\[
a + b = b + a, \qquad (a + b) + c = a + (b + c), \qquad a + 0 = a, \qquad a + (-a) = 0
\]

Multiplication must be commutative and associative, with a multiplicative identity \(1 \neq 0\) and a multiplicative inverse \(a^{-1}\) for every nonzero \(a\):

\[
ab = ba, \qquad (ab)c = a(bc), \qquad a \cdot 1 = a, \qquad a \cdot a^{-1} = 1 \ \text{for } a \neq 0
\]

and multiplication must distribute over addition:

\[
a(b + c) = ab + ac
\]

The essential feature is that both operations are defined on the same set, both have identities and inverses, and division by any nonzero element is always possible—so a field is a system in which ordinary algebra works without exception.

**Example 1: The rational numbers.** The set \(\mathbb{Q}\) of rational numbers, with ordinary addition and multiplication, is a field. First, check addition: the sum of two rationals is rational, addition is commutative and associative, \(0\) is the additive identity, and the inverse of \(a\) is \(-a\), which is rational whenever \(a\) is. Second, check multiplication: the product of two rationals is rational, multiplication is commutative and associative, \(1\) is the multiplicative identity, and for any nonzero rational \(a = p/q\) with \(p \neq 0\), the inverse is

\[
a^{-1} = \frac{q}{p}
\]

which is again rational. Third, check the distributive law, which holds because it holds for the real numbers of which the rationals are a subset. Fourth, note that \(1 \neq 0\) in \(\mathbb{Q}\), and that both operations are closed on the set—no sum or product of rationals ever leaves \(\mathbb{Q}\), which is what makes the axioms meaningful within the set. The rationals therefore form a field, and the key point is that the set is closed under both operations and under taking inverses of nonzero elements.

**Example 2: The integers modulo a prime.** The set \(\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}\) with addition and multiplication performed modulo \(5\) is a field. First, check addition: adding any two elements and reducing modulo \(5\) stays in the set, \(0\) is the identity, and each element has an additive inverse, for example

\[
2 + 3 = 5 \equiv 0 \pmod{5}
\]

so \(3\) is the inverse of \(2\). Second, check multiplication: multiplying any two elements and reducing modulo \(5\) stays in the set, \(1\) is the identity, and every nonzero element has a multiplicative inverse, found by checking that each nonzero element times some other gives \(1\) modulo \(5\):

\[
1 \cdot 1 = 1, \qquad 2 \cdot 3 = 6 \equiv 1, \qquad 4 \cdot 4 = 16 \equiv 1 \pmod{5}
\]

so the inverses of \(1, 2, 3, 4\) are \(1, 3, 2, 4\) respectively. Third, check commutativity and associativity, which hold because ordinary addition and multiplication are commutative and associative and reducing modulo \(5\) preserves those properties. Fourth, check distributivity, which likewise carries over from the integers. Since \(1 \neq 0\) and every nonzero element has an inverse, \(\mathbb{Z}_5\) satisfies the field axioms. By contrast, \(\mathbb{Z}_6\) is not a field, because \(2\) has no inverse modulo \(6\): the multiples \(2, 4, 0\) never reach \(1\), so division by \(2\) is not possible.

These examples show what it takes for a set with two operations to be a field. The set must be closed under both operations and under taking inverses of nonzero elements, so the axioms are always satisfied inside the set rather than by leaving it. Both operations need their own identity and inverses, with the multiplicative inverse required only for nonzero elements, since \(0\) has no multiplicative inverse in any field. Commutativity, associativity, and distributivity must hold for the operations as defined, and the requirement \(1 \neq 0\) ensures the two identities are distinct so the field is not trivial. Finally, the field axioms are the same for every field—rationals, reals, complex numbers, and modular arithmetic on a prime number of elements—which is what allows a single body of algebraic reasoning to apply to all of them at once.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
