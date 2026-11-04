# AGENTS.md

`@chrismessina/raycast-kit` — small helpers that make the House Style rules for Raycast
extensions the shortest path: `showError` / `failToast` (failure toasts that carry Copy Error),
`getErrorMessage`, `countOf` / `plural`, and `formatBytes` / `formatSpeed`. See `README.md` for
the API.

## Releasing: update House Style in the same session

The `raycast-extensions` plugin tells every extension when and how to adopt this package, and
it goes stale the moment a release adds a helper, a subpath, or a new minimum version. After a
non-prerelease publish, open these and bring every version number, import path, and audit
command in line with what just shipped:

- `/Users/messina/Developer/GitHub/chrismessina/raycast-extensions-skills/plugins/raycast-extensions/reference/house-style.md`
  — the *Prefer `@chrismessina/raycast-kit`* rule (its **Status** line, the mapping block, and
  the subpath table).
- `/Users/messina/Developer/GitHub/chrismessina/raycast-extensions-skills/plugins/raycast-extensions/reference/dep-gates.md`
  — the kit floor.
- `/Users/messina/Developer/GitHub/chrismessina/raycast-extensions-skills/plugins/raycast-extensions/skills/ship/SKILL.md`
  — the adoption report in the house-style audit step, which names the floor.

If nothing in them changes, say so in the release notes rather than skipping the check.
