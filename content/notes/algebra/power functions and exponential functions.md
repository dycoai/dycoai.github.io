+++
title = "Power Functions and Exponential Functions"
description = ""
date = 2026-12-13T10:12:25-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = ""
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Define power functions and exponential functions, and compare them.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A power function is a function in which the variable is raised to a fixed power, written in the form

\[
f(x) = x^n
\]

where \(n\) is a constant real number and \(x\) is the variable. The exponent is fixed and the base varies, so changing the input changes the base while the power stays the same. The shape of the graph depends heavily on \(n\): a positive integer power such as \(x^2\) or \(x^3\) gives a smooth curve through the origin, an even power produces symmetry about the vertical axis, an odd power produces symmetry about the origin, and negative or fractional powers introduce restricted domains or asymptotes.

An exponential function is a function in which the variable appears in the exponent, written in the form

\[
g(x) = b^x
\]

where \(b\) is a fixed positive constant called the base, with \(b \neq 1\), and \(x\) is the variable. Here the base is fixed and the exponent varies, so changing the input changes the power while the base stays the same. The graph passes through the point \((0, 1)\) regardless of the base, grows rapidly for \(b > 1\), shrinks toward zero for \(0 < b < 1\), and always stays positive, with a horizontal asymptote along the \(x\)-axis.

The comparison comes down to which part of the expression is variable. In a power function the variable is the base and the exponent is fixed, as in \(x^3\); in an exponential function the variable is the exponent and the base is fixed, as in \(3^x\). This swap produces very different growth: power functions grow polynomially, so doubling the input multiplies the output by a fixed factor determined by the power, while exponential functions grow multiplicatively, so adding a fixed amount to the input multiplies the output by a fixed factor determined by the base—which is why exponentials eventually outpace any power function for large inputs. Power functions can be defined for negative inputs when the power is an integer, whereas exponential functions with a positive base are defined for all real inputs and always produce positive outputs. Both families pass through \((1, 1)\) when written in their simplest forms, since \(1^n = 1\) and \(b^0 = 1\), but their domains, ranges, and long-run behavior differ sharply, and recognizing which part of the expression is the variable is the key to telling them apart.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
