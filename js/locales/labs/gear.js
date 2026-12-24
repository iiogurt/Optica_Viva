// Test your lens: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'd83bcc80',
  de: r`<p>Objektivtests messen mit Testtafeln, wie scharf ein Objektiv ist, wie stark die Ecken abdunkeln und wie sehr sich gerade Linien biegen. Das kannst du mit deiner eigenen Kamera und deinem Objektiv auch: Fotografiere eine dunkle Kante auf einem hellen Karton, eine leere, gleichmäßig beleuchtete Wand oder einen geraden Türrahmen und lade das Bild hier. Nichts wird hochgeladen; jede Rechnung läuft in deinem Browser.</p>
<p>Für die Schärfe ziehst du ein Rechteck über eine leicht geneigte Kante: Wie die Kante von dunkel nach hell übergeht, zeigt, wie viele feine Details Objektiv und Sensor erhalten. Für die Verzeichnung klickst du Punkte entlang von etwas an, das in Wirklichkeit gerade ist.</p>`,
  fr: r`<p>Les tests d’objectifs mesurent sur des mires la netteté, l’assombrissement des coins et la courbure des lignes droites. Vous pouvez en faire autant avec votre appareil et votre objectif : photographiez un bord sombre sur un carton clair, un mur nu uniformément éclairé ou un encadrement de porte bien droit, et chargez l’image ici. Rien n’est envoyé sur Internet ; tous les calculs se font dans votre navigateur.</p>
<p>Pour la netteté, tracez un rectangle sur un bord légèrement incliné : la façon dont le bord passe du sombre au clair montre combien de détails fins l’objectif et le capteur conservent. Pour la distorsion, cliquez sur des points le long d’une ligne qui est droite en réalité.</p>`,
  es: r`<p>Las pruebas de objetivos miden con cartas de ajuste la nitidez, el oscurecimiento de las esquinas y la curvatura de las líneas rectas. Puedes hacer lo mismo con tu cámara y tu objetivo: fotografía un borde oscuro sobre una cartulina clara, una pared lisa iluminada por igual o el marco recto de una puerta, y carga aquí la imagen. No se sube nada; todos los cálculos se hacen en tu navegador.</p>
<p>Para la nitidez, dibuja un recuadro sobre un borde ligeramente inclinado: la manera en que el borde pasa de oscuro a claro muestra cuánto detalle fino conservan el objetivo y el sensor. Para la distorsión, haz clic en puntos a lo largo de algo que en la realidad sea recto.</p>` },
// try 1
{ of: '6da40764',
  de: r`Ziehe im <strong>Demo-Bild</strong> für die Schärfe ein neues Rechteck über die Kante: Vergleiche die rote, die grüne und die blaue Kurve.`,
  fr: r`Sur l’<strong>image de démonstration</strong> pour la netteté, tracez un nouveau rectangle sur le bord : comparez les courbes rouge, verte et bleue.`,
  es: r`En la <strong>imagen de demostración</strong> de nitidez, arrastra un recuadro nuevo sobre el borde: compara las curvas roja, verde y azul.` },
// try 2
{ of: '91b453d1',
  de: r`Wechsle mit dem Demo-Bild zur <strong>Vignettierung</strong>: Um wie viele Blendenstufen sind die Ecken dunkler?`,
  fr: r`Passez au <strong>vignettage</strong> avec l’image de démonstration : de combien de crans les coins sont-ils plus sombres ?`,
  es: r`Cambia a <strong>viñeteo</strong> con la imagen de demostración: ¿cuántos pasos más oscuras son las esquinas?` },
// try 3
{ of: 'e40c83bf',
  de: 'Klicke im Demo-Bild für die Verzeichnung sechs Punkte entlang der gebogenen oberen Linie an: Der angepasste Wert unterscheidet tonnenförmig von kissenförmig.',
  fr: 'Sur l’image de démonstration pour la distorsion, cliquez sur six points le long de la ligne courbe du haut : la valeur ajustée distingue le barillet du coussinet.',
  es: 'En la imagen de demostración de distorsión, haz clic en seis puntos a lo largo de la línea curva de arriba: el valor ajustado distingue el barril del cojín.' },
// rule
{ of: '608fdeac',
  de: r`\[\text{MTF50} \approx \frac{0{,}187}{\sigma}\ \text{Perioden/Pixel (Gauß-Unschärfe von σ Pixeln)}\]
<p>Die Frequenz, bei der Objektiv und Sensor noch die Hälfte des Kontrasts erhalten, fasst die Schärfe in einer Zahl zusammen. Eine Gauß-Unschärfe von \(\sigma\) Pixeln halbiert den Kontrast bei \(0{,}187/\sigma\) Perioden pro Pixel; rechnet man die Fläche des Pixels selbst hinzu, ergibt \(\sigma = 1\) px etwa 0,18. Gute Objektive an modernen Sensoren erreichen nahe der Bildmitte 0,25–0,35 Perioden pro Pixel; über etwa 0,4 ist meist die Nachschärfung der Kamera am Werk.</p>`,
  fr: r`\[\text{MTF50} \approx \frac{0{,}187}{\sigma}\ \text{cycles/pixel (flou gaussien de σ pixels)}\]
<p>La fréquence à laquelle l’objectif et le capteur conservent la moitié du contraste résume la netteté en un seul nombre. Un flou gaussien de \(\sigma\) pixels réduit le contraste de moitié à \(0{,}187/\sigma\) cycle par pixel ; si l’on ajoute l’ouverture du pixel lui-même, \(\sigma = 1\) px donne environ 0,18. Les bons objectifs sur capteurs modernes atteignent 0,25–0,35 cycle par pixel près du centre ; au-dessus de 0,4 environ, c’est en général l’accentuation de l’appareil qui agit.</p>`,
  es: r`\[\text{MTF50} \approx \frac{0{,}187}{\sigma}\ \text{ciclos/píxel (desenfoque gaussiano de σ píxeles)}\]
<p>La frecuencia a la que el objetivo y el sensor conservan la mitad del contraste resume la nitidez en un número. Un desenfoque gaussiano de \(\sigma\) píxeles reduce el contraste a la mitad a \(0{,}187/\sigma\) ciclos por píxel; si se añade la abertura del propio píxel, \(\sigma = 1\) px da alrededor de 0,18. Los buenos objetivos en sensores modernos alcanzan 0,25–0,35 ciclos por píxel cerca del centro; por encima de 0,4, aproximadamente, suele estar actuando el realce de nitidez de la cámara.</p>` },
// rule, limits
{ of: 'c83a693c',
  de: 'Das Ergebnis hängt von der ganzen Kette ab: vom Fokus, von der Verwacklung, von der Blende, vom Ort im Bild und vor allem von der Bildverarbeitung. JPEGs sind nachgeschärft und komprimiert; für Objektivtests fotografierst du daher in Raw und entwickelst ohne Schärfung. Die Kante sollte um 2–10° geneigt, gut beleuchtet und nicht bis zu reinem Schwarz oder Weiß abgeschnitten sein.',
  fr: 'Le résultat dépend de toute la chaîne : mise au point, bougé, ouverture, position dans l’image et, surtout, traitement. Les JPEG sont accentués et compressés ; pour tester un objectif, photographiez donc en raw et développez sans accentuation. Le bord doit être incliné de 2 à 10°, bien éclairé, et ne pas être écrêté en noir ou en blanc pur.',
  es: 'El resultado depende de toda la cadena: el enfoque, la trepidación, la apertura, la posición en el encuadre y, sobre todo, el procesado. Los JPEG llevan realce de nitidez y compresión; para probar un objetivo, dispara en raw y revela sin realce. El borde debe estar inclinado entre 2 y 10°, bien iluminado y sin llegar a recortarse en negro o blanco puros.' },
// theory, title
{ of: '92a3760c',
  de: 'Wie die Messungen funktionieren',
  fr: 'Comment fonctionnent les mesures',
  es: 'Cómo funcionan las mediciones' },
// theory
{ of: '26105431',
  de: r`<div class="theory-cols"><div>
<h3>Schräge Kante (ISO 12233, e-SFR)</h3>
<p>Der gewählte Bereich wird von sRGB in lineares Licht umgerechnet. In jeder Zeile ist die Kantenlage der Schwerpunkt der Ableitung; eine Gerade durch diese Lagen liefert Winkel und Versatz der Kante. Weil die Kante leicht geneigt ist, liegt jedes Pixel in einem anderen Subpixel-Abstand von ihr. Projiziert man alle Pixel auf die Kantennormale und mittelt sie in Klassen von einem Viertelpixel, entsteht eine überabgetastete Kantenbildfunktion (ESF). Ihre Ableitung ist die Linienbildfunktion (LSF). Nach einem Hamming-Fenster ist der Betrag ihrer Fourier-Transformierten, normiert bei der Frequenz null und korrigiert um die Ableitung mit finiten Differenzen, die MTF. Wertet man jeden Farbkanal einzeln aus, ergeben die Kantenversätze den Farbquerfehler.</p>
</div><div>
<h3>Gleichmäßige Fläche</h3>
<p>Ein Foto einer gleichmäßig beleuchteten Fläche ohne Struktur (eine weiße Wand, ein Blatt Papier vor dem Objektiv gegen den Himmel) zeichnet nur den Helligkeitsabfall von Objektiv und Sensor auf. Die Seite mittelt die lineare Leuchtdichte in einem Raster von 32 × 32 Feldern, normiert auf die Mitte und gibt jede Ecke in Blendenstufen an.</p>
<h3>Verzeichnung</h3>
<p>Punkte, die in Wirklichkeit auf einer Geraden liegen, werden mit dem einparametrigen Divisionsmodell \(x_u = c + (x_d - c)/(1 + k r_d^2)\) abgebildet, mit \(r\) normiert auf die halbe Bilddiagonale; \(k\) wird durch eine Suche nach dem goldenen Schnitt so gewählt, dass die Punkte möglichst genau auf einer Geraden liegen. Negatives \(k\) ist tonnenförmige, positives kissenförmige Verzeichnung; in der Ecke beträgt sie etwa \(100k\) %.</p>
<div class="callout">Die Demo-Bilder haben bekannte Lösungen: eine Kante mit einer Unschärfe von σ = 1 Pixel und ±0,6 px Farbquerfehler, eine gleichmäßige Fläche mit cos⁴-Abfall bis 42° und mechanischer Vignettierung sowie ein Gitter mit k = −0,06.</div>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Bord incliné (ISO 12233, e-SFR)</h3>
<p>La zone choisie est convertie de sRGB en lumière linéaire. Sur chaque ligne, la position du bord est le centroïde de la dérivée ; une droite ajustée sur ces positions donne l’angle et le décalage du bord. Comme le bord est légèrement incliné, chaque pixel s’en trouve à une distance subpixellique différente : en projetant tous les pixels sur la normale au bord et en les moyennant par classes d’un quart de pixel, on construit une fonction d’étalement de bord (ESF) suréchantillonnée. Sa dérivée est la fonction d’étalement de ligne (LSF) ; après une fenêtre de Hamming, le module de sa transformée de Fourier, normalisé à la fréquence nulle et corrigé de la dérivée par différences finies, est la FTM. Le calcul étant fait canal par canal, les décalages du bord donnent le chromatisme latéral.</p>
</div><div>
<h3>Champ uniforme</h3>
<p>La photo d’une surface uniformément éclairée et sans détails (un mur blanc, une feuille devant l’objectif tournée vers le ciel) n’enregistre que la chute de luminosité de l’objectif et du capteur. La page moyenne la luminance linéaire sur une grille de 32 × 32, la normalise au centre et donne l’écart de chaque coin en crans.</p>
<h3>Distorsion</h3>
<p>Des points alignés en réalité sont transformés par le modèle de division à un paramètre \(x_u = c + (x_d - c)/(1 + k r_d^2)\), avec \(r\) normalisé à la demi-diagonale ; \(k\) est choisi par une recherche par section dorée pour les rendre aussi alignés que possible. Une valeur négative de \(k\) correspond à une distorsion en barillet, une valeur positive à une distorsion en coussinet ; dans le coin, elle vaut environ \(100k\) %.</p>
<div class="callout">Les images de démonstration ont des réponses connues : un bord flou de σ = 1 pixel avec ±0,6 px de chromatisme latéral, un champ uniforme avec une chute en cos⁴ jusqu’à 42° et un vignettage mécanique, et une grille avec k = −0,06.</div>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Borde inclinado (ISO 12233, e-SFR)</h3>
<p>La región elegida se convierte de sRGB a luz lineal. En cada fila, la posición del borde es el centroide de la derivada; una recta ajustada a esas posiciones da el ángulo y el desplazamiento del borde. Como el borde está ligeramente inclinado, cada píxel queda a una distancia subpíxel distinta de él: al proyectar todos los píxeles sobre la normal al borde y promediarlos en intervalos de un cuarto de píxel se construye una función de dispersión de borde (ESF) sobremuestreada. Su derivada es la función de dispersión de línea (LSF); tras una ventana de Hamming, el módulo de su transformada de Fourier, normalizado a frecuencia cero y corregido por la derivada en diferencias finitas, es la MTF. Al hacerlo canal de color por canal, los desplazamientos del borde dan el color lateral.</p>
</div><div>
<h3>Campo plano</h3>
<p>Una foto de una superficie iluminada por igual y sin detalles (una pared blanca, una hoja delante del objetivo apuntando al cielo) registra solo la caída de luz del objetivo y el sensor. La página promedia la luminancia lineal en una rejilla de 32 × 32, la normaliza al centro y da cada esquina en pasos.</p>
<h3>Distorsión</h3>
<p>Los puntos que en la realidad están sobre una recta se transforman con el modelo de división de un parámetro \(x_u = c + (x_d - c)/(1 + k r_d^2)\), con \(r\) normalizado a la semidiagonal; \(k\) se elige con una búsqueda de sección áurea para que queden lo más alineados posible. Un \(k\) negativo es distorsión de barril y uno positivo, de cojín; en la esquina la distorsión es de aproximadamente \(100k\) %.</p>
<div class="callout">Las imágenes de demostración tienen respuestas conocidas: un borde con un desenfoque de σ = 1 píxel y ±0,6 px de color lateral, un campo plano con caída cos⁴ hasta 42° más viñeteo mecánico, y una rejilla con k = −0,06.</div>
</div></div>` },
];
