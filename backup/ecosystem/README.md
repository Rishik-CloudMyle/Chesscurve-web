# Ecosystem section — parked backup

Removed from the live page on 2026-09-03: "More than classes. / A complete
chess ecosystem." — not part of the current Figma ("Pre-Register v2",
node 5317:4431). Kept intact for re-use.

`backup/` is excluded from `tsconfig.json`, so nothing in here is compiled
or bundled while parked.

## Files (paths relative to repo root)

| Backup path | Restore to |
|---|---|
| `components/sections/Ecosystem.tsx` | `components/sections/Ecosystem.tsx` |
| `components/AIChatMock.tsx` | `components/AIChatMock.tsx` |
| `components/ecosystem/*.tsx` (6 cards) | `components/ecosystem/` |
| `assets/ecosystem/` | `public/assets/ecosystem/` |

## To restore

```sh
git mv backup/ecosystem/components/sections/Ecosystem.tsx components/sections/Ecosystem.tsx
git mv backup/ecosystem/components/AIChatMock.tsx          components/AIChatMock.tsx
mkdir -p components/ecosystem
git mv backup/ecosystem/components/ecosystem/*.tsx         components/ecosystem/
git mv backup/ecosystem/assets/ecosystem                   public/assets/ecosystem
```

Then in `app/page.tsx` re-add `import Ecosystem from "@/components/sections/Ecosystem";`
and place `<Ecosystem />` (with a surrounding `<SectionSpacer />`) back between
`<ReserveForm />` and `<ComparisonTable />`.

Note: `CoachesCard.tsx` references `/assets/ecosystem/cards/coach-{arjun-mehta,nisha-verma,rohan-singh}.webp`
which move with the assets folder above.
