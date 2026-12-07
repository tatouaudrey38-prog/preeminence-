/* ===== INFORMATIONS DU CENTRE : laissez "" tant que ce n’est pas confirmé ===== */
var CONFIG={tel:"+242 06 901 5775",whatsapp:"+242 06 901 5775",adresse:"Mbota Carlos",quartier:"Pointe-Noire",email:"tatouaudrey38@gmail.com",responsable:"MOUAYA Clesh Chakhyna",horaires:"10h à 18h",tarifs:"Inscription : 2 500 francs CFA. Mensualité : 5 000 francs CFA.",inscription:"",audio:"",pochette:"",majCalendrier:"7 décembre 2026",credits:[["Mathématiques","Achille Yanga"],["SVT","Josué Moudiongui (collection « La main sainte »)"],["Physique-Chimie","Yann Norfé Bemba et Le-Sage Kif (BAC Plus 2017)"],["Histoire-Géographie","Fascicule de sujets traités : MR NICO"]]};

var NIVEAUX=["Terminale D"];
var MATIERES=["Mathématiques","Physique-Chimie","SVT","Français","Histoire-Géographie","Philosophie"];

/* ===== COURS : clé = "Niveau|Matière". Contenus modèles, à vérifier par un enseignant ===== */
var COURS={"Terminale D|Mathématiques":[
{titre:"1. Fonctions numériques : définition et limites",auteur:"Achille Yanga",
 objectifs:["Déterminer l’ensemble de définition d’une fonction","Calculer des limites et lever les formes indéterminées","Utiliser le théorème des gendarmes"],
 resume:"Une fonction numérique associe un réel à un réel. Pour calculer une limite, on remplace d’abord ; si on obtient une forme indéterminée, on factorise ou on utilise l’expression conjuguée.",
 defs:["Fonction numérique : fonction de ℝ (ou d’une partie de ℝ) dans ℝ.","Ensemble de définition Df : ensemble des réels x pour lesquels f(x) existe.","Formes indéterminées : +∞ − ∞ ; 0 × ∞ ; ∞/∞ ; 0/0."],
 formules:["p(x)/q(x) existe si q(x) ≠ 0","√p(x) existe si p(x) ≥ 0","√(p(x)/q(x)) existe si p(x)/q(x) ≥ 0 et q(x) ≠ 0","Un polynôme est défini sur ℝ","Limite d’un polynôme en ±∞ : celle de son monôme de plus haut degré","Limite d’une fraction rationnelle en ±∞ : quotient des monômes de plus haut degré","lim(x→0) sin x / x = 1 ; lim(x→0) sin(ax) / x = a","lim(x→0) (1 − cos x) / x² = 1/2","Gendarmes : si g ≤ f ≤ h et lim g = lim h = l, alors lim f = l","Composée : si lim(x→a) g(x) = b et lim(x→b) f(x) = c, alors lim(x→a) f(g(x)) = c"],
 exemple:["Domaine de f(x) = √(x + 3) / (x − 1).","Racine : x + 3 ≥ 0, donc x ≥ −3. Quotient : x − 1 ≠ 0, donc x ≠ 1.","Df = [−3 ; 1[ ∪ ]1 ; +∞[."],
 exos:[{q:"Calculer lim(x→+∞) (−5x³ + 7x + 4).",c:"On garde le monôme de plus haut degré : −5x³ tend vers −∞. La limite est −∞."},
  {q:"Calculer lim(x→2) (x³ − 7x + 6) / (x² + 3x − 10).",c:"Forme 0/0. On factorise : x³ − 7x + 6 = (x − 2)(x² + 2x − 3) et x² + 3x − 10 = (x − 2)(x + 5). Après simplification, la limite est (4 + 4 − 3)/(2 + 5) = 5/7."},
  {q:"f(x) = (x + sin x)/x sur ]0 ; +∞[. Calculer lim(x→+∞) f(x).",c:"Comme −1 ≤ sin x ≤ 1, on a (x − 1)/x ≤ f(x) ≤ (x + 1)/x. Les deux bornes tendent vers 1. Par le théorème des gendarmes, la limite est 1."}]},
{titre:"2. Branches infinies et continuité",auteur:"Achille Yanga",
 objectifs:["Déterminer les asymptotes et branches paraboliques","Étudier la continuité en un point","Appliquer le théorème des valeurs intermédiaires"],
 resume:"Les asymptotes décrivent le comportement d’une courbe à l’infini ou près d’une valeur interdite. Une fonction est continue en x₀ si sa limite en x₀ est égale à f(x₀). Le théorème des valeurs intermédiaires prouve l’existence de solutions d’une équation.",
 defs:["Asymptote verticale : si lim(x→x₀) f(x) = ±∞, la droite x = x₀ est asymptote verticale.","Asymptote horizontale : si lim(x→±∞) f(x) = a, la droite y = a est asymptote horizontale.","Asymptote oblique : si lim(x→±∞) [f(x) − (ax + b)] = 0, la droite y = ax + b est asymptote oblique.","f est continue en x₀ si f(x₀) existe et lim(x→x₀) f(x) = f(x₀).","Prolongement par continuité en x₀ : si f n’est pas définie en x₀ et lim(x→x₀) f(x) = l, on pose g(x₀) = l."],
 formules:["Branche parabolique de direction (Ox) : lim f(x) = ∞ et lim f(x)/x = 0","Branche parabolique de direction (Oy) : lim f(x) = ∞ et lim f(x)/x = ∞","Continue en x₀ ⇔ limite à gauche = limite à droite = f(x₀)","Polynômes, fractions rationnelles et racines sont continus sur leur ensemble de définition","TVI : f continue sur [a ; b] et f(a)·f(b) < 0 ⇒ f(x) = 0 a au moins une solution dans ]a ; b[","Si de plus f est strictement monotone, la solution est unique"],
 exemple:["Soit g(x) = x²·sin(1/x) sur ℝ*.","Comme −1 ≤ sin(1/x) ≤ 1, on a −x² ≤ g(x) ≤ x².","Par les gendarmes, lim(x→0) g(x) = 0.","On prolonge g par continuité en posant g(0) = 0."],
 exos:[{q:"f(x) = (x³ + 1)/(x² + 3x + 2). Déterminer Df, puis montrer que f est prolongeable par continuité en −1.",c:"x² + 3x + 2 = (x + 1)(x + 2), donc Df = ℝ privé de {−2 ; −1}. Or x³ + 1 = (x + 1)(x² − x + 1). Pour x ≠ −1, f(x) = (x² − x + 1)/(x + 2), qui tend vers 3/1 = 3 quand x tend vers −1. On pose f(−1) = 3."},
  {q:"Montrer que x³ + 2x − 1 = 0 a une unique solution α dans [0,4 ; 0,5].",c:"Soit f(x) = x³ + 2x − 1, continue (polynôme). f(0,4) = −0,136 et f(0,5) = 0,125, donc f(0,4)·f(0,5) < 0. De plus f′(x) = 3x² + 2 > 0, donc f est strictement croissante. D’après le TVI, il existe une unique solution α dans [0,4 ; 0,5]."}]},
{titre:"3. Dérivabilité et dérivées",auteur:"Achille Yanga",
 objectifs:["Calculer un nombre dérivé et l’équation d’une tangente","Connaître les dérivées usuelles","Dériver sommes, produits, quotients et composées"],
 resume:"f est dérivable en x₀ si le taux de variation a une limite finie. Ce nombre dérivé est le coefficient directeur de la tangente à la courbe en x₀.",
 defs:["Nombre dérivé : f′(x₀) = lim(x→x₀) (f(x) − f(x₀)) / (x − x₀), s’il existe et est fini.","Si cette limite vaut 0 : tangente horizontale d’équation y = f(x₀).","Si cette limite est infinie : f n’est pas dérivable en x₀, la tangente est verticale d’équation x = x₀.","Dérivabilité à gauche ou à droite : même limite, prise à gauche ou à droite de x₀."],
 formules:["Tangente en x₀ : y = f′(x₀)(x − x₀) + f(x₀)","f dérivable en x₀ ⇔ dérivées à gauche et à droite égales","(xⁿ)′ = n·xⁿ⁻¹ ; (√x)′ = 1/(2√x) ; (1/x)′ = −1/x²","(sin x)′ = cos x ; (cos x)′ = −sin x","(u + v)′ = u′ + v′ ; (u·v)′ = u′v + uv′","(u/v)′ = (u′v − uv′) / v²","(g∘f)′(x) = f′(x) · g′(f(x))","Dérivée seconde : f″ = (f′)′"],
 exemple:["Tangente à f(x) = x² au point d’abscisse 1.","f′(x) = 2x, donc f′(1) = 2 et f(1) = 1.","T : y = 2(x − 1) + 1, soit y = 2x − 1."],
 exos:[{q:"Dériver g(x) = x³ − 4x + 7.",c:"g′(x) = 3x² − 4."},{q:"Dériver h(x) = (2x + 1)/(x − 3).",c:"h′(x) = (2(x − 3) − (2x + 1)) / (x − 3)² = −7 / (x − 3)², pour x ≠ 3."}]},
{titre:"Suites numériques",
 objectifs:["Reconnaître une suite arithmétique ou géométrique","Calculer un terme et une somme","Étudier la convergence d’une suite géométrique"],
 resume:"Une suite associe un nombre uₙ à chaque entier n. Les suites arithmétiques augmentent d’une valeur constante, les suites géométriques se multiplient par une valeur constante.",
 defs:["Suite arithmétique de raison r : uₙ₊₁ = uₙ + r.","Suite géométrique de raison q : uₙ₊₁ = q·uₙ.","Une suite converge si ses termes se rapprochent d’une limite finie."],
 formules:["Arithmétique : uₙ = u₀ + n·r","Somme de n+1 termes : S = (n+1)(u₀ + uₙ) / 2","Géométrique : uₙ = u₀·qⁿ","Somme : S = u₀(1 − qⁿ⁺¹) / (1 − q), q ≠ 1","Si |q| < 1, alors qⁿ tend vers 0"],
 exemple:["Soit (uₙ) arithmétique avec u₀ = 2 et r = 3.","Alors uₙ = 2 + 3n.","Donc u₁₀ = 2 + 30 = 32."],
 exos:[{q:"(uₙ) est géométrique, u₀ = 5 et q = 2. Calculer u₄ et la somme u₀ + … + u₄.",c:"u₄ = 5 × 2⁴ = 80. S = 5(1 − 2⁵)/(1 − 2) = 5 × (−31)/(−1) = 155."}]},
{titre:"Logarithme népérien",
 objectifs:["Connaître le domaine de ln","Utiliser les propriétés algébriques","Résoudre équations et inéquations avec ln"],
 resume:"La fonction ln est définie sur ]0 ; +∞[. Elle est la réciproque de la fonction exponentielle et transforme les produits en sommes.",
 defs:["ln(eˣ) = x pour tout réel x.","e^(ln x) = x pour tout x > 0."],
 formules:["ln(a·b) = ln a + ln b","ln(a/b) = ln a − ln b","ln(aⁿ) = n·ln a","ln 1 = 0 et ln e = 1","(ln x)′ = 1/x"],
 exemple:["Résoudre ln(x − 1) = 0.","Condition : x − 1 > 0, donc x > 1.","ln(x − 1) = 0 équivaut à x − 1 = 1, donc x = 2 (valide car 2 > 1)."],
 exos:[{q:"Résoudre ln(2x) = ln(x + 3).",c:"Conditions : x > 0. On égalise : 2x = x + 3, donc x = 3 (valide)."}]},
{titre:"Fonction exponentielle",
 objectifs:["Connaître les propriétés de eˣ","Dériver des fonctions de la forme e^u","Connaître les limites usuelles"],
 resume:"La fonction exponentielle est l’unique fonction dérivable sur ℝ égale à sa dérivée et valant 1 en 0. Elle est strictement positive et strictement croissante.",
 defs:["exp(x) = eˣ, avec e⁰ = 1."],
 formules:["eᵃ⁺ᵇ = eᵃ·eᵇ","eᵃ⁻ᵇ = eᵃ / eᵇ","(eᵃ)ⁿ = eⁿᵃ","(eˣ)′ = eˣ","(e^u)′ = u′·e^u","Limite en +∞ : eˣ tend vers +∞","Limite en −∞ : eˣ tend vers 0"],
 exemple:["Soit f(x) = e^(2x).","Ici u(x) = 2x, donc u′(x) = 2.","f′(x) = 2·e^(2x)."],
 exos:[{q:"Résoudre e^(2x) = e^(x + 1).",c:"Les exponentielles sont égales si les exposants le sont : 2x = x + 1, donc x = 1."}]}
]};

/* ===== QUIZ : clé = "Niveau|Matière|Titre du chapitre" (le titre doit être identique au cours) ===== */
var QUIZ={
"Terminale D|Mathématiques|1. Fonctions numériques : définition et limites":[
 {d:"Facile",q:"Quel est l’ensemble de définition de 1/(x − 2) ?",o:["ℝ","ℝ privé de 2","]2 ; +∞[","[2 ; +∞["],r:1,e:"Le dénominateur ne doit pas s’annuler : x ≠ 2."},
 {d:"Facile",q:"lim(x→+∞) (3x² + 5x) vaut :",o:["0","3","+∞","5"],r:2,e:"On garde 3x², qui tend vers +∞."},
 {d:"Moyen",q:"lim(x→0) sin(3x) / x vaut :",o:["1","3","0","+∞"],r:1,e:"lim sin(ax)/x = a, ici a = 3."},
 {d:"Moyen",q:"Ensemble de définition de √(x − 4) :",o:["]4 ; +∞[","[4 ; +∞[","ℝ","]−∞ ; 4]"],r:1,e:"Il faut x − 4 ≥ 0, donc x ≥ 4."},
 {d:"Moyen",q:"Laquelle de ces formes est indéterminée ?",o:["0 × 5","+∞ − ∞","3 + ∞","2 / ∞"],r:1,e:"+∞ − ∞ est une forme indéterminée ; les autres donnent 0, +∞ et 0."}],
"Terminale D|Mathématiques|2. Branches infinies et continuité":[
 {d:"Facile",q:"Si lim(x→+∞) f(x) = 2, la courbe admet :",o:["la droite x = 2","la droite y = 2","la droite y = x + 2","aucune asymptote"],r:1,e:"Une limite finie a en +∞ donne l’asymptote horizontale y = a."},
 {d:"Facile",q:"Si lim(x→1) f(x) = +∞, la courbe admet :",o:["la droite y = 1","la droite x = 1","la droite x = +∞","aucune asymptote"],r:1,e:"C’est une asymptote verticale d’équation x = 1."},
 {d:"Moyen",q:"f est continue en x₀ si :",o:["f n’est pas définie en x₀","lim(x→x₀) f(x) = f(x₀)","f′(x₀) = 0","f(x₀) = 0"],r:1,e:"C’est la définition de la continuité en un point."},
 {d:"Moyen",q:"f est continue sur [a ; b], f(a) = −2 et f(b) = 3. Alors :",o:["f(x) = 0 a au moins une solution","f(x) = 0 n’a pas de solution","f est croissante","f(x) = 0 a exactement deux solutions"],r:0,e:"f(a)·f(b) < 0 : le TVI donne au moins une solution dans ]a ; b[."}],
"Terminale D|Mathématiques|3. Dérivabilité et dérivées":[
 {d:"Facile",q:"Quelle est la dérivée de x² ?",o:["x","2x","x²","2"],r:1,e:"(xⁿ)′ = n·xⁿ⁻¹, donc (x²)′ = 2x."},
 {d:"Facile",q:"Quelle est la dérivée d’une constante ?",o:["1","La constante","0","x"],r:2,e:"Une constante ne varie pas : sa dérivée est nulle."},
 {d:"Moyen",q:"Dérivée de 3x² + 5x ?",o:["6x + 5","3x + 5","6x² + 5","6x"],r:0,e:"(3x²)′ = 6x et (5x)′ = 5."},
 {d:"Moyen",q:"Équation de la tangente en x₀ :",o:["y = f′(x₀)(x − x₀) + f(x₀)","y = f(x₀)(x − x₀)","y = f′(x₀)·x","y = f(x₀) + x₀"],r:0,e:"C’est la formule de la tangente à la courbe en x₀."},
 {d:"Moyen",q:"Dérivée de 1/x ?",o:["1","−1/x²","1/x²","ln x"],r:1,e:"(1/x)′ = −1/x² pour x ≠ 0."}],
"Terminale D|Mathématiques|Suites numériques":[
 {d:"Facile",q:"u₀ = 1 et u₁ = 4 pour une suite arithmétique. Quelle est la raison ?",o:["2","3","4","5"],r:1,e:"r = u₁ − u₀ = 4 − 1 = 3."},
 {d:"Facile",q:"uₙ = 5 + 2n. Que vaut u₁₀ ?",o:["20","25","30","15"],r:1,e:"u₁₀ = 5 + 2 × 10 = 25."},
 {d:"Moyen",q:"Suite géométrique avec u₀ = 3 et q = 2. Que vaut u₃ ?",o:["12","18","24","48"],r:2,e:"u₃ = 3 × 2³ = 3 × 8 = 24."},
 {d:"Moyen",q:"Vers quoi converge la suite (1/2)ⁿ ?",o:["+∞","1","0","1/2"],r:2,e:"Si |q| < 1, alors qⁿ tend vers 0."}],
"Terminale D|Mathématiques|Logarithme népérien":[
 {d:"Facile",q:"Que vaut ln 1 ?",o:["1","0","e","Non défini"],r:1,e:"ln 1 = 0 car e⁰ = 1."},
 {d:"Facile",q:"Que vaut ln(e²) ?",o:["e","1","2","2e"],r:2,e:"ln(eˣ) = x, donc ln(e²) = 2."},
 {d:"Moyen",q:"ln 6 est égal à :",o:["ln 2 × ln 3","ln 2 + ln 3","ln 2 − ln 3","ln 3 / ln 2"],r:1,e:"ln(a·b) = ln a + ln b, donc ln 6 = ln 2 + ln 3."},
 {d:"Moyen",q:"Pour quelles valeurs de x ln(x − 2) existe-t-il ?",o:["x > 0","x > 2","x ≥ 2","x < 2"],r:1,e:"Il faut x − 2 > 0, donc x > 2."}],
"Terminale D|Mathématiques|Fonction exponentielle":[
 {d:"Facile",q:"Que vaut e⁰ ?",o:["0","1","e","Non défini"],r:1,e:"Par définition, e⁰ = 1."},
 {d:"Facile",q:"Quelle affirmation est vraie ?",o:["eˣ peut être négatif","eˣ est toujours strictement positif","eˣ s’annule en 0","eˣ est décroissante"],r:1,e:"Pour tout réel x, eˣ > 0."},
 {d:"Moyen",q:"e³ × e² est égal à :",o:["e⁶","e⁵","e¹","2e⁵"],r:1,e:"eᵃ·eᵇ = eᵃ⁺ᵇ, donc e³·e² = e⁵."},
 {d:"Moyen",q:"Résolution de e^(2x) = e^(x + 1) :",o:["x = 0","x = 1","x = 2","x = −1"],r:1,e:"2x = x + 1, donc x = 1."}]
};

/* ===== SVT Terminale (cours de Josué Moudiongui, collection « La main sainte ») ===== */
COURS["Terminale D|SVT"]=[
{titre:"Cartographie 1 : repères, coordonnées et reliefs",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Situer un point avec la latitude et la longitude","Connaître les repères géographiques","Reconnaître les principales formes de relief"],
 resume:"La cartographie est l’art de dresser les cartes. La télédétection permet d’obtenir à distance des informations sur la surface de la Terre, à partir de la photographie aérienne.",
 defs:["Équateur : ligne imaginaire perpendiculaire à l’axe de rotation de la Terre. Elle divise le globe en hémisphère nord et hémisphère sud.","Parallèles : lignes imaginaires parallèles à l’équateur.","Méridiens : cercles imaginaires perpendiculaires à l’équateur, qui passent par les pôles.","Longitude : coordonnée, en degrés, à l’Est ou à l’Ouest du méridien de Greenwich.","Latitude : coordonnée, en degrés, par rapport à l’équateur.","Relief : ensemble des inégalités de la surface terrestre."],
 formules:["Méridien d’origine : Greenwich (longitude 0°)","La Terre compte 24 fuseaux horaires de 15° chacun","1 h = 15° de longitude","Montagne : altitude très élevée, pentes fortes, sommet","Colline : petite élévation de terrain","Plateau : région plate d’altitude élevée, versants abrupts","Plaine : grande étendue plate","Vallée : espace allongé entre deux zones plus élevées","Cuvette : dépression large fermée de tous côtés","Falaise : escarpement dû à l’érosion marine ou à une faille"],
 exemple:["Deux lieux sont séparés de 45° de longitude.","1 h correspond à 15°.","Le décalage horaire est 45 ÷ 15 = 3 heures."],
 exos:[{q:"Deux villes sont séparées de 30° de longitude. Quel est le décalage horaire ?",c:"1 h = 15°, donc 30 ÷ 15 = 2 heures."},{q:"Quelle différence y a-t-il entre altitude et profondeur ?",c:"L’altitude est la hauteur d’un lieu au-dessus du niveau de la mer. La profondeur se mesure vers le bas, sous le niveau de la mer."}]},
{titre:"Cartographie 2 : la carte topographique",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Connaître les éléments d’une carte topographique","Calculer équidistance, échelle et pente","Reconnaître les formes de relief sur une carte"],
 resume:"La carte topographique est une carte détaillée d’une portion de territoire, avec des indications précises sur les altitudes. Les courbes de niveau relient les points situés à la même altitude.",
 defs:["Courbe normale : trait fin, séparée des autres par l’équidistance.","Courbe maîtresse : trait épais, elle porte son altitude.","Courbe intercalaire : trait discontinu, séparée par une demi-équidistance.","Thalweg : ligne discontinue reliant les points les plus bas d’une vallée ou du lit d’un cours d’eau.","Équidistance : distance verticale entre deux courbes normales consécutives (valeur constante).","Écartement : distance horizontale entre deux courbes normales consécutives (valeur variable).","Point coté : point isolé (sommet ou cuvette) portant son altitude.","Échelle : rapport entre une distance sur la carte et la distance réelle."],
 formules:["Équidistance = ΔH / n (ΔH : différence d’altitude, n : nombre d’intervalles)","Si le résultat a une virgule : arrondir au multiple de 5 inférieur le plus proche","Échelle : E = d / D (distances en cm)","Grande échelle : dénominateur petit, petite superficie représentée","Petite échelle : dénominateur grand, grande superficie représentée","Pente (%) = (ΔH / D) × 100, D : distance horizontale","Falaise ou pente forte : courbes de niveau très serrées","Vallée : courbes en V ou en U","Sommet : courbes concentriques, altitude centrale plus haute","Cuvette : courbes concentriques, altitude centrale plus basse","Rose des vents : étoile à 32 divisions"],
 exemple:["Une carte montre 10 cm pour une distance réelle de 500 m.","500 m = 50 000 cm.","E = 10 / 50 000 = 1/5 000."],
 exos:[{q:"Deux courbes maîtresses de 200 m et 300 m sont séparées par 4 intervalles. Calculer l’équidistance.",c:"ΔH = 300 − 200 = 100 m. Équidistance = 100 / 4 = 25 m."},{q:"Entre deux points, le dénivelé est de 50 m pour 500 m de distance horizontale. Calculer la pente.",c:"P = (50 / 500) × 100 = 10 %."},{q:"Sur une carte au 1/50 000, 4 cm représentent quelle distance réelle ?",c:"4 × 50 000 = 200 000 cm, soit 2 km."}]}
];
QUIZ["Terminale D|SVT|Cartographie 1 : repères, coordonnées et reliefs"]=[
 {d:"Facile",q:"Quel méridien est le méridien d’origine ?",o:["L’équateur","Greenwich","Celui du pôle Nord","Aucun"],r:1,e:"Le méridien de Greenwich est la longitude 0°."},
 {d:"Facile",q:"La latitude se mesure par rapport à :",o:["Greenwich","L’équateur","L’altitude","L’échelle"],r:1,e:"La latitude est la mesure, en degrés, par rapport à l’équateur."},
 {d:"Moyen",q:"Un fuseau horaire couvre :",o:["10° de longitude","15° de longitude","24° de longitude","30° de longitude"],r:1,e:"1 h correspond à 15°, et il y a 24 fuseaux."},
 {d:"Moyen",q:"Une dépression large fermée de tous côtés est :",o:["Un plateau","Une cuvette","Une vallée","Une falaise"],r:1,e:"C’est la définition d’une cuvette."}];
QUIZ["Terminale D|SVT|Cartographie 2 : la carte topographique"]=[
 {d:"Facile",q:"Les courbes de niveau relient des points :",o:["De même altitude","De même pente","De même distance","De même profondeur"],r:0,e:"Une courbe de niveau relie les points situés à la même altitude."},
 {d:"Facile",q:"Une vallée apparaît sur la carte par des courbes en :",o:["Cercles concentriques","V ou U","Lignes droites","Carrés"],r:1,e:"Les courbes d’une vallée ont la forme d’un V ou d’un U."},
 {d:"Moyen",q:"Courbes maîtresses de 200 m et 300 m, séparées par 4 intervalles. L’équidistance vaut :",o:["20 m","25 m","50 m","100 m"],r:1,e:"100 / 4 = 25 m."},
 {d:"Moyen",q:"Sur une carte au 1/50 000, 4 cm représentent :",o:["200 m","2 km","20 km","500 m"],r:1,e:"4 × 50 000 = 200 000 cm = 2 km."},
 {d:"Moyen",q:"Des courbes de niveau très serrées indiquent :",o:["Une pente faible","Une pente forte","Une plaine","Une cuvette"],r:1,e:"Un écartement faible traduit une pente forte, comme une falaise."}];

/* ===== SVT : Tectonique globale ===== */
COURS["Terminale D|SVT"].push(
{titre:"Tectonique 1 : structure interne du globe",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Distinguer méthodes directe et indirecte","Connaître les ondes sismiques P, S et L","Décrire les enveloppes et les discontinuités du globe"],
 resume:"La tectonique globale est la théorie selon laquelle la lithosphère, couche superficielle rigide, flotte sur l’asthénosphère, moins rigide. La structure interne de la Terre est connue surtout grâce à la propagation des ondes sismiques.",
 defs:["Méthode directe : analyse de carottes de forage et observation des fonds océaniques, limitée à environ 13 km de profondeur.","Méthode indirecte (sismologie) : étude de la propagation des ondes sismiques enregistrées sur un sismogramme.","Discontinuité : limite où la vitesse des ondes change brusquement.","Lithosphère : croûte + manteau superficiel, rigide, elle se casse sous les contraintes.","Asthénosphère : couche plus souple (ductile), elle se déforme sans se casser."],
 formules:["Ondes P : les plus rapides, enregistrées en premier, ondes de compression, traversent solides et liquides","Ondes S : enregistrées en second, ondes de cisaillement, traversent uniquement les solides","Ondes L : ondes de surface, les plus lentes, arrivent en dernier","Moho : limite croûte / manteau","Discontinuité de Gutenberg (≈ 2 900 km) : limite manteau / noyau externe","Discontinuité de Lehmann (≈ 5 100 km) : limite noyau externe / graine","Croûte : environ 1 % du volume du globe","Noyau externe : fluide, densité ≈ 11","Graine (noyau interne) : solide, densité ≈ 14"],
 exemple:["Vers 2 900 km de profondeur, les ondes S disparaissent.","Or les ondes S ne se propagent que dans les solides.","Donc le noyau externe est liquide."],
 exos:[{q:"Pourquoi la méthode directe ne suffit-elle pas pour étudier l’intérieur du globe ?",c:"Les forages ne dépassent pas environ 13 km de profondeur, alors que le rayon de la Terre est de 6 371 km."},{q:"Citez les quatre enveloppes de la Terre, de la périphérie vers le centre.",c:"La croûte (écorce), le manteau, le noyau externe et la graine (noyau interne)."}]},
{titre:"Tectonique 2 : dérive des continents et expansion océanique",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Énoncer la théorie de Wegener et ses arguments","Décrire la morphologie des fonds océaniques","Expliquer l’expansion océanique et calculer sa vitesse"],
 resume:"Wegener (1912) propose que les continents formaient un seul bloc, la Pangée, aujourd’hui fragmenté. Sa théorie est complétée par la découverte de l’expansion des fonds océaniques et des courants de convection.",
 defs:["Pangée : supercontinent initial, entouré de l’océan Panthalassa.","Gondwana (hémisphère sud) et Laurasie (hémisphère nord) : les deux blocs issus de la Pangée.","Dorsale médio-océanique : chaîne de montagnes sous-marine d’où sort le magma par le rift.","Accrétion : formation de croûte océanique nouvelle à la dorsale.","Courant de convection : montée de matière chaude sous la dorsale, refroidissement, puis descente dans les fosses."],
 formules:["Argument morphologique : les côtes d’Afrique et d’Amérique du Sud s’emboîtent","Argument paléontologique : fossiles identiques (Mésosaurus) des deux côtés de l’Atlantique","Argument paléoclimatique : traces de glaciers (tillites) sur les continents du sud","Argument stratigraphique : mêmes séries de roches (Permien, Trias)","Argument paléomagnétique : les déplacements du pôle magnétique s’écartent progressivement","L’âge des sédiments augmente quand on s’éloigne de la dorsale","Vitesse = distance / temps","Vitesse d’expansion = 2 × vitesse d’écartement d’un côté de la dorsale","Marge active : volcanisme et séismes, fosse océanique ; marge passive : pas d’activité"],
 exemple:["Un point est à 100 km de l’axe de la dorsale, sur des sédiments de 5 millions d’années.","100 km = 10 000 000 cm. Vitesse d’un côté : 10 000 000 / 5 000 000 = 2 cm/an.","Vitesse d’expansion : 2 × 2 = 4 cm/an."],
 exos:[{q:"Un point est à 150 km de l’axe de la dorsale, sur un basalte de 10 millions d’années. Calculer la vitesse d’expansion.",c:"150 km = 15 000 000 cm. Vitesse d’un côté : 15 000 000 / 10 000 000 = 1,5 cm/an. Expansion : 2 × 1,5 = 3 cm/an."},{q:"Pourquoi la théorie de Wegener a-t-elle d’abord été rejetée ?",c:"Elle ne proposait pas de mécanisme scientifique pour expliquer le déplacement des continents. Les courants de convection et l’expansion océanique l’ont ensuite soutenue."}]},
{titre:"Tectonique 3 : tectonique des plaques et conséquences",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Définir une plaque lithosphérique","Distinguer les trois types de frontières","Citer les conséquences du déplacement des plaques"],
 resume:"La lithosphère est découpée en 12 plaques qui se déplacent horizontalement, à des vitesses de 2 à 11 cm/an. Elles s’éloignent (divergence), se rapprochent (convergence) ou coulissent.",
 defs:["Plaque lithosphérique : portion rigide de la lithosphère (croûte + manteau superficiel).","Subduction : enfoncement d’une plaque océanique dense sous une plaque plus légère.","Obduction : chevauchement d’une croûte océanique sur une croûte continentale.","Collision : affrontement de deux plaques continentales, après fermeture d’un océan.","Faille : cassure des couches de terrain avec déplacement d’un compartiment par rapport à l’autre."],
 formules:["12 plaques : 3 océaniques (Nazca, Cocos, Pacifique) et 9 mixtes","Frontière divergente : écartement, dorsale, rift, volcanisme basaltique","Frontière convergente : subduction, obduction, collision, volcanisme explosif","Frontière transformante : coulissage le long d’une faille (ex. San Andreas)","Divergence : océanisation, volcanisme, failles normales","Subduction : séismes, fosses océaniques, magmatisme, orogenèse, failles inverses","Collision : orogenèse, plis, failles inverses, métamorphisme","Coulissage : séismes","Himalaya : collision Inde – Eurasie ; Alpes : rapprochement Afrique – Eurasie"],
 exemple:["Deux plaques s’éloignent l’une de l’autre sous l’océan.","Du magma basaltique monte par le rift de la dorsale.","Il s’agit d’une frontière divergente : de la croûte océanique se forme (accrétion)."],
 exos:[{q:"Quelle est la différence entre subduction et obduction ?",c:"Dans la subduction, une plaque océanique dense s’enfonce sous une autre. Dans l’obduction, une portion de croûte océanique chevauche une croûte continentale."},{q:"Citez trois conséquences de la convergence par subduction.",c:"Par exemple : les séismes, les fosses océaniques, l’orogenèse (chaînes de montagnes), le magmatisme, les failles inverses."}]}
);
QUIZ["Terminale D|SVT|Tectonique 1 : structure interne du globe"]=[
 {d:"Facile",q:"Quelles ondes sont enregistrées en premier sur un sismogramme ?",o:["Les ondes S","Les ondes P","Les ondes L","Aucune"],r:1,e:"Les ondes P sont les plus rapides."},
 {d:"Facile",q:"Les ondes S se propagent :",o:["Dans les solides et les liquides","Uniquement dans les solides","Dans l’air","Uniquement dans les liquides"],r:1,e:"Les ondes S sont des ondes de cisaillement : elles ne traversent que les solides."},
 {d:"Moyen",q:"La disparition des ondes S vers 2 900 km indique :",o:["Un noyau externe liquide","Un manteau solide","Une croûte épaisse","Une graine solide"],r:0,e:"Les ondes S ne traversent pas les liquides."},
 {d:"Moyen",q:"Quelle discontinuité sépare la croûte du manteau ?",o:["Gutenberg","Moho","Lehmann","Wadati"],r:1,e:"C’est la discontinuité de Mohorovičić (Moho)."},
 {d:"Moyen",q:"La graine (noyau interne) est :",o:["Liquide, densité 11","Solide, densité 14","Gazeuse","Solide, densité 3,3"],r:1,e:"La graine est solide, de densité environ 14."}];
QUIZ["Terminale D|SVT|Tectonique 2 : dérive des continents et expansion océanique"]=[
 {d:"Facile",q:"Qui a proposé la dérive des continents en 1912 ?",o:["Wegener","Mohorovičić","Gutenberg","Lehmann"],r:0,e:"Alfred Wegener, météorologiste allemand."},
 {d:"Facile",q:"Le Mésosaurus trouvé en Afrique et au Brésil est un argument :",o:["Morphologique","Paléontologique","Stratigraphique","Paléomagnétique"],r:1,e:"Ce sont des fossiles : c’est un argument paléontologique."},
 {d:"Moyen",q:"Où se forme la croûte océanique ?",o:["Dans les fosses","À la dorsale","Sur le plateau continental","Dans la plaine abyssale"],r:1,e:"La dorsale est la zone d’accrétion."},
 {d:"Moyen",q:"Quand on s’éloigne de la dorsale, l’âge des sédiments :",o:["Diminue","Augmente","Reste constant","S’annule"],r:1,e:"Les nouveaux matériaux repoussent les anciens de part et d’autre du rift."},
 {d:"Moyen",q:"Un point est à 100 km de l’axe, sur des sédiments de 5 millions d’années. Vitesse d’expansion totale :",o:["2 cm/an","4 cm/an","20 cm/an","1 cm/an"],r:1,e:"100 km / 5 Ma = 2 cm/an d’un côté, soit 4 cm/an au total."}];
QUIZ["Terminale D|SVT|Tectonique 3 : tectonique des plaques et conséquences"]=[
 {d:"Facile",q:"Combien la lithosphère compte-t-elle de plaques ?",o:["7","9","12","24"],r:2,e:"La lithosphère est découpée en 12 plaques."},
 {d:"Facile",q:"La subduction est :",o:["L’enfoncement d’une plaque océanique sous une plaque plus légère","L’écartement de deux plaques","Un glissement latéral","Le rapprochement de deux plaques continentales"],r:0,e:"La plaque océanique, plus dense, s’enfonce."},
 {d:"Moyen",q:"Une frontière transformante se caractérise par :",o:["Un coulissage le long d’une faille","Une collision","Une accrétion","Une subduction"],r:0,e:"Les deux plaques glissent latéralement l’une contre l’autre."},
 {d:"Moyen",q:"Quelle conséquence est liée à la divergence ?",o:["L’océanisation","L’obduction","La collision","Les plis"],r:0,e:"L’écartement des plaques forme de nouveaux océans."},
 {d:"Moyen",q:"L’Himalaya résulte :",o:["De la collision Inde – Eurasie","De l’ouverture de l’Atlantique","D’une faille transformante","D’une dorsale"],r:0,e:"Deux plaques continentales se sont affrontées."}];

/* ===== SVT : Géologie appliquée, Écologie, Cytologie ===== */
COURS["Terminale D|SVT"].push(
{titre:"Géologie appliquée : ressources naturelles",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Distinguer ressources minérales et énergétiques","Associer un minerai à son métal","Expliquer l’origine du pétrole"],
 resume:"La géologie appliquée regroupe les applications pratiques de la géologie : exploitation des ressources naturelles, génie civil et urbanisation.",
 defs:["Ressources minérales : matières inorganiques exploitables du sous-sol (métaux et non-métaux).","Ressources énergétiques : matières qui produisent de l’énergie ; renouvelables (inépuisables) ou non renouvelables (épuisables).","Minerai : roche ou substance dont on peut extraire un métal de façon rentable.","Gisement : lieu d’accumulation naturelle d’un minerai.","Ressource exploitée : déjà en exploitation ; exploitable : disponible, mais pas encore exploitée."],
 formules:["Bauxite → aluminium","Galène → plomb","Cassitérite → étain","Blende → zinc","Pyrite → fer","Calcaire : fabrication du ciment","Argile : tuiles, poterie, construction","Granite et grès : construction et ballast de chemin de fer","Or et diamant : bijouterie","Pétrole : énergie fossile non renouvelable"],
 exemple:["Origine du pétrole :","1) Accumulation de sédiments organiques au fond de l’eau.","2) Transformation sous l’effet de la température et de la pression.","3) Piégeage dans une roche mère surmontée d’une couche imperméable."],
 exos:[{q:"Citez deux intérêts de l’étude des ressources naturelles.",c:"Intérêt scientifique : connaître l’origine et le mode de formation des gisements. Intérêt économique : apporter des devises et améliorer les conditions de vie."},{q:"Le vent est-il une ressource renouvelable ?",c:"Oui, c’est une ressource énergétique renouvelable (inépuisable)."}]},
{titre:"Écologie : l’Homme et l’environnement",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Définir les notions d’écologie","Citer les actions néfastes de l’Homme","Proposer des solutions de protection"],
 resume:"L’écologie étudie les êtres vivants et leur milieu de vie. L’Homme agit sur l’environnement et peut le dégrader : il doit donc le protéger.",
 defs:["Biocénose : ensemble des êtres vivants d’un milieu.","Biotope : milieu physico-chimique où vivent ces êtres.","Écosystème : biocénose + biotope.","Pollution : introduction de substances nocives dans un milieu.","Déforestation : destruction de la forêt ; savanisation : remplacement de la forêt par la savane.","Braconnage : chasse ou pêche abusive menant à l’extermination d’espèces.","Lutte biologique : destruction d’un être gênant par son ennemi naturel."],
 formules:["Actions néfastes : chasse et pêche abusives, feux de brousse, pollutions, surpâturage, pesticides","Déboisement → désertification : solution = reboisement","Chasse abusive : réglementer, créer parcs et réserves","Pesticides : remplacer par la lutte biologique","Pollution de l’eau : épurer les eaux usées","Monoculture : varier les espèces, engrais organiques","Chaîne alimentaire : chaque être mange le précédent et devient la proie du suivant"],
 exemple:["Problème : des feux de brousse répétés.","Conséquences : disparition de la flore et de la faune, dégradation du sol, maladies respiratoires.","Solutions : lois contre les incendies et création d’observatoires des feux."],
 exos:[{q:"Différence entre biotope et biocénose ?",c:"Le biotope est le milieu physico-chimique ; la biocénose est l’ensemble des êtres vivants qui l’occupent. Les deux forment l’écosystème."},{q:"Pourquoi remplacer les pesticides par la lutte biologique ?",c:"Les pesticides polluent le milieu et détruisent des espèces utiles ; la lutte biologique utilise un ennemi naturel du nuisible, sans polluer."}]},
{titre:"Divisions cellulaires 1 : la mitose",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les 4 phases de la mitose","Interpréter l’évolution de la quantité d’ADN","Comparer cellule animale et végétale"],
 resume:"La mitose donne, à partir d’une cellule mère, deux cellules filles identiques entre elles et à la cellule mère : c’est une reproduction conforme. Elle assure la croissance et le renouvellement des cellules.",
 defs:["Interphase : période de repos entre deux divisions (phase S : duplication de l’ADN).","Cycle cellulaire = interphase + mitose.","Caryotype : nombre et forme des chromosomes d’une cellule.","Caryocinèse : division du noyau ; cytodiérèse : division du cytoplasme."],
 formules:["Prophase : chromosomes visibles, en désordre, nucléole et enveloppe nucléaire disparaissent","Métaphase : chromosomes sur le plan équatorial (plaque équatoriale), meilleur moment pour le caryotype","Anaphase : clivage des centromères, migration polaire des chromosomes fils","Télophase : reconstitution des noyaux et cytodiérèse","Quantité d’ADN : Q → 2Q (phase S) → 2Q → Q (anaphase)","Cellule végétale : pas d’asters, nouvelle paroi (phragmoplaste)","Cellule animale : cytodiérèse par étranglement"],
 exemple:["Une cellule 2n = 4 entre en mitose.","Elle donne 2 cellules filles.","Chacune a 2n = 4 chromosomes : la mitose conserve le caryotype."],
 exos:[{q:"Quelle est la caractéristique essentielle de l’anaphase ?",c:"La migration polaire des chromosomes fils après clivage des centromères."},{q:"Pourquoi la quantité d’ADN double-t-elle avant la mitose ?",c:"Pendant la phase S de l’interphase, l’ADN est dupliqué : chaque cellule fille recevra une copie complète."}]},
{titre:"Divisions cellulaires 2 : la méiose",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les deux divisions de la méiose","Expliquer les deux brassages","Connaître les erreurs de la méiose"],
 resume:"La méiose transforme une cellule diploïde (2n) en quatre cellules haploïdes (n) : les gamètes. Elle réduit le nombre de chromosomes et assure la diversité génétique.",
 defs:["Division réductionnelle (méiose I) : passage de 2n à n chromosomes fissurés.","Division équationnelle (méiose II) : se déroule comme une mitose, donne des chromosomes fils.","Chiasma : zone de contact entre chromatides non sœurs, suivi du crossing-over (échange de segments).","Brassage intrachromosomique : en prophase I ; interchromosomique : en anaphase I."],
 formules:["1 cellule 2n → 4 cellules haploïdes (n)","Prophase I : appariement des homologues (bivalents), chiasmas","Métaphase I : bivalents de part et d’autre du plan équatorial","Anaphase I : séparation des chromosomes homologues","Pour n paires de chromosomes : 2ⁿ combinaisons possibles","Non-disjonction → trisomie ou monosomie","La méiose produit spermatozoïdes et ovules"],
 exemple:["Cellule 2n = 4, soit 2 paires de chromosomes.","Nombre de combinaisons en anaphase I : 2² = 4.","La méiose produit 4 types de gamètes possibles (sans crossing-over)."],
 exos:[{q:"Combien de combinaisons chromosomiques pour 2n = 6 ?",c:"2n = 6 donne 3 paires : 2³ = 8 combinaisons."},{q:"Quelle différence essentielle entre mitose et méiose ?",c:"La mitose donne 2 cellules identiques à la cellule mère ; la méiose donne 4 cellules haploïdes génétiquement différentes."}]},
{titre:"Synthèse des protéines",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Comparer ADN et ARN","Décrire transcription et traduction","Utiliser le code génétique"],
 resume:"L’information génétique portée par l’ADN est transcrite en ARN messager dans le noyau, puis traduite en protéine au niveau des ribosomes.",
 defs:["Nucléotide : sucre + base azotée + acide phosphorique.","Gène : séquence de nucléotides qui code une protéine.","Codon : triplet de nucléotides de l’ARNm ; anticodon : triplet de l’ARNt.","Mutation : modification de la séquence de nucléotides d’un gène."],
 formules:["ADN : bicaténaire, désoxyribose, bases A T C G","ARN : monocaténaire, ribose, bases A U C G","Transcription (noyau) : ADN transcrit → ARNm grâce à l’ARN polymérase","Complémentarité : T→A, A→U, G→C, C→G","Code génétique : 64 codons, dont 61 codent 20 acides aminés","AUG : codon initiateur (méthionine)","UGA, UAG, UAA : codons stop","ARNm : plan ; ribosome : atelier ; ARNt : adaptateur","Traduction : initiation, élongation, terminaison"],
 exemple:["Brin d’ADN transcrit : T A C G G A.","ARNm complémentaire : A U G C C U.","Codons : AUG (Met) puis CCU."],
 exos:[{q:"Donner l’ARNm correspondant au brin d’ADN transcrit : T A C C G T.",c:"T→A, A→U, C→G, C→G, G→C, T→A : ARNm = A U G G C A."},{q:"Quel rôle joue l’ARN de transfert ?",c:"Il apporte l’acide aminé au ribosome et reconnaît le codon grâce à son anticodon."}]}
);
QUIZ["Terminale D|SVT|Géologie appliquée : ressources naturelles"]=[
 {d:"Facile",q:"La bauxite est le minerai de :",o:["Fer","Aluminium","Plomb","Zinc"],r:1,e:"La bauxite donne l’aluminium."},
 {d:"Facile",q:"Le pétrole est une ressource :",o:["Renouvelable","Non renouvelable","Inorganique","Solaire"],r:1,e:"C’est une énergie fossile épuisable."},
 {d:"Moyen",q:"Le calcaire sert surtout à fabriquer :",o:["Des bijoux","Du ciment","Des tuiles","Du verre"],r:1,e:"Le calcaire est la matière première du ciment."}];
QUIZ["Terminale D|SVT|Écologie : l’Homme et l’environnement"]=[
 {d:"Facile",q:"Un écosystème est formé de :",o:["La faune seule","Biocénose + biotope","La flore seule","L’air et l’eau"],r:1,e:"Biocénose et biotope forment l’écosystème."},
 {d:"Moyen",q:"Quelle solution contre le déboisement ?",o:["Le surpâturage","Le reboisement","Les pesticides","La monoculture"],r:1,e:"On reconstitue la forêt par le reboisement."},
 {d:"Moyen",q:"La lutte biologique consiste à :",o:["Utiliser un ennemi naturel du nuisible","Épandre des pesticides","Brûler la brousse","Chasser les animaux"],r:0,e:"Elle remplace la lutte chimique."}];
QUIZ["Terminale D|SVT|Divisions cellulaires 1 : la mitose"]=[
 {d:"Facile",q:"La plaque équatoriale se forme en :",o:["Prophase","Métaphase","Anaphase","Télophase"],r:1,e:"Les chromosomes se placent sur le plan équatorial en métaphase."},
 {d:"Moyen",q:"À l’anaphase, la quantité d’ADN passe de :",o:["Q à 2Q","2Q à Q","2Q à 4Q","Q à Q/2"],r:1,e:"Les chromatides se séparent : la quantité d’ADN par cellule diminue de moitié."},
 {d:"Moyen",q:"La mitose d’une cellule 2n = 4 donne :",o:["2 cellules à n = 2","4 cellules à n = 2","2 cellules à 2n = 4","4 cellules à 2n = 4"],r:2,e:"Reproduction conforme : 2 cellules identiques."}];
QUIZ["Terminale D|SVT|Divisions cellulaires 2 : la méiose"]=[
 {d:"Facile",q:"La méiose donne :",o:["2 cellules diploïdes","4 cellules haploïdes","2 cellules haploïdes","4 cellules diploïdes"],r:1,e:"Une cellule 2n donne 4 gamètes à n chromosomes."},
 {d:"Moyen",q:"Le crossing-over a lieu en :",o:["Prophase I","Anaphase I","Métaphase II","Télophase II"],r:0,e:"C’est le brassage intrachromosomique, en prophase I."},
 {d:"Moyen",q:"Combien de combinaisons pour 2n = 6 ?",o:["3","6","8","16"],r:2,e:"3 paires : 2³ = 8."}];
QUIZ["Terminale D|SVT|Synthèse des protéines"]=[
 {d:"Facile",q:"Quel codon est le codon initiateur ?",o:["UAA","AUG","UGA","GCC"],r:1,e:"AUG code la méthionine et lance la traduction."},
 {d:"Facile",q:"Quelle base est propre à l’ARN ?",o:["Thymine","Uracile","Adénine","Guanine"],r:1,e:"L’uracile remplace la thymine dans l’ARN."},
 {d:"Moyen",q:"ADN transcrit T A C : l’ARNm est :",o:["A U G","U A C","A T G","T A C"],r:0,e:"T→A, A→U, C→G."},
 {d:"Moyen",q:"La traduction a lieu :",o:["Dans le noyau","Au niveau des ribosomes","Dans la mitochondrie seulement","Dans le nucléole"],r:1,e:"Les ribosomes sont l’atelier de fabrication des protéines."}];

/* ===== SVT : Reproduction ===== */
COURS["Terminale D|SVT"].push(
{titre:"Reproduction 1 : appareils et gonades",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les appareils reproducteurs mâle et femelle","Distinguer les rôles des organes","Expliquer pourquoi le testicule est une glande mixte"],
 resume:"Chez l’Homme, la reproduction est sexuée : un spermatozoïde et un ovocyte II s’unissent pour former un zygote. Les gonades produisent les gamètes et les hormones sexuelles.",
 defs:["Gonades : structures qui produisent les gamètes et maintiennent les caractères sexuels (testicules, ovaires).","Organes copulateurs : assurent le coït (pénis chez l’homme).","Voies génitales : transport des gamètes.","Glandes annexes : enrichissent le sperme (vésicules séminales, prostate, glandes de Cowper).","Glande mixte : à la fois exocrine et endocrine."],
 formules:["Testicule : tubes séminifères → spermatozoïdes (fonction exocrine)","Cellules de Leydig → testostérone (fonction endocrine)","Cellule de Sertoli : cellule nourricière","Maturation des spermatozoïdes : épididyme","Sperme = spermatozoïdes + liquides séminal et prostatique ; le fructose fournit l’énergie","Ovaire : cortex (follicules) et médulla (zone stérile)","Cryptorchidie : testicules non descendus, sperme sans spermatozoïdes"],
 exemple:["Le testicule libère des spermatozoïdes à l’extérieur : fonction exocrine.","Il libère aussi la testostérone dans le sang : fonction endocrine.","Il est donc une glande mixte."],
 exos:[{q:"Quel est le rôle des cellules de Leydig ?",c:"Elles produisent la testostérone, responsable de l’apparition et du maintien des caractères sexuels secondaires."},{q:"Où les spermatozoïdes achèvent-ils leur maturation ?",c:"Dans l’épididyme, où ils acquièrent leur mobilité et leur aptitude à féconder."}]},
{titre:"Reproduction 2 : gamétogenèse et puberté",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire la spermatogenèse et l’ovogenèse","Comparer les deux processus","Connaître les signes de la puberté"],
 resume:"La gamétogenèse regroupe les divisions et transformations cellulaires qui produisent les gamètes : spermatogenèse dans les testicules, ovogenèse dans les ovaires.",
 defs:["Spermatogenèse : formation des spermatozoïdes dans les tubes séminifères, en 4 phases.","Ovogenèse : formation de l’ovule, en 3 phases.","Spermiogenèse : transformation de la spermatide en spermatozoïde.","Atrésie : dégénérescence d’ovocytes, cause de la ménopause (vers 48 à 50 ans)."],
 formules:["Spermatogenèse : multiplication → accroissement → maturation (méiose) → différenciation","1 spermatocyte I (2n) → 4 spermatides (n) → 4 spermatozoïdes","Ovogenèse : multiplication → accroissement → maturation (pas de différenciation)","1 ovocyte I → 1 ovocyte II + 1er globule polaire ; la 2e division n’a lieu qu’en cas de fécondation","Spermatogenèse : continue, de la puberté à la mort ; ovogenèse : discontinue, blocages successifs","Divisions cytoplasmiques égales (mâle), inégales (femelle)","Puberté : fille 8 à 13 ans (règles, seins) ; garçon 10 à 14 ans (voix, poils, éjaculations)"],
 exemple:["Un spermatocyte I (2n) subit la méiose.","Première division : 2 spermatocytes II (n).","Deuxième division : 4 spermatides (n), puis 4 spermatozoïdes."],
 exos:[{q:"Pourquoi n’y a-t-il pas de phase de différenciation dans l’ovogenèse ?",c:"Parce que l’ovotide ne diffère de l’ovule ni par la forme ni par les chromosomes ; c’est l’ovocyte II qui est fécondé."},{q:"Combien de gamètes fonctionnels donne un ovocyte I ? Et un spermatocyte I ?",c:"Un ovocyte I donne un seul ovule. Un spermatocyte I donne 4 spermatozoïdes."}]},
{titre:"Reproduction 3 : cycle ovarien",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les stades du follicule","Situer les phases du cycle ovarien","Définir l’ovulation"],
 resume:"Chez la femme, les cycles sexuels (menstruels) se répètent en moyenne tous les 28 jours. Le cycle ovarien comporte la phase folliculaire, l’ovulation et la phase lutéale.",
 defs:["Follicule : ovocyte I entouré de cellules folliculaires ; il évolue du stade primordial au follicule mûr (De Graaf).","Ovulation : rupture du follicule mûr et libération de l’ovocyte II, bloqué en métaphase II.","Corps jaune : follicule rompu transformé par lutéinisation.","Folliculogenèse : passage d’un follicule primordial à un follicule mûr."],
 formules:["Stades : primordial → primaire → secondaire → tertiaire (cavité ou antrum) → mûr → rompu","Phase folliculaire : jours 1 à 13","Ovulation : jour 14 (cycle de 28 jours)","Phase lutéale : 14 jours, formation du corps jaune","Cycle ovarien : 1 ou 2 follicules évoluent par cycle","Seuls 400 à 450 ovocytes évoluent jusqu’à l’ovulation dans la vie d’une femme"],
 exemple:["Cycle de 28 jours.","Phase folliculaire : du jour 1 au jour 13.","Ovulation au jour 14, puis phase lutéale de 14 jours."],
 exos:[{q:"Que devient le follicule après l’ovulation ?",c:"Il se transforme en corps jaune par lutéinisation et évolue pendant toute la phase lutéale."},{q:"Pourquoi la réserve d’ovocytes diminue-t-elle avant la ménopause ?",c:"Beaucoup d’ovocytes dégénèrent (atrésie) dès avant la naissance, ce qui épuise progressivement le stock."}]},
{titre:"Reproduction des spermaphytes : fleur, pollen et ovule",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire une fleur bisexuée","Expliquer la formation du pollen et du sac embryonnaire","Distinguer les types de pollinisation"],
 resume:"Les spermaphytes sont les plantes à fleurs et à graines. On distingue les gymnospermes (graines nues, pin) et les angiospermes (graines dans un fruit), eux-mêmes monocotylédones ou dicotylédones.",
 defs:["Périanthe : calice (sépales) + corolle (pétales), organes protecteurs.","Androcée : ensemble des étamines (filet + anthère) ; gynécée : pistil (ovaire, style, stigmate).","Grain de pollen : gamétophyte mâle ; sac embryonnaire : gamétophyte femelle.","Pollinisation : transport du pollen de l’étamine au stigmate."],
 formules:["Anthère : 4 sacs polliniques","Cellule mère du pollen (2n) → méiose → 4 microspores (n) → grain de pollen à 2 cellules","Ovule : une macrospore sur 4 survit, 3 mitoses → 8 noyaux → sac embryonnaire","Autopollinisation (autogamie) : même fleur","Pollinisation croisée (hétérogamie) : autre fleur de la même espèce","Vent : anémophilie ; eau : hydrophilie ; insectes : entomophilie ; oiseaux : ornithophilie","Fécondation : germination du pollen, tube pollinique, double fécondation"],
 exemple:["Une cellule mère de pollen subit la méiose.","Elle donne 4 microspores haploïdes.","Chacune devient un grain de pollen avec une cellule végétative et une cellule reproductrice."],
 exos:[{q:"Pollinisation par des insectes : de quel type s’agit-il ?",c:"C’est une pollinisation croisée par un agent vivant : l’entomophilie."},{q:"Quelle différence entre gymnospermes et angiospermes ?",c:"Les gymnospermes (pin) ont des graines nues ; les angiospermes (hibiscus) ont leurs graines cachées dans un fruit."}]}
);
QUIZ["Terminale D|SVT|Reproduction 1 : appareils et gonades"]=[
 {d:"Facile",q:"Quelle hormone produisent les cellules de Leydig ?",o:["Progestérone","Testostérone","Œstrogènes","Insuline"],r:1,e:"Les cellules de Leydig produisent la testostérone."},
 {d:"Moyen",q:"Le testicule est une glande :",o:["Exocrine","Endocrine","Mixte","Aucune"],r:2,e:"Il libère des gamètes et des hormones."},
 {d:"Moyen",q:"La maturation des spermatozoïdes s’achève dans :",o:["L’épididyme","La prostate","L’urètre","La vessie"],r:0,e:"Ils y acquièrent mobilité et pouvoir fécondant."}];
QUIZ["Terminale D|SVT|Reproduction 2 : gamétogenèse et puberté"]=[
 {d:"Facile",q:"Un spermatocyte I donne :",o:["1 spermatozoïde","2 spermatozoïdes","4 spermatozoïdes","8 spermatozoïdes"],r:2,e:"La méiose donne 4 spermatides, puis 4 spermatozoïdes."},
 {d:"Moyen",q:"La phase de différenciation existe :",o:["Dans les deux","Seulement dans la spermatogenèse","Seulement dans l’ovogenèse","Dans aucune"],r:1,e:"Elle manque dans l’ovogenèse."},
 {d:"Moyen",q:"La 2e division de méiose de l’ovocyte II n’a lieu qu’en cas de :",o:["Ovulation","Fécondation","Ménopause","Puberté"],r:1,e:"Elle s’achève après la pénétration du spermatozoïde."}];
QUIZ["Terminale D|SVT|Reproduction 3 : cycle ovarien"]=[
 {d:"Facile",q:"Quand a lieu l’ovulation dans un cycle de 28 jours ?",o:["Jour 1","Jour 7","Jour 14","Jour 28"],r:2,e:"L’ovulation survient au 14e jour."},
 {d:"Moyen",q:"La phase lutéale dure :",o:["7 jours","14 jours","21 jours","28 jours"],r:1,e:"Elle est relativement constante : 14 jours."},
 {d:"Moyen",q:"Le corps jaune provient :",o:["De l’utérus","Du follicule rompu","Du spermatozoïde","De l’ovocyte II"],r:1,e:"Le follicule rompu se lutéinise."}];
QUIZ["Terminale D|SVT|Reproduction des spermaphytes : fleur, pollen et ovule"]=[
 {d:"Facile",q:"Le pistil est :",o:["L’organe mâle","L’organe femelle","Le calice","La corolle"],r:1,e:"Le pistil (gynécée) est l’organe reproducteur femelle."},
 {d:"Moyen",q:"Une cellule mère de pollen donne par méiose :",o:["2 microspores","4 microspores","8 microspores","1 microspore"],r:1,e:"La méiose donne 4 cellules haploïdes."},
 {d:"Moyen",q:"La pollinisation par le vent s’appelle :",o:["Entomophilie","Anémophilie","Hydrophilie","Ornithophilie"],r:1,e:"Anémophilie : pollinisation par le vent."}];

/* ===== SVT : suite reproduction ===== */
COURS["Terminale D|SVT"].push(
{titre:"Reproduction 4 : cycle utérin et hormones",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les transformations de l’utérus","Expliquer le rôle de la glaire cervicale","Relier hormones et cycle sexuel"],
 resume:"Les cycles ovarien, utérin et hormonal sont synchronisés. L’utérus se prépare chaque mois à accueillir un embryon ; sans fécondation, la muqueuse est éliminée : ce sont les règles.",
 defs:["Endomètre : muqueuse interne de l’utérus ; myomètre : muscle utérin externe.","Menstruation (règles) : élimination d’une partie de l’endomètre, en moyenne 4 jours ; le 1er jour des règles est le 1er jour du cycle.","Glaire cervicale : sécrétion du col de l’utérus, filtre pour les spermatozoïdes.","GnRH : hormone de l’hypothalamus qui stimule l’hypophyse."],
 formules:["Phase folliculaire : l’endomètre se reconstitue et s’épaissit","Phase lutéale : endomètre maximal (dentelle utérine), prêt pour la nidation","Sans fécondation : chute des hormones, puis règles","Glaire : dense en phase folliculaire, perméable à l’ovulation, imperméable en phase lutéale (progestérone)","Œstrogènes : sécrétés par les follicules, pic vers les jours 11 à 13","Progestérone : sécrétée par le corps jaune, maximum vers les jours 20 à 22","FSH : croissance des follicules ; LH : pic avant l’ovulation (décharge ovulante), formation du corps jaune","Cycle court < 28 jours ; moyen = 28 jours ; long > 28 jours"],
 exemple:["Cycle de 28 jours sans fécondation.","Jours 20 à 22 : progestérone maximale, endomètre prêt.","Vers le jour 28 : le corps jaune dégénère, les hormones chutent, les règles commencent."],
 exos:[{q:"Quel événement hormonal déclenche l’ovulation ?",c:"Le pic de LH, appelé décharge ovulante, juste avant l’ovulation."},{q:"Pourquoi la glaire est-elle imperméable en phase lutéale ?",c:"Sous l’action de la progestérone, elle devient dense et épaisse, ce qui bloque les spermatozoïdes."}]},
{titre:"Reproduction 5 : la fécondation",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les 6 étapes de la fécondation","Expliquer la détermination du sexe","Citer les obstacles à la fécondation et la PMA"],
 resume:"La fécondation est l’union d’un spermatozoïde et d’un ovocyte II. Elle a lieu dans le tiers supérieur d’une trompe de Fallope et donne un zygote diploïde (2n).",
 defs:["Capacitation : le spermatozoïde acquiert son pouvoir fécondant pendant son transit.","Réaction corticale : libération des granules corticaux, la zone pellucide devient imperméable aux autres spermatozoïdes (évite la polyspermie).","Pronucléi : noyaux mâle et femelle (n chromosomes chacun).","Caryogamie : fusion des pronucléi, formant l’œuf à 2n chromosomes.","PMA : procréation médicalement assistée (insémination artificielle, FIVETE)."],
 formules:["Étapes : rapprochement → pénétration → réaction corticale → pronucléi → caryogamie → 1re segmentation","L’acrosome libère des enzymes qui traversent la zone pellucide","Le spermatozoïde active l’ovocyte II : 2e globule polaire expulsé","Spermatozoïde X + ovule X → XX (fille) ; spermatozoïde Y + ovule X → XY (garçon)","Obstacles féminins (≈ 2/3) : troubles hormonaux, trompes obstruées, endométriose, glaire anormale","Obstacles masculins (≈ 1/3) : oligospermie, azoospermie, asthénospermie, tératospermie","Insémination artificielle : dépôt de spermatozoïdes dans l’utérus","FIVETE : fécondation en laboratoire puis transfert de l’embryon"],
 exemple:["Un spermatozoïde Y fusionne avec un ovule X.","L’œuf obtenu est XY.","Il donnera un enfant de sexe masculin."],
 exos:[{q:"Pourquoi un seul spermatozoïde féconde-t-il l’ovocyte ?",c:"La réaction corticale rend la zone pellucide imperméable aux autres spermatozoïdes : cela évite la polyspermie."},{q:"Définir l’azoospermie.",c:"C’est l’absence totale de spermatozoïdes dans le sperme."}]},
{titre:"Spermaphytes 2 : fécondation, graine et germination",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire la double fécondation","Expliquer la formation de la graine et du fruit","Citer les conditions de la germination"],
 resume:"Chez les angiospermes, le grain de pollen germe sur le stigmate. Le tube pollinique entre dans l’ovule par le micropyle et libère deux gamètes mâles : c’est la double fécondation.",
 defs:["Tube pollinique : émis par le grain de pollen, il atteint le sac embryonnaire.","Double fécondation : formation d’un œuf principal (2n) et d’un œuf accessoire (3n).","Plantule : embryon formé de radicule, tigelle, gemmule et cotylédon(s).","Germination : passage de la vie ralentie à la vie active."],
 formules:["1er anthérozoïde + oosphère → œuf principal (2n) → embryon","2e anthérozoïde + 2 noyaux centraux → œuf accessoire (3n) → albumen","Ovule fécondé → graine ; ovaire → fruit","Graine à albumen : blé, ricin ; sans albumen : haricot","Conditions externes : eau, température, oxygène (lumière selon l’espèce)","Conditions internes : graine saine, mûre, pas trop vieille","Germination : hydratation, enzymes (amylase), respiration intense, mitoses"],
 exemple:["Le tube pollinique libère deux anthérozoïdes.","L’un féconde l’oosphère : œuf principal 2n.","L’autre fusionne avec les 2 noyaux centraux : œuf accessoire 3n."],
 exos:[{q:"Que devient l’ovaire après la fécondation ?",c:"L’ovaire grossit et devient le fruit ; l’ovule fécondé devient la graine."},{q:"Citez les conditions externes de la germination.",c:"La présence d’eau, une température favorable, l’oxygène et, selon les espèces, la lumière ou l’obscurité."}]}
);
QUIZ["Terminale D|SVT|Reproduction 4 : cycle utérin et hormones"]=[
 {d:"Facile",q:"Les règles correspondent à :",o:["La ponte ovulaire","L’élimination d’une partie de l’endomètre","La fécondation","La nidation"],r:1,e:"Sans fécondation, l’endomètre se détruit en partie."},
 {d:"Moyen",q:"Quelle hormone déclenche l’ovulation ?",o:["Le pic de LH","La FSH seule","La progestérone","La testostérone"],r:0,e:"Le pic de LH est la décharge ovulante."},
 {d:"Moyen",q:"La glaire cervicale est imperméable aux spermatozoïdes sous l’action de :",o:["La LH","L’œstradiol","La progestérone","La GnRH"],r:2,e:"La progestérone rend la glaire dense et épaisse."}];
QUIZ["Terminale D|SVT|Reproduction 5 : la fécondation"]=[
 {d:"Facile",q:"Où a lieu la fécondation ?",o:["Dans le vagin","Dans une trompe de Fallope","Dans l’ovaire","Dans l’utérus"],r:1,e:"Dans le tiers supérieur de la trompe."},
 {d:"Moyen",q:"Spermatozoïde Y + ovule X donne :",o:["XX","XY","YY","X0"],r:1,e:"L’œuf XY donne un garçon."},
 {d:"Moyen",q:"L’azoospermie est :",o:["Un excès de spermatozoïdes","L’absence de spermatozoïdes","Un défaut de mobilité","Un taux élevé de spermatozoïdes anormaux"],r:1,e:"Azoospermie = absence totale de spermatozoïdes."}];
QUIZ["Terminale D|SVT|Spermaphytes 2 : fécondation, graine et germination"]=[
 {d:"Facile",q:"Après la fécondation, l’ovule devient :",o:["Le fruit","La graine","La fleur","Le pollen"],r:1,e:"L’ovule fécondé forme la graine ; l’ovaire forme le fruit."},
 {d:"Moyen",q:"L’œuf accessoire est :",o:["Diploïde","Triploïde","Haploïde","Tétraploïde"],r:1,e:"Un anthérozoïde (n) + 2 noyaux centraux (n + n) = 3n."},
 {d:"Moyen",q:"Quelle condition n’est pas externe pour la germination ?",o:["L’eau","L’oxygène","La graine saine","La température"],r:2,e:"Une graine saine est une condition interne."}];

/* ===== SVT : Génétique ===== */
COURS["Terminale D|SVT"].push(
{titre:"Génétique 1 : vocabulaire et lois de Mendel",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Maîtriser le vocabulaire de la génétique","Énoncer les lois de Mendel","Connaître les proportions des croisements"],
 resume:"La génétique est la science de l’hérédité et de la variation. Pour étudier la transmission des caractères, on croise des individus de race pure et on analyse leur descendance sur plusieurs générations.",
 defs:["Gène : portion d’ADN responsable d’un caractère héréditaire ; locus : sa position sur le chromosome.","Allèle : forme d’expression d’un gène.","Génotype : ensemble des allèles ; phénotype : aspect extérieur.","Homozygote : deux allèles identiques ; hétérozygote : deux allèles différents.","Allèle dominant : s’exprime chez l’hybride F1 ; récessif : ne s’exprime pas en F1.","F1 : première génération (parents de race pure) ; F2 : croisement des hybrides de F1.","Test-cross : croisement d’un hybride avec un parent récessif."],
 formules:["1re loi : uniformité des hybrides de la F1 (parents homozygotes)","2e loi : ségrégation indépendante des allèles lors de la gamétogenèse","Monohybridisme, F2 : 3/4 et 1/4","Monohybridisme, test-cross : 1/2 et 1/2","Dihybridisme, F2 : 9/16 ; 3/16 ; 3/16 ; 1/16","Dihybridisme, test-cross : 1/4 ; 1/4 ; 1/4 ; 1/4","Tout test-cross est un back-cross, mais l’inverse est faux"],
 exemple:["Croisement de deux hétérozygotes Aa × Aa (dominance absolue).","Gamètes : A ou a de chaque côté.","F2 : 3/4 de phénotype dominant et 1/4 de phénotype récessif."],
 exos:[{q:"Quelle proportion donne un test-cross en monohybridisme ?",c:"On croise un hétérozygote Aa avec un récessif aa : 1/2 Aa et 1/2 aa, soit 1/2 de chaque phénotype."},{q:"Que signifie « race pure » ?",c:"Un individu de race pure est homozygote : il transmet son caractère sans modification de génération en génération."}]},
{titre:"Génétique 2 : exceptions aux lois de Mendel",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Reconnaître codominance, gène létal, épistasie, complémentarité","Distinguer liaison au sexe et linkage","Utiliser les proportions caractéristiques"],
 resume:"Certains résultats s’écartent des proportions de Mendel. Chaque cas se reconnaît à des proportions particulières en F2.",
 defs:["Codominance : chez l’hétérozygote, les deux allèles s’expriment pleinement.","Gène létal : provoque la mort à l’état homozygote.","Épistasie : un gène conditionne l’expression d’un autre gène non allélique.","Complémentarité : deux gènes non alléliques sont nécessaires pour exprimer un caractère.","Linkage : deux gènes liés sur le même chromosome, séparés seulement par crossing-over.","Gonosomes : chromosomes sexuels (XX femelle, XY mâle)."],
 formules:["Codominance : F2 = 1/4 ; 1/2 ; 1/4","Gène létal : F2 = 2/3 et 1/3","Épistasie dominante : 12/16 ; 3/16 ; 1/16","Épistasie récessive : 9/16 ; 4/16 ; 3/16","Complémentarité dominante : 9/16 et 7/16","Gène lié à X : chassé-croisé, ségrégation selon le sexe, croisements réciproques différents","Gène lié à Y : seuls les mâles portent le caractère","Linkage : gamètes parentaux (1 − P)/2 chacun ; recombinés P/2 chacun","%R = (gamètes recombinés / total) × 100"],
 exemple:["Fleurs blanches × fleurs rouges : F1 toutes roses.","F2 : 32 blanches, 36 rouges, 68 roses, soit environ 1/4, 1/4 et 1/2.","Conclusion : codominance ; la F1 est hétérozygote (rose)."],
 exos:[{q:"Quelles proportions attend-on en F2 avec un gène létal ?",c:"Les proportions 3/4 et 1/4 deviennent 2/3 et 1/3, car les homozygotes pour le gène létal meurent."},{q:"En F2, on obtient 9/16, 4/16 et 3/16 : de quel cas s’agit-il ?",c:"D’une épistasie récessive : trois phénotypes au lieu de quatre."}]},
{titre:"Génétique 3 : hérédité humaine et groupes sanguins",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Lire un arbre généalogique","Déterminer dominance et localisation d’un gène","Connaître le système ABO"],
 resume:"Chez l’Homme, on ne peut pas diriger les croisements : on étudie la transmission des caractères à l’aide de l’arbre généalogique (pedigree).",
 defs:["Arbre généalogique : représentation conventionnelle des liens de parenté dans une famille.","Anomalie récessive : l’individu atteint a des parents sains.","Anomalie dominante : toutes les générations sont touchées, tout malade a un parent malade.","Système ABO : trois allèles A, B, O ; A et B sont codominants et dominent O."],
 formules:["Gène sur Y : le père malade transmet l’anomalie à tous ses fils","Gène récessif sur X : touche surtout les garçons, ségrégation selon le sexe","Gène dominant sur X : chassé-croisé quand le père est atteint","Gène autosomal : pas de ségrégation selon le sexe","Groupe A : antigène A, anticorps anti-B","Groupe B : antigène B, anticorps anti-A","Groupe AB : antigènes A et B, aucun anticorps","Groupe O : aucun antigène, anticorps anti-A et anti-B"],
 exemple:["Deux parents sains ont un garçon malade.","L’anomalie apparaît chez un enfant dont les parents sont sains.","Donc l’allèle responsable est récessif."],
 exos:[{q:"Quels sont les génotypes possibles du groupe sanguin A ?",c:"A//A ou A//O, car A domine O."},{q:"Pourquoi le groupe AB n’a-t-il aucun anticorps ?",c:"Il possède les antigènes A et B sur ses hématies : il ne peut donc pas fabriquer d’anticorps anti-A ni anti-B."}]}
);
QUIZ["Terminale D|SVT|Génétique 1 : vocabulaire et lois de Mendel"]=[
 {d:"Facile",q:"Un individu hétérozygote possède :",o:["Deux allèles identiques","Deux allèles différents","Un seul allèle","Trois allèles"],r:1,e:"Hétérozygote : allèles différents au même locus."},
 {d:"Moyen",q:"La F2 d’un monohybridisme (dominance absolue) donne :",o:["1/2 et 1/2","3/4 et 1/4","9/16 et 7/16","100 %"],r:1,e:"3/4 de phénotype dominant, 1/4 de récessif."},
 {d:"Moyen",q:"Un test-cross en dihybridisme donne :",o:["9/16 ; 3/16 ; 3/16 ; 1/16","1/4 ; 1/4 ; 1/4 ; 1/4","3/4 ; 1/4","12/16 ; 3/16 ; 1/16"],r:1,e:"Quatre phénotypes en proportions égales."}];
QUIZ["Terminale D|SVT|Génétique 2 : exceptions aux lois de Mendel"]=[
 {d:"Facile",q:"La codominance donne en F2 :",o:["3/4 et 1/4","1/4 ; 1/2 ; 1/4","2/3 et 1/3","9/16 et 7/16"],r:1,e:"Trois phénotypes : 1/4, 1/2 et 1/4."},
 {d:"Moyen",q:"Avec un gène létal, la F2 donne :",o:["3/4 et 1/4","1/2 et 1/2","2/3 et 1/3","9/16 et 7/16"],r:2,e:"Les homozygotes létaux meurent."},
 {d:"Moyen",q:"Les proportions 9/16 et 7/16 caractérisent :",o:["L’épistasie dominante","La complémentarité dominante","La codominance","Le gène létal"],r:1,e:"C’est la complémentarité dominante."}];
QUIZ["Terminale D|SVT|Génétique 3 : hérédité humaine et groupes sanguins"]=[
 {d:"Facile",q:"Deux parents sains ont un enfant malade : l’allèle est :",o:["Dominant","Récessif","Lié à Y","Létal"],r:1,e:"Un caractère qui apparaît chez l’enfant sans être chez les parents est récessif."},
 {d:"Moyen",q:"Un gène lié à Y est transmis :",o:["À toutes les filles","À tous les fils du père malade","Aux deux sexes","Seulement par la mère"],r:1,e:"Le père malade transmet l’anomalie à tous ses fils."},
 {d:"Moyen",q:"Le groupe O possède :",o:["Antigène A","Antigène B","Aucun antigène","Les antigènes A et B"],r:2,e:"Le groupe O n’a ni antigène A ni antigène B."}];

/* ===== SVT : Immunologie ===== */
COURS["Terminale D|SVT"].push(
{titre:"Immunologie 1 : cellules et organes de l’immunité",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Distinguer les cellules immunitaires","Définir le soi et le non-soi","Situer les organes lymphoïdes"],
 resume:"L’immunité est la capacité de l’organisme à lutter contre les agents infectieux (antigènes). Elle repose sur des cellules, des organes lymphoïdes et des molécules.",
 defs:["Antigène : élément étranger qui déclenche une réaction immunitaire.","Soi : constituants de l’organisme tolérés ; non-soi : éléments étrangers.","CMH ou HLA : glycoprotéines de la membrane des cellules à noyau, marqueurs du soi.","Immunocompétence : capacité à distinguer le non-soi du soi pour l’éliminer.","Organe lymphoïde : lieu de naissance, maturation ou stockage des cellules immunitaires."],
 formules:["Mononucléaires : monocytes, macrophages, lymphocytes","Polynucléaires (granulocytes) : noyau polylobé, phagocytose des bactéries","LB → plasmocytes, sécréteurs d’anticorps","LT4 : auxiliaires ; LT8 → lymphocytes T cytotoxiques","Cellules souches de la moelle osseuse : lignées lymphoïde et myéloïde","Organes centraux : moelle osseuse (maturation des LB), thymus (maturation des LT)","Organes périphériques : ganglions, rate, amygdales, plaques de Peyer","Hématies : marqueurs mineurs appelés agglutinogènes"],
 exemple:["Un lymphocyte naît dans la moelle osseuse.","Il migre dans le thymus : il s’agit d’un lymphocyte T.","Il y acquiert l’immunocompétence."],
 exos:[{q:"Quelle différence entre organes lymphoïdes centraux et périphériques ?",c:"Les centraux (moelle osseuse, thymus) produisent et font mûrir les lymphocytes ; dans les périphériques (ganglions, rate…), les lymphocytes rencontrent les antigènes et se multiplient."},{q:"Quel est le rôle des macrophages ?",c:"Ils phagocytent les antigènes, puis en présentent des fragments aux lymphocytes : ce sont des cellules présentatrices de l’antigène."}]},
{titre:"Immunologie 2 : réponse immunitaire non spécifique",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Citer les barrières naturelles","Décrire la réaction inflammatoire et la phagocytose","Expliquer interférons et complément"],
 resume:"La réponse non spécifique (innée) est immédiate et identique quel que soit l’antigène. Elle comprend les barrières naturelles et les barrières internes.",
 defs:["Barrières anatomiques : peau et muqueuses ; barrières chimiques : sueur, larmes, mucus.","Inflammation : premier signe visible d’une infection.","Phagocytose : ingestion et digestion des antigènes par les phagocytes.","Interférons : protéines sécrétées par une cellule infectée par un virus.","Complément : système d’environ vingt protéines plasmatiques activées lors d’une infection."],
 formules:["Inflammation : rougeur et chaleur (vasodilatation), gonflement (diapédèse), douleur","Phagocytose : adhésion → capture → ingestion → digestion → rejet des déchets","Phagocytes : polynucléaires et macrophages (enzymes des lysosomes)","Pus : débris de polynucléaires et de microbes","Interférons : cellules voisines produisent des protéines antivirales","Complément : lyse de l’antigène, amplification de l’inflammation, aide aux phagocytes"],
 exemple:["Une blessure laisse passer des microbes.","Les capillaires se dilatent : rougeur et chaleur.","Les globules blancs traversent la paroi (diapédèse) et phagocytent les microbes."],
 exos:[{q:"Citez les 4 signes de l’inflammation et leur cause.",c:"Rougeur et chaleur (vasodilatation), gonflement (fuite de plasma et de globules blancs), douleur (toxines qui stimulent les terminaisons nerveuses)."},{q:"Comment les interférons protègent-ils contre les virus ?",c:"Ils se fixent sur les cellules voisines, qui produisent alors des protéines antivirales empêchant la multiplication du virus."}]},
{titre:"Immunologie 3 : réponse immunitaire spécifique",auteur:"Josué Moudiongui",ft:"À retenir",
 objectifs:["Décrire les trois phases de la réponse spécifique","Expliquer la sélection clonale","Interpréter les expériences sur la vaccination"],
 resume:"La réponse spécifique (adaptative) vise un antigène précis. Elle suit la réponse non spécifique et se déroule en trois phases : induction, amplification, phase effectrice (humorale ou cellulaire).",
 defs:["Sélection clonale : seuls les lymphocytes dont le récepteur correspond à l’antigène sont retenus.","Multiplication clonale : division des lymphocytes sélectionnés.","Interleukines : protéines sécrétées par les LT4 qui contrôlent la multiplication des lymphocytes.","Anatoxine : toxine modifiée, inoffensive mais immunisante."],
 formules:["Phase d’induction : dans les organes lymphoïdes périphériques, reconnaissance de l’antigène","Phase d’amplification : multiplication et différenciation des lymphocytes","LB → plasmocytes (anticorps circulants)","LT8 → lymphocytes T cytolytiques","LT4 → lymphocytes T auxiliaires (interleukines)","Phase effectrice : médiation humorale (anticorps) ou cellulaire (LTc)","Une immunité acquise est spécifique : l’anatoxine tétanique ne protège pas contre la toxine diphtérique"],
 exemple:["Souris B : anatoxine tétanique, puis toxine tétanique 15 jours plus tard : elle survit.","Souris C : anatoxine tétanique, puis toxine diphtérique : elle meurt.","L’immunité acquise est donc spécifique (principe de la vaccination)."],
 exos:[{q:"Pourquoi la souris qui a reçu l’anatoxine tétanique survit-elle à la toxine tétanique ?",c:"L’anatoxine lui a fait acquérir une immunité spécifique : ses défenses neutralisent la toxine tétanique."},{q:"Que se passe-t-il pendant la phase d’amplification ?",c:"Les lymphocytes sélectionnés se multiplient (clones) et se différencient en cellules effectrices : plasmocytes, LT cytolytiques et LT auxiliaires."}]}
);
QUIZ["Terminale D|SVT|Immunologie 1 : cellules et organes de l’immunité"]=[
 {d:"Facile",q:"Où les lymphocytes T mûrissent-ils ?",o:["Dans le thymus","Dans la rate","Dans le foie adulte","Dans l’intestin"],r:0,e:"Les LT acquièrent leur maturité dans le thymus."},
 {d:"Moyen",q:"Les LB se transforment en :",o:["Macrophages","Plasmocytes","LT4","Granulocytes"],r:1,e:"Les plasmocytes sécrètent les anticorps."},
 {d:"Moyen",q:"Les marqueurs du soi portés par les cellules à noyau sont :",o:["Les agglutinogènes","Le CMH ou HLA","Les interférons","Les anticorps"],r:1,e:"Le CMH (HLA) définit l’identité immunologique."}];
QUIZ["Terminale D|SVT|Immunologie 2 : réponse immunitaire non spécifique"]=[
 {d:"Facile",q:"Quel est le premier signe visible d’une infection ?",o:["La fièvre seule","L’inflammation","Les anticorps","Le pus"],r:1,e:"L’inflammation est le premier signe visible."},
 {d:"Moyen",q:"Les interférons agissent contre :",o:["Les bactéries","Les virus","Les parasites","Les cancers uniquement"],r:1,e:"Ils protègent les cellules voisines contre les virus."},
 {d:"Moyen",q:"Quelle étape de la phagocytose vient juste après la capture ?",o:["Le rejet","L’ingestion","La digestion","L’adhésion"],r:1,e:"Ordre : adhésion, capture, ingestion, digestion, rejet."}];
QUIZ["Terminale D|SVT|Immunologie 3 : réponse immunitaire spécifique"]=[
 {d:"Facile",q:"La phase d’induction a lieu dans :",o:["Les organes lymphoïdes périphériques","Le cœur","Le foie","La peau"],r:0,e:"C’est là que les lymphocytes rencontrent l’antigène."},
 {d:"Moyen",q:"Les LT4 sécrètent :",o:["Des anticorps","Des interleukines","Du complément","Du pus"],r:1,e:"Les interleukines contrôlent la multiplication des lymphocytes."},
 {d:"Moyen",q:"L’anatoxine tétanique protège contre :",o:["La toxine tétanique seulement","Toutes les toxines","La toxine diphtérique","Les virus"],r:0,e:"L’immunité acquise est spécifique."}];

/* ===== PHYSIQUE-CHIMIE Terminale (BAC Plus 2017, Y. N. Bemba et Le-Sage Kif) ===== */
COURS["Terminale D|Physique-Chimie"]=[
{titre:"Mécanique 1 : incertitudes sur les grandeurs physiques",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Distinguer valeur approchée et valeur exacte","Définir erreur et incertitude absolues","Présenter correctement un résultat de mesure"],
 resume:"Mesurer une grandeur, c’est la comparer à une unité. Plusieurs mesures donnent des valeurs légèrement différentes : le résultat n’est qu’une valeur approchée, jamais la valeur exacte.",
 defs:["Grandeur physique : tout ce qui peut prendre une valeur déterminée dans des conditions bien définies.","Valeur approchée : résultat de la mesure ; on prend la moyenne si on fait plusieurs mesures.","Valeur exacte : valeur réelle, jamais connue avec certitude.","Erreur absolue : écart entre valeur approchée et valeur exacte ; elle peut être positive ou négative.","Incertitude absolue : limite supérieure de l’erreur absolue ; nombre positif, avec l’unité.","Erreurs systématiques : dues à des instruments ou méthodes imparfaits ; accidentelles : dues à l’opérateur."],
 formules:["Valeur approchée : a = (a₁ + a₂ + … + aₙ) / n","Incertitude relative = ΔA / a (sans unité)","Résultat : A = a ± ΔA, avec l’unité","Encadrement : a − ΔA ≤ A ≤ a + ΔA","Plus ΔA / a est petit, plus la mesure est précise"],
 exemple:["Trois mesures : 12,1 cm ; 12,3 cm ; 12,2 cm.","Moyenne : 12,2 cm. On estime ΔA = 0,1 cm.","Résultat : A = 12,2 ± 0,1 cm ; incertitude relative = 0,1 / 12,2 ≈ 0,8 %."],
 exos:[{q:"Quatre mesures de masse : 50,2 g ; 50,4 g ; 50,3 g ; 50,1 g. Calculer la valeur approchée.",c:"a = (50,2 + 50,4 + 50,3 + 50,1) / 4 = 201,0 / 4 = 50,25 g."},{q:"On mesure U = 20,0 ± 0,5 V. Calculer l’incertitude relative.",c:"ΔU / U = 0,5 / 20,0 = 0,025, soit 2,5 %."}]},
{titre:"Mécanique 2 : cinématique du point (notions et vecteurs)",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Définir référentiel, repère et trajectoire","Exprimer vecteurs position, vitesse et accélération","Utiliser la base de Frenet"],
 resume:"La cinématique étudie les mouvements en fonction du temps, indépendamment de leurs causes. Le vecteur vitesse est la dérivée du vecteur position ; le vecteur accélération est la dérivée du vecteur vitesse.",
 defs:["Référentiel : objet à partir duquel on étudie le mouvement (terrestre, géocentrique, de Copernic).","Repère : référentiel mathématique (origine et axes orientés).","Trajectoire : ensemble des positions successives du mobile.","Équation horaire : équation qui dépend du temps (x(t), y(t), s(t)).","Équation de la trajectoire : relation entre x, y, z, indépendante du temps.","Abscisse curviligne : mesure de l’arc décrit sur la trajectoire."],
 formules:["Position : OM = x·i + y·j + z·k","Vitesse : v = d(OM)/dt, de composantes (ẋ ; ẏ ; ż)","‖v‖ = √(ẋ² + ẏ² + ż²), en m/s","1 km/h = 1/3,6 m/s","Accélération : a = dv/dt = d²(OM)/dt², de composantes (ẍ ; ÿ ; z̈)","‖a‖ = √(ẍ² + ÿ² + z̈²), en m/s²","Le vecteur vitesse est toujours tangent à la trajectoire","Base de Frenet : a = aτ·τ + aN·n, avec aτ = dv/dt et aN = v² / R"],
 exemple:["Un mobile a pour équations x(t) = 2t et y(t) = 4t².","On élimine t : t = x/2, donc y = x² (trajectoire parabolique).","Vitesse : (2 ; 8t). Accélération : (0 ; 8) m/s²."],
 exos:[{q:"x(t) = 3t + 1 et y(t) = 2t. Calculer le module de la vitesse.",c:"v = (3 ; 2), donc ‖v‖ = √(9 + 4) = √13 ≈ 3,6 m/s."},{q:"Convertir 72 km/h en m/s.",c:"72 / 3,6 = 20 m/s."}]},
{titre:"Mécanique 3 : mouvements rectilignes",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Distinguer MRU et MRUV","Utiliser les équations horaires","Reconnaître mouvement accéléré et retardé"],
 resume:"Un mouvement est rectiligne si sa trajectoire est une droite (voiture sur route droite, chute libre). On l’étudie sur un axe x’Ox porté par la trajectoire.",
 defs:["MRU (uniforme) : accélération nulle, vitesse constante.","MRUV (uniformément varié) : accélération constante non nulle.","Mouvement accéléré : a et v de même signe ; retardé : a et v de signes contraires."],
 formules:["MRU : x(t) = v·t + x₀","MRUV : v(t) = a·t + v₀","MRUV : x(t) = ½·a·t² + v₀·t + x₀","Relation indépendante du temps : v² − v₀² = 2a(x − x₀)","a = 0 : MRU ; a constante ≠ 0 : MRUV"],
 exemple:["Un mobile part du repos avec a = 2 m/s² (x₀ = 0).","v(t) = 2t et x(t) = t².","À t = 5 s : v = 10 m/s et x = 25 m."],
 exos:[{q:"Une voiture démarre (v₀ = 0) avec a = 3 m/s². Quelle distance parcourt-elle pour atteindre 12 m/s ?",c:"v² = 2ad donne 144 = 2 × 3 × d, donc d = 24 m."},{q:"x(t) = 2t² − 4t + 1. Quelle est la nature du mouvement ? À quel instant v s’annule-t-elle ?",c:"v(t) = 4t − 4 et a = 4 m/s² (constante) : mouvement rectiligne uniformément varié. v = 0 à t = 1 s."},{q:"Un autobus atteint 108 km/h (30 m/s) après 300 m, puis garde cette vitesse. Calculer l’accélération, l’équation horaire de la 1re phase, la durée de cette phase et l’équation de la 2e phase.",c:"1re phase : v² = 2ad donne 900 = 600a, soit a = 1,5 m/s². Équation : x = 0,75t². Fin de phase : t = v/a = 20 s (x = 300 m). 2e phase : x = 30t + x₀ avec x(20) = 300, donc x = 30t − 300."}]}
];
QUIZ["Terminale D|Physique-Chimie|Mécanique 1 : incertitudes sur les grandeurs physiques"]=[
 {d:"Facile",q:"Si on répète une mesure, la valeur approchée est :",o:["La plus grande valeur","La moyenne des valeurs","La plus petite valeur","La dernière valeur"],r:1,e:"On prend la moyenne des mesures."},
 {d:"Moyen",q:"L’incertitude absolue est :",o:["Toujours négative","La limite supérieure de l’erreur absolue","Sans unité","Égale à la valeur exacte"],r:1,e:"C’est un nombre positif, avec l’unité."},
 {d:"Moyen",q:"U = 20,0 ± 0,5 V : l’incertitude relative vaut :",o:["0,5 V","2,5 %","25 %","10 %"],r:1,e:"0,5 / 20 = 0,025 = 2,5 %."}];
QUIZ["Terminale D|Physique-Chimie|Mécanique 2 : cinématique du point (notions et vecteurs)"]=[
 {d:"Facile",q:"Le vecteur vitesse est :",o:["Perpendiculaire à la trajectoire","Tangent à la trajectoire","Nul","Toujours vertical"],r:1,e:"Il est tangent à la trajectoire."},
 {d:"Facile",q:"72 km/h correspondent à :",o:["7,2 m/s","20 m/s","72 m/s","260 m/s"],r:1,e:"72 / 3,6 = 20 m/s."},
 {d:"Moyen",q:"Le vecteur accélération est :",o:["La dérivée du vecteur position","La dérivée du vecteur vitesse","L’intégrale de la vitesse","La trajectoire"],r:1,e:"a = dv/dt."},
 {d:"Moyen",q:"Dans la base de Frenet, la composante normale vaut :",o:["dv/dt","v²/R","v·R","R/v²"],r:1,e:"aN = v² / R."}];
QUIZ["Terminale D|Physique-Chimie|Mécanique 3 : mouvements rectilignes"]=[
 {d:"Facile",q:"Dans un MRU, l’accélération est :",o:["Constante non nulle","Nulle","Variable","Négative"],r:1,e:"MRU : vitesse constante, donc a = 0."},
 {d:"Moyen",q:"Départ du repos avec a = 2 m/s² : la vitesse à t = 5 s vaut :",o:["5 m/s","10 m/s","25 m/s","2,5 m/s"],r:1,e:"v = a·t = 2 × 5 = 10 m/s."},
 {d:"Moyen",q:"Un mouvement est retardé quand :",o:["a et v ont le même signe","a et v ont des signes contraires","a = 0","v = 0 toujours"],r:1,e:"L’accélération s’oppose à la vitesse."},
 {d:"Moyen",q:"x(t) = 2t² − 4t + 1 : la vitesse s’annule à :",o:["t = 0","t = 1 s","t = 2 s","jamais"],r:1,e:"v = 4t − 4 = 0 donne t = 1 s."}];

/* ===== PHYSIQUE-CHIMIE : fin de la cinématique ===== */
COURS["Terminale D|Physique-Chimie"].push(
{titre:"Mécanique 4 : mouvement circulaire uniforme (MCU)",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Repérer un mobile sur un cercle","Relier grandeurs linéaires et angulaires","Exprimer l’accélération centripète"],
 resume:"Un mouvement est circulaire quand la trajectoire est un cercle (hélice, tourne-disque). On repère le mobile par son abscisse curviligne s(t) ou son abscisse angulaire θ(t).",
 defs:["Abscisse angulaire θ : angle en radians entre la position origine et la position du mobile.","Vitesse angulaire ω = dθ/dt, en rad/s.","MCU : accélération angulaire nulle, ω constante.","Accélération centripète : dirigée vers le centre du cercle."],
 formules:["s = R·θ (θ en radians)","Vitesse linéaire : v = R·ω","MCU : θ(t) = ω·t + θ₀","ω = 2π·N (N en tr/s) ; ω = 2π / T","Angle balayé pour n tours : θ = 2π·n","aτ = R·θ̈ = 0 en MCU","aN = v² / R = R·ω² (centripète)","Équation de la trajectoire : x² + y² = R²"],
 exemple:["Une roue de rayon R = 0,5 m tourne à N = 2 tr/s.","ω = 2π × 2 = 4π ≈ 12,6 rad/s.","v = R·ω ≈ 6,28 m/s ; aN = R·ω² ≈ 79 m/s²."],
 exos:[{q:"Un mobile tourne à ω = 10 rad/s sur un cercle de rayon 0,2 m. Calculer sa vitesse et son accélération.",c:"v = R·ω = 0,2 × 10 = 2 m/s. aN = R·ω² = 0,2 × 100 = 20 m/s², dirigée vers le centre."},{q:"Quelle est la période d’un MCU de vitesse angulaire 2π rad/s ?",c:"T = 2π / ω = 1 s."}]},
{titre:"Mécanique 5 : mouvement circulaire uniformément varié (MCUV)",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Utiliser les équations du MCUV","Distinguer mouvement accéléré et retardé","Calculer angle, durée et nombre de tours"],
 resume:"Dans un MCUV, l’accélération angulaire θ̈ est constante et non nulle. La vitesse angulaire varie linéairement avec le temps.",
 defs:["Accélération angulaire θ̈, en rad/s².","Mouvement accéléré : θ̈ et ω de même signe ; retardé : de signes contraires."],
 formules:["ω(t) = θ̈·t + ω₀","θ(t) = ½·θ̈·t² + ω₀·t + θ₀","Relation indépendante du temps : ω² − ω₀² = 2·θ̈·(θ − θ₀)","Composante tangentielle : aτ = R·θ̈","Composante normale : aN = R·ω²","Nombre de tours : n = θ / 2π"],
 exemple:["Un disque part du repos (ω₀ = 0) avec θ̈ = 2 rad/s².","ω(t) = 2t et θ(t) = t².","À t = 3 s : ω = 6 rad/s et θ = 9 rad."],
 exos:[{q:"Un disque initialement au repos atteint 8 rad/s avec θ̈ = 2,5 rad/s². Calculer l’angle balayé, la durée et le nombre de tours.",c:"ω² = 2·θ̈·θ donne 64 = 5θ, soit θ = 12,8 rad. Durée : t = ω / θ̈ = 3,2 s. Nombre de tours : 12,8 / 2π ≈ 2,04 tours."},{q:"Dans quel cas un mouvement circulaire est-il retardé ?",c:"Quand θ̈ et ω ont des signes contraires : la vitesse angulaire diminue."}]},
{titre:"Mécanique 6 : mouvement sinusoïdal",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Écrire l’équation horaire sinusoïdale","Calculer période, vitesse et accélération","Reconnaître l’équation différentielle"],
 resume:"Un mouvement est sinusoïdal quand son équation horaire est une fonction sinusoïdale du temps (masse au bout d’un ressort, balancier d’horloge). Il peut être rectiligne (MRS) ou de rotation (MSR).",
 defs:["Élongation x(t) : position du mobile par rapport à l’origine.","Amplitude Xm : élongation maximale.","Phase (ωt + φ) ; pulsation ω en rad/s ; phase initiale φ.","Période T : durée au bout de laquelle le mouvement se reproduit."],
 formules:["x(t) = Xm·cos(ωt + φ)","v(t) = −Xm·ω·sin(ωt + φ)","a(t) = −Xm·ω²·cos(ωt + φ) = −ω²·x","Équation différentielle : ẍ + ω²·x = 0","T = 2π / ω ; fréquence f = 1 / T","Vitesse maximale : Xm·ω ; accélération maximale : Xm·ω²","MSR : mêmes expressions avec θ(t) = θm·cos(ωt + φ)","Xm et φ se déterminent avec les conditions initiales"],
 exemple:["Un mobile a pour équation x(t) = 0,05·cos(10π·t) (en m).","Amplitude 0,05 m ; ω = 10π rad/s ; T = 2π / 10π = 0,2 s.","Vitesse maximale : 0,05 × 10π ≈ 1,57 m/s."],
 exos:[{q:"Pour x(t) = 0,05·cos(10π·t), calculer l’accélération maximale.",c:"a_max = Xm·ω² = 0,05 × (10π)² ≈ 49,3 m/s²."},{q:"Montrer que x(t) = Xm·cos(ωt + φ) vérifie ẍ + ω²·x = 0.",c:"On dérive deux fois : ẍ = −ω²·Xm·cos(ωt + φ) = −ω²·x, donc ẍ + ω²·x = 0."}]}
);
QUIZ["Terminale D|Physique-Chimie|Mécanique 4 : mouvement circulaire uniforme (MCU)"]=[
 {d:"Facile",q:"Dans un MCU, la vitesse angulaire est :",o:["Nulle","Constante","Croissante","Décroissante"],r:1,e:"MCU : accélération angulaire nulle, ω constante."},
 {d:"Moyen",q:"Quelle relation lie vitesse linéaire et vitesse angulaire ?",o:["v = ω / R","v = R·ω","v = R + ω","v = R / ω"],r:1,e:"v = R·ω, avec ω en rad/s."},
 {d:"Moyen",q:"L’accélération d’un MCU est :",o:["Tangente à la trajectoire","Centripète","Nulle","Opposée à la vitesse"],r:1,e:"Elle se réduit à la composante normale, dirigée vers le centre."},
 {d:"Moyen",q:"Une roue tourne à 2 tr/s. Sa vitesse angulaire vaut :",o:["2 rad/s","π rad/s","4π rad/s","8π rad/s"],r:2,e:"ω = 2π × 2 = 4π rad/s."}];
QUIZ["Terminale D|Physique-Chimie|Mécanique 5 : mouvement circulaire uniformément varié (MCUV)"]=[
 {d:"Facile",q:"Dans un MCUV, l’accélération angulaire est :",o:["Nulle","Constante non nulle","Variable","Infinie"],r:1,e:"C’est la définition du MCUV."},
 {d:"Moyen",q:"Départ du repos avec θ̈ = 2 rad/s² : ω à t = 3 s vaut :",o:["2 rad/s","3 rad/s","6 rad/s","9 rad/s"],r:2,e:"ω = θ̈·t = 2 × 3 = 6 rad/s."},
 {d:"Moyen",q:"Une relation indépendante du temps est :",o:["ω = θ̈·t + ω₀","ω² − ω₀² = 2θ̈(θ − θ₀)","θ = ω·t","aN = v²/R"],r:1,e:"Elle s’obtient en éliminant t entre les deux équations."}];
QUIZ["Terminale D|Physique-Chimie|Mécanique 6 : mouvement sinusoïdal"]=[
 {d:"Facile",q:"La période d’un mouvement sinusoïdal de pulsation ω vaut :",o:["ω / 2π","2π / ω","2π·ω","ω²"],r:1,e:"T = 2π / ω."},
 {d:"Moyen",q:"L’équation différentielle d’un MRS est :",o:["ẍ − ω²x = 0","ẍ + ω²x = 0","ẋ + ωx = 0","ẍ = 0"],r:1,e:"ẍ + ω²·x = 0."},
 {d:"Moyen",q:"La vitesse maximale vaut :",o:["Xm / ω","Xm·ω","Xm·ω²","Xm"],r:1,e:"v(t) = −Xm·ω·sin(ωt + φ), de valeur maximale Xm·ω."}];

/* ===== PHYSIQUE-CHIMIE : dynamique de translation ===== */
COURS["Terminale D|Physique-Chimie"].push(
{titre:"Dynamique de translation 1 : système, centre d’inertie, chocs",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Définir système, forces intérieures et extérieures","Calculer la position du centre d’inertie","Appliquer la conservation de la quantité de mouvement"],
 resume:"La dynamique étudie les relations entre les mouvements des corps et leurs causes. Il faut d’abord choisir le système étudié, puis faire le bilan des forces extérieures.",
 defs:["Point matériel : portion de matière assimilable à un point.","Système matériel : ensemble de points matériels.","Force extérieure : interaction du système avec le milieu extérieur ; force intérieure : interaction entre parties du système.","Système isolé : aucune action extérieure ; pseudo-isolé : somme des forces extérieures nulle (palet sur table soufflante).","Centre d’inertie G : barycentre des masses du système.","Quantité de mouvement : p = m·v, en kg·m/s."],
 formules:["Masse du système : M = Σ mᵢ","Position de G : OG = Σ(mᵢ·OAᵢ) / Σ mᵢ","Quantité de mouvement d’un système : p = Σ pᵢ","Conservation de p dans un système isolé ou pseudo-isolé : Σ p avant le choc = Σ p après le choc","Choc mou : les solides restent accrochés, v = (m₁v₁ + m₂v₂) / (m₁ + m₂)","Choc élastique : p et énergie cinétique se conservent"],
 exemple:["Deux masses : m₁ = 1 kg en x = 0 et m₂ = 3 kg en x = 0,8 m.","xG = (1×0 + 3×0,8) / (1 + 3) = 2,4 / 4.","xG = 0,6 m : G est plus proche de la masse la plus grande."],
 exos:[{q:"Un solide de 100 g roule à 20 m/s et heurte un solide de 50 g au repos. Ils restent accrochés. Calculer leur vitesse.",c:"Conservation de p : 0,1 × 20 = (0,1 + 0,05)·v, donc v = 2 / 0,15 ≈ 13,3 m/s."},{q:"Une bille B₁ (30 g, 8 m/s) rattrape une bille B₂ (80 g, 6 m/s). Après un choc élastique, B₂ roule à 8 m/s. Trouver la vitesse de B₁.",c:"0,03 × 8 + 0,08 × 6 = 0,03·v₁′ + 0,08 × 8, soit 0,72 = 0,03·v₁′ + 0,64. Donc v₁′ ≈ 2,67 m/s, dans le même sens que B₂."},{q:"Deux billes de même masse : la 1re arrive à 10 cm/s sur la 2e immobile. Après le choc, elles partent à 60° et 30° de la direction initiale (de part et d’autre). Calculer leurs vitesses.",c:"Projection sur x : 10 = v₁·cos 60° + v₂·cos 30°. Projection sur y : 0 = v₁·sin 60° − v₂·sin 30°, donc v₂ = √3·v₁. On obtient 10 = 2v₁ : v₁ = 5 cm/s et v₂ = 5√3 ≈ 8,7 cm/s."}]},
{titre:"Dynamique de translation 2 : les lois de Newton",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Énoncer les trois lois de Newton","Appliquer le théorème du centre d’inertie","Suivre la méthode de résolution d’un problème"],
 resume:"Les lois de Newton relient les forces au mouvement. Elles s’appliquent dans un référentiel galiléen, comme le référentiel terrestre pour des mouvements de courte durée.",
 defs:["1re loi (inertie) : dans un référentiel galiléen, le centre d’inertie d’un solide isolé ou pseudo-isolé reste au repos ou a un mouvement rectiligne uniforme.","2e loi (PFD) : la somme des forces appliquées à un point matériel est égale à la dérivée de sa quantité de mouvement.","Théorème du centre d’inertie (TCI) : conséquence de la 2e loi, valable pour un solide.","3e loi (actions mutuelles) : si A exerce une force sur B, B exerce sur A une force opposée, de même droite d’action."],
 formules:["1re loi : ΣF = 0 ⇔ vG = constante (repos ou MRU)","2e loi : ΣF = dp/dt","TCI : ΣF = m·aG","3e loi : F(A/B) = − F(B/A)","Équilibre d’un solide sur un plan horizontal : P = R","Poids : P = m·g (g ≈ 9,8 N/kg)"],
 exemple:["Solide de 2 kg sur plan horizontal sans frottement, force horizontale de 10 N.","TCI projeté sur l’axe du mouvement : F = m·a, donc a = 10 / 2 = 5 m/s².","Après 4 s partant du repos : v = a·t = 20 m/s."],
 exos:[{q:"Méthode : citer les étapes de résolution d’un problème de dynamique de translation.",c:"1) Faire un schéma. 2) Choisir le référentiel. 3) Définir le système. 4) Faire le bilan des forces extérieures. 5) Écrire le TCI. 6) Projeter sur un axe. 7) Utiliser les autres relations (cinématique)."},{q:"Une voiture de 1 000 kg passe de 0 à 72 km/h en 10 s. Calculer la force résultante moyenne.",c:"72 km/h = 20 m/s. a = 20 / 10 = 2 m/s². F = m·a = 1 000 × 2 = 2 000 N."},{q:"Un solide de 2 kg est posé sur une table horizontale. Calculer la réaction de la table.",c:"À l’équilibre, R = P = m·g = 2 × 9,8 = 19,6 N."}]}
);
QUIZ["Terminale D|Physique-Chimie|Dynamique de translation 1 : système, centre d’inertie, chocs"]=[
 {d:"Facile",q:"Dans un système isolé, la quantité de mouvement :",o:["Augmente","Se conserve","Diminue","Est nulle"],r:1,e:"Elle se conserve au cours des chocs."},
 {d:"Moyen",q:"Masses 1 kg en x = 0 et 3 kg en x = 0,8 m : le centre d’inertie est à :",o:["0,2 m","0,4 m","0,6 m","0,8 m"],r:2,e:"xG = (3 × 0,8)/4 = 0,6 m."},
 {d:"Moyen",q:"Choc mou : 100 g à 20 m/s contre 50 g au repos. La vitesse finale vaut :",o:["10 m/s","13,3 m/s","20 m/s","40 m/s"],r:1,e:"v = 2 / 0,15 ≈ 13,3 m/s."},
 {d:"Moyen",q:"La quantité de mouvement s’exprime en :",o:["N","J","kg·m/s","m/s²"],r:2,e:"p = m·v : kg·m/s."}];
QUIZ["Terminale D|Physique-Chimie|Dynamique de translation 2 : les lois de Newton"]=[
 {d:"Facile",q:"Un solide isolé a un centre d’inertie :",o:["Accéléré","Au repos ou en MRU","En rotation uniquement","Toujours au repos"],r:1,e:"C’est la 1re loi de Newton."},
 {d:"Moyen",q:"Le théorème du centre d’inertie s’écrit :",o:["ΣF = m·v","ΣF = m·aG","ΣF = 0","ΣF = P·R"],r:1,e:"ΣF = m·aG."},
 {d:"Moyen",q:"Force de 10 N sur 2 kg sans frottement : l’accélération vaut :",o:["0,2 m/s²","5 m/s²","20 m/s²","12 m/s²"],r:1,e:"a = F/m = 10/2 = 5 m/s²."},
 {d:"Moyen",q:"Selon la 3e loi, les forces d’action et de réaction sont :",o:["De même sens","Opposées et de même droite d’action","Perpendiculaires","Toujours nulles"],r:1,e:"F(A/B) = − F(B/A)."}];

/* ===== PHYSIQUE-CHIMIE : dynamique de rotation ===== */
COURS["Terminale D|Physique-Chimie"].push(
{titre:"Dynamique de rotation : moments et théorème de l’accélération angulaire",auteur:"Yann Norfé Bemba et Le-Sage Kif",ft:"À retenir",
 objectifs:["Calculer un moment de force et un moment d’inertie","Appliquer le théorème de l’accélération angulaire","Utiliser le théorème d’Huygens"],
 resume:"Le moment d’une force caractérise son effet de rotation. Le moment d’inertie J mesure la résistance d’un solide à la mise en rotation autour d’un axe.",
 defs:["Moment d’une force par rapport à un axe : produit de la composante orthogonale de la force par la distance à l’axe, en N·m.","Bras de levier : distance orthogonale entre la droite d’action de la force et l’axe.","Moment cinétique : moment de la quantité de mouvement par rapport à l’axe.","Moment d’inertie J : grandeur qui dépend de la masse et de sa répartition autour de l’axe, en kg·m²."],
 formules:["M(F) = ± F·d (d : bras de levier)","Moment nul si F est parallèle à l’axe ou le rencontre","Point matériel : J = m·R²","Système : J = Σ mᵢ·rᵢ²","Moment cinétique : L = J·ω","Théorème de l’accélération angulaire : Σ M(F_ext) = J·θ̈","Cerceau : J = m·R² ; disque plein : J = ½·m·R²","Sphère pleine : J = (2/5)·m·R² ; tige (axe au centre) : J = (1/12)·m·ℓ²","Huygens : J(Δ) = J(Δ_G) + m·d²"],
 exemple:["Un disque plein de masse 0,16 kg et de rayon 0,5 m tourne autour de son axe.","J = ½ × 0,16 × 0,5² = 0,02 kg·m².","Un couple moteur de 0,1 N·m donne θ̈ = M / J = 5 rad/s²."],
 exos:[{q:"Un couple moteur de 0,1 N·m fait tourner un disque plein (r = 50 cm) autour de son axe, depuis le repos, jusqu’à 10 rad/s en 2 s. Calculer θ̈ puis J.",c:"MCUV : θ̈ = ω / t = 10 / 2 = 5 rad/s². TAA : M = J·θ̈, donc J = 0,1 / 5 = 0,02 kg·m²."},{q:"Même disque : nombre de tours pendant ces 2 s ? Puis, le couple moteur supprimé, il s’arrête après 10 tours : moment du couple résistant ?",c:"θ = ½·θ̈·t² = ½ × 5 × 4 = 10 rad, soit environ 1,6 tour. Ensuite : ω² = 2·θ̈′·θ avec θ = 10 × 2π = 62,8 rad, donc θ̈′ = −100 / 125,7 ≈ −0,80 rad/s². Mr = J·θ̈′ ≈ −0,016 N·m (moment résistant d’environ 0,016 N·m)."}]}
);
QUIZ["Terminale D|Physique-Chimie|Dynamique de rotation : moments et théorème de l’accélération angulaire"]=[
 {d:"Facile",q:"L’unité du moment d’une force est :",o:["N","N·m","kg·m²","J/s"],r:1,e:"Le moment s’exprime en newton-mètre."},
 {d:"Moyen",q:"Le moment d’inertie d’un disque plein homogène est :",o:["m·R²","½·m·R²","(2/5)·m·R²","(1/12)·m·ℓ²"],r:1,e:"J = ½·m·R² pour un disque plein."},
 {d:"Moyen",q:"Le théorème de l’accélération angulaire s’écrit :",o:["ΣM = J·ω","ΣM = J·θ̈","ΣM = m·a","ΣM = J/θ̈"],r:1,e:"La somme des moments extérieurs est égale à J·θ̈."}];


/* ===== QUIZ : questions supplémentaires (niveaux Moyen et Difficile) ===== */
function ajouterQuiz(k,l){QUIZ[k]=(QUIZ[k]||[]).concat(l)}
ajouterQuiz("Terminale D|Mathématiques|1. Fonctions numériques : définition et limites",[
 {d:"Moyen",q:"Ensemble de définition de f(x) = √(x − 1) / (x − 3) :",o:["[1 ; 3[ ∪ ]3 ; +∞[","]1 ; +∞[","ℝ privé de 3","[1 ; +∞["],r:0,e:"Racine : x ≥ 1. Dénominateur : x ≠ 3."},
 {d:"Moyen",q:"lim(x→+∞) (2x² − x + 1) / (x² + 4) vaut :",o:["0","2","+∞","1/4"],r:1,e:"On garde les monômes de plus haut degré : 2x² / x² = 2."},
 {d:"Difficile",q:"lim(x→1) (x² − 1) / (x − 1) vaut :",o:["0","1","2","+∞"],r:2,e:"Forme 0/0 : (x − 1)(x + 1)/(x − 1) = x + 1, qui tend vers 2."},
 {d:"Difficile",q:"lim(x→+∞) (√(x² + 1) − x) vaut :",o:["0","1","+∞","1/2"],r:0,e:"Forme +∞ − ∞. Avec l’expression conjuguée : 1 / (√(x² + 1) + x), qui tend vers 0."},
 {d:"Difficile",q:"lim(x→0) (1 − cos x) / (x·sin x) vaut :",o:["0","1/2","1","2"],r:1,e:"(1 − cos x)/x² tend vers 1/2 et x/sin x tend vers 1 : le produit tend vers 1/2."},
 {d:"Difficile",q:"lim(x→+∞) (x + sin x) / x vaut :",o:["0","1","+∞","La limite n’existe pas"],r:1,e:"On encadre : (x − 1)/x ≤ f(x) ≤ (x + 1)/x. Gendarmes : la limite est 1."}]);
ajouterQuiz("Terminale D|Mathématiques|2. Branches infinies et continuité",[
 {d:"Moyen",q:"f(x) = (2x + 1)/(x − 3) admet une asymptote verticale :",o:["x = 3","y = 2","x = 2","y = 3"],r:0,e:"Le dénominateur s’annule en 3 et le numérateur vaut 7 ≠ 0."},
 {d:"Moyen",q:"f(x) = (2x + 1)/(x − 3) admet en +∞ l’asymptote horizontale :",o:["y = 3","x = 2","y = 2","Aucune"],r:2,e:"lim f(x) = 2x / x = 2."},
 {d:"Difficile",q:"f(x) = x + 1 + 1/x. En +∞, la droite asymptote oblique est :",o:["y = x","y = x + 1","y = x + 2","Aucune"],r:1,e:"f(x) − (x + 1) = 1/x tend vers 0."},
 {d:"Difficile",q:"f(x) = √x admet en +∞ :",o:["Une asymptote horizontale","Une asymptote oblique","Une branche parabolique de direction (Ox)","Une branche parabolique de direction (Oy)"],r:2,e:"f(x) tend vers +∞ et f(x)/x = 1/√x tend vers 0."},
 {d:"Difficile",q:"f(x) = x² admet en +∞ :",o:["Une asymptote oblique","Une branche parabolique de direction (Ox)","Une branche parabolique de direction (Oy)","Une asymptote horizontale"],r:2,e:"f(x)/x = x tend vers +∞ : direction (Oy)."},
 {d:"Difficile",q:"On prolonge g(x) = (x² − 4)/(x − 2) par continuité en 2. Quelle valeur donner à g(2) ?",o:["0","2","4","Impossible"],r:2,e:"Pour x ≠ 2, g(x) = x + 2, qui tend vers 4."},
 {d:"Difficile",q:"f est continue sur [0 ; 2], f(0) = 1 et f(2) = 5. L’équation f(x) = 3 :",o:["A au moins une solution (TVI)","N’a pas de solution","N’a une solution que si f est croissante","A exactement deux solutions"],r:0,e:"3 est compris entre f(0) et f(2) : le TVI donne au moins une solution."}]);
ajouterQuiz("Terminale D|Mathématiques|3. Dérivabilité et dérivées",[
 {d:"Moyen",q:"Dérivée de f(x) = (x² + 1)³ :",o:["3(x² + 1)²","6x(x² + 1)²","6x²(x² + 1)","(x² + 1)²"],r:1,e:"(uⁿ)′ = n·u′·uⁿ⁻¹ avec u = x² + 1 : 3 × 2x × (x² + 1)²."},
 {d:"Moyen",q:"Dérivée de √x :",o:["1/√x","1/(2√x)","2√x","√x / 2"],r:1,e:"(√x)′ = 1/(2√x) pour x > 0."},
 {d:"Difficile",q:"Dérivée de f(x) = x² / (x + 1) :",o:["(x² + 2x) / (x + 1)²","2x / (x + 1)","(x² − 2x) / (x + 1)²","x / (x + 1)²"],r:0,e:"(u′v − uv′)/v² = (2x(x + 1) − x²)/(x + 1)² = (x² + 2x)/(x + 1)²."},
 {d:"Difficile",q:"Équation de la tangente à f(x) = x³ en x = 1 :",o:["y = 3x − 2","y = 3x + 2","y = x − 2","y = 3x − 1"],r:0,e:"f′(1) = 3 et f(1) = 1, donc y = 3(x − 1) + 1 = 3x − 2."},
 {d:"Difficile",q:"La fonction f(x) = |x| en 0 est :",o:["Dérivable, de dérivée 1","Dérivable, de dérivée 0","Continue mais non dérivable","Non continue"],r:2,e:"Dérivée à gauche = −1, à droite = 1 : différentes, donc non dérivable."},
 {d:"Difficile",q:"Dérivée de f(x) = cos(2x) :",o:["−sin(2x)","−2 sin(2x)","2 cos(2x)","2 sin(2x)"],r:1,e:"(cos u)′ = −u′·sin u, avec u = 2x."}]);

/* ===== MATHS Terminale : nombres complexes (cours d’Achille Yanga) ===== */
COURS["Terminale D|Mathématiques"].push(
{titre:"Nombres complexes 1 : forme algébrique, conjugué et module",auteur:"Achille Yanga",
 objectifs:["Écrire un nombre complexe sous forme algébrique","Calculer somme, produit, quotient, conjugué","Calculer un module et utiliser le plan complexe"],
 resume:"Un nombre complexe s’écrit z = a + ib, avec a et b réels et i² = −1. À tout complexe on associe un point M(a ; b) du plan : z est l’affixe de M.",
 defs:["Partie réelle Re(z) = a ; partie imaginaire Im(z) = b.","Si a = 0, z est imaginaire pur ; si b = 0, z est réel.","Conjugué de z = a + ib : z̄ = a − ib.","Module : |z| = √(a² + b²) = OM.","Affixe du vecteur AB : zB − zA."],
 formules:["z₁ = z₂ ⇔ mêmes parties réelles et mêmes parties imaginaires","(a₁ + ib₁)(a₂ + ib₂) = (a₁a₂ − b₁b₂) + i(a₁b₂ + a₂b₁)","Quotient : z₁ / z₂ = z₁·z̄₂ / |z₂|²","z·z̄ = a² + b² = |z|²","z + z̄ = 2Re(z) ; z − z̄ = 2i·Im(z)","z réel ⇔ z = z̄ ; z imaginaire pur ⇔ z = −z̄","|z₁·z₂| = |z₁|·|z₂| ; |zⁿ| = |z|ⁿ","|z₁ + z₂| ≤ |z₁| + |z₂|"],
 exemple:["Calculer (2 + i)/(1 − i).","On multiplie par le conjugué du dénominateur : (2 + i)(1 + i) / 2.","= (2 + 2i + i + i²) / 2 = (1 + 3i)/2 = 1/2 + (3/2)i."],
 exos:[{q:"Écrire −1/(3 − i) sous forme algébrique.",c:"−1/(3 − i) = −(3 + i)/10 = −3/10 − (1/10)i."},{q:"Calculer (3 − i)(1 + 2i).",c:"3 + 6i − i − 2i² = 3 + 5i + 2 = 5 + 5i."}]},
{titre:"Nombres complexes 2 : argument, formes trigonométrique et exponentielle",auteur:"Achille Yanga",
 objectifs:["Calculer un argument","Passer d’une forme à l’autre","Utiliser les formules de Moivre et d’Euler"],
 resume:"Un complexe non nul z de module r et d’argument θ s’écrit z = r(cos θ + i sin θ) = r·e^(iθ). Cette écriture simplifie produits, quotients et puissances.",
 defs:["Argument : mesure de l’angle orienté (OI ; OM), défini à 2π près.","Forme trigonométrique : z = r(cos θ + i sin θ).","Forme exponentielle : z = r·e^(iθ).","Forme polaire : z = [r ; θ]."],
 formules:["cos θ = a / |z| et sin θ = b / |z|","arg(z₁·z₂) = arg z₁ + arg z₂ ; arg(z₁/z₂) = arg z₁ − arg z₂","arg(zⁿ) = n·arg z ; arg(z̄) = −arg z ; arg(−z) = π + arg z","Réel positif : arg = 0 ; réel négatif : arg = π ; imaginaire pur positif : arg = π/2","Conjugué : z̄ = r·e^(−iθ)","Moivre : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)","Euler : cos θ = (e^(iθ) + e^(−iθ)) / 2 ; sin θ = (e^(iθ) − e^(−iθ)) / (2i)","e^(ia) + e^(ib) = 2cos((a − b)/2)·e^(i(a + b)/2)","e^(ia) − e^(ib) = 2i·sin((a − b)/2)·e^(i(a + b)/2)"],
 exemple:["Forme exponentielle de z = 1 + i.","|z| = √2 ; cos θ = 1/√2 et sin θ = 1/√2, donc θ = π/4.","z = √2·e^(iπ/4)."],
 exos:[{q:"Exprimer cos 3x et sin 3x en fonction de cos x et sin x.",c:"Moivre : (cos x + i sin x)³ = cos 3x + i sin 3x. On développe : cos³x − 3cos x·sin²x + i(3cos²x·sin x − sin³x). Donc cos 3x = cos³x − 3cos x·sin²x et sin 3x = 3cos²x·sin x − sin³x."},{q:"Forme exponentielle de z = −1 + i.",c:"|z| = √2 ; cos θ = −1/√2 et sin θ = 1/√2, donc θ = 3π/4. z = √2·e^(3iπ/4)."}]},
{titre:"Nombres complexes 3 : racines et équations dans ℂ",auteur:"Achille Yanga",
 objectifs:["Calculer les racines nièmes et les racines carrées","Résoudre les équations du second degré dans ℂ","Résoudre une équation du 3e degré avec une racine évidente"],
 resume:"Dans ℂ, toute équation du second degré a des solutions. Les racines nièmes d’un complexe sont les sommets d’un polygone régulier inscrit dans un cercle.",
 defs:["Racine nième de Z : tout complexe z tel que zⁿ = Z.","Racine carrée de Z : complexe z tel que z² = Z.","Racine évidente : solution simple d’une équation, qui permet de factoriser."],
 formules:["Z = r(cos θ + i sin θ) : z_k = ⁿ√r·[cos(θ/n + 2kπ/n) + i sin(θ/n + 2kπ/n)], k = 0, 1, …, n − 1","Racines nièmes de l’unité : z_k = e^(2ikπ/n)","La somme des racines nièmes d’un complexe est nulle","Racines carrées de a + ib : x² − y² = a ; x² + y² = |Z| ; 2xy = b","az² + bz + c = 0 : Δ = b² − 4ac","Δ > 0 : z = (−b ± √Δ) / 2a ; Δ = 0 : z = −b / 2a","Δ < 0 : z = (−b ± i√|Δ|) / 2a","Δ complexe : z = (−b ± δ) / 2a, avec δ² = Δ","3e degré : (z − z₀)(az² + αz + β) = 0 (Horner, division ou identification)"],
 exemple:["Résoudre z² + z + 1 = 0.","Δ = 1 − 4 = −3 < 0.","z = (−1 ± i√3)/2, soit e^(2iπ/3) et e^(−2iπ/3)."],
 exos:[{q:"Déterminer les racines carrées de 3 + 4i.",c:"Avec z = x + iy : x² − y² = 3, x² + y² = 5, 2xy = 4. Donc x² = 4 et y² = 1, avec xy > 0. Les racines carrées sont 2 + i et −2 − i."},{q:"Résoudre z² − 5iz − 6 = 0.",c:"Δ = (−5i)² − 4 × (−6) = −25 + 24 = −1, donc δ = ±i. z = (5i ± i)/2 : z = 3i ou z = 2i."}]}
);
QUIZ["Terminale D|Mathématiques|Nombres complexes 1 : forme algébrique, conjugué et module"]=[
 {d:"Facile",q:"Que vaut i² ?",o:["−1","1","i","−i"],r:0,e:"Par définition, i² = −1."},
 {d:"Facile",q:"Partie imaginaire de 3 − 5i :",o:["3","−5","5","−5i"],r:1,e:"Im(z) = b = −5 (un réel)."},
 {d:"Facile",q:"Conjugué de 2 + 3i :",o:["2 − 3i","−2 + 3i","−2 − 3i","3 + 2i"],r:0,e:"On change le signe de la partie imaginaire."},
 {d:"Moyen",q:"Module de 3 + 4i :",o:["7","5","25","√7"],r:1,e:"√(9 + 16) = 5."},
 {d:"Moyen",q:"(1 + i)(1 − i) vaut :",o:["0","2","1 + 2i","−2"],r:1,e:"1 − i² = 1 + 1 = 2."},
 {d:"Moyen",q:"Pour z = 2 − i, z·z̄ vaut :",o:["3","5","√5","1"],r:1,e:"z·z̄ = a² + b² = 4 + 1 = 5."},
 {d:"Difficile",q:"(2 + i)/(1 − i) vaut :",o:["(1 + 3i)/2","(1 − 3i)/2","(3 + i)/2","1 + 3i"],r:0,e:"(2 + i)(1 + i)/2 = (1 + 3i)/2."},
 {d:"Difficile",q:"Le module de (1 + i)⁴ vaut :",o:["2","4","4i","√2"],r:1,e:"|1 + i| = √2, donc |(1 + i)⁴| = (√2)⁴ = 4."},
 {d:"Difficile",q:"i²⁰²⁶ vaut :",o:["1","−1","i","−i"],r:1,e:"i⁴ = 1 et 2026 = 4 × 506 + 2, donc i²⁰²⁶ = i² = −1."}];
QUIZ["Terminale D|Mathématiques|Nombres complexes 2 : argument, formes trigonométrique et exponentielle"]=[
 {d:"Facile",q:"Argument d’un réel strictement positif :",o:["0","π/2","π","2π"],r:0,e:"Il est sur l’axe réel, dans le sens positif."},
 {d:"Facile",q:"Le module de e^(iθ) vaut :",o:["0","1","θ","2"],r:1,e:"|e^(iθ)| = √(cos²θ + sin²θ) = 1."},
 {d:"Facile",q:"Argument de i :",o:["0","π/2","π","−π/2"],r:1,e:"i est sur l’axe imaginaire, au-dessus de l’origine."},
 {d:"Moyen",q:"Argument de 1 + i :",o:["π/4","π/2","π/3","3π/4"],r:0,e:"cos θ = sin θ = 1/√2, donc θ = π/4."},
 {d:"Moyen",q:"arg(z̄) vaut :",o:["arg z","−arg z","π + arg z","2·arg z"],r:1,e:"Le conjugué est le symétrique par rapport à l’axe réel."},
 {d:"Moyen",q:"Formule de Moivre : (cos θ + i sin θ)ⁿ =",o:["cos θ + i sin(nθ)","cos(nθ) + i sin(nθ)","n·cos θ + i·n·sin θ","cosⁿθ"],r:1,e:"(e^(iθ))ⁿ = e^(inθ)."},
 {d:"Difficile",q:"Forme exponentielle de −1 + i :",o:["√2·e^(iπ/4)","√2·e^(3iπ/4)","2·e^(3iπ/4)","√2·e^(−iπ/4)"],r:1,e:"|z| = √2 ; cos θ = −1/√2, sin θ = 1/√2 : θ = 3π/4."},
 {d:"Difficile",q:"(e^(iπ/3))⁶ vaut :",o:["−1","1","i","e^(iπ/3)"],r:1,e:"e^(i·6π/3) = e^(2iπ) = 1."},
 {d:"Difficile",q:"(1 + i)⁸ vaut :",o:["16","−16","16i","256"],r:0,e:"(1 + i)² = 2i, puis (2i)² = −4, puis (−4)² = 16."}];
QUIZ["Terminale D|Mathématiques|Nombres complexes 3 : racines et équations dans ℂ"]=[
 {d:"Facile",q:"Le discriminant de z² + z + 1 = 0 vaut :",o:["3","−3","1","0"],r:1,e:"Δ = 1 − 4 = −3."},
 {d:"Facile",q:"Solution de z² − 6z + 9 = 0 :",o:["3 (double)","−3","6","9"],r:0,e:"Δ = 0 et z = 6/2 = 3."},
 {d:"Facile",q:"Combien de racines cubiques de l’unité ?",o:["1","2","3","4"],r:2,e:"Il y a n racines nièmes : ici 3."},
 {d:"Moyen",q:"Solutions de z² + 4 = 0 :",o:["±2","±2i","±4i","2i seulement"],r:1,e:"z² = −4 donne z = ±2i."},
 {d:"Moyen",q:"Les racines carrées de −1 sont :",o:["±1","±i","i seulement","Aucune"],r:1,e:"i² = (−i)² = −1."},
 {d:"Moyen",q:"Les racines nièmes de l’unité sont :",o:["e^(2ikπ/n)","e^(ikπ)","e^(2iπ/n) seulement","kπ/n"],r:0,e:"z_k = e^(2ikπ/n), k = 0, …, n − 1."},
 {d:"Difficile",q:"Racines carrées de 3 + 4i :",o:["±(2 + i)","±(2 − i)","±(1 + 2i)","±(3 + 4i)"],r:0,e:"(2 + i)² = 4 + 4i − 1 = 3 + 4i."},
 {d:"Difficile",q:"Solutions de z² − 5iz − 6 = 0 :",o:["2i et 3i","−2i et −3i","2 et 3","i et 6i"],r:0,e:"Δ = −1, δ = ±i, z = (5i ± i)/2."},
 {d:"Difficile",q:"La somme des racines nièmes de l’unité (n ≥ 2) vaut :",o:["1","0","n","−1"],r:1,e:"Ces points forment un polygone régulier centré en O."}];

/* ===== FRANÇAIS Terminale : méthodes (contenu modèle, à vérifier par un enseignant) ===== */
COURS["Terminale D|Français"]=[
{titre:"Dissertation 1 : comprendre le sujet et construire le plan",ft:"À retenir",
 objectifs:["Analyser un sujet de dissertation","Formuler une problématique","Choisir et construire un plan"],
 resume:"La dissertation est un exercice de réflexion argumentée : on répond à une question en défendant une thèse, avec des arguments et des exemples tirés des œuvres et de la culture générale.",
 defs:["Termes clés : mots du sujet qu’il faut définir et analyser.","Problématique : question centrale qui découle du sujet.","Thèse : position défendue ; antithèse : position opposée ; synthèse : dépassement.","Argument : idée qui soutient une position ; exemple : fait, œuvre ou citation qui l’illustre."],
 formules:["Étapes : analyser le sujet → problématique → plan détaillé → rédaction → relecture","Plan dialectique : thèse, antithèse, synthèse","Plan thématique : plusieurs aspects du problème","Plan analytique : causes, conséquences, solutions","2 ou 3 parties, chacune avec 2 ou 3 sous-parties","Chaque paragraphe : idée + explication + exemple + lien avec le sujet","Repérer la consigne : discutez, expliquez, commentez, que pensez-vous de…","Danger : le hors-sujet (raconter l’œuvre au lieu d’argumenter)"],
 exemple:["Sujet : « Le roman doit-il seulement divertir ? »","Termes clés : roman, divertir, seulement. Le mot « seulement » limite le sujet.","Problématique : le roman a-t-il pour unique fonction de distraire, ou peut-il aussi instruire et faire réfléchir ?","Plan : I. Le roman divertit. II. Mais il instruit et dénonce. III. Un art qui unit plaire et instruire."],
 exos:[{q:"Quels sont les termes clés du sujet « La littérature peut-elle changer le monde ? »",c:"Littérature, changer, monde. La tournure « peut-elle » appelle une discussion : oui, dans quelle mesure, et avec quelles limites."},{q:"Que doit contenir un paragraphe argumentatif ?",c:"Une idée directrice, son explication, un exemple précis, puis un lien avec la problématique."}]},
{titre:"Dissertation 2 : introduction, développement et conclusion",ft:"À retenir",
 objectifs:["Rédiger une introduction en 4 temps","Enchaîner les parties avec des transitions","Écrire une conclusion efficace"],
 resume:"L’introduction pose le problème, le développement l’argumente, la conclusion répond à la problématique. Les parties s’enchaînent par des transitions logiques.",
 defs:["Amorce : phrase d’entrée sur le thème général.","Transition : phrase qui fait le bilan d’une partie et annonce la suivante.","Bilan : réponse claire à la problématique.","Ouverture : élargissement du sujet vers un autre problème."],
 formules:["Introduction : amorce → présentation du sujet → problématique → annonce du plan","Introduction de 10 à 15 lignes, puis on saute une ligne","On n’écrit pas « I », « II » : la copie est rédigée et les parties se repèrent par les alinéas","Connecteurs : d’abord, ensuite, en effet, cependant, en revanche, ainsi, enfin","Conclusion : bilan + ouverture","Pas d’argument nouveau dans la conclusion","Langue soutenue, présent de l’indicatif, pas de « je » excessif","Titres d’œuvres soulignés ou entre guillemets"],
 exemple:["Amorce : De tout temps, la littérature a occupé les hommes.","Sujet : C’est ce que souligne la question « Le roman doit-il seulement divertir ? ».","Problématique : Dans quelle mesure le roman peut-il aller au-delà du divertissement ?","Plan : Nous verrons d’abord qu’il divertit, puis qu’il instruit, avant de montrer qu’il unit les deux."],
 exos:[{q:"Quelle est une bonne transition entre la 1re et la 2e partie ?",c:"Par exemple : « Après avoir montré que le roman divertit, voyons maintenant qu’il peut aussi instruire et faire réfléchir. »"},{q:"Que faut-il éviter dans la conclusion ?",c:"Un argument nouveau, la simple copie de l’introduction, et l’absence de réponse à la problématique."}]},
{titre:"Commentaire de texte 1 : lire le texte et préparer le plan",ft:"À retenir",
 objectifs:["Repérer genre, thème et énonciation","Relever les procédés d’écriture","Regrouper les observations en axes de lecture"],
 resume:"Le commentaire composé analyse un texte littéraire en regroupant les observations (idées et procédés d’écriture) dans des axes de lecture. Contrairement à l’explication linéaire, il ne suit pas l’ordre du texte.",
 defs:["Axe de lecture : idée directrice qui regroupe des observations.","Champ lexical : ensemble de mots liés au même thème.","Énonciation : qui parle, à qui, quand, où.","Registre : couleur dominante du texte (lyrique, pathétique, satirique, épique, tragique, comique, polémique…).","Figure de style : procédé d’écriture qui produit un effet."],
 formules:["Méthode : lire deux fois → situer (auteur, époque, genre, thème) → relever → regrouper → plan","Observer : lexique, grammaire, figures, rythme, énonciation","Comparaison : outil de comparaison (comme, tel, semblable à)","Métaphore : comparaison sans outil","Antithèse : opposition ; oxymore : deux mots opposés accolés","Hyperbole : exagération ; litote : dire moins pour suggérer plus","Anaphore : répétition en début de phrases ; gradation : progression d’intensité","Personnification : traiter une chose comme une personne","Relever → analyser → interpréter"],
 exemple:["Phrase : « Le vent hurlait comme une bête blessée. »","Procédés : comparaison (outil « comme ») et personnification du vent.","Effet : la nature paraît violente et vivante, ce qui traduit l’angoisse du personnage."],
 exos:[{q:"Quelle figure trouve-t-on dans « un silence assourdissant » ?",c:"Un oxymore : deux mots de sens opposé sont accolés."},{q:"Quelle différence entre commentaire composé et explication linéaire ?",c:"Le commentaire composé regroupe les observations en axes thématiques ; l’explication linéaire suit l’ordre du texte."}]},
{titre:"Commentaire de texte 2 : rédiger introduction, développement et conclusion",ft:"À retenir",
 objectifs:["Rédiger une introduction avec projet de lecture","Construire des paragraphes d’analyse","Conclure avec bilan et ouverture"],
 resume:"Le commentaire rédigé suit trois temps : une introduction qui présente le texte et annonce les axes, un développement en 2 ou 3 axes, une conclusion avec bilan et ouverture.",
 defs:["Projet de lecture : problématique du commentaire, orientation de la lecture.","Paraphrase : redire le texte avec d’autres mots, sans l’analyser (à éviter).","Interprétation : explication de l’effet produit par un procédé."],
 formules:["Introduction : amorce → présentation du texte (auteur, œuvre, date, genre, situation) → projet de lecture → annonce des axes","Paragraphe : idée + citation + analyse du procédé + interprétation","Les citations sont courtes, entre guillemets, intégrées à la phrase","Transition entre les axes","Conclusion : bilan (réponse au projet de lecture) + ouverture","Ne pas lister les figures sans dire leur effet","Ne pas raconter le texte"],
 exemple:["Idée : le narrateur peint un paysage hostile.","Citation : « Le vent hurlait comme une bête blessée ».","Analyse : la comparaison et la personnification donnent à la nature une violence animale, ce qui traduit l’angoisse du personnage."],
 exos:[{q:"Pourquoi faut-il éviter la paraphrase ?",c:"Elle répète le texte sans l’analyser : le commentaire doit expliquer comment le texte produit du sens."},{q:"Que contient une bonne conclusion de commentaire ?",c:"Un bilan qui répond au projet de lecture, puis une ouverture vers une autre œuvre, un mouvement ou un thème proche."}]}
];
QUIZ["Terminale D|Français|Dissertation 1 : comprendre le sujet et construire le plan"]=[
 {d:"Facile",q:"La dissertation est :",o:["Un exercice de réflexion argumentée","Un résumé de texte","Une explication linéaire","Un récit"],r:0,e:"On défend une thèse avec des arguments et des exemples."},
 {d:"Facile",q:"La problématique est :",o:["La question centrale issue du sujet","Le plan","La conclusion","Une citation"],r:0,e:"Elle découle de l’analyse du sujet."},
 {d:"Facile",q:"Un plan dialectique comprend :",o:["Thèse, antithèse, synthèse","Causes, conséquences","Exemples seulement","Introduction, conclusion"],r:0,e:"Il oppose puis dépasse deux positions."},
 {d:"Moyen",q:"Dans « Le roman doit-il seulement divertir ? », le mot qui limite le sujet est :",o:["seulement","roman","doit","divertir"],r:0,e:"« Seulement » restreint la fonction du roman : il faut le discuter."},
 {d:"Moyen",q:"Un paragraphe argumentatif contient :",o:["Idée, explication, exemple","Une citation seule","Une question seule","Une anecdote personnelle"],r:0,e:"Chaque paragraphe défend une idée avec un exemple."},
 {d:"Difficile",q:"Pour « La littérature peut-elle changer le monde ? », le plan le plus adapté est :",o:["Dialectique : oui, mais, dépassement","Chronologique","Descriptif","Sans plan"],r:0,e:"La question appelle une discussion nuancée."},
 {d:"Difficile",q:"Pourquoi analyser chaque terme du sujet ?",o:["Pour éviter le hors-sujet","Pour allonger l’introduction","Pour trouver la conclusion","Pour choisir un titre"],r:0,e:"Le hors-sujet est l’erreur la plus pénalisante."},
 {d:"Difficile",q:"Quelle est une erreur grave en dissertation ?",o:["Raconter l’œuvre au lieu d’argumenter","Utiliser des exemples","Annoncer le plan","Définir les termes"],r:0,e:"La dissertation demande de l’argumentation, pas un résumé."}];
QUIZ["Terminale D|Français|Dissertation 2 : introduction, développement et conclusion"]=[
 {d:"Facile",q:"L’introduction se termine par :",o:["L’annonce du plan","La conclusion","Un exemple","Une citation"],r:0,e:"Elle s’achève sur l’annonce des grandes parties."},
 {d:"Facile",q:"La conclusion comporte :",o:["Un bilan et une ouverture","Un argument nouveau","La copie de l’introduction","Un exemple long"],r:0,e:"Elle répond à la problématique, puis élargit."},
 {d:"Facile",q:"L’amorce sert à :",o:["Introduire le thème de façon générale","Annoncer le plan","Conclure","Citer toutes les œuvres"],r:0,e:"C’est la phrase d’entrée de l’introduction."},
 {d:"Moyen",q:"L’ordre de l’introduction est :",o:["Amorce, sujet, problématique, plan","Problématique, amorce, plan, sujet","Plan, amorce, sujet, problématique","Sujet, conclusion, plan"],r:0,e:"On va du général vers le particulier."},
 {d:"Moyen",q:"À éviter dans la conclusion :",o:["Un argument nouveau","Le bilan","L’ouverture","La réponse à la problématique"],r:0,e:"Tous les arguments doivent être dans le développement."},
 {d:"Difficile",q:"Quelle phrase est une bonne transition ?",o:["Après avoir montré que le roman divertit, voyons qu’il peut aussi instruire.","Ensuite il y a autre chose.","Passons.","Fin de la partie."],r:0,e:"Une transition fait le bilan puis annonce la suite."},
 {d:"Difficile",q:"Pourquoi n’écrit-on pas « I », « II » dans la copie ?",o:["La copie est rédigée : les parties se repèrent par les alinéas et les transitions","C’est interdit","Pour gagner du temps","Pour cacher le plan"],r:0,e:"Le plan se voit à travers la rédaction."},
 {d:"Difficile",q:"Quelle est une bonne problématique ?",o:["Dans quelle mesure le roman peut-il divertir et instruire ?","Le roman divertit.","Je vais parler du roman.","Qu’est-ce qu’un roman ?"],r:0,e:"Elle pose une vraie question qui appelle une discussion."}];
QUIZ["Terminale D|Français|Commentaire de texte 1 : lire le texte et préparer le plan"]=[
 {d:"Facile",q:"Une comparaison utilise :",o:["Un outil de comparaison (comme, tel…)","Aucun outil","Une répétition","Une question"],r:0,e:"Sans outil, ce serait une métaphore."},
 {d:"Facile",q:"Un champ lexical est :",o:["Un ensemble de mots liés au même thème","Une figure de style","Un plan","Une rime"],r:0,e:"Exemple : mer, vague, rivage, navire."},
 {d:"Facile",q:"Un axe de lecture est :",o:["Une idée directrice qui regroupe des observations","Un résumé","Une conclusion","Une phrase du texte"],r:0,e:"Il organise le commentaire."},
 {d:"Moyen",q:"« Un silence assourdissant » est :",o:["Un oxymore","Une comparaison","Une anaphore","Une hyperbole"],r:0,e:"Silence et assourdissant s’opposent."},
 {d:"Moyen",q:"Le commentaire composé se distingue de l’explication linéaire car il :",o:["Regroupe les observations en axes","Suit l’ordre du texte","Ne cite pas","N’a pas d’introduction"],r:0,e:"Il est thématique, pas chronologique."},
 {d:"Difficile",q:"« Il pleurait des torrents » est :",o:["Une hyperbole","Un euphémisme","Une litote","Une anaphore"],r:0,e:"C’est une exagération."},
 {d:"Difficile",q:"La répétition d’un mot en début de phrases successives est :",o:["Une anaphore","Une gradation","Une antithèse","Une périphrase"],r:0,e:"L’anaphore renforce l’idée."},
 {d:"Difficile",q:"La litote consiste à :",o:["Dire moins pour suggérer plus","Exagérer","Opposer deux termes","Répéter"],r:0,e:"Exemple : « Ce n’est pas mal » pour « c’est très bien »."}];
QUIZ["Terminale D|Français|Commentaire de texte 2 : rédiger introduction, développement et conclusion"]=[
 {d:"Facile",q:"Le projet de lecture est :",o:["La problématique du commentaire","Le plan de la conclusion","Le titre du texte","Une citation"],r:0,e:"Il oriente toute l’analyse."},
 {d:"Facile",q:"Un paragraphe du développement contient :",o:["Idée, citation, analyse, interprétation","Le résumé du texte","Seulement des citations","Des opinions personnelles"],r:0,e:"Chaque observation est expliquée."},
 {d:"Facile",q:"Dans l’introduction, on présente :",o:["L’auteur, l’œuvre, le texte et son thème","Uniquement le plan","La conclusion","Toute la biographie"],r:0,e:"On situe le texte avant de l’analyser."},
 {d:"Moyen",q:"Paraphraser, c’est :",o:["Redire le texte avec d’autres mots sans l’analyser","Analyser un procédé","Citer","Interpréter"],r:0,e:"C’est à éviter."},
 {d:"Moyen",q:"Relever une figure sans interprétation est :",o:["Insuffisant : il faut dire son effet","Suffisant","Interdit","La meilleure méthode"],r:0,e:"On doit toujours interpréter."},
 {d:"Difficile",q:"Quelle phrase interprète correctement « Le vent hurlait comme une bête blessée » ?",o:["La comparaison et la personnification donnent à la nature une violence animale qui traduit l’angoisse.","Il y a une comparaison.","Le vent est fort.","L’auteur aime la nature."],r:0,e:"Il faut nommer les procédés et expliquer leur effet."},
 {d:"Difficile",q:"La conclusion d’un commentaire contient :",o:["Un bilan et une ouverture","Un nouvel axe","Une citation seule","Le résumé du texte"],r:0,e:"Bilan sur le projet de lecture, puis ouverture."},
 {d:"Difficile",q:"Pourquoi intégrer les citations dans une phrase ?",o:["Pour les relier à l’analyse","Pour allonger","Parce que c’est joli","Pour éviter l’analyse"],r:0,e:"Une citation sert une idée : elle ne se met pas seule."}];

/* ===== CADEAUX : débloqués en réussissant le niveau Difficile ===== */
var BONUS_DISSERT={titre:"Cadeau : l’introduction universelle de dissertation",
 intro:"Un modèle d’introduction qui s’adapte à presque tous les sujets. Remplace les crochets [ ] par les éléments de ton sujet.",
 etapes:[{nom:"1. Amorce",modele:"De tout temps, [thème général du sujet] a occupé les écrivains, les penseurs et les hommes en général."},{nom:"2. Présentation du sujet",modele:"C’est ce que souligne la formule suivante : « [recopier le sujet exactement] »."},{nom:"3. Analyse des termes",modele:"Cette affirmation invite à définir [terme clé 1], c’est-à-dire [définition], et à le confronter à [terme clé 2]."},{nom:"4. Problématique",modele:"Dès lors, on peut se demander dans quelle mesure [reformulation du sujet sous forme de question] ?"},{nom:"5. Annonce du plan",modele:"Nous verrons d’abord que [idée de la 1re partie], puis que [idée de la 2e partie], avant de montrer que [idée de la 3e partie]."}],
 exemple:"Sujet : « Le roman doit-il seulement divertir ? » — De tout temps, la littérature a occupé les hommes, qui y cherchent à la fois du plaisir et du sens. C’est ce que souligne la question suivante : « Le roman doit-il seulement divertir ? ». Elle invite à définir le divertissement, c’est-à-dire le plaisir de lire, et à le confronter aux autres fonctions possibles du roman. Dès lors, on peut se demander dans quelle mesure le roman peut aller au-delà du simple divertissement. Nous verrons d’abord que le roman divertit, puis qu’il instruit et fait réfléchir, avant de montrer qu’il unit les deux.",
 conseils:["Saute une ligne après l’introduction.","Reformule le sujet avec tes mots dans la problématique.","Garde 10 à 15 lignes au plus.","Adapte les verbes de l’annonce du plan à ton sujet."]};
var BONUS={"Terminale D|Français|Dissertation 1 : comprendre le sujet et construire le plan":BONUS_DISSERT,"Terminale D|Français|Dissertation 2 : introduction, développement et conclusion":BONUS_DISSERT};

/* ===== CADEAU HISTOIRE : débloqué en réussissant le niveau Facile ===== */
var BONUS_FASCICULE={"titre": "Surprise : le fascicule d’Histoire-Géographie", "niveau": "Facile", "intro": "Bravo ! Voici le fascicule d’Histoire-Géographie de Terminale. Il contient des sujets déjà traités, avec introduction, développement et conclusion rédigés. Pour apprendre à les écrire, relis d’abord la méthodologie de la dissertation.", "fichier": "fascicule-hg-terminale.pdf", "groupes": [{"nom": "Histoire : 38 sujets traités", "sujets": ["1. Expliquez les causes lointaines de la deuxième guerre mondiale.", "2. Montrez que la remise en cause des traités n’est pas l’unique cause lointaine de la deuxième guerre mondiale.", "3. Relatez la guerre en Europe (1939-1941)", "4. Dégagez les conséquences humaines et matérielles de la deuxième guerre mondiale", "5. Dégagez les conséquences économiques et financières de la deuxième guerre mondiale", "6. Dégagez les conséquences morales et sociales de la deuxième guerre mondiale", "7. Dégagez les conséquences politiques et diplomatiques de la deuxième guerre mondiale", "8. Relatez la conférence de Yalta (1945)", "9. Relatez la conférence de Potsdam (1945)", "10. Expliquez les buts et les principes de l’ONU.", "11. Expliquez le rôle des institutions spécialisées de l’ONU.", "12. Expliquez les réussites et difficultés de l’ONU.", "13. Expliquez les causes de la guerre froide (1947-1953)", "14. Montrez que la mise en place du plan Marshall n’est pas l’unique cause de la guerre froide de 1947 à 1953", "15. Relatez le problème de Berlin (1948-1949)", "16. Relatez le coup de Prague (1948).", "17. Relatez le schisme yougoslave (1948)", "18. Relatez la victoire communiste en Chine (1947-1949)", "19. Relatez la guerre de Corée (1950-1953)", "20. Expliquez les facteurs de la coexistence pacifique (1953-1962)", "21. Montrez que l’équilibre de la terreur n’est pas l’unique facteur de la coexistence pacifique (1953-1962)", "22. Montrez que les changements politiques aux USA et en URSS ne sont pas les seuls facteurs de la coexistence pacifique.", "23. Relatez la crise de Suez (1956)", "24. Relatez la crise de Berlin (1961)", "25. Relatez la crise de Cuba (1962)", "26. Expliquez les manifestations de la détente", "27. Expliquez les principales causes de la décolonisation", "28. Expliquez la décolonisation de l’Inde.", "29. Expliquez le processus de la décolonisation de l’Afrique noire française", "30. Expliquez la décolonisation de l’Indochine.", "31. Expliquez la décolonisation de l’Algérie.", "32. Expliquez les différentes étapes de la décolonisation du Congo.", "33. Expliquez l’importance géostratégique du Moyen Orient.", "34. Relatez la guerre des six jours (1967)", "35. Relatez  le  problème    des  réfugiés Palestiniens.", "36. Relatez la guerre de Kippour (1973)", "37. Expliquez les manifestations de la démocratie", "38. Expliquez le processus de démocratisation de l’Afrique"]}, {"nom": "Géographie : 27 sujets traités", "sujets": ["1. Expliquez les caractères généraux des systèmes économiques", "2. Appréciez les relations entre les pays développés et les pays en développement", "3. Expliquez la domination commerciale, financière et monétaire des pays développés sur les pays en développement.", "4. Expliquez le Nouvel Ordre Economique Mondial", "5. Analysez la mondialisation de l’économie dans les domaines du commerce, des transports et des télécommunications.", "6. Analysez les conséquences de la mondialisation de l’économie sur le développement des pays.", "7. Expliquez les   grands  ensembles   du  relief congolais.", "8. Sur un fond de carte du Congo, représentez les types de climats et commentez-les. NB : voir carte des climats du Congo en annexe", "9. Distinguez les types de végétation du Congo", "10. Distinguez les forêts congolaises.", "11. Distinguez les types de sols du Congo.", "12. Expliquez le réseau hydrographique congolais", "13. Etablissez la relation entre le milieu physique et la population du Congo.", "14. Expliquez les incidences de l’inégale répartition de la population congolaise sur le développement", "15. Etablissez les interrelations entre les villes et les campagnes du Congo.", "16. Expliquez l’organisation administrative du Congo.", "17. Identifiez les caractères généraux de l’agriculture et ses problèmes au Congo.", "18. Identifiez les caractères généraux de l’élevage et ses problèmes au Congo.", "19. Identifiez les caractères généraux de la pêche et ses problèmes au Congo.", "20. Expliquez l’organisation de l’exploitation forestière et ses problèmes au Congo.", "21. Identifiez les bases du développement industriel du Congo.", "22. Expliquez l’organisation des voies de communication et ses problèmes au Congo.", "23. Expliquez l’organisation des échanges commerciaux au Congo.", "24. Expliquez les traits fondamentaux de l’industrie allemande.", "25. Expliquez le rayonnement de l’Allemagne.", "26. Expliquez les traits fondamentaux de l’agriculture brésilienne.", "27. Expliquez le rayonnement du Brésil."]}], "conseils": ["Lis le sujet, essaie d’abord de le traiter seul sur une feuille, puis compare avec le fascicule.", "Apprends les dates, les lieux et les acteurs : ils font gagner des points.", "Reprends la structure (introduction, développement, conclusion) pour tes propres devoirs."]};
BONUS["Terminale D|Histoire-Géographie|Méthodologie de la dissertation (histoire et géographie)"]=BONUS_FASCICULE;

/* ===== HISTOIRE-GÉOGRAPHIE Terminale D : méthodologie (contenu modèle, à vérifier par un enseignant) ===== */
COURS["Terminale D|Histoire-Géographie"]=[
{titre:"Méthodologie de la dissertation (histoire et géographie)",ft:"À retenir",
 objectifs:["Analyser un sujet et sa consigne","Construire un plan clair","Rédiger introduction, développement et conclusion"],
 resume:"La dissertation d’histoire ou de géographie répond à une question par un texte rédigé : on s’appuie sur des faits précis (dates, lieux, acteurs, chiffres) organisés en idées. Elle comprend toujours une introduction, un développement et une conclusion.",
 formules:["Introduction : situer le sujet + poser le problème","Développement : un paragraphe par idée (affirmation + explication + faits précis)","Conclusion : réponse courte à la question posée","Expliquez : donner les causes ou le mécanisme","Relatez : raconter les faits dans l’ordre, avec dates et acteurs","Dégagez : faire ressortir (conséquences, caractères…)","Montrez que : démontrer une affirmation","Appréciez : porter un jugement nuancé appuyé sur des faits","Ne jamais inventer une date ou un chiffre"],
 sections:[
 {t:"📜 Partie Histoire",items:["Repérer la consigne et les limites du sujet : période, lieux, acteurs.","Rassembler ses connaissances : dates, faits, traités, conférences, acteurs.","Introduction : situer le sujet dans le temps et annoncer le problème.","Développement : annoncer les idées, puis un paragraphe par idée avec des faits datés.","Conclusion : une phrase de bilan qui répond à la question.","Exemple (d’après le fascicule) : « Expliquez les causes lointaines de la deuxième guerre mondiale » : remise en cause des traités, crise de 1929 et montée des dictatures, agressions japonaises, italiennes et allemandes, passivité des démocraties, impuissance de la SDN."]},
 {t:"🌍 Partie Géographie",items:["Analyser le sujet : termes clés, espace concerné (monde, Afrique, Congo, un pays), consigne.","Localiser l’espace et donner des repères : situation, limites, grandes unités.","Distinguer les facteurs naturels (relief, climat, sols, eau) et humains (population, économie, politique).","Citer des exemples précis et des chiffres exacts.","Plan possible : caractères généraux, organisation, problèmes, perspectives.","Exemple (d’après le fascicule) : « Identifiez les caractères généraux de l’agriculture et ses problèmes au Congo » : d’abord les caractères, ensuite les problèmes."]},
 {t:"⚠️ Erreurs à éviter",items:["Le hors-sujet : raconter tout le chapitre au lieu de répondre à la question.","Les paragraphes sans faits précis.","Une introduction trop longue ou une conclusion qui ajoute des idées nouvelles.","Recopier le cours sans organiser les idées."]}],
 exos:[{q:"Que demande la consigne « Relatez la guerre de Corée (1950-1953) » ?",c:"De raconter les faits dans l’ordre chronologique, avec les dates, les acteurs, les lieux et les résultats."},{q:"Que veut dire « Montrez que X n’est pas l’unique cause de Y » ?",c:"Il faut reconnaître le rôle de X, puis présenter d’autres causes pour démontrer que X seule ne suffit pas."}]},
{titre:"Méthodologie du commentaire de texte (histoire et géographie)",ft:"À retenir",
 objectifs:["Présenter un document","Dégager et expliquer les idées essentielles","Critiquer un document"],
 resume:"Commenter un document, c’est le présenter, en dégager les idées essentielles, les expliquer avec ses connaissances et en apprécier l’intérêt et les limites. Il ne s’agit ni de recopier ni de raconter le texte.",
 formules:["1. Présenter : nature, auteur, date, destinataire, thème","2. Analyser : idées essentielles + explication avec ses connaissances","3. Critiquer : intérêt, limites, point de vue de l’auteur","4. Conclure : bilan et portée du document","Ne pas paraphraser le texte","Toujours situer le document dans son contexte"],
 sections:[
 {t:"📜 Partie Histoire",items:["Nature du document : discours, traité, lettre, article, témoignage, proclamation.","Situer l’auteur (qui parle, quel camp, quel rôle) et la date.","Dégager les idées essentielles, puis les expliquer par des faits et des dates connus.","Critique : l’auteur est-il partial ? le document est-il complet ?","Conclusion : l’intérêt du document pour comprendre l’événement."]},
 {t:"🌍 Partie Géographie",items:["Nature du document : texte, tableau statistique, graphique, rapport.","Présenter : titre, source, date, thème.","Dégager les idées essentielles ; lire les chiffres (évolution, valeurs extrêmes).","Expliquer avec ses connaissances : causes naturelles et humaines.","Limites et conclusion : ce que le document montre et ce qu’il ne dit pas."]},
 {t:"⚠️ Erreurs à éviter",items:["Recopier le texte avec d’autres mots (paraphrase).","Oublier de situer l’auteur et la date.","Ne pas utiliser ses propres connaissances.","Donner un avis personnel au lieu d’une critique du document."]}],
 exos:[{q:"Pourquoi faut-il situer l’auteur et la date d’un document ?",c:"Pour comprendre son point de vue, son contexte et mesurer sa fiabilité."},{q:"Quelle est la différence entre analyser et paraphraser ?",c:"Analyser, c’est dégager et expliquer les idées avec ses connaissances ; paraphraser, c’est seulement redire le texte."}]},
{titre:"Méthodologie du commentaire de carte (géographie)",ft:"À retenir",
 objectifs:["Lire une carte : titre, légende, échelle","Décrire puis expliquer les faits observés","Organiser un commentaire en plan"],
 resume:"Commenter une carte, c’est observer les informations qu’elle donne, les décrire, les expliquer et en tirer un bilan. On ne se contente pas de recopier la légende.",
 formules:["Lire : titre, légende, échelle, orientation, source","Localiser l’espace représenté","Décrire : relief, eau, climat, végétation, population, villes, voies, activités","Expliquer : relier les faits et les facteurs","Conclure : bilan (atouts, contraintes) et perspectives","Échelle : distance réelle = distance sur la carte × dénominateur"],
 sections:[
 {t:"🌍 Étapes du commentaire",items:["1. Présenter la carte : titre, thème, espace, date, échelle.","2. Lire la légende : signes, couleurs, symboles.","3. Décrire ce qu’on voit, du plus général au plus précis.","4. Expliquer les répartitions : pourquoi ici et pas ailleurs ?","5. Conclure : atouts, contraintes, problèmes."]},
 {t:"🗺️ Plan type",items:["I. Le cadre naturel.","II. La population et les activités.","III. Les problèmes et les perspectives."]},
 {t:"⚠️ Erreurs à éviter",items:["Recopier la légende sans commentaire.","Décrire sans expliquer.","Oublier l’échelle et la localisation.","Parler d’un autre espace que celui de la carte."]}],
 exos:[{q:"Sur une carte au 1/200 000, 3 cm représentent quelle distance réelle ?",c:"3 × 200 000 = 600 000 cm, soit 6 km."},{q:"Pourquoi décrire ne suffit-il pas dans un commentaire de carte ?",c:"Il faut aussi expliquer les faits observés et dégager un bilan ; une simple description ne répond pas au sujet."}]}
];
QUIZ["Terminale D|Histoire-Géographie|Méthodologie de la dissertation (histoire et géographie)"]=[
 {d:"Facile",q:"Une dissertation d’histoire-géographie comporte :",o:["Introduction, développement, conclusion","Une simple liste","Un tableau","Seulement des questions"],r:0,e:"Elle est rédigée en trois temps."},
 {d:"Facile",q:"« Expliquez… » demande surtout :",o:["Les causes ou le mécanisme d’un fait","Un résumé du manuel","Une opinion personnelle","Un croquis"],r:0,e:"Expliquer, c’est faire comprendre pourquoi et comment."},
 {d:"Facile",q:"L’introduction présente :",o:["Le contexte du sujet et le problème posé","Toutes les dates du cours","La conclusion","Un exemple très long"],r:0,e:"Elle situe le sujet et annonce la question."},
 {d:"Moyen",q:"Un paragraphe du développement contient :",o:["Une idée, son explication et des faits précis","Une citation seule","Une opinion","Un dessin"],r:0,e:"Dates, lieux et acteurs soutiennent chaque idée."},
 {d:"Moyen",q:"« Montrez que X n’est pas l’unique cause » demande de :",o:["Reconnaître X puis montrer d’autres causes","Ignorer X","Citer une seule cause","Faire une chronologie"],r:0,e:"Il faut démontrer que X seule ne suffit pas."},
 {d:"Moyen",q:"« Relatez… » demande de :",o:["Raconter les faits dans l’ordre, avec dates et acteurs","Faire un commentaire de carte","Critiquer un document","Donner son avis"],r:0,e:"Relater, c’est raconter avec précision."},
 {d:"Difficile",q:"Quelle erreur est la plus grave ?",o:["Faire du hors-sujet en racontant tout le chapitre","Annoncer le plan","Donner des dates","Conclure"],r:0,e:"Le hors-sujet ne répond pas à la question posée."},
 {d:"Difficile",q:"« Appréciez les relations entre… » demande :",o:["Un jugement nuancé appuyé sur des faits","Un simple récit","Une carte","Un résumé"],r:0,e:"Apprécier, c’est juger en s’appuyant sur des faits."},
 {d:"Difficile",q:"Pour « Expliquer les causes de… », un bon plan est :",o:["Thématique : causes économiques, politiques, sociales…","Aucun plan","Une seule phrase","Un plan au hasard"],r:0,e:"On regroupe les causes par domaines."}];
QUIZ["Terminale D|Histoire-Géographie|Méthodologie du commentaire de texte (histoire et géographie)"]=[
 {d:"Facile",q:"La première étape du commentaire d’un document est :",o:["Le présenter (nature, auteur, date, thème)","Conclure","Le critiquer","Le dessiner"],r:0,e:"On commence toujours par situer le document."},
 {d:"Facile",q:"Un document historique peut être :",o:["Un discours, un traité, une lettre ou un témoignage","Uniquement une carte","Uniquement un tableau","Un schéma seulement"],r:0,e:"Les formes sont variées."},
 {d:"Facile",q:"La source d’un document indique :",o:["D’où il provient (auteur, date, publication)","Sa conclusion","Son plan","Son nombre de pages"],r:0,e:"Elle aide à juger la fiabilité."},
 {d:"Moyen",q:"Dégager les idées essentielles, c’est :",o:["Repérer les grandes idées et les expliquer avec ses connaissances","Recopier le texte","Le raconter","Le critiquer sans le lire"],r:0,e:"On explique, on ne recopie pas."},
 {d:"Moyen",q:"La critique du document consiste à :",o:["Apprécier son intérêt et ses limites","Le recopier","Le résumer","Le traduire"],r:0,e:"On juge sa valeur pour comprendre le sujet."},
 {d:"Moyen",q:"Une erreur classique est :",o:["Paraphraser le texte sans apporter de connaissances","Situer l’auteur","Faire une conclusion","Citer un passage"],r:0,e:"La paraphrase n’apporte rien."},
 {d:"Difficile",q:"Pourquoi situer l’auteur et la date ?",o:["Pour comprendre son point de vue et son contexte","Pour allonger la copie","Pour décorer","Pour éviter l’analyse"],r:0,e:"Un texte dépend de son auteur et de son époque."},
 {d:"Difficile",q:"Le discours d’un dirigeant en 1938 sur Munich est un document :",o:["À analyser en tenant compte de son parti pris possible","Toujours neutre","Sans intérêt","Écrit après 1945"],r:0,e:"Il faut toujours se demander qui parle et pourquoi."},
 {d:"Difficile",q:"Le commentaire est organisé autour :",o:["Des idées essentielles dégagées du document","D’une liste de dates","D’un tableau","D’un croquis"],r:0,e:"Chaque idée est expliquée avec les connaissances."}];
QUIZ["Terminale D|Histoire-Géographie|Méthodologie du commentaire de carte (géographie)"]=[
 {d:"Facile",q:"Un commentaire de carte commence par :",o:["Lire le titre, la légende et l’échelle","La conclusion","Un calcul de taux","La biographie de l’auteur"],r:0,e:"On présente d’abord la carte."},
 {d:"Facile",q:"La légende sert à :",o:["Expliquer les signes et les couleurs","Donner la date","Mesurer les distances","Annoncer le plan"],r:0,e:"Sans elle, la carte est illisible."},
 {d:"Facile",q:"L’échelle permet de :",o:["Passer de la distance sur la carte à la distance réelle","Choisir le titre","Colorier","Orienter le texte"],r:0,e:"Elle donne le rapport entre carte et réalité."},
 {d:"Moyen",q:"Dans le commentaire, il faut :",o:["Décrire puis expliquer les faits observés","Recopier la légende","Raconter l’histoire du pays","Ignorer les couleurs"],r:0,e:"Décrire seul ne suffit pas."},
 {d:"Moyen",q:"Un plan type est :",o:["Cadre naturel, population et activités, problèmes","Dates, guerres, traités","Calculs, tableaux","Une seule partie"],r:0,e:"On va de la nature vers les problèmes."},
 {d:"Moyen",q:"Quel élément n’est pas obligatoire dans la présentation ?",o:["Un jugement personnel sur l’auteur","Le titre","L’échelle","Le thème"],r:0,e:"On présente la carte, on ne la juge pas."},
 {d:"Difficile",q:"Sur une carte au 1/200 000, 3 cm représentent :",o:["6 km","3 km","60 km","600 m"],r:0,e:"3 × 200 000 = 600 000 cm = 6 km."},
 {d:"Difficile",q:"Sur une carte de la population, de fortes densités autour des villes s’expliquent surtout par :",o:["Les emplois, les activités et les équipements","L’absence de routes","Le désert","Le hasard"],r:0,e:"Les villes concentrent activités et services."},
 {d:"Difficile",q:"La conclusion contient :",o:["Un bilan (atouts, contraintes) et des perspectives","Une nouvelle description","La légende","Une autre carte"],r:0,e:"On résume et on ouvre."}];

/* ===== PHILOSOPHIE Terminale D (contenu modèle, à vérifier par un enseignant) ===== */
COURS["Terminale D|Philosophie"]=[
{titre:"La conscience et l’inconscient",ft:"À retenir",
 objectifs:["Distinguer conscience spontanée, réfléchie et morale","Comprendre le cogito de Descartes","Comprendre l’inconscient selon Freud"],
 resume:"La conscience est la connaissance que l’homme a de lui-même, du monde et de ses actes. Mais Freud montre qu’une partie de notre vie psychique nous échappe : l’inconscient.",
 defs:["Conscience spontanée : simple perception de ce qui se passe en nous et autour de nous.","Conscience réfléchie : retour de l’esprit sur lui-même pour se juger.","Conscience morale : capacité de distinguer le bien du mal et de juger ses actes.","Inconscient : ensemble des désirs et souvenirs refoulés qui agissent sans que nous le sachions."],
 formules:["Descartes : « je pense, donc je suis » (cogito), première vérité certaine","Freud : l’inconscient se révèle par les rêves, les actes manqués et les lapsus","Trois instances : le ça (pulsions), le moi (réalité), le surmoi (interdits moraux)","Refoulement : rejet dans l’inconscient d’un désir inacceptable","Idée freudienne : le moi n’est pas maître chez lui","Objection : une conscience totalement lucide est-elle possible ?"],
 sections:[{t:"Plan possible d’un devoir sur la notion",items:["Partie 1 : la conscience fait la dignité de l’homme (Descartes).","Partie 2 : mais l’inconscient limite sa maîtrise (Freud).","Partie 3 : la conscience peut progresser en cherchant à se connaître."]}],
 exos:[{q:"Quelle est la différence entre conscience spontanée et conscience réfléchie ?",c:"La conscience spontanée perçoit simplement ; la conscience réfléchie revient sur elle-même pour se juger et se connaître."},{q:"Citez deux manifestations de l’inconscient selon Freud.",c:"Les rêves et les actes manqués (lapsus, oublis) : ils révèlent des désirs refoulés."}]},
{titre:"La liberté et le devoir",ft:"À retenir",
 objectifs:["Définir liberté, libre arbitre et déterminisme","Comprendre l’existentialisme de Sartre","Comprendre la morale du devoir de Kant"],
 resume:"L’homme est-il libre ou déterminé par ses causes ? Et que doit-il faire pour bien agir ? Liberté et devoir sont liés : être libre, c’est aussi pouvoir se donner une règle et la respecter.",
 defs:["Liberté : pouvoir d’agir et de choisir par soi-même.","Libre arbitre : pouvoir de choisir sa volonté sans contrainte extérieure.","Déterminisme : doctrine selon laquelle tout phénomène a une cause qui le détermine.","Devoir : obligation morale d’agir d’une certaine façon.","Impératif catégorique (Kant) : règle morale qui vaut sans condition pour tous."],
 formules:["Sartre : l’existence précède l’essence","Sartre : l’homme est condamné à être libre, donc responsable de ses choix","Kant : agir par devoir, c’est agir par respect de la loi morale, non par intérêt","Distinction kantienne : agir conformément au devoir ≠ agir par devoir","Opposition classique : liberté ≠ déterminisme","Liberté ≠ licence : être libre n’est pas faire tout ce qu’on veut"],
 sections:[{t:"Plan possible d’un devoir sur la notion",items:["Partie 1 : l’homme se croit libre de ses choix.","Partie 2 : mais il est soumis à des déterminismes (nature, société, inconscient).","Partie 3 : la liberté se conquiert en agissant selon la raison et le devoir."]}],
 exos:[{q:"Que signifie « l’existence précède l’essence » chez Sartre ?",c:"L’homme n’a pas de nature fixée d’avance : il existe d’abord, puis se définit par ses choix et ses actes."},{q:"Un commerçant est honnête uniquement pour garder ses clients. Agit-il par devoir selon Kant ?",c:"Non : il agit conformément au devoir mais par intérêt ; pour Kant, l’action n’a de valeur morale que si elle est faite par respect du devoir."}]},
{titre:"La vérité, la raison et la science",ft:"À retenir",
 objectifs:["Définir la vérité et ses critères","Distinguer déduction et induction","Connaître la démarche expérimentale"],
 resume:"La raison est la faculté de penser, de juger et de connaître. La science cherche la vérité par une méthode rigoureuse qui s’appuie sur l’observation et le raisonnement.",
 defs:["Vérité : accord de la pensée avec la réalité (adéquation) ou avec elle-même (cohérence).","Raison : faculté de raisonner et de distinguer le vrai du faux.","Déduction : raisonnement qui va du général au particulier.","Induction : raisonnement qui va du particulier au général.","Hypothèse : explication provisoire qu’il faut vérifier."],
 formules:["Descartes : doute méthodique, l’évidence comme critère de vérité","Méthode expérimentale (Claude Bernard) : observation, hypothèse, expérience, résultat, conclusion","Popper : une théorie scientifique doit pouvoir être réfutée (falsifiabilité)","Science : une vérité provisoire et perfectible","Danger : confondre opinion et connaissance","Limite : la science n’explique pas tout (sens, valeurs)"],
 sections:[{t:"Plan possible d’un devoir sur la notion",items:["Partie 1 : la raison cherche des vérités certaines.","Partie 2 : la science progresse par essais, erreurs et corrections.","Partie 3 : la vérité scientifique a des limites et ne répond pas à toutes les questions."]}],
 exos:[{q:"Quelle est la différence entre déduction et induction ?",c:"La déduction part d’un principe général pour conclure au particulier ; l’induction part de cas particuliers pour établir une loi générale."},{q:"Pourquoi Popper exige-t-il qu’une théorie soit réfutable ?",c:"Une théorie qu’aucune expérience ne pourrait contredire n’est pas vérifiable : elle sort du champ scientifique."}]},
{titre:"Le bonheur",ft:"À retenir",
 objectifs:["Distinguer bonheur et plaisir","Connaître les thèses d’Épicure, d’Aristote et de Kant","Discuter si le bonheur dépend de nous"],
 resume:"Le bonheur est l’état de satisfaction durable que tous les hommes recherchent. Mais en quoi consiste-t-il, et peut-on le rendre certain ?",
 defs:["Plaisir : satisfaction passagère d’un désir.","Bonheur : satisfaction durable de l’ensemble de l’existence.","Ataraxie : absence de trouble de l’âme (Épicure).","Eudémonisme : doctrine qui fait du bonheur le but de la vie (Aristote)."],
 formules:["Épicure : le bonheur est dans les plaisirs naturels et nécessaires, et dans l’ataraxie","Aristote : le bonheur est le souverain bien, il consiste en une activité conforme à la vertu","Stoïciens : accepter ce qui ne dépend pas de nous","Kant : le bonheur est un idéal de l’imagination, le devoir passe avant le bonheur","Plaisir ≠ bonheur : le plaisir passe, le bonheur dure"],
 exemple:["Sujet : « Le bonheur dépend-il de nous ? »","I. Oui : on peut maîtriser ses désirs (Épicure, stoïciens).","II. Non : les circonstances, la santé et les autres nous échappent.","III. Le bonheur résulte d’un effort sur soi dans des conditions favorables."],
 exos:[{q:"Quelle différence entre plaisir et bonheur ?",c:"Le plaisir est ponctuel et passager ; le bonheur est un état durable qui concerne toute la vie."},{q:"Que veut dire Épicure par ataraxie ?",c:"L’absence de trouble de l’âme : on est heureux quand on est libéré de la peur et des désirs inutiles."}]},
{titre:"Méthodologie de la dissertation philosophique",ft:"À retenir",
 objectifs:["Analyser un sujet et formuler une problématique","Construire un plan dialectique","Rédiger introduction, développement et conclusion"],
 resume:"La dissertation philosophique est un exercice de réflexion personnelle, rigoureuse et argumentée sur une question. On ne donne pas une opinion : on raisonne, avec des arguments, des exemples et des références philosophiques.",
 formules:["1. Analyser le sujet : définir les termes, reformuler, repérer la question","2. Formuler la problématique : le problème philosophique que pose le sujet","3. Construire le plan : thèse, antithèse, synthèse (ou plan thématique)","4. Rédiger : introduction, développement, conclusion","Introduction : accroche, présentation du sujet, définition des termes, problématique, annonce du plan","Chaque partie : idée directrice, arguments, exemples, références, transition","Conclusion : bilan et réponse nuancée, puis ouverture","Ne jamais inventer une citation ou un auteur"],
 sections:[{t:"Les types de sujets",items:["Question fermée (« … est-elle … ? ») : il faut discuter oui, non ou dans quelle mesure.","Question ouverte (« Qu’est-ce que … ? ») : il faut définir et analyser.","Citation ou affirmation à discuter : il faut comprendre l’idée, puis l’examiner."]},{t:"⚠️ Erreurs à éviter",items:["Donner une opinion sans argument ni exemple.","Faire un catalogue de noms d’auteurs sans expliquer leurs idées.","Faire du hors-sujet ou ignorer la problématique.","Oublier de définir les termes du sujet.","Une conclusion qui ajoute des idées nouvelles."]}],
 exos:[{q:"Quelle problématique pour « La liberté est-elle une illusion ? »",c:"Par exemple : la liberté humaine est-elle réelle, ou n’est-elle qu’une apparence due à l’ignorance de nos déterminismes ?"},{q:"Quel est le rôle de la synthèse dans un plan dialectique ?",c:"Elle dépasse l’opposition entre la thèse et l’antithèse en proposant une réponse nuancée."}]},
{titre:"Méthodologie du commentaire de texte philosophique",ft:"À retenir",
 objectifs:["Dégager le thème, le problème et la thèse du texte","Expliquer l’argumentation étape par étape","Discuter la portée et les limites de la thèse"],
 resume:"Commenter un texte philosophique, c’est comprendre la pensée de l’auteur, l’expliquer avec précision, puis la discuter. On n’invente pas un autre sujet : on reste fidèle au texte.",
 formules:["1. Lire le texte plusieurs fois ; repérer les mots clés","2. Dégager le thème, le problème et la thèse","3. Repérer les moments logiques grâce aux connecteurs (car, donc, mais…)","Introduction : auteur, thème, problème, thèse, annonce de la structure du texte","Étude ordonnée : expliquer les idées dans l’ordre du texte, concept par concept","Discussion : portée et limites de la thèse","Conclusion : bilan de l’explication et de la discussion","Ne jamais paraphraser : toujours expliquer"],
 sections:[{t:"Définitions utiles",items:["Thème : le sujet général du texte.","Problème : la question à laquelle l’auteur répond.","Thèse : la réponse défendue par l’auteur.","Argument : le raisonnement qui soutient la thèse."]},{t:"⚠️ Erreurs à éviter",items:["Paraphraser le texte sans expliquer ni discuter.","Réciter son cours sur la notion sans lien avec le texte.","Ne pas repérer la structure de l’argumentation.","Critiquer l’auteur sans l’avoir compris."]}],
 exos:[{q:"Que doit contenir l’introduction d’un commentaire de texte philosophique ?",c:"Le thème, le problème, la thèse de l’auteur et l’annonce de la structure du texte (les moments logiques)."},{q:"À quoi servent les connecteurs logiques dans un texte ?",c:"Ils révèlent les étapes du raisonnement (cause, conséquence, opposition) et donc la structure de l’argumentation."}]}
];
QUIZ["Terminale D|Philosophie|La conscience et l’inconscient"]=[
 {d:"Facile",q:"Qui a dit « je pense, donc je suis » ?",o:["Descartes","Freud","Kant","Sartre"],r:0,e:"C’est le cogito de Descartes."},
 {d:"Facile",q:"Qui a étudié l’inconscient de façon systématique ?",o:["Freud","Descartes","Platon","Marx"],r:0,e:"Sigmund Freud est le fondateur de la psychanalyse."},
 {d:"Moyen",q:"Les trois instances de la personnalité selon Freud sont :",o:["Le ça, le moi, le surmoi","La raison, la passion, le désir","Le corps, l’âme, l’esprit","Le vrai, le beau, le bien"],r:0,e:"Ça (pulsions), moi (réalité), surmoi (interdits)."},
 {d:"Moyen",q:"Pour Freud, le rêve est :",o:["Une voie d’accès à l’inconscient","Un simple hasard","Une preuve de raison","Un acte moral"],r:0,e:"Il exprime des désirs refoulés."},
 {d:"Difficile",q:"La conscience morale est :",o:["La capacité de juger le bien et le mal de ses actes","La simple perception","La mémoire","L’instinct"],r:0,e:"Elle permet de se juger moralement."},
 {d:"Difficile",q:"Quelle idée est freudienne ?",o:["Le moi n’est pas entièrement maître de ses actes","La conscience sait tout","Tout est volontaire","L’inconscient n’existe pas"],r:0,e:"L’inconscient échappe en partie à la conscience."}];
QUIZ["Terminale D|Philosophie|La liberté et le devoir"]=[
 {d:"Facile",q:"Le déterminisme affirme que :",o:["Tout phénomène a une cause qui le détermine","Tout est hasard","L’homme est toujours libre","Rien n’existe"],r:0,e:"Rien ne se produit sans cause."},
 {d:"Facile",q:"Pour Kant, agir par devoir, c’est agir :",o:["Par respect de la loi morale","Par plaisir","Par peur","Par habitude"],r:0,e:"Le devoir se suffit à lui-même, sans intérêt."},
 {d:"Moyen",q:"Pour Sartre, l’existence précède :",o:["L’essence","La liberté","La loi","La conscience"],r:0,e:"L’homme se définit par ses choix."},
 {d:"Moyen",q:"Le libre arbitre est :",o:["Le pouvoir de choisir par soi-même sa volonté","L’obéissance aux désirs","Une loi physique","Un instinct"],r:0,e:"C’est le pouvoir de choisir sans contrainte."},
 {d:"Difficile",q:"Agir seulement conformément au devoir, par intérêt, c’est selon Kant :",o:["Agir conformément au devoir mais pas par devoir","Agir par devoir","Agir par amour","Agir de façon immorale"],r:0,e:"Seule l’action par devoir a une valeur morale."},
 {d:"Difficile",q:"« Condamné à être libre » signifie que l’homme :",o:["Ne peut échapper à la responsabilité de ses choix","Est enfermé","N’a aucun choix","Est déterminé"],r:0,e:"Même ne pas choisir est un choix."}];
QUIZ["Terminale D|Philosophie|La vérité, la raison et la science"]=[
 {d:"Facile",q:"Le doute méthodique est une démarche de :",o:["Descartes","Freud","Marx","Sartre"],r:0,e:"Descartes doute pour trouver une vérité certaine."},
 {d:"Facile",q:"La méthode expérimentale commence par :",o:["L’observation","La conclusion","La loi","L’opinion"],r:0,e:"Observation, hypothèse, expérience, résultat, conclusion."},
 {d:"Moyen",q:"L’induction va :",o:["Du particulier au général","Du général au particulier","Du faux au vrai","De l’idée à la sensation"],r:0,e:"On généralise à partir de cas observés."},
 {d:"Moyen",q:"La déduction va :",o:["Du général au particulier","Du particulier au général","Du hasard à la loi","De l’hypothèse à l’observation"],r:0,e:"On tire une conséquence d’un principe."},
 {d:"Difficile",q:"Selon Popper, une théorie scientifique est :",o:["Réfutable (falsifiable)","Définitivement prouvée","Une opinion","Une croyance"],r:0,e:"Elle doit pouvoir être contredite par l’expérience."},
 {d:"Difficile",q:"La vérité comme adéquation signifie :",o:["Accord entre l’idée et la réalité","Accord entre amis","Une habitude","Un sentiment"],r:0,e:"Une idée est vraie si elle correspond à la réalité."}];
QUIZ["Terminale D|Philosophie|Le bonheur"]=[
 {d:"Facile",q:"Le plaisir est :",o:["Passager","Éternel","Une vertu","Une loi"],r:0,e:"Le bonheur, lui, est durable."},
 {d:"Facile",q:"L’ataraxie est :",o:["L’absence de trouble de l’âme","La colère","La richesse","Le pouvoir"],r:0,e:"C’est l’idéal d’Épicure."},
 {d:"Moyen",q:"Pour Aristote, le bonheur est :",o:["Le souverain bien, lié à la vertu","Le plaisir immédiat","La richesse","Le hasard"],r:0,e:"Une activité conforme à la vertu."},
 {d:"Moyen",q:"Quelle attitude stoïcienne face aux événements ?",o:["Accepter ce qui ne dépend pas de nous","Tout contrôler","Fuir","Se plaindre"],r:0,e:"On agit sur ce qui dépend de nous."},
 {d:"Difficile",q:"Pour Kant, le bonheur est :",o:["Un idéal de l’imagination, le devoir passant avant","Le seul but de la morale","Une vertu","Une loi naturelle"],r:0,e:"La morale repose sur le devoir."},
 {d:"Difficile",q:"Dans « Le bonheur dépend-il de nous ? », la synthèse dit que :",o:["Le bonheur résulte d’un effort sur soi dans des conditions favorables","Le bonheur est impossible","Le bonheur est un hasard total","Tout dépend des autres"],r:0,e:"On concilie effort personnel et circonstances."}];
QUIZ["Terminale D|Philosophie|Méthodologie de la dissertation philosophique"]=[
 {d:"Facile",q:"Une dissertation philosophique commence par :",o:["Analyser le sujet","Écrire la conclusion","Citer dix auteurs","Raconter sa vie"],r:0,e:"On comprend d’abord ce que demande le sujet."},
 {d:"Facile",q:"La problématique est :",o:["Le problème philosophique posé par le sujet","Le plan","Un exemple","Une citation"],r:0,e:"Elle découle de l’analyse du sujet."},
 {d:"Facile",q:"Le plan dialectique est :",o:["Thèse, antithèse, synthèse","Introduction, conclusion","Exemple, exemple, exemple","Un résumé"],r:0,e:"On oppose puis on dépasse."},
 {d:"Moyen",q:"Définir les termes du sujet sert à :",o:["Éviter le hors-sujet et préciser le sens","Allonger l’introduction","Éviter la problématique","Choisir un auteur"],r:0,e:"Les mots clés orientent la réflexion."},
 {d:"Moyen",q:"Un paragraphe réussi contient :",o:["Idée, argument, exemple, référence","Une opinion seule","Une liste de noms","Une anecdote seule"],r:0,e:"Chaque idée est argumentée et illustrée."},
 {d:"Moyen",q:"L’introduction contient :",o:["Accroche, définition, problématique, annonce du plan","Seulement le plan","La conclusion","Un résumé du cours"],r:0,e:"Elle pose le problème avant de le traiter."},
 {d:"Difficile",q:"Quelle erreur est classique ?",o:["Donner son opinion sans argument ni référence","Définir les termes","Annoncer le plan","Faire des transitions"],r:0,e:"La philosophie demande de raisonner."},
 {d:"Difficile",q:"Pour « La liberté est-elle une illusion ? », une bonne problématique est :",o:["La liberté est-elle réelle ou seulement une apparence due à l’ignorance de nos déterminismes ?","Je vais parler de liberté.","La liberté est belle.","Qui est libre ?"],r:0,e:"Elle pose une vraie tension entre deux réponses."},
 {d:"Difficile",q:"La synthèse sert à :",o:["Dépasser l’opposition entre thèse et antithèse","Répéter la thèse","Résumer l’antithèse","Poser une nouvelle question"],r:0,e:"Elle propose une réponse nuancée."}];
QUIZ["Terminale D|Philosophie|Méthodologie du commentaire de texte philosophique"]=[
 {d:"Facile",q:"La thèse d’un texte est :",o:["L’idée défendue par l’auteur","Le titre","Un exemple","La conclusion du professeur"],r:0,e:"C’est la réponse de l’auteur au problème."},
 {d:"Facile",q:"Un commentaire commence par :",o:["Lire le texte plusieurs fois","Écrire la conclusion","Citer d’autres textes","Donner son avis"],r:0,e:"On repère d’abord les mots clés et le thème."},
 {d:"Facile",q:"Le problème d’un texte est :",o:["La question à laquelle l’auteur répond","Le plan","Le résumé","Une définition"],r:0,e:"Il oriente toute l’argumentation."},
 {d:"Moyen",q:"L’étude ordonnée consiste à :",o:["Expliquer les idées dans l’ordre du texte","Recopier le texte","Ignorer les connecteurs","Citer sans expliquer"],r:0,e:"On suit les moments logiques."},
 {d:"Moyen",q:"Les connecteurs (car, donc, mais) servent à :",o:["Repérer la structure de l’argumentation","Décorer","Allonger","Rien"],r:0,e:"Ils révèlent les étapes du raisonnement."},
 {d:"Moyen",q:"La discussion porte sur :",o:["La portée et les limites de la thèse","Le style seulement","La vie de l’auteur","Le nombre de lignes"],r:0,e:"On évalue la valeur de la thèse."},
 {d:"Difficile",q:"Quelle erreur est classique ?",o:["Paraphraser sans expliquer ni discuter","Dégager la thèse","Repérer les moments","Conclure"],r:0,e:"Paraphraser n’est pas expliquer."},
 {d:"Difficile",q:"Expliquer un concept du texte, c’est :",o:["Dire ce qu’il signifie dans l’argumentation de l’auteur","Le recopier","L’ignorer","Le remplacer par un synonyme sans analyse"],r:0,e:"On l’éclaire par rapport à la thèse."},
 {d:"Difficile",q:"La conclusion du commentaire :",o:["Fait le bilan de l’explication et de la discussion","Ajoute une nouvelle thèse","Résume la vie de l’auteur","Recopie l’introduction"],r:0,e:"Elle répond au problème posé par le texte."}];

/* ===== CADEAU PHILOSOPHIE : débloqué en réussissant le niveau Moyen (normal) de la dissertation ===== */
BONUS["Terminale D|Philosophie|Méthodologie de la dissertation philosophique"]={titre:"Cadeau : introduction et conclusion universelles de philosophie",niveau:"Moyen",
 intro:"Deux modèles à réutiliser pour n’importe quel sujet de philosophie. Recopie-les au brouillon et remplace chaque crochet [ ] par les éléments de ton sujet.",
 etapes:[
 {nom:"INTRODUCTION 1. Amorce",modele:"Depuis toujours, [notion du sujet] interroge l’homme et les philosophes."},
 {nom:"INTRODUCTION 2. Le sujet",modele:"Le sujet qui nous est soumis pose la question suivante : « [recopier le sujet exactement] »."},
 {nom:"INTRODUCTION 3. Analyse des termes",modele:"Il invite à définir [terme 1], c’est-à-dire [définition], et [terme 2], c’est-à-dire [définition]."},
 {nom:"INTRODUCTION 4. Le problème",modele:"On pourrait penser que [première idée évidente]. Pourtant, [objection ou idée contraire]. Cela pose un problème : [la tension entre les deux]."},
 {nom:"INTRODUCTION 5. Problématique",modele:"Dès lors, [le sujet reformulé en question précise] ?"},
 {nom:"INTRODUCTION 6. Annonce du plan",modele:"Nous verrons d’abord que [idée de la partie 1], puis que [idée de la partie 2], avant de montrer que [idée de la partie 3]."},
 {nom:"CONCLUSION 1. Bilan",modele:"Au terme de cette réflexion, nous avons montré que [résultat de la partie 1], puis que [résultat de la partie 2], et enfin que [résultat de la partie 3]."},
 {nom:"CONCLUSION 2. Réponse",modele:"Ainsi, [réponse claire et nuancée à la question posée par le sujet]."},
 {nom:"CONCLUSION 3. Ouverture",modele:"On peut dès lors se demander si [question voisine qui prolonge le sujet] ?"}],
 exemple:"Sujet : « Sommes-nous libres ? » — INTRODUCTION : Depuis toujours, la liberté interroge l’homme et les philosophes. Le sujet qui nous est soumis pose la question suivante : « Sommes-nous libres ? ». Il invite à définir la liberté, c’est-à-dire le pouvoir de choisir sans contrainte. On pourrait penser que nous choisissons toujours nos actes. Pourtant, l’éducation, le milieu et l’inconscient semblent nous déterminer. Cela pose un problème : peut-on être libre alors que nos actes ont des causes ? Dès lors, la liberté est-elle une réalité ou une illusion ? Nous verrons d’abord que nos choix sont déterminés, puis que la raison permet d’être libre, avant de montrer que la liberté se conquiert. — CONCLUSION : Au terme de cette réflexion, nous avons montré que nos choix sont influencés, que la raison nous donne pourtant un pouvoir de choisir, et que la liberté se conquiert. Ainsi, nous ne sommes pas libres par nature, mais nous pouvons le devenir. On peut dès lors se demander si la liberté de chacun est compatible avec celle des autres.",
 conseils:["Mode d’emploi : 1) lis ton sujet et repère ses termes clés.","2) Recopie le modèle d’introduction au brouillon, étape par étape.","3) Remplace chaque crochet [ ] par ton contenu : garde la structure et les formules de liaison.","4) Écris ta problématique avec tes propres mots : elle doit être précise et liée au sujet.","5) Fais ton plan avant d’écrire l’annonce du plan, puis garde la même logique pour la conclusion.","6) Dans la conclusion, ne mets jamais d’argument nouveau : seulement le bilan, la réponse et l’ouverture.","7) Entraîne-toi sur trois sujets différents pour t’habituer au modèle."]};

/* ===== BACS BLANCS DE MATHS Terminale D : espace libre, ouvert à tous (recueil de NKODIA-LOEMBA) ===== */
var BACS={titre:"Bacs blancs de mathématiques (2015-2024)",auteur:"NKODIA-LOEMBA, Bureau du Centre Académique",fichier:"bacs-blancs-maths-td.pdf",
 intro:"Recueil de 36 sujets de baccalauréats blancs de mathématiques, série D, regroupés par zone. Cet espace est ouvert à tous : il n’y a aucun niveau à réussir pour y accéder. Le numéro de page indiqué est celui du PDF.",
 groupes:[
 {nom:"Zone 1 : Brazzaville (11 sujets)",sujets:["p.5 · Session de mai 2024","p.7 · Année 2022-2023","p.9 · Session de mai 2023","p.11 · Année 2021-2022","p.13 · Année 2020-2021","p.15 · Session de juin 2020","p.17 · Année 2018-2019","p.19 · Session de mai 2018","p.21 · Session de mai 2017","p.24 · Année 2015-2016","p.26 · Session de mai 2015"]},
 {nom:"Zone 2 : Niari (7 sujets)",sujets:["p.29 · Année 2023-2024","p.31 · Année 2022-2023","p.33 · Année 2020-2021","p.35 · Année 2019-2020","p.37 · Année 2018-2019","p.39 · Année 2017-2018","p.41 · Année 2015-2016"]},
 {nom:"Zone 3 : Cuvette et Cuvette-Ouest (4 sujets)",sujets:["p.44 · Session de mai 2024","p.46 · Session de mai 2023","p.48 · Session de mai 2021","p.50 · Année 2018-2019"]},
 {nom:"Zone 4 : Kouilou et Pointe-Noire (6 sujets)",sujets:["p.53 · Année 2023-2024","p.55 · Bac blanc interdépartemental (année non précisée)","p.57 · Mai 2022","p.59 · Juin 2021","p.61 · Juin 2020","p.63 · Mai 2019"]},
 {nom:"Zone 5 (5 sujets)",sujets:["p.66 · Session de mai 2024","p.68 · Session de mai 2023","p.70 · Session de mai 2022","p.72 · Session de mai 2021","p.74 · Année 2017-2018"]},
 {nom:"Zones 6, 7 et 8 (3 sujets)",sujets:["p.77 · Zone 6 · Session de mai 2022","p.80 · Zone 7 · Session de mai 2024","p.83 · Zone 8 · Année 2023-2024"]}],
 conseils:["Commence par un sujet de ta zone, puis essaie les autres zones.","Fais le sujet comme à l’examen : environ 4 heures, sans le cours.","Les corrigés ne sont pas dans ce recueil : compare avec tes cours, ton enseignant ou tes camarades.","Revois d’abord le chapitre correspondant (fonctions, suites, complexes, probabilités…) avant de t’exercer."]};

/* ===== CHANSONS (fichiers mp3 à la racine du dépôt). Ajoutez ici les paroles entre guillemets ===== */
var CHANSONS=[
 {titre:"La Prééminence : On va réussir (version modifiée)",artiste:"La Prééminence",duree:"3 min 12",fichier:"chanson-1-on-va-reussir.mp3",paroles:""},
 {titre:"La Prééminence 2026-2027",artiste:"Jordrey",duree:"4 min 31",fichier:"chanson-2-la-preeminence-2026-2027.mp3",paroles:""},
 {titre:"La Prééminence : Notre heure a sonné",artiste:"Jordrey",duree:"5 min 04",fichier:"chanson-3-notre-heure-a-sonne.mp3",paroles:""}
];

/* ===== ANNONCES ===== */
var ANNONCES=[{titre:"Exemple d’annonce",date:"À définir",texte:"Les annonces officielles du centre apparaîtront ici. Ceci est un modèle, pas une information officielle."}];

/* ===== CALENDRIER : ex. {jour:"Lundi",debut:"16:00",fin:"18:00",matiere:"Mathématiques",type:"Cours"} ===== */
var AGENDA=[{jour:"Lundi",debut:"14:00",fin:"18:00",matiere:"Mathématiques",type:"Cours"},{jour:"Mardi",debut:"14:00",fin:"18:00",matiere:"Mathématiques",type:"Cours"},{jour:"Mercredi",debut:"14:00",fin:"18:00",matiere:"Physique",type:"Cours"},{jour:"Jeudi",debut:"14:00",fin:"18:00",matiere:"SVT",type:"Cours"},{jour:"Vendredi",debut:"14:00",fin:"18:00",matiere:"Chimie",type:"Cours"},{jour:"Samedi",debut:"14:00",fin:"18:00",matiere:"SVT",type:"Cours"}];

/* ===== ÉQUIPE ===== */
var ENCADREURS=[{nom:"MOUAYA Clesh Chakhyna",role:"Responsable du centre et encadreur"}];
