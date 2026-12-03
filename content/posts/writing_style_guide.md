+++
title = "Style guide: Writing"
author = ["Cash Prokop-Weaver"]
date = 2022-02-05T13:12:00-08:00
lastmod = 2026-12-03T08:41:00-08:00
tags = ["meta"]
draft = false
slug = "05911fff-a79b-4462-bf6d-a3cec4e1c9f2"
+++

A style guide for how I prefer to write in general and, specifically, in these [notes]({{< relref "how_i_write_notes.md" >}}).


## Prose {#prose}

I aim for clear, unpretentious communication. That means writing in [plain language]({{< relref "use_plain_language.md" >}}), opening with the [bottom line up front]({{< relref "bottom_line_up_front.md" >}}), being [explicit]({{< relref "be_explicit.md" >}}), and making the piece [useful]({{< relref "HowWriteUsefully.md" >}}) without timid [qualifying language]({{< relref "avoid_qualifying_language.md" >}}). I also [use serial commas]({{< relref "use_serial_commas.md" >}}), [structure my writing]({{< relref "structure_your_writing.md" >}}) with prose, lists, and tables in their proper places, and use sentence case rather than title case in headings and titles.


### Voice and cadence {#voice-and-cadence}

The voice shifts across three registers depending on what the note is doing. Concept notes open with a plain one-sentence definition and ground it within a paragraph using a concrete example. Technical write-ups and meta essays speak directly in first person and include failed approaches alongside working ones, as in [Hide private links in blog posts]({{< relref "hide_private_links_on_blog.md" >}}). Reference notes keep neutral comprehension in `* Summary` cleanly separated from personal reaction in `* Thoughts`, as in [Milan Griffes | (A)]({{< relref "griffes.md" >}}).

Across all three registers, I try to [vary sentence length]({{< relref "this_sentence_has_five_words.md" >}}) so medium explanations land against short two- to six-word turns. When I'm genuinely uncertain, I'd rather state the exact boundary (_as far as I can tell_, _in my opinion_) than hedge with vague _perhaps_ padding. For punctuation and emphasis, I use ASCII `--` or `---` and parentheses over Unicode em-dashes, reserve `/italics/` for spoken stress instead of `*bold*`, keep `id:` links inline inside normal grammar, and keep literal code spans sparse outside technical walkthroughs.


### Before and after {#before-and-after}

Concrete contrasts beat abstract reminders:

| Pattern                               | Before                                                                                          | After                                                                                                                    |
|---------------------------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| Bold-colon wall vs. causal prose      | - **Short notes:** Lower barrier to start and easier to read.                                   | Keeping each note short lowers the hurdle to start and makes it easier for someone else to finish.                       |
| Quote-only stub vs. synthesis + quote | `#+begin_quote` ... `#+end_quote`                                                               | A digital garden trades finished polish for steady growth. It lets me revise notes early. `#+begin_quote` ...            |
| Textbook summary vs. candid voice     | Hugo template resolution exhibits pipeline phase mismatch; a wrapper mitigates this.            | I tried checking `.Destination` in `render-link.html`. It failed! Shortcodes hadn't expanded yet, so I moved up a layer. |
| Margin essay vs. short `[fn:1]`       | `...system[fn::I wrote a script in 2024 that handles three edge cases and also updates CSS...]` | `...system[fn:1].` with `[fn:1] Qwen 3 0.6b through Ollama` under `* Footnotes`.                                         |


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
> Aaron Swartz, (<a href="#citeproc_bib_item_2">Swartz 2010</a>)

<!--quoteend-->

> Muad'Dib learned rapidly because his first training was in how to learn. And the first lesson of all was the basic trust that he could learn. It's shocking to find how many people do not believe they can learn, and how many more believe learning to be difficult. Muad'Dib knew that every experience carries its lesson.
>
> _Princess Irulan, (<a href="#citeproc_bib_item_1">Herbert 1999</a>)_

<!--quoteend-->

> Org is a mode for keeping notes, maintaining TODO lists, and project planning with a fast and effective plain-text markup language. It also is an authoring system with unique support for literate programming and reproducible research.
>
> _[org-mode Manual: Summary](https://orgmode.org/manual/Summary.html)_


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


### Sidenotes (`fn:`) {#sidenotes--fn}

Use numbered footnotes (`[fn:1]`) defined at the bottom under `* Footnotes` for short asides that would interrupt a sentence: brief caveats, definitions, tool or model provenance, and quick supporting quotes{{< sidenote >}}Inline `[fn::...]` also exports to sidenotes, though bottom `[fn:1]` keeps prose readable while editing.{{< /sidenote >}}. Keep each sidenote to 1 short sentence or fragment when you can (and never more than 1 to 3 sentences in a single paragraph without nested blockquotes, code blocks, or lists), and keep density to 1 to 2 short sidenotes per paragraph so margin notes do not collide vertically. Never place `[fn:...]` inside table column headers or reuse a footnote label across multiple references, and keep core claims and primary `id:` links inline so a reader skimming without margin notes still follows the argument.


### Tables, images, and synthesis framing {#tables-images-and-synthesis-framing}

Keep wide tables (3+ columns) outside `#+begin_quote`, and add `#+attr_html: :class fullwidth` once `div.ox-hugo-table.fullwidth` CSS lands in `hugo-tufte`. Give any published image a self-contained `#+caption:` so it places cleanly in the margin. On multi-paragraph `:public:` concept notes that rely on long `#+begin_quote` blocks, add a brief 1 to 3 sentence synthesis above the quote so the note states your own takeaway before the excerpt (standalone `:quote:` and `:reference:` notes may remain quote-only).


## Links {#links}


### Every node must include backlinks {#every-node-must-include-backlinks}

Backlinks are the backbone of a powerful [zettelkasten]({{< relref "Zettelkasten2021.md" >}}) system. On published notes, backlinks include only `:public:` sources; check that public topic pages are not blank stubs whose incoming links are all private.


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>Herbert, Frank. 1999. <i>Dune</i>. London: Victor Gollancz.</div>
  <div class="csl-entry"><a id="citeproc_bib_item_2"></a>Swartz, Aaron. 2010. “Theory of Change.” March 14, 2010. <a href="http://www.aaronsw.com/weblog/theoryofchange">http://www.aaronsw.com/weblog/theoryofchange</a>.</div>
</div>


## Backlinks {#backlinks}

-   [How I write notes]({{< relref "how_i_write_notes.md" >}})
