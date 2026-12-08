+++
title = "Style guide: Writing"
author = ["Cash Prokop-Weaver"]
date = 2022-02-05T13:12:00-08:00
lastmod = 2026-12-07T15:31:00-08:00
draft = false
slug = "05911fff-a79b-4462-bf6d-a3cec4e1c9f2"
+++

A style guide for how I prefer to write in general and, specifically, in these [notes]({{< relref "how_i_write_notes.md" >}}). These are my durable writing guidelines; temporary AI [editing workflows]({{< relref "edit_writing_with_agents.md" >}}) built on top of them live under [How I use agents]({{< relref "how_i_use_agents.md" >}}).


## Prose {#prose}

I aim for clear, unpretentious communication tailored to [its audience]({{< relref "write_for_your_audience.md" >}}). That means writing in [plain language]({{< relref "use_plain_language.md" >}}), opening with the [bottom line up front]({{< relref "bottom_line_up_front.md" >}}), being [explicit]({{< relref "be_explicit.md" >}}), and making the piece [useful]({{< relref "HowWriteUsefully.md" >}}) without timid [qualifying language]({{< relref "avoid_qualifying_language.md" >}}). I [use serial commas]({{< relref "use_serial_commas.md" >}}) where they keep sentences clear, [structure my writing]({{< relref "structure_your_writing.md" >}}) with prose, lists, and tables in their proper places, and use sentence case rather than title case in headings and titles.


### Registers {#registers}

My voice shifts across four registers depending on the note:

-   Concept notes open with a plain claim, definition, or cliché inversion ([Work smart and hard]({{< relref "work_smart_and_hard.md" >}})), ground it within a paragraph in a concrete example, weave `id:` links into ordinary grammar, and put a short synthesis above long quotes.
-   Technical walkthroughs and postmortems state the problem upfront, put working `* Solution` ahead of candid `* Didn't work` attempts ([Hide private links in blog posts]({{< relref "hide_private_links_on_blog.md" >}})), keep rare earned `!` beats, and state explicit uncertainty bounds.
-   Reference notes separate neutral `* Summary` from first-person `* Thoughts` and verbatim `* Notes` ([Milan Griffes | (A)]({{< relref "griffes.md" >}})).
-   Personal and meta essays allow brief origin framing, occasional spaced `---` asides, parentheticals, wry sidenotes, and dense inline links ([Personal website]({{< relref "proj--blog.md" >}})).


### Voice, mechanics, and deviations {#voice-mechanics-and-deviations}

Across all four registers, I [vary sentence length]({{< relref "this_sentence_has_five_words.md" >}}) so multi-clause arcs land against two- to six-word turns. A few habits depart deliberately from formal guides:

-   Lead with the claim, not an author's name: put `[cite:@...]` inline after the claim and reserve `"<link to person>, <citation>"` for the bottom of `#+begin_quote` blocks.
-   Keep spaced ASCII `---` rare: default to commas, colons, semicolons, parentheses, or shorter sentences, saving `---` for occasional conversational asides (Hugo's Goldmark typographer renders `---` into an HTML em-dash in my blog). Use `--` for ranges and never type raw Unicode em-dashes in `.org` files.
-   Keep contractions (`I've`, `it's`), short `(parentheticals)` (including `(for example: ...)`), plain bullets, semicolons (`;`), rare earned `!`, shorthand `(s)` plurals (`dashboard(s)`), and [apostrophe-s after an s]({{< relref "apostrophe_s_even_after_an_s.md" >}}) ("Chris's car").
-   Use `/italics/` for spoken stress, sparse `*bold*` for logical assertion or contrast (never `- *Bold:*` bullet walls), and `[fn:N]` sidenotes as structural off-ramps so brief asides, caveats, and definitions stay out of main paragraphs; keep `code` spans sparse outside walkthroughs.
-   Keep exact uncertainty bounds (_as far as I can tell_, _in my opinion_). Never invent anecdotes, drift from the thesis, turn one example into a sole cause, or inject vague quantifiers (_plenty of_, _many_) and buzzwords.


### Before and after {#before-and-after}

Concrete contrasts beat abstract reminders:

<div class="ox-hugo-table fullwidth">

| Pattern                                  | Before                                                                                          | After                                                                                                                    |
|------------------------------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| Bold-colon vs. causal prose              | - **Short notes:** Lower barrier to start and easier to read.                                   | - Keeping each point short lowers the hurdle to start and makes it easier for someone else to finish                     |
| Author lead-in vs. claim-first prose     | Robert Heaton argues blog prose must survive without clicking links.                            | Blog prose must survive without clicking links (<a href="#citeproc_bib_item_1">Heaton 2018</a>).                         |
| Quote-only stub vs. synthesis + quote    | `#+begin_quote` ... `#+end_quote`                                                               | A digital garden trades finished polish for steady growth. It lets me revise notes early. `#+begin_quote` ...            |
| Textbook summary vs. candid voice        | Hugo template resolution exhibits pipeline phase mismatch; a wrapper mitigates this.            | I tried checking `.Destination` in `render-link.html`. It failed! Shortcodes hadn't expanded yet, so I moved up a layer. |
| Margin essay vs. short `[fn:1]`          | `...system[fn::I wrote a script in 2024 that handles three edge cases and also updates CSS...]` | `...system[fn:1].` with `[fn:1] Qwen 3 0.6b through Ollama` under `* Footnotes`.                                         |
| Link-dependent text vs. standalone prose | See "this note" (linked) for why I keep rough drafts off the blog.                              | Most notes stay private by default, so rough drafts never leak onto the blog.                                            |

</div>


### Taste exemplars {#taste-exemplars}

Read these live notes before drafting or polishing to match my voice across registers:

<div class="ox-hugo-table fullwidth">

| Register                    | Exemplars                                                                                                                                                                                                                                        | What to notice                                                                 |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|
| Short concepts              | [Taste gap]({{< relref "taste_gap.md" >}}), [Work smart and hard]({{< relref "work_smart_and_hard.md" >}}), [Notes should be private by default]({{< relref "notes_should_be_private_by_default.md" >}}), [Be fast]({{< relref "be_fast.md" >}}) | Plain BLUF claim, early concrete grounding, and synthesis above quotes         |
| Technical walkthrough       | [Hide private links in blog posts]({{< relref "hide_private_links_on_blog.md" >}})                                                                                                                                                               | Working solution upfront ahead of candid `* Didn't work` attempts              |
| Reference digest            | [Milan Griffes &vert; (A)]({{< relref "griffes.md" >}})                                                                                                                                                                                          | Neutral `* Summary` kept separate from first-person `* Thoughts` and `* Notes` |
| Meta essays &amp; off-ramps | [How I write notes]({{< relref "how_i_write_notes.md" >}}), [Personal website]({{< relref "proj--blog.md" >}}), [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})                                                     | Conversational cadence, parentheticals, and `[fn:N]` margin off-ramps          |

</div>


## Quotes {#quotes}

-   [Large quotes are okay]({{< relref "large_quotes_are_okay.md" >}})


### Attribution {#attribution}

-   Place attributions on the last line of the quote.
-   The attribution may, but doesn't have to, be _italicized_.
-   The form of the attribution should be one of, in order of preference:
    1.  **Ideal**: "&lt;link to person&gt;, &lt;citation&gt;"
    2.  "&lt;citation&gt;"
    3.  "&lt;link to person&gt;"
    4.  "&lt;general link&gt;"


#### Does it need attribution? {#does-it-need-attribution}

Every quote should contain an attribution unless it meets one of the following criteria:

1.  The quote is from a cited source which appears in the node's bibliography and this source is the **only** citation present in the node.


#### Examples {#examples}

> I am increasingly convinced that the difference between effective and ineffective people is their skill at developing a theory of change.
>
> Aaron Swartz, (<a href="#citeproc_bib_item_3">Swartz 2010</a>)

<!--quoteend-->

> Muad'Dib learned rapidly because his first training was in how to learn. And the first lesson of all was the basic trust that he could learn. It's shocking to find how many people do not believe they can learn, and how many more believe learning to be difficult. Muad'Dib knew that every experience carries its lesson.
>
> _Princess Irulan, (<a href="#citeproc_bib_item_2">Herbert 1999</a>)_


### Nodes can just be a quote {#nodes-can-just-be-a-quote}

Quotes can live in stand-alone single nodes (e.g., [The First Lesson]({{< relref "the_first_lesson.md" >}})). This is multi-purpose:

1.  When in doubt, make the [note smaller]({{< relref "write_prolifically_write_succinctly.md" >}}).
2.  Easier to link to specific quotes: Suppose a reader clicks on a link and arrives on a page with five quotes visible. That's confusing.
3.  Works in a transclusion model better than larger nodes


### Links {#links}

1.  Preserve links in the original quote to point to the original location or to a node representing the same idea.
2.  Wrap added links with square brackets just as you would with additional text.


## Publishing (`:public:` notes) {#publishing--public-notes}

Private notes stay rough and friction-free (see [Notes should be private by default]({{< relref "notes_should_be_private_by_default.md" >}})); apply the conventions below when publishing a note to [Personal website]({{< relref "proj--blog.md" >}}).


### Standalone links {#standalone-links}

Blog prose must survive without clicking links (<a href="#citeproc_bib_item_1">Heaton 2018</a>){{< sidenote >}}Especially considering my exporter [strips private links]({{< relref "hide_private_links_on_blog.md" >}}) to plain anchor text.{{< /sidenote >}}. Word every link phrase so the sentence stays grammatical without the hyperlink.


### Sidenotes (`fn:`) {#sidenotes--fn}

Use bottom footnotes (`[fn:1]` under `* Footnotes`) for brief asides (caveats, definitions, tangents, or short supporting quotes){{< sidenote >}}Inline `[fn::...]` also exports to sidenotes, though bottom `[fn:1]` keeps prose readable while editing.{{< /sidenote >}}. Aim for 1 short sentence or fragment (at most 1 to 3 sentences in one paragraph, no nested blocks or lists) and 1 to 2 per paragraph so margins don't collide. Never place `[fn:...]` in table headers or reuse labels, and keep core claims and primary `id:` links inline.


### Tables, images, and synthesis framing {#tables-images-and-synthesis-framing}

Keep wide tables (3+ columns) outside `#+begin_quote` with `#+attr_html: :class fullwidth` above them; `ox-hugo` wraps them in `<div class="ox-hugo-table fullwidth">`, styled by `div.fullwidth` in `hugo-tufte`. Give published images a self-contained `#+caption:`. On multi-paragraph `:public:` concept notes with long quotes, add a 1 to 3 sentence synthesis above the quote (standalone `:quote:` and `:reference:` notes may remain quote-only).


## Links {#links}


### Every node must include backlinks {#every-node-must-include-backlinks}

Backlinks are the backbone of a powerful [zettelkasten]({{< relref "Zettelkasten2021.md" >}}) system. On published notes, backlinks include only `:public:` sources; check that public topic pages are not blank stubs whose incoming links are all private.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Heaton, Robert. 2018. “A Blogging Style Guide.” December 6, 2018. <a href="https://robertheaton.com/2018/12/06/a-blogging-style-guide/">https://robertheaton.com/2018/12/06/a-blogging-style-guide/</a>.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_2"></a>Herbert, Frank. 1999. <i>Dune</i>. London: Victor Gollancz.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_3"></a>Swartz, Aaron. 2010. “Theory of Change.” March 14, 2010. <a href="http://www.aaronsw.com/weblog/theoryofchange">http://www.aaronsw.com/weblog/theoryofchange</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Agent prompts and skills]({{< relref "agent_prompts_and_skills.md" >}})
-   [Bitter lesson]({{< relref "bitter_lesson.md" >}})
-   [Edit writing with agents]({{< relref "edit_writing_with_agents.md" >}})
-   [How I use agents]({{< relref "how_i_use_agents.md" >}})
-   [How I write notes]({{< relref "how_i_write_notes.md" >}})
-   [Use agents as content editors]({{< relref "use_agents_as_content_editors.md" >}})
-   [Use agents as copy editors]({{< relref "use_agents_as_copy_editors.md" >}})
-   [Use agents to simplify writing]({{< relref "use_agents_to_simplify_writing.md" >}})
-   [Write for your audience]({{< relref "write_for_your_audience.md" >}})
