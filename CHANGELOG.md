# Changelog

## 0.3.0

- **Copy Error now has a shortcut**, ⌘⇧C (`Keyboard.Shortcut.Common.Copy`), on both
  `showError` and `failToast`. A host older than `@raycast/api` 1.56.0 has no `Common`
  shortcuts; there the action simply has none, rather than the toast throwing.
- **Added `onErrorToast(options)`**, an `onError` for `usePromise` / `useCachedPromise` /
  `useFetch`. Their `failureToastOptions` can't see the error, and their default toast
  offers Copy Logs or Report Error, not Copy Error. Silent in a background launch.
- **The clipboard includes the error's `cause` chain** (`Caused by: …`, up to five deep,
  redacted, cycle-safe). Throw a short message with the raw server or protocol text as
  `cause`, and the toast stays one line while the bug report keeps the detail.

No breaking changes. Nothing was removed or renamed.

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
