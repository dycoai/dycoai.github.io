+++
title = "Misleading Graphs"
description = ""
date = 2026-12-28T13:35:42-08:00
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
variation = "graph"
subjects = ["statistics","mathematical-methodology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that misleading graphs distort the interpretation of numerical data through choices in scale, axis placement, bar size, or visual emphasis even when the underlying numbers are accurate, with common distortions including starting a vertical axis above zero so differences look larger than they are, using unequal spacing or a broken axis, scaling the linear dimensions of two-dimensional or three-dimensional pictures proportionally to the data—which is misleading because doubling each dimension quadruples the area or octuples the volume—and choosing a scale that compresses or exaggerates change. Recognize that to avoid misleading readers, graphs should start the value axis at zero when comparing magnitudes, use equal spacing and consistent scales, label axes and units clearly, and size marks proportionally to the values they represent. Apply the procedure for spotting a misleading graph by checking where the axis starts, whether the scale is consistent, and whether the visual size of marks is proportional to the numbers they represent.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Misleading graphs are charts that distort the interpretation of numerical data through choices in scale, axis placement, bar size, or visual emphasis, even when the underlying numbers are accurate. Common distortions include starting a vertical axis above zero so differences look larger than they are, using unequal spacing or a broken axis, scaling the linear dimensions of two-dimensional or three-dimensional pictures proportionally to the data—which can be misleading because doubling each dimension quadruples the area or octuples the volume—and choosing a scale that compresses or exaggerates change. To avoid misleading readers, graphs should start the value axis at zero when comparing magnitudes, use equal spacing and consistent scales, label axes and units clearly, and size marks proportionally to the values they represent.

**Example 1: A bar graph with a truncated vertical axis.** Suppose a bar graph titled "Monthly Sales" has "Month" on the horizontal axis with categories January and February, and "Sales (thousands of dollars)" on the vertical axis, but the vertical axis starts at \(90\) and runs to \(100\) instead of starting at zero. The bars show January sales of \(92\) and February sales of \(98\). Because the axis starts at \(90\), the January bar has visible height \(92 - 90 = 2\) and the February bar has visible height \(98 - 90 = 8\), so the February bar looks four times as tall as the January bar, even though the actual values are \(92\) and \(98\), and February is only about \(6.5\%\) larger:

\[
\frac{98 - 92}{92} \times 100\% \approx 6.5\%.
\]

The graph is misleading because the truncated axis exaggerates the difference. It can be improved by starting the vertical axis at \(0\), so the bars have heights \(92\) and \(98\) and look nearly equal, which correctly reflects the small difference.

**Example 2: A pictograph with scaled pictures.** Suppose a pictograph titled "Books Read" has "Student" on one axis with categories Ana and Ben, and uses a small book icon to represent \(2\) books, with a note saying "each icon = \(2\) books." Ana is shown with \(3\) icons and Ben with \(6\) icons. The icons correctly represent Ana reading \(3 \times 2 = 6\) books and Ben reading \(6 \times 2 = 12\) books, so Ben read twice as many books as Ana. The graph is acceptable only if the icons are the same size and the key is clearly stated; it becomes misleading if Ben's icons are drawn with doubled width and height, because each icon has four times the area of Ana's icons. Combined with twice as many icons, Ben's total visual area is eight times Ana's, even though the actual number of books only doubled. It can be improved by keeping all icons the same size, stating the key clearly, and, when using pictures, scaling them by area or height in a way that matches the data rather than exaggerating it. In both examples, the key to spotting a misleading graph is to check where the axis starts, whether the scale is consistent, and whether the visual size of marks is proportional to the numbers they represent.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
