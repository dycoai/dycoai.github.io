+++
title = "Intervals of Real Numbers"
description = ""
date = 2026-12-21T09:51:59-08:00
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
subjects = ["algebra","mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what an interval of real numbers is—a set containing every real number between any two of its elements, corresponding to a continuous unbroken segment of the number line—and how its notation uses brackets to include endpoints and parentheses to exclude them, with infinity always taking a parenthesis, as shown through examples of a bounded interval that satisfies the betweenness property, an unbounded interval, and a set with a gap that is not a single interval.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An interval of real numbers is a set of real numbers that contains every real number between any two of its elements, so it corresponds to a continuous, unbroken segment of the real number line. Its general mathematical notation lists the endpoints with brackets or parentheses, as in

\[
[a, b], \quad (a, b), \quad [a, b), \quad (a, b], \quad (-\infty, b], \quad [a, \infty)
\]

where a bracket includes the endpoint and a parenthesis excludes it, and infinity always takes a parenthesis because it is never reached. The defining property is completeness along the line: if two numbers belong to the interval, then every real number between them also belongs, so there are no gaps inside the set. An interval may be bounded with two finite endpoints or unbounded with one or both ends extending to infinity.

**Example 1: a bounded interval and the betweenness property.** The interval

\[
[2, 6)
\]

contains every real number \(x\) satisfying \(2 \le x < 6\). The numbers 3 and 5.5 belong to the interval, and every real number between them, such as 4.2, also belongs, so the set has no gaps. The endpoint 2 is included because of the bracket, while 6 is excluded because of the parenthesis, and on the number line the interval is drawn with a solid dot at 2, an open circle at 6, and shading between them.

**Example 2: an unbounded interval and a non-example.** The interval

\[
(-\infty, 3]
\]

contains every real number \(x\) satisfying \(x \le 3\), extending without bound to the left and including the endpoint 3 because of the bracket. Any two numbers in the set, such as \( -10 \) and 1, have all real numbers between them also in the set, so the set is continuous. By contrast, the set

\[
[0, 1] \cup [3, 4]
\]

is not a single interval because the number 2 lies between elements of the set but is missing from it, so the set has a gap and fails the betweenness property.

In both examples the interval is a continuous set of real numbers described by its endpoints and by whether each endpoint is included or excluded. The betweenness property guarantees that no number between two members is missing, which is what makes the set an unbroken segment of the number line. Bounded intervals have two finite endpoints, unbounded intervals use infinity with a parenthesis, and a set with a gap between separate pieces is not a single interval. When these features are checked, an interval is recognized from its notation and its continuous segment of the real number line is described accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
