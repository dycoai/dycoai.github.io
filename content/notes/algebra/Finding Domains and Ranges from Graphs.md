+++
title = "Finding Domains and Ranges from Graphs"
description = ""
date = 2026-12-26T14:56:14-08:00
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
variation = "procedure"
subjects = ["algebra","precalculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to determine the domain and range of a function from its graph—the domain is the set of all horizontal coordinates \\(x\\) representing possible inputs, and the range is the set of all vertical coordinates \\(y\\) representing attained outputs—by examining the graph from left to right for the domain and from bottom to top for the range. Recognize how solid dots, open circles, and arrowheads indicate endpoint inclusion, exclusion, and indefinite continuation, while accounting for whether an excluded coordinate occurs elsewhere on the graph. Understand how to express the domain and range using interval notation, with square brackets for included boundaries, parentheses for excluded boundaries, and infinity symbols for unbounded intervals, as shown through worked examples of a line segment with one included and one excluded endpoint and an upward-opening parabola with unrestricted and restricted domains.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Finding the domain and range from a graph means identifying the input and output values represented by the graph. The domain is the set of all input values, so it is found by looking at how far the graph extends left and right along the horizontal axis. The range is the set of all output values, so it is found by looking at how far the graph extends down and up along the vertical axis. Each point $(x, y)$ on the graph contributes its horizontal coordinate $x$ to the domain and its vertical coordinate $y$ to the range, so the domain collects the horizontal positions of all points and the range collects their heights. Endpoint inclusion matters: a solid dot indicates that a point is included in the graph, while an open circle indicates that a point is excluded. However, the corresponding coordinate may still belong to the domain or range if it occurs elsewhere on the graph. In interval notation, use square brackets for included boundaries and parentheses for excluded boundaries. Arrowheads indicate that the graph continues indefinitely in the indicated direction. When the graph extends without bound horizontally or vertically, use $-\infty$ or $\infty$ in the corresponding interval, always with parentheses because infinity is not an attainable real value.

**Worked example 1: a line segment with one solid and one open endpoint.** Suppose a clearly labeled graph shows a straight line segment that starts at a solid dot at $(-3, -1)$ and ends at an open circle at $(4, 5)$. The task is to find the domain and range.

Step 1 — Find the domain by reading left to right. The left-hand boundary is at $x = -3$, marked with a solid dot, so $-3$ is included. The right-hand boundary is at $x = 4$, marked with an open circle, so $4$ is excluded. Every x-value in between is used by some point on the segment, and $4$ does not occur anywhere else on the graph, so

$$
\text{domain} = [-3, 4)
$$

Step 2 — Find the range by reading bottom to top. The lower boundary is at $y = -1$, marked with a solid dot, so $-1$ is included. The upper boundary is at $y = 5$, which is excluded because the endpoint is an open circle. Every y-value in between is attained somewhere along the rising segment, and $5$ does not occur elsewhere, so

$$
\text{range} = [-1, 5)
$$

Step 3 — Check the bracket and parenthesis placement. The square bracket indicates the included boundary, while the parenthesis indicates the excluded boundary, matching the endpoints exactly.

**Worked example 2: an upward-opening parabola with unrestricted and restricted domains.** Suppose a clearly labeled graph shows an upward-opening parabola with its vertex at $(1, -4)$, passing through $(0, -2)$ and $(2, -2)$, with arrowheads on both ends indicating the curve continues forever upward and outward. The task is to find the domain and range.

Step 1 — Find the domain by reading left to right. The arrowheads show the two arms spread outward without stopping in either direction, so every real number appears as an x-coordinate somewhere on the curve. Therefore

$$
\text{domain} = (-\infty, \infty)
$$

Step 2 — Find the range by reading bottom to top. The lowest point on the graph is the vertex at height $y = -4$, and the vertex is an actual point on the curve, so $-4$ is included. Both arms rise forever, so the heights run through every value from $-4$ upward without an upper limit, giving

$$
\text{range} = [-4, \infty)
$$

Step 3 — Note how a restricted domain changes the answer. If the graph were restricted to the interval $[0, 4]$ with solid dots at both endpoints, the domain would become $[0, 4]$. The equation of the parabola is $y = 2(x - 1)^2 - 4$, so evaluating at the endpoints gives $y = -2$ at $x = 0$ and

$$
y = 2(4 - 1)^2 - 4 = 18 - 4 = 14
$$

at $x = 4$. Since the vertex at $(1, -4)$ is still included, the minimum output is $-4$ and the maximum output is $14$. Therefore, the range of the restricted graph is

$$
[-4, 14]
$$

This shows that the domain and range depend on the portion of the graph included in the function, and that merely displaying a smaller viewing window does not by itself restrict the domain.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
