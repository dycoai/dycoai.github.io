+++
title = "Finding Absolute Extrema from Graphs"
description = ""
date = 2026-12-26T14:38:49-08:00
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
subjects = ["precalculus","algebra","calculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how to find absolute extrema from the graph of a function over a specified domain or interval—the absolute maximum is the greatest attained function value, and the absolute minimum is the least attained function value—by examining the relevant portion of the graph, identifying peaks, valleys, and included endpoints, and comparing their \\(y\\)-coordinates to determine the greatest and least outputs and the inputs at which they occur. Recognize that an absolute extremum may occur at multiple inputs, that excluded endpoints cannot serve as locations of absolute extrema, and that a limiting value that is approached but never attained cannot be an absolute extremum, as shown through worked examples of a quadratic function on a closed interval and a cubic function on open intervals illustrating how endpoint inclusion and interval selection affect the existence of absolute extrema.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Finding absolute extrema from a graph means identifying the highest and lowest function values that are actually attained over a specified domain or interval. The absolute maximum is the greatest output the function reaches on that interval, and the absolute minimum is the least output it reaches; both are read as heights on the vertical axis. The phrase "attained" is the key condition: the graph must actually touch that height somewhere within the specified interval, so a height the curve only approaches but never reaches does not count. The interval also matters, because the same graph can have different absolute extrema on different intervals, and an endpoint may hold the highest or lowest value when the curve keeps rising or falling beyond it. To find them, scan the portion of the graph over the stated interval, note every peak, valley, and endpoint on that portion, and compare their heights to pick the largest and smallest.

**Worked example 1: a parabola on a closed interval.** Suppose the graph of $f(x) = x^2 - 4x + 3$ is shown on the interval $[0, 4]$, with labeled points at $(0, 3)$, $(1, 0)$, $(2, -1)$, $(3, 0)$, and $(4, 3)$. The graph is an upward-opening parabola with its lowest point at $(2, -1)$.

Step 1 — Identify the interval and the portion of the graph. The specified interval is $[0, 4]$, so only the part of the curve between $x = 0$ and $x = 4$ is considered, including both endpoints.

Step 2 — List the candidate points. On this portion, the candidates are the two endpoints $(0, 3)$ and $(4, 3)$ and the valley at $(2, -1)$. The points $(1, 0)$ and $(3, 0)$ are on the curve but are neither peaks nor valleys, so they cannot be extrema.

Step 3 — Compare the heights for the maximum. The endpoint heights are $3$ and $3$, while the valley height is $-1$. The greatest height is $3$, attained at both $x = 0$ and $x = 4$, so

$$
\text{absolute maximum} = 3 \text{ at } x = 0 \text{ and } x = 4
$$

Step 4 — Compare the heights for the minimum. The least height is $-1$, attained at the valley $x = 2$, so

$$
\text{absolute minimum} = -1 \text{ at } x = 2
$$

Both extrema are attained, and the maximum happens to occur twice, which is allowed.

**Worked example 2: an open interval and a graph with no attained maximum.** Suppose the graph of $g(x) = x^3 - 3x$ is shown on the open interval $(-2, 2)$, with labeled points at $(-2, -2)$, $(-1, 2)$, $(0, 0)$, $(1, -2)$, and $(2, 2)$. The curve rises to a peak at $(-1, 2)$, falls to a valley at $(1, -2)$, and has endpoints that are not included because the interval is open.

Step 1 — Identify the interval and what is excluded. The interval is $(-2, 2)$, written with parentheses, so the endpoints $x = -2$ and $x = 2$ are not part of the domain and the points $(-2, -2)$ and $(2, 2)$ cannot be used as extrema.

Step 2 — List the candidate points inside the interval. The usable candidates are the peak $(-1, 2)$, the valley $(1, -2)$, and the crossing $(0, 0)$. The crossing is neither a peak nor a valley, so it cannot be an extremum.

Step 3 — Compare the heights for the minimum. The valley height is $-2$, and as the curve approaches $x = 1$ from either side it actually reaches that height, so

$$
\text{absolute minimum} = -2 \text{ at } x = 1
$$

Step 4 — Compare the heights for the maximum. The peak height is $2$ at $x = -1$, but the curve also climbs toward height $2$ as $x$ approaches the excluded right endpoint $x = 2$. Since $x = 2$ is not in the interval, the height $2$ there is never attained, and no point inside the interval reaches a height of $2$ or more except the peak at $x = -1$, which does reach $2$. Checking carefully, the peak at $(-1, 2)$ is inside the interval and does attain height $2$, so

$$
\text{absolute maximum} = 2 \text{ at } x = -1
$$

Step 5 — Note the contrast with a truly unattained extreme. If the interval had been $(0, 2)$ instead, the peak at $x = -1$ would be excluded too, and the curve would climb toward height $2$ as $x$ approaches $2$ without ever reaching it; in that case the graph would have no absolute maximum, showing that an extreme value counts only when the curve actually touches that height somewhere in the specified interval.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
