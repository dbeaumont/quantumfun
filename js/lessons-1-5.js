/* ========================================
   Lessons 1-5: Les Fondamentaux Quantiques
   Rich content for the first 5 lessons
   ======================================== */

// ==========================================
// LESSON 1 : C'est quoi l'informatique quantique ?
// ==========================================
LESSONS_CONTENT[1] = {
    html: `
        <h2>🌌 Bienvenue dans le monde quantique !</h2>
        <p>
            Imagine un monde o&ugrave; les r&egrave;gles que tu connais ne s'appliquent plus. Un monde o&ugrave;
            un objet peut &ecirc;tre &agrave; <strong>deux endroits en m&ecirc;me temps</strong>, o&ugrave; deux particules
            s&eacute;par&eacute;es par des millions de kilom&egrave;tres peuvent communiquer <em>instantan&eacute;ment</em>.
            Bienvenue dans l'univers de la <strong>physique quantique</strong>&nbsp;! 🚀
        </p>
        <p>
            L'informatique quantique, c'est l'id&eacute;e compl&egrave;tement folle (mais vraie&nbsp;!) d'utiliser
            ces ph&eacute;nom&egrave;nes bizarres de la physique quantique pour cr&eacute;er des ordinateurs
            surpuissants. On ne parle pas juste de &laquo;&nbsp;plus rapide&nbsp;&raquo;&nbsp;&mdash;&nbsp;on parle
            d'une <strong>toute nouvelle fa&ccedil;on de calculer</strong>.
        </p>

        <div class="analogy-box">
            <h3>📚 Analogie : La biblioth&egrave;que magique</h3>
            <p>
                Imagine que tu cherches une information pr&eacute;cise dans une immense biblioth&egrave;que
                de 1 million de livres.
            </p>
            <p>
                <strong>Un ordinateur classique</strong>, c'est comme si tu devais ouvrir et lire
                <em>chaque livre un par un</em>, page par page. Si l'info est dans le dernier livre...
                &ccedil;a va prendre un moment&nbsp;! 😅
            </p>
            <p>
                <strong>Un ordinateur quantique</strong>, c'est comme si tu pouvais lire
                <em>tous les livres en m&ecirc;me temps</em>&nbsp;! Tu aurais des millions de copies de toi-m&ecirc;me,
                chacune lisant un livre diff&eacute;rent, et BAM&nbsp;💥&nbsp;&mdash;&nbsp;tu trouves l'info instantan&eacute;ment.
            </p>
        </div>

        <h2>💻 Ordinateur classique vs Ordinateur quantique</h2>

        <div class="illustration-box">
            <img src="img/classical-vs-quantum.svg" alt="Comparaison informatique classique vs quantique" style="width:100%;max-width:580px;border-radius:12px;">
            <span class="illustration-caption">Les deux types d'informatique sont complementaires : le classique pour le quotidien, le quantique pour les problemes impossibles</span>
        </div>

        <p>
            L'ordinateur que tu utilises tous les jours&nbsp;&mdash;&nbsp;ton t&eacute;l&eacute;phone, ton PC, ta console&nbsp;&mdash;&nbsp;est
            un <strong>ordinateur classique</strong>. Il fonctionne avec des <strong>bits</strong>&nbsp;:
            des petites unit&eacute;s d'information qui valent soit <code>0</code>, soit <code>1</code>.
            C'est comme un interrupteur&nbsp;: allum&eacute; ou &eacute;teint. Rien entre les deux.
        </p>

        <div class="illustration-box">
            <p>🔲 Bit classique :</p>
            <p style="font-size: 2em; text-align: center;">
                ⬜ = 0 (OFF) &nbsp;&nbsp;&nbsp; ⬛ = 1 (ON)
            </p>
            <p style="text-align: center; opacity: 0.7;">C'est l'un OU l'autre. Jamais les deux.</p>
        </div>

        <p>
            Un ordinateur quantique, lui, utilise des <strong>qubits</strong> (bits quantiques).
            Et l&agrave;, c'est le d&eacute;lire&nbsp;: un qubit peut &ecirc;tre <code>0</code>, <code>1</code>,
            ou... <strong>les deux en m&ecirc;me temps</strong>&nbsp;! 🤯 Ce ph&eacute;nom&egrave;ne s'appelle
            la <em>superposition</em>, et c'est l'un des superpouvoirs de l'informatique quantique.
        </p>

        <div class="info-box info-mind-blown">
            <h4>🤯 Mind-blown</h4>
            <p>
                Avec seulement <strong>300 qubits</strong> en superposition, on pourrait repr&eacute;senter
                plus d'&eacute;tats que le nombre d'atomes dans l'univers observable&nbsp;!
                (C'est 2<sup>300</sup>, un nombre tellement gigantesque qu'il d&eacute;passe l'imagination.)
            </p>
        </div>

        <h2>🕰️ Un peu d'histoire</h2>
        <p>
            L'id&eacute;e de l'informatique quantique n'est pas toute r&eacute;cente. En <strong>1982</strong>,
            le physicien am&eacute;ricain <strong>Richard Feynman</strong>&nbsp;&mdash;&nbsp;un g&eacute;nie un peu rock'n'roll
            de la physique&nbsp;&mdash;&nbsp;a propos&eacute; une id&eacute;e r&eacute;volutionnaire. Il a dit en gros&nbsp;:
        </p>

        <div class="info-box info-important">
            <h4>💬 Citation de Feynman</h4>
            <p>
                &laquo;&nbsp;La nature n'est pas classique, et si vous voulez simuler la nature,
                vous feriez mieux de construire un ordinateur quantique.&nbsp;&raquo;
            </p>
            <p style="text-align: right; opacity: 0.7;">&mdash; Richard Feynman, 1982</p>
        </div>

        <p>
            Feynman avait remarqu&eacute; que les ordinateurs classiques galaient &agrave; simuler
            les ph&eacute;nom&egrave;nes quantiques (la physique des toutes petites choses comme les atomes).
            Sa solution&nbsp;? Construire un ordinateur qui fonctionne <em>lui-m&ecirc;me</em> selon les lois quantiques&nbsp;!
        </p>

        <div class="illustration-box">
            <img src="img/feynman.jpg" alt="Richard Feynman" style="max-width:200px;border-radius:12px;margin:0 auto 12px;">
            <span class="illustration-caption">Richard Feynman (1918-1988), le physicien visionnaire qui a eu l'idee de l'ordinateur quantique</span>
        </div>

        <div class="illustration-box">
            <p>📅 Chronologie rapide :</p>
            <p>
                🧑‍🔬 <strong>1982</strong> &mdash; Feynman propose l'id&eacute;e<br>
                📐 <strong>1985</strong> &mdash; David Deutsch d&eacute;crit la premi&egrave;re machine quantique universelle<br>
                ⚡ <strong>1994</strong> &mdash; Peter Shor invente un algorithme quantique pour casser les codes secrets<br>
                🔬 <strong>2019</strong> &mdash; Google annonce la &laquo;&nbsp;supr&eacute;matie quantique&nbsp;&raquo;<br>
                🚀 <strong>2020s</strong> &mdash; On y est&nbsp;! Les premiers ordinateurs quantiques existent d&eacute;j&agrave;
            </p>
        </div>

        <h2>⚡ Pourquoi c'est r&eacute;volutionnaire ?</h2>
        <p>
            L'informatique quantique pourrait r&eacute;volutionner plein de domaines&nbsp;:
        </p>
        <ul>
            <li>💊 <strong>M&eacute;decine</strong> &mdash; Simuler des mol&eacute;cules pour d&eacute;couvrir de nouveaux m&eacute;dicaments</li>
            <li>🔒 <strong>Cryptographie</strong> &mdash; Casser (et aussi cr&eacute;er&nbsp;!) des codes ultra-s&eacute;curis&eacute;s</li>
            <li>🌍 <strong>Climat</strong> &mdash; Mod&eacute;liser le changement climatique avec une pr&eacute;cision in&eacute;dite</li>
            <li>🤖 <strong>Intelligence artificielle</strong> &mdash; Entra&icirc;ner des IA beaucoup plus vite</li>
            <li>📦 <strong>Logistique</strong> &mdash; Optimiser des routes de livraison complexes</li>
        </ul>

        <div class="info-box info-warning">
            <h4>⚠️ Attention&nbsp;!</h4>
            <p>
                Un ordinateur quantique n'est pas &laquo;&nbsp;juste un ordinateur plus rapide&nbsp;&raquo;.
                Il est meilleur <em>pour certains types de probl&egrave;mes</em>.
                Pour envoyer un SMS ou jouer &agrave; Fortnite, ton ordi classique reste le meilleur choix&nbsp;! 😄
            </p>
        </div>

        <h2>🎯 R&eacute;sum&eacute; de la le&ccedil;on</h2>
        <div class="info-box info-tip">
            <h4>📝 &Agrave; retenir</h4>
            <ul>
                <li>L'informatique quantique utilise les lois de la <strong>physique quantique</strong> pour calculer.</li>
                <li>Elle repose sur des <strong>qubits</strong> au lieu de bits classiques.</li>
                <li>Les qubits peuvent &ecirc;tre en <strong>superposition</strong> (0 et 1 simultan&eacute;ment).</li>
                <li>Richard Feynman a propos&eacute; l'id&eacute;e en <strong>1982</strong>.</li>
                <li>C'est adapt&eacute; &agrave; certains probl&egrave;mes sp&eacute;cifiques, pas &agrave; tout.</li>
            </ul>
        </div>
    `,
    exercise: {
        description: "Cite au moins <strong>2 diff&eacute;rences</strong> entre un ordinateur classique et un ordinateur quantique. Essaie d'utiliser les termes techniques que tu as appris dans cette le&ccedil;on&nbsp;!",
        starterCode: "Diff\u00e9rence 1 : L'ordinateur classique utilise des bits, tandis que l'ordinateur quantique utilise...\n\nDiff\u00e9rence 2 : ",
        hint: "Pense aux mots-cl\u00e9s : qubit, superposition, simultan\u00e9... Un ordinateur classique traite les choses une par une, un ordinateur quantique peut explorer plusieurs possibilit\u00e9s en m\u00eame temps !",
        validate: function(code) {
            var lower = code.toLowerCase();
            var found = 0;
            if (lower.indexOf("superposition") !== -1) found++;
            if (lower.indexOf("qubit") !== -1) found++;
            if (lower.indexOf("simultan") !== -1) found++;
            if (lower.indexOf("m\u00eame temps") !== -1) found++;
            if (lower.indexOf("plusieurs") !== -1) found++;
            if (lower.indexOf("parall") !== -1) found++;

            var hasTwoDifferences = (lower.indexOf("diff\u00e9rence 1") !== -1 || lower.indexOf("1)") !== -1 || lower.indexOf("1.") !== -1 || lower.indexOf("premi") !== -1) &&
                                    (lower.indexOf("diff\u00e9rence 2") !== -1 || lower.indexOf("2)") !== -1 || lower.indexOf("2.") !== -1 || lower.indexOf("deuxi") !== -1);

            if (found >= 2 && code.length > 80) {
                return { success: true, message: "Excellent\u00a0! Tu as bien compris les diff\u00e9rences fondamentales entre l'informatique classique et quantique. Les qubits et la superposition sont effectivement des concepts cl\u00e9s\u00a0! \ud83c\udf1f" };
            } else if (found >= 1) {
                return { success: false, message: "Bon d\u00e9but\u00a0! Tu as mentionn\u00e9 un concept important, mais essaie de d\u00e9velopper un peu plus. Pense \u00e0 la superposition, aux qubits, au traitement simultan\u00e9..." };
            } else {
                return { success: false, message: "N'oublie pas d'utiliser les termes techniques de la le\u00e7on\u00a0: superposition, qubit, simultan\u00e9... Relis la le\u00e7on si besoin\u00a0!" };
            }
        }
    }
};


// ==========================================
// LESSON 2 : Bits classiques vs Qubits
// ==========================================
LESSONS_CONTENT[2] = {
    html: `
        <h2>💡 Le bit classique : simple comme bonjour</h2>
        <p>
            Avant de plonger dans le monde des qubits, revoyons les bases.
            Ton ordinateur, ton t&eacute;l&eacute;phone, ta calculatrice... tous fonctionnent avec
            des <strong>bits</strong>. Un bit, c'est la plus petite unit&eacute; d'information en informatique.
        </p>
        <p>
            Un bit ne peut prendre que <strong>deux valeurs</strong>&nbsp;: <code>0</code> ou <code>1</code>.
            C'est tout. Pas de 0.5, pas de &laquo;&nbsp;peut-&ecirc;tre&nbsp;&raquo;, pas de &laquo;&nbsp;un peu des deux&nbsp;&raquo;.
            C'est binaire&nbsp;: noir ou blanc, vrai ou faux, oui ou non.
        </p>

        <div class="analogy-box">
            <h3>💡 Analogie : L'interrupteur</h3>
            <p>
                Pense &agrave; un interrupteur de lumi&egrave;re. Il est soit <strong>&eacute;teint</strong> (0),
                soit <strong>allum&eacute;</strong> (1). Tu ne peux pas le mettre &agrave; moiti&eacute; &mdash;
                enfin, pas sans le casser&nbsp;! 😄
            </p>
            <p>
                Chaque bit dans ton ordinateur est comme un de ces interrupteurs.
                Et ton ordinateur en contient des <em>milliards</em>&nbsp;!
            </p>
        </div>

        <div class="illustration-box">
            <p>💡 Visualisation d'un bit classique :</p>
            <p style="font-size: 1.5em; text-align: center; font-family: monospace;">
                &Eacute;tat&nbsp;: ⬜ OFF = <strong>0</strong> &nbsp;&nbsp;|&nbsp;&nbsp; ⬛ ON = <strong>1</strong>
            </p>
            <p style="text-align: center;">Un seul &eacute;tat possible &agrave; la fois. Toujours.</p>
        </div>

        <p>
            Avec 1 bit, tu as 2 &eacute;tats possibles (0 ou 1).<br>
            Avec 2 bits, tu as 4 combinaisons&nbsp;: <code>00</code>, <code>01</code>, <code>10</code>, <code>11</code>.<br>
            Avec 8 bits (1 octet), tu as 256 combinaisons.<br>
            Mais &agrave; chaque instant, les bits ne repr&eacute;sentent qu'<strong>une seule</strong> de ces combinaisons.
        </p>

        <h2>✨ Le qubit : bienvenue dans une autre dimension</h2>
        <p>
            Maintenant, attache ta ceinture, parce qu'on entre dans le monde quantique&nbsp;! 🎢
        </p>
        <p>
            Un <strong>qubit</strong> (quantum bit) peut lui aussi &ecirc;tre <code>0</code> ou <code>1</code>.
            Jusque-l&agrave;, rien de sp&eacute;cial. MAIS&nbsp;&mdash;&nbsp;et c'est l&agrave; que &ccedil;a devient dingue&nbsp;&mdash;&nbsp;il
            peut aussi &ecirc;tre <strong>les deux en m&ecirc;me temps</strong>&nbsp;! 🤯
        </p>
        <p>
            Ce ph&eacute;nom&egrave;ne, on l'appelle la <strong>superposition quantique</strong>.
            Tant qu'on ne mesure pas le qubit, il est dans un &eacute;tat de superposition&nbsp;:
            un m&eacute;lange de 0 et de 1.
        </p>

        <div class="analogy-box">
            <h3>🪙 Analogie : La pi&egrave;ce de monnaie</h3>
            <p>
                Imagine une pi&egrave;ce de monnaie :
            </p>
            <p>
                <strong>Un bit classique</strong>, c'est une pi&egrave;ce <em>pos&eacute;e sur la table</em>&nbsp;:
                c'est soit <strong>pile</strong>, soit <strong>face</strong>. Point. Tu la regardes,
                tu vois le r&eacute;sultat.
            </p>
            <p>
                <strong>Un qubit</strong>, c'est une pi&egrave;ce <em>qui tourne en l'air</em>&nbsp;! 🌀
                Tant qu'elle tourne (tant qu'on ne la mesure pas), elle est en quelque sorte
                <strong>pile ET face en m&ecirc;me temps</strong>. C'est seulement quand elle retombe
                (quand on la mesure) qu'elle &laquo;&nbsp;choisit&nbsp;&raquo; un c&ocirc;t&eacute;.
            </p>
        </div>

        <div class="illustration-box">
            <img src="img/bloch-sphere.png" alt="Sphere de Bloch" style="max-width:280px;border-radius:12px;margin:0 auto 12px;background:#fff;padding:10px;">
            <span class="illustration-caption">La sphere de Bloch : une facon de representer l'etat d'un qubit. Le pole nord = |0&rang;, le pole sud = |1&rang;, et tous les points entre les deux = superposition !</span>
        </div>

        <div class="illustration-box">
            <p>🪙 Bit vs Qubit :</p>
            <p style="font-size: 1.3em; text-align: center;">
                🪙 Bit &rarr; Pi&egrave;ce pos&eacute;e &rarr; Pile <strong>OU</strong> Face<br><br>
                🌀 Qubit &rarr; Pi&egrave;ce en l'air &rarr; Pile <strong>ET</strong> Face en m&ecirc;me temps&nbsp;!
            </p>
        </div>

        <h2>📐 La notation quantique</h2>
        <p>
            En informatique quantique, on utilise une notation sp&eacute;ciale pour repr&eacute;senter
            les &eacute;tats des qubits. C'est ce qu'on appelle la <strong>notation de Dirac</strong>
            (ou notation &laquo;&nbsp;bra-ket&nbsp;&raquo;).
        </p>

        <div class="quantum-state-box">
            <p><strong>&Eacute;tat z&eacute;ro :</strong></p>
            <p style="font-size: 2em; text-align: center;">|0&rang;</p>
            <p style="text-align: center;">Le qubit est dans l'&eacute;tat 0 (comme un bit classique &agrave; 0)</p>
        </div>

        <div class="quantum-state-box">
            <p><strong>&Eacute;tat un :</strong></p>
            <p style="font-size: 2em; text-align: center;">|1&rang;</p>
            <p style="text-align: center;">Le qubit est dans l'&eacute;tat 1 (comme un bit classique &agrave; 1)</p>
        </div>

        <div class="quantum-state-box">
            <p><strong>&Eacute;tat de superposition :</strong></p>
            <p style="font-size: 2em; text-align: center;">|&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang;</p>
            <p style="text-align: center;">Le qubit est dans un m&eacute;lange de 0 et 1 &mdash; c'est la superposition&nbsp;!</p>
        </div>

        <p>
            Les symboles <code>|</code> et <code>&rang;</code> forment ce qu'on appelle un &laquo;&nbsp;ket&nbsp;&raquo;.
            C'est juste une fa&ccedil;on &eacute;l&eacute;gante d'&eacute;crire les &eacute;tats quantiques.
            Ne t'inqui&egrave;te pas si &ccedil;a semble bizarre au d&eacute;but &mdash; tu vas t'y habituer&nbsp;! 😊
        </p>

        <h2>📊 Comparaison rapide</h2>
        <div class="illustration-box">
            <p>📊 Bit classique vs Qubit &mdash; En r&eacute;sum&eacute; :</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <th style="text-align: left; padding: 8px;">Propri&eacute;t&eacute;</th>
                    <th style="text-align: center; padding: 8px;">Bit classique</th>
                    <th style="text-align: center; padding: 8px;">Qubit</th>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <td style="padding: 8px;">Valeurs possibles</td>
                    <td style="text-align: center; padding: 8px;">0 ou 1</td>
                    <td style="text-align: center; padding: 8px;">0, 1, ou les deux&nbsp;!</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <td style="padding: 8px;">Superposition</td>
                    <td style="text-align: center; padding: 8px;">❌ Non</td>
                    <td style="text-align: center; padding: 8px;">✅ Oui</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <td style="padding: 8px;">Notation</td>
                    <td style="text-align: center; padding: 8px;">0 / 1</td>
                    <td style="text-align: center; padding: 8px;">|0&rang; / |1&rang;</td>
                </tr>
                <tr>
                    <td style="padding: 8px;">Analogie</td>
                    <td style="text-align: center; padding: 8px;">🪙 Pi&egrave;ce pos&eacute;e</td>
                    <td style="text-align: center; padding: 8px;">🌀 Pi&egrave;ce en l'air</td>
                </tr>
            </table>
        </div>

        <div class="info-box info-tip">
            <h4>💡 Astuce pour s'en souvenir</h4>
            <p>
                <strong>Bit</strong> = <strong>B</strong>inaire = <strong>B</strong>asique : 0 ou 1, rien d'autre.<br>
                <strong>Qubit</strong> = <strong>Qu</strong>antique = <strong>Qu</strong>elque chose de plus : 0, 1, ou un m&eacute;lange&nbsp;!
            </p>
        </div>

        <div class="info-box info-mind-blown">
            <h4>🤯 Le savais-tu ?</h4>
            <p>
                Les qubits dans les vrais ordinateurs quantiques sont incroyablement fragiles.
                Ils doivent &ecirc;tre refroidis &agrave; pr&egrave;s de <strong>-273&deg;C</strong>
                (presque le z&eacute;ro absolu&nbsp;!), soit plus froid que l'espace intersid&eacute;ral.
                Le moindre bruit ou vibration peut d&eacute;truire la superposition.
            </p>
        </div>

        <h2>🎯 R&eacute;sum&eacute; de la le&ccedil;on</h2>
        <div class="info-box info-tip">
            <h4>📝 &Agrave; retenir</h4>
            <ul>
                <li>Un <strong>bit classique</strong> vaut 0 ou 1 (comme un interrupteur).</li>
                <li>Un <strong>qubit</strong> peut valoir 0, 1, ou &ecirc;tre en <strong>superposition</strong> des deux.</li>
                <li>On note les &eacute;tats quantiques |0&rang; et |1&rang; (notation de Dirac).</li>
                <li>La superposition permet un qubit d'&ecirc;tre 0 ET 1 <strong>simultan&eacute;ment</strong>.</li>
                <li>C'est seulement &agrave; la mesure que le qubit &laquo;&nbsp;choisit&nbsp;&raquo; 0 ou 1.</li>
            </ul>
        </div>
    `,
    exercise: {
        description: "Explique avec tes propres mots la <strong>diff&eacute;rence entre un bit classique et un qubit</strong>. N'oublie pas de mentionner la superposition et les &eacute;tats 0 et 1&nbsp;!",
        starterCode: "Un bit classique peut \u00eatre ...\n\nUn qubit, gr\u00e2ce \u00e0 la superposition, peut ...\n\nLa grande diff\u00e9rence, c'est que ...",
        hint: "Un bit ne peut \u00eatre que 0 OU 1. Un qubit, gr\u00e2ce \u00e0 la superposition, peut \u00eatre 0 ET 1 en m\u00eame temps. Pense \u00e0 l'analogie de la pi\u00e8ce de monnaie !",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasSuperposition = lower.indexOf("superposition") !== -1;
            var hasZero = lower.indexOf("0") !== -1;
            var hasOne = lower.indexOf("1") !== -1;
            var hasZeroAndOne = hasZero && hasOne;

            if (hasSuperposition && hasZeroAndOne && code.length > 60) {
                return { success: true, message: "Parfait\u00a0! Tu as tr\u00e8s bien compris\u00a0: un bit est soit 0 soit 1, tandis qu'un qubit peut \u00eatre en superposition des deux \u00e9tats. Bravo\u00a0! \ud83c\udf1f" };
            } else if (hasSuperposition) {
                return { success: false, message: "Tu es sur la bonne piste avec la superposition\u00a0! Mais n'oublie pas de mentionner les \u00e9tats 0 et 1 et d'expliquer la diff\u00e9rence plus en d\u00e9tail." };
            } else if (hasZeroAndOne) {
                return { success: false, message: "Bien, tu mentionnes les \u00e9tats 0 et 1\u00a0! Mais il manque le mot-cl\u00e9 important\u00a0: la superposition. C'est le concept qui rend le qubit sp\u00e9cial\u00a0!" };
            } else {
                return { success: false, message: "Hmm, il manque des \u00e9l\u00e9ments cl\u00e9s. Relis la le\u00e7on et pense \u00e0 utiliser les mots\u00a0: superposition, 0, 1. Quelle est la propri\u00e9t\u00e9 magique du qubit\u00a0?" };
            }
        }
    }
};


// ==========================================
// LESSON 3 : La superposition quantique
// ==========================================
LESSONS_CONTENT[3] = {
    html: `
        <h2>🌊 Plongeon dans la superposition</h2>
        <p>
            Tu as d&eacute;j&agrave; entendu parler de la superposition dans les le&ccedil;ons pr&eacute;c&eacute;dentes.
            Maintenant, on va vraiment creuser ce concept fascinant. Pr&eacute;pare-toi,
            parce que &ccedil;a va &ecirc;tre <strong>un sacr&eacute; voyage</strong>&nbsp;! 🚀
        </p>
        <p>
            La <strong>superposition quantique</strong>, c'est la capacit&eacute; d'un qubit &agrave;
            exister dans <em>plusieurs &eacute;tats simultan&eacute;ment</em>. Pas alternativement,
            pas rapidement l'un puis l'autre &mdash; <strong>vraiment les deux en m&ecirc;me temps</strong>.
            Oui, c'est bizarre. Oui, c'est r&eacute;el. 😅
        </p>

        <div class="analogy-box">
            <h3>🐱 Analogie : Le chat de Schr&ouml;dinger</h3>
            <p>
                C'est probablement l'analogie la plus c&eacute;l&egrave;bre de toute la physique quantique&nbsp;!
                En 1935, le physicien <strong>Erwin Schr&ouml;dinger</strong> a imagin&eacute; cette
                exp&eacute;rience de pens&eacute;e compl&egrave;tement folle :
            </p>
            <p>
                Imagine un chat dans une bo&icirc;te ferm&eacute;e. Dans la bo&icirc;te, il y a un m&eacute;canisme
                qui a 50% de chance de lib&eacute;rer un poison. Tant que tu n'ouvres pas la bo&icirc;te,
                le chat est &mdash; selon la m&eacute;canique quantique &mdash; <strong>vivant ET mort en m&ecirc;me temps</strong>&nbsp;! 🐱&zwj;👤
            </p>
            <p>
                C'est seulement quand tu ouvres la bo&icirc;te (= quand tu <em>mesures</em>) que le chat
                &laquo;&nbsp;choisit&nbsp;&raquo; d'&ecirc;tre vivant ou mort.
            </p>
            <p>
                Un qubit, c'est comme ce chat&nbsp;: en superposition de |0&rang; et |1&rang;
                jusqu'&agrave; ce qu'on le mesure&nbsp;!
            </p>
        </div>

        <div class="illustration-box">
            <img src="img/schrodinger-cat.png" alt="Le chat de Schrodinger" style="max-width:500px;border-radius:12px;margin:0 auto 12px;">
            <span class="illustration-caption">Le chat de Schr&ouml;dinger : vivant ET mort en meme temps, tant qu'on n'ouvre pas la boite !</span>
        </div>

        <div class="illustration-box">
            <p>🐱 En resume :</p>
            <p style="font-size: 1.5em; text-align: center;">
                📦 Bo&icirc;te ferm&eacute;e : 🐱 = 😺 vivant + 💀 mort<br><br>
                📭 Bo&icirc;te ouverte : 🐱 = 😺 vivant <strong>OU</strong> 💀 mort
            </p>
            <p style="text-align: center; opacity: 0.7;">
                (Aucun chat n'a &eacute;t&eacute; bless&eacute; dans cette exp&eacute;rience de pens&eacute;e&nbsp;! 😄)
            </p>
        </div>

        <h2>📐 Les maths derri&egrave;re la superposition</h2>
        <p>
            Pas de panique, on va garder &ccedil;a simple&nbsp;! Mais c'est important de comprendre
            un minimum les maths, parce que c'est ce qui rend la superposition si puissante.
        </p>

        <div class="quantum-state-box">
            <p><strong>L'&eacute;quation de la superposition :</strong></p>
            <p style="font-size: 2em; text-align: center;">|&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang;</p>
            <p style="text-align: center;">
                <strong>|&psi;&rang;</strong> (psi) = l'&eacute;tat du qubit<br>
                <strong>&alpha;</strong> (alpha) = l'amplitude de probabilit&eacute; pour |0&rang;<br>
                <strong>&beta;</strong> (b&ecirc;ta) = l'amplitude de probabilit&eacute; pour |1&rang;
            </p>
        </div>

        <p>
            Les valeurs &alpha; et &beta; sont des nombres (qui peuvent &ecirc;tre complexes,
            mais oublions &ccedil;a pour l'instant). L'important, c'est cette r&egrave;gle fondamentale&nbsp;:
        </p>

        <div class="quantum-state-box">
            <p><strong>La r&egrave;gle d'or :</strong></p>
            <p style="font-size: 2em; text-align: center;">|&alpha;|&sup2; + |&beta;|&sup2; = 1</p>
            <p style="text-align: center;">
                La somme des probabilit&eacute;s doit toujours &eacute;galer 1 (= 100%).<br>
                Logique&nbsp;: le qubit <em>doit</em> &ecirc;tre quelque part&nbsp;!
            </p>
        </div>

        <h2>🎲 Les probabilit&eacute;s de mesure</h2>
        <p>
            Quand tu mesures un qubit en superposition, le r&eacute;sultat est <strong>al&eacute;atoire</strong>,
            mais les probabilit&eacute;s sont d&eacute;termin&eacute;es par &alpha; et &beta;&nbsp;:
        </p>
        <ul>
            <li><strong>Probabilit&eacute; de mesurer 0</strong> = |&alpha;|&sup2;</li>
            <li><strong>Probabilit&eacute; de mesurer 1</strong> = |&beta;|&sup2;</li>
        </ul>

        <div class="illustration-box">
            <p>🎲 Exemples de superposition :</p>
            <p>
                <strong>Superposition &eacute;gale :</strong><br>
                &alpha; = 1/&radic;2 et &beta; = 1/&radic;2<br>
                ➡️ 50% de chance de mesurer 0, 50% de chance de mesurer 1<br><br>
                <strong>Superposition biais&eacute;e :</strong><br>
                &alpha; = &radic;(0.9) et &beta; = &radic;(0.1)<br>
                ➡️ 90% de chance de mesurer 0, 10% de chance de mesurer 1<br><br>
                <strong>Pas de superposition :</strong><br>
                &alpha; = 1 et &beta; = 0<br>
                ➡️ 100% de chance de mesurer 0 (c'est juste |0&rang;, pas de superposition)
            </p>
        </div>

        <div class="info-box info-important">
            <h4>📌 Important</h4>
            <p>
                La superposition n'est pas de l'ind&eacute;cision ou du flou. Le qubit n'est pas
                &laquo;&nbsp;on ne sait pas s'il est 0 ou 1&nbsp;&raquo;. Il est r&eacute;ellement,
                physiquement, math&eacute;matiquement dans les <strong>deux &eacute;tats &agrave; la fois</strong>.
                C'est la r&eacute;alit&eacute; de la physique quantique, m&ecirc;me si notre cerveau a du mal
                &agrave; l'accepter&nbsp;!
            </p>
        </div>

        <h2>🚀 La puissance exponentielle</h2>
        <p>
            C'est l&agrave; que &ccedil;a devient <em>vraiment</em> impressionnant.
            Regarde comment la puissance de calcul explose avec les qubits&nbsp;:
        </p>

        <div class="illustration-box">
            <p>📈 Puissance exponentielle des qubits :</p>
            <p>
                1 qubit &rarr; <strong>2</strong> &eacute;tats simultan&eacute;s (2<sup>1</sup>)<br>
                2 qubits &rarr; <strong>4</strong> &eacute;tats simultan&eacute;s (2<sup>2</sup>)<br>
                3 qubits &rarr; <strong>8</strong> &eacute;tats simultan&eacute;s (2<sup>3</sup>)<br>
                10 qubits &rarr; <strong>1 024</strong> &eacute;tats simultan&eacute;s (2<sup>10</sup>)<br>
                20 qubits &rarr; <strong>1 048 576</strong> &eacute;tats (~1 million&nbsp;!)<br>
                50 qubits &rarr; <strong>1 125 899 906 842 624</strong> &eacute;tats (~1 million de milliards&nbsp;!)<br>
                n qubits &rarr; <strong>2<sup>n</sup></strong> &eacute;tats simultan&eacute;s&nbsp;!
            </p>
        </div>

        <div class="info-box info-mind-blown">
            <h4>🤯 Mind-blown</h4>
            <p>
                Un ordinateur classique avec n bits peut repr&eacute;senter <strong>1 seul</strong>
                &eacute;tat &agrave; la fois parmi 2<sup>n</sup> possibles.
                Un ordinateur quantique avec n qubits peut &ecirc;tre dans une superposition
                de <strong>tous les 2<sup>n</sup> &eacute;tats en m&ecirc;me temps</strong>&nbsp;!
                C'est cette croissance exponentielle qui donne aux ordinateurs quantiques
                leur puissance incroyable.
            </p>
        </div>

        <div class="code-block">
            <p><strong>Pseudo-code : Visualiser la superposition</strong></p>
            <button class="code-block-copy">Copier</button>
<pre>
// Cr&eacute;er un qubit en superposition &eacute;gale
qubit q = superposition(0, 1)

// Avant la mesure :
// q = 0.707|0&rang; + 0.707|1&rang;
// (0.707 &asymp; 1/&radic;2)

// Probabilit&eacute;s :
// P(0) = 0.707&sup2; = 0.5 = 50%
// P(1) = 0.707&sup2; = 0.5 = 50%

// Mesurer le qubit
resultat = mesurer(q)
// resultat est 0 ou 1 (al&eacute;atoire, 50/50)
</pre>
        </div>

        <div class="info-box info-warning">
            <h4>⚠️ Attention &agrave; la confusion courante</h4>
            <p>
                La superposition ne veut PAS dire que le qubit change rapidement entre 0 et 1.
                Et &ccedil;a ne veut PAS dire qu'on ne sait pas dans quel &eacute;tat il est.
                Le qubit est litt&eacute;ralement dans <strong>les deux &eacute;tats &agrave; la fois</strong>,
                de la m&ecirc;me fa&ccedil;on qu'une vague peut &ecirc;tre dans plusieurs endroits en m&ecirc;me temps. 🌊
            </p>
        </div>

        <h2>🎯 R&eacute;sum&eacute; de la le&ccedil;on</h2>
        <div class="info-box info-tip">
            <h4>📝 &Agrave; retenir</h4>
            <ul>
                <li>La superposition permet &agrave; un qubit d'&ecirc;tre |0&rang; ET |1&rang; <strong>en m&ecirc;me temps</strong>.</li>
                <li>L'&eacute;tat s'&eacute;crit |&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang; avec |&alpha;|&sup2; + |&beta;|&sup2; = 1.</li>
                <li>|&alpha;|&sup2; = probabilit&eacute; de mesurer 0, |&beta;|&sup2; = probabilit&eacute; de mesurer 1.</li>
                <li>n qubits = <strong>2<sup>n</sup></strong> &eacute;tats simultan&eacute;s (puissance exponentielle&nbsp;!).</li>
                <li>La mesure force le qubit &agrave; &laquo;&nbsp;choisir&nbsp;&raquo; un &eacute;tat d&eacute;finitif.</li>
            </ul>
        </div>
    `,
    exercise: {
        description: "Si un qubit est en <strong>superposition &eacute;gale</strong> de |0&rang; et |1&rang;, quelles sont les probabilit&eacute;s de mesurer 0 et de mesurer 1&nbsp;? Explique pourquoi.",
        starterCode: "Quand un qubit est en superposition \u00e9gale :\n\n- La probabilit\u00e9 de mesurer 0 est : ...\n- La probabilit\u00e9 de mesurer 1 est : ...\n\nExplication : ...",
        hint: "Superposition \u00e9gale signifie que \u03b1 = \u03b2. Si |alpha|\u00b2 + |beta|\u00b2 = 1 et qu'ils sont \u00e9gaux, chacun vaut... la moiti\u00e9 ! Chaque probabilit\u00e9 est donc de 50%.",
        validate: function(code) {
            var lower = code.toLowerCase();
            var has50 = lower.indexOf("50") !== -1;
            var hasHalf = lower.indexOf("1/2") !== -1 || lower.indexOf("0.5") !== -1 || lower.indexOf("0,5") !== -1;
            var hasMoitie = lower.indexOf("moiti\u00e9") !== -1 || lower.indexOf("moitie") !== -1;

            if ((has50 || hasHalf || hasMoitie) && code.length > 50) {
                return { success: true, message: "Bravo\u00a0! Exactement\u00a0: en superposition \u00e9gale, il y a 50% de chance de mesurer 0 et 50% de chance de mesurer 1. Les amplitudes \u03b1 et \u03b2 sont \u00e9gales (chacune \u00e0 1/\u221a2), et (1/\u221a2)\u00b2 = 1/2 = 50%. \ud83c\udf1f" };
            } else if (has50 || hasHalf || hasMoitie) {
                return { success: false, message: "Tu as trouv\u00e9 la bonne valeur\u00a0! Mais essaie d'expliquer un peu plus en d\u00e9tail pourquoi c'est 50/50. D\u00e9veloppe ta r\u00e9ponse\u00a0!" };
            } else {
                return { success: false, message: "Hmm, pas tout \u00e0 fait. Pense \u00e0 la formule\u00a0: |\u03b1|\u00b2 + |\u03b2|\u00b2 = 1. Si la superposition est \u00e9gale, \u03b1 = \u03b2, donc chaque probabilit\u00e9 est... ?" };
            }
        }
    }
};


// ==========================================
// LESSON 4 : L'intrication quantique
// ==========================================
LESSONS_CONTENT[4] = {
    html: `
        <h2>🔗 L'intrication : le lien le plus myst&eacute;rieux de l'univers</h2>
        <p>
            Si la superposition t'a sembl&eacute; bizarre, attends de d&eacute;couvrir l'<strong>intrication quantique</strong>&nbsp;!
            Ce ph&eacute;nom&egrave;ne est tellement &eacute;trange que m&ecirc;me <strong>Albert Einstein</strong>
            lui-m&ecirc;me trouvait &ccedil;a trop bizarre. Il l'a appel&eacute;&nbsp;:
        </p>

        <div class="info-box info-important">
            <h4>💬 Citation d'Einstein</h4>
            <p style="font-size: 1.2em;">
                &laquo;&nbsp;<em>Spukhafte Fernwirkung</em>&nbsp;&raquo;<br>
                &laquo;&nbsp;Une action fant&ocirc;me &agrave; distance&nbsp;&raquo;
            </p>
            <p style="text-align: right; opacity: 0.7;">&mdash; Albert Einstein, 1935</p>
        </div>

        <p>
            Einstein pensait que c'&eacute;tait impossible, que la th&eacute;orie quantique devait avoir une erreur.
            Spoiler&nbsp;: <strong>c'est Einstein qui avait tort</strong> (pour une fois&nbsp;!)&nbsp;😅.
            L'intrication quantique a &eacute;t&eacute; prouv&eacute;e exp&eacute;rimentalement des dizaines de fois
            depuis. En 2022, le prix Nobel de physique a m&ecirc;me &eacute;t&eacute; attribu&eacute; pour des
            travaux sur l'intrication&nbsp;!
        </p>

        <h2>🤝 C'est quoi l'intrication&nbsp;?</h2>
        <p>
            L'<strong>intrication quantique</strong> (ou &laquo;&nbsp;entanglement&nbsp;&raquo; en anglais),
            c'est quand deux qubits deviennent <strong>li&eacute;s de fa&ccedil;on myst&eacute;rieuse</strong>&nbsp;:
            l'&eacute;tat de l'un est directement corr&eacute;l&eacute; &agrave; l'&eacute;tat de l'autre,
            <em>peu importe la distance qui les s&eacute;pare</em>.
        </p>
        <p>
            Quand tu mesures l'un des deux qubits intriqu&eacute;s, tu d&eacute;termines
            <strong>instantan&eacute;ment</strong> l'&eacute;tat de l'autre. Que l'autre qubit soit
            &agrave; 1 m&egrave;tre ou &agrave; 1 million de kilom&egrave;tres, le r&eacute;sultat est imm&eacute;diat.
        </p>

        <div class="analogy-box">
            <h3>🧤 Analogie : Les gants magiques</h3>
            <p>
                Imagine que tu as une paire de gants magiques&nbsp;: un gant droit et un gant gauche.
                Tu les mets dans deux bo&icirc;tes diff&eacute;rentes <strong>sans regarder</strong>.
            </p>
            <p>
                Tu envoies une bo&icirc;te &agrave; Paris 🇫🇷 et l'autre &agrave; Tokyo 🇯🇵.
            </p>
            <p>
                Quand la personne &agrave; Paris ouvre sa bo&icirc;te et trouve le <strong>gant droit</strong>,
                elle sait <em>instantan&eacute;ment</em> que la personne &agrave; Tokyo a le <strong>gant gauche</strong>.
                Aucune communication n&eacute;cessaire&nbsp;! 🧤✨
            </p>
            <p>
                Mais en quantique, c'est encore plus fou&nbsp;: avant d'ouvrir la bo&icirc;te, le gant
                n'est <strong>ni droit ni gauche</strong>&nbsp;&mdash;&nbsp;il est en <em>superposition</em>
                des deux&nbsp;! C'est l'acte d'ouvrir la bo&icirc;te qui <strong>force</strong> les deux gants
                &agrave; &laquo;&nbsp;choisir&nbsp;&raquo; leur c&ocirc;t&eacute;, et ils choisissent toujours des c&ocirc;t&eacute;s oppos&eacute;s.
            </p>
        </div>

        <div class="illustration-box">
            <img src="img/entanglement.svg" alt="Intrication quantique" style="max-width:100%;margin-bottom:12px;">
        </div>

        <div class="illustration-box">
            <p>🔗 Visualisation de l'intrication :</p>
            <p style="font-size: 1.3em; text-align: center;">
                Avant la mesure :<br>
                🔵 Qubit A &nbsp;🔗&nbsp; 🔴 Qubit B<br>
                (superposition li&eacute;e)<br><br>
                Apr&egrave;s mesure de A :<br>
                🔵 A = |0&rang; &nbsp;⚡&nbsp; 🔴 B = |1&rang; (instantan&eacute;&nbsp;!)<br>
                <span style="opacity: 0.7;">ou</span><br>
                🔵 A = |1&rang; &nbsp;⚡&nbsp; 🔴 B = |0&rang; (instantan&eacute;&nbsp;!)
            </p>
        </div>

        <h2>📐 Les &eacute;tats de Bell</h2>
        <p>
            Les paires de qubits intriqu&eacute;s les plus c&eacute;l&egrave;bres s'appellent les
            <strong>&eacute;tats de Bell</strong> (du nom du physicien John Bell qui a prouv&eacute;
            que l'intrication &eacute;tait r&eacute;elle). Voici les quatre &eacute;tats de Bell&nbsp;:
        </p>

        <div class="quantum-state-box">
            <p><strong>&Eacute;tat de Bell &Phi;+ (le plus courant) :</strong></p>
            <p style="font-size: 1.8em; text-align: center;">
                |&Phi;<sup>+</sup>&rang; = <sup>1</sup>&frasl;<sub>&radic;2</sub> (|00&rang; + |11&rang;)
            </p>
            <p style="text-align: center;">
                Les deux qubits sont toujours dans le <strong>m&ecirc;me &eacute;tat</strong>&nbsp;:<br>
                soit tous les deux |0&rang;, soit tous les deux |1&rang;.
            </p>
        </div>

        <div class="quantum-state-box">
            <p><strong>&Eacute;tat de Bell &Psi;+ :</strong></p>
            <p style="font-size: 1.8em; text-align: center;">
                |&Psi;<sup>+</sup>&rang; = <sup>1</sup>&frasl;<sub>&radic;2</sub> (|01&rang; + |10&rang;)
            </p>
            <p style="text-align: center;">
                Les deux qubits sont toujours dans des <strong>&eacute;tats oppos&eacute;s</strong>&nbsp;:<br>
                si l'un est |0&rang;, l'autre est |1&rang;, et vice versa.
            </p>
        </div>

        <p>
            Ce qui est extraordinaire, c'est que ces corr&eacute;lations existent
            <strong>ind&eacute;pendamment de la distance</strong>. Des scientifiques ont prouv&eacute;
            l'intrication sur des distances de plus de <strong>1 200 kilom&egrave;tres</strong>&nbsp;!
        </p>

        <h2>🧪 Le paradoxe EPR</h2>
        <p>
            En 1935, Einstein, Podolsky et Rosen (EPR) ont publi&eacute; un article c&eacute;l&egrave;bre
            essayant de montrer que la m&eacute;canique quantique &eacute;tait incompl&egrave;te.
            Leur raisonnement&nbsp;:
        </p>
        <div class="illustration-box">
            <p>🧠 Le raisonnement EPR (simplifi&eacute;) :</p>
            <p>
                1️⃣ Si on mesure le qubit A et qu'on conna&icirc;t <em>instantan&eacute;ment</em> l'&eacute;tat de B...<br>
                2️⃣ ...alors soit l'information voyage plus vite que la lumi&egrave;re (impossible&nbsp;!&nbsp;🚫)...<br>
                3️⃣ ...soit les &eacute;tats &eacute;taient d&eacute;j&agrave; d&eacute;termin&eacute;s depuis le d&eacute;but (&laquo;&nbsp;variables cach&eacute;es&nbsp;&raquo;).<br><br>
                Einstein pensait que c'&eacute;tait l'option 3️⃣.<br>
                La physique quantique a prouv&eacute; qu'il avait tort&nbsp;: il n'y a <strong>pas de variables cach&eacute;es</strong>.
                L'intrication est un vrai ph&eacute;nom&egrave;ne quantique&nbsp;! 🎉
            </p>
        </div>

        <div class="info-box info-warning">
            <h4>⚠️ Pas de communication plus rapide que la lumi&egrave;re&nbsp;!</h4>
            <p>
                Attention, l'intrication ne permet <strong>PAS</strong> d'envoyer des messages plus
                vite que la lumi&egrave;re&nbsp;! Quand tu mesures le qubit A, le r&eacute;sultat est
                <em>al&eacute;atoire</em> (0 ou 1 avec une certaine probabilit&eacute;). Tu ne peux
                pas <em>contr&ocirc;ler</em> le r&eacute;sultat. Donc tu ne peux pas &laquo;&nbsp;envoyer&nbsp;&raquo;
                d'information. La personne &agrave; l'autre bout doit quand m&ecirc;me t'appeler
                (par t&eacute;l&eacute;phone, email, etc.) pour comparer les r&eacute;sultats. 📞
            </p>
        </div>

        <h2>💡 &Agrave; quoi &ccedil;a sert en pratique&nbsp;?</h2>
        <p>L'intrication quantique a des applications concr&egrave;tes incroyables&nbsp;:</p>
        <ul>
            <li>🔐 <strong>Cryptographie quantique</strong> &mdash; Cr&eacute;er des cl&eacute;s de chiffrement absolument inviolables.</li>
            <li>📡 <strong>T&eacute;l&eacute;portation quantique</strong> &mdash; Transf&eacute;rer l'&eacute;tat d'un qubit &agrave; un autre (pas de la mati&egrave;re, juste de l'information&nbsp;!).</li>
            <li>💻 <strong>Calcul quantique</strong> &mdash; Les qubits intriqu&eacute;s sont essentiels au fonctionnement des algorithmes quantiques.</li>
            <li>🌐 <strong>Internet quantique</strong> &mdash; Un futur r&eacute;seau ultra-s&eacute;curis&eacute; bas&eacute; sur l'intrication.</li>
        </ul>

        <div class="info-box info-mind-blown">
            <h4>🤯 Le savais-tu ?</h4>
            <p>
                En 2017, des chercheurs chinois ont r&eacute;ussi &agrave; &laquo;&nbsp;t&eacute;l&eacute;porter&nbsp;&raquo;
                l'&eacute;tat quantique d'un photon depuis la Terre jusqu'&agrave; un satellite en orbite
                &agrave; <strong>1 400 km d'altitude</strong>&nbsp;! L'intrication fonctionnait parfaitement
                malgr&eacute; cette distance. 🛰️
            </p>
        </div>

        <div class="code-block">
            <p><strong>Pseudo-code : Cr&eacute;er une paire intriqu&eacute;e</strong></p>
            <button class="code-block-copy">Copier</button>
<pre>
// Cr&eacute;er deux qubits
qubit A = |0&rang;
qubit B = |0&rang;

// Intriquer les deux qubits (porte CNOT + Hadamard)
paire = intriquer(A, B)
// paire = 1/&radic;2 (|00&rang; + |11&rang;)  [&eacute;tat de Bell]

// Mesurer le qubit A
resultat_A = mesurer(A)

// Le qubit B prend instantan&eacute;ment la m&ecirc;me valeur !
// Si resultat_A == 0 alors B == 0
// Si resultat_A == 1 alors B == 1
</pre>
        </div>

        <h2>🎯 R&eacute;sum&eacute; de la le&ccedil;on</h2>
        <div class="info-box info-tip">
            <h4>📝 &Agrave; retenir</h4>
            <ul>
                <li>L'<strong>intrication</strong> lie deux qubits de fa&ccedil;on que mesurer l'un d&eacute;termine instantan&eacute;ment l'&eacute;tat de l'autre.</li>
                <li>Einstein appelait cela &laquo;&nbsp;une action fant&ocirc;me &agrave; distance&nbsp;&raquo;.</li>
                <li>Les <strong>&eacute;tats de Bell</strong> sont les paires intriqu&eacute;es les plus c&eacute;l&egrave;bres.</li>
                <li>L'intrication <strong>ne permet PAS</strong> de communiquer plus vite que la lumi&egrave;re.</li>
                <li>Applications&nbsp;: cryptographie quantique, t&eacute;l&eacute;portation quantique, calcul quantique.</li>
            </ul>
        </div>
    `,
    exercise: {
        description: "Qu'arrive-t-il quand on <strong>mesure un qubit intriqu&eacute;</strong> avec un autre qubit&nbsp;? D&eacute;cris ce qui se passe pour les deux qubits.",
        starterCode: "Quand on mesure un qubit intriqu\u00e9 :\n\n1. Le qubit mesur\u00e9 ...\n\n2. L'autre qubit ...\n\n3. Ce qui est extraordinaire, c'est que ...",
        hint: "Pense aux gants magiques : quand tu ouvres une bo\u00eete et trouves le gant droit, tu sais instantan\u00e9ment que l'autre bo\u00eete contient le gant gauche. Les qubits intriqu\u00e9s sont corr\u00e9l\u00e9s !",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasAutre = lower.indexOf("autre") !== -1 || lower.indexOf("second") !== -1 || lower.indexOf("partenaire") !== -1;
            var hasInstant = lower.indexOf("instantan") !== -1;
            var hasDetermine = lower.indexOf("determin") !== -1 || lower.indexOf("d\u00e9termin") !== -1;
            var hasCorrected = lower.indexOf("corr\u00e9l") !== -1 || lower.indexOf("correl") !== -1;
            var hasOppose = lower.indexOf("oppos") !== -1 || lower.indexOf("m\u00eame") !== -1 || lower.indexOf("identique") !== -1 || lower.indexOf("contraire") !== -1;

            var hasEffect = hasInstant || hasDetermine || hasCorrected || hasOppose;

            if (hasAutre && hasEffect && code.length > 80) {
                return { success: true, message: "Excellent\u00a0! Tu as parfaitement compris l'intrication quantique\u00a0: mesurer un qubit d\u00e9termine instantan\u00e9ment l'\u00e9tat de l'autre, quelle que soit la distance. C'est la magie de la physique quantique\u00a0! \ud83c\udf1f" };
            } else if (hasAutre) {
                return { success: false, message: "Tu mentionnes bien l'autre qubit, c'est un bon d\u00e9but\u00a0! Mais pr\u00e9cise ce qui se passe\u00a0: est-ce que c'est instantan\u00e9\u00a0? Les \u00e9tats sont-ils corr\u00e9l\u00e9s ou d\u00e9termin\u00e9s l'un par l'autre\u00a0?" };
            } else {
                return { success: false, message: "N'oublie pas de parler de l'autre qubit\u00a0! L'intrication, c'est justement la relation entre les deux. Que se passe-t-il pour le second qubit quand on mesure le premier\u00a0?" };
            }
        }
    }
};


// ==========================================
// LESSON 5 : La mesure quantique
// ==========================================
LESSONS_CONTENT[5] = {
    html: `
        <h2>👁️ La mesure : quand le quantique rencontre le r&eacute;el</h2>
        <p>
            On a parl&eacute; de superposition, d'intrication... mais il y a un concept tout aussi
            fondamental qui relie le monde quantique &agrave; notre monde de tous les jours&nbsp;:
            la <strong>mesure quantique</strong>. Et tu vas voir, c'est un sacr&eacute; paradoxe&nbsp;! 🤔
        </p>
        <p>
            La mesure quantique, c'est le moment o&ugrave; on <strong>observe</strong> un qubit
            pour conna&icirc;tre son &eacute;tat. Mais contrairement au monde classique o&ugrave; observer
            quelque chose ne le change pas (tu peux regarder une pomme sans la modifier&nbsp;!),
            dans le monde quantique, <strong>observer change tout</strong>.
        </p>

        <div class="info-box info-mind-blown">
            <h4>🤯 Le principe cl&eacute;</h4>
            <p>
                <strong>La mesure d&eacute;truit la superposition.</strong><br>
                Avant la mesure&nbsp;: le qubit est en superposition (|0&rang; ET |1&rang;).<br>
                Apr&egrave;s la mesure&nbsp;: le qubit est d&eacute;finitivement |0&rang; OU |1&rang;.<br>
                La superposition est <strong>perdue &agrave; jamais</strong>. On ne peut pas revenir en arri&egrave;re.
            </p>
        </div>

        <h2>📦 L'effondrement de la fonction d'onde</h2>
        <p>
            En termes scientifiques, on dit que la mesure provoque l'<strong>effondrement de la
            fonction d'onde</strong> (ou &laquo;&nbsp;collapse&nbsp;&raquo; en anglais). C'est un des ph&eacute;nom&egrave;nes
            les plus d&eacute;battus en physique quantique.
        </p>

        <div class="analogy-box">
            <h3>🐱 Analogie : Retour au chat de Schr&ouml;dinger</h3>
            <p>
                Souviens-toi du chat de Schr&ouml;dinger de la le&ccedil;on 3. Tant que la bo&icirc;te est
                ferm&eacute;e, le chat est en superposition&nbsp;: vivant ET mort. Mais le moment o&ugrave; tu
                <strong>ouvres la bo&icirc;te</strong> (= tu mesures), le chat est FORC&Eacute; d'&ecirc;tre
                dans un seul &eacute;tat&nbsp;: vivant OU mort.
            </p>
            <p>
                Tu ne peux pas &laquo;&nbsp;refermer la bo&icirc;te&nbsp;&raquo; et remettre le chat en superposition.
                C'est termin&eacute;. La mesure est <strong>irr&eacute;versible</strong>. 📦➡️🐱
            </p>
        </div>

        <div class="illustration-box">
            <p>📊 Avant vs Apr&egrave;s la mesure :</p>
            <p style="font-size: 1.3em; text-align: center;">
                <strong>AVANT mesure :</strong><br>
                🌊 |&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang;<br>
                (superposition, plein de possibilit&eacute;s&nbsp;!)<br><br>
                ⬇️ 🔍 MESURE ⬇️<br><br>
                <strong>APR&Egrave;S mesure :</strong><br>
                📌 |0&rang; avec probabilit&eacute; |&alpha;|&sup2;<br>
                <span style="opacity: 0.6;">ou</span><br>
                📌 |1&rang; avec probabilit&eacute; |&beta;|&sup2;<br>
                (un seul &eacute;tat, d&eacute;finitif)
            </p>
        </div>

        <h2>🔬 L'effet observateur</h2>
        <p>
            Un des aspects les plus fascinants (et perturbants&nbsp;!) de la m&eacute;canique quantique
            est l'<strong>effet observateur</strong>&nbsp;: tu ne peux pas observer un syst&egrave;me
            quantique sans le modifier.
        </p>
        <p>
            Dans le monde classique, si tu veux savoir si une lampe est allum&eacute;e, tu la regardes.
            La lampe ne change pas parce que tu la regardes. Facile.
        </p>
        <p>
            Dans le monde quantique, pour &laquo;&nbsp;regarder&nbsp;&raquo; un qubit, il faut interagir
            avec lui (par exemple, lui envoyer un photon). Et cette interaction
            <strong>modifie in&eacute;vitablement</strong> l'&eacute;tat du qubit. C'est comme si regarder
            la lampe la faisait changer de couleur&nbsp;! 💡
        </p>

        <div class="analogy-box">
            <h3>🔦 Analogie : La photo dans le noir</h3>
            <p>
                Imagine que tu veux photographier un animal dans une pi&egrave;ce totalement noire.
                Le seul moyen est d'utiliser le flash de ton appareil photo. 📸
            </p>
            <p>
                Le probl&egrave;me&nbsp;: le flash <strong>effraie l'animal</strong>, qui bouge.
                Tu obtiens bien une photo, mais l'animal n'est plus dans la position o&ugrave; il &eacute;tait
                <em>avant</em> que tu prennes la photo.
            </p>
            <p>
                C'est pareil avec les qubits&nbsp;: l'acte de mesurer (= prendre la photo)
                <strong>modifie</strong> l'&eacute;tat du qubit (= fait bouger l'animal).
                Tu obtiens un r&eacute;sultat, mais la superposition originale est <strong>d&eacute;truite</strong>.
            </p>
        </div>

        <h2>🔄 L'irr&eacute;versibilit&eacute; de la mesure</h2>
        <p>
            C'est un point crucial&nbsp;: la mesure quantique est <strong>irr&eacute;versible</strong>.
            Une fois que tu as mesur&eacute; un qubit&nbsp;:
        </p>
        <ul>
            <li>❌ La superposition est <strong>d&eacute;truite</strong></li>
            <li>❌ Tu ne peux <strong>pas</strong> retrouver les valeurs de &alpha; et &beta;</li>
            <li>❌ Tu ne peux <strong>pas</strong> remettre le qubit dans son &eacute;tat de superposition pr&eacute;c&eacute;dent</li>
            <li>✅ Tu obtiens un r&eacute;sultat d&eacute;finitif (0 ou 1), mais c'est tout</li>
        </ul>

        <div class="info-box info-warning">
            <h4>⚠️ Pourquoi c'est un probl&egrave;me&nbsp;?</h4>
            <p>
                L'irr&eacute;versibilit&eacute; de la mesure est un <strong>d&eacute;fi majeur</strong> en informatique
                quantique. Il faut concevoir des algorithmes tr&egrave;s malins qui extraient l'information
                utile en un minimum de mesures, parce que chaque mesure d&eacute;truit de l'information
                quantique pr&eacute;cieuse&nbsp;!
            </p>
        </div>

        <div class="quantum-state-box">
            <p><strong>Le processus de mesure :</strong></p>
            <p style="font-size: 1.5em; text-align: center;">
                |&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;⬇️ mesure<br>
                |0&rang; (avec probabilit&eacute; |&alpha;|&sup2;)<br>
                <em>La superposition a disparu &agrave; jamais.</em>
            </p>
        </div>

        <h2>📏 Le principe d'incertitude de Heisenberg</h2>
        <p>
            Le physicien <strong>Werner Heisenberg</strong> a formul&eacute; en 1927 un principe
            fondamental qui est li&eacute; &agrave; la mesure quantique&nbsp;:
        </p>

        <div class="info-box info-important">
            <h4>📏 Le principe d'incertitude</h4>
            <p>
                Il est <strong>impossible</strong> de conna&icirc;tre parfaitement et simultan&eacute;ment
                certaines paires de propri&eacute;t&eacute;s d'une particule (par exemple, sa <strong>position</strong>
                et sa <strong>vitesse</strong>).
            </p>
            <p>
                Plus tu connais pr&eacute;cis&eacute;ment l'une, moins tu connais pr&eacute;cis&eacute;ment l'autre.
                Ce n'est pas une limitation de nos instruments &mdash; c'est une <strong>loi fondamentale
                de la nature</strong>&nbsp;!
            </p>
        </div>

        <div class="analogy-box">
            <h3>📸 Analogie : La photo de sport</h3>
            <p>
                Imagine que tu prends en photo un footballeur en pleine course&nbsp;:
            </p>
            <p>
                🏃 Avec un <strong>temps d'exposition court</strong> (photo nette)&nbsp;: tu vois exactement
                <em>o&ugrave;</em> il est, mais tu ne peux pas dire &agrave; quelle <em>vitesse</em> il court.
            </p>
            <p>
                🏃💨 Avec un <strong>temps d'exposition long</strong> (photo floue)&nbsp;: le flou te montre
                sa <em>vitesse</em> et sa direction, mais tu ne sais plus exactement <em>o&ugrave;</em> il est.
            </p>
            <p>
                Tu ne peux pas avoir les deux informations parfaitement en m&ecirc;me temps&nbsp;!
                C'est &ccedil;a, le principe d'incertitude. 🎯
            </p>
        </div>

        <h2>🔐 Application : la cryptographie quantique</h2>
        <p>
            L'irr&eacute;versibilit&eacute; de la mesure, qui semble &ecirc;tre un probl&egrave;me, est en fait
            un <strong>superpouvoir</strong> pour la cryptographie&nbsp;! 🦸
        </p>
        <p>
            Imagine qu'Alice envoie un message cod&eacute; quantique &agrave; Bob. Si un espion (Eve)
            essaie d'intercepter le message, elle devra <strong>mesurer</strong> les qubits.
            Mais en les mesurant, elle <strong>d&eacute;truit leur superposition</strong>, ce qui
            modifie le message. Alice et Bob peuvent d&eacute;tecter cette modification et savoir
            qu'on les espionnait&nbsp;! 🕵️
        </p>

        <div class="illustration-box">
            <p>🔐 Cryptographie quantique simplifi&eacute;e :</p>
            <p style="font-size: 1.2em; text-align: center;">
                👩 Alice &rarr; 📡 envoie des qubits &rarr; 👨 Bob<br>
                ✅ Pas d'espion &rarr; Qubits intacts &rarr; Cl&eacute; secr&egrave;te cr&eacute;&eacute;e&nbsp;!<br><br>
                👩 Alice &rarr; 📡 envoie des qubits &rarr; 🕵️ Eve intercepte &rarr; 👨 Bob<br>
                ❌ Eve mesure &rarr; Superposition d&eacute;truite &rarr; Alice &amp; Bob d&eacute;tectent l'espion&nbsp;!
            </p>
        </div>

        <div class="code-block">
            <p><strong>Pseudo-code : Mesure d'un qubit</strong></p>
            <button class="code-block-copy">Copier</button>
<pre>
// Cr&eacute;er un qubit en superposition
qubit q = superposition(0.6, 0.8)
// q = 0.6|0&rang; + 0.8|1&rang;

// Probabilit&eacute;s avant mesure :
// P(0) = 0.6&sup2; = 0.36 = 36%
// P(1) = 0.8&sup2; = 0.64 = 64%

// Mesurer le qubit
resultat = mesurer(q)

// Apr&egrave;s la mesure :
// - resultat est 0 ou 1 (al&eacute;atoire selon les probas)
// - la superposition est D&Eacute;TRUITE
// - q est maintenant |0&rang; ou |1&rang; d&eacute;finitivement
// - IMPOSSIBLE de retrouver les amplitudes 0.6 et 0.8

// Si on re-mesure :
resultat2 = mesurer(q)
// resultat2 == resultat (toujours le m&ecirc;me !)
// La superposition ne revient pas.
</pre>
        </div>

        <div class="info-box info-mind-blown">
            <h4>🤯 Le myst&egrave;re ultime</h4>
            <p>
                Personne ne sait <em>vraiment</em> <strong>pourquoi</strong> la mesure cause l'effondrement
                de la fonction d'onde. C'est l'un des plus grands myst&egrave;res non r&eacute;solus de la physique&nbsp;!
                Il existe plusieurs interpr&eacute;tations (Copenhague, multivers, etc.), mais aucune
                n'a &eacute;t&eacute; prouv&eacute;e. Peut-&ecirc;tre que TOI, un jour, tu trouveras la r&eacute;ponse&nbsp;? 🌟
            </p>
        </div>

        <h2>🎯 R&eacute;sum&eacute; de la le&ccedil;on</h2>
        <div class="info-box info-tip">
            <h4>📝 &Agrave; retenir</h4>
            <ul>
                <li>La mesure quantique <strong>d&eacute;truit la superposition</strong> (effondrement de la fonction d'onde).</li>
                <li>Avant mesure&nbsp;: superposition. Apr&egrave;s mesure&nbsp;: d&eacute;finitivement 0 ou 1.</li>
                <li>L'<strong>effet observateur</strong>&nbsp;: observer = modifier l'&eacute;tat.</li>
                <li>La mesure est <strong>irr&eacute;versible</strong>&nbsp;: on ne peut pas retrouver la superposition.</li>
                <li>Le <strong>principe d'incertitude</strong> de Heisenberg&nbsp;: on ne peut pas tout conna&icirc;tre en m&ecirc;me temps.</li>
                <li>Cette propri&eacute;t&eacute; est utile en <strong>cryptographie quantique</strong>&nbsp;!</li>
            </ul>
        </div>
    `,
    exercise: {
        description: "Pourquoi dit-on que la mesure quantique est <strong>irr&eacute;versible</strong>&nbsp;? Explique ce qui se passe avant et apr&egrave;s la mesure d'un qubit en superposition.",
        starterCode: "La mesure quantique est irr\u00e9versible parce que :\n\nAvant la mesure, le qubit ...\n\nApr\u00e8s la mesure, le qubit ...\n\nOn ne peut pas revenir en arri\u00e8re car ...",
        hint: "Avant la mesure, le qubit est en superposition (les deux \u00e9tats \u00e0 la fois). La mesure provoque l'effondrement : la superposition est d\u00e9truite et perdue \u00e0 jamais. Le qubit est fig\u00e9 dans un seul \u00e9tat.",
        validate: function(code) {
            var lower = code.toLowerCase();
            var hasSuperposition = lower.indexOf("superposition") !== -1;
            var hasDetruit = lower.indexOf("d\u00e9truit") !== -1 || lower.indexOf("detruit") !== -1;
            var hasPerdu = lower.indexOf("perdu") !== -1 || lower.indexOf("perd") !== -1;
            var hasEffondre = lower.indexOf("effondre") !== -1 || lower.indexOf("effondrement") !== -1;
            var hasCollapse = lower.indexOf("collapse") !== -1;
            var hasDisparait = lower.indexOf("dispara\u00eet") !== -1 || lower.indexOf("disparait") !== -1 || lower.indexOf("disparu") !== -1;
            var hasIrreversible = lower.indexOf("irr\u00e9versible") !== -1 || lower.indexOf("irreversible") !== -1;

            var hasConsequence = hasDetruit || hasPerdu || hasEffondre || hasCollapse || hasDisparait || hasIrreversible;

            if (hasSuperposition && hasConsequence && code.length > 80) {
                return { success: true, message: "Bravo\u00a0! Tu as parfaitement compris\u00a0: la mesure est irr\u00e9versible car elle d\u00e9truit la superposition. Le qubit passe de \u00ab\u00a00 ET 1\u00a0\u00bb \u00e0 \u00ab\u00a00 OU 1\u00a0\u00bb d\u00e9finitivement, et on ne peut jamais retrouver l'\u00e9tat de superposition original. \ud83c\udf1f" };
            } else if (hasSuperposition) {
                return { success: false, message: "Tu mentionnes la superposition, c'est bien\u00a0! Mais explique ce qui lui arrive lors de la mesure. Est-elle d\u00e9truite\u00a0? Perdue\u00a0? Effondr\u00e9e\u00a0?" };
            } else if (hasConsequence) {
                return { success: false, message: "Tu es sur la bonne voie\u00a0! Mais n'oublie pas de mentionner la superposition. C'est la superposition qui est d\u00e9truite par la mesure." };
            } else {
                return { success: false, message: "Pense \u00e0 ce qui se passe avec la superposition lors de la mesure. Le mot-cl\u00e9 \u00ab\u00a0superposition\u00a0\u00bb et ce qui lui arrive (d\u00e9truite, perdue, effondr\u00e9e...) sont importants dans ta r\u00e9ponse." };
            }
        }
    }
};
