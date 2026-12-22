+++
title = "Linera Factorization Theorem"
description = ""
date = 2026-11-29T04:45:20-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
State the linear factorization theorem and illustrate with three examples.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The **Linear Factorization Theorem** says that any polynomial of degree \( n \) (where \( n \geq 1 \)) can be broken down completely into \( n \) linear factors, as long as we allow complex numbers. In plain terms, every polynomial can be written as a constant times a product of terms like \( (x - r) \), where each \( r \) is a root (a value that makes the polynomial equal zero). This works because of the Fundamental Theorem of Algebra, which guarantees that every nonconstant polynomial has at least one complex root; applying that fact repeatedly gives you all \( n \) linear factors.

**Example 1 (distinct real roots):** Take the polynomial \( x^2 - 5x + 6 \). Its roots are 2 and 3, so it factors neatly into two linear pieces:

\[
x^2 - 5x + 6 = (x - 2)(x - 3)
\]

Here the degree is 2, and we got exactly 2 linear factors, matching the theorem.

**Example 2 (repeated root):** Consider \( x^2 - 4x + 4 \). This has the single root 2, but it counts twice, so the factorization repeats the factor:

\[
x^2 - 4x + 4 = (x - 2)(x - 2) = (x - 2)^2
\]

The degree is 2 and there are still 2 linear factors — one just appears twice.

**Example 3 (complex roots):** Look at \( x^2 + 1 \). It has no real roots, but over the complex numbers its roots are \( i \) and \( -i \), giving:

\[
x^2 + 1 = (x - i)(x + i)
\]

Again the degree is 2 and we get 2 linear factors — this example shows why allowing complex numbers matters.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
