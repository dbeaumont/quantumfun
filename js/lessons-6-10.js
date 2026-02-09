/* ========================================
   Lessons 6-10: Portes quantiques, Hadamard,
   CNOT, Circuits et Notation de Dirac
   ======================================== */

// =============================================
// LESSON 6 : Les portes quantiques
// =============================================
LESSONS_CONTENT[6] = {
    html: `
        <h2>Les portes quantiques : les commandes de l'univers quantique</h2>

        <p>
            Tu connais les portes logiques en informatique classique : AND, OR, NOT...
            Elles transforment des bits en d'autres bits. Eh bien, dans le monde quantique,
            on a aussi des <strong>portes</strong>, mais elles sont beaucoup plus cool !
            Les <strong>portes quantiques</strong> sont des operations qu'on applique sur
            les qubits pour modifier leur etat. C'est avec elles qu'on "programme"
            un ordinateur quantique.
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🚦</div>
            <div class="analogy-content">
                <div class="analogy-title">Rues a sens unique vs rues a double sens</div>
                <div class="analogy-text">
                    Les portes classiques sont comme des <strong>rues a sens unique</strong> :
                    une fois que tu es passe, tu ne peux pas revenir en arriere. Si tu fais
                    un AND de deux bits, tu ne peux pas retrouver les bits d'origine a partir
                    du resultat. Les portes quantiques, elles, sont comme des
                    <strong>rues a double sens</strong> : chaque operation est
                    <em>reversible</em>. Tu peux toujours revenir a l'etat de depart !
                </div>
            </div>
        </div>

        <h2>La porte X : le NOT quantique</h2>

        <p>
            La porte la plus simple, c'est la <strong>porte X</strong>, aussi appelee
            <strong>porte NOT quantique</strong>. Son job ? Inverser l'etat du qubit.
            C'est aussi simple que ca :
        </p>

        <div class="illustration-box">
            <img src="img/quantum-gates.svg" alt="Les portes quantiques X, H et Z" style="max-width:100%;margin-bottom:12px;">
            <span class="illustration-caption">Les trois portes quantiques fondamentales : X (NOT), H (Hadamard) et Z (Phase)</span>
        </div>

        <div class="quantum-state-box">
            X|0⟩ = |1⟩ <span class="state-label">Le qubit passe de 0 a 1</span>
        </div>

        <div class="quantum-state-box">
            X|1⟩ = |0⟩ <span class="state-label">Le qubit passe de 1 a 0</span>
        </div>

        <p>
            C'est exactement comme appuyer sur un interrupteur : si la lumiere est eteinte,
            elle s'allume, et inversement. Simple, non ? Mais attention, si le qubit est
            en <em>superposition</em>, la porte X inverse les amplitudes des deux etats.
            C'est la que ca devient quantique !
        </p>

        <h2>La porte Z : le changement de phase</h2>

        <p>
            La <strong>porte Z</strong> est plus subtile. Elle ne change pas la probabilite
            de mesurer |0⟩ ou |1⟩, mais elle modifie la <strong>phase</strong> du qubit.
            Concretement :
        </p>

        <div class="quantum-state-box">
            Z|0⟩ = |0⟩ <span class="state-label">Rien ne change pour |0⟩</span>
        </div>

        <div class="quantum-state-box">
            Z|1⟩ = -|1⟩ <span class="state-label">Le signe de |1⟩ est inverse !</span>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>
                La phase, c'est un peu comme la "couleur" invisible du qubit. Tu ne peux pas
                la voir directement quand tu mesures, mais elle influence comment le qubit
                interagit avec d'autres qubits et d'autres portes. C'est un ingredient secret
                qui rend les calculs quantiques si puissants !
            </p>
        </div>

        <h2>Representation matricielle</h2>

        <p>
            Les portes quantiques sont representees par des <strong>matrices</strong>.
            Oui, les maths du lycee servent a quelque chose ! Voici les matrices des
            portes X et Z :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Matrices des portes X et Z</span>
            </div>
            <pre>
Porte X (NOT) :          Porte Z (Phase) :

| 0  1 |                 | 1   0 |
| 1  0 |                 | 0  -1 |

Pour appliquer une porte, on multiplie
la matrice par le vecteur d'etat du qubit.</pre>
        </div>

        <p>
            Pas de panique si les matrices te font peur ! L'important, c'est de comprendre
            ce que chaque porte <em>fait</em> au qubit. Les matrices, c'est juste la facon
            mathematique de le decrire.
        </p>

        <h2>La reversibilite : le super-pouvoir quantique</h2>

        <div class="illustration-box">
            <span class="illustration-emoji">⏪</span>
            <span class="illustration-caption">Chaque porte quantique a son inverse : on peut toujours "rembobiner"</span>
        </div>

        <p>
            Une propriete fondamentale des portes quantiques : elles sont toutes
            <strong>reversibles</strong>. Ca veut dire que pour chaque porte, il existe
            une porte inverse qui annule son effet. Par exemple, la porte X est sa propre
            inverse : si tu l'appliques deux fois, tu reviens a l'etat de depart !
        </p>

        <div class="quantum-state-box">
            X(X|0⟩) = X|1⟩ = |0⟩ <span class="state-label">Deux X s'annulent</span>
        </div>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Difference fondamentale</div>
            <p>
                En informatique classique, la porte AND prend 2 bits et donne 1 bit :
                on perd de l'information. Impossible de revenir en arriere ! En quantique,
                chaque porte conserve toute l'information. C'est obligatoire, car la
                mecanique quantique est fondamentalement reversible (avant la mesure).
            </p>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Le savais-tu ?</div>
            <p>
                Il existe une infinite de portes quantiques possibles ! Contrairement aux
                portes classiques (AND, OR, NOT...) qui sont en nombre limite, les portes
                quantiques peuvent effectuer n'importe quelle rotation sur la sphere de
                Bloch. C'est comme avoir une telecommande avec une infinite de boutons !
            </p>
        </div>
    `,
    exercise: {
        description: "Que fait la porte X (NOT) sur un qubit dans l'etat |0⟩ ? Explique avec tes mots ce qui se passe.",
        starterCode: "La porte X appliquee a |0⟩ donne : ",
        hint: "Pense a un interrupteur : la porte X inverse l'etat du qubit. Si le qubit est dans l'etat |0⟩, que devient-il ?",
        validate: function(code) {
            var lower = code.toLowerCase();
            if (lower.indexOf("|1") !== -1 || lower.indexOf("inverse") !== -1 || lower.indexOf("retourne") !== -1 || lower.indexOf("flip") !== -1) {
                return { success: true, message: "Bravo ! La porte X (NOT) inverse l'etat du qubit : |0⟩ devient |1⟩ et vice versa. C'est la porte quantique la plus intuitive !" };
            }
            return { success: false, message: "Pas tout a fait... Pense a ce que fait un NOT classique : il inverse le bit. La porte X fait pareil avec un qubit. Quel etat obtient-on en inversant |0⟩ ?" };
        }
    }
};

// =============================================
// LESSON 7 : La porte de Hadamard
// =============================================
LESSONS_CONTENT[7] = {
    html: `
        <h2>La porte de Hadamard : la reine des portes quantiques</h2>

        <p>
            Si les portes quantiques etaient des super-heros, la <strong>porte de Hadamard</strong>
            (notee <strong>H</strong>) serait la plus puissante de toutes. Pourquoi ?
            Parce que c'est elle qui cree la <strong>superposition</strong> ! Sans elle, un
            ordinateur quantique ne serait pas plus utile qu'un ordinateur classique.
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🪙</div>
            <div class="analogy-content">
                <div class="analogy-title">Lancer une piece en l'air</div>
                <div class="analogy-text">
                    Imagine une piece posee sur la table, cote face visible (c'est l'etat |0⟩).
                    La porte de Hadamard, c'est comme <strong>lancer cette piece en l'air</strong> :
                    tant qu'elle tourne, elle est a la fois face ET pile ! C'est ca, la
                    superposition. Et quand la piece retombe (la mesure), elle choisit
                    face ou pile avec une probabilite de 50/50.
                </div>
            </div>
        </div>

        <h2>H appliquee a |0⟩ : superposition parfaite</h2>

        <p>
            Quand on applique la porte H a un qubit dans l'etat |0⟩, on obtient une
            <strong>superposition egale</strong> de |0⟩ et |1⟩ :
        </p>

        <div class="quantum-state-box">
            H|0⟩ = (|0⟩ + |1⟩) / √2 <span class="state-label">Superposition egale : 50% de chance pour chaque etat</span>
        </div>

        <div class="illustration-box">
            <img src="img/hadamard-gate.svg" alt="Porte Hadamard - effet sur les qubits" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">Apres Hadamard, le qubit est parfaitement equilibre entre |0⟩ et |1⟩</span>
        </div>

        <p>
            Le facteur <strong>1/√2</strong> (environ 0.707) est la pour que les probabilites
            totales fassent bien 1. Rappelle-toi : la probabilite, c'est l'amplitude au carre.
            (1/√2)² = 1/2, donc 50% pour |0⟩ et 50% pour |1⟩. Les maths sont belles, non ?
        </p>

        <h2>H appliquee a |1⟩ : superposition avec un twist</h2>

        <p>
            Et si on applique H a |1⟩ ? On obtient aussi une superposition, mais avec
            une difference subtile :
        </p>

        <div class="quantum-state-box">
            H|1⟩ = (|0⟩ - |1⟩) / √2 <span class="state-label">Notez le signe MOINS devant |1⟩ !</span>
        </div>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention au signe !</div>
            <p>
                Le signe moins dans (|0⟩ - |1⟩)/√2 ne change pas les probabilites de mesure :
                c'est toujours 50/50. Mais ce signe negatif est une difference de <strong>phase</strong>
                qui devient cruciale quand le qubit interagit avec d'autres qubits. Ne le
                sous-estime jamais !
            </p>
        </div>

        <h2>La matrice de Hadamard</h2>

        <p>
            Voici a quoi ressemble la porte de Hadamard sous forme de matrice :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">La matrice de Hadamard</span>
            </div>
            <pre>
          1   |  1   1 |
H  =  -----  |        |
        √2   |  1  -1 |

En gros : H melange |0⟩ et |1⟩ de maniere
egale, mais avec un signe - pour |1⟩→|1⟩.</pre>
        </div>

        <h2>Le tour de magie : H appliquee deux fois</h2>

        <p>
            Voici un resultat surprenant et magnifique : si tu appliques la porte
            de Hadamard <strong>deux fois de suite</strong> sur le meme qubit, tu
            reviens exactement a l'etat de depart !
        </p>

        <div class="quantum-state-box">
            H(H|0⟩) = H((|0⟩ + |1⟩)/√2) = |0⟩ <span class="state-label">Retour a l'etat initial !</span>
        </div>

        <div class="quantum-state-box">
            HH|ψ⟩ = |ψ⟩ <span class="state-label">H est sa propre inverse : HH = I (identite)</span>
        </div>

        <div class="illustration-box">
            <img src="img/hadamard-gate.svg" alt="Porte Hadamard - H + H = identite" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">H + H = retour au point de depart, comme un aller-retour</span>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🪞</div>
            <div class="analogy-content">
                <div class="analogy-title">Le miroir quantique</div>
                <div class="analogy-text">
                    Appliquer H deux fois, c'est comme se regarder dans un miroir qui
                    reflete un autre miroir : au final, tu te vois exactement comme tu es
                    en vrai ! La premiere application de H "brouille" l'etat en
                    superposition, et la deuxieme "debrouille" tout parfaitement.
                    C'est grace aux interferences quantiques : les termes positifs et
                    negatifs s'annulent exactement comme il faut.
                </div>
            </div>
        </div>

        <h2>Pourquoi H est si importante ?</h2>

        <p>
            La porte de Hadamard est au coeur de presque <em>tous</em> les algorithmes
            quantiques. Voici pourquoi :
        </p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Les 3 super-pouvoirs de H</div>
            <p>
                <strong>1. Creer la superposition</strong> : H transforme un etat defini en
                superposition, permettant au qubit d'explorer plusieurs possibilites en parallele.<br><br>
                <strong>2. Permettre l'interference</strong> : en combinant H avec d'autres portes,
                on peut faire en sorte que les "bons" resultats se renforcent et les "mauvais"
                s'annulent.<br><br>
                <strong>3. Changer de base</strong> : H permet de passer de la base {|0⟩, |1⟩}
                a la base {|+⟩, |-⟩}, ce qui ouvre de nouvelles possibilites de calcul.
            </p>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Fun fact</div>
            <p>
                Dans l'algorithme de Deutsch-Jozsa, on applique H a TOUS les qubits au debut,
                puis on les mesure a la fin. Grace a la superposition, un seul appel a la
                fonction suffit pour trouver la reponse, alors qu'un ordinateur classique
                aurait besoin d'essayer la moitie des entrees + 1 ! La porte H, c'est
                vraiment le moteur de la revolution quantique.
            </p>
        </div>
    `,
    exercise: {
        description: "Que se passe-t-il si on applique la porte de Hadamard deux fois de suite sur le meme qubit ? Explique le resultat.",
        starterCode: "Quand on applique H deux fois : ",
        hint: "Pense au miroir : si H cree la superposition, que fait une deuxieme application de H ? Est-ce qu'on reste en superposition ou est-ce qu'on revient a quelque chose de connu ?",
        validate: function(code) {
            var lower = code.toLowerCase();
            if (lower.indexOf("original") !== -1 || lower.indexOf("initial") !== -1 || lower.indexOf("depart") !== -1 || lower.indexOf("retour") !== -1 || lower.indexOf("identite") !== -1 || lower.indexOf("meme etat") !== -1) {
                return { success: true, message: "Exactement ! Appliquer H deux fois ramene le qubit a son etat d'origine. H est sa propre inverse : HH = I (la matrice identite). C'est une propriete fondamentale !" };
            }
            return { success: false, message: "Hmm, reflechis encore... Si la premiere H cree la superposition a partir d'un etat defini, que fait la deuxieme H sur cette superposition ? Pense a l'analogie du miroir double." };
        }
    }
};

// =============================================
// LESSON 8 : La porte CNOT et l'intrication
// =============================================
LESSONS_CONTENT[8] = {
    html: `
        <h2>La porte CNOT : quand les qubits travaillent en equipe</h2>

        <p>
            Jusqu'ici, on a vu des portes qui agissent sur <strong>un seul qubit</strong>.
            Mais la vraie puissance du calcul quantique vient de la collaboration entre
            qubits ! La <strong>porte CNOT</strong> (Controlled-NOT) est la premiere porte
            a <strong>deux qubits</strong> que tu vas decouvrir, et elle est absolument
            essentielle.
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🕺</div>
            <div class="analogy-content">
                <div class="analogy-title">L'ami qui copie tes pas de danse</div>
                <div class="analogy-text">
                    Imagine que tu es sur une piste de danse avec un ami. Ton ami a une regle
                    simple : <strong>quand tu lui fais signe (|1⟩), il change de pas de danse</strong>
                    (il inverse son etat). Mais <strong>quand tu ne fais rien (|0⟩), il reste
                    comme il est</strong>. Toi, tu es le <em>qubit de controle</em>, et ton ami
                    est le <em>qubit cible</em>. C'est exactement ce que fait la porte CNOT !
                </div>
            </div>
        </div>

        <h2>Comment fonctionne CNOT</h2>

        <p>
            La porte CNOT prend <strong>deux qubits</strong> en entree :
        </p>

        <div class="illustration-box">
            <img src="img/cnot-gate.svg" alt="Porte CNOT - controle et cible" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">Qubit de controle (celui qui decide) + Qubit cible (celui qui change ou pas)</span>
        </div>

        <p>
            La regle est simple :
        </p>

        <div class="info-box important">
            <div class="info-box-title">📋 La regle CNOT</div>
            <p>
                <strong>Si le qubit de controle est |1⟩</strong> → on applique NOT (X) au qubit cible (on l'inverse).<br><br>
                <strong>Si le qubit de controle est |0⟩</strong> → on ne fait rien au qubit cible.<br><br>
                Dans tous les cas, <strong>le qubit de controle ne change jamais</strong>.
            </p>
        </div>

        <h2>La table de verite de CNOT</h2>

        <p>
            Voici ce qui se passe pour chaque combinaison possible de deux qubits.
            Le premier qubit est le controle, le deuxieme est la cible :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Table de verite de CNOT</span>
            </div>
            <pre>
Entree    →    Sortie
──────          ──────
|00⟩      →    |00⟩    (controle=0, on ne fait rien)
|01⟩      →    |01⟩    (controle=0, on ne fait rien)
|10⟩      →    |11⟩    (controle=1, cible inversee : 0→1)
|11⟩      →    |10⟩    (controle=1, cible inversee : 1→0)</pre>
        </div>

        <div class="illustration-box">
            <img src="img/cnot-gate.svg" alt="Porte CNOT - table de verite et creation d'intrication" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">CNOT : le qubit de controle decide si la cible est inversee ou non</span>
        </div>

        <h2>CNOT en circuit quantique</h2>

        <p>
            Dans un circuit quantique, la porte CNOT est representee par un point sur
            le qubit de controle et un cercle avec une croix (⊕) sur le qubit cible,
            relies par une ligne verticale :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Representation de CNOT dans un circuit</span>
            </div>
            <pre>
Qubit 1 (controle) : ───●───
                         │
Qubit 2 (cible)    : ───⊕───

● = point de controle
⊕ = cible (NOT conditionnel)</pre>
        </div>

        <h2>La magie : H + CNOT = Intrication !</h2>

        <p>
            Et maintenant, le moment que tu attendais ! En combinant la porte de
            <strong>Hadamard</strong> et la porte <strong>CNOT</strong>, on peut creer
            de l'<strong>intrication quantique</strong> ! Voici la recette :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Creation d'un etat de Bell (intrication)</span>
            </div>
            <pre>
Etat initial : |00⟩

Etape 1 : Appliquer H au qubit 1
  → (|0⟩ + |1⟩)/√2  ⊗ |0⟩ = (|00⟩ + |10⟩)/√2

Etape 2 : Appliquer CNOT (qubit 1 controle, qubit 2 cible)
  → (|00⟩ + |11⟩)/√2

Resultat : un etat de Bell ! Les deux qubits
sont maintenant INTRIQUES. 🎉</pre>
        </div>

        <div class="quantum-state-box">
            |Φ+⟩ = (|00⟩ + |11⟩) / √2 <span class="state-label">Etat de Bell : les qubits sont correles a 100%</span>
        </div>

        <p>
            Dans cet etat, si tu mesures le premier qubit et que tu obtiens |0⟩,
            le deuxieme sera <em>forcement</em> |0⟩ aussi. Si tu obtiens |1⟩ pour
            le premier, le deuxieme sera |1⟩. Ils sont lies pour toujours, peu
            importe la distance !
        </p>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Les etats de Bell</div>
            <p>
                Il existe 4 etats de Bell, qui sont les 4 facons d'intriquer maximalement
                deux qubits. Celui qu'on vient de voir, (|00⟩ + |11⟩)/√2, est le plus
                celebre. Ces etats portent le nom de John Stewart Bell, le physicien
                qui a prouve que l'intrication n'est pas une illusion mais un vrai
                phenomene quantique !
            </p>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Retiens ceci</div>
            <p>
                La combinaison <strong>H + CNOT</strong> est tellement fondamentale qu'elle
                apparait dans presque tous les algorithmes quantiques. C'est le duo de choc
                du calcul quantique ! H cree la superposition, et CNOT cree la correlation
                entre les qubits. Ensemble, ils sont imbattables.
            </p>
        </div>
    `,
    exercise: {
        description: "Quel est le resultat de la porte CNOT sur l'etat |10⟩ ? (Le premier qubit est le controle, le deuxieme est la cible.)",
        starterCode: "CNOT|10⟩ = ",
        hint: "Le qubit de controle est 1, donc on applique NOT au qubit cible. Le qubit cible est 0, que devient-il apres NOT ?",
        validate: function(code) {
            var lower = code.toLowerCase();
            if (lower.indexOf("|11") !== -1 || lower.indexOf("11") !== -1) {
                return { success: true, message: "Parfait ! CNOT|10⟩ = |11⟩. Le qubit de controle est |1⟩, donc on inverse la cible : |0⟩ devient |1⟩. Le resultat est |11⟩ !" };
            }
            return { success: false, message: "Pas encore... Rappelle-toi : dans |10⟩, le premier qubit (controle) est 1. Quand le controle est 1, on applique NOT au deuxieme qubit (la cible). Le deuxieme qubit est 0, donc apres NOT il devient..." };
        }
    }
};

// =============================================
// LESSON 9 : Les circuits quantiques
// =============================================
LESSONS_CONTENT[9] = {
    html: `
        <h2>Les circuits quantiques : la recette du calcul quantique</h2>

        <p>
            Tu connais maintenant les ingredients principaux : les qubits (les matieres
            premieres) et les portes quantiques (les operations). Maintenant, il est temps
            d'apprendre a les combiner ! Un <strong>circuit quantique</strong>, c'est une
            sequence de portes appliquees a un ensemble de qubits pour realiser un calcul.
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">👨‍🍳</div>
            <div class="analogy-content">
                <div class="analogy-title">Une recette de cuisine quantique</div>
                <div class="analogy-text">
                    Un circuit quantique, c'est exactement comme une <strong>recette de cuisine</strong>.
                    Les qubits sont tes ingredients, les portes quantiques sont les etapes de
                    preparation (couper, melanger, cuire...), et le resultat de la mesure, c'est
                    le plat final ! Comme pour une recette, <strong>l'ordre des etapes compte</strong> :
                    tu ne peux pas cuire avant de couper. Et chaque fois que tu "cuisines" (executes
                    le circuit), le plat quantique peut avoir un gout legerement different a cause
                    des probabilites !
                </div>
            </div>
        </div>

        <h2>Lire un circuit quantique</h2>

        <p>
            Un circuit quantique se lit <strong>de gauche a droite</strong>, exactement comme
            tu lis une phrase en francais. Chaque ligne horizontale represente un qubit, et
            les boites sur ces lignes representent les portes appliquees :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Anatomie d'un circuit quantique</span>
            </div>
            <pre>
         Portes            Mesure
         ↓   ↓               ↓
q0 : ─[H]─[●]──────────── ░ ▶ M ▶
           │
q1 : ─────[⊕]──────────── ░ ▶ M ▶
     ↑                      ↑
  Qubits                Resultats
 (initialement |0⟩)    (bits classiques)</pre>
        </div>

        <div class="illustration-box">
            <img src="img/bell-circuit.svg" alt="Circuit de Bell" style="max-width:100%;margin-bottom:12px;">
            <span class="illustration-caption">Un circuit quantique se lit de gauche a droite : H puis CNOT puis Mesure</span>
        </div>

        <h2>Les elements d'un circuit</h2>

        <p>
            Chaque circuit quantique est compose de trois parties essentielles :
        </p>

        <div class="info-box tip">
            <div class="info-box-title">🧩 Les 3 parties d'un circuit</div>
            <p>
                <strong>1. L'initialisation</strong> : les qubits commencent tous dans l'etat |0⟩
                (par convention). C'est le point de depart.<br><br>
                <strong>2. Les portes</strong> : on applique une sequence de portes quantiques.
                C'est ici que le "calcul" se passe. H pour la superposition, CNOT pour
                l'intrication, X pour l'inversion...<br><br>
                <strong>3. La mesure</strong> : a la fin, on mesure les qubits pour obtenir le
                resultat. La mesure donne des bits classiques (0 ou 1). C'est le seul moment
                ou on obtient une reponse definitive.
            </p>
        </div>

        <h2>Exemple : le circuit de Bell</h2>

        <p>
            Reprenons le circuit qu'on a vu dans la lecon precedente. C'est le circuit
            le plus celebre en informatique quantique : le <strong>circuit de Bell</strong>,
            qui cree de l'intrication entre deux qubits.
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Le circuit de Bell - etape par etape</span>
            </div>
            <pre>
q0 : |0⟩ ─[H]─[●]─ Mesure
                │
q1 : |0⟩ ─────[⊕]─ Mesure

Etape 1 : Etat initial = |00⟩
Etape 2 : H sur q0 → (|0⟩+|1⟩)/√2 ⊗ |0⟩ = (|00⟩+|10⟩)/√2
Etape 3 : CNOT → (|00⟩+|11⟩)/√2  ← Etat de Bell !
Etape 4 : Mesure → soit 00, soit 11 (50/50)</pre>
        </div>

        <div class="illustration-box">
            <img src="img/bell-circuit.svg" alt="Circuit de Bell - H + CNOT pour creer l'intrication" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">H + CNOT : le duo magique qui cree l'intrication</span>
        </div>

        <h2>Patterns courants dans les circuits</h2>

        <p>
            Comme en programmation classique, il y a des <strong>patterns</strong> (motifs
            recurrents) dans les circuits quantiques. Voici les plus importants :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Patterns fondamentaux</span>
            </div>
            <pre>
1. Superposition de tous les qubits :
   q0 : ─[H]──     Applique H a chaque qubit
   q1 : ─[H]──     pour explorer toutes les
   q2 : ─[H]──     possibilites en parallele.

2. Intrication en chaine :
   q0 : ─[H]─[●]──────────
              │
   q1 : ─────[⊕]─[●]─────
                   │
   q2 : ──────────[⊕]─────

3. Mesure selective :
   q0 : ─[H]──[M]    On ne mesure que certains
   q1 : ─[H]─────    qubits, les autres restent
   q2 : ─[H]──[M]    quantiques !</pre>
        </div>

        <h2>La profondeur du circuit</h2>

        <p>
            La <strong>profondeur</strong> d'un circuit, c'est le nombre maximum d'etapes
            de portes que les qubits traversent. Plus le circuit est profond, plus le
            calcul est complexe... mais aussi plus il est sensible aux erreurs !
        </p>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Le defi de la profondeur</div>
            <p>
                Dans les vrais ordinateurs quantiques, les qubits sont fragiles. Plus le
                circuit est long (profond), plus il y a de chances que des erreurs se
                glissent. C'est pourquoi les chercheurs travaillent dur pour concevoir des
                circuits les plus <em>courts</em> possible. Chaque porte en moins, c'est
                moins d'erreurs potentielles !
            </p>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Parallelisme quantique</div>
            <p>
                Avec seulement 3 qubits en superposition (en appliquant H a chacun),
                le circuit explore <strong>8 combinaisons simultanement</strong>
                (2³ = 8 : |000⟩, |001⟩, |010⟩, |011⟩, |100⟩, |101⟩, |110⟩, |111⟩).
                Avec 50 qubits, c'est plus de <strong>1 000 000 000 000 000</strong>
                combinaisons en parallele ! Aucun superordinateur classique ne peut
                rivaliser avec ca.
            </p>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🎵</div>
            <div class="analogy-content">
                <div class="analogy-title">Un circuit, c'est comme une partition de musique</div>
                <div class="analogy-text">
                    Chaque qubit est un instrument de musique, et les portes sont les notes.
                    On lit de gauche a droite, et quand deux instruments jouent ensemble
                    (comme CNOT), ils sont connectes verticalement sur la partition. La mesure,
                    c'est le moment ou le public ecoute le son final. Et comme en musique
                    quantique, chaque "concert" (execution) peut donner une interpretation
                    legerement differente !
                </div>
            </div>
        </div>
    `,
    exercise: {
        description: "Decris ce que fait un circuit qui applique H sur le qubit 1, puis CNOT(qubit1, qubit2). Quel etat obtient-on a la fin ?",
        starterCode: "Ce circuit fait : ",
        hint: "H cree quelque chose sur le qubit 1... puis CNOT utilise ce qubit 1 comme controle pour agir sur le qubit 2. Le resultat est un etat tres special ou les deux qubits sont lies...",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasSuperposition = lower.indexOf("superposition") !== -1 || lower.indexOf("hadamard") !== -1;
            var hasEntanglement = lower.indexOf("intric") !== -1 || lower.indexOf("bell") !== -1 || lower.indexOf("cnot") !== -1;
            if (hasSuperposition && hasEntanglement) {
                return { success: true, message: "Excellent ! D'abord H met le qubit 1 en superposition, puis CNOT cree l'intrication entre les deux qubits. Le resultat est un etat de Bell (|00⟩ + |11⟩)/√2 ! C'est le circuit fondamental de l'informatique quantique." };
            }
            if (hasSuperposition) {
                return { success: false, message: "Tu as bien identifie la superposition creee par H ! Mais que fait ensuite CNOT avec ces deux qubits ? Les qubits deviennent lies d'une facon tres speciale..." };
            }
            if (hasEntanglement) {
                return { success: false, message: "Tu as bien identifie le role de CNOT ! Mais n'oublie pas de mentionner ce que fait H au depart : elle met le qubit en..." };
            }
            return { success: false, message: "Pense etape par etape : 1) H met le qubit 1 dans un etat special (lequel ?), puis 2) CNOT cree un lien special entre les deux qubits (comment appelle-t-on ca ?)" };
        }
    }
};

// =============================================
// LESSON 10 : La notation de Dirac
// =============================================
LESSONS_CONTENT[10] = {
    html: `
        <h2>La notation de Dirac : le langage universel du quantique</h2>

        <p>
            Depuis le debut de ces lecons, tu vois des symboles comme |0⟩, |1⟩, |ψ⟩...
            Tu t'es peut-etre demande d'ou vient cette notation bizarre avec des crochets
            pointus. C'est la <strong>notation de Dirac</strong>, aussi appelee
            <strong>notation bra-ket</strong>, et c'est le langage universel utilise par
            tous les physiciens et informaticiens quantiques du monde entier !
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🌍</div>
            <div class="analogy-content">
                <div class="analogy-title">L'esperanto du monde quantique</div>
                <div class="analogy-text">
                    Imagine que tous les scientifiques quantiques du monde — qu'ils soient
                    chinois, bresiliens, allemands ou francais — utilisent exactement les
                    memes symboles pour parler des etats quantiques. C'est ca, la notation
                    de Dirac ! C'est un langage compact, elegant et universel. Quand tu ecris
                    |ψ⟩, n'importe quel physicien sur la planete comprend immediatement
                    de quoi tu parles.
                </div>
            </div>
        </div>

        <h2>Les "kets" : |ψ⟩</h2>

        <p>
            Le symbole |ψ⟩ s'appelle un <strong>"ket"</strong> (prononce "kette").
            C'est la facon standard de representer un etat quantique. Le symbole a l'interieur
            (ψ, 0, 1, +, etc.) est juste un nom, une etiquette pour identifier l'etat.
        </p>

        <div class="illustration-box">
            <img src="img/dirac-notation.svg" alt="Notation de Dirac - bra-ket et etats de base" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">Le ket |ψ⟩ est comme une boite avec une etiquette : le nom de l'etat quantique</span>
        </div>

        <div class="quantum-state-box">
            |0⟩ <span class="state-label">Ket "zero" : l'etat de base, le qubit eteint</span>
        </div>

        <div class="quantum-state-box">
            |1⟩ <span class="state-label">Ket "un" : l'etat excite, le qubit allume</span>
        </div>

        <div class="quantum-state-box">
            |ψ⟩ = α|0⟩ + β|1⟩ <span class="state-label">Ket "psi" : un etat quantique general en superposition</span>
        </div>

        <h2>Les "bras" : ⟨ψ|</h2>

        <p>
            Le partenaire du ket, c'est le <strong>"bra"</strong> (prononce "bra"), note
            ⟨ψ|. C'est le "miroir mathematique" du ket. Ensemble, bra + ket forment un
            <strong>"bracket"</strong> (crochet en anglais), d'ou le nom bra-ket !
        </p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Bra + Ket = Bracket</div>
            <p>
                Le nom "bra-ket" est un jeu de mots genial invente par Dirac :
                <strong>⟨bra|</strong> + <strong>|ket⟩</strong> = <strong>⟨bra|ket⟩</strong>
                = <strong>bracket</strong> (crochet) ! Quand on combine un bra et un ket,
                on obtient un nombre (le produit scalaire), qu'on ecrit ⟨ψ|φ⟩. Ce nombre
                mesure a quel point deux etats quantiques sont "similaires".
            </p>
        </div>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Bra et Ket en resume</span>
            </div>
            <pre>
|ψ⟩     →  Ket : represente un etat quantique
⟨ψ|     →  Bra : le conjugue transpose du ket
⟨ψ|φ⟩   →  Bracket : le produit scalaire (un nombre)

Exemples :
⟨0|0⟩ = 1  (meme etat → probabilite 1)
⟨0|1⟩ = 0  (etats opposes → probabilite 0)
⟨1|1⟩ = 1  (meme etat → probabilite 1)</pre>
        </div>

        <h2>Les etats de base : |0⟩ et |1⟩</h2>

        <p>
            Les deux etats <strong>|0⟩</strong> et <strong>|1⟩</strong> sont appeles
            les <strong>etats de base computationnelle</strong>. Ce sont les equivalents
            quantiques des bits classiques 0 et 1. Tout etat d'un qubit peut s'ecrire
            comme une combinaison de ces deux etats :
        </p>

        <div class="quantum-state-box">
            |ψ⟩ = α|0⟩ + β|1⟩ <span class="state-label">ou |α|² + |β|² = 1 (les probabilites doivent totaliser 100%)</span>
        </div>

        <h2>Multi-qubits : combiner les etats</h2>

        <p>
            Quand on a <strong>plusieurs qubits</strong>, on les combine en un seul ket.
            Pour deux qubits, on a 4 etats de base possibles :
        </p>

        <div class="quantum-state-box">
            |00⟩, |01⟩, |10⟩, |11⟩ <span class="state-label">Les 4 etats de base de 2 qubits</span>
        </div>

        <div class="illustration-box">
            <span class="illustration-emoji">🔢</span>
            <span class="illustration-caption">2 qubits = 4 etats de base (2² = 4). 3 qubits = 8 etats (2³ = 8). n qubits = 2ⁿ etats !</span>
        </div>

        <p>
            La notation est intuitive : dans |10⟩, le <strong>premier chiffre</strong>
            est l'etat du <strong>premier qubit</strong> (1), et le <strong>deuxieme
            chiffre</strong> est l'etat du <strong>deuxieme qubit</strong> (0).
        </p>

        <h2>Le produit tensoriel : ⊗</h2>

        <p>
            Quand on combine deux qubits independants, on utilise le <strong>produit
            tensoriel</strong>, note ⊗. C'est l'operation mathematique qui "fusionne"
            les espaces des deux qubits :
        </p>

        <div class="quantum-state-box">
            |0⟩ ⊗ |1⟩ = |01⟩ <span class="state-label">Le produit tensoriel combine les deux qubits en un seul etat</span>
        </div>

        <div class="quantum-state-box">
            |1⟩ ⊗ |0⟩ = |10⟩ <span class="state-label">L'ordre compte ! |10⟩ ≠ |01⟩</span>
        </div>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Produit tensoriel - exemples</span>
            </div>
            <pre>
|0⟩ ⊗ |0⟩ = |00⟩
|0⟩ ⊗ |1⟩ = |01⟩
|1⟩ ⊗ |0⟩ = |10⟩
|1⟩ ⊗ |1⟩ = |11⟩

On ecrit souvent |01⟩ au lieu de |0⟩⊗|1⟩
→ c'est plus compact et plus lisible !</pre>
        </div>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention a l'ordre !</div>
            <p>
                L'ordre des qubits dans le ket est crucial ! |01⟩ signifie que le
                premier qubit est dans l'etat 0 et le deuxieme dans l'etat 1. C'est
                l'inverse de |10⟩ ! Fais toujours attention a quel qubit correspond
                a quelle position dans le ket.
            </p>
        </div>

        <h2>Paul Dirac : le genie discret</h2>

        <div class="analogy-box">
            <div class="analogy-icon">🎓</div>
            <div class="analogy-content">
                <div class="analogy-title">L'homme derriere la notation</div>
                <div class="analogy-text">
                    <strong>Paul Dirac</strong> (1902-1984) etait un physicien britannique
                    considere comme l'un des plus grands genies du 20e siecle. Il a invente
                    cette notation dans les annees 1930 pour simplifier les equations de la
                    mecanique quantique. Prix Nobel de physique en 1933 a seulement 31 ans,
                    Dirac etait connu pour etre extremement timide et parler le moins possible.
                    On dit que ses collegues avaient invente une unite de mesure, le "dirac",
                    definie comme "un mot par heure" !
                </div>
            </div>
        </div>

        <h2>Recapitulatif de la notation</h2>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Memento de la notation de Dirac</span>
            </div>
            <pre>
SYMBOLE          NOM              SIGNIFICATION
──────────────────────────────────────────────────
|ψ⟩              Ket             Etat quantique
⟨ψ|              Bra             Conjugue de l'etat
⟨ψ|φ⟩            Bracket         Produit scalaire
|0⟩, |1⟩         Etats de base   Les "bits" quantiques
|01⟩             Multi-qubit     Qubit1=0, Qubit2=1
⊗                Produit tens.   Combine les qubits
|ψ⟩ = α|0⟩+β|1⟩ Superposition   Etat general</pre>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 La puissance de la notation</div>
            <p>
                La notation de Dirac est tellement elegante qu'elle rend des calculs
                compliques presque simples. Par exemple, l'etat de Bell s'ecrit en une
                seule ligne : |Φ+⟩ = (|00⟩ + |11⟩)/√2. Sans la notation de Dirac, il
                faudrait ecrire des matrices et des vecteurs compliques. Dirac a donne
                aux physiciens un langage qui rend le quantique... presque lisible !
            </p>
        </div>

        <div class="info-box important">
            <div class="info-box-title">📝 A retenir</div>
            <p>
                Tu maitrises maintenant le vocabulaire de base du calcul quantique ! Quand
                tu lis un article ou un cours sur le sujet, tu peux dechiffrer les equations.
                |0⟩, |1⟩, |ψ⟩, ⟨ψ|, ⊗ ... ces symboles n'ont plus de secret pour toi.
                Bienvenue dans le club des inities de la physique quantique !
            </p>
        </div>
    `,
    exercise: {
        description: "Comment ecrit-on en notation de Dirac un systeme de 2 qubits ou le premier est dans l'etat 1 et le second dans l'etat 0 ?",
        starterCode: "En notation de Dirac, ce systeme s'ecrit : ",
        hint: "Rappelle-toi : on met l'etat de chaque qubit dans l'ordre, a l'interieur du ket |...⟩. Le premier qubit est 1, le second est 0...",
        validate: function(code) {
            var lower = code.toLowerCase();
            if (lower.indexOf("|10") !== -1 || lower.indexOf("10⟩") !== -1) {
                return { success: true, message: "Bravo ! |10⟩ est la bonne reponse. Le premier chiffre (1) represente l'etat du premier qubit, et le deuxieme chiffre (0) represente l'etat du second qubit. On peut aussi l'ecrire |1⟩ ⊗ |0⟩. Tu maitrises la notation de Dirac !" };
            }
            return { success: false, message: "Pas tout a fait... Rappelle-toi que dans la notation de Dirac, on ecrit les etats des qubits dans l'ordre a l'interieur du ket. Le premier qubit est dans l'etat 1 et le second dans l'etat 0. Comment ecrire ca dans un seul ket ?" };
        }
    }
};
