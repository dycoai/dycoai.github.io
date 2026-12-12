+++
title = "Quadratic Projectile Models"
description = ""
date = 2026-12-12T11:42:49+08:00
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
Define quadratic projectile models with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
A quadratic projectile model describes the height of an object thrown or launched into the air as a quadratic function of time, capturing the idea that gravity pulls the object downward at a constant rate while its initial upward speed carries it higher. If an object starts at an initial height with an initial upward velocity, its height \(h\) after time \(t\) is given by a downward-opening parabola. Because the graph is a parabola, the object rises to a maximum height and then falls back down, which is why these models are used to find peak height, time aloft, and landing time.

A simple example makes this concrete. Suppose a ball is thrown upward from ground level with an initial velocity of \(20\) meters per second, and gravity pulls it down at about \(5\) meters per second squared (a rounded value for convenience). The height in meters after \(t\) seconds is

\[
h(t) = 20t - 5t^2
\]

This is a downward-opening parabola with its maximum at the vertex. For a quadratic \(h(t) = at^2 + bt + c\) with \(a < 0\), the vertex occurs at

\[
t = -\frac{b}{2a}
\]

Here \(a = -5\) and \(b = 20\), so the time of maximum height is \(t = \frac{20}{10} = 2\) seconds. Substituting back gives the peak height

\[
h(2) = 20(2) - 5(2)^2 = 40 - 20 = 20
\]

so the ball reaches 20 meters at 2 seconds. Setting \(h(t) = 0\) and factoring gives \(t(20 - 5t) = 0\), so the ball returns to the ground at \(t = 4\) seconds.

These models hold under specific conditions. Gravity must act as the only vertical force, so air resistance, wind, and spin are ignored, which works reasonably well for dense, slow-moving objects over short flights but not for light objects or long distances. The launch must be near the Earth's surface, where the acceleration due to gravity is roughly constant at about \(9.8\) meters per second squared, or \(32\) feet per second squared in customary units; the simplified value of \(5\) used above corresponds to half of \(9.8\) rounded, since the standard model writes the gravity term as \(-\tfrac{1}{2}gt^2\). The object must be treated as a single point with no size or shape effects, and the initial height and initial velocity must be known and constant. The model also assumes time \(t\) is nonnegative and stops at the moment the object lands, since the parabola continues below ground mathematically but the physical motion does not. Finally, the leading coefficient must be negative so the parabola opens downward and a genuine maximum height exists.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
