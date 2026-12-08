+++
title = "Agents are biased toward adding"
author = ["Cash Prokop-Weaver"]
date = 2026-12-07T13:04:00-08:00
lastmod = 2026-12-07T15:06:00-08:00
draft = false
slug = "9ab1eaa0-62f7-46e9-bcce-aac2481941ee"
+++

When you ask an AI agent to improve something, its default move is to add: extra helpers, defensive checks, wrapper layers, or extra prose. As far as I can tell, that comes at least partly from reinforcement training on human feedback, which tends to reward visible effort over restraint.

In practice, I haven't been able to get a single agent to do both additive and subtractive work well inside the same context window. Once it has written a batch of code or paragraphs, asking it to tighten them up rarely cuts much (and sometimes leaves you with even more text than before).

Because of that, I pair additive passes with a separate agent running in a fresh context whose _only_ job is removing what isn't needed. I use this same split for both code and writing: a cleanup pass when I [build software with agents]({{< relref "build_software_with_agents.md" >}}), and a cold simplifier pass when I [use agents to simplify writing]({{< relref "use_agents_to_simplify_writing.md" >}}). As with a lot of agent scaffolding (see [the bitter lesson]({{< relref "bitter_lesson.md" >}})), newer models may eventually outgrow needing two separate contexts, though right now the split still matters.


## Backlinks {#backlinks}

-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
