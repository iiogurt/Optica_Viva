// Atmospheric seeing & AO: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '16a00449',
  de: r`<p>Schau an einem heißen Tag über eine Straße, und die Landschaft dahinter flimmert. Dem Sternenlicht geht es auf seinem Weg nach unten genauso: Blasen aus wärmerer und kühlerer Luft lenken es unterschiedlich stark ab. Das Bild eines Sterns tanzt und zerfällt in flackernde Flecken, die Speckles, und eine lange Belichtung verwischt sie zu einem unscharfen Klecks, der oft viele Dutzend Mal größer ist als das, was das Teleskop sonst zeigen könnte. In der Astronomie heißt das <strong>Seeing</strong>. Deshalb stehen Sternwarten auf Berggipfeln, und deshalb fliegen Teleskope in den Weltraum.</p>
<p>Die <strong>adaptive Optik</strong> hält dagegen: Ein Sensor misst die Verzerrung Hunderte Male pro Sekunde, und ein biegsamer Spiegel verformt sich so, dass er sie aufhebt.</p>`,
  fr: r`<p>Regardez au-dessus d’une route un jour de canicule : le paysage derrière ondule. La lumière des étoiles subit le même sort en descendant vers nous : des poches d’air plus chaud et plus froid la dévient chacune un peu différemment. L’image d’une étoile danse et se brise en petites taches scintillantes, les speckles, et une longue pose les étale en une tache floue, souvent des dizaines de fois plus grande que ce que le télescope pourrait montrer sans cela. Les astronomes appellent cela le <strong>seeing</strong>. C’est pourquoi les observatoires se trouvent au sommet des montagnes, et pourquoi des télescopes vont dans l’espace.</p>
<p>L’<strong>optique adaptative</strong> contre-attaque : un capteur mesure la déformation des centaines de fois par seconde, et un miroir souple se courbe pour l’annuler.</p>`,
  es: r`<p>Mira por encima de una carretera en un día de calor y verás temblar el paisaje del fondo. A la luz de las estrellas le pasa lo mismo al bajar: bolsas de aire más caliente y más frío la desvían en cantidades ligeramente distintas. La imagen de una estrella baila y se rompe en motas parpadeantes, los speckles, y una exposición larga las emborrona en una mancha difusa, a menudo decenas de veces mayor que lo que el telescopio podría mostrar sin aire. Los astrónomos lo llaman <strong>seeing</strong>. Por eso los observatorios están en las cumbres de las montañas y por eso hay telescopios en el espacio.</p>
<p>La <strong>óptica adaptativa</strong> contraataca: un sensor mide la distorsión cientos de veces por segundo y un espejo flexible se curva para anularla.</p>` },
// try 1
{ of: '4791922b',
  de: r`Stelle die Korrektur auf <strong>Keine</strong> und vergleiche die Langzeitbelichtung mit der Beugungsgrenze rechts. Wie viele Male größer ist der Klecks?`,
  fr: r`Réglez la correction sur <strong>Aucune</strong> et comparez la pose longue avec la limite de diffraction, à droite. Combien de fois la tache est-elle plus grande ?`,
  es: r`Pon la corrección en <strong>Ninguna</strong> y compara la exposición larga con el límite de difracción, a la derecha. ¿Cuántas veces mayor es la mancha?` },
// try 2
{ of: 'ee814782',
  de: r`Schalte auf <strong>Volle AO</strong> und erhöhe dann die <strong>Windgeschwindigkeit</strong> auf 40 m/s: Der Spiegel kommt nicht mehr mit.`,
  fr: r`Passez à <strong>OA complète</strong>, puis portez la <strong>vitesse du vent</strong> à 40 m/s : le miroir n’arrive plus à suivre.`,
  es: r`Cambia a <strong>OA completa</strong> y sube después la <strong>velocidad del viento</strong> a 40 m/s: el espejo ya no da abasto.` },
// try 3
{ of: '15938ef1',
  de: r`Verschiebe bei voller AO die <strong>Wellenlänge</strong> von 0,5 auf 2,2 µm. Die Korrektur gelingt im Infraroten viel besser, und dort beobachten auch die meisten Anlagen mit adaptiver Optik.`,
  fr: r`Avec l’OA complète, faites passer la <strong>longueur d’onde</strong> de 0,5 à 2,2 µm. La correction marche bien mieux dans l’infrarouge, et c’est là qu’observent la plupart des systèmes d’optique adaptative.`,
  es: r`Con la OA completa, lleva la <strong>longitud de onda</strong> de 0,5 a 2,2 µm. La corrección funciona mucho mejor en el infrarrojo, y es ahí donde observa la mayoría de los sistemas de óptica adaptativa.` },
// rule
{ of: '9097dda5',
  de: r`\[\text{Seeing} \approx \frac{\lambda}{r_0}\qquad\text{gegenüber}\qquad \text{Beugung} \approx 1{,}22\,\frac{\lambda}{D}\]
<p>Der Fried-Parameter \(r_0\) ist die Breite eines Luftpakets, das Licht nahezu gleichmäßig ablenkt: 10–20 cm im sichtbaren Licht an einem guten Standort. Ein Teleskop, das größer ist als \(r_0\), löst nicht feiner auf als eines mit dem Durchmesser \(r_0\). Beispiel: Mit \(r_0 = 12\) cm bei 0,5 µm beträgt das Seeing \(0{,}98 \times 0{,}5\,\mu\text{m}/0{,}12\,\text{m} \approx 0{,}84″\), während ein 4-m-Teleskop 0,03″ erreichen könnte, also etwa 27-mal schärfer wäre.</p>
<p>\(r_0\) wächst mit der Wellenlänge wie \(\lambda^{6/5}\). Zum Infraroten hin wird das Seeing deshalb langsam besser (\(\propto\lambda^{-1/5}\)), während die Beugungsgrenze schlechter wird. Die Lücke, die die adaptive Optik schließen muss, ist dort am kleinsten.</p>`,
  fr: r`\[\text{seeing} \approx \frac{\lambda}{r_0}\qquad\text{contre}\qquad \text{diffraction} \approx 1{,}22\,\frac{\lambda}{D}\]
<p>Le paramètre de Fried \(r_0\) est la largeur d’une zone d’air qui dévie la lumière de façon presque uniforme : 10 à 20 cm en lumière visible sur un bon site. Un télescope plus grand que \(r_0\) ne résout pas mieux qu’un télescope de diamètre \(r_0\). Exemple : avec \(r_0 = 12\) cm à 0,5 µm, le seeing vaut \(0{,}98 \times 0{,}5\,\mu\text{m}/0{,}12\,\text{m} \approx 0{,}84″\), alors qu’un télescope de 4 m pourrait atteindre 0,03″, soit une image environ 27 fois plus nette.</p>
<p>\(r_0\) croît avec la longueur d’onde comme \(\lambda^{6/5}\) : le seeing s’améliore donc lentement vers l’infrarouge (\(\propto\lambda^{-1/5}\)), tandis que la limite de diffraction se dégrade. C’est là que l’écart à combler par l’optique adaptative est le plus petit.</p>`,
  es: r`\[\text{seeing} \approx \frac{\lambda}{r_0}\qquad\text{frente a}\qquad \text{difracción} \approx 1{,}22\,\frac{\lambda}{D}\]
<p>El parámetro de Fried \(r_0\) es la anchura de una zona de aire que desvía la luz de manera casi uniforme: 10–20 cm en luz visible en un buen emplazamiento. Un telescopio mayor que \(r_0\) no resuelve más que uno de diámetro \(r_0\). Ejemplo: con \(r_0 = 12\) cm a 0,5 µm, el seeing es de \(0{,}98 \times 0{,}5\,\mu\text{m}/0{,}12\,\text{m} \approx 0{,}84″\), mientras que un telescopio de 4 m podría llegar a 0,03″, unas 27 veces más nítido.</p>
<p>\(r_0\) crece con la longitud de onda como \(\lambda^{6/5}\), de modo que el seeing mejora despacio hacia el infrarrojo (\(\propto\lambda^{-1/5}\)) mientras que el límite de difracción empeora. Ahí es donde la brecha que debe cerrar la óptica adaptativa es menor.</p>` },
// rule, limits
{ of: '10374b5b',
  de: r`Sie setzt Kolmogorow-Turbulenz mit einer sehr großen äußeren Skala voraus. Bei Teleskopen, die an die äußere Skala heranreichen (einige zehn Meter), ist das tatsächliche Seeing-Scheibchen kleiner, als \(\lambda/r_0\) vorhersagt, und ein Teleskop, das kleiner ist als \(r_0\), wird stattdessen durch die Beugung begrenzt. In echten Nächten ändert sich \(r_0\) von Minute zu Minute.`,
  fr: r`Elle suppose une turbulence de Kolmogorov avec une très grande échelle externe. Pour les télescopes qui approchent cette échelle externe (des dizaines de mètres), la vraie tache de seeing est plus petite que ne le prédit \(\lambda/r_0\), et un télescope plus petit que \(r_0\) est limité par la diffraction. Au cours d’une vraie nuit, \(r_0\) change d’une minute à l’autre.`,
  es: r`Supone turbulencia de Kolmogórov con una escala externa muy grande. En los telescopios que se acercan a la escala externa (decenas de metros), el disco de seeing real es menor de lo que predice \(\lambda/r_0\), y un telescopio más pequeño que \(r_0\) está limitado, en cambio, por la difracción. En las noches reales \(r_0\) cambia de un minuto a otro.` },
// theory, title
{ of: '2e044efc',
  de: 'Kolmogorow-Turbulenz und ihre Korrektur',
  fr: 'La turbulence de Kolmogorov et sa correction',
  es: 'La turbulencia de Kolmogórov y su corrección' },
// theory
{ of: '91b511b8',
  de: r`<div class="theory-cols"><div>
<h3>Statistik der Brechzahl</h3>
<p>Im Inertialbereich zwischen der äußeren Skala \(L_0\) (einige zehn Meter) und der inneren Skala \(l_0\) (Millimeter) liefert die Theorie von Kolmogorow die Strukturfunktion der Brechzahl \(D_n(r) = C_n^2 r^{2/3}\). Integriert man sie entlang der Sichtlinie, so erhält man eine Phasenstrukturfunktion \(D_\phi(r) = 6{,}88\,(r/r_0)^{5/3}\) mit dem <strong>Fried-Parameter</strong></p>
\[r_0 = \left[0{,}423\,k^2\sec\zeta\int C_n^2(h)\,dh\right]^{-3/5}\ \propto\ \lambda^{6/5}.\]
<p>\(r_0\) ist der Durchmesser, über den der Wellenfrontfehler etwa 1 rad RMS beträgt. Ein Teleskop, das größer ist als \(r_0\), ist durch das Seeing begrenzt; seine Halbwertsbreite \(\approx0{,}98\,\lambda/r_0\) hängt dann nicht von der Teleskopöffnung ab. Weil \(r_0\) wie \(\lambda^{6/5}\) wächst, wird das Seeing zum Infraroten hin langsam besser, während die Beugungsgrenze schlechter wird. Bei welcher Wellenlänge sich beide kreuzen, bestimmen Standort und Öffnung.</p>
<h3>Einen Phasenschirm simulieren</h3>
<p>Die spektrale Leistungsdichte der Phase bei Von-Kármán-Turbulenz ist</p>
\[\Phi_\phi(\kappa) = 0{,}023\,r_0^{-5/3}\left(\kappa^2 + L_0^{-2}\right)^{-11/6}.\]
<p>Um einen Phasenschirm zu erzeugen, filtert man komplexes weißes Gauß-Rauschen mit \(\sqrt{\Phi_\phi}\,\Delta\kappa\) und wendet die inverse FFT an. Das FFT-Gitter kann keine Skalen darstellen, die größer sind als es selbst. Drei Stufen von Subharmonischen (Lane et al. 1992) stellen deshalb die fehlende Leistung der niedrigen Ordnungen wieder her, vor allem den Tip-Tilt. Nach der Taylor-Hypothese der eingefrorenen Strömung wandert der Schirm mit der Windgeschwindigkeit; daraus folgt die Kohärenzzeit \(\tau_0 = 0{,}314\,r_0/v\).</p>
</div><div>
<p>Die 3-D-Ansicht zeichnet den Streifen des Schirms, den die Pupille überstreicht, als Relief; die Höhe ist die Phase in Wellenlängen bei der Beobachtungswellenlänge. Über der Pupille zeigt sie im selben Maßstab die Wellenfront, die dem Teleskop nach der Korrektur bleibt, ohne den Piston-Anteil. Ohne Korrektur hat dieser Rest dieselben Hügel wie der Schirm, nur der Mittelwert fehlt. Die Tip-Tilt-Korrektur nimmt die Gesamtneigung heraus. Volle AO lässt nur übrig, wofür die Aktuatoren des verformbaren Spiegels zu grob verteilt oder zu langsam sind.</p>
<h3>Seeing an deiner Kamera</h3>
<p>Der Kamerateil behandelt das Livebild als Blick durch ein langbrennweitiges Objektiv mit dem Öffnungsdurchmesser \(D\) und durch eine einzige turbulente Schicht in der Entfernung \(z\). Sie steht stellvertretend für Turbulenz, die über einen waagerechten Weg verteilt ist. Ein Bildpunkt unter dem Winkel \(\theta\) blickt durch die Stelle \(\theta z\) der Schicht und wird um die über die Öffnung gemittelte Neigung der Wellenfront verschoben (G-Tilt). Im Frequenzraum ist diese Mittelung ein Produkt mit \(2J_1(\pi D f)/(\pi D f)\); die beiden Neigungskarten ergeben sich also direkt per FFT aus dem Spektrum der Phase. Ihre Varianz je Achse beträgt \(0{,}170\,(\lambda/D)^2(D/r_0)^{5/3}\) für Kolmogorow-Turbulenz (Tyler), unabhängig von der Wellenlänge, und weniger bei endlicher äußerer Skala (hier 2 m, ein Weg in Bodennähe). Punkte, die näher als etwa \(D/z\) beieinanderliegen, bewegen sich gemeinsam. Der Wind trägt die Karten über das Bild (eingefrorene Strömung). Die Unschärfe, die in jeder kurzen Belichtung bleibt, folgt Frieds MTF ohne Tip-Tilt, \(\exp\{-3{,}44(\lambda f/r_0)^{5/3}[1-(\lambda f/D)^{1/3}]\}\), multipliziert mit der Beugungs-MTF. Angewendet wird sie als Gauß-Kurve gleicher Halbwertsbreite bei 550 nm. Die Szintillation bleibt unberücksichtigt.</p>
<h3>Kurze und lange Belichtungen</h3>
<p>Belichtungen, die kürzer sind als \(\tau_0\), frieren die Atmosphäre ein. Die PSF zerfällt in etwa \((D/r_0)^2\) <em>Speckles</em>, jeder mit der beugungsbegrenzten Größe \(\lambda/D\). Das nutzt die Speckle-Interferometrie (Labeyrie, 1970). Lange Belichtungen mitteln die Speckles zum glatten Seeing-Halo, dessen Langzeit-OTF \(\exp[-3{,}44(\lambda\nu/r_0)^{5/3}]\) ist.</p>
<h3>Fehlerbudget der adaptiven Optik</h3>
<p>Die restliche Wellenfrontvarianz ist die Summe unabhängiger Beiträge (Noll 1976; Hardy 1998): Anpassungsfehler des Spiegels, Verzögerung des Reglers, Rauschen des Wellenfrontsensors und Anisoplanasie.</p>
\[\sigma^2 = \underbrace{0{,}28\left(\tfrac{d}{r_0}\right)^{5/3}}_\text{fitting} + \underbrace{\left(\tfrac{\tau}{\tau_0}\right)^{5/3}}_\text{servo lag} + \sigma^2_\text{WFS noise} + \sigma^2_\text{aniso}\ ,\]
<p>Das Strehl-Verhältnis ist \(S\approx e^{-\sigma^2}\). Entfernt man nur den Tip-Tilt, so sinkt die unkorrigierte Varianz von \(1{,}03(D/r_0)^{5/3}\) auf \(0{,}134(D/r_0)^{5/3}\): Der größte Teil der Phasenvarianz ist weg, aber fast nichts von der Struktur hoher Ordnung, die die Speckles bildet. Der verformbare Spiegel tastet die Phase hier auf einem Gitter von \((n+1)^2\) Aktuatoren ab und interpoliert bilinear (pyramidenförmige Einflussfunktionen). Übrig bleiben der Anpassungsfehler bei hohen Ortsfrequenzen und der Verzögerungsfehler, weil die angewendete Korrektur schon um \(\tau\) veraltet ist. Im Infraroten ist AO viel einfacher: \(r_0\) und \(\tau_0\) wachsen beide wie \(\lambda^{6/5}\), also genügen weniger und langsamere Aktuatoren.</p>
<h3>Warum in den Weltraum?</h3>
<p>Oberhalb der Atmosphäre ist \(C_n^2 = 0\). Hubble und JWST sind deshalb über ihr ganzes Bildfeld und bei jeder Wellenlänge, die sie abdecken, beugungsbegrenzt. Sie entgehen auch dem Airglow, den Absorptionsbanden und dem isoplanatischen Winkel, der die AO-Korrektur am Boden auf wenige Bogensekunden um einen Leitstern beschränkt.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Statistique de l’indice de réfraction</h3>
<p>Dans le domaine inertiel, entre l’échelle externe \(L_0\) (des dizaines de mètres) et l’échelle interne \(l_0\) (des millimètres), la théorie de Kolmogorov donne la fonction de structure de l’indice de réfraction \(D_n(r) = C_n^2 r^{2/3}\). Intégrée le long de la ligne de visée, elle conduit à une fonction de structure de phase \(D_\phi(r) = 6{,}88\,(r/r_0)^{5/3}\), où intervient le <strong>paramètre de Fried</strong></p>
\[r_0 = \left[0{,}423\,k^2\sec\zeta\int C_n^2(h)\,dh\right]^{-3/5}\ \propto\ \lambda^{6/5}.\]
<p>\(r_0\) est le diamètre sur lequel l’erreur de front d’onde vaut environ 1 rad RMS. Un télescope plus grand que \(r_0\) est limité par le seeing, avec une largeur à mi-hauteur \(\approx0{,}98\,\lambda/r_0\) indépendante de l’ouverture. Comme \(r_0\) croît en \(\lambda^{6/5}\), le seeing s’améliore lentement vers l’infrarouge, tandis que la limite de diffraction se dégrade. Les deux se croisent à une longueur d’onde fixée par le site et par l’ouverture.</p>
<h3>Simuler un écran de phase</h3>
<p>La densité spectrale de puissance de la phase, pour une turbulence de von Kármán, est</p>
\[\Phi_\phi(\kappa) = 0{,}023\,r_0^{-5/3}\left(\kappa^2 + L_0^{-2}\right)^{-11/6}.\]
<p>On synthétise un écran en filtrant un bruit blanc gaussien complexe par \(\sqrt{\Phi_\phi}\,\Delta\kappa\), puis en prenant sa FFT inverse. La grille de la FFT ne peut pas représenter d’échelles plus grandes qu’elle-même ; trois niveaux de sous-harmoniques (Lane et al. 1992) rétablissent donc la puissance manquante aux bas ordres, en particulier le tip-tilt. L’hypothèse de Taylor, dite de l’écoulement figé, déplace l’écran à la vitesse du vent, d’où un temps de cohérence \(\tau_0 = 0{,}314\,r_0/v\).</p>
</div><div>
<p>La vue 3D représente en relief la bande de l’écran que balaie la pupille ; la hauteur est la phase en longueurs d’onde, à la longueur d’onde d’observation. Au-dessus de la pupille, elle dessine à la même échelle le front d’onde qui reste au télescope après correction, piston retiré. Sans correction, le résidu a les mêmes collines que l’écran, à la moyenne près. La correction du tip-tilt enlève la pente générale. L’OA complète ne laisse que ce que les actionneurs du miroir déformable, trop espacés ou trop lents, ne peuvent pas suivre.</p>
<h3>Le seeing sur votre caméra</h3>
<p>La section caméra traite le flux vidéo comme la vue à travers un téléobjectif d’ouverture \(D\) et une seule couche turbulente à la distance \(z\), qui remplace une turbulence répartie le long d’un trajet horizontal. Un point de la vue situé à l’angle \(\theta\) regarde à travers la zone de la couche située en \(\theta z\) ; il est déplacé de l’inclinaison du front d’onde moyennée sur l’ouverture (G-tilt). Dans le domaine des fréquences, cette moyenne est un produit par \(2J_1(\pi D f)/(\pi D f)\), si bien que les deux cartes d’inclinaison s’obtiennent directement par FFT à partir du spectre de phase. Leur variance par axe est \(0{,}170\,(\lambda/D)^2(D/r_0)^{5/3}\) pour une turbulence de Kolmogorov (Tyler), indépendante de la longueur d’onde, et moindre avec une échelle externe finie (2 m ici, un trajet près du sol). Des points séparés de moins d’environ \(D/z\) bougent ensemble. Le vent transporte les cartes à travers la vue (écoulement figé). Le flou restant dans chaque pose courte suit la FTM de Fried sans tip-tilt, \(\exp\{-3{,}44(\lambda f/r_0)^{5/3}[1-(\lambda f/D)^{1/3}]\}\), multipliée par la FTM de diffraction. Il est appliqué sous la forme d’une gaussienne de même largeur à mi-hauteur, à 550 nm. La scintillation est négligée.</p>
<h3>Poses courtes et poses longues</h3>
<p>Une pose plus courte que \(\tau_0\) fige l’atmosphère. La FEP se brise en \((D/r_0)^2\) <em>speckles</em> environ, chacun de la taille limitée par la diffraction \(\lambda/D\). L’interférométrie des speckles (Labeyrie, 1970) les exploite. Une pose longue moyenne les speckles en un halo de seeing lisse, dont la FTO en pose longue est \(\exp[-3{,}44(\lambda\nu/r_0)^{5/3}]\).</p>
<h3>Bilan d’erreur de l’optique adaptative</h3>
<p>La variance résiduelle du front d’onde est la somme de termes indépendants (Noll 1976 ; Hardy 1998) : l’erreur d’ajustement du miroir, le retard de l’asservissement, le bruit de l’analyseur de front d’onde et l’anisoplanétisme.</p>
\[\sigma^2 = \underbrace{0{,}28\left(\tfrac{d}{r_0}\right)^{5/3}}_\text{fitting} + \underbrace{\left(\tfrac{\tau}{\tau_0}\right)^{5/3}}_\text{servo lag} + \sigma^2_\text{WFS noise} + \sigma^2_\text{aniso}\ ,\]
<p>Le rapport de Strehl est \(S\approx e^{-\sigma^2}\). Retirer le seul tip-tilt ramène la variance non corrigée de \(1{,}03(D/r_0)^{5/3}\) à \(0{,}134(D/r_0)^{5/3}\) : c’est l’essentiel de la variance de phase, mais presque rien de la structure d’ordre élevé qui forme les speckles. Le miroir déformable échantillonne ici la phase sur une grille de \((n+1)^2\) actionneurs et interpole de façon bilinéaire (fonctions d’influence en pyramide). Le résidu comprend l’erreur d’ajustement aux hautes fréquences spatiales et l’erreur de retard, due à une correction déjà vieille de \(\tau\) quand on l’applique. L’OA est bien plus facile dans l’infrarouge : \(r_0\) et \(\tau_0\) croissent tous deux en \(\lambda^{6/5}\), si bien que des actionneurs moins nombreux et plus lents suffisent.</p>
<h3>Pourquoi aller dans l’espace</h3>
<p>Au-dessus de l’atmosphère, \(C_n^2 = 0\) : Hubble et JWST sont donc limités par la diffraction dans tout leur champ et à toutes les longueurs d’onde qu’ils couvrent. Ils échappent aussi à la luminescence nocturne, aux bandes d’absorption et à l’angle d’isoplanétisme, qui limite au sol la correction par OA à quelques secondes d’arc autour d’une étoile guide.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Estadística del índice de refracción</h3>
<p>En el intervalo inercial, entre la escala externa \(L_0\) (decenas de metros) y la escala interna \(l_0\) (milímetros), la teoría de Kolmogórov da la función de estructura del índice de refracción \(D_n(r) = C_n^2 r^{2/3}\). Integrada a lo largo de la línea de visión, conduce a una función de estructura de la fase \(D_\phi(r) = 6{,}88\,(r/r_0)^{5/3}\), con el <strong>parámetro de Fried</strong></p>
\[r_0 = \left[0{,}423\,k^2\sec\zeta\int C_n^2(h)\,dh\right]^{-3/5}\ \propto\ \lambda^{6/5}.\]
<p>\(r_0\) es el diámetro sobre el que el error del frente de onda es de aproximadamente 1 rad RMS. Un telescopio mayor que \(r_0\) está limitado por el seeing, con una anchura a media altura \(\approx0{,}98\,\lambda/r_0\) independiente de la apertura. Como \(r_0\) crece como \(\lambda^{6/5}\), el seeing mejora despacio hacia el infrarrojo mientras que el límite de difracción empeora. Ambos se cruzan en una longitud de onda que fijan el emplazamiento y la apertura.</p>
<h3>Simular una pantalla de fase</h3>
<p>La densidad espectral de potencia de la fase en la turbulencia de von Kármán es</p>
\[\Phi_\phi(\kappa) = 0{,}023\,r_0^{-5/3}\left(\kappa^2 + L_0^{-2}\right)^{-11/6}.\]
<p>Para sintetizar una pantalla se filtra ruido blanco gaussiano complejo con \(\sqrt{\Phi_\phi}\,\Delta\kappa\) y se aplica la FFT inversa. La malla de la FFT no puede representar escalas mayores que ella misma, así que tres niveles de subarmónicos (Lane et al. 1992) restituyen la potencia que falta en los órdenes bajos, sobre todo el tip-tilt. Según la hipótesis de flujo congelado de Taylor, la pantalla se desplaza a la velocidad del viento, lo que da un tiempo de coherencia \(\tau_0 = 0{,}314\,r_0/v\).</p>
</div><div>
<p>La vista 3D dibuja en relieve la banda de la pantalla que barre la pupila; la altura es la fase en ondas a la longitud de onda de observación. Sobre la pupila dibuja, a la misma escala, el frente de onda que le queda al telescopio tras la corrección, sin el pistón. Sin corrección, el residuo tiene las mismas colinas que la pantalla, salvo la media. La corrección de tip-tilt quita la pendiente general. La OA completa deja solo lo que los actuadores del espejo deformable, demasiado separados o demasiado lentos, no pueden seguir.</p>
<h3>El seeing en tu cámara</h3>
<p>La sección de la cámara trata el vídeo como la vista a través de un teleobjetivo de apertura \(D\) y de una sola capa turbulenta a la distancia \(z\), que representa la turbulencia repartida a lo largo de un trayecto horizontal. Un punto de la vista situado en el ángulo \(\theta\) mira a través de la zona de la capa situada en \(\theta z\) y se desplaza según la inclinación del frente de onda promediada sobre la apertura (G-tilt). En el dominio de la frecuencia, ese promedio es un producto por \(2J_1(\pi D f)/(\pi D f)\), de modo que los dos mapas de inclinación salen directamente del espectro de fase mediante FFT. Su varianza por eje es \(0{,}170\,(\lambda/D)^2(D/r_0)^{5/3}\) para la turbulencia de Kolmogórov (Tyler), independiente de la longitud de onda, y menor con una escala externa finita (aquí 2 m, un trayecto cercano al suelo). Los puntos separados menos de aproximadamente \(D/z\) se mueven juntos. El viento arrastra los mapas por la vista (flujo congelado). El desenfoque que queda en cada exposición corta sigue la MTF de Fried sin tip-tilt, \(\exp\{-3{,}44(\lambda f/r_0)^{5/3}[1-(\lambda f/D)^{1/3}]\}\), multiplicada por la MTF de difracción. Se aplica como una gaussiana de la misma anchura a media altura, a 550 nm. No se tiene en cuenta el centelleo.</p>
<h3>Exposiciones cortas y largas</h3>
<p>Las exposiciones más cortas que \(\tau_0\) congelan la atmósfera. La PSF se rompe en unos \((D/r_0)^2\) <em>speckles</em>, cada uno del tamaño limitado por difracción \(\lambda/D\). La interferometría de speckles (Labeyrie, 1970) los aprovecha. Las exposiciones largas promedian los speckles en el halo suave del seeing, cuya OTF de larga exposición es \(\exp[-3{,}44(\lambda\nu/r_0)^{5/3}]\).</p>
<h3>Presupuesto de error de la óptica adaptativa</h3>
<p>La varianza residual del frente de onda es la suma de términos independientes (Noll 1976; Hardy 1998): el error de ajuste del espejo, el retardo del servo, el ruido del sensor de frente de onda y el anisoplanatismo.</p>
\[\sigma^2 = \underbrace{0{,}28\left(\tfrac{d}{r_0}\right)^{5/3}}_\text{fitting} + \underbrace{\left(\tfrac{\tau}{\tau_0}\right)^{5/3}}_\text{servo lag} + \sigma^2_\text{WFS noise} + \sigma^2_\text{aniso}\ ,\]
<p>La razón de Strehl es \(S\approx e^{-\sigma^2}\). Quitar solo el tip-tilt reduce la varianza sin corregir de \(1{,}03(D/r_0)^{5/3}\) a \(0{,}134(D/r_0)^{5/3}\): es la mayor parte de la varianza de fase, pero casi nada de la estructura de orden alto que forma los speckles. El espejo deformable muestrea aquí la fase en una malla de \((n+1)^2\) actuadores e interpola de forma bilineal (funciones de influencia piramidales). El residuo es el error de ajuste en las frecuencias espaciales altas más el error de retardo que resulta de aplicar una corrección que ya tiene una antigüedad \(\tau\). La OA es mucho más fácil en el infrarrojo: tanto \(r_0\) como \(\tau_0\) crecen como \(\lambda^{6/5}\), así que bastan actuadores menos numerosos y más lentos.</p>
<h3>Por qué ir al espacio</h3>
<p>Por encima de la atmósfera \(C_n^2 = 0\), de modo que el Hubble y el JWST están limitados por difracción en todo su campo y en todas las longitudes de onda que cubren. También escapan a la luminiscencia nocturna, a las bandas de absorción y al ángulo isoplanático, que en tierra restringe la corrección de la OA a unos pocos segundos de arco alrededor de una estrella guía.</p>
</div></div>` },
// check, question
{ of: 'f50e5a46',
  de: 'Warum funkeln Sterne, Planeten aber meistens nicht?',
  fr: 'Pourquoi les étoiles scintillent-elles, alors que les planètes ne scintillent presque pas ?',
  es: '¿Por qué titilan las estrellas y los planetas casi nunca?' },
// check, option 1
{ of: '8ff448d5',
  de: 'Sterne ändern ihre Helligkeit schnell',
  fr: 'Les étoiles changent rapidement d’éclat',
  es: 'Las estrellas cambian de brillo rápidamente' },
// check, option 2
{ of: '01a2261e',
  de: 'Turbulente Luft lenkt das punktförmige Licht eines Sterns ab; beim kleinen Scheibchen eines Planeten mittelt sich das heraus',
  fr: 'L’air turbulent dévie la lumière ponctuelle d’une étoile ; le petit disque d’une planète en fait la moyenne',
  es: 'El aire turbulento desvía la luz de una estrella, que es un punto; el pequeño disco de un planeta lo promedia' },
// check, option 3
{ of: '0439dbce',
  de: 'Planeten sind näher, deshalb ist ihr Licht stärker',
  fr: 'Les planètes sont plus proches, donc leur lumière est plus forte',
  es: 'Los planetas están más cerca, así que su luz es más intensa' },
// check, why
{ of: 'ba94c4b7',
  de: 'Blasen aus wärmerer und kühlerer Luft lenken das Sternenlicht unterschiedlich stark ab. Ein Stern ist ein Punkt, also tanzt und flackert sein ganzes Bild. Ein Planet ist ein kleines Scheibchen aus vielen Punkten, die unabhängig voneinander flackern, und das mittelt sich heraus.',
  fr: 'Des poches d’air plus chaud et plus froid dévient la lumière des étoiles chacune un peu différemment. Une étoile est un point : toute son image danse et vacille. Une planète est un petit disque fait de nombreux points qui vacillent indépendamment, et l’ensemble se moyenne.',
  es: 'Las bolsas de aire más caliente y más frío desvían la luz de las estrellas en cantidades ligeramente distintas. Una estrella es un punto, así que toda su imagen baila y parpadea. Un planeta es un pequeño disco formado por muchos puntos que parpadean cada uno por su cuenta, y el efecto se promedia.' },
];
