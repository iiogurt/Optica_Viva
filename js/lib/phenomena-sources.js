// Primary sources of the catalogue's entries (js/lib/phenomena.js), keyed by entry name: where the
// effect or its equation was first published, or the earliest text found that states it. Each source is
// [citation (HTML), link, what it gives]. Every one was checked against the publisher's record
// (Crossref) or read in the text it links to; the few without a link are cited from later papers.
// scripts/sources.mjs repeats the check of the DOIs.
// Every entry has at least one (test/catalogue.test.mjs); a new entry needs one too.
const doi = (id) => 'https://doi.org/' + id;
const scan = (id) => 'https://archive.org/details/' + id;

const DERR = 'L. Derr, <em>Photography for Students of Physics and Chemistry</em>, Macmillan (1906)', DERR_L = scan('cu31924031218674');
const PIPER = 'C. W. Piper, <em>A First Book of the Lens</em>, Hazell, Watson &amp; Viney (1901)', PIPER_L = scan('gri_33125013853433');
const ROHR = 'M. von Rohr (ed.), <em>Geometrical Investigation of the Formation of Images in Optical Instruments</em>, H. M. Stationery Office (1920; German original 1904)', ROHR_L = scan('geometricalinves00rohrrich');

// papers that serve several entries
const SEIDEL = 'L. Seidel, “Zur Dioptrik. Ueber die Entwicklung der Glieder 3ter Ordnung …”, <em>Astron. Nachr.</em> 43, 289–332 (1856)', SEIDEL_L = doi('10.1002/asna.18560431902');
const CONRADY = 'A. E. Conrady, “The five aberrations of lens-systems”, <em>Mon. Not. R. Astron. Soc.</em> 79, 60–66 (1918)', CONRADY_L = doi('10.1093/mnras/79.1.60');
const YOUNG = 'T. Young, “The Bakerian Lecture. On the mechanism of the eye”, <em>Phil. Trans. R. Soc.</em> 91, 23–88 (1801)', YOUNG_L = doi('10.1098/rstl.1801.0004');

const RAYLEIGH79 = 'Lord Rayleigh, “Investigations in optics, with special reference to the spectroscope”, <em>Phil. Mag.</em> 8, 261–274 (1879)', RAYLEIGH79_L = doi('10.1080/14786447908639684');
const HOPKINS53 = 'H. H. Hopkins, “On the diffraction theory of optical images”, <em>Proc. R. Soc. A</em> 217, 408 (1953)', HOPKINS53_L = doi('10.1098/rspa.1953.0071');
const CITTERT = 'P. H. van Cittert, “Die wahrscheinliche Schwingungsverteilung in einer von einer Lichtquelle direkt oder mittels einer Linse beleuchteten Ebene”, <em>Physica</em> 1, 201 (1934)', CITTERT_L = doi('10.1016/S0031-8914(34)90026-4');
const FRESNEL = 'A. Fresnel, <em>Œuvres complètes</em> 1 (1866)', FRESNEL_L = scan('uvrescompltesda00fresgoog');
const LAMBERT = 'J. H. Lambert, <em>Photometria</em> (1760), read in E. Anding’s German translation (1892)', LAMBERT_L = scan('lambertsphotome00lambgoog');
const CATRYSSE = 'P. B. Catrysse &amp; B. A. Wandell, “Optical efficiency of image sensor pixels”, <em>J. Opt. Soc. Am. A</em> 19, 1610–1620 (2002)', CATRYSSE_L = doi('10.1364/JOSAA.19.001610');
const GARDNER = 'I. C. Gardner, “Validity of the cosine-fourth-power law of illumination”, <em>J. Res. Natl. Bur. Stand.</em> 39, 213 (1947)', GARDNER_L = doi('10.6028/jres.039.012');
const ISO2720 = 'ISO 2720, <em>General purpose photographic exposure meters (photoelectric type) — Guide to product specification</em> (1974)';
const RAYLEIGH71 = 'J. W. Strutt (Lord Rayleigh), “On the light from the sky, its polarization and colour”, <em>Phil. Mag.</em> 41, 107–120 (1871)', RAYLEIGH71_L = doi('10.1080/14786447108640452');
const JONES41 = 'R. C. Jones, “A new calculus for the treatment of optical systems I …”, <em>J. Opt. Soc. Am.</em> 31, 488–493 (1941)', JONES41_L = doi('10.1364/JOSA.31.000488');
const SHANNON = 'C. E. Shannon, “Communication in the presence of noise”, <em>Proc. IRE</em> 37, 10–21 (1949)', SHANNON_L = doi('10.1109/JRPROC.1949.232969');
const OSTER = 'G. Oster, M. Wasserman &amp; C. Zwerling, “Theoretical interpretation of moiré patterns”, <em>J. Opt. Soc. Am.</em> 54, 169 (1964)', OSTER_L = doi('10.1364/JOSA.54.000169');
const JANESICK87 = 'J. R. Janesick, K. P. Klaasen &amp; T. Elliott, “Charge-coupled-device charge-collection efficiency and the photon-transfer technique”, <em>Opt. Eng.</em> 26, 972–980 (1987)', JANESICK87_L = doi('10.1117/12.7974183');
const ROSE = 'A. Rose, “The sensitivity performance of the human eye on an absolute scale”, <em>J. Opt. Soc. Am.</em> 38, 196 (1948)', ROSE_L = doi('10.1364/JOSA.38.000196');
const HASINOFF = 'S. W. Hasinoff, F. Durand &amp; W. T. Freeman, “Noise-optimal capture for high dynamic range photography”, <em>Proc. IEEE Conf. Computer Vision and Pattern Recognition</em>, 553–560 (2010)', HASINOFF_L = doi('10.1109/CVPR.2010.5540167');
const SHACK = 'R. V. Shack, “The influence of image motion and shutter operation on the photographic transfer function”, <em>Appl. Opt.</em> 3, 1171–1181 (1964)', SHACK_L = doi('10.1364/AO.3.001171');
const WATSON13 = 'A. B. Watson, “High frame rates and human vision: a view through the window of visibility”, <em>SMPTE Motion Imaging J.</em> 122, 18–32 (2013)', WATSON13_L = doi('10.5594/j18266XY');
const FRIED66 = 'D. L. Fried, “Optical resolution through a randomly inhomogeneous medium for very long and very short exposures”, <em>J. Opt. Soc. Am.</em> 56, 1372–1379 (1966)', FRIED66_L = doi('10.1364/JOSA.56.001372');
const GREENWOOD = 'D. P. Greenwood, “Bandwidth specification for adaptive optics systems”, <em>J. Opt. Soc. Am.</em> 67, 390–393 (1977)', GREENWOOD_L = doi('10.1364/JOSA.67.000390');
const KOSCHMIEDER = 'H. Koschmieder, “Theorie der horizontalen Sichtweite”, <em>Beitr. Phys. freien Atmos.</em> 12, 33–53 (1924)';
const HOWELL89 = 'S. B. Howell, “Two-dimensional aperture photometry: signal-to-noise ratio of point-source observations and optimal data-extraction techniques”, <em>Publ. Astron. Soc. Pac.</em> 101, 616 (1989)', HOWELL89_L = doi('10.1086/132477');
const BURROWS = 'C. J. Burrows et al., “The imaging performance of the Hubble Space Telescope”, <em>Astrophys. J.</em> 369, L21 (1991)', BURROWS_L = doi('10.1086/185950');
const THOMPSON05 = 'K. P. Thompson, “Description of the third-order optical aberrations of near-circular pupil optical systems without symmetry”, <em>J. Opt. Soc. Am. A</em> 22, 1389–1401 (2005)', THOMPSON05_L = doi('10.1364/JOSAA.22.001389');
const LEINERT = 'Ch. Leinert et al., “The 1997 reference of diffuse night sky brightness”, <em>Astron. Astrophys. Suppl. Ser.</em> 127, 1–99 (1998)', LEINERT_L = doi('10.1051/aas:1998105');
const REFSDAL = 'S. Refsdal, “The gravitational lens effect”, <em>Mon. Not. R. Astron. Soc.</em> 128, 295–306 (1964)', REFSDAL_L = doi('10.1093/mnras/128.4.295');
const EINSTEIN36 = 'A. Einstein, “Lens-like action of a star by the deviation of light in the gravitational field”, <em>Science</em> 84, 506–507 (1936)', EINSTEIN36_L = doi('10.1126/science.84.2188.506');
const DARWIN59 = 'C. Darwin, “The gravity field of a particle”, <em>Proc. R. Soc. Lond. A</em> 249, 180–194 (1959)', DARWIN59_L = doi('10.1098/rspa.1959.0015');
const GUYON06 = 'O. Guyon et al., “Theoretical limits on extrasolar terrestrial planet detection with coronagraphs”, <em>Astrophys. J. Suppl. Ser.</em> 167, 81–99 (2006)', GUYON06_L = doi('10.1086/507630');
const CASH = 'W. Cash, “Detection of Earth-like planets around nearby stars using a petal-shaped occulter”, <em>Nature</em> 442, 51–53 (2006)', CASH_L = doi('10.1038/nature04930');
const KINGSLAKE85 = 'R. Kingslake, “Development of the photographic objective”, <em>Proc. SPIE</em> 531, 60–67 (1985)', KINGSLAKE85_L = doi('10.1117/12.946503');
const KINGSLAKE60 = 'R. Kingslake, “The development of the zoom lens”, <em>J. SMPTE</em> 69, 534–544 (1960)', KINGSLAKE60_L = doi('10.5594/J15571');
const BUHLER = 'J. Buhler &amp; D. Wexler, “A phenomenological model for bokeh rendering”, <em>ACM SIGGRAPH 2002 Conf. Abstracts and Applications</em>, 142 (2002)', BUHLER_L = doi('10.1145/1242073.1242155');
const MANNOS = 'J. L. Mannos &amp; D. J. Sakrison, “The effects of a visual fidelity criterion of the encoding of images”, <em>IEEE Trans. Inf. Theory</em> 20, 525–536 (1974)', MANNOS_L = doi('10.1109/TIT.1974.1055250');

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
    ['F. Monoyer, “Sur l’introduction du système métrique dans le numérotage des verres de lunettes, et sur le choix d’une unité de réfraction”, <em>Annales d’oculistique</em> 68, 105–117 (1872)', '', 'proposes the dioptre'],
  ],
  'Image circle & coverage': [
    [PIPER + ', §69, p. 106', PIPER_L, 'the smallest circle that includes the plate, centred or not'],
  ],
  'Pinhole camera': [
    ['Lord Rayleigh, “On pin-hole photography”, <em>Phil. Mag.</em> 31, 87–99 (1891)', doi('10.1080/14786449108620080'), 'the best size of the hole'],
  ],

  // ── Monochromatic aberrations ───────────────────────────────────────────────────────────
  'Spherical aberration': [
    ['A. E. Conrady, “On the spherical correction of object-glasses”, <em>Mon. Not. R. Astron. Soc.</em> 65, 594–608 (1905)', doi('10.1093/mnras/65.6.594'), 'spherical aberration as a wavefront error, growing with the fourth power of the aperture'],
  ],
  Coma: [
    [SEIDEL, SEIDEL_L, 'one of the five third-order aberrations'],
    [CONRADY, CONRADY_L, 'why the zones of the pupil add up to a comet'],
  ],
  Astigmatism: [
    [YOUNG, YOUNG_L, 'the two foci of an oblique pencil, and the astigmatism of Young’s own eye'],
  ],
  'Field curvature (Petzval)': [
    ['J. Petzval, <em>Bericht über die Ergebnisse einiger dioptrischer Untersuchungen</em>, Hartleben (1843), pp. 26–27', scan('1843Bericht_Ergebnisse-BP66-5'), 'the theorem, stated without proof'],
  ],
  Distortion: [
    [CONRADY, CONRADY_L, 'the term that depends on the field alone and stays however small the stop'],
    ['J. G. Fryer &amp; D. C. Brown, “Lens distortion for close-range photogrammetry”, <em>Photogramm. Eng. Remote Sens.</em> 52, 51–58 (1986)', 'https://ui.adsabs.harvard.edu/abs/1986PgERS..52...51F/abstract', 'the distortion model of camera calibration, at close focus'],
  ],
  'Decentering & tilt (tolerances)': [
    ['A. E. Conrady, “Decentred lens-systems”, <em>Mon. Not. R. Astron. Soc.</em> 79, 384–390 (1919)', doi('10.1093/mnras/79.5.384'), 'the uniform coma and the distortion that centring errors add'],
    ['D. C. Brown, “Decentering distortion of lenses”, <em>Photogramm. Eng.</em> 32, 444–462 (1966)', '', 'puts Conrady’s result into the form used in camera calibration'],
  ],
  'Focus shift on stopping down': [
    ['A. E. Conrady, “Star-discs”, <em>Mon. Not. R. Astron. Soc.</em> 79, 575–593 (1919)', doi('10.1093/mnras/79.8.575'), 'best focus lies midway between the paraxial and marginal foci, so it moves with the aperture'],
  ],
  'Higher-order aberrations': [
    ['H. A. Buchdahl, “Optical aberration coefficients I. The coefficient of tertiary spherical aberration”, <em>J. Opt. Soc. Am.</em> 46, 941 (1956)', doi('10.1364/JOSA.46.000941'), 'secondary and tertiary coefficients, surface by surface'],
    ['J. Sasián, “Theory of sixth-order wave aberrations”, <em>Appl. Opt.</em> 49, D69 (2010)', doi('10.1364/AO.49.000D69'), 'the sixth-order wavefront terms'],
  ],
  'Pupil aberration': [
    ['I. C. Gardner, “Validity of the cosine-fourth-power law of illumination”, <em>J. Res. Natl. Bur. Stand.</em> 39, 213 (1947)', doi('10.6028/jres.039.012'), 'an entrance pupil that grows with field angle departs from cos⁴'],
    ['J. Sasián, “Interpretation of pupil aberrations in imaging systems”, <em>Proc. SPIE</em> 6342, 634208 (2006)', doi('10.1117/12.692195'), 'what each pupil aberration does to the beam'],
  ],
  'Wavefront error & Strehl ratio': [
    ['V. N. Mahajan, “Strehl ratio for primary aberrations in terms of their aberration variance”, <em>J. Opt. Soc. Am.</em> 73, 860 (1983)', doi('10.1364/JOSA.73.000860'), 'shows that this exponential is closer than Maréchal’s formula of 1947'],
  ],
  'Transverse ray aberration': [
    ['J. L. Rayces, “Exact relation between wave aberration and ray aberration”, <em>Optica Acta</em> 11, 85–88 (1964)', doi('10.1080/713817854'), 'the exact relation, of which this equation is the usual approximation'],
  ],
  'Aspheric surfaces': [
    ['A. E. Conrady, “Optical systems with non-spherical surfaces”, <em>Mon. Not. R. Astron. Soc.</em> 80, 320–328 (1920)', doi('10.1093/mnras/80.3.320'), 'what an aspheric surface changes in the five aberrations'],
    ['G. W. Forbes, “Shape specification for axially symmetric optical surfaces”, <em>Opt. Express</em> 15, 5218 (2007)', doi('10.1364/OE.15.005218'), 'why this polynomial is numerically poor, and better ones'],
  ],
  'Seidel sums': [
    [SEIDEL, SEIDEL_L, 'the five sums over the surfaces'],
  ],
  'Zernike polynomials': [
    ['F. Zernike, “Beugungstheorie des Schneidenverfahrens und seiner verbesserten Form, der Phasenkontrastmethode”, <em>Physica</em> 1, 689–704 (1934)', doi('10.1016/S0031-8914(34)80259-5'), 'introduces the polynomials'],
    ['R. J. Noll, “Zernike polynomials and atmospheric turbulence”, <em>J. Opt. Soc. Am.</em> 66, 207 (1976)', doi('10.1364/JOSA.66.000207'), 'the numbering and normalisation used here'],
  ],
  'Abbe sine condition & aplanatism': [
    ['E. Abbe, “Beiträge zur Theorie des Mikroskops und der mikroskopischen Wahrnehmung”, <em>Arch. Mikrosk. Anat.</em> 9, 413–468 (1873)', doi('10.1007/BF02956173'), 'states the condition, in a single sentence'],
    ['A. E. Conrady, “The optical sine-condition”, <em>Mon. Not. R. Astron. Soc.</em> 65, 501–509 (1905)', doi('10.1093/mnras/65.5.501'), 'its history and a simple proof'],
  ],
  'Coddington equations': [
    [YOUNG, YOUNG_L, 'the tangential equation; Young added the sagittal one in 1807'],
    ['H. Coddington, <em>A Treatise on the Reflexion and Refraction of Light</em>, Cambridge (1829); history in ' + ROHR + ', pp. 203–205', ROHR_L, 'the clear account that gave the equations their name'],
  ],
  'Stop shift': [
    [CONRADY, CONRADY_L, 'derives the off-axis aberrations from the spherical one and the offset of the oblique pencil'],
    [ROHR + ', ch. VII, §211, pp. 394–396', ROHR_L, 'correcting a lens by the position of its stop'],
  ],
  'Ritchey–Chrétien aplanat': [
    ['H. Chrétien, “Le télescope de Newton et le télescope aplanétique”, <em>Rev. d’Optique</em> 1, 13–22 and 49–64 (1922)', '', 'the design of the two mirrors'],
    ['C. G. Wynne, “Ritchey-Chrétien telescopes and extended field systems”, <em>Astrophys. J.</em> 152, 675 (1968)', doi('10.1086/149587'), 'the shapes of both mirrors, the aberrations that remain, and field correctors'],
  ],

  // ── Chromatic effects ───────────────────────────────────────────────────────────────────
  'Dispersion (Sellmeier)': [
    ['W. Sellmeier, “Zur Erklärung der abnormen Farbenfolge im Spectrum einiger Substanzen”, <em>Ann. Phys.</em> 219, 272–282 (1871)', doi('10.1002/andp.18712190612'), 'dispersion from resonances of the material'],
  ],
  'Abbe number': [
    ['H. Hovestadt, <em>Jena Glass and its Scientific and Industrial Applications</em>, Macmillan (1902), p. 24', scan('jenaglassitsscie00hoveuoft'), 'the reciprocal of the dispersive power, tabulated for 76 of Schott and Abbe’s glasses'],
  ],
  'Longitudinal chromatic aberration (LoCA)': [
    [ROHR + ', ch. VI, §195', ROHR_L, 'the focus error of thin lenses from power and Abbe number'],
  ],
  'Lateral chromatic aberration (LaCA)': [
    [ROHR + ', ch. VI, §191, p. 348', ROHR_L, 'how the magnification changes with colour'],
    ['T. E. Boult &amp; G. Wolberg, “Correcting chromatic aberrations using image warping”, <em>Proc. IEEE CVPR</em>, 684–687 (1992)', doi('10.1109/CVPR.1992.223201'), 'undoing it by resizing the colour channels'],
  ],
  'Achromat condition': [
    ['J. Dollond, “An account of some experiments concerning the different refrangibility of light …”, <em>Phil. Trans. R. Soc.</em> 50, 733–743 (1757)', doi('10.1098/rstl.1757.0099'), 'two glasses can bend light without splitting its colours'],
    [ROHR + ', ch. VI, §195', ROHR_L, 'the condition as an equation'],
  ],
  'Secondary spectrum & apochromats': [
    [ROHR + ', ch. VI, §199, pp. 364–365', ROHR_L, 'the residual colour, and why ordinary glasses cannot remove it'],
    ['M. Herzberger &amp; N. R. McClure, “The design of superachromatic lenses”, <em>Appl. Opt.</em> 2, 553 (1963)', doi('10.1364/AO.2.000553'), 'glasses that bring more than three colours together'],
  ],
  Spherochromatism: [
    [ROHR + ', ch. VI, §203, p. 376', ROHR_L, 'spherical aberration at each colour, plotted for a Petzval portrait lens'],
  ],
  'Spectral rendering through lens and sensor': [
    ['P. Y. Maeda, P. B. Catrysse &amp; B. A. Wandell, “Integrating lens design with digital camera simulation”, <em>Proc. SPIE</em> 5678, 48 (2005)', doi('10.1117/12.588153'), 'a multispectral scene through the lens’s PSF at each wavelength to the sensor'],
  ],
  'Purple fringing': [
    ['P. Stec, L. Murray &amp; A. Drimbarean, US patent 8,339,462, “Methods and apparatuses for addressing chromatic abberations and purple fringing” (2012)', 'https://patents.google.com/patent/US8339462B2/en', 'the parts played by lens colour and sensor blooming'],
  ],
  'Atmospheric dispersion': [
    ['A. V. Filippenko, “The importance of atmospheric differential refraction in spectrophotometry”, <em>Publ. Astron. Soc. Pac.</em> 94, 715–721 (1982)', doi('10.1086/131052'), 'the size of the effect against wavelength and height above the horizon'],
    ['C. G. Wynne &amp; S. P. Worswick, “Atmospheric dispersion correctors at the Cassegrain focus”, <em>Mon. Not. R. Astron. Soc.</em> 220, 657–670 (1986)', doi('10.1093/mnras/220.3.657'), 'prisms that correct it'],
  ],
  'Rainbows, prisms & halos': [
    ['R. Descartes, “De l’arc-en-ciel”, in <em>Les Météores</em>, discours 8, with the <em>Discours de la méthode</em>, Leiden (1637)', scan('discoursdelamet00desca'), 'finds the 42° bow by tracing rays through a drop'],
    ['I. Newton, <em>Opticks</em>, book I, part II, prop. IX, 4th ed. (1730)', scan('opticksortreatis1730newt'), 'its colours: from 40° 17′ to 42° 2′'],
  ],
  'Partial dispersion & the glass map': [
    ['SCHOTT AG, TIE-29, “Refractive index and dispersion” (2005)', 'https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/10/tie-29_refractive_index_v2_us.pdf', 'this normal line, drawn through the glasses K7 and F2'],
    [ROHR + ', ch. VI, §199', ROHR_L, 'an early glass map with a normal line of its own'],
  ],
  'Ocular chromatic aberration': [
    ['R. E. Bedford &amp; G. Wyszecki, “Axial chromatic aberration of the human eye”, <em>J. Opt. Soc. Am.</em> 47, 564–565 (1957)', doi('10.1364/JOSA.47.0564_1'), 'an early measurement across the spectrum'],
    ['L. N. Thibos, M. Ye, X. Zhang &amp; A. Bradley, “The chromatic eye: a new reduced-eye model of ocular chromatic aberration in humans”, <em>Appl. Opt.</em> 31, 3594 (1992)', doi('10.1364/AO.31.003594'), 'new measurements and the simple eye model that fits them'],
  ],

  // ── Diffraction and wave optics ─────────────────────────────────────────────────────────
  'Diffraction gratings & resolving power': [
    [RAYLEIGH79, RAYLEIGH79_L, 'a grating resolves in proportion to its number of lines'],
    ['H. A. Rowland, “Preliminary notice of the results accomplished in the manufacture and theory of gratings for optical purposes”, <em>Nature</em> 26, 211–213 (1882)', doi('10.1038/026211b0'), 'the ruled gratings that made high resolution practical'],
  ],
  'Blaze & order overlap': [
    ['R. W. Wood, “The echelette grating for the infra-red”, <em>Phil. Mag.</em> 20, 770–778 (1910)', doi('10.1080/14786441008636964'), 'grooves shaped to send the light into chosen orders'],
  ],
  'Prism spectroscopy': [
    [RAYLEIGH79, RAYLEIGH79_L, 'the resolving power from the thickness of glass, whatever the angles'],
  ],
  Caustics: [
    ['M. V. Berry &amp; C. Upstill, “Catastrophe optics: morphologies of caustics and their diffraction patterns”, <em>Prog. Opt.</em> 18, 257–346 (1980)', doi('10.1016/S0079-6638(08)70215-4'), 'the few stable shapes a caustic can take'],
  ],
  'Airy disk': [
    ['G. B. Airy, “On the diffraction of an object-glass with circular aperture …”, <em>Trans. Camb. Phil. Soc.</em> 5 (1835)', doi('10.1163/9789004460409_mor2-b20773262'), 'the pattern of a circular aperture, worked out for a telescope'],
  ],
  'Rayleigh, Sparrow & Dawes limits': [
    [RAYLEIGH79, RAYLEIGH79_L, 'Rayleigh’s criterion'],
    ['C. M. Sparrow, “On spectroscopic resolving power”, <em>Astrophys. J.</em> 44, 76 (1916)', doi('10.1086/142271'), 'the criterion of a vanishing dip'],
    ['W. R. Dawes, “Catalogue of micrometrical measurements of double stars”, <em>Mon. Not. R. Astron. Soc.</em> 27, 217–238 (1867)', doi('10.1093/mnras/27.6.217'), 'the limit found by eye on double stars through many apertures'],
  ],
  'Diffraction-limited aperture': [
    ['F. H. Perrin &amp; J. H. Altman, “Studies in the resolving power of photographic emulsions III. The effect of the relative aperture of the camera lens on the measured value”, <em>J. Opt. Soc. Am.</em> 41, 1038 (1951)', doi('10.1364/JOSA.41.001038'), 'the same balance on film: which f-numbers cost resolution'],
  ],
  'Diffraction spikes (spiders, struts)': [
    ['J. E. Harvey &amp; C. Ftaclas, “Diffraction effects of telescope secondary mirror spiders on various image-quality criteria”, <em>Appl. Opt.</em> 34, 6337 (1995)', doi('10.1364/AO.34.006337'), 'what struts do to the image, by several measures'],
  ],
  'Sunstars (iris starbursts)': [
    ['M. Lendermann, J. S. Q. Tan, J. M. Koh &amp; K. H. Cheong, “Computational imaging prediction of starburst-effect diffraction spikes”, <em>Sci. Rep.</em> 8 (2018)', doi('10.1038/s41598-018-34400-z'), 'starbursts computed from the shape of the aperture'],
  ],
  'Segmented-mirror PSF': [
    ['N. Yaitskova, K. Dohlen &amp; P. Dierickx, “Analytical study of diffraction effects in extremely large segmented telescopes”, <em>J. Opt. Soc. Am. A</em> 20, 1563 (2003)', doi('10.1364/JOSAA.20.001563'), 'the PSF of hexagonal segments, with their gaps and errors'],
  ],
  'Central obstruction': [
    ['E. H. Linfoot &amp; E. Wolf, “Diffraction images in systems with an annular aperture”, <em>Proc. Phys. Soc. B</em> 66, 145–149 (1953)', doi('10.1088/0370-1301/66/2/312'), 'the image in and out of focus; the focal plane goes back to Airy'],
  ],
  'Optical transfer function (MTF)': [
    [HOPKINS53, HOPKINS53_L, 'the image of any object as a sum over spatial frequencies'],
  ],
  'Diffraction cut-off frequency': [
    ['E. Abbe, “Beiträge zur Theorie des Mikroskops und der mikroskopischen Wahrnehmung”, <em>Arch. Mikrosk. Anat.</em> 9, 413–468 (1873)', doi('10.1007/BF02956173'), 'detail finer than the aperture admits never reaches the image'],
    [HOPKINS53, HOPKINS53_L, 'the limit for any degree of coherence'],
  ],
  'Defocus OTF & spurious resolution': [
    ['H. H. Hopkins, “The frequency response of a defocused optical system”, <em>Proc. R. Soc. A</em> 231, 91 (1955)', doi('10.1098/rspa.1955.0158'), 'the exact response, compared with this geometrical one'],
  ],
  'Fresnel diffraction & defocus rings': [
    [FRESNEL + ', p. 247: “Mémoire sur la diffraction de la lumière” (1819)', FRESNEL_L, 'diffraction as the sum of secondary waves'],
    ['E. Wolf, “Light distribution near focus in an error-free diffraction image”, <em>Proc. R. Soc. A</em> 204 (1951)', doi('10.1098/rspa.1951.0010'), 'the rings of a defocused point'],
  ],
  Apodisation: [
    ['P. Jacquinot &amp; B. Roizen-Dossier, “Apodisation”, <em>Prog. Opt.</em> 3, 29–186 (1964)', doi('10.1016/S0079-6638(08)70570-5'), 'the standard review'],
  ],
  'Poisson–Arago spot': [
    [FRESNEL + ', note I to the prize memoir, p. 365', FRESNEL_L, 'Fresnel’s own account of Poisson’s remark, and the calculation'],
    ['J. E. Harvey &amp; J. L. Forgham, “The spot of Arago: New relevance for an old phenomenon”, <em>Am. J. Phys.</em> 52, 243–247 (1984)', doi('10.1119/1.13681'), 'the history and a modern treatment'],
  ],
  "Babinet's principle": [
    ['J. Babinet, “Mémoires d’optique météorologique”, <em>C. R. Acad. Sci.</em> 4, 638–648 (1837), pp. 643–644', scan('ComptesRendusAcademieDesSciences0004'), 'a small opaque body acts like an opening of the same shape'],
  ],
  "Young's double slit": [
    ['T. Young, “The Bakerian Lecture. Experiments and calculations relative to physical optics”, <em>Phil. Trans. R. Soc.</em> 94, 1–16 (1804)', doi('10.1098/rstl.1804.0001'), 'the experiments that showed light interferes'],
  ],
  "Maxwell's equations on a grid (FDTD)": [
    ['K. S. Yee, “Numerical solution of initial boundary value problems involving Maxwell’s equations in isotropic media”, <em>IEEE Trans. Antennas Propag.</em> 14, 302–307 (1966)', doi('10.1109/TAP.1966.1138693'), 'the staggered grid used here'],
  ],
  'Stellar interferometry (van Cittert–Zernike)': [
    ['A. A. Michelson &amp; F. G. Pease, “Measurement of the diameter of alpha Orionis with the interferometer”, <em>Astrophys. J.</em> 53, 249 (1921)', doi('10.1086/142603'), 'the first diameter of a star other than the Sun'],
    [CITTERT, CITTERT_L, 'the theorem, first form'],
    ['F. Zernike, “The concept of degree of coherence and its application to optical problems”, <em>Physica</em> 5, 785–795 (1938)', doi('10.1016/S0031-8914(38)80203-2'), 'the theorem, by a simpler route'],
  ],
  'Aperture synthesis & CLEAN': [
    ['M. Ryle &amp; A. Hewish, “The synthesis of large radio telescopes”, <em>Mon. Not. R. Astron. Soc.</em> 120, 220–230 (1960)', doi('10.1093/mnras/120.3.220'), 'a large aperture built up from small ones'],
    ['J. A. Högbom, “Aperture synthesis with a non-regular distribution of interferometer baselines”, <em>Astron. Astrophys. Suppl.</em> 15, 417–426 (1974)', 'https://ui.adsabs.harvard.edu/abs/1974A%26AS...15..417H/abstract', 'the CLEAN procedure'],
  ],
  'Coherence & speckle': [
    ['J. W. Goodman, “Some fundamental properties of speckle”, <em>J. Opt. Soc. Am.</em> 66, 1145 (1976)', doi('10.1364/JOSA.66.001145'), 'speckle as a random walk; its contrast and how to reduce it'],
    [CITTERT, CITTERT_L, 'coherence from the angular size of the source'],
  ],
  'Coherent vs incoherent imaging': [
    [HOPKINS53, HOPKINS53_L, 'both as limits of partially coherent imaging'],
  ],
  'Thin-film interference': [
    ['I. Newton, <em>Opticks</em>, book II, part I, 4th ed. (1730)', scan('opticksortreatis1730newt'), 'the thickness for one colour grows as the secant of the angle: this equation, found by measurement'],
  ],
  'Encircled energy': [
    ['E. Wolf, “Light distribution near focus in an error-free diffraction image”, <em>Proc. R. Soc. A</em> 204 (1951)', doi('10.1098/rspa.1951.0010'), 'the fraction of the light inside a circle, in focus and near it'],
  ],
  'Gaussian beams': [
    ['G. D. Boyd &amp; J. P. Gordon, “Confocal multimode resonator for millimeter through optical wavelength masers”, <em>Bell Syst. Tech. J.</em> 40, 489–508 (1961)', doi('10.1002/j.1538-7305.1961.tb01626.x'), 'Gaussian modes in a laser cavity'],
    ['H. Kogelnik &amp; T. Li, “Laser beams and resonators”, <em>Appl. Opt.</em> 5, 1550 (1966)', doi('10.1364/AO.5.001550'), 'the standard tutorial'],
  ],
  'Fresnel zone plates': [
    ['J. L. Soret, “Ueber die durch Kreisgitter erzeugten Diffractionsphänomene”, <em>Ann. Phys.</em> 232, 99–113 (1875)', doi('10.1002/andp.18752320906'), 'circular gratings that focus light'],
  ],
  'Talbot self-imaging': [
    ['H. F. Talbot, “Facts relating to optical science. No. IV”, <em>Phil. Mag.</em> 9, 401–407 (1836)', doi('10.1080/14786443608649032'), 'the discovery'],
    ['Lord Rayleigh, “On copying diffraction-gratings, and on some phenomena connected therewith”, <em>Phil. Mag.</em> 11 (1881)', doi('10.1080/14786448108626995'), 'the explanation, checked with a coarse grating'],
  ],

  // ── Radiometry and illumination ─────────────────────────────────────────────────────────
  'Camera equation': [
    [GARDNER, GARDNER_L, 'the fall-off across the field, and when it holds exactly'],
    ['R. Kingslake, “The effective aperture of a photographic objective”, <em>J. Opt. Soc. Am.</em> 35, 518–520 (1945)', doi('10.1364/JOSA.35.000518'), 'the aperture that counts for the light on the film'],
  ],
  'Exposure value': [
    [ISO2720, '', 'the standard for the meters that give this value'],
  ],
  'T-stops': [
    ['E. Berlant, “A system of lens stop calibration by transmission”, <em>J. Soc. Motion Pict. Eng.</em> 46, 17–25 (1946)', doi('10.5594/J11862'), 'the transmission of 100 lenses and a way to mark stops by it'],
  ],
  'Natural vignetting (cos⁴)': [
    ['M. Reiss, “The cos⁴ law of illumination”, <em>J. Opt. Soc. Am.</em> 35, 283–288 (1945)', doi('10.1364/JOSA.35.000283'), 'the law examined for photographic lenses'],
    [GARDNER, GARDNER_L, 'the conditions under which it is exact'],
  ],
  'Mechanical vignetting': [
    ['N. Asada, A. Amano &amp; M. Baba, “Photometric calibration of zoom lens systems”, <em>Proc. 13th Int. Conf. Pattern Recognition</em> 1, 186–190 (1996)', doi('10.1109/ICPR.1996.546016'), 'vignetting calibrated over the settings of a zoom'],
    ['M. Aggarwal, H. Hua &amp; N. Ahuja, “On cosine-fourth and vignetting effects in real lenses”, <em>Proc. 8th IEEE Int. Conf. Computer Vision</em> 1, 472–479 (2001)', doi('10.1109/ICCV.2001.937554'), 'what real lenses do beside the cos⁴ law'],
  ],
  'Pixel vignetting': [
    [CATRYSSE, CATRYSSE_L, 'the light lost in a pixel, calculated and measured'],
  ],
  'Inverse-square law': [
    ['J. Kepler, <em>Ad Vitellionem paralipomena</em> (1604), ch. I, proposition IX', scan('advitellionempar00kepl'), 'light thins out as the sphere it fills grows'],
    [LAMBERT + ', §§ 48–60', LAMBERT_L, 'the law tested with candles and mirrors'],
  ],
  'Lambertian reflection': [
    [LAMBERT + ', §§ 81–84', LAMBERT_L, 'the cosine law, with the angle counted from the surface'],
  ],
  'Surface-brightness conservation': [
    [LAMBERT + ', § 794', LAMBERT_L, 'the brightness of an image does not depend on the distance'],
    ['I. M. H. Etherington, “On the definition of distance in general relativity”, <em>Phil. Mag.</em> 15, 761–773 (1933)', doi('10.1080/14786443309462220'), 'the relation between distances behind the law in curved space'],
  ],
  'Film characteristic curve & grain': [
    ['F. Hurter &amp; V. C. Driffield, “Photo-chemical investigations and a new method of determination of the sensitiveness of photographic plates”, <em>J. Soc. Chem. Ind.</em> 9, no. 5 (1890)', scan('photo-chemical-investigations-hurter-driffield-1890'), 'density as a logarithm, and the four periods of the curve'],
    ['P. G. Nutting, “On the absorption of light in heterogeneous media”, <em>Phil. Mag.</em> 26, 423–426 (1913)', doi('10.1080/14786441308634988'), 'density from the number and size of the grains'],
  ],
  'Reciprocity failure': [
    ['K. Schwarzschild, “On the deviations from the law of reciprocity for bromide of silver gelatine”, <em>Astrophys. J.</em> 11, 89 (1900)', doi('10.1086/140669'), 'the power law, with p = 0.86 for his plates'],
  ],
  'Flat-field calibration': [
    ['G. E. Healey &amp; R. Kondepudy, “Radiometric CCD camera calibration and noise estimation”, <em>IEEE Trans. Pattern Anal. Mach. Intell.</em> 16, 267–276 (1994)', doi('10.1109/34.276126'), 'removing the pattern that dark current and uneven response leave'],
  ],
  'Photometric units': [
    ['16th General Conference on Weights and Measures, Resolution 3 (1979)', 'https://www.bipm.org/en/committees/cg/cgpm/16-1979/resolution-3', 'the candela defined by 683 lumens per watt'],
    ['K. S. Gibson &amp; E. P. T. Tyndall, “Visibility of radiant energy”, <em>Sci. Pap. Bur. Stand.</em> 19, 131 (1923)', doi('10.6028/nbsscipaper.154'), 'the eye’s response measured on 52 observers'],
  ],
  'Exposure metering & sunny 16': [
    [ISO2720, '', 'the meter equation and its constant'],
    ['L. A. Jones &amp; H. R. Condit, “The brightness scale of exterior scenes and the computation of correct photographic exposure”, <em>J. Opt. Soc. Am.</em> 31, 651–678 (1941)', doi('10.1364/JOSA.31.000651'), 'the brightness of real outdoor scenes'],
  ],
  'Blackbody radiation': [
    ['M. Planck, “Ueber das Gesetz der Energieverteilung im Normalspectrum”, <em>Ann. Phys.</em> 309, 553–563 (1901)', doi('10.1002/andp.19013090310'), 'the spectrum'],
    ['W. Wien, “Temperatur und Entropie der Strahlung”, <em>Ann. Phys.</em> 288, 132–165 (1894)', doi('10.1002/andp.18942880511'), 'the thermodynamics behind the displacement law'],
  ],
  'Infrared & ultraviolet photography': [
    ['R. W. Wood, “Photography by invisible rays”, <em>Photogr. J.</em> 50, 329–338 (1910)', '', 'photographs taken in infrared and ultraviolet light'],
    [RAYLEIGH71, RAYLEIGH71_L, 'the inverse fourth power of the wavelength'],
  ],
  'Astronomical magnitudes': [
    ['N. Pogson, “Magnitudes of thirty-six of the minor planets …”, <em>Mon. Not. R. Astron. Soc.</em> 17, 12 (1856)', doi('10.1093/mnras/17.1.12'), 'a ratio of 2.512 for one magnitude'],
  ],

  // ── Stray light ─────────────────────────────────────────────────────────────────────────
  'Fresnel reflection': [
    [FRESNEL + ', p. 649: a notebook of 1819', FRESNEL_L, 'an early derivation; at normal incidence it already gives this equation'],
  ],
  'Ghost images': [
    ['T. Kojima, T. Matsumaru &amp; M. Banno, “Computer-simulation analysis of ghost images in photographic objectives”, <em>Proc. SPIE</em> 237, 504 (1980)', doi('10.1117/12.959121'), 'computed ghosts compared with ghosts on film'],
    ['M. Hullin, E. Eisemann, H.-P. Seidel &amp; S. Lee, “Physically-based real-time lens flare rendering”, <em>ACM Trans. Graph.</em> 30(4) (2011)', doi('10.1145/2010324.1965003'), 'every pair of reflections traced through the lens'],
  ],
  'Anti-reflection coatings': [
    ['Carl Zeiss, German patent 685 767, filed 1935 (1939)', 'https://patents.google.com/patent/DE685767C/de', 'more light through optical parts by a layer of lower index'],
    ['J. Strong, “On a method of decreasing the reflection from nonmetallic substances”, <em>J. Opt. Soc. Am.</em> 26, 73–74 (1936)', doi('10.1364/JOSA.26.000073'), 'a method for reducing the reflection of glass and other nonmetals'],
  ],
  'Veiling glare': [
    ['G. Kuwabara, “On the flare of lenses”, <em>J. Opt. Soc. Am.</em> 43, 53–57 (1953)', doi('10.1364/JOSA.43.000053'), 'glare from reflections told apart from glare by dust and scratches'],
    ['J. J. McCann &amp; A. Rizzi, “Veiling glare: the dynamic range limit of HDR images”, <em>Proc. SPIE</em> 6492, 649213 (2007)', doi('10.1117/12.703042'), 'how glare limits the range a camera can record'],
  ],
  'Sensor (red-dot) flare': [
    ['S. Bae et al., “Quantitative analysis of petal flare depending on pixel size in CMOS image sensors”, <em>Ext. Abstr. Solid State Devices and Materials</em> (2022)', doi('10.7567/SSDM.2022.G-5-02'), 'the flare against pixel size'],
  ],
  'Filter ghosts': [
    ['M. A. Quijada et al., “Spectral and imaging performance of WFC3 interference filters”, <em>Proc. SPIE</em> 6265, 626531 (2006)', doi('10.1117/12.672352'), 'ghosts of 10–15% in some Hubble filters, and their replacement'],
  ],
  'Surface-roughness scatter': [
    ['H. E. Bennett &amp; J. O. Porteus, “Relation between surface roughness and specular reflectance at normal incidence”, <em>J. Opt. Soc. Am.</em> 51, 123–129 (1961)', doi('10.1364/JOSA.51.000123'), 'the relation at normal incidence, with its experimental test'],
    ['J. E. Harvey, N. Choi, S. Schroeder &amp; A. Duparré, “Total integrated scatter from surfaces with arbitrary roughness, correlation widths, and incident angles”, <em>Opt. Eng.</em> 51, 013402 (2012)', doi('10.1117/1.OE.51.1.013402'), 'other angles, and which roughness counts'],
  ],
  'Baffles & stray-light suppression': [
    ['R. P. Breault, “Problems and techniques in stray radiation suppression”, <em>Proc. SPIE</em> 107, 2–23 (1977)', doi('10.1117/12.964591'), 'the three factors a designer can reduce'],
  ],
  'Total internal reflection': [
    ['J. Kepler, <em>Dioptrice</em> (1611), proposition XIII', scan('DioptriceByJohannesKeplerAkaIoannisKepleri'), 'no ray inclined more than 42° leaves the crystal'],
  ],
  'Lens hoods': [
    ['R. Crema, US patent 5,126,881, Leica Camera (1992)', 'https://patents.google.com/patent/US5126881A/en', 'one example: a hood with a rectangular opening and a mask for stray light'],
  ],
  'Dust & scratches on optics': [
    ['R. G. Willson, M. W. Maimone, A. E. Johnson &amp; L. M. Scherr, “An optical model for image artifacts produced by dust particles on lenses”, <em>Proc. i-SAIRAS</em> (2005)', 'https://www-robotics.jpl.nasa.gov/media/documents/3_willson_11b.pdf', 'the shadow’s depth is the ratio of the particle’s area to the aperture’s'],
  ],
  Halation: [
    ['A. Cornu, “Sur le halo des lames épaisses, ou halo photographique, et les moyens de le faire disparaître”, <em>J. Phys. Théor. Appl.</em> 9, 270–277 (1890)', doi('10.1051/jphystap:018900090027000'), 'the ring explained, and how to remove it'],
  ],

  // ── Polarisation ────────────────────────────────────────────────────────────────────────
  "Brewster's angle": [
    ['D. Brewster, “On the laws which regulate the polarisation of light by reflexion from transparent bodies …”, <em>Phil. Trans. R. Soc.</em> 105, 125–159 (1815)', doi('10.1098/rstl.1815.0010'), '“the index of refraction is the tangent of the angle of polarisation”'],
  ],
  "Malus's law (polarisers)": [
    ['É. L. Malus, <em>Théorie de la double réfraction de la lumière dans les substances cristallisées</em> (1810), pp. 217 and 232', scan('india.history.resource.17234'), 'the squared cosine, for crystals and for light reflected twice'],
  ],
  'Sky polarisation': [
    [RAYLEIGH71, RAYLEIGH71_L, 'the light scattered at each angle, and its polarisation'],
  ],
  Birefringence: [
    ['C. Huygens, <em>Treatise on Light</em> (1690), ch. V, in S. P. Thompson’s translation', 'https://www.gutenberg.org/ebooks/14725', 'the double image in Iceland crystal from spheroidal waves'],
  ],
  'Stress birefringence': [
    ['D. Brewster, “On the communication of the structure of doubly refracting crystals to glass, muriate of soda, fluor spar, and other substances, by mechanical compression and dilatation …”, <em>Phil. Trans. R. Soc.</em> 106, 156–178 (1816)', doi('10.1098/rstl.1816.0011'), 'pressed or stretched glass becomes doubly refracting'],
    ['J. C. Maxwell, “On the equilibrium of elastic solids”, <em>Trans. R. Soc. Edinburgh</em> 20, 87–120 (1853)', doi('10.1017/S0080456800033044'), 'the theory of stress in solids, with its effect on polarised light'],
  ],
  'Polarisation aberrations': [
    ['J. P. McGuire &amp; R. A. Chipman, “Polarization aberrations. 1. Rotationally symmetric optical systems”, <em>Appl. Opt.</em> 33, 5080–5100 (1994)', doi('10.1364/AO.33.005080'), 'their expansion over the pupil'],
    ['J. B. Breckinridge, W. S. T. Lam &amp; R. A. Chipman, “Polarization aberrations in astronomical telescopes: the point spread function”, <em>Publ. Astron. Soc. Pac.</em> 127, 445–468 (2015)', doi('10.1086/681280'), 'what they do to a telescope’s image'],
  ],
  'Fresnel equations': [
    [FRESNEL + ', pp. 645–649', FRESNEL_L, 'the intensities for both polarisations, compared with measurements'],
  ],
  'Stokes parameters & Mueller matrices': [
    ['G. G. Stokes, “On the composition and resolution of streams of polarized light from different sources” (1852), in <em>Mathematical and Physical Papers</em> 3, 233–258 (1901)', scan('MathematicalAndPhysicalPapersIii'), 'four constants describe any mixture of light; Mueller’s matrices came later'],
  ],
  'Waveplates & retardance': [
    [FRESNEL + ', pp. 395–397', FRESNEL_L, 'the thickness of quartz that delays one ray by half a wave'],
    [JONES41, JONES41_L, 'a retarder written as a matrix'],
  ],
  'Circular polarisers (cameras)': [
    [FRESNEL + ', p. 724', FRESNEL_L, 'where circular polarisation gets its name'],
    [JONES41, JONES41_L, 'polarisers and retarders combined as a product of matrices'],
    ['T. Suzuki &amp; S. Ito, “Quick return beam splitter for a single lens reflex camera”, US patent 4,437,740, Canon (1984)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4437740', 'why cameras need them: a half-silvered mirror polarises, so polarised light misleads the meter'],
  ],

  // ── Sensors, sampling and noise ─────────────────────────────────────────────────────────
  'Nyquist sampling & aliasing': [
    ['H. Nyquist, “Certain topics in telegraph transmission theory”, <em>Trans. AIEE</em> 47, 617–644 (1928)', doi('10.1109/T-AIEE.1928.5055024'), 'how fast signals can follow each other in a given bandwidth'],
    [SHANNON, SHANNON_L, 'the sampling theorem'],
  ],
  'LED-wall moiré & refresh banding': [
    [OSTER, OSTER_L, 'the beat between two line patterns, here the wall and the sensor'],
    ['J. Hochman &amp; C. S. Byrne, “Elimination of artifacts in captured images of LED tile displays”, US patent 11,310,436 (2022)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11310436', 'the banding, and matching the exposure to the wall’s pulses'],
  ],
  Moiré: [
    [OSTER, OSTER_L, 'the pattern two overlapping figures make, in general'],
  ],
  'Bayer CFA & false colour': [
    ['B. E. Bayer, “Color imaging array”, US patent 3,971,065, Eastman Kodak (1976)', 'https://patents.google.com/patent/US3971065A/en', 'the filter mosaic'],
  ],
  'Optical low-pass filter': [
    ['J. E. Greivenkamp, “Color dependent optical prefilter for the suppression of aliasing artifacts”, <em>Appl. Opt.</em> 29, 676 (1990)', doi('10.1364/AO.29.000676'), 'quartz plates that split each point, and a version that depends on colour'],
  ],
  'Pixel aperture & fill factor': [
    ['S. K. Park, R. Schowengerdt &amp; M.-A. Kaczynski, “Modulation-transfer-function analysis for sampled image systems”, <em>Appl. Opt.</em> 23, 2572 (1984)', doi('10.1364/AO.23.002572'), 'the MTF of a system that samples its image'],
  ],
  'Photon shot noise': [
    ['W. Schottky, “Über spontane Stromschwankungen in verschiedenen Elektrizitätsleitern”, <em>Ann. Phys.</em> 362, 541–567 (1918)', doi('10.1002/andp.19183622304'), 'the first theory of shot noise, for electrons'],
    [ROSE, ROSE_L, 'the limit it sets on any picture'],
  ],
  'Read noise': [
    ['M. H. White, D. R. Lampe, F. C. Blaha &amp; I. A. Mack, “Characterization of surface channel CCD image arrays at low light levels”, <em>IEEE J. Solid-State Circuits</em> 9, 1–12 (1974)', doi('10.1109/JSSC.1974.1050448'), 'noise of an early CCD at low light'],
    [HASINOFF, HASINOFF_L, 'a camera noise model used to choose exposures and ISO'],
  ],
  'Dark current & hot pixels': [
    ['R. Widenhorn, M. M. Blouke, A. Weber, A. Rest &amp; E. Bodegom, “Temperature dependence of dark current in a CCD”, <em>Proc. SPIE</em> 4669, 193–201 (2002)', doi('10.1117/12.463446'), 'measured from 222 to 291 K; the activation energy itself changes'],
  ],
  'Fixed-pattern noise (PRNU/DSNU)': [
    ['A. El Gamal, B. Fowler, H. Min &amp; X. Liu, “Modeling and estimation of FPN components in CMOS image sensors”, <em>Proc. SPIE</em> 3301, 168–177 (1998)', doi('10.1117/12.304560'), 'a column part and a pixel part'],
  ],
  'Full-well & dynamic range': [
    [JANESICK87, JANESICK87_L, 'the technique that measures both from one curve'],
  ],
  'ISO & ISO invariance': [
    [HASINOFF, HASINOFF_L, 'when a higher ISO setting pays, from a noise model'],
  ],
  Quantisation: [
    ['W. R. Bennett, “Spectra of quantized signals”, <em>Bell Syst. Tech. J.</em> 27, 446–472 (1948)', doi('10.1002/j.1538-7305.1948.tb01340.x'), 'the error of rounding, treated as noise'],
  ],
  'Quantum efficiency': [
    ['A. Einstein, “Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt”, <em>Ann. Phys.</em> 322, 132–148 (1905)', doi('10.1002/andp.19053220607'), 'light absorbed in quanta, each able to free one electron'],
    [ROSE, ROSE_L, 'the one number that ranks picture detectors'],
  ],
  'Blooming & smear': [
    ['C. H. Séquin, “Blooming suppression in charge coupled area imaging devices”, <em>Bell Syst. Tech. J.</em> 51, 1923–1926 (1972)', doi('10.1002/j.1538-7305.1972.tb02693.x'), 'why a bright spot spreads, and a design that limits it'],
  ],
  'Pixel crosstalk': [
    ['G. Agranov, V. Berezin &amp; R. H. Tsai, “Crosstalk and microlens study in a color CMOS image sensor”, <em>IEEE Trans. Electron Devices</em> 50, 4–11 (2003)', doi('10.1109/TED.2002.806473'), 'optical and electrical crosstalk measured apart'],
  ],
  'Cover-glass aberration': [
    ['K. L. Bauer, “Ueber den scheinbaren Ort eines in einem dichteren durchsichtigen Medium befindlichen, sowie eines durch eine sogenannte planparallele Platte betrachteten Lichtpunktes”, <em>Ann. Phys.</em> 229, 572–587 (1875)', doi('10.1002/andp.18752291209'), 'where a point appears when seen through a plane-parallel plate'],
  ],
  Demosaicing: [
    ['H. S. Malvar, L. He &amp; R. Cutler, “High-quality linear interpolation for demosaicing of Bayer-patterned color images”, <em>Proc. IEEE ICASSP</em> 3, 485 (2004)', doi('10.1109/ICASSP.2004.1326587'), 'the filter in this equation'],
  ],
  'Pixel shift & drizzle': [
    ['A. S. Fruchter &amp; R. N. Hook, “Drizzle: A method for the linear reconstruction of undersampled images”, <em>Publ. Astron. Soc. Pac.</em> 114, 144–152 (2002)', doi('10.1086/338393'), 'shifted, undersampled exposures combined into one image'],
  ],
  'Photon transfer curve': [
    [JANESICK87, JANESICK87_L, 'the curve as a standard test of a CCD'],
  ],
  'Detective quantum efficiency': [
    [ROSE, ROSE_L, 'a real detector compared with an ideal one'],
    ['R. Shaw, “The equivalent quantum efficiency of the photographic process”, <em>J. Photogr. Sci.</em> 11, 199–204 (1963)', doi('10.1080/00223638.1963.11736919'), 'the same for film, and how it depends on spatial frequency'],
  ],
  'Dual conversion gain': [
    ['H. E. Rhodes &amp; S. Hong, “Dual conversion gain imagers”, US patent 7,075,049, Micron (2006)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7075049', 'a switched capacitor changes the gain of each pixel'],
    ['S. Sugawa et al., “A 100 dB dynamic range CMOS image sensor using a lateral overflow integration capacitor”, <em>IEEE ISSCC Dig. Tech. Pap.</em> 1, 352 (2005)', doi('10.1109/ISSCC.2005.1494014'), 'a related design: a second capacitor in each pixel takes the overflow'],
  ],
  'Up-the-ramp sampling': [
    ['A. M. Fowler &amp; I. Gatley, “Demonstration of an algorithm for read-noise reduction in infrared arrays”, <em>Astrophys. J.</em> 353, L33 (1990)', doi('10.1086/185701'), 'many reads of one exposure'],
    ['J. D. Garnett &amp; W. J. Forrest, “Multiply sampled read-limited and background-limited noise performance”, <em>Proc. SPIE</em> 1946, 395–404 (1993)', doi('10.1117/12.158692'), 'the noise that is left, in both limits'],
  ],
  'Electron-multiplying CCDs': [
    ['M. S. Robbins &amp; B. J. Hadwen, “The noise performance of electron multiplying charge-coupled devices”, <em>IEEE Trans. Electron Devices</em> 50, 1227–1232 (2003)', doi('10.1109/TED.2003.813462'), 'the extra noise that multiplication adds'],
  ],
  'Back-side illumination': [
    ['C. Tassin, Y. Thenoz &amp; J. Chabbal, “Thinned backside illuminated CCDs for ultraviolet imaging”, <em>Proc. SPIE</em> 932, 305–310 (1988)', doi('10.1117/12.946905'), 'an early chip thinned to about 10 µm and lit from behind'],
  ],
  'Time-delay integration': [
    ['D. F. Barbe, “Imaging devices using the charge-coupled concept”, <em>Proc. IEEE</em> 63, 38–67 (1975)', doi('10.1109/PROC.1975.9707'), 'an early review of CCDs, time delay and integration included'],
    ['B. K. Gibson &amp; P. Hickson, “Time-delay integration CCD read-out technique: image deformation”, <em>Mon. Not. R. Astron. Soc.</em> 258, 543–551 (1992)', doi('10.1093/mnras/258.3.543'), 'the blur left by shifting in steps'],
  ],
  'Light-field (plenoptic) cameras': [
    ['G. Lippmann, “Épreuves réversibles donnant la sensation du relief”, <em>J. Phys. Théor. Appl.</em> 7, 821–825 (1908)', doi('10.1051/jphystap:019080070082100'), 'the plate covered with small lenses'],
    ['R. Ng, “Fourier slice photography”, <em>ACM Trans. Graph.</em> 24, 735–744 (2005)', doi('10.1145/1073204.1073256'), 'refocusing after the exposure, and its limit'],
  ],

  // ── Time and motion ─────────────────────────────────────────────────────────────────────
  'Motion blur': [
    [SHACK, SHACK_L, 'motion during the exposure as a transfer function'],
  ],
  'Shutter angle': [
    [SHACK, SHACK_L, 'how the shutter’s opening and closing shape the blur'],
    [WATSON13, WATSON13_L, 'what frame rate and exposure leave for the eye to see'],
  ],
  'Rolling-shutter distortion': [
    ['C.-K. Liang, L.-W. Chang &amp; H. H. Chen, “Analysis and compensation of rolling shutter effect”, <em>IEEE Trans. Image Process.</em> 17, 1323–1330 (2008)', doi('10.1109/TIP.2008.925384'), 'each row exposed at its own time, and how to undo it'],
  ],
  'Flicker banding': [
    ['D. Poplin, “An automatic flicker detection method for embedded camera systems”, <em>IEEE Trans. Consum. Electron.</em> 52, 308–311 (2006)', doi('10.1109/TCE.2006.1649642'), 'lamp flicker seen by a rolling shutter'],
  ],
  'Wagon-wheel effect': [
    ['P. M. Roget, “Explanation of an optical deception in the appearance of the spokes of a wheel seen through vertical apertures”, <em>Phil. Trans. R. Soc.</em> 115, 131–140 (1825)', doi('10.1098/rstl.1825.0007'), 'a forerunner: a wheel seen through a fence'],
    ['D. Purves, J. A. Paydarfar &amp; T. J. Andrews, “The wagon wheel illusion in movies and reality”, <em>Proc. Natl. Acad. Sci. USA</em> 93, 3693–3697 (1996)', doi('10.1073/pnas.93.8.3693'), 'wheels that seem to turn backward, in films and in steady light'],
  ],
  'Camera shake': [
    ['R. Fergus, B. Singh, A. Hertzmann, S. T. Roweis &amp; W. T. Freeman, “Removing camera shake from a single photograph”, <em>ACM Trans. Graph.</em> 25, 787–794 (2006)', doi('10.1145/1141911.1141956'), 'the blur of real hand-held pictures; the 1/f rule itself is photographers’ custom'],
  ],
  'Image stabilisation': [
    ['J. de la Cierva, “Image motion compensator”, US patent 3,212,420 (1965)', 'https://patents.google.com/patent/US3212420A/en', 'an early optical stabiliser'],
    ['B. Cardani, “Optical image stabilization for digital cameras”, <em>IEEE Control Syst. Mag.</em> 26, 21–22 (2006)', doi('10.1109/MCS.2006.1615267'), 'a system in a consumer camera'],
  ],
  'Pan judder': [
    ['A. B. Watson, A. J. Ahumada &amp; J. E. Farrell, “Window of visibility: a psychophysical theory of fidelity in time-sampled visual motion displays”, <em>J. Opt. Soc. Am. A</em> 3, 300–307 (1986)', doi('10.1364/JOSAA.3.000300'), 'when separate frames look like smooth motion'],
    [WATSON13, WATSON13_L, 'the same for cinema frame rates'],
  ],
  'Pointing jitter (space)': [
    ['V. N. Mahajan, “Degradation of an image due to Gaussian motion”, <em>Appl. Opt.</em> 17, 3329–3334 (1978)', doi('10.1364/AO.17.003329'), 'the PSF, Strehl ratio and encircled energy under random motion'],
  ],
  'Frame-rate conversion & 3:2 pulldown': [
    ['K. Hilman, H. W. Park &amp; Y. Kim, “Using motion-compensated frame-rate conversion for the correction of 3:2 pulldown artifacts in video sequences”, <em>IEEE Trans. Circuits Syst. Video Technol.</em> 10, 869–877 (2000)', doi('10.1109/76.867925'), 'the 3:2 pattern, its artefacts and a repair'],
  ],
  'Star trails & the 500 rule': [
    ['S. Aoki, B. Guinot, G. H. Kaplan, H. Kinoshita, D. D. McCarthy &amp; P. K. Seidelmann, “The new definition of Universal Time”, <em>Astron. Astrophys.</em> 105, 359–361 (1982)', 'https://ui.adsabs.harvard.edu/abs/1982A%26A...105..359A/abstract', 'the Earth’s rotation rate; the 500 rule itself is photographers’ custom'],
  ],

  // ── Atmosphere and environment ──────────────────────────────────────────────────────────
  'Astronomical seeing': [
    [FRIED66, FRIED66_L, 'how turbulence limits long and short exposures'],
  ],
  'Kolmogorov turbulence': [
    ['A. N. Kolmogorov, “The local structure of turbulence in incompressible viscous fluid for very large Reynolds numbers” (1941), English translation in <em>Proc. R. Soc. Lond. A</em> 434, 9–13 (1991)', doi('10.1098/rspa.1991.0075'), 'the statistics of turbulent flow'],
    ['R. J. Noll, “Zernike polynomials and atmospheric turbulence”, <em>J. Opt. Soc. Am.</em> 66, 207–211 (1976)', doi('10.1364/JOSA.66.000207'), 'the same spectrum for the phase of a light wave'],
  ],
  'Scintillation (twinkling)': [
    ['A. T. Young, “Photometric error analysis. VI. Confirmation of Reiger’s theory of scintillation”, <em>Astron. J.</em> 72, 747 (1967)', doi('10.1086/110303'), 'how the noise depends on airmass and aperture'],
    ['D. Dravins, L. Lindegren, E. Mezey &amp; A. T. Young, “Atmospheric intensity scintillation of stars. III. Effects for different telescope apertures”, <em>Publ. Astron. Soc. Pac.</em> 110, 610–633 (1998)', doi('10.1086/316161'), 'measurements on La Palma, extended to 8 m telescopes'],
  ],
  'Adaptive optics': [
    ['H. W. Babcock, “The possibility of compensating astronomical seeing”, <em>Publ. Astron. Soc. Pac.</em> 65, 229 (1953)', doi('10.1086/126606'), 'the first proposal'],
    [GREENWOOD, GREENWOOD_L, 'the error left by a corrector that lags behind'],
  ],
  'Shack–Hartmann wavefront sensing': [
    ['B. C. Platt &amp; R. Shack, “History and principles of Shack–Hartmann wavefront sensing”, <em>J. Refract. Surg.</em> 17, S573–S577 (2001)', doi('10.3928/1081-597X-20010901-13'), 'the sensor, told by its inventors'],
  ],
  'Greenwood frequency & AO bandwidth': [
    [GREENWOOD, GREENWOOD_L, 'the bandwidth as a weighted sum over the wind along the path'],
  ],
  'Isoplanatic angle': [
    ['D. L. Fried, “Anisoplanatism in adaptive optics”, <em>J. Opt. Soc. Am.</em> 72, 52–61 (1982)', doi('10.1364/JOSA.72.000052'), 'the angle beyond which a correction no longer fits'],
  ],
  'Lucky imaging & speckle interferometry': [
    ['A. Labeyrie, “Attainment of diffraction limited resolution in large telescopes by Fourier analysing speckle patterns in star images”, <em>Astron. Astrophys.</em> 6, 85 (1970)', 'https://ui.adsabs.harvard.edu/abs/1970A%26A.....6...85L/abstract', 'speckle interferometry'],
    ['D. L. Fried, “Probability of getting a lucky short-exposure image through turbulence”, <em>J. Opt. Soc. Am.</em> 68, 1651–1658 (1978)', doi('10.1364/JOSA.68.001651'), 'how often a sharp frame comes along'],
  ],
  'Atmospheric refraction': [
    ['A. V. Filippenko, “The importance of atmospheric differential refraction in spectrophotometry”, <em>Publ. Astron. Soc. Pac.</em> 94, 715 (1982)', doi('10.1086/131052'), 'the shift between colours, with tables for the telescope'],
    ['B. Edlén, “The refractive index of air”, <em>Metrologia</em> 2, 71–80 (1966)', doi('10.1088/0026-1394/2/2/002'), 'the index it follows from'],
  ],
  'Extinction & airmass': [
    ['P. Bouguer, <em>Essai d’optique, sur la gradation de la lumière</em>, Paris (1729)', 'https://archive.org/details/UFIE003101_TO0324_PNI-2703_000000', 'light falling off along a logarithmic curve through a medium'],
    ['F. Kasten &amp; A. T. Young, “Revised optical air mass tables and approximation formula”, <em>Appl. Opt.</em> 28, 4735–4738 (1989)', doi('10.1364/AO.28.004735'), 'the airmass near the horizon, where sec z fails'],
  ],
  'Aerial perspective & haze': [
    [KOSCHMIEDER, '', 'the contrast lost to scattered light with distance'],
    ['A. Bucholtz, “Rayleigh-scattering calculations for the terrestrial atmosphere”, <em>Appl. Opt.</em> 34, 2765–2773 (1995)', doi('10.1364/AO.34.002765'), 'the scattering coefficient of clean air'],
  ],
  'Visual range (Koschmieder)': [
    [KOSCHMIEDER, '', 'the theory that carries his name'],
  ],
  'Heat shimmer & mirages': [
    ['A. T. Young, “Did Monge really explain inferior mirages?”, <em>C. R. Phys.</em> 23 (S1), 467–481 (2022)', doi('10.5802/crphys.106'), 'who explained them first: Gruber drew the bent rays in 1781, before Monge'],
    ['W. H. Lehn &amp; M. B. El-Arini, “Computer-graphics analysis of atmospheric refraction”, <em>Appl. Opt.</em> 17, 3146–3151 (1978)', doi('10.1364/AO.17.003146'), 'the view computed from rays through a temperature profile'],
    ['A. T. Young, “Inferior mirages: an improved model”, <em>Appl. Opt.</em> 54, B170 (2015)', doi('10.1364/AO.54.00B170'), 'the mirage over hot ground'],
  ],
  'Image stacking (√N)': [
    [HOWELL89, HOWELL89_L, 'the “CCD equation” for one exposure, which stacking applies N times'],
    ['J. Bland-Hawthorn, P. L. Shopbell &amp; D. F. Malin, “Deep sky surveys: a motivation for stacking digitized photographic plates”, <em>Astron. J.</em> 106, 2154 (1993)', doi('10.1086/116792'), 'about a hundred plates added together, and when their noise adds as it should'],
  ],
  'Sky background & light pollution': [
    [HOWELL89, HOWELL89_L, 'the background’s share of the noise'],
    ['P. Cinzano, F. Falchi &amp; C. D. Elvidge, “The first World Atlas of the artificial night sky brightness”, <em>Mon. Not. R. Astron. Soc.</em> 328, 689–707 (2001)', doi('10.1046/j.1365-8711.2001.04882.x'), 'how bright the night sky is around the world'],
  ],
  'Rayleigh scattering & the blue sky': [
    [RAYLEIGH71, RAYLEIGH71_L, 'the inverse fourth power of the wavelength'],
    ['Lord Rayleigh, “On the transmission of light through an atmosphere containing small particles in suspension, and on the origin of the blue of the sky”, <em>Phil. Mag.</em> 47, 375–384 (1899)', doi('10.1080/14786449908621276'), 'how much light the air itself takes from the beam'],
  ],
  'Mie scattering & haze': [
    ['G. Mie, “Beiträge zur Optik trüber Medien, speziell kolloidaler Metallösungen”, <em>Ann. Phys.</em> 330, 377–445 (1908)', doi('10.1002/andp.19083300302'), 'the exact solution for a sphere of any size'],
  ],
  'Fried parameter': [
    [FRIED66, FRIED66_L, 'the paper that defines it'],
  ],
  'Laser guide stars & the cone effect': [
    ['R. Foy &amp; A. Labeyrie, “Feasibility of adaptive telescope with laser probe”, <em>Astron. Astrophys.</em> 152, L29–L31 (1985)', 'https://ui.adsabs.harvard.edu/abs/1985A%26A...152L..29F/abstract', 'the laser guide star proposed for astronomy'],
    ['D. L. Fried &amp; J. F. Belsher, “Analysis of fundamental limits to artificial-guide-star adaptive-optics-system performance for astronomical imaging”, <em>J. Opt. Soc. Am. A</em> 11, 277–287 (1994)', doi('10.1364/JOSAA.11.000277'), 'this equation, with values of d₀'],
  ],
  'Green flash': [
    ['A. T. Young, “Green flashes and mirages”, <em>Opt. Photonics News</em> 10, 31 (1999)', doi('10.1364/OPN.10.3.000031'), 'its history, and why it is a kind of mirage'],
  ],
  'Ice-crystal halos & sundogs': [
    ['E. Mariotte, “De la nature des couleurs” (1681), in <em>Œuvres</em>, vol. 1, p. 276, Leiden (1717)', scan('b30410113_0001'), 'small ice prisms with 60° angles give the large halo, and upright ones the sundogs about 23° from the Sun'],
    ['G. P. Können, “Polarization and intensity distributions of refraction halos”, <em>J. Opt. Soc. Am.</em> 73, 1629–1640 (1983)', doi('10.1364/JOSA.73.001629'), 'the light near the halo angle, worked out for ice crystals'],
  ],
  'Supernumerary bows & fogbows': [
    ['T. Young, “The Bakerian Lecture. Experiments and calculations relative to physical optics”, <em>Phil. Trans. R. Soc.</em> 94, 1–16 (1804)', doi('10.1098/rstl.1804.0001'), 'the extra bows explained by interference'],
    ['D. K. Lynch &amp; P. Schwartz, “Rainbows and fogbows”, <em>Appl. Opt.</em> 30, 3415–3420 (1991)', doi('10.1364/AO.30.003415'), 'bows from drops of 3 to 300 µm by Mie theory'],
  ],
  Glory: [
    ['H. C. van de Hulst, “A theory of the anti-coronae”, <em>J. Opt. Soc. Am.</em> 37, 16–22 (1947)', doi('10.1364/JOSA.37.000016'), 'the rings as diffraction by small drops'],
    ['H. M. Nussenzveig, “Complex angular momentum theory of the rainbow and the glory”, <em>J. Opt. Soc. Am.</em> 69, 1068–1079 (1979)', doi('10.1364/JOSA.69.001068'), 'which waves carry the light back'],
  ],
  Coronas: [
    ['J. Fraunhofer, “Theorie der Höfe, Nebensonnen und verwandter Phänomene”, in H. C. Schumacher (ed.), <em>Astronomische Abhandlungen</em>, part 3, Altona (1825)', 'https://www.e-rara.ch/zut/content/zoom/4636690', 'an early theory of coronas and halos, with experiments'],
    ['J. A. Lock &amp; L. Yang, “Mie theory model of the corona”, <em>Appl. Opt.</em> 30, 3408–3414 (1991)', doi('10.1364/AO.30.003408'), 'the colours for clouds of mixed drop sizes'],
  ],

  // ── Space telescopes and astronomy ──────────────────────────────────────────────────────
  'Diffraction-limited space imaging': [
    [RAYLEIGH79, RAYLEIGH79_L, 'the criterion for telling two points apart'],
    ['L. Spitzer, “Report to Project RAND: Astronomical advantages of an extra-terrestrial observatory” (1946), reprinted in <em>Astron. Q.</em> 7, 131–142 (1990)', doi('10.1016/0364-9229(90)90018-V'), 'the early case for a telescope in space'],
  ],
  'Segment phasing': [
    ['G. Chanan et al., “Phasing the mirror segments of the Keck telescopes: the broadband phasing algorithm”, <em>Appl. Opt.</em> 37, 140–155 (1998)', doi('10.1364/AO.37.000140'), 'steps between segments found and reduced to 30 nm'],
    ['N. Yaitskova, K. Dohlen &amp; P. Dierickx, “Analytical study of diffraction effects in extremely large segmented telescopes”, <em>J. Opt. Soc. Am. A</em> 20, 1563–1575 (2003)', doi('10.1364/JOSAA.20.001563'), 'the pattern that segments leave in the image'],
  ],
  'Phase retrieval': [
    ['J. R. Fienup, “Phase retrieval algorithms: a comparison”, <em>Appl. Opt.</em> 21, 2758–2769 (1982)', doi('10.1364/AO.21.002758'), 'iterative and gradient methods compared'],
    ['J. R. Fienup, J. C. Marron, T. J. Schulz &amp; J. H. Seldin, “Hubble Space Telescope characterized by using phase-retrieval algorithms”, <em>Appl. Opt.</em> 32, 1747–1767 (1993)', doi('10.1364/AO.32.001747'), 'the method applied to Hubble’s own images'],
  ],
  Coronagraphy: [
    ['B. Lyot, “The study of the solar corona and prominences without eclipses …”, <em>Mon. Not. R. Astron. Soc.</em> 99, 580–594 (1939)', doi('10.1093/mnras/99.8.580'), 'the coronagraph described by its inventor'],
    ['A. Sivaramakrishnan et al., “Ground-based coronagraphy with high-order adaptive optics”, <em>Astrophys. J.</em> 552, 397–408 (2001)', doi('10.1086/320444'), 'the theory, plane by plane, for a telescope'],
  ],
  'Field-dependent PSF': [
    [SEIDEL, SEIDEL_L, 'how each aberration grows with the field'],
  ],
  'Misalignment & nodal aberrations': [
    [THOMPSON05, THOMPSON05_L, 'the same aberrations, with their centres shifted by the misalignment'],
  ],
  'Hubble\'s spherical aberration': [
    ['L. Allen et al., <em>The Hubble Space Telescope Optical Systems Failure Report</em>, NASA (1990)', 'https://ntrs.nasa.gov/citations/19910003124', 'the 1.3 mm spacing error and the conic constant it left on the mirror'],
    [BURROWS, BURROWS_L, 'what it did to the images'],
  ],
  'Starshades (external occulters)': [
    [CASH, CASH_L, 'the petal-shaped shade'],
    ['R. J. Vanderbei, E. Cady &amp; N. J. Kasdin, “Optimal occulter design for finding extrasolar planets”, <em>Astrophys. J.</em> 665, 794–798 (2007)', doi('10.1086/519452'), 'the shape found by optimisation'],
  ],
  'Speckle floor & wavefront stability': [
    ['R. Racine, G. A. H. Walker, D. Nadeau, R. Doyon &amp; C. Marois, “Speckle noise and the detection of faint companions”, <em>Publ. Astron. Soc. Pac.</em> 111, 587–594 (1999)', doi('10.1086/316367'), 'why speckles, not photons, set the limit'],
  ],
  'Thermal emission & cryogenics': [
    ['M. Planck, “Ueber das Gesetz der Energieverteilung im Normalspectrum”, <em>Ann. Phys.</em> 309, 553–563 (1901)', doi('10.1002/andp.19013090310'), 'the law of thermal radiation'],
  ],
  Undersampling: [
    ['T. R. Lauer, “Combining undersampled dithered images”, <em>Publ. Astron. Soc. Pac.</em> 111, 227–237 (1999)', doi('10.1086/316319'), 'what coarse pixels lose, and how shifted exposures restore it'],
  ],
  'Plate scale & astrometry': [
    ['J. Anderson &amp; I. R. King, “Toward high-precision astrometry with WFPC2. I. Deriving an accurate point-spread function”, <em>Publ. Astron. Soc. Pac.</em> 112, 1360–1382 (2000)', doi('10.1086/316632'), 'star positions from undersampled Hubble images'],
  ],
  'Sensitivity scaling': [
    [HOWELL89, HOWELL89_L, 'the signal-to-noise ratio under a sky background; D⁻⁴ follows when the star image shrinks as 1/D'],
    ['B. Mennesson et al., “Current laboratory performance of starlight suppression systems, and potential pathways to desired Habitable Worlds Observatory exoplanet science capabilities”, arXiv:2404.18036 (2024)', 'https://arxiv.org/abs/2404.18036', 'states the D⁻⁴ rule for exposures limited by a spread-out background'],
  ],
  'Orbital focus breathing': [
    ['M. D. Lallo, R. B. Makidon, S. Casertano &amp; J. E. Krist, “Temporal optical behavior of HST: focus, coma, and astigmatism history”, <em>Proc. SPIE</em> 6270, 62701N (2006)', doi('10.1117/12.672040'), 'Hubble’s focus measured over its life in orbit'],
  ],
  'Charge-transfer inefficiency (CTI)': [
    ['R. Massey et al., “Pixel-based correction for charge transfer inefficiency in the Hubble Space Telescope Advanced Camera for Surveys”, <em>Mon. Not. R. Astron. Soc.</em> 401, 371–384 (2010)', doi('10.1111/j.1365-2966.2009.15638.x'), 'the trails modelled and removed'],
  ],
  'Inter-pixel capacitance (IPC)': [
    ['A. C. Moore, Z. Ninkov &amp; W. J. Forrest, “Quantum efficiency overestimation and deterministic cross talk resulting from interpixel capacitance”, <em>Opt. Eng.</em> 45, 076402 (2006)', doi('10.1117/1.2219103'), 'how coupled pixels hide part of the noise'],
  ],
  'Cosmic rays & persistence': [
    ['J. D. Offenberg et al., “Validation of up-the-ramp sampling with cosmic-ray rejection on infrared detectors”, <em>Publ. Astron. Soc. Pac.</em> 113, 240–254 (2001)', doi('10.1086/318615'), 'hits found and removed within one exposure'],
    ['R. M. Smith, M. Zavodny, G. Rahmer &amp; M. Bonati, “A theory for image persistence in HgCdTe photodiodes”, <em>Proc. SPIE</em> 7021, 70210J (2008)', doi('10.1117/12.789372'), 'why bright images linger'],
  ],
  'Zodiacal light': [
    [LEINERT, LEINERT_L, 'its brightness across the sky and the spectrum'],
  ],
  'Gravitational lensing': [
    [EINSTEIN36, EINSTEIN36_L, 'a star as a lens'],
    [REFSDAL, REFSDAL_L, 'the images, their brightness and the mass of the lens'],
  ],
  'Einstein radius & mass': [
    [EINSTEIN36, EINSTEIN36_L, 'the ring seen when source and lens line up'],
    [REFSDAL, REFSDAL_L, 'the mass of the lens from what is seen'],
  ],
  'Black-hole shadow': [
    [DARWIN59, DARWIN59_L, 'the capture radius 3√3 GM/c²'],
    ['Event Horizon Telescope Collaboration, “First M87 Event Horizon Telescope results. I. The shadow of the supermassive black hole”, <em>Astrophys. J. Lett.</em> 875, L1 (2019)', doi('10.3847/2041-8213/ab0ec7'), 'the first picture of one'],
  ],
  'Photon sphere & photon ring': [
    [DARWIN59, DARWIN59_L, 'circular orbits of light, and which rays escape'],
    ['M. D. Johnson et al., “Universal interferometric signatures of a black hole’s photon ring”, <em>Sci. Adv.</em> 6, eaaz1310 (2020)', doi('10.1126/sciadv.aaz1310'), 'the ring as a stack of ever thinner rings'],
  ],
  'Cosmological redshift': [
    ['G. Lemaître, “A homogeneous universe of constant mass and increasing radius accounting for the radial velocity of extra-galactic nebulæ”, <em>Mon. Not. R. Astron. Soc.</em> 91, 483–490 (1931; French original 1927)', doi('10.1093/mnras/91.5.483'), 'redshift as the expansion of space'],
    ['E. Hubble, “A relation between distance and radial velocity among extra-galactic nebulae”, <em>Proc. Natl. Acad. Sci. USA</em> 15, 168–173 (1929)', doi('10.1073/pnas.15.3.168'), 'the measured relation'],
  ],
  'Exoplanet transits': [
    ['D. Charbonneau, T. M. Brown, D. W. Latham &amp; M. Mayor, “Detection of planetary transits across a Sun-like star”, <em>Astrophys. J.</em> 529, L45–L48 (2000)', doi('10.1086/312457'), 'transits of HD 209458 b'],
    ['K. Mandel &amp; E. Agol, “Analytic light curves for planetary transit searches”, <em>Astrophys. J.</em> 580, L171–L175 (2002)', doi('10.1086/345520'), 'the shape of the dip'],
  ],
  'Exoplanet contrast': [
    ['R. A. Brown, “Single-visit photometric and obscurational completeness”, <em>Astrophys. J.</em> 624, 1010–1024 (2005)', doi('10.1086/429124'), 'which planets an imaging mission can see at a given contrast'],
  ],
  'Inner working angle': [
    [GUYON06, GUYON06_L, 'how close to the star a coronagraph can work'],
    [CASH, CASH_L, 'the same for a starshade'],
  ],
  'Pyramid wavefront sensor': [
    ['R. Ragazzoni, “Pupil plane wavefront sensing with an oscillating prism”, <em>J. Mod. Opt.</em> 43, 289–293 (1996)', doi('10.1080/09500349608232742'), 'the sensor and its four pupil images'],
  ],
  'Integral-field spectroscopy': [
    ['I. S. Bowen, “The image-slicer, a device for reducing loss of light at slit of stellar spectrograph”, <em>Astrophys. J.</em> 88, 113 (1938)', doi('10.1086/143964'), 'the first image slicer'],
    ['R. Content, “New design for integral field spectroscopy with 8-m telescopes”, <em>Proc. SPIE</em> 2871, 1295–1305 (1997)', doi('10.1117/12.269020'), 'the advanced image slicer'],
  ],
  'Échelle spectrographs': [
    ['G. R. Harrison, “The production of diffraction gratings: II. The design of echelle gratings and spectrographs”, <em>J. Opt. Soc. Am.</em> 39, 522–528 (1949)', doi('10.1364/JOSA.39.000522'), 'resolving power from ruled width and angle alone'],
  ],
  'AO error budget': [
    ['F. J. Rigaut, J.-P. Véran &amp; O. Lai, “Analytical model for Shack-Hartmann-based adaptive optics systems”, <em>Proc. SPIE</em> 3353, 1038–1048 (1998)', doi('10.1117/12.321649'), 'the separate errors, each with a formula'],
  ],
  'Nulling interferometry': [
    ['R. N. Bracewell, “Detecting nonsolar planets by spinning infrared interferometer”, <em>Nature</em> 274, 780–781 (1978)', doi('10.1038/274780a0'), 'the proposal'],
  ],
  'Satellite trails & outlier rejection': [
    ['J. A. Tyson et al., “Mitigation of LEO satellite brightness and trail effects on the Rubin Observatory LSST”, <em>Astron. J.</em> 160, 226 (2020)', doi('10.3847/1538-3881/abba3e'), 'what the trails do to a survey'],
    ['P. J. Rousseeuw &amp; C. Croux, “Alternatives to the median absolute deviation”, <em>J. Am. Stat. Assoc.</em> 88, 1273–1283 (1993)', doi('10.1080/01621459.1993.10476408'), 'measures of spread that outliers cannot spoil'],
  ],
  'Gravitational-wave interferometry & the quantum limit': [
    ['C. M. Caves, “Quantum-mechanical noise in an interferometer”, <em>Phys. Rev. D</em> 23, 1693–1708 (1981)', doi('10.1103/PhysRevD.23.1693'), 'photon counting against radiation pressure, and squeezed light'],
  ],
  'Radial-velocity precision': [
    ['F. Bouchy, F. Pepe &amp; D. Queloz, “Fundamental photon noise limit to radial velocity measurements”, <em>Astron. Astrophys.</em> 374, 733–739 (2001)', doi('10.1051/0004-6361:20010730'), 'the limit computed from the spectrum'],
  ],
  'Laser communication links': [
    ['B. J. Klein &amp; J. J. Degnan, “Optical antenna gain. 1: Transmitting antennas”, <em>Appl. Opt.</em> 13, 2134–2141 (1974)', doi('10.1364/AO.13.002134'), 'the gain of a telescope that sends a laser beam'],
    ['J. R. Pierce, “Optical channels: practical limits with photon counting”, <em>IEEE Trans. Commun.</em> 26, 1819–1821 (1978)', doi('10.1109/TCOM.1978.1094043'), 'how much a counted photon can carry'],
  ],
  'Star trackers & sub-pixel centroids': [
    ['C. C. Liebe, “Accuracy performance of star trackers — a tutorial”, <em>IEEE Trans. Aerosp. Electron. Syst.</em> 38, 587–599 (2002)', doi('10.1109/TAES.2002.1008988'), 'what sets the accuracy'],
  ],
  'Phase angle & sun glint': [
    ['H. N. Russell, “On the albedo of the planets and their satellites”, <em>Astrophys. J.</em> 43, 173–196 (1916)', doi('10.1086/142244'), 'the brightness of planets as a measure of their albedo'],
    ['C. Cox &amp; W. Munk, “Measurement of the roughness of the sea surface from photographs of the Sun’s glitter”, <em>J. Opt. Soc. Am.</em> 44, 838–850 (1954)', doi('10.1364/JOSA.44.000838'), 'the slopes of waves against wind speed'],
  ],
  'Gravitational microlensing & planets': [
    ['B. Paczyński, “Gravitational microlensing by the galactic halo”, <em>Astrophys. J.</em> 304, 1 (1986)', doi('10.1086/164140'), 'the light curve and the chance of seeing one'],
    ['S. Mao &amp; B. Paczyński, “Gravitational microlensing by double stars and planetary systems”, <em>Astrophys. J.</em> 374, L37 (1991)', doi('10.1086/186066'), 'the mark a planet leaves'],
  ],
  'Airglow & zodiacal light': [
    ['P. J. van Rhijn, “On the brightness of the sky at night and the total amount of starlight”, <em>Astrophys. J.</em> 50, 356 (1919)', doi('10.1086/142513'), 'an early study by the astronomer whose name the airglow formula carries'],
    [LEINERT, LEINERT_L, 'every part of the night sky’s light, in tables'],
  ],

  // ── Lens design and manufacturing ───────────────────────────────────────────────────────
  'Retrofocus & telephoto designs': [
    [PIPER + ', §101, pp. 148–150', PIPER_L, 'why a 36-inch telephoto lens needs only about 16 inches of camera'],
    [KINGSLAKE85, KINGSLAKE85_L, 'the main types of photographic lens and how they arose'],
    ['H. W. Lee, “Lens”, US patent 1,955,590 (1934)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/1955590', 'a negative group in front moves the nodal point back and makes room before the film'],
    ['P. Angénieux, “Wide-angle photographic objective lens assembly”, US patent 2,649,022 (1953)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/2649022', 'the same idea for reflex cameras, whose mirror needs the space'],
  ],
  'Double-Gauss symmetry': [
    [ROHR + ', ch. V, §182, pp. 337–341', ROHR_L, 'coma and distortion cancel between two like halves at equal size'],
  ],
  'Bending & shape factor': [
    [PIPER + ', §§52–54', PIPER_L, 'the “crossed lens”: one surface curved a sixth as much as the other gives the least spherical aberration, and almost no coma'],
  ],
  'ED & fluorite elements': [
    ['N. v. d. W. Lessing, “Selection of optical glasses in apochromats”, <em>J. Opt. Soc. Am.</em> 47, 955–958 (1957)', doi('10.1364/JOSA.47.000955'), 'how to choose the glasses that bring three colours together'],
  ],
  'Floating elements': [
    ['Y. Horikawa, T. Imai &amp; Y. Ogata, “Lens system having aberrations corrected at near distance focusing”, US patent 4,747,677, Olympus (1988)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4747677', 'the whole lens moves to focus while two air gaps change to hold the correction'],
    ['H. Ogawa &amp; T. Matsushita, “Photographic lens of improved near distance performance”, US patent 4,871,243, Canon (1989)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4871243', 'the rear group moves less than the front ones'],
  ],
  'Thermal focus shift': [
    ['T. H. Jamieson, “Thermal effects in optical systems”, <em>Opt. Eng.</em> 20, 156–160 (1981)', doi('10.1117/12.7972683'), 'what temperature does to a lens, and how to choose materials against it'],
  ],
  'Athermal chart': [
    ['Y. Tamagawa, S. Wakabayashi, T. Tajime &amp; T. Hashimoto, “Multilens system design with an athermal chart”, <em>Appl. Opt.</em> 33, 8009–8013 (1994)', doi('10.1364/AO.33.008009'), 'the chart, and how to pick glasses with it'],
  ],
  'Anamorphic lenses': [
    ['H. Chrétien, “Photographic apparatus ‘The Hypergonar’”, <em>Int. Hydrogr. Rev.</em> (1928), from a note to the Paris Academy of Sciences of 30 May 1927', 'https://journals.lib.unb.ca/index.php/ihr/article/view/28101', 'the attachment that squeezed a wide picture onto normal film'],
    [ROHR + ', ch. IV, §§110–113, pp. 196–210', ROHR_L, 'Abbe’s theory, and patents back to 1862'],
  ],
  'Parfocal zooms': [
    [KINGSLAKE60, KINGSLAKE60_L, 'the history of the zoom lens'],
    ['K. Tanaka, “Paraxial analysis of mechanically compensated zoom lenses. 1: Four-component type”, <em>Appl. Opt.</em> 21, 2174–2183 (1982)', doi('10.1364/AO.21.002174'), 'how the groups must move to hold the focus'],
  ],
  'Constant-aperture zooms': [
    [KINGSLAKE60, KINGSLAKE60_L, 'the history of the zoom lens'],
  ],
  'Tolerancing & yield': [
    ['M. P. Rimmer, “Analysis of perturbed lens systems”, <em>Appl. Opt.</em> 9, 533–537 (1970)', doi('10.1364/AO.9.000533'), 'the wavefront error that each small manufacturing error adds, and its variance'],
  ],
  'Merit function & optimisation': [
    ['K. Levenberg, “A method for the solution of certain non-linear problems in least squares”, <em>Q. Appl. Math.</em> 2, 164–168 (1944)', doi('10.1090/qam/10666'), 'damped least squares'],
    ['M. J. Kidger, “Use of the Levenberg-Marquardt (damped least-squares) optimization method in lens design”, <em>Opt. Eng.</em> 32, 1731–1739 (1993)', doi('10.1117/12.145076'), 'the method applied to lenses, with its limits'],
  ],
  'Field flatteners': [
    ['J. Petzval, <em>Bericht über die Ergebnisse einiger dioptrischer Untersuchungen</em>, Hartleben (1843), pp. 26–27', scan('1843Bericht_Ergebnisse-BP66-5'), 'the sum that a field flattener brings to zero'],
  ],

  // ── Rendering and perception ────────────────────────────────────────────────────────────
  Bokeh: [
    [BUHLER, BUHLER_L, 'why lenses spread light differently within the blur disc'],
  ],
  'Swirly bokeh': [
    [BUHLER, BUHLER_L, 'blur discs that turn elliptical away from the centre'],
    ['M. Aggarwal, H. Hua &amp; N. Ahuja, “On cosine-fourth and vignetting effects in real lenses”, <em>Proc. 8th IEEE Int. Conf. Computer Vision</em> 1, 472–479 (2001)', doi('10.1109/ICCV.2001.937554'), 'the vignetting that cuts them'],
  ],
  'Micro-contrast': [
    ['E. M. Granger &amp; K. N. Cupery, “An optical merit function (SQF), which correlates with subjective image judgments”, <em>Photogr. Sci. Eng.</em> 16, 221–230 (1972)', '', 'the subjective quality factor'],
  ],
  'The eye as an optical system': [
    ['F. W. Campbell &amp; R. W. Gubisch, “Optical quality of the human eye”, <em>J. Physiol.</em> 186, 558–578 (1966)', doi('10.1113/jphysiol.1966.sp008056'), 'the eye’s MTF measured at eight pupil sizes'],
    ['L. N. Thibos, M. Ye, X. Zhang &amp; A. Bradley, “The chromatic eye: a new reduced-eye model of ocular chromatic aberration in humans”, <em>Appl. Opt.</em> 31, 3594–3600 (1992)', doi('10.1364/AO.31.003594'), 'a simple model eye'],
  ],
  'Stiles–Crawford effect': [
    ['W. S. Stiles &amp; B. H. Crawford, “The luminous efficiency of rays entering the eye pupil at different points”, <em>Proc. R. Soc. Lond. B</em> 112, 428–450 (1933)', doi('10.1098/rspb.1933.0020'), 'the discovery, made while measuring pupils'],
  ],
  'Circle of confusion & viewing': [
    [PIPER + ', §73, p. 112', PIPER_L, 'the permitted blur of a print, smaller if it will be enlarged'],
  ],
  'Colour temperature & white balance': [
    ['A. R. Robertson, “Computation of correlated color temperature and distribution temperature”, <em>J. Opt. Soc. Am.</em> 58, 1528–1535 (1968)', doi('10.1364/JOSA.58.001528'), 'how the temperature is computed from a spectrum'],
    ['D. B. Judd et al., “Spectral distribution of typical daylight as a function of correlated color temperature”, <em>J. Opt. Soc. Am.</em> 54, 1031–1040 (1964)', doi('10.1364/JOSA.54.001031'), 'daylight, from 622 measured spectra'],
  ],
  'HDR bracketing & exposure fusion': [
    ['P. E. Debevec &amp; J. Malik, “Recovering high dynamic range radiance maps from photographs”, <em>Proc. SIGGRAPH 97</em>, 369–378 (1997)', doi('10.1145/258734.258884'), 'several exposures combined into one map of the scene’s light'],
    [HASINOFF, HASINOFF_L, 'exposures weighted by their noise'],
    ['T. Mertens, J. Kautz &amp; F. Van Reeth, “Exposure fusion”, <em>Proc. Pacific Graphics</em>, 382–390 (2007)', doi('10.1109/PG.2007.17'), 'blending the pictures directly'],
  ],
  'Neutral-density & graduated filters': [
    ['F. Hurter &amp; V. C. Driffield, “Photo-chemical investigations and a new method of determination of the sensitiveness of photographic plates”, <em>J. Soc. Chem. Ind.</em> 9 (1890)', scan('photo-chemical-investigations-hurter-driffield-1890'), 'density, opacity and transparency defined'],
  ],
  'Tone mapping & dynamic range': [
    ['E. Reinhard, M. Stark, P. Shirley &amp; J. Ferwerda, “Photographic tone reproduction for digital images”, <em>ACM Trans. Graph.</em> 21, 267–276 (2002)', doi('10.1145/566654.566575'), 'the operator in this equation'],
  ],
  'HDR display coding (PQ & HLG)': [
    ['S. Miller, M. Nezamabadi &amp; S. Daly, “Perceptual signal coding for more efficient usage of bit codes”, <em>SMPTE Motion Imaging J.</em> 122, 52–59 (2013)', doi('10.5594/j18290'), 'the PQ curve, drawn from the eye’s sensitivity'],
    ['T. Borer &amp; A. Cotton, “A display-independent high dynamic range television system”, <em>SMPTE Motion Imaging J.</em> 125, 50–56 (2016)', doi('10.5594/jmi.2016.2548838'), 'hybrid log-gamma'],
  ],
  'Stereoscopic depth': [
    ['R. Spottiswoode, N. L. Spottiswoode &amp; C. Smith, “Basic principles of the three-dimensional film”, <em>J. SMPTE</em> 59, 249–286 (1952)', doi('10.5594/J01778'), 'depth carried from the scene to the screen'],
    ['A. J. Woods, T. Docherty &amp; R. Koch, “Image distortions in stereoscopic video systems”, <em>Proc. SPIE</em> 1915, 36–48 (1993)', doi('10.1117/12.157041'), 'the geometry and the errors it causes'],
  ],
  'Digital lens corrections': [
    ['J. G. Fryer &amp; D. C. Brown, “Lens distortion for close-range photogrammetry”, <em>Photogramm. Eng. Remote Sens.</em> 52, 51–58 (1986)', 'https://ui.adsabs.harvard.edu/abs/1986PgERS..52...51F/abstract', 'the distortion model of camera calibration'],
  ],
  'Chromatic adaptation': [
    ['J. von Kries, “Theoretische Studien über die Umstimmung des Sehorgans”, <em>Festschrift der Albrecht-Ludwigs-Universität in Freiburg</em>, 143–158 (1902)', scan('festschriftdera01breigoog'), 'each of three components changes its own sensitivity, treated as a law to be tested'],
    ['G. West &amp; M. H. Brill, “Necessary and sufficient conditions for Von Kries chromatic adaptation to give color constancy”, <em>J. Math. Biol.</em> 15, 249–258 (1982)', doi('10.1007/BF00275077'), 'when the rule is exact'],
  ],
  'Colour rendering (CRI, R9)': [
    ['CIE 13.3-1995, <em>Method of measuring and specifying colour rendering properties of light sources</em> (1995)', doi('10.25039/TR.013.3.1995'), 'the method, recommended since 1965'],
  ],
  'Contrast sensitivity function': [
    [MANNOS, MANNOS_L, 'the study behind this formula'],
    ['F. W. Campbell &amp; J. G. Robson, “Application of Fourier analysis to the visibility of gratings”, <em>J. Physiol.</em> 197, 551–566 (1968)', doi('10.1113/jphysiol.1968.sp008574'), 'the thresholds for gratings, coarse to fine'],
  ],
  'Colour matching functions': [
    ['T. Smith &amp; J. Guild, “The C.I.E. colorimetric standards and their use”, <em>Trans. Opt. Soc.</em> 33, 73–134 (1931)', doi('10.1088/1475-4878/33/3/301'), 'the standard observer, with tables'],
    ['W. D. Wright, “A re-determination of the trichromatic coefficients of the spectral colours”, <em>Trans. Opt. Soc.</em> 30, 141–164 (1929)', doi('10.1088/1475-4878/30/4/301'), 'colour matches by ten observers'],
  ],
  Metamerism: [
    ['J. B. Cohen &amp; W. E. Kappauf, “Metameric color stimuli, fundamental metamers, and Wyszecki’s metameric blacks”, <em>Am. J. Psychol.</em> 95, 537–564 (1982)', doi('10.2307/1422186'), 'any spectrum split into what the eye sees and what it cannot'],
  ],
  'Colour difference (ΔE₀₀)': [
    ['M. R. Luo, G. Cui &amp; B. Rigg, “The development of the CIE 2000 colour-difference formula: CIEDE2000”, <em>Color Res. Appl.</em> 26, 340–350 (2001)', doi('10.1002/col.1049'), 'the formula and the data behind it'],
    ['G. Sharma, W. Wu &amp; E. N. Dalal, “The CIEDE2000 color-difference formula: implementation notes, supplementary test data, and mathematical observations”, <em>Color Res. Appl.</em> 30, 21–30 (2005)', doi('10.1002/col.20070'), 'how to compute it correctly'],
  ],
  'Purkinje shift': [
    ['J. E. Purkinje, <em>Neue Beiträge zur Kenntniss des Sehens in subjectiver Hinsicht</em>, vol. 2 of <em>Beobachtungen und Versuche zur Physiologie der Sinne</em>, Reimer, Berlin (1825)', 'https://books.google.com/books?id=1rJdAAAAcAAJ', 'the first description'],
  ],
  'Mach bands & acutance': [
    ['E. Mach, “Über die Wirkung der räumlichen Vertheilung des Lichtreizes auf die Netzhaut”, <em>Sitzungsber. Kais. Akad. Wiss. Wien</em> 52, 303–322 (1865)', 'https://opendata.uni-halle.de/handle/1981185920/90360', 'the bright and dark bands at the edge of a slope of light'],
    ['G. C. Higgins &amp; L. A. Jones, “The nature and evaluation of the sharpness of photographic images”, <em>J. SMPTE</em> 58, 277–290 (1952)', doi('10.5594/J01196'), 'the measure of acutance in this equation'],
  ],
};
