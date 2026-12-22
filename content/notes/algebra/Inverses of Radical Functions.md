+++
title = "Inverses of Radical Functions"
description = ""
date = 2026-12-14T13:55:01-08:00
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
Understand what the inverses of radical functions are, including the general forms for square-root and cube-root functions and the conditions that determine whether a domain or range restriction is needed; then explore this through worked examples showing how to isolate the radical, undo it, solve for the inverse, and apply the appropriate restrictions.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The inverse of a radical function is the function that undoes it, sending each output back to the input that produced it. Radical functions come in two common general forms, the square-root form

\[
f(x) = a\sqrt{x - h} + k
\]

and the cube-root form

\[
f(x) = a\sqrt[3]{x - h} + k,
\]

where \(a\), \(h\), and \(k\) are constants. A square-root function is invertible only on its natural domain \(x \ge h\), where it is one-to-one and has range \(y \ge k\) when \(a > 0\) (or \(y \le k\) when \(a < 0\)); its inverse is a quadratic defined only on that range, so the inverse carries a domain restriction. A cube-root function is one-to-one on all real numbers, so it needs no domain restriction, and its inverse is a cubic defined everywhere; in both cases the inverse's domain equals the original's range and the inverse's range equals the original's domain.

**Worked example 1: \(f(x) = \sqrt{x - 3} + 2\).**

Step 1: note the natural domain. The inside of the square root must be non-negative, so \(x \ge 3\), and since the root is non-negative the range is \(y \ge 2\).

Step 2: write the relationship as an equation:

\[
y = \sqrt{x - 3} + 2.
\]

Step 3: isolate the radical by subtracting 2 from both sides:

\[
y - 2 = \sqrt{x - 3}.
\]

Step 4: square both sides to remove the root:

\[
(y - 2)^2 = x - 3 \quad \Longrightarrow \quad x = (y - 2)^2 + 3.
\]

Step 5: swap the variable names to write the inverse in standard form:

\[
f^{-1}(x) = (x - 2)^2 + 3.
\]

Step 6: attach the domain restriction. Since the original's range was \(y \ge 2\), the inverse is defined only for \(x \ge 2\), and its range is \(y \ge 3\), matching the original's domain.

**Worked example 2: \(f(x) = \sqrt[3]{2x + 1} - 4\).**

Step 1: note the domain and range. A cube root accepts every real number, so the domain is all real numbers, and because the cube root can produce any real value the range is all real numbers as well.

Step 2: write the relationship as an equation:

\[
y = \sqrt[3]{2x + 1} - 4.
\]

Step 3: isolate the cube root by adding 4 to both sides:

\[
y + 4 = \sqrt[3]{2x + 1}.
\]

Step 4: cube both sides to remove the root. No sign choice is needed, since cubing is one-to-one:

\[
(y + 4)^3 = 2x + 1.
\]

Step 5: solve for \(x\) by subtracting 1 and dividing by 2:

\[
x = \frac{(y + 4)^3 - 1}{2}.
\]

Step 6: swap the variable names to write the inverse in standard form:

\[
f^{-1}(x) = \frac{(x + 4)^3 - 1}{2}.
\]

Because both the original and its inverse cover all real numbers, no domain restriction is required. In both examples the key difference is the sign choice: squaring can introduce extra solutions, so the square-root inverse must be trimmed to the original's range, while cubing never does, so the cube-root inverse is unrestricted.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
