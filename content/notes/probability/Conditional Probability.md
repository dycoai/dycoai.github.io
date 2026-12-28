+++
title = "Conditional Probability"
description = ""
date = 2026-12-28T09:44:54-08:00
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
subjects = ["probability","statistics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that conditional probability is the probability that an event \(A\) occurs given that another event \(B\) has already occurred, given by the formula \(P(A \mid B) = \frac{P(A \cap B)}{P(B)}\), where \(P(A \mid B)\) is read as "the probability of \(A\) given \(B\)," \(P(A \cap B)\) is the probability that both \(A\) and \(B\) occur, and \(P(B)\) is the probability that \(B\) occurs, with the formula defined only when \(P(B) > 0\) because dividing by zero is undefined. Recognize that conditioning on \(B\) restricts attention to the outcomes where \(B\) happened and the formula measures what fraction of those outcomes also have \(A\). Apply the procedure by computing \(P(B)\), computing \(P(A \cap B)\), and then dividing the second by the first while ensuring \(P(B) > 0\), as in finding the probability of rolling a \(4\) given an even roll on a die, or the probability of drawing a king given a red card from a standard deck.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Conditional probability is the probability that an event \(A\) occurs given that another event \(B\) has already occurred. Its general formula is

\[
P(A \mid B) = \frac{P(A \cap B)}{P(B)},
\]

where \(P(A \mid B)\) is read as "the probability of \(A\) given \(B\)," \(P(A \cap B)\) is the probability that both \(A\) and \(B\) occur, and \(P(B)\) is the probability that \(B\) occurs. The formula is defined only when \(P(B) > 0\), because dividing by zero is undefined; in words, conditioning on \(B\) restricts attention to the outcomes where \(B\) happened, and the formula measures what fraction of those outcomes also have \(A\).

**Example 1: Rolling a die and conditioning on an even result.** Suppose a fair six-sided die is rolled once, and we want the probability of rolling a \(4\) given that the roll is even. Let \(A\) be the event of rolling a \(4\), so \(A = \{4\}\), and let \(B\) be the event of rolling an even number, so \(B = \{2, 4, 6\}\). First find the probability of \(B\):

\[
P(B) = \frac{3}{6} = \frac{1}{2}.
\]

Next find the probability that both \(A\) and \(B\) occur. Since rolling a \(4\) is already even, \(A \cap B = \{4\}\), so

\[
P(A \cap B) = \frac{1}{6}.
\]

Now apply the conditional probability formula:

\[
P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{1/6}{1/2}.
\]

Dividing by \(1/2\) is the same as multiplying by \(2\):

\[
P(A \mid B) = \frac{1}{6} \times 2 = \frac{1}{3}.
\]

So given that the roll is even, the probability of rolling a \(4\) is \(1/3\), which makes sense because the three even outcomes \(\{2, 4, 6\}\) are equally likely and only one of them is \(4\).

**Example 2: Drawing cards and conditioning on a red card.** Suppose a standard deck of \(52\) cards is shuffled and one card is drawn, and we want the probability of drawing a king given that the card is red. Let \(A\) be the event of drawing a king, so there are \(4\) kings, and let \(B\) be the event of drawing a red card, so there are \(26\) red cards. First find the probability of \(B\):

\[
P(B) = \frac{26}{52} = \frac{1}{2}.
\]

Next find the probability that both \(A\) and \(B\) occur. There are \(2\) red kings (the king of hearts and the king of diamonds), so

\[
P(A \cap B) = \frac{2}{52} = \frac{1}{26}.
\]

Now apply the conditional probability formula:

\[
P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{1/26}{1/2}.
\]

Dividing by \(1/2\) is the same as multiplying by \(2\):

\[
P(A \mid B) = \frac{1}{26} \times 2 = \frac{1}{13}.
\]

So given that the card is red, the probability that it is a king is \(1/13\), which matches the fact that among the \(26\) red cards, exactly \(2\) are kings, giving \(2/26 = 1/13\). In both examples, the key steps are to compute \(P(B)\), compute \(P(A \cap B)\), and then divide the second by the first, making sure that \(P(B) > 0\) so the formula is defined.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
