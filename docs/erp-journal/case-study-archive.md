# Retired case-study source material

Editorial reference only. All seven former case studies are preserved below as source material, not registered articles. Metrics remain in Experiences and existing PageShell articles and draft 34. No new episode published.

```ts
export const caseStudies = [
  {
    "slug": "metadata-driven-page-architecture",
    "title": "Metadata-driven ERP page architecture",
    "summary": "Replacing repeated CRUD page wiring with typed, composable page definitions.",
    "tags": [
      "React",
      "TypeScript",
      "Architecture"
    ],
    "problem": "ERP administration pages repeatedly assembled entity hooks, tables, forms, modals and domain actions. Nested resources and read-only screens made copying that orchestration increasingly difficult to maintain.",
    "decision": "I introduced PageShell and typed page definitions rather than a single monolithic generic screen. Stable page metadata describes data sources, columns, forms and policies; optional feature adapters supply domain-specific actions.",
    "implementation": [
      "Preserved TypeScript inference through a typed page-definition helper.",
      "Composed client- and server-backed tables, entity forms, loading states and reusable modal actions.",
      "Added parent-aware nested routes and independent create, edit and read-only policies.",
      "Integrated reusable attachment, signature, report and selection adapters."
    ],
    "outcome": "The shared architecture is used by 57 of the ERP's 80 pages and reduced code size by 60% (owner-confirmed measurements). Adoption spans multiple ERP domains; this does not imply authorship of every consuming page.",
    "tradeoff": "A declarative shell works best when contracts remain explicit. Feature factories that execute hooks must retain stable ordering, and nested defaults need careful mapping.",
    "sources": [
      "metadata-driven-crud-page-shell",
      "reusable-modal-and-form-controls"
    ]
  },
  {
    "slug": "shared-data-table-system",
    "title": "Shared data-table infrastructure",
    "summary": "Custom typed tables for data-intensive client- and server-backed workflows.",
    "tags": [
      "React",
      "TypeScript",
      "TanStack Query"
    ],
    "problem": "ERP lists needed consistent filtering, sorting, pagination and domain actions, across both small local datasets and server-backed resources, with RTL and mobile support.",
    "decision": "I evaluated TanStack Table and retained the custom implementation because it fit the ERP requirements better. Client and server data processing remain distinct while sharing presentation and action conventions.",
    "implementation": [
      "Defined generic column and action contracts with nested relationship display.",
      "Implemented multi-condition filtering, sorting, pagination and per-table persisted state.",
      "Added selection and bulk actions, permission-aware controls and loading skeletons.",
      "Supported compact mobile cards and RTL navigation alongside desktop tables."
    ],
    "outcome": "The table became reusable infrastructure for ERP administration and engineering screens. No measured performance improvement is claimed.",
    "tradeoff": "Owning the table also means owning edge cases: selection identity, page resets, filter semantics and accessible interactions require explicit regression coverage.",
    "sources": [
      "shared-data-table-ui"
    ]
  },
  {
    "slug": "persistent-routed-workspaces",
    "title": "Persistent multi-tab workspaces",
    "summary": "Route-aware workspace navigation for concurrent ERP tasks.",
    "tags": [
      "React Router",
      "Zustand",
      "UX Architecture"
    ],
    "problem": "Complex ERP tasks often require switching between related records and child-resource pages. Repeated nested modals made navigation and context harder to manage.",
    "decision": "I used route paths as workspace identity and separated tab state from sidebar state. Temporary tabs support browsing, while pinned tabs retain active work.",
    "implementation": [
      "Built a persisted Zustand store with route-to-tab synchronization and deduplication.",
      "Added pinning, drag ordering, close actions and parent-aware titles.",
      "Connected table interaction to automatic pinning and coordinated table-state cleanup.",
      "Integrated nested resource routes with the shared application shell."
    ],
    "outcome": "Users can retain multiple routed workspaces and switch between them. The documented implementation also identifies cleanup and lifecycle edge cases; full per-tab page-state restoration is not claimed.",
    "tradeoff": "Browser history, session boundaries and persisted state must agree. Closing a tab is not simply removing a visual element.",
    "sources": [
      "multi-tab-workspace-navigation",
      "workflow-administration-ui"
    ]
  },
  {
    "slug": "workflow-driven-interfaces",
    "title": "Workflow-driven enterprise interfaces",
    "summary": "Connecting hierarchical workflow administration to an actionable request inbox.",
    "tags": [
      "React",
      "TypeScript",
      "Business Workflows"
    ],
    "problem": "Workflow step and transition management had grown into nested CRUD modals. Pending requests also needed a task-oriented interface rather than only a generic record list.",
    "decision": "I extended existing team-built workflow administration with parent-aware routed pages and built a separate request workspace around typed API contracts.",
    "implementation": [
      "Moved step and transition management into nested routes with parent breadcrumbs.",
      "Connected workflow resources to named workspace tabs and dependent lookups.",
      "Built the request inbox with grouped cards, search, list/grid views, comments and signature viewing.",
      "Integrated permission-aware decision controls and query refresh behavior."
    ],
    "outcome": "The frontend gained a dedicated workflow task workspace and scalable child-resource navigation. Ownership is limited to my integrations and authored interfaces, not the entire workflow engine.",
    "tradeoff": "UI permissions do not replace server authorization. Decision identifiers and state refresh must be validated against backend contracts.",
    "sources": [
      "workflow-administration-ui",
      "request-tracking-ui"
    ]
  },
  {
    "slug": "reusable-form-systems",
    "title": "Reusable form and modal systems",
    "summary": "Typed form controls and configurable entity forms across ERP domains.",
    "tags": [
      "React Hook Form",
      "TypeScript",
      "Component Design"
    ],
    "problem": "Repeated forms needed consistent validation, option loading, modal behavior and support for both edit and read-only contexts.",
    "decision": "I separated generic controls from domain-specific data and used typed adapters and form configuration instead of embedding business rules in the shared controls.",
    "implementation": [
      "Built reusable modal and typed input primitives with validation feedback.",
      "Generalized searchable API-backed selects, value synchronization and multiple selection.",
      "Integrated React Hook Form rules and metadata-driven field rendering.",
      "Added read-only and contextual layout options for shared modal consumers."
    ],
    "outcome": "Shared form controls support multiple ERP screens and integrate with PageShell. No quantitative improvement beyond the separately measured PageShell result is claimed.",
    "tradeoff": "Dependent options, identifier types and form submission semantics need explicit contracts. Generic controls should not silently acquire domain-specific behavior.",
    "sources": [
      "reusable-modal-and-form-controls",
      "metadata-driven-crud-page-shell"
    ]
  },
  {
    "slug": "contextual-files-and-reporting",
    "title": "Contextual file management and reporting",
    "summary": "Reusable document and report integrations tied to ERP records.",
    "tags": [
      "React",
      "TanStack Query",
      "ASP.NET Core"
    ],
    "problem": "Attachments and generated reports belong to different ERP records, but implementing separate upload and reporting flows in every page duplicates integration logic.",
    "decision": "I used record-scoped file groups and reusable frontend adapters, and introduced a shared report generation boundary that returns a viewer URL from domain-owned endpoints.",
    "implementation": [
      "Integrated contextual file upload, listing and download through menu/record relationships.",
      "Connected reusable attachment adapters to page-level configuration.",
      "Added typed report contracts, a shared generation service and a frontend mutation hook.",
      "Integrated drawing and tag-level part-list reporting with the existing viewer."
    ],
    "outcome": "The integrations provide shared document and reporting workflows. The existing report viewer predates my contribution; complete file authorization, retention and recovery are not claimed.",
    "tradeoff": "Document lifecycle and access control are server responsibilities. Report template selection should remain domain-controlled rather than accepting arbitrary paths from clients.",
    "sources": [
      "file-management-ui",
      "shared-report-generation"
    ]
  },
  {
    "slug": "data-driven-application-shell",
    "title": "Data-driven application shell",
    "summary": "A typed, responsive ERP navigation foundation built around API-driven menus.",
    "tags": [
      "React",
      "TypeScript",
      "RTL"
    ],
    "problem": "A growing ERP needed a consistent shell for hierarchical navigation, authenticated routes and responsive layouts.",
    "decision": "I consolidated navigation around a typed menu API and derived active navigation from the route, separating data loading, hierarchy construction and presentation.",
    "implementation": [
      "Established the React/TypeScript shell, shared HTTP client and query provider.",
      "Built an API-driven hierarchical sidebar with active route feedback.",
      "Added responsive navigation, loading skeletons and keyboard interaction metadata.",
      "Migrated styling to Tailwind CSS 4 and introduced typed local SVG icons."
    ],
    "outcome": "The shell provides common navigation and integration patterns for ERP screens. No complete accessibility audit or security certification is claimed.",
    "tradeoff": "Menu metadata, route identities and server permission contracts must remain aligned as modules evolve.",
    "sources": [
      "frontend-application-shell-foundation",
      "data-driven-sidebar-navigation"
    ]
  }
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

```
