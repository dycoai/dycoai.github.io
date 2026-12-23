+++
title = "Logical Connectives"
description = ""
date = 2026-12-23T07:57:09-08:00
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
subjects = ["discrete-mathematics","mathematical-logic"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what logical connectives are—symbols that join simple statements into compound statements and determine their truth conditions—including the conventional notation for "and," "or," "not," "if...then," and "if and only if," and explore these truth conditions through examples showing how conjunction requires both parts true, disjunction requires at least one part true, negation reverses the truth value, the conditional fails only when the hypothesis is true and the conclusion false, and the biconditional holds when the parts match.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Logical connectives are symbols that join simple statements into compound statements and determine when the compound statement is true based on the truth values of its parts. The conventional mathematical notation includes the conjunction "and" written as \(\land\), the disjunction "or" written as \(\lor\), the negation "not" written as \(\neg\), the conditional "if...then" written as \(\to\), and the biconditional "if and only if" written as \(\leftrightarrow\). A conjunction \(P \land Q\) is true only when both \(P\) and \(Q\) are true, a disjunction \(P \lor Q\) is true when at least one of \(P\) or \(Q\) is true, a negation \(\neg P\) is true exactly when \(P\) is false, a conditional \(P \to Q\) is false only when \(P\) is true and \(Q\) is false, and a biconditional \(P \leftrightarrow Q\) is true when \(P\) and \(Q\) have the same truth value. These truth conditions are summarized in truth tables that list every possible combination of truth values for the simple statements.

**Example 1: conjunction and disjunction.** Let \(P\) be the statement "3 is an odd number," which is true, and let \(Q\) be the statement "3 is greater than 5," which is false. The conjunction

\[
P \land Q
\]

is "3 is an odd number and 3 is greater than 5," which is false because one part is false, since a conjunction requires both parts to be true. The disjunction

\[
P \lor Q
\]

is "3 is an odd number or 3 is greater than 5," which is true because at least one part, namely \(P\), is true, showing that "or" in mathematics is inclusive and allows one or both parts to be true.

**Example 2: negation and conditional.** Using the same statements \(P\) true and \(Q\) false, the negation

\[
\neg Q
\]

is "3 is not greater than 5," which is true because \(Q\) is false, showing that negation reverses the truth value. The conditional

\[
P \to Q
\]

is "if 3 is an odd number, then 3 is greater than 5," which is false because the hypothesis \(P\) is true while the conclusion \(Q\) is false, matching the rule that a conditional fails only in that case. By contrast, the conditional

\[
Q \to P
\]

is "if 3 is greater than 5, then 3 is an odd number," which is true because the hypothesis \(Q\) is false, and a conditional with a false hypothesis is automatically true.

**Example 3: biconditional and a compound statement.** Let \(R\) be the statement "4 is even," which is true, and \(S\) be the statement "4 is divisible by 2," which is also true. The biconditional

\[
R \leftrightarrow S
\]

is true because both statements have the same truth value, showing that "if and only if" requires matching truth values. A compound statement mixing connectives, such as

\[
(P \land \neg Q) \lor S
\]

is evaluated by first finding the truth value of each part: \(\neg Q\) is true, so \(P \land \neg Q\) is true because both \(P\) and \(\neg Q\) are true, and then the disjunction with \(S\) is true because at least one part is true.

In every example the truth value of the compound statement is determined entirely by the truth values of its simple parts and by the connective joining them. Conjunction requires both parts true, disjunction requires at least one part true, negation reverses the truth value, the conditional fails only when the hypothesis is true and the conclusion is false, and the biconditional holds when the two parts match. Compound statements with several connectives are evaluated step by step according to the same rules. When these truth conditions are applied, the truth value of any compound proposition is determined accurately from the truth values of its components.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
