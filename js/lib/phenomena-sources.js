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

// papers that serve several entries
const SEIDEL = 'L. Seidel, “Zur Dioptrik. Ueber die Entwicklung der Glieder 3ter Ordnung …”, <em>Astron. Nachr.</em> 43, 289–332 (1856)', SEIDEL_L = doi('10.1002/asna.18560431902');
const CONRADY = 'A. E. Conrady, “The five aberrations of lens-systems”, <em>Mon. Not. R. Astron. Soc.</em> 79, 60–66 (1918)', CONRADY_L = doi('10.1093/mnras/79.1.60');
const YOUNG = 'T. Young, “The Bakerian Lecture. On the mechanism of the eye”, <em>Phil. Trans. R. Soc.</em> 91, 23–88 (1801)', YOUNG_L = doi('10.1098/rstl.1801.0004');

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
};
