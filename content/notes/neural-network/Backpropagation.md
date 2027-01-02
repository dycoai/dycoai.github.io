+++
title = "Backpropagation"
description = ""
date = 2027-01-02T13:13:29-08:00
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
variation = "algorithm"
subjects = ["calculus","optimization","machine-learning","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand backpropagation as an algorithm for calculating the gradients of a neural network's loss function with respect to its weights and biases, indicating how sensitive the loss is to changes in each parameter. Learn how the forward pass computes intermediate layer outputs, applies activation functions, produces the final prediction, and calculates the loss by comparing the prediction with the target value. Understand how the backward pass applies the chain rule to propagate gradients from the loss through successive network layers and activation functions toward earlier parameters. Use worked examples involving a single neuron and a two-layer neural network with a ReLU activation function to practice calculating predictions, losses, and individual parameter gradients. Learn how gradient descent updates each weight and bias by subtracting its corresponding gradient multiplied by the learning rate, which controls the update size. Recognize the distinction between backpropagation, which calculates gradients, and gradient descent, which uses those gradients to update network parameters, and understand how repeating these processes trains a neural network with the aim of reducing its loss.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
Backpropagation is an algorithm used to calculate the gradients of a loss function with respect to the weights and biases of a neural network. It applies the chain rule backward from the output layer to earlier layers, allowing parameters to be updated to reduce the loss. In simple terms, the forward pass computes the network's prediction and the resulting loss, while the backward pass works backward layer by layer to determine how sensitive the loss is to changes in each weight and bias, so the parameters can be adjusted accordingly.

In general, a neural network computes a composition of functions, such as

\[
L= \ell\big(f_n(\cdots f_2(f_1(x;w_1,b_1);w_2,b_2)\cdots;w_n,b_n)\big),
\]

where \(x\) is the input, each \(f_i\) is a layer with weights \(w_i\) and biases \(b_i\), \(\ell\) is the loss function, and \(L\) is the final loss value. The gradient of the loss with respect to an early parameter is found by the chain rule, multiplying the local derivatives along the path from the output back to that parameter:

\[
\frac{\partial L}{\partial w_i}=\frac{\partial L}{\partial f_n}\cdot\frac{\partial f_n}{\partial f_{n-1}}\cdots\frac{\partial f_i}{\partial w_i}.
\]

Here each factor is a local derivative: how much the next quantity changes when the current one changes. Once the gradient is known, the weight is updated using gradient descent:

\[
w_i \leftarrow w_i-\eta\,\frac{\partial L}{\partial w_i},
\]

where \(\eta\) is the learning rate (the step size) and \(\partial L/\partial w_i\) is the gradient. The minus sign moves the weight in the direction opposite to the gradient, with the aim of reducing the loss.

**Example 1: Backpropagation for a single neuron.** Consider one neuron with input \(x=2\), weight \(w=3\), bias \(b=1\), a linear output \(z=wx+b\), and a squared-error loss \(L=(z-y)^2\) with target \(y=10\). We use learning rate \(\eta=0.01\).

**Step 1.** Compute the forward pass. First the neuron's output:

\[
z=wx+b=(3)(2)+1=6+1=7.
\]

**Step 2.** Compute the loss:

\[
L=(z-y)^2=(7-10)^2=(-3)^2=9.
\]

**Step 3.** Compute the gradient of the loss with respect to the output \(z\). Using the chain rule,

\[
\frac{\partial L}{\partial z}=2(z-y)=2(7-10)=2(-3)=-6.
\]

**Step 4.** Compute the gradient with respect to the weight \(w\). Since \(z=wx+b\), we have \(\partial z/\partial w=x=2\), so

\[
\frac{\partial L}{\partial w}=\frac{\partial L}{\partial z}\cdot\frac{\partial z}{\partial w}=(-6)(2)=-12.
\]

**Step 5.** Compute the gradient with respect to the bias \(b\). Since \(\partial z/\partial b=1\),

\[
\frac{\partial L}{\partial b}=\frac{\partial L}{\partial z}\cdot\frac{\partial z}{\partial b}=(-6)(1)=-6.
\]

**Step 6.** Update the parameters using gradient descent:

\[
w \leftarrow w-\eta\,\frac{\partial L}{\partial w}=3-0.01(-12)=3+0.12=3.12,
\]

\[
b \leftarrow b-\eta\,\frac{\partial L}{\partial b}=1-0.01(-6)=1+0.06=1.06.
\]

**Step 7.** Interpret. The negative gradients indicate that small increases in \(w\) and \(b\) reduce the loss locally, so the gradient descent updates increase both parameters. With the new parameters, the output becomes \(z=3.12(2)+1.06=7.30\), which is closer to the target \(y=10\), so the loss has decreased.

**Example 2: Backpropagation for a two-layer neural network.** Consider a small network with one input \(x=1\), one hidden neuron with weight \(w_1=2\) and bias \(b_1=0\), a ReLU activation \(h=\max(0,z_1)\) where \(z_1=w_1x+b_1\), and one output neuron with weight \(w_2=3\) and bias \(b_2=0\), giving output \(z_2=w_2h+b_2\). Use squared-error loss \(L=(z_2-y)^2\) with target \(y=5\) and learning rate \(\eta=0.01\).

**Step 1.** Forward pass through the hidden layer:

\[
z_1=w_1x+b_1=(2)(1)+0=2,
\]

\[
h=\max(0,z_1)=\max(0,2)=2.
\]

**Step 2.** Forward pass through the output layer:

\[
z_2=w_2h+b_2=(3)(2)+0=6.
\]

**Step 3.** Compute the loss:

\[
L=(z_2-y)^2=(6-5)^2=1.
\]

**Step 4.** Gradient with respect to the output \(z_2\):

\[
\frac{\partial L}{\partial z_2}=2(z_2-y)=2(6-5)=2.
\]

**Step 5.** Gradients for the output layer. Since \(z_2=w_2h+b_2\),

\[
\frac{\partial L}{\partial w_2}=\frac{\partial L}{\partial z_2}\cdot\frac{\partial z_2}{\partial w_2}=2\cdot h=2(2)=4,
\]

\[
\frac{\partial L}{\partial b_2}=\frac{\partial L}{\partial z_2}\cdot\frac{\partial z_2}{\partial b_2}=2\cdot 1=2.
\]

**Step 6.** Propagate the gradient back to the hidden layer. Since \(\partial z_2/\partial h=w_2=3\),

\[
\frac{\partial L}{\partial h}=\frac{\partial L}{\partial z_2}\cdot\frac{\partial z_2}{\partial h}=2(3)=6.
\]

Because \(h=\max(0,z_1)\) and \(z_1=2>0\), the ReLU derivative is \(1\), so

\[
\frac{\partial L}{\partial z_1}=\frac{\partial L}{\partial h}\cdot 1=6.
\]

**Step 7.** Gradients for the hidden layer. Since \(z_1=w_1x+b_1\),

\[
\frac{\partial L}{\partial w_1}=\frac{\partial L}{\partial z_1}\cdot\frac{\partial z_1}{\partial w_1}=6\cdot x=6(1)=6,
\]

\[
\frac{\partial L}{\partial b_1}=\frac{\partial L}{\partial z_1}\cdot\frac{\partial z_1}{\partial b_1}=6\cdot 1=6.
\]

**Step 8.** Update all parameters:

\[
w_2 \leftarrow 3-0.01(4)=2.96,
\]

\[
b_2 \leftarrow 0-0.01(2)=-0.02,
\]

\[
w_1 \leftarrow 2-0.01(6)=1.94,
\]

\[
b_1 \leftarrow 0-0.01(6)=-0.06.
\]

**Step 9.** Check the new loss with the updated parameters:

\[
z_{1,\mathrm{new}}=1.94(1)-0.06=1.88,
\]

\[
h_{\mathrm{new}}=\max(0,1.88)=1.88,
\]

\[
z_{2,\mathrm{new}}=2.96(1.88)-0.02=5.5448,
\]

\[
L_{\mathrm{new}}=(5.5448-5)^2=0.29680704.
\]

**Step 10.** Interpret. The gradient flowed backward from the loss, through the output layer, then through the ReLU and the hidden layer, giving each parameter its own gradient. All gradients were positive, so gradient descent reduced each parameter. Since the new loss \(0.29680704\) is smaller than the original loss of \(1\), the parameter updates have successfully reduced the loss. Repeatedly performing forward passes, calculating gradients through backpropagation, and updating parameters through gradient descent is how a neural network is trained using gradient descent.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
