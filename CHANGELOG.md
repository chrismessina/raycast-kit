# Changelog

## 0.2.0

**Added `formatBytes` and `formatSpeed`** (`@chrismessina/raycast-kit/bytes`).

A fleet scan found byte-size formatting hand-written seven times across four
extensions, and the copies disagreed: base 1024 in five of them and base 1000 in one,
with `toFixed(2)`, `toFixed(1)` and `parseFloat`-trimmed variants — so the same byte
count rendered differently depending on which extension you were looking at.

The default is the developer-tooling convention (base 1024, one decimal from KB up,
whole bytes below), chosen because Raycast's audience skews technical. `base: 1000` is
available for numbers displayed next to something the user can also read in Finder,
which reports decimal.

Also guards the inputs that broke the hand-rolled copies: `0`, negatives, `NaN` and
`Infinity` return `"0 B"` instead of `"NaN undefined"`, and the unit ladder clamps at
`PB` rather than running off its own array.

No breaking changes. Nothing was removed or renamed.

## 0.1.4

Support `@raycast/api` v2.

## 0.1.3 and earlier

`showError` / `failToast` / `getErrorMessage` / `isAbortError` / `redactSecrets`,
`countOf` / `plural`, `buildClipboardText`.
