+++
title = "Vector Space"
description = ""
date = 2026-12-26T06:35:13-08:00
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
subjects = ["linear-algebra","abstract-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand a vector space as a collection of objects called vectors that can be added together and multiplied by scalars from a field, such as the real numbers. Learn the meaning of closure, which requires that vector addition and scalar multiplication always produce vectors belonging to the same collection. Recognize the essential vector space axioms, including the independence of addition from order and grouping, the existence of a zero vector and an additive inverse for every vector, and the rules governing scalar multiplication and its distribution over addition. Use worked examples involving two-dimensional coordinate vectors and polynomials to practice vector addition, scalar multiplication, and identifying zero vectors and additive inverses. Understand that vectors can represent different mathematical objects, not just geometric arrows, as long as their defined operations satisfy all the vector space axioms.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A vector space is a collection of objects called vectors that you can add together or multiply by a number (called a scalar), and the result is always another vector in the same collection. The operations must obey a short list of familiar rules: addition is commutative and associative, there is a zero vector, every vector has an opposite, and scalar multiplication distributes over addition and is compatible with ordinary number multiplication. The key requirement is **closure**: if \(u\) and \(v\) are in the space and \(c\) is a scalar, then \(u+v\) and \(c\,u\) must also be in the space.

In general, a vector space \(V\) over a field (usually the real numbers \(\mathbb{R}\)) is a set equipped with two operations:

\[
\text{addition: } (u,v)\mapsto u+v, \qquad \text{scalar multiplication: } (c,u)\mapsto c\,u,
\]

satisfying the following axioms for all \(u,v,w\in V\) and all scalars \(c,d\):

1. **Commutativity of addition:** \(u+v=v+u\). The order of adding two vectors does not matter.
2. **Associativity of addition:** \((u+v)+w=u+(v+w)\). Grouping does not change the sum.
3. **Zero vector:** there exists \(0\in V\) such that \(u+0=u\). Adding the zero vector leaves any vector unchanged.
4. **Additive inverse:** for every \(u\) there exists \(-u\in V\) such that \(u+(-u)=0\). Every vector has an opposite that cancels it.
5. **Distributivity over vector addition:** \(c(u+v)=cu+cv\). Scaling a sum equals the sum of the scaled vectors.
6. **Distributivity over scalar addition:** \((c+d)u=cu+du\). Scaling by a sum of numbers equals adding the two scaled vectors.
7. **Compatibility of scalar multiplication:** \((cd)u=c(du)\). Multiplying by two scalars in succession equals multiplying by their product.
8. **Identity scalar:** \(1u=u\). Multiplying by the number one leaves a vector unchanged.

Here \(0\) is the zero vector, \(-u\) is the additive inverse of \(u\), and \(1\) is the scalar one. These rules simply say that vector arithmetic behaves like ordinary arithmetic on numbers.

**Example 1: The two-dimensional vector space \(\mathbb{R}^2\).** Take all ordered pairs of real numbers, such as \(u=(1,2)\) and \(v=(3,-1)\). Addition is done component by component, and scalar multiplication scales each component:

\[
u+v=(1+3,\;2+(-1))=(4,1),
\]

\[
2u=2(1,2)=(2,4).
\]

The result is always another pair of real numbers, so the space is closed. The zero vector is \((0,0)\), and the opposite of \(u=(1,2)\) is \(-u=(-1,-2)\). Geometrically, these vectors are arrows in the plane, and the rules match ordinary arrow addition and stretching.

**Example 2: A polynomial vector space.** Consider all polynomials of degree at most \(2\), written as

\[
p(x)=a+bx+cx^2,
\]

where \(a,b,c\) are real numbers. Adding two such polynomials means adding matching coefficients, and multiplying by a scalar means multiplying every coefficient by that scalar. For instance, with \(p(x)=1+2x\) and \(q(x)=3x-x^2\),

\[
p(x)+q(x)=(1+0)+(2+3)x+(0-1)x^2=1+5x-x^2,
\]

\[
2p(x)=2(1+2x)=2+4x.
\]

The sum and scalar multiple are still polynomials of degree at most \(2\), so closure holds. The zero vector is the zero polynomial \(0\), and the opposite of \(p(x)\) is \(-p(x)\). Thus this collection of polynomials is a vector space, and the “vectors” are polynomials rather than arrows.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
