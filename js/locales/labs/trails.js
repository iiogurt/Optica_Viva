// Satellite trails & stacking: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'f2088e8b',
  de: r`<p>Tausende Satelliten umkreisen heute die Erde, und in der Dämmerung am Abend und am Morgen fangen sie das Sonnenlicht ein. Eine lange Belichtung des Himmels zeigt deshalb oft eine helle Linie quer durchs Bild. Astrofotografen machen stattdessen viele kürzere Aufnahmen und kombinieren sie, sodass sich eine Linie in einem einzelnen Bild verwerfen lässt.</p>
<p>Wie du sie kombinierst, entscheidet, was übrig bleibt. Ein einfacher Durchschnitt behält von jeder Linie einen schwachen Schatten. Nimmst du für jedes Pixel den mittleren der sortierten Werte, verschwinden die Linien, aber das Bild wird etwas körniger. Wirfst du nur die Werte weg, die eindeutig zu hell sind, verschwinden die Linien, und das Bild bleibt glatt.</p>`,
  fr: r`<p>Des milliers de satellites tournent aujourd’hui autour de la Terre et, vers le crépuscule et l’aube, ils accrochent la lumière du Soleil : une longue pose du ciel est souvent barrée d’un trait lumineux. Les astrophotographes prennent de nombreuses poses plus courtes et les combinent ; un trait présent dans une seule pose peut alors être écarté.</p>
<p>La façon de les combiner décide de ce qui reste. Une simple moyenne garde un faible fantôme de chaque trait. Prendre, pour chaque pixel, la valeur du milieu efface les traits mais laisse l’image un peu plus granuleuse. N’écarter que les valeurs nettement trop lumineuses efface les traits et garde l’image lisse.</p>`,
  es: r`<p>Miles de satélites giran hoy alrededor de la Tierra y, hacia el anochecer y el amanecer, reciben la luz del Sol: una exposición larga del cielo suele tener una línea brillante que la cruza de lado a lado. Los astrofotógrafos hacen muchas exposiciones más cortas y las combinan, de modo que se puede descartar una línea que aparece en una sola toma.</p>
<p>La manera de combinarlas decide lo que queda. Un promedio simple conserva un tenue fantasma de cada línea. Tomar, para cada píxel, el valor central elimina las líneas, pero deja la imagen un poco más granulada. Descartar solo los valores claramente demasiado brillantes elimina las líneas y mantiene la imagen lisa.</p>` },
// try 1
{ of: '2f08cab9',
  de: r`Füge beim <strong>Mittelwert</strong> Bilder hinzu: Verschwindet der Schatten der Spuren jemals ganz?`,
  fr: r`Avec la <strong>moyenne</strong>, ajoutez des poses : le fantôme des traînées disparaît-il un jour complètement ?`,
  es: r`Con la <strong>media</strong>, añade tomas: ¿llega a desaparecer del todo el fantasma de las trazas?` },
// try 2
{ of: '5cb3cb37',
  de: r`Vergleiche im leeren Himmel die Körnung des <strong>Medians</strong> mit der des <strong>geclippten Mittelwerts</strong>.`,
  fr: r`Dans le ciel vide, comparez le grain de la <strong>médiane</strong> à celui de la <strong>moyenne écrêtée</strong>.`,
  es: r`Compara, en el cielo vacío, el grano de la <strong>mediana</strong> con el de la <strong>media recortada</strong>.` },
// try 3
{ of: '4d36c7c6',
  de: r`Mach die Satelliten <strong>schwächer</strong> (eine größere Magnitude): Ab wann schlüpft eine Spur durch das Clipping?`,
  fr: r`Rendez les satellites <strong>plus faibles</strong> (une magnitude plus grande) : à partir de quand une traînée échappe-t-elle à l’écrêtage ?`,
  es: r`Haz los satélites <strong>más débiles</strong> (una magnitud mayor): ¿cuándo se cuela una traza a través del recorte?` },
// rule
{ of: '80a3ccc6',
  de: r`\[\frac{e_\text{trail}/N}{\sigma/\sqrt N} = \frac{e_\text{trail}}{\sigma\sqrt N}\]
<p>Mittelt man \(N\) Bilder, so teilt das eine Spur, die nur in einem davon vorkommt, durch \(N\), das Rauschen aber nur durch \(\sqrt N\): Die Spur sinkt erst unter das Rauschen, wenn \(N > (e_\text{trail}/\sigma)^2\) ist. Eine Spur vom Zehnfachen des Rauschens eines Bildes braucht mehr als 100 Bilder. Ausreißer zu verwerfen (mit dem Median oder besser mit einem κσ-Clipping) beseitigt sie fast ohne Verlust: Der Median kostet bei vielen Bildern das \(\sqrt{\pi/2} = 1{,}25\)-Fache des Rauschens, ein 3σ-Clipping nur wenige Prozent.</p>`,
  fr: r`\[\frac{e_\text{trail}/N}{\sigma/\sqrt N} = \frac{e_\text{trail}}{\sigma\sqrt N}\]
<p>La moyenne de \(N\) poses divise par \(N\) une traînée présente dans une seule d’entre elles, mais ne divise le bruit que par \(\sqrt N\) : la traînée ne passe sous le bruit que lorsque \(N > (e_\text{trail}/\sigma)^2\). Une traînée valant 10 fois le bruit d’une pose demande plus de 100 poses. Rejeter les valeurs aberrantes (par la médiane ou, mieux, par un écrêtage κσ) la supprime presque sans perte : la médiane multiplie le bruit par \(\sqrt{\pi/2} = 1{,}25\) pour un grand nombre de poses, un écrêtage à 3σ ne coûte que quelques pour cent.</p>`,
  es: r`\[\frac{e_\text{trail}/N}{\sigma/\sqrt N} = \frac{e_\text{trail}}{\sigma\sqrt N}\]
<p>Promediar \(N\) tomas divide por \(N\) una traza que está en una sola de ellas, pero el ruido solo por \(\sqrt N\): la traza queda por debajo del ruido solo cuando \(N > (e_\text{trail}/\sigma)^2\). Una traza de 10 veces el ruido de una toma necesita más de 100 tomas. Rechazar los valores atípicos (con la mediana o, mejor, con un recorte κσ) la elimina casi sin pérdida: la mediana multiplica el ruido por \(\sqrt{\pi/2} = 1{,}25\) cuando hay muchas tomas; un recorte a 3σ solo cuesta un pequeño porcentaje.</p>` },
// rule, limits
{ of: '3a27d7a8',
  de: 'Gilt für Spuren, die an jedem Pixel nur in einem kleinen Teil der Bilder vorkommen, und für gaußsches Rauschen. Kreuzen viele Satelliten in vielen Bildern dieselben Pixel oder liegen sehr schwache Spuren nahe am Rauschen, entfernt das Clipping weniger; beim echten Stapeln werden die Bilder außerdem ausgerichtet, was die Lage einer Spur verteilt.',
  fr: 'Valable pour des traînées présentes, en chaque pixel, dans une petite part des poses, et pour un bruit gaussien. Si de nombreux satellites traversent les mêmes pixels dans beaucoup de poses, ou si des traînées très faibles sont proches du bruit, l’écrêtage en supprime moins ; un véritable empilement aligne aussi les poses, ce qui disperse la position d’une traînée.',
  es: 'Vale para trazas presentes en una pequeña parte de las tomas en cada píxel, y para ruido gaussiano. Si muchos satélites cruzan los mismos píxeles en muchas tomas, o si hay trazas muy débiles cercanas al ruido, el recorte elimina menos; el apilado real, además, alinea las tomas, lo que dispersa la posición de una traza.' },
// theory, title
{ of: '075b1fb3',
  de: 'Ausreißer verwerfen',
  fr: 'Rejeter les valeurs aberrantes',
  es: 'Rechazar los valores atípicos' },
// theory
{ of: '3e3ce80d',
  de: r`<div class="theory-cols"><div>
<h3>Die Helligkeit einer Spur</h3>
<p>Ein Satellit der Größenklasse \(m\) liefert denselben Fluss \(F\) wie ein Stern dieser Größenklasse, \(F = Z\,10^{-0{,}4m}\,\pi(D/2)^2 q\). Er bewegt sich mit der Winkelgeschwindigkeit \(\omega\) (etwa 0,8°/s für einen Satelliten in 550 km Höhe nahe dem Zenit), überquert ein Pixel der Winkelgröße \(p\) in der Zeit \(p/\omega\) und hinterlässt dort \(F\,p/\omega\): bei 3″-Pixeln das Licht von 1 ms. Ein Stern derselben Größenklasse sammelt während der ganzen Belichtung \(F\,t\). Pro Pixel sind Spuren also viel schwächer, als es der Stern wäre, aber immer noch weit heller als schwache Nebel.</p>
<h3>Mittelwert und Median</h3>
<p>Der Mittelwert von \(N\) Werten hat das Rauschen \(\sigma/\sqrt N\) und behält von einem Ausreißer in einem einzigen Bild den Anteil \(1/N\). Der Median ignoriert Ausreißer vollständig, solange sie in der Minderheit sind. Bei normalverteilten Werten ist seine Varianz für großes \(N\) gleich \(\pi\sigma^2/(2N)\); er rauscht also \(\sqrt{\pi/2}\)-mal stärker (er benutzt nur die Reihenfolge der Werte, nicht ihre Größe).</p>
</div><div>
<h3>κσ-Clipping</h3>
<p>Für jedes Pixel bestimmt das Labor den Median und eine robuste Streuung \(\sigma = 1{,}4826\,\mathrm{MAD}\) (MAD ist der Median der absoluten Abweichungen; mit diesem Faktor ist er bei normalverteiltem Rauschen gleich σ und wird durch die Ausreißer nicht aufgebläht), verwirft Werte, die mehr als \(\kappa\sigma\) vom Median entfernt sind, und mittelt die übrigen. Bei normalverteiltem Rauschen und \(\kappa = 3\) gehen nur 0,3 % der guten Werte verloren, das Rauschen bleibt also bis auf wenige Prozent bei dem des Mittelwerts; Spuren, die einige σ über dem Himmel liegen, werden entfernt.</p>
<h3>Was das Labor tut</h3>
<p>Es erzeugt die Bilder einer schwachen Galaxie und von Sternen durch einen 80-mm-Refraktor mit 3″-Pixeln (mit der Photometrie des Labors zum Stapeln), fügt Himmelslicht und Ausleserauschen hinzu, setzt zufällig Satellitenspuren in die Bilder (eine Poisson-verteilte Zahl pro Bild, zufällige Lage und Richtung, gaußsches Profil) und kombiniert sie auf drei Arten. Das Rauschen wird im leeren Himmel gemessen, der Rest entlang der Spuren.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>L’éclat d’une traînée</h3>
<p>Un satellite de magnitude \(m\) fournit le même flux \(F\) qu’une étoile de cette magnitude, \(F = Z\,10^{-0{,}4m}\,\pi(D/2)^2 q\). À la vitesse angulaire \(\omega\) (environ 0,8°/s pour un satellite à 550 km d’altitude près du zénith), il traverse un pixel de taille angulaire \(p\) en \(p/\omega\) et y dépose \(F\,p/\omega\) : pour des pixels de 3″, 1 ms de sa lumière. Une étoile de même magnitude accumule \(F\,t\) pendant toute la pose ; par pixel, les traînées sont donc bien plus faibles que ne le serait l’étoile, mais encore bien plus lumineuses que les nébuleuses pâles.</p>
<h3>Moyenne et médiane</h3>
<p>La moyenne de \(N\) valeurs a un bruit \(\sigma/\sqrt N\) et conserve une fraction \(1/N\) d’une valeur aberrante présente dans une seule pose. La médiane ignore totalement les valeurs aberrantes tant qu’elles sont minoritaires ; pour des valeurs de loi normale, sa variance est \(\pi\sigma^2/(2N)\) quand \(N\) est grand : elle est donc \(\sqrt{\pi/2}\) fois plus bruitée (elle n’utilise que l’ordre des valeurs, pas leur grandeur).</p>
</div><div>
<h3>Écrêtage κσ</h3>
<p>Pour chaque pixel, le laboratoire calcule la médiane et une dispersion robuste \(\sigma = 1{,}4826\,\mathrm{MAD}\) (la médiane des écarts absolus, qui, à ce facteur près, est égale à σ pour un bruit normal et n’est pas gonflée par les valeurs aberrantes), écarte les valeurs situées à plus de \(\kappa\sigma\) de la médiane et fait la moyenne du reste. Pour un bruit normal et \(\kappa = 3\), seulement 0,3 % des bonnes valeurs sont perdues ; le bruit reste donc à quelques pour cent de celui de la moyenne, et les traînées qui dépassent le ciel de quelques σ sont supprimées.</p>
<h3>Ce que fait le laboratoire</h3>
<p>Il fabrique les poses d’une galaxie faible et d’étoiles à travers une lunette de 80 mm avec des pixels de 3″ (la photométrie du laboratoire sur l’empilement), ajoute le fond de ciel et le bruit de lecture, place au hasard des traînées de satellites dans les poses (un nombre suivant une loi de Poisson par pose, position et direction aléatoires, profil gaussien) et les combine de trois façons. Le bruit est mesuré dans le ciel vide, le résidu le long des traînées.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El brillo de una traza</h3>
<p>Un satélite de magnitud \(m\) entrega el mismo flujo \(F\) que una estrella de esa magnitud, \(F = Z\,10^{-0{,}4m}\,\pi(D/2)^2 q\). Como se mueve a la velocidad angular \(\omega\) (unos 0,8°/s para un satélite a 550 km de altura cerca del cenit), cruza un píxel de tamaño angular \(p\) en \(p/\omega\) y deposita allí \(F\,p/\omega\): con píxeles de 3″, 1 ms de su luz. Una estrella de la misma magnitud acumula \(F\,t\) durante toda la exposición, así que, por píxel, las trazas son mucho más débiles de lo que sería la estrella, pero aun así mucho más brillantes que las nebulosas tenues.</p>
<h3>Media y mediana</h3>
<p>La media de \(N\) valores tiene un ruido \(\sigma/\sqrt N\) y conserva una fracción \(1/N\) de un valor atípico presente en una sola toma. La mediana ignora por completo los valores atípicos mientras sean minoría; para valores con distribución normal, su varianza es \(\pi\sigma^2/(2N)\) cuando \(N\) es grande, así que es \(\sqrt{\pi/2}\) veces más ruidosa (solo usa el orden de los valores, no su tamaño).</p>
</div><div>
<h3>Recorte κσ</h3>
<p>Para cada píxel, el laboratorio calcula la mediana y una dispersión robusta \(\sigma = 1{,}4826\,\mathrm{MAD}\) (la mediana de las desviaciones absolutas, que con este factor es igual a σ para ruido normal y no se infla por los valores atípicos), descarta los valores que se alejan más de \(\kappa\sigma\) de la mediana y promedia el resto. Con ruido normal y \(\kappa = 3\) solo se pierde el 0,3 % de los valores buenos, así que el ruido se mantiene a un pequeño porcentaje del de la media; las trazas que superan el cielo en unos cuantos σ se eliminan.</p>
<h3>Qué hace el laboratorio</h3>
<p>Genera las tomas de una galaxia tenue y de estrellas a través de un refractor de 80 mm con píxeles de 3″ (la fotometría del laboratorio de apilado), añade el fondo de cielo y el ruido de lectura, coloca trazas de satélites al azar en las tomas (un número de Poisson por toma, posición y dirección aleatorias, perfil gaussiano) y las combina de tres maneras. El ruido se mide en el cielo vacío; el residuo, a lo largo de las trazas.</p>
</div></div>` },
];
