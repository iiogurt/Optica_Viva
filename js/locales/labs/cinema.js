// Anamorphic & cinema lenses: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'db39b919',
  de: r`<p>Die meisten Kinofilme werden in einem breiten Format gezeigt, mehr als doppelt so breit wie hoch. <strong>Anamorphotische</strong> Objektive erreichen das, indem sie die Szene seitlich auf den Sensor stauchen, wie ein Zerrspiegel, der Menschen dünn aussehen lässt. Zum Ansehen wird das Bild wieder gestreckt. Unscharfe Lichter werden dabei zu hohen Ovalen, und helle Lichter ziehen lange waagerechte Streifen: der klassische „Kino-Look“.</p>
<p>Filmobjektive müssen außerdem eine Prüfung bestehen, die Fotografen selten kümmert: Wandert der Fokus von einer Person zur anderen, darf das Bild nicht sichtbar zoomen. Dieser Fehler heißt <strong>Focus Breathing</strong> (Pumpen). Und sie sind in T-Stops beschriftet, die das Licht zählen, das tatsächlich durchkommt.</p>`,
  fr: r`<p>La plupart des films sont projetés dans un format large, plus de deux fois plus large que haut. Les objectifs <strong>anamorphiques</strong> y parviennent en comprimant la scène dans le sens de la largeur sur le capteur, comme un miroir déformant qui amincit les gens ; l’image est ensuite étirée pour être regardée. Les lumières floues deviennent alors de hauts ovales, et les lumières vives lancent de longues traînées horizontales : le « look cinéma » classique.</p>
<p>Les objectifs de cinéma doivent aussi réussir une épreuve dont les photographes se soucient rarement : quand la mise au point passe d’un acteur à l’autre, l’image ne doit pas zoomer visiblement, un défaut appelé <strong>respiration</strong>. Et ils sont gradués en T-stops, qui comptent la lumière qui passe réellement.</p>`,
  es: r`<p>La mayoría de las películas se proyectan en un formato ancho, más del doble de ancho que de alto. Los objetivos <strong>anamórficos</strong> lo consiguen comprimiendo la escena a lo ancho sobre el sensor, como un espejo deformante que adelgaza a la gente, y la imagen se vuelve a estirar para verla. Las luces desenfocadas se convierten entonces en óvalos altos, y las luces intensas lanzan largas franjas horizontales: el clásico aspecto «de cine».</p>
<p>Los objetivos de cine se enfrentan además a una prueba que a los fotógrafos rara vez les importa: al pasar el enfoque de un actor a otro, la imagen no debe hacer un zoom visible, un defecto llamado <strong>respiración</strong>. Y están marcados en números T, que cuentan la luz que de verdad los atraviesa.</p>` },
// try 1
{ of: 'dcba0a1d',
  de: r`Schalte zwischen <strong>Sphärisch</strong> und <strong>Anamorphotisch</strong> um und beobachte die Lichter im Hintergrund: Aus Kreisen werden hohe Ovale.`,
  fr: r`Passez de <strong>Sphérique</strong> à <strong>Anamorphique</strong> et regardez les lumières d’arrière-plan : les cercles deviennent de hauts ovales.`,
  es: r`Cambia entre <strong>Esférico</strong> y <strong>Anamórfico</strong> y observa las luces del fondo: los círculos se convierten en óvalos altos.` },
// try 2
{ of: '35fd6c69',
  de: r`Schalte <strong>Das gestauchte Bild wie aufgenommen zeigen</strong> ein: Das sieht der Sensor tatsächlich.`,
  fr: r`Activez <strong>Montrer l’image comprimée telle qu’enregistrée</strong> : voilà ce que le capteur voit réellement.`,
  es: r`Activa <strong>Mostrar la imagen comprimida tal como se grabó</strong>: esto es lo que el sensor ve en realidad.` },
// try 3
{ of: '9b612680',
  de: 'Verstelle weiter unten im Abschnitt zum Focus Breathing die Fokusdistanz von 20 m auf 0,35 m und achte darauf, wie stark sich die Größe des Bildausschnitts ändert.',
  fr: 'Dans la section sur la respiration, plus bas, faites passer la distance de mise au point de 20 m à 0,35 m et regardez de combien le cadre change de taille.',
  es: 'En la sección sobre la respiración, más abajo, lleva la distancia de enfoque de 20 m a 0,35 m y observa cuánto cambia de tamaño el encuadre.' },
// rule
{ of: 'd7a089a2',
  de: r`\[\text{Seitenverhältnis auf der Leinwand} = s \times \frac{w}{h}\]
<p>Der Squeeze-Faktor \(s\) multipliziert das Seitenverhältnis, das der Sensor aufzeichnet. Ein 2×-Anamorphot auf einer Fläche, die etwa 1,2-mal so breit wie hoch ist, ergibt das Breitwandformat 2,39 : 1. Unscharfe Lichter werden um denselben Faktor gestaucht und sehen nach dem Strecken des Bildes \(s\)-mal so hoch wie breit aus. T-Stops: \(T = N/\sqrt{\tau}\), wobei \(\tau\) die Transmission des Objektivs ist; ein f/2-Objektiv, das 80 % des Lichts durchlässt, hat also T2,2.</p>`,
  fr: r`\[\text{rapport d’image à l’écran} = s \times \frac{w}{h}\]
<p>Le facteur de compression \(s\) multiplie le rapport largeur/hauteur enregistré par le capteur. Un anamorphique 2× sur une surface environ 1,2 fois plus large que haute donne le format large 2,39 : 1. Les lumières floues sont comprimées du même facteur ; une fois l’image étirée, elles paraissent donc \(s\) fois plus hautes que larges. T-stops : \(T = N/\sqrt{\tau}\), où \(\tau\) est la transmission de l’objectif ; un f/2 qui laisse passer 80 % de la lumière est donc un T2,2.</p>`,
  es: r`\[\text{relación de aspecto en pantalla} = s \times \frac{w}{h}\]
<p>El factor de compresión \(s\) multiplica la relación de aspecto grabada en el sensor. Un anamórfico 2× sobre un área unas 1,2 veces más ancha que alta da el formato panorámico 2,39 : 1. Las luces desenfocadas se comprimen con el mismo factor, así que, una vez estirada la imagen, se ven \(s\) veces más altas que anchas. Números T: \(T = N/\sqrt{\tau}\), donde \(\tau\) es la transmisión del objetivo; un f/2 que deja pasar el 80 % de la luz es, por tanto, un T2,2.</p>` },
// rule, limits
{ of: '278f41d3',
  de: 'Echte Anamorphoten stauchen je nach Fokusdistanz und Bildstelle etwas unterschiedlich stark, und ihre Ovale werden zusätzlich von den Zylinderelementen beschnitten. T-Stops legen die Belichtung fest, nicht die Schärfentiefe; die richtet sich weiterhin nach der Blendenzahl.',
  fr: 'Les vrais anamorphiques compriment un peu différemment selon la distance de mise au point et l’endroit de l’image, et leurs ovales sont aussi rognés par les éléments cylindriques. Les T-stops fixent l’exposition, pas la profondeur de champ, qui dépend toujours du nombre d’ouverture.',
  es: 'Los anamórficos reales comprimen de forma algo distinta según la distancia de enfoque y la zona del encuadre, y sus óvalos también quedan recortados por los elementos cilíndricos. Los números T fijan la exposición, no la profundidad de campo, que sigue dependiendo del número f.' },
// theory, title
{ of: '67ed2a98',
  de: 'Filmoptik',
  fr: 'Optique de cinéma',
  es: 'Óptica de cine' },
// theory
{ of: '12d53127',
  de: r`<div class="theory-cols"><div>
<h3>Anamorphotische Objektive</h3>
<p>Ein anamorphotisches Objektiv enthält zusätzlich Zylinderoptik, klassisch eine afokale Frontgruppe, mit einer Winkelvergrößerung von \(1/s\) in der Horizontalen und 1 in der Vertikalen. Das aufgezeichnete Bild ist also horizontal gestaucht, mit einem um \(s\) kleineren Abbildungsmaßstab, und wird bei der Projektion oder in der Postproduktion wieder gestreckt. Ein Squeeze von 2× auf einem Bildfenster von 1,2 : 1 ergibt Breitwand 2,39 : 1 und nutzt dabei die volle Sensorhöhe.</p>
<p>Der afokale Vorsatz macht auch die Eintrittspupille horizontal \(s\)-mal schmaler als vertikal. Ein unscharfer Punkt erscheint vertikal unter dem Winkel \(D\,|1/u_o - 1/u_f|\), horizontal aber nur unter \(1/s\) davon; nach dem Entzerren ist er deshalb ein Oval, \(s\)-mal so hoch wie breit. Entsprechend größer ist die horizontale Schärfentiefe. Objektive mit einer hinteren anamorphotischen Gruppe stauchen das Bokeh weniger.</p>
<p>Helle Lichtquellen erzeugen den berühmten waagerechten Streifen: Licht, das zwischen zylindrischen Flächen zweimal reflektiert wird, bleibt vertikal gebündelt, breitet sich aber horizontal über das Bild aus. Seine Farbe ist das Spektrum \(R(\lambda)^2\) des zweimal reflektierten Lichts, hier aus dem Reflexionsgrad der gewählten Vergütung (Dünnschichtrechnung) bestimmt. Breitbandige Mehrschichtvergütungen lassen vor allem Violett und Blau übrig, daher der ikonische blaue Streifen; unvergütetes Glas ergibt einen helleren, fast weißen.</p>
</div><div>
<h3>Focus Breathing</h3>
<p>Fokussieren ändert den Bildwinkel. Ein Objektiv, das als Ganzes vom Sensor wegbewegt wird, bildet mit \(v = f(1+m)\) ab, der Bildwinkel wird also um \(1/(1+m)\) enger: −11 % bei einem 50-mm-Objektiv, das auf 0,45 m fokussiert ist. Bei Innenfokussierung bewegt sich stattdessen eine Linsengruppe. Das paraxiale Modell hier, eine positive Frontgruppe und eine negative hintere Gruppe, die sich bei festem Sensor bewegt, pumpt weniger. Filmobjektive sind so konstruiert, dass eine Fokusfahrt nicht sichtbar zoomt.</p>
<h3>T-Stops</h3>
<p>Die Blendenzahl ist Geometrie. Die Belichtung hängt vom durchgelassenen Anteil \(\tau\) ab, darum sind Filmobjektive in T-Stops beschriftet, \(T = N/\sqrt{\tau}\). Jede Glas-Luft-Fläche reflektiert \(R\) (unvergütet 5 % bei n = 1,6, mit breitbandiger Mehrschichtvergütung unter 0,5 %), also gilt \(\tau = (1-R)^k\tau_\text{int}\). Ein Zoom mit 20 Flächen würde ohne Vergütung 1,6 Blendenstufen verlieren; mit moderner Vergütung sind es etwa 0,1. Gleiche T-Stops, nicht gleiche Blendenzahlen, halten die Belichtung konstant, wenn zwischen den Einstellungen das Objektiv gewechselt wird.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Objectifs anamorphiques</h3>
<p>Un objectif anamorphique ajoute une optique cylindrique, classiquement un groupe frontal afocal, de grossissement angulaire \(1/s\) à l’horizontale et 1 à la verticale. L’image enregistrée est donc comprimée horizontalement, avec un grandissement \(s\) fois plus petit, puis étirée à la projection ou en postproduction. Une compression 2× sur une fenêtre de 1,2 : 1 donne le format large 2,39 : 1 en utilisant toute la hauteur du capteur.</p>
<p>Le complément afocal rend aussi la pupille d’entrée \(s\) fois plus étroite horizontalement que verticalement. Un point flou est vu sous un angle \(D\,|1/u_o - 1/u_f|\) à la verticale, mais \(1/s\) de cet angle à l’horizontale ; après désanamorphose, c’est donc un ovale \(s\) fois plus haut que large. La profondeur de champ horizontale est plus grande d’autant. Les objectifs à groupe anamorphique arrière compriment moins le bokeh.</p>
<p>Les sources vives produisent la fameuse traînée horizontale : la lumière réfléchie deux fois entre des surfaces cylindriques reste focalisée verticalement mais s’étale horizontalement à travers l’image. Sa couleur est le spectre \(R(\lambda)^2\) de la lumière deux fois réfléchie, calculé ici à partir de la réflectance en couches minces du traitement antireflet choisi. Les traitements multicouches à large bande laissent surtout du violet et du bleu, d’où l’emblématique traînée bleue ; le verre non traité en donne une plus lumineuse, presque blanche.</p>
</div><div>
<h3>Respiration de mise au point</h3>
<p>Faire la mise au point change l’angle de champ. Un objectif qu’on éloigne d’un bloc du capteur forme l’image à \(v = f(1+m)\), si bien que l’angle de champ se resserre d’un facteur \(1/(1+m)\) : −11 % pour un 50 mm mis au point à 0,45 m. Les objectifs à mise au point interne déplacent plutôt un groupe. Le modèle paraxial utilisé ici, un groupe frontal positif et un groupe arrière négatif qui se déplace devant un capteur fixe, respire moins. Les objectifs de cinéma sont conçus pour qu’un changement de point ne donne pas de zoom visible.</p>
<h3>T-stops</h3>
<p>Le nombre d’ouverture est de la géométrie. L’exposition dépend de la fraction transmise \(\tau\) ; les objectifs de cinéma sont donc gradués en T-stops, \(T = N/\sqrt{\tau}\). Chaque surface air-verre réfléchit \(R\) (5 % sans traitement pour n = 1,6, moins de 0,5 % avec un traitement multicouche à large bande), d’où \(\tau = (1-R)^k\tau_\text{int}\). Un zoom à 20 surfaces sans traitement perdrait 1,6 cran ; avec un traitement moderne, il en perd environ 0,1. C’est l’égalité des T-stops, et non des nombres d’ouverture, qui garde l’exposition constante quand on change d’objectif entre deux plans.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Objetivos anamórficos</h3>
<p>Un objetivo anamórfico añade óptica cilíndrica, clásicamente un grupo frontal afocal, con un aumento angular de \(1/s\) en horizontal y de 1 en vertical. La imagen grabada se comprime horizontalmente en un factor \(s\) y se vuelve a estirar en la proyección o en la posproducción. Una compresión de 2× sobre una ventanilla de 1,2 : 1 da el formato panorámico 2,39 : 1 usando toda la altura del sensor.</p>
<p>El accesorio afocal hace también que la pupila de entrada sea \(s\) veces más estrecha en horizontal que en vertical. Un punto desenfocado subtiende \(D\,|1/u_o - 1/u_f|\) en vertical, pero solo \(1/s\) de ese ángulo en horizontal, así que tras la descompresión es un óvalo \(s\) veces más alto que ancho. La profundidad de campo horizontal es mayor en la misma proporción. Los objetivos con un grupo anamórfico trasero comprimen menos el bokeh.</p>
<p>Las fuentes intensas producen la famosa franja horizontal: la luz reflejada dos veces entre superficies cilíndricas sigue enfocada en vertical, pero se extiende en horizontal por todo el encuadre. Su color es el espectro \(R(\lambda)^2\) de la luz reflejada dos veces, calculado aquí a partir de la reflectancia de película delgada del recubrimiento elegido. Los recubrimientos multicapa de banda ancha dejan sobre todo violeta y azul, de ahí la icónica franja azul; el vidrio sin recubrimiento da una más brillante, casi blanca.</p>
</div><div>
<h3>Respiración del enfoque</h3>
<p>Enfocar cambia el ángulo de visión. Un objetivo que se aleja en bloque del sensor forma la imagen con \(v = f(1+m)\), así que el ángulo de visión se estrecha en un factor \(1/(1+m)\): −11 % para un 50 mm enfocado a 0,45 m. Los diseños de enfoque interno mueven, en cambio, un grupo. El modelo paraxial de esta página, con un grupo frontal positivo y un grupo trasero negativo que se mueve con el sensor fijo, respira menos. Los objetivos de cine se diseñan para que un cambio de foco no produzca un zoom visible.</p>
<h3>Números T</h3>
<p>El número f es geometría. La exposición depende de la fracción transmitida \(\tau\), así que los objetivos de cine se marcan en números T, \(T = N/\sqrt{\tau}\). Cada superficie aire-vidrio refleja \(R\) (un 5 % sin recubrimiento con n = 1,6; menos del 0,5 % con un recubrimiento multicapa de banda ancha), de modo que \(\tau = (1-R)^k\tau_\text{int}\). Un zoom de 20 superficies sin recubrimientos perdería 1,6 pasos; con recubrimientos modernos pierde alrededor de 0,1. Igualar los números T, no los números f, mantiene constante la exposición al cambiar de objetivo entre planos.</p>
</div></div>` },
];
