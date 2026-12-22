+++
title = "Interval Notation"
description = ""
date = 2026-12-21T09:10:08-08:00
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
variation = "notation"
subjects = ["mathematical-notation","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how interval notation compactly describes a continuous set of real numbers by listing endpoints with brackets or parentheses to show whether each endpoint is included or excluded—square brackets for included endpoints, parentheses for excluded ones, and parentheses always at infinity—as shown through examples of a bounded interval with mixed endpoint inclusion and unbounded intervals compared with set-builder notation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Interval notation is a shorthand way of writing a continuous set of real numbers by listing its endpoints and using brackets or parentheses to show whether each endpoint is included or excluded. Its general mathematical forms are

\[
[a, b], \quad (a, b), \quad [a, b), \quad (a, b], \quad (-\infty, b], \quad [a, \infty)
\]

where a square bracket means the endpoint is included in the set, a parenthesis means the endpoint is excluded, and the symbols \(-\infty\) and \(\infty\) always take parentheses because infinity is never reached. The notation is read from left to right, with the smaller endpoint first and the larger endpoint second, and the type of bracket at each end tells whether the inequality at that end is \( \le \) or \( \ge \) for an included endpoint or \( < \) or \( > \) for an excluded one.

**Example 1: a bounded interval with mixed endpoint inclusion.** The interval

\[
[-3, 5)
\]

represents the set of all real numbers \(x\) satisfying \(-3 \le x < 5\). The bracket at \( -3 \) shows that \( -3 \) is included, while the parenthesis at 5 shows that 5 is excluded. On the number line it is drawn with a solid dot at \( -3 \), an open circle at 5, and shading between them, so numbers such as \( -3 \), 0, and 4.9 belong to the interval while 5 does not.

**Example 2: unbounded intervals and a comparison with set-builder notation.** The interval

\[
(2, \infty)
\]

represents the set of all real numbers \(x\) satisfying \(x > 2\), with 2 excluded because of the parenthesis and the set extending without bound to the right because infinity always takes a parenthesis. The same set in set-builder notation is

\[
\{x \mid x > 2\}
\]

which says "the set of all \(x\) such that \(x\) is greater than 2." Similarly, the interval \((-\infty, 4]\) represents all real numbers \(x\) satisfying \(x \le 4\), with 4 included because of the bracket and the set extending without bound to the left.

In both examples the interval notation compactly describes a continuous set of real numbers, with the bracket or parenthesis at each endpoint showing whether that endpoint is included or excluded. Bounded intervals have two finite endpoints, while unbounded intervals use infinity with a parenthesis on the unbounded side. The notation corresponds directly to inequalities and to set-builder notation, and the same set can be written in any of these forms. When these features are read correctly, interval notation describes a set of real numbers accurately and its graph on the number line is clear.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
