// Zoom lenses: moving groups: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'c95d3b2f',
  de: r`<p>Ein Zoomobjektiv ändert seine Brennweite von Weitwinkel bis Tele, ohne dass man es wechseln muss. In seinem Inneren gleiten Linsengruppen den Tubus entlang: Eine Gruppe, der <em>Variator</em>, verändert die Vergrößerung. Eine zweite, der <em>Kompensator</em>, folgt einem genau geformten, gekrümmten Schlitz (einer <em>Steuerkurve</em>), damit das Bild auf dem Sensor die ganze Zeit scharf bleibt.</p>
<p>Ein Zoom, der beim Zoomen scharf bleibt, heißt <em>parfokal</em>. Film- und Fernsehkameras brauchen das, damit man während der Aufnahme zoomen kann. Bei billigeren „Varifokal“-Objektiven wandert der Fokus, und man muss nachfokussieren.</p>`,
  fr: r`<p>Un zoom change de focale, du grand-angle au téléobjectif, sans qu’on ait à changer d’objectif. À l’intérieur, des groupes de lentilles coulissent le long du fût : l’un, le <em>variateur</em>, change le grandissement, et un second, le <em>compensateur</em>, suit une rainure courbe soigneusement taillée (une <em>came</em>) pour que l’image reste nette sur le capteur tout le temps.</p>
<p>Un zoom qui reste net pendant qu’on zoome est dit <em>parfocal</em> ; les caméras de cinéma et de télévision en ont besoin pour pouvoir zoomer pendant une prise. Les objectifs « varifocaux », moins chers, laissent la mise au point dériver, et il faut la refaire.</p>`,
  es: r`<p>Un objetivo zoom cambia su distancia focal, de gran angular a teleobjetivo, sin tener que cambiar de objetivo. En su interior, unos grupos de lentes se deslizan a lo largo del barril: uno, el <em>variador</em>, cambia el aumento, y otro, el <em>compensador</em>, sigue una ranura curva de forma muy precisa (una <em>leva</em>) para que la imagen se mantenga nítida en el sensor todo el tiempo.</p>
<p>Un zoom que se mantiene enfocado mientras se mueve se llama <em>parafocal</em>; las cámaras de cine y televisión lo necesitan para poder hacer zoom durante una toma. Los objetivos «varifocales», más baratos, dejan que el enfoque se desplace y hay que volver a enfocar.</p>` },
// try 1
{ of: 'a8c8c1ae',
  de: r`Lass den Zoom laufen und beobachte den <strong>Kompensator</strong>: Bewegt er sich gleichmäßig in eine Richtung, wie der Variator?`,
  fr: r`Lancez le zoom et observez le <strong>compensateur</strong> : avance-t-il régulièrement dans un seul sens, comme le variateur ?`,
  es: r`Pon en marcha el zoom y observa el <strong>compensador</strong>: ¿se mueve de manera uniforme en un solo sentido, como el variador?` },
// try 2
{ of: 'b1164037',
  de: r`Schiebe den Kompensator <strong>100 µm neben seine Kurve</strong>: Wird das Bild bei jeder Brennweite unscharf oder nur bei manchen? Stelle ihn dann <strong>fest</strong>.`,
  fr: r`Écartez le compensateur de <strong>100 µm de sa came</strong> : l’image est-elle molle à toutes les focales, ou seulement à certaines ? Puis <strong>bloquez-le</strong>.`,
  es: r`Desvía el compensador <strong>100 µm de su leva</strong>: ¿la imagen se ablanda en todas las focales o solo en algunas? Después, <strong>bloquéalo</strong>.` },
// try 3
{ of: '626f4800',
  de: r`Sieh dir die <strong>Eintrittspupille</strong> bei 30 mm und bei 100 mm an, bei fester Blendenzahl: Warum muss die Frontlinse so groß sein?`,
  fr: r`Regardez la <strong>pupille d’entrée</strong> à 30 mm et à 100 mm, à nombre d’ouverture fixe : pourquoi la lentille frontale doit-elle être si grande ?`,
  es: r`Mira la <strong>pupila de entrada</strong> a 30 mm y a 100 mm con el número f fijo: ¿por qué tiene que ser tan grande la lente frontal?` },
// rule
{ of: '8ae66892',
  de: r`\[f = M\,f_4,\qquad N = \frac{f}{D_\text{EP}} = \frac{f_4}{D_\text{stop}}\]
<p>Die drei vorderen Gruppen bilden ein Fernrohr mit einstellbarer Vergrößerung M vor einem festen 50-mm-Grundobjektiv: M von 0,6 bis 2,1 ergibt 30–106 mm. Die Aperturblende sitzt im Grundobjektiv. Deshalb bleibt die Blendenzahl gleich, während die Eintrittspupille mit M wächst: Bei 100 mm und f/2,8 ist sie 36 mm breit. Darum brauchen Telezooms große Frontlinsen.</p>`,
  fr: r`\[f = M\,f_4,\qquad N = \frac{f}{D_\text{EP}} = \frac{f_4}{D_\text{stop}}\]
<p>Les trois groupes avant forment une lunette de grossissement réglable M devant un groupe principal fixe de 50 mm : M de 0,6 à 2,1 donne 30 à 106 mm. Le diaphragme d’ouverture se trouve dans le groupe principal ; le nombre d’ouverture reste donc le même pendant que la pupille d’entrée grandit avec M : à 100 mm et f/2,8, elle mesure 36 mm de large. C’est pourquoi les zooms de longue focale ont besoin de grandes lentilles frontales.</p>`,
  es: r`\[f = M\,f_4,\qquad N = \frac{f}{D_\text{EP}} = \frac{f_4}{D_\text{stop}}\]
<p>Los tres grupos delanteros forman un telescopio de aumento ajustable M delante de un grupo principal fijo de 50 mm: M de 0,6 a 2,1 da 30–106 mm. El diafragma de apertura está en el grupo principal, así que el número f no cambia mientras la pupila de entrada crece con M: a 100 mm y f/2,8 mide 36 mm de ancho. Por eso los telezooms necesitan lentes frontales grandes.</p>` },
// rule, limits
{ of: '396cb608',
  de: 'Dünne Gruppen, paraxial durchgerechnet (ohne Aberrationen, die sich bei echten Zooms mit der Brennweite ändern und deren Konstruktion bestimmen); Objekt im Unendlichen, das Fokussieren mit G1 ist also nicht modelliert; die gerade Kurve verbindet die Endpunkte der exakten Kurve. Echte Zooms haben 10–25 Linsen in 4–6 Gruppen, oft mit mehr als einem Kompensator, schwimmenden Gruppen und Innenfokussierung.',
  fr: 'Groupes minces tracés en approximation paraxiale (sans aberrations ; dans les vrais zooms, elles changent avec la focale et dominent la conception) ; objet à l’infini, donc la mise au point par G1 n’est pas modélisée ; la came droite relie les extrémités de la came exacte. Les vrais zooms ont 10 à 25 lentilles en 4 à 6 groupes, avec souvent plus d’un compensateur, des groupes flottants et une mise au point interne.',
  es: 'Grupos delgados trazados en aproximación paraxial (sin aberraciones, que en los zooms reales cambian con la distancia focal y dominan su diseño); objeto en el infinito, así que no se modela el enfoque con G1; la leva recta une los extremos de la leva exacta. Los zooms reales tienen 10–25 elementos en 4–6 grupos, a menudo con más de un compensador, grupos flotantes y enfoque interno.' },
// theory, title
{ of: '8547b0e3',
  de: 'Wie ein Zoomobjektiv scharf bleibt',
  fr: 'Comment un zoom garde sa mise au point',
  es: 'Cómo mantiene el enfoque un zoom' },
// theory
{ of: 'cd65980c',
  de: r`<div class="theory-cols"><div>
<h3>Der afokale Zoom</h3>
<p>Die Frontgruppe G1 erzeugt in ihrem Brennpunkt ein Bild eines fernen Objekts. Der negative Variator G2 bildet es noch einmal ab, mit einem Abbildungsmaßstab, der sich beim Verschieben von G2 ändert. Der Kompensator G3 steht so, dass dieses Bild in seiner vorderen Brennebene liegt; das Licht, das G3 verlässt, ist also wieder parallel. G1–G3 bilden ein Fernrohr mit der Winkelvergrößerung M, und das feste Grundobjektiv G4 erzeugt das endgültige Bild im Abstand seiner eigenen Brennweite dahinter: \(f = M f_4\), und das Bild bewegt sich nie. Der Weg des Kompensators ist keine Gerade: Hier bewegt er sich am kurzen Ende schnell und bleibt am langen Ende fast stehen (bei vielen Konstruktionen kehrt er sogar um). Der Schlitz im Tubus muss deshalb mit genau dieser Kurve gefräst werden (mechanisch kompensierter Zoom; Clark 1973).</p>
<h3>Konstante Lichtstärke</h3>
<p>Sitzt die Blende in G4, so ist ihr von vorn gesehenes Bild, die Eintrittspupille, M-mal so groß wie die Blende. Die Blendenzahl \(f/D_\text{EP} = f_4/D_\text{stop}\) ändert sich beim Zoomen daher nicht. Zooms mit der Blende in einer beweglichen Gruppe verlieren am langen Ende Licht (Zooms mit variabler Lichtstärke).</p>
</div><div>
<h3>Parfokal und varifokal</h3>
<p>Folgt der Kompensator nicht der exakten Kurve, so ist das Licht hinter G3 nicht mehr parallel, und das Bild wandert vom Sensor weg. Eine gerade Kurve durch die richtigen Endpositionen lässt dazwischen einen Fehler übrig, und ein festgestellter Kompensator zerstört die Schärfe völlig. Varifokalobjektive nehmen das Wandern hin und werden nach dem Zoomen nachfokussiert; Zooms für Kino und Fernsehen müssen innerhalb der bildseitigen Schärfentiefe ±N·c parfokal sein.</p>
<h3>Optische Kompensation</h3>
<p>Frühe Zooms bewegten zwei miteinander verbundene Gruppen auf einem Schlitten (optisch kompensiert). Damit stimmte der Fokus nur an wenigen Punkten; erst Steuerkurven machten eine präzise Kompensation praktikabel (Kingslake 1960).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le zoom afocal</h3>
<p>Le groupe avant G1 forme à son foyer l’image d’un objet lointain. Le variateur négatif G2 reprend cette image avec un grandissement qui change quand G2 coulisse ; le compensateur G3 est placé de façon que l’image ainsi formée se trouve dans son plan focal objet, si bien que la lumière qui sort de G3 est de nouveau parallèle. G1 à G3 forment une lunette de grossissement angulaire M, et le groupe principal fixe G4 forme l’image finale derrière lui, à une distance égale à sa propre focale : \(f = M f_4\), et l’image ne bouge jamais. La trajectoire du compensateur n’est pas une droite : ici, il se déplace vite côté grand-angle et s’arrête presque côté téléobjectif (dans bien des formules, il repart même en arrière). La rainure de came du fût doit donc être usinée selon cette courbe (zoom à compensation mécanique ; Clark 1973).</p>
<h3>Ouverture constante</h3>
<p>Avec le diaphragme dans G4, son image vue de l’avant, la pupille d’entrée, mesure M fois le diaphragme, et le nombre d’ouverture \(f/D_\text{EP} = f_4/D_\text{stop}\) ne change donc pas quand on zoome. Les zooms dont le diaphragme est dans un groupe mobile perdent de la lumière côté téléobjectif (zooms à ouverture variable).</p>
</div><div>
<h3>Parfocal et varifocal</h3>
<p>Si le compensateur ne suit pas la came exacte, la lumière qui sort de G3 n’est plus parallèle et l’image quitte le capteur : une came droite passant par les bonnes positions extrêmes laisse une erreur entre les deux, et un compensateur bloqué ruine complètement la mise au point. Les objectifs varifocaux acceptent cette dérive, et l’on refait la mise au point après avoir zoomé ; les zooms de cinéma et de télévision doivent être parfocaux dans les limites de la profondeur de foyer, ±N·c.</p>
<h3>Compensation optique</h3>
<p>Les premiers zooms déplaçaient deux groupes solidaires sur un même coulisseau (compensation optique), ce qui ne gardait la mise au point juste qu’en quelques points ; les cames ont rendu possible une compensation précise (Kingslake 1960).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El zoom afocal</h3>
<p>El grupo frontal G1 forma en su foco la imagen de un objeto lejano. El variador negativo G2 vuelve a formar esa imagen con un aumento que cambia al deslizarse G2; el compensador G3 se coloca de modo que esta nueva imagen quede en su plano focal anterior, y la luz que sale de G3 vuelve a ser paralela. G1–G3 forman un telescopio de aumento angular M, y el grupo principal fijo G4 forma la imagen final detrás de él, a su propia distancia focal: \(f = M f_4\), y la imagen no se mueve nunca. El recorrido del compensador no es una recta: aquí se mueve deprisa en el extremo angular y casi se detiene en el extremo tele (en muchos diseños incluso retrocede), así que la ranura de la leva en el barril tiene que mecanizarse con esa curva (zoom de compensación mecánica; Clark 1973).</p>
<h3>Apertura constante</h3>
<p>Con el diafragma en G4, su imagen vista desde delante, la pupila de entrada, mide M veces lo que el diafragma, de modo que el número f \(f/D_\text{EP} = f_4/D_\text{stop}\) no cambia al hacer zoom. Los zooms con el diafragma en un grupo móvil pierden luz en el extremo tele (zooms de apertura variable).</p>
</div><div>
<h3>Parafocal y varifocal</h3>
<p>Si el compensador no sigue la leva exacta, la luz que sale de G3 deja de ser paralela y la imagen se aparta del sensor: una leva recta que pasa por las posiciones extremas correctas deja un error entre ellas, y un compensador bloqueado arruina el enfoque por completo. Los objetivos varifocales aceptan ese desplazamiento y se vuelven a enfocar después de hacer zoom; los zooms de cine y televisión tienen que ser parafocales dentro de la profundidad de foco, ±N·c.</p>
<h3>Compensación óptica</h3>
<p>Los primeros zooms movían dos grupos unidos sobre un mismo carro (compensación óptica), lo que solo mantenía el enfoque correcto en unos pocos puntos; las levas hicieron viable una compensación precisa (Kingslake 1960).</p>
</div></div>` },
];
