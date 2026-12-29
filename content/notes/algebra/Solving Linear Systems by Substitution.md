+++
title = "Solving Linear Systems by Substitution"
description = ""
date = 2026-12-29T08:56:36-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that to solve a system of two linear equations in two variables by substitution, you first solve one of the equations for one variable in terms of the other—for example, solving for \(y\) to get an expression like \(y = 3x - 2\)—and then substitute that expression into the other equation in place of that variable, producing a single equation in one variable that you solve; then you substitute that value back into the expression you found to get the other variable. Recognize that the solution set depends on what happens when you solve: one value for each variable gives exactly one solution, a false statement such as \(0 = 5\) means there is no solution (parallel lines), and a true statement such as \(0 = 0\) means the equations describe the same line, so there are infinitely many solutions. Apply the procedure by solving one equation for one variable, substituting that expression into the other equation, solving the resulting single-variable equation, and then substituting back to find the other variable—or recognizing a false statement as indicating no solution.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
To solve a system of two linear equations in two variables by substitution, first solve one of the equations for one variable in terms of the other—for example, solve for \(y\) to get an expression like \(y = 3x - 2\)—and then substitute that expression into the other equation in place of that variable. This produces a single equation in one variable, which you solve; then substitute that value back into the expression you found to get the other variable. The solution set depends on what happens when you solve: one value for each variable gives exactly one solution, a false statement such as \(0 = 5\) means there is no solution (parallel lines), and a true statement such as \(0 = 0\) means the equations describe the same line, so there are infinitely many solutions.

**Example 1: Solving a system with one solution.** Suppose the system is

\[
y = 2x + 1
\]

and

\[
3x + y = 11.
\]

First note that the first equation already gives \(y\) in terms of \(x\), so substitute \(2x + 1\) for \(y\) in the second equation:

\[
3x + (2x + 1) = 11.
\]

Combine like terms:

\[
5x + 1 = 11.
\]

Subtract \(1\) from both sides:

\[
5x = 10.
\]

Divide both sides by \(5\):

\[
x = 2.
\]

Now substitute \(x = 2\) back into the expression for \(y\):

\[
y = 2(2) + 1 = 4 + 1 = 5.
\]

So the solution is \(x = 2\), \(y = 5\). As a check, substitute into the second equation: \(3(2) + 5 = 6 + 5 = 11\), which matches, confirming the solution.

**Example 2: Solving a system with no solution.** Suppose the system is

\[
y = 3x + 2
\]

and

\[
y = 3x - 4.
\]

First substitute the expression for \(y\) from the first equation into the second equation:

\[
3x + 2 = 3x - 4.
\]

Subtract \(3x\) from both sides:

\[
2 = -4.
\]

This statement is false, so the two equations have no common solution. The lines are parallel and distinct, and the system has no solution. In both examples, the key steps are to solve one equation for one variable, substitute that expression into the other equation, solve the resulting single-variable equation, and then substitute back to find the other variable—or recognize a false statement as indicating no solution.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
