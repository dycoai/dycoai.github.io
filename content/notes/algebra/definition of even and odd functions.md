+++
title = "Definition of Even and Odd Functions"
description = ""
date = 2026-12-06T06:43:51+08:00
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




[task-instruction title="Task Instruction - DeepSeek"]
definition of even and odd functions with detailed explanations and conditions for even function and odd function to hold in each of two sequential paragraphs, then concrete examples demonstrating the essential characteristics of even and ood functions with detailed explanations in the following two paragraphs. Make sure the variables should be placed in the proses, while the longer mathematical expressions should be placed in the center of the individual lines for mathematical expressions, for readers without much college level math background.
[/task-instruction]


[task-instruction title="Task Instruction - DeepSeek"]
An even function is a function whose graph is unchanged when the input is replaced by its opposite—in other words, the left side of the graph is a mirror image of the right side across the vertical axis. The condition for a function to be even is that substituting the negative of the variable gives exactly the same output as substituting the variable itself:

\[
f(-x) = f(x) \quad \text{for every } x \text{ in the domain}
\]

This condition must hold for every input in the domain, and the domain itself must be symmetric about zero, meaning that whenever a value is allowed as an input, its opposite is allowed too. When these conditions hold, the graph has mirror symmetry across the vertical axis, so the point on the left at a given distance from the axis has the same height as the point on the right at that same distance.

An odd function is a function whose graph looks the same after being rotated a half turn about the origin—equivalently, flipping the graph both left-right and up-down leaves it unchanged. The condition for a function to be odd is that substituting the negative of the variable gives the negative of the original output:

\[
f(-x) = -f(x) \quad \text{for every } x \text{ in the domain}
\]

As with even functions, this must hold for every input in the domain, and the domain must be symmetric about zero. When the condition holds, the graph has rotational symmetry about the origin, so a point on one side of the origin is matched by a point on the opposite side at the same distance but on the opposite side of the horizontal axis. A useful consequence is that an odd function that is defined at zero must satisfy \( f(0) = 0 \), since substituting zero gives \( f(0) = -f(0) \), forcing the output to be zero.

A concrete example of an even function is the squaring function, \( f(x) = x^2 \). Replacing the variable by its opposite gives

\[
f(-x) = (-x)^2 = x^2 = f(x)
\]

so the condition \( f(-x) = f(x) \) holds for every real input, and the domain (all real numbers) is symmetric about zero. The graph is a parabola opening upward with its lowest point on the vertical axis, and the point at \( x = 2 \) has the same height as the point at \( x = -2 \), both equal to \( 4 \)—showing the mirror symmetry across the vertical axis that characterizes even functions.

A concrete example of an odd function is the cubing function, \( f(x) = x^3 \). Replacing the variable by its opposite gives

\[
f(-x) = (-x)^3 = -x^3 = -f(x)
\]

so the condition \( f(-x) = -f(x) \) holds for every real input, and the domain is again all real numbers, symmetric about zero. The graph passes through the origin and rises on the right while falling on the left, and the point at \( x = 2 \) has height \( 8 \) while the point at \( x = -2 \) has height \( -8 \)—the same distance from the horizontal axis but on the opposite side, showing the half-turn symmetry about the origin that characterizes odd functions. Note also that \( f(0) = 0 \), as required for an odd function defined at zero.
[/task-instruction]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
