# en / y

A small app for practicing French pronoun placement. Built out of a gap
that shows up when learning independently online: understanding grammar
does not translate into producing it correctly and quickly in
conversation.

------------------------------------------------------------------------

## Context

Self-paced learning through online content optimizes for recognition.
You can follow explanations, understand examples, and agree with the
logic. That does not guarantee correct output under time pressure.

The failure mode is consistent: - hesitation when forming sentences -
incorrect pronoun choice - structural errors that go unnoticed

The issue is not rule comprehension. It is retrieval speed and
structural accuracy.

This app targets that gap directly.

------------------------------------------------------------------------

## Product approach

The system is designed around forced production and precise feedback.

-   Prompts require full sentence responses, not fragments, so the user
    must handle conjugation, negation, and word order together.\
-   Inputs are varied to prevent pattern memorization and force
    rule-based reasoning.\
-   Feedback is immediate and explicit, showing both correctness and
    meaning.

The objective is to move from passive understanding to automatic,
repeatable output.

------------------------------------------------------------------------

## Evaluation model

Two evaluation layers ensure continuity:

-   **AI evaluation (when enabled)**: assesses full sentence quality,
    including grammar, structure, and whether the sentence is
    understandable to a native speaker.\
-   **Fallback checker (offline)**: validates structural
    correctness---pronoun usage, prepositions, and alignment with
    expected patterns.

The fallback prioritizes reliability; the AI layer adds depth.

------------------------------------------------------------------------

## Learning focus

The app concentrates on a high-friction area: pronoun placement tied to
verb construction.

Core rule: \> Pronoun selection depends on the verb's preposition, not
the noun.

Examples: - *goûter à* → **y**\
- *se souvenir de* → **en**

The same noun can map to different pronouns depending on the verb. The
system reinforces this through repeated variation.

------------------------------------------------------------------------

## Usage model

Consistency is enforced through light constraints:

-   Daily XP target to anchor habit\
-   Limited attempts to introduce consequence\
-   Short sessions to reduce friction

The design favors sustained daily use over sporadic intensity.

------------------------------------------------------------------------

## Setup

``` bash
npm install
npx vercel
```

Add `ANTHROPIC_API_KEY` in Vercel environment variables to enable AI
evaluation. The app works without it using the fallback checker.

------------------------------------------------------------------------

## Origin

Built while learning French independently through online resources, with
the goal of turning passive understanding into consistent, correct
output.
