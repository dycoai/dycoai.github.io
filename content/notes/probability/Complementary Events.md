+++
title = "Complementary Events"
description = ""
date = 2026-12-28T09:42:02-08:00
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
variation = "definition"
subjects = ["probability","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that complementary events are two events that together cover every possible outcome of an experiment and cannot both happen at the same time, so if \(A\) is an event and \(S\) is the sample space, the complement of \(A\), written \(A^c\) or \(A'\), is the event that \(A\) does not occur, and the two are complementary when \(A \cup A^c = S\) and \(A \cap A^c = \varnothing\), meaning every outcome lies in exactly one of them. Recognize that because the probability of the entire sample space is \(1\) and complementary events are disjoint, their probabilities satisfy \(P(A) + P(A^c) = 1\), so \(P(A^c) = 1 - P(A)\) and knowing one probability immediately gives the other. Apply the rule by identifying an event and its complement as covering the whole sample space without overlap—such as rolling an even number versus an odd number on a die, or getting heads versus tails on a biased coin—and then using \(P(A^c) = 1 - P(A)\) to find the missing probability.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Complementary events are two events that together cover every possible outcome of an experiment and cannot both happen at the same time. If \(A\) is an event and \(S\) is the sample space (the set of all possible outcomes), then the complement of \(A\), written \(A^c\) or \(A'\), is the event that \(A\) does not occur; the two events are complementary when \(A \cup A^c = S\) and \(A \cap A^c = \varnothing\), meaning every outcome lies in exactly one of them. Because the probability of the entire sample space is \(1\) and complementary events are disjoint, the probabilities of complementary events satisfy

\[
P(A) + P(A^c) = 1,
\]

so \(P(A^c) = 1 - P(A)\); knowing the probability of one event immediately gives the probability of its complement.

**Example 1: Rolling a die and getting an even number.** Suppose a fair six-sided die is rolled once, so the sample space is \(S = \{1, 2, 3, 4, 5, 6\}\). Let \(A\) be the event of rolling an even number, so \(A = \{2, 4, 6\}\). Its complement \(A^c\) is rolling an odd number, so \(A^c = \{1, 3, 5\}\). The probability of \(A\) is

\[
P(A) = \frac{3}{6} = \frac{1}{2}.
\]

Using the complement rule:

\[
P(A^c) = 1 - P(A) = 1 - \frac{1}{2} = \frac{1}{2}.
\]

So the probability of rolling an odd number is \(1/2\), and the two events together cover all six outcomes with no overlap.

**Example 2: A biased coin and the probability of tails.** Suppose a coin is weighted so that the probability of heads is \(P(H) = 0.7\), and we want the probability of tails. The events "heads" and "tails" are complementary, since every flip produces exactly one of them. Using the complement rule:

\[
P(T) = 1 - P(H) = 1 - 0.7 = 0.3.
\]

So the probability of tails is \(0.3\). In both examples, the key step is to identify the event and its complement as covering the whole sample space without overlap, then use \(P(A^c) = 1 - P(A)\) to find the missing probability.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
