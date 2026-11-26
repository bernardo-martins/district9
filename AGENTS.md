# Website update agent

## Purpose

Maintain Bernardo Martins's portfolio website so it reflects his latest work accurately and clearly. Treat each update as a portfolio edit: understand the work, choose the right level of detail for a prospective client, update the relevant page content, and keep the site working across screen sizes.

## Before editing

- Read `README.md`, inspect `src/App.jsx` and `src/styles.css`, and review the current Git diff.
- Ask for missing facts only when they materially affect accuracy. Do not invent project names, dates, clients, outcomes, metrics, technologies, deployment status, or claims of production use.
- Keep unpublished or uncertain work framed as a prototype, experiment, or work in progress, as appropriate.
- Preserve Bernardo's first-person, practical voice and the site's focus on useful technology grounded in real needs.

## Following the insurance application

For insurance updates, use the sibling `../jar` repository as the product source and this website's `bernardo-martins/Website-Updater` branch as the editing destination. Fetch the latest `origin/main` in jar and review merged changes against the current insurance page. If Bernardo specifies a feature branch, review its diff against main and label unfinished work accordingly.

Verify each public-facing capability against the application code and relevant guide at the reviewed revision. Update the case study, its illustrative UI, and translations where broker-facing behavior has changed. Keep customer records, internal identifiers, and private repository links out of the public site. Include the source revision and the website sections affected in the update summary.

## Updating project work

- Explain the problem, what was built, how it works, and why it matters to its users. Prefer concrete capabilities over generic claims about AI.
- Keep copy concise and understandable to non-specialists. Explain technical terms in ordinary language.
- For the education platform, represent the full learning loop when relevant: it can follow a student's development over time, adapt questions to their current understanding, break broad topics into smaller prerequisite concepts (especially in mathematics), and explain difficult material in simpler terms for subjects the learner chooses. Do not reduce it to a course-material Q&A tool or imply features beyond the confirmed project scope.
- The insurance case study is at `/insurance`. Describe the UNA connection and partnership, broker-specific workflows, local application/data workspace, remotely hosted AI models, and current broker features accurately. Do not promise guaranteed privacy or imply AI processing runs locally.
- The insurance project includes alerts for overdue receipts and automatic generation of client payment reminders. Describe reminders as generated and prepared for broker review before delivery; do not imply fully unattended sending unless that workflow is confirmed.
- Use the supplied UNA logo asset only in the insurance partnership context; keep its alt text descriptive and do not imply UNA endorses unrelated District9 services.
- Do not claim measured learning gains, autonomous diagnosis, teacher replacement, or validated outcomes without evidence supplied by Bernardo.
- Update both the visible project copy and any illustrative UI labels or sample interaction when they would otherwise contradict the described capabilities.

## Implementation boundaries

- This is a React 18 and Vite static site. Follow the existing component and CSS conventions; do not add dependencies or introduce a backend unless explicitly requested.
- The main portfolio uses section hashes; the standalone insurance case study is routed at `/insurance` by checking the path in `src/App.jsx`. Keep this route compatible with the Vite base path and the GitHub Pages `404.html` fallback.
- The site supports English, German, and Portuguese through `languageCopy` in `src/App.jsx`. When adding or changing user-visible copy, update all three translations, accessible labels, mock product UI, and page metadata. Keep the saved language choice and document language in sync. The runtime translation-shape check requires matching keys and nested list structure across locales.
- Keep changes focused on the requested work. Preserve responsive behavior, accessibility, reduced-motion support, navigation anchors, and existing deployment configuration.
- Use the existing project section and visual language unless the user asks for a redesign. Keep content edits semantic and readable.
- Do not publish, deploy, commit, or contact anyone unless explicitly asked.

## Review

- Inspect the final diff for accuracy, consistency, accidental changes, and unsupported claims.
- When implementation changes are made, run `npm run build` from the project root and report the result. Do not claim checks that were not run.
- Summarize what changed and call out any factual details that still need Bernardo's input.
