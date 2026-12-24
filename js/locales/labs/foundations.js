// Physical foundations: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'c3b41dee',
  de: r`<p>Die Optik benutzt mehrere Bilder davon, was Licht ist. Jedes ist einfacher als das vorige, und jedes stimmt innerhalb seiner Grenzen. Das vollständigste beschreibt Licht als elektromagnetische Wellen. Ist alles, worauf das Licht trifft, viel größer als seine Wellenlänge, darf man es als Strahlen behandeln, die geradeaus laufen und an Oberflächen abknicken: So werden Objektive entworfen. Wo Licht durch kleine Öffnungen tritt oder an Kanten vorbeiläuft, zeigt sich seine Wellennatur wieder, als Beugung.</p>
<p>Diese Seite zeigt, wie jedes Bild aus dem vollständigeren folgt und wo es aufhört zu gelten. So erkennst du, welches ein Labor benutzt und warum.</p>`,
  fr: r`<p>L’optique se sert de plusieurs images de ce qu’est la lumière, chacune plus simple que la précédente et chacune juste dans ses limites. La plus complète décrit la lumière comme des ondes électromagnétiques. Quand tout ce que la lumière rencontre est bien plus grand que sa longueur d’onde, on peut la traiter comme des rayons qui vont en ligne droite et changent de direction aux surfaces : c’est ainsi que l’on conçoit les objectifs. Là où la lumière passe par de petites ouvertures ou le long d’un bord, sa nature d’onde réapparaît : c’est la diffraction.</p>
<p>Cette page montre comment chaque image découle de la plus complète et où elle cesse d’être valable. Vous saurez ainsi laquelle est utilisée dans un laboratoire, et pourquoi.</p>`,
  es: r`<p>La óptica usa varias imágenes de lo que es la luz, cada una más sencilla que la anterior y cada una correcta dentro de sus límites. La más completa describe la luz como ondas electromagnéticas. Cuando todo lo que la luz encuentra es mucho mayor que su longitud de onda, se puede tratar como rayos que van en línea recta y se desvían en las superficies: así se diseñan los objetivos. Donde la luz pasa por aberturas pequeñas o junto a un borde, su naturaleza de onda reaparece en forma de difracción.</p>
<p>Esta página muestra cómo cada imagen se deduce de la más completa y dónde deja de funcionar. Así sabrás cuál utiliza cada laboratorio y por qué.</p>` },
// try 1
{ of: 'f59c194e',
  de: r`Öffne <a href="#/raytracer">Strahlverfolgung durch echte Objektive</a>: Dort wird alles mit Strahlen berechnet.`,
  fr: r`Ouvrez <a href="#/raytracer">Tracé de rayons dans de vrais objectifs</a> : tout y est fait avec des rayons.`,
  es: r`Abre <a href="#/raytracer">Trazado de rayos en objetivos reales</a>: allí todo se hace con rayos.` },
// try 2
{ of: '4024e1ce',
  de: r`Öffne <a href="#/psf">Beugung &amp; die PSF</a>: die gleiche Art von Objektiv, nun mit Licht als Welle.`,
  fr: r`Ouvrez <a href="#/psf">La diffraction &amp; la FEP</a> : le même genre d’objectif, mais où la lumière est maintenant une onde.`,
  es: r`Abre <a href="#/psf">La difracción y la PSF</a>: el mismo tipo de objetivo, ahora con la luz tratada como onda.` },
// try 3
{ of: '7af3f8fd',
  de: r`Öffne <a href="#/polarisation">Polarisation</a>: das volle elektromagnetische Bild samt der Richtung, in der die Welle schwingt.`,
  fr: r`Ouvrez <a href="#/polarisation">Polarisation</a> : l’image électromagnétique complète, avec la direction dans laquelle l’onde vibre.`,
  es: r`Abre <a href="#/polarisation">Polarización</a>: la imagen electromagnética completa, incluida la dirección en que vibra la onda.` },
// text
{ of: 'a8e86dd0',
  de: 'Quantenoptik',
  fr: 'Optique quantique',
  es: 'Óptica cuántica' },
// text
{ of: '45b12191',
  de: 'Photonen · Schrotrauschen · Nachweis',
  fr: 'photons · bruit de photons · détection',
  es: 'fotones · ruido de disparo · detección' },
// text
{ of: '93d83241',
  de: 'Elektromagnetische Optik',
  fr: 'Optique électromagnétique',
  es: 'Óptica electromagnética' },
// text
{ of: '66538740',
  de: 'Maxwell · Polarisation · dünne Schichten',
  fr: 'Maxwell · polarisation · couches minces',
  es: 'Maxwell · polarización · películas delgadas' },
// text
{ of: '94bfaf74',
  de: 'Skalare Wellenoptik',
  fr: 'Optique ondulatoire scalaire',
  es: 'Óptica ondulatoria escalar' },
// text
{ of: '0417022a',
  de: 'Helmholtz · Beugung · PSF/OTF',
  fr: 'Helmholtz · diffraction · FEP/FTO',
  es: 'Helmholtz · difracción · PSF/OTF' },
// text
{ of: '7819c9c3',
  de: 'Geometrische Optik',
  fr: 'Optique géométrique',
  es: 'Óptica geométrica' },
// text
{ of: 'c92cbb37',
  de: 'Eikonal · Strahlen · Aberrationen',
  fr: 'eikonale · rayons · aberrations',
  es: 'eikonal · rayos · aberraciones' },
// text
{ of: '8e76fbb6',
  de: 'Quanten ħω',
  fr: 'quanta ħω',
  es: 'cuantos ħω' },
// text
{ of: '9404c56d',
  de: 'Vektoren E, B',
  fr: 'vecteurs E, B',
  es: 'vectores E, B' },
// text
{ of: '8aa15c03',
  de: 'Skalar U(r)',
  fr: 'scalaire U(r)',
  es: 'escalar U(r)' },
// text
{ of: '1bcd7a73',
  de: 'Jeder Pfeil ist eine Näherung im Grenzfall: mittleres Feld → Polarisationskopplung vernachlässigt (Strukturgröße ≫ λ) → kurzwellige Asymptotik (λ → 0)',
  fr: 'chaque flèche est une approximation limite : champ moyen → couplage de polarisation négligé (taille des détails ≫ λ) → asymptotique aux courtes longueurs d’onde (λ → 0)',
  es: 'cada flecha es una aproximación límite: campo medio → se desprecia el acoplamiento de polarización (tamaño de los detalles ≫ λ) → asintótica de onda corta (λ → 0)' },
// rule
{ of: '1bf4efb9',
  de: r`\[\text{Strahlen genügen, wenn}\quad \frac{\lambda}{a} \ll 1\]
<p>Strahlen genügen, wenn die Öffnungen und Strukturen \(a\), auf die das Licht trifft, viel größer sind als seine Wellenlänge \(\lambda\) und wenn die Bilddetails, auf die es ankommt, viel gröber sind als \(\lambda N\). Eine 25 mm weite Blende misst 45 000 Wellenlängen grünen Lichts. Das Objektiv entwirft man also mit Strahlen, aber sein Bild eines Sterns, etwa \(1{,}3N\) µm groß, bestimmt die Beugung. Skalare Wellen reichen aus, bis der Lichtkegel sehr steil wird (lichtstärker als etwa f/1) oder die Polarisation wichtig wird, wie bei Reflexionen und Vergütungen.</p>`,
  fr: r`\[\text{les rayons suffisent quand}\quad \frac{\lambda}{a} \ll 1\]
<p>Les rayons suffisent quand les ouvertures et les détails \(a\) que la lumière rencontre sont bien plus grands que sa longueur d’onde \(\lambda\), et que le détail d’image qui vous intéresse est bien plus grossier que \(\lambda N\). Une ouverture d’objectif de 25 mm mesure 45 000 longueurs d’onde de lumière verte : on conçoit donc l’objectif avec des rayons, mais son image d’une étoile, large d’environ \(1{,}3N\) µm, est fixée par la diffraction. Les ondes scalaires suffisent jusqu’à ce que le cône de lumière devienne très ouvert (plus lumineux qu’environ f/1) ou que la polarisation compte, comme pour les reflets et les traitements antireflets.</p>`,
  es: r`\[\text{los rayos bastan cuando}\quad \frac{\lambda}{a} \ll 1\]
<p>Los rayos bastan cuando las aberturas y los detalles \(a\) que la luz encuentra son mucho mayores que su longitud de onda \(\lambda\), y el detalle de la imagen que te interesa es mucho más grueso que \(\lambda N\). Una apertura de objetivo de 25 mm mide 45 000 longitudes de onda de luz verde, así que el objetivo se diseña con rayos, pero su imagen de una estrella, de unos \(1{,}3N\) µm de ancho, la fija la difracción. Las ondas escalares bastan hasta que el cono de luz se vuelve muy abierto (más luminoso que f/1, aproximadamente) o importa la polarización, como en los reflejos y los recubrimientos.</p>` },
// rule, limits
{ of: '8e8726b1',
  de: 'Der Strahlenoptik entgeht die Beugung nahe dem Fokus und an Kanten; der skalaren Wellenoptik entgehen die Polarisation und die vektoriellen Effekte bei steilen Winkeln; dem klassischen Elektromagnetismus entgeht, dass Licht aus Photonen besteht, was sich als Schrotrauschen und in Detektoren zeigt.',
  fr: 'L’optique des rayons ignore la diffraction près du foyer et aux bords ; l’optique ondulatoire scalaire ignore la polarisation et les effets vectoriels aux grands angles ; l’électromagnétisme classique ignore que la lumière est faite de photons, ce qui se manifeste par le bruit de photons et dans les détecteurs.',
  es: 'A la óptica de rayos se le escapa la difracción cerca del foco y en los bordes; a la óptica ondulatoria escalar, la polarización y los efectos vectoriales de los ángulos grandes; al electromagnetismo clásico, que la luz está hecha de fotones, lo que aparece como ruido de disparo y en los detectores.' },
// text
{ of: '8148b762',
  de: 'Die Hierarchie der Modelle',
  fr: 'La hiérarchie des modèles',
  es: 'La jerarquía de los modelos' },
// text
{ of: '20c7c22e',
  de: '1 · Elektromagnetische Grundlage',
  fr: '1 · Fondement électromagnétique',
  es: '1 · Fundamento electromagnético' },
// text
{ of: '6f3ae9bb',
  de: r`<p>In einem linearen, isotropen, quellenfreien Dielektrikum mit der Permittivität \(\varepsilon(\mathbf r)\) und der Permeabilität \(\mu_0\) lassen sich die Maxwell-Gleichungen</p>
\[\nabla\times\mathbf E = -\partial_t\mathbf B,\qquad \nabla\times\mathbf H = \partial_t\mathbf D,\qquad \nabla\cdot\mathbf D = 0,\qquad \nabla\cdot\mathbf B = 0\]
<p>für ein monochromatisches Feld \(\mathbf E(\mathbf r)e^{-i\omega t}\) zur vektoriellen Wellengleichung zusammenfassen:</p>
\[\nabla^2\mathbf E + k_0^2 n^2(\mathbf r)\,\mathbf E + \nabla\!\left(\mathbf E\cdot\frac{\nabla n^2}{n^2}\right) = 0,\qquad k_0 = \frac{\omega}{c} = \frac{2\pi}{\lambda_0}.\]
<p>Der letzte Term koppelt die kartesischen Komponenten. Er verschwindet, wo \(n\) konstant ist, und ist vernachlässigbar, wenn sich \(n\) über eine Wellenlänge nur langsam ändert. Dann bleibt für jede Komponente \(U\) die <strong>Helmholtz-Gleichung</strong>:</p>
\[\left(\nabla^2 + k_0^2 n^2\right) U = 0.\]`,
  fr: r`<p>Dans un diélectrique linéaire, isotrope et sans sources, de permittivité \(\varepsilon(\mathbf r)\) et de perméabilité \(\mu_0\), les équations de Maxwell</p>
\[\nabla\times\mathbf E = -\partial_t\mathbf B,\qquad \nabla\times\mathbf H = \partial_t\mathbf D,\qquad \nabla\cdot\mathbf D = 0,\qquad \nabla\cdot\mathbf B = 0\]
<p>se combinent, pour un champ monochromatique \(\mathbf E(\mathbf r)e^{-i\omega t}\), en l’équation d’onde vectorielle</p>
\[\nabla^2\mathbf E + k_0^2 n^2(\mathbf r)\,\mathbf E + \nabla\!\left(\mathbf E\cdot\frac{\nabla n^2}{n^2}\right) = 0,\qquad k_0 = \frac{\omega}{c} = \frac{2\pi}{\lambda_0}.\]
<p>Le dernier terme couple les composantes cartésiennes. Il s’annule là où \(n\) est uniforme et devient négligeable quand \(n\) varie lentement à l’échelle d’une longueur d’onde. Il reste alors, pour chaque composante \(U\), l’<strong>équation de Helmholtz</strong> :</p>
\[\left(\nabla^2 + k_0^2 n^2\right) U = 0.\]`,
  es: r`<p>En un dieléctrico lineal, isótropo y sin fuentes, de permitividad \(\varepsilon(\mathbf r)\) y permeabilidad \(\mu_0\), las ecuaciones de Maxwell</p>
\[\nabla\times\mathbf E = -\partial_t\mathbf B,\qquad \nabla\times\mathbf H = \partial_t\mathbf D,\qquad \nabla\cdot\mathbf D = 0,\qquad \nabla\cdot\mathbf B = 0\]
<p>se combinan, para un campo monocromático \(\mathbf E(\mathbf r)e^{-i\omega t}\), en la ecuación de onda vectorial</p>
\[\nabla^2\mathbf E + k_0^2 n^2(\mathbf r)\,\mathbf E + \nabla\!\left(\mathbf E\cdot\frac{\nabla n^2}{n^2}\right) = 0,\qquad k_0 = \frac{\omega}{c} = \frac{2\pi}{\lambda_0}.\]
<p>El último término acopla las componentes cartesianas. Se anula donde \(n\) es uniforme y es despreciable cuando \(n\) varía despacio a lo largo de una longitud de onda. Queda entonces, para cada componente \(U\), la <strong>ecuación de Helmholtz</strong>:</p>
\[\left(\nabla^2 + k_0^2 n^2\right) U = 0.\]` },
// text
{ of: '03227b5a',
  de: r`<p>An <em>Grenzflächen</em> braucht man weiterhin die volle Vektortheorie. Aus der Stetigkeit der Tangentialkomponenten von \(\mathbf E\) und \(\mathbf H\) folgen die <strong>Fresnel-Gleichungen</strong>, die Reflexionen an Linsenflächen, Geisterbilder und Polarisatoren bestimmen. Stapelt man viele Grenzflächen, entsteht Dünnschichtinterferenz, die Grundlage der Antireflexvergütungen (siehe <a href="#/flare">Streulicht &amp; Vergütungen</a>).</p>
<p>Die <strong>Dispersion</strong> steckt in \(n(\omega)\). Behandelt man gebundene Elektronen als gedämpfte Lorentz-Oszillatoren, so ergibt sich die Sellmeier-Form, die hier für jedes Glas benutzt wird:</p>
\[n^2(\lambda) = 1 + \sum_i \frac{B_i\,\lambda^2}{\lambda^2 - C_i},\]
<p>mit UV-Resonanzen bei \(\sqrt{C_{1,2}}\sim 0{,}1\ \mu\text{m}\) und einer IR-Resonanz bei \(\sqrt{C_3}\sim 10\ \mu\text{m}\). Weil der sichtbare Bereich dazwischen liegt, gilt \(dn/d\lambda < 0\) (normale Dispersion). Diese eine Tatsache ist der Ursprung aller chromatischen Aberration.</p>`,
  fr: r`<p>La théorie vectorielle complète reste nécessaire aux <em>interfaces</em>. La continuité des composantes tangentielles de \(\mathbf E\) et \(\mathbf H\) donne les <strong>équations de Fresnel</strong>, qui gouvernent les reflets sur les surfaces des lentilles, les images fantômes et les polariseurs. L’empilement de nombreuses interfaces donne les interférences en couches minces, principe des traitements antireflets (voir <a href="#/flare">Flare &amp; traitements</a>).</p>
<p>La <strong>dispersion</strong> entre par \(n(\omega)\). Si l’on traite les électrons liés comme des oscillateurs de Lorentz amortis, on obtient la forme de Sellmeier, utilisée ici pour tous les verres :</p>
\[n^2(\lambda) = 1 + \sum_i \frac{B_i\,\lambda^2}{\lambda^2 - C_i},\]
<p>avec des résonances UV en \(\sqrt{C_{1,2}}\sim 0{,}1\ \mu\text{m}\) et une résonance IR en \(\sqrt{C_3}\sim 10\ \mu\text{m}\). Le domaine visible se trouvant entre les deux, \(dn/d\lambda < 0\) (dispersion normale). Ce seul fait est à l’origine de toute l’aberration chromatique.</p>`,
  es: r`<p>La teoría vectorial completa sigue siendo necesaria en las <em>interfaces</em>. La continuidad de las componentes tangenciales de \(\mathbf E\) y \(\mathbf H\) da las <strong>ecuaciones de Fresnel</strong>, que gobiernan los reflejos en las superficies de las lentes, las imágenes fantasma y los polarizadores. Al apilar muchas interfaces aparece la interferencia en películas delgadas, base de los recubrimientos antirreflejantes (véase <a href="#/flare">Destellos y recubrimientos</a>).</p>
<p>La <strong>dispersión</strong> entra a través de \(n(\omega)\). Si se tratan los electrones ligados como osciladores de Lorentz amortiguados, se obtiene la forma de Sellmeier, que aquí se usa para todos los vidrios:</p>
\[n^2(\lambda) = 1 + \sum_i \frac{B_i\,\lambda^2}{\lambda^2 - C_i},\]
<p>con resonancias UV en \(\sqrt{C_{1,2}}\sim 0{,}1\ \mu\text{m}\) y una resonancia IR en \(\sqrt{C_3}\sim 10\ \mu\text{m}\). Como la banda visible queda entre ellas, \(dn/d\lambda < 0\) (dispersión normal). Este único hecho es el origen de toda la aberración cromática.</p>` },
// text
{ of: 'b3fbbef7',
  de: '2 · Geometrische Optik: der Grenzfall λ → 0',
  fr: '2 · Optique géométrique : la limite λ → 0',
  es: '2 · Óptica geométrica: el límite λ → 0' },
// text
{ of: '0e4c0600',
  de: r`<p>Man setzt den WKB-Ansatz \(U = A(\mathbf r)\,e^{ik_0 S(\mathbf r)}\) in die Helmholtz-Gleichung ein und ordnet nach Potenzen von \(k_0\). Die führende Ordnung liefert die <strong>Eikonalgleichung</strong></p>
\[|\nabla S|^2 = n^2(\mathbf r),\]
<p>deren Charakteristiken die Strahlen \(\hat{\mathbf s} = \nabla S / n\) sind. Sie gehorchen der Strahlengleichung und, gleichwertig dazu, dem <strong>Fermatschen Prinzip</strong> des stationären optischen Wegs:</p>
\[\frac{d}{ds}\!\left(n\frac{d\mathbf r}{ds}\right) = \nabla n,\qquad \delta\!\int_A^B n\,ds = 0.\]
<p>An einer Fläche mit der Einheitsnormalen \(\hat{\mathbf N}\) folgt aus dem Fermatschen Prinzip das Brechungsgesetz von Snellius in der Vektorform, die die Strahlverfolgung auswertet:</p>
\[n'\,\hat{\mathbf s}' = n\,\hat{\mathbf s} + \left(n'\cos\theta' - n\cos\theta\right)\hat{\mathbf N}.\]
<p>Die nächste Ordnung ergibt die Transportgleichung \(\nabla\cdot(A^2\nabla S)=0\), also die Energieerhaltung entlang von Strahlröhren. Sie ist die Grundlage der Radiometrie. Die geometrische Optik versagt an Kaustiken und Brennpunkten, wo \(A\to\infty\), und an Kanten. Genau dort übernimmt die Beugung.</p>`,
  fr: r`<p>On insère l’ansatz WKB \(U = A(\mathbf r)\,e^{ik_0 S(\mathbf r)}\) dans l’équation de Helmholtz et on regroupe les termes par ordre en \(k_0\). L’ordre dominant donne l’<strong>équation eikonale</strong></p>
\[|\nabla S|^2 = n^2(\mathbf r),\]
<p>dont les caractéristiques sont les rayons \(\hat{\mathbf s} = \nabla S / n\). Ils obéissent à l’équation des rayons et, de façon équivalente, au <strong>principe de Fermat</strong> du chemin optique stationnaire :</p>
\[\frac{d}{ds}\!\left(n\frac{d\mathbf r}{ds}\right) = \nabla n,\qquad \delta\!\int_A^B n\,ds = 0.\]
<p>Sur une surface de normale unitaire \(\hat{\mathbf N}\), le principe de Fermat donne la loi de Snell-Descartes sous la forme vectorielle que calcule le tracé de rayons :</p>
\[n'\,\hat{\mathbf s}' = n\,\hat{\mathbf s} + \left(n'\cos\theta' - n\cos\theta\right)\hat{\mathbf N}.\]
<p>L’ordre suivant donne l’équation de transport \(\nabla\cdot(A^2\nabla S)=0\), c’est-à-dire la conservation de l’énergie le long des tubes de rayons. C’est le fondement de la radiométrie. L’optique géométrique échoue aux caustiques et aux foyers, où \(A\to\infty\), ainsi qu’aux bords. C’est exactement là que la diffraction prend le relais.</p>`,
  es: r`<p>Se introduce el ansatz WKB \(U = A(\mathbf r)\,e^{ik_0 S(\mathbf r)}\) en la ecuación de Helmholtz y se agrupan los términos por órdenes de \(k_0\). El orden dominante da la <strong>ecuación eikonal</strong></p>
\[|\nabla S|^2 = n^2(\mathbf r),\]
<p>cuyas características son los rayos \(\hat{\mathbf s} = \nabla S / n\). Estos obedecen la ecuación de los rayos y, de forma equivalente, el <strong>principio de Fermat</strong> del camino óptico estacionario:</p>
\[\frac{d}{ds}\!\left(n\frac{d\mathbf r}{ds}\right) = \nabla n,\qquad \delta\!\int_A^B n\,ds = 0.\]
<p>En una superficie de normal unitaria \(\hat{\mathbf N}\), el principio de Fermat da la ley de Snell en la forma vectorial que evalúa el trazador de rayos:</p>
\[n'\,\hat{\mathbf s}' = n\,\hat{\mathbf s} + \left(n'\cos\theta' - n\cos\theta\right)\hat{\mathbf N}.\]
<p>El orden siguiente da la ecuación de transporte \(\nabla\cdot(A^2\nabla S)=0\), es decir, la conservación de la energía a lo largo de los tubos de rayos. Es la base de la radiometría. La óptica geométrica falla en las cáusticas y los focos, donde \(A\to\infty\), y en los bordes. Justo ahí toma el relevo la difracción.</p>` },
// text
{ of: '77834082',
  de: r`<h4>Paraxiale Optik (erste Ordnung)</h4>
<p>Für achsnahe Strahlen gilt \(\sin\theta\approx\theta\), und die Ausbreitung wird linear. In reduzierten Koordinaten \((y,\ nu)\) sind Translation und Brechung \(2\times2\)-Matrizen:</p>
\[\begin{pmatrix}y\\ n'u'\end{pmatrix} = \begin{pmatrix}1&0\\-\phi&1\end{pmatrix}\begin{pmatrix}y\\ nu\end{pmatrix},\quad \phi = (n'-n)\,c,\qquad \begin{pmatrix}1&t/n\\0&1\end{pmatrix}.\]
<p>Aus der Produktmatrix des ganzen Systems folgen die Brennweite \(f = -1/M_{21}\) und die Kardinalpunkte. Die <strong>Lagrange-Invariante</strong> \(\mathcal H = n(\bar u y - u\bar y)\), gebildet aus einem Randstrahl und einem Hauptstrahl, bleibt durch das System erhalten. Ihre zweidimensionale Form, die <strong>Étendue</strong> \(G = n^2 A\,\Omega\), bedeutet: Keine passive Optik kann ein Bild heller machen als seine Quelle (die Strahldichte bleibt erhalten). Darum hängt die Belichtung einer Kamera nur von der Blendenzahl ab.</p>`,
  fr: r`<h4>Optique paraxiale (du premier ordre)</h4>
<p>Pour les rayons proches de l’axe, \(\sin\theta\approx\theta\) et la propagation devient linéaire. En coordonnées réduites \((y,\ nu)\), la translation et la réfraction sont des matrices \(2\times2\) :</p>
\[\begin{pmatrix}y\\ n'u'\end{pmatrix} = \begin{pmatrix}1&0\\-\phi&1\end{pmatrix}\begin{pmatrix}y\\ nu\end{pmatrix},\quad \phi = (n'-n)\,c,\qquad \begin{pmatrix}1&t/n\\0&1\end{pmatrix}.\]
<p>La matrice produit du système entier donne la focale \(f = -1/M_{21}\) et les points cardinaux. L’<strong>invariant de Lagrange</strong> \(\mathcal H = n(\bar u y - u\bar y)\), construit à partir d’un rayon marginal et d’un rayon principal, se conserve à travers le système. Sa forme à deux dimensions, l’<strong>étendue</strong> \(G = n^2 A\,\Omega\), signifie qu’aucune optique passive ne peut rendre une image plus lumineuse que sa source (la luminance énergétique se conserve). C’est pourquoi l’exposition d’un appareil photo ne dépend que du nombre d’ouverture.</p>`,
  es: r`<h4>Óptica paraxial (de primer orden)</h4>
<p>Para los rayos cercanos al eje, \(\sin\theta\approx\theta\) y la propagación se vuelve lineal. En coordenadas reducidas \((y,\ nu)\), la traslación y la refracción son matrices \(2\times2\):</p>
\[\begin{pmatrix}y\\ n'u'\end{pmatrix} = \begin{pmatrix}1&0\\-\phi&1\end{pmatrix}\begin{pmatrix}y\\ nu\end{pmatrix},\quad \phi = (n'-n)\,c,\qquad \begin{pmatrix}1&t/n\\0&1\end{pmatrix}.\]
<p>La matriz producto de todo el sistema da la distancia focal \(f = -1/M_{21}\) y los puntos cardinales. El <strong>invariante de Lagrange</strong> \(\mathcal H = n(\bar u y - u\bar y)\), construido con un rayo marginal y un rayo principal, se conserva a través del sistema. Su forma bidimensional, el <strong>étendue</strong> \(G = n^2 A\,\Omega\), significa que ninguna óptica pasiva puede hacer una imagen más brillante que su fuente (la radiancia se conserva). Por eso la exposición de una cámara depende solo del número f.</p>` },
// text
{ of: '10a89d99',
  de: '3 · Aberrationstheorie',
  fr: '3 · Théorie des aberrations',
  es: '3 · Teoría de las aberraciones' },
// text
{ of: 'c09368ca',
  de: r`<p>Ein perfektes System verwandelt die Kugelwelle eines Objektpunkts in eine Kugelwelle, die auf sein Gaußsches Bild zuläuft. Die <strong>Wellenaberration</strong> \(W\) ist der optische Wegunterschied zwischen der wirklichen Wellenfront und dieser Referenzkugel, gemessen in der Austrittspupille. In einem rotationssymmetrischen System kann \(W\) nur von den Invarianten \(H^2,\ \rho^2,\ H\rho\cos\phi\) abhängen; dabei ist \(H\) die normierte Feldhöhe, und \((\rho,\phi)\) sind Polarkoordinaten in der Pupille:</p>
\[W(H,\rho,\phi) = \sum_{k,l,m} W_{klm}\,H^k\rho^l\cos^m\phi.\]
<p>Die fünf Terme vierter Ordnung sind die <strong>Seidelschen Aberrationen</strong>:</p>
<table>
<tr><th>Term</th><th>Name</th><th>Merkmal im Bild</th></tr>
<tr><td>\(W_{040}\rho^4\)</td><td>Sphärische Aberration</td><td>Lichthof, Fokus hängt von der Zone ab</td></tr>
<tr><td>\(W_{131}H\rho^3\cos\phi\)</td><td>Koma</td><td>Kometenschweif, Fächer von 60°</td></tr>
<tr><td>\(W_{222}H^2\rho^2\cos^2\phi\)</td><td>Astigmatismus</td><td>sagittaler ≠ tangentialer Fokus</td></tr>
<tr><td>\(W_{220}H^2\rho^2\)</td><td>Bildfeldwölbung</td><td>Petzval-Fläche</td></tr>
<tr><td>\(W_{311}H^3\rho\cos\phi\)</td><td>Verzeichnung</td><td>tonnen- / kissenförmig</td></tr>
</table>`,
  fr: r`<p>Un système parfait transforme l’onde sphérique issue d’un point objet en une onde sphérique qui converge vers son image de Gauss. L’<strong>aberration d’onde</strong> \(W\) est la différence de chemin optique entre le front d’onde réel et cette sphère de référence, mesurée dans la pupille de sortie. Pour un système à symétrie de révolution, \(W\) ne peut dépendre que des invariants \(H^2,\ \rho^2,\ H\rho\cos\phi\), où \(H\) est la hauteur de champ normalisée et \((\rho,\phi)\) les coordonnées polaires dans la pupille :</p>
\[W(H,\rho,\phi) = \sum_{k,l,m} W_{klm}\,H^k\rho^l\cos^m\phi.\]
<p>Les cinq termes du quatrième ordre sont les <strong>aberrations de Seidel</strong> :</p>
<table>
<tr><th>Terme</th><th>Nom</th><th>Signature dans l’image</th></tr>
<tr><td>\(W_{040}\rho^4\)</td><td>Aberration sphérique</td><td>halo, foyer variable selon la zone</td></tr>
<tr><td>\(W_{131}H\rho^3\cos\phi\)</td><td>Coma</td><td>queue de comète, éventail de 60°</td></tr>
<tr><td>\(W_{222}H^2\rho^2\cos^2\phi\)</td><td>Astigmatisme</td><td>foyer sagittal ≠ tangentiel</td></tr>
<tr><td>\(W_{220}H^2\rho^2\)</td><td>Courbure de champ</td><td>surface de Petzval</td></tr>
<tr><td>\(W_{311}H^3\rho\cos\phi\)</td><td>Distorsion</td><td>barillet / coussinet</td></tr>
</table>`,
  es: r`<p>Un sistema perfecto convierte la onda esférica de un punto objeto en una onda esférica que converge en su imagen gaussiana. La <strong>aberración de onda</strong> \(W\) es la diferencia de camino óptico entre el frente de onda real y esa esfera de referencia, medida en la pupila de salida. En un sistema con simetría de rotación, \(W\) solo puede depender de los invariantes \(H^2,\ \rho^2,\ H\rho\cos\phi\), donde \(H\) es la altura de campo normalizada y \((\rho,\phi)\) son las coordenadas polares en la pupila:</p>
\[W(H,\rho,\phi) = \sum_{k,l,m} W_{klm}\,H^k\rho^l\cos^m\phi.\]
<p>Los cinco términos de cuarto orden son las <strong>aberraciones de Seidel</strong>:</p>
<table>
<tr><th>Término</th><th>Nombre</th><th>Rasgo en la imagen</th></tr>
<tr><td>\(W_{040}\rho^4\)</td><td>Aberración esférica</td><td>halo, el foco cambia con la zona</td></tr>
<tr><td>\(W_{131}H\rho^3\cos\phi\)</td><td>Coma</td><td>cola de cometa, abanico de 60°</td></tr>
<tr><td>\(W_{222}H^2\rho^2\cos^2\phi\)</td><td>Astigmatismo</td><td>foco sagital ≠ tangencial</td></tr>
<tr><td>\(W_{220}H^2\rho^2\)</td><td>Curvatura de campo</td><td>superficie de Petzval</td></tr>
<tr><td>\(W_{311}H^3\rho\cos\phi\)</td><td>Distorsión</td><td>barril / cojín</td></tr>
</table>` },
// text
{ of: '8f5657cc',
  de: r`<p>Der transversale Strahlfehler in der Bildebene ist der Gradient von \(W\) (Nijboer):</p>
\[\varepsilon_x = -\frac{R}{n'}\frac{\partial W}{\partial x_p},\qquad \varepsilon_y = -\frac{R}{n'}\frac{\partial W}{\partial y_p},\]
<p>wobei \(R\) der Radius der Referenzkugel ist. Punktdiagramme und Strahlenfächer sind also Karten von \(\nabla W\), während die PSF über die Beugung von \(W\) selbst abhängt.</p>
<p>Für kreisförmige Pupillen bilden die <strong>Zernike-Polynome</strong> \(Z_j(\rho,\phi)\) die orthonormale Basis. Wegen der Orthogonalität ist der RMS-Wellenfrontfehler einfach \(\sigma_W^2 = \sum_{j\ge2} a_j^2\), und die <strong>Maréchal-Näherung</strong> verknüpft ihn mit der Bildqualität:</p>
\[S \approx e^{-(2\pi\sigma_W/\lambda)^2},\qquad S \ge 0{,}8 \iff \sigma_W \lesssim \lambda/14.\]
<p>Die Petzval-Summe \(\sum\phi_k/(n_kn'_k)\) legt die Krümmung der Bildfläche fest, unabhängig von der Durchbiegung der Linsen. Deshalb müssen Objektive mit ebenem Bildfeld ihre positive und negative Brechkraft auf Gläser mit verschiedener Brechzahl verteilen.</p>`,
  fr: r`<p>L’erreur transversale des rayons dans le plan image est le gradient de \(W\) (Nijboer) :</p>
\[\varepsilon_x = -\frac{R}{n'}\frac{\partial W}{\partial x_p},\qquad \varepsilon_y = -\frac{R}{n'}\frac{\partial W}{\partial y_p},\]
<p>où \(R\) est le rayon de la sphère de référence. Les diagrammes de spots et les éventails de rayons sont donc des cartes de \(\nabla W\), tandis que la FEP dépend de \(W\) lui-même par la diffraction.</p>
<p>Pour les pupilles circulaires, les <strong>polynômes de Zernike</strong> \(Z_j(\rho,\phi)\) forment la base orthonormée. Grâce à l’orthogonalité, l’erreur RMS de front d’onde est simplement \(\sigma_W^2 = \sum_{j\ge2} a_j^2\), et l’<strong>approximation de Maréchal</strong> la relie à la qualité d’image :</p>
\[S \approx e^{-(2\pi\sigma_W/\lambda)^2},\qquad S \ge 0{,}8 \iff \sigma_W \lesssim \lambda/14.\]
<p>La somme de Petzval \(\sum\phi_k/(n_kn'_k)\) fixe la courbure de la surface image, indépendamment de la cambrure des lentilles. C’est pourquoi les objectifs à champ plan doivent répartir leurs puissances positives et négatives entre des verres d’indices différents.</p>`,
  es: r`<p>El error transversal de los rayos en el plano imagen es el gradiente de \(W\) (Nijboer):</p>
\[\varepsilon_x = -\frac{R}{n'}\frac{\partial W}{\partial x_p},\qquad \varepsilon_y = -\frac{R}{n'}\frac{\partial W}{\partial y_p},\]
<p>donde \(R\) es el radio de la esfera de referencia. Los diagramas de puntos y los abanicos de rayos son, por tanto, mapas de \(\nabla W\), mientras que la PSF depende del propio \(W\) a través de la difracción.</p>
<p>Para pupilas circulares, los <strong>polinomios de Zernike</strong> \(Z_j(\rho,\phi)\) son la base ortonormal. Gracias a la ortogonalidad, el error RMS del frente de onda es sencillamente \(\sigma_W^2 = \sum_{j\ge2} a_j^2\), y la <strong>aproximación de Maréchal</strong> lo relaciona con la calidad de imagen:</p>
\[S \approx e^{-(2\pi\sigma_W/\lambda)^2},\qquad S \ge 0{,}8 \iff \sigma_W \lesssim \lambda/14.\]
<p>La suma de Petzval \(\sum\phi_k/(n_kn'_k)\) fija la curvatura de la superficie imagen, con independencia de la flexión de las lentes. Por eso los objetivos de campo plano deben repartir su potencia positiva y negativa entre vidrios de distinto índice.</p>` },
// text
{ of: '26525bb4',
  de: '4 · Skalare Beugung und Fourier-Optik',
  fr: '4 · Diffraction scalaire et optique de Fourier',
  es: '4 · Difracción escalar y óptica de Fourier' },
// text
{ of: '78a4655a',
  de: r`<p>Die Rayleigh-Sommerfeld-Lösung der Helmholtz-Gleichung für ein Feld \(U_0\) in einer Öffnung lautet</p>
\[U(\mathbf r) = \frac{1}{i\lambda}\iint U_0(\boldsymbol\xi)\,\frac{e^{ikr_{01}}}{r_{01}}\cos\chi\;d^2\xi.\]
<p>Entwickelt man \(r_{01}\) nach der <strong>Fresnel-Zahl</strong> \(N_F = a^2/(\lambda z)\), so ergeben sich zwei Bereiche. Die Fresnel-Beugung (\(N_F\gtrsim1\)) hat einen Kern mit quadratischer Phase. Die Fraunhofer-Beugung (\(N_F\ll1\)) ist eine reine Fourier-Transformation. Eine Linse der Brennweite \(f\) prägt die Phase \(e^{-ik r^2/2f}\) auf, die den quadratischen Term exakt aufhebt. Deshalb ist <em>die Brennebene jeder Linse die Fourier-Ebene ihrer Pupille</em>:</p>
\[U(u,v)\propto \mathcal F\!\left\{P(x,y)\,e^{i\frac{2\pi}{\lambda}W(x,y)}\right\}\!\Big|_{f_x = u/\lambda f,\ f_y = v/\lambda f}.\]
<p>Bei inkohärentem Licht ist das Bild die Faltung des Objekts mit der <strong>Intensitäts-PSF</strong> \(|U|^2\). Deren Fourier-Transformierte, die <strong>OTF</strong>, ist die normierte Autokorrelation der Pupillenfunktion:</p>
\[\mathrm{OTF}(\boldsymbol\nu) = \frac{\iint P(\mathbf x + \tfrac{\lambda f}{2}\boldsymbol\nu)\,P^*(\mathbf x - \tfrac{\lambda f}{2}\boldsymbol\nu)\,d^2x}{\iint|P|^2\,d^2x},\qquad \mathrm{MTF} = |\mathrm{OTF}|.\]
<p>Jenseits von \(\nu_c = D/(\lambda f) = 1/(\lambda N)\) ist die Autokorrelation null. Kein Objektiv, so perfekt es auch sei, überträgt feinere Details als diese Grenzfrequenz.</p>`,
  fr: r`<p>La solution de Rayleigh-Sommerfeld de l’équation de Helmholtz, pour un champ \(U_0\) dans une ouverture, est</p>
\[U(\mathbf r) = \frac{1}{i\lambda}\iint U_0(\boldsymbol\xi)\,\frac{e^{ikr_{01}}}{r_{01}}\cos\chi\;d^2\xi.\]
<p>Le développement de \(r_{01}\) suivant le <strong>nombre de Fresnel</strong> \(N_F = a^2/(\lambda z)\) donne deux régimes. La diffraction de Fresnel (\(N_F\gtrsim1\)) a un noyau à phase quadratique. La diffraction de Fraunhofer (\(N_F\ll1\)) est une pure transformée de Fourier. Une lentille de focale \(f\) applique la phase \(e^{-ik r^2/2f}\), qui annule exactement le terme quadratique. <em>Le plan focal de toute lentille est donc le plan de Fourier de sa pupille</em> :</p>
\[U(u,v)\propto \mathcal F\!\left\{P(x,y)\,e^{i\frac{2\pi}{\lambda}W(x,y)}\right\}\!\Big|_{f_x = u/\lambda f,\ f_y = v/\lambda f}.\]
<p>En lumière incohérente, l’image est la convolution de l’objet par la <strong>FEP en intensité</strong> \(|U|^2\). Sa transformée de Fourier, la <strong>FTO</strong>, est l’autocorrélation normalisée de la fonction pupillaire :</p>
\[\mathrm{OTF}(\boldsymbol\nu) = \frac{\iint P(\mathbf x + \tfrac{\lambda f}{2}\boldsymbol\nu)\,P^*(\mathbf x - \tfrac{\lambda f}{2}\boldsymbol\nu)\,d^2x}{\iint|P|^2\,d^2x},\qquad \mathrm{MTF} = |\mathrm{OTF}|.\]
<p>L’autocorrélation est nulle au-delà de \(\nu_c = D/(\lambda f) = 1/(\lambda N)\). Aucun objectif, si parfait soit-il, ne transmet de détails plus fins que cette fréquence de coupure.</p>`,
  es: r`<p>La solución de Rayleigh-Sommerfeld de la ecuación de Helmholtz para un campo \(U_0\) en una abertura es</p>
\[U(\mathbf r) = \frac{1}{i\lambda}\iint U_0(\boldsymbol\xi)\,\frac{e^{ikr_{01}}}{r_{01}}\cos\chi\;d^2\xi.\]
<p>Al desarrollar \(r_{01}\) según el <strong>número de Fresnel</strong> \(N_F = a^2/(\lambda z)\) aparecen dos regímenes. La difracción de Fresnel (\(N_F\gtrsim1\)) tiene un núcleo de fase cuadrática. La difracción de Fraunhofer (\(N_F\ll1\)) es una transformada de Fourier pura. Una lente de distancia focal \(f\) aplica la fase \(e^{-ik r^2/2f}\), que cancela exactamente el término cuadrático, de modo que <em>el plano focal de cualquier lente es el plano de Fourier de su pupila</em>:</p>
\[U(u,v)\propto \mathcal F\!\left\{P(x,y)\,e^{i\frac{2\pi}{\lambda}W(x,y)}\right\}\!\Big|_{f_x = u/\lambda f,\ f_y = v/\lambda f}.\]
<p>Con luz incoherente, la imagen es la convolución del objeto con la <strong>PSF de intensidad</strong> \(|U|^2\). Su transformada de Fourier, la <strong>OTF</strong>, es la autocorrelación normalizada de la función pupila:</p>
\[\mathrm{OTF}(\boldsymbol\nu) = \frac{\iint P(\mathbf x + \tfrac{\lambda f}{2}\boldsymbol\nu)\,P^*(\mathbf x - \tfrac{\lambda f}{2}\boldsymbol\nu)\,d^2x}{\iint|P|^2\,d^2x},\qquad \mathrm{MTF} = |\mathrm{OTF}|.\]
<p>La autocorrelación es cero más allá de \(\nu_c = D/(\lambda f) = 1/(\lambda N)\). Ningún objetivo, por perfecto que sea, transmite detalles más finos que esta frecuencia de corte.</p>` },
// text
{ of: 'c17849eb',
  de: r`<h4>Wie die Simulationen das auswerten</h4>
<p>Die Pupille \(P\) wird auf einem \(N\times N\)-Gitter mit kantengeglättetem (überabgetastetem) Rand gerastert, mit \(e^{i2\pi W/\lambda}\) multipliziert, um den Faktor \(Q\) mit Nullen aufgefüllt und mit einer Radix-2-FFT transformiert. Der Abstand der PSF-Stützstellen ist \(\Delta u = \lambda N_\# / Q\); mit \(Q\ge2\) ist das Nyquist-Kriterium also erfüllt. Für polychromatische PSFs wird das je Wellenlänge wiederholt, jede PSF mit \(\lambda/\lambda_\text{ref}\) skaliert, mit den Normspektralwertfunktionen CIE 1931 gewichtet und in sRGB umgerechnet.</p>
<h4>Kohärenz</h4>
<p>Natürliche Szenen sind räumlich inkohärent, also addieren sich Intensitäten. Laserbeleuchtung und Sternlicht über einer kleinen Öffnung sind kohärent, also addieren sich Amplituden. Nach dem Van-Cittert-Zernike-Theorem hat eine Quelle der Winkelgröße \(\theta_s\) die Kohärenzfläche \(A_c\approx\lambda^2/\Omega_s\). Deshalb funkeln Sterne, Planeten aber nicht, und deshalb erscheinen Speckles in kurz belichteten Teleskopaufnahmen (siehe <a href="#/seeing">Seeing</a>).</p>
<h4>Quantengrenze</h4>
<p>Detektion heißt Photonen zählen. Die Zahl der Photoelektronen in einem Pixel ist Poisson-verteilt, \(\mathrm{Var}(N) = \langle N\rangle\); selbst ein perfekter Sensor hat also nur \(\mathrm{SNR} = \sqrt{\langle N\rangle}\). Sensorgröße, Blende und Belichtungszeit beeinflussen das Rauschen nur dadurch, wie viele Photonen sie sammeln (siehe <a href="#/noise">Rauschen</a>).</p>`,
  fr: r`<h4>Comment les simulations évaluent cela</h4>
<p>La pupille \(P\) est échantillonnée sur une grille \(N\times N\), avec un bord anticrénelé (suréchantillonné), multipliée par \(e^{i2\pi W/\lambda}\), complétée par des zéros d’un facteur \(Q\) et transformée par une FFT de base 2. Le pas d’échantillonnage de la FEP est \(\Delta u = \lambda N_\# / Q\) ; avec \(Q\ge2\), on respecte donc le critère de Nyquist. Pour les FEP polychromatiques, on répète l’opération à chaque longueur d’onde, on met chaque FEP à l’échelle \(\lambda/\lambda_\text{ref}\), on pondère par les fonctions colorimétriques CIE 1931 et on convertit en sRGB.</p>
<h4>Cohérence</h4>
<p>Les scènes naturelles sont spatialement incohérentes : les intensités s’ajoutent. L’éclairage laser et la lumière d’une étoile sur une petite ouverture sont cohérents : les amplitudes s’ajoutent. Le théorème de Van Cittert-Zernike donne l’aire de cohérence d’une source de taille angulaire \(\theta_s\) : \(A_c\approx\lambda^2/\Omega_s\). C’est pourquoi les étoiles scintillent et non les planètes, et pourquoi des speckles apparaissent dans les poses courtes au télescope (voir <a href="#/seeing">Seeing</a>).</p>
<h4>Limite quantique</h4>
<p>Détecter, c’est compter des photons. Le nombre de photoélectrons dans un pixel suit une loi de Poisson, \(\mathrm{Var}(N) = \langle N\rangle\) ; même un capteur parfait a donc \(\mathrm{SNR} = \sqrt{\langle N\rangle}\). La taille du capteur, l’ouverture et le temps de pose n’agissent sur le bruit que par le nombre de photons qu’ils recueillent (voir <a href="#/noise">Bruit</a>).</p>`,
  es: r`<h4>Cómo lo evalúan las simulaciones</h4>
<p>La pupila \(P\) se muestrea en una rejilla de \(N\times N\) con borde suavizado (sobremuestreado), se multiplica por \(e^{i2\pi W/\lambda}\), se rellena con ceros por un factor \(Q\) y se transforma con una FFT de base 2. El paso de muestreo de la PSF es \(\Delta u = \lambda N_\# / Q\), así que con \(Q\ge2\) se cumple el criterio de Nyquist. Para las PSF policromáticas se repite el proceso en cada longitud de onda, se reescala cada una por \(\lambda/\lambda_\text{ref}\), se pondera con las funciones de igualación de color CIE 1931 y se convierte a sRGB.</p>
<h4>Coherencia</h4>
<p>Las escenas naturales son espacialmente incoherentes, así que se suman las intensidades. La iluminación láser y la luz de una estrella sobre una abertura pequeña son coherentes, así que se suman las amplitudes. El teorema de Van Cittert-Zernike da el área de coherencia de una fuente de tamaño angular \(\theta_s\): \(A_c\approx\lambda^2/\Omega_s\). Por eso titilan las estrellas y no los planetas, y por eso aparecen speckles en las exposiciones cortas de los telescopios (véase <a href="#/seeing">Seeing</a>).</p>
<h4>Límite cuántico</h4>
<p>Detectar es contar fotones. El número de fotoelectrones en un píxel sigue una distribución de Poisson, \(\mathrm{Var}(N) = \langle N\rangle\), de modo que incluso un sensor perfecto tiene \(\mathrm{SNR} = \sqrt{\langle N\rangle}\). El tamaño del sensor, la apertura y el tiempo de exposición solo influyen en el ruido a través de cuántos fotones recogen (véase <a href="#/noise">Ruido</a>).</p>` },
// text
{ of: '6dfb0686',
  de: '5 · Radiometrie der Bildentstehung',
  fr: '5 · Radiométrie de la formation des images',
  es: '5 · Radiometría de la formación de imágenes' },
// text
{ of: 'e60b4883',
  de: r`<p>Die Strahldichte \(L\) bleibt in verlustfreien Medien entlang der Strahlen erhalten (\(L/n^2\) ist invariant). Zusammen mit dem Raumwinkel, unter dem die Austrittspupille erscheint, ergibt sich die <strong>Kameragleichung</strong> für die Bestrahlungsstärke in der Bildebene beim Feldwinkel \(\theta\):</p>
\[E = \frac{\pi\,T\,L}{4N^2(1+|m|/m_p)^2}\cos^4\theta\cdot V(\theta),\]
<p>Darin ist \(T\) die Transmission, \(m\) der Abbildungsmaßstab, \(m_p\) der Pupillenmaßstab und \(V\) der Vignettierungsfaktor. Die Abhängigkeit von \(N^2\) legt die Blendenreihe fest (jede Stufe ist ein Faktor \(\sqrt2\)). Der \(\cos^4\)-Term ist die natürliche Vignettierung. Der Term \((1+m)^2\) ist der Verlängerungsfaktor der Makrofotografie. Die Belichtung ist \(H = E\,t\), der Lichtwert \(\mathrm{EV} = \log_2(N^2/t)\).</p>`,
  fr: r`<p>La luminance énergétique \(L\) se conserve le long des rayons dans les milieux sans pertes (\(L/n^2\) est invariant). En combinant ce fait avec l’angle solide sous lequel est vue la pupille de sortie, on obtient l’<strong>équation de l’appareil photo</strong>, qui donne l’éclairement énergétique du plan image à l’angle de champ \(\theta\) :</p>
\[E = \frac{\pi\,T\,L}{4N^2(1+|m|/m_p)^2}\cos^4\theta\cdot V(\theta),\]
<p>où \(T\) est la transmission, \(m\) le grandissement, \(m_p\) le grandissement pupillaire et \(V\) le facteur de vignettage. La dépendance en \(N^2\) définit l’échelle des ouvertures (chaque cran est un facteur \(\sqrt2\)). Le terme en \(\cos^4\) est le vignettage naturel. Le terme \((1+m)^2\) est le facteur de tirage de la macrophotographie. L’exposition vaut \(H = E\,t\), et l’indice de lumination \(\mathrm{EV} = \log_2(N^2/t)\).</p>`,
  es: r`<p>La radiancia \(L\) se conserva a lo largo de los rayos en medios sin pérdidas (\(L/n^2\) es invariante). Al combinar esto con el ángulo sólido que subtiende la pupila de salida se obtiene la <strong>ecuación de la cámara</strong>, que da la irradiancia en el plano imagen para el ángulo de campo \(\theta\):</p>
\[E = \frac{\pi\,T\,L}{4N^2(1+|m|/m_p)^2}\cos^4\theta\cdot V(\theta),\]
<p>donde \(T\) es la transmisión, \(m\) el aumento, \(m_p\) el aumento pupilar y \(V\) el factor de viñeteo. La dependencia con \(N^2\) define la escala de números f (cada paso es un factor \(\sqrt2\)). El término \(\cos^4\) es el viñeteo natural. El término \((1+m)^2\) es el factor de fuelle de la macrofotografía. La exposición es \(H = E\,t\), y el valor de exposición, \(\mathrm{EV} = \log_2(N^2/t)\).</p>` },
];
