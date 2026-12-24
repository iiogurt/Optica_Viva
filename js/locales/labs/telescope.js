// Space telescopes: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '857d6184',
  de: r`<p>Oberhalb der Atmosphäre erreicht ein Teleskop endlich seine natürlichen Grenzen. Die Breite seines Spiegels bestimmt das feinste Detail, das es sehen kann, seine Pixel, wie fein dieses Detail aufgezeichnet wird, und seine Größe, wie viele Photonen es sammelt.</p>
<p>Die härteste Grenze ist der Kontrast. Ein Planet wie die Erde ist zehn Milliarden Mal schwächer als sein Stern und steht direkt daneben. Ein <strong>Koronograf</strong> deckt das Licht des Sterns im Inneren des Teleskops mit einer winzigen Maske ab. Aber jeder Fehler der Spiegel streut Sternlicht in kleine Lichtflecken, die Speckles, und die können den Planeten verbergen. Darum muss die Optik auf wenige Milliardstel Meter genau glatt sein.</p>`,
  fr: r`<p>Au-dessus de l’atmosphère, un télescope atteint enfin ses limites naturelles. La largeur de son miroir fixe le détail le plus fin qu’il peut voir, ses pixels la finesse avec laquelle ce détail est enregistré, et sa taille le nombre de photons qu’il recueille.</p>
<p>La limite la plus dure est le contraste. Une planète comme la Terre est dix milliards de fois moins lumineuse que son étoile et se trouve juste à côté d’elle. Un <strong>coronographe</strong> bloque la lumière de l’étoile à l’intérieur du télescope avec un minuscule masque. Mais le moindre défaut des miroirs disperse la lumière de l’étoile en petites taches, les speckles, qui peuvent cacher la planète : l’optique doit donc être lisse à quelques milliardièmes de mètre près.</p>`,
  es: r`<p>Por encima de la atmósfera, un telescopio alcanza por fin sus límites naturales. La anchura de su espejo fija el detalle más fino que puede ver; sus píxeles, con qué finura se registra ese detalle; y su tamaño, cuántos fotones recoge.</p>
<p>El límite más duro es el contraste. Un planeta como la Tierra es diez mil millones de veces más débil que su estrella y está justo a su lado. Un <strong>coronógrafo</strong> tapa la luz de la estrella dentro del telescopio con una máscara diminuta, pero cualquier imperfección de los espejos dispersa la luz de la estrella en pequeñas manchas, los speckles, que pueden ocultar el planeta. Por eso la óptica debe ser lisa hasta unas pocas milmillonésimas de metro.</p>` },
// try 1
{ of: 'ef25ede2',
  de: r`Setze den <strong>Radius der Okkultationsmaske</strong> auf 0: Der Glanz des Sterns überstrahlt den Planeten.`,
  fr: r`Mettez le <strong>Rayon du masque occultant</strong> à 0 : l’éclat de l’étoile noie la planète.`,
  es: r`Pon a 0 el <strong>Radio de la máscara ocultadora</strong>: el resplandor de la estrella ahoga el planeta.` },
// try 2
{ of: 'cf09aa08',
  de: r`Erhöhe den <strong>Restlichen Wellenfrontfehler</strong> von 2 auf 20 nm und sieh zu, wie rund um den Planeten die Speckles wachsen.`,
  fr: r`Faites passer l’<strong>Erreur de front d’onde résiduelle</strong> de 2 à 20 nm et regardez les speckles monter autour de la planète.`,
  es: r`Sube el <strong>Error residual del frente de onda</strong> de 2 a 20 nm y observa cómo crecen los speckles alrededor del planeta.` },
// try 3
{ of: 'f11c9937',
  de: r`Verkleinere den <strong>Abstand des Planeten</strong>, bis er innerhalb des Maskenradius liegt: Der Planet verschwindet hinter der Maske.`,
  fr: r`Réduisez la <strong>Séparation de la planète</strong> jusqu’à passer sous le rayon du masque : la planète disparaît derrière lui.`,
  es: r`Reduce la <strong>Separación del planeta</strong> hasta que quede dentro del radio de la máscara: el planeta desaparece detrás de ella.` },
// rule
{ of: '6f4484a9',
  de: r`\[C_\text{speckle} \approx \left(\frac{\pi h}{\lambda}\right)^2\]
<p>Eine sinusförmige Welle der Höhe \(h\) auf der Wellenfront erzeugt ein Paar Speckles, deren Helligkeit relativ zum Stern etwa \((\pi h/\lambda)^2\) beträgt. Um einen erdähnlichen Planeten mit einem Kontrast von \(10^{-10}\) in Licht von 1,6 µm zu sehen, muss jede dieser Wellen unter \(h = \lambda\sqrt{C}/\pi \approx 5\) Pikometern bleiben, viel weniger als die Größe eines Atoms. Das schaffen nur verformbare Spiegel, die die Wellenfront ständig messen und korrigieren.</p>`,
  fr: r`\[C_\text{speckle} \approx \left(\frac{\pi h}{\lambda}\right)^2\]
<p>Une ondulation sinusoïdale de hauteur \(h\) sur le front d’onde produit une paire de speckles dont la luminosité, par rapport à l’étoile, vaut environ \((\pi h/\lambda)^2\). Pour voir une planète semblable à la Terre, avec un contraste de \(10^{-10}\) en lumière de 1,6 µm, chaque ondulation doit rester sous \(h = \lambda\sqrt{C}/\pi \approx 5\) picomètres, bien moins que la taille d’un atome. Seuls des miroirs déformables qui mesurent et corrigent le front d’onde en permanence peuvent y parvenir.</p>`,
  es: r`\[C_\text{speckle} \approx \left(\frac{\pi h}{\lambda}\right)^2\]
<p>Una ondulación sinusoidal de altura \(h\) en el frente de onda produce un par de speckles cuyo brillo, respecto al de la estrella, es de aproximadamente \((\pi h/\lambda)^2\). Para ver un planeta parecido a la Tierra con un contraste de \(10^{-10}\) en luz de 1,6 µm, cada ondulación debe quedar por debajo de \(h = \lambda\sqrt{C}/\pi \approx 5\) picómetros, mucho menos que el tamaño de un átomo. Solo lo consiguen los espejos deformables que miden y corrigen el frente de onda continuamente.</p>` },
// rule, limits
{ of: '509ff1df',
  de: 'Sie gilt für kleine Wellen mit jeweils nur einer Ortsfrequenz. Echte Spiegel haben ein ganzes Spektrum davon, und verformbare Spiegel korrigieren nur die Wellen, die sie erreichen können. Auch Amplitudenfehler, Polarisation und die endliche Größe des Sterns begrenzen den Kontrast.',
  fr: 'Elle vaut pour de petites ondulations, chacune d’une seule fréquence spatiale ; les vrais miroirs en ont tout un spectre, et les miroirs déformables ne corrigent que celles qu’ils peuvent atteindre. Les erreurs d’amplitude, la polarisation et la taille finie de l’étoile limitent aussi le contraste.',
  es: 'Vale para ondulaciones pequeñas, cada una con una sola frecuencia espacial; los espejos reales tienen todo un espectro de ellas, y los espejos deformables solo corrigen las que están a su alcance. Los errores de amplitud, la polarización y el tamaño finito de la estrella también limitan el contraste.' },
// theory, title
{ of: '8ff8e14a',
  de: 'Physik der Weltraumteleskope',
  fr: 'Physique des télescopes spatiaux',
  es: 'Física de los telescopios espaciales' },
// theory
{ of: 'a25e7d69',
  de: r`<div class="theory-cols"><div>
<h3>Auflösung und Abtastung</h3>
<p>Ein beugungsbegrenztes Teleskop löst \(\theta_R = 1{,}22\,\lambda/D\) auf. Damit diese Auflösung aufgezeichnet wird, müssen die Pixel die optische Grenzfrequenz \(D/\lambda\) nach Nyquist abtasten; daraus folgt ein Pixelmaßstab \(p \le \lambda/(2D)\). Die NIRCam des JWST ist deshalb bei 2,4 µm in einen kurzwelligen Kanal (0,031″, Nyquist bei 2 µm) und einen langwelligen (0,063″, Nyquist bei 4 µm) geteilt. Kameras mit zu grober Abtastung wie Hubbles WFC3/IR gewinnen die Auflösung durch <em>Dithering</em> zurück: Sie nehmen mehrere Bilder auf, die um Bruchteile eines Pixels versetzt sind, und kombinieren sie mit dem Drizzle-Verfahren.</p>
<h3>Empfindlichkeit</h3>
<p>Bei einer Punktquelle vor einem Himmelshintergrund wächst das Signal mit der Sammelfläche \(\propto D^2\). Die Fläche der beugungsbegrenzten PSF schrumpft wie \(D^{-2}\), also sinkt der darin enthaltene Hintergrund um denselben Faktor. Die Zeit bis zu einem gegebenen SNR skaliert daher mit \(D^{-4}\). Das ist der tiefste Grund, warum JWST 6,5 m misst und nicht 2,4 m.</p>
<h3>Thermische Emission</h3>
<p>Jede Oberfläche leuchtet mit der Planckschen Strahldichte \(B_\lambda(T) = \frac{2hc^2}{\lambda^5}\big/\left(e^{hc/\lambda kT}-1\right)\). Ein Teleskop bei Raumtemperatur strahlt am stärksten nahe 10 µm (Wien: \(\lambda_\text{max} = 2898\,\mu\text{m K}/T\)) und würde die schwachen Galaxien, die JWST untersucht, um viele Größenordnungen überstrahlen. Der fünflagige Sonnenschild kühlt die Optik passiv auf etwa 40 K. Die Detektoren von MIRI brauchen einen Kryokühler, um etwa 7 K zu erreichen.</p>
</div><div>
<h3>Der Koronograf</h3>
<p>Ein erdähnlicher Planet ist im reflektierten Licht \(\sim10^{-10}\)-mal so hell wie sein Stern und steht bei einem 10 pc entfernten Stern etwa 0,1″ neben ihm. Ein Lyot-Koronograf entfernt das Sternlicht in drei Fourier-Schritten:</p>
\[E_\text{focal} = \mathcal F\{P\},\quad E_\text{Lyot} = \mathcal F^{-1}\{(1-M)\,E_\text{focal}\},\quad E_\text{final} = \mathcal F\{L\cdot E_\text{Lyot}\}.\]
<p>Die Okkultationsmaske \(M\) blockiert den Kern der PSF des Sterns. Dem Licht, das an ihr vorbeigeht, fehlen die tiefen Frequenzen. Deshalb sammelt es sich in der erneut abgebildeten Pupille (der Lyot-Ebene) in hellen Ringen an den Pupillenrändern. Eine etwas zu kleine Lyot-Blende \(L\) blockiert diese Ringe. Das Licht eines Planeten neben der Achse verfehlt die Maske und kommt größtenteils unversehrt durch. Der <em>innere Arbeitswinkel</em> entspricht ungefähr dem Maskenradius.</p>
<h3>Der Speckle-Untergrund</h3>
<p>Die 3-D-Ansicht zeichnet das Instrument als 4f-Aufbau: Jede Linse steht eine Brennweite von den Ebenen auf beiden Seiten entfernt, sodass die Brennebene die Fourier-Transformierte der Pupille enthält und die Lyot-Ebene ein Bild der Pupille. Jede Ebene trägt das Feld, das für die 2-D-Bilder berechnet wurde. Die Strahlen des Sternlichts enden an der Maske, und was die Maske beugt, erscheint in der Lyot-Ebene als heller Ring am Pupillenrand, wo die Blende es herausnimmt. Die Strahlen sind schematisch, die Felder auf den Ebenen sind berechnet.</p>
<p>Wellenfrontfehler streuen Sternlicht in Speckles, die genau wie Planeten aussehen. Eine sinusförmige Welle der Höhe \(h\) auf der Wellenfront erzeugt ein Paar Speckles mit dem Kontrast \((\pi h/\lambda)^2\). Um \(10^{-10}\) im Sichtbaren zu erreichen, muss die Wellenfront auf <strong>Pikometer</strong> genau stabil bleiben. Darum verbinden der Koronograf des Roman-Teleskops und das geplante Habitable Worlds Observatory Koronografen mit verformbaren Spiegeln, deren Regelschleifen eine „dunkle Zone“ (<em>dark hole</em>) um den Stern erzeugen. Schiebe den Regler für den Wellenfrontfehler nach oben, und der Planet verschwindet zwischen den Speckles.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Résolution et échantillonnage</h3>
<p>Un télescope limité par la diffraction résout \(\theta_R = 1{,}22\,\lambda/D\). Pour enregistrer cette résolution, les pixels doivent échantillonner la fréquence de coupure optique \(D/\lambda\) selon Nyquist, d’où une échelle de pixel \(p \le \lambda/(2D)\). La NIRCam du JWST est donc partagée à 2,4 µm entre une voie aux courtes longueurs d’onde (0,031″, Nyquist à 2 µm) et une voie aux grandes longueurs d’onde (0,063″, Nyquist à 4 µm). Les caméras sous-échantillonnées, comme la WFC3/IR de Hubble, retrouvent la résolution par <em>dithering</em> : on décale les poses de fractions de pixel, puis on les combine avec la méthode drizzle.</p>
<h3>Sensibilité</h3>
<p>Pour une source ponctuelle sur un fond de ciel, le signal croît avec la surface collectrice \(\propto D^2\). L’aire de la FEP limitée par la diffraction diminue comme \(D^{-2}\), et le fond qu’elle contient baisse du même facteur. Le temps nécessaire pour atteindre un RSB donné varie donc comme \(D^{-4}\). C’est la raison la plus profonde pour laquelle le JWST mesure 6,5 m et non 2,4 m.</p>
<h3>Émission thermique</h3>
<p>Toute surface rayonne avec la luminance de Planck \(B_\lambda(T) = \frac{2hc^2}{\lambda^5}\big/\left(e^{hc/\lambda kT}-1\right)\). Un télescope à température ambiante a son maximum près de 10 µm (Wien : \(\lambda_\text{max} = 2898\,\mu\text{m K}/T\)) et surpasserait en éclat, de nombreux ordres de grandeur, les faibles galaxies qu’étudie le JWST. Le pare-soleil à cinq couches refroidit passivement l’optique à environ 40 K. Les détecteurs de MIRI ont besoin d’un cryoréfrigérateur pour atteindre environ 7 K.</p>
</div><div>
<h3>Le coronographe</h3>
<p>Une planète semblable à la Terre, vue en lumière réfléchie, est \(\sim10^{-10}\) fois aussi lumineuse que son étoile, à une séparation d’environ 0,1″ pour une étoile située à 10 pc. Un coronographe de Lyot élimine la lumière de l’étoile en trois étapes de Fourier :</p>
\[E_\text{focal} = \mathcal F\{P\},\quad E_\text{Lyot} = \mathcal F^{-1}\{(1-M)\,E_\text{focal}\},\quad E_\text{final} = \mathcal F\{L\cdot E_\text{Lyot}\}.\]
<p>Le masque occultant \(M\) bloque le cœur de la FEP de l’étoile. La lumière qui lui échappe a perdu ses basses fréquences ; dans la pupille réimagée (le plan de Lyot), elle se concentre donc en anneaux brillants au bord de la pupille. Un diaphragme de Lyot \(L\) légèrement sous-dimensionné bloque ces anneaux. La lumière d’une planète située hors de l’axe évite le masque et passe presque intacte. L’<em>angle de travail intérieur</em> est à peu près égal au rayon du masque.</p>
<h3>Le fond de speckles</h3>
<p>La vue 3-D dessine l’instrument comme un montage 4f : chaque lentille est à une distance focale des plans qui l’entourent, si bien que le plan focal contient la transformée de Fourier de la pupille et le plan de Lyot une image de la pupille. Chaque plan porte le champ calculé pour les figures 2-D. Les rayons de l’étoile s’arrêtent au masque, et ce que le masque diffracte apparaît dans le plan de Lyot comme l’anneau brillant au bord de la pupille, où le diaphragme l’élimine. Les rayons sont schématiques ; les champs sur les plans sont calculés.</p>
<p>Les erreurs de front d’onde dispersent la lumière de l’étoile en speckles qui ressemblent exactement à des planètes. Une ondulation sinusoïdale de hauteur \(h\) sur le front d’onde crée une paire de speckles de contraste \((\pi h/\lambda)^2\). Atteindre \(10^{-10}\) dans le visible exige un front d’onde stable au <strong>picomètre</strong> près. C’est pourquoi le coronographe du télescope Roman et le futur Habitable Worlds Observatory associent des coronographes à des miroirs déformables, dont les boucles d’asservissement creusent une « zone sombre » (<em>dark hole</em>) autour de l’étoile. Augmentez le curseur de l’erreur de front d’onde pour voir la planète disparaître parmi les speckles.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Resolución y muestreo</h3>
<p>Un telescopio limitado por difracción resuelve \(\theta_R = 1{,}22\,\lambda/D\). Para registrar esa resolución, los píxeles deben muestrear según Nyquist la frecuencia de corte óptica \(D/\lambda\), lo que da una escala de píxel \(p \le \lambda/(2D)\). Por eso la NIRCam del JWST se divide en 2,4 µm en un canal de onda corta (0,031″, Nyquist a 2 µm) y otro de onda larga (0,063″, Nyquist a 4 µm). Las cámaras submuestreadas, como la WFC3/IR del Hubble, recuperan la resolución mediante <em>dithering</em>: toman varias exposiciones desplazadas fracciones de píxel y las combinan con el método drizzle.</p>
<h3>Sensibilidad</h3>
<p>Para una fuente puntual sobre un fondo de cielo, la señal crece con el área colectora \(\propto D^2\). El área de la PSF limitada por difracción disminuye como \(D^{-2}\), de modo que el fondo que contiene baja en el mismo factor. El tiempo necesario para alcanzar una SNR dada varía entonces como \(D^{-4}\). Esta es la razón más profunda de que el JWST mida 6,5 m y no 2,4 m.</p>
<h3>Emisión térmica</h3>
<p>Toda superficie brilla con la radiancia de Planck \(B_\lambda(T) = \frac{2hc^2}{\lambda^5}\big/\left(e^{hc/\lambda kT}-1\right)\). Un telescopio a temperatura ambiente tiene su máximo cerca de 10 µm (Wien: \(\lambda_\text{max} = 2898\,\mu\text{m K}/T\)) y superaría en muchos órdenes de magnitud el brillo de las débiles galaxias que estudia el JWST. El parasol de cinco capas enfría la óptica de forma pasiva hasta unos 40 K. Los detectores de MIRI necesitan un criorrefrigerador para llegar a unos 7 K.</p>
</div><div>
<h3>El coronógrafo</h3>
<p>Un planeta parecido a la Tierra, visto en luz reflejada, es \(\sim10^{-10}\) veces tan brillante como su estrella, a una separación de unos 0,1″ de una estrella situada a 10 pc. Un coronógrafo de Lyot elimina la luz de la estrella en tres pasos de Fourier:</p>
\[E_\text{focal} = \mathcal F\{P\},\quad E_\text{Lyot} = \mathcal F^{-1}\{(1-M)\,E_\text{focal}\},\quad E_\text{final} = \mathcal F\{L\cdot E_\text{Lyot}\}.\]
<p>La máscara ocultadora \(M\) bloquea el núcleo de la PSF de la estrella. La luz que la esquiva ha perdido sus frecuencias bajas, así que en la pupila reimaginada (el plano de Lyot) se concentra en anillos brillantes en los bordes de la pupila. Un diafragma de Lyot \(L\) algo menor que la pupila bloquea esos anillos. La luz de un planeta fuera del eje no toca la máscara y pasa casi intacta. El <em>ángulo de trabajo interior</em> es aproximadamente el radio de la máscara.</p>
<h3>El fondo de speckles</h3>
<p>La vista 3-D dibuja el instrumento como un montaje 4f: cada lente está a una distancia focal de los planos de ambos lados, de modo que el plano focal contiene la transformada de Fourier de la pupila y el plano de Lyot, una imagen de la pupila. Cada plano lleva el campo calculado para las figuras 2-D. Los rayos de la luz estelar terminan en la máscara, y lo que la máscara difracta aparece en el plano de Lyot como el anillo brillante del borde de la pupila, donde el diafragma lo elimina. Los rayos son esquemáticos; los campos en los planos están calculados.</p>
<p>Los errores del frente de onda dispersan la luz de la estrella en speckles idénticos a planetas. Una ondulación sinusoidal de altura \(h\) en el frente de onda crea un par de speckles de contraste \((\pi h/\lambda)^2\). Llegar a \(10^{-10}\) en el visible exige un frente de onda estable a nivel de <strong>picómetros</strong>. Por eso el coronógrafo del telescopio Roman y el futuro Habitable Worlds Observatory combinan coronógrafos con espejos deformables, cuyos bucles de control excavan una «zona oscura» (<em>dark hole</em>) alrededor de la estrella. Sube el control del error del frente de onda y verás cómo el planeta desaparece entre los speckles.</p>
</div></div>` },
];
