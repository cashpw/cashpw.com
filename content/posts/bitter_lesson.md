+++
title = "Bitter lesson"
author = ["Cash Prokop-Weaver"]
date = 2026-12-04T11:10:00-08:00
lastmod = 2026-12-04T16:40:00-08:00
draft = false
slug = "05e1dde6-99f5-41f8-91f4-fac77aeef229"
+++

The "bitter lesson" is: general methods that scale with compute consistently beat hand-built domain rules over time (<a href="#citeproc_bib_item_1">Sutton 2019</a>). Baking human intuition into a system gives an early lift, then locks in a ceiling once search and learning catch up.

The same pattern applies to AI agent harnesses (<a href="#citeproc_bib_item_2">Zeng et al. 2026</a>). Heavy scaffolding (long rigid prompts, specialized tool wrappers, and forced compaction thresholds) helps weaker models today, then bottlenecks stronger ones compared to a minimal shell with self-managed memory and a resource budget.

That shapes how I design workflows over these notes: my [agent editing workflow]({{< relref "edit_writing_with_agents.md" >}}) is a temporary crutch built over my durable [writing style guide]({{< relref "writing_style_guide.md" >}}), meant to shrink and disappear as models outgrow the extra scaffolding.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Sutton, Rich. 2019. “The Bitter Lesson.” March 13, 2019. <a href="http://www.incompleteideas.net/IncIdeas/BitterLesson.html">http://www.incompleteideas.net/IncIdeas/BitterLesson.html</a>.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_2"></a>Zeng, Zezi, Yuke Zhao, Muzhao Tian, Yifan Yang, Qi Dai, Bei Liu, Kai Qiu, Bohan Zhuang, Jihua Zhu, and Chong Luo. 2026. “Freehand: The Bitter Lesson Comes to Agent Harnesses.” <a href="https://arxiv.org/html/2612.02442v1">https://arxiv.org/html/2612.02442v1</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [Agents are biased toward adding]({{< relref "agents_are_biased_toward_adding.md" >}})
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [Use agents as content editors]({{< relref "use_agents_as_content_editors.md" >}})
-   [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})
-   [Use agents to simplify writing]({{< relref "use_agents_to_simplify_writing.md" >}})
