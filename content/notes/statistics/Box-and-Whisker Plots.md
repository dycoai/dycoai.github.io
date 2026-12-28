+++
title = "Box-and-Whisker Plots"
description = ""
date = 2026-12-28T08:58:52-08:00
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
subjects = ["statistics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that a box-and-whisker plot summarizes the distribution of numerical data using a box and two whiskers, where the box runs from the first quartile \(Q_1\) (25th percentile) to the third quartile \(Q_3\) (75th percentile) and covers the middle half of the data, the line inside the box marks the median \(Q_2\) (the middle value of ordered data, or the average of the two middle values when the number of observations is even), and the interquartile range \(IQR = Q_3 - Q_1\) measures the spread of the middle half while the distance from the smallest to largest value shows the overall spread. Recognize that under the convention used here, the whiskers extend from the box to the minimum and maximum non-outlier values, where an outlier is a value more than \(1.5 \times IQR\) below \(Q_1\) or above \(Q_3\) and is plotted as a separate point, so the left whisker reaches the smallest non-outlier value and the right whisker reaches the largest non-outlier value. Understand how to read a box-and-whisker plot by identifying the five summary values—minimum, \(Q_1\), median, \(Q_3\), and maximum—along with any outliers, computing \(IQR = Q_3 - Q_1\) and the outlier boundaries \(Q_1 - 1.5 \times IQR\) and \(Q_3 + 1.5 \times IQR\) when needed, and then using these values to describe the center, spread, and shape of the data.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A box-and-whisker plot is a graph that summarizes the distribution of a set of numerical data using a rectangular box and two lines called whiskers. The box runs from the first quartile \(Q_1\), which represents the 25th percentile, to the third quartile \(Q_3\), which represents the 75th percentile, so the box covers the middle half of the data; the line inside the box marks the median \(Q_2\), which is the middle value of an ordered data set with an odd number of observations or the average of the two middle values when the number of observations is even. The interquartile range is \(IQR = Q_3 - Q_1\), which measures how spread out the middle half of the data are, while the overall spread is shown by the distance from the smallest to the largest value. Under the convention used here, the whiskers extend from the box to the minimum and maximum data values that are not outliers, where an outlier is a value lying more than \(1.5 \times IQR\) below \(Q_1\) or above \(Q_3\) and is plotted as a separate point; the left whisker therefore reaches the smallest non-outlier value and the right whisker reaches the largest non-outlier value, so the whiskers show the range of the non-outlier data.

**Example 1: A box-and-whisker plot of test scores.** Suppose a class of students takes a test, and the box-and-whisker plot is clearly labeled with "Test score" on the horizontal axis, scaled from \(0\) to \(100\). The plot shows a minimum of \(52\), \(Q_1 = 64\), a median of \(75\), \(Q_3 = 86\), and a maximum of \(98\), with no outliers. Reading the plot, the median score is \(75\), so at least half the students scored at or below \(75\), and at least half scored at or above \(75\). The middle half of the scores lies between \(64\) and \(86\), giving

\[
IQR = Q_3 - Q_1 = 86 - 64 = 22.
\]

The whiskers run from the box out to \(52\) on the left and \(98\) on the right, so the full range of scores is

\[
98 - 52 = 46.
\]

The box is fairly symmetric around the median, since the median \(75\) sits about halfway between \(64\) and \(86\), suggesting a roughly balanced distribution of scores.

**Example 2: A box-and-whisker plot with an outlier.** Suppose a set of daily commute times in minutes is shown in a box-and-whisker plot clearly labeled with "Commute time (minutes)" on the horizontal axis. The plot shows \(Q_1 = 18\), a median of \(24\), \(Q_3 = 30\), a left whisker reaching \(12\), a right whisker reaching \(42\), and one outlier plotted as a separate point at \(55\). First compute the interquartile range:

\[
IQR = Q_3 - Q_1 = 30 - 18 = 12.
\]

Then compute the outlier boundaries:

\[
Q_1 - 1.5 \times IQR = 18 - 1.5(12) = 18 - 18 = 0,
\]

\[
Q_3 + 1.5 \times IQR = 30 + 1.5(12) = 30 + 18 = 48.
\]

The value \(55\) lies above \(48\), so it is correctly plotted as an outlier, while the right whisker stops at the largest non-outlier value, \(42\). Reading the plot, the middle half of commute times lies between \(18\) and \(30\) minutes, the median is \(24\) minutes, and the typical non-outlier commute times range from \(12\) to \(42\) minutes, with one unusually long commute of \(55\) minutes. In both examples, the key to reading a box-and-whisker plot is to identify the five summary values—minimum, \(Q_1\), median, \(Q_3\), and maximum—along with any outliers, and then use them to describe the center, spread, and shape of the data.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
