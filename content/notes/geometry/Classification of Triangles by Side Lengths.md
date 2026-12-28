+++
title = "Classification of Triangles by Side Lengths"
description = ""
date = 2026-12-28T09:16:40-08:00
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
variation = "procedure"
subjects = ["geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how triangles are classified by their side lengths according to how many sides are equal: an equilateral triangle has all three sides equal, an isosceles triangle has at least two sides equal, and a scalene triangle has all three sides different. Recognize that equal sides lie opposite equal angles, so an equilateral triangle has three \(60^\circ\) angles, an isosceles triangle has two equal base angles opposite its equal sides, and a scalene triangle has three different angles, and understand the triangle inequality—the sum of any two sides must be greater than the third side—as a check that three lengths can form a triangle at all. Apply the procedure by comparing the three side lengths and counting how many are equal—three equal means equilateral, exactly two equal means isosceles, and none equal means scalene—and, when needed, check the triangle inequality to confirm the lengths actually form a triangle, including cases where side lengths are given in terms of a variable such as \(x\), \(x\), and \(2x - 3\).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Triangles are classified by their side lengths according to how many sides are equal. An equilateral triangle has all three sides equal in length; an isosceles triangle has at least two sides equal in length; and a scalene triangle has all three sides of different lengths. Because equal sides lie opposite equal angles, these side relationships also determine the angle structure: an equilateral triangle has three equal angles of \(60^\circ\) each, an isosceles triangle has two equal base angles opposite its two equal sides, and a scalene triangle has three different angles. A useful fact for checking whether three lengths can form a triangle at all is the triangle inequality: the sum of any two sides must be greater than the third side.

**Example 1: Classifying a triangle with sides \(5\), \(5\), and \(7\).** Two sides are equal, since \(5 = 5\), and the third side is different. Because at least two sides are equal, the triangle is isosceles. The two equal sides are opposite the two equal base angles, so the angles opposite the sides of length \(5\) are equal, while the angle opposite the side of length \(7\) is different. The triangle inequality holds because

\[
5 + 5 = 10 > 7,
\]

so these lengths do form a triangle.

**Example 2: Classifying a triangle with sides \(6\), \(6\), and \(6\).** All three sides are equal, so the triangle is equilateral. An equilateral triangle is also isosceles, since it has at least two equal sides, but the more specific name is equilateral. Its three angles are all equal, and since they sum to \(180^\circ\), each angle is

\[
\frac{180^\circ}{3} = 60^\circ.
\]

**Example 3: Classifying a triangle with sides \(4\), \(7\), and \(9\).** All three sides are different, since \(4 \neq 7\), \(7 \neq 9\), and \(4 \neq 9\), so the triangle is scalene. The triangle inequality holds because the two shorter sides add to more than the longest side:

\[
4 + 7 = 11 > 9.
\]

Because the sides are all different, the three angles are also all different, with the largest angle opposite the side of length \(9\).

**Example 4: Classifying a triangle with sides \(x\), \(x\), and \(2x - 3\), where \(x = 4\).** Substitute \(x = 4\) to get the side lengths:

\[
x = 4, \qquad x = 4, \qquad 2x - 3 = 2(4) - 3 = 5.
\]

The sides are \(4\), \(4\), and \(5\), so two sides are equal and the triangle is isosceles. The triangle inequality holds because

\[
4 + 4 = 8 > 5.
\]

For these side expressions, the triangle is equilateral when \(x = 2x - 3\), which gives \(x = 3\) and all three sides of length \(3\). For other values of \(x\) that produce a valid triangle, it is isosceles but not equilateral. It cannot be scalene because its first two sides are always equal.

In all these examples, the procedure is the same: compare the three side lengths, count how many are equal—three equal means equilateral, exactly two equal means isosceles, and none equal means scalene—and, when needed, check the triangle inequality to confirm the lengths actually form a triangle.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
