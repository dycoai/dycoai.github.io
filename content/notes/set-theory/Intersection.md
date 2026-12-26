+++
title = "Intersection"
description = ""
date = 2026-12-27T06:39:57-08:00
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
subjects = ["set-theory","geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what the intersection of sets is—the set of elements common to two or more sets, expressed mathematically for two sets \\(A\\) and \\(B\\) as \\(A\cap B=\\{x:x\in A\text{ and }x\in B\\}\\), meaning that an element belongs to the intersection only if it belongs to every set involved. Recognize that sets with no common elements are called disjoint sets and that their intersection is the empty set \\(\varnothing\\). Understand how to determine the intersection of sets by checking element membership and how to find the overlapping portion of intervals on the number line, accounting for endpoint inclusion and exclusion, as shown through worked examples involving finite sets of numbers and intervals with overlapping or disjoint boundaries.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Intersection is the operation that collects the elements shared by two or more sets. For two sets $A$ and $B$, the intersection is written $A \cap B$ and is defined by

$$
A \cap B = \{x : x \in A \text{ and } x \in B\}
$$

The symbol $\cap$ is read "intersection," and the definition says that an element $x$ belongs to $A \cap B$ exactly when it belongs to both $A$ and $B$ at the same time. If an element is in only one of the sets, it is not in the intersection. The same idea extends to three or more sets: $A \cap B \cap C$ consists of elements that belong to all of them. When two sets share no elements, their intersection is the empty set, written $\varnothing$, and the sets are called disjoint.

**Example 1: intersection of two small sets.** Suppose $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5, 6\}$. To find $A \cap B$, check each element of $A$ for membership in $B$: the element $1$ is not in $B$, the element $2$ is not in $B$, the element $3$ is in $B$, and the element $4$ is in $B$. The shared elements are $3$ and $4$, so

$$
A \cap B = \{3, 4\}
$$

The elements $5$ and $6$ belong only to $B$, so they are not included. As a check with a disjoint pair, if $C = \{7, 8\}$, then $A \cap C$ has no common elements and

$$
A \cap C = \varnothing
$$

which shows that an intersection can be empty.

**Example 2: intersection of intervals on the number line.** Suppose $A = [1, 5]$ and $B = [3, 7]$, two intervals of real numbers. The intersection $A \cap B$ consists of the numbers that lie in both intervals at once: a number must be at least $1$ and at most $5$, and also at least $3$ and at most $7$. The overlap begins at the larger of the two left endpoints, $3$, and ends at the smaller of the two right endpoints, $5$, so

$$
A \cap B = [3, 5]
$$

Both endpoints $3$ and $5$ are included because each is included in both original intervals. If instead $B = (3, 7]$, with $3$ excluded, then $3$ would not belong to $B$ and would drop out of the intersection, giving $A \cap B = (3, 5]$. And if the intervals did not overlap, for instance $A = [1, 2]$ and $B = [5, 7]$, then no number lies in both, so $A \cap B = \varnothing$. This shows how intersection picks out the overlapping portion of two intervals and how endpoint inclusion carries through from the original sets.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
