+++
title = "Odds Against an Event"
description = ""
date = 2026-12-29T07:19:50-08:00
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
subjects = ["probability","arithmetic"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that the odds against an event form a ratio comparing how likely the event is not to happen with how likely it is to happen, given by \(\text{odds against } E = \frac{P(E^c)}{P(E)} = \frac{1 - P(E)}{P(E)}\) provided \(P(E) > 0\), where \(P(E)\) is the probability that event \(E\) occurs and \(P(E^c) = 1 - P(E)\) is the probability that it does not occur, and that the ratio can be written with a colon such as \(a:b\) or as a fraction \(a/b\). Apply the procedure by finding \(P(E)\), finding \(P(E^c) = 1 - P(E)\), and then dividing \(P(E^c)\) by \(P(E)\) to express the odds against the event.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The odds against an event are a ratio comparing how likely the event is not to happen with how likely it is to happen. In general mathematical form, if \(P(E)\) is the probability that event \(E\) occurs and \(P(E^c) = 1 - P(E)\) is the probability that it does not occur, then the odds against \(E\) are

\[
\text{odds against } E = \frac{P(E^c)}{P(E)} = \frac{1 - P(E)}{P(E)},
\]

provided \(P(E) > 0\). In words, the odds against \(E\) form the ratio of the probability of the complementary event to the probability of \(E\), and the ratio can be written with a colon, such as \(a:b\), or as a fraction \(a/b\).

**Example 1: Odds against rolling a \(4\) on a fair die.** 

Suppose a fair six-sided die is rolled once, and let \(E\) be the event of rolling a \(4\). First find the probability of \(E\):

\[
P(E) = \frac{1}{6}.
\]

Next find the probability of the complementary event, rolling anything other than a \(4\):

\[
P(E^c) = 1 - \frac{1}{6} = \frac{5}{6}.
\]

Now apply the odds-against formula:

\[
\text{odds against } E = \frac{P(E^c)}{P(E)} = \frac{5/6}{1/6}.
\]

Dividing by \(1/6\) is the same as multiplying by \(6\):

\[
\text{odds against } E = \frac{5}{6} \times 6 = 5.
\]

So the odds against rolling a \(4\) are \(5:1\), meaning there are \(5\) unfavorable outcomes for every \(1\) favorable outcome.

**Example 2: Odds against drawing a red card.** 

Suppose a standard deck of \(52\) cards is shuffled and one card is drawn, and let \(E\) be the event of drawing a red card. First find the probability of \(E\), since there are \(26\) red cards:

\[
P(E) = \frac{26}{52} = \frac{1}{2}.
\]

Next find the probability of the complementary event, drawing a black card:

\[
P(E^c) = 1 - \frac{1}{2} = \frac{1}{2}.
\]

Now apply the odds-against formula:

\[
\text{odds against } E = \frac{P(E^c)}{P(E)} = \frac{1/2}{1/2} = 1.
\]

So the odds against drawing a red card are \(1:1\), meaning red and black are equally likely. In both examples, the key steps are to find \(P(E)\), find \(P(E^c) = 1 - P(E)\), and then divide \(P(E^c)\) by \(P(E)\) to express the odds against the event.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
