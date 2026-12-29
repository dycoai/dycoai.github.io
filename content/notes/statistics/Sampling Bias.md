+++
title = "Sampling Bias"
description = ""
date = 2026-12-29T08:16:15-08:00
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
subjects = ["statistics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that sampling bias occurs when systematic features of the sampling process make a sample unrepresentative of the population of interest, so that some members of the population are more likely to be selected than others—and because the sample is not a fair picture of the population, statistics calculated from it such as a mean, a proportion, or a percentage can differ systematically from the true population values, with sample size not fixing the problem since a large but biased sample can still give misleading results. Recognize that bias arises from the way the sample is chosen rather than from random chance, so it tends to push estimates consistently in one direction, as when a survey conducted only among shoppers at a fitness store overrepresents fitness-oriented people or a voluntary online poll overrepresents people with strong opinions. Apply the procedure for recognizing sampling bias by asking how the sample was chosen, whether every member of the population had a fair chance of being selected, and whether the selection method systematically favors certain groups.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Sampling bias occurs when systematic features of the sampling process make a sample unrepresentative of the population of interest, so that some members of the population are more likely to be selected than others. Because the sample is not a fair picture of the population, statistics calculated from it—such as a mean, a proportion, or a percentage—can differ systematically from the true population values, and the size of the sample does not fix the problem; a large but biased sample can still give misleading results. Bias arises from the way the sample is chosen, not from random chance, so it tends to push estimates consistently in one direction.

**Example 1: A survey conducted only among shoppers at a store.** Suppose a researcher wants to estimate the proportion of adults in a town who exercise regularly, and surveys \(200\) adults by standing outside a fitness store and asking people as they leave. The sample includes only people who shop at that store, who are more likely to be interested in fitness than the town's adults in general. If \(150\) of the \(200\) respondents say they exercise regularly, the sample proportion is

\[
\frac{150}{200} = 0.75,
\]

so the survey suggests that \(75\%\) of adults exercise regularly. But the sampling method systematically favors fitness-oriented people, so this \(75\%\) is likely higher than the true proportion for the whole town. The bias arises from selecting the sample at a location tied to the topic, and the result should not be interpreted as a reliable estimate for the general population.

**Example 2: A voluntary online poll.** Suppose a news website asks visitors to answer the question "Do you support the new city budget?" and \(1200\) people respond, with \(900\) saying yes. The sample proportion is

\[
\frac{900}{1200} = 0.75,
\]

suggesting \(75\%\) support. However, the sample is self-selected: only people who visit the website and choose to respond are included, and people with strong opinions—especially those motivated to oppose or support the budget—are more likely to participate. The bias arises from voluntary response, which systematically overrepresents people with strong views and excludes those who do not visit the site or do not respond. Therefore the \(75\%\) figure should not be interpreted as the true level of support in the city; it reflects the opinions of a self-selected group rather than a random sample of residents. In both examples, the key to recognizing sampling bias is to ask how the sample was chosen, whether every member of the population had a fair chance of being selected, and whether the selection method systematically favors certain groups.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
