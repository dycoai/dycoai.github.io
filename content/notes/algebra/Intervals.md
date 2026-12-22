+++
title = "Intervals"
description = ""
date = 2026-12-21T05:56:48-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what an interval is—a continuous set of real numbers with no gaps, written using endpoints and brackets or parentheses—and how brackets include endpoints while parentheses exclude them, as shown through examples of a bounded interval with an excluded endpoint and an unbounded interval, and how a set with a gap is not a single interval.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
An interval is a continuous set of real numbers that corresponds to a connected segment of the real number line, with no gaps between any two of its points. Its general mathematical notation uses endpoints and either brackets or parentheses, written as

\[
[a, b], \quad (a, b), \quad [a, b), \quad (a, b], \quad (-\infty, b], \quad [a, \infty)
\]

where a bracket means the endpoint is included and a parenthesis means it is excluded, and the symbols \(-\infty\) and \(\infty\) always take parentheses because infinity is never reached. The defining property is that between any two numbers in the interval, every real number in between also belongs to the interval, so the set is unbroken on the number line. An interval may be bounded with two finite endpoints or unbounded with one or both endpoints at infinity.

**Example 1: a bounded interval with one excluded endpoint.** The interval

\[
[2, 7)
\]

contains every real number \(x\) satisfying \(2 \le x < 7\), including 2 because of the bracket and excluding 7 because of the parenthesis. On the number line it is drawn as a solid dot at 2, an open circle at 7, and shading between them. The number 2.5 and the number 6.99 belong to the interval, while 7 does not, and every real number between any two members is also a member, so the set is continuous.

**Example 2: an unbounded interval and a non-example.** The interval

\[
(3, \infty)
\]

contains every real number \(x\) satisfying \(x > 3\), excluding 3 because of the parenthesis and extending without bound to the right because infinity always takes a parenthesis. On the number line it is drawn as an open circle at 3 with shading to the right, and it is unbounded because it has no largest element. By contrast, the set

\[
[0, 1] \cup [2, 3]
\]

is not a single interval because there is a gap between 1 and 2 where numbers such as 1.5 are missing, so the set is disconnected rather than continuous.

In both examples the interval is described by its endpoints and by whether each endpoint is included or excluded, with brackets for included endpoints and parentheses for excluded ones. The set is continuous on the number line, meaning no number between two members is missing, and bounded intervals have two finite endpoints while unbounded intervals use infinity with a parenthesis. A union of separate pieces with a gap between them is not a single interval. When these features are checked, an interval is identified from its notation and its connected segment of the real number line is described accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
