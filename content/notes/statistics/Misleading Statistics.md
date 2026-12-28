+++
title = "Misleading Statistics"
description = ""
date = 2026-12-29T07:11:09-08:00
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
variation = "explanation"
subjects = ["statistics","mathematical-methodology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++









[learning-task title="Learning Task"]
Understand that misleading statistics occurs when statistical data, measures, or findings are presented or interpreted in ways that misrepresent the underlying evidence even though the numbers themselves may be accurate, with common sources of distortion including reporting a measure of center without the spread, using a relative change instead of an absolute change, selecting a baseline or subgroup that exaggerates a result, confusing correlation with causation, and emphasizing a dramatic-sounding percentage while hiding the small sample size or small absolute counts. Recognize that to interpret statistics accurately, readers should ask what was measured, compared with what baseline, over what time period, with what sample size, and whether the presentation shows both absolute numbers and relative changes—for example, noting that a \(50\%\) increase from \(4\) to \(6\) crimes is only an absolute increase of \(2\), or that a mean salary of \(\$80{,}000\) can be pulled far above the typical salary by a single extreme value, making the median of \(\$40{,}000\) more representative. Apply the procedure for spotting misleading statistics by asking what absolute numbers lie behind a percentage, what measure of center is being used, and whether the spread or outliers change the interpretation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Misleading statistics occurs when statistical data, measures, or findings are presented or interpreted in ways that misrepresent the underlying evidence, even though the numbers themselves may be accurate. Common sources of distortion include reporting a measure of center without the spread, using a relative change instead of an absolute change, selecting a baseline or subgroup that exaggerates a result, confusing correlation with causation, and emphasizing a dramatic-sounding percentage while hiding the small sample size or small absolute counts. To interpret statistics accurately, readers should ask what was measured, compared with what baseline, over what time period, with what sample size, and whether the presentation shows both absolute numbers and relative changes.

**Example 1: Reporting a relative increase without the absolute numbers.** Suppose a news report states that a town's number of reported crimes "increased by \(50\%\)," which sounds alarming. Suppose the actual counts are \(4\) crimes last year and \(6\) crimes this year. The relative change is

\[
\frac{6 - 4}{4} \times 100\% = \frac{2}{4} \times 100\% = 50\%,
\]

so the \(50\%\) figure is correct. However, the absolute increase is only

\[
6 - 4 = 2 \text{ crimes},
\]

and the base was very small, so an increase of two crimes can produce a large percentage. The report is misleading because it emphasizes the relative change and omits the small absolute counts. A more accurate presentation would state both: "Reported crimes rose from \(4\) to \(6\) incidents, an increase of \(2\) incidents, or \(50\%\)."

**Example 2: Using the mean without the spread or outliers.** Suppose a small company reports that its "average salary is \(\$80{,}000\)," which sounds high. Suppose the company has \(10\) employees: \(9\) employees earn \(\$40{,}000\) each, and \(1\) owner earns \(\$440{,}000\). The mean salary is

\[
\frac{9 \times 40{,}000 + 1 \times 440{,}000}{10} = \frac{360{,}000 + 440{,}000}{10} = \frac{800{,}000}{10} = 80{,}000.
\]

So the reported average of \(\$80{,}000\) is mathematically correct, but it is misleading because the single very high salary pulls the mean far above what most employees earn. The median salary is \(\$40{,}000\), which better represents a typical employee, since \(9\) of the \(10\) employees earn that amount. A more accurate presentation would report both the mean and the median, or note that one extreme value strongly affects the mean. In both examples, the key to spotting misleading statistics is to ask what absolute numbers lie behind a percentage, what measure of center is being used, and whether the spread or outliers change the interpretation.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
