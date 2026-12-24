// Lucky imaging: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'be8fa6af',
  de: r`<p>Die Luft über einem Teleskop ist ständig in Bewegung und verwischt Sterne zu unscharfen Klecksen. Diese Bewegung ist aber zufällig, und hin und wieder ist die Luft über dem Teleskop für ein paar Tausendstelsekunden fast ruhig: Eine Momentaufnahme aus diesem Augenblick ist beinahe so scharf wie eine aus dem Weltraum.</p>
<p><strong>Lucky Imaging</strong> (etwa: Aufnahmen mit Glück) nimmt Tausende sehr kurzer Belichtungen auf, behält nur die schärfsten paar Prozent, richtet sie aneinander aus und addiert sie. Das gelingt bei Teleskopen, die ein paar Mal breiter sind als die ruhigen Luftpakete; bei größeren wird ein perfekter Moment zu selten.</p>`,
  fr: r`<p>L’air au-dessus d’un télescope ne cesse jamais de brasser, et il transforme les étoiles en taches floues. Mais ce brassage est aléatoire et, de temps en temps, pendant quelques millièmes de seconde, l’air au-dessus du télescope se trouve presque calme : une photo prise à cet instant est presque aussi nette qu’une photo prise depuis l’espace.</p>
<p>L’<strong>imagerie chanceuse</strong> (<em>lucky imaging</em>) enregistre des milliers de poses très courtes, ne garde que les quelques pour cent les plus nettes, les recale et les additionne. Elle convient aux télescopes quelques fois plus larges que les zones calmes de l’air ; pour les plus grands, l’instant parfait devient trop rare.</p>`,
  es: r`<p>El aire que hay sobre un telescopio nunca deja de agitarse y convierte las estrellas en manchas borrosas. Pero esa agitación es aleatoria y, de vez en cuando, durante unas milésimas de segundo, el aire sobre el telescopio está casi en calma: una foto tomada en ese momento es casi tan nítida como una tomada desde el espacio.</p>
<p>La <strong>imagen afortunada</strong> (<em>lucky imaging</em>) registra miles de exposiciones muy cortas, se queda solo con el pequeño porcentaje de las más nítidas, las alinea y las suma. Funciona con telescopios unas cuantas veces más anchos que las zonas de aire en calma; con los más grandes, un momento perfecto es demasiado raro.</p>` },
// try 1
{ of: '385c4579',
  de: r`Behalte <strong>10 %</strong> der Bilder und vergleiche das Lucky-Bild mit der Langzeitbelichtung.`,
  fr: r`Gardez <strong>10 %</strong> des images et comparez l’image chanceuse avec la pose longue.`,
  es: r`Conserva el <strong>10 %</strong> de los fotogramas y compara la imagen afortunada con la exposición larga.` },
// try 2
{ of: 'ddbcdfdc',
  de: r`Erhöhe <strong>D/r₀</strong> von 5 auf 10: Glückstreffer werden extrem selten.`,
  fr: r`Portez <strong>D/r₀</strong> de 5 à 10 : les images chanceuses deviennent extrêmement rares.`,
  es: r`Sube <strong>D/r₀</strong> de 5 a 10: los fotogramas afortunados se vuelven rarísimos.` },
// try 3
{ of: '9d4fb1a5',
  de: r`Ändere den <strong>behaltenen Anteil</strong> von 1 % auf 100 %: Behält man jedes Bild, wird aus Lucky Imaging einfaches Verschieben und Addieren.`,
  fr: r`Faites passer la <strong>fraction conservée</strong> de 1 % à 100 % : si l’on garde toutes les images, l’imagerie chanceuse se réduit à décaler et additionner.`,
  es: r`Cambia la <strong>fracción conservada</strong> del 1 % al 100 %: si te quedas con todos los fotogramas, la imagen afortunada se reduce a desplazar y sumar.` },
// rule
{ of: '025d5d29',
  de: r`\[P \approx 5{,}6\,e^{-0{,}1557\,(D/r_0)^2}\]
<p>Das ist Frieds Schätzung für die Wahrscheinlichkeit, dass eine kurze Belichtung weniger als 1 rad² Wellenfrontfehler hat und damit nahezu beugungsbegrenzt ist. Das Verhältnis aus Teleskopdurchmesser \(D\) und Fried-Parameter \(r_0\), der Größe der ruhigen Luftpakete, steht quadratisch im Exponenten: Bei \(D/r_0 = 5\) sind etwa 11 % der Bilder Glückstreffer, bei 7 nur noch 0,3 % und bei 10 eines von einer Million. Deshalb eignet sich Lucky Imaging für Teleskope von 1–2,5 m im sichtbaren Licht oder für größere im Infraroten, wo \(r_0\) größer ist.</p>`,
  fr: r`\[P \approx 5{,}6\,e^{-0{,}1557\,(D/r_0)^2}\]
<p>C’est l’estimation de Fried de la probabilité qu’une pose courte ait moins de 1 rad² d’erreur de front d’onde, ce qui la rend presque limitée par la diffraction. Le rapport du diamètre du télescope \(D\) au paramètre de Fried \(r_0\), la taille des zones calmes de l’air, figure au carré dans l’exposant : à \(D/r_0 = 5\), environ 11 % des images sont chanceuses, à 7 seulement 0,3 %, et à 10 une sur un million. C’est pourquoi l’imagerie chanceuse convient aux télescopes de 1 à 2,5 m en lumière visible, ou à de plus grands dans l’infrarouge, où \(r_0\) est plus grand.</p>`,
  es: r`\[P \approx 5{,}6\,e^{-0{,}1557\,(D/r_0)^2}\]
<p>Es la estimación de Fried de la probabilidad de que una exposición corta tenga menos de 1 rad² de error del frente de onda, lo que la hace casi limitada por difracción. El cociente entre el diámetro del telescopio \(D\) y el parámetro de Fried \(r_0\), el tamaño de las zonas de aire en calma, entra al cuadrado en el exponente: con \(D/r_0 = 5\) son afortunados cerca del 11 % de los fotogramas, con 7 solo el 0,3 % y con 10 uno de cada millón. Por eso la imagen afortunada es adecuada para telescopios de 1–2,5 m en luz visible, o para otros mayores en el infrarrojo, donde \(r_0\) es más grande.</p>` },
// rule, limits
{ of: 'e5663c2a',
  de: r`Frieds Formel ist eine asymptotische Näherung, gültig für \(D/r_0\) oberhalb von etwa 3,5 (darunter liefert sie irgendwann mehr als 100 %). Sie zählt nur die Wellenfrontvarianz. Außerdem schrumpft der scharfe Bereich auf ein kleines Stück Himmel um den Leitstern, und für die Aufnahme der Bilder braucht man schnelle Kameras mit sehr geringem Ausleserauschen.`,
  fr: r`La formule de Fried est un ajustement asymptotique, valable pour \(D/r_0\) au-dessus de 3,5 environ (en dessous, elle dépasse 100 %). Elle ne compte que la variance du front d’onde. De plus, la zone nette se réduit à un petit coin de ciel autour de l’étoile guide, et l’enregistrement des images demande des caméras rapides à très faible bruit de lecture.`,
  es: r`La fórmula de Fried es un ajuste asintótico, válido para \(D/r_0\) por encima de 3,5 aproximadamente (por debajo supera el 100 %). Solo cuenta la varianza del frente de onda. Además, la región nítida se reduce a una pequeña zona del cielo alrededor de la estrella guía, y para registrar los fotogramas hacen falta cámaras rápidas con muy poco ruido de lectura.` },
// theory, title
{ of: '2054c213',
  de: 'Kurze Belichtungen und Glück',
  fr: 'Poses courtes et chance',
  es: 'Exposiciones cortas y suerte' },
// theory
{ of: '3d96f80d',
  de: r`<div class="theory-cols"><div>
<h3>Warum kurze Belichtungen helfen</h3>
<p>Eine lange Belichtung mittelt über viele unabhängige Realisierungen der Turbulenz und verwischt einen Stern zum Seeing-Scheibchen der Breite \(\approx\lambda/r_0\). Eine Belichtung, die kürzer ist als die Kohärenzzeit \(\tau_0 = 0{,}314\,r_0/v\) (einige Millisekunden), friert eine einzige Realisierung ein. Ihr Bild ist ein Speckle-Muster, dessen Gesamtlage mit der Neigung der Wellenfront wandert. Zentriert man jedes Bild neu auf seinen hellsten Speckle („Shift-and-Add“, Verschieben und Addieren), so verschwindet dieses Wandern. Viel besser wird das Ergebnis, wenn man nur die Bilder behält, deren restliche Wellenfront fast eben ist.</p>
<h3>Die Wahrscheinlichkeit nach Fried</h3>
<p>Fried (1978) behandelte die restliche Wellenfront (ohne Tip-Tilt) als Summe zufälliger Moden. Die Wahrscheinlichkeit, dass ihre Varianz unter 1 rad² liegt und das Bild damit nahezu beugungsbegrenzt ist, schätzte er zu</p>
\[P \approx 5{,}6\,\exp\!\left[-0{,}1557\left(\frac{D}{r_0}\right)^2\right],\qquad D/r_0 \gtrsim 3{,}5.\]
<p>Bei großen Teleskopen bricht die Wahrscheinlichkeit ein: etwa 1 von 10 Bildern bei \(D/r_0 = 5\) und 1 von einer Million bei \(D/r_0 = 10\). Lucky Imaging eignet sich daher für Teleskope von 1–2,5 m im Roten und nahen Infrarot oder für größere hinter einer adaptiven Optik niedriger Ordnung. Die Simulation zählt die Glückstreffer in Kolmogorow-Phasenschirmen. Bei kleinem \(D/r_0\) liegt sie etwas unter Frieds asymptotischer Formel, folgt aber ihrem exponentiellen Verlauf; das prüft die Testsuite.</p>
</div><div>
<h3>Was die Seite berechnet</h3>
<p>Aus einem großen Von-Kármán-Phasenschirm (äußere Skala praktisch unendlich) schneidet eine 32 Pixel breite Pupille Ausschnitte. Ihre Lage verschiebt sich von Bild zu Bild mit dem Wind (eingefrorene Strömung). Für jedes Bild wird die Varianz ohne Tip-Tilt gemessen und die PSF der kurzen Belichtung per FFT berechnet. Ihr Maximum, normiert auf eine perfekte Pupille, ist das Strehl-Verhältnis des Bildes und dient als Auswahlkriterium. Die ausgewählten Bilder werden auf ihre Maxima zentriert und gemittelt. Das Rauschen der Photonen, das Ausleserauschen des Detektors und die Anisoplanasie realer Felder sind nicht modelliert; kommen sie hinzu, muss die Auswahl einen Referenzstern verwenden, der hell genug ist, um die Qualität jedes Bildes zu messen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Pourquoi les poses courtes aident</h3>
<p>Une pose longue moyenne de nombreuses réalisations indépendantes de la turbulence et étale une étoile en une tache de seeing de largeur \(\approx\lambda/r_0\). Une pose plus courte que le temps de cohérence \(\tau_0 = 0{,}314\,r_0/v\) (quelques millisecondes) fige une seule réalisation. Son image est une figure de speckles dont la position d’ensemble se déplace avec l’inclinaison du front d’onde. Recentrer chaque image sur son speckle le plus brillant (« shift-and-add », décaler et additionner) supprime ce déplacement. Ne garder que les images dont le front d’onde résiduel est presque plan fait bien mieux.</p>
<h3>La probabilité de Fried</h3>
<p>En traitant le front d’onde résiduel (tip-tilt retiré) comme une somme de modes aléatoires, Fried (1978) a estimé la probabilité que sa variance soit inférieure à 1 rad², ce qui donne une image presque limitée par la diffraction :</p>
\[P \approx 5{,}6\,\exp\!\left[-0{,}1557\left(\frac{D}{r_0}\right)^2\right],\qquad D/r_0 \gtrsim 3{,}5.\]
<p>Cette probabilité s’effondre pour les grands télescopes : environ 1 image sur 10 à \(D/r_0 = 5\), et 1 sur un million à \(D/r_0 = 10\). L’imagerie chanceuse convient donc aux télescopes de 1 à 2,5 m dans le rouge et le proche infrarouge, ou à de plus grands placés derrière une optique adaptative de bas ordre. La simulation compte les images chanceuses dans des écrans de phase de Kolmogorov. Elle passe un peu au-dessous de la formule asymptotique de Fried aux petits \(D/r_0\), mais suit sa pente exponentielle, ce que vérifie la suite de tests.</p>
</div><div>
<h3>Ce que calcule la page</h3>
<p>Une pupille de 32 pixels découpe un grand écran de phase de von Kármán (échelle externe pratiquement infinie) à des positions que le vent, en écoulement figé, décale d’une image à l’autre. Pour chaque image, on mesure la variance sans tip-tilt et on calcule par FFT la FEP en pose courte. Son maximum, normalisé à une pupille parfaite, est le rapport de Strehl de l’image et sert de critère de sélection. Les images retenues sont recentrées sur leur maximum, puis moyennées. Le bruit dû aux photons, le bruit de lecture du détecteur et l’anisoplanétisme des champs réels ne sont pas modélisés ; avec eux, la sélection doit s’appuyer sur une étoile de référence assez brillante pour mesurer la qualité de chaque image.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Por qué ayudan las exposiciones cortas</h3>
<p>Una exposición larga promedia muchas realizaciones independientes de la turbulencia y emborrona una estrella hasta el disco de seeing, de anchura \(\approx\lambda/r_0\). Una exposición más corta que el tiempo de coherencia \(\tau_0 = 0{,}314\,r_0/v\) (unos milisegundos) congela una sola realización. Su imagen es un patrón de speckles cuya posición global se desplaza con la inclinación del frente de onda. Recentrar cada fotograma en su speckle más brillante («shift-and-add», desplazar y sumar) elimina ese desplazamiento. Quedarse solo con los fotogramas cuyo frente de onda residual es casi plano da un resultado mucho mejor.</p>
<h3>La probabilidad de Fried</h3>
<p>Tratando el frente de onda residual (sin tip-tilt) como una suma de modos aleatorios, Fried (1978) estimó así la probabilidad de que su varianza sea menor que 1 rad², lo que da un fotograma casi limitado por difracción:</p>
\[P \approx 5{,}6\,\exp\!\left[-0{,}1557\left(\frac{D}{r_0}\right)^2\right],\qquad D/r_0 \gtrsim 3{,}5.\]
<p>La probabilidad se desploma en los telescopios grandes: cerca de 1 de cada 10 fotogramas con \(D/r_0 = 5\) y 1 de cada millón con \(D/r_0 = 10\). Por eso la imagen afortunada es adecuada para telescopios de 1–2,5 m en el rojo y el infrarrojo cercano, o para otros mayores detrás de una óptica adaptativa de orden bajo. La simulación cuenta los fotogramas afortunados en pantallas de fase de Kolmogórov. Queda ligeramente por debajo de la fórmula asintótica de Fried con \(D/r_0\) pequeño, pero sigue su pendiente exponencial, cosa que comprueba la batería de pruebas.</p>
</div><div>
<h3>Qué calcula la página</h3>
<p>Una pupila de 32 píxeles recorta una gran pantalla de fase de von Kármán (con escala externa prácticamente infinita) en posiciones que el viento, como flujo congelado, desplaza de un fotograma a otro. En cada fotograma se mide la varianza sin tip-tilt y se calcula por FFT la PSF de exposición corta. Su máximo, normalizado a una pupila perfecta, es la razón de Strehl del fotograma y sirve de criterio de selección. Los fotogramas elegidos se recentran en sus máximos y se promedian. No se modelan el ruido debido a los fotones, el ruido de lectura del detector ni el anisoplanatismo de los campos reales; con ellos, la selección debe usar una estrella de referencia lo bastante brillante para medir la calidad de cada fotograma.</p>
</div></div>` },
];
