---
name: "ricks-clips"
description: "Universal Ricks-clips + Voice Cleanup studio — turn any voiceover + .srt subtitle file (English or Hindi/Hinglish) straight into a 1080x1920 30 fps 2D-character / 3D-world animated short (YouTube Shorts / Reels / TikTok) using Three.js and Remotion. Features original cel-shaded Indian Studio Toon characters (22 studio expressions, balanced proportions, clothed limbs — zero stick-man), realistic Indian & everyday props (kits/india/props.tsx), living Indian environments with ambient people, script-line-first animation, strict 9:16 framing/collision gates, Roman Hindi captions, and 30% frame-synced SFX."
---

# Ricks-clips (Universal Voiceover + SRT Studio)

A complete, universal, production-grade animated-shorts studio combining **ricks-clips** (original cel-shaded Indian Studio Toon characters in living 3D Indian worlds, Three.js + Remotion, 33 Indian & classic characters, reusable realistic Indian/everyday props kit `kits/india/props.tsx`, Indian script-matched sets + Azamgarh/grocery/downtown kits, strict 9:16 camera grammar, logic/framing/stability checkers, SFX pipeline) and **voice-cleanup** (optional pause trimming + -16 LUFS normalization for raw voice audio).

## Fast-Start: Voiceover + `.srt` Given → Build Immediately
When the user uploads a **voiceover audio file + `.srt` file**, do **NOT** run Whisper, do **NOT** trim pauses, and do **NOT** ask setup questions. Start building the video straight away in one continuous pipeline:

1. **Level voice (gain only, timing untouched):**
   ```bash
   python3 src/engine/tools/transcribe.py prep <user_audio> public/<id>/voice.wav
   ```
   Confirm duration is unchanged (within 0.03 s).
2. **Convert `.srt` → `words.json` (snapped to voice energy dips):**
   ```bash
   python3 src/engine/tools/srt_to_words.py <user.srt> src/videos/<id>/source/words.json --voice public/<id>/voice.wav
   ```
   - Supports English, Hinglish (Roman Hindi), and Devanagari Hindi `.srt` files.
   - If `words.meta.json` reports `"needs_roman": true` (Devanagari/Urdu detected):
     ```bash
     python3 src/engine/tools/roman_hindi.py draft src/videos/<id>/source/words.json src/videos/<id>/source/review.tsv
     # Review and polish EVERY roman row:
     # - casual Hinglish, English words in English spelling, digits as numbers
     # - KEEP acronyms intact & uppercase (CIPA, EMI, UPI, ICU, ATM, OTP, DNA, FIR — NEVER truncate like "cip")
     # - VERIFY the final word(s) of the audio appear completely before video end
     python3 src/engine/tools/roman_hindi.py apply src/videos/<id>/source/words.json src/videos/<id>/source/review.tsv src/videos/<id>/source/words_roman.json
     ```
3. **Plan beats & build `timeline.ts`:**
   - Copy `words.txt` (or `words_roman.txt`) into `src/videos/<id>/source/script.txt` and insert `[shot]` markers at every story beat (no retyping words).
   - **Pacing Law:** Never hold a single static shot or empty room for more than **3.5 s**. Break long narration lines into dynamic 1.8–3.5 s visual beats (action, close-up, prop animation, or reaction cutaway).
   - Run:
     ```bash
     python3 src/engine/tools/timeline.py src/videos/<id>/source/script.txt <words.json|words_roman.json> public/<id>/voice.wav src/videos/<id>/timeline.ts
     ```
4. **Build scene, props, camera, and SFX (Universal Studio Quality Laws):**
   - Copy `src/videos/_template` (or `01_example`) to `src/videos/<id>/` (use `02_mritak` as the worked Hindi/India reference).
   - Set `AUDIO.voice = '<id>/voice.wav'` in `set.tsx`.
   - **Original Indian Studio Toon Characters (ZERO stick-man):** Balanced proportions (natural legs, tailored torso, visible sculpted neck, natural shoulder line), 22 studio expressions (`neutral`, `happy`, `fake`, `sad`, `cry`, `smirk`, `worried`, `surprised`, `closed`, `wink`, `angry`, `smug`, `tired`, `proud`, `rage`, `grin`, `shock`, `wince`, `laugh`, `confused`, `relief`, `hero` — modern clean teeth, zero prison-bar grids), and 24 actions (including `sip`, `pain`, `hold`, dynamic `flex`, lively `walk`). Cast: `aarav`, `kabir`, `papaji`, `mummy`, `daadi`, `sharmaji`, `shaadi_papa`, `agent`, `ananya`, `munna`, plus `lalbihari`–`gramin6`.
   - **Script-Line-First & Character-On-Demand:** Animate whatever each script line actually describes — real environments, hero props, documents, vehicles, visual metaphors. Bring characters on screen **only when the script line needs human dialogue, physical action, or reaction** (target 35–50% non-character / prop / environment beats).
   - **Physical Realism & Props Law (`kits/india/props.tsx`):** Every object MUST look and behave the way it works in real life — **ALWAYS import from `src/engine/kits/india/props.tsx`** instead of improvising crude primitives:
     - **Chai & Beverages:** Use `<ChaiCup variant="kulhad|cutting|mug" hot frame={f} />`, `<ChaiKettle />`, `<BeverageGlass drink="water|juice|lassi|soda|coffee" />` with translucent rising S-curve `<SteamRibbons />`. **NEVER** use glowing orange cylinders for chai or opaque white spheres/eggs for steam. Match the location to the line (chai beat = chai tapri or Indian kitchen, NOT an office desk!).
     - **Medical / Protection / Everyday Props:** Use `<MedicalSyringe onTray />` (lies flat on a steel tray or held at an angle — **NEVER** standing upright on its needle tip), `<FirstAidKit />` (equal-armed red `+`), `<BodyguardShield />` (protective shield for bodyguard/protection metaphors — **NEVER** an elongated church cross!), `<HospitalIVStand />` (includes hanging saline bottle & tube — never a bare pole).
     - **Zero Shadow / AO Bleed:** Keep prop bases cleanly seated (`+0.004 m` clearance on tables/desks, no coplanar faces) so dark AO smudges never bleed onto white boxes, beds, or cups.
   - **Living Indian Environments & Zero Blue-Grid Spam:** Build the exact Indian environment matching each script line (chai tapri & mohalla gully, Indian home/kitchen/terrace, real Indian clinic/hospital with doctor/patient/nurse, bazaar/kirana/bank/office) and populate backgrounds with **ambient people (`bg: true`)**, trees, scooters, wires, shelves, and everyday life so sets NEVER look empty or sterile. **BAN generic dark-blue sci-fi grid rooms** as recurring filler (max 1 brief diegetic screen/X-ray close-up only when the script explicitly discusses a digital readout/scan).
   - **Strict 9:16 Framing & Zero-Collision Law:**
     - **NEVER** place hanging lamps, poles, signs, or foreground props between the camera and any character's face (`z` clearance check).
     - **NEVER** clip text, boards, or `SUBSCRIBE` banners off the 9:16 edges — always use `<SafeBoard width={<= 1.35} />` so every sign/card sits cleanly inside 78% of frame width, below the top 10% margin and above the bottom 22% caption zone.
     - **ZERO dead pan frames:** Never pan across empty floors or bare poles between scenes; use clean cuts or action-filled framing.
   - Write `stage.ts`, `takes.ts`, `look.ts` (`STORE_FX = false` outside the grocery store), and `sfx.ts` (sparse, ~1 cue every 2–3 s, locked to visible action frames).
5. **Run all gates → render → verify → deliver MP4:**
   - Run `gates.ts` (logic, framing + `PROPCROP` edge-clip check, stability, captions, SFX) and fix every failure before rendering.
   - Render 1080×1920 at 30 fps in Lite light with `tools/render_frames.py` (resumable two-worker JPEG sequence).
   - Mix SFX at 30 % of voice RMS with `tools/sfx_dump.ts` + `tools/mix_sfx.py` (voice untouched).
   - Assemble with `tools/assemble.py`, run `tools/final_check.py`, **visually inspect contact sheets** for face collisions, cropped signs, prop realism, and final-word caption completeness, then deliver the finished MP4.

## Saved defaults: don't ask, just build
The user has already made these choices. Do not ask about them again. Say in one line which defaults you used.
- **Voice = master, untouched (when `.srt` or finished voiceover is given).** No trimming, pause removal, speed change, re-ordering or denoising. Only gain levelling (`transcribe.py prep`). If the user explicitly asks to clean/trim pauses on a **raw** recording *without* a synced `.srt`, use `tools/voice_cleanup.py` (see `references/11_VOICE_CLEANUP.md`).
- **Story = the voiceover / SRT.** Plan beats straight from the transcript and go directly to the shot plan; no script questions. Default to **living Indian environments** with ambient people (`bg: true`), realistic props from `kits/india/props.tsx`, and the upgraded **Original Indian Studio Toon** cast. Only place characters in beats where the script requires them; let realistic objects, documents, and Indian environments carry narration beats. Never draw real politicians or real public figures; show them through posters, ballots, or text.
- **Captions:** Hindi voice/SRT → Roman Hindi (casual Hinglish, numbers as digits, acronyms like `CIPA`, `EMI`, `UPI` kept intact & uppercase); English voice/SRT → English. House style unchanged (1–3 words, white heavy font + black outline, centred at ~70 % height, hard swap, word-synced). Always verify the final spoken word is fully displayed before the last frame.
- **Render:** in the cloud sandbox, final 1080×1920 at 30 fps, with `tools/render_frames.py` (do not offer `render.command` unless user asks to render locally).
- **Light:** Lite.
- **Sound effects:** each cue at **30 % of the voiceover's level** (SFX active RMS = 0.30 × voice active RMS, done by `tools/mix_sfx.py`). Sparse: about one every 2–3 s (roughly 30–40 in a 90 s video). Every cue starts on the **exact frame its action appears on screen** — never from the spoken word alone. Whooshes only on scene cuts (start 0.12 s before the cut). No sound over anything invisible.
- **SFX changes after delivery:** never re-render the video. Edit `sfx.ts`, run `tools/sfx_dump.ts` and `tools/mix_sfx.py`, mux the new audio onto the existing video stream (`ffmpeg -i old.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k`), and re-run `final_check.py`.
- **Deliver** the MP4 once final checks pass, with a short summary and one natural next step.

## Fallback when NO `.srt` is provided
- If `huggingface.co` works: use `tools/transcribe.py words public/<id>/voice.wav words.json [--script user_script.txt]`.
- If `huggingface.co` is blocked: use `tools/asr_sherpa.py` (sherpa-onnx + Whisper medium from GitHub releases) → `phrases.tsv` → `tools/align_phrases.py` → `words.json`. Example: `videos/02_mritak/source/`.

## Sandbox recipes (engine v3, learned on `videos/02_mritak`)
- **Rendering survives restarts:** `tools/render_frames.py` renders a JPEG image sequence in resumable sub-chunks, because the sandbox can restart and kill long jobs. Run two workers on separate frame ranges, keep the bundle outside `/tmp`, and poll in the foreground (`sleep` ≤ 9.5 min). Expect about 2.6 s per frame per worker at 1080×1920 (~70 min for a 90 s video with two workers). Then `tools/sfx_dump.ts` + `tools/mix_sfx.py` for the audio and `tools/assemble.py` for the MP4.
- **Before rendering:** no coplanar faces in new sets (z-fighting shows up as SHIMMER on doors and plinths). Every cached canvas texture's cache key must include every state it draws (e.g. a stamp that appears later), or the change never shows up in a continuous render. Map stage scenes from `shotAt(f).name`, not from your own second marks, so scene and camera switch on the same frame. Stories outside the grocery store set `STORE_FX = false` in `look.ts`. A stage extra `'sepia'` tints a flashback.
- **final_check SHIMMER** on walking or waving limbs is motion, not a glitch. Look at the frames before re-rendering anything.

## What is inside
| Folder / File | What | Read it when |
|---|---|---|
| `references/01_WORKFLOW.md` | The 4-step method + versions, render, checks | Always first |
| `references/02_STORY_FORMULA.md` | Hook, story arc, details, ending, captions, sound | Writing a script (no voiceover) |
| `references/03_CAMERA_GRAMMAR.md` | Measured camera rules + Script-Line-First + 9:16 Safe-Zone & Zero-Collision laws | Planning shots |
| `references/04_SHAPE_GUIDE.md` | Original Indian Studio Toon DNA, balanced proportions, 22 expressions, 24 actions | Building/editing characters |
| `references/05_AGENT_TEAM.md` | Ready prompts for the agent team, the director and the judge | Improving a version |
| `references/06_CHECKS.md` | Logic + framing (`PROPCROP`) + Universal Craft Audit checklists | Before every render |
| `references/07_BASIC_LIGHT.md` | Simple light rules | Lighting a scene |
| `references/08_PREMIUM_LIGHT.md` | Premium light: measure → compare → prompt, Lite / Full tiers | Making it look premium |
| `references/09_VOICEOVER_CAPTIONS_SFX.md` | Voiceover + SRT → word timings → captions (EN / Roman Hindi) → SFX at 20–30 % | Always when animating audio |
| `references/10_STABILITY.md` | Smooth, glitch-free animation: build rules, stability gates, final check | Before every render & delivery |
| `references/11_VOICE_CLEANUP.md` | Optional raw-voice cleanup (trim silent pauses + -16 / -14 LUFS) | Only when asked to clean raw audio (no synced SRT) |
| `library/characters/` | 33 Original Indian Studio Toon & classic characters (JSON + description) | Casting |
| `library/environments/` | Living Indian environments + `kits/india/props.tsx` realistic prop kit | Building sets & props |
| `code/src/engine/kits/india/props.tsx` | **NEW:** Universal realistic Indian & everyday 3D toon props (`ChaiCup`, `SteamRibbons`, `BeverageGlass`, `ChaiKettle`, `MedicalSyringe`, `FirstAidKit`, `BodyguardShield`, `HospitalIVStand`, `SafeBoard`) | Every scene with props/beverages/signs |
| `code/src/engine/kits/india` + `code/src/videos/02_mritak` | Azamgarh (India) set, Indian cast, worked Hindi-voiceover video | India stories or Hindi reference |
| `code/src/engine/tools/srt_to_words.py` | Fast `.srt` → `words.json` (+ audio-dip snapping, Devanagari detect) | Every voiceover + SRT project |
| `code/src/engine/tools/voice_cleanup.py` | Merged `voice-cleanup.skill` script (trim pauses + normalize) | Raw audio cleanup only |
| `code/` | Full mini studio (rig, sets, camera, checkers, Lite/Full render, SFX, tools) | Building the video — see `code/CODE_README.md` |