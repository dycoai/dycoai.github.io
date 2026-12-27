+++
title = "Unbounded Intervals"
description = ""
date = 2026-12-27T10:48:23-08:00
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
subjects = ["set-theory","algebra","precalculus","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what an unbounded interval is—an interval of real numbers that extends indefinitely in at least one direction on the number line, with no finite bound in that direction. Recognize the general interval forms \\([a,\infty)\\) and \\((a,\infty)\\) for intervals unbounded above, \\((-\infty,b]\\) and \\((-\infty,b)\\) for intervals unbounded below, and \\((-\infty,\infty)\\) for an interval unbounded in both directions containing all real numbers. Understand how to translate inequalities into unbounded interval notation, using square brackets for included finite endpoints and parentheses for excluded finite endpoints, while always using parentheses at infinite boundaries because infinity is not a real number, as shown through examples of inequalities representing intervals unbounded above or below, with inclusive or exclusive finite endpoints, and a condition satisfied by every real number.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An unbounded interval is an interval of real numbers that extends forever in at least one direction on the number line, so it has no finite endpoint on that side. An interval that is unbounded above has no upper endpoint and is written in one of the forms $[a, \infty)$ or $(a, \infty)$, meaning all real numbers at least $a$ or all real numbers greater than $a$. An interval that is unbounded below has no lower endpoint and is written $(-\infty, b]$ or $(-\infty, b)$, meaning all real numbers at most $b$ or all real numbers less than $b$. An interval unbounded in both directions is written $(-\infty, \infty)$ and contains every real number. In each case the symbol $\infty$ or $-\infty$ marks the direction in which the interval continues without stopping, and it always appears with a parenthesis because infinity is never an actual real number and is never included. The finite endpoint, when there is one, gets a square bracket if it is included and a parenthesis if it is excluded.

**Example 1: an interval unbounded above.** Consider the inequality $x \geq 2$. The solutions are all real numbers at least $2$, which is written

$$
[2, \infty)
$$

The square bracket at $2$ says that $2$ itself is included, so $x = 2$ is a solution, while the parenthesis at $\infty$ says that the interval has no upper endpoint and that infinity is not part of the set. If the inequality were strict, $x > 2$, the interval would be $(2, \infty)$, excluding $2$ with a parenthesis. Checking a few values shows the pattern: $2$, $5$, and $1000$ all belong to $[2, \infty)$, while $1.9$ and $-3$ do not. The interval continues upward past every real number, which is exactly what "unbounded above" means.

**Example 2: an interval unbounded below, and one unbounded in both directions.** Consider the inequality $x < 4$. The solutions are all real numbers less than $4$, written

$$
(-\infty, 4)
$$

The parenthesis at $-\infty$ marks that there is no lower endpoint, and the parenthesis at $4$ excludes $4$, so $x = 4$ is not a solution while $x = 3.9$ and $x = -100$ are. If the inequality were $x \leq 4$, the interval would be $(-\infty, 4]$, including $4$ with a square bracket. Now consider a condition that places no restriction on $x$ at all, such as $x^2 \geq 0$ for real numbers, which every real number satisfies. Its solution is the whole number line, written

$$
(-\infty, \infty)
$$

with parentheses at both ends. This interval is unbounded in both directions: it has no lower endpoint and no upper endpoint, and it contains every real number. Together these examples show that the bracket or parenthesis at the finite end decides inclusion, while the parenthesis at the infinite end is forced because no finite endpoint exists there.
[/detailed-explanation]






[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
