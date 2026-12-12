+++
title = "Quadratic Revenue Models"
description = ""
date = 2026-12-12T11:39:10+08:00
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







[task-instruction title="Task Instruction"]
Define quadratic revenue models with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]




[llm-response title="LLM Response - DeepSeek"]
A quadratic revenue model describes total revenue as a quadratic function of price or quantity, capturing the idea that raising the price increases revenue per unit but reduces the number of units sold. If a business sells \(x\) units at a price determined by a linear demand relationship, the revenue \(R\) is price times quantity, and multiplying those together produces a quadratic expression. Because the graph is a parabola opening downward, revenue rises to a maximum and then falls, which is why these models are used to find the price or quantity that maximizes revenue.

A simple example makes this concrete. Suppose a product sells at a price \(p = 50 - 2x\), where \(x\) is the number of units sold in hundreds and the price falls as more units are offered. Total revenue is price times quantity, so

\[
R(x) = x(50 - 2x) = 50x - 2x^2
\]

This is a downward-opening parabola with its maximum at the vertex. For a quadratic \(R(x) = ax^2 + bx + c\) with \(a < 0\), the vertex occurs at

\[
x = -\frac{b}{2a}
\]

Here \(a = -2\) and \(b = 50\), so the revenue-maximizing quantity is \(x = \frac{50}{4} = 12.5\), meaning 1,250 units. Substituting back gives the maximum revenue

\[
R(12.5) = 50(12.5) - 2(12.5)^2 = 625 - 312.5 = 312.5
\]

so peak revenue is about \$31,250, and any price or quantity away from this point yields less.

These models hold under specific conditions. The demand relationship must be linear, meaning price falls by a constant amount for each additional unit sold, which is a simplification that works well over modest price ranges but not across the whole market. The model assumes the business can sell all units it offers at the stated price, with no competition, inventory limits, or marketing effects changing the relationship, and it treats price and quantity as the only variables affecting revenue while costs are ignored, since revenue models describe income rather than profit. It also assumes \(a < 0\) so the parabola opens downward and a genuine maximum exists; if the coefficient were positive the model would predict ever-growing revenue, which does not reflect realistic demand. Finally, the variable \(x\) should be restricted to nonnegative values, since negative quantities have no meaning, and results should be rounded to whole units when the product cannot be sold in fractions.
[/llm-response]

[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
