# ERP Engineering Journal: editorial roadmap

Proposed chronology, not a publishing schedule. Based on 495 reviewed commits from 2024-11-19 to 2026-08-26. Dates denote development windows, not publication dates. Overlapping features are intentional. Preserve all previously stated quantitative claims unless the author approves a change.

## Chapter 1: Foundations / شکل‌گیری زیرساخت اولیه

| Episode | Development window | Subject | Commit anchors | Editorial question |
|---|---|---|---|---|
| 1 | Nov 2024 | Starting from Scratch | `33b7fb6f` | How did the initial layout establish shared structure? |
| 2 | Nov 2024 | The First Data Table | `29f27198` | Why extract the first list into a generic component? |
| 3 | Jan–Mar 2025 | Navigation Becomes Data-Driven | `b272ad59` | How did menu data become navigation hierarchy? |
| 4 | Feb–Apr 2025 | The First Real CRUD Page | `c427a9c4`, `345dc10f` | What did the first complete CRUD flow require? |
| 5 | Feb–May 2025 | Building Reusable Form Controls | `09dfe2b1`, `1533ad97` | Which form behavior belongs in shared controls? |
| 6 | Mar–Jun 2025 | Designing an ERP Design System | `6b63dead`, `1d0a8ba6` | How did theme tokens and RTL affect reuse? |
| 7 | Apr–Jul 2025 | When a Simple Table Wasn't Enough | `f2ebbba3`, `420045c8`, `c23efa17` | How did filters, typed actions and selection reshape the table? |
| 8 | Jun 2025 | Connecting Departments and Stock | `c7e9cd0b`, `c28f3e6a` | How did related records test shared CRUD patterns? |

## Chapter 2: Growing beyond simple pages / عبور از صفحات ساده

| Episode | Development window | Subject | Commit anchors | Editorial question |
|---|---|---|---|---|
| 9 | Jun–Aug 2025 | Authentication and Protected Routes | `243d3270`, `24c382ed` | How did authentication become an application-level concern? |
| 10 | Jul 2025 | Files Belong to Business Records | `23037492`, `84b7a0aa` | Why scope files by menu and record? |
| 11 | Jul–Aug 2025 | From Users to Permissions | `59c68aa3`, `230c37e5`, `31cfa8da` | What belongs to UI permission checks versus server authorization? |
| 12 | Aug 2025 | Organizing Server State | `4c878972`, `08611558`, `ed1acffb` | Why separate list, lookup, and mutation contracts? |
| 13 | Aug 2025 | When the Data Got Too Big | `641dc722`, `27ea56c6` | When does server-side processing replace client filtering? |
| 14 | Aug 2025 | Trying and Rejecting TanStack Table | `68e130a7`, `984913e4` | What did the library experiment reveal about project fit? |
| 15 | Aug 2025 | Who Owns the Table State? | `dec1f142`, `34a37e56` | Why move table state away from URL parameters? |
| 16 | Aug 2025 | Escaping Nested Modals | `3bb70ebb` | When does a child resource need a route? |
| 17 | Aug 2025 | Building a Multi-Tab Workspace | `37172be4` | How can routes identify retained workspaces? |
| 18 | Aug–Sep 2025 | From Components to Features | `5a6850a0`, `77057b06` | Which code belongs to domains versus shared features? |
| 19 | Sep 2025 | One Store per Table | `bf0b4a8c`, `b7084a40`, `1c6dee92` | Why did singleton state fail and how were stores isolated? |

## Chapter 3: Business complexity / پیچیده شدن منطق تجاری

| Episode | Development window | Subject | Commit anchors | Editorial question |
|---|---|---|---|---|
| 20 | Sep 2025 | Modeling Projects and Products | `35f7e1fa`, `ee4375fc` | How did typed project contracts shape the UI? |
| 21 | Sep 2025 | Connecting Documents to Projects | `07abec88`, `c2420c1f` | How did document categories and ZIP flows evolve? |
| 22 | Sep–Oct 2025 | Stop Rewriting the Same Hooks | `20f85d91`, `f7ec1042` | What can service and hook factories centralize? |
| 23 | Sep–Oct 2025 | From Forms to Entity Definitions | `5ae0fc23`, `3a118c54`, `f7ec1042` | How did data and form orchestration become generic? |
| 24 | Oct 2025 | Building an Approval Inbox | `ded383bf`, `638f0ca6`, `e288590d` | Why did pending work need a task-oriented interface? |
| 25 | Oct 2025 | Engineering Starts Where Sales Ends | `a4522400`, `8ce38e54` | What does final approval hand off to engineering? |
| 26 | Oct–Nov 2025 | Why Engineering Data Needs Versions | `a7541911`, `f3c4aa48` | Why preserve a completed definition instead of editing in place? |
| 27 | Oct–Dec 2025 | Preserving the Identity of a Part | `f7ec1042`, `014fb21e` | How do revision and positional identity interact? |
| 28 | Oct 2025–Feb 2026 | Building the Pump Catalog | `4daf772c`, `63b29959` | What reusable patterns did catalog administration exercise? |
| 29 | Dec 2025 | One Reporting Pipeline | `bcf3223e`, `14379558`, `0342abea` | How can report generation be shared without owning domain templates? |
| 30 | Dec 2025–Jan 2026 | Current Data Is Not Historical Data | `6dcae112`, `8acc423f` | Why distinguish valid part lists from change reports? |

## Chapter 4: Architectural maturity / بلوغ معماری

| Episode | Development window | Subject | Commit anchors | Editorial question |
|---|---|---|---|---|
| 31 | Jan 2026 | Modeling Manufacturing Technology | `12e4760d` | How do steps and tools fit nested administration? |
| 32 | Jan 2026 | The First PageShell | `3f7e8893` | Why was component reuse insufficient? |
| 33 | Feb 2026 | Making PageShell Extensible | `5620b416` | How did optional capabilities shape the shell boundary? |
| 34 | Feb 2026 onward | 57 Pages, One Shell | `d5c5a46d` | What made typed page definitions viable? Preserve 60% code reduction and 57/80 adoption. |
| 35 | Feb 2026 | Read-Only Is Not Non-Editable | `808f696b`, `b4d4d3a9` | How should independent action policies compose? |
| 36 | Feb 2026 | Selecting Tools Inside a Generic Page | `de0735e8`, `5cc9b254` | How can scoped selection be implemented as an adapter? |
| 37 | Feb 2026 | Persisting Preferences, Not Actions | `94201cf7` | Why must selected rows stay transient? |
| 38 | Apr 2026 | Migrating an Existing ERP | `efb81305`, `54c1a68f`, `14ee26bf` | How did real consumers validate the shared contract? |
| 39 | Apr 2026 | Documenting the Architecture | `875b90da` | What should a guide teach about shared contracts? |

## Chapter 5: Production planning / ورود به برنامه‌ریزی تولید

| Episode | Development window | Subject | Commit anchors | Editorial question |
|---|---|---|---|---|
| 40 | Apr–Jun 2026 | Forms That Understand Dependencies | `ed910de2`, `e5faebc7` | How do dependent options and defaults remain declarative? |
| 41 | May–Jul 2026 | Building the Main Jobcard Module | `2f9ea861`, `2f402092`, `a9577336` | How do engineering references and workflows enter jobcards? |
| 42 | Jun–Jul 2026 | Validation Beyond Required Fields | `1077dab7`, `b35a6566`, `66e9a37f` | How did quantity constraints evolve? |
| 43 | Jul 2026 | When Filters Have Business Meaning | `c2d03005` | How do server presets express workflow context? |
| 44 | Jul 2026 | Connecting Jobcards to Reports and Documents | `1671f0cc`, `89e4167a`, `c2e5d40b` | How did shared adapters support planning? |
| 45 | Aug 2026 | Inventory Control and Quantity Planning | `8d732c4e`, `d535a7f1`, `bb65b170` | How do nested quantity pages reuse the shell? |
| 46 | Aug 2026 | Giving Management a Different View | `c1e52fc4` | What does a management-facing view need beyond CRUD? |
| 47 | Aug 2026 | Tables Become Editable | `6b3fc355` | How do live editing, bulk save and cancel differ from list state? |
| 48 | Aug 2026 | Scheduling Machines and Workshops | `6b3fc355` | How did machine scheduling exercise the editable table? |

## Workflow

1. Read the accepted Feature Records and relevant commit excerpts. Expand the anchors before drafting.
2. Write a brief with context, problem, attempts, decision, implementation, outcomes, caveats, prior/next episode, and questions for Mahdi.
3. Store drafts under docs/erp-journal/drafts, outside public routes and article registration.
4. Mahdi rewrites or approves the draft in his own voice before publication. Do not infer emotions, conversations, or motives from Git.
5. Preserve existing public URLs and dates until their replacements are approved. Do not silently remove numerical claims; distinguish measurements from estimates.

## Existing articles to split and rewrite

- Shared data table: episodes 2, 7, 13, 14, 15, 19, 37, 43, 47.
- Routed workspaces: episodes 16, 17, 19.
- Versioned engineering: episodes 25, 26, 27, 30.
- Page architecture: episodes 22, 23, 32–39, 40.

## Later evidence required

- Dedicated editable-table PageShell: user described the milestone; reviewed commit history does not yet establish its implementation.
- AI agent skills: expand when reviewed evidence and author context are available.
