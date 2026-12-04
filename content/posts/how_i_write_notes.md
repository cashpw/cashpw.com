+++
title = "How I write notes"
author = ["Cash Prokop-Weaver"]
date = 2021-12-27T20:21:00-08:00
lastmod = 2026-12-03T10:28:00-08:00
draft = false
slug = "5140bc26-825e-4e26-aec6-3738a5fe2ab1"
+++

The details of how I write and publish the notes in my [personal knowledge management]({{< relref "personal_knowledge_management.md" >}}) system.

-   Writing: I write and publish using Emacs -- specifically Doom Emacs ([my config](https://github.com/cashpw/dotfiles/blob/main/config/doom/config.org)) -- org-mode and a combination of org-roam and ox-hugo.
-   Public-facing notes: [Github](https://github.com/cashpw/cashpw.com)
-   Citations: Citar and Zotra
-   Files (PDF, images, etc): Emacs using [attachments](https://orgmode.org/manual/Attachments.html) and org-noter; [org-download](https://github.com/abo-abo/org-download)
-   [Style Guide]({{< relref "writing_style_guide.md" >}})

Also see Why I write notes.


## Writing lifecycle {#writing-lifecycle}

Notes start [private by default]({{< relref "notes_should_be_private_by_default.md" >}}) and rough. I'd rather get an unpolished idea, link, or excerpt into a file in ten seconds than wait until I have time for a complete essay. When capturing a source, I keep neutral comprehension under `* Summary` separate from my own reactions under `* Thoughts`.

As a note matures, I distill standalone ideas into smaller pages so each concept stays easy to reuse ([write prolifically, write succinctly]({{< relref "write_prolifically_write_succinctly.md" >}})). I turn outline fragments into short paragraphs grounded in a concrete example, and add flashcards when I want an idea to stick.

I also cross-link while drafting rather than saving links for a footer list. Weaving [dense links]({{< relref "EvergreenNotesShouldBeDenselyLinked.md" >}}) directly into sentences makes connections visible across projects that would otherwise stay isolated.


## Before publishing {#before-publishing}

1.  Tag unfinished draft headings (`* TODO Expand :noexport:`) and internal sections (`* Flashcards :noexport:`) so rough scaffolding stays offline.
2.  Lead with a concrete example instead of an abstract summary, and write 1 to 3 sentences of your own synthesis above any long `#+begin_quote` block.
3.  Move margin asides into brief bottom `[fn:1]` footnotes under `* Footnotes` and check that every `id:` link and `[cite:@...]` key resolves cleanly.
4.  Check that other `:public:` notes (or an index page) link here so the published post isn't an isolated stub.
5.  Review any agent-drafted blocks (`# [agent-added]`) and file options (`#+agent_draft:`) and remove those markers before publishing. The blog exporter blocks `:public:` notes automatically if you leave them behind, while `# @agent:` margin notes stay private in Org comments.


## Backlinks {#backlinks}

-   [Personal website]({{< relref "proj--blog.md" >}})
-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
