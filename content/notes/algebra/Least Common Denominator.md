+++
title = "Least Common Denominator"
description = ""
date = 2026-12-18T16:22:58-08:00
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
Understand what the least common denominator is and how to determine it for rational expressions, and explore the procedure through worked examples that show how to factor each denominator completely, take every distinct factor raised to its highest power, and multiply them together to get the smallest shared denominator.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The least common denominator of two or more rational expressions is the smallest expression that is divisible by each of their denominators, and it is used to combine fractions by giving them a shared denominator. To determine it, factor each denominator completely, then build the least common denominator by taking every distinct factor that appears, raised to the highest power it has in any single denominator, and multiplying those factors together. The purpose is to find the smallest shared denominator so that fractions can be added or subtracted with as little work as possible, avoiding unnecessarily large products of the individual denominators.

**Worked example 1: find the least common denominator of \( \frac{1}{x^2 - 4} \) and \( \frac{3}{x^2 + 4x + 4} \).**

Step 1 — Factor the first denominator. The denominator \( x^2 - 4 \) is a difference of squares, so it factors as

\[
x^2 - 4 = (x - 2)(x + 2)
\]

Step 2 — Factor the second denominator. The denominator \( x^2 + 4x + 4 \) is a perfect square trinomial, so it factors as

\[
x^2 + 4x + 4 = (x + 2)^2
\]

Step 3 — List the distinct factors and their highest powers. The distinct factors are \( (x - 2) \) and \( (x + 2) \), and the highest power of each is \( (x - 2)^1 \) and \( (x + 2)^2 \).

Step 4 — Multiply the factors together. The least common denominator is

\[
\text{LCD} = (x - 2)(x + 2)^2
\]

which contains each distinct factor raised to its highest power, so it is divisible by both original denominators.

**Worked example 2: find the least common denominator of \( \frac{2}{x^2 - 9} \) and \( \frac{5}{x^2 - 6x + 9} \).**

Step 1 — Factor the first denominator. The denominator \( x^2 - 9 \) is a difference of squares, so it factors as

\[
x^2 - 9 = (x - 3)(x + 3)
\]

Step 2 — Factor the second denominator. The denominator \( x^2 - 6x + 9 \) is a perfect square trinomial, so it factors as

\[
x^2 - 6x + 9 = (x - 3)^2
\]

Step 3 — List the distinct factors and their highest powers. The distinct factors are \( (x - 3) \) and \( (x + 3) \), and the highest power of each is \( (x - 3)^2 \) and \( (x + 3)^1 \).

Step 4 — Multiply the factors together. The least common denominator is

\[
\text{LCD} = (x - 3)^2(x + 3)
\]

which is divisible by both \( (x - 3)(x + 3) \) and \( (x - 3)^2 \), so it works as the shared denominator for both fractions.

In both examples the procedure is the same: factor each denominator completely, list every distinct factor that appears, raise each factor to the highest power it has in any single denominator, and multiply those factors together. The least common denominator is the smallest expression divisible by every original denominator, so it avoids both missing factors and unnecessary duplication. Values that make any original denominator zero remain excluded from the domain even after the fractions are combined. When these steps are followed, the least common denominator is found correctly and can be used to add or subtract rational expressions.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
