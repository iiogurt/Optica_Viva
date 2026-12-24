// Airglow & zodiacal light: the darkest sky: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'a2cc35d2',
  de: r`<p>Selbst weit weg von jeder Stadt ist der Nachthimmel nie schwarz. Hoch in der Atmosphäre, in etwa 90 km Höhe, finden Atome und Moleküle, die das ultraviolette Licht der Sonne tagsüber gespalten hat, nachts wieder zusammen und leuchten dabei schwach: das <em>Airglow</em>, grün und rot auf lang belichteten Fotos. Am hellsten wirkt es nahe dem Horizont, wo wir schräg durch die leuchtende Schicht blicken.</p>
<p>Auch Staub zwischen den Planeten streut Sonnenlicht. Er liegt in der Ebene der Planetenbahnen und zeigt sich als <em>Zodiakallicht</em>: ein schräger Kegel, der dort aufsteigt, wo die Sonne untergegangen ist, und ein schwacher Schimmer genau gegenüber der Sonne. Zusammen bestimmen beide den dunkelsten Himmel, den eine Kamera auf der Erde sehen kann.</p>`,
  fr: r`<p>Même loin de toute ville, le ciel nocturne n’est jamais noir. Haut dans l’atmosphère, vers 90 km d’altitude, des atomes et des molécules que la lumière ultraviolette du Soleil a brisés le jour se recombinent la nuit et luisent faiblement : c’est la <em>luminescence nocturne</em>, verte et rouge sur les photos en pose longue. Elle paraît plus vive près de l’horizon, où l’on regarde de biais à travers la couche lumineuse.</p>
<p>La lumière du Soleil est aussi diffusée par la poussière entre les planètes, répartie dans le plan de leurs orbites : c’est la <em>lumière zodiacale</em>, un cône incliné qui s’élève là où le Soleil s’est couché, et une faible lueur exactement à l’opposé du Soleil. Ensemble, elles fixent le ciel le plus sombre qu’un appareil photo puisse voir sur Terre.</p>`,
  es: r`<p>Ni siquiera lejos de cualquier ciudad el cielo nocturno es negro. En lo alto de la atmósfera, a unos 90 km, átomos y moléculas que la luz ultravioleta del Sol separó durante el día se recombinan de noche y brillan débilmente: es la <em>luminiscencia nocturna</em>, verde y roja en las fotos de larga exposición. Parece más brillante cerca del horizonte, donde miramos de forma oblicua a través de la capa luminosa.</p>
<p>La luz del Sol también se dispersa en el polvo que hay entre los planetas, situado en el plano de sus órbitas: es la <em>luz zodiacal</em>, un cono inclinado que se alza donde se ha puesto el Sol, y un tenue resplandor justo en el lado opuesto al Sol. Juntas determinan el cielo más oscuro que puede ver una cámara en la Tierra.</p>` },
// try 1
{ of: '71fa6c6c',
  de: r`Stelle die <strong>Ekliptik steil</strong> (wie an Frühlingsabenden auf der Nordhalbkugel) und dann flach: Wann hebt sich der Kegel des Zodiakallichts gut ab?`,
  fr: r`Rendez l’<strong>écliptique très inclinée</strong> sur l’horizon (comme les soirs de printemps dans l’hémisphère Nord), puis peu inclinée : quand le cône zodiacal ressort-il bien ?`,
  es: r`Pon la <strong>eclíptica muy empinada</strong> (como en las tardes de primavera del hemisferio norte) y luego poco inclinada: ¿cuándo destaca el cono zodiacal?` },
// try 2
{ of: '396a0175',
  de: r`Erhöhe die <strong>Sonnenaktivität</strong>: Wie viel heller wird der Zenit, und wie viele Größenklassen an schwachen Sternen kostet das?`,
  fr: r`Augmentez l’<strong>activité solaire</strong> : de combien le zénith s’éclaircit-il, et combien de magnitudes d’étoiles faibles cela coûte-t-il ?`,
  es: r`Sube la <strong>actividad solar</strong>: ¿cuánto más brillante se vuelve el cenit y cuántas magnitudes de estrellas débiles cuesta?` },
// try 3
{ of: '4567545b',
  de: r`Richte das Ziel auf den <strong>Horizont</strong> und dann auf den Zenit: Welcher Teil des Himmels ist am dunkelsten?`,
  fr: r`Placez la cible à l’<strong>horizon</strong>, puis au zénith : quelle partie du ciel est la plus sombre ?`,
  es: r`Lleva el objetivo al <strong>horizonte</strong> y luego al cenit: ¿qué parte del cielo es la más oscura?` },
// rule
{ of: 'e6647bf2',
  de: r`\[\mu = 10 - 2{,}5\log_{10}\frac{I_\text{S10}}{3600^2}\ \text{mag arcsec}^{-2}, \qquad \Delta m_\text{lim} = 1{,}25\log_{10}\frac{I}{I_\text{min}}\]
<p>Der dunkelste natürliche Himmel hat im Zenit etwa 220 S10, also 21,9 mag/arcsec²: rund 140 S10 Airglow und 60–80 S10 Zodiakallicht. Wo der Himmel eine Belichtung begrenzt, wird der schwächste erreichte Stern für jede Verzehnfachung der Himmelshelligkeit um 1,25 Größenklassen heller; ein doppelt so heller Himmel, nahe dem Horizont oder im Zodiakallichtkegel, kostet 0,38 mag.</p>`,
  fr: r`\[\mu = 10 - 2{,}5\log_{10}\frac{I_\text{S10}}{3600^2}\ \text{mag arcsec}^{-2}, \qquad \Delta m_\text{lim} = 1{,}25\log_{10}\frac{I}{I_\text{min}}\]
<p>Le ciel naturel le plus sombre vaut environ 220 S10 au zénith, soit 21,9 mag/arcsec² : quelque 140 S10 de luminescence nocturne et 60–80 S10 de lumière zodiacale. Quand le ciel limite une pose, l’étoile la plus faible atteinte devient plus brillante de 1,25 magnitude chaque fois que la luminosité du ciel est multipliée par dix ; un ciel deux fois plus lumineux, près de l’horizon ou dans le cône zodiacal, coûte 0,38 mag.</p>`,
  es: r`\[\mu = 10 - 2{,}5\log_{10}\frac{I_\text{S10}}{3600^2}\ \text{mag arcsec}^{-2}, \qquad \Delta m_\text{lim} = 1{,}25\log_{10}\frac{I}{I_\text{min}}\]
<p>El cielo natural más oscuro tiene unos 220 S10 en el cenit, 21,9 mag/arcsec²: alrededor de 140 S10 de luminiscencia nocturna y 60–80 S10 de luz zodiacal. Cuando el cielo limita una exposición, la estrella más débil que se alcanza es 1,25 magnitudes más brillante cada vez que el brillo del cielo se multiplica por diez; un cielo el doble de brillante, cerca del horizonte o en el cono zodiacal, cuesta 0,38 mag.</p>` },
// rule, limits
{ of: '7df99bc7',
  de: 'Nur V-Band; kein Sternenlicht, keine Milchstraße, keine Lichtverschmutzung und kein Mond. Das Zodiakallicht stammt aus Leinerts Tabelle (500 nm, außerhalb der Atmosphäre), bilinear interpoliert, ohne seine jahreszeitlichen und farblichen Schwankungen. Das Airglow ist eine gleichmäßige Schicht in 90 km Höhe mit einer festen, vom Sonnenzyklus abhängigen Zenithelligkeit (in Wirklichkeit schwankt es von Nacht zu Nacht um etwa ±0,3 mag und zeigt Wellen und Bänder). Die Extinktion schwächt beide um 10^(−0,4kX); in der Atmosphäre gestreutes Licht wird vernachlässigt. Die Ekliptik ist vereinfacht als Großkreis durch den Westpunkt dargestellt.',
  fr: 'Bande V seulement ; ni lumière des étoiles, ni Voie lactée, ni pollution lumineuse, ni Lune. La lumière zodiacale vient de la table de Leinert (500 nm, hors de l’atmosphère), interpolée de façon bilinéaire, sans ses variations saisonnières ni de couleur ; la luminescence nocturne est une couche uniforme à 90 km dont la luminosité au zénith est fixée par le cycle solaire (en réalité, elle varie d’environ ±0,3 mag d’une nuit à l’autre et présente des vagues et des bandes). L’extinction affaiblit les deux de 10^(−0,4kX) ; la lumière diffusée dans l’atmosphère est ignorée. L’écliptique est simplifiée en un grand cercle passant par le point ouest.',
  es: 'Solo banda V; sin luz de estrellas, Vía Láctea ni contaminación lumínica, y sin Luna. La luz zodiacal procede de la tabla de Leinert (500 nm, fuera de la atmósfera) con interpolación bilineal, sin sus variaciones estacionales ni de color; la luminiscencia nocturna es una capa uniforme a 90 km con un brillo cenital fijo según el ciclo solar (en realidad varía alrededor de ±0,3 mag de una noche a otra y tiene ondas y bandas). La extinción atenúa ambas en 10^(−0,4kX); se ignora la luz dispersada dentro de la atmósfera. La eclíptica se simplifica como un círculo máximo que pasa por el punto oeste.' },
// theory, title
{ of: '16932539',
  de: 'Das Licht des Nachthimmels',
  fr: 'La lumière du ciel nocturne',
  es: 'La luz del cielo nocturno' },
// theory
{ of: '59d17829',
  de: r`<div class="theory-cols"><div>
<h3>Airglow</h3>
<p>Tagsüber spaltet das ultraviolette Sonnenlicht Sauerstoffmoleküle; nachts rekombinieren die Atome in einer Schicht bei etwa 95 km und regen die grüne Sauerstofflinie bei 557,7 nm an. Hydroxylmoleküle bei etwa 87 km senden die Meinel-Banden aus, die im Roten und nahen Infrarot vorherrschen; Natrium (589 nm) und höher gelegener Sauerstoff (630 nm) steuern weitere Linien bei. Unter dem Zenitwinkel \(z\) durchquert der Blick eine dünne Schicht in der Höhe \(h\) auf einem Weg, der um den Van-Rhijn-Faktor \(1/\sqrt{1-(R/(R+h))^2\sin^2 z}\) länger ist, am Horizont um das Sechsfache. Ihre Helligkeit folgt dem Sonnenzyklus um etwa eine halbe Größenklasse (Patat 2008).</p>
<h3>Einheiten</h3>
<p>Astronomen messen den Himmel in S10, dem Licht eines Sterns der Größenklasse 10, verteilt auf ein Quadratgrad (\(\mu = 23{,}3\) für 60 S10), oder direkt in Größenklassen pro Quadratbogensekunde.</p>
</div><div>
<h3>Zodiakallicht</h3>
<p>Staub von Kometen und Asteroidenkollisionen, Körner von 10–100 µm, füllt das innere Sonnensystem als abgeflachte Wolke. Er streut das Sonnenlicht vor allem nach vorn. Deshalb ist das Zodiakallicht nahe der Sonne am stärksten (Tausende S10 bei 20°), fällt an den Polen der Ekliptik auf etwa 60 S10 und steigt gegenüber der Sonne wieder leicht an: Das ist der <em>Gegenschein</em>, wo uns die Körner ihre voll beleuchtete Seite zeigen. Sein Spektrum ist das der Sonne, leicht gerötet.</p>
<h3>Für Teleskope</h3>
<p>Oberhalb der Atmosphäre verschwindet das Airglow, das Zodiakallicht aber bleibt. Es ist der wichtigste Hintergrund für Hubble und JWST im Sichtbaren und nahen Infrarot; schwache Ziele werden deshalb fern von der Sonne und der Ekliptik beobachtet. Am Boden endet die astronomische Dämmerung, wenn die Sonne 18° unter dem Horizont steht; danach bleiben nur diese natürlichen Quellen (und künstliches Licht) übrig.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Luminescence nocturne</h3>
<p>Le jour, la lumière ultraviolette du Soleil brise les molécules d’oxygène ; la nuit, les atomes se recombinent dans une couche située vers 95 km et excitent la raie verte de l’oxygène à 557,7 nm. Les molécules d’hydroxyle, vers 87 km, émettent les bandes de Meinel, qui dominent dans le rouge et le proche infrarouge ; le sodium (589 nm) et l’oxygène plus élevé (630 nm) ajoutent d’autres raies. Vue sous l’angle zénithal \(z\), une couche mince à la hauteur \(h\) est traversée sur un trajet plus long du facteur de van Rhijn \(1/\sqrt{1-(R/(R+h))^2\sin^2 z}\), soit six fois à l’horizon. Sa luminosité suit le cycle solaire d’environ une demi-magnitude (Patat 2008).</p>
<h3>Unités</h3>
<p>Les astronomes mesurent le ciel en S10, la lumière d’une étoile de magnitude 10 étalée sur un degré carré (\(\mu = 23{,}3\) pour 60 S10), ou directement en magnitudes par seconde d’arc carrée.</p>
</div><div>
<h3>Lumière zodiacale</h3>
<p>La poussière issue des comètes et des collisions d’astéroïdes, des grains de 10–100 µm, emplit le système solaire interne d’un nuage aplati. Elle diffuse la lumière du Soleil surtout vers l’avant : la lumière zodiacale est donc la plus forte près du Soleil (des milliers de S10 à 20°), tombe à environ 60 S10 aux pôles de l’écliptique et remonte légèrement à l’opposé du Soleil, dans le <em>gegenschein</em>, où les grains montrent leur face pleinement éclairée. Son spectre est celui du Soleil, légèrement rougi.</p>
<h3>Pour les télescopes</h3>
<p>Au-dessus de l’atmosphère, la luminescence nocturne disparaît mais la lumière zodiacale demeure : c’est le principal fond pour Hubble et le JWST dans le visible et le proche infrarouge, si bien que les cibles faibles s’observent loin du Soleil et de l’écliptique. Au sol, le crépuscule astronomique s’achève quand le Soleil est à 18° sous l’horizon ; il ne reste ensuite que ces sources naturelles (et la lumière artificielle).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Luminiscencia nocturna</h3>
<p>De día, la luz ultravioleta del Sol rompe las moléculas de oxígeno; de noche, los átomos se recombinan en una capa cercana a los 95 km y excitan la línea verde del oxígeno a 557,7 nm. Las moléculas de hidroxilo, cerca de los 87 km, emiten las bandas de Meinel, que dominan en el rojo y el infrarrojo cercano, y el sodio (589 nm) y el oxígeno más alto (630 nm) añaden más líneas. Vista con un ángulo cenital \(z\), una capa delgada a la altura \(h\) se atraviesa por un camino más largo según el factor de van Rhijn \(1/\sqrt{1-(R/(R+h))^2\sin^2 z}\), seis veces en el horizonte. Su brillo sigue el ciclo solar en alrededor de media magnitud (Patat 2008).</p>
<h3>Unidades</h3>
<p>Los astrónomos miden el cielo en S10, la luz de una estrella de magnitud 10 repartida en un grado cuadrado (\(\mu = 23{,}3\) para 60 S10), o directamente en magnitudes por segundo de arco cuadrado.</p>
</div><div>
<h3>Luz zodiacal</h3>
<p>El polvo de cometas y de colisiones de asteroides, granos de 10–100 µm, llena el sistema solar interior en una nube aplanada. Dispersa la luz del Sol sobre todo hacia delante, así que la luz zodiacal es más intensa cerca del Sol (miles de S10 a 20°), baja a unos 60 S10 en los polos de la eclíptica y vuelve a subir ligeramente en el lado opuesto al Sol, el <em>gegenschein</em>, donde los granos muestran su cara totalmente iluminada. Su espectro es el del Sol, ligeramente enrojecido.</p>
<h3>Para los telescopios</h3>
<p>Por encima de la atmósfera la luminiscencia nocturna desaparece, pero la luz zodiacal permanece: es el fondo principal para el Hubble y el JWST en el visible y el infrarrojo cercano, por lo que los objetivos débiles se observan lejos del Sol y de la eclíptica. En tierra, el crepúsculo astronómico termina cuando el Sol está 18° por debajo del horizonte; después solo quedan estas fuentes naturales (y la luz artificial).</p>
</div></div>` },
];
