+++
title = "Vector Concatenation"
description = ""
date = 2026-12-30T07:17:32-08:00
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
variation = "operation"
subjects = ["linear-algebra","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that vector concatenation joins two or more vectors end to end to form a single longer vector while keeping the components of each original vector in the same order: if \(u = (u_1, u_2, \ldots, u_m)\) has \(m\) components and \(v = (v_1, v_2, \ldots, v_n)\) has \(n\) components, then their concatenation is \((u, v) = (u_1, u_2, \ldots, u_m, v_1, v_2, \ldots, v_n)\), listing all components of \(u\) followed by all components of \(v\), so the resulting vector has \(m + n\) components and the dimensions of the constituent vectors add together to determine the dimension of the result. Apply the procedure by counting the components of each constituent vector, adding those counts to find the dimension of the result, and then writing the components in sequence without changing their order.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Vector concatenation is an operation that joins two or more vectors end to end to form a single longer vector, keeping the components of each original vector in the same order. In general mathematical form, if \(u = (u_1, u_2, \ldots, u_m)\) has \(m\) components and \(v = (v_1, v_2, \ldots, v_n)\) has \(n\) components, then their concatenation is the vector

\[
(u, v) = (u_1, u_2, \ldots, u_m, v_1, v_2, \ldots, v_n),
\]

which lists all components of \(u\) followed by all components of \(v\). In words, concatenation stacks the vectors in sequence, so the resulting vector has \(m + n\) components; the dimensions of the constituent vectors add together to determine the dimension of the result.

**Example 1: Concatenating two vectors of different lengths.** Suppose

\[
u = (3, 5), \qquad v = (7, 2, 9).
\]

First note the dimensions: \(u\) has \(2\) components and \(v\) has \(3\) components, so the concatenated vector will have \(2 + 3 = 5\) components. Next write the components of \(u\) in order, followed by the components of \(v\) in order:

\[
(u, v) = (3, 5, 7, 2, 9).
\]

So the concatenation is a \(5\)-component vector, and the first two entries come from \(u\) while the last three come from \(v\).

**Example 2: Concatenating three vectors in sequence.** Suppose

\[
u = (1, 4), \qquad v = (-2, 0, 6), \qquad w = (8).
\]

First note the dimensions: \(u\) has \(2\) components, \(v\) has \(3\) components, and \(w\) has \(1\) component, so the concatenated vector will have \(2 + 3 + 1 = 6\) components. Next join the vectors in the stated order, listing the components of \(u\), then \(v\), then \(w\):

\[
(u, v, w) = (1, 4, -2, 0, 6, 8).
\]

So the concatenation is a \(6\)-component vector, with the first two entries from \(u\), the next three from \(v\), and the last entry from \(w\). In both examples, the key steps are to count the components of each constituent vector, add those counts to find the dimension of the result, and then write the components in sequence without changing their order.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
