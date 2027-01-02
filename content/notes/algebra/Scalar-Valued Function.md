+++
title = "Scalar-Valued Function"
description = ""
date = 2027-01-02T13:03:16-08:00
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
subjects = ["algebra","calculus","linear-algebra","optimization","neural-network"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand a scalar-valued function as a function that accepts a scalar, vector, or other mathematical object as input and produces a single real or complex number as output. Learn how to represent a real scalar-valued function of one variable as \\(f:\mathbb{R}\to\mathbb{R}\\) and a real scalar-valued function of several variables as \\(f:\mathbb{R}^n\to\mathbb{R}\\), where \\(n\\) represents the number of input variables. Use worked examples to practice evaluating single-variable and multivariable scalar-valued functions by substituting the given input values and simplifying the resulting expression to a single number. Recognize that the defining characteristic of a scalar-valued function is the type of its output rather than the number or type of its inputs, and understand how it differs from vector-valued and matrix-valued functions.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A scalar-valued function is a function that takes a scalar, vector, or other mathematical object as input and produces a single scalar as output, rather than a vector or matrix. Its defining characteristic is that the output is always one real or complex number, so the function collapses whatever information the input carries down to a single quantity such as a length, temperature, or cost. A scalar-valued function of several variables still returns just one number, allowing it to assign a scalar value to each point of its domain. A real-valued function of two variables can also be graphed as a surface in three-dimensional space.

Its general form depends on the type of input. For a function of a single variable, it is written

\[
f: \mathbb{R} \to \mathbb{R}, \qquad f(x) = \text{a scalar expression in } x
\]

where \(x\) is the input and \(f(x)\) is the scalar output. For a function of several variables, it is written

\[
f: \mathbb{R}^n \to \mathbb{R}, \qquad f(x_1, x_2, \dots, x_n) = \text{a scalar expression in } x_1, \dots, x_n
\]

where \(x_1, \dots, x_n\) are the input variables and \(f(x_1, \dots, x_n)\) is a single scalar. For a function of a vector, it can be written

\[
f: \mathbb{R}^n \to \mathbb{R}, \qquad f(\mathbf{x}) = \text{a scalar expression in the components of } \mathbf{x}
\]

where \(\mathbf{x}\) is a vector input and the output is again one scalar.

**Example 1: A single-variable scalar-valued function.** Consider

\[
f(x) = 2x^2 - 3x + 1
\]

First, evaluate the function at \(x = 4\) by substituting into the expression:

\[
f(4) = 2(4)^2 - 3(4) + 1
\]

Second, compute the powers and products:

\[
f(4) = 2(16) - 12 + 1
\]

Third, simplify:

\[
f(4) = 32 - 12 + 1 = 21
\]

The output is the single scalar \(21\), even though the input \(4\) is also a scalar; the point is that the function returns one number rather than a list or a vector. Fourth, evaluate at a second input, say \(x = -1\):

\[
f(-1) = 2(-1)^2 - 3(-1) + 1 = 2 + 3 + 1 = 6
\]

so each input produces exactly one scalar output, as required.

**Example 2: A multivariable scalar-valued function.** Consider

\[
f(x, y) = x^2 + 3xy - y^2
\]

First, evaluate the function at \((x, y) = (2, 3)\) by substituting both values:

\[
f(2, 3) = (2)^2 + 3(2)(3) - (3)^2
\]

Second, compute each term:

\[
f(2, 3) = 4 + 18 - 9
\]

Third, simplify to a single scalar:

\[
f(2, 3) = 13
\]

The input is the ordered pair \((2, 3)\), which carries two numbers, but the output is the single scalar \(13\). Fourth, evaluate at a second input, say \((x, y) = (-1, 4)\):

\[
f(-1, 4) = (-1)^2 + 3(-1)(4) - (4)^2 = 1 - 12 - 16 = -27
\]

so again the function takes a multi-part input and returns one number. Both examples show the same pattern: a scalar-valued function may accept one number, several numbers, or a vector, but in every case the result is a single scalar, which is what distinguishes it from a vector-valued function that would return several numbers at once.
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
