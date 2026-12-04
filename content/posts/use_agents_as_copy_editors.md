+++
title = "Use agents as copy editors"
author = ["Cash Prokop-Weaver"]
date = 2026-12-03T15:20:00-08:00
lastmod = 2026-12-04T11:10:00-08:00
draft = false
slug = "db7951bb-1893-4ff1-99ce-bd9c0d03e703"
+++

Copy editing fixes low-level writing issues (typos, fuzzy pronouns, tangled clauses, and brittle links{{< sidenote >}}My exporter [strips private links]({{< relref "hide_private_links_on_blog.md" >}}) to plain text.{{< /sidenote >}}) without changing what the author meant to say. Use bounded{{< sidenote >}}However, without guidance, an agent copy editor is _too_ eager: ask it to clean up a draft and it'll flatten your cadence into corporate press-release prose or quietly change what a claim asserts.{{< /sidenote >}} agents, combined with regular deterministic checks, to perform copy editing.

Part of my [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}); like [content editing]({{< relref "use_agents_as_content_editors.md" >}}), copy editing is a [temporary model-adapted layer]({{< relref "bitter_lesson.md" >}}) built over my durable [writing style guide]({{< relref "writing_style_guide.md" >}}).


## Deterministic checks {#deterministic-checks}

[Don't use agents for everything]({{< relref "don_t_use_agents_for_everything.md" >}}). Deterministic search can catch unmatched `#+begin` blocks, outlawed symbols (for example: unicode em-dashes), broken internal links, and more. Some typo and grammar fixes can be done deterministically as well, though in practice I've left that to the agents.


## Agent(s) {#agent--s}

<div class="prompt">

Copy-edit this draft against my writing style guide without flattening my voice.

1.  Typos, tangled clauses, grammar, missing words, unclear pronouns, etc. first without rewriting my argument
2.  Verify every linked phrase stays grammatical and continues to make sense if the hyperlink, parenthetical, footnote, etc. vanishes

</div>


## Backlinks {#backlinks}

-   [Don't use agents for everything]({{< relref "don_t_use_agents_for_everything.md" >}})
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
-   [Use agents as content editors]({{< relref "use_agents_as_content_editors.md" >}})
