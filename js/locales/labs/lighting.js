// Lighting: hard and soft light: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: '3fbdd4d9',
  de: r`<p>Wie groß eine Lichtquelle vom Motiv aus erscheint, bestimmt fast alles daran, wie ihr Licht aussieht. Eine kleine Lichtquelle, etwa ein blanker Blitz oder die Mittagssonne, wirft Schatten mit harten Kanten und lässt glänzende Haut spiegeln. Eine große, etwa eine Softbox oder ein Fenster, umhüllt das Gesicht, und ihre Schatten gehen sanft von Dunkel nach Hell über.</p>
<p>„Groß“ heißt: groß im Verhältnis zum Abstand. Rückt man eine Softbox näher heran, wirkt sie größer und weicher. Außerdem nimmt das Licht dann mit der Entfernung schneller ab, sodass der Hintergrund hinter dem Motiv dunkler wird. Die Spiegelung der Lichtquelle in den Augen, das <strong>Spitzlicht</strong>, verrät ihre Form und Größe.</p>`,
  fr: r`<p>La taille d’une source de lumière, vue depuis le sujet, décide presque entièrement de l’aspect de l’éclairage. Une petite source, comme un flash nu ou le soleil de midi, projette des ombres aux bords durs et fait briller la peau luisante. Une grande source, comme une softbox ou une fenêtre, enveloppe le visage, et ses ombres passent en douceur du sombre au clair.</p>
<p>« Grande » veut dire grande par rapport à sa distance : rapprocher une softbox la rend en pratique plus grande et plus douce. La lumière diminue alors aussi plus vite avec la distance, si bien que l’arrière-plan, derrière le sujet, s’assombrit. L’image de la source dans les yeux, le <strong>reflet dans l’œil</strong>, montre sa forme et sa taille.</p>`,
  es: r`<p>El tamaño de una luz, vista desde el sujeto, decide casi todo sobre su aspecto. Una luz pequeña, como un flash desnudo o el sol del mediodía, proyecta sombras de bordes duros y hace brillar la piel grasa. Una luz grande, como un softbox o una ventana, envuelve la cara, y sus sombras pasan suavemente de lo oscuro a lo claro.</p>
<p>«Grande» significa grande en comparación con su distancia: acercar un softbox lo hace, en la práctica, mayor y más suave. Al acercarlo, la luz también disminuye más deprisa con la distancia, así que el fondo detrás del sujeto se oscurece. El reflejo de la luz en los ojos, el <strong>brillo en el ojo</strong>, muestra su forma y su tamaño.</p>` },
// try 1
{ of: '44c914e4',
  de: r`Wechsle bei gleichem Abstand vom <strong>blanken Blitz</strong> zur <strong>großen Softbox</strong>: Der Schatten auf der Wand verliert seine harte Kante.`,
  fr: r`Passez du <strong>flash nu</strong> à la <strong>grande softbox</strong>, à la même distance : l’ombre sur le mur perd son bord dur.`,
  es: r`Cambia del <strong>flash desnudo</strong> al <strong>softbox grande</strong> a la misma distancia: la sombra en la pared pierde su borde duro.` },
// try 2
{ of: '0d256831',
  de: 'Behalte die große Softbox und rücke sie von 0,6 m auf 3 m weg: Sie wirkt immer mehr wie eine kleine, harte Lichtquelle.',
  fr: 'Gardez la grande softbox et éloignez-la de 0,6 m à 3 m : elle se comporte de plus en plus comme une petite source dure.',
  es: 'Deja el softbox grande y aléjalo de 0,6 m a 3 m: se comporta cada vez más como una luz pequeña y dura.' },
// try 3
{ of: '8cc6add1',
  de: r`Rücke die <strong>Leuchte</strong> näher an das Motiv und lass die Wand, wo sie ist: Der Hintergrund wird dunkler.`,
  fr: r`Rapprochez la <strong>source</strong> du sujet en laissant le mur où il est : l’arrière-plan s’assombrit.`,
  es: r`Acerca la <strong>luz</strong> al sujeto y deja la pared donde está: el fondo se oscurece.` },
// rule
{ of: '2eb3a3e0',
  de: r`\[w_\text{pen} = \frac{S\,b}{d},\qquad E \propto \frac{1}{d^2}\]
<p>Eine Lichtquelle mit dem Durchmesser \(S\) im Abstand \(d\) vom Motiv wirft auf eine Wand, die \(b\) dahinter steht, einen Schatten mit Rändern der Breite \(S b/d\). Eine 60-cm-Softbox in 1 m Abstand erzeugt auf einer Wand 1 m dahinter 60 cm breite weiche Ränder, ein 5-cm-Blitz nur 5 cm breite. Das Licht nimmt außerdem mit dem Quadrat des Abstands ab: Steht die Leuchte 1 m vor dem Gesicht und die Wand 1 m dahinter, so bekommt die Wand ein Viertel des Lichts und ist zwei Blendenstufen dunkler. Rücke die Leuchte auf 3 m weg, und der Unterschied schrumpft auf 0,8 Blendenstufen.</p>`,
  fr: r`\[w_\text{pen} = \frac{S\,b}{d},\qquad E \propto \frac{1}{d^2}\]
<p>Une source de diamètre \(S\) à la distance \(d\) du sujet projette, sur un mur situé à \(b\) derrière lui, une ombre dont les bords ont une largeur \(S b/d\). Une softbox de 60 cm placée à 1 m donne des bords doux de 60 cm sur un mur situé 1 m derrière ; un flash de 5 cm, seulement 5 cm. La lumière diminue aussi comme le carré de la distance : avec la source à 1 m devant le visage et le mur à 1 m derrière, le mur reçoit un quart de la lumière, soit deux crans de moins. Éloignez la source à 3 m et l’écart tombe à 0,8 cran.</p>`,
  es: r`\[w_\text{pen} = \frac{S\,b}{d},\qquad E \propto \frac{1}{d^2}\]
<p>Una luz de diámetro \(S\) a la distancia \(d\) del sujeto proyecta, en una pared situada a \(b\) por detrás, una sombra cuyos bordes miden \(S b/d\) de ancho. Un softbox de 60 cm a 1 m deja bordes suaves de 60 cm en una pared 1 m por detrás; un flash de 5 cm, solo de 5 cm. La luz también disminuye con el cuadrado de la distancia: con la luz 1 m por delante de la cara y la pared 1 m por detrás, la pared recibe una cuarta parte de la luz y queda dos pasos más oscura. Aleja la luz a 3 m y la diferencia se reduce a 0,8 pasos.</p>` },
// rule, limits
{ of: 'ec4113f0',
  de: 'Die Schattenränder hängen auch von der Form des schattenwerfenden Gegenstands ab und vom Licht, das der Raum zurückwirft; es hellt die Schatten auf und senkt den Kontrast. Das Abstandsquadratgesetz gilt, sobald der Abstand einige Male so groß ist wie die Lichtquelle; ganz nah an einer großen Softbox nimmt das Licht langsamer ab.',
  fr: 'Les bords de l’ombre dépendent aussi de la forme de l’objet qui la projette et de la lumière renvoyée par la pièce, qui éclaircit les ombres et réduit le contraste. La loi en carré inverse est valable dès que la distance vaut quelques fois la taille de la source ; tout près d’une grande softbox, la lumière diminue plus lentement.',
  es: 'Los bordes de la sombra dependen también de la forma del objeto que la proyecta y de la luz que rebota en la habitación, que rellena las sombras y reduce el contraste. La ley del inverso del cuadrado se cumple cuando la distancia es varias veces el tamaño de la luz; muy cerca de un softbox grande, la luz disminuye más despacio.' },
// theory, title
{ of: '9ba9bbe8',
  de: 'Flächenlichter, Schatten und Glanzlichter',
  fr: 'Sources étendues, ombres et reflets',
  es: 'Luces extensas, sombras y brillos' },
// theory
{ of: 'ae1a300c',
  de: r`<div class="theory-cols"><div>
<h3>Bestrahlungsstärke einer Flächenlichtquelle</h3>
<p>Ein Lambert-Strahler mit der Strahldichte \(L\) und der Fläche \(A\) erzeugt an einem Punkt mit der Normalen \(\mathbf n\)
\[E = L\int_A \frac{\cos\theta\,\cos\theta'}{r^2}\,V\,dA,\]
wobei \(\theta\) und \(\theta'\) die Winkel am Empfänger und an der Lichtquelle sind und \(V\) dort 1 ist, wo die Lichtquelle sichtbar ist. Die Seite integriert mit geschichteten Stichproben auf flächengleichen Ringen (bei deren Flächenmedian-Radius) über die Scheibe der Lichtquelle und verfolgt zu jeder Stichprobe einen Schattenstrahl. Auf der Achse einer Scheibe vom Radius \(a\) lautet das exakte Ergebnis \(E = \pi L a^2/(a^2+d^2)\); die Quadratur trifft es auf 1 % genau, wenn der Abstand größer ist als etwa der halbe Durchmesser der Lichtquelle.</p>
<h3>Kernschatten und Halbschatten</h3>
<p>Nach dem Strahlensatz wirft ein Hindernis vom Radius \(r\) im Abstand \(d\) von einer Quelle mit dem Durchmesser \(S\) auf eine Wand, die \(b\) dahinter steht, einen Schatten mit einem Halbschatten der Breite \(S b/d\) auf jeder Seite und einem Kernschatten der Breite \(2r - (S - 2r)b/d\). Bei großen, nahen Lichtquellen verschwindet der Kernschatten.</p>
</div><div>
<h3>Lichtabfall</h3>
<p>Weit von der Lichtquelle entfernt gilt \(E \approx I\cos\theta/d^2\). Der Unterschied zwischen Motiv und Wand beträgt \(\log_2\)[\((\cos\theta_s/d_s^2)/(\cos\theta_w/d_w^2)\)] Blendenstufen, wobei \(d_s, d_w\) von der Mitte der Lichtquelle aus gemessen werden.</p>
<h3>Glanzlichter und Spitzlichter im Auge</h3>
<p>Haut und Hornhaut spiegeln mit dem Fresnel-Reflexionsgrad \(((n-1)/(n+1))^2 \approx 2{,}5\) % bei \(n = 1{,}376\). Ein glänzender Punkt zeigt die Strahldichte der Lichtquelle selbst, multipliziert mit diesem Reflexionsgrad; seine diffuse Helligkeit dagegen ist \(\rho E/\pi\), also proportional zum Raumwinkel der Lichtquelle. Eine kleine Lichtquelle hat daher bei gleicher Belichtung eine weit höhere Strahldichte, und ihr Glanzlicht brennt aus. Die Hornhaut mit 7,8 mm Radius ist ein Wölbspiegel mit 3,9 mm Brennweite, also ist das Spitzlicht \(S\,(3{,}9\ \text{mm})/d\) breit.</p>
<h3>Blitz</h3>
<p>Die Leitzahl ist das Produkt aus Abstand und Blendenzahl bei richtiger Belichtung mit ISO 100, also \(N = GN\sqrt{\text{ISO}/100}/d\).</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>Éclairement dû à une source étendue</h3>
<p>Un émetteur lambertien de luminance \(L\) et d’aire \(A\) produit en un point de normale \(\mathbf n\)
\[E = L\int_A \frac{\cos\theta\,\cos\theta'}{r^2}\,V\,dA,\]
où \(\theta\) et \(\theta'\) sont les angles au récepteur et à la source, et où \(V\) vaut 1 là où la source est visible. La page intègre sur le disque de la source avec des échantillons stratifiés sur des anneaux d’aires égales (à leur rayon médian en aire) et trace vers chacun un rayon d’ombre. Sur l’axe d’un disque de rayon \(a\), le résultat exact est \(E = \pi L a^2/(a^2+d^2)\) ; la quadrature le retrouve à 1 % près pour des distances supérieures à la moitié environ du diamètre de la source.</p>
<h3>Ombre et pénombre</h3>
<p>D’après les triangles semblables, un obstacle de rayon \(r\), à la distance \(d\) d’une source de diamètre \(S\), projette sur un mur situé à \(b\) derrière lui une pénombre large de \(S b/d\) de chaque côté et une ombre pleine large de \(2r - (S - 2r)b/d\), qui disparaît pour les grandes sources proches.</p>
</div><div>
<h3>Décroissance</h3>
<p>Loin de la source, \(E \approx I\cos\theta/d^2\). L’écart entre le sujet et le mur est de \(\log_2\)[\((\cos\theta_s/d_s^2)/(\cos\theta_w/d_w^2)\)] crans, où \(d_s, d_w\) sont mesurées depuis le centre de la source.</p>
<h3>Reflets sur la peau et dans l’œil</h3>
<p>La peau et la cornée réfléchissent de façon spéculaire avec la réflectance de Fresnel \(((n-1)/(n+1))^2 \approx 2{,}5\) % pour \(n = 1{,}376\). Un point brillant montre la luminance de la source elle-même multipliée par cette réflectance, tandis que sa luminance diffuse est \(\rho E/\pi\), proportionnelle à l’angle solide de la source. À exposition égale, une petite source a donc une luminance bien plus élevée, et son reflet est brûlé. La cornée, de rayon 7,8 mm, est un miroir convexe de focale 3,9 mm ; le reflet dans l’œil mesure donc \(S\,(3{,}9\ \text{mm})/d\).</p>
<h3>Flash</h3>
<p>Le nombre guide est le produit de la distance et du nombre d’ouverture pour une exposition correcte à ISO 100, d’où \(N = GN\sqrt{\text{ISO}/100}/d\).</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>Irradiancia de una luz extensa</h3>
<p>Un emisor lambertiano de radiancia \(L\) y área \(A\) produce en un punto de normal \(\mathbf n\)
\[E = L\int_A \frac{\cos\theta\,\cos\theta'}{r^2}\,V\,dA,\]
donde \(\theta\) y \(\theta'\) son los ángulos en el receptor y en la luz, y \(V\) vale 1 donde la luz es visible. La página integra sobre el disco de la luz con muestras estratificadas en anillos de igual área (en su radio mediano en área) y traza un rayo de sombra a cada una. En el eje de un disco de radio \(a\) el resultado exacto es \(E = \pi L a^2/(a^2+d^2)\); la cuadratura lo reproduce con un error menor del 1 % a distancias mayores que la mitad, más o menos, del diámetro de la luz.</p>
<h3>Umbra y penumbra</h3>
<p>Por semejanza de triángulos, un obstáculo de radio \(r\) a la distancia \(d\) de una fuente de diámetro \(S\) proyecta, en una pared situada a \(b\) por detrás, una penumbra de anchura \(S b/d\) a cada lado y una umbra de anchura \(2r - (S - 2r)b/d\), que desaparece con luces grandes y cercanas.</p>
</div><div>
<h3>Caída de la luz</h3>
<p>Lejos de la luz, \(E \approx I\cos\theta/d^2\). La diferencia entre el sujeto y la pared es de \(\log_2\)[\((\cos\theta_s/d_s^2)/(\cos\theta_w/d_w^2)\)] pasos, con \(d_s, d_w\) medidas desde el centro de la luz.</p>
<h3>Brillos en la piel y en el ojo</h3>
<p>La piel y la córnea reflejan de forma especular con la reflectancia de Fresnel \(((n-1)/(n+1))^2 \approx 2{,}5\) % para \(n = 1{,}376\). Un punto brillante muestra la radiancia de la propia luz multiplicada por esa reflectancia, mientras que su brillo difuso es \(\rho E/\pi\), proporcional al ángulo sólido de la luz. Por eso, con la misma exposición, una luz pequeña tiene una radiancia mucho mayor y su reflejo se quema. La córnea, de 7,8 mm de radio, es un espejo convexo de 3,9 mm de distancia focal, así que el brillo en el ojo mide \(S\,(3{,}9\ \text{mm})/d\) de ancho.</p>
<h3>Flash</h3>
<p>El número guía es el producto de la distancia y el número f para una exposición correcta a ISO 100, así que \(N = GN\sqrt{\text{ISO}/100}/d\).</p>
</div></div>` },
];
