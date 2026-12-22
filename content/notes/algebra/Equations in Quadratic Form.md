+++
title = "Equations in Quadratic Form"
description = ""
date = 2026-12-20T18:56:07-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what an equation in quadratic form is—an equation that becomes quadratic when a repeated expression is treated as a single new variable, giving the pattern \( a(u)^2 + b(u) + c = 0 \)—and explore this concept through examples that show how substituting for the repeated expression turns the equation into a familiar quadratic, how solving and substituting back yields the original variable's solutions, and why checking candidates is important.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
An equation in quadratic form is an equation that is not obviously quadratic in the given variable but becomes quadratic when a repeated expression is treated as a single new variable. Its general mathematical form is

\[
a(u)^2 + b(u) + c = 0
\]

where \( u \) is some expression in the original variable, \( a \), \( b \), and \( c \) are real numbers, and \( a \neq 0 \). The structure is quadratic with respect to the repeated expression \( u \), so substituting a new letter such as \( w = u \) turns the equation into the familiar quadratic equation \( aw^2 + bw + c = 0 \). After solving for \( w \), each value is substituted back into \( w = u \) to solve for the original variable, and every candidate solution must be checked in the original equation. This technique is useful for equations involving squared expressions, radicals, or fractional powers that repeat in a predictable pattern.

**Example 1: an equation quadratic in \( x^2 \).** The equation

\[
x^4 - 5x^2 + 4 = 0
\]

is not quadratic in \( x \), since the highest power is 4, but it is quadratic in the repeated expression \( x^2 \). Letting \( u = x^2 \) turns the equation into

\[
u^2 - 5u + 4 = 0
\]

which factors as \( (u - 1)(u - 4) = 0 \), giving \( u = 1 \) or \( u = 4 \). Substituting back \( u = x^2 \) gives \( x^2 = 1 \) or \( x^2 = 4 \), so the solutions are \( x = 1 \), \( x = -1 \), \( x = 2 \), and \( x = -2 \), all of which check in the original equation.

**Example 2: an equation quadratic in a radical expression.** The equation

\[
(\sqrt{x})^2 - 5\sqrt{x} + 6 = 0
\]

can be written more simply as \( x - 5\sqrt{x} + 6 = 0 \), and it is quadratic in the repeated expression \( \sqrt{x} \). Letting \( u = \sqrt{x} \) gives

\[
u^2 - 5u + 6 = 0
\]

which factors as \( (u - 2)(u - 3) = 0 \), giving \( u = 2 \) or \( u = 3 \). Substituting back \( u = \sqrt{x} \) gives \( \sqrt{x} = 2 \) or \( \sqrt{x} = 3 \), so \( x = 4 \) or \( x = 9 \). Both candidates must be checked in the original equation, and substituting gives \( 4 - 5(2) + 6 = 0 \) and \( 9 - 5(3) + 6 = 0 \), so both solutions are valid.

In both examples the equation becomes a standard quadratic after substituting a new variable for the repeated expression, and the quadratic is solved by factoring or another method. Each value of the new variable is then substituted back to solve for the original variable, which may produce two solutions for each value and may require checking for extraneous solutions, especially when radicals are involved. The key is recognizing the repeated expression and confirming that the equation has the pattern \( a(u)^2 + b(u) + c = 0 \) with \( a \neq 0 \). When these features are identified, equations in quadratic form are solved accurately and all solutions are verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
