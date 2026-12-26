+++
title = "Classical Logic"
description = ""
date = 2026-12-26T09:20:12-08:00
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
Understand what classical logic is—the standard system of deductive reasoning in which every proposition has exactly one of two truth values, true or false (the principle of bivalence), compound propositions are built from simple ones using the logical connectives conjunction, disjunction, negation, conditional, and biconditional governed by truth tables, and rules of inference such as modus ponens allow new true statements to be derived from accepted premises—and explore these principles through examples of truth-table evaluation and of modus ponens and proof by contradiction, showing how bivalence underlies both truth-table reasoning and the inference rules.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Classical logic is the standard system of deductive reasoning in which every proposition has exactly one of two truth values, true or false, a principle known as bivalence, and in which compound propositions are built from simple ones using the logical connectives conjunction \(\land\), disjunction \(\lor\), negation \(\neg\), conditional \(\to\), and biconditional \(\leftrightarrow\), with rules of inference specifying which conclusions follow necessarily from given premises. Under bivalence there is no third truth value and no statement that is both true and false, and the connectives are governed by truth tables, so a conjunction is true only when both parts are true, a disjunction is true when at least one part is true, a negation reverses the truth value, a conditional is false only when the antecedent is true and the consequent false, and a biconditional is true when both parts share the same truth value. Rules of inference such as modus ponens, which concludes \(Q\) from \(P \to Q\) and \(P\), allow new true statements to be derived from accepted premises, and the law of excluded middle, which asserts \(P \lor \neg P\), follows from bivalence.

**Example 1: bivalence and a truth table for a compound proposition.** Let \(P\) be "5 is odd," which is true, and \(Q\) be "5 is greater than 8," which is false. Under bivalence each proposition has exactly one truth value, so \(P\) is true and \(Q\) is false with no intermediate status. The conjunction \(P \land Q\) is false because one conjunct is false, the disjunction \(P \lor Q\) is true because at least one disjunct is true, and the negation \(\neg Q\) is true because \(Q\) is false. The conditional \(P \to Q\) is false because the antecedent is true and the consequent is false, while \(Q \to P\) is true because its antecedent is false. The law of excluded middle applied to \(Q\) gives \(Q \lor \neg Q\), which is true because \(Q\) is false and \(\neg Q\) is true, illustrating how bivalence and the connectives determine the truth value of every compound statement from the truth values of its parts.

**Example 2: a rule of inference and a proof by contradiction in classical logic.** Consider the premises "if it is raining, then the ground is wet" and "it is raining," written as \(P \to Q\) and \(P\), where \(P\) is "it is raining" and \(Q\) is "the ground is wet." Modus ponens infers \(Q\), "the ground is wet," from these premises, and the inference is valid because in every case where \(P \to Q\) and \(P\) are both true, \(Q\) must also be true. Now suppose one wants to prove a statement \(R\) by contradiction, assuming \(\neg R\) and deriving a contradiction of the form \(S \land \neg S\). Under bivalence, \(S \land \neg S\) cannot be true because \(S\) and \(\neg S\) have opposite truth values, so the assumption \(\neg R\) must be false, and by bivalence \(R\) must be true. This reasoning uses both the connectives and the absence of any third truth value, since without bivalence a contradiction would not force the negation of the assumption to be true.

In both examples classical logic assigned exactly one truth value to every proposition and used the connectives and inference rules to determine the truth values of compound statements and the validity of conclusions. In the first example bivalence fixed the truth values of \(P\) and \(Q\), and the truth tables of conjunction, disjunction, negation, and the conditional determined the truth values of the compounds and confirmed the law of excluded middle. In the second example modus ponens derived \(Q\) from \(P \to Q\) and \(P\), and proof by contradiction used bivalence to conclude \(R\) from the impossibility of \(S \land \neg S\). The principle of bivalence is therefore the foundation that makes the truth-table reasoning and the inference rules of classical logic work. When these principles are applied, statements are classified as true or false and valid conclusions are derived from premises.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
