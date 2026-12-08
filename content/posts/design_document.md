+++
title = "Design document"
author = ["Cash Prokop-Weaver"]
date = 2024-12-10T15:34:00-08:00
lastmod = 2026-12-07T15:31:00-08:00
draft = false
slug = "07a810f0-13bf-470c-9738-2b5baf01dd42"
+++

A design document is a written explanation of a proposed solution to a known [problem]({{< relref "problem_statement_document.md" >}}). It's similar to a Request for comment. If you don't know which of many solutions to recommend, then write a separate document which outlines each option and open it for discussion. It may, and in my opinion should, be preceded by a [Problem statement]({{< relref "problem_statement_document.md" >}}). Write one when you have a specific recommendation to solve the problem. If you're not sure which of a few solutions is best, then write a short document comparing them and ask for comments, then come back and write this document based on the result of that conversation.

> The steps in the lifecycle of a design document are:
>
> 1.  Creation and rapid iteration
> 2.  Review (may be in multiple rounds)
> 3.  Implementation and iteration
> 4.  Maintenance and learning
>
> (<a href="#citeproc_bib_item_1">Ubl 2020</a>)


## Themes {#themes}

-   Build consensus and agreement early when it's still cheap to make changes
-   Present an argument for a specific solution and against other solutions you've considered
-   Big-picture thinking (Staff Engineer's Path): Consider the past, the present, and the future for both the solution and the document


## Structure {#structure}


### Objective {#objective}

Explain the business goal for the project in 1-2 sentences. Ideally this is a summary of information in the [Problem statement]({{< relref "problem_statement_document.md" >}}).

-   Goals
-   Non-goals: Be explicit about what's out of the scope of the document and why


### Background {#background}

The background section should explain what readers need to be able to understand the problem and your proposed solution. Some of this is already present in your [Problem statement]({{< relref "problem_statement_document.md" >}}); however, it's useful to summarize/restate the key points because people don't follow links.


#### Why is this important? {#why-is-this-important}

Link to [Problem statement]({{< relref "problem_statement_document.md" >}})


#### Our current solution {#our-current-solution}

What is the current solution (if any) and why is it insufficient? If there's no current solution, then say so.


#### (more as necessary) {#more-as-necessary}

Build up an understanding of the context around the problem.
Use this section as a place to be verbose and link (bookmarks, etc) to it from other sections


### Proposed solution {#proposed-solution}

What is your proposed solution? Go into _sufficient_ detail. The amount of detail to include is a [tacit]({{< relref "tacit_knowledge.md" >}}) decision: [consider the audience]({{< relref "write_for_your_audience.md" >}}).

-   Why is it a good solution now _and_ later?
-   What are the trade-offs?
-   Consider graphics to help illustrate concepts and points
-   Address relevant concerns around security, reliability, accessibility, dependencies, vulnerabilities/abuse, privacy, scalability, latency, testability, internationalization/localization, compliance, logging, monitoring, metrics, alerting, APIs, storage, etc


### Alternatives considered {#alternatives-considered}

What other solutions did you consider and dismiss? What are their trade-offs, costs, etc; why did you not choose them?

Deciding between alternate solutions is a Multi-criteria decision making process. As such, you'd ideally follow the Weighted sum model or Weighted product model to decide between alternate solutions. However, it's not realistic to follow the Steps of the Weighted sum model if for no other reason than the Pareto principle.

Be specific and explicit when you reduce the complexity of the decision.


### Project management {#project-management}

Provide a starting point for managing the implementation of your proposed solution.


#### Milestones {#milestones}

Break the project down into milestones.

-   Milestones should be named such that those with only passing familiarity can understand the work they represent
-   Each milestone should have clear deliverables which serve to answer "When is this milestone completed?"
-   Lay out the Topological order. Which milestones block other milestones? Which can be done in parallel?
-   Estimate the effort to complete each milestone: time and number of people

Finally, sum up the estimates for all milestones (and potentially add some administrative time): this is the estimate for the entire project.


#### Launch plan {#launch-plan}

-   How do you intend to launch the solution?
-   Which metrics will you watch during the roll out and what will warrant a roll back?


##### Rollback plan {#rollback-plan}

How will you roll the launch back if something goes wrong? This should be written with such clarity that someone reading the instructions for the first time can follow them and roll the launch back.


#### Documentation {#documentation}

What documentation will you add or change?


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Ubl, Malte. 2020. “Design Docs at Google.” July 6, 2020. <a href="https://www.industrialempathy.com/posts/design-docs-at-google/">https://www.industrialempathy.com/posts/design-docs-at-google/</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
-   [Document driven development]({{< relref "document_driven_design.md" >}})
