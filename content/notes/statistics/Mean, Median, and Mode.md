+++
title = "Mean, Median, and Mode"
description = ""
date = 2026-12-15T10:08:13-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "comparison"
subjects = ["statistics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the mean, median, and mode are, including how each is defined and calculated and what kind of information each provides about the center of a data set; then explore these measures through worked examples that show how to compute each one and how they behave differently when data contain outliers or repeated values.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The mean is the arithmetic average of a data set, found by adding all the values and dividing by how many there are. For values \(x_1, x_2, \dots, x_n\), the mean is written

\[
\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} = \frac{\sum x_i}{n}
\]

where \(\bar{x}\) denotes the mean, \(n\) is the number of values, and \(\sum x_i\) means the sum of all the values. The mean uses every value in the set, so it is sensitive to unusually large or small numbers.

The median is the middle value when the data are arranged in order from smallest to largest. It is commonly denoted \(\tilde{x}\) (or \(\mathrm{Med}\)), and for an ordered data set \(x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}\) it is defined by

\[
\tilde{x} = \begin{cases} x_{\left(\frac{n+1}{2}\right)}, & n \text{ odd} \\[6pt] \dfrac{x_{\left(\frac{n}{2}\right)} + x_{\left(\frac{n}{2}+1\right)}}{2}, & n \text{ even} \end{cases}
\]

If \(n\) is odd, the median is the single value in the middle position; if \(n\) is even, the median is the average of the two middle values. Because it depends only on position, the median is not thrown off by extreme values, which makes it a useful measure when the data contain outliers.

The mode is the value that appears most often in the data set, often denoted \(\mathrm{Mo}\) (or \(\hat{x}\) when a single mode is intended), and it is the value \(x_i\) whose frequency \(f_i\) is greatest:

\[
\mathrm{Mo} = x_i \quad \text{where} \quad f_i = \max_j f_j
\]

A set may have one mode, several modes, or no mode at all if every value appears equally often. The mode is the only one of the three measures that can be used for non-numerical data, such as categories, and it identifies the most common or most frequent item rather than a central numerical balance point.

**Example 1: A small data set.** Consider the values \(3, 7, 7, 2, 9\). First, compute the mean by adding the values and dividing by the count \(n = 5\):

\[
\bar{x} = \frac{3 + 7 + 7 + 2 + 9}{5} = \frac{28}{5} = 5.6
\]

So the mean is \(5.6\). Next, find the median by arranging the values in order:

\[
2, \ 3, \ 7, \ 7, \ 9
\]

Since \(n = 5\) is odd, the median is the middle value, which is \(7\), so \(\tilde{x} = 7\). Finally, find the mode by looking for the value that appears most often: \(7\) appears twice while every other value appears once, so the mode is \(7\), written \(\mathrm{Mo} = 7\). The mean \(5.6\) is pulled slightly below the median and mode because the small value \(2\) and the large value \(9\) balance unevenly around the center.

**Example 2: An even-sized data set with an outlier.** Consider the values \(4, 6, 8, 10, 12, 60\). First, compute the mean with \(n = 6\):

\[
\bar{x} = \frac{4 + 6 + 8 + 10 + 12 + 60}{6} = \frac{100}{6} \approx 16.67
\]

So the mean is about \(16.67\), noticeably inflated by the outlier \(60\). Next, find the median by arranging the values in order, which they already are:

\[
4, \ 6, \ 8, \ 10, \ 12, \ 60
\]

Since \(n = 6\) is even, the median is the average of the two middle values, \(8\) and \(10\):

\[
\tilde{x} = \frac{8 + 10}{2} = 9
\]

So the median is \(9\), which stays close to the bulk of the data and ignores the pull of \(60\). Finally, find the mode: every value appears exactly once, so this data set has no mode, written \(\mathrm{Mo} = \text{none}\). The comparison shows why the median is preferred when outliers are present—the mean of \(16.67\) is far from the typical value, while the median of \(9\) sits comfortably among the five ordinary values.

These three measures describe the center of a data set in different ways, and the choice among them depends on the data. The mean uses every value and is the natural choice for symmetric data without extreme values, but it is easily distorted by outliers. The median depends only on position and is more robust when the data are skewed or contain unusually large or small values. The mode identifies the most frequent value and is the only measure that applies to categories, but it may be absent or multiple, making it less useful for summarizing continuous numerical data. Together, the three measures give a fuller picture of the data than any one alone, and comparing them—as in the two examples above—often reveals whether the data are symmetric or skewed.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
