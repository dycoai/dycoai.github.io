+++
title = "Simple and Repeated Polynomial Zeros"
description = ""
date = 2026-12-13T09:16:52-08:00
draft = false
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
Define simple and repeated polynomial zeros, illustrate each with two examples, and compare them.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A simple polynomial zero is a value where the polynomial equals zero and the corresponding factor appears exactly once, so the zero has multiplicity 1. In factored form, a simple zero at \(x = c\) comes from a factor \((x - c)\) with no exponent, and because the factor appears only once, the graph crosses the horizontal axis at that point and the curve passes through with a nonzero slope. Simple zeros are the most common kind and the easiest to read from a factored polynomial, since each distinct factor written without a power signals one of them.

A repeated polynomial zero is a value where the polynomial equals zero and the corresponding factor appears more than once, so the zero has multiplicity 2 or higher. In factored form, a repeated zero at \(x = c\) comes from a factor such as \((x - c)^2\), \((x - c)^3\), or any higher power, and the exponent tells how many times the zero repeats. The repeated factor changes the graph's behavior at the axis: an even power makes the graph touch and turn back, while an odd power makes it cross but flatten near the axis.

**Example 1: A simple zero.** Consider

\[
f(x) = (x - 4)(x + 2)
\]

The factor \((x - 4)\) appears once, so \(x = 4\) is a simple zero, and the factor \((x + 2)\) appears once, so \(x = -2\) is also a simple zero. Both zeros have multiplicity 1, and the graph crosses the axis at each one.

**Example 2: A simple zero with a steeper approach.** Consider

\[
f(x) = 3(x - 1)(x - 5)
\]

The zero \(x = 1\) and the zero \(x = 5\) both come from factors that appear once, so both are simple zeros. Here the variable \(x\) takes two distinct values, each with multiplicity 1, and the leading multiplier \(3\) stretches the graph vertically but does not change the crossing behavior at either zero.

**Example 3: A repeated zero with even multiplicity.** Consider

\[
f(x) = (x - 2)^2(x + 1)
\]

The factor \((x - 2)^2\) appears twice, so \(x = 2\) is a repeated zero of multiplicity 2, an even number, and the graph touches the axis there and turns back. The factor \((x + 1)\) appears once, so \(x = -1\) is a simple zero where the graph crosses.

**Example 4: A repeated zero with odd multiplicity.** Consider

\[
f(x) = (x + 3)^3(x - 1)
\]

The factor \((x + 3)^3\) appears three times, so \(x = -3\) is a repeated zero of multiplicity 3, an odd number, and the graph crosses the axis there but flattens near it. The factor \((x - 1)\) appears once, so \(x = 1\) is a simple zero with an ordinary crossing. Here the variable \(x\) has one repeated zero and one simple zero, and the exponent on each factor distinguishes them.

The comparison comes down to the exponent on the factor. A simple zero has exponent 1 and produces a clean crossing with a nonzero slope, while a repeated zero has an exponent greater than 1 and produces either a touch-and-turn (even exponent) or a flattened crossing (odd exponent greater than 1). In both cases the zero is a real value where the polynomial equals zero, but the multiplicity controls the graph's shape at that point: the simple zero passes straight through, whereas the repeated zero lingers near the axis, either bouncing off it or crossing it more slowly. Counting zeros against the degree also differs, since a repeated zero of multiplicity \(m\) counts \(m\) times toward the total, while a simple zero counts once—so a polynomial with a repeated zero reaches its degree count with fewer distinct intercepts than one whose zeros are all simple.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
