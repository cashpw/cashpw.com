+++
title = "Edit writing with agents"
author = ["Cash Prokop-Weaver"]
date = 2026-12-04T11:10:00-08:00
lastmod = 2026-12-04T11:40:00-08:00
draft = false
slug = "776b9e66-0a75-403a-bdee-eec8bc9b7021"
+++

I run three small passes when preparing a [private]({{< relref "notes_should_be_private_by_default.md" >}}) note to publish, keeping each stage scoped so the model stays honest{{< sidenote >}}Content comes before copy editing to avoid polishing sentences you're about to delete (<a href="#citeproc_bib_item_1">Parish 2019</a>). Though if fixing tangled prose during copy editing exposes a structural flaw, bounce back to content editing.{{< /sidenote >}}:

1.  [Content editor]({{< relref "use_agents_as_content_editors.md" >}}): check structure, concrete grounding, obvious reader questions, and cross-links before polishing prose.
2.  [Copy editor]({{< relref "use_agents_as_copy_editors.md" >}}): run deterministic checks, fix typos/grammar, and confirm prose survives if hyperlinks or asides disappear.
3.  [Simplifier]({{< relref "use_agents_to_simplify_writing.md" >}}): pass the finished text to a cold context for purely subtractive cuts.

Like the rest of my [agent setup]({{< relref "how_i_use_agents.md" >}}), this three-pass split is a [temporary model-adapted layer]({{< relref "bitter_lesson.md" >}}) built over my durable [writing style guide]({{< relref "writing_style_guide.md" >}}). As newer models handle structure, mechanics, and subtraction reliably in one pass, I'll fold these stages back down.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Parish, Eva. 2019. “What I Think About When I Edit.” June 21, 2019. <a href="https://evaparish.com/blog/how-i-edit">https://evaparish.com/blog/how-i-edit</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
-   [The bitter lesson]({{< relref "bitter_lesson.md" >}})
-   [Use agents as content editors]({{< relref "use_agents_as_content_editors.md" >}})
-   [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})
-   [Use agents to simplify writing]({{< relref "use_agents_to_simplify_writing.md" >}})
