+++
title = "Side-Side-Side Congruence Theorem"
description = ""
date = 2026-12-29T08:47:37-08:00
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
Understand that the side-side-side (SSS) congruence theorem states that if all three sides of one triangle are congruent to the corresponding three sides of another triangle, then the two triangles are congruent—in symbols, for triangles \(ABC\) and \(DEF\), if \(AB \cong DE\), \(BC \cong EF\), and \(AC \cong DF\), then \(\triangle ABC \cong \triangle DEF\), where "congruent" means identical in shape and size. Recognize that the theorem holds because once the three side lengths are fixed, the angles are forced by the law of cosines, so the two triangles must have the same three angles and therefore the same shape as well as the same size. Apply the procedure by checking that all three pairs of corresponding sides match in the same order, applying SSS to conclude that the triangles are congruent, and then using corresponding parts to find any missing side or angle.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The side-side-side (SSS) congruence theorem states that if all three sides of one triangle are congruent to the corresponding three sides of another triangle, then the two triangles are congruent. In mathematical form, for triangles \(ABC\) and \(DEF\), if \(AB \cong DE\), \(BC \cong EF\), and \(AC \cong DF\), then

\[
\triangle ABC \cong \triangle DEF.
\]

Here "congruent" means identical in shape and size, and the theorem holds because once the three side lengths are fixed, the angles are forced by the law of cosines, so the two triangles must have the same three angles and therefore the same shape as well as the same size.

**Example 1: Identifying congruent triangles from given information.** Suppose triangles \(ABC\) and \(DEF\) satisfy \(AB = 5\), \(BC = 7\), \(AC = 9\), and \(DE = 5\), \(EF = 7\), \(DF = 9\). First confirm the correspondence: \(AB\) matches \(DE\) with length \(5\), \(BC\) matches \(EF\) with length \(7\), and \(AC\) matches \(DF\) with length \(9\). Since all three pairs of corresponding sides are congruent, the SSS theorem applies, so

\[
\triangle ABC \cong \triangle DEF.
\]

This means triangle \(ABC\) is identical in shape and size to triangle \(DEF\), with \(A\) matching \(D\), \(B\) matching \(E\), and \(C\) matching \(F\).

**Example 2: Finding a missing angle using SSS.** Suppose triangles \(PQR\) and \(XYZ\) satisfy \(PQ \cong XY\), \(QR \cong YZ\), and \(PR \cong XZ\), with \(\angle Q = 62^\circ\), and we want to find \(\angle Y\). First confirm the correspondence: \(PQ\) matches \(XY\), \(QR\) matches \(YZ\), and \(PR\) matches \(XZ\). Since all three pairs of corresponding sides are congruent, the SSS theorem applies:

\[
\triangle PQR \cong \triangle XYZ.
\]

Because corresponding parts of congruent triangles are congruent, the angle corresponding to \(\angle Q\) is \(\angle Y\), so

\[
\angle Y = \angle Q = 62^\circ.
\]

The other corresponding angles also match, with \(\angle P\) corresponding to \(\angle X\) and \(\angle R\) corresponding to \(\angle Z\). In both examples, the key steps are to check that all three pairs of corresponding sides match in the same order, apply SSS to conclude that the triangles are congruent, and then use corresponding parts to find any missing side or angle.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
