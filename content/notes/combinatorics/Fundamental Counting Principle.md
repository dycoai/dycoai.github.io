+++
title = "Fundamental Counting Principle"
description = ""
date = 2026-12-28T11:11:46-08:00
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
variation = "principle"
subjects = ["discrete-mathematics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand that the fundamental counting principle states that if a process has successive stages, with the first stage occurring in \(n_1\) ways, the second in \(n_2\) ways, and so on through the \(k\)-th stage in \(n_k\) ways, then the total number of possible outcomes for the whole process is the product \(n_1 \times n_2 \times \cdots \times n_k\), because each choice at one stage can be paired with every choice at the next stage. Recognize that the principle applies when the number of available choices at each stage is fixed regardless of the choices made at earlier stages, even if the specific available choices depend on those earlier selections. Apply the procedure by identifying the number of choices at each successive stage, confirming that the number of available choices at each stage remains the same regardless of earlier selections, and then multiplying all the stage counts together.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The fundamental counting principle states that if a process has successive stages, and the first stage can occur in \(n_1\) ways, the second stage in \(n_2\) ways, and so on through the \(k\)-th stage in \(n_k\) ways, then the total number of possible outcomes for the whole process is the product

\[
n_1 \times n_2 \times \cdots \times n_k.
\]

In words, you multiply the number of choices available at each stage to get the total number of combined outcomes, because each choice at one stage can be paired with every choice at the next stage. The principle applies when the number of available choices at each stage is fixed regardless of the choices made at earlier stages, even if the specific available choices depend on those earlier selections.

**Example 1: Counting meal combinations.** Suppose a restaurant offers \(3\) choices of main dish, \(2\) choices of side, and \(4\) choices of drink, and a meal consists of one main dish, one side, and one drink. Identify the number of choices at each stage: \(n_1 = 3\) for the main dish, \(n_2 = 2\) for the side, and \(n_3 = 4\) for the drink. Apply the fundamental counting principle:

\[
\text{total meals} = n_1 \times n_2 \times n_3 = 3 \times 2 \times 4.
\]

Multiply the first two factors:

\[
3 \times 2 = 6.
\]

Then multiply by the third factor:

\[
6 \times 4 = 24.
\]

So there are \(24\) possible meal combinations. The principle applies because the number of choices at each stage is fixed: the side stage always offers \(2\) options and the drink stage always offers \(4\) options, regardless of which main dish is chosen.

**Example 2: Counting license plates.** Suppose a license plate consists of \(2\) letters followed by \(3\) digits, where letters are chosen from the \(26\) letters of the alphabet and digits from the \(10\) digits \(0\) through \(9\), with repetition allowed. Identify the number of choices at each of the five stages: \(n_1 = 26\) for the first letter, \(n_2 = 26\) for the second letter, \(n_3 = 10\) for the first digit, \(n_4 = 10\) for the second digit, and \(n_5 = 10\) for the third digit. Apply the principle:

\[
\text{total plates} = 26 \times 26 \times 10 \times 10 \times 10.
\]

Multiply the letter choices:

\[
26 \times 26 = 676.
\]

Multiply the digit choices:

\[
10 \times 10 \times 10 = 1000.
\]

Multiply the two results:

\[
676 \times 1000 = 676000.
\]

So there are \(676000\) possible license plates. The principle applies because repetition is allowed, so the number of choices at each position remains fixed at \(26\) for letters and \(10\) for digits regardless of what was chosen in earlier positions. In both examples, the key steps are to identify the number of choices at each successive stage, confirm that the number of available choices at each stage remains the same regardless of earlier selections, and then multiply all the stage counts together.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
