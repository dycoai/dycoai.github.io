+++
title = "Decomposing Functions Into Component Functions"
description = ""
date = 2026-12-26T12:04:10-08:00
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
variation = "procedure"
subjects = ["algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to decompose a function into component functions by reading the original expression from the inside out, identifying the first operation performed on the input as the inner function and each subsequent operation as the next outer function, so that the original function is written as a composition \( f(x) = (g \circ h)(x) = g(h(x)) \)—and how the composition must reproduce the original function with its domain restrictions respected, as shown through worked examples decomposing a radical function into an inner polynomial and an outer square root, and a rational power function into an inner linear function, a middle cubing function, and an outer reciprocal.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Decomposing a function into component functions means writing a given function as a composition of two or more simpler functions, so that the original function is expressed as

\[
f(x) = (g \circ h)(x) = g(h(x))
\]

where \(h\) is the inner function applied first and \(g\) is the outer function applied to the result. The procedure is to read the original expression from the inside out, identify the first operation performed on the input as the inner function, identify the next operation performed on that result as the outer function, and continue until each component is a simple function such as a polynomial, radical, or rational expression. The purpose is to break a complicated function into simpler pieces that are easier to analyze, differentiate, or graph, and the composition must reproduce the original function with the domain restrictions respected.

**Worked example 1: decomposing a radical function into an inner polynomial and an outer square root.** Decompose

\[
f(x) = \sqrt{x^2 + 4x + 1}
\]

into component functions and verify the composition.

Step 1 — Identify the innermost operation on the input. The input \(x\) is first substituted into the polynomial \(x^2 + 4x + 1\), so let the inner function be

\[
h(x) = x^2 + 4x + 1
\]

Step 2 — Identify the outer operation applied to the result. After the polynomial is evaluated, the square root is taken, so let the outer function be

\[
g(u) = \sqrt{u}
\]

where \(u\) is a placeholder for the output of \(h\).

Step 3 — Write the composition:

\[
(g \circ h)(x) = g(h(x)) = \sqrt{x^2 + 4x + 1}
\]

which matches the original function \(f(x)\).

Step 4 — Check the domain restriction. The original function requires the radicand to be nonnegative, so \(x^2 + 4x + 1 \ge 0\), and the inner function \(h\) is defined for all real \(x\) while the outer function \(g\) requires its input \(u\) to satisfy \(u \ge 0\), so the domain of the composition is exactly the set of \(x\) for which \(h(x) \ge 0\), matching the original domain. Testing \(x = 0\) gives \(h(0) = 1\) and \(g(1) = 1\), while \(f(0) = \sqrt{1} = 1\), confirming the composition reproduces the original value.

**Worked example 2: decomposing a rational power function into three component functions.** Decompose

\[
f(x) = \frac{1}{(2x - 5)^3}
\]

into component functions and verify the composition.

Step 1 — Identify the innermost operation on the input. The input \(x\) is first multiplied by 2 and decreased by 5, so let the inner function be

\[
h(x) = 2x - 5
\]

Step 2 — Identify the next operation on the result. The result of \(h\) is raised to the third power, so let the middle function be

\[
k(u) = u^3
\]

where \(u\) is the placeholder for \(h(x)\).

Step 3 — Identify the outermost operation. The cube is then placed in the denominator with numerator 1, so let the outer function be

\[
g(v) = \frac{1}{v} = v^{-1}
\]

where \(v\) is the placeholder for \(k(u)\).

Step 4 — Write the composition:

\[
(g \circ k \circ h)(x) = g(k(h(x))) = \frac{1}{(2x - 5)^3}
\]

which matches the original function \(f(x)\).

Step 5 — Check the domain restriction. The original function requires the denominator \((2x - 5)^3\) to be nonzero, so \(2x - 5 \ne 0\), giving \(x \ne \frac{5}{2}\). The inner function \(h\) is defined for all real \(x\), the middle function \(k\) is defined for all real inputs, and the outer function \(g\) requires its input \(v\) to be nonzero, so the composition requires \(k(h(x)) = (2x - 5)^3 \ne 0\), which is equivalent to \(x \ne \frac{5}{2}\), matching the original domain. Testing \(x = 0\) gives \(h(0) = -5\), \(k(-5) = -125\), and \(g(-125) = -1/125\), while \(f(0) = 1/(-5)^3 = -1/125\), confirming the composition reproduces the original value.

In both examples the original function was decomposed by reading the operations from the inside out. The radical function \(\sqrt{x^2 + 4x + 1}\) decomposed into the inner polynomial \(h(x) = x^2 + 4x + 1\) and the outer square root \(g(u) = \sqrt{u}\), with the domain restricted to where the polynomial is nonnegative. The rational power function \(1/(2x - 5)^3\) decomposed into the inner linear function \(h(x) = 2x - 5\), the middle cubing function \(k(u) = u^3\), and the outer reciprocal \(g(v) = 1/v\), with the domain restricted to \(x \ne \frac{5}{2}\) where the cube is nonzero. In both cases the composition reproduced the original function and its domain restrictions, and testing a specific input confirmed the values agreed. When the operations are read in order and the component functions are chosen so that each is simpler than the original, the decomposition is found accurately and verified by recomposition.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
