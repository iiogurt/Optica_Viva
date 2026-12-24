// Primary sources of the catalogue's entries (js/lib/phenomena.js), keyed by entry name: where the
// effect or its equation was first published, or the earliest text found that states it. Each source is
// [citation (HTML), link, what it gives]. Every one was checked against the publisher's record
// (Crossref) or read in the text it links to; the few without a link are cited from later papers.
// scripts/sources.mjs repeats the check of the DOIs.
// Groups are filled one at a time; an entry without a source shows only its laboratory's references.
const doi = (id) => 'https://doi.org/' + id;
const scan = (id) => 'https://archive.org/details/' + id;

const DERR = 'L. Derr, <em>Photography for Students of Physics and Chemistry</em>, Macmillan (1906)', DERR_L = scan('cu31924031218674');
const PIPER = 'C. W. Piper, <em>A First Book of the Lens</em>, Hazell, Watson &amp; Viney (1901)', PIPER_L = scan('gri_33125013853433');
const ROHR = 'M. von Rohr (ed.), <em>Geometrical Investigation of the Formation of Images in Optical Instruments</em>, H. M. Stationery Office (1920; German original 1904)', ROHR_L = scan('geometricalinves00rohrrich');

export const SOURCES = {
  // ── Geometrical image formation ─────────────────────────────────────────────────────────
  "Refraction (Snell's law)": [
    ['R. Rashed, “A pioneer in anaclastics: Ibn Sahl on burning mirrors and lenses”, <em>Isis</em> 81, 464–491 (1990)', doi('10.1086/355456'), 'the law in a manuscript of about 984, six centuries before Snell'],
  ],
  'Thin-lens imaging': [
    ['E. Halley, “An instance of the excellence of the modern algebra, in the resolution of the problem of finding the foci of optick glasses universally”, <em>Phil. Trans. R. Soc.</em> 17, 960–969 (1693)', doi('10.1098/rstl.1693.0074'), 'one formula for the focus of any lens, for any object distance'],
  ],
  'Thick lenses & cardinal points': [
    ['C. F. Gauss, “Dioptrische Untersuchungen” (1840), in <em>Werke</em> 5, 243–276 (1877)', doi('10.1007/978-3-642-49319-5_7'), 'the principal planes of any centred system'],
    ['K. Halbach, “Matrix representation of Gaussian optics”, <em>Am. J. Phys.</em> 32, 90–108 (1964)', doi('10.1119/1.1970159'), 'the same in matrix form'],
  ],
  'Entrance & exit pupils': [
    [ROHR + ', ch. IX, §256', ROHR_L, 'how the pupils follow from the stop, after Abbe'],
  ],
  'No-parallax point (panoramas)': [
    ['R. Littlefield, “Theory of the ‘no-parallax’ point in panorama photography”, version 1.0 (2006)', 'http://www.janrik.net/PanoPostings/NoParallaxPoint/TheoryOfTheNoParallaxPoint.pdf', 'why the pivot is the entrance pupil and not a nodal point'],
  ],
  'f-number & numerical aperture': [
    ['E. Abbe, “On the estimation of aperture in the microscope”, <em>J. R. Microsc. Soc.</em> 1, 388–423 (1881)', doi('10.1111/j.1365-2818.1881.tb05909.x'), 'numerical aperture as the measure of a lens’s cone'],
  ],
  'Étendue & brightness theorem': [
    ['R. Clausius, “Ueber die Concentration von Wärme- und Lichtstrahlen und die Gränzen ihrer Wirkung”, <em>Ann. Phys.</em> 197, 1–44 (1864)', doi('10.1002/andp.18641970102'), 'no optics can make an image brighter than its source'],
  ],
  'Field of view & crop factor': [
    [DERR + ', p. 89', DERR_L, 'the angle of view from plate size and focal length'],
  ],
  'Depth of field': [
    [ROHR + ', ch. IX, §263, p. 489', ROHR_L, 'the limits from the entrance pupil and the permitted blur'],
  ],
  'Depth of focus': [
    [PIPER + ', §72, pp. 110–111', PIPER_L, 'tells the screen’s tolerance (“depth of definition”) from the object’s (depth of field)'],
  ],
  'Hyperfocal distance': [
    [DERR + ', pp. 78–80', DERR_L, 'derives this formula and tabulates it'],
  ],
  'Perspective & compression': [
    [ROHR + ', ch. IX, §260, pp. 484–486', ROHR_L, 'perspective depends on the position of the entrance pupil alone'],
    ['E. A. Cooper, E. A. Piazza &amp; M. S. Banks, “The perceptual basis of common photographic practice”, <em>J. Vision</em> 12(5), 8 (2012)', doi('10.1167/12.5.8'), 'why long lenses look compressed'],
  ],
  'Projection mappings (fisheye)': [
    ['R. W. Wood, “Fish-eye views, and vision under water”, <em>Phil. Mag.</em> 12, 159–162 (1906)', doi('10.1080/14786440609463529'), 'a hemisphere in one picture, as a fish sees it'],
    ['K. Miyamoto, “Fish eye lens”, <em>J. Opt. Soc. Am.</em> 54, 1060 (1964)', doi('10.1364/JOSA.54.001060'), 'the fisheye lens and its projection'],
  ],
  'Tilt (Scheimpflug) & hinge rule': [
    ['T. Scheimpflug, GB patent 1196 of 1904, “Improved method and apparatus for the systematic alteration or distortion of plane pictures and images by means of lenses and mirrors …”', 'https://patents.google.com/patent/GB190401196A/en', 'the condition that the three planes share one line'],
  ],
  'Shift & keystone correction': [
    [DERR + ', p. 90', DERR_L, 'the rising front, limited by the image circle'],
    [PIPER + ', §69, p. 106', PIPER_L, 'an off-centre plate needs a wider covering angle'],
  ],
  'Bellows factor & pupil magnification': [
    ['D. M. Jacobson, “Photographic lenses tutorial”, version 1.10, rec.photo.lenses FAQ (1996)', 'https://www.faqs.org/faqs/rec-photo/lenses/tutorial/', 'the working f-number with the pupil magnification'],
  ],
  'Focus stacking': [
    ['R. J. Pieper &amp; A. Korpel, “Image processing for extended depth of field”, <em>Appl. Opt.</em> 22, 1449 (1983)', doi('10.1364/AO.22.001449'), 'merges frames focused at different depths'],
  ],
  'Focus breathing': [
    ['K. Tanaka, “Zoom lens without focus-breathing phenomena”, <em>Proc. SPIE</em> 4487, 63–67 (2001)', doi('10.1117/12.450421'), 'a zoom design that avoids it'],
    ['J. Goodsell, V. Blahnik &amp; J. P. Rolland, “Method for minimizing lens breathing with one moving group”, <em>Opt. Express</em> 30, 19494 (2022)', doi('10.1364/OE.457420'), 'a design method for a single focusing group'],
  ],
  'Telecentricity': [
    ['E. Abbe, “Ueber mikrometrische Messung mittelst optischer Bilder”, <em>Sitzungsber. Jena. Ges. Med. Naturw.</em>, 11–17 (1878); described in ' + ROHR + ', p. 481', ROHR_L, 'names telecentric systems and their use for measuring'],
    ['M. Watanabe &amp; S. K. Nayar, “Telecentric optics for focus analysis”, <em>IEEE Trans. Pattern Anal. Mach. Intell.</em> 19, 1360–1365 (1997)', doi('10.1109/34.643894'), 'magnification that does not change with focus'],
  ],
  "Fermat's principle": [
    ['P. de Fermat, “Synthesis ad refractiones” (1662), in <em>Œuvres</em> 1, 173 (1891)', scan('oeuvresdefermat901ferm'), 'the law of refraction from the path of least time'],
  ],
  'Lagrange invariant': [
    ['J.-L. Lagrange, “Sur une loi générale d’optique”, <em>Nouv. Mém. Acad. Berlin</em> (1803), in <em>Œuvres</em> 5, 701 (1870)', scan('oeuvresdelagrang05lagr'), 'the law for any number of lenses'],
  ],
  'Vergence & dioptres': [
    ['F. Monoyer, “Sur l’introduction du système métrique dans le numérotage des verres de lunettes, et sur le choix d’une unité de réfraction”, <em>Annales d’oculistique</em> 68 (1872)', '', 'proposes the dioptre'],
  ],
  'Image circle & coverage': [
    [PIPER + ', §69, p. 106', PIPER_L, 'the smallest circle that includes the plate, centred or not'],
  ],
  'Pinhole camera': [
    ['Lord Rayleigh, “On pin-hole photography”, <em>Phil. Mag.</em> 31, 87–99 (1891)', doi('10.1080/14786449108620080'), 'the best size of the hole'],
  ],
};
