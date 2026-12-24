<div align="center">

<img src="docs/screenshots/home.webp" alt="Optica Viva: white light dispersed by an N-SF11 prism, computed live from Sellmeier indices" width="100%">

# Optica Viva

**A living laboratory of the optics behind photography, cinematography and space telescopes.**

Ninety-six interactive laboratories, nine missions, a physics primer and a catalogue of 258 phenomena.
Everything is computed from first principles, live in your browser.

[![Live demo](https://img.shields.io/badge/live%20demo-iiogurt.github.io%2FOptica__Viva-ffb547?logo=githubpages&logoColor=white)](https://iiogurt.github.io/Optica_Viva/)
[![CI](https://github.com/iiogurt/Optica_Viva/actions/workflows/ci.yml/badge.svg)](https://github.com/iiogurt/Optica_Viva/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/iiogurt/Optica_Viva?color=ffb547&label=release)](https://github.com/iiogurt/Optica_Viva/releases)
[![Last commit](https://img.shields.io/github/last-commit/iiogurt/Optica_Viva?color=6ad7ff)](https://github.com/iiogurt/Optica_Viva/commits/main)
![No build step](https://img.shields.io/badge/build-none%20(static%20ES%20modules)-6be3a4)
![Works offline](https://img.shields.io/badge/offline-yes-6be3a4)
![Dependencies](https://img.shields.io/badge/runtime%20deps-KaTeX%20only-c18cff)
[![Conventional Commits](https://img.shields.io/badge/commits-conventional-ff9cc0)](https://www.conventionalcommits.org/)
[![Keep a Changelog](https://img.shields.io/badge/changelog-keep%20a%20changelog-9aa1b5)](CHANGELOG.md)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-6be3a4)](LICENSE)

**[▶ Open the live demo](https://iiogurt.github.io/Optica_Viva/)** · [Quick start](#-quick-start) · [Laboratories](#-the-laboratories) · [Physics](#-physical-models) · [Architecture](#-architecture) · [Accuracy](#-validation) · [Roadmap](ROADMAP.md) · [Contributing](#-contributing)

</div>

---

## Table of contents

- [Why Optica Viva?](#-why-optica-viva)
- [Quick start](#-quick-start)
- [The laboratories](#-the-laboratories)
  - [Geometric optics](#geometric-optics)
  - [Wave optics](#wave-optics)
  - [Light, sensor & time](#light-sensor--time)
  - [Astronomy & space](#astronomy--space)
  - [Reference pages](#reference-pages)
- [Physical models](#-physical-models)
- [Architecture](#-architecture)
- [Project structure](#-project-structure)
- [Validation](#-validation)
- [Approximations and limits](#-approximations-and-limits)
- [Browser support and performance](#-browser-support-and-performance)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Versioning and releases](#-versioning-and-releases)
- [References](#-references)
- [Acknowledgements and licence](#-acknowledgements-and-licence)

---

## ✨ Why Optica Viva?

Most optics demonstrations are canned animations. Optica Viva instead **solves the physics** every time you move a slider:

- **Real lenses, really traced.** Vector Snell refraction through spherical surfaces of five historical prescriptions, with glass dispersion from manufacturer Sellmeier coefficients.
- **Real diffraction.** Fraunhofer PSFs by 2-D FFT of anti-aliased pupils, including Hubble, JWST, Keck and the 798-segment ELT, with a separate FFT per wavelength for colour.
- **Real coatings.** Thin-film interference by the characteristic-matrix method, at oblique incidence and for both polarisations.
- **Real turbulence.** von Kármán phase screens with subharmonics, frozen flow and a deformable mirror.
- **Real sensors.** Poisson photon statistics, two-stage read noise (ISO invariance), PRNU, Bayer mosaics and demosaicing.

Each page is built in three layers:

```mermaid
flowchart LR
    A["🧪 Laboratory<br/><sub>interactive simulation</sub>"] --> B["🧮 Live calculation<br/><sub>your numbers substituted<br/>into the governing equations</sub>"]
    B --> C["📖 Theory<br/><sub>derivation · assumptions ·<br/>limits · primary references</sub>"]
    style A fill:#2a2216,stroke:#ffb547,color:#fff
    style B fill:#14222a,stroke:#6ad7ff,color:#fff
    style C fill:#221a2e,stroke:#c18cff,color:#fff
```

**From the simple idea to the full model.** Readers come with very different backgrounds, so a page climbs from simple to exact instead of offering a beginner/expert switch. ① *The idea* explains the phenomenon in plain words, without symbols, and suggests two or three things to try (predict first, then check). Then comes the simulation, whose live calculation starts with the result in a sentence. ② *Rule of thumb* gives the one formula worth remembering, a worked number and where it stops working. ③ *Full model* is the derivation, and ④ the references. A strip under the title jumps between the steps, so experts can go straight to the derivation. The simulation starts on the first screen: on wide screens (from 1600 px) the idea is a column beside it, on narrower ones a short block above it. Every laboratory and the physical-foundations page use this ladder, and ten laboratories add a "Check your intuition" question about a common misconception beside the idea, answered before the explanation appears. New to optics? The home page's **Start here** path suggests 17 laboratories in order, from why selfies distort faces to how we could photograph another Earth. Technical terms are explained where they first appear: hover over or tap a dotted-underlined word for a one-sentence definition and a link to the laboratory that simulates it.

<img src="docs/screenshots/dof-ladder.webp" alt="Depth-of-field page: the ladder strip (The idea, Simulation, Rule of thumb, Full model, References) above a plain-language explanation and three things to try">

It covers three domains (📷 photography, 🎬 cinematography and 🔭 astronomy and space), and every phenomenon is tagged with the ones it affects.

Every setting is **shareable**. Controls are mirrored into the URL, so a link like [`#/psf?preset=hubble&band=white`](https://iiogurt.github.io/Optica_Viva/#/psf?preset=hubble&band=white) opens that exact configuration. Use **Copy link** in any page header. **Guided tours** (listed on the home page) move a laboratory's controls step by step and say what to look at; a link like `#/mtf?tour=stop-down` starts one. **Try it yourself** exercises (depth of field, MTF, PSF, flare) check your answer, give a hint and a worked solution, and set the laboratory up to show it. **Embed** copies `<iframe>` code that shows a laboratory alone (`#/dof?embed=1`) in a course page or blog. **Compare** opens two copies of a laboratory side by side, both starting from the current settings, so two choices (f/2 against f/8, plates against columns) can be set up and seen together. **Save settings** downloads the page state as JSON, and every figure has **PNG** and (for charts) **CSV** export buttons and a button that **enlarges** it to the window. Pointing at any chart **reads off its values**; on the PSF page the picture and its charts are linked, so a radius pointed at in one is marked in the others. On phones each lab's controls slide up from a bottom sheet next to the live result. Canvases are labelled for screen readers, keyboard focus is visible, and animations respect *reduce motion*.

---

## 🚀 Quick start

**No install needed:** open the live demo at **<https://iiogurt.github.io/Optica_Viva/>**. It is deployed automatically from `main` by GitHub Actions.

To run it locally: Optica Viva is plain HTML, CSS and ES modules. There is **no build step and nothing to install**. ES modules must be served over HTTP, so start any static server in the project folder:

```bash
git clone https://github.com/iiogurt/Optica_Viva.git
cd Optica_Viva
npm start                    # same as: python3 -m http.server 8000
```

Then open **<http://localhost:8000>**.

<details>
<summary>Other ways to serve it</summary>

```bash
npx serve .                  # Node
php -S localhost:8000        # PHP
caddy file-server --listen :8000
```

Any static host works too (GitHub Pages, Netlify, an S3 bucket). The app uses hash routing (`#/raytracer`), so no server rewrites are needed.

</details>

KaTeX (`vendor/katex/`) and the typefaces (`vendor/fonts/`) are vendored, so the app runs **fully offline** and the page contacts no other host. It is also an **installable app** (PWA): a service worker (`sw.js`) caches every file listed in `precache.json` on the first visit, keeps fetching fresh files while online, and refreshes the offline copy when the version changes. It installs only once every file is cached, and a failed update keeps the previous complete copy; either way the next visit tries again. Browsers offer *Install* in the address bar or the share menu.

The **interface is available in English, German, French and Spanish** (the language picker sits at the foot of the sidebar; the browser's language is the default). Navigation, laboratory titles and descriptions, the page chrome, every control (labels, options, hints), readout names, figure captions, guided-tour and exercise controls and the home page are translated, and so are the laboratories' buttons and notes, their charts' titles, axes and legends, the labels in the 3-D views, the text drawn into images and the live-calculation sentences; every laboratory's explanation, tour, exercises and glossary definitions are translated as well ([how](docs/TRANSLATING.md)). The catalogue's longer texts and the notes in the reference lists are in English. No native speaker has reviewed the translations yet; corrections are welcome.

---

## 🔬 The laboratories

Every image below is a screenshot of the running app. Each one is a simulation result, not an illustration. Regenerate them with [`scripts/screenshots.mjs`](scripts/screenshots.mjs).

### Missions

Missions are real tasks. Enter your equipment and situation (or pick a real camera body, planetary camera or telescope from the presets), and the page combines several laboratory models into a plan with the reason for every setting.

**Photograph the Milky Way** · `#/mission-milkyway`<br>
<img src="docs/screenshots/mission-milkyway.webp" alt="Milky Way mission: exposure, aperture, ISO and number of frames, the photograph the plan gives as one frame and as the stack, with a star drawn on the pixel grid at the planned exposure and at the 500 rule" width="70%">

The longest exposure before stars trail (sidereal drift f ω cos δ against two pixels or the Airy disk, compared with the 500 and NPF rules), the ISO-invariance point of a two-stage read-noise model, sky and detail electrons from the Bortle class, and the number of frames for a signal-to-noise ratio of 5 on the faintest detail you choose.

**Image Jupiter from your garden** · `#/mission-jupiter`<br>
<img src="docs/screenshots/mission-jupiter.webp" alt="Jupiter mission: focal ratio, frame exposure, capture length, frames to keep and dispersion corrector, with Jupiter rendered at the sensor's pixel scale" width="70%">

The Nyquist focal ratio for your pixels, frames short enough to freeze the seeing, the capture length before Jupiter's rotation blurs detail, Fried's share of lucky frames, and when atmospheric dispersion calls for a corrector.

**Portrait session** · `#/mission-portrait`<br>
<img src="docs/screenshots/mission-portrait.webp" alt="Portrait mission: distance and lens, aperture, background blur and light, the photograph the plan gives, and a top view of the set" width="70%">

Where to stand and which lens fills the frame without enlarging the nose, the widest aperture that keeps both eyes sharp, how much the background blurs, and how big and close the light should be.

**Photograph a total solar eclipse** · `#/mission-eclipse`<br>
<img src="docs/screenshots/mission-eclipse.webp" alt="Eclipse mission: filter, framing, totality ladder and mount, with the corona as one exposure and as a merged ladder" width="70%">

Safe filters for the partial phases, framing for the corona, a 15-stop totality ladder from NASA's exposure guide, and when a tracking mount is needed.

**Film under LED light** · `#/mission-led`<br>
<img src="docs/screenshots/mission-led.webp" alt="LED mission: flicker-free shutter angle, LED fixture banding and LED wall distance, with brightness down the frame and moiré against distance" width="70%">

Shutter angles that cancel mains flicker, which dimmed LED fixtures band on a rolling shutter, and how far an LED wall must be to keep its grid invisible.

**Choose a camera or telescope** · `#/mission-choose`<br>
<img src="docs/screenshots/mission-choose.webp" alt="Comparison mission: light, background blur, detail and equivalent settings for two cameras, with bars for each quality" width="70%">

Two cameras for the same shot, or two telescopes: which gathers more light, blurs the background more or shows finer detail, and which settings make them equivalent.

**Design an Earth-observation satellite** · `#/mission-satellite`<br>
<img src="docs/screenshots/mission-satellite.webp" alt="Satellite design mission: focal length, mirror, TDI stages and data rate, the crossroads as the satellite records it, with the telescope drawn next to a person" width="70%">

From the ground resolution you want to the focal length, mirror, TDI stages and data rate.

**Plan an exoplanet observation** · `#/mission-exoplanet`<br>
<img src="docs/screenshots/mission-exoplanet.webp" alt="Exoplanet mission: contrast, separation, detection and spectrum times, with the planet against the inner working angle" width="70%">

Can a telescope photograph an Earth or a Jupiter around a nearby star: contrast, separation against the inner working angle, and the hours to detect it and take its spectrum.

**Security camera or drone survey** · `#/mission-survey`<br>
<img src="docs/screenshots/mission-survey.webp" alt="Survey mission: pixels per metre, DORI zones against distance and a face drawn at the actual pixel count" width="70%">

Pixels on a person for detecting, recognising or identifying them (IEC 62676-4), or ground sample distance, shutter and photo interval for a mapping drone.

### Your own gear

**Test your lens** · `#/gear`<br>
<img src="docs/screenshots/gear.webp" alt="Slanted-edge MTF of a demo image: the edge with the selected region and MTF curves for red, green, blue and luminance" width="70%">

Measure your own lens from your own photographs, analysed only in your browser: sharpness by the ISO 12233 slanted-edge method (MTF per colour channel, MTF50, lateral colour), vignetting from a flat field, and distortion from points on a straight line. Demo images with known answers show how each test works.

### Phenomena in the wild

**Phenomena in the wild** · `#/gallery`<br>
<img src="docs/screenshots/gallery.webp" alt="Gallery page: Hubble's M100 before and after the 1993 repair and Webb's First Deep Field, each with an explanation and links to the laboratories" width="70%">

Real photographs explained by the laboratories: Hubble before and after its repair, Webb's diffraction spikes and lensed arcs, the black hole in M87 and the green flash. Images are public domain or CC BY 4.0 (see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

### Geometric optics

<table>
<tr>
<td width="50%" valign="top">

**Real-lens ray tracing** · `#/raytracer`<br>
<img src="docs/screenshots/raytracer.webp" alt="Ray tracer: Cooke triplet with caustic, spot diagram, ray fan and diffraction PSF">

Exact 3-D ray tracing through a plano-convex singlet (both orientations), an **aspheric** plano-hyperbolic singlet with zero spherical aberration, a BK7/F2 achromat designed for this project, the Cooke triplet and the Double-Gauss, plus four classic forms designed here with the built-in optimiser: a **Tessar**, a **Petzval** portrait lens, a **telephoto** (0.79 f long) and a **retrofocus** wide angle (back focus longer than the focal length). The **Biogon** f/4.5 symmetric wide angle (±45°) is traced from Bertele's patent example. **Mirrors** are traced too: the **Hubble Space Telescope** as designed (Ritchey–Chrétien), with its 1990 flawed primary, and a classical Cassegrain of the same layout, plus a **three-mirror anastigmat** (Korsch type) with the James Webb Space Telescope's first-order layout and a flat, diffraction-limited field. A **3-D view** (WebGL 2, drag to orbit) shows the glass elements as solids with real skew rays through them, on axis and at the chosen field, coloured by wavelength when several are traced, with the field's tangential and sagittal foci marked and the rays the clear apertures stop drawn in red. Includes real-ray aiming at the stop, a magnified caustic, spot diagram, ray fans, chromatic focal shift, best-focus search, and the **diffraction PSF of the traced wavefront** (OPD → FFT). Seidel sums per surface, exact field curves and **MTF across the field** show where image quality is won and lost. A **prescription editor** lets you modify any design surface by surface, choosing glasses from a **glass map** of 431 SCHOTT, OHARA and CDGM glasses, **optimise** it (damped least squares), run a **Monte-Carlo tolerance analysis** (radii, thicknesses, indices, and element **decenter and tilt** traced exactly, with a per-element sensitivity chart), or import a Zemax `.zmx`; custom lenses are shareable by link. Imported files, shared links and edits pass one validator (finite, bounded values, supported fields and glasses, at most 64 surfaces) before anything is traced.

</td>
<td width="50%" valign="top">

**Depth of field** · `#/dof`<br>
<img src="docs/screenshots/dof.webp" alt="Depth of field: physically framed synthetic photograph with disk bokeh">

A synthetic photograph framed by the real camera geometry. Ground texture is attenuated by the exact defocus OTF 2J₁(πcν)/(πcν), which goes negative and produces contrast reversal. Cards and lights are convolved with a true disk kernel. Hyperfocal distance and near/far limits update live. A **3-D view** shows the same scene at true scale: the camera's view frustum, the plane of focus, the sharp zone and the cards coloured by their blur.

</td>
</tr>
<tr>
<td valign="top">

**Sensor size & equivalence** · `#/sensor`<br>
<img src="docs/screenshots/sensor.webp" alt="Sensor formats inside a full-frame lens's image circle, with equivalence table">

Ten formats from phone to IMAX inside a real image circle. The equivalence table gives f, N, ISO, field of view, depth of field, pixel pitch, diffraction-limited aperture and light gathered. Charts show field of view and shot-noise SNR against sensor area.

</td>
<td valign="top">

**Fisheye vs rectilinear** · `#/projection`<br>
<img src="docs/screenshots/projection.webp" alt="Rectilinear projection of a 3-D hall with Tissot indicatrices">

Per-pixel inverse ray casting into a 3-D hall through seven projections: gnomonic, stereographic, equidistant, equisolid, orthographic, Panini and equirectangular. **Exact Tissot indicatrices** show local distortion. A **3-D view** puts the same circles on the sphere of directions and on the image plane tangent to it, so you can see each projection unroll the sphere: rectilinear is central projection through the centre, the fisheyes fold the whole sphere into a circle.

</td>
</tr>
<tr>
<td valign="top">

**Perspective & distortion** · `#/perspective`<br>
<img src="docs/screenshots/perspective.webp" alt="Dolly zoom portrait and Brown–Conrady moustache distortion grid">

A dolly zoom on a ray-cast portrait shows that perspective depends only on camera distance (the nose is 30 % larger at 0.5 m). Brown–Conrady k₁–k₃, p₁ and p₂ distortion is shown with barrel, pincushion and moustache presets, plus TV distortion.

</td>
<td valign="top">

**Tilt–shift & Scheimpflug** · `#/tiltshift`<br>
<img src="docs/screenshots/tiltshift.webp" alt="Reverse-tilt miniature effect on a ray-cast toy town">

Exact tilted-thin-lens imaging, verified against the hinge rule J = f/sin α. Each pixel's defocus is computed through the tilted lens to produce the **miniature effect**. The DoF wedge appears in the side view. Shift mode demonstrates keystone correction.

</td>
</tr>
<tr>
<td valign="top">

**Vignetting & relative illumination** · `#/vignetting`<br>
<img src="docs/screenshots/vignetting.webp" alt="Flat field with third-stop contours and falloff components">

Three independent causes, each computed: natural falloff cosⁿθ; mechanical vignetting from the **exact three-circle overlap** of the pupil and the barrel rims; and pixel vignetting from chief-ray angle against microlens acceptance. A second section **traces relative illumination through real prescriptions** (Cooke, Tessar, Double-Gauss, Petzval, retrofocus, Biogon): the transmitted bundle's area at each field angle and the real image height, so pupil aberration, rim vignetting and distortion replace the cosⁿ guess; stopping down and trimming the element diameters show which part is mechanical.

</td>
<td valign="top">

**Macro & magnification** · `#/macro`<br>
<img src="docs/screenshots/macro.webp" alt="Tilted ruler at 1:1 with a 100 % crop of diffraction-limited bar targets, side view and blur curves">

Close-up optics with **pupil magnification**: effective f-number N(1 + m/m<sub>p</sub>), bellows factor, extension and working distance for symmetric, macro, retrofocus, **reversed** and telephoto lenses. A tilted steel ruler is rendered through each pixel's chief ray with exact per-point defocus and Airy-width diffraction, in full frame and as a **100 % crop of bar targets**. The page finds the **optimum aperture** where defocus and diffraction blur balance, and simulates **focus stacking**.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Panorama & parallax** · `#/panorama`<br>
<img src="docs/screenshots/panorama.webp" alt="Stitched two-frame panorama with a doubled near pole, enlarged overlap and top view of the camera positions" width="70%">

Two frames are **ray-cast from their real entrance-pupil positions** and stitched onto a cylinder as a panorama tool would, assuming pure rotation. With the pivot behind the pupil, near objects double in the overlap; with the pivot at the pupil, the seam vanishes. Readouts give the exact parallax 2 atan[e sin(Δ/2)/(d − e cos(Δ/2))] in pixels and the pivot tolerance. A table computes the **entrance pupil and the nodal point** of the library lenses from their paraxial matrices; they differ by 8 mm in the Double-Gauss.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**The human eye** · `#/eye`<br>
<img src="docs/screenshots/eye.webp" alt="Le Grand schematic eye with chromatic focus shift and the chromatic difference of refraction against measured data" width="70%">

**Le Grand's schematic eye** (59.94 D) with water-like media: its **chromatic difference of refraction** matches the measured "chromatic eye" of Thibos et al. within 10 % without fitting. **Pupil size vs retinal image quality** (FFT MTF with typical higher-order aberrations and Stiles–Crawford apodisation) reproduces the classic optimum near 3 mm and the match to the foveal cone Nyquist frequency. The page also derives the **circle of confusion** from visual acuity.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Aspheres & the sine condition** · `#/aplanat`<br>
<img src="docs/screenshots/aplanat.webp" alt="Rays through a plano-hyperbolic singlet, its perfect on-axis spot and its comatic spot 2° off the axis, with the lens choice and the readouts of spherical aberration, OSC and traced coma" width="70%">

**A perfect point on the axis is not enough**: four f/2.5 singlets traced exactly. A plano-convex sphere is shown both ways round: curved side first it has 11 times less coma than flat side first. A flat-first hyperbola (k = −n²) has no spherical aberration (below 10⁻⁹ mm), yet it offends Abbe's sine condition by 5.6 % and has 196 µm of sagittal coma 2° off the axis: almost the coma of the sphere facing the same way, because the conic does not touch coma. A lens bent for no coma, with one conic for no spherical aberration and solved for this page, is aplanatic. Conrady's OSC is checked against traced coma, alongside zonal charts, spot diagrams and the aplanatic points of a sphere.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Pool caustics & apparent depth** · `#/caustics`<br>
<img src="docs/screenshots/caustics.webp" alt="The bright net of caustics on a tiled pool floor; sunlight converging under two wave crests in a side view; apparent depth against viewing angle" width="70%">

The **bright net on a pool floor**, traced ray by ray (Snell's law in vector form at the local normal, three wavelengths) through a wavy surface whose patch repeats seamlessly, with deep-water wave motion; the depth where a crest focuses sunlight, n/((n − 1)Ak²); and **apparent depth**, d/n straight down and astigmatic at a slant.

</td>
</tr>
</table>

### Wave optics

<table>
<tr>
<td width="50%" valign="top">

**Diffraction & the PSF** · `#/psf`<br>
<img src="docs/screenshots/psf.webp" alt="JWST point-spread function in near-infrared false colour">

FFT PSFs for 13 apertures, from 5/6/7/9-blade irises to Hubble, **JWST**, Keck and the **798-segment ELT**. Includes white-light and NIR rendering, defocus, an azimuthal profile compared with the analytic Airy pattern, encircled energy and Strehl ratio.

</td>
<td width="50%" valign="top">

**Wavefront aberrations** · `#/zernike`<br>
<img src="docs/screenshots/zernike.webp" alt="Zernike wavefront, Fizeau interferogram, PSF and Strehl curves">

Eleven Noll Zernike modes with a wavefront map, Fizeau interferogram, through-focus series, and exact Strehl against Maréchal. Also simulates **JWST's segment phasing**: deployed, stacked, then coarse- and fine-phased.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Spectral optics bench** · `#/bench`<br>
<img src="docs/screenshots/bench.webp" alt="A white beam fanned into a spectrum by a flint prism in 3-D, with the traced spectrum on the screen" width="70%">

**Photons of single wavelengths traced forward** from a white beam through a prism, a biconvex lens or a glass ball of real glass (Sellmeier data, Fresnel reflection by Russian roulette, total internal reflection) onto a screen, on all workers: the prism's spectrum, the lens's chromatic focus and the ball's caustic ring, in a 3-D bench with rays of five colours and the screen painted by the traced light.

</td>
</tr>
<tr>
<td valign="top">

**Sharpness: MTF & resolution** · `#/mtf`<br>
<img src="docs/screenshots/mtf.webp" alt="MTF cascade and Siemens star before and after pixel sampling">

The optics OTF is computed numerically (pupil → PSF → OTF) and keeps its sign. It is cascaded with the pixel-aperture sinc and a four-spot OLPF. A Siemens star is shown before and after sampling, alongside Rayleigh and Sparrow two-point profiles.

</td>
<td valign="top">

**Chromatic aberration** · `#/chromatic`<br>
<img src="docs/screenshots/chromatic.webp" alt="Sellmeier curves, Abbe diagram, partial dispersion and focal-shift curves">

Sellmeier dispersion, the Abbe diagram and the partial-dispersion normal line, with the 431 glasses of the SCHOTT, OHARA and CDGM catalogues behind the reference set. Thin-lens singlet, achromat and **solved apochromat** designs are compared. The LoCA render integrates 15 wavelengths through the defocus OTF, and a LaCA grid shows lateral colour.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Bokeh** · `#/bokeh`<br>
<img src="docs/screenshots/bokeh.webp" alt="Night scene with bokeh traced through a Double-Gauss lens, with green and magenta colour fringes" width="70%">

**Traced from the real lens**: defocus kernels come from exact rays through the chosen prescription at 8 wavelengths, at their physical size. The lens's own spherical aberration gives soft-edged backgrounds and bright-rimmed foregrounds, and its secondary spectrum gives the classic **magenta foreground and green background** fringes. The clear apertures cut **cat's eyes** off axis. For small disks, an FFT panel shows the **Fresnel rings** of the defocused pupil (on-axis intensity sinc²(W₀₂₀/λ)). A phenomenological mode keeps sliders for over-correction (**soap-bubble** disks), mirror-lens obstruction, apodisation and onion-ring ripple. A **3-D view** traces real rays round the iris from a background point on axis and one in the corner: they cross in front of the sensor and land as a disc shaped like the iris, or as a cat's eye where the barrel cuts the corner beam (footprints shown enlarged beside the sensor). **Your camera, out of focus**: the live camera feed is convolved in linear light with the pupil kernel (blades, roundness, spherical aberration, mirror-lens obstruction, either side of focus) by FFT in a worker, with clipped highlights given back their brightness so lights bloom into discs.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Polarisation** · `#/polarisation`<br>
<img src="docs/screenshots/polarisation.webp" alt="Lake scene through a polarising filter, all-sky polarisation map and Fresnel reflectance curves" width="70%">

A lake scene **rendered per pixel in Stokes vectors**. Skylight from a single-scattering **Rayleigh sky** (spectral radiance and E-vector), Fresnel reflection off rippled water in Mueller form, and light from the pebbles below (pure-water and CDOM absorption) all pass through a rotating **polarising filter** with a real extinction ratio. At **Brewster's angle** the glare vanishes and the bottom appears, and the sky darkens 90° from the sun. Also includes an all-sky map of the degree and angle of polarisation, Fresnel curves for water and glass, and a **polariser and wave-plate chain** (Malus's law, the three-polariser paradox, λ/4 and λ/2 plates). **Photoelasticity**: a disk in diametral compression (Hertz stress field) between circular or plane polarisers, with white-light Michel-Lévy colours, isochromatics and isoclinics, for plastics and optical glass. **Birefringent OLPF**: walk-off in quartz, lithium niobate and calcite, and the four-spot pattern on Bayer pixels.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Waveplates & circular polarisers** · `#/waveplates`<br>
<img src="docs/screenshots/waveplates.webp" alt="The Poincaré sphere with the polarisation after a zero-order quartz quarter-wave plate, colour by colour, and the controls for the plate, the design wavelength and the camera filter" width="70%">

**Quarter-wave plates from measured dispersion**: retardance of quartz (Ghosh 1999) and MgF₂ (Dodge 1984) plates, zero-order, multi-order and an achromatic crossed pair (within 0.03 waves of a quarter from 420 to 680 nm). Each plate's output is drawn colour by colour on the Poincaré sphere with Jones calculus. The camera's circular polariser gets two tests: in front of a glass beam splitter, it keeps the reflected share even as it turns (unlike a linear or reversed filter); held against a mirror, it shows the colour of the light that leaks back.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Light as a wave** · `#/waves`<br>
<img src="docs/screenshots/waves.webp" alt="Live FDTD field of a plane wave passing two slits: two circular waves overlap and interfere" width="70%">

**Maxwell's equations solved live** by the finite-difference time-domain method (Yee grid, TM polarisation, Courant number 0.5, matched absorbing edges) in a compute worker, or with WebGPU compute shaders on a grid 3.66 times finer (1024 × 695 cells) where the browser offers a GPU, animated frame by frame: light through one or two slits and a grating (compared on a screen with the Huygens–Fresnel integral), round a straight edge and a round obstacle (the Poisson–Arago line), into a glass surface (Snell and Fresnel), through a glass lens to its focus, and back from a thin film. Field or time-averaged brightness, plane wave or point source.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Halos, rainbows & glories** · `#/atmospheric`<br>
<img src="docs/screenshots/atmospheric.webp" alt="Sky around the Sun with the 22° halo, sundogs, parhelic circle and circumzenithal arc; a corona; a rainbow with supernumerary bows; and the Mie scattering profile" width="70%">

**Ice-crystal halos** by Monte-Carlo ray tracing through hexagonal prisms (random orientations, horizontal plates and columns with a wobble, Fresnel reflection and total internal reflection at every face, the dispersion of ice): the 22° and 46° halos, sundogs, the parhelic circle, tangent arcs and the circumzenithal arc, built up progressively on all workers, and a 3-D crystal with the exact ray paths of the 22° and 46° halos and the circumzenithal arc. **Water drops** from 1 µm to 1 mm by exact **Lorenz–Mie theory** (BHMIE, up to 17 000 terms, 16 wavelengths, a size distribution sampled finely enough for the ripple of large drops, the solar disc): the rainbow with its supernumerary bows and Alexander's band, the white fogbow of small drops, the glory around your shadow and the corona around the Sun, all from one calculation.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Mirages** · `#/mirage`<br>
<img src="docs/screenshots/mirage.webp" alt="A car on a hot road seen twice, once upside down above a band of reflected sky; the rays from the eye curving back up off the road; where each height appears; the temperature of the air" width="70%">

Light traced **exactly through air whose temperature changes with height**: the inferior mirage over a hot road (the car seen twice, the sky reflected as a "puddle"), looming over a cold sea that lifts a ship's hull back above the horizon, and the **Fata Morgana** of a warm layer that stretches a ship into stacked towers. The index of air follows the gas law with hydrostatic pressure, the Earth's curvature enters through the flat-Earth transformation, and the transfer curve shows where every height of the car or ship appears.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**The green flash** · `#/greenflash`<br>
<img src="docs/screenshots/greenflash.webp" alt="The last green sliver of the setting Sun on a sea horizon, with controls for the Sun's elevation, the eye height, the latitude, the air near the sea and the haze" width="70%">

**The last light of the setting Sun**: rays traced from the eye to space through a spherical, layered atmosphere (Bouguer's invariant kept to 2 × 10⁻⁷; rays that turn back down are stopped, since they can never reach space), at three colours with the others interpolated, and dimmed by Rayleigh, aerosol and ozone extinction along every ray. The Sun's green image sits about 15″ above the red one, blue is scattered away, and the last light stays green for about a second. A warm sea or a warm layer above the eye changes the refraction itself. Play the last seconds in slow motion, follow the colour of the remaining light, and compare the refraction with Bennett's formula.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Sky colours & sunsets** · `#/sky`<br>
<img src="docs/screenshots/sky.webp" alt="A computed sky at sunset, orange near the Sun and blue-green above; the share of sunlight transmitted against wavelength; air mass against the Sun's height" width="70%">

**Why the sky is blue and the setting Sun red**: single scattering of sunlight in a round atmosphere, wavelength by wavelength, by molecules (Rayleigh, index of air from Peck & Reeder, King factor), haze (Ångström's law, Henyey–Greenstein) and ozone's Chappuis band; the Sun's colour from the light that gets through; air mass against Kasten & Young; and, looking away from the Sun at twilight, the Earth's shadow.

</td>
</tr>
</table>

### Light, sensor & time

<table>
<tr>
<td width="50%" valign="top">

**Flare, ghosts & coatings** · `#/flare`<br>
<img src="docs/screenshots/flare.webp" alt="Sun flare with heptagonal ghosts and diffraction starburst">

**Real-ray ghost tracing** (Hullin et al.'s full method) of every two-reflection path through the real Double-Gauss and Cooke lenses, at 8 wavelengths while the sun moves and up to 32 once it rests (a QHQ coating's ghosts change colour within 40 nm): aberrated, vignetted ghosts with caustics, with angle-dependent coating reflectance and total internal reflection. Irradiance is interpolated from the vertices (no per-cell steps), and each ghost's edge carries **Fresnel rings** from its own defocus W₀₂₀, in colour because it differs per wavelength. Runs in the worker, with an instant paraxial preview while you drag. Coatings are solved by the transfer-matrix method (uncoated, MgF₂, QHQ and graded-index moth-eye). Drag the sun. A **3-D view** draws the exact paths of the three brightest ghosts for the sun's position, bouncing back at one surface and forward again at another, with their spots on the sensor and their brightness relative to the sun.

</td>
<td width="50%" valign="top">

**Aliasing, moiré & Bayer** · `#/sampling`<br>
<img src="docs/screenshots/sampling.webp" alt="Zone plate: continuous, mono-sampled and Bayer-demosaiced">

Zone plate, fabric, stripes and bricks sampled through pixel apertures and a birefringent OLPF. RGGB mosaics are demosaiced with bilinear or **Malvar–He–Cutler** interpolation, with measured false colour and a spectral-folding chart. **Your camera** on a coarse virtual sensor shows moiré and false colour in fine fabric, screens or text, with and without a low-pass filter.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Sensor (red-dot) flare** · `#/sensorflare`<br>
<img src="docs/screenshots/sensorflare.webp" alt="A grid of red dots around a bright street lamp on the sensor, with the controls for the source, the aperture, the pixels and the IR-cut filter" width="70%">

**The grid of red dots around a bright source**: the sensor's microlenses diffract light back up as a reflective grating, the IR-cut filter reflects it down again, and every order lands as a defocused image of the aperture, drawn exactly at every wavelength. The dots separate above N = p/λ and are red because the light crossed the filter once and was reflected by it once, so the product T(1 − T) peaks at the filter's edge. An absorbing filter makes them grey and several stops fainter, and the Sun spreads the whole pattern over its disc.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Lens hoods** · `#/hood`<br>
<img src="docs/screenshots/hood.webp" alt="The front glass seen from a bright source with the hood's shadow, a polar map of the lit share for every source direction with the frame outlined, a cross-section and the petal hood's profile" width="70%">

**Shading the front glass**: straight rays from a bright source are tested against the hood's wall to show which part of the front glass it lights, for every direction, with a closed form for a cylinder. Shown alongside: the longest round hood that clears the corners, L = (R₀ − a)/(tan θ_diag − tan β) (13.4 mm for a 50 mm lens), and a petal hood cut back to the picture's limits (40 mm above and below, 25.5 mm at the sides, 13.4 mm at the corners), which shades better without darkening the corners.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Dust on the sensor** · `#/dust`<br>
<img src="docs/screenshots/dust.webp" alt="A patch of clear sky on the sensor with the shadows of four specks of dust at f/16, their light profiles and their darkness against f-number" width="70%">

**Why dust shows at f/16 and hides at f/2.8**: Fresnel shadows of opaque specks on the cover glass (Babinet's principle, with the Poisson–Arago spot on the axis), averaged over the cone of light from the lens and over five wavelengths. The light missing from each spot always equals the speck's area, but stopping down concentrates it: through 1.5 mm of glass, a 50 µm speck blocks 2 % of the light at f/2.8 and 64 % at f/16. Dust on the front lens takes away only its share of the pupil.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Scatter from surface roughness** · `#/scatter`<br>
<img src="docs/screenshots/scatter.webp" alt="A random polished surface in false colour beside the light it scatters over every direction to the horizon on a log scale, with charts of the scatter by spatial frequency and of the total scatter against roughness" width="70%">

**Why every polished surface glows faintly around a bright reflection**: a random surface with an exponential autocorrelation, its phase screen Fourier-transformed into the light it sends in every direction. Each ripple in the surface acts as a faint grating, so the scatter maps the surface's power spectral density; the total is (4πσ cos θ/λ)², 0.039 % for a mirror with 1 nm roughness in red light, and a lens surface scatters 16 times less. Rough surfaces lose their reflection as exp(−(4πσ/λ)²).

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Total internal reflection** · `#/tir`<br>
<img src="docs/screenshots/tir.webp" alt="A Porro prism from the side with rays leaking out of its faces, the exit pupils of binoculars with N-BK7 and N-BAK4 prisms, and charts of the internal reflectance, the phase on total reflection and the light crossing an air gap" width="70%">

**Light that cannot leave the glass**: the critical angle, the phase each polarisation picks up on total reflection (Fresnel's rhomb), light tunnelling across an air gap thinner than a wavelength, and Porro prisms traced ray by ray. A Porro prism's faces stay totally reflecting up to f/4.93 in N-BK7 and f/3.30 in N-BAK4; with a faster objective the exit pupil of N-BK7 prisms takes a squarish outline with grey edges.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Field flatteners** · `#/flattener`<br>
<img src="docs/screenshots/flattener.webp" alt="Spot diagrams of stars across a flat sensor for the Hubble telescope design alone and with a field flattener, in blue, green and red light with the Airy disc, and charts of the tangential, sagittal and Petzval focal surfaces and of the blur across the field" width="70%">

**A lens with almost no power that straightens the image**: the Petzval sum Σφ/n sets the curvature of the image surface whatever the elements' shapes, and a lens near the image changes it without touching much else. Traced exactly on the Hubble Ritchey–Chrétien layout over ±0.1°, with a hypothetical flattener and one flat sensor: an N-BK7 flattener 5 mm in front of the sensor takes the edge blur from 59 µm to 4.8 µm rms in green light (Airy radius 17 µm), at the cost of 2.7 % distortion, a 2.2 % longer focal length and lateral colour (25 µm rms in blue, green and red together).

</td>
</tr>
<tr>
<td valign="top">

**Noise & exposure** · `#/noise`<br>
<img src="docs/screenshots/noise.webp" alt="Simulated noisy step wedge, photon-transfer curve and dynamic range vs ISO">

A full photon-transfer chain from scene EV to photoelectrons, with Poisson shot noise, two-stage read noise (**ISO invariance**), dark current, PRNU, clipping and 14-bit quantisation. Charts show the PTC and dynamic range against ISO for five formats. **Photon by photon**: a test scene builds up from single photon arrivals, with the measured signal-to-noise ratio beside the √N limit.

</td>
<td valign="top">

**Rolling shutter & time** · `#/motion`<br>
<img src="docs/screenshots/motion.webp" alt="Rolling vs global shutter propeller, wagon wheel and flicker banding">

Row-timed propeller rendering with exposure integration, comparing rolling and global shutters. Live wagon-wheel playback at your frame rate and **shutter angle**. Flicker banding from mains and PWM LED lighting. **Your camera**: the live feed with a slowed-down rolling shutter beside a global one, computed on the device.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Colour science** · `#/colour`<br>
<img src="docs/screenshots/colour.webp" alt="Spectrum of a phosphor LED, test colour samples under reference and LED, colour rendering indices" width="70%">

Colorimetry from **CIE tables** (1931 observer, D-series, A, FL, HP and the CIE 15:2018 **LED** illuminants): tristimulus values, correlated colour temperature and **Duv** by search along the Planckian locus. The page computes the **CIE 13.3 colour rendering index** R1–R14 and Ra, reproducing the CIE's own values for the FL series, and shows the 14 test colours side by side under the reference and the test source with Bradford adaptation. It is clear why phosphor LEDs fail **R9**. For the same light the page also computes the **CIE 2017 colour fidelity index Rf** (CIE 224) from 99 colour evaluation samples in **CAM02-UCS**, and the **ANSI/IES TM-30** gamut index **Rg**, the chroma and hue shift in each of 16 hue bins and the **colour vector graphic**, which shows at a glance which hues a lamp dulls or oversaturates. The **TLCI-2012** of the EBU (Tech 3355) judges the light through a standard broadcast camera and display instead of the eye: the 18 coloured **ColorChecker** patches under the test and reference lights, CIEDE2000 and Qa, with the chart drawn as the camera codes it, the **colourist's advice table** (corrections per hue sector), and **TLMF-2013**: how well a second light matches in the same shot, with the camera balanced to it. A camera section models **spectral sensitivities** (typical CMOS, narrow-band, broad, Luther–Ives ideal), **white balance** and a white-preserving **colour matrix** fitted by least squares, with CIEDE2000 errors per patch. A **metamerism** demo builds a metamer that matches exactly in daylight and splits under other lamps and for the camera. A **3-D view** shows the **colour solid** in CIE xyY: every surface colour possible under the chosen light (the optimal colours, or MacAdam limits), with the sRGB, Display P3 or Rec. 2020 gamut as a glass solid and the 14 test colours inside it.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**The Purkinje shift** · `#/purkinje`<br>
<img src="docs/screenshots/purkinje.webp" alt="The ColorChecker as the cones alone would see it and with the rods taking part at 0.3 cd/m², the eye's spectral sensitivity, the red-to-blue brightness ratio against luminance and the mesopic effect of six light sources" width="70%">

**Rods taking over from cones**: the CIE 1951 scotopic and 1931 photopic sensitivities, CIE 191:2010 mesopic photometry (MES2, solved by bisection), the peak sensitivity moving from 555 to 507 nm, and the ColorChecker as light fades: the red patch, 1.9 times as bright as the blue one in daylight vision, 0.74 times as bright with the eye adapted to 0.1 cd/m². Colours are adapted to each light's white. S/P ratios computed from the spectra of daylight, moonlight, an incandescent lamp, sodium lamps and a white LED, and what they mean for street lighting.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Contrast sensitivity & Mach bands** · `#/csf`<br>
<img src="docs/screenshots/csf.webp" alt="A Campbell–Robson chart with the model's threshold drawn over it, Barten's contrast sensitivity at five luminances, and the controls for luminance, field size, viewing distance and the chart's width" width="70%">

**How faint a pattern the eye can see**: Barten's (1999) physical model of contrast sensitivity (optics, photon and neural noise, lateral inhibition, a pupil that follows the light), reproducing the colour-science library's reference values to 10⁻¹². A Campbell–Robson chart is scaled to your viewing distance and its measured width on the screen, with the model's threshold and the limit of an 8-bit screen drawn over it, alongside the Mannos–Sakrison curve. Mach bands come from a centre–surround receptive field, together with the acutance of the edge.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Spectral camera** · `#/spectral`<br>
<img src="docs/screenshots/spectral.webp" alt="Colour patches, a Siemens star and point lights through a Cooke triplet, as the eye and as a camera would see them, with blur and lateral shift per wavelength band">

A scene **rendered wavelength by wavelength**: 24 colour patches, a Siemens star, edges and four light sources (sodium, laser, LEDs) under D65, A, FL11 or HP1 light, in 16 bands of 25 nm. In each band the real lens is traced (wavefront through the prescription, FFT PSF), integrated over the pixels and convolved, with its **lateral colour** as the chief ray's shift, at the best 540 nm focus for the chosen field position. The bands are summed by the **CIE observer** and by a **camera's spectral sensitivities** with white balance and a fitted matrix, so **colour fringes** (secondary spectrum, spherochromatism, lateral colour) and **camera colour errors** (CIEDE2000, Luther–Ives) come out of one calculation.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Anamorphic & cinema lenses** · `#/cinema`<br>
<img src="docs/screenshots/cinema.webp" alt="Anamorphic night scene with oval bokeh and a blue horizontal streak flare" width="70%">

**Anamorphic squeeze** (1.33–2×) with **oval bokeh** from the s-times narrower horizontal entrance pupil, and the **horizontal streak flare**, coloured by the twice-reflected spectrum R(λ)² of the chosen coating. Also: **focus breathing** of unit-focusing, paraxial internal-focus and compensated designs, with frame overlays, and **T-stops** from photopic surface reflectance and the number of air–glass surfaces.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Stereoscopic 3-D** · `#/stereo`<br>
<img src="docs/screenshots/stereo.webp" alt="A red–cyan anaglyph of spheres on a checkered ground; where the audience sees each sphere against its real distance; the screen parallax against distance with the divergence limit" width="70%">

**Two cameras, a screen and two eyes**: screen parallax P = (S/s)·f·b·(1/C − 1/Z), the perceived distance V·e/(e − P), divergence beyond 65 mm, and the roundness (depth scale over width scale) that tells natural from cardboard. A ray-traced scene from two cameras as a red–cyan anaglyph or side by side, for a cinema, television or phone screen; the orthostereo rig reproduces every distance.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**HDR displays: PQ & HLG** · `#/hdrdisplay`<br>
<img src="docs/screenshots/hdrdisplay.webp" alt="One dark ramp coded as 8- and 10-bit SDR, 10-bit HLG and 10- and 12-bit PQ, the transfer curves, the brightness step between neighbouring codes, and a scale of screen and world light levels" width="70%">

**How a screen turns numbers into nits**: the SDR gamma 2.4 (BT.1886), the absolute PQ curve of SMPTE ST 2084 and the relative HLG of BT.2100 with its system gamma 1.2 + 0.42 log₁₀(L_w/1000). The same dark ramp quantised by each coding shows where banding appears; the step ΔL/L between neighbouring codes against the 1 % threshold; the light levels of DCI (48 nits) and Dolby Cinema (108), SDR and HDR televisions and phones.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**LIGO: light at the quantum limit** · `#/ligo`<br>
<img src="docs/screenshots/ligo.webp" alt="Whitened detector output with a black-hole chirp and its constant-Q spectrogram; shot noise, radiation-pressure noise, total quantum noise and the standard quantum limit against frequency; a schematic of the interferometer" width="70%">

**A gravitational-wave detector as an optical instrument**: photon shot noise against radiation pressure on the test masses, S_h = ½ h_SQL²(1/K + K) (Kimble et al. 2001), the standard quantum limit √(8ħ/(mΩ²L²)), and phase or frequency-dependent squeezing. A binary inspiral (stationary phase) in four seconds of simulated whitened output with its constant-Q map, the matched-filter SNR and the quantum-limited neutron-star range.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Radial velocities: weighing planets with light** · `#/rv`<br>
<img src="docs/screenshots/rv.webp" alt="A synthetic stellar spectrum in echelle rows from violet to red; a close look at two lines with noisy pixels and the weight of each pixel; a histogram of simulated velocity measurements against the photon-noise limit" width="70%">

**How a spectrograph measures a star's wobble**: a synthetic spectrum of thousands of lines for F, G, K or M stars, broadened by rotation (Gray's profile) and the spectrograph's resolving power; the photon-noise limit σ_V = (Σ (∂A/∂v)²/A)^(−1/2) of Connes and Bouchy et al., checked live by least-squares velocities of noisy spectra; the semi-amplitude K of 51 Pegasi b, Proxima b, Jupiter or Earth and simulated measurements with stellar jitter.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Laser links across the solar system** · `#/lasercom`<br>
<img src="docs/screenshots/lasercom.webp" alt="A spacecraft sending a red laser beam to Earth, its footprint drawn to scale on the globe; detected photons in pulse-position slots; a link budget in decibels; data rate against distance for laser and Ka-band radio" width="70%">

**How a few watts of laser send data home from Mars**: the Gaussian gain and spread of the transmitting telescope (Klein & Degnan), the footprint at Earth against the planet's size, pointing jitter, atmosphere and the link budget step by step in decibels; photon-counting pulse-position modulation with the Poisson channel's capacity by Monte Carlo, photons drawn slot by slot; the data rate against distance next to a Ka-band radio link and the LLCD and DSOC records.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Star trackers: finding your way by the stars** · `#/startracker`<br>
<img src="docs/screenshots/startracker.webp" alt="A star tracker's 15-degree field with detected stars ringed and the brightest four joined; one star up close in its pixels with its true centre and measured centroid; centroid error against magnitude; the S-curve of a sharp and a defocused spot" width="70%">

**How a small camera tells a spacecraft where it points**: a star field drawn from the sky's star counts, the limiting magnitude for the aperture, exposure, read noise and smear while turning; one star up close in its pixels with its true centre and centre of mass; centroid errors of simulated exposures against the photon limit σ/√S, the S-curve of a sharp spot, and the pointing and roll errors of Liebe's formulas, with every star weighted by its own centroid error.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Phase angle & sun glint** · `#/glint`<br>
<img src="docs/screenshots/glint.webp" alt="An ocean planet at 60 degrees phase with the Sun's glint on its disc; a satellite's view straight down on a sea with an island and a broad sun glint; phase curves of matt, regolith, ocean spheres and the measured Moon; glint reflectance against viewing angle for several wind speeds" width="70%">

**How bright a lit world looks from different directions**: a sphere of matt cloud (Lambert), dusty regolith (Lommel–Seeliger) or ocean shaded at any phase angle; disk-integrated phase curves against their closed forms and the measured Moon (half Moon 11 times fainter than full); the Sun's glint on a sea with Cox & Munk's slope distribution and Fresnel reflectance, seen straight down from orbit and along the Sun's plane for different wind speeds.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Zoom lenses: moving groups** · `#/zoom`<br>
<img src="docs/screenshots/zoom.webp" alt="A four-group zoom lens with traced axial and oblique rays; the view through it of a log-polar test chart; the cam curves of the variator and compensator; focus error across the zoom range with the depth of focus" width="70%">

**Inside a parfocal zoom**: four thin groups (+ − + +) traced paraxially from 30 to 106 mm, with the variator moving linearly and the compensator on its cam so that the front groups stay afocal and the image never leaves the sensor; the stop in the fixed master group keeps the f-number constant while the entrance pupil grows; the view through the lens zooms into a test chart, and goes soft when the compensator is pushed off its cam (the image moves (f₄/f₃)² times as far) or locked.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Pinhole camera** · `#/pinhole`<br>
<img src="docs/screenshots/pinhole.webp" alt="A Siemens star photographed through a pinhole; the Fresnel diffraction pattern of a point at three wavelengths; blur against pinhole diameter with the best hole by three measures; the transfer function with contrast reversal" width="70%">

**A hole instead of a lens**: the exact Fresnel pattern behind a round hole (subject at any distance), from the hole's shadow (many Fresnel zones) to its Airy pattern (a fraction of one); the transfer function in closed form, which turns negative for large holes (contrast reversal); the sharpest pinhole by three measures, 1.72, 1.50 and 1.38 √(fλ), beside Rayleigh's 1.9; the f-number and sunlit exposure; and a star chart photographed through the hole at three wavelengths.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Gaussian laser beams** · `#/gaussbeam`<br>
<img src="docs/screenshots/gaussbeam.webp" alt="A laser beam from its waist to a lens and through the focus; the computed focal spot; its profile beside the Gaussian; the beam radius through the focus with computed points and the Gouy phase" width="70%">

**A laser beam and a lens**: the waist, the Rayleigh range and the far-field angle, the complex beam parameter through a thin lens (the waist lands beyond the focal plane, most of all when the lens is a Rayleigh range farther than f from the laser's waist), the Gouy phase, beam quality M² and its embedded Gaussian; the focused spot computed independently by the Fresnel integral, matching the q-parameter laws to 10⁻⁴, and the diffraction rings when the lens clips the beam.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Zone plates & Talbot images** · `#/zoneplate`<br>
<img src="docs/screenshots/zoneplate.webp" alt="A Fresnel zone plate; light along its axis with foci at f, f/3 and f/5; its focal spot beside a perfect lens; a Talbot carpet behind a grating; how well the grating re-forms along the way" width="70%">

**Images by diffraction alone**: a Fresnel zone plate, its field on the axis an exact sum over zones (N² at the focus, 1/π² of a perfect lens, 4/π² for a phase plate), foci at f/3 and f/5, a focal length that scales as 1/λ, and its focal spot; a Talbot carpet behind a grating from its diffraction orders, self-images at 2d²/λ and shifted ones halfway, and how exact propagation softens them for fine gratings.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Laser guide stars & the cone effect** · `#/lgs`<br>
<img src="docs/screenshots/lgs.webp" alt="The cylinder of starlight and the cone of laser light crossing a high turbulent layer; one realisation of the layer as the star and the laser see it and their difference; Strehl ratio against the laser's height; the error against telescope size" width="70%">

**An artificial star for adaptive optics**: the cone of laser light crosses a high layer through a footprint shrunk by 1 − h/H, and the error it leaves (piston and tilt removed) follows from a fourfold integral of the Kolmogorov structure function, checked against Noll's residuals and against random phase screens; d₀, the Strehl ratio against the laser's height (sodium at 90 km, Rayleigh at 15 km) and against telescope size, which is why extremely large telescopes use several lasers.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Haze & aerial perspective** · `#/haze`<br>
<img src="docs/screenshots/haze.webp" alt="Seven ridges from 0.4 to 70 km fading into a pale blue haze under a blue sky; contrast against distance at four wavelengths with the 2 % threshold; extinction against wavelength for molecules and haze" width="70%">

**Why distant mountains turn pale and blue**: seven ridges from 0.4 to 70 km rendered from spectra with Koschmieder's law, the molecules' Rayleigh scattering computed from the refractive index of air (5.16 × 10⁻³¹ m² at 532 nm, a clean-air visual range of 341 km) and haze with Ångström's λ^−α; the airlight follows the Sun's direction (backlit haze glows), a polarising filter darkens the molecular part, and an infrared camera at 850 nm sees much farther.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Laser speckle & coherent imaging** · `#/speckle`<br>
<img src="docs/screenshots/speckle.webp" alt="A printed target on rough paper seen in green laser light, hidden by speckle, next to the same target in incoherent light; a histogram of speckle brightness on the exponential law; a cut across the bars; coherent and incoherent transfer functions" width="70%">

**Why a laser spot glitters**: a printed target or an edge on a rough surface imaged through a round lens by Fourier optics, in laser light and in incoherent light; speckle grains of 1.22 λN with exponential statistics, lowered to 1/√M by a rotating diffuser, two polarisations, an extended source (Abbe's method) or camera pixels larger than a grain; the coherent edge's 18 % overshoot and the coherent and incoherent transfer functions.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Light-field camera: focus after the shot** · `#/lightfield`<br>
<img src="docs/screenshots/lightfield.webp" alt="A photograph made from a light field, refocused on a star target, with an inset of the raw sensor showing the main lens's aperture under each microlens; an epipolar-plane image with slanted lines; blur against distance for an ordinary photo and the light field" width="70%">

**Refocus, stop down and move the viewpoint after the shot**: a scene of cards at four depths is recorded through a main lens and a microlens array as a 4-D light field (one ray per sensor pixel, on all cores), then photographs are made from it by shifting and adding the sub-aperture views (Ng et al. 2005); click the picture to refocus there. The raw sensor shows the aperture under each microlens, the epipolar-plane image shows depth as slope, and the blur chart shows the trade: N² fewer pixels for an N-times deeper refocusing range.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Thermal focus shift & athermal design** · `#/thermal`<br>
<img src="docs/screenshots/thermal.webp" alt="Cross-section of a lens in its barrel coloured by temperature with the focus moved off the sensor; a sharp and a defocused star with a cut through both; focus error against temperature with the depth of focus; the athermal chart of glasses" width="70%">

**Why a lens goes soft on a hot day, and a telescope in space**: an achromat in its barrel or a Hubble-like Cassegrain on its truss, from −40 to +60 °C; glass index against temperature from SCHOTT's six-constant formula (checked against TIE-19's table for 14 glasses), the air's index so the lens can be taken into vacuum, expanding radii, barrels and trusses; the star it images (Fourier optics), focus error against temperature with the depth of focus, the athermal chart with the barrel's −α, and how many kelvin each truss material tolerates when the secondary's movement is multiplied by m² + 1.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Microlensing: finding planets with gravity** · `#/microlensing`<br>
<img src="docs/screenshots/microlensing.webp" alt="The source plane as a magnification map with the source's path and a zoom on a diamond-shaped planetary caustic; the images of the source around the Einstein ring with a true-size inset of the brightest arc; a light curve with a short spike on a smooth Paczyński curve" width="70%">

**A star and its planet in front of a bulge star**: the caustic map of the source plane, with a zoom where the source crosses the planet's caustic at its true size; the images a perfect telescope would see around the Einstein ring; a season of Roman-like photometry every 15 minutes, and the planet's signal against the star alone with its Δχ² and detection (threshold 160). Exact binary-lens images from Witt & Mao's quintic, finite limb-darkened sources by Gould's hexadecapole and by contour integration near caustics, computed on all cores.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Airglow & zodiacal light: the darkest sky** · `#/nightsky`<br>
<img src="docs/screenshots/nightsky.webp" alt="The whole night sky in two fisheye views, a greenish long exposure with the zodiacal cone in the west and a false-colour brightness map; zodiacal light against longitude from the Sun; sky brightness from horizon to zenith" width="70%">

**Why the night sky is never black**: the whole sky from a dark site as a long exposure and as a map in mag/arcsec², with the ecliptic drawn in; airglow from a layer 90 km up through the van Rhijn factor and the solar cycle, zodiacal light from Leinert et al.'s measured table with the zodiacal cone and the gegenschein, both dimmed by extinction; the zenith comes out at 21.9 mag/arcsec², and the page reports how many magnitudes of faint stars a brighter patch of sky costs.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Filters & HDR** · `#/hdr`<br>
<img src="docs/screenshots/hdr.webp" alt="Sunset as shot, merged HDR, exposure fusion and SNR curves" width="70%">

A 20-stop sunset through a photon-transfer camera model (full well, shot and read noise, ADC). **Graduated ND filters** with hard or soft edges, and **exposure bracketing**. Frames are merged into radiance with **inverse-variance weights** and tone-mapped (Reinhard), or blended by **exposure fusion** (Mertens, Laplacian pyramids), all in the worker. SNR curves show exactly where each frame contributes and how far bracketing extends the dynamic range.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Camera shake & stabilisation** · `#/shake`<br>
<img src="docs/screenshots/shake.webp" alt="Blurred Siemens star from one hand-held exposure, the image-point path, and sharpness probability against shutter speed" width="70%">

Hand-held motion is simulated as drift plus physiological tremor. Each exposure's blur path is its PSF, shown on a Siemens star. A Monte-Carlo **probability of a sharp frame** vs shutter speed shows the **1/f rule** emerging. A **type-2 stabiliser servo** follows the gyro: its residual falls as (f/f<sub>c</sub>)², and the gyro's **angle random walk** limits the gain to the familiar 4–8 stops.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Film & grain** · `#/film`<br>
<img src="docs/screenshots/film.webp" alt="Simulated developed emulsion step wedge, characteristic curve and granularity vs film speed" width="70%">

Film as a **Boolean model** of randomly placed silver-halide grains with a log-normal size distribution, each developable after a few absorbed photons. The **H&D curve** (toe, γ, shoulder) emerges from it, along with Nutting's law, grain that grows with speed, **Selwyn granularity** computed exactly from the overlap integral, film's few-per-cent **DQE**, and Schwarzschild **reciprocity failure**. **Photon by photon**: single grains catching photons, two hits to develop, the counted share beside the model.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Halation & diffusion filters** · `#/halation`<br>
<img src="docs/screenshots/halation.webp" alt="Street lamps on film with red-orange halation rings; the light returning from the film base against distance; Fresnel reflection at the back of the base with the critical angle" width="70%">

**Halation** from light reflected at the back of the film base: Lambertian light in the base is totally reflected beyond θc = arcsin(1/n) and returns at r = 2t tan θ, a ring at 2t tan θc (0.19 mm for a 125 µm base), caught mostly by the red layer, with and without an anti-halation backing; and a **diffusion filter**'s haze. A night street in linear light convolved with both by FFT.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Infrared & ultraviolet photography** · `#/irphoto`<br>
<img src="docs/screenshots/irphoto.webp" alt="A landscape through a 720 nm infrared filter with white foliage and black water; reflectance, sky, silicon and filter spectra; the focus of an achromat against wavelength" width="70%">

What a camera sees **beyond the visible**: a landscape through a hot mirror, 590, 720 or 850 nm long-pass filters, full spectrum or an ultraviolet-pass filter, computed from spectra (sunlight, a λ⁻⁴ sky, representative reflectances with the leaf's red edge, silicon, Bayer dyes that turn transparent in the near infrared). Foliage turns white (the Wood effect), the sky and water dark, a flower shows its ultraviolet bullseye, and a thin N-BK7/F2 achromat focuses the infrared behind the visible: the red mark on old focus scales.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**In-camera lens corrections** · `#/corrections`<br>
<img src="docs/screenshots/corrections.webp" alt="A test chart recorded with barrel distortion and dark corners beside the camera's corrected version; the top-left star zoomed before and after; the cost in sampling and signal-to-noise from the centre to the corner" width="70%">

What a camera's **software corrections** cost: a test chart recorded through a lens with Brown radial distortion, cos⁴ and mechanical vignetting and lateral colour (photon and read noise), then straightened, brightened and realigned by bilinear resampling. Barrel correction stretches the corners (dr_d/dr_u radially, r_d/r_u tangentially) and crops the field; brightening keeps the corner's signal-to-noise ratio at √V of the centre's.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Virtual production** · `#/vp`<br>
<img src="docs/screenshots/vp.webp" alt="Camera view of an LED wall behind an actor and the grid contrast against camera distance" width="70%">

**LED-wall moiré**: the wall's pixel grid imaged at ν = 1/(mp), filtered by the defocus disk, the lens's diffraction MTF, the photosite aperture and an optional OLPF, then aliased by the sensor, with a safe distance and a rendered camera view. **PWM refresh banding**: the exact band amplitude of a rolling shutter vs shutter angle and genlock phase.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Lighting: hard and soft light** · `#/lighting`<br>
<img src="docs/screenshots/lighting.webp" alt="Lighting: a glossy sphere lit by a softbox casting a soft shadow on a wall, with a top view of umbra and penumbra and the inverse-square falloff">

A round area light, from a bare flash to a window, rendered with shadow rays: shadow softness from the light's size (penumbra S b/d), inverse-square falloff to the background, catchlights and flash exposure from the guide number.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Underwater photography** · `#/underwater`<br>
<img src="docs/screenshots/underwater.webp" alt="Underwater lab: colour chart at the surface, at depth and with a strobe; transmission spectrum; strobe and field geometry">

Water swallows red light on the way down and across: colour with depth and distance, white balance and strobes, flat and dome ports, and where strobe light enters the view.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Autofocus** · `#/autofocus`<br>
<img src="docs/screenshots/autofocus.webp" alt="Autofocus lab: the shifted half-pupil images of a split-pixel sensor and the steps of a contrast-detection search">

Phase detection with split pixels against contrast detection: why one look tells which way and how far to focus, while the other has to search.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Computational photography** · `#/computational`<br>
<img src="docs/screenshots/computational.webp" alt="Night mode, burst super-resolution and portrait-mode blur compared with real optics">

Night mode from a burst of short frames, detail beyond the pixel grid from hand shake, and portrait blur computed from a coarse depth map against real optics.

</td>
</tr>
</table>

### Astronomy & space

<table>
<tr>
<td width="50%" valign="top">

**Atmospheric seeing & AO** · `#/seeing`<br>
<img src="docs/screenshots/seeing.webp" alt="Phase screen, AO residual, speckle and long-exposure PSFs">

von Kármán phase screens built by FFT with **Lane subharmonics**, under Taylor frozen flow. Short-exposure speckle and long-exposure PSFs are shown with no correction, tip-tilt only, or a **deformable mirror** with servo lag, together with the full error budget. A **3-D view** shows the band of the phase screen the wind carries across the telescope as a relief, the pupil on it, and above it the wavefront left after correction at the same height scale. **Your camera through turbulence**: the live camera feed is treated as the view through a long lens across shimmering air. Every point moves with the wavefront tilt averaged over the aperture (G-tilt maps from a von Kármán spectrum, carried by the wind) and is blurred by Fried's short-exposure MTF.

</td>
<td width="50%" valign="top">

**Space telescopes** · `#/telescope`<br>
<img src="docs/screenshots/telescope.webp" alt="Lyot coronagraph revealing an exoplanet">

Resolution and Nyquist sampling for eight real cameras, Planck thermal emission, and collecting area. A **Lyot coronagraph** (pupil → mask → Lyot stop) images an exoplanet against a wavefront-error speckle floor. A **3-D view** lays the coronagraph out along the beam as a 4f relay, with the computed field on each plane: the pupil, the star's image under the occulting mask, the Lyot plane's bright ring at the pupil edge inside the stop, and the final image, with the starlight stopping at the mask and the planet's light reaching its image.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Imaging a black hole** · `#/blackhole`<br>
<img src="docs/screenshots/blackhole.webp" alt="Thin accretion disk around a black hole with its lensed far side and photon ring, the same image at EHT resolution, and light paths in 3-D" width="70%">

**Exact light paths around a Schwarzschild black hole**: the photon orbit equation is integrated (RK4) for 1100 impact parameters, and every pixel reads where its ray crosses a thin Page–Thorne disk (direct image, lensed far side, photon ring) with g⁴ redshift and Doppler beaming (Luminet 1979). Scaled to M87* or Sgr A* and blurred to the Event Horizon Telescope's beam, with the shadow's edge at 3√3 GM/c², a cut through both images, and light paths that fall in, loop or escape in 3-D.

</td>
</tr>
<tr>
<td valign="top">

**Gravitational lensing** · `#/lensing`<br>
<img src="docs/screenshots/lensing.webp" alt="Einstein ring arcs from an SIE lens, with critical curves and caustics">

Inverse ray-shooting through point-mass, SIS and **SIE + shear** lenses. Critical curves are found by marching squares and mapped to caustics. Flat ΛCDM distances give the Einstein radius, enclosed mass and velocity dispersion. Drag the source galaxy across the caustics. A **3-D view** shows the light path of every image, solved from the lens equation, from the source past the lens galaxy to the telescope, with the planes at their comoving distances and the Einstein ring as a double cone.

</td>
<td valign="top">

**Wavefront sensing & AO loop** · `#/wfs`<br>
<img src="docs/screenshots/wfs.webp" alt="Shack–Hartmann spots, corrected PSF, turbulence, mirror and residual maps, AO error versus time">

A **diffraction model of the Shack–Hartmann sensor**: one FFT spot per lenslet, photon and read noise, thresholded centroids and an interaction matrix calibrated through the sensor. A **least-squares Zernike reconstructor** drives a modal deformable mirror with an **integrator** against frozen-flow turbulence on an 8 m telescope. Plots show the residual against an analytic **error budget** (Noll fitting, Greenwood temporal, propagated noise), the modal rejection and short- and long-exposure PSFs. It runs in the compute worker. A **pyramid sensor** section (FFT through a four-faced pyramid, with circular modulation) shows the four pupil images, the slope maps and the response curve against the geometric arcsine law.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Spectroscopy** · `#/spectro`<br>
<img src="docs/screenshots/spectro.webp" alt="Solar spectrum on a detector with Fraunhofer lines, zoom on the sodium D doublet and blaze efficiency curves" width="70%">

**Prisms and gratings** side by side: the grating equation in a Littrow mount, **blaze** efficiency per order, the **resolving power** R = mN or R = b|dn/dλ|, and overlapping orders on the detector, with or without an order-sorting filter. Spectra of the **Sun** (Fraunhofer lines and telluric bands) and of Hg, Ne, H and Na lamps are convolved with the diffraction-limited instrument profile, and a zoom shows when the sodium D or mercury yellow doublets are resolved. An **astronomical échelle spectrograph** section renders the **échellogram** of the Sun (an R2 or R4 échelle cross-dispersed by a prism on a 4k × 4k detector). It computes the **slit-limited resolving power** 2 tan θ<sub>B</sub> D<sub>col</sub>/(φ D<sub>tel</sub>) and the slit losses for a seeing disk.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Integral-field spectroscopy** · `#/ifu`<br>
<img src="docs/screenshots/ifu.webp" alt="Detector frame of side-by-side slice spectra with tilted Hα lines, the galaxy with its slices, and rebuilt maps of Hα flux, velocity and dispersion" width="70%">

An **image slicer** cuts an 8″ field into 8, 16 or 32 strips and lays them end to end along one slit. A rotating disk galaxy (arctangent rotation curve, Hα, [N II] and [S II] in air wavelengths, star-forming knots, stellar continuum) is built as a **data cube**, blurred by **seeing wavelength by wavelength**, sliced and dispersed onto a detector with **Poisson and read noise** (8 m telescope, dark-sky continuum). The **slice is the slit**: R falls as slices widen, and light off a slice's centre lands at another wavelength (the **slit effect**). The cube is rebuilt from the frame and Hα measured by moments in every spaxel, with the instrumental width **calibrated like an arc line**: maps of flux, velocity and dispersion, and the spectrum of any spaxel. Shows beam smearing, the detector budget N_spaxels × N_λ ≤ N_pix, and Hα blending with [N II] at low R.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Interferometry & aperture synthesis** · `#/interferometry`<br>
<img src="docs/screenshots/interferometry.webp" alt="Fringes of a stellar disk and the visibility curve against baseline" width="70%">

**Michelson's stellar interferometer**: fringes of a disk star summed point by point reproduce the van Cittert–Zernike visibility |2J₁(x)/x|, including **Betelgeuse's 47 mas** from the 3.07 m null of 1920. **Earth-rotation synthesis** with VLA-like, VLTI and **EHT** layouts (elevation-limited stations) produces u-v coverage, the dirty beam, the dirty image and **Högbom CLEAN** of a black-hole ring, a binary or a jet, computed in the worker. A **3-D view** shows the Earth turning under the source, the stations that can see it, and each baseline, projected as the source sees it, tracing its track in the u-v plane.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Detector physics in space** · `#/detectors`<br>
<img src="docs/screenshots/detectors.webp" alt="Up-the-ramp reads with a cosmic-ray jump and the CDS, least-squares and jump-aware fits; slope noise vs number of reads" width="70%">

**Up-the-ramp sampling** of infrared arrays: CDS vs least-squares slopes with the exact correlated-noise variance, and **cosmic-ray jump detection**. Also **inter-pixel capacitance** (charge conserved, variance hidden, gain biased), **charge-transfer inefficiency** trails in a radiation-damaged CCD, and **persistence**. **Photon by photon**: single photoelectrons arrive at random times and build the ramp step by step while the reads sample it; below about 0.5 e⁻ of read noise every electron shows as a step (photon counting).

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Electron-multiplying CCDs** · `#/emccd`<br>
<img src="docs/screenshots/emccd.webp" alt="A faint galaxy as a noise-free scene and as stacks of 20 frames from an ordinary CCD, an EMCCD in linear mode and an EMCCD photon counting, with charts of signal-to-noise ratio against light level and of the amplifier's output distribution" width="70%">

**Single photons above the read noise**: a gain register multiplies each electron hundreds of times, so 10 e⁻ of read noise becomes 0.03 e⁻, at the price of an excess-noise factor F² → 2 (Robbins & Hadwen), which the page checks against the exact moments of the multiplication cascade. Frames are simulated photon by photon (Poisson light, Erlang outputs, read noise) for an ordinary CCD, the linear EMCCD and photon counting, whose signal-to-noise ratio follows from the probability of a count (error propagation over many frames), including coincidences and clock-induced charge. The page also shows when an ordinary CCD taking one long exposure wins instead.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Exposure metering & sunny 16** · `#/metering`<br>
<img src="docs/screenshots/metering.webp" alt="A snow scene exposed by an averaging meter so that the snow comes out grey, with a histogram of scene brightness against the exposure and bars showing how far each metering mode is from the incident reading" width="70%">

**Why a light meter turns snow grey**: a reflected-light meter sets N²/t = LS/K and so renders whatever it sees as a medium grey; an incident meter sets N²/t = ES/C from the light falling on the subject. They agree on a matte grey of reflectance πK/C (15.7 % for K = 12.5, C = 250). On illustrative scenes an averaging meter underexposes snow by about two stops and overexposes a black cat, and a backlit face needs a spot reading. Sunny 16 (f/16 at 1/ISO) is the incident reading under 256C = 64,000 lx, about two thirds of a stop less exposure than Kodak's daylight table for bright sun (f/11 at 1/125 s at ISO 100).

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Frame-rate conversion & 3:2 pulldown** · `#/pulldown`<br>
<img src="docs/screenshots/pulldown.webp" alt="A panning fence and sign as seen by an eye following the motion with 24p on a 60 Hz screen, the 3:2 cadence of frames on the refreshes, the retinal profile of a fence post for five display modes, and the uneven sawtooth of picture position against the eye" width="70%">

**Why panning shots judder on a 60 Hz screen**: 24 frames per second become 3, 2, 3, 2 refreshes. An eye following the pan sees each held frame slide across the retina by v/R per refresh, and the unequal holds make the position error an uneven sawtooth. The page computes the retinal image of the moving scene for 3:2, 5:5 on 120 Hz, the projector's double flash (two images v/48 apart), PAL's 2:2 (a 4.17 % speed-up, +0.71 semitone) and native 60p, with the telecine fields of interlaced video and the NTSC rates 24000/1001 and 60000/1001.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Pointing jitter** · `#/jitter`<br>
<img src="docs/screenshots/jitter.webp" alt="A star's diffraction pattern without and with pointing jitter on a log scale and a close double star, with charts of the Strehl ratio against jitter and of encircled energy" width="70%">

**How a telescope's wobble blurs its stars**: the long-exposure image is the PSF convolved with the pointing positions, here random Gaussian jitter, a vibration (arcsine distribution) and a drift, computed by FFT. The Strehl ratio agrees with an independent radial integral to 10⁻³, and with the rule 1/(1 + π²σ²/2) (σ in λ/D) to 0.5 % up to 0.2 λ/D. JWST's measured jitter of about 1 mas per axis (Rigby et al. 2023) costs 0.1 % of the peak at 2 µm; Hubble's 8 mas rms in reduced-gyro mode costs about 14 % at 550 nm if it is per axis, 7 % if radial.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Blooming & smear** · `#/bloom`<br>
<img src="docs/screenshots/bloom.webp" alt="A star field recorded by a frame-transfer CCD with a bloomed vertical spike and a smear stripe through the brightest star, with charts of the charge down that column for four sensor types and of the bloom length against exposure" width="70%">

**What a CCD does with too much light**: charge above the full well spills along the column (conserved, so the spike is Q/Q_FW pixels long and grows with exposure); light arriving during a frame transfer of t_tr adds (t_tr/N)·Σ to every pixel of the column, t_tr/t_exp of its average signal. An anti-blooming drain clips instead; an interline CCD smears only through leakage; CMOS has neither.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Back-side illumination** · `#/bsi`<br>
<img src="docs/screenshots/bsi.webp" alt="Two back-illuminated pixels in cross-section with 850 nm light absorbed in standing-wave bands through the thin silicon, a flat field showing interference rings from the chip's thickness variations, and charts of quantum efficiency against wavelength for three sensors and of where the light lands against its angle" width="70%">

**Front- against back-illuminated pixels**, with Green's (2008) silicon constants: a coherent transfer matrix of absorbing layers gives the surface reflection (with or without a quarter-wave coating), the light lost in a dead layer at the back surface, the absorbed fraction and its depth profile; thin silicon fringes in the near infrared (Δλ = λ²/2nd), drawn as rings on a flat field, and a wide band averages them to the incoherent sum. A geometric microlens model shows a front-illuminated pixel losing its light to the metal at a slant while a back-illuminated one keeps it, then spills into its neighbour.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Polarisation aberrations** · `#/polab`<br>
<img src="docs/screenshots/polab.webp" alt="The image of a star through a fast singlet, the Maltese cross of light leaking through its pupil between crossed polarisers, the four-lobed cross-polarised ghost image and its retardance map, with charts of the crossed light against f-number and of retardance and diattenuation across the pupil" width="70%">

**The Jones pupil, ray by ray**: an uncoated or coated f/1.5–f/8 singlet on axis (diag(τp, τs) turned to each pupil azimuth: a Maltese cross between crossed polarisers, leak ∝ 1/N⁴) and a bare aluminium, silver or gold fold mirror in a converging beam (each ray's own angle and plane of incidence, referred to a perfect conductor), optionally with the focusing cone's own turn of the field. Fourier transforms give the x image and its cross-polarised ghost; the fold separates the x and y images, reproducing Breckinridge et al. (2015).

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Floating elements** · `#/floating`<br>
<img src="docs/screenshots/floating.webp" alt="The Double-Gauss lens drawn twice at 1:5 magnification with ray fans from three field points, focused by moving the whole lens and with its rear doublet floated, beside their spot diagrams, with charts of the rms blur against magnification and of the tangential and sagittal focus across the field" width="70%">

**Why close-ups go soft, and how a floating group fixes it**: the ray tracer's Double-Gauss f/3 traced exactly from a finite object, focused by moving it as a whole (rms blur 7 µm at infinity, 45 µm at 1 : 5, 82 µm at 1 : 2.5) or with its rear cemented doublet moved towards the stop along a cam solved for this project (10 µm at 1 : 5, 16 µm at 1 : 2.5), the travel kept clear of the diaphragm; spot diagrams, the tangential and sagittal field curves, and a slider for the floating group's travel.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Atmospheric dispersion & ADC** · `#/adc`<br>
<img src="docs/screenshots/adc.webp" alt="A star smeared into a vertical spectrum by atmospheric dispersion and corrected by an ADC" width="70%">

**Edlén's refractive index of air** at real site pressures and temperatures, **refraction and dispersion** vs zenith angle, and a white star rendered as the short vertical spectrum the atmosphere makes of it. A two-doublet **atmospheric dispersion corrector** (choice of glass pairs) is rotated to cancel the dispersion, leaving only its secondary spectrum.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Lucky imaging** · `#/lucky`<br>
<img src="docs/screenshots/lucky.webp" alt="Best and worst short exposures, long exposure, shift-and-add and lucky selection, Strehl histogram and Fried probability" width="70%">

Short exposures through frozen-flow Kolmogorov turbulence are ranked by Strehl, re-centred and added. The page compares the long exposure, shift-and-add of all frames and **lucky selection**, and checks the simulated probability of a lucky frame against **Fried's 5.6·exp(−0.1557 (D/r₀)²)**.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Astrophotography stacking** · `#/stacking`<br>
<img src="docs/screenshots/stacking.webp" alt="A faint galaxy in one sub-exposure and in the stack, with SNR curves vs sub length and total time">

The **CCD equation for stacks**: a faint galaxy behind a sky set by the **Bortle class**, with dark current and read noise. The page compares one sub-exposure with the full stack and shows SNR vs sub length (the **sky-limited sub** t = 10σ²/F<sub>sky</sub>) and vs total time (**√T**), with the 2.5× time penalty per magnitude of brighter sky. **Sub by sub**: Poisson photons and read noise, one sub-exposure per frame, the running stack's measured SNR beside the √N prediction.

</td>
<td width="50%" valign="top">

**Starshade** · `#/starshade`<br>
<img src="docs/screenshots/starshade.webp" alt="A petalled starshade with one petal turned, its log-intensity shadow, the exact shadow over the telescope and the leaked starlight beside the turned petal in the telescope's image">

**Fresnel diffraction behind an occulter** tens of thousands of kilometres in front of the telescope. A round screen has a **Poisson–Arago spot** as bright as the unobstructed star; **Cash's hypergaussian petals** cancel it to below 10⁻¹⁰. Shadow profiles, an aperture-averaged suppression spectrum, the Fresnel number and the inner working angle. **Real petals**: the exact two-dimensional shadow of the binary outline (Fresnel edge integral), with petal errors (a turned petal, wider edges, a petal slid along its axis, a **random ripple along every edge** with a power-law spectrum, or the **edge segments of a real full-scale petal**, as budgeted and as built by Kasdin et al. 2012), the shadow over the telescope and the telescope's image of the leaked starlight, which appears beside the faulty petal. For the ripple, first-order perturbation theory charts the leak from each ripple period: it peaks where the period matches the Fresnel zones on the outer petals, λz/(a+b); for the segments it charts the share of their offsets and tilts and of each wave along them. An **optimised profile** found by linear programming (a dense simplex solver in the page) for a shade of chosen size keeps the leak near 10⁻¹¹ across 400–1000 nm with a 20 % smaller tip radius, checked independently with the radial integral; a switch gives the real-petal panels (exact shadow, errors, image) and the 3-D view the optimised profile. **Sunlight glinting off the edges**: the exact field of a rounded edge of any radius, from a knife edge that only diffracts to a curved mirror, for edges facing the Sun and facing away from it; the spots, their Airy-blurred image and their brightness relative to a Sun-like star. A **3-D view** shows the telescope and the starshade at their true separation (across the line of sight enlarged by a stated factor), the starlight passing beside it, the line of sight to a planet at the inner working angle, and the computed shadow on the telescope's plane with the pupil in it.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Nulling interferometry** · `#/nulling`<br>
<img src="docs/screenshots/nulling.webp" alt="The transmission map of a Bracewell nulling interferometer on the sky, dark on the star and bright fringes crossing a planet's orbit, with controls for the array, the wavelength, the errors and the star and planet" width="70%">

**Cancelling a star to see its planet**: transmission maps of a Bracewell pair (sin²), a line of four with binomial weights (sin⁶) and the phase-chopped X-array (an antisymmetric map); starlight leaking from the star's disc, exact for the pair and with slopes θ² and θ⁶; the instrument's own leak from random pistons and amplitudes, (δφ² + δa²)/4; a delay line that nulls only at its design wavelength; and an Earth's thermal contrast, about 10⁻⁷ at 10 µm, against the light that leaks.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Satellite trails & stacking** · `#/trails`<br>
<img src="docs/screenshots/trails.webp" alt="One frame with a satellite trail, the mean of all frames with ghosts of every trail, the median and the sigma-clipped mean without them; what a trail leaves in a mean stack against the number of frames" width="70%">

**Satellite trails** across a deep-sky stack (a trail deposits F·p/ω per pixel: flux × dwell time) and three ways of **combining frames**: the mean keeps 1/N of every trail, which sinks below the noise only once N > (e_trail/σ)²; the median removes them at √(π/2) times the noise; κσ-clipping around the median (σ from the median absolute deviation) removes them almost for free.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Field-dependent PSF** · `#/fieldpsf`<br>
<img src="docs/screenshots/fieldpsf.webp" alt="A 5 by 5 mosaic of PSFs across the field of a Ritchey–Chrétien telescope, a map of RMS wavefront error with astigmatic nodes, and RMS vs field for three designs" width="70%">

**Seidel sums traced mirror by mirror** for Cassegrain, **Ritchey–Chrétien** and Dall–Kirkham telescopes, with FFT PSFs on a 5 × 5 grid across the field. A decentred or tilted secondary shows **nodal aberration theory** at work: field-constant coma and binodal astigmatism. The despace and conic-error sliders reproduce **Hubble's 1990 spherical aberration** (K₁ = −1.0139). Below, **real rays** traced through Hubble's mirrors, a **three-mirror anastigmat** with JWST's first-order layout or **JWST's own published prescription** give a **full-field display**: Zernike astigmatism and coma at 11 × 11 field points, the traced zeros of the astigmatism beside the nodes of the theory, and the Zernike terms against field angle, where the anastigmat's fifth-order coma and astigmatism grow as H³ and H⁴. JWST is traced over the field its instruments use, 8.2′ off the axis, with the central obstruction left out of the fit, and **PSFs are computed from the traced wavefronts** on each telescope's real pupil (JWST's 18 segments and struts).

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Narrowband filters on fast optics** · `#/filters`<br>
<img src="docs/screenshots/filters.webp" alt="An Hα filter's passband in parallel light and in an f/2 beam, and line transmission against focal ratio for four filter widths">

Interference filters pass bluer light at an angle: why a 3 nm hydrogen-alpha filter loses most of its own line at f/2, and how a pre-shifted filter wins it back.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Exoplanet transits** · `#/transits`<br>
<img src="docs/screenshots/transits.webp" alt="Transit of HD 209458 b: a limb-darkened star with the planet's path and the light curve with simulated TESS measurements">

The dip in starlight as a planet crosses its star: depth (R_p/R★)², limb darkening, duration from Kepler's law, transit probability, and the signal-to-noise ratio a backyard telescope, TESS, Kepler or JWST would reach, from exposure-averaged measurements with photon noise and a correlated floor that does not average away within a transit. Settings that describe no possible system (an orbit inside the star) are reported as such. A **3-D view** at true scale shows the star, the tilted orbit, the cylinder of sight lines through the star towards the telescope, the transit chord and the impact parameter.

</td>
</tr>
<tr>
<td valign="top" colspan="2">

**Earth observation from orbit** · `#/earthobs`<br>
<img src="docs/screenshots/earthobs.webp" alt="A city block at 10 cm resolution and as recorded from orbit by a very-high-resolution satellite, with the system MTF">

Ground sample distance, push-broom scanning at 7 km/s, time-delay integration, diffraction against pixel size (Q) and the system MTF, with a city block rendered as a CubeSat, a mapping satellite or a very-high-resolution satellite records it. A **3-D view** at true scale shows the orbit over the curved Earth, the fan of view down to the swath, the detector line's footprint and the strip imaged in the last minute.

</td>
</tr>
</table>

### Reference pages

<table>
<tr>
<td width="50%" valign="top">

**Physical foundations** · `#/foundations`<br>
<img src="docs/screenshots/foundations.webp" alt="Hierarchy of optical models">

From Maxwell to Fourier optics: the electromagnetic → scalar → geometric hierarchy, aberration theory, the PSF/OTF formalism, radiometry and the camera equation.

</td>
<td width="50%" valign="top">

**Catalogue of phenomena** · `#/catalogue`<br>
<img src="docs/screenshots/catalogue.webp" alt="Overview of the 13 catalogue groups with counts of simulated phenomena">

**258 phenomena in 13 groups**, browsed by group from a navigator or searched across all groups, with domain and "only simulated" filters. Each entry opens, from simple to exact, to a **worked example with real numbers**, a fuller explanation and its governing equation, a link to its laboratory and related entries. Every group, entry and search has its own link (`#/catalogue?g=…&e=…`). Under each equation a **legend** says what every symbol stands for. Every entry lists **references**: those of the laboratory that simulates it. **Print or save as PDF** prints a group with every entry opened, in dark type on white with the page's chrome left out (the browser's own print dialogue; Ctrl+P does the same). Entries also cite their **primary sources**, with links to the paper, patent or scanned book; where no original was found, a later study or handbook stands in.

<img src="docs/screenshots/catalogue-entry.webp" alt="An opened catalogue entry: the Airy disk with example, explanation, equation and related entries">

</td>
</tr>
</table>

<details>
<summary><b>The 13 catalogue groups</b></summary>

| # | Group | Examples |
|---|---|---|
| 1 | Geometrical image formation (24) | thin-lens imaging, pupils, étendue, depth of field, projections, Scheimpflug, telecentricity, Fermat, Lagrange invariant, pinhole camera |
| 2 | Monochromatic aberrations (18) | Seidel sums, Zernike polynomials, Petzval curvature, sine condition, Coddington equations, stop shift, Strehl, aspheres |
| 3 | Chromatic effects (12) | Sellmeier, Abbe number, LoCA/LaCA, secondary spectrum, partial dispersion, the eye's chromatic aberration |
| 4 | Diffraction and wave optics (25) | Airy disk, encircled energy, spikes, segmented PSF, OTF, Poisson spot, interferometry, Gaussian beams, zone plates, Talbot effect |
| 5 | Radiometry and illumination (16) | camera equation, EV, T-stops, cos⁴, flat fields, photometric units, metering, blackbodies, magnitudes |
| 6 | Stray light (11) | Fresnel reflection, ghosts, coatings, veiling glare, sensor red-dot flare, TIS, total internal reflection, hoods |
| 7 | Polarisation (10) | Brewster, Malus, Fresnel equations, Stokes and Mueller, waveplates, circular polarisers, birefringence |
| 8 | Sensors, sampling and noise (26) | Nyquist, moiré, Bayer, OLPF, shot/read/dark noise, photon transfer, DQE, dual gain, EMCCD, TDI, drizzle |
| 9 | Time and motion (11) | motion blur, shutter angle, rolling shutter, flicker, wagon wheel, 3:2 pulldown, star trails, jitter |
| 10 | Atmosphere and environment (19) | seeing, Fried parameter, scintillation, AO, laser guide stars, Rayleigh and Mie scattering, green flash |
| 11 | Space telescopes and astronomy (27) | phasing, coronagraphy, starshades, exoplanet contrast, nulling, échelle spectrographs, detectors, lensing |
| 12 | Lens design and manufacturing (11) | retrofocus, Double-Gauss symmetry, ED glass, floating elements, anamorphics, optimisation, field flatteners |
| 13 | Rendering and perception (18) | bokeh, micro-contrast, CoC viewing standard, tone mapping, contrast sensitivity, metamerism, ΔE₀₀, Purkinje shift |

</details>

---

## 🧪 Physical models

Every simulation descends from one of four nested models of light. Each arrow below is a limiting approximation, and each lab states which level it uses.

```mermaid
flowchart LR
    Q["<b>Quantum optics</b><br/><sub>photons · Poisson statistics</sub>"]
    E["<b>Electromagnetic</b><br/><sub>Maxwell · Fresnel · thin films</sub>"]
    S["<b>Scalar waves</b><br/><sub>Helmholtz · Fraunhofer · PSF/OTF</sub>"]
    G["<b>Geometrical</b><br/><sub>eikonal · rays · aberrations</sub>"]
    Q -- "mean field" --> E -- "features ≫ λ" --> S -- "λ → 0" --> G
    Q -.-> N1["Noise & exposure"]
    E -.-> N2["Flare & coatings"]
    S -.-> N3["PSF · Zernike · MTF · Seeing · Coronagraph"]
    G -.-> N4["Ray tracer · DoF · Projection · Tilt-shift · Lensing"]
    style Q fill:#221a2e,stroke:#c18cff,color:#fff
    style E fill:#1a1f30,stroke:#8fa6ff,color:#fff
    style S fill:#14222a,stroke:#6ad7ff,color:#fff
    style G fill:#2a2216,stroke:#ffd27a,color:#fff
```

| Model | Implementation | Used by |
|---|---|---|
| Glass dispersion | Three-term Sellmeier with Schott catalogue coefficients (12 glasses) and Malitson (1965) for fused silica and CaF₂ | ray tracer, chromatic, flare |
| Exact ray tracing | 3-D vector Snell refraction through spherical and even-aspheric surfaces (conic + polynomial, Newton intersection), clear-aperture vignetting, Newton ray aiming at the stop |
| Traced relative illumination | RI = A⊥(θ)/A⊥(0) · f² sin θ/(h dh/dθ) from energy conservation; A⊥ from the bundle outline (bisection along 64 directions from the chief ray, star-shaped bundle assumed); chief-ray image height on the paraxial image plane; 587.6 nm; no Fresnel losses or aberration blur | ray tracer |
| First-order optics | y–nu paraxial matrices: EFL, BFD, entrance and exit pupils, Petzval sum | ray tracer, flare |
| Third-order aberrations | Seidel sums S_I–S_V, C_I, C_II per surface (Welford), including aspheric terms; validated against exact rays | ray tracer |
| Wavefront | OPD against the exit-pupil reference sphere, sampled on a 41 × 41 pupil grid onto a 256² FFT (81 × 81 onto 512² once the controls rest, where the machine allows) | ray tracer |
| Diffraction | Fraunhofer integral by radix-2 2-D FFT of a 4 × 4-supersampled pupil, zero-padded (Q = 4); one FFT per wavelength when aberrated | PSF, Zernike, MTF, seeing, telescope |
| Colour | CIE 1931 2° colour-matching functions (tabulated CIE data, 5 nm, interpolated) → linear sRGB → sRGB transfer curve | all spectral renders |
| Spectroscopy | Grating equation, scalar blaze envelope, R = mN; prism R = b\|dn/dλ\| from Sellmeier; sinc² instrument profile convolved with line lists | spectro |
| Integral-field spectroscopy | Disk galaxy cube on a 0.125″ grid (arctangent rotation, Hα/[N II]/[S II] integrated exactly over 256 spectral pixels), Gaussian seeing per wavelength, slicer with slit-limited R = R₀·0.25″/w and slit-effect shift (δ/w)·λ/R by exact box-shift on cumulative sums, Poisson + read noise, cube extraction, Hα moments with an arc-calibrated instrumental width | ifu |
| Colorimetry | Tabulated CIE data at 5 nm (1931 observer, S₀/S₁/S₂, A, FL, HP, LED); CCT by golden-section search in (u, v); CIE 13.3 CRI; CIE 224 fidelity Rf and TM-30 Rg (99 samples, 1964 10° observer, CIECAM02 with D = 1 → CAM02-UCS, blended reference 4000–5000 K, 16 hue bins); TLCI-2012 exactly per EBU Tech 3355 (its tables at 5 nm, 380–760 nm; CCT on the tabulated Planckian/daylight loci (d shown without the document's 4000–5000 K adjustment); balance → matrix → 90 % saturation → BT.709 OETF → gamma 2.4 → BT.709 display; CIEDE2000; fourth-power mean; Qa = 100/(1 + (ΔE/3.16)^2.4)); Bradford adaptation; CIEDE2000; camera raw → WB → constrained least-squares 3×3 matrix; metameric blacks by projection | colour |
| Thin films | Characteristic-matrix method, s and p polarisation, oblique incidence | flare |
| Polarisation | Stokes vectors and Mueller matrices (diattenuators, retarders, frame rotations); Fresnel reflection and transmission in Mueller form | polarisation |
| Birefringence | Stress-optic law with the Hertz/Frocht disk stress field, white-light interference colours from 61 wavelengths; extraordinary-ray walk-off in uniaxial crystals | polarisation |
| Skylight | Single-scattering Rayleigh slab (Chandrasekhar), optical depth after Hansen & Travis (1974), 16 wavelengths, 5778 K sun; DoP sin²γ/(1+cos²γ) | polarisation |
| Halos | Monte-Carlo rays through hexagonal ice prisms (plates c/a = 0.15, columns 2.5) with random, plate and column orientations and a Gaussian wobble; unpolarised Fresnel reflection by Russian roulette, total internal reflection; ice index fitted to Warren & Brandt (2008); CIE 1931 colour | atmospheric |
| Infrared & UV | Camera signal ∫E ρ T Q c̄ dλ at 10 nm from 300 to 1100 nm: 5778 K Sun with an ozone cut, λ⁻⁴ sky, representative reflectance curves (leaf red edge at 715 nm), silicon QE, Bayer dyes transparent beyond ~800 nm, ideal filter edges; white balance and red–blue swap; monochrome where a channel is blind; focus of a thin achromat from Sellmeier glass data | irphoto |
| Stereo 3-D | Parallel cameras with horizontal image translation, P = (S/s)·f·b·(1/C − 1/Z); viewer Z_p = Ve/(e − P), e = 65 mm; width scale M f Z_p/(Z V), depth scale dZ_p/dZ; two ray-traced 320 × 180 views (spheres, ground, wall), red–cyan anaglyph | stereo |
| HDR displays | SMPTE ST 2084 PQ EOTF and inverse; BT.2100 HLG OETF, inverse and OOTF with system gamma 1.2 + 0.42 log₁₀(L_w/1000) on luminance; BT.1886 gamma 2.4 with zero black; nearest-code quantisation at 8, 10 and 12 bit | hdrdisplay |
| LIGO | Kimble et al. (2001) conventional interferometer, S_h = ½h_SQL²(1/K + K), K = 16ω₀γP/(c m L Ω²(γ²+Ω²)), tuned signal recycling as a wider γ (Buonanno & Chen); squeezing e^{∓2r}; Newtonian stationary-phase inspiral to f_ISCO, ρ² = 4∫|h̃|²/S_h df; whitened 4 s record at 4096 Hz (seeded noise), constant-Q map (Q = 6, 96 rows) | ligo |
| Radial velocities | Seeded line list (800–2800 lines per 100 nm by spectral type) as Gaussian optical depths on a grid uniform in velocity (3 pixels per resolution element), Gray rotation profile (ε = 0.6) and Gaussian line-spread function c/R; photon-noise limit σ_V = (Σ (∂A/∂v)²/A)^(−1/2) (Connes 1985; Bouchy et al. 2001) and its Monte-Carlo check in the worker; K = (2πG/P)^(1/3) m_p sin i/(M⋆+m_p)^(2/3), least-squares sinusoid of known period | rv |
| Laser links | Gaussian beam of on-axis gain 0.8145 (πD/λ)² (Klein & Degnan 1974) and 1/e² half-angle √(8/G); P_r = P_t G_t A_r η/(4πR²) with mean pointing loss 1/(1+4σ²/θ₀²) and the clear sky 0.9^airmass; M-ary PPM capacity of the Poisson channel, log₂M − E[log₂ Σ L^(k_j−k_1)], by Monte Carlo with common random numbers (noise photons scattered uniformly into the empty slots), with a code 1 dB from capacity; Ka-band radio at Eb/N0 = 1 dB and at most 2 bit/s/Hz | lasercom |
| Star trackers | Star counts N(<m) ≈ 4800·10^(0.46(m−6)) over the sky with a galactic-latitude factor; signal Φ₀ 10^(−0.4m) A t with Φ₀ = 2 × 10¹⁰ e⁻ s⁻¹ m⁻²; limiting magnitude at 5σ over the noise area 2√π σ (2√π σ + L) of a spot smeared by L pixels; centre of mass of pixel-integrated Gaussian spots with Poisson and read noise and a full well, by Monte Carlo in the worker; attitude from Liebe (2002), σ_⊥ = IFOV/√I and σ_roll = atan(1/(0.3825 n √I)) with I = ∫ (dN/dm) σ_c⁻² dm | startracker |
| Phase angle & sun glint | Spheres of Lambert, Lommel–Seeliger (r = 2/(cos θs + cos θv)) and ocean surfaces shaded per pixel; phase curves by summing r cos θs over the disk in the worker; measured lunar magnitudes V(α) = −12.73 + 0.026\|α\| + 4×10⁻⁹α⁴ (Allen 1976); glint r = πR(ω) p(β)/(4 cos θs cos θv cos⁴β) with Cox–Munk p(β) = exp(−tan²β/σ²)/(πσ²), σ² = 0.003 + 0.00512 U, Fresnel R of water (n = 1.34) | glint |
| Zoom lens | Thin groups f = +100, −20, +45, +50 mm, G1 at 0, G4 at 140 mm, sensor at 190 mm; compensator p₃ = p₂ + (1/f₂ + 1/(f₁ − p₂))⁻¹ + f₃ (afocal G1–G3); paraxial ray trace of axial and field-edge chief and rim rays; stop in G4 (f-number constant); view of a log-polar test chart blurred by a 16-sample disk of the blur circle | zoom |
| Haze | Koschmieder L = L₀e^{−βz} + L_air(1 − e^{−βz}), saturated airlight L_air = E(β_R P_R + ω₀β_a P_HG)/β with ω₀ = 0.9, g = 0.7; Rayleigh σ = 24π³(n² − 1)²/(λ⁴N²(n² + 2)²)·(6 + 3ρ)/(6 − 7ρ), ρ = 0.0279, n from Edlén, N at 15 °C; aerosol β_a(550) = 3.912/V − β_R(550), β_a ∝ λ^−α; CIE D55 sunlight, vegetation and rock reflectances, CIE 1931 → sRGB white-balanced to sunlight; Rayleigh polarisation sin²θ/(1 + cos²θ) for the polariser; sky by slant-path single scattering with scale heights 8 and 1.5 km; infrared camera at 850 nm | haze |
| Laser speckle | 256² grid with pixel λN/4 (coherent cut-off n/8 samples); amplitude reflectance A of a printed target or an edge; surface phase 4πh/λ with independent Gaussian heights per pixel (seeded), a second screen for the other polarisation, fully random diffuser phases per frame; each look |F⁻¹[P(f − f_s)F{A e^{iφ}}]|² with the object spectrum transformed once per diffuser position and polarisation; Abbe source points on a grid of spacing NA/(2λ) inside σ·NA/λ; incoherent image |A|² ⊗ |h|² by the OTF; pixel integration by k × k binning; contrast and histogram over a plain paper area | speckle |
| Light field | Thin main lens focused at z_f, microlenses of pitch N × 15 µm on a 24 × 16 mm sensor, N × N views at the centres of their parts of a round aperture; one ray per pixel from (u, v) towards the object conjugate of the microlens, first-hit flat cards with procedural patterns; refocusing by shift-and-add of the views by u(1 − b/b_r) with bilinear interpolation in linear light (magnification change ignored); synthetic aperture and viewpoint by selecting views; blur √(p² + ((D/N)|b − b_z|/b_z)² + (D_s|b_r − b_z|/b_z)²) | lightfield |
| Thermal focus shift | Absolute index n_abs(T) = n_rel(20 °C)·n_air + (n² − 1)/(2n)[D₀ΔT + D₁ΔT² + D₂ΔT³ + (E₀ΔT + E₁ΔT²)/(λ² − λ_TK²)] with SCHOTT's constants; air by Edlén (1953) scaled to T and p (TIE-19), vacuum p = 0; CaF₂ and fused silica with one dn/dT; thin elements in contact, achromat split at 20 °C, curvatures ∝ 1/(1 + αΔT), sensor on a barrel ∝ 1 + α_hΔT; athermal-chart intercept (ω₂γ₁ − ω₁γ₂)/(ω₂ − ω₁) (Tamagawa et al. 1994); paraxial Cassegrain with mirrors ∝ 1 + α_mΔT and spacing and instrument ∝ 1 + α_tΔT; depth of focus ±2λN²; star image by FFT of the defocused pupil (128², up to 5 waves), otherwise the geometric disk | thermal |
| Microlensing | θ_E = √(κMπ_rel), κ = 8.144 mas/M☉, t_E = θ_E/μ_rel, source at 8 kpc; Paczyński A(u) and the uniform disk as a 1-D integral over circles about the lens, limb darkening as a sum of uniform disks; binary-lens images from Witt & Mao's (1995) quintic (Aberth–Ehrlich roots, Newton-polished on the lens equation, faint images beside a tiny lens recovered by a fixed point); caustics from the critical-curve quartic tracked in phase; finite sources by Gould's (2008) hexadecapole, or near caustics by Green's theorem along the images of the limb (Gould & Gaucherel 1997) with 5 limb-darkening annuli; light curves sampled at ρ/2 near caustics and refined, spread over the worker pool; photometry every 15 min over a 72-day season with σ ∝ √A; Δχ² against the same single lens | microlensing |
| Airglow & zodiacal light | Zodiacal light from Table 16 of Leinert et al. (1998) (S10 at 500 nm against \|λ − λ⊙\| and \|β\|, pole 60 S10), bilinear; airglow 140 S10 at the zenith (+0.5 mag at solar maximum) with the van Rhijn factor for a layer at 90 km; extinction 10^(−0.4kX) with X = (1 − 0.96 sin²z)^(−½) (Krisciunas & Schaefer 1991); the ecliptic as a great circle through the west point; whole-sky fisheye grid in the worker | nightsky |
| Satellite trails | Frames of the stacking laboratory's galaxy and stars with sky, photon (Gaussian) and read noise; Poisson number of trails per frame, random position and direction, Gaussian profile, depth F·p/ω; per-pixel mean, median and κσ-clip around the median with σ = 1.4826 MAD | trails |
| Lens corrections | Brown radial distortion r_d = r_u(1 + k₁r_u² + k₂r_u⁴) with an exact inverse (Newton, tabulated); vignetting cos⁴ of the field angle times a mechanical fall-off; lateral colour as ±scale of red and blue; 240 × 160 sensor, 2 × 2 samples, photon + read noise; correction by bilinear resampling into the largest rectangle the sensor covers | corrections |
| Halation | Lambertian light in the base, Fresnel reflection at its back (total beyond θc), return radius 2t tan θ; kernel K(r) averaged over each grid cell; red-layer weighting 1 : 0.28 : 0.05; diffusion filter as (1 − s)δ + s·exponential halo; FFT convolution on 512² | halation |
| Pool caustics | Sum of travelling waves (deep-water ω = √(gk)) with wave vectors that divide the 1.2 m patch; vector Snell refraction at the local normal with the index of water at 640, 545 and 460 nm; 16 rays per floor pixel splatted bilinearly (mean = flat water); absorption of pure water down and back up | caustics |
| Sky colours | Single scattering in a spherical atmosphere (R_E = 6371 km, top 100 km): Rayleigh σ = 8π³(n² − 1)²/(3N²λ⁴)·F_K with Peck & Reeder n(λ), F_K = 1.048, scale height 8.43 km (the column of P₀/(mg)); aerosol β ∝ λ^(−α), scale height 1.2 km, Henyey–Greenstein g = 0.76; ozone Chappuis band (Gaussian approximation, 300 DU, tent profile 10–40 km); 8 wavelengths, 5778 K Sun, CIE 1931 | sky |
| Mirages | n − 1 = K P/T (2.77·10⁻⁴ at 15 °C, 1013.25 hPa), hydrostatic pressure; surface layer ΔT·e^(−z/h) plus an optional warm layer; exact stratified ray equation z'' = (1 + z'²)(1/n) dn/dz by RK4 with steps shrinking in thin layers; flat-Earth transformation n(1 + z/R_E); window found by scanning ±12 mrad | mirage |
| Drop scattering | Lorenz–Mie series (Bohren & Huffman's BHMIE; logarithmic derivative by downward recurrence from its exact top value, Lentz's continued fraction), real water index, 16 wavelengths (32 when the controls rest, where the machine allows), a Gaussian spread of radii (3 radii while controls move; 17 radii below 100 µm, 9 above, and 2 points per angle bin when they rest; the glory's brightness good to 10–20 %), solar-disc smear, 5800 K sunlight | atmospheric |
| Optics bench | Forward photon tracing, one wavelength per photon (400–700 nm), through convex glass shapes (half-spaces, spheres, a cylinder); Sellmeier index, unpolarised Fresnel by Russian roulette, TIR; CIE 1931 colour on the screen | bench |
| Black hole | (in the workers, or a WebGPU compute shader at the canvas's pixels) Schwarzschild photon orbits u'' = 3u² − u by RK4 (Δφ = 0.004) for 1100 impact parameters; disk crossings at φ₀ + nπ (Luminet 1979); Page–Thorne flux; I ∝ g⁴F with Keplerian orbits; Gaussian EHT beam; traced again at the canvas's device pixels with 2×2 rays per pixel, crossing radii interpolated between tabulated orbits | blackhole |
| Waves | 2-D FDTD (Yee 1966), TM<sub>z</sub>, S = 0.5, 280 × 190 cells (1024 × 695 on a GPU, WebGPU compute shaders), matched cubic-graded absorbing layer, perfect conductors and dielectrics per cell; time-averaged ⟨E<sub>z</sub>²⟩; 2-D Huygens–Fresnel integral for comparison | waves |
| Bokeh | Exact rays of the direct path from point sources (∞ and near) to the defocused sensor, same flux-conserving rasteriser, 8 wavelengths (up to 32 where the kernels take at most 0.6 s) | bokeh |
| Lens flare | Exact ray tracing of all k(k−1)/2 two-reflection paths per wavelength, rasterised as flux-conserving triangles with a per-pixel aperture gauge; paraxial ghost matrices as the preview | flare |
| Turbulence | von Kármán PSD, FFT screens plus 3-level subharmonics, frozen flow, bilinear-influence DM | seeing, wfs |
| Interferometry | Point-by-point fringe sums vs van Cittert–Zernike; ENU/ECEF baselines with hour angle and elevation limits; nearest-cell gridding, uniform/natural weights, Högbom CLEAN | interferometry |
| Adaptive optics | Shack–Hartmann spots by FFT per lenslet (photon + read noise, thresholded windowed centroids, calibrated gains); regularised least-squares Zernike reconstructor; integrator with one frame of delay; Noll/Greenwood/noise-propagation budget; pyramid sensor by focal-plane FFT with a four-face phase mask and circular modulation | wfs |
| Sensor | Poisson photon statistics, two-stage read noise, PRNU, dark current, FWC, quantisation | noise, sampling |
| Gravitational lensing | Thin-lens equation, SIE (Kormann et al. 1994) + shear, flat ΛCDM distances; inverse ray-shooting with 2 × 2 rays per pixel in the workers or a WebGPU compute shader | lensing |

Here is how the core computation runs, using the polychromatic PSF as the example:

```mermaid
flowchart TB
    A["Aperture geometry<br/><sub>iris · spiders · segments</sub>"] --> B["Rasterise pupil P(x,y)<br/><sub>4×4 supersampled edges</sub>"]
    W["Wavefront W(x,y)<br/><sub>Zernike · traced OPD · turbulence</sub>"] --> C
    B --> C["Field P·e<sup>i2πW/λ</sup><br/><sub>zero-padded, Q = 4</sub>"]
    C --> D["2-D FFT<br/><sub>radix-2 Cooley–Tukey</sub>"]
    D --> E["|U|² → PSF(λ)"]
    E --> F["Rescale by λ/λ<sub>ref</sub><br/><sub>common angular grid</sub>"]
    F --> G["Weight by CIE x̄ȳz̄<br/><sub>Σ over wavelengths</sub>"]
    G --> H["Hue-preserving log tone map → sRGB"]
    E --> I["FFT again → OTF / MTF"]
    E --> J["Peak ratio → Strehl"]
```

---

## 🏗 Architecture

The app is a dependency-free single-page application. A small hash router lazily imports one module per laboratory, and every module draws on a shared numerical core.

```mermaid
flowchart TB
    subgraph Shell["App shell"]
        IDX["index.html"] --> APP["js/app.js<br/><sub>registry · hash router · nav</sub>"]
        CSS["css/style.css<br/><sub>design system</sub>"]
    end
    APP -- "dynamic import()" --> MODS
    subgraph MODS["js/modules/"]
        direction LR
        M1["raytracer · dof · sensor<br/>projection · perspective<br/>tiltshift · vignetting"]
        M2["psf · zernike · mtf<br/>chromatic · bokeh"]
        M3["flare · sampling<br/>noise · motion"]
        M4["seeing · telescope<br/>lensing"]
        M5["home · foundations<br/>catalogue"]
    end
    subgraph LIB["js/lib/ · numerical core"]
        direction LR
        FFT["fft.js"] --- PUP["pupil.js<br/><sub>apertures · Zernike · PSF</sub>"]
        RT["raytrace.js"] --- GL["glass.js"]
        TF["thinfilm.js"] --- COL["color.js"]
        UI["ui.js · page.js · plot.js"] --- DATA["sensors.js · phenomena.js"]
    end
    MODS --> LIB
    LIB --> KATEX["vendor/katex"]
```

Heavy FFT and ray work (PSF, Zernike and JWST phasing, MTF, coronagraph, the ray tracer's wavefront PSF, the real-ray flare ghosts and the traced bokeh kernels) runs in a **module Web Worker** (`js/workers/compute.js`), so the page stays responsive: the longest main-thread freeze during a 5-wavelength JWST PSF dropped from about 1 s to 16 ms. `latest(channel)` drops superseded requests while you drag, and the PSF lab shows a 256² preview before the 512² render unless the machine can compute the full one within a frame. How fast the machine is gets **measured, not assumed** (`js/lib/budget.js`): a probe of about 9 ms on the reference machine runs once in the worker, and pages ask the budget whether a job fits or how large a grid or ray count may be. The per-pixel ray casters (projection, tilt–shift, perspective, depth of field and gravitational lensing) render in **parallel row bands on a pool of one worker per core but one (at most eight)**, two bands per worker handed to whichever worker is free; the tilt–shift town keeps its depth map and blur stack in a worker, so only a focal-length change recomputes them. Dragging a slider on these pages no longer blocks the page while the picture is traced. The seeing animation streams frames from a worker that holds the simulation. Live-calculation equations are typeset when a drag pauses.

Each laboratory module exports a single `mount(root, meta)` function. It builds controls, canvases, live calculations and theory, and returns a cleanup function. The router calls that cleanup when you navigate away, to stop animations and disconnect `ResizeObserver`s.

```js
// js/modules/example.js (shape of every laboratory)
export default function mount(root, meta) {
  root.append(header(meta));                          // title, lede, domain tags
  const ctl = controls({ /* sliders, selects */ }, update);
  const view = stage({ aspect: 1.5, draw: render });  // responsive hi-DPI canvas
  root.append(lab([view.el], [ctl.el, calc.el]));     // main column + sticky side panel
  root.append(theory('…', String.raw`…\[ KaTeX \]…`));
  return () => view.destroy();                        // cleanup on navigation
}
```

---

## 📁 Project structure

```
Optica_Viva/
├── index.html                 App shell (sidebar, main, KaTeX includes)
├── sw.js                      Service worker: offline cache, network-first
├── manifest.webmanifest       Installable-app manifest; icons in icons/
├── precache.json              Files cached for offline use (generated by scripts/precache.mjs)
├── css/style.css              Design system: dark theme, lab layout, controls
├── css/fonts.css              @font-face rules for the vendored typefaces
├── img/gallery/               Photographs for Phenomena in the wild (public domain and CC BY 4.0)
├── img/thumbs/                Home-page card pictures, captured from the running laboratories (npm run thumbs)
├── js/
│   ├── app.js                 Laboratory registry, hash router, navigation, interface language
│   ├── locales/               Interface translations (de, fr, es), keyed by the English text; `labs/` translated explanations, `glossary.js` translated terms
│   ├── lib/                   Numerical core (pure functions, no DOM unless noted)
│   │   ├── floating.js        Floating elements: finite-object ray aiming, unit against floating focus of the Double-Gauss, cam, spots and field curves
│   │   ├── polab.js           Polarisation aberrations: oblique complex Fresnel with coatings, Jones pupils of a singlet and a fold mirror, ghost PSFs
│   │   ├── bsi.js             Back-side illumination: absorbing transfer matrix, depth profile, incoherent limit, fringes, microlens collection
│   │   ├── sidata.js          Green (2008) optical constants of silicon at 300 K, 300–1200 nm
│   │   ├── bloom.js           Blooming and smear: charge-conserving column spill, frame-transfer and interline smear, sensor types
│   │   ├── jitter.js          Pointing jitter: Airy ⊛ (track ⊛ Gaussian) by FFT, Strehl by radial integral, encircled energy, double star
│   │   ├── emccd.js           Electron-multiplying CCDs: register gain and excess noise, Erlang outputs, photon counting, simulated stacks
│   │   ├── detectors.js       Up-the-ramp slopes and jump detection, IPC, CTI trails, persistence
│   │   ├── eye.js             Le Grand schematic eye, ocular chromatic aberration, retinal MTF vs pupil, CoC from acuity
│   │   ├── film.js            Boolean-model emulsion: development probability, H&D curve, Selwyn granularity, DQE, reciprocity
│   │   ├── irphoto.js         Infrared and ultraviolet photography: spectra, filters, camera signal, achromat focus, the scene
│   │   ├── halation.js        Halation in the film base and diffusion filters: kernels, night street, FFT convolution
│   │   ├── fieldpsf.js        Two-mirror telescopes: Seidel sums through mirrors, RC/DK conics, nodal aberrations, PSFs across the field
│   │   ├── fieldtrace.js      Real-ray field maps: Zernike fits through sixth order across the field of Hubble, a three-mirror anastigmat and JWST (off axis); PSFs from the traced wavefronts
│   │   ├── earthobs.js        Earth observation: GSD, push-broom and TDI, Q, MTF, rendered ground
│   │   ├── flattener.js       Field flatteners: a lens near the image cancelling the Petzval sum of the Hubble RC layout; best flat focus, spots, field curves
│   │   ├── tir.js             Total internal reflection: complex Fresnel amplitudes, TIR phases, frustrated TIR (Airy sum), Porro-prism pupils
│   │   ├── scatter.js         Surface-roughness scatter: exponential-correlation surfaces, FFT of the phase screen, TIS, BSDF against g²·PSD/λ²
│   │   ├── dust.js            Dust on the sensor: Fresnel shadows of specks (Babinet), averaged over the cone of light and the spectrum; dust on the front lens
│   │   ├── eclipse.js         Eclipse mission: Espenak's exposure guide, framing, drift
│   │   ├── equipment.js       Camera bodies, planetary cameras and telescopes for the missions
│   │   ├── esfr.js            Slanted-edge MTF (ISO 12233 e-SFR) and synthetic test edges
│   │   ├── exoimaging.js      Exoplanet mission: reflected-light contrast, separation, integration time
│   │   ├── fdtd.js            Maxwell's equations on a Yee grid: scenes, absorbing layer, time stepping, Huygens–Fresnel comparison
│   │   ├── fdtdgpu.js         the same FDTD as WebGPU compute shaders (the waves page's finer grid)
│   │   ├── gpu.js             the WebGPU device (null without one, or with ?gpu=0), buffers and read-back
│   │   ├── bhgpu.js           the black-hole disk image as a WebGPU compute shader
│   │   ├── lensgpu.js         the lensed image plane as a WebGPU compute shader
│   │   ├── fft.js             Radix-2 complex FFT, 2-D FFT, fftshift
│   │   ├── adc.js             Edlén air index, atmospheric refraction/dispersion, two-doublet ADC
│   │   ├── caustics.js        Pool caustics: waves, vector Snell refraction, floor light; apparent depth
│   │   ├── sky.js             Sky colours: Rayleigh, haze and ozone, single scattering in a round atmosphere, air mass
│   │   ├── greenflash.js      The green flash: rays through a spherical layered atmosphere, dispersion, extinction along each ray, the sunset picture and its last light
│   │   ├── mirage.js          Mirages: index of air, temperature profiles, exact rays in stratified air, transfer curves
│   │   ├── atmo.js            Atmospheric optics: ice-crystal halo ray tracing, Lorenz–Mie scattering, rainbow geometry
│   │   ├── autofocus.js       Phase and contrast autofocus on a defocused scene strip
│   │   ├── bench.js           Spectral optics bench: convex glass shapes, forward photon tracer, screen frame
│   │   ├── blackhole.js       Schwarzschild photon orbits, thin-disk image with redshift and beaming, M87* and Sgr A* scales
│   │   ├── blur.js            Safari-safe blurs: Gaussian (3 box passes) and exact disk (pillbox), premultiplied alpha
│   │   ├── optics.js          DoF, tilted-lens (Scheimpflug) and ΛCDM formulas
│   │   ├── scenes.js          Tilt–shift scenes (toy town, facade) and their row-band renders
│   │   ├── dofphoto.js        Ground of the depth-of-field photograph (exact defocus MTF texture)
│   │   ├── projection.js      Lens projections and the hall scene of the projection laboratory
│   │   ├── lensing.js         Lens deflection (point, SIS, SIE + shear), source galaxy, critical curves, renders
│   │   ├── perspective.js     Portrait scene of the perspective laboratory
│   │   ├── rollingcam.js      Rolling shutter on a live camera feed: rows from buffered frames at their own time
│   │   ├── seeing.js          Frozen-flow turbulence + AO session for the seeing laboratory (runs in a worker)
│   │   ├── shimmer.js         Seeing on the camera feed: G-tilt maps by FFT, short-exposure blur, frame warp
│   │   ├── turbulence.js      Seeded Gaussian noise and von Kármán phase screens (FFT + subharmonics)
│   │   ├── shake.js           Hand-held shake model, type-2 stabiliser servo with gyro random walk, Monte-Carlo sharpness
│   │   ├── trails.js          Satellite trails: depth F·p/ω, frames with trails, mean / median / κσ-clip combination
│   │   ├── stereo.js          Stereoscopic 3-D: parallax, perceived distance, roundness, two-camera rendering
│   │   ├── hdrdisplay.js      HDR displays: PQ, HLG and SDR transfer functions, quantisation steps, light levels
│   │   ├── ligo.js            LIGO: quantum noise, standard quantum limit, squeezing, inspiral SNR, whitened data, Q-map
│   │   ├── zoom.js            Zoom lens: four thin groups, compensator cam, paraxial trace, pupil and focus error
│   │   ├── pinhole.js         Pinhole camera: Fresnel pattern behind a hole, closed-form transfer function, sharpest pinhole, photograph
│   │   ├── gaussbeam.js       Gaussian beams: q-parameter through a thin lens, Self's formula, Fresnel-integral check with a clear aperture
│   │   ├── waveplate.js       Waveplates: quartz and MgF₂ dispersion, retardance, achromatic pairs, Jones calculus, the circular polariser's mirror and beam-splitter tests
│   │   ├── zoneplate.js       Zone plates (exact axial sum over zones, focal profile) and Talbot carpets (diffraction orders, exact or paraxial)
│   │   ├── lgs.js             Laser guide stars: cone-effect error from the structure function, phase-screen check, d₀
│   │   ├── haze.js            Haze: Rayleigh from first principles, Ångström aerosol, Koschmieder airlight, spectral colours
│   │   ├── speckle.js         Speckle: coherent imaging by FFT, Abbe partial coherence, diffuser and polarisation averaging, statistics
│   │   ├── lightfield.js      Light field: microlens camera, ray-traced 4-D light field, shift-and-add refocusing, blur geometry
│   │   ├── thermal.js         Thermal focus: SCHOTT dn/dT, Edlén air, thin-lens and barrel shift, athermal chart, Cassegrain
│   │   ├── microlensing.js    Microlensing: Paczyński, finite sources, binary-lens quintic, caustics, hexadecapole, contour integration, light curves
│   │   ├── nightsky.js        Airglow & zodiacal light: Leinert's table, van Rhijn airglow, extinction, whole-sky grid
│   │   ├── glint.js           Phase angle & sun glint: Lambert, Lommel–Seeliger and ocean spheres, phase curves, Cox–Munk glint
│   │   ├── nulling.js         Nulling interferometers: transmission maps, stellar leakage, random piston and amplitude errors, chromatic phase shifts, planet contrast
│   │   ├── startracker.js     Star trackers: star counts, limiting magnitude, centroids and S-curve, attitude errors
│   │   ├── lasercom.js        Laser links: Gaussian gain, link budget, PPM capacity of the Poisson channel, Ka-band comparison
│   │   ├── rv.js              Radial velocities: synthetic spectra, photon-noise limit, Monte Carlo, planet semi-amplitudes
│   │   ├── stacking.js        CCD equation for stacks, sky brightness from Bortle class, sky-limited sub length
│   │   ├── starshade.js       Fresnel shadow of an apodised occulter (Filon quadrature, Bessel J₀), suppression spectrum; real petals by the edge integral; edge ripple; a real petal's edge segments; profiles optimised by linear programming, with the narrowest petal tip and gap
│   │   ├── roundedge.js       Sunlight scattered by a rounded edge of any radius: the exact conducting parabolic cylinder
│   │   ├── lp.js              Dense primal simplex (Harris ratio test, Bland's rule against cycling) for small linear programs
│   │   ├── spectro.js         Gratings, blaze, prisms, resolving power, line lists, instrument profile
│   │   ├── virtual.js         LED-wall moiré (grid frequency, MTFs, aliasing) and PWM refresh banding
│   │   ├── wfs.js             Shack–Hartmann sensor, modal reconstructor, Noll residuals, closed AO loop
│   │   ├── tasks.js           Heavy pure computations (PSF, Zernike, OTF) for the worker
│   │   ├── tours.js           Guided tours: narrated steps that set a laboratory's controls
│   │   ├── exercises.js       Exercises with checked answers, hints and worked solutions
│   │   ├── computational.js   Burst merging, super-resolution and synthetic portrait blur
│   │   ├── corrections.js     In-camera lens corrections: Brown distortion and its inverse, vignetting, lateral colour, resampling
│   │   ├── budget.js          Compute budget: the machine's measured speed, and the sizes and counts that fit a time
│   │   ├── compute.js         Worker API: run(task), latest-only channels, a pool for parallel row bands, main-thread fallback
│   │   ├── probe.js           The speed probe the budget is measured with (FFTs and traced rays)
│   │   ├── cinema.js          Anamorphic aspect, streak colour, focus breathing models, T-stops
│   │   ├── colordata.js       CIE tables at 5 nm: 1931 observer, daylight basis, illuminants, CRI test colours
│   │   ├── cesdata.js         CIE 1964 10° observer and the 99 colour evaluation samples of CIE 224 / TM-30
│   │   ├── tlci.js            TLCI-2012: EBU CCT, reference lights, the standard camera and display, Qa
│   │   ├── tlcidata.js        EBU Tech 3355 tables: CMFs, loci, daylight vectors, ColorChecker, standard camera
│   │   ├── camera.js          Your own camera as a light source: permission, frame grabber, stop on leaving
│   │   ├── camsample.js       A camera feed on a coarse sensor: pixel aperture, 4-spot OLPF, Bayer mosaic and demosaicing
│   │   ├── colorsci.js        CCT/Duv, CIE 13.3 CRI, CIE 2017 Rf and TM-30 (CIECAM02, CAM02-UCS), Bradford, CIELAB, CIEDE2000
│   │   ├── spectral.js        Spectral camera: scene materials, 25 nm bands, PSF resampling, FFT convolution, eye and camera colour
│   │   ├── choose.js          Comparison mission: camera equivalence, telescope limits
│   │   ├── color.js           CIE 1931 CMFs (tabulated), sRGB, colormaps (inferno, viridis, magma)
│   │   ├── gallery.js         Real photographs with explanations, credits and laboratory links
│   │   ├── gear.js            Your photos: linear decoding, flat-field vignetting, division-model distortion
│   │   ├── glass.js           Sellmeier catalogue, Abbe number, partial dispersion, glass codes
│   │   ├── glasscat.js        431 SCHOTT, OHARA and CDGM glasses (generated by scripts/glasscat.mjs)
│   │   ├── glassmap.js        Glass-map picker: Abbe diagram dialog for the prescription editor
│   │   ├── glossary.js        Plain definitions of technical terms and their popovers
│   │   ├── gl3d.js            3-D views: dependency-free WebGL 2 renderer, orbit camera, glass, glowing lines, labels
│   │   ├── mesh3d.js          3-D geometry: solids of revolution, lens elements, spheres, height fields
│   │   ├── lens3d.js          The ray tracer's 3-D scene: elements, mirrors, stop, sensor and skew rays
│   │   ├── surf3d.js          3-D wavefront (polar grid over the pupil) and PSF reliefs with per-vertex colours
│   │   ├── pol3d.js           3-D electric field along a beam through polarisers and wave plates; Poincaré sphere
│   │   ├── tilt3d.js          3-D Scheimpflug geometry at true scale, and the plane of focus over the toy town
│   │   ├── dof3d.js           3-D depth of field: the camera's frustum, plane of focus, sharp zone and cards at true scale
│   │   ├── coronagraph3d.js   3-D Lyot coronagraph: pupil, mask, Lyot plane and stop, final image along the beam
│   │   ├── colour3d.js        3-D colour solid: optimal colours under a source in xyY, display gamuts, test colours
│   │   ├── earthobs3d.js      3-D Earth observation at true scale: orbit, swath, push-broom footprint and imaged strip
│   │   ├── seeing3d.js        3-D seeing: the frozen-flow phase screen as a relief, the pupil, the residual above it
│   │   ├── flare3d.js         3-D flare: exact paths of the brightest ghosts through the lens, ranked by irradiance
│   │   ├── flarescene.js      The flare laboratory's dusk scene in linear light: sky glow, clouds, hazy ridges, a mirroring lake
│   │   ├── bokeh3d.js         3-D bokeh: rays round the iris through the traced lens, axial and corner footprints
│   │   ├── starshade3d.js     3-D starshade geometry: petals, separation, IWA line of sight, the shadow on the pupil
│   │   ├── transit3d.js       3-D transit geometry at true scale: star, tilted orbit, sight-line cylinder, chord, b
│   │   ├── interf3d.js        3-D aperture synthesis: the turning Earth, stations, and the baselines' u-v tracks
│   │   ├── halo3d.js          3-D halo view: hexagonal ice crystal, exact minimum-deviation and circumzenithal ray paths
│   │   ├── lensing3d.js       3-D lensing: comoving planes, light paths of every image, critical curves, caustics, ring cone
│   │   ├── projection3d.js    3-D sphere of directions with Tissot circles, the image plane and the sensor's field
│   │   ├── i18n.js            Interface translation: t(), N_(), language choice and loading
│   │   ├── explain.js         Translated explanations: lookup by a fingerprint of the English text
│   │   ├── transit.js         Transit light curves with limb darkening, orbits, photometric noise
│   │   ├── ledset.js          LED mission: flicker-free shutter angles, PWM banding, safe wall distance
│   │   ├── lighting.js        Area lights with shadow rays, penumbra, falloff, catchlights, flash
│   │   ├── jupiter.js         Jupiter mission: Nyquist focal ratio, coherence time, rotation limit, dispersion
│   │   ├── misconceptions.js  Predict-then-reveal questions on common misconceptions
│   │   ├── milkyway.js        Milky Way mission: trailing limit, ISO invariance, frames to stack
│   │   ├── path.js            The home page's "Start here" path
│   │   ├── portrait.js        Portrait mission: perspective, focal length, depth of field, background blur, light, and the photograph the plan gives
│   │   ├── random.js          Seeded random numbers for every simulation (mulberry32, Box–Muller, Poisson)
│   │   ├── ifu.js             Integral-field spectroscopy: galaxy cube, seeing, image slicer, detector, extraction, Hα moments
│   │   ├── csf.js             Contrast sensitivity (Barten 1999), the Campbell–Robson chart, Mach bands from a centre–surround field, acutance
│   │   ├── aplanat.js         Aspheres and the sine condition: three conic singlets, zonal spherical aberration, Conrady's OSC, traced coma, the aplanatic points of a sphere
│   │   ├── purkinje.js        The Purkinje shift: CIE scotopic V′(λ), S/P ratios, CIE 191 mesopic photometry (MES2), the ColorChecker in fading light
│   │   ├── raytrace.js        Exact ray tracer (spheres + even aspheres), paraxial analysis, ray aiming, OPD
│   │   ├── relillum.js        Relative illumination traced through a prescription: bundle area, image height, rims
│   │   ├── optimise.js        Damped-least-squares (Levenberg–Marquardt) lens optimiser
│   │   ├── tolerance.js       Monte-Carlo tolerancing (incl. element decenter/tilt) with refocus compensation, sensitivity
│   │   ├── ghosts.js          Lens-flare ghosts: paraxial matrices and real-ray rasteriser
│   │   ├── bokeh.js           Bokeh kernels traced through a prescription, and the pupil-splatted kernel
│   │   ├── cambokeh.js        Bokeh on the camera feed: FFT convolution in linear light, highlights given back
│   │   ├── lucky.js           Short-exposure frames, tip-tilt-removed variance, frame selection and shift-and-add
│   │   ├── macro.js           Close-up optics (pupil magnification, exact defocus, optimum aperture), ruler renderer
│   │   ├── panorama.js        Cardinal points, parallax between frames, two-frame panorama ray caster
│   │   ├── polar.js           Stokes/Mueller algebra, Fresnel in Mueller form, Rayleigh sky, polarised lake renderer
│   │   ├── hood.js            Lens hoods: rays against the hood wall, the lit share of the front glass, the longest hood that clears the frame, petal profiles
│   │   ├── hdr.js             HDR scene, ND/graduated filters, camera model, radiance merge, tone mapping, exposure fusion
│   │   ├── ifilter.js         Interference filters in converging beams: angle shift, cone average, pre-shift
│   │   ├── interferometry.js  Visibility of extended sources, array u-v coverage, dirty beam/image, Högbom CLEAN
│   │   ├── lensio.js          Zemax .zmx subset / JSON import-export, model glasses, URL encoding
│   │   ├── pixels.js          Image pipeline: pictures drawn at device pixels (Catmull–Rom sampling, soft-toe tone curve, colour tables, sharp mask edges, dithering, preview then refine)
│   │   ├── photons.js         Photon by photon: Poisson arrivals on a test scene, sub-exposures with read noise, measured SNR, photoelectron arrival times and the reads of a ramp
│   │   ├── pupil.js           Apertures (Hubble/JWST/Keck/ELT), Zernike, PSF, Bessel
│   │   ├── survey.js          Survey mission: DORI pixel densities, drone GSD, shutter and overlap
│   │   ├── thinfilm.js        Fresnel equations, transfer-matrix coatings
│   │   ├── thumbs.js          Home-page card pictures: which laboratories have one, which are featured
│   │   ├── satellite.js       Satellite mission: focal length, mirror, TDI stages, data rate
│   │   ├── sensorflare.js     Sensor (red-dot) flare: microlens grating orders, the round trip to the IR-cut filter, each order's disc drawn exactly per wavelength
│   │   ├── pulldown.js        Frame-rate conversion: cadences, telecine fields, NTSC/PAL timing, retinal image of a tracked pan
│   │   ├── metering.js        Exposure metering: ISO 2720 meter equations, illustrative scenes, average/centre/spot/incident readings, rendering
│   │   ├── sensors.js         Sensor and film formats
│   │   ├── phenomena.js       Catalogue data (258 entries in 13 groups)
│   │   ├── phenomena-details.js  Explanation and worked example for every catalogue entry; further reading per group
│   │   ├── phenomena-symbols.js  Symbol legend for every catalogue equation
│   │   ├── phenomena-sources.js  Primary sources of every catalogue entry (DOIs checked by scripts/sources.mjs)
│   │   ├── labrefs.js         The laboratories' references for the catalogue (generated by scripts/labrefs.mjs)
│   │   ├── plot.js            Canvas charting (log axes, legends above the plot, bands, hover readout)
│   │   ├── underwater.js      Water absorption, colour at depth, flat and dome ports, backscatter
│   │   ├── ui.js · page.js    DOM builder, controls, canvases, KaTeX helpers, explanation ladder (DOM)
│   ├── workers/compute.js     Module Web Worker running js/lib/tasks.js
│   └── modules/               One file per page (85)
├── vendor/katex/              KaTeX 0.19.1 (MIT), vendored for offline use, with SHA256SUMS
├── vendor/fonts/              Fraunces, Inter, JetBrains Mono (OFL 1.1), variable woff2, with SHA256SUMS
├── docs/screenshots/          README images (generated)
├── test/                      Physics and blur test suites (node --test)
├── .github/workflows/
│   ├── ci.yml                 CI: syntax & links, physics tests, browser smoke test
│   ├── release.yml            Publishes the GitHub release when a release PR merges (release.sh publish)
│   └── pages.yml              Deploys main to GitHub Pages (the site from scripts/site.mjs)
├── scripts/
│   ├── check.mjs              Syntax check + Markdown link/anchor check + offline file list
│   ├── precache.mjs           Writes or checks precache.json (--write)
│   ├── glasscat.mjs           Generates js/lib/glasscat.js from the refractiveindex.info database
│   ├── site.mjs               Assembles the deployable site from an explicit list and checks it is complete
│   ├── explain.mjs            Translated explanations: worksheet, merge and comparison with the English (docs/TRANSLATING.md)
│   ├── smoke.mjs              Every page of the assembled site in real-time headless Chrome; labs must render results
│   ├── offline.mjs            Offline install and updates with injected HTTP 503 failures (part of npm run smoke)
│   ├── bench.mjs              Kernel benchmarks (npm run bench)
│   ├── release.sh             prepare: release PR (date changelog, bump) · publish: tag + GitHub release
│   ├── worktree.sh            new / finish: one git worktree per branch, cleanup after merge
│   ├── cloud-setup.sh         Setup for Claude Code cloud sessions (Node 24, best effort; browser check)
│   ├── screenshots.mjs        Regenerates docs/screenshots (CDP, WebP)
│   ├── thumbs.mjs             Captures img/thumbs, the home page's card pictures (CDP, WebP)
│   └── lib/browser.mjs        Dependency-free Chrome DevTools Protocol driver
├── CHANGELOG.md               Keep a Changelog
├── ROADMAP.md                 Completed and planned milestones
├── CLAUDE.md                  Project guide and workflow rules for AI-assisted sessions
├── CONTRIBUTING.md            Workflow, adding a laboratory, style
├── .github/ISSUE_TEMPLATE/    Bug, physics-error and feature templates
└── package.json               Version and `npm start`
```

---

## ✅ Validation

The numerical core was checked against published or analytically known values. Every row below is an assertion in the test suite ([`test/`](test/)) and runs in CI on every push and pull request:

| Quantity | Optica Viva | Reference |
|---|---|---|
| N-BK7 n<sub>d</sub>, V<sub>d</sub> | 1.51680, 64.17 | Schott: 1.51680, 64.17 |
| F2 n<sub>d</sub>, V<sub>d</sub> | 1.62004, 36.37 | Schott: 1.62004, 36.37 |
| CaF₂ n<sub>d</sub>, V<sub>d</sub> | 1.43385, 94.99 | Malitson: 1.4338, 95.0 |
| Hubble Space Telescope focal length, f-number | 57.60 m, f/24.00 | 57.6 m, f/24 |
| Hubble aplanatic conic constants from S<sub>I</sub> = S<sub>II</sub> = 0 | −1.0022985, −1.4969 | design: −1.0022985, −1.4963 |
| Hubble 1990 primary (K = −1.0139): edge error at 1.2 m | 2.23 µm | failure report: ≈ 2.2 µm |
| Glass catalogue: Sellmeier n<sub>d</sub>, V<sub>d</sub> of all 431 SCHOTT, OHARA and CDGM glasses; SCHOTT ΔP<sub>g,F</sub> | within 5·10⁻⁶ and 0.006; within 10⁻⁴ | the makers' catalogue values |
| Tilted plate (N-BK7, θ = 0.2 rad): lateral displacement; tilted mirror deviation; whole lens decentered | exact to 10⁻⁶ mm; 2α to 10⁻¹²; image moves with the lens to 10⁻⁹ mm | T sin θ (1 − cos θ/√(n² − sin² θ)); law of reflection |
| Biogon, US 2,721,499 Example 2: focal length; real-ray distortion at 20°, 35°, 45° | 100.06 mm; below 0.2 % | patent: f = 100 mm; Biogon: practically distortion-free |
| Three-mirror anastigmat (JWST layout, flat field): primary conic from S<sub>I</sub> = S<sub>II</sub> = S<sub>III</sub> = 0 | −0.99715 | JWST primary specification −0.99666 ± 0.0005 (Stahl 2013) |
| Off-axis PSF pupil widths (singlet, flat rear stop, 25°): sagittal, tangential | 1.7740, 1.3964 (in units of 1/(2N)) | flat-disk geometry: 1.7740, 1.3964 |
| Cooke triplet 14°: OPD P-V of the PSF pupil | 3.60 λ | direct trace of 401² rays: 3.62 λ |
| Cooke triplet EFL | 50.02 mm | design value 50 mm |
| Double-Gauss EFL | 99.50 mm | design value ≈ 100 mm |
| Uncoated crown reflectance | 4.26 % | ((n−1)/(n+1))² = 4.26 % |
| MgF₂ λ/4 on n = 1.52 at 550 nm | 1.26 % | textbook 1.26 % |
| R<sub>p</sub> at Brewster's angle | 0 (to machine precision) | 0 |
| Airy encircled energy at 1.22 λ/D | 83.8 % (clear circle) | 1 − J₀² − J₁² = 83.8 % |
| Rayleigh two-point dip | 73.5 % | 73.5 % |
| Tilt-lens hinge distance (65 mm, 8°) | 0.46704 m traced | f / sin α = 0.46704 m |
| Angular-diameter distance, z = 0.3 | 919 Mpc | flat ΛCDM (H₀ = 70, Ω<sub>m</sub> = 0.3) ≈ 920 Mpc |
| Hyperfocal, 50 mm f/2.8, c = 0.029 mm | 31 m | f²/(Nc) + f = 31.0 m |
| cos⁴ at 37.7° (28 mm FF corner) | −1.35 EV | log₂ cos⁴θ = −1.351 EV |
| IFU: lines through slicer and detector (no seeing, no continuum) | detected / emitted = 1 within 10⁻⁴ | photon budget F · photons per joule · A · η |
| IFU: velocity field rebuilt from the noise-free detector frame (four slice/R/seeing settings) | rms < 0.2 km/s | flux-weighted, seeing-blurred, slit-shifted line-of-sight velocity |
| IFU: line widths after removing the calibrated instrumental profile (five settings) | within 0.6 km/s of 20–80 km/s | intrinsic σ, widths in quadrature |
| IFU: velocity scatter with photon noise only | ±12 % of σ_λ c/(λ√N) | photon-noise limit |
| Traced relative illumination, achromat f/5 at 1.5° and 3° | equals cos⁴θ within 2 × 10⁻⁴ | thin-lens limit |
| Traced relative illumination of seven lens/rim settings at half and full field | within 1.2 % | image-space direction-cosine area (independent method); dense Monte Carlo within 1 % |
| Traced bokeh disk at 4 EV down: Ø and flux (3 lenses) | within 1 % and 0.5 % | paraxial 2 r<sub>EP</sub> Δz / f; π r<sub>EP</sub>² |
| Defocused PSF centre (plano-hyperbolic singlet, no spherical aberration), W₀₂₀ = 0.25, 0.5, 1, 1.5, 2 λ | 0.818, 0.423, 0.000, 0.048, 0.001 | Born & Wolf §8.8: sinc²(W₀₂₀/λ) = 0.811, 0.405, 0, 0.045, 0 |
| Traced bokeh colour fringes | singlet: violet behind, red in front; achromat: green behind, magenta in front | longitudinal colour and secondary spectrum |
| Real-ray flare ghosts, Double-Gauss at f/18, 0.57° (4 paths) | position within 3 %, size within 2 %, flux within 3 % | y–nu ghost matrices: (B − AD/C)θ, \|A/C\| r<sub>stop</sub>, R<sub>i</sub>R<sub>j</sub> π(r<sub>stop</sub>/C)² |
| Brewster angle, water and N-BK7 | 53.12°, 56.60° | arctan n = 53.12°, 56.60° |
| Three ideal polarisers at 0°, 45°, 90° (unpolarised input) | 1/8 | ½ · cos²45° · cos²45° = 0.125 |
| EHT 2017 on M87 (δ = 12.4°, 1.3 mm), longest projected baseline | 10 875 km, λ/B = 24.7 µas | ≈ 10 700 km, ≈ 25 µas (EHT Collaboration 2019, Paper II) |
| Lensed images, SIS and point mass (θE = 1.4″, β = 0.5″) | within 10⁻⁶″ | β ± θE; (β ± √(β² + 4θE²))/2 |
| Comoving distances, flat ΛCDM | (1 + z<sub>s</sub>) D<sub>ls</sub> = χ<sub>s</sub> − χ<sub>l</sub> to 10⁻⁵ Gpc | flat space: comoving distances add |
| Tissot area ratio, equisolid fisheye (5° circles up to 140° off axis) | 1 within 0.2 % | equal-area projection: hk = f² |
| Tissot circle, stereographic, 40° latitude | a circle to 10⁻⁹ | conformal: circles map to circles |
| Tissot area ratio, rectilinear at 40° | 2.255 | sec³θ = 2.225 (5° circle: +1.4 %) |
| Rayleigh optical depth at 550 nm | 0.0973 | sea-level standard atmosphere ≈ 0.097 |
| Polarised lake render, centre pixel | equals an explicit Mueller chain (rotate · reflect · rotate · polarise) to 10⁻⁶ | independent vector-frame calculation |
| Vertical polariser on a Brewster-angle reflection | < 1 % transmitted | reflection fully s-polarised (R<sub>p</sub> = 0) |
| Disk in diametral compression: centre stresses, force balance | σ<sub>x</sub> = 2P/(πDt), σ<sub>y</sub> = −6P/(πDt); ∫σ<sub>y</sub>t dx = −P | Frocht (1948); free boundary |
| Walk-off: quartz at 45°, calcite maximum | 5.875 µm/mm, 6.26° at tan θ = n<sub>e</sub>/n<sub>o</sub> | (n<sub>e</sub>² − n<sub>o</sub>²)/(2n<sub>o</sub>n<sub>e</sub>) |
| Stack SNR (20 × 60 s, Monte Carlo) | within 3 % of the CCD equation | F<sub>o</sub>Nt / √(N[(F<sub>o</sub>+F<sub>s</sub>+F<sub>d</sub>)t+σ²]) |
| Faint-object SNR, Bortle 4 vs 8 sky | × 3.02 | 10^(0.2 Δμ) |
| Axial intensity behind an opaque disk (Poisson–Arago spot) | 1 to 10⁻⁸ at z = 10, 300, 5000 m | \|e<sup>iπF</sup>\|² = 1 |
| Spot profile behind a disk | J₀²(2πRρ/λz) to 2·10⁻³ | Lommel; Born &amp; Wolf §8.8 |
| Axis of a circular hole (Babinet) | 4 sin²(πF/2) to 10⁻⁶ | complement of the disk |
| Ritchey–Chrétien conics for Hubble's layout (2.4 m, f/24, primary f/2.3, b = 1.5 m) | K₁ = −1.0023, K₂ = −1.497; S<sub>I</sub> = S<sub>II</sub> = 0 | Schroeder (2000); as built |
| Cassegrain coma | S<sub>II</sub> = −y³ū/(2f²), a paraboloid of the same focal length | Schroeder (2000) |
| Secondary despace focus sensitivity | Δz<sub>focus</sub> = (m² + 1) δ to 0.2 % | Wilson, *Reflecting Telescope Optics* |
| Hubble's primary, K = −1.0139 instead of −1.0023 | 2.2 µm too flat at the edge; W₀₄₀ = 2 × sag error | Allen report (1990) |
| Decentred RC secondary | coma constant over the field; two astigmatic nodes | Thompson (2005) |
| Real rays through Hubble's mirrors against third order: astigmatism at 0.02°, coma of a secondary moved 100 µm or tilted 30″, spherical aberration of the 1990 primary | Zernike coefficients within 3 % (the traced prescription and the first-order model differ by about 1 %); astigmatism zeros on the nodal-theory nodes to 0.01′ | Seidel sums; Thompson (2005) |
| Three-mirror anastigmat (Korsch, JWST layout), real rays | coma ∝ H³, astigmatism ∝ H⁴ (no third-order terms); halving the aperture divides secondary astigmatism by 16 and secondary coma by 32 | fifth-order wavefront expansion; Korsch (1977) |
| JWST's published prescription (McElwain et al. 2023, Table 2): primary–secondary and telescope focal lengths, focal ratio | 59.55 m; 132.8 m, f/20.1 (the table's 0.1 mm positions: 0.12 mm of secondary spacing gives 131.4 m) | 59.4 m; 131.4 m, f/20 |
| JWST, real rays over the 18′ × 9′ field centred 8.2′ off the axis: beam footprint on the tertiary; wavefront after refocusing on the curved focal surface | 660 mm × 452 mm; 10–25 nm RMS, astigmatism and coma below 25 nm | tertiary 728 mm × 517 mm; an anastigmat (Korsch 1972) |
| JWST's segmented pupil (18 hexagons, obstruction, struts) used for the wavefront fit: collecting area | 26.3 m² (the model omits the vignetting the measurement includes) | 25.44 m², measured with NIRCam's pupil imaging lens (McElwain et al. 2023) |
| Zernike fit over an annulus (ε = 0.33); PSF from 50 nm RMS of astigmatism at 2 µm | astigmatism and coma as over the full pupil (2 %); Strehl within 0.01 of Maréchal | pure polynomials are fitted exactly; exp(−σ²k²) |
| FFT Strehl vs Maréchal at Strehl ≈ 0.8 | within 3 % | exp(−σ²) |
| Hypergaussian starshade, a = b = 12.5 m, n = 6, 80 000 km | < 10⁻⁹ within 2 m of the axis at 400–700 nm | Cash (2006) |
| Real petals: edge integral against the Bessel series of the petal terms (8 petals, up to 6 m off the axis) | agree to 10⁻¹² in field; on the axis and in azimuthal mean equal to the radial model | Fourier series of the petals in angle; Cady (2012) |
| Starshade edge ripple: exact edge integral against first-order perturbation theory δE = (i/λz)∮e^{iπs²/λz}δ ds (σ = 0.1 µm, 3 points, a full spectrum and a single 1.6 m period) | agree to 0.2 % of the field change; the field is linear in σ | first-order change of the shaded area |
| Separate 1 m edge segments (JPL D-74384, Tables 2 and 5): exact edge integral against first-order theory for one draw; 24 draws against the expected leak | agree to 0.2 % of the field change; mean of the draws 1.07 ± 0.08 of the expected 2.6 × 10⁻¹¹ | first-order change of the shaded area; independent terms add in intensity |
| Leak per ripple period, 16 petals, 4 m telescope, 80 000 and 40 000 km | peaks at λz/(a+b) within 25 %; 100× lower at a fifth of that period | stationary phase against the Fresnel zones |
| Simplex solver on 100 random minimax programs | primal and dual objectives equal and both feasible to 10⁻¹² | linear-programming duality |
| Optimised starshade profile (linear program, tip radius 0.8 × the default hypergaussian's, curvature no sharper than it), checked with the radial integral off the program's samples | worst leak over a 4 m telescope at 400–1000 nm ≈ 2 × 10⁻¹¹, against 2.4 × 10⁻⁷ for the full-size hypergaussian; within 4 × the program's own bound | Vanderbei, Cady &amp; Kasdin (2007) |
| Optimised starshade profile with 1 mm petal tips and gaps (HabEx), 16 petals from 0.3 R, 40 nodes | every tip 2πrA/N and gap 2πr(1 − A)/N ≥ 1 mm, still monotone and within the curvature limit; worst leak 1.2 × 10⁻¹⁰ (free widths from 0.2 R: 1.5 × 10⁻¹¹) | Gaudi <em>et al.</em> (2020), HabEx final report §7.1 |
| Real petals with a tabulated (piecewise-linear) profile, 16 petals | edge integral equals the radial integral on the axis and the Bessel series off it to 3 × 10⁻¹⁰ in field; unchanged to 10⁻¹² with twice the panels | panel boundaries at the profile's nodes |
| Edge glint: a reflecting torus (tube radius a, ring radius R_c), patch-by-patch brute force at Sun angles 35°, 60°, 85° | J = S a (R_c + a cos(β/2))/(4 cos(β/2)) to 1 % | geometrical optics, J = S/4K |
| Edge glint averaged over the Sun's azimuth (Sun's disc included) | the glinting radii add up to the free edge length / 2π to 0.3 % | conservation of reflected light |
| Knife-edge diffraction of sunlight: Keller's coefficient against Sommerfeld's exact half-plane solution (kρ = 400, Sun 40°, 60°, 85° from the line of sight, both polarisations, edges facing and away from the Sun) | agree to 10⁻⁴; unpolarised |D|² = λ/(4π² sin²β) | Sommerfeld (1896); Keller (1962) |
| Rounded petal edge of any radius (exact field of a conducting parabolic cylinder), Sun 40°, 60°, 85° from the line of sight | knife edge: Keller's coefficient in each polarisation to 10⁻⁶; a = 40 λ: curved mirror a sin(β/2)/2 to 0.2 %; a = 0.05, 0.3, 1 λ: the directly summed series of Hermite functions to 10⁻⁵ | Rice (1954); Keller (1962) |
| Bessel J₀ (power series, Hankel's asymptotic series) | 10⁻¹² against Miller's recurrence, 0 ≤ x ≤ 60 | Abramowitz &amp; Stegun 9.1 |
| Probability of a lucky frame vs D/r₀ (8 × 300 frames) | slope of ln P vs (D/r₀)² within 30 % of −0.1557 | Fried (1978) |
| Refractivity of standard air at 633 nm | (n − 1)·10⁸ = 27 653 | Edlén (1966) |
| Refraction at z = 45°, sea level, 550 nm | 57.3″ | (n − 1) tan z |
| ADC residual, 400–700 nm at z = 50° (Paranal) | < 10 % of the uncorrected dispersion; ends coincide | zero-deviation doublets |
| Up-the-ramp slope variance, LS and CDS (5000 simulated ramps) | within 6 % of the exact formulas | correlated read + shot noise |
| IPC flat-field variance factor (α = 2 %) | 0.848 | (1 − 4α)² + 4α² = 0.848 |
| CTI: core after 1500 transfers at ε = 2·10⁻⁵ | (1 − ε)ⁿ, charge conserved in the trail | trap model |
| Betelgeuse from the 3.07 m visibility null at 575 nm | 47.1 mas | Michelson & Pease (1921): 47 mas |
| Fringe visibility of a 20 mas disk (numerical sum over the disk) | equals \|2J₁(x)/x\| within 0.002 | van Cittert–Zernike |
| CLEAN of a 1 : 0.6 binary | recovered flux ratio within 0.06 | input model |
| Defocus disk MTF first zero | πbν = 3.8317 | first zero of J₁ |
| PWM banding at a whole number of periods | 0 (row simulation matches the formula within 3 %) | exact integration |
| Simulated emulsion: mean density and granularity | within 5 % / 20 % of the Boolean model; σ√A constant | Nutting and Selwyn laws |
| Film speed vs grain size | 4× grain area → 4× speed | photon-catch scaling |
| Le Grand eye power (d line) | 59.94 D | 59.94 D (Le Grand & El Hage) |
| Ocular chromatic difference 450 → 650 nm | 1.13 D | 1.23 D measured (Thibos et al. 1992) |
| Best pupil for retinal MTF at 30 c/deg | 2.5–4 mm | 2.5–3.5 mm (Campbell & Gubisch 1966) |
| Safe hand-held shutter (50 % sharp, c = 0.03 mm) at 24, 50, 200 mm | f·t between 0.8 and 2.5, nearly constant | reciprocal rule t ≈ 1/f |
| Stabiliser servo residual at f/f<sub>c</sub> = 0.05 | within 2× of (f/f<sub>c</sub>)² | type-2 loop error transfer |
| Single-frame dynamic range (FWC 50 000 e⁻, read 3 e⁻) | 13.79 EV | log₂(FWC / S<sub>SNR=1</sub>), S = (1 + √(1 + 4σ²))/2 |
| Bracket of 5 frames 2 EV apart | +8.0 EV | (n − 1)Δ |
| Fusion of identical frames (Laplacian pyramids) | exact to 10⁻⁵ | identity |
| 2× anamorphic on a 22.3 × 18.66 mm gate | 2.39 : 1 | 2 × 1.195 |
| Unit-focus breathing, 50 mm at 0.45 m | tan(θ/2) × 1/(1 + m) exactly | v = f(1 + m) |
| T-stop of 20 uncoated surfaces (n = 1.6) | τ = (1 − 0.0533)²⁰, T = N/√τ | Fresnel R = ((n − 1)/(n + 1))² |
| Panorama stitched with the pivot at the entrance pupil | frame difference 0 in the overlap | no parallax by construction |
| Parallax between frames (ray-cast geometry vs formula) | identical to 10⁻¹² | 2 atan[e sin(Δ/2)/(d − e cos(Δ/2))] |
| Principal point of a plano-convex lens, flat side first | t/n inside the glass | thick-lens theory |
| Close-up: symmetric lens at 1 : 1 | f/8 → f/16 (−2 EV), object–image 4f | N(1 + m/m<sub>p</sub>); thin-lens conjugates |
| Macro depth of field, 100 mm at 1 : 1, f/8 | exact two-sided blur search within 1 % of the formula | 2N<sub>w</sub>c/m² |
| CCT of illuminant A; D65 chromaticity | 2856 K; (0.3127, 0.3290) | CIE 15:2018 |
| Colour rendering index Ra of CIE FL1, FL2, FL4, FL7, FL8, FL10, FL11, FL12 | 75.8, 64.2, 51.4, 90.2, 95.5, 81.0, 82.8, 83.1 | CIE 13.3 tables: 76, 64, 51, 90, 95, 81, 83, 83 |
| CIE 2017 fidelity Rf of a 3287 K test spectrum, CIE FL1, CIE FL2; FL2 gamut Rg | 81.61, 80.64, 70.12; 86.4; all 99 Rᵢ within 0.06 | 81.6, 80.6, 70.1; 86 (official CIE TC1-90 and IES TM-30-18 spreadsheets, via colour-science's tests) |
| TLCI-2012 of a measured 12 000 K light (Sekonic C-7000 export); its TM-30 Rf, Rg and CRI Ra | 98.6; 93.8, 102.1, 95.5 | 99; 94, 102, 95.6 (the meter) |
| TLCI-2012 of CIE FL1 (daylight fluorescent) | D6426 K, d = −0.71, Qa 47.3 | the EBU's example for a daylight tube: D6434, −0.7, 50 (perhaps a different spectrum) |
| TLCI colourist's advice table of CIE FL1, 12 sectors × lightness, chroma, hue | same direction in all 36 cells, within 2 steps | the EBU's daylight-tube example (Tech 3355, Figure 5) |
| TM-30 hue bins of CIE FL2: Rf,h, Rcs,h, Rhs,h | all 16 bins equal after rounding | same spreadsheets, quoted to 1, 1 % and 0.01 |
| CIEDE2000, Sharma test pairs 1, 3, 7, 17 | 2.0425, 1.0000, 2.3669, 27.1492 | Sharma, Wu & Dalal (2005), same |
| Luther–Ives camera (sensitivities = x̄ȳz̄), matrix fitted under A | ΔE₀₀ < 10⁻⁴ on all 24 patches | colorimetric by construction |
| Constructed metamer of TCS13 (skin) | ΔE₀₀ = 0 in D65; > 5 under FL11 | metameric black ⟂ S x̄, S ȳ, S z̄ |
| sRGB primaries → XYZ matrix (D65, Y = 100) | 41.24 35.76 18.05 / 21.26 71.52 7.22 / 1.93 11.92 95.05 | IEC 61966-2-1: identical |
| Rec. 2020 primaries on the spectral locus | within 0.003 in (x, y) of 630, 532, 467 nm | ITU-R BT.2020: monochromatic primaries |
| Optimal colours (colour solid) | every band + its complement = white; all 14 test colours inside under D65, A and HP1 | Schrödinger 1920, MacAdam 1935 |
| G-tilt variance per axis, Kolmogorov (3 apertures) | within 1 % | 0.1706 (λ/D)² (D/r₀)^5/3 (Tyler 1994) |
| G-tilt maps (12 screens) against their own frequency grid | within 6 % | Σ λ²f<sub>x</sub>² Φ(f) [2J₁(πDf)/(πDf)]² Δf² |
| Ghost defocus W₀₂₀ from real rays (3 paths, Double-Gauss) | within 2 % | paraxial ghost matrices, A·C·y²/2 |
| Knife-edge Fresnel pattern | C(1), S(1) within 2·10⁻³; ¼ on the edge; first fringe 1.370 at u = 1.217 | Abramowitz & Stegun 7.3; Born & Wolf, ch. 8 |
| Spectral camera with Luther–Ives sensitivities (24 patches, D65, A, FL11, HP1) | CIEDE2000 max < 0.3 against the observer | colorimetric by construction (Luther 1927) |
| PSF resampled onto pixels: 80 % energy radius of a Gaussian | within 3 % | σ√(2 ln 5) |
| Zernike fitting error after 21 modes, D/r₀ = 10 (24 phase screens) | within 15 % of Noll | Δ₂₁ = 0.0208 (D/r₀)^5/3 rad² (Noll 1976) |
| Shack–Hartmann reconstruction of Z₄, Z₇, Z₁₁, Z₂₂ | coefficients within 4 %, cross-talk < 6 % | input mode |
| Closed AO loop (10 × 10 lenslets, 35 modes, bright star) | residual within 0.8–1.6 × the Noll fitting error | σ<sub>fit</sub> = √Δ₃₆ (D/r₀)^5/6 |
| Modulated pyramid sensor (R = 3 λ/D), tilts 0.5 and 1.5 λ/D | within 15 % of (2/π) asin(θ/R); zero signal at zero tilt | geometric optics (Ragazzoni 1996) |
| Two equal lines at the Rayleigh separation λ/R | dip 0.8106 | 8/π² = 0.8106 |
| Grating blaze (Littrow, 600 l/mm, λ_B = 500 nm) | η = 1 at 500 nm (m = 1) and 250 nm (m = 2) | scalar blaze condition |
| Slit-limited R: R4 échelle, 200 mm beam, 1″ slit, 8.2 m telescope | 40 247 | UVES design value ≈ 40 000 (Dekker et al. 2000) |
| Slit transmission, slit width = seeing FWHM | 0.761 | erf(√ln 2) = 0.7610 |
| 22° and 46° halo radii (ice, n = 1.31) | 21.84°, 45.73° | minimum deviation of 60° and 90° prisms |
| Monte-Carlo halo (random crystals) | peak at 22°, sharp inner edge | Tape (1994) |
| Primary and secondary rainbow (n = 1.333) | 42.08°, 50.89° | Descartes: 42.08°, 50.9° |
| Circumzenithal arc vanishes above solar elevation | 32.2° | arccos √(n² − 1) |
| Mie, small spheres (x = 0.05) | Q_sca ratio 1.000, forward/side 2.00 | Rayleigh: (8/3) x⁴ \|(m²−1)/(m²+2)\|², 1 + cos²θ |
| Mie, large spheres (x = 1000) | Q_ext = 2.016 | van de Hulst: 2 + 1.99 x<sup>−2/3</sup> = 2.020 |
| Mie, 200 µm drops: brightest part of the bow | just inside 41.9° | Airy theory |
| Mie, 100 µm and 1 mm drops (550 nm, 5 % spread, solar disc): brightest part of the bow | 0.9° and 0.2° inside the geometric 41.87°, ratio 5 (0.1° grid) | Airy theory: the offset shrinks as a<sup>−2/3</sup>, ratio 4.6 |
| Drop colours (20 µm), 16 and 32 wavelengths | bows' brightness within 5 % and 1.3 % of the peak; colour within 0.03 and 0.015 in x, y | 64 wavelengths |
| Flare ghosts with QHQ coatings, Double-Gauss, 8, 16 and 32 wavelengths | blue ×2.1, +30 %, +10 %; uncoated within 1 % with 8 | 64 wavelengths |
| Traced bokeh kernels, 8 and 16 wavelengths (5 px average) | within 4.8 % and 2.2 % of the peak | 32 wavelengths |
| Traced lens PSF, Cooke triplet at 14°, 512² and 81 × 81 rays | Strehl within 1 %, RMS wavefront within 0.5 %, half the OPD step per pupil pixel | 256² and 41 × 41 rays |
| Mie, 10 µm droplets: first corona minimum | 1.83° | Fraunhofer 1.22λ/(2a) = 1.92° |
| FDTD wavelength in vacuum and in glass (n = 1.5), 16 cells per λ | 16.02, 10.56 cells | 16, 10.67 (numerical dispersion below 1.5 %) |
| FDTD double slit against the Huygens–Fresnel integral | RMS difference below 0.12, central fringe within 3 cells | 2-D Huygens–Fresnel |
| FDTD on the GPU (WebGPU, 32-bit) against the CPU, two slits and a lens with a point source, 900 steps | fields within 8 × 10⁻⁷ of the peak, intensity sums within 4 × 10⁻⁷, same step and sample counts | the CPU's `step()` |
| Black-hole image on the GPU (WebGPU, 32-bit) against the workers' `diskImage`, 17° and 80°, 1 and 2 × 2 rays | L1 difference 4 × 10⁻⁷ of the total, no pixel off by 1 % of the peak | `diskImage` |
| Lensed image on the GPU against the workers' `lensRows`, point mass, SIS and SIE with shear | within 1 of 255 levels, except a few pixels (at most 0.05 %) on the critical curves, where the magnification amplifies 32-bit rounding | `lensRows` |
| Portrait photograph: irradiance of a spherical light of angular radius a at the geometric terminator; background blur disc | sin a / 4; disc = planned c_bg | (cos θ + sin a)²/(4 sin a) at cos θ = 0; diameter 2r/px·mm = c_bg |
| Milky Way photograph: noise of one frame against the planned stack | √(signal + σ²)·√(1 + 1/N) | within 12 % of the measured difference between the two pictures |
| Pool caustics: depth where a wave h = A sin kx first focuses overhead sunlight; tangential apparent depth at 34° in air | n/((n − 1)Ak²) = 2.28 m for 4 mm, 30 cm waves; d cos³θa/(n cos³θw) | traced rays fold within 1 %; envelope of neighbouring rays within 10⁻⁶ |
| Halation: ring radius for a 125 µm base of index 1.65; share of Lambertian light beyond θc | 190.5 µm; cos²θc = 63.3 % | 2t tan(arcsin 1/n); returned share 67.4 % (Fresnel adds the part below θc) |
| Sky: vertical Rayleigh optical depth at 550 nm; air mass at 60–80° | 0.0973 (Bucholtz 1995); Kasten & Young (1989) | 0.0968; within 1.5 % (3 % at 85°, where refraction lengthens the real path) |
| Lens corrections: sampling of the corrected picture; a grid line after straightening | dr_d/dr_u and r_d/r_u | match numerical derivatives (10⁻⁸); the line stays in one pixel column from top to bottom |
| Infrared: foliage against sky; achromat focus | far brighter than the sky at 720 nm, far darker in the visible; F and C at one focus | ratio > 2 at 720 nm and < 0.2 in the visible; F–C difference < 10⁻⁹ mm; 850 nm 0.05–0.4 mm behind |
| Satellite trails: noise of the median and of a 3σ clip against the mean (51 Gaussian frames) | √(π/2) = 1.25; ≈ 1 | within 7 %; < 1.06; a one-frame outlier of 40σ: mean keeps 1/N, median and clip remove it |
| Stereo 3-D: orthostereo rig (b = e, f/s = V/S, C = V) | Z_p = Z, roundness 1, true size | exact at 1.5–40 m (10⁻⁹, roundness 10⁻⁴) |
| HDR displays: PQ (ST 2084) reference points | 100 nits → 0.5081 (10-bit code 520), 1000 nits → 0.7518 (769), 10 000 nits → 1; HLG knee 0.5 at E = 1/12, γ = 1.2 at 1000 nits | match (10⁻⁴; round trips 10⁻⁹) |
| LIGO: standard quantum limit and Kimble's crossover | h_SQL(100 Hz, 40 kg, 3994.5 m) = 1.83 × 10⁻²⁴ /√Hz; K = 1 at Ω = γ when I₀ = I_SQL; total ≥ SQL; f_ISCO(2.8 M☉) = 1570 Hz | match (10⁻¹²; f_ISCO 1 %) |
| Radial velocities: K and the photon-noise limit | K(Earth) = 8.95 cm/s, K(Jupiter) = 12.46 m/s, K(51 Peg b) ≈ 54 m/s (measured 56); σ_V of one Gaussian line against the analytic integral; Monte-Carlo scatter against σ_V | match (1 %; line 2 %; Monte Carlo within its 48-trial sampling) |
| Laser links: DSOC at 386 million km and LLCD at the Moon | 3.44 × 10⁻¹³ W/m² at Earth, beam 5426 km wide; 16.5 Mbit/s; LLCD slot ceiling 1.25 Gbit/s; PPM capacity against brute-force Poisson draws; erasure limit (1 − e^(−n_s)) log₂M; pointing loss against Monte Carlo | DSOC measured 8.3 Mbit/s (factor 2, with assumed efficiencies); LLCD 622 Mbit/s with a rate-½ code; capacity and pointing within 3 % and 1 % |
| Star trackers: centroids, counts and roll | Centroid of a bright σ = 1.5 px spot √(σ² + 1/12)/√S; N(<6.5) = 8150; mean distance in a unit square 0.3826; least-squares roll of 25 stars against Liebe's estimate; 15° on 1024 px with 0.1 px and 25 stars: 1.05″ and 10.5″ | Monte Carlo within 8 %; Bright Star Catalogue 9110 (11 %); (√2 + ln(1+√2))/6; rms distance n/√6 gives 6 % less, as expected (5 %); Liebe (2002) |
| Phase angle & sun glint | Disk-integrated Lambert and Lommel–Seeliger spheres at 0–135°; half Moon; mirror-direction glint; glint integrated over the hemisphere (U = 2 m/s, θs = 30°) | [sin α + (π−α) cos α]/π and 1 − sin(α/2) tan(α/2) ln cot(α/4) (0.002); 2.6 mag = ×11 (Allen); R/(4σ² cos²θs); Fresnel reflectance of flat water (5 %) |
| Zoom lens: parfocality and constant aperture | Focal length by ray trace and by ray-transfer matrices at 30.5–100 mm; back focus = f₄ (parfocal); afocal front; f = M·f₄; f/D_EP = N; compensator error δ moves the image by −(f₄/f₃)²δ at every focal length; chief ray through the stop | exact (10⁻⁹) |
| Pinhole camera: axis, transfer function and the sharpest hole (f = 100 mm, 550 nm) | I(0) = 4 sin²(πN/2) exactly; transfer function = Hankel transform of the pattern to 2·10⁻³; brightest centre per unit light at N = 0.742 (tan x = 2x), c = 1.72; half-light circle c = 1.50; MTF50 c = 1.38 | Fresnel diffraction; Rayleigh (1891): c ≈ 1.9 |
| Gaussian beam focused by a lens (633 nm, w₀ = 0.5 mm, lens 1 m away, f = 100 mm) | q-parameter and Self's formula agree to 10⁻¹²; waist 32.6 µm at 103.83 mm; Fresnel integral 1/e² radii at ±2 z′_R match to 2·10⁻⁴; power through a clear radius a is (πw²/2)(1 − e^{−2a²/w²}) to 1 %; largest focal shift f²/2z_R at s = f + z_R | Kogelnik &amp; Li (1966); Self (1983) |
| Laser guide star cone effect, structure-function integral | laser at the layer's height (α = 0): 1.032 (piston removed) and 0.133 (tilt removed) × (D/r₀)^{5/3}; random phase screens at α = 0.7 agree to within their 10 % scatter; σ² ∝ D^{5/3} | Noll (1976): 1.0299, 0.134 |
| Nulling interferometer: the Sun at 10 pc, 10 m baseline, 10 µm | Bracewell disc leak 1.25 × 10⁻⁵, quadrature against ½(1 − 2J₁(k)/k) to 10⁻⁹; line of four = sin⁶, X-array map antisymmetric; leak slopes 2 and 6; random piston/amplitude leak (δφ² + δa²)/4 within 4 %; delay-line leak sin²(π(1 − λ₀/λ)/2) = 14.6 % at 8 µm; Earth at 255 K with contrast 8.4 × 10⁻⁸ | Bracewell (1978); uniform-disc average; Planck's law |
| Sensor (red-dot) flare: binary phase grating, 4 µm pixels at 650 nm, filter 1 mm above the sensor | η₀ = cos²(φ/2), η±1 = (2/π)² sin²(φ/2) to 10⁻⁴, sinusoidal phase J_m² to 10⁻¹⁰; first order at 9.35°, landing 0.329 mm away (disc centroid within 1 %, energy within 0.2 %); dots separate exactly above N = p/λ = 6.15 | grating equation; Fourier coefficients of a thin phase element |
| Fresnel zone plate (40 zones, f = 100 mm, 550 nm) and Talbot carpet (20 µm grating) | focus N² = 1600 exactly: 1/π² (amplitude), 4/π² (phase) of a perfect lens; f ∝ 1/λ; paraxial self-image at 2d²/λ with correlation 1, half-period shift at z_T/2, I(z_T/4) = c₀² + (T − c₀)²; mean irradiance = Σ c_m² at every distance | Fresnel zones; Talbot (1836), Rayleigh (1881) |
| Haze: Rayleigh scattering and visual range | σ_R(532 nm) = 5.16 × 10⁻³¹ m²; β_R(550)/β_R(850) between λ⁴ and λ^4.2; clean-air visual range 341 km; contrast exactly 2 % at V; Ångström ratios; phase functions normalised; Rayleigh fully polarised at 90°; a distant ridge takes the horizon sky's colour | Bucholtz (1995): 5.168 × 10⁻³¹ m² (0.1 %); Koschmieder (1924) |
| Laser speckle: statistics, grain shape, averaging, edge | Contrast 1 and P(I > ⟨I⟩) = e⁻¹ for a rough surface; intensity autocovariance |2J₁(v)/v|² at 1–3 px (first zero 1.22λN); contrast 1/√M for 4 and 16 frames, 1/√2 for two polarisations; gamma law normalised with mean 1; coherent edge overshoot (1/2 + Si(π)/π)² = 1.187, none for incoherent light; OTF(NA/λ) = 0.391 | Goodman (1975, 2020); Gibbs: match (contrast 0.04–0.08 statistical; edge 0.015 on the grid) |
| Light field: disparity and refocusing | Centroid of a small card moves (D/N)(1 − b/b_z)/p microlenses per view (1.61, 0.57 and −0.50 at 0.45, 0.8 and 4 m); refocusing to its depth raises its peak; 69 of 81 views inside the round aperture; refocus range N·f#·p, N times an ordinary camera's | Ng et al. (2005): match (0.05 microlens) |
| Thermal focus shift: dn/dT of 14 SCHOTT glasses, air, Cassegrain | Relative dn/dT over +20…+40 °C at 1060 nm, e and g lines for N-BK7, F2, N-FK51A, N-PK52A, N-SF6, N-SF11, N-SK16, N-BAK4, N-LAK22, N-LASF9, N-BAF10, N-KZFS4, P-SK57, N-SF5; n_air − 1 = 2.771 × 10⁻⁴ at 15 °C, dn_air/dT = −0.93 × 10⁻⁶/K; air-to-vacuum shift f(n_air − 1)n/(n − 1); focus moves (m² + 1) × the secondary; homologous expansion keeps focus | SCHOTT TIE-19 (2023) Table 1: all 42 values within 0.06 × 10⁻⁶/K; Edlén (1953); exact |
| Microlensing: point lens, binary lens and finite sources | A(1) = 3/√5 = 1.342; uniform disk on the lens √(1 + 4/ρ²); signed magnifications of the five images sum to 1; equal masses give 3, 1 and 2 caustics at s = 0.6, 1, 2.5, boundaries 1/√2 and 2; planetary caustic at s − 1/s; contour integration against the exact single lens and a brute-force disk average near a caustic | Paczyński (1986); Witt & Mao (1994, 1995); Erdl & Schneider (1993); Han (2006): match (10⁻⁹–2 × 10⁻³; caustic crossing 0.6 %) |
| Airglow & zodiacal light: dark-sky zenith | 21.89 mag/arcsec² at solar minimum, 21.56 at maximum; van Rhijn factor 6.01 at the horizon; 60 S10 = 23.34, 220 S10 = 21.93 mag/arcsec² | Dark sky 21.9 (Leinert et al. 1998); Paranal V 21.6 at sunspot maximum (Patat 2003); 1/√(1 − (R/(R+h))²) |
| Dust on the sensor: specks on 1.5 mm of cover glass | Poisson–Arago spot: intensity 1 on the axis behind an opaque disc to 2·10⁻³; geometric cone 62.5 µm at f/16, centre loss (r/ρc)² = 64 % for 50 µm; deficit of every spot = the speck's area (2·10⁻³ geometric, 5 % with diffraction); a 50 µm speck at f/22 keeps 20 % at its centre with diffraction, 0 geometrically | Babinet; Fresnel diffraction |
| Surface scatter: 2 nm mirror, ℓ = 3 µm, 633 nm | TIS = (4πσ/λ)² = 3.94·10⁻⁴ for σ = 1 nm; simulated TIS = (gσ_rel)² to 1 %; specular share = exp(−(gσ)²) to 10⁻⁵ (smooth) and 0.1 % at gσ = 0.78; ring-averaged BSDF = g²·PSD(f)/λ² within 12 %; mirror/lens = 16 | Bennett & Porteus 1961; Davies 1954; Church, Jenkinson & Zavada 1979 |
| Total internal reflection: n = 1.5 and 1.51, N-BK7 and N-BAK4 at 550 nm | Fresnel reflectances equal the thin-film code below θc to 10⁻¹², 1 beyond; θc = 41.81° for n = 1.5; Fresnel rhomb: Δ = 45° at 48.6° and 54.6° (n = 1.51), maximum tan(Δ/2) = (n² − 1)/2n; air gap below θc = transfer-matrix thin film to 10⁻¹², beyond it decays as e^{−2κd}; Porro clipping starts at f/4.93 (N-BK7) and f/3.30 (N-BAK4) | Born & Wolf §1.5.4; Hecht; Court & von Willisen 1964 |
| Field flattener on the Hubble RC layout (±0.1°, d line) | Petzval sum with the flattener = (1 − k)·P to 10⁻¹²; traced Petzval surface (3z_s − z_t)/2 at the edge = h²P/2 within 1 %; a flat plate leaves the blur unchanged; traced distortion = Seidel S_V/(2n′u′) within 4 % at half field; focal-length change = thin-lens magnification f_F/(f_F + s) within 0.4 % | Petzval's theorem; Seidel sums (Welford) |
| EMCCD: gain register and photon counting | F² = 2(G−1)G^{−(N+1)/N} + 1/G equals the exact stage-by-stage moments to 10⁻¹² (1.975 at G = 300, N = 512); Monte-Carlo register: mean and F² within 3 % and 6 %; Erlang output normalised with mean nG, tail exact; photon-counting SNR → √(MS e^{−T/G}) at low light; simulated linear stack unbiased with variance F²(S + c)/M | Robbins & Hadwen 2003; Basden, Haniff & Mackay 2003 |
| Exposure metering (K = 12.5, C = 250) | Reflected and incident readings agree for a matte reflectance πK/C = 15.71 % at every illuminance; f/16 at 1/S equals the incident reading under 256C = 64,000 lx at every ISO; the rendering puts the meter grey at linear 0.18; a spot reading on a face of reflectance 0.3 is log₂(0.3/0.157) = 0.93 EV off the incident reading | ISO 2720:1974; Kodak E-4046 |
| 3:2 pulldown and display cadences | Cadence 3,2,3,2 (2.5 refreshes per frame), two of five interlaced frames mixed; NTSC 24000/1001 and 60000/1001; PAL speed-up 1/24 and 12 log₂(25/24) = 0.7067 semitone; tracked holds v·3/60 and v·2/60, double-flash images v/48 apart, 60p hold v/60; retinal profiles normalised | Poynton 2012 |
| Pointing jitter: Airy ⊛ Gaussian (σ in λ/D) | Encircled energy within 1.22 λ/D = 83.8 %; Strehl by FFT = radial integral to 2·10⁻³ (ε = 0 and 0.33); small-jitter slope π²/2; 1/(1 + π²σ²/2) within 0.5 % at 0.2 λ/D, 11 % high at 1 λ/D; drift and vibration peaks = 1-D averages of the Airy pattern | Born & Wolf §8.5; Olivier et al. 1993 |
| Blooming & smear | Blooming conserves charge and fills ⌊Q/Q_FW⌋ pixels (37 for 37,400 e⁻ in a 1,000 e⁻ well); overflow off the column ends is counted; frame-transfer smear = (t_tr/N)·(column sum − own pixel) exactly; the CCD frame totals light plus smear; anti-blooming, interline and CMOS never exceed the full well | Janesick 2001; Holst & Lomheim 2011 |
| Back-side illumination: absorbing transfer matrix on Green (2008) silicon | R + T + ΣA = 1 to 10⁻¹²; equals the lossless thin-film code when k = 0; bare-silicon Fresnel |(1 − ñ)/(1 + ñ)|²; Beer–Lambert in an index-matched slab; the depth profile integrates to the layer's absorptance; α within 0.5 % of Green's table (1/α = 1.56 µm at 550 nm); quarter-wave coating ((n_Si − n²)/(n_Si + n²))²; fringes Δλ = λ²/2nd (0.70 nm at 1000 nm for 200 µm, as Groom et al. 2017 state) and period λ/2n in thickness; band average over 20 fringes = incoherent sum within 0.005 |
| Polarisation aberrations: Jones pupils of a singlet and a fold mirror | Oblique Fresnel = `thinfilm.js` (uncoated and coated) and `bsi.js` (metal) to 10⁻¹²; perfect conductor gives J = 1; singlet angles = the 3-D trace; leak ½(τp − τs) sin 2φ, none along the axes, ∝ 1/N⁴; ghost energy = pupil mean of \|J_yx\|² (Parseval); fold leak = \|1 − r_p/r_s\|²/(16 N² tan² β) within 3 %; Breckinridge et al. 2015 (f/8, 45° Al at 800 nm): retardance 0.150 rad (0.151), diattenuation 0.049 (0.050), x–y image shear 0.615 mas (0.625), ghost peak 1.2·10⁻⁵ (about 10⁻⁵), x image 10 % brighter (9 %) |
| Floating elements: Double-Gauss f/3 from a finite object | Paraxial conjugates m and Newton's x′ = f m to 10⁻⁹; a 10 km object traces like the infinite-conjugate path to 2·10⁻⁴ mm; the cam is zero at infinity, monotonic and a local optimum (±0.25 mm worse) and keeps the doublet's rim clear of the stop; rms blur 6.9 µm at infinity, 44.6 µm at 1 : 5 moved whole, 10.3 µm floated; the corner's tangential focus 0.68 mm in front of the sagittal moved whole, under 0.2 mm floated |
| Lens hood: 50 mm f/2 on full frame, hood base 3.4 mm beyond the beam, 10° flare | longest round hood (R₀ − a)/(tan θ_diag − tan β) = 13.4 mm, from the traced limit to 1 %, corners clear just below it and cut above; lit share of a cylinder's front glass within 4·10⁻³ of the circle-overlap closed form; the 40 mm petal hood clears every frame point and shades better than the round hood that fits | geometry |
| Aspheres & sine condition: f = 100 mm, f/2.5 singlets | plano-hyperbolic (k = −n²): spherical aberration < 10⁻⁹ mm, OSC 0.0561 at the rim = traced sagittal coma ÷ image height to 2·10⁻⁴; bent one-conic aplanat: LA within ±15 µm, OSC < 10⁻⁴, shape factor 0.805 (thin-lens coma-free 0.828); flat-first sphere's coma within 15 % of the hyperbola's; plano-convex: LA −4.53 mm (−18.6 mm flat side first); aplanatic points of a sphere: image at −nR to 10⁻⁹, n sin u / sin u′ = n² | Abbe (1873); Conrady (1929) |
| Waveplates: quartz and MgF₂ at 589 nm; zero-order and achromatic quarter-wave plates | n_o/n_e 1.5442/1.5533 (quartz), 1.3777/1.3895 (MgF₂); a zero-order quartz plate for 550 nm is 15.0 µm; the quartz + MgF₂ achromat stays within 0.03 waves of ¼ from 420 to 680 nm; polariser + λ/4 gives |S₃| = 1; mirror leak cos²Γ; beam splitter Rp at 0°, Rs at 90° behind a linear filter, (Rs + Rp)/2 behind a circular one; Rp = Rs² at 45° | Ghosh (1999), Dodge (1984); Jones (1941) |
| Contrast sensitivity: Barten 1999 | the model and its helpers (optical MTF, pupil, σ, trolands, angular extent) equal the colour-science reference values to 10⁻¹²; at 100 cd/m² and 10°: peak 682 at 3.23 c/deg (0.147 %), full-contrast limit 48.5 c/deg; acutance of a linear ramp ΔD/a² | Barten (1999); colour-science `barten1999` tests |
| Purkinje shift: S/P ratios and mesopic photometry | D65 2.46, illuminant A 1.41, high-pressure sodium 0.56, low-pressure sodium 0.22; V′ peak 507.2 nm, V peak 555.0 nm; MES2 by bisection equal to the CIE fixed-point iteration, L_mes = L_p for S/P = 1; ColorChecker red : blue 1.89 in daylight vision, 0.736 adapted to 0.1 cd/m²; the largest MES2 solution equals the CIE iteration over 671 inputs (one with three solutions) | CIE 191:2010; CIE 1951 V′(λ) |
| Green flash: refraction traced through a standard atmosphere (10 °C, 1010 hPa) | 33.8′ at the horizon, 24.0′ at 1°, 5.29′ at 10° against Bennett's 34.5′, 24.3′, 5.39′ (within 3.5 %); (n − 1) tan z within 1 % at 45°; Bouguer's invariant kept to 2 × 10⁻⁷; air mass along the traced ray within 2 % of the spherical air mass; green image 15.4″ above red at the horizon, green last light 13.5″ (≈ 1 s) | Bennett (1982); Edlén (1966) |
| Mirages: gradient at which a level ray curves like the Earth; ship hidden at 20 km from 3 m in standard air | 0.129 K/m at 15 °C; 11.4 m | κ = 1/R_E exactly; ray tracer within 0.15 m of (L − √(2R′z₀))²/(2R′), R′ = R_E/(1 − k) |
| Black hole: capture threshold, weak-field deflection at b = 100M | 3√3 M; 0.04122 rad | 3√3 M; 4/b + 15π/4b² + 128/3b³ = 0.04122 |
| Shadow of M87* (6.5 × 10⁹ M☉, 16.8 Mpc) | 39.7 µas | EHT ring 42 ± 3 µas (the ring lies just outside the shadow) |
| Autofocus defocus blur, 50 mm f/2 at 2 m, subject 3 m; 200 mm f/2, 0.6 m ↔ 10 m | 213.675 µm; 31.973 mm and 47.000 mm, half-pupil shift 0.424 A Δv/v | Thin-lens similar triangles, b = A\|Δv\|/v(u), and a ray trace through both pupil halves |
| FDTD grid wavelength, λ = 8 cells in glass of n = 2 (S = 0.5) | 3.509 cells, measured in the simulation within 0.2 % | Yee dispersion relation π/asin(n sin(πS/λ)/S) = 3.509205 (continuum λ/n = 4) |
| Transit occultation, uniform star, z = 0…1 + k, k = 0.01…1.83 | 1 − F equals the circle overlap / π to 10⁻⁸; full coverage exactly 0 | Analytic area of overlap of two circles |
| Transit SNR, box of depth δ, n exposures | δ/√(σ_w²/n + σ_r²) | Pont, Zucker & Queloz (2006) |
| Mie intensity i(θ), x = 100–2000, m = 1.333 (and 1.3363 at 505 nm), θ = 180°, 179.5°, 175°, 165°, 142°, 138°, 90°, 30° | agrees to 10⁻⁸ (backscatter at x = 2000: 24 850.349) | Independent 40-digit Bohren–Huffman calculation (ψ_n by Miller recurrence); SciPy values of the validation report (#208) |
| Page–Thorne disk flux, radial bracket at r = 7, 10, 20, 60 M | equals ∫ (t² − 6)/(t² − 3) dt from √6 to √r to 10⁻⁹; vanishes quadratically at the ISCO | Page & Thorne 1974, Schwarzschild limit (log coefficient √3/2) |
| Bench: traced prism deviation, N-SF11 at 60° incidence (450 / 550 / 650 nm) | 72.261° / 67.639° / 65.564° | i + arcsin(n sin(A − r₁)) − A, same to 10⁻⁶° |
| Bench: ball lens paraxial focus (N-BK7, R = 0.6) | 0.8802 | nR/(2(n − 1)) = 0.8805 |

---

## ⚠️ Approximations and limits

Every page states its model's assumptions. The main simplifications are:

| Lab | Approximation | Consequence |
|---|---|---|
| Ray tracer (PSF) | Scalar Debye integral over the exit-pupil reference sphere, pupil sampled in direction cosines from the image point | Fresnel losses and the obliquity factor neglected; the pupil map is a least-squares quartic |
| Flare | Real-ray ghosts at 8 wavelengths on a 33 × 33 ray grid (up to 32 wavelengths when the sun rests; the paraxial ghosts integrate R<sub>i</sub>R<sub>j</sub> over each band); diffraction at the iris only in the source's starburst | Fresnel ringing at ghost edges treats each edge locally as a straight knife edge in a purely defocused wave (none within 10 waves of focus); ghosts below 10⁻⁶ of the source irradiance are skipped |
| Bokeh | Geometric optics for the scene kernels; FFT diffraction of the traced pupil for single small disks | Scene disks have no Fresnel ringing; drawn on a 3 × 3 grid of field positions; dispersion of the OPD neglected in the diffraction panel |
| Depth of field, tilt-shift | Thin-lens model; exact disk kernels, blended between 11 radii in tilt-shift | Blur radius interpolated between stack levels in tilt-shift; disks above r = 8 px blurred at reduced resolution (edge softer by ≤ r/4 px) |
| Noise | Representative sensor constants (1800 e⁻/µm², QE 0.5) | Trends exact; absolute values illustrative |
| Seeing | Single frozen-flow layer; screens periodic over 8D | One seam per 8D of travel |
| Spectroscopy | Gaussian (seeing) star in a long slit; slit and diffraction widths added in quadrature; scalar blaze theory; illustrative line strengths (17 solar lines); integral-field units in their own laboratory |
| Integral-field spectroscopy | Flat sky continuum without OH lines, subtracted exactly; Gaussian seeing, the same at every wavelength; no atmospheric dispersion, slicer diffraction or cross-talk, flat-field or wavelength-calibration errors; moments, not profile fits | Velocities and widths as good as the noise allows; maps illustrative of a typical disk | No Wood anomalies or polarisation; absolute line depths illustrative |
| Wavefront sensing | One turbulent layer (L₀ = 25 m); modal mirror; centroid windows placed on the noise-free peak; no aliasing term in the analytic budget | Open-loop RMS below the pure Kolmogorov value; no anisoplanatism or multi-conjugate effects |
| Colour science | Camera sensitivities are representative Gaussian filter models with an IR cut, not measured products; 10 synthetic patches extend the 14 CIE samples; TM-30 on a 5 nm grid with CCT by direct search instead of Ohno's method (within 0.5 K); TLMF normalises the second light's luma on linear camera signals (the document does not say where); TLCI checked externally only against one meter near the top of the scale and the document's example | Absolute ΔE values are illustrative; trends (Luther residual, metamerism, WB errors) are exact for the models |
| Pool caustics | Geometric optics (no diffraction at the caustics), a point-like Sun, gentle waves, a flat floor; no light reflected back from the floor | Lines stay sharp at any depth; no bubbles or breaking waves |
| Halation | One bounce in a clear base, Lambertian scattering in the emulsion, fixed per-layer weights; the filter's halo is a single exponential | No softening on the way back, no film-specific spectral data |
| Sky colours | Single scattering only (the sky near the horizon and in twilight comes out too dark), one aerosol type, an approximate ozone band, no refraction | No clouds, no multiple scattering, no polarisation here (see Polarisation) |
| Lens corrections | Radial distortion only (no decentring), bilinear resampling, no sharpening after correction, shot and read noise only | Cameras' own profiles and sharpening differ |
| Infrared & UV | Representative spectra, not measurements; ideal filter edges; one thin achromat for the focus | Real cameras' infrared colours depend on their dyes and processing |
| Satellite trails | Gaussian noise, frames already aligned, trails straight and uniform | No flares or tumbling satellites, no frame registration |
| Stereo 3-D | Central seat, eyes 65 mm apart, parallel cameras; comfort limits are rules of thumb | No off-axis seats, no keystone of toed-in rigs |
| HDR displays | Grey scale only (HLG's OOTF applied to luminance), zero black level, no tone mapping beyond a display's peak; visibility of steps judged against a fixed 1 % rather than Barten's full model | No dithering, noise or display EOTF deviations |
| LIGO | Quantum noise only (no seismic, suspension or coating thermal noise), lossless squeezing, tuned signal recycling; optimally oriented Newtonian inspiral without merger, ringdown or redshift | Ranges are upper bounds; real detectors are 1.5–2× less sensitive in the middle band |
| Radial velocities | Synthetic line list, flat continuum and equal signal-to-noise ratio in every pixel; photon noise only (jitter added by hand); circular orbits with sin i = 1 | No telluric lines, blaze, calibration or activity models |
| Laser links | Average losses with fixed efficiencies (optics 0.5 at each end, detector 0.5, zenith sky 0.9); far field taken as Gaussian; capacity with a 1 dB code gap; no modem or code-rate limits | No clouds, scintillation, beam wander, point-ahead or daylight sky model |
| Star trackers | Mean star counts (within a factor of two) and a Sun-like colour; fixed dark current and full well; plain centre of mass without threshold or S-curve calibration; smear along one axis | No stray light (Sun, Earth, Moon), lens distortion, radiation hits or identification algorithm |
| Phase angle & sun glint | Uniform spheres without atmosphere; Lommel–Seeliger without roughness or opposition surge; isotropic Cox–Munk slopes without shadowing, foam or light from below the surface | Island and the sea's colour illustrative; each picture exposed for its brightest point |
| Zoom lens | Thin groups, paraxial, object at infinity, no aberrations (which in real zooms vary with focal length and dominate their design); one compensator | No focusing group motion, no floating groups, no breathing |
| Pinhole camera | Scalar Fresnel diffraction near the axis, a thin opaque sheet, one wavelength per colour, the chart treated as on the axis | No obliquity or thickness of the hole off axis, no cos⁴ fall-off, no film grain |
| Gaussian beams | Paraxial scalar optics, thin aberration-free lenses, one wavelength; M² beams as their embedded Gaussian | No higher-order or multimode profiles, no thick lenses or aberrations |
| Laser guide stars | Kolmogorov turbulence in two thin layers, a point-like laser spot, tilt from a natural star, Strehl from e^{−σ²}; the cone effect alone | No sodium-layer thickness, spot elongation, tomography with several lasers, or other AO errors |
| Nulling interferometry | Monochromatic, scalar, matched single-mode beams; a uniform stellar disc; leaks from the star's size, the phase shifter and random errors added as independent terms; blackbody spectra | No zodiacal or exozodiacal dust, photon noise, null fluctuations or polarisation; no beam combiner or fibre model |
| Sensor (red-dot) flare | Scalar thin-element orders of a paraboloidal microlens, one reflection at the sensor and one at the filter, light arriving around the normal, model filter edge (n_eff = 1.7) and pixel sensitivities | Absolute brightness rests on model reflectances; no polarisation, no colour-filter (2p) orders, no lens ghosts |
| Zone plates & Talbot | Scalar diffraction of a plane wave of one wavelength, paraxial zone radii, thin ideal zones and bars, an infinite grating with 40 orders at most | No zone-placement errors, finite grating or partially coherent light |
| Haze | Uniform horizontal air, single scattering, sunlight not dimmed before scattering, unpolarised aerosol; illustrative sky above the horizon and ridge lighting | No clouds, multiple scattering, humidity growth of aerosols or temperature inversions |
| Laser speckle | Scalar, aberration-free round pupil; surface heights uncorrelated between pixels, no shadowing or multiple scattering; Abbe source points half a cut-off apart (partly correlated patterns); fully random diffuser | Subjective speckle only (seen through a lens); no wavelength diversity, no photon noise |
| Light field | Ideal microlenses matched to the main lens, no diffraction or crosstalk between microlenses; one ray per pixel (no anti-aliasing); flat cards without lighting; refocusing without the magnification change | No focused (plenoptic 2.0) layout, no depth estimation from the views |
| Thermal focus shift | Uniform temperature (no gradients), thin lenses in contact, on-axis paraxial telescope; typical expansion coefficients for mount materials; crystals with a single dn/dT | No mount stresses, no glass-to-metal bonding, no focusing mechanisms or refocusing |
| Microlensing | Straight-line motion, one planet, no orbital motion, no parallax and no blended light; photon noise only; Δχ² against the single lens of the same parameters (no refit), so it overestimates detections | No terrestrial-parallax or space-parallax masses, no binary sources, no free-floating planets |
| Airglow & zodiacal light | V band; uniform airglow layer without waves or night-to-night changes; zodiacal light without seasonal or colour changes; atmospheric scattering of sky light ignored | No starlight, Milky Way, Moon or light pollution |
| Mirages | Horizontally uniform, steady air; one wavelength; dry air; smooth model profiles | No shimmer, no tilted or moving layers (the green flash has its own laboratory) |
| Dust on the sensor | Opaque round specks, a uniform cone of light along the axis, scalar Fresnel diffraction, five wavelengths | No chief-ray angle, microlenses or pixel size; no scattering by front-lens dust |
| Surface scatter | Scalar thin phase screen with the phase set by the angle of incidence; Gaussian heights with an exponential autocorrelation; one 512² patch 128 wavelengths across | No polarisation or reflectance factor Q; the cos θs of Rayleigh–Rice is replaced by cos θi; light sent into evanescent directions is not redistributed; periods longer than the patch are left out |
| Total internal reflection | Plane interfaces, one wavelength (550 nm), Porro faces exactly at 45°, the s/p split of each prism along x and y | No coatings, absorption or housing vignetting; skew rays' polarisation rotation neglected; the side view traces one plane |
| Field flatteners | Exact ray tracing of the Hubble mirrors as designed plus a hypothetical plano-concave flattener; three wavelengths; the flat sensor at the best green-light focus averaged over the field | No central obstruction, diffraction or pixels in the spots (the Airy circle is drawn for scale); one flattener element, uncoated |
| Electron-multiplying CCDs | Erlang outputs for every number of input electrons; equal quantum efficiency for all cameras; no dark current; read noise neglected for outputs of one or more electrons in photon counting | No charge-transfer inefficiency, saturation or gain ageing; one register of 512 stages |
| Exposure metering | Matte surfaces in illustrative scenes; meters averaging luminance linearly (Gaussian centre weighting, a 3 % spot); a JPEG-like rendering with the metered grey at sRGB 118 | No evaluative (multi-zone) metering, flare or vignetting; scene reflectances and lighting are chosen, not measured |
| Frame-rate conversion | Perfect smooth pursuit; box-shaped camera exposure; ideal hold (or half-refresh flash for the projector); the retina integrated over one cadence cycle | No temporal response of the eye, display response time or motion interpolation; the NTSC 0.1 % slow-down is not in the pictures |
| Pointing jitter | Circular apertures (JWST's segments approximated by a circle); one wavelength; exposures long enough to average the motion; a 256² grid of 0.06 λ/D | No short-exposure freezing, no jitter spectrum or guiding loop, no detector pixels |
| Blooming & smear | Spill only along the column, alternately up and down; uniform transfer; leakage smear a fixed fraction; Gaussian stars; no noise | No sideways or serial-register blooming, no shutter timing, no charge-transfer inefficiency |
| Back-side illumination | Normal incidence; Green's 300 K constants; every charge freed in the collecting depth counted; the oxide stack of a front-illuminated pixel as two incoherent surfaces; an invented smooth thickness map; a geometric square spot for the microlens | No colour filters, diffusion or recombination in the bulk, oblique-incidence optics in the silicon, deep trench isolation or microlens shift; real colour pixels reach 50–60 % |
| Polarisation aberrations | A star on the axis at 550 nm; the singlet's scalar aberrations left out, ideal-lens focusing angles; bare metals; transverse field components only | No oxide or overcoat on the metals, no stress birefringence, no off-axis field, no longitudinal field of very fast cones |
| Floating elements | One wavelength (587.6 nm) for the spots; full f/3 aperture, no vignetting; geometric spots about their centroids; one common image plane for three field points; the floating travel solved for this lens on that merit | No diffraction, distortion or vignetting in the merit; no manufacturing tolerances; one floating group only |
| Lens hoods | Straight rays; the lens reduced to its front glass and entrance pupil; flare represented by the lit share of the front glass | No light scattered inside the hood, no ghost tracing through the lens (see the flare laboratory) |
| Aspheres & the sine condition | One wavelength, exact geometrical rays, Airy disc for scale only; the aplanat is solved for the page | No diffraction in the spot diagrams, no manufacturing tolerances |
| Waveplates & circular polarisers | Ideal polarisers, normal incidence, no reflections inside the plates, a bare-glass beam splitter, room temperature | No angle or temperature dependence of retardance, no real AF-module coatings |
| Contrast sensitivity & Mach bands | Barten's model with his standard constants, a square field, foveal achromatic static gratings; illustrative centre–surround field for Mach bands | The screen's luminance, gamma and pixel size are taken from the controls, not measured; no temporal or chromatic CSF |
| Purkinje shift | CIE 191:2010 MES2 with the CIE's a and b (largest solution); adaptation to the scene's average luminance; Bradford adaptation to the light's white; chroma scaled by m as a display device | No colour-appearance model, no mesopic hue shifts, no foveal (rod-free) vision |
| Green flash | Spherically stratified dry air, a standard lapse rate with a surface layer and an optional inversion; three traced wavelengths interpolated in n − 1; blackbody Sun with limb darkening; exposure scaled to the brightest point | No turbulence or diffraction, no twilight sky, the Sun's motion at the equinox |
| Stacking | Gaussian approximation to the Poisson noise of each pixel; perfect calibration and alignment; one broad band | No colour, flat-field errors or satellite trails |
| Field-dependent PSF | Third-order (Seidel) aberrations for the PSFs; exact real rays (28 Zernike terms, full circular pupil) for the field maps of Hubble and a centred, unfolded three-mirror anastigmat; secondary misalignment only; monochromatic scalar FFT PSFs, centred (no distortion or pointing); detector flat or on the medial surface | No PSFs from the traced wavefronts, off-axis or folded three-mirror designs, segment or polishing errors |
| Starshade | Scalar Fresnel diffraction; azimuthally averaged transmission for the profiles and the wide map, the exact binary outline (edge integral) over the aperture; three kinds of petal error and a random edge ripple with a power-law spectrum or independent 1 m edge segments with the errors of a published budget, to first order in their size; point star | The sunlit edge is a perfectly conducting parabola, scaled to a partly reflecting edge by an estimate (exact for full reflectance and for a knife edge); of the published budget only the edge segments' offset, tilt and waves (no structure, deployment or thermal errors); no petal thickness or vector effects |
| Lucky imaging | Single frozen screen, monochromatic, no photon or read noise, selection on the true Strehl | Real selection uses a noisy reference star; anisoplanatism ignored |
| ADC | Plane-parallel refraction (≈ 1 % below z = 70°), dry air, thin prisms; Gaussian seeing ∝ λ^−0.2 | No water vapour, curvature or ADC aberrations |
| Detectors | One trap species with exponential release (real CTI depends on signal level); illustrative persistence law | Flux dependence of CTI and detector-specific persistence not modelled |
| Interferometry | Noise-free, perfectly calibrated visibilities on a 128² grid; Högbom CLEAN only | No atmospheric phase, closure quantities or regularised imaging |
| Virtual production | Fundamental and low harmonics of a separable LED grid; single-pulse PWM, no scan multiplexing | Real walls add multiplexing and colour sub-pixel structure |
| Film | Representative B&W emulsion (layers of opaque grains, threshold of 2 photons); no development chemistry or dye clouds | Granularity values illustrative (≈ 3× real films) |
| Eye | Paraxial schematic eye with homogeneous media; population-typical aberrations; monochromatic 555 nm MTF | Individual eyes and the gradient-index lens differ |
| Shake | Angular motion only (no translation or roll); model spectra rather than measured CIPA waveforms | Gains are representative of, not certified to, CIPA DC-011 |
| HDR | Static scene (no ghosting from motion); linear sensor response; Reinhard global operator only | Real merges must align frames and handle moving objects |
| Cinema | Anamorphic scene drawn from analytic blur sizes (not ray-traced); internal-focus breathing from a two-thin-lens paraxial model; streak shape phenomenological, colour from thin-film theory | Real anamorphics add mumps, astigmatic bokeh edges and field-dependent squeeze |
| Panorama | One paraxial entrance pupil per frame (no pupil aberration); stitcher assumes pure rotation and does not re-align | Fisheye pupil walk not modelled |
| Macro | Unit focusing by extension (no floating elements); diffraction as a Gaussian with the Airy core's width at 550 nm; perfectly aligned focus stack | Internal-focus macro lenses change f and m<sub>p</sub> with distance; no Airy rings in the crop |
| Polarisation | Single Rayleigh scattering in a flat atmosphere (peak DoP set by a slider); specular water with sine-wave ripples; grey pebbles; no aerosols or ozone. Photoelasticity: plane stress, dispersion-free retardation | No neutral points (Arago, Babinet), no sun aureole; underwater light scattering ignored; no colour dispersion of the isochromatics |
| Coronagraph | Monochromatic, idealised hard-edged masks | Classic Lyot contrast (~10⁻⁶) rather than state-of-the-art designs |

---

## 💻 Browser support and performance

| | Chrome / Edge | Firefox | Safari |
|---|---|---|---|
| All laboratories | ✅ | ✅ | ✅ |
| Blur in DoF and tilt-shift (in-house disk kernel, no `ctx.filter`) | ✅ | ✅ | ✅ |

The heavier pages run 256²–512² FFTs or ray-cast hundreds of thousands of rays per update: seeing (animated), coronagraph, tilt-shift, PSF and projection. They are fluid on a modern desktop and slower on older phones. Computations run in Web Workers and are debounced while you drag sliders.

---

## 🗺 Roadmap

Completed and planned milestones are tracked in **[ROADMAP.md](ROADMAP.md)**, together with the October 2026 audit that motivates them:

| Milestone | Focus |
|---|---|
| ✅ **v1.1** | Tests, CI, GitHub Pages, Safari-safe blur, shareable URLs, mobile controls, accessibility |
| ✅ **v1.2** | Faster FFT, cached rasters, compute worker, real-time browser testing, PR-based releases |
| ✅ **v1.3** | Aspheres, prescription editor and `.zmx` import, Seidel sums, field curves, vignetted PSF |
| ✅ **v1.4** | MTF across the field, damped-least-squares optimiser, Monte-Carlo tolerancing |
| ✅ **v1.5** | Real-ray flare ghosts, bokeh traced through the lens, exact disk blur, diffraction of small disks |
| ✅ **v1.6** | Polarisation (Stokes-vector scene, photoelasticity, OLPF), macro & magnification, colour science (CRI, camera colour, metamerism) |
| ✅ **v1.7** | Wavefront sensing and closed-loop AO (Shack–Hartmann, pyramid), spectroscopy (gratings, prisms, échelle), MIT licence |
| ✅ **v1.8** | Panorama, anamorphic & cinema lenses, filters & HDR, camera shake, the human eye, film & grain, virtual production |
| ✅ **v1.9** | Interferometry & aperture synthesis, detector physics, atmospheric dispersion & ADC, lucky imaging, stacking, starshade, field-dependent PSF |
| ✅ **v1.10** | Catalogue explorer: groups, details and a worked example for every entry |
| ✅ **v1.11** | From simple to exact: plain idea, rule of thumb and full model on every page; glossary; Start-here path |
| ✅ **v1.12** | Missions: Milky Way, Jupiter, portraits, eclipses, LED sets, choosing gear, satellite design, exoplanet imaging, security and drone surveys |
| ✅ **v1.13** | New laboratories: lighting, exoplanet transits, Earth observation, underwater, narrowband filters, autofocus, computational photography |
| ✅ **v1.14** | Underwater, narrowband filters, autofocus, computational photography |
| ✅ **v1.15** | Test your own gear, real equipment presets, misconception checks, real images explained |
| ✅ **v1.16** | Learning platform: guided tours, exercises with checked answers, export, embed mode, installable offline app |
| ✅ **v1.17** | Lens design in depth: Tessar, Petzval, telephoto, retrofocus and Biogon; mirrors, Hubble and a JWST-style three-mirror anastigmat; exact off-axis diffraction pupil |
| ✅ **v1.18** | 431-glass SCHOTT, OHARA and CDGM catalogue with a glass-map picker, decenter and tilt tolerancing, interface in German, French and Spanish |
| ✅ **v1.19** | Controls, readouts and captions in German, French and Spanish; parallel ray casters and a streamed seeing animation (no more freezes while dragging) |
| ✅ **v1.20** | 3-D views (WebGL 2): skew rays through real lenses, wavefront and PSF reliefs, electric field and Poincaré sphere, Scheimpflug planes |
| **v2.0** | Translated explanations |

---

## 🤝 Contributing

Contributions are welcome: new laboratories, more lens prescriptions, validations against measured data, translations and performance work. See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the workflow (branches, PRs, CI, changelog), how to add a laboratory, and the style rules. Issues have templates for bugs, **physics or accuracy errors** and new laboratories.

In short: branch from `main` → `npm run ci` → pull request → green CI (`check`, `test`, `smoke`) → squash-merge.

---

## 🏷 Versioning and releases

Version **1.121.0** · [all releases](https://github.com/iiogurt/Optica_Viva/releases) · [changelog](CHANGELOG.md)

The project follows [Semantic Versioning](https://semver.org/): a new laboratory or capability is a **minor** release, and fixes and documentation are **patch** releases. `main` is protected: every change, including the version bump, arrives through a pull request with green CI, and releases only push a tag.

```mermaid
flowchart LR
    A["feature PRs<br/><sub>entries under [Unreleased]</sub>"] --> B["release.sh prepare X.Y.Z"]
    B --> C{"checks + tests"}
    C -- fail --> X["❌ abort"]
    C -- pass --> D["branch release/vX.Y.Z<br/><sub>date CHANGELOG · bump versions</sub>"]
    D --> E["release PR"] --> F{"CI green"} --> G["squash-merge to main"]
    G --> H["release.yml runs<br/>release.sh publish X.Y.Z"] --> I["GitHub release + tag (REST)"]
```

---

## 📚 References

<details>
<summary>Primary literature behind the simulations</summary>

- M. Born & E. Wolf, *Principles of Optics*, 7th ed., Cambridge University Press (1999).
- J. W. Goodman, *Introduction to Fourier Optics*, 4th ed., W. H. Freeman (2017).
- W. T. Welford, *Aberrations of Optical Systems*, Adam Hilger (1986).
- V. N. Mahajan, *Optical Imaging and Aberrations*, SPIE Press (1998–2011).
- R. Kingslake & R. B. Johnson, *Lens Design Fundamentals*, 2nd ed., Academic Press (2010).
- W. J. Smith, *Modern Optical Engineering*, 4th ed., McGraw-Hill (2008).
- H. A. Macleod, *Thin-Film Optical Filters*, 5th ed., CRC Press (2018).
- R. J. Noll, "Zernike polynomials and atmospheric turbulence", JOSA 66, 207 (1976).
- D. L. Fried, "Optical resolution through a randomly inhomogeneous medium", JOSA 56, 1372 (1966).
- R. G. Lane, A. Glindemann & J. C. Dainty, "Simulation of a Kolmogorov phase screen", Waves in Random Media 2, 209 (1992).
- J. D. Schmidt, *Numerical Simulation of Optical Wave Propagation*, SPIE Press (2010).
- M. B. Hullin et al., "Physically-based real-time lens flare rendering", ACM TOG 30(4), 108 (2011).
- H. S. Malvar, L.-W. He & R. Cutler, "High-quality linear interpolation for demosaicing of Bayer-patterned color images", ICASSP (2004).
- J. R. Janesick, *Photon Transfer: DN → λ*, SPIE Press (2007).
- R. Kormann, P. Schneider & M. Bartelmann, "Isothermal elliptical gravitational lens models", A&A 284, 285 (1994).
- B. Lyot, "The study of the solar corona and prominences without eclipses", MNRAS 99, 580 (1939).
- H. M. Merklinger, *Focusing the View Camera* (1996).
- I. H. Malitson, "Interspecimen comparison of the refractive index of fused silica", JOSA 55, 1205 (1965).

Each laboratory page lists its own additional references.

</details>

---

## 🙏 Acknowledgements and licence

- [KaTeX](https://katex.org/) 0.19.1 (MIT licence) is vendored in `vendor/katex/` with its licence file and checksums.
- The typefaces [Fraunces](https://github.com/undercasetype/Fraunces), [Inter](https://github.com/rsms/inter) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) (SIL Open Font License 1.1) are vendored in `vendor/fonts/` with their licence files and checksums.
- CIE colorimetric tables (1931 observer, daylight, illuminants, test colour samples) were generated from the [colour-science](https://github.com/colour-science/colour) datasets (BSD-3-Clause).
- Glass data from SCHOTT AG optical glass data sheets; the SCHOTT, OHARA and CDGM catalogue in `js/lib/glasscat.js` comes from the makers' Zemax catalogues via the [refractiveindex.info database](https://github.com/polyanskiy/refractiveindex.info-database) (CC0). Lens prescriptions follow classic textbook forms (Cooke triplet, Double-Gauss); the Biogon is Example 2 of US patent 2,721,499 (Bertele, 1955).
- Colormap polynomial fits after M. Zucker; matplotlib colormaps by S. van der Walt and N. Smith.

**Licence:** [MIT](LICENSE) © 2026 iiogurt. Third-party components keep their own licences (KaTeX: MIT; CIE tables derived from colour-science: BSD-3-Clause); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

<div align="center">
<sub>Made with light, Fourier transforms and Snell's law · <a href="https://github.com/iiogurt/Optica_Viva">github.com/iiogurt/Optica_Viva</a></sub>
</div>
