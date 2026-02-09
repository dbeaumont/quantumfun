/* ========================================
   Lessons Content - Lessons 11-15 (Advanced)
   L'algorithme de Deutsch, La teleportation quantique,
   L'algorithme de Grover, L'algorithme de Shor,
   La correction d'erreurs quantiques
   ======================================== */

// ==========================================
// Lesson 11: L'algorithme de Deutsch
// ==========================================
LESSONS_CONTENT[11] = {
    html: `
        <h2>🧪 L'algorithme de Deutsch : le tout premier algorithme quantique !</h2>

        <p>
            Imagine qu'on te dise : <strong>"Les ordinateurs quantiques sont plus rapides que les ordinateurs classiques."</strong>
            Ok, mais... comment on le prouve ? C'est exactement ce qu'a fait <strong>David Deutsch en 1985</strong>,
            en inventant le tout premier algorithme quantique de l'histoire ! 🎉
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">📦</div>
            <div class="analogy-content">
                <div class="analogy-title">L'analogie des deux boites</div>
                <div class="analogy-text">
                    Imagine deux boites fermees. Chacune contient soit une bille rouge, soit une bille bleue.
                    Tu veux savoir : <strong>est-ce que les deux boites contiennent la meme couleur, ou des couleurs differentes ?</strong>
                    En classique, tu dois ouvrir les deux boites (2 operations). En quantique, tu peux
                    <strong>secouer les deux boites en meme temps</strong> et deviner la reponse en une seule operation ! 🤯
                </div>
            </div>
        </div>

        <h3>🤔 Le probleme de Deutsch</h3>

        <p>
            Voici le probleme, formule de maniere mathematique. On a une <strong>fonction mystere</strong> <em>f</em>
            qui prend un bit en entree (0 ou 1) et renvoie un bit en sortie (0 ou 1). Cette fonction est soit :
        </p>

        <ul>
            <li><strong>Constante</strong> : elle renvoie toujours la meme valeur (f(0) = f(1) = 0, ou f(0) = f(1) = 1)</li>
            <li><strong>Equilibree (balanced)</strong> : elle renvoie des valeurs differentes (f(0) = 0 et f(1) = 1, ou f(0) = 1 et f(1) = 0)</li>
        </ul>

        <p>
            <strong>La question :</strong> est-ce que <em>f</em> est constante ou equilibree ?
        </p>

        <div class="illustration-box">
            <span class="illustration-emoji">🎰</span>
            <span class="illustration-caption">La fonction mystere : constante ou equilibree ? Telle est la question !</span>
        </div>

        <h3>💻 L'approche classique : lente et ennuyeuse</h3>

        <p>
            Avec un ordinateur classique, tu n'as pas le choix : il faut <strong>evaluer la fonction deux fois</strong>.
            D'abord tu calcules f(0), puis f(1), et tu compares les resultats. Si f(0) = f(1), c'est constant.
            Sinon, c'est equilibre.
        </p>

        <div class="quantum-state-box">
            f(0) = ? → f(1) = ? → Comparer
            <span class="state-label">2 evaluations necessaires en classique</span>
        </div>

        <p>
            Deux evaluations, c'est le minimum absolu. Impossible de faire mieux... <strong>en classique</strong>. 😏
        </p>

        <h3>⚡ L'approche quantique : une seule evaluation !</h3>

        <p>
            Avec l'algorithme de Deutsch, on n'a besoin que d'<strong>une seule evaluation</strong> de la fonction !
            Comment est-ce possible ? Grace a la <strong>superposition</strong> et aux <strong>interferences quantiques</strong>.
        </p>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Concept cle</div>
            <p>
                L'algorithme de Deutsch exploite le fait qu'un qubit en superposition peut "explorer"
                les deux entrees (0 et 1) simultanement. La fonction est evaluee une seule fois,
                mais sur une superposition des deux entrees !
            </p>
        </div>

        <h3>📋 Les etapes de l'algorithme</h3>

        <p>Voici comment ca marche, etape par etape :</p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Algorithme de Deutsch</span>
            </div>
            <pre>Etape 1 : Preparer deux qubits
         |0⟩ (qubit d'entree) et |1⟩ (qubit auxiliaire)

Etape 2 : Appliquer Hadamard (H) sur les deux qubits
         |0⟩ → (|0⟩ + |1⟩)/√2
         |1⟩ → (|0⟩ - |1⟩)/√2

Etape 3 : Appliquer l'oracle quantique Uf
         L'oracle encode la fonction f dans le circuit

Etape 4 : Appliquer Hadamard (H) sur le premier qubit

Etape 5 : Mesurer le premier qubit
         |0⟩ → f est CONSTANTE
         |1⟩ → f est EQUILIBREE</pre>
        </div>

        <div class="illustration-box">
            <img src="img/deutsch-algorithm.svg" alt="Algorithme de Deutsch - classique vs quantique" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">|0⟩ → H → Uf → H → Mesure : toute la magie en un circuit !</span>
        </div>

        <h3>🧠 Pourquoi ca marche ?</h3>

        <p>
            La cle, c'est l'<strong>interference quantique</strong>. Apres l'oracle, les amplitudes de probabilite
            s'additionnent ou s'annulent selon que la fonction est constante ou equilibree :
        </p>

        <ul>
            <li>Si <em>f</em> est <strong>constante</strong> : les amplitudes s'additionnent constructivement → on mesure |0⟩</li>
            <li>Si <em>f</em> est <strong>equilibree</strong> : les amplitudes s'annulent et se recombinent → on mesure |1⟩</li>
        </ul>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Esprit souffle !</div>
            <p>
                C'est la premiere preuve mathematique qu'un ordinateur quantique peut resoudre
                <strong>certains problemes</strong> plus vite qu'un ordinateur classique !
                Deutsch a prouve que l'avantage quantique est reel, meme si le probleme est simple.
            </p>
        </div>

        <h3>🏛️ L'heritage de Deutsch</h3>

        <p>
            Ok, resoudre ce probleme specifique n'est pas tres utile dans la vie de tous les jours. 😅
            Mais l'algorithme de Deutsch est <strong>fondamental</strong> car il a ouvert la voie a tous
            les algorithmes quantiques qui ont suivi : Deutsch-Jozsa (la version generalisee), Simon, Grover, Shor...
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🌱</div>
            <div class="analogy-content">
                <div class="analogy-title">La graine qui a fait pousser une foret</div>
                <div class="analogy-text">
                    L'algorithme de Deutsch, c'est comme la premiere graine plantee dans un champ vide.
                    De cette petite graine est nee toute une foret d'algorithmes quantiques ! Chaque grand
                    algorithme quantique utilise les memes principes fondamentaux que Deutsch a decouverts :
                    superposition, interference et parallelisme quantique.
                </div>
            </div>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>
                David Deutsch est aussi l'un des peres de la theorie du <strong>multivers</strong> en physique quantique.
                Il pense que les ordinateurs quantiques tirent leur puissance du fait qu'ils calculent
                simultanement dans plusieurs univers paralleles ! 🌌
            </p>
        </div>

        <h3>📊 Recapitulatif</h3>

        <div class="quantum-state-box">
            Classique : 2 evaluations | Quantique : 1 evaluation
            <span class="state-label">L'avantage quantique en action !</span>
        </div>

        <p>
            L'algorithme de Deutsch, c'est la preuve que le monde quantique ne suit pas les memes regles.
            Et ce n'est que le debut ! Dans les prochaines lecons, on va voir des algorithmes quantiques
            encore plus puissants qui pourraient changer le monde. 🚀
        </p>
    `,
    exercise: {
        description: "Combien d'evaluations de la fonction faut-il en classique vs en quantique pour l'algorithme de Deutsch ? Explique ta reponse.",
        starterCode: "En classique, il faut ... evaluation(s). En quantique, il faut ... evaluation(s).",
        hint: "En classique, il faut tester les deux entrees possibles. En quantique, grace a la superposition, une seule utilisation de l'oracle suffit !",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasTwo = lower.includes("2");
            var hasOne = /\b1\b/.test(lower) || lower.includes("une seule");
            if (hasTwo && hasOne) {
                return { success: true, message: "Bravo ! En classique il faut 2 evaluations, en quantique 1 seule suffit grace a la superposition. C'est la magie de l'algorithme de Deutsch ! 🎉" };
            }
            if (hasTwo && !hasOne) {
                return { success: false, message: "Tu as le bon nombre pour le classique ! Mais combien en quantique ? C'est tout l'interet de l'algorithme..." };
            }
            if (!hasTwo && hasOne) {
                return { success: false, message: "Tu as le bon nombre pour le quantique ! Mais combien d'evaluations faut-il en classique ?" };
            }
            return { success: false, message: "Pense au nombre d'evaluations necessaires : en classique, il faut tester chaque entree. En quantique, la superposition permet de tout faire en une fois !" };
        }
    }
};

// ==========================================
// Lesson 12: La teleportation quantique
// ==========================================
LESSONS_CONTENT[12] = {
    html: `
        <h2>🔮 La teleportation quantique : transporter l'impossible !</h2>

        <p>
            "Teleportation" — ce mot fait tout de suite penser a Star Trek, non ? 🖖
            Mais attention, la <strong>teleportation quantique</strong> est bien reelle...
            meme si elle ne fonctionne pas exactement comme dans les films !
        </p>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention aux idees recues !</div>
            <p>
                La teleportation quantique ne permet <strong>PAS</strong> de teleporter des personnes,
                des objets ou meme des atomes d'un endroit a un autre. Elle permet de teleporter
                une <strong>information quantique</strong> — c'est-a-dire l'etat d'un qubit.
                Pas de "Beam me up, Scotty" ici ! 😄
            </p>
        </div>

        <h3>📡 Qu'est-ce qu'on teleporte exactement ?</h3>

        <p>
            Ce qui est teleporte, c'est l'<strong>etat quantique</strong> d'un qubit. Par exemple,
            si Alice a un qubit dans l'etat α|0⟩ + β|1⟩ (une superposition quelconque), elle peut
            "envoyer" cet etat exact a Bob, meme si Bob est a l'autre bout du monde !
        </p>

        <div class="quantum-state-box">
            Alice : α|0⟩ + β|1⟩ ──teleportation──→ Bob : α|0⟩ + β|1⟩
            <span class="state-label">L'etat est transfere, pas copie !</span>
        </div>

        <h3>🧩 Les ingredients necessaires</h3>

        <p>Pour realiser la teleportation quantique, il faut trois ingredients :</p>

        <ul>
            <li>🔗 <strong>Une paire de qubits intriques</strong> : Alice et Bob partagent chacun un qubit d'une paire intrique (un "canal quantique")</li>
            <li>📨 <strong>Un canal de communication classique</strong> : un telephone, un email, un pigeon voyageur... n'importe quel moyen de transmettre 2 bits classiques</li>
            <li>🎯 <strong>Le qubit a teleporter</strong> : le qubit dont Alice veut envoyer l'etat a Bob</li>
        </ul>

        <div class="analogy-box">
            <div class="analogy-icon">📠</div>
            <div class="analogy-content">
                <div class="analogy-title">L'analogie du fax quantique</div>
                <div class="analogy-text">
                    Imagine un fax magique : quand tu envoies un document, l'original est <strong>detruit</strong>
                    et une copie parfaite apparait a l'autre bout. C'est exactement ce qui se passe avec la teleportation
                    quantique ! L'etat original du qubit d'Alice est detruit, et le qubit de Bob prend exactement cet etat.
                    Le document n'est jamais "en transit" — il disparait d'un cote et apparait de l'autre.
                </div>
            </div>
        </div>

        <h3>📋 Le protocole etape par etape</h3>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Protocole de teleportation quantique</span>
            </div>
            <pre>Preparation :
  Alice et Bob partagent une paire de qubits intriques.
  Alice a aussi le qubit qu'elle veut teleporter.

Etape 1 : Alice effectue une mesure de Bell
  → Elle mesure SON qubit a teleporter ET son qubit intrique
  → Cela donne 2 bits classiques (00, 01, 10, ou 11)
  → Son qubit original est DETRUIT par la mesure !

Etape 2 : Alice envoie les 2 bits classiques a Bob
  → Par telephone, email, pigeon voyageur...
  → C'est de l'information CLASSIQUE, limitee par la vitesse de la lumiere

Etape 3 : Bob applique une correction sur son qubit
  → Selon les 2 bits recus (00, 01, 10, 11),
     Bob applique une porte quantique specifique
  → Son qubit est maintenant dans l'etat α|0⟩ + β|1⟩ !

Resultat : l'etat a ete teleporte ! 🎉</pre>
        </div>

        <div class="illustration-box">
            <img src="img/teleportation-circuit.svg" alt="Circuit de teleportation quantique" style="max-width:100%;margin-bottom:12px;">
            <span class="illustration-caption">Le circuit de teleportation quantique : Alice mesure, envoie 2 bits classiques, Bob corrige et recoit l'etat |&psi;&rang;</span>
        </div>

        <h3>🚫 Pourquoi ca ne depasse pas la lumiere</h3>

        <p>
            Tu te demandes peut-etre : si l'intrication est "instantanee", est-ce que la teleportation
            permet de communiquer plus vite que la lumiere ? La reponse est <strong>NON</strong> !
        </p>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Point crucial</div>
            <p>
                Sans les 2 bits classiques qu'Alice envoie a Bob, le qubit de Bob est dans un etat
                completement aleatoire. Bob <strong>ne peut rien faire</strong> tant qu'il n'a pas recu
                l'information classique d'Alice. Et cette information voyage au maximum a la vitesse de la lumiere.
                Einstein peut dormir tranquille ! 😌
            </p>
        </div>

        <h3>🔬 Le theoreme de non-clonage</h3>

        <p>
            Un detail essentiel : on ne peut <strong>pas copier</strong> un etat quantique. C'est le fameux
            <strong>theoreme de non-clonage</strong>. C'est pour cela qu'on parle de "teleportation" et pas de "copie" :
            l'etat original est <em>necessairement detruit</em> pendant le processus.
        </p>

        <div class="quantum-state-box">
            Avant : Alice a |ψ⟩, Bob a |?⟩
            Apres : Alice a |?⟩, Bob a |ψ⟩
            <span class="state-label">L'etat se deplace, il ne se duplique pas !</span>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 C'est vraiment reel !</div>
            <p>
                La teleportation quantique a ete <strong>realisee experimentalement pour la premiere fois en 1997</strong>
                par l'equipe d'Anton Zeilinger a l'Universite d'Innsbruck (Autriche). Depuis, elle a ete
                realisee sur des distances de plus en plus grandes — en 2017, des chercheurs chinois ont teleporte
                un etat quantique entre la Terre et un satellite a <strong>1 400 km d'altitude</strong> ! 🛰️
            </p>
        </div>

        <h3>🌍 A quoi ca sert ?</h3>

        <p>La teleportation quantique est un outil fondamental pour :</p>

        <ul>
            <li>🖧 <strong>L'internet quantique</strong> : transmettre des etats quantiques entre des ordinateurs quantiques distants</li>
            <li>🔒 <strong>La cryptographie quantique</strong> : distribuer des cles de chiffrement de maniere parfaitement securisee</li>
            <li>🧮 <strong>Le calcul quantique distribue</strong> : faire collaborer plusieurs processeurs quantiques ensemble</li>
            <li>🔬 <strong>La correction d'erreurs</strong> : deplacer des etats quantiques sans les corrompre</li>
        </ul>

        <div class="analogy-box">
            <div class="analogy-icon">🏗️</div>
            <div class="analogy-content">
                <div class="analogy-title">La brique de l'internet quantique</div>
                <div class="analogy-text">
                    Si l'internet classique repose sur la capacite d'envoyer des bits a travers des cables,
                    l'internet quantique reposera sur la capacite de teleporter des etats quantiques entre des noeuds.
                    La teleportation quantique est la brique fondamentale de cette future revolution !
                </div>
            </div>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>
                Anton Zeilinger, le pionnier de la teleportation quantique experimentale, a recu le
                <strong>prix Nobel de physique en 2022</strong> pour ses travaux sur l'intrication quantique.
                Comme quoi, teleporter de l'information peut mener au prix le plus prestigieux de la science ! 🏆
            </p>
        </div>

        <h3>📊 Recapitulatif</h3>

        <div class="quantum-state-box">
            Intrication + Mesure + 2 bits classiques = Teleportation !
            <span class="state-label">Pas de depassement de la vitesse de la lumiere</span>
        </div>

        <p>
            La teleportation quantique est l'une des applications les plus spectaculaires de l'intrication.
            Elle montre que le monde quantique est plein de possibilites incroyables — meme si ce n'est pas
            tout a fait la teleportation de la science-fiction ! 🚀
        </p>
    `,
    exercise: {
        description: "La teleportation quantique permet-elle de communiquer plus vite que la lumiere ? Pourquoi ? Explique en quelques phrases.",
        starterCode: "La teleportation quantique ... communiquer plus vite que la lumiere parce que ...",
        hint: "Pense a ce qu'Alice doit envoyer a Bob APRES sa mesure. Ces 2 bits classiques voyagent-ils instantanement ?",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasNo = lower.includes("non") || lower.includes("ne permet pas") || lower.includes("pas plus vite") || lower.includes("impossible");
            var hasClassicalChannel = lower.includes("classique") || lower.includes("bits classiques") || lower.includes("lumiere") || lower.includes("vitesse");
            if (hasNo && hasClassicalChannel) {
                return { success: true, message: "Excellent ! La teleportation quantique ne permet pas de communiquer plus vite que la lumiere car Bob a besoin des 2 bits classiques envoyes par Alice, qui voyagent au maximum a la vitesse de la lumiere. 🎉" };
            }
            if (hasNo && !hasClassicalChannel) {
                return { success: false, message: "Bien, la reponse est non ! Mais peux-tu expliquer POURQUOI ? Pense au canal de communication qu'Alice utilise pour envoyer ses resultats de mesure a Bob..." };
            }
            if (!hasNo && hasClassicalChannel) {
                return { success: false, message: "Tu mentionnes les bonnes notions, mais il faut preciser clairement que la reponse est NON, la teleportation ne depasse pas la vitesse de la lumiere !" };
            }
            return { success: false, message: "Reflechis : que doit envoyer Alice a Bob pour que la teleportation fonctionne ? Et comment cette information voyage-t-elle ?" };
        }
    }
};

// ==========================================
// Lesson 13: L'algorithme de Grover
// ==========================================
LESSONS_CONTENT[13] = {
    html: `
        <h2>🔎 L'algorithme de Grover : la recherche a vitesse quantique !</h2>

        <p>
            Tu as deja cherche un fichier precis parmi des milliers sur ton ordi ? Ou un contact dans un
            carnet d'adresses non trie ? En informatique, chercher un element dans une liste non triee,
            c'est un probleme <strong>classique</strong>... mais avec une solution <strong>quantique</strong>
            absolument spectaculaire ! 🚀
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">📞</div>
            <div class="analogy-content">
                <div class="analogy-title">L'annuaire telephonique magique</div>
                <div class="analogy-text">
                    Imagine un annuaire de 1 million de noms, mais completement melanges (pas d'ordre alphabetique !).
                    Tu cherches "Dupont". En classique, tu dois verifier page par page — ca peut prendre jusqu'a
                    1 million de verifications. Avec l'algorithme de Grover, c'est comme si la bonne page
                    <strong>se mettait a briller</strong> apres seulement ~1 000 verifications ! ✨
                </div>
            </div>
        </div>

        <h3>📊 Le probleme : chercher dans le noir</h3>

        <p>
            Formellement, on a une base de donnees de <strong>N elements</strong> non tries, et on cherche
            un element specifique qui satisfait une certaine condition. C'est ce qu'on appelle une
            <strong>recherche non structuree</strong>.
        </p>

        <div class="quantum-state-box">
            Base de donnees : N elements non tries
            Objectif : trouver l'element marque ⭐
            <span class="state-label">Comme chercher une aiguille dans une botte de foin</span>
        </div>

        <h3>🐌 L'approche classique : O(N)</h3>

        <p>
            Avec un ordinateur classique, dans le pire des cas, tu dois verifier <strong>chaque element un par un</strong>.
            Pour N elements, ca fait en moyenne N/2 verifications, et dans le pire cas, N verifications.
            On note ca <strong>O(N)</strong> ("d'ordre N").
        </p>

        <div class="illustration-box">
            <img src="img/grover-search.svg" alt="Algorithme de Grover" style="max-width:100%;margin-bottom:12px;">
            <span class="illustration-caption">Grover amplifie la probabilite de la bonne reponse : de 1/N a presque 100% en seulement &radic;N etapes !</span>
        </div>

        <h3>⚡ L'approche quantique : O(√N) !</h3>

        <p>
            L'algorithme de Grover, invente par <strong>Lov Grover en 1996</strong>, ne necessite que
            <strong>√N etapes</strong> environ. Ca a l'air anodin, mais regarde les chiffres :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Comparaison classique vs quantique</span>
            </div>
            <pre>Elements (N)    | Classique (N)    | Grover (√N)
────────────────|──────────────────|──────────────
100             | ~100             | ~10
10 000          | ~10 000          | ~100
1 000 000       | ~1 000 000       | ~1 000      ← Mille fois plus rapide !
1 000 000 000   | ~1 000 000 000   | ~31 623     ← Trente mille fois plus rapide !</pre>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Les chiffres sont fous !</div>
            <p>
                Pour une base de <strong>1 million d'elements</strong>, un ordinateur classique a besoin
                d'environ 1 million de verifications. L'algorithme de Grover n'en a besoin que d'environ
                <strong>1 000</strong> ! C'est une acceleration quadratique — pas exponentielle, mais
                deja incroyablement puissante.
            </p>
        </div>

        <h3>🔧 Comment ca marche : l'amplification d'amplitude</h3>

        <p>
            Le secret de Grover, c'est l'<strong>amplification d'amplitude</strong>. L'idee est geniale :
            on augmente progressivement la probabilite de mesurer le bon element, tout en diminuant
            la probabilite de mesurer les mauvais.
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Etapes de l'algorithme de Grover</span>
            </div>
            <pre>Etape 1 : Initialisation
  → Appliquer Hadamard a tous les qubits
  → Cree une superposition uniforme de tous les elements
  → Chaque element a la meme probabilite 1/N

Etape 2 : Appliquer l'oracle
  → L'oracle "marque" le bon element
  → Il inverse le signe de l'amplitude du bon element
  → Les autres elements ne sont pas affectes

Etape 3 : Appliquer l'operateur de diffusion
  → Aussi appele "inversion autour de la moyenne"
  → Amplifie l'amplitude du bon element
  → Reduit l'amplitude des mauvais elements

Etape 4 : Repeter les etapes 2-3 environ √N fois

Etape 5 : Mesurer
  → On obtient le bon element avec haute probabilite ! 🎯</pre>
        </div>

        <div class="illustration-box">
            <span class="illustration-emoji">📈</span>
            <span class="illustration-caption">A chaque iteration, la probabilite du bon element augmente !</span>
        </div>

        <h3>🎯 L'amplification d'amplitude en image</h3>

        <p>
            Imagine que tous les elements de ta base de donnees sont representes par des barres de meme hauteur.
            La bonne reponse est l'une de ces barres. A chaque iteration de Grover :
        </p>

        <ul>
            <li>📉 Les barres des mauvaises reponses <strong>diminuent</strong> un peu</li>
            <li>📈 La barre de la bonne reponse <strong>augmente</strong> beaucoup</li>
            <li>🔄 Apres √N iterations, la bonne barre est tellement grande qu'on la trouve presque a coup sur !</li>
        </ul>

        <div class="analogy-box">
            <div class="analogy-icon">🔊</div>
            <div class="analogy-content">
                <div class="analogy-title">Le microphone quantique</div>
                <div class="analogy-text">
                    Imagine une salle de concert ou tout le monde parle en meme temps a voix basse.
                    L'algorithme de Grover, c'est comme un micro magique qui, a chaque passage,
                    <strong>amplifie la voix de la personne que tu cherches</strong> et
                    <strong>attenue toutes les autres</strong>. Apres quelques passages, tu n'entends
                    plus que la bonne personne ! 🎤
                </div>
            </div>
        </div>

        <h3>⚠️ Attention : ce n'est pas un miracle !</h3>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Limites de Grover</div>
            <p>
                L'acceleration de Grover est <strong>quadratique</strong> (racine carree), pas exponentielle.
                C'est impressionnant, mais ce n'est pas aussi spectaculaire que l'acceleration exponentielle
                de l'algorithme de Shor (qu'on verra a la prochaine lecon !). De plus, il faut pouvoir
                encoder le probleme dans un oracle quantique, ce qui n'est pas toujours simple.
            </p>
        </div>

        <h3>🌍 Applications concretes</h3>

        <p>L'algorithme de Grover peut etre utilise (ou adapte) pour :</p>

        <ul>
            <li>🔍 <strong>Recherche dans des bases de donnees</strong> non triees</li>
            <li>🧩 <strong>Problemes d'optimisation</strong> : trouver la meilleure solution parmi beaucoup</li>
            <li>🔐 <strong>Attaque de cles de chiffrement</strong> : divise par deux la securite effective des cles symetriques (AES-128 → securite equivalente a 64 bits)</li>
            <li>🧬 <strong>Recherche de motifs</strong> dans des donnees genomiques</li>
        </ul>

        <div class="info-box tip">
            <div class="info-box-title">💡 Fait amusant</div>
            <p>
                Il a ete <strong>mathematiquement prouve</strong> que l'algorithme de Grover est
                <strong>optimal</strong> : aucun algorithme quantique ne peut faire mieux que O(√N)
                pour une recherche non structuree. Grover a atteint la limite ultime de la physique ! 🏆
            </p>
        </div>

        <h3>📊 Recapitulatif</h3>

        <div class="quantum-state-box">
            Classique : O(N) | Grover : O(√N)
            <span class="state-label">Acceleration quadratique grace a l'amplification d'amplitude</span>
        </div>

        <p>
            L'algorithme de Grover est l'un des deux "grands" algorithmes quantiques (avec l'algorithme de Shor).
            Il montre que les ordinateurs quantiques ne sont pas juste plus rapides — ils resolvent
            les problemes de maniere fondamentalement differente ! 🧠
        </p>
    `,
    exercise: {
        description: "Pour une base de donnees de 1 000 000 (un million) d'elements, combien d'etapes faut-il environ avec l'algorithme de Grover ?",
        starterCode: "Pour 1 000 000 elements, l'algorithme de Grover necessite environ ... etapes.",
        hint: "L'algorithme de Grover necessite environ √N etapes. Quelle est la racine carree de 1 000 000 ?",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasThousand = lower.includes("1000") || lower.includes("1 000") || lower.includes("mille");
            var hasSqrt = lower.includes("racine") || lower.includes("√") || lower.includes("sqrt");
            if (hasThousand || hasSqrt) {
                return { success: true, message: "Excellent ! √1 000 000 = 1 000. L'algorithme de Grover n'a besoin que d'environ 1 000 etapes au lieu de 1 000 000 en classique. C'est 1 000 fois plus rapide ! 🎉" };
            }
            if (lower.includes("million") || lower.includes("1000000")) {
                return { success: false, message: "Attention, ca c'est le nombre d'etapes en classique ! Grover fait bien mieux. Pense a la racine carree..." };
            }
            return { success: false, message: "Pense a la complexite de Grover : O(√N). Si N = 1 000 000, combien vaut √N ?" };
        }
    }
};

// ==========================================
// Lesson 14: L'algorithme de Shor
// ==========================================
LESSONS_CONTENT[14] = {
    html: `
        <h2>🔐 L'algorithme de Shor : la menace quantique sur la cryptographie !</h2>

        <p>
            Si tu as deja achete quelque chose en ligne, envoye un message chiffre, ou utilise un mot de passe,
            tu as beneficie de la <strong>cryptographie RSA</strong>. Et c'est <strong>l'algorithme de Shor</strong>
            qui pourrait tout remettre en question. 😱 Accroche-toi, cette lecon est intense !
        </p>

        <div class="illustration-box">
            <img src="img/shor-algorithm.svg" alt="Algorithme de Shor vs cryptographie RSA" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">L'algorithme de Shor : le passe-partout quantique de la cryptographie</span>
        </div>

        <h3>🔒 Comment fonctionne RSA ?</h3>

        <p>
            La cryptographie <strong>RSA</strong> (du nom de ses inventeurs Rivest, Shamir et Adleman, 1977)
            repose sur un fait mathematique simple mais puissant :
        </p>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Le principe fondamental de RSA</div>
            <p>
                Il est <strong>facile</strong> de multiplier deux grands nombres premiers entre eux.
                Mais il est <strong>extremement difficile</strong> de retrouver ces deux nombres a partir de leur produit.
                Par exemple : 61 × 53 = 3233, c'est facile. Mais si je te donne juste 3233,
                retrouver 61 et 53 est beaucoup plus dur. Et avec des nombres de 300 chiffres, c'est "impossible" ! 🔐
            </p>
        </div>

        <p>
            RSA utilise des nombres premiers <strong>enormes</strong> (des centaines de chiffres).
            Factoriser leur produit prendrait des <strong>millions d'annees</strong> aux meilleurs
            superordinateurs classiques. C'est cette difficulte qui protege tes achats en ligne,
            tes mots de passe et tes communications chiffrees.
        </p>

        <h3>💣 Peter Shor et sa decouverte de 1994</h3>

        <p>
            En 1994, le mathematicien <strong>Peter Shor</strong>, travaillant chez AT&T Bell Labs,
            a fait une decouverte qui a fait trembler le monde de la cybersecurite : il a trouve un
            <strong>algorithme quantique</strong> capable de factoriser de grands nombres
            de maniere <strong>exponentiellement plus rapide</strong> qu'un ordinateur classique !
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">🔑</div>
            <div class="analogy-content">
                <div class="analogy-title">Le passe-partout quantique</div>
                <div class="analogy-text">
                    Imagine que la securite de ta maison repose sur une serrure "impossible" a crocheter
                    avec des outils normaux. Eh bien, l'algorithme de Shor, c'est comme un
                    <strong>passe-partout magique</strong> qui ouvre toutes ces serrures.
                    La serrure n'a pas change — c'est juste qu'on a trouve un outil radicalement different
                    pour l'ouvrir ! 🗝️
                </div>
            </div>
        </div>

        <h3>⚡ Comparaison des vitesses</h3>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Temps de factorisation estime</span>
            </div>
            <pre>Nombre de 300 chiffres (taille RSA typique) :

Ordinateur classique :
  → Meilleur algorithme : crible algebrique
  → Temps estime : des MILLIONS d'annees
  → Meme avec tous les ordinateurs du monde combines !

Ordinateur quantique avec Shor :
  → Temps estime : quelques HEURES
  → Avec un ordinateur quantique suffisamment puissant

Acceleration : EXPONENTIELLE ! 🚀</pre>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Exponentiel vs polynomial !</div>
            <p>
                L'acceleration de Shor n'est pas juste "un peu plus rapide". Elle est <strong>exponentielle</strong>.
                La ou un ordinateur classique met un temps qui croit exponentiellement avec la taille du nombre,
                Shor le fait en temps polynomial. C'est comme comparer la vitesse d'un escargot a celle d'une fusee ! 🐌🚀
            </p>
        </div>

        <h3>🔧 Comment ca marche (simplifie)</h3>

        <p>
            L'algorithme de Shor combine des mathematiques classiques et du calcul quantique :
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Les grandes etapes de l'algorithme de Shor</span>
            </div>
            <pre>Etape 1 : Choisir un nombre aleatoire a < N
  (N est le nombre a factoriser)

Etape 2 : Verifier que a et N n'ont pas de facteur commun
  (Sinon, on a deja trouve un facteur ! Facile !)

Etape 3 : PARTIE QUANTIQUE — Trouver la periode de f(x) = a^x mod N
  → C'est ici que l'ordinateur quantique intervient !
  → Utilise la Transformee de Fourier Quantique (QFT)
  → Trouve la periode r de la fonction modulaire

Etape 4 : PARTIE CLASSIQUE — Deduire les facteurs
  → Si r est pair, calculer pgcd(a^(r/2) ± 1, N)
  → Cela donne les facteurs premiers de N !</pre>
        </div>

        <p>
            La partie geniale, c'est l'<strong>etape 3</strong> : la Transformee de Fourier Quantique.
            C'est un algorithme quantique qui trouve des periodicites cachees dans des fonctions
            de maniere incroyablement efficace — quelque chose que les ordinateurs classiques ne savent
            absolument pas faire rapidement !
        </p>

        <div class="illustration-box">
            <img src="img/qft-fourier.svg" alt="Transformee de Fourier Quantique - detection de periodicite" style="width:100%;max-width:560px;border-radius:12px;">
            <span class="illustration-caption">La Transformee de Fourier Quantique : trouver les periodicites cachees</span>
        </div>

        <h3>😰 Pourquoi c'est une menace ?</h3>

        <p>
            La cryptographie RSA protege <strong>presque tout</strong> sur Internet :
        </p>

        <ul>
            <li>🛒 <strong>Achats en ligne</strong> : tes numeros de carte bancaire</li>
            <li>💬 <strong>Messageries chiffrees</strong> : WhatsApp, Signal, etc.</li>
            <li>🏦 <strong>Banques en ligne</strong> : tes transactions financieres</li>
            <li>📧 <strong>Emails securises</strong> : tes communications privees</li>
            <li>🏥 <strong>Dossiers medicaux</strong> : tes donnees de sante</li>
            <li>🏛️ <strong>Communications gouvernementales</strong> : secrets d'Etat</li>
        </ul>

        <p>
            Si un ordinateur quantique assez puissant executait l'algorithme de Shor, toute cette
            securite s'effondrerait comme un chateau de cartes. 🏚️
        </p>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ L'attaque "Harvest Now, Decrypt Later"</div>
            <p>
                Meme sans ordinateur quantique aujourd'hui, certains acteurs malveillants
                <strong>stockent des communications chiffrees</strong> en attendant d'avoir un ordinateur
                quantique capable de les dechiffrer. C'est l'attaque "recolte maintenant, dechiffre plus tard" !
                C'est pourquoi la course a la cryptographie post-quantique est si urgente.
            </p>
        </div>

        <h3>🛡️ Pas de panique : la cryptographie post-quantique !</h3>

        <p>
            La bonne nouvelle, c'est que les cryptographes n'ont pas attendu pour reagir ! La
            <strong>cryptographie post-quantique</strong> developpe de nouveaux systemes de chiffrement
            qui resistent meme aux ordinateurs quantiques :
        </p>

        <ul>
            <li>🔷 <strong>Cryptographie basee sur les reseaux (lattices)</strong> : utilise des problemes geometriques difficiles</li>
            <li>🔷 <strong>Cryptographie basee sur les codes correcteurs</strong> : utilise la theorie des codes</li>
            <li>🔷 <strong>Cryptographie basee sur les fonctions de hachage</strong> : deja bien connue et fiable</li>
        </ul>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>
                En 2024, le NIST (l'agence americaine de standardisation) a publie les premiers
                <strong>standards de cryptographie post-quantique</strong> ! Les algorithmes ML-KEM et
                ML-DSA (bases sur les reseaux) sont maintenant les nouveaux standards recommandes.
                La transition a deja commence ! 🔄
            </p>
        </div>

        <h3>🧮 Ou en est-on aujourd'hui ?</h3>

        <p>
            Bonne nouvelle (ou mauvaise, selon le point de vue) : les ordinateurs quantiques actuels
            sont <strong>trop petits et trop bruites</strong> pour executer l'algorithme de Shor sur
            des nombres de taille RSA. En 2023, le record de factorisation quantique est un nombre
            de quelques dizaines de chiffres, loin des centaines necessaires pour casser RSA.
        </p>

        <div class="quantum-state-box">
            Aujourd'hui : RSA est encore securise ✅
            Demain : la transition post-quantique est en cours 🔄
            <span class="state-label">Le compte a rebours est lance !</span>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">⏰</div>
            <div class="analogy-content">
                <div class="analogy-title">Une course contre la montre</div>
                <div class="analogy-text">
                    C'est une veritable course entre deux equipes : d'un cote, les physiciens qui construisent
                    des ordinateurs quantiques de plus en plus puissants. De l'autre, les cryptographes qui
                    developpent des systemes de chiffrement resistants au quantique. Pour l'instant,
                    les cryptographes sont en avance — mais il ne faut pas trainer ! ⏱️
                </div>
            </div>
        </div>

        <h3>📊 Recapitulatif</h3>

        <p>
            L'algorithme de Shor est sans doute l'algorithme quantique le plus celebre et le plus
            consequent. Il montre que les ordinateurs quantiques ne sont pas juste un gadget scientifique :
            ils pourraient transformer fondamentalement notre rapport a la securite numerique. 🌍
        </p>
    `,
    exercise: {
        description: "Pourquoi l'algorithme de Shor est-il une menace pour la securite informatique actuelle ? Explique en quelques phrases.",
        starterCode: "L'algorithme de Shor est une menace parce que ...",
        hint: "Pense a ce que protege la cryptographie RSA et a ce que l'algorithme de Shor sait faire (factoriser de grands nombres)...",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasCrypto = lower.includes("rsa") || lower.includes("chiffrement") || lower.includes("cryptograph") || lower.includes("factori");
            var hasThreat = lower.includes("casser") || lower.includes("menace") || lower.includes("decrypter") || lower.includes("facteur") || lower.includes("briser") || lower.includes("dechiffrer") || lower.includes("craquer") || lower.includes("compromet");
            if (hasCrypto && hasThreat) {
                return { success: true, message: "Parfait ! L'algorithme de Shor peut factoriser de grands nombres exponentiellement plus vite, ce qui permettrait de casser la cryptographie RSA qui protege la majeure partie de nos communications numeriques. 🎉" };
            }
            if (hasCrypto && !hasThreat) {
                return { success: false, message: "Tu mentionnes la cryptographie, c'est bien ! Mais explique ce que Shor peut FAIRE a cette cryptographie. Quel est le danger concret ?" };
            }
            if (!hasCrypto && hasThreat) {
                return { success: false, message: "Tu parles de la menace, c'est bien ! Mais precise quel type de securite est menace. Quel systeme cryptographique est en danger ?" };
            }
            return { success: false, message: "Pense a la relation entre l'algorithme de Shor et la cryptographie RSA. Que permet de faire Shor que les ordinateurs classiques ne peuvent pas ?" };
        }
    }
};

// ==========================================
// Lesson 15: La correction d'erreurs quantiques
// ==========================================
LESSONS_CONTENT[15] = {
    html: `
        <h2>🛠️ La correction d'erreurs quantiques : proteger l'impossible !</h2>

        <p>
            Tu sais maintenant que les qubits peuvent faire des choses incroyables : superposition,
            intrication, parallelisme quantique... Mais il y a un ENORME probleme :
            <strong>les qubits sont incroyablement fragiles</strong> ! 😬
        </p>

        <div class="illustration-box">
            <span class="illustration-emoji">🫧</span>
            <span class="illustration-caption">Un qubit est aussi fragile qu'une bulle de savon dans une tempete !</span>
        </div>

        <h3>😵 Le probleme : la decoherence</h3>

        <p>
            Les qubits sont sensibles a <strong>tout</strong> : la temperature, les vibrations,
            les champs electromagnetiques, meme le rayonnement cosmique ! Le moindre perturbation
            de l'environnement peut modifier l'etat d'un qubit. Ce phenomene s'appelle la <strong>decoherence</strong>.
        </p>

        <div class="analogy-box">
            <div class="analogy-icon">💧</div>
            <div class="analogy-content">
                <div class="analogy-title">Ecrire sur l'eau vs sur le papier</div>
                <div class="analogy-text">
                    L'information classique (un bit), c'est comme ecrire sur du <strong>papier</strong> :
                    c'est stable, durable, et facile a lire. L'information quantique (un qubit), c'est comme
                    ecrire sur de l'<strong>eau</strong> : le moindre souffle de vent efface ton message !
                    La correction d'erreurs quantiques, c'est trouver un moyen de preserver ce message
                    ecrit sur l'eau malgre les vagues et le vent. 🌊
                </div>
            </div>
        </div>

        <h3>🖥️ La correction d'erreurs classique : c'est simple !</h3>

        <p>
            En informatique classique, corriger les erreurs est relativement simple.
            La methode la plus basique : la <strong>repetition</strong>.
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Correction classique par repetition</span>
            </div>
            <pre>Tu veux proteger le bit : 0

Etape 1 : Copier le bit 3 fois
  0 → 0 0 0

Etape 2 : Si une erreur survient
  0 0 0 → 0 1 0  (le 2eme bit a change !)

Etape 3 : Vote a la majorite
  Deux "0" contre un "1" → le bon bit est 0 ✅

Simple, efficace, et ca marche tres bien !</pre>
        </div>

        <p>
            Cette methode repose sur une operation fondamentale : <strong>copier un bit</strong>.
            Facile en classique... mais en quantique ? 🤔
        </p>

        <h3>🚫 Le probleme : on ne peut PAS copier un qubit !</h3>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Le theoreme de non-clonage</div>
            <p>
                Le <strong>theoreme de non-clonage</strong> (qu'on a vu dans la lecon sur la teleportation)
                dit qu'il est <strong>physiquement impossible</strong> de copier un etat quantique inconnu.
                On ne peut pas prendre un qubit dans l'etat α|0⟩ + β|1⟩ et en faire une copie exacte.
                Donc la methode classique de repetition est <strong>interdite</strong> en quantique ! 😱
            </p>
        </div>

        <div class="quantum-state-box">
            Classique : copier un bit ✅ → corriger les erreurs ✅
            Quantique : copier un qubit ❌ → comment corriger les erreurs ??? 🤔
            <span class="state-label">Le theoreme de non-clonage interdit la copie directe</span>
        </div>

        <h3>💡 La solution geniale : utiliser l'intrication !</h3>

        <p>
            Les physiciens ont trouve une solution brillante : au lieu de <strong>copier</strong> l'information,
            on l'<strong>etale</strong> (on dit "encode") sur plusieurs qubits en les <strong>intriquant</strong>.
            L'information n'est plus dans un seul qubit, mais <strong>distribuee</strong> dans l'intrication
            entre plusieurs qubits !
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Principe de la correction quantique</span>
            </div>
            <pre>Methode classique (INTERDITE en quantique) :
  |ψ⟩ → |ψ⟩ |ψ⟩ |ψ⟩   ← IMPOSSIBLE (non-clonage)

Methode quantique (avec intrication) :
  |ψ⟩ → Encoder dans l'intrication de plusieurs qubits
  α|0⟩ + β|1⟩ → α|000⟩ + β|111⟩

  Ce n'est PAS une copie !
  L'information est DISTRIBUEE dans l'intrication.
  Aucun qubit individuel ne contient l'etat complet.</pre>
        </div>

        <div class="analogy-box">
            <div class="analogy-icon">🧩</div>
            <div class="analogy-content">
                <div class="analogy-title">Le puzzle quantique</div>
                <div class="analogy-text">
                    Imagine que ton message secret est une image. Au lieu de faire 3 photocopies (copie classique),
                    tu <strong>decoupes l'image en morceaux complementaires</strong> et tu les distribues.
                    Aucun morceau seul ne montre l'image complete, mais en les combinant, tu retrouves le tout.
                    Si un morceau est abime, les autres permettent de le reconstruire ! C'est l'idee de
                    l'encodage quantique. 🧩
                </div>
            </div>
        </div>

        <h3>🔬 Les types d'erreurs quantiques</h3>

        <p>
            En quantique, les erreurs sont plus variees qu'en classique. Au lieu d'un simple "bit flip" (0 → 1),
            on a trois types d'erreurs :
        </p>

        <ul>
            <li><strong>Erreur de bit-flip (X)</strong> : |0⟩ ↔ |1⟩ — comme une erreur classique</li>
            <li><strong>Erreur de phase-flip (Z)</strong> : |+⟩ ↔ |−⟩ — la phase du qubit est inversee (pas d'equivalent classique !)</li>
            <li><strong>Erreur combinee (Y)</strong> : les deux a la fois — bit-flip ET phase-flip</li>
        </ul>

        <div class="info-box tip">
            <div class="info-box-title">💡 La bonne nouvelle</div>
            <p>
                Meme si les erreurs quantiques semblent plus complexes, on a decouvert que toute erreur
                quantique peut se decomposer en combinaisons de ces trois types. Donc si on sait corriger
                ces trois erreurs, on peut corriger <strong>n'importe quelle</strong> erreur ! 🎉
            </p>
        </div>

        <h3>🏗️ Les codes de surface</h3>

        <p>
            Le type de code correcteur d'erreurs le plus prometteur aujourd'hui est le <strong>code de surface</strong>.
            L'idee : disposer les qubits sur une grille 2D et utiliser des qubits "sentinelles" entre eux
            pour detecter et corriger les erreurs.
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Code de surface (schema simplifie)</span>
            </div>
            <pre>Grille de qubits :

  D---S---D---S---D
  |       |       |
  S       S       S
  |       |       |
  D---S---D---S---D
  |       |       |
  S       S       S
  |       |       |
  D---S---D---S---D

  D = Qubit de donnees (stocke l'information)
  S = Qubit sentinelle (detecte les erreurs)

  Les sentinelles surveillent en permanence
  les qubits de donnees sans les mesurer directement !</pre>
        </div>

        <div class="illustration-box">
            <img src="img/error-correction.svg" alt="Correction d'erreurs quantiques - qubits logiques vs physiques" style="width:100%;max-width:520px;border-radius:12px;">
            <span class="illustration-caption">Les qubits sentinelles : les gardiens de l'information quantique</span>
        </div>

        <h3>📏 Le cout : le qubit logique vs le qubit physique</h3>

        <p>
            La correction d'erreurs quantiques a un cout enorme : il faut <strong>beaucoup de qubits physiques</strong>
            pour creer <strong>un seul qubit logique</strong> (protege des erreurs).
        </p>

        <div class="code-block">
            <div class="code-block-header">
                <span class="code-block-title">Le cout de la correction d'erreurs</span>
            </div>
            <pre>Pour obtenir UN qubit logique fiable :

  Estimations actuelles :
  → Code de surface : ~1 000 a 10 000 qubits physiques
  → Pour un calcul utile (ex: Shor sur RSA-2048) :
     ~20 millions de qubits physiques necessaires !

  Nombre de qubits dans les meilleurs ordinateurs actuels :
  → IBM : ~1 000 qubits physiques
  → Google : ~100 qubits physiques de haute qualite

  On est encore loin du compte ! 📏</pre>
        </div>

        <div class="info-box mind-blown">
            <div class="info-box-title">🤯 Les chiffres donnent le vertige !</div>
            <p>
                Pour casser RSA avec l'algorithme de Shor, il faudrait environ <strong>20 millions de qubits physiques</strong>.
                Les meilleurs ordinateurs quantiques actuels en ont environ 1 000.
                C'est comme vouloir construire un gratte-ciel alors qu'on sait a peine empiler deux briques !
                Mais les progres sont rapides... 🧱
            </p>
        </div>

        <h3>🏆 Les progres recents</h3>

        <p>
            Malgre l'enorme defi, des progres spectaculaires ont ete realises :
        </p>

        <ul>
            <li>🔹 <strong>2023 - Google</strong> : premiere demonstration ou le code correcteur ameliore les performances quand on ajoute des qubits (au lieu de les degrader !)</li>
            <li>🔹 <strong>2024 - Microsoft & Quantinuum</strong> : creation de qubits logiques avec des taux d'erreur record</li>
            <li>🔹 <strong>2024 - Google Willow</strong> : processeur de 105 qubits demonstrant une correction d'erreurs qui s'ameliore avec la taille du code</li>
            <li>🔹 Des startups comme <strong>PsiQuantum</strong> et <strong>QuEra</strong> travaillent sur des architectures specialement concues pour la correction d'erreurs</li>
        </ul>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Le defi actuel</div>
            <p>
                Le plus grand defi de l'informatique quantique aujourd'hui n'est pas de faire plus de qubits,
                c'est de faire des qubits <strong>assez bons</strong> pour que la correction d'erreurs fonctionne.
                Le taux d'erreur de chaque qubit physique doit etre en dessous d'un certain seuil
                (environ 1%) pour que le code correcteur aide au lieu de nuire. C'est ce qu'on appelle
                le <strong>seuil de correction d'erreurs</strong>.
            </p>
        </div>

        <h3>🔮 L'avenir de la correction d'erreurs</h3>

        <p>
            La correction d'erreurs quantiques est souvent consideree comme <strong>le</strong> defi numero 1
            de l'informatique quantique. C'est le probleme qui separe les petites experiences de laboratoire
            des vrais ordinateurs quantiques utiles. Voici la feuille de route :
        </p>

        <ul>
            <li>📍 <strong>Aujourd'hui</strong> : ere NISQ (Noisy Intermediate-Scale Quantum) — qubits bruites, pas de vraie correction d'erreurs</li>
            <li>📍 <strong>Prochaines annees</strong> : premiers qubits logiques fiables, petits calculs corriges</li>
            <li>📍 <strong>Horizon 2030-2035</strong> : ordinateurs quantiques tolerants aux erreurs avec des centaines de qubits logiques</li>
            <li>📍 <strong>Horizon 2040+</strong> : ordinateurs quantiques a grande echelle, millions de qubits physiques</li>
        </ul>

        <div class="analogy-box">
            <div class="analogy-icon">🏗️</div>
            <div class="analogy-content">
                <div class="analogy-title">Construire sur des fondations solides</div>
                <div class="analogy-text">
                    La correction d'erreurs quantiques, c'est comme construire des fondations anti-sismiques
                    pour un gratte-ciel. C'est invisible, ca coute cher, c'est complique... mais sans ca,
                    le batiment s'effondre au premier tremblement. Les physiciens sont en train de
                    construire ces fondations, brique par brique, pour qu'un jour on puisse batir
                    les incroyables ordinateurs quantiques du futur ! 🏙️
                </div>
            </div>
        </div>

        <div class="info-box tip">
            <div class="info-box-title">💡 Le savais-tu ?</div>
            <p>
                Le concept de correction d'erreurs quantiques a ete invente en 1995 par <strong>Peter Shor</strong>
                (oui, le meme Shor que l'algorithme !). Apres avoir cree l'algorithme qui pourrait casser
                la cryptographie, il a aussi invente l'outil pour rendre les ordinateurs quantiques assez
                fiables pour y arriver. Quel genie ! 🧠
            </p>
        </div>

        <h3>📊 Recapitulatif</h3>

        <div class="quantum-state-box">
            Copier un qubit : ❌ (non-clonage)
            Encoder avec l'intrication : ✅ (correction d'erreurs !)
            <span class="state-label">L'intrication sauve les qubits fragiles</span>
        </div>

        <p>
            La correction d'erreurs quantiques est le pont entre les experiences de laboratoire et les
            vrais ordinateurs quantiques. C'est un defi colossal, mais les progres sont encourageants.
            Un jour, grace a cette technique, les ordinateurs quantiques pourront tenir leurs promesses
            et revolutionner le monde ! 🌟
        </p>
    `,
    exercise: {
        description: "Pourquoi ne peut-on pas simplement copier un qubit pour le proteger des erreurs, comme on le fait avec un bit classique ?",
        starterCode: "On ne peut pas copier un qubit parce que ...",
        hint: "Rappelle-toi du theoreme fondamental qui interdit la copie d'un etat quantique inconnu. C'est un theoreme qui dit que quelque chose est impossible !",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasCloning = lower.includes("clonage") || lower.includes("copier") || lower.includes("no-cloning") || lower.includes("clon") || lower.includes("cloner");
            var hasForbidden = lower.includes("interdit") || lower.includes("impossible") || lower.includes("theoreme") || lower.includes("theorem") || lower.includes("pas possible") || lower.includes("ne peut pas");
            if (hasCloning && hasForbidden) {
                return { success: true, message: "Bravo ! Le theoreme de non-clonage interdit de copier un etat quantique inconnu. C'est pourquoi on utilise l'intrication pour encoder et proteger l'information quantique sans la copier ! 🎉" };
            }
            if (hasCloning && !hasForbidden) {
                return { success: false, message: "Tu mentionnes le clonage, c'est bien ! Mais precise que c'est INTERDIT par un theoreme fondamental de la physique quantique." };
            }
            if (!hasCloning && hasForbidden) {
                return { success: false, message: "Tu dis que c'est impossible, c'est vrai ! Mais precise le NOM du principe ou theoreme qui interdit cette copie." };
            }
            return { success: false, message: "Pense au theoreme fondamental qui empeche de dupliquer un etat quantique. Comment s'appelle ce theoreme ? Et que dit-il exactement ?" };
        }
    }
};
