+++
title = "Linear Models"
description = ""
date = 2026-12-20T10:27:26-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what a linear model is—a relationship in which one quantity changes at a constant rate with respect to another, written as \( y = mx + b \)—and how the slope represents the rate of change and the intercept the starting value, and explore this concept through worked examples that show how to construct a model from a stated rate and starting value or from two data points, and how to use the model to make predictions.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A linear model is a mathematical relationship in which one quantity changes at a constant rate with respect to another, written in the general form

\[
y = mx + b
\]

where \( y \) is the quantity being predicted, \( x \) is the input variable, \( m \) is the constant rate of change or slope, and \( b \) is the starting value or y-intercept. The purpose of a linear model is to describe a real-world situation that grows or shrinks at a steady rate, allowing predictions to be made for values beyond the given data. The slope represents the change in \( y \) for each one-unit increase in \( x \), and the intercept represents the value of \( y \) when \( x = 0 \), so both numbers carry practical meaning in the situation being modeled.

**Worked example 1: constructing and applying a linear model for a cost situation.** A rental company charges a flat fee of 25 dollars plus 8 dollars per hour. Write a linear model for the total cost and use it to find the cost for 6 hours.

Step 1 — Identify the variables. Let \( C \) be the total cost in dollars and \( h \) be the number of hours rented.

Step 2 — Identify the starting value. The flat fee of 25 dollars is charged regardless of the hours, so it is the y-intercept, giving \( b = 25 \).

Step 3 — Identify the rate of change. The charge of 8 dollars per hour is the slope, since the cost increases by 8 dollars for each additional hour, giving \( m = 8 \).

Step 4 — Write the linear model. Substituting the slope and intercept into \( y = mx + b \) gives

\[
C = 8h + 25
\]

Step 5 — Apply the model. Substituting \( h = 6 \) gives

\[
C = 8(6) + 25 = 48 + 25 = 73
\]

so renting for 6 hours costs 73 dollars, and the model can be used for any number of hours by substituting the desired value of \( h \).

**Worked example 2: constructing and applying a linear model from two data points.** A plant is 12 centimeters tall after 2 weeks and 20 centimeters tall after 6 weeks, growing at a constant rate. Write a linear model for its height and predict its height after 10 weeks.

Step 1 — Identify the variables. Let \( H \) be the height in centimeters and \( w \) be the number of weeks.

Step 2 — Find the slope from the two data points. Using \( (2, 12) \) and \( (6, 20) \):

\[
m = \frac{20 - 12}{6 - 2} = \frac{8}{4} = 2
\]

so the plant grows 2 centimeters per week.

Step 3 — Find the y-intercept. Using point-slope form with the point \( (2, 12) \) and slope 2:

\[
H - 12 = 2(w - 2)
\]

which gives \( H - 12 = 2w - 4 \) and then

\[
H = 2w + 8
\]

so the intercept is \( b = 8 \), meaning the model predicts a height of 8 centimeters at week 0.

Step 4 — Apply the model. Substituting \( w = 10 \) gives

\[
H = 2(10) + 8 = 20 + 8 = 28
\]

so the plant is predicted to be 28 centimeters tall after 10 weeks, and the model can be used to predict heights at other times as long as the constant growth rate continues.

In both examples the procedure is the same: identify the variables and their units, determine the slope from the given rate or from two data points, determine the y-intercept from the starting value or by solving with a known point, write the model as \( y = mx + b \), and substitute the desired input to make a prediction. The slope carries the rate of change and the intercept carries the starting value, so both have meaning in the real situation. The model applies when the quantity changes at a constant rate, and predictions are reasonable only within the range where that steady rate continues. When these steps are followed, a linear model is constructed from the given information and used to make accurate predictions.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
