+++
title = "Common Elements"
description = ""
date = 2026-12-27T06:54:00-08:00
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
subjects = ["set-theory","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what common elements of sets are—individual elements that belong simultaneously to every given set, so an element \\(x\\) is common to sets \\(A\\) and \\(B\\) if both \\(x\in A\\) and \\(x\in B\\). Recognize that the intersection \\(A\cap B=\\{x:x\in A\text{ and }x\in B\\}\\) is the set containing all common elements, and that the intersection is the empty set \\(\varnothing\\) when no common elements exist. Understand how to identify common elements by checking simultaneous membership in two or more sets and determining the overlapping portions of intervals while accounting for endpoint inclusion and exclusion, as shown through examples involving two finite sets, three finite sets, and overlapping intervals of real numbers.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A common element of two or more sets is a value that belongs to all of the sets at the same time. If $x$ is a common element of sets $A$ and $B$, then $x \in A$ and $x \in B$ are both true; the membership is simultaneous, not one after the other. The collection of all such common elements is exactly the intersection of the sets, written

$$
A \cap B = \{x : x \in A \text{ and } x \in B\}
$$

So the common elements are the individual members that make up the intersection, and the intersection is the set that gathers them together. If no value belongs to all the sets, then there are no common elements and the intersection is the empty set $\varnothing$. The same idea extends to three or more sets: a common element of $A$, $B$, and $C$ must satisfy $x \in A$, $x \in B$, and $x \in C$ all at once, and the set of all such elements is $A \cap B \cap C$.

**Example 1: common elements of two finite sets.** Suppose $A = \{2, 4, 6, 8\}$ and $B = \{4, 6, 10, 12\}$. To find the common elements, check each member of $A$ for membership in $B$: the element $2$ is not in $B$, the element $4$ is in $B$, the element $6$ is in $B$, and the element $8$ is not in $B$. The values $4$ and $6$ satisfy simultaneous membership, so they are the common elements, and gathering them gives the intersection

$$
A \cap B = \{4, 6\}
$$

The elements $10$ and $12$ belong only to $B$, so they are not common elements. If instead $C = \{1, 3, 5\}$, then no member of $A$ appears in $C$, so $A$ and $C$ have no common elements and $A \cap C = \varnothing$.

**Example 2: common elements of three sets and of overlapping intervals.** Suppose $A = \{1, 2, 3, 4\}$, $B = \{2, 3, 4, 5\}$, and $C = \{3, 4, 6\}$. A common element must belong to all three sets at once. Checking the candidates: $1$ is only in $A$, $2$ is in $A$ and $B$ but not in $C$, $3$ is in all three, $4$ is in all three, $5$ is only in $B$, and $6$ is only in $C$. The common elements are $3$ and $4$, so

$$
A \cap B \cap C = \{3, 4\}
$$

For intervals, suppose $A = [1, 6]$ and $B = [4, 9]$. A common element must be at least $1$ and at most $6$, and also at least $4$ and at most $9$. The values satisfying both requirements at once run from $4$ to $6$, so the common elements form the intersection

$$
A \cap B = [4, 6]
$$

with both endpoints included because each belongs to both intervals. If $B = (4, 9]$, then $4$ is excluded from $B$ and is no longer a common element, leaving $A \cap B = (4, 6]$. This shows that common elements are exactly the values passing every membership test simultaneously, and the intersection simply collects them.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
