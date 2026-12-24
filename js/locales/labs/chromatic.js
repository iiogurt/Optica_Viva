// Chromatic aberration: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'a2158a56',
  de: r`<p>Glas lenkt blaues Licht etwas stärker ab als rotes; so macht ein Prisma einen Regenbogen. Eine einfache Linse bündelt deshalb jede Farbe in einem etwas anderen Abstand. Ein Bild, das im grünen Licht scharf ist, zeigt dann an kontrastreichen Kanten violette und grüne Säume.</p>
<p>Die Abhilfe fand man im 18. Jahrhundert: Man kittet zwei Linsen aus verschiedenen Gläsern zusammen. Die eine lenkt das Licht stark ab, fächert die Farben aber nur wenig auf. Die andere ist schwächer, umgekehrt geformt und fächert sie stark auf. Ihre Farbfehler heben sich auf, ihre Lichtbrechung nicht. Ein solcher <strong>Achromat</strong> vereint zwei Farben in einem Brennpunkt; ein <strong>Apochromat</strong> aus drei Gläsern vereint drei.</p>`,
  fr: r`<p>Le verre dévie un peu plus la lumière bleue que la rouge ; c’est ainsi qu’un prisme fait un arc-en-ciel. Une lentille simple fait donc converger chaque couleur à une distance légèrement différente, et une image nette dans le vert montre des franges violettes et vertes le long des bords contrastés.</p>
<p>Le remède, trouvé au XVIIIe siècle, consiste à coller ensemble deux lentilles de verres différents : l’une dévie fortement la lumière mais étale peu les couleurs ; l’autre, plus faible et de forme opposée, les étale beaucoup. Leurs erreurs de couleur s’annulent, mais pas leur déviation. Un tel <strong>achromat</strong> amène deux couleurs au même foyer ; un <strong>apochromat</strong>, fait de trois verres, en amène trois.</p>`,
  es: r`<p>El vidrio desvía la luz azul un poco más que la roja; así forma un prisma el arcoíris. Por eso una lente simple enfoca cada color a una distancia ligeramente distinta, y una imagen nítida en el verde muestra franjas púrpuras y verdes en los bordes con mucho contraste.</p>
<p>El remedio, hallado en el siglo XVIII, es pegar dos lentes de vidrios distintos: una que desvía mucho la luz pero separa poco los colores, y otra más débil, de forma opuesta, que los separa mucho. Sus errores de color se anulan, pero su desviación no. Este <strong>acromático</strong> lleva dos colores al mismo foco; un <strong>apocromático</strong>, hecho con tres vidrios, lleva tres.</p>` },
// try 1
{ of: '26cae238',
  de: r`Stelle <strong>Objektiv für das Bild</strong> auf Einzellinse: Unscharfe Kanten bekommen kräftige Farbsäume. Wechsle dann zu Achromat und danach zu Apo.`,
  fr: r`Réglez <strong>Objectif du rendu</strong> sur Lentille simple : les bords flous prennent de fortes franges colorées. Passez ensuite à Achromat, puis à Apo.`,
  es: r`Pon <strong>Objetivo de la imagen</strong> en Lente simple: los bordes desenfocados muestran fuertes franjas de color. Cambia a Acromático y luego a Apo.` },
// try 2
{ of: 'b9ae42e9',
  de: r`Schiebe den <strong>Objektabstand vom Fokus</strong> durch null: Die Farbe des Saums schlägt um, wenn die Kante den Fokus durchläuft.`,
  fr: r`Faites passer l’<strong>Écart de l’objet au point</strong> par zéro : la couleur de la frange s’inverse quand le bord traverse le plan de netteté.`,
  es: r`Mueve el <strong>Desplazamiento del objeto</strong> pasando por cero: el color de la franja se invierte cuando el borde atraviesa el foco.` },
// try 3
{ of: '912f5077',
  de: r`Erhöhe die Blendenzahl von f/2 auf <strong>f/8</strong>: Die Säume schrumpfen, denn ein schmalerer Lichtkegel macht jede Farbe weniger unscharf.`,
  fr: r`Augmentez le nombre d’ouverture de f/2 à <strong>f/8</strong> : les franges rétrécissent, car un cône de lumière plus étroit rend chaque couleur moins floue.`,
  es: r`Sube el número f de f/2 a <strong>f/8</strong>: las franjas se encogen, porque un cono de luz más estrecho desenfoca menos cada color.` },
// rule
{ of: 'b880bca2',
  de: r`\[\Delta f \approx \frac{f}{V}\]
<p>Die Fokusverschiebung zwischen blauem (486 nm) und rotem Licht (656 nm) ist bei einer einzelnen Linse ihre Brennweite geteilt durch die Abbe-Zahl \(V\) ihres Glases; diese gibt an, wie wenig das Glas die Farben auffächert. Bei einer 100-mm-Linse aus N-BK7 (\(V = 64\)) sind das 1,6 mm, während ihre bildseitige Schärfentiefe bei f/2 nur ±4,4 µm beträgt. Ein Achromat bringt Rot und Blau zusammen. Was übrig bleibt, das sekundäre Spektrum, ist ungefähr \(f/2000\): Beim 100-mm-Achromaten aus N-BK7/F2 liegen beide Brennpunkte 50 µm hinter dem von Gelb, und der von Violett liegt noch einmal 170 µm weiter hinten. Diesen Rest zeigt die Live-Rechnung.</p>`,
  fr: r`\[\Delta f \approx \frac{f}{V}\]
<p>Dans une lentille simple, l’écart de foyer entre la lumière bleue (486 nm) et la rouge (656 nm) est égal à la focale divisée par le nombre d’Abbe \(V\) du verre, qui mesure à quel point celui-ci étale peu les couleurs. Pour une lentille de 100 mm en N-BK7 (\(V = 64\)), il vaut 1,6 mm, alors que la profondeur de foyer à f/2 n’est que de ±4,4 µm. Un achromat réunit le rouge et le bleu ; ce qui reste, le spectre secondaire, vaut à peu près \(f/2000\) : pour l’achromat N-BK7/F2 de 100 mm, tous deux ont leur foyer 50 µm derrière celui du jaune, et le violet encore 170 µm plus loin ; c’est le résidu affiché dans le calcul en direct.</p>`,
  es: r`\[\Delta f \approx \frac{f}{V}\]
<p>En una lente simple, la diferencia de foco entre la luz azul (486 nm) y la roja (656 nm) es la distancia focal dividida por el número de Abbe \(V\) del vidrio, que mide lo poco que este separa los colores. En una lente de 100 mm de N-BK7 (\(V = 64\)) son 1,6 mm, mientras que su profundidad de foco a f/2 es de solo ±4,4 µm. Un acromático reúne el rojo y el azul; lo que queda, el espectro secundario, es aproximadamente \(f/2000\): en el acromático N-BK7/F2 de 100 mm, ambos enfocan 50 µm por detrás del amarillo, y el violeta otros 170 µm más lejos, el residuo que muestra el cálculo en directo.</p>` },
// rule, limits
{ of: '81371a36',
  de: 'Sie beschreibt den Farblängsfehler einer dünnen Linse. Der Farbquerfehler, der zu den Ecken hin wächst, hängt von der Form der Linse und von der Lage der Blende ab. Die genaue Fokusverschiebung bei jeder Wellenlänge folgt aus der Dispersionsformel des Glases (Sellmeier), wie oben berechnet.',
  fr: 'Elle décrit le chromatisme longitudinal d’une lentille mince. Le chromatisme latéral, qui augmente vers les coins, dépend de la forme de la lentille et de la position du diaphragme. L’écart de foyer exact à chaque longueur d’onde découle de la formule de dispersion du verre (Sellmeier), comme dans le calcul ci-dessus.',
  es: 'Describe el color longitudinal de una lente delgada. El color lateral, que crece hacia las esquinas, depende de la forma de la lente y de la posición del diafragma, y el desplazamiento exacto del foco en cada longitud de onda se obtiene de la fórmula de dispersión del vidrio (Sellmeier), como se calcula más arriba.' },
// theory, title
{ of: '33fa5ea5',
  de: 'Theorie der Farbkorrektur',
  fr: 'Théorie de la correction chromatique',
  es: 'Teoría de la corrección cromática' },
// theory
{ of: '31b81bc6',
  de: r`<div class="theory-cols"><div>
<h3>Dispersion und Abbe-Zahl</h3>
<p>Eine dünne Linse hat die Brechkraft \(\phi(\lambda) = (n(\lambda)-1)\,K\) mit \(K = 1/R_1 - 1/R_2\). Wie weit ihre Brennpunkte für die blaue F-Linie (486,1 nm) und die rote C-Linie (656,3 nm) des Wasserstoffs auseinanderliegen, bestimmt eine einzige Materialgröße, die Abbe-Zahl:</p>
\[V_d = \frac{n_d - 1}{n_F - n_C},\qquad \frac{\phi_F - \phi_C}{\phi_d} = \frac{1}{V_d}\ \Rightarrow\ f_C - f_F \approx \frac{f}{V_d}.\]
<p>Eine 100-mm-Linse aus N-BK7 (\(V_d = 64{,}2\)) bündelt Rot daher 1,6 mm weiter hinten als Blau. Das ist etwa das 180-Fache der gesamten Schärfentiefe im Bildraum, die die Beugung bei f/2 zulässt (\(\pm2\lambda N^2\approx\pm4{,}4\ \mu\)m).</p>
<h3>Der Achromat</h3>
<p>Zwei dünne, sich berührende Linsen mit den Brechkräften \(\phi_1+\phi_2 = \phi\) vereinen F und C in einem gemeinsamen Brennpunkt, wenn gilt:</p>
\[\frac{\phi_1}{V_1} + \frac{\phi_2}{V_2} = 0\ \Rightarrow\ \phi_1 = \phi\frac{V_1}{V_1 - V_2},\quad \phi_2 = -\phi\frac{V_2}{V_1 - V_2}.\]
<p>Eine große Differenz \(V_1 - V_2\) (ein Kronglas mit einem Flintglas gepaart) hält die Brechkräfte der Einzellinsen klein und damit auch die Aberrationen höherer Ordnung. Die Dispersionskurven aller Gläser haben ähnliche, aber nicht identische Formen. Deshalb faltet sich die Kurve der Fokusverschiebung zu einer Parabel. Der Rest ist das <strong>sekundäre Spektrum</strong>:</p>
\[\frac{\delta f_{g,F}}{f} = \frac{P_1 - P_2}{V_1 - V_2},\qquad P_{g,F} = \frac{n_g - n_F}{n_F - n_C}.\]
<p>Bei gewöhnlichen Gläsern liegt \(P\) nahe der „Normalgeraden“ \(P_{g,F}\approx0{,}6438 - 0{,}001682\,V_d\). Also ist \((P_1-P_2)/(V_1-V_2)\approx -0{,}0017\), welches Paar man auch wählt: Das sekundäre Spektrum g–F beträgt etwa \(f/600\), und das oft genannte \(f/2000\) ist das kleinere Intervall C–d. Nur Gläser abseits der Normalgeraden können es verringern.</p>
</div><div>
<h3>Apochromate und anomale Gläser</h3>
<p>Um drei Wellenlängen in einem Brennpunkt zu vereinen, braucht man Materialien, die <em>abseits</em> der Normalgeraden liegen: Fluorit (CaF₂), „ED“-Gläser vom Typ FK51A und Kurzflinte (KzFS). Bei drei dünnen Linsen sind die Bedingungen linear in den Brechkräften:</p>
\[\sum_i\phi_i = \phi,\qquad \sum_i\phi_i\,\frac{n_{i,C} - n_{i,F}}{n_{i,d}-1} = 0,\qquad \sum_i\phi_i\,\frac{n_{i,F} - n_{i,g}}{n_{i,d}-1} = 0.\]
<p>Diese Seite löst das 3×3-System für die gewählten Gläser und verwendet dabei bei jeder Wellenlänge deren Sellmeier-Gleichungen. Der Rest ist das tertiäre Spektrum.</p>
<p>Die blassen Punkte in den beiden Glasdiagrammen sind 431 aktuelle Gläser aus den Katalogen von SCHOTT, OHARA und CDGM (dreigliedrige Sellmeier-Anpassungen aus den Zemax-Dateien der Hersteller, übernommen aus der gemeinfreien Datenbank refractiveindex.info; jede Anpassung gibt das \(n_d\) des Katalogs auf \(10^{-5}\) und das \(V_d\) auf 0,01 genau wieder). Sie füllen ein Band, die „Glasgerade“, das nach oben von den Lanthan- und Niobgläsern und nach unten von den Krongläsern begrenzt wird. Die wenigen, die in \(P_{g,F}\) deutlich über der Normalgeraden liegen, die Fluorphosphat-Krongläser wie S-FPL53 (\(V_d = 95\)), sind das Werkzeug für die Konstruktion von Apochromaten. Im Rezepteditor des Raytracers öffnet die Schaltfläche <em>Karte</em> neben jedem Glas dasselbe Diagramm zum Auswählen.</p>
<h3>Was man in Bildern sieht</h3>
<p>Der <strong>Farblängsfehler (LoCA)</strong> tritt nur außerhalb der Schärfe auf und ändert sich deshalb mit der Fokusdistanz. In einem Achromaten haben Rot und Blau einen gemeinsamen Brennpunkt knapp hinter dem von Grün (die Parabel oben). Bei einem Objekt vor der Schärfeebene ist daher Grün die schärfste Farbe, während Rot und Blau zusammen den größeren Unschärfefleck bilden; die Kanten bekommen einen Magentasaum. Hinter dem Fokus ist Grün am unschärfsten, und der Saum wird grün. Das ist das typische „vorne Magenta, hinten Grün“ lichtstarker Porträtobjektive. Eine Einzellinse verhält sich anders: Ihr Brennpunkt verschiebt sich monoton mit der Wellenlänge, die Säume reichen also von Rot bis Blau. Für das gerenderte Bild wird eine Szene bei jeder von 15 Wellenlängen mit einem gleichmäßigen Defokus-Scheibchen gefaltet, mit der exakten OTF \(2J_1(\pi c\nu)/(\pi c\nu)\) im Fourier-Raum, und dann über die CIE-Spektralwertfunktionen integriert.</p>
<p>Der <strong>Farbquerfehler (LaCA)</strong> ist ein wellenlängenabhängiger Abbildungsmaßstab, \(m(\lambda) = m_d\,[1 + \kappa\,(n(\lambda)-n_d)/(n_F-n_C)]\). Er wächst linear mit der Bildhöhe, hängt nicht von der Blende ab und lässt sich per Software beheben, indem man die Farbkanäle neu skaliert. Beim Farblängsfehler geht das nicht, denn er ist eine Unschärfe und keine Verschiebung.</p>
<p><strong>Weltraumteleskope</strong> arbeiten mit Spiegeln, die überhaupt keine Dispersion haben. JWST, Hubble und Euclid sind deshalb in ihrem gesamten Spektralbereich frei von chromatischer Aberration. Die verbleibenden Farbeffekte stammen von brechenden Korrektoren, Filtern und dichroitischen Strahlteilern.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Dispersion et nombre d’Abbe</h3>
<p>Une lentille mince a pour puissance \(\phi(\lambda) = (n(\lambda)-1)\,K\), où \(K = 1/R_1 - 1/R_2\). L’étalement de son foyer entre les raies F (bleue, 486,1 nm) et C (rouge, 656,3 nm) de l’hydrogène est fixé par un seul nombre propre au matériau, le nombre d’Abbe :</p>
\[V_d = \frac{n_d - 1}{n_F - n_C},\qquad \frac{\phi_F - \phi_C}{\phi_d} = \frac{1}{V_d}\ \Rightarrow\ f_C - f_F \approx \frac{f}{V_d}.\]
<p>Une lentille de 100 mm en N-BK7 (\(V_d = 64{,}2\)) fait donc converger le rouge 1,6 mm plus loin que le bleu. C’est environ 180 fois la profondeur de foyer totale due à la diffraction à f/2 (\(\pm2\lambda N^2\approx\pm4{,}4\ \mu\)m).</p>
<h3>L’achromat</h3>
<p>Deux lentilles minces accolées, de puissances \(\phi_1+\phi_2 = \phi\), amènent F et C à un foyer commun lorsque</p>
\[\frac{\phi_1}{V_1} + \frac{\phi_2}{V_2} = 0\ \Rightarrow\ \phi_1 = \phi\frac{V_1}{V_1 - V_2},\quad \phi_2 = -\phi\frac{V_2}{V_1 - V_2}.\]
<p>Une grande différence \(V_1 - V_2\) (un crown associé à un flint) garde faibles les puissances des éléments et, avec elles, les aberrations d’ordre supérieur. Comme les courbes de dispersion de tous les verres ont des formes semblables, mais non identiques, la courbe d’écart de foyer se replie en parabole. Le résidu est le <strong>spectre secondaire</strong> :</p>
\[\frac{\delta f_{g,F}}{f} = \frac{P_1 - P_2}{V_1 - V_2},\qquad P_{g,F} = \frac{n_g - n_F}{n_F - n_C}.\]
<p>Pour les verres ordinaires, \(P\) est proche de la « droite normale » \(P_{g,F}\approx0{,}6438 - 0{,}001682\,V_d\). On a donc \((P_1-P_2)/(V_1-V_2)\approx -0{,}0017\) quelle que soit la paire choisie : le spectre secondaire g–F vaut environ \(f/600\), et le \(f/2000\) souvent cité est l’intervalle C–d, plus petit. Seuls des verres situés hors de la droite normale peuvent le réduire.</p>
</div><div>
<h3>Apochromats et verres anomaux</h3>
<p>Amener trois longueurs d’onde au même foyer exige des matériaux situés <em>hors</em> de la droite normale : la fluorine (CaF₂), les verres « ED » du type FK51A et les flints courts KzFS. Avec trois lentilles minces, les conditions sont linéaires en fonction des puissances :</p>
\[\sum_i\phi_i = \phi,\qquad \sum_i\phi_i\,\frac{n_{i,C} - n_{i,F}}{n_{i,d}-1} = 0,\qquad \sum_i\phi_i\,\frac{n_{i,F} - n_{i,g}}{n_{i,d}-1} = 0.\]
<p>Cette page résout ce système 3×3 pour les verres choisis, avec leurs équations de Sellmeier à chaque longueur d’onde. Le résidu est le spectre tertiaire.</p>
<p>Les points pâles des deux diagrammes de verres sont 431 verres actuels des catalogues SCHOTT, OHARA et CDGM (ajustements de Sellmeier à trois termes tirés des fichiers Zemax des fabricants, par l’intermédiaire de la base de données refractiveindex.info, dans le domaine public ; chaque ajustement reproduit le \(n_d\) du catalogue à \(10^{-5}\) près et le \(V_d\) à 0,01 près). Ils remplissent une bande, la « ligne des verres », limitée en haut par les verres au lanthane et au niobium et en bas par les crowns. Les rares verres nettement au-dessus de la droite normale en \(P_{g,F}\), les crowns fluorophosphates comme le S-FPL53 (\(V_d = 95\)), sont les outils du concepteur d’apochromats. Dans l’éditeur de prescription du traceur de rayons, le bouton <em>carte</em> à côté de chaque verre ouvre le même diagramme pour y faire son choix.</p>
<h3>Ce que l’on voit dans les images</h3>
<p>Le <strong>chromatisme longitudinal (LoCA)</strong> n’apparaît que hors de la zone nette ; il change donc avec la distance de mise au point. Dans un achromat, le rouge et le bleu partagent un foyer situé légèrement derrière celui du vert (la parabole ci-dessus). Pour un objet en avant du plan de mise au point, le vert est donc la couleur la plus nette, et le rouge et le bleu réunis forment la tache floue la plus grande : les bords prennent une frange magenta. Derrière le plan de mise au point, c’est le vert qui est le plus flou, et la frange devient verte. C’est la signature « magenta devant, vert derrière » des objectifs à portrait lumineux. Une lentille simple se comporte autrement : son foyer varie de façon monotone avec la longueur d’onde, et les franges vont du rouge au bleu. Le rendu convolue une scène avec un disque de défocalisation uniforme à chacune des 15 longueurs d’onde, au moyen de la FTO exacte \(2J_1(\pi c\nu)/(\pi c\nu)\) dans l’espace de Fourier, puis intègre sur les fonctions colorimétriques de la CIE.</p>
<p>Le <strong>chromatisme latéral (LaCA)</strong> est un grandissement qui dépend de la longueur d’onde, \(m(\lambda) = m_d\,[1 + \kappa\,(n(\lambda)-n_d)/(n_F-n_C)]\). Il croît linéairement avec la hauteur dans le champ, ne dépend pas de l’ouverture et se corrige par logiciel en changeant l’échelle des canaux de couleur. Le chromatisme longitudinal ne peut pas être supprimé ainsi, car c’est un flou et non un déplacement.</p>
<p>Les <strong>télescopes spatiaux</strong> utilisent des miroirs, qui n’ont aucune dispersion. JWST, Hubble et Euclid sont donc exempts d’aberration chromatique sur tout leur domaine spectral. Les effets chromatiques résiduels viennent des correcteurs à lentilles, des filtres et des lames dichroïques.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La dispersión y el número de Abbe</h3>
<p>Una lente delgada tiene la potencia \(\phi(\lambda) = (n(\lambda)-1)\,K\), donde \(K = 1/R_1 - 1/R_2\). La separación de sus focos entre las líneas F (azul, 486,1 nm) y C (roja, 656,3 nm) del hidrógeno la fija un solo número del material, el número de Abbe:</p>
\[V_d = \frac{n_d - 1}{n_F - n_C},\qquad \frac{\phi_F - \phi_C}{\phi_d} = \frac{1}{V_d}\ \Rightarrow\ f_C - f_F \approx \frac{f}{V_d}.\]
<p>Una lente de 100 mm de N-BK7 (\(V_d = 64{,}2\)) enfoca, por tanto, el rojo 1,6 mm más lejos que el azul. Eso es unas 180 veces toda la profundidad de foco por difracción a f/2 (\(\pm2\lambda N^2\approx\pm4{,}4\ \mu\)m).</p>
<h3>El acromático</h3>
<p>Dos elementos delgados en contacto, de potencias \(\phi_1+\phi_2 = \phi\), llevan F y C a un foco común cuando</p>
\[\frac{\phi_1}{V_1} + \frac{\phi_2}{V_2} = 0\ \Rightarrow\ \phi_1 = \phi\frac{V_1}{V_1 - V_2},\quad \phi_2 = -\phi\frac{V_2}{V_1 - V_2}.\]
<p>Una diferencia \(V_1 - V_2\) grande (un crown emparejado con un flint) mantiene pequeñas las potencias de los elementos y, con ellas, las aberraciones de orden superior. Como las curvas de dispersión de todos los vidrios tienen formas parecidas, pero no idénticas, la curva de desplazamiento del foco se pliega en una parábola. El residuo es el <strong>espectro secundario</strong>:</p>
\[\frac{\delta f_{g,F}}{f} = \frac{P_1 - P_2}{V_1 - V_2},\qquad P_{g,F} = \frac{n_g - n_F}{n_F - n_C}.\]
<p>En los vidrios corrientes, \(P\) queda cerca de la «recta normal» \(P_{g,F}\approx0{,}6438 - 0{,}001682\,V_d\). Por eso \((P_1-P_2)/(V_1-V_2)\approx -0{,}0017\) sea cual sea la pareja elegida: el espectro secundario g–F es de alrededor de \(f/600\), y el \(f/2000\) que se cita a menudo es el intervalo C–d, más pequeño. Solo los vidrios que se apartan de la recta normal pueden reducirlo.</p>
</div><div>
<h3>Apocromáticos y vidrios anómalos</h3>
<p>Llevar tres longitudes de onda a un mismo foco exige materiales situados <em>fuera</em> de la recta normal: la fluorita (CaF₂), los vidrios «ED» del tipo FK51A y los flints cortos KzFS. Con tres elementos delgados, las condiciones son lineales en las potencias:</p>
\[\sum_i\phi_i = \phi,\qquad \sum_i\phi_i\,\frac{n_{i,C} - n_{i,F}}{n_{i,d}-1} = 0,\qquad \sum_i\phi_i\,\frac{n_{i,F} - n_{i,g}}{n_{i,d}-1} = 0.\]
<p>Esta página resuelve ese sistema 3×3 para los vidrios elegidos, con sus ecuaciones de Sellmeier en cada longitud de onda. El residuo es el espectro terciario.</p>
<p>Los puntos tenues de los dos mapas de vidrios son 431 vidrios actuales de los catálogos de SCHOTT, OHARA y CDGM (ajustes de Sellmeier de tres términos tomados de los archivos Zemax de los fabricantes, a través de la base de datos de dominio público refractiveindex.info; cada ajuste reproduce el \(n_d\) del catálogo con un error de \(10^{-5}\) y el \(V_d\) con uno de 0,01). Llenan una banda, la «línea de los vidrios», limitada por arriba por los vidrios de lantano y niobio y por abajo por los crown. Los pocos que quedan muy por encima de la recta normal en \(P_{g,F}\), los crown de fluorofosfato como el S-FPL53 (\(V_d = 95\)), son las herramientas de quien diseña apocromáticos. En el editor de prescripciones del trazador de rayos, el botón <em>mapa</em> que hay junto a cada vidrio abre el mismo diagrama para elegir en él.</p>
<h3>Lo que se ve en las imágenes</h3>
<p>El <strong>color longitudinal (LoCA)</strong> solo aparece fuera de foco, así que cambia con la distancia de enfoque. En un acromático, el rojo y el azul comparten un foco situado ligeramente por detrás del verde (la parábola de arriba). Para un objeto situado delante del plano de enfoque, el verde es, por tanto, el color más nítido, y el rojo y el azul juntos forman la mancha mayor, de modo que los bordes toman una franja magenta. Detrás del plano de enfoque, el verde es el más desenfocado y la franja se vuelve verde. Es la firma «magenta delante, verde detrás» de los objetivos luminosos para retrato. Una lente simple se comporta de otro modo: su foco varía de forma monótona con la longitud de onda, así que las franjas van del rojo al azul. El render convoluciona una escena con un disco de desenfoque uniforme en cada una de 15 longitudes de onda, con la OTF exacta \(2J_1(\pi c\nu)/(\pi c\nu)\) en el espacio de Fourier, y luego integra con las funciones de igualación de color de la CIE.</p>
<p>El <strong>color lateral (LaCA)</strong> es un aumento que depende de la longitud de onda, \(m(\lambda) = m_d\,[1 + \kappa\,(n(\lambda)-n_d)/(n_F-n_C)]\). Crece linealmente con la altura de campo, no depende de la apertura y puede eliminarse por software reescalando los canales de color. El color longitudinal no puede eliminarse así, porque es un desenfoque y no un desplazamiento.</p>
<p>Los <strong>telescopios espaciales</strong> usan espejos, que no tienen dispersión alguna. Por eso el JWST, el Hubble y Euclid están libres de aberración cromática en todo su intervalo espectral. Los efectos cromáticos residuales proceden de los correctores refractivos, los filtros y los dicroicos.</p>
</div></div>` },
// check, question
{ of: 'a9f0e941',
  de: 'An Ästen vor hellem Himmel erscheinen violette Säume. Welche Änderung hilft am meisten?',
  fr: 'Des franges violettes apparaissent le long des branches sur un ciel clair. Quel changement aide le plus ?',
  es: 'Aparecen franjas púrpuras en las ramas contra un cielo brillante. ¿Qué cambio ayuda más?' },
// check, option 1
{ of: '2d1eb649',
  de: 'Die Belichtungszeit verkürzen',
  fr: 'Choisir une vitesse d’obturation plus rapide',
  es: 'Usar una velocidad de obturación más rápida' },
// check, option 2
{ of: '123a4af3',
  de: 'Das Objektiv ein wenig abblenden',
  fr: 'Fermer un peu le diaphragme',
  es: 'Cerrar un poco el diafragma' },
// check, option 3
{ of: '58c30ee8',
  de: 'Den ISO-Wert senken',
  fr: 'Baisser la sensibilité ISO',
  es: 'Bajar el ISO' },
// check, why
{ of: 'bd67937e',
  de: 'Die Säume entstehen, weil das Objektiv die Farben in leicht verschiedenen Abständen bündelt. Eine kleinere Blendenöffnung macht den Lichtkegel jeder Farbe schmaler und lässt die Säume schrumpfen. Belichtungszeit und ISO ändern an der Optik nichts.',
  fr: 'Les franges viennent de ce que l’objectif fait converger les couleurs à des distances légèrement différentes ; une ouverture plus petite rétrécit le cône de lumière de chaque couleur et réduit les franges. La vitesse d’obturation et l’ISO ne changent rien à l’optique.',
  es: 'Las franjas se deben a que el objetivo enfoca los colores a distancias ligeramente distintas; una apertura más pequeña estrecha el cono de luz de cada color y encoge las franjas. La velocidad de obturación y el ISO no cambian la óptica.' },
// tour colour-fringes, step 1
{ of: 'fd87e73f',
  de: 'Eine einzelne Linse aus gewöhnlichem Glas. Blaues Licht wird stärker abgelenkt als rotes. Die Farben werden deshalb in verschiedenen Abständen gebündelt, und unscharfe Kanten bekommen Farbsäume.',
  fr: 'Une lentille simple en verre ordinaire. La lumière bleue est plus déviée que la rouge : les couleurs convergent à des distances différentes, et les bords flous prennent des franges colorées.',
  es: 'Una lente simple de vidrio corriente. La luz azul se desvía más que la roja, así que los colores se enfocan a distancias distintas y los bordes desenfocados muestran franjas de color.' },
// tour colour-fringes, step 2
{ of: '164a8229',
  de: 'Ein Achromat verkittet ein Glas mit schwacher Dispersion mit einem Glas mit starker Dispersion. Ihre Farbfehler heben sich für Rot und Blau auf; der kleine Fehler, der übrig bleibt, heißt sekundäres Spektrum.',
  fr: 'Un achromat colle un verre peu dispersif à un verre très dispersif. Leurs erreurs de couleur s’annulent pour le rouge et le bleu ; la petite erreur qui reste s’appelle le spectre secondaire.',
  es: 'Un acromático une un vidrio poco dispersivo con otro muy dispersivo. Sus errores de color se anulan para el rojo y el azul; el pequeño error que queda se llama espectro secundario.' },
// tour colour-fringes, step 3
{ of: '8699acb2',
  de: 'Beim Apochromaten kommt ein drittes Glas hinzu, hier Kalziumfluorid. Es vereint drei Farben in demselben Brennpunkt. Was übrig bleibt, ist winzig.',
  fr: 'Un apochromat ajoute un troisième verre, ici du fluorure de calcium, et amène trois couleurs au même foyer. Ce qui reste est minuscule.',
  es: 'Un apocromático añade un tercer vidrio, aquí fluoruro de calcio, y lleva tres colores al mismo foco. Lo que queda es diminuto.' },
// tour colour-fringes, step 4
{ of: '0cb694d8',
  de: 'Zurück zur einzelnen Linse, abgeblendet auf f/8. Die Farben werden noch immer in verschiedenen Abständen gebündelt, aber der Unschärfefleck jeder Farbe schrumpft mit der Öffnung. Die Säume werden deshalb viel schmaler.',
  fr: 'Retour à la lentille simple, fermée à f/8. Les couleurs convergent toujours à des distances différentes, mais le flou de chacune diminue avec l’ouverture : les franges deviennent beaucoup plus fines.',
  es: 'De vuelta a la lente simple, cerrada a f/8. Los colores siguen enfocándose a distancias distintas, pero el desenfoque de cada uno se encoge con la apertura, así que las franjas se vuelven mucho más finas.' },
];
