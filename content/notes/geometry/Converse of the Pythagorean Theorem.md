+++
title = "Converse of the Pythagorean Theorem"
description = ""
date = 2026-12-28T09:46:54-08:00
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
variation = "theorem"
subjects = ["geometry","algebra","trigonometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand the converse of the Pythagorean theorem: if a triangle has side lengths \(a\), \(b\), and \(c\), with \(c\) the longest side, and \(a^2 + b^2 = c^2\), then the triangle is a right triangle with the right angle opposite the longest side \(c\). Recognize that the relationship among the side lengths determines the shape—if \(a^2 + b^2 = c^2\) the triangle is right, if \(a^2 + b^2 > c^2\) it is acute, and if \(a^2 + b^2 < c^2\) it is obtuse. Apply the procedure by identifying the longest side as \(c\), computing \(a^2 + b^2\) and \(c^2\), and comparing them—equality means a right triangle, while a greater or lesser sum indicates acute or obtuse, as in checking whether sides \(6\), \(8\), and \(10\) form a right triangle or whether sides \(5\), \(6\), and \(8\) do not.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The converse of the Pythagorean theorem states that if a triangle has side lengths \(a\), \(b\), and \(c\), with \(c\) being the longest side, and if these lengths satisfy

\[
a^2 + b^2 = c^2,
\]

then the triangle is a right triangle, with the right angle opposite the longest side \(c\). In words, the relationship among the side lengths determines the shape: if the sum of the squares of the two shorter sides equals the square of the longest side, the triangle has a \(90^\circ\) angle; if the sum is greater than \(c^2\), the triangle is acute, and if the sum is less than \(c^2\), the triangle is obtuse.

**Example 1: Checking whether a triangle with sides \(6\), \(8\), and \(10\) is right.** 

First identify the longest side, which is \(c = 10\), and the two shorter sides \(a = 6\) and \(b = 8\). Compute the sum of the squares of the two shorter sides:

\[
a^2 + b^2 = 6^2 + 8^2 = 36 + 64 = 100.
\]

Compute the square of the longest side:

\[
c^2 = 10^2 = 100.
\]

Since the two results are equal,

\[
a^2 + b^2 = c^2,
\]

the converse of the Pythagorean theorem applies, so the triangle is a right triangle with the right angle opposite the side of length \(10\).

**Example 2: Checking whether a triangle with sides \(5\), \(6\), and \(8\) is right.** 

First identify the longest side, which is \(c = 8\), and the two shorter sides \(a = 5\) and \(b = 6\). Compute the sum of the squares of the two shorter sides:

\[
a^2 + b^2 = 5^2 + 6^2 = 25 + 36 = 61.
\]

Compute the square of the longest side:

\[
c^2 = 8^2 = 64.
\]

Compare the two results: \(61 \neq 64\), so

\[
a^2 + b^2 \neq c^2.
\]

Therefore the triangle is not a right triangle. Because \(61 < 64\), the sum of the squares of the shorter sides is less than the square of the longest side, so the triangle is actually obtuse. In both examples, the key steps are to identify the longest side as \(c\), compute \(a^2 + b^2\) and \(c^2\), and then check whether they are equal—equality means a right triangle, while inequality means it is not.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
