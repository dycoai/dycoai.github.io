+++
title = "Pair of Disjoint Sets"
description = ""
date = 2026-12-27T06:52:16-08:00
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
subjects = ["set-theory","discrete-mathematics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what a pair of disjoint sets is—two sets \\(A\\) and \\(B\\) that have no elements in common, satisfying the mathematical condition \\(A\cap B=\varnothing\\), where \\(\cap\\) denotes intersection and \\(\varnothing\\) denotes the empty set. Recognize that disjointness depends on the absence of shared elements rather than the size or nature of the sets, and that even a single common element prevents two sets from being disjoint. Understand how to determine whether two sets are disjoint by checking their element membership or identifying the overlap between intervals, paying particular attention to endpoint inclusion and exclusion, as shown through examples of finite sets of numbers with and without common elements and intervals that are separated or meet at an included or excluded boundary.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A pair of disjoint sets is two sets that share no elements at all. In set notation, sets $A$ and $B$ are disjoint when their intersection is the empty set, written

$$
A \cap B = \varnothing
$$

The symbol $\cap$ means "intersection," the set of elements common to both, and $\varnothing$ is the empty set, which contains nothing. So the defining condition says that there is no element $x$ with $x \in A$ and $x \in B$ at the same time; every element of $A$ lies outside $B$, and every element of $B$ lies outside $A$. Disjointness is about having nothing in common, not about the sets being empty or small: two large sets can still be disjoint as long as no element appears in both. If a pair of sets does share at least one element, they are called overlapping or intersecting rather than disjoint.

**Example 1: disjoint finite sets of numbers.** Suppose $A = \{1, 2, 3\}$ and $B = \{4, 5, 6\}$. Check whether any element of $A$ also belongs to $B$: the element $1$ is not in $B$, the element $2$ is not in $B$, and the element $3$ is not in $B$. Since no element is shared, the intersection is empty, so

$$
A \cap B = \varnothing
$$

and the pair is disjoint. By contrast, if $C = \{3, 7, 8\}$, then $A$ and $C$ share the element $3$, so $A \cap C = \{3\}$, which is not empty; the pair $A$ and $C$ is therefore not disjoint. This shows that a single shared element is enough to prevent disjointness.

**Example 2: disjoint intervals and a pair that is not disjoint.** Suppose $A = [1, 3]$ and $B = [5, 7]$, two intervals of real numbers. A number in $A$ must be between $1$ and $3$, while a number in $B$ must be between $5$ and $7$, so no number can satisfy both requirements at once. The intervals do not overlap, and

$$
A \cap B = \varnothing
$$

so the pair is disjoint. If instead $B = [3, 7]$, the number $3$ belongs to both intervals, because $3$ is an endpoint included in each, so $A \cap B = \{3\}$ and the pair is not disjoint. If the endpoint were excluded, as in $B = (3, 7]$, then $3$ would not belong to $B$ and the two intervals would again be disjoint. This shows that disjointness of intervals depends on whether the endpoints overlap and whether those endpoints are included.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
