// Depth of field: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '3f981ad3',
  de: r`<p>Ein Objektiv kann nur eine einzige Entfernung vollkommen scharf abbilden. Alles, was näher oder weiter weg liegt, wird statt zu einem Punkt zu einem kleinen, unscharfen Fleck. Solange diese Flecke klein bleiben, hält das Auge sie für scharf. Deshalb gibt es um die eingestellte Entfernung herum einen Bereich, der scharf aussieht: die <strong>Schärfentiefe</strong>.</p>
<p>Drei Dinge bestimmen, wie weit sie reicht. Eine <strong>kleinere Blendenöffnung</strong> (eine größere Blendenzahl wie f/11) macht den Lichtkegel schmaler und den Bereich tiefer; darum hilft es auch, die Augen zusammenzukneifen. <strong>Weiter weg zu fokussieren</strong> vertieft ihn schnell. Eine <strong>längere Brennweite</strong> bei gleichem Abstand macht ihn flacher.</p>`,
  fr: r`<p>Un objectif ne peut rendre parfaitement nette qu’une seule distance. Tout ce qui est plus près ou plus loin donne une petite tache floue au lieu d’un point. Tant que ces taches restent petites, l’œil les voit nettes : il y a donc, autour de la distance de mise au point, une zone qui paraît nette, la <strong>profondeur de champ</strong>.</p>
<p>Trois choses fixent son étendue. Une <strong>ouverture plus petite</strong> (un nombre d’ouverture plus grand, comme f/11) rétrécit le cône de lumière et agrandit la zone ; c’est pour cela que plisser les yeux aide à voir. <strong>Faire la mise au point plus loin</strong> l’agrandit vite. Une <strong>focale plus longue</strong>, à la même distance, la réduit.</p>`,
  es: r`<p>Un objetivo solo puede enfocar a la perfección una única distancia. Todo lo que está más cerca o más lejos da una pequeña mancha borrosa en lugar de un punto. Mientras esas manchas sean pequeñas, el ojo las ve nítidas, así que alrededor de la distancia de enfoque hay una zona que parece nítida: la <strong>profundidad de campo</strong>.</p>
<p>Tres cosas fijan su extensión. Una <strong>apertura más pequeña</strong> (un número f mayor, como f/11) estrecha el cono de luz y amplía la zona; por eso entrecerrar los ojos ayuda a ver. <strong>Enfocar más lejos</strong> la amplía deprisa. Una <strong>focal más larga</strong>, a la misma distancia, la reduce.</p>` },
// try 1
{ of: '2104c2b5',
  de: r`Stelle die Blende auf <strong>f/1,8</strong> und den Fokus auf <strong>2 m</strong>: Nur eine dünne Schicht ist scharf. Rate, was <strong>f/11</strong> bewirkt, und probiere es dann aus.`,
  fr: r`Réglez l’ouverture sur <strong>f/1,8</strong> et la mise au point à <strong>2 m</strong> : seule une mince tranche est nette. Devinez ce que fera <strong>f/11</strong>, puis essayez.`,
  es: r`Pon la apertura en <strong>f/1,8</strong> y enfoca a <strong>2 m</strong>: solo una capa fina queda nítida. Adivina qué hará <strong>f/11</strong> y luego pruébalo.` },
// try 2
{ of: '04a5ca58',
  de: r`Bleibe bei f/1,8 und verschiebe den Fokus von 2 m auf <strong>10 m</strong>. Der scharfe Bereich wächst auf etwa das 25-Fache, nicht auf das 5-Fache. Die Faustregel weiter unten sagt, warum.`,
  fr: r`Restez à f/1,8 et déplacez la mise au point de 2 m à <strong>10 m</strong>. La zone nette devient environ 25 fois plus profonde, et non 5 fois. La règle empirique ci-dessous dit pourquoi.`,
  es: r`Sigue en f/1,8 y lleva el enfoque de 2 m a <strong>10 m</strong>. La zona nítida se hace unas 25 veces más profunda, no 5. La regla práctica de más abajo dice por qué.` },
// try 3
{ of: '2781a7d2',
  de: r`Blende auf <strong>f/32</strong> ab und schalte <strong>Beugung einbeziehen</strong> um: Ab einem gewissen Punkt macht eine kleinere Blende alles ein wenig weich.`,
  fr: r`Fermez jusqu’à <strong>f/32</strong> et basculez <strong>Inclure la diffraction</strong> : au-delà d’un certain point, une ouverture plus petite rend tout légèrement mou.`,
  es: r`Cierra hasta <strong>f/32</strong> y activa o desactiva <strong>Incluir la difracción</strong>: a partir de cierto punto, una apertura más pequeña lo ablanda todo un poco.` },
// rule
{ of: 'cd320f7e',
  de: r`\[\mathrm{DoF} \approx \frac{2\,N c\, s^2}{f^2}\]
<p>Die Schärfentiefe (DoF, <em>depth of field</em>) wächst mit der Blendenzahl \(N\) und mit dem <em>Quadrat</em> der Fokusdistanz \(s\) und schrumpft mit dem Quadrat der Brennweite \(f\). \(c\) ist der größte Unschärfefleck, der noch scharf aussieht, beim Vollformatsensor etwa 0,03 mm. Beispiel: Ein 85-mm-Objektiv bei f/1,8, auf 2 m fokussiert, ergibt \(2 \times 1{,}8 \times 0{,}03 \times 2000^2 / 85^2 \approx 60\) mm; nur 6 cm sind also scharf. Fokussiere auf 4 m, und der Bereich ist viermal so tief.</p>
<p>Eine zweite Regel: Fokussiere auf die <strong>hyperfokale Distanz</strong> \(H \approx f^2/(Nc)\), und alles von \(H/2\) bis unendlich sieht scharf aus. Für ein 24-mm-Objektiv bei f/8 sind das 2,4 m; alles jenseits von 1,2 m ist also scharf.</p>`,
  fr: r`\[\mathrm{DoF} \approx \frac{2\,N c\, s^2}{f^2}\]
<p>La profondeur de champ (DoF, <em>depth of field</em>) croît avec le nombre d’ouverture \(N\) et avec le <em>carré</em> de la distance de mise au point \(s\), et diminue avec le carré de la focale \(f\). \(c\) est la plus grande tache floue qui paraît encore nette, environ 0,03 mm sur un capteur plein format. Exemple : un objectif de 85 mm à f/1,8, mis au point à 2 m, donne \(2 \times 1{,}8 \times 0{,}03 \times 2000^2 / 85^2 \approx 60\) mm ; seuls 6 cm sont donc nets. À 4 m, la zone est quatre fois plus profonde.</p>
<p>Une seconde règle : faites la mise au point à la <strong>distance hyperfocale</strong> \(H \approx f^2/(Nc)\), et tout paraît net de \(H/2\) à l’infini. Pour un 24 mm à f/8, elle vaut 2,4 m : tout ce qui est au-delà de 1,2 m est net.</p>`,
  es: r`\[\mathrm{DoF} \approx \frac{2\,N c\, s^2}{f^2}\]
<p>La profundidad de campo (DoF, <em>depth of field</em>) crece con el número f \(N\) y con el <em>cuadrado</em> de la distancia de enfoque \(s\), y disminuye con el cuadrado de la distancia focal \(f\). \(c\) es la mayor mancha borrosa que todavía parece nítida, unos 0,03 mm en un sensor de formato completo. Ejemplo: un objetivo de 85 mm a f/1,8 enfocado a 2 m da \(2 \times 1{,}8 \times 0{,}03 \times 2000^2 / 85^2 \approx 60\) mm, así que solo 6 cm quedan nítidos. Enfoca a 4 m y la zona es cuatro veces más profunda.</p>
<p>Una segunda regla: enfoca a la <strong>distancia hiperfocal</strong> \(H \approx f^2/(Nc)\) y todo, desde \(H/2\) hasta el infinito, parece nítido. Para un 24 mm a f/8 son 2,4 m, así que todo lo que está más allá de 1,2 m queda nítido.</p>` },
// rule, limits
{ of: 'e5dd6e8f',
  de: r`Sie setzt voraus, dass das Motiv viel weiter entfernt ist als die Brennweite und viel näher als die hyperfokale Distanz. Nahe \(H\) rückt die Ferngrenze ins Unendliche, und bei Nahaufnahmen bestimmt der Abbildungsmaßstab das Ergebnis. Das vollständige Modell unten erfasst beides, und die Live-Rechnung benutzt es.`,
  fr: r`Elle suppose que le sujet est bien plus loin que la focale et bien plus près que la distance hyperfocale. Près de \(H\), la limite lointaine part à l’infini, et en gros plan c’est le terme de grandissement qui l’emporte. Le modèle complet ci-dessous traite les deux cas, et le calcul en direct l’utilise.`,
  es: r`Supone que el motivo está mucho más lejos que la distancia focal y mucho más cerca que la distancia hiperfocal. Cerca de \(H\) el límite lejano se va al infinito, y en fotografía de cerca domina el término del aumento. El modelo completo de más abajo resuelve ambos casos, y el cálculo en directo lo utiliza.` },
// theory, title
{ of: 'bf9eb39c',
  de: 'Herleitung',
  fr: 'Démonstration',
  es: 'Deducción' },
// theory
{ of: 'ebe03374',
  de: r`
<div class="theory-cols"><div>
<h3>Das Zerstreuungsscheibchen aus der Linsengleichung</h3>
<p>Eine dünne Linse der Brennweite \(f\) bildet ein Objekt in der Entfernung \(d\) bei \(v_d = fd/(d-f)\) ab. Steht der Sensor bei \(v_s = fs/(s-f)\) (Fokus auf \(s\)), so wird der Lichtkegel aus einer Öffnung mit dem Durchmesser \(A = f/N\) in der falschen Ebene geschnitten. Nach dem Strahlensatz hat sein Querschnitt den Durchmesser</p>
\[c(d) = A\,\frac{|v_d - v_s|}{v_d} = \frac{f}{N}\cdot\frac{f\,|d-s|}{d\,(s-f)}.\]
<p>Das ist exakt im Modell der dünnen Linse, in dem die Eintrittspupille in der Hauptebene liegt. Zwei Grenzfälle sollte man sich merken:</p>
\[c(\infty) = \frac{f^2}{N(s-f)},\qquad \frac{dc}{dd}\Big|_{d\to s} = \frac{f^2}{N s(s-f)}.\]
<h3>Grenzen der Schärfentiefe</h3>
<p>Setzt man \(c(d) = c\) und löst auf beiden Seiten des Fokus nach \(d\) auf, so ergibt sich:</p>
\[D_{N,F} = \frac{s f^2}{f^2 \pm Nc\,(s-f)},\qquad H = \frac{f^2}{Nc} + f.\]
<p>Fokussiert man auf die <strong>hyperfokale Distanz</strong> \(H\), so liegt die Ferngrenze im Unendlichen und die Nahgrenze bei \(\approx H/2\). Für \(s \ll H\) ist die Schärfentiefe annähernd symmetrisch und \(\mathrm{DoF}\approx 2Ncs^2/f^2\). Sie wächst quadratisch mit dem Abstand, linear mit \(N\) und umgekehrt quadratisch mit der Brennweite.</p>
<h3>Der Zerstreuungskreis ist ein Maß für das Betrachten</h3>
<p>\(c\) ist keine Eigenschaft des Objektivs. Es ist die größte Unschärfe, die ein Betrachter nicht von einem Punkt unterscheiden kann, bei gegebener Bildgröße und gegebenem Betrachtungsabstand. Das klassische \(d/1500\) geht von einem Abzug von 8×10″ (20 × 25 cm) aus, den ein Auge mit Visus 1,0 aus etwa 25 cm betrachtet und dabei rund 1′ (eine Bogenminute) auflöst, umgerechnet mit dem Vergrößerungsfaktor. Wer ein Bild mit 45 MP auf Pixelebene prüft, braucht ungefähr \(d/4000\).</p>
</div><div>
<h3>Warum das Foto richtig aussieht</h3>
<p>Das gerenderte Bild ist ein Vorwärtsmodell der Kamera. Jedes Pixel des Bodens wird auf die Bodenebene zurückprojiziert, in die Tiefe \(Z = f h_c / y'\), wobei \(y'\) vom Horizont aus gemessen wird. Der Horizont liegt im oberen Drittel, weil der Sensor verschoben ist wie bei einem Shift-Objektiv. Die Bodentextur ist ein Produkt aus Kosinusfunktionen mit der Periode \(P\); ihre örtliche Frequenz im Bild ist</p>
\[\nu_x = \frac{f}{ZP},\qquad \nu_y = \frac{f h_c}{Z^2 P}.\]
<p>Der Kontrast des Musters wird mit der exakten optischen Übertragungsfunktion eines gleichmäßigen Defokus-Scheibchens vom Durchmesser \(c(Z)\) multipliziert und, wenn sie eingeschaltet ist, auch mit der Beugungs-MTF:</p>
\[\mathrm{MTF}_\text{Defokus}(\nu) = \frac{2J_1(\pi c\nu)}{\pi c\nu}.\]
<p>Diese Funktion wird <em>negativ</em>. Das ist die sogenannte Scheinauflösung: eine Kontrastumkehr in stark defokussierten Streifen. Am Boden ist sie als Reihen von „Phantom“-Kacheln in Gegenphase zu sehen. Die aufrechten Tafeln und die ferne Landschaft werden mit einem exakten, kantengeglätteten Kern gefaltet, einer gleichmäßig hellen Scheibe (Pillbox). Ihre Unschärfe ist also eine echte Bokeh-Scheibe und keine Gauß-Kurve.</p>
<h3>Die Beugung setzt eine Untergrenze</h3>
<p>Das Airy-Muster hat bis zur ersten Nullstelle den Durchmesser \(2{,}44\lambda N_w\), mit der wirksamen Blendenzahl \(N_w = N(1+m)\). Bei f/16 sind das 21 µm, fast so viel wie der Zerstreuungskreis beim Vollformat. Weiteres Abblenden steigert die wahrgenommene Schärfe dann nicht mehr. Beide Unschärfen quadratisch zu addieren, wie es die gestrichelte Kurve tut, ist eine übliche Näherung. Streng genommen multipliziert man die MTFs (siehe <a href="#/mtf">MTF</a>).</p>
<div class="callout">Äquivalenz: Behalte den Bildausschnitt bei und wechsle das Format, indem du \(f\) durch den Cropfaktor \(k\) teilst. Dann skaliert \(c\) mit \(1/k\), und die Schärfentiefe bleibt nur gleich, wenn auch \(N\) durch \(k\) geteilt wird. Darum bildet ein Smartphone bei f/1,8 ab wie eine Vollformatkamera bei etwa f/12 (siehe <a href="#/sensor">Sensorgröße</a>).</div>
</div></div>`,
  fr: r`
<div class="theory-cols"><div>
<h3>La tache de flou, d’après l’équation des lentilles minces</h3>
<p>Une lentille mince de focale \(f\) forme l’image d’un objet situé à la distance \(d\) en \(v_d = fd/(d-f)\). Si le capteur est en \(v_s = fs/(s-f)\) (mise au point à \(s\)), le cône issu d’une ouverture de diamètre \(A = f/N\) est coupé dans le mauvais plan. D’après les triangles semblables, sa section a pour diamètre</p>
\[c(d) = A\,\frac{|v_d - v_s|}{v_d} = \frac{f}{N}\cdot\frac{f\,|d-s|}{d\,(s-f)}.\]
<p>C’est exact dans le modèle de la lentille mince, où la pupille d’entrée se trouve dans le plan principal. Deux limites sont à retenir :</p>
\[c(\infty) = \frac{f^2}{N(s-f)},\qquad \frac{dc}{dd}\Big|_{d\to s} = \frac{f^2}{N s(s-f)}.\]
<h3>Limites de la profondeur de champ</h3>
<p>On pose \(c(d) = c\) et on résout en \(d\) de part et d’autre de la mise au point :</p>
\[D_{N,F} = \frac{s f^2}{f^2 \pm Nc\,(s-f)},\qquad H = \frac{f^2}{Nc} + f.\]
<p>La mise au point à la <strong>distance hyperfocale</strong> \(H\) place la limite lointaine à l’infini et la limite proche à \(\approx H/2\). Pour \(s \ll H\), la profondeur de champ est à peu près symétrique et \(\mathrm{DoF}\approx 2Ncs^2/f^2\). Elle varie comme le carré de la distance, proportionnellement à \(N\) et comme l’inverse du carré de la focale.</p>
<h3>Le cercle de confusion est une norme d’observation</h3>
<p>\(c\) n’est pas une propriété de l’objectif. C’est le plus grand flou qu’un observateur ne distingue pas d’un point, pour une taille de tirage et une distance d’observation données. Le classique \(d/1500\) suppose un tirage de 8×10″ (20 × 25 cm) vu à environ 25 cm par un œil d’acuité 10/10, qui résout à peu près 1′ d’arc, ramené au capteur par le facteur d’agrandissement. Examiner au pixel près une image de 45 MP demande plutôt \(d/4000\).</p>
</div><div>
<h3>Pourquoi la photo paraît juste</h3>
<p>Le rendu est un modèle direct de l’appareil photo. Chaque pixel du sol est rétroprojeté sur le plan du sol, à la profondeur \(Z = f h_c / y'\), où \(y'\) est mesuré depuis l’horizon. L’horizon se trouve dans le tiers supérieur parce que le capteur est décalé, comme avec un objectif à décentrement. La texture du sol est un produit de cosinus de période \(P\), dont la fréquence locale dans l’image est</p>
\[\nu_x = \frac{f}{ZP},\qquad \nu_y = \frac{f h_c}{Z^2 P}.\]
<p>Le contraste du motif est multiplié par la fonction de transfert optique exacte d’un disque de défocalisation uniforme de diamètre \(c(Z)\), et par la FTM de diffraction lorsqu’elle est activée :</p>
\[\mathrm{FTM}_\text{défocalisation}(\nu) = \frac{2J_1(\pi c\nu)}{\pi c\nu}.\]
<p>Cette fonction devient <em>négative</em> : c’est la fausse résolution, une inversion du contraste dans les rayures très défocalisées. On la voit au sol sous la forme de rangées de carreaux « fantômes » en opposition de phase. Les panneaux verticaux et le décor lointain sont convolués avec un noyau exact et anticrénelé, un disque uniforme (« pillbox ») ; leur flou est donc un vrai disque de bokeh, et non une gaussienne.</p>
<h3>La diffraction fixe un plancher</h3>
<p>Le premier zéro de la figure d’Airy a pour diamètre \(2{,}44\lambda N_w\), avec le nombre d’ouverture effectif \(N_w = N(1+m)\). À f/16, cela fait 21 µm, presque le cercle de confusion du plein format. Fermer davantage n’augmente donc plus la netteté perçue. Additionner les deux flous en quadrature, comme le fait la courbe en tirets, est une approximation courante. La méthode rigoureuse consiste à multiplier les FTM (voir <a href="#/mtf">FTM</a>).</p>
<div class="callout">Équivalence : gardez le cadrage et changez de format, en divisant \(f\) par le facteur de recadrage \(k\). Alors \(c\) varie comme \(1/k\), et la profondeur de champ ne reste la même que si \(N\) est lui aussi divisé par \(k\). C’est pourquoi un téléphone à f/1,8 donne le même rendu qu’un plein format à environ f/12 (voir <a href="#/sensor">Taille du capteur</a>).</div>
</div></div>`,
  es: r`
<div class="theory-cols"><div>
<h3>El disco de desenfoque según la ecuación de la lente delgada</h3>
<p>Una lente delgada de distancia focal \(f\) forma la imagen de un objeto situado a la distancia \(d\) en \(v_d = fd/(d-f)\). Con el sensor en \(v_s = fs/(s-f)\) (enfocado a \(s\)), el cono que sale de una apertura de diámetro \(A = f/N\) se corta en el plano equivocado. Por semejanza de triángulos, su sección tiene el diámetro</p>
\[c(d) = A\,\frac{|v_d - v_s|}{v_d} = \frac{f}{N}\cdot\frac{f\,|d-s|}{d\,(s-f)}.\]
<p>Es exacto en el modelo de lente delgada, en el que la pupila de entrada está en el plano principal. Conviene recordar dos límites:</p>
\[c(\infty) = \frac{f^2}{N(s-f)},\qquad \frac{dc}{dd}\Big|_{d\to s} = \frac{f^2}{N s(s-f)}.\]
<h3>Límites de la profundidad de campo</h3>
<p>Se iguala \(c(d) = c\) y se despeja \(d\) a cada lado del enfoque:</p>
\[D_{N,F} = \frac{s f^2}{f^2 \pm Nc\,(s-f)},\qquad H = \frac{f^2}{Nc} + f.\]
<p>Enfocar a la <strong>distancia hiperfocal</strong> \(H\) lleva el límite lejano al infinito y el cercano a \(\approx H/2\). Para \(s \ll H\) la profundidad de campo es más o menos simétrica y \(\mathrm{DoF}\approx 2Ncs^2/f^2\). Crece con el cuadrado de la distancia, es proporcional a \(N\) e inversamente proporcional al cuadrado de la distancia focal.</p>
<h3>El círculo de confusión es una norma de observación</h3>
<p>\(c\) no es una propiedad del objetivo. Es el mayor desenfoque que un observador no distingue de un punto, para un tamaño de copia y una distancia de observación dados. El clásico \(d/1500\) supone una copia de 8×10″ (20 × 25 cm) vista a unos 25 cm por un ojo de agudeza visual 1,0, que resuelve alrededor de 1′ de arco, y se escala con el factor de ampliación. Inspeccionar píxel a píxel una imagen de 45 MP pide más bien \(d/4000\).</p>
</div><div>
<h3>Por qué la fotografía parece correcta</h3>
<p>El render es un modelo directo de la cámara. Cada píxel del suelo se retroproyecta al plano del suelo, a la profundidad \(Z = f h_c / y'\), donde \(y'\) se mide desde el horizonte. El horizonte queda en el tercio superior porque el sensor está desplazado, como con un objetivo descentrable. La textura del suelo es un producto de cosenos de período \(P\), cuya frecuencia local en la imagen es</p>
\[\nu_x = \frac{f}{ZP},\qquad \nu_y = \frac{f h_c}{Z^2 P}.\]
<p>El contraste del patrón se multiplica por la función de transferencia óptica exacta de un disco de desenfoque uniforme de diámetro \(c(Z)\), y por la MTF de difracción cuando está activada:</p>
\[\mathrm{MTF}_\text{desenfoque}(\nu) = \frac{2J_1(\pi c\nu)}{\pi c\nu}.\]
<p>Esta función se hace <em>negativa</em>. Es la resolución espuria: una inversión del contraste en las franjas muy desenfocadas. Se ve en el suelo como filas de baldosas «fantasma» en contrafase. Las tarjetas verticales y el paisaje lejano se convolucionan con un núcleo exacto y suavizado, un disco uniforme («pillbox»), de modo que su desenfoque es un verdadero disco de bokeh y no una gaussiana.</p>
<h3>La difracción pone un mínimo</h3>
<p>El primer cero del patrón de Airy tiene el diámetro \(2{,}44\lambda N_w\), con el número f efectivo \(N_w = N(1+m)\). A f/16 son 21 µm, casi el círculo de confusión del formato completo. Por eso, cerrar más deja de aumentar la nitidez percibida. Sumar los dos desenfoques en cuadratura, como hace la curva discontinua, es una aproximación habitual. El método riguroso es multiplicar las MTF (véase <a href="#/mtf">MTF</a>).</p>
<div class="callout">Equivalencia: mantén el encuadre y cambia de formato, dividiendo \(f\) por el factor de recorte \(k\). Entonces \(c\) varía como \(1/k\), y la profundidad de campo solo es la misma si \(N\) también se divide por \(k\). Por eso un móvil a f/1,8 da el mismo aspecto que una cámara de formato completo a f/12 aproximadamente (véase <a href="#/sensor">Tamaño del sensor</a>).</div>
</div></div>` },
// check, question
{ of: 'ed384e79',
  de: 'Du änderst die Blende von f/2 auf f/8, ohne dich zu bewegen. Was geschieht mit dem Bereich, der scharf aussieht?',
  fr: 'Vous passez de f/2 à f/8 sans bouger. Que devient la zone qui paraît nette ?',
  es: 'Cambias la apertura de f/2 a f/8 sin moverte. ¿Qué le pasa a la zona que parece nítida?' },
// check, option 1
{ of: '1b2b0ab4',
  de: 'Er wird flacher, weil 8 die größere Zahl ist',
  fr: 'Elle se réduit, car 8 est un nombre plus grand',
  es: 'Se reduce, porque 8 es un número mayor' },
// check, option 2
{ of: '095bf232',
  de: 'Er wird tiefer',
  fr: 'Elle s’agrandit',
  es: 'Se amplía' },
// check, option 3
{ of: '682d8caf',
  de: 'Er bleibt gleich; nur die Helligkeit ändert sich',
  fr: 'Elle ne change pas ; seule la luminosité change',
  es: 'No cambia; solo cambia el brillo' },
// check, why
{ of: '0aa98086',
  de: 'f/8 ist eine kleinere Öffnung als f/2 (die Blendenzahl teilt die Brennweite). Ein schmalerer Lichtkegel macht abseits des Fokus kleinere Unschärfeflecke, also wächst der scharfe Bereich, hier auf etwa das Vierfache.',
  fr: 'f/8 est une ouverture plus petite que f/2 (le nombre d’ouverture divise la focale). Un cône de lumière plus étroit donne de plus petites taches floues hors de la mise au point : la zone nette s’agrandit, ici d’environ quatre fois.',
  es: 'f/8 es una apertura más pequeña que f/2 (el número f divide la distancia focal). Un cono de luz más estrecho da manchas borrosas más pequeñas fuera del enfoque, así que la zona nítida crece, aquí unas cuatro veces.' },
// tour depth-of-field, step 1
{ of: '9db665d6',
  de: 'Ein Porträt mit Kopf und Schultern: ein 85-mm-Objektiv bei f/1,8, 2,2 m entfernt, an einer Vollformatkamera. Der Bereich, der scharf aussieht, ist nur etwa sieben Zentimeter tief.',
  fr: 'Un portrait tête et épaules : un 85 mm à f/1,8, à 2,2 m, sur un appareil plein format. La zone qui paraît nette ne fait qu’environ sept centimètres de profondeur.',
  es: 'Un retrato de cabeza y hombros: un objetivo de 85 mm a f/1,8, a 2,2 m, en una cámara de formato completo. La zona que parece nítida tiene solo unos siete centímetros de profundidad.' },
// tour depth-of-field, step 2
{ of: '07142686',
  de: 'Blende auf f/5,6 ab, etwas mehr als drei Stufen. Die Schärfentiefe wächst proportional zur Blendenzahl, auf etwa 21 cm.',
  fr: 'Fermez à f/5,6, un peu plus de trois crans. La profondeur de champ croît proportionnellement au nombre d’ouverture, jusqu’à environ 21 cm.',
  es: 'Cierra a f/5,6, algo más de tres pasos. La profundidad de campo crece en proporción al número f, hasta unos 21 cm.' },
// tour depth-of-field, step 3
{ of: '284b732e',
  de: 'Zurück zu f/1,8, jetzt mit einem 35-mm-Objektiv aus 0,91 m, sodass das Gesicht das Bild genauso füllt wie zuvor. Die Schärfentiefe ist fast dieselbe: Bei gleichem Bildausschnitt hängt sie von der Blendenzahl ab, nicht von der Brennweite. Was sich ändert, sind die Perspektive und die Größe des Hintergrunds.',
  fr: 'Retour à f/1,8, maintenant avec un 35 mm à 0,91 m, pour que le visage remplisse l’image comme avant. La profondeur de champ est presque la même : à cadrage égal, elle dépend du nombre d’ouverture, pas de la focale. Ce qui change, c’est la perspective et la taille apparente de l’arrière-plan.',
  es: 'De vuelta a f/1,8, ahora con un objetivo de 35 mm a 0,91 m, para que la cara llene el encuadre igual que antes. La profundidad de campo es casi la misma: con el mismo encuadre depende del número f, no de la distancia focal. Lo que cambia es la perspectiva y el tamaño aparente del fondo.' },
// tour depth-of-field, step 4
{ of: '7a7ef70c',
  de: 'Jetzt ein kleinerer APS-C-Sensor mit einem 56-mm-Objektiv aus 2,2 m: wieder dasselbe Bild. Beim gleichen f/1,8 ist die Schärfentiefe etwa anderthalbmal so groß.',
  fr: 'Maintenant un capteur APS-C, plus petit, avec un 56 mm à 2,2 m : encore la même image. Au même f/1,8, la profondeur de champ est environ une fois et demie plus grande.',
  es: 'Ahora un sensor APS-C, más pequeño, con un objetivo de 56 mm a 2,2 m: otra vez la misma imagen. Con el mismo f/1,8, la profundidad de campo es aproximadamente una vez y media mayor.' },
// tour depth-of-field, step 5
{ of: '9b983075',
  de: 'Öffne auf f/1,2, und das APS-C-Bild entspricht dem Vollformat bei f/1,8. Teilt man die Blendenzahl durch den Cropfaktor (1,8 ÷ 1,53 ≈ 1,2), erhält man die „äquivalente Blende“.',
  fr: 'Ouvrez à f/1,2 : l’image APS-C correspond au plein format à f/1,8. Diviser le nombre d’ouverture par le facteur de recadrage (1,8 ÷ 1,53 ≈ 1,2) donne l’« ouverture équivalente ».',
  es: 'Abre a f/1,2 y la imagen APS-C iguala al formato completo a f/1,8. Dividir el número f por el factor de recorte (1,8 ÷ 1,53 ≈ 1,2) da la «apertura equivalente».' },
// exercise hyperfocal, title
{ of: '76ba0f4d',
  de: 'Hyperfokale Distanz',
  fr: 'Distance hyperfocale',
  es: 'Distancia hiperfocal' },
// exercise hyperfocal, hint
{ of: '61ce414f',
  de: 'Die hyperfokale Distanz ist das Quadrat der Brennweite geteilt durch (Blendenzahl × Zerstreuungskreis), plus die Brennweite. Rechne alles in Millimetern.',
  fr: 'La distance hyperfocale est le carré de la focale divisé par (nombre d’ouverture × cercle de confusion), plus la focale. Gardez tout en millimètres.',
  es: 'La distancia hiperfocal es el cuadrado de la distancia focal dividido por (número f × círculo de confusión), más la distancia focal. Usa milímetros en todo.' },
// exercise dof-total, title
{ of: 'b804e497',
  de: 'Schärfentiefe eines Porträts',
  fr: 'Profondeur de champ d’un portrait',
  es: 'Profundidad de campo de un retrato' },
// exercise dof-total, hint
{ of: 'b6fdc3dc',
  de: 'Weit unterhalb der hyperfokalen Distanz gilt: Schärfentiefe ≈ 2 N c s² / f². Rechne durchgehend in Millimetern und wandle am Ende um.',
  fr: 'Bien en deçà de la distance hyperfocale, profondeur de champ ≈ 2 N c s² / f². Travaillez en millimètres, puis convertissez.',
  es: 'Muy por debajo de la distancia hiperfocal, profundidad de campo ≈ 2 N c s² / f². Trabaja siempre en milímetros y convierte al final.' },
// exercise text
{ of: 'dc36a37e',
  de: 'Ein {f}-mm-Objektiv an einer Vollformatkamera bei f/{N}, mit dem klassischen Zerstreuungskreis c = {c} µm. Auf welche Entfernung solltest du fokussieren, damit alles von der Hälfte dieser Entfernung bis unendlich scharf aussieht?',
  fr: 'Un objectif de {f} mm sur un appareil plein format à f/{N}, avec le cercle de confusion classique c = {c} µm. À quelle distance faire la mise au point pour que tout paraisse net, de la moitié de cette distance à l’infini ?',
  es: 'Un objetivo de {f} mm en una cámara de formato completo a f/{N}, con el círculo de confusión clásico c = {c} µm. ¿A qué distancia hay que enfocar para que todo parezca nítido desde la mitad de esa distancia hasta el infinito?' },
// exercise text
{ of: '7188a285',
  de: 'H = f²/(N c) + f = {f}² / ({N} × {c} mm) + {f} mm = {H} mm ≈ {Hm} m. Alles von {half} m bis unendlich ist ausreichend scharf.',
  fr: 'H = f²/(N c) + f = {f}² / ({N} × {c} mm) + {f} mm = {H} mm ≈ {Hm} m. Tout est suffisamment net de {half} m à l’infini.',
  es: 'H = f²/(N c) + f = {f}² / ({N} × {c} mm) + {f} mm = {H} mm ≈ {Hm} m. Todo queda aceptablemente nítido desde {half} m hasta el infinito.' },
// exercise text
{ of: '30100af6',
  de: 'Ein {f}-mm-Objektiv bei f/{N} am Vollformat (c = {c} µm), auf {s} m fokussiert. Wie tief ist der Bereich, der scharf aussieht, in Zentimetern?',
  fr: 'Un objectif de {f} mm à f/{N} en plein format (c = {c} µm), mis au point à {s} m. Quelle est la profondeur, en centimètres, de la zone qui paraît nette ?',
  es: 'Un objetivo de {f} mm a f/{N} en formato completo (c = {c} µm), enfocado a {s} m. ¿Qué profundidad tiene, en centímetros, la zona que parece nítida?' },
// exercise text
{ of: 'ffbdff4e',
  de: 'Nahgrenze s f²/(f² + N c (s − f)) = {near} m, Ferngrenze s f²/(f² − N c (s − f)) = {far} m, die Tiefe beträgt also {d} cm. Die Näherung 2 N c s²/f² ergibt {d0} cm.',
  fr: 'Limite proche s f²/(f² + N c (s − f)) = {near} m, limite lointaine s f²/(f² − N c (s − f)) = {far} m : la profondeur est donc de {d} cm. L’approximation 2 N c s²/f² donne {d0} cm.',
  es: 'Límite cercano s f²/(f² + N c (s − f)) = {near} m, límite lejano s f²/(f² − N c (s − f)) = {far} m, así que la profundidad es de {d} cm. La aproximación 2 N c s²/f² da {d0} cm.' },
];
