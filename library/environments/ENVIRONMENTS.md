# Environment & prop bank (Indian Environment-First)
Reference code: `code/src/engine/kits/`. All sets are low-poly 3D with flat toon materials, procedural canvas textures (`code/src/engine/look/draw.ts`), and dark ink outlines (`#241726`).

## Primary Default: Script-Matched Indian Environments
Always build the **full Indian environment** that matches the script's exact setting — never drop characters onto generic empty backgrounds or unrelated Western streets when the story is Indian. Reuse `kits/india/azamgarh.tsx` where relevant, or assemble custom Indian 3D sets in the same flat-toon + ink-outline style using these core Indian environment blueprints:

### A · Indian Chai Tapri & Mohalla Gully
- **Foreground:** Bamboo canopy posts, worn wooden counter, aluminum chai kettle, folded newspaper, glass biscuit/rusk jar, kulhad/cutting-chai glasses.
- **Midground & Background:** Giant banyan/peepal tree wrapped with red sacred thread (mauli), parked green-and-yellow auto-rickshaw, pastel lime-washed 2-storey houses (cream, peach, mint-teal, ochre), iron balcony grilles, hanging laundry lines, rooftop cylindrical Sintex water tanks, warm morning/golden-hour sunlight.

### B · Indian Middle-Class Home (Living Room / Bedroom / Dining)
- **Living Room / Dining:** Warm ochre/pastel walls, framed family portraits, ceiling fan (`FAN`), patterned dhurrie/carpet on terracotta or mosaic tiles, cushioned sofa or wooden dining table, curtained iron-grilled window showing Indian rooftops/skyline (or Diwali night fireworks), marigold (genda phool) garlands & glowing diyas for festive beats.
- **Bedroom / Bachelor Room:** Teal or cream painted walls, wooden cot/bed with striped bedsheet, steel almirah, iron-grilled window with evening sunset glow, half-open bathroom/hall door, wall calendar.

### C · Indian Festive / Shaadi Pandal & Courtyard
- Rich maroon/magenta pleated drapes, overhead marigold garlands, hanging warm chandeliers, marble/stone floor, buffet plates, shagun envelopes, wooden stage or garden veranda with bougainvillea pillars.

### D · Indian Bazaar, Shops, Clinic & Sarkari Office (`kits/india/azamgarh.tsx`)
- **Ready-built Azamgarh / Indian Town Kit (`kits/india/azamgarh.tsx`, `indiaData.ts`):** Small-town bazaar row (Chai stall, Kirana Store, Pan Bhandar, Sharma Tailors, Tehsil Karyalay, compound wall with posters), U.P. yellow-capped milestone, hand pump, charpai, village wheat/mustard field & thatched hut, Tehsil Record Room interior (green-over-cream oil-painted walls, steel almirah, red-tied file bundles, green baize desk, stamp pad, spinning ceiling fan), and Award Hall.
- **Script-specific Indian shops:** Photocopy/lamination shop (paper shelves, laminator counter), medical/hearing-aid clinic (wooden shelves, counter, price tag cards), bank/EMI counter, Indian street with bikes/scooters.

### E · Hero Props & Non-Character Visual Beats (Script-Line-First)
Whenever a script line refers to an object, number, document, or concept, animate it as a full-frame or hero-focus 3D/2.5D prop without forcing a character into the shot:
- Documents & cards: EMI tracker grid (`33/36`), Bike Loan / Guarantor form, Kundli chart, Cheque / Shagun envelope, Khatauni / Pension ledger, Calendar flip, School photo, Newspaper clipping, Price tag pop-up, Red/Green rubber stamp slams.
- Everyday Indian props: Motorcycle/scooter, auto-rickshaw, chai kettle & glass, smartphone with call/notification screen, steel almirah, brass/terracotta diyas, marigold torans, purse/cash notes, pickle jar (`Achaar`).

---

## Legacy / Classic Kits (for non-Indian stories)
### 1 · Corner grocery, 1930s (`kits/grocery/store.tsx`)
- Interior: striped wallpaper, wooden shelves full of cans/boxes/jars with labels, checkerboard tile floor (teal/cream), counter with cash register, pendant lamps, wall calendar, price tags, chalkboard, burlap sacks, barrels, workshop pegboard.
- Props: shopping cart (`Cart`, sized with `CART_K`), wicker baskets with fruit, coins, light bulb, clock.

### 2 · 1930s downtown street (`kits/downtown/town.tsx`, `townData.ts`, `street.tsx`)
- Full block with 28 shop fronts, sidewalks, lamp posts, fire hydrants, mailbox, street clock, cars (`Car`), and parking meters (`Meter`).

## Palette (base, flat — warm Indian daylight & festive harmony)
| use | colours |
|---|---|
| ink (all outlines) | `#241726` |
| warm Indian skin tones | `#e6b992` `#e4b086` `#d9a178` `#d2966c` `#c68d62` |
| warm oranges / saffron / reds | `#d85a32` `#c8432a` `#b8222e` `#f2992a` `#f2b234` |
| teals / greens / blues | `#257d5a` `#389678` `#2f6f73` `#34465e` `#5aa2d6` |
| plaster creams / pastels | `#f5ecd8` `#f4ead6` `#efe0c0` `#e9c27a` `#a8d0c8` `#e8b0a0` |
| wood / terracotta / earth | `#7a3b22` `#8a5a32` `#6b5240` `#d8b88a` `#c4a176` |
Rule: warm saffron/terracotta/plaster tones balanced against cool teal/blue shadows; never crushed blacks; the script's hero object or environment beat is always the brightest, sharpest focal point.

## Universal Realistic Indian & Everyday Props (`code/src/engine/kits/india/props.tsx`)
**ALWAYS import real studio props from `src/engine/kits/india/props.tsx`** instead of building crude primitive stand-ins:
- `<ChaiCup variant="kulhad|cutting|mug" hot frame={f} saucer />` — Authentic clay kulhad, fluted cutting-chai glass, or ceramic handle mug with masala chai meniscus, foam highlight, and animated translucent wispy S-curve `<SteamRibbons />` (NEVER opaque white spheres or glowing orange cylinders!).
- `<BeverageGlass drink="water|juice|lassi|soda|coffee" straw />` — Realistic tapered glass with liquid level and optional straw.
- `<ChaiKettle hot frame={f} />` — Classic Indian aluminium tapri *ketli* with spout, lid knob, arched handle, and rising spout steam.
- `<MedicalSyringe onTray liquidColor="#66c7e8" />` — Physically grounded horizontal syringe resting on a steel tray (NEVER balancing vertically on its needle tip!).
- `<FirstAidKit />` — Clean white medical kit with equal-armed red `+` cross, latches, and `+0.004 m` seated base clearance (zero AO shadow bleed).
- `<BodyguardShield />` — Curved protective shield with gold rim and equal-armed medical `+` emblem (NEVER use an elongated church cross!).
- `<HospitalIVStand />` — Complete hospital IV pole with wheeled base, hanging translucent saline bottle, cap, and drip tube.
- `<SafeBoard title="..." subtitle="..." lines={[...]} variant="clinic|chalk|shop|cta|xray" width={1.18} />` — 9:16-calibrated sign/poster/CTA board clamped to `<= 1.45 m` width so text NEVER crops off vertical edges.

## Living Environments & Ambient People (`bg: true`)
- **Ban Generic Blue-Grid Filler:** Never default to a dark blue sci-fi grid room. Anchor every script line in its true Indian environment (chai beat → chai tapri or Indian kitchen; medical beat → real Indian clinic/hospital with doctor, patient, nurse & IV stand; outdoor beat → lively Indian gully/terrace/bazaar).
- **Add Ambient Life:** Populate outdoor streets, chai tapris, bazaars, offices, and waiting rooms with 1–3 background characters (`bg: true`, e.g., `gramin1`–`gramin6`, `sharmaji`, `ananya`, `kabir`) chatting, walking, or sipping tea so every world feels genuinely alive and professional.
