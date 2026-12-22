+++
title = "Polynomial Zeros of Even Multiplicity"
description = ""
date = 2026-12-13T09:02:08-08:00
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
Define polynomial zeros of even multiplicity, illustrate with a simple example, and state the conditions under which they occur.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A polynomial zero of even multiplicity is a value where the polynomial equals zero and the corresponding factor appears an even number of times, such as 2, 4, or 6 times. The practical consequence is that the graph touches the horizontal axis at that zero and turns back rather than crossing it, because the sign of the polynomial does not change as the input passes through the zero. A multiplicity of 2 is the simplest case, where the graph touches the axis and rebounds like a bouncing ball; higher even multiplicities such as 4 or 6 also touch without crossing, but the curve flattens against the axis more noticeably before turning away.

A simple example makes this concrete. Consider

\[
f(x) = (x - 3)^2(x + 1)
\]

The zero \(x = 3\) comes from the factor \((x - 3)^2\), which appears twice, so it has multiplicity 2, an even number, and the graph touches the axis there without crossing. The zero \(x = -1\) comes from the factor \((x + 1)\), which appears once, so it has odd multiplicity and the graph crosses there. Checking signs confirms the touch at \(x = 3\): just below 3, the factor \((x - 3)^2\) is positive (a square is always nonnegative), and just above 3 it is also positive, so the sign of the product does not flip as \(x\) passes through 3. The graph dips to the axis, touches it at \(x = 3\), and turns back to the same side it came from, which is exactly the behavior even multiplicity produces.

These zeros follow clear conditions. The polynomial must be written in factored form so that the exponent on each factor is visible, since the multiplicity is exactly that exponent—an exponent of 2, 4, 6, and so on signals even multiplicity. The factor must correspond to a real zero, since non-real zeros do not appear as intercepts on the graph and the touching behavior applies only to real ones. The absence of a sign change at the zero is what makes the graph touch rather than cross, and it occurs precisely because an even power of a negative number is positive and an even power of a positive number is also positive, so the factor keeps the same sign on both sides of the zero. Higher even multiplicities such as 4 or 6 produce a flatter touch rather than a simple bounce, but the touching itself is guaranteed as long as the multiplicity is even. Finally, the rule describes behavior at the zero itself and not elsewhere, and it assumes the factor is not canceled by a shared factor in a rational expression—within a polynomial, every factor counts, so the exponent directly gives the multiplicity.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
