// Optica Viva — router and module registry.
import { h, resetUrlState, bindUrlParam, withEmbed } from './lib/ui.js';
import { ladder, misconception } from './lib/page.js';
import { loadExplanation } from './lib/explain.js';
import { CHECKS } from './lib/misconceptions.js';
import { glossary } from './lib/glossary.js';
import { tours } from './lib/tours.js';
import { exercises } from './lib/exercises.js';
import { t, loadLocale, pickLang, setLang, LANGS, lang } from './lib/i18n.js';

// Laboratories that are implemented; the rest show an 'under construction' notice.
export const READY = new Set(['home', 'floating', 'polab', 'bsi', 'bloom', 'jitter', 'pulldown', 'metering', 'emccd', 'flattener', 'tir', 'scatter', 'dust', 'hood', 'aplanat', 'waveplates', 'csf', 'purkinje', 'greenflash', 'nulling', 'sensorflare', 'zoneplate', 'lgs', 'gaussbeam', 'pinhole', 'ifu', 'zoom', 'haze', 'speckle', 'lightfield', 'thermal', 'microlensing', 'nightsky', 'glint', 'startracker', 'lasercom', 'rv', 'ligo', 'hdrdisplay', 'stereo', 'trails', 'irphoto', 'corrections', 'sky', 'halation', 'caustics', 'mirage', 'bench', 'blackhole', 'waves', 'atmospheric', 'gallery', 'gear', 'computational', 'autofocus', 'filters', 'underwater', 'mission-survey', 'mission-exoplanet', 'mission-satellite', 'mission-choose', 'mission-led', 'mission-eclipse', 'mission-portrait', 'earthobs', 'transits', 'lighting', 'mission-milkyway', 'mission-jupiter', 'foundations', 'raytracer', 'dof', 'psf', 'zernike', 'chromatic', 'sensor', 'projection', 'mtf', 'bokeh', 'flare', 'seeing', 'lucky', 'wfs', 'spectro', 'interferometry', 'detectors', 'adc', 'stacking', 'starshade', 'fieldpsf', 'telescope', 'lensing', 'sampling', 'noise', 'hdr', 'colour', 'spectral', 'cinema', 'motion', 'shake', 'film', 'vp', 'vignetting', 'perspective', 'tiltshift', 'panorama', 'macro', 'eye', 'polarisation', 'catalogue']);

export const MODULES = [
  { id: 'home', group: 'Overview', title: 'Introduction', c: '#ffb547' },
  { id: 'foundations', group: 'Overview', title: 'Physical foundations', c: '#ffb547', blurb: 'From Maxwell to Fourier optics: the four models of light every simulation here is built on.' },
  { id: 'catalogue', group: 'Overview', title: 'Catalogue of phenomena', c: '#ffb547', blurb: 'An exhaustive, searchable atlas of optical effects and real-world imaging challenges with their governing equations.' },
  { id: 'gallery', group: 'Overview', title: 'Phenomena in the wild', c: '#ffb547', blurb: 'Real photographs explained: Hubble before and after its repair, Webb\'s diffraction spikes and lensed arcs, the black hole in M87, the green flash.' },

  { id: 'mission-milkyway', group: 'Missions', title: 'Photograph the Milky Way', c: '#9db4ff', blurb: 'A plan for your camera and sky: the longest exposure before stars trail, the right ISO, and how many frames to stack.' },
  { id: 'mission-jupiter', group: 'Missions', title: 'Image Jupiter from your garden', c: '#e8b48a', blurb: 'The focal ratio for your camera, frames short enough to freeze the air, how long before Jupiter\'s rotation blurs it, and when you need a dispersion corrector.' },
  { id: 'mission-portrait', group: 'Missions', title: 'Portrait session', c: '#ff9cc0', blurb: 'Where to stand, which lens, which aperture keeps both eyes sharp, how soft the background gets, and how big and close the light should be.' },
  { id: 'mission-eclipse', group: 'Missions', title: 'Photograph a total solar eclipse', c: '#ffe08a', blurb: 'Safe filters for the partial phases, framing for the corona, a 15-stop exposure ladder for totality from NASA\'s exposure guide, and when you need a tracking mount.' },
  { id: 'mission-led', group: 'Missions', title: 'Film under LED light', c: '#c18cff', blurb: 'Shutter angles that cancel mains flicker, LED fixtures that band, and how far an LED wall must be to avoid moiré.' },
  { id: 'mission-choose', group: 'Missions', title: 'Choose a camera or telescope', c: '#6be3a4', blurb: 'Two cameras or two telescopes for the same job: which gathers more light, blurs the background more, shows finer detail, and what settings make them equal.' },
  { id: 'mission-satellite', group: 'Missions', title: 'Design an Earth-observation satellite', c: '#8fd8ff', blurb: 'From the ground resolution you want to the focal length, mirror size, TDI stages and the data rate your camera produces.' },
  { id: 'mission-exoplanet', group: 'Missions', title: 'Plan an exoplanet observation', c: '#c18cff', blurb: 'Can a telescope photograph an Earth or a Jupiter around a nearby star? Contrast, separation against the inner working angle, and the hours needed to detect it and take its spectrum.' },
  { id: 'mission-survey', group: 'Missions', title: 'Security camera or drone survey', c: '#9aa1b5', blurb: 'Pixels on target for detecting, recognising or identifying a person; ground sample distance, shutter and photo interval for a mapping drone.' },
  { id: 'gear', group: 'Your own gear', title: 'Test your lens', c: '#ffd27a', blurb: 'Measure sharpness (slanted-edge MTF), vignetting and distortion from your own photographs, analysed in your browser.' },
  { id: 'raytracer', group: 'Geometric optics', title: 'Real-lens ray tracing', c: '#ffd27a', blurb: 'Exact 3-D Snell ray tracing through real prescriptions: spherical aberration, coma, field curvature and the diffraction PSF of the traced wavefront.' },
  { id: 'dof', group: 'Geometric optics', title: 'Depth of field', c: '#ffd27a', blurb: 'Circle of confusion, hyperfocal distance and a physically framed synthetic photograph that refocuses live.' },
  { id: 'sensor', group: 'Geometric optics', title: 'Sensor size & equivalence', c: '#ffd27a', blurb: 'Crop factor, field of view, equivalent aperture, photon budget and diffraction across formats from phones to IMAX.' },
  { id: 'projection', group: 'Geometric optics', title: 'Fisheye vs rectilinear', c: '#ffd27a', blurb: 'Five projection mappings rendered by inverse ray-casting, with Tissot indicatrices showing local distortion.' },
  { id: 'perspective', group: 'Geometric optics', title: 'Perspective & distortion', c: '#ffd27a', blurb: 'Why perspective depends only on position. Dolly zoom, compression, and Brown–Conrady lens distortion.' },
  { id: 'tiltshift', group: 'Geometric optics', title: 'Tilt–shift & Scheimpflug', c: '#ffd27a', blurb: 'Plane-of-focus geometry, the hinge rule, the depth-of-field wedge, a miniature-effect render and keystone correction.' },
  { id: 'panorama', group: 'Geometric optics', title: 'Panorama & parallax', c: '#ffd27a', blurb: 'Why panoramas must rotate about the entrance pupil, not the nodal point: ray-cast frames stitched with and without parallax.' },
  { id: 'macro', group: 'Geometric optics', title: 'Macro & magnification', c: '#ffd27a', blurb: 'Bellows factor and pupil magnification, depth of field in microns, the diffraction-limited optimum aperture and focus stacking on a tilted ruler.' },
  { id: 'eye', group: 'Geometric optics', title: 'The human eye', c: '#ffd27a', blurb: "Le Grand's schematic eye, its chromatic aberration, the best pupil size, cone sampling, and where the circle of confusion comes from." },
  { id: 'aplanat', group: 'Geometric optics', title: 'Aspheres & the sine condition', c: '#ffb547', blurb: 'A conic surface makes a perfect point on the axis, yet stars beside it grow comet tails: spherical aberration, Abbe\'s sine condition and coma traced through four singlets, why the asphere does not cure coma but bending does, and the aplanatic points of a sphere.' },
  { id: 'vignetting', group: 'Geometric optics', title: 'Vignetting & relative illumination', c: '#ffd27a', blurb: 'cos⁴ law, mechanical (optical) vignetting by pupil overlap, and pixel acceptance angle.' },

  { id: 'psf', group: 'Wave optics', title: 'Diffraction & the PSF', c: '#6ad7ff', blurb: 'Fraunhofer diffraction by FFT: Airy disks, aperture-blade starbursts and polychromatic PSFs of Hubble, JWST and the ELT.' },
  { id: 'zernike', group: 'Wave optics', title: 'Wavefront aberrations', c: '#6ad7ff', blurb: 'Zernike modes, interferograms, Strehl ratio vs Maréchal, and through-focus PSFs.' },
  { id: 'mtf', group: 'Wave optics', title: 'Sharpness: MTF & resolution', c: '#6ad7ff', blurb: 'Optical transfer function, pixel aperture, OLPF, Nyquist and Rayleigh, applied to a Siemens star.' },
  { id: 'zoom', group: 'Geometric optics', title: 'Zoom lenses: moving groups', c: '#ffb08a', blurb: 'Inside a zoom: a variator and a compensator sliding on cams keep the image on the sensor from 30 to 106 mm; traced rays, the cam curves, a constant f-number, and what happens to focus when the cam is wrong.' },
  { id: 'pinhole', group: 'Geometric optics', title: 'Pinhole camera', c: '#ffd27a', blurb: 'A hole instead of a lens: its shadow against diffraction, the exact Fresnel pattern behind it, which hole is sharpest by three measures, contrast reversal, and a photograph of a star chart taken through it.' },
  { id: 'thermal', group: 'Geometric optics', title: 'Thermal focus shift & athermal design', c: '#ff9f6b', blurb: 'Warm a lens or a space telescope and watch its focus walk away: glass index and expansion against temperature from SCHOTT\'s data, barrels and trusses that grow, and the athermal chart that cancels it.' },
  { id: 'speckle', group: 'Wave optics', title: 'Laser speckle & coherent imaging', c: '#7cf08a', blurb: 'Why a laser spot glitters: speckle from a rough surface by Fourier optics, its statistics and grain size, and how diffusers, polarisation, bigger sources and pixels tame it; the coherent edge that rings.' },
  { id: 'chromatic', group: 'Wave optics', title: 'Chromatic aberration', c: '#6ad7ff', blurb: 'Sellmeier dispersion, Abbe diagram, achromats and apochromats, LoCA fringing and lateral colour.' },
  { id: 'bench', group: 'Geometric optics', title: 'Spectral optics bench', c: '#c18cff', blurb: 'Photons of single colours traced through a real-glass prism, lens or ball onto a screen: rainbow fans, chromatic focus and caustics, in 3-D.' },
  { id: 'caustics', group: 'Geometric optics', title: 'Pool caustics & apparent depth', c: '#6ad7ff', blurb: 'The bright net on a pool floor, traced ray by ray through a moving wavy surface, the depth where it is sharpest, and why water looks shallower than it is.' },
  { id: 'flattener', group: 'Geometric optics', title: 'Field flatteners', c: '#ffd27a', blurb: 'Why a flat sensor cannot be sharp everywhere behind a curved image, and how a weak lens just in front of it straightens the field: the Petzval sum, traced exactly on the Hubble telescope design, with what the lens costs in distortion and colour.' },
  { id: 'tir', group: 'Geometric optics', title: 'Total internal reflection', c: '#6ad7ff', blurb: 'Light that cannot leave the glass: the critical angle, the phase of the reflected light, light tunnelling across an air gap thinner than a wavelength, and the exit pupils of Porro-prism binoculars in two glasses.' },
  { id: 'bokeh', group: 'Wave optics', title: 'Bokeh', c: '#6ad7ff', blurb: 'Defocus kernels from blade geometry, cat-eye vignetting, spherical-aberration rims and mirror-lens donuts.' },
  { id: 'waves', group: 'Wave optics', title: 'Light as a wave', c: '#ffb547', blurb: 'Maxwell\'s equations solved live on a grid (FDTD): watch light squeeze through slits, bend round edges, refract into glass, focus through a lens and interfere in a thin film.' },
  { id: 'polarisation', group: 'Wave optics', title: 'Polarisation', c: '#6ad7ff', blurb: 'Stokes vectors and Mueller matrices: Malus\'s law, Brewster reflections, the polarised Rayleigh sky and a polariser removing glare from a lake.' },
  { id: 'waveplates', group: 'Wave optics', title: 'Waveplates & circular polarisers', c: '#c18cff', blurb: 'Quarter-wave plates of quartz and MgF₂ from their measured dispersion: zero-order, multi-order and achromatic plates on the Poincaré sphere, and why a camera\'s circular polariser keeps autofocus and metering honest.' },
  { id: 'atmospheric', group: 'Wave optics', title: 'Halos, rainbows & glories', c: '#9be37a', blurb: 'Ice-crystal halos and sundogs by Monte-Carlo ray tracing, and rainbows, fogbows, glories and coronas from exact Lorenz–Mie theory.' },
  { id: 'haze', group: 'Wave optics', title: 'Haze & aerial perspective', c: '#a9c6e8', blurb: 'Why distant mountains turn pale and blue: Koschmieder\'s law with molecules and haze from their physics, the Sun\'s direction, a polarising filter and an infrared camera that sees through it.' },
  { id: 'mirage', group: 'Wave optics', title: 'Mirages', c: '#ffcf6a', blurb: 'Hot roads that look wet, ships lifted above the horizon and the Fata Morgana: light traced exactly through air whose temperature changes with height.' },
  { id: 'greenflash', group: 'Wave optics', title: 'The green flash', c: '#7fd68f', blurb: 'The last light of the setting Sun turns green: rays traced through the whole atmosphere at every colour, the Sun\'s images stacked by dispersion, blue scattered away, and mirages that stretch the flash.' },
  { id: 'sky', group: 'Wave optics', title: 'Sky colours & sunsets', c: '#6aa8ff', blurb: 'Why the sky is blue and the setting Sun red: sunlight scattered by air, haze and ozone, computed wavelength by wavelength in a round atmosphere, down to the Earth\'s shadow at twilight.' },
  { id: 'gaussbeam', group: 'Wave optics', title: 'Gaussian laser beams', c: '#6ad7ff', blurb: 'The waist, the Rayleigh range and the far-field angle of a laser beam; a lens focusing it (not at its focal point), the Gouy phase, beam quality M², and the rings a small aperture adds, checked against the Fresnel integral.' },
  { id: 'scatter', group: 'Wave optics', title: 'Scatter from surface roughness', c: '#ffb547', blurb: 'Why every polished surface glows faintly around a bright reflection: a random surface computed point by point, the light it scatters by Fourier transform, and why mirrors need a finer polish than lenses.' },
  { id: 'zoneplate', group: 'Wave optics', title: 'Zone plates & Talbot images', c: '#9be37a', blurb: 'Images by diffraction alone: a Fresnel zone plate that focuses with rings (a tenth of the light, a focal length that changes with colour), and a grating that copies itself at the Talbot distance, drawing a carpet of light.' },

  { id: 'lighting', group: 'Light, sensor & time', title: 'Lighting: hard and soft light', c: '#ffd27a', blurb: 'Area lights rendered with shadow rays: shadow softness from the light\'s size, inverse-square falloff to the background, catchlights and flash exposure.' },
  { id: 'underwater', group: 'Light, sensor & time', title: 'Underwater photography', c: '#6ad7ff', blurb: 'Water swallows red light: colour with depth and distance, white balance and strobes, flat and dome ports, and strobe placement against backscatter.' },
  { id: 'autofocus', group: 'Light, sensor & time', title: 'Autofocus', c: '#c18cff', blurb: 'Phase detection with split pixels against contrast detection: why one look tells which way to focus, and the other has to search.' },
  { id: 'computational', group: 'Light, sensor & time', title: 'Computational photography', c: '#6be3a4', blurb: 'Night mode from a burst of short frames, detail beyond the pixel grid from hand shake, and portrait blur computed from a coarse depth map.' },
  { id: 'lightfield', group: 'Light, sensor & time', title: 'Light-field camera: focus after the shot', c: '#7fd6c2', blurb: 'A microlens array records where each ray came from in the lens: refocus, stop down or move the viewpoint after the picture is taken, and see what it costs in resolution.' },
  { id: 'corrections', group: 'Light, sensor & time', title: 'In-camera lens corrections', c: '#9aa1b5', blurb: 'Cameras straighten, brighten and realign a lens\'s picture in software: what the corners lose in detail, how much is cropped, and how much noise brightening adds.' },
  { id: 'sensorflare', group: 'Light, sensor & time', title: 'Sensor (red-dot) flare', c: '#ff6a5a', blurb: 'A grid of red dots around the Sun or a street lamp: the sensor\'s microlenses diffract the light back up, the IR-cut filter reflects it down again, and stopping down makes the dots separate.' },
  { id: 'hood', group: 'Light, sensor & time', title: 'Lens hoods', c: '#c18cff', blurb: 'How much of the front glass a bright light outside the picture still reaches, how long a round hood may be before it shows in the corners, and why petal hoods are cut back at the corners.' },
  { id: 'dust', group: 'Light, sensor & time', title: 'Dust on the sensor', c: '#9aa1b5', blurb: 'Why specks on the sensor\'s cover glass vanish at f/2.8 and turn into dark spots at f/16: Fresnel shadows averaged over the cone of light from the lens, and why dust on the front lens never shows.' },
  { id: 'flare', group: 'Light, sensor & time', title: 'Flare, ghosts & coatings', c: '#c18cff', blurb: 'Paraxial ghost tracing, Fresnel equations, thin-film coatings by the transfer-matrix method, and diffraction starbursts.' },
  { id: 'sampling', group: 'Light, sensor & time', title: 'Aliasing, moiré & Bayer', c: '#c18cff', blurb: 'Pixel sampling, optical low-pass filters and demosaicing false colour on a zone plate.' },
  { id: 'metering', group: 'Light, sensor & time', title: 'Exposure metering & sunny 16', c: '#ffd27a', blurb: 'Why a light meter turns snow grey and a black cat grey: reflected-light meters (average, centre-weighted, spot) against an incident meter, the photograph each gives, the grey card they agree on, and the sunny-16 rule.' },
  { id: 'bloom', group: 'Light, sensor & time', title: 'Blooming & smear', c: '#c18cff', blurb: 'What a CCD does with more light than a pixel holds, and with light that arrives while its charge is moving: blooming spikes and smear stripes, against anti-blooming drains, interline CCDs and CMOS.' },
  { id: 'bsi', group: 'Light, sensor & time', title: 'Back-side illumination', c: '#6aa8ff', blurb: 'Front- and back-illuminated pixels: where silicon absorbs each colour, surface reflection and the dead layer, near-infrared fringes in thin silicon, and the angle at which a pixel stops collecting light.' },
  { id: 'polab', group: 'Wave optics', title: 'Polarisation aberrations', c: '#c18cff', blurb: 'The Jones pupil of a fast lens and of a metal fold mirror: the dark cross between crossed polarisers, the shift between the x- and y-polarised images, and the faint cross-polarised ghost that limits coronagraphs.' },
  { id: 'floating', group: 'Geometric optics', title: 'Floating elements', c: '#6aa8ff', blurb: 'Why close-ups go soft when a lens focuses by moving as a whole, and how a group that moves by a different amount keeps a Double-Gauss sharp down to 1 : 2.5: exact rays, spot diagrams and field curves.' },
  { id: 'noise', group: 'Light, sensor & time', title: 'Noise & exposure', c: '#c18cff', blurb: 'Photon transfer: shot, read and dark noise, full-well capacity, dynamic range and ISO, with simulated frames.' },
  { id: 'hdr', group: 'Light, sensor & time', title: 'Filters & HDR', c: '#c18cff', blurb: 'Neutral-density and graduated filters, exposure bracketing merged with inverse-variance weights, tone mapping and exposure fusion.' },
  { id: 'colour', group: 'Light, sensor & time', title: 'Colour science', c: '#c18cff', blurb: 'Spectra to colour: CIE colorimetry, correlated colour temperature, the colour rendering index of LEDs and fluorescents, computed from CIE tables.' },
  { id: 'purkinje', group: 'Light, sensor & time', title: 'The Purkinje shift', c: '#6aa8ff', blurb: 'At dusk reds darken before blues and colours fade: rods taking over from cones, CIE mesopic photometry, the S/P ratios of daylight, moonlight and street lamps, and a ColorChecker seen as light fades.' },
  { id: 'csf', group: 'Light, sensor & time', title: 'Contrast sensitivity & Mach bands', c: '#ffd27a', blurb: 'How faint a pattern the eye can see, by stripe width: Barten\'s model of contrast sensitivity, a Campbell–Robson chart scaled to your viewing distance, and the light and dark bands that lateral inhibition draws beside a soft edge.' },
  { id: 'spectral', group: 'Light, sensor & time', title: 'Spectral camera', c: '#ff9cc0', blurb: 'A scene rendered wavelength by wavelength through a traced lens and a camera\'s spectral sensitivities: colour fringes and colour errors, next to the eye.' },
  { id: 'cinema', group: 'Light, sensor & time', title: 'Anamorphic & cinema lenses', c: '#c18cff', blurb: 'Squeeze and oval bokeh, coating-coloured streak flares, focus breathing of real focusing schemes, and T-stops from surface transmission.' },
  { id: 'hdrdisplay', group: 'Light, sensor & time', title: 'HDR displays: PQ & HLG', c: '#c18cff', blurb: 'How a screen turns numbers into nits: gamma, PQ and HLG, how many codes each spends on the dark, where banding appears, and how bright cinema, television and phone screens are.' },
  { id: 'stereo', group: 'Light, sensor & time', title: 'Stereoscopic 3-D', c: '#ff6a6a', blurb: 'Two cameras, a screen and two eyes: interaxial and convergence, where the audience sees each object, roundness and cardboarding, and why a 3-D film is shot for the largest screen.' },
  { id: 'pulldown', group: 'Light, sensor & time', title: 'Frame-rate conversion & 3:2 pulldown', c: '#c18cff', blurb: 'How 24 film frames a second reach a 60 Hz screen, why panning shots judder, and what a following eye sees with 5:5 on 120 Hz, the cinema\'s double flash, PAL\'s speed-up and native 60p.' },
  { id: 'motion', group: 'Light, sensor & time', title: 'Rolling shutter & time', c: '#c18cff', blurb: 'Rolling-shutter distortion, shutter angle, the wagon-wheel effect and flicker banding.' },
  { id: 'shake', group: 'Light, sensor & time', title: 'Camera shake & stabilisation', c: '#c18cff', blurb: 'Hand-held angular motion, the reciprocal rule as a probability, and what a gyro-driven stabiliser can and cannot remove.' },
  { id: 'film', group: 'Light, sensor & time', title: 'Film & grain', c: '#c18cff', blurb: 'Silver-halide grains as threshold photon counters: the H&D curve, grain vs speed, Selwyn granularity, DQE and reciprocity failure.' },
  { id: 'halation', group: 'Light, sensor & time', title: 'Halation & diffusion filters', c: '#ff8a6a', blurb: 'The red glow of film without its backing, a ring set by total reflection in the base, and the soft haze of a Pro-Mist filter, computed on a night street.' },
  { id: 'irphoto', group: 'Light, sensor & time', title: 'Infrared & ultraviolet photography', c: '#ff6a8a', blurb: 'Foliage that shines white, skies that turn black and flowers with hidden patterns: what a camera sees beyond the visible, through infrared and ultraviolet filters, and why infrared needs its own focus mark.' },
  { id: 'vp', group: 'Light, sensor & time', title: 'Virtual production', c: '#c18cff', blurb: 'LED-wall moiré from pixel pitch, defocus and photosite sampling, and PWM refresh banding with a rolling shutter.' },

  { id: 'seeing', group: 'Astronomy & space', title: 'Atmospheric seeing & AO', c: '#8fd8ff', blurb: 'Kolmogorov phase screens, Fried parameter, speckle and long-exposure PSFs, and adaptive-optics correction.' },
  { id: 'lucky', group: 'Astronomy & space', title: 'Lucky imaging', c: '#8fd8ff', blurb: "Thousands of short exposures through turbulence, ranked by Strehl, re-centred and added: Fried's probability of a lucky frame." },
  { id: 'wfs', group: 'Astronomy & space', title: 'Wavefront sensing & AO loop', c: '#8fd8ff', blurb: 'A diffraction Shack–Hartmann sensor with photon and read noise, least-squares modal reconstruction and a closed adaptive-optics loop with its error budget.' },
  { id: 'lgs', group: 'Astronomy & space', title: 'Laser guide stars & the cone effect', c: '#7fc8ff', blurb: 'An artificial star for adaptive optics, 90 km up in the sodium layer or lower: the cone its light fills through the turbulence, the error that leaves, d₀, and why big telescopes need several lasers.' },
  { id: 'filters', group: 'Astronomy & space', title: 'Narrowband filters on fast optics', c: '#ff6b6b', blurb: 'Interference filters pass bluer light at an angle: why a 3 nm hydrogen-alpha filter loses its own line at f/2, and how pre-shifted filters win it back.' },
  { id: 'spectro', group: 'Astronomy & space', title: 'Spectroscopy', c: '#8fd8ff', blurb: 'Prisms and gratings, resolving power R = mN, blaze and overlapping orders, and the spectra of the Sun and of laboratory lamps.' },
  { id: 'ifu', group: 'Astronomy & space', title: 'Integral-field spectroscopy', c: '#ff8fb8', blurb: 'An image slicer cuts a galaxy into strips and lines them up along one slit: the detector frame, the data cube rebuilt from it, and maps of how the gas rotates, blurred by seeing.' },
  { id: 'interferometry', group: 'Astronomy & space', title: 'Interferometry & aperture synthesis', c: '#8fd8ff', blurb: "Michelson's stellar interferometer and van Cittert–Zernike, Earth-rotation u-v coverage of the VLA, VLTI and EHT, dirty beams and CLEAN." },
  { id: 'jitter', group: 'Astronomy & space', title: 'Pointing jitter', c: '#8fd8ff', blurb: 'How a space telescope\'s wobble during an exposure blurs its stars: random jitter, vibration and drift convolved with the diffraction pattern, the Strehl ratio, and a double star that merges.' },
  { id: 'emccd', group: 'Astronomy & space', title: 'Electron-multiplying CCDs', c: '#8fd8ff', blurb: 'Single photons above the read noise: a gain register that multiplies each electron hundreds of times, the excess noise it costs, and photon counting, simulated frame by frame on a faint galaxy.' },
  { id: 'detectors', group: 'Astronomy & space', title: 'Detector physics in space', c: '#8fd8ff', blurb: 'Up-the-ramp sampling and cosmic-ray rejection, inter-pixel capacitance, charge-transfer inefficiency trails and persistence.' },
  { id: 'adc', group: 'Astronomy & space', title: 'Atmospheric dispersion & ADC', c: '#8fd8ff', blurb: "The atmosphere as a weak prism: Edlén's refractive index of air, stellar spectra smeared by zenith angle, and the counter-rotating prisms that correct them." },
  { id: 'stacking', group: 'Astronomy & space', title: 'Astrophotography stacking', c: '#8fd8ff', blurb: 'The CCD equation for stacks of sub-exposures: √N, the sky-limited sub length and the cost of light pollution.' },
  { id: 'microlensing', group: 'Astronomy & space', title: 'Microlensing: finding planets with gravity', c: '#ffc27a', blurb: 'A star and its planet drift in front of a star in the Galactic bulge: caustics, the lensed images, a season of Roman-like photometry and whether the planet\'s short blip would be detected.' },
  { id: 'nightsky', group: 'Astronomy & space', title: 'Airglow & zodiacal light: the darkest sky', c: '#9be3b0', blurb: 'Why the night sky is never black: the airglow 90 km up and sunlight scattered by interplanetary dust, mapped over the whole sky from Leinert\'s measurements, and what they cost a long exposure in faint stars.' },
  { id: 'glint', group: 'Astronomy & space', title: 'Phase angle & sun glint', c: '#7fc8ff', blurb: 'Why the half Moon is not half as bright as the full Moon, how planets fade with phase, and the Sun\'s mirror image on a wind-roughened sea seen from orbit: Lambert and Lommel–Seeliger spheres, the measured Moon, and Cox–Munk glint.' },
  { id: 'startracker', group: 'Astronomy & space', title: 'Star trackers: finding your way by the stars', c: '#b8c4ff', blurb: 'How a small camera tells a spacecraft where it points to an arcsecond: stars in the field down to the limiting magnitude, sub-pixel centroids of a deliberately blurred spot and their S-curve, smear while turning, and the pointing and roll errors.' },
  { id: 'lasercom', group: 'Astronomy & space', title: 'Laser links across the solar system', c: '#ff7a5c', blurb: 'Sending data home from Mars by laser: a beam thousands of kilometres wide, a telescope catching one photon in a trillion, and pulse-position codes that make each photon carry several bits. Compared with radio and with the LLCD and DSOC records.' },
  { id: 'rv', group: 'Astronomy & space', title: 'Radial velocities: weighing planets with light', c: '#ffc46a', blurb: 'How a spectrograph measures a star\'s wobble to centimetres per second: thousands of spectral lines, the photon-noise limit, rotation and resolution, and which planets, from 51 Pegasi b to Earth, it can reveal.' },
  { id: 'ligo', group: 'Astronomy & space', title: 'LIGO: light at the quantum limit', c: '#ff8a7a', blurb: 'A gravitational-wave detector as an optical instrument: photon shot noise against radiation pressure on 40 kg mirrors, the standard quantum limit, squeezed light, and a black-hole merger in the detector\'s output.' },
  { id: 'trails', group: 'Astronomy & space', title: 'Satellite trails & stacking', c: '#9db4ff', blurb: 'Satellite lines across a deep-sky stack, and how to combine the frames: the mean keeps a ghost of every trail, the median removes them at a cost in noise, sigma-clipping removes them almost for free.' },
  { id: 'starshade', group: 'Astronomy & space', title: 'Starshade', c: '#8fd8ff', blurb: 'Fresnel diffraction behind a petalled occulter: the Poisson spot of a round screen, hypergaussian apodisation and 10⁻¹⁰ shadows tens of thousands of kilometres long.' },
  { id: 'nulling', group: 'Astronomy & space', title: 'Nulling interferometry', c: '#8fd8ff', blurb: 'Telescopes combined in antiphase cancel a star and pass its planet: transmission maps of a Bracewell pair, a four-telescope line and the chopped X-array, the starlight that leaks through, and the path errors a mission can afford.' },
  { id: 'fieldpsf', group: 'Astronomy & space', title: 'Field-dependent PSF', c: '#8fd8ff', blurb: 'Seidel sums of Cassegrain, Ritchey–Chrétien and Dall–Kirkham telescopes, PSFs across the field, nodal aberrations of a misaligned secondary and Hubble’s flawed primary.' },
  { id: 'transits', group: 'Astronomy & space', title: 'Exoplanet transits', c: '#8fd8ff', blurb: 'The dip in starlight as a planet crosses its star: depth (Rp/R★)², limb darkening, duration from Kepler\'s law, and whether a telescope can see it above the noise.' },
  { id: 'earthobs', group: 'Astronomy & space', title: 'Earth observation from orbit', c: '#8fd8ff', blurb: 'Ground sample distance, push-broom scanning at 7 km/s, time-delay integration and diffraction: a city block as seen by a CubeSat, a mapping satellite and a very-high-resolution one.' },
  { id: 'telescope', group: 'Astronomy & space', title: 'Space telescopes', c: '#8fd8ff', blurb: 'Resolution limits, sampling, light-gathering, and a Lyot coronagraph simulation for exoplanet imaging.' },
  { id: 'lensing', group: 'Astronomy & space', title: 'Gravitational lensing', c: '#8fd8ff', blurb: 'The universe as a lens: Einstein rings, arcs and multiple images by inverse ray-shooting.' },
  { id: 'blackhole', group: 'Astronomy & space', title: 'Imaging a black hole', c: '#ffb547', blurb: 'Light paths around a black hole traced exactly: the shadow, the photon ring and the lensed accretion disk of M87* and Sgr A*, then blurred to the Event Horizon Telescope\'s resolution.' },
];

const nav = document.getElementById('nav');
const main = document.getElementById('main');
const sidebar = document.getElementById('sidebar');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => navToggle.setAttribute('aria-expanded', String(sidebar.classList.toggle('open'))));

// Translated copy of a registry entry (the id and colour stay).
export const translated = (m) => ({ ...m, title: t(m.title), group: t(m.group), blurb: m.blurb && t(m.blurb) });

function buildNav() {
  const groups = [...new Set(MODULES.map((m) => m.group))];
  for (const g of groups) {
    nav.append(h('div.nav-group', {},
      h('div.nav-group-title', {}, t(g)),
      ...MODULES.filter((m) => m.group === g).map((m) =>
        h('a.nav-link' + (READY.has(m.id) ? '' : '.soon'), { href: '#/' + (m.id === 'home' ? '' : m.id), 'data-id': m.id, style: { '--c': m.c } }, h('span.nav-dot'), t(m.title))),
    ));
  }
}

// Pre-filled GitHub issue for the error boundary (no personal data: page, URL state, error, browser).
const issueUrl = (meta, e) => 'https://github.com/iiogurt/Optica_Viva/issues/new?' + new URLSearchParams({
  labels: 'bug', title: `[${meta.id}] ${e.message}`.slice(0, 120),
  body: `**Page:** ${location.href}\n**Browser:** ${navigator.userAgent}\n\n\`\`\`\n${(e.stack || e.message).slice(0, 1500)}\n\`\`\``,
});

// Embed mode: no sidebar or theory, and links open the full app in a new tab.
function setEmbed(on) {
  document.documentElement.classList.toggle('embed', on);
  let b = document.querySelector('base[target]');
  if (on && !b) { b = document.createElement('base'); b.target = '_blank'; document.head.append(b); }
  if (!on && b) b.remove();
}

let cleanup = null;
let lastId = null;
let token = 0;
async function route() {
  const id = (location.hash.replace(/^#\/?/, '').split('?')[0]) || 'home';
  const meta = translated(MODULES.find((m) => m.id === id) || MODULES[0]);
  document.querySelectorAll('.nav-link').forEach((a) => { const on = a.dataset.id === meta.id; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  sidebar.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  const my = ++token;
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  main.innerHTML = '';
  const wantedTour = new URLSearchParams(location.hash.split('?')[1] || '').get('tour');
  const embed = new URLSearchParams(location.hash.split('?')[1] || '').get('embed') === '1';
  setEmbed(embed);
  resetUrlState();
  const page = h('div.page');
  main.append(page);
  try {
    // on a first visit the machine's speed is measured in the compute worker while the page loads;
    // waiting for it (at most 400 ms, once: it is stored) lets the page size its first jobs to it
    const [mod, explained] = await Promise.all([import(`./modules/${meta.id}.js`), loadExplanation(meta.id), meta.id === 'home' ? null : import('./lib/budget.js').then((b) => b.ready(400), () => null)]);
    if (my !== token) return;
    const done = (await mod.default(page, meta)) || null;
    misconception(page, meta.id, CHECKS);
    exercises(page, meta.id);
    const untour = tours(page, meta.id, wantedTour);
    // bound after mounting: an earlier URL write would drop the page's own settings from the link
    if (embed) bindUrlParam('embed', () => '1');
    if (embed) page.append(h('a.embed-open', { href: '#/', target: '_blank', rel: 'noopener', onClick: (e) => { e.currentTarget.href = withEmbed(location.href, false); } }, t('Open the full laboratory in Optica Viva ↗')));
    const unladder = ladder(page);
    if (lang !== 'en' && !explained && meta.id !== 'home') page.querySelector('.ladder, .mod-head')?.after(h('p.note.lang-note', {}, t('The interface is translated; the explanations on this page are still in English.')));
    const unglossary = meta.id === 'home' || meta.id === 'catalogue' ? () => {} : glossary(page, meta.id, (lab) => t(MODULES.find((m) => m.id === lab)?.title || lab), explained ? lang : 'en');
    cleanup = () => { untour(); unglossary(); unladder(); if (done) done(); };
  } catch (e) {
    console.error(e);
    const missing = /Failed to fetch|Importing a module script failed|error loading dynamically imported module/i.test(e.message);
    page.append(missing
      ? h('header.mod-head', {}, h('div.eyebrow', {}, meta.group), h('h1', {}, meta.title), h('p.lede', {}, meta.blurb || ''),
        h('div.callout', { style: { marginTop: '24px' } }, t('This laboratory is under construction and will arrive in an upcoming release. See CHANGELOG.md for progress.')))
      : h('div.card', { role: 'alert', style: { marginTop: '24px' } },
        h('h2', { style: { marginTop: 0 } }, t('This laboratory failed to load')),
        h('p.note', {}, t('Please report it so it can be fixed. The link below pre-fills the error details.')),
        h('a', { href: issueUrl(meta, e), target: '_blank', rel: 'noopener' }, t('Report this issue on GitHub →')),
        h('pre', { style: { color: 'var(--warn)', whiteSpace: 'pre-wrap', fontSize: '12px' } }, 'Failed to load module: ' + e.message + '\n' + (e.stack || ''))));
  }
  // remember opened laboratories for the "Start here" ticks (this browser only)
  try { const v = new Set(JSON.parse(localStorage.getItem('ov-visited') || '[]')); v.add(meta.id); localStorage.setItem('ov-visited', JSON.stringify([...v])); } catch { /* storage unavailable */ }
  document.title = meta.id === 'home' ? 'Optica Viva' : `${meta.title} · Optica Viva`;
  if (meta.id !== lastId) window.scrollTo(0, 0);
  lastId = meta.id;
}

// Interface language: the static shell in index.html, then a picker in the sidebar footer.
await loadLocale(pickLang());
function localiseShell() {
  document.querySelector('.skip-link').textContent = t('Skip to content');
  nav.setAttribute('aria-label', t('Laboratories'));
  navToggle.setAttribute('aria-label', t('Toggle navigation'));
  const foot = document.querySelector('.sidebar-foot');
  const pick = h('select.lang-pick', { 'aria-label': t('Language') }, ...Object.entries(LANGS).map(([k, v]) => h('option', { value: k, selected: k === lang }, v)));
  pick.addEventListener('change', () => setLang(pick.value));
  foot.replaceChildren(t('Physically exact optics laboratory · all simulations computed live in your browser'), h('label.lang-row', {}, h('span', { 'aria-hidden': 'true' }, '🌐'), pick));
}
localiseShell();
buildNav();
// Offline use and installation (sw.js). The worker installs only once the whole app is cached and
// checks for a new version on every page load; if caching fails the app keeps working online (with
// the previous offline copy, if any), says so in the console, and tries again on the next visit.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const warn = (what) => console.warn(`Offline copy not ${what}; the app works online and tries again on the next visit.`);
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data?.precache === 'failed') warn(`${e.data.phase === 'install' ? 'saved' : 'updated'} (${e.data.error})${navigator.serviceWorker.controller ? ', the previous one is kept' : ''}`);
  });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
// the skip link must not change the hash (that would re-route): focus <main> directly
document.querySelector('.skip-link')?.addEventListener('click', (e) => { e.preventDefault(); main.focus(); });
window.addEventListener('hashchange', route);
route();
