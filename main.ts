// Entry writer for make.fun competition
// u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.
// Writes the fixed 999-character formula to /output/entry.txt.
// Deterministic: no randomness, no clock, no network, no external tools.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Lock character, sound, quality first, then generate scene by scene.
TEMPLATE: "[CHARACTER] in [SETTING], [ACTION], [MOOD], Pixar-style 3D, 9:16, 24fps, seed 12345."
CHARACTER: sheet: small orange tabby, big green eyes, blue knitted scarf. Seed 12345 fixed. Same reference image in every scene; never re-describe.
SOUND: ElevenLabs "Milo-warm" voice, every meow; rain loop -18dB; piano 70bpm, C major; same mix every scene.
QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 5/10, push-in.
TOOLS: Midjourney (stills) > Runway Gen-4 (video) > ElevenLabs (voice) > CapCut (edit).
WORKFLOW: 1) sheet + ref image 2) seed-locked stills 3) image-to-video 4) voice + SFX + music 5) edit + check.
S1: Milo walks alone in gentle rain, lantern unlit.
S2: Lantern glows warm gold, rain turns to sparkles, piano swells.
S3: Milo shares the light with friends under one big umbrella, warm meow.
CARRY-OVER: next scene starts from the last frame, same seed, sheet, voice, style; only the action changes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
