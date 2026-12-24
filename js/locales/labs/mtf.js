// Sharpness: MTF & resolution: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'b6b82784',
  de: r`<p>Wie scharf ein Foto wirkt, hängt davon ab, wie gut feine Details ihren Kontrast behalten. Stell dir ein Muster aus schwarzen und weißen Streifen vor: Werden die Streifen feiner, macht die Kamera daraus hellere und dunklere Grautöne, bis sie zu einem gleichmäßigen Grau verschmelzen. Die <strong>MTF</strong>-Kurve zeigt, wie viel Kontrast bei jeder Feinheit übrig bleibt.</p>
<p>Jeder Teil der Kamera nimmt etwas weg: die Beugung an der Blende, die Fehler des Objektivs, der Fokus, der Filter vor dem Sensor und die Pixel selbst, und die Verluste multiplizieren sich. Details, die feiner sind, als das Pixelraster aufzeichnen kann, verschwinden nicht einfach: Aus ihnen werden falsche Muster, das <strong>Moiré</strong>.</p>`,
  fr: r`<p>La netteté apparente d’une photo dépend de la façon dont les détails fins gardent leur contraste. Imaginez un motif de rayures noires et blanches : quand les rayures s’affinent, l’appareil en fait des gris plus clairs et plus foncés, jusqu’à ce qu’elles se fondent en un gris uniforme. La courbe de <strong>FTM</strong> montre combien de contraste subsiste à chaque finesse.</p>
<p>Chaque partie de l’appareil prélève sa part : la diffraction à l’ouverture, les défauts de l’objectif, la mise au point, le filtre devant le capteur et les pixels eux-mêmes, et les pertes se multiplient. Les détails plus fins que ce que la grille de pixels peut enregistrer ne disparaissent pas simplement : ils se changent en faux motifs, le <strong>moiré</strong>.</p>`,
  es: r`<p>Lo nítida que parece una foto depende de lo bien que los detalles finos conserven su contraste. Imagina un patrón de franjas negras y blancas: a medida que se afinan, la cámara las convierte en grises más claros y más oscuros, hasta que se funden en un gris uniforme. La curva <strong>MTF</strong> muestra cuánto contraste sobrevive en cada grado de finura.</p>
<p>Cada parte de la cámara se lleva algo: la difracción en la apertura, los errores del objetivo, el enfoque, el filtro delante del sensor y los propios píxeles, y las pérdidas se multiplican. Los detalles más finos de lo que la cuadrícula de píxeles puede registrar no desaparecen sin más: se convierten en patrones falsos llamados <strong>muaré</strong>.</p>` },
// try 1
{ of: '971b9440',
  de: r`Blende von f/5,6 auf <strong>f/22</strong> ab: Die Kurve sinkt überall, weil jetzt die Beugung die Schärfe begrenzt.`,
  fr: r`Fermez de f/5,6 à <strong>f/22</strong> : la courbe baisse partout, car c’est maintenant la diffraction qui limite la netteté.`,
  es: r`Cierra de f/5,6 a <strong>f/22</strong>: la curva baja en todas partes, porque ahora la difracción limita la nitidez.` },
// try 2
{ of: '8bae718a',
  de: r`Gehe zurück auf f/5,6 und stelle den Pixelabstand auf <strong>2 µm</strong>: Kleinere Pixel zeichnen feinere Details auf, solange das Objektiv sie liefert.`,
  fr: r`Revenez à f/5,6 et réglez le pas des pixels sur <strong>2 µm</strong> : des pixels plus petits enregistrent des détails plus fins, tant que l’objectif les fournit.`,
  es: r`Vuelve a f/5,6 y pon el paso de píxel en <strong>2 µm</strong>: los píxeles más pequeños registran detalles más finos, siempre que el objetivo los proporcione.` },
// try 3
{ of: '36b20bae',
  de: r`Erhöhe die <strong>Strahlteilung des Tiefpassfilters</strong> auf etwa 1 Pixel: Der Kontrast an der Nyquist-Linie sinkt und mit ihm die Gefahr von Moiré, auf Kosten von etwas Schärfe.`,
  fr: r`Montez la <strong>séparation du filtre passe-bas</strong> à environ 1 pixel : le contraste à la ligne de Nyquist baisse, et le risque de moiré avec lui, au prix d’un peu de netteté.`,
  es: r`Sube la <strong>separación del filtro paso bajo</strong> a 1 píxel, más o menos: el contraste en la línea de Nyquist baja y con él el riesgo de muaré, a costa de algo de nitidez.` },
// rule
{ of: '08ab4865',
  de: r`\[\nu_c = \frac{1}{\lambda N},\qquad \nu_\text{Nyquist} = \frac{1}{2p}\]
<p>Kein Objektiv mit der Blendenzahl \(N\) überträgt Details, die feiner sind als \(\nu_c\) Perioden pro Millimeter, und ein Sensor mit dem Pixelabstand \(p\) kann ohne Aliasing nicht mehr als \(\nu_\text{Nyquist}\) aufzeichnen. Bei f/8 in grünem Licht ist \(\nu_c = 1/(0{,}00055 \times 8) = 227\) Perioden/mm, während 4,3-µm-Pixel bis zu 116 Perioden/mm aufzeichnen. Beide sind gleich bei \(N = 2p/\lambda\), etwa f/16 für 4,3-µm-Pixel; darüber hinaus zeichnen kleinere Pixel nur die Beugungsunschärfe feiner auf.</p>`,
  fr: r`\[\nu_c = \frac{1}{\lambda N},\qquad \nu_\text{Nyquist} = \frac{1}{2p}\]
<p>Aucun objectif de nombre d’ouverture \(N\) ne transmet de détails plus fins que \(\nu_c\) cycles par millimètre, et un capteur au pas des pixels \(p\) ne peut pas enregistrer plus de \(\nu_\text{Nyquist}\) sans repliement. À f/8 en lumière verte, \(\nu_c = 1/(0{,}00055 \times 8) = 227\) cycles/mm, alors que des pixels de 4,3 µm enregistrent jusqu’à 116 cycles/mm. Les deux s’égalent à \(N = 2p/\lambda\), environ f/16 pour des pixels de 4,3 µm ; au-delà, des pixels plus petits ne font qu’enregistrer plus finement le flou de diffraction.</p>`,
  es: r`\[\nu_c = \frac{1}{\lambda N},\qquad \nu_\text{Nyquist} = \frac{1}{2p}\]
<p>Ningún objetivo con número f \(N\) transmite detalles más finos que \(\nu_c\) ciclos por milímetro, y un sensor con paso de píxel \(p\) no puede registrar más de \(\nu_\text{Nyquist}\) sin aliasing. A f/8 en luz verde \(\nu_c = 1/(0{,}00055 \times 8) = 227\) ciclos/mm, mientras que los píxeles de 4,3 µm registran hasta 116 ciclos/mm. Ambos coinciden en \(N = 2p/\lambda\), alrededor de f/16 para píxeles de 4,3 µm; más allá, los píxeles más pequeños solo registran con más finura el desenfoque de difracción.</p>` },
// rule, limits
{ of: '59d28710',
  de: r`Wenn Grenzfrequenz und Nyquist-Frequenz gleich sind, heißt das nicht, dass auch die Schärfe gleich ist: Die MTF des Objektivs ist schon weit unterhalb von \(\nu_c\) niedrig, und die System-MTF ist das Produkt aller Faktoren. Bei weit offener Blende begrenzen Aberrationen die echten Objektive, nicht die Beugung.`,
  fr: r`Égaler la coupure et la fréquence de Nyquist ne revient pas à égaler la netteté : la FTM de l’objectif est déjà basse bien avant \(\nu_c\), et la FTM du système est le produit de tous les facteurs. Aux grandes ouvertures, les objectifs réels sont limités par les aberrations, et non par la diffraction.`,
  es: r`Igualar el corte con Nyquist no es lo mismo que igualar la nitidez: la MTF del objetivo ya es baja mucho antes de \(\nu_c\), y la MTF del sistema es el producto de todos los factores. A grandes aperturas, los objetivos reales están limitados por las aberraciones, no por la difracción.` },
// theory, title
{ of: '4ff19057',
  de: 'Bildschärfe in der Theorie linearer Systeme',
  fr: 'La netteté de l’image vue par la théorie des systèmes linéaires',
  es: 'Teoría de sistemas lineales de la nitidez de la imagen' },
// theory
{ of: 'ef125112',
  de: r`<div class="theory-cols"><div>
<h3>Die Kette der Übertragungsfunktionen</h3>
<p>Bei inkohärenter Beleuchtung wirkt jede Stufe der Abbildungskette als lineares, annähernd verschiebungsinvariantes Filter. Das Spektrum des aufgezeichneten Bildes ist das Spektrum des Objekts, multipliziert mit der Übertragungsfunktion jeder Stufe:</p>
\[\mathrm{MTF}_\text{sys}(\nu) = \mathrm{MTF}_\text{optics}(\nu)\cdot\mathrm{MTF}_\text{OLPF}(\nu)\cdot\mathrm{MTF}_\text{pixel}(\nu)\cdots\]
<p><strong>Optik.</strong> Die OTF ist die Autokorrelation der Pupillenfunktion. Für eine perfekte kreisförmige Pupille ist sie</p>
\[\mathrm{MTF}(\hat\nu) = \frac{2}{\pi}\left[\arccos\hat\nu - \hat\nu\sqrt{1-\hat\nu^2}\right],\quad\hat\nu = \nu\lambda N,\]
<p>und fällt fast linear bis auf null bei \(\nu_c = 1/(\lambda N)\). Mit Aberrationen gibt es keine geschlossene Form, deshalb rechnet die Seite numerisch: Pupille mit \(W = W_{020}\rho^2 + W_{040}\rho^4\) → FFT → PSF → FFT → OTF. Defokus jenseits von etwa 0,6 Wellen macht die MTF negativ, das ist die Kontrastumkehr. Das Diagramm zeigt die OTF der Optik mit ihrem Vorzeichen. Negative Bereiche erscheinen im Stern als Bänder, in denen schwarze und weiße Speichen vertauscht sind.</p>
<p><strong>Pixel.</strong> Ein Pixel integriert das Licht über seine aktive Fläche \(a\times a\). Seine MTF ist \(|\mathrm{sinc}(a\nu)|\); ihre erste Nullstelle \(1/a\) liegt bei einem Füllfaktor von 100 % beim Doppelten der Nyquist-Frequenz. Mikrolinsen bringen den wirksamen Füllfaktor nahe an 1.</p>
<p><strong>Optischer Tiefpassfilter.</strong> Zwei doppelbrechende Platten spalten jeden Strahl in vier Kopien auf, die in \(x\) und \(y\) um \(d\) versetzt sind. Die MTF ist \(|\cos(\pi d\nu)|\) je Achse, mit einer Nullstelle bei \(1/(2d)\). Wählt man \(d = p\), liegt diese Nullstelle genau bei der Nyquist-Frequenz.</p>
</div><div>
<h3>Abtastung und Aliasing</h3>
<p>Der Sensor tastet das gefilterte Bild auf einem Gitter mit dem Abstand \(p\) ab; dadurch wiederholt sich dessen Spektrum bei den Vielfachen von \(1/p\). Alles oberhalb von \(\nu_N = 1/(2p)\) überlagert das Basisband und erscheint als falsche niedrige Frequenz, \(\nu_\text{alias} = |\nu - k/p|\). Im Siemensstern zeigt das abgetastete Bild innerhalb des roten Kreises (wo der Speichenabstand unter zwei Pixel fällt) falsche gebogene Muster: Moiré. Ein Tiefpassfilter (OLPF) oder eine genügend kleine Blende unterdrückt sie, auf Kosten des Kontrasts knapp unterhalb der Nyquist-Frequenz. Sensoren ohne OLPF verlassen sich darauf, dass das Objektiv der Tiefpassfilter ist.</p>
<h3>Kriterien für die Trennung zweier Punkte</h3>
<p>Für zwei gleich helle inkohärente Punkte legt das <strong>Rayleigh</strong>-Kriterium das Maximum des einen auf die erste Nullstelle des anderen, beim Abstand \(1{,}22\lambda N\). Das summierte Profil sinkt dazwischen auf 73,5 % der Maxima. <strong>Sparrow</strong> bezeichnet den Abstand, bei dem die Einsenkung gerade verschwindet, \(0{,}947\lambda N\); das ist die praktische Grenze, um einen Doppelstern zu erkennen. Die empirische <strong>Dawes</strong>-Grenze der Astronomen, \(116''/D[\text{mm}]\), liegt nahe bei Sparrow. Diese Kriterien sind Konventionen. Bei hohem Signal-Rausch-Verhältnis und bekannter PSF kann Entfaltung Abstände weit unterhalb von Rayleigh messen; das ist der Kern der modernen „superauflösenden“ Astrometrie.</p>
<h3>Optik und Pixel aufeinander abstimmen</h3>
<p>Die Blendenzahl, bei der die Beugungsgrenzfrequenz gleich der Nyquist-Frequenz ist, beträgt \(N = 2p/\lambda\), also f/15,6 für ein 4,3-µm-Pixel bei 550 nm. Lange vorher senkt die Beugung den Kontrast nahe Nyquist: Die MTF50 eines perfekten Objektivs liegt bei etwa \(0{,}4/(\lambda N)\). Weltraumteleskope stehen vor derselben Abwägung. Der kurzwellige Kanal der NIRCam des JWST hat Pixel von 0,031″, die die PSF erst bei etwa 2 µm nach Nyquist ausreichend abtasten. Kürzere Wellenlängen sind unterabgetastet und brauchen Dithering mit Drizzle-Rekonstruktion.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La cascade des fonctions de transfert</h3>
<p>Sous un éclairage incohérent, chaque étage de la chaîne d’imagerie agit comme un filtre linéaire, à peu près invariant par translation. Le spectre de l’image enregistrée est le spectre de l’objet multiplié par la fonction de transfert de chaque étage :</p>
\[\mathrm{FTM}_\text{sys}(\nu) = \mathrm{FTM}_\text{optics}(\nu)\cdot\mathrm{FTM}_\text{OLPF}(\nu)\cdot\mathrm{FTM}_\text{pixel}(\nu)\cdots\]
<p><strong>Optique.</strong> La FTO est l’autocorrélation de la fonction pupillaire. Pour une pupille circulaire parfaite, c’est</p>
\[\mathrm{FTM}(\hat\nu) = \frac{2}{\pi}\left[\arccos\hat\nu - \hat\nu\sqrt{1-\hat\nu^2}\right],\quad\hat\nu = \nu\lambda N,\]
<p>qui décroît presque linéairement jusqu’à zéro en \(\nu_c = 1/(\lambda N)\). Avec des aberrations, il n’y a pas d’expression analytique ; la page fait donc le calcul numérique : pupille avec \(W = W_{020}\rho^2 + W_{040}\rho^4\) → FFT → FEP → FFT → FTO. Une défocalisation au-delà d’environ 0,6 onde rend la FTM négative : c’est l’inversion du contraste. Le graphique montre la FTO de l’optique avec son signe. Les lobes négatifs apparaissent dans l’étoile comme des bandes où les branches noires et blanches s’échangent.</p>
<p><strong>Pixel.</strong> Un pixel intègre la lumière sur sa surface active \(a\times a\). Sa FTM est \(|\mathrm{sinc}(a\nu)|\), dont le premier zéro \(1/a\) se trouve à deux fois la fréquence de Nyquist pour un taux de remplissage de 100 %. Les microlentilles rapprochent de 1 le taux de remplissage effectif.</p>
<p><strong>Filtre optique passe-bas.</strong> Deux lames biréfringentes séparent chaque rayon en quatre copies décalées de \(d\) en \(x\) et en \(y\). La FTM est \(|\cos(\pi d\nu)|\) par axe, avec un zéro en \(1/(2d)\). Choisir \(d = p\) place ce zéro exactement à la fréquence de Nyquist.</p>
</div><div>
<h3>Échantillonnage et repliement</h3>
<p>Le capteur échantillonne l’image filtrée sur un réseau de pas \(p\), ce qui reproduit son spectre aux multiples de \(1/p\). Tout contenu au-dessus de \(\nu_N = 1/(2p)\) se superpose à la bande de base et apparaît comme une fausse basse fréquence, \(\nu_\text{alias} = |\nu - k/p|\). Dans la mire en étoile de Siemens, à l’intérieur du cercle rouge (là où l’espacement des branches passe sous deux pixels), l’image échantillonnée montre de faux motifs courbes : du moiré. Un filtre passe-bas (OLPF) ou une ouverture assez petite les supprime, au prix du contraste juste au-dessous de la fréquence de Nyquist. Les capteurs sans OLPF comptent sur l’objectif pour jouer le rôle de filtre passe-bas.</p>
<h3>Critères de résolution de deux points</h3>
<p>Pour deux points incohérents de même éclat, le critère de <strong>Rayleigh</strong> place le maximum de l’un sur le premier zéro de l’autre, à la séparation \(1{,}22\lambda N\). Le profil total descend entre les deux à 73,5 % des maxima. <strong>Sparrow</strong> est la séparation à laquelle ce creux disparaît tout juste, \(0{,}947\lambda N\) ; c’est la limite pratique pour détecter une étoile double. La limite empirique de <strong>Dawes</strong>, celle des astronomes, \(116''/D[\text{mm}]\), est proche de celle de Sparrow. Ces critères sont des conventions. Avec un rapport signal sur bruit élevé et une FEP connue, la déconvolution peut mesurer des séparations bien inférieures à celle de Rayleigh ; c’est l’essence de l’astrométrie moderne à « super-résolution ».</p>
<h3>Accorder l’optique et les pixels</h3>
<p>Le nombre d’ouverture pour lequel la coupure de diffraction égale la fréquence de Nyquist est \(N = 2p/\lambda\), soit f/15,6 pour un pixel de 4,3 µm à 550 nm. Bien avant cela, la diffraction abaisse le contraste près de Nyquist : la MTF50 d’un objectif parfait est d’environ \(0{,}4/(\lambda N)\). Les télescopes spatiaux sont face au même compromis. Le canal à courtes longueurs d’onde de NIRCam, sur le JWST, a des pixels de 0,031″, qui n’échantillonnent la FEP selon Nyquist qu’à partir d’environ 2 µm. Les longueurs d’onde plus courtes sont sous-échantillonnées et demandent un tramage du pointage (« dithering ») avec reconstruction « drizzle ».</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La cascada de funciones de transferencia</h3>
<p>Con iluminación incoherente, cada etapa de la cadena de imagen actúa como un filtro lineal, aproximadamente invariante a la traslación. El espectro de la imagen registrada es el espectro del objeto multiplicado por la función de transferencia de cada etapa:</p>
\[\mathrm{MTF}_\text{sys}(\nu) = \mathrm{MTF}_\text{optics}(\nu)\cdot\mathrm{MTF}_\text{OLPF}(\nu)\cdot\mathrm{MTF}_\text{pixel}(\nu)\cdots\]
<p><strong>Óptica.</strong> La OTF es la autocorrelación de la función de pupila. Para una pupila circular perfecta es</p>
\[\mathrm{MTF}(\hat\nu) = \frac{2}{\pi}\left[\arccos\hat\nu - \hat\nu\sqrt{1-\hat\nu^2}\right],\quad\hat\nu = \nu\lambda N,\]
<p>que cae casi linealmente hasta cero en \(\nu_c = 1/(\lambda N)\). Con aberraciones no hay forma cerrada, así que la página la calcula numéricamente: pupila con \(W = W_{020}\rho^2 + W_{040}\rho^4\) → FFT → PSF → FFT → OTF. Un desenfoque de más de unas 0,6 ondas hace negativa la MTF, y eso es la inversión del contraste. El gráfico muestra la OTF de la óptica con su signo. Los lóbulos negativos aparecen en la estrella como bandas en las que se intercambian los radios negros y blancos.</p>
<p><strong>Píxel.</strong> Un píxel integra la luz sobre su área activa \(a\times a\). Su MTF es \(|\mathrm{sinc}(a\nu)|\), cuyo primer cero \(1/a\) está al doble de la frecuencia de Nyquist con un factor de relleno del 100 %. Las microlentes acercan a 1 el factor de relleno efectivo.</p>
<p><strong>Filtro óptico paso bajo.</strong> Dos láminas birrefringentes dividen cada rayo en cuatro copias desplazadas \(d\) en \(x\) y en \(y\). La MTF es \(|\cos(\pi d\nu)|\) por eje, con un cero en \(1/(2d)\). Elegir \(d = p\) sitúa ese cero exactamente en Nyquist.</p>
</div><div>
<h3>Muestreo y aliasing</h3>
<p>El sensor muestrea la imagen filtrada en una red de paso \(p\), lo que replica su espectro en los múltiplos de \(1/p\). Todo contenido por encima de \(\nu_N = 1/(2p)\) se superpone a la banda base y aparece como una falsa frecuencia baja, \(\nu_\text{alias} = |\nu - k/p|\). En la estrella de Siemens, dentro del círculo rojo (donde la separación entre radios baja de dos píxeles), la imagen muestreada presenta falsos patrones curvos: muaré. Un filtro paso bajo (OLPF) o una apertura lo bastante pequeña los suprime, a costa del contraste justo por debajo de Nyquist. Los sensores que prescinden del OLPF confían en que el objetivo haga de filtro paso bajo.</p>
<h3>Criterios de resolución de dos puntos</h3>
<p>Para dos puntos incoherentes de igual brillo, el criterio de <strong>Rayleigh</strong> coloca el pico de uno sobre el primer cero del otro, con una separación \(1{,}22\lambda N\). El perfil sumado baja entre ambos hasta el 73,5 % de los picos. <strong>Sparrow</strong> es la separación a la que esa caída desaparece por completo, \(0{,}947\lambda N\), y es el límite práctico para detectar una estrella doble. El límite empírico de <strong>Dawes</strong>, el de los astrónomos, \(116''/D[\text{mm}]\), queda cerca del de Sparrow. Estos criterios son convenciones. Con una relación señal-ruido alta y una PSF conocida, la deconvolución puede medir separaciones muy inferiores a la de Rayleigh, y esa es la esencia de la astrometría moderna de «superresolución».</p>
<h3>Ajustar la óptica a los píxeles</h3>
<p>El número f al que el corte de difracción iguala a Nyquist es \(N = 2p/\lambda\), es decir, f/15,6 para un píxel de 4,3 µm a 550 nm. Mucho antes, la difracción baja el contraste cerca de Nyquist: la MTF50 de un objetivo perfecto es de alrededor de \(0{,}4/(\lambda N)\). Los telescopios espaciales afrontan el mismo compromiso. El canal de onda corta de la NIRCam del JWST tiene píxeles de 0,031″, que solo muestrean la PSF según Nyquist a partir de unos 2 µm. Las longitudes de onda más cortas quedan submuestreadas y necesitan dithering con reconstrucción drizzle.</p>
</div></div>` },
// tour stop-down, step 1
{ of: 'd853a6d4',
  de: 'Ein lichtstarkes Objektiv bei offener Blende, f/2, mit der sphärischen Aberration eines echten Objektivs: Strahlen durch den Rand des Glases laufen etwas zu früh zusammen. Die MTF-Kurve (wie viel Kontrast bei jeder Detailgröße übrig bleibt) sackt früh ab.',
  fr: 'Un objectif lumineux à pleine ouverture, f/2, avec l’aberration sphérique d’un objectif réel : les rayons qui passent par le bord du verre convergent un peu trop tôt. La courbe de FTM (combien de contraste subsiste à chaque taille de détail) s’affaisse tôt.',
  es: 'Un objetivo luminoso a plena apertura, f/2, con la aberración esférica de un objetivo real: los rayos que pasan por el borde del vidrio convergen un poco antes de tiempo. La curva MTF (cuánto contraste sobrevive en cada tamaño de detalle) cae pronto.' },
// tour stop-down, step 2
{ of: 'a149099c',
  de: 'Eine Stufe abgeblendet, f/2,8. Die Blende hält die Randstrahlen auf, und die sphärische Aberration fällt mit der vierten Potenz der Öffnung; eine Stufe senkt sie also auf ein Viertel. Feine Details gewinnen viel Kontrast.',
  fr: 'Un cran plus fermé, f/2,8. Le diaphragme arrête les rayons du bord, et l’aberration sphérique varie comme la puissance quatre de l’ouverture : un cran la réduit donc au quart. Les détails fins gagnent beaucoup de contraste.',
  es: 'Un paso más cerrado, f/2,8. El diafragma bloquea los rayos del borde, y la aberración esférica cae con la cuarta potencia de la abertura, así que un paso la reduce a la cuarta parte. Los detalles finos ganan mucho contraste.' },
// tour stop-down, step 3
{ of: '655d78b3',
  de: 'Noch eine Stufe, f/4. Die Aberration ist erneut auf ein Viertel gesunken und fast verschwunden, während die Beugung noch gering ist. Die meisten Objektive sind ungefähr hier am schärfsten.',
  fr: 'Encore un cran, f/4. L’aberration est de nouveau réduite au quart et a presque disparu, tandis que la diffraction est encore faible. La plupart des objectifs sont les plus nets à peu près ici.',
  es: 'Otro paso, f/4. La aberración vuelve a reducirse a la cuarta parte y casi ha desaparecido, mientras que la difracción aún es pequeña. La mayoría de los objetivos dan aquí, más o menos, su máxima nitidez.' },
// tour stop-down, step 4
{ of: 'b5024107',
  de: 'Bei f/8 sind die Fehler des Objektivs verschwunden, und allein die Beugung bestimmt die Kurve: Licht breitet sich aus, nachdem es durch eine kleine Öffnung gegangen ist. Von nun an schiebt jede Stufe die Grenzfrequenz, das feinste überhaupt noch übertragene Detail, nach innen.',
  fr: 'À f/8, les défauts de l’objectif ont disparu et la courbe n’est fixée que par la diffraction : la lumière s’étale après être passée par une petite ouverture. À partir d’ici, chaque cran déplace vers l’intérieur la coupure, c’est-à-dire le détail le plus fin encore transmis.',
  es: 'A f/8 los errores del objetivo han desaparecido y la curva la fija solo la difracción: la luz se extiende tras pasar por una abertura pequeña. A partir de ahora, cada paso desplaza hacia dentro el corte, el detalle más fino que llega a transmitirse.' },
// tour stop-down, step 5
{ of: '511a7040',
  de: 'Bei f/16 hat die Beugungsgrenzfrequenz für grünes Licht (etwa 114 Perioden pro Millimeter) die Grenze des Sensors mit 4,3-µm-Pixeln erreicht (116 pro Millimeter). Weiteres Abblenden wirft nur noch Details weg.',
  fr: 'À f/16, la coupure de diffraction en lumière verte (environ 114 cycles par millimètre) a atteint la limite propre du capteur pour des pixels de 4,3 µm (116 par millimètre). Fermer davantage ne fait que perdre des détails.',
  es: 'A f/16 el corte de difracción para la luz verde (unos 114 ciclos por milímetro) ha alcanzado el límite propio del sensor con píxeles de 4,3 µm (116 por milímetro). Cerrar más solo desperdicia detalle.' },
// tour stop-down, step 6
{ of: 'fc2efe42',
  de: 'Bei f/32 ist das ganze Bild weich. Abblenden bringt Schärfentiefe, nicht Schärfe: Jenseits der besten Blende kostet jede Stufe Auflösung.',
  fr: 'À f/32, toute l’image est molle. Fermer donne de la profondeur de champ, pas de la netteté : au-delà de l’ouverture optimale, chaque cran coûte de la résolution.',
  es: 'A f/32 toda la imagen queda blanda. Cerrar da profundidad de campo, no nitidez: pasado el punto óptimo, cada paso cuesta resolución.' },
// exercise cutoff, title
{ of: '8129842e',
  de: 'Beugungsgrenzfrequenz',
  fr: 'Coupure de diffraction',
  es: 'Corte de difracción' },
// exercise cutoff, hint
{ of: '1da568a6',
  de: 'Die Grenzfrequenz ist 1 / (Wellenlänge × Blendenzahl), mit der Wellenlänge in Millimetern.',
  fr: 'La fréquence de coupure est 1 / (longueur d’onde × nombre d’ouverture), avec la longueur d’onde en millimètres.',
  es: 'La frecuencia de corte es 1 / (longitud de onda × número f), con la longitud de onda en milímetros.' },
// exercise match, title
{ of: '04b7c6e2',
  de: 'Beugung trifft Pixel',
  fr: 'La diffraction rejoint les pixels',
  es: 'La difracción alcanza los píxeles' },
// exercise match, hint
{ of: 'e0326152',
  de: 'Setze 1/(λN) gleich 1/(2p) und löse nach N auf.',
  fr: 'Égalez 1/(λN) et 1/(2p), puis isolez N.',
  es: 'Iguala 1/(λN) a 1/(2p) y despeja N.' },
// exercise match, unit
{ of: '208940ed',
  de: 'Blendenzahl',
  fr: 'nombre d’ouverture',
  es: 'número f' },
// exercise text
{ of: 'f866f79c',
  de: 'Ein perfektes Objektiv bei f/{N} in grünem Licht (550 nm). Welches ist das feinste Muster, in Perioden pro Millimeter, das es überhaupt noch mit etwas Kontrast überträgt?',
  fr: 'Un objectif parfait à f/{N} en lumière verte (550 nm). Quel est le motif le plus fin, en cycles par millimètre, qu’il transmet encore avec un contraste non nul ?',
  es: 'Un objetivo perfecto a f/{N} en luz verde (550 nm). ¿Cuál es el patrón más fino, en ciclos por milímetro, que transmite todavía con algo de contraste?' },
// exercise text
{ of: 'b9d87f86',
  de: 'ν_c = 1/(λN) = 1 / (0,00055 mm × {N}) = {v} Perioden/mm.',
  fr: 'ν_c = 1/(λN) = 1 / (0,00055 mm × {N}) = {v} cycles/mm.',
  es: 'ν_c = 1/(λN) = 1 / (0,00055 mm × {N}) = {v} ciclos/mm.' },
// exercise text
{ of: '99a0759e',
  de: 'Ein Sensor hat Pixel von {p} µm. Bei welcher Blendenzahl sinkt die Beugungsgrenzfrequenz (550 nm) auf die Nyquist-Frequenz des Sensors, das feinste Muster, das die Pixel aufzeichnen können?',
  fr: 'Un capteur a des pixels de {p} µm. À quel nombre d’ouverture la coupure de diffraction (550 nm) descend-elle à la fréquence de Nyquist du capteur, le motif le plus fin que les pixels peuvent enregistrer ?',
  es: 'Un sensor tiene píxeles de {p} µm. ¿A qué número f baja el corte de difracción (550 nm) hasta la frecuencia de Nyquist del sensor, el patrón más fino que los píxeles pueden registrar?' },
// exercise text
{ of: 'cccf95e1',
  de: 'Aus 1/(λN) = 1/(2p) folgt N = 2p/λ = 2 × {p} µm / 0,55 µm = {v}.',
  fr: '1/(λN) = 1/(2p) donne N = 2p/λ = 2 × {p} µm / 0,55 µm = {v}.',
  es: '1/(λN) = 1/(2p) da N = 2p/λ = 2 × {p} µm / 0,55 µm = {v}.' },
];
