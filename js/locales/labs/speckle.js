// Laser speckle & coherent imaging: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '797e26ae',
  de: r`<p>Richte einen Laserpointer auf eine Wand, und der Lichtfleck sieht körnig und glitzernd aus. Die Körner scheinen sich zu bewegen, wenn du den Kopf bewegst. Die Lichtwellen eines Lasers schwingen alle im Gleichtakt. Eine Wand aber ist, gemessen an der Wellenlänge des Lichts, rau. Licht, das von benachbarten Unebenheiten zurückkommt, erreicht dein Auge deshalb mit zufälligen Verzögerungen. An manchen Stellen verstärkt es sich, an anderen löscht es sich aus: Das sind <em>Speckles</em>.</p>
<p>Gewöhnliches Licht ist ein Durcheinander aus vielen unabhängigen Wellen. Ihre Speckle-Muster verwischen sich gegenseitig, darum fallen sie dir nie auf. Bei Laserprojektoren, in der Holografie und bei Laserkameras bekämpft man Speckles, indem man viele unabhängige Muster mischt.</p>`,
  fr: r`<p>Pointez un laser sur un mur : la tache paraît granuleuse et scintillante, et les grains semblent bouger quand vous bougez la tête. Les ondes lumineuses d’un laser avancent toutes au même pas. Or un mur est rugueux à l’échelle de la longueur d’onde de la lumière. La lumière renvoyée par des bosses voisines arrive donc à l’œil avec des retards aléatoires ; elle s’ajoute à certains endroits et s’annule à d’autres : c’est le <em>speckle</em>.</p>
<p>La lumière ordinaire est un mélange désordonné de nombreuses ondes indépendantes, dont les figures de speckle se brouillent les unes les autres ; c’est pourquoi on ne le remarque jamais. Les projecteurs laser, l’holographie et les caméras laser combattent le speckle en mélangeant de nombreuses figures indépendantes.</p>`,
  es: r`<p>Apunta con un puntero láser a una pared: la mancha se ve granulada y centelleante, y los granos parecen moverse cuando mueves la cabeza. Las ondas de luz de un láser marchan todas al mismo paso. Pero una pared es rugosa a la escala de la longitud de onda de la luz. Por eso, la luz reflejada por protuberancias vecinas llega a tu ojo con retrasos aleatorios, y en unos sitios se suma y en otros se anula: es el <em>speckle</em>.</p>
<p>La luz corriente es una mezcla desordenada de muchas ondas independientes, cuyos patrones de speckle se emborronan entre sí, así que nunca lo notas. Los proyectores láser, la holografía y las cámaras láser combaten el speckle mezclando muchos patrones independientes.</p>` },
// try 1
{ of: '4c045c67',
  de: r`Stelle die <strong>Oberflächenrauheit</strong> auf null: Verschwinden die Speckles, und was bleibt an den Kanten des Drucks übrig?`,
  fr: r`Réglez la <strong>Rugosité de surface</strong> sur zéro : le speckle disparaît-il, et que reste-t-il aux bords des motifs imprimés ?`,
  es: r`Baja la <strong>Rugosidad de la superficie</strong> a cero: ¿desaparece el speckle?, ¿y qué queda en los bordes de lo impreso?` },
// try 2
{ of: '2da69054',
  de: r`Erhöhe beim <strong>Rotierenden Diffusor</strong> die Zahl der Bilder von 1 auf 16: Sage voraus, wie viel glatter das weiße Papier wird.`,
  fr: r`Avec le <strong>Diffuseur tournant</strong>, passez de 1 à 16 images : prédisez de combien le papier blanc devient plus lisse.`,
  es: r`Sube los fotogramas del <strong>Difusor giratorio</strong> de 1 a 16: predice cuánto más liso se verá el papel blanco.` },
// try 3
{ of: 'a7042553',
  de: r`Vergrößere die <strong>Lichtquelle</strong> von einem Laser bis zu einer, die das Objektiv füllt: Was geschieht mit den Körnern und was mit den Streifen?`,
  fr: r`Agrandissez la <strong>source</strong> de lumière, d’un laser jusqu’à une source qui remplit l’objectif : que deviennent les grains, et les barres ?`,
  es: r`Agranda la <strong>fuente</strong> de luz, desde un láser hasta una que llene el objetivo: ¿qué les pasa a los granos?, ¿y a las barras?` },
// rule
{ of: '98294601',
  de: r`\[C = \frac{\sigma_I}{\langle I\rangle} = \frac{1}{\sqrt{M}},\qquad d_\text{speckle}\approx 1{,}22\,\lambda N\]
<p>Voll entwickelte Speckles haben den Kontrast 1: Die Helligkeit eines Punktes folgt dem Exponentialgesetz, und ein Drittel der Punkte ist heller als der Durchschnitt. Addiert man M unabhängige Muster, etwa durch einen bewegten Diffusor, zwei Polarisationen oder eine größere Lichtquelle, so sinkt der Kontrast auf 1/√M: 16 Bilder ergeben 0,25. Die Körner sind so groß wie der Fleck, den die Beugung im Objektiv erzeugt: 5 µm für grünes Licht bei f/8. Abblenden macht Speckles also gröber.</p>`,
  fr: r`\[C = \frac{\sigma_I}{\langle I\rangle} = \frac{1}{\sqrt{M}},\qquad d_\text{speckle}\approx 1{,}22\,\lambda N\]
<p>Un speckle pleinement développé a un contraste de 1 : la luminosité d’un point suit la loi exponentielle, et un tiers des points sont plus lumineux que la moyenne. L’addition de M figures indépendantes, obtenues par un diffuseur mobile, deux polarisations ou une source plus grande, abaisse le contraste à 1/√M : 16 images donnent 0,25. Les grains ont la taille de la tache de diffraction de l’objectif : 5 µm pour la lumière verte à f/8. Fermer le diaphragme rend donc le speckle plus grossier.</p>`,
  es: r`\[C = \frac{\sigma_I}{\langle I\rangle} = \frac{1}{\sqrt{M}},\qquad d_\text{speckle}\approx 1{,}22\,\lambda N\]
<p>El speckle plenamente desarrollado tiene un contraste de 1: el brillo de un punto sigue la ley exponencial, y un tercio de los puntos son más brillantes que la media. Sumar M patrones independientes, obtenidos con un difusor móvil, dos polarizaciones o una fuente más grande, reduce el contraste a 1/√M: 16 fotogramas dan 0,25. Los granos son tan grandes como la mancha de difracción del objetivo: 5 µm para luz verde a f/8, así que cerrar el diafragma hace el speckle más grueso.</p>` },
// rule, limits
{ of: '5c6971c1',
  de: 'Skalare Fourier-Optik mit runder Pupille und ohne Aberrationen; die raue Oberfläche ist ein zufälliger Phasenschirm, dessen Höhen von Pixel zu Pixel unabhängig sind (keine Höhenkorrelation, keine Abschattung); partielle Kohärenz nach der Methode von Abbe mit Quellpunkten im Abstand FC/2; der Diffusor erzeugt völlig zufällige Phasen; ein Grauwert pro Pixel ohne das Rauschen der Photonen. Speckles, die das Auge oder eine Kamera durch das eigene Objektiv sieht, heißen subjektive Speckles; um sie geht es hier. Bei Speckles auf einem Schirm im freien Raum (objektive Speckles) bestimmt dagegen die Größe der beleuchteten Fläche die Korngröße.',
  fr: 'Optique de Fourier scalaire, avec une pupille ronde et sans aberrations ; la surface rugueuse est un écran de phase aléatoire dont les hauteurs sont indépendantes d’un pixel à l’autre (ni corrélation des hauteurs, ni ombrage) ; cohérence partielle par la méthode d’Abbe, avec des points source espacés de FC/2 ; le diffuseur donne des phases entièrement aléatoires ; un seul niveau de gris par pixel, sans le bruit dû aux photons. Le speckle vu par l’œil ou par un appareil à travers son propre objectif est dit subjectif : c’est le cas ici. Sur un écran en espace libre (speckle objectif), la taille des grains est fixée par la surface éclairée.',
  es: 'Óptica de Fourier escalar con una pupila redonda y sin aberraciones; la superficie rugosa es una pantalla de fase aleatoria con alturas independientes de un píxel a otro (sin correlación de alturas ni sombras); coherencia parcial por el método de Abbe, con puntos de la fuente separados FC/2; el difusor da fases totalmente aleatorias; un nivel de gris por píxel, sin el ruido de los fotones. El speckle que ve el ojo o una cámara a través de su propio objetivo es speckle subjetivo, como aquí; en una pantalla en el espacio libre (speckle objetivo), el tamaño de los granos lo fija, en cambio, el área iluminada.' },
// theory, title
{ of: '0e731681',
  de: 'Kohärentes Licht und Speckles',
  fr: 'Lumière cohérente et speckle',
  es: 'Luz coherente y speckle' },
// theory
{ of: 'aa59fe4e',
  de: r`<div class="theory-cols"><div>
<h3>Speckles</h3>
<p>Jeder Bildpunkt erhält Licht von einem Oberflächenstück, das so groß ist wie der Auflösungsfleck des Objektivs, also von vielen Unebenheiten mit zufälligen Phasen \(\varphi = 4\pi h/\lambda\). Das Feld ist eine Summe vieler zufälliger Zeiger und damit eine zirkulare komplexe Gaußsche Zufallsvariable. Die Intensität hat deshalb die exponentielle Wahrscheinlichkeitsdichte \(p(I) = e^{-I/\langle I\rangle}/\langle I\rangle\) und den Kontrast \(\sigma_I/\langle I\rangle = 1\) (Goodman 1975). Ihre Autokorrelation ist das Betragsquadrat der Fourier-Transformierten der Pupille, \(|2J_1(v)/v|^2\) bei einem runden Objektiv; die Körner sind also etwa \(1{,}22\lambda N\) breit. Ist die Oberfläche glatter als etwa λ/8, so bleibt ein gerichtet reflektierter Anteil übrig, und der Kontrast sinkt.</p>
<h3>Speckles verringern</h3>
<p>Die Summe von M unabhängigen, voll entwickelten Mustern folgt einer Gammaverteilung mit dem Kontrast \(1/\sqrt M\). Unabhängige Muster liefern Diffusoren, die sich während der Belichtung bewegen, verschiedene Wellenlängen oder Polarisationen, eine ausgedehnte Quelle (mehrere Beleuchtungswinkel) oder Kamerapixel, die größer als ein Korn sind. Laserprojektoren kombinieren mehrere dieser Mittel.</p>
</div><div>
<h3>Kohärente Abbildung</h3>
<p>Bei kohärenter Beleuchtung ist ein Objektiv linear im Feld: Das Bildfeld ist das von der Pupille gefilterte Objektfeld. Die Übertragungsfunktion ist daher die Pupille selbst, konstant bis NA/λ und darüber null. Die inkohärente Abbildung ist linear in der Intensität; ihre OTF, die Autokorrelation der Pupille, reicht bis 2NA/λ, fällt aber allmählich ab. Eine kohärent abgebildete Kante schwingt über: in der Amplitude auf 1,09, wie beim Gibbsschen Phänomen, in der Intensität um 19 %. Die inkohärent abgebildete Kante tut das nicht. Partiell kohärentes Licht (eine Quelle von der Größe des σ-Fachen der Pupille) überträgt Frequenzen bis (1 + σ)NA/λ. Deshalb formt man in Mikroskopkondensoren und Lithografie-Scannern die Lichtquelle gezielt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le speckle</h3>
<p>Chaque point de l’image reçoit la lumière d’une portion de surface aussi grande que la tache de résolution de l’objectif, donc de nombreuses bosses aux phases aléatoires \(\varphi = 4\pi h/\lambda\). Le champ est une somme de nombreux phaseurs aléatoires, c’est-à-dire une variable gaussienne complexe circulaire. L’intensité a donc la densité exponentielle \(p(I) = e^{-I/\langle I\rangle}/\langle I\rangle\) et le contraste \(\sigma_I/\langle I\rangle = 1\) (Goodman 1975). Son autocorrélation est le carré du module de la transformée de Fourier de la pupille, \(|2J_1(v)/v|^2\) pour un objectif rond ; les grains mesurent donc environ \(1{,}22\lambda N\). Quand la surface est plus lisse qu’environ λ/8, il reste une composante spéculaire et le contraste baisse.</p>
<h3>Le réduire</h3>
<p>La somme de M figures indépendantes pleinement développées suit une loi gamma de contraste \(1/\sqrt M\). On obtient des figures indépendantes avec des diffuseurs déplacés pendant l’exposition, une diversité de longueurs d’onde ou de polarisations, une source étendue (plusieurs angles d’éclairage) ou des pixels plus grands qu’un grain. Les projecteurs laser combinent plusieurs de ces moyens.</p>
</div><div>
<h3>Imagerie cohérente</h3>
<p>En éclairage cohérent, un objectif est linéaire en champ : le champ image est le champ objet filtré par la pupille. La fonction de transfert est donc la pupille elle-même, constante jusqu’à NA/λ et nulle au-delà. L’imagerie incohérente est linéaire en intensité ; sa FTO, l’autocorrélation de la pupille, s’étend jusqu’à 2NA/λ mais décroît progressivement. L’image cohérente d’un bord présente des oscillations, avec le dépassement en amplitude du phénomène de Gibbs, 1,09, soit un dépassement en intensité de 19 % ; l’image incohérente n’en présente pas. La lumière partiellement cohérente (une source de taille σ fois la pupille) transmet les fréquences jusqu’à (1 + σ)NA/λ ; c’est pourquoi les condenseurs de microscope et les scanners de lithographie mettent leur source en forme.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El speckle</h3>
<p>Cada punto de la imagen recibe luz de una zona de la superficie tan grande como la mancha de resolución del objetivo, es decir, de muchas protuberancias con fases aleatorias \(\varphi = 4\pi h/\lambda\). El campo es una suma de muchos fasores aleatorios, una variable gaussiana compleja circular, de modo que la intensidad tiene la densidad exponencial \(p(I) = e^{-I/\langle I\rangle}/\langle I\rangle\) y el contraste \(\sigma_I/\langle I\rangle = 1\) (Goodman 1975). Su autocorrelación es el módulo al cuadrado de la transformada de Fourier de la pupila, \(|2J_1(v)/v|^2\) para un objetivo redondo, así que los granos miden alrededor de \(1{,}22\lambda N\). Cuando la superficie es más lisa que aproximadamente λ/8, queda una parte especular y el contraste baja.</p>
<h3>Cómo reducirlo</h3>
<p>La suma de M patrones independientes plenamente desarrollados sigue una ley gamma con contraste \(1/\sqrt M\). Se obtienen patrones independientes con difusores que se mueven durante la exposición, con diversidad de longitudes de onda o de polarización, con una fuente extensa (varios ángulos de iluminación) o con píxeles mayores que un grano. Los proyectores láser combinan varios de estos recursos.</p>
</div><div>
<h3>Formación de imágenes con luz coherente</h3>
<p>Con iluminación coherente, un objetivo es lineal en el campo: el campo imagen es el campo objeto filtrado por la pupila. La función de transferencia es, por tanto, la propia pupila, constante hasta NA/λ y nula más allá. Con luz incoherente, la formación de la imagen es lineal en la intensidad, y la OTF, la autocorrelación de la pupila, llega hasta 2NA/λ pero cae poco a poco. La imagen coherente de un borde presenta oscilaciones, con la sobreoscilación en amplitud del fenómeno de Gibbs, 1,09, y una sobreoscilación en intensidad del 19 %; la imagen incoherente no. La luz parcialmente coherente (una fuente de tamaño σ veces la pupila) deja pasar frecuencias de hasta (1 + σ)NA/λ; por eso los condensadores de microscopio y los escáneres de litografía dan forma a sus fuentes.</p>
</div></div>` },
];
