+++
title = "How I use agents"
author = ["Cash Prokop-Weaver"]
date = 2023-10-20T09:30:00-07:00
lastmod = 2026-12-04T11:10:00-08:00
draft = false
slug = "7cea1ff0-b920-4927-a0f5-8047aff0b777"
+++

I use agents and LLMs as a fuzzy lookup tool, a sounding board, and an editorial partner --- not as a ghostwriter. Writing is still how I [think]({{< relref "writing_to_think.md" >}}), and outsourcing first drafts defeats the point (<a href="#citeproc_bib_item_1">Graham 2024</a>).

Day to day, most of my usage falls into three buckets:

-   [Use LLMs as a fuzzy search]({{< relref "use_llms_as_a_fuzzy_search.md" >}}) to name tip-of-the-tongue ideas and uncover unknown unknowns.
-   Role-play specific collaborators in conversation (pair programmer, reviewer, or career mentor), routed through my [dynamic LLM system prompt]({{< relref "dynamic_llm_system_prompt.md" >}}) and [LLM prompts]({{< relref "llm_prompts.md" >}}).
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}}) when preparing drafts to publish{{< sidenote >}}Most notes stay [private by default]({{< relref "notes_should_be_private_by_default.md" >}}) and skip editing altogether; I only run this loop when preparing a note to publish.{{< /sidenote >}}.


## Live editorial workflow (v1) {#live-editorial-workflow--v1}

I separate durable writing guidelines from [temporary, model-adapted layers]({{< relref "bitter_lesson.md" >}}). My [writing style guide]({{< relref "writing_style_guide.md" >}}) defines voice, registers, and mechanics that stay true regardless of tooling; my [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}) captures the staged passes (content editing, copy editing, and simplification) needed to keep current models honest.

Version 1 runs purely through plain Org-mode notes read by interactive agents (plus an Emacs region-rewrite shortcut synced to the style guide), with zero custom CLI or automated pipeline runner. Wherever plain code works reliably, I [skip agents]({{< relref "don_t_use_agents_for_everything.md" >}}) and rely on search, marker scans, open-buffer checks, and dry-run blog exports instead.


## Planned workflow upgrades and sources (v2) {#planned-workflow-upgrades-and-sources--v2}

I'm deliberately holding off on extra automation and bulk note ingestion until v1 proves itself on real drafts:

-   Triage my reading-list backlog of saved writing essays and unread book drafts --- including _Refactoring English_ (<a href="#citeproc_bib_item_2">Lynch 2026</a>) and essays on openings, footnotes, and prose rhythm --- into atomic reference notes instead of summarizing half-read sources early.
-   Build a small Org-aware local style linter (masking drawers, blocks, citations, and `:noexport:` subtrees) to automate recurring mechanical checks once real edits show which rules catch bugs instead of noise.
-   Add dedicated Emacs rewrite presets for content review, copy editing, and simplification if running the three stages manually starts feeling repetitive.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Graham, Paul. 2024. “Writes and Write-Nots.” October 1, 2024. <a href="https://paulgraham.com/writes.html">https://paulgraham.com/writes.html</a>.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_2"></a>Lynch, Michael. 2026. <i>Refactoring English: Effective Writing for Software Developers</i>. <a href="https://refactoringenglish.com/">https://refactoringenglish.com/</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
