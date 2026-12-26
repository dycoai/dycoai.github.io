+++
title = "Difference Quotient"
description = ""
date = 2026-12-26T13:03:17-08:00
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
subjects = ["algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what the difference quotient is—the expression \( \frac{f(x + h) - f(x)}{h} \), which measures the average rate of change of a function over the interval from \( x \) to \( x + h \) and equals the slope of the line connecting the two corresponding points on the graph—and the conditions under which it is defined, namely \( h \neq 0 \) and both \( x \) and \( x + h \) in the domain of \( f \), as shown through worked examples that simplify the difference quotient for a quadratic function and for a rational function by expanding, combining fractions, and cancelling the factor \( h \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The difference quotient is the expression that measures the average rate of change of a function over an interval, written in general form as

\[
\frac{f(x + h) - f(x)}{h}
\]

where \(f\) is the function, \(x\) is the starting input, and \(h\) is the nonzero change in the input. The numerator \(f(x + h) - f(x)\) is the change in the output over the interval from \(x\) to \(x + h\), and dividing by the change in the input \(h\) gives the average rate of change—the slope of the line connecting the two points \((x, f(x))\) and \((x + h, f(x + h))\) on the graph. The quotient is defined only when \(h \neq 0\), since division by zero is undefined, and when both \(x\) and \(x + h\) lie in the domain of \(f\), since the function must be evaluated at both inputs.

**Example 1: The difference quotient of a quadratic function.** Find the difference quotient of

\[
f(x) = x^2
\]

First, write the difference quotient with the given function:

\[
\frac{f(x + h) - f(x)}{h} = \frac{(x + h)^2 - x^2}{h}
\]

Second, expand the squared binomial in the numerator:

\[
(x + h)^2 = x^2 + 2xh + h^2
\]

so the quotient becomes

\[
\frac{x^2 + 2xh + h^2 - x^2}{h}
\]

Third, simplify the numerator by canceling the \(x^2\) and \(-x^2\):

\[
\frac{2xh + h^2}{h}
\]

Fourth, factor \(h\) out of the numerator:

\[
\frac{h(2x + h)}{h}
\]

Fifth, cancel the common factor \(h\), which is valid because \(h \neq 0\):

\[
2x + h
\]

The difference quotient simplifies to \(2x + h\), which is the average rate of change of \(f(x) = x^2\) over the interval from \(x\) to \(x + h\). Checking with \(x = 1\) and \(h = 3\), the original quotient gives

\[
\frac{f(4) - f(1)}{3} = \frac{16 - 1}{3} = 5
\]

and the simplified form gives \(2(1) + 3 = 5\), so both agree.

**Example 2: The difference quotient of a rational function.** Find the difference quotient of

\[
g(x) = \frac{1}{x}
\]

First, write the difference quotient, noting that \(x \neq 0\) and \(x + h \neq 0\) are required for the function to be defined at both inputs:

\[
\frac{g(x + h) - g(x)}{h} = \frac{\frac{1}{x + h} - \frac{1}{x}}{h}
\]

Second, combine the two fractions in the numerator by finding a common denominator, which is \(x(x + h)\):

\[
\frac{1}{x + h} - \frac{1}{x} = \frac{x - (x + h)}{x(x + h)} = \frac{-h}{x(x + h)}
\]

Third, substitute this back into the quotient:

\[
\frac{\frac{-h}{x(x + h)}}{h}
\]

Fourth, divide by \(h\) by multiplying by its reciprocal:

\[
\frac{-h}{x(x + h)} \cdot \frac{1}{h}
\]

Fifth, cancel the common factor \(h\), valid because \(h \neq 0\):

\[
\frac{-1}{x(x + h)}
\]

The difference quotient simplifies to \(\frac{-1}{x(x + h)}\), which is the average rate of change of \(g(x) = \frac{1}{x}\) over the interval from \(x\) to \(x + h\). Checking with \(x = 2\) and \(h = 1\), the original quotient gives

\[
\frac{g(3) - g(2)}{1} = \frac{1}{3} - \frac{1}{2} = -\frac{1}{6}
\]

and the simplified form gives

\[
\frac{-1}{2(3)} = -\frac{1}{6}
\]

so both agree.

These examples show how the difference quotient is constructed and simplified. The first step is always to substitute \(x + h\) into the function and subtract \(f(x)\), then divide the whole difference by \(h\). The numerator is simplified by expanding, combining fractions, or canceling terms, and the final step is to cancel the factor \(h\) from the numerator and denominator, which is valid only because \(h \neq 0\). The quotient is defined only when \(h \neq 0\) and when both \(x\) and \(x + h\) lie in the domain of the function, so for a rational function the excluded values of the original function must also be excluded from the interval, as with \(x \neq 0\) and \(x + h \neq 0\) in Example 2. Finally, the simplified form is an expression in \(x\) and \(h\) rather than a single number, and substituting particular values of \(x\) and \(h\) into it should reproduce the average rate of change computed directly from the original quotient, which is a reliable check that the algebra was carried out correctly.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
