+++
title = "Arithmetic Sequences"
description = ""
date = 2026-12-28T08:14:59-08:00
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
subjects = ["algebra","precalculus","finite-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that an arithmetic sequence is a list of numbers where each term after the first is obtained by adding the same fixed amount, called the common difference \(d\), to the previous term, so the general form is \(a, a + d, a + 2d, a + 3d, \ldots\), where \(a\) is the first term. Recognize that the \(n\)-th term is given by \(a_n = a + (n - 1)d\), meaning you start with the first term and add \(d\) exactly \(n - 1\) times, and understand how to apply this formula by substituting the known values into \(a_n = a + (n - 1)d\), simplifying, and solving for the unknown quantity—whether finding a later term from the first term and common difference or finding the common difference from two known terms.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An arithmetic sequence is a list of numbers in which each term after the first is obtained by adding the same fixed amount, called the common difference, to the previous term. The general form of an arithmetic sequence is \(a, a + d, a + 2d, a + 3d, \ldots\), where \(a\) is the first term and \(d\) is the common difference; the difference between any two consecutive terms is always the same value \(d\). The formula for the \(n\)-th term is \(a_n = a + (n - 1)d\), where \(a_n\) is the term in position \(n\), so you start with the first term and add \(d\) exactly \(n - 1\) times.

**Example 1: Finding a later term from the first term and the common difference.** Suppose an arithmetic sequence starts with \(a = 3\) and has common difference \(d = 5\), and we want the 8th term. Start with the \(n\)-th term formula:

\[
a_n = a + (n - 1)d.
\]

Substitute \(a = 3\), \(d = 5\), and \(n = 8\):

\[
a_8 = 3 + (8 - 1)(5).
\]

Simplify the parentheses first, since \(8 - 1 = 7\):

\[
a_8 = 3 + (7)(5).
\]

Multiply \(7\) by \(5\):

\[
a_8 = 3 + 35.
\]

Add the two numbers:

\[
a_8 = 38.
\]

So the 8th term is \(38\).

**Example 2: Finding the common difference from two terms.** Suppose an arithmetic sequence has first term \(a = 7\) and 5th term \(a_5 = 27\), and we want the common difference \(d\). Start with the \(n\)-th term formula applied to the 5th term:

\[
a_5 = a + (5 - 1)d.
\]

Substitute \(a = 7\) and \(a_5 = 27\):

\[
27 = 7 + (4)d.
\]

Subtract \(7\) from both sides:

\[
20 = 4d.
\]

Divide both sides by \(4\):

\[
d = \frac{20}{4} = 5.
\]

So the common difference is \(5\), meaning each term is obtained by adding \(5\) to the previous term. In both examples, the key steps are to substitute the known values into \(a_n = a + (n - 1)d\), simplify, and then solve for the unknown quantity.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
