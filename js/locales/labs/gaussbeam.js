// Gaussian laser beams: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '930b502b',
  de: r`<p>Ein Laserstrahl sieht aus wie ein dünner, gerader Stab aus Licht, aber das ist er nicht ganz: Er hat eine engste Stelle, die <em>Taille</em>, und weitet sich zu beiden Seiten langsam auf. Nahe der Taille bleibt er fast gleich breit; weit weg wird er unter einem festen kleinen Winkel breiter, wie ein sehr schmaler Kegel.</p>
<p>Eine Linse kann den Strahl auf einen winzigen Fleck zusammendrücken. Je kleiner der Fleck, desto schneller läuft der Strahl dahinter wieder auseinander; ein scharfer Fokus ist also immer ein kurzer. Echte Laser sind etwas schlechter als der ideale Strahl; eine einzige Zahl, M², sagt, um wie viel.</p>`,
  fr: r`<p>Un faisceau laser ressemble à une mince tige de lumière bien droite, mais ce n’est pas tout à fait vrai : il a un endroit plus étroit que les autres, le <em>col</em>, et s’élargit lentement de part et d’autre. Près du col, il garde presque la même largeur ; loin de là, il s’élargit selon un petit angle fixe, comme un cône très étroit.</p>
<p>Une lentille peut resserrer le faisceau en une tache minuscule. Plus la tache est fine, plus le faisceau s’élargit vite derrière elle : un foyer très fin est donc toujours un foyer court. Les vrais lasers font un peu moins bien que le faisceau idéal ; un seul nombre, M², dit de combien.</p>`,
  es: r`<p>Un haz láser parece una varilla de luz fina y recta, pero no lo es del todo: tiene un punto más estrecho, la <em>cintura</em>, y se ensancha despacio a ambos lados. Cerca de la cintura mantiene casi la misma anchura; lejos, se abre con un pequeño ángulo fijo, como un cono muy estrecho.</p>
<p>Una lente puede concentrar el haz en una mancha diminuta. Cuanto más fina es la mancha, más deprisa vuelve a abrirse el haz detrás de ella, así que un foco muy fino es siempre un foco corto. Los láseres reales son algo peores que el haz ideal; un solo número, M², dice cuánto.</p>` },
// try 1
{ of: '86bec96c',
  de: r`Mach die <strong>Taille</strong> des Lasers zehnmal kleiner: Läuft der Strahl in der Ferne stärker oder schwächer auseinander?`,
  fr: r`Rendez le <strong>col</strong> du laser dix fois plus petit : loin de là, le faisceau s’élargit-il plus ou moins ?`,
  es: r`Haz la <strong>cintura</strong> del láser diez veces más pequeña: ¿se abre el haz más o menos a lo lejos?` },
// try 2
{ of: 'cd2d0097',
  de: r`Rücke die Linse <strong>weit vom Laser weg</strong> und beobachte den Fokus: Liegt er in der Brennweite der Linse?`,
  fr: r`Placez la lentille <strong>loin du laser</strong> et observez le foyer : se trouve-t-il à la distance focale de la lentille ?`,
  es: r`Coloca la lente <strong>lejos del láser</strong> y observa el foco: ¿está a la distancia focal de la lente?` },
// try 3
{ of: '0155aff8',
  de: r`Verkleinere den <strong>freien Radius</strong> der Linse auf den Radius des Strahls: Was erscheint rund um den fokussierten Fleck?`,
  fr: r`Réduisez le <strong>rayon utile</strong> de la lentille à celui du faisceau : qu’apparaît-il autour de la tache focalisée ?`,
  es: r`Reduce el <strong>radio útil</strong> de la lente al radio del propio haz: ¿qué aparece alrededor de la mancha enfocada?` },
// rule
{ of: 'c72c134b',
  de: r`\[z_R = \frac{\pi w_0^2}{\lambda},\qquad \theta = \frac{\lambda}{\pi w_0}\]
<p>Die Taille \(w_0\) eines Strahls bestimmt beides: wie lange er schmal bleibt, die Rayleigh-Länge \(z_R\), und wie schnell er danach auseinanderläuft, den Halbwinkel \(\theta\). Ein Helium-Neon-Laser (633 nm) mit einer Taille von 0,5 mm bleibt über \(\pi(0{,}5\ \text{mm})^2/633\ \text{nm} = 1{,}24\) m schmal und weitet sich mit 0,40 mrad auf, bis zu einem Radius von 40 cm nach einem Kilometer. Auf eine Taille von 10 µm fokussiert hat dasselbe Licht eine Rayleigh-Länge von nur 0,5 mm.</p>`,
  fr: r`\[z_R = \frac{\pi w_0^2}{\lambda},\qquad \theta = \frac{\lambda}{\pi w_0}\]
<p>Le col \(w_0\) d’un faisceau fixe à la fois la distance sur laquelle il reste étroit, la longueur de Rayleigh \(z_R\), et la vitesse à laquelle il s’élargit ensuite, le demi-angle \(\theta\). Un laser hélium-néon (633 nm) dont le col mesure 0,5 mm reste étroit sur \(\pi(0{,}5\ \text{mm})^2/633\ \text{nm} = 1{,}24\) m et s’élargit de 0,40 mrad, jusqu’à un rayon de 40 cm à un kilomètre. Focalisée sur un col de 10 µm, la même lumière n’a plus qu’une longueur de Rayleigh de 0,5 mm.</p>`,
  es: r`\[z_R = \frac{\pi w_0^2}{\lambda},\qquad \theta = \frac{\lambda}{\pi w_0}\]
<p>La cintura \(w_0\) de un haz fija a la vez cuánto tiempo se mantiene estrecho, la longitud de Rayleigh \(z_R\), y con qué rapidez se abre después, el semiángulo \(\theta\). Un láser de helio-neón (633 nm) con una cintura de 0,5 mm se mantiene estrecho a lo largo de \(\pi(0{,}5\ \text{mm})^2/633\ \text{nm} = 1{,}24\) m y se abre a 0,40 mrad, hasta un radio de 40 cm a un kilómetro. Enfocada a una cintura de 10 µm, la misma luz tiene una longitud de Rayleigh de solo 0,5 mm.</p>` },
// rule, limits
{ of: '461b8885',
  de: r`Bei einem echten Laser wird \(\lambda\) mit seiner Strahlqualität \(M^2\) multipliziert (1 für einen perfekten Strahl, 1,1–1,5 für gute Laser, viel mehr für Diodenlaser und Multimode-Laser). Die Gesetze gelten in der paraxialen Näherung, für Flecke, die viel größer sind als die Wellenlänge. Eine freie Linsenöffnung von weniger als etwa 1,5 Strahlradien fügt durch Beugung deutliche Ringe hinzu, die die Gaußschen Gesetze nicht beschreiben.`,
  fr: r`Pour un laser réel, on multiplie \(\lambda\) par sa qualité de faisceau \(M^2\) (1 pour un faisceau parfait, 1,1–1,5 pour de bons lasers, bien plus pour les diodes et les lasers multimodes). Les lois valent dans l’approximation paraxiale, pour des taches bien plus grandes que la longueur d’onde ; une ouverture utile de lentille inférieure à environ 1,5 rayon de faisceau ajoute des anneaux de diffraction visibles que les lois gaussiennes ne décrivent pas.`,
  es: r`Para un láser real, multiplica \(\lambda\) por su calidad de haz \(M^2\) (1 para un haz perfecto, 1,1–1,5 para buenos láseres, mucho más para diodos y láseres multimodo). Las leyes valen en la aproximación paraxial, para manchas mucho mayores que la longitud de onda; una apertura útil de la lente menor que unos 1,5 radios del haz añade anillos de difracción apreciables que las leyes gaussianas no describen.` },
// theory, title
{ of: '9e359ae8',
  de: 'Der Gauß-Strahl und sein q-Parameter',
  fr: 'Le faisceau gaussien et son paramètre q',
  es: 'El haz gaussiano y su parámetro q' },
// theory
{ of: 'd96f971e',
  de: r`<div class="theory-cols"><div>
<h3>Eine Lösung der paraxialen Wellengleichung</h3>
<p>Das Feld \(E = u(x, y, z)\,e^{ikz}\) eines Strahls ändert sich entlang \(z\) nur langsam, also erfüllt \(u\) die paraxiale Wellengleichung \(\nabla_\perp^2 u + 2ik\,\partial_z u = 0\). Ihre einfachste Lösung behält in jeder Entfernung ein Gauß-Profil:</p>
\[u = \frac{w_0}{w(z)}\exp\!\left(-\frac{r^2}{w(z)^2}\right)\exp\!\left(\frac{ikr^2}{2R(z)} - i\psi(z)\right),\]
\[w(z) = w_0\sqrt{1 + (z/z_R)^2},\quad R(z) = z\left(1 + (z_R/z)^2\right),\quad \psi(z) = \arctan\frac{z}{z_R}.\]
<p>Die Wellenfronten sind in der Taille eben, bei \(z = \pm z_R\) am stärksten gekrümmt und weit entfernt kugelförmig mit der Taille als Mittelpunkt. Die Gouy-Phase \(\psi\) verschiebt die Welle beim Durchgang durch einen Fokus um eine halbe Periode, \(\pi\). Das ist einer der Gründe, warum die Moden eines Laserresonators gerade die Frequenzen haben, die sie haben.</p>
<h3>Der komplexe Strahlparameter</h3>
<p>Breite und Krümmung lassen sich zu \(1/q = 1/R - i\lambda/\pi w^2\) zusammenfassen, und ein Strahl hat im Abstand \(z\) hinter seiner Taille \(q = z + iz_R\). Eine Linse und eine freie Strecke wirken auf \(q\) genau so, wie ihre Strahltransfermatrix auf Höhe und Winkel eines Strahls wirkt, \(q' = (Aq + B)/(Cq + D)\) (Kogelnik und Li 1966). Eine dünne Linse der Brennweite \(f\) im Abstand \(s\) von der Taille legt die neue Taille auf</p>
\[\frac{1}{s + z_R^2/(s - f)} + \frac{1}{s'} = \frac1f\]
<p>(Self 1983). Das ist die Linsengleichung, in der \(s\) durch \(s + z_R^2/(s-f)\) ersetzt ist. Die Taille liegt hinter der Brennebene, wenn die Linse mehr als eine Brennweite von der Taille des Lasers entfernt steht, und die Verschiebung ist am größten, wenn \(s - f \approx z_R\) ist.</p>
</div><div>
<h3>Strahlqualität</h3>
<p>Ein echter Laserstrahl läuft schneller auseinander als der ideale mit gleicher Taille. Seine Breite, über das zweite Moment definiert, folgt weiterhin \(w(z)\), mit \(z_R = \pi w_0^2/M^2\lambda\) und \(\theta = M^2\lambda/\pi w_0\). Der Strahl verhält sich wie ein idealer Gauß-Strahl der Taille \(w_0/M\), sein eingebetteter Gauß-Strahl, \(M\)-fach vergrößert (Siegman). Es gilt \(M^2 \ge 1\), und das Produkt aus Taille und Winkel, \(w_0\theta = M^2\lambda/\pi\), liegt fest: Keine Linse kann es verbessern.</p>
<h3>Die Probe: das Fresnel-Integral</h3>
<p>Die Seite berechnet den Fleck unabhängig davon. Der Strahl kommt mit der Breite \(w\) und dem Wellenfrontradius \(R\) an der Linse an, durchläuft deren freien Radius \(a\) und ihre Phase \(-k\rho^2/2f\) und breitet sich um \(z\) weiter aus:</p>
\[U(r) = \frac{k}{iz}e^{ikr^2/2z}\int_0^a e^{-\rho^2/w^2}\,e^{i\frac k2\rho^2\left(\frac1z + \frac1R - \frac1f\right)}J_0\!\left(\frac{kr\rho}{z}\right)\rho\,d\rho.\]
<p>In \(q = \rho^2\) ist die Phase linear, und jeder Schritt wird exakt integriert. Bei weiter Öffnung stimmt der berechnete \(1/e^2\)-Radius in jeder geprüften Ebene auf \(10^{-4}\) mit dem Gesetz des \(q\)-Parameters überein. Eine enge Blende schneidet die Ausläufer der Gauß-Kurve ab: Der Fokus wächst dann auf das Airy-Muster der Blende zu, mit dessen Ringen.</p>
<h3>Näherungen</h3>
<p>Paraxiale skalare Optik, dünne Linsen ohne Aberrationen, ein Strahl mit einer einzigen Wellenlänge. Für \(M^2 > 1\) wird die Form des eingebetteten Gauß-Strahls gezeigt; echte Multimode-Strahlen sind flacher oder zerklüftet.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Une solution de l’équation d’onde paraxiale</h3>
<p>Le champ \(E = u(x, y, z)\,e^{ikz}\) d’un faisceau varie lentement le long de \(z\), donc \(u\) obéit à l’équation d’onde paraxiale \(\nabla_\perp^2 u + 2ik\,\partial_z u = 0\). Sa solution la plus simple garde un profil gaussien à toute distance :</p>
\[u = \frac{w_0}{w(z)}\exp\!\left(-\frac{r^2}{w(z)^2}\right)\exp\!\left(\frac{ikr^2}{2R(z)} - i\psi(z)\right),\]
\[w(z) = w_0\sqrt{1 + (z/z_R)^2},\quad R(z) = z\left(1 + (z_R/z)^2\right),\quad \psi(z) = \arctan\frac{z}{z_R}.\]
<p>Les fronts d’onde sont plans au col, les plus courbés en \(z = \pm z_R\) et sphériques, centrés sur le col, au loin. La phase de Gouy \(\psi\) décale l’onde d’une demi-période, \(\pi\), au passage par un foyer : c’est l’une des raisons pour lesquelles les modes d’un résonateur laser ont les fréquences qu’ils ont.</p>
<h3>Le paramètre complexe du faisceau</h3>
<p>Largeur et courbure se combinent en \(1/q = 1/R - i\lambda/\pi w^2\), et un faisceau à la distance \(z\) derrière son col a \(q = z + iz_R\). Une lentille et un espace libre agissent sur \(q\) exactement comme leur matrice de transfert agit sur la hauteur et l’angle d’un rayon, \(q' = (Aq + B)/(Cq + D)\) (Kogelnik et Li 1966). Une lentille mince de focale \(f\), à la distance \(s\) du col, place le nouveau col en</p>
\[\frac{1}{s + z_R^2/(s - f)} + \frac{1}{s'} = \frac1f\]
<p>(Self 1983), c’est-à-dire l’équation des lentilles minces où \(s\) est remplacé par \(s + z_R^2/(s-f)\). Le col se forme au-delà du plan focal quand la lentille est à plus d’une focale du col du laser, et le décalage est maximal quand \(s - f \approx z_R\).</p>
</div><div>
<h3>Qualité de faisceau</h3>
<p>Un vrai faisceau laser s’élargit plus vite que le faisceau idéal de même col. Sa largeur, définie par le moment d’ordre deux, suit toujours \(w(z)\), avec \(z_R = \pi w_0^2/M^2\lambda\) et \(\theta = M^2\lambda/\pi w_0\) : le faisceau se comporte comme une gaussienne idéale de col \(w_0/M\), sa gaussienne incorporée, agrandie \(M\) fois (Siegman). On a \(M^2 \ge 1\), et le produit du col et de l’angle, \(w_0\theta = M^2\lambda/\pi\), est fixe : aucune lentille ne peut l’améliorer.</p>
<h3>La vérification : l’intégrale de Fresnel</h3>
<p>La page calcule la tache de façon indépendante. Le faisceau arrive sur la lentille avec la largeur \(w\) et le rayon de front d’onde \(R\), traverse le rayon utile \(a\) de la lentille et sa phase \(-k\rho^2/2f\), puis se propage encore sur \(z\) :</p>
\[U(r) = \frac{k}{iz}e^{ikr^2/2z}\int_0^a e^{-\rho^2/w^2}\,e^{i\frac k2\rho^2\left(\frac1z + \frac1R - \frac1f\right)}J_0\!\left(\frac{kr\rho}{z}\right)\rho\,d\rho.\]
<p>En \(q = \rho^2\), la phase est linéaire et chaque pas est intégré exactement ; avec une large ouverture, le rayon à \(1/e^2\) calculé s’accorde avec la loi du paramètre \(q\) à \(10^{-4}\) près dans chaque plan vérifié. Une ouverture étroite coupe les ailes de la gaussienne : le foyer s’élargit alors vers la figure d’Airy de l’ouverture, avec ses anneaux.</p>
<h3>Approximations</h3>
<p>Optique scalaire paraxiale, lentilles minces sans aberration, faisceau d’une seule longueur d’onde. Pour \(M^2 > 1\), la forme montrée est celle de la gaussienne incorporée ; les vrais faisceaux multimodes sont plus plats ou irréguliers.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Una solución de la ecuación de onda paraxial</h3>
<p>El campo \(E = u(x, y, z)\,e^{ikz}\) de un haz varía despacio a lo largo de \(z\), así que \(u\) obedece la ecuación de onda paraxial \(\nabla_\perp^2 u + 2ik\,\partial_z u = 0\). Su solución más sencilla conserva un perfil gaussiano a cualquier distancia:</p>
\[u = \frac{w_0}{w(z)}\exp\!\left(-\frac{r^2}{w(z)^2}\right)\exp\!\left(\frac{ikr^2}{2R(z)} - i\psi(z)\right),\]
\[w(z) = w_0\sqrt{1 + (z/z_R)^2},\quad R(z) = z\left(1 + (z_R/z)^2\right),\quad \psi(z) = \arctan\frac{z}{z_R}.\]
<p>Los frentes de onda son planos en la cintura, alcanzan su máxima curvatura en \(z = \pm z_R\) y, muy lejos, son esféricos y centrados en la cintura. La fase de Gouy \(\psi\) desplaza la onda medio periodo, \(\pi\), al pasar por un foco: es una de las razones por las que los modos de un resonador láser tienen las frecuencias que tienen.</p>
<h3>El parámetro complejo del haz</h3>
<p>La anchura y la curvatura se combinan en \(1/q = 1/R - i\lambda/\pi w^2\), y un haz a una distancia \(z\) detrás de su cintura tiene \(q = z + iz_R\). Una lente y un tramo libre actúan sobre \(q\) exactamente igual que su matriz de transferencia actúa sobre la altura y el ángulo de un rayo, \(q' = (Aq + B)/(Cq + D)\) (Kogelnik y Li 1966). Una lente delgada de distancia focal \(f\), a la distancia \(s\) de la cintura, sitúa la nueva cintura en</p>
\[\frac{1}{s + z_R^2/(s - f)} + \frac{1}{s'} = \frac1f\]
<p>(Self 1983), que es la ecuación de la lente delgada con \(s\) sustituida por \(s + z_R^2/(s-f)\). La cintura cae más allá del plano focal cuando la lente está a más de una distancia focal de la cintura del láser, y el desplazamiento es máximo cuando \(s - f \approx z_R\).</p>
</div><div>
<h3>Calidad de haz</h3>
<p>Un haz láser real se abre más deprisa que el ideal con la misma cintura. Su anchura, definida por el segundo momento, sigue cumpliendo \(w(z)\), con \(z_R = \pi w_0^2/M^2\lambda\) y \(\theta = M^2\lambda/\pi w_0\): el haz se comporta como un haz gaussiano ideal de cintura \(w_0/M\), su gaussiana embebida, ampliado \(M\) veces (Siegman). Se cumple \(M^2 \ge 1\), y el producto de cintura y ángulo, \(w_0\theta = M^2\lambda/\pi\), es fijo: ninguna lente puede mejorarlo.</p>
<h3>La comprobación: la integral de Fresnel</h3>
<p>La página calcula la mancha de forma independiente. El haz llega a la lente con anchura \(w\) y radio del frente de onda \(R\), atraviesa el radio útil \(a\) de la lente y su fase \(-k\rho^2/2f\), y sigue propagándose una distancia \(z\):</p>
\[U(r) = \frac{k}{iz}e^{ikr^2/2z}\int_0^a e^{-\rho^2/w^2}\,e^{i\frac k2\rho^2\left(\frac1z + \frac1R - \frac1f\right)}J_0\!\left(\frac{kr\rho}{z}\right)\rho\,d\rho.\]
<p>En \(q = \rho^2\) la fase es lineal y cada paso se integra de forma exacta; con una apertura amplia, el radio a \(1/e^2\) calculado coincide con la ley del parámetro \(q\) hasta \(10^{-4}\) en todos los planos comprobados. Una apertura estrecha corta las alas de la gaussiana: el foco crece entonces hacia el patrón de Airy de la apertura, con sus anillos.</p>
<h3>Aproximaciones</h3>
<p>Óptica escalar paraxial, lentes delgadas sin aberraciones, un haz de una sola longitud de onda. Para \(M^2 > 1\) se muestra la forma de la gaussiana embebida; los haces multimodo reales son más planos o irregulares.</p>
</div></div>` },
];
