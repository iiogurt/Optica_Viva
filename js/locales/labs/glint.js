// Phase angle & sun glint: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '4d7f01da',
  de: r`<p>Der <em>Phasenwinkel</em> ist der Winkel, den auf einem Planeten oder Mond die Richtung zur Sonne und die Richtung zu uns bilden. Bei 0° sehen wir ihn voll beleuchtet (Vollmond), bei 90° halb, nahe 180° nur als schmale Sichel.</p>
<p>Wie die Helligkeit abnimmt, hängt von der Oberfläche ab. Eine matte Wolkendecke wird zum Rand hin sanft dunkler. Staubiger Mondboden nicht: Der Vollmond sieht aus wie eine flache Scheibe, und seine Helligkeit fällt mit der Phase viel schneller ab, weil seine raue Oberfläche ihre eigenen Schatten nur verbirgt, wenn die Sonne hinter uns steht. Wasser ist dunkel, außer dort, wo es die Sonne spiegelt: ein Glitzern, dessen Größe verrät, wie rau die Wellen sind.</p>`,
  fr: r`<p>L’<em>angle de phase</em> est l’angle formé, sur une planète ou une lune, entre la direction du Soleil et la nôtre. À 0°, on la voit entièrement éclairée (pleine Lune) ; à 90°, à moitié ; près de 180°, il ne reste qu’un mince croissant.</p>
<p>La façon dont la luminosité baisse dépend de la surface. Une couche de nuages mate s’assombrit doucement vers le bord. Le sol lunaire poussiéreux, non : la pleine Lune ressemble à un disque plat, et sa luminosité baisse bien plus vite avec la phase, car sa surface rugueuse ne cache ses propres ombres que lorsque le Soleil est derrière nous. L’eau est sombre, sauf là où elle reflète le Soleil : un reflet dont la taille révèle à quel point les vagues sont agitées.</p>`,
  es: r`<p>El <em>ángulo de fase</em> es el ángulo que forman, en un planeta o una luna, la dirección del Sol y la nuestra. A 0° lo vemos totalmente iluminado (luna llena); a 90°, iluminado a medias; cerca de 180°, solo un fino creciente.</p>
<p>Cómo disminuye el brillo depende de la superficie. Una capa de nubes mate se oscurece suavemente hacia el borde. El suelo lunar polvoriento no: la luna llena parece un disco plano, y su brillo cae mucho más deprisa con la fase, porque su superficie rugosa solo esconde sus propias sombras cuando el Sol está detrás de nosotros. El agua es oscura, salvo donde refleja el Sol: un destello cuyo tamaño revela lo agitadas que están las olas.</p>` },
// try 1
{ of: '6fe510bb',
  de: r`Verschiebe den <strong>Phasenwinkel</strong> beim Mond von 0° auf 90°: Rate, wie viel dunkler der Halbmond ist als der Vollmond, und prüfe es dann.`,
  fr: r`Faites passer l’<strong>angle de phase</strong> de 0° à 90° pour la Lune : devinez combien la demi-Lune est moins lumineuse que la pleine Lune, puis vérifiez.`,
  es: r`Lleva el <strong>ángulo de fase</strong> de 0° a 90° con la Luna: adivina cuánto menos brilla la media luna que la luna llena y luego compruébalo.` },
// try 2
{ of: 'b448e5a9',
  de: r`Wähle den <strong>Ozean</strong> und gehe zu einer schmalen Sichel: Warum wird der Planet wieder heller?`,
  fr: r`Choisissez l’<strong>océan</strong> et allez jusqu’à un mince croissant : pourquoi la planète redevient-elle plus lumineuse ?`,
  es: r`Elige el <strong>océano</strong> y ve hasta un creciente fino: ¿por qué el planeta vuelve a brillar más?` },
// try 3
{ of: 'b7b7fd0c',
  de: r`Erhöhe die <strong>Windgeschwindigkeit</strong>: Wird das Glitzern heller oder nur größer?`,
  fr: r`Augmentez la <strong>vitesse du vent</strong> : le reflet devient-il plus lumineux, ou seulement plus grand ?`,
  es: r`Aumenta la <strong>velocidad del viento</strong>: ¿el destello se hace más brillante o solo más grande?` },
// rule
{ of: '402f3e15',
  de: r`\[\Phi_L(\alpha) = \frac{\sin\alpha + (\pi-\alpha)\cos\alpha}{\pi}, \qquad \sigma^2 = 0{,}003 + 0{,}00512\,U\]
<p>Eine matte Kugel in halber Phase (α = 90°) sendet \(1/\pi = 32\%\) ihres Lichts bei voller Phase aus; der echte Mond nur etwa 9 %, das sind 2,6 Größenklassen weniger. Ein Meer bei 7 m/s Wind hat \(\sigma^2 = 0{,}039\), eine RMS-Neigung von 11°; steht die Sonne 30° vom Zenit, so erreicht das Glitzern einen Reflexionsfaktor von höchstens etwa 0,19 (das Zehnfache der 0,02 des Meeres selbst) und ist bei halber Höhe etwa 40° breit.</p>`,
  fr: r`\[\Phi_L(\alpha) = \frac{\sin\alpha + (\pi-\alpha)\cos\alpha}{\pi}, \qquad \sigma^2 = 0{,}003 + 0{,}00512\,U\]
<p>Une sphère mate à demi-phase (α = 90°) renvoie \(1/\pi = 32\%\) de sa lumière de pleine phase ; la vraie Lune, environ 9 % seulement, soit 2,6 magnitudes de moins. Une mer sous un vent de 7 m/s a \(\sigma^2 = 0{,}039\), une pente RMS de 11° ; avec le Soleil à 30° du zénith, le reflet culmine à une réflectance d’environ 0,19 (dix fois les 0,02 propres à la mer) et sa largeur à mi-hauteur est d’environ 40°.</p>`,
  es: r`\[\Phi_L(\alpha) = \frac{\sin\alpha + (\pi-\alpha)\cos\alpha}{\pi}, \qquad \sigma^2 = 0{,}003 + 0{,}00512\,U\]
<p>Una esfera mate en media fase (α = 90°) envía el \(1/\pi = 32\%\) de su luz de fase llena; la Luna real, solo alrededor del 9 %, es decir, 2,6 magnitudes menos. Un mar con viento de 7 m/s tiene \(\sigma^2 = 0{,}039\), una pendiente RMS de 11°; con el Sol a 30° del cenit, el destello alcanza una reflectancia máxima de alrededor de 0,19 (diez veces el 0,02 propio del mar) y mide unos 40° de ancho a media altura.</p>` },
// rule, limits
{ of: 'be5e17bb',
  de: 'Die Phasenkurven gelten für Kugeln aus einem einzigen Material, ohne Atmosphäre, Randeffekte oder Rauheit; die gemessene Mondkurve (Allen) gilt für 0–150°. Das Neigungsgesetz von Cox & Munk ist hier isotrop (echte Meere sind entlang des Windes rauer) und vernachlässigt die gegenseitige Abschattung der Wellenfacetten bei streifendem Blick, Schaum und das Licht aus der Tiefe; die Insel und die Eigenfarbe des Meeres dienen der Veranschaulichung. Jedes Bild ist auf seinen eigenen hellsten Punkt belichtet.',
  fr: 'Les courbes de phase valent pour des sphères d’un seul matériau, sans atmosphère, effets de bord ni rugosité ; la courbe lunaire mesurée (Allen) est valable de 0 à 150°. La loi des pentes de Cox & Munk est isotrope ici (les vraies mers sont plus rugueuses dans le sens du vent) et ignore l’ombrage mutuel des facettes aux angles rasants, l’écume et la lumière venue de sous la surface ; l’île et la couleur propre de la mer sont illustratives. Chaque image est exposée pour son propre point le plus lumineux.',
  es: 'Las curvas de fase son para esferas de un solo material, sin atmósfera, efectos de limbo ni rugosidad; la curva lunar medida (Allen) vale para 0–150°. La ley de pendientes de Cox & Munk es isótropa aquí (los mares reales son más rugosos en la dirección del viento) e ignora el sombreado entre facetas a ángulos rasantes, la espuma y la luz que viene de debajo de la superficie; la isla y el color propio del mar son ilustrativos. Cada imagen se expone para su propio punto más brillante.' },
// theory, title
{ of: '5f7d6248',
  de: 'Zurückgestreutes und gespiegeltes Licht',
  fr: 'Lumière rétrodiffusée et lumière réfléchie',
  es: 'Luz retrodispersada y luz reflejada' },
// theory
{ of: '932e4ac2',
  de: r`<div class="theory-cols"><div>
<h3>Phasenkurven</h3>
<p>Summiert man die Strahldichte aller sichtbaren Elemente einer Kugel, die unter dem Phasenwinkel \(\alpha\) beleuchtet wird, so erhält man ihre Phasenfunktion. Für das Lambertsche Gesetz lautet sie \(\Phi_L = [\sin\alpha + (\pi-\alpha)\cos\alpha]/\pi\) (Russell 1916). Dunkle, poröse Böden streuen das Licht nur einmal, \(L \propto \cos\theta_s/(\cos\theta_s+\cos\theta_v)\) (Lommel–Seeliger). Deshalb zeigt der Vollmond keine Randverdunkelung, und es folgt \(\Phi_{LS} = 1 - \sin\tfrac{\alpha}{2}\tan\tfrac{\alpha}{2}\ln\cot\tfrac{\alpha}{4}\). Der echte Mond fällt noch schneller ab: Seine Oberfläche ist auf allen Skalen rau, und seine eigenen Schatten sind sichtbar, außer wenn die Sonne genau hinter uns steht. Nahe \(\alpha = 0\) verbergen sie sich, und kohärente Rückstreuung kommt hinzu: der <em>Oppositionseffekt</em> (Hapke 2012).</p>
<h3>Astronomie</h3>
<p>Phasenkurven verraten Planetenforschern, wie rau und porös eine Oberfläche ist, und helfen, die Wolken oder Ozeane eines Exoplaneten an seinem reflektierten Licht zu erkennen. Eine Ozeanwelt wird zur Sichel hin heller, weil dort der Fresnel-Reflexionsgrad des Wassers gegen 1 ansteigt.</p>
</div><div>
<h3>Sonnenglitzern</h3>
<p>Cox &amp; Munk (1954) fotografierten das Glitzern aus einem Flugzeug über Hawaii und fanden, dass die Neigungen der Meeresoberfläche annähernd gaußverteilt sind, mit der Varianz \(\sigma^2 = 0{,}003 + 0{,}00512\,U\). Eine um \(\beta\) geneigte Facette spiegelt die Sonne zum Betrachter; aus der Wahrscheinlichkeitsdichte solcher Neigungen, dem Fresnel-Reflexionsgrad \(R(\omega)\) und der Änderung des Raumwinkels folgt \(r_g = \pi R\,p(\beta)/(4\cos\theta_s\cos\theta_v\cos^4\beta)\). Ruhige See ergibt ein kleines, intensives Glitzern; Wind zieht es zu einem breiten, schwächeren Fleck auseinander.</p>
<h3>In der Praxis</h3>
<p>Satelliten, die die Farbe des Ozeans messen, neigen sich vom Glitzern weg oder markieren und korrigieren es (Kay et al. 2009). Dasselbe Glitzern dient zur Messung der Windgeschwindigkeit und macht Ölteppiche sichtbar, weil sie die Wellen glätten.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Courbes de phase</h3>
<p>En sommant la luminance de tous les éléments visibles d’une sphère éclairée sous l’angle de phase \(\alpha\), on obtient sa fonction de phase. Pour la loi de Lambert, c’est \(\Phi_L = [\sin\alpha + (\pi-\alpha)\cos\alpha]/\pi\) (Russell 1916). Les sols sombres et poreux ne diffusent la lumière qu’une fois, \(L \propto \cos\theta_s/(\cos\theta_s+\cos\theta_v)\) (Lommel–Seeliger), ce qui laisse la pleine Lune sans assombrissement centre-bord et donne \(\Phi_{LS} = 1 - \sin\tfrac{\alpha}{2}\tan\tfrac{\alpha}{2}\ln\cot\tfrac{\alpha}{4}\). La vraie Lune faiblit encore plus vite : sa surface est rugueuse à toutes les échelles, et ses propres ombres se voient sauf quand le Soleil est juste derrière nous. Près de \(\alpha = 0\), elles se cachent et la rétrodiffusion cohérente s’y ajoute : c’est l’<em>effet d’opposition</em> (Hapke 2012).</p>
<h3>Astronomie</h3>
<p>Les courbes de phase indiquent aux planétologues si une surface est rugueuse et poreuse, et aident à déceler les nuages ou les océans d’une exoplanète dans sa lumière réfléchie. Un monde océanique devient plus lumineux vers le croissant, où la réflectance de Fresnel de l’eau monte vers 1.</p>
</div><div>
<h3>Reflet du Soleil</h3>
<p>Cox &amp; Munk (1954) ont photographié le reflet du Soleil depuis un avion au-dessus d’Hawaï et constaté que les pentes de la surface de la mer sont presque gaussiennes, de variance \(\sigma^2 = 0{,}003 + 0{,}00512\,U\). Une facette inclinée de \(\beta\) renvoie le Soleil vers l’observateur ; la densité de probabilité de telles inclinaisons, la réflectance de Fresnel \(R(\omega)\) et le changement d’angle solide donnent \(r_g = \pi R\,p(\beta)/(4\cos\theta_s\cos\theta_v\cos^4\beta)\). Une mer calme donne un reflet petit et intense ; le vent l’étale en une large tache plus pâle.</p>
<h3>En pratique</h3>
<p>Les satellites qui mesurent la couleur de l’océan s’inclinent pour éviter le reflet, ou bien le signalent et le corrigent (Kay et al. 2009) ; ce même reflet sert à mesurer la vitesse du vent et révèle les nappes de pétrole, qui apaisent les vagues.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Curvas de fase</h3>
<p>Al sumar la radiancia de todos los elementos visibles de una esfera iluminada con ángulo de fase \(\alpha\) se obtiene su función de fase. Para la ley de Lambert es \(\Phi_L = [\sin\alpha + (\pi-\alpha)\cos\alpha]/\pi\) (Russell 1916). Los suelos oscuros y porosos dispersan la luz una sola vez, \(L \propto \cos\theta_s/(\cos\theta_s+\cos\theta_v)\) (Lommel–Seeliger), lo que deja la luna llena sin oscurecimiento del limbo y da \(\Phi_{LS} = 1 - \sin\tfrac{\alpha}{2}\tan\tfrac{\alpha}{2}\ln\cot\tfrac{\alpha}{4}\). La Luna real se apaga aún más deprisa: su superficie es rugosa a todas las escalas, y sus propias sombras se ven salvo cuando el Sol está justo detrás de nosotros. Cerca de \(\alpha = 0\) se esconden y se suma la retrodispersión coherente: es el <em>efecto de oposición</em> (Hapke 2012).</p>
<h3>Astronomía</h3>
<p>Las curvas de fase indican a los científicos planetarios lo rugosa y porosa que es una superficie, y ayudan a encontrar las nubes o los océanos de un exoplaneta en su luz reflejada. Un mundo oceánico se vuelve más brillante hacia el creciente, donde la reflectancia de Fresnel del agua sube hacia 1.</p>
</div><div>
<h3>Destello solar</h3>
<p>Cox &amp; Munk (1954) fotografiaron el destello solar desde un avión sobre Hawái y hallaron que las pendientes de la superficie del mar son casi gaussianas, con una varianza \(\sigma^2 = 0{,}003 + 0{,}00512\,U\). Una faceta inclinada un ángulo \(\beta\) refleja el Sol hacia el observador; la densidad de probabilidad de esas inclinaciones, la reflectancia de Fresnel \(R(\omega)\) y el cambio de ángulo sólido dan \(r_g = \pi R\,p(\beta)/(4\cos\theta_s\cos\theta_v\cos^4\beta)\). Un mar en calma da un destello pequeño e intenso; el viento lo extiende en una mancha ancha y más tenue.</p>
<h3>En la práctica</h3>
<p>Los satélites que miden el color del océano se inclinan para evitar el destello, o bien lo marcan y lo corrigen (Kay et al. 2009); el mismo destello sirve para medir la velocidad del viento y delata las manchas de petróleo, que calman las olas.</p>
</div></div>` },
];
