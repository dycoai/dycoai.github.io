+++
title = "Power Functions with Fractional Powers"
description = ""
date = 2026-12-08T17:07:25+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[task-instruction title="Task Instruction - DeepSeek"]
definition of power functions with fractional powers with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]





[llm-response title="LLM Response - DeepSeek"]
A power function with a fractional power has the form \( y = x^{m/n} \), where \( m \) and \( n \) are whole numbers with \( n \neq 0 \) and the fraction is not an integer. The fractional exponent is another way of writing a root combined with a power, since

\[
x^{m/n} = \left(\sqrt[n]{x}\right)^m
\]

so the denominator \( n \) tells which root to take and the numerator \( m \) tells which power to apply. These functions behave differently from ordinary polynomials: they may be defined only for certain inputs, and their graphs can have shapes like half-parabolas or curves that start at a point and extend in one direction.

A simple example is the function \( y = x^{1/2} \), which is the same as \( y = \sqrt{x} \). Here \( m = 1 \) and \( n = 2 \), so the rule takes the square root of the input. At \( x = 9 \) the output is

\[
y = 9^{1/2} = \sqrt{9} = 3
\]

and at \( x = 4 \) the output is 2. The graph starts at the origin \( (0, 0) \) and curves upward to the right, and it exists only for \( x \geq 0 \), since the square root of a negative number is not a real number. A second example is \( y = x^{2/3} \), which means the cube root of \( x \) squared; this one is defined for all real numbers because cube roots of negatives exist.

The definition holds for any expression \( y = x^{m/n} \) with whole-number \( m \) and \( n \), \( n \neq 0 \), as long as the exponent is not a whole number; if \( n = 1 \), the exponent is the integer \( m \) and the function is an ordinary power function. The domain depends on the root: when \( n \) is even, the function requires \( x \geq 0 \) (or \( x \leq 0 \) in some sign arrangements) because even roots of negatives are not real, while when \( n \) is odd, the function is defined for all real numbers. The value of \( m \) affects the shape and steepness, with larger numerators making the curve grow faster for inputs above 1. Reducing the fraction first is important, since \( x^{2/4} \) simplifies to \( x^{1/2} \) and the reduced form reveals the true root and domain. These functions are not polynomials, because polynomial exponents must be nonnegative whole numbers, and they are not odd or even power functions in the earlier sense; however, some of them still show symmetry, as \( y = x^{2/3} \) does, since replacing \( x \) with \( -x \) gives the same output.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]



