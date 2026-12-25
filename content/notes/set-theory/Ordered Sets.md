+++
title = "Ordered Sets"
description = ""
date = 2026-12-25T10:01:39-08:00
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
subjects = ["set-theory","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
An ordered set is a set \( S \) together with a binary relation, usually written \( \le \), that compares elements of the set in a consistent way, written as the pair \( (S, \le) \), where the relation is a partial order when it satisfies reflexivity (\( a \le a \)), antisymmetry (if \( a \le b \) and \( b \le a \) then \( a = b \)), and transitivity (if \( a \le b \) and \( b \le c \) then \( a \le c \))—and a partial order allows some pairs of elements to be incomparable, whereas a total order requires every pair to be comparable so that for any \( a \) and \( b \), either \( a \le b \) or \( b \le a \), making every total order a partial order but not conversely, as shown through examples of the real numbers \( \mathbb{R} \) with the usual \( \le \) as a total order and the power set of \( \{1, 2\} \) with inclusion as a partial order in which \( \{1\} \) and \( \{2\} \) are incomparable.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An ordered set is a set \(S\) together with a binary relation, usually written \(\le\), that compares elements of the set in a consistent way, and the pair is written

\[
(S, \le)
\]

The relation is a partial order when it satisfies three properties for all \(a, b, c\) in \(S\): reflexivity, meaning every element is comparable to itself,

\[
a \le a
\]

antisymmetry, meaning two elements that each precede the other must be equal,

\[
a \le b \ \text{and} \ b \le a \ \Rightarrow \ a = b
\]

and transitivity, meaning the relation carries through chains,

\[
a \le b \ \text{and} \ b \le c \ \Rightarrow \ a \le c
\]

A partial order allows some pairs of elements to be incomparable—neither \(a \le b\) nor \(b \le a\) need hold—whereas a total order requires every pair to be comparable, so that for any \(a\) and \(b\) in \(S\), either \(a \le b\) or \(b \le a\). Every total order is a partial order, but not every partial order is total.

**Example 1: A total order, the real numbers.** Consider the real numbers \(\mathbb{R}\) with the usual relation \(a \le b\). First, check reflexivity: every real number satisfies \(a \le a\). Second, check antisymmetry: if \(a \le b\) and \(b \le a\), then \(a = b\) for real numbers. Third, check transitivity: if \(a \le b\) and \(b \le c\), then \(a \le c\), which is the familiar ordering of the number line. Fourth, check comparability: for any two real numbers \(a\) and \(b\), either \(a \le b\) or \(b \le a\), since one of them lies to the left of the other on the line. The pair \((\mathbb{R}, \le)\) is therefore a total order, and it is also a partial order—showing that total orders are the special case in which no two elements are left incomparable.

**Example 2: A partial order that is not total, subsets under inclusion.** Consider a collection of sets, say the power set of \(\{1, 2\}\), which is

\[
\mathcal{P}(\{1, 2\}) = \{\varnothing, \{1\}, \{2\}, \{1, 2\}\}
\]

with the relation \(A \le B\) meaning \(A \subseteq B\), that is, every element of \(A\) is also an element of \(B\). First, check reflexivity: every set is a subset of itself, so \(A \subseteq A\). Second, check antisymmetry: if \(A \subseteq B\) and \(B \subseteq A\), then \(A\) and \(B\) have the same elements, so \(A = B\). Third, check transitivity: if \(A \subseteq B\) and \(B \subseteq C\), then every element of \(A\) lies in \(B\) and hence in \(C\), so \(A \subseteq C\). Fourth, check comparability: the sets \(\{1\}\) and \(\{2\}\) are incomparable, since neither is a subset of the other—\(\{1\} \not\subseteq \{2\}\) and \(\{2\} \not\subseteq \{1\}\). The relation is therefore a partial order but not a total order, and the incomparable pair is exactly what distinguishes it from the real numbers in Example 1. Note also that \(\varnothing\) is below every set and \(\{1, 2\}\) is above every set, so the collection has a least and a greatest element even though it is not totally ordered.

These examples show what an ordered set is and how partial and total orders differ. The relation must be reflexive, antisymmetric, and transitive to qualify as a partial order, and these three properties are what make the comparison consistent enough to reason with. A total order adds the requirement that every pair be comparable, so a total order is a partial order with no incomparable pairs, while a partial order may leave many pairs unrelated—as \(\{1\}\) and \(\{2\}\) are under inclusion. Partial orders arise naturally when elements are compared by containment, divisibility, or precedence, where some items simply have no order between them, while total orders arise when elements can always be lined up on a single scale. Finally, the notation \((S, \le)\) emphasizes that the order is part of the structure: the same set can carry different order relations, and changing the relation changes which pairs are comparable and whether the order is total.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]