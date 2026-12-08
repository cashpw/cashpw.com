+++
title = "How I use agents"
author = ["Cash Prokop-Weaver"]
date = 2023-10-20T09:30:00-07:00
lastmod = 2026-12-07T15:40:00-08:00
draft = false
slug = "7cea1ff0-b920-4927-a0f5-8047aff0b777"
+++

I use agents heavily for software engineering and background maintenance, and much more selectively for prose. Writing is still how I [think]({{< relref "writing_to_think.md" >}}), so I keep first drafts in my own hands instead of outsourcing them to a ghostwriter (<a href="#citeproc_bib_item_1">Graham 2024</a>).

My usage splits across four buckets:

-   Write, review, and debug code with coding agents outside Emacs, guided by my [agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}}).
-   Draft prose and personal notes inside Emacs, using agents as a [fuzzy search]({{< relref "use_llms_as_a_fuzzy_search.md" >}}) tool and sounding board (for naming tip-of-the-tongue ideas or uncovering unknown unknowns).
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}}) when preparing drafts to publish{{< sidenote >}}Most notes stay [private by default]({{< relref "notes_should_be_private_by_default.md" >}}) and skip agent editing.{{< /sidenote >}}.
-   Run scheduled background workflows to catch drift across projects, documentation, and my agent harness.


## Software engineering workflow {#software-engineering-workflow}

When I [build software with agents]({{< relref "build_software_with_agents.md" >}}), agents handle most of the implementation while I focus on picking the right problem and solution, scaling how much gets written down to match the stage of the work, and [protecting human attention]({{< relref "protect_human_attention_when_using_agents.md" >}}) before anything goes out to teammates.


## Editorial workflow {#editorial-workflow}

I separate my durable [writing style guide]({{< relref "writing_style_guide.md" >}}) from the [temporary, model-adapted layers]({{< relref "bitter_lesson.md" >}}) in my [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}). Wherever plain code works reliably, I [skip agents]({{< relref "don_t_use_agents_for_everything.md" >}}) and use search and dry-run export checks.


## Scheduled and background workflows {#scheduled-and-background-workflows}

Interactive chat is only part of how I use agents. I also run scheduled background workflows --- a mix of local `systemd` user timers on my workstation and remote prompts that deliver updates to chat or email{{< sidenote >}}Where plain code suffices, I wrap the agent in a deterministic host script that owns locking, auth checks, output validation, and email delivery, leaving the model strictly read-only.{{< /sidenote >}} --- which direct agents to:

-   Look over the week's code reviews, issue tracker updates, docs, calendar, and chat, and nudge me toward some senior software engineer habits and behaviors
-   Review my agent transcripts from the last week at a meta level, note common failures, confusion, friction, and more, and synthesize a report with suggestions for improvements and new features
-   Check all issues assigned to me to ensure I don't forget any of them and that I post weekly updates (and generate the first draft for me)
-   Remind me when internal documentation which I own is out-of-date
-   Ensure all meetings have an agenda, and draft one if it's missing
-   Remind me about upcoming team out-of-offices, birthdays, and events
-   Audit my email and the way I interact with it to suggest new filters
-   Alert me when I'm at ~10% of token quota so I can wrap things up (agents are automatically notified as well)


## Future ideas {#future-ideas}

-   Turn saved essays on writing (including _Refactoring English_ (<a href="#citeproc_bib_item_2">Lynch 2026</a>)) into atomic notes as I read them closely.
-   Automate mechanical lint checks in code once repeated edits show which ones catch real bugs.
-   Add editor shortcuts if running the three stages manually starts feeling repetitive.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Graham, Paul. 2024. “Writes and Write-Nots.” October 1, 2024. <a href="https://paulgraham.com/writes.html">https://paulgraham.com/writes.html</a>.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_2"></a>Lynch, Michael. 2026. <i>Refactoring English: Effective Writing for Software Developers</i>. <a href="https://refactoringenglish.com/">https://refactoringenglish.com/</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [Protect human attention when using agents]({{< relref "protect_human_attention_when_using_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
