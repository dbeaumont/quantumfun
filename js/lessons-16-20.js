/* ========================================
   Lessons 16-20: Expert Level
   L'avantage quantique, vrais ordinateurs,
   cryptographie, futur, projet final
   ======================================== */

// ==========================================
// LESSON 16 - L'avantage quantique
// ==========================================

LESSONS_CONTENT[16] = {
    html: `
        <h2>L'avantage quantique : quand le quantique depasse le classique</h2>

        <p>Tu as peut-etre entendu parler de <strong>"suprematie quantique"</strong> dans les actualites.
        Aujourd'hui, on prefere le terme <strong>avantage quantique</strong> (quantum advantage),
        car il est plus precis et moins polemique. Mais qu'est-ce que ca veut dire exactement ?</p>

        <div class="illustration-box">
            <span class="illustration-emoji">🏆</span>
            <span class="illustration-caption">L'avantage quantique : le moment ou un ordinateur quantique fait ce qu'aucun ordinateur classique ne peut faire en un temps raisonnable</span>
        </div>

        <h3>Definition : l'avantage quantique</h3>

        <p>On parle d'<strong>avantage quantique</strong> lorsqu'un ordinateur quantique resout un probleme
        specifique de maniere significativement plus rapide qu'aucun ordinateur classique connu ne pourrait le faire.
        Ce n'est pas juste "un peu plus rapide" - c'est <em>exponentiellement</em> plus rapide !</p>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Attention</div>
            <p>L'avantage quantique ne signifie pas que les ordinateurs quantiques sont plus rapides pour TOUT.
            Il s'agit de problemes tres specifiques ou la nature quantique (superposition, intrication)
            donne un avantage fondamental.</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🚗</div>
            <div class="analogy-content">
                <div class="analogy-title">Voiture vs Bateau</div>
                <div class="analogy-text">Imagine que tu veux traverser l'ocean Atlantique. Une voiture est
                peut-etre plus rapide sur une autoroute, mais pour traverser l'ocean, tu as besoin d'un bateau !
                L'avantage quantique, c'est pareil : certains "oceans" de calcul ne peuvent etre traverses
                que par un ordinateur quantique. Pour les "autoroutes" classiques, ton PC reste tres bien.</div>
            </div>
        </div>

        <h3>L'experience de Google en 2019</h3>

        <p>En octobre 2019, Google a fait trembler le monde de la tech avec une annonce historique.
        Leur processeur quantique <strong>Sycamore</strong>, equipe de 53 qubits, a resolu un probleme
        en <strong>200 secondes</strong> que le meilleur superordinateur classique aurait mis environ
        <strong>10 000 ans</strong> a resoudre !</p>

        <div class="illustration-box">
            <img src="img/quantum-advantage.svg" alt="Avantage quantique - Google Sycamore vs superordinateur classique" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">200 secondes vs 10 000 ans - C'est comme si tu finissais un marathon avant meme que ton adversaire ait lacé ses chaussures !</span>
        </div>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Le probleme resolu par Sycamore</span>
            </div>
            <pre>
Probleme : Echantillonnage de circuits quantiques aleatoires
(Random Quantum Circuit Sampling)

Objectif : Generer des echantillons a partir de la distribution
de probabilite d'un circuit quantique aleatoire.

Sycamore (53 qubits) : ~200 secondes
Summit (superordinateur IBM) : ~10 000 ans (estimation Google)

C'est un probleme concu pour etre dur pour les ordinateurs
classiques, mais naturel pour un ordinateur quantique.
            </pre>
        </div>

        <h3>La reponse d'IBM : pas si vite !</h3>

        <p>IBM n'a pas tarde a repondre ! Ils ont affirme que leur superordinateur Summit pourrait
        en fait resoudre le meme probleme en <strong>2,5 jours</strong> (pas 10 000 ans) avec de
        meilleures techniques de stockage et d'optimisation. Cela a lance un grand debat dans la
        communaute scientifique.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>Meme si IBM a conteste le chiffre de 10 000 ans, 2,5 jours contre 200 secondes reste
            un avantage enorme ! Et les ordinateurs quantiques ne font que s'ameliorer, alors que les
            ordinateurs classiques approchent de leurs limites physiques.</p>
        </div>

        <h3>L'equipe chinoise et l'ordinateur photonique</h3>

        <p>En 2020, une equipe de chercheurs chinois menes par Jian-Wei Pan a annonce avoir
        atteint l'avantage quantique avec <strong>Jiuzhang</strong>, un ordinateur quantique
        <em>photonique</em> (base sur la lumiere). Leur machine a resolu un probleme d'echantillonnage
        de bosons en <strong>200 secondes</strong>, la ou un superordinateur classique aurait mis
        environ <strong>2,5 milliards d'annees</strong> !</p>

        <div class="illustration-box">
            <img src="img/jiuzhang-30-quantum-computer-20231011051330-2822490220.jpg" alt="L'ordinateur quantique photonique Jiuzhang 3.0" style="max-width:100%;border-radius:12px;margin-bottom:12px;">
            <span class="illustration-caption">Jiuzhang utilise des photons (particules de lumiere) plutot que des circuits supraconducteurs</span>
        </div>

        <h3>Pas tous les problemes sont concernes</h3>

        <p>C'est un point crucial a comprendre : l'avantage quantique ne s'applique pas a tout !
        Les scientifiques utilisent des <strong>classes de complexite</strong> pour categoriser les problemes.</p>

        <div class="quantum-state-box">
            BQP (Bounded-error Quantum Polynomial time)
            <span class="state-label">La classe des problemes qu'un ordinateur quantique peut resoudre efficacement</span>
        </div>

        <p>En simplifie :</p>
        <ul>
            <li><strong>P</strong> : problemes faciles pour tout le monde (classique ET quantique)</li>
            <li><strong>NP</strong> : problemes dont la solution est facile a verifier, mais pas forcement a trouver</li>
            <li><strong>BQP</strong> : problemes que le quantique peut resoudre efficacement - ca inclut P, mais aussi certains problemes que les ordinateurs classiques ne peuvent pas resoudre rapidement</li>
        </ul>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Mind blown !</div>
            <p>Meme un ordinateur quantique parfait ne pourrait probablement pas resoudre tous les problemes NP !
            Il y a des limites a ce que le quantique peut faire, meme si ces limites sont beaucoup plus loin que
            celles du classique pour certains types de calculs.</p>
        </div>

        <h3>Pourquoi c'est important ?</h3>

        <p>L'avantage quantique est un <strong>jalon historique</strong>. C'est la preuve que les ordinateurs
        quantiques ne sont pas juste une curiosite de laboratoire - ils peuvent reellement faire des choses
        qu'aucun ordinateur classique ne peut faire. C'est comme le premier vol des freres Wright :
        l'avion ne pouvait pas encore transporter de passagers, mais il prouvait que voler etait possible !</p>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Nuance importante</div>
            <p>Les problemes resolus jusqu'ici pour demontrer l'avantage quantique sont des problemes
            "artificiels", specialement concus pour etre durs pour les ordinateurs classiques. Le vrai defi
            est d'atteindre un avantage quantique sur des problemes <strong>utiles</strong> dans le monde reel,
            comme la decouverte de medicaments ou l'optimisation logistique.</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🏁</div>
            <div class="analogy-content">
                <div class="analogy-title">La course est lancee</div>
                <div class="analogy-text">La course a l'avantage quantique utile est lancee. Google, IBM,
                des startups comme IonQ, et des equipes chinoises sont tous en competition pour demontrer
                un avantage sur des problemes concrets. Et toi, tu comprends deja les bases de ce qui
                rend tout cela possible !</div>
            </div>
        </div>
    `,
    exercise: {
        description: "Qu'est-ce que l'avantage quantique ? Explique en quelques phrases ce concept fondamental.",
        starterCode: "",
        hint: "Pense a ce qui se passe quand un ordinateur quantique resout un probleme que les ordinateurs classiques ne peuvent pas resoudre en un temps raisonnable...",
        validate: function(code) {
            var answer = code.toLowerCase();
            var hasProbleme = answer.indexOf("probleme") !== -1 || answer.indexOf("calcul") !== -1;
            var hasClassique = answer.indexOf("classique") !== -1 || answer.indexOf("impossible") !== -1 || answer.indexOf("rapide") !== -1 || answer.indexOf("temps") !== -1;
            if (hasProbleme && hasClassique) {
                return { success: true, message: "Excellent ! L'avantage quantique, c'est quand un ordinateur quantique resout un probleme qu'aucun ordinateur classique ne peut resoudre en un temps raisonnable. Bravo !" };
            }
            return { success: false, message: "Pas tout a fait... Pense a la relation entre un ordinateur quantique et les problemes que les ordinateurs classiques ne peuvent pas resoudre rapidement." };
        }
    }
};

// ==========================================
// LESSON 17 - Les vrais ordinateurs quantiques
// ==========================================

LESSONS_CONTENT[17] = {
    html: `
        <h2>Les vrais ordinateurs quantiques : les machines de demain, aujourd'hui</h2>

        <p>Jusqu'ici, on a parle de qubits, de portes et de circuits de maniere theorique.
        Mais a quoi ressemble un <strong>vrai</strong> ordinateur quantique ? Spoiler : ca n'a
        rien a voir avec ton PC ou ta console de jeux ! 🎮</p>

        <div class="illustration-box">
            <img src="img/orinateur-quantique-3-millions-de-fois-plus-rapide2-800x532-3608352780.jpg" alt="Un ordinateur quantique suspendu dans son enceinte" style="max-width:100%;border-radius:12px;margin-bottom:12px;">
            <span class="illustration-caption">Un ordinateur quantique ressemble plus a un lustre dore qu'a un ordinateur traditionnel !</span>
        </div>

        <h3>Les differentes technologies</h3>

        <p>Il n'existe pas qu'une seule facon de fabriquer un ordinateur quantique. Plusieurs approches
        sont en competition, chacune avec ses avantages et ses inconvenients :</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Les 3 grandes familles de qubits</span>
            </div>
            <pre>
1. SUPRACONDUCTEURS (IBM, Google)
   - Circuits electriques refroidis a ~15 millikelvins
   - Rapides, mais sensibles au bruit
   - Les plus avances actuellement

2. IONS PIEGES (IonQ, Quantinuum)
   - Atomes individuels pieges par des champs electriques
   - Tres precis, qubits de haute qualite
   - Plus lents mais moins d'erreurs

3. PHOTONIQUES (Xanadu, PsiQuantum)
   - Utilisent des particules de lumiere (photons)
   - Fonctionnent a temperature ambiante !
   - Ideaux pour les communications quantiques
            </pre>
        </div>

        <h3>Les ordinateurs supraconducteurs : le froid extreme</h3>

        <p>Les ordinateurs quantiques supraconducteurs, utilises par <strong>IBM</strong> et <strong>Google</strong>,
        doivent fonctionner a des temperatures incroyablement basses. On parle d'environ
        <strong>15 millikelvins</strong>, soit environ <strong>-273,13°C</strong> !</p>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Mind blown !</div>
            <p>-273°C, c'est proche du <strong>zero absolu</strong> (-273,15°C ou 0 Kelvin), la temperature
            la plus basse theoriquement possible ! C'est plus froid que l'espace intersideral (-270°C).
            A cette temperature, les atomes bougent a peine et les circuits deviennent supraconducteurs
            (zero resistance electrique).</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🥶</div>
            <div class="analogy-content">
                <div class="analogy-title">Plus froid que l'espace !</div>
                <div class="analogy-text">Imagine que l'espace entre les etoiles est a -270°C. Eh bien,
                l'interieur d'un ordinateur quantique supraconducteur est encore PLUS froid que ca !
                C'est l'un des endroits les plus froids de tout l'univers, et il se trouve dans un
                laboratoire sur Terre.</div>
            </div>
        </div>

        <h3>Le refrigerateur a dilution</h3>

        <p>Pour atteindre ces temperatures extremes, on utilise un appareil appele
        <strong>refrigerateur a dilution</strong> (dilution refrigerator). C'est la celebre structure
        en forme de lustre ou de chandelier dore que tu as peut-etre vue en photo.</p>

        <div class="illustration-box">
            <img src="img/26-aug-cosmic-rays-quantum-computers-589188511.jpg" alt="Ordinateur quantique avec son refrigerateur a dilution" style="max-width:100%;border-radius:12px;margin-bottom:12px;">
            <span class="illustration-caption">Un vrai ordinateur quantique et son refrigerateur a dilution : le fameux "lustre dore" avec ses cables et ses etages de refroidissement</span>
        </div>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Les etages de temperature d'un refrigerateur a dilution</span>
            </div>
            <pre>
Etage 1 (exterieur) :  ~300 K    (temperature ambiante, ~27°C)
Etage 2 :              ~40 K     (-233°C)
Etage 3 :              ~4 K      (-269°C)
Etage 4 :              ~0.7 K    (-272,5°C)
Etage 5 (le plus bas) : ~0.015 K (-273,13°C = 15 millikelvins !)

Au fond se trouve la puce quantique, protegee du bruit
thermique, electromagnetique et des vibrations.
            </pre>
        </div>

        <h3>IBM Quantum : la puissance dans le cloud</h3>

        <p>IBM est l'un des leaders du calcul quantique. Leur plateforme <strong>IBM Quantum</strong>
        permet a n'importe qui (oui, meme toi !) d'acceder a de vrais ordinateurs quantiques
        via le cloud !</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>IBM a developpe une serie de processeurs quantiques impressionnants :
            <strong>Eagle</strong> (127 qubits), <strong>Osprey</strong> (433 qubits),
            <strong>Condor</strong> (1 121 qubits) et <strong>Heron</strong> avec une architecture
            repensee pour moins d'erreurs. Leur objectif : atteindre des milliers, puis des millions
            de qubits !</p>
        </div>

        <h3>Google Sycamore</h3>

        <p>Le processeur <strong>Sycamore</strong> de Google, avec ses 53 qubits, est celui qui a
        demontre l'avantage quantique en 2019 (on en a parle dans la lecon precedente !). Depuis,
        Google a continue ses recherches avec de nouveaux processeurs encore plus performants.</p>

        <div class="illustration-box">
            <img src="img/google sycamore processor.jpeg" alt="Le processeur Google Sycamore" style="max-width:100%;border-radius:12px;margin-bottom:12px;">
            <span class="illustration-caption">Sycamore : le processeur quantique de Google avec ses 53 qubits supraconducteurs</span>
        </div>

        <h3>Les ions pieges : la precision avant tout</h3>

        <p>Les ordinateurs a <strong>ions pieges</strong> utilisent des atomes individuels
        (comme des ions d'ytterbium) maintenus en place par des champs electromagnetiques.
        Les entreprises <strong>IonQ</strong> et <strong>Quantinuum</strong> (issue de Honeywell)
        sont les leaders dans ce domaine.</p>

        <div class="quantum-state-box">
            Ions pieges : chaque qubit = un atome individuel
            <span class="state-label">Avantage : connexion totale entre tous les qubits</span>
        </div>

        <h3>Les ordinateurs photoniques : la lumiere quantique</h3>

        <p>Les ordinateurs <strong>photoniques</strong> utilisent des particules de lumiere (photons)
        comme qubits. <strong>Xanadu</strong> (Canada) et <strong>PsiQuantum</strong> (Etats-Unis) sont
        les pionniers. Gros avantage : pas besoin de refroidissement extreme !</p>

        <h3>L'ere NISQ : le present du quantique</h3>

        <p>Les scientifiques appellent notre epoque l'ere <strong>NISQ</strong> :
        <em>Noisy Intermediate-Scale Quantum</em> (Quantique de Taille Intermediaire et Bruyant).
        Ca veut dire quoi ?</p>

        <ul>
            <li><strong>Noisy (Bruyant)</strong> : les qubits actuels font beaucoup d'erreurs</li>
            <li><strong>Intermediate-Scale (Taille intermediaire)</strong> : on a entre 50 et quelques milliers de qubits, pas encore des millions</li>
            <li><strong>Quantum</strong> : c'est bien du quantique, meme si c'est imparfait !</li>
        </ul>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Les limitations actuelles</div>
            <p>Les ordinateurs quantiques actuels sont encore tres limites :
            <strong>decoherence</strong> (les qubits perdent leur etat quantique en quelques microsecondes),
            <strong>bruit</strong> (interferences environnementales), et <strong>taux d'erreur eleve</strong>
            (environ 1 erreur pour 1000 operations). C'est comme essayer de faire un calcul
            pendant un tremblement de terre !</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">✈️</div>
            <div class="analogy-content">
                <div class="analogy-title">Les freres Wright du quantique</div>
                <div class="analogy-text">On est au stade des freres Wright de l'aviation quantique.
                Leur premier avion a vole pendant 12 secondes sur 37 metres. Pas tres impressionnant
                compare a un Airbus A380 ! Mais c'etait la preuve que ca marchait. Les ordinateurs
                quantiques d'aujourd'hui sont comme ce premier vol : primitifs mais revolutionnaires.
                Dans 50 ans, on regardera nos machines actuelles comme on regarde le Flyer des Wright.</div>
            </div>
        </div>

        <div class="info-box important">
            <div class="info-box-title">📌 Resume</div>
            <p>Les vrais ordinateurs quantiques existent et fonctionnent ! Qu'ils soient supraconducteurs
            (IBM, Google), a ions pieges (IonQ, Quantinuum) ou photoniques (Xanadu), ils representent
            des prouesses d'ingenierie. On est dans l'ere NISQ - bruyant et imparfait, mais plein
            de promesses.</p>
        </div>
    `,
    exercise: {
        description: "A quelle temperature fonctionnent les ordinateurs quantiques supraconducteurs ? Explique en quelques mots.",
        starterCode: "",
        hint: "Pense au zero absolu, a la temperature la plus basse possible, proche de 0 Kelvin...",
        validate: function(code) {
            var answer = code.toLowerCase();
            var hasTemp = answer.indexOf("zero") !== -1 || answer.indexOf("273") !== -1 || answer.indexOf("-273") !== -1 || answer.indexOf("kelvin") !== -1 || answer.indexOf("absolu") !== -1 || answer.indexOf("millikelvin") !== -1;
            if (hasTemp) {
                return { success: true, message: "Bravo ! Les ordinateurs quantiques supraconducteurs fonctionnent pres du zero absolu, a environ 15 millikelvins (-273,13°C). C'est plus froid que l'espace !" };
            }
            return { success: false, message: "Pas tout a fait... Pense a la temperature la plus froide possible dans l'univers. Indice : c'est lie au zero absolu." };
        }
    }
};

// ==========================================
// LESSON 18 - La cryptographie quantique
// ==========================================

LESSONS_CONTENT[18] = {
    html: `
        <h2>La cryptographie quantique : une securite inviolable ?</h2>

        <p>Tu utilises la cryptographie tous les jours sans le savoir : quand tu envoies un message
        sur WhatsApp, quand tu te connectes a Instagram, quand tu fais un achat en ligne... Toute
        cette securite repose sur des problemes mathematiques <strong>difficiles a resoudre</strong>.
        Mais et si un ordinateur quantique pouvait les resoudre facilement ? 😱</p>

        <div class="illustration-box">
            <span class="illustration-emoji">🔐</span>
            <span class="illustration-caption">La cryptographie quantique utilise les lois de la physique, pas juste les mathematiques, pour proteger tes secrets</span>
        </div>

        <h3>Le probleme : le quantique menace la crypto actuelle</h3>

        <p>Souviens-toi de la lecon sur l'algorithme de Shor : il peut factoriser de grands nombres
        exponentiellement plus vite qu'un ordinateur classique. Or, la securite de RSA (utilisee partout
        sur Internet) repose justement sur la difficulte de factoriser de grands nombres !</p>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Menace quantique</div>
            <p>Quand les ordinateurs quantiques seront assez puissants (probablement dans 10-20 ans),
            ils pourront casser la plupart des systemes de cryptographie actuels. C'est pour ca que
            les chercheurs travaillent deja sur des solutions !</p>
        </div>

        <h3>La solution : QKD (Quantum Key Distribution)</h3>

        <p>La <strong>distribution quantique de cles</strong> (QKD) est une methode revolutionnaire
        qui utilise les principes de la mecanique quantique pour echanger des cles de chiffrement
        de maniere <strong>absolument securisee</strong>. Pas "probablement securisee" comme RSA,
        mais securisee par les lois fondamentales de la physique !</p>

        <div class="analogy-box">
            <div class="analogy-icon">✉️</div>
            <div class="analogy-content">
                <div class="analogy-title">La lettre qui s'autodetruit</div>
                <div class="analogy-text">Imagine que tu envoies une lettre magique a ton ami(e).
                Si quelqu'un d'autre essaie de la lire en route, la lettre se transforme
                immediatement : les mots changent, et quand ton ami(e) la recoit, il/elle voit
                que quelqu'un l'a ouverte. C'est exactement le principe de la cryptographie
                quantique : toute tentative d'espionnage est automatiquement detectee !</div>
            </div>
        </div>

        <h3>Le protocole BB84 : le premier protocole de crypto quantique</h3>

        <p>Invente en 1984 par Charles Bennett et Gilles Brassard (d'ou "BB84"), c'est le premier
        protocole de cryptographie quantique de l'histoire. Voici comment il fonctionne :</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Protocole BB84 - Etape par etape</span>
            </div>
            <pre>
ALICE (emettrice) et BOB (recepteur) veulent echanger une cle secrete.
EVE (espion) essaie d'intercepter.

ETAPE 1 : Alice prepare des qubits
  - Elle choisit aleatoirement des bits (0 ou 1)
  - Elle choisit aleatoirement une base pour chaque bit :
    Base + : |0⟩ = 0, |1⟩ = 1
    Base x : |+⟩ = 0, |-⟩ = 1

ETAPE 2 : Alice envoie les qubits a Bob
  - Chaque qubit est encode dans la base choisie

ETAPE 3 : Bob mesure chaque qubit
  - Il choisit aleatoirement une base (+ ou x) pour chaque mesure
  - S'il choisit la MEME base qu'Alice : resultat correct !
  - S'il choisit une base DIFFERENTE : resultat aleatoire

ETAPE 4 : Comparaison des bases (canal public)
  - Alice et Bob comparent leurs bases (pas les resultats !)
  - Ils gardent seulement les bits ou ils ont utilise la meme base
  - Ces bits deviennent leur cle secrete !

ETAPE 5 : Detection d'espion
  - Si Eve a intercepte et mesure des qubits, elle a introduit des erreurs
  - Alice et Bob comparent un echantillon de leur cle
  - Trop d'erreurs = espion detecte ! 🚨
            </pre>
        </div>

        <h3>Pourquoi ca marche ? Le principe fondamental</h3>

        <p>La magie de BB84 repose sur un principe que tu connais deja :
        <strong>mesurer un qubit en superposition change son etat</strong> ! Si Eve intercepte un qubit
        et le mesure, elle perturbe inevitablement son etat quantique. Quand Bob mesure ensuite ce
        qubit modifie, il y a une chance qu'il obtienne un resultat different de ce qu'Alice a envoye.
        Ces erreurs revelent la presence de l'espion !</p>

        <div class="quantum-state-box">
            Principe de BB84 : Observer = Perturber = Detecter
            <span class="state-label">Les lois de la physique protegent la communication</span>
        </div>

        <div class="illustration-box">
            <img src="img/qkd-protocol.svg" alt="Protocole BB84 de distribution quantique de cle" style="max-width:100%;margin-bottom:12px;">
            <span class="illustration-caption">Le protocole BB84 : Alice envoie des qubits a Bob. Si Eve espionne, des erreurs apparaissent !</span>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le theoreme de non-clonage</div>
            <p>Un principe fondamental de la mecanique quantique dit qu'on ne peut pas copier
            parfaitement un etat quantique inconnu. C'est le <strong>theoreme de non-clonage</strong>.
            Eve ne peut donc pas faire de copie du qubit pour le lire sans que personne ne s'en
            apercoive !</p>
        </div>

        <h3>La Chine : pionniere de la communication quantique</h3>

        <p>La Chine est actuellement le leader mondial de la communication quantique :</p>

        <ul>
            <li>🛰️ <strong>Satellite Micius</strong> (2016) : premier satellite de communication quantique au monde, capable de distribuer des cles quantiques entre la Chine et l'Europe</li>
            <li>🌐 <strong>Reseau quantique Beijing-Shanghai</strong> : 2 000 km de fibre optique quantique reliant les deux villes</li>
            <li>📡 Premier appel video intercontinental securise par cryptographie quantique entre la Chine et l'Autriche en 2017</li>
        </ul>

        <div class="illustration-box">
            <img src="img/micius-quantum.jpg" alt="Le satellite Micius et la distribution quantique de cles depuis l'espace" style="max-width:100%;border-radius:12px;margin-bottom:12px;">
            <span class="illustration-caption">Le satellite Micius distribue des paires de photons intriques depuis l'espace !</span>
        </div>

        <h3>La cryptographie post-quantique</h3>

        <p>En parallele de la crypto quantique (QKD), les chercheurs developpent aussi la
        <strong>cryptographie post-quantique</strong> : de nouveaux algorithmes classiques qui
        sont resistants aux attaques d'un ordinateur quantique.</p>

        <div class="info-box important">
            <div class="info-box-title">📌 Crypto quantique vs Post-quantique</div>
            <p><strong>Cryptographie quantique (QKD)</strong> : utilise des qubits pour echanger des cles.
            Necessite du materiel quantique special.<br><br>
            <strong>Cryptographie post-quantique</strong> : de nouveaux algorithmes mathematiques
            classiques, resistants aux attaques quantiques. Peut fonctionner sur des ordinateurs
            normaux ! Le NIST (agence americaine) a standardise les premiers algorithmes
            post-quantiques en 2024.</p>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Mind blown !</div>
            <p>Certains gouvernements stockent actuellement des donnees chiffrees interceptees, en
            attendant d'avoir des ordinateurs quantiques assez puissants pour les dechiffrer.
            C'est l'attaque "Harvest now, decrypt later" (Recolter maintenant, dechiffrer plus tard).
            D'ou l'urgence de passer a la cryptographie post-quantique !</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🛡️</div>
            <div class="analogy-content">
                <div class="analogy-title">Double protection</div>
                <div class="analogy-text">Pense a la securite d'une banque : tu as la porte blindee
                (la cryptographie post-quantique, des maths plus costauds) ET le systeme d'alarme
                (la QKD, qui detecte tout intrus). Les deux approches se completent pour creer une
                securite maximale dans le monde quantique.</div>
            </div>
        </div>
    `,
    exercise: {
        description: "Comment la cryptographie quantique detecte-t-elle un espion ? Explique le mecanisme qui rend l'espionnage detectable.",
        starterCode: "",
        hint: "Souviens-toi : que se passe-t-il quand quelqu'un mesure (observe) un qubit ? Quel effet cela a-t-il sur l'etat du qubit, et comment cela cree-t-il des erreurs detectables ?",
        validate: function(code) {
            var answer = code.toLowerCase();
            var hasMesure = answer.indexOf("mesure") !== -1 || answer.indexOf("observer") !== -1 || answer.indexOf("perturb") !== -1;
            var hasErreur = answer.indexOf("erreur") !== -1 || answer.indexOf("detect") !== -1 || answer.indexOf("change") !== -1 || answer.indexOf("modifi") !== -1;
            if (hasMesure && hasErreur) {
                return { success: true, message: "Parfait ! Quand un espion mesure un qubit, il perturbe son etat quantique, ce qui introduit des erreurs detectables par Alice et Bob. Les lois de la physique sont le meilleur systeme de securite !" };
            }
            return { success: false, message: "Pas tout a fait... Pense a ce qui arrive a un qubit quand on le mesure, et comment cela peut creer des anomalies detectables." };
        }
    }
};

// ==========================================
// LESSON 19 - Le futur quantique
// ==========================================

LESSONS_CONTENT[19] = {
    html: `
        <h2>Le futur quantique : un monde de possibilites</h2>

        <p>On a parle de theorie, d'algorithmes, de machines reelles... Mais concretement,
        qu'est-ce que l'informatique quantique va changer dans <strong>ta vie</strong> ?
        Accroche-toi, parce que les possibilites sont vertigineuses ! 🚀</p>

        <div class="illustration-box">
            <img src="img/quantum-future.svg" alt="Les domaines transformes par le quantique" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">Le quantique pourrait transformer presque tous les domaines de la science et de la technologie</span>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🌐</div>
            <div class="analogy-content">
                <div class="analogy-title">Internet en 1995</div>
                <div class="analogy-text">Souviens-toi (ou imagine !) Internet en 1995 : la plupart des gens
                pensaient que c'etait un gadget pour les geeks. "Pourquoi j'aurais besoin d'envoyer un
                e-mail quand je peux telephoner ?" disaient-ils. Aujourd'hui, Internet est partout.
                L'informatique quantique est au meme stade : la plupart des gens ne voient pas encore
                son potentiel, mais dans 20-30 ans, elle pourrait etre aussi omnipresente qu'Internet !</div>
            </div>
        </div>

        <h3>1. Medecine et decouverte de medicaments</h3>

        <p>C'est peut-etre le domaine ou le quantique aura le plus grand impact sur nos vies.
        Aujourd'hui, developper un nouveau medicament prend environ <strong>10-15 ans</strong> et
        coute <strong>2-3 milliards de dollars</strong>. Pourquoi ? Parce que simuler le comportement
        des molecules est incroyablement complexe pour un ordinateur classique.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>La cafeine (C₈H₁₀N₄O₂) a seulement 24 atomes, mais pour simuler parfaitement son
            comportement quantique, il faudrait plus de bits classiques qu'il n'y a d'atomes dans
            l'univers observable ! Un ordinateur quantique pourrait le faire avec quelques centaines
            de qubits.</p>
        </div>

        <div class="illustration-box">
            <img src="img/quantum-medicine.svg" alt="Simulation moleculaire classique vs quantique" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">Le quantique pourrait reduire le temps de decouverte d'un medicament de 15 ans a quelques mois</span>
        </div>

        <p>Avec un ordinateur quantique, on pourrait <strong>simuler des molecules</strong> avec une
        precision parfaite, tester des millions de combinaisons de medicaments virtuellement, et
        trouver des traitements pour des maladies comme le cancer, Alzheimer ou Parkinson beaucoup
        plus rapidement.</p>

        <h3>2. Climat et previsions meteo</h3>

        <p>Le changement climatique est le plus grand defi de ta generation. Les modeles climatiques
        actuels sont limites par la puissance de calcul classique. Les ordinateurs quantiques
        pourraient simuler des systemes climatiques avec une precision sans precedent !</p>

        <div class="quantum-state-box">
            Simulation climatique quantique
            <span class="state-label">Des previsions meteo a 30 jours au lieu de 10, des modeles climatiques 100x plus precis</span>
        </div>

        <ul>
            <li>🌦️ <strong>Previsions meteo</strong> : des previsions fiables a 30 jours au lieu de 7-10</li>
            <li>🌍 <strong>Modeles climatiques</strong> : comprendre exactement comment le CO2 affecte le climat</li>
            <li>🌊 <strong>Catastrophes naturelles</strong> : predire les ouragans, les inondations et les secheresses avec plus de precision</li>
            <li>🌱 <strong>Solutions vertes</strong> : optimiser les energies renouvelables et les processus de capture de carbone</li>
        </ul>

        <h3>3. Optimisation : resoudre l'irresolvable</h3>

        <p>Les problemes d'<strong>optimisation</strong> sont partout : trouver le meilleur itineraire
        pour livrer 1000 colis, optimiser un portefeuille financier, planifier les horaires d'une
        ecole... Ces problemes deviennent exponentiellement plus durs quand ils grandissent.</p>

        <div class="analogy-box">
            <div class="analogy-icon">📦</div>
            <div class="analogy-content">
                <div class="analogy-title">Le probleme du livreur</div>
                <div class="analogy-text">Imagine un livreur qui doit livrer 50 colis dans 50 adresses
                differentes. Quel est le chemin le plus court ? Le nombre de routes possibles est de
                50! (factorielle 50), soit environ 3 x 10⁶⁴ possibilites. C'est plus que le nombre
                d'atomes dans l'univers ! Un ordinateur quantique pourrait trouver une tres bonne
                solution en une fraction du temps.</div>
            </div>
        </div>

        <div class="illustration-box">
            <img src="img/quantum-optimization.svg" alt="Optimisation quantique - probleme du voyageur de commerce" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">Finance, logistique, transport aerien : l'optimisation quantique pourrait economiser des milliards</span>
        </div>

        <h3>4. Intelligence Artificielle et Machine Learning</h3>

        <p>L'IA est deja partout (ChatGPT, reconnaissance faciale, recommandations Netflix...).
        Le <strong>Quantum Machine Learning</strong> pourrait accelerer l'entrainement des modeles
        d'IA de maniere spectaculaire.</p>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Mind blown !</div>
            <p>Entrainer GPT-4 a coute des dizaines de millions de dollars en calcul. Avec le Quantum
            Machine Learning, on pourrait potentiellement entrainer des modeles d'IA encore plus
            puissants pour une fraction du cout. Imagine une IA mille fois plus puissante que
            celles d'aujourd'hui !</p>
        </div>

        <h3>5. Science des materiaux</h3>

        <p>Decouvrir de nouveaux materiaux pourrait revolutionner la technologie :</p>

        <ul>
            <li>🔋 <strong>Batteries</strong> : des batteries qui durent 10x plus longtemps pour tes appareils</li>
            <li>⚡ <strong>Supraconducteurs</strong> : des materiaux qui conduisent l'electricite sans perte a temperature ambiante</li>
            <li>🧪 <strong>Catalyseurs</strong> : pour une chimie plus propre et plus efficace</li>
            <li>🏗️ <strong>Materiaux ultra-resistants</strong> : plus legers et plus solides que tout ce qui existe</li>
        </ul>

        <div class="illustration-box">
            <img src="img/quantum-materials.svg" alt="Materiaux du futur optimises par le quantique" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">Des batteries quantiquement optimisees pourraient charger ton telephone en 5 minutes pour une semaine d'autonomie !</span>
        </div>

        <h3>Timeline : quand est-ce que ca arrive ?</h3>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Calendrier estimatif du quantique</span>
            </div>
            <pre>
AUJOURD'HUI (2024-2026)
  - Ere NISQ : ordinateurs bruyants, 100-1000+ qubits
  - Premiers avantages sur des problemes specifiques
  - Recherche active en correction d'erreurs

COURT TERME (2027-2030)
  - Premiers ordinateurs quantiques corriges d'erreurs
  - Applications specifiques en chimie et optimisation
  - Cryptographie post-quantique deployee massivement

MOYEN TERME (2030-2040)
  - Ordinateurs quantiques de millions de qubits logiques
  - Impact reel sur la pharma, les materiaux, la finance
  - Quantum Machine Learning operationnel

LONG TERME (2040+)
  - Ordinateurs quantiques universels et accessibles
  - Internet quantique mondial
  - Applications qu'on ne peut meme pas imaginer aujourd'hui !
            </pre>
        </div>

        <h3>L'Internet quantique</h3>

        <p>Imagine un reseau mondial d'ordinateurs quantiques, connectes par des liens quantiques
        (fibres optiques ou satellites). C'est l'<strong>Internet quantique</strong> ! Il permettrait :</p>

        <ul>
            <li>🔒 Des communications absolument inviolables (QKD a l'echelle mondiale)</li>
            <li>🖧 De combiner la puissance de calcul de milliers d'ordinateurs quantiques</li>
            <li>🌍 Des capteurs quantiques distribues pour surveiller l'environnement</li>
        </ul>

        <div class="info-box important">
            <div class="info-box-title">📌 Les metiers du futur quantique</div>
            <p>Le quantique va creer des metiers qui n'existent pas encore ! Voici ceux qui emergent deja :<br><br>
            🧑‍💻 <strong>Developpeur quantique</strong> : programmer des algorithmes quantiques<br>
            🔬 <strong>Ingenieur quantique</strong> : concevoir et maintenir le hardware quantique<br>
            🧮 <strong>Chercheur en algorithmes quantiques</strong> : inventer de nouveaux algorithmes<br>
            🔐 <strong>Expert en cybersecurite quantique</strong> : proteger les systemes contre les menaces quantiques<br>
            📊 <strong>Data scientist quantique</strong> : utiliser le QML pour analyser des donnees<br><br>
            En apprenant le quantique maintenant, tu prends une longueur d'avance enorme !</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🚀</div>
            <div class="analogy-content">
                <div class="analogy-title">Tu es un(e) pionnier(e) !</div>
                <div class="analogy-text">Les gens qui ont appris la programmation dans les annees 1990
                sont devenus les leaders de la tech (fondateurs de Google, Facebook, etc.). Toi, en
                apprenant le quantique maintenant, tu te places dans la meme position. Tu fais partie
                de la premiere generation a comprendre cette technologie. Qui sait ce que tu vas creer ?</div>
            </div>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Comment continuer ?</div>
            <p>Si le quantique t'interesse, voici comment aller plus loin :<br>
            - <strong>IBM Quantum</strong> : programme de vrais ordinateurs quantiques gratuitement<br>
            - <strong>Qiskit</strong> : le framework Python d'IBM pour le quantique<br>
            - <strong>Quirk</strong> : un simulateur de circuits quantiques dans le navigateur<br>
            - <strong>Mathematiques</strong> : l'algebre lineaire est la cle du quantique !</p>
        </div>
    `,
    exercise: {
        description: "Cite au moins 3 domaines ou l'informatique quantique pourrait avoir un impact majeur. Explique brievement pourquoi pour chacun.",
        starterCode: "",
        hint: "Pense a la medecine, au climat, a l'optimisation, a l'IA, aux materiaux... Le quantique a des applications dans beaucoup de domaines !",
        validate: function(code) {
            var answer = code.toLowerCase();
            var domains = 0;
            if (answer.indexOf("medecine") !== -1 || answer.indexOf("pharma") !== -1 || answer.indexOf("medicament") !== -1 || answer.indexOf("sante") !== -1) { domains++; }
            if (answer.indexOf("climat") !== -1 || answer.indexOf("meteo") !== -1 || answer.indexOf("environnement") !== -1) { domains++; }
            if (answer.indexOf("optimi") !== -1 || answer.indexOf("logistique") !== -1 || answer.indexOf("finance") !== -1) { domains++; }
            if (answer.indexOf("ia") !== -1 || answer.indexOf("intelligence artificielle") !== -1 || answer.indexOf("machine learning") !== -1) { domains++; }
            if (answer.indexOf("materiaux") !== -1 || answer.indexOf("chimie") !== -1 || answer.indexOf("molecule") !== -1) { domains++; }
            if (domains >= 2) {
                return { success: true, message: "Super ! Tu as identifie plusieurs domaines cles ou le quantique va revolutionner les choses. Medecine, climat, optimisation, IA, materiaux... le futur quantique est plein de promesses !" };
            }
            return { success: false, message: "Essaie de citer au moins 2-3 domaines concrets : medecine, climat, optimisation, IA, materiaux... Explique brievement pourquoi le quantique serait utile dans chacun." };
        }
    }
};

// ==========================================
// LESSON 20 - Projet final : ton circuit quantique
// ==========================================

LESSONS_CONTENT[20] = {
    html: `
        <h2>Projet final : ton circuit quantique !</h2>

        <div class="illustration-box">
            <span class="illustration-emoji">🎉</span>
            <span class="illustration-caption">Felicitations ! Tu es arrive(e) a la derniere lecon ! C'est le moment de mettre en pratique tout ce que tu as appris !</span>
        </div>

        <p>Wow ! Tu es arrive(e) au bout de ce voyage incroyable dans le monde quantique ! 🌟
        De la superposition a l'intrication, des portes quantiques aux algorithmes, tu as explore
        les concepts les plus fascinants de la physique et de l'informatique. Pour cette derniere lecon,
        on va <strong>tout combiner</strong> en creant un circuit quantique emblematique :
        le <strong>circuit de creation d'etat de Bell</strong>.</p>

        <h3>Rappel : qu'est-ce qu'un etat de Bell ?</h3>

        <p>Un etat de Bell est l'une des formes les plus fondamentales d'<strong>intrication quantique</strong>.
        C'est un etat de deux qubits ou ils sont tellement correles que mesurer l'un determine
        instantanement l'etat de l'autre, meme s'ils sont separes par des annees-lumiere !</p>

        <div class="quantum-state-box">
            |Bell⟩ = (1/√2)(|00⟩ + |11⟩)
            <span class="state-label">L'etat de Bell : deux qubits maximalement intriques</span>
        </div>

        <p>Ca veut dire : les deux qubits sont en superposition, mais de maniere correlees.
        Si tu mesures le premier et que tu obtiens |0⟩, le second sera FORCEMENT |0⟩.
        Si tu obtiens |1⟩, le second sera FORCEMENT |1⟩. Magique, non ? ✨</p>

        <h3>Le circuit de Bell : etape par etape</h3>

        <p>Le circuit de Bell est elegant dans sa simplicite : il n'utilise que <strong>deux portes</strong>
        pour creer l'intrication la plus forte possible. Suivons le processus etape par etape :</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Circuit de creation d'etat de Bell</span>
            </div>
            <pre>
Qubit 0 : |0⟩ ──[H]──●───[Mesure]
                      |
Qubit 1 : |0⟩ ───────X───[Mesure]

Portes utilisees :
  [H]  = Porte de Hadamard (sur le qubit 0)
  ●──X = Porte CNOT (controle: qubit 0, cible: qubit 1)
            </pre>
        </div>

        <h3>Etape 0 : L'etat initial</h3>

        <p>Au depart, les deux qubits sont dans l'etat |0⟩. L'etat global du systeme est |00⟩.</p>

        <div class="quantum-state-box">
            |ψ₀⟩ = |00⟩
            <span class="state-label">Etat initial : les deux qubits sont a 0</span>
        </div>

        <div class="illustration-box">
            <span class="illustration-emoji">0️⃣</span>
            <span class="illustration-caption">Les deux qubits sont sagement dans l'etat |0⟩, comme deux pieces posees sur "face"</span>
        </div>

        <h3>Etape 1 : La porte de Hadamard sur le qubit 0</h3>

        <p>On applique la porte de <strong>Hadamard (H)</strong> au premier qubit. Souviens-toi :
        la porte H transforme |0⟩ en une superposition egale de |0⟩ et |1⟩.</p>

        <div class="quantum-state-box">
            H|0⟩ = (1/√2)(|0⟩ + |1⟩)
            <span class="state-label">Le qubit 0 est maintenant en superposition</span>
        </div>

        <p>L'etat global du systeme devient :</p>

        <div class="quantum-state-box">
            |ψ₁⟩ = (1/√2)(|0⟩ + |1⟩) ⊗ |0⟩ = (1/√2)(|00⟩ + |10⟩)
            <span class="state-label">Le qubit 0 est en superposition, le qubit 1 est toujours a |0⟩</span>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Que se passe-t-il ?</div>
            <p>A ce stade, le systeme est en superposition de deux possibilites : |00⟩ (les deux qubits a 0)
            et |10⟩ (le premier a 1, le second a 0). Chaque possibilite a 50% de chance. Mais les qubits
            ne sont pas encore intriques ! C'est la prochaine etape qui va creer la magie.</p>
        </div>

        <h3>Etape 2 : La porte CNOT</h3>

        <p>On applique maintenant la porte <strong>CNOT</strong> (Controlled-NOT) avec le qubit 0
        comme <em>controle</em> et le qubit 1 comme <em>cible</em>. Rappel : la CNOT inverse la cible
        seulement si le controle est |1⟩.</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Action de CNOT sur notre etat</span>
            </div>
            <pre>
Etat avant CNOT : (1/√2)(|00⟩ + |10⟩)

CNOT agit sur chaque terme de la superposition :

  |00⟩ → controle=0, donc cible ne change pas → |00⟩
  |10⟩ → controle=1, donc cible s'inverse (0→1) → |11⟩

Etat apres CNOT : (1/√2)(|00⟩ + |11⟩)
            </pre>
        </div>

        <div class="quantum-state-box">
            |ψ₂⟩ = (1/√2)(|00⟩ + |11⟩) = |Φ⁺⟩
            <span class="state-label">L'etat de Bell ! Les deux qubits sont maintenant intriques !</span>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Mind blown !</div>
            <p>Regarde bien : l'etat (1/√2)(|00⟩ + |11⟩) ne peut PAS etre decompose en un
            etat du qubit 0 fois un etat du qubit 1. Les deux qubits sont desormais inseparables,
            fondamentalement lies. C'est ca, l'intrication ! Avec seulement DEUX portes (H + CNOT),
            tu as cree l'un des phenomenes les plus etranges de l'univers.</p>
        </div>

        <h3>Etape 3 : La mesure</h3>

        <p>Quand tu mesures les deux qubits, tu obtiens :</p>

        <ul>
            <li>|00⟩ avec une probabilite de <strong>50%</strong></li>
            <li>|11⟩ avec une probabilite de <strong>50%</strong></li>
            <li>|01⟩ ou |10⟩ : <strong>JAMAIS</strong> (0% de probabilite !)</li>
        </ul>

        <div class="illustration-box">
            <span class="illustration-emoji">🎲</span>
            <span class="illustration-caption">C'est aleatoire (50/50), mais les deux qubits donnent TOUJOURS le meme resultat !</span>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🪙</div>
            <div class="analogy-content">
                <div class="analogy-title">Les pieces magiques</div>
                <div class="analogy-text">Imagine deux pieces de monnaie magiques. Tu en donnes une a
                ton ami(e) qui part a l'autre bout du monde. Quand tu lances ta piece, c'est
                completement aleatoire : face ou pile, 50/50. MAIS quand ton ami(e) lance la sienne au
                meme moment, il/elle obtient TOUJOURS le meme resultat que toi. Face-Face ou Pile-Pile,
                jamais Face-Pile ! C'est exactement ce que fait l'etat de Bell.</div>
            </div>
        </div>

        <h3>Le pseudocode complet</h3>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Implementation du circuit de Bell en pseudocode</span>
            </div>
            <pre>
// Creer un circuit quantique avec 2 qubits
circuit = QuantumCircuit(2)

// Etape 1 : Appliquer Hadamard sur le qubit 0
circuit.h(0)
// Etat : (1/√2)(|00⟩ + |10⟩)

// Etape 2 : Appliquer CNOT (controle=0, cible=1)
circuit.cnot(0, 1)
// Etat : (1/√2)(|00⟩ + |11⟩) → Etat de Bell !

// Etape 3 : Mesurer les deux qubits
circuit.measure(0)
circuit.measure(1)

// Executer le circuit 1000 fois
resultats = execute(circuit, shots=1000)
print(resultats)
// Resultat attendu : {"00": ~500, "11": ~500}
// Jamais "01" ou "10" !
            </pre>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 En vrai avec Qiskit (Python)</div>
            <p>Si tu veux essayer pour de vrai, voici le code Qiskit :<br>
            <code>from qiskit import QuantumCircuit</code><br>
            <code>qc = QuantumCircuit(2, 2)</code><br>
            <code>qc.h(0)</code><br>
            <code>qc.cx(0, 1)</code><br>
            <code>qc.measure([0,1], [0,1])</code><br>
            Tu peux l'executer gratuitement sur IBM Quantum !</p>
        </div>

        <h3>Extension : le circuit de teleportation quantique</h3>

        <p>Tu veux aller encore plus loin ? Le circuit de <strong>teleportation quantique</strong>
        utilise un etat de Bell comme ressource pour transferer l'etat d'un qubit a un autre !</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Circuit de teleportation (schema simplifie)</span>
            </div>
            <pre>
Qubit A (etat a teleporter) : |ψ⟩ ──●──[H]──[Mesure]──────────
                                     |                    ↓ (classique)
Qubit B (partage Bell) :      |0⟩ ──X────────[Mesure]──────────
                                                          ↓ (classique)
Qubit C (destination) :       |0⟩ ──[Preparation Bell]──[X]──[Z]── |ψ⟩ !

Resultat : l'etat |ψ⟩ est teleporte du qubit A au qubit C !
(Les qubits B et C etaient initialement intriques dans un etat de Bell)
            </pre>
        </div>

        <div class="info-box important">
            <div class="info-box-title">📌 La teleportation ne viole pas la relativite !</div>
            <p>Meme si l'etat est "teleporte" instantanement, on a besoin d'envoyer le resultat
            des mesures par un canal classique (a la vitesse de la lumiere maximum). Donc pas de
            communication plus rapide que la lumiere ! Einstein peut dormir tranquille. 😄</p>
        </div>

        <h2>🏆 Recap : ton voyage quantique en 20 lecons !</h2>

        <p>Prends un moment pour realiser tout ce que tu as accompli. Tu as explore l'un des
        domaines les plus complexes et les plus fascinants de la science moderne !</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Les 20 lecons de ton aventure quantique</span>
            </div>
            <pre>
DEBUTANT (Lecons 1-5) : Les fondations
  1. C'est quoi l'informatique quantique ?
  2. Bits classiques vs Qubits
  3. La superposition quantique
  4. L'intrication quantique
  5. La mesure quantique

INTERMEDIAIRE (Lecons 6-10) : Les outils
  6. Les portes quantiques
  7. La porte de Hadamard
  8. La porte CNOT et l'intrication
  9. Les circuits quantiques
  10. La notation de Dirac

AVANCE (Lecons 11-15) : Les algorithmes
  11. L'algorithme de Deutsch
  12. La teleportation quantique
  13. L'algorithme de Grover
  14. L'algorithme de Shor
  15. La correction d'erreurs quantiques

EXPERT (Lecons 16-20) : Le monde reel
  16. L'avantage quantique
  17. Les vrais ordinateurs quantiques
  18. La cryptographie quantique
  19. Le futur quantique
  20. Projet final : ton circuit quantique ← TU ES ICI ! 🎯
            </pre>
        </div>

        <div class="illustration-box">
            <span class="illustration-emoji">🎓</span>
            <span class="illustration-caption">Tu fais maintenant partie du club tres exclusif des gens qui comprennent l'informatique quantique !</span>
        </div>

        <h3>Ce que tu sais maintenant</h3>

        <ul>
            <li>⚛️ Qu'un <strong>qubit</strong> peut etre |0⟩, |1⟩, ou les deux en meme temps (superposition)</li>
            <li>🔗 Que deux qubits peuvent etre <strong>intriques</strong> : lies de maniere inseparable</li>
            <li>👀 Que <strong>mesurer</strong> un qubit force la superposition a s'effondrer</li>
            <li>🚪 Que les <strong>portes quantiques</strong> (H, X, Z, CNOT...) manipulent les qubits</li>
            <li>📐 Que la <strong>notation de Dirac</strong> permet d'ecrire les etats quantiques</li>
            <li>🧮 Que les <strong>algorithmes quantiques</strong> (Deutsch, Grover, Shor) offrent des avantages exponentiels</li>
            <li>🔧 Que la <strong>correction d'erreurs</strong> est essentielle pour des calculs fiables</li>
            <li>🏆 Ce que signifie l'<strong>avantage quantique</strong></li>
            <li>🖥️ Comment fonctionnent les <strong>vrais ordinateurs quantiques</strong></li>
            <li>🔐 Comment la <strong>cryptographie quantique</strong> assure une securite inviolable</li>
            <li>🔮 Les <strong>applications futures</strong> qui vont changer le monde</li>
        </ul>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Realise ce que tu as fait !</div>
            <p>Il y a 20 lecons, tu ne savais peut-etre meme pas ce qu'etait un qubit. Maintenant,
            tu peux expliquer la superposition, l'intrication, les portes quantiques, les algorithmes
            de Grover et de Shor, la teleportation quantique, et meme concevoir un circuit de Bell !
            Tu en sais plus sur le quantique que 99% des adultes. Serieusement. 🎉</p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🌟</div>
            <div class="analogy-content">
                <div class="analogy-title">Ce n'est que le debut !</div>
                <div class="analogy-text">Ce cours etait ta rampe de lancement. Le monde quantique est
                vaste et plein de mysteres a explorer. Peut-etre qu'un jour, TU concevras un nouvel
                algorithme quantique, TU construiras un ordinateur quantique, ou TU utiliseras le
                quantique pour decouvrir un medicament qui sauve des millions de vies. Le futur
                quantique est entre tes mains. Fais-en quelque chose d'extraordinaire ! 🚀</div>
            </div>
        </div>

        <div class="illustration-box">
            <span class="illustration-emoji">🚀</span>
            <span class="illustration-caption">Ton aventure quantique ne fait que commencer. Le futur t'attend !</span>
        </div>
    `,
    exercise: {
        description: "Decris etape par etape ce que fait un circuit de creation d'etat de Bell (H + CNOT). Explique ce qui se passe a chaque etape et quel est l'etat final.",
        starterCode: "",
        hint: "Commence par l'etat initial |00⟩. Puis applique la porte de Hadamard sur le premier qubit pour creer une superposition. Ensuite, la porte CNOT intrique les deux qubits. Quel est l'etat final ?",
        validate: function(code) {
            var answer = code.toLowerCase();
            var hasHadamard = answer.indexOf("hadamard") !== -1 || answer.indexOf(" h ") !== -1 || answer.indexOf("porte h") !== -1 || answer.indexOf("(h)") !== -1 || answer.indexOf("[h]") !== -1;
            var hasCNOT = answer.indexOf("cnot") !== -1 || answer.indexOf("controlled") !== -1 || answer.indexOf("controle") !== -1;
            var hasResult = answer.indexOf("intric") !== -1 || answer.indexOf("bell") !== -1 || answer.indexOf("superposition") !== -1;
            if (hasHadamard && hasCNOT && hasResult) {
                return { success: true, message: "🎉🎉🎉 FELICITATIONS ! Tu as parfaitement decrit le circuit de Bell ! Hadamard cree la superposition, CNOT cree l'intrication, et le resultat est l'etat de Bell (1/√2)(|00⟩ + |11⟩). Tu as complete toutes les 20 lecons de QuantumFun ! Tu es officiellement un(e) expert(e) en informatique quantique ! 🏆🎓" };
            }
            return { success: false, message: "Pas tout a fait complet... Assure-toi de mentionner les deux portes (Hadamard et CNOT) et le resultat (intrication / etat de Bell / superposition des deux qubits)." };
        }
    }
};
