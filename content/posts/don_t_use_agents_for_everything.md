+++
title = "Don't use agents for everything"
author = ["Cash Prokop-Weaver"]
date = 2026-12-04T11:10:00-08:00
lastmod = 2026-12-04T11:48:00-08:00
draft = false
slug = "8e1cec56-2941-436a-9588-92356dfad44f"
+++

Agents are capable, yet non-deterministic, expensive, and relatively slow. Keep deterministic code in charge wherever plain rules work, and have an agent write that deterministic script for you when you don't want to write it by hand.

In my [copy editing]({{< relref "use_agents_as_copy_editors.md" >}}) workflow, plain search and dry-run export checks catch broken internal links, leftover review markers, unmatched `#+begin` blocks, and outlawed Unicode em-dashes in milliseconds with zero ambiguity. That leaves the bounded agent free to spend its attention on judgment calls: unclear pronouns, tangled clauses, and whether a sentence still survives without its hyperlinks.

It's tempting to point an agent at the whole checklist anyway because writing prose instructions feels faster than writing code. Resist it: deterministic checks run in a blink, fail the same way every time, and cost nothing to repeat.


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})
