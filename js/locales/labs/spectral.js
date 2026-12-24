// Spectral camera: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'af0ec0f6',
  de: r`<p>Weißes Licht ist eine Mischung aus allen Farben des Regenbogens, und ein Objektiv behandelt jede Farbe ein wenig anders: Blau wird vielleicht einen Bruchteil eines Millimeters vor Rot scharf oder landet etwas näher an der Bildmitte. Der Sensor der Kamera beurteilt die Farbe dann mit drei Filtern, die nicht ganz den drei Arten von Zapfen in deinem Auge entsprechen.</p>
<p>Dieses Labor verfolgt das Licht Farbband für Farbband: durch das Objektiv, auf die Pixel, durch die Filter. Heraus kommt ein Bild mit den Farbsäumen und Farbfehlern, die eine echte Kamera zeigen würde, neben dem, was dein Auge gesehen hätte.</p>`,
  fr: r`<p>La lumière blanche est un mélange de toutes les couleurs de l’arc-en-ciel, et un objectif traite chaque couleur un peu différemment : le bleu peut être net une fraction de millimètre avant le rouge, ou tomber un peu plus près du milieu de l’image. Le capteur juge ensuite la couleur avec trois filtres qui ne ressemblent pas tout à fait aux trois sortes de cônes de votre œil.</p>
<p>Ce laboratoire suit la lumière une bande de couleur à la fois : à travers l’objectif, jusqu’aux pixels, à travers les filtres. On obtient une image avec les franges et les erreurs de couleur que montrerait un véritable appareil, à côté de ce que votre œil aurait vu.</p>`,
  es: r`<p>La luz blanca es una mezcla de todos los colores del arcoíris, y un objetivo trata cada color de forma un poco distinta: el azul puede quedar nítido una fracción de milímetro antes que el rojo, o caer algo más cerca del centro de la imagen. Después, el sensor de la cámara juzga el color con tres filtros que no son del todo como los tres tipos de conos de tu ojo.</p>
<p>Este laboratorio sigue la luz banda de color a banda de color: a través del objetivo, hasta los píxeles, a través de los filtros. El resultado es una imagen con los bordes de color y los errores de color que mostraría una cámara real, junto a lo que habría visto tu ojo.</p>` },
// try 1
{ of: '20b9eb7e',
  de: r`Wähle die <strong>plankonvexe Einzellinse</strong> und sieh dir den Siemensstern an: violette und gelbe Farbsäume. Wechsle dann zum <strong>Doppel-Gauß</strong>.`,
  fr: r`Choisissez la <strong>lentille simple plan-convexe</strong> et regardez la mire de Siemens : des franges violettes et jaunes. Passez ensuite au <strong>Double Gauss</strong>.`,
  es: r`Elige la <strong>lente simple plano-convexa</strong> y mira la estrella de Siemens: bordes morados y amarillos. Luego cambia al <strong>Doble Gauss</strong>.` },
// try 2
{ of: '840b2dc2',
  de: r`Verschiebe den Ausschnitt mit dem Cooke-Triplet an den <strong>Bildrand</strong>: Die Farbsäume sitzen jetzt an jeder Kante nur noch auf einer Seite (Farbquerfehler).`,
  fr: r`Avec le triplet de Cooke, déplacez le recadrage vers le <strong>bord de l’image</strong> : les franges se trouvent maintenant d’un seul côté de chaque contour (chromatisme latéral).`,
  es: r`Con el triplete de Cooke, lleva el recorte al <strong>borde del encuadre</strong>: ahora los bordes de color están en un solo lado de cada contorno (cromatismo lateral).` },
// try 3
{ of: '18afede0',
  de: r`Beleuchte die Szene mit der <strong>Natriumdampflampe</strong> (HP1) und wähle <strong>Schmalbandfilter</strong>: Einige Farbfelder ändern in der Kamera ihre Farbe, für das Auge aber nicht.`,
  fr: r`Éclairez la scène avec la <strong>lampe au sodium</strong> (HP1) et choisissez <strong>Filtres à bande étroite</strong> : certaines plages changent de couleur pour l’appareil, mais pas pour l’œil.`,
  es: r`Ilumina la escena con la <strong>lámpara de sodio</strong> (HP1) y elige <strong>Filtros de banda estrecha</strong>: algunos parches cambian de color en la cámara, pero no para el ojo.` },
// rule
{ of: '693d8cc7',
  de: r`\[\Delta f \approx \frac{f}{V}\]
<p>Eine dünne Einzellinse bündelt blaues (486 nm) und rotes Licht (656 nm) in zwei Ebenen, die um \(f/V\) auseinanderliegen; \(V\) ist die Abbe-Zahl des Glases. Bei einer 50-mm-Linse aus N-BK7 (\(V = 64\)) sind das 0,78 mm. Bei f/4 ergibt das einen Unschärfefleck von etwa 0,78/4 = 0,2 mm, also 50 Pixel zu 4 µm.</p>`,
  fr: r`\[\Delta f \approx \frac{f}{V}\]
<p>Une lentille simple mince focalise le bleu (486 nm) et le rouge (656 nm) à une distance \(f/V\) l’un de l’autre, où \(V\) est le nombre d’Abbe du verre. Une lentille de 50 mm en N-BK7 (\(V = 64\)) les sépare de 0,78 mm. À f/4, cela donne une tache floue d’environ 0,78/4 = 0,2 mm, soit 50 pixels de 4 µm.</p>`,
  es: r`\[\Delta f \approx \frac{f}{V}\]
<p>Una lente simple delgada enfoca la luz azul (486 nm) y la roja (656 nm) a una distancia \(f/V\) la una de la otra, donde \(V\) es el número de Abbe del vidrio. Una lente de 50 mm de N-BK7 (\(V = 64\)) las separa 0,78 mm. A f/4 eso da una mancha borrosa de unos 0,78/4 = 0,2 mm, es decir, 50 píxeles de 4 µm.</p>` },
// rule, limits
{ of: '886c8855',
  de: r`Nur für eine dünne Einzellinse. Ein Achromat bringt zwei Wellenlängen zusammen und lässt das sekundäre Spektrum übrig, etwa \(f/2000\). Farbquerfehler, Gaußfehler (Sphärochromasie) und die Filter der Kamera erfordern die vollständige Rechnung.`,
  fr: r`Seulement pour une lentille simple mince. Un achromat fait coïncider deux longueurs d’onde et laisse le spectre secondaire, environ \(f/2000\) ; le chromatisme latéral, le sphérochromatisme et les filtres de l’appareil demandent le calcul complet.`,
  es: r`Solo para una lente simple delgada. Un acromático hace coincidir dos longitudes de onda y deja el espectro secundario, de alrededor de \(f/2000\); el cromatismo lateral, el esferocromatismo y los filtros de la cámara requieren el cálculo completo.` },
// theory, title
{ of: '29a497e6',
  de: 'Bildberechnung Wellenlänge für Wellenlänge',
  fr: 'Un rendu longueur d’onde par longueur d’onde',
  es: 'Imagen calculada longitud de onda a longitud de onda' },
// theory
{ of: '66db98c9',
  de: r`<div class="theory-cols"><div>
<h3>Die Szene</h3>
<p>Jedes Pixel des Ausschnitts von 192 × 128 Pixeln ist entweder ein Material oder eine Lichtquelle. Ein Material ist ein Reflexionsgrad (die 14 CIE-Testfarben, 10 weitere Farbfelder, Weiß, Schwarz und ein Grau mit 18 %), beleuchtet von der Lichtart. Die Lichtquellen haben eigene Spektren: eine Natriumlinie, ein Laser bei 650 nm, eine blaue LED und eine weiße LED mit Leuchtstoff, jede 40-mal so hell wie Weiß, damit sie überstrahlt. Die Spektren sind in Schritten von 5 nm von 380 bis 780 nm tabelliert und zu 16 Bändern von 25 nm summiert, \(L_b = \sum_{\lambda\in b} r(\lambda)E(\lambda)\,\Delta\lambda\).</p>
<h3>Das Objektiv, Band für Band</h3>
<p>Bei der Mittenwellenlänge jedes Bandes wird das Objektiv exakt durchgerechnet: die Wellenfront auf der Kugel der Austrittspupille aus 41 × 41 realen Strahlen, dann das Debye-Fraunhofer-Integral per FFT, wie bei der PSF des Raytracers. Der Sensor steht im besten Fokus für 540 nm beim Feldwinkel des Ausschnitts, also in der Ebene, in der die realen Strahlen den kleinsten RMS-Fleck haben (plus Fokusregler). Farblängsfehler und Gaußfehler erscheinen deshalb als Defokus und Aberration, die sich mit der Wellenlänge ändern. Die PSF wird über die Sensorpixel integriert und mit dem Bild des Bandes gefaltet. Der Ausschnitt ist etwa einen Millimeter breit, so klein, dass sich die PSF darin kaum ändert. Der Farbquerfehler ist der Auftreffpunkt des Hauptstrahls bei der jeweiligen Wellenlänge minus dem bei 540 nm; er wird als exakte Subpixel-Verschiebung im Fourierraum angewendet.</p>
</div><div>
<h3>Auge und Kamera</h3>
<p>Das Auge integriert die Bänder mit den Normspektralwertfunktionen CIE 1931 und passt sich dem Weiß der Lichtart an (Bradford), wie es ein Betrachter täte. Die Kamera integriert sie mit ihren drei spektralen Empfindlichkeiten. Diese werden über jedes Band gemittelt und dabei mit der Lichtart gewichtet, wodurch die Bandsummen für Reflexionsgrade, die innerhalb eines Bandes konstant sind, exakt werden. Der Weißabgleich skaliert die Kanäle so, dass ein perfektes Weiß neutral ist. Eine 3×3-Matrix macht aus dem rohen RGB XYZ-Werte; sie ist mit der Methode der kleinsten Quadrate an die 24 Farbfelder angepasst, wobei Weiß exakt festgehalten wird. Eine Kamera gibt nur dann alle Farben exakt wieder, wenn ihre Empfindlichkeiten Linearkombinationen der Normspektralwertfunktionen sind (Luther-Ives-Bedingung). Sonst unterscheiden sich manche Farben, die für das Auge gleich sind, für die Kamera, und der Fehler wächst unter Licht mit scharfen Linien, etwa von Leuchtstoff- oder Natriumdampflampen.</p>
<h3>Was weggelassen ist</h3>
<p>Das Spektrum innerhalb eines Bandes teilt sich eine PSF. Jedes Pixel nimmt alle drei Kanäle auf: Es gibt kein Bayer-Mosaik, kein Rauschen und kein Clipping vor der Matrix. Beide Bilder werden in sRGB gezeigt, mit Weiß bei 85 %; Farben außerhalb des Farbumfangs von sRGB werden abgeschnitten.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La scène</h3>
<p>Chaque pixel du recadrage de 192 × 128 est soit un matériau, soit une source de lumière. Un matériau est une réflectance (les 14 échantillons de couleur d’essai de la CIE, 10 plages de plus, du blanc, du noir et un gris à 18 %) éclairée par l’illuminant. Les sources ont leur propre spectre : une raie du sodium, un laser à 650 nm, une LED bleue et une LED blanche à luminophore, chacune 40 fois plus lumineuse que le blanc pour qu’elle déborde. Les spectres sont tabulés tous les 5 nm de 380 à 780 nm et sommés en 16 bandes de 25 nm, \(L_b = \sum_{\lambda\in b} r(\lambda)E(\lambda)\,\Delta\lambda\).</p>
<h3>L’objectif, bande par bande</h3>
<p>À la longueur d’onde centrale de chaque bande, l’objectif est tracé exactement : le front d’onde sur la sphère de la pupille de sortie à partir de 41 × 41 rayons réels, puis l’intégrale de Debye-Fraunhofer par FFT, comme pour la FEP du traceur de rayons. Le capteur se trouve au meilleur foyer à 540 nm pour l’angle de champ du recadrage, c’est-à-dire dans le plan où les rayons réels ont la plus petite tache RMS (plus le curseur de mise au point). Le chromatisme longitudinal et le sphérochromatisme apparaissent donc comme une défocalisation et une aberration qui changent avec la longueur d’onde. La FEP est intégrée sur les pixels du capteur et convoluée avec l’image de la bande. Le recadrage fait environ un millimètre de large, assez peu pour que la FEP n’y change presque pas. Le chromatisme latéral est le point d’arrivée du rayon principal à cette longueur d’onde moins celui à 540 nm, appliqué comme un décalage subpixel exact dans l’espace de Fourier.</p>
</div><div>
<h3>L’œil et l’appareil photo</h3>
<p>L’œil intègre les bandes avec les fonctions colorimétriques CIE 1931 et s’adapte au blanc de l’illuminant (Bradford), comme le ferait un observateur. L’appareil les intègre avec ses trois sensibilités spectrales, moyennées sur chaque bande avec l’illuminant pour poids, ce qui rend les sommes par bande exactes pour les réflectances constantes à l’intérieur d’une bande. La balance des blancs règle les canaux de sorte qu’un blanc parfait soit neutre, et une matrice 3 × 3, ajustée par moindres carrés sur les 24 plages en gardant le blanc exact, convertit le RVB brut en XYZ. Un appareil ne reproduit exactement toutes les couleurs que si ses sensibilités sont des combinaisons linéaires des fonctions colorimétriques (condition de Luther-Ives). Sinon, certaines couleurs identiques pour l’œil diffèrent pour l’appareil, et l’erreur augmente sous une lumière à raies marquées, comme celle des lampes fluorescentes ou au sodium.</p>
<h3>Ce qui est laissé de côté</h3>
<p>Tout le spectre à l’intérieur d’une bande partage une même FEP. Chaque pixel enregistre les trois canaux : il n’y a ni mosaïque de Bayer, ni bruit, ni écrêtage avant la matrice. Les deux images sont affichées en sRGB avec le blanc à 85 % ; les couleurs hors du gamut sRGB sont donc écrêtées.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La escena</h3>
<p>Cada píxel del recorte de 192 × 128 es un material o una fuente de luz. Un material es una reflectancia (las 14 muestras de color de ensayo de la CIE, 10 parches más, blanco, negro y un gris del 18 %) iluminada por el iluminante. Las fuentes tienen su propio espectro: una línea del sodio, un láser de 650 nm, un LED azul y un LED blanco de fósforo, cada una 40 veces más brillante que el blanco para que desborde. Los espectros están tabulados cada 5 nm de 380 a 780 nm y sumados en 16 bandas de 25 nm, \(L_b = \sum_{\lambda\in b} r(\lambda)E(\lambda)\,\Delta\lambda\).</p>
<h3>El objetivo, banda a banda</h3>
<p>En la longitud de onda central de cada banda, el objetivo se traza de forma exacta: el frente de onda sobre la esfera de la pupila de salida a partir de 41 × 41 rayos reales y luego la integral de Debye-Fraunhofer por FFT, como en la PSF del trazador de rayos. El sensor está en el mejor foco de 540 nm para el ángulo de campo del recorte, es decir, en el plano donde los rayos reales tienen la menor mancha RMS (más el control de enfoque). Por eso el cromatismo longitudinal y el esferocromatismo aparecen como un desenfoque y una aberración que cambian con la longitud de onda. La PSF se integra sobre los píxeles del sensor y se convoluciona con la imagen de la banda. El recorte mide alrededor de un milímetro de ancho, tan poco que la PSF apenas cambia en él. El cromatismo lateral es el punto de llegada del rayo principal a esa longitud de onda menos el de 540 nm, y se aplica como un desplazamiento subpíxel exacto en el espacio de Fourier.</p>
</div><div>
<h3>El ojo y la cámara</h3>
<p>El ojo integra las bandas con las funciones de igualación de color CIE 1931 y se adapta al blanco del iluminante (Bradford), como haría un observador. La cámara las integra con sus tres sensibilidades espectrales, promediadas en cada banda con el iluminante como peso, lo que hace exactas las sumas por bandas para las reflectancias que son constantes dentro de una banda. El balance de blancos escala los canales para que un blanco perfecto sea neutro, y una matriz de 3 × 3, ajustada por mínimos cuadrados a los 24 parches manteniendo exacto el blanco, convierte el RGB en bruto en XYZ. Una cámara solo reproduce con exactitud todos los colores si sus sensibilidades son combinaciones lineales de las funciones de igualación de color (la condición de Luther-Ives). De lo contrario, algunos colores que para el ojo son iguales difieren para la cámara, y el error crece con luz de líneas marcadas, como la de las lámparas fluorescentes o de sodio.</p>
<h3>Lo que se deja fuera</h3>
<p>El espectro dentro de una banda comparte una sola PSF. Cada píxel registra los tres canales: no hay mosaico de Bayer, ni ruido, ni recorte de valores antes de la matriz. Las dos imágenes se muestran en sRGB con el blanco al 85 %, así que los colores fuera de la gama de colores sRGB se recortan.</p>
</div></div>` },
];
