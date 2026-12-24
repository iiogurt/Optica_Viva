// Dust on the sensor: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '0be962ed',
  de: r`<p>Staubkörner setzen sich auf dem dünnen Glas ab, das den Sensor einer Kamera abdeckt. Sie liegen etwa einen Millimeter über den Pixeln und erscheinen deshalb nicht scharf: Jedes Pixel sieht das Objektiv durch einen Lichtkegel, und ein Staubkorn versperrt nur einen Teil dieses Kegels. Bei offener Blende ist der Kegel breit, und das Korn versperrt fast nichts. Bei f/16 ist der Kegel schmal, und dasselbe Korn wirft einen kleinen dunklen Fleck. Darum sieht man Staub auf Bildern von klarem Himmel, die mit kleiner Blendenöffnung aufgenommen sind. Staub vorn auf dem Objektiv ist weit vom Sensor entfernt und macht nur das ganze Bild ein winziges bisschen dunkler.</p>`,
  fr: r`<p>Des poussières se déposent sur la fine vitre qui protège le capteur d’un appareil photo. Elles se trouvent à environ un millimètre au-dessus des pixels et n’apparaissent donc pas nettes : chaque pixel voit l’objectif à travers un cône de lumière, et une poussière n’en bloque qu’une partie. À pleine ouverture, le cône est large et la poussière ne bloque presque rien ; à f/16, le cône est étroit, et la même poussière projette une petite tache sombre. Voilà pourquoi la poussière se voit sur les photos de ciel dégagé prises à petite ouverture. Une poussière à l’avant de l’objectif est loin du capteur : elle assombrit seulement toute l’image, d’une quantité infime.</p>`,
  es: r`<p>Las motas de polvo se posan en el vidrio fino que cubre el sensor de una cámara. Quedan más o menos un milímetro por encima de los píxeles, así que no aparecen nítidas: cada píxel ve el objetivo a través de un cono de luz, y una mota solo tapa una parte de ese cono. Con el objetivo a plena apertura el cono es ancho y la mota no tapa casi nada; al cerrar hasta f/16 el cono es estrecho, y la misma mota proyecta una pequeña mancha oscura. Por eso el polvo se ve en las fotos de cielos despejados hechas con aperturas pequeñas. El polvo de la parte delantera del objetivo está lejos del sensor y solo oscurece la imagen entera una cantidad mínima.</p>` },
// try 1
{ of: 'd7b38af0',
  de: r`Blende von <strong>f/2,8</strong> auf <strong>f/22</strong> ab: Welche Staubkörner tauchen zuerst auf?`,
  fr: r`Fermez de <strong>f/2,8</strong> à <strong>f/22</strong> : quelles poussières apparaissent en premier ?`,
  es: r`Cierra de <strong>f/2,8</strong> a <strong>f/22</strong>: ¿qué motas aparecen primero?` },
// try 2
{ of: '97cad02e',
  de: r`Mache das Deckglas <strong>dicker</strong>: Werden die Flecken größer oder kleiner, und werden sie dunkler oder heller?`,
  fr: r`Rendez la vitre du capteur <strong>plus épaisse</strong> : les taches grandissent-elles ou rétrécissent-elles, et deviennent-elles plus sombres ou plus claires ?`,
  es: r`Haz <strong>más grueso</strong> el cristal protector: ¿las manchas crecen o encogen, y se vuelven más oscuras o más claras?` },
// rule
{ of: 'f9903191',
  de: r`\[1 - T_\text{min} \approx \left(\frac{r}{\rho_c}\right)^2,\qquad \rho_c \approx \frac{h}{2nN}\]
<p>Ein Staubkorn vom Radius \(r\) in der Höhe \(h\) über den Pixeln, in Glas der Brechzahl \(n\), versperrt den Anteil \((r/\rho_c)^2\) des Lichtkegels, dessen Radius dort \(h/2nN\) beträgt. Bei 1,5 mm Glas und f/16 hat der Kegel einen Durchmesser von 62 µm: Ein Korn von 50 µm verdunkelt die Mitte seines Flecks um etwa 64 %, ein deutlich sichtbarer Makel. Bei f/2,8 (einem Kegel von 360 µm) verdunkelt dasselbe Korn sie um 2 %, etwa an der Grenze dessen, was auf einem gleichmäßigen Himmel auffällt.</p>`,
  fr: r`\[1 - T_\text{min} \approx \left(\frac{r}{\rho_c}\right)^2,\qquad \rho_c \approx \frac{h}{2nN}\]
<p>Une poussière de rayon \(r\), à une hauteur \(h\) au-dessus des pixels, dans un verre d’indice \(n\), bloque la part \((r/\rho_c)^2\) du cône de lumière, dont le rayon vaut là \(h/2nN\). Avec 1,5 mm de verre à f/16, le cône fait 62 µm de diamètre : une poussière de 50 µm assombrit le centre de sa tache d’environ 64 %, un défaut bien visible, alors qu’à f/2,8 (un cône de 360 µm) la même poussière l’assombrit de 2 %, à peu près la limite de ce qui se voit sur un ciel uni.</p>`,
  es: r`\[1 - T_\text{min} \approx \left(\frac{r}{\rho_c}\right)^2,\qquad \rho_c \approx \frac{h}{2nN}\]
<p>Una mota de radio \(r\) a una altura \(h\) sobre los píxeles, en un vidrio de índice \(n\), tapa la fracción \((r/\rho_c)^2\) del cono de luz, cuyo radio ahí es \(h/2nN\). Con 1,5 mm de vidrio a f/16 el cono mide 62 µm de diámetro: una mota de 50 µm oscurece el centro de su mancha cerca de un 64 %, un defecto bien visible, mientras que a f/2,8 (un cono de 360 µm) la misma mota lo oscurece un 2 %, más o menos el límite de lo que se nota en un cielo liso.</p>` },
// rule, limits
{ of: 'a18b457c',
  de: r`Rein geometrisch: Ist der Kegel schmaler als das Korn, sagt die Regel eine schwarze Mitte voraus, doch die Beugung hellt sie teilweise auf (Staubkörner sind nicht viel größer als die Fresnel-Skala \(\sqrt{\lambda h/n}\), hier etwa 23 µm). In der Nähe von \(r \approx \rho_c\) verändert die Beugung die Tiefe um einige Prozent nach oben oder unten. Die Regel berücksichtigt auch nicht den Hauptstrahlwinkel des Objektivs, der die Flecken zu den Bildecken hin seitlich verschiebt.`,
  fr: r`Règle géométrique : quand le cône est plus étroit que la poussière, elle prévoit un centre noir, mais la diffraction l’éclaire en partie (les poussières ne sont pas beaucoup plus grandes que l’échelle de Fresnel \(\sqrt{\lambda h/n}\), environ 23 µm ici) ; et près de \(r \approx \rho_c\), la diffraction modifie la profondeur de quelques pour cent, dans un sens ou dans l’autre. La règle ignore l’angle du rayon principal de l’objectif, qui décale les taches latéralement vers les coins de l’image.`,
  es: r`Es una regla geométrica: cuando el cono es más estrecho que la mota, dice que el centro es negro, pero la difracción lo rellena en parte (las motas no son mucho mayores que la escala de Fresnel \(\sqrt{\lambda h/n}\), aquí unos 23 µm), y cerca de \(r \approx \rho_c\) la difracción cambia la profundidad un pequeño porcentaje en un sentido u otro. La regla no tiene en cuenta el ángulo del rayo principal del objetivo, que desplaza las manchas de lado hacia las esquinas del encuadre.` },
// theory, title
{ of: 'f7916869',
  de: 'Schatten aus kurzem Abstand',
  fr: 'Des ombres portées à petite distance',
  es: 'Sombras a poca distancia' },
// theory
{ of: '9f333928',
  de: r`<div class="theory-cols"><div>
<h3>Der Lichtkegel</h3>
<p>Ein Pixel empfängt Licht aus der gesamten Austrittspupille: einen Kegel mit dem halben Öffnungswinkel \(u\), mit \(\sin u = 1/2N\) in Luft und \(\sin u' = 1/2nN\) im Deckglas. In der Höhe \(h\) eines Staubkorns ist der Kegel eine Scheibe vom Radius \(\rho_c = h\tan u'\). Geometrisch versperrt das Korn die Überlappung der beiden Scheiben. Das Pixel genau darunter verliert also \((r/\rho_c)^2\) seines Lichts (oder alles, wenn \(r > \rho_c\)), und der Durchmesser des Flecks ist \(2(r + \rho_c)\). Bei jeder Blende ergibt das im ganzen Fleck fehlende Licht zusammen gerade die Fläche des Korns: Abblenden konzentriert denselben Verlust auf einen kleineren, dunkleren Fleck.</p>
<h3>Beugung</h3>
<p>Ein Korn von 20 µm ist nicht viel größer als die Fresnel-Skala \(\sqrt{\lambda h/n}\) für einen Abstand von einem Millimeter; sein Schatten ist deshalb ein Fresnel-Muster und keine scharf begrenzte Scheibe. Nach dem Babinetschen Prinzip ist das Feld hinter einer undurchsichtigen Scheibe die ungestörte Welle minus das Feld einer scheibenförmigen Öffnung,</p>
\[U(\rho) = 1 - \frac{2\pi}{i\lambda h}\,e^{i\pi\rho^2/\lambda h}\int_0^r e^{i\pi s^2/\lambda h}J_0\!\Big(\frac{2\pi s\rho}{\lambda h}\Big)s\,ds,\]
<p>mit der Wellenlänge \(\lambda\) im Glas; auf der Achse gilt exakt \(|U|^2 = 1\), das ist der Poisson-Arago-Fleck. Die Seite berechnet dieses Muster für fünf Wellenlängen und mittelt es über 700 Richtungen des Kegels (jede Richtung verschiebt es um \(h\tan\) ihres Winkels). Die Mittelung verwischt die Ringe, aber die Tiefe des Flecks ändert sich: Ist das Korn breiter als der Kegel, füllt gebeugtes Licht seinen geometrisch schwarzen Kern (hinter einem Korn von 50 µm bleiben bei f/22 und 1,5 mm in der Mitte etwa 20 % des Lichts). Ist der Kegel etwas breiter als das Korn, kann der Fleck etwas dunkler ausfallen als geometrisch geschätzt (29 % statt 36 % des Lichts bei f/16). Insgesamt entspricht das fehlende Licht weiterhin der Fläche des Korns.</p>
</div><div>
<h3>Staub auf der Frontlinse</h3>
<p>Ein Korn auf der Frontlinse liegt im Bündel jedes Bildpunkts, bedeckt davon aber nur \(A_\text{dust}/A_\text{pupil}\): Ein Korn von 50 µm in der 25-mm-Pupille eines 50-mm-Objektivs mit f/2 nimmt 0,0004 % des Lichts weg, und zwar gleichmäßig. Staub und Kratzer auf der Frontlinse spielen nur dadurch eine Rolle, dass sie Licht heller Quellen ins Bild streuen und so einen Streulichtschleier hinzufügen (siehe die Labore zu Gegenlichtblenden und zu Streulicht); als Flecken zeigen sie sich nie.</p>
<h3>Näherungen</h3>
<p>Undurchsichtige runde Körner; ein gleichmäßiger Lichtkegel (keine Vignettierung, die Austrittspupille im Vergleich zu \(h\) weit entfernt); Licht, das entlang der Achse einfällt (kein Hauptstrahlwinkel); skalare Fresnel-Beugung; ein Sensor, der die Intensität direkt aufzeichnet, ohne Mikrolinsen und ohne Pixelgröße.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Le cône de lumière</h3>
<p>Un pixel reçoit la lumière de toute la pupille de sortie : un cône de demi-angle \(u\), avec \(\sin u = 1/2N\) dans l’air et \(\sin u' = 1/2nN\) dans la vitre du capteur. À la hauteur \(h\) d’une poussière, le cône est un disque de rayon \(\rho_c = h\tan u'\). Géométriquement, la poussière bloque le recouvrement des deux disques : le pixel situé juste au-dessous perd \((r/\rho_c)^2\) de sa lumière (ou la totalité si \(r > \rho_c\)), et le diamètre de la tache est \(2(r + \rho_c)\). Quelle que soit l’ouverture, la lumière qui manque dans toute la tache équivaut à l’aire de la poussière : fermer concentre la même perte dans une tache plus petite et plus sombre.</p>
<h3>Diffraction</h3>
<p>Une poussière de 20 µm n’est pas beaucoup plus grande que l’échelle de Fresnel \(\sqrt{\lambda h/n}\) à un millimètre de distance ; son ombre est donc une figure de Fresnel plutôt qu’un disque net. D’après le principe de Babinet, le champ derrière un disque opaque est l’onde sans obstacle moins le champ d’une ouverture en forme de disque,</p>
\[U(\rho) = 1 - \frac{2\pi}{i\lambda h}\,e^{i\pi\rho^2/\lambda h}\int_0^r e^{i\pi s^2/\lambda h}J_0\!\Big(\frac{2\pi s\rho}{\lambda h}\Big)s\,ds,\]
<p>où \(\lambda\) est la longueur d’onde dans le verre ; sur l’axe, \(|U|^2 = 1\) exactement : c’est la tache de Poisson-Arago. La page calcule cette figure pour cinq longueurs d’onde et en fait la moyenne sur 700 directions du cône (chaque direction la décale de \(h\tan\) de son angle). La moyenne efface les anneaux, mais la profondeur de la tache change : quand la poussière est plus large que le cône, la lumière diffractée remplit son cœur géométriquement noir (derrière une poussière de 50 µm à f/22, à travers 1,5 mm, il reste environ 20 % de la lumière au centre) ; quand le cône est un peu plus large que la poussière, la tache peut être un peu plus sombre que l’estimation géométrique (29 % de la lumière au lieu de 36 % à f/16). La lumière manquante, au total, reste égale à l’aire de la poussière.</p>
</div><div>
<h3>Poussière sur la lentille frontale</h3>
<p>Une poussière sur la lentille frontale se trouve dans le faisceau de chaque point de l’image, mais elle n’en couvre que \(A_\text{dust}/A_\text{pupil}\) : un grain de 50 µm dans la pupille de 25 mm d’un 50 mm f/2 enlève 0,0004 % de la lumière, uniformément. Les poussières et les rayures de la lentille frontale ne comptent que parce qu’elles diffusent dans l’image la lumière de sources vives, ce qui ajoute un voile lumineux (voir les laboratoires sur les pare-soleil et sur le flare) ; elles n’apparaissent jamais sous forme de taches.</p>
<h3>Approximations</h3>
<p>Poussières rondes et opaques ; cône de lumière uniforme (pas de vignettage, pupille de sortie lointaine par rapport à \(h\)) ; lumière arrivant selon l’axe (pas d’angle du rayon principal) ; diffraction de Fresnel scalaire ; capteur qui enregistre directement l’intensité, sans microlentilles ni taille de pixel.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El cono de luz</h3>
<p>Un píxel recibe luz de toda la pupila de salida: un cono de semiángulo \(u\), con \(\sin u = 1/2N\) en el aire y \(\sin u' = 1/2nN\) dentro del cristal protector. A la altura \(h\) de una mota, el cono es un disco de radio \(\rho_c = h\tan u'\). Geométricamente, la mota tapa la intersección de los dos discos, así que el píxel que está justo debajo pierde \((r/\rho_c)^2\) de su luz (o toda, si \(r > \rho_c\)), y el diámetro de la mancha es \(2(r + \rho_c)\). Sea cual sea la apertura, la luz que falta en toda la mancha equivale al área de la mota: cerrar concentra la misma pérdida en una mancha más pequeña y más oscura.</p>
<h3>Difracción</h3>
<p>Una mota de 20 µm no es mucho mayor que la escala de Fresnel \(\sqrt{\lambda h/n}\) a un milímetro de distancia, así que su sombra es un patrón de Fresnel y no un disco nítido. Según el principio de Babinet, el campo detrás de un disco opaco es la onda sin obstáculo menos el campo de una abertura en forma de disco,</p>
\[U(\rho) = 1 - \frac{2\pi}{i\lambda h}\,e^{i\pi\rho^2/\lambda h}\int_0^r e^{i\pi s^2/\lambda h}J_0\!\Big(\frac{2\pi s\rho}{\lambda h}\Big)s\,ds,\]
<p>donde \(\lambda\) es la longitud de onda en el vidrio; en el eje, \(|U|^2 = 1\) exactamente: es el punto de Poisson-Arago. La página calcula este patrón para cinco longitudes de onda y lo promedia sobre 700 direcciones del cono (cada dirección lo desplaza \(h\tan\) de su ángulo). El promedio borra los anillos, pero la profundidad de la mancha cambia: cuando la mota es más ancha que el cono, la luz difractada rellena su núcleo geométricamente negro (tras una mota de 50 µm a f/22, a través de 1,5 mm, queda en el centro alrededor del 20 % de la luz), y cuando el cono es un poco más ancho que la mota, la mancha puede resultar algo más oscura que la estimación geométrica (un 29 % de la luz frente a un 36 % a f/16). La luz que falta en total sigue siendo la del área de la mota.</p>
</div><div>
<h3>Polvo en la lente frontal</h3>
<p>Una mota en la lente frontal está en el haz de todos los puntos de la imagen, pero solo cubre \(A_\text{dust}/A_\text{pupil}\) de él: un grano de 50 µm en la pupila de 25 mm de un objetivo de 50 mm f/2 quita un 0,0004 % de la luz, de manera uniforme. El polvo y los arañazos de la lente frontal solo importan porque dispersan hacia la imagen luz de fuentes brillantes, lo que añade un velo luminoso (véanse los laboratorios sobre parasoles y sobre destellos); nunca aparecen como manchas.</p>
<h3>Aproximaciones</h3>
<p>Motas redondas y opacas; cono de luz uniforme (sin viñeteo, con la pupila de salida lejos en comparación con \(h\)); luz que llega a lo largo del eje (sin ángulo del rayo principal); difracción de Fresnel escalar; un sensor que registra directamente la intensidad, sin microlentes ni tamaño de píxel.</p>
</div></div>` },
];
