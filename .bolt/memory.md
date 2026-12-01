# Project memory

## Product intent & audience

- Static, self-contained single-file website with embedded content.
- Deployed via npm-based build pipeline (Node.js ecosystem).

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Not yet established. Site content is embedded within a single file; structure and styling are self-contained rather than modular.

## Decisions, constraints & rationale

- Build config outputs the app **as-is** — no renaming, rewriting, or transformation of output files.
- Helper script filename must be preserved exactly; renaming breaks the site.
- Helper script lives in a folder that is copied into the final build untouched.
- Build produces two files: the single-file site plus its helper script.
- `package.json` was recreated after a deployment failure (ENOENT) caused by its absence.

## Open questions & assumptions

- Exact helper script filename and folder path not yet confirmed in context.
- Deployment platform specifics (hosting target, build command conventions) not yet known.
- No package dependencies beyond the build tooling are visible; assumed minimal.