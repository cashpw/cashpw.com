+++
title = "Edit writing with agents"
author = ["Cash Prokop-Weaver"]
date = 2026-12-04T11:10:00-08:00
lastmod = 2026-12-07T15:38:00-08:00
draft = false
slug = "776b9e66-0a75-403a-bdee-eec8bc9b7021"
+++

I run three small passes when preparing a [private]({{< relref "notes_should_be_private_by_default.md" >}}) note to publish, keeping each stage scoped so the model stays honest{{< sidenote >}}Content comes before copy editing to avoid polishing sentences you're about to delete (<a href="#citeproc_bib_item_1">Parish 2019</a>). Though if fixing tangled prose during copy editing exposes a structural flaw, bounce back to content editing.{{< /sidenote >}}:

1.  [Content editor]({{< relref "use_agents_as_content_editors.md" >}}): check structure, concrete grounding, obvious reader questions, and cross-links before polishing prose.
2.  [Copy editor]({{< relref "use_agents_as_copy_editors.md" >}}): run deterministic checks first, then fix typos/grammar, jargon, and link survival in a cold context so author knowledge doesn't hide unclear prose.
3.  [Simplifier]({{< relref "use_agents_to_simplify_writing.md" >}}): pass the copy-edited text to a fresh cold context for purely subtractive cuts, then re-run deterministic checks.

The flow is linear by default (one pass per stage). However, agents may bounce from copy back to content at most once if tangled prose exposes a structural gap, and run at most one extra copy pass if copy editing rewrites heavily or post-simplifier deterministic checks fail. We don't loop the simplifier.

Like the rest of my [agent setup]({{< relref "how_i_use_agents.md" >}}), this three-pass split is a [temporary model-adapted layer]({{< relref "bitter_lesson.md" >}}) built over my durable [writing style guide]({{< relref "writing_style_guide.md" >}}). As newer models handle structure, mechanics, and subtraction reliably in one pass, I'll fold these stages back down.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Parish, Eva. 2019. “What I Think About When I Edit.” June 21, 2019. <a href="https://evaparish.com/blog/how-i-edit">https://evaparish.com/blog/how-i-edit</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [Bitter lesson]({{< relref "bitter_lesson.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
-   [Use agents as content editors]({{< relref "use_agents_as_content_editors.md" >}})
-   [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})
-   [Use agents to simplify writing]({{< relref "use_agents_to_simplify_writing.md" >}})
