// Sky colours & sunsets: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '3e935ed8',
  de: r`<p>Sonnenlicht ist weiß, aber die Luft streut nicht alle Farben gleich stark: Die Moleküle der Luft lenken blaues Licht etwa sechsmal so stark ab wie rotes. Wohin du auch schaust, abseits der Sonne siehst du dieses gestreute Licht, und darum ist der Himmel blau.</p>
<p>Steht die Sonne tief, durchquert ihr Licht dreißigmal so viel Luft, bevor es bei dir ankommt. Unterwegs wurde das meiste Blau aus dem Strahl herausgestreut. Deshalb wird die Sonne gelb, orange und rot, und ebenso die Wolken und der Dunst, die sie beleuchtet. Dunst streut alle Farben gleichmäßiger und macht den Himmel dadurch blasser und weißer.</p>`,
  fr: r`<p>La lumière du Soleil est blanche, mais l’air ne diffuse pas toutes les couleurs de la même façon : ses molécules renvoient de tous côtés la lumière bleue environ six fois plus que la rouge. Partout où vous regardez, hors du Soleil, vous voyez cette lumière diffusée : le ciel est donc bleu.</p>
<p>Quand le Soleil est bas, sa lumière traverse trente fois plus d’air avant de vous parvenir. En chemin, la plus grande partie du bleu a été diffusée hors du faisceau ; le Soleil devient donc jaune, orange puis rouge, tout comme les nuages et la brume qu’il éclaire. La brume diffuse toutes les couleurs plus également, ce qui rend le ciel plus pâle et plus blanc.</p>`,
  es: r`<p>La luz del Sol es blanca, pero el aire no dispersa todos los colores por igual: las moléculas del aire desvían la luz azul unas seis veces más que la roja. Mires donde mires, lejos del Sol, ves esa luz dispersada, y por eso el cielo es azul.</p>
<p>Cuando el Sol está bajo, su luz atraviesa treinta veces más aire antes de llegar a ti. Por el camino, la mayor parte del azul se ha dispersado fuera del haz, así que el Sol se vuelve amarillo, naranja y rojo, y lo mismo les pasa a las nubes y a la calima que ilumina. La calima dispersa todos los colores de manera más pareja, y eso vuelve el cielo más pálido y más blanco.</p>` },
// try 1
{ of: 'c735982a',
  de: r`Senke die <strong>Sonne</strong> von 60° bis zum Horizont: Wann wird die Sonne selbst orange?`,
  fr: r`Abaissez le <strong>Soleil</strong> de 60° jusqu’à l’horizon : quand le Soleil lui-même devient-il orange ?`,
  es: r`Baja el <strong>Sol</strong> desde 60° hasta el horizonte: ¿cuándo se vuelve naranja el propio Sol?` },
// try 2
{ of: '5080b341',
  de: r`Füge <strong>Dunst</strong> hinzu: Der Himmel wird nahe der Sonne weiß und der Sonnenuntergang röter. Warum stimmt beides?`,
  fr: r`Ajoutez de la <strong>brume</strong> : le ciel blanchit près du Soleil et le coucher de Soleil rougit. Pourquoi les deux sont-ils vrais ?`,
  es: r`Añade <strong>calima</strong>: el cielo se vuelve blanco cerca del Sol y la puesta de Sol, más roja. ¿Por qué son ciertas ambas cosas?` },
// try 3
{ of: '746108b5',
  de: r`Stelle die Sonne 3° unter den Horizont und schau <strong>von der Sonne weg</strong>: Ein blaugraues Band steigt vom Horizont auf, darüber ein rosafarbenes. Das blaugraue Band ist der Schatten der Erde selbst.`,
  fr: r`Placez le Soleil 3° sous l’horizon et regardez <strong>dos au Soleil</strong> : une bande gris-bleu s’élève de l’horizon, surmontée d’une bande rose. La bande gris-bleu est l’ombre de la Terre elle-même.`,
  es: r`Pon el Sol 3° bajo el horizonte y mira <strong>lejos del Sol</strong>: una banda gris azulada se alza desde el horizonte, con otra rosada encima. La banda gris azulada es la sombra de la propia Tierra.` },
// rule
{ of: '475621eb',
  de: r`\[\beta_R \propto \lambda^{-4}:\quad \frac{\beta_R(450)}{\beta_R(700)} \approx 6\]
<p>Moleküle streuen Licht mit einer Stärke proportional zu \(1/\lambda^4\). Blau wird also etwa sechsmal so stark gestreut wie Rot, und ein klarer Himmel ist blau. Senkrecht nach oben schwächt die Luft grünes Licht um etwa 9 % (eine optische Dicke von 0,097). Bei Sonnenuntergang durchquert das Licht etwa 38-mal so viel Luft, was weniger als 3 % des Grüns, fast nichts vom Blau und bis zu einem Viertel des Rots übrig lässt: Die Sonne wird orange und rot.</p>`,
  fr: r`\[\beta_R \propto \lambda^{-4}:\quad \frac{\beta_R(450)}{\beta_R(700)} \approx 6\]
<p>Les molécules diffusent la lumière avec une intensité proportionnelle à \(1/\lambda^4\) : le bleu est donc diffusé environ six fois plus que le rouge, et un ciel clair est bleu. À la verticale, l’air affaiblit la lumière verte d’environ 9 % (une épaisseur optique de 0,097) ; au coucher du Soleil, la lumière traverse environ 38 fois plus d’air, ce qui laisse moins de 3 % du vert, presque rien du bleu et jusqu’à un quart du rouge : le Soleil devient orange et rouge.</p>`,
  es: r`\[\beta_R \propto \lambda^{-4}:\quad \frac{\beta_R(450)}{\beta_R(700)} \approx 6\]
<p>Las moléculas dispersan la luz con una intensidad proporcional a \(1/\lambda^4\), así que el azul se dispersa unas seis veces más que el rojo y un cielo despejado es azul. En vertical, el aire atenúa la luz verde alrededor de un 9 % (un espesor óptico de 0,097); en la puesta de Sol, la luz atraviesa unas 38 veces más aire, lo que deja menos del 3 % del verde, casi nada del azul y hasta una cuarta parte del rojo: el Sol se vuelve naranja y rojo.</p>` },
// rule, limits
{ of: 'b2fda63a',
  de: 'Gezählt wird nur Licht, das ein einziges Mal gestreut wurde. Dadurch geraten der Himmel nahe dem Horizont und der Dämmerungshimmel zu dunkel (am echten Himmel trägt Mehrfachstreuung dort 20–50 % zusätzlich bei). Der Dunst besteht aus einer einzigen, einheitlichen Teilchensorte, die Ozonbande hat eine einfache Form, und die Refraktion (die die untergehende Sonne um ein halbes Grad anhebt) ist weggelassen.',
  fr: 'Seule la lumière diffusée une fois est comptée, ce qui rend trop sombres le ciel près de l’horizon et le ciel crépusculaire (dans un ciel réel, la diffusion multiple y ajoute 20–50 %). La brume est faite d’un seul type de particules, la bande de l’ozone a une forme simple, et la réfraction (qui relève le Soleil couchant d’un demi-degré) est négligée.',
  es: 'Solo se cuenta la luz dispersada una vez, lo que deja demasiado oscuros el cielo cercano al horizonte y el cielo crepuscular (en los cielos reales, la dispersión múltiple añade ahí un 20–50 %). La calima es de un único tipo uniforme de partícula, la banda del ozono tiene una forma sencilla, y la refracción (que eleva medio grado el Sol poniente) se omite.' },
// theory, title
{ of: 'd3362ac7',
  de: 'Streuung in der Atmosphäre',
  fr: 'La diffusion dans l’atmosphère',
  es: 'La dispersión en la atmósfera' },
// theory
{ of: '3b89375e',
  de: r`<div class="theory-cols"><div>
<h3>Rayleigh-Streuung</h3>
<p>Ein Molekül, das viel kleiner ist als die Wellenlänge, strahlt wie ein winziger Dipol, den das Feld des Lichts antreibt. Sein Streuquerschnitt ist \(\sigma = \frac{8\pi^3(n^2-1)^2}{3N^2\lambda^4}F_K\), mit der Brechzahl der Luft \(n(\lambda)\) (Peck &amp; Reeder 1972), der Teilchendichte \(N\) und dem King-Faktor \(F_K = (6+3\rho)/(6-7\rho) = 1{,}048\) für die Anisotropie der Moleküle (\(\rho = 0{,}0279\)). Die Winkelverteilung ist \(\frac{3}{16\pi}(1+\cos^2\theta)\). Die Luftsäule über dem Meeresspiegel enthält \(P_0/(mg) = 2{,}15\times10^{29}\) Moleküle pro m²; senkrecht nach oben beträgt die optische Dicke bei 550 nm also 0,097 (Bucholtz 1995).</p>
<h3>Dunst und Ozon</h3>
<p>Aerosole streuen gleichmäßiger über das Spektrum, \(\beta \propto \lambda^{-\alpha}\) mit dem Ångström-Exponenten \(\alpha\) zwischen etwa 0 (Wolkentröpfchen, Staub) und 2 (Rauch), und überwiegend nach vorn (Henyey-Greenstein, \(g = 0{,}76\)): der weiße Schein um die Sonne. Ozon absorbiert in der Chappuis-Bande, zwar schwach, aber auf einem langen Weg: Steht die Sonne unter dem Horizont, entfernt es oranges Licht und hält den Zenit in der Dämmerung blau (Hulburt 1953).</p>
</div><div>
<h3>Die Strahldichte des Himmels</h3>
<p>Für jede Richtung summiert das Labor entlang der Sichtlinie durch eine kugelförmige Atmosphäre (Erdradius 6371 km; die Moleküle nehmen mit einer Skalenhöhe von 8,4 km ab, der Dunst mit 1,2 km)</p>
\[L(\lambda) = \int \big[\beta_R\rho_R P_R(\theta) + \beta_M\rho_M P_M(\theta)\big]\,e^{-\tau_\text{Sun}(s)-\tau_\text{eye}(s)}\,ds,\]
<p>bei acht Wellenlängen, gewichtet mit dem Spektrum der Sonne (ein Schwarzer Körper von 5778 K) und den CIE-Spektralwertfunktionen. Steht die Sonne unter dem Horizont, so liegen hohe Punkte der Sichtlinie noch im Sonnenlicht, während sich die Luft in Bodennähe im Erdschatten befindet. Beim Blick von der Sonne weg zeigt sich das als das dunkle Band des Erdschattens mit dem rosafarbenen Venusgürtel darüber.</p>
<h3>Luftmasse</h3>
<p>Die Luft, die das Sonnenlicht durchquert, bezogen auf den senkrechten Weg, ist über einer flachen Erde \(1/\cos z\), bleibt über einer runden aber am Horizont endlich. Das Labor integriert sie (34 am Horizont, ohne Refraktion); die Formel von Kasten &amp; Young, die mit Refraktion angepasst wurde, ergibt 38.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Diffusion de Rayleigh</h3>
<p>Une molécule bien plus petite que la longueur d’onde rayonne comme un minuscule dipôle entraîné par le champ de la lumière. Sa section efficace de diffusion est \(\sigma = \frac{8\pi^3(n^2-1)^2}{3N^2\lambda^4}F_K\), avec l’indice de l’air \(n(\lambda)\) (Peck &amp; Reeder 1972), la densité de molécules \(N\) et le facteur de King \(F_K = (6+3\rho)/(6-7\rho) = 1{,}048\) pour l’anisotropie des molécules (\(\rho = 0{,}0279\)). La répartition angulaire est \(\frac{3}{16\pi}(1+\cos^2\theta)\). La colonne d’air au-dessus du niveau de la mer contient \(P_0/(mg) = 2{,}15\times10^{29}\) molécules par m² ; à la verticale, l’épaisseur optique à 550 nm est donc de 0,097 (Bucholtz 1995).</p>
<h3>Brume et ozone</h3>
<p>Les aérosols diffusent de façon plus égale sur le spectre, \(\beta \propto \lambda^{-\alpha}\), avec un exposant d’Ångström \(\alpha\) compris entre environ 0 (gouttelettes de nuage, poussières) et 2 (fumée), et surtout vers l’avant (Henyey-Greenstein, \(g = 0{,}76\)) : c’est la lueur blanche autour du Soleil. L’ozone absorbe dans la bande de Chappuis, faiblement mais sur un long trajet : quand le Soleil est sous l’horizon, il retire la lumière orange et garde bleu le zénith crépusculaire (Hulburt 1953).</p>
</div><div>
<h3>La luminance du ciel</h3>
<p>Pour chaque direction, le laboratoire somme, le long de la ligne de visée à travers une atmosphère sphérique (rayon terrestre de 6371 km, molécules décroissant avec une hauteur d’échelle de 8,4 km, brume de 1,2 km),</p>
\[L(\lambda) = \int \big[\beta_R\rho_R P_R(\theta) + \beta_M\rho_M P_M(\theta)\big]\,e^{-\tau_\text{Sun}(s)-\tau_\text{eye}(s)}\,ds,\]
<p>à huit longueurs d’onde, pondérées par le spectre du Soleil (un corps noir de 5778 K) et par les fonctions colorimétriques CIE. Quand le Soleil est sous l’horizon, les points élevés de la ligne de visée sont encore éclairés par le Soleil, tandis que l’air proche du sol est dans l’ombre de la Terre : dos au Soleil, cela se voit comme la bande sombre de l’ombre de la Terre, surmontée de la ceinture de Vénus rose.</p>
<h3>Masse d’air</h3>
<p>L’air traversé par la lumière du Soleil, rapporté au trajet vertical, vaut \(1/\cos z\) au-dessus d’une Terre plate, mais reste fini à l’horizon au-dessus d’une Terre ronde : le laboratoire l’intègre (34 à l’horizon, sans réfraction) ; la formule de Kasten &amp; Young, ajustée avec la réfraction, donne 38.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Dispersión de Rayleigh</h3>
<p>Una molécula mucho más pequeña que la longitud de onda radia como un diminuto dipolo impulsado por el campo de la luz. Su sección eficaz de dispersión es \(\sigma = \frac{8\pi^3(n^2-1)^2}{3N^2\lambda^4}F_K\), con el índice del aire \(n(\lambda)\) (Peck &amp; Reeder 1972), la densidad numérica \(N\) y el factor de King \(F_K = (6+3\rho)/(6-7\rho) = 1{,}048\) para la anisotropía de las moléculas (\(\rho = 0{,}0279\)). La distribución angular es \(\frac{3}{16\pi}(1+\cos^2\theta)\). La columna de aire sobre el nivel del mar contiene \(P_0/(mg) = 2{,}15\times10^{29}\) moléculas por m², así que en vertical el espesor óptico a 550 nm es 0,097 (Bucholtz 1995).</p>
<h3>Calima y ozono</h3>
<p>Los aerosoles dispersan de manera más pareja a lo largo del espectro, \(\beta \propto \lambda^{-\alpha}\), con el exponente de Ångström \(\alpha\) entre alrededor de 0 (gotitas de nube, polvo) y 2 (humo), y sobre todo hacia delante (Henyey-Greenstein, \(g = 0{,}76\)): el resplandor blanco alrededor del Sol. El ozono absorbe en la banda de Chappuis, débilmente pero a lo largo de un camino largo: cuando el Sol está bajo el horizonte, elimina la luz naranja y mantiene azul el cenit del crepúsculo (Hulburt 1953).</p>
</div><div>
<h3>La radiancia del cielo</h3>
<p>Para cada dirección, el laboratorio suma, a lo largo de la línea de visión a través de una atmósfera esférica (radio terrestre de 6371 km; las moléculas disminuyen con una altura de escala de 8,4 km y la calima, de 1,2 km),</p>
\[L(\lambda) = \int \big[\beta_R\rho_R P_R(\theta) + \beta_M\rho_M P_M(\theta)\big]\,e^{-\tau_\text{Sun}(s)-\tau_\text{eye}(s)}\,ds,\]
<p>a ocho longitudes de onda, ponderadas con el espectro del Sol (un cuerpo negro de 5778 K) y las funciones de igualación de color de la CIE. Con el Sol bajo el horizonte, los puntos altos de la línea de visión siguen iluminados por el Sol mientras el aire cercano al suelo está en la sombra de la Tierra: al mirar lejos del Sol, esto se ve como la banda oscura de la sombra de la Tierra con el Cinturón de Venus, rosado, encima.</p>
<h3>Masa de aire</h3>
<p>El aire que atraviesa la luz del Sol, respecto al trayecto vertical, es \(1/\cos z\) sobre una Tierra plana, pero permanece finito en el horizonte sobre una redonda: el laboratorio lo integra (34 en el horizonte, sin refracción); la fórmula de Kasten &amp; Young, ajustada con refracción, da 38.</p>
</div></div>` },
];
