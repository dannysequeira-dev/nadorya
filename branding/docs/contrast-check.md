# Contrast check

Computed from WCAG relative luminance; text combinations below meet 4.5:1. This is a token-level check, not an audit of a finished UI.

| Theme | Foreground | Background | Ratio |
|---|---|---|---:|
| light | text | background | 17.12:1 |
| light | text | surface | 18.16:1 |
| light | text-muted | surface | 5.34:1 |
| light | primary | surface | 5.43:1 |
| light | on-primary | primary | 5.43:1 |
| light | accent-text | surface | 5.35:1 |
| light | success | surface | 5.35:1 |
| light | warning | surface | 5.59:1 |
| light | danger | surface | 6.48:1 |
| light | info | surface | 5.91:1 |
| dark | text | background | 17.12:1 |
| dark | text | surface | 15.22:1 |
| dark | text-muted | surface | 7.37:1 |
| dark | primary | surface | 6.78:1 |
| dark | on-primary | primary | 7.63:1 |
| dark | accent-text | surface | 9.18:1 |
| dark | success | surface | 9.18:1 |
| dark | warning | surface | 10.22:1 |
| dark | danger | surface | 6.99:1 |
| dark | info | surface | 7.83:1 |

Use `accent-text`, not the decorative teal accent, for small text. Pair status colors with labels/icons.
