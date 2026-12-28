+++
title = "Angle-Side-Angle Congruence Theorem"
description = ""
date = 2026-12-28T07:50:47-08:00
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
Understand what the angle-side-angle (ASA) congruence theorem states—if two angles and the included side of one triangle are congruent to the corresponding two angles and included side of another triangle, then the two triangles are congruent in shape and size, written as \(\triangle ABC \cong \triangle DEF\) when \(\angle A \cong \angle D\), \(\angle B \cong \angle E\), and the included side \(AB \cong DE\). Recognize that an included side is the side lying between the two given angles, whose endpoints are the vertices of those angles, and understand why ASA establishes congruence, since the triangle angle sum of \(180^\circ\) determines the third angle and the fixed included side forces the two triangles to have the same size and shape. Understand how to verify the correspondence between angles and sides, identify whether the given side is included between the two given angles, write a triangle congruence statement in the correct vertex order, and determine unknown side lengths or angle measures using corresponding parts of congruent triangles, such as finding \(XZ = PR\) after establishing \(\triangle PQR \cong \triangle XYZ\).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The angle-side-angle (ASA) congruence theorem states that if two angles and the included side of one triangle are congruent to the corresponding two angles and corresponding included side of another triangle, then the two triangles are congruent. Here "congruent" means identical in shape and size, and "included side" means the side that lies between the two given angles—that is, the side whose endpoints are the vertices of those two angles. The hypotheses are that in triangles \(ABC\) and \(DEF\), we have \(\angle A \cong \angle D\), \(\angle B \cong \angle E\), and the included side \(AB \cong DE\), where \(\cong\) means "is congruent to." The reason this establishes congruence is that the sum of the angles in any triangle is \(180^\circ\), so knowing two angles determines the third angle; with all three angles matching and the side between the two known angles fixed in length, the two triangles are forced to have the same size and shape, so all remaining sides and angles match as well.

**Example 1: Identifying congruent triangles from given information.** Suppose triangles \(ABC\) and \(DEF\) satisfy \(\angle A \cong \angle D\), \(\angle B \cong \angle E\), and side \(AB \cong DE\). First, check whether the given side is included. The side \(AB\) lies between \(\angle A\) and \(\angle B\), and those are exactly the two given angles, so \(AB\) is the included side. Next, confirm the correspondence: \(\angle A\) matches \(\angle D\), \(\angle B\) matches \(\angle E\), and the included side \(AB\) matches the included side \(DE\). Since two angles and their included side match, the ASA theorem applies, so

\[
\triangle ABC \cong \triangle DEF.
\]

This means triangle \(ABC\) is identical in shape and size to triangle \(DEF\), with \(A\) matching \(D\), \(B\) matching \(E\), and \(C\) matching \(F\).

**Example 2: Finding a missing side using ASA.** Suppose triangles \(PQR\) and \(XYZ\) satisfy \(\angle P \cong \angle X\), \(\angle Q \cong \angle Y\), and side \(PQ \cong XY\), with \(PR = 8\), and we want to find \(XZ\). First, verify the side is included: \(PQ\) lies between \(\angle P\) and \(\angle Q\), and those are the two given angles, so \(PQ\) is the included side. The correspondence is \(\angle P\) with \(\angle X\), \(\angle Q\) with \(\angle Y\), and included side \(PQ\) with included side \(XY\). By the ASA theorem,

\[
\triangle PQR \cong \triangle XYZ.
\]

This means triangle \(PQR\) is identical in shape and size to triangle \(XYZ\), with \(P\) matching \(X\), \(Q\) matching \(Y\), and \(R\) matching \(Z\). Because corresponding parts of congruent triangles are congruent, the side corresponding to \(PR\) is \(XZ\), so

\[
XZ = PR = 8.
\]

The other corresponding sides also match, with \(QR\) corresponding to \(YZ\). In both examples, the key steps are to confirm that the given side lies between the two given angles, check that the parts correspond in the same order, and then apply ASA to conclude that the triangles—and therefore all their corresponding sides and angles—are congruent.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
