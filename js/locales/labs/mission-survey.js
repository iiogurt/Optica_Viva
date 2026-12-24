// Security camera or drone survey: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '663dfce3',
  de: r`<p>Ob eine Kamera ein Gesicht erkennen oder Risse in einem Dach zählen kann, hängt von einer Zahl ab: wie viele Pixel auf jeden Meter des Ziels fallen. Eine weitwinklige Überwachungskamera mit Millionen Pixeln gibt einem Gesicht in 20 m Entfernung davon vielleicht nur eine Handvoll. Normen für Überwachungskameras benennen vier Stufen: von „da ist jemand“ bis „ich weiß, wer es ist“.</p>
<p>Bewegt sich die Kamera über den Boden, etwa an einer Drohne, kommen zwei Grenzen hinzu: Die Belichtung muss so kurz sein, dass der Boden nicht verwischt, und die Fotos müssen sich genug überlappen, um sie zu einer Karte zusammenzusetzen.</p>`,
  fr: r`<p>Qu’une caméra puisse reconnaître un visage ou compter les fissures d’un toit dépend d’un seul nombre : combien de pixels tombent sur chaque mètre de la cible. Une caméra de surveillance grand-angle dotée de millions de pixels peut n’en donner qu’une poignée à un visage situé à 20 m. Les normes des caméras de surveillance définissent quatre niveaux, depuis voir simplement que quelqu’un est là jusqu’à dire qui c’est.</p>
<p>Une caméra qui se déplace au-dessus du sol, sur un drone, ajoute deux limites : la pose doit être assez courte pour que le sol ne soit pas flou, et les photos doivent se recouvrir assez pour être assemblées en carte.</p>`,
  es: r`<p>Que una cámara pueda reconocer una cara o contar las grietas de un tejado depende de un número: cuántos píxeles caen sobre cada metro de lo que se observa. Una cámara de vigilancia gran angular con millones de píxeles puede dar solo un puñado de ellos a una cara situada a 20 m. Las normas para cámaras de vigilancia definen cuatro niveles, desde ver simplemente que hay alguien hasta saber quién es.</p>
<p>Una cámara que se mueve sobre el terreno, en un dron, añade dos límites más: la exposición debe ser lo bastante corta para que el suelo no salga movido, y las fotos deben solaparse lo suficiente para poder unirlas en un mapa.</p>` },
// try 1
{ of: 'cb1f791a',
  de: 'Lass bei der Überwachungskamera die Person von 5 m auf 30 m weggehen: Sieh zu, wie das Gesicht seine Züge verliert.',
  fr: 'Avec la caméra de surveillance, éloignez la personne de 5 m à 30 m : regardez le visage perdre ses traits.',
  es: 'Con la cámara de vigilancia, aleja a la persona de 5 m a 30 m: observa cómo la cara pierde sus rasgos.' },
// try 2
{ of: '5aed9288',
  de: 'Tausche das 4-mm-Objektiv gegen eines mit 12 mm: Die Erkennung reicht dreimal so weit, aber der Blickwinkel wird enger.',
  fr: 'Remplacez l’objectif de 4 mm par un 12 mm : la reconnaissance porte trois fois plus loin, mais le champ se rétrécit.',
  es: 'Cambia el objetivo de 4 mm por uno de 12 mm: el reconocimiento llega tres veces más lejos, pero el campo de visión se estrecha.' },
// try 3
{ of: '021e73c7',
  de: r`Wechsle zur <strong>Drohnenvermessung</strong> und erhöhe die Geschwindigkeit auf 15 m/s: Die sichere Verschlusszeit wird kürzer.`,
  fr: r`Passez au <strong>Relevé par drone</strong> et montez la vitesse à 15 m/s : le temps de pose sûr diminue.`,
  es: r`Cambia a <strong>Levantamiento con dron</strong> y sube la velocidad a 15 m/s: el tiempo de obturación seguro se acorta.` },
// text
{ of: '90da18db',
  de: 'Pixel auf der Person',
  fr: 'Pixels sur la personne',
  es: 'Píxeles sobre la persona' },
// text
{ of: 'c7cf6edc',
  de: 'Reichweite jeder Stufe',
  fr: 'Portée de chaque niveau',
  es: 'Alcance de cada nivel' },
// text
{ of: 'fa9333f8',
  de: 'Bewegungsunschärfe',
  fr: 'Flou de mouvement',
  es: 'Desenfoque de movimiento' },
// text
{ of: '0790b8ef',
  de: 'Rolling Shutter',
  fr: 'Obturateur roulant',
  es: 'Obturador rodante' },
// text
{ of: 'ba8c75c8',
  de: 'In {d} m Entfernung ist das Blickfeld {w} m breit, also bekommt jeder Meter {ppm} Pixel und ein Gesicht (16 cm breit) etwa {n}. IEC 62676-4 verlangt 25; 62,5; 125 und 250 px/m, um eine Person zu detektieren, zu beobachten, zu erkennen und zu identifizieren.',
  fr: 'À {d} m, le champ est large de {w} m : chaque mètre reçoit donc {ppm} pixels et un visage (16 cm de large) environ {n}. La norme IEC 62676-4 demande 25 ; 62,5 ; 125 et 250 px/m pour détecter, observer, reconnaître et identifier une personne.',
  es: 'A {d} m la vista tiene {w} m de ancho, así que cada metro recibe {ppm} píxeles y una cara (de 16 cm de ancho), unos {n}. La norma IEC 62676-4 pide 25; 62,5; 125 y 250 px/m para detectar, observar, reconocer e identificar a una persona.' },
// text
{ of: '83bdca5b',
  de: r`{d} m <small>zum Erkennen</small>`,
  fr: r`{d} m <small>pour reconnaître</small>`,
  es: r`{d} m <small>para reconocer</small>` },
// text
{ of: 'be8a2ee4',
  de: '{level}: bis {d} m',
  fr: '{level} : jusqu’à {d} m',
  es: '{level}: hasta {d} m' },
// text
{ of: '248ad2e8',
  de: 'Ein längeres Objektiv reicht proportional weiter, sieht aber ein schmaleres Feld (jetzt {a}°).',
  fr: 'Un objectif plus long porte proportionnellement plus loin mais voit un champ plus étroit (ici {a}°).',
  es: 'Un objetivo más largo llega proporcionalmente más lejos, pero ve un campo más estrecho (ahora {a}°).' },
// text
{ of: '64144d7e',
  de: r`{b} px <small>Unschärfe</small>`,
  fr: r`{b} px <small>de flou</small>`,
  es: r`{b} px <small>de desenfoque</small>` },
// text
{ of: '89d61e34',
  de: 'Wer mit {v} m/s geht, wird in 1/{t} s bei dieser Pixeldichte um {b} Pixel verwischt.',
  fr: 'Marcher à {v} m/s pendant 1/{t} s étale une personne sur {b} pixels à cette densité de pixels.',
  es: 'Caminar a {v} m/s durante 1/{t} s emborrona a una persona {b} píxeles con esta densidad de píxeles.' },
// text
{ of: '5ccb5a61',
  de: 'Nimm 1/{t} s oder kürzer, um unter einem Pixel zu bleiben; nachts braucht das mehr Licht oder Verstärkung.',
  fr: 'Prenez 1/{t} s ou plus court pour rester sous un pixel ; la nuit, cela demande plus de lumière ou de gain.',
  es: 'Usa 1/{t} s o menos para quedar por debajo de un píxel; de noche eso exige más luz o ganancia.' },
// text
{ of: '637b1338',
  de: 'Das ist weniger als ein Pixel.',
  fr: 'C’est moins d’un pixel.',
  es: 'Eso es menos de un píxel.' },
// text
{ of: 'a4735249',
  de: '{n} px Schräge',
  fr: '{n} px d’inclinaison',
  es: '{n} px de inclinación' },
// text
{ of: '05b8addc',
  de: 'Bei 20 ms Auslesezeit des Rolling Shutters bewegt sich eine gehende Person zwischen der obersten und der untersten Zeile um {d} cm, hier {n} Pixel: Senkrechte Kanten stehen leicht schräg.',
  fr: 'Pendant une lecture ligne par ligne de 20 ms, une personne qui marche avance de {d} cm entre la première et la dernière ligne, soit {n} pixels ici : les bords verticaux penchent légèrement.',
  es: 'Con una lectura rodante de 20 ms, una persona que camina avanza {d} cm entre la fila superior y la inferior, {n} píxeles aquí: los bordes verticales se inclinan un poco.' },
// text
{ of: 'c47c17cb',
  de: 'Bodenauflösung (GSD)',
  fr: 'Distance d’échantillonnage au sol',
  es: 'Distancia de muestreo en el terreno' },
// text
{ of: '80705334',
  de: 'Fotointervall',
  fr: 'Intervalle entre photos',
  es: 'Intervalo entre fotos' },
// text
{ of: '8af354aa',
  de: 'Verschlusszeit',
  fr: 'Temps de pose',
  es: 'Velocidad de obturación' },
// text
{ of: 'e3a99386',
  de: 'Ein 1″-Sensor mit 20 MP (Pixel von 2,4 µm) hinter {f} mm in {A} m Höhe: Jeder Pixel deckt {gsd} cm ab und ein Foto {w} × {h} m.',
  fr: 'Un capteur 1″ de 20 Mpx (pixels de 2,4 µm) derrière un {f} mm à {A} m : chaque pixel couvre {gsd} cm, et une photo {w} × {h} m.',
  es: 'Un sensor de 1″ y 20 MP (píxeles de 2,4 µm) tras un {f} mm a {A} m: cada píxel cubre {gsd} cm y una foto, {w} × {h} m.' },
// text
{ of: 'f1f51e37',
  de: 'alle {t} s',
  fr: 'toutes les {t} s',
  es: 'cada {t} s' },
// text
{ of: 'bce125b5',
  de: 'Für {o} % Überlappung in Flugrichtung darf die Drohne zwischen zwei Fotos {d} m fliegen; bei {v} m/s ist das ein Foto alle {t} s.',
  fr: 'Pour un recouvrement longitudinal de {o} %, le drone peut parcourir {d} m entre deux photos ; à {v} m/s, cela fait une photo toutes les {t} s.',
  es: 'Para un solape longitudinal del {o} %, el dron puede volar {d} m entre fotos; a {v} m/s eso es una foto cada {t} s.' },
// text
{ of: 'f844b4d0',
  de: 'Damit die Bewegungsunschärfe unter einem halben Pixel bleibt, muss die Verschlusszeit kürzer als {ms} ms sein.',
  fr: 'Pour garder le flou de mouvement sous un demi-pixel, le temps de pose doit être inférieur à {ms} ms.',
  es: 'Para que el desenfoque de movimiento quede por debajo de medio píxel, la obturación debe durar menos de {ms} ms.' },
// text
{ of: '5ba2ef80',
  de: 'Bei 1/{t} s beträgt die Unschärfe {b} px: zu viel für scharfe Karten.',
  fr: 'À 1/{t} s, le flou est de {b} px : trop pour des cartes nettes.',
  es: 'A 1/{t} s el desenfoque es de {b} px: demasiado para mapas nítidos.' },
// text
{ of: '3859c61d',
  de: 'Bei 1/{t} s beträgt die Unschärfe {b} px.',
  fr: 'À 1/{t} s, le flou est de {b} px.',
  es: 'A 1/{t} s el desenfoque es de {b} px.' },
// text
{ of: 'ada7afdb',
  de: 'keine',
  fr: 'aucune',
  es: 'ninguna' },
// text
{ of: '0060cb24',
  de: 'Bei 30 ms Auslesezeit des Rolling Shutters bewegt sich die Drohne während eines Bildes um {d} m: {n} Pixel Schräge, die die Kartierungssoftware modellieren oder ein mechanischer Verschluss vermeiden muss.',
  fr: 'Pendant une lecture ligne par ligne de 30 ms, le drone avance de {d} m durant une image : {n} pixels d’inclinaison, que le logiciel de cartographie doit modéliser ou qu’un obturateur mécanique doit éviter.',
  es: 'Con una lectura rodante de 30 ms el dron avanza {d} m durante un fotograma: {n} píxeles de inclinación, que el programa de cartografía debe modelar o un obturador mecánico evitar.' },
// text
{ of: '6f102092',
  de: 'Ein mechanischer oder globaler Verschluss belichtet alle Zeilen gleichzeitig: keine Schräge.',
  fr: 'Un obturateur mécanique ou global expose toutes les lignes en même temps : aucune inclinaison.',
  es: 'Un obturador mecánico o global expone todas las filas a la vez: sin inclinación.' },
// rule
{ of: '9adb70d9',
  de: r`\[\rho = \frac{n_x\,f}{w\,d}\]
<p>Die Zahl der Pixel pro Meter am Ziel sinkt umgekehrt proportional zur Entfernung. Eine Kamera mit 2560 Pixeln, einem 4-mm-Objektiv und einem 5,6 mm breiten Sensor sieht in 10 m Entfernung ein 14 m breites Feld: 183 px/m, genug, um eine Person zu erkennen (125 px/m), aber nicht, um sie zu identifizieren (250 px/m). Dafür muss sie näher als 7 m sein, oder das Objektiv muss 1,4-mal so lang sein. Bei einer Drohne liefert dasselbe Gesetz die Bodenauflösung \(Ap/f\): 2,4-µm-Pixel hinter 8,8 mm Brennweite erfassen aus 80 m Höhe 2,2 cm.</p>`,
  fr: r`\[\rho = \frac{n_x\,f}{w\,d}\]
<p>Le nombre de pixels par mètre sur la cible diminue en proportion inverse de la distance. Une caméra de 2560 pixels avec un objectif de 4 mm et un capteur de 5,6 mm voit un champ large de 14 m à 10 m : 183 px/m, assez pour reconnaître une personne (125 px/m) mais pas pour l’identifier (250 px/m) ; il faudrait que la personne soit à moins de 7 m, ou un objectif 1,4 fois plus long. Pour un drone, la même loi donne la distance d’échantillonnage au sol \(Ap/f\) : des pixels de 2,4 µm derrière une focale de 8,8 mm couvrent 2,2 cm à 80 m d’altitude.</p>`,
  es: r`\[\rho = \frac{n_x\,f}{w\,d}\]
<p>Los píxeles por metro sobre el sujeto disminuyen en proporción inversa a la distancia. Una cámara de 2560 píxeles con un objetivo de 4 mm y un sensor de 5,6 mm ve a 10 m un campo de 14 m de ancho: 183 px/m, suficiente para reconocer a una persona (125 px/m), pero no para identificarla (250 px/m), lo que exige que esté a menos de 7 m o un objetivo 1,4 veces más largo. En un dron, la misma ley da la distancia de muestreo en el terreno \(Ap/f\): píxeles de 2,4 µm tras una focal de 8,8 mm cubren 2,2 cm desde 80 m.</p>` },
// rule, limits
{ of: 'dd72ed06',
  de: 'Die Pixeldichte ist notwendig, aber nicht hinreichend: Das Objektiv muss diese Pixel auch auflösen, Kompression und nächtliches Rauschen nehmen Details weg, und ob Menschen oder Software jemanden erkennen, hängt auch von Licht, Blickwinkel und Kontrast ab. Die DORI-Stufen beziehen sich auf eine Person in der Zielentfernung bei guten Bedingungen.',
  fr: 'La densité de pixels est nécessaire, mais pas suffisante : l’objectif doit résoudre ces pixels, la compression et le bruit nocturne effacent des détails, et la reconnaissance par des personnes ou des logiciels dépend aussi de l’éclairage, de l’angle et du contraste. Les niveaux DORI valent pour une personne à la distance visée dans de bonnes conditions.',
  es: 'La densidad de píxeles es necesaria, pero no suficiente: el objetivo debe resolver esos píxeles, la compresión y el ruido nocturno eliminan detalle, y el reconocimiento por personas o programas depende también de la iluminación, el ángulo y el contraste. Los niveles DORI se refieren a una persona a la distancia prevista en buenas condiciones.' },
// theory, title
{ of: '332eb806',
  de: 'Wie der Plan berechnet wird',
  fr: 'Comment le plan est calculé',
  es: 'Cómo se calcula el plan' },
// theory
{ of: '6b79943e',
  de: r`<div class="theory-cols"><div>
<h3>Überwachungskamera</h3>
<p>Das horizontale Feld in der Entfernung \(d\) ist \(W = wd/f\), die Pixeldichte \(\rho = n_x/W\), und die Grenzentfernung für eine Stufe \(\rho_L\) ist \(n_x f/(w\rho_L)\). Die Stufen der IEC 62676-4 sind 25 (Detektion), 62,5 (Beobachtung), 125 (Erkennung) und 250 px/m (Identifizierung). Eine gehende Person verwischt während der Belichtung um \(v t \rho\) Pixel, und eine zeilenweise Auslesung von 20 ms schert sie um \(v T_\text{read}\rho\) Pixel.</p>
</div><div>
<h3>Drohnenvermessung</h3>
<p>Die Bodenauflösung (GSD) ist \(Ap/f\), und ein Foto deckt \(As_w/f \times As_h/f\) ab. Die Überlappung in Flugrichtung \(o\) bestimmt den Abstand zwischen den Fotos, \(L_\text{along}(1-o)\), und bei der Geschwindigkeit \(v\) auch das Zeitintervall. Die Bewegungsunschärfe \(vt/\text{GSD}\) bleibt unter einem halben Pixel für \(t \le \text{GSD}/(2v)\), und ein Rolling Shutter mit 30 ms Auslesezeit schert das Bild um \(vT_\text{read}/\text{GSD}\) Pixel.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Caméra de surveillance</h3>
<p>Le champ horizontal à la distance \(d\) est \(W = wd/f\), la densité de pixels \(\rho = n_x/W\), et la distance limite pour un niveau \(\rho_L\) est \(n_x f/(w\rho_L)\). Les niveaux de la norme IEC 62676-4 sont 25 (détection), 62,5 (observation), 125 (reconnaissance) et 250 px/m (identification). Une personne qui marche est floue sur \(v t \rho\) pixels pendant la pose, et une lecture ligne par ligne de 20 ms l’incline de \(v T_\text{read}\rho\) pixels.</p>
</div><div>
<h3>Relevé par drone</h3>
<p>La distance d’échantillonnage au sol (GSD) est \(Ap/f\), et une photo couvre \(As_w/f \times As_h/f\). Le recouvrement longitudinal \(o\) fixe la distance entre les photos, \(L_\text{along}(1-o)\), et l’intervalle à la vitesse \(v\). Le flou de bougé \(vt/\text{GSD}\) reste sous un demi-pixel pour \(t \le \text{GSD}/(2v)\), et un obturateur roulant lu en 30 ms incline l’image de \(vT_\text{read}/\text{GSD}\) pixels.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Cámara de vigilancia</h3>
<p>El campo horizontal a la distancia \(d\) es \(W = wd/f\), la densidad de píxeles \(\rho = n_x/W\), y la distancia límite para un nivel \(\rho_L\) es \(n_x f/(w\rho_L)\). Los niveles de la norma IEC 62676-4 son 25 (detección), 62,5 (observación), 125 (reconocimiento) y 250 px/m (identificación). Una persona que camina se desenfoca \(v t \rho\) píxeles durante la exposición, y una lectura fila a fila de 20 ms la inclina \(v T_\text{read}\rho\) píxeles.</p>
</div><div>
<h3>Levantamiento con dron</h3>
<p>La distancia de muestreo en el terreno (GSD) es \(Ap/f\), y una foto cubre \(As_w/f \times As_h/f\). El solape longitudinal \(o\) fija la distancia entre fotos, \(L_\text{along}(1-o)\), y el intervalo a la velocidad \(v\). El desenfoque por movimiento \(vt/\text{GSD}\) se mantiene por debajo de medio píxel para \(t \le \text{GSD}/(2v)\), y un obturador rodante que se lee en 30 ms inclina el encuadre \(vT_\text{read}/\text{GSD}\) píxeles.</p>
</div></div>` },
];
