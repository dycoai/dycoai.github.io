+++
title = "Evaluating Functions Using Tables"
description = ""
date = 2026-12-26T14:10:12-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to evaluate a function using a table of function values by locating the given input \\(x\\) in the input column and reading across the same row to identify its corresponding output \\(f(x)\\)—so each row represents an input-output pair, and each input corresponds to exactly one output—and how to reverse this process when an output is given by locating the value in the output column and identifying the corresponding input or inputs, as shown through two worked examples involving the evaluation of function values at specified inputs and the determination of an input from a given output.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
To evaluate a function using a table, you use the table as a lookup chart. A function table has two columns: one lists the input values (usually called \(x\)), and the other lists the corresponding output values (usually called \(f(x)\) or \(y\)). Each row pairs one input with exactly one output, so corresponding values are found by locating the input you are given in the input column and then reading across the same row to the matching value in the output column. The table already did the "computing" for you—your job is simply to find the right row and match the two sides.

**Example 1:** Evaluate \(f(3)\) using this table.

| \(x\) | \(f(x)\) |
|---|------|
| 0 | 5 |
| 1 | 3 |
| 2 | 1 |
| 3 | −1 |
| 4 | −3 |

Step one: identify the input. The notation \(f(3)\) tells you the input is \(x = 3\). Step two: locate \(3\) in the input column. It appears in the fourth row. Step three: move across that same row to the output column, which gives \(-1\). Therefore,

$$f(3) = -1$$

A quick check: every input in this table drops the output by 2, so the pairing is consistent with the table's pattern.

**Example 2:** Using the same table, find the input \(x\) for which \(f(x) = 1\), and also evaluate \(g(2)\) using the second table below.

| \(x\) | \(g(x)\) |
|---|------|
| −1 | 4 |
| 0 | 1 |
| 1 | 0 |
| 2 | 3 |
| 3 | 9 |

For the first question, the given value \(f(x) = 1\) is an output, so you work the table in reverse. Step one: find \(1\) in the output column of the first table—it sits in the third row. Step two: read back across that row to the input column, which gives \(x = 2\). Thus \(f(2) = 1\). For the second question, start again with the input: \(g(2)\) means \(x = 2\) in the second table. Step one: locate \(2\) in the input column of the second table—fourth row. Step two: read across to the output column, which gives \(3\). So

$$g(2) = 3$$

The key habit in both examples is the same: inputs are read left to right, and outputs are matched on the same row. When the output is given instead, you reverse the process—find the output first, then read back to its input.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
