+++
title = "Build software with agents"
author = ["Cash Prokop-Weaver"]
date = 2026-12-07T10:11:00-08:00
lastmod = 2026-12-07T15:39:00-08:00
draft = false
slug = "4b3dbe07-b1fd-4de1-b40b-c07865bb92fe"
+++

Notes on how I use coding agents to build software, as part of [how I use agents]({{< relref "how_i_use_agents.md" >}}) overall. The prompts, rules, and skills behind this are described separately in [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}}).

At a high level, agents excel at implementing solutions, but not at determining the right solution. I sit within that [tacit]({{< relref "tacit_knowledge.md" >}}) gap to collaborate with agents and build software. This changes fast, so take it as a snapshot of what I'm doing at time of writing.


## What I do vs. what agents do {#what-i-do-vs-dot-what-agents-do}

Agents are very good at solving problems; they're not yet good at solving [the right problems]({{< relref "work_on_the_right_thing.md" >}}). My role in the exchange --- and what I'd recommend to others --- is acting as the tacit tastemaker steering the agent toward the right solution. An agent may come up with the right answer and not recognize it has it; it may get 80% of the way there and need you to add the remaining 20%; or it may go too far or overengineer something and need you to tell it to dial it back.

The rough split also tracks how expensive a mistake is to undo later, and whether it's a judgment call an agent shouldn't make on its own.

I keep:

-   Framing the problem and being explicit about what's **not** in scope
-   Decisions that are painful to change later (for example: database schemas, wire formats, and shared APIs)
-   Data shapes, how data moves through the system, and when to reuse existing code instead of writing another copy
-   Final code review and the decision to merge{{< sidenote >}}Agents are allowed to author and submit code without my oversight but only to an allowlist of non-production directories (personal tooling, etc).{{< /sidenote >}}

Agents handle the rest: reading the codebase for context, drafting plans, editing files, running tests, and working through mechanical checks. When something important is ambiguous, I'd rather they stop and ask than guess.


## Scaling with change size {#scaling-with-change-size}

The general rule I follow is to only have the agent write as much as needed to settle the open questions at that phase of the investigation. Usually it starts as an interactive conversation with an agent to understand the codebase, scope out the problem and possible solutions, brainstorm, and rank and cull those choices down to one to three. Once we're narrowed down, I have the agent write something up and I review it. I don't want a full design doc before we agree on a direction. The scope of the writing grows alongside our alignment on the solution (on larger multi-milestone projects, I also keep a separate working spec for agents{{< sidenote >}}I keep human design docs and agent working specs separate. Teammates want trade-offs and overall direction in plain English; the working spec is where I pin down exact contracts, untouched boundaries, and required checks.{{< /sidenote >}} next to the human docs). Roughly, things scale like this:

<div class="ox-hugo-table fullwidth">

| Change size                  | What gets written (agent-drafted, I review)                                                                       | How it runs                                                                                                                                 |
|------------------------------|-------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|
| Question or read-only review | Nothing                                                                                                           | The agent inspects the code without making edits                                                                                            |
| Tiny mechanical fix          | Nothing                                                                                                           | Direct edit and the relevant check                                                                                                          |
| Small, single change         | A short plan in chat                                                                                              | One agent makes the edit, another cuts unnecessary code if the change is non-trivial, then verify                                           |
| Multi-change feature         | Conversation -&gt; 1--3 ranked options -&gt; [design document]({{< relref "design_document.md" >}}) and task list | Explore together, review the drafted doc, and split the work into small single-change tasks                                                 |
| Multi-milestone project      | [Document-driven design]({{< relref "document_driven_design.md" >}}) docs plus a separate agent working spec      | Break it into [projects, milestones, and tasks]({{< relref "composable_project_planning.md" >}}) and feed ready tasks to background runners |

</div>

When reading the code leaves a real technical unknown open (an unfamiliar pipeline, say, or an unmeasured hot path), I have the agent run a short throwaway spike in an isolated working copy before locking the design. I throw the spike code away afterward and keep only the verified seams and measurements in the doc.

Before drafting, we agree on a direction and which risky surfaces the change touches{{< sidenote >}}Skipping a surface takes a quick checked fact rather than an unverified dismissal like "negligible" or "minimal".{{< /sidenote >}}. From there, the agent drafts the whole doc into scratch notes in one pass instead of going section by section, leaving genuine gaps marked inline. A fresh agent context checks claims against the implementation itself (not just comments or docstrings) and trims repetition before I review it.

Multi-change projects get a small project hub linking the active docs together. I [separate writing based on whether it's intended for a human or agent audience]({{< relref "separate_writing_for_humans_and_agents.md" >}}). For example: `ai-spec.md` isn't referenced in documents intended for human audiences (with one exception: as a link at the bottom of the project hub). When splitting an approved design into tasks, each task carries a short handoff block: the design doc (and working spec, if there is one), existing code to reuse, one or two local test files to match, and whether the change is a verbatim refactor (no renames or API edits) or a behavior change.


## Typical loop {#typical-loop}

For anything bigger than a tiny mechanical fix, here's what I have the agent do (checking in with me at the decision points):

1.  The agent reads the relevant code first without editing anything. If there's an open question that would send the work in the wrong direction, it asks me a short batch of questions with recommended defaults so I can reply quickly.
2.  It puts together a brief plan and waits for my okay before touching files or updating issue trackers.
3.  A single agent edits inside an isolated working copy (parallel agents editing the same tree step on each other) and runs tests for what changed.
4.  For non-trivial changes, fresh agent contexts run two checks: one pass whose only job is cutting unnecessary code (since [agents are biased toward adding]({{< relref "agents_are_biased_toward_adding.md" >}})), and one review pass that reads the requirements _before_ looking at the diff. I cap review back-and-forth at a few rounds and only keep going for real bugs or contract issues.

If the direction changes midway through, I have the agent clean up its scratch notes so old assumptions don't linger (or start a fresh session if the original premise turned out to be wrong). Same thing when debugging: if an agent hits the exact same failure twice without any new information, I stop and reset in a clean session instead of letting it spin.

For automated follow-ups on code review and CI, I only want bots acting when I opt in explicitly. I do this with a custom process which reviews comments from me and only acts on them if there is a line starting with "Agent: ". If an agent wants to push back on or defer a comment from a human, though, it leaves an unpublished draft for me to review and send. That's part of a broader goal of [protecting human attention when using agents]({{< relref "protect_human_attention_when_using_agents.md" >}}): keeping rough agent chatter in unpublished back channels and pushing for concise, human-readable text before asking for a teammate's time.

Whenever I catch myself repeating the same mechanical reminder in a prompt, I try to move it into a plain script or tool hook instead (for example: blocking commands I never want run, or printing a short hint when a command fails). As with editing prose, it's better to [skip agents]({{< relref "don_t_use_agents_for_everything.md" >}}) when ordinary code handles the job.


## Backlinks {#backlinks}

-   [Agents are biased toward adding]({{< relref "agents_are_biased_toward_adding.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [Protect human attention when using agents]({{< relref "protect_human_attention_when_using_agents.md" >}})
