+++
title = "Scale Drawings"
description = ""
date = 2026-12-29T08:34:27-08:00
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
variation = "representation"
subjects = ["geometry","arithmetic","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that a scale drawing represents an object so that every length in the drawing is related to the corresponding actual length by the same fixed ratio called the scale—written as a ratio such as \(1:50\), meaning \(1\) unit on the drawing represents \(50\) units on the actual object, or as an equation such as \(1\text{ cm} = 2\text{ m}\)—so that if the drawing length is \(d\) and the actual length is \(a\), then \(\frac{d}{a} = \text{constant}\), meaning corresponding lengths are proportional: doubling a drawing length doubles the actual length it represents, and every part of the drawing uses the same scale factor. Apply the procedure by writing the scale as a ratio, setting up a proportion between drawing lengths and actual lengths, and solving for the unknown by cross-multiplying or dividing by the scale factor.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A scale drawing is a representation of an object in which every length in the drawing is related to the corresponding actual length by the same fixed ratio, called the scale. The scale can be written as a ratio such as \(1:50\), meaning \(1\) unit on the drawing represents \(50\) units on the actual object, or as an equation such as \(1\text{ cm} = 2\text{ m}\). In general, if the drawing length is \(d\) and the actual length is \(a\), then the scale gives

\[
\frac{d}{a} = \text{constant},
\]

so corresponding lengths are proportional: doubling a drawing length doubles the actual length it represents, and every part of the drawing uses the same scale factor.

**Example 1: Finding an actual length from a scale drawing.** Suppose a scale drawing uses the scale \(1:50\), and a wall in the drawing is \(6\text{ cm}\) long; we want the actual length of the wall. First write the scale as a ratio:

\[
\frac{\text{drawing length}}{\text{actual length}} = \frac{1}{50}.
\]

Substitute the drawing length \(6\text{ cm}\):

\[
\frac{6}{a} = \frac{1}{50}.
\]

Cross-multiply:

\[
6 \times 50 = 1 \times a.
\]

Compute the left side:

\[
6 \times 50 = 300.
\]

So

\[
a = 300\text{ cm}.
\]

Convert to meters by dividing by \(100\):

\[
300\text{ cm} = 3\text{ m}.
\]

So the actual wall is \(300\text{ cm}\), or \(3\text{ m}\), long.

**Example 2: Constructing a scale drawing from actual measurements.** Suppose a rectangular garden is \(12\text{ m}\) long and \(8\text{ m}\) wide, and we want to draw it using the scale \(1\text{ cm} = 2\text{ m}\). First find the drawing length by dividing the actual length by the scale factor \(2\text{ m}\) per \(1\text{ cm}\):

\[
\text{drawing length} = \frac{12\text{ m}}{2\text{ m/cm}} = 6\text{ cm}.
\]

Next find the drawing width the same way:

\[
\text{drawing width} = \frac{8\text{ m}}{2\text{ m/cm}} = 4\text{ cm}.
\]

So the scale drawing is a rectangle \(6\text{ cm}\) long and \(4\text{ cm}\) wide. As a check, the ratio of drawing length to actual length is

\[
\frac{6\text{ cm}}{12\text{ m}} = \frac{6\text{ cm}}{1200\text{ cm}} = \frac{1}{200},
\]

and the ratio of drawing width to actual width is

\[
\frac{4\text{ cm}}{8\text{ m}} = \frac{4\text{ cm}}{800\text{ cm}} = \frac{1}{200},
\]

so both dimensions use the same scale, confirming the drawing is consistent. In both examples, the key steps are to write the scale as a ratio, set up a proportion between drawing lengths and actual lengths, and then solve for the unknown by cross-multiplying or dividing by the scale factor.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
