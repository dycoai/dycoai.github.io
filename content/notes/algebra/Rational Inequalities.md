+++
title = "Rational Inequalities"
description = ""
date = 2026-12-12T14:55:39+08:00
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





[task-instruction title="Task Instruction"]
Define the rational inequalities with concise explanations in the first paragraph. Then present multiple examples of rational inequalities, with concise explanations for each example. Place variables within the prose and center longer mathematical expressions, including rational expressions, on individual lines.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A rational inequality is an inequality that involves a rational expression, meaning a ratio of two polynomials, such as

\[
\frac{P(x)}{Q(x)} > 0, \quad \frac{P(x)}{Q(x)} \ge 0, \quad \frac{P(x)}{Q(x)} < 0, \quad \text{or} \quad \frac{P(x)}{Q(x)} \le 0
\]

where \( P \) and \( Q \) are polynomials and \( Q \) is not the zero polynomial. Solving one means finding every value of \( x \) that makes the inequality true, which requires three ingredients: the zeros of the numerator where the expression equals zero, the zeros of the denominator where the expression is undefined, and a sign analysis on the intervals between them. The zeros of the numerator and denominator are called critical values, and they divide the number line into intervals on which the expression keeps a single sign. Because division by zero is forbidden, values that make the denominator zero are never included in the solution, even when the inequality uses \( \le \) or \( \ge \).

**Example 1: \( \frac{x - 3}{x + 2} > 0 \).** The numerator is zero at \( x = 3 \) and the denominator is zero at \( x = -2 \), so the critical values are \( -2 \) and 3, creating three intervals. Testing a point in each interval shows the expression is positive for \( x < -2 \), negative for \( -2 < x < 3 \), and positive for \( x > 3 \). Since the inequality is strict, the critical values themselves are excluded, so the solution is

\[
x < -2 \quad \text{or} \quad x > 3
\]

**Example 2: \( \frac{x + 1}{x - 4} \le 0 \).** The numerator is zero at \( x = -1 \) and the denominator is zero at \( x = 4 \), giving intervals separated by these two values. Testing shows the expression is negative for \( -1 < x < 4 \) and positive elsewhere. Since the inequality allows equality, \( x = -1 \) is included because it makes the expression zero, but \( x = 4 \) is excluded because it makes the denominator zero, so the solution is

\[
-1 \le x < 4
\]

**Example 3: \( \frac{x^2 - 4}{x - 1} \ge 0 \).** The numerator factors as \( (x - 2)(x + 2) \), so it is zero at \( x = -2 \) and \( x = 2 \), and the denominator is zero at \( x = 1 \). The critical values \( -2, 1, 2 \) create four intervals, and testing shows the expression is negative for \( x < -2 \), positive for \( -2 < x < 1 \), negative for \( 1 < x < 2 \), and positive for \( x > 2 \). Including the numerator's zeros but excluding the denominator's zero gives

\[
-2 \le x < 1 \quad \text{or} \quad x \ge 2
\]

**Example 4: \( \frac{1}{x - 5} > 0 \).** The numerator is never zero, and the denominator is zero at \( x = 5 \), so the only critical value is 5. The expression is negative for \( x < 5 \) and positive for \( x > 5 \), and the strict inequality excludes 5, so the solution is

\[
x > 5
\]

**Example 5: \( \frac{x}{x^2 - 9} < 0 \).** The numerator is zero at \( x = 0 \), and the denominator factors as \( (x - 3)(x + 3) \), so it is zero at \( x = -3 \) and \( x = 3 \). The critical values \( -3, 0, 3 \) create four intervals, and testing shows the expression is negative for \( x < -3 \), positive for \( -3 < x < 0 \), negative for \( 0 < x < 3 \), and positive for \( x > 3 \). The strict inequality excludes all critical values, so the solution is

\[
x < -3 \quad \text{or} \quad 0 < x < 3
\]

In every case the method is the same: find the critical values from the numerator and denominator, mark them on a number line, test one point per interval to determine the sign, then include or exclude each critical value according to whether the inequality is strict and whether the value comes from the numerator or the denominator. Values that make the denominator zero are always excluded, while values that make the numerator zero are included exactly when the inequality uses \( \le \) or \( \ge \).
[/llm-response]


[task-instruction title="Task Instruction"]
Explain what it means to solve rational inequalities with simple, abstract procedural explanations in the first paragraph. Then present a concrete example of solving a rational inequality, with concise explanations for each calculation step. Place variables within the prose and center longer mathematical expressions, including rational expressions, on individual lines.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Solving a rational inequality means finding all values of the variable that make a fraction of two polynomials greater than, less than, or equal to a given bound. The key idea is that a rational expression can change sign only where its numerator is zero or its denominator is zero, so those points divide the number line into intervals on which the expression is either always positive or always negative. The procedure is to move everything to one side, factor the numerator and denominator, find these critical points, mark them on a number line, test one value in each interval to determine the sign, and then select the intervals that satisfy the inequality—while remembering that values making the denominator zero are never included.

A concrete example makes this clear. Solve

\[
\frac{x + 1}{x - 2} \le 3
\]

First, move everything to one side so the inequality compares a single rational expression to zero. Subtract 3 from both sides:

\[
\frac{x + 1}{x - 2} - 3 \le 0
\]

Second, combine the terms over a common denominator by rewriting 3 as \(\frac{3(x - 2)}{x - 2}\):

\[
\frac{x + 1 - 3(x - 2)}{x - 2} \le 0
\]

Third, simplify the numerator by distributing and collecting like terms:

\[
\frac{x + 1 - 3x + 6}{x - 2} = \frac{-2x + 7}{x - 2} \le 0
\]

Fourth, find the critical points by setting the numerator and denominator each equal to zero. The numerator gives

\[
-2x + 7 = 0 \ \Rightarrow \ x = \frac{7}{2}
\]

and the denominator gives

\[
x - 2 = 0 \ \Rightarrow \ x = 2
\]

Fifth, mark these points on a number line, which splits the real line into three intervals: \((-\infty, 2)\), \(\left(2, \frac{7}{2}\right)\), and \(\left(\frac{7}{2}, \infty\right)\). Note that \(x = 2\) is excluded because it makes the denominator zero, while \(x = \frac{7}{2}\) is allowed because the inequality is non-strict (\(\le\)) and the numerator may be zero.

Sixth, test one value in each interval by substituting into \(\frac{-2x + 7}{x - 2}\). In \((-\infty, 2)\), test \(x = 0\):

\[
\frac{-2(0) + 7}{0 - 2} = \frac{7}{-2} = -3.5
\]

which is negative, so the expression is negative on this interval. In \(\left(2, \frac{7}{2}\right)\), test \(x = 3\):

\[
\frac{-2(3) + 7}{3 - 2} = \frac{1}{1} = 1
\]

which is positive, so the expression is positive there. In \(\left(\frac{7}{2}, \infty\right)\), test \(x = 4\):

\[
\frac{-2(4) + 7}{4 - 2} = \frac{-1}{2} = -0.5
\]

which is negative, so the expression is negative there.

Seventh, select the intervals where the expression is less than or equal to zero. The expression is negative on \((-\infty, 2)\) and on \(\left(\frac{7}{2}, \infty\right)\), and it equals zero at \(x = \frac{7}{2}\). Therefore the solution is

\[
(-\infty, 2) \cup \left[\frac{7}{2}, \infty\right)
\]

with \(x = 2\) excluded because the denominator is zero there, and \(x = \frac{7}{2}\) included because the numerator may be zero. The procedure is abstract but mechanical: move to one side, factor, find where top and bottom vanish, test each interval's sign, and assemble the intervals that match the inequality while respecting the excluded values.
[/llm-response]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
