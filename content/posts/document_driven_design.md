+++
title = "Document driven development"
author = ["Cash Prokop-Weaver"]
date = 2026-02-03T16:49:00-08:00
lastmod = 2026-12-07T15:06:00-08:00
draft = false
slug = "28f20488-4da7-4c5c-9e03-974ecb23cce3"
+++

[Software engineering]({{< relref "software_engineering.md" >}}) which is driven by documents and documentation. In a sentence: documents are written and the problems/solutions therein are agreed upon before the changes they describe are implemented. Documents should encapsulate disparate conversations, notes, etc., such that an outsider can understand the problem, scope, solution, etc., by reading only the relevant documents (no need to track down individuals involved for the knowledge in their heads). Outsiders may well be future-you.

In my view, this approach relies on the following documents and is tied to my view of the project lifecycle:

-   [Problem statement]({{< relref "problem_statement_document.md" >}}): a summary of a specific problem
-   [Design document]({{< relref "design_document.md" >}}): an explanation of a proposed solution to a problem
-   Implementation notes: tickets/bugs/issues with detailed titles, descriptions, updates, metadata, etc.
-   Retrospective: a review of a project; good and bad

Try, though don't hold to this as law, to have a single definitive problem statement, design document, and retrospective to simplify the document landscape for outsiders. Implementation notes can be collected under a single top-level ticket/bug/issue for easy access, but let them multiply so as to be specific and useful during implementation.


## Backlinks {#backlinks}

-   [Build software with agents]({{< relref "build_software_with_agents.md" >}})
