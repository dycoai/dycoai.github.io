+++
title = "Hypotenuse-Leg Congruence Theorem"
description = ""
date = 2026-12-28T13:06:37-08:00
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
variation = "theorem"
subjects = ["geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that the hypotenuse-leg (HL) congruence theorem states that if two right triangles have congruent hypotenuses and one pair of congruent corresponding legs, then the two triangles are congruent—in symbols, for right triangles \(ABC\) and \(DEF\) with right angles at \(C\) and \(F\), if \(AB \cong DE\) (the hypotenuses) and \(AC \cong DF\) (one pair of corresponding legs), then \(\triangle ABC \cong \triangle DEF\). Recognize that the right angle fixes the relationship between the legs and the hypotenuse through the Pythagorean theorem, so once the hypotenuse and one leg match, the remaining leg is forced to match as well, giving the two right triangles the same shape and size. Apply the procedure by confirming that both triangles are right triangles, checking that the hypotenuses match and that one pair of corresponding legs matches, applying the HL theorem to conclude congruence, and then using corresponding parts—or the Pythagorean theorem as a check—to find any missing side.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The hypotenuse-leg (HL) congruence theorem states that if two right triangles have congruent hypotenuses and one pair of congruent corresponding legs, then the two triangles are congruent. In mathematical form, for right triangles \(ABC\) and \(DEF\) with right angles at \(C\) and \(F\), if \(AB \cong DE\) (the hypotenuses) and \(AC \cong DF\) (one pair of corresponding legs), then

\[
\triangle ABC \cong \triangle DEF.
\]

In words, the right angle fixes the relationship between the legs and the hypotenuse through the Pythagorean theorem, so once the hypotenuse and one leg match, the remaining leg is forced to match as well, and the two right triangles have the same shape and size.

**Example 1: Identifying congruent right triangles from given information.** Suppose right triangles \(ABC\) and \(DEF\) have right angles at \(C\) and \(F\), with hypotenuse \(AB = 13\), leg \(AC = 5\), hypotenuse \(DE = 13\), and leg \(DF = 5\). First confirm that both triangles are right triangles, since the HL theorem applies only to right triangles. Next check the correspondence: the hypotenuses match because \(AB = DE = 13\), and one pair of corresponding legs matches because \(AC = DF = 5\). Since a hypotenuse and one leg of one right triangle are congruent to the hypotenuse and corresponding leg of the other, the HL theorem applies, so

\[
\triangle ABC \cong \triangle DEF.
\]

As a check, the remaining legs are forced to match: by the Pythagorean theorem, \(BC^2 = 13^2 - 5^2 = 169 - 25 = 144\), so \(BC = 12\), and similarly \(EF = 12\), confirming that all corresponding parts agree.

**Example 2: Finding a missing side using HL.** Suppose right triangles \(PQR\) and \(XYZ\) have right angles at \(Q\) and \(Y\), with hypotenuse \(PR = 10\), leg \(PQ = 6\), hypotenuse \(XZ = 10\), and leg \(XY = 6\), and we want the length of leg \(YZ\). First confirm that both triangles are right triangles. Check the correspondence: the hypotenuses match because \(PR = XZ = 10\), and one pair of corresponding legs matches because \(PQ = XY = 6\). By the HL theorem,

\[
\triangle PQR \cong \triangle XYZ.
\]

Because corresponding parts of congruent triangles are congruent, the leg \(QR\) corresponds to the leg \(YZ\), so \(YZ = QR\). To find \(QR\), apply the Pythagorean theorem to triangle \(PQR\):

\[
PQ^2 + QR^2 = PR^2.
\]

Substitute \(PQ = 6\) and \(PR = 10\):

\[
6^2 + QR^2 = 10^2.
\]

Simplify the squares:

\[
36 + QR^2 = 100.
\]

Subtract \(36\) from both sides:

\[
QR^2 = 64.
\]

Take the positive square root:

\[
QR = 8.
\]

Therefore

\[
YZ = QR = 8.
\]

In both examples, the key steps are to confirm that both triangles are right triangles, check that the hypotenuses match and that one pair of corresponding legs matches, apply the HL theorem to conclude the triangles are congruent, and then use corresponding parts—or the Pythagorean theorem as a check—to find any missing side.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
