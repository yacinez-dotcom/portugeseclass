/* ═══════════════════════════════════════════════
   BRIQUE DONNÉES — B2 · Avançado (Indépendant)
   RÈGLE : toutes les strings en backticks `...`
   Phonétique : API, prononciation standard de Lisbonne.
   Chunk : w = texte affiché (ponctuation comprise), p = API, t = traduction
           x:1 = expression figée (un seul bloc) · ff:1 = faux ami
═══════════════════════════════════════════════ */
'use strict';

var B2_TEXTS = (function () {

  /* ─── T1 — Uma casa em Lisboa ─────────────────── */
  var T1 = {
    id: `b2-1`, level: `B2`,
    title: `Uma casa em Lisboa`,
    titleFr: `Une maison à Lisbonne`,
    theme: `Logement · société`,
    sentences: [
      [
        {w:`Quando`, p:`ˈkwɐ̃du`, t:`quand`},
        {w:`a Inês`, p:`ɐ iˈneʃ`, t:`Inês (article devant le prénom, usuel au Portugal)`},
        {w:`chegou`, p:`ʃɨˈɡo`, t:`arriva, est arrivée (chegar)`},
        {w:`a Lisboa`, p:`ɐ liʒˈboɐ`, t:`à Lisbonne`},
        {w:`para estudar`, p:`ˈpɐɾɐ ɨʃtuˈdaɾ`, t:`pour étudier`},
        {w:`Arquitetura,`, p:`ɐɾkitɛˈtuɾɐ`, t:`l'architecture`},
        {w:`não fazia ideia`, p:`ˈnɐ̃w fɐˈziɐ iˈdɐjɐ`, t:`n'avait aucune idée (não fazer ideia)`, x:1},
        {w:`de como`, p:`dɨ ˈkomu`, t:`de combien, à quel point`},
        {w:`seria difícil`, p:`sɨˈɾiɐ diˈfisiɫ`, t:`ce serait difficile`},
        {w:`encontrar casa.`, p:`ẽkõˈtɾaɾ ˈkazɐ`, t:`trouver un logement`}
      ],
      [
        {w:`De repente,`, p:`dɨ ʁɨˈpẽtɨ`, t:`tout à coup`, x:1},
        {w:`deu conta de que`, p:`ˈdew ˈkõtɐ dɨ kɨ`, t:`elle se rendit compte que (dar conta de)`, x:1},
        {w:`as rendas`, p:`ɐʒ ˈʁẽdɐʃ`, t:`les loyers`, ff:1},
        {w:`tinham subido`, p:`ˈtiɲɐ̃w suˈbidu`, t:`avaient augmenté (subir = monter)`, ff:1},
        {w:`tanto`, p:`ˈtɐ̃tu`, t:`tellement`},
        {w:`que`, p:`kɨ`, t:`que`},
        {w:`um quarto`, p:`ũ ˈkwaɾtu`, t:`une chambre`},
        {w:`custava quase`, p:`kuʃˈtavɐ ˈkwazɨ`, t:`coûtait presque`},
        {w:`metade do salário mínimo.`, p:`mɨˈtadɨ du sɐˈlaɾju ˈminimu`, t:`la moitié du salaire minimum`}
      ],
      [
        {w:`Os senhorios`, p:`uʃ sɨɲuˈɾiuʃ`, t:`les propriétaires bailleurs`, ff:1},
        {w:`preferiam`, p:`pɾɨfɨˈɾiɐ̃w`, t:`préféraient`},
        {w:`arrendar`, p:`ɐʁẽˈdaɾ`, t:`louer, mettre en location`},
        {w:`os apartamentos`, p:`uz ɐpɐɾtɐˈmẽtuʃ`, t:`les appartements`},
        {w:`a turistas,`, p:`ɐ tuˈɾiʃtɐʃ`, t:`à des touristes`},
        {w:`através do`, p:`ɐtɾɐˈvɛʒ du`, t:`par le biais de, via`, x:1},
        {w:`alojamento local,`, p:`ɐluʒɐˈmẽtu luˈkaɫ`, t:`la location touristique meublée (type Airbnb)`},
        {w:`por ser`, p:`puɾ ˈseɾ`, t:`parce que c'est (litt. « pour être »)`},
        {w:`mais rentável.`, p:`ˈmajʃ ʁẽˈtavɛɫ`, t:`plus rentable`}
      ],
      [
        {w:`Para pagar`, p:`ˈpɐɾɐ pɐˈɡaɾ`, t:`pour payer`},
        {w:`as propinas`, p:`ɐʃ pɾuˈpinɐʃ`, t:`les frais de scolarité`, ff:1},
        {w:`e a renda,`, p:`i ɐ ˈʁẽdɐ`, t:`et le loyer`},
        {w:`a Inês`, p:`ɐ iˈneʃ`, t:`Inês`},
        {w:`teve de`, p:`ˈtevɨ dɨ`, t:`a dû (ter de = devoir)`, x:1},
        {w:`arranjar`, p:`ɐʁɐ̃ˈʒaɾ`, t:`trouver, se dégoter`, ff:1},
        {w:`um part-time`, p:`ũ paɾtˈtajm`, t:`un petit boulot à temps partiel`},
        {w:`num café`, p:`nũ kɐˈfɛ`, t:`dans un café (em + um)`},
        {w:`da Baixa.`, p:`dɐ ˈbajʃɐ`, t:`de la Baixa (centre historique bas de Lisbonne)`}
      ],
      [
        {w:`Ao fim de`, p:`aw ˈfĩ dɨ`, t:`au bout de`, x:1},
        {w:`umas semanas,`, p:`ˈumɐʃ sɨˈmɐnɐʃ`, t:`quelques semaines`},
        {w:`já servia`, p:`ˈʒa sɨɾˈviɐ`, t:`elle servait déjà`},
        {w:`bicas e galões`, p:`ˈbikɐz i ɡɐˈlõjʃ`, t:`des expressos et des grands crèmes en verre`},
        {w:`sem pensar,`, p:`sɐ̃j pẽˈsaɾ`, t:`sans réfléchir`},
        {w:`e os clientes habituais`, p:`i uʃ kliˈẽtɨz ɐbituˈajʃ`, t:`et les habitués`},
        {w:`tratavam-na`, p:`tɾɐˈtavɐ̃wnɐ`, t:`l'appelaient, s'adressaient à elle`},
        {w:`pelo nome.`, p:`pɨlu ˈnomɨ`, t:`par son prénom (por + o)`}
      ],
      [
        {w:`Um dia,`, p:`ũ ˈdiɐ`, t:`un jour`},
        {w:`uma senhora idosa`, p:`ˈumɐ sɨˈɲɔɾɐ iˈdɔzɐ`, t:`une dame âgée`},
        {w:`ouviu-a`, p:`oˈviwɐ`, t:`l'entendit`},
        {w:`queixar-se`, p:`kɐjˈʃaɾsɨ`, t:`se plaindre`},
        {w:`ao telefone`, p:`aw tɨlɨˈfɔnɨ`, t:`au téléphone`},
        {w:`e ofereceu-lhe`, p:`i ɔfɨɾɨˈsewʎɨ`, t:`et lui offrit, lui proposa`},
        {w:`um quarto`, p:`ũ ˈkwaɾtu`, t:`une chambre`},
        {w:`em sua casa,`, p:`ɐ̃j ˈsuɐ ˈkazɐ`, t:`chez elle`},
        {w:`em Campo de Ourique.`, p:`ɐ̃j ˈkɐ̃pu dɨ oˈɾikɨ`, t:`à Campo de Ourique (quartier de Lisbonne)`}
      ],
      [
        {w:`Em troca de`, p:`ɐ̃j ˈtɾɔkɐ dɨ`, t:`en échange de`, x:1},
        {w:`uma renda simbólica,`, p:`ˈumɐ ˈʁẽdɐ sĩˈbɔlikɐ`, t:`un loyer symbolique`},
        {w:`bastava`, p:`bɐʃˈtavɐ`, t:`il suffisait`},
        {w:`fazerem companhia`, p:`fɐˈzeɾɐ̃j kõpɐˈɲiɐ`, t:`qu'elles se tiennent compagnie (infinitif personnel)`},
        {w:`uma à outra`, p:`ˈumɐ a ˈotɾɐ`, t:`l'une à l'autre`, x:1},
        {w:`e irem juntas`, p:`i ˈiɾɐ̃j ˈʒũtɐʃ`, t:`et qu'elles aillent ensemble (infinitif personnel)`},
        {w:`ao mercado`, p:`aw mɨɾˈkadu`, t:`au marché`},
        {w:`aos sábados.`, p:`awʃ ˈsabɐduʃ`, t:`le samedi, tous les samedis`}
      ],
      [
        {w:`«É preciso`, p:`ˈɛ pɾɨˈsizu`, t:`il faut`, x:1},
        {w:`os jovens`, p:`uʒ ˈʒɔvɐ̃jʃ`, t:`que les jeunes`},
        {w:`terem`, p:`ˈteɾɐ̃j`, t:`aient (infinitif personnel de ter)`},
        {w:`onde viver,`, p:`ˈõdɨ viˈveɾ`, t:`où vivre`},
        {w:`senão`, p:`sɨˈnɐ̃w`, t:`sinon`},
        {w:`a cidade`, p:`ɐ siˈdadɨ`, t:`la ville`},
        {w:`fica vazia»,`, p:`ˈfikɐ vɐˈziɐ`, t:`se vide, devient vide (ficar + adjectif)`},
        {w:`dizia`, p:`diˈziɐ`, t:`disait`},
        {w:`a Dona Rosário,`, p:`ɐ ˈdonɐ ʁuˈzaɾju`, t:`Dona Rosário (titre de respect + prénom)`},
        {w:`que vivia sozinha`, p:`kɨ viˈviɐ sɔˈziɲɐ`, t:`qui vivait seule`},
        {w:`o marido`, p:`u mɐˈɾidu`, t:`son mari`},
        {w:`morrera.`, p:`muˈʁeɾɐ`, t:`était mort (mais-que-perfeito simples)`}
      ],
      [
        {w:`A Inês,`, p:`ɐ iˈneʃ`, t:`Inês`},
        {w:`que no início`, p:`kɨ nu iˈnisju`, t:`qui au début`},
        {w:`achara`, p:`ɐˈʃaɾɐ`, t:`avait trouvé (mais-que-perfeito simples)`},
        {w:`a ideia`, p:`ɐ iˈdɐjɐ`, t:`l'idée`},
        {w:`um bocado`, p:`ũ buˈkadu`, t:`un peu (litt. « un morceau »)`, x:1},
        {w:`esquisita,`, p:`ɨʃkiˈzitɐ`, t:`bizarre`, ff:1},
        {w:`acabou por`, p:`ɐkɐˈbo puɾ`, t:`a fini par (acabar por)`, x:1},
        {w:`ganhar`, p:`ɡɐˈɲaɾ`, t:`gagner`},
        {w:`uma avó lisboeta.`, p:`ˈumɐ ɐˈvɔ liʒbuˈetɐ`, t:`une grand-mère lisboète`}
      ],
      [
        {w:`Hoje,`, p:`ˈoʒɨ`, t:`aujourd'hui`},
        {w:`quando`, p:`ˈkwɐ̃du`, t:`quand`},
        {w:`lhe perguntam`, p:`ʎɨ pɨɾˈɡũtɐ̃w`, t:`on lui demande (perguntar = poser une question)`},
        {w:`se`, p:`sɨ`, t:`si`},
        {w:`vale a pena`, p:`ˈvalɨ ɐ ˈpenɐ`, t:`ça vaut la peine (valer a pena)`, x:1},
        {w:`viver em Lisboa,`, p:`viˈveɾ ɐ̃j liʒˈboɐ`, t:`de vivre à Lisbonne`},
        {w:`responde:`, p:`ʁɨʃˈpõdɨ`, t:`elle répond`},
        {w:`«Pois…`, p:`ˈpojʃ`, t:`bon… eh oui… (marqueur d'hésitation ou d'accord)`, x:1},
        {w:`vale,`, p:`ˈvalɨ`, t:`oui, ça vaut le coup`},
        {w:`se tiveres`, p:`sɨ tiˈveɾɨʃ`, t:`si tu as (futur du subjonctif de ter)`},
        {w:`sorte.»`, p:`ˈsɔɾtɨ`, t:`de la chance`, ff:1}
      ]
    ],

    vocabulary: [
      {w:`fazer ideia`, p:`fɐˈzeɾ iˈdɐjɐ`, fr:`avoir idée de, imaginer ; não fazer ideia = n'en avoir aucune idée`, b:`fazer (irrégulier) + ideia`, gr:`expression`},
      {w:`dar conta de`, p:`ˈdaɾ ˈkõtɐ dɨ`, fr:`se rendre compte de`, b:`dar · verbe en -ar irrégulier (dou, deu)`, gr:`expression`},
      {w:`arrendar`, p:`ɐʁẽˈdaɾ`, fr:`louer (un logement, à long terme)`, b:`arrendar · verbe en -ar`, gr:`verbe`},
      {w:`através de`, p:`ɐtɾɐˈvɛʒ dɨ`, fr:`par le biais de, à travers`, b:`através de`, gr:`locution prépositive`},
      {w:`rentável`, p:`ʁẽˈtavɛɫ`, fr:`rentable`, b:`rentável (pl. rentáveis)`, gr:`adjectif invariable en genre`},
      {w:`arranjar`, p:`ɐʁɐ̃ˈʒaɾ`, fr:`trouver, se procurer (un emploi, une maison) ; réparer`, b:`arranjar · verbe en -ar`, gr:`verbe`, ff:`Rarement « arranger ». Arranjar emprego = trouver du travail.`},
      {w:`part-time`, p:`paɾtˈtajm`, fr:`emploi à temps partiel, petit boulot`, b:`part-time`, gr:`nom masculin (anglicisme)`},
      {w:`ao fim de`, p:`aw ˈfĩ dɨ`, fr:`au bout de`, b:`fim`, gr:`locution prépositive`},
      {w:`habitual`, p:`ɐbituˈaɫ`, fr:`habituel ; cliente habitual = habitué`, b:`habitual (pl. habituais)`, gr:`adjectif invariable en genre`},
      {w:`tratar alguém pelo nome`, p:`tɾɐˈtaɾ aɫˈɡɐ̃j pɨlu ˈnomɨ`, fr:`appeler quelqu'un par son prénom`, b:`tratar · verbe en -ar`, gr:`expression`},
      {w:`queixar-se`, p:`kɐjˈʃaɾsɨ`, fr:`se plaindre`, b:`queixar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`em troca de`, p:`ɐ̃j ˈtɾɔkɐ dɨ`, fr:`en échange de`, b:`troca`, gr:`locution prépositive`},
      {w:`bastar`, p:`bɐʃˈtaɾ`, fr:`suffire`, b:`bastar · verbe en -ar`, gr:`verbe`},
      {w:`fazer companhia`, p:`fɐˈzeɾ kõpɐˈɲiɐ`, fr:`tenir compagnie`, b:`fazer (irrégulier) + companhia`, gr:`expression`},
      {w:`é preciso`, p:`ˈɛ pɾɨˈsizu`, fr:`il faut`, b:`preciso`, gr:`expression impersonnelle`},
      {w:`jovem`, p:`ˈʒɔvɐ̃j`, fr:`jeune ; un jeune`, b:`jovem (pl. jovens)`, gr:`adjectif / nom, invariable en genre`},
      {w:`senão`, p:`sɨˈnɐ̃w`, fr:`sinon`, b:`senão`, gr:`conjonction`},
      {w:`vazio`, p:`vɐˈziu`, fr:`vide`, b:`vazio, vazia`, gr:`adjectif`},
      {w:`desde que (temps)`, p:`ˈdeʒdɨ kɨ`, fr:`depuis que (à ne pas confondre avec desde que + conjonctif = pourvu que)`, b:`desde que`, gr:`conjonction`},
      {w:`achar`, p:`ɐˈʃaɾ`, fr:`trouver (estimer), penser`, b:`achar · verbe en -ar`, gr:`verbe`},
      {w:`um bocado`, p:`ũ buˈkadu`, fr:`un peu (familier)`, b:`bocado`, gr:`locution adverbiale`},
      {w:`esquisito`, p:`ɨʃkiˈzitu`, fr:`bizarre, étrange`, b:`esquisito, esquisita`, gr:`adjectif`, ff:`≠ « exquis ». Exquis se dit requintado ou delicioso.`},
      {w:`avó`, p:`ɐˈvɔ`, fr:`grand-mère (≠ avô [ɐˈvo], grand-père)`, b:`avó`, gr:`nom féminin`},
      {w:`valer a pena`, p:`vɐˈleɾ ɐ ˈpenɐ`, fr:`valoir la peine`, b:`valer · verbe en -er (valho, vale)`, gr:`expression`},
      {w:`sorte`, p:`ˈsɔɾtɨ`, fr:`chance`, b:`sorte`, gr:`nom féminin`, ff:`≠ « sorte ». Une sorte de = uma espécie de, um tipo de.`}
    ],

    grammar: {
      key: `inf-pessoal`,
      cat: `Conjugaison`,
      concept: `L'infinitif personnel (infinitivo pessoal)`,
      excerpt: [
        `Em troca de uma renda simbólica, bastava <mark>fazerem</mark> companhia uma à outra e <mark>irem</mark> juntas ao mercado aos sábados.`,
        `«É preciso os jovens <mark>terem</mark> onde viver, senão a cidade fica vazia.»`
      ],
      exp: `<p>Le portugais possède un infinitif <b>qui se conjugue</b>. On garde l'infinitif entier (<i lang="pt-PT">fazer</i>, <i lang="pt-PT">ir</i>, <i lang="pt-PT">ter</i>) et on lui ajoute une terminaison de personne : <b>–, -es, –, -mos, -des, -em</b>.</p>
<p>On l'emploie quand l'infinitif a <b>son propre sujet</b>, différent de celui du verbe principal, ou quand il faut préciser qui fait l'action. Dans <i lang="pt-PT">bastava fazerem companhia</i>, le sujet de <i lang="pt-PT">bastava</i> est impersonnel (« il suffisait »), mais celles qui tiennent compagnie sont Inês et Dona Rosário : d'où <i lang="pt-PT">fazer<b>em</b></i>.</p>
<p>Point rassurant : la forme est <b>régulière pour tous les verbes</b>, même irréguliers. <i lang="pt-PT">ser</i> → <i lang="pt-PT">sermos</i>, <i lang="pt-PT">ir</i> → <i lang="pt-PT">irem</i>, <i lang="pt-PT">ter</i> → <i lang="pt-PT">terem</i>.</p>`,
      table: {
        head: [`Personne`, `falar`, `fazer`, `ir`, `ter`],
        rows: [
          [`eu`, `falar`, `fazer`, `ir`, `ter`],
          [`tu`, `falar<b>es</b>`, `fazer<b>es</b>`, `ir<b>es</b>`, `ter<b>es</b>`],
          [`ele / ela / você`, `falar`, `fazer`, `ir`, `ter`],
          [`nós`, `falar<b>mos</b>`, `fazer<b>mos</b>`, `ir<b>mos</b>`, `ter<b>mos</b>`],
          [`vós`, `falar<b>des</b>`, `fazer<b>des</b>`, `ir<b>des</b>`, `ter<b>des</b>`],
          [`eles / elas / vocês`, `falar<b>em</b>`, `fazer<b>em</b>`, `ir<b>em</b>`, `ter<b>em</b>`]
        ]
      },
      compare: `<p>Le français passe par le <b>subjonctif</b> : « il faut que les jeunes <b>aient</b> où vivre ». Le portugais peut faire pareil (<i lang="pt-PT">é preciso que os jovens tenham</i>), mais préfère souvent l'infinitif personnel, plus léger : <i lang="pt-PT">é preciso os jovens terem</i>.</p>
<p>Il est très fréquent après une préposition : <i lang="pt-PT">antes de saíres</i> (avant que tu partes), <i lang="pt-PT">para percebermos</i> (pour que nous comprenions), <i lang="pt-PT">apesar de serem caros</i> (bien qu'ils soient chers).</p>
<p><b>Piège :</b> avec un verbe régulier, il a la même forme que le futur du subjonctif (<i lang="pt-PT">quando falarem</i>). Avec un irrégulier, ils se séparent : <i lang="pt-PT">terem</i> (infinitif personnel) ≠ <i lang="pt-PT">tiverem</i> (futur du subjonctif). Comparez avec la dernière phrase du texte : <i lang="pt-PT">se tiveres sorte</i>.</p>`,
      also: [
        `<b>Futur du subjonctif</b> : <i lang="pt-PT">se tiveres sorte</i>. Après <i lang="pt-PT">se</i> ou <i lang="pt-PT">quando</i> tournés vers l'avenir, là où le français met un présent (« si tu as »).`,
        `<b>Plus-que-parfait simple</b> : <i lang="pt-PT">morrera</i>, <i lang="pt-PT">achara</i>. Forme littéraire de <i lang="pt-PT">tinha morrido</i>, <i lang="pt-PT">tinha achado</i> ; le texte emploie aussi la forme composée, <i lang="pt-PT">tinham subido</i>.`,
        `<b>Ênclise</b> : <i lang="pt-PT">tratavam-na</i>, <i lang="pt-PT">ouviu-a</i>, <i lang="pt-PT">ofereceu-lhe</i>. Dans une phrase affirmative simple, le pronom se place après le verbe, avec un trait d'union. Après <i lang="pt-PT">-m</i>, <i lang="pt-PT">o / a</i> deviennent <i lang="pt-PT">no / na</i>.`,
        `<b>Contractions</b> : <i lang="pt-PT">do</i> (de + o), <i lang="pt-PT">num</i> (em + um), <i lang="pt-PT">ao</i> (a + o), <i lang="pt-PT">pelo</i> (por + o).`
      ]
    }
  };

  /* ─── T2 — Quando vieres ao Porto ────────────── */
  var T2 = {
    id: `b2-2`, level: `B2`,
    title: `Quando vieres ao Porto`,
    titleFr: `Quand tu viendras à Porto`,
    theme: `Voyage · amitié`,
    sentences: [
      [
        {w:`Querida Inês,`, p:`kɨˈɾidɐ iˈneʃ`, t:`chère Inês`},
        {w:`fiquei muito contente`, p:`fiˈkɐj ˈmũjtu kõˈtẽtɨ`, t:`j'ai été très content`},
        {w:`por saber que vens ao Porto!`, p:`puɾ sɐˈbeɾ kɨ ˈvɐ̃jz aw ˈpoɾtu`, t:`d'apprendre que tu viens à Porto !`}
      ],
      [
        {w:`Quando chegares a Campanhã,`, p:`ˈkwɐ̃du ʃɨˈɡaɾɨz ɐ kɐ̃pɐˈɲɐ̃`, t:`quand tu arriveras à Campanhã (la gare)`},
        {w:`apanha o metro`, p:`ɐˈpɐɲɐ u ˈmɛtɾu`, t:`prends le métro`},
        {w:`até à Trindade.`, p:`ɐˈtɛ a tɾĩˈdadɨ`, t:`jusqu'à Trindade`}
      ],
      [
        {w:`Se quiseres,`, p:`sɨ kiˈzɛɾɨʃ`, t:`si tu veux`},
        {w:`vou buscar-te à estação,`, p:`ˈvo buʃˈkaɾtɨ a ɨʃtɐˈsɐ̃w`, t:`je viens te chercher à la gare`},
        {w:`mas só se o comboio chegar antes das sete.`, p:`mɐʃ ˈsɔ sɨ u kõˈbɔju ʃɨˈɡaɾ ˈɐ̃tɨʒ dɐʃ ˈsɛtɨ`, t:`mais seulement si le train arrive avant sept heures`}
      ],
      [
        {w:`Enquanto estiveres cá,`, p:`ẽˈkwɐ̃tu ɨʃtiˈvɛɾɨʃ ˈka`, t:`tant que tu seras ici`},
        {w:`ficas lá em casa:`, p:`ˈfikɐʃ ˈla ɐ̃j ˈkazɐ`, t:`tu restes à la maison`},
        {w:`o sofá é teu!`, p:`u suˈfa ˈɛ ˈtew`, t:`le canapé est à toi !`}
      ],
      [
        {w:`Assim que pousares as malas,`, p:`ɐˈsĩ kɨ poˈzaɾɨz ɐʒ ˈmalɐʃ`, t:`dès que tu auras posé tes valises`},
        {w:`levo-te a comer uma francesinha.`, p:`ˈlɛvutɨ ɐ kuˈmeɾ ˈumɐ fɾɐ̃sɨˈziɲɐ`, t:`je t'emmène manger une francesinha`}
      ],
      [
        {w:`Se tiveres coragem,`, p:`sɨ tiˈvɛɾɨʃ kuˈɾaʒɐ̃j`, t:`si tu as le courage`},
        {w:`subimos à Torre dos Clérigos:`, p:`suˈbimuz a ˈtoʁɨ duʃ ˈklɛɾiɡuʃ`, t:`on monte à la tour des Clérigos`},
        {w:`são duzentos e quarenta degraus!`, p:`ˈsɐ̃w duˈzẽtuz i kwɐˈɾẽtɐ dɨˈɡɾawʃ`, t:`il y a deux cent quarante marches !`}
      ],
      [
        {w:`Quem vier ao Porto`, p:`ˈkɐ̃j viˈɛɾ aw ˈpoɾtu`, t:`celui qui vient à Porto`},
        {w:`e não provar o vinho`, p:`i ˈnɐ̃w pɾuˈvaɾ u ˈviɲu`, t:`et ne goûte pas le vin`},
        {w:`não conhece a cidade.`, p:`ˈnɐ̃w kuˈɲɛsɨ ɐ siˈdadɨ`, t:`ne connaît pas la ville`}
      ],
      [
        {w:`Por isso, faremos uma visita às caves`, p:`puɾ ˈisu fɐˈɾemuz ˈumɐ viˈzitɐ aʃ ˈkavɨʃ`, t:`c'est pourquoi nous visiterons les caves`},
        {w:`de Vila Nova de Gaia.`, p:`dɨ ˈvilɐ ˈnɔvɐ dɨ ˈɡajɐ`, t:`de Vila Nova de Gaia`}
      ],
      [
        {w:`Se o tempo estiver bom,`, p:`sɨ u ˈtẽpu ɨʃtiˈveɾ ˈbõ`, t:`s'il fait beau`},
        {w:`passeamos pela Foz`, p:`pɐsiˈɐmuʃ pɨlɐ ˈfɔʃ`, t:`on se promènera du côté de la Foz`},
        {w:`ao pôr do sol.`, p:`aw ˈpoɾ du ˈsɔɫ`, t:`au coucher du soleil`, x:1}
      ],
      [
        {w:`Logo que puderes,`, p:`ˈlɔɡu kɨ puˈdɛɾɨʃ`, t:`dès que tu pourras`},
        {w:`diz-me o dia e a hora.`, p:`ˈdiʒmɨ u ˈdiɐ i ɐ ˈɔɾɐ`, t:`dis-moi le jour et l'heure`}
      ],
      [
        {w:`Faz como quiseres:`, p:`ˈfaʃ ˈkomu kiˈzɛɾɨʃ`, t:`fais comme tu voudras`},
        {w:`o importante é vires!`, p:`u ĩpuɾˈtɐ̃tɨ ˈɛ ˈviɾɨʃ`, t:`l'important, c'est que tu viennes !`}
      ],
      [
        {w:`Um abraço tripeiro,`, p:`ũ ɐˈbɾasu tɾiˈpɐjɾu`, t:`grosses bises de Porto`},
        {w:`João`, p:`ʒuˈɐ̃w`, t:`João`}
      ]
    ],

    vocabulary: [
      {w:`Campanhã`, p:`kɐ̃pɐˈɲɐ̃`, fr:`gare principale de Porto (les trains de Lisbonne y arrivent)`, b:`Campanhã`, gr:`nom propre`},
      {w:`ir buscar`, p:`ˈiɾ buʃˈkaɾ`, fr:`aller chercher (quelqu'un, quelque chose)`, b:`buscar`, gr:`périphrase`},
      {w:`enquanto`, p:`ẽˈkwɐ̃tu`, fr:`pendant que, tant que ; + futur du conjonctif pour l'avenir`, b:`enquanto`, gr:`conjonction`},
      {w:`assim que`, p:`ɐˈsĩ kɨ`, fr:`dès que`, b:`assim`, gr:`conjonction`},
      {w:`logo que`, p:`ˈlɔɡu kɨ`, fr:`dès que, aussitôt que`, b:`logo`, gr:`conjonction`},
      {w:`pousar`, p:`poˈzaɾ`, fr:`poser, déposer ; se poser (oiseau, avion)`, b:`pousar · verbe en -ar`, gr:`verbe`},
      {w:`coragem`, p:`kuˈɾaʒɐ̃j`, fr:`courage (féminin)`, b:`coragem`, gr:`nom féminin`},
      {w:`degrau`, p:`dɨˈɡɾaw`, fr:`marche (d'escalier)`, b:`degrau (pl. degraus)`, gr:`nom masculin`},
      {w:`Torre dos Clérigos`, p:`ˈtoʁɨ duʃ ˈklɛɾiɡuʃ`, fr:`clocher baroque, symbole de Porto (XVIIIᵉ s.)`, b:`torre`, gr:`nom propre`},
      {w:`caves`, p:`ˈkavɨʃ`, fr:`chais où vieillit le vin de Porto, à Vila Nova de Gaia`, b:`cave`, gr:`nom féminin pluriel`},
      {w:`Foz`, p:`ˈfɔʃ`, fr:`quartier de Porto à l'embouchure du Douro ; foz = embouchure`, b:`foz`, gr:`nom propre`},
      {w:`pôr do sol`, p:`ˈpoɾ du ˈsɔɫ`, fr:`coucher de soleil`, b:`pôr = mettre ; se pôr = se coucher (soleil)`, gr:`nom masculin`},
      {w:`como quiseres`, p:`ˈkomu kiˈzɛɾɨʃ`, fr:`comme tu voudras, comme tu veux`, b:`querer → quiseres`, gr:`expression`},
      {w:`abraço`, p:`ɐˈbɾasu`, fr:`accolade ; um abraço = amitiés, bises (fin de message)`, b:`abraçar`, gr:`nom masculin`}
    ],

    grammar: {
      key: `conj-futuro`,
      cat: `Conjugaison`,
      concept: `Le futur du conjonctif (futuro do conjuntivo)`,
      excerpt: [
        `<mark>Quando chegares</mark> a Campanhã, apanha o metro. <mark>Se quiseres</mark>, vou buscar-te à estação.`,
        `<mark>Enquanto estiveres</mark> cá, ficas lá em casa. <mark>Assim que pousares</mark> as malas, levo-te a comer uma francesinha.`,
        `<mark>Quem vier</mark> ao Porto e não <mark>provar</mark> o vinho não conhece a cidade. Faz <mark>como quiseres</mark>.`
      ],
      exp: `<p>Ce temps n'existe plus en français ni en espagnol courant, mais il est <b>vivant et obligatoire</b> en portugais. Il exprime une action <b>future et éventuelle</b> après :</p>
<p>· <b>se</b> (si), <b>quando</b> (quand), <b>enquanto</b> (tant que), <b>assim que / logo que</b> (dès que), <b>sempre que</b> (chaque fois que) ;<br>· <b>quem, o que, onde, como</b> + futur : <i lang="pt-PT">quem vier</i>, <i lang="pt-PT">como quiseres</i>, <i lang="pt-PT">onde estiveres</i>.</p>
<p><b>Formation</b> : on part de la 3<sup>e</sup> personne du pluriel du passé simple et on enlève <i lang="pt-PT">-ram</i> : <i lang="pt-PT">tive<s>ram</s></i> → <i lang="pt-PT">tiver</i>. Puis on ajoute les terminaisons de l'infinitif personnel : –, <b>-es</b>, –, <b>-mos</b>, <b>-des</b>, <b>-em</b>.</p>`,
      table: {
        head: [`Infinitif`, `Passé (eles)`, `Futur du conjonctif`, `Exemple`],
        rows: [
          [`chegar`, `chegaram`, `cheg<b>ar</b>, cheg<b>ares</b>`, `quando chegares`],
          [`ter`, `tiveram`, `tiv<b>er</b>, tiv<b>eres</b>`, `se tiveres coragem`],
          [`querer`, `quiseram`, `quis<b>er</b>, quis<b>eres</b>`, `se quiseres`],
          [`poder`, `puderam`, `pud<b>er</b>, pud<b>eres</b>`, `logo que puderes`],
          [`estar`, `estiveram`, `estiv<b>er</b>, estiv<b>eres</b>`, `enquanto estiveres`],
          [`vir`, `vieram`, `vi<b>er</b>, vi<b>eres</b>`, `quem vier`],
          [`ser / ir`, `foram`, `f<b>or</b>, f<b>ores</b>`, `quando fores`],
          [`ver`, `viram`, `vi<b>r</b>, vi<b>res</b>`, `quando vires (≠ vir !)`]
        ]
      },
      compare: `<p>Le français met un <b>présent</b> après « si » et un <b>futur</b> après « quand » : « si tu veux », « quand tu arriveras ». Le portugais met le futur du conjonctif dans les deux cas : <i lang="pt-PT">se quiseres</i>, <i lang="pt-PT">quando chegares</i>. Dire « quando vais chegar » ou « se queres » au sens d'un futur est une faute typique.</p>
<p>Attention à <b>ver / vir</b> : <i lang="pt-PT">quando vires</i> = « quand tu verras » (ver), <i lang="pt-PT">quando vieres</i> = « quand tu viendras » (vir).</p>`,
      also: [
        `<b>Infinitif personnel</b> : <i lang="pt-PT">o importante é vires</i> = « l'important, c'est que tu viennes » (texte 1).`,
        `<b>Impératif avec tu</b> : <i lang="pt-PT">apanha</i>, <i lang="pt-PT">diz-me</i>, <i lang="pt-PT">faz</i>. Le ton d'un message entre amis.`,
        `<b>Lá em casa</b> : « chez moi, chez nous ». <i lang="pt-PT">Lá</i> ne veut pas dire « là-bas » ici.`
      ]
    }
  };

  /* ─── T3 — A fadista que não queria ser médica ── */
  var T3 = {
    id: `b2-3`, level: `B2`,
    title: `A fadista que não queria ser médica`,
    titleFr: `La chanteuse de fado qui ne voulait pas être médecin`,
    theme: `Famille · fado`,
    sentences: [
      [
        {w:`Os pais da Beatriz queriam que ela fosse médica,`, p:`uʃ ˈpajʒ dɐ bɛɐˈtɾiʃ kɨˈɾiɐ̃w kɨ ˈɛlɐ ˈfosɨ ˈmɛdikɐ`, t:`les parents de Beatriz voulaient qu'elle soit médecin`},
        {w:`como o avô.`, p:`ˈkomu u ɐˈvo`, t:`comme son grand-père`}
      ],
      [
        {w:`Pediam-lhe que estudasse todas as noites`, p:`pɨˈdiɐ̃wʎɨ kɨ ɨʃtuˈdasɨ ˈtodɐz ɐʒ ˈnojtɨʃ`, t:`ils lui demandaient d'étudier tous les soirs`},
        {w:`e que não perdesse tempo com a música.`, p:`i kɨ ˈnɐ̃w pɨɾˈdɛsɨ ˈtẽpu kõ ɐ ˈmuzikɐ`, t:`et de ne pas perdre son temps avec la musique`}
      ],
      [
        {w:`Mas a Beatriz só pensava no fado.`, p:`mɐz ɐ bɛɐˈtɾiʃ ˈsɔ pẽˈsavɐ nu ˈfadu`, t:`mais Beatriz ne pensait qu'au fado`}
      ],
      [
        {w:`Aos dezasseis anos, cantava`, p:`awʒ dɨzɐˈsɐjz ˈɐnuʃ kɐ̃ˈtavɐ`, t:`à seize ans, elle chantait`},
        {w:`às escondidas`, p:`az ɨʃkõˈdidɐʃ`, t:`en cachette`, x:1},
        {w:`numa tasca de Alfama,`, p:`ˈnumɐ ˈtaʃkɐ dɨ aɫˈfɐmɐ`, t:`dans un bistrot d'Alfama`},
        {w:`sem que os pais soubessem.`, p:`sɐ̃j kɨ uʃ ˈpajʃ soˈbɛsɐ̃j`, t:`sans que ses parents le sachent`}
      ],
      [
        {w:`O dono da tasca deixava-a cantar`, p:`u ˈdonu dɐ ˈtaʃkɐ dɐjˈʃavɐɐ kɐ̃ˈtaɾ`, t:`le patron du bistrot la laissait chanter`},
        {w:`desde que voltasse para casa antes da meia-noite.`, p:`ˈdeʒdɨ kɨ voɫˈtasɨ ˈpɐɾɐ ˈkazɐ ˈɐ̃tɨʒ dɐ mɐjɐˈnojtɨ`, t:`à condition qu'elle rentre avant minuit`}
      ],
      [
        {w:`Uma noite, o pai entrou na tasca`, p:`ˈumɐ ˈnojtɨ u ˈpaj ẽˈtɾo nɐ ˈtaʃkɐ`, t:`un soir, son père est entré dans le bistrot`},
        {w:`como se fosse um cliente qualquer.`, p:`ˈkomu sɨ ˈfosɨ ũ kliˈẽtɨ kwaɫˈkɛɾ`, t:`comme s'il était un client ordinaire`}
      ],
      [
        {w:`A Beatriz ficou`, p:`ɐ bɛɐˈtɾiʃ fiˈko`, t:`Beatriz est devenue`},
        {w:`branca como a cal`, p:`ˈbɾɐ̃kɐ ˈkomu ɐ ˈkaɫ`, t:`blanche comme un linge (litt. « comme la chaux »)`, x:1},
        {w:`e a voz quase lhe falhou.`, p:`i ɐ ˈvɔʃ ˈkwazɨ ʎɨ fɐˈʎo`, t:`et sa voix a failli la lâcher`}
      ],
      [
        {w:`Mas cantou até ao fim,`, p:`mɐʃ kɐ̃ˈto ɐˈtɛ aw ˈfĩ`, t:`mais elle a chanté jusqu'au bout`},
        {w:`como se ninguém a estivesse a ouvir.`, p:`ˈkomu sɨ nĩˈɡɐ̃j ɐ ɨʃtiˈvesɨ ɐ oˈviɾ`, t:`comme si personne ne l'écoutait`}
      ],
      [
        {w:`Quando acabou,`, p:`ˈkwɐ̃du ɐkɐˈbo`, t:`quand elle a eu fini`},
        {w:`o pai levantou-se e aplaudiu.`, p:`u ˈpaj lɨvɐ̃ˈtosɨ i ɐplawˈdiw`, t:`son père s'est levé et a applaudi`}
      ],
      [
        {w:`— Se a tua avó te ouvisse,`, p:`sɨ ɐ ˈtuɐ ɐˈvɔ tɨ oˈvisɨ`, t:`si ta grand-mère t'entendait`},
        {w:`ficaria tão orgulhosa…`, p:`fikɐˈɾiɐ ˈtɐ̃w ɔɾɡuˈʎɔzɐ`, t:`elle serait si fière…`},
        {w:`— disse ele, com os olhos molhados.`, p:`ˈdisɨ ˈelɨ kõ uz ˈɔʎuʒ muˈʎaduʃ`, t:`a-t-il dit, les yeux humides`}
      ],
      [
        {w:`Hoje, a Beatriz é fadista profissional.`, p:`ˈoʒɨ ɐ bɛɐˈtɾiʃ ˈɛ fɐˈdiʃtɐ pɾufisjuˈnaɫ`, t:`aujourd'hui, Beatriz est chanteuse de fado professionnelle`}
      ],
      [
        {w:`E o pai?`, p:`i u ˈpaj`, t:`et son père ?`},
        {w:`Pede-lhe que cante`, p:`ˈpɛdɨʎɨ kɨ ˈkɐ̃tɨ`, t:`il lui demande de chanter`},
        {w:`em todos os jantares de família!`, p:`ɐ̃j ˈtoduz uʒ ʒɐ̃ˈtaɾɨʒ dɨ fɐˈmiljɐ`, t:`à tous les dîners de famille !`}
      ]
    ],

    vocabulary: [
      {w:`pedir que`, p:`pɨˈdiɾ kɨ`, fr:`demander que, demander de (+ conjonctif)`, b:`pedir · verbe en -ir (peço)`, gr:`construction`},
      {w:`perder tempo`, p:`pɨɾˈdeɾ ˈtẽpu`, fr:`perdre son temps`, b:`perder`, gr:`expression`},
      {w:`às escondidas`, p:`az ɨʃkõˈdidɐʃ`, fr:`en cachette, en douce`, b:`esconder = cacher`, gr:`locution adverbiale`},
      {w:`dono`, p:`ˈdonu`, fr:`propriétaire, patron (d'un commerce) ; maître (d'un chien)`, b:`dono, dona`, gr:`nom masculin`},
      {w:`desde que (condition)`, p:`ˈdeʒdɨ kɨ`, fr:`pourvu que, à condition que (+ conjonctif)`, b:`desde que`, gr:`conjonction`},
      {w:`como se`, p:`ˈkomu sɨ`, fr:`comme si (+ imparfait du conjonctif, toujours)`, b:`como se`, gr:`conjonction`},
      {w:`qualquer`, p:`kwaɫˈkɛɾ`, fr:`n'importe quel, quelconque ; um cliente qualquer = un client ordinaire`, b:`qualquer (pl. quaisquer)`, gr:`déterminant`},
      {w:`branco como a cal`, p:`ˈbɾɐ̃ku ˈkomu ɐ ˈkaɫ`, fr:`blanc comme un linge (la chaux des maisons du Sud)`, b:`cal = chaux`, gr:`expression`},
      {w:`falhar`, p:`fɐˈʎaɾ`, fr:`échouer, rater ; lâcher (la voix, les forces)`, b:`falhar · verbe en -ar`, gr:`verbe`},
      {w:`até ao fim`, p:`ɐˈtɛ aw ˈfĩ`, fr:`jusqu'au bout`, b:`fim`, gr:`locution adverbiale`},
      {w:`aplaudir`, p:`ɐplawˈdiɾ`, fr:`applaudir`, b:`aplaudir · verbe en -ir`, gr:`verbe`},
      {w:`profissional`, p:`pɾufisjuˈnaɫ`, fr:`professionnel`, b:`profissional (pl. profissionais)`, gr:`adjectif`}
    ],

    grammar: {
      key: `conj-imperf`,
      cat: `Conjugaison`,
      concept: `L'imparfait du conjonctif (imperfeito do conjuntivo)`,
      excerpt: [
        `Os pais <mark>queriam que</mark> ela <mark>fosse</mark> médica. <mark>Pediam-lhe que estudasse</mark> e que não <mark>perdesse</mark> tempo.`,
        `Cantava às escondidas, <mark>sem que</mark> os pais <mark>soubessem</mark>, <mark>desde que voltasse</mark> antes da meia-noite.`,
        `Entrou <mark>como se fosse</mark> um cliente qualquer. — Hoje, o pai <mark>pede-lhe que cante</mark>.`
      ],
      exp: `<p>L'imparfait du conjonctif remplace le présent du conjonctif quand la phrase est <b>au passé</b> : <i lang="pt-PT">pede que cante</i> (aujourd'hui) → <i lang="pt-PT">pedia que cantasse</i> (autrefois).</p>
<p><b>Formation</b> : 3<sup>e</sup> personne du pluriel du passé simple, moins <i lang="pt-PT">-ram</i>, plus <b>-sse</b> : <i lang="pt-PT">estuda<s>ram</s></i> → <i lang="pt-PT">estudasse</i>, <i lang="pt-PT">foram</i> → <i lang="pt-PT">fosse</i>, <i lang="pt-PT">souberam</i> → <i lang="pt-PT">soubesse</i>. Les terminaisons sont : -sse, -sses, -sse, <b>-ssemos</b> (accent : estudássemos), -sseis, -ssem.</p>
<p><b>Como se</b> est toujours suivi de ce temps : <i lang="pt-PT">como se fosse</i>, <i lang="pt-PT">como se ninguém estivesse</i>.</p>`,
      table: {
        head: [`Infinitif`, `Passé (eles)`, `Imparfait du conjonctif`],
        rows: [
          [`estudar`, `estudaram`, `estuda<b>sse</b>, estuda<b>sses</b>, estudá<b>ssemos</b>`],
          [`perder`, `perderam`, `perde<b>sse</b>, perde<b>sses</b>, perdê<b>ssemos</b>`],
          [`ser / ir`, `foram`, `fo<b>sse</b>, fo<b>sses</b>, fô<b>ssemos</b>`],
          [`saber`, `souberam`, `soube<b>sse</b>, soube<b>sses</b>`],
          [`estar`, `estiveram`, `estive<b>sse</b>, estive<b>sses</b>`],
          [`ouvir`, `ouviram`, `ouvi<b>sse</b>, ouvi<b>sses</b>`],
          [`voltar`, `voltaram`, `volta<b>sse</b>, volta<b>sses</b>`]
        ]
      },
      compare: `<p>Le français parlé n'emploie plus son imparfait du subjonctif (« qu'elle fût »). Il garde le subjonctif présent même au passé : « ils voulaient qu'elle <b>soit</b> médecin ». Le portugais, lui, change obligatoirement de temps : <i lang="pt-PT">queriam que <b>fosse</b></i>. Dire « queriam que seja » est une faute.</p>
<p>« Comme si » + imparfait de l'indicatif en français (« comme s'il était ») = <i lang="pt-PT">como se</i> + imparfait du <b>conjonctif</b> (<i lang="pt-PT">como se fosse</i>).</p>`,
      also: [
        `<b>Hypothèse</b> : <i lang="pt-PT">se a tua avó te ouvisse, ficaria orgulhosa</i>. C'est l'objet du texte suivant.`,
        `<b>Desde que</b> : avec le conjonctif, « pourvu que » ; avec l'indicatif, « depuis que ».`,
        `<b>Alfama</b> : le plus vieux quartier de Lisbonne, berceau du fado, avec ses « casas de fado » et ses tascas.`
      ]
    }
  };

  /* ─── T4 — Se não tivesse perdido o comboio ──── */
  var T4 = {
    id: `b2-4`, level: `B2`,
    title: `Se não tivesse perdido o comboio`,
    titleFr: `Si je n'avais pas raté le train`,
    theme: `Couple · hasard`,
    sentences: [
      [
        {w:`Há quinze anos,`, p:`ˈa ˈkĩzɨ ˈɐnuʃ`, t:`il y a quinze ans`},
        {w:`a Ana perdeu o comboio para Coimbra`, p:`ɐ ˈɐnɐ pɨɾˈdew u kõˈbɔju ˈpɐɾɐ kuˈĩbɾɐ`, t:`Ana a raté le train pour Coimbra`},
        {w:`por dois minutos.`, p:`puɾ ˈdojʒ miˈnutuʃ`, t:`à deux minutes près`}
      ],
      [
        {w:`Se tivesse saído de casa mais cedo,`, p:`sɨ tiˈvɛsɨ sɐˈidu dɨ ˈkazɐ ˈmajʃ ˈsedu`, t:`si elle était partie de chez elle plus tôt`},
        {w:`teria apanhado o comboio`, p:`tɨˈɾiɐ ɐpɐˈɲadu u kõˈbɔju`, t:`elle aurait pris le train`},
        {w:`e nunca teria conhecido o Tiago.`, p:`i ˈnũkɐ tɨˈɾiɐ kuɲɨˈsidu u tiˈaɡu`, t:`et n'aurait jamais rencontré Tiago`}
      ],
      [
        {w:`Furiosa, sentou-se no café da estação,`, p:`fuɾiˈɔzɐ sẽˈtosɨ nu kɐˈfɛ dɐ ɨʃtɐˈsɐ̃w`, t:`furieuse, elle s'est assise au café de la gare`},
        {w:`à espera do comboio seguinte.`, p:`a ɨʃˈpɛɾɐ du kõˈbɔju sɨˈɡĩtɨ`, t:`en attendant le train suivant`}
      ],
      [
        {w:`Um rapaz de óculos perguntou-lhe:`, p:`ũ ʁɐˈpaʒ dɨ ˈɔkuluʃ pɨɾɡũˈtoʎɨ`, t:`un garçon à lunettes lui a demandé`},
        {w:`— Importa-se que me sente aqui?`, p:`ĩˈpɔɾtɐsɨ kɨ mɨ ˈsẽtɨ ɐˈki`, t:`ça vous dérange si je m'assieds ici ?`}
      ],
      [
        {w:`Conversaram uma hora inteira.`, p:`kõvɨɾˈsaɾɐ̃w ˈumɐ ˈɔɾɐ ĩˈtɐjɾɐ`, t:`ils ont parlé pendant une heure entière`}
      ],
      [
        {w:`Quando o comboio chegou,`, p:`ˈkwɐ̃du u kõˈbɔju ʃɨˈɡo`, t:`quand le train est arrivé`},
        {w:`ele pediu-lhe o número de telefone.`, p:`ˈelɨ pɨˈdiwʎɨ u ˈnumɨɾu dɨ tɨlɨˈfɔnɨ`, t:`il lui a demandé son numéro de téléphone`}
      ],
      [
        {w:`— Se eu fosse a ti,`, p:`sɨ ˈew ˈfosɨ ɐ ˈti`, t:`à ta place`, x:1},
        {w:`não confiava num desconhecido!`, p:`ˈnɐ̃w kõfiˈavɐ nũ dɨʃkuɲɨˈsidu`, t:`je ne ferais pas confiance à un inconnu !`},
        {w:`— avisou uma senhora.`, p:`ɐviˈzo ˈumɐ sɨˈɲoɾɐ`, t:`a prévenu une dame`}
      ],
      [
        {w:`Mas a Ana deu-lhe o número`, p:`mɐz ɐ ˈɐnɐ ˈdewʎɨ u ˈnumɨɾu`, t:`mais Ana lui a donné son numéro`},
        {w:`na mesma.`, p:`nɐ ˈmeʒmɐ`, t:`quand même`, x:1}
      ],
      [
        {w:`Hoje, estão casados`, p:`ˈoʒɨ ɨʃˈtɐ̃w kɐˈzaduʃ`, t:`aujourd'hui, ils sont mariés`},
        {w:`e vivem em Almada.`, p:`i ˈvivɐ̃j ɐ̃j aɫˈmadɐ`, t:`et vivent à Almada`}
      ],
      [
        {w:`— Se os comboios fossem mais pontuais,`, p:`sɨ uʃ kõˈbɔjuʃ ˈfosɐ̃j ˈmajʃ põtuˈajʃ`, t:`si les trains étaient plus ponctuels`},
        {w:`não estaríamos juntos!`, p:`ˈnɐ̃w ɨʃtɐˈɾiɐmuʒ ˈʒũtuʃ`, t:`nous ne serions pas ensemble !`},
        {w:`— brinca o Tiago.`, p:`ˈbɾĩkɐ u tiˈaɡu`, t:`plaisante Tiago`, ff:1}
      ],
      [
        {w:`— Se eu soubesse o que sei hoje…`, p:`sɨ ˈew soˈbɛsɨ u kɨ ˈsɐj ˈoʒɨ`, t:`si j'avais su ce que je sais aujourd'hui…`},
        {w:`— responde a Ana, a sorrir —`, p:`ʁɨʃˈpõdɨ ɐ ˈɐnɐ ɐ suˈʁiɾ`, t:`répond Ana en souriant`},
        {w:`tinha chegado atrasada mais vezes!`, p:`ˈtiɲɐ ʃɨˈɡadu ɐtɾɐˈzadɐ ˈmajʒ ˈvezɨʃ`, t:`je serais arrivée en retard plus souvent !`}
      ]
    ],

    vocabulary: [
      {w:`perder o comboio`, p:`pɨɾˈdeɾ u kõˈbɔju`, fr:`rater le train`, b:`perder`, gr:`expression`},
      {w:`por dois minutos`, p:`puɾ ˈdojʒ miˈnutuʃ`, fr:`à deux minutes près`, b:`por`, gr:`expression`},
      {w:`furioso`, p:`fuɾiˈozu`, fr:`furieux`, b:`furioso, furiosa [fuɾiˈɔzɐ]`, gr:`adjectif`},
      {w:`à espera de`, p:`a ɨʃˈpɛɾɐ dɨ`, fr:`en attendant, dans l'attente de`, b:`espera`, gr:`locution prépositive`},
      {w:`óculos`, p:`ˈɔkuluʃ`, fr:`lunettes (toujours au pluriel : os óculos)`, b:`óculos`, gr:`nom masculin pluriel`},
      {w:`importar-se`, p:`ĩpuɾˈtaɾsɨ`, fr:`être dérangé ; importa-se que… ? = ça vous dérange si… ? (+ conjonctif)`, b:`importar-se`, gr:`verbe`},
      {w:`inteiro`, p:`ĩˈtɐjɾu`, fr:`entier`, b:`inteiro, inteira`, gr:`adjectif`},
      {w:`se eu fosse a ti`, p:`sɨ ˈew ˈfosɨ ɐ ˈti`, fr:`à ta place ; se eu fosse a si = à votre place`, b:`ser → fosse`, gr:`expression`},
      {w:`confiar em`, p:`kõfiˈaɾ ɐ̃j`, fr:`faire confiance à, avoir confiance en`, b:`confiar · verbe en -ar`, gr:`verbe`},
      {w:`desconhecido`, p:`dɨʃkuɲɨˈsidu`, fr:`inconnu`, b:`des- + conhecido`, gr:`nom / adjectif`},
      {w:`na mesma`, p:`nɐ ˈmeʒmɐ`, fr:`quand même ; ficar na mesma = rester pareil`, b:`mesmo`, gr:`locution adverbiale`},
      {w:`pontual`, p:`põtuˈaɫ`, fr:`ponctuel, à l'heure`, b:`pontual (pl. pontuais)`, gr:`adjectif`},
      {w:`brincar`, p:`bɾĩˈkaɾ`, fr:`plaisanter ; jouer (enfants)`, b:`brincar · verbe en -ar`, gr:`verbe`, ff:`Brincar n'est pas « bricoler » (fazer bricolage). Estás a brincar? = Tu plaisantes ?`},
    ],

    grammar: {
      key: `condicionais`,
      cat: `Syntaxe avancée`,
      concept: `Les phrases hypothétiques : se tivesse… teria`,
      excerpt: [
        `<mark>Se tivesse saído</mark> de casa mais cedo, <mark>teria apanhado</mark> o comboio e nunca <mark>teria conhecido</mark> o Tiago.`,
        `<mark>Se eu fosse</mark> a ti, não <mark>confiava</mark> num desconhecido! — <mark>Se</mark> os comboios <mark>fossem</mark> mais pontuais, não <mark>estaríamos</mark> juntos!`,
        `<mark>Se eu soubesse</mark> o que sei hoje… <mark>tinha chegado</mark> atrasada mais vezes!`
      ],
      exp: `<p>Le portugais distingue trois degrés d'hypothèse, chacun avec son temps du conjonctif après <b>se</b> :</p>
<p>· <b>possible</b> (futur) : <i lang="pt-PT">se</i> + futur du conjonctif → présent ou futur : <i lang="pt-PT">se puderes, vem</i> ;<br>· <b>irréel du présent</b> : <i lang="pt-PT">se</i> + imparfait du conjonctif → conditionnel : <i lang="pt-PT">se fossem pontuais, não estaríamos juntos</i> ;<br>· <b>irréel du passé</b> : <i lang="pt-PT">se</i> + plus-que-parfait du conjonctif (<i lang="pt-PT">tivesse</i> + participe) → conditionnel passé (<i lang="pt-PT">teria</i> + participe).</p>
<p><b>À l'oral</b>, le Portugal remplace très souvent le conditionnel par l'<b>imparfait de l'indicatif</b> : <i lang="pt-PT">não confiava</i> (= não confiaria), <i lang="pt-PT">tinha chegado</i> (= teria chegado).</p>`,
      table: {
        head: [`Hypothèse`, `Après se`, `Conséquence`, `Exemple`],
        rows: [
          [`possible`, `futur du conj.`, `présent, futur, impératif`, `Se tiveres tempo, liga-me.`],
          [`irréel présent`, `imparfait du conj.`, `conditionnel (oral : imparfait)`, `Se fosse a ti, não confiava.`],
          [`irréel passé`, `tivesse + participe`, `teria + participe (oral : tinha)`, `Se tivesse saído cedo, teria apanhado o comboio.`],
          [`mixte`, `tivesse + participe`, `conditionnel présent`, `Se não o tivesse conhecido, estaria sozinha.`]
        ]
      },
      compare: `<p>La logique est la même qu'en français, mais le français met l'<b>indicatif</b> après « si » (« si j'étais », « si j'avais su »), le portugais le <b>conjonctif</b> (<i lang="pt-PT">se fosse</i>, <i lang="pt-PT">se tivesse sabido</i>). Jamais de conditionnel après <i lang="pt-PT">se</i>, comme en français.</p>
<p>« À ta place » = <i lang="pt-PT">se eu fosse a ti</i>, expression figée très fréquente.</p>`,
      also: [
        `<b>Importa-se que</b> + conjonctif présent : <i lang="pt-PT">importa-se que me sente aqui?</i> = « ça vous dérange si je m'assieds ? ».`,
        `<b>Na mesma</b> : « quand même », très courant à l'oral au Portugal.`,
        `<b>A sorrir</b> : « en souriant », a + infinitif à la place du gérondif.`
      ]
    }
  };

  /* ─── T5 — O terramoto de Lisboa ─────────────── */
  var T5 = {
    id: `b2-5`, level: `B2`,
    title: `O terramoto de Lisboa`,
    titleFr: `Le tremblement de terre de Lisbonne`,
    theme: `Histoire · Lisbonne`,
    sentences: [
      [
        {w:`Na manhã de 1 de novembro de 1755,`, p:`nɐ mɐˈɲɐ̃ dɨ ˈũ dɨ nuˈvẽbɾu dɨ ˈmiɫ sɛtɨˈsẽtuz i sĩˈkwẽtɐ i ˈsĩku`, t:`le matin du 1er novembre 1755`, pw:1},
        {w:`Lisboa era uma das cidades mais ricas da Europa.`, p:`liʒˈboɐ ˈɛɾɐ ˈumɐ dɐʃ siˈdadɨʒ ˈmajʒ ˈʁikɐʒ dɐ ewˈɾɔpɐ`, t:`Lisbonne était l'une des villes les plus riches d'Europe`}
      ],
      [
        {w:`Quase toda a população fora à missa,`, p:`ˈkwazɨ ˈtodɐ ɐ pupulɐˈsɐ̃w ˈfoɾɐ a ˈmisɐ`, t:`presque toute la population était allée à la messe`},
        {w:`porque era Dia de Todos os Santos.`, p:`ˈpuɾkɨ ˈɛɾɐ ˈdiɐ dɨ ˈtoduz uʃ ˈsɐ̃tuʃ`, t:`car c'était la Toussaint`}
      ],
      [
        {w:`Às nove e meia, a terra tremeu`, p:`aʒ ˈnɔvɨ i ˈmɐjɐ ɐ ˈtɛʁɐ tɾɨˈmew`, t:`à neuf heures et demie, la terre a tremblé`},
        {w:`durante vários minutos.`, p:`duˈɾɐ̃tɨ ˈvaɾjuʒ miˈnutuʃ`, t:`pendant plusieurs minutes`}
      ],
      [
        {w:`As igrejas, cheias de velas acesas,`, p:`ɐz iˈɡɾɐʒɐʃ ˈʃɐjɐʒ dɨ ˈvɛlɐz ɐˈsezɐʃ`, t:`les églises, pleines de cierges allumés`},
        {w:`desabaram sobre os fiéis.`, p:`dɨzɐˈbaɾɐ̃w ˈsobɾɨ uʃ fiˈɛjʃ`, t:`se sont effondrées sur les fidèles`}
      ],
      [
        {w:`Muitos sobreviventes fugiram para o Terreiro do Paço,`, p:`ˈmũjtuʃ sobɾɨviˈvẽtɨʃ fuˈʒiɾɐ̃w ˈpɐɾɐ u tɨˈʁɐjɾu du ˈpasu`, t:`beaucoup de survivants se sont enfuis vers le Terreiro do Paço`},
        {w:`junto ao rio.`, p:`ˈʒũtu aw ˈʁiu`, t:`au bord du fleuve`}
      ],
      [
        {w:`Mas o mar recuara de forma estranha,`, p:`mɐz u ˈmaɾ ʁɨkuˈaɾɐ dɨ ˈfɔɾmɐ ɨʃˈtɾɐɲɐ`, t:`mais la mer s'était retirée de façon étrange`},
        {w:`e pouco depois voltou numa onda gigante.`, p:`i ˈpoku dɨˈpojʒ voɫˈto ˈnumɐ ˈõdɐ ʒiˈɡɐ̃tɨ`, t:`et peu après elle est revenue en une vague géante`}
      ],
      [
        {w:`O incêndio que o sismo provocara`, p:`u ĩˈsẽdju kɨ u ˈsiʒmu pɾuvuˈkaɾɐ`, t:`l'incendie que le séisme avait provoqué`},
        {w:`durou cinco dias.`, p:`duˈɾo ˈsĩku ˈdiɐʃ`, t:`a duré cinq jours`}
      ],
      [
        {w:`Quando tudo acabou,`, p:`ˈkwɐ̃du ˈtudu ɐkɐˈbo`, t:`quand tout fut fini`},
        {w:`a Baixa tinha desaparecido quase por completo.`, p:`ɐ ˈbajʃɐ ˈtiɲɐ dɨzɐpɐɾɨˈsidu ˈkwazɨ puɾ kõˈplɛtu`, t:`la Baixa avait presque entièrement disparu`}
      ],
      [
        {w:`O Marquês de Pombal, que o rei nomeara ministro,`, p:`u mɐɾˈkeʒ dɨ põˈbaɫ kɨ u ˈʁɐj numiˈaɾɐ miˈniʃtɾu`, t:`le marquis de Pombal, que le roi avait nommé ministre`},
        {w:`mandou reconstruir a cidade`, p:`mɐ̃ˈdo ʁɨkõʃtɾuˈiɾ ɐ siˈdadɨ`, t:`fit reconstruire la ville`},
        {w:`com ruas largas e direitas.`, p:`kõ ˈʁuɐʒ ˈlaɾɡɐz i diˈɾɐjtɐʃ`, t:`avec des rues larges et droites`}
      ],
      [
        {w:`Os prédios pombalinos tinham uma estrutura de madeira,`, p:`uʃ ˈpɾɛdjuʃ põbɐˈlinuʃ ˈtiɲɐ̃w ˈumɐ ɨʃtɾuˈtuɾɐ dɨ mɐˈdɐjɾɐ`, t:`les immeubles pombalins avaient une structure en bois`},
        {w:`a «gaiola»,`, p:`ɐ ɡajˈɔlɐ`, t:`la « cage »`},
        {w:`que resistia aos sismos.`, p:`kɨ ʁɨziʃˈtiɐ awʃ ˈsiʒmuʃ`, t:`qui résistait aux séismes`}
      ],
      [
        {w:`Diz-se que Pombal resumiu assim a sua missão:`, p:`ˈdiʃsɨ kɨ põˈbaɫ ʁɨzuˈmiw ɐˈsĩ ɐ ˈsuɐ miˈsɐ̃w`, t:`on dit que Pombal résuma ainsi sa mission`},
        {w:`«Enterrar os mortos e cuidar dos vivos.»`, p:`ẽtɨˈʁaɾ uʒ ˈmɔɾtuz i kujˈdaɾ duʒ ˈvivuʃ`, t:`« enterrer les morts et prendre soin des vivants »`}
      ]
    ],

    vocabulary: [
      {w:`terramoto`, p:`tɛʁɐˈmɔtu`, fr:`tremblement de terre`, b:`terra + moto`, gr:`nom masculin`, br:`terremoto`},
      {w:`missa`, p:`ˈmisɐ`, fr:`messe`, b:`missa`, gr:`nom féminin`},
      {w:`Dia de Todos os Santos`, p:`ˈdiɐ dɨ ˈtoduz uʃ ˈsɐ̃tuʃ`, fr:`la Toussaint (1er novembre), jour férié`, b:`santo`, gr:`nom propre`},
      {w:`tremer`, p:`tɾɨˈmeɾ`, fr:`trembler`, b:`tremer · verbe en -er`, gr:`verbe`},
      {w:`igreja`, p:`iˈɡɾɐʒɐ`, fr:`église`, b:`igreja`, gr:`nom féminin`},
      {w:`aceso`, p:`ɐˈsezu`, fr:`allumé (participe court de acender)`, b:`acender → aceso`, gr:`participe`},
      {w:`desabar`, p:`dɨzɐˈbaɾ`, fr:`s'effondrer, s'écrouler`, b:`desabar · verbe en -ar`, gr:`verbe`},
      {w:`sobrevivente`, p:`sobɾɨviˈvẽtɨ`, fr:`survivant`, b:`sobreviver + -ente`, gr:`nom masculin et féminin`},
      {w:`Terreiro do Paço`, p:`tɨˈʁɐjɾu du ˈpasu`, fr:`grande place sur le Tage (officiellement Praça do Comércio)`, b:`paço = palais`, gr:`nom propre`},
      {w:`recuar`, p:`ʁɨkuˈaɾ`, fr:`reculer, se retirer`, b:`recuar · verbe en -ar`, gr:`verbe`},
      {w:`onda`, p:`ˈõdɐ`, fr:`vague ; onde (radio)`, b:`onda`, gr:`nom féminin`},
      {w:`gigante`, p:`ʒiˈɡɐ̃tɨ`, fr:`géant`, b:`gigante`, gr:`adjectif / nom`},
      {w:`sismo`, p:`ˈsiʒmu`, fr:`séisme`, b:`sismo`, gr:`nom masculin`},
      {w:`provocar`, p:`pɾuvuˈkaɾ`, fr:`provoquer, causer`, b:`provocar · verbe en -ar`, gr:`verbe`},
      {w:`por completo`, p:`puɾ kõˈplɛtu`, fr:`complètement, entièrement`, b:`completo`, gr:`locution adverbiale`},
      {w:`nomear`, p:`numiˈaɾ`, fr:`nommer (à un poste)`, b:`nomear · verbe en -ear (nomeio)`, gr:`verbe`},
      {w:`direito`, p:`diˈɾɐjtu`, fr:`droit (rectiligne) ; o direito = le droit ; à direita = à droite`, b:`direito, direita`, gr:`adjectif`},
      {w:`pombalino`, p:`põbɐˈlinu`, fr:`pombalin : style d'architecture de la Baixa reconstruite`, b:`Pombal + -ino`, gr:`adjectif`},
      {w:`madeira`, p:`mɐˈdɐjɾɐ`, fr:`bois (matériau) ; a Madeira = l'île de Madère`, b:`madeira`, gr:`nom féminin`},
      {w:`gaiola`, p:`ɡajˈɔlɐ`, fr:`cage ; gaiola pombalina = ossature antisismique en bois`, b:`gaiola`, gr:`nom féminin`},
      {w:`resistir a`, p:`ʁɨziʃˈtiɾ ɐ`, fr:`résister à`, b:`resistir · verbe en -ir`, gr:`verbe`},
      {w:`enterrar`, p:`ẽtɨˈʁaɾ`, fr:`enterrer`, b:`enterrar · verbe en -ar`, gr:`verbe`},
      {w:`cuidar de`, p:`kujˈdaɾ dɨ`, fr:`prendre soin de, s'occuper de`, b:`cuidar · verbe en -ar`, gr:`verbe`},
      {w:`vivo`, p:`ˈvivu`, fr:`vivant ; vif (couleur, esprit)`, b:`vivo, viva`, gr:`adjectif`}
    ],

    grammar: {
      key: `mais-que-perf`,
      cat: `Conjugaison`,
      concept: `Le plus-que-parfait simple et composé (fora, tinha sido)`,
      excerpt: [
        `Quase toda a população <mark>fora</mark> à missa. Mas o mar <mark>recuara</mark> de forma estranha.`,
        `O incêndio que o sismo <mark>provocara</mark> durou cinco dias. A Baixa <mark>tinha desaparecido</mark> quase por completo.`,
        `O Marquês de Pombal, que o rei <mark>nomeara</mark> ministro, mandou reconstruir a cidade.`
      ],
      exp: `<p>Le plus-que-parfait exprime une action <b>antérieure</b> à une autre action passée : la mer s'était retirée <i>avant</i> que la vague revienne.</p>
<p>Le portugais a deux formes :</p>
<p>· la forme <b>composée</b> <i lang="pt-PT">tinha</i> + participe, la seule de l'oral : <i lang="pt-PT">tinha desaparecido</i> ;<br>· la forme <b>simple</b>, propre à l'écrit (histoire, presse, littérature) : <i lang="pt-PT">fora</i>, <i lang="pt-PT">recuara</i>, <i lang="pt-PT">provocara</i>.</p>
<p><b>Formation de la forme simple</b> : 3<sup>e</sup> personne du pluriel du passé simple, moins <i lang="pt-PT">-ram</i>, plus <b>-ra</b> : <i lang="pt-PT">recuaram</i> → <i lang="pt-PT">recuara</i>, <i lang="pt-PT">foram</i> → <i lang="pt-PT">fora</i>, <i lang="pt-PT">tiveram</i> → <i lang="pt-PT">tivera</i>.</p>`,
      table: {
        head: [`Infinitif`, `Passé (eles)`, `Forme simple`, `Forme composée`],
        rows: [
          [`ir / ser`, `foram`, `fo<b>ra</b>`, `tinha ido / sido`],
          [`recuar`, `recuaram`, `recua<b>ra</b>`, `tinha recuado`],
          [`provocar`, `provocaram`, `provoca<b>ra</b>`, `tinha provocado`],
          [`nomear`, `nomearam`, `nomea<b>ra</b>`, `tinha nomeado`],
          [`ter`, `tiveram`, `tive<b>ra</b>`, `tinha tido`],
          [`nós (accent)`, `fomos`, `fô<b>ramos</b>, recuá<b>ramos</b>`, `tínhamos ido`]
        ]
      },
      compare: `<p>Le français n'a qu'une forme (« avait provoqué »), qui correspond à <i lang="pt-PT">tinha provocado</i>. La forme simple a une saveur écrite, un peu comme le passé simple français : on la lit dans les journaux et les livres, on la dit rarement.</p>
<p>Elle survit à l'oral dans quelques exclamations : <i lang="pt-PT">Quem me dera!</i> (« si seulement ! »), <i lang="pt-PT">Pudera!</i> (« évidemment ! »), <i lang="pt-PT">Tomara!</i> (« pourvu que ! »).</p>`,
      also: [
        `<b>Mandar + infinitif</b> : <i lang="pt-PT">mandou reconstruir</i> = « il fit reconstruire ».`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">diz-se que</i> = « on dit que ».`,
        `<b>1755</b> : le séisme, suivi d'un tsunami et d'un incendie, fit des dizaines de milliers de morts. Il bouleversa la pensée européenne (Voltaire, <i>Poème sur le désastre de Lisbonne</i>).`
      ]
    }
  };

  /* ─── T6 — As mudanças ───────────────────────── */
  var T6 = {
    id: `b2-6`, level: `B2`,
    title: `As mudanças`,
    titleFr: `Le déménagement`,
    theme: `Logement · couple`,
    sentences: [
      [
        {w:`No sábado, a Marta e o Rui mudam de casa,`, p:`nu ˈsabɐdu ɐ ˈmaɾtɐ i u ˈʁuj ˈmudɐ̃w dɨ ˈkazɐ`, t:`samedi, Marta et Rui déménagent`},
        {w:`e o apartamento está um caos.`, p:`i u ɐpɐɾtɐˈmẽtu ɨʃˈta ũ ˈkawʃ`, t:`et l'appartement est sens dessus dessous`}
      ],
      [
        {w:`— Rui, onde está o berbequim do meu pai?`, p:`ˈʁuj ˈõdɨ ɨʃˈta u bɨɾbɨˈkĩ du ˈmew ˈpaj`, t:`Rui, où est la perceuse de mon père ?`},
        {w:`— Já lho devolvi há uma semana!`, p:`ˈʒa ˈʎu dɨvɔɫˈvi ˈa ˈumɐ sɨˈmɐnɐ`, t:`je la lui ai déjà rendue il y a une semaine !`}
      ],
      [
        {w:`— Devolveste-lho?`, p:`dɨvɔɫˈveʃtɨʎu`, t:`tu la lui as rendue ?`},
        {w:`Ele diz que não o tem.`, p:`ˈelɨ ˈdiʃ kɨ ˈnɐ̃w u ˈtɐ̃j`, t:`il dit qu'il ne l'a pas`}
      ],
      [
        {w:`— Então emprestou-o outra vez ao Tiago.`, p:`ẽˈtɐ̃w ẽpɾɨʃˈtowu ˈotɾɐ ˈveʒ aw tiˈaɡu`, t:`alors il l'a encore prêtée à Tiago`}
      ],
      [
        {w:`— E os livros da Sofia?`, p:`i uʒ ˈlivɾuʒ dɐ suˈfiɐ`, t:`et les livres de Sofia ?`},
        {w:`— Ela pediu-mos ontem;`, p:`ˈɛlɐ pɨˈdiwmuʃ ˈõtɐ̃j`, t:`elle me les a demandés hier`},
        {w:`dou-lhos amanhã.`, p:`ˈdoʎuz ɐmɐˈɲɐ̃`, t:`je les lui donne demain`}
      ],
      [
        {w:`— E as chaves da casa nova?`, p:`i ɐʃ ˈʃavɨʒ dɐ ˈkazɐ ˈnɔvɐ`, t:`et les clés de la nouvelle maison ?`},
        {w:`— O senhorio deu-no-las esta manhã.`, p:`u sɨɲuˈɾiu ˈdewnulɐz ˈɛʃtɐ mɐˈɲɐ̃`, t:`le propriétaire nous les a données ce matin`}
      ],
      [
        {w:`— Mostra-mas!`, p:`ˈmɔʃtɾɐmɐʃ`, t:`montre-les-moi !`},
        {w:`Quero ver se são mesmo as nossas.`, p:`ˈkɛɾu ˈveɾ sɨ ˈsɐ̃w ˈmeʒmu ɐʒ ˈnɔsɐʃ`, t:`je veux voir si ce sont vraiment les nôtres`}
      ],
      [
        {w:`O Rui procura nos bolsos,`, p:`u ˈʁuj pɾɔˈkuɾɐ nuʒ ˈbolsuʃ`, t:`Rui cherche dans ses poches`},
        {w:`depois na mochila…`, p:`dɨˈpojʒ nɐ muˈʃilɐ`, t:`puis dans son sac à dos…`}
      ],
      [
        {w:`— Não me digas que as perdeste!`, p:`ˈnɐ̃w mɨ ˈdiɡɐʃ kɨ ɐʃ pɨɾˈdeʃtɨ`, t:`ne me dis pas que tu les as perdues !`}
      ],
      [
        {w:`— Calma! Estão na porta:`, p:`ˈkaɫmɐ ɨʃˈtɐ̃w nɐ ˈpɔɾtɐ`, t:`du calme ! Elles sont sur la porte`},
        {w:`deixei-as na fechadura.`, p:`dɐjˈʃɐjɐʃ nɐ fɨʃɐˈduɾɐ`, t:`je les ai laissées dans la serrure`}
      ],
      [
        {w:`À noite, a mãe da Marta telefona:`, p:`a ˈnojtɨ ɐ ˈmɐ̃j dɐ ˈmaɾtɐ tɨlɨˈfɔnɐ`, t:`le soir, la mère de Marta appelle`},
        {w:`— Precisam de ajuda?`, p:`pɾɨˈsizɐ̃w dɨ ɐˈʒudɐ`, t:`vous avez besoin d'aide ?`},
        {w:`Posso emprestar-vos a carrinha.`, p:`ˈpɔsu ẽpɾɨʃˈtaɾvuz ɐ kɐˈʁiɲɐ`, t:`je peux vous prêter la camionnette`}
      ],
      [
        {w:`— Empresta-no-la, mãe!`, p:`ẽˈpɾɛʃtɐnulɐ ˈmɐ̃j`, t:`prête-la-nous, maman !`},
        {w:`Salvas-nos a vida!`, p:`ˈsaɫvɐʒnuz ɐ ˈvidɐ`, t:`tu nous sauves la vie !`}
      ]
    ],

    vocabulary: [
      {w:`mudar de casa`, p:`muˈdaɾ dɨ ˈkazɐ`, fr:`déménager ; as mudanças = le déménagement`, b:`mudar`, gr:`expression`},
      {w:`caos`, p:`ˈkawʃ`, fr:`chaos, pagaille`, b:`caos (invariable)`, gr:`nom masculin`},
      {w:`berbequim`, p:`bɨɾbɨˈkĩ`, fr:`perceuse`, b:`berbequim (pl. berbequins)`, gr:`nom masculin`, br:`furadeira`},
      {w:`devolver`, p:`dɨvɔɫˈveɾ`, fr:`rendre, restituer ; renvoyer (un colis)`, b:`devolver · verbe en -er`, gr:`verbe`},
      {w:`emprestar`, p:`ẽpɾɨʃˈtaɾ`, fr:`prêter (≠ pedir emprestado = emprunter)`, b:`emprestar · verbe en -ar`, gr:`verbe`},
      {w:`mochila`, p:`muˈʃilɐ`, fr:`sac à dos ; cartable`, b:`mochila`, gr:`nom féminin`},
      {w:`não me digas`, p:`ˈnɐ̃w mɨ ˈdiɡɐʃ`, fr:`ne me dis pas que… ; sans blague ! (surprise)`, b:`dizer → digas`, gr:`expression`},
      {w:`fechadura`, p:`fɨʃɐˈduɾɐ`, fr:`serrure`, b:`fechar + -dura`, gr:`nom féminin`},
      {w:`carrinha`, p:`kɐˈʁiɲɐ`, fr:`camionnette, fourgonnette ; break (voiture)`, b:`carro + -inha`, gr:`nom féminin`, br:`van, caminhonete`},
      {w:`salvar a vida`, p:`saɫˈvaɾ ɐ ˈvidɐ`, fr:`sauver la vie (aussi au sens figuré : tirer d'affaire)`, b:`salvar`, gr:`expression`}
    ],

    grammar: {
      key: `contraccoes`,
      cat: `Pronoms clitiques`,
      concept: `Les contractions de pronoms : mo, to, lho, no-la`,
      excerpt: [
        `— Já <mark>lho</mark> devolvi há uma semana! — <mark>Devolveste-lho</mark>?`,
        `— Ela <mark>pediu-mos</mark> ontem; <mark>dou-lhos</mark> amanhã. — O senhorio <mark>deu-no-las</mark> esta manhã.`,
        `— <mark>Mostra-mas</mark>! — <mark>Empresta-no-la</mark>, mãe!`
      ],
      exp: `<p>Quand un verbe a deux pronoms, un complément indirect (<i lang="pt-PT">me, te, lhe, nos, vos, lhes</i>) et un complément direct (<i lang="pt-PT">o, a, os, as</i>), ils se <b>soudent</b> en un seul mot. Le complément indirect vient <b>en premier</b>.</p>
<p>· <i lang="pt-PT">me + o</i> → <b>mo</b>, <i lang="pt-PT">te + a</i> → <b>ta</b>, <i lang="pt-PT">lhe(s) + os</i> → <b>lhos</b> ;<br>· avec <i lang="pt-PT">nos</i> et <i lang="pt-PT">vos</i>, le <i lang="pt-PT">-s</i> tombe et <i lang="pt-PT">o</i> devient <i lang="pt-PT">lo</i> : <b>no-lo</b>, <b>vo-la</b>.</p>
<p>La place suit les règles habituelles : après le verbe dans une phrase affirmative (<i lang="pt-PT">dou-lhos</i>), avant avec un mot attracteur (<i lang="pt-PT">já lho devolvi</i>, <i lang="pt-PT">não mo dês</i>).</p>`,
      table: {
        head: [``, `+ o`, `+ a`, `+ os`, `+ as`],
        rows: [
          [`me`, `<b>mo</b>`, `<b>ma</b>`, `<b>mos</b>`, `<b>mas</b>`],
          [`te`, `<b>to</b>`, `<b>ta</b>`, `<b>tos</b>`, `<b>tas</b>`],
          [`lhe / lhes`, `<b>lho</b>`, `<b>lha</b>`, `<b>lhos</b>`, `<b>lhas</b>`],
          [`nos`, `<b>no-lo</b>`, `<b>no-la</b>`, `<b>no-los</b>`, `<b>no-las</b>`],
          [`vos`, `<b>vo-lo</b>`, `<b>vo-la</b>`, `<b>vo-los</b>`, `<b>vo-las</b>`]
        ]
      },
      compare: `<p>Le français a aussi deux pronoms (« je <b>te le</b> rends »), mais il les sépare et change parfois l'ordre (« je <b>le lui</b> rends »). Le portugais garde toujours l'ordre indirect + direct et fusionne : <i lang="pt-PT">devolvi-lho</i>.</p>
<p><b>Lho</b> est ambigu : « le lui » ou « le leur ». Le contexte tranche.</p>
<p>À l'oral, <i lang="pt-PT">mo</i>, <i lang="pt-PT">to</i> et <i lang="pt-PT">lho</i> sont très vivants. <i lang="pt-PT">No-lo</i> et <i lang="pt-PT">vo-lo</i> sonnent soutenus ou plaisants : beaucoup diraient <i lang="pt-PT">empresta-nos a carrinha</i>. Le Brésil n'emploie presque aucune de ces formes.</p>`,
      also: [
        `<b>O → no après -m, -ão, -õe</b> : <i lang="pt-PT">dão-no</i>. <b>O → lo après -r, -s, -z</b> (qui tombent) : <i lang="pt-PT">emprestá-lo</i>, <i lang="pt-PT">fi-lo</i>.`,
        `<b>Emprestou-o</b> : au passé, -ou + o se lit [ow·u].`,
        `<b>Não me digas</b> : impératif négatif = conjonctif présent, avec proclise.`
      ]
    }
  };

  /* ─── T7 — Discurso de inauguração ───────────── */
  var T7 = {
    id: `b2-7`, level: `B2`,
    title: `Discurso de inauguração`,
    titleFr: `Discours d'inauguration`,
    theme: `Ville · politique locale`,
    sentences: [
      [
        {w:`Minhas senhoras e meus senhores,`, p:`ˈmiɲɐʃ sɨˈɲoɾɐz i ˈmewʃ sɨˈɲoɾɨʃ`, t:`mesdames et messieurs`, x:1},
        {w:`caros munícipes:`, p:`ˈkaɾuʒ muˈnisipɨʃ`, t:`chers administrés`}
      ],
      [
        {w:`É com enorme orgulho`, p:`ˈɛ kõ iˈnɔɾmɨ ɔɾˈɡuʎu`, t:`c'est avec une immense fierté`},
        {w:`que inauguramos hoje a nova linha de elétrico`, p:`kɨ inawɡuˈɾɐmuz ˈoʒɨ ɐ ˈnɔvɐ ˈliɲɐ dɨ iˈlɛtɾiku`, t:`que nous inaugurons aujourd'hui la nouvelle ligne de tramway`},
        {w:`entre Alcântara e Belém.`, p:`ˈẽtɾɨ aɫˈkɐ̃tɐɾɐ i bɨˈlɐ̃j`, t:`entre Alcântara et Belém`}
      ],
      [
        {w:`Dir-vos-ei com franqueza:`, p:`ˈdiɾvuzɐj kõ fɾɐ̃ˈkezɐ`, t:`je vous le dirai franchement`},
        {w:`não foi fácil.`, p:`ˈnɐ̃w ˈfoj ˈfasiɫ`, t:`ça n'a pas été facile`}
      ],
      [
        {w:`As obras demoraram mais do que o previsto`, p:`ɐz ˈɔbɾɐʒ dɨmuˈɾaɾɐ̃w ˈmajʒ du kɨ u pɾɨˈviʃtu`, t:`les travaux ont duré plus longtemps que prévu`},
        {w:`e sei que causaram muitos incómodos.`, p:`i ˈsɐj kɨ kawˈzaɾɐ̃w ˈmũjtuz ĩˈkɔmuduʃ`, t:`et je sais qu'ils ont causé beaucoup de désagréments`}
      ],
      [
        {w:`Mas, a partir de amanhã,`, p:`mɐz ɐ pɐɾˈtiɾ dɨ ɐmɐˈɲɐ̃`, t:`mais à partir de demain`},
        {w:`o trânsito reduzir-se-á`, p:`u ˈtɾɐ̃zitu ʁɨduziɾsɨˈa`, t:`la circulation diminuera`},
        {w:`e a qualidade do ar melhorará.`, p:`i ɐ kwɐliˈdadɨ du ˈaɾ mɨʎuɾɐˈɾa`, t:`et la qualité de l'air s'améliorera`}
      ],
      [
        {w:`Os passes mensais`, p:`uʃ ˈpasɨʒ mẽˈsajʃ`, t:`les abonnements mensuels`},
        {w:`manter-se-ão ao mesmo preço.`, p:`mɐ̃tɨɾsiˈɐ̃w aw ˈmeʒmu ˈpɾesu`, t:`resteront au même prix`}
      ],
      [
        {w:`Até ao fim do mandato,`, p:`ɐˈtɛ aw ˈfĩ du mɐ̃ˈdatu`, t:`d'ici la fin du mandat`},
        {w:`construir-se-ão mais vinte quilómetros de ciclovias.`, p:`kõʃtɾuiɾsiˈɐ̃w ˈmajʒ ˈvĩtɨ kiˈlɔmɨtɾuʒ dɨ sikluˈviɐʃ`, t:`on construira vingt kilomètres de pistes cyclables de plus`}
      ],
      [
        {w:`Se me perguntarem se valeu a pena,`, p:`sɨ mɨ pɨɾɡũˈtaɾɐ̃j sɨ vɐˈlew ɐ ˈpenɐ`, t:`si l'on me demande si cela en valait la peine`},
        {w:`responder-lhes-ei que sim.`, p:`ʁɨʃpõdeɾʎɨˈzɐj kɨ ˈsĩ`, t:`je leur répondrai que oui`}
      ],
      [
        {w:`Sem o vosso apoio,`, p:`sɐ̃j u ˈvɔsu ɐˈpoju`, t:`sans votre soutien`},
        {w:`nada disto ter-se-ia feito.`, p:`ˈnadɐ ˈdiʃtu teɾsiˈiɐ ˈfɐjtu`, t:`rien de tout cela n'aurait été fait`}
      ],
      [
        {w:`Agradeço a todos`, p:`ɐɡɾɐˈdesu ɐ ˈtoduʃ`, t:`je remercie tout le monde`},
        {w:`e declaro inaugurada esta linha.`, p:`i dɨˈklaɾu inawɡuˈɾadɐ ˈɛʃtɐ ˈliɲɐ`, t:`et je déclare cette ligne inaugurée`}
      ],
      [
        {w:`No café da esquina, o senhor Joaquim comenta:`, p:`nu kɐˈfɛ dɐ ɨʃˈkinɐ u sɨˈɲoɾ ʒuɐˈkĩ kuˈmẽtɐ`, t:`au café du coin, monsieur Joaquim commente`},
        {w:`— Ele disse «reduzir-se-á»?`, p:`ˈelɨ ˈdisɨ ʁɨduziɾsɨˈa`, t:`il a dit « reduzir-se-á » ?`},
        {w:`Ninguém fala assim!`, p:`nĩˈɡɐ̃j ˈfalɐ ɐˈsĩ`, t:`personne ne parle comme ça !`}
      ],
      [
        {w:`— São coisas de político, homem!`, p:`ˈsɐ̃w ˈkojzɐʒ dɨ puˈlitiku ˈɔmɐ̃j`, t:`c'est du langage de politicien, voyons !`}
      ]
    ],

    vocabulary: [
      {w:`minhas senhoras e meus senhores`, p:`ˈmiɲɐʃ sɨˈɲoɾɐz i ˈmewʃ sɨˈɲoɾɨʃ`, fr:`mesdames et messieurs (ouverture d'un discours)`, b:`senhor`, gr:`formule`},
      {w:`munícipe`, p:`muˈnisipɨ`, fr:`habitant d'une commune, administré`, b:`município`, gr:`nom masculin et féminin`},
      {w:`orgulho`, p:`ɔɾˈɡuʎu`, fr:`fierté ; orgueil`, b:`orgulho ; orgulhoso`, gr:`nom masculin`},
      {w:`inaugurar`, p:`inawɡuˈɾaɾ`, fr:`inaugurer`, b:`inaugurar · verbe en -ar`, gr:`verbe`},
      {w:`franqueza`, p:`fɾɐ̃ˈkezɐ`, fr:`franchise ; com franqueza = franchement`, b:`franco + -eza`, gr:`nom féminin`},
      {w:`o previsto`, p:`u pɾɨˈviʃtu`, fr:`ce qui était prévu ; mais do que o previsto = plus que prévu`, b:`prever → previsto`, gr:`nom masculin`},
      {w:`incómodo`, p:`ĩˈkɔmudu`, fr:`désagrément, gêne ; (adj.) inconfortable`, b:`incómodo`, gr:`nom masculin`, br:`incômodo`},
      {w:`a partir de`, p:`ɐ pɐɾˈtiɾ dɨ`, fr:`à partir de`, b:`partir`, gr:`locution prépositive`},
      {w:`trânsito`, p:`ˈtɾɐ̃zitu`, fr:`circulation, trafic ; embouteillages`, b:`trânsito`, gr:`nom masculin`, ff:`≠ « transit » au sens aéroport : o trânsito = la circulation automobile.`},
      {w:`reduzir`, p:`ʁɨduˈziɾ`, fr:`réduire ; reduzir-se = diminuer`, b:`reduzir · verbe en -ir (reduz)`, gr:`verbe`},
      {w:`melhorar`, p:`mɨʎuˈɾaɾ`, fr:`améliorer ; s'améliorer`, b:`melhor → melhorar`, gr:`verbe`},
      {w:`mensal`, p:`mẽˈsaɫ`, fr:`mensuel`, b:`mensal (pl. mensais)`, gr:`adjectif`},
      {w:`manter-se`, p:`mɐ̃ˈteɾsɨ`, fr:`rester, se maintenir`, b:`manter (conj. comme ter : mantenho, mantém)`, gr:`verbe`},
      {w:`mandato`, p:`mɐ̃ˈdatu`, fr:`mandat (électif)`, b:`mandato`, gr:`nom masculin`},
      {w:`ciclovia`, p:`sikluˈviɐ`, fr:`piste cyclable`, b:`ciclo + via`, gr:`nom féminin`},
      {w:`agradecer`, p:`ɐɡɾɐdɨˈseɾ`, fr:`remercier ; agradecer a alguém = remercier quelqu'un`, b:`agradecer · verbe en -er (agradeço)`, gr:`verbe`},
      {w:`declarar`, p:`dɨklɐˈɾaɾ`, fr:`déclarer`, b:`declarar · verbe en -ar`, gr:`verbe`},
    ],

    grammar: {
      key: `mesoclise`,
      cat: `Pronoms clitiques`,
      concept: `La mésoclise : dir-vos-ei, far-se-ia`,
      excerpt: [
        `<mark>Dir-vos-ei</mark> com franqueza: não foi fácil. O trânsito <mark>reduzir-se-á</mark>.`,
        `Os passes mensais <mark>manter-se-ão</mark> ao mesmo preço. <mark>Construir-se-ão</mark> mais vinte quilómetros de ciclovias.`,
        `<mark>Responder-lhes-ei</mark> que sim. Sem o vosso apoio, nada disto <mark>ter-se-ia</mark> feito.`
      ],
      exp: `<p>Au <b>futur</b> et au <b>conditionnel</b>, le pronom ne peut pas se mettre à la fin du verbe. Il se glisse <b>au milieu</b>, entre l'infinitif et la terminaison : c'est la <b>mésoclise</b>, une particularité unique du portugais européen.</p>
<p><i lang="pt-PT">direi</i> (je dirai) + <i lang="pt-PT">vos</i> → <i lang="pt-PT">dir-<b>vos</b>-ei</i> ; <i lang="pt-PT">reduzirá</i> + <i lang="pt-PT">se</i> → <i lang="pt-PT">reduzir-<b>se</b>-á</i> ; <i lang="pt-PT">teria</i> + <i lang="pt-PT">se</i> → <i lang="pt-PT">ter-<b>se</b>-ia</i>.</p>
<p>Elle s'emploie seulement là où on aurait l'enclise (phrase affirmative, sans mot attracteur). Avec <i lang="pt-PT">não</i>, <i lang="pt-PT">que</i>, <i lang="pt-PT">já</i>…, on revient à la proclise : <i lang="pt-PT">não se reduzirá</i>, <i lang="pt-PT">sei que lhes direi</i>.</p>`,
      table: {
        head: [`Futur / conditionnel`, `+ pronom`, `Mésoclise`],
        rows: [
          [`direi`, `vos`, `dir-<b>vos</b>-ei`],
          [`reduzirá`, `se`, `reduzir-<b>se</b>-á`],
          [`manterão`, `se`, `manter-<b>se</b>-ão`],
          [`responderei`, `lhes`, `responder-<b>lhes</b>-ei`],
          [`teria`, `se`, `ter-<b>se</b>-ia`],
          [`farei`, `o`, `fá-<b>lo</b>-ei (r tombe, o → lo)`],
          [`não + direi`, `vos`, `não <b>vos</b> direi (proclise)`]
        ]
      },
      compare: `<p>Aucun équivalent en français : « je vous dirai » garde le pronom devant.</p>
<p>Dans la vie courante, les Portugais l'évitent presque toujours, avec le futur proche (<i lang="pt-PT">vou dizer-vos</i>, <i lang="pt-PT">o trânsito vai reduzir-se</i>) ou le présent (<i lang="pt-PT">digo-vos</i>). Elle reste vivante à l'écrit, dans la presse, les discours et l'administration : il faut la reconnaître. Le Brésil met le pronom devant (<i lang="pt-BR">se reduzirá</i>).</p>`,
      also: [
        `<b>Se passif</b> : <i lang="pt-PT">construir-se-ão vinte quilómetros</i> = « vingt kilomètres seront construits ». Voir le texte suivant.`,
        `<b>Futur du conjonctif</b> : <i lang="pt-PT">se me perguntarem</i> = « si on me demande ».`,
        `<b>Homem!</b> : interjection familière, adressée même à une femme dans certaines régions, comme « voyons ! ».`
      ]
    }
  };

  /* ─── T8 — A cortiça ─────────────────────────── */
  var T8 = {
    id: `b2-8`, level: `B2`,
    title: `A cortiça, o ouro do Alentejo`,
    titleFr: `Le liège, l'or de l'Alentejo`,
    theme: `Économie · artisanat`,
    sentences: [
      [
        {w:`Portugal é o maior produtor de cortiça do mundo.`, p:`puɾtuˈɡaɫ ˈɛ u mɐjˈɔɾ pɾuduˈtoɾ dɨ kuɾˈtisɐ du ˈmũdu`, t:`le Portugal est le premier producteur de liège au monde`}
      ],
      [
        {w:`A cortiça é retirada do sobreiro`, p:`ɐ kuɾˈtisɐ ˈɛ ʁɨtiˈɾadɐ du suˈbɾɐjɾu`, t:`le liège est prélevé sur le chêne-liège`},
        {w:`sem que a árvore seja cortada.`, p:`sɐ̃j kɨ ɐ ˈaɾvuɾɨ ˈsɐʒɐ kuɾˈtadɐ`, t:`sans que l'arbre soit abattu`}
      ],
      [
        {w:`A primeira extração só é feita`, p:`ɐ pɾiˈmɐjɾɐ ɐjʃtɾaˈsɐ̃w ˈsɔ ˈɛ ˈfɐjtɐ`, t:`la première récolte n'est faite`},
        {w:`quando o sobreiro tem vinte e cinco anos.`, p:`ˈkwɐ̃du u suˈbɾɐjɾu ˈtɐ̃j ˈvĩtɨ i ˈsĩku ˈɐnuʃ`, t:`que lorsque le chêne-liège a vingt-cinq ans`}
      ],
      [
        {w:`Depois, a casca é tirada`, p:`dɨˈpojz ɐ ˈkaʃkɐ ˈɛ tiˈɾadɐ`, t:`ensuite, l'écorce est retirée`},
        {w:`de nove em nove anos,`, p:`dɨ ˈnɔvɨ ɐ̃j ˈnɔvɨ ˈɐnuʃ`, t:`tous les neuf ans`, x:1},
        {w:`sempre no verão.`, p:`ˈsẽpɾɨ nu vɨˈɾɐ̃w`, t:`toujours en été`}
      ],
      [
        {w:`O trabalho é feito à mão`, p:`u tɾɐˈbaʎu ˈɛ ˈfɐjtu a ˈmɐ̃w`, t:`le travail est fait à la main`},
        {w:`por tiradores especializados,`, p:`puɾ tiɾɐˈdoɾɨz ɨʃpɨsjɐliˈzaduʃ`, t:`par des « leveurs » spécialisés`},
        {w:`que usam um pequeno machado.`, p:`kɨ ˈuzɐ̃w ũ pɨˈkenu mɐˈʃadu`, t:`qui utilisent une petite hache`}
      ],
      [
        {w:`Para não se esquecer a data,`, p:`ˈpɐɾɐ ˈnɐ̃w sɨ ɨʃkɛˈseɾ ɐ ˈdatɐ`, t:`pour ne pas oublier la date`},
        {w:`pinta-se no tronco`, p:`ˈpĩtɐsɨ nu ˈtɾõku`, t:`on peint sur le tronc`},
        {w:`o último algarismo do ano.`, p:`u ˈuɫtimu aɫɡɐˈɾiʒmu du ˈɐnu`, t:`le dernier chiffre de l'année`}
      ],
      [
        {w:`As pranchas são deixadas a secar ao ar livre`, p:`ɐʃ ˈpɾɐ̃ʃɐʃ ˈsɐ̃w dɐjˈʃadɐz ɐ sɨˈkaɾ aw ˈaɾ ˈlivɾɨ`, t:`les plaques sont laissées à sécher en plein air`},
        {w:`durante vários meses.`, p:`duˈɾɐ̃tɨ ˈvaɾjuʒ ˈmezɨʃ`, t:`pendant plusieurs mois`}
      ],
      [
        {w:`Em seguida, são fervidas`, p:`ɐ̃j sɨˈɡidɐ ˈsɐ̃w fɨɾˈvidɐʃ`, t:`ensuite, elles sont bouillies`},
        {w:`e transformadas em rolhas.`, p:`i tɾɐ̃ʃfuɾˈmadɐz ɐ̃j ˈʁoʎɐʃ`, t:`et transformées en bouchons`}
      ],
      [
        {w:`Produzem-se milhões de rolhas por dia,`, p:`pɾuˈduzɐ̃jsɨ miˈʎõjʒ dɨ ˈʁoʎɐʃ puɾ ˈdiɐ`, t:`on produit des millions de bouchons par jour`},
        {w:`que são exportadas para o mundo inteiro.`, p:`kɨ ˈsɐ̃w ɐjʃpuɾˈtadɐʃ ˈpɐɾɐ u ˈmũdu ĩˈtɐjɾu`, t:`qui sont exportés dans le monde entier`}
      ],
      [
        {w:`Mas a cortiça não serve só para garrafas:`, p:`mɐz ɐ kuɾˈtisɐ ˈnɐ̃w ˈsɛɾvɨ ˈsɔ ˈpɐɾɐ ɡɐˈʁafɐʃ`, t:`mais le liège ne sert pas qu'aux bouteilles`},
        {w:`usa-se em sapatos, em pavimentos`, p:`ˈuzɐsɨ ɐ̃j sɐˈpatuz ɐ̃j pɐviˈmẽtuʃ`, t:`on l'utilise dans des chaussures, des revêtements de sol`},
        {w:`e até em foguetões espaciais!`, p:`i ɐˈtɛ ɐ̃j fuɡɨˈtõjz ɨʃpɐsiˈajʃ`, t:`et même dans des fusées spatiales !`}
      ],
      [
        {w:`Nas lojas de recordações de Lisboa,`, p:`nɐʒ ˈlɔʒɐʒ dɨ ʁɨkuɾdɐˈsõjʒ dɨ liʒˈboɐ`, t:`dans les boutiques de souvenirs de Lisbonne`},
        {w:`vendem-se malas, carteiras e postais`, p:`ˈvẽdɐ̃jsɨ ˈmalɐʃ kɐɾˈtɐjɾɐz i puʃˈtajʃ`, t:`on vend des sacs, des portefeuilles et des cartes postales`},
        {w:`feitos de cortiça.`, p:`ˈfɐjtuʒ dɨ kuɾˈtisɐ`, t:`en liège`}
      ]
    ],

    vocabulary: [
      {w:`cortiça`, p:`kuɾˈtisɐ`, fr:`liège`, b:`cortiça`, gr:`nom féminin`},
      {w:`retirar`, p:`ʁɨtiˈɾaɾ`, fr:`retirer, prélever`, b:`re- + tirar`, gr:`verbe`},
      {w:`sobreiro`, p:`suˈbɾɐjɾu`, fr:`chêne-liège`, b:`sobro + -eiro`, gr:`nom masculin`},
      {w:`árvore`, p:`ˈaɾvuɾɨ`, fr:`arbre (féminin !)`, b:`árvore`, gr:`nom féminin`},
      {w:`extração`, p:`ɐjʃtɾaˈsɐ̃w`, fr:`extraction ; récolte (du liège)`, b:`extrair + -ção`, gr:`nom féminin`},
      {w:`de nove em nove anos`, p:`dɨ ˈnɔvɨ ɐ̃j ˈnɔvɨ ˈɐnuʃ`, fr:`tous les neuf ans ; de x em x = tous les x`, b:`de… em…`, gr:`locution`},
      {w:`especializado`, p:`ɨʃpɨsjɐliˈzadu`, fr:`spécialisé`, b:`especializar → especializado`, gr:`adjectif`},
      {w:`machado`, p:`mɐˈʃadu`, fr:`hache`, b:`machado`, gr:`nom masculin`},
      {w:`tronco`, p:`ˈtɾõku`, fr:`tronc`, b:`tronco`, gr:`nom masculin`},
      {w:`algarismo`, p:`aɫɡɐˈɾiʒmu`, fr:`chiffre (0 à 9)`, b:`algarismo`, gr:`nom masculin`, ff:`« Chiffre » au sens de 0-9 = algarismo ; « chiffre d'affaires » = volume de negócios.`},
      {w:`prancha`, p:`ˈpɾɐ̃ʃɐ`, fr:`planche, plaque ; prancha de surf`, b:`prancha`, gr:`nom féminin`},
      {w:`secar`, p:`sɨˈkaɾ`, fr:`sécher`, b:`secar · verbe en -ar (sequei)`, gr:`verbe`},
      {w:`ao ar livre`, p:`aw ˈaɾ ˈlivɾɨ`, fr:`en plein air`, b:`ar`, gr:`locution adverbiale`},
      {w:`em seguida`, p:`ɐ̃j sɨˈɡidɐ`, fr:`ensuite, aussitôt après`, b:`seguir`, gr:`locution adverbiale`},
      {w:`transformar`, p:`tɾɐ̃ʃfuɾˈmaɾ`, fr:`transformer`, b:`transformar · verbe en -ar`, gr:`verbe`},
      {w:`rolha`, p:`ˈʁoʎɐ`, fr:`bouchon (de bouteille)`, b:`rolha`, gr:`nom féminin`},
      {w:`exportar`, p:`ɐjʃpuɾˈtaɾ`, fr:`exporter`, b:`exportar · verbe en -ar`, gr:`verbe`},
      {w:`pavimento`, p:`pɐviˈmẽtu`, fr:`revêtement de sol ; chaussée`, b:`pavimento`, gr:`nom masculin`},
      {w:`foguetão`, p:`fuɡɨˈtɐ̃w`, fr:`fusée (spatiale)`, b:`foguete + -ão`, gr:`nom masculin`, br:`foguete`},
      {w:`recordação`, p:`ʁɨkuɾdɐˈsɐ̃w`, fr:`souvenir (objet ou mémoire)`, b:`recordar + -ção`, gr:`nom féminin`},
      {w:`carteira`, p:`kɐɾˈtɐjɾɐ`, fr:`portefeuille ; pupitre (école) ; carteira de ações = portefeuille d'actions`, b:`carta + -eira`, gr:`nom féminin`},
      {w:`postal`, p:`puʃˈtaɫ`, fr:`carte postale`, b:`postal (pl. postais)`, gr:`nom masculin`}
    ],

    grammar: {
      key: `passiva`,
      cat: `Syntaxe avancée`,
      concept: `La voix passive et le se passif`,
      excerpt: [
        `A cortiça <mark>é retirada</mark> do sobreiro sem que a árvore <mark>seja cortada</mark>. O trabalho <mark>é feito</mark> à mão <mark>por</mark> tiradores especializados.`,
        `As pranchas <mark>são deixadas</mark> a secar. Em seguida, <mark>são fervidas</mark> e <mark>transformadas</mark> em rolhas.`,
        `<mark>Produzem-se</mark> milhões de rolhas por dia. <mark>Usa-se</mark> em sapatos. <mark>Vendem-se</mark> malas e postais.`
      ],
      exp: `<p>Pour décrire un processus, le portugais emploie deux passifs :</p>
<p>· le <b>passif avec ser</b> : <i lang="pt-PT">ser</i> + participe accordé (<i lang="pt-PT">a cortiça é retirada</i>, <i lang="pt-PT">as pranchas são deixadas</i>). L'agent est introduit par <b>por</b> (<i lang="pt-PT">por tiradores</i>, <i lang="pt-PT">pelo Governo</i>) ;<br>· le <b>se passif</b> : verbe + <i lang="pt-PT">se</i>, sans agent. Le verbe <b>s'accorde</b> avec la chose : <i lang="pt-PT">vende<b>m</b>-se malas</i>, <i lang="pt-PT">produze<b>m</b>-se milhões</i>.</p>
<p>Si le verbe a une préposition, <i lang="pt-PT">se</i> est <b>impersonnel</b> et reste au singulier : <i lang="pt-PT">precisa-se de empregados</i>, <i lang="pt-PT">fala-se de tudo</i>.</p>`,
      table: {
        head: [`Tournure`, `Exemple`, `En français`],
        rows: [
          [`ser + participe`, `A cortiça é retirada.`, `le liège est prélevé`],
          [`ser + participe + por`, `É feito por tiradores.`, `il est fait par des leveurs`],
          [`se passif (singulier)`, `Pinta-se o último algarismo.`, `on peint le dernier chiffre`],
          [`se passif (pluriel)`, `Vendem-se malas.`, `on vend des sacs`],
          [`se impersonnel + prép.`, `Precisa-se de tiradores.`, `on recherche des leveurs`],
          [`3ᵉ pers. du pluriel`, `Cortaram a árvore.`, `on a abattu l'arbre`]
        ]
      },
      compare: `<p>Le français a un seul passe-partout : <b>« on »</b>. Le portugais choisit entre <i lang="pt-PT">se</i> (<i lang="pt-PT">vendem-se casas</i>), la 3<sup>e</sup> personne du pluriel (<i lang="pt-PT">dizem que</i>) et <i lang="pt-PT">a gente</i> (« on » = nous, familier).</p>
<p>Sur les panneaux, vous verrez souvent <i lang="pt-PT">aluga-se quartos</i>. La norme demande l'accord : <i lang="pt-PT">alugam-se quartos</i>.</p>`,
      also: [
        `<b>Sem que + conjonctif</b> : <i lang="pt-PT">sem que a árvore seja cortada</i>, ici au conjonctif passif.`,
        `<b>Deixar a secar</b> : « laisser sécher ». Le portugais ajoute <i lang="pt-PT">a</i> devant l'infinitif.`,
        `<b>Le montado</b> : les forêts de chênes-lièges de l'Alentejo, protégées par la loi. Abattre un <i lang="pt-PT">sobreiro</i> est interdit sans autorisation.`
      ]
    }
  };

  /* ─── T9 — A entrevista da Inês ──────────────── */
  var T9 = {
    id: `b2-9`, level: `B2`,
    title: `A entrevista da Inês`,
    titleFr: `L'entretien d'Inês`,
    theme: `Travail · récit`,
    sentences: [
      [
        {w:`Ontem, a Inês teve uma entrevista`, p:`ˈõtɐ̃j ɐ iˈneʃ ˈtevɨ ˈumɐ ẽtɾɨˈviʃtɐ`, t:`hier, Inês a eu un entretien`},
        {w:`num atelier de arquitetura do Chiado.`, p:`nũ ɐtɨˈlje dɨ ɐɾkitɛˈtuɾɐ du ʃiˈadu`, t:`dans un cabinet d'architecture du Chiado`}
      ],
      [
        {w:`À noite, a Dona Rosário quis saber tudo.`, p:`a ˈnojtɨ ɐ ˈdonɐ ʁuˈzaɾju ˈkiʃ sɐˈbeɾ ˈtudu`, t:`le soir, Dona Rosário a voulu tout savoir`}
      ],
      [
        {w:`— Então? O que é que te perguntaram?`, p:`ẽˈtɐ̃w u kɨ ˈɛ kɨ tɨ pɨɾɡũˈtaɾɐ̃w`, t:`alors ? Qu'est-ce qu'on t'a demandé ?`}
      ],
      [
        {w:`— A diretora perguntou-me`, p:`ɐ diɾɛˈtoɾɐ pɨɾɡũˈtomɨ`, t:`la directrice m'a demandé`},
        {w:`porque é que eu tinha escolhido Arquitetura`, p:`ˈpuɾkɨ ˈɛ kɨ ˈew ˈtiɲɐ ɨʃkuˈʎidu ɐɾkitɛˈtuɾɐ`, t:`pourquoi j'avais choisi l'architecture`},
        {w:`e se já tinha trabalhado em equipa.`, p:`i sɨ ˈʒa ˈtiɲɐ tɾɐbɐˈʎadu ɐ̃j iˈkipɐ`, t:`et si j'avais déjà travaillé en équipe`}
      ],
      [
        {w:`Também quis saber`, p:`tɐ̃ˈbɐ̃j ˈkiʃ sɐˈbeɾ`, t:`elle a aussi voulu savoir`},
        {w:`onde é que eu me via dali a cinco anos.`, p:`ˈõdɨ ˈɛ kɨ ˈew mɨ ˈviɐ dɐˈli ɐ ˈsĩku ˈɐnuʃ`, t:`où je me voyais cinq ans plus tard`}
      ],
      [
        {w:`— E tu, o que lhe disseste?`, p:`i ˈtu u kɨ ʎɨ diˈseʃtɨ`, t:`et toi, qu'est-ce que tu lui as dit ?`}
      ],
      [
        {w:`— Disse-lhe que o meu sonho era recuperar prédios antigos`, p:`ˈdisɨʎɨ kɨ u ˈmew ˈsoɲu ˈɛɾɐ ʁɨkupɨˈɾaɾ ˈpɾɛdjuz ɐ̃ˈtiɡuʃ`, t:`je lui ai dit que mon rêve était de rénover des immeubles anciens`},
        {w:`em vez de construir novos.`, p:`ɐ̃j ˈveʒ dɨ kõʃtɾuˈiɾ ˈnɔvuʃ`, t:`au lieu d'en construire de nouveaux`}
      ],
      [
        {w:`Expliquei que tinha feito um estágio em Évora`, p:`ɐjʃpliˈkɐj kɨ ˈtiɲɐ ˈfɐjtu ũ ɨʃˈtaʒju ɐ̃j ˈɛvuɾɐ`, t:`j'ai expliqué que j'avais fait un stage à Évora`},
        {w:`e que tinha adorado a experiência.`, p:`i kɨ ˈtiɲɐ ɐduˈɾadu ɐ ɐjʃpɨɾiˈẽsjɐ`, t:`et que j'avais adoré l'expérience`}
      ],
      [
        {w:`No fim, ela disse que me ligaria até sexta-feira`, p:`nu ˈfĩ ˈɛlɐ ˈdisɨ kɨ mɨ liɡɐˈɾiɐ ɐˈtɛ sɐjʃtɐˈfɐjɾɐ`, t:`à la fin, elle a dit qu'elle m'appellerait d'ici vendredi`},
        {w:`e pediu-me que lhe enviasse o portefólio.`, p:`i pɨˈdiwmɨ kɨ ʎɨ ẽviˈasɨ u pɔɾtɨˈfɔlju`, t:`et m'a demandé de lui envoyer mon portfolio`}
      ],
      [
        {w:`— E o ordenado? Perguntaste?`, p:`i u ɔɾdɨˈnadu pɨɾɡũˈtaʃtɨ`, t:`et le salaire ? Tu as demandé ?`}
      ],
      [
        {w:`— Claro que não!`, p:`ˈklaɾu kɨ ˈnɐ̃w`, t:`bien sûr que non !`},
        {w:`A minha mãe sempre me disse`, p:`ɐ ˈmiɲɐ ˈmɐ̃j ˈsẽpɾɨ mɨ ˈdisɨ`, t:`ma mère m'a toujours dit`},
        {w:`que não se fala de dinheiro na primeira entrevista.`, p:`kɨ ˈnɐ̃w sɨ ˈfalɐ dɨ diˈɲɐjɾu nɐ pɾiˈmɐjɾɐ ẽtɾɨˈviʃtɐ`, t:`qu'on ne parle pas d'argent au premier entretien`}
      ],
      [
        {w:`Nesse momento, o telemóvel tocou.`, p:`ˈnesɨ muˈmẽtu u tɛlɛˈmɔvɛɫ tuˈko`, t:`à ce moment-là, le portable a sonné`},
        {w:`Era a diretora:`, p:`ˈɛɾɐ ɐ diɾɛˈtoɾɐ`, t:`c'était la directrice`},
        {w:`queria que a Inês começasse na segunda-feira!`, p:`kɨˈɾiɐ kɨ ɐ iˈneʃ kumɨˈsasɨ nɐ sɨɡũdɐˈfɐjɾɐ`, t:`elle voulait qu'Inês commence lundi !`}
      ]
    ],

    vocabulary: [
      {w:`atelier`, p:`ɐtɨˈlje`, fr:`atelier ; cabinet (d'architecte)`, b:`atelier (du français)`, gr:`nom masculin`},
      {w:`quis saber`, p:`ˈkiʃ sɐˈbeɾ`, fr:`a voulu savoir (querer au passé : quis, quiseste, quis)`, b:`querer → quis`, gr:`expression`},
      {w:`escolher`, p:`ɨʃkuˈʎeɾ`, fr:`choisir`, b:`escolher · verbe en -er`, gr:`verbe`},
      {w:`em equipa`, p:`ɐ̃j iˈkipɐ`, fr:`en équipe`, b:`equipa`, gr:`locution`},
      {w:`dali a`, p:`dɐˈli ɐ`, fr:`… plus tard (dans un récit) ; daqui a = dans (à partir de maintenant)`, b:`de + ali`, gr:`locution`},
      {w:`sonho`, p:`ˈsoɲu`, fr:`rêve`, b:`sonhar → sonho`, gr:`nom masculin`},
      {w:`recuperar`, p:`ʁɨkupɨˈɾaɾ`, fr:`récupérer ; rénover, réhabiliter (un bâtiment)`, b:`recuperar · verbe en -ar`, gr:`verbe`},
      {w:`em vez de`, p:`ɐ̃j ˈveʒ dɨ`, fr:`au lieu de`, b:`vez`, gr:`locution prépositive`},
      {w:`estágio`, p:`ɨʃˈtaʒju`, fr:`stage (en entreprise)`, b:`estágio ; estagiário = stagiaire`, gr:`nom masculin`},
      {w:`experiência`, p:`ɐjʃpɨɾiˈẽsjɐ`, fr:`expérience (vécue ou scientifique)`, b:`experiência`, gr:`nom féminin`},
      {w:`portefólio`, p:`pɔɾtɨˈfɔlju`, fr:`portfolio, book`, b:`portefólio`, gr:`nom masculin`, br:`portfólio`},
      {w:`ordenado`, p:`ɔɾdɨˈnadu`, fr:`salaire (mensuel)`, b:`ordenado`, gr:`nom masculin`, ff:`O ordenado = le salaire, rien à voir avec « ordonné » (arrumado).`},
      {w:`claro que não`, p:`ˈklaɾu kɨ ˈnɐ̃w`, fr:`bien sûr que non ; claro que sim = bien sûr`, b:`claro`, gr:`expression`},
    ],

    grammar: {
      key: `indireto`,
      cat: `Syntaxe avancée`,
      concept: `Le discours indirect : disse que tinha, perguntou se`,
      excerpt: [
        `A diretora <mark>perguntou-me porque é que</mark> eu <mark>tinha escolhido</mark> Arquitetura e <mark>se</mark> já <mark>tinha trabalhado</mark> em equipa.`,
        `<mark>Disse-lhe que</mark> o meu sonho <mark>era</mark> recuperar prédios antigos. Ela disse que me <mark>ligaria</mark>.`,
        `<mark>Pediu-me que</mark> lhe <mark>enviasse</mark> o portefólio. <mark>Queria que</mark> a Inês <mark>começasse</mark> na segunda-feira.`
      ],
      exp: `<p>Pour rapporter des paroles avec un verbe <b>au passé</b> (<i lang="pt-PT">disse</i>, <i lang="pt-PT">perguntou</i>, <i lang="pt-PT">pediu</i>), on décale les temps d'un cran vers le passé, comme en français :</p>
<p>· présent → <b>imparfait</b> : « o meu sonho é » → <i lang="pt-PT">disse que o meu sonho era</i> ;<br>· passé → <b>plus-que-parfait</b> : « porque escolheu? » → <i lang="pt-PT">perguntou porque tinha escolhido</i> ;<br>· futur → <b>conditionnel</b> : « ligo-lhe / ligarei » → <i lang="pt-PT">disse que ligaria</i> ;<br>· impératif → <b>imparfait du conjonctif</b> : « envie-me o portefólio » → <i lang="pt-PT">pediu que enviasse</i>.</p>
<p>Une question fermée s'introduit par <b>se</b> ; une question ouverte garde son mot interrogatif (<i lang="pt-PT">porque é que</i>, <i lang="pt-PT">onde é que</i>).</p>`,
      table: {
        head: [`Paroles directes`, `Discours indirect (au passé)`],
        rows: [
          [`«Porque escolheu Arquitetura?»`, `Perguntou porque é que eu <b>tinha escolhido</b> Arquitetura.`],
          [`«Já trabalhou em equipa?»`, `Perguntou <b>se</b> já <b>tinha trabalhado</b> em equipa.`],
          [`«Onde se vê daqui a cinco anos?»`, `Quis saber onde me <b>via dali</b> a cinco anos.`],
          [`«O meu sonho é recuperar prédios.»`, `Disse que o meu sonho <b>era</b> recuperar prédios.`],
          [`«Ligo-lhe até sexta.»`, `Disse que me <b>ligaria</b> até sexta.`],
          [`«Envie-me o portefólio.»`, `Pediu-me que lhe <b>enviasse</b> o portefólio.`]
        ]
      },
      compare: `<p>Le mécanisme est presque identique en français (« elle m'a demandé si j'<b>avais</b> travaillé… »). Deux différences : l'impératif rapporté passe au <b>conjonctif</b> (<i lang="pt-PT">pediu que enviasse</i>), là où le français dit plutôt « de + infinitif » ; et les repères changent : <i lang="pt-PT">aqui</i> → <i lang="pt-PT">ali</i>, <i lang="pt-PT">hoje</i> → <i lang="pt-PT">naquele dia</i>, <i lang="pt-PT">amanhã</i> → <i lang="pt-PT">no dia seguinte</i>, <i lang="pt-PT">daqui a</i> → <i lang="pt-PT">dali a</i>.</p>`,
      also: [
        `<b>É que</b> : <i lang="pt-PT">o que é que te perguntaram?</i>, <i lang="pt-PT">onde é que</i>… L'oral portugais ajoute presque toujours <i lang="pt-PT">é que</i> après le mot interrogatif.`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">não se fala de dinheiro</i> = « on ne parle pas d'argent ».`,
        `<b>Chiado</b> : quartier élégant de Lisbonne, reconstruit par l'architecte Álvaro Siza après l'incendie de 1988.`
      ]
    }
  };

  /* ─── T10 — A carta da avó ───────────────────── */
  var T10 = {
    id: `b2-10`, level: `B2`,
    title: `A carta da avó`,
    titleFr: `La lettre de la grand-mère`,
    theme: `Famille · mémoire`,
    sentences: [
      [
        {w:`Ao arrumar a casa da avó Rosa,`, p:`aw ɐʁuˈmaɾ ɐ ˈkazɐ dɐ ɐˈvɔ ˈʁɔzɐ`, t:`en rangeant la maison de grand-mère Rosa`},
        {w:`a Marta encontrou uma carta`, p:`ɐ ˈmaɾtɐ ẽkõˈtɾo ˈumɐ ˈkaɾtɐ`, t:`Marta a trouvé une lettre`},
        {w:`com o nome dela no envelope.`, p:`kõ u ˈnomɨ ˈdɛlɐ nu ẽvɨˈlɔpɨ`, t:`avec son nom sur l'enveloppe`}
      ],
      [
        {w:`Fora escrita no dia em que ela nasceu.`, p:`ˈfoɾɐ ɨʃˈkɾitɐ nu ˈdiɐ ɐ̃j kɨ ˈɛlɐ nɐʃˈsew`, t:`elle avait été écrite le jour de sa naissance`}
      ],
      [
        {w:`«Querida neta,`, p:`kɨˈɾidɐ ˈnɛtɐ`, t:`« ma chère petite-fille`},
        {w:`espero que, quando leres estas linhas,`, p:`ɨʃˈpɛɾu kɨ ˈkwɐ̃du ˈleɾɨz ˈɛʃtɐʒ ˈliɲɐʃ`, t:`j'espère que, quand tu liras ces lignes,`},
        {w:`sejas uma mulher feliz.`, p:`ˈsɐʒɐz ˈumɐ muˈʎɛɾ fɨˈliʃ`, t:`tu seras une femme heureuse`}
      ],
      [
        {w:`Hoje és tão pequenina`, p:`ˈoʒɨ ˈɛʃ ˈtɐ̃w pɨkɨˈninɐ`, t:`aujourd'hui tu es si petite`},
        {w:`que tenho medo que o vento te leve.`, p:`kɨ ˈtɐɲu ˈmedu kɨ u ˈvẽtu tɨ ˈlɛvɨ`, t:`que j'ai peur que le vent t'emporte`}
      ],
      [
        {w:`Gostaria que soubesses`, p:`ɡuʃtɐˈɾiɐ kɨ soˈbɛsɨʃ`, t:`j'aimerais que tu saches`},
        {w:`que a tua avó nunca foi rica,`, p:`kɨ ɐ ˈtuɐ ɐˈvɔ ˈnũkɐ ˈfoj ˈʁikɐ`, t:`que ta grand-mère n'a jamais été riche`},
        {w:`mas nunca deixou de sorrir.`, p:`mɐʒ ˈnũkɐ dɐjˈʃo dɨ suˈʁiɾ`, t:`mais n'a jamais cessé de sourire`}
      ],
      [
        {w:`Pedi aos teus pais que te dessem o meu anel`, p:`pɨˈdi awʃ ˈtewʃ ˈpajʃ kɨ tɨ ˈdɛsɐ̃j u ˈmew ɐˈnɛɫ`, t:`j'ai demandé à tes parents de te donner ma bague`},
        {w:`quando fizesses dezoito anos.`, p:`ˈkwɐ̃du fiˈzɛsɨʒ dɨˈzɔjtu ˈɐnuʃ`, t:`quand tu aurais dix-huit ans`}
      ],
      [
        {w:`Se um dia te sentires perdida,`, p:`sɨ ũ ˈdiɐ tɨ sẽˈtiɾɨʃ pɨɾˈdidɐ`, t:`si un jour tu te sens perdue`},
        {w:`volta à aldeia`, p:`ˈvɔɫtɐ a aɫˈdɐjɐ`, t:`reviens au village`},
        {w:`e senta-te debaixo da figueira.`, p:`i ˈsẽtɐtɨ dɨˈbajʃu dɐ fiˈɡɐjɾɐ`, t:`et assieds-toi sous le figuier`}
      ],
      [
        {w:`É lá que quero que te lembres de mim.»`, p:`ˈɛ ˈla kɨ ˈkɛɾu kɨ tɨ ˈlẽbɾɨʒ dɨ ˈmĩ`, t:`c'est là que je veux que tu te souviennes de moi. »`}
      ],
      [
        {w:`A Marta olhou para a mão:`, p:`ɐ ˈmaɾtɐ oˈʎo ˈpɐɾɐ ɐ ˈmɐ̃w`, t:`Marta a regardé sa main`},
        {w:`usava o anel há doze anos`, p:`uˈzavɐ u ɐˈnɛɫ ˈa ˈdozɨ ˈɐnuʃ`, t:`elle portait la bague depuis douze ans`},
        {w:`sem saber de onde vinha.`, p:`sɐ̃j sɐˈbeɾ dɨ ˈõdɨ ˈviɲɐ`, t:`sans savoir d'où elle venait`}
      ],
      [
        {w:`Ligou à mãe, a chorar:`, p:`liˈɡo a ˈmɐ̃j ɐ ʃuˈɾaɾ`, t:`elle a appelé sa mère, en pleurant`},
        {w:`— Porque é que nunca me disseste?`, p:`ˈpuɾkɨ ˈɛ kɨ ˈnũkɐ mɨ diˈseʃtɨ`, t:`pourquoi tu ne me l'as jamais dit ?`}
      ],
      [
        {w:`— A avó pediu-nos que guardássemos segredo`, p:`ɐ ɐˈvɔ pɨˈdiwnuʃ kɨ ɡwɐɾˈdasɨmuʒ sɨˈɡɾedu`, t:`grand-mère nous a demandé de garder le secret`},
        {w:`até que encontrasses a carta sozinha.`, p:`ɐˈtɛ kɨ ẽkõˈtɾasɨz ɐ ˈkaɾtɐ sɔˈziɲɐ`, t:`jusqu'à ce que tu trouves la lettre toute seule`}
      ]
    ],

    vocabulary: [
      {w:`ao arrumar`, p:`aw ɐʁuˈmaɾ`, fr:`en rangeant ; ao + infinitif = en + participe présent`, b:`a + o`, gr:`construction`},
      {w:`envelope`, p:`ẽvɨˈlɔpɨ`, fr:`enveloppe (masculin !)`, b:`envelope`, gr:`nom masculin`},
      {w:`neta`, p:`ˈnɛtɐ`, fr:`petite-fille ; neto = petit-fils`, b:`neto, neta`, gr:`nom féminin`},
      {w:`pequenino`, p:`pɨkɨˈninu`, fr:`tout petit (diminutif affectueux)`, b:`pequeno + -ino`, gr:`adjectif`},
      {w:`gostaria que`, p:`ɡuʃtɐˈɾiɐ kɨ`, fr:`j'aimerais que (+ imparfait du conjonctif)`, b:`gostar → gostaria`, gr:`construction`},
      {w:`anel`, p:`ɐˈnɛɫ`, fr:`bague, anneau`, b:`anel (pl. anéis)`, gr:`nom masculin`},
      {w:`sentir-se`, p:`sẽˈtiɾsɨ`, fr:`se sentir`, b:`sentir (sinto, sentes)`, gr:`verbe pronominal`},
      {w:`figueira`, p:`fiˈɡɐjɾɐ`, fr:`figuier ; figo = figue`, b:`figo + -eira`, gr:`nom féminin`},
      {w:`chorar`, p:`ʃuˈɾaɾ`, fr:`pleurer`, b:`chorar · verbe en -ar`, gr:`verbe`},
      {w:`guardar segredo`, p:`ɡwɐɾˈdaɾ sɨˈɡɾedu`, fr:`garder le secret`, b:`guardar ; segredo`, gr:`expression`},
    ],

    grammar: {
      key: `concordancia`,
      cat: `Syntaxe avancée`,
      concept: `La concordance des temps au conjonctif`,
      excerpt: [
        `<mark>Espero que</mark> […] <mark>sejas</mark> uma mulher feliz. <mark>Tenho medo que</mark> o vento te <mark>leve</mark>. <mark>Quero que</mark> te <mark>lembres</mark> de mim.`,
        `<mark>Gostaria que soubesses</mark>… <mark>Pedi</mark> aos teus pais <mark>que</mark> te <mark>dessem</mark> o meu anel.`,
        `A avó <mark>pediu-nos que guardássemos</mark> segredo <mark>até que encontrasses</mark> a carta.`
      ],
      exp: `<p>Le temps du conjonctif dépend du temps du <b>verbe principal</b> :</p>
<p>· verbe principal au <b>présent</b>, au <b>futur</b> ou à l'<b>impératif</b> → <b>présent du conjonctif</b> : <i lang="pt-PT">espero que sejas</i>, <i lang="pt-PT">quero que te lembres</i> ;<br>· verbe principal au <b>passé</b> (passé simple, imparfait, plus-que-parfait) ou au <b>conditionnel</b> → <b>imparfait du conjonctif</b> : <i lang="pt-PT">pedi que dessem</i>, <i lang="pt-PT">gostaria que soubesses</i>.</p>
<p>La règle vaut aussi pour les conjonctions : <i lang="pt-PT">até que encontres</i> (aujourd'hui) / <i lang="pt-PT">pediu… até que encontrasses</i> (au passé).</p>`,
      table: {
        head: [`Verbe principal`, `Conjonctif`, `Exemple`],
        rows: [
          [`présent`, `présent`, `Espero que sejas feliz.`],
          [`impératif`, `présent`, `Pede-lhes que te deem o anel.`],
          [`futur`, `présent`, `Pedirei que te deem o anel.`],
          [`passé simple`, `imparfait`, `Pedi que te dessem o anel.`],
          [`imparfait`, `imparfait`, `Pedia que guardassem segredo.`],
          [`conditionnel`, `imparfait`, `Gostaria que soubesses.`]
        ]
      },
      compare: `<p>Le français courant ne fait plus cette concordance : il garde le subjonctif présent partout (« j'aimerais que tu <b>saches</b> », « elle a demandé qu'on <b>garde</b> le secret »). En portugais, elle est <b>obligatoire</b>, à l'écrit comme à l'oral : <i lang="pt-PT">gostaria que soubesses</i>, jamais « gostaria que saibas ».</p>
<p>Repère simple : si on pouvait mettre « fût » en français littéraire, le portugais met l'imparfait du conjonctif.</p>`,
      also: [
        `<b>Ao + infinitif</b> : <i lang="pt-PT">ao arrumar</i> = « en rangeant ». Tournure écrite très fréquente.`,
        `<b>Futur du conjonctif</b> : <i lang="pt-PT">quando leres</i>, <i lang="pt-PT">se te sentires</i>. La grand-mère imagine l'avenir.`,
        `<b>Há + durée</b> à l'imparfait : <i lang="pt-PT">usava o anel há doze anos</i> = « elle portait la bague depuis douze ans ».`
      ]
    }
  };

  /* ─── T11 — Livro de Reclamações ─────────────── */
  var T11 = {
    id: `b2-11`, level: `B2`,
    title: `Livro de Reclamações`,
    titleFr: `Lettre de réclamation`,
    theme: `Voyage · écrit formel`,
    sentences: [
      [
        {w:`Excelentíssimos Senhores,`, p:`ɐjʃsɨlẽˈtisimuʃ sɨˈɲoɾɨʃ`, t:`Madame, Monsieur,`, x:1}
      ],
      [
        {w:`venho por este meio apresentar uma reclamação`, p:`ˈvɐɲu puɾ ˈeʃtɨ ˈmɐju ɐpɾɨzẽˈtaɾ ˈumɐ ʁɨklɐmɐˈsɐ̃w`, t:`je me permets par la présente de déposer une réclamation`},
        {w:`sobre o voo de Paris para Lisboa`, p:`ˈsobɾɨ u ˈvou dɨ pɐˈɾiʃ ˈpɐɾɐ liʒˈboɐ`, t:`concernant le vol Paris-Lisbonne`},
        {w:`do passado dia doze.`, p:`du pɐˈsadu ˈdiɐ ˈdozɨ`, t:`du douze de ce mois`}
      ],
      [
        {w:`Lamento que a minha mala tenha desaparecido`, p:`lɐˈmẽtu kɨ ɐ ˈmiɲɐ ˈmalɐ ˈtɐɲɐ dɨzɐpɐɾɨˈsidu`, t:`je regrette que ma valise ait disparu`},
        {w:`e que ninguém me tenha dado uma explicação.`, p:`i kɨ nĩˈɡɐ̃j mɨ ˈtɐɲɐ ˈdadu ˈumɐ ɐjʃplikɐˈsɐ̃w`, t:`et que personne ne m'ait donné d'explication`}
      ],
      [
        {w:`Embora tenha esperado duas horas no balcão,`, p:`ẽˈbɔɾɐ ˈtɐɲɐ ɨʃpɨˈɾadu ˈduɐz ˈɔɾɐʒ nu baɫˈkɐ̃w`, t:`bien que j'aie attendu deux heures au guichet`},
        {w:`não recebi qualquer informação.`, p:`ˈnɐ̃w ʁɨsɨˈbi kwaɫˈkɛɾ ĩfuɾmɐˈsɐ̃w`, t:`je n'ai reçu aucune information`}
      ],
      [
        {w:`Custa-me a crer que a companhia tenha perdido`, p:`ˈkuʃtɐmɨ ɐ ˈkɾeɾ kɨ ɐ kõpɐˈɲiɐ ˈtɐɲɐ pɨɾˈdidu`, t:`j'ai du mal à croire que la compagnie ait perdu`},
        {w:`uma mala com etiqueta prioritária.`, p:`ˈumɐ ˈmalɐ kõ itiˈketɐ pɾiuɾiˈtaɾjɐ`, t:`une valise munie d'une étiquette prioritaire`}
      ],
      [
        {w:`Talvez tenha sido enviada por engano para outro destino,`, p:`taɫˈveʃ ˈtɐɲɐ ˈsidu ẽviˈadɐ puɾ ẽˈɡɐnu ˈpɐɾɐ ˈotɾu dɨʃˈtinu`, t:`peut-être a-t-elle été envoyée par erreur vers une autre destination`},
        {w:`mas isso não justifica o silêncio.`, p:`mɐz ˈisu ˈnɐ̃w ʒuʃtiˈfikɐ u siˈlẽsju`, t:`mais cela ne justifie pas le silence`}
      ],
      [
        {w:`Caso já a tenham encontrado,`, p:`ˈkazu ˈʒa ɐ ˈtɐɲɐ̃w ẽkõˈtɾadu`, t:`si vous l'avez déjà retrouvée`},
        {w:`agradeço que ma entreguem em casa`, p:`ɐɡɾɐˈdesu kɨ mɐ ẽˈtɾɛɡɐ̃j ɐ̃j ˈkazɐ`, t:`je vous saurais gré de me la livrer à domicile`},
        {w:`com a maior brevidade.`, p:`kõ ɐ mɐjˈɔɾ bɾɨviˈdadɨ`, t:`dans les meilleurs délais`, x:1}
      ],
      [
        {w:`Solicito ainda o reembolso das despesas`, p:`suliˈsitu ɐˈĩdɐ u ʁiẽˈbolsu dɐʒ dɨʃˈpezɐʃ`, t:`je demande également le remboursement des frais`},
        {w:`com roupa e produtos de higiene.`, p:`kõ ˈʁopɐ i pɾuˈdutuʒ dɨ iʒiˈɛnɨ`, t:`engagés en vêtements et produits d'hygiène`}
      ],
      [
        {w:`Espero que, quando receberem esta carta,`, p:`ɨʃˈpɛɾu kɨ ˈkwɐ̃du ʁɨsɨˈbeɾɐ̃j ˈɛʃtɐ ˈkaɾtɐ`, t:`j'espère que, lorsque vous recevrez cette lettre,`},
        {w:`o problema já tenha sido resolvido.`, p:`u pɾuˈblemɐ ˈʒa ˈtɐɲɐ ˈsidu ʁɨzɔɫˈvidu`, t:`le problème aura déjà été résolu`}
      ],
      [
        {w:`Com os melhores cumprimentos,`, p:`kõ uʒ mɨˈʎɔɾɨʃ kũpɾiˈmẽtuʃ`, t:`veuillez agréer mes salutations distinguées`, x:1},
        {w:`Sofia Carvalho`, p:`suˈfiɐ kɐɾˈvaʎu`, t:`Sofia Carvalho`}
      ],
      [
        {w:`Três dias depois, a mala apareceu:`, p:`ˈtɾeʒ ˈdiɐʒ dɨˈpojz ɐ ˈmalɐ ɐpɐɾɨˈsew`, t:`trois jours plus tard, la valise est réapparue`},
        {w:`tinha passado férias nas Canárias!`, p:`ˈtiɲɐ pɐˈsadu ˈfɛɾjɐʒ nɐʃ kɐˈnaɾjɐʃ`, t:`elle avait passé des vacances aux Canaries !`}
      ]
    ],

    vocabulary: [
      {w:`Livro de Reclamações`, p:`ˈlivɾu dɨ ʁɨklɐmɐˈsõjʃ`, fr:`registre officiel des réclamations, obligatoire dans tout commerce (papier ou en ligne)`, b:`reclamação`, gr:`nom propre`},
      {w:`Excelentíssimos Senhores`, p:`ɐjʃsɨlẽˈtisimuʃ sɨˈɲoɾɨʃ`, fr:`Madame, Monsieur (formule d'appel d'une lettre officielle ; abrégé Exmos. Senhores)`, b:`excelente + -íssimo`, gr:`formule`},
      {w:`por este meio`, p:`puɾ ˈeʃtɨ ˈmɐju`, fr:`par la présente (lettre, courriel)`, b:`meio`, gr:`formule`},
      {w:`reclamação`, p:`ʁɨklɐmɐˈsɐ̃w`, fr:`réclamation, plainte (de client)`, b:`reclamar + -ção`, gr:`nom féminin`, ff:`Reclamar = se plaindre, protester. « Réclamer » (exiger) se dit plutôt exigir.`},
      {w:`lamentar que`, p:`lɐmẽˈtaɾ kɨ`, fr:`regretter que (+ conjonctif)`, b:`lamentar · verbe en -ar`, gr:`construction`},
      {w:`explicação`, p:`ɐjʃplikɐˈsɐ̃w`, fr:`explication`, b:`explicar + -ção`, gr:`nom féminin`},
      {w:`custar a crer`, p:`kuʃˈtaɾ ɐ ˈkɾeɾ`, fr:`avoir du mal à croire ; custa-me = j'ai du mal`, b:`custar ; crer`, gr:`expression`},
      {w:`companhia aérea`, p:`kõpɐˈɲiɐ ɐˈɛɾjɐ`, fr:`compagnie aérienne`, b:`companhia`, gr:`nom féminin`},
      {w:`etiqueta`, p:`itiˈketɐ`, fr:`étiquette ; aussi : savoir-vivre`, b:`etiqueta`, gr:`nom féminin`},
      {w:`prioritário`, p:`pɾiuɾiˈtaɾju`, fr:`prioritaire`, b:`prioridade`, gr:`adjectif`},
      {w:`por engano`, p:`puɾ ẽˈɡɐnu`, fr:`par erreur`, b:`engano = erreur`, gr:`locution adverbiale`},
      {w:`destino`, p:`dɨʃˈtinu`, fr:`destination ; destin`, b:`destino`, gr:`nom masculin`},
      {w:`justificar`, p:`ʒuʃtifiˈkaɾ`, fr:`justifier`, b:`justificar · verbe en -ar`, gr:`verbe`},
      {w:`silêncio`, p:`siˈlẽsju`, fr:`silence`, b:`silêncio`, gr:`nom masculin`},
      {w:`agradeço que`, p:`ɐɡɾɐˈdesu kɨ`, fr:`je vous saurais gré de, merci de (+ conjonctif ; écrit formel)`, b:`agradecer`, gr:`formule`},
      {w:`com a maior brevidade`, p:`kõ ɐ mɐjˈɔɾ bɾɨviˈdadɨ`, fr:`dans les meilleurs délais`, b:`breve + -idade`, gr:`formule`},
      {w:`solicitar`, p:`sulisiˈtaɾ`, fr:`demander, solliciter (registre formel)`, b:`solicitar · verbe en -ar`, gr:`verbe`},
      {w:`reembolso`, p:`ʁiẽˈbolsu`, fr:`remboursement ; reembolsar = rembourser`, b:`reembolso`, gr:`nom masculin`},
      {w:`despesa`, p:`dɨʃˈpezɐ`, fr:`dépense, frais`, b:`despesa`, gr:`nom féminin`},
      {w:`higiene`, p:`iʒiˈɛnɨ`, fr:`hygiène`, b:`higiene`, gr:`nom féminin`},
      {w:`resolver`, p:`ʁɨzɔɫˈveɾ`, fr:`résoudre, régler`, b:`resolver · verbe en -er`, gr:`verbe`},
      {w:`com os melhores cumprimentos`, p:`kõ uʒ mɨˈʎɔɾɨʃ kũpɾiˈmẽtuʃ`, fr:`formule de politesse finale (≈ « cordialement », « salutations distinguées »)`, b:`cumprimento`, gr:`formule`}
    ],

    grammar: {
      key: `conj-perfeito`,
      cat: `Conjugaison`,
      concept: `Le passé du conjonctif : lamento que tenha acontecido`,
      excerpt: [
        `<mark>Lamento que</mark> a minha mala <mark>tenha desaparecido</mark> e que ninguém me <mark>tenha dado</mark> uma explicação.`,
        `<mark>Embora tenha esperado</mark> duas horas… <mark>Custa-me a crer que</mark> a companhia <mark>tenha perdido</mark> uma mala.`,
        `<mark>Talvez tenha sido</mark> enviada por engano. <mark>Espero que</mark> o problema já <mark>tenha sido resolvido</mark>.`
      ],
      exp: `<p>Le <b>pretérito perfeito do conjuntivo</b> se forme avec <b>tenha</b> (présent du conjonctif de <i lang="pt-PT">ter</i>) + participe : <i lang="pt-PT">tenha desaparecido</i>, <i lang="pt-PT">tenham encontrado</i>.</p>
<p>Il s'emploie quand le verbe principal est au <b>présent</b> et que l'action exprimée est <b>déjà accomplie</b> :</p>
<p>· après un sentiment ou un doute : <i lang="pt-PT">lamento que</i>, <i lang="pt-PT">custa-me a crer que</i>, <i lang="pt-PT">não acredito que</i> ;<br>· après <i lang="pt-PT">embora</i>, <i lang="pt-PT">talvez</i>, <i lang="pt-PT">caso</i> ;<br>· pour une action qui sera terminée à un moment futur : <i lang="pt-PT">espero que, quando receberem, já tenha sido resolvido</i>.</p>`,
      table: {
        head: [`Personne`, `ter (conj.)`, `+ participe`],
        rows: [
          [`eu`, `tenha`, `tenha esperado`],
          [`tu`, `tenhas`, `tenhas perdido`],
          [`ele / ela / você`, `tenha`, `tenha desaparecido`],
          [`nós`, `tenhamos`, `tenhamos chegado`],
          [`eles / vocês`, `tenham`, `tenham encontrado`],
          [`passif`, `tenha sido`, `tenha sido resolvido / enviada`]
        ]
      },
      compare: `<p>Le français a exactement le même temps : le <b>subjonctif passé</b> (« je regrette que ma valise <b>ait disparu</b> »). La correspondance est directe : <i lang="pt-PT">tenha</i> = « ait ».</p>
<p>Au passé, on passe au plus-que-parfait du conjonctif : <i lang="pt-PT">lamentei que <b>tivesse</b> desaparecido</i> (« j'ai regretté qu'elle ait disparu »).</p>`,
      also: [
        `<b>Contraction</b> : <i lang="pt-PT">agradeço que ma entreguem</i> = « merci de me la livrer » (me + a → ma).`,
        `<b>Le Livro de Reclamações</b> : tout commerce portugais doit le présenter sur demande. La réclamation est transmise à l'autorité de contrôle ; il existe aussi en ligne.`,
        `<b>Formules de lettre</b> : <i lang="pt-PT">Excelentíssimos Senhores</i>, <i lang="pt-PT">venho por este meio</i>, <i lang="pt-PT">com os melhores cumprimentos</i>. Plus courtes que les formules françaises.`
      ]
    }
  };

  /* ─── T12 — Turismo: bênção ou maldição? ─────── */
  var T12 = {
    id: `b2-12`, level: `B2`,
    title: `Turismo: bênção ou maldição?`,
    titleFr: `Le tourisme : bénédiction ou malédiction ?`,
    theme: `Opinion · ville`,
    sentences: [
      [
        {w:`Por mais que se critique o turismo,`, p:`puɾ ˈmajʃ kɨ sɨ kɾiˈtikɨ u tuˈɾiʒmu`, t:`on a beau critiquer le tourisme`},
        {w:`é difícil negar os seus benefícios.`, p:`ˈɛ diˈfisiɫ nɨˈɡaɾ uʃ ˈsewʒ bɨnɨˈfisjuʃ`, t:`il est difficile de nier ses bienfaits`}
      ],
      [
        {w:`Ainda que as rendas tenham disparado em Lisboa,`, p:`ɐˈĩdɐ kɨ ɐʒ ˈʁẽdɐʃ ˈtɐɲɐ̃w diʃpɐˈɾadu ɐ̃j liʒˈboɐ`, t:`même si les loyers ont flambé à Lisbonne`},
        {w:`milhares de empregos foram criados.`, p:`miˈʎaɾɨʒ dɨ ẽˈpɾeɡuʃ ˈfoɾɐ̃w kɾiˈaduʃ`, t:`des milliers d'emplois ont été créés`}
      ],
      [
        {w:`Quer se goste quer não,`, p:`ˈkɛɾ sɨ ˈɡɔʃtɨ ˈkɛɾ ˈnɐ̃w`, t:`qu'on le veuille ou non`, x:1},
        {w:`o turismo representa hoje`, p:`u tuˈɾiʒmu ʁɨpɾɨˈzẽtɐ ˈoʒɨ`, t:`le tourisme représente aujourd'hui`},
        {w:`mais de um décimo da economia.`, p:`ˈmajʒ dɨ ũ ˈdɛsimu dɐ ikunuˈmiɐ`, t:`plus d'un dixième de l'économie`}
      ],
      [
        {w:`Mesmo que os turistas deixem de vir,`, p:`ˈmeʒmu kɨ uʃ tuˈɾiʃtɐʒ ˈdɐjʃɐ̃j dɨ ˈviɾ`, t:`même si les touristes cessaient de venir`},
        {w:`os preços dificilmente voltarão a baixar.`, p:`uʃ ˈpɾesuʒ difisiɫˈmẽtɨ voɫtɐˈɾɐ̃w ɐ bajˈʃaɾ`, t:`les prix auraient du mal à redescendre`}
      ],
      [
        {w:`Por muito bonitas que sejam as fachadas renovadas,`, p:`puɾ ˈmũjtu buˈnitɐʃ kɨ ˈsɐʒɐ̃w ɐʃ fɐˈʃadɐʒ ʁɨnuˈvadɐʃ`, t:`si belles que soient les façades rénovées`},
        {w:`um bairro sem moradores`, p:`ũ ˈbajʁu sɐ̃j muɾɐˈdoɾɨʃ`, t:`un quartier sans habitants`},
        {w:`é um cenário de cinema.`, p:`ˈɛ ũ sɨˈnaɾju dɨ siˈnemɐ`, t:`est un décor de cinéma`}
      ],
      [
        {w:`Em Alfama, onde quer que se vá,`, p:`ɐ̃j aɫˈfɐmɐ ˈõdɨ ˈkɛɾ kɨ sɨ ˈva`, t:`à Alfama, où qu'on aille`},
        {w:`ouve-se o barulho das malas com rodinhas`, p:`ˈovɨsɨ u bɐˈɾuʎu dɐʒ ˈmalɐʃ kõ ʁɔˈdiɲɐʃ`, t:`on entend le bruit des valises à roulettes`},
        {w:`a bater na calçada.`, p:`ɐ bɐˈteɾ nɐ kaɫˈsadɐ`, t:`qui cognent sur les pavés`}
      ],
      [
        {w:`Apesar de tudo, há soluções:`, p:`ɐpɨˈzaɾ dɨ ˈtudu ˈa suluˈsõjʃ`, t:`malgré tout, il existe des solutions`},
        {w:`limitar o alojamento local,`, p:`limiˈtaɾ u ɐluʒɐˈmẽtu luˈkaɫ`, t:`limiter les locations touristiques`},
        {w:`taxar os navios de cruzeiro,`, p:`tɐˈʃaɾ uʒ nɐˈviuʒ dɨ kɾuˈzɐjɾu`, t:`taxer les bateaux de croisière`},
        {w:`proteger o comércio tradicional.`, p:`pɾutɨˈʒeɾ u kuˈmɛɾsju tɾɐdisjuˈnaɫ`, t:`protéger le commerce traditionnel`}
      ],
      [
        {w:`Seja como for,`, p:`ˈsɐʒɐ ˈkomu ˈfoɾ`, t:`quoi qu'il en soit`, x:1},
        {w:`a cidade tem de continuar a ser`, p:`ɐ siˈdadɨ ˈtɐ̃j dɨ kõtinuˈaɾ ɐ ˈseɾ`, t:`la ville doit continuer à appartenir`},
        {w:`de quem lá vive.`, p:`dɨ ˈkɐ̃j ˈla ˈvivɨ`, t:`à ceux qui y vivent`}
      ],
      [
        {w:`Afinal, por mais bela que seja Lisboa,`, p:`ɐfiˈnaɫ puɾ ˈmajʒ ˈbɛlɐ kɨ ˈsɐʒɐ liʒˈboɐ`, t:`après tout, si belle que soit Lisbonne`},
        {w:`sem lisboetas`, p:`sɐ̃j liʒbuˈetɐʃ`, t:`sans Lisboètes`},
        {w:`não passa de um postal.`, p:`ˈnɐ̃w ˈpasɐ dɨ ũ puʃˈtaɫ`, t:`elle n'est qu'une carte postale`}
      ]
    ],

    vocabulary: [
      {w:`bênção`, p:`ˈbẽsɐ̃w`, fr:`bénédiction`, b:`bênção (pl. bênçãos)`, gr:`nom féminin`},
      {w:`maldição`, p:`maɫdiˈsɐ̃w`, fr:`malédiction`, b:`mal + dição`, gr:`nom féminin`},
      {w:`por mais que`, p:`puɾ ˈmajʃ kɨ`, fr:`avoir beau, quoi que (+ conjonctif)`, b:`mais`, gr:`conjonction`},
      {w:`criticar`, p:`kɾitiˈkaɾ`, fr:`critiquer`, b:`criticar · verbe en -ar`, gr:`verbe`},
      {w:`negar`, p:`nɨˈɡaɾ`, fr:`nier ; refuser`, b:`negar · verbe en -ar (neguei)`, gr:`verbe`},
      {w:`benefício`, p:`bɨnɨˈfisju`, fr:`bienfait, avantage, bénéfice`, b:`benefício`, gr:`nom masculin`},
      {w:`ainda que`, p:`ɐˈĩdɐ kɨ`, fr:`même si, bien que (+ conjonctif)`, b:`ainda`, gr:`conjonction`},
      {w:`disparar`, p:`diʃpɐˈɾaɾ`, fr:`tirer (arme) ; (prix) flamber, s'envoler`, b:`disparar · verbe en -ar`, gr:`verbe`, ff:`Disparar ≠ « disparaître » (desaparecer). Os preços dispararam = les prix ont explosé.`},
      {w:`milhar`, p:`miˈʎaɾ`, fr:`millier`, b:`mil → milhar`, gr:`nom masculin`},
      {w:`criar`, p:`kɾiˈaɾ`, fr:`créer ; élever (enfants, animaux)`, b:`criar · verbe en -ar`, gr:`verbe`},
      {w:`quer… quer`, p:`ˈkɛɾ ˈkɛɾ`, fr:`soit… soit, que… ou que ; quer se goste quer não = qu'on aime ou non`, b:`querer`, gr:`conjonction`},
      {w:`representar`, p:`ʁɨpɾɨzẽˈtaɾ`, fr:`représenter`, b:`representar · verbe en -ar`, gr:`verbe`},
      {w:`décimo`, p:`ˈdɛsimu`, fr:`dixième`, b:`dez → décimo`, gr:`nom / adjectif ordinal`},
      {w:`mesmo que`, p:`ˈmeʒmu kɨ`, fr:`même si (+ conjonctif)`, b:`mesmo`, gr:`conjonction`},
      {w:`dificilmente`, p:`difisiɫˈmẽtɨ`, fr:`difficilement ; ne… guère`, b:`difícil + -mente`, gr:`adverbe`},
      {w:`baixar`, p:`bajˈʃaɾ`, fr:`baisser, descendre`, b:`baixo → baixar`, gr:`verbe`},
      {w:`por muito… que`, p:`puɾ ˈmũjtu kɨ`, fr:`si… que, aussi… que (+ conjonctif) : por muito bonito que seja`, b:`muito`, gr:`conjonction`},
      {w:`fachada`, p:`fɐˈʃadɐ`, fr:`façade`, b:`fachada`, gr:`nom féminin`},
      {w:`renovado`, p:`ʁɨnuˈvadu`, fr:`rénové`, b:`renovar → renovado`, gr:`adjectif`},
      {w:`cenário`, p:`sɨˈnaɾju`, fr:`décor ; scénario (situation possible)`, b:`cenário`, gr:`nom masculin`, ff:`Le scénario d'un film se dit argumento ou guião ; cenário = le décor.`},
      {w:`onde quer que`, p:`ˈõdɨ ˈkɛɾ kɨ`, fr:`où que (+ conjonctif)`, b:`onde`, gr:`conjonction`},
      {w:`barulho`, p:`bɐˈɾuʎu`, fr:`bruit`, b:`barulho ; barulhento = bruyant`, gr:`nom masculin`},
      {w:`rodinhas`, p:`ʁɔˈdiɲɐʃ`, fr:`petites roues, roulettes`, b:`roda + -inha`, gr:`nom féminin pluriel`},
      {w:`bater`, p:`bɐˈteɾ`, fr:`frapper, cogner ; battre`, b:`bater · verbe en -er`, gr:`verbe`},
      {w:`limitar`, p:`limiˈtaɾ`, fr:`limiter`, b:`limite → limitar`, gr:`verbe`},
      {w:`taxar`, p:`tɐˈʃaɾ`, fr:`taxer`, b:`taxa → taxar`, gr:`verbe`},
      {w:`navio de cruzeiro`, p:`nɐˈviu dɨ kɾuˈzɐjɾu`, fr:`bateau de croisière`, b:`navio`, gr:`nom masculin`},
      {w:`comércio`, p:`kuˈmɛɾsju`, fr:`commerce`, b:`comércio`, gr:`nom masculin`},
      {w:`seja como for`, p:`ˈsɐʒɐ ˈkomu ˈfoɾ`, fr:`quoi qu'il en soit, de toute façon`, b:`ser → seja, for`, gr:`expression`},
      {w:`não passar de`, p:`ˈnɐ̃w pɐˈsaɾ dɨ`, fr:`n'être que, ne pas dépasser le stade de`, b:`passar`, gr:`expression`}
    ],

    grammar: {
      key: `concessivas`,
      cat: `Syntaxe avancée`,
      concept: `La concession : por mais que, ainda que, quer… quer`,
      excerpt: [
        `<mark>Por mais que</mark> se <mark>critique</mark> o turismo… <mark>Ainda que</mark> as rendas <mark>tenham disparado</mark>, milhares de empregos foram criados.`,
        `<mark>Quer</mark> se <mark>goste quer</mark> não… <mark>Mesmo que</mark> os turistas <mark>deixem</mark> de vir… <mark>Por muito bonitas que sejam</mark> as fachadas…`,
        `<mark>Onde quer que</mark> se <mark>vá</mark>… <mark>Seja como for</mark>, a cidade tem de continuar a ser de quem lá vive.`
      ],
      exp: `<p>Une concession reconnaît un fait ou une objection sans changer la conclusion. Presque toutes les tournures concessives demandent le <b>conjonctif</b> :</p>
<p>· <b>embora, ainda que, mesmo que</b> (« bien que, même si ») ;<br>· <b>por mais que</b> + verbe, <b>por mais / muito</b> + adjectif + <b>que</b> (« avoir beau », « si… que ») ;<br>· <b>quer… quer</b> (« que… ou que ») ;<br>· les indéfinis <b>onde quer que, o que quer que, quem quer que</b> (« où que, quoi que, qui que »).</p>
<p>Seules <b>apesar de</b> (+ nom ou infinitif) et <b>mesmo assim</b> (« malgré tout ») n'en ont pas besoin.</p>`,
      table: {
        head: [`Tournure`, `Construction`, `En français`],
        rows: [
          [`embora / ainda que`, `+ conjonctif`, `bien que, même si`],
          [`mesmo que`, `+ conjonctif`, `même si`],
          [`por mais que`, `+ conjonctif`, `on a beau…`],
          [`por mais / muito + adj. + que`, `+ conjonctif`, `si… que soit`],
          [`quer… quer`, `+ conjonctif`, `que… ou que`],
          [`onde / o que / quem quer que`, `+ conjonctif`, `où / quoi / qui que`],
          [`seja como for`, `figé`, `quoi qu'il en soit`],
          [`apesar de`, `+ nom / infinitif`, `malgré, bien que`]
        ]
      },
      compare: `<p>Piège principal : <b>« même si »</b> prend l'<b>indicatif</b> en français (« même si les touristes partent ») et le <b>conjonctif</b> en portugais (<i lang="pt-PT">mesmo que os turistas deixem</i>).</p>
<p><b>« Avoir beau »</b> n'existe pas en portugais : on dit <i lang="pt-PT">por mais que</i> + conjonctif. <i lang="pt-PT">Por mais que estude, não percebo</i> = « j'ai beau étudier, je ne comprends pas ».</p>`,
      also: [
        `<b>Passé du conjonctif</b> : <i lang="pt-PT">ainda que as rendas tenham disparado</i> (texte précédent).`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">se critique</i>, <i lang="pt-PT">se goste</i>, <i lang="pt-PT">se vá</i>, typique du texte d'opinion.`,
        `<b>Ter de / continuar a + infinitif</b> : <i lang="pt-PT">tem de continuar a ser</i> = « doit continuer à être ».`
      ]
    }
  };

  /* ─── T13 — Tu, você ou o senhor? ────────────── */
  var T13 = {
    id: `b2-13`, level: `B2`,
    title: `Tu, você ou o senhor?`,
    titleFr: `Tu, você ou o senhor ?`,
    theme: `Politesse · société`,
    sentences: [
      [
        {w:`Quando a Camille chegou a Lisboa,`, p:`ˈkwɐ̃du ɐ kɐˈmij ʃɨˈɡo ɐ liʒˈboɐ`, t:`quand Camille est arrivée à Lisbonne`},
        {w:`tratava toda a gente por «você»,`, p:`tɾɐˈtavɐ ˈtodɐ ɐ ˈʒẽtɨ puɾ vɔˈse`, t:`elle disait « você » à tout le monde`},
        {w:`como no Brasil.`, p:`ˈkomu nu bɾɐˈziɫ`, t:`comme au Brésil`}
      ],
      [
        {w:`Um dia, disse à senhora da padaria:`, p:`ũ ˈdiɐ ˈdisɨ a sɨˈɲoɾɐ dɐ pɐdɐˈɾiɐ`, t:`un jour, elle a dit à la dame de la boulangerie`},
        {w:`— Você tem pão de centeio?`, p:`vɔˈse ˈtɐ̃j ˈpɐ̃w dɨ sẽˈtɐju`, t:`vous avez du pain de seigle ?`}
      ],
      [
        {w:`A senhora franziu a testa.`, p:`ɐ sɨˈɲoɾɐ fɾɐ̃ˈziw ɐ ˈtɛʃtɐ`, t:`la dame a froncé les sourcils`},
        {w:`Em Portugal, «você» pode soar distante,`, p:`ɐ̃j puɾtuˈɡaɫ vɔˈse ˈpɔdɨ suˈaɾ diʃˈtɐ̃tɨ`, t:`au Portugal, « você » peut sembler distant`},
        {w:`ou até mal-educado.`, p:`ˈo ɐˈtɛ maɫiduˈkadu`, t:`voire impoli`}
      ],
      [
        {w:`O colega Duarte explicou-lhe:`, p:`u kuˈlɛɡɐ duˈaɾtɨ ɐjʃpliˈkoʎɨ`, t:`son camarade Duarte lui a expliqué`},
        {w:`— Com amigos e família, tratamo-nos por tu.`, p:`kõ ɐˈmiɡuz i fɐˈmiljɐ tɾɐˈtɐmunuʃ puɾ ˈtu`, t:`avec les amis et la famille, on se tutoie`}
      ],
      [
        {w:`Com desconhecidos, usamos o verbo na terceira pessoa,`, p:`kõ dɨʃkuɲɨˈsiduz uˈzɐmuz u ˈvɛɾbu nɐ tɨɾˈsɐjɾɐ pɨˈsoɐ`, t:`avec des inconnus, on utilise le verbe à la troisième personne`},
        {w:`sem pronome:`, p:`sɐ̃j pɾuˈnomɨ`, t:`sans pronom`},
        {w:`«Tem pão de centeio?»`, p:`ˈtɐ̃j ˈpɐ̃w dɨ sẽˈtɐju`, t:`« Vous avez du pain de seigle ? »`}
      ],
      [
        {w:`Com pessoas mais velhas ou importantes,`, p:`kõ pɨˈsoɐʒ ˈmajʒ ˈvɛʎɐz ˈo ĩpuɾˈtɐ̃tɨʃ`, t:`avec les personnes plus âgées ou importantes`},
        {w:`dizemos «o senhor» ou «a senhora»,`, p:`diˈzemuz u sɨˈɲoɾ ˈo ɐ sɨˈɲoɾɐ`, t:`on dit « o senhor » ou « a senhora »`},
        {w:`e às vezes «o senhor doutor».`, p:`i aʒ ˈvezɨz u sɨˈɲoɾ doˈtoɾ`, t:`et parfois « o senhor doutor »`}
      ],
      [
        {w:`— Doutor? Mas ele não é médico!`, p:`doˈtoɾ mɐz ˈelɨ ˈnɐ̃w ˈɛ ˈmɛdiku`, t:`docteur ? Mais il n'est pas médecin !`}
      ],
      [
        {w:`— Não faz mal:`, p:`ˈnɐ̃w ˈfaʒ ˈmaɫ`, t:`peu importe`, x:1},
        {w:`em Portugal, qualquer licenciado é «doutor»,`, p:`ɐ̃j puɾtuˈɡaɫ kwaɫˈkɛɾ lisẽsiˈadu ˈɛ doˈtoɾ`, t:`au Portugal, tout diplômé du supérieur est « doutor »`},
        {w:`e um engenheiro é «o senhor engenheiro»!`, p:`i ũ ẽʒɨˈɲɐjɾu ˈɛ u sɨˈɲoɾ ẽʒɨˈɲɐjɾu`, t:`et un ingénieur, c'est « monsieur l'ingénieur » !`}
      ],
      [
        {w:`— E «a gente»?`, p:`i ɐ ˈʒẽtɨ`, t:`et « a gente » ?`},
        {w:`— «A gente vai ao cinema» quer dizer «nós vamos».`, p:`ɐ ˈʒẽtɨ ˈvaj aw siˈnemɐ ˈkɛɾ diˈzeɾ ˈnɔʒ ˈvɐmuʃ`, t:`« a gente vai ao cinema » veut dire « nous allons »`},
        {w:`É coloquial, mas muito comum.`, p:`ˈɛ kuluˈkjaɫ mɐʒ ˈmũjtu kuˈmũ`, t:`c'est familier, mais très courant`}
      ],
      [
        {w:`Na semana seguinte, a Camille voltou à padaria:`, p:`nɐ sɨˈmɐnɐ sɨˈɡĩtɨ ɐ kɐˈmij voɫˈto a pɐdɐˈɾiɐ`, t:`la semaine suivante, Camille est retournée à la boulangerie`},
        {w:`— Bom dia, a senhora tem pão de centeio?`, p:`ˈbõ ˈdiɐ ɐ sɨˈɲoɾɐ ˈtɐ̃j ˈpɐ̃w dɨ sẽˈtɐju`, t:`bonjour, madame, vous avez du pain de seigle ?`}
      ],
      [
        {w:`A senhora sorriu:`, p:`ɐ sɨˈɲoɾɐ suˈʁiw`, t:`la dame a souri`},
        {w:`— Tenho, sim, menina.`, p:`ˈtɐɲu ˈsĩ mɨˈninɐ`, t:`oui, j'en ai, mademoiselle`},
        {w:`E trate-me por Dona Lurdes!`, p:`i ˈtɾatɨmɨ puɾ ˈdonɐ ˈluɾdɨʃ`, t:`et appelez-moi Dona Lurdes !`}
      ]
    ],

    vocabulary: [
      {w:`tratar por`, p:`tɾɐˈtaɾ puɾ`, fr:`appeler, s'adresser à quelqu'un en disant… ; tratar por tu = tutoyer`, b:`tratar · verbe en -ar`, gr:`construction`},
      {w:`centeio`, p:`sẽˈtɐju`, fr:`seigle ; broa de centeio = pain de seigle du Nord`, b:`centeio`, gr:`nom masculin`},
      {w:`franzir a testa`, p:`fɾɐ̃ˈziɾ ɐ ˈtɛʃtɐ`, fr:`froncer les sourcils (litt. « le front »)`, b:`testa = front`, gr:`expression`},
      {w:`soar`, p:`suˈaɾ`, fr:`sonner, paraître (à l'oreille)`, b:`som → soar`, gr:`verbe`},
      {w:`distante`, p:`diʃˈtɐ̃tɨ`, fr:`distant, froid`, b:`distância`, gr:`adjectif`},
      {w:`mal-educado`, p:`maɫiduˈkadu`, fr:`mal élevé, impoli`, b:`mal + educado`, gr:`adjectif`, ff:`Educado = poli, bien élevé (pas seulement « instruit »).`},
      {w:`pronome`, p:`pɾuˈnomɨ`, fr:`pronom`, b:`pronome`, gr:`nom masculin`},
      {w:`mais velho`, p:`ˈmajʒ ˈvɛʎu`, fr:`plus âgé ; o mais velho = l'aîné`, b:`velho`, gr:`adjectif`},
      {w:`doutor`, p:`doˈtoɾ`, fr:`titre de tout diplômé du supérieur (abrégé Dr. / Dra.) ; aussi : médecin`, b:`doutor, doutora`, gr:`nom masculin`},
      {w:`licenciado`, p:`lisẽsiˈadu`, fr:`diplômé du supérieur (licenciatura ≈ licence)`, b:`licenciatura`, gr:`nom / adjectif`, ff:`Licenciado ≠ « licencié » (renvoyé = despedido).`},
      {w:`a gente`, p:`ɐ ˈʒẽtɨ`, fr:`on (= nous), familier ; verbe à la 3ᵉ personne du singulier`, b:`gente`, gr:`pronom`},
      {w:`coloquial`, p:`kuluˈkjaɫ`, fr:`familier, de la langue parlée`, b:`coloquial (pl. coloquiais)`, gr:`adjectif`},
      {w:`menina`, p:`mɨˈninɐ`, fr:`fillette ; mademoiselle (pour s'adresser à une jeune femme)`, b:`menina ; menino`, gr:`nom féminin`}
    ],

    grammar: {
      key: `registos`,
      cat: `Registres et oral`,
      concept: `Tu, você, o senhor : les formes d'adresse`,
      excerpt: [
        `Com amigos e família, <mark>tratamo-nos por tu</mark>. Com desconhecidos, usamos o verbo na terceira pessoa, <mark>sem pronome</mark>: «<mark>Tem</mark> pão de centeio?»`,
        `Dizemos <mark>«o senhor»</mark> ou <mark>«a senhora»</mark>, e às vezes <mark>«o senhor doutor»</mark>.`,
        `<mark>«A gente vai»</mark> quer dizer «nós vamos». — <mark>A senhora tem</mark> pão de centeio? — E <mark>trate-me por</mark> Dona Lurdes!`
      ],
      exp: `<p>Là où le français choisit entre « tu » et « vous », le portugais européen a <b>plusieurs degrés</b> de distance. Toutes les formes sauf <i lang="pt-PT">tu</i> prennent le verbe à la <b>3<sup>e</sup> personne du singulier</b> :</p>
<p>· <b>tu</b> : famille, amis, enfants, collègues proches ;<br>· <b>verbe seul</b>, sans pronom : la forme neutre et sûre avec un inconnu (<i lang="pt-PT">tem?</i>, <i lang="pt-PT">pode ajudar-me?</i>) ;<br>· <b>o senhor / a senhora</b> : respect, personne plus âgée, client ;<br>· <b>o senhor doutor / engenheiro</b>, <b>a Dona</b> + prénom : titre ou familiarité respectueuse ;<br>· <b>você</b> : existe, mais peut sembler distant ou condescendant ; on l'emploie surtout entre égaux qui ne se tutoient pas.</p>
<p>Au pluriel, <b>vocês</b> sert pour tout le monde, du plus familier au plus poli.</p>`,
      table: {
        head: [`Forme`, `Verbe`, `Quand`, `Exemple`],
        rows: [
          [`tu`, `2ᵉ sing.`, `proches, enfants`, `Tens pão?`],
          [`(rien)`, `3ᵉ sing.`, `inconnus, neutre`, `Tem pão?`],
          [`você`, `3ᵉ sing.`, `égaux, avec prudence`, `Você tem pão?`],
          [`o senhor / a senhora`, `3ᵉ sing.`, `respect, aînés, clients`, `A senhora tem pão?`],
          [`a Dona + prénom`, `3ᵉ sing.`, `femme connue, respect affectueux`, `A Dona Lurdes tem pão?`],
          [`o senhor doutor`, `3ᵉ sing.`, `titre (diplômé)`, `O senhor doutor tem um minuto?`],
          [`vocês`, `3ᵉ plur.`, `tout groupe`, `Vocês têm pão?`],
          [`a gente`, `3ᵉ sing.`, `« on » = nous, familier`, `A gente tem pão.`]
        ]
      },
      compare: `<p>Le « vous » français se traduit le plus souvent par le <b>verbe seul</b> ou par <b>o senhor / a senhora</b>, rarement par <i lang="pt-PT">você</i>. Au Brésil, à l'inverse, <i lang="pt-BR">você</i> est le « tu » de tous les jours, d'où l'erreur de Camille.</p>
<p>Le « on » français : <i lang="pt-PT">a gente</i> (familier, = nous), <i lang="pt-PT">se</i> (impersonnel) ou la 3<sup>e</sup> personne du pluriel (<i lang="pt-PT">dizem que</i>).</p>`,
      also: [
        `<b>Impératif de politesse</b> : <i lang="pt-PT">trate-me por</i> = « appelez-moi », formé sur le conjonctif.`,
        `<b>Toda a gente</b> + verbe au singulier : <i lang="pt-PT">toda a gente sabe</i>. Le Brésil dit <i lang="pt-BR">todo mundo</i>.`,
        `<b>Les titres</b> s'écrivent aussi sur les enveloppes et dans les courriels : <i lang="pt-PT">Exma. Senhora Dra. Ana Lopes</i>.`
      ]
    }
  };

  /* ─── T14 — Conversa de café ─────────────────── */
  var T14 = {
    id: `b2-14`, level: `B2`,
    title: `Conversa de café`,
    titleFr: `Conversation de café`,
    theme: `Oral · amitié`,
    sentences: [
      [
        {w:`— Olha, Tiago, sabes que mais?`, p:`ˈoʎɐ tiˈaɡu ˈsabɨʃ kɨ ˈmajʃ`, t:`dis donc, Tiago, tu sais quoi ?`},
        {w:`Mudámos de casa!`, p:`muˈdamuʒ dɨ ˈkazɐ`, t:`on a déménagé !`}
      ],
      [
        {w:`— A sério?`, p:`ɐ ˈsɛɾju`, t:`sérieux ?`, x:1},
        {w:`Então e onde é que estão agora?`, p:`ẽˈtɐ̃w i ˈõdɨ ˈɛ kɨ ɨʃˈtɐ̃w ɐˈɡɔɾɐ`, t:`et alors, vous êtes où maintenant ?`}
      ],
      [
        {w:`— Lá para os lados de Benfica.`, p:`ˈla ˈpɐɾɐ uʒ ˈladuʒ dɨ bẽˈfikɐ`, t:`du côté de Benfica`},
        {w:`É que em Arroios as rendas estavam impossíveis.`, p:`ˈɛ kɨ ɐ̃j ɐˈʁɔjuz ɐʒ ˈʁẽdɐz ɨʃˈtavɐ̃w ĩpuˈsivɐjʃ`, t:`c'est qu'à Arroios, les loyers étaient devenus impossibles`}
      ],
      [
        {w:`— Pois, pois.`, p:`ˈpojʃ ˈpojʃ`, t:`ah ça, oui`, x:1},
        {w:`Isso é que é um problema.`, p:`ˈisu ˈɛ kɨ ˈɛ ũ pɾuˈblemɐ`, t:`ça, c'est un vrai problème`}
      ],
      [
        {w:`— E tu? Como vai o trabalho?`, p:`i ˈtu ˈkomu ˈvaj u tɾɐˈbaʎu`, t:`et toi ? Comment ça va, le travail ?`}
      ],
      [
        {w:`— Pronto, vai-se andando.`, p:`ˈpɾõtu ˈvajsɨ ɐ̃ˈdɐ̃du`, t:`bon, on fait aller`},
        {w:`Há dias bons e dias maus, não é?`, p:`ˈa ˈdiɐʒ ˈbõjz i ˈdiɐʒ ˈmawʃ ˈnɐ̃w ˈɛ`, t:`il y a des bons et des mauvais jours, non ?`}
      ],
      [
        {w:`— Ó pá, nem me fales!`, p:`ˈɔ ˈpa ˈnɐ̃j mɨ ˈfalɨʃ`, t:`oh là, ne m'en parle pas !`},
        {w:`O meu chefe anda sempre com os azeites.`, p:`u ˈmew ˈʃɛfɨ ˈɐ̃dɐ ˈsẽpɾɨ kõ uz ɐˈzɐjtɨʃ`, t:`mon chef est toujours de mauvaise humeur`}
      ],
      [
        {w:`— Ora bem, se calhar`, p:`ˈɔɾɐ ˈbɐ̃j sɨ kɐˈʎaɾ`, t:`eh bien, peut-être que`},
        {w:`está na altura de mudar de emprego.`, p:`ɨʃˈta nɐ aɫˈtuɾɐ dɨ muˈdaɾ dɨ ẽˈpɾeɡu`, t:`c'est le moment de changer de boulot`}
      ],
      [
        {w:`— Se calhar…`, p:`sɨ kɐˈʎaɾ`, t:`peut-être…`},
        {w:`Mas, quer dizer,`, p:`mɐʃ ˈkɛɾ diˈzeɾ`, t:`mais bon, enfin`},
        {w:`com a crise, não sei.`, p:`kõ ɐ ˈkɾizɨ ˈnɐ̃w ˈsɐj`, t:`avec la crise, je ne sais pas`}
      ],
      [
        {w:`— Bem, tens de vir lá a casa jantar`, p:`ˈbɐ̃j ˈtɐ̃jʒ dɨ ˈviɾ ˈla ɐ ˈkazɐ ʒɐ̃ˈtaɾ`, t:`bon, il faut que tu viennes dîner chez nous`},
        {w:`um dia destes.`, p:`ũ ˈdiɐ ˈdeʃtɨʃ`, t:`un de ces jours`, x:1}
      ],
      [
        {w:`— Combinado!`, p:`kõbiˈnadu`, t:`d'accord, c'est entendu !`},
        {w:`Diz lá o dia.`, p:`ˈdiʒ ˈla u ˈdiɐ`, t:`dis-moi donc quel jour`}
      ],
      [
        {w:`— Sábado?`, p:`ˈsabɐdu`, t:`samedi ?`},
        {w:`— Sábado está ótimo.`, p:`ˈsabɐdu ɨʃˈta ˈɔtimu`, t:`samedi, c'est parfait`},
        {w:`Então pronto, até sábado!`, p:`ẽˈtɐ̃w ˈpɾõtu ɐˈtɛ ˈsabɐdu`, t:`bon, alors à samedi !`}
      ]
    ],

    vocabulary: [
      {w:`olha (marqueur)`, p:`ˈoʎɐ`, fr:` dis donc, écoute, tiens — litt. « regarde » ; olhe (vouvoiement)`, b:`olhar → olha`, gr:`marqueur discursif`},
      {w:`sabes que mais?`, p:`ˈsabɨʃ kɨ ˈmajʃ`, fr:`tu sais quoi ?`, b:`saber`, gr:`expression`},
      {w:`então e…?`, p:`ẽˈtɐ̃w i`, fr:`et alors… ?, et… ? (pour relancer)`, b:`então`, gr:`marqueur discursif`},
      {w:`para os lados de`, p:`ˈpɐɾɐ uʒ ˈladuʒ dɨ`, fr:`du côté de, vers`, b:`lado`, gr:`locution`},
      {w:`é que`, p:`ˈɛ kɨ`, fr:`c'est que (pour expliquer) ; renforce une question : onde é que…?`, b:`ser + que`, gr:`marqueur discursif`},
      {w:`impossível`, p:`ĩpuˈsivɛɫ`, fr:`impossible ; (familier) insupportable, exorbitant`, b:`impossível (pl. impossíveis)`, gr:`adjectif`},
      {w:`pois, pois`, p:`ˈpojʃ ˈpojʃ`, fr:`ah oui, bien sûr ; (ironique) mais oui, c'est ça`, b:`pois`, gr:`marqueur discursif`},
      {w:`isso é que é`, p:`ˈisu ˈɛ kɨ ˈɛ`, fr:`ça, c'est (vraiment)… : isso é que é vida! = ça, c'est la belle vie !`, b:`ser`, gr:`expression`},
      {w:`pronto (marqueur)`, p:`ˈpɾõtu`, fr:`bon, voilà, bref (l'adjectif pronto = prêt)`, b:`pronto`, gr:`marqueur discursif`, ff:`Pronto ≠ « prompt ». À l'oral portugais, c'est le « bon » / « voilà » de tous les jours.`},
      {w:`vai-se andando`, p:`ˈvajsɨ ɐ̃ˈdɐ̃du`, fr:`on fait aller, ça va comme ci comme ça`, b:`ir + andar`, gr:`expression`},
      {w:`não é?`, p:`ˈnɐ̃w ˈɛ`, fr:`n'est-ce pas ?, hein ?, non ?`, b:`ser`, gr:`marqueur discursif`},
      {w:`ó pá`, p:`ˈɔ ˈpa`, fr:`(très familier) oh là, mon vieux, eh bien ; souvent dit é pá`, b:`rapaz → pá`, gr:`interjection`},
      {w:`nem me fales`, p:`ˈnɐ̃j mɨ ˈfalɨʃ`, fr:`ne m'en parle pas !`, b:`falar → fales`, gr:`expression`},
      {w:`ora bem`, p:`ˈɔɾɐ ˈbɐ̃j`, fr:`eh bien, bon alors (pour commencer ou conclure)`, b:`ora`, gr:`marqueur discursif`},
      {w:`se calhar`, p:`sɨ kɐˈʎaɾ`, fr:`peut-être, ça se pourrait (très courant au Portugal)`, b:`calhar = tomber (bien / mal)`, gr:`locution adverbiale`, br:`talvez, quem sabe`},
      {w:`estar na altura de`, p:`ɨʃˈtaɾ nɐ aɫˈtuɾɐ dɨ`, fr:`être le moment de`, b:`altura = hauteur ; moment`, gr:`expression`},
      {w:`quer dizer`, p:`ˈkɛɾ diˈzeɾ`, fr:`c'est-à-dire ; (hésitation) enfin, bon`, b:`querer dizer`, gr:`marqueur discursif`},
      {w:`crise`, p:`ˈkɾizɨ`, fr:`crise`, b:`crise`, gr:`nom féminin`},
      {w:`um dia destes`, p:`ũ ˈdiɐ ˈdeʃtɨʃ`, fr:`un de ces jours`, b:`dia`, gr:`expression`},
      {w:`combinado`, p:`kõbiˈnadu`, fr:`entendu !, d'accord ! ; combinar = convenir, fixer (un rendez-vous)`, b:`combinar → combinado`, gr:`interjection`},
      {w:`diz lá`, p:`ˈdiʒ ˈla`, fr:`dis donc, vas-y, dis (lá renforce l'impératif)`, b:`dizer + lá`, gr:`expression`},
    ],

    grammar: {
      key: `marcadores`,
      cat: `Registres et oral`,
      concept: `Les marqueurs de l'oral : pois, olha, pronto, lá, é que`,
      excerpt: [
        `— <mark>Olha</mark>, Tiago, <mark>sabes que mais</mark>? — <mark>A sério</mark>? <mark>Então e</mark> onde <mark>é que</mark> estão agora?`,
        `<mark>É que</mark> em Arroios as rendas estavam impossíveis. — <mark>Pois, pois</mark>. Isso <mark>é que é</mark> um problema.`,
        `— <mark>Pronto</mark>, vai-se andando. — <mark>Ó pá</mark>, nem me fales! — <mark>Ora bem</mark>, <mark>se calhar</mark>… — <mark>Diz lá</mark> o dia.`
      ],
      exp: `<p>Ces petits mots ne portent presque pas de sens : ils servent à <b>organiser la conversation</b> (ouvrir, relancer, approuver, hésiter, conclure). Sans eux, un portugais parfait sonne comme un manuel.</p>
<p>· <b>pois</b> : approuver (« eh oui »), seul ou doublé ; <i lang="pt-PT">pois é</i> = « c'est bien ça » ;<br>· <b>olha / olhe</b> : attirer l'attention, ouvrir un sujet ;<br>· <b>pronto</b> : « bon », « voilà », pour conclure ou résumer ;<br>· <b>então</b> : relancer (« alors ? ») ou conclure (<i lang="pt-PT">então pronto</i>) ;<br>· <b>é que</b> : expliquer (« c'est que… ») ou renforcer une question ;<br>· <b>lá</b> : renforce un impératif (<i lang="pt-PT">diz lá</i>, <i lang="pt-PT">anda lá</i>) ou marque l'agacement (<i lang="pt-PT">sei lá!</i> = « j'en sais rien ! ») ;<br>· <b>se calhar</b> : « peut-être », bien plus fréquent à l'oral que <i lang="pt-PT">talvez</i>.</p>`,
      table: {
        head: [`Marqueur`, `Fonction`, `Équivalent français`],
        rows: [
          [`olha, olhe`, `ouvrir, attirer l'attention`, `dis donc, écoutez`],
          [`pois / pois é / pois, pois`, `approuver, constater`, `eh oui, c'est ça`],
          [`então`, `relancer, conclure`, `alors, bon`],
          [`pronto`, `conclure, résumer`, `bon, voilà, bref`],
          [`é que`, `expliquer`, `c'est que`],
          [`ora bem`, `commencer à raisonner`, `eh bien, voyons`],
          [`quer dizer`, `reformuler, hésiter`, `enfin, c'est-à-dire`],
          [`lá`, `renforcer, agacement`, `donc, voyons`],
          [`não é?`, `chercher l'accord`, `hein ?, non ?`],
          [`ó pá / é pá`, `surprise, familiarité`, `oh là, mon vieux`]
        ]
      },
      compare: `<p>Le français a ses propres équivalents (« bon », « ben », « du coup », « genre ») qui ne se traduisent pas mot à mot. Ne traduisez jamais <i lang="pt-PT">pronto</i> par « prompt » ni <i lang="pt-PT">olha</i> par « regarde » : ce sont des signaux, pas des mots pleins.</p>
<p><i lang="pt-PT">Ó pá</i> est très familier : à réserver aux amis proches. Au Brésil, on entend plutôt <i lang="pt-BR">né?</i>, <i lang="pt-BR">tipo</i>, <i lang="pt-BR">então</i>.</p>`,
      also: [
        `<b>Andar com</b> : <i lang="pt-PT">anda sempre com os azeites</i> (B1).`,
        `<b>Se calhar</b> se construit avec l'indicatif, contrairement à <i lang="pt-PT">talvez</i> : <i lang="pt-PT">se calhar está na altura</i> / <i lang="pt-PT">talvez esteja</i>.`,
        `<b>Lá a casa</b> : « chez nous ». <i lang="pt-PT">Vir lá a casa</i> = « venir à la maison ».`
      ]
    }
  };

  /* ─── T15 — Gente do mar ─────────────────────── */
  var T15 = {
    id: `b2-15`, level: `B2`,
    title: `Gente do mar`,
    titleFr: `Les gens de la mer`,
    theme: `Nazaré · tradition`,
    sentences: [
      [
        {w:`A Nazaré é uma vila piscatória`, p:`ɐ nɐzɐˈɾɛ ˈɛ ˈumɐ ˈvilɐ piʃkɐˈtɔɾjɐ`, t:`Nazaré est une petite ville de pêcheurs`},
        {w:`com uma longa tradição marítima.`, p:`kõ ˈumɐ ˈlõɡɐ tɾɐdiˈsɐ̃w mɐˈɾitimɐ`, t:`avec une longue tradition maritime`}
      ],
      [
        {w:`Durante séculos, os homens eram pescadores`, p:`duˈɾɐ̃tɨ ˈsɛkuluz uz ˈɔmɐ̃jz ˈɛɾɐ̃w pɨʃkɐˈdoɾɨʃ`, t:`pendant des siècles, les hommes étaient pêcheurs`},
        {w:`e as mulheres vendiam o peixe na praia.`, p:`i ɐʒ muˈʎɛɾɨʒ vẽˈdiɐ̃w u ˈpɐjʃɨ nɐ ˈpɾajɐ`, t:`et les femmes vendaient le poisson sur la plage`}
      ],
      [
        {w:`Quando os barcos saíam para o mar,`, p:`ˈkwɐ̃du uʒ ˈbaɾkuʃ sɐˈiɐ̃w ˈpɐɾɐ u ˈmaɾ`, t:`quand les bateaux partaient en mer`},
        {w:`as mulheres esperavam na areia,`, p:`ɐʒ muˈʎɛɾɨz ɨʃpɨˈɾavɐ̃w nɐ ɐˈɾɐjɐ`, t:`les femmes attendaient sur le sable`},
        {w:`a olhar para o horizonte.`, p:`ɐ oˈʎaɾ ˈpɐɾɐ u oɾiˈzõtɨ`, t:`en regardant l'horizon`}
      ],
      [
        {w:`Muitas vestiam sete saias,`, p:`ˈmũjtɐʒ vɨʃˈtiɐ̃w ˈsɛtɨ ˈsajɐʃ`, t:`beaucoup portaient sept jupes`},
        {w:`e diz-se que cada uma representava`, p:`i ˈdiʃsɨ kɨ ˈkɐdɐ ˈumɐ ʁɨpɾɨzẽˈtavɐ`, t:`et on dit que chacune représentait`},
        {w:`um dia da semana, ou uma onda do mar.`, p:`ũ ˈdiɐ dɐ sɨˈmɐnɐ ˈo ˈumɐ ˈõdɐ du ˈmaɾ`, t:`un jour de la semaine, ou une vague de la mer`}
      ],
      [
        {w:`Hoje, a pesca já não é o que era,`, p:`ˈoʒɨ ɐ ˈpɛʃkɐ ˈʒa ˈnɐ̃w ˈɛ u kɨ ˈɛɾɐ`, t:`aujourd'hui, la pêche n'est plus ce qu'elle était`},
        {w:`mas a vila continua a viver do mar.`, p:`mɐz ɐ ˈvilɐ kõˈtinuɐ ɐ viˈveɾ du ˈmaɾ`, t:`mais la ville vit toujours de la mer`}
      ],
      [
        {w:`No inverno, formam-se aqui`, p:`nu ĩˈvɛɾnu ˈfɔɾmɐ̃wsɨ ɐˈki`, t:`en hiver, il se forme ici`},
        {w:`as maiores ondas do mundo,`, p:`ɐʒ mɐjˈɔɾɨz ˈõdɐʒ du ˈmũdu`, t:`les plus grandes vagues du monde`},
        {w:`por causa de um desfiladeiro submarino.`, p:`puɾ ˈkawzɐ dɨ ũ dɨʃfilɐˈdɐjɾu submɐˈɾinu`, t:`à cause d'un canyon sous-marin`}
      ],
      [
        {w:`Surfistas de todo o planeta`, p:`suɾˈfiʃtɐʒ dɨ ˈtodu u plɐˈnetɐ`, t:`des surfeurs du monde entier`},
        {w:`vêm desafiar o mar na Praia do Norte.`, p:`ˈvɐ̃jɐ̃j dɨzɐfiˈaɾ u ˈmaɾ nɐ ˈpɾajɐ du ˈnɔɾtɨ`, t:`viennent défier la mer à la Praia do Norte`}
      ],
      [
        {w:`Os marinheiros mais velhos abanam a cabeça:`, p:`uʒ mɐɾiˈɲɐjɾuʒ ˈmajʒ ˈvɛʎuz ɐˈbɐnɐ̃w ɐ kɐˈbesɐ`, t:`les vieux marins secouent la tête`},
        {w:`— No nosso tempo, ninguém se metia com o mar`, p:`nu ˈnɔsu ˈtẽpu nĩˈɡɐ̃j sɨ mɨˈtiɐ kõ u ˈmaɾ`, t:`de notre temps, personne ne s'en prenait à la mer`},
        {w:`quando havia maré viva.`, p:`ˈkwɐ̃du ɐˈviɐ mɐˈɾɛ ˈvivɐ`, t:`quand il y avait une grande marée`}
      ],
      [
        {w:`Ao fim da tarde, com a maré baixa,`, p:`aw ˈfĩ dɐ ˈtaɾdɨ kõ ɐ mɐˈɾɛ ˈbajʃɐ`, t:`en fin d'après-midi, à marée basse`},
        {w:`sente-se a maresia`, p:`ˈsẽtɨsɨ ɐ mɐɾɨˈziɐ`, t:`on sent l'odeur de la mer`},
        {w:`e ouvem-se as gaivotas.`, p:`i ˈovɐ̃jsɨ ɐʒ ɡajˈvɔtɐʃ`, t:`et on entend les mouettes`}
      ],
      [
        {w:`Na peixaria, a Dona Graça grita:`, p:`nɐ pɐjʃɐˈɾiɐ ɐ ˈdonɐ ˈɡɾasɐ ˈɡɾitɐ`, t:`à la poissonnerie, Dona Graça crie`},
        {w:`— Peixinho fresco, acabadinho de chegar!`, p:`pɐjˈʃiɲu ˈfɾeʃku ɐkɐbɐˈdiɲu dɨ ʃɨˈɡaɾ`, t:`du bon poisson frais, tout juste arrivé !`}
      ],
      [
        {w:`Ela é filha, neta e bisneta de pescadores:`, p:`ˈɛlɐ ˈɛ ˈfiʎɐ ˈnɛtɐ i biʒˈnɛtɐ dɨ pɨʃkɐˈdoɾɨʃ`, t:`elle est fille, petite-fille et arrière-petite-fille de pêcheurs`},
        {w:`— O mar dá e o mar tira,`, p:`u ˈmaɾ ˈda i u ˈmaɾ ˈtiɾɐ`, t:`la mer donne et la mer reprend`},
        {w:`mas sem ele não éramos nada.`, p:`mɐʃ sɐ̃j ˈelɨ ˈnɐ̃w ˈɛɾɐmuʒ ˈnadɐ`, t:`mais sans elle, nous ne serions rien`}
      ]
    ],

    vocabulary: [
      {w:`vila`, p:`ˈvilɐ`, fr:`petite ville, bourg (entre aldeia et cidade)`, b:`vila`, gr:`nom féminin`, ff:`Uma vila n'est pas une villa (moradia) : c'est une petite ville.`},
      {w:`piscatório`, p:`piʃkɐˈtɔɾju`, fr:`de pêche, de pêcheurs (registre soutenu)`, b:`latin piscis`, gr:`adjectif`},
      {w:`marítimo`, p:`mɐˈɾitimu`, fr:`maritime`, b:`mar → marítimo`, gr:`adjectif`},
      {w:`pescador`, p:`pɨʃkɐˈdoɾ`, fr:`pêcheur`, b:`pescar → pescador`, gr:`nom masculin`},
      {w:`areia`, p:`ɐˈɾɐjɐ`, fr:`sable`, b:`areia`, gr:`nom féminin`},
      {w:`horizonte`, p:`oɾiˈzõtɨ`, fr:`horizon`, b:`horizonte`, gr:`nom masculin`},
      {w:`vestir`, p:`vɨʃˈtiɾ`, fr:`porter, mettre (un vêtement) ; habiller`, b:`vestir (visto, vestes)`, gr:`verbe`},
      {w:`pesca`, p:`ˈpɛʃkɐ`, fr:`pêche`, b:`pescar → pesca`, gr:`nom féminin`},
      {w:`desfiladeiro`, p:`dɨʃfilɐˈdɐjɾu`, fr:`défilé, gorge, canyon`, b:`desfilar + -deiro`, gr:`nom masculin`},
      {w:`submarino`, p:`submɐˈɾinu`, fr:`sous-marin`, b:`sub- + marino`, gr:`adjectif / nom`},
      {w:`surfista`, p:`suɾˈfiʃtɐ`, fr:`surfeur, surfeuse`, b:`surf + -ista`, gr:`nom masculin et féminin`},
      {w:`desafiar`, p:`dɨzɐfiˈaɾ`, fr:`défier`, b:`desafio = défi`, gr:`verbe`},
      {w:`marinheiro`, p:`mɐɾiˈɲɐjɾu`, fr:`marin, matelot`, b:`marinha + -eiro`, gr:`nom masculin`},
      {w:`abanar a cabeça`, p:`ɐbɐˈnaɾ ɐ kɐˈbesɐ`, fr:`secouer la tête (désapprobation)`, b:`abanar = secouer`, gr:`expression`},
      {w:`meter-se com`, p:`mɨˈteɾsɨ kõ`, fr:`s'en prendre à, chercher des ennuis à`, b:`meter`, gr:`verbe`},
      {w:`maré`, p:`mɐˈɾɛ`, fr:`marée ; maré viva = grande marée ; maré baixa = marée basse`, b:`mar → maré`, gr:`nom féminin`},
      {w:`maresia`, p:`mɐɾɨˈziɐ`, fr:`odeur iodée de la mer, embruns`, b:`mar → maresia`, gr:`nom féminin`},
      {w:`gaivota`, p:`ɡajˈvɔtɐ`, fr:`mouette, goéland`, b:`gaivota`, gr:`nom féminin`},
      {w:`acabadinho de`, p:`ɐkɐbɐˈdiɲu dɨ`, fr:`tout juste (+ infinitif) : acabadinho de sair do forno = tout juste sorti du four`, b:`acabado + -inho`, gr:`expression`},
      {w:`bisneto`, p:`biʒˈnɛtu`, fr:`arrière-petit-fils ; bisavó = arrière-grand-mère`, b:`bis- + neto`, gr:`nom masculin`}
    ],

    grammar: {
      key: `familias`,
      cat: `Morphologie et dérivation`,
      concept: `Les familles de mots : mar, maré, marítimo…`,
      excerpt: [
        `Uma vila <mark>piscatória</mark> com uma longa tradição <mark>marítima</mark>. Os homens eram <mark>pescadores</mark>. A <mark>pesca</mark> já não é o que era.`,
        `Um desfiladeiro <mark>submarino</mark>. Os <mark>marinheiros</mark> mais velhos… quando havia <mark>maré</mark> viva. Sente-se a <mark>maresia</mark>.`,
        `Na <mark>peixaria</mark>: — <mark>Peixinho</mark> fresco! Ela é filha, neta e <mark>bisneta</mark> de pescadores.`
      ],
      exp: `<p>Autour d'un même radical, le portugais construit une famille de mots avec des <b>préfixes</b> (<i lang="pt-PT">sub-</i>, <i lang="pt-PT">bis-</i>, <i lang="pt-PT">des-</i>) et des <b>suffixes</b> (<i lang="pt-PT">-eiro</i>, <i lang="pt-PT">-ador</i>, <i lang="pt-PT">-aria</i>, <i lang="pt-PT">-inho</i>…). Repérer le radical permet de deviner des mots jamais vus.</p>
<p>Souvent, deux radicaux coexistent : un <b>populaire</b>, qui a évolué (<i lang="pt-PT">peixe</i>, <i lang="pt-PT">pescar</i>), et un <b>savant</b>, repris directement du latin (<i lang="pt-PT">piscatório</i>, <i lang="pt-PT">piscina</i>). Le français fait pareil : « poisson » / « pisciculture ».</p>`,
      table: {
        head: [`Radical`, `Mots de la famille`, `Sens`],
        rows: [
          [`<b>mar</b>`, `marítimo, marinho, marinheiro, marinha`, `maritime, marin, marin (personne), marine`],
          [``, `maré, maresia, submarino, marisco`, `marée, odeur de la mer, sous-marin, fruits de mer`],
          [`<b>peix- / pesc-</b>`, `peixe, peixinho, peixaria, peixeiro`, `poisson, petit poisson, poissonnerie, poissonnier`],
          [``, `pescar, pesca, pescador`, `pêcher, pêche, pêcheur`],
          [`<b>pisc-</b> (savant)`, `piscatório, piscina`, `de pêche, piscine`],
          [`<b>neto</b>`, `neto, bisneto, trineto`, `petit-fils, arrière-, arrière-arrière-`]
        ]
      },
      compare: `<p>Les familles sont souvent parallèles en français : <i lang="pt-PT">mar / marítimo / marinheiro</i> = « mer / maritime / marinier ». Attention aux sens qui divergent : <i lang="pt-PT">marisco</i> = « fruits de mer » (pas « marisque »), <i lang="pt-PT">maresia</i> n'a pas d'équivalent exact.</p>
<p>Le suffixe <b>-aria</b> donne la boutique (<i lang="pt-PT">peixaria</i>, <i lang="pt-PT">padaria</i>, <i lang="pt-PT">livraria</i>), <b>-eiro</b> le métier ou l'arbre (<i lang="pt-PT">peixeiro</i>, <i lang="pt-PT">sapateiro</i>, <i lang="pt-PT">figueira</i>).</p>`,
      also: [
        `<b>Imparfait à valeur de conditionnel</b> : <i lang="pt-PT">sem ele não éramos nada</i> = « sans elle, nous ne serions rien » (texte 4).`,
        `<b>Diminutif affectueux</b> : <i lang="pt-PT">peixinho</i>, <i lang="pt-PT">acabadinho</i>. Les marchandes l'emploient pour vanter leurs produits.`,
        `<b>A Nazaré</b> : les « sept jupes » des femmes et les vagues géantes de la Praia do Norte (record du monde de surf) font sa célébrité.`
      ]
    }
  };

  /* ─── T16 — Os provérbios da tia Amélia ──────── */
  var T16 = {
    id: `b2-16`, level: `B2`,
    title: `Os provérbios da tia Amélia`,
    titleFr: `Les proverbes de tante Amélia`,
    theme: `Sagesse populaire`,
    sentences: [
      [
        {w:`A tia Amélia tem um provérbio para tudo.`, p:`ɐ ˈtiɐ ɐˈmɛljɐ ˈtɐ̃j ũ pɾuˈvɛɾbju ˈpɐɾɐ ˈtudu`, t:`tante Amélia a un proverbe pour tout`}
      ],
      [
        {w:`Quando o Tiago se queixa do trânsito,`, p:`ˈkwɐ̃du u tiˈaɡu sɨ ˈkɐjʃɐ du ˈtɾɐ̃zitu`, t:`quand Tiago se plaint de la circulation`},
        {w:`ela responde:`, p:`ˈɛlɐ ʁɨʃˈpõdɨ`, t:`elle répond`},
        {w:`«Devagar se vai ao longe.»`, p:`dɨvɐˈɡaɾ sɨ ˈvaj aw ˈlõʒɨ`, t:`« qui va lentement va loin »`, x:1}
      ],
      [
        {w:`Quando falta alguma coisa na cozinha,`, p:`ˈkwɐ̃du ˈfaɫtɐ aɫˈɡumɐ ˈkojzɐ nɐ kuˈziɲɐ`, t:`quand il manque quelque chose à la cuisine`},
        {w:`improvisa:`, p:`ĩpɾuˈvizɐ`, t:`elle improvise`},
        {w:`«Quem não tem cão caça com gato.»`, p:`ˈkɐ̃j ˈnɐ̃w ˈtɐ̃j ˈkɐ̃w ˈkasɐ kõ ˈɡatu`, t:`« faute de grives, on mange des merles »`, x:1}
      ],
      [
        {w:`Se alguém hesita entre um emprego seguro e um sonho,`, p:`sɨ aɫˈɡɐ̃j ɛˈzitɐ ˈẽtɾɨ ũ ẽˈpɾeɡu sɨˈɡuɾu i ũ ˈsoɲu`, t:`si quelqu'un hésite entre un emploi sûr et un rêve`},
        {w:`avisa:`, p:`ɐˈvizɐ`, t:`elle prévient`},
        {w:`«Mais vale um pássaro na mão do que dois a voar.»`, p:`ˈmajʒ ˈvalɨ ũ ˈpasɐɾu nɐ ˈmɐ̃w du kɨ ˈdojz ɐ vuˈaɾ`, t:`« un tiens vaut mieux que deux tu l'auras »`, x:1}
      ],
      [
        {w:`Quando soube que o vizinho eletricista`, p:`ˈkwɐ̃du ˈsobɨ kɨ u viˈziɲu ilɛtɾiˈsiʃtɐ`, t:`quand elle a appris que le voisin électricien`},
        {w:`estava sem luz em casa há um mês,`, p:`ɨʃˈtavɐ sɐ̃j ˈluʃ ɐ̃j ˈkazɐ ˈa ũ ˈmeʃ`, t:`n'avait plus de courant chez lui depuis un mois`},
        {w:`riu-se:`, p:`ˈʁiwsɨ`, t:`elle a ri`},
        {w:`«Em casa de ferreiro, espeto de pau.»`, p:`ɐ̃j ˈkazɐ dɨ fɨˈʁɐjɾu ɨʃˈpetu dɨ ˈpaw`, t:`« les cordonniers sont les plus mal chaussés »`, x:1}
      ],
      [
        {w:`Se alguém julga uma pessoa pela aparência,`, p:`sɨ aɫˈɡɐ̃j ˈʒuɫɡɐ ˈumɐ pɨˈsoɐ pɨlɐ ɐpɐˈɾẽsjɐ`, t:`si quelqu'un juge une personne sur son apparence`},
        {w:`lembra:`, p:`ˈlẽbɾɐ`, t:`elle rappelle`},
        {w:`«Quem vê caras não vê corações.»`, p:`ˈkɐ̃j ˈve ˈkaɾɐʒ ˈnɐ̃w ˈve kuɾɐˈsõjʃ`, t:`« l'habit ne fait pas le moine »`, x:1}
      ],
      [
        {w:`Um dia, a Camille desanimou com o português.`, p:`ũ ˈdiɐ ɐ kɐˈmij dɨzɐniˈmo kõ u puɾtuˈɡeʃ`, t:`un jour, Camille s'est découragée avec le portugais`},
        {w:`A tia Amélia apontou para a calçada:`, p:`ɐ ˈtiɐ ɐˈmɛljɐ ɐpõˈto ˈpɐɾɐ ɐ kaɫˈsadɐ`, t:`tante Amélia a montré du doigt les pavés`}
      ],
      [
        {w:`«Água mole em pedra dura,`, p:`ˈaɡwɐ ˈmɔlɨ ɐ̃j ˈpɛdɾɐ ˈduɾɐ`, t:`« eau molle sur pierre dure`, x:1},
        {w:`tanto bate até que fura.»`, p:`ˈtɐ̃tu ˈbatɨ ɐˈtɛ kɨ ˈfuɾɐ`, t:`frappe tant qu'elle finit par la percer » (petit à petit, l'oiseau fait son nid)`, x:1}
      ],
      [
        {w:`— O que quer dizer isso?`, p:`u kɨ ˈkɛɾ diˈzeɾ ˈisu`, t:`qu'est-ce que ça veut dire ?`}
      ],
      [
        {w:`— Que a água, gota a gota, acaba por furar a pedra.`, p:`kɨ ɐ ˈaɡwɐ ˈɡotɐ ɐ ˈɡotɐ ɐˈkabɐ puɾ fuˈɾaɾ ɐ ˈpɛdɾɐ`, t:`que l'eau, goutte à goutte, finit par percer la pierre`},
        {w:`Tu és a água, menina,`, p:`ˈtu ˈɛz ɐ ˈaɡwɐ mɨˈninɐ`, t:`c'est toi, l'eau, ma petite`},
        {w:`e o português é a pedra!`, p:`i u puɾtuˈɡeʒ ˈɛ ɐ ˈpɛdɾɐ`, t:`et le portugais, c'est la pierre !`}
      ],
      [
        {w:`A Camille riu-se e voltou aos livros.`, p:`ɐ kɐˈmij ˈʁiwsɨ i voɫˈto awʒ ˈlivɾuʃ`, t:`Camille a ri et s'est remise à ses livres`},
        {w:`Afinal, Roma e Pavia não se fizeram num dia.`, p:`ɐfiˈnaɫ ˈʁomɐ i pɐˈviɐ ˈnɐ̃w sɨ fiˈzɛɾɐ̃w nũ ˈdiɐ`, t:`après tout, Paris ne s'est pas fait en un jour`}
      ]
    ],

    vocabulary: [
      {w:`provérbio`, p:`pɾuˈvɛɾbju`, fr:`proverbe ; ditado = dicton`, b:`provérbio`, gr:`nom masculin`},
      {w:`queixar-se de`, p:`kɐjˈʃaɾsɨ dɨ`, fr:`se plaindre de`, b:`queixa = plainte`, gr:`verbe pronominal`},
      {w:`devagar se vai ao longe`, p:`dɨvɐˈɡaɾ sɨ ˈvaj aw ˈlõʒɨ`, fr:`qui va lentement va loin`, b:`devagar ; longe`, gr:`proverbe`},
      {w:`improvisar`, p:`ĩpɾuviˈzaɾ`, fr:`improviser`, b:`improvisar · verbe en -ar`, gr:`verbe`},
      {w:`quem não tem cão caça com gato`, p:`ˈkɐ̃j ˈnɐ̃w ˈtɐ̃j ˈkɐ̃w ˈkasɐ kõ ˈɡatu`, fr:`on fait avec ce qu'on a ; faute de grives, on mange des merles (litt. « qui n'a pas de chien chasse avec un chat »)`, b:`caçar = chasser`, gr:`proverbe`},
      {w:`hesitar`, p:`ɛziˈtaɾ`, fr:`hésiter`, b:`hesitar · verbe en -ar`, gr:`verbe`},
      {w:`seguro`, p:`sɨˈɡuɾu`, fr:`sûr, sans risque ; (nom) assurance`, b:`seguro, segura`, gr:`adjectif / nom`},
      {w:`mais vale um pássaro na mão do que dois a voar`, p:`ˈmajʒ ˈvalɨ ũ ˈpasɐɾu nɐ ˈmɐ̃w du kɨ ˈdojz ɐ vuˈaɾ`, fr:`un tiens vaut mieux que deux tu l'auras (litt. « un oiseau dans la main vaut mieux que deux qui volent »)`, b:`pássaro = oiseau`, gr:`proverbe`},
      {w:`eletricista`, p:`ilɛtɾiˈsiʃtɐ`, fr:`électricien`, b:`elétrico + -ista`, gr:`nom masculin et féminin`},
      {w:`em casa de ferreiro, espeto de pau`, p:`ɐ̃j ˈkazɐ dɨ fɨˈʁɐjɾu ɨʃˈpetu dɨ ˈpaw`, fr:`les cordonniers sont les plus mal chaussés (litt. « chez le forgeron, broche en bois »)`, b:`ferreiro = forgeron ; pau = bois, bâton`, gr:`proverbe`},
      {w:`julgar`, p:`ʒuɫˈɡaɾ`, fr:`juger ; croire, penser`, b:`julgar · verbe en -ar (julguei)`, gr:`verbe`},
      {w:`aparência`, p:`ɐpɐˈɾẽsjɐ`, fr:`apparence`, b:`aparecer → aparência`, gr:`nom féminin`},
      {w:`quem vê caras não vê corações`, p:`ˈkɐ̃j ˈve ˈkaɾɐʒ ˈnɐ̃w ˈve kuɾɐˈsõjʃ`, fr:`il ne faut pas se fier aux apparences (litt. « qui voit les visages ne voit pas les cœurs »)`, b:`cara = visage`, gr:`proverbe`},
      {w:`desanimar`, p:`dɨzɐniˈmaɾ`, fr:`se décourager ; décourager`, b:`des- + ânimo`, gr:`verbe`},
      {w:`apontar`, p:`ɐpõˈtaɾ`, fr:`montrer du doigt ; noter`, b:`ponta → apontar`, gr:`verbe`},
      {w:`água mole em pedra dura, tanto bate até que fura`, p:`ˈaɡwɐ ˈmɔlɨ ɐ̃j ˈpɛdɾɐ ˈduɾɐ ˈtɐ̃tu ˈbatɨ ɐˈtɛ kɨ ˈfuɾɐ`, fr:`la persévérance vient à bout de tout ; petit à petit, l'oiseau fait son nid`, b:`mole = mou ; furar = percer`, gr:`proverbe`},
      {w:`gota a gota`, p:`ˈɡotɐ ɐ ˈɡotɐ`, fr:`goutte à goutte`, b:`gota`, gr:`locution adverbiale`},
      {w:`furar`, p:`fuˈɾaɾ`, fr:`percer, trouer ; crever (pneu)`, b:`furo = trou`, gr:`verbe`},
      {w:`Roma e Pavia não se fizeram num dia`, p:`ˈʁomɐ i pɐˈviɐ ˈnɐ̃w sɨ fiˈzɛɾɐ̃w nũ ˈdiɐ`, fr:`Rome ne s'est pas faite en un jour`, b:`Pavia = Pavie (Italie)`, gr:`proverbe`}
    ],

    grammar: {
      key: `idiomaticas`,
      cat: `Expressions idiomatiques`,
      concept: `Les proverbes : quem não tem cão caça com gato…`,
      excerpt: [
        `«<mark>Devagar se vai ao longe.</mark>» — «<mark>Quem não tem cão caça com gato.</mark>»`,
        `«<mark>Mais vale um pássaro na mão do que dois a voar.</mark>» — «<mark>Em casa de ferreiro, espeto de pau.</mark>»`,
        `«<mark>Água mole em pedra dura, tanto bate até que fura.</mark>» — <mark>Roma e Pavia não se fizeram num dia.</mark>`
      ],
      exp: `<p>Les Portugais emploient beaucoup les proverbes, souvent à moitié : on lance le début (<i lang="pt-PT">quem não tem cão…</i>) et l'autre comprend. Les reconnaître aide autant que les dire.</p>
<p>Leur grammaire est archaïque et très ramassée :</p>
<p>· <b>quem</b> + verbe = « celui qui » : <i lang="pt-PT">quem vê caras</i> ;<br>· <b>se</b> impersonnel : <i lang="pt-PT">devagar se vai</i> = « on va » ;<br>· <b>mais vale… do que</b> = « mieux vaut… que » ;<br>· phrases sans verbe : <i lang="pt-PT">em casa de ferreiro, espeto de pau</i>.</p>
<p>Ils riment ou sonnent souvent bien (<i lang="pt-PT">dura / fura</i>), ce qui aide à les mémoriser.</p>`,
      table: {
        head: [`Proverbe`, `Mot à mot`, `Équivalent français`],
        rows: [
          [`<b>Devagar se vai ao longe.</b>`, `lentement on va loin`, `qui va lentement va loin`],
          [`<b>Quem não tem cão caça com gato.</b>`, `qui n'a pas de chien chasse avec un chat`, `faute de grives, on mange des merles`],
          [`<b>Mais vale um pássaro na mão do que dois a voar.</b>`, `un oiseau dans la main vaut mieux que deux qui volent`, `un tiens vaut mieux que deux tu l'auras`],
          [`<b>Em casa de ferreiro, espeto de pau.</b>`, `chez le forgeron, broche en bois`, `les cordonniers sont les plus mal chaussés`],
          [`<b>Quem vê caras não vê corações.</b>`, `qui voit les visages ne voit pas les cœurs`, `l'habit ne fait pas le moine`],
          [`<b>Água mole em pedra dura…</b>`, `eau molle sur pierre dure frappe tant qu'elle perce`, `petit à petit, l'oiseau fait son nid`],
          [`<b>Roma e Pavia não se fizeram num dia.</b>`, `Rome et Pavie ne se sont pas faites en un jour`, `Rome ne s'est pas faite en un jour`]
        ]
      },
      compare: `<p>Comme pour les expressions de B1, l'idée est souvent la même qu'en français avec une autre image : un chat au lieu des merles, un forgeron au lieu d'un cordonnier.</p>
<p>Attention au proverbe trompeur : <i lang="pt-PT">quem não tem cão caça com gato</i> vient sans doute de <i lang="pt-PT">caça <b>como</b> gato</i> (« chasse comme un chat », c'est-à-dire seul et en silence). Aujourd'hui, tout le monde dit <i lang="pt-PT">com gato</i>.</p>`,
      also: [
        `<b>Acabar por + infinitif</b> : <i lang="pt-PT">acaba por furar</i> = « finit par percer » (B1).`,
        `<b>Há + durée</b> à l'imparfait : <i lang="pt-PT">estava sem luz há um mês</i> = « n'avait plus de courant depuis un mois ».`,
        `<b>Pedra a pedra</b> : la calçada portugaise se pose pierre par pierre, comme on apprend une langue. C'est la devise de ce site.`
      ]
    }
  };

  return [T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13, T14, T15, T16];

}());
