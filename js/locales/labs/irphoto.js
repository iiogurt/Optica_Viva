// Infrared & ultraviolet photography: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'ac81bd76',
  de: r`<p>Der Sensor einer Kamera sieht mehr als wir: vom tiefen Violett bis ins Infrarot, über 1000 nm hinaus. Normalerweise sperrt ein Filter in der Kamera die unsichtbaren Anteile. Nimm ihn heraus und setze vor das Objektiv einen Filter, der nur Infrarot durchlässt, und die Welt verändert sich: Blätter und Gras leuchten weiß, ein blauer Himmel wird fast schwarz, und Wasser sieht aus wie Tinte.</p>
<p>Blätter sind grün, weil sie rotes und blaues Licht nutzen; vom Infrarot, das sie nicht nutzen können, werfen sie dagegen etwa die Hälfte zurück. Im Ultraviolett zeigen Blüten Muster, die Bienen sehen und wir nie.</p>`,
  fr: r`<p>Le capteur d’un appareil photo voit plus que nous : du violet profond jusqu’à l’infrarouge, au-delà de 1000 nm. Normalement, un filtre dans l’appareil bloque les parties invisibles. Retirez-le, placez devant l’objectif un filtre qui ne laisse passer que l’infrarouge, et le monde change : les feuilles et l’herbe brillent en blanc, un ciel bleu devient presque noir et l’eau ressemble à de l’encre.</p>
<p>Les feuilles sont vertes parce qu’elles utilisent la lumière rouge et la bleue, mais elles réfléchissent environ la moitié de l’infrarouge, qu’elles ne peuvent pas utiliser. Dans l’ultraviolet, les fleurs montrent des motifs que les abeilles voient et que nous ne voyons jamais.</p>`,
  es: r`<p>El sensor de una cámara ve más que nosotros: desde el violeta profundo hasta el infrarrojo, más allá de 1000 nm. Normalmente un filtro dentro de la cámara bloquea las partes invisibles. Quítalo, pon delante del objetivo un filtro que solo deje pasar el infrarrojo, y el mundo cambia: las hojas y la hierba brillan en blanco, un cielo azul se vuelve casi negro y el agua parece tinta.</p>
<p>Las hojas son verdes porque aprovechan la luz roja y la azul, pero reflejan alrededor de la mitad del infrarrojo, que no pueden aprovechar. En ultravioleta, las flores muestran dibujos que las abejas ven y nosotros nunca.</p>` },
// try 1
{ of: 'bb1f8f5f',
  de: r`Wähle den <strong>720-nm-Infrarotfilter</strong>: Was wird weiß, und was wird dunkel?`,
  fr: r`Choisissez le <strong>Filtre infrarouge 720 nm</strong> : qu’est-ce qui devient blanc, et qu’est-ce qui devient sombre ?`,
  es: r`Elige el <strong>Filtro infrarrojo de 720 nm</strong>: ¿qué cosas se vuelven blancas y cuáles oscuras?` },
// try 2
{ of: '40006db2',
  de: r`Wechsle zu <strong>Ultraviolett</strong> und sieh dir die Blüte an: Warum wird ihre Mitte dunkel?`,
  fr: r`Passez à l’<strong>ultraviolet</strong> et regardez la fleur : pourquoi son centre devient-il sombre ?`,
  es: r`Cambia a <strong>ultravioleta</strong> y mira la flor: ¿por qué se oscurece su centro?` },
// try 3
{ of: '663c5b38',
  de: r`Lass den Fokus mit dem Infrarotfilter bei f/2 auf <strong>Die sichtbare Marke</strong>: Das Bild wird weich. Wie weit muss sich das Objektiv bewegen?`,
  fr: r`Avec le filtre infrarouge à f/2, laissez la mise au point sur <strong>Le repère visible</strong> : l’image devient molle. De combien l’objectif doit-il se déplacer ?`,
  es: r`Con el filtro infrarrojo a f/2, deja el enfoque en <strong>La marca visible</strong>: la imagen se ablanda. ¿Cuánto tiene que moverse el objetivo?` },
// rule
{ of: '52ff52ac',
  de: r`\[\frac{\text{Blatt}}{\text{Himmel}}\Big|_{\lambda > 720} \gg \frac{\text{Blatt}}{\text{Himmel}}\Big|_\text{sichtbar}\]
<p>Ein Blatt reflektiert etwa 5 % des roten, aber etwa 50 % des nahinfraroten Lichts, also zehnmal so viel; das Licht des blauen Himmels fällt wie \(\lambda^{-4}\) ab und ist bei 850 nm deshalb fast sechsmal schwächer als bei 550 nm. Im Infrarot überstrahlt das Laub den Himmel daher um ein Vielfaches, umgekehrt wie auf einem normalen Foto. Ein für sichtbares Licht korrigiertes Objektiv bündelt 850 nm etwas weiter hinten (etwa 0,15 mm bei einem 50-mm-Achromaten), was bei großer Blendenöffnung ins Gewicht fällt: Daher die rote Infrarotmarke auf alten Objektiven.</p>`,
  fr: r`\[\frac{\text{feuille}}{\text{ciel}}\Big|_{\lambda > 720} \gg \frac{\text{feuille}}{\text{ciel}}\Big|_\text{visible}\]
<p>Une feuille réfléchit environ 5 % de la lumière rouge, mais environ 50 % du proche infrarouge, dix fois plus ; la lumière du ciel bleu décroît comme \(\lambda^{-4}\), si bien qu’à 850 nm elle est presque six fois plus faible qu’à 550 nm. Dans l’infrarouge, le feuillage est donc bien plus lumineux que le ciel, à l’inverse d’une photo normale. Un objectif corrigé pour la lumière visible focalise 850 nm un peu plus en arrière (environ 0,15 mm pour un achromat de 50 mm), ce qui compte aux grandes ouvertures : d’où le repère infrarouge rouge des anciens objectifs.</p>`,
  es: r`\[\frac{\text{hoja}}{\text{cielo}}\Big|_{\lambda > 720} \gg \frac{\text{hoja}}{\text{cielo}}\Big|_\text{visible}\]
<p>Una hoja refleja alrededor del 5 % de la luz roja, pero alrededor del 50 % de la infrarroja cercana, diez veces más; la luz del cielo azul cae como \(\lambda^{-4}\), así que a 850 nm es casi seis veces más débil que a 550 nm. Por eso, en infrarrojo el follaje brilla muchísimo más que el cielo, al revés que en una fotografía normal. Un objetivo corregido para la luz visible enfoca los 850 nm un poco más atrás (unos 0,15 mm en un acromático de 50 mm), lo que importa con aperturas grandes: de ahí la marca infrarroja de color rojo de los objetivos antiguos.</p>` },
// rule, limits
{ of: '3c16c863',
  de: 'Die Spektren hier sind repräsentative glatte Kurven, keine Messungen: Echte Blätter, Himmel, Sensoren und Farbfilter variieren, und die Infrarotfarben einer umgebauten Kamera hängen stark von ihren Farbfiltern und von der Bearbeitung ab. Die Fokusverschiebung gilt für einen dünnen Achromaten; echte Objektive weichen davon ab, und Apochromate sowie viele moderne Objektive verhalten sich besser oder schlechter.',
  fr: 'Les spectres utilisés ici sont des courbes lisses représentatives, pas des mesures : les feuilles, ciels, capteurs et filtres colorés réels varient, et les couleurs infrarouges d’un appareil converti dépendent beaucoup de ses filtres colorés et du traitement. Le décalage de mise au point vaut pour un achromat mince ; les vrais objectifs s’en écartent, et les apochromats comme beaucoup d’objectifs modernes se comportent mieux ou moins bien.',
  es: 'Los espectros de esta página son curvas suaves representativas, no mediciones: las hojas, los cielos, los sensores y los filtros de color reales varían, y los colores infrarrojos que da una cámara convertida dependen mucho de sus filtros de color y del procesado. El desplazamiento del foco corresponde a un acromático delgado; los objetivos reales difieren, y los apocromáticos y muchos objetivos modernos se comportan mejor o peor.' },
// theory, title
{ of: '2f8dcf4e',
  de: 'Jenseits des Sichtbaren sehen',
  fr: 'Voir au-delà du visible',
  es: 'Ver más allá de lo visible' },
// theory
{ of: '3d8be5ca',
  de: r`<div class="theory-cols"><div>
<h3>Warum Blätter im Infrarot leuchten</h3>
<p>Chlorophyll absorbiert stark im Blauen und im Roten; übrig bleibt das grüne Maximum. Jenseits von etwa 700 nm ist es durchsichtig, und die vielen Grenzflächen zwischen Luft und Zellwand im Blattinneren (im Schwammgewebe) streuen das Licht wieder hinaus: Der Reflexionsgrad springt an der „roten Kante“ von etwa 5 % auf etwa 50 %. R. W. Wood hat das 1910 fotografiert, und darauf beruhen die Vegetationsindizes der Satellitenbilder (der NDVI nutzt genau diesen Kontrast).</p>
<h3>Warum der Himmel dunkel wird</h3>
<p>Der blaue Himmel ist an Molekülen gestreutes Sonnenlicht, \(\propto\lambda^{-4}\) (siehe das Labor zu den Himmelsfarben). Bei 850 nm ist er \((850/550)^4 \approx 5{,}7\)-mal schwächer als bei 550 nm. Wolken dagegen streuen alle Wellenlängen gleich und bleiben hell: Infrarotfotos zeigen dunkle Himmel mit strahlenden Wolken. Wasser absorbiert das nahe Infrarot innerhalb von Zentimetern und sieht schwarz aus.</p>
</div><div>
<h3>Die Kamera</h3>
<p>Das Signal jedes Kanals ist \(S_c = \int E\rho T Q \bar c\,d\lambda\): Lichtart, Reflexionsgrad, Filter, Quanteneffizienz des Siliziums und Transmission des Farbfilters. Die Farbstoffe des Bayer-Filters werden jenseits von etwa 800 nm durchsichtig. Hinter einem 850-nm-Filter sehen deshalb alle drei Kanäle dasselbe Licht, und das Bild ist schwarz-weiß. Bei 720 nm sieht der rote Kanal noch mehr, was die Falschfarben ergibt, die Infrarotfotografen dann vertauschen und auf das Laub abgleichen.</p>
<h3>Fokus</h3>
<p>Ein dünner Achromat mit den Brechkräften \(\varphi_1 = \varphi V_1/(V_1 - V_2)\), \(\varphi_2 = -\varphi V_2/(V_1 - V_2)\) bringt die F- und die C-Linie in einen gemeinsamen Fokus. Andere Wellenlängen verfehlen ihn (sekundäres Spektrum), und sowohl das nahe Infrarot als auch das Ultraviolett liegen dahinter. Die Unschärfe beim Fokussieren auf die sichtbare Marke ist der Fokusfehler geteilt durch die Blendenzahl.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Pourquoi les feuilles brillent dans l’infrarouge</h3>
<p>La chlorophylle absorbe fortement dans le bleu et le rouge, ce qui laisse le pic vert. Au-delà d’environ 700 nm, elle est transparente, et les nombreuses interfaces entre l’air et les parois cellulaires à l’intérieur de la feuille (le parenchyme lacuneux) renvoient la lumière vers l’extérieur par diffusion : la réflectance saute d’environ 5 % à environ 50 % au passage du « bord rouge ». R. W. Wood l’a photographié en 1910, et c’est la base des indices de végétation de l’imagerie satellitaire (le NDVI utilise exactement ce contraste).</p>
<h3>Pourquoi le ciel s’assombrit</h3>
<p>Le ciel bleu est de la lumière solaire diffusée par les molécules, \(\propto\lambda^{-4}\) (voir le laboratoire sur les couleurs du ciel). À 850 nm, il est \((850/550)^4 \approx 5{,}7\) fois plus faible qu’à 550 nm, tandis que les nuages, qui diffusent toutes les longueurs d’onde de la même façon, restent clairs : les photos infrarouges montrent des ciels sombres aux nuages éclatants. L’eau absorbe le proche infrarouge en quelques centimètres et paraît noire.</p>
</div><div>
<h3>L’appareil photo</h3>
<p>Le signal de chaque canal est \(S_c = \int E\rho T Q \bar c\,d\lambda\) : illuminant, réflectance, filtre, efficacité quantique du silicium et transmission du filtre coloré. Les colorants de la matrice de Bayer deviennent transparents au-delà d’environ 800 nm ; derrière un filtre à 850 nm, les trois canaux voient donc la même lumière et l’image est en noir et blanc. À 720 nm, le canal rouge en voit encore davantage, ce qui donne les fausses couleurs que les photographes infrarouges échangent ensuite et équilibrent sur le feuillage.</p>
<h3>La mise au point</h3>
<p>Un achromat mince de puissances \(\varphi_1 = \varphi V_1/(V_1 - V_2)\), \(\varphi_2 = -\varphi V_2/(V_1 - V_2)\) amène les raies F et C à un même foyer ; les autres longueurs d’onde le manquent (le spectre secondaire), et le proche infrarouge comme l’ultraviolet tombent derrière. Le flou obtenu en faisant le point sur le repère visible est l’erreur de mise au point divisée par le nombre d’ouverture.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Por qué las hojas brillan en infrarrojo</h3>
<p>La clorofila absorbe con fuerza en el azul y en el rojo, y deja el pico verde. Más allá de unos 700 nm es transparente, y las numerosas superficies entre el aire y las paredes celulares del interior de la hoja (el mesófilo esponjoso) dispersan la luz de vuelta hacia fuera: la reflectancia salta de alrededor del 5 % a alrededor del 50 % en el «borde rojo». R. W. Wood lo fotografió en 1910, y es la base de los índices de vegetación de las imágenes de satélite (el NDVI usa exactamente este contraste).</p>
<h3>Por qué se oscurece el cielo</h3>
<p>El cielo azul es luz solar dispersada por moléculas, \(\propto\lambda^{-4}\) (véase el laboratorio sobre los colores del cielo). A 850 nm es \((850/550)^4 \approx 5{,}7\) veces más débil que a 550 nm, mientras que las nubes, que dispersan por igual todas las longitudes de onda, siguen brillantes: las fotografías infrarrojas muestran cielos oscuros con nubes resplandecientes. El agua absorbe el infrarrojo cercano en unos centímetros y se ve negra.</p>
</div><div>
<h3>La cámara</h3>
<p>La señal de cada canal es \(S_c = \int E\rho T Q \bar c\,d\lambda\): iluminante, reflectancia, filtro, eficiencia cuántica del silicio y transmisión del filtro de color. Los colorantes del filtro de Bayer se vuelven transparentes más allá de unos 800 nm, así que detrás de un filtro de 850 nm los tres canales ven la misma luz y la imagen es en blanco y negro; a 720 nm el canal rojo todavía ve más, lo que da los falsos colores que los fotógrafos de infrarrojo intercambian y equilibran después sobre el follaje.</p>
<h3>El enfoque</h3>
<p>Un acromático delgado de potencias \(\varphi_1 = \varphi V_1/(V_1 - V_2)\), \(\varphi_2 = -\varphi V_2/(V_1 - V_2)\) lleva las líneas F y C a un mismo foco; las demás longitudes de onda no coinciden con él (el espectro secundario), y tanto el infrarrojo cercano como el ultravioleta quedan detrás. El desenfoque al enfocar en la marca visible es el error de foco dividido por el número f.</p>
</div></div>` },
];
