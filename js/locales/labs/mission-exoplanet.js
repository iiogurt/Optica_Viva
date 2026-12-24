// Plan an exoplanet observation: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// text
{ of: '64b9f5b6',
  de: '{n} Tage',
  fr: '{n} jours',
  es: '{n} días' },
// idea
{ of: 'ff28127b',
  de: r`<p>Um eine Erde bei einem anderen Stern zu fotografieren, muss ein Teleskop einen schwachen Punkt erkennen, der zehn Milliarden Mal dunkler ist als der Stern und so nah bei ihm steht, dass beide fast verschmelzen. Zwei Fragen entscheiden, ob das geht: Ist der Planet weit genug vom Stern entfernt, dass Koronograf oder Starshade den Stern abdecken, den Planeten aber nicht? Und ist das restliche Sternlicht schwächer als der Planet?</p>
<p>Lautet beide Male die Antwort Ja, ist der Rest Geduld: die wenigen Photonen des Planeten zählen, bis sie sich vom Rauschen abheben, und noch viel mehr davon, um sie in ein Spektrum zu zerlegen, das Sauerstoff oder Wasser verraten könnte.</p>`,
  fr: r`<p>Pour photographier une Terre autour d’une autre étoile, un télescope doit distinguer un point faible, dix milliards de fois moins lumineux que l’étoile, et si proche d’elle que les deux se confondent presque. Deux questions décident si c’est possible : la planète est-elle assez loin de l’étoile pour que le coronographe ou l’écran stellaire (starshade) masque l’étoile mais pas la planète, et la lumière d’étoile qui reste est-elle plus faible que la planète ?</p>
<p>Si les deux réponses sont oui, le reste est affaire de patience : compter les rares photons de la planète jusqu’à ce qu’ils ressortent du bruit, puis beaucoup d’autres pour les étaler en un spectre qui pourrait révéler de l’oxygène ou de l’eau.</p>`,
  es: r`<p>Para fotografiar una Tierra alrededor de otra estrella, un telescopio debe distinguir un punto tenue, diez mil millones de veces menos brillante que la estrella y tan cerca de ella que casi se funden. Dos preguntas deciden si se puede: ¿está el planeta lo bastante lejos de la estrella para que el coronógrafo o la pantalla estelar (starshade) tape la estrella pero no el planeta? ¿Y es la luz estelar que queda más débil que el planeta?</p>
<p>Si las dos respuestas son sí, el resto es paciencia: contar los pocos fotones del planeta hasta que destaquen sobre el ruido, y muchos más para descomponerlos en un espectro que podría revelar oxígeno o agua.</p>` },
// try 1
{ of: '9cd8e8f1',
  de: 'Verkleinere beim Erdzwilling in 10 Parsec das Teleskop von 6 m auf 2,4 m: Der Planet rutscht in den inneren Arbeitswinkel.',
  fr: 'Avec la jumelle de la Terre à 10 parsecs, réduisez le télescope de 6 m à 2,4 m : la planète passe à l’intérieur de l’angle de travail intérieur.',
  es: 'Con el gemelo de la Tierra a 10 pársecs, reduce el telescopio de 6 m a 2,4 m: el planeta queda dentro del ángulo de trabajo interior.' },
// try 2
{ of: '0b13cbf0',
  de: r`Erhöhe die <strong>Kontrastgrenze</strong> von 10⁻¹⁰ auf 10⁻⁹: Die Zeit bis zum Nachweis wächst, weil das restliche Sternlicht den Planeten überstrahlt.`,
  fr: r`Relevez le <strong>plancher de contraste</strong> de 10⁻¹⁰ à 10⁻⁹ : le temps de détection augmente, car la lumière d’étoile restante éclipse la planète.`,
  es: r`Sube el <strong>suelo de contraste</strong> de 10⁻¹⁰ a 10⁻⁹: el tiempo para detectar crece, porque la luz estelar residual brilla más que el planeta.` },
// try 3
{ of: '20672995',
  de: 'Rücke den Stern von 10 auf 5 Parsec heran: Der Planet steht am Himmel doppelt so weit vom Stern entfernt und ist viermal so hell.',
  fr: 'Rapprochez l’étoile de 10 à 5 parsecs : sur le ciel, la planète est deux fois plus loin de l’étoile et quatre fois plus lumineuse.',
  es: 'Acerca la estrella de 10 a 5 pársecs: en el cielo, el planeta queda al doble de distancia de la estrella y brilla cuatro veces más.' },
// text
{ of: '622c7997',
  de: 'Kontrast des Planeten',
  fr: 'Contraste de la planète',
  es: 'Contraste del planeta' },
// text
{ of: '89b202f5',
  de: 'Winkelabstand',
  fr: 'Séparation',
  es: 'Separación' },
// text
{ of: '3e13a358',
  de: 'Zeit für den Nachweis',
  fr: 'Temps de détection',
  es: 'Tiempo para detectarlo' },
// text
{ of: '1ce74bd7',
  de: 'Zeit für ein Spektrum',
  fr: 'Temps pour un spectre',
  es: 'Tiempo para un espectro' },
// text
{ of: '309aef43',
  de: r`{c} <small>des Sterns</small>`,
  fr: r`{c} <small>de l’étoile</small>`,
  es: r`{c} <small>de la estrella</small>` },
// text
{ of: 'c3323284',
  de: 'In reflektiertem Licht wirft der Planet ({name}) bei größter Elongation {c} des Sternlichts zurück.',
  fr: 'En lumière réfléchie, à son élongation maximale, la planète ({name}) renvoie {c} de la lumière de l’étoile.',
  es: 'En luz reflejada y en su máxima elongación, el planeta ({name}) devuelve {c} de la luz de la estrella.' },
// text
{ of: 'a5eba51a',
  de: 'Das ist das {x}-Fache des restlichen Sternlichts um ihn herum.',
  fr: 'C’est {x} fois la lumière stellaire résiduelle qui l’entoure.',
  es: 'Eso es {x} veces la luz residual de la estrella a su alrededor.' },
// text
{ of: '46a64b9a',
  de: 'Das liegt unter dem restlichen Sternlicht um ihn herum: Der Koronograf muss besser werden.',
  fr: 'C’est moins que la lumière stellaire résiduelle qui l’entoure : le coronographe doit faire mieux.',
  es: 'Eso queda por debajo de la luz residual de la estrella a su alrededor: el coronógrafo tiene que mejorar.' },
// text
{ of: 'e779ead6',
  de: r`Zu nah <small>({s} λ/D)</small>`,
  fr: r`Trop près <small>({s} λ/D)</small>`,
  es: r`Demasiado cerca <small>({s} λ/D)</small>` },
// text
{ of: 'b9d136d0',
  de: 'Eine Bahn von {a} AE erscheint aus {d} pc bis zu {sep} Millibogensekunden vom Stern entfernt.',
  fr: 'Une orbite de {a} UA à {d} pc se trouve à {sep} millisecondes d’arc de l’étoile.',
  es: 'Una órbita de {a} UA a {d} pc está a {sep} milisegundos de arco de la estrella.' },
// text
{ of: 'a4fec519',
  de: 'Der Koronograf blockt alles innerhalb von {iwa} λ/D = {mas} mas ab; der Planet liegt außerhalb.',
  fr: 'Le coronographe bloque tout à moins de {iwa} λ/D = {mas} mas ; la planète se trouve au-delà.',
  es: 'El coronógrafo bloquea todo lo que está a menos de {iwa} λ/D = {mas} mas; el planeta queda fuera.' },
// text
{ of: '88608066',
  de: 'Der Koronograf blockt alles innerhalb von {iwa} λ/D = {mas} mas ab; nötig ist ein Teleskop von mindestens {D} m oder ein Starshade.',
  fr: 'Le coronographe bloque tout à moins de {iwa} λ/D = {mas} mas ; il faut un télescope d’au moins {D} m, ou un starshade.',
  es: 'El coronógrafo bloquea todo lo que está a menos de {iwa} λ/D = {mas} mas; hace falta un telescopio de al menos {D} m, o un starshade.' },
// text
{ of: '48eced44',
  de: 'Der Stern liefert bei einem Gesamtdurchsatz von 5 % {fs} Photonen pro Sekunde, der Planet {fp}, gegenüber {fb} aus restlichem Sternlicht und Zodiakalstaub. Ein Signal-Rausch-Verhältnis von 7 dauert {t}.',
  fr: 'L’étoile fournit {fs} photons par seconde après une transmission totale de 5 % ; la planète {fp}, contre {fb} venant de la lumière stellaire résiduelle et de la poussière zodiacale. Un rapport signal sur bruit de 7 demande {t}.',
  es: 'La estrella entrega {fs} fotones por segundo tras un rendimiento total del 5 %; el planeta, {fp}, frente a {fb} de la luz residual de la estrella y el polvo zodiacal. Una relación señal-ruido de 7 requiere {t}.' },
// text
{ of: '66332f9e',
  de: 'Zerlegt man das Licht in ein Spektrum mit Auflösungsvermögen 70, genug für Sauerstoff- und Wasserbanden, verteilen sich die Photonen auf 14 Kanäle, und es dauert {t} bei gleichem Signal-Rausch-Verhältnis.',
  fr: 'Décomposer la lumière en un spectre de pouvoir de résolution 70, assez pour les bandes de l’oxygène et de l’eau, répartit les photons sur 14 canaux et demande {t} au même rapport signal sur bruit.',
  es: 'Descomponer la luz en un espectro con poder de resolución 70, suficiente para las bandas del oxígeno y del agua, reparte los fotones en 14 canales y requiere {t} con la misma relación señal-ruido.' },
// rule
{ of: '3c14e72d',
  de: r`\[C \approx A_g\,\frac{1}{\pi}\left(\frac{R_p}{a}\right)^2,\qquad \theta = \frac{a}{d}\]
<p>Ein Erdzwilling (\(A_g \approx 0{,}37\)) reflektiert bei seinem größten Abstand \(0{,}37/\pi \times (6371/1{,}496\times10^8)^2 \approx 2\times10^{-10}\) des Sonnenlichts. In 10 Parsec Entfernung erscheint seine Bahn von 1 AE im Abstand von 100 mas vom Stern: Das sind 5 λ/D für ein 6-m-Teleskop in grünem Licht, aber nur 2 λ/D für eines mit 2,4 m. Der Abstand des Planeten schrumpft mit der Entfernung, während die Zahl der möglichen Sterne mit deren dritter Potenz wächst; deshalb entscheidet die Spiegelgröße, wie viele Erden sich untersuchen lassen.</p>`,
  fr: r`\[C \approx A_g\,\frac{1}{\pi}\left(\frac{R_p}{a}\right)^2,\qquad \theta = \frac{a}{d}\]
<p>Une jumelle de la Terre (\(A_g \approx 0{,}37\)) réfléchit, à son plus grand écart, \(0{,}37/\pi \times (6371/1{,}496\times10^8)^2 \approx 2\times10^{-10}\) de la lumière du Soleil. À 10 parsecs, son orbite de 1 UA se trouve à 100 mas de l’étoile : 5 λ/D pour un télescope de 6 m en lumière verte, mais seulement 2 λ/D pour un 2,4 m. L’écart d’une planète diminue avec la distance, tandis que le nombre d’étoiles candidates croît comme son cube ; voilà pourquoi la taille du miroir décide du nombre de Terres que l’on peut étudier.</p>`,
  es: r`\[C \approx A_g\,\frac{1}{\pi}\left(\frac{R_p}{a}\right)^2,\qquad \theta = \frac{a}{d}\]
<p>Un gemelo de la Tierra (\(A_g \approx 0{,}37\)) refleja, en su punto de mayor separación, \(0{,}37/\pi \times (6371/1{,}496\times10^8)^2 \approx 2\times10^{-10}\) de la luz del Sol. A 10 pársecs, su órbita de 1 UA queda a 100 mas de la estrella: 5 λ/D para un telescopio de 6 m en luz verde, pero solo 2 λ/D para uno de 2,4 m. La separación de un planeta disminuye con la distancia, mientras que el número de estrellas candidatas crece con su cubo; por eso el tamaño del espejo decide cuántas Tierras se pueden estudiar.</p>` },
// rule, limits
{ of: 'fb5b658b',
  de: 'Der Kontrast berücksichtigt weder die tatsächliche Phase des Planeten noch Wolken oder die Beleuchtungsgeometrie entlang der Bahn. Die Integrationszeiten enthalten nur das Photonenrauschen von Planet, restlichem Sternlicht und Zodiakalstaub, nicht aber Detektorrauschen, das Wandern der Speckles oder Nebenzeiten; reale Missionen planen deshalb ein Mehrfaches ein.',
  fr: 'Le contraste ignore la phase réelle de la planète, les nuages et la géométrie de l’éclairement le long de l’orbite ; les temps d’intégration ne comptent que le bruit de photons de la planète, de la lumière d’étoile résiduelle et de la poussière zodiacale, sans le bruit du détecteur, la dérive des speckles ni les temps morts. Les missions réelles prévoient donc plusieurs fois plus longtemps.',
  es: 'El contraste no tiene en cuenta la fase real del planeta, las nubes ni la geometría de la iluminación a lo largo de su órbita; los tiempos de integración incluyen solo el ruido fotónico del planeta, de la luz estelar residual y del polvo zodiacal, no el ruido del detector, la deriva de los speckles ni los tiempos muertos, así que las misiones reales prevén varias veces más.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: 'b3a828ec',
  de: r`<div class="theory-cols"><div>
<h3>Kontrast und Winkelabstand</h3>
<p>Der Kontrast im reflektierten Licht ist \(A_g\Phi(\alpha)(R_p/a)^2\) mit der Phasenfunktion der Lambert-Kugel bei Quadratur, \(\Phi = 1/\pi\). Der Abstand bei größter Elongation ist \(a/d\) (1 AE in 1 pc sind 1″). Der innere Arbeitswinkel des Koronografen wird in Einheiten von \(\lambda/D\) angegeben; ein Planet innerhalb davon ist verloren.</p>
<h3>Photonen</h3>
<p>Der Stern ist sonnenähnlich, \(V = 4{,}83 + 5\log_{10}(d/10\,\text{pc})\), mit \(10^6\) Photonen s⁻¹ cm⁻² pro 100 nm bei \(V = 0\), einem Band von 100 nm (≈ 20 %) und 5 % Gesamttransmission (Spiegel, Kerntransmission des Koronografen, Filter und Detektor). Das restliche Sternlicht ist die Kontrastgrenze mal der Rate des Sterns in der photometrischen Blende des Planeten. Das Zodiakallicht beträgt 22,5 V-mag/arcsec² lokal plus 22 mag/arcsec² pro Zodi Exozodiakalstaub, über einen Radius von 0,7 λ/D.</p>
</div><div>
<h3>Integrationszeit</h3>
<p>Mit der Planetenrate \(F_p\) und dem Hintergrund \(F_b\) ist das photonenbegrenzte Signal-Rausch-Verhältnis nach der Zeit \(t\) gleich \(F_p t/\sqrt{(F_p + F_b)t}\), also \(t = \mathrm{SNR}^2(F_p+F_b)/F_p^2\). Ein Spektrum mit dem Auflösungsvermögen \(R\) über ein 20-%-Band hat \(0{,}2R\) Kanäle, von denen jeder den entsprechenden Anteil der Photonen erhält.</p>
<div class="callout">Nur eine Planung der Größenordnung: Missionsstudien wie die zum Habitable Worlds Observatory berücksichtigen zusätzlich Detektorrauschen, Speckle-Stabilität, Nachbearbeitung, Nebenzeiten und die Bahnphase des Planeten.</div>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Contraste et séparation</h3>
<p>Le contraste en lumière réfléchie vaut \(A_g\Phi(\alpha)(R_p/a)^2\), avec la fonction de phase de la sphère de Lambert à la quadrature, \(\Phi = 1/\pi\). La séparation à l’élongation maximale est \(a/d\) (1 UA à 1 pc fait 1″). L’angle de travail intérieur du coronographe est donné en unités de \(\lambda/D\) ; une planète située à l’intérieur est perdue.</p>
<h3>Photons</h3>
<p>L’étoile est semblable au Soleil, \(V = 4{,}83 + 5\log_{10}(d/10\,\text{pc})\), avec \(10^6\) photons s⁻¹ cm⁻² par 100 nm à \(V = 0\), une bande de 100 nm (≈ 20 %) et une transmission totale de 5 % (miroirs, transmission du cœur par le coronographe, filtres et détecteur). La lumière d’étoile résiduelle est le plancher de contraste multiplié par le flux de l’étoile dans l’ouverture photométrique de la planète ; la lumière zodiacale est de 22,5 mag/arcsec² en V localement, plus 22 mag/arcsec² par zodi de poussière exozodiacale, sur un rayon de 0,7 λ/D.</p>
</div><div>
<h3>Temps d’intégration</h3>
<p>Avec le flux de la planète \(F_p\) et le fond \(F_b\), le rapport signal sur bruit limité par les photons après un temps \(t\) est \(F_p t/\sqrt{(F_p + F_b)t}\), d’où \(t = \mathrm{SNR}^2(F_p+F_b)/F_p^2\). Un spectre de pouvoir de résolution \(R\) sur une bande de 20 % a \(0{,}2R\) canaux, qui reçoivent chacun leur part des photons.</p>
<div class="callout">Ordre de grandeur seulement : les études de mission, comme celles du Habitable Worlds Observatory, ajoutent le bruit du détecteur, la stabilité des speckles, le post-traitement, les temps morts et la phase orbitale de la planète.</div>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Contraste y separación</h3>
<p>El contraste en luz reflejada es \(A_g\Phi(\alpha)(R_p/a)^2\), con la función de fase de la esfera de Lambert en cuadratura, \(\Phi = 1/\pi\). La separación en la elongación máxima es \(a/d\) (1 UA a 1 pc es 1″). El ángulo de trabajo interior del coronógrafo se da en unidades de \(\lambda/D\); un planeta que quede dentro se pierde.</p>
<h3>Fotones</h3>
<p>La estrella es de tipo solar, \(V = 4{,}83 + 5\log_{10}(d/10\,\text{pc})\), con \(10^6\) fotones s⁻¹ cm⁻² por cada 100 nm a \(V = 0\), una banda de 100 nm (≈ 20 %) y una transmisión total del 5 % (espejos, transmisión del núcleo en el coronógrafo, filtros y detector). La luz estelar residual es el suelo de contraste multiplicado por el flujo de la estrella en la apertura fotométrica del planeta; la luz zodiacal es de 22,5 mag/arcsec² en V localmente, más 22 mag/arcsec² por zodi de polvo exozodiacal, sobre un radio de 0,7 λ/D.</p>
</div><div>
<h3>Tiempo de integración</h3>
<p>Con un flujo del planeta \(F_p\) y un fondo \(F_b\), la relación señal-ruido limitada por fotones tras un tiempo \(t\) es \(F_p t/\sqrt{(F_p + F_b)t}\), de modo que \(t = \mathrm{SNR}^2(F_p+F_b)/F_p^2\). Un espectro con poder de resolución \(R\) en una banda del 20 % tiene \(0{,}2R\) canales, y cada uno recibe su parte de los fotones.</p>
<div class="callout">Es solo una planificación de orden de magnitud: los estudios de misión, como los del Habitable Worlds Observatory, añaden el ruido del detector, la estabilidad de los speckles, el posprocesado, los tiempos muertos y la fase orbital del planeta.</div>
</div></div>` },
];
