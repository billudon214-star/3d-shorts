# Checks — run with code, every frame, before every render
Reference implementation: `code/src/engine/check/` (check_logic.ts, check_framing.ts, gates.ts).

## Logic (hard gates)
- Person walking into / through another person, a car, a wall, a shelf, a table.
- Hand inside a shelf; hand not on the cart handle it is pushing; cart through cart.
- People, carts, cars not standing on the floor; baskets sinking into the floor.

## Framing (hard gates)
- Subject's face/head cut by the frame edge.
- Camera inside geometry (walls, cars, carts, under the floor) or < 0.5 m from a head in view.
- Subject hidden for ≥ 5 frames, or a foreground person covering the subject.
## Framing (warnings)
- Subject off-centre, too small/too big, feet cut, no headroom, face under the caption, signs unreadable.

## Rule
No render while a hard gate fails. A waiver only with a written reason you (the human) accepted.
Measured example: version 2 of our first video had 7,906 framing errors on 1,511 frames; version 3 had 0.

## Stability, captions, sound (hard gates, added in Ricks-clips)
- Animation: CAMJUMP (camera pops inside a take), POP (a person teleports in view), SNAP (pose switch with no cross-fade) — `check_stability.ts`, see `10_STABILITY.md`.
- Captions: CAPWORDS (a spoken word skipped, repeated or reordered), CAPLEN (> 3 words), CAPLANG (non-Latin letters: Hindi must be Roman Hindi), CAPTIME (timing) — `check_av.ts`, see `09_VOICEOVER_CAPTIONS_SFX.md`.
- SFX: SFXVOL (outside 0.20–0.30), SFXFILE, SFXTIME, SFXSTACK — `check_av.ts`.
- After the render: `tools/final_check.py` — SYNC, LENGTH, FLICKER, SHIMMER, STUTTER, BLACK must all pass.

## Universal Studio Craft & Pre-Render Visual Audit (Mandatory)
Before rendering final 1080×1920 frames, verify ALL 7 gates:
1. **No Face/Prop Collisions:** No hanging lamps, poles, signs, or props sit between the camera and a character's face (`OCCL = 0`).
2. **No 9:16 Edge Clipping (`PROPCROP = 0`):** Every sign, board, X-ray card, and `SUBSCRIBE` banner fits inside the vertical frame with clean side & top margins.
3. **Physical Prop Realism (`kits/india/props.tsx`):** Chai/beverages use `<ChaiCup>`/`<BeverageGlass>` with translucent wispy `<SteamRibbons>` (never glowing cylinders or opaque white balls); syringes use `<MedicalSyringe onTray />` horizontally (never standing on the needle tip); medical crosses are equal-armed `+`; protection/bodyguard beats use `<BodyguardShield>` (never an elongated church cross); IV stands use `<HospitalIVStand>` with saline bottle & tube.
4. **Living Indian Environments (No Blue-Grid Spam):** No generic dark-blue sci-fi grid room filler. Every location matches the script line (e.g., chai beat = chai tapri or Indian kitchen) and includes background details + ambient people (`bg: true`) where natural.
5. **Anti-Static Pacing:** Zero static empty-room holds longer than 3.5 s, and zero dead floor/pole pan frames.
6. **Zero AO/Shadow Smudge Bleed:** White props (first-aid box, hospital bed, cups) sit cleanly on surfaces (`+0.004 m` clearance, no coplanar z-fighting).
7. **Caption Completeness & Acronyms:** Acronyms (`CIPA`, `EMI`, `UPI`, `ICU`, `ATM`, `OTP`, `DNA`, `FIR`) are spelled completely in uppercase, and the final spoken word displays cleanly before the last frame.
