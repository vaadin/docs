# Component Pages

Each component has a directory under `articles/components/` named after it
(`button/`, `text-field/`, …). The pages there are reference documentation:
neutral, factual and complete, with examples in every framework the component
supports.

## Files

| File                                     | Contents                                                                    |
| ---------------------------------------- | --------------------------------------------------------------------------- |
| `index.adoc`                             | The component's features, with a rendered example for each.                 |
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
- Each feature is a section with a short explanation and a rendered example.
- The sections follow the page template below.

## Page Template

Every component page has the same sections in the same order, so that readers
know where to look on any page. Leave out a section that doesn't apply, but
don't rename it or move it. The sections marked _always_ are on every page.

| Section                                                | Contents                                                                                                                                   |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| _Introduction_ (always)                                | The `description` paragraph and a basic example, under the page title without a heading of its own.                                      |
| `== When to Use` (always)                              | When to choose the component. Point to Related Components for the alternatives instead of listing them here.                        |
| `== Anatomy`                                           | The parts and slots of the component. Leave it out for components with only one part, such as Button.                                    |
| `== Basic Features`                                    | Input fields only: the shared basic features from `_input-field-common-features.adoc`.                                                    |
| `== Content & Presentation`                            | Features that change what the component shows: icons, custom items, rendering, position and size.                                         |
| `== Behavior`                                          | Features that change how the component reacts: opening, closing, selection, scrolling, server round trips.                               |
| `== States`                                            | Disabled, read-only and other states.                                                                                                      |
| `== Data`                                              | Features about the items or the value: data providers, lazy loading, sorting, filtering.                                                  |
| `== Validation`                                        | Input fields only: the constraints, using the shared partial. It is a feature section, after the feature groups.                       |
| `== Accessibility` (always)                            | Keyboard interaction, focus, ARIA roles and accessible names. When the component needs nothing from the developer, say what it handles. |
| `== Internationalization (i18n)`                       | The texts the component shows or announces, and how to translate them.                                                                    |
| `== Usage Patterns`                                    | Common ways to use the component, possibly with other components. Link to the component's `recipes.adoc` here, when it has one.        |
| `== Best Practices`                                    | Design guidance only: what to do and what to avoid.                                                                                        |
| `== Related Components` (always)                       | A table of other components and when to use them instead.                                                                                 |

Not every page follows the template yet. When you add a section to such a
page, put it where it fits the page's current structure, and restructure the
page in a pull request of its own.

Styling is on the `styling.adoc` page, and the API is linked from the
`page-links` front matter.

The four feature groups are Content & Presentation, Behavior, States and Data.
They are level-2 headings in this order. Each feature is a level-3 section under
one of them. Use only the groups that the component has features for.
Shift the headings of a partial included under a group with
`leveloffset=+1`:

```asciidoc
== States

include::{articles}/components/_input-field-common-features.adoc[tag=readonly-and-disabled,leveloffset=+1]
```

Mark a feature that only one framework has with a badge after its heading,
such as `[badge-flow]#Flow#`, and put it in the group it belongs to. Don't
collect such features in a section of their own, and don't write the framework
into the heading text.

Moving a section into a group keeps its anchor, because the anchor is derived
from the heading text. When you rename a heading, update the cross references
to its anchor, and keep the old anchor when something outside the
documentation links to it (see
[Information Architecture](information-architecture.md#moving-content-between-sections)). The text of a badge becomes part of the derived anchor, so give a
heading with a badge an explicit ID, such as `[#download-on-click]`.

A new component page starts from this skeleton:

```asciidoc
= Component Name

// tag::description[]
One-sentence description of the component.
// end::description[]

[.example,themes="lumo,aura"]
--
(basic example)
--


== When to Use

== Content & Presentation

=== Feature

== Behavior

== States

== Data

== Accessibility

== Usage Patterns

== Best Practices

== Related Components

[cols="1,2"]
|===
|Component |Usage Recommendation

|<<../other-component#,Other Component>>
|When to use it instead.
|===
```

### Shared Feature Headings

Give a feature that several components have the same heading on each page, so
that readers recognize it and the anchors are predictable. Before you add a
section, check how the other component pages name the feature, such as Size,
Position or Disabled Items.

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

## Documenting a New Component Feature

A feature added in Flow Components or the web components usually needs:

- a section on the component's page, with a `since` badge,
- a rendered example in each framework variant the page already shows,
- the API names exactly as they are in the released code,
- an entry in the feature flags page when the feature is behind a flag — see
  [Versions & Lifecycle](versions-and-lifecycle.md#feature-flags).
