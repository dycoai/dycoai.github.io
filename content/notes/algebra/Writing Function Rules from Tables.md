+++
title = "Writing Function Rules from Tables"
description = ""
date = 2026-12-29T09:49:12-08:00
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
subjects = ["algebra","precalculus","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that to write a function rule from a table of values you look for a pattern mapping each input \(x\) to its output \(y\): first check whether the outputs change by a constant amount when the inputs change by a constant amount, which suggests a linear relationship; next check whether the ratio \(y/x\) is constant for nonzero inputs, which suggests a proportional relationship, or whether the ratio between consecutive outputs is constant for equally spaced inputs, which suggests an exponential relationship; finally, test each candidate rule against every input-output pair in the table. Recognize that unless stated otherwise a standard assumption is that the rule has a simple form—often linear, \(y = mx + b\)—so the procedure is to find the constant rate of change \(m\) and then the \(y\)-intercept \(b\), the output when \(x = 0\), but this assumption should be checked against the data and not imposed when the pattern suggests another form, since a rule is correct only if it reproduces every input-output pair in the table. Apply the procedure by examining the table for a constant difference, a constant ratio for nonzero inputs, or a constant ratio between consecutive outputs, proposing a rule of the matching form, determining its constants from the table, and then verifying that the rule reproduces every given input-output pair.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
To write a function rule from a table of values, look for a pattern that maps each input \(x\) to its output \(y\). First, check whether the outputs change by a constant amount when the inputs change by a constant amount, which suggests a linear relationship. Next, check whether the ratio \(y/x\) is constant for nonzero inputs, which suggests a proportional relationship, or whether the ratio between consecutive outputs is constant for equally spaced inputs, which suggests an exponential relationship. Finally, test each candidate rule against every input-output pair in the table. Unless stated otherwise, a standard assumption is that the rule has a simple form—often linear, \(y = mx + b\)—so the procedure is to find the constant rate of change \(m\) and then the \(y\)-intercept \(b\), which is the output when \(x = 0\); this assumption should be checked against the data and not imposed when the pattern suggests another form. A rule is correct only if it reproduces every input-output pair in the table.

**Example 1: Writing a linear function rule from a table.** Suppose the table of values is

\[
\begin{array}{c|cccc}
x & 1 & 2 & 3 & 4 \\
\hline
y & 5 & 8 & 11 & 14
\end{array}
\]

First check whether the outputs change by a constant amount as the inputs increase by \(1\). From \(x = 1\) to \(x = 2\), the change is \(8 - 5 = 3\); from \(x = 2\) to \(x = 3\), the change is \(11 - 8 = 3\); and from \(x = 3\) to \(x = 4\), the change is \(14 - 11 = 3\). The constant change of \(3\) per unit increase in \(x\) is the slope, so \(m = 3\). Next find the \(y\)-intercept \(b\), which is the output when \(x = 0\), by writing \(y = 3x + b\) and substituting a table pair, such as \((1, 5)\):

\[
5 = 3(1) + b.
\]

Subtract \(3\) from both sides:

\[
b = 2.
\]

So the candidate rule is

\[
y = 3x + 2.
\]

Now verify the rule against every pair in the table. For \(x = 1\), \(3(1) + 2 = 5\); for \(x = 2\), \(3(2) + 2 = 8\); for \(x = 3\), \(3(3) + 2 = 11\); and for \(x = 4\), \(3(4) + 2 = 14\). All four pairs match, so the rule \(y = 3x + 2\) is consistent with the data.

**Example 2: Writing a rule when the pattern is not linear.** Suppose the table of values is

\[
\begin{array}{c|cccc}
x & 1 & 2 & 3 & 4 \\
\hline
y & 2 & 4 & 8 & 16
\end{array}
\]

First check for a constant difference: the outputs change by \(2\), then \(4\), then \(8\), so the difference is not constant, and a linear rule \(y = mx + b\) does not fit. Next check for a constant ratio between consecutive outputs, since the inputs are equally spaced: \(4/2 = 2\), \(8/4 = 2\), and \(16/8 = 2\), so each output is \(2\) times the previous output. This suggests an exponential rule of the form \(y = a \cdot 2^{x-1}\), where \(a\) is the first output. Since the first output at \(x = 1\) is \(2\), we have \(a = 2\), giving

\[
y = 2 \cdot 2^{x-1}.
\]

Now verify the rule against every pair in the table. For \(x = 1\), \(2 \cdot 2^{0} = 2 \cdot 1 = 2\); for \(x = 2\), \(2 \cdot 2^{1} = 2 \cdot 2 = 4\); for \(x = 3\), \(2 \cdot 2^{2} = 2 \cdot 4 = 8\); and for \(x = 4\), \(2 \cdot 2^{3} = 2 \cdot 8 = 16\). All four pairs match, so the rule \(y = 2 \cdot 2^{x-1}\) is consistent with the data. In both examples, the key steps are to examine the table for a constant difference, a constant ratio for nonzero inputs, or a constant ratio between consecutive outputs, propose a rule of the matching form, determine its constants from the table, and then verify that the rule reproduces every given input-output pair.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
