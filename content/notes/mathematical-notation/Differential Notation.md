+++
title = "Differential Notation"
description = ""
date = 2027-01-02T12:15:09-08:00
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
variation = "notation"
subjects = ["mathematical-notation","calculus","linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand differential notation as a way of describing how small changes in input variables produce approximate changes in the output of a differentiable function. Learn the meaning of the input differential \\(dx\\), the output differential \\(dy\\), and the derivative \\(f'(x)\\), which represents the rate of change of the output with respect to the input. For a single-variable function, learn how to calculate the output differential by multiplying the derivative evaluated at a given point by the input change. For a multivariable function, learn how to calculate the total differential by multiplying each partial derivative by its corresponding input change and adding all the resulting products. Use worked examples to practice calculating differentials, estimating output changes, and comparing these estimates with the actual output changes. Recognize that differentials provide linear approximations and generally become more accurate as the input changes approach zero.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Differential notation uses the symbol \(d\) to represent derivatives and differentials, which describe how changes in input variables produce approximate changes in output variables. The symbol \(dx\) stands for a change in the input \(x\), and \(dy\) stands for the corresponding approximate change in the output \(y\), measured along the tangent line. The relationship between them is captured by the derivative, which tells you how many units \(y\) changes per unit change in \(x\).

For a differentiable function of one variable, \(y=f(x)\), the general form of the differential is

\[
dy=f'(x)\,dx.
\]

Here \(y\) is the dependent variable (the output), \(x\) is the independent variable (the input), \(dx\) is a change in \(x\), \(f'(x)\) is the derivative of \(f\) at \(x\) (the slope of the tangent line), and \(dy\) is the differential, which is the change in \(y\) predicted by that slope. Dividing both sides by \(dx\) gives the usual derivative notation:

\[
\frac{dy}{dx}=f'(x).
\]

For a differentiable multivariable function \(y=f(x_1,\dots,x_n)\), the general form of the differential is

\[
dy=\frac{\partial f}{\partial x_1}\,dx_1+\frac{\partial f}{\partial x_2}\,dx_2+\cdots+\frac{\partial f}{\partial x_n}\,dx_n.
\]

Here \(x_1,\dots,x_n\) are the independent input variables, \(dx_1,\dots,dx_n\) are changes in those inputs, each \(\partial f/\partial x_i\) is the partial derivative of \(f\) with respect to \(x_i\) (how fast \(f\) changes when only \(x_i\) changes), and \(dy\) is the total differential, which combines the contributions of all the small input changes into one predicted change in the output \(y\).

**Example 1: Differential notation for a single-variable function.** Let \(y=f(x)=x^3\), and consider the point \(x=2\) with a small input change \(dx=0.01\).

**Step 1.** Find the derivative:

\[
f'(x)=3x^2.
\]

**Step 2.** Evaluate the derivative at \(x=2\):

\[
f'(2)=3(2^2)=12.
\]

**Step 3.** Write the differential:

\[
dy=f'(2)\,dx=12(0.01)=0.12.
\]

**Step 4.** Interpret. This says that when \(x\) increases from \(2\) to \(2.01\), the output \(y\) is predicted to increase by about \(0.12\). The actual change is

\[
\Delta y=f(2.01)-f(2)=2.01^3-2^3=8.120601-8=0.120601,
\]

which is very close to \(dy=0.12\). The small gap \(0.000601\) comes from the curvature of \(x^3\) and shrinks as \(dx\) gets smaller, so \(dy\) is an excellent approximation for small changes.

**Example 2: Differential notation for a multivariable function.** Let \(y=f(x_1,x_2)=x_1^2x_2\), and consider the point \((x_1,x_2)=(2,3)\) with small changes \(dx_1=0.1\) and \(dx_2=0.2\).

**Step 1.** Compute the partial derivatives. With respect to \(x_1\), treating \(x_2\) as a constant:

\[
\frac{\partial f}{\partial x_1}=2x_1x_2.
\]

With respect to \(x_2\), treating \(x_1\) as a constant:

\[
\frac{\partial f}{\partial x_2}=x_1^2.
\]

**Step 2.** Evaluate both partial derivatives at \((2,3)\):

\[
\frac{\partial f}{\partial x_1}(2,3)=2(2)(3)=12,
\]

\[
\frac{\partial f}{\partial x_2}(2,3)=2^2=4.
\]

**Step 3.** Write the total differential:

\[
dy=\frac{\partial f}{\partial x_1}\,dx_1+\frac{\partial f}{\partial x_2}\,dx_2=12(0.1)+4(0.2)=1.2+0.8=2.0.
\]

**Step 4.** Interpret. This says that when \(x_1\) increases by \(0.1\) and \(x_2\) increases by \(0.2\), the output \(y\) is predicted to increase by about \(2.0\). The actual change is

\[
\Delta y=f(2.1,3.2)-f(2,3)=(2.1)^2(3.2)-(2^2)(3).
\]

Since \((2.1)^2=4.41\) and \(4.41(3.2)=14.112\), while \(2^2(3)=12\),

\[
\Delta y=14.112-12=2.112.
\]

The differential \(dy=2.0\) is close to the actual change \(2.112\); the difference \(0.112\) comes from higher-order terms that are not included in the linear approximation and becomes negligible as both \(dx_1\) and \(dx_2\) approach zero. Thus the total differential combines the separate effects of each input change into one linear estimate of the overall change in \(y\).
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
