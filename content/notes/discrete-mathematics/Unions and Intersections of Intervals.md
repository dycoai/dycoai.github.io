+++
title = "Unions and Intersections of Intervals"
description = ""
date = 2026-12-21T06:23:31-08:00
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
subjects = ["discrete-mathematics","algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the union and intersection of intervals are, how they are written and what sets they produce, and how union corresponds to the logical "or" by combining all numbers in either interval while intersection corresponds to "and" by keeping only the numbers common to both, as shown through examples of overlapping intervals that merge or share a middle region and disjoint intervals that keep both pieces or give the empty set.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The union of two intervals is the set of all numbers that belong to at least one of the intervals, written with the symbol \(\cup\). Its mathematical notation is

\[
A \cup B = \{x \mid x \in A \text{ or } x \in B\}
\]

where \(A\) and \(B\) are intervals, and the result combines the two sets into one set that includes every number from either interval. If the intervals overlap or touch, their union merges into a single interval, while if they are separated by a gap, the union is written as the two intervals joined by the \(\cup\) symbol.

The intersection of two intervals is the set of all numbers that belong to both intervals at the same time, written with the symbol \(\cap\). Its mathematical notation is

\[
A \cap B = \{x \mid x \in A \text{ and } x \in B\}
\]

where \(A\) and \(B\) are intervals, and the result keeps only the numbers that lie in both sets. If the intervals overlap, the intersection is the overlapping portion, while if they do not overlap at all, the intersection is empty and written as \(\varnothing\).

The two operations correspond directly to the logical connectives "or" and "and": union matches "or," since a number is included if it satisfies either condition, and intersection matches "and," since a number is included only if it satisfies both conditions. Union tends to produce a larger set that may merge intervals into one, while intersection tends to produce a smaller set that keeps only the common part. When the intervals overlap, the union covers everything from the leftmost to the rightmost point, whereas the intersection is the shared middle region; when they are disjoint, the union keeps both pieces and the intersection is empty.

**Example 1: intervals that overlap.** Consider the intervals

\[
A = [1, 5] \qquad \text{and} \qquad B = [3, 8]
\]

The union is the set of numbers in at least one interval, so it combines everything from 1 through 8:

\[
A \cup B = [1, 8]
\]

because the intervals overlap between 3 and 5 and merge into one continuous interval. The intersection is the set of numbers in both intervals, so it keeps only the overlap from 3 through 5:

\[
A \cap B = [3, 5]
\]

and both endpoints 3 and 5 are included because both intervals include them.

**Example 2: intervals that do not overlap.** Consider the intervals

\[
A = (-\infty, 2) \qquad \text{and} \qquad B = [5, \infty)
\]

The union is the set of numbers in at least one interval, and since the intervals are separated by a gap between 2 and 5, the union keeps both pieces:

\[
A \cup B = (-\infty, 2) \cup [5, \infty)
\]

The intersection is the set of numbers in both intervals, and since no number lies in both sets, the intersection is empty:

\[
A \cap B = \varnothing
\]

which shows that disjoint intervals have no common elements and their intersection contains nothing.

In both examples the union combines all numbers from either interval, matching the logical "or," while the intersection keeps only numbers common to both intervals, matching the logical "and." Overlapping intervals merge into a single interval under union and share a smaller overlapping interval under intersection, while disjoint intervals keep both pieces under union and give the empty set under intersection. Endpoints are handled according to the brackets and parentheses of the original intervals, with a bracket including the endpoint and a parenthesis excluding it. When these operations are applied, unions and intersections of intervals are written correctly and their sets are described accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
