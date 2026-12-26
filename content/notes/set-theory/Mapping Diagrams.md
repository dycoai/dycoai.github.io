+++
title = "Mapping Diagrams"
description = ""
date = 2026-12-26T15:30:32-08:00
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
subjects = ["set-theory","algebra","discrete-mathematics","mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what a mapping diagram is—a visual representation of correspondences between elements of two sets, where the domain contains the inputs, the codomain contains the possible outputs, and directed arrows indicate the assignment of inputs to outputs. Learn how to interpret mapping diagrams by following arrows from individual domain elements to their corresponding codomain elements and identifying the range as the set of outputs reached by these arrows. Recognize that a mapping diagram represents a function only when every domain element has exactly one outgoing arrow, while multiple inputs may share the same output and some codomain elements may remain unused, as shown through worked examples of a valid function mapping and an invalid mapping containing inputs with multiple or missing outgoing arrows, including how the latter can be corrected to represent a function.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A mapping diagram is a picture that shows how each element of one set is paired with an element of another set. Two shapes, usually ovals, stand side by side: the left oval holds the elements of the domain, which are the inputs, and the right oval holds the elements of the codomain, which are the possible outputs. Arrows are drawn from the inputs on the left to the outputs on the right, and each arrow represents one correspondence, meaning that the input at the arrow's tail is assigned the output at its head. To read a mapping diagram, follow the arrows from left to right: find the input, trace its arrow, and read the output it points to. A diagram represents a function exactly when every input on the left has exactly one arrow leaving it; an input with no arrow, or an input with two arrows to different outputs, means the correspondence is not a function.

**Example 1: a mapping diagram that represents a function.** Suppose the left oval is labeled with the domain $\{1, 2, 3\}$ and the right oval is labeled with the codomain $\{2, 4, 6, 8\}$. Three arrows are drawn: one from $1$ to $2$, one from $2$ to $4$, and one from $3$ to $6$.

Step 1 — Check each input for an arrow. The input $1$ has one arrow leaving it, the input $2$ has one arrow leaving it, and the input $3$ has one arrow leaving it. No input is left without an arrow, so every domain element is assigned an output.

Step 2 — Check that no input has two arrows. None of the three inputs has more than one arrow leaving it, so no input is assigned two different outputs.

Step 3 — Read the correspondences. The arrows say $1 \mapsto 2$, $2 \mapsto 4$, and $3 \mapsto 6$, which is the rule "double the input." In function notation,

$$
f(1) = 2, \quad f(2) = 4, \quad f(3) = 6
$$

Step 4 — Note the range. The output $8$ in the codomain has no arrow pointing to it, which is allowed; the codomain lists outputs permitted in principle, while the range is the set actually reached, here $\{2, 4, 6\}$. Since every input has exactly one arrow, the diagram represents a function.

**Example 2: a mapping diagram that does not represent a function, and how to repair it.** Suppose the left oval is labeled with the domain $\{1, 2, 3\}$ and the right oval is labeled with the codomain $\{3, 5, 7\}$. The arrows drawn are: two arrows from $1$, one pointing to $3$ and one pointing to $5$; one arrow from $2$ to $7$; and no arrow leaving $3$.

Step 1 — Check the input $1$. Two arrows leave $1$ and point to different outputs, so the input $1$ is assigned both $3$ and $5$. This violates the "exactly one" requirement, because

$$
f(1) = 3 \quad \text{and} \quad f(1) = 5
$$

cannot both hold for a function.

Step 2 — Check the input $3$. No arrow leaves $3$, so the domain element $3$ is assigned no output at all. This violates the "at least one" requirement, because every input in the domain must receive a value. Either flaw by itself is enough to show that the diagram is not a function; here both flaws appear at once.

Step 3 — Repair the diagram. Remove one of the two arrows leaving $1$, say the arrow to $5$, so that $1$ has exactly one arrow, now pointing to $3$. Then add one arrow leaving $3$, say to $7$. The repaired arrows are $1 \mapsto 3$, $2 \mapsto 7$, and $3 \mapsto 7$.

Step 4 — Recheck the repaired diagram. Now every input on the left has exactly one arrow leaving it, so the repaired diagram does represent a function. Notice that the output $7$ receives two arrows, from $2$ and from $3$. That is allowed, because the requirement is one output per input, not one input per output; two different inputs may share the same output. The range is $\{3, 7\}$, and the codomain value $5$ is simply unused.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
