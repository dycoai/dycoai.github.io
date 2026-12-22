+++
title = "Principal nth Roots"
description = ""
date = 2026-12-18T09:19:26-08:00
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
Understand what the principal nth root is and how the radical symbol selects a single real root by convention, and explore this concept through examples that show how even indices choose the nonnegative root while odd indices keep the sign of the radicand.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The principal nth root of a real number is the single real root chosen by convention when a root could otherwise have more than one value. Its general notation is

\[
\sqrt[n]{a}
\]

where \( n \) is the index and \( a \) is the radicand, and the principal root is defined by three rules: if \( n \) is even and \( a \geq 0 \), the principal root is the nonnegative root; if \( n \) is odd, the principal root is the unique real root, which has the same sign as \( a \); and if \( n \) is even and \( a < 0 \), there is no real principal root. The word "principal" signals that the radical symbol always means this chosen root rather than every possible root, which is why \( \sqrt{9} \) means 3 and not \( \pm 3 \).

**Example 1: principal square root of a positive number.** The expression \( \sqrt{16} \) asks for the principal square root of 16. Since both \( 4^2 = 16 \) and \( (-4)^2 = 16 \), there are two real square roots, but the principal root is the nonnegative one, so

\[
\sqrt{16} = 4
\]

and the negative root \( -4 \) is written separately as \( -\sqrt{16} \) when it is wanted.

**Example 2: principal cube root of a negative number.** The expression \( \sqrt[3]{-27} \) asks for the principal cube root of \( -27 \). Since the index 3 is odd, there is exactly one real cube root, and because \( (-3)^3 = -27 \), the principal root is

\[
\sqrt[3]{-27} = -3
\]

which shows that an odd-index principal root keeps the sign of the radicand, unlike an even-index root.

In both examples the radical symbol selects one specific root by convention rather than listing every root. For even indices and nonnegative radicands, the principal root is the nonnegative one, so \( \sqrt{16} = 4 \) rather than \( \pm 4 \), and the negative root must be written with an explicit minus sign. For odd indices, the principal root is the unique real root and carries the sign of the radicand, so \( \sqrt[3]{-27} = -3 \). When the index is even and the radicand is negative, no real principal root exists, and the expression requires complex numbers. The principal root is always a single real number when it exists, and its matching power returns the radicand, so \( (\sqrt[n]{a})^n = a \). When these rules are applied, the radical symbol has a clear and unambiguous meaning for every real radicand and every index.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
