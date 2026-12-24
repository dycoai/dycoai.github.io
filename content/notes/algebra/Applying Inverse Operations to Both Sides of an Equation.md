+++
title = "Applying Inverse Operations to Both Sides of an Equation"
description = ""
date = 2026-12-24T09:14:58-08:00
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
subjects = ["algebra","mathematical-methodology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand how to apply inverse operations to both sides of an equation—undoing the operations acting on the variable in reverse order by adding or subtracting the same quantity, multiplying or dividing by the same nonzero quantity, or raising both sides to a power that reverses a root, always applying the operation to the entire side—so the equation stays balanced and is transformed step by step into simpler equivalent equations until the variable stands alone, while recognizing that operations such as squaring both sides are not reversible in general and require checking for extraneous solutions, as shown through worked examples of a linear equation and an equation with a square root.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Applying inverse operations to both sides of an equation means performing the same operation on each side that undoes an operation already present, so the equation stays balanced and the variable can be isolated. The procedure is to identify the operations acting on the variable in the order they were applied, then undo them in reverse order by adding or subtracting the same quantity on both sides, multiplying or dividing both sides by the same nonzero quantity, or raising both sides to a power that reverses a root, always applying the operation to the entire side. The purpose is to transform the equation step by step into simpler equivalent equations with the same solution set until the variable stands alone, and valid inverse operations preserve equivalence because they are reversible and keep both sides equal; operations that are not reversible in this way, such as squaring both sides, can introduce extraneous solutions and require checking.

**Worked example 1: applying inverse operations in reverse order to a linear equation.** Solve

\[
\frac{3x}{4} - 5 = 7
\]

Step 1 — Identify the operations acting on \(x\). The variable \(x\) is first multiplied by 3, divided by 4, and then 5 is subtracted, so the inverse operations will be applied in reverse order: add 5, multiply by 4, divide by 3.

Step 2 — Undo the subtraction by adding 5 to both sides:

\[
\frac{3x}{4} - 5 + 5 = 7 + 5
\]

which simplifies to

\[
\frac{3x}{4} = 12
\]

Step 3 — Undo the division by multiplying both sides by 4:

\[
4 \cdot \frac{3x}{4} = 4 \cdot 12
\]

which simplifies to

\[
3x = 48
\]

Step 4 — Undo the multiplication by dividing both sides by 3:

\[
\frac{3x}{3} = \frac{48}{3}
\]

which gives

\[
x = 16
\]

Step 5 — Check the solution. Substituting \(x = 16\) into the original equation gives \(\frac{3(16)}{4} - 5 = \frac{48}{4} - 5 = 12 - 5 = 7\), matching the right side, so \(x = 16\) is correct and each inverse operation preserved the equivalence of the equation.

**Worked example 2: applying inverse operations to an equation with a square root.** Solve

\[
\sqrt{2x + 1} + 3 = 8
\]

Step 1 — Identify the operations acting on \(x\). The variable \(x\) is multiplied by 2, 1 is added, the square root is taken, and then 3 is added, so the inverse operations will be applied in reverse order: subtract 3, square both sides, subtract 1, divide by 2.

Step 2 — Undo the addition by subtracting 3 from both sides:

\[
\sqrt{2x + 1} + 3 - 3 = 8 - 3
\]

which simplifies to

\[
\sqrt{2x + 1} = 5
\]

Step 3 — Undo the square root by squaring both sides, since the square root and squaring are inverse operations on nonnegative quantities:

\[
\left(\sqrt{2x + 1}\right)^2 = 5^2
\]

which simplifies to

\[
2x + 1 = 25
\]

Step 4 — Undo the addition by subtracting 1 from both sides:

\[
2x = 24
\]

Step 5 — Undo the multiplication by dividing both sides by 2:

\[
x = 12
\]

Step 6 — Check the solution in the original equation. Substituting \(x = 12\) gives \(\sqrt{2(12) + 1} + 3 = \sqrt{25} + 3 = 5 + 3 = 8\), matching the right side, so \(x = 12\) is correct. Squaring both sides is not reversible in general and can introduce extraneous solutions, which is why the check is essential; here the candidate passes and the solution set is \(\{12\}\).

In both examples the inverse operations are applied to both sides in the reverse order of the operations acting on the variable, so each step undoes one layer of the equation while keeping the two sides equal. Adding or subtracting the same quantity, multiplying or dividing by the same nonzero quantity, and taking a matching root or power are all inverse operations that preserve equivalence when applied carefully, and simplifying after each step keeps the equation manageable. Squaring both sides can enlarge the solution set, so every candidate must be checked in the original equation to reject extraneous solutions. When these steps are followed, inverse operations isolate the variable accurately and the solution is verified.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
