+++
title = "Side-Angle-Side Congruence Theorem"
description = ""
date = 2026-12-29T08:45:29-08:00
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
Understand that the side-angle-side (SAS) congruence theorem states that if two sides and the included angle of one triangle are congruent to the corresponding two sides and included angle of another triangle, then the two triangles are congruent—in symbols, for triangles \(ABC\) and \(DEF\), if \(AB \cong DE\), \(AC \cong DF\), and the included angle \(\angle A \cong \angle D\), then \(\triangle ABC \cong \triangle DEF\), where "included angle" means the angle formed by the two given sides and "congruent" means identical in shape and size. Recognize that the theorem holds because once the two sides and the angle between them are fixed, the third side is determined by the law of cosines, so the remaining side and the other two angles are forced to match as well. Apply the procedure by confirming that the given angle lies between the two given sides, checking that the parts correspond in the same order, and then applying SAS to conclude that the triangles—and therefore all their corresponding sides and angles—are congruent.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The side-angle-side (SAS) congruence theorem states that if two sides and the included angle of one triangle are congruent to the corresponding two sides and included angle of another triangle, then the two triangles are congruent. In mathematical form, for triangles \(ABC\) and \(DEF\), if \(AB \cong DE\), \(AC \cong DF\), and the included angle \(\angle A \cong \angle D\), then

\[
\triangle ABC \cong \triangle DEF.
\]

Here "included angle" means the angle formed by the two given sides, and "congruent" means identical in shape and size. The theorem holds because once the two sides and the angle between them are fixed, the third side is determined by the law of cosines, so the remaining side and the other two angles are forced to match as well.

**Example 1: Identifying congruent triangles from given information.** Suppose triangles \(ABC\) and \(DEF\) satisfy \(AB \cong DE\), \(AC \cong DF\), and \(\angle A \cong \angle D\). First check whether the given angle is included between the two given sides. The sides \(AB\) and \(AC\) meet at vertex \(A\), so \(\angle A\) is the included angle. Next confirm the correspondence: \(AB\) matches \(DE\), \(AC\) matches \(DF\), and the included angle \(\angle A\) matches \(\angle D\). Since two sides and the included angle match, the SAS theorem applies, so

\[
\triangle ABC \cong \triangle DEF.
\]

This means triangle \(ABC\) is identical in shape and size to triangle \(DEF\), with \(A\) matching \(D\), \(B\) matching \(E\), and \(C\) matching \(F\).

**Example 2: Finding a missing side using SAS.** Suppose triangles \(PQR\) and \(XYZ\) satisfy \(PQ \cong XY\), \(PR \cong XZ\), and \(\angle P \cong \angle X\), with \(QR = 7\), and we want to find \(YZ\). First verify the angle is included: the sides \(PQ\) and \(PR\) meet at vertex \(P\), so \(\angle P\) is the included angle. The correspondence is \(PQ\) with \(XY\), \(PR\) with \(XZ\), and included angle \(\angle P\) with included angle \(\angle X\). By the SAS theorem,

\[
\triangle PQR \cong \triangle XYZ.
\]

Because corresponding parts of congruent triangles are congruent, the side corresponding to \(QR\) is \(YZ\), so

\[
YZ = QR = 7.
\]

The other corresponding sides also match, with \(PQ\) corresponding to \(XY\) and \(PR\) corresponding to \(XZ\). In both examples, the key steps are to confirm that the given angle lies between the two given sides, check that the parts correspond in the same order, and then apply SAS to conclude that the triangles—and therefore all their corresponding sides and angles—are congruent.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
