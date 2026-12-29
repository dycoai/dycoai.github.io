+++
title = "Tree Diagrams for Counting Outcomes"
description = ""
date = 2026-12-29T09:31:25-08:00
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
variation = "method"
subjects = ["combinatorics","probability","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a tree diagram is a counting tool that shows a sequence of choices as a branching structure, where each branch represents one available choice at a stage and each complete path from the starting point to an endpoint represents one possible sequence of choices, so by listing every branch at each stage a tree diagram displays all possible outcomes visually and the total number of outcomes is the number of complete paths—which can be counted directly or, when the number of available choices at each stage is fixed regardless of earlier choices, found by multiplying the branch counts at each stage. Apply the procedure by drawing branches for every choice at each successive stage, following each complete path to an endpoint, and then counting the complete paths directly, or multiplying the branch counts when the number of choices at each stage is fixed.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A tree diagram is a counting tool that shows a sequence of choices as a branching structure: each branch represents one available choice at a stage, and each complete path from the starting point to an endpoint represents one possible sequence of choices. By listing every branch at each stage, a tree diagram displays all possible outcomes visually, and the total number of outcomes is the number of complete paths, which can be counted directly or, when the number of available choices at each stage is fixed regardless of earlier choices, found by multiplying the branch counts at each stage.

**Example 1: Counting meal combinations with a tree diagram.** Suppose a meal consists of one main dish chosen from \(2\) options—pasta or chicken—and one drink chosen from \(2\) options—water or juice. First draw the starting point and branch into the \(2\) main-dish choices, labeling the branches "pasta" and "chicken." From each main-dish branch, draw \(2\) further branches for the drink choices, labeling them "water" and "juice." The complete paths are:

\[
\begin{aligned}
&\text{pasta} \to \text{water}, \\
&\text{pasta} \to \text{juice}, \\
&\text{chicken} \to \text{water}, \\
&\text{chicken} \to \text{juice}.
\end{aligned}
\]

Counting the complete paths gives \(4\) possible meals. Equivalently, multiply the number of branches at each stage:

\[
2 \times 2 = 4.
\]

So the tree diagram shows \(4\) possible meal combinations, and each path corresponds to exactly one combination.

**Example 2: Counting outcomes of a coin toss and a die roll.** Suppose an experiment consists of tossing a coin—heads or tails—and then rolling a six-sided die—\(1\) through \(6\). First draw the starting point and branch into the \(2\) coin outcomes, labeling the branches "heads" and "tails." From each coin branch, draw \(6\) further branches for the die outcomes, labeling them \(1, 2, 3, 4, 5,\) and \(6\). Each complete path is a coin outcome followed by a die outcome, such as

\[
\text{heads} \to 1, \quad \text{heads} \to 2, \quad \ldots, \quad \text{tails} \to 6.
\]

Counting the complete paths gives \(12\) possible outcomes. Equivalently, multiply the number of branches at each stage:

\[
2 \times 6 = 12.
\]

So the tree diagram shows \(12\) possible outcomes, and each path corresponds to exactly one pair of results. In both examples, the key steps are to draw branches for every choice at each successive stage, follow each complete path to an endpoint, and then count the complete paths directly, or multiply the branch counts when the number of choices at each stage is fixed.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
