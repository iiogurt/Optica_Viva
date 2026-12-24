// Mirages: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'a6ba3656',
  de: r`<p>Licht ist in warmer Luft ein wenig schneller als in kalter. Deshalb wird es gebogen, und zwar immer zur kälteren Luft hin. Über einer Straße, die in der Sonne glüht, ist die Luft direkt über dem Belag sehr heiß. Das Licht vom Himmel biegt sich wieder nach oben, bevor es die Straße erreicht, und du siehst dort unten den Himmel, wie eine Wasserpfütze. Das ist eine Luftspiegelung und keine Augentäuschung: Auch eine Kamera nimmt sie auf.</p>
<p>Über kaltem Wasser ist es umgekehrt: Das Licht biegt sich nach unten und folgt der Oberfläche. Schiffe jenseits des Horizonts tauchen auf, in die Länge gezogen oder zu Türmen gestapelt.</p>`,
  fr: r`<p>La lumière va un peu plus vite dans l’air chaud que dans l’air froid ; elle se courbe donc, toujours vers l’air le plus froid. Au-dessus d’une route brûlée par le soleil, l’air juste au-dessus du sol est très chaud : la lumière du ciel se recourbe vers le haut avant d’atteindre la route, et vous voyez là, en bas, le ciel, comme une flaque d’eau. C’est un mirage, pas une illusion de l’œil : un appareil photo l’enregistre aussi.</p>
<p>Au-dessus d’une eau froide, c’est l’inverse : la lumière se courbe vers le bas en suivant la surface, et des navires situés au-delà de l’horizon apparaissent, étirés ou empilés en tours.</p>`,
  es: r`<p>La luz viaja un poco más deprisa en el aire caliente que en el frío, así que se curva, siempre hacia el aire más frío. Sobre una carretera que arde al sol, el aire pegado a la superficie está muy caliente; la luz del cielo se curva de nuevo hacia arriba antes de llegar al suelo, y ves ahí abajo el cielo, como un charco de agua. Eso es un espejismo, no un engaño de la vista: una cámara también lo registra.</p>
<p>Sobre agua fría ocurre lo contrario: la luz se curva hacia abajo siguiendo la superficie, y los barcos que están más allá del horizonte aparecen a la vista, estirados o apilados en torres.</p>` },
// try 1
{ of: '24c8cb03',
  de: r`Mach bei <strong>Heiße Straße</strong> die heiße Schicht dünner und heißer: Die „Pfütze“ wächst, und das Auto erscheint zweimal, einmal davon kopfüber.`,
  fr: r`Avec <strong>Route chaude</strong>, rendez la couche chaude plus mince et plus chaude : la « flaque » grandit et la voiture apparaît deux fois, dont une à l’envers.`,
  es: r`En <strong>Carretera caliente</strong>, haz la capa caliente más fina y más caliente: el «charco» crece y el coche aparece dos veces, una de ellas cabeza abajo.` },
// try 2
{ of: '90a7f141',
  de: r`Wähle <strong>Normale Luft</strong> und dann <strong>Kaltes Meer</strong>: Der Rumpf des Schiffs, der unter dem Horizont verborgen war, kommt wieder in Sicht.`,
  fr: r`Choisissez <strong>Air normal</strong>, puis <strong>Mer froide</strong> : la coque du navire, cachée sous l’horizon, redevient visible.`,
  es: r`Elige <strong>Aire normal</strong> y después <strong>Mar frío</strong>: el casco del barco, oculto bajo el horizonte, vuelve a verse.` },
// try 3
{ of: '37eccfdc',
  de: r`Hebe bei <strong>Fata Morgana</strong> die warme Schicht an: Das Schiff wird zu gestapelten, aufrechten und umgekehrten Abbildern auseinandergezogen.`,
  fr: r`Avec <strong>Fata Morgana</strong>, relevez la couche chaude : le navire s’étire en copies empilées, droites et renversées.`,
  es: r`En <strong>Fata Morgana</strong>, sube la capa cálida: el barco se estira en copias apiladas, derechas e invertidas.` },
// rule
{ of: '71151149',
  de: r`\[\left.\frac{dT}{dz}\right|_\text{crit} \approx +0{,}13\ \text{K/m}\]
<p>Licht biegt sich zur dichteren, kälteren Luft hin, mit der Krümmung \(\kappa = -dn/dz\); jedes Kelvin ändert die Brechzahl der Luft um etwa \(-1\times10^{-6}\). In gewöhnlicher Luft, die mit der Höhe kälter wird, krümmen sich die Strahlen sanft nach unten, etwa ein Sechstel so stark wie die Erde: Der Horizont liegt etwas weiter weg, als er es ohne Luft täte. Wird die Luft mit der Höhe um etwa 0,13 K pro Meter wärmer (über kaltem Wasser), so krümmt sich das Licht genauso stark wie die Erde und kann der Oberfläche folgen: Ferne Schiffe werden über den Horizont gehoben. Über einer sonnigen Straße kühlt die Luft in den ersten Zentimetern nach oben hin um Hunderte Kelvin pro Meter ab, und Licht, das die Straße unter weniger als etwa 5 Milliradiant streift, kehrt nach oben um: die untere Luftspiegelung.</p>`,
  fr: r`\[\left.\frac{dT}{dz}\right|_\text{crit} \approx +0{,}13\ \text{K/m}\]
<p>La lumière se courbe vers l’air plus dense et plus froid, avec une courbure \(\kappa = -dn/dz\) ; chaque kelvin change l’indice de l’air d’environ \(-1\times10^{-6}\). Dans l’air ordinaire, qui se refroidit avec l’altitude, les rayons se courbent doucement vers le bas, environ six fois moins que la Terre : l’horizon est un peu plus loin qu’il ne le serait sans air. Quand l’air se réchauffe avec la hauteur d’environ 0,13 K par mètre (au-dessus d’une eau froide), la lumière se courbe exactement autant que la Terre et peut suivre la surface : les navires lointains semblent s’élever au-dessus de l’horizon. Au-dessus d’une route ensoleillée, l’air se refroidit vers le haut de centaines de kelvins par mètre dans les premiers centimètres, et la lumière qui rase la route à moins d’environ 5 milliradians repart vers le haut : c’est le mirage inférieur.</p>`,
  es: r`\[\left.\frac{dT}{dz}\right|_\text{crit} \approx +0{,}13\ \text{K/m}\]
<p>La luz se curva hacia el aire más denso y frío, con una curvatura \(\kappa = -dn/dz\); cada kelvin cambia el índice del aire en unos \(-1\times10^{-6}\). En el aire corriente, que se enfría con la altura, los rayos se curvan suavemente hacia abajo, más o menos una sexta parte de lo que se curva la Tierra: el horizonte está un poco más lejos de lo que estaría sin aire. Cuando el aire se calienta con la altura unos 0,13 K por metro (sobre agua fría), la luz se curva exactamente igual que la Tierra y puede seguir la superficie: los barcos lejanos se elevan sobre el horizonte. Sobre una carretera soleada, el aire se enfría hacia arriba cientos de kelvin por metro en los primeros centímetros, y la luz que roza la carretera a menos de unos 5 milirradianes se vuelve hacia arriba: el espejismo inferior.</p>` },
// rule, limits
{ of: '917714f6',
  de: r`Die Luft ist hier in waagerechter Richtung gleichförmig: kein Flimmern, keine geneigten Schichten, keine Änderung entlang des Wegs. Eine Kamera sieht das Gezeigte nur bei ruhiger Luft; echte Luftspiegelungen flackern, weil warme Luftpakete aufsteigen. Wasserdampf und die Farbe des Lichts ändern \(n - 1\) um einige Prozent, was hier weggelassen ist.`,
  fr: r`L’air est ici uniforme horizontalement : ni scintillement, ni couches inclinées, ni changement le long du trajet. Un appareil photo ne voit ce qui est montré que si l’air est stable ; les vrais mirages tremblotent, car des bulles d’air chaud s’élèvent. La vapeur d’eau et la couleur de la lumière changent \(n - 1\) de quelques pour cent, ce qui est négligé.`,
  es: r`Aquí el aire es uniforme en horizontal: ni centelleo, ni capas inclinadas, ni cambios a lo largo del trayecto. Una cámara ve lo que se muestra solo si el aire está en calma; los espejismos reales parpadean porque suben burbujas de aire caliente. El vapor de agua y el color de la luz cambian \(n - 1\) en unos pocos por ciento, lo que aquí se omite.` },
// theory, title
{ of: '859cc2e4',
  de: 'Strahlen in geschichteter Luft',
  fr: 'Les rayons dans l’air stratifié',
  es: 'Rayos en aire estratificado' },
// theory
{ of: '2a0ee359',
  de: r`<div class="theory-cols"><div>
<h3>Die Brechzahl der Luft</h3>
<p>Für trockene Luft bei 550 nm gilt \(n - 1 = K P/T\), wobei \(K\) durch \(n - 1 = 2{,}77\times10^{-4}\) bei 15 °C und 1013,25 hPa festgelegt ist (diesen Wert liefern die Gleichungen von Ciddor). Der Druck fällt hydrostatisch mit der Höhe, \(P(z) = P_0\,e^{-gz/(R_dT_0)}\). Damit ist \(dn/dT = -(n-1)/T \approx -0{,}96\times10^{-6}\ \text{K}^{-1}\): Die starken Gradienten nahe einer Oberfläche macht die Temperatur, nicht der Druck.</p>
<h3>Die Strahlengleichung</h3>
<p>Aus dem Fermatschen Prinzip folgt \(\frac{d}{ds}\left(n\frac{d\mathbf r}{ds}\right) = \nabla n\). Hängt \(n\) nur von der Höhe ab, so bleibt \(n\cos\theta\) erhalten (das Brechungsgesetz in Schichten), und mit \(z' = dz/dx\) gilt</p>
\[\frac{d^2z}{dx^2} = \left(1 + z'^2\right)\frac{1}{n}\frac{dn}{dz},\]
<p>Das Labor integriert diese Gleichung mit dem Runge-Kutta-Verfahren vierter Ordnung in \(x\), mit Schritten, die nahe der Oberfläche auf ein Viertel der dünnsten Schicht schrumpfen. Diese Form bleibt an den Umkehrpunkten einer Luftspiegelung regulär, wo \(z'\) das Vorzeichen wechselt.</p>
</div><div>
<h3>Die Erdkrümmung</h3>
<p>Über einer Kugel vom Radius \(R_E\) gelten dieselben Gleichungen wie über einer ebenen Fläche, wenn man die Brechzahl durch \(n_\text{eff} = n\,(1 + z/R_E)\) ersetzt. Ein waagerechter Strahl behält dann seine Höhe über dem Meer, wenn \(dn/dz = -n/R_E\) ist. Mit dem Gasgesetz und hydrostatischem Druck erfordert das \(dT/dz \approx +0{,}13\) K/m bei 15 °C.</p>
<h3>Abbilder</h3>
<p>Jede Zeile des Bilds ist eine Blickrichtung; der Strahl in dieser Richtung trifft die Ebene des Autos oder Schiffs in einer bestimmten Höhe. Trägt man diese Höhe gegen die Richtung auf (die Übertragungskurve), so sieht man alles: Wo sie steigt, ist das Bild aufrecht, wo sie fällt, steht es kopf, und wo sie sich zurückfaltet, sehen mehrere Richtungen denselben Punkt, das Objekt erscheint also mehrfach. Strahlen, die vorher auf die Oberfläche treffen, zeigen die Straße oder das Meer.</p>
<h3>Grenzen</h3>
<p>Waagerecht gleichförmige, ruhige Luft; eine Wellenlänge (der grüne Blitz braucht die Dispersion von \(n\)); keine Luftfeuchtigkeit; die Profile sind glatte Modelle echter Bodenschichten.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>L’indice de l’air</h3>
<p>Pour l’air sec à 550 nm, \(n - 1 = K P/T\), où \(K\) est fixé par \(n - 1 = 2{,}77\times10^{-4}\) à 15 °C et 1013,25 hPa (valeur donnée par les équations de Ciddor). La pression décroît avec l’altitude selon l’équilibre hydrostatique, \(P(z) = P_0\,e^{-gz/(R_dT_0)}\). Donc \(dn/dT = -(n-1)/T \approx -0{,}96\times10^{-6}\ \text{K}^{-1}\) : c’est la température, et non la pression, qui crée les forts gradients près d’une surface.</p>
<h3>L’équation des rayons</h3>
<p>Le principe de Fermat donne \(\frac{d}{ds}\left(n\frac{d\mathbf r}{ds}\right) = \nabla n\). Quand \(n\) ne dépend que de la hauteur, \(n\cos\theta\) se conserve (loi de Snell-Descartes en couches) et, avec \(z' = dz/dx\),</p>
\[\frac{d^2z}{dx^2} = \left(1 + z'^2\right)\frac{1}{n}\frac{dn}{dz},\]
<p>que le laboratoire intègre par la méthode de Runge-Kutta d’ordre quatre en \(x\), avec des pas qui se réduisent au quart de la couche la plus mince près de la surface. Cette forme reste régulière aux points de rebroussement d’un mirage, là où \(z'\) change de signe.</p>
</div><div>
<h3>La courbure de la Terre</h3>
<p>Au-dessus d’une sphère de rayon \(R_E\), les mêmes équations s’appliquent comme au-dessus d’une surface plane si l’on remplace l’indice par \(n_\text{eff} = n\,(1 + z/R_E)\). Un rayon horizontal garde alors sa hauteur au-dessus de la mer quand \(dn/dz = -n/R_E\), ce qui, avec la loi des gaz et une pression hydrostatique, demande \(dT/dz \approx +0{,}13\) K/m à 15 °C.</p>
<h3>Images</h3>
<p>Chaque ligne de l’image est une direction de visée ; le rayon de cette direction atteint le plan de la voiture ou du navire à une certaine hauteur. Le tracé de cette hauteur en fonction de la direction (la courbe de transfert) montre tout : là où elle monte, l’image est droite ; là où elle descend, l’image est renversée ; là où elle se replie, plusieurs directions voient le même point, et l’objet apparaît donc plusieurs fois. Les rayons qui rencontrent d’abord la surface montrent la route ou la mer.</p>
<h3>Limites</h3>
<p>Air horizontalement uniforme et stable ; une seule longueur d’onde (le rayon vert exige la dispersion de \(n\)) ; pas d’humidité ; les profils sont des modèles lisses de vraies couches de surface.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>El índice del aire</h3>
<p>Para aire seco a 550 nm, \(n - 1 = K P/T\), donde \(K\) se fija con \(n - 1 = 2{,}77\times10^{-4}\) a 15 °C y 1013,25 hPa (el valor que dan las ecuaciones de Ciddor). La presión disminuye con la altura de forma hidrostática, \(P(z) = P_0\,e^{-gz/(R_dT_0)}\). Por tanto, \(dn/dT = -(n-1)/T \approx -0{,}96\times10^{-6}\ \text{K}^{-1}\): es la temperatura, no la presión, la que crea los gradientes intensos cerca de una superficie.</p>
<h3>La ecuación de los rayos</h3>
<p>El principio de Fermat da \(\frac{d}{ds}\left(n\frac{d\mathbf r}{ds}\right) = \nabla n\). Cuando \(n\) depende solo de la altura, \(n\cos\theta\) se conserva (la ley de Snell en capas) y, con \(z' = dz/dx\),</p>
\[\frac{d^2z}{dx^2} = \left(1 + z'^2\right)\frac{1}{n}\frac{dn}{dz},\]
<p>que el laboratorio integra en \(x\) con el método de Runge-Kutta de cuarto orden, con pasos que se reducen a un cuarto de la capa más fina cerca de la superficie. Esta forma sigue siendo regular en los puntos de retorno de un espejismo, donde \(z'\) cambia de signo.</p>
</div><div>
<h3>La curvatura de la Tierra</h3>
<p>Sobre una esfera de radio \(R_E\) valen las mismas ecuaciones que sobre una superficie plana si se sustituye el índice por \(n_\text{eff} = n\,(1 + z/R_E)\). Un rayo horizontal mantiene entonces su altura sobre el mar cuando \(dn/dz = -n/R_E\), lo que, con la ley de los gases y presión hidrostática, exige \(dT/dz \approx +0{,}13\) K/m a 15 °C.</p>
<h3>Imágenes</h3>
<p>Cada fila de la imagen es una dirección de visión; el rayo en esa dirección llega al plano del coche o del barco a cierta altura. Al representar esa altura frente a la dirección (la curva de transferencia) se ve todo: donde sube, la imagen está derecha; donde baja, está invertida; y donde se pliega, varias direcciones ven el mismo punto, así que el objeto aparece varias veces. Los rayos que tocan antes la superficie muestran la carretera o el mar.</p>
<h3>Límites</h3>
<p>Aire en calma y uniforme en horizontal; una sola longitud de onda (el rayo verde necesita la dispersión de \(n\)); sin humedad; los perfiles son modelos suaves de capas superficiales reales.</p>
</div></div>` },
];
