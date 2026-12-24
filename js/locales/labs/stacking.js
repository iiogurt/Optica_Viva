// Astrophotography stacking: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'f92f4427',
  de: r`<p>Eine schwache Galaxie kann dunkler sein als das Leuchten des Nachthimmels um sie herum. Ihr Licht tröpfelt Photon für Photon herein, begraben unter zufälligem Rauschen. Deshalb machen Astrofotografen viele Aufnahmen und bilden den Mittelwert. Das echte Signal ist in jedem Bild gleich, während das Rauschen zufällig ist und sich zum Teil aufhebt.</p>
<p>Der Haken ist, dass es nur langsam besser wird: Der Mittelwert aus viermal so vielen Bildern halbiert das Rauschen nur. Lichtverschmutzung macht es schlimmer, denn ein hellerer Himmel bringt zusätzliches Rauschen, das ebenfalls herausgemittelt werden muss.</p>`,
  fr: r`<p>Une galaxie faible peut être moins lumineuse que la lueur du ciel nocturne qui l’entoure. Sa lumière arrive au compte-gouttes, quelques photons à la fois, noyée dans un bruit aléatoire. Les astrophotographes prennent donc de nombreuses poses et en font la moyenne. Le vrai signal est le même dans chaque image, alors que le bruit est aléatoire et s’annule en partie.</p>
<p>L’inconvénient, c’est que le progrès est lent : faire la moyenne de quatre fois plus d’images ne réduit le bruit que de moitié. La pollution lumineuse aggrave les choses, car un ciel plus clair ajoute du bruit qu’il faut aussi moyenner.</p>`,
  es: r`<p>Una galaxia débil puede brillar menos que el resplandor del cielo nocturno que la rodea. Su luz llega con cuentagotas, unos pocos fotones cada vez, enterrada en ruido aleatorio. Por eso los astrofotógrafos toman muchas exposiciones y las promedian. La señal verdadera es la misma en todas las imágenes, mientras que el ruido es aleatorio y se cancela en parte.</p>
<p>La pega es que la mejora es lenta: promediar cuatro veces más imágenes solo reduce el ruido a la mitad. La contaminación lumínica lo empeora, porque un cielo más brillante añade más ruido que también hay que promediar.</p>` },
// try 1
{ of: '8b96a9fb',
  de: r`Verdopple die <strong>gesamte Belichtungszeit</strong> zweimal: Das Signal-Rausch-Verhältnis verdoppelt sich.`,
  fr: r`Doublez deux fois l’<strong>intégration totale</strong> : le rapport signal sur bruit double.`,
  es: r`Duplica dos veces la <strong>integración total</strong>: la relación señal-ruido se duplica.` },
// try 2
{ of: 'b4fd322d',
  de: r`Stelle den <strong>Himmel</strong> von Bortle 2 auf Bortle 8: Dasselbe Ergebnis braucht ein Vielfaches der Zeit.`,
  fr: r`Faites passer le <strong>ciel</strong> de Bortle 2 à Bortle 8 : le même résultat demande beaucoup plus de temps.`,
  es: r`Cambia el <strong>cielo</strong> de Bortle 2 a Bortle 8: el mismo resultado necesita muchas veces más tiempo.` },
// try 3
{ of: 'a76c07e5',
  de: r`Verkürze die <strong>Länge der Einzelbelichtung</strong> auf wenige Sekunden: Das Ausleserauschen beginnt, Signal-Rausch-Verhältnis zu kosten.`,
  fr: r`Raccourcissez la <strong>durée de la pose unitaire</strong> à quelques secondes : le bruit de lecture commence à dégrader le rapport signal sur bruit.`,
  es: r`Acorta la <strong>duración de la subexposición</strong> a unos segundos: el ruido de lectura empieza a rebajar la relación señal-ruido.` },
// rule
{ of: '356bbd56',
  de: r`\[\mathrm{SNR} \propto \sqrt{T}\]
<p>Sobald jede Einzelbelichtung so lang ist, dass das Rauschen des Himmels das Ausleserauschen überdeckt, wächst das Signal-Rausch-Verhältnis des Stapels nur noch mit der Wurzel aus der Gesamtzeit \(T\): Die vierfache Zeit verdoppelt es. Ein um \(\Delta m\) Größenklassen pro Quadratbogensekunde hellerer Himmel multipliziert die nötige Zeit für schwache Objekte mit \(10^{0{,}4\,\Delta m}\): Von einem Bortle-4-Himmel (21,3) zu einem Bortle-8-Stadthimmel (18,9) ist das etwa die 9-fache Belichtungszeit.</p>`,
  fr: r`\[\mathrm{SNR} \propto \sqrt{T}\]
<p>Dès que chaque pose unitaire est assez longue pour que le bruit du ciel noie le bruit de lecture, le rapport signal sur bruit de la pile ne croît plus que comme la racine carrée du temps total \(T\) : quatre fois plus de temps le double. Un ciel plus brillant de \(\Delta m\) magnitudes par seconde d’arc carrée multiplie le temps nécessaire pour les objets faibles par \(10^{0{,}4\,\Delta m}\) : d’un ciel Bortle 4 (21,3) à un ciel urbain Bortle 8 (18,9), il faut environ 9 fois plus d’intégration.</p>`,
  es: r`\[\mathrm{SNR} \propto \sqrt{T}\]
<p>Cuando cada subexposición es lo bastante larga para que el ruido del cielo tape el ruido de lectura, la relación señal-ruido de la pila solo crece con la raíz cuadrada del tiempo total \(T\): cuatro veces más tiempo la duplica. Un cielo más brillante en \(\Delta m\) magnitudes por segundo de arco cuadrado multiplica el tiempo necesario para los objetos débiles por \(10^{0{,}4\,\Delta m}\): de un cielo Bortle 4 (21,3) a un cielo urbano Bortle 8 (18,9) hace falta unas 9 veces más integración.</p>` },
// rule, limits
{ of: 'a21f1107',
  de: 'Sie gilt, wenn das Objekt viel schwächer ist als der Himmel. Bei hellen Objekten überwiegt deren eigenes Photonenrauschen, und bei sehr kurzen Einzelbelichtungen summiert sich das Ausleserauschen jedes Bildes. Kalibrierbilder, Nachführfehler und Satellitenspuren kosten zusätzlich.',
  fr: 'Elle vaut quand l’objet est bien plus faible que le ciel. Pour les objets brillants, leur propre bruit de photons domine, et avec des poses unitaires très courtes, le bruit de lecture de chaque image s’accumule. Les images de calibration, les erreurs de suivi et les traînées de satellites coûtent en plus.',
  es: 'Vale cuando el objeto es mucho más débil que el cielo. En los objetos brillantes domina su propio ruido de fotones, y con subexposiciones muy cortas se acumula el ruido de lectura de cada imagen. Las tomas de calibración, los errores de seguimiento y las trazas de satélites tienen un coste adicional.' },
// theory, title
{ of: 'fa2de488',
  de: 'Signal, Rauschen und der Nachthimmel',
  fr: 'Signal, bruit et ciel nocturne',
  es: 'Señal, ruido y el cielo nocturno' },
// theory
{ of: '8c3171da',
  de: r`<div class="theory-cols"><div>
<h3>Die CCD-Gleichung für einen Stapel</h3>
<p>Jedes Pixel sammelt Elektronen vom Objekt (\(F_o\)), vom Himmel (\(F_s\)) und vom Dunkelstrom (\(F_d\)), alle Poisson-verteilt, dazu das Ausleserauschen \(\sigma_r\) einmal pro Auslesung. Mittelt man \(N\) Einzelbelichtungen der Länge \(t\), so ergibt sich</p>
\[\mathrm{SNR} = \frac{F_o N t}{\sqrt{N\left[(F_o+F_s+F_d)\,t+\sigma_r^2\right]}}.\]
<p>Sobald \(F_s t \gg \sigma_r^2\) ist, gleicht der Stapel einer einzigen langen Belichtung, und das SNR wächst wie \(\sqrt{Nt}\), also mit der Wurzel aus der Gesamtzeit. Bei σ_r² = 0,1 F_s t kostet das Ausleserauschen etwa 5 % des SNR. Das legt die kürzeste sinnvolle Einzelbelichtung fest, \(t_\text{sky} = 10\sigma_r^2/F_s\): Sekunden unter Stadthimmel, Minuten unter dunklem Himmel und länger bei Schmalbandfiltern, die den Himmel abschwächen. Längere Einzelbelichtungen bringen wenig und verlieren mehr durch Satelliten, Wind und gesättigte Sterne.</p>
</div><div>
<h3>Der Preis der Lichtverschmutzung</h3>
<p>Für ein schwaches Objekt gilt \(F_o \ll F_s\) und \(\mathrm{SNR}\approx F_o\sqrt{T/F_s}\). Jede Größenklasse pro Quadratbogensekunde, um die der Himmel heller ist, multipliziert \(F_s\) mit 2,5; dasselbe SNR braucht also 2,5-mal so lange. Von einem Vorort mit Bortle 4 (21,3 mag/″²) zu einer Stadt mit Bortle 8 (18,9) beträgt der Faktor etwa 9, und eine Galaxienscheibe mit 24 mag/″² hat dann 1 % der Himmelshelligkeit. Die Himmelshelligkeit wird mit einem Nullpunkt im V-Band von 10⁶ Photonen s⁻¹ cm⁻² (100 nm Bandbreite), einem Produkt aus Quanteneffizienz und Transmission von 0,5 und dem Raumwinkel des Pixels umgerechnet. Das Bild ist der erwartete Stapel plus Gauß-Rauschen mit der exakten Varianz. Flatfield-Korrektur, Ausrichtung, Ausreißerunterdrückung und Farbe werden als perfekt angenommen.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>L’équation du CCD pour une pile</h3>
<p>Chaque pixel recueille des électrons de l’objet (\(F_o\)), du ciel (\(F_s\)) et du courant d’obscurité (\(F_d\)), tous poissonniens, plus le bruit de lecture \(\sigma_r\) une fois par lecture. La moyenne de \(N\) poses unitaires de durée \(t\) donne</p>
\[\mathrm{SNR} = \frac{F_o N t}{\sqrt{N\left[(F_o+F_s+F_d)\,t+\sigma_r^2\right]}}.\]
<p>Dès que \(F_s t \gg \sigma_r^2\), la pile équivaut à une seule longue pose et le RSB croît comme \(\sqrt{Nt}\), la racine carrée du temps total. Avec σ_r² = 0,1 F_s t, le bruit de lecture coûte environ 5 % du RSB. Cela définit la plus courte pose unitaire raisonnable, \(t_\text{sky} = 10\sigma_r^2/F_s\) : des secondes sous un ciel urbain, des minutes sous un ciel sombre, et davantage avec des filtres à bande étroite, qui réduisent le ciel. Des poses plus longues apportent peu et perdent davantage à cause des satellites, du vent et des étoiles saturées.</p>
</div><div>
<h3>Le coût de la pollution lumineuse</h3>
<p>Pour un objet faible, \(F_o \ll F_s\) et \(\mathrm{SNR}\approx F_o\sqrt{T/F_s}\). Chaque magnitude par seconde d’arc carrée de ciel plus brillant multiplie \(F_s\) par 2,5 : le même RSB demande donc 2,5 fois plus de temps. D’une banlieue Bortle 4 (21,3 mag/″²) à une ville Bortle 8 (18,9), le facteur est d’environ 9, et un disque galactique à 24 mag/″² ne représente alors que 1 % du ciel. La brillance du ciel est convertie avec un point zéro en bande V de 10⁶ photons s⁻¹ cm⁻² (bande de 100 nm), un produit efficacité quantique × transmission de 0,5 et l’angle solide du pixel. L’image est la pile attendue plus un bruit gaussien de variance exacte. La correction de champ plat, l’alignement, le rejet des valeurs aberrantes et la couleur sont supposés parfaits.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La ecuación del CCD para una pila</h3>
<p>Cada píxel recoge electrones del objeto (\(F_o\)), del cielo (\(F_s\)) y de la corriente de oscuridad (\(F_d\)), todos con distribución de Poisson, más el ruido de lectura \(\sigma_r\) una vez por lectura. Al promediar \(N\) subexposiciones de duración \(t\) se obtiene</p>
\[\mathrm{SNR} = \frac{F_o N t}{\sqrt{N\left[(F_o+F_s+F_d)\,t+\sigma_r^2\right]}}.\]
<p>Cuando \(F_s t \gg \sigma_r^2\), la pila equivale a una sola exposición larga y la SNR crece como \(\sqrt{Nt}\), la raíz cuadrada del tiempo total. Con σ_r² = 0,1 F_s t, el ruido de lectura cuesta alrededor del 5 % de la SNR. Eso define la subexposición más corta razonable, \(t_\text{sky} = 10\sigma_r^2/F_s\): segundos bajo cielos urbanos, minutos bajo cielos oscuros y más con filtros de banda estrecha, que recortan el cielo. Las subexposiciones más largas ganan poco y pierden más por satélites, viento y estrellas saturadas.</p>
</div><div>
<h3>El coste de la contaminación lumínica</h3>
<p>Para un objeto débil, \(F_o \ll F_s\) y \(\mathrm{SNR}\approx F_o\sqrt{T/F_s}\). Cada magnitud por segundo de arco cuadrado en que aumenta el brillo del cielo multiplica \(F_s\) por 2,5, así que la misma SNR necesita 2,5 veces más tiempo. De un barrio periférico Bortle 4 (21,3 mag/″²) a una ciudad Bortle 8 (18,9) el factor es de unas 9 veces, y un disco galáctico de 24 mag/″² es entonces el 1 % del cielo. El brillo del cielo se convierte con un punto cero en banda V de 10⁶ fotones s⁻¹ cm⁻² (banda de 100 nm), un producto de eficiencia cuántica × transmisión de 0,5 y el ángulo sólido del píxel. La imagen es la pila esperada más ruido gaussiano con la varianza exacta. La corrección de campo plano, la alineación, el rechazo de valores atípicos y el color se suponen perfectos.</p>
</div></div>` },
];
