+++
title = "Five-Number Summaries"
description = ""
date = 2026-12-28T11:00:41-08:00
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
Understand that a five-number summary describes a numerical data set using the minimum, the first quartile \(Q_1\), the median \(Q_2\), the third quartile \(Q_3\), and the maximum, where the minimum and maximum are the smallest and largest values, the median is the middle value of the ordered data (or the average of the two middle values when the number of observations is even), \(Q_1\) is the median of the lower half, and \(Q_3\) is the median of the upper half. Recognize that together these five numbers locate the center, show the spread, and describe the middle half through the interquartile range \(IQR = Q_3 - Q_1\), and understand the median-of-halves convention: when the number of observations is odd, the median itself is excluded from both halves, and when the number is even, the data are split into two equal halves. Apply the procedure by ordering the data, identifying the minimum and maximum, finding the median, splitting the data into lower and upper halves under the stated convention, and taking the median of each half to get \(Q_1\) and \(Q_3\), then computing \(IQR = Q_3 - Q_1\) and the overall range as maximum minus minimum.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A five-number summary is a set of five values that describes a numerical data set: the minimum, the first quartile \(Q_1\), the median \(Q_2\), the third quartile \(Q_3\), and the maximum. The minimum and maximum are the smallest and largest data values, the median is the middle value of the ordered data (or the average of the two middle values when the number of observations is even), \(Q_1\) is the median of the lower half of the data, and \(Q_3\) is the median of the upper half. Together these five numbers locate the center of the data, show how spread out it is, and describe the middle half through the interquartile range \(IQR = Q_3 - Q_1\). The convention used here is the median-of-halves convention: when the number of observations is odd, the median itself is excluded from both halves; when the number is even, the data are split into two equal halves.

**Example 1: Constructing a five-number summary for an odd number of observations.** Suppose the data are \(4, 7, 9, 12, 15, 18, 21\), which are already in order and contain \(7\) values. First find the minimum and maximum: the minimum is \(4\) and the maximum is \(21\). Next find the median, which is the middle value in position \((7 + 1)/2 = 4\):

\[
Q_2 = 12.
\]

Under the median-of-halves convention, exclude the median and split the remaining data into the lower half \(4, 7, 9\) and the upper half \(15, 18, 21\). The first quartile is the median of the lower half:

\[
Q_1 = 7.
\]

The third quartile is the median of the upper half:

\[
Q_3 = 18.
\]

So the five-number summary is

\[
\text{minimum} = 4, \quad Q_1 = 7, \quad Q_2 = 12, \quad Q_3 = 18, \quad \text{maximum} = 21.
\]

The interquartile range is

\[
IQR = Q_3 - Q_1 = 18 - 7 = 11,
\]

and the overall range is \(21 - 4 = 17\).

**Example 2: Constructing a five-number summary for an even number of observations.** Suppose the data are \(3, 5, 8, 10, 14, 16, 19, 22\), which are already in order and contain \(8\) values. First find the minimum and maximum: the minimum is \(3\) and the maximum is \(22\). Next find the median, which is the average of the two middle values in positions \(4\) and \(5\):

\[
Q_2 = \frac{10 + 14}{2} = \frac{24}{2} = 12.
\]

Under the median-of-halves convention, split the data into the lower half \(3, 5, 8, 10\) and the upper half \(14, 16, 19, 22\). The first quartile is the median of the lower half, which is the average of its two middle values \(5\) and \(8\):

\[
Q_1 = \frac{5 + 8}{2} = \frac{13}{2} = 6.5.
\]

The third quartile is the median of the upper half, which is the average of its two middle values \(16\) and \(19\):

\[
Q_3 = \frac{16 + 19}{2} = \frac{35}{2} = 17.5.
\]

So the five-number summary is

\[
\text{minimum} = 3, \quad Q_1 = 6.5, \quad Q_2 = 12, \quad Q_3 = 17.5, \quad \text{maximum} = 22.
\]

The interquartile range is

\[
IQR = Q_3 - Q_1 = 17.5 - 6.5 = 11,
\]

and the overall range is \(22 - 3 = 19\). In both examples, the key steps are to order the data, identify the minimum and maximum, find the median, split the data into lower and upper halves under the stated convention, and take the median of each half to get \(Q_1\) and \(Q_3\).
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
