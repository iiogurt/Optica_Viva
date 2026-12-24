// Glossary: one-sentence, plain-language definitions of the technical terms used across the pages.
// The first use of each term in a page's text gets a dotted underline; hovering, focusing or tapping
// it shows the definition and, where one exists, a link to the laboratory that simulates it.
// `match` lists regular-expression alternatives (whole words only); an alternative with a capital
// letter, such as an abbreviation, is case-sensitive, the others are not. `not` lists laboratories
// that use the word in another sense, where it is not marked.

import { TERMS } from '../locales/glossary.js';

export const GLOSSARY = [
  // ── Geometric optics ──
  { term: 'Focal length', match: ['focal lengths?'], lab: 'raytracer', def: 'The distance behind a lens at which it focuses light from very far away. Longer focal lengths magnify more and see a narrower view.' },
  { term: 'Aperture', match: ['apertures?'], lab: 'dof', def: 'The opening that lets light into a lens or telescope. A wider aperture gathers more light and can show finer detail.' },
  { term: 'f-number', match: ['f-numbers?'], lab: 'dof', def: 'The focal length divided by the width of the lens opening, written f/2.8 or f/8. A larger f-number means a smaller opening and less light.' },
  { term: 'Depth of field', match: ['depth of field'], lab: 'dof', def: 'The range of distances in front of and behind the focus that still looks sharp in the picture.' },
  { term: 'Circle of confusion', match: ['circles? of confusion'], lab: 'dof', def: 'The largest blur spot that still looks like a sharp point to a viewer; about 0.03 mm on a full-frame sensor.' },
  { term: 'Hyperfocal distance', match: ['hyperfocal distances?'], lab: 'dof', def: 'The focus distance at which everything from half that distance to infinity looks sharp.' },
  { term: 'Crop factor', match: ['crop factors?'], lab: 'sensor', def: 'How much smaller a sensor is than a full-frame (36 × 24 mm) one, measured along the diagonal.' },
  { term: 'Entrance pupil', match: ['entrance pupils?'], lab: 'panorama', def: 'The image of the lens opening as seen from the front of the lens. Its width and position set how much light enters and the point of perspective.' },
  { term: 'Exit pupil', match: ['exit pupils?'], lab: 'vignetting', def: 'The image of the lens opening as seen from the sensor; light seems to arrive from it.' },
  { term: 'Magnification', match: ['magnifications?'], lab: 'macro', not: ['mission-choose', 'microlensing', 'lensing'], def: 'How large the image on the sensor is compared with the real object; 1 : 1 means life size.' },
  { term: 'Refractive index', match: ['refractive indices', 'refractive index(?:es)?'], lab: 'raytracer', def: 'How much slower light travels in a material than in vacuum, which sets how strongly the material bends light: about 1.5 for glass and 1.33 for water.' },
  { term: 'Paraxial', match: ['paraxial'], lab: 'raytracer', def: 'Describes rays that stay close to the axis and make small angles with it, where the simple lens formulas are accurate.' },
  { term: 'Vignetting', match: ['vignetting'], lab: 'vignetting', def: 'The darkening of an image towards its corners.' },
  { term: 'Perspective', match: ['perspective'], lab: 'perspective', def: 'How the sizes of near and far things compare in a picture; it depends only on where the camera stands.' },
  { term: 'Distortion', match: ['distortion'], lab: 'perspective', not: ['seeing'], def: 'A lens error that bends straight lines in the image, outwards (barrel) or inwards (pincushion), without blurring them.' },
  { term: 'Parallax', match: ['parallax'], lab: 'panorama', def: 'The apparent shift of a near object against a distant background when the viewpoint moves.' },
  // ── Aberrations and wave optics ──
  { term: 'Aberration', match: ['aberrations?'], lab: 'zernike', def: 'Any way in which a real lens or mirror fails to bring light from one point to one point.' },
  { term: 'Spherical aberration', match: ['spherical aberration'], lab: 'raytracer', def: 'An error of round lens surfaces: rays through the edge focus at a different distance from rays through the middle.' },
  { term: 'Coma', match: ['coma'], lab: 'fieldpsf', def: 'An off-axis lens error that turns stars near the edge of the picture into little comet shapes.' },
  { term: 'Astigmatism', match: ['astigmatism'], lab: 'zernike', def: 'A lens error that focuses lines in two directions at different distances, stretching points into short lines or crosses.' },
  { term: 'Field curvature', match: ['field curvature'], lab: 'raytracer', def: 'A lens error in which the sharp image lies on a curved surface, so a flat sensor cannot be in focus everywhere.' },
  { term: 'Chromatic aberration', match: ['chromatic aberrations?'], lab: 'chromatic', def: 'A lens error caused by glass bending each colour differently, which gives coloured fringes.' },
  { term: 'Dispersion', match: ['dispersion'], lab: 'chromatic', def: 'The way a material bends different colours by different amounts, which spreads white light into a spectrum.' },
  { term: 'Abbe number', match: ['abbe numbers?'], lab: 'chromatic', def: 'A measure of how little a glass spreads colours; high values (60 or more) mean low dispersion.' },
  { term: 'Wavefront', match: ['wavefronts?'], lab: 'zernike', def: 'A surface on which light waves are all in step; a perfect lens makes it a sphere centred on the image point.' },
  { term: 'Diffraction', match: ['diffraction'], lab: 'psf', def: 'The spreading of light waves as they pass an edge or an opening; it sets the finest detail any lens can show.' },
  { term: 'Airy disk', match: ['airy disks?', 'airy patterns?'], lab: 'psf', def: 'The bright central spot and faint rings into which a perfect round lens turns a point of light.' },
  { term: 'Point-spread function', match: ['point-spread functions?', 'PSFs?'], lab: 'psf', def: 'The image a lens or telescope makes of a single point of light; every image is built from it.' },
  { term: 'Strehl ratio', match: ['strehl ratios?'], lab: 'zernike', def: 'The peak brightness of a star image compared with what a perfect optical system would give; 1 is perfect, 0.8 counts as diffraction-limited.' },
  { term: 'Zernike polynomials', match: ['zernike polynomials?', 'zernike terms?', 'zernike fits?'], lab: 'zernike', def: 'A standard set of wavefront shapes (defocus, astigmatism, coma, spherical aberration and so on) that add up to any wavefront over a round opening; the amount of each is the measured or computed error.' },
  { term: 'Three-mirror anastigmat', match: ['three-mirror anastigmats?'], lab: 'fieldpsf', def: 'A telescope with three curved mirrors shaped so that spherical aberration, coma and astigmatism all cancel, keeping stars sharp over a much wider view than two mirrors can; JWST and Roman are built this way.' },
  { term: 'Full-field display', match: ['full-field displays?'], lab: 'fieldpsf', def: 'A map of a telescope’s view with a small line or arrow at each point showing how large an aberration is there and which way it points.' },
  { term: 'Diffraction-limited', match: ['diffraction-limited'], lab: 'psf', def: 'So well made that diffraction, not lens errors, sets the sharpness.' },
  { term: 'MTF', match: ['MTF', 'modulation transfer functions?'], lab: 'mtf', def: 'A curve showing how much contrast a lens or camera keeps for patterns of increasing fineness.' },
  { term: 'Interference', match: ['interference'], lab: 'interferometry', def: 'Light waves adding up where their crests meet and cancelling where crest meets trough.' },
  { term: 'Polarisation', match: ['polari[sz]ation', 'polari[sz]ed'], lab: 'polarisation', def: 'The direction in which a light wave vibrates, across its direction of travel.' },
  { term: 'Bokeh', match: ['bokeh'], lab: 'bokeh', def: 'The look of out-of-focus parts of a picture, especially the discs made by points of light.' },
  { term: 'Sundog', match: ['sundogs?', 'parhelia', 'parhelion'], lab: 'atmospheric', def: 'A bright, often coloured spot beside the Sun, made by flat ice crystals that float horizontally like falling leaves.' },
  { term: 'Glory', match: ['glory', 'glories'], lab: 'atmospheric', def: 'Coloured rings around the shadow of your head or of an aircraft on a cloud below, made by tiny cloud droplets sending light back.' },
  { term: 'Fogbow', match: ['fogbows?'], lab: 'atmospheric', def: 'A broad, almost white rainbow made by fog or cloud droplets too small to separate the colours.' },
  { term: 'Antisolar point', match: ['antisolar points?'], lab: 'atmospheric', def: 'The point in the sky exactly opposite the Sun, where the shadow of your head falls; rainbows and glories are centred on it.' },
  { term: 'Supernumerary bow', match: ['supernumerary bows?', 'supernumeraries'], lab: 'atmospheric', def: 'A faint extra band just inside a rainbow, made by light waves that leave a drop at the same angle and interfere.' },
  { term: 'Photon sphere', match: ['photon spheres?'], lab: 'blackhole', def: 'The distance from a black hole, one and a half times its horizon, at which light can travel round it in a circle.' },
  { term: 'Gravitational radius', match: ['gravitational radius', 'gravitational radii'], lab: 'blackhole', def: 'The natural length of a black hole, its mass times the gravitational constant divided by the speed of light squared; half the horizon radius.' },
  // ── Light, sensor and time ──
  { term: 'Pixel pitch', match: ['pixel pitch(?:es)?'], lab: 'sampling', def: 'The distance from the centre of one pixel to the next.' },
  { term: 'Nyquist limit', match: ['nyquist(?: limit| frequency)?'], lab: 'sampling', def: 'The finest pattern a grid of pixels can record correctly: one dark and one light line per two pixels.' },
  { term: 'Aliasing', match: ['aliasing', 'aliases'], lab: 'sampling', def: 'Detail too fine for the pixel grid coming back as a false, coarser pattern.' },
  { term: 'Moiré', match: ['moiré'], lab: 'sampling', def: 'Wavy false patterns that appear when a fine regular pattern is recorded by a pixel grid.' },
  { term: 'Bayer filter', match: ['bayer(?: filters?| sensors?| mosaics?)?'], lab: 'sampling', def: 'A grid of red, green and blue filters over the pixels that lets one sensor record colour.' },
  { term: 'Shot noise', match: ['shot noise'], lab: 'noise', def: 'The random scatter in the number of photons that arrive, the main noise in dim light.' },
  { term: 'Read noise', match: ['read noise'], lab: 'noise', def: 'Noise added by the sensor electronics each time a pixel is read out.' },
  { term: 'Signal-to-noise ratio', match: ['signal-to-noise ratios?', 'SNR'], lab: 'noise', def: 'How much larger the real signal is than the random noise; above about 10 a picture looks clean.' },
  { term: 'Dynamic range', match: ['dynamic range'], lab: 'hdr', def: 'The ratio between the brightest and the darkest light a sensor can record in one shot, usually counted in stops.' },
  { term: 'ISO', match: ['ISO'], lab: 'noise', def: 'The camera setting that amplifies the signal; it does not collect more light.' },
  { term: 'Photon', match: ['photons?'], lab: 'noise', def: 'A single packet of light energy. Light is detected one photon at a time.' },
  { term: 'Rolling shutter', match: ['rolling shutters?'], lab: 'motion', def: 'A sensor that reads its picture line by line, so fast motion is recorded at slightly different times in different lines.' },
  { term: 'Gamut', match: ['gamuts?'], lab: 'colour', def: 'The range of colours a display, a printer or a set of lights can produce; colours outside it can only be approximated.' },
  { term: 'Chromaticity', match: ['chromaticit(?:y|ies)'], lab: 'colour', def: 'The hue and saturation of a colour without its brightness, given as two numbers (x, y) on the CIE diagram.' },
  { term: 'Metamerism', match: ['metamerism'], lab: 'colour', def: 'Two different spectra that look like the same colour to one viewer or light but not to another.' },
  { term: 'Integral-field unit', match: ['integral-field units?', 'IFUs?'], lab: 'ifu', def: 'A device that rearranges a small patch of sky onto a spectrograph\'s slit so that every point of the picture gets its own spectrum.' },
  { term: 'Image slicer', match: ['image slicers?'], lab: 'ifu', def: 'A stack of tilted mirrors that cuts a picture into thin strips and lines them up end to end along one long slit.' },
  { term: 'Data cube', match: ['data cubes?'], lab: 'ifu', def: 'A set of pictures, one for every wavelength: two directions on the sky and one of colour.' },
  { term: 'Spaxel', match: ['spaxels?'], lab: 'ifu', def: 'A spatial pixel of a data cube: one point of the picture, with its whole spectrum.' },
  { term: 'Beam smearing', match: ['beam smearing'], lab: 'ifu', def: 'The blurring of a measured velocity map by the seeing, which mixes light from gas moving at different speeds and flattens steep velocity changes.' },
  { term: 'Colour temperature', match: ['colou?r temperatures?'], lab: 'colour', def: 'How warm (orange) or cool (blue) a white light looks, given as the temperature of a glowing body of that colour.' },
  { term: 'Colour rendering index', match: ['colou?r rendering ind(?:ices|ex)'], lab: 'colour', def: 'A score out of 100 for how natural eight standard colours look under a lamp compared with a reference light of the same colour temperature.' },
  { term: 'Fidelity index', match: ['fidelity ind(?:ices|ex)'], lab: 'colour', def: 'A newer score out of 100 (Rf) for how closely 99 real-world colours under a lamp match their look under a reference light.' },
  { term: 'Gamut index', match: ['gamut ind(?:ices|ex)'], lab: 'colour', def: 'A score (Rg) that tells whether a lamp makes colours look more saturated (above 100) or duller (below 100) on average than the reference light.' },
  { term: 'TLMF', match: ['TLMF'], lab: 'colour', def: 'The Television Luminaire Matching Factor: how well a second lamp matches the first in the same shot, as a standard television camera balanced to the first sees it.' },
  { term: 'TLCI', match: ['TLCI'], lab: 'colour', def: 'The Television Lighting Consistency Index: a score out of 100 for how well a standard television camera reproduces colours under a lamp; 50 is the limit of easy correction.' },
  { term: 'Coating', match: ['coatings?'], lab: 'flare', def: 'Thin layers on a lens surface that make reflected light cancel itself, so less light is reflected.' },
  // ── Astronomy and space ──
  { term: 'Parfocal', match: ['parfocal'], lab: 'zoom', def: 'Staying in focus while the focal length is changed.' },
  { term: 'Variator', match: ['variators?'], lab: 'zoom', def: 'The moving lens group of a zoom that changes its magnification.' },
  { term: 'Compensator', match: ['compensators?'], lab: 'zoom', def: 'The lens group of a zoom that moves on a cam to keep the image in focus while the variator moves.' },
  { term: 'Airlight', match: ['airlight'], lab: 'haze', def: 'Sunlight scattered by the air towards you from the space between you and a distant object; it veils the object and is what makes the horizon sky bright.' },
  { term: 'Aerial perspective', match: ['aerial perspective'], lab: 'haze', def: 'The paling and bluing of distant objects caused by the air between them and you, a cue the eye uses to judge distance.' },
  { term: 'Speckle', match: ['speckles?'], lab: 'speckle', def: 'The grainy pattern of bright and dark spots that appears when laser light is scattered by a rough surface and its random waves interfere.' },
  { term: 'Coherent light', match: ['coherent light', 'coherent'], lab: 'speckle', def: 'Light whose waves keep a fixed rhythm with each other, as in a laser, so that they can interfere steadily.' },
  { term: 'Light field', match: ['light fields?', 'light-field'], lab: 'lightfield', def: 'The brightness of light along every ray, described by where the ray crosses two planes: four numbers per ray.' },
  { term: 'Microlens array', match: ['microlens arrays?'], lab: 'lightfield', def: 'A sheet of thousands of tiny lenses side by side, each one forming its own small image.' },
  { term: 'Athermal', match: ['athermal(?:ised|isation|ization)?'], lab: 'thermal', def: 'Designed so that its focus does not move when the temperature changes.' },
  { term: 'Microlensing', match: ['microlensing'], lab: 'microlensing', def: 'The brightening of a distant star when another star passes almost exactly in front of it and its gravity focuses the light; the images are too close together to be seen apart.' },
  { term: 'Caustic', match: ['caustics?'], lab: 'caustics', def: 'A curve where many light rays bunch up, so that light concentrates there into a bright line; for a gravitational lens, the places where a point source would be magnified without limit.' },
  { term: 'Light curve', match: ['light curves?'], lab: 'microlensing', def: 'A record of a star\'s brightness against time.' },
  { term: 'Airglow', match: ['airglow'], lab: 'nightsky', def: 'The faint light the upper atmosphere gives off at night, as atoms and molecules split by daytime sunlight recombine about 90 km up.' },
  { term: 'Zodiacal light', match: ['zodiacal light'], lab: 'nightsky', def: 'Sunlight scattered by dust between the planets, seen as a glow along the ecliptic, brightest near the Sun.' },
  { term: 'Ecliptic', match: ['ecliptic'], lab: 'nightsky', def: 'The path of the Sun across the sky over a year, which is also the plane in which the planets orbit.' },
  { term: 'Regolith', match: ['regoliths?'], lab: 'glint', def: 'The loose layer of dust and broken rock that covers the Moon and many asteroids.' },
  { term: 'Sun glint', match: ['sun glint', 'glints?'], lab: 'glint', not: ['flare'], def: 'The Sun\'s mirror image on water, spread into a bright patch by the tilted faces of the waves.' },
  { term: 'Centroid', match: ['centroids?'], lab: 'startracker', def: 'The centre of light of a blurred star image, found by weighting each pixel by its brightness; it can be located to a small fraction of a pixel.' },
  { term: 'Pulse-position modulation', match: ['pulse-position modulation', 'pulse-position codes?', 'PPM'], lab: 'lasercom', def: 'A way of sending data with light pulses: each pulse lands in one of many short time slots, and which slot it lands in carries the message.' },
  { term: 'Link budget', match: ['link budgets?'], lab: 'lasercom', def: 'The account of a communication link: the transmitted power, every gain and loss on the way, and what is left at the receiver.' },
  { term: 'Seeing', match: ['seeing'], lab: 'seeing', def: 'The blurring of stars by turbulence in the air; also the size of the blurred star image.' },
  { term: 'Fried parameter', match: ['fried parameters?'], lab: 'seeing', def: 'The width of a patch of air that bends light nearly uniformly, 10–20 cm at a good site in visible light.' },
  { term: 'Adaptive optics', match: ['adaptive optics'], lab: 'wfs', def: 'A system that measures the blurring by the air and cancels it with a flexible mirror, hundreds of times per second.' },
  { term: 'Laser guide star', match: ['laser guide stars?'], lab: 'lgs', def: 'An artificial star made by shining a laser up into the sky, so adaptive optics has something bright to measure wherever the telescope points.' },
  { term: 'Sodium layer', match: ['sodium layers?'], lab: 'lgs', def: 'A thin layer of sodium atoms about 90 km up, left by burnt-up meteors; a yellow laser makes them glow as a guide star.' },
  { term: 'Cone effect', match: ['cone effects?', 'focal anisoplanatism'], lab: 'lgs', def: 'The error of a laser guide star: its light crosses the turbulence in a cone, narrower high up than the cylinder of starlight it should stand for.' },
  { term: 'Deformable mirror', match: ['deformable mirrors?'], lab: 'wfs', def: 'A thin mirror whose shape is changed by many small actuators to correct a distorted wavefront.' },
  { term: 'Wavefront sensor', match: ['wavefront sensors?', 'shack–hartmann'], lab: 'wfs', def: 'A device that measures how distorted the incoming light is, usually with a grid of tiny lenses.' },
  { term: 'Coronagraph', match: ['coronagraphs?'], lab: 'telescope', def: 'An instrument inside a telescope that blocks a star\'s light so that faint things next to it can be seen.' },
  { term: 'Spectrum', match: ['spectrum', 'spectra'], lab: 'spectro', def: 'Light spread out by wavelength, from violet to red and beyond.' },
  { term: 'Resolving power', match: ['resolving power'], lab: 'spectro', def: 'How finely a spectrograph separates two nearby wavelengths: the wavelength divided by the smallest difference it can tell apart.' },
  { term: 'Zenith', match: ['zenith'], lab: 'adc', def: 'The point in the sky directly overhead.' },
  { term: 'Arcsecond', match: ['arcseconds?'], lab: 'seeing', def: 'A tiny angle: 1/3600 of a degree, the size of a coin seen from about 5 km.' },
  { term: 'Magnitude', match: ['(?<!of )magnitudes?'], lab: 'stacking', def: 'Astronomers\' brightness scale: 5 magnitudes are a factor of 100, and larger numbers are fainter.' },
  { term: 'Fresnel number', match: ['fresnel numbers?'], lab: 'starshade', def: 'A number that says whether a screen\'s shadow is sharp and geometric (large values) or blurred by diffraction (small values).' },
  { term: 'Fresnel zone', match: ['fresnel zones?'], lab: 'pinhole', def: 'One of the rings around a point, seen from where the light arrives, whose distances differ by half a wavelength from the next; light from neighbouring zones arrives out of step and cancels.' },
  { term: 'Zone plate', match: ['zone plates?'], lab: 'zoneplate', def: 'A flat lens made of rings that are alternately clear and dark (or delay the light by half a wave), focusing by diffraction instead of refraction.' },
  { term: 'Talbot effect', match: ['talbot effects?', 'talbot self-imaging', 'talbot carpets?'], lab: 'zoneplate', def: 'A grating lit by a plane wave reproduces its own image, without any lens, at regular distances behind it.' },
  { term: 'Diffraction efficiency', match: ['diffraction efficiency', 'diffraction efficiencies'], lab: 'zoneplate', def: 'The share of the light that a grating or zone plate sends into the one direction or focus that is wanted.' },
  { term: 'Diffraction order', match: ['diffraction orders?'], lab: 'sensorflare', def: 'One of the few fixed directions into which a regular pattern, such as a grating, sends light; neighbouring orders differ by one wavelength in path.' },
  { term: 'IR-cut filter', match: ['ir-cut filters?'], lab: 'sensorflare', def: 'The glass filter in front of a camera sensor that stops infrared light, which the sensor would otherwise record.' },
  { term: 'Interference filter', match: ['interference filters?', 'dichroic filters?'], lab: 'sensorflare', def: 'A filter made of many thin coatings that reflects the colours it does not pass instead of absorbing them.' },
  { term: 'Nulling interferometer', match: ['nulling interferometers?'], lab: 'nulling', def: 'Several telescopes whose light is combined so that the light of a star cancels while light from beside it, such as a planet\'s, gets through.' },
  { term: 'Green flash', match: ['green flash(?:es)?'], lab: 'greenflash', def: 'A brief green colour of the last (or first) sliver of the Sun at the horizon, caused by the air bending green light slightly more than red.' },
  { term: 'Rods and cones', match: ['rods and cones', 'cones and rods'], lab: 'purkinje', def: 'The two kinds of light sensors in the eye: cones see colour in bright light, rods see only light and dark but work in very dim light.' },
  { term: 'Mesopic vision', match: ['mesopic(?: vision| photometry)?'], lab: 'purkinje', def: 'Vision in twilight and under street lamps, when cones and rods both contribute.' },
  { term: 'S/P ratio', match: ['s/p ratios?'], lab: 'purkinje', def: 'How strongly a light stimulates the rods (scotopic) compared with the cones (photopic); bluish light has a high ratio, sodium lamps a low one.' },
  { term: 'Contrast sensitivity', match: ['contrast sensitivit(?:y|ies)'], lab: 'csf', def: 'The inverse of the faintest contrast the eye can see; it depends on how fine the pattern is.' },
  { term: 'Lateral inhibition', match: ['lateral inhibition'], lab: 'csf', def: 'The way nerve cells in the retina subtract the signal of their neighbours, which suppresses slow changes and exaggerates edges.' },
  { term: 'Mach bands', match: ['mach bands?'], lab: 'csf', def: 'Light and dark stripes seen beside a soft edge that are not in the light itself, drawn by lateral inhibition.' },
  { term: 'Acutance', match: ['acutance'], lab: 'csf', def: 'A measure of how sharp an edge looks, from how steeply its brightness changes.' },
  { term: 'Quarter-wave plate', match: ['quarter-wave plates?'], lab: 'waveplates', def: 'A thin slice of a crystal that delays one direction of vibration by a quarter of a wave against the other, turning linearly polarised light into circular light.' },
  { term: 'Poincaré sphere', match: ['poincaré sphere'], lab: 'waveplates', def: 'A globe on which every state of polarisation is a point: linear states on the equator, circular ones at the poles.' },
  { term: 'Asphere', match: ['aspheres?', 'aspheric(?: surfaces?| lens(?:es)?)?'], lab: 'aplanat', def: 'A lens surface shaped differently from part of a sphere, used to bring all rays of a point to one focus.' },
  { term: 'Sine condition', match: ['sine condition'], lab: 'aplanat', def: 'Abbe\'s rule that every ring of a lens must magnify equally; without it, points beside the axis grow comet tails (coma).' },
  { term: 'Aplanatic', match: ['aplanatic', 'aplanats?'], lab: 'aplanat', def: 'Free of both spherical aberration and coma.' },
  { term: 'Lens hood', match: ['lens hoods?', 'petal hoods?'], lab: 'hood', def: 'A tube or shade in front of a lens that keeps light from outside the picture off the front glass.' },
  { term: 'Cover glass', match: ['cover glass'], lab: 'dust', def: 'The thin glass (often with the infrared filter) that protects a camera sensor, a millimetre or so above the pixels.' },
  { term: 'Blooming', match: ['blooming spikes?', 'CCD blooming', 'blooming'], lab: 'bloom', def: 'Charge from an overfull CCD pixel spilling into its neighbours along the column, drawn as a bright spike from a bright star.' },
  { term: 'Smear', match: ['smear stripes?', 'CCD smear'], lab: 'bloom', def: 'A faint stripe along a CCD column through a bright object, from light collected while the charge was being shifted for readout.' },
  { term: 'Frame-transfer CCD', match: ['frame-transfer CCDs?'], lab: 'bloom', def: 'A CCD that shifts its whole image quickly into a covered storage area and reads it out from there while the next exposure starts.' },
  { term: 'Floating element', match: ['floating elements?', 'floating groups?', 'floating system'], lab: 'floating', def: 'A group of lenses inside an objective that moves by a different amount from the rest while focusing, to keep the image sharp at close range.' },
  { term: 'Unit focusing', match: ['unit focusing'], lab: 'floating', def: 'Focusing by moving the whole lens away from or towards the sensor without changing the spacings inside it.' },
  { term: 'Retardance', match: ['retardances?'], lab: 'waveplates', def: 'How far one polarisation of light falls behind the other on passing an element, in waves or radians.' },
  { term: 'Diattenuation', match: ['diattenuations?'], lab: 'polab', def: 'How much more of one polarisation an element passes than of the other, from 0 (equal) to 1 (a perfect polariser).' },
  { term: 'Jones pupil', match: ['Jones pupils?'], lab: 'polab', def: 'A map over a lens or telescope opening of the 2 × 2 matrix that says what each ray does to the two polarisations.' },
  { term: 'Maltese cross', match: ['Maltese cross(?:es)?'], lab: 'polab', def: 'The dark cross seen when a lens is placed between crossed polarisers: along the two polariser directions nothing leaks, in between a little does.' },
  { term: 'Back illumination', match: ['back-illuminated', 'back illumination', 'back-side illumination', 'BSI'], lab: 'bsi', def: 'A sensor made as usual, then turned over and thinned so that light enters the silicon from the back, without passing the metal wiring.' },
  { term: 'Front illumination', match: ['front-illuminated', 'front illumination', 'FSI'], lab: 'bsi', def: 'The ordinary sensor layout, in which light reaches the silicon through the layers of metal wiring on top of it.' },
  { term: 'Quantum efficiency', match: ['quantum efficienc(?:y|ies)'], lab: 'detectors', def: 'The share of the photons reaching a sensor that free an electron which is counted: 0.8 means eight of every ten.' },
  { term: 'Absorption length', match: ['absorption lengths?'], lab: 'bsi', def: 'The depth over which a material absorbs all but about a third (1/e) of the light entering it.' },
  { term: 'Dead layer', match: ['dead layers?'], lab: 'bsi', def: 'A thin layer at a sensor\'s surface where the electrons freed by light are lost before they can be counted.' },
  { term: 'Optical crosstalk', match: ['optical crosstalk', 'colour crosstalk'], lab: 'bsi', def: 'Light meant for one pixel ending up in its neighbour, mixing their signals and, with colour filters, their colours.' },
  { term: 'Fully depleted', match: ['fully depleted', 'deep depletion', 'deep-depletion'], lab: 'bsi', def: 'Describes thick sensor silicon held under a voltage throughout, so that electrons freed anywhere in it are pulled to the pixels.' },
  { term: 'Pointing jitter', match: ['pointing jitter'], lab: 'jitter', def: 'Small, rapid wobbles of a telescope\'s line of sight during an exposure, which smear the image of every star.' },
  { term: 'Reaction wheel', match: ['reaction wheels?'], lab: 'jitter', def: 'A spinning flywheel inside a spacecraft; speeding it up or slowing it down turns the spacecraft the other way, without fuel.' },
  { term: 'Judder', match: ['judder'], lab: 'pulldown', def: 'An uneven, stuttering look of smooth motion, caused when video frames are shown for unequal lengths of time, as with 24 frames per second on a 60 Hz screen.' },
  { term: 'Smooth pursuit', match: ['smooth pursuit'], lab: 'pulldown', def: 'The eye movement that follows a moving object steadily, keeping its image still on the retina.' },
  { term: 'Telecine', match: ['telecine'], lab: 'pulldown', def: 'Transferring film to video; for 60 Hz television it spreads 24 film frames over 60 fields with the 3:2 cadence.' },
  { term: 'Interlacing', match: ['interlaced', 'interlacing'], lab: 'pulldown', def: 'Video that sends the odd and even lines of each frame as two separate fields, one after the other.' },
  { term: 'Incident-light meter', match: ['incident-light meters?', 'incident meters?'], lab: 'metering', def: 'A light meter held at the subject that measures the light falling on it, so its reading does not depend on how light or dark the subject is.' },
  { term: 'Reflected-light meter', match: ['reflected-light meters?', 'reflected meters?'], lab: 'metering', def: 'A light meter, like the one in a camera, that measures the light coming back from the scene and sets the exposure that would render it medium grey.' },
  { term: 'Excess-noise factor', match: ['excess-noise factor', 'excess noise'], lab: 'emccd', def: 'How much a random amplification adds to the noise of the signal it amplifies: F² = 2 for an EMCCD, as if half the photons were lost.' },
  { term: 'Clock-induced charge', match: ['clock-induced charge'], lab: 'emccd', def: 'Spurious electrons created in a CCD by moving the charge from pixel to pixel; in an EMCCD they are amplified like real photo-electrons.' },
  { term: 'Photon counting', match: ['photon counting'], lab: 'emccd', def: 'Reading a detector so fast and with so much gain that each pixel in each frame is simply classed as hit or not, so that only the number of photons, not the amplifier noise, counts.' },
  { term: 'Impact ionisation', match: ['impact ionisation'], lab: 'emccd', def: 'An electron accelerated by a strong field knocks a second electron loose from the silicon: the multiplication process in EMCCDs and avalanche photodiodes.' },
  { term: 'Petzval sum', match: ['Petzval sums?', 'Petzval curvature', 'Petzval surface'], lab: 'flattener', def: 'The sum of each lens element\'s power divided by its refractive index; it sets how strongly the image of a flat scene curves, whatever the elements\' shapes.' },
  { term: 'Field flattener', match: ['field flatteners?', 'flatteners?'], lab: 'flattener', def: 'A lens placed close to the image that cancels the curvature of the image surface while hardly changing the focus or the other lens errors.' },
  { term: 'Critical angle', match: ['critical angles?'], lab: 'tir', def: 'The angle from the perpendicular beyond which light inside glass (or water) cannot leave into air and is reflected completely.' },
  { term: 'Total internal reflection', match: ['total internal reflection', 'totally reflected', 'total reflection'], lab: 'tir', def: 'Complete reflection of light that meets the surface of a denser medium from inside at more than the critical angle; no light is lost.' },
  { term: 'Porro prism', match: ['Porro prisms?'], lab: 'tir', def: 'A right-angle prism used in pairs in binoculars: four total reflections turn the image the right way up and fold the light path.' },
  { term: 'Frustrated total internal reflection', match: ['frustrated TIR', 'frustrated total internal reflection'], lab: 'tir', def: 'Light crossing a gap thinner than about a wavelength by the evanescent wave, although it would be totally reflected without a second surface nearby.' },
  { term: 'Total integrated scatter', match: ['total integrated scatter', 'TIS'], lab: 'scatter', def: 'The share of the light a surface sends out of the reflected or transmitted beam into all other directions.' },
  { term: 'BSDF', match: ['BSDF', 'BRDF'], lab: 'scatter', def: 'Bidirectional scattering distribution function: the brightness of the light scattered into a direction, per unit solid angle, as a share of the light falling on the surface.' },
  { term: 'Power spectral density', match: ['power spectral density', 'PSD'], lab: 'scatter', def: 'How the variance of a random signal or surface is spread over spatial frequencies: which sizes of ripple it contains, and how strong each is.' },
  { term: 'Correlation length', match: ['correlation lengths?'], lab: 'scatter', def: 'The typical distance over which a random surface keeps the same height: roughly the width of its bumps.' },
  { term: 'Evanescent wave', match: ['evanescent waves?', 'evanescent'], lab: 'scatter', def: 'A wave that clings to a surface and dies away within about a wavelength instead of travelling off; it carries no light away.' },
  { term: 'Beam waist', match: ['beam waists?', 'waists?'], lab: 'gaussbeam', def: 'The narrowest place of a laser beam, where its wavefronts are flat; on both sides the beam slowly widens.' },
  { term: 'Rayleigh range', match: ['rayleigh ranges?'], lab: 'gaussbeam', def: 'How far from its waist a laser beam stays narrow: there its width has grown by √2 (its area has doubled).' },
  { term: 'Gouy phase', match: ['gouy phases?'], lab: 'gaussbeam', def: 'The extra half-period by which a wave slips as it passes through a focus, compared with a plane wave.' },
  { term: 'Beam quality', match: ['beam quality', 'M²'], lab: 'gaussbeam', def: 'M², how many times faster a real laser beam spreads than a perfect Gaussian beam with the same waist; 1 is perfect.' },
  { term: 'Contrast reversal', match: ['contrast reversals?', 'contrast reversed'], lab: 'pinhole', def: 'When a blurred picture shows fine stripes with black and white swapped, because the blur spot happens to fit one and a half stripes.' },
  { term: 'Sunny 16 rule', match: ['sunny[- ]16(?: rule)?'], lab: 'metering', def: 'A rule of thumb for exposure: in bright sun, at f/16, the shutter time is one over the ISO number, for example 1/100 s at ISO 100.' },
  { term: 'Inner working angle', match: ['inner working angles?'], lab: 'starshade', def: 'The smallest angle from a star at which a starshade or coronagraph still lets a planet\'s light through.' },
  { term: 'Bessel function', match: ['bessel functions?', 'bessel series'], lab: 'starshade', def: 'A family of wave-like curves that describe how waves spread out from anything round, such as a lens or a disc.' },
  { term: 'Fraunhofer transform', match: ['fraunhofer transforms?', 'fraunhofer diffraction'], lab: 'psf', def: 'The calculation that turns the light across a telescope\'s opening into the picture it forms of a distant point: each tilt of the incoming wave lands at its own spot.' },
  { term: 'Error budget', match: ['error budgets?'], lab: 'starshade', def: 'A table that shares out how much each manufacturing or alignment mistake may cost, so that all of them together still meet the goal.' },
  { term: 'Gaussian curvature', match: ['gaussian curvatures?'], lab: 'starshade', def: 'How strongly a surface bends in both directions at a point, the product of its two curvatures; a curved mirror spreads reflected light more thinly the larger it is.' },
  { term: 'Linear programming', match: ['linear programs?', 'linear programming'], lab: 'starshade', def: 'A method for finding the best choice of many numbers when the goal and every limit on them are straight-line (linear) rules; it always finds the true best, if there is one.' },
  { term: 'Spatial spectrum', match: ['spatial spectr(?:um|a)'], lab: 'starshade', def: 'How much of a surface’s or an edge’s unevenness comes in waves of each length, from long gentle swells to short wiggles.' },
  { term: 'Perturbation theory', match: ['perturbation theory'], lab: 'starshade', def: 'Working out the effect of a small change by keeping only the part that grows in proportion to it, which is accurate as long as the change stays small.' },
  { term: 'Einstein ring', match: ['einstein rings?'], lab: 'lensing', def: 'A ring-shaped image of a distant galaxy formed when a massive galaxy lies exactly in front of it.' },
  { term: 'Exoplanet', match: ['exoplanets?'], lab: 'telescope', def: 'A planet orbiting a star other than the Sun.' },
];

// Alternatives longest first, so "spherical aberration" wins over "aberration". A translated page
// uses the terms of js/locales/glossary.js in its own language; terms not translated there are not
// marked on it.
function matcher(lang) {
  const list = GLOSSARY.map((g) => (lang === 'en' ? g : TERMS[g.term]?.[lang]));
  const alts = list.flatMap((g, i) => (g ? g.match.map((m) => ({ i, m })) : [])).sort((a, b) => b.m.length - a.m.length);
  return {
    list,
    any: new RegExp(`(?<![\\p{L}\\p{N}_-])(?:${alts.map((a) => a.m).join('|')})(?![\\p{L}\\p{N}_-])`, 'giu'),
    each: alts.map((a) => ({ i: a.i, re: new RegExp(`^(?:${a.m})$`, /[A-Z]/.test(a.m) ? 'u' : 'iu') })),
  };
}
const made = {};
const terms = (lang) => (made[lang] ??= matcher(lang));

// The terms a laboratory uses in another sense, as the initial `seen` of markTerms.
export const notHere = (labId) => new Set(GLOSSARY.flatMap((g, i) => (g.not?.includes(labId) ? [i] : [])));

// Split `text` into plain strings and {i, text} for the first unseen use of each term.
export function markTerms(text, seen = new Set(), lang = 'en') {
  const { any, each } = terms(lang);
  const out = [];
  let last = 0;
  for (const m of text.matchAll(any)) {
    const hit = each.find((e) => e.re.test(m[0]));
    if (!hit || seen.has(hit.i)) continue;
    seen.add(hit.i);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ i: hit.i, text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const SKIP = 'a, button, code, h1, h2, h3, h4, .katex, .katex-display, .term, .eq';

// Marks the first use of each term inside the page's text blocks and wires the definition
// popover. Returns a cleanup function.
export function glossary(page, labId, labTitle = (id) => id, lang = 'en') {
  const seen = notHere(labId);
  const blocks = page.querySelectorAll('.idea-text, .try, .rung-rule .prose, [data-rung="full"] .prose');
  for (const block of blocks) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue.trim() && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parts = markTerms(node.nodeValue, seen, lang);
      if (parts.length === 1 && typeof parts[0] === 'string') continue;
      const frag = document.createDocumentFragment();
      for (const p of parts) {
        if (typeof p === 'string') { frag.append(p); continue; }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'term';
        b.dataset.term = p.i;
        b.setAttribute('aria-describedby', 'gloss-tip');
        b.textContent = p.text;
        frag.append(b);
      }
      node.replaceWith(frag);
    }
  }
  if (!page.querySelector('.term')) return () => {};

  const tip = document.getElementById('gloss-tip') || Object.assign(document.createElement('div'), { id: 'gloss-tip', className: 'gloss-tip', role: 'tooltip', hidden: true });
  tip.setAttribute('role', 'tooltip');
  if (!tip.isConnected) document.body.append(tip);
  let current = null, hideTimer = 0;
  const show = (b) => {
    clearTimeout(hideTimer);
    const g = GLOSSARY[+b.dataset.term];
    tip.innerHTML = '';
    const head = document.createElement('strong');
    const own = terms(lang).list[+b.dataset.term];
    head.textContent = own.term;
    tip.append(head, ' ', own.def);
    if (g.lab && g.lab !== labId) {
      const a = document.createElement('a');
      a.href = '#/' + g.lab;
      a.textContent = labTitle(g.lab) + ' →';
      tip.append(document.createElement('br'), a);
    }
    tip.hidden = false;
    const r = b.getBoundingClientRect(), w = Math.min(320, innerWidth - 32);
    tip.style.width = w + 'px';
    tip.style.left = Math.max(16, Math.min(innerWidth - w - 16, r.left + r.width / 2 - w / 2)) + 'px';
    const below = r.bottom + 8, h = tip.offsetHeight;
    tip.style.top = (below + h > innerHeight - 8 ? r.top - h - 8 : below) + 'px';
    current = b;
  };
  const hide = (now) => { clearTimeout(hideTimer); hideTimer = setTimeout(() => { tip.hidden = true; current = null; }, now ? 0 : 180); };
  const over = (e) => { const b = e.target.closest?.('.term'); if (b && page.contains(b)) show(b); };
  const out = (e) => { if (e.target.closest?.('.term')) hide(); };
  const click = (e) => {
    const b = e.target.closest?.('.term');
    if (b && page.contains(b)) show(b);
    else if (!tip.contains(e.target)) hide(true);
  };
  const key = (e) => { if (e.key === 'Escape') hide(true); };
  const keepOpen = () => clearTimeout(hideTimer);
  const leaveTip = () => hide();
  const scrolled = () => hide(true);
  page.addEventListener('mouseover', over);
  page.addEventListener('mouseout', out);
  page.addEventListener('focusin', over);
  page.addEventListener('focusout', out);
  document.addEventListener('click', click);
  document.addEventListener('keydown', key);
  tip.addEventListener('mouseenter', keepOpen);
  tip.addEventListener('mouseleave', leaveTip);
  addEventListener('scroll', scrolled, { passive: true });
  return () => {
    hide(true);
    document.removeEventListener('click', click);
    document.removeEventListener('keydown', key);
    tip.removeEventListener('mouseenter', keepOpen);
    tip.removeEventListener('mouseleave', leaveTip);
    removeEventListener('scroll', scrolled);
  };
}
