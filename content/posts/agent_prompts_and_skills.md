+++
title = "Agent prompts and skills"
author = ["Cash Prokop-Weaver"]
date = 2025-12-31T13:02:00-08:00
lastmod = 2026-12-04T14:35:00-08:00
draft = false
slug = "1cef849d-6b85-445d-bc22-178f5f1458de"
+++

Prompts evolve too fast to paste into a blog post. This page used to hold three static chat prompts, and they went stale almost immediately. I now version my live [agent prompts, rules, skills, and templates](https://github.com/cashpw/dotfiles/tree/main/config/ai) in my public dotfiles and keep this note (part of [how I use agents]({{< relref "how_i_use_agents.md" >}})) for the principles behind them.


## Hub and spoke {#hub-and-spoke}

Dumping every preference into one giant system prompt wastes tokens and dilutes attention. I split instructions into three layers so agents only load what a task needs:

-   A thin always-on hub ([`GEMINI.md`](https://github.com/cashpw/dotfiles/blob/main/gemini/GEMINI.md) globally and `AGENTS.md` per repository) holds core verification habits, shell boundaries, and conditional pointers to deeper guides.
-   Modular [rules](https://github.com/cashpw/dotfiles/tree/main/config/ai/rules) separate always-on craft ([coding judgment](https://github.com/cashpw/dotfiles/blob/main/config/ai/rules/programming.md) and core writing style) from domain guides (Go, C++, Python, architecture, concurrency, working memory) that load on demand.
-   Reusable [skills](https://github.com/cashpw/dotfiles/tree/main/config/ai/skills) --- backed by shared [prompts](https://github.com/cashpw/dotfiles/tree/main/config/ai/prompts) and [document templates](https://github.com/cashpw/dotfiles/tree/main/config/ai/doc-templates) --- handle multi-step workflows through progressive disclosure: lean trigger descriptions in frontmatter, a short workflow spine in the body, and deep rubrics in reference files.

Personal craft stays in public dotfiles, while machine- or work-specific wiring plugs in through local overlay directories. Headless background runs exclude interactive rules (like timers and mid-session checkpoints) so environments don't bleed into each other.


## Concrete contrasts over abstract rules {#concrete-contrasts-over-abstract-rules}

Abstract slogans ("write clean code", "avoid premature abstraction") invite compliance theater. Models respond far better when a rule shows the exact smell and the concrete replacement.

I use three formats across my rules and [writing style guide]({{< relref "writing_style_guide.md" >}}):

-   Cue-to-move triggers pair smells with actions in my [coding rules](https://github.com/cashpw/dotfiles/blob/main/config/ai/prompts/programming.md): a single-implementation wrapper stays concrete; branch tests drowning in mocks split a pure core from a thin I/O shell; comments warning about call order become ready-to-use objects with scope-bound cleanup.
-   Evolution scars condense multi-year API and schema lessons in [API and data exemplars](https://github.com/cashpw/dotfiles/blob/main/config/ai/rules/api-and-data-exemplars.md) into two-line chains (temptation, failure mode, move), like how treating zero as absent breaks merges or how monolithic version enums block independent rollbacks.
-   Short before-and-after pairs anchor taste in code and prose, from small consumer interfaces in my [Go rules](https://github.com/cashpw/dotfiles/blob/main/config/ai/rules/go.md) to claim-first rewrites in my writing guide.


## Meta-prompt guidelines {#meta-prompt-guidelines}

Writing instructions for an agent has its own failure modes, which I track in my [prompt authoring guide](https://github.com/cashpw/dotfiles/blob/main/config/ai/prompts/prompts.md):

-   Prompt formatting leaks straight into output. ALL-CAPS directives, stiff jargon, and backtick soup around ordinary nouns teach the model to echo the exact clutter you wanted to avoid.
-   Put one idea in each bullet. Multi-clause bullets cause both humans and models to satisfice and drop trailing requirements.
-   State the goal (_what_), why it matters (_why_), and the non-obvious verification floor instead of scripting every step or hardcoding output templates that fight your global writing rules.
-   Frame guidance around desired behavior instead of stacking reactive bans.
-   Prefer qualitative judgment over brittle numeric caps{{< sidenote >}}Hard caps still earn their keep for real platform cliffs, like silent per-file truncation limits.{{< /sidenote >}}.
-   Base rules on observed failures, not speculation. Generalize each incident into a principle with one or two open examples instead of hardcoding one-off cases.
-   Explicitly authorize silence. Telling a reviewer or auditor to report "nothing worth flagging" when work is clean stops it from inventing filler nits.

Silence-first rules matter even more outside interactive chat: my scheduled [engineering mentorship](https://github.com/cashpw/dotfiles/blob/main/config/ai/prompts/mentor-guidelines.md) and audit prompts use the same bar, paired with the deterministic host wrappers described in [How I use agents]({{< relref "how_i_use_agents.md" >}}).


## Audience fences and context budgets {#audience-fences-and-context-budgets}

Agents and humans need different documents. My [writing guides](https://github.com/cashpw/dotfiles/tree/main/config/ai/prompts/writing) split by surface (short design docs, evergreen team docs, chat, executive updates, and agent specs) so agent plumbing, task IDs, and prompt mechanics stay off human-facing pages.

Resting context costs add up quietly because always-on rules, spliced file includes, and every skill's frontmatter description load on turn one across main sessions and subagents{{< sidenote >}}One audit turned up stub rules that looked tiny on disk yet expanded fourteenfold once spliced includes were resolved, alongside skill descriptions burning over ten kilobytes every turn.{{< /sidenote >}}. I audit expanded byte counts periodically instead of trusting raw stub sizes. For ambiguous tasks, I also have interactive agents run brief read-only recon and clarify intent in one short batch before launching heavy parallel work.


## Expiring scaffolds {#expiring-scaffolds}

Every prompt rule encodes either durable taste or a temporary workaround for today's models. Following [the bitter lesson]({{< relref "bitter_lesson.md" >}}), I keep durable engineering judgment and deterministic verifiers, and treat model-compensation scaffolding as expiring code.

Wherever plain scripts or hooks catch an error reliably, I move the check out of prose because I [don't use agents for everything]({{< relref "don_t_use_agents_for_everything.md" >}}). Everything else (from my three-stage [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}) to prompt guardrails) stays only while tests on newer models show it pulls its weight. When a model outgrows a crutch, I delete it instead of leaving warnings behind.


## Backlinks {#backlinks}

-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
