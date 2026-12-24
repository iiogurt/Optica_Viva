// Narrowband filters on fast optics: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '2a16fae9',
  de: r`<p>Schmalbandfilter lassen nur das Licht eines einzigen leuchtenden Gases durch, etwa das tiefe Rot von Wasserstoff, und sperren fast alles andere, auch die Lichtverschmutzung. Sie arbeiten mit Interferenz in Dutzenden dünner Schichten. Welche Farbe sie durchlassen, hängt vom Winkel ab, unter dem das Licht sie durchquert: Je schräger das Licht, desto blauer die Farbe, die durchkommt.</p>
<p>Ein lichtstarkes Objektiv schickt das Licht in einem weiten Kegel durch den Filter. Für dessen schräge Strahlen ist der Durchlassbereich zum Blauen hin verschoben. Bei einem sehr schmalen Filter kann die Wasserstofflinie dann über den Rand rutschen, und der Filter, der sie durchlassen soll, beginnt sie zu sperren.</p>`,
  fr: r`<p>Les filtres à bande étroite ne laissent passer que la lumière d’un seul gaz lumineux, comme le rouge profond de l’hydrogène, et bloquent presque tout le reste, y compris la pollution lumineuse. Ils fonctionnent par interférence dans des dizaines de couches minces, et la couleur qu’ils laissent passer dépend de l’angle sous lequel la lumière les traverse : plus la lumière est inclinée, plus la couleur transmise est bleue.</p>
<p>Un objectif lumineux envoie la lumière à travers le filtre en un large cône. Pour ses rayons inclinés, la bande passante est décalée vers le bleu et, avec un filtre très étroit, la raie de l’hydrogène peut glisser hors du bord : le filtre censé la laisser passer se met à la bloquer.</p>`,
  es: r`<p>Los filtros de banda estrecha dejan pasar solo la luz de un único gas brillante, como el rojo intenso del hidrógeno, y bloquean casi todo lo demás, incluida la contaminación lumínica. Funcionan por interferencia en decenas de capas finas, y el color que dejan pasar depende del ángulo con el que la luz las atraviesa: cuanto más inclinada llega la luz, más azul es el color que pasa.</p>
<p>Un objetivo luminoso envía la luz a través del filtro en un cono ancho. Para sus rayos inclinados, la banda de paso está desplazada hacia el azul y, con un filtro muy estrecho, la línea del hidrógeno puede salirse por el borde: el filtro que debería dejarla pasar empieza a bloquearla.</p>` },
// try 1
{ of: 'b02c1d13',
  de: r`Ändere bei einem 3-nm-Hα-Filter das Öffnungsverhältnis der Optik von f/8 auf <strong>f/2</strong>: Sieh zu, wie die Linientransmission sinkt.`,
  fr: r`Avec un filtre Hα de 3 nm, faites passer l’optique de f/8 à <strong>f/2</strong> : regardez chuter la transmission de la raie.`,
  es: r`Con un filtro Hα de 3 nm, cambia la óptica de f/8 a <strong>f/2</strong>: mira cómo cae la transmisión de la línea.` },
// try 2
{ of: '0347c647',
  de: r`Schalte bei f/2 den <strong>vorverschobenen</strong> Filter ein: Ein leicht zum Roten verschobener Durchlassbereich holt den größten Teil zurück.`,
  fr: r`À f/2, activez le filtre <strong>décalé à l’avance</strong> : une bande passante légèrement déplacée vers le rouge récupère l’essentiel de la perte.`,
  es: r`A f/2, activa el filtro <strong>predesplazado</strong>: una banda de paso ligeramente corrida hacia el rojo recupera la mayor parte.` },
// try 3
{ of: '92dc95be',
  de: r`Erhöhe den <strong>Feldwinkel</strong>: Licht abseits der Achse durchquert den Filter schräger, also verlieren die Ecken mehr.`,
  fr: r`Augmentez l’<strong>angle de champ</strong> : la lumière hors de l’axe traverse le filtre plus en biais, donc les coins perdent davantage.`,
  es: r`Aumenta el <strong>ángulo de campo</strong>: la luz fuera del eje atraviesa el filtro más inclinada, así que las esquinas pierden más.` },
// rule
{ of: 'f885a346',
  de: r`\[\Delta\lambda \approx -\frac{\lambda_0\,\theta^2}{2\,n^{*2}},\qquad \theta_\text{max} = \arctan\frac{1}{2N}\]
<p>Bei kleinen Winkeln wandert der Durchlassbereich proportional zum Quadrat des Winkels ins Blaue. Bei f/2 durchqueren die Randstrahlen den Filter unter 14°. Mit einem effektiven Brechungsindex von 2,05 verschiebt sich der Durchlassbereich eines Hα-Filters für sie um 4,6 nm, mehr als die Breite eines 3-nm-Filters; bei f/8 sind es nur 0,3 nm. Halbiert man die Blendenzahl, so vervierfacht sich die Verschiebung.</p>`,
  fr: r`\[\Delta\lambda \approx -\frac{\lambda_0\,\theta^2}{2\,n^{*2}},\qquad \theta_\text{max} = \arctan\frac{1}{2N}\]
<p>Aux petits angles, la bande passante se déplace vers le bleu proportionnellement au carré de l’angle. À f/2, les rayons marginaux traversent le filtre à 14° ; avec un indice effectif de 2,05, la bande passante d’un filtre Hα se décale pour eux de 4,6 nm, plus que la largeur d’un filtre de 3 nm, alors qu’à f/8 le décalage n’est que de 0,3 nm. Diviser le rapport d’ouverture par deux quadruple le décalage.</p>`,
  es: r`\[\Delta\lambda \approx -\frac{\lambda_0\,\theta^2}{2\,n^{*2}},\qquad \theta_\text{max} = \arctan\frac{1}{2N}\]
<p>Para ángulos pequeños, la banda de paso se desplaza hacia el azul en proporción al cuadrado del ángulo. A f/2 los rayos marginales atraviesan el filtro a 14°; con un índice efectivo de 2,05, la banda de paso de un filtro Hα se desplaza para ellos 4,6 nm, más que la anchura de un filtro de 3 nm, mientras que a f/8 el desplazamiento es de solo 0,3 nm. Reducir la relación focal a la mitad cuadruplica el desplazamiento.</p>` },
// rule, limits
{ of: '6014c13c',
  de: 'Die Form für kleine Winkel stimmt bis etwa 20° auf wenige Prozent. Der effektive Brechungsindex hängt vom Aufbau der Beschichtung und ein wenig von der Polarisation ab; für reale Filter gibt ihn deshalb der Hersteller an. Auch die Temperatur verschiebt den Durchlassbereich, um ungefähr 0,002–0,03 nm pro °C.',
  fr: 'La forme aux petits angles est exacte à quelques pour cent près jusqu’à environ 20°. L’indice effectif dépend de la conception du revêtement et légèrement de la polarisation : pour les filtres réels, c’est donc le fabricant qui donne les spécifications. La température décale aussi la bande passante, d’environ 0,002 à 0,03 nm par °C.',
  es: 'La forma para ángulos pequeños es correcta con un error de unos pocos puntos porcentuales hasta unos 20°. El índice efectivo depende del diseño del recubrimiento y ligeramente de la polarización, así que los filtros reales los especifica el fabricante. La temperatura también desplaza la banda de paso, unos 0,002–0,03 nm por °C.' },
// theory, title
{ of: '126bc4b7',
  de: 'Dünnschichtfilter in konvergentem Licht',
  fr: 'Les filtres à couches minces en lumière convergente',
  es: 'Filtros de capas finas en luz convergente' },
// theory
{ of: 'ef16409f',
  de: r`<div class="theory-cols"><div>
<h3>Die Verschiebung mit dem Winkel</h3>
<p>Ein mehrschichtiger Interferenzfilter lässt die Wellenlänge durch, bei der seine Resonatorschichten eine ganze Zahl halber Wellen dick sind. Beim Einfallswinkel \(\theta\) in Luft verkürzt sich der optische Weg durch jede Schicht um den Faktor \(\cos\theta_\text{layer}\). Mittelt man über den Schichtstapel, so erhält man \(\lambda(\theta) = \lambda_0\sqrt{1 - (\sin\theta/n^*)^2}\) mit einem effektiven Brechungsindex \(n^*\), der zwischen dem niedrigen und dem hohen Index der Beschichtung liegt (typisch 1,5–2,2).</p>
<h3>Der Kegel</h3>
<p>In einem f/\(N\)-Bündel füllen die Strahlen einen Kegel mit dem halben Öffnungswinkel \(\arctan(1/2N)\) um den Hauptstrahl, der seinerseits um den Feldwinkel gegen die Achse geneigt ist. Für die wirksame Transmission mittelt die Seite den Durchlassbereich über eine gleichmäßig beleuchtete kreisförmige Pupille (Ringe gleicher Fläche). Der Durchlassbereich ist als Super-Gauß-Kurve 6. Ordnung mit steilen Flanken modelliert.</p>
</div><div>
<h3>Vorverschobene Filter</h3>
<p>Bei Filtern für lichtstarke Optik legt man den Durchlassbereich für paralleles Licht etwas zum Roten neben die Linie, damit er im Lichtkegel, durch die Verschiebung, wieder auf ihr zentriert ist. Die Seite sucht die Verschiebung, bei der die Transmission der Linie für das eingestellte Öffnungsverhältnis und den eingestellten Feldwinkel am größten ist.</p>
<h3>Folgen</h3>
<p>Schmale Filter (3 nm oder weniger) brauchen lichtschwache Bündel oder eine vorverschobene Auslegung. Bei großen Bildfeldern verlieren die Ecken wegen des Hauptstrahlwinkels mehr; telezentrische Optik vermeidet das. Setzt man den Filter dorthin, wo das Bündel kollimiert ist, wie in vielen Spektrografen und Sonnenteleskopen, so verschwindet das Problem.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le décalage avec l’angle</h3>
<p>Un filtre interférentiel multicouche laisse passer la longueur d’onde pour laquelle ses couches de cavité ont une épaisseur d’un nombre entier de demi-ondes. Sous une incidence \(\theta\) dans l’air, le chemin optique à travers chaque couche est raccourci d’un facteur \(\cos\theta_\text{layer}\) ; en moyennant sur l’empilement, on obtient \(\lambda(\theta) = \lambda_0\sqrt{1 - (\sin\theta/n^*)^2}\), avec un indice effectif \(n^*\) compris entre l’indice bas et l’indice haut du revêtement (typiquement 1,5 à 2,2).</p>
<h3>Le cône</h3>
<p>Dans un faisceau f/\(N\), les rayons remplissent un cône de demi-angle \(\arctan(1/2N)\) autour du rayon principal, lui-même incliné sur l’axe de l’angle de champ. La page moyenne la bande passante sur une pupille circulaire uniformément éclairée (anneaux d’égale surface) pour obtenir la transmission effective ; la bande passante est modélisée par une super-gaussienne d’ordre 6 à flancs raides.</p>
</div><div>
<h3>Filtres décalés à l’avance</h3>
<p>Les filtres pour optiques rapides sont fabriqués avec une bande passante en lumière parallèle légèrement du côté rouge de la raie, afin que, décalée par le cône, elle soit de nouveau centrée sur elle. La page cherche le décalage qui maximise la transmission de la raie pour le rapport d’ouverture et l’angle de champ choisis.</p>
<h3>Conséquences</h3>
<p>Les filtres étroits (3 nm ou moins) demandent des faisceaux peu ouverts ou une conception décalée à l’avance ; dans les grands champs, les coins perdent davantage à cause de l’angle du rayon principal, ce qu’évitent les optiques télécentriques. Placer le filtre là où le faisceau est collimaté, comme dans beaucoup de spectrographes et de télescopes solaires, supprime le problème.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El desplazamiento con el ángulo</h3>
<p>Un filtro interferencial multicapa deja pasar la longitud de onda para la que sus capas de cavidad tienen un espesor de un número entero de medias ondas. Con un ángulo de incidencia \(\theta\) en el aire, el camino óptico a través de cada capa se acorta en un factor \(\cos\theta_\text{layer}\), y al promediar sobre el conjunto de capas se obtiene \(\lambda(\theta) = \lambda_0\sqrt{1 - (\sin\theta/n^*)^2}\), con un índice efectivo \(n^*\) entre el índice bajo y el alto del recubrimiento (normalmente 1,5–2,2).</p>
<h3>El cono</h3>
<p>En un haz f/\(N\) los rayos llenan un cono de semiángulo \(\arctan(1/2N)\) alrededor del rayo principal, que a su vez está inclinado respecto al eje según el ángulo de campo. Para obtener la transmisión efectiva, la página promedia la banda de paso sobre una pupila circular iluminada uniformemente (anillos de igual área); la banda de paso se modela como una supergaussiana de orden 6 con flancos abruptos.</p>
</div><div>
<h3>Filtros predesplazados</h3>
<p>Los filtros para óptica luminosa se fabrican con la banda de paso en luz colimada un poco hacia el rojo de la línea, para que, desplazada por el cono, vuelva a quedar centrada en ella. La página busca el desplazamiento que maximiza la transmisión de la línea para la relación focal y el ángulo de campo actuales.</p>
<h3>Consecuencias</h3>
<p>Los filtros estrechos (3 nm o menos) necesitan haces poco abiertos o diseños predesplazados; en campos amplios las esquinas pierden más a causa del ángulo del rayo principal, algo que la óptica telecéntrica evita. Colocar el filtro donde el haz está colimado, como en muchos espectrógrafos y telescopios solares, elimina el problema.</p>
</div></div>` },
];
