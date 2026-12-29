# Repository

This repository holds the content of [vaadin.com/docs](https://vaadin.com/docs)
and the code examples it shows. It does not generate the website itself; that is
done by Vaadin Design System Publisher (dspublisher).

## Layout

| Path                                  | Contents                                                                         |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| `articles/`                           | The documentation pages, written in AsciiDoc.                                     |
| `articles/_vaadin-version.adoc`       | Version attributes (`{vaadin-version}`, `{spring-boot-version}`, …) used in pages. |
| `src/main/java/com/vaadin/demo/`      | Java (Flow) examples that pages include, compiled by `mvn compile`.              |
| `frontend/demo/`                      | TypeScript examples: Lit under `component/<name>/`, React under `component/<name>/react/`. |
| `dspublisher/`                        | Publisher configuration and theme, including `config/default.json` with the redirects. |
| `scripts/`                            | Repository checks and their tests (`*.test.mjs`).                                |
| `.github/styles/`                     | The Vale styles (`Vaadin`) and vocabulary (`config/vocabularies/Docs`).          |
| `.vale.ini`, `.vale-pr.ini`           | Vale configuration for local authoring and for pull requests. Keep the two in sync. |
| `versions.json`                       | The documentation versions offered on the website. Only relevant on `latest`.    |

## Pages and URLs

A page's URL is its path under `articles/` without the extension and without a
trailing `/index`: `articles/flow/forms/data-binding.adoc` is served at
`/flow/forms/data-binding/`. A directory with sub-pages has an `index.adoc`.

A file is rendered as a page when it has a `title` in its front matter. Files
whose name starts with an underscore (`_shared.adoc`, `_styling-section-intros.adoc`,
…) are partials: they have no front matter and are only pulled into other pages
with `include::`.

The order of pages in the navigation comes from the `order` front matter
attribute, not from the file name.

## Branches

`main` holds the documentation for the next unreleased Vaadin version. Released
versions have their own branches (`v24`, `v25.3`, …), and a fix that only
applies to a released version is made there. `latest` is a tag, not a branch;
never target it.

A change to `main` that also applies to the latest stable release, which is
what the published documentation shows by default, gets that release's
`target/…` label (`target/v25.3`), and is cherry-picked to its branch after it
is merged — see `CONVENTIONS.md`. Do not add labels for older
releases. A cherry-pick that does not apply cleanly is labeled
`need to pick manually …` and has to be backported by hand. Once the checks of
a cherry-pick to a release branch pass, the Auto Merge workflow approves it and
turns on auto merge. A cherry-pick whose conflict Claude resolved still needs a
human review. A cherry-pick to `main` is merged by hand.

A change made only on a release branch is lost when the next release branch is
cut from `main`. The Forward-Port to Main workflow therefore labels a pull
request to a release branch with `target/main`, and the bot cherry-picks it to
`main` after it is merged. Cherry-picks, version updates and `chore` pull
requests don't get the label. Remove it when the change applies only to that
release. Most of these pull requests come from the "Edit this page" link of the
published documentation, which opens them against the branch that the page was
built from. The workflow runs only on release branches that have its file, which
excludes `v24`.

## Checks on a Pull Request

Every pull request runs these workflows, except Format Check, which only runs for pull requests to `main`. Run the local equivalent before opening
one.

| Workflow            | What it checks                                                                 | Run locally                                   |
| ------------------- | ------------------------------------------------------------------------------ | --------------------------------------------- |
| lint (Vale)         | Writing style of `articles/`, reported as review annotations.                 | `vale articles/path/to/page.adoc`             |
| Maven Compile       | The Java examples compile and their tests under `src/test` pass.             | `mvn test`                                    |
| Format Check        | The Java examples are formatted with the Vaadin Java conventions.             | `mvn spotless:apply`                          |
| Check Redirects     | A moved or removed page leaves a redirect behind, and every redirect resolves. | `npm run check-redirects`                     |
| Check Versions      | `articles/_vaadin-version.adoc` matches `pom.xml`; fixed automatically on the PR branch. | `npm run sync-versions -- --fix`    |
| Check Feature Flags | Every feature flag in Flow and Flow Components is documented, and no stale ones are. | `node scripts/check-feature-flags.js`  |
| Test                | The tests of the scripts under `scripts/`.                                    | `npm test`                                    |
| Preview Deploy      | Deploys a preview of the site and comments its URL on the pull request.       | `npm run dspublisher:start`                   |

Frontend examples are linted with ESLint (`npm run lint`) and formatted with
Prettier (`.prettierrc`).

## Automated Review

The Code Review workflow reviews a pull request with Claude. It posts the
findings as one review by `vaadin-review-bot`. A review of pages and examples
checks accuracy against the product source, clarity, examples, placement, and
the conventions.

The review runs when a pull request to `main` opens or becomes ready for
review. Drafts, cherry-picks, version updates, and `chore` pull requests get no
automatic review. To request a review, use one of these:

- Comment `/code-review` on the pull request. This works for a pull request to
  any branch.
- Request a review from `vaadin-review-bot`. This works only when the target
  branch has the Code Review workflow, as `main` does. The release branches
  don't have it.

Only users with write access can start a review. The one exception is the
`totally-not-ai[bot]` app, which can request a review from `vaadin-review-bot`:
an app is not a repository collaborator, so the permission check would always
reject it. A pull request from a fork gets no review. The findings are
suggestions. The author decides which of them to address.

## Previewing

`npm run dspublisher:start` serves the site with live reload on
`http://localhost:8000`; it needs a commercial Vaadin subscription. GitHub's own AsciiDoc rendering does not show the
publisher's extensions, so check anything beyond plain text — rendered examples,
tabs, badges, admonitions — in the local preview or the pull request preview.
