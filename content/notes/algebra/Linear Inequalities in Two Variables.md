+++
title = "Linear Inequalities in Two Variables"
description = ""
date = 2026-12-21T05:42:18-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what a linear inequality in two variables is—a comparison of a linear expression in two variables with a constant using an inequality sign—and how its solution set is a half-plane bounded by a line, and explore this concept through examples that show how to choose a solid or dashed boundary line depending on whether equality is included, and how to test a point to decide which side of the line to shade.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A linear inequality in two variables is a statement comparing a linear expression in two variables with a constant using an inequality sign such as \( < \), \( > \), \( \le \), or \( \ge \), rather than an equals sign. Its general mathematical forms are

\[
Ax + By < C, \quad Ax + By > C, \quad Ax + By \le C, \quad Ax + By \ge C
\]

where \( x \) and \( y \) are the variables, \( A \), \( B \), and \( C \) are real numbers, and \( A \) and \( B \) are not both zero. Unlike a linear equation in two variables, whose graph is a single line, a linear inequality in two variables has a solution set that is an entire half-plane, a region on one side of the boundary line \( Ax + By = C \). The boundary line is drawn solid when the inequality includes equality (\( \le \) or \( \ge \)) and dashed when it is strict (\( < \) or \( > \)), and the half-plane to shade is determined by testing a point that is not on the boundary line.

**Example 1: a linear inequality with a solid boundary and a positive slope.** The inequality

\[
y \le 2x + 1
\]

is linear in two variables, with boundary line \( y = 2x + 1 \). Because the inequality uses \( \le \), the boundary line is drawn solid, showing that points on the line are included. Testing the origin \( (0, 0) \) gives \( 0 \le 2(0) + 1 \), which simplifies to

\[
0 \le 1
\]

a true statement, so the half-plane containing the origin is shaded, which is the region below the line. The solution set is the closed half-plane on and below \( y = 2x + 1 \).

**Example 2: a linear inequality with a dashed boundary and a non-example.** The inequality

\[
2x + 3y > 6
\]

is linear in two variables, with boundary line \( 2x + 3y = 6 \). Because the inequality uses \( > \), the boundary line is drawn dashed, showing that points on the line are not included. Testing the origin \( (0, 0) \) gives \( 2(0) + 3(0) > 6 \), which simplifies to

\[
0 > 6
\]

a false statement, so the half-plane not containing the origin is shaded, which is the region above and to the right of the line. By contrast, the inequality

\[
x^2 + y^2 < 25
\]

is not a linear inequality in two variables because the variables are squared, so its graph is the interior of a circle rather than a half-plane.

In both examples the linear inequality in two variables has a boundary line and a shaded half-plane, and the choice of solid or dashed line depends on whether equality is included. Testing a point not on the boundary determines which side to shade, with a true result meaning the origin's side is shaded and a false result meaning the opposite side is shaded. The solution set is a region of the plane rather than a single line, and statements with squared or higher powers are not linear inequalities. When these features are checked, a linear inequality in two variables is identified, its boundary line is drawn correctly, and the correct half-plane is shaded.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
