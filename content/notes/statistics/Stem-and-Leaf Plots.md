+++
title = "Stem-and-Leaf Plots"
description = ""
date = 2026-12-29T09:04:10-08:00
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
variation = "graph"
subjects = ["statistics","arithmetic"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a stem-and-leaf plot organizes numerical data by splitting each observation into a stem—usually the leading digit or digits—and a leaf—the final digit—so that every individual data value is retained rather than grouped into a range, with the stems listed in order and the leaves for each stem written next to it, usually in increasing order, so the plot shows the shape of the distribution while preserving the exact values, and with a key explaining how to read the plot, such as "\(3 \mid 2\) means \(32\)." Apply the procedure by choosing a stem and leaf split, listing the stems in order, writing each leaf next to its stem in increasing order, including a key, and then reading the plot to describe the range, the most common values, and the overall shape of the distribution.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A stem-and-leaf plot is a way to organize numerical data by splitting each observation into a stem and a leaf: the stem is usually the leading digit or digits, and the leaf is the final digit, so every individual data value is retained rather than grouped into a range. The stems are listed in order, and the leaves for each stem are written next to it, usually in increasing order, so the plot shows the shape of the distribution while preserving the exact values. A key explains how to read the plot, such as "\(3 \mid 2\) means \(32\)."

**Example 1: Constructing a stem-and-leaf plot for test scores.** Suppose the test scores are \(52, 58, 61, 64, 67, 70, 72, 75, 78, 81, 83, 86, 89, 92,\) and \(96\). First choose the tens digit as the stem and the ones digit as the leaf, and list the stems in increasing order: \(5, 6, 7, 8, 9\). Next place each leaf next to its stem, in increasing order: for stem \(5\), the leaves are \(2\) and \(8\); for stem \(6\), the leaves are \(1, 4,\) and \(7\); for stem \(7\), the leaves are \(0, 2, 5,\) and \(8\); for stem \(8\), the leaves are \(1, 3, 6,\) and \(9\); and for stem \(9\), the leaves are \(2\) and \(6\). The stem-and-leaf plot is:

\[
\begin{array}{c|l}
\text{Stem} & \text{Leaves} \\
\hline
5 & 2\ 8 \\
6 & 1\ 4\ 7 \\
7 & 0\ 2\ 5\ 8 \\
8 & 1\ 3\ 6\ 9 \\
9 & 2\ 6
\end{array}
\]

Key: \(5 \mid 2\) means \(52\). Reading the plot, the scores range from \(52\) to \(96\), the most common stems are \(7\) and \(8\), each containing four scores, and the leaves show that the scores are spread fairly evenly across the \(50\)s through the \(90\)s.

**Example 2: Constructing a stem-and-leaf plot for commute times.** Suppose the daily commute times in minutes are \(12, 18, 24, 30, 31, 35, 42, 47, 47, 55, 58,\) and \(63\). First choose the tens digit as the stem and the ones digit as the leaf, and list the stems in increasing order: \(1, 2, 3, 4, 5, 6\). Next place each leaf next to its stem, in increasing order: for stem \(1\), the leaves are \(2\) and \(8\); for stem \(2\), the leaf is \(4\); for stem \(3\), the leaves are \(0, 1,\) and \(5\); for stem \(4\), the leaves are \(2, 7,\) and \(7\); for stem \(5\), the leaves are \(5\) and \(8\); and for stem \(6\), the leaf is \(3\). The stem-and-leaf plot is:

\[
\begin{array}{c|l}
\text{Stem} & \text{Leaves} \\
\hline
1 & 2\ 8 \\
2 & 4 \\
3 & 0\ 1\ 5 \\
4 & 2\ 7\ 7 \\
5 & 5\ 8 \\
6 & 3
\end{array}
\]

Key: \(1 \mid 2\) means \(12\). Reading the plot, the commute times range from \(12\) to \(63\) minutes, the repeated leaf \(7\) in stem \(4\) shows that \(47\) minutes occurs twice, and half of the commute times are in the \(30\)s and \(40\)s, with fewer observations toward both the shorter and longer commute times. In both examples, the key steps are to choose a stem and leaf split, list the stems in order, write each leaf next to its stem in increasing order, include a key, and then read the plot to describe the range, the most common values, and the overall shape of the distribution.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
