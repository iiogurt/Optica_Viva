// Laser guide stars & the cone effect: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '237aec4f',
  de: r`<p>Adaptive Optik misst, wie die Luft das Licht eines Sterns ablenkt, und verformt Hunderte Male pro Sekunde einen Spiegel, um das rückgängig zu machen. Zum Messen braucht sie einen hellen Stern, und über den größten Teil des Himmels steht keiner in der Nähe. Also machen Sternwarten sich einen: Ein Laser lässt hoch oben einen kleinen Fleck leuchten, in einer Schicht aus Natriumatomen 90 km über uns oder tiefer in der Luft.</p>
<p>Dieser künstliche Stern ist nicht unendlich weit entfernt. Sein Licht erreicht das Teleskop als Kegel, der nach oben hin schmaler wird. Eine hoch gelegene Zone turbulenter Luft durchquert es deshalb auf einer kleineren Fläche als das Sternenlicht, als sähe man durch ein kleineres Fenster. Die Korrektur stimmt dann nicht ganz, und zwar umso weniger, je größer das Teleskop ist und je tiefer der Laserfleck liegt.</p>`,
  fr: r`<p>L’optique adaptative mesure comment l’air dévie la lumière d’une étoile et déforme un miroir des centaines de fois par seconde pour annuler cet effet. Il lui faut une étoile brillante à mesurer, et sur la plus grande partie du ciel il n’y en a aucune à proximité. Les observatoires en fabriquent donc une : un laser allume une petite tache en altitude, dans une couche d’atomes de sodium à 90 km au-dessus de nous, ou plus bas dans l’air.</p>
<p>Cette étoile artificielle n’est pas infiniment loin. Sa lumière forme un cône entre elle et le télescope : elle traverse donc une zone turbulente élevée par une surface plus petite que ne le fait la lumière de l’étoile, comme si l’on regardait par une fenêtre plus petite. La correction est alors un peu fausse, et d’autant plus que le télescope est grand et que le laser est bas.</p>`,
  es: r`<p>La óptica adaptativa mide cómo desvía el aire la luz de una estrella y deforma un espejo cientos de veces por segundo para deshacer ese efecto. Necesita una estrella brillante que medir, y en la mayor parte del cielo no hay ninguna cerca. Así que los observatorios fabrican una: un láser enciende una pequeña mancha en lo alto, en una capa de átomos de sodio a 90 km sobre nosotros, o más abajo, en el aire.</p>
<p>Esa estrella artificial no está infinitamente lejos. Su luz llega al telescopio formando un cono, de modo que atraviesa una zona alta de aire turbulento por una superficie menor que la luz de la estrella, como si se mirara por una ventana más pequeña. La corrección es entonces un poco errónea, más cuanto mayor es el telescopio y más bajo está el láser.</p>` },
// try 1
{ of: '42dfb401',
  de: r`Hole den Laser von der Natriumschicht (90 km) auf <strong>15 km</strong> herunter, wie bei einem Rayleigh-Laser: Wie viel Schärfe geht verloren?`,
  fr: r`Faites descendre le laser de la couche de sodium (90 km) à <strong>15 km</strong>, comme un laser Rayleigh : combien de netteté perd-on ?`,
  es: r`Baja el láser de la capa de sodio (90 km) a <strong>15 km</strong>, como un láser Rayleigh: ¿cuánta nitidez se pierde?` },
// try 2
{ of: 'bfece11a',
  de: r`Mache das Teleskop <strong>fünfmal so groß</strong>, mit demselben Laser: Wird der Kegeleffekt wichtiger oder unwichtiger?`,
  fr: r`Rendez le télescope <strong>cinq fois plus grand</strong> avec le même laser : l’effet de cône compte-t-il plus ou moins ?`,
  es: r`Haz el telescopio <strong>cinco veces más grande</strong> con el mismo láser: ¿importa más o menos el efecto cono?` },
// try 3
{ of: '364d5722',
  de: r`Verlege die <strong>gesamte Turbulenz in Bodennähe</strong>: Kommt es dann noch darauf an, wie hoch der Laser ist?`,
  fr: r`Placez <strong>toute la turbulence près du sol</strong> : l’altitude du laser compte-t-elle encore ?`,
  es: r`Pon <strong>toda la turbulencia cerca del suelo</strong>: ¿sigue importando a qué altura está el láser?` },
// rule
{ of: '028ce53b',
  de: r`\[\sigma^2 = \left(\frac{D}{d_0}\right)^{5/3}\]
<p>Der Kegeleffekt wächst mit dem Teleskopdurchmesser \(D\) wie \(D^{5/3}\). Der Maßstab ist ein Durchmesser \(d_0\), der von der Höhe des Lasers abhängt und davon, wie viel Turbulenz weit oben liegt. Mit einem \(r_0\) von 15 cm, 40 % der Turbulenz in 10 km Höhe und einem Natriumlaser bei 90 km beträgt \(d_0\) bei 1,65 µm etwa 12 m: Ein 8-m-Teleskop behält, wenn nur dieser Effekt wirkt, ein Strehl-Verhältnis nahe 0,6, ein 40-m-Teleskop fast nichts, es sei denn, es benutzt mehrere Laser.</p>`,
  fr: r`\[\sigma^2 = \left(\frac{D}{d_0}\right)^{5/3}\]
<p>L’effet de cône croît avec le diamètre du télescope \(D\) comme \(D^{5/3}\), rapporté à un diamètre \(d_0\) fixé par l’altitude du laser et par la part de turbulence située en altitude. Avec un \(r_0\) de 15 cm, 40 % de la turbulence à 10 km d’altitude et un laser à sodium à 90 km, \(d_0\) vaut environ 12 m à 1,65 µm : avec ce seul effet, un télescope de 8 m garde un rapport de Strehl voisin de 0,6, et un de 40 m presque rien, à moins d’utiliser plusieurs lasers.</p>`,
  es: r`\[\sigma^2 = \left(\frac{D}{d_0}\right)^{5/3}\]
<p>El efecto cono crece con el diámetro del telescopio \(D\) como \(D^{5/3}\), en relación con un diámetro \(d_0\) que fijan la altura del láser y la cantidad de turbulencia que hay en lo alto. Con un \(r_0\) de 15 cm, el 40 % de la turbulencia a 10 km de altura y un láser de sodio a 90 km, \(d_0\) es de unos 12 m a 1,65 µm: solo con este efecto, un telescopio de 8 m conserva una razón de Strehl cercana a 0,6, y uno de 40 m casi nada, a menos que use varios láseres.</p>` },
// rule, limits
{ of: '99709e3d',
  de: 'Für einen einzelnen Laser und eine Atmosphäre aus zwei Schichten. In Wirklichkeit gibt es Turbulenz in vielen Höhen, und die Natriumschicht selbst ist mehrere Kilometer dick und bewegt sich. Mehrere Laser rund um das Bildfeld (Lasertomografie) messen die hohen Schichten aus mehreren Richtungen und beseitigen den Kegeleffekt weitgehend. Außerdem kann ein Laser die Gesamtneigung nicht messen; dafür braucht man weiterhin einen schwachen natürlichen Stern.',
  fr: 'Pour un seul laser et une atmosphère à deux couches. Les profils réels ont de la turbulence à de nombreuses altitudes, et la couche de sodium elle-même a plusieurs kilomètres d’épaisseur et se déplace. Plusieurs lasers autour du champ (tomographie laser) mesurent les couches hautes depuis plusieurs directions et suppriment en grande partie l’effet de cône. En outre, un laser ne peut pas mesurer l’inclinaison d’ensemble : pour cela, il faut toujours une étoile naturelle, même faible.',
  es: 'Para un solo láser y una atmósfera de dos capas. Los perfiles reales tienen turbulencia a muchas alturas, y la propia capa de sodio tiene varios kilómetros de espesor y se mueve. Varios láseres alrededor del campo (tomografía láser) miden las capas altas desde varias direcciones y eliminan en gran parte el efecto cono. Además, un láser no puede medir la inclinación global, así que para eso sigue haciendo falta una estrella natural débil.' },
// theory, title
{ of: 'a49d2c6a',
  de: 'Der Kegeleffekt aus der Strukturfunktion',
  fr: 'L’effet de cône à partir de la fonction de structure',
  es: 'El efecto cono a partir de la función de estructura' },
// theory
{ of: '23014616',
  de: r`<div class="theory-cols"><div>
<h3>Kegel und Zylinder</h3>
<p>Das Licht eines unendlich fernen Sterns durchquert jede Schicht in einem Zylinder, der so breit ist wie das Teleskop. Das Licht eines Leitsterns in der Höhe \(H\) durchquert eine Schicht in der Höhe \(h\) in einer Scheibe, die um den Faktor \(\alpha = 1 - h/H\) geschrumpft ist. Fügt die Schicht die Phase \(\varphi\) hinzu, so trägt das Sternenlicht am Punkt \(\mathbf x\) der Teleskopöffnung \(\varphi(\mathbf x)\), das Laserlicht \(\varphi(\alpha\mathbf x)\), und die vom Laser geführte adaptive Optik hinterlässt den Fehler</p>
\[e(\mathbf x) = \varphi(\mathbf x) - \varphi(\alpha\mathbf x).\]
<p>Die Verkippung kann der Laser nicht messen: Sein Licht läuft durch dieselbe Luft hinauf und herunter, die scheinbare Position des Flecks verrät sie also nicht; sie misst ein natürlicher Stern. Deshalb werden Piston und Verkippung abgezogen. Für Kolmogorow-Turbulenz, \(D_\varphi(r) = 6{,}88\,(r/r_0)^{5/3}\), ist die restliche Varianz ein vierfaches Integral der Strukturfunktion:</p>
\[\sigma^2 = \frac{1}{2A^2}\iint D_e(\mathbf x, \mathbf y) + \frac1A\sum_{k=x,y}\frac{\tfrac12\iint Z_k(\mathbf x)Z_k(\mathbf y)\,D_e(\mathbf x, \mathbf y)}{\int Z_k^2},\]
<p>mit \(D_e(\mathbf x, \mathbf y) = -\tfrac12\sum_{ij} c_ic_j D_\varphi(P_i - P_j)\) über die vier Punkte \(\mathbf x, \alpha\mathbf x, \mathbf y, \alpha\mathbf y\) mit den Gewichten \(1, -1, -1, 1\) und mit den Verkippungen \(Z_k\). Die Seite integriert es nach der Monte-Carlo-Methode über Punktpaare in der Öffnung: \(\sigma^2 = 6{,}88\,F(\alpha)\,(D/r_0)^{5/3}\) für eine Schicht.</p>
</div><div>
<h3>Kontrollen</h3>
<p>Bei \(\alpha = 0\), also mit einem Laser genau in der Höhe der Schicht, ist der Fehler die gesamte Phase der Schicht. Das Integral ergibt dann \(1{,}032\,(D/r_0)^{5/3}\) nach Abzug des Pistons und \(0{,}133\,(D/r_0)^{5/3}\), wenn auch die Verkippung abgezogen ist; bei Noll sind es 1,0299 und 0,134. Für \(\alpha = 0{,}7\) und 0,3 ergeben zufällige Phasenschirme (dieselben wie in den Laboren der Seite zum Seeing) dieselbe Varianz, bis auf ihre Streuung von einigen Prozent.</p>
<h3>Warum Natrium, und warum mehrere Laser</h3>
<p>Je höher der Laser, desto näher liegt \(\alpha\) bei 1. Die mesosphärische Natriumschicht in etwa 90 km Höhe ist der höchste Ort, an dem ein Laser einen hellen Fleck erzeugen kann, indem er die Natriumatome bei 589 nm anregt (Foy und Labeyrie schlugen 1985 Laserleitsterne für die Astronomie vor). Laser, deren Licht an Luftmolekülen zurückgestreut wird (Rayleigh-Laser), sind billiger. Man fängt ihr Licht aber durch ein Zeitfenster nur aus 10–20 km Höhe auf, und dort ist der Kegeleffekt viel schlimmer. Weil \(\sigma^2 \propto D^{5/3}\) gilt, leistet derselbe Laser einem 8-m-Teleskop gute und einem 40-m-Teleskop schlechte Dienste: Extrem große Teleskope verwenden mehrere Laser und rekonstruieren die Turbulenz Schicht für Schicht.</p>
<h3>Näherungen</h3>
<p>Kolmogorow-Turbulenz (unendliche äußere Skala) in zwei dünnen Schichten; ein punktförmiger Laserfleck; ansonsten perfekte Korrektur (keine Anpassungs-, Verzögerungs- oder Rauschfehler); Strehl-Verhältnis aus \(e^{-\sigma^2}\).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Cône et cylindre</h3>
<p>La lumière d’une étoile à l’infini traverse chaque couche dans un cylindre aussi large que le télescope ; celle d’une étoile guide à l’altitude \(H\) traverse une couche à l’altitude \(h\) dans un disque réduit d’un facteur \(\alpha = 1 - h/H\). Si la couche ajoute la phase \(\varphi\), la lumière de l’étoile porte \(\varphi(\mathbf x)\) au point \(\mathbf x\) de l’ouverture, celle du laser \(\varphi(\alpha\mathbf x)\), et l’optique adaptative, guidée par le laser, laisse l’erreur</p>
\[e(\mathbf x) = \varphi(\mathbf x) - \varphi(\alpha\mathbf x).\]
<p>Le laser ne peut pas mesurer l’inclinaison : sa lumière monte et redescend à travers le même air, si bien que la position apparente de la tache ne la révèle pas ; c’est une étoile naturelle qui la mesure. On retire donc le piston et l’inclinaison. Pour une turbulence de Kolmogorov, \(D_\varphi(r) = 6{,}88\,(r/r_0)^{5/3}\), la variance restante est une intégrale quadruple de la fonction de structure :</p>
\[\sigma^2 = \frac{1}{2A^2}\iint D_e(\mathbf x, \mathbf y) + \frac1A\sum_{k=x,y}\frac{\tfrac12\iint Z_k(\mathbf x)Z_k(\mathbf y)\,D_e(\mathbf x, \mathbf y)}{\int Z_k^2},\]
<p>avec \(D_e(\mathbf x, \mathbf y) = -\tfrac12\sum_{ij} c_ic_j D_\varphi(P_i - P_j)\) sur les quatre points \(\mathbf x, \alpha\mathbf x, \mathbf y, \alpha\mathbf y\) affectés des poids \(1, -1, -1, 1\), et \(Z_k\) les inclinaisons. La page l’intègre par Monte-Carlo sur des paires de points de l’ouverture : \(\sigma^2 = 6{,}88\,F(\alpha)\,(D/r_0)^{5/3}\) pour une couche.</p>
</div><div>
<h3>Vérifications</h3>
<p>À \(\alpha = 0\), c’est-à-dire avec un laser à l’altitude même de la couche, l’erreur est toute la phase de la couche, et l’intégrale donne \(1{,}032\,(D/r_0)^{5/3}\) une fois le piston retiré et \(0{,}133\,(D/r_0)^{5/3}\) si l’on retire aussi l’inclinaison ; Noll donne 1,0299 et 0,134. Pour \(\alpha = 0{,}7\) et 0,3, des écrans de phase aléatoires (les mêmes que dans les laboratoires de la page consacrés au seeing) donnent la même variance, à leur dispersion de quelques pour cent près.</p>
<h3>Pourquoi le sodium, et pourquoi plusieurs lasers</h3>
<p>Plus le laser est haut, plus \(\alpha\) est proche de 1 : la couche de sodium mésosphérique, vers 90 km, est l’endroit le plus élevé où un laser puisse créer une tache brillante, en excitant les atomes de sodium à 589 nm (Foy et Labeyrie ont proposé en 1985 les étoiles laser pour l’astronomie). Les lasers rétrodiffusés par les molécules de l’air (lasers Rayleigh) sont moins chers, mais une fenêtre temporelle ne retient leur lumière qu’à 10–20 km d’altitude, où l’effet de cône est bien pire. Comme \(\sigma^2 \propto D^{5/3}\), le même laser sert bien un télescope de 8 m et mal un télescope de 40 m : les télescopes extrêmement grands utilisent plusieurs lasers et reconstruisent la turbulence couche par couche.</p>
<h3>Approximations</h3>
<p>Turbulence de Kolmogorov (échelle externe infinie) en deux couches minces ; tache laser ponctuelle ; correction parfaite par ailleurs (pas d’erreur d’ajustement, de retard d’asservissement ni de bruit) ; rapport de Strehl d’après \(e^{-\sigma^2}\).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Cono y cilindro</h3>
<p>La luz de una estrella en el infinito atraviesa cada capa en un cilindro tan ancho como el telescopio; la de una estrella guía a la altura \(H\) atraviesa una capa a la altura \(h\) en un disco reducido por un factor \(\alpha = 1 - h/H\). Si la capa añade la fase \(\varphi\), la luz de la estrella lleva \(\varphi(\mathbf x)\) en el punto \(\mathbf x\) de la apertura, la del láser \(\varphi(\alpha\mathbf x)\), y la óptica adaptativa, guiada por el láser, deja el error</p>
\[e(\mathbf x) = \varphi(\mathbf x) - \varphi(\alpha\mathbf x).\]
<p>El láser no puede medir la inclinación: su luz sube y baja por el mismo aire, así que la posición aparente de la mancha no la revela; la mide una estrella natural. Por eso se quitan el pistón y la inclinación. Para la turbulencia de Kolmogórov, \(D_\varphi(r) = 6{,}88\,(r/r_0)^{5/3}\), la varianza restante es una integral cuádruple de la función de estructura:</p>
\[\sigma^2 = \frac{1}{2A^2}\iint D_e(\mathbf x, \mathbf y) + \frac1A\sum_{k=x,y}\frac{\tfrac12\iint Z_k(\mathbf x)Z_k(\mathbf y)\,D_e(\mathbf x, \mathbf y)}{\int Z_k^2},\]
<p>con \(D_e(\mathbf x, \mathbf y) = -\tfrac12\sum_{ij} c_ic_j D_\varphi(P_i - P_j)\) sobre los cuatro puntos \(\mathbf x, \alpha\mathbf x, \mathbf y, \alpha\mathbf y\) con pesos \(1, -1, -1, 1\), y \(Z_k\) las inclinaciones. La página la integra por Monte Carlo sobre pares de puntos de la apertura: \(\sigma^2 = 6{,}88\,F(\alpha)\,(D/r_0)^{5/3}\) para una capa.</p>
</div><div>
<h3>Comprobaciones</h3>
<p>Con \(\alpha = 0\), es decir, con un láser a la altura de la propia capa, el error es toda la fase de la capa, y la integral da \(1{,}032\,(D/r_0)^{5/3}\) al quitar el pistón y \(0{,}133\,(D/r_0)^{5/3}\) al quitar también la inclinación; Noll da 1,0299 y 0,134. Para \(\alpha = 0{,}7\) y 0,3, las pantallas de fase aleatorias (las mismas que en los laboratorios de la página dedicados al seeing) dan la misma varianza, salvo su variación estadística de unos pocos puntos porcentuales.</p>
<h3>Por qué sodio y por qué varios láseres</h3>
<p>Cuanto más alto está el láser, más se acerca \(\alpha\) a 1: la capa de sodio mesosférica, a unos 90 km, es el lugar más alto en el que un láser puede crear una mancha brillante, excitando los átomos de sodio a 589 nm (Foy y Labeyrie propusieron en 1985 las estrellas guía láser para la astronomía). Los láseres retrodispersados por las moléculas del aire (láseres Rayleigh) son más baratos, pero una ventana temporal solo recoge su luz a 10–20 km de altura, donde el efecto cono es mucho peor. Como \(\sigma^2 \propto D^{5/3}\), el mismo láser sirve bien a un telescopio de 8 m y mal a uno de 40 m: los telescopios extremadamente grandes usan varios láseres y reconstruyen la turbulencia capa a capa.</p>
<h3>Aproximaciones</h3>
<p>Turbulencia de Kolmogórov (escala externa infinita) en dos capas finas; mancha láser puntual; corrección perfecta por lo demás (sin errores de ajuste, de retardo del servo ni de ruido); razón de Strehl a partir de \(e^{-\sigma^2}\).</p>
</div></div>` },
];
