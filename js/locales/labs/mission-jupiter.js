// Image Jupiter from your garden: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '9d968db3',
  de: r`<p>Durch ein kleines Teleskop ist Jupiter ein winziges, waberndes Scheibchen. Die Luft über dir macht ihn viel unschärfer als das Teleskop, aber nur im Durchschnitt: Immer wieder ist die Luft für ein paar Tausendstelsekunden ruhig und das Bild scharf.</p>
<p>Wer Planeten fotografiert, nimmt deshalb ein Video aus Tausenden sehr kurzen Einzelbildern auf, behält die schärfsten, richtet sie aneinander aus und stapelt sie. Diese Mission berechnet, wie stark du das Bild für deine Kamera vergrößern solltest, wie kurz jedes Einzelbild sein muss, wie lange du filmen kannst, bevor Jupiters schnelle Drehung die Details verwischt, und ob der Planet so tief steht, dass du einen Korrektor gegen die Regenbogenränder der Luft brauchst.</p>`,
  fr: r`<p>Dans un petit télescope, Jupiter est un disque minuscule et tremblant. L’air au-dessus de vous le brouille bien plus que le télescope, mais seulement en moyenne : par moments, pendant quelques millièmes de seconde, l’air est calme et la vue est nette.</p>
<p>Pour photographier les planètes, on enregistre donc une vidéo de milliers d’images très courtes, on garde les plus nettes, on les aligne et on les empile. Cette mission calcule de combien agrandir l’image pour votre caméra, à quel point chaque image doit être courte, combien de temps vous pouvez filmer avant que la rotation rapide de Jupiter n’étale les détails, et si la planète est assez basse pour exiger un correcteur contre l’effet d’arc-en-ciel de l’air.</p>`,
  es: r`<p>En un telescopio pequeño, Júpiter es un disco diminuto y tembloroso. El aire que tienes encima lo emborrona mucho más que el telescopio, pero solo en promedio: de vez en cuando, durante unas milésimas de segundo, el aire está quieto y la vista es nítida.</p>
<p>Por eso quien fotografía planetas graba un vídeo de miles de fotogramas muy cortos, se queda con los más nítidos, los alinea y los apila. Esta misión calcula cuánto ampliar la imagen para tu cámara, lo corto que debe ser cada fotograma, cuánto tiempo puedes grabar antes de que la rápida rotación de Júpiter emborrone el detalle y si el planeta está tan bajo que hace falta un corrector contra el efecto arcoíris del aire.</p>` },
// try 1
{ of: '2c05384a',
  de: r`Senke die <strong>Höhe des Jupiters</strong> von 60° auf 20°: Die Farbsäume wachsen, bis ein Korrektor für die atmosphärische Dispersion unverzichtbar wird.`,
  fr: r`Baissez la <strong>hauteur de Jupiter</strong> de 60° à 20° : les franges colorées grandissent jusqu’à rendre indispensable un correcteur de dispersion atmosphérique.`,
  es: r`Baja la <strong>altura de Júpiter</strong> de 60° a 20°: las franjas de color crecen hasta que un corrector de dispersión atmosférica se vuelve imprescindible.` },
// try 2
{ of: '6196320f',
  de: r`Ändere die <strong>Pixelgröße</strong> von 2,9 auf 5,8 µm: Das passende Öffnungsverhältnis verdoppelt sich, also brauchst du eine stärkere Barlowlinse.`,
  fr: r`Changez la <strong>taille des pixels</strong> de 2,9 à 5,8 µm : le rapport d’ouverture qui convient double, et il vous faut une lentille de Barlow plus forte.`,
  es: r`Cambia el <strong>tamaño de píxel</strong> de 2,9 a 5,8 µm: la relación focal adecuada se duplica, así que necesitas una lente de Barlow más potente.` },
// try 3
{ of: '291983aa',
  de: r`Vergrößere die <strong>Teleskopöffnung</strong> von 20 auf 35 cm: feinere Details, aber eine kürzere Aufnahme, bevor die Drehung sie verwischt.`,
  fr: r`Augmentez l’<strong>ouverture</strong> de 20 à 35 cm : des détails plus fins, mais une capture plus courte avant que la rotation ne les brouille.`,
  es: r`Aumenta la <strong>apertura</strong> de 20 a 35 cm: detalle más fino, pero una captura más corta antes de que la rotación lo emborrone.` },
// text
{ of: '95094b79',
  de: 'Öffnungsverhältnis',
  fr: 'Rapport f/D',
  es: 'Relación focal' },
// text
{ of: '8f34eee6',
  de: 'Belichtung pro Bild',
  fr: 'Pose par image',
  es: 'Exposición por fotograma' },
// text
{ of: 'bb4e503b',
  de: 'Aufnahmedauer',
  fr: 'Durée de la capture',
  es: 'Duración de la captura' },
// text
{ of: '713f13c5',
  de: 'Bilder, die du behältst',
  fr: 'Images à garder',
  es: 'Fotogramas que conservar' },
// text
{ of: '27282f2c',
  de: 'Dispersionskorrektor',
  fr: 'Correcteur de dispersion',
  es: 'Corrector de dispersión' },
// text
{ of: '0ca3927b',
  de: r`f/{N} <small>(keine Barlowlinse nötig)</small>`,
  fr: r`f/{N} <small>(sans lentille de Barlow)</small>`,
  es: r`f/{N} <small>(sin lente de Barlow)</small>` },
// text
{ of: '1b7404d9',
  de: r`f/{N} <small>(Barlowlinse {b}×)</small>`,
  fr: r`f/{N} <small>(Barlow {b}×)</small>`,
  es: r`f/{N} <small>(Barlow {b}×)</small>` },
// text
{ of: '8e803fc0',
  de: 'Zwei Pixel pro feinstem Detail, das das Teleskop durchlässt, in grünem Licht. Das ergibt {scale}″ pro Pixel und einen {px} Pixel breiten Jupiter. Mehr Vergrößerung verteilt nur dasselbe Licht auf mehr Pixel.',
  fr: 'Deux pixels par plus fin détail que le télescope peut transmettre, en lumière verte. Cela donne {scale}″ par pixel et une Jupiter large de {px} pixels. Grossir davantage ne fait qu’étaler la même lumière sur plus de pixels.',
  es: 'Dos píxeles por cada detalle más fino que el telescopio deja pasar, en luz verde. Eso da {scale}″ por píxel y un Júpiter de {px} píxeles de ancho. Más aumento solo reparte la misma luz entre más píxeles.' },
// text
{ of: '02ebbbf9',
  de: r`{ms} ms <small>({fps} fps)</small>`,
  fr: r`{ms} ms <small>({fps} i/s)</small>`,
  es: r`{ms} ms <small>({fps} fps)</small>` },
// text
{ of: '780e6c5a',
  de: 'Das Muster der Luft ändert sich alle {tau} ms (ihre Kohärenzzeit bei {wind} m/s Höhenwind); so kurze Bilder frieren es ein. Erhöhe die Verstärkung, bis das Histogramm etwa 70 % erreicht.',
  fr: 'Le motif de l’air change toutes les {tau} ms (son temps de cohérence avec un vent d’altitude de {wind} m/s) ; des images aussi courtes le figent. Montez le gain jusqu’à ce que l’histogramme atteigne environ 70 %.',
  es: 'El patrón del aire cambia cada {tau} ms (su tiempo de coherencia con viento de {wind} m/s en altura); fotogramas tan cortos lo congelan. Sube la ganancia hasta que el histograma llegue a un 70 %.' },
// text
{ of: '2b9a4bda',
  de: r`<strong>Fast eingefroren.</strong> Das Muster der Luft ändert sich alle {tau} ms (bei {wind} m/s Höhenwind und {fwhm}″ Seeing), etwas schneller als die 2 ms, die eine Planetenkamera braucht, um pro Bild genug Licht zu sammeln. Jedes Bild mittelt über {x} Kohärenzzeiten, was die schärfsten Bilder leicht weichzeichnet: Der Stapel bleibt ein wenig unter der vollen Auflösung des Teleskops. Erhöhe die Verstärkung, bis das Histogramm etwa 70 % erreicht.`,
  fr: r`<strong>Presque figé.</strong> Le motif de l’air change toutes les {tau} ms (avec un vent d’altitude de {wind} m/s et un seeing de {fwhm}″), un peu plus vite que les 2 ms dont une caméra planétaire a besoin pour recueillir assez de lumière par image. Chaque image moyenne {x} temps de cohérence, ce qui adoucit légèrement les images les plus nettes : l’empilement restera un peu en dessous de la pleine résolution du télescope. Montez le gain jusqu’à ce que l’histogramme atteigne environ 70 %.`,
  es: r`<strong>Casi congelado.</strong> El patrón del aire cambia cada {tau} ms (con viento de {wind} m/s en altura y un seeing de {fwhm}″), algo más rápido que los 2 ms que una cámara planetaria necesita para recoger luz suficiente por fotograma. Cada fotograma promedia {x} tiempos de coherencia, lo que suaviza un poco los más nítidos: el apilado se quedará algo por debajo de la resolución completa del telescopio. Sube la ganancia hasta que el histograma llegue a un 70 %.` },
// text
{ of: 'dca4b258',
  de: r`<strong>Die Luft lässt sich heute Nacht nicht einfrieren.</strong> Ihr Muster ändert sich alle {tau} ms (bei {wind} m/s Höhenwind und {fwhm}″ Seeing), schneller als die 2 ms, die eine Planetenkamera braucht, um pro Bild genug Licht zu sammeln. Jedes Bild mittelt daher über {x} Kohärenzzeiten: Weniger Bilder sind scharf, und selbst diese sind weichgezeichnet, sodass Lucky Imaging die volle Auflösung des Teleskops nicht zurückholt. Ruhigerer Höhenwind oder besseres Seeing helfen; ein kürzeres Bild bringt nur mehr Rauschen. Erhöhe die Verstärkung, bis das Histogramm etwa 70 % erreicht.`,
  fr: r`<strong>L’air ne peut pas être figé cette nuit.</strong> Son motif change toutes les {tau} ms (avec un vent d’altitude de {wind} m/s et un seeing de {fwhm}″), plus vite que les 2 ms dont une caméra planétaire a besoin pour recueillir assez de lumière par image. Chaque image moyenne donc {x} temps de cohérence : moins d’images sont nettes et même celles-ci sont adoucies, si bien que le lucky imaging ne retrouvera pas la pleine résolution du télescope. Un vent d’altitude plus calme ou un meilleur seeing aident ; une pose plus courte ne fait qu’ajouter du bruit. Montez le gain jusqu’à ce que l’histogramme atteigne environ 70 %.`,
  es: r`<strong>Esta noche no se puede congelar el aire.</strong> Su patrón cambia cada {tau} ms (con viento de {wind} m/s en altura y un seeing de {fwhm}″), más rápido que los 2 ms que una cámara planetaria necesita para recoger luz suficiente por fotograma. Por eso cada fotograma promedia {x} tiempos de coherencia: hay menos fotogramas nítidos e incluso esos salen suavizados, así que el lucky imaging no recuperará la resolución completa del telescopio. Ayudan un viento más tranquilo en altura o un seeing mejor; un fotograma más corto solo añade ruido. Sube la ganancia hasta que el histograma llegue a un 70 %.` },
// text
{ of: '90f91fed',
  de: r`{t} <small>({n} Bilder)</small>`,
  fr: r`{t} <small>({n} images)</small>`,
  es: r`{t} <small>({n} fotogramas)</small>` },
// text
{ of: 'bc1d5ee6',
  de: 'Jupiter dreht sich in 9 h 56 min einmal, also wandern Details in der Mitte der Scheibe um {rate}″ pro Minute. Nach {t} haben sie sich um die Auflösung des Teleskops von {res}″ verschoben. Derotations-Software kann das auf mehrere Aufnahmen ausdehnen.',
  fr: 'Jupiter fait un tour en 9 h 56 min : un détail au centre du disque se déplace donc de {rate}″ par minute. Après {t}, il a bougé d’une résolution du télescope, soit {res}″. Un logiciel de dérotation peut étendre cette durée à plusieurs captures.',
  es: 'Júpiter da una vuelta en 9 h 56 min, así que un detalle del centro del disco se mueve {rate}″ por minuto. Al cabo de {t} se ha movido tanto como la resolución del telescopio, {res}″. Un programa de derrotación puede alargar esto a varias capturas.' },
// text
{ of: 'a03304f6',
  de: r`beste {p} % <small>({n} Bilder)</small>`,
  fr: r`les {p} % meilleures <small>({n} images)</small>`,
  es: r`el mejor {p} % <small>({n} fotogramas)</small>` },
// text
{ of: 'fb0c45db',
  de: 'Mit {D} cm Öffnung und r₀ = {r0} cm ist D/r₀ nur {q}: Die meisten Bilder sind nahezu scharf, also behalte etwa die Hälfte und gewinne Signal.',
  fr: 'Avec {D} cm d’ouverture et r₀ = {r0} cm, D/r₀ ne vaut que {q} : la plupart des images sont presque nettes, gardez-en donc environ la moitié pour gagner du signal.',
  es: 'Con {D} cm de apertura y r₀ = {r0} cm, D/r₀ es solo {q}: la mayoría de los fotogramas son casi nítidos, así que conserva más o menos la mitad y gana señal.' },
// text
{ of: 'e8e144f8',
  de: 'D/r₀ = {q}: Frieds Formel ergibt {p} % nahezu scharfe Bilder, also wählt auch die beste Hälfte nur gute aus.',
  fr: 'D/r₀ = {q} : la formule de Fried donne {p} % d’images presque nettes ; garder la meilleure moitié ne retient donc encore que de bonnes images.',
  es: 'D/r₀ = {q}: la fórmula de Fried da un {p} % de fotogramas casi nítidos, así que quedarse con la mejor mitad sigue eligiendo solo buenos.' },
// text
{ of: '9b69b330',
  de: 'D/r₀ = {q}: Frieds Formel ergibt nur {p} % nahezu scharfe Bilder, also behalte etwa diesen Anteil.',
  fr: 'D/r₀ = {q} : la formule de Fried ne donne que {p} % d’images presque nettes ; gardez donc à peu près cette part.',
  es: 'D/r₀ = {q}: la fórmula de Fried da solo un {p} % de fotogramas casi nítidos, así que conserva más o menos esa parte.' },
// text
{ of: '015adc00',
  de: 'Verwenden',
  fr: 'À utiliser',
  es: 'Úsalo' },
// text
{ of: '0bf35ccf',
  de: 'Nicht nötig',
  fr: 'Inutile',
  es: 'No hace falta' },
// text
{ of: 'e5d1ead3',
  de: 'In {alt}° Höhe fächert die Luft Violett bis Rot über {disp}″ auf, das {x}-Fache der Auflösung des Teleskops von {res}″.',
  fr: 'À {alt}° de hauteur, l’air étale le violet et le rouge sur {disp}″, soit {x} fois la résolution du télescope ({res}″).',
  es: 'A {alt}° de altura el aire separa el violeta del rojo {disp}″, {x} veces la resolución del telescopio, de {res}″.' },
// text
{ of: '6fb089bf',
  de: 'In {alt}° Höhe fächert die Luft Violett bis Rot über {disp}″ auf, weniger als die Auflösung des Teleskops von {res}″.',
  fr: 'À {alt}° de hauteur, l’air étale le violet et le rouge sur {disp}″, moins que la résolution du télescope ({res}″).',
  es: 'A {alt}° de altura el aire separa el violeta del rojo {disp}″, menos que la resolución del telescopio, de {res}″.' },
// text
{ of: '79e01e16',
  de: 'Farbsäume machen die Details weich, wenn du keinen Korrektor und keine Schwarzweißkamera mit Filtern verwendest.',
  fr: 'Des franges colorées adouciront les détails, sauf avec un correcteur ou une caméra monochrome munie de filtres.',
  es: 'Los bordes de color suavizarán el detalle si no usas un corrector o una cámara monocroma con filtros.' },
// text
{ of: '360a2ab5',
  de: 'Die Farben bleiben innerhalb eines halben Auflösungselements.',
  fr: 'Les couleurs restent dans un demi-élément de résolution.',
  es: 'Los colores no se separan más de medio elemento de resolución.' },
// text
{ of: 'a60d2ab8',
  de: 'Lange Belichtung (Seeing)',
  fr: 'Longue pose (seeing)',
  es: 'Exposición larga (seeing)' },
// text
{ of: '660d8f07',
  de: 'Lucky-Stapel, ohne Korrektor',
  fr: 'Empilement lucky, sans correcteur',
  es: 'Apilado lucky, sin corrector' },
// text
{ of: 'a70bcd3a',
  de: 'Lucky-Stapel mit Korrektor',
  fr: 'Empilement lucky avec correcteur',
  es: 'Apilado lucky con corrector' },
// rule
{ of: 'a2c66d22',
  de: r`\[N = \frac{2p}{\lambda} \approx 4\,p_{[\mu\text{m}]},\qquad t_\text{rot} = \frac{\lambda/D}{\omega_J\,\theta_J/2}\]
<p>Damit zwei Pixel auf das feinste Detail kommen, das das Teleskop durchlässt, muss das Öffnungsverhältnis in grünem Licht etwa das Vierfache der Pixelgröße in Mikrometern sein: f/11,6 bei 2,9-µm-Pixeln. Jupiter dreht sich in weniger als zehn Stunden einmal um sich selbst; Details nahe der Mitte seines 45″ großen Scheibchens wandern also um 0,24″ pro Minute. Ein 20-cm-Teleskop löst 0,57″ auf, das erlaubt etwa 2,4 Minuten pro Aufnahme.</p>`,
  fr: r`\[N = \frac{2p}{\lambda} \approx 4\,p_{[\mu\text{m}]},\qquad t_\text{rot} = \frac{\lambda/D}{\omega_J\,\theta_J/2}\]
<p>Le rapport d’ouverture qui place deux pixels sur le plus fin détail transmis par le télescope vaut, en lumière verte, environ quatre fois la taille des pixels en micromètres : f/11,6 pour des pixels de 2,9 µm. Jupiter tourne sur lui-même en moins de dix heures ; un détail proche du centre de son disque de 45″ se déplace donc de 0,24″ par minute. Un télescope de 20 cm résout 0,57″, ce qui permet environ 2,4 minutes par capture.</p>`,
  es: r`\[N = \frac{2p}{\lambda} \approx 4\,p_{[\mu\text{m}]},\qquad t_\text{rot} = \frac{\lambda/D}{\omega_J\,\theta_J/2}\]
<p>La relación focal que pone dos píxeles sobre el detalle más fino que deja pasar el telescopio es, en luz verde, unas cuatro veces el tamaño de píxel en micrómetros: f/11,6 para píxeles de 2,9 µm. Júpiter gira en menos de diez horas, así que un detalle cercano al centro de su disco de 45″ se mueve 0,24″ por minuto; un telescopio de 20 cm resuelve 0,57″, lo que permite unos 2,4 minutos por captura.</p>` },
// rule, limits
{ of: 'f40d3ec9',
  de: 'Die volle Abtastung an der Nyquist-Grenze setzt voraus, dass nur noch die Beugung die Schärfe des Stapels begrenzt; bei mäßigem Seeing tasten viele etwas gröber ab (etwa das Dreifache der Pixelgröße), um mehr Licht pro Pixel zu sammeln. Die Drehungsgrenze gilt für die Mitte des Scheibchens und schrumpft mit wachsender Öffnung; Derotations-Software verlängert die nutzbare Aufnahmezeit auf viele Minuten.',
  fr: 'L’échantillonnage complet de Nyquist suppose que l’empilement atteint la limite de diffraction ; par seeing médiocre, beaucoup échantillonnent un peu moins (environ trois fois la taille des pixels) pour recueillir plus de lumière par pixel. La limite due à la rotation vaut au centre du disque et diminue quand l’ouverture augmente ; un logiciel de dérotation porte la durée utile à de nombreuses minutes.',
  es: 'El muestreo completo de Nyquist supone que el apilado alcanza el límite de difracción; con un seeing mediocre, muchos muestrean algo menos (unas tres veces el tamaño de píxel) para recoger más luz por píxel. El límite por rotación vale en el centro del disco y se reduce al crecer la apertura; los programas de derrotación alargan las sesiones útiles hasta muchos minutos.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: 'c26840a4',
  de: r`<div class="theory-cols"><div>
<h3>Abtastung</h3>
<p>Ein Teleskop vom Durchmesser \(D\) überträgt keine Ortsfrequenz oberhalb von \(D/\lambda\) (Perioden pro Radiant); beim Öffnungsverhältnis \(N\) sind das auf dem Sensor \(1/(\lambda N)\) Perioden pro Millimeter. Um sie ohne Aliasing abzutasten, braucht man Pixel \(p \le \lambda N/2\), also \(N = 2p/\lambda\). Die Seite rechnet für eine Farbkamera mit \(\lambda = 0{,}5\) µm; der Abbildungsmaßstab am Himmel beträgt \(p/(DN)\) Radiant pro Pixel.</p>
<h3>Das Seeing einfrieren</h3>
<p>Der Fried-Parameter bei 550 nm folgt aus der Seeing-FWHM bei 500 nm als \(r_0 = 0{,}98\,\lambda/\text{FWHM}\), skaliert mit \(\lambda^{6/5}\). Eingefroren vorbeiziehende Turbulenz dekorreliert in \(\tau_0 = 0{,}314\,r_0/v\) (wie im Seeing-Labor); länger sollte das Einzelbild nicht dauern, wenn es die Luft einfrieren soll. Planetenkameras brauchen etwa 2 ms pro Bild, um genug Licht zu sammeln, und gewinnen jenseits von 20 ms wenig. Der Plan nimmt daher \(t = \min(20\ \text{ms}, \max(\tau_0, 2\ \text{ms}))\). Ist \(\tau_0\) kürzer als 2 ms (schneller Höhenwind, schlechtes Seeing), so lässt sich dieses Ziel nicht erreichen: Jedes Bild mittelt über \(t/\tau_0\) Kohärenzzeiten, weniger Bilder sind scharf, und der Stapel bleibt hinter der Auflösung des Teleskops zurück. Der Plan sagt das dann, samt dem Faktor, statt die Beugungsgrenze zu versprechen. Die Bildrate ist der kleinere Wert von \(1/t\) und dem Maximum der Kamera.</p>
<h3>Auswahl der glücklichen Bilder</h3>
<p>Frieds Schätzung für die Wahrscheinlichkeit einer kurzen Belichtung mit weniger als 1 rad² Wellenfrontfehler, \(5{,}6\,e^{-0{,}1557(D/r_0)^2}\), gilt für \(D/r_0 \gtrsim 3{,}5\); darunter sind die meisten Bilder gut, und etwa die Hälfte wird behalten.</p>
</div><div>
<h3>Drehung</h3>
<p>Jupiters Rotationsperiode im System II beträgt 9 h 55 min 40,6 s. Eine Struktur in der Mitte des Scheibchens vom Winkeldurchmesser \(\theta_J\) bewegt sich mit \(\omega_J\theta_J/2\); die Aufnahme endet, wenn sie sich um ein Auflösungselement \(\lambda/D\) bei 550 nm verschoben hat.</p>
<h3>Atmosphärische Dispersion</h3>
<p>Edléns Brechzahl der Normalluft (10 °C, Druck auf Meereshöhe) und die planparallele Refraktion \((n-1)\tan z\) ergeben die Aufspaltung von 400 bis 700 nm beim Abstand \(z = 90^\circ -\) Höhe vom Zenit, wie im ADC-Labor. Ein Korrektor wird empfohlen, wenn sie das halbe Auflösungselement übersteigt.</p>
<h3>Die berechneten Bilder</h3>
<p>Jupiter wird mit seiner Abplattung (0,065), Randverdunkelung und vereinfachten Wolkenbändern im Pixelmaßstab des Sensors gezeichnet. Die lange Belichtung ist mit der Seeing-FWHM verwischt, die glücklichen Stapel mit einer Gauß-Kurve, die an den Airy-Kern angepasst ist: das Beste, was ein perfekter Stapel erreicht. Ohne Korrektor sind der rote und der blaue Kanal um die Dispersion verschoben.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Échantillonnage</h3>
<p>Un télescope de diamètre \(D\) ne transmet aucune fréquence spatiale au-delà de \(D/\lambda\) (cycles par radian), soit, au rapport d’ouverture \(N\), \(1/(\lambda N)\) cycles par millimètre sur le capteur. Pour l’échantillonner sans repliement, il faut des pixels \(p \le \lambda N/2\), donc \(N = 2p/\lambda\). La page prend \(\lambda = 0{,}5\) µm pour une caméra couleur ; l’échelle de l’image est de \(p/(DN)\) radian par pixel.</p>
<h3>Figer le seeing</h3>
<p>Le paramètre de Fried à 550 nm se déduit de la FWHM du seeing à 500 nm par \(r_0 = 0{,}98\,\lambda/\text{FWHM}\), avec une variation en \(\lambda^{6/5}\). Une turbulence figée emportée par le vent se décorrèle en \(\tau_0 = 0{,}314\,r_0/v\) (comme dans le laboratoire du seeing) ; pour figer l’air, l’image ne doit pas durer plus longtemps. Les caméras planétaires ont besoin d’environ 2 ms par image pour recueillir assez de lumière et gagnent peu au-delà de 20 ms ; le plan prend donc \(t = \min(20\ \text{ms}, \max(\tau_0, 2\ \text{ms}))\). Quand \(\tau_0\) est inférieur à 2 ms (vents rapides en altitude, mauvais seeing), cet objectif est hors d’atteinte : chaque image moyenne \(t/\tau_0\) temps de cohérence, moins d’images sont nettes et l’empilement n’atteint pas la résolution du télescope. Le plan le dit alors, avec le facteur, au lieu de promettre la limite de diffraction. La cadence est la plus petite des deux valeurs \(1/t\) et maximum de la caméra.</p>
<h3>Sélection des images chanceuses</h3>
<p>L’estimation de Fried pour la probabilité d’une pose courte ayant moins de 1 rad² d’erreur de front d’onde, \(5{,}6\,e^{-0{,}1557(D/r_0)^2}\), est valable pour \(D/r_0 \gtrsim 3{,}5\) ; en dessous, la plupart des images sont bonnes et l’on en garde environ la moitié.</p>
</div><div>
<h3>Rotation</h3>
<p>La période de Jupiter dans le Système II est de 9 h 55 min 40,6 s. Un détail au centre du disque de diamètre angulaire \(\theta_J\) se déplace à \(\omega_J\theta_J/2\) ; la capture s’arrête quand il a bougé d’un élément de résolution \(\lambda/D\) à 550 nm.</p>
<h3>Dispersion atmosphérique</h3>
<p>L’indice de l’air standard d’Edlén (10 °C, pression au niveau de la mer) et la réfraction plan-parallèle \((n-1)\tan z\) donnent l’étalement de 400 à 700 nm à la distance au zénith \(z = 90^\circ -\) hauteur, comme dans le laboratoire de l’ADC. Un correcteur est recommandé quand il dépasse la moitié de l’élément de résolution.</p>
<h3>Les rendus</h3>
<p>Jupiter est dessiné avec son aplatissement polaire (0,065), son assombrissement centre-bord et des bandes simplifiées, à l’échelle des pixels du capteur. La pose longue est rendue floue par la FWHM du seeing ; les empilements chanceux, par une gaussienne ajustée au cœur d’Airy, le mieux que puisse faire un empilement parfait. Sans correcteur, les canaux rouge et bleu sont décalés par la dispersion.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Muestreo</h3>
<p>Un telescopio de diámetro \(D\) no deja pasar ninguna frecuencia espacial por encima de \(D/\lambda\) (ciclos por radián), que con relación focal \(N\) equivale a \(1/(\lambda N)\) ciclos por milímetro en el sensor. Para muestrearla sin aliasing se necesitan píxeles \(p \le \lambda N/2\), de modo que \(N = 2p/\lambda\). La página usa \(\lambda = 0{,}5\) µm para una cámara en color; la escala de imagen es de \(p/(DN)\) radianes por píxel.</p>
<h3>Congelar el seeing</h3>
<p>El parámetro de Fried a 550 nm se obtiene de la FWHM del seeing a 500 nm como \(r_0 = 0{,}98\,\lambda/\text{FWHM}\), escalado con \(\lambda^{6/5}\). La turbulencia congelada que arrastra el viento se decorrelaciona en \(\tau_0 = 0{,}314\,r_0/v\) (como en el laboratorio del seeing); para congelar el aire, el fotograma no debe durar más. Las cámaras planetarias necesitan unos 2 ms por fotograma para recoger luz suficiente y ganan poco más allá de 20 ms, así que el plan toma \(t = \min(20\ \text{ms}, \max(\tau_0, 2\ \text{ms}))\). Cuando \(\tau_0\) es menor que 2 ms (vientos rápidos en altura, mal seeing), este objetivo no se puede cumplir: cada fotograma promedia \(t/\tau_0\) tiempos de coherencia, hay menos fotogramas nítidos y el apilado no llega a la resolución del telescopio. El plan lo dice entonces, con el factor, en lugar de prometer el límite de difracción. La velocidad de fotogramas es el menor de los valores \(1/t\) y el máximo de la cámara.</p>
<h3>Selección afortunada</h3>
<p>La estimación de Fried de la probabilidad de una exposición corta con menos de 1 rad² de error del frente de onda, \(5{,}6\,e^{-0{,}1557(D/r_0)^2}\), vale para \(D/r_0 \gtrsim 3{,}5\); por debajo, la mayoría de los fotogramas son buenos y se conserva cerca de la mitad.</p>
</div><div>
<h3>Rotación</h3>
<p>El período de Júpiter en el Sistema II es de 9 h 55 min 40,6 s. Un detalle en el centro del disco, de diámetro angular \(\theta_J\), se mueve a \(\omega_J\theta_J/2\); la captura termina cuando se ha desplazado un elemento de resolución \(\lambda/D\) a 550 nm.</p>
<h3>Dispersión atmosférica</h3>
<p>El índice del aire estándar de Edlén (10 °C, presión al nivel del mar) y la refracción planoparalela \((n-1)\tan z\) dan la separación entre 400 y 700 nm para la distancia al cenit \(z = 90^\circ -\) altura, como en el laboratorio del ADC. Se recomienda un corrector cuando supera la mitad del elemento de resolución.</p>
<h3>Las imágenes calculadas</h3>
<p>Júpiter se dibuja con su achatamiento polar (0,065), el oscurecimiento del limbo y cinturones simplificados, a la escala de píxeles del sensor. La exposición larga se emborrona con la FWHM del seeing; los apilados afortunados, con una gaussiana ajustada al núcleo de Airy, lo mejor que puede lograr un apilado perfecto. Sin corrector, los canales rojo y azul aparecen desplazados por la dispersión.</p>
</div></div>` },
];
