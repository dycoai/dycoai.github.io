+++
title = "Field of Complex Numbers"
description = ""
date = 2026-12-31T07:44:05+08:00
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
subjects = ["abstract-algebra","linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what complex numbers are, identify their real and imaginary parts, and explain the role of the imaginary unit \\(i\\). Learn how to add and multiply complex numbers, find their additive and multiplicative inverses, and use worked examples to understand why complex numbers form a field by following the fundamental rules of arithmetic.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The **field of complex numbers**, conventionally denoted by \(\mathbb{C}\), is the set of all numbers of the form

\[
\mathbb{C}=\{a+bi \mid a,b\in\mathbb{R},\ i^2=-1\},
\]

where \(a\) is the real part, \(b\) is the imaginary part, and \(i\) is the imaginary unit. Under the usual operations of addition and multiplication, complex numbers satisfy all the field axioms: both operations are closed, associative, and commutative, and multiplication is distributive over addition. The additive identity is \(0\), and the multiplicative identity is \(1\). Every complex number has an additive inverse, and every nonzero complex number has a multiplicative inverse.

**Example 1: Addition and multiplication**

Consider two complex numbers \(z=2+3i\) and \(w=4-i\). First, to add them, combine their real and imaginary parts separately:

\[
\begin{aligned}
z+w&=(2+3i)+(4-i)\\
&=(2+4)+(3-1)i\\
&=6+2i.
\end{aligned}
\]

Next, to multiply them, apply the distributive property and simplify using \(i^2=-1\):

\[
\begin{aligned}
zw&=(2+3i)(4-i)\\
&=8-2i+12i-3i^2\\
&=8+10i+3\\
&=11+10i.
\end{aligned}
\]

Both results belong to \(\mathbb{C}\), illustrating the closure property of addition and multiplication.

**Example 2: Additive and multiplicative inverses**

Consider the complex number \(z=3+4i\). First, its additive inverse is \(-z=-3-4i\). Adding these two numbers gives

\[
\begin{aligned}
z+(-z)&=(3+4i)+(-3-4i)\\
&=0.
\end{aligned}
\]

Next, since \(z\neq 0\), its multiplicative inverse exists. To calculate \(1/z\), multiply the numerator and denominator by the complex conjugate \(3-4i\):

\[
\begin{aligned}
z^{-1}&=\frac{1}{3+4i}\\
&=\frac{3-4i}{(3+4i)(3-4i)}\\
&=\frac{3-4i}{9+16}\\
&=\frac{3}{25}-\frac{4}{25}i.
\end{aligned}
\]

Finally, verify the multiplicative inverse by multiplying it by the original complex number:

\[
\begin{aligned}
zz^{-1}&=(3+4i)\left(\frac{3-4i}{25}\right)\\
&=\frac{(3+4i)(3-4i)}{25}\\
&=\frac{9-12i+12i-16i^2}{25}\\
&=\frac{9+16}{25}\\
&=1.
\end{aligned}
\]

These calculations illustrate the existence of additive and multiplicative inverses, two fundamental properties of the field of complex numbers.
[/detailed-explanation]













[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
