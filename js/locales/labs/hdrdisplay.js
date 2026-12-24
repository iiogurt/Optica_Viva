// HDR displays: PQ & HLG: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '1cc52561',
  de: r`<p>Ein Bildschirm macht aus einer Zahl die Helligkeit eines Pixels, und es gibt nur eine begrenzte Menge Zahlen: 256 mit 8 Bit, 1024 mit 10. Die Frage ist, wie man sie zwischen Dunkel und Hell aufteilt. Unsere Augen bemerken bei Tageslicht einen Helligkeitsschritt von etwa 1 %, im Dunkeln brauchen sie größere Schritte. Es lohnt sich also, die Zahlen dorthin zu legen, wo das Auge am empfindlichsten ist.</p>
<p>Ein gewöhnlicher Bildschirm (SDR) schafft höchstens etwa 100 Nits, und seine Kurve ist dafür gemacht. HDR-Bildschirme erreichen 1000 Nits und mehr und benutzen neue Kurven: PQ gibt jeder Helligkeit bis 10 000 Nits ihre eigene Zahl, und HLG sieht auch auf einem alten Bildschirm richtig aus.</p>`,
  fr: r`<p>Un écran tire la luminosité de chaque pixel d’un nombre, et il n’y a qu’une quantité limitée de nombres : 256 avec 8 bits, 1024 avec 10. La question est de savoir comment les répartir entre le sombre et le clair. En plein jour, nos yeux remarquent un écart de luminosité d’environ 1 %, mais dans l’obscurité il leur faut des écarts plus grands. Mieux vaut donc placer les nombres là où l’œil est le plus sensible.</p>
<p>Un écran ordinaire (SDR) plafonne à environ 100 nits, et sa courbe a été faite pour cela. Les écrans HDR atteignent 1000 nits et plus, et utilisent de nouvelles courbes : PQ, qui donne son propre nombre à chaque luminosité jusqu’à 10 000 nits, et HLG, qui rend bien aussi sur un ancien écran.</p>`,
  es: r`<p>Una pantalla obtiene el brillo de cada píxel a partir de un número, y solo hay una cantidad limitada de números: 256 con 8 bits, 1024 con 10. La cuestión es cómo repartirlos entre lo oscuro y lo claro. Nuestros ojos notan un salto de brillo de alrededor del 1 % a la luz del día, pero en la oscuridad necesitan saltos mayores, así que conviene poner los números donde el ojo es más sensible.</p>
<p>Una pantalla corriente (SDR) llega como mucho a unos 100 nits, y su curva se hizo para eso. Las pantallas HDR alcanzan 1000 nits o más y usan curvas nuevas: PQ, que da a cada brillo hasta 10 000 nits su propio número, y HLG, que también se ve bien en una pantalla antigua.</p>` },
// try 1
{ of: 'b7b35a1a',
  de: r`Sieh dir die <strong>dunkle Rampe</strong> an: Welche Codierung zeigt sichtbare Stufen, und welche sieht glatt aus?`,
  fr: r`Regardez la <strong>rampe sombre</strong> : quel codage montre des marches visibles, et lequel paraît lisse ?`,
  es: r`Mira la <strong>rampa oscura</strong>: ¿qué codificación muestra escalones visibles y cuál se ve suave?` },
// try 2
{ of: 'ebe38e3f',
  de: r`Vergleiche die Kurven im Diagramm der <strong>Helligkeitsschritte</strong>: Warum ist PQ mit 10 Bit im Dunkeln feiner als SDR mit 8, obwohl es 100-mal so viel Helligkeit abdeckt?`,
  fr: r`Comparez les courbes du graphique des <strong>pas de luminosité</strong> : pourquoi PQ à 10 bits est-il plus fin dans le sombre que SDR à 8 bits, alors qu’il couvre 100 fois plus de luminosité ?`,
  es: r`Compara las curvas del gráfico de los <strong>pasos de brillo</strong>: ¿por qué PQ con 10 bits es más fino en lo oscuro que SDR con 8, aunque abarca 100 veces más brillo?` },
// try 3
{ of: '770baba9',
  de: r`Erhöhe für HLG die <strong>Spitzenhelligkeit des Displays</strong>: Wie ändert sich sein Gamma?`,
  fr: r`Augmentez la <strong>crête de l’écran</strong> pour HLG : comment change son gamma ?`,
  es: r`Sube el <strong>pico de la pantalla</strong> para HLG: ¿cómo cambia su gamma?` },
// rule
{ of: 'e59f3ea7',
  de: r`\[\frac{\Delta L}{L} = \frac{L(k+1) - L(k)}{L(k)} \lesssim 1\,\%\]
<p>Ein Schritt zwischen benachbarten Codes wird als Streifen sichtbar, sobald er die Kontrastschwelle des Auges überschreitet, etwa 1 % bei Tageslicht und mehr im Dunkeln. Gamma 2,4 mit 8 Bit über 100 Nits macht bei 1 Nit Schritte von etwa 7 %. PQ mit 12 Bit hält jeden Schritt von 0,001 bis 10 000 Nits unter der Schwelle, und mit 10 Bit (dem üblichen HDR10) bleibt es nahe daran.</p>`,
  fr: r`\[\frac{\Delta L}{L} = \frac{L(k+1) - L(k)}{L(k)} \lesssim 1\,\%\]
<p>Un pas entre deux codes voisins devient visible comme une bande dès qu’il dépasse le seuil de contraste de l’œil, environ 1 % en plein jour et davantage dans l’obscurité. Le gamma 2,4 en 8 bits sur 100 nits fait des pas d’environ 7 % à 1 nit ; PQ en 12 bits garde chaque pas sous le seuil de 0,001 à 10 000 nits, et en 10 bits (le HDR10 habituel) il en reste proche.</p>`,
  es: r`\[\frac{\Delta L}{L} = \frac{L(k+1) - L(k)}{L(k)} \lesssim 1\,\%\]
<p>Un paso entre códigos vecinos se hace visible como una banda cuando supera el umbral de contraste del ojo, alrededor del 1 % a la luz del día y más en la oscuridad. Gamma 2,4 con 8 bits sobre 100 nits da pasos de alrededor del 7 % a 1 nit; PQ con 12 bits mantiene todos los pasos por debajo del umbral de 0,001 a 10 000 nits, y con 10 bits (el HDR10 habitual) se queda cerca de él.</p>` },
// rule, limits
{ of: '558bd178',
  de: 'Die Schwelle hängt von der Größe der Fläche, vom Umfeld und von der Adaptation ab (Bartens Modell); in der Praxis verbergen Rauschen und Dithering auch Schritte, die etwas darüber liegen. Echte Displays haben außerdem einen Schwarzwert, begrenzen ihre Spitzenhelligkeit und unterziehen PQ-Signale darüber einem Tone-Mapping.',
  fr: 'Le seuil dépend de la taille de la surface, de l’environnement et de l’adaptation (modèle de Barten) ; en pratique, le bruit et le tramage cachent des pas un peu plus grands que lui. Les vrais écrans ajoutent aussi un niveau de noir, limitent leur crête et compriment les signaux PQ au-delà (« tone mapping »).',
  es: 'El umbral depende del tamaño de la zona, del entorno y de la adaptación (modelo de Barten); en la práctica, el ruido y el tramado ocultan pasos algo mayores que él. Las pantallas reales añaden además un nivel de negro, limitan su pico y aplican un mapeo de tonos a las señales PQ que lo superan.' },
// theory, title
{ of: '04be3917',
  de: 'Helligkeit für das Auge codieren',
  fr: 'Coder la luminosité pour l’œil',
  es: 'Codificar el brillo para el ojo' },
// theory
{ of: '1d31d44f',
  de: r`<div class="theory-cols"><div>
<h3>Gamma</h3>
<p>Bildröhren erzeugten Licht ungefähr mit der 2,4-ten Potenz ihres Ansteuersignals, und das passte zufällig gut zum Auge: Die empfundene Helligkeit ist ungefähr eine Kubikwurzel der Leuchtdichte, gleiche Signalschritte sehen also ungefähr gleich groß aus. BT.1886 behält \(L = L_w V^{2{,}4}\) für das Referenzdisplay mit 100 Nits bei. Bis 100 Nits reichen 8 Bit für die meisten Bilder, auch wenn in dunklen Verläufen Streifen sichtbar werden können; auf 1000 Nits gestreckt reichen sie nicht mehr.</p>
<h3>PQ</h3>
<p>Der Perceptual Quantizer (SMPTE ST 2084) wurde so an Bartens Modell der Kontrastempfindlichkeit des Auges angepasst, dass die Schritte eines 12-Bit-Codes bei jeder Leuchtdichte von 0,001 bis 10 000 Nits knapp unter der Schwelle bleiben. Er ist absolut: Ein Code bedeutet immer dieselbe Zahl von Nits, und ein Display, das sie nicht erreicht, braucht ein Tone-Mapping.</p>
</div><div>
<h3>HLG</h3>
<p>Hybrid Log-Gamma (BBC und NHK) ist relativ wie SDR: Die untere Hälfte ist eine Quadratwurzel (ein Gamma nahe dem von SDR, sodass ein alter Bildschirm ein brauchbares Bild zeigt), die obere Hälfte ist logarithmisch und staucht die Lichter. Das Display wendet ein Systemgamma an, das mit seiner Spitzenhelligkeit steigt; bei 1000 Nits beträgt es 1,2.</p>
<h3>Lichtstärken</h3>
<p>Kinoleinwände sind dunkel: Ein DCI-Projektor bringt für Weiß 48 Nits auf die Leinwand, Dolby Cinema 108. Das Referenzweiß eines SDR-Fernsehers liegt bei 100 Nits; HDR-Fernseher erreichen 1000 Nits und mehr, Smartphones auf kleinen Flächen 1500–2000. Szenen bei Tageslicht gehen weit darüber hinaus: Weißes Papier in der Sonne hat etwa 25 000 Nits.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Gamma</h3>
<p>Les tubes cathodiques produisaient une lumière à peu près proportionnelle à la puissance 2,4 de leur signal de commande, ce qui convenait par chance à l’œil : la clarté perçue est à peu près la racine cubique de la luminance, donc des pas égaux du signal paraissent à peu près égaux. La BT.1886 conserve \(L = L_w V^{2{,}4}\) pour l’écran de référence à 100 nits. Jusqu’à 100 nits, 8 bits suffisent pour la plupart des images, même si des bandes peuvent apparaître dans les dégradés sombres ; étirés à 1000 nits, ils ne suffisent plus.</p>
<h3>PQ</h3>
<p>Le quantificateur perceptuel (SMPTE ST 2084) a été ajusté au modèle de Barten de la sensibilité au contraste de l’œil pour que les pas d’un code à 12 bits restent juste sous le seuil à toute luminance de 0,001 à 10 000 nits. Il est absolu : un code désigne toujours le même nombre de nits, et un écran qui ne peut pas l’atteindre doit recourir au « tone mapping ».</p>
</div><div>
<h3>HLG</h3>
<p>Le Hybrid Log-Gamma (BBC et NHK) est relatif, comme SDR : sa moitié basse est une racine carrée (un gamma proche de celui de SDR, de sorte qu’un ancien écran montre une image correcte) et sa moitié haute est logarithmique, ce qui comprime les hautes lumières. L’écran applique un gamma système qui augmente avec sa crête, 1,2 à 1000 nits.</p>
<h3>Niveaux de lumière</h3>
<p>Les écrans de cinéma sont peu lumineux : un projecteur DCI met 48 nits sur l’écran pour le blanc, Dolby Cinema 108 ; le blanc de référence d’un téléviseur SDR est de 100 nits ; les téléviseurs HDR atteignent 1000 nits et plus, les téléphones 1500–2000 sur de petites surfaces. Les scènes en plein jour vont bien au-delà : du papier blanc au soleil atteint environ 25 000 nits.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Gamma</h3>
<p>Los tubos de rayos catódicos producían luz más o menos como la potencia 2,4 de su señal de entrada, lo que por casualidad convenía al ojo: la claridad percibida es aproximadamente la raíz cúbica de la luminancia, así que pasos iguales de la señal se ven más o menos iguales. La BT.1886 conserva \(L = L_w V^{2{,}4}\) para la pantalla de referencia de 100 nits. Hasta 100 nits, 8 bits bastan para la mayoría de las imágenes, aunque en los degradados oscuros pueden verse bandas; estirados hasta 1000 nits, no bastan.</p>
<h3>PQ</h3>
<p>El cuantizador perceptual (SMPTE ST 2084) se ajustó al modelo de Barten de la sensibilidad al contraste del ojo para que los pasos de un código de 12 bits queden justo por debajo del umbral en toda luminancia de 0,001 a 10 000 nits. Es absoluto: un código significa siempre el mismo número de nits, y una pantalla que no puede alcanzarlo debe aplicar un mapeo de tonos.</p>
</div><div>
<h3>HLG</h3>
<p>El Hybrid Log-Gamma (BBC y NHK) es relativo, como SDR: su mitad inferior es una raíz cuadrada (una gamma cercana a la de SDR, de modo que una pantalla antigua muestra una imagen razonable) y su mitad superior es logarítmica, lo que comprime las altas luces. La pantalla aplica una gamma de sistema que aumenta con su pico, 1,2 a 1000 nits.</p>
<h3>Niveles de luz</h3>
<p>Las pantallas de cine son tenues: un proyector DCI pone 48 nits en la pantalla para el blanco, Dolby Cinema 108; el blanco de referencia de un televisor SDR es de 100 nits; los televisores HDR alcanzan 1000 nits o más, y los móviles 1500–2000 en zonas pequeñas. Las escenas a la luz del día van mucho más allá: el papel blanco al sol ronda los 25 000 nits.</p>
</div></div>` },
];
