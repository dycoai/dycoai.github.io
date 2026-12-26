+++
title = "Decreasing Functions"
description = ""
date = 2026-12-26T12:32:05-08:00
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
subjects = ["algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what a decreasing function is—one whose values do not increase as the input increases, satisfying \( f(x_1) \ge f(x_2) \) whenever \( x_1 < x_2 \) on an interval—and how a strictly decreasing function satisfies the stronger condition \( f(x_1) > f(x_2) \) for distinct inputs, forbidding intervals of constancy, while a nonincreasing function allows equal values on some subintervals, as shown through examples of a strictly decreasing linear function and a nonincreasing piecewise function with a flat section that is therefore not strictly decreasing.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A decreasing function is a function whose values do not increase as the input increases, and its general mathematical condition is that for any two inputs \(x_1\) and \(x_2\) in an interval with \(x_1 < x_2\), the outputs satisfy

\[
f(x_1) \ge f(x_2)
\]

so the function either stays the same or falls as the input moves to the right. A strictly decreasing function satisfies the stronger condition

\[
f(x_1) > f(x_2) \qquad \text{whenever } x_1 < x_2
\]

so the outputs always fall and never stay equal for distinct inputs, while a nonincreasing function allows equal values on some subintervals and satisfies the weaker condition \(f(x_1) \ge f(x_2)\). Every strictly decreasing function is nonincreasing, but a nonincreasing function with a flat section is not strictly decreasing, and the distinction matters because strict decrease forbids intervals of constancy while nonincrease permits them.

**Example 1: a strictly decreasing linear function.** Consider

\[
f(x) = -3x + 7
\]

which has slope \( -3 \). For any two inputs \(x_1 < x_2\), multiplying by the negative slope reverses the inequality so that

\[
-3x_1 > -3x_2
\]

and adding 7 to both sides gives

\[
-3x_1 + 7 > -3x_2 + 7 \qquad \text{so} \qquad f(x_1) > f(x_2)
\]

which shows that the function is strictly decreasing on all real numbers. Testing specific values confirms this: \(f(0) = 7\), \(f(1) = 4\), and \(f(2) = 1\), so as the input increases from 0 to 1 to 2 the output falls from 7 to 4 to 1, and the graph is a straight line sloping downward from left to right with no flat portions, so it is strictly decreasing and therefore also nonincreasing.

**Example 2: a nonincreasing function with a flat section that is not strictly decreasing.** Consider the piecewise function

\[
g(x) = \begin{cases} 4 - x & \text{if } x < 1 \\ 3 & \text{if } 1 \le x \le 3 \\ 6 - x & \text{if } x > 3 \end{cases}
\]

Step 1 — Check the first piece. For \(x < 1\) the expression \(4 - x\) has slope \( -1 \), so it is strictly decreasing on that interval, falling from values above 3 toward 3 as \(x\) approaches 1.

Step 2 — Check the middle piece. For \(1 \le x \le 3\) the function equals the constant \(3\), so it is constant on that interval and the values are equal rather than strictly falling.

Step 3 — Check the third piece. For \(x > 3\) the expression \(6 - x\) has slope \( -1 \), so it is strictly decreasing on that interval, continuing downward from 3 as \(x\) increases.

Step 4 — Determine the overall classification. For any \(x_1 < x_2\) the outputs satisfy \(g(x_1) \ge g(x_2)\), because the function falls on the outer pieces and stays flat on the middle piece, so \(g\) is nonincreasing on all real numbers. However, taking \(x_1 = 1\) and \(x_2 = 2\) gives \(g(1) = 3\) and \(g(2) = 3\), so \(g(x_1) = g(x_2)\) for distinct inputs, which violates the strict condition, so \(g\) is not strictly decreasing. The flat segment \([1, 3]\) is an interval of constancy where the function neither increases nor decreases.

In both examples the function values failed to increase as the input increased. The linear function \(f(x) = -3x + 7\) was strictly decreasing because \(f(x_1) > f(x_2)\) for every pair of distinct inputs, with values falling from 7 to 4 to 1 as the input increased. The piecewise function \(g\) was nonincreasing because it fell on the outer pieces and stayed constant at 3 on the interval \([1, 3]\), but it was not strictly decreasing because \(g(1) = g(2) = 3\) showed equal outputs for distinct inputs. The distinction between strictly decreasing and nonincreasing therefore depends on whether flat sections are allowed, and the flat section of \(g\) was an interval of constancy that ruled out strict decrease. When the condition is checked over the interval, a function is classified accurately as strictly decreasing, nonincreasing, or neither.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
