+++
title = "Absolute Value Models"
description = ""
date = 2026-12-26T11:01:19-08:00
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
variation = "method"
subjects = ["mathematical-modeling","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to construct and apply an absolute value model, usually in the form \( M(x) = a|x - h| + k \), where \(|x - h|\) represents the distance between \( x \) and a reference value \( h \), \( a \) scales (and reflects when negative), and \( k \) is an added base level or tolerance—used when a quantity is measured as deviation from a target, distance from a location, or error from an ideal value, so the model ignores direction and captures only magnitude, with the vertex at \( x = h \) marking where the distance term is zero—and how applying the model means substituting a specific input, solving for the input that produces a given output, or interpreting the vertex and intercepts in context, as shown through examples of a drone's distance from a depot yielding the allowed interval \( [-50, 50] \) and a manufacturing tolerance yielding the acceptable length range \( [119.5, 120.5] \) with an error of 0.3 millimeters for a 120.3-millimeter rod.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
Constructing and applying an absolute value model means writing a quantity that depends on distance or magnitude of a difference as an absolute value function, usually in the form

\[
M(x) = a|x - h| + k
\]

where \(|x - h|\) represents the distance between \(x\) and a reference value \(h\), \(a\) scales the quantity and reflects it when negative, and \(k\) is an added constant such as a base level or tolerance. Such a model is used when a quantity is measured as deviation from a target, distance from a location, or error from an ideal value, so the model ignores direction and captures only magnitude, and the vertex at \(x = h\) marks where the distance term is zero and the quantity reaches its minimum or maximum. Applying the model means substituting a specific input, solving for the input that produces a given output, or interpreting the vertex and intercepts in the context of the problem.

**Worked example 1: an absolute value model for distance from a location.** A delivery drone's horizontal position is measured from a depot located at \(x = 0\), and the drone's distance from the depot is modeled by the absolute value function \(D(x) = |x|\) in meters, where \(x\) is the drone's position relative to the depot. The drone is programmed to stay within 50 meters of the depot. Construct the inequality that describes the allowed positions and interpret it.

Step 1 — Write the condition as an absolute value inequality. Staying within 50 meters of the depot means the distance \(|x|\) is at most 50, so

\[
|x| \le 50
\]

Step 2 — Rewrite the absolute value inequality as a compound inequality. The distance from \(x\) to 0 is at most 50, so \(x\) must lie between \(-50\) and \(50\):

\[
-50 \le x \le 50
\]

Step 3 — Interpret the result. The allowed positions are the interval

\[
[-50, 50]
\]

so the drone may be anywhere from 50 meters to the left of the depot to 50 meters to the right, including both endpoints. The absolute value model captures the distance without regard to direction, and the vertex at \(x = 0\) is where the drone is directly above the depot and the distance is zero, while the endpoints correspond to the maximum allowed distance of 50 meters.

**Worked example 2: an absolute value model for acceptable error in a manufacturing tolerance.** A machine is supposed to cut rods to a length of 120 millimeters, and a rod is acceptable if its actual length \(L\) differs from 120 millimeters by no more than 0.5 millimeters. Construct an absolute value model for the error and determine the acceptable range of lengths and the error when a rod measures 120.3 millimeters.

Step 1 — Write the error as an absolute value expression. The error is the magnitude of the difference between the actual length and the target length, so the error is

\[
E(L) = |L - 120|
\]

where \(L\) is measured in millimeters.

Step 2 — Write the acceptability condition as an absolute value inequality. Acceptable rods satisfy an error of at most 0.5 millimeters, so

\[
|L - 120| \le 0.5
\]

Step 3 — Solve the inequality for the acceptable range. Rewriting gives

\[
-0.5 \le L - 120 \le 0.5
\]

and adding 120 to all three parts gives

\[
119.5 \le L \le 120.5
\]

so acceptable rod lengths are between 119.5 and 120.5 millimeters, inclusive.

Step 4 — Apply the model to a specific rod. For a rod measuring \(L = 120.3\) millimeters, the error is

\[
E(120.3) = |120.3 - 120| = |0.3| = 0.3
\]

millimeters, which is less than 0.5 millimeters, so the rod is acceptable; its length lies inside the interval \([119.5, 120.5]\), confirming the result. The vertex of the model is at \(L = 120\), where the error is zero and the rod is exactly the target length, and the error increases linearly as the rod deviates in either direction from 120.

In both examples the absolute value function modeled a quantity that depended on the magnitude of a difference or distance. For the drone, \(D(x) = |x|\) measured distance from the depot and the condition \(|x| \le 50\) produced the allowed interval \([-50, 50]\), with the vertex at \(x = 0\) representing zero distance. For the rod, \(E(L) = |L - 120|\) measured error from the target length and the condition \(|L - 120| \le 0.5\) produced the acceptable interval \([119.5, 120.5]\), with the vertex at \(L = 120\) representing zero error and the rod of length 120.3 millimeters giving an error of 0.3 millimeters, which is within tolerance. The absolute value removed the direction of the deviation and kept only its size, so the model described the acceptable range symmetrically around the target. When the absolute value model and the inequality are set up and interpreted, the allowed values and the size of the deviation are determined accurately in context.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
