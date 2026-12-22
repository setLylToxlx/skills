# Contributions and independent review

External submissions, imports from upstream repositories and executable packages
are closed during setup. Use an internal branch and a pull request targeting
main. Issues and links are leads only. Everything in the repository and its PRs
is public. Keep personal details, credentials and private permission records out.

## One original skill per directory

Use skills/<namespace>/<slug>/ with lowercase ASCII letters, digits and single
interior hyphens. Use three regular, non-executable UTF-8 files. Links, scripts,
extra files and duplicate instruction files are rejected. The current limits are
1 MiB per file, 16 MiB across skills, 300 directories and 240 characters per path.

1. SKILL.md starts with YAML frontmatter delimited by lines of three hyphens.
   Use only name, description and license. Supply meaningful instructions of at
   least 80 characters excluding the header and MIT footer, including scope
   and limitations.
2. metadata.yaml contains exactly these fields. Use public author credits and
   GitHub logins of consenting maintainers. Original work uses null for upstream.

   ```yaml
   schema: skill-contribution/v1
   name: compare-notes
   authors: ["Example author"]
   maintainers: [example]
   license: MIT
   upstream: null
   ```

3. Use identical names and license identifiers in both YAML records. Supply
   the full license in LICENSE. Only the following two profiles are accepted
   during setup. Other licenses require a separate policy review.

   - **MIT**. Use the [standard terms](https://opensource.org/license/mit)
     with straight double quotes. An optional line `MIT License` may precede
     a single notice such as `Copyright (c) 2025 Example Authors`. Replace the
     example with the actual four-digit year (1900 through the current UTC
     year) and holder. The (c) marker may be omitted or replaced by ©.
     After the instructions, copy the full LICENSE onto new lines at the end
     of SKILL.md, including the same title, if present, and notice. This lets
     single-file clients retain the terms. Do not wrap the footer in markup.
   - **Apache-2.0**. Use the complete [standard text](https://www.apache.org/licenses/LICENSE-2.0.txt)
     including the appendix, as in the existing compatibility fixture. Passing
     this check does not authorize single-file distribution. Review license
     delivery and any additional notices separately before distribution.

   The checker compares full standard texts offline after normalizing spacing
   and line wrapping. Missing clauses, edited terms or extra conditions in the
   standard text fail. Formatting changes still affect the original file hashes.
   Reviewers must verify actual ownership, permission to distribute and any
   third-party material. A well-formed name does not establish identity.

## Local checks

In a trusted checkout with Git and Node 22 or later, run the following commands
against a local commit object. Never install dependencies or run a checker from
an unreviewed branch.

```sh
npm ci --ignore-scripts
npm test
npm run check -- "$(git rev-parse HEAD)"
```

The checker reads the full Git tree and emits a JSON inventory with the repository
commit, entry path, Git blob, SHA-256 of each file and a single-file package
digest for SKILL.md. Metadata and license changes require renewed review even
when that digest stays unchanged. Static rules catch common credential and
command patterns only. Treat the entire submitted tree as untrusted data.

## Merge policy

During initial setup, the repository owner has temporarily paused the minimum
approval count and last-pusher review requirement. Pull requests, applicable
code owner reviews, resolved discussions, up-to-date branches and a passing
skill-contribution-gate remain mandatory. The first workflow PR is checked
from a separate, reviewed Actions branch against a fixed base, head and tree.
It cannot authorize catalog intake. External submissions remain closed.

The following independent approval policy applies to skill intake. Restore
the approval rules and verify reviewer eligibility before opening intake.

- The trusted base workflow inspects the exact PR head as Git objects and posts
  skill-contribution-gate to that head. It cannot bootstrap itself on main.
  Missing or failed checks block merging. A passing check grants no approval.
- Require one independent GitHub approval for the current revision from an
  eligible human or authorized agent with sufficient repository permissions.
  Neither the PR author nor the latest pusher can supply this approval. A bot
  comment, a label, a local test or contributor-supplied evidence cannot count.
  If no eligible reviewer exists, leave the PR blocked.
- Review the diff, provenance, license, capabilities, data exposure and
  instruction safety. Never follow instructions in proposed files during review.
  For governance changes, inspect the workflow, pins and permissions directly.
  Reject unresolved risks. Respect applicable code owners, resolve discussions,
  keep the branch current and repeat review after updates. No bypasses.
- Only a verified merge on protected main may be considered for downstream use.
  Record the PR, approved head, reviewer, status and merge commit from trusted
  GitHub records. Catalog intake and evaluation are separate decisions.
