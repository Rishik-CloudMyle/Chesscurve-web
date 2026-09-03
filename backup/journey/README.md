# Journey section — parked backup

Removed from the live page on 2026-09-03: the "Journey path" scroll section is
not part of the current Figma ("Pre-Register v2", node 5317:4431). Kept here
intact because we'll be re-adding it soon.

`backup/` is excluded from `tsconfig.json`, so nothing in here is compiled or
bundled while it's parked.

## Files (paths are relative to repo root)

| Backup path | Restore to |
|---|---|
| `components/sections/Journey.tsx` | `components/sections/Journey.tsx` |
| `components/journey/JourneyWalker.tsx` | `components/journey/JourneyWalker.tsx` |
| `lib/journeyAudio.ts` | `lib/journeyAudio.ts` |
| `lib/journeyMilestones.ts` | `lib/journeyMilestones.ts` |
| `lib/journeyPath.ts` | `lib/journeyPath.ts` |
| `lib/journeyRoadCurve.ts` | `lib/journeyRoadCurve.ts` |
| `assets/journey/` | `public/assets/journey/` |

## To restore

```sh
git mv backup/journey/components/sections/Journey.tsx    components/sections/Journey.tsx
git mv backup/journey/components/journey/JourneyWalker.tsx components/journey/JourneyWalker.tsx
git mv backup/journey/lib/journeyAudio.ts       lib/journeyAudio.ts
git mv backup/journey/lib/journeyMilestones.ts  lib/journeyMilestones.ts
git mv backup/journey/lib/journeyPath.ts        lib/journeyPath.ts
git mv backup/journey/lib/journeyRoadCurve.ts   lib/journeyRoadCurve.ts
git mv backup/journey/assets/journey            public/assets/journey
```

Then in `app/page.tsx` re-add `import Journey from "@/components/sections/Journey";`
and place `<Journey />` (with its surrounding `<SectionSpacer />`) back between
`<WhyPreRegister />` and `<Programs />`.

Also re-add the nav link in `components/sections/Navbar.tsx`:
`{ label: "Journey", href: "#journey" }` (it sat between "Leaders" and "Program").
