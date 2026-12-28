+++
title = "Angle-Angle-Side Congruence Theorem"
description = ""
date = 2026-12-28T07:46:44-08:00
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
Understand what the angle-angle-side (AAS) congruence theorem states—if two angles and a nonincluded side of one triangle are congruent to the corresponding two angles and nonincluded side of another triangle, then the two triangles are congruent in shape and size, written as \(\triangle ABC \cong \triangle DEF\) when \(\angle A \cong \angle D\), \(\angle B \cong \angle E\), and \(BC \cong EF\). Recognize that a nonincluded side is a side not lying between the two given angles, and understand why AAS establishes congruence, since the triangle angle sum of \(180^\circ\) determines the third angle and the corresponding side fixes the triangle's size. Understand how to verify the correspondence between angles and sides, identify whether the given side is nonincluded, write a triangle congruence statement in the correct vertex order, and determine unknown side lengths or angle measures using corresponding parts of congruent triangles, such as finding \(XZ = PR\) after establishing \(\triangle PQR \cong \triangle XYZ\).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The angle-angle-side (AAS) congruence theorem states that if two angles and a nonincluded side of one triangle are congruent to the corresponding two angles and corresponding nonincluded side of another triangle, then the two triangles are congruent. Here "congruent" means identical in shape and size, and "nonincluded side" means a side that is not the side lying between the two given angles. The hypotheses are that in triangles \(ABC\) and \(DEF\), we have \(\angle A \cong \angle D\), \(\angle B \cong \angle E\), and a side not between those two angles, such as \(BC \cong EF\); the symbol \(\cong\) means "is congruent to," so \(\angle A \cong \angle D\) means angle \(A\) and angle \(D\) have the same measure, and \(BC \cong EF\) means side \(BC\) and side \(EF\) have the same length. The reason this establishes congruence is that the sum of the angles in any triangle is \(180^\circ\), so knowing two angles determines the third angle, which means the two triangles have all three angles matching; the given nonincluded side then fixes the size, so the remaining sides and angles are forced to match as well, making the triangles identical in shape and size.

**Example 1: Identifying congruent triangles from given information.** Suppose triangles \(ABC\) and \(DEF\) satisfy \(\angle A \cong \angle D\), \(\angle C \cong \angle F\), and side \(AB \cong DE\). First, check whether the given side is nonincluded. The side \(AB\) lies between \(\angle A\) and \(\angle B\), but the two given angles are \(\angle A\) and \(\angle C\), so \(AB\) is not between the two given angles; it is a nonincluded side. Next, confirm the correspondence: \(\angle A\) matches \(\angle D\), \(\angle C\) matches \(\angle F\), and side \(AB\) matches side \(DE\). Since two angles and a corresponding nonincluded side match, the AAS theorem applies, so

\[
\triangle ABC \cong \triangle DEF.
\]

This means triangle \(ABC\) is identical in shape and size to triangle \(DEF\), with \(A\) matching \(D\), \(B\) matching \(E\), and \(C\) matching \(F\).

**Example 2: Finding a missing side using AAS.** Suppose triangles \(PQR\) and \(XYZ\) satisfy \(\angle P \cong \angle X\), \(\angle Q \cong \angle Y\), and side \(QR \cong YZ\), with \(PR = 9\), and we want to find \(XZ\). First, verify the side is nonincluded: \(QR\) lies between \(\angle Q\) and \(\angle R\), while the given angles are \(\angle P\) and \(\angle Q\), so \(QR\) is not between the two given angles. The correspondence is \(\angle P\) with \(\angle X\), \(\angle Q\) with \(\angle Y\), and side \(QR\) with side \(YZ\). By the AAS theorem,

\[
\triangle PQR \cong \triangle XYZ.
\]

This means triangle \(PQR\) is identical in shape and size to triangle \(XYZ\), with \(P\) matching \(X\), \(Q\) matching \(Y\), and \(R\) matching \(Z\). Because corresponding parts of congruent triangles are congruent, the side corresponding to \(PR\) is \(XZ\), so

\[
XZ = PR = 9.
\]

The other corresponding sides also match, with \(PQ\) corresponding to \(XY\) and \(QR\) corresponding to \(YZ\). In both examples, the key steps are to confirm that the given side is not between the two given angles, check that the parts correspond in the same order, and then apply AAS to conclude that the triangles—and therefore all their corresponding sides and angles—are congruent.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
