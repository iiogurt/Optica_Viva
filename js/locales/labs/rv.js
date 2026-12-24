// Radial velocities: weighing planets with light: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'cde45ea9',
  de: r`<p>Ein Planet und sein Stern kreisen um ihren gemeinsamen Schwerpunkt. Der Stern bewegt sich also abwechselnd auf uns zu und von uns weg, bei Jupiter mit etwa 12 Metern pro Sekunde, bei der Erde mit 9 Zentimetern pro Sekunde. Diese Bewegung verschiebt die dunklen Linien im Spektrum des Sterns ein winziges Stück ins Blaue, dann ins Rote: um etwa ein Hundertstel eines Kamerapixels bei einem Jupiter und hundertmal weniger bei einer Erde.</p>
<p>Keine einzelne Linie lässt sich so genau messen. Aber ein Stern hat Tausende von Linien, und jede steile Flanke jeder Linie trägt ein wenig Information bei. Wie viel, hängt davon ab, wie viel Licht du sammelst, wie scharf die Linien sind und wie schnell sich der Stern dreht.</p>`,
  fr: r`<p>Une planète et son étoile tournent autour de leur centre commun : l’étoile s’approche donc de nous puis s’éloigne, à environ 12 mètres par seconde dans le cas de Jupiter et à 9 centimètres par seconde dans celui de la Terre. Ce mouvement décale très légèrement les raies sombres du spectre de l’étoile vers le bleu, puis vers le rouge : d’environ un centième de pixel sur la caméra pour un Jupiter, et cent fois moins pour une Terre.</p>
<p>Aucune raie isolée ne peut être mesurée aussi précisément. Mais une étoile a des milliers de raies, et chaque flanc raide de chaque raie apporte un peu d’information. La quantité dépend de la lumière que vous recueillez, de la finesse des raies et de la vitesse à laquelle l’étoile tourne sur elle-même.</p>`,
  es: r`<p>Un planeta y su estrella giran alrededor de su centro común, así que la estrella se acerca a nosotros y luego se aleja, a unos 12 metros por segundo en el caso de Júpiter y a 9 centímetros por segundo en el de la Tierra. Ese movimiento desplaza un poquito las líneas oscuras del espectro de la estrella hacia el azul y después hacia el rojo: alrededor de una centésima de píxel en la cámara con un Júpiter, y cien veces menos con una Tierra.</p>
<p>Ninguna línea aislada se puede medir con tanta precisión. Pero una estrella tiene miles de líneas, y cada flanco empinado de cada línea aporta un poco de información. Cuánta, depende de la luz que recojas, de lo nítidas que sean las líneas y de lo rápido que gire la estrella.</p>` },
// try 1
{ of: '5ad7db74',
  de: r`Lass den Stern <strong>schneller rotieren</strong>: Warum wird die Messung ungenauer, obwohl die Linien doch nur breiter werden?`,
  fr: r`Faites <strong>tourner l’étoile plus vite</strong> : pourquoi la précision se dégrade-t-elle alors que les raies ne font que s’élargir ?`,
  es: r`Haz que la estrella <strong>gire más deprisa</strong>: ¿por qué empeora la precisión si las líneas solo se ensanchan?` },
// try 2
{ of: '129a00df',
  de: r`Halbiere das <strong>Auflösungsvermögen</strong>: Wie viel schlechter wird es? Vergleiche einen F-Stern mit einem M-Stern.`,
  fr: r`Divisez par deux le <strong>pouvoir de résolution</strong> : de combien la précision se dégrade-t-elle ? Comparez une étoile F et une étoile M.`,
  es: r`Reduce a la mitad el <strong>poder de resolución</strong>: ¿cuánto empeora? Compara una estrella F con una estrella M.` },
// try 3
{ of: '169074ff',
  de: r`Wähle die <strong>Erde</strong>: Wie viele Messungen bräuchtest du, und was ändert der „Jitter“ des Sterns daran?`,
  fr: r`Choisissez <strong>la Terre</strong> : combien de mesures faudrait-il, et qu’est-ce que la « gigue » de l’étoile y change ?`,
  es: r`Elige <strong>la Tierra</strong>: ¿cuántas medidas harían falta y cómo cambia eso la «fluctuación» de la estrella?` },
// rule
{ of: '633bda28',
  de: r`\[\sigma_V \approx \frac{c}{Q\sqrt{N_e}}\]
<p>Die Genauigkeit wächst mit der Wurzel aus dem gesammelten Licht, also aus den \(N_e\) Photoelektronen im gesamten Spektrum, und proportional zum Gütefaktor \(Q\) des Spektrums, der angibt, wie viele steile Linienflanken es hat. Für einen ruhigen sonnenähnlichen Stern, beobachtet mit HARPS (Q ≈ 10 000) bei einem Signal-Rausch-Verhältnis von 100 pro Pixel, ist \(\sigma_V\) etwa 0,7 m/s: 51 Pegasi b (56 m/s) zeigt sich in einer Nacht, während die Erde (0,09 m/s) Tausende solcher Messungen bräuchte, selbst wenn der Stern vollkommen ruhig wäre.</p>`,
  fr: r`\[\sigma_V \approx \frac{c}{Q\sqrt{N_e}}\]
<p>La précision s’améliore comme la racine carrée de la lumière recueillie, \(N_e\) photoélectrons dans tout le spectre, et proportionnellement au facteur de qualité \(Q\) du spectre, qui mesure combien de flancs de raies raides il contient. Pour une étoile calme de type solaire vue par HARPS (Q ≈ 10 000) avec un rapport signal sur bruit de 100 par pixel, \(\sigma_V\) vaut environ 0,7 m/s : 51 Pegasi b (56 m/s) apparaît en une nuit, alors que la Terre (0,09 m/s) exigerait des milliers de mesures semblables, même si l’étoile était parfaitement calme.</p>`,
  es: r`\[\sigma_V \approx \frac{c}{Q\sqrt{N_e}}\]
<p>La precisión mejora con la raíz cuadrada de la luz recogida, \(N_e\) fotoelectrones en todo el espectro, y en proporción al factor de calidad \(Q\) del espectro, que indica cuántos flancos de línea empinados contiene. Para una estrella tranquila parecida al Sol vista por HARPS (Q ≈ 10 000) con una relación señal-ruido de 100 por píxel, \(\sigma_V\) es de unos 0,7 m/s: 51 Pegasi b (56 m/s) se aprecia en una noche, mientras que la Tierra (0,09 m/s) necesitaría miles de medidas como esa, aunque la estrella fuera perfectamente tranquila.</p>` },
// rule, limits
{ of: '2beec84d',
  de: 'Nur Photonenrauschen, für einen ruhigen Stern: Echte Sterne fügen durch Schwingungen, Granulation und Flecken 0,5–2 m/s „Jitter“ hinzu, den keine noch so große Lichtmenge beseitigt, und Instrumente driften. Q skaliert oberhalb einiger km/s ungefähr wie 1/v sin i und bis zur Eigenbreite der Linien wie R. Die Linienliste ist synthetisch, mit flachem Kontinuum und demselben Signal-Rausch-Verhältnis in jedem Pixel.',
  fr: 'Bruit de photons seulement, pour une étoile calme : les étoiles réelles ajoutent 0,5–2 m/s de « gigue » due aux oscillations, à la granulation et aux taches, qu’aucune quantité de lumière n’élimine, et les instruments dérivent. Q varie à peu près comme 1/v sin i au-delà de quelques km/s, et comme R jusqu’à la largeur intrinsèque des raies. La liste de raies est synthétique, avec un continuum plat et le même rapport signal sur bruit dans chaque pixel.',
  es: 'Solo ruido de fotones, para una estrella tranquila: las estrellas reales añaden 0,5–2 m/s de «fluctuación» por oscilaciones, granulación y manchas, que ninguna cantidad de luz elimina, y los instrumentos derivan. Q varía aproximadamente como 1/v sin i por encima de unos pocos km/s, y como R hasta la anchura intrínseca de las líneas. La lista de líneas es sintética, con un continuo plano y la misma relación señal-ruido en cada píxel.' },
// theory, title
{ of: '34773ce5',
  de: 'Die Information in einem Spektrum',
  fr: 'L’information contenue dans un spectre',
  es: 'La información de un espectro' },
// theory
{ of: '234359ca',
  de: r`<div class="theory-cols"><div>
<h3>Optimale Gewichtung</h3>
<p>Eine kleine Verschiebung \(\delta v\) ändert Pixel \(i\) um \(\delta A_i = (\partial A_i/\partial v)\,\delta v\), bei einem Rauschen der Photonen von \(\sqrt{A_i}\). Jedes Pixel allein misst \(\delta v\) mit der Varianz \(A_i/(\partial A_i/\partial v)^2\). Kombiniert man alle Pixel mit dem Kehrwert der Varianz als Gewicht, erhält man die Grenze von Connes (1985), \(\sigma_V^{-2} = \sum_i (\partial A_i/\partial v)^2/A_i\). Die Anpassung einer Vorlage nach kleinsten Quadraten erreicht sie, wie das Histogramm zeigt; die Kreuzkorrelation mit einer binären Maske kommt ihr auf etwa 10–20 % nahe (Bouchy, Pepe &amp; Queloz 2001).</p>
<h3>Linien, Auflösung, Rotation</h3>
<p>Nur die Steigungen zählen: Ein flaches Kontinuum trägt nichts bei. Am besten sind tiefe, schmale Linien; darum schneiden kühle Sterne mit vielen Metalllinien besser ab als heiße. Rotation und ein geringes Auflösungsvermögen verbreitern jede Linie: Ihre Tiefe nimmt ab, ihre Flanken werden länger, und \(\sigma_V\) wächst ungefähr proportional zur Breite. Hier folgt die Rotation dem Profil von Gray mit Randverdunkelung 0,6, und der Spektrograf hat eine gaußförmige Linienverbreiterungsfunktion mit der Halbwertsbreite \(c/R\), die mit drei Pixeln abgetastet wird.</p>
</div><div>
<h3>Der Planet</h3>
<p>Ein Planet der Masse \(m_p\) auf einer Kreisbahn mit der Umlaufzeit \(P\) bewegt seinen Stern mit der Halbamplitude \(K = (2\pi G/P)^{1/3} m_p\sin i/(M_\star+m_p)^{2/3}\): 12,5 m/s bei Jupiter, 9 cm/s bei der Erde. Passt man an \(N\) Messungen mit dem Fehler \(\sigma\) eine Sinuskurve bekannter Periode an, so erhält man \(K\) mit einer Unsicherheit von etwa \(\sigma\sqrt{2/N}\).</p>
<h3>Die wirklichen Grenzen</h3>
<p>ESPRESSO erreicht bei hellen, ruhigen Sternen etwa 0,25 m/s. Die Untergrenze setzen die Sterne selbst (p-Moden-Schwingungen, Granulation, Flecken und Fackeln) und die Kalibrierung mit Laserfrequenzkämmen. Um Zwillinge der Erde zu finden, braucht man \(\sim\)10 cm/s und Verfahren, die Aktivität der Sterne zu modellieren.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Pondération optimale</h3>
<p>Un petit décalage \(\delta v\) change le pixel \(i\) de \(\delta A_i = (\partial A_i/\partial v)\,\delta v\), face à une fluctuation \(\sqrt{A_i}\) du nombre de photons. Chaque pixel, à lui seul, mesure \(\delta v\) avec la variance \(A_i/(\partial A_i/\partial v)^2\) ; en les combinant avec des poids égaux à l’inverse de la variance, on obtient la limite de Connes (1985) \(\sigma_V^{-2} = \sum_i (\partial A_i/\partial v)^2/A_i\). L’ajustement d’un modèle de spectre par moindres carrés l’atteint, comme le montre l’histogramme ; la corrélation croisée avec un masque binaire s’en approche à 10–20 % près environ (Bouchy, Pepe &amp; Queloz 2001).</p>
<h3>Raies, résolution, rotation</h3>
<p>Seules les pentes comptent : un continuum plat n’apporte rien. Les raies profondes et étroites sont les meilleures ; les étoiles froides, riches en raies métalliques, l’emportent donc sur les étoiles chaudes. La rotation et un faible pouvoir de résolution étalent chaque raie : sa profondeur diminue, ses flancs s’allongent, et \(\sigma_V\) croît à peu près proportionnellement à la largeur. Ici, la rotation suit le profil de Gray avec un assombrissement centre-bord de 0,6, et le spectrographe a une fonction d’étalement de raie gaussienne de largeur à mi-hauteur \(c/R\), échantillonnée par trois pixels.</p>
</div><div>
<h3>La planète</h3>
<p>Une planète de masse \(m_p\) sur une orbite circulaire de période \(P\) déplace son étoile avec la demi-amplitude \(K = (2\pi G/P)^{1/3} m_p\sin i/(M_\star+m_p)^{2/3}\) : 12,5 m/s pour Jupiter, 9 cm/s pour la Terre. L’ajustement d’une sinusoïde de période connue à \(N\) mesures d’erreur \(\sigma\) donne \(K\) avec une incertitude d’environ \(\sigma\sqrt{2/N}\).</p>
<h3>Les vraies limites</h3>
<p>ESPRESSO atteint environ 0,25 m/s sur des étoiles brillantes et calmes ; le plancher est fixé par les étoiles elles-mêmes (oscillations en modes p, granulation, taches et facules) et par l’étalonnage au moyen de peignes de fréquences laser. Trouver des jumelles de la Terre demande \(\sim\)10 cm/s et des moyens de modéliser l’activité stellaire.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Ponderación óptima</h3>
<p>Un pequeño desplazamiento \(\delta v\) cambia el píxel \(i\) en \(\delta A_i = (\partial A_i/\partial v)\,\delta v\), frente a una fluctuación \(\sqrt{A_i}\) del número de fotones. Cada píxel por sí solo mide \(\delta v\) con varianza \(A_i/(\partial A_i/\partial v)^2\); al combinarlos con pesos iguales al inverso de la varianza se obtiene el límite de Connes (1985), \(\sigma_V^{-2} = \sum_i (\partial A_i/\partial v)^2/A_i\). El ajuste de una plantilla por mínimos cuadrados lo alcanza, como muestra el histograma; la correlación cruzada con una máscara binaria se queda a un 10–20 % de él, aproximadamente (Bouchy, Pepe &amp; Queloz 2001).</p>
<h3>Líneas, resolución, rotación</h3>
<p>Solo cuentan las pendientes: un continuo plano no aporta nada. Las mejores líneas son las profundas y estrechas, así que las estrellas frías con muchas líneas metálicas superan a las calientes. La rotación y un poder de resolución bajo ensanchan cada línea: su profundidad disminuye, sus flancos se alargan y \(\sigma_V\) crece más o menos en proporción a la anchura. Aquí la rotación usa el perfil de Gray con un oscurecimiento del limbo de 0,6, y el espectrógrafo una función de dispersión de línea gaussiana de anchura a media altura \(c/R\), muestreada con tres píxeles.</p>
</div><div>
<h3>El planeta</h3>
<p>Un planeta de masa \(m_p\) en una órbita circular de periodo \(P\) mueve su estrella con la semiamplitud \(K = (2\pi G/P)^{1/3} m_p\sin i/(M_\star+m_p)^{2/3}\): 12,5 m/s para Júpiter, 9 cm/s para la Tierra. Ajustar una sinusoide de periodo conocido a \(N\) medidas de error \(\sigma\) da \(K\) con una incertidumbre de unos \(\sigma\sqrt{2/N}\).</p>
<h3>Los límites reales</h3>
<p>ESPRESSO alcanza unos 0,25 m/s en estrellas brillantes y tranquilas; el mínimo lo fijan las propias estrellas (oscilaciones en modos p, granulación, manchas y fáculas) y la calibración con peines de frecuencias láser. Encontrar gemelas de la Tierra exige \(\sim\)10 cm/s y maneras de modelar la actividad estelar.</p>
</div></div>` },
];
