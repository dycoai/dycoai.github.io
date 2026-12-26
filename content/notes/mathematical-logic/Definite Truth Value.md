+++
title = "Definite Truth Value"
description = ""
date = 2026-12-26T09:17:54-08:00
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
subjects = ["mathematical-logic","discrete-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand what it means for a mathematical statement to have a definite truth value—in classical logic, a statement is either true or false under a specified interpretation, regardless of whether its truth value is known or can be proved, since the law of excluded middle rules out any third option—and how a statement with free variables acquires a truth value only after the variables are specified or quantified, as shown through the example of a closed statement whose truth is a deep open problem yet still definite, and the open statement \( x^2 = 4 \), which has no truth value until \( x \) is assigned and becomes definitely true or false once bound by "there exists" or "for every."
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A mathematical statement has a definite truth value when, in classical logic, it is either true or false under a specified interpretation, regardless of whether anyone knows which value it has or can prove it. The truth value is a property of the statement itself given the meanings assigned to its symbols and the domain of its variables, so a statement is not "undecided" in the logical sense even when its truth is unknown; it simply has one of the two values true or false, and the law of excluded middle rules out any third option. A statement with free variables may have a definite truth value only after the variables are specified or quantified, while a closed statement with no free variables already has a definite truth value under the interpretation.

**Example 1: a statement whose truth value is definite but not immediately known.** Consider the statement "there are infinitely many prime numbers of the form \(n^2 + 1\)." This is a closed mathematical statement with a definite truth value under the standard interpretation of the integers and primes, because either there are infinitely many such primes or there are not, and classical logic assigns exactly one of true or false to it. Whether the statement is true or false is a deep open problem in number theory, and its truth value may not be known, but the lack of knowledge does not make the statement indefinite: it has one of the two truth values, and the law of excluded middle guarantees that it cannot be neither true nor false.

**Example 2: an open statement whose truth value depends on the variable and a quantified statement with a definite truth value.** Consider the open statement

\[
x^2 = 4
\]

which contains the free variable \(x\) and therefore has no truth value until \(x\) is specified: it is true when \(x = 2\) or \(x = -2\) and false when \(x = 3\). Once the variable is bound by a quantifier, the statement becomes closed and has a definite truth value: the statement "there exists a real number \(x\) such that \(x^2 = 4\)" is true because \(x = 2\) is an example, while the statement "for every real number \(x\), \(x^2 = 4\)" is false because \(x = 3\) is a counterexample. The open statement itself is a predicate rather than a statement with a truth value, and only after the variable is assigned or quantified does it acquire a definite truth value.

In both examples the definite truth value was a property of the statement under an interpretation, independent of whether that value was known. The statement about infinitely many primes of the form \(n^2 + 1\) has a definite truth value even though it is an open problem, while the open statement \(x^2 = 4\) had no truth value until \(x\) was specified and became a definite true or false statement once quantified as "there exists" or "for every." Classical logic therefore assigns exactly one of true or false to every closed statement, and the fact that a truth value may be unknown or difficult to determine does not make it indefinite. When a statement is closed or its variables are specified, its truth value is definite and can be investigated by proof, counterexample, or computation.
[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
