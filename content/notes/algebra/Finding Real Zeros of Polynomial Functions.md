+++
title = "Finding Real Zeros of Polynomial Functions"
description = ""
date = 2026-12-14T14:07:43-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "task"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what it means to find the real zeros of a polynomial function within a given interval, including why the interval limits the search and how to confirm zeros lie inside it; then explore this through worked examples showing how to factor or otherwise locate the polynomial's zeros, check which ones fall within the interval, and verify the result.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Finding the real zeros of a polynomial function within a given interval means locating every value of \( x \) inside that interval where the polynomial equals zero, without worrying about zeros outside it. The interval narrows the search, so the task is to determine which of the polynomial's real roots actually fall within the specified range. The usual tools are factoring to find candidate zeros, testing them with substitution or synthetic division, and using the intermediate value theorem to confirm that a sign change between the interval's endpoints guarantees at least one zero inside. A zero counts if it lies within the interval, including an endpoint when the interval is closed, and repeated zeros are counted at their location.

**Worked example 1: find the real zeros of \( f(x) = x^2 - 5x + 6 \) in the interval \( [0, 4] \).**

Step 1 — Factor the polynomial. The quadratic factors as

\[
f(x) = (x - 2)(x - 3)
\]

so the zeros are \( x = 2 \) and \( x = 3 \).

Step 2 — Check each zero against the interval. The interval is \( [0, 4] \), and both 2 and 3 lie between 0 and 4, so both zeros qualify.

Step 3 — Confirm with the intermediate value theorem. Evaluate at the endpoints: \( f(0) = 6 \), which is positive, and \( f(4) = 16 - 20 + 6 = 2 \), which is also positive. Both endpoints have the same sign, so the theorem does not force a zero by itself, but the factored form already reveals both zeros inside. Checking a midpoint such as \( x = 2.5 \) gives \( f(2.5) = 6.25 - 12.5 + 6 = -0.25 \), which is negative, showing the sign changes from positive at 0 to negative at 2.5 and back to positive at 4, confirming the two crossings.

Step 4 — State the result. The real zeros of \( f \) within \( [0, 4] \) are

\[
x = 2 \quad \text{and} \quad x = 3
\]

**Worked example 2: find the real zeros of \( f(x) = x^3 - 6x^2 + 11x - 6 \) in the interval \( [2, 5] \).**

Step 1 — Factor the polynomial. Testing small divisors of the constant term reveals \( x = 1 \) as a zero, and dividing out \( x - 1 \) leaves \( x^2 - 5x + 6 \), which factors as \( (x - 2)(x - 3) \). So

\[
f(x) = (x - 1)(x - 2)(x - 3)
\]

and the zeros are \( x = 1 \), \( x = 2 \), and \( x = 3 \).

Step 2 — Check each zero against the interval. The interval is \( [2, 5] \), so \( x = 1 \) is outside and is excluded, while \( x = 2 \) and \( x = 3 \) both lie inside and qualify.

Step 3 — Confirm with the intermediate value theorem. Evaluate at the endpoints: \( f(2) = 8 - 24 + 22 - 6 = 0 \), which is zero at the left endpoint, and \( f(5) = 125 - 150 + 55 - 6 = 24 \), which is positive. Since the left endpoint is already a zero, and the factored form shows another zero at \( x = 3 \) inside the interval, both zeros are confirmed.

Step 4 — State the result. The real zeros of \( f \) within \( [2, 5] \) are

\[
x = 2 \quad \text{and} \quad x = 3
\]

In both examples the procedure is the same: factor or otherwise find the polynomial's real zeros, then discard any that fall outside the given interval and keep those inside, including endpoints when the interval is closed. The intermediate value theorem provides a check by confirming sign changes across the interval, since a continuous polynomial that is positive at one point and negative at another must cross zero somewhere between them. A zero exactly at an endpoint counts when the interval is closed and is excluded when the interval is open. When the polynomial has no zeros inside the interval, the answer is simply that there are none, even if the polynomial has zeros elsewhere. The factored form is the most reliable route when it is available, and the theorem is the fallback when factoring is difficult.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
