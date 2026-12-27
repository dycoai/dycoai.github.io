+++
title = "30-60-90 Triangles"
description = ""
date = 2026-12-28T06:53:14-08:00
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
subjects = ["geometry","trigonometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what a \\(30^\circ\text{-}60^\circ\text{-}90^\circ\\) triangle is—a special right triangle with angle measures of \\(30^\circ\\), \\(60^\circ\\), and \\(90^\circ\\), whose corresponding side lengths always follow the fixed ratio \\(1:\sqrt{3}:2\\). Recognize that if the shortest leg opposite the \\(30^\circ\\) angle has length \\(x\\), then the longer leg opposite the \\(60^\circ\\) angle has length \\(x\sqrt{3}\\), and the hypotenuse opposite the \\(90^\circ\\) angle has length \\(2x\\). Understand how to identify the sides according to their opposite angles and determine unknown side lengths by applying the fixed ratio through appropriate multiplication or division, as shown through worked examples of finding the longer leg and hypotenuse when the shortest leg is known and finding both legs when the hypotenuse is known.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A 30-60-90 triangle is a special right triangle whose three angle measures are exactly \(30^\circ\), \(60^\circ\), and \(90^\circ\). Because the \(90^\circ\) angle is the largest, the side opposite it is the longest side, called the hypotenuse. The side opposite the \(30^\circ\) angle is the shortest side, and the side opposite the \(60^\circ\) angle is the middle-length side. The side lengths always stand in the fixed ratio \(1 : \sqrt{3} : 2\), meaning that if the shortest side has length \(x\), then the side opposite \(60^\circ\) has length \(x\sqrt{3}\), and the hypotenuse has length \(2x\). In words, the hypotenuse is twice the shortest side, and the middle side is \(\sqrt{3}\) times the shortest side.

**Example 1: Finding the missing sides when the shortest side is known.** Suppose a 30-60-90 triangle has a shortest side of length \(x = 5\), and we want the other two sides. The side opposite \(60^\circ\) is \(\sqrt{3}\) times the shortest side, so we compute

\[
\text{middle side} = x\sqrt{3} = 5\sqrt{3}.
\]

The hypotenuse is twice the shortest side, so we compute

\[
\text{hypotenuse} = 2x = 2(5) = 10.
\]

Thus the three sides are \(5\), \(5\sqrt{3}\), and \(10\), which matches the ratio \(1 : \sqrt{3} : 2\).

**Example 2: Finding the missing sides when the hypotenuse is known.** Suppose a 30-60-90 triangle has a hypotenuse of length \(12\), and we want the two legs. Since the hypotenuse equals \(2x\), we first find the shortest side by dividing by \(2\):

\[
x = \frac{12}{2} = 6.
\]

Then the side opposite \(60^\circ\) is \(\sqrt{3}\) times that shortest side, so we compute

\[
\text{middle side} = x\sqrt{3} = 6\sqrt{3}.
\]

So the sides are \(6\), \(6\sqrt{3}\), and \(12\). In both examples, the key is to identify which side is known, then use the fixed ratio \(1 : \sqrt{3} : 2\) to scale the other two sides accordingly.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
