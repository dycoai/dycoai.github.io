+++
title = "Counting Subsets of a Finite Set"
description = ""
date = 2026-12-30T12:53:58-08:00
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
variation = "method"
subjects = ["combinatorics","set-theory","discrete-mathematics","machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand that a set with \(n\) elements has \(2^{n}\) subsets in total because each of the \(n\) elements can either be included or excluded, giving \(2 \times 2 \times \cdots \times 2 = 2^{n}\) possibilities, and that to count only the subsets of a specified size \(k\) you use the binomial coefficient \(\binom{n}{k} = \frac{n!}{k!(n-k)!}\), which gives the number of ways to choose \(k\) elements from the \(n\) elements without regard to order for \(0 \le k \le n\)—so the total number of subsets depends only on the number of elements in the original set, and the number of subsets of a given cardinality is found by choosing which \(k\) elements to include. Apply the procedure by using \(2^{n}\) for the total number of subsets and \(\binom{n}{k}\) for the number of subsets of size \(k\), computing the factorials or canceling common factors, and checking that the counts are consistent with the total \(2^{n}\).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
To count subsets of a finite set, note that a set with \(n\) elements has \(2^{n}\) subsets in total, because each of the \(n\) elements can either be included or excluded, giving \(2 \times 2 \times \cdots \times 2 = 2^{n}\) possibilities. To count only the subsets of a specified size \(k\), use the binomial coefficient

\[
\binom{n}{k} = \frac{n!}{k!(n-k)!},
\]

which gives the number of ways to choose \(k\) elements from the \(n\) elements without regard to order, where \(0 \le k \le n\). In words, the total number of subsets depends only on the number of elements in the original set, and the number of subsets of a given cardinality is found by choosing which \(k\) elements to include.

**Example 1: Counting all subsets and subsets of a given size for a set of \(3\) elements.** Suppose the set is \(S = \{a, b, c\}\), so \(n = 3\). First count all subsets using the total-subset formula:

\[
2^{n} = 2^{3} = 8.
\]

These \(8\) subsets are the empty set, the three singletons \(\{a\}, \{b\}, \{c\}\), the three two-element subsets \(\{a, b\}, \{a, c\}, \{b, c\}\), and the full set \(\{a, b, c\}\). Next count the subsets of size \(k = 2\) using the binomial coefficient:

\[
\binom{3}{2} = \frac{3!}{2!(3-2)!} = \frac{3!}{2! \, 1!} = \frac{3 \cdot 2 \cdot 1}{2 \cdot 1 \cdot 1} = 3.
\]

So the set has \(8\) subsets in total and \(3\) subsets of size \(2\), matching the list \(\{a, b\}, \{a, c\}, \{b, c\}\).

**Example 2: Counting subsets of a specified size for a set of \(5\) elements.** Suppose a set has \(n = 5\) elements, and we want the number of subsets of size \(k = 2\) and the number of subsets of size \(k = 3\). First count the subsets of size \(2\):

\[
\binom{5}{2} = \frac{5!}{2!(5-2)!} = \frac{5!}{2! \, 3!} = \frac{5 \cdot 4}{2 \cdot 1} = 10.
\]

Next count the subsets of size \(3\):

\[
\binom{5}{3} = \frac{5!}{3!(5-3)!} = \frac{5!}{3! \, 2!} = \frac{5 \cdot 4}{2 \cdot 1} = 10.
\]

The two counts are equal because choosing \(2\) elements to include is the same as choosing \(3\) elements to exclude, which reflects the symmetry \(\binom{n}{k} = \binom{n}{n-k}\). As a check, the total number of subsets is

\[
2^{5} = 32,
\]

and the counts of subsets of each size are \(\binom{5}{0} = 1\), \(\binom{5}{1} = 5\), \(\binom{5}{2} = 10\), \(\binom{5}{3} = 10\), \(\binom{5}{4} = 5\), and \(\binom{5}{5} = 1\), which add to \(1 + 5 + 10 + 10 + 5 + 1 = 32\), confirming the total. In both examples, the key steps are to use \(2^{n}\) for the total number of subsets and \(\binom{n}{k}\) for the number of subsets of size \(k\), compute the factorials or cancel common factors, and check that the counts are consistent with the total \(2^{n}\).
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
