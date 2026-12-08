+++
title = "Adversarial Training"
description = ""
date = 2026-12-06T16:07:23+08:00
draft = true
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction - DeepSeek"]
definition of adversarial training with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, conditions for which to hold with concise explanations in the third paragraph. with variables in math notation in prose, and longer mathematical expressions in the center of individual lines for longer mathematical expressions, for readers without much deep learning background.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
**Definition.** Adversarial training is a way to make a machine-learning model more robust by training it on deliberately perturbed inputs, called adversarial examples, rather than only on clean data. Formally, instead of minimizing the usual loss $L(\theta; x, y)$ over model parameters $\theta$, data $x$, and label $y$, one minimizes an inner maximization over small input perturbations followed by an outer minimization over parameters:

\[
\min_{\theta} \; \mathbb{E}_{(x,y)\sim \mathcal{D}} \left[ \max_{\|\delta\| \le \epsilon} L\big(\theta; x+\delta, y\big) \right].
\]

Here $\delta$ is the perturbation added to the input, $\epsilon$ bounds its size, and $\mathcal{D}$ is the data distribution. In plain terms: for each training example, the model first finds the worst small change to the input, then learns to be correct despite that change.

**Simple example.** Imagine a classifier that distinguishes cats from dogs using pixel values. An attacker can add a tiny, nearly invisible pattern $\delta$ to a cat image $x$ so that the model confidently predicts "dog." In adversarial training, we would compute that worst-case $\delta$ for each image, form the perturbed input $x+\delta$, and update the model to classify $x+\delta$ correctly as a cat. Over many updates, the model learns features that are less easily fooled by such small pixel changes, rather than relying on fragile cues that an attacker can exploit.

**Conditions for it to hold.** Adversarial training provides meaningful robustness only under several conditions. First, the perturbation budget $\epsilon$ must match the threat model: if training uses $\|\delta\|_\infty \le \epsilon$ but testing allows a larger or different norm, the guarantee does not transfer. Second, the inner maximization must be solved well enough; in practice this is approximated, for example by projected gradient descent, so the robustness depends on the quality of that approximation. Third, the model must have enough capacity and training data to learn robust features, since adversarial training typically increases training difficulty and can reduce clean accuracy. Fourth, the data distribution used in training should resemble the test distribution; robustness to perturbations does not imply robustness to unrelated distribution shifts. Under these conditions, adversarial training tends to improve robustness to the specified perturbation family, but it is not a universal guarantee against all possible attacks.
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
make sure to add annotations for each of the variables in the mathematical expressions, and how this algorithm works in sequential order with concise explanations in plain language, keep other contents unchanged.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
**Definition.** Adversarial training is a way to make a machine-learning model more robust by training it on deliberately perturbed inputs, called adversarial examples, rather than only on clean data. Formally, instead of minimizing the usual loss $L(\theta; x, y)$ over model parameters $\theta$, data $x$, and label $y$, one minimizes an inner maximization over small input perturbations followed by an outer minimization over parameters:

\[
\min_{\theta} \; \mathbb{E}_{(x,y)\sim \mathcal{D}} \left[ \max_{\|\delta\| \le \epsilon} L\big(\theta; x+\delta, y\big) \right].
\]

Here $\theta$ denotes the model parameters (the weights the model learns), $x$ is a clean input example, $y$ is its true label, $\delta$ is the perturbation added to the input, $\epsilon$ bounds the size of that perturbation (the "budget"), $\|\delta\| \le \epsilon$ means the perturbation's norm stays within that budget, $L$ is the loss function measuring prediction error, $\mathcal{D}$ is the data distribution from which examples $(x,y)$ are drawn, and $\mathbb{E}$ denotes the expected value over that distribution. In plain terms: for each training example, the model first finds the worst small change to the input, then learns to be correct despite that change.

**How the algorithm works, in order.** (1) Take a batch of clean training examples $(x,y)$ from the data. (2) For each example, initialize a perturbation $\delta$, often at zero or small random noise. (3) Perturb the input to $x+\delta$ and compute the loss $L(\theta; x+\delta, y)$. (4) Update $\delta$ in the direction that increases the loss, while keeping $\|\delta\| \le \epsilon$ (for example by clipping or projecting back into the allowed ball). (5) Repeat steps 3–4 a few times to approximate the inner maximization, yielding an adversarial input $x+\delta^{*}$. (6) Compute the loss on that adversarial input, $L(\theta; x+\delta^{*}, y)$. (7) Update the model parameters $\theta$ by gradient descent to reduce this loss. (8) Repeat steps 1–7 over many batches until training converges. In plain language: for each batch, craft the nastiest small input change allowed by the budget, then adjust the model to get that nasty version right, and repeat.

**Simple example.** Imagine a classifier that distinguishes cats from dogs using pixel values. An attacker can add a tiny, nearly invisible pattern $\delta$ to a cat image $x$ so that the model confidently predicts "dog." In adversarial training, we would compute that worst-case $\delta$ for each image, form the perturbed input $x+\delta$, and update the model to classify $x+\delta$ correctly as a cat. Over many updates, the model learns features that are less easily fooled by such small pixel changes, rather than relying on fragile cues that an attacker can exploit.

**Conditions for it to hold.** Adversarial training provides meaningful robustness only under several conditions. First, the perturbation budget $\epsilon$ must match the threat model: if training uses $\|\delta\|_\infty \le \epsilon$ but testing allows a larger or different norm, the guarantee does not transfer. Second, the inner maximization must be solved well enough; in practice this is approximated, for example by projected gradient descent, so the robustness depends on the quality of that approximation. Third, the model must have enough capacity and training data to learn robust features, since adversarial training typically increases training difficulty and can reduce clean accuracy. Fourth, the data distribution used in training should resemble the test distribution; robustness to perturbations does not imply robustness to unrelated distribution shifts. Under these conditions, adversarial training tends to improve robustness to the specified perturbation family, but it is not a universal guarantee against all possible attacks.
[/llm-response]




[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
