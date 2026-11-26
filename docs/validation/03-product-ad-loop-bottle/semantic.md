# Semantic pass: Loop

Source: `script.md` (approved for test). Timing basis: **estimated (no VO)**. Pattern IDs are real IDs from `knowledge-base/universal/PATTERN_INDEX.json` (queried with python: filtered on `use_cases` product-hero / outro-cta / hook-opener / feature-showcase, ranked by `genre_affinity` for product-ad and 3d-motion-product-viz, then tier).

## Passages

| # | Passage (verbatim) | Core idea | Narrative role | Emotional effect | Subject | Content type | Clearest visual form | Medium | Motion purpose |
|---|---|---|---|---|---|---|---|---|---|
| P1 | "You forget to drink." | People lose track of drinking during the day. | hook · problem | recognition, slight unease | the viewer's habit | abstract idea | Restrained type in an empty, slowly passing light; the word "drink" fades back out as the line completes (it is literally forgotten). | typography + light | create emotion (time slipping), emphasise "drink" |
| P2 | "Loop doesn't." | The product is the answer; meet it. | reveal (product hero) | relief, intrigue | the bottle | event (arrival) | A ring of light appears alone in darkness, then a light sweep reveals the bottle it belongs to. The name lands with it. | 3D + typography | reveal |
| P3 | "When it's time, the cap glows." | The cap lights up to remind you. | explanation (feature 1) | calm, "that's clever" | the cap's light ring | interface (physical) / transformation (off → on) | Hero bottle at a 3/4 angle; the ring ignites on "glows" and breathes; the light spills onto the cap and shoulder. | 3D | clarify (the feature is the light), create emotion (calm breath) |
| P4 | "Every sip is counted," | Drinking is detected and logged automatically. | proof (feature 2) | trust | the sip | event | The bottle performs one sip (lift and tip, set down); the glow goes out because the reminder is answered; a small readout "+250 ml" is tethered to the cap. | 3D + callout | clarify (action → consequence) |
| P5 | "and your whole day fills one ring." | All sips add up to a daily goal in the app. | explanation → payoff | satisfaction, clarity | the app's intake ring | statistic (share of a goal) + interface | Camera cranes over the cap until its ring fills the frame; match cut to the app ring at the same size and place; pull back to the phone while the ring fills with the counter locked to it (1.6 of 2.5 L). | 3D → UI + data | connect (hardware ring = data ring), reveal |
| P6 | "Goal reached." | Hitting the target feels good. | payoff · emphasis | energy, reward | the ring closing | transformation (incomplete → complete) | The ring sweeps to full and turns `ok`; a shockwave ring expands from it and clears the screen. | UI → graphics | emphasise, create emotion (the energy lift) |
| P7 | "Loop. Drink on time." | The brand and its promise. | ending (brand) | confidence | wordmark + bottle | quote / claim | The shockwave clears to the bottle, which spins into a frontal hero; the wordmark tracks in, the line sits under it. | 3D + typography | reveal, emphasise |
| P8 | "Pre-order today." | Act now. | CTA | urgency, low friction | the CTA pill | interface | The ring, the film's motif, morphs into the CTA pill; hold ≥ 1.5 s with the cap still breathing. | UI | connect (motif → action) |

## Candidate patterns per passage

| # | Candidates (1–3) | Why each fits this meaning |
|---|---|---|
| P1 | `U-TXT-DIM-TO-INK-WORD-BUILD` (signature) | The line is "spoken" word by word; reversing the last step (the key word sinks back to the dim tone) makes the forgetting visible. |
| | `U-FX-GOBO-SHADOW-DRIFT` (occasional) | Communicates "time passing gently": a soft band of light crossing the empty stage is the hours slipping by. Unsuitable for "dark techy scenes", so on dark it becomes a faint key sweep, not a blind pattern. |
| P2 | `U-FX-LIGHT-MASK-REVEAL` (signature, craft 4) | "Revealed rather than just shown": the bottle exists only where the light reaches. Needs darkness, so it is the **dark** treatment. |
| | `U-LOGO-LIGHT-REVEALS-STILL-MARK` (signature, craft 4) | Premium ident grammar: the object stays still and the light moves. Its "metal highlights" variation suits an anodised bottle. |
| | `U-COMP-GOBO-LIGHT-PATTERN` (occasional) | The **light** theme can't do a light-from-black reveal (`unsuitable_for: bright or white grounds`); a raking window light crossing the paper stage does the same job. |
| P3 | `U-FX-HALO-RING-STAGE` (occasional) | "This element is the centre; it is locked on and ready", with "one slow breath every 2–3 s". The ring of light *is* the feature. Its `unsuitable_for: light themes` is answered by putting the ring on a dark ink cap in both themes. |
| | `U-TXT-HIERARCHY-STACK` (signature, product-ad #1) | "When it's time," is the unstressed setup; "the cap glows." is the stressed chunk, set larger in the italic serif accent. |
| | `U-OBJ-IDLE-HERO-LOOP` (occasional) | Keeps the 3D hero alive while the line is read (slow yaw drift), so the hold is not dead. |
| P4 | `U-DIA-SUBJECT-CALLOUT-TETHERS` (common, product-hero) | "These labels are facts about this one thing, and each points at the exact part it describes": "+250 ml" is tethered to the cap that counted it. |
| | `U-STORY-WINDUP-PAYOFF` (signature) | The lift-and-tip is a small build, the set-down is the snap, the light going out is the payoff. Used gently: no burst. |
| P5 | `U-TRN-ANCHOR-LOCKED-MATCH-CUT` (common, product-hero) | "Whatever the context, this thing is constant": the ring stays fixed in size and place while the world around it changes from bottle to app. **Signature move.** |
| | `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` (signature, craft 4) | After the cut we are inside the ring; the pull-back reveals the phone around it: "curiosity first, understanding second". Product-ad camera grammar is "pull-out 45%". |
| | `U-DATA-COUNTER-LOCKED-FILL` (common) | The ring fill and the litre counter share one progress, landing on the same frame: the day's total is proportional to the fill. |
| P6 | `U-UI-PROGRESS-FILL-AS-CUE` (signature) | "When it is full, something happens": the fill reaching 100% triggers the ending. |
| | `U-LOGO-RING-SHOCKWAVE` (common, outro-cta) | "The brand arrives and changes the world around it": the closed ring throws a shockwave that becomes the new ground. This is where the energy lifts. |
| P7 | `U-LOGO-TUMBLE-RESOLVES-FRONTAL` (common) | "A physical object arrives and presents itself": a fast spin that resolves frontal gives the ending its energy without breaking the premium register. |
| | `U-TXT-TRACKING-COLLAPSE` (common, outro-cta) | "Things clicking into focus; precision, premium calm" for the wordmark. |
| P8 | `U-TRN-CONTAINER-SHAPE-MORPH` (occasional) | "Same thread, new topic": the ring (circle) rounds into the CTA pill, so the action is born from the motif. |
| | `U-UI-COLLAPSE-INTO-CTA` (occasional) | "The action is the natural result of what you just watched"; hold ≥ 1.5 s. |
| | `U-STORY-RECURRING-MOTIF` (occasional) | The ring appears in every scene (light ring → cap ring → app ring → shockwave → pill). Named here so the repetition reads as a motif, not as a repeated move. |

## Variety and continuity check
- **Text animation per passage:** P1 dim-to-ink word build · P2 hard cut wordmark · P3 hierarchy stack hard-on chunks · P4 word mask-rise (`KineticHeadline`) · P5 hard cut beside the phone · P6 none (picture only) · P7 tracking collapse · P8 pill label cut. No two consecutive passages share a text move.
- **Camera per passage:** P1 locked + light drift · P2 locked, light moves · P3 slow push + yaw drift · P4 locked during the sip · P5 crane up, then 2D pull-back · P6 locked · P7 object spin, camera settles · P8 slow push. No consecutive repeats.
- **Born from the last:** P1's passing light *becomes* P2's ring of light; P3 continues the same shot; P4's set-down kills P3's glow; P5 is the signature carry (cap ring → app ring); P6 grows out of P5's fill; P7 is cleared by P6's shockwave; P8's pill is morphed from the ring.
- **Deliberate motif:** the ring. It repeats on purpose in every scene and changes role each time (light, hardware, data, energy, action).
- **Signature move:** the cap-ring → app-ring anchor-locked match cut in P5, used once.
