+++
title = "Polynomial Zeros of Odd Multiplicity"
description = ""
date = 2026-12-13T08:48:06-08:00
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
Define polynomial zeros of odd multiplicity, illustrate with a simple example, and state the conditions under which they occur.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A polynomial zero of odd multiplicity is a zero whose corresponding factor appears an odd number of times in the fully factored polynomial. If a polynomial factors as \( f(x) = a(x - r)^m \cdots \), then the zero \( x = r \) has multiplicity \( m \), and it is an odd multiplicity when \( m \) is 1, 3, 5, and so on. The key consequence is graphical: at a zero of odd multiplicity, the graph crosses the horizontal axis rather than touching it and turning back. A multiplicity of 1 is called simple, and higher odd multiplicities still cross but with the curve flattening momentarily as it passes through.

A simple example makes this concrete. Consider

\[
f(x) = (x - 2)(x + 1)^3
\]

The zero \(x = 2\) comes from the factor \((x - 2)\), which appears once, so it has multiplicity 1, an odd number, and the graph crosses the axis there. The zero \(x = -1\) comes from the factor \((x + 1)^3\), which appears three times, so it has multiplicity 3, also odd, and the graph crosses the axis there too—but flatter, since the cubic factor makes the curve hug the axis more closely on both sides before passing through. Checking signs confirms the crossing at \(x = 2\): just below 2, the factor \((x - 2)\) is negative while \((x + 1)^3\) is positive, giving a negative product, and just above 2 the factor \((x - 2)\) turns positive while the other stays positive, giving a positive product, so the sign flips and the graph crosses. The same sign flip occurs at \(x = -1\), where the cubed factor changes sign as \(x\) passes through \(-1\).

These zeros follow clear conditions. The polynomial must be written in factored form so that the exponent on each factor is visible, since the multiplicity is exactly that exponent—an exponent of 1, 3, 5, and so on signals odd multiplicity. The factor must correspond to a real zero, since non-real zeros do not appear as intercepts on the graph and the crossing behavior applies only to real ones. The sign change at the zero is what makes the graph cross, and it occurs precisely because an odd power of a negative number stays negative while an odd power of a positive number stays positive, so the factor changes sign as the input passes through the zero. Higher odd multiplicities such as 3 or 5 produce a flatter crossing rather than a straight pass-through, but the crossing itself is guaranteed as long as the multiplicity is odd. Finally, the rule describes behavior at the zero itself and not elsewhere, and it assumes the factor is not canceled by a shared factor in a rational expression—within a polynomial, every factor counts, so the exponent directly gives the multiplicity.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
