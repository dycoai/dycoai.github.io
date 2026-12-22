+++
title = "Taking the Complex Conjugate of Each Entry of a Vector"
description = ""
date = 2026-11-29T05:11:43-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Explain entrywise complex conjugation of a vector, work through an example, and state when it applies.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Taking the complex conjugate of each entry of a vector means flipping the sign of the imaginary part of every component while leaving the real part unchanged. For a vector \(\mathbf{v}\) with entries \(v_1, v_2, \dots, v_n\), the conjugate vector is written \(\overline{\mathbf{v}}\) and has entries \(\overline{v_1}, \overline{v_2}, \dots, \overline{v_n}\). In symbols, if \(v_k = a_k + i b_k\) where \(a_k\) and \(b_k\) are real numbers and \(i^2 = -1\), then \(\overline{v_k} = a_k - i b_k\). This operation is applied entry by entry, so the vector keeps its size and shape.

For a worked example, take the vector \(\mathbf{v} = (3 + 2i,\; -1 - 4i,\; 5)\). The first entry has real part \(3\) and imaginary part \(2\), so its conjugate is \(3 - 2i\). The second entry has real part \(-1\) and imaginary part \(-4\), so its conjugate is \(-1 + 4i\). The third entry \(5\) is real (imaginary part \(0\)), so its conjugate is just \(5\). Therefore,
\[
\overline{\mathbf{v}} = (3 - 2i,\; -1 + 4i,\; 5).
\]
Notice that each entry changed only in the sign of its imaginary part, and the vector still has three entries.

This operation always works for any vector whose entries are complex numbers, including real numbers (which count as complex numbers with imaginary part zero). The main condition is that each entry must be a complex number so that "real part" and "imaginary part" are defined; for real vectors, conjugation changes nothing. Also, taking the conjugate twice returns the original vector, since \(\overline{\overline{v_k}} = v_k\) for every entry. These facts hold for vectors of any length and do not require the entries to satisfy any extra equation or inequality.
[/detailed-explanation]

[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
