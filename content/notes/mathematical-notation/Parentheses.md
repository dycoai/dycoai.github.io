+++
title = "Parentheses"
description = ""
date = 2026-12-27T10:38:59-08:00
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
variation = "notation"
subjects = ["mathematical-notation","arithmetic","algebra","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the uses of parentheses \\((\\,)\\) in mathematical notation—as grouping symbols that enclose expressions to be treated as a single quantity, as symbols indicating excluded endpoints in interval notation, and as symbols enclosing function inputs and ordered pairs of coordinates. Recognize that their meaning depends on the mathematical context, that parentheses help establish the order of operations in algebraic expressions, and that they are always used at infinite boundaries in interval notation because infinity is not an attainable real value. Understand how to distinguish parentheses from square brackets when representing endpoint inclusion and exclusion, interpret function notation such as \\(f(x)\\), and identify the coordinates of a point \\((x,y)\\), as shown through worked examples involving open, half-open, and unbounded intervals, the simplification of grouped algebraic expressions, function evaluation, and the representation of corresponding input-output pairs as points on a graph.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Parentheses, written $(\,)$ in mathematical notation, are paired symbols used mainly to group expressions, to exclude endpoints in interval notation, and to list the inputs of a function or the coordinates of a point. As grouping symbols, parentheses enclose a quantity that should be treated as a single unit, as in $2(x + 3)$, and they set the order of operations, so the expression inside is simplified first. In interval notation, a parenthesis means the endpoint next to it is excluded, as in $(1, 5)$, which stands for all real numbers $x$ with $1 < x < 5$; a square bracket would mean the endpoint is included, so $(1, 5]$ excludes $1$ but includes $5$. In function notation, parentheses hold the input, as in $f(x)$, and in coordinate notation they hold the two coordinates of a point, as in $(3, 4)$. Parentheses also always appear with infinity, as in $(-\infty, \infty)$, because infinity is never an actual number and is never included. The meaning in each case comes from context: grouping, exclusion, or enclosure of an input or coordinate pair.

**Example 1: parentheses in interval notation.** Suppose the solution to an inequality is all real numbers between $2$ and $7$, with neither endpoint included. This is written with parentheses at both ends:

$$
(2, 7)
$$

The parenthesis at $2$ says that $2$ does not belong to the interval, and the parenthesis at $7$ says that $7$ does not belong either, so the interval contains every real number strictly between them. If $2$ were included but $7$ were not, the notation would be $[2, 7)$, with a square bracket at the included end and a parenthesis at the excluded end. For an unbounded interval such as all numbers less than $3$, the notation is $(-\infty, 3)$, with a parenthesis at both ends because infinity is never attained and $3$ is excluded. This shows how a parenthesis signals an excluded boundary, and how it pairs with a square bracket when only one endpoint is included.

**Example 2: parentheses as grouping symbols, in function notation, and in coordinates.** Consider the expression $2(3x + 4) - 5$. The parentheses group the quantity $3x + 4$ so that the $2$ multiplies the whole expression, and simplifying gives

$$
2(3x + 4) - 5 = 6x + 8 - 5 = 6x + 3
$$

which shows the parentheses setting which operation happens first. In function notation, the same symbols hold the input: writing $f(x) = x^2 - 1$ means the function $f$ takes the input $x$, and evaluating at $x = 3$ is written

$$
f(3) = 3^2 - 1 = 8
$$

where the parentheses around the $3$ show that $3$ is the input being substituted. In coordinate notation, parentheses enclose the ordered pair $(3, 8)$, which names the point with horizontal coordinate $3$ and vertical coordinate $8$ on the graph of $f$. Comparing the uses, the parentheses in $2(3x + 4)$ group an expression to be calculated, the parentheses in $f(3)$ enclose an input, and the parentheses in $(3, 8)$ enclose a pair of coordinates.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
