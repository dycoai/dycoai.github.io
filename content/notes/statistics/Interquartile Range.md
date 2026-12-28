+++
title = "Interquartile Range"
description = ""
date = 2026-12-28T13:17:53-08:00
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
subjects = ["statistics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that the interquartile range (IQR) is a measure of spread describing how widely the middle half of a data set is distributed, given by \(IQR = Q_3 - Q_1\), where \(Q_3\) is the third quartile (the 75th percentile) and \(Q_1\) is the first quartile (the 25th percentile). Recognize that subtracting \(Q_1\) from \(Q_3\) gives the width of the interval containing the central \(50\%\) of the observations, so a larger IQR means the middle half is more spread out while a smaller IQR means it is more tightly clustered, and that the IQR is resistant to outliers because extreme values below \(Q_1\) or above \(Q_3\) typically have little or no effect on its value. Apply the procedure by ordering the data, finding \(Q_1\) and \(Q_3\) using the stated quartile convention (the median-of-halves convention, excluding the median for odd counts and splitting into equal halves for even counts), subtracting \(Q_1\) from \(Q_3\), and interpreting the result as the spread of the middle half of the data.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The interquartile range (IQR) is a measure of spread that describes how widely the middle half of a data set is distributed. Its general mathematical formula is

\[
IQR = Q_3 - Q_1,
\]

where \(Q_3\) is the third quartile (the 75th percentile) and \(Q_1\) is the first quartile (the 25th percentile). In words, the IQR is the range of the middle \(50\%\) of the data: subtracting \(Q_1\) from \(Q_3\) gives the width of the interval that contains the central half of the observations, so a larger IQR means the middle half of the data is more spread out, while a smaller IQR means it is more tightly clustered. Because the IQR is resistant to outliers, extreme values below \(Q_1\) or above \(Q_3\) typically have little or no effect on its value.

**Example 1: Calculating the IQR for an odd number of observations.** Suppose the ordered data are \(4, 7, 9, 12, 15, 18, 21\), containing \(7\) values. Under the median-of-halves convention, first find the median, which is the middle value \(12\). Exclude the median and split the remaining data into the lower half \(4, 7, 9\) and the upper half \(15, 18, 21\). The first quartile is the median of the lower half:

\[
Q_1 = 7.
\]

The third quartile is the median of the upper half:

\[
Q_3 = 18.
\]

Now apply the IQR formula:

\[
IQR = Q_3 - Q_1 = 18 - 7 = 11.
\]

So the IQR is \(11\). Interpreting this, the middle half of the data lies within an interval of width \(11\), from \(7\) to \(18\), while the full range is \(21 - 4 = 17\), showing that the central half is somewhat more concentrated than the full data set.

**Example 2: Calculating the IQR for an even number of observations.** Suppose the ordered data are \(3, 5, 8, 10, 14, 16, 19, 22\), containing \(8\) values. Under the median-of-halves convention, split the data into the lower half \(3, 5, 8, 10\) and the upper half \(14, 16, 19, 22\). The first quartile is the median of the lower half, which is the average of its two middle values \(5\) and \(8\):

\[
Q_1 = \frac{5 + 8}{2} = \frac{13}{2} = 6.5.
\]

The third quartile is the median of the upper half, which is the average of its two middle values \(16\) and \(19\):

\[
Q_3 = \frac{16 + 19}{2} = \frac{35}{2} = 17.5.
\]

Now apply the IQR formula:

\[
IQR = Q_3 - Q_1 = 17.5 - 6.5 = 11.
\]

So the IQR is \(11\). Interpreting this, the middle half of the data lies between \(6.5\) and \(17.5\), a span of \(11\) units, while the full range is \(22 - 3 = 19\), again showing that the central half is more concentrated than the full data set. In both examples, the key steps are to order the data, find \(Q_1\) and \(Q_3\) using the stated quartile convention, subtract \(Q_1\) from \(Q_3\), and then interpret the result as the spread of the middle half of the data.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
