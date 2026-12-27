+++
title = "Attained Function Values"
description = ""
date = 2026-12-27T10:30:21-08:00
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
subjects = ["algebra","precalculus","calculus","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what an attained function value is—an output \\(y_0\\) for which there exists at least one input \\(x_0\\) in the domain of a function \\(f\\) satisfying \\(f(x_0)=y_0\\)—and recognize that the range of a function consists of all its attained values. Understand how to determine whether a given value is attained by identifying an input that produces exactly that output and verifying that the input belongs to the specified domain. Distinguish attained values from values that require inputs outside the domain or are approached but never reached, and recognize why attainment is essential when determining absolute maximum and minimum values, as shown through worked examples of a quadratic function on a restricted closed interval and a reciprocal function that approaches zero without ever attaining it.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An attained function value is an output that the function actually produces for at least one input in its domain. The defining mathematical condition is that a value $y_0$ is attained by a function $f$ if there exists some input $x_0$ in the domain of $f$ such that

$$
f(x_0) = y_0
$$

In words, the value $y_0$ counts as attained only when you can point to a specific allowed input $x_0$ whose output is exactly $y_0$. The set of all attained values is the range of the function. A number that the function merely approaches but never reaches, or a number that would require an input outside the domain, is not attained. This distinction matters when looking for maximum and minimum values, because an extreme value counts only if the graph actually touches that height at some allowed input.

**Example 1: an attained value and an unattained value on a restricted parabola.** Suppose $f(x) = x^2$ with the domain restricted to the interval $[1, 3]$. The value $4$ is attained, because $x = 2$ is in the domain and

$$
f(2) = 2^2 = 4
$$

The value $9$ is also attained, because $x = 3$ is in the domain and $f(3) = 9$. But the value $0$ is not attained on this domain, even though $0^2 = 0$, because the input $x = 0$ lies outside $[1, 3]$. Similarly, the value $1$ is attained at the endpoint $x = 1$, since $f(1) = 1$, so the range of this restricted function is $[1, 9]$, and every number in that interval is attained by some allowed input. This shows that whether a value is attained depends on the domain as well as on the rule.

**Example 2: a value approached but never attained, an attained value, and the effect of changing the domain.** Suppose $f(x) = \frac{1}{x}$ with domain $x > 0$. The value $0$ is not attained, because no positive input $x$ makes $\frac{1}{x} = 0$; as $x$ grows very large the outputs get arbitrarily close to $0$ without ever equaling it, so $0$ is approached but never attained. By contrast, the value $\frac{1}{2}$ is attained on the same domain, because $x = 2$ is in the domain and

$$
f(2) = \frac{1}{2}
$$

so the output $\frac{1}{2}$ is actually produced by the allowed input $2$. The range here is $(0, \infty)$, which excludes $0$ precisely because $0$ is never attained. If the domain were instead all real numbers except $0$, the same rule would still never attain $0$, since the equation $\frac{1}{x} = 0$ has no solution for any nonzero real input. This shows that changing the domain can remove attained values, but it cannot create an attained value that the rule itself never produces.
[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
