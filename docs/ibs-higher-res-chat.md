# Chat context: higher-resolution images and slideshow caps

This note records the chat that produced branch `ibs-higher-res` and draft pull request [#129](https://github.com/nikise1/nikart/pull/129). It is the working record of that conversation, not a how-to. Current edit rules stay in `AGENTS.md`.

Dates in the chat run from 20 November 2026 through 23 December 2026. The person asking is Niki.

## Source folder

The higher-resolution sources are outside the repo:

`/Users/percy/Library/CloudStorage/OneDrive-Personal/Sites/nikart/source_files/images/originals`

A replacement was used only when the source is the same picture and the same framing as the file already in `content/img`. A larger file in the same folder was not enough. Screenshot crops that still showed Facebook or browser chrome were left out. The menu icon `{id}.jpg` is separate from the slides `{id}_1.jpg` through `{id}_{n}.jpg`.

Folder aliases: `avis_donde` is `avis`, `six_cds` is `sixfilms`. Some art singles live in `1_art` or `sketchbook`.

## What was asked, in order

1. Whether a local folder of higher-resolution sources could be read and used to replace lower-resolution files in `content/img`. Yes, by absolute path.
2. Match existing live content and count images in each corresponding originals folder.
3. What a slideshow does when images differ in size. The frame stayed fixed. Each image was fitted with `object-contain`.
4. A slideshow that adapts to the available space. Explained, then set aside: keep the slideshow as it was.
5. An example of a source that could replace a lower-resolution repo file. `originals/ibs/ibs_1.jpg` is 1024×768 and `content/img/ibs_1.jpg` was 320×240, same framing.
6. Replace the IBS images and push a branch. Branch name: `ibs-higher-res`.
7. Do the same for every live image that has a same-framing higher-resolution source, with a table of dimensions, file size, and issues.
8. Push the branch. At that time `gh` was not installed, and a draft pull request was not created.
9. Rebase onto `master`. The rebase was local. The remote was not force-pushed at that moment.
10. Whether a preview was deployed. Yes, for the then-remote commit, at https://nikart-git-ibs-higher-res-nikise1s-projects.vercel.app, behind Vercel sign-in.
11. A proposal: Flash scales images to fit; JSON records the smallest slide; the Next slideshow uses that size as a maximum and shrinks on a narrower screen.
12. Implement that proposal. First version measured the slides during compile and wrote `maxW` and `maxH` into `data.json`.
13. `data.json` is compiled, not a source file. The cap was then measured in the Next page and left out of `data.json`.
14. `items.json` is the place for `maxW` and `maxH`. Edit that file first, then compile. Note that in the agent files. List enabled content that still cannot show a larger slideshow.
15. Look again in the originals folder for the missing slides. Filenames may differ.
16. Use the newly found files.
17. Create the draft pull request. `gh` was still missing, so only a compare link was given.
18. What `www-root/src/components/launch-shape/launch-shape.tsx` is. It was an untracked leaf-and-seed launch button, not part of this branch.
19. Which slideshows still cannot be larger.
20. Push the branch and open a draft pull request. The first push failed because `origin` is HTTPS and Git could not read a username. After `gh` was signed in with Git operations set to SSH, the draft pull request was created.
21. Investigate the failing Vercel check. The build failed TypeScript in `compile.test.ts`. That test type was fixed and pushed.

## Image replacements

### IBS

| File | Was | Now |
| --- | --- | --- |
| `ibs.jpg` | 120×90 | 180×135, molecule crop of `originals/ibs/ibs_1.jpg` |
| `ibs_1.jpg`–`ibs_4.jpg`, `ibs_6.jpg`–`ibs_8.jpg` | 320×240 | 1024×768, same-named sources |
| `ibs_5.jpg` | 320×240 | 482×362, the case-study window inside `originals/ibs/ibs_5.jpg` |

`IBS_9`, `IBS_10`, `ibs_4 (1).jpg`, and `ibs_6 (1).jpg` were not used.

### Other live images

113 further files were replaced when the source matched the existing framing. Direct jpg copies were used when the full frame matched. Crops, pngs, and flattened psds were written as jpeg quality 95.

| Item | Change | Issue |
| --- | --- | --- |
| ar_heart | Slides 1–3 to about 1002×702. Slides 4–7 to about 494×370 or 498×375 | Icon and slide 8 unchanged. Slides 4–7 are smaller heart renders. |
| bandstand | Icon to 399×299. Slides 1, 3, 5, 7 to about 1091×686. Slide 4 to 893×561. Slide 6 to 451×283 | Slide 2 unchanged. Slide 6 is only the two characters. |
| bestival | Slides 1–6 to 883×479 from `bestival_a`–`f` | Icon and slides 7–8 unchanged. The same-named jpgs are different pictures. |
| ciudad | Slides 1–19 to about 1012×759–1038×779 | Icon unchanged. |
| desafio_pacifico | Slides 1–18 to about 1037×779–1041×780 | Icon unchanged. |
| html5 | Icon to 320×240 | Slide 1 already matched the 320×240 source. |
| japanese | Icon to 476×357. Slide 2 to 458×344 | Slide 1 already matched a 320×240 source. |
| language | Icon to 266×200 | Slide 1 already 320×240. |
| quantum | Icon to 428×320. Slides 1–4 to about 1021×776–1046×784 | Icon stays much smaller than the slides. |
| rockstars_divas | Only slide 2, to 577×332 | Slides 1 and 5–9 were rejected because the screenshots included Facebook chrome. |
| sketchbook | Icon to 1341×1008. Later slides 1, 5, and 8–12 from differently named files | Slide 2 had no matching source. |
| spark, install | Both icons to 400×300 from `1_art/spark_06_2.jpg` | Same picture. |
| constrict | Icon to 602×451 | |
| steppingstones | Slides 2–5 and 7–15 to 1280×960. Slide 6 to 771×579 | Slide 1 unchanged at 320×240. Slides 5 and 15 share `step_grab_15.jpg`. |
| terranova | Slides 1–11 to about 929×578–977×609 | Icon unchanged. |
| vidzone | Icon to 354×266. Slides 1, 2, 4, and later slide 3 | Slide 3 came from `vidzone/Picture 6.png`. |
| whiplash | Slides 2–3 to about 524×394 and 526×395 | Slides 1 and 4 already matched 320×240 sources. |
| zubi | Slides 1–6 to 1024×576. Icon to 361×271 | Icon is a crop of the slide 2 picture. |

Left unreplaced: avis_donde, six_cds, spaceship, flickr, contact photos, the Flash slide, and the icon-only items that stayed 120×90. Same-named files in `1_art` such as decontamination, rover, and scratch did not match the content jpgs.

### Differently named files used later

| Content file | Original | Written size |
| --- | --- | --- |
| `vidzone_3.jpg` | `vidzone/Picture 6.png` | 962×638 |
| `sketchbook_1.jpg` | `sketchbook/lizard.psd` | 1312×1312 |
| `sketchbook_5.jpg` | `sketchbook/bird.jpg` | 362×362 |
| `sketchbook_8.jpg` | `sketchbook/dragonfly.jpg` | 342×342 |
| `sketchbook_9.jpg` | `sketchbook/ship2.psd` | 536×536 |
| `sketchbook_10.jpg` | `sketchbook/woman1.jpg` | 362×362 |
| `sketchbook_11.jpg` | `sketchbook/bleach.jpg` | 362×362 |
| `sketchbook_12.jpg` | `sketchbook/man1.psd` | 362×362 |

`lizard.psd` is also the Sketchbook icon source. Slide 1 is a square crop of that drawing, with the tongue kept inside the frame.

Larger files that are different pictures, and were not used: `sixfilms_1.jpg`–`sixfilms_23.jpg`, the Avis screenshots, the contact paper-aeroplane files, the language flags, the HTML5 logo and banner, and the Rockstars Facebook screenshots.

## Slideshow rule

The frame is one size for the whole slideshow. It does not change when the slide changes.

- `maxW` and `maxH` are the width and height of the slide with the fewest pixels.
- A tie keeps the earlier slide.
- The menu icon is not measured.
- Those two fields are edited in `content/json/items.json`, after `imgs`.
- `npm run sync:json` compiles them into `content/json/data.json`. Do not edit `data.json` by hand.
- The Next slideshow uses that pair as its maximum, keeps the aspect ratio, and shrinks when the column is narrower. Larger slides are contained in that frame.
- Flash and the legacy HTML5 view ignore the new fields and scale each bitmap into their own stage.
- Menu thumbnails still render in the 120×90 box.

An earlier version wrote the cap only into compiled `data.json`, then measured it in the Next page. Both were replaced by the `items.json` rule.

## Slideshows that still cannot be larger

Measured on 7 December 2026 against the files from before this branch.

These seven can be larger: ciudad, terranova, zubi, quantum, vidzone, desafio_pacifico, ibs.

No slide is higher resolution:

| Item | Cap |
| --- | --- |
| html5 | 320×240 |
| avis_donde | 320×240 |
| spaceship | 320×240 |
| six_cds | 320×197 |
| flickr | 180×240 |
| contact | 320×240 |
| language | 320×240 |
| fl | 320×240 |

Some slides are higher resolution, and one old slide keeps the frame small:

| Item | Slide still at the old size | Cap |
| --- | --- | --- |
| rockstars_divas | 1, 3–9 | 320×240 |
| ar_heart | 8 | 320×240 |
| bandstand | 2 | 320×201 |
| bestival | 7 and 8 | 320×185 |
| whiplash | 1 and 4 | 320×240 |
| sketchbook | 2 | 320×320 |
| japanese | 1 | 320×240 |
| steppingstones | 1 | 320×240 |

## Branch and pull request

Branch: `ibs-higher-res`, from `master`.

Commits on the branch when this note was written:

- Replace the IBS icon and slides with the higher-resolution sources.
- Replace matching portfolio images with the higher-resolution sources.
- Cap each slideshow at its smallest slide and shrink it with the column.
- Measure slideshow caps in Next and leave `data.json` as compiled content.
- Store slideshow caps in `items.json` and use the alternate higher-resolution slides.
- Fix compile test types so Vercel’s TypeScript check passes.

The branch was rebased onto `master` and later updated with `--force-with-lease` so the rebased commits could be pushed. `origin` is the HTTPS remote. Pushes that succeeded used `git@github.com:nikise1/nikart.git` after `gh` was signed in and set to SSH.

Draft pull request: https://github.com/nikise1/nikart/pull/129

The Vercel check on `0edd8f0` failed because `next build` type-checked `www-root/src/lib/data/compile.test.ts`. The duplicate-item test cast dropped `id`. Commit `93ca385` restored that type. A local `npm run build` passed after the fix.

`www-root/src/components/launch-shape/` was present locally and was not committed on this branch. At the time it was asked about, nothing in the app imported it.

## Checks done in the chat

- IBS slideshow on a wide screen was 482×362, and at a 390px viewport it became 358×269.
- Menu thumbnails stayed 120×90.
- Vidzone stage became 962×638 after slide 3 was replaced.
- Sketchbook stage stayed 320×320 because slide 2 is still that size.
- Vitest passed before the pull request. The production build failed until the compile test type was fixed.
