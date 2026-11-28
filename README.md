# sandbox-test
A small public repository oacode's draft pull requests are tested on.

## Formatting

- `formatMoney(minorUnits)` — formats bigint minor units as currency with two decimals.
- `plural(count, noun)` — returns the count with its noun, singular for one.
- `formatBytes(bytes)` — formats a byte count in KB, MB, GB or TB; zero or negative gives `0 B`.
- `formatAgo(from, now?)` — describes how long ago a date was, in the largest whole unit.
- `formatTime(date)` — formats a time of day in the locale's style.
- `formatDuration(seconds)` — formats seconds as `1h 05m`, `3m 07s` or `42s`.
