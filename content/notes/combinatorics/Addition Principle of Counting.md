+++
title = "Addition Principle of Counting"
description = ""
date = 2026-12-30T09:09:38+08:00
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
variation = ""
subjects = ["combinatorics","discrete-mathematics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand that the addition principle of counting states that if a task can be done in one of several mutually exclusive ways—meaning exactly one of the cases occurs and no two cases can happen at the same time—then the total number of ways to do the task is the sum of the numbers of ways in each case, written as \(n_1 + n_2 + \cdots + n_k = \sum_{i=1}^{k} n_i\) when case \(1\) has \(n_1\) outcomes, case \(2\) has \(n_2\) outcomes, and so on through case \(k\) with \(n_k\) outcomes, with the cases not overlapping. Recognize that you add the counts of the separate cases because the cases partition the possibilities, so no outcome is counted twice. Apply the procedure by confirming that the cases are mutually exclusive, counting the number of outcomes in each case, and then adding the counts together to get the total number of outcomes.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The addition principle of counting states that if a task can be done in one of several mutually exclusive ways—meaning exactly one of the cases occurs and no two cases can happen at the same time—then the total number of ways to do the task is the sum of the numbers of ways in each case. In general mathematical form, if case \(1\) has \(n_1\) outcomes, case \(2\) has \(n_2\) outcomes, and so on through case \(k\) with \(n_k\) outcomes, and the cases do not overlap, then the total number of outcomes is

\[
n_1 + n_2 + \cdots + n_k = \sum_{i=1}^{k} n_i.
\]

In words, you add the counts of the separate cases because the cases partition the possibilities, so no outcome is counted twice.

**Example 1: Counting travel options by mutually exclusive routes.** Suppose a student can travel from home to school either by bus or by train, and the bus has \(4\) different routes while the train has \(3\) different routes. First identify the cases: traveling by bus and traveling by train are mutually exclusive, since a trip uses one mode or the other, not both. Next count the outcomes in each case: \(n_1 = 4\) for bus routes and \(n_2 = 3\) for train routes. Apply the addition principle:

\[
\text{total routes} = n_1 + n_2 = 4 + 3 = 7.
\]

So there are \(7\) possible travel options in total, and no route is counted twice because the two cases do not overlap.

**Example 2: Counting choices from disjoint categories.** Suppose a cafeteria offers a lunch special that includes exactly one item chosen from one of three categories: \(5\) sandwich choices, \(3\) salad choices, or \(2\) soup choices, and a customer picks one item from exactly one category. First identify the cases: sandwich, salad, and soup are mutually exclusive because exactly one category is chosen. Next count the outcomes in each case: \(n_1 = 5\), \(n_2 = 3\), and \(n_3 = 2\). Apply the addition principle:

\[
\text{total choices} = n_1 + n_2 + n_3 = 5 + 3 + 2 = 10.
\]

So there are \(10\) possible lunch choices in total. In both examples, the key steps are to confirm that the cases are mutually exclusive, count the number of outcomes in each case, and then add the counts together to get the total number of outcomes.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]