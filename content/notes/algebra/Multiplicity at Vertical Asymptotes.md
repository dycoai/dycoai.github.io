+++
title = "Multiplicity at Vertical Asymptotes"
description = ""
date = 2026-12-12T14:03:36+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction"]
Explain multiplicity at vertical asymptotes of rational functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which the multiplicity rules apply with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Multiplicity at a vertical asymptote of a rational function refers to how many times the factor \((x - c)\) appears in the denominator after all shared factors have been canceled, and it governs how the two branches of the graph behave on either side of the vertical line \(x = c\). When the multiplicity is odd, the graph approaches the asymptote from opposite directions—one side plunges toward \(-\infty\) while the other climbs toward \(+\infty\)—so the branches point the same way rather than mirroring each other. When the multiplicity is even, both branches head toward the same infinity, either both toward \(+\infty\) or both toward \(-\infty\), so the graph looks like it bounces off the asymptote rather than crossing through it.

A simple example makes this concrete. Compare two functions with vertical asymptotes at \(x = 2\). First consider

\[
f(x) = \frac{1}{x - 2}
\]

The factor \((x - 2)\) appears once in the denominator, so the multiplicity is 1, which is odd. Checking the two sides confirms the opposite behavior:

\[
f(x) \to -\infty \ \text{as} \ x \to 2^-, \qquad f(x) \to +\infty \ \text{as} \ x \to 2^+
\]

Now consider

\[
g(x) = \frac{1}{(x - 2)^2}
\]

The factor appears twice, so the multiplicity is 2, which is even. Here both sides head the same way:

\[
g(x) \to +\infty \ \text{as} \ x \to 2^- \quad \text{and} \quad g(x) \to +\infty \ \text{as} \ x \to 2^+
\]

The squared denominator is always positive, so the output cannot go negative, and the graph rises on both sides of the asymptote instead of flipping.

These multiplicity rules apply under specific conditions. The function must be a rational function written with its numerator and denominator fully factored, since the multiplicity is counted only after any shared factors have been canceled; a factor that appears in both top and bottom cancels and produces a hole rather than an asymptote, so it does not contribute to the multiplicity. The factor \((x - c)\) must appear in the denominator more times than in the numerator, which guarantees a vertical asymptote at \(x = c\) rather than a removable gap. The multiplicity is the remaining count in the denominator, and only its parity—whether it is odd or even—determines the side behavior, while the exact count above 1 does not change the odd-versus-even pattern. The sign of the leading coefficients also matters for which infinity the branches approach: an even multiplicity sends both branches toward the same sign, but whether that sign is positive or negative depends on the numerator and the denominator's other factors. Finally, the rules describe the graph's behavior near the asymptote and say nothing about the function's value at \(x = c\), where the function remains undefined regardless of the multiplicity.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
