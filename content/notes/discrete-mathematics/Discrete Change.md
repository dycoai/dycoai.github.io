+++
title = "Discrete Change"
description = ""
date = 2026-12-26T09:53:08-08:00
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
subjects = ["discrete-mathematics","mathematical-modeling","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what discrete change is—the signed difference \( \Delta f = f(x_2) - f(x_1) \) measuring how a quantity changes between two successive or specified discrete input values, written \( \Delta f(x) = f(x + 1) - f(x) \) for consecutive inputs—and how its sign records direction, its magnitude records amount, and comparing successive or equal-length changes reveals the underlying pattern of growth, as shown through examples of the sequence \( f(n) = n^2 \), whose one-step changes grow from 7 to 9, and the linear cost function \( C(x) = 500 + 12x \), whose changes over equal 15-unit intervals are a constant 180 dollars.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Discrete change measures how a quantity changes between successive or specified discrete input values, written in general mathematical representation as

\[
\Delta f = f(x_2) - f(x_1)
\]

where \(f\) is the quantity, \(x_1\) and \(x_2\) are two discrete input values, and \(\Delta f\) is the change in the output between them. The discrete change is the signed difference between the later value and the earlier value, so it is positive when the quantity increases, negative when it decreases, and zero when the two values are equal, and when the inputs are consecutive values such as \(x\) and \(x + 1\) the change is often written as

\[
\Delta f(x) = f(x + 1) - f(x)
\]

which measures the step-to-step change in the quantity. Discrete change therefore records both the amount and the direction of the change over a finite step, and it is the discrete analogue of the rate of change studied with continuous functions.

**Example 1: discrete change of a sequence between consecutive terms.** Consider the sequence \(f(n) = n^2\) for whole numbers \(n\), and compute the discrete change from \(n = 3\) to \(n = 4\) and from \(n = 4\) to \(n = 5\).

Step 1 — Compute the value at \(n = 3\):

\[
f(3) = 3^2 = 9
\]

and the value at \(n = 4\):

\[
f(4) = 4^2 = 16
\]

Step 2 — Compute the discrete change from \(n = 3\) to \(n = 4\):

\[
\Delta f = f(4) - f(3) = 16 - 9 = 7
\]

so the quantity increases by 7 over that one-step interval.

Step 3 — Compute the value at \(n = 5\):

\[
f(5) = 5^2 = 25
\]

and the discrete change from \(n = 4\) to \(n = 5\):

\[
\Delta f = f(5) - f(4) = 25 - 16 = 9
\]

so the quantity increases by 9 over the next one-step interval.

Step 4 — Interpret the comparison. The discrete change is not constant: it grows from 7 to 9 as the input increases, showing that the squared quantity is increasing at a faster rate over successive steps. The signed differences \(7\) and \(9\) record both the amount of increase and its direction, and comparing successive discrete changes reveals the accelerating growth of the sequence.

**Example 2: discrete change of a cost function between specified production levels.** A cost function is \(C(x) = 500 + 12x\) dollars for producing \(x\) units. Compute the discrete change from \(x = 10\) to \(x = 25\) and from \(x = 25\) to \(x = 40\).

Step 1 — Compute the cost at \(x = 10\):

\[
C(10) = 500 + 12(10) = 500 + 120 = 620
\]

and the cost at \(x = 25\):

\[
C(25) = 500 + 12(25) = 500 + 300 = 800
\]

Step 2 — Compute the discrete change from \(x = 10\) to \(x = 25\):

\[
\Delta C = C(25) - C(10) = 800 - 620 = 180
\]

so the cost increases by 180 dollars over that 15-unit increase in production.

Step 3 — Compute the cost at \(x = 40\):

\[
C(40) = 500 + 12(40) = 500 + 480 = 980
\]

and the discrete change from \(x = 25\) to \(x = 40\):

\[
\Delta C = C(40) - C(25) = 980 - 800 = 180
\]

so the cost increases by another 180 dollars over the next 15-unit increase.

Step 4 — Interpret the comparison. The discrete change is 180 dollars for each 15-unit increase, which is constant because the cost function is linear with a constant rate of 12 dollars per unit, and the change per unit is \(180/15 = 12\) dollars, the same at every step. The discrete change records the total increase in cost over the specified interval, and comparing equal-length intervals shows the constant rate of change of the linear model, unlike the increasing changes of the squared sequence in Example 1.

In both examples the discrete change was computed as the signed difference between the quantity's values at two discrete input points. For the sequence \(f(n) = n^2\) the one-step changes were \(7\) and then \(9\), showing an increasing change over successive steps, while for the linear cost function \(C(x) = 500 + 12x\) the changes over equal 15-unit intervals were both \(180\) dollars, showing a constant rate of change of 12 dollars per unit. The sign of the discrete change indicated whether the quantity increased or decreased, the magnitude indicated how much, and comparing successive or equal-length changes revealed the underlying pattern of growth. When the discrete change is computed and compared, the behavior of a quantity across discrete input values is described accurately.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
