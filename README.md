<p align="center">
  <img src="docs/media/banner.jpg" alt="Harry and Marv trudge through the snow toward the house" width="100%">
</p>

<h1 align="center">WRONG HOUSE</h1>

<p align="center">
  <i>Two burglars. One kid home alone. Two toy cars and a bucket of paint. Sixty seconds of 1980s TV-cartoon Christmas.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/length-60_s-2b2b2b?style=flat-square" alt="60 s">
  <img src="https://img.shields.io/badge/1280x720-16%3A9_%C2%B7_24_fps-2b2b2b?style=flat-square" alt="1280x720, 16:9, 24 fps">
  <img src="https://img.shields.io/badge/Seedance_2.5-video_%2B_audio-b0413e?style=flat-square" alt="Seedance 2.5">
  <img src="https://img.shields.io/badge/GMI_Cloud-inference-4b5e3a?style=flat-square" alt="GMI Cloud">
  <img src="https://img.shields.io/badge/final_cost-%2413.91-b0413e?style=flat-square" alt="Final cost $13.91">
  <img src="https://img.shields.io/badge/unofficial-fan_work-7a2e2e?style=flat-square" alt="Unofficial fan work">
</p>

<p align="center">
  <a href="film/wrong_house.mp4"><b>▶ Watch the film</b></a> &nbsp;·&nbsp;
  <a href="docs/SHOT_LIST.md">Shot list</a> &nbsp;·&nbsp;
  <a href="docs/ASSET_CREDITS.md">Credits</a>
</p>

<br>

## The film

Dusk on a snowy street. An olive-green 1950s sedan rolls up to a big brick house glowing with Christmas
lights. Harry — short, round, black beanie — and Marv — tall, lanky, curly-haired — climb out and trudge
across the lawn: *in and out, easy.* Inside, Kevin watches them coming up **his** path. A toy car goes into
each pocket, a paint can and a rope come out from under the bed, two cars wait inside the red front door and
a bucket hangs over the stairs. The door creaks open. Marv steps on a car and lands flat on his back. Harry
stomps up the stairs, looks up — *uh-oh* — and wears the paint. Kevin, at the top of the stairs:
*"Welcome home, boys."*

Four 15-second parts, each generated in a single request with its own cuts, lip-synced English dialogue and
sound effects, and joined into one 60-second film.

<p align="center">
  <img src="docs/media/bucket.gif" alt="The paint bucket swings down on Harry" width="520"><br>
  <sub>Part 4 · the bucket</sub>
</p>

<p align="center">
  <img src="docs/media/contact_sheet.jpg" alt="Nine frames across the film" width="100%"><br>
  <sub>Arrival · the walk · Kevin sees them · the toy cars · the door · the slip · the stairs · the payoff · the grin</sub>
</p>

## The look

A late-1970s / early-1980s Japanese TV cartoon: wobbly hand-inked outlines, flat cel colours with a single
shadow tone, round rosy cheeks, small dot eyes, and hand-painted watercolour backgrounds with a little film
grain. Snappy anticipation, squash and stretch, cartoon physics — and no 3D, no gloss, no text on screen.

| Kevin | Harry | Marv | The sedan | The house |
|:---:|:---:|:---:|:---:|:---:|
| <img src="references/cutouts/kevin_front.png" height="150"> | <img src="references/cutouts/harry_front.png" height="150"> | <img src="references/cutouts/marv_front.png" height="150"> | <img src="references/cutouts/sedan_hero.png" height="110"> | <img src="references/cutouts/house_exterior_2.png" height="110"> |

## How it was made

```mermaid
flowchart LR
  SH["3 reference sheets<br/>characters · props · rooms"]
  CU["FFmpeg<br/>9 clean cut-outs"]
  UP["GMI upload API<br/>hosted image links"]
  PR["4 prompts<br/>shots · timing · dialogue · sound"]
  SD["Seedance 2.5<br/>15 s per part, audio on"]
  JN["FFmpeg<br/>join · audio fades"]
  F["🎬 Wrong House<br/>60 s with sound"]
  SH --> CU --> UP --> SD
  PR --> SD --> JN --> F
  classDef gen fill:#f6e3e2,stroke:#b0413e,color:#2b2b2b
  classDef out fill:#e9efe2,stroke:#4b5e3a,color:#2b2b2b
  class SD gen
  class F out
```

| Stage | Approach |
|---|---|
| References | Three sheets (Kevin, Harry & Marv, props and rooms) cut by [`scripts/make_refs.sh`](scripts/make_refs.sh) into one-subject images: labels covered, sheet blue keyed out, upscaled to ≥ 600 px. One subject per image stops the model from drawing a character twice. |
| Prompts | [`prompts/part1.txt`](prompts/part1.txt)–[`part4.txt`](prompts/part4.txt): five timed shots per part with lens, camera move, light, colour and physics; locks on the cast (one of each, never duplicated), doors, props and backgrounds; the dialogue lines with their exact windows and voice direction; the sound effects; and a style frame used for drawing style only. |
| Continuity | Each part opens where the previous one ends — the burglars on the path, the door handle, Marv on the floor — and carries the same props (two toy cars, one hanging paint can). |
| Generation | **Seedance 2.5** on GMI Cloud, one request per part with the part's reference images attached as `@image1…@imageN`: 15 s, 720p, 16:9, fixed seed, audio on — lip-synced English dialogue and sound effects, no music. |
| Edit | FFmpeg: the four parts joined with hard cuts, 40 ms audio fades at each join so the sound never clicks, and a one-second fade-out under the final grin. |

## Dialogue

| Time | | Line |
|---|---|---|
| 0:07 | Marv | *Christmas came early!* |
| 0:12 | Harry | *In and out.* |
| 0:13 | Marv | *Easy!* |
| 0:18 | Kevin | *Burglars?! At my house?!* |
| 0:21 | Kevin | *Let's play.* |
| 0:31 | Harry | *Coast is clear.* |
| 0:34 | Marv | *Relax, it's empty!* |
| 0:42 | Harry | *Watch your feet, genius!* |
| 0:49 | Harry | *Uh-oh!* |
| 0:52 | Marv | *Ohh, my head.* |
| 0:53 | Harry | *Get off me!* |
| 0:55 | Kevin | *Welcome home, boys!* |

The English master is ready to be dubbed into other languages in Sarvam Studio.

## Model and cost

Generated on [GMI Cloud](https://gmicloud.ai) with `seedance-2-5-260628` — 720p, 15 s per part, audio on,
billed per second of video.

| Part | Scene | Length |
|---|---|:---:|
| 1 | The arrival | 15 s |
| 2 | The set-up | 15 s |
| 3 | The break-in | 15 s |
| 4 | The payoff | 15 s |
| **Final film** | | **60 s · $13.91** |

## Run it

Requires Node 20+ and FFmpeg on `PATH`. Copy `.env.example` to `.env` and add a GMI API key. Place a
drawing-style frame at `references/cutouts/style_ref.png` (not included — see [credits](docs/ASSET_CREDITS.md)).

```bash
npm run refs                         # cut the reference sheets into clean images
npm run upload                       # upload them to GMI storage → references/cutouts/urls.json
npm run build -- 1                   # build the request for part 1 (no network)
npm run generate -- 1                # dry run: shows what would be sent
npm run generate -- 1 --confirm      # paid: generate part 1 → output/part1.mp4
npm run join                         # join output/part1–4.mp4 → film/wrong_house.mp4
```

No paid call runs without `--confirm`, and `--resume` re-attaches to a job that is already running instead
of paying for it again.

## Repository layout

```
film/                 the finished 60 s film, with dialogue and sound effects
prompts/              part1.txt – part4.txt, the full Seedance prompts
references/           the three reference sheets
references/cutouts/   the nine reference images sent to Seedance
scripts/              cut-outs, upload, request builder, GMI client, generator, join
docs/                 shot list, credits, README media
```

Individual parts, requests and logs in `output/` and `payloads/` stay local and are not committed.

## Credits and licence

- Direction and edit — [@sn3hhaa](https://github.com/sn3hhaa), built with Claude Code.
- **Unofficial, non-commercial fan work.** The characters and premise are inspired by *Home Alone*
  (20th Century Studios), which does not endorse this project.
- The drawing-style reference frame belongs to its owners and is not in this repository — see
  [docs/ASSET_CREDITS.md](docs/ASSET_CREDITS.md).
- No open-source licence has been chosen; all rights in the original code are reserved by the author.
