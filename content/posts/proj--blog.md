+++
title = "Personal website"
author = ["Cash Prokop-Weaver"]
date = 2025-11-22T11:22:00-08:00
lastmod = 2026-12-04T21:20:00-08:00
tags = ["project"]
draft = false
slug = "21336625-aab6-421f-98c8-988538fc0846"
+++

I thought I'd write a little bit about this blog for anyone curious as well as for my future{{< sidenote >}}So I can remember what I've done, and why.{{< /sidenote >}} and present{{< sidenote >}}[Write to think]({{< relref "writing_to_think.md" >}}){{< /sidenote >}} selves.

The purpose of this blog --- of me publishing any of these notes, which would otherwise still be written, but for my eyes only --- is primarily for my benefit: knowing (hoping) that others will read what I've written encourages me to write better and to [think]({{< relref "writing_to_think.md" >}}) critically. It's good, to some [extent]({{< relref "hide_private_links_on_blog.md" >}}), to build something in public. I hope these notes can be of some use to the reader.

This is at least the second time I've started a blog. I've been [writing notes]({{< relref "how_i_write_notes.md" >}}) for a few years now, with myself as the [sole audience]({{< relref "matuschak_andy_write_notes_for_yourself_by_default_disregarding_audience.md" >}}). I'd previously set up `notes.cashpw.com` to publish the entire set in the style of [Andy Matuschak]({{< relref "andy_matuschak.md" >}}) but abandoned it because I found I was censoring myself while writing notes. Now, however, each note is [private by default]({{< relref "notes_should_be_private_by_default.md" >}}) and this gives me cover to work out nuanced, budding, or incomplete thoughts.

I've opted to publish under my own control because I like tinkering and want to maintain a specific aesthetic; minimal and focused on the text.


## Theme {#theme}

I've chosen to use a theme based on [tufte-css](https://github.com/edwardtufte/tufte-css) and loikein's{{< sidenote >}}And [slashformotion](https://github.com/slashformotion/hugo-tufte) and [shawnohare](https://github.com/shawnohare/hugo-tufte) before them.{{< /sidenote >}} [Hugo theme implementation](https://github.com/loikein/hugo-tufte). I discovered it through tufte-style websites{{< sidenote >}}[lawler.io](http://lawler.io), [gwern.net](https://gwern.net){{< /sidenote >}} and [discussions on hacker news](https://hn.algolia.com/?dateRange=all&page=0&prefix=true&query=tufte-css&sort=byPopularity&type=story). Lines are ~75 characters wide{{< sidenote >}}"[...] line lengths fall between 45 and 75 characters per line (cpl), though the ideal is 66 cpl (including letters and spaces)." (<a href="#citeproc_bib_item_1">“Line Length” 2025</a>){{< /sidenote >}} and there's copious white space.


## Features {#features}


### Sidenotes {#sidenotes}

I enjoy the `sidenote` feature{{< sidenote >}}Further discussion on [scottstuff.net](https://scottstuff.net/posts/2024/12/17/more-notes-on-notes/) and [gwern.net](https://gwern.net/sidenote#sn1){{< /sidenote >}} of this theme for non-essential tidbits and extras. I publish each blog post from an `org-mode` note using `ox-hugo`. Neither of these supports `sidenote` by default. However, `org-mode` does support [footnotes](https://orgmode.org/manual/Creating-Footnotes.html), so I{{< sidenote >}}Gemini 3.0 flash and edited by me{{< /sidenote >}} wrote the following to convert footnotes to `sidenote` shortcodes.

Footnotes are transcoded inline into Hugo `sidenote` shortcodes by the derived `'cashpw-hugo` backend in `lisp/cashpw-blog.el`, while `cashpw-blog--inner-template` suppresses the bottom footnote section:

```emacs-lisp
;; Excerpt from lisp/cashpw-blog.el:
(defun cashpw-blog--footnote-reference (footnote-reference contents info)
  "Transcode FOOTNOTE-REFERENCE with CONTENTS and INFO into a Hugo sidenote."
  (let* ((raw-body
          (if contents
              contents
            (org-export-data
             (org-export-get-footnote-definition footnote-reference info)
             info)))
         (clean (replace-regexp-in-string
                 "[ \t]*\n+[ \t]*" " "
                 (string-trim (or raw-body "")))))
    (format "{{</* sidenote */>}}%s{{</* /sidenote */>}}" clean)))

(defun cashpw-blog--inner-template (contents info)
  "Transcode CONTENTS with INFO via `org-hugo-inner-template', sans footnotes."
  (cl-letf (((symbol-function 'org-blackfriday-footnote-section)
             (lambda (&rest _) "")))
    (org-hugo-inner-template contents info)))
```


### Blockquotes {#blockquotes}

The theme supports `blockquote` tags:

> You think that because you understand "one" that you must therefore understand "two" because one and one make two. But you forget that you must also understand "and."
>
> Jalāl al-Dīn Muḥammad Rūmī

I can define them in `org-mode` as:

```org
#+begin_quote
You think that because you understand "one" that you must therefore understand "two" because one and one make two. But you forget that you must also understand "and."

Jalāl al-Dīn Muḥammad Rūmī
#+end_quote
```


### Full-width {#full-width}

Content width is limited, by default, to allow for footnotes to appear floating{{< sidenote >}}Like this!{{< /sidenote >}}. However, sometimes we want a full-width section. Set this with the `fullwidth` CSS class.

{{< figure src="/ox-hugo/2025-01-04_20-00-24_31940527503_8b73d0ecaf_o_d.jpg" caption="<span class=\"figure-number\">Figure 1: </span>_The Long Cloud_ (Frederick Sound) by Mark Galer" class="fullwidth" >}}

_The Long Cloud_ (Frederick Sound) by Mark Galer.

I can set the CSS class in `org-mode`:

```org
#+attr_html: :class fullwidth
#+caption: /The Long Cloud/ (Frederick Sound) by Mark Galer
[[file:2025-01-04_20-00-24_31940527503_8b73d0ecaf_o_d.jpg]]
```


### Epigraphs {#epigraphs}

Epigraphs are fancy blockquotes:

{{< epigraph author="Princess Irulan" cite="Dune" detail="p.1" >}}A beginning is the time for taking the most delicate care that the balances are correct.{{< /epigraph >}}

I specify epigraphs in `org-mode` as a special block:

```org
#+begin_epigraph :author "Princess Irulan" :cite Dune :detail p.1
A beginning is the time for taking the most delicate care that the balances are correct.
#+end_epigraph
```

The derived `'cashpw-hugo` backend in `lisp/cashpw-blog.el` transcodes `epigraph` (and nested `quote2..5`) blocks directly:

```emacs-lisp
;; Excerpt from lisp/cashpw-blog.el:
(defun cashpw-blog--special-block (special-block contents info)
  "Transcode SPECIAL-BLOCK (`epigraph', `quote2..5') with CONTENTS and INFO."
  (let ((block-type (org-element-property :type special-block)))
    (cond
     ((string= block-type "epigraph")
      (let* ((raw-params (org-element-property :parameters special-block))
             (alist (when (and raw-params
                               (not (string-empty-p (string-trim raw-params))))
                      (org-babel-parse-header-arguments raw-params)))
             (parts (cl-loop for (k . name) in '((:author . "author")
                                                 (:cite   . "cite")
                                                 (:detail . "detail"))
                             for val = (alist-get k alist)
                             when val
                             collect (format "%s=\"%s\"" name val)))
             (attrs (if parts
                        (concat " " (mapconcat #'identity parts " "))
                      "")))
        (format "{{</* epigraph%s */>}}%s{{</* /epigraph */>}}"
                attrs (string-trim (or contents "")))))
     ((member block-type '("quote2" "quote3" "quote4" "quote5"))
      (org-blackfriday-quote-block special-block contents info))
     (t
      (org-hugo-special-block special-block contents info)))))
```


### Backlinks {#backlinks}

Backlinks are computed directly from disk during blog export in `lisp/cashpw-blog.el`. The scanner collects outgoing `[[id:...]]` links and unstyled single-key `[cite:@key]` citations outside `:noexport:` and `:FC_ALGO:` subtrees from `:public:` notes, deduplicates and sorts them deterministically by source title, and appends a `* Backlinks` section in a temporary export buffer (never mutating the source note).

```emacs-lisp
;; Excerpt from lisp/cashpw-blog.el (`cashpw-blog--prepare-export-buffer'):
(when-let* ((edges (and file-id
                        (gethash file-id (cashpw-blog-index-backlinks index)))))
  (save-excursion
    (goto-char (point-max))
    (unless (or (bobp) (eq (char-before) ?\n))
      (insert "\n"))
    (insert "\n* Backlinks\n")
    (dolist (edge edges)
      (insert (format "- %s\n"
                      (org-link-make-string (concat "id:" (car edge))
                                            (cdr edge)))))))
```


### Citations {#citations}

I have dedicated notes for some citations and prefer to replace the usual bibliography citation with links to those notes. In `lisp/cashpw-blog.el`, a `:filter-parse-tree` pass on the derived `'cashpw-hugo` backend rewrites single-key unstyled `[cite:@key]` elements in the Org AST (leaving code blocks untouched) and removes `* Bibliography` whenever zero citations remain.

```emacs-lisp
;; Excerpt from lisp/cashpw-blog.el (`cashpw-blog--filter-parse-tree'):
(org-element-map tree 'citation
  (lambda (cit)
    (let ((refs (org-element-contents cit)))
      (when (and (null (org-element-property :style cit))
                 (null (org-element-property :prefix cit))
                 (null (org-element-property :suffix cit))
                 (= (length refs) 1)
                 (null (org-element-property :prefix (car refs)))
                 (null (org-element-property :suffix (car refs))))
        (let* ((key (org-element-property :key (car refs)))
               (target (and key (gethash (concat "@" key) ref->target))))
          (when (and target
                     (not (equal (car target) cashpw-blog--active-file-id)))
            (org-element-set-element
             cit
             (org-element-create
              'link
              (list :type "id"
                    :path (car target)
                    :raw-link (concat "id:" (car target))
                    :format 'bracket
                    :post-blank (or (org-element-property :post-blank cit) 0))
              (cdr target))))))))
  info)
```


## Bibliography {#bibliography}

<div class="csl-bib-body">
  <div class="csl-entry"><a id="citeproc_bib_item_1"></a>“Line Length.” 2025. In <i>Wikipedia</i>. <a href="https://en.wikipedia.org/w/index.php?title=Line_length&oldid=1326290342">https://en.wikipedia.org/w/index.php?title=Line_length&#38;oldid=1326290342</a>.</div>
</div>


## Backlinks {#backlinks}

-   [Style guide: Writing]({{< relref "writing_style_guide.md" >}})
