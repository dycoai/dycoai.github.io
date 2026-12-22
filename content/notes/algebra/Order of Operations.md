+++
title = "Order of Operations"
description = ""
date = 2026-12-15T13:38:13-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "explanation"
subjects = ["algebra","mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what the order of operations is and why a fixed sequence is needed to evaluate expressions unambiguously; then explore this concept through worked examples that show how to apply parentheses, exponents, multiplication and division, and addition and subtraction in the correct priority order step by step.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The order of operations is the agreed sequence for evaluating a mathematical expression so that everyone gets the same result. The standard order is parentheses first, then exponents, then multiplication and division from left to right, and finally addition and subtraction from left to right, often remembered by the acronym PEMDAS. The purpose is to remove ambiguity, since an expression like \( 2 + 3 \cdot 4 \) could otherwise be read as either 20 or 14 depending on which operation is done first; the order of operations fixes the answer as 14. Multiplication and division share the same priority and are done left to right, as do addition and subtraction, so the acronym is a guide to the levels rather than a strict sequence of individual letters.

**Worked example 1: evaluate \( 2 + 3 \cdot 4^2 - 6 \div 2 \).**

Step 1 — Handle exponents first. The exponent applies only to 4, so \( 4^2 = 16 \), giving

\[
2 + 3 \cdot 16 - 6 \div 2
\]

Step 2 — Do multiplication and division from left to right. The multiplication \( 3 \cdot 16 = 48 \) and the division \( 6 \div 2 = 3 \), giving

\[
2 + 48 - 3
\]

Step 3 — Do addition and subtraction from left to right. Adding \( 2 + 48 = 50 \) and then subtracting 3 gives

\[
50 - 3 = 47
\]

So the expression evaluates to 47.

**Worked example 2: evaluate \( (4 + 2)^2 - 3(5 - 1) \div 6 \).**

Step 1 — Handle parentheses first. The first parentheses give \( 4 + 2 = 6 \), and the second give \( 5 - 1 = 4 \), so the expression becomes

\[
6^2 - 3(4) \div 6
\]

Step 2 — Handle exponents. Squaring 6 gives \( 6^2 = 36 \), so

\[
36 - 3(4) \div 6
\]

Step 3 — Do multiplication and division from left to right. The multiplication \( 3(4) = 12 \) comes first, then the division \( 12 \div 6 = 2 \), giving

\[
36 - 2
\]

Step 4 — Do addition and subtraction. Subtracting gives

\[
36 - 2 = 34
\]

So the expression evaluates to 34.

In both examples the procedure is the same: work through parentheses first, then exponents, then multiplication and division from left to right, and finally addition and subtraction from left to right. Parentheses override the usual order by forcing whatever is inside them to be done first, and exponents apply only to the number or expression immediately before them unless parentheses group more. Multiplication and division are done left to right rather than multiplication always before division, and the same left-to-right rule applies to addition and subtraction. A common mistake is doing addition before multiplication, which would turn \( 2 + 3 \cdot 4 \) into 20 instead of 14, so each step should be checked against the priority levels. When these steps are followed carefully, the expression has a single unambiguous value.
[/detailed-explanation]

[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
