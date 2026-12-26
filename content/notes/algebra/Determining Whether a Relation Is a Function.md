+++
title = "Determining Whether a Relation Is a Function"
description = ""
date = 2026-12-26T12:44:23-08:00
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
subjects = ["algebra","set-theory","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand how to determine whether a relation is a function by checking that every element of its domain corresponds to exactly one output: if any single input is paired with two different outputs, the relation fails, while repeated outputs from different inputs are permitted, as shown through worked examples that test a set of ordered pairs and an equation, and how the vertical line test is the graphical version of the same condition.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A relation is a set of ordered pairs, and it is a function exactly when every element of its domain corresponds to one and only one output in its range. In symbols, for a relation \(R\), the condition is that if \((x, y_1)\) and \((x, y_2)\) are both in \(R\), then

\[
y_1 = y_2
\]

so no single input \(x\) may be paired with two different outputs. To determine whether a relation is a function, identify all the inputs, check each one for repeated pairings with different outputs, and if any input appears more than once with different outputs the relation fails; if every input appears only once, or appears multiple times only with the same output, the relation is a function. Graphically, the same test is the vertical line test—a vertical line may cross the graph at most once—because a line \(x = c\) records all the outputs paired with the single input \(c\).

**Example 1: Testing a set of ordered pairs.** Consider the relation

\[
R = \{(1, 2), \; (2, 5), \; (3, 5), \; (4, 7)\}
\]

First, list the inputs, which are the first coordinates of each pair:

\[
1, \; 2, \; 3, \; 4
\]

Second, check each input for the number of different outputs paired with it. Input \(1\) appears once with output \(2\); input \(2\) appears once with output \(5\); input \(3\) appears once with output \(5\); input \(4\) appears once with output \(7\). Third, note that no input is paired with more than one output, even though the output \(5\) is shared by two different inputs. Fourth, conclude that the relation is a function, because the defining condition concerns repeated inputs with different outputs, not repeated outputs from different inputs. Now compare the relation

\[
S = \{(1, 2), \; (2, 5), \; (1, 8)\}
\]

Fifth, check the inputs of \(S\): input \(1\) appears with output \(2\) and again with output \(8\). Since \(2 \neq 8\), the input \(1\) has two different outputs, so \(S\) is not a function.

**Example 2: Testing an equation and reading its graph.** Determine whether the equation

\[
x^2 + y^2 = 9
\]

defines \(y\) as a function of \(x\). First, solve for \(y\) in terms of \(x\) by isolating \(y^2\):

\[
y^2 = 9 - x^2
\]

Second, take the square root of both sides, remembering both signs:

\[
y = \pm \sqrt{9 - x^2}
\]

Third, observe that for an input such as \(x = 0\), there are two outputs:

\[
y = \sqrt{9} = 3 \quad \text{and} \quad y = -\sqrt{9} = -3
\]

so the single input \(x = 0\) is paired with both \(3\) and \(-3\). Fourth, conclude that the equation does not define \(y\) as a function of \(x\), because one input has two different outputs. Fifth, connect this to the graph: the equation describes a circle of radius \(3\) centered at the origin, and a vertical line such as \(x = 0\) crosses the circle at \((0, 3)\) and \((0, -3)\), failing the vertical line test. Sixth, note the contrast with

\[
y = x^2
\]

where solving for \(y\) already gives a single output for each input, so every vertical line crosses the parabola at most once and the equation does define a function.

These procedures rely on clear conditions. The test applies to a relation between inputs and outputs, and the inputs must be identified as the first coordinates of the ordered pairs or as the values of the independent variable in the equation. An input may appear more than once and still satisfy the function condition as long as every occurrence has the same output, so repeated outputs from different inputs—as with \(5\) in Example 1—are permitted and do not by themselves disqualify a relation. A single input paired with two different outputs is enough to fail the condition, and the two outputs must be genuinely different; pairing an input with the same output twice does not violate the rule. For equations, solving for the output variable reveals whether a single input produces one value or several, and an even power such as \(y^2\) typically produces two signs and therefore two outputs, while an odd power or a formula already solved for \(y\) produces one. Finally, the vertical line test is the graphical version of the same condition, so an equation whose graph fails the test—like the circle—cannot represent \(y\) as a function of \(x\) on its full domain, though restricting the domain to an upper or lower semicircle can restore the function property.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
