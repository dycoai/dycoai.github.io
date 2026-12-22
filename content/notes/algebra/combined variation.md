+++
title = "Combined Variation"
description = ""
date = 2026-12-13T07:09:38-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Define combined variation, illustrate with five worked examples, and state when it applies.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Combined variation describes a relationship that mixes two or more kinds of variation in a single equation—typically direct variation together with inverse variation. The general idea is that one quantity may grow in proportion to some factors while shrinking in proportion to others, so the equation combines multiplication and division. A common form is

\[
z = \frac{kx}{y}
\]

where \(z\) varies directly with \(x\) and inversely with \(y\), and \(k\) is a fixed nonzero constant of variation. The constant is determined from one complete set of data, then reused for all other values, and the exponents on each factor must match the problem statement.

**Example 1: Direct with one, inverse with another.** Suppose \(z\) varies directly with \(x\) and inversely with \(y\), and \(z = 12\) when \(x = 6\) and \(y = 2\). Write the general form and substitute:

\[
12 = \frac{k(6)}{2} = 3k \ \Rightarrow \ k = 4
\]

so the relationship is

\[
z = \frac{4x}{y}
\]

Here \(z\) is the quantity that varies, \(x\) is the factor it grows with, \(y\) is the factor it shrinks with, and \(k = 4\) is the constant fixed by the data.

**Example 2: Using the constant for a new case.** Using the relationship from Example 1, find \(z\) when \(x = 10\) and \(y = 5\):

\[
z = \frac{4(10)}{5} = 8
\]

The constant \(k = 4\) stays fixed, and only the new values of \(x\) and \(y\) change, which is the point of determining \(k\) once.

**Example 3: Direct with a square, inverse with another.** Suppose \(w\) varies directly with the square of \(x\) and inversely with \(y\), and \(w = 36\) when \(x = 3\) and \(y = 2\). The form is

\[
w = \frac{kx^2}{y}
\]

and substituting gives

\[
36 = \frac{k(9)}{2} = \frac{9k}{2} \ \Rightarrow \ k = 8
\]

so \(w = \frac{8x^2}{y}\). When \(x = 2\) and \(y = 4\),

\[
w = \frac{8(4)}{4} = 8
\]

The variable \(x\) enters squared, so changes in \(x\) affect \(w\) more strongly than changes in \(y\).

**Example 4: Direct with two factors, inverse with one.** Suppose \(z\) varies jointly with \(x\) and \(y\) and inversely with the square of \(t\), and \(z = 10\) when \(x = 2\), \(y = 5\), and \(t = 1\). The form is

\[
z = \frac{kxy}{t^2}
\]

and substituting gives

\[
10 = \frac{k(2)(5)}{1} = 10k \ \Rightarrow \ k = 1
\]

so \(z = \frac{xy}{t^2}\). When \(x = 3\), \(y = 4\), and \(t = 2\),

\[
z = \frac{(3)(4)}{4} = 3
\]

Here \(z\) grows with both \(x\) and \(y\) but shrinks with the square of \(t\), which is why \(t\) appears squared in the denominator.

**Example 5: A physical application.** The gravitational force \(F\) between two masses varies directly with the product of the masses \(m_1\) and \(m_2\) and inversely with the square of the distance \(r\) between them, so

\[
F = \frac{km_1m_2}{r^2}
\]

where the constant is Newton's gravitational constant \(G\). If \(m_1 = 2\), \(m_2 = 3\), and \(r = 1\), then with \(k = G\),

\[
F = \frac{G(2)(3)}{1} = 6G
\]

Here \(F\) is the force that varies, \(m_1\) and \(m_2\) are the factors it grows with, \(r\) is the distance it shrinks with, and \(k = G\) is the fixed constant that makes the physical formula exact.

Combined variation applies when the problem states or implies that one quantity varies directly with some factors and inversely with others, often signaled by wording such as "varies directly as … and inversely as …" or "is proportional to … and inversely proportional to …." The equation must multiply the direct factors in the numerator and place the inverse factors in the denominator, with exponents matching the statement—squared, cubed, or plain—since a factor raised to a power changes how strongly it influences the result. The constant \(k\) must be determined from one complete set of data and then held fixed, and it must be nonzero, since \(k = 0\) would make the quantity always zero and collapse the relationship. The variables should be restricted to values that make physical sense, such as positive distances, masses, and times, and no factor may be zero when it appears in the denominator, since that would make the expression undefined. Finally, combined variation assumes the factors act independently and combine only through multiplication and division, with no added constants or other variables interfering, and the resulting equation should be checked against a second data point whenever one is available to confirm that the constant and exponents are correct.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
