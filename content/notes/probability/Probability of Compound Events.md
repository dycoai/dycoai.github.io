+++
title = "Probability of Compound Events"
description = ""
date = 2026-12-15T08:56:08-08:00
draft = false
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
Understand what the probability of a compound event is and how "and" and "or" combinations are handled differently, including when to multiply probabilities, when to add them, and how independence and overlap affect the calculation; then explore this through worked examples that show how to identify the simple events, find their probabilities, and apply the appropriate rule.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The probability of a compound event is the probability that two or more simple events occur together, either as an "and" combination or an "or" combination. For an "and" event, where both events must happen, the probabilities are multiplied if the events are independent, meaning the first event does not change the chance of the second:

\[
P(A \text{ and } B) = P(A) \cdot P(B)
\]

For an "or" event, where at least one of the events happens, the probabilities are added and then the overlap is subtracted to avoid double-counting:

\[
P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)
\]

If the events cannot happen at the same time, the overlap is zero and the probabilities simply add. The main skill is deciding whether the word "and" or "or" is at work and whether the events affect each other.

**Worked example 1: probability of rolling a 4 and then a 6 on two rolls of a fair six-sided die.**

Step 1 — Identify the two events. The first event is rolling a 4 on the first roll, and the second event is rolling a 6 on the second roll.

Step 2 — Find the probability of each event separately. Each face of a fair die has probability \( \frac{1}{6} \), so

\[
P(4) = \frac{1}{6} \qquad \text{and} \qquad P(6) = \frac{1}{6}
\]

Step 3 — Check for independence. The first roll does not change the die, so the two rolls are independent and the multiplication rule applies.

Step 4 — Multiply the probabilities. For the "and" event, multiply the two fractions:

\[
P(4 \text{ then } 6) = \frac{1}{6} \cdot \frac{1}{6} = \frac{1}{36}
\]

So the probability of rolling a 4 and then a 6 is \( \frac{1}{36} \), or about 2.8 percent.

**Worked example 2: probability of drawing a king or a heart from a standard deck of 52 cards.**

Step 1 — Identify the two events. The first event is drawing a king, and the second event is drawing a heart, and the word "or" signals an addition problem.

Step 2 — Find the probability of each event separately. There are 4 kings in 52 cards, so

\[
P(\text{king}) = \frac{4}{52}
\]

and there are 13 hearts in 52 cards, so

\[
P(\text{heart}) = \frac{13}{52}
\]

Step 3 — Find the overlap. The king of hearts is both a king and a heart, so there is 1 card counted in both events, giving

\[
P(\text{king and heart}) = \frac{1}{52}
\]

Step 4 — Add and subtract the overlap. Applying the "or" rule gives

\[
P(\text{king or heart}) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52}
\]

Step 5 — Simplify the fraction. Dividing the numerator and denominator by 4 gives

\[
P(\text{king or heart}) = \frac{4}{13}
\]

So the probability of drawing a king or a heart is \( \frac{4}{13} \), or about 30.8 percent.

In both examples the procedure is the same: identify the simple events, find each probability separately, decide whether the combination is "and" or "or," and then apply the matching rule while checking for independence or overlap. The multiplication rule for "and" requires independent events; if the first event changes the chances of the second, as when drawing cards without replacement, the second probability must be adjusted before multiplying. The addition rule for "or" always subtracts the overlap so that outcomes counted twice are counted only once, and when the events are mutually exclusive the overlap is zero. The final fraction should be simplified, and the answer should always fall between 0 and 1 as a check. Writing the probabilities as fractions with a common denominator, as with 52 in the card example, makes the addition and subtraction straightforward. When these steps are followed, the probability of the compound event is found exactly and in simplest form.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
