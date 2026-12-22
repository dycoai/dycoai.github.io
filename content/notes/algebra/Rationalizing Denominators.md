+++
title = "Rationalizing Denominators"
description = ""
date = 2026-12-18T13:02:51-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "method"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what it means to rationalize a denominator and why the process keeps a fraction's value unchanged while removing radicals from the bottom, and explore the procedure through worked examples that show how to clear a single square-root denominator by multiplying by that radical, clear a binomial denominator by multiplying by its conjugate, and simplify radicals before rationalizing.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Rationalizing a denominator means rewriting a fraction so that no radical remains in the denominator, while keeping the fraction's value unchanged. The process is to multiply both the numerator and the denominator by a factor that will clear the radical, which is the same radical itself when the denominator is a single square root, or the conjugate of the denominator when it is a sum or difference involving a square root. The purpose is to put the expression in a standard simplified form, since fractions with radicals in the denominator are awkward to compare and compute with, and the rationalized form is often easier to add, subtract, and combine. The fraction's value never changes because multiplying by a clever form of 1 leaves the number the same.

**Worked example 1: rationalize \( \frac{3}{\sqrt{5}} \).**

Step 1 — Identify the radical in the denominator. The denominator is \( \sqrt{5} \), a single square root, so multiplying numerator and denominator by \( \sqrt{5} \) will clear it.

Step 2 — Multiply numerator and denominator by \( \sqrt{5} \):

\[
\frac{3}{\sqrt{5}} \cdot \frac{\sqrt{5}}{\sqrt{5}} = \frac{3\sqrt{5}}{(\sqrt{5})^2}
\]

Step 3 — Simplify the denominator. Since \( (\sqrt{5})^2 = 5 \), the fraction becomes

\[
\frac{3\sqrt{5}}{5}
\]

The denominator is now rational, and the value of the fraction is unchanged.

**Worked example 2: rationalize \( \frac{4}{\sqrt{3} + 1} \).**

Step 1 — Identify the conjugate. The denominator is \( \sqrt{3} + 1 \), a sum involving a square root, so its conjugate is \( \sqrt{3} - 1 \).

Step 2 — Multiply numerator and denominator by the conjugate:

\[
\frac{4}{\sqrt{3} + 1} \cdot \frac{\sqrt{3} - 1}{\sqrt{3} - 1} = \frac{4(\sqrt{3} - 1)}{(\sqrt{3} + 1)(\sqrt{3} - 1)}
\]

Step 3 — Simplify the denominator using the difference of squares:

\[
(\sqrt{3} + 1)(\sqrt{3} - 1) = (\sqrt{3})^2 - 1^2 = 3 - 1 = 2
\]

so the fraction becomes

\[
\frac{4(\sqrt{3} - 1)}{2}
\]

Step 4 — Simplify the whole fraction. Dividing the numerator's factor 4 by 2 gives

\[
\frac{4(\sqrt{3} - 1)}{2} = 2(\sqrt{3} - 1) = 2\sqrt{3} - 2
\]

which has no radical in any denominator.

**Worked example 3: rationalize \( \frac{6}{\sqrt{8}} \).**

Step 1 — Simplify the radical first. Since \( \sqrt{8} = 2\sqrt{2} \), the fraction becomes

\[
\frac{6}{2\sqrt{2}} = \frac{3}{\sqrt{2}}
\]

Step 2 — Multiply numerator and denominator by \( \sqrt{2} \):

\[
\frac{3}{\sqrt{2}} \cdot \frac{\sqrt{2}}{\sqrt{2}} = \frac{3\sqrt{2}}{2}
\]

So the rationalized form is \( \frac{3\sqrt{2}}{2} \), and simplifying the radical first kept the numbers small.

In every example the process is the same: identify whether the denominator is a single radical or a sum or difference involving radicals, multiply numerator and denominator by the matching radical or conjugate so the denominator becomes rational, simplify the denominator, and reduce the fraction if possible. A single radical denominator is cleared by multiplying by that radical, while a binomial denominator is cleared by multiplying by its conjugate and using the difference-of-squares pattern. Simplifying radicals before rationalizing often makes the arithmetic easier, and the final answer should have no radical in any denominator. When these steps are followed, any fraction with a radical denominator can be rewritten in rationalized form without changing its value.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
