# Roadmap

This file records **what has been delivered** and **what is planned** for Optica Viva. It is the single source of truth for milestones. [CHANGELOG.md](CHANGELOG.md) records what shipped in each release; this file records why and what comes next.

**Legend**

| Mark | Meaning |
|---|---|
| ✅ / `[x]` | done and released |
| 🚧 | in progress |
| `[ ]` | planned |
| **P1 / P2 / P3** | priority: must / should / could |
| **S / M / L / XL** | effort: ≤ ½ day / ≤ 2 days / ≤ 1 week / > 1 week |

> **Maintenance rule:** every release moves its items from *Planned* to *Completed* here, in the same commit as the CHANGELOG entry. New ideas go into the matching milestone, or into the [Backlog](#backlog) if they are unscheduled.

---

## Contents

- [Guiding principles](#guiding-principles)
- [Status at a glance](#status-at-a-glance)
- [Completed milestones](#completed-milestones)
- [Audit findings (October 2026)](#audit-findings-october-2026)
- [Validation report (November 2026)](#validation-report-november-2026)
- [Planned milestones](#planned-milestones)
  - [v1.1 Robustness, testing & deployment](#v11-robustness-testing--deployment)
  - [v1.2 Performance](#v12-performance)
  - [v1.3 Lens-design depth](#v13-lens-design-depth)
  - [v1.5 Higher-fidelity rendering](#v15-higher-fidelity-rendering)
  - [v1.6 New laboratories: photography & cinema](#v16-new-laboratories-photography--cinema)
  - [v1.7 New laboratories: astronomy & space](#v17-new-laboratories-astronomy--space)
  - [v1.8 New laboratories: photography & cinema II](#v18-new-laboratories-photography--cinema-ii)
  - [v1.9 New laboratories: astronomy & space II](#v19-new-laboratories-astronomy--space-ii)
  - [v1.11 From simple to exact](#v111-from-simple-to-exact)
  - [v1.12 Missions: optics for real tasks](#v112-missions-optics-for-real-tasks)
  - [v1.13 New laboratories: light, water and worlds](#v113-new-laboratories-light-water-and-worlds)
  - [v1.14 Your own gear and real images](#v114-your-own-gear-and-real-images)
  - [v1.20 3-D views](#v120-3-d-views)
  - [v1.27 Sky and waves: visual showpieces](#v127-sky-and-waves-visual-showpieces)
  - [v1.36 Presentation](#v136-presentation)
  - [v1.45 Mirages](#v145-mirages)
  - [v1.46 Pool caustics](#v146-pool-caustics)
  - [v1.47 Halation](#v147-halation)
  - [v1.48 Sky colours](#v148-sky-colours)
  - [v1.49 Lens corrections](#v149-lens-corrections)
  - [v1.50 Infrared & ultraviolet](#v150-infrared--ultraviolet)
  - [v1.51 Satellite trails](#v151-satellite-trails)
  - [v1.52 Stereoscopic 3-D](#v152-stereoscopic-3-d)
  - [v1.53 HDR displays](#v153-hdr-displays)
  - [v1.54 LIGO](#v154-ligo)
  - [v1.55 Radial velocities](#v155-radial-velocities)
  - [v1.56 Laser links](#v156-laser-links)
  - [v1.57 Star trackers](#v157-star-trackers)
  - [v1.58 Phase angle & sun glint](#v158-phase-angle--sun-glint)
  - [v1.59 Airglow & zodiacal light](#v159-airglow--zodiacal-light)
  - [v1.60 Microlensing](#v160-microlensing)
  - [v1.61 Thermal focus shift](#v161-thermal-focus-shift)
  - [v1.62 Light-field camera](#v162-light-field-camera)
  - [v1.63 Laser speckle & coherent imaging](#v163-laser-speckle--coherent-imaging)
  - [v1.64 Haze & aerial perspective](#v164-haze--aerial-perspective)
  - [v1.65 Zoom lenses](#v165-zoom-lenses)
  - [v1.66 Colour fidelity and gamut (TM-30)](#v166-colour-fidelity-and-gamut-tm-30)
  - [v1.67 TLCI-2012](#v167-tlci-2012)
  - [v1.68 TLMF and the colourist's advice](#v168-tlmf-and-the-colourists-advice)
  - [v1.69 Traced relative illumination](#v169-traced-relative-illumination)
  - [v1.70 Integral-field spectroscopy](#v170-integral-field-spectroscopy)
  - [v1.71 Real starshade petals](#v171-real-starshade-petals)
  - [v1.72 Catalogue: print, references, symbol legends](#v172-catalogue-print-references-symbol-legends)
  - [v1.73 Field maps from real rays](#v173-field-maps-from-real-rays)
  - [v1.74 Starshade edge ripple](#v174-starshade-edge-ripple)
  - [v1.75 Optimised starshade profile](#v175-optimised-starshade-profile)
  - [v1.76 Real petals with the optimised profile](#v176-real-petals-with-the-optimised-profile)
  - [v1.77 Sunlight glinting off starshade edges](#v177-sunlight-glinting-off-starshade-edges)
  - [v1.78 Knife-edge diffraction and the optimised shade in 3-D](#v178-knife-edge-diffraction-and-the-optimised-shade-in-3-d)
  - [v1.79 Pinhole camera](#v179-pinhole-camera)
  - [v1.80 Gaussian laser beams](#v180-gaussian-laser-beams)
  - [v1.81 Laser guide stars and the cone effect](#v181-laser-guide-stars-and-the-cone-effect)
  - [v1.82 Zone plates and Talbot images](#v182-zone-plates-and-talbot-images)
  - [v1.83 Sensor (red-dot) flare](#v183-sensor-red-dot-flare)
  - [v1.84 Nulling interferometry](#v184-nulling-interferometry)
  - [v1.85 The green flash](#v185-the-green-flash)
  - [v1.86 The Purkinje shift](#v186-the-purkinje-shift)
  - [v1.87 Contrast sensitivity and Mach bands](#v187-contrast-sensitivity-and-mach-bands)
  - [v1.88 Waveplates and circular polarisers](#v188-waveplates-and-circular-polarisers)
  - [v1.89 Aspheres and the sine condition](#v189-aspheres-and-the-sine-condition)
  - [v1.90 Lens hoods](#v190-lens-hoods)
  - [v1.91 Dust on the sensor](#v191-dust-on-the-sensor)
  - [v1.92 Scatter from surface roughness](#v192-scatter-from-surface-roughness)
  - [v1.93 Total internal reflection](#v193-total-internal-reflection)
  - [v1.94 Field flatteners](#v194-field-flatteners)
  - [v1.95 Electron-multiplying CCDs](#v195-electron-multiplying-ccds)
  - [v1.96 Exposure metering & sunny 16](#v196-exposure-metering--sunny-16)
  - [v1.97 Frame-rate conversion & 3:2 pulldown](#v197-frame-rate-conversion--32-pulldown)
  - [v1.98 Pointing jitter](#v198-pointing-jitter)
  - [v1.99 Blooming & smear](#v199-blooming--smear)
  - [v1.100 Back-side illumination](#v1100-back-side-illumination)
  - [v1.101 Polarisation aberrations](#v1101-polarisation-aberrations)
  - [v1.102 Floating elements](#v1102-floating-elements)
  - [v1.103 Performance II: measured budgets and the GPU](#v1103-performance-ii-measured-budgets-and-the-gpu)
  - [v1.107 A real petal's edge errors](#v1107-a-real-petals-edge-errors)
  - [v1.108 Primary sources in the catalogue](#v1108-primary-sources-in-the-catalogue)
  - [v1.109 Sources of the aberrations](#v1109-sources-of-the-aberrations)
  - [v1.110 Sources of the chromatic effects](#v1110-sources-of-the-chromatic-effects)
  - [v1.111 Sources of diffraction and wave optics](#v1111-sources-of-diffraction-and-wave-optics)
  - [v1.112 Sources of radiometry and illumination](#v1112-sources-of-radiometry-and-illumination)
  - [v1.113 Sources of stray light](#v1113-sources-of-stray-light)
  - [v1.114 Sources of polarisation](#v1114-sources-of-polarisation)
  - [v1.115 Sources of sensors, sampling and noise](#v1115-sources-of-sensors-sampling-and-noise)
  - [v1.116 Sources of time and motion](#v1116-sources-of-time-and-motion)
  - [v1.117 Sources of atmosphere and environment](#v1117-sources-of-atmosphere-and-environment)
  - [v1.118 Sources of space telescopes and astronomy](#v1118-sources-of-space-telescopes-and-astronomy)
  - [v1.119 Sources of lens design and manufacturing](#v1119-sources-of-lens-design-and-manufacturing)
  - [v1.120 Sources of rendering and perception](#v1120-sources-of-rendering-and-perception)
  - [v1.121 First translated explanation](#v1121-first-translated-explanation)
  - [v1.122 Translated laboratories](#v1122-translated-laboratories)
  - [v2.0 Learning platform](#v20-learning-platform)
- [Backlog](#backlog)
- [Research notes and sources](#research-notes-and-sources)

---

## Guiding principles

1. **Physics first.** Each simulation uses the most exact model that runs interactively. Every approximation is named on its page.
2. **Show the arithmetic.** Each laboratory pairs a visual with live equations and a derivation that cites primary references.
3. **Zero install.** Static files, no build step, works offline. New dependencies need a strong justification.
4. **Verifiable.** Claims of accuracy must be backed by a validation entry, and from v1.1 on, by an automated test.
5. **Beautiful by default.** Visuals must read at a glance in a dark, photographic aesthetic.
6. **Simple before exact.** Every reader should get somewhere. Pages climb from a plain-language idea through a rule of thumb to the full model, all visible in that order; there is no beginner/expert switch.

---

## Status at a glance

```mermaid
flowchart LR
    subgraph Done["✅ Delivered"]
        direction TB
        D0["v0.1–v0.19<br/>20 laboratories"] --> D1["v1.0<br/>catalogue · stable"] --> D2["v1.0.x<br/>README · roadmap"] --> D3["v1.1<br/>tests · CI · Pages · Safari · a11y"] --> D4["v1.2<br/>worker · faster FFT"] --> D5["v1.3<br/>aspheres · editor · Seidel"] --> D6["v1.4<br/>MTF field · optimiser · tolerancing"] --> D7["v1.5<br/>real-ray flare · traced bokeh"] --> D8["v1.6<br/>polarisation · macro · colour"] --> D9["v1.7<br/>AO loop · spectroscopy"] --> D10["v1.8<br/>7 photo/cine labs"] --> D11["v1.9<br/>7 space labs"] --> D12["v1.10<br/>catalogue explorer"] --> D13["v1.11<br/>simple → exact"] --> D14["v1.12–1.13<br/>missions · 3 labs"] --> D15["v1.14<br/>4 more labs"] --> D16["v1.15<br/>your own gear"] --> D17["v1.16<br/>tours · exercises · PWA"] --> D18["v1.17<br/>classic lenses · mirrors · TMA"] --> D19["v1.18<br/>glass catalogue · tolerancing · DE/FR/ES"] --> D20["v1.19<br/>translated controls · parallel workers"] --> D21["v1.20–1.23<br/>3-D views"] --> D22["v1.24–1.26<br/>whole interface in DE/FR/ES"] --> D23["v1.27–1.30<br/>halos · waves · black hole"] --> D24["v1.31–1.35<br/>live camera · validation fixes"] --> D25["v1.36–1.41<br/>presentation"] --> D26["v1.42–1.44<br/>mission pictures"] --> D27["v1.45–1.65<br/>21 new laboratories"] --> D28["v1.66<br/>TM-30 fidelity and gamut"] --> D29["v1.67<br/>TLCI-2012"] --> D30["v1.68<br/>TLMF · colourist's advice"] --> D31["v1.69<br/>traced relative illumination"] --> D32["v1.70<br/>integral-field spectroscopy"] --> D33["v1.71<br/>real starshade petals"] --> D34["v1.72<br/>catalogue: print · references · legends"] --> D35["v1.73<br/>real-ray field maps"] --> D36["v1.74<br/>starshade edge ripple"] --> D37["v1.75<br/>optimised starshade"] --> D38["v1.76<br/>optimised real petals"] --> D39["v1.77<br/>edge glint"] --> D40["v1.78<br/>edge diffraction · optimised 3-D"] --> D41["v1.79<br/>pinhole camera"] --> D42["v1.80<br/>Gaussian beams"] --> D43["v1.81<br/>laser guide stars"] --> D44["v1.82<br/>zone plates · Talbot"] --> D45["v1.83<br/>red-dot flare"] --> D46["v1.84<br/>nulling interferometry"] --> D47["v1.85<br/>green flash"] --> D48["v1.86<br/>Purkinje shift"] --> D49["v1.87<br/>contrast sensitivity"] --> D50["v1.88<br/>waveplates"] --> D51["v1.89<br/>aspheres · sine condition"] --> D52["v1.90<br/>lens hoods"] --> D53["v1.91<br/>sensor dust"] --> D54["v1.92<br/>surface scatter"] --> D55["v1.93<br/>total internal reflection"] --> D56["v1.94<br/>field flatteners"] --> D57["v1.95<br/>EMCCDs"] --> D58["v1.96<br/>exposure metering"] --> D59["v1.97<br/>3:2 pulldown"] --> D60["v1.98<br/>pointing jitter"] --> D61["v1.99<br/>blooming & smear"] --> D62["v1.100<br/>back-side illumination"] --> D63["v1.101<br/>polarisation aberrations"] --> D64["v1.102<br/>floating elements"] --> D65["v1.103<br/>measured budgets · WebGPU"] --> D66["v1.104<br/>JWST off axis"] --> D67["v1.105<br/>segmented pupil · petal tips and gaps"] --> D68["v1.106<br/>edges of any radius"] --> D69["v1.107<br/>a real petal's edge errors"] --> D70["v1.108<br/>primary sources"] --> D71["v1.109<br/>aberration sources"] --> D72["v1.110<br/>chromatic sources"] --> D73["v1.111<br/>diffraction sources"] --> D74["v1.112<br/>radiometry sources"] --> D75["v1.113<br/>stray-light sources"] --> D76["v1.114<br/>polarisation sources"] --> D77["v1.115<br/>sensor sources"] --> D78["v1.116<br/>motion sources"] --> D79["v1.117<br/>atmosphere sources"] --> D80["v1.118<br/>space sources"] --> D81["v1.119<br/>lens-design sources"] --> D82["v1.120<br/>perception sources"] --> D83["v1.121<br/>first translated explanation"] --> D84["v1.122<br/>translated laboratories"]
    end
    subgraph Next["Planned"]
        direction TB
        N7["v2.0 translated catalogue texts<br/>(owner-gated)"] --> N10["MTF validation<br/>(needs data)"]
    end
    Done --> Next
    style Done fill:#13241b,stroke:#6be3a4,color:#fff
    style Next fill:#14222a,stroke:#6ad7ff,color:#fff
```

| Area | Delivered | Planned |
|---|---|---|
| Laboratories | 96 laboratories, 9 missions, the physics primer and the reference pages (catalogue, gallery, your gear) | see Planned milestones |
| Catalogue entries | 258, each with details and a worked example | link every new lab |
| Lens prescriptions | 15: camera lenses from the Petzval to the Biogon, Hubble, a Cassegrain and a three-mirror anastigmat; aspheres, mirrors, model glasses and file import | (none planned) |
| Automated tests | 592 tests (physics, blur, lens I/O, ghosts, bokeh, polarisation, macro, colour, AO) + link check + browser smoke test in CI | more coverage per new lab |
| Deployment | GitHub Pages, deployed from `main` by CI | (none) |

---

## Completed milestones

<details open>
<summary><b>v1.20.0 3-D views, first four</b> (2026-10-19, PRs #127–#131)</summary>

- [x] Dependency-free WebGL 2 engine (`js/lib/gl3d.js`, `js/lib/mesh3d.js`) and the ray tracer's 3-D view with real skew rays (#128)
- [x] Zernike wavefront and PSF reliefs (#129), the electric field along the beam and the Poincaré sphere (#130), Scheimpflug geometry at true scale (#131)
- [x] One-line figure captions clear of the export buttons; staggered glass labels (#127)

</details>

<details>
<summary><b>v1.19.0 Translated controls and parallel workers</b> (2026-10-19, PRs #123–#125)</summary>

- [x] Every control label, option, hint, readout, caption and live-calculation title in German, French and Spanish (#123)
- [x] Parallel row-band ray casters on a pool of up to four workers (#124); the seeing animation streamed from a worker (#125)

</details>

<details>
<summary><b>v1.18.0 Glass catalogue, decenter/tilt, three languages</b> (2026-10-19, PRs #119–#121)</summary>

- [x] 431-glass SCHOTT, OHARA and CDGM catalogue with a glass-map picker (#119)
- [x] Element decenter and tilt, traced exactly, in the tolerance analysis (#120)
- [x] Interface in German, French and Spanish (#121)

</details>

<details>
<summary><b>v1.17.0 Classic lenses, mirrors, telescopes</b> (2026-10-19, PRs #113–#117)</summary>

- [x] Tessar, Petzval, telephoto and retrofocus designs (#113); mirrors, Hubble and a classical Cassegrain (#114)
- [x] Off-axis PSF pupil in Debye direction cosines (#115); a three-mirror anastigmat (#116); the Biogon (#117)

</details>

<details>
<summary><b>v1.16.0 Learning tools</b> (2026-10-16, PRs #107–#111)</summary>

- [x] Export of PNG, CSV and settings JSON (#107), guided tours (#108), exercises with checked answers (#109), embed mode (#110), installable offline app (#111)

</details>

<details>
<summary><b>v1.15.0 Your own gear and real images</b> (2026-10-16, PRs #100–#105)</summary>

- [x] Test your own gear from photographs (#100), real equipment presets (#102), misconception checks (#103), phenomena in the wild (#104)
- [x] CI on Node 24 (#101); `release.sh` runs the test suite (#105)

</details>

<details>
<summary><b>v1.13 New laboratories: light, water and worlds</b> (released in v1.12.0 and v1.14.0, PRs #81–#83, #94–#97)</summary>

- [x] Lighting (#81), exoplanet transits (#82), Earth observation from orbit (#83)
- [x] Underwater photography (#94), narrowband filters on fast optics (#95), autofocus (#96), computational photography (#97)

</details>

<details>
<summary><b>v1.12 Missions</b> (released in v1.12.0 and v1.13.0, 2026-10-14/15, PRs #78–#91)</summary>

- [x] Mission framework and nine missions: Milky Way (#79), Jupiter (#80), portrait (#85), total solar eclipse (#86), LED light and LED walls (#87), choosing a camera or telescope (#88), Earth-observation satellite design (#89), exoplanet imaging (#90), security camera and drone survey (#91)
- [x] From v1.13, released early in v1.12.0: lighting (#81), exoplanet transits (#82) and Earth observation (#83) laboratories
- [x] Smoke test now covers hyphenated page ids and mission pages (#82)

</details>

<details>
<summary><b>v1.11.0 From simple to exact</b> (2026-10-14, PRs #68–#75)</summary>

- [x] Explanation ladder on all 39 pages: the idea in plain words with things to try, the live result in a sentence, a rule of thumb with its limits, then the full model (#68–#72)
- [x] Glossary of 62 terms with definitions on hover or tap (#73)
- [x] "Start here" path of 17 laboratories on the home page (#74)
- [x] Catalogue entries from example to equation (#75)

</details>

<details>
<summary><b>v1.10.0 Catalogue explorer</b> (2026-10-14, PR #66)</summary>

- [x] Groups on their own views, details and a worked example for every entry, 56 new phenomena, deep links (#66)

</details>

<details>
<summary><b>v1.9.0 New laboratories: astronomy &amp; space II</b> (2026-10-13, PRs #55–#63)</summary>

- [x] Interferometry & aperture synthesis: van Cittert–Zernike visibilities, Earth-rotation u-v coverage of the VLA, VLTI and EHT, dirty beam and Högbom CLEAN (#55)
- [x] Detector physics in space: up-the-ramp slopes with jump detection, IPC, CTI trails, persistence (#56)
- [x] Atmospheric dispersion & ADC: Edlén air index, refraction and dispersion vs zenith angle, two-doublet corrector (#57)
- [x] Lucky imaging: frame selection by Strehl against Fried's probability (#58)
- [x] Astrophotography stacking: CCD equation, sky-limited sub length, Bortle sky (#59)
- [x] Starshade: Fresnel shadow of a hypergaussian occulter vs the Poisson–Arago spot (#61)
- [x] Field-dependent PSF: Seidel sums through two-mirror telescopes, nodal aberrations, Hubble's flaw (#63)
- [x] Also: one seeded random-number generator for all simulations (#60); merge-identity check in `worktree.sh` (#62)

</details>

<details>
<summary><b>v1.8.0 New laboratories: photography &amp; cinema II</b> (2026-10-13, PRs #43–#49)</summary>

- [x] Panorama & parallax: ray-cast stitch from real pupil positions; entrance pupil vs nodal point (#43)
- [x] Anamorphic & cinema lenses: oval bokeh, coating-coloured streaks, focus breathing, T-stops (#44)
- [x] Filters & HDR: graduated ND, inverse-variance merge, tone mapping, exposure fusion (#45)
- [x] Camera shake & stabilisation: reciprocal rule from Monte Carlo, type-2 servo with gyro random walk (#46)
- [x] The human eye: Le Grand eye, ocular LoCA vs measurement, best pupil, CoC from acuity (#47)
- [x] Film & grain: Boolean-model emulsion, H&D curve, Selwyn granularity, DQE, reciprocity (#48)
- [x] Virtual production: LED-wall moiré and PWM banding (#49)

</details>

<details>
<summary><b>v1.7.0 New laboratories: astronomy &amp; space I</b> (2026-10-13, PRs #35–#40)</summary>

- [x] Wavefront sensing: diffraction Shack–Hartmann sensor, modal reconstructor and closed AO loop in the worker with an error budget; pyramid sensor with modulation (#37, #38)
- [x] Spectroscopy: prisms and gratings, blaze and orders, resolving power, solar and lamp spectra; slit-limited échelle spectrograph and échellogram (#39, #40)
- [x] MIT licence with third-party notices (#35)

</details>

<details>
<summary><b>v1.6.0 New laboratories: photography &amp; cinema I</b> (2026-10-13, PRs #28–#32)</summary>

- [x] Polarisation: Stokes-vector lake scene with a Rayleigh sky and a rotating polariser, Malus and wave plates, photoelasticity, birefringent OLPF (#28, #29)
- [x] Macro & magnification: pupil magnification, effective f-number, chief-ray ruler render with a 1:1 crop, optimum aperture, focus stacking (#30)
- [x] Colour science: CIE colorimetry, CCT/Duv, CIE 13.3 CRI, camera sensitivities, white balance, colour matrix, metamerism (#31, #32)

</details>

<details>
<summary><b>v1.5.0 Higher-fidelity rendering</b> (2026-10-12, PRs #22–#25)</summary>

- [x] Real-ray flare ghosts (Hullin 2011 full method): every two-reflection path at 8 wavelengths, flux-conserving triangles, per-pixel aperture gauge, angle-dependent coating reflectance and TIR, in the worker (#22)
- [x] Bokeh traced through the real lens: SA rims, secondary-spectrum fringes, cat's eyes, physical disk size; rasteriser bias fixes (#23)
- [x] Exact disk (pillbox) kernel in tilt-shift and depth of field (#24)
- [x] Diffraction of small defocused disks, validated against sinc²(W₀₂₀/λ) (#25)

</details>

<details>
<summary><b>v1.4.0 Lens design II</b> (2026-10-12, PRs #18–#20)</summary>

- [x] MTF across the field (S/T at 10 and 30 lp/mm) from the traced, vignetted pupil, validated against the diffraction MTF (#18)
- [x] Damped-least-squares optimiser; rediscovers Coddington's best-form singlet (q = 0.727 vs 0.740) (#19)
- [x] Monte-Carlo tolerancing with refocus compensation and a yield histogram (#20)
- [x] Robust real-time smoke test: polling for results, browser start-up retry (#15)

</details>

<details>
<summary><b>v1.3.0 Lens-design depth</b> (2026-10-12, PRs #12–#16)</summary>

- [x] Even-aspheric surfaces (conic + polynomial, Newton intersection) and an SA-free plano-hyperbolic singlet (#12)
- [x] Prescription editor, Zemax `.zmx` / JSON import-export, model glasses, shareable custom lenses; library achromat fixed (#13)
- [x] Per-surface Seidel sums S_I–S_V, C_I, C_II, validated against exact rays and the Petzval sum (#14)
- [x] Through-field analysis: exact Coddington field curves vs third order, real-ray distortion; smoke test made robust to slow CI (#15)
- [x] Vignetted PSF pupils and editable clear semi-diameters (#16)

</details>

<details>
<summary><b>v1.2.0 Performance</b> (2026-10-12, PRs #7–#10)</summary>

- [x] Releases go through pull requests; `main` requires a PR and green checks, also for admins (#7)
- [x] Transpose-based 2-D FFT (512²: 88 → 66 ms on the Pi), LRU-cached pupil rasters, `npm run bench` and a CI performance report (#8)
- [x] Compute worker for the PSF, Zernike and MTF labs: longest main-thread freeze 1040 ms → 16 ms; progressive 256² → 512² PSF (#9)
- [x] Real-time CDP smoke test and screenshots (virtual time does not run workers); the smoke test fails on labs that render nothing (#9)
- [x] Coronagraph, JWST phasing and ray-tracer PSF moved to the worker, with regression tests (#10)

</details>

<details>
<summary><b>v1.1.0 Robustness, testing & deployment</b> (2026-10-12, PRs #1–#6)</summary>

- [x] Physics test suite (17 tests) + link checker + headless smoke test, run by GitHub Actions on every PR (#1)
- [x] GitHub Pages deployment from `main`; `main` protected by required CI checks (#2)
- [x] Safari-safe Gaussian blur replacing `ctx.filter` (#3)
- [x] Shareable URL state and a "Copy link" button for every lab (#4)
- [x] Mobile bottom-sheet controls and accessibility pass (#5)
- [x] CONTRIBUTING.md, issue/PR templates, error boundary with a pre-filled issue link (#6)
- [x] Bug found by the new tests: cos⁴ corner falloff corrected to −1.35 EV

</details>

<details>
<summary><b>v1.0.x Stable release & documentation</b> (2026-10-09 → 2026-10-12)</summary>

- [x] **v1.0.0** Catalogue of 148 phenomena in 13 groups, with search, domain filter and "only simulated" filter
- [x] **v1.0.0** All labs registered as ready; home page counters
- [x] **v1.0.1** GitHub-style README: banner, badges, gallery of all labs, Mermaid diagrams, validation table, contributing guide
- [x] **v1.0.1** `scripts/screenshots.mjs` for reproducible WebP screenshots
- [x] **v1.0.2** This roadmap, with audit findings and planned milestones
- [x] **v1.0.3** `CLAUDE.md` project guide for consistent future sessions

</details>

<details>
<summary><b>v0.11–v0.19 Space, sensor & geometry laboratories</b></summary>

- [x] **v0.11** Atmospheric seeing & AO: von Kármán screens + Lane subharmonics, frozen flow, DM with servo lag
- [x] **v0.12** Space telescopes: resolution & sampling of 8 cameras, Planck emission, Lyot coronagraph with speckle floor
- [x] **v0.13** Gravitational lensing: SIE + shear, marching-squares caustics, ΛCDM distances; release-script syntax gate
- [x] **v0.14** Aliasing, moiré & Bayer: OLPF, fill factor, Malvar–He–Cutler demosaicing
- [x] **v0.15** Noise & exposure: photon-transfer chain, ISO invariance, DR vs ISO
- [x] **v0.16** Rolling shutter & time: propeller, wagon wheel, flicker banding
- [x] **v0.17** Vignetting: cosⁿ, three-circle mechanical vignetting, chief-ray-angle pixel vignetting
- [x] **v0.18** Perspective & distortion: dolly zoom, Brown–Conrady, TV distortion
- [x] **v0.19** Tilt–shift & Scheimpflug: traced hinge rule, DDA-accelerated miniature render, shift mode

</details>

<details>
<summary><b>v0.1–v0.10 Core engine & first laboratories</b></summary>

- [x] **v0.1** App shell, design system, router; numerical core (FFT, colour science, Sellmeier, exact ray tracer, pupils/PSF/Zernike); Introduction, Foundations, Real-lens ray tracing
- [x] **v0.2** Depth of field with defocus-OTF ground and disk-kernel bokeh
- [x] **v0.3** Diffraction & PSF (Hubble, JWST, Keck, ELT)
- [x] **v0.4** Wavefront aberrations, JWST segment phasing; release script
- [x] **v0.5** Chromatic aberration (achromat and apochromat solvers, LoCA/LaCA renders)
- [x] **v0.6** Sensor size & equivalence
- [x] **v0.7** Fisheye vs rectilinear with Tissot indicatrices
- [x] **v0.8** MTF & resolution (numerical OTF, OLPF, Siemens star)
- [x] **v0.9** Bokeh (pupil splatting, SA sign flip, cat's eye)
- [x] **v0.10** Flare, ghosts & coatings (paraxial ghost tracing, transfer-matrix coatings)

</details>

---

## Audit findings (October 2026)

An audit of v1.0.1 (code, performance, layout, accessibility and browser compatibility) produced the evidence behind the plan below.

| # | Finding | Evidence | Impact | Addressed in |
|---|---|---|---|---|
| A1 | **Safari ships `CanvasRenderingContext2D.filter` disabled**, so DoF, tilt-shift, bokeh softening and blur-stack renders lose their blur | caniuse lists Safari 18.0–26.5 as "disabled by default"; WebKit bug 275436 still open for OffscreenCanvas | Wrong visuals for all Safari and iOS users | v1.1 |
| A2 | No automated tests; validation figures are checked by hand only | no `test/` folder, no CI | Regressions in physics can ship silently | v1.1 |
| A3 | No CI and no public deployment | no `.github/workflows`; runs only locally | Contributors can't preview, and users must clone the repo | v1.1 |
| A4 | All computation runs on the main thread | Raspberry Pi 4 timings: 2-D FFT 256² = 17 ms, 512² = 88 ms; JWST pupil raster = 184 ms; a defocused 13-λ PSF ≈ 1.3 s | UI freezes while dragging on low-power devices | v1.2 |
| A5 | On phones the controls come after every canvas | 390 px screenshot: the controls appear below all the visuals | You have to scroll back and forth to experiment | v1.1 |
| A6 | Canvases have no text alternative; almost no ARIA | one `aria-` attribute in the codebase | Screen-reader users get no results | v1.1 |
| A7 | No shareable state | no URL parameters | Teachers can't link to a specific configuration | v1.1 |
| A8 | No licence | README states all rights reserved | Blocks contributions and reuse | ✅ MIT (2026-10-13) |
| A9 | Known model simplifications (see README) | ~~paraxial ghosts~~ (real rays since v1.5), ~~phenomenological bokeh~~ (traced since v1.5), ~~Gaussian blur stack~~ (disk kernels since v1.5), circular off-axis pupil | Accuracy ceiling for advanced users | v1.3–v1.4 |
| A10 | Spherical surfaces only; prescriptions are hard-coded | `raytrace.js` | Can't model modern aspheric lenses or user lenses | v1.3 |

---

## Validation report (November 2026)

A technical validation of v1.31.0 ([#214](https://github.com/iiogurt/Optica_Viva/issues/214)) reported 26 findings, each with a reproduction. All were fixed for v1.32, each with a regression test that fails on v1.31.0 and passes on the fix.

| Area | Findings | Fixed |
|---|---|---|
| Security | HTML in imported lens errors (#188); unvalidated and unbounded prescriptions from files and links (#192); KaTeX advisories and `trust` (#210) | errors shown as text; one parser and validator with documented limits; KaTeX 0.19.1 with trust off and checksums |
| Reliability | camera left running after cleanup (#190); worker jobs never settled on failures (#191); Pages artifact missing the offline and gallery files (#197); a service worker activated without a complete cache (#213); spaces lost in shared lens names (#196) | camera sessions; settle-once jobs with local fallback; the deployed site assembled and verified by `scripts/site.mjs`; installation only with a full cache, version checks in the worker, fault-injection test; compact JSON |
| Physics | Page–Thorne flux coefficient (#189); Mie convergence for large drops (#208); transit validity, occultation, exposure averaging and correlated noise (#193–#195); finite-conjugate autofocus (#198); FDTD grid dispersion (#209) | each against an independent reference: numerical integrals, a 40-digit Mie calculation, analytic circle overlap, ray traces, the Yee dispersion relation |
| Planning and explanations | Jupiter exposure floor (#211); unmet satellite SNR (#212); unsupported KaTeX matrices (#206) | unmet targets are reported with the shortfall; TeX environments tested, smoke test fails on TeX errors |
| Accessibility and mobile | page-wide overflow on phones (#199); readout list semantics (#200); slider values (#201); comparison dialog focus (#202); link underlines (#203); scrolling equations (#204); chart names (#205); reduced motion in the waves lab (#207) | each checked on all routes in the browser smoke test |

---

## Planned milestones

### v1.1 Robustness, testing & deployment

✅ **Released as v1.1.0** (see *Completed milestones*). The licence (MIT) followed in v1.6.1.

*Goal: every user on every browser sees correct results, and every physics claim is guarded by a test.*

- [x] **P1 · M** Replace `ctx.filter` blur with an in-house **separable/disk blur** (summed-area table for the box approximation, or an exact disk via the FFT already in `fft.js`). Fixes Safari (A1). *Done with a three-box Gaussian (`js/lib/blur.js`); the true-disk tilt-shift kernel moves to v1.4.*
- [x] **P1 · M** **Physics test suite** with `node --test` and no dependencies. Turn every row of the README validation table into an assertion: Sellmeier indices, EFLs, Fresnel/MgF₂ reflectance, Brewster, Airy encircled energy, Rayleigh dip, hinge rule, ΛCDM distances, hyperfocal distance, cos⁴.
- [x] **P1 · S** **GitHub Actions CI**: `node --check`, the test suite, Markdown link check, and a headless-browser smoke test of every page. (A Mermaid parse check was dropped; it would need a browser bundle.)
- [x] **P1 · S** **GitHub Pages deployment** from `main`, with a live-demo badge in the README. Live at <https://iiogurt.github.io/Optica_Viva/>; `main` is protected by required CI checks.
- [x] **P1 · S** **Choose a licence**. *MIT (owner decision), with third-party notices for KaTeX and the colour-science data.*
- [x] **P2 · M** **Mobile controls drawer**: a sticky bottom sheet with the controls next to the main canvas on screens < 860 px (A5).
- [x] **P2 · M** **Accessibility**: `role="img"` and live `aria-label` summaries for canvases (e.g. "Strehl 0.44, spot RMS 21 µm"), visible focus styles, `prefers-reduced-motion` to pause animations, contrast audit (A6).
- [x] **P2 · S** **Shareable state**: serialise controls to the URL hash (`#/psf?preset=jwst&band=nir`) plus a "copy link" button (A7).
- [x] **P3 · S** Per-module error boundary with a "report issue" link, and an issue template with a "physics error" label.
- [x] **P3 · S** `CONTRIBUTING.md` split out of the README, plus issue and PR templates. *A code of conduct is deferred until outside contributors arrive.*

### v1.2 Performance

✅ **Released as v1.2.0.** The remaining worker paths are open below; WebGPU is deferred to v1.5.

*Goal: fluid on a Raspberry Pi 4 and on mid-range phones (A4).*

- [x] **P1 · M** Move FFT/PSF work into **Web Workers** with transferable buffers. *Done for the PSF, Zernike and MTF labs (longest freeze 1 s → 16 ms on the Pi).*
- [x] **P2 · M** Extend the worker to the coronagraph, JWST phasing and the ray tracer's OPD/PSF.
- [x] **P2 · M** **Parallel ray casters**: projection, tilt–shift, perspective, depth of field and lensing render in row bands on a pool of up to four workers; the tilt–shift blur stack is cached per focal length in a worker; live-calculation equations are typeset when a drag pauses. *Median freeze while dragging on the Pi: 3.2 s → 0.12 s (tilt–shift), 1.1 s → 0.27 s (DoF), 0.9 s → 0.1 s (projection, lensing), 0.54 s → 0.1 s (perspective).*
- [x] **P2 · M** **Seeing animation in a worker**: the simulation session (phase screen, servo history, long-exposure sum) lives in a compute worker, which streams display-ready frames one request at a time. *Longest freeze on the Pi 1.1 s → 0.22 s.*
- [x] **P1 · S** **Cache pupil rasters** per aperture and size; the JWST raster alone costs 184 ms on the Pi.
- [x] **P2 · M** **Progressive rendering**: low-resolution preview while a slider is dragging, full resolution on release. *Done in the PSF lab (256² preview, then 512²); extend alongside the worker migration.*
- [ ] **P2 · L** *(deferred to the Backlog)* **WebGPU compute path** for FFTs, phase screens and per-pixel ray casting, with CPU fallback. WebGPU now ships in Chrome, Safari 26 and recent Firefox, but Android coverage is incomplete, so the fallback stays mandatory. *Deferred because it can't yet be verified: neither the reference Raspberry Pi 4 (headless Chromium) nor the GitHub-hosted CI runners expose a WebGPU adapter. The worker and the faster FFT already remove the main-thread freezes.*
- [x] **P2 · M** **Faster FFT**: a cache-blocked transpose replaces strided column passes, 1.4× faster at 512² on the Pi. *A real-input FFT was dropped: nearly every PSF field is complex because of its phase, so the half-complex trick rarely applies.*
- [x] **P3 · S** Performance report in CI: `npm run bench` publishes kernel timings to the run summary. *It is informational rather than a failing budget, because shared runners are too noisy for a 25 % threshold.*

### v1.3 Lens-design depth

✅ **Released as v1.3.0 and v1.4.0** (optimiser, tolerancing and MTF vs field shipped in v1.4.0; classic designs, mirrors, the three-mirror anastigmat and the off-axis pupil in v1.17.0). The glass catalogue and decenter/tilt tolerancing followed in v1.18.0; only traced relative illumination remains, in the Backlog.

*Goal: the ray tracer becomes a credible teaching tool for lens design (A9, A10).*

- [x] **P1 · M** **Aspheric surfaces**: conic plus even polynomial sag, with exact intersection by Newton iteration.
- [x] **P1 · M** **Prescription editor**: an editable table of surfaces (R, t, glass, semi-diameter, conic, stop) with validation and undo.
- [x] **P1 · M** **Prescription import/export**: JSON, simple `.len`, and a subset of Zemax `.zmx` (SURF, CURV, DISZ, GLAS, CONI, PARM). This follows the RayOptics and Open Optical Designer approach.
- [x] **P2 · M** **More classic designs** (#113): Tessar, Petzval portrait, telephoto and retrofocus, designed with the built-in optimiser (new `minBfd` back-focus constraint).
- [x] **P2 · M** **Mirrors in the ray tracer** (#114): reflective surfaces (negative-index convention, Zemax `MIRROR` import); the Hubble Space Telescope as designed and with its 1990 flaw, and a classical Cassegrain.
- [x] **P2 · M** **Three-mirror anastigmat** (Korsch type, JWST layout): flat field, conics solved from S_I = S_II = S_III = 0.
- [x] **P2 · M** **Biogon** symmetric wide angle (f/4.5, ±45°) from Bertele's patent example, with model glasses.
- [x] **P2 · M** **Seidel sums per surface** (S_I–S_V and chromatic C_I, C_II) as bar charts. This shows where each aberration originates.
- [x] **P2 · M** **Through-field analysis**: sagittal and tangential field curves and real-ray distortion. *The PSF pupil is now vignetted by the clear apertures (editable Semi-Ø), and MTF vs field (S/T at 10 and 30 lp/mm) is plotted. Traced relative illumination moved to the Backlog.*
- [x] **P2 · S** **Off-axis pupil shape** in the OPD/PSF path: the pupil is sampled in the direction cosines seen from the image point (Debye), so off-axis PSFs and MTFs include the foreshortened, distorted real exit pupil.
- [x] **P3 · L** **Optimiser**: damped least squares on a merit function (spot RMS, EFL target, F/C focus), demonstrated on the achromat.
- [x] **P3 · M** **Monte-Carlo tolerancing**: radius, thickness and index perturbations with refocus compensation and a yield histogram. *Element decenter and tilt followed in v1.18.0, with surfaces traced in their own frames and a per-element sensitivity chart.*
- [x] **P3 · M** **Glass catalogue** (431 SCHOTT, OHARA and CDGM glasses, checked against the catalogue n_d, V_d) with a **glass-map picker** in the prescription editor.

### v1.5 Higher-fidelity rendering

*Goal: remove the remaining phenomenological shortcuts (A9).*

✅ **Released as v1.5.0.** The two open P3 items (spectral scene renderer, smooth ghost irradiance) move to the Backlog.

- [x] **P1 · L** **Real-ray ghost tracing** for flare: sample pupil rays through each two-reflection path, giving aberrated, vignetted ghosts (Hullin 2011 full method). *Includes angle-dependent coating reflectance, TIR, per-pixel aperture gauge and path culling; runs in the worker with draft and refined passes.*
- [x] **P2 · L** **Bokeh from the traced lens**: defocus kernels built from real rays of the chosen prescription, including LoCA rims (magenta and green) and field-dependent cat's eyes. *Default bokeh model; 18 kernels in the worker; validated for size, flux, SA and colour order.*
- [x] **P2 · M** **Diffraction-aware bokeh**: Fresnel edge ripples for small disks via the defocused-PSF FFT path. *Traced pupil + defocus, 5 wavelengths, compared with pure defocus; validated against sinc²(W₀₂₀/λ).*
- [x] **P2 · M** Exact disk kernel in tilt-shift and DoF (shares the v1.1 blur code). *Anti-aliased pillbox from per-row prefix sums, downsampled above r = 8 px; Vogel taps remain only for very large near cards in DoF.*
- [x] **P3 · L** **Spectral scene renderer**: render a whole scene per wavelength through the PSF, the colour-matching functions and the sensor's spectral response. *The spectral camera (`#/spectral`, `js/lib/spectral.js`): 16 bands, the traced lens PSF and lateral colour per band, the CIE observer against a camera with white balance and a fitted matrix (v1.35).*
- [x] **P3 · M** Polychromatic ghosts with dispersion inside the paraxial and real-ray models. *Both models trace each of the 8 wavelengths with its own indices and coating reflectance.*
- [x] **P3 · M** Smooth ghost irradiance: interpolate per-vertex irradiance across the triangles (Hullin's vertex averaging) to remove the < 1 % per-cell steps, and add Fresnel ringing at ghost edges. *Each ghost's defocus W₀₂₀ comes from its rays and matches the paraxial matrices within 2 %; the edge is a pixel-averaged knife-edge pattern (v1.34).*

### v1.6 New laboratories: photography & cinema

✅ **Released as v1.6.0** with the three P1 laboratories. The P2 and P3 laboratories move to v1.8.

| Lab | Content | Priority · effort |
|---|---|---|
| [x] **Polarisation** | Malus's law, wave plates, Brewster reflections, polariser on water, sky polarisation map (Rayleigh), Stokes-vector scene render, birefringent OLPF, stress birefringence (photoelasticity). *Shipped in PRs #28–#29.* | P1 · M |
| [x] **Macro & magnification** | bellows factor, effective f-number, diffraction at N(1+m), focus stacking, working distance. *Pupil magnification, chief-ray ruler render with a 1:1 crop, optimum aperture (PR #30).* | P1 · M |
| [x] **Colour science** | CIE colorimetry, CCT/Duv, CRI (R1–R14) of CIE LED/FL sources, sensor spectral sensitivities, white balance, colour-matrix fitting, metamerism (PRs #31–#32). *TLCI and TM-30 moved to the Backlog.* | P1 · L |

### v1.7 New laboratories: astronomy & space

✅ **Released as v1.7.0** with the two P1 laboratories. The P2 and P3 laboratories move to v1.9.

| Lab | Content | Priority · effort |
|---|---|---|
| [x] **Wavefront sensing** | Shack–Hartmann spots → slopes → reconstructed wavefront; closed-loop AO with noise and an error budget; pyramid sensor with modulation (PRs #37–#38) | P1 · L |
| [x] **Spectroscopy** | prisms vs gratings, resolving power R = mN, blaze, order overlap, slit-limited échelle spectrograph with échellogram (PRs #39–#40). *IFU explained in theory; its simulation moves to the Backlog.* | P1 · L |

### v1.8 New laboratories: photography & cinema II

✅ **Released as v1.8.0** with all seven laboratories.

| Lab | Content | Priority · effort |
|---|---|---|
| [x] **Panorama & parallax** | entrance pupil as the no-parallax point, stitching errors vs rotation centre. *Ray-cast stitch, pupil vs nodal point table (PR #43).* | P2 · M |
| [x] **Anamorphic & cinema lenses** | squeeze factor, oval bokeh, horizontal streak flare, focus breathing metrics, T-stops (PR #44) | P2 · L |
| [x] **Filters & HDR** | ND and graduated ND, exposure fusion, bracketing, dynamic-range stacking (PR #45) | P2 · M |
| [x] **Film & grain** | characteristic (H&D) curve, reciprocity failure, grain vs photon noise (PR #48) | P3 · M |
| [x] **Virtual production** | LED-wall moiré vs camera MTF and pixel pitch, scan-line/refresh interactions with rolling shutter (PR #49) | P3 · M |
| [x] **Stabilisation & shake** | angular-jitter blur, reciprocal rule, IBIS/OIS correction residuals (PR #46) | P3 · S |
| [x] **Human eye** | schematic eye, pupil size vs acuity, Stiles–Crawford effect, why the CoC is d/1500 (PR #47) | P3 · M |

### v1.9 New laboratories: astronomy & space II

✅ **Released as v1.9.0** with all seven laboratories.

| Lab | Content | Priority · effort |
|---|---|---|
| [x] **Interferometry & aperture synthesis** | Young fringes → visibility; u-v coverage of VLTI/EHT-like arrays; dirty beam and CLEAN (PR #55) | P2 · L |
| [x] **Field-dependent PSF** | PSF variation across the field of two-mirror telescopes, nodal aberrations of a misaligned secondary, Hubble's flaw (PR #63) | P2 · M |
| [x] **Detector physics (space)** | inter-pixel capacitance, persistence, cosmic-ray rejection by up-the-ramp fitting, CTI from radiation damage (PR #56) | P2 · M |
| [x] **Starshade** | Fresnel diffraction around a petal-shaped occulter; contrast vs Fresnel number (PR #61) | P3 · L |
| [x] **Astrophotography stacking** | SNR ∝ √N, sky-limited vs read-limited sub-exposures, light pollution (PR #59) | P3 · M |
| [x] **Atmospheric dispersion & ADC** | elongated stellar images vs zenith angle; Risley-prism corrector (PR #57) | P3 · S |
| [x] **Lucky imaging** | frame selection by Strehl from the seeing simulator (PR #58) | P3 · S |

### v1.11 From simple to exact

✅ **Released as v1.11.0** (see *Completed milestones*).

*Goal: a reader without physics training understands what each laboratory shows, and a specialist still reaches the derivation in one click.* The design follows the research on concreteness fading (Fyfe et al. 2014), the spiral curriculum (Bruner 1960), the expertise-reversal effect (Kalyuga et al. 2003) and PhET's implicit scaffolding (Podolefsky et al. 2013): simple models first and honest about their limits, short enough not to slow experts down, and guidance through the simulation rather than long instructions.

- [x] **P1 · M** **Ladder pilot** (PR #68): `idea()`, `rule()`, `liveCalc().say()` and the jump strip in `js/lib/page.js`; depth of field, diffraction & the PSF and atmospheric seeing; `test/ladder.test.mjs` (no symbols and at most 120 words in the idea, 1–3 things to try, a rule with its limits, the result in words).
- [x] **P1 · L** Ladder for the other 36 laboratories, one PR per sidebar group; the test now requires it on every laboratory.
  - [x] Geometric optics, 9 laboratories (PR #69)
  - [x] Wave optics, 5 laboratories (PR #70)
  - [x] Light, sensor & time, 10 laboratories (PR #71)
  - [x] Astronomy & space, the other 10 laboratories, and the physical foundations (PR #72)
- [x] **P2 · M** **Glossary**: one file of one-sentence definitions; terms such as f-number, PSF, Strehl ratio and MTF show them on hover or tap (PR #73).
- [x] **P2 · S** **"Start here" path** on the home page: laboratories ordered from basic (perspective, exposure, depth of field) to advanced (adaptive optics, exoplanet imaging), as a suggestion, not a lock (PR #74).
- [x] **P3 · S** Catalogue entries in the same order: plain description, example, explanation, equation (PR #75).

### v1.12 Missions: optics for real tasks

✅ **Complete** (released in v1.12.0 and v1.13.0).

*Goal: show why the physics matters by solving real tasks.* A mission is a guided page with a goal: the reader enters their equipment and situation, the page combines several laboratory models, recommends settings with the reason for each, and links to the laboratories involved. It follows the simple-to-exact ladder.

- [x] **P1 · M** Mission framework (`missionStep()` in `js/lib/page.js`, `#/mission-<id>`): inputs, steps that each cite a model and a laboratory, a summary of recommended settings, a "Missions" group in the sidebar and on the home page (PR #79).
- [x] **P1 · M** **Photograph the Milky Way** (PR #79): longest untrailed exposure (500 and NPF rules), aperture vs corner coma and vignetting, ISO invariance, sky brightness, number of frames to stack.
- [x] **P1 · M** **Image Jupiter from your garden** (PR #80): critical f-ratio for the pixel size, seeing and lucky-imaging frame rate, atmospheric dispersion vs altitude, rotation limit on capture length.
- [x] **P2 · M** **Portrait session** (PR #85): flattering distance, focal length, depth of field across the face, background blur, light-source size and shadow softness.
- [x] **P2 · M** **Total solar eclipse** (PR #86): safe filters, exposure ladder from Baily's beads to the outer corona, HDR merge.
- [x] **P2 · S** **Film under LED light and on an LED volume** (PR #87): shutter angle vs flicker, LED-wall moiré distance.
- [x] **P2 · M** **Choose a camera or telescope** (PR #88): compare formats or apertures by resolution, light and depth of field through the equivalence laws.
- [x] **P2 · M** **Design an Earth-observation satellite** (PR #89): orbit, focal length and pixels → ground sample distance, MTF, smear and TDI stages.
- [x] **P3 · M** **Plan an exoplanet observation** (PR #90): contrast, inner working angle, coronagraph or starshade, integration time.
- [x] **P3 · S** **Security camera or drone survey** (PR #91): pixels on target for detection/recognition, motion blur, rolling shutter.

### v1.13 New laboratories: light, water and worlds

✅ **Complete** (released in v1.12.0 and v1.14.0).

| Lab | Content | Priority · effort |
|---|---|---|
| [x] **Lighting** (PR #81) | inverse-square falloff, shadow softness from source size (umbra/penumbra), Lambertian and specular reflection, catchlights, flash guide numbers | P1 · M |
| [x] **Exoplanet transits** (PR #82) | light-curve depth (Rp/R★)², limb darkening, duration, photometric noise budget | P2 · M |
| [x] **Earth observation from orbit** (PR #83) | ground sample distance, push-broom and TDI, atmospheric haze and adjacency, system MTF | P2 · M |
| [x] **Underwater photography** (PR #94) | spectral absorption with depth, flat vs dome ports (magnification, distortion, virtual image), backscatter | P2 · M |
| [x] **Computational photography** (PR #97) | multi-frame night mode and burst super-resolution, synthetic portrait blur from depth and its artefacts | P2 · L |
| [x] **Autofocus** (PR #96) | phase detection with split pixels, contrast detection, focus hunting | P3 · M |
| [x] **Interference filters on fast optics** (PR #95) | narrowband filter blue-shift with angle of incidence, bandpass vs f-ratio | P3 · S |

### v1.14 Your own gear and real images

✅ **Released as v1.15.0** except the validation against manufacturer curves, which waits for a usable data source.

- [x] **P1 · L** **Test your own gear** (PR #100, processed locally, never uploaded): slanted-edge MTF (ISO 12233), vignetting from a flat field, distortion from a grid, lateral colour.
- [x] **P2 · M** **Real equipment presets** (PR #102): sensors, phones and telescopes with focal lengths, apertures and pixel sizes, shared by all laboratories and missions.
- [x] **P2 · M** **Phenomena in the wild** (PR #104): a gallery of real images explained by the laboratories (Hubble before and after 1993, JWST spikes, the EHT ring, rolling-shutter propellers, the green flash), public-domain or CC BY with attribution in THIRD_PARTY_NOTICES.md.
- [x] **P2 · M** **Misconception checks** (PR #103): predict-then-reveal questions built on physics-education research (half-covered lens, f-number and depth of field, ISO and noise).
- [ ] **P3 · M** **Validation against measurements**: simulated MTFs compared with published manufacturer curves for a few lenses.

### v1.20 3-D views

✅ **Complete**: the engine and four views in v1.20.0; colour, depth of field, projections, lensing, interferometry, Earth observation, transits, starshade, bokeh, flare, the ray tracer's additions, the seeing screen and the coronagraph in v1.21–v1.23.

*Goal: show in three dimensions what flat diagrams can only hint at (skew rays, tilted planes, orbits, polarisation states, colour solids), with pleasant, light graphics that stay fluid on a Raspberry Pi 4.*

Engine: `js/lib/gl3d.js`, dependency-free WebGL 2 (orbit camera, glass with a Fresnel rim, glowing anti-aliased lines, labels, PNG export, rendering only on change, a message instead of a view without WebGL 2); geometry in `js/lib/mesh3d.js`. Headless Chromium gets WebGL 2 from SwiftShader for the smoke test and screenshots.

Audit of the existing 2-D spatial views (17 figures): all render without errors. Long captions ran into drawings and under the export buttons (fixed, #127), thin elements' glass names overlapped in the ray tracer (fixed, #127), and the tilt–shift side view mixes a true-scale image space with log object distances, which a 3-D view explains better.

Candidates, in order of how much the third dimension adds:

- [x] **P1 · M** **Ray tracer**: glass elements as solids, mirrors, the stop and the sensor, with real skew rays on axis and at the chosen field (#128). *Since then: rays coloured by wavelength (F·d·C or 7 λ, following the Wavelengths control), the tangential and sagittal foci of the field marked as short focal lines, and rays stopped by a clear aperture drawn dim red, ending where they are stopped.*
- [x] **P1 · M** **Tilt–shift / Scheimpflug** (#131): at true scale in the camera, the sensor, lens and focus planes meeting in the Scheimpflug line, with the hinge line at J = f / sin α; and the plane of focus with its depth-of-field wedge over the toy town.
- [x] **P1 · M** **Polarisation** (#130): the electric field along the beam through each polariser and wave plate (flat waves, helices, ellipses, with the unpolarised share as a ring), and the Poincaré sphere with the state after each element.
- [x] **P1 · S** **Wavefronts and PSFs as surfaces** (#129): the Zernike wavefront over a round pupil next to its PSF's log relief, and the PSF laboratory's star image as a relief in its own colours (JWST's six spikes in near-infrared colour). *The seeing laboratory got its phase screen too: the band the pupil sweeps as a relief in waves, the pupil, and the residual wavefront above it at the same scale.*
- [x] **P2 · M** **Depth of field**: at true scale, the camera's view frustum (the photograph's sensor, height and shifted framing), the plane of focus, the sharp zone as a glass slab and the cards coloured by their blur.
- [x] **P2 · M** **Projections**: the sphere of directions (radius f) with the Tissot circles, the image plane tangent to it at the axis, each circle's image where the projection puts it, and the sensor's field outlined on the sphere.
- [x] **P2 · M** **Gravitational lensing**: the light path of every image (solved from the lens equation) from the source past the lens galaxy to the telescope, the planes at their comoving distances, critical curves and caustics on them, and the Einstein ring as a double cone; angles exaggerated × 40 000.
- [x] **P2 · M** **Interferometry**: the Earth turning under the source (an hour-angle slider), the stations that see it, and each baseline projected onto the u-v plane facing the source, tracing its track; local arrays enlarged. The 3-D projection reproduces the 2-D coverage point for point.
- [x] **P2 · M** **Orbits**: Earth observation (a true-scale patch of the curved Earth with the orbit, the fan of view, the detector line's footprint and the strip imaged in the last minute) and exoplanet transits (the star, the tilted orbit, the cylinder of sight lines through the star, the transit chord and the impact parameter, at true scale).
- [x] **P2 · S** **Colour science**: the colour solid in CIE xyY (the optimal colours under the chosen light, adapted to D65), with the sRGB, Display P3 or Rec. 2020 gamut and the 14 test colours. *A perceptual (CIELAB) version and gamut volumes remain.*
- [x] **P3 · M** **Starshade and coronagraph**: the starshade (the petals, the true separation with the across-the-line-of-sight scale enlarged by a round factor, the starlight, the line of sight at the inner working angle and the computed shadow on the telescope's plane) and the Lyot coronagraph (a 4f relay along the beam with the computed field on the pupil, the focal plane under the occulting mask, the Lyot plane inside the stop and the final image; the starlight stops at the mask, the planet's reaches its image).
- [x] **P3 · M** **Bokeh and defocus**: real rays round the iris from a background point on axis and one in the corner through the traced lens, crossing in front of the sensor; the traced footprints (iris shape on axis, cat's eye in the corner) on the sensor and enlarged beside it.
- [x] **P3 · M** **Flare**: real-ray ghost paths bouncing between surfaces inside the lens. *The three brightest ghosts for the sun's position (ranked by mean irradiance from a ray grid through every path), their exact paths, their spots on the sensor and the faint image-forming light.*

### v1.27 Sky and waves: visual showpieces

*Goal: new physics that is beautiful to look at and still computed from first principles, chosen after the October 2026 research round (comparable tools: 2-D ray-optics sandboxes, browser spectral path tracers, explorable essays). Order agreed with the owner: the atmospheric-optics laboratory, a live wave simulation, then a comparison mode for every page.*

- [x] **P1 · L** **Halos, rainbows & glories** (`#/atmospheric`): Monte-Carlo rays through hexagonal ice prisms (random, plate and column orientations, Fresnel and total internal reflection, the dispersion of ice) for the 22° and 46° halos, sundogs, parhelic circle, tangent and circumzenithal arcs; exact Lorenz–Mie scattering by water drops (16 wavelengths, the solar disc) for rainbows with supernumerary bows, fogbows, glories and coronas.
- [x] **P1 · L** **Live wave simulation** (`#/waves`): a 2-D FDTD solution of Maxwell's equations, animated: slits, a grating, an edge, a round obstacle, a glass surface, a lens and a thin film, as field or time-averaged brightness, with the screen compared against the Huygens–Fresnel integral. *It runs on the CPU in a compute worker (280 × 190 cells): WebGL 2 float render targets are not guaranteed on the Raspberry Pi 4. A GPU path stays in the backlog.*
- [x] **P1 · M** **Comparison mode**: two states side by side ("f/2 against f/8") on every page: a *Compare* button opens two embedded copies with the current settings, each adjustable, with copy A → B and B → A. *Each copy runs its own workers, so heavy pages are slower while comparing on the Raspberry Pi 4.*
- [x] **P2 · L** **Spectral 3-D optics bench** (`#/bench`): forward photon tracing per wavelength with the real Sellmeier glasses through a prism, a lens and a glass ball onto a screen, shown in a 3-D bench. *Runs on the CPU workers and paints the caustic onto the screen mesh; full path-traced images of gems and of a whole prescription stay in the backlog (they need float render targets or WebGPU).*
- [x] **P2 · L** **Black-hole imaging** (`#/blackhole`): exact Schwarzschild light paths, the thin-disk image with its lensed far side and photon ring, redshift and beaming, M87* and Sgr A* at the EHT's resolution, and light paths in 3-D. *Spin (Kerr) and a reconstruction from the EHT's real u-v coverage stay in the backlog.*
- [x] **P2 · M** **Photon-by-photon mode** for the noise, stacking, film and detector pages: photons arrive one at a time and shot noise builds up visibly. *Done on the noise page, sub by sub on the stacking page (`js/lib/photons.js`) grain by grain on the film page and electron by electron up the detector page's ramp.*
- [x] **P2 · M** **Live webcam mode**: a page's physics (seeing, bokeh, aliasing, rolling shutter) applied to the camera feed, on the device only. *Done for the rolling shutter (`#/motion`) and for aliasing, moiré and Bayer false colour (`#/sampling`), and for seeing (`#/seeing`, G-tilt maps and short-exposure blur from `js/lib/shimmer.js`), on a shared frame grabber (`js/lib/camera.js`), and for bokeh (`#/bokeh`, the frame convolved with the pupil kernel by `js/lib/cambokeh.js`).*
- [x] **P3 · S** 3-D view in the halo laboratory: a hexagonal crystal with the exact ray paths of the 22° and 46° halos and the circumzenithal arc, in red and blue light.
- [x] **P3 · S** Decimal commas in German, French and Spanish: translated sentences and notes, readouts, sliders, chart ticks, 3-D labels and equations. *Numbers some canvases draw directly still use points.*

### v1.36 Presentation

*Goal: show the simulations as well as they are computed. From a visual review of the home page, four laboratories, the gallery and a phone view in November 2026; order agreed with the owner (2026-11-10): the first three items first.*

- [x] **P1 · S** **Vendored typefaces**: Fraunces, Inter and JetBrains Mono are served from the site (`vendor/fonts/`), with a true italic for Fraunces. No request leaves the page any more.
- [x] **P1 · M** **Stage-first laboratory layout**: the picture and its controls start on the first screen and the page tools take one row. *From 1600 px the idea, the things to try, the intuition check and the tour are a column beside the simulation; below that they stay above it in a shorter block (three columns would shrink the picture by a third).*
- [x] **P1 · M** **Chart redesign**: legends outside the plot area, a hover readout on every chart, and any figure enlarged to the window on demand. *The readout is linked to the picture on the PSF, black-hole, depth-of-field and MTF pages, and the lensing page maps a pointed image-plane point back to the source plane (`st.hover`, `st.mark`, `st.over` in `js/lib/ui.js`); other pages can follow.*
- [x] **P1 · L** **Image pipeline**: one shared path that renders at device pixels, shows a fast preview and refines when idle, with one tone curve and dithering. *`js/lib/pixels.js` (Catmull–Rom sampling, a tone curve with a soft toe, an sRGB table, dithering, a half-resolution preview refined in slices) draws the PSF, pupil and black-hole pictures; the black hole is traced again at the canvas's resolution with 2×2 rays per pixel. `paintMap` (a field through a colour table, with masks whose outer edge is sharpened) draws the Zernike, ray-tracer, coronagraph, lucky-imaging and interferometry pictures. Since then also the halos, corona and glory (the round ones now evaluated exactly at every pixel, averaged over its width), the lensed galaxy (traced again at device pixels), the starshade's shadow and the field-PSF mosaic and map. Other laboratories can move to it when they are next changed; animations such as seeing keep the browser's scaling, which is fast enough per frame. Wide-gamut output moved to the backlog.*
- [x] **P2 · M** **Live home page**: a picture of the real render on every card, a few featured laboratories shown large, and a hero that can be dragged. *Card pictures are snapshots captured from the running laboratories (`npm run thumbs`, 400 × 250 WebP, about 6 KB each, loaded as the page scrolls); on phones the picture sits beside the text. The black hole, the PSF and the halos are featured. The hero's spectrum is 90 thin rays whose colours add up to white, and dragging sideways turns the prism.*
- [x] **P2 · M** **Motion**: tween between parameter states and animate page changes, respecting reduced motion. *In a guided tour, Next glides each slider to its new value (about ½ s, in slider position so logarithmic controls move evenly; `setControl(key, v, { animate: true })`), with the page recomputing on the way; the reader's own input stops it. A new page fades and rises into place. Both are off with reduced motion. Cross-fading a picture between two computed states remains possible later.*
- [x] **P2 · L** **3-D materials**: glass with reflections and edge highlights, soft shadows, label collision avoidance, tighter framing. *Done: glass reflects a soft procedural studio weighted by Schlick's Fresnel for n = 1.5 (bright rims edge-on, clear face-on), opaque surfaces get a faint Fresnel reflection, and labels are placed without overlaps (moved a line or two with a leader, or left out). Soft shadows and tighter framing moved to the backlog.*
- [x] **P3 · M** **Phone layout**: the picture pinned above the controls sheet. *Opening the sheet fixes the lab's first picture to the top of the screen (a placeholder keeps the page still) and fits the sheet below it; it stays while the page scrolls and is placed again when the screen turns. Checked by the smoke test on three pages.*
- [x] **P3 · M** **A real flare scene**: a procedurally rendered high-dynamic-range scene instead of the flat landscape. *`js/lib/flarescene.js`: a dusk sky with the forward-scattering glow round the sun (it follows the dragged sun), thin clouds lit from below, three ridges fading into the haze, and a lake that mirrors them with ripples and a glitter path; linear radiance through one filmic tone curve, drawn at device pixels. The ghosts and the sunstar are added on top unchanged. The ghosts are still added in display values; adding them in linear light before the tone curve would need their calibration redone.*

### v1.45 Mirages

- [x] **P2 · L** **Mirages laboratory** (`#/mirage`): exact rays in stratified air over a hot road, a cold sea and a Fata Morgana inversion, with the Earth's curvature; the picture from the transfer curve, the side view of the rays and the temperature profile. *From the backlog's "further phenomena"; shimmer (moving warm parcels) and the green flash (dispersion) are left for later.*

### v1.46 Pool caustics

- [x] **P2 · M** **Pool caustics & apparent depth** (`#/caustics`): the bright net on a pool floor traced ray by ray through a moving wavy surface, the depth where it is sharpest, and astigmatic apparent depth. *From the backlog's "further phenomena"; diffraction at the caustics (catastrophe optics) and the Sun's size are left out.*

### v1.47 Halation

- [x] **P2 · M** **Halation & diffusion filters** (`#/halation`): the red ring of film without its backing, from total reflection in the base, and a Pro-Mist filter's haze, on a night street. *From the backlog's "further phenomena" (diffusion filters and film halation).*

### v1.48 Sky colours

- [x] **P2 · M** **Sky colours & sunsets** (`#/sky`): Rayleigh, haze and ozone, single scattering in a round atmosphere, the colour of the Sun, air mass, the Earth's shadow. *Answers the catalogue's "Rayleigh scattering & the blue sky" and "Extinction & airmass". Multiple scattering (which brightens the horizon and twilight) is left for later.*

### v1.49 Lens corrections

- [x] **P2 · M** **In-camera lens corrections** (`#/corrections`): straightening, brightening and realigning in software, and what the corners lose in detail, field and signal-to-noise. *From the backlog's "further phenomena".*

### v1.50 Infrared & ultraviolet

- [x] **P2 · M** **Infrared & ultraviolet photography** (`#/irphoto`): the Wood effect, dark skies and black water in infrared, a flower's ultraviolet bullseye, and the infrared focus shift of an achromat. *From the backlog's "further phenomena". Measured spectra (leaves, sensors, dyes) would replace the representative curves.*

### v1.51 Satellite trails

- [x] **P2 · M** **Satellite trails & stacking** (`#/trails`): trails across a deep-sky stack and their removal by the median and by κσ-clipping, with the noise each method costs. *From the backlog's "further phenomena".*

### v1.52 Stereoscopic 3-D

- [x] **P2 · M** **Stereoscopic 3-D** (`#/stereo`): interaxial, convergence and screen size; where the audience sees each object; divergence, depth budget and roundness; a two-camera anaglyph. *From the backlog's "further phenomena".*

### v1.53 HDR displays

- [x] **P2 · M** **HDR displays: PQ & HLG** (`#/hdrdisplay`): SDR gamma, PQ and HLG transfer functions, banding of a dark ramp per coding, code steps against the 1 % threshold, and the light levels of cinema, television and phone screens. *From the backlog's "further phenomena".*

### v1.54 LIGO

- [x] **P2 · M** **LIGO: light at the quantum limit** (`#/ligo`): shot noise against radiation pressure, the standard quantum limit, phase and frequency-dependent squeezing, and a binary inspiral in simulated whitened output with its constant-Q map and SNR. *From the backlog's "further phenomena".*

### v1.55 Radial velocities

- [x] **P2 · M** **Radial velocities: weighing planets with light** (`#/rv`): a synthetic echelle spectrum, the photon-noise limit and its Monte-Carlo check, rotation and resolving power, and the planets it reveals, from 51 Pegasi b to Earth. *From the backlog's "further phenomena".*

### v1.56 Laser links

- [x] **P2 · M** **Laser links across the solar system** (`#/lasercom`): the beam's gain and footprint, the link budget in decibels, photon-counting pulse-position modulation and its capacity, and the data rate against distance next to radio, with the LLCD and DSOC records. *From the backlog's "further phenomena".*

### v1.57 Star trackers

- [x] **P2 · M** **Star trackers: finding your way by the stars** (`#/startracker`): star counts and the limiting magnitude, sub-pixel centroids of a defocused spot and the S-curve, smear while turning, and the pointing and roll errors. *From the backlog's "further phenomena".*

### v1.58 Phase angle & sun glint

- [x] **P2 · M** **Phase angle & sun glint** (`#/glint`): Lambert, Lommel–Seeliger and ocean spheres at any phase angle, phase curves with the measured Moon, and Cox–Munk sun glint seen from orbit. *From the backlog's "further phenomena".*

### v1.59 Airglow & zodiacal light

- [x] **P2 · M** **Airglow & zodiacal light: the darkest sky** (`#/nightsky`): the whole night sky from Leinert's zodiacal table and van Rhijn airglow with extinction, and the faint stars a brighter sky costs. *From the backlog's "further phenomena". Brocken spectres are already covered by the glory in* Halos, rainbows & glories*, and planetary-imaging sampling by the mission* Image Jupiter from your garden.

### v1.60 Microlensing

- [x] **P2 · L** **Microlensing: finding planets with gravity** (`#/microlensing`): caustic maps, the lensed images, finite-source light curves of a star with a planet and a season of Roman-like photometry with the detection Δχ². *From the backlog.*

### v1.61 Thermal focus shift

- [x] **P2 · M** **Thermal focus shift & athermal design** (`#/thermal`): a camera lens in its barrel or a Hubble-like telescope on its truss against temperature, with SCHOTT's dn/dT, the air-to-vacuum shift, the athermal chart and the tolerance of each truss material. *From the backlog.*

### v1.62 Light-field camera

- [x] **P2 · M** **Light-field camera: focus after the shot** (`#/lightfield`): a ray-traced 4-D light field through a microlens array, shift-and-add refocusing with click-to-focus, synthetic aperture and viewpoint, the raw sensor, the epipolar-plane image and the resolution-for-focus trade. *From the backlog.*

### v1.63 Laser speckle & coherent imaging

- [x] **P2 · M** **Laser speckle & coherent imaging** (`#/speckle`): speckle of a rough printed surface by Fourier optics, its statistics and grain size, reduction by diffusers, polarisation, extended sources and pixels, and coherent against incoherent imaging. *From the backlog ("coherent imaging mode"), as a laboratory of its own rather than a mode of the PSF page.*

### v1.64 Haze & aerial perspective

- [x] **P2 · M** **Haze & aerial perspective** (`#/haze`): Koschmieder's law with Rayleigh scattering from first principles and Ångström haze, the Sun's direction, a polarising filter and an infrared camera. *From the backlog, as a laboratory of its own rather than inside the depth-of-field scene.*

### v1.65 Zoom lenses

- [x] **P2 · M** **Zoom lenses: moving groups** (`#/zoom`): a four-group parfocal zoom with its compensator cam, traced rays, constant aperture, the view through it and the focus error when the cam is wrong. *From the backlog.*

### v1.66 Colour fidelity and gamut (TM-30)

- [x] **P3 · M** **CIE 2017 fidelity Rf and ANSI/IES TM-30** in the colour-science laboratory (`#/colour`): 99 colour evaluation samples in CAM02-UCS, the gamut index Rg, chroma and hue shifts in 16 hue bins and the colour vector graphic, for the same light as the CRI. *From the backlog. Reproduces the colour-science reference values for CIE FL1, FL2 and a test spectrum. TLCI-2012 stays in the backlog: the EBU publishes the standard camera curves (Tech 3355, Appendix 5) and free software, but no terms were found that allow copying the tables into this MIT-licensed repository; the owner decides.*

### v1.67 TLCI-2012

- [x] **P3 · M** **Television Lighting Consistency Index** in the colour-science laboratory: the EBU standard camera and display, 18 ColorChecker patches, CIEDE2000 and Qa, with the chart as the camera codes it, all from the tables of EBU Tech 3355. *From the backlog, after the owner approved using the EBU's tables (2026-11-18). Not included: the colourist's advice table and TLMF-2013 for mixed lights.*

### v1.68 TLMF and the colourist's advice

- [x] **P3 · S** **TLMF-2013 and the colourist's advice table** (`#/colour`): a second light matched against the first with the camera balanced to it, all 24 patches scored; the advice table of corrections per hue sector, as in Tech 3355. *From the backlog. The advice table for CIE FL1 agrees in direction everywhere with the document's daylight-tube example.*

### v1.69 Traced relative illumination

- [x] **P3 · M** **Relative illumination traced through real lenses** (`#/vignetting`): the transmitted bundle's area at each field angle (bisection on its outline) and the real image height, from energy conservation; element diameters and stopping down separate mechanical vignetting from the natural falloff. *From the backlog (v1.3). Agrees within 1.2 % with the image-space direction-cosine method; reduces to cos⁴ for a slow narrow-field lens.*

### v1.70 Integral-field spectroscopy

- [x] **P3 · L** **Integral-field spectroscopy** (`#/ifu`): a rotating disk galaxy through seeing and an image slicer onto a detector, the cube rebuilt from the frame, and maps of Hα flux, velocity and dispersion with the spectrum of any spaxel. The slice is the slit (R and the slit effect), beam smearing, the detector budget, [N II] blending. *From the backlog (v1.7). Validated by flux conservation, recovery of the beam-smeared velocity field, widths in quadrature with an arc-calibrated profile and the 1/√N precision limit.*

### v1.71 Real starshade petals

- [x] **P3 · M** **Starshade petals in two dimensions** (`#/starshade`): the exact Fresnel field of the binary outline from its edge integral, petal errors (a turned petal, wider edges, a petal slid along its axis), the shadow over the aperture and the telescope's image of the leaked starlight. *From the backlog (v1.9). Agrees with the Bessel series of the petal terms to 10⁻¹² in field and, on the axis and in azimuthal mean, with the radial model; Bessel J₀ made accurate to 10⁻¹².*

### v1.72 Catalogue: print, references, symbol legends

- [x] **P3 · S** **Print or save a catalogue group as PDF** (`#/catalogue`): every entry opened, a light print style sheet without the site's chrome, headings kept with their text, a laboratory's references printed once per group, the group's link and date. *From the backlog (catalogue explorer). The browser's print dialogue makes the PDF; checked in print media by the smoke test.*
- [x] **P3 · S** **References for every catalogue entry**: the simulating laboratory's references (copied by `scripts/labrefs.mjs`, kept current by `npm run check`), or further reading for the group. *Per-entry primary sources stay in the backlog.*
- [x] **P3 · M** **Symbol legends for every equation** (`js/lib/phenomena-symbols.js`): 975 symbols for 258 entries; a test checks that each occurs in its equation and renders.

### v1.73 Field maps from real rays

- [x] **P3 · M** **Real-ray Zernike maps across the field** (`#/fieldpsf`, `js/lib/fieldtrace.js`): exact traces through Hubble's mirrors or a three-mirror anastigmat with JWST's first-order layout, a 28-term Zernike fit at 11 × 11 field points, a full-field display of astigmatism and coma, and the terms against field angle. Checked against nodal aberration theory (coefficients to about 1 %, nodes to 0.01′) and the fifth-order scaling laws. *From the backlog (v1.9 field-dependent PSF). Off-axis, folded designs from published prescriptions stay in the backlog.*

### v1.74 Starshade edge ripple

- [x] **P3 · M** **Random ripple along every petal edge** (`#/starshade`): a power-law spatial spectrum with a chosen RMS and random draw, the exact shadow and image, and the leak per ripple period from first-order perturbation theory (checked against the exact edge integral to 0.2 %; it peaks at λz/(a+b)). *From the backlog (v1.9 starshade).*

### v1.75 Optimised starshade profile

- [x] **P3 · M** **A starshade profile optimised by linear programming** (`#/starshade`, `js/lib/lp.js`): the darkest monotone profile of a chosen size over the telescope and 400–1000 nm, bent no more sharply than the hypergaussian, with constraint generation and an independent check by the radial integral. *From the backlog (v1.9 starshade). The real-petal panels keep the hypergaussian.*

### v1.76 Real petals with the optimised profile

- [x] **P3 · S** **The optimised profile in the real-petal panels** (`#/starshade`): exact shadow, petal errors and image for any tabulated profile, with panel boundaries at its nodes; checked against the radial integral and the Bessel series. *Follows v1.75.*

### v1.77 Sunlight glinting off starshade edges

- [x] **P3 · M** **Edge glint** (`#/starshade`): rounded petal edges reflecting the Sun towards the telescope, in geometrical optics with the Sun's disc; spots, their image and their brightness relative to a Sun-like star; checked by a brute-force torus and by conservation over the Sun's azimuth. *From the backlog (v1.9 starshade).*

### v1.78 Knife-edge diffraction and the optimised shade in 3-D

- [x] **P3 · S** **Diffraction of sunlight at the petal edges** (`#/starshade`): Keller's half-plane coefficient, checked against Sommerfeld's exact solution; edges facing and away from the Sun. *Follows v1.77.*
- [x] **P3 · S** **The optimised shade in the 3-D view**, with its own inner working angle and shadow (#357).

### v1.79 Pinhole camera

- [x] **P3 · M** **Pinhole camera** (`#/pinhole`): exact Fresnel pattern, closed-form transfer function with contrast reversal, the sharpest pinhole by three measures against Rayleigh's rule, exposure, and a photographed chart. *From the catalogue's unsimulated entries; next from that list: Gaussian beams, laser guide stars and the cone effect, Fresnel zone plates and Talbot self-imaging.*

### v1.80 Gaussian laser beams

- [x] **P3 · M** **Gaussian laser beams** (`#/gaussbeam`): q-parameter through a lens, the focal shift, Gouy phase, M², and the Fresnel integral as a live check, with aperture rings. *From the catalogue's unsimulated entries; next: laser guide stars and the cone effect, Fresnel zone plates and Talbot self-imaging.*

### v1.81 Laser guide stars and the cone effect

- [x] **P3 · M** **Laser guide stars & the cone effect** (`#/lgs`): the error from the structure function (piston and tilt removed), checked against Noll and phase screens; d₀, Strehl against laser height and telescope size. *From the catalogue's unsimulated entries; next: Fresnel zone plates and Talbot self-imaging.*

### v1.82 Zone plates and Talbot images

- [x] **P3 · M** **Zone plates & Talbot images** (`#/zoneplate`): exact zone sums, efficiencies 1/π² and 4/π², chromatic focus; Talbot carpets from diffraction orders, exact against paraxial. *From the catalogue's unsimulated entries, which now has none left in the wave-optics group.*

### v1.83 Sensor (red-dot) flare

- [x] **P3 · M** **Sensor (red-dot) flare** (`#/sensorflare`): microlens grating orders, the round trip to the IR-cut filter, discs drawn exactly per wavelength, N = p/λ for separate dots, why they are red, absorbing filters and the Sun's disc. *From the catalogue's unsimulated entries; next candidates there: waveplates and circular polarisers, nulling interferometry, the green flash.*

### v1.84 Nulling interferometry

- [x] **P3 · M** **Nulling interferometry** (`#/nulling`): transmission maps of a Bracewell pair, a line of four and the chopped X-array; stellar leakage (θ², θ⁶), random piston and amplitude errors, chromatic phase shifts, an Earth's thermal contrast and its signal as the array turns. *From the catalogue's unsimulated entries; next candidates there: waveplates and circular polarisers, the green flash, zodiacal light.*

### v1.85 The green flash

- [x] **P3 · M** **The green flash** (`#/greenflash`): rays from the eye to space through a spherical layered atmosphere at several colours, extinction along each ray, the setting Sun drawn in 16 wavelengths, the last seconds of light and their colour; warm sea and inversion layers. *From the catalogue's unsimulated entries; next candidates there: waveplates and circular polarisers, zodiacal light, the Purkinje shift.*

### v1.86 The Purkinje shift

- [x] **P3 · M** **The Purkinje shift** (`#/purkinje`): scotopic and photopic sensitivities, CIE 191 mesopic photometry, S/P ratios of common lights, the ColorChecker as light fades and the street-lighting consequences. *From the catalogue's unsimulated entries; next candidates there: waveplates and circular polarisers, zodiacal light, the contrast sensitivity function.*

### v1.87 Contrast sensitivity and Mach bands

- [x] **P3 · M** **Contrast sensitivity & Mach bands** (`#/csf`): Barten's model against reference values, a Campbell–Robson chart scaled to the viewing distance, Mach bands from lateral inhibition and edge acutance. *From the catalogue's unsimulated entries, which now has none left in the perception group; next candidates: waveplates and circular polarisers, zodiacal light, aspheric surfaces.*

### v1.88 Waveplates and circular polarisers

- [x] **P3 · M** **Waveplates & circular polarisers** (`#/waveplates`): quartz and MgF₂ dispersion, zero-order, multi-order and achromatic quarter-wave plates on the Poincaré sphere, the circular polariser in front of a beam splitter and a mirror. *From the catalogue's unsimulated entries; next candidates there: polarisation aberrations, zodiacal light, aspheric surfaces.*

### v1.89 Aspheres and the sine condition

- [x] **P3 · M** **Aspheres & the sine condition** (`#/aplanat`): spherical (both ways round), plano-hyperbolic and bent one-conic aplanatic singlets traced exactly, Conrady's OSC against traced coma, the aplanatic points of a sphere. *From the catalogue's unsimulated entries, which now has none left in the monochromatic-aberration group; next candidates: polarisation aberrations, zodiacal light, lens hoods.*

### v1.90 Lens hoods

- [x] **P3 · M** **Lens hoods** (`#/hood`): the lit share of the front glass for every source direction, the longest round hood that clears the corners, petal hoods cut to the frame; and the zodiacal-light catalogue entry linked to the night-sky laboratory. *From the catalogue's unsimulated entries; next candidates there: total internal reflection, dust on optics and sensors, polarisation aberrations.*

### v1.91 Dust on the sensor

- [x] **P3 · M** **Dust on the sensor** (`#/dust`): Fresnel shadows of specks on the cover glass averaged over the cone of light, why dust shows when stopping down, and dust on the front lens. *From the catalogue's unsimulated entries; next candidates there: total internal reflection, surface-roughness scatter, polarisation aberrations.*

### v1.92 Scatter from surface roughness

- [x] **P3 · M** **Scatter from surface roughness** (`#/scatter`): a random polished surface, the light it scatters by FFT of a phase screen, total integrated scatter and the Rayleigh–Rice BSDF, and why mirrors need a finer polish than lenses. *From the catalogue's unsimulated entries; next candidates there: total internal reflection, polarisation aberrations, field flatteners.*

### v1.93 Total internal reflection

- [x] **P3 · M** **Total internal reflection** (`#/tir`): the critical angle, the TIR phases and Fresnel's rhomb, frustrated TIR across an air gap, and the exit pupils of Porro prisms in N-BK7 and N-BAK4. Completes the catalogue's stray-light group. *Next candidates from the catalogue: polarisation aberrations, field flatteners, floating elements, the sensor entries (blooming, EMCCDs, back-side illumination, time-delay integration).*

### v1.94 Field flatteners

- [x] **P3 · M** **Field flatteners** (`#/flattener`): the Petzval sum and a lens near the image that cancels it, traced exactly on the Hubble Ritchey–Chrétien layout over ±0.1°: spot diagrams on a flat sensor, field curves, and the distortion, focal-length change and lateral colour it costs. *Next candidates from the catalogue: polarisation aberrations, floating elements, the sensor entries (blooming, EMCCDs, back-side illumination, time-delay integration).*

### v1.95 Electron-multiplying CCDs

- [x] **P3 · M** **Electron-multiplying CCDs** (`#/emccd`): the gain register and its excess-noise factor, the Erlang output distribution, photon counting with coincidence correction, and simulated stacks of a faint galaxy against an ordinary CCD. *Next candidates from the catalogue: polarisation aberrations, floating elements, blooming and smear, back-side illumination.*

### v1.96 Exposure metering & sunny 16

- [x] **P3 · S** **Exposure metering & sunny 16** (`#/metering`): reflected-light meters (average, centre-weighted, spot) against an incident meter on illustrative scenes, the photograph each gives, the grey card they agree on (πK/C), and the sunny-16 rule against Kodak's daylight table. Also links the catalogue's *Time-delay integration* entry to `#/earthobs`. *Next candidates from the catalogue: polarisation aberrations, floating elements, blooming and smear, back-side illumination, pointing jitter, 3:2 pulldown.*

### v1.97 Frame-rate conversion & 3:2 pulldown

- [x] **P3 · S** **Frame-rate conversion & 3:2 pulldown** (`#/pulldown`): the 3:2 cadence and telecine fields, NTSC and PAL timing, and the retinal image of a tracked pan for 3:2, 5:5 on 120 Hz, the cinema's double flash, PAL 2:2 and native 60p. *Next candidates from the catalogue: polarisation aberrations, floating elements, blooming and smear, back-side illumination, pointing jitter.*

### v1.98 Pointing jitter

- [x] **P3 · S** **Pointing jitter** (`#/jitter`): random jitter, vibration and drift convolved with the Airy pattern by FFT, the Strehl ratio against an independent radial integral and the 1/(1 + π²σ²/2) rule, encircled energy, a merging double star, and the measured jitter of JWST and Hubble. Completes the catalogue's time-and-motion group. *Next candidates from the catalogue: polarisation aberrations, floating elements, blooming and smear, back-side illumination.*

### v1.99 Blooming & smear

- [x] **P3 · S** **Blooming & smear** (`#/bloom`): charge-conserving blooming along CCD columns, frame-transfer and interline smear, and anti-blooming and CMOS sensors on a star field with one very bright star. *Next candidates from the catalogue: back-side illumination, polarisation aberrations, floating elements.*

### v1.100 Back-side illumination

- [x] **P3 · M** **Back-side illumination** (`#/bsi`): front- and back-illuminated pixels with Green's (2008) silicon constants; a coherent transfer matrix of absorbing layers for the surface reflection, anti-reflection coating, dead layer and absorption depth; near-infrared fringes in thin silicon on a flat field and their incoherent limit in a wide band; a thick, fully depleted CCD; and the microlens spot walking off a front-illuminated photodiode at a slant.

### v1.101 Polarisation aberrations

- [x] **P3 · M** **Polarisation aberrations** (`#/polab`): Jones pupils traced ray by ray for a fast singlet (uncoated or coated) and a bare-metal fold mirror in a converging beam, the Maltese cross between crossed polarisers, the focusing cone's own turn of the field, the x image and its cross-polarised ghost by Fourier transform, and the shift between the x- and y-polarised images, checked against Breckinridge, Lam & Chipman (2015).

### v1.102 Floating elements

- [x] **P3 · M** **Floating elements** (`#/floating`): the ray tracer's Double-Gauss traced exactly from a finite object, focused by moving it as a whole against a floating rear doublet on a cam solved for the page; spot diagrams, rms blur against magnification and tangential and sagittal field curves. With it every entry of the catalogue has a laboratory.

### v1.103 Performance II: measured budgets and the GPU

✅ **Shipped in v1.103.0.**

*Goal: replace the sizes, sample counts and drafts tuned for the Raspberry Pi 4 (the reference device until December 2026) with budgets measured on the visitor's own machine, so laptops get sharper pictures and more exact physics while phones stay fluid; and open the GPU path that was deferred because the Pi and the CI runners had no WebGPU adapter.*

*Why now.* Most of the app's fixed limits were chosen so that a Pi 4 (about a quarter of a 2024 laptop core, three worker threads) stayed responsive: a four-worker pool cap, 256² previews before 512² renders, half-resolution drafts (polarisation, flare, macro, HDR, panorama, lensing, black hole, portrait), picture widths capped at 240–480 px, jobs that wait for a dragged slider to pause (field PSF, IFU, starshade), Mie theory stopped at 300 µm drops, a 280 × 190 FDTD grid on the CPU, 2.2 M halo rays and a starshade edge budget of 30 000 nodes. Raising them all by hand would trade the Pi's problem for the phone's. The cloud development machine's Chrome (158, headless) exposes a WebGPU adapter and WebGL 2 float render targets through SwiftShader (`--enable-unsafe-webgpu --use-webgpu-adapter=swiftshader`), so GPU code can now be checked for correctness in CI, though not timed.

- [x] **P1 · M** **A measured compute budget** (`js/lib/budget.js`). On first use the worker times a reference kernel (`js/lib/probe.js`: two 256² FFTs and 1000 traced rays, 9 ms on the reference machine) and stores a speed factor `k` (1 = a mid-range 2024 laptop) with the browser's version in `localStorage`; `?budget=` overrides it for tests and screenshots. Laboratories ask for sizes rather than hard-coding them: `grid(256, { max: 1024 })` returns the largest power of two that fits a time target, `count(120000, { max: 1e6 })` scales a ray, photon or sample count, `width(480)` a picture width (capped by the canvas's device pixels). Every `latest()` job also reports its duration, and the budget follows a running median so a throttled or busy machine scales down on its own. *Replaces the constants listed above; the physics tests keep their fixed sizes. Done: the budget, the probe, worker-side job timing (`taskTime` in `compute.js`) and the PSF laboratory as the first user (no 256² preview where the full render fits a frame); the other pages follow in the items below.*
- [x] **P1 · S** **Worker pool sized to the machine**: `poolSize = clamp(hardwareConcurrency − 1, 1, 8)` (from at most 4; 4 where `navigator.deviceMemory` ≤ 4 GB), workers started on demand rather than all at once, `parallel()` handing each job to the least busy worker, and `rowBands` cut into two bands per worker so the slower cores of phones do not hold the last band. *About 1.75× on 8-thread laptops for black hole, lensing, halos, the optical bench, projection, perspective, depth of field, tilt–shift and microlensing.*
- [x] **P1 · S** **Drafts only where they are needed**: a page renders its draft only when the budget predicts that the full picture would take longer than one frame (about 50 ms); otherwise it goes straight to full resolution, and the full resolution itself rises with the budget (PSF 512² → up to 1024², polarisation 480 × 270 → 960 × 540, flare ghosts 360 → 720 px, the 900 px caps of lensing and the black hole lifted to the canvas's device pixels). `pixels.js` scales `QUICK` with the budget instead of a fixed 160 000 px. *Done with `passes()` in `budget.js` (the draft and final sizes from a job measured on the reference machine) on the polarisation, macro, panorama, HDR, portrait, lensing and black-hole pages, a refined flare width from the budget, and `quick()` in `pixels.js`; pages re-render once laid out when the canvas allows a larger picture. The PSF keeps 512² (a larger grid would widen the field rather than sharpen it).*
- [x] **P2 · S** **Adaptive debounce**: a job follows a dragged slider when its last measured duration here is at most 100 ms (`FOLLOW`), sent as soon as the previous one is likely done so the worker never queues, and waits for the pause otherwise. *Done as `wait(task, ms)` and `follow(fn, task, ms)` in `budget.js` with `busyFor(task)` in `compute.js`, on the twelve pages that waited 120–250 ms for a pause (sensor flare, dust, scatter, field flatteners, green flash, jitter, polarisation aberrations, EMCCD, floating elements, Talbot carpets, the field PSF's traced map, the IFU), the starshade's petals and ripple sensitivity, the ray tracer's MTF and PSF, radial velocities and phase curves. The 30–60 ms debounces of fast jobs stay.*
- [x] **P2 · M** **Physics limits lifted where speed, not physics, set them**: Mie drops up to 1 mm (larger drops flatten, which stays stated), halo and optical-bench ray counts and the spectral sampling (16 → 32 wavelengths for drops and the green flash, 8 → 16 for flare and bokeh) from `count()`, the starshade's `MAXNODES` and petal grid from the budget (with the "computed from {l} nm upwards" note shown only when it still applies), the traced lens PSF at 512² with a finer pupil grid. Each raised limit gets a test that the coarser and finer results agree where both are valid. *Done: Mie drops up to 1 mm with a converged size average (a Gaussian distribution, 17 or 9 radii and 2 points per angle bin, refined in cancellable jobs once the controls rest; the three radii it replaces missed 5–26 % of the rainbow); more halo and optical-bench passes from `count()`; the starshade's edge budget from `count()`; `ready()`, so a first visit sizes its jobs to the measured speed. Wavelengths: 32 for the refined drops (against 64 the colour error halves), up to 32 for the refined flare ghosts (8 had QHQ-coated ghosts twice too blue) and the bokeh kernels. The paraxial ghosts integrate R<sub>i</sub>R<sub>j</sub> over each band. The green flash stays at 16 because it is converged: its colour is within 0.0014 of 31 wavelengths, since the dispersion comes from three traced wavelengths and each band's edge is spread. The traced lens PSF goes to 512² with 81 × 81 rays once the controls rest.*
- [x] **P2 · L** **WebGPU compute path** (`js/lib/gpu.js`), with the CPU path kept and always used for numbers that reach readouts or tests. In order: (1) the live FDTD (`#/waves`) on the GPU, so the grid grows from 280 × 190 to about 1024 × 700 cells (10× the area at the same frame rate); (2) a Stockham FFT in WGSL for pictures (PSF, seeing frames, bokeh and jitter kernels), in 32-bit floats, so it serves displays whose dynamic range is above about 10⁻⁶ but not the coronagraph's contrast; (3) per-pixel ray casting (black hole, lensing) as compute shaders. CI runs the GPU path in Chrome with SwiftShader and checks it against the CPU within single-precision tolerance; pages detect an adapter at run time and fall back silently. *Moved here from the Backlog. (1) done: `js/lib/gpu.js` (the device, `?gpu=0` to compare with the CPU) and `js/lib/fdtdgpu.js` (the Yee update as WGSL compute shaders, the source's amplitude per step computed in 64 bits on the CPU). `#/waves` computes the same picture on 1024 × 695 cells, 3.66 times finer, so the grid's phase error stays within the 2 % target at every setting (1.2 % at worst, where the CPU grid reaches 27 % at 8 cells and n = 2.5). It steps down to a grid twice as fine, then to the CPU, when a GPU takes over 120 ms a frame. `npm run smoke` checks the GPU fields against `step()` (within 10⁻⁶ of the peak after 900 steps). (3) done: the black hole (`js/lib/bhgpu.js`, reading the same orbit table) and the lensed image plane (`js/lib/lensgpu.js`) are drawn by compute shaders at the canvas's device pixels with 2 × 2 rays on every change, with no quick picture first. Each page gives the GPU up for the workers when its pictures take over 250 ms. The smoke test compares them with `diskImage` (L1 4 × 10⁻⁷) and `lensRows` (within one level of 255, except a few pixels on the critical curves, where the magnification amplifies 32-bit rounding). (2) moved to the Backlog: the FFT pictures now get their sizes from the measured budget (512² takes 14 ms on the reference machine), and where they feed numbers (the seeing laboratory's long exposure gives its Strehl ratio) these must come from the CPU.*
- [x] **P3 · S** **Benchmarks on the cloud machine**: re-measure `npm run bench` in the cloud session and on CI and record the new baseline below (the Pi figures stay as history); add the budget probe and the GPU kernels to the bench. *Done: the baseline below. The bench gains the sizes the budget may now choose (flare at 32 λ, a Mie drop job, bokeh at 8 and 16 λ, the lens PSF at 256² and 512², a CPU FDTD frame). `--gpu` times a GPU FDTD frame in headless Chrome: on the machine's GPU where it has one, on SwiftShader with `--swiftshader` (CI), which checks that it runs but not how fast.*
- [x] **P3 · S** **Test timeouts** tuned for the Pi (browser start 40 s, offline re-cache 30 s, page settles of 2.5–6 s in `scripts/smoke.mjs`) shortened where CI timings allow, to speed up `npm run smoke`. *Done: pages are polled for their results, every 200 ms, instead of waited for a fixed 2.5–6 s. Each is still watched for at least 1.2 s, and its console errors now count until its checks end. That took `npm run smoke` from 8 min 47 s to 5 min 50 s on the cloud machine, with the new GPU checks included. The browser-start and offline limits only cap polls (they cost nothing when things work), so they stay.*

### v1.104 JWST off axis

✅ **Shipped in v1.104.0.**

*Goal: trace a real space telescope from its published prescription over the field it actually uses, rather than a centred design made for this page; compute the PSFs from the traced wavefronts.*

- [x] **P2 · M** **JWST's own prescription, used off axis** (`#/fieldpsf`, `jwst` in `js/lib/raytrace.js`, `fieldMap` with `centre`, `refocus` and `eps` in `js/lib/fieldtrace.js`): the radii, conics and vertex positions of McElwain et al. (2023, Table 2), unfolded at the flat fine steering mirror; the map centred on the instruments' field 8.2′ from the axis (NIRCam's V3 ≈ −493″, JDox) and refocused there; the central obstruction left out of the Zernike fit; PSFs at the corners and centre of the traced map from the traced wavefronts on each telescope's real pupil (worker task `tracedPSF`, `tracedPSFs`). *Checked against the table's own focal lengths (59.55 m against 59.4 m; 132.8 m against 131.4 m, within the 0.1 mm rounding of the positions) and the tertiary's size (the field's beam needs 660 mm × 452 mm of its 728 mm × 517 mm). Roman's prescription is not published in a citable form (only a WFIRST-like stand-in in a paper and unsourced forum figures), so it stays in the Backlog.*

### v1.105 Backlog items: the real pupil in the fit, starshade manufacturing limits

✅ **Shipped in v1.105.0.**

- [x] **P3 · S** **The real-ray fit over each telescope's own pupil** (`pupilFit(n, eps, { aperture, rFit })`): JWST's 18 hexagonal segments instead of a circle with the obstruction cut out. *The segment model's collecting area, 26.3 m², is within 3.4 % of the 25.44 m² measured in flight; over the off-axis field the largest RMS drops from 25 to 22 nm, because the circle's rim beyond the hexagons no longer counts.*
- [x] **P3 · S** **The narrowest petal tip and gap in the starshade optimisation** (`#/starshade`; `optimiseOcculter` takes `N`, `wTip`, `wGap`, `optimisedLab` takes `wMin`): HabEx's 1 mm as the default, linear limits on the ramp variables, and the petals' valley radius chosen among 0.2–0.35 R. *Every tip and gap stays ≥ 1 mm; 1 mm raises the default worst leak from 2 × 10⁻¹¹ to 8 × 10⁻¹¹, 5 mm to 7 × 10⁻⁹, because a gap costs most where the circumference is short.*

### v1.106 Starshade edges of any radius

✅ **Shipped in v1.106.0.**

- [x] **P3 · M** **Sunlight from edges of radius close to λ** (`#/starshade`, `js/lib/roundedge.js`): the exact field of a conducting parabolic cylinder replaces the sum of geometrical-optics reflection and knife-edge diffraction, for edges facing the Sun and facing away from it; a chart of the scattered light against the rounding (worker task `edgeCurve`). *It reproduces Keller's coefficient at a = 0, a curved mirror at a ≫ λ and the Hermite series between them. The old sum kept a knife edge's diffraction on the far side for every radius; at 10 µm it is 4 % of that. At reflectance 0.01 an edge rounded to 2–5 µm sends less than half the sunlight of a knife edge.*

**v1.106.1**

- [x] **P3 · S** **Tighter framing in the 3-D views** (`fitCamera` in `js/lib/mesh3d.js`): the starting view is the closest one that holds every mesh and label point between the caption and the hint line, in closed form, instead of 1.25 × the diagonal of everything; a scene can ask for its rays too (`fit: 'all'`) or keep a hand-set frame (`fit: 'frame'`).

### v1.107 A real petal's edge errors

✅ **Shipped in v1.107.0.**

- [x] **P3 · M** **Edge errors from a published budget** (`#/starshade`): the separate 1 m edge segments of the full-scale petal built at Princeton and JPL (Kasdin et al. 2012, JPL D-74384), each with its own offset, tilt and 1–6 waves, at the budgeted (Table 2) or the as-built (Table 5) amplitudes; the exact shadow and image of one draw, the expected leak of all draws and a chart of each term's share (`SEGMENTS`, `segmentError`, `segmentSensitivity` in `js/lib/starshade.js`).

### v1.108 Primary sources in the catalogue

✅ **Shipped in v1.108.0.**

- [x] **P3 · M** **Geometrical image formation** (24 entries): the first publication of each effect or equation, or the earliest text found that states it, with a link and what it gives (`js/lib/phenomena-sources.js`, `scripts/sources.mjs`). *The other twelve groups are in the backlog.*

### v1.109 Sources of the aberrations

✅ **Shipped in v1.109.0.**

- [x] **P3 · M** **Primary sources of the monochromatic aberrations** (18 entries), most of them read in scans of the originals.

### v1.110 Sources of the chromatic effects

✅ **Shipped in v1.110.0.**

- [x] **P3 · M** **Primary sources of the chromatic effects** (13 entries), from Descartes' rainbow to SCHOTT's normal line.

### v1.111 Sources of diffraction and wave optics

✅ **Shipped in v1.111.0.**

- [x] **P3 · M** **Primary sources of diffraction and wave optics** (29 entries), from Newton and Fresnel to aperture synthesis.

### v1.112 Sources of radiometry and illumination

✅ **Shipped in v1.112.0.**

- [x] **P3 · M** **Primary sources of radiometry and illumination** (17 entries), from Kepler and Lambert to the exposure meter.

### v1.113 Sources of stray light

✅ **Shipped in v1.113.0.**

- [x] **P3 · M** **Primary sources of stray light** (12 entries), from total reflection to dust on the lens.

### v1.114 Sources of polarisation

✅ **Shipped in v1.114.0.**

- [x] **P3 · M** **Primary sources of polarisation** (10 entries), from Huygens to the polarisation aberrations of telescopes.

### v1.115 Sources of sensors, sampling and noise

✅ **Shipped in v1.115.0.**

- [x] **P3 · M** **Primary sources of sensors, sampling and noise** (27 entries), from the light quantum to the light-field camera.

### v1.116 Sources of time and motion

✅ **Shipped in v1.116.0.**

- [x] **P3 · S** **Primary sources of time and motion** (11 entries), from the wagon wheel to pointing jitter.

### v1.117 Sources of atmosphere and environment

✅ **Shipped in v1.117.0.**

- [x] **P3 · M** **Primary sources of atmosphere and environment** (24 entries), from seeing to the glory.

### v1.118 Sources of space telescopes and astronomy

✅ **Shipped in v1.118.0.**

- [x] **P3 · M** **Primary sources of space telescopes and astronomy** (39 entries), from the coronagraph to microlensing.

### v1.119 Sources of lens design and manufacturing

✅ **Shipped in v1.119.0.**

- [x] **P3 · S** **Primary sources of lens design and manufacturing** (13 entries), from the crossed lens to damped least squares.

### v1.120 Sources of rendering and perception

✅ **Shipped in v1.120.0.**

- [x] **P3 · M** **Primary sources of rendering and perception** (21 entries), from Mach's bands to HDR displays. All 258 entries now have one.

### v1.121 First translated explanation

✅ **Shipped in v1.121.0.**

- [x] **P2 · M** **Depth of field in German, French and Spanish**: the whole explanation, its tour, exercises, intuition check and glossary terms, as a trial for the owner to judge. *Each block is found by a fingerprint of its English text (`js/lib/explain.js`), so an outdated translation is never shown and `test/explain.test.mjs` flags it; the test also compares formulas, links and placeholders with the English.*

### v1.122 Translated laboratories

✅ **Shipped in v1.122.0.**

- [x] **P2 · L** **All laboratories in German, French and Spanish**: the explanations of the other 107 pages, 185 glossary terms, the missions' computed advice and the names left in menus; a translation guide and a checker that compares formulas, tags, links and terms with the English. *No native speaker has reviewed the texts yet.*
- [x] **P1 · M** **Errors found while translating**: about forty statements in the English texts corrected against the pages' own calculations; the solar irradiance of the Earth-observation model.

### v2.0 Learning platform

- [x] **P2 · M** **Catalogue explorer**: groups on their own views, an explanation and worked example for every entry, 56 new phenomena, deep links to single entries (PR #66).
- [x] **P2 · L** **Guided tours**: step-by-step narratives that drive the controls ("Why stopping down stops helping"); five tours (#108).
- [x] **P2 · M** **Exercises with checked answers**: compute the hyperfocal distance, predict the ghost count, and so on, using the live calculation engine (#109).
- [x] **P2 · M** **Export**: PNG of any canvas, CSV of any chart, JSON of lab state (#107).
- [x] **P3 · M** **Installable PWA** with service-worker caching (fonts included) (#111).
- [ ] **P3 · L** **Internationalisation**, starting with the UI strings, then the theory text. *The interface is done: English, German, French and Spanish for navigation, laboratory titles and descriptions, page chrome, tours, exercises, the home page, and every control label, option, hint, readout name, figure caption and live-calculation title (`js/lib/i18n.js`, `js/locales/`, `test/i18n.test.mjs`). Since then the laboratories' own buttons, their status, result and error notes, the gear page's instructions and the prescription editor's help. Chart titles, axis labels, marker labels and legends written as plain strings are translated by `plot()` itself (333 strings), and so are the chart titles and legends that carry values (as `t('… {x} …')`) and the names in the shared tables (sensor formats, coatings, crystals, projections), which also translates the menus that list them. The 3-D views' labels and the text drawn on canvases are translated too. So are all 63 live-calculation sentences and the readouts built from values. The catalogue's frame, group titles and all 229 entry names and descriptions are translated. Open: the explanations (the laboratories' and the catalogue's longer texts), which need the owner's go-ahead.* *The laboratories' explanations are done (v1.121, v1.122). Open: the catalogue's longer texts.*
- [x] **P3 · M** **Embed mode** (`?embed=1`) for courses and blogs (#110).
- [ ] ~~**P3 · L** Lab plugin API and documentation site generated from module metadata.~~ *Set aside by the owner (2026-11-10).*

---

## Backlog

Ideas worth keeping but not yet scheduled:

- *(from v1.103)* **A Stockham FFT in WGSL** (`js/lib/gpu.js`) for pictures whose grids pass 1024² in real time (seeing frames at finer pupil sampling, larger PSF fields). It works in 32-bit floats, so it serves displays with a dynamic range above about 10⁻⁶ but not the coronagraph. It is worth building when a page needs such grids; today's FFT pictures fit the CPU budget.
- *(from v1.36)* **Soft shadows in the 3-D views** (tighter framing done in v1.106.1): the scenes have no ground to cast onto, and shadow maps are heavy on phones.
- *(from v1.36)* **Wide-gamut output** (Display P3 canvases) for spectral colours: needs the colours kept outside sRGB through the computation (the PSF clips negative components today) and a P3 screen to check it on; gains nothing on sRGB screens.

- *(from v1.67 TLCI)* A mid-scale external check of TLCI and TLMF against the EBU's own software (its download is blocked to automated clients here).
- *(from v1.9 field-dependent PSF; real-ray Zernike maps of a centred three-mirror anastigmat done in v1.73, JWST's published prescription off axis with PSFs from the traced wavefronts in v1.104, the fit over JWST's segmented pupil in v1.105)* Roman's telescope, once its prescription is published in a citable form.
- *(from the catalogue explorer; print, references and symbol legends done in v1.72, primary sources of all 258 entries in v1.108–v1.120)* Translated legends (with the explanations, owner-gated). Scans of the sources still without a link (Monoyer 1872, Wood 1910, Chrétien 1922, Koschmieder 1924, Brown 1966, Granger & Cupery 1972, ISO 2720), and origins of the 1/f, 500 and 1/1500 rules, the constant f-number of zooms and the noise of vignetting correction: not found so far (last looked in v1.120.1).

---

## Research notes and sources

Short notes from the October 2026 review that inform priorities above.

- **WebGPU availability.** WebGPU with compute shaders ships by default in Chromium, in Safari from the 2025 (26.x) releases, and in Firefox on Windows and Apple Silicon. Android coverage is still incomplete, so a CPU/WebGL fallback remains necessary. Sources: [Khronos WebGL & WebGPU update (2026)](https://www.khronos.org/developers/linkto/webgl-and-webgpu-sigg26), [WebGPU adoption overview 2026](https://enterno.io/en/s/research-webgpu-adoption-browsers-2026).
- **Canvas `filter` in Safari.** It is still disabled by default through Safari 26.5, and the OffscreenCanvas variant is unimplemented. This motivates the in-house blur in v1.1. Sources: [caniuse: CanvasRenderingContext2D.filter](https://caniuse.com/mdn-api_canvasrenderingcontext2d_filter), [MDN: CanvasRenderingContext2D.filter](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter), [WebKit bug 275436](https://bugs.webkit.org/show_bug.cgi?id=275436).
- **Lens-file interoperability.** Open-source projects show the realistic scope. Open Optical Designer (browser, conics, `.len` import) and RayOptics (Python, `.zmx`/CODE V `.seq` import) suggest starting with a `.zmx` subset plus JSON. Sources: [open-optical-designer](https://github.com/alexbock/open-optical-designer), [RayOptics documentation](https://ray-optics.readthedocs.io/), [RayOptics Thorlabs .zmx import example](https://ray-optics.readthedocs.io/en/latest/examples/ThorlabsLensImport/ThorlabsLensImport.html), [Cherry (browser tabletop optics)](https://github.com/kmdouglass/cherry).
- **Field-dependent telescope PSFs.** STScI's STPSF (formerly WebbPSF) models JWST field dependence from a CODE V model plus measured wavefronts, with per-instrument coefficients. The v1.9 field-dependent PSF lab models two-mirror telescopes to third order; per-instrument Zernike maps of this kind are in the Backlog. Sources: [STPSF multifield model](https://stpsf.readthedocs.io/en/stable/field_dependence/multifield_documentation.html), [STPSF for Roman](https://roman-docs.stsci.edu/simulation-tools/stpsf-space-telescope-point-spread-functions-for-roman).
- **Local performance baseline** (October 2026, measured on a Raspberry Pi 4, then the reference device; since December 2026 the Pi is no longer a target): 2-D FFT 256² 17 ms, 512² 88 ms; 512² mono PSF 103 ms; JWST 512² pupil raster 184 ms; 1000 aimed Cooke rays 35 ms. Re-measure after v1.2.
- **Cloud baseline** (December 2026, the Claude Code cloud machine, 4 cores, Node 22): 2-D FFT 256² 3.0 ms, 512² 14 ms; 512² mono PSF 22 ms; JWST 512² pupil raster 14 ms; 1000 aimed Cooke rays 4.5 ms; flare ghosts 170 ms (draft) and 427 ms (refined); polarised lake 480 × 270 42 ms. About 5–13× the Pi 4, roughly a mid-range laptop.
- **v1.103 baseline** (December 2026, `npm run bench -- --gpu --swiftshader`; cloud machine / GitHub runner, Node 22 / 24): 2-D FFT 256² 3.1 / 3.0 ms, 512² 14 / 14 ms; mono PSF 512² 25 / 20 ms; 1000 aimed Cooke rays 5.0 / 7.1 ms; flare ghosts 8 λ 192 / 192 ms (draft), 439 / 459 ms (refined), 32 λ 1695 ms; polarised lake 44 / 54 ms; Mie drop job (150 µm, one radius) 16 ms; traced bokeh 8 λ 220 ms, 16 λ 435 ms; traced lens PSF 256² 32 ms, 512² 114 ms; CPU FDTD frame (280 × 190, 4 steps) 3.8 ms; GPU FDTD frame (1024 × 695, 15 steps and read-back) 614 ms on SwiftShader (a CPU emulation: correctness only); budget probe 9–16 ms (Node main thread; 9 ms in the browser's worker).
