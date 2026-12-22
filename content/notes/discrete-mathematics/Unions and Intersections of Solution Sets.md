+++
title = "Unions and Intersections of Solution Sets"
description = ""
date = 2026-12-21T13:00:19-08:00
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
subjects = ["discrete-mathematics","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the union and intersection of solution sets are—union combining all values that satisfy at least one condition and corresponding to "or," while intersection keeping only values that satisfy both conditions and corresponding to "and"—and explore these operations through examples of overlapping sets that merge or share an overlap and disjoint sets that keep both pieces or yield the empty set.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The union of two solution sets is the set of all values that belong to at least one of the sets, written with the symbol \(\cup\). Its mathematical notation is

\[
A \cup B = \{x \mid x \in A \text{ or } x \in B\}
\]

where \(A\) and \(B\) are solution sets, and the result contains every value that satisfies either condition. A number belongs to the union exactly when it belongs to \(A\), to \(B\), or to both, so the union combines the two sets into one larger set.

The intersection of two solution sets is the set of all values that belong to both sets at the same time, written with the symbol \(\cap\). Its mathematical notation is

\[
A \cap B = \{x \mid x \in A \text{ and } x \in B\}
\]

where \(A\) and \(B\) are solution sets, and the result contains only the values that satisfy both conditions simultaneously. A number belongs to the intersection exactly when it belongs to \(A\) and also to \(B\), so the intersection keeps only the common part of the two sets.

The two operations correspond to the logical connectives "or" and "and": union matches "or," since membership requires satisfying at least one condition, and intersection matches "and," since membership requires satisfying every condition. Union tends to produce a larger set that may merge overlapping intervals into one, while intersection tends to produce a smaller set that keeps only the overlap. When the two sets are disjoint, their union keeps both pieces and their intersection is empty; when they overlap, the union covers everything from the leftmost to the rightmost point and the intersection is the shared middle region.

**Example 1: solution sets that overlap.** Suppose one condition gives the solution set

\[
A = [1, 5]
\]

and a second condition gives

\[
B = [3, 8]
\]

The union is the set of values satisfying at least one condition, so it combines everything from 1 through 8:

\[
A \cup B = [1, 8]
\]

because the intervals overlap between 3 and 5 and merge into one continuous interval. The intersection is the set of values satisfying both conditions at once, so it keeps only the overlap:

\[
A \cap B = [3, 5]
\]

and both endpoints are included because both intervals include them. The union is larger and corresponds to "or," while the intersection is smaller and corresponds to "and."

**Example 2: solution sets that do not overlap.** Suppose one condition gives the solution set

\[
A = (-\infty, 2)
\]

and a second condition gives

\[
B = [5, \infty)
\]

The union is the set of values satisfying at least one condition, and since the sets are separated by a gap between 2 and 5, the union keeps both pieces:

\[
A \cup B = (-\infty, 2) \cup [5, \infty)
\]

The intersection is the set of values satisfying both conditions, and since no number lies in both sets, the intersection is empty:

\[
A \cap B = \varnothing
\]

which shows that disjoint sets have no common elements and their intersection contains nothing.

In both examples the union combines all values from either solution set, matching the logical "or," while the intersection keeps only the values common to both sets, matching the logical "and." Overlapping sets merge under union and share a smaller overlapping set under intersection, while disjoint sets keep both pieces under union and give the empty set under intersection. Endpoints are handled according to the brackets and parentheses of the original solution sets. When these operations are applied, unions and intersections of solution sets are written correctly and membership in the resulting set is clear.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
