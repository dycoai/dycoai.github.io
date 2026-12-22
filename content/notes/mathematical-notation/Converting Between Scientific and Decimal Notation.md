+++
title = "Converting Between Scientific and Decimal Notation"
description = ""
date = 2026-12-18T08:50:52-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["mathematical-notation","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to convert between scientific notation and decimal notation without changing a number's value, and explore these procedures through worked examples that show how to use the exponent to move the decimal point right or left when converting to decimal form, and how to count decimal places to find the coefficient and exponent when converting to scientific notation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Converting between scientific notation and decimal notation means rewriting a number from the form \( a \times 10^n \) into its ordinary decimal form, or the reverse, without changing its value. To convert from scientific notation to decimal notation, look at the exponent \( n \): a positive exponent means move the decimal point \( n \) places to the right, a negative exponent means move it \( |n| \) places to the left, and an exponent of zero means leave it where it is. To convert from decimal notation to scientific notation, move the decimal point until exactly one nonzero digit sits to its left, count how many places it moved, and use that count as the exponent, positive if the original number was large and the point moved left, negative if the number was small and the point moved right. The purpose is to make very large or very small numbers easier to read and compare while keeping the same value.

**Worked example 1: convert \( 3.6 \times 10^5 \) to decimal notation.**

Step 1 — Identify the exponent. The exponent is \( 5 \), which is positive, so the decimal point moves 5 places to the right.

Step 2 — Move the decimal point. Starting from \( 3.6 \), moving 5 places to the right requires adding zeros after the 6:

\[
3.6 \rightarrow 36 \rightarrow 360 \rightarrow 3600 \rightarrow 36000 \rightarrow 360000
\]

Step 3 — Write the result. The decimal form is

\[
3.6 \times 10^5 = 360{,}000
\]

which shows that a positive exponent produces a large number.

**Worked example 2: convert \( 0.000047 \) to scientific notation.**

Step 1 — Locate the first nonzero digit. The first nonzero digit is 4, so the coefficient will start with 4.

Step 2 — Move the decimal point to sit just after the 4. Moving from \( 0.000047 \) to \( 4.7 \) requires moving the decimal point 5 places to the right.

Step 3 — Determine the sign of the exponent. Since the original number is less than 1 and the decimal point moved right, the exponent is negative, so the exponent is \( -5 \).

Step 4 — Write the result. The scientific notation is

\[
0.000047 = 4.7 \times 10^{-5}
\]

which shows that a negative exponent produces a small number.

In both examples the conversion is controlled by the exponent and by counting how many places the decimal point moves. From scientific to decimal, a positive exponent moves the point right and a negative exponent moves it left, with zeros added as needed to fill the places. From decimal to scientific, the decimal point moves until exactly one nonzero digit is to its left, and the number of places moved becomes the exponent, negative when the original number is small and positive when it is large. The coefficient must always lie between 1 and 10 in absolute value, so a result like \( 12 \times 10^3 \) is not normalized and must be rewritten as \( 1.2 \times 10^4 \). The conversion never changes the value, only the form, so converting back always returns the original number. When these steps are followed carefully, any number can be moved between scientific and decimal notation accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
