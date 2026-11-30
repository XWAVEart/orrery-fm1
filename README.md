# Orrery

**[Play Orrery in your browser](https://xwaveart.github.io/orrery-fm1/emu/)**

A generative cinematic ambient solar-system drone instrument for the [M-VAVE FM-1](https://www.m-vave.com/).

This manual is for **firmware v17**: [Orrery v17 download](https://github.com/XWAVEart/orrery-fm1/releases/tag/v17)
(sha256 `3d51f2bb1fb3e61fb4156e1c51466dafa2fcb43f859390c458bb849486c13c7d`).
On-screen names in this file apply to v17.

## What it is

Orrery is a playable sky. A seed grows a small solar system: a star, a handful of planets, and sometimes a companion star, a dust belt, and comets. Each body makes sound in its own way. The orbits themselves are the music. As a planet moves, its pitch, tone, pan, and level move with it. When bodies line up, the mix swells.

It is not a conventional keyboard synth where each key starts a new voice. Once you press PLAY, the sky is already sounding. The 27 keys (F3–G5) set the scale root and leave it there when you let go. MIDI note-on does the same; note-off is ignored. Orbit time, not a key gate, is what moves the sound.

You can sit and listen to a generated sky, grab a new root from the keys, record a short path of roots, or dive into a single planet and rewrite it. Genesis builds each new sky so it should fit the FM-1’s CPU budget. If a later edit would overtax the machine, the screen says `NO ROOM` and the change is refused (or that planet’s extra copies are thinned first).

![The home sky, a planet selected](screens/ux-v16/01_home_planet.png)

## Quick start

### In the browser emulator

The emulator is a picture of the FM-1 panel running the same engine in the browser. It is the easiest way to learn the layout before you touch a unit.

[Open the browser emulator](https://xwaveart.github.io/orrery-fm1/emu/) and click **Switch on** (browsers require a gesture before audio).

The faceplate shows Orrery’s tape labels: a tap name and, where there is one, a hold name under it. The four K knobs get live tapes that follow the current page. Above the panel you can set **HOME K** (clean sky with a pop-up, or a thin always-on strip; the strip is the default) and **KEY GLIDE** (1x–4x).

The emulator boots silent, like the hardware. Press PLAY/STOP, turn VOL up, and try a few keys. USB-MIDI is not wired in this page.

### On an FM-1

**Do this at your own risk.** Installing custom firmware can wipe the unit’s saved data. A failed or interrupted write can leave it in a state that needs recovery. Back up the whole flash before you install anything, and keep a copy of M-VAVE’s stock firmware so you have a way back.

This is a development build (identity `FM-1_9900`). It has been built and host-tested; it has not been fully verified on every unit. Listen for crackles on a busy sky after you install, and read the recovery section before you start.

You will need:

- A USB-C **data** cable straight into the computer, not a charge-only cable and not a hub
- [fm1-base](https://github.com/charlesvestal/fm1-base) (for `tools/fm1_install.py`)
- M-VAVE’s stock FM-1 firmware from [m-vave.com/download](https://www.m-vave.com/download) (keep this)
- [M-Flasher](https://github.com/jvitkauskas/m-flasher/releases) for a full-flash backup (recommended)

#### 1. Check what the unit is running

Switch the FM-1 on and connect it. Then:

```sh
cd /path/to/fm1-base
.venv/bin/python tools/fm1_install.py --info
```

On stock firmware you should see something like `FM-1_0NN` (for example `FM-1_016`). If it already says `FM1_OFFICIAL_OPEN` or `FM1_COMMUNITY_N` (M-VAVE’s “FM1 Open” firmware), **stop**. Put the stock firmware back first, then start again.

#### 2. Back up the whole flash

Do this before any install.

1. Install [M-Flasher](https://github.com/jvitkauskas/m-flasher/releases). On macOS the first run may be blocked because the app is unsigned: System Settings → Privacy & Security → Open Anyway.
2. With the FM-1 on and running stock firmware, start M-Flasher. Under HOW TO CONNECT, use **DOWNLOAD MODE**. The unit restarts into the chip’s download mode. Start the app soon after connecting; macOS can drop the unit out of that mode after about 30 seconds.
3. Check **Device info → FLASH CHIP**: `0x856014` or `0xB36014` are the two parts this build supports. Any other ID: stop.
4. Click **BACKUP FULL FLASH**, then **SAVE FULL BACKUP**. That writes nothing to the unit. The 1 MiB image (and a `.json`) go to `~/Documents/M-Flasher/backups` on a Mac. Copy them somewhere else too, and keep them private: they hold calibration, the Bluetooth address, and your data.
5. If it offers **Install m-bootloader?**, answer **No** for now.
6. Leave download mode: quit, unplug, and switch the FM-1 off and on.

#### 3. Install Orrery

From stock, with the unit on and connected:

```sh
cd /path/to/fm1-base
.venv/bin/python tools/fm1_install.py /path/to/orrery-v17.fwsc
```

It prints the package identity (`FM-1_9900`) and the device identity, then asks `Install? Do not unplug the FM-1 while writing. [y/N]`. Type `y`. Do not unplug or switch off until it says `done`. That can take several minutes. If the connection is cut off, run the same command again to finish.

You can also flash the same `.fwsc` from M-Flasher (**FLASH FIRMWARE** → choose the file → **REVIEW & FLASH**), which writes in download mode and keeps the boot area.

After a successful install, `tools/fm1_install.py --info` should report `FM-1_9900`. The unit shows an Orrery splash, then the sky. It boots **stopped**. Press PLAY and turn VOL up.

#### 4. If something goes wrong

| What you see | What to do |
| --- | --- |
| Orrery starts, but you want stock back | `python tools/fm1_install.py /path/to/FM-1.fwsc` (fm1-base accepts M-VAVE’s own package). Or restore your M-Flasher backup, which puts back exactly what the unit had, data included. Or use M-UPGRADE from m-vave.com. |
| Orrery crashes at start | After two failed starts, an fm1-base firmware starts in **SAFE MODE**: no sound, but USB still works. Install again, or install stock. Pressing PLAY in safe mode tries the firmware again. |
| Even safe mode fails twice | It drops into the chip’s own update mode. Hold **REC** while switching on for the same thing. The unit shows as `WL80UBOOT1.00`. Use M-Flasher to restore a backup or install stock `FM-1.fwsc`. |
| Nothing at all on USB | That needs hardware to force download mode (a USB_KEY dongle, or an [FM-1 Transporter](https://kurogedelic.github.io/FM-1-transporter/)). |

More background, including a second backup path through felucca-bsp’s rescue tools, is in `HARDWARE.md`. Treat the package hashes and RAM figures in that file as historical; v16 is the firmware this manual describes.

## The panel

Hold means about 0.6 seconds. The emulator’s stickers show the tap name and, where there is one, the hold name under it.

### Buttons

| Printed button | Tap | Hold |
| --- | --- | --- |
| EDIT | **SOUND** — opens the last SOUND page, or cycles MAIN → VOICE | In the library: start a delete (see [Saving](#saving-and-the-library)) |
| ENV | **REROLL** the selected star or planet (keep its orbit and the root) | **REGEN** — reroll every planet; keep the star, key, scale, and orbits |
| ARP | **GENESIS** — a new sky from a fresh seed. Keeps the current play/stop state; does not start playback by itself | **SUPERNOVA** — a burst. If the star is heavy enough (about 0.45 solar masses or more), a new sky that keeps your key, scale, and root. A lighter star only bursts (`NOVA`) and keeps this sky |
| SEL | **PITCH** — opens the last PITCH page, or cycles SCALE → GLIDE → VOICING | **LIST** — the scale list (K1 scrolls, SAVE picks, HOME returns) |
| LFO | **MOTION** — opens the last MOTION page, or cycles ORBIT → MOON → MOTION | — |
| FX | **FX** — opens the last FX page, or cycles SPACE → SHIMMER → WOW / DRIVE | **BYPASS** — hall, shimmer, tape, wow, and drive off. A second hold turns them back on. A small `BYPASS` flag stays on screen |
| GLO | **MIX** — opens the last MIX page, or cycles MIX → LEVELS → EXTRAS | **SETTINGS** — ECO, HOME K, TEMPO, KEY GLIDE |
| HOME | **SKY** — back to the top-down sky. SELECT stays where it was. Each page group remembers its last page | **FREEZE** — orbit time stops; the drones keep sounding. Hold again to unfreeze. A `FREEZE` flag stays on screen. This does not freeze the hall tail; the room keeps decaying |
| SAVE | **SAVE** the current sky into the current slot, or the next empty one. If every slot is full, the library opens (`PICK SLOT`) | **LIBRARY** — 64 slots |
| SEQ | **KEY SEQ** — the key-sequence page | **ALIGN** — momentary: ALIGN is held at maximum while you hold the button, then returns to its previous value |
| PLAY | **PLAY/STOP**. Boots stopped (silent, PLAY LED off). Stop lets the hall ring for a moment, then mutes. Play fades back in | **RESET TIME** — the sky’s clock back to bar 0, with SPEED and FREEZE as they are |
| REC | **REC KEYS** — arm, or finish, a key sequence (see [Key sequences](#key-sequences)) | **CLEAR** the sequence |
| OCT− / OCT+ | Move the keyboard’s register (not the sounding root) | Hold **both** for about a second to centre the register |

### Left encoders and VOL

These four are locked. They do the same job on every page.

| Control | Job | Range |
| --- | --- | --- |
| VOL (MASTER) | Output level | 0–1023 on the corner readout |
| SELECT | Which body the body-pages and HOME knobs edit. CCW to CW, no wrap: STAR, then COMPANION if this sky has one, planets inner to outer, then BELT and COMETS if this sky has them, then SKY | — |
| SCALE (PRESETS) | The scale | 86 scales; default Aeolian |
| SPEED (ALGORITHM) | How fast orbit time runs | `STOP`, then `1/64X` … `1/2X`, `.75X`, `1X` (default), `1.5X`, `2X` … `64X` |

A sky that was generated with a companion, belt, or comets keeps those bodies in the SELECT ring even if you turn their level to zero.

### K1–K4

On HOME, K1–K4 are the selected body’s main row (the same knobs as SOUND MAIN). On a page, they are that page’s four parameters. Every page shows the full label and the value, all the time. The knob you just moved is highlighted.

HOME itself can show those labels as a thin strip along the bottom (default) or leave the sky clean and pop a short overlay when a K knob turns. Switch this in SETTINGS → HOME K, or from the emulator’s HOME K menu.

![v16 page set](screens/ux-v16/v16_pages.png)

## Pages

Each of SOUND, MOTION, PITCH, MIX, and FX is a group. The first tap opens the group’s last page; further taps cycle the group. The header shows the page title in the group’s colour, dots for which page you are on, and either the body (`P3 TERRA`) or `ALL`. A body page follows SELECT live. If that object has nothing on this page, the strip says `SELECT A PLANET` instead of showing dead knobs.

SEQ has a single page.

### SOUND (EDIT) — this body

**MAIN** depends on SELECT:

| Body | K1 | K2 | K3 | K4 |
| --- | --- | --- | --- | --- |
| Planet | TYPE (`OFF`, `TERRA`, `JOVIAN`, `BELL`, `MAGMA`, `GLACIER`, `TIDE`, `PRISM`) | ORBIT (`1/4 B` … `256 B`; default `8 B`) | PITCH (shown as a note, e.g. `D4`) | a type-named character knob, 0–100 (see [Planet types](#planet-types)) |
| Star | KIND (`O` `B` `A` `F` `G` `K` `M`, `GIANT`, `DWARF`, `PULSAR`, `HOLE`, `NEUTRON`) | TEMP (shown in K) | MASS (in solar masses) | FLARES 0–100 |
| Companion | LEVEL 0–100 | INTERVL (`UNI`, `4TH`, `5TH`, `OCT`, `TRI`, `FREE`; default `5TH`) | ORBIT (same bar table as a planet) | ECLIPSE 0–100 |
| Belt | LEVEL 0–100 | DENSITY 0–100 | GRAIN 0–100 | DIST 0–100 |
| Comets | LEVEL 0–100 | COUNT 0–4 | PERIOD (bar table) | GLIDE (−12 to +12 semitones across a pass) |
| Sky | REVERB 0–100 (default 45) | ALIGN 0–100 (default 0) | EVENTS 0–10 (default 5) | GLIDE (see PITCH → GLIDE) |

**VOICE** also follows SELECT:

| Body | K1 | K2 | K3 | K4 |
| --- | --- | --- | --- | --- |
| Planet (TERRA, JOVIAN) | LEVEL (−30 to +6 dB) | COPIES 1–3 | WANDER 0–100 | SPIN 0–100 |
| Planet (BELL) | LEVEL | COPIES | MODE (`PLATE`, `STRING`, `BOWED`) | MELODY (`FIXED`, `ORBIT`, `CONSTEL`, `WALK UP`, `WALK DN`, `SIGIL UP`, `SIGIL DN`) |
| Planet (MAGMA) | LEVEL | COPIES | RATIO | FOLD |
| Planet (GLACIER) | LEVEL | COPIES | OFFSET | WARP |
| Planet (TIDE) | LEVEL | COPIES | SIZE | SPRAY |
| Planet (PRISM) | LEVEL | COPIES | GRAV | SHUFFLE |
| Star | LIGHT 0–100 | ROT (log, about 0.01–1000 days) | FIELD 0–100 | — |
| Companion | MASS 0–100 | SEP 0–100 | — | — |
| Belt | INNER | OUTER | — | — |
| Comets | TAIL 0–100 | — | — | — |
| Sky | GRAVITY 0–100 (pitch pull between nearby planets) | BELL Q (`8`, `16`, `24` — modes for every bell in the sky) | — | — |

![SOUND MAIN](screens/ux-v16/02_edit_main.png)

### MOTION (LFO)

**ORBIT** (this body):

| Body | K1 | K2 | K3 | K4 |
| --- | --- | --- | --- | --- |
| Planet | ORBIT (bar table) | SHAPE (eccentricity `0.00`–`0.90`; default `0.05`) | DIR (`FWD` / `RETRO`) | PHASE (`0`–`350` degrees, in steps of 10) |
| Star | ROT | FLARES | — | — |
| Companion | ORBIT | ECLIPSE | — | — |
| Comets | PERIOD | GLIDE | — | — |
| Sky | SPEED | SYNC (`FREE` / `BARS`; default `BARS`) | — | — |
| Belt | `SELECT A PLANET` | | | |

**MOON** (a planet only) is that planet’s own LFO, not a visible body:

| Knob | What | Range |
| --- | --- | --- |
| MOON | What it moves | `OFF`, `PITCH`, `FILTER`, `BAND`, `STRIKE`, `LEVEL`, `PAN` |
| RATE | Cycles per orbit | `1/2 ORB`, `1/ORB`, `2/ORB` … `16/ORB` (default `4/ORB`) |
| DEPTH | Amount | 0–100 (default 30) |
| M DIR | Direction | `FWD` / `RETRO` |

**MOTION** (all):

| Knob | What | Range |
| --- | --- | --- |
| SYNC | Orbits locked to the bar grid, or free | `FREE` / `BARS` |
| WANDER | How much orbital motion moves the sound | 0–200 (default 100) |
| MOONS | Global amount for every planet moon | 0–200 (default 100) |
| WIDTH | Stereo width | 0–150 (default 100) |

ALIGN (on the sky row, and as a momentary hold on SEQ) pulls pitches toward the scale, narrows the stereo image, and, with EVENTS, swells the mix and the hall when bodies line up. EVENTS is how much those alignments are allowed to do.

### PITCH (SEL)

**SCALE** (all):

| Knob | What | Range |
| --- | --- | --- |
| PULL | How strongly pitches sit in the scale | 0–100 (default 70) |
| DRIFT | Slow pitch wander (up to about 24 cents), reduced as PULL rises | 0–100 (default 25) |
| KEYS | Keyboard octave (the sounding root does not move) | 0–4 (default 2, the home register) |
| ROOT | Offset of the current sequence step, in semitones | −12 to +12 (default 0) |

**GLIDE** (all):

| Knob | What | Range |
| --- | --- | --- |
| GLIDE | How long a pitch change takes | 0 is off; up to about 10 s at the top. Shown in seconds |
| KEY GL | Multiplies that glide when a key sets a new root | `1X`–`4X` (default `1X`) |

**VOICING** (this body):

| Body | K1 | K2 | K3 | K4 |
| --- | --- | --- | --- | --- |
| Planet | PITCH (as a note) | COPIES 1–3 | DETUNE 0–50 cents (default 8) | — (on a bell: MELODY, same list as SOUND VOICE) |
| Companion | INTERVL | — | — | — |
| Comets | GLIDE | — | — | — |
| Anything else | `SELECT A PLANET` | | | |

### MIX (GLO)

**MIX** (all):

| Knob | What | Range |
| --- | --- | --- |
| STAR | Star level | 0–100 (default 50) |
| PLANETS | Planet group level | 0–100 (default 75). 0 is silence |
| BALANCE | Star ↔ planets. At 50 both are full; 0 is star only, 100 is planets only | 0–100 (default 50) |
| REVERB | Same send / size as AMOUNT on the FX SPACE page | 0–100 (default 45) |

**LEVELS** (this body): LEVEL and, on a planet, WIDTH (0–100, default 70). On the star, companion, belt, or comets this is that object’s level only. COPIES and DETUNE live on PITCH VOICING, not here.

**EXTRAS** (all): COMPAN, BELT, COMETS, each 0–100.

### FX

Hold FX is BYPASS, described above. A fixed master tilt (−1 dB at a 1 kHz split) and an 18 kHz low-pass always sit on the output. They have no knobs, and BYPASS does not turn them off.

**SPACE:**

| Knob | On screen | What | Range |
| --- | --- | --- | --- |
| ROOM | ROOM | Hall preset | `BRIGHT`, `HALL`, `WARM`, `DARK` (these are the EMISSION, REFLECT, PLANETARY, and DARK presets) |
| AMOUNT | AMOUNT | Send, wet mix, and decay | 0–100 (default 45). Decay is about 2 s at 0, 7.7 s at 45, then up, times the preset, capped at 30 s |
| DARK | DARK | Darkens the hall’s damping (up to about −55%) | 0–100 (default 10) |
| TAPE | TAPE | Saturation and a little hiss | 0–100 (default 30). Saturation only starts past the middle (around 45). Hiss is off at 0 |

ROOM presets, in short:

- **BRIGHT** (EMISSION) — shorter, brighter, short predelay
- **HALL** (REFLECT) — concert hall; the usual starting point
- **WARM** (PLANETARY) — warmer chamber
- **DARK** (DARK) — longer, darker, cathedral-like, with a longer predelay and extra decay

**SHIMMER:**

| Knob | On screen | What | Range |
| --- | --- | --- | --- |
| AMOUNT | AMOUNT | How much pitch-shifted sound is added | 0–100 (default 0). Works even when AMOUNT on SPACE is low; it has its own send from the dry bus |
| PITCH | PITCH | The interval, taken from this sky’s scale | The scale’s steps going up, then `OCT` at the top (the default). A 12-tone step reads as `m2` … `M7`; a non-12-tone step is shown in cents |
| FEEDBK | FEEDBK | How much of the shift is fed back into the hall | 0–100 (default 60) |
| TONE | TONE | Brightness of the shifted sound | 0–100 (default 50) |

The shifter follows the scale: each planet is routed to one of two shared intervals so the result tends to land on a scale tone (an octave, a third, a fifth, and so on, depending on the setting and the scale). Shimmer is never refused with `NO ROOM`.

**WOW / DRIVE:**

| Knob | On screen | What | Range |
| --- | --- | --- | --- |
| DEPTH | DEPTH | Tape-style wow (pitch) | 0 is off; 100 is about ±18 cents. Default 0 |
| SPEED | SPEED | Wow rate | About 0.25 Hz–6 Hz (default about 0.55 Hz: slow wow at the bottom, flutter at the top) |
| DRIVE | DRIVE | Soft saturation of the whole mix | 0–100 (default 0). Level-matched, so turning it up should not jump in volume |

![FX SPACE](screens/ux-v16/13_fx_space.png)

### KEY SEQ (SEQ)

| Knob | What | Range |
| --- | --- | --- |
| STEPS | Length of the path | 0–16 |
| RATE | How long each step lasts | `1/4 B` … `16 B` (default `4 B`) |
| STEP | Which step you are editing | 0–15 |
| ROOT | That step’s offset, in semitones from the first | −12 to +12 |

The page draws the 16 steps (semitones from the first, the playing one lit, the edited one framed). If there is no path yet, it says `NO STEPS: REC + KEYS`.

## Key sequences

REC records a path of roots, up to 16 steps, and then walks them at the RATE you set.

1. Tap REC. The old path keeps playing until you press a key. The banner stays on screen: `REC 0/16  PLAY KEYS`.
2. Each key adds a step (`REC 3/16  REC = DONE`). The first key also becomes the new root, as a single key press does.
3. Tap REC again. If you added steps, the path plays (`SEQ 3 STEPS`). If you armed REC and tapped it again with no new keys, the old path continues and the screen says `REC CANCELLED`.
4. Hold REC to clear the path (`SEQ CLEARED`).

![REC armed](screens/ux-v16/17_rec_armed.png)

## Saving and the library

There are 64 slots. They keep the sky, including v16’s per-planet shape, copy detune, and moon rate and direction. Older saves that lack those fields load sensible defaults (shape 0.05, detune 8 cents, moon rate 4 per orbit, forward). The SHIMMER and WOW pages are also stored; older records load their defaults.

- Tap SAVE to store into the current slot, or the next empty one. The screen flashes `SAVED 07`. If no slot is free, the library opens so you can pick one.
- Hold SAVE to open the library. K1 highlights a slot. Occupied slots show a seed name such as `XW-002A-4F11`; empty ones show `---`.
- Tap SAVE in the library to load the highlighted slot (`LOAD 07`).
- Hold SAVE in the library to store the current sky into the highlighted slot.
- Hold EDIT to start a delete (`DEL? 07`). Then SAVE confirms, HOME or a tap on EDIT cancels.

Settings (ECO, HOME K, TEMPO, and so on) are kept across power-off separately from the library slots. After you install, it is worth changing TEMPO, powering off and on, and checking that the value was kept — especially on a unit whose flash chip is `B36014`.

## Settings (hold MIX)

K1 selects the row, K2 changes the value. HOME returns to the sky.

| Row | What | Range |
| --- | --- | --- |
| ECO | Quality floor (see [CPU, ECO, and NO ROOM](#cpu-eco-and-no-room)) | 0 (full) to 3 (lightest). Default 0 |
| HOME K | How HOME shows the K labels | `STRIP` (default) or `POPUP` |
| TEMPO | Bar tempo | 40–240 BPM (default 60) |
| KEY GLIDE | Same as KEY GL on the PITCH GLIDE page | 1x–4x (default 1x) |

## The sounds

### Planet types

A sky holds up to six planets, usually three to five after genesis has fitted the budget. Each planet can have one, two, or three slightly detuned copies.

| Type | What you hear | Character knob | Extra knobs |
| --- | --- | --- | --- |
| TERRA | Two morphing oscillators into a resonant ladder filter. The warm, earthy default | MORPH — oscillator shape, and it also opens the filter | WANDER, SPIN |
| JOVIAN | Additive partials, a slower giant | BAND — which band of partials is in focus | WANDER, SPIN |
| BELL | A struck or bowed resonator: plate, string waveguide, or bowed modes. Plate and string strike on a new “day” and on conjunctions; bowed is continuous. MELODY can walk the scale on those strikes | MATL — the material | MODE, MELODY |
| MAGMA | FM into a wavefolder. Heat and growl; tamer on high notes than it used to be | HEAT — FM index | RATIO (1, 2, 3, 1.5, or 0.5), FOLD |
| GLACIER | Wavetable, with a warp | FRAME — position in the table | OFFSET, WARP |
| TIDE | Granular clouds from a short looping source | TONE — brightness of the grain source | SIZE, SPRAY |
| PRISM | Additive colour drawn from the star | FREEZE — how still the spectrum sits (this is not the FREEZE button) | GRAV, SHUFFLE |

TYPE `OFF` silences that planet without removing its orbit from the sky.

REROLL (ENV) keeps the orbit and the root and rolls a new type for the selected body. Every type can come up; the same type will not come up twice in a row, and a sky gets at most one TIDE and one PRISM. REGEN does that for every planet at once.

### The star and the rest of the sky

The star is a held drone: stacked saws and partials whose colour follows KIND and TEMP. `PULSAR` adds a pulse, `HOLE` a black-hole presence. LIGHT, ROT, and FIELD shape how it shines on the planets, how fast it turns, and how much its field stirs flares and tides. FLARES are brief brightenings, more often on cooler stars.

A companion, when the sky has one, is a second star on its own orbit. INTERVL sets its musical interval from the primary. ECLIPSE sets how much a passing dimming you hear.

The belt is dust: short filtered grains whose rate, pitch, and size follow DENSITY, DIST, and GRAIN. Comets are slower passing tones, up to four, with a period, a glide across the pass, and a tail.

### The room

The hall is the instrument’s space, not a small room verb. Start with HALL and AMOUNT around the default, then try WARM or DARK if you want a longer, duskier tail. SHIMMER at a fifth or an octave, with a little FEEDBK, is the usual way to get motion in the tail. DEPTH on the WOW page is off by default; a little at a slow SPEED is plenty. DRIVE and TAPE both add dirt — TAPE only once you pass the middle of the knob.

Hold BYPASS when you want to hear the dry sky, then hold again to put the room back.

## Ways to play

- **Listen first.** Genesis, PLAY, VOL up. Let one orbit go by before you touch anything. SPEED at `1X` and TEMPO at 60 BPM is a calm starting pace; slower SPEED makes alignments last longer.
- **Steer the root, don’t chop it.** A single key transposes the whole sky to that root and leaves it there. KEY GLIDE 2x or 3x makes those moves feel like a change of weather rather than a jump. OCT− / OCT+ only move which keys you are standing on.
- **Pick one planet and live with it.** SELECT that body, then SOUND MAIN for type and pitch, MOTION ORBIT for a less circular path (SHAPE, or RETRO), and MOON → PITCH or FILTER at `4/ORB` so the motion is tied to the orbit you can see. PITCH VOICING’s DETUNE and MIX LEVELS’ WIDTH open the copies in stereo without doubling work on two pages.
- **Alignments are a performance control.** Raise EVENTS if conjunctions feel shy. Hold KEY SEQ (ALIGN) at a moment you want everyone to lean in, then let go. A little ALIGN left up all the time tightens the scale and the image.
- **Record a short path, then get out of the way.** Two to five roots, RATE at 4 or 8 bars, is usually enough. If you arm REC by mistake, tap REC again before you play a key and the old path stays.
- **Reroll rather than rebuilding.** If one planet is in the way, REROLL it. If the star is right but the system is not, REGEN. SUPERNOVA is for when you want a new sky that keeps the key you are already in; GENESIS is a clean slate (and a new seed name).
- **Leave yourself a way back.** SAVE before a SUPERNOVA or a heavy TYPE change. The library is cheap; a sky you liked and then rerolled is not.
- **When the sky is already loud, turn DARK and ROOM before DRIVE.** The hall and the dampening change the sense of size without adding another layer of saturation. BYPASS is the honest A/B.

## CPU, ECO, and NO ROOM

Genesis aims to keep a new sky at or under about 70% of an audio half, and will simplify a seed that does not fit (fewer bell modes or copies, sometimes fewer planets, sometimes no companion or belt) until it does. The same seed always gives the same sky.

Edits that cost CPU — TYPE, COPIES, BELL MODE, BELL Q, and adding companion / belt / comet weight — are allowed up to about 85%. If a TYPE or BELL MODE change still does not fit, Orrery thins that planet’s copies first. If it still does not fit, the screen says `NO ROOM` and the change is refused. SHIMMER is never refused.

ECO, in SETTINGS, is the quality floor:

| ECO | What it drops |
| --- | --- |
| 0 | Full quality (the default) |
| 1 | Bell modes capped at 16, Jovian partials at 24 |
| 2 | At most 2 copies, 8 bell modes, 16 Jovian partials, a simpler star, and a slower control tick |
| 3 | One copy, a still simpler star, and the per-planet bass-mono split is skipped |

If the live load stays high, a governor can step ECO up from your setting, and in the worst case fade leftover planets until the star and one planet remain. Your SETTINGS value is the floor: it will not go below it on its own. Dropped partials, copies, and bus changes fade rather than click.

The FM-1 screen reader’s WHERE line reports live `CPU`, the model’s `MODEL` percentage, and `ECO`. The hall’s share of the model is still an estimate. If you hear crackles on a busy sky, raise ECO, turn SHIMMER and DRIVE down, or REROLL a costly planet (PRISM, TIDE, and a bowed or plate bell with many copies are the heavy ones).

## Troubleshooting

| Problem | Things to try |
| --- | --- |
| No sound after install or in the emulator | It boots stopped. Press PLAY, turn VOL up, and click Switch on in the emulator. |
| I pressed PLAY and still hear nothing | Make sure BYPASS is not hiding a hall-only sky you had turned down, check MIX STAR / PLANETS / BALANCE, and confirm no planet is TYPE `OFF` with the star at 0. After a very old firmware bug, a STOP/PLAY cycle on some skies could stay silent until the next Genesis; v16 is built with that fix, so a new Genesis should bring sound back. |
| `NO ROOM` when I change TYPE | The sky is already near the budget. Try fewer COPIES on that planet, or REROLL it, or raise ECO only if you are willing to thin the whole sky. |
| The hall disappeared | Check BYPASS, then AMOUNT on FX SPACE (and REVERB on MIX / the sky row). They are the same control. |
| FREEZE did not hold the reverb | That is expected in v16. FREEZE only stops orbit time. The hall keeps decaying. PLAY/STOP is what lets the tail ring out and then go silent. |
| REC wiped my path | You probably played a key after arming. Arm, then tap REC again with no key to cancel and keep the old path. Hold REC only when you mean to clear. |
| The keys moved the wrong octave | OCT− / OCT+ shift the keyboard, not the sounding root. Hold both for a second to centre. |
| A save I just made is missing after power-off | Check that SETTINGS also survive a power cycle (see [Saving](#saving-and-the-library)). On a `B36014` flash chip this is the thing to confirm first. Restore from your pre-install backup if you need the unit’s original data back. |
| Crackles or dropouts | See [CPU, ECO, and NO ROOM](#cpu-eco-and-no-room). Use a short data cable, no hub. |
| Install did not finish | Do not unplug mid-write. Run the same `fm1_install.py` command again. If the unit is stuck, use the recovery table in [Quick start](#on-an-fm-1). |

## Limits in this version

These are not missing pages. They are features that are specified but not built yet, or that you should not count on:

- The hall does not yet have its own ECO reductions (for example dropping modulation at ECO 3).
- FREEZE does not hold the hall at infinite decay.
- MIDI clock is not wired. Tempo is the SETTINGS value.
- USB audio input is not used. The instrument is generated internally; USB audio output is how the hardware plays.
- The emulator page does not talk USB-MIDI.
- Device CPU for the hall is still modelled, not finally measured on every unit.

The SETTINGS list and the 64-slot library are in this firmware and work as described above. They are simple lists, not a later redesign.

## License

XWAVE Art lets anyone download, install, and use the Orrery firmware and its browser emulator for free, including to make, perform, record, and commercially release music. That grant covers XWAVE Art's own material. Third-party components keep their own licenses.

The full notices for v17 are on the [Orrery license notices page](https://xwaveart.github.io/orrery-fm1/licenses/). In short:

- The platform code comes from [fm1-base](https://github.com/charlesvestal/fm1-base), and the device build uses [felucca-bsp](https://github.com/hugelton/felucca-bsp). Their MPL 2.0 components are covered by the linked source revisions.
- The 5x7 screen glyph patterns are credited to M-VAVE's FM1 Open, whose app source is GPLv3 with an SDK linking exception.
- Barlow Semi Condensed (SIL Open Font License 1.1), PCG32 by Melissa O'Neill, JieLi AC79 packaging resources (Apache 2.0), newlib and the toolchain runtime, and the emulator's Emscripten, musl, and LLVM runtime notices are listed there too.

## Credits

Orrery is by XWAVE Art. The FM-1 community stack is fm1-base and felucca-bsp. The FM-1 itself is an M-VAVE instrument.
