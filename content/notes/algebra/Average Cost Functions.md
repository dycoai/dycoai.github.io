+++
title = "Average Cost Functions"
description = ""
date = 2026-12-12T12:50:39+08:00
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






[learning-task title="Learning Task"]
Understand what an average cost function is—the cost per unit obtained by dividing total cost by production quantity, written \( A(x) = C(x)/x \) for \( x > 0 \)—and how, for a linear total cost \( C(x) = F + vx \), it becomes \( A(x) = F/x + v \), showing that average cost falls as production increases because fixed cost is spread over more units and approaches the variable cost per unit as a horizontal asymptote, as illustrated through worked examples that compute average cost at given production levels and find the production level needed to achieve a target average cost.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An average cost function gives the cost per unit of producing a product by dividing the total cost of producing \(x\) units by the number of units produced, written in the general form

\[
A(x) = \frac{C(x)}{x}
\]

where \(C(x)\) is the total cost function and \(x\) is the production quantity, with \(x > 0\) because dividing by zero units is impossible. When the total cost has the linear form \(C(x) = F + vx\), where \(F\) is the fixed cost and \(v\) is the variable cost per unit, the average cost becomes

\[
A(x) = \frac{F + vx}{x} = \frac{F}{x} + v
\]

which shows that the average cost is the fixed cost spread over the units plus the variable cost per unit. The average cost typically falls as production increases because the fixed cost is shared among more units, and it approaches the variable cost per unit as a horizontal asymptote, while the vertical asymptote at \(x = 0\) marks the impossible zero-production point.

**Worked example 1: computing average cost from a linear total cost function.** A company has a fixed cost of 3,000 dollars and a variable cost of 12 dollars per unit, so its total cost is \(C(x) = 3000 + 12x\). Find the average cost function and compute the average cost at 100 units and at 600 units.

Step 1 — Write the average cost function by dividing the total cost by \(x\):

\[
A(x) = \frac{3000 + 12x}{x} = \frac{3000}{x} + 12
\]

Step 2 — Compute the average cost at 100 units. Substituting \(x = 100\) gives

\[
A(100) = \frac{3000}{100} + 12 = 30 + 12 = 42
\]

so the average cost is 42 dollars per unit when 100 units are produced.

Step 3 — Compute the average cost at 600 units. Substituting \(x = 600\) gives

\[
A(600) = \frac{3000}{600} + 12 = 5 + 12 = 17
\]

so the average cost is 17 dollars per unit when 600 units are produced.

Step 4 — Interpret the results. Producing 600 units instead of 100 spreads the same 3,000-dollar fixed cost over six times as many units, dropping the fixed cost per unit from 30 dollars to 5 dollars and lowering the average cost from 42 dollars to 17 dollars per unit. As production grows very large, the term \(3000/x\) approaches 0 and the average cost approaches the variable cost of 12 dollars per unit, so 12 dollars is the horizontal asymptote of the average cost graph and represents the lowest possible average cost per unit.

**Worked example 2: finding the production level that achieves a target average cost.** Using the same total cost \(C(x) = 3000 + 12x\), find the production level at which the average cost is 20 dollars per unit and interpret the result.

Step 1 — Set the average cost equal to the target. Using \(A(x) = 3000/x + 12\), set

\[
\frac{3000}{x} + 12 = 20
\]

Step 2 — Isolate the fraction. Subtract 12 from both sides:

\[
\frac{3000}{x} = 8
\]

Step 3 — Solve for \(x\). Multiply both sides by \(x\) and divide by 8:

\[
3000 = 8x \quad \Rightarrow \quad x = \frac{3000}{8} = 375
\]

Step 4 — Check the result. Substituting \(x = 375\) gives

\[
A(375) = \frac{3000}{375} + 12 = 8 + 12 = 20
\]

so the average cost is exactly 20 dollars per unit at 375 units.

Step 5 — Interpret the result. At 375 units, the fixed cost contributes 8 dollars per unit and the variable cost contributes 12 dollars per unit, giving the target average cost of 20 dollars per unit. Producing fewer than 375 units gives an average cost above 20 dollars, while producing more than 375 units gives an average cost below 20 dollars, so 375 units is the minimum production level needed to reach the target average cost under this cost model.

In both examples the average cost function is obtained by dividing total cost by the production quantity, and the fixed cost per unit falls as production rises while the variable cost per unit stays constant. The average cost graph has a vertical asymptote at \(x = 0\), where production is zero and the function is undefined, and a horizontal asymptote at the variable cost per unit, which is the long-run average cost as production grows large. The average cost decreases as production increases, so higher production lowers the cost per unit, and the model can be used either to compute the average cost at a given production level or to find the production level that achieves a target average cost. When these steps are followed, average cost functions are constructed and applied accurately, and the results are interpreted in terms of fixed and variable costs.
[/detailed-explanation]

[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
