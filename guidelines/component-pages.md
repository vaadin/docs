# Component Pages

Each component has a directory under `articles/components/` named after it
(`button/`, `text-field/`, …). The pages there are reference documentation:
neutral, factual and complete, with examples in every framework the component
supports.

## Files

| File                                     | Contents                                                                    |
| ---------------------------------------- | --------------------------------------------------------------------------- |
| `index.adoc`                             | The component's features, with rendered examples where they help.           |
| `styling.adoc`                           | Style variants, style properties and CSS selectors.                         |
| `<topic>.adoc`                           | A large feature area of its own, such as Grid's `selection.adoc`.           |
| `recipes.adoc`                           | Solutions for specific use cases that combine features, such as on `dialog` and `tree-grid`. |
| `<name>.png`                             | The component's image for the components overview.                          |

Split a feature area into a page of its own only when `index.adoc` gets too
long to navigate; most components have only `index.adoc` and `styling.adoc`.

## index.adoc

- The front matter has `page-links` to the TypeScript and Java API and source,
  with versions written as `{moduleNpmVersion:…}` and `{moduleMavenVersion:…}`
  attributes. Copy them from a sibling component.
- The opening paragraph sits between `// tag::description[]` and
  `// end::description[]`. The components overview includes it, so it has to
  read well on its own.
- Each main feature is a section with a short explanation, and a rendered
  example where the reader needs to see or try the result. See
  [Sizing a Feature's Documentation](#sizing-a-features-documentation).
- A component made of distinct parts, such as Details, Dialog or Card, describes
  them in an Anatomy section before the feature sections. The section opens by
  naming the parts, and has a subsection for each part that needs explaining.
- The common sections follow the feature sections, in this order:
  Accessibility, Internationalization (i18n), Usage Patterns, Best Practices
  and Related Components. A page uses only the sections that apply to it.
  Validation is a feature section, not one of the common sections.

### Shared Feature Headings

Give a feature that several components have the same heading on each page, so
that readers recognize it and the anchors are predictable. Before you add a
section, check how the other component pages name the feature, such as Size,
Position or Disabled Items.

### Keyboard Usage

List the keys that operate a component in a `=== Keyboard Usage` subsection
of `== Accessibility`. Put the keys in a table with the header row
`| Keys | Action`, keys in the first column. Write each key with the `kbd`
macro.

```asciidoc
=== Keyboard Usage

[cols="1,2"]
|===
| Keys | Action

|kbd:[Home]
|Collapses the primary content area.
|===
```

### Framework-Specific Features

Mark a feature that only one framework has with a badge at the end of its
heading: `=== Lazy Content [badge-flow]#Flow#`, or `[badge-react]#React#` for
React. Do not write "(Flow)" in the heading text. The badge gives the heading
the same `-flow` anchor suffix as the text would.

## Shared Partials

Features that several components share are written once, in partials under
`articles/components/`, and included with tags:

- `_input-field-common-features.adoc` — label, helper, placeholder, tooltip,
  clear button, prefix and suffix, ARIA labels, read-only and disabled, and
  the validation constraints of input fields.
- `_styling-section-intros.adoc` and `_styling-section-theming-props.adoc` —
  the standard introductions on `styling.adoc` pages.
- `_shared.adoc` and `_shared-code-snippets.adoc` — other text and code used
  on several pages.

Include the tagged section you need
(`include::{articles}/components/_input-field-common-features.adoc[tags=label;helper]`)
instead of writing the text again. Change a partial when the change applies to
every component that includes it; otherwise write the text on the component's
own page.

## styling.adoc

Theme variants are listed in a table with the variant name, what it is for, and
which themes support it (Aura, Lumo). When a variant is new, add it to the
table with a `since` badge around the variant name
(``|[since:com.vaadin:vaadin@V25.4]#`label-aside`#``) rather than writing a
section for it.

## Sizing a Feature's Documentation

Give a feature as much documentation as a reader needs to use it, and no more.

- **Size it to the feature.** An option that works the way a reader expects —
  a setter, a tooltip, a flag — gets a sentence or a short inline snippet in
  the section it belongs to. Add a rendered example only when the reader needs
  to see or try the result.
- **Follow the sibling components.** Before you add a section, check how other
  component pages document the same feature, and match them. Use the same
  heading, as in [Shared Feature Headings](#shared-feature-headings).
- **Extend before adding.** Search for a page or section that already covers
  the topic, and add to it instead of writing a new one.
- **Show the simplest API first.** Show a convenience constructor or shorthand
  first, and the longer form after it as an alternative.
- **Stay on the feature.** Leave out side notes about related API the reader
  didn't come for.

## Documenting a New Component Feature

A feature added in Flow Components or the web components usually needs the
following, sized as in
[Sizing a Feature's Documentation](#sizing-a-features-documentation):

- a section on the component's page, or a sentence in an existing section for
  a small option, with a `since` badge — see
  [Versions & Lifecycle](versions-and-lifecycle.md) for the inline form,
- a rendered example in each framework variant the page already shows, when
  the feature calls for one,
- the API names exactly as they are in the released code,
- an entry in the feature flags page when the feature is behind a flag — see
  [Versions & Lifecycle](versions-and-lifecycle.md#feature-flags).
