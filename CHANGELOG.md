# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.122.0] - 2026-12-24

### Added

- **Every laboratory's explanation in German, French and Spanish**: the idea, things to try, rule of thumb, derivation, intuition check, guided tour and exercises of the 107 pages that were still English, and all 185 glossary definitions. The nine mission planners' advice, computed from your settings, is translated too. The catalogue's longer texts and the notes in the reference lists stay in English.
- `docs/TRANSLATING.md`, a guide for translators, and `scripts/explain.mjs` options to write a worksheet (`--sheet`), merge it (`--merge`) and compare every formula, tag, link, placeholder and glossary term with the English (`--check`).
- About 150 names that menus, readouts and charts still showed in English on translated pages: lenses, apertures, Zernike terms, light sources, test patches, spectrographs, observatories and planets.

### Changed

- The German and Spanish interface addresses the reader as "du" and "tú" throughout; some strings used the formal form.
- Glossary terms are no longer marked where a page uses the word in another sense (a lens's "magnification" on the gravitational-lensing pages, for example).

### Fixed

- **Errors in the English explanations**, found while translating and checked against the pages' own calculations. The larger ones: starshade (moving the telescope *farther* away lets starlight leak; F ≳ 15, not ≲), black hole (√27 gravitational radii is the shadow's radius, not its width), wavefront sensing (the example residual is 250 nm, not 150 nm), sunset colours (under 3 % is what is left of green, not blue), bench, satellite trails (1 ms of light per pixel, not 18 ms), radial velocity, eclipse mission (thirteen stops, not fifteen), surveillance mission (a lens 1.4 times longer, not three times), Purkinje shift (bluish light delays the rods' share), burst photography, EMCCD, atmospheric dispersion, underwater, floating elements and caustics.
- Earth observation and the satellite mission use the solar irradiance at the top of the atmosphere, 1.86 W m⁻² nm⁻¹ at 550 nm (ASTM E490), instead of 1.5; signal-to-noise ratios rise by about 11 %.
- The peak polarisation of Rayleigh-scattered light is 0.95 for air, not 0.94, and coherent imaging overshoots an edge by 19 %, not 18 %.
- Portrait mission: an infinite sharp zone shows "∞" instead of "Infinity m"; the camera comparison says "equal" instead of "equal by 0.0 stops"; slider values no longer show rounding residue such as 2.4000000000000004.

## [1.121.0] - 2026-12-24

### Added

- **The depth-of-field laboratory's explanation in German, French and Spanish**, as a trial before the other laboratories: the idea, things to try, rule of thumb, derivation, intuition check, guided tour, exercises and the glossary definitions its text uses. The reference list keeps the works' own titles and its English notes. Pages that are not translated yet still say so.
- Translations are tied to a fingerprint of the English text (`js/lib/explain.js`, `js/locales/labs/`): when a paragraph changes, the page shows the new English text and `test/explain.test.mjs` fails until it is translated again. `node scripts/explain.mjs <id>` lists a laboratory's texts and what is missing.

### Fixed

- Depth of field, equivalence note: keeping the framing on a smaller sensor means *dividing* the focal length and the f-number by the crop factor; the text said "scaling by".

## [1.120.1] - 2026-12-24

### Changed

- **Better sources for 15 catalogue entries**, found in patent scans and digitised books: von Kries's own 1902 paper on chromatic adaptation (before, a review of it), Mariotte (1681) on halos, Fraunhofer (1825) on coronas, Lee (1934) and Angénieux (1953) on retrofocus lenses, Micron's dual conversion gain (2006), hybrid log-gamma (2016), and a statement of the D⁻⁴ rule. Purkinje's 1825 book and the Olympus patent on floating elements now have links.

## [1.120.0] - 2026-12-24

### Added

- **Primary sources for rendering and perception** (21 catalogue entries), among them Mach on his bands (1865), Hurter and Driffield on optical density (1890), the CIE standard observer (1931), Stiles and Crawford (1933) and the papers behind HDR, PQ and CIEDE2000. With this last group, **all 258 catalogue entries cite a source of their own**, and a test keeps it so.

## [1.119.0] - 2026-12-24

### Added

- **Primary sources for lens design and manufacturing** (13 catalogue entries), among them Petzval's sum (1843), Piper on the telephoto lens and the best lens shape (1901), Chrétien's Hypergonar (1928), Levenberg's damped least squares (1944), Kingslake on zoom lenses (1960) and Rimmer on tolerances (1970).

## [1.118.0] - 2026-12-24

### Added

- **Primary sources for space telescopes and astronomy** (39 catalogue entries), among them Planck's radiation law (1901), Hubble (1929) and Lemaître (1927) on the redshift, Einstein's star as a lens (1936), Lyot's coronagraph (1939), Darwin's capture radius of light (1959), Bracewell's nulling interferometer (1978) and NASA's report on Hubble's mirror (1990).

## [1.117.0] - 2026-12-24

### Added

- **Primary sources for atmosphere and environment** (24 catalogue entries), among them Bouguer on extinction (1729), Young on supernumerary bows (1804), Rayleigh's blue sky (1871, 1899), Mie (1908), Koschmieder's visual range (1924), Kolmogorov's turbulence (1941), Babcock's proposal of adaptive optics (1953) and Fried on seeing (1966).

## [1.116.0] - 2026-12-24

### Added

- **Primary sources for time and motion** (11 catalogue entries), among them Roget's wheel seen through a fence (1825), Shack on motion and the shutter (1964), Mahajan on random motion (1978) and the window of visibility (1986). The 1/f and 500 rules are marked as photographers' custom.

## [1.115.0] - 2026-12-24

### Added

- **Primary sources for sensors, sampling and noise** (27 catalogue entries), among them Shannon's sampling theorem (1949), Schottky on shot noise (1918), Einstein's light quanta (1905), Bayer's patent (1976), the photon-transfer technique (1987) and Lippmann's light-field plate (1908).

## [1.114.0] - 2026-12-24

### Added

- **Primary sources for polarisation** (10 catalogue entries): Huygens on Iceland crystal (1690), Malus's squared cosine (1810), Brewster's tangent law (1815), Fresnel's intensity formulas and his naming of circular polarisation, Stokes's four constants (1852) and Jones's matrices (1941), among others.

## [1.113.0] - 2026-12-24

### Added

- **Primary sources for stray light** (12 catalogue entries), among them Kepler's 42° limit for total reflection (1611), Fresnel's 1819 notebook, the Zeiss patent on anti-reflection layers (filed 1935), Cornu on halation (1890) and JPL's model of dust shadows (2005).

## [1.112.0] - 2026-12-24

### Added

- **Primary sources for radiometry and illumination** (17 catalogue entries), among them Kepler's inverse-square proposition (1604), Lambert's *Photometria* (1760), Pogson's magnitude ratio (1856), Hurter & Driffield's curve (1890) and Schwarzschild's reciprocity law (1900).

## [1.111.0] - 2026-12-24

### Added

- **Primary sources for diffraction and wave optics** (29 catalogue entries), among them Newton's rule for oblique thin films, Young's interference experiments (1804), Fresnel's prize memoir with Poisson's bright spot, Babinet's statement of his principle (1837), Rayleigh's criterion (1879), Högbom's CLEAN (1974) and Yee's grid (1966).

## [1.110.0] - 2026-12-24

### Added

- **Primary sources for the chromatic effects** (13 catalogue entries), among them Descartes' 42° rainbow (1637), Newton's *Opticks*, Dollond's experiments with two glasses (1757), Sellmeier's paper of 1871, and the first tables of the Jena glasses.

## [1.109.0] - 2026-12-24

### Added

- **Primary sources for the monochromatic aberrations** (18 catalogue entries), among them Young's lecture on the eye (1801), which already has the tangential Coddington equation, Petzval's report (1843), Seidel's five aberrations (1856), Abbe's sine condition (1873), Conrady's papers of 1905–1920 and Zernike's polynomials (1934).

## [1.108.0] - 2026-12-24

### Added

- **Primary sources in the catalogue**, beginning with *Geometrical image formation* (24 entries): under each entry, where its effect or equation was first published or the earliest text found that states it, what that source gives, and a link to the paper, patent or scanned book. Among them are Halley's lens formula (1693), Fermat's derivation of refraction (1662), Lagrange's invariant (1803) and Derr's hyperfocal distance (1906). `scripts/sources.mjs` checks every DOI against Crossref's record. The other groups follow.

## [1.107.0] - 2026-12-24

### Added

- **Edge errors from a published budget** on the starshade page: the optical edge of a real full-scale petal is made of separate segments about 1 m long (Kasdin et al. 2012, JPL D-74384). Two new petal errors give every segment its own offset, tilt and waves of 1–6 cycles, with the amplitudes the report budgets (Table 2) or measured on the built petal (Table 5). The page shows the exact shadow and image of one draw, the leak expected over all draws (4 × 10⁻¹¹ budgeted and 2.6 × 10⁻¹¹ built for the default shade at 550 nm) and each term's share of it.

### Fixed

- The exact shadow of petals with a rippled edge is no longer refused for shades with many petals: the points that follow the ripple come on top of the work limit.
- The leak expected from the random ripple uses the optimised profile when the page's real petals do.

## [1.106.1] - 2026-12-23

### Fixed

- **3-D views start as close as the scene allows** (`fitCamera` in `js/lib/mesh3d.js`): the camera holds every mesh and label point between the caption and the hint line at any figure shape, instead of standing at a fixed multiple of the scene's diagonal. Long scenes (coronagraph, flare, transits, seeing, black hole) fill the figure, and image planes that ran out of it (ray tracer, bokeh, projection) are whole.

## [1.106.0] - 2026-12-23

### Added

- **Starshade edges of any radius** (`#/starshade`, `js/lib/roundedge.js`): the sunlight a petal edge sends to the telescope is the exact field of a perfectly conducting parabolic edge, from a knife edge through radii close to the wavelength to a curved mirror, for both polarisations; a chart shows it against the rounding, and the radius control is logarithmic from 0.01 to 50 µm.

### Fixed

- **Starshade edges facing away from the Sun** no longer glint like a knife edge at every rounding: light has to creep round them, and at 10 µm they send 4 % of what a knife edge would. The brightest glint and the total of the default shade change by less than 15 %.

## [1.105.0] - 2026-12-08

### Added

- **The narrowest petal tip and gap in the starshade optimisation** (`#/starshade`; `optimiseOcculter` takes `N`, `wTip`, `wGap`, `optimisedLab` takes `wMin`): a new control, 1 mm by default as in the HabEx design, keeps every tip 2πrA/N and gap 2πr(1 − A)/N at least that wide; the petals' valley radius is chosen among 0.2–0.35 R, because a gap costs most where the circumference is short. For the default shade 1 mm raises the worst leak from 2 × 10⁻¹¹ to 8 × 10⁻¹¹.

### Changed

- **The real-ray Zernike fit follows each telescope's own pupil** (`#/fieldpsf`; `pupilFit(n, eps, { aperture, rFit })`, `fieldMap` takes `aperture` and `rFit`): JWST's outline of 18 hexagonal segments and Hubble's and the Korsch design's obstructions, instead of a circle with the obstruction cut out. The segment model's collecting area, 26.3 m², is within 3.4 % of the 25.44 m² measured in flight.

## [1.104.0] - 2026-12-08

### Added

- **JWST's own prescription, traced off axis** (`#/fieldpsf`): the mirror radii, conics and positions published by McElwain et al. (2023, Table 2), unfolded at the flat fine steering mirror and traced over the field the instruments use, 8.2′ from the axis, with the detector refocused there. Across the 18′ × 9′ field 10–25 nm RMS remain, about what the table's four-digit conics allow. The table's focal lengths come out at 59.55 m (published 59.4 m) and 132.8 m (131.4 m, within the 0.1 mm rounding of the positions), and the field's beam needs 660 mm × 452 mm of the 728 mm × 517 mm tertiary.
- **PSFs from the traced wavefronts** (`tracedPSFs` in `js/lib/fieldtrace.js`, worker task `tracedPSF`): at the corners and the centre of the real-ray map, rebuilt on each telescope's real pupil (JWST's 18 segments, obstruction and struts; Hubble's obstruction and spiders), with Strehl.
- The real-ray Zernike fit leaves out the central obstruction (`pupilFit(n, eps)`), and `fieldMap` takes a field centre off the axis (`centre`) and a refocus (`refocus`).

- A `Release` workflow (`.github/workflows/release.yml`) publishes the GitHub release when a `chore(release): vX.Y.Z` PR merges (or by hand with a version), running `scripts/release.sh publish`. Claude Code cloud sessions may not create releases themselves, so publishing no longer needs the owner's machine.

### Fixed

- `scripts/release.sh publish` no longer dies with SIGPIPE (exit 141) while extracting the release notes: `awk` now reads the whole changelog instead of quitting early under `pipefail`.

## [1.103.0] - 2026-12-08

### Added
- **A measured compute budget** (`js/lib/budget.js`): a probe of two 256² FFTs and 1000 traced rays (`js/lib/probe.js`, 9 ms on the reference machine) runs once in the compute worker and gives the machine's speed, kept for 30 days; pages ask whether a job fits a frame, or how large a grid, count or width may be, never below the sizes they used before. Jobs timed in the worker (`taskTime` in `compute.js`) keep the estimate current through the median of recent jobs. `?budget=<k>` fixes it for tests and screenshots.
- The PSF laboratory computes the full 512² image at once, without the 256² preview, where the budget says it fits within a frame.
- **The live waves on the GPU** (`#/waves`):
  - Where the browser offers WebGPU, Maxwell's equations are stepped by compute shaders (`js/lib/gpu.js`, `js/lib/fdtdgpu.js`) on 1024 × 695 cells instead of 280 × 190: the same picture, 3.66 times finer in each direction.
  - The grid's phase error stays within the 2 % target at every setting (at most 1.2 %, where the CPU grid reaches 27 %, at 8 cells and n = 2.5).
  - A slow GPU gets a grid twice as fine, then the CPU. `?gpu=0` keeps the CPU path.
  - The browser tests check the GPU fields against the CPU's within 10⁻⁶ of the peak.
- **The black hole and gravitational lensing on the GPU**: where the browser offers WebGPU, compute shaders (`js/lib/bhgpu.js`, `js/lib/lensgpu.js`) draw both pictures at the canvas's device pixels with 2 × 2 rays on every change, with no quick picture first. The browser tests compare them with the workers' images: within 4 × 10⁻⁷ for the black hole and within one of 255 levels for lensing, except a few pixels on the critical curves.
- `npm run bench` gains the v1.103 kernels; `--gpu` times a GPU frame in headless Chrome (`--swiftshader` without a GPU).

### Changed
- **Rainbows from drops up to 1 mm, and a converged size average**: the drop radius now reaches 1 mm (from 300 µm), where raindrops stop being spheres. The spread of drop sizes is a Gaussian distribution (standard deviation w a/√2, the variance of the three radii used before); while the controls move the three radii answer at once, and when they rest the profiles are refined with 17 radii (below 100 µm) or 9 radii and two points per angle bin, in small jobs abandoned as soon as the controls move again (`radiusNodes`, `dropRadius` in `atmo.js`, worker task `dropRadius`; `parallel()` takes `cancelled`). The rainbows and fogbow are then within 3 % of a converged reference from 20 µm to 1 mm, where the three radii missed 5 % (26 % at 20 µm); the theory text states that the glory's brightness converges only to 10–20 %. New validation: the rainbow's brightest part approaches the geometric angle as a^−2/3 (0.9° inside at 100 µm, 0.2° at 1 mm), as Airy's theory says.
- **Faster browser tests**: `npm run smoke` polls each page for its results instead of waiting a fixed 2.5–6 s, and counts console errors until a page's checks end. It runs in 5 min 50 s instead of 8 min 47 s.
- **Finer spectra where the machine allows**:
  - When the controls rest, the drop views refine with 32 wavelengths instead of 16. Against 64, the bows' colour error halves and their brightness error falls from 5 % to 1.3 %.
  - The flare's refined real-ray ghosts use up to 32 wavelengths instead of 8. With QHQ coatings, 8 wavelengths made the blue ghosts twice too bright.
  - The paraxial ghosts now integrate the two reflectances over each wavelength band (`bandSamples` in `color.js`).
  - The traced bokeh kernels use up to 32 wavelengths, from 8.
  - The green flash stays at 16 wavelengths: against 31, its colour agrees to 0.0014.
- **The ray tracer's wavefront PSF at 512²** once the controls rest, where the machine allows: 81 × 81 traced rays and a pupil twice as finely sampled, so the wavefront can be twice as steep before it aliases. It agrees with 256² to 1 % in Strehl ratio.
- **More rays where the machine allows**: the halo and optical-bench pages run more Monte-Carlo passes (up to 24 and 32, from 6 and 8) when the compute budget fits them in about 1.5 s, and the starshade's exact shadow allows more edge nodes (from 30 000 up to 240 000), so it reaches shorter wavelengths before saying the shadow would take too long.
- On a first visit the app waits for the speed probe (at most 400 ms, once) before mounting a laboratory, so pages size their first jobs to the measured speed rather than a guess (`ready()` in `budget.js`).
- **Drafts only where they are needed, sharper pictures where the machine allows**: `passes()` in `budget.js` picks the size drawn while controls move and the final size from a job measured on the reference machine, never below the old sizes. Polarisation renders up to 960 × 540 (from 480 × 270), panorama up to 2160 px (from 1080), HDR up to 768 px panels (from 384), macro up to 960 px, the portrait and the lensing and black-hole pictures up to the canvas's device pixels (the 360 and 900 px caps lifted where the budget allows), and the refined flare ghosts up to 720 px; each page skips its draft where the final picture fits within a frame and renders again once laid out. `pixels.js` draws at half resolution first only above a size that grows with the machine's speed.
- **Pictures follow a dragged slider where the machine is fast enough**: pages that waited 120–250 ms for a slider to pause (sensor flare, dust, scatter, field flatteners, green flash, jitter, polarisation aberrations, EMCCD, floating elements, Talbot carpets, the field PSF's traced map, the IFU, the starshade's petals and ripple sensitivity, the ray tracer's MTF and PSF, radial velocities, phase curves) now send the next job as soon as the previous one is likely done, when the job takes at most 100 ms here (`wait`, `follow` in `budget.js`, `busyFor` in `compute.js`); slower jobs still wait for the pause.
- **Worker pool sized to the machine**: one worker per core but one, up to eight (four with 4 GB of memory or less), from at most four; workers start when first needed, and `parallel()` gives each job to the least busy worker while the row bands are cut two per worker, so slow cores take fewer bands.
- `CLAUDE.md` records the owner's standing permission to publish releases without asking, so cloud sessions follow it too.
- The README's architecture note and milestone table, and the code comments in `page.js`, `pupil.js`, `fieldpsf.js`, `seeing.js` and `starshade.js`, no longer quote Raspberry Pi 4 timings.
- `ROADMAP.md` plans v1.103, *Performance II*: budgets measured on the visitor's machine in place of the limits tuned for the Raspberry Pi 4, a worker pool sized to the machine, drafts and debounces only where needed, physics limits lifted where speed set them, and the WebGPU path (moved from the Backlog), now testable because the cloud machine's Chrome exposes a WebGPU adapter through SwiftShader.

## [1.102.1] - 2026-12-08

### Changed
- Development moves to Claude Code cloud sessions and the Raspberry Pi 4 is no longer a reference device: `CLAUDE.md`, `CONTRIBUTING.md`, the README's performance note, the roadmap's backlog, the benchmark notes and the bug-report form no longer name it, and the starshade optimiser's note says "a few seconds" in all four languages.
- `scripts/release.sh` talks to GitHub through REST only (`gh api`): the release PR is opened with the pulls API, and `publish` creates the GitHub release together with its tag on the release commit instead of pushing a tag, so releases should also work behind the cloud sessions' GitHub proxy (not yet tried there). The tag is now lightweight rather than annotated, and `publish` checks that it points at the release commit.

### Added
- `scripts/cloud-setup.sh`: setup for Claude Code cloud sessions (best effort: installs Node 24 from the npm registry when the image has an older Node, which is otherwise fine since Node 22 is supported; reports the browser the smoke test will use). `CLAUDE.md` describes the cloud workflow (no worktrees, `gh api` instead of `gh pr`).

## [1.102.0] - 2026-12-02

### Added
- **New laboratory: Floating elements** (`#/floating`). Why close-ups go soft when a lens focuses by moving as a whole, and how a group that moves differently keeps the correction:
  - **The model:** the ray tracer's Double-Gauss f/3 traced exactly from a finite object (rays aimed at the stop by Newton's method); unit focusing against the rear cemented doublet moving towards the stop along a cam solved for this project at eleven magnifications, its travel held 0.5 mm clear of the diaphragm; all fields on one best image plane.
  - **What it shows:** the lens with ray fans from three field points in both modes, their spot diagrams, the rms blur against magnification (7 µm at infinity; 45 against 10 µm at 1 : 5; 82 against 16 µm at 1 : 2.5, as close as the doublet clears the diaphragm) and the tangential and sagittal field curves, with a slider for the floating group's travel.

  Checks: paraxial conjugates and Newton's equation; a distant object traces like the infinite-conjugate path; the cam is zero at infinity, monotonic and a local optimum; the blur figures; the astigmatism at the corner. The catalogue's *Floating elements* entry links to it, so every catalogue entry now has a laboratory and the groups' further-reading lists are gone.

## [1.101.0] - 2026-12-02

### Added
- **New laboratory: Polarisation aberrations** (`#/polab`). Why a perfect lens or mirror is still imperfect for polarised light:
  - **The model:** each ray traced with oblique, complex Fresnel coefficients (optionally through a coating), its Jones matrix referred to an ideal system; a fast singlet on axis and a bare aluminium, silver or gold fold mirror in a converging beam (constants at 550 nm from Rakić 1995 and Johnson & Christy 1972, via refractiveindex.info, CC0); optionally the focusing cone's own turn of the field (Richards & Wolf).
  - **What it shows:** the image of a star, the pupil between crossed polarisers (a Maltese cross for the lens), the cross-polarised ghost and the retardance map; the crossed light against f-number for the system, the focusing cone and both together; retardance and diattenuation across the pupil; the shift between the x and y images.

  Checks: the Fresnel routine against the thin-film and absorbing-stack codes; a perfect conductor gives the identity; the singlet's angles against the 3-D trace; the Maltese-cross form and the 1/N⁴ law; Parseval for the ghost; the fold-mirror rule of thumb; and Breckinridge et al. (2015): retardance, diattenuation, the 0.625 mas image shear and the ghost peak. The catalogue's *Polarisation aberrations* entry links to it.

## [1.100.0] - 2026-12-02

### Added
- **New laboratory: Back-side illumination** (`#/bsi`). Why sensors are turned over and thinned, and what that costs in the near infrared:
  - **The model:** a coherent transfer matrix of absorbing layers at normal incidence (quarter-wave coating, dead layer, collecting silicon) on Green's (2008) table of silicon's n and k at 300 K, newly included with the owner's approval; band averages, and their incoherent limit once a band spans ten fringes; a geometric microlens spot over a front- or back-illuminated photodiode.
  - **What it shows:** two pixels in cross-section with the absorbed light at each depth, a flat field whose fringes map the chip's thickness, quantum efficiency against wavelength for a front-illuminated CMOS, a back-illuminated CMOS and a thick back-illuminated CCD, and where the light lands against its angle.

  Checks: energy balance; the lossless and Beer–Lambert limits; complex Fresnel reflection; the depth profile's integral; Green's α; the quarter-wave coating; the fringe spacing (0.70 nm at 1000 nm for 200 µm) and period; the incoherent limit; the geometric shares. The catalogue's *Back-side illumination* entry links to it.

## [1.99.0] - 2026-12-01

### Added
- **New laboratory: Blooming & smear** (`#/bloom`). What a CCD does with more light than a pixel holds, and with light that arrives while its charge is moving:
  - **The model:** charge-conserving blooming along the column; frame-transfer smear, (t_tr/N) times the column's light; interline leakage smear.
  - **What it shows:** a star field with one very bright star for four sensors (frame-transfer CCD, CCD with anti-blooming, interline CCD, CMOS), the charge down that star's column, and the bloom length against exposure compared with the column charge over the full well.

  Checks: charge conservation and the number of full pixels; the smear formula; the CCD frame total; and clipping for the other sensors. The catalogue's *Blooming & smear* entry links to it.

## [1.98.0] - 2026-12-01

### Added
- **New laboratory: Pointing jitter** (`#/jitter`). How a space telescope's wobble during an exposure blurs its stars:
  - **The model:** random Gaussian jitter, a vibration and a drift, convolved with the Airy pattern by FFT, for 6.5 m, 2.4 m and 0.3 m mirrors at any wavelength.
  - **What it shows:** the star without and with the motion, a close double star merging, the Strehl ratio against jitter (exact, and the 1/(1 + π²σ²/2) rule), and the encircled energy.
  - **Measured values:** JWST's jitter from commissioning (about 1 mas per axis, Rigby et al. 2023) and Hubble's from STScI.

  Worker task `jitter`. Checks: the encircled energy of the Airy pattern; Strehl ratios by FFT against a radial integral; the small-jitter limit; and drift and vibration against 1-D averages. The catalogue's *Pointing jitter* entry links to it, completing the time-and-motion group (its further-reading list is removed).

## [1.97.0] - 2026-12-01

### Added
- **New laboratory: Frame-rate conversion & 3:2 pulldown** (`#/pulldown`). Why panning shots judder:
  - **Cadences:** 24 frames per second on 60 Hz (3:2), 5:5 on 120 Hz, the projector's double flash, PAL's 2:2 with its 4 % speed-up, and native 60p, with the telecine fields of interlaced video and the NTSC rates.
  - **What a following eye sees:** a panning fence and sign blurred by the retinal image computed for each cadence, the profile of one post, and the uneven sawtooth of picture position against the eye.

  Checks: the cadences and mixed interlaced frames; NTSC and PAL numbers; hold lengths, double images and retinal normalisation. The catalogue's *Frame-rate conversion & 3:2 pulldown* entry links to it.

## [1.96.0] - 2026-12-01

### Added
- **New laboratory: Exposure metering & sunny 16** (`#/metering`). Why a light meter turns snow grey:
  - **The meters:** reflected-light metering (average, centre-weighted, spot) against an incident meter, with the ISO 2720 meter equations.
  - **What it shows:** four illustrative scenes (street, snow, black cat, backlit), the photograph each exposure gives with clipped highlights striped, a histogram of scene brightness against the exposure, and how far each mode is from the incident reading.
  - **The grey card the meters agree on** (πK/C), and the sunny-16 rule compared with Kodak's daylight exposure table.

  Checks: the meters' agreement at πK/C; sunny 16 as the incident reading under 256C; the rendering of the meter grey; and the readings on the scenes. The catalogue's *Exposure metering & sunny 16* entry links to it, which completes its group (the further-reading list is removed).

### Changed
- Catalogue: the *Time-delay integration* entry links to the Earth-observation laboratory (`#/earthobs`), whose TDI-stages control and theory already cover it.

## [1.95.0] - 2026-12-01

### Added
- **New laboratory: Electron-multiplying CCDs** (`#/emccd`). How single photons get above the read noise:
  - **The gain register:** mean gain G = (1 + p)^N and the excess-noise factor of Robbins & Hadwen, checked against the exact moments of the multiplication cascade and a Monte-Carlo register.
  - **Outputs:** the Erlang distribution of the output for 1, 2 and 3 electrons (Basden, Haniff & Mackay), with the photon-counting threshold.
  - **Signal-to-noise ratio** against light level for an ordinary CCD, the linear EMCCD and photon counting. Photon counting follows from the probability of a count by error propagation, with read-noise false counts, threshold loss, coincidences and clock-induced charge. An ordinary CCD taking one long exposure is shown for comparison.
  - **Simulated stacks** of a faint galaxy for the three ways of reading.

  Worker task `emccd`. The catalogue's *Electron-multiplying CCDs* entry links to it.

## [1.94.0] - 2026-12-01

### Added
- **New laboratory: Field flatteners** (`#/flattener`). Why a flat sensor cannot be sharp everywhere behind a curved image, and how a weak lens just in front of it straightens the field:
  - **The model:** the Hubble Ritchey–Chrétien layout over ±0.1°, with a hypothetical plano-concave flattener in N-BK7, CaF2 or N-SF11. The flattener's strength is a fraction of the Petzval sum it cancels, and its distance from the sensor is adjustable. Every ray is traced exactly, and the flat sensor sits at the best focus averaged over the field.
  - **What it shows:** spot diagrams in three colours across the field with the Airy disc; the tangential, sagittal and Petzval focal surfaces; and the blur across the field.
  - **The costs:** distortion (about 2.7 %, almost independent of the distance), a longer focal length, and lateral colour and astigmatism that grow with the distance.

  Worker task `flattener`. Checks: the Petzval sum with the flattener; the traced Petzval surface against h²P/2; a flat plate changing nothing; distortion against Seidel S_V; the focal-length change against the thin-lens magnification; and a focus search that moves its window. The catalogue's *Field flatteners* entry links to it.

## [1.93.0] - 2026-12-01

### Added
- **New laboratory: Total internal reflection** (`#/tir`). Light that cannot leave the glass:
  - **Fresnel and phases:** complex Fresnel amplitudes from glass into air at every angle, the phase each polarisation picks up on total reflection, and the retardance with its maximum (Fresnel's rhomb).
  - **Frustrated TIR:** the light crossing an air gap, from the Airy sum with an evanescent layer, and the depth of the evanescent wave.
  - **Porro prisms:** rays traced from the objective's pupil through four 45° faces, for N-BK7 and N-BAK4. The exit pupil of N-BK7 prisms grows grey edges below f/4.93; N-BAK4 stays round to f/3.30. A side view shows the rays that leak out.

  Checks: Fresnel reflectances against the thin-film code; the critical angle; the retardance formula, its maximum and the rhomb's 45° at 48.6° and 54.6°; the air gap against the transfer-matrix thin film below θc and its e^(−2κd) decay above; and the Porro clipping f-numbers. The catalogue's *Total internal reflection* entry links to it, which completes the stray-light group (its further-reading list is no longer needed).

## [1.92.0] - 2026-12-01

### Added
- **New laboratory: Scatter from surface roughness** (`#/scatter`). Why every polished surface puts a faint halo around a bright reflection:
  - **The model:** a random surface with an exponential autocorrelation (the K-correlation PSD with C = 2), sampled four points to a wavelength on 512 × 512 points, turned into a thin phase screen for a mirror or a lens surface, and its far field computed by FFT. The angle of incidence is snapped to a frequency bin.
  - **What it shows:** the surface and its scatter over every direction to the horizon on a log scale; the ring-averaged BSDF against the smooth-surface theory g²·PSD(f)/λ²; and the total integrated scatter against roughness, (4πσ cos θ/λ)² and 1 − exp(−(4πσ cos θ/λ)²). Readouts give the roughness in the band that scatters, the light left in the beam and the light the thin screen sends into evanescent directions.
  - **Mirrors and lenses:** a lens surface (n = 1.5) scatters 1/16 of what a mirror of the same roughness does.

  Worker task `scatter`. Checks: the band integral of the PSD; the realised variance; TIS = (gσ)² and the Debye–Waller factor exp(−(gσ)²) for the specular beam; the BSDF against g²·PSD/λ²; and the mirror-to-lens ratio of 16. The catalogue's *Surface-roughness scatter* entry links to it.

## [1.91.0] - 2026-11-30

### Added
- **New laboratory: Dust on the sensor** (`#/dust`). Why specks on the cover glass hide at f/2.8 and show at f/16:
  - **The model:** Fresnel shadows of opaque specks (Babinet's principle; the Poisson–Arago spot on the axis), averaged over 700 directions of the cone of light from the lens and over five wavelengths. The tables are cached, so the aperture slider only re-averages.
  - **What it shows:** a patch of clear sky with four specks, their profiles against the geometric ones, and the darkness against f-number. The light missing from each spot equals the speck's area. Diffraction fills the black core of a speck wider than the cone and changes the depth by several per cent near r ≈ ρc.
  - **Dust on the front lens** takes away only its share of the pupil.

  Worker task `dust`. Checks: the Poisson–Arago spot; the cone radius and centre loss; the deficit against the speck's area; the diffracted core; and the front-lens share. The catalogue's *Dust & scratches on optics* entry links to it.

## [1.90.0] - 2026-11-30

### Added
- **New laboratory: Lens hoods** (`#/hood`). Straight rays from a bright source, tested against the hood's wall (cylindrical or flared), show:
  - which part of the front glass the source lights, for every direction, as a polar map with the frame outlined;
  - the longest round hood that clears the corners, L = (R₀ − a)/(tan θ_diag − tan β);
  - a petal hood cut back to the picture's limits by azimuth, from rays of the frame's border through the pupil's rim;
  - cross-sections and the petals' profile.

  Checks: wall intersections; the lit share against the closed form for a cylinder; the rule against the traced limit; and a petal hood that clears every frame point and shades better than the round hood that fits. The catalogue's *Lens hoods* entry links to it.

### Changed
- Catalogue: the *Zodiacal light* entry links to the natural-night-sky laboratory (`#/nightsky`), which computes it from Leinert's table across the whole sky.

## [1.89.0] - 2026-11-30

### Added
- **New laboratory: Aspheres & the sine condition** (`#/aplanat`). Four f = 100 mm, f/2.5 singlets, traced exactly:
  - **A plano-convex sphere both ways round:** curved side first it has 11 times less coma than flat side first.
  - **A flat-first hyperbola (k = −n²):** no spherical aberration, but it offends Abbe's sine condition by 5.6 % and has 196 µm of sagittal coma 2° off the axis. That is almost the coma of the sphere facing the same way: a conic at the stop removes spherical aberration, not coma.
  - **A lens bent for no coma, with one conic surface,** solved for this page: within ±15 µm and an OSC of 10⁻⁴.

  The page shows:
  - Conrady's offence against the sine condition, against traced sagittal coma (exact without spherical aberration);
  - zonal charts, ray fans and spot diagrams at the best focus;
  - the aplanatic points of a glass sphere.

  Checks: focal lengths; zero spherical aberration of the hyperbola; the flat-first sphere's coma against the hyperbola's; OSC against traced coma (to 1.5 % at 5°); the aplanat's residuals and shape factor; and the sphere's image at nR with n sin u / sin u′ = n². The catalogue's *Aspheric surfaces* and *Abbe sine condition & aplanatism* entries link to it.

## [1.88.0] - 2026-11-30

### Added
- **New laboratory: Waveplates & circular polarisers** (`#/waveplates`). Quarter-wave plates from measured dispersion:
  - **Crystals:** quartz (Ghosh 1999) and MgF₂ (Dodge 1984).
  - **Plates:** zero-order, multi-order, and an achromatic pair of crossed quartz and MgF₂ plates, exact at 460 and 650 nm and within 0.03 waves of a quarter from 420 to 680 nm.
  - **The light after each plate,** colour by colour on the Poincaré sphere (Jones calculus), with the retardance across the spectrum.
  - **The camera's circular polariser:** behind it, a glass beam splitter reflects (Rs + Rp)/2 whatever the rotation, while a linear or reversed filter swings it between Rp and Rs. Held against a mirror, it lets back cos²Γ, and the swatches show the colour of that leak.

  Checks: crystal indices; plate thicknesses; |S₃| = 1; conservation of S₀; Malus's law; the mirror leak against cos²Γ; and the beam-splitter limits with Rp = Rs² at 45°. The catalogue's *Waveplates & retardance* and *Circular polarisers (cameras)* entries link to it.

## [1.87.0] - 2026-11-30

### Added
- **New laboratory: Contrast sensitivity & Mach bands** (`#/csf`). How faint a pattern the eye can see, by stripe width:
  - **Barten's model:** his 1999 physical model (optical MTF, photon and neural noise, lateral inhibition, and a pupil and blur that follow the light), checked against the colour-science library's reference values to 10⁻¹².
  - **A Campbell–Robson chart:** scaled to the reader's viewing distance and the chart's measured width, with the model's threshold and the limit of an 8-bit screen drawn over it.
  - **Sensitivity curves** at five luminances, beside the Mannos–Sakrison curve that the catalogue quotes.
  - **Mach bands** from a centre–surround receptive field, and the acutance of the edge.

  Checks: the colour-science values; the peak's rise with luminance; the chart's contrast on every row; and the bands' positions and disappearance without inhibition. The catalogue's *Contrast sensitivity function* and *Mach bands & acutance* entries link to it.

## [1.86.0] - 2026-11-30

### Added
- **New laboratory: The Purkinje shift** (`#/purkinje`). As light fades, rods take over from cones. The page shows:
  - the CIE 1951 scotopic V′(λ) (from the CVRL database) against the photopic V(λ);
  - CIE 191:2010 mesopic photometry (MES2), solved for the largest adaptation coefficient m (the one the CIE iteration finds; with the CIE's a and b there can be several);
  - the peak sensitivity moving from 555 to 507 nm;
  - the ColorChecker under six lights, as the cones alone would see it and with the rods taking part. Colours are adapted to the light's white. The red patch is 1.9 times as bright as the blue one in daylight vision and 0.74 times as bright with the eye adapted to 0.1 cd/m².
  - S/P ratios computed from the spectra (D65 2.46, illuminant A 1.41, sodium 0.56 and 0.22), and the mesopic effect of each light for street lighting.

  Checks: the peaks of V and V′; the S/P ratios; bisection against the CIE fixed-point iteration; the limits; and S/P = 1. The catalogue's *Purkinje shift* entry links to it.

## [1.85.0] - 2026-11-30

### Added
- **New laboratory: The green flash** (`#/greenflash`). The last light of the setting Sun, computed as follows:
  - **Rays:** traced from the eye to space through a spherical, layered atmosphere (arc-length Runge–Kutta, which keeps Bouguer's invariant), at 430, 550 and 680 nm, with the other colours interpolated in n − 1.
  - **Extinction:** Rayleigh, aerosol and ozone, integrated along each ray.
  - **Picture:** the Sun as a limb-darkened blackbody in 16 wavelengths, as seen through a telescope.
  - **The last seconds:** the colour and brightness of what is left, second by second, with a player at quarter speed.
  - **Results:** the green image sits about 15″ above the red one; blue is scattered away; the last light is green for about a second in a standard atmosphere, and none is left in thick haze. A warm sea (inferior mirage) or a warm layer above the eye (mock mirage) changes the refraction, and the inversion stretches the flash.

  Checks:
  - refraction against Bennett's formula and (n − 1) tan z;
  - Bouguer's invariant;
  - convergence of the step size and of the colour interpolation;
  - air masses along the traced rays;
  - the light of a disc without air.

  The catalogue's *Green flash* entry links to it.

## [1.84.0] - 2026-11-30

### Added
- **New laboratory: Nulling interferometry** (`#/nulling`). Telescopes combined in antiphase cancel a star and pass the light of its planet. The page draws transmission maps on the sky for a Bracewell pair (sin²), a line of four with weights 1 : −3 : 3 : −1 (sin⁶) and the phase-chopped X-array (an antisymmetric map, as planned for LIFE). It computes:
  - the starlight leaking from the star's disc, exact for the pair and with slopes θ² and θ⁶;
  - the instrument's own leak from random pistons and amplitude errors, averaged over seeded draws and checked against the closed form (φ² + ε²)·Σ|w|²/(Σ|w|)²;
  - a delay line that nulls only at its design wavelength;
  - the planet's thermal contrast from its equilibrium temperature (an Earth beside the Sun: 255 K, 8.4 × 10⁻⁸ at 10 µm);
  - the planet's signal as the array turns.

  Checks: the disc average against ½(1 − 2J₁(k)/k); sin² and sin⁶; antisymmetry; the Monte-Carlo leak against (δφ² + δa²)/4; and the delay-line leak. The catalogue's *Nulling interferometry* entry links to it.

## [1.83.0] - 2026-11-27

### Added
- **New laboratory: Sensor (red-dot) flare** (`#/sensorflare`). The grid of red dots around a bright source. The sensor's microlenses act as a reflective two-dimensional grating, with order shares from the Fourier coefficients of the reflected phase over one cell. Each order travels to the IR-cut filter and back, and lands as a defocused image of the aperture, about 2d/N across. Every disc is drawn exactly for every wavelength from 400 to 780 nm, so stopping down past N = p/λ (f/6.2 for 4 µm pixels in red light) separates the dots. The dots are red because the light has crossed the filter once and been reflected by it once: T(1 − T) peaks at the cut-off edge, which moves to the blue at oblique angles. An absorbing-glass filter makes them several stops fainter and grey. Street lamp, LED or the Sun, whose image widens every dot (they then separate only above 1/(λ/p − r☉/d), or never); a side view and the order shares. Which surface reflects the light back is not settled (accounts name the IR-cut filter, the cover glass, the low-pass filter stack or the lens), and the page says so. Checks: square-wave and sinusoidal phase gratings (cos²(φ/2), (2/π)² sin²(φ/2), J_m²); orders from a finite patch of pixels; energy and position of each disc; the gap that opens exactly above N = p/λ; and the direct image's energy. Worker task `sensorFlare`. The catalogue's *Sensor (red-dot) flare* entry links to it.

### Fixed
- README: the laboratory count in the introduction (seventy-seven; it had stayed at seventy-two since v1.70).

## [1.82.0] - 2026-11-26

### Added
- **New laboratory: Zone plates & Talbot images** (`#/zoneplate`). A Fresnel zone plate, whose field on the axis is an exact sum over its zones: N² at the focus, that is 1/π² of a perfect lens of the same size, or 4/π² for a phase plate. It has foci at f/3 and f/5 and a focal length that scales as 1/λ; the focal spot is shown beside the Airy pattern. And a Talbot carpet behind a grating, built from its diffraction orders with exact or paraxial phases: self-images at 2d²/λ, half-period-shifted ones halfway, and a measure of how well the grating re-forms along the way. Checks: the zone-plate sums; the quarter-Talbot identity; and conservation of light at every distance. The catalogue's *Fresnel zone plates* and *Talbot self-imaging* entries link to it.

## [1.81.0] - 2026-11-26

### Added
- **New laboratory: Laser guide stars & the cone effect** (`#/lgs`). A laser spot at height H lights a high turbulent layer through a footprint shrunk by 1 − h/H. The error this leaves after correction, with piston and tilt removed, comes from a fourfold integral of the Kolmogorov structure function, evaluated by Monte Carlo over pairs of aperture points. It reproduces Noll's residuals when the laser sits at the layer's height (1.032 and 0.133 against 1.0299 and 0.134), and random phase screens agree within their scatter. The page shows the geometry, one realisation of the layer as the star and the laser see it, d₀, and the Strehl ratio against the laser's height and the telescope's size. The catalogue's entry links to it.

## [1.80.0] - 2026-11-26

### Added
- **New laboratory: Gaussian laser beams** (`#/gaussbeam`). The waist, the Rayleigh range and the far-field angle, and the complex beam parameter through a thin lens. The waist lands beyond the focal plane, by up to f²/2z_R when the lens is z_R farther than f from the laser's waist (Self 1983). Also the Gouy phase, and beam quality M² with its embedded Gaussian. The focused spot is computed independently by the Fresnel integral through the lens's clear aperture, and shows rings when the lens clips the beam. Checks: the matrix route against Self's formula; Fresnel widths against the q-parameter to 2·10⁻⁴; and the power through the aperture. The catalogue's *Gaussian beams* entry links to it.

## [1.79.0] - 2026-11-26

### Added
- **New laboratory: Pinhole camera** (`#/pinhole`). The exact Fresnel diffraction pattern behind a round hole, with the subject at any distance. The transfer function comes in closed form (the overlap of two shifted pupils with a linear phase), and it turns negative for large holes (contrast reversal). The sharpest pinhole is found by three measures, 1.72, 1.50 and 1.38 √(fλ), against Rayleigh's 1.9. The page also gives the f-number and sunlit exposure, and photographs a star chart through the hole at 610, 550 and 465 nm. Checks: the axis against 4 sin²(πN/2), the transfer function against the Hankel transform of the pattern, the Airy and shadow limits, and energy conservation. The catalogue's *Pinhole camera* entry now links to it.

## [1.78.0] - 2026-11-24

### Added
- **Starshade: diffraction of sunlight at the petal edges.** Besides the reflection off rounded edges, every edge diffracts sunlight as a knife edge does, at edges facing the Sun and facing away from it. Keller's half-plane coefficient averaged over polarisation gives |D|² = λ/(4π² sin²β), checked against Sommerfeld's exact half-plane solution to 10⁻⁴, so each spot has C_d = λ⟨R_c⟩(d/AU)²/(4π² sin³β z²). The edge radius slider now starts at 0, a knife edge that only diffracts. Diffraction spots are blue on the drawing, and a readout splits the glint into reflected and diffracted.
- **Starshade 3-D view with the optimised profile.** With *Real petals with the optimised profile* switched on, the 3-D view draws the optimised shade, its inner-working-angle line at its own radius, and its own shadow on the telescope's plane. `starshadeScene` and `outline` in `starshade3d.js` take a tabulated profile.

## [1.77.0] - 2026-11-24

### Added
- **Starshade: sunlight glinting off the petal edges.** With the Sun behind the shade, an edge rounded to a radius a reflects sunlight towards the telescope wherever its outward normal points at the Sun's azimuth. In geometrical optics the radiant intensity there is R S a R_c / 4cos(β/2), confirmed to 1 % by a brute-force sum over a reflecting torus. The Sun's disc is averaged over, which keeps the result finite where the outline straightens. New controls set the Sun's angle and direction, the edge radius, the reflectance and the star's distance. A new panel shows the spots blurred into the telescope's Airy patterns, gold dots mark them on the drawing, and readouts give the brightest point and the total, both relative to a Sun-like star. Averaged over the Sun's azimuth, the glinting radii add up to the free edge length / 2π to 0.3 %. The diffraction of sunlight at the edges is not included.

## [1.76.0] - 2026-11-24

### Added
- **Starshade: real petals with the optimised profile.** A switch gives the drawing, the exact two-dimensional shadow, the petal errors (turn, width, slide, ripple) and the telescope's image the profile found by linear programming. The petal code now takes any profile: the hypergaussian or a tabulated one, whose edges bend at its nodes, so these become panel boundaries of the edge integral. The inner working angle of a tabulated profile is drawn where A falls to 1/e, as a + b is for the hypergaussian. On the axis the edge integral matches the radial integral, and off it the Bessel series of the petal terms (now also for tabulated profiles), to 3 × 10⁻¹⁰ in field.

## [1.75.0] - 2026-11-24

### Added
- **Starshade: an optimised petal profile.** The field behind the shade is linear in its profile A(r), so the darkest profile is the solution of a linear program, as in Vanderbei, Cady & Kasdin (2007). A button finds it for a shade whose tip radius is a chosen share of the hypergaussian's. The program covers the telescope and 400–1000 nm, with the profile monotone, between 0 and 1, and bent no more sharply than the hypergaussian. Worst points found by a dense check, evenly spaced in Fresnel number, are added and the program is solved again. The result is checked independently with the radial integral. With a 20 % smaller tip radius the worst leak over the band is about 2 × 10⁻¹¹, against 2.4 × 10⁻⁷ for the full-size hypergaussian at 1000 nm. New: a chart of both profiles, overlays on the shadow profile and suppression spectrum, the dense simplex solver `js/lib/lp.js` (tested against duality certificates) and the worker task `occulterLP`.

## [1.74.0] - 2026-11-24

### Added
- **Starshade: random ripple along every edge.** A fourth petal error, the kind starshade error budgets describe by its spatial spectrum. Each of the 2N edges moves along its normal by its own sum of 24 sinusoids, with periods from 0.25 to 8 m, a power-law spectrum, a chosen RMS and a seeded random draw. The ripple fades out in the valleys, where neighbouring petals meet, and at tips narrower than a millimetre. First-order perturbation theory, δE = (i/λz)∮e^{iπs²/λz}δ ds, agrees with the exact edge integral to 0.2 %. Averaged over the random phases it gives a new chart of the leak from each ripple period, which peaks at λz/(a+b), where the ripple keeps step with the Fresnel zones on the outer petals. A readout gives the leak expected over all draws. For the default shade, 100 µm RMS adds about 3.6 × 10⁻¹⁰, 98 % of it from periods of 1.3–2.5 m. New worker task: `rippleSens`.

## [1.73.0] - 2026-11-24

### Added
- **Field-dependent PSF: field maps from real rays.** At 11 × 11 field points, 316 rays are traced exactly through Hubble's mirrors or a three-mirror anastigmat with JWST's first-order layout, and a 28-term Zernike fit (through sixth order) gives each point's wavefront. A full-field display draws astigmatism as lines and coma as arrows over the RMS map, and a chart plots the Zernike terms against field angle. The page's errors (primary conic, secondary despace, decentre and tilt) move the traced mirrors too. For Hubble the traced coefficients match the third-order theory to about 1 %, and the zeros of the traced astigmatism fall on the nodal-theory nodes. In the anastigmat, coma grows as H³ and astigmatism as H⁴: fifth-order terms, as the aperture scaling also shows. `aimRay` accepts a field point given as two angles. The worker task is `fieldMap`, in `js/lib/fieldtrace.js`.

## [1.72.0] - 2026-11-19

### Added
- **Catalogue: a symbol legend for every equation.** Under each entry's equation, every symbol with what it stands for: 975 symbols for the 258 entries, written from the entries' own explanations. A test checks that every listed symbol occurs in its equation and renders in KaTeX. The legends are explanation text and stay English for now.

### Added
- **Catalogue: references under every entry.** An entry that a laboratory simulates lists that laboratory's references; the 30 entries no laboratory simulates list general texts for their group (only books the laboratories already cite, without chapter numbers). They are printed too. The laboratories' lists are copied into `js/lib/labrefs.js` by `scripts/labrefs.mjs`, which `npm run check` runs to keep the copy current and which rejects any laboratory whose references are not one literal list.

### Added
- **Catalogue: print or save as PDF.** A group's *Print or save as PDF* button (and Ctrl+P) prints the group with every entry opened: example, explanation and equation. A print style sheet sets dark type on white, leaves out the sidebar, navigator, search and buttons, keeps headings with their text, prints a laboratory's references once per group, and adds the group's link and the date. The PDF comes from the browser's own print dialogue, with no library. Smoke test in print media.

## [1.71.0] - 2026-11-19

### Added
- **Starshade: real petals.** The shadow is now also computed exactly for the binary petal outline in two dimensions, from the Fresnel integral collapsed onto the edge (the boundary-diffraction form, E = 1 + (1/2π)∮(e^{iks²} − 1) dα), with Gauss–Legendre panels sized to the Fresnel zones and a trig-free sum along grid rows. The number of petals now matters. Three petal errors can be set: one petal turned sideways, every edge moved outwards along its normal, or one petal slid rigidly outwards along its axis (which opens thin slits along the valleys); neighbouring petals that would overlap are merged. Over a 4 m telescope at 80 000 km a 1 mm turn raises the leak about ninefold, edges 0.1 mm too wide 27-fold, a 1 mm slide less than fourfold. Shades that would need more than 30 000 edge points (big shades, short distances, short wavelengths) are computed only at the wavelengths that fit, and the page says so. New pictures: the shadow over the telescope with the real petals, and the telescope's image of the leaked starlight in contrast units, which puts the leak beside the faulty petal just outside the inner working angle. The readouts give the suppression with real petals and the brightest leak beyond the inner working angle; the spectrum gains a real-petal curve. On the axis the edge integral equals the radial model for any number of petals; off it, it agrees with the Bessel series of the petal terms (J_N, J_2N, …) to 10⁻¹² in field, and its azimuthal mean is the radial model. Glossary entries: inner working angle, Bessel function, Fraunhofer transform, error budget.

### Fixed
- Starshade: Bessel J₀ is now accurate to 10⁻¹² (power series, then Hankel's asymptotic series). The polynomial fits used before were good to only 5 × 10⁻⁸, which shifted shadow intensities near 10⁻¹² by several per cent.

## [1.70.1] - 2026-11-18

### Fixed
- Vignetting: the traced section's slider is now labelled *Diameters of the elements other than the stop*; it always set every element's clear radius except the stop's, not only the front and rear ones.

## [1.70.0] - 2026-11-18

### Added
- **A new laboratory: integral-field spectroscopy** (`#/ifu`). An image slicer cuts an 8″ field into 8, 16 or 32 strips and lays them end to end along one slit. A rotating disk galaxy (arctangent rotation curve; Hα, [N II] and [S II] at their air wavelengths, star-forming knots, stellar continuum) is built as a data cube, blurred by seeing wavelength by wavelength, sliced and dispersed onto a detector with photon and read noise, and the cube rebuilt from the frame. The slice is the slit: R falls as the slices widen, and light off a slice's centre lands at another wavelength (the slit effect, traced row by row). Hα is measured by moments in every spaxel, with the instrumental width calibrated like an arc line and the window kept clear of [N II]; maps of flux, velocity and velocity dispersion (masked below S/N 5 and 10) and the spectrum of any spaxel, chosen by clicking or with sliders. Computed in the worker, the noise-free frame cached across exposure times. Tests: photons conserved through slicer and detector to 10⁻⁴, the beam-smeared and slit-shifted velocity field recovered to 0.2 km/s, widths in quadrature within 0.6 km/s, velocity scatter at the photon-noise limit within 12 %, no first-moment bias at the S/N mask. Catalogue entry and glossary terms (integral-field unit, image slicer, data cube, spaxel, beam smearing).

### Changed
- Spectroscopy: the integral-field unit, described there, now links to the new laboratory.

## [1.69.0] - 2026-11-18

### Added
- **Vignetting: relative illumination traced through real lenses.** A new section traces the Cooke, Tessar, Double-Gauss, Petzval, retrofocus and Biogon prescriptions: at each field angle the area of the bundle that passes every surface (its outline found by bisection from the chief ray) and the real image height give the relative illumination by energy conservation, RI = A⊥(θ)/A⊥(0) · f² sin θ/(h dh/dθ), which is exactly cos⁴θ for a thin lens. The element diameters (from just the axial beam to the full-field beam) and stopping down separate mechanical vignetting from the natural falloff; the transmitted bundles are drawn at five field angles. Computed in the worker. Agrees within 1.2 % with the image-space direction-cosine method and with a dense Monte Carlo trace; the Biogon reaches 39 % at 45° against cos⁴'s 25 %.

## [1.68.0] - 2026-11-18

### Added
- **Colour science: TLMF-2013 and the colourist's advice.** A switch compares the light either with its own reference (TLCI) or with a second light (TLMF-2013, the EBU's luminaire matching factor): the camera stays balanced to the second light, the first is only scaled to the same luma, and all 24 patches count, so a colour cast on the greys shows. Two lights that look the same white can match badly for the camera (a red-enhanced LED against tungsten: TLCI 67, TLMF 12). Under the chart, the colourist's advice table of Tech 3355 gives the corrections in lightness, chroma and hue for 12 hue sectors; for CIE FL1 it agrees in direction everywhere with the document's daylight-tube example. Glossary entry for TLMF.

## [1.67.0] - 2026-11-18

### Added
- **Colour science: TLCI-2012, the light as a television camera sees it.** For the chosen light, the EBU's Television Lighting Consistency Index (Tech 3355): a standard broadcast camera (balanced on a 90 % grey, the EBU matrix, 90 % saturation, BT.709 curve) and display (gamma 2.4, BT.709 primaries) render the 18 coloured ColorChecker patches under the test light and a reference of the same colour temperature; CIEDE2000, a fourth-power mean and Qa = 100/(1 + (ΔE/3.16)^2.4). The chart shows each patch as the camera codes it, with the test light inset and errors above the 3.16 watershed framed. All tables (`js/lib/tlcidata.js`) are transcribed from Tech 3355 and checked against its printed sums; the colour temperature uses its tabulated Planckian and daylight loci. Matches a Sekonic C-7000's TLCI of 99 (and its TM-30 and CRI) for a measured light; CIE FL1 gives D6426, d −0.71 and Qa 47, near the document's daylight-tube example (D6434, −0.7, 50). Glossary entry for TLCI.

## [1.66.0] - 2026-11-18

### Added
- **Colour science: CIE 2017 fidelity and ANSI/IES TM-30.** For the chosen light, the page now also judges 99 colour evaluation samples (natural objects, skin, textiles, paints, inks) in CAM02-UCS: the fidelity index Rf of CIE 224:2017, the TM-30 gamut index Rg, the chroma and hue shift in each of 16 hue bins and the colour vector graphic, beside the classic Ra. The reference light blends black body and daylight between 4000 and 5000 K. Reproduces the official CIE and IES spreadsheets' values for CIE FL1, FL2 and a 3287 K test spectrum: Rf 80.6, 70.1 and 81.6, FL2's Rg 86, every sample score within 0.06 and every hue bin. New data file `js/lib/cesdata.js` (CIE 1964 10° observer and the 99 samples, from colour-science, BSD-3-Clause); glossary entries for the colour rendering, fidelity and gamut indices.

### Fixed
- Colour science: the rainbow fill under the light's spectrum was not drawn (it read the translation function instead of the spectrum).

## [1.65.1] - 2026-11-18

### Changed
- ROADMAP: the status overview counts 71 laboratories and 257 catalogue entries, its diagram runs to v1.65 and lists only what is still open, and the contents list the v1.45–v1.65 milestones. CLAUDE.md: the next-work summary covers v1.42–v1.65.

## [1.65.0] - 2026-11-13

### Added
- **New laboratory: Zoom lenses: moving groups** (`#/zoom`). A four-group zoom (+ − + +) traced paraxially from 30 to 106 mm and animated: the variator moves linearly and the compensator follows its cam so the front groups stay afocal and the image never leaves the sensor (parfocal); the stop in the fixed master group keeps the f-number constant while the entrance pupil grows; the cam curves; the view through the lens zooming into a test chart; and the focus error when the compensator is pushed off its cam (the image moves (f₄/f₃)² times as far, at every focal length) or locked. The catalogue's "Parfocal zooms" entry now opens it, with a new entry on constant-aperture zooms.

## [1.64.0] - 2026-11-13

### Added
- **New laboratory: Haze & aerial perspective** (`#/haze`). Seven ridges from 0.4 to 70 km fading into the airlight, rendered from spectra with Koschmieder's law: Rayleigh scattering of air computed from its refractive index (5.16 × 10⁻³¹ m² at 532 nm against Bucholtz's 5.168, a clean-air visual range of 341 km) and haze with Ångström's λ^−α; the airlight follows the Sun's direction, so backlit haze glows; a polarising filter darkens the molecular airlight and an infrared camera at 850 nm sees much farther. Charts of contrast against distance at four wavelengths and of extinction against wavelength. The catalogue's "Aerial perspective & haze" entry now opens it, with a new entry on Koschmieder's visual range.

## [1.63.0] - 2026-11-13

### Added
- **New laboratory: Laser speckle & coherent imaging** (`#/speckle`). A printed target or an edge on a rough surface imaged through a round lens by Fourier optics, in laser light next to incoherent light: speckle grains of 1.22 λN with exponential statistics, a histogram against the gamma law, and how a rotating diffuser, two polarisations, a larger source (Abbe's method, computed on all cores) or camera pixels larger than a grain lower the contrast towards 1/√M; a cut across the bars or the edge with the coherent 18 % overshoot, and the coherent and incoherent transfer functions. The catalogue's "Coherence & speckle" entry now opens it, with a new entry on coherent and incoherent imaging.

## [1.62.0] - 2026-11-13

### Added
- **New laboratory: Light-field camera: focus after the shot** (`#/lightfield`). A scene of cards at four depths recorded through a main lens and a microlens array as a 4-D light field (one ray per sensor pixel, rendered on all cores); photographs are made from it afterwards by shift-and-add of the sub-aperture views, with click-to-refocus, a synthetic aperture and a movable viewpoint. The raw sensor shows the lens's aperture under each microlens, an epipolar-plane image shows depth as slope, and a chart compares the blur of an ordinary photograph with the light field's N-times deeper refocusing range. Checked against the predicted disparity between views (to 0.05 microlens) and the sharpening at the right depth.

### Fixed
- The wavefront-sensing page's three charts have names from the start, so screen readers (and the browser check) no longer meet unnamed "Chart" drawings while the slow adaptive-optics simulation is still running.
- The offline check "the failed update is reported to the page" waits up to 30 s for the worker's warning instead of a fixed 6 s, so it no longer fails on slow machines such as a Raspberry Pi, where re-caching the whole app takes longer.

## [1.61.0] - 2026-11-13

### Added
- **New laboratory: Thermal focus shift & athermal design** (`#/thermal`). A camera lens (one glass or a cemented achromat) in its barrel, or a Hubble-like Cassegrain telescope on its truss, from −40 to +60 °C: a cross-section coloured by temperature with the focus moving off the sensor, the star the system images (Fourier optics) with a cut through it, focus error against temperature with the depth of focus ±2λN², the athermal chart of glasses with the barrel's −α, and how many kelvin each truss material tolerates. Glass index against temperature from SCHOTT's six-constant formula and the air's index from Edlén's, so a lens can also be taken from air into vacuum; checked against all 42 relative dn/dT values of TIE-19's table for 14 glasses, the (m² + 1) amplification of a secondary's movement and homologous expansion.

## [1.60.0] - 2026-11-13

### Added
- **New laboratory: Microlensing: finding planets with gravity** (`#/microlensing`). A star with a planet drifts in front of a star in the Galactic bulge: the source plane as a caustic map with a zoom where the source crosses the planet's caustic, the images a perfect telescope would see around the Einstein ring (with a true-size inset of the brightest arc), a light curve with a 72-day season of Roman-like photometry every 15 minutes, and the planet's signal against the star alone with its Δχ² and whether it passes the detection threshold of 160. Images from Witt & Mao's binary-lens quintic, caustics from the critical-curve quartic, limb-darkened finite sources by Gould's hexadecapole and by contour integration near caustics; the light curve is computed on all cores, a quick version first. Checked against Paczyński's A(1) = 3/√5, the uniform disk √(1 + 4/ρ²), the sum rule of the five signed magnifications, the caustic topologies of equal masses and the planetary caustic at s − 1/s.

## [1.59.0] - 2026-11-12

### Added
- **New laboratory: Airglow & zodiacal light: the darkest sky** (`#/nightsky`). The whole night sky from a dark site as a long exposure and as a brightness map in mag/arcsec²: airglow from a layer 90 km up through the van Rhijn factor and the solar cycle, and zodiacal light from Leinert et al.'s (1998) measured table, with the zodiacal cone and the gegenschein, both dimmed by extinction. Charts of the zodiacal light against longitude from the Sun and of the sky from horizon to zenith; the zenith comes out at 21.9 mag/arcsec², and the page reports the faint stars a brighter patch of sky costs. A catalogue entry links it (251 phenomena).

## [1.58.0] - 2026-11-12

### Added
- **New laboratory: Phase angle & sun glint** (`#/glint`). A sphere of matt cloud (Lambert), dusty regolith (Lommel–Seeliger) or ocean shaded at any phase angle; disk-integrated phase curves computed in the worker against their closed forms and the measured Moon, whose half phase is 11 times fainter than full; the Sun's glint on a wind-roughened sea with Cox & Munk's slope distribution and Fresnel reflectance, seen straight down from orbit and along the Sun's plane for several wind speeds. A catalogue entry links it (250 phenomena).

## [1.57.0] - 2026-11-12

### Added
- **New laboratory: Star trackers: finding your way by the stars** (`#/startracker`). A star tracker's field drawn from the sky's star counts, with the stars it detects and the pattern of the brightest four; one star up close in its pixels with its true centre and measured centroid; centroid errors of simulated exposures (Poisson and read noise, full well, smear while turning) against the photon limit σ/√S; the S-curve of a sharp spot; and the pointing and roll errors after Liebe (2002). A catalogue entry links it (249 phenomena).

## [1.56.0] - 2026-11-12

### Added
- **New laboratory: Laser links across the solar system** (`#/lasercom`). A spacecraft's laser beam and its footprint at Earth drawn to scale; the Gaussian gain of the transmitting telescope (Klein & Degnan), pointing jitter, atmosphere and the whole link budget step by step in decibels; photon-counting pulse-position modulation with the capacity of the Poisson channel computed by Monte Carlo in the worker and detected photons drawn slot by slot; the data rate against distance next to a Ka-band radio link and the LLCD (622 Mbit/s from the Moon) and DSOC (8.3 Mbit/s from 386 million km) records. A catalogue entry links it (248 phenomena).

## [1.55.0] - 2026-11-12

### Added
- **New laboratory: Radial velocities: weighing planets with light** (`#/rv`). A synthetic spectrum of thousands of lines for an F, G, K or M star, broadened by rotation and the spectrograph's resolving power and shown as an echelle spectrograph records it; the photon-noise limit of Connes and Bouchy et al. with a close look at where the velocity information sits (the steep line flanks) and a live Monte-Carlo check; the reflex motion of 51 Pegasi b, a hot Neptune, Proxima b, Jupiter or Earth, with simulated measurements, stellar jitter and the fitted semi-amplitude. A catalogue entry links it.

## [1.54.0] - 2026-11-12

### Added
- **New laboratory: LIGO: light at the quantum limit** (`#/ligo`). The quantum noise of a 4 km interferometer with Fabry–Perot arms (Kimble et al. 2001): photon shot noise falling and radiation-pressure noise rising with the arm power, their sum never below the standard quantum limit √(8ħ/(mΩ²L²)), and squeezed light, phase-squeezed or frequency-dependent. A black-hole, neutron-star or mixed binary at a chosen distance in four seconds of simulated whitened detector output, with its constant-Q map, matched-filter signal-to-noise ratio and the quantum-limited neutron-star range.

### Fixed
- The catalogue now links the seven newest laboratories: new entries for halation, infrared & ultraviolet photography, satellite trails & outlier rejection, gravitational-wave interferometry & the quantum limit, HDR display coding, stereoscopic depth and digital lens corrections, each with an explanation and a worked example (246 phenomena). The README's counts of laboratories and phenomena are current again.

## [1.53.0] - 2026-11-11

### Added
- **New laboratory: HDR displays: PQ & HLG** (`#/hdrdisplay`). How a screen codes brightness: BT.1886 gamma 2.4, SMPTE ST 2084 PQ and BT.2100 HLG with its peak-dependent system gamma. One dark ramp quantised by 8- and 10-bit SDR, 10-bit HLG and 10- and 12-bit PQ shows where banding appears; the step between neighbouring codes is plotted against the 1 % threshold; a scale places DCI (48 nits) and Dolby Cinema (108) screens, SDR and HDR televisions and phones among the world's light levels.

## [1.52.0] - 2026-11-11

### Added
- **New laboratory: Stereoscopic 3-D** (`#/stereo`). Two cameras' interaxial, focal length and convergence, and a cinema, television or phone screen: the screen parallax of every distance, where the audience sees it (V·e/(e − P)), divergence beyond 65 mm, the depth budget and the roundness that tells natural from cardboard cut-outs. A ray-traced scene from the two cameras as a red–cyan anaglyph, side by side or one eye; a button sets the orthostereo rig, which reproduces every distance exactly.

## [1.51.0] - 2026-11-11

### Added
- **New laboratory: Satellite trails & stacking** (`#/trails`). Frames of a faint galaxy with satellite trails dropped in at random (each trail depositing flux × dwell time per pixel), combined three ways side by side: the mean keeps a ghost of every trail (it sinks below the noise only after (trail/σ)² frames), the median removes them at √(π/2) = 1.25 times the noise, and κσ-clipping around the median removes them almost for free. With the measured noise and residual of each, and a chart of what a trail leaves against the number of frames.

## [1.50.0] - 2026-11-11

### Added
- **New laboratory: Infrared & ultraviolet photography** (`#/irphoto`). A landscape seen through a normal camera, 590, 720 and 850 nm infrared filters, full spectrum or an ultraviolet-pass filter, computed from the spectra of sunlight, sky, leaves, water, a flower, silicon and the Bayer dyes: foliage shines white (the Wood effect), sky and water go dark, the 850 nm picture is black and white, and the flower shows its ultraviolet bullseye. White balance on foliage or a cloud, the classic red–blue swap, and the infrared focus shift of a 50 mm achromat, with the blur from focusing at the visible mark. The spectra are representative curves, as the page says.

## [1.49.0] - 2026-11-11

### Added
- **New laboratory: In-camera lens corrections** (`#/corrections`). A test chart recorded through a lens with barrel or pincushion distortion, vignetting and lateral colour, beside the camera's corrected picture, the top-left star zoomed before and after, and the cost from the centre to the corner: sensor pixels per output pixel (radially dr_d/dr_u, tangentially r_d/r_u), the share of the field kept after cropping, and the signal-to-noise ratio of brightened corners (√V of the centre's). Each correction can be switched off to see what it hides.

## [1.48.0] - 2026-11-11

### Added
- **New laboratory: Sky colours & sunsets** (`#/sky`). Sunlight scattered by molecules, haze and ozone in a round atmosphere, computed wavelength by wavelength (single scattering): a 200° panorama towards or away from the Sun at any height down to 6° below the horizon, the Sun's colour from the light that gets through, the transmission spectrum, and the air mass against the flat-Earth 1/cos z and Kasten & Young. The vertical Rayleigh optical depth comes out 0.0968 (Bucholtz: 0.0973). The catalogue's "Rayleigh scattering & the blue sky" and "Extinction & airmass" now open it.

## [1.47.0] - 2026-11-11

### Added
- **New laboratory: Halation & diffusion filters** (`#/halation`). Light that reaches the film base is reflected at its back, totally beyond the critical angle, and returns as a ring of radius 2t tan θc (0.19 mm for a 125 µm base of index 1.65), caught mostly by the red layer: the red glow of film without its anti-halation backing. A diffusion filter's haze for comparison. A night street in linear light convolved with both by FFT, as the whole frame or a 4× crop, with the radial profile of the returning light and the Fresnel reflection at the base.

## [1.46.0] - 2026-11-11

### Added
- **New laboratory: Pool caustics & apparent depth** (`#/caustics`). The bright net on a pool floor, traced ray by ray through a wavy surface (Snell's law in vector form at the local normal, in three colours), with moving waves on request; a side view of sunlight converging under the crests; the depth where a crest focuses, n/((n − 1)Ak²); and how deep the floor looks, d/n straight down and astigmatic at a slant. The tracer's first fold agrees with that depth within 1 %, and the floor receives exactly the light of flat water on average. The catalogue's "Caustics" now opens it.

## [1.45.0] - 2026-11-11

### Added
- **New laboratory: Mirages** (`#/mirage`). Light traced exactly through air whose temperature changes with height: the inferior mirage over a hot road (the car seen upright and upside down above a band of reflected sky), looming over a cold sea (a ship's hull lifted back above the horizon), the Fata Morgana of a warm layer higher up, and standard air for comparison. The picture is built from the transfer curve (where each height of the car or ship appears), with the side view of the rays and the temperature profile. Validated against the gradient at which light follows the Earth (0.129 K/m at 15 °C) and the textbook height hidden below the horizon (within 0.15 m at 20 km). The catalogue's "Heat shimmer & mirages" now opens it.

## [1.44.0] - 2026-11-11

### Added
- **Design an Earth-observation satellite: the picture your design takes.** An 80 × 56 m crossroads shown at 10 cm and as your satellite records it: blurred by the planned mirror, integrated over the pixel and one pixel of motion, sampled at the chosen ground sample distance, with the noise of the planned TDI signal (the Earth-observation laboratory's models). Lane markings and the zebra crossing survive at 50 cm and vanish at 2 m.
- **Photograph the Milky Way: the photograph your plan gives.** A crop of the frame at 100 %, side by side as one sub-exposure and as the stack of the planned number of frames, computed from the plan's own rates: the sky glow of the chosen Bortle class, the faint detail you asked for (with dark lanes), stars from a realistic count, blurred by the lens and trailed by the planned amount, photon and read noise at the chosen ISO. With one stretch for both, a single frame is noise and the stack shows the structure.

## [1.43.0] - 2026-11-11

### Added
- **Portrait session: the photograph your plan gives.** Beside the plan, a portrait computed from it: the face seen from the planned distance with the planned focal length (closer means a larger nose), lit by a round light of the planned size and distance (the exact irradiance of a spherical source, so a small light gives a hard edge across the face and a large one a soft one), each part of the face blurred by its own depth of field, and the string lights on the wall behind turned into discs of exactly the planned size. Rendered in the compute worker: a quick picture at once, then one with 2 × 2 rays per pixel once the controls settle.

## [1.42.0] - 2026-11-11

### Changed
- CLAUDE.md: the next-work summary now covers v1.31–v1.41 and the conventions they added (image pipeline, card pictures, linked readouts, slider glides).

### Added
- **Sharpness (MTF): the Siemens stars and the MTF chart are linked.** A star of 72 spokes carries the spatial frequency ν = 72/(2πr) at radius r; pointing at a radius of either star rings it on both and reads the chart at that frequency, and pointing at the chart draws the ring where the star carries it, so you can see where each curve's contrast is lost.

## [1.41.0] - 2026-11-11

### Added
- **Depth of field: the photograph, the distance scale and the blur chart are linked.** Every row of ground in the photograph lies at one distance; pointing at it draws the row across the picture with its distance and blur (green with ✓ inside the circle of confusion), marks it on the scale and reads the blur chart there. Pointing at the chart draws its distance across the photograph.
- **Gravitational lensing: point at the image to see where its light came from.** The lens equation β = θ − α(θ) maps the pointed spot back to the source plane (a cross with its position); every spot of the image plane that comes from the same point of the galaxy is dotted, and the images, solved from the lens equation, are ringed and counted ("seen 4 times" inside the diamond caustic).

## [1.40.0] - 2026-11-11

### Added
- **Imaging a black hole: the pictures and the brightness cut are linked.** Pointing at either picture marks that position on the cut (with its values), and pointing at the cut draws the same line on both pictures, labelled in µas.

### Changed
- **More pictures drawn at the screen's pixels.** Halos, rainbows & glories: the corona and the glory are round, so each pixel now reads the computed profile at its own distance, averaged over the pixel's width (no more moiré in the fine rings, no stepped rim); in the halo sky the horizon, the Sun and the sky's gradient are computed at each pixel (anti-aliased over one pixel) and only the traced halo light is sampled from its grid, so the horizon no longer shows steps. Gravitational lensing: after the quick 320-pixel picture both panels are traced again at the canvas's resolution and drawn one to one, so the knots along the arcs are resolved. The starshade's shadow is evaluated per pixel from its profile, and the field-PSF mosaic and RMS map are sampled smoothly.

## [1.39.0] - 2026-11-11

### Changed
- **3-D views: glass looks like glass.** Lens elements and other glass reflect a soft studio, weighted by Fresnel's law for n = 1.5: faces seen edge-on carry bright rims, faces seen head-on stay clear and show their tint. Other surfaces get a faint reflection at grazing angles.
- **3-D labels no longer overlap.** A label whose place is taken moves a line or two up or down with a thin leader to its point, and is left out only when there is no room.
- **Phones: the picture stays in view while you move the sliders.** Opening the controls sheet pins the laboratory's first picture to the top of the screen and fits the sheet below it, however far the page scrolls; closing the sheet puts the picture back. The smoke test checks it on the PSF, black-hole and depth-of-field pages.
- **Flare, ghosts & coatings: a real scene.** The flat dusk drawing is replaced by a landscape rendered in linear light (`js/lib/flarescene.js`): a sky whose glow follows the sun as you drag it, thin clouds lit from below, three mountain ridges fading into the haze, and a lake that mirrors them with ripples and a glitter path under the sun, mapped to the screen by one filmic tone curve at device pixels. The ghosts and the sunstar are computed and added as before.

### Fixed
- **Opening a page right after a guided tour could lose its link.** A settings write still pending from the previous page (most often a slider still gliding after a tour's last step) could land on the new page's address, replacing its settings and its `?tour=` with the old page's. Writes now apply only to the page their controls belong to, and a new page stops any glide still running.

## [1.38.0] - 2026-11-11

### Added
- **A picture on every home-page card**: a snapshot of the laboratory's own render, captured from the running page by `npm run thumbs` (`scripts/thumbs.mjs`, 400 × 250 WebP, loaded as the page scrolls). Guided tours show their laboratory's picture too; on phones the picture sits beside the text. `test/thumbs.test.mjs` checks that every card has its picture at the right size.
- **Featured laboratories**: the black hole, the PSF and the halos shown large below the hero.
- **The hero prism can be dragged**: sideways turns it. A short hint says so.

### Changed
- **Guided tours move the sliders smoothly**: Next glides each slider to its new value in about half a second while the page recomputes, instead of jumping; touching the slider stops it. The first step still sets the scene at once. Off when the system asks for reduced motion.
- **Pages fade and rise into place** when opened (0.4 s; off with reduced motion).
- **Hero spectrum**: 90 thin rays whose colours together make white, with a faint glow, instead of 48 broad saturated bands. The beam still follows the mouse, and the picture redraws when you drag or point even with reduced motion.
- The home page's statistic now reads "0 precomputed results: every laboratory computes its pictures live", since the card pictures are stored snapshots.

## [1.37.0] - 2026-11-11

### Changed
- **More pictures drawn at device pixels**: a colour-mapped field now goes through the image pipeline too (`paintMap` in `js/lib/pixels.js`), with smooth sampling, a soft toe on logarithmic displays and apertures whose outer edge is sharp while thin partly covered features, such as the gaps between Webb's mirror segments, stay visible. This covers the wavefront, interferogram, PSF, through-focus and segment-phasing pictures (Zernike), the wavefront and PSF of the ray tracer, the direct and coronagraphic images, the lucky-imaging frames and the four interferometry maps. The PSF page's pupil shows Webb's segment gaps again.

### Added
- **Image pipeline** (`js/lib/pixels.js`): pictures computed on a grid are drawn at the screen's device pixels instead of being stretched by the browser. Each pixel samples the field (Catmull–Rom), passes through one tone curve whose soft toe fades a display floor out instead of cutting it, and is dithered before rounding to 8 bits. Large pictures show a half-resolution preview at once and refine, in slices that keep the page responsive, once the controls settle.

### Changed
- **Point-spread function**: the star image and the pupil use the pipeline. The diffraction spikes and the edge of the display range no longer show stair steps, and the pupil's edges are smooth.
- **Black hole**: after the quick 220-pixel picture the disk is traced again at the canvas's resolution with 2×2 rays per pixel (up to 900 pixels across, again when the figure is enlarged), and the crossing radius is interpolated between the tabulated orbits, so the disk's edges and the photon rings are smooth. Changing the beam or the target no longer traces the disk again. The beam circle sits inside the picture.

## [1.36.0] - 2026-11-10

### Added
- **Hover readout on every chart.** Pointing at a chart draws a guide, a dot on each curve and a box with the values there; curves that do not run one way along x (field curves, loci, scattered points) give their nearest point. The page tools step aside while values are read.
- **Enlarge any figure.** A ⤢ button beside PNG and CSV shows the figure at its own shape as large as the window allows; Escape, the button or a click beside it puts it back. Charts are redrawn at the new size, not scaled.
- Diffraction & the PSF: the picture and its two charts are **linked**. A radius pointed at in the profile or the encircled-energy chart is drawn as a ring on the picture and marked in the other chart, and pointing at the picture marks that radius in both charts.

### Changed
- **Chart legends sit above the plot area**, in rows under the title, never on the curves; each entry is marked the way its series is drawn (solid, dashed, dots). The 122 hand-placed legend positions are gone. Long titles end in an ellipsis instead of running under the buttons, and a chart under a figure caption starts below it.
- On touch screens the figure tools appear when the figure is tapped instead of always covering its corner; the CSV button no longer shows on pictures.
- **The simulation starts on the first screen.** A laboratory's head is one compact block: group and fields above the title, the page tools (copy link, save settings, compare, embed) in one row beside it. On screens 1600 px and wider the idea, the things to try, the intuition check and the guided tour form a column beside the simulation, which starts right under the head and stays in view with the controls. On narrower screens the idea stays above the simulation but is shorter: the intuition check sits under the things to try, folded to its question (the answers open on a click), and the guided tour sits under the idea's text. At 1440 px the picture now starts 517 px down instead of about 830. The tour no longer scrolls the picture under the sticky strip. The smoke test checks the layout at 1920 and 1440 px.
- The typefaces (Fraunces, Inter, JetBrains Mono) are served from the site itself (`vendor/fonts/`, variable fonts from the `@fontsource-variable` packages, SIL Open Font License) instead of Google Fonts. The page no longer contacts any other host, the fonts are part of the offline cache from the first visit, and the two used first are preloaded. The italic in the home page's title is now the real Fraunces italic rather than a slanted roman. `test/fonts.test.mjs` checks the files' checksums and that the page loads nothing from elsewhere.

## [1.35.0] - 2026-11-10

### Added
- New laboratory **Spectral camera** (`#/spectral`): a scene rendered wavelength by wavelength. 24 colour patches (the 14 CIE test samples and 10 more), a bar target, a slanted edge, a Siemens star and four light sources (sodium line, 650 nm laser, blue LED, white LED) under CIE D65, A, FL11 or HP1, in 16 bands of 25 nm from 380 to 780 nm. In every band the chosen lens is traced at that wavelength (wavefront on the exit-pupil sphere, FFT PSF), integrated over the sensor pixels and convolved with the band's image in the worker pool; lateral colour is the chief ray's landing point against 540 nm, and the sensor sits at the best 540 nm focus for the crop's field angle. The bands are summed by the CIE observer (adapted to the illuminant) and by a camera's spectral sensitivities with white balance and a 3 × 3 matrix fitted on the patches, shown side by side with the eye through a perfect lens, with blur and lateral shift per band, best focus per wavelength and the camera's CIEDE2000 error (`js/lib/spectral.js`; `lensPupil` in `js/lib/tasks.js` now takes a wavelength; tested for exact band sums, neutral white, a Luther–Ives camera without colour error, convolution and PSF resampling, and a singlet blurring violet more than green). Catalogue entry, phenomena link, translations and screenshot.

## [1.34.0] - 2026-11-10

### Added
- Flare: **Fresnel rings at ghost edges**. Each ghost is a defocused image of its limiting aperture; its defocus W₀₂₀ is found from its own rays (least-squares focus shift and slope spread, per wavelength) and matches the paraxial ghost matrices within 2 %. Its edge then follows the knife-edge Fresnel pattern at u = 2√W₀₂₀ (1 − g), averaged exactly over each pixel from a table of its running integral, so small ghosts show coloured rings and ghosts thousands of waves out of focus keep a plain edge; none within 10 waves of focus. Light diffracted into the geometric shadow is kept (flux within 1 %). About 20 % slower on the Pi.

### Changed
- Flare: ghost irradiance is averaged per vertex over the surrounding triangles (Hullin's vertex averaging) and interpolated across each triangle, removing the small steps between grid cells. Screenshot regenerated.

### Documentation
- ROADMAP, README and CLAUDE.md: the lab plugin API is set aside by the owner.

## [1.33.0] - 2026-11-10

### Added
- Bokeh: **your camera, out of focus**. The live camera feed is convolved with the pupil-shaped defocus kernel (iris blades, roundness, spherical aberration, a mirror lens's central obstruction, behind or in front of the focus) in linear light, by FFT in a worker, one frame in flight at a time. Clipped highlights get their brightness back (up to × 40), so lamps bloom into discs. The video stays on the device (`js/lib/cambokeh.js`; the kernel builder moved to `pupilKernel` in `js/lib/bokeh.js`; tested for a flat field staying flat, a point spreading into a disk of the set size with its light conserved, a hexagonal iris, and the highlight curve). The smoke test's live-camera check covers the bokeh page.
- Detectors in space: **photon by photon**. Single photoelectrons arrive at random times (a Poisson process with exponential gaps) and build the charge ramp step by step, while 30 non-destructive reads, 10 s apart, sample it with read noise and a straight-line fit converges on the flux. Below about 0.5 e⁻ of read noise every electron shows as a step, as in photon-counting sensors. Under *reduce motion* the whole exposure is shown at once (`arrivals`, `countBefore`, `readsFromArrivals` in `js/lib/photons.js`, tested for Poisson counts, exponential gaps and an unbiased fitted slope). This completes the photon-by-photon mode on the noise, stacking, film and detector pages.
- Atmospheric seeing: **your camera through turbulence**. The live camera feed is treated as the view through a long lens (field of view 0.05–2°) across one frozen-flow turbulent layer. Every point moves with the wavefront tilt averaged over the lens aperture (G-tilt): the tilt maps come from a von Kármán spectrum by FFT, the aperture average being a product with 2J₁(πDf)/(πDf), and the wind carries them across the view. The short-exposure blur follows Fried's tip-tilt-removed MTF. Readouts give the equivalent focal length, pixel scale, rms image motion, short- and long-exposure blur and the size of the patches that move together. The video stays on the device (`js/lib/shimmer.js`, tested against Tyler's G-tilt variance 0.1706 (λ/D)²(D/r₀)^5/3, the maps against their frequency grid, the blur in the diffraction and seeing limits, and the warp).

## [1.32.0] - 2026-11-02

### Documentation
- ROADMAP: the November 2026 validation report and where each of its 26 findings was fixed.

### Fixed
- Accessibility: sliders run over internal positions 0–1000 (linear or logarithmic), and that position was all a screen reader announced (85 mm was "604"). Every slider now carries its physical value and unit as `aria-valuetext`, the same text as its visible output, on load, after keyboard or pointer changes and when a tour sets it. The smoke test checks every slider on every page and a URL-restored focal length after Arrow, End and Home (#201).
- Accessibility: links in running text were told apart from the surrounding text by colour alone (contrast between them 1.15:1; axe `link-in-text-block` on nine pages). They are now underlined, more strongly on hover and keyboard focus; buttons, cards and navigation keep their own shape. The smoke test fails on any link in running text without an underline (#203).
- Accessibility: equations wider than their column scroll sideways, but the scrolling box could not be reached with the keyboard (axe `scrollable-region-focusable` on 26 pages). An equation box that actually overflows now becomes focusable, with the name "Equation, scrolls sideways" (translated) and a visible focus ring, so the arrow keys scroll it. Boxes that fit stay out of the tab order, and every box is checked again whenever its size changes. The smoke test fails on any scrolling equation box without keyboard access, at desktop width and at 375 px (#204).
- Accessibility: the live waves laboratory animated straight away even when the reader had asked for reduced motion. With that preference it now starts with one computed still frame of the developed wave pattern, and Run animates it on request; switching the preference on during a visit pauses the animation. The smoke test emulates the preference and checks that nothing steps until Run (#207).
- Accessibility: the comparison view said it was a modal dialog, but the keyboard could leave it for the page behind, and closing it left the focus on an unrelated link. It is now a native modal `<dialog>`: focus stays in it (both copies included), the page behind is inert, Escape (also inside either copy) and Close shut it, and the focus returns to the Compare button. The smoke test drives it with real Tab, Shift+Tab, Escape and Enter key presses (#202).
- Accessibility: 98 charts without a visible caption were all announced as "Chart", so a screen-reader user could not tell field curvature from MTF. A canvas is now named after the charts drawn on it, with title and axes ("Field curves: field angle (°) against focus shift (µm)", translated), and drawings that are not charts carry their own description. All 248 drawings on the 63 pages now have distinct names, and the smoke test fails on a generic or repeated one (#205).
- Mobile and zoom: on 32 of 63 pages the whole page scrolled sideways on a phone (raytracer 903 px wide at 375 px), because the stacked one-column layouts grew to their widest equation or table. They now keep the column at the screen's width (`minmax(0, 1fr)`), and wide tables scroll inside their own box, reachable with the keyboard. At 375 and 320 px no page overflows, and the smoke test checks the widest pages at both widths after mounting them at desktop size (#199).
- Offline app: the update of the offline copy after a new release depended on a message from the page to the worker, which on some browsers was never answered, so the update could hang until a later visit. The worker now checks the version itself on every page load (one check at a time, nothing when offline) and reports failures to the page; the fault-injection check also requires the failed update to be reported (follow-up to #213).
- Charts: axis ticks of 10 000 and more were labelled with a one-digit mantissa, so neighbouring ticks could share a label (−15 000 and −20 000 both read −2e+4, for example on the transit light curve). Exponent labels now keep as many digits as the tick needs.
- Jupiter mission: the plan clamped the frame time to at least 2 ms but still promised to freeze the air when its coherence time was shorter (0.44 ms at 2″ seeing and 40 m/s wind, so 4.5 coherence times per frame). The plan now separates the target (the coherence time) from the camera's 2 ms floor, and when the target cannot be met the step, the equation and the summary say by how much and that the stack will fall short of the telescope's resolution (#211).
- Satellite mission: when no standard TDI stage count (up to 256) reached the required signal-to-noise ratio, the plan showed 256 stages as if they met it (25 cm GSD, 500 km, 5 µm pixels, Q = 2: SNR 90 of 200). `designFor` now returns `targetMet` with the achieved and required SNR, and the step, its explanation and the summary say that the requirement is not met and what would close the gap (#212).
- Accessibility: the readouts were description lists with `role="group"`, which hid the pairing of each quantity with its value from screen readers (axe `dlitem` on 50 of 63 pages). The named Results group is now a wrapper around a native `<dl>`, and the browser smoke test fails on any description list with an overriding role or non-dt/dd children (#200).
- Ray tracer: a shared lens link removed every space from the prescription's text, so names such as model-glass names lost their spaces. Links now use compact JSON (`lensToJSON(lens, 0)`) instead of stripping whitespace, and names with spaces, tabs, newlines, Unicode and quotes survive a link unchanged (#196).
- KaTeX updated from 0.16.11 to 0.19.1, past the advisories GHSA-cg87-wmx4-v546 (unvalidated `\htmlData` attribute names) and GHSA-238p-pmpm-9mq7 (trust bypass through prototype pollution). The app no longer enables KaTeX's `trust` option, which no formula needed, so `\href`, `\url`, `\includegraphics` and the `\html…` commands render as errors. All formulas share one set of options (`TEX_OPTIONS`). The vendored files' SHA-256 sums are recorded and tested (#210).
- Lens flare & ghosts: two formulas in the theory (the ghost system's matrix and the thin-film transfer matrices) used `psmallmatrix`, which KaTeX does not support, and showed as red error text. They now use `\left(\begin{smallmatrix}…\end{smallmatrix}\right)`. A test renders every TeX environment used in the sources with the vendored KaTeX, and the browser smoke test fails on any `.katex-error` on every page and after every guided tour (#206).
- Autofocus: the blur and the shift between the half-pupil images used |Δv|/N, which holds only at low magnification (at 200 mm with the subject at 0.6 m and the lens at 10 m it overstated the blur by half). The kernels, the predicted shift, the readouts and the camera's conversion of the measured shift into a lens movement now all follow the thin-lens cone, b = A|Δv|/v(u), consistent with the depth-of-field page. A defocus too large for the ±400-pixel search or the simulated strip is reported as not measurable, and a contrast search that stops out of focus is reported too (#198).
- Live waves (FDTD): the theory claimed a phase error below 1 %, but that holds only in vacuum; in glass the settings allow as few as 3.2 cells per wavelength (12 % error at 8 cells and n = 2). The page now computes the exact two-dimensional Yee dispersion in the densest material, shows the worst-direction phase error as a readout, and warns in the live calculation when it exceeds the stated 2 % target, since the predictions shown are for the continuum. The theory gives the dispersion relation and the resolution each index needs; tests compare it with wavelengths measured in the simulation and check second-order convergence (#209).
- Exoplanet transits:
  - Settings with the orbit inside the star, or an impact parameter wider than the orbit, were shown as a missed transit, with a "probability" above 100 %. They are now reported as impossible systems. The transit chance is (R★ + R_p)/a, below 1 for every valid system (#193).
  - The occulted flux was a fixed polar grid over the planet, which gave negative or positive flux when a planet larger than the star covered it entirely. It is now integrated over the overlap, matches the analytic circle overlap to 10⁻⁸ and is exactly 0 at full coverage (#193).
  - Each exposure now records the light curve averaged over its length (up to 30 min), and the SNR comes from these sampled deficits, so ingress, egress, grazing V-shaped dips and transits shorter than one exposure count with their real depth (#194).
  - The telescopes' floors are now noise shared by all the exposures of one transit and independent between transits (Pont et al. 2006), so more exposures no longer beat them. Readouts show photon noise and floor separately. The photon formula's aperture units are stated correctly, and the theory says that the V-band model is the same for every telescope (#195).
- Halos, rainbows & glories: Lorenz–Mie scattering by large drops was wrong near the antisolar point. The logarithmic derivative's downward recurrence started from zero only 16 orders above mx, which left errors the recurrence does not damp: the backscatter at x = 2000 was 65 times too bright, at x = 500 still 12 % off. It now starts from the exact value of Lentz's continued fraction (`logDerivCF`), and tests compare the angular intensities at x = 100–2000 with an independent 40-digit calculation and the report's SciPy values (#208).
- Ray tracer: prescriptions from shared links were applied without validation, and the validator let through non-finite and absurd values, model glasses with n_d ≤ 1 or V_d = 0, malformed aspheric terms and unlimited sizes. Files, links and edits now pass one parser that keeps only the supported fields, and one validator with documented limits (finite numbers, at most 64 surfaces, 512 KB files, bounded pupil, field, spacings, conics and aspheric terms, sensible model glasses). A rejected link or file is reported as text and the last good lens stays (#192).
- Offline app: the service worker installed and took control even when caching the app failed (one unreachable file was enough), leaving an "offline" app with nothing cached. It now installs only once every file is cached, so the browser keeps the previous worker (or none) and tries again on the next visit; a failed update keeps the previous complete copy and the page logs a warning. `scripts/offline.mjs` (part of `npm run smoke`) checks a first visit, an update and a worker upgrade with an injected HTTP 503, offline use after each, and recovery (#213).
- Compute workers: every job now settles. A task that throws on the main thread rejects its promise; a crashed worker is terminated and its jobs are re-run on the main thread (or rejected if their buffers were transferred); a job whose message cannot be posted is rejected and removed (#191). Tested with a fake Worker.
- The published site lacked the service worker, its file list, `package.json`, the web manifest, the icons and the gallery photographs, so the app could not be installed or used offline, the gallery images were broken and saved settings had no version. GitHub Pages now deploys the site assembled by `scripts/site.mjs` from an explicit list (no tests, scripts, docs or Markdown beyond the licence notices), which checks every precached file, manifest icon and file referenced from `index.html` or `js/`; the browser smoke test runs against that assembled site and checks the gallery images, the saved version, the service worker and the offline reload (#197).

### Added
- Film & grain: **photon by photon**. One layer of grains, 40 × 20 µm, catches Poisson photons as the exposure doubles every second; grains holding one photon turn grey and those holding two become developable, and the counted share is shown next to the model's prediction (`grainField`, `expose`, `predictedFraction` in `js/lib/film.js`, tested).

### Security
- Ray tracer: an imported or optimised prescription can no longer inject HTML. Error and validation messages (which can quote a file's glass names) are shown as text, and an imported lens is validated before its paraxial data are computed (#188). The browser smoke test imports a malicious file and checks that nothing runs.

### Fixed
- Your camera: a camera granted after leaving the page, or whose playback failed, is now stopped at once instead of staying live; only one request runs at a time, and the page's cleanup cancels a request still waiting for permission (`cameraSession` in `js/lib/camera.js`, with tests for late permission, failed playback, repeated clicks, stop and restart; #190).

### Fixed
- Imaging a black hole: the Page–Thorne disk flux used √3/3 instead of √3/2 as the coefficient of its logarithmic term, which made the inner disk too faint; the radial bracket is now checked against a numerical integral of (t² − 6)/(t² − 3) and its quadratic onset at the ISCO (#189).

## [1.31.0] - 2026-10-30

### Added
- Astrophotography stacking: **sub by sub**. Each animation frame adds one sub-exposure of Poisson photons from the galaxy, sky and dark current plus read noise; the newest sub and the running stack are shown side by side, with the stack's measured signal-to-noise ratio (against the known noiseless image) next to the √N prediction with read noise (`js/lib/photons.js`, tested).

### Added
- Aliasing, moiré & Bayer: **your camera** on a coarse virtual sensor. Each sensor pixel averages a block of the live image (the pixel aperture), with an optional 4-spot optical low-pass filter and a Bayer mosaic with bilinear demosaicing, so fine fabric, screens or text show real moiré and false colour (`js/lib/camsample.js`, tested). The camera handling is shared with the rolling-shutter page (`js/lib/camera.js`); the smoke test drives both pages with Chromium's fake camera.

## [1.30.0] - 2026-10-30

### Added
- **Spectral optics bench** (`#/bench`): a new laboratory. Photons of single wavelengths are traced forward from a white beam through a prism, lens or glass ball of real glass (Sellmeier dispersion, Fresnel reflection by Russian roulette, total internal reflection) onto a screen, progressively on all workers; a 3-D bench shows the glass, rays of five colours and the screen painted by the traced light. One catalogue entry (caustics); tests check the prism deviation and the ball lens's focus against analytic optics.
- Rolling shutter & time: **your camera**. After *Use my camera*, the live feed is shown with a global shutter and with a rolling shutter whose rows are each taken from the scene at their own time (a slowed-down readout of up to 2 s, top to bottom or left to right), interpolated between buffered frames (`js/lib/rollingcam.js`, tested). The feed stays on the device and stops when the page closes. The browser smoke test runs it with Chromium's fake camera (`launch({ flags })`).
- **Imaging a black hole** (`#/blackhole`): a new laboratory. Exact light paths around a Schwarzschild black hole (the photon orbit equation integrated for 1100 impact parameters) image a thin Page–Thorne accretion disk with its lensed far side and photon ring, redshift and Doppler beaming (Luminet 1979), scaled to M87* or Sgr A* and blurred to the Event Horizon Telescope's resolution; a 3-D view shows light falling in, looping round and escaping. Two catalogue entries and two glossary terms; tests check the capture threshold 3√3 M, the weak-field deflection and the 39.7 µas shadow of M87*.
- Halos, rainbows & glories: a 3-D view of a hexagonal ice crystal (a column, or a plate for plate clouds) with the exact ray paths of the 22° and 46° halos at minimum deviation and of the circumzenithal arc for the current solar elevation, the exit rays drawn for red and blue light (`js/lib/halo3d.js`, tested against minimum deviation and the arc's elevation).
- Noise & exposure: **photon by photon**. A small test scene builds up from single Poisson photon arrivals, each new photon flashing as it lands, with the photon count, the measured signal-to-noise ratio of a flat patch and the √N shot-noise limit beside it; it does not start by itself under *reduce motion* (`js/lib/photons.js`, tested for variance = mean and SNR = √N).

### Changed
- German, French and Spanish show decimal commas (2,17 m, f/1,8) and group thousands with a thin space: in translated sentences and notes, readouts, slider values, chart ticks, 3-D labels and the numbers in the live equations ({,} in TeX). One helper (`localNum`, safe to apply twice) and a grouping formatter (`fmtInt`) in `js/lib/i18n.js`; English is unchanged. Numbers that a few canvases draw directly still use points.

## [1.29.0] - 2026-10-30

### Added
- **Comparison mode**: a *Compare* button on every page opens two embedded copies of the laboratory side by side, both starting from the current settings and adjusted independently ("f/2 against f/8"), with buttons to copy one side's settings to the other; Escape closes them and their workers. The browser smoke test opens and closes it.

## [1.28.0] - 2026-10-30

### Added
- **Light as a wave** (`#/waves`): a new laboratory that solves Maxwell's equations live by the finite-difference time-domain method (Yee grid, matched absorbing edges, perfect conductors and glass per cell) in a compute worker and animates the field or its time-averaged brightness: one and two slits and a grating (with the screen compared against the Huygens–Fresnel integral), a straight edge, a round obstacle with its Poisson–Arago line, refraction and reflection at a glass surface, focusing by a glass lens and a thin film. Two new catalogue entries (Young's double slit, FDTD); tests check the wavelength in vacuum and glass, the fringes and stability.

## [1.27.0] - 2026-10-30

### Added
- **Halos, rainbows & glories** (`#/atmospheric`): a new laboratory. Ice-crystal halos by Monte-Carlo ray tracing through hexagonal prisms (random orientations, horizontal plates and columns, Fresnel and total internal reflection, the dispersion of ice), refined pass by pass on every worker: the 22° and 46° halos, sundogs, parhelic circle, tangent and circumzenithal arcs. Water drops by exact Lorenz–Mie theory (Bohren–Huffman, 16 wavelengths, three radii, the solar disc): rainbows with supernumerary bows and Alexander's band, white fogbows, glories around the antisolar point and coronas around the Sun, with the scattering profile against ray optics. Four new catalogue entries (halos and sundogs, supernumerary bows and fogbows, glory, coronas); validated against minimum deviation, Descartes's rainbow angles, the Rayleigh limit, the extinction paradox and the Fraunhofer corona.
- ROADMAP: milestone v1.27 *Sky and waves* with the next showpieces (live wave simulation, comparison mode, spectral 3-D bench, black-hole imaging, photon-by-photon and webcam modes).

## [1.26.0] - 2026-10-29

### Changed
- The names and one-line descriptions of the remaining catalogue groups (5–13, 150 entries) are translated, so the whole catalogue apart from its longer explanations and worked examples now changes language; 288 new strings in German, French and Spanish.
- The catalogue of phenomena is translated in part: its frame (search, filters, navigator, counts, buttons), the 13 group titles and introductions, and the names and one-line descriptions of the first four groups (79 entries); search matches both the English and the translated text. 201 new strings in German, French and Spanish. The longer explanations and worked examples stay English, like the laboratories’ explanations.
- Readouts whose name or value is built from values (“Refraction at {l} nm relative to 555”, “{d} D (measured: {m} D)”, “{s} stops”, “aliased → moiré at {nu} cycles/mm”, the verdicts such as “diffraction-limited” or “no transit”) go through the translator; 87 new strings in German, French and Spanish.

## [1.25.0] - 2026-10-29

### Changed
- The last 22 live-calculation sentences are translated (LED mission, survey, rolling shutter, MTF, noise, panorama, perspective, polarisation, projection, PSF, ray tracer, sampling, seeing, sensor, shake, telescope, tilt-shift, transits, vignetting, video moiré, wavefront sensing, Zernike), so every laboratory now states its result in the chosen language; 68 new strings in German, French and Spanish. The panorama canvas now calls the near pole a post (“Pfosten”, “poteau”, “poste”), as its controls do.
- 22 more live-calculation sentences are translated (ADC, autofocus, bokeh, chromatic, cinema, colour, detectors, depth of field, Earth observation, eye, filters, the three gear checks, HDR, lighting, macro and five missions). Each conditional part now chooses between complete translatable sentences or clauses instead of gluing English fragments; 64 new strings in German, French and Spanish.
- The first live-calculation sentences are translated (19 laboratories and missions whose sentence has no conditional parts, among them bokeh, flare, film, interferometry, lensing, lucky imaging, spectroscopy, stacking, starshade and underwater), together with the names they quote (the surveillance levels, water types, bokeh character); 30 new strings in German, French and Spanish.
- Text drawn on the 2-D canvases (diagram labels, image captions, scale notes such as “top view: light, subject, wall”, “working distance {wd} mm”, “PSF log₁₀ (4 decades) …”) goes through the translator, with values as placeholders; 100 new strings in German, French and Spanish.
- The labels in the 3-D views are translated: scene builders give each label its English text with the values as placeholders (`{ text: 'Lyot plane: stop at {p} % D', vars }`), `gl3d.js` translates it when drawing (the builders run in workers without the dictionary), and the string extractor collects label texts, so the i18n test covers them; 74 new strings in German, French and Spanish.

## [1.24.0] - 2026-10-29

### Changed
- Chart titles and legend entries that carry values (“Mapping functions r(θ) for f = {f} mm”, “observed, R = {R}”, “T-stop of an f/{N} lens …”, about 45 of them) go through the translator with placeholders, and the names in the shared tables (sensor formats, coatings, crystals, projections, the cinema focusing schemes, the lucky-imaging views, the telescope temperatures) are marked for translation, so the charts' legends and the menus that list them change language too; 78 new strings in German, French and Spanish.
- Chart text is translated: `plot()` passes titles, axis labels, marker labels and legend entries through the interface translation, like the toolkit's control labels, and the 333 such strings written in the pages now have German, French and Spanish versions; the string extractor collects them from every `plot(ctx, …)` call, so the i18n test keeps them complete. Legends move left when a translated entry would run off the plot.
- The laboratories' own buttons (new exposure, load your photo, find best focus, optimise, import and export, pause and run, …), their status notes (“Computing … in the worker…”, the demo descriptions), their result notes (traced kernels, ghost paths, tolerance statistics, the starshade's shadow, the wavefront-sensor loop, …) with their values as placeholders, the gear page's instructions, the prescription editor's help and their error messages are translated into German, French and Spanish: 67 more interface strings.

## [1.23.0] - 2026-10-27

### Added
- **3-D Lyot coronagraph** (`js/lib/coronagraph3d.js`): the space-telescope laboratory lays the coronagraph out along the beam as a 4f relay, with the field the Fourier model computes on each plane: the entrance pupil, the star's image (log relief) under the occulting mask, the Lyot plane (|E|, log) with the bright ring the mask's diffracted light makes at the pupil edge and the Lyot stop, and the final coronagraphic image. Schematic rays: the starlight stops at the mask, an off-axis planet's light reaches its image. This completes the v1.20 list of 3-D views.
- **3-D seeing** (`js/lib/seeing3d.js`): the seeing laboratory shows the band of the frozen-flow phase screen that the wind carries across the telescope as a relief in waves, the telescope's pupil moving over it, and above the pupil the wavefront left after correction at the same height scale, so tip–tilt and adaptive optics visibly flatten it. The worker sends the band once per reset and the residual with each frame; while animating, the view is rebuilt at most every 300 ms.
- **Ray tracer 3-D**: the rays are coloured by wavelength when the Wavelengths control traces several (F·d·C or 7 λ); the chosen field's tangential and sagittal foci are marked as short focal lines (T across the meridional plane, S along it, where the field-curve plot puts them); the wavelengths add up, white where their paths coincide and coloured where they part; rays stopped by a clear aperture are drawn dim red and end where they are stopped. `astigFoci()` in `js/lib/raytrace.js` now serves both `fieldCurves()` and the 3-D view.
- **3-D flare** (`js/lib/flare3d.js`): the flare laboratory shows the lens with the sun's parallel light and the exact paths of the three brightest ghosts (ranked by mean irradiance from a ray grid through every two-reflection path), each turning back at one surface and forward again at another, with their spots on the sensor and their brightness relative to the sun; built in the worker once the sun settles. The ghost tracer can record each ray's surface hits; `lensScene()` takes the image plane's size as an option.
- **3-D bokeh** (`js/lib/bokeh3d.js`): the bokeh laboratory (traced model) shows real rays round the iris, from a background point on axis and one in the corner of the frame, through the chosen lens with the barrel's clear apertures; they cross in front of the sensor set for the focus distance and land as the traced footprints, the iris shape on axis and a cat's eye in the corner (with the share of light that gets through), drawn on the sensor and enlarged beside it. Built in the worker. `lensScene()` takes the pupil samples to trace as an option.
- **3-D starshade** (`js/lib/starshade3d.js`): the starshade laboratory shows the telescope and the petalled starshade at their true separation (across the line of sight everything is enlarged by one round factor, shown in the view), the starlight passing beside the starshade and its geometric shadow, the line of sight to a planet at the inner working angle, and the computed shadow on the telescope's plane (log intensity) with the pupil in it. A test checks the petal widths against the apodisation profile.

### Changed
- CLAUDE.md: the 3-D views are done; the next work is the rest of v2.0 and the MTF validation.

### Fixed
- 3-D engine: lines marked `glow: false` were still added to the image like glowing ones (the flag was documented but never read), so overlapping coloured lines turned white, such as the interferometry tracks. They are now drawn with ordinary blending before the glowing lines.
- Eighteen pages (the missions, gallery, catalogue, foundations, autofocus, computational photography, filters, gear, lighting and underwater) returned no cleanup function, and the ray tracer forgot five of its charts, so their figures' resize observers outlived the page (and the catalogue's search timer could fire after leaving it). Every page now releases what it creates, and a test checks that each page's cleanup destroys every figure it declares.
- A comment in `js/lib/ghosts.js` said the iris has a blade vertex at the top; the formula puts the middle of a blade's edge there (the shape itself is unchanged).

## [1.22.0] - 2026-10-27

### Added
- **3-D transits** (`js/lib/transit3d.js`): the transit laboratory shows, at true scale in stellar radii, the star, the planet's orbit tilted by the inclination, the cylinder of sight lines through the star towards the telescope, the transit chord (gold, absent when the planet misses) and the impact parameter at mid-transit. A test checks that the planet crosses at distance b and that the chord's ends lie T14/2 either side of mid-transit.
- **3-D Earth observation** (`js/lib/earthobs3d.js`): the Earth-observation laboratory shows, at true scale, a 3 200 km patch of the curved Earth, the orbit arc with the satellite and its speed, the ground track, the fan of view down to the swath (12 000 pixels × GSD), the detector line's footprint at nadir and the strip imaged in the last minute.
- **3-D aperture synthesis** (`js/lib/interf3d.js`): the interferometry laboratory shows the Earth turning under a fixed sky, its graticule and the array's stations (gold while they see the source above 15°), the direction to the source, and the u-v plane facing it, on which every baseline, projected as the source sees it, traces its track over the observation; a new slider picks the moment shown, and only the 3-D view follows it. Local arrays (VLA, VLTI) are drawn enlarged. A test checks that projecting the turning Earth reproduces the 2-D coverage of all three arrays point for point. `tint()` in `js/lib/mesh3d.js` fills its colours directly (about 3× faster).
- **3-D gravitational lensing** (`js/lib/lensing3d.js`): the lensing laboratory shows the telescope, the lens plane with the lens galaxy's mass ellipse and the critical curves, the source plane with the caustics and the background galaxy, the light path of every image with its magnification, and the Einstein ring as a double cone. The planes sit at their comoving distances, where light travels in straight lines in a flat universe; angles are exaggerated × 40 000. `images()` in `js/lib/lensing.js` solves the lens equation for every image of a point source (grid search, then Newton), in the worker with the source panel. Tests check SIS and point-mass images against the closed forms, the four-image cross of an elliptical lens, that comoving distances add up, and that each drawn path bends by the deflection.
- **3-D projections** (`js/lib/projection3d.js`): the projection laboratory shows the sphere of directions, radius f, with the Tissot circles on it, and the image plane tangent to it at the optical axis, where each circle lands as the chosen projection maps it. Lines join the circles on the horizon and the central meridian to their images (straight rays through the centre only for the rectilinear lens); the sensor's field is outlined on the sphere, and circles outside it are grey. The Tissot circles are now computed once in `js/lib/projection.js` (`tissotCircles`, `tissotColour`, `toCamera`) for the 2-D overlay and the 3-D view.

### Changed
- The Tissot area ratio is measured against the image of the same 24-sided polygon under the equal-area mapping, so the polygon's own area deficit (1.1 %) cancels: an equisolid fisheye now reads 1.000.

### Fixed
- The Earth-observation and transit laboratories now return their cleanup functions, so their figures (and the new WebGL contexts) are released when you leave the page.
- Interferometry: the u-v coverage of Earth-sized arrays (EHT) projected each baseline at the opposite hour angle to the one used to check that both stations see the source, so the dirty beam, dirty image and CLEAN map used the wrong parts of each u-v track (223 of 229 baselines at M87's declination had a station below 15°). The longest projected baseline on M87 is now 10 875 km and λ/B = 24.7 µas, as published (≈ 10 700 km, ≈ 25 µas). A new test derives the coverage from vector geometry and station elevations.
- `scripts/release.sh publish` tags the release PR's merge commit instead of the tip of `main`, so pull requests merged between the release PR and publishing are no longer swept into the tag; the release notes come from that commit's CHANGELOG.

## [1.21.0] - 2026-10-27

### Added
- **3-D depth of field** (`js/lib/dof3d.js`): the depth-of-field laboratory shows, at true scale, the camera's view frustum (the same sensor, height and shifted framing as the simulated photograph), the plane of focus, the sharp zone between the near and far limits as a glass slab, and the distance cards, green while their blur stays within the circle of confusion and fading to red beyond it. The card layout moved to that module so the photograph and the 3-D scene share it.
- **3-D colour solid** (`js/lib/colour3d.js`): the colour-science laboratory shows, in CIE xyY, every surface colour possible under the chosen light (the optimal colours of Schrödinger and MacAdam, as an observer adapted to the source sees them), the spectral locus on the floor, the sRGB, Display P3 or Rec. 2020 gamut as a glass solid, and the 14 test colours inside. New readouts give the gamut's share of all chromaticities and how many test colours the display cannot show. `normalsFrom()` in `js/lib/mesh3d.js` gives smooth normals for any indexed mesh. Tests check that bands and their complements add up to white, that real surfaces lie inside the solid, and the sRGB matrix against IEC 61966-2-1.

### Changed
- README screenshots of the colour-science and depth-of-field laboratories regenerated for the new controls, readouts and 3-D view.
- ROADMAP brought up to date: completed entries for v1.15–v1.20, v1.20 in the contents, v1.14 and v1.20 status notes; WebGPU and traced relative illumination, which had no home, moved to the Backlog; the MTF validation is marked as waiting for data.

### Fixed
- Local browser automation (`npm run smoke`, `npm run screenshots`) no longer hangs in a desktop session: headless Chromium waited for the desktop keyring over D-Bus before its first request; it now uses `--password-store=basic`.

## [1.20.0] - 2026-10-19

Optics in three dimensions: a dependency-free WebGL 2 engine with skew rays through real lenses, wavefront and PSF reliefs, the electric field and the Poincaré sphere, and the Scheimpflug planes over the toy town; plus tidier figure captions.

### Added
- **3-D views** (`js/lib/gl3d.js`, `js/lib/mesh3d.js`): a dependency-free WebGL 2 renderer with an orbit camera (drag, wheel or pinch, shift-drag to pan, double-click or ⟲ to reset, arrow keys and +/− when focused), glass with a Fresnel rim, glowing anti-aliased lines, labels and PNG export; it renders only when something changes and says so where WebGL 2 is missing. First use: the **ray tracer's 3-D view** (`js/lib/lens3d.js`) shows the glass elements as solids, mirrors, the stop and the sensor, with real skew rays on axis and at the chosen field. ROADMAP v1.20 lists the researched 3-D views for the other laboratories. The headless browser of the tests now has WebGL 2 through SwiftShader (2-D canvases stay in software), and the smoke test checks that the 3-D view starts. `test/mesh3d.test.mjs` covers the geometry and the scene.
- **3-D wavefronts and PSFs** (`js/lib/surf3d.js`): the Zernike laboratory shows the wavefront as a coloured relief over a round pupil next to the log relief of the star image it makes, and the PSF laboratory shows its star image as a relief in its own colours. The 3-D engine gained per-vertex colours.
- **3-D polarisation** (`js/lib/pol3d.js`): in the polarisers-in-series section, the electric field along the beam through each element (a flat wave for linear light, a helix for circular, a twisted ellipse otherwise, the unpolarised share as a ring, polarisers drawn with their transmission axis and wave plates with their fast axis), and the Poincaré sphere with the state after each element and the paths between them.
- **3-D Scheimpflug geometry** (`js/lib/tilt3d.js`): the tilt–shift laboratory shows, at true scale, the sensor plane, the tilted lens plane and the plane of focus meeting in the Scheimpflug line, with the hinge line at J = f / sin α and the depth-of-field limits; and the plane of focus with its wedge over the toy town, seen from above the rooftop camera. `test/mesh3d.test.mjs` checks that the plane of focus passes through both lines.

### Fixed
- Perspective: the top view's pillar note moved below the drawing, out from under the export buttons.
- Ray tracer: glass names of thin neighbouring elements (e.g. the Biogon's cemented groups) are staggered instead of printed over each other.
- Figure captions stay on one line clear of the PNG/CSV buttons (the full caption unfolds on hover or keyboard focus); long captions no longer wrap into the drawing on the macro, panorama, polarisation, eye, tilt–shift and interferometry pages.
- Polarisation: the sky map no longer throws while its figure is still being laid out (a negative arc radius).

## [1.19.0] - 2026-10-19

Every control in three more languages, and no more frozen pages on slow machines: the ray-cast laboratories render in parallel on a pool of workers and the seeing animation streams from one.

### Added
- **Controls and readouts in German, French and Spanish**: `controls()`, `readouts()`, `stage()` and `liveCalc()` translate their labels, option texts, hints, readout names, figure captions and titles themselves, so every laboratory's control panel and results are translated (988 new strings per language). `test/lib/strings.mjs` finds these strings in the source (complete literals only; labels built from a literal and a number stay English) and `test/i18n.test.mjs` requires every locale to translate them.

### Changed
- **Faster, freeze-free ray-cast laboratories on slow machines**: the projection, tilt–shift, perspective, depth-of-field and gravitational-lensing renders run in parallel row bands on a pool of up to four compute workers (`runOn`, `parallel`, `rowBands` in `js/lib/compute.js`), with their scenes moved to pure modules (`scenes.js`, `dofphoto.js`, `projection.js`, `lensing.js`, `perspective.js`). The tilt–shift town's depth map and blur stack are computed once per focal length and kept in a worker, so tilt, focus and aperture only re-blend. On a Raspberry Pi 4 the median main-thread freeze while dragging a slider fell from 3.2 s to 0.12 s (tilt–shift), 1.1 s to 0.27 s (depth of field), 0.94 s to 0.12 s (projection), 0.92 s to 0.10 s (lensing) and 0.54 s to 0.10 s (perspective).
- **Seeing animation off the main thread**: the frozen-flow and adaptive-optics simulation (`js/lib/seeing.js`) runs as a session in a compute worker, which streams display-ready frames (PSF crops, residual pupil, screen) back one request at a time, so a slow machine shows fewer frames instead of freezing. The longest freeze on a Raspberry Pi 4 fell from 1.1 s to 0.22 s.
- Live-calculation equations are typeset 80 ms after the last change, so dragging a slider no longer re-runs KaTeX (60–90 ms on the Pi) on every step.
- The tilt–shift toy town is laid out with the shared seeded generator (`js/lib/random.js`) instead of a local LCG, so its houses and trees moved.
- `scripts/lib/browser.mjs` exposes `cdp()` for raw DevTools Protocol calls (CPU profiles).

## [1.18.0] - 2026-10-19

Glass, assembly and language: a 431-glass catalogue from SCHOTT, OHARA and CDGM with a glass-map picker, element decenter and tilt traced exactly in the tolerance analysis, and the interface in German, French and Spanish.

### Added
- **Glass catalogue**: 431 current glasses from SCHOTT (105 N- and P- glasses), OHARA (145 recommended S- glasses) and CDGM (181 H- glasses), three-term Sellmeier fits from the makers' Zemax catalogues via the public-domain refractiveindex.info database. `scripts/glasscat.mjs` generates `js/lib/glasscat.js`; `index()` looks every name up, Zemax import recognises them, and glasses get six-digit codes and a crown/flint family. `test/glass.test.mjs` checks every fit against its catalogue n_d (to 10⁻⁵) and V_d (to 0.01), and SCHOTT's ΔP_g,F.
- **Glass-map picker** in the ray tracer's prescription editor: a *map* button next to each glass opens an Abbe diagram (n_d or P_g,F against V_d) of the whole catalogue, filtered by maker or searched by name or glass code; hover shows a glass's data, click uses it. The colour laboratory's Abbe and partial-dispersion diagrams show the catalogue behind the reference glasses.
- **Decenter and tilt** in the exact ray tracer: a surface may carry `dec: [dx, dy]` and `tilt: [ax, ay]`, traced in its own frame. The Monte-Carlo tolerance analysis now adds element decenter and tilt (singlets and cemented groups move as one, tilting about their first vertex), samples both sides of the field, and draws a per-element sensitivity chart; in the Cooke triplet the negative middle element is the most sensitive. Checked against the exact displacement of a tilted plate, the 2α deviation of a tilted mirror and a laterally moved lens (`test/decenter.test.mjs`).
- **Interface in German, French and Spanish** (`js/lib/i18n.js`, `js/locales/`): navigation, laboratory titles and descriptions, the page chrome (ladder, header buttons, export, live-calculation title), guided-tour and exercise controls, the Start-here path and the home page. Strings are keyed by their English text, so anything untranslated falls back to English; the browser's language is the default and a picker at the foot of the sidebar changes it. Laboratory explanations stay English for now, which translated pages say. `test/i18n.test.mjs` collects every interface string (`t()`, `N_()`, the laboratory registry, tours and the path) and requires every locale to translate it with the same placeholders.

### Fixed
- Home page: the glass and prescription counts are computed (437 glasses, 15 prescriptions) instead of the stale "12 glasses, 13 prescriptions".

## [1.17.0] - 2026-10-19

Lens design in depth: classic camera lenses from the Petzval portrait to Bertele's Biogon, mirrors with the Hubble Space Telescope and a JWST-style three-mirror anastigmat, and off-axis diffraction images computed in the exact exit-pupil coordinates.

### Added
- **Four classic lens forms** in the ray tracer, bokeh and panorama laboratories: a Tessar type (f/5, 50 mm), a Petzval portrait type (f/4, 100 mm), a telephoto (f/5.6, 200 mm, 0.79 f long) and a retrofocus wide angle (f/6, 35 mm, back focus 40 mm). They were designed for this project with the built-in optimiser; the ray tracer's theory explains each form and the two-group formula behind telephoto and retrofocus. `test/classics.test.mjs` checks their first-order properties and that every field traces.
- Optimiser: optional minimum back focal distance (`minBfd`), a one-sided penalty.
- **Mirrors in the ray tracer**: reflective surfaces (`glass: 'mirror'`, negative-index convention) in the exact tracer, paraxial analysis and Seidel sums, drawn as mirrors in the layout. Three telescopes: the **Hubble Space Telescope** as designed (Ritchey–Chrétien f/24), **Hubble in 1990** with its flawed primary (conic −1.0139), and a **classical Cassegrain** of the same layout. Solving the Seidel sums for zero spherical aberration and coma reproduces Hubble's design conic constants, and the flawed primary's edge comes out 2.2 µm too low, as in the 1990 failure report (`test/mirrors.test.mjs`). The field of view of a telescope is shown in arcminutes.
- **Three-mirror anastigmat** in the ray tracer: a Korsch-type telescope with the James Webb Space Telescope's first-order layout (6.5 m, f/20.2), designed for this project. The tertiary radius flattens the field (zero Petzval sum) and the three conics solve S_I = S_II = S_III = 0; the primary conic comes out at −0.99715, close to JWST's specified −0.99666 ± 0.0005. Strehl > 0.8 across ±0.15° at 588 nm (`test/mirrors.test.mjs`). The ray tracer now handles the negative focal length of an erect-image system and shows a flat field's Petzval radius as ∞.
- **Biogon** in the ray tracer, bokeh and panorama laboratories: Bertele's symmetric wide angle (f/4.5, ±45°), Example 2 of US patent 2,721,499 as published, scaled to 38 mm. Its glasses are model glasses (n_d, V_d) named by their six-digit glass code. The prescription reproduces the patent's f = 100 mm to 0.06 %, and the real-ray distortion stays below 0.2 % to 45° (`test/classics.test.mjs`).

### Fixed
- Ray tracer: the field-angle label now follows the chosen lens (it kept the Cooke triplet's degrees after a lens change or a shared link).
- Zemax import: `MIRROR` surfaces were read as air; they are now mirrors, and validation accepts the negative distances that follow them.
- Ray tracer PSF and MTF across the field: the pupil is now sampled in the direction cosines seen from the image point (the coordinates in which the Debye integral is exact), not in stop coordinates. Off axis the pupil is foreshortened tangentially (0.94 at the Cooke triplet's 20° edge) and distorted by pupil aberrations, so the PSF stretches along the field radius; the amplitude carries the Jacobian of the mapping. The stop rim is no longer clipped, so the Cooke's 14° OPD P-V reads 3.60 λ (a dense direct trace gives 3.62 λ) instead of 3.30 λ. Checked against the exact geometry of a flat rear stop to 2·10⁻⁴. The bokeh laboratory's small-disk diffraction test now uses the plano-hyperbolic singlet (no spherical aberration on axis), so that W₀₂₀ is pure defocus, and its tolerances are tighter.

## [1.16.0] - 2026-10-16

The learning platform: guided tours that move the controls for you, exercises with checked answers, export of every figure and setting, embedding in course pages, and an installable app that works offline.

### Added
- **Export** on every page: each figure gets **PNG** (the canvas as shown) and, when it holds charts, **CSV** buttons (long format: chart, series, x, y); the page header gets **Save settings**, a JSON file with the page, app version, time, link and every control value. `test/export.test.mjs` checks the CSV format.
- **Guided tours** (`js/lib/tours.js`): five step-by-step narratives that move a laboratory's controls and say what to look at: *Why stopping down stops helping* (MTF), *What really sets depth of field*, *Where diffraction spikes come from* (PSF), *Why lens coatings matter* (flare) and *Taming colour fringes* (chromatic). Each is offered on its laboratory and on the home page, and a link `#/<lab>?tour=<id>` starts it. Every narrated number was checked against the page's readouts. `test/tours.test.mjs` checks that every step sets real controls within range, and the smoke test plays every tour to the end.
- **Exercises with checked answers** (`js/lib/exercises.js`): seven "Try it yourself" problems on the depth-of-field, MTF, PSF and flare laboratories (hyperfocal distance, depth of a portrait, diffraction cut-off, diffraction meeting the pixels, Airy disk size, telescope resolution, ghost count). Numbers are drawn from a seeded generator, answers are computed with the laboratory's own functions and accept a decimal comma, a first wrong answer gets a hint, every problem has a worked solution, and **Set it up in the lab** moves the controls so the readouts show the answer. `test/exercises.test.mjs` checks the answers against textbook values; the smoke test opens every solution and set-up.
- **Embed mode**: `#/<lab>?embed=1` shows a page without the sidebar, theory, exercises or tours, for an iframe in a course page or blog; links inside it open the full app in a new tab, and a link at the bottom opens the full laboratory. The new **Embed** button in every page header copies ready-made `<iframe>` code with the current settings. `test/embed.test.mjs` and the smoke test cover it.
- **Installable app with offline cache** (PWA): `manifest.webmanifest` with icons, and a service worker (`sw.js`) that caches the whole app on the first visit (`precache.json`, 164 files), fetches network-first so an online visit is always current, refreshes the offline copy when the version changes, and caches Google Fonts. `scripts/precache.mjs` writes the list and `npm run check` fails when it is out of date. The smoke test stops the server after installation and checks that a laboratory still computes.

## [1.15.0] - 2026-10-16

Your own gear and real images ([#100](https://github.com/iiogurt/Optica_Viva/pull/100)–[#105](https://github.com/iiogurt/Optica_Viva/pull/105)): **Test your lens** measures sharpness (ISO 12233 slanted edge), vignetting and distortion from your own photographs, in the browser only; **real equipment presets** put actual camera bodies, planetary cameras and telescopes into the missions; **misconception checks** ask a predict-then-reveal question on ten laboratories; and **Phenomena in the wild** explains four famous photographs. The project now runs on Node 24. 57 pages and 258 tests.

### Added
- **Phenomena in the wild** (`#/gallery`, `js/lib/gallery.js`, `img/gallery/`): real photographs explained and linked to the laboratories that reproduce them: Hubble's view of M100 before and after its 1993 repair (spherical aberration), Webb's First Deep Field (diffraction spikes and gravitational arcs), the Event Horizon Telescope image of M87 (aperture synthesis) and ESO's green flash (atmospheric dispersion). Public-domain and CC BY 4.0 images, credited on the page and in `THIRD_PARTY_NOTICES.md`.
- Tests (`test/gallery.test.mjs`): image files, allowed licences, credits listed in the notices, valid laboratory links.
- **Misconception checks** (`js/lib/misconceptions.js`, `misconception()` in `js/lib/page.js`): a "Check your intuition" question after the plain-language idea on ten laboratories, answered before the explanation appears. Topics: the half-covered lens (Goldberg & McDermott 1987), f-number and depth of field, telephoto "compression", ISO and noise, sensor size and light, telescope size and star images, twinkling, sky polarisation, a red apple in blue light, and purple fringing.
- Tests (`test/misconceptions.test.mjs`): every check belongs to a laboratory, has 3–4 distinct options, a valid answer and a short explanation.
- **Real equipment presets** (`js/lib/equipment.js`): nine camera bodies from full frame to 1″ (sensor size and pixel count from the makers' specifications, pixel pitch derived), four planetary cameras and seven telescopes from a 51 mm refractor to a C11. The Milky Way mission accepts a camera body, the Jupiter mission a telescope and a planetary camera, the comparison mission two bodies or two telescopes, and *Test your lens* a body for its pixel size. A link that names a preset applies it unless it also carries the values.
- Tests (`test/equipment.test.mjs`): derived pixel pitches against the published ones, preset completeness, missions with real cameras.
- **Test your lens** (`#/gear`, `js/lib/esfr.js`, `js/lib/gear.js`), in a new *Your own gear* group. Load a photograph (analysed only in the browser) or a demo image with a known answer and measure:
  - **sharpness** by the ISO 12233 slanted-edge method: drag a box across a tilted edge for the MTF of each colour channel, MTF50 and MTF10 in cycles per pixel, line pairs per mm and per picture height, and lateral colour from the per-channel edge offsets;
  - **vignetting** from a flat field: corner falloff in stops, asymmetry and a radial profile;
  - **distortion** from points clicked along a straight line: the division-model coefficient and barrel or pincushion distortion at the corner.
- Tests (`test/gear.test.mjs`): MTF50 of known Gaussian blurs within 1 %, robustness to noise, edge angle and lateral shift, cos⁴ flat field, recovery of the distortion coefficient.

### Fixed
- `scripts/release.sh` still ran `node --test test/`, which fails on Node 22 and later, so `release.sh prepare` refused to release; it now runs `npm test`.
- `npm test` failed on Node 22 and later, which no longer accept a directory for `node --test`; it now passes the test files explicitly. CI and the Pages workflow run on Node 24 (Node 20 reached end of life in April 2026), `engines` requires Node 22 or later for the global `WebSocket` used by the browser scripts, and the `--experimental-websocket` flag is gone.

## [1.14.0] - 2026-10-15

Four new laboratories complete the v1.13 milestone ([#94](https://github.com/iiogurt/Optica_Viva/pull/94)–[#98](https://github.com/iiogurt/Optica_Viva/pull/98)): **underwater photography** (colour lost with depth and distance, ports and strobes), **narrowband filters on fast optics** (the angle shift of interference filters), **autofocus** (split-pixel phase detection against contrast detection) and **computational photography** (night-mode bursts, burst super-resolution and synthetic portrait blur). 55 interactive pages and 248 tests.

### Added
- **Computational photography laboratory** (`#/computational`, `js/lib/computational.js`). A test target is sampled by a burst of noisy frames with hand-shake offsets: one short frame, one long exposure of the same light smeared by shake, the aligned burst average (SNR × √N, minus the read noise of each frame) and a 2× super-resolution merge that places every sample at its sub-pixel position. Portrait mode compares real optical background blur with blur computed from a coarse depth map, which loses fine hair and leaves halos.
- Tests (`test/computational.test.mjs`): √N burst gain and its read-noise penalty, measured noise in the merge, more fine detail from super-resolution, depth-map errors growing with coarseness.
- **Autofocus laboratory** (`#/autofocus`, `js/lib/autofocus.js`, worker task `autofocus`). A strip of the scene is blurred by the projected defocus disc (FFT convolution), sampled by pixels with photon noise, and focused two ways: phase detection, which cross-correlates the images seen through the left and right halves of the pupil (shifted by (4/3π)Δv/N) and moves the lens in one or a few frames, and contrast detection, which climbs the sharpness curve step by step. Readouts give the blur, the half-image shift, where each method sets focus, its precision and how many frames it needs.
- Tests (`test/autofocus.test.mjs`): blur and half-pupil disparity, the correlated shift against the prediction, both methods reaching focus with phase detection in fewer frames.
- **Narrowband filters on fast optics laboratory** (`#/filters`, `js/lib/ifilter.js`). The passband of an interference filter shifts as λ₀√(1 − (sin θ/n*)²); averaged over the cone of an f/N beam (and the chief-ray angle off axis) it blurs and moves bluewards, so a narrow Hα, [O III], [S II] or Hβ filter can lose its own line. Charts show the filter in parallel light and in the beam, and the line transmission against focal ratio for 3–12 nm filters; the best pre-shift of the filter is computed.
- Tests (`test/ifilter.test.mjs`): the angle shift and its small-angle limit, slow against fast beams, pre-shifting and off-axis loss.
- **Underwater photography laboratory** (`#/underwater`, `js/lib/underwater.js`). Pure-water absorption (Pope & Fry) plus dissolved organic matter for clear ocean, coastal water and a green lake: the CIE test colours and a grey card at the surface, by daylight at depth and distance, and with a strobe, with or without white balance, and the transmission spectrum. Flat ports (narrower field, magnification, lateral colour from water's dispersion) and dome ports (the virtual image the lens must focus on), and where strobe light enters the camera's view, which sets the backscatter.
- Tests (`test/underwater.test.mjs`): red against blue absorption, green lakes, the water index and its dispersion, a neutral white-balanced grey card, a strobe restoring red, flat-port magnification, the dome's virtual image and the backscatter geometry.

### Changed
- ROADMAP: the v1.13 *New laboratories* milestone is complete with all seven laboratories.

## [1.13.0] - 2026-10-15

Seven more missions complete the v1.12 milestone ([#85](https://github.com/iiogurt/Optica_Viva/pull/85)–[#92](https://github.com/iiogurt/Optica_Viva/pull/92)): a **portrait session**, a **total solar eclipse** (exposure ladder from NASA's guide), **filming under LED light** and on LED walls, **choosing a camera or telescope**, **designing an Earth-observation satellite**, **planning an exoplanet observation** and a **security camera or drone survey**. Each turns the laboratory models into a plan with the reason for every setting. 51 interactive pages and 232 tests.


### Added
- **Mission: Security camera or drone survey** (`#/mission-survey`, `js/lib/survey.js`). For a security camera: pixels per metre on a person, the IEC 62676-4 level reached (detection, observation, recognition, identification) and the distance limit of each, motion blur and rolling-shutter skew of a walking person, with a face drawn at the actual pixel count. For a mapping drone: ground sample distance, photo footprint and interval for the chosen overlap, the half-pixel shutter limit and rolling-shutter skew.
- Tests (`test/survey.test.mjs`): the DORI levels, pixel density and distances of a 4 MP camera, GSD, shutter limit and photo interval.
- **Mission: Plan an exoplanet observation** (`#/mission-exoplanet`, `js/lib/exoimaging.js`). For an Earth twin, a super-Earth or a Jupiter twin around a Sun-like star it gives the reflected-light contrast A_g(1/π)(R_p/a)², the separation against the coronagraph's inner working angle in λ/D, and the photon-limited time to detect the planet (SNR 7) and to take an R = 70 spectrum, against residual starlight and local and exozodiacal dust. A sky view shows the planet against the inner working angle, and a chart the detection time against distance.
- Tests (`test/exoimaging.test.mjs`): 2 × 10⁻¹⁰ for an Earth twin, 100 mas at 10 pc and the 6 m vs 2.4 m inner working angle, integration-time scaling.
- **Mission: Design an Earth-observation satellite** (`#/mission-satellite`, `js/lib/satellite.js`). From a target ground sample distance, orbit height, pixel size, optics Q, required SNR and swath it derives the focal length (Hp/GSD), the mirror (λf/(Qp) ≈ λH/(Q·GSD)), the number of TDI stages that reaches the SNR with the Earth-observation laboratory's signal model, and the raw data rate. The telescope is drawn to scale next to a person.
- Tests (`test/satellite.test.mjs`): focal length and mirror for 50 cm from 600 km, mirror scaling with GSD, data rate scaling with swath.
- **Mission: Choose a camera or telescope** (`#/mission-choose`, `js/lib/choose.js`). Two cameras for the same shot are compared through their entrance pupils (light and noise in stops, depth of field, megapixels and the diffraction-limited aperture, and the f-number that would make them equivalent); two telescopes through resolution (Rayleigh and Dawes), light grasp, limiting magnitude, the seeing at your site and the useful magnification range. A bar chart scales each quality to the better option.
- Tests (`test/choose.test.mjs`): two stops and twice the depth of field from full frame to Micro Four Thirds at equal f-number, equality at equal pupils, telescope limits.
- **Mission: Film under LED light** (`#/mission-led`, `js/lib/ledset.js`). For frame rate, shutter angle, mains frequency, flicker depth, LED fixture PWM, sensor readout and an LED wall it lists the flicker-free shutter angles (360° · k · fps / f_flicker), the band contrast 2m|sinc(f t)| and band count of mains-powered lights, the PWM banding of dimmed LED fixtures, and the wall distance beyond which the wall's grid stays below 1 % contrast. Charts show the brightness down the frame and the moiré contrast against wall distance.
- Tests (`test/ledset.test.mjs`): flicker-free angles for 50 and 60 Hz mains, band contrast, defocusing the wall.
- **Mission: Photograph a total solar eclipse** (`#/mission-eclipse`, `js/lib/eclipse.js`). The ND 5.0 front filter and exposure for the partial phases, the Sun's image size and the longest focal length that still fits the corona, the 15-stop exposure ladder for totality from F. Espenak's NASA exposure guide (t = N²/(I·2^Q), Baily's beads to the outer corona) and how many passes fit into totality, and whether a fixed tripod smears the long exposures. The corona is rendered from the table's brightness exponents as one exposure and as a merged ladder.
- Tests (`test/eclipse.test.mjs`): the exposure formula, the table values and 15-stop range, the Sun's image size, the framing limit and the drift.
- **Mission: Portrait session** (`#/mission-portrait`, `js/lib/portrait.js`). For your sensor, framing, distance, aperture, background distance and light it gives the focal length that fills the frame and the nose enlargement at that distance (natural below 5 %, from about 2.5 m), the depth of field across the face and the widest aperture that keeps both eyes sharp, background blur as a share of the frame, and the light's apparent size and background falloff. A top view shows camera, sharp zone, face, light and background.
- Tests (`test/portrait.test.mjs`): nose enlargement, focal length for the framing, equal depth of field at equal magnification, background blur.

### Changed
- ROADMAP: the v1.12 *Missions* milestone is complete with all nine missions.

## [1.12.0] - 2026-10-14

Optics for real tasks ([#78](https://github.com/iiogurt/Optica_Viva/pull/78)–[#83](https://github.com/iiogurt/Optica_Viva/pull/83)). **Missions**, a new kind of page, turn the laboratory models into a plan for a real task: photographing the Milky Way and imaging Jupiter from a garden. Three new laboratories: **lighting** (hard and soft light, rendered with shadow rays), **exoplanet transits** and **Earth observation from orbit**. The ROADMAP gains milestones for more missions, laboratories and testing your own gear. 44 interactive pages and 205 tests.

### Added
- **Earth observation from orbit laboratory** (`#/earthobs`, `js/lib/earthobs.js`). For orbit height, mirror, focal length, pixel size and TDI stages it computes the ground sample distance, the ground-track speed and push-broom line rate, the time per line, the signal and SNR from sunlit ground, Q = λf/(Dp), the diffraction limit on the ground and the system MTF (optics × pixel × along-track smear). An 80 × 56 m city block at 10 cm is rendered as recorded from orbit, with blur, sampling and noise. Presets: a CubeSat camera, a mapping satellite and a very-high-resolution satellite.
- Tests (`test/earthobs.test.mjs`): orbital and ground speeds, GSD, Q and the diffraction limit, the circular-aperture MTF, TDI signal scaling.
- **Exoplanet transits laboratory** (`#/transits`, `js/lib/transit.js`). The light curve of a limb-darkened star crossed by an opaque planet (quadrature over the planet's disc, quadratic limb darkening), the orbit from Kepler's third law, the duration T₁₄ (Seager & Mallén-Ornelas), the transit probability R★/a, and simulated measurements with photon noise and a systematic floor for a backyard telescope, TESS, Kepler or JWST. Presets: the Earth and Jupiter in front of the Sun, HD 209458 b and TRAPPIST-1 e. The catalogue gains *Exoplanet transits*.
- Tests (`test/transit.test.mjs`): area-ratio depth, the limb-darkened total flux, 1 AU and 13 h for the Earth, about 3.1 h for HD 209458 b, photon noise scaling.
- **Lighting laboratory** (`#/lighting`, `js/lib/lighting.js`). A round area light, from a bare flash to a 2 m window, lights a head-sized sphere in front of a wall. The image is rendered in the worker by integrating the light's disc with shadow rays (checked against the exact on-axis irradiance of a disc), with Fresnel reflections of the light on glossy surfaces. A top view shows the umbra and penumbra, and a chart the inverse-square falloff to the wall. Readouts: the light's angular size, penumbra (S b/d) and umbra widths, how many stops darker the wall is, the catchlight size in the cornea, and the flash aperture from the guide number. The catalogue's *Inverse-square law* and *Lambertian reflection* link here.
- Tests (`test/lighting.test.mjs`): disc quadrature against the exact result, inverse square, umbra and penumbra, shadow rays, falloff, catchlight, guide number and Fresnel reflectance.
- **Missions**, a new kind of page that solves a real task by combining laboratory models, with a *Missions* group in the sidebar and on the home page. Each step gives the answer first, then why, the formula and a link to the laboratory that explores it (`missionStep()` in `js/lib/page.js`).
- **Mission: Photograph the Milky Way** (`#/mission-milkyway`, `js/lib/milkyway.js`). For your sensor, focal length, aperture, target declination, Bortle sky and faintest detail it computes the longest exposure before stars trail (f ω cos δ against two pixels or the Airy disk, compared with the 500 and NPF rules), the ISO-invariance point, how much of the noise is read noise, and the number of frames for a signal-to-noise ratio of 5. A pixel-level view shows a star at the planned exposure and at the 500 rule, and a chart shows SNR against frames for your sky and a pristine one. The catalogue's *Star trails & the 500 rule* links here.
- **Mission: Image Jupiter from your garden** (`#/mission-jupiter`, `js/lib/jupiter.js`). For your aperture, native focal ratio, pixel size, camera frame rate, seeing, wind, Jupiter's altitude and size it gives the Nyquist focal ratio and Barlow factor (N = 2p/λ), the frame exposure from the coherence time τ₀ = 0.314 r₀/v, the capture length before rotation moves detail by λ/D, the share of frames to keep (Fried's probability) and whether atmospheric dispersion calls for a corrector. Jupiter is rendered at your pixel scale as a seeing-limited long exposure and as lucky stacks with and without a corrector.
- Tests (`test/jupiter.test.mjs`): Nyquist ratio, r₀ and τ₀, the 2.4-minute rotation limit for 20 cm and its scaling, dispersion against altitude.
- Tests (`test/milkyway.test.mjs`): sidereal rate, trailing limit and its scaling, the 500 and NPF rules, the ISO-invariance definition, and frames that just reach the target.

### Changed
- ROADMAP: new milestones v1.12 *Missions* (practical tasks such as photographing the Milky Way or imaging Jupiter), v1.13 *New laboratories: light, water and worlds* (lighting, exoplanet transits, Earth observation, underwater, computational photography, autofocus, interference filters) and v1.14 *Your own gear and real images*; further phenomena in the backlog.

### Fixed
- The browser smoke test skipped pages whose id contains a hyphen (the missions), and counted only readouts as results; mission answers now count too.

## [1.11.0] - 2026-10-14

Optica Viva now works for readers at every level, without a beginner/expert switch ([#68](https://github.com/iiogurt/Optica_Viva/pull/68)–[#75](https://github.com/iiogurt/Optica_Viva/pull/75)). All 39 pages climb from simple to exact: the idea in plain words with things to try, the live result in a sentence, a rule of thumb with a worked number and its limits, then the full model and references, with a strip to jump between the steps. A glossary explains 62 technical terms where they first appear, the home page suggests a 17-laboratory "Start here" path, and catalogue entries open from example to equation. 39 interactive pages, 228 catalogue entries and 178 tests.

### Changed
- An opened catalogue entry now reads from simple to exact like the laboratories: worked example, explanation, then the equation, which gets its own label.

### Added
- **"Start here" path** on the home page (`js/lib/path.js`): 17 laboratories in three stages, from everyday photography (perspective, depth of field, noise) through lens behaviour to telescopes and the research frontier, each with the question it answers. Laboratories already opened are ticked; this is remembered only in the browser. The order is a suggestion, not a lock. The home page's reading guide now describes the simple-to-exact ladder and the glossary.
- Tests (`test/path.test.mjs`): the path visits existing laboratories once each, with a question per step.
- **Glossary** (`js/lib/glossary.js`): 62 technical terms, from f-number and depth of field to Strehl ratio, Fried parameter and Einstein ring, each with a one-sentence plain definition. The first use of a term on a page gets a dotted underline; hovering, focusing or tapping it shows the definition and a link to the laboratory that simulates it. Abbreviations match only in capitals, longer terms win over shorter ones ("spherical aberration" before "aberration"), and the KaTeX formulas, links and headings are left alone.
- Tests (`test/glossary.test.mjs`): short, plain, unique definitions with valid laboratory links; every term occurs in some page; only the first use is marked.
- **From the simple idea to the full model.** Pages now climb from simple to exact, with everything visible in that order and no beginner/expert switch:
  - ① *The idea*: the phenomenon in plain words, without symbols, beside two or three things to try in the simulation;
  - the simulation, whose live calculation now starts with the result in a sentence ("Sharp from 2.17 m to 2.23 m, 6.7 cm deep …");
  - ② *Rule of thumb*: the formula worth remembering, a worked number and where it stops working;
  - ③ *Full model* (the existing derivation) and ④ references.

  A strip under the title shows the steps, highlights the current one and jumps between them. The depth-of-field, diffraction & PSF and atmospheric seeing laboratories are the pilot; the plain-language idea replaces their technical lede.
- `idea()`, `rule()` and `liveCalc().say()` in `js/lib/page.js`; the router adds the strip to any page with an idea.
- **Ladder for all geometric-optics laboratories**: real-lens ray tracing, sensor size & equivalence, fisheye vs rectilinear, perspective & distortion, tilt–shift, panorama & parallax, macro, the human eye and vignetting each open with the idea in plain words and things to try, state the live result in a sentence, and give a rule of thumb with a worked number and its limits (the lensmaker's equation, crop-factor equivalence, r = f tan θ, size ∝ 1/distance, the hinge rule, pupil-offset parallax, N(1 + m), c = Vα/E, cos⁴θ).
- **Ladder for the wave-optics laboratories**: wavefront aberrations (Maréchal's S ≈ e^−(2πσ)²), MTF & resolution (diffraction cut-off vs Nyquist), chromatic aberration (Δf ≈ f/V and the secondary spectrum), bokeh (disc size f²/N(s − f)) and polarisation (Brewster's angle).
- **Ladder for the light, sensor & time laboratories**: flare & ghosts (R = ((n − 1)/(n + 1))², k(k − 1)/2 ghosts), aliasing (Nyquist 1/2p and folding), noise (SNR = √n), HDR (bracket range), colour science (tristimulus integrals, CRI), anamorphic lenses (squeeze and T-stops), rolling shutter and the wagon-wheel effect, camera shake (t ≤ c/fω), film grain (Selwyn's law) and LED-wall moiré in virtual production.
- **Ladder for the astronomy & space laboratories and the physical foundations**, completing it on all 39 pages: lucky imaging (Fried's probability), wavefront sensing (fitting error 0.28 (d/r₀)^5/3), spectroscopy (R = mN), interferometry (B₀ = 1.22 λ/θ), detectors (up-the-ramp slope noise), atmospheric dispersion ((n − 1) tan z), stacking (SNR ∝ √T and the cost of light pollution), starshade (Fresnel number and inner working angle), field-dependent PSF (coma ∝ H, astigmatism ∝ H²), coronagraphy (speckle contrast (πh/λ)²), gravitational lensing (Einstein radius) and, on the foundations page, when rays are enough.
- `scripts/screenshots.mjs`: laboratory crops are measured from the top of the simulation, so they follow it when text is added above.
- Tests (`test/ladder.test.mjs`): every laboratory in the sidebar has the ladder; a page with an idea has no symbols and at most 120 words in it, 1–3 things to try, a rule of thumb with its limits and the result in words.

## [1.10.0] - 2026-10-14

A structured **catalogue explorer** ([#66](https://github.com/iiogurt/Optica_Viva/pull/66)): 13 groups with an overview and navigator, expandable entries with an explanation and a worked example each, search across groups and shareable links. The catalogue grows by 56 phenomena to 228, every equation is checked to render, and the colour accents of the sidebar and home cards now show. 39 interactive simulations and 133 tests.

### Added
- **Catalogue explorer** (`#/catalogue`). The single long page is replaced by an overview of the 13 groups (with counts and the share simulated), a group navigator (a horizontal strip on phones), one group at a time with expandable entries, previous/next group buttons, and search across all groups with results grouped by group. An opened entry shows its equation, a fuller explanation, a worked example with real numbers, a link to its laboratory and related entries from the same laboratory. Group, entry, search and filters are kept in the URL (`#/catalogue?g=…&e=…&q=…`).
- **56 new phenomena** (228 in total), among them Fermat's principle, the Lagrange invariant, the pinhole camera, Seidel sums, Zernike polynomials, the sine condition, Coddington's equations, stop shift, partial dispersion, encircled energy, Gaussian beams, zone plates, the Talbot effect, photometric units, metering, magnitudes, the Fresnel equations, Stokes parameters, waveplates, the photon transfer curve, DQE, EMCCDs, TDI, star trails, Rayleigh and Mie scattering, laser guide stars, the green flash, exoplanet contrast, nulling interferometry, the contrast sensitivity function, metamerism and the Purkinje shift. Each links to a laboratory only where one simulates it.
- `js/lib/phenomena-details.js`: an explanation and a worked example for every entry.
- Tests (`test/catalogue.test.mjs`): unique names, slugs and group ids; valid laboratory links; details for every entry and none for unknown ones; every equation and inline formula renders with the vendored KaTeX.

### Fixed
- `h()` now sets CSS custom properties from a `style` object (`Object.assign` on `el.style` ignored them). The colour accents of the sidebar dots and the home-page laboratory cards now show as designed.
- The *Quantisation* catalogue entry had a three-word description.

## [1.9.0] - 2026-10-13

Seven new laboratories for astronomy and space (PRs [#55](https://github.com/iiogurt/Optica_Viva/pull/55)–[#64](https://github.com/iiogurt/Optica_Viva/pull/64)): **Interferometry & aperture synthesis**, **Detector physics in space**, **Atmospheric dispersion & ADC**, **Lucky imaging**, **Astrophotography stacking**, **Starshade** and **Field-dependent PSF**. Each is validated against known results: the van Cittert–Zernike visibility of a uniform disk, the exact variance of up-the-ramp slopes, Edlén's air index, Fried's lucky-frame probability, the CCD equation, the Poisson–Arago spot and Babinet's principle, and Hubble's as-built Ritchey–Chrétien conics and its 1990 conic error. All simulations now share one seeded random-number generator. 39 interactive simulations, 172 catalogue entries and 129 tests.

### Changed
- ROADMAP, README and CLAUDE.md: the v1.9 milestone is complete with all seven astronomy and space laboratories.

### Added
- **Field-dependent PSF laboratory** (`#/fieldpsf`, `js/lib/fieldpsf.js`). It computes Seidel sums through the two mirrors of Cassegrain, Ritchey–Chrétien and Dall–Kirkham telescopes (Welford's surface formulas with n′ = −n, spherical and conic parts kept apart), set up from first-order data (Hubble-like 2.4 m f/24, or a 0.4 m f/8 RC). FFT PSFs are computed on a 5 × 5 field grid in the worker, with the pupil resampled where the wavefront is too steep to sample. The page shows an RMS wavefront map over the field and RMS vs field for the three designs, with a flat detector or one on the medial surface. Errors: primary conic, secondary despace, decentre and tilt. Misalignment follows nodal aberration theory: field-constant coma, binodal astigmatism with the nodes marked, and the coma-free point. A button sets Hubble's 1990 primary (K₁ = −1.0139). The catalogue gains *Field-dependent PSF*, *Misalignment & nodal aberrations* and *Hubble's spherical aberration*.
- Tests (`test/fieldpsf.test.mjs`): Schroeder's RC conics cancel S_I and S_II and give Hubble's K₁ = −1.0023, K₂ = −1.497; Cassegrain coma equals a paraboloid's; two-mirror Petzval sum; despace sensitivity m² + 1; Hubble's 2.2 µm edge error and W₀₄₀ = twice it; a decentred RC secondary gives constant coma and two symmetric astigmatic nodes; FFT Strehl agrees with Maréchal to 3 %.
- **Starshade laboratory** (`#/starshade`, `js/lib/starshade.js`). It computes scalar Fresnel diffraction behind a circularly symmetric occulter, integrated in r² with Filon's rule (the Fresnel phase is exact, so an opaque disk is exact) and one Richardson step, converged to 10⁻¹⁴ in intensity. The page draws a hypergaussian starshade (opaque core a, petal scale b, order n, petal count). It shows a log-intensity map of its shadow at the telescope, shadow profiles at 400 nm, the chosen wavelength and 1000 nm against an opaque disk of the same size (Poisson–Arago spot), and the aperture-averaged suppression from 300 to 1200 nm. Readouts give the Fresnel number, the inner working angle in mas and λ/D, and the band below 10⁻¹⁰. Computed in the worker. The catalogue gains *Starshades (external occulters)* and *Poisson–Arago spot*.
- Tests (`test/starshade.test.mjs`): Bessel J₀ against tabulated values; the axial intensity behind a disk is 1; the spot follows J₀²; a circular hole's axis follows 4 sin²(πF/2) (Babinet); a Cash hypergaussian reaches ~10⁻¹⁰ in the visible but not at 1 µm; the integral has converged.
- Tests (`test/random.test.mjs`): uniform and normal moments, no serial correlation (variance of sums of 20 normals, lag-1 autocorrelation), and Poisson mean = variance.
- **Astrophotography stacking laboratory** (`#/stacking`, `js/lib/stacking.js`). It applies the CCD equation for N sub-exposures (object, sky, dark current, read noise). Sky brightness comes from the Bortle class through a V-band photon zero point, and the sky-limited sub length is t = σ²/(0.1 F_sky). A spiral galaxy with stars is rendered as one sub vs the stack (same stretch), with SNR curves vs sub length for four sky classes and vs total time. The catalogue gains *Image stacking (√N)*, and *Sky background & light pollution* links here. The random numbers use mulberry32: a plain LCG feeding Box–Muller left correlations that biased Monte-Carlo sums by 4 %.
- Tests (`test/stacking.test.mjs`): Monte-Carlo stack SNR and image noise match the CCD equation; σ_r² = 0.1 F_s t at the sky-limited length; 4× the time gives 2× the SNR; Bortle 4 vs 8 gives × 10^(0.2Δμ).
- **Lucky imaging laboratory** (`#/lucky`, `js/lib/lucky.js`). Short exposures are cut by a pupil from a frozen-flow phase screen, with tip-tilt-removed variance and FFT PSF per frame, ranked by Strehl. The page shows the best and worst frames, the long exposure, shift-and-add of all frames and the lucky selection, a Strehl histogram, and the simulated probability of a lucky frame against Fried's formula. Computed in the worker, with the probability curve cached. *Lucky imaging & speckle interferometry* in the catalogue now links here.
- Tests (`test/lucky.test.mjs`): tip-tilt removal is exact; the probability follows Fried's exponential slope within 30 %; lucky selection beats shift-and-add, which beats the long exposure.
- **Atmospheric dispersion & ADC laboratory** (`#/adc`, `js/lib/adc.js`). It computes Edlén's refractive index of standard air with the pressure and temperature correction for three sites (sea level, Paranal, Mauna Kea), plane-parallel refraction and dispersion vs zenith angle, and a 5800 K star rendered from seeing-limited images at 31 wavelengths. A two-doublet zero-deviation ADC (three glass pairs) is rotated to cancel the dispersion, and the page plots the residual secondary spectrum. The catalogue's *Atmospheric dispersion* and *Atmospheric refraction* entries now link here.
- Tests (`test/adc.test.mjs`): (n − 1)·10⁸ = 27 653 at 633 nm, refractivity proportional to pressure, 57.3″ of refraction at z = 45°, dispersion ∝ tan z, zero deviation at the central wavelength, and an ADC residual below 10 %.
- **Detector physics in space laboratory** (`#/detectors`, `js/lib/detectors.js`). It covers:
  - **Up-the-ramp sampling:** Poisson accumulation, read noise and an optional cosmic ray. The page compares CDS, least-squares and jump-detecting segment fits, and plots slope noise against the number of reads with the exact correlated-noise variance.
  - **Inter-pixel capacitance:** the coupling kernel, its variance factor and the resulting gain bias.
  - **Charge-transfer inefficiency:** trap-and-release trails behind stars in a CCD column readout.
  - **Persistence:** decay curves.
  - **Catalogue:** *Charge-transfer inefficiency* and *Inter-pixel capacitance* are new entries, and *Cosmic rays & persistence* links here.
- Tests (`test/detectors.test.mjs`): Monte-Carlo LS and CDS slope variances match the exact formulas, and the read-noise term equals 12σ²/(N(N²−1)Δt²); jump detection is unbiased; IPC conserves charge and has the predicted variance factor; CTI keeps (1−ε)ⁿ in the core and conserves charge.
- **Interferometry & aperture synthesis laboratory** (`#/interferometry`, `js/lib/interferometry.js`).
  - **Michelson stellar interferometer:** fringes of a uniform disk summed numerically over the star, against the van Cittert–Zernike visibility |2J₁(x)/x|, with the first null at 1.22 λ/θ (the Betelgeuse case).
  - **Aperture synthesis:** Earth-rotation u-v coverage for a VLA-like Y, the four VLTI Unit Telescopes and the 2017 EHT, the last with geocentric stations and 15° elevation limits. Visibilities are gridded with uniform or natural weighting to give the dirty beam and image, followed by Högbom CLEAN with restoring beam. Sky models: black-hole ring, binary, core + jet, disk. Runs in the worker (`aperture` task).
  - **Catalogue:** two new entries.
- Tests (`test/interferometry.test.mjs`): the Betelgeuse diameter and null, summed fringes vs |2J₁(x)/x|, an east–west baseline from the pole tracing a circle of radius B/λ, the EHT resolution ≈ 25 µas, the dirty-beam normalisation, and CLEAN recovering a binary's flux ratio.
- `scripts/worktree.sh`: one git worktree per branch. `new <type>/<name>` creates the branch from a freshly fetched `origin/main`, without an upstream, in `../Optica-Viva.worktrees/`. `finish` checks that the PR was merged, then removes the worktree and local branch, prunes and fast-forwards `main`. CONTRIBUTING.md and CLAUDE.md now describe this workflow.

### Changed
- `scripts/worktree.sh finish` warns when the merge commit GitHub created records an email that is not a noreply address. Server-side merges take the author and committer from the GitHub account, so its *Keep my email addresses private* setting must stay on; CLAUDE.md and CONTRIBUTING.md say so.
- All simulations now draw their random numbers from one seeded generator, `js/lib/random.js` (mulberry32 uniforms, Box–Muller normals, Poisson). This replaces ten local copies of a 32-bit LCG whose consecutive outputs, fed to Box–Muller, were correlated: sums of 20 deviates came out about 8 % too high in variance. That affected the phase screens (seeing, AO, lucky imaging), sensor noise, HDR brackets, camera shake, film grain, detector ramps and tolerancing. Random realisations on those pages change; all physics tests pass unchanged.

### Fixed
- `scripts/worktree.sh` runs from the main checkout (so `finish` works when called from inside the worktree it removes) and tolerates GitHub deleting the merged branch first.
- `scripts/worktree.sh finish` also deletes a merged branch left on the remote: `gh pr merge --delete-branch` skips it when the branch is checked out in a worktree. The repository now deletes merged head branches automatically (GitHub setting).
- CHANGELOG: the v1.8.0 summary named "Noll-style analytic checks", which belong to v1.7.0.

## [1.8.0] - 2026-10-13

Seven new laboratories for photography and cinema (PRs [#43](https://github.com/iiogurt/Optica_Viva/pull/43)–[#50](https://github.com/iiogurt/Optica_Viva/pull/50)): **Panorama & parallax**, **Anamorphic & cinema lenses**, **Filters & HDR**, **Camera shake & stabilisation**, **The human eye**, **Film & grain** and **Virtual production**. Each pairs a simulation from first principles with validation against theory or measurement: exact geometric and statistical checks, Thibos's chromatic eye, Selwyn's law, Campbell & Gubisch's optimum pupil, CIPA-like stabilisation gains. 32 laboratories and 99 tests.

### Added
- **Virtual production laboratory** (`#/vp`, `js/lib/virtual.js`).
  - **Moiré:** the LED-wall grid on the sensor at ν = 1/(m p), with grid modulation from the emitter fill factor and the defocus disk MTF 2J₁(πbν)/(πbν). The lens diffraction MTF, the photosite aperture and an optional OLPF are also applied, followed by aliasing at the sensor's sampling frequency.
  - **Distance:** a contrast-vs-distance curve with the aliased region and the nearest moiré-safe distance, plus a camera-pixel rendering of the wall behind an actor (labelled contrast stretch).
  - **Refresh banding:** exact PWM banding for a rolling shutter vs shutter angle, duty, readout time and genlock phase.
  - **Catalogue:** *LED-wall moiré & refresh banding* is a new entry.
- Tests (`test/vp.test.mjs`): ν = Z/(f p), aliasing, the square-wave fundamental 4/π, the disk-MTF zero at 3.8317 with contrast reversal, focus on the wall raising moiré more than 10×, and zero banding for whole PWM periods with the row simulation matching the formula.
- **Film & grain laboratory** (`#/film`, `js/lib/film.js`). The emulsion is a Boolean model: layers of Poisson-placed silver-halide grains with a truncated log-normal size distribution, each developed after a few absorbed photons (Poisson tail).
  - **Characteristic curve:** a rendered step wedge of developed grains, and the H&D curve from Nutting's law.
  - **Grain:** granularity vs ISO, and the exact Selwyn granularity from the overlap integral ∫(e^{K(h)} − 1)d²h.
  - **Efficiency and reciprocity:** detective quantum efficiency, and Schwarzschild reciprocity failure.
  - **Implementation:** the simulation runs in the worker. The catalogue gains *Film characteristic curve & grain*, and *Reciprocity failure* links here.
- Tests (`test/film.test.mjs`): the simulated density and granularity match the Boolean model, and σ√A is constant (Selwyn); Nutting's D = 0.434 N a; ISO 400 needs 4× less exposure; DQE of a few per cent; the Schwarzschild correction.
- **The human eye laboratory** (`#/eye`, `js/lib/eye.js`). Le Grand's full theoretical eye uses water-like ocular media as model glasses. Power, focal lengths and refraction come from the paraxial matrix, with the refractive error defined as the object-space vergence conjugate to the retina. The chromatic difference of refraction is compared with Thibos et al.'s measured chromatic eye, and a schematic shows ray paths at two wavelengths. The retinal PSF and MTF are computed by FFT for pupils of 1–8 mm, with representative higher-order aberrations scaled by pupil order and Stiles–Crawford apodisation, plus a sweep of Strehl and MTF at 30 and 60 c/deg vs pupil (in the worker). A calculator derives the circle of confusion from visual acuity. The catalogue gains *The eye as an optical system* and *Stiles–Crawford effect*.
- Tests (`test/eye.test.mjs`): 59.94 D; near-emmetropia; ocular LoCA within 15 % of the measured chromatic eye; the diffraction cut-off and MTF; the best pupil between 2.5 and 4 mm; d/1500 corresponds to 2.3′.
- **Camera shake & stabilisation laboratory** (`#/shake`, `js/lib/shake.js`).
  - **Shake model:** hand-held angular motion per axis is an Ornstein–Uhlenbeck drift velocity plus ~10 Hz tremor, for three photographers.
  - **Stabiliser:** a type-2 servo (bandwidth f_c, ζ = 0.7) follows the gyro's rate and angle; the gyro error is an angle random walk.
  - **Page:** each exposure's image-point path is its PSF, shown on a Siemens star with a resample button and pixel grid. A Monte-Carlo probability of a sharp frame vs shutter speed is computed with and without stabilisation, giving safe shutter speeds and the gain in EV. Everything runs in the worker. *Camera shake* and *Image stabilisation* in the catalogue link here.
- Tests (`test/shake.test.mjs`): f·t at the safe shutter is nearly constant (reciprocal rule); the servo residual follows (f/f_c)²; a good gyro gains more than 4 EV and a noisier one less; the path PSF conserves energy.
- **Filters & HDR laboratory** (`#/hdr`, `js/lib/hdr.js`). A procedural 20-stop sunset with the sun in frame is photographed by a photon-transfer camera model (three sensors: full well, shot and read noise, ADC). Features: graduated ND filters (strength, height, soft or hard edge); exposure brackets of 1–7 frames; a radiance merge with inverse-variance weights t²/(S + σ_r²), tone-mapped with Reinhard's global operator; and exposure fusion (Mertens et al.) with Laplacian-pyramid blending. Everything is computed in the worker with a draft pass. SNR-vs-radiance curves cover single frames and the merge, alongside readouts of dynamic range and exposure times. The catalogue gains *HDR bracketing & exposure fusion* and *Neutral-density & graduated filters*, and *Tone mapping & dynamic range* links here.
- Tests (`test/hdr.test.mjs`): dynamic range log₂(FWC/S_SNR=1); +8 EV for five frames 2 EV apart; SNRs add in quadrature; the merged radiance is unbiased within 1 %; ND and graduated-filter transmissions; Reinhard output in range; pyramid fusion is exact for identical frames.
- **Anamorphic & cinema lenses laboratory** (`#/cinema`, `js/lib/cinema.js`).
  - **Anamorphic scene:** a 2.39 : 1 night scene through a spherical or anamorphic lens (1.33–2× squeeze), with oval bokeh sized from the defocus geometry and an optional recorded (squeezed) view. The horizontal streak flare's colour is computed from the coating's R(λ)² and its strength from the source brightness.
  - **Focus breathing:** a unit-focusing lens, a paraxial two-group internal-focus design (fixed sensor, chief ray through the stop) and a compensated lens, shown as frame overlays and curves.
  - **T-stops:** photopic surface reflectance of each coating, transmission through k surfaces and the T-number.
  - **Catalogue:** *Anamorphic lenses*, *T-stops* and *Focus breathing* now link here.
- Tests (`test/cinema.test.mjs`): the 2.39 : 1 aspect, unit-focus breathing equal to 1/(1 + m), the IF design at 50 mm breathing less, uncoated Fresnel R and T = N/√τ, and the streak colours.
- **Panorama & parallax laboratory** (`#/panorama`, `js/lib/panorama.js`). Two frames are ray-cast from the entrance pupils of a camera rotated about an offset pivot: a striped near pole, a second pole, a checkerboard ground and a skyline 60 m away. They are blended on a cylinder as a stitcher assumes, rendered in the worker with a draft pass. The page offers a frame-difference view, a 3× zoom on the overlap, a to-scale top view of both camera positions and their lines of sight, and readouts of the exact parallax (in pixels for 6 µm pixels), the pivot tolerance and the nearest stitchable distance. A table compares the paraxial entrance pupil z = B/A with the front nodal point z = (D − 1)/C for the library lenses. The catalogue gains a *No-parallax point* entry. `paraxialMatrix` is now exported from `raytrace.js`.
- Tests (`test/panorama.test.mjs`): the exact disparity formula against the ray geometry and its small-offset limit; a seamless stitch about the pupil and doubling at a 60 mm offset; the principal points of plano-convex lenses (0 and t/n) and the Double-Gauss pupil–nodal gap.

### Changed
- ROADMAP, README and CLAUDE.md: the v1.8 milestone is complete with all seven photography and cinema laboratories.

## [1.7.0] - 2026-10-13

New laboratories for astronomy (PRs [#36](https://github.com/iiogurt/Optica_Viva/pull/36)–[#41](https://github.com/iiogurt/Optica_Viva/pull/41)). **Wavefront sensing & AO loop** simulates a diffraction Shack–Hartmann sensor, a least-squares reconstructor and a closed adaptive-optics loop with its error budget, plus a modulated pyramid sensor. **Spectroscopy** covers prisms and gratings, blaze and overlapping orders, resolving power, and a slit-limited échelle spectrograph with a rendered échellogram of the Sun. Colour rendering now uses the tabulated CIE observer. 25 laboratories and 75 tests.

### Added
- **Astronomical échelle spectrograph** in the spectroscopy lab. It computes the slit-limited resolving power R = 2 tan θ_B D_col/(φ D_tel), combined in quadrature with diffraction, and the transmission of a Gaussian seeing disk through the slit, with the resolution vs throughput trade-off. An échellogram of the Sun is rendered for R2 or R4 échelles cross-dispersed by a prism on a 4k × 4k detector: orders 88–161, blaze envelope per order, and solar lines broadened to the instrument resolution with their equivalent width conserved. A Na D zoom at the resulting R is shown alongside. Test: the UVES-like configuration gives R ≈ 40 000, R ∝ 1/φ, a slit equal to the FWHM passes erf(√ln2), m λ_B = 2 d sin θ_B, orders separate more widely in the blue, and broadening conserves equivalent width.
- **Spectroscopy laboratory** (`#/spectro`, `js/lib/spectro.js`). It compares prisms (60° apex, six glasses, R = b|dn/dλ| from Sellmeier) with diffraction gratings in a Littrow mount at the first-order blaze (grating equation, scalar blaze envelope per order, R = mN, angular dispersion, free spectral range). The detector strip has a colour row and a silicon-signal row that also shows UV and IR light from overlapping orders, with an optional order-sorting filter. Sources: the Sun (5778 K continuum, Fraunhofer and telluric lines) and Hg, Ne, H and Na lamps. A zoom plot convolves the spectrum with the sinc² instrument profile, and further plots show blaze efficiency per order or prism R vs wavelength. The catalogue gains three entries (gratings, blaze & orders, prism spectroscopy), and *Rainbows, prisms & halos* links here.
- Tests (`test/spectro.test.mjs`): Littrow blaze in orders 1 and 2, the grating round trip and order overlap, R = mN, the Rayleigh dip 8/π², the sodium doublet resolved at R = 3000 but not 400, prism dispersion against the F–C mean, and solar line depth vs R.
- **Pyramid wavefront sensor** in the AO lab. The pupil field is focused by an FFT onto a four-faced pyramid phase mask and re-imaged into four pupils, with circular modulation (a symmetric ring of tilted copies). The page shows the slope signals Sx and Sy for tilt, defocus, astigmatism, coma or turbulence, and the tilt response curve (computed in the worker) against the geometric law (2/π) asin(θ/R) with the optical gain. Test: zero signal without aberration, the arcsine law within 15 % when modulated, more than 8× higher sensitivity and saturation without modulation, and no cross-talk between axes.
- **Wavefront sensing & AO loop laboratory** (`#/wfs`, `js/lib/wfs.js`).
  - **Sensor:** a diffraction model of the Shack–Hartmann sensor (one zero-padded FFT spot per lenslet) with photon (Poisson) and read noise, thresholded centre-of-gravity centroids in a peak-centred window, and per-lenslet centroid gains calibrated through the sensor with two small tilts.
  - **Reconstruction and loop:** a regularised least-squares Zernike reconstructor (Cholesky) drives a modal deformable mirror with an integrator against frozen-flow von Kármán turbulence on an 8 m telescope. The loop is a persistent simulator in the compute worker (`aoLoop` task); each request advances it for ~120 ms.
  - **Page:** the detector mosaic, short- and long-exposure science PSFs, turbulence, mirror and residual maps, wavefront error vs time, and modal rejection. The analytic error budget combines Noll fitting error, Greenwood temporal error and noise propagated through the reconstructor and loop.
  - **Catalogue:** new entries *Shack–Hartmann wavefront sensing* and *Greenwood frequency & AO bandwidth*; *Adaptive optics* now links here.
- Tests (`test/wfs.test.mjs`): calibrated slopes equal the mean gradient; Z₄–Z₂₂ are recovered within 4 %; the Zernike fitting error after 21 modes matches Noll's Δ₂₁ within 15 % over 24 phase screens; centroid variance scales as 1/N_ph; the closed loop converges to its fitting error.

### Changed
- ROADMAP, README and CLAUDE.md: the v1.7 milestone is complete with its two P1 laboratories. The remaining astronomy laboratories move to a new v1.9 milestone.
- Colour: `cmf()` now interpolates the tabulated CIE 1931 2° observer (5 nm) instead of the Wyman–Sloan–Shirley analytic fit, and `wavelengthRGB` takes its hue from 380–720 nm only. Deep red and infrared wavelengths previously rendered yellow-green or teal.
- The von Kármán phase-screen generator moved from the seeing page to `js/lib/turbulence.js`, shared with the AO lab.

## [1.6.1] - 2026-10-13

### Added
- **MIT licence** (`LICENSE`), the `license` field in `package.json`, and `THIRD_PARTY_NOTICES.md` with the KaTeX (MIT) and colour-science (BSD-3-Clause) notices. README: licence badge and section.

## [1.6.0] - 2026-10-13

New laboratories for photography and cinema (PRs [#28](https://github.com/iiogurt/Optica_Viva/pull/28)–[#33](https://github.com/iiogurt/Optica_Viva/pull/33)). **Polarisation** renders a lake per pixel in Stokes vectors under a Rayleigh sky, behind a rotating polariser, and adds photoelasticity and the birefringent OLPF. **Macro & magnification** covers pupil magnification, the diffraction-limited optimum aperture and focus stacking on a ray-cast ruler. **Colour science** computes CIE colorimetry, the CIE 13.3 colour rendering index of real LED and fluorescent spectra, camera colour pipelines and metamerism. 23 laboratories and 64 tests.

### Added
- **Colour science laboratory**, part 2.
  - **Camera colour.** Four sensor models (typical CMOS Bayer, narrow-band, broad, Luther–Ives ideal), each with an IR cut. Raw response under any CIE illuminant, grey-card or preset white balance, and a 3×3 colour matrix fitted by least squares with exact white preservation (Finlayson & Drew), either for the scene or reused from daylight. CIEDE2000 errors on 24 patches (the 14 CIE samples plus 10 smooth synthetic reflectances), and the Luther–Ives residual.
  - **Metamerism.** A metameric black is projected out of S x̄, S ȳ, S z̄ and added to any patch. The pair matches in daylight and separates under another lamp and for the camera.
- Tests: the Luther camera is exact, narrow filters are worse than the CMOS model, the matrix preserves white, a daylight white balance under tungsten gives a cast, and a metamer matches in D65 but not under FL11.
- **Colour science laboratory**, part 1 (`#/colour`, `js/lib/colorsci.js`, `js/lib/colordata.js`).
  - **CIE tables at 5 nm**, generated from the colour-science datasets (BSD-3-Clause): 1931 2° observer, daylight basis S₀/S₁/S₂, illuminant A, FL1–FL12 (8 of them), HP1, and the CIE 15:2018 LED series B1–B5, BH1, RGB1, V1, V2.
  - **Calculations:** correlated colour temperature and Duv by golden-section search along the Planckian locus; the exact **CIE 13.3 colour rendering index** (R1–R14, Ra) with black-body or daylight references; Bradford adaptation; CIELAB; **CIEDE2000**.
  - **The page:** the source spectrum against its reference, the 14 test colours under both, R-index bars, and a zoomed CIE 1960 (u, v) diagram with the Planckian locus and Duv contours.
  - **Catalogue:** *Colour rendering (CRI, R9)* is a new entry; *Colour temperature & white balance* and *Chromatic adaptation* now link here.
- Tests (`test/colour.test.mjs`): CCT of A (2856 K) and the D65 chromaticity; Ra of eight CIE fluorescent illuminants within 0.6 of the published values; CIEDE2000 against four Sharma test pairs; white mapping under Bradford adaptation.
- **Macro & magnification laboratory** (`#/macro`, `js/lib/macro.js`). It covers close-up optics with pupil magnification: N_w = N(1 + m/m_p), bellows factor, extension and working distance. Five representative unit-focusing lenses are included: symmetric 50 mm, 100 mm macro, 35 mm retrofocus, the same lens reversed, and a 180 mm telephoto. A steel ruler with bar targets, tilted away from the camera, is rendered in the worker through each pixel's chief ray (exact close-range perspective, 2×2 supersampling). Each point gets its exact exit-pupil defocus blur from a disk-kernel stack and an Airy-width Gaussian for diffraction. There are two views, full frame and a 100 % crop of a 24 MP sensor. Other features: focus stacking (each pixel keeps its sharpest frame), the RSS optimum aperture N_w,opt = √(m²δ/(2·2.44λ)), a to-scale side view with both pupils, blur-vs-aperture and exposure-loss curves, theory and references. The catalogue gains a *Focus stacking* entry, and *Bellows factor* links here.
- `gaussianExact` in `js/lib/macro.js`: a separable Gaussian with exact taps for sub-pixel σ, where the three-box approximation has response zeros near a 3-px period.
- Tests (`test/macro.test.mjs`): N_w and the 2-stop loss at 1 : 1, 4f conjugates, the reversed-lens penalty, exact blur vs m²δ/N_w, numeric depth of field vs 2N_w c/m² (1 %), the Airy diameter, the RSS optimum, frame count, Gaussian MTF at 1/3 cycle per pixel, and focus stacking reducing the worst blur more than fourfold.
- **Polarisation laboratory** (`#/polarisation`, `js/lib/polar.js`). A lake scene is rendered per pixel with Stokes vectors and Mueller matrices. Skylight comes from a single-scattering Rayleigh slab (Chandrasekhar), with Hansen & Travis optical depth at 16 wavelengths, a 5778 K sun and the E-vector perpendicular to the scattering plane. It reflects off rippled water through Fresnel Mueller matrices in the plane-of-incidence frame. Light from a pebble bottom passes through pure-water (Pope & Fry) and CDOM absorption and leaves through the Fresnel transmission matrix. A rotating polarising filter (k₁ = 0.80, k₂ = 0.002) acts on the result. The renderer is a flat scalar loop in the worker, about 0.3 s per 480×270 frame on a Raspberry Pi 4, with a half-resolution draft while controls move. The page also has an all-sky map of the degree and angle of polarisation with the camera field, Fresnel curves for water and N-BK7 with the Brewster angles, and a polariser and wave-plate chain with polarisation ellipses and the Malus curve.
- **Photoelasticity** in the polarisation lab. A disk in diametral compression (Hertz/Frocht stress field) is shown between circular (dark or light) or crossed plane polarisers, in white light or sodium light. Five materials are available, from polycarbonate (82 Br) to N-BK7 (2.77 Br). Colours are integrated over 61 wavelengths as a Michel-Lévy table, the image is 2×2 supersampled, and a Michel-Lévy chart marks the centre retardation.
- **Birefringent optical low-pass filter** in the polarisation lab: extraordinary-ray walk-off for quartz, lithium niobate and calcite vs the optic-axis angle, a section view of the plate, the plate thickness that makes the spot separation equal the pixel pitch, and the four-spot pattern on Bayer pixels. The catalogue's *Birefringence* and *Stress birefringence* entries now link here.
- Tests: Hertz disk centre stresses, force balance, free boundary and the calibration formula N = 8P/(πDf_σ). Michel-Lévy colours (dark at 0, first-order white, magenta sensitive tint). Walk-off maximum at tan θ = nₑ/nₒ, quartz 5.875 µm/mm at 45°, calcite 6.26°.
- Tests (`test/polar.test.mjs`): Malus's law and the three-polariser 1/8, λ/4 and λ/2 plates, Brewster angles and Fresnel values, Rayleigh optical depth and polarisation, the thin-slab limit, and the renderer's centre pixel against an explicit Mueller chain. A vertical polariser extinguishes a Brewster-angle reflection.

### Changed
- ROADMAP, README and CLAUDE.md: the v1.6 milestone is complete with its three P1 laboratories. The remaining photography and cinema laboratories move to a new v1.8 milestone after the v1.7 astronomy laboratories.

## [1.5.0] - 2026-10-12

Higher-fidelity rendering (PRs [#22](https://github.com/iiogurt/Optica_Viva/pull/22)–[#26](https://github.com/iiogurt/Optica_Viva/pull/26)): lens flare and bokeh are now traced with exact rays through the real prescriptions, depth of field and tilt-shift blur with the exact disk kernel, and small defocused disks show their Fresnel diffraction rings. The remaining phenomenological shortcuts of the flare, bokeh and tilt-shift labs are gone.

### Added
- **Diffraction-aware bokeh**: a *Small disks* panel in the traced bokeh mode. It computes the FFT PSF of the lens's traced, vignetted pupil with the sensor moved to a chosen defocus W₀₂₀ (worker task `defocusPSF`), at 550 nm and averaged over 450–650 nm, next to the aberration-free pure-defocus profile and the geometric disk. Test: the on-axis intensity follows sinc²(W₀₂₀/λ) (dark at 1 and 2 waves), and the PSF approaches the geometric disk at large defocus.
- **Exact disk (pillbox) blur** in `js/lib/blur.js`: per-row prefix sums with anti-aliased span ends, normalised by the discrete kernel weight, premultiplied alpha, and a downsampled path above r = 8 px that keeps the cost near r ≈ 4. Tilt-shift now blends a stack of disk-blurred images instead of Gaussians (similar speed), and depth of field uses the exact disk for every image up to 1.2 Mpx. Tests: unit sum, plateau 1/(πr²), RMS radius r/√2 within 2.5 % on both paths; a uniform image is unchanged.
- **Bokeh from the traced lens** (`js/lib/bokeh.js`), now the default model of the bokeh lab. Defocused point images are traced through any library prescription at 8 wavelengths: background lights at infinity, foreground lights at half the focus distance, and the sensor at the real-ray image of the focus distance. They use the flux-conserving triangle rasteriser, generalised to the direct path, point sources, fitted windows and rounded blades. The lens's own spherical aberration, secondary-spectrum fringes (magenta foreground, green background), cat's eyes from the clear apertures (new barrel slider) and coma emerge without parameters. Disks are drawn at physical size on a 36 mm sensor. The 18 kernels are computed in the worker. The phenomenological model remains as a second mode.
- Tests (`test/bokeh.test.mjs`): a stopped-down disk matches the paraxial diameter within 1 % and conserves the pupil flux within 0.5 %; under-correction gives a soft background and a bright-rimmed foreground; the colour order of the rims matches longitudinal colour (singlet) and the secondary spectrum (achromat).
- `controls()` options accept `when(state)` to show a control only for some settings.
- **Real-ray lens-flare ghosts** (`js/lib/ghosts.js`), following the full method of Hullin et al. (2011). Exact rays are traced through every two-reflection path at 8 wavelengths, and the ray grid is rasterised as flux-conserving triangles. The iris polygon and every clear aperture are tested per pixel through an interpolated aperture gauge, so edges stay sharp. Reflectances use each ray's actual angle of incidence on the thin-film coating, and total internal reflection is included. The result shows aberrated, vignetted and cat's-eye ghosts with caustics. Ghost paths that would stay invisible are culled. It runs in the worker: a draft while the sun moves, then a refined image. The paraxial model is still available as an instant mode and serves as the preview while tracing.
- Tests (`test/ghosts.test.mjs`): in the paraxial limit, traced ghosts match the y–nu ghost matrices in position (3 %), size (2 %) and flux (3 %); the ghost-path count is k(k−1)/2; coatings rank uncoated > MgF₂ > QHQ.
- `npm run bench` times the ghost renderer: on a Raspberry Pi 4, about 0.7 s for a draft and 1.7 s for a refined Double-Gauss image.

### Changed
- ROADMAP, README and CLAUDE.md: the v1.5 milestone is complete; the spectral scene renderer and ghost-irradiance smoothing move to the Backlog.
- Flare: in the real-ray model the veiling glare holds only the scatter term, because the traced image already contains the faint ghosts. Paraxial ghost matrices moved from the flare page to `js/lib/ghosts.js`.

### Fixed
- Ghost and bokeh rasteriser: pixel centres on a shared triangle edge were counted twice, which drew a faint line along the cell diagonals. Sub-pixel triangles were also under-weighted at aperture edges, losing up to 5 % of the flux on dense grids.

## [1.4.0] - 2026-10-12

Lens design II (PRs [#15](https://github.com/iiogurt/Optica_Viva/pull/15) follow-ups, [#18](https://github.com/iiogurt/Optica_Viva/pull/18)–[#20](https://github.com/iiogurt/Optica_Viva/pull/20)): MTF across the field, a damped-least-squares optimiser that rediscovers Coddington's best-form singlet, and Monte-Carlo tolerancing. The ray tracer now covers the core lens-design loop: analyse, optimise, tolerance.

### Added
- **Monte-Carlo tolerancing** (`js/lib/tolerance.js`) in the ray tracer: Gaussian errors in radii (%), thicknesses (µm) and refractive indices; every trial is refocused (image distance as compensator) and scored by the RMS ray error over fields and F, d, C. It runs in the worker and shows a histogram with the nominal and 90th-percentile results. Perturbed glasses use `{ base, dn }` in `index()`.
- Test: zero errors reproduce nominal; under identical tolerances the f/3 Double-Gauss is more sensitive than the f/5 Cooke triplet.

### Added
- **Lens optimiser** (`js/lib/optimise.js`): damped least squares (Levenberg–Marquardt) on surface curvatures and the image distance, with a merit of real-ray transverse errors over fields 0, 0.7, 1 and the F, d, C wavelengths, plus a focal-length target. An **Optimise** button in the prescription editor runs it in the worker.
- Test: starting from an equiconvex singlet, the optimiser rediscovers Coddington's best-form bending (q = 0.727 against the third-order 0.740) at exactly f = 100 mm; it also never worsens the Cooke triplet.

### Added
- **MTF across the field** in the ray tracer: sagittal and tangential MTF at 10 and 30 lp/mm vs image height (the curves lens makers publish), from the OTF of the traced, vignetted pupil at 7 field positions, computed in the worker. Diffraction-limit references are drawn.
- Test: a near-perfect f/20 aspheric lens reproduces the analytic diffraction MTF within 1.5 %; S = T on axis; off-axis astigmatism splits them.

### Changed
- `lensPSF` and the new `lensMTF` share one traced-pupil builder (`lensPupil`) in `js/lib/tasks.js`.

## [1.3.0] - 2026-10-12

Lens-design milestone (PRs [#12](https://github.com/iiogurt/Optica_Viva/pull/12)–[#16](https://github.com/iiogurt/Optica_Viva/pull/16)): aspheric surfaces, a prescription editor with Zemax import and shareable designs, per-surface Seidel sums, through-field analysis and vignetted PSF pupils, each validated against exact ray tracing.

### Added
- **Vignetted pupils in the diffraction PSF:** the ray tracer's wavefront PSF traces every pupil sample through the clear apertures; blocked rays carry no light, with an anti-aliased pupil edge. The OPD panel reports the transmitted fraction, and the Strehl ratio is referenced to the same vignetted pupil.
- **Editable clear semi-diameters** (`Semi-Ø` in the prescription editor; blank = automatic). They are imported from Zemax `DIAM` and kept in JSON and shared links.
- Test: designed apertures pass the full field, tighter rims leave the axial beam alone and vignette the 14° Double-Gauss beam to 50–85 %.

### Fixed
- Smoke test flakiness: instead of a fixed 5 s wait, each laboratory is polled for results for up to 25 s, because worker-backed labs (MTF) could take longer on a cold CI runner. Browser start-up allows 40 s and retries once on a new port.

### Added
- **Through-field analysis** (`fieldCurves()`): exact tangential and sagittal (Coddington) foci from differential real rays, plus real-ray distortion, versus field angle. The ray tracer plots the field curves against the third-order Seidel prediction, alongside a distortion curve. A test confirms that exact foci match −(S_III+S_IV)/(2n′u′²) and −(3S_III+S_IV)/(2n′u′²) within 6 % at small field.

### Added
- **Seidel aberration sums** (`seidel()` in `js/lib/raytrace.js`, Welford formulation): per-surface S_I–S_V and chromatic C_I, C_II from paraxial marginal and chief rays, including the conic/asphere surface term. The ray tracer shows them as per-surface wavefront coefficients (waves at 588 nm) with totals.
- Tests: Seidel spherical aberration agrees with exact ray tracing within 2 % at small apertures (plano-convex in both orientations, Cooke triplet), S_IV/H² equals the Petzval sum, the bending ratio is ≈ 4, the hyperbolic singlet's S_I vanishes, and C_I predicts the F–C focus shift within 1 %.

### Added
- **Prescription editor** in the ray tracer: an editable surface table (radius, thickness, glass, conic, a₄, a₆, stop, add and remove), entrance pupil and field, live validation, and traced results on every change. A custom design travels in the page link (`rx=…`, a compact URL-safe encoding), so it can be shared.
- **Import/export** (`js/lib/lensio.js`): Zemax `.zmx` subset (sequential STANDARD and EVENASPH; CURV, DISZ, GLAS, CONI, PARM, DIAM, STOP, ENPD, YFLN; UTF-16 files decoded) and Optica Viva JSON. Unknown glasses become **model glasses** from their n_d and V_d (two-term Cauchy that reproduces both).
- Tests: Zemax fixtures reproduce the Cooke triplet EFL and the SA-free hyperbolic singlet; JSON and URL round trips for every built-in lens; model glasses keep n_d and V_d; validation; every glass used by a built-in lens is in the catalogue.

### Fixed
- The library's `achromat` prescription was an early, incorrect doublet (f ≈ 84 mm); the laboratory had been patching it at runtime. The designed N-BK7/F2 doublet (f = 100 mm) now lives in `js/lib/raytrace.js`, so tests, the worker and the editor see the same lens.

### Added
- **Aspheric surfaces** in the exact ray tracer: conic constant `k` plus even polynomial terms `a = [a₄, a₆, a₈, a₁₀]`. Rays are intersected by Newton iteration on z − sag(r) = 0, with the analytic sag slope for the surface normal; spheres keep their closed-form path.
- **Plano-aspheric singlet** prescription (N-BK7, hyperbolic surface k = −n²). It focuses a collimated beam with zero spherical aberration: worst zone error 0.0005 µm against 457 µm for the spherical singlet of the same power, leaving only chromatic defocus.
- Tests: the hyperbolic singlet is free of spherical aberration, the Newton path matches the closed-form sphere, and k = −1 gives an exact paraboloid.

## [1.2.0] - 2026-10-12

Performance milestone (PRs [#7](https://github.com/iiogurt/Optica_Viva/pull/7)–[#10](https://github.com/iiogurt/Optica_Viva/pull/10)): a faster FFT, cached rasters, a compute worker that keeps the UI responsive on a Raspberry Pi 4, real-time browser testing, and releases that go through pull requests.

### Changed
- **More work in the compute worker:** the Lyot coronagraph (12 FFTs per update), JWST segment phasing (including the raster and segment map that used to be built on the main thread at page load) and the ray tracer's diffraction PSF (41×41 aimed-ray OPD grid plus two FFTs) now run in the worker. Numbers are unchanged and pinned by new regression tests (coronagraph throughput 40.9 %, stacked-segment Strehl 0.217, Cooke 14° OPD P-V 3.30 λ).

### Added
- `scripts/bench.mjs` (`npm run bench`): kernel benchmarks as a Markdown table; a non-blocking CI job publishes them to the run summary.

### Removed
- `scripts/smoke.sh` and `scripts/screenshots.py` (replaced by the Node/CDP versions).

### Added
- Tests: the 2-D FFT is compared against a direct DFT, and the raster cache is covered.

- **Compute worker:** heavy FFT work for the PSF, Zernike and MTF laboratories runs in a module Web Worker (`js/workers/compute.js`, `js/lib/tasks.js`, `js/lib/compute.js`), with a main-thread fallback. Measured in Chromium on a Raspberry Pi 4 with a 5-wavelength defocused JWST PSF (512²): the longest main-thread freeze drops from about 1040 ms to 16 ms. Only the newest request per laboratory resolves, so dragging never queues stale work.
- **Progressive rendering** in the PSF lab: a 256² preview with the same field of view answers quickly, and the full 512² render follows once input settles.
- `scripts/lib/browser.mjs`: a dependency-free real-time Chrome DevTools Protocol driver.

### Changed
- **Smoke test and screenshots run in real time** (`scripts/smoke.mjs`, `scripts/screenshots.mjs` via CDP). Chromium's `--virtual-time-budget` does not advance Web Workers, so the old shell smoke test could not see worker results. The smoke test now also fails when a laboratory renders no results; this was verified by breaking a worker task. Screenshots no longer need Python or Pillow.
- **Faster 2-D FFT:** row transforms, a cache-blocked transpose, row transforms, transpose back. On a Raspberry Pi 4 a 512² FFT drops from 88 ms to 66 ms (≈ 1.4×), with bit-identical results.
- **Pupil rasters are cached** (LRU, 16 entries). Revisiting an aperture is instant; the JWST 512² raster costs 182 ms when cold.
- **Releases go through pull requests.** `scripts/release.sh` is now two-phase: `prepare` opens a `release/vX.Y.Z` PR that dates the changelog and bumps the versions; `publish` runs after the merge and pushes only the tag and the GitHub release. Nothing is pushed to `main` directly.
- Branch protection on `main` requires a pull request and applies to administrators too.

## [1.1.0] - 2026-10-12

Robustness milestone: automated physics tests, CI on every pull request, a public live site, Safari support, shareable links, a mobile controls sheet and an accessibility pass. Development now happens on branches merged through pull requests ([#1](https://github.com/iiogurt/Optica_Viva/pull/1)–[#6](https://github.com/iiogurt/Optica_Viva/pull/6)).

### Added
- Physics test suite (`test/physics.test.mjs`, `npm test`, Node's built-in runner, no dependencies): 14 tests covering every row of the README validation table plus FFT round-trip/Parseval, Zernike orthonormality, spectral white balance, paraxial convergence and the sign of spherical aberration.
- `scripts/check.mjs` (`npm run check`): syntax check of all modules and verification of every relative link, image and heading anchor in the Markdown files.
- `scripts/smoke.sh` (`npm run smoke`): loads every page in headless Chrome and fails on uncaught errors or modules that fail to load.
- GitHub Actions CI (`.github/workflows/ci.yml`): syntax and links, physics tests, and browser smoke test on every push and pull request.
- GitHub Pages deployment (`.github/workflows/pages.yml`): every push to `main` is checked, tested and published to <https://iiogurt.github.io/Optica_Viva/>.
- `main` is protected: pull requests must pass the three CI checks before merging.
- `js/lib/optics.js`: thin-lens depth of field, tilted-lens (Scheimpflug) imaging and ΛCDM distances, extracted from the laboratories so they can be tested.

- **Shareable links:** every control in every laboratory mirrors its non-default value into the URL (`#/psf?preset=jwst&band=nir`). Opening such a link restores the exact configuration. Each page header has a **Copy link** button.

- **Mobile controls sheet:** on screens ≤ 860 px each lab's controls card becomes a collapsible bottom sheet, shown while its lab is on screen, so sliders and results are visible together.
- **Accessibility:** canvases are labelled images (`role="img"`), result panels are labelled groups, there is a skip-to-content link, visible `:focus-visible` outlines, `aria-current` in the navigation and `aria-expanded` on the menu and sheet buttons. The draggable sun (flare) and source galaxy (lensing) respond to the arrow keys. `prefers-reduced-motion` stops the hero animation, starts the seeing simulation paused and shows a single wheel frame.

- `CONTRIBUTING.md` (workflow, adding a laboratory, style); issue templates for bugs, physics or accuracy errors and features; a pull-request checklist template.
- Error boundary: a laboratory that fails to load shows a pre-filled "Report this issue on GitHub" link with the page URL, browser and stack trace.

### Changed
- README contributing section now points to `CONTRIBUTING.md`.
- Small labels have higher contrast (`--fg-faint` 0.32 → 0.5 alpha).
- Range sliders carry an `aria-label`, and segmented buttons expose `aria-pressed`.
- `scripts/release.sh` now also runs the physics test suite before releasing.

### Fixed
- Preset-driven labs (PSF, Zernike, perspective) now take their initial preset from the restored state, so the first slider move after opening a link no longer re-applies the preset.
- **Safari:** depth-of-field, bokeh-softening and tilt-shift blurs no longer depend on `CanvasRenderingContext2D.filter`, which Safari ships disabled. The new `js/lib/blur.js` is an O(1)-per-pixel Gaussian (three box passes, premultiplied alpha), tested in `test/blur.test.mjs`. In the depth-of-field lab the source is blurred once instead of once per kernel tap, which is equivalent because blurring commutes with shifting and summing, and faster.
- cos⁴ falloff at the corner of a 28 mm full-frame lens (37.7°) is −1.35 EV, not −1.30 EV (README validation table and vignetting theory). Found by the new test suite.

## [1.0.3] - 2026-10-12

### Added
- `CLAUDE.md`: concise project guide (purpose, tech constraints, verification, git/SemVer/changelog/roadmap workflow) so new sessions continue consistently.

## [1.0.2] - 2026-10-12

### Added
- `ROADMAP.md`: completed milestones (v0.1–v1.0.x), an audit of v1.0.1 (Safari canvas-filter gap, main-thread performance measured on a Raspberry Pi 4, mobile control placement, accessibility, missing tests/CI/deployment/licence), and planned milestones v1.1–v2.0 with priorities, effort estimates, 19 proposed laboratories and cited research notes.

### Changed
- README: roadmap section and links. Corrected the browser-support note: Safari ships canvas `filter` disabled in all current versions, not only older ones.

### Removed
- Accidentally committed `scripts/__pycache__/`; Python bytecode is now ignored.

## [1.0.1] - 2026-10-12

### Added
- `docs/screenshots/`: WebP screenshots of every laboratory and reference page.
- `scripts/screenshots.py`: reproducible screenshot generator (local server + headless Chromium + Pillow crop).

### Changed
- README rewritten in GitHub style: banner, badges, table of contents, illustrated gallery of all 20 laboratories, Mermaid diagrams (page layers, model hierarchy, PSF pipeline, architecture, release flow), physical-model table, validation table, approximations, browser support, contributing guide and references.

## [1.0.0] - 2026-10-09

All planned laboratories are complete; this release marks the first stable version.

### Added
- **Catalogue of phenomena**: 148 optical phenomena and imaging challenges in 13 groups (geometrical image formation, monochromatic and chromatic aberrations, diffraction, radiometry, stray light, polarisation, sensors and noise, time and motion, atmosphere, space telescopes, lens design, rendering). Each has a description, governing equation, domain tags and a link to its laboratory, plus live search, domain filters and an "only simulated" filter.
- `js/lib/phenomena.js` catalogue data module.

### Changed
- The Introduction page now shows the catalogue size, and the laboratory counter recognises completion.

## [0.19.0] - 2026-10-09

### Added
- **Tilt–shift & Scheimpflug** laboratory:
  - Exact tilted-thin-lens imaging (refocused so the sensor centre stays conjugate to the chosen distance). The traced plane of focus reproduces the hinge rule J = f/sin α numerically.
  - Ray-cast toy town (2-D DDA over a 12 m cell grid) with per-pixel defocus through the tilted lens and a blur-stack composite: the reverse-tilt miniature effect.
  - Side view at true image-space scale, showing the plane of focus, the DoF wedge (conjugates of the sensor ± Nc) and the ground.
  - Shift mode: level camera with sensor rise vs pitched camera (keystoning) on a façade, with the required image circle.

## [0.18.0] - 2026-10-09

### Added
- **Perspective & distortion** laboratory:
  - Ray-cast portrait scene (head with nose, eyes and ears; shoulders; pillars at 4–16 m; back wall) with a dolly-zoom mode that holds the face size constant, plus a top-view diagram of camera, field of view and scene.
  - Readouts of nose-vs-ear magnification and background scale, showing that perspective depends only on distance.
  - Brown–Conrady distortion (k₁–k₃, p₁, p₂) with barrel, pincushion and moustache presets: distorted-grid render, radial distortion curve and SMIA TV distortion.

## [0.17.0] - 2026-10-09

### Added
- **Vignetting & relative illumination** laboratory:
  - Natural falloff cosⁿθ with adjustable exponent (pupil-aberration effects).
  - Mechanical vignetting from the exact three-circle overlap of the entrance pupil with the projected front and rear rims, with pupil cross-sections at five field heights.
  - Pixel vignetting from the chief-ray angle (exit-pupil distance) against microlens acceptance.
  - Flat-field render with gradient-normalised ⅓-EV contours, component falloff curves in EV, and a live relative-illumination calculation.

## [0.16.0] - 2026-10-09

### Added
- **Rolling shutter & time** laboratory:
  - Propeller rendered with per-row capture times and 10-sample exposure integration, rolling vs global shutter.
  - Live wheel playback at the chosen frame rate and shutter angle with motion-blur integration; wagon-wheel aliasing chart of apparent vs true speed.
  - Flicker banding from 100/120 Hz mains and 400 Hz PWM LEDs, integrated per row over the exposure window, with a row-brightness profile.

## [0.15.0] - 2026-10-09

### Added
- **Noise & exposure** laboratory:
  - Photon-transfer model from scene EV (meter constant K = 12.5) through the camera equation to photoelectrons per pixel.
  - Poisson shot noise, two-stage read noise (pre- and post-amplifier, giving ISO invariance), dark current, PRNU, full-well and ISO-dependent clipping, and 14-bit quantisation.
  - 100 % crop of a ½-stop step wedge and gradient, optionally brightened to the metered level.
  - Photon-transfer curve with shot, read and PRNU limits; dynamic range vs ISO for five formats; SNR, exposure offset and DR readouts.

## [0.14.0] - 2026-10-09

### Added
- **Aliasing, moiré & Bayer** laboratory:
  - Four achromatic test scenes (zone plate, woven fabric, tilted stripes, distant bricks) with adjustable detail.
  - Sensor model integrating over the pixel aperture (fill factor) of a four-spot OLPF-blurred scene.
  - RGGB mosaicking with bilinear or Malvar–He–Cutler gradient-corrected demosaicing; measured false-colour (chroma) error.
  - 1-D spectral-folding chart with the pixel × OLPF pre-filter MTF and the luma and R/B Nyquist limits.

## [0.13.0] - 2026-10-09

### Added
- **Gravitational lensing** laboratory:
  - Inverse ray-shooting through point-mass, SIS and SIE (Kormann et al. 1994) lenses with external shear; a procedural spiral source that can be dragged; optional de Vaucouleurs lens-galaxy light.
  - Critical curves by marching squares on det A, with the caustics mapped into the source plane.
  - Flat ΛCDM angular-diameter distances, physical Einstein radius, enclosed mass, SIS velocity dispersion, and total magnification from the area ratio.

### Changed
- `scripts/release.sh` now refuses to release if any JavaScript file fails `node --check`.

## [0.12.0] - 2026-10-09

### Added
- **Space telescopes** laboratory:
  - Diffraction limit vs wavelength for Hubble, JWST, Roman, Euclid, Spitzer, Keck+AO and ELT+AO against ground seeing, with the Nyquist-sampling wavelength of 8 real cameras.
  - Planck radiance (why IR telescopes must be cold) and collecting-area comparison.
  - Lyot coronagraph simulation (pupil → focal mask → Lyot stop → image, by FFT): clear or obstructed pupil, adjustable mask and Lyot stop, a planet at any separation and contrast, and a low-order wavefront-error speckle floor.
  - Readouts for throughput, residual starlight, and planet detectability; azimuthal contrast curves.

## [0.11.0] - 2026-10-09

### Added
- **Atmospheric seeing & AO** laboratory:
  - von Kármán phase screens (L₀ = 25 m) by the FFT method plus three levels of Lane subharmonics, 8D wide, cached per aperture and rescaled analytically with r₀.
  - Taylor frozen-flow animation; short-exposure speckle, accumulated long-exposure and diffraction-limited PSFs.
  - Correction modes: none, tip-tilt, and a deformable mirror with an (n+1)² actuator grid and bilinear influence functions, with servo lag.
  - Readouts: r₀(λ), D/r₀, seeing FWHM, τ₀, Greenwood frequency, isoplanatic angle, AO error budget (fitting + lag), and the measured long-exposure Strehl.

## [0.10.0] - 2026-10-09

### Added
- **Flare, ghosts & coatings** laboratory:
  - Paraxial ghost tracing (Hullin et al. 2011) through the real Double-Gauss and Cooke prescriptions: every two-reflection path as a 2×2 system with signed media, iris-shaped ghost footprints, intensity R_iR_j(r_EP/ρ_g)², and an independent trace at each of 8 wavelengths for coloured fringes.
  - Draggable sun with a windowed polychromatic diffraction starburst of the iris, plus veiling glare.
  - Readouts: lens transmission, total ghost energy and brightest ghost pair.
- `js/lib/thinfilm.js`: Fresnel equations and characteristic-matrix multilayer reflectance (s and p, oblique incidence); coating designs: uncoated, MgF₂ quarter-wave, QHQ three-layer, and a 30-layer quintic graded-index (moth-eye) profile.
- Coating reflectance spectra with the residual reflection tint, and Fresnel Rs/Rp vs angle with Brewster's angle.

## [0.9.0] - 2026-10-09

### Added
- **Bokeh** laboratory:
  - Defocus kernels built by forward-splatting a dense pupil grid through the iris polygon (blade count and roundness, stop-down), mechanical vignetting (cat's eye), central obstruction and apodisation.
  - Spherical aberration as a cubic transverse ray error with the correct sign flip between foreground and background (under-corrected → smooth background, over-corrected → soap bubbles), caustic folding, and asphere "onion-ring" ripple.
  - Night scene with field-dependent kernels and energy-conserving brightness, a four-kernel close-up, and the measured intensity profile across the disk.

### Changed
- Readout panels give values more width, so long values wrap less.

## [0.8.0] - 2026-10-09

### Added
- **Sharpness: MTF & resolution** laboratory:
  - Optics OTF computed numerically (pupil → PSF → OTF) with defocus W₀₂₀ and spherical aberration W₀₄₀, keeping its sign so contrast reversal shows; polychromatic V(λ)-weighted averaging.
  - Cascade with the pixel-aperture sinc (fill factor) and a four-spot birefringent OLPF; Nyquist band, MTF50, MTF at Nyquist and an aliasing-risk readout.
  - 72-spoke Siemens star filtered in Fourier space by the 2-D system transfer function, shown before and after pixel sampling, with the Nyquist radius marked.
  - Two-point (Rayleigh/Sparrow) resolution profile with live dip percentage.

## [0.7.0] - 2026-10-09

### Added
- **Fisheye vs rectilinear** laboratory:
  - Per-pixel inverse ray casting into a 3-D hall (windows, chequered floor, latitude–longitude globes) with 2×2 anti-aliasing.
  - Seven projections: rectilinear, stereographic, equidistant, equisolid, orthographic, Panini and equirectangular.
  - Exact Tissot indicatrices (mapped 10° circles), coloured by local area scale.
  - Mapping-function chart r(θ) against the sensor half-diagonal; diagonal FOV for each projection; live scale factors h and k.

## [0.6.0] - 2026-10-09

### Added
- **Sensor size & equivalence** laboratory:
  - "Same lens" overlay of ten formats inside the reference lens's real image circle, showing where larger formats vignette.
  - "Same framing" view of the shared entrance pupil.
  - Equivalence table for all formats: equivalent f, N and ISO, field of view, depth of field, pixel pitch, diffraction-limited aperture and light gathered in EV.
  - Field of view vs focal length per format, and shot-noise SNR vs sensor area.
  - Live crop-factor equivalence calculation.

## [0.5.0] - 2026-10-09

### Added
- **Chromatic aberration** laboratory:
  - Sellmeier n(λ) curves, Abbe diagram and partial-dispersion map with the Schott normal line; anomalous glasses are highlighted.
  - Thin-lens focal-shift curves for a singlet, an achromat (solved from Abbe numbers) and an apochromat (3×3 solve at C, F and g), drawn against the diffraction depth of focus.
  - LoCA render: a backlit-branch scene convolved per wavelength with the exact defocus OTF in Fourier space (15 λ, CIE-weighted), plus per-channel edge-spread functions.
  - LaCA render: wavelength-dependent magnification of a test grid, scaled by the glass dispersion.

### Fixed
- Linear chart axes can now be reversed (needed for Abbe diagrams).

## [0.4.0] - 2026-10-09

### Added
- **Wavefront aberrations** laboratory:
  - Sliders for 11 Noll Zernike modes and 7 presets, including Hubble's 1990 spherical aberration.
  - Wavefront map, double-pass Fizeau interferogram with adjustable tilt, PSF, and a 5-step through-focus series.
  - Exact FFT Strehl ratio compared with the Maréchal approximation, plotted as Strehl vs RMS for the current mode mix.
  - JWST segment-phasing simulation (deployed → stacked → coarse → fine phased) with per-segment piston and tilt.
- `segmentMap()` in the pupil library: per-pixel segment membership for JWST and Keck.
- `scripts/release.sh`: bumps the version, commits, tags, pushes and publishes a GitHub release from the CHANGELOG section.

## [0.3.0] - 2026-10-09

### Added
- **Diffraction & the PSF** laboratory:
  - 13 apertures: circular, 5/6/7/9-blade irises (adjustable blade count and roundness), Newtonian, mirror lens, Hubble, JWST, Keck, ELT, double slit and square.
  - 512² FFT PSF with log display, polychromatic white light (13 λ, CIE-weighted) and near-IR false colour.
  - Zernike defocus, which triggers a separate FFT per wavelength.
  - Azimuthal profile compared with the analytic annular Airy function, encircled energy compared with 1 − J₀² − J₁², Strehl ratio, angular scale in mas for telescopes and µm for cameras.

### Fixed
- The 0.2.0 changelog wrongly listed the sensor table as new; it shipped in 0.1.0.

## [0.2.0] - 2026-10-09

### Added
- **Depth of field** laboratory:
  - Simulated photograph rendered from the real camera geometry (sensor format, focal length, shift-lens horizon).
  - Ground texture attenuated by the exact defocus OTF 2J₁(πcν)/(πcν), including contrast reversal, and by the diffraction MTF.
  - Cards and scenery convolved with a true uniform-disk kernel by Vogel-spiral sampling, so distant lights render as bokeh.
  - Log-distance DoF diagram with hyperfocal marker, and a blur-diameter vs distance chart with CoC and Airy floors.
  - Live hyperfocal and near/far-limit calculation; four circle-of-confusion criteria.

### Changed
- Ray-tracing live calculation split onto shorter lines so it fits the side panel.
- Theory sections with two columns now use the full page width.

## [0.1.0] - 2026-10-09

### Added
- Static, offline-capable app shell: sidebar navigation, hash router, lazily loaded laboratories, and an "under construction" notice for laboratories that are not implemented yet.
- Dark design system: Fraunces, Inter and JetBrains Mono typography, responsive lab layout and custom controls.
- Numerical core:
  - Radix-2 complex FFT and 2-D FFT.
  - CIE 1931 colour-matching functions, spectral → sRGB conversion, and inferno/viridis/magma/diverging colormaps.
  - Sellmeier glass catalogue (12 glasses), Abbe number, partial dispersion and group index.
  - Exact 3-D sequential ray tracer with paraxial first-order analysis, real-ray aiming, automatic clear apertures and OPD against the exit-pupil reference sphere.
  - Pupil synthesis (circle, polygon iris, obstructions and spiders, Hubble, JWST, Keck, ELT), Noll Zernike polynomials, monochromatic and polychromatic FFT PSFs, Strehl ratio and Bessel J₁.
  - Canvas charting, KaTeX helpers and the sensor-format table.
- **Introduction** page with a live hero: white light dispersed by an N-SF11 prism, traced with Sellmeier indices.
- **Physical foundations** page: the electromagnetic → scalar → geometric hierarchy, aberration theory, Fourier optics and radiometry.
- **Real-lens ray tracing** laboratory: five prescriptions, meridional trace, magnified caustic, spot diagram, ray-fan plot, chromatic focal shift, best-focus search, and the diffraction PSF from the traced wavefront.
- KaTeX 0.16.11 vendored for offline math rendering.
- README, CHANGELOG, `.gitignore`, `.editorconfig` and `package.json`.

[Unreleased]: https://github.com/iiogurt/Optica_Viva/compare/v1.122.0...HEAD
[1.122.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.121.0...v1.122.0
[1.121.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.120.1...v1.121.0
[1.120.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.120.0...v1.120.1
[1.120.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.119.0...v1.120.0
[1.119.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.118.0...v1.119.0
[1.118.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.117.0...v1.118.0
[1.117.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.116.0...v1.117.0
[1.116.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.115.0...v1.116.0
[1.115.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.114.0...v1.115.0
[1.114.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.113.0...v1.114.0
[1.113.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.112.0...v1.113.0
[1.112.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.111.0...v1.112.0
[1.111.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.110.0...v1.111.0
[1.110.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.109.0...v1.110.0
[1.109.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.108.0...v1.109.0
[1.108.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.107.0...v1.108.0
[1.107.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.106.1...v1.107.0
[1.106.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.106.0...v1.106.1
[1.106.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.105.0...v1.106.0
[1.105.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.104.0...v1.105.0
[1.104.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.103.0...v1.104.0
[1.103.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.102.1...v1.103.0
[1.102.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.102.0...v1.102.1
[1.102.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.101.0...v1.102.0
[1.101.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.100.0...v1.101.0
[1.100.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.99.0...v1.100.0
[1.99.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.98.0...v1.99.0
[1.98.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.97.0...v1.98.0
[1.97.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.96.0...v1.97.0
[1.96.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.95.0...v1.96.0
[1.95.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.94.0...v1.95.0
[1.94.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.93.0...v1.94.0
[1.93.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.92.0...v1.93.0
[1.92.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.91.0...v1.92.0
[1.91.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.90.0...v1.91.0
[1.90.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.89.0...v1.90.0
[1.89.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.88.0...v1.89.0
[1.88.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.87.0...v1.88.0
[1.87.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.86.0...v1.87.0
[1.86.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.85.0...v1.86.0
[1.85.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.84.0...v1.85.0
[1.84.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.83.0...v1.84.0
[1.83.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.82.0...v1.83.0
[1.82.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.81.0...v1.82.0
[1.81.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.80.0...v1.81.0
[1.80.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.79.0...v1.80.0
[1.79.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.78.0...v1.79.0
[1.78.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.77.0...v1.78.0
[1.77.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.76.0...v1.77.0
[1.76.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.75.0...v1.76.0
[1.75.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.74.0...v1.75.0
[1.74.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.73.0...v1.74.0
[1.73.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.72.0...v1.73.0
[1.72.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.71.0...v1.72.0
[1.71.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.70.1...v1.71.0
[1.70.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.70.0...v1.70.1
[1.70.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.69.0...v1.70.0
[1.69.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.68.0...v1.69.0
[1.68.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.67.0...v1.68.0
[1.67.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.66.0...v1.67.0
[1.66.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.65.1...v1.66.0
[1.65.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.65.0...v1.65.1
[1.65.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.64.0...v1.65.0
[1.64.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.63.0...v1.64.0
[1.63.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.62.0...v1.63.0
[1.62.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.61.0...v1.62.0
[1.61.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.60.0...v1.61.0
[1.60.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.59.0...v1.60.0
[1.59.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.58.0...v1.59.0
[1.58.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.57.0...v1.58.0
[1.57.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.56.0...v1.57.0
[1.56.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.55.0...v1.56.0
[1.55.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.54.0...v1.55.0
[1.54.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.53.0...v1.54.0
[1.53.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.52.0...v1.53.0
[1.52.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.51.0...v1.52.0
[1.51.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.50.0...v1.51.0
[1.50.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.49.0...v1.50.0
[1.49.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.48.0...v1.49.0
[1.48.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.47.0...v1.48.0
[1.47.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.46.0...v1.47.0
[1.46.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.45.0...v1.46.0
[1.45.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.44.0...v1.45.0
[1.44.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.43.0...v1.44.0
[1.43.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.42.0...v1.43.0
[1.42.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.41.0...v1.42.0
[1.41.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.40.0...v1.41.0
[1.40.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.39.0...v1.40.0
[1.39.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.38.0...v1.39.0
[1.38.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.37.0...v1.38.0
[1.37.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.36.0...v1.37.0
[1.36.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.35.0...v1.36.0
[1.35.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.34.0...v1.35.0
[1.34.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.33.0...v1.34.0
[1.33.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.32.0...v1.33.0
[1.32.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.31.0...v1.32.0
[1.31.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.30.0...v1.31.0
[1.30.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.29.0...v1.30.0
[1.29.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.28.0...v1.29.0
[1.28.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.27.0...v1.28.0
[1.27.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.26.0...v1.27.0
[1.26.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.25.0...v1.26.0
[1.25.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.24.0...v1.25.0
[1.24.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.23.0...v1.24.0
[1.23.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.22.0...v1.23.0
[1.22.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.21.0...v1.22.0
[1.21.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.20.0...v1.21.0
[1.20.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.19.0...v1.20.0
[1.19.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.18.0...v1.19.0
[1.18.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.17.0...v1.18.0
[1.17.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.16.0...v1.17.0
[1.16.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.15.0...v1.16.0
[1.15.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.14.0...v1.15.0
[1.14.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.13.0...v1.14.0
[1.13.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.12.0...v1.13.0
[1.12.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.10.0...v1.11.0
[1.10.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.9.0...v1.10.0
[1.9.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/iiogurt/Optica_Viva/compare/v1.0.3...v1.1.0
[1.0.3]: https://github.com/iiogurt/Optica_Viva/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/iiogurt/Optica_Viva/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/iiogurt/Optica_Viva/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.19.0...v1.0.0
[0.19.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.16.0...v0.17.0
[0.16.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/iiogurt/Optica_Viva/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/iiogurt/Optica_Viva/releases/tag/v0.1.0
