// Camera shake & stabilisation: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'e314fceb',
  de: r`<p>Niemand hält eine Kamera völlig ruhig. Hände driften und zittern mit ungefähr einem Grad pro Sekunde, und während der Belichtung verschmiert jeder Bildpunkt entlang dieser Bewegung. Je länger die Belichtung und je stärker das Objektiv vergrößert, desto länger die Spur.</p>
<p>Daraus folgt die alte Regel: Aus der Hand sollte die Verschlusszeit nicht länger sein als eins geteilt durch die Brennweite, also 1/50 s bei einem 50-mm-Objektiv. <strong>Bildstabilisatoren</strong> messen die Bewegung mit winzigen Kreiselsensoren (Gyroskopen) und verschieben eine Linse oder den Sensor, um sie auszugleichen. Das erlaubt um mehrere Blendenstufen längere Belichtungen, aber nicht beliebig lange.</p>`,
  fr: r`<p>Personne ne tient un appareil photo parfaitement immobile. Les mains dérivent et tremblent à raison d’environ un degré par seconde, et pendant la pose chaque point de l’image s’étale le long de ce mouvement. Plus la pose est longue et plus l’objectif grossit, plus la traînée s’allonge.</p>
<p>D’où la vieille règle : à main levée, le temps de pose ne devrait pas dépasser un divisé par la focale, par exemple 1/50 s avec un 50 mm. Les <strong>stabilisateurs d’image</strong> mesurent le mouvement avec de minuscules gyroscopes et déplacent une lentille de l’objectif ou le capteur pour le compenser ; on y gagne plusieurs crans de pose supplémentaires, mais pas à l’infini.</p>`,
  es: r`<p>Nadie sostiene una cámara del todo quieta. Las manos derivan y tiemblan a razón de aproximadamente un grado por segundo, y durante la exposición cada punto de la imagen se corre a lo largo de ese movimiento. Cuanto más larga es la exposición y más amplía el objetivo, más larga es la estela.</p>
<p>De ahí la vieja regla: a pulso, el tiempo de obturación no debería ser mayor que uno dividido por la distancia focal, por ejemplo 1/50 s con un objetivo de 50 mm. Los <strong>estabilizadores de imagen</strong> miden el movimiento con giroscopios diminutos y mueven una lente del objetivo o el sensor para compensarlo; con ello se ganan varios pasos más de exposición, pero no sin límite.</p>` },
// try 1
{ of: 'd6cec89e',
  de: 'Suche ohne Stabilisierung die längste Verschlusszeit, die noch scharf ist, erst bei 50 mm, dann bei 200 mm.',
  fr: 'Sans stabilisation, trouvez la vitesse d’obturation la plus lente qui reste nette à 50 mm, puis à 200 mm.',
  es: 'Sin estabilización, busca la velocidad de obturación más lenta que aún da una foto nítida a 50 mm, y luego a 200 mm.' },
// try 2
{ of: '4b97b579',
  de: r`Schalte die <strong>Bildstabilisierung</strong> ein und lies den Gewinn in Blendenstufen ab. Erhöhe dann das Rauschen des Kreisels und sieh zu, wie der Gewinn schrumpft.`,
  fr: r`Activez la <strong>Stabilisation d’image</strong> et lisez le gain en crans ; augmentez ensuite le bruit du gyroscope et regardez le gain diminuer.`,
  es: r`Activa la <strong>Estabilización de imagen</strong> y lee la ganancia en pasos; después sube el ruido del giroscopio y observa cómo la ganancia se reduce.` },
// try 3
{ of: 'e3cd99b5',
  de: r`Stelle <strong>Scharf heißt</strong> auf 2 Pixel eines 45-MP-Sensors um: Die sichere Verschlusszeit wird viel kürzer.`,
  fr: r`Passez <strong>Net signifie</strong> à 2 pixels d’un capteur de 45 MP : la vitesse d’obturation sûre devient bien plus rapide.`,
  es: r`Cambia <strong>Nítido significa</strong> a 2 píxeles de un sensor de 45 MP: la velocidad de obturación segura pasa a ser mucho más rápida.` },
// rule
{ of: '4d612402',
  de: r`\[t \le \frac{c}{f\,\omega}\]
<p>Eine Drehung mit der Winkelgeschwindigkeit \(\omega\) bewegt das Bild mit \(f\omega\) über den Sensor. Die Unschärfe bleibt also nur dann unter \(c\), wenn die Belichtungszeit \(t\) kurz genug ist. Mit \(\omega \approx 1^\circ\)/s (0,017 rad/s) und \(c = 0{,}03\) mm braucht ein 50-mm-Objektiv \(t \le 0{,}03/(50 \times 0{,}017) \approx 1/30\) s, und die doppelte Brennweite halbiert die sichere Zeit. Die klassische \(1/f\)-Regel ist diese Formel mit etwas Sicherheitsreserve.</p>`,
  fr: r`\[t \le \frac{c}{f\,\omega}\]
<p>Une rotation à la vitesse angulaire \(\omega\) déplace l’image sur le capteur à \(f\omega\) ; le flou ne reste donc sous \(c\) que si le temps de pose \(t\) est assez court. Avec \(\omega \approx 1^\circ\)/s (0,017 rad/s) et \(c = 0{,}03\) mm, un 50 mm demande \(t \le 0{,}03/(50 \times 0{,}017) \approx 1/30\) s, et doubler la focale divise par deux le temps sûr. La règle classique \(1/f\) est cette formule avec une petite marge de sécurité.</p>`,
  es: r`\[t \le \frac{c}{f\,\omega}\]
<p>Un giro a la velocidad angular \(\omega\) desplaza la imagen por el sensor a \(f\omega\), así que el desenfoque solo queda por debajo de \(c\) si la exposición \(t\) es lo bastante corta. Con \(\omega \approx 1^\circ\)/s (0,017 rad/s) y \(c = 0{,}03\) mm, un objetivo de 50 mm necesita \(t \le 0{,}03/(50 \times 0{,}017) \approx 1/30\) s, y duplicar la distancia focal reduce a la mitad el tiempo seguro. La regla clásica \(1/f\) es esta fórmula con un pequeño margen de seguridad.</p>` },
// rule, limits
{ of: '252ef864',
  de: 'Die Bewegung der Hand ist kein gleichmäßiges Driften: Bei kurzen Belichtungen überwiegt das Zittern um 10 Hz, und Menschen unterscheiden sich stark. Stabilisatoren sind durch das Rauschen ihrer Kreisel und durch ihre Bandbreite begrenzt; objektivseitige können Drehungen um die Objektivachse nicht ausgleichen, und keiner hindert das Motiv daran, sich zu bewegen.',
  fr: 'Le mouvement de la main n’est pas une dérive régulière : aux poses courtes, c’est le tremblement autour de 10 Hz qui domine, et il varie beaucoup d’une personne à l’autre. Les stabilisateurs sont limités par le bruit de leurs gyroscopes et par leur bande passante ; ceux de l’objectif ne peuvent pas corriger une rotation autour de l’axe optique, et aucun n’empêche le sujet de bouger.',
  es: 'El movimiento de la mano no es una deriva constante: en exposiciones cortas domina el temblor de unos 10 Hz, y las personas difieren mucho. Los estabilizadores están limitados por el ruido de sus giroscopios y por su ancho de banda; los del objetivo no pueden corregir el giro alrededor del eje del objetivo, y ninguno impide que el sujeto se mueva.' },
// theory, title
{ of: '765010a8',
  de: 'Verwacklung, die Kehrwertregel und Stabilisatoren',
  fr: 'Le bougé, la règle de l’inverse de la focale et les stabilisateurs',
  es: 'La trepidación, la regla de la recíproca y los estabilizadores' },
// theory
{ of: '33305a1e',
  de: r`<div class="theory-cols"><div>
<h3>Wie sich eine Kamera in der Hand bewegt</h3>
<p>Messungen an Kameras in der Hand zeigen Winkelgeschwindigkeiten in der Größenordnung von 1°/s. Ein langsames Wandern, hier eine Ornstein-Uhlenbeck-Geschwindigkeit mit 0,25 s Korrelationszeit, überlagert sich mit dem physiologischen Tremor bei 8–12 Hz. Verschiebungen der Kamera spielen nur bei Nahaufnahmen eine Rolle und werden nicht modelliert. Während einer Belichtung \(t\) bewegt sich das Bild eines Punktes entlang \(f\,\theta(t)\), und dieser Weg ist die Punktspreizfunktion der Aufnahme.</p>
<h3>Warum „1/f“</h3>
<p>Bei kurzen Belichtungen ändert sich der Winkel fast linear, die Unschärfe ist also \(b\approx f\,\omega\,t\). Verlangt man \(b\le c\), so folgt</p>
\[t \le \frac{c}{f\,\omega}.\]
<p>Mit \(c = 0{,}03\) mm und \(\omega \approx 0{,}02\) rad/s sind das etwa \(1{,}5/f\), nahe an der Faustregel \(t\le 1/f\) (in Sekunden, f in mm, Vollformat). Weil das eine statistische Aussage ist, gilt sie für etwa die Hälfte der Bilder. Die Simulation misst die ganze Wahrscheinlichkeitskurve über viele zufällige Belichtungen. Für Schärfe auf Pixelebene bei einem 45-MP-Sensor ist die sichere Zeit etwa dreimal kürzer.</p>
</div><div>
<h3>Stabilisatoren</h3>
<p>Gyroskope messen die Drehrate, und ein Regelkreis bewegt eine Linsengruppe (OIS) oder den Sensor (IBIS), um die Bildbewegung auszugleichen. Ein Regelkreis vom Typ 2 mit der Bandbreite \(f_c\) lässt einen Rest, der unterhalb der Bandbreite wie \((f/f_c)^2\) abfällt; das langsame Wandern wird also fast vollständig beseitigt und der Tremor um eine Größenordnung verringert. Was übrig bleibt, wächst mit der Zeit: der Winkel-Random-Walk des Kreisels, \(\sigma_\theta = \mathrm{ARW}\sqrt t\), der beim Integrieren des Ratenrauschens unvermeidlich ist. Deshalb gibt man die Stabilisierung in Blendenstufen an (CIPA DC-011), und deshalb sinkt dieser Wert mit der Brennweite. Drehungen um die optische Achse und Verschiebungen der Kamera, die echte 5-Achsen-Systeme ebenfalls ausgleichen, sind nicht modelliert.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le mouvement d’un appareil tenu à la main</h3>
<p>Les mesures sur des appareils tenus à la main montrent des vitesses angulaires de l’ordre de 1°/s. Une lente errance, ici une vitesse d’Ornstein-Uhlenbeck avec un temps de corrélation de 0,25 s, se superpose au tremblement physiologique vers 8–12 Hz. La translation ne compte qu’en gros plan et n’est pas modélisée. Pendant une pose \(t\), l’image d’un point se déplace le long de \(f\,\theta(t)\), et ce trajet est la fonction d’étalement du point de la photo.</p>
<h3>Pourquoi « 1/f »</h3>
<p>Pour des poses courtes, l’angle change presque linéairement ; le flou vaut donc \(b\approx f\,\omega\,t\). Exiger \(b\le c\) donne</p>
\[t \le \frac{c}{f\,\omega}.\]
<p>Avec \(c = 0{,}03\) mm et \(\omega \approx 0{,}02\) rad/s, cela fait environ \(1{,}5/f\), proche de la règle empirique \(t\le 1/f\) (en secondes, f en mm, plein format). Comme il s’agit d’un énoncé statistique, elle vaut pour à peu près la moitié des images. La simulation mesure toute la courbe de probabilité sur de nombreuses poses aléatoires. Pour une netteté au pixel près sur un capteur de 45 MP, le temps sûr est environ trois fois plus court.</p>
</div><div>
<h3>Les stabilisateurs</h3>
<p>Des gyroscopes mesurent la vitesse angulaire, et un asservissement déplace un groupe de lentilles (OIS) ou le capteur (IBIS) pour annuler le mouvement de l’image. Un asservissement de type 2 et de bande passante \(f_c\) laisse un résidu qui décroît comme \((f/f_c)^2\) en dessous de la bande passante ; la lente errance est donc presque entièrement supprimée et le tremblement réduit d’un ordre de grandeur. Ce qui reste croît avec le temps : la marche aléatoire angulaire du gyroscope, \(\sigma_\theta = \mathrm{ARW}\sqrt t\), inévitable quand on intègre le bruit de vitesse. C’est pourquoi la stabilisation est cotée en crans (CIPA DC-011) et pourquoi cette valeur baisse quand la focale augmente. Le roulis autour de l’axe optique et la translation de l’appareil, que les vrais systèmes à 5 axes corrigent aussi, ne sont pas modélisés.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El movimiento de una cámara sostenida a pulso</h3>
<p>Las medidas con cámaras sostenidas a pulso muestran velocidades angulares del orden de 1°/s. Una deriva lenta, aquí una velocidad de Ornstein-Uhlenbeck con un tiempo de correlación de 0,25 s, se superpone al temblor fisiológico de unos 8–12 Hz. La traslación solo importa en tomas muy cercanas y no se modela. Durante una exposición \(t\), la imagen de un punto se mueve a lo largo de \(f\,\theta(t)\), y esa trayectoria es la función de dispersión de punto de la toma.</p>
<h3>Por qué «1/f»</h3>
<p>En exposiciones cortas el ángulo cambia casi linealmente, así que el desenfoque es \(b\approx f\,\omega\,t\). Al exigir \(b\le c\) se obtiene</p>
\[t \le \frac{c}{f\,\omega}.\]
<p>Con \(c = 0{,}03\) mm y \(\omega \approx 0{,}02\) rad/s esto es alrededor de \(1{,}5/f\), cerca de la regla práctica \(t\le 1/f\) (en segundos, f en mm, formato completo). Como es una afirmación estadística, se cumple para aproximadamente la mitad de las fotos. La simulación mide la curva de probabilidad completa con muchas exposiciones aleatorias. Para una nitidez a nivel de píxel en un sensor de 45 MP, el tiempo seguro es unas tres veces más corto.</p>
</div><div>
<h3>Los estabilizadores</h3>
<p>Los giroscopios miden la velocidad angular, y un servo mueve un grupo de lentes (OIS) o el sensor (IBIS) para cancelar el movimiento de la imagen. Un servo de tipo 2 con ancho de banda \(f_c\) deja un residuo que cae como \((f/f_c)^2\) por debajo del ancho de banda, así que la deriva lenta se elimina casi por completo y el temblor se reduce en un orden de magnitud. Lo que queda crece con el tiempo: el paseo aleatorio angular del giroscopio, \(\sigma_\theta = \mathrm{ARW}\sqrt t\), inevitable al integrar el ruido de velocidad. Por eso la estabilización se especifica en pasos (CIPA DC-011) y por eso ese valor baja al aumentar la distancia focal. El giro alrededor del eje óptico y la traslación de la cámara, que los sistemas reales de 5 ejes también corrigen, no se modelan.</p>
</div></div>` },
];
