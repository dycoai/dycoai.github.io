+++
title = "Permutations of Multisets"
description = ""
date = 2026-12-30T13:06:10-08:00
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
subjects = ["combinatorics","set-theory","discrete-mathematics","probability","natural-language-processing"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that a permutation of a multiset is an arrangement of all its elements in a sequence where elements appearing more than once are treated as indistinguishable, so two arrangements differing only by swapping identical elements count as the same permutation; if a multiset has \(n\) elements in total with distinct types appearing \(n_1, n_2, \ldots, n_k\) times where \(n_1 + n_2 + \cdots + n_k = n\), then the number of distinct permutations is \(\frac{n!}{n_1! \, n_2! \cdots n_k!}\)—you start with the \(n!\) arrangements of \(n\) distinct items and divide by \(n_1! \, n_2! \cdots n_k!\) because permuting the identical copies of each repeated element produces no new arrangement, and the larger the multiplicities, the smaller the number of distinct permutations. Apply the procedure by counting the total number of elements \(n\), identifying the multiplicity of each repeated element, writing the multiset permutation formula with \(n!\) in the numerator and the product of the multiplicity factorials in the denominator, and computing the quotient to get the number of distinct arrangements.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A permutation of a multiset is an arrangement of all its elements in a sequence, where elements that appear more than once are treated as indistinguishable, so two arrangements that differ only by swapping identical elements count as the same permutation. In general mathematical form, if a multiset has \(n\) elements in total with distinct types appearing \(n_1, n_2, \ldots, n_k\) times, where \(n_1 + n_2 + \cdots + n_k = n\), then the number of distinct permutations is

\[
\frac{n!}{n_1! \, n_2! \cdots n_k!}.
\]

In words, you start with the \(n!\) arrangements of \(n\) distinct items and divide by \(n_1! \, n_2! \cdots n_k!\) because permuting the identical copies of each repeated element produces no new arrangement; the larger the multiplicities, the smaller the number of distinct permutations.

**Example 1: Distinct permutations of the letters in "BALLOON".** Suppose we want the number of distinct arrangements of the \(7\) letters in BALLOON. First count the total number of letters and the multiplicity of each repeated letter: \(n = 7\), with \(L\) appearing \(2\) times, \(O\) appearing \(2\) times, and \(B, A, N\) each appearing \(1\) time. Apply the multiset permutation formula:

\[
\frac{7!}{2! \, 2! \, 1! \, 1! \, 1!}.
\]

Compute \(7! = 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 5040\), and \(2! = 2\), so the denominator is

\[
2! \cdot 2! = 2 \cdot 2 = 4.
\]

Divide:

\[
\frac{5040}{4} = 1260.
\]

So there are \(1260\) distinct permutations of the letters in BALLOON.

**Example 2: Distinct permutations of a multiset with three types.** Suppose a multiset has \(6\) elements: \(3\) copies of \(a\), \(2\) copies of \(b\), and \(1\) copy of \(c\), so \(n = 6\) with multiplicities \(n_1 = 3\), \(n_2 = 2\), and \(n_3 = 1\). Apply the formula:

\[
\frac{6!}{3! \, 2! \, 1!}.
\]

Compute the factorials: \(6! = 720\), \(3! = 6\), \(2! = 2\), and \(1! = 1\). The denominator is

\[
3! \cdot 2! \cdot 1! = 6 \cdot 2 \cdot 1 = 12.
\]

Divide:

\[
\frac{720}{12} = 60.
\]

So there are \(60\) distinct permutations of this multiset. In both examples, the key steps are to count the total number of elements \(n\), identify the multiplicity of each repeated element, write the multiset permutation formula with \(n!\) in the numerator and the product of the multiplicity factorials in the denominator, and then compute the quotient to get the number of distinct arrangements.
[/detailed-explanation]













[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
