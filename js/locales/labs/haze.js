// Haze & aerial perspective: the explanation in German, French and Spanish (js/lib/explain.js).
const r = String.raw;
export default [
// idea
{ of: 'f3b2f37d',
  de: r`<p>Ferne Berge sehen blasser und blauer aus als nahe, Schicht um Schicht, bis die fernsten mit dem Himmel verschmelzen. Maler nennen das <em>Luftperspektive</em>. Die Luft zwischen dir und dem Berg bewirkt zweierlei: Sie streut einen Teil des Lichts weg, das vom Berg kommt, und sie streut Sonnenlicht zu dir hin. So legt sich ein heller Schleier über das Bild, das <em>Luftlicht</em>. Je weiter weg, desto mehr Schleier und desto weniger Berg.</p>
<p>Die Moleküle der Luft streuen blaues Licht viel stärker als rotes, das färbt den Schleier blau. Staub und Tröpfchen (Dunst) streuen alle Farben und machen ihn weiß. Durch Dunst hindurch kann eine Kamera, die infrarotes Licht sieht, viel weiter sehen.</p>`,
  fr: r`<p>Les montagnes lointaines paraissent plus pâles et plus bleues que les proches, plan après plan, jusqu’à ce que les plus éloignées se fondent dans le ciel. Les peintres parlent de <em>perspective atmosphérique</em>. L’air entre vous et la montagne fait deux choses : il disperse une partie de la lumière venue de la montagne, et il diffuse vers vous la lumière du Soleil, ce qui ajoute un voile lumineux, la <em>lumière de l’air</em>. Plus c’est loin, plus il y a de voile et moins il y a de montagne.</p>
<p>Les molécules de l’air diffusent beaucoup plus la lumière bleue que la rouge, ce qui teinte le voile en bleu ; les poussières et les gouttelettes (la brume) diffusent toutes les couleurs et le rendent blanc. À travers la brume, une caméra sensible à l’infrarouge voit beaucoup plus loin.</p>`,
  es: r`<p>Las montañas lejanas se ven más pálidas y azuladas que las cercanas, capa tras capa, hasta que las más distantes se funden con el cielo. Los pintores lo llaman <em>perspectiva aérea</em>. El aire que hay entre tú y la montaña hace dos cosas: desvía parte de la luz que viene de la montaña y dispersa luz del Sol hacia ti, lo que añade un velo luminoso, la <em>luz del aire</em>. Cuanto más lejos, más velo y menos montaña.</p>
<p>Las moléculas del aire dispersan mucho más la luz azul que la roja, y eso tiñe el velo de azul; el polvo y las gotitas (la calima) dispersan todos los colores y lo vuelven blanco. A través de la calima, una cámara que ve la luz infrarroja alcanza mucho más lejos.</p>` },
// try 1
{ of: 'd8c1246f',
  de: r`Verringere die <strong>Sichtweite</strong> von 100 km auf 10 km: Welcher Bergrücken verschwindet zuerst, und welche Farbe hat der Schleier?`,
  fr: r`Réduisez la <strong>Portée visuelle</strong> de 100 km à 10 km : quelle crête disparaît la première, et de quelle couleur est le voile ?`,
  es: r`Baja el <strong>Alcance visual</strong> de 100 km a 10 km: ¿qué cresta desaparece primero y de qué color es el velo?` },
// try 2
{ of: '353990c7',
  de: r`Drehe die <strong>Sonne</strong> von hinter dir bis fast vor dich: Sag voraus, ob der Dunst heller oder dunkler wird.`,
  fr: r`Faites passer le <strong>Soleil</strong> de derrière vous à presque en face : prédisez si la brume deviendra plus claire ou plus sombre.`,
  es: r`Lleva el <strong>Sol</strong> desde detrás de ti hasta casi delante: predice si la calima se verá más clara o más oscura.` },
// try 3
{ of: '9f55b3fd',
  de: r`Schalte auf die <strong>Infrarotkamera</strong> um und probiere dann den <strong>Polarisationsfilter</strong>: Was durchdringt den Dunst besser?`,
  fr: r`Passez à la <strong>Caméra infrarouge</strong>, puis essayez le <strong>Filtre polarisant</strong> : lequel des deux perce mieux la brume ?`,
  es: r`Cambia a la <strong>Cámara infrarroja</strong> y luego prueba el <strong>Filtro polarizador</strong>: ¿cuál atraviesa mejor la calima?` },
// rule
{ of: '4c4e167f',
  de: r`\[C(z) = C_0\,e^{-\beta z},\qquad V = \frac{\ln 50}{\beta} \approx \frac{3{,}912}{\beta}\]
<p>Der Kontrast eines dunklen Objekts gegen den Himmel am Horizont fällt je Strecke 1/β um den Faktor e. Das Auge braucht etwa 2 %, das legt die Sichtweite fest. In vollkommen reiner Luft (β = 0,0115 km⁻¹ bei 550 nm) könnte man etwa 340 km weit sehen. Ein dunstiger Sommertag mit V = 20 km hat β = 0,2 km⁻¹; ein Bergrücken in 10 km Entfernung behält also nur 14 % seines Kontrasts.</p>`,
  fr: r`\[C(z) = C_0\,e^{-\beta z},\qquad V = \frac{\ln 50}{\beta} \approx \frac{3{,}912}{\beta}\]
<p>Le contraste d’un objet sombre sur le ciel de l’horizon est divisé par e tous les 1/β ; l’œil a besoin d’environ 2 %, ce qui définit la portée visuelle. Un air parfaitement pur (β = 0,0115 km⁻¹ à 550 nm) permettrait de voir à environ 340 km ; un jour d’été brumeux avec V = 20 km a β = 0,2 km⁻¹, si bien qu’une crête à 10 km ne garde que 14 % de son contraste.</p>`,
  es: r`\[C(z) = C_0\,e^{-\beta z},\qquad V = \frac{\ln 50}{\beta} \approx \frac{3{,}912}{\beta}\]
<p>El contraste de un objeto oscuro contra el cielo del horizonte se divide por e cada 1/β; el ojo necesita alrededor de un 2 %, y eso define el alcance visual. El aire perfectamente limpio (β = 0,0115 km⁻¹ a 550 nm) dejaría ver a unos 340 km; un día de verano con calima y V = 20 km tiene β = 0,2 km⁻¹, así que una cresta a 10 km conserva solo el 14 % de su contraste.</p>` },
// rule, limits
{ of: '25db8322',
  de: 'Homogene Luft entlang eines waagerechten Wegs, Einfachstreuung, Sonnenlicht ohne Abschwächung auf dem Weg zur streuenden Luft, Luftlicht gesättigt wie am Horizont; Aerosol mit fester Albedo 0,9 und Henyey-Greenstein-Phasenfunktion (g = 0,7), unpolarisiert; Rayleigh-Luftlicht bei 90° vollständig polarisiert. Der Himmel über dem Horizont und die Beleuchtung der Bergrücken dienen der Veranschaulichung und sind nicht berechnet.',
  fr: 'Air uniforme le long d’un trajet horizontal, diffusion simple, lumière du Soleil non atténuée jusqu’à l’air diffusant, lumière de l’air saturée comme à l’horizon ; aérosol d’albédo fixe 0,9 et de fonction de phase de Henyey-Greenstein (g = 0,7), non polarisé ; lumière de l’air de Rayleigh totalement polarisée à 90°. Le ciel au-dessus de l’horizon et l’éclairage des crêtes sont illustratifs, non calculés.',
  es: 'Aire uniforme en horizontal, dispersión simple, luz del Sol sin atenuar hasta llegar al aire que la dispersa, luz del aire saturada como en el horizonte; aerosol con albedo fijo de 0,9 y función de fase de Henyey-Greenstein (g = 0,7), sin polarizar; luz del aire de Rayleigh totalmente polarizada a 90°. El cielo sobre el horizonte y la iluminación de las crestas son ilustrativos, no calculados.' },
// theory, title
{ of: '96921962',
  de: 'Das Licht zwischen dir und der Aussicht',
  fr: 'La lumière entre vous et le paysage',
  es: 'La luz entre tú y el paisaje' },
// theory
{ of: 'bf70006b',
  de: r`<div class="theory-cols"><div>
<h3>Das Gesetz von Koschmieder</h3>
<p>Entlang eines waagerechten Wegs wird das Licht eines Objekts der Strahldichte \(L_0\) wie \(e^{-\beta z}\) abgeschwächt, während jede Luftschicht Sonnenlicht in die Blickrichtung streut. Über den Weg summiert wächst dieses Luftlicht wie \(1-e^{-\beta z}\) bis zur Strahldichte \(L_\text{air}\) des Horizonthimmels an. Es gilt also \(L(z) = L_0 e^{-\beta z} + L_\text{air}(1-e^{-\beta z})\), und der Kontrast \(C = (L-L_\text{air})/L_\text{air}\) fällt wie \(C_0 e^{-\beta z}\) ab (Koschmieder 1924). Mit einer Schwelle von 2 % für ein schwarzes Objekt beträgt die meteorologische Sichtweite \(V = \ln 50/\beta\).</p>
<h3>Moleküle und Dunst</h3>
<p>Luftmoleküle streuen wie kleine Dipole: \(\sigma = \frac{24\pi^3}{\lambda^4 N^2}\big(\frac{n^2-1}{n^2+2}\big)^2 F_K\), mit dem King-Faktor \(F_K\) für ihre Anisotropie, etwa \(5{,}2\times10^{-31}\ \text{m}^2\) bei 532 nm (Bucholtz 1995). Diese Streuung, die Blau stark bevorzugt, färbt das Luftlicht blau. Sie ist polarisiert, im Idealfall vollständig bei 90° zur Sonne. Dunstteilchen, deren Größe mit der Wellenlänge vergleichbar ist, streuen gleichmäßiger über die Farben (Ångströms \(\lambda^{-\alpha}\), α ≈ 1,3 für kontinentalen Dunst, nahe 0 für Nebel), überwiegend nach vorn und kaum polarisiert.</p>
</div><div>
<h3>Was Fotografen tun können</h3>
<p>Ein Polarisationsfilter dunkelt den molekularen Anteil des Luftlichts ab, am stärksten bei 90° zur Sonne, und verbessert so den Kontrast der Ferne ein wenig; gegen Dunst kann er wenig ausrichten. Viel mehr bringen Infrarotkameras: Bei 850 nm ist die Rayleigh-Streuung 5,8-mal schwächer als bei 550 nm, der Dunst ist ebenfalls etwas schwächer, und Pflanzen reflektieren stark (die „rote Kante“, <em>red edge</em>). Darum wirken Infrarotlandschaften klar und ihre Bäume weiß. Steht die Sonne vorn, macht die Vorwärtsstreuung am Dunst den Schleier weit heller: Dunst im Gegenlicht ist das, was Fotografen „Atmosphäre“ nennen.</p>
<h3>Maler</h3>
<p>Leonardo beschrieb in seinen Notizen zur Malerei, wie ferne Berge blauer und blasser werden. Der Effekt ist ein Tiefenhinweis, auf den sich das Sehsystem verlässt. Deshalb wirken Landschaften ohne ihn, auf dem Mond oder in sehr reiner Luft, kleiner und näher, als sie sind.</p>
</div></div>`,
  fr: r`<div class="theory-cols"><div>
<h3>La loi de Koschmieder</h3>
<p>Le long d’un trajet horizontal, la lumière d’un objet de luminance \(L_0\) est atténuée en \(e^{-\beta z}\), tandis que chaque tranche d’air diffuse de la lumière du Soleil dans la ligne de visée. Sommée sur le trajet, cette lumière de l’air croît en \(1-e^{-\beta z}\) vers le ciel de l’horizon \(L_\text{air}\). On a donc \(L(z) = L_0 e^{-\beta z} + L_\text{air}(1-e^{-\beta z})\), et le contraste \(C = (L-L_\text{air})/L_\text{air}\) décroît comme \(C_0 e^{-\beta z}\) (Koschmieder 1924). Avec un seuil de 2 % pour un objet noir, la portée visuelle météorologique est \(V = \ln 50/\beta\).</p>
<h3>Molécules et brume</h3>
<p>Les molécules de l’air diffusent comme de petits dipôles : \(\sigma = \frac{24\pi^3}{\lambda^4 N^2}\big(\frac{n^2-1}{n^2+2}\big)^2 F_K\), avec le facteur de King \(F_K\) pour leur anisotropie, soit environ \(5{,}2\times10^{-31}\ \text{m}^2\) à 532 nm (Bucholtz 1995). Cette diffusion, qui favorise fortement le bleu, teinte la lumière de l’air en bleu ; elle est polarisée, totalement à 90° du Soleil dans le cas idéal. Les particules de brume, de taille comparable à la longueur d’onde, diffusent les couleurs plus également (loi d’Ångström en \(\lambda^{-\alpha}\), α ≈ 1,3 pour une brume continentale, proche de 0 pour le brouillard), surtout vers l’avant, et presque sans polarisation.</p>
</div><div>
<h3>Ce que peuvent faire les photographes</h3>
<p>Un filtre polarisant assombrit la part moléculaire de la lumière de l’air, surtout à 90° du Soleil, et améliore ainsi un peu le contraste des lointains ; contre la brume, il ne peut pas grand-chose. Les caméras infrarouges gagnent bien davantage : à 850 nm, la diffusion de Rayleigh est 5,8 fois plus faible qu’à 550 nm, la brume est elle aussi un peu plus faible, et la végétation réfléchit fortement (le <em>red edge</em>, ou front rouge) ; c’est pourquoi les paysages infrarouges paraissent limpides et leurs arbres blancs. Avec le Soleil en face, la diffusion vers l’avant par la brume rend le voile bien plus lumineux : la brume à contre-jour est l’« atmosphère » des photographes.</p>
<h3>Les peintres</h3>
<p>Léonard de Vinci a décrit dans ses notes sur la peinture le bleuissement et la pâleur des montagnes lointaines ; l’effet est un indice de profondeur sur lequel s’appuie le système visuel. C’est pourquoi les paysages qui en sont privés, sur la Lune ou dans un air très pur, paraissent plus petits et plus proches qu’ils ne sont.</p>
</div></div>`,
  es: r`<div class="theory-cols"><div>
<h3>La ley de Koschmieder</h3>
<p>A lo largo de un trayecto horizontal, la luz de un objeto de radiancia \(L_0\) se atenúa como \(e^{-\beta z}\), mientras que cada capa de aire dispersa luz del Sol hacia la línea de visión. Sumada a lo largo del trayecto, esta luz del aire crece como \(1-e^{-\beta z}\) hacia el cielo del horizonte \(L_\text{air}\), de modo que \(L(z) = L_0 e^{-\beta z} + L_\text{air}(1-e^{-\beta z})\) y el contraste \(C = (L-L_\text{air})/L_\text{air}\) decae como \(C_0 e^{-\beta z}\) (Koschmieder 1924). Con un umbral del 2 % para un objeto negro, el alcance visual meteorológico es \(V = \ln 50/\beta\).</p>
<h3>Moléculas y calima</h3>
<p>Las moléculas del aire dispersan como pequeños dipolos: \(\sigma = \frac{24\pi^3}{\lambda^4 N^2}\big(\frac{n^2-1}{n^2+2}\big)^2 F_K\), con el factor de King \(F_K\) para su anisotropía, unos \(5{,}2\times10^{-31}\ \text{m}^2\) a 532 nm (Bucholtz 1995). Esta dispersión, que favorece mucho el azul, tiñe de azul la luz del aire y está polarizada, por completo a 90° del Sol en el caso ideal. Las partículas de la calima, de tamaño comparable a la longitud de onda, dispersan los colores de forma más pareja (la \(\lambda^{-\alpha}\) de Ångström, α ≈ 1,3 para la calima continental, cerca de 0 para la niebla), sobre todo hacia delante y sin mucha polarización.</p>
</div><div>
<h3>Qué pueden hacer los fotógrafos</h3>
<p>Un filtro polarizador oscurece la parte molecular de la luz del aire, sobre todo a 90° del Sol, y mejora así un poco el contraste de lo lejano; contra la calima puede hacer poco. Las cámaras infrarrojas ganan mucho más: a 850 nm la dispersión de Rayleigh es 5,8 veces más débil que a 550 nm, la calima también es algo más débil y la vegetación refleja mucho (el borde rojo, <em>red edge</em>); por eso los paisajes infrarrojos se ven limpios y sus árboles, blancos. Con el Sol de frente, la dispersión hacia delante de la calima hace el velo mucho más brillante: la calima a contraluz es la «atmósfera» de los fotógrafos.</p>
<h3>Los pintores</h3>
<p>Leonardo describió en sus notas sobre pintura cómo las montañas lejanas se vuelven azules y pálidas; el efecto es una señal de profundidad en la que se apoya el sistema visual, y por eso los paisajes que carecen de él, en la Luna o en un aire muy limpio, parecen más pequeños y cercanos de lo que son.</p>
</div></div>` },
];
