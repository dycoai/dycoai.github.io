+++
title = "Descartes’ Rule of Signs"
description = ""
date = 2026-12-12T11:59:45+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "theorem"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction"]
Define Descartes’ rule of signs with concise explanations in the first paragraph. Present 5 examples with concise explanations of the variables in the subsequent paragraphs, and explain the conditions under which the rule applies in the final paragraph. Place individual variables within the prose and center longer mathematical expressions on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Descartes' rule of signs is a counting tool that limits how many positive and negative real zeros a polynomial can have, based on the sign changes in its coefficients. For a polynomial written in descending order with real coefficients, the number of positive real zeros is either equal to the number of sign changes between consecutive nonzero coefficients, or less than that by an even number. The number of negative real zeros is found the same way after replacing \( x \) with \( -x \), and the rule also accounts for zeros of multiplicity by counting them repeatedly. It gives possible counts, not exact ones, and it says nothing about complex zeros beyond what remains after real zeros are accounted for.

**Example 1: \( f(x) = x^2 - 5x + 6 \).** The coefficients \( 1, -5, 6 \) change sign twice (from + to −, then − to +), so there are either 2 or 0 positive real zeros. Replacing \( x \) with \( -x \) gives \( x^2 + 5x + 6 \), with signs \( +, +, + \) and no sign changes, so there are 0 negative real zeros. The actual zeros are \( x = 2 \) and \( x = 3 \), both positive, matching the count of 2.

**Example 2: \( f(x) = x^3 - 6x^2 + 11x - 6 \).** The signs \( +, -, +, - \) change three times, so there are either 3 or 1 positive real zeros. Replacing \( x \) with \( -x \) gives \( -x^3 - 6x^2 - 11x - 6 \), whose signs \( -, -, -, - \) show no sign changes, so there are 0 negative real zeros. The zeros are \( x = 1 \), \( x = 2 \), and \( x = 3 \), three positive zeros, matching the count of 3.

**Example 3: \( f(x) = x^3 + 1 \).** The signs \( +, + \) show no sign changes, so there are 0 positive real zeros. Replacing \( x \) with \( -x \) gives \( -x^3 + 1 \), whose signs \( -, + \) change once, so there is exactly 1 negative real zero. The only real zero is \( x = -1 \), matching the count of 1.

**Example 4: \( f(x) = x^4 - 5x^2 + 4 \).** Writing all powers explicitly as \( x^4 + 0x^3 - 5x^2 + 0x + 4 \), the signs \( +, +, -, +, + \) change twice, so there are either 2 or 0 positive real zeros. Replacing \( x \) with \( -x \) gives the same signs, so again there are either 2 or 0 negative real zeros. The actual zeros are \( x = 1 \), \( x = -1 \), \( x = 2 \), and \( x = -2 \), which is 2 positive and 2 negative, matching the count of 2 in each case.

**Example 5: \( f(x) = x^3 - 2 \).** The signs \( +, - \) change once, so there is exactly 1 positive real zero. Replacing \( x \) with \( -x \) gives \( -x^3 - 2 \), whose signs \( -, - \) show no sign changes, so there are 0 negative real zeros. The single real zero is \( x = \sqrt[3]{2} \), positive, matching the count of 1.

The rule applies to any polynomial with real coefficients once it is written in descending order with all like terms combined, and zero coefficients should be included for missing powers so the sign pattern is complete. A zero coefficient contributes no sign and does not count as a sign change, which is why missing terms must be written explicitly to see the pattern clearly. The rule counts zeros with multiplicity, so a repeated zero is counted as many times as its multiplicity, and the possible counts differ by even numbers because complex zeros come in conjugate pairs. The rule gives only possible numbers of positive and negative real zeros, never exact ones, so the actual count must be determined by testing or factoring. It says nothing about the locations of the zeros, only how many might exist, and it does not identify complex zeros directly, though the total degree minus the real zeros gives the number of complex zeros when multiplicities are counted. The leading coefficient must be nonzero, since otherwise the polynomial's degree would drop and the sign pattern would be misleading. The rule is most useful as a quick check that narrows the search before applying the rational zero theorem or other methods.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
