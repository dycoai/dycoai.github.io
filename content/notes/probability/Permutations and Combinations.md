+++
title = "Permutations and Combinations"
description = ""
date = 2026-12-15T09:14:24+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "comparison"
subjects = ["probability","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[task-instruction title="Task Instruction"]
Define permutations and combinations, providing their general forms and concise explanations in the opening paragraphs. In the following paragraphs, provide two worked examples that illustrate how they differ, with concise explanations of each calculation step. Present individual variables and short mathematical expressions inline within the prose, while displaying longer mathematical expressions and calculation steps on separate, centered lines. Write for readers with little background in college-level mathematics.
[/task-instruction]


[learning-task title="Learning Task"]
Understand what permutations and combinations are, how they differ based on whether order matters, and what their general forms look like; then explore this distinction through worked examples that show how to identify which counting method applies and carry out the calculation step by step.
[/learning-task]

[llm-response title="LLM Response - DeepSeek"]
Permutations and combinations are counting methods for choosing items from a group, and the difference is whether the order of the chosen items matters. A permutation counts arrangements where order matters, such as ranking three runners or forming a three-letter code, and its general form is

\[
P(n, r) = \frac{n!}{(n - r)!}
\]

where \( n \) is the total number of items and \( r \) is the number chosen. A combination counts selections where order does not matter, such as choosing three people for a committee, and its general form is

\[
C(n, r) = \frac{n!}{r!(n - r)!}
\]

where the extra \( r! \) in the denominator divides out the different orderings of the same selection. The symbol \( n! \), read as "\( n \) factorial," means the product of all whole numbers from \( n \) down to 1, so \( 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120 \). In short, permutations count ordered arrangements while combinations count unordered groups, so there are always more permutations than combinations for the same \( n \) and \( r \).

**Worked example 1: choosing and arranging 3 runners from 5, where order matters.**

Step 1 — Identify the type of problem. Ranking the top three runners means the order matters, since first, second, and third place are distinct, so this is a permutation with \( n = 5 \) and \( r = 3 \).

Step 2 — Apply the permutation formula:

\[
P(5, 3) = \frac{5!}{(5 - 3)!} = \frac{5!}{2!}
\]

Step 3 — Compute the factorials. Since \( 5! = 120 \) and \( 2! = 2 \), substituting gives

\[
P(5, 3) = \frac{120}{2} = 60
\]

So there are 60 different ordered finishes for the top three places.

**Worked example 2: choosing 3 committee members from 5, where order does not matter.**

Step 1 — Identify the type of problem. A committee is a group with no ranking, so the order does not matter, making this a combination with \( n = 5 \) and \( r = 3 \).

Step 2 — Apply the combination formula:

\[
C(5, 3) = \frac{5!}{3!(5 - 3)!} = \frac{5!}{3! \cdot 2!}
\]

Step 3 — Compute the factorials. Since \( 5! = 120 \), \( 3! = 6 \), and \( 2! = 2 \), substituting gives

\[
C(5, 3) = \frac{120}{6 \cdot 2} = \frac{120}{12} = 10
\]

So there are 10 different three-person committees.

The two examples use the same numbers \( n = 5 \) and \( r = 3 \) but give very different answers, 60 versus 10, because the permutation counts every ordering of each group while the combination counts each group only once. The ratio between them is exactly \( 3! = 6 \), since each three-person group can be arranged in 6 different orders, and dividing the permutation count by \( 3! \) removes those duplicates to give the combination count. When reading a problem, the key question is whether swapping two chosen items produces a different outcome: if it does, use permutations, and if it does not, use combinations. The same distinction applies to codes versus sets, rankings versus teams, and schedules versus selections. When these steps are followed, the count is found exactly, and checking whether the answer seems too large is a good way to catch using the wrong formula.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
