+++
title = "How I use agents"
author = ["Cash Prokop-Weaver"]
date = 2023-10-20T09:30:00-07:00
lastmod = 2026-12-04T14:35:00-08:00
draft = false
slug = "7cea1ff0-b920-4927-a0f5-8047aff0b777"
+++

I use agents heavily for software engineering and background maintenance, and much more selectively for prose. Writing is still how I [think]({{< relref "writing_to_think.md" >}}), so I keep first drafts in my own hands instead of outsourcing them to a ghostwriter (<a href="#citeproc_bib_item_1">Graham 2024</a>).

My usage splits across four buckets:

-   Write, review, and debug code with coding agents outside Emacs, guided by my [agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}}).
-   Draft prose and personal notes inside Emacs, using agents as a [fuzzy search]({{< relref "use_llms_as_a_fuzzy_search.md" >}}) tool and sounding board (for naming tip-of-the-tongue ideas or uncovering unknown unknowns).
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}}) when preparing drafts to publish{{< sidenote >}}Most notes stay [private by default]({{< relref "notes_should_be_private_by_default.md" >}}) and skip agent editing.{{< /sidenote >}}.
-   Run scheduled background workflows to catch drift across projects, documentation, and my agent harness.


## Editorial workflow {#editorial-workflow}

I separate my durable [writing style guide]({{< relref "writing_style_guide.md" >}}) from the [temporary, model-adapted layers]({{< relref "bitter_lesson.md" >}}) in my [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}). Wherever plain code works reliably, I [skip agents]({{< relref "don_t_use_agents_for_everything.md" >}}) and use search and dry-run export checks.


## Scheduled and background workflows {#scheduled-and-background-workflows}

Interactive chat is only half of how I use agents. I also run scheduled background workflows --- a mix of local `systemd` user timers on my workstation and remote prompts that deliver updates to chat or email --- to catch slow-burn drift without polling dashboards by hand{{< sidenote >}}Where plain code suffices, I wrap the agent in a deterministic host script that owns locking, auth checks, output validation, and email delivery, leaving the model strictly read-only.{{< /sidenote >}}.

Most stay silent unless something clears a high bar, and external writes wait for my approval or stay capped:

-   Weekly engineering mentorship digests read my past week's code reviews, issue tracker updates, design docs, calendar, and messages to flag craft or alignment habits (skipping praise and sending a "nothing worth flagging" heartbeat on clean weeks).
-   Weekly prompt retrospectives audit recent session logs and background runs, filing a capped batch of diagnostic tickets when skills or workflows repeatedly misfire.
-   Monday triage runs check my open assigned tickets against live code reviews and stage per-project status updates as approval cards rather than editing issues directly.
-   Daily safety-net checks watch for meetings missing an agenda, upcoming team milestones or out-of-office handoffs, unanswered direct asks, and calendar collisions (like a 1:1 with someone who just posted out sick).
-   Periodic hygiene jobs check owned docs for staleness (drafting unmailed update patches), audit email filters against inbox drift, refresh a local SQLite project cache every 15 minutes for Emacs, and sweep background agent runs for stuck or failed tasks.
-   Operational monitors fill the gaps: low model-quota alerts, location-aware group food-order notices (muted when working from home or out of office), and a semiannual reminder after Daylight Saving Time changes to keep UTC schedules aligned with local time.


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
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
