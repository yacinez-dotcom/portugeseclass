/* ═══════════════════════════════════════════════
   BRIQUE DONNÉES — A2 · Elementar (Survie)
   Fil rouge : Marta, Rui et leurs familles racontent leurs souvenirs et leurs projets.
   RÈGLE : toutes les strings en backticks `...`
   Phonétique : API, prononciation standard de Lisbonne.
   Chunk : w = texte affiché, p = API, t = traduction
           x:1 = expression figée · ff:1 = faux ami · say = texte à lire si différent
           pw:1 = mot composé à deux accents (contrôle du nombre de mots)
═══════════════════════════════════════════════ */
'use strict';

var A2_TEXTS = (function () {

  /* ─── T1 — Um fim de semana em Belém ─────────── */
  var T1 = {
    id: `a2-1`, level: `A2`,
    title: `Um fim de semana em Belém`,
    titleFr: `Un week-end à Belém`,
    theme: `Loisirs · patrimoine`,
    sentences: [
      [
        {w:`No sábado passado,`, p:`nu ˈsabɐdu pɐˈsadu`, t:`samedi dernier`},
        {w:`a Marta e o Rui`, p:`ɐ ˈmaɾtɐ i u ˈʁuj`, t:`Marta et Rui`},
        {w:`passearam em Belém.`, p:`pɐsiˈaɾɐ̃w ɐ̃j bɨˈlɐ̃j`, t:`se sont promenés à Belém`}
      ],
      [
        {w:`Visitaram`, p:`viziˈtaɾɐ̃w`, t:`ils ont visité`},
        {w:`o Mosteiro dos Jerónimos`, p:`u muʃˈtɐjɾu duʒ ʒɨˈɾɔnimuʃ`, t:`le monastère des Hiéronymites`},
        {w:`e a Torre de Belém.`, p:`i ɐ ˈtoʁɨ dɨ bɨˈlɐ̃j`, t:`et la tour de Belém`}
      ],
      [
        {w:`Depois, compraram pastéis de Belém`, p:`dɨˈpojʃ kõˈpɾaɾɐ̃w pɐʃˈtɛjʒ dɨ bɨˈlɐ̃j`, t:`ensuite, ils ont acheté des pastéis de Belém`},
        {w:`e comeram seis!`, p:`i kuˈmeɾɐ̃w ˈsɐjʃ`, t:`et en ont mangé six !`}
      ],
      [
        {w:`À tarde,`, p:`a ˈtaɾdɨ`, t:`l'après-midi`, x:1},
        {w:`alugaram duas bicicletas`, p:`ɐluˈɡaɾɐ̃w ˈduɐʒ bisiˈklɛtɐʃ`, t:`ils ont loué deux vélos`},
        {w:`e andaram junto ao rio.`, p:`i ɐ̃ˈdaɾɐ̃w ˈʒũtu aw ˈʁiu`, t:`et ont roulé le long du fleuve`}
      ],
      [
        {w:`O Rui caiu uma vez,`, p:`u ˈʁuj kɐˈiw ˈumɐ ˈveʃ`, t:`Rui est tombé une fois`},
        {w:`mas não se magoou.`, p:`mɐʒ ˈnɐ̃w sɨ mɐɡuˈo`, t:`mais il ne s'est pas fait mal`}
      ],
      [
        {w:`Ao fim da tarde,`, p:`aw ˈfĩ dɐ ˈtaɾdɨ`, t:`en fin d'après-midi`, x:1},
        {w:`beberam uma imperial`, p:`bɨˈbeɾɐ̃w ˈumɐ ĩpɨɾiˈaɫ`, t:`ils ont bu un demi (bière pression)`},
        {w:`numa esplanada.`, p:`ˈnumɐ ɨʃplɐˈnadɐ`, t:`à une terrasse de café`, ff:1}
      ],
      [
        {w:`No domingo,`, p:`nu duˈmĩɡu`, t:`dimanche`},
        {w:`a Marta ficou em casa:`, p:`ɐ ˈmaɾtɐ fiˈko ɐ̃j ˈkazɐ`, t:`Marta est restée à la maison`}
      ],
      [
        {w:`corrigiu testes,`, p:`kuʁiˈʒiw ˈtɛʃtɨʃ`, t:`elle a corrigé des contrôles`},
        {w:`arrumou a cozinha`, p:`ɐʁuˈmo ɐ kuˈziɲɐ`, t:`a rangé la cuisine`},
        {w:`e telefonou à mãe.`, p:`i tɨlɨfuˈno a ˈmɐ̃j`, t:`et a téléphoné à sa mère`}
      ],
      [
        {w:`À noite,`, p:`a ˈnojtɨ`, t:`le soir`, x:1},
        {w:`escreveu no diário:`, p:`ɨʃkɾɨˈvew nu diˈaɾju`, t:`elle a écrit dans son journal`},
        {w:`«Passeámos,`, p:`pɐsiˈamuʃ`, t:`nous nous sommes promenés`},
        {w:`comemos`, p:`kuˈmemuʃ`, t:`nous avons mangé`},
        {w:`e rimos muito.`, p:`i ˈʁimuʒ ˈmũjtu`, t:`et nous avons beaucoup ri`},
        {w:`Gostei imenso!»`, p:`ɡuʃˈtɐj iˈmẽsu`, t:`j'ai adoré !`}
      ]
    ],

    vocabulary: [
      {w:`passado`, p:`pɐˈsadu`, fr:`dernier (sábado passado = samedi dernier) ; le passé`, b:`passado, passada`, gr:`adjectif / nom masculin`},
      {w:`passear`, p:`pɐsiˈaɾ`, fr:`se promener, faire un tour`, b:`passear · verbe en -ar (passeio, passeias)`, gr:`verbe`},
      {w:`visitar`, p:`viziˈtaɾ`, fr:`visiter ; rendre visite à`, b:`visitar · verbe en -ar`, gr:`verbe`},
      {w:`mosteiro`, p:`muʃˈtɐjɾu`, fr:`monastère`, b:`mosteiro`, gr:`nom masculin`},
      {w:`torre`, p:`ˈtoʁɨ`, fr:`tour (bâtiment)`, b:`torre`, gr:`nom féminin`},
      {w:`pastel de Belém`, p:`pɐʃˈtɛɫ dɨ bɨˈlɐ̃j`, fr:`pastel de nata de la pâtisserie historique de Belém`, b:`pastel (pl. pastéis)`, gr:`nom masculin`},
      {w:`alugar`, p:`ɐluˈɡaɾ`, fr:`louer (un vélo, une voiture)`, b:`alugar · verbe en -ar`, gr:`verbe`},
      {w:`bicicleta`, p:`bisiˈklɛtɐ`, fr:`vélo, bicyclette`, b:`bicicleta`, gr:`nom féminin`},
      {w:`junto a`, p:`ˈʒũtu ɐ`, fr:`le long de, à côté de`, b:`junto`, gr:`locution prépositive`},
      {w:`cair`, p:`kɐˈiɾ`, fr:`tomber`, b:`cair · verbe irrégulier au présent (caio, cais, cai)`, gr:`verbe`},
      {w:`vez`, p:`ˈveʃ`, fr:`fois ; uma vez = une fois`, b:`vez (pl. vezes)`, gr:`nom féminin`},
      {w:`magoar-se`, p:`mɐɡuˈaɾsɨ`, fr:`se faire mal, se blesser`, b:`magoar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`esplanada`, p:`ɨʃplɐˈnadɐ`, fr:`terrasse de café`, b:`esplanada`, gr:`nom féminin`, ff:`≠ « esplanade » : uma esplanada, ce sont les tables d'un café en plein air.`},
      {w:`arrumar`, p:`ɐʁuˈmaɾ`, fr:`ranger`, b:`arrumar · verbe en -ar`, gr:`verbe`},
      {w:`diário`, p:`diˈaɾju`, fr:`journal intime ; quotidien (adjectif)`, b:`diário, diária`, gr:`nom masculin / adjectif`}
    ],

    grammar: {
      key: `perfeito`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">pretérito perfeito simples</i> : verbes réguliers`,
      excerpt: [
        `A Marta e o Rui <mark>passearam</mark> em Belém. <mark>Visitaram</mark> o Mosteiro dos Jerónimos.`,
        `<mark>Corrigiu</mark> testes, <mark>arrumou</mark> a cozinha e <mark>telefonou</mark> à mãe.`,
        `«<mark>Passeámos</mark>, <mark>comemos</mark> e <mark>rimos</mark> muito. <mark>Gostei</mark> imenso!»`
      ],
      exp: `<p>Le <i lang="pt-PT">pretérito perfeito simples</i> raconte une action <b>terminée</b> dans le passé : ce qu'on a fait samedi, hier, l'an dernier. C'est le temps principal du récit.</p>
<p>Il se forme en une seule fois, sans auxiliaire : <i lang="pt-PT">visitaram</i> = « ils ont visité ». On enlève <i lang="pt-PT">-ar</i>, <i lang="pt-PT">-er</i> ou <i lang="pt-PT">-ir</i> et on ajoute les terminaisons du tableau.</p>
<p>La terminaison porte l'accent : <i lang="pt-PT">gostei</i> [ɡuʃˈtɐj], <i lang="pt-PT">arrumou</i> [ɐʁuˈmo], <i lang="pt-PT">corrigiu</i> [kuʁiˈʒiw].</p>`,
      table: {
        head: [`Personne`, `passear (-ar)`, `comer (-er)`, `corrigir (-ir)`],
        rows: [
          [`eu`, `passe<b>ei</b>`, `com<b>i</b>`, `corrig<b>i</b>`],
          [`tu`, `passe<b>aste</b>`, `com<b>este</b>`, `corrig<b>iste</b>`],
          [`ele / ela / você`, `passe<b>ou</b>`, `com<b>eu</b>`, `corrig<b>iu</b>`],
          [`nós`, `passe<b>ámos</b>`, `com<b>emos</b>`, `corrig<b>imos</b>`],
          [`eles / elas / vocês`, `passe<b>aram</b>`, `com<b>eram</b>`, `corrig<b>iram</b>`]
        ]
      },
      compare: `<p>Le <i lang="pt-PT">perfeito</i> correspond à la fois au <b>passé composé</b> (« ils ont visité ») et au <b>passé simple</b> (« ils visitèrent »). Le portugais n'a besoin que d'une forme.</p>
<p><b>Piège des verbes en -ar</b> : au Portugal, <i lang="pt-PT">passeamos</i> (présent, [pɐsiˈɐmuʃ]) et <i lang="pt-PT">passeámos</i> (passé, [pɐsiˈamuʃ]) s'écrivent et se prononcent différemment. Au Brésil, on écrit les deux <i lang="pt-BR">passeamos</i>.</p>
<p>Pour dire qu'on a aimé quelque chose, on utilise <i lang="pt-PT">gostei</i> : <i lang="pt-PT">Gostei imenso!</i> = « j'ai adoré ! ».</p>`,
      also: [
        `<b>Ficar</b> au passé : <i lang="pt-PT">ficou em casa</i> = « elle est restée à la maison ». Le verbe sera étudié au texte 7.`,
        `<b>Pronom avant le verbe</b> : <i lang="pt-PT">não se magoou</i>. Après <i lang="pt-PT">não</i>, le pronom passe devant le verbe.`,
        `<b>Belém</b> : quartier de l'ouest de Lisbonne, d'où partaient les navigateurs. Les Jerónimos et la tour sont classés au patrimoine mondial.`
      ]
    }
  };

  /* ─── T2 — Uma viagem ao Porto ───────────────── */
  var T2 = {
    id: `a2-2`, level: `A2`,
    title: `Uma viagem ao Porto`,
    titleFr: `Un voyage à Porto`,
    theme: `Voyage · Porto`,
    sentences: [
      [
        {w:`— Então, pai,`, p:`ẽˈtɐ̃w ˈpaj`, t:`alors, papa`},
        {w:`como foi a viagem?`, p:`ˈkomu ˈfoj ɐ viˈaʒɐ̃j`, t:`comment s'est passé le voyage ? (ser)`}
      ],
      [
        {w:`— Foi ótima!`, p:`ˈfoj ˈɔtimɐ`, t:`il a été excellent !`},
        {w:`O comboio chegou a horas.`, p:`u kõˈbɔju ʃɨˈɡo ɐ ˈɔɾɐʃ`, t:`le train est arrivé à l'heure`}
      ],
      [
        {w:`— E o que fizeste no Porto?`, p:`i u kɨ fiˈzɛʃtɨ nu ˈpoɾtu`, t:`et qu'est-ce que tu as fait à Porto ? (fazer)`}
      ],
      [
        {w:`— Fui à Ribeira`, p:`ˈfuj a ʁiˈbɐjɾɐ`, t:`je suis allé à la Ribeira (ir)`},
        {w:`e vi o rio Douro.`, p:`i ˈvi u ˈʁiu ˈdoɾu`, t:`et j'ai vu le Douro (ver)`}
      ],
      [
        {w:`Depois,`, p:`dɨˈpojʃ`, t:`ensuite`},
        {w:`estive com o teu tio Alberto.`, p:`ɨʃˈtivɨ kõ u ˈtew ˈtiu aɫˈbɛɾtu`, t:`j'ai passé du temps avec ton oncle Alberto (estar)`}
      ],
      [
        {w:`Ele teve uma ideia:`, p:`ˈelɨ ˈtevɨ ˈumɐ iˈdɐjɐ`, t:`il a eu une idée (ter)`},
        {w:`fomos jantar uma francesinha!`, p:`ˈfomuʒ ʒɐ̃ˈtaɾ ˈumɐ fɾɐ̃sɨˈziɲɐ`, t:`nous sommes allés manger une francesinha !`}
      ],
      [
        {w:`— E gostaste?`, p:`i ɡuʃˈtaʃtɨ`, t:`et ça t'a plu ?`}
      ],
      [
        {w:`— Gostei,`, p:`ɡuʃˈtɐj`, t:`oui (litt. « j'ai aimé »)`},
        {w:`mas não pude comer tudo:`, p:`mɐʒ ˈnɐ̃w ˈpudɨ kuˈmeɾ ˈtudu`, t:`mais je n'ai pas pu tout manger (poder)`},
        {w:`é enorme!`, p:`ˈɛ iˈnɔɾmɨ`, t:`c'est énorme !`}
      ],
      [
        {w:`No dia seguinte,`, p:`nu ˈdiɐ sɨˈɡĩtɨ`, t:`le lendemain`, x:1},
        {w:`o teu tio disse:`, p:`u ˈtew ˈtiu ˈdisɨ`, t:`ton oncle a dit (dizer)`},
        {w:`«Vamos a Gaia,`, p:`ˈvɐmuz ɐ ˈɡajɐ`, t:`allons à Gaia`},
        {w:`às caves do vinho do Porto.»`, p:`aʃ ˈkavɨʒ du ˈviɲu du ˈpoɾtu`, t:`aux caves de vin de Porto`}
      ],
      [
        {w:`— E trouxeste alguma coisa?`, p:`i tɾoˈsɛʃtɨ aɫˈɡumɐ ˈkojzɐ`, t:`et tu as rapporté quelque chose ? (trazer)`}
      ],
      [
        {w:`— Trouxe!`, p:`ˈtɾosɨ`, t:`oui ! (litt. « j'ai rapporté »)`},
        {w:`Uma garrafa para ti`, p:`ˈumɐ ɡɐˈʁafɐ ˈpɐɾɐ ˈti`, t:`une bouteille pour toi`},
        {w:`e outra para mim.`, p:`i ˈotɾɐ ˈpɐɾɐ ˈmĩ`, t:`et une autre pour moi`}
      ],
      [
        {w:`— Ainda bem que foste!`, p:`ɐˈĩdɐ ˈbɐ̃j kɨ ˈfoʃtɨ`, t:`heureusement que tu y es allé ! (ir)`, x:1}
      ]
    ],

    vocabulary: [
      {w:`viagem`, p:`viˈaʒɐ̃j`, fr:`voyage (féminin !)`, b:`viagem (pl. viagens)`, gr:`nom féminin`},
      {w:`chegar`, p:`ʃɨˈɡaɾ`, fr:`arriver`, b:`chegar · verbe en -ar`, gr:`verbe`},
      {w:`a horas`, p:`ɐ ˈɔɾɐʃ`, fr:`à l'heure (ponctuel)`, b:`hora`, gr:`locution adverbiale`},
      {w:`a Ribeira`, p:`ɐ ʁiˈbɐjɾɐ`, fr:`la Ribeira, quartier historique au bord du Douro, à Porto`, b:`ribeira = rive, ruisseau`, gr:`nom propre`},
      {w:`ideia`, p:`iˈdɐjɐ`, fr:`idée`, b:`ideia`, gr:`nom féminin`},
      {w:`tudo`, p:`ˈtudu`, fr:`tout (pronom invariable)`, b:`tudo`, gr:`pronom`},
      {w:`enorme`, p:`iˈnɔɾmɨ`, fr:`énorme`, b:`enorme (pl. enormes)`, gr:`adjectif invariable en genre`},
      {w:`seguinte`, p:`sɨˈɡĩtɨ`, fr:`suivant ; no dia seguinte = le lendemain`, b:`seguinte`, gr:`adjectif invariable en genre`},
      {w:`Gaia`, p:`ˈɡajɐ`, fr:`Vila Nova de Gaia, ville en face de Porto, où sont les caves de porto`, b:`Gaia`, gr:`nom propre`},
      {w:`cave`, p:`ˈkavɨ`, fr:`cave, chai (où vieillit le vin)`, b:`cave`, gr:`nom féminin`},
      {w:`vinho do Porto`, p:`ˈviɲu du ˈpoɾtu`, fr:`porto (vin muté du Douro)`, b:`vinho`, gr:`nom masculin`},
      {w:`trazer`, p:`tɾɐˈzeɾ`, fr:`apporter, rapporter`, b:`trazer · verbe irrégulier (trago, trouxe)`, gr:`verbe`},
      {w:`para ti`, p:`ˈpɐɾɐ ˈti`, fr:`pour toi ; para mim = pour moi`, b:`ti, mim`, gr:`pronom après préposition`},
      {w:`ainda bem`, p:`ɐˈĩdɐ ˈbɐ̃j`, fr:`heureusement, tant mieux`, b:`ainda bem que…`, gr:`expression`}
    ],

    grammar: {
      key: `perfeito-irreg`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">perfeito</i> des verbes irréguliers`,
      excerpt: [
        `— Como <mark>foi</mark> a viagem? — <mark>Foi</mark> ótima!`,
        `— E o que <mark>fizeste</mark> no Porto? — <mark>Fui</mark> à Ribeira e <mark>vi</mark> o rio Douro.`,
        `Ele <mark>teve</mark> uma ideia: <mark>fomos</mark> jantar uma francesinha! Mas não <mark>pude</mark> comer tudo.`
      ],
      exp: `<p>Les verbes les plus courants ont un <i lang="pt-PT">perfeito</i> irrégulier. Ils changent de radical (<i lang="pt-PT">fazer</i> → <i lang="pt-PT">fiz-</i>, <i lang="pt-PT">ter</i> → <i lang="pt-PT">tiv-</i>) et prennent souvent des terminaisons sans accent à la 1<sup>re</sup> et à la 3<sup>e</sup> personne : <i lang="pt-PT">tive</i>, <i lang="pt-PT">teve</i>.</p>
<p><b>Ser et ir ont le même passé</b> : <i lang="pt-PT">fui, foste, foi, fomos, foram</i>. C'est le contexte qui tranche : <i lang="pt-PT">Como foi a viagem?</i> (comment a été le voyage) / <i lang="pt-PT">Fui à Ribeira</i> (je suis allé à la Ribeira).</p>`,
      table: {
        head: [`Infinitif`, `eu`, `tu`, `ele / ela`, `nós`, `eles / elas`],
        rows: [
          [`ser / ir`, `<b>fui</b>`, `foste`, `<b>foi</b>`, `fomos`, `foram`],
          [`ter`, `<b>tive</b>`, `tiveste`, `<b>teve</b>`, `tivemos`, `tiveram`],
          [`estar`, `<b>estive</b>`, `estiveste`, `<b>esteve</b>`, `estivemos`, `estiveram`],
          [`fazer`, `<b>fiz</b>`, `fizeste`, `<b>fez</b>`, `fizemos`, `fizeram`],
          [`poder`, `<b>pude</b>`, `pudeste`, `<b>pôde</b>`, `pudemos`, `puderam`],
          [`dizer`, `<b>disse</b>`, `disseste`, `<b>disse</b>`, `dissemos`, `disseram`],
          [`trazer`, `<b>trouxe</b>`, `trouxeste`, `<b>trouxe</b>`, `trouxemos`, `trouxeram`],
          [`ver`, `<b>vi</b>`, `viste`, `<b>viu</b>`, `vimos`, `viram`],
          [`vir`, `<b>vim</b>`, `vieste`, `<b>veio</b>`, `viemos`, `vieram`]
        ]
      },
      compare: `<p><i lang="pt-PT">Estive com o teu tio</i> se traduit par « j'ai vu ton oncle » ou « j'ai passé du temps avec lui ». <i lang="pt-PT">Estar com alguém</i> veut dire être en compagnie de quelqu'un.</p>
<p>L'accent sépare le passé du présent : <i lang="pt-PT">pôde</i> (il a pu) / <i lang="pt-PT">pode</i> (il peut).</p>
<p>Pour répondre à une question, on reprend le verbe au passé : <i lang="pt-PT">Trouxeste? — Trouxe!</i> / <i lang="pt-PT">Gostaste? — Gostei.</i></p>`,
      also: [
        `<b>Ir + infinitif au passé</b> : <i lang="pt-PT">fomos jantar</i> = « nous sommes allés dîner ».`,
        `<b>Ainda bem que…</b> : « heureusement que… », « tant mieux si… ».`,
        `<b>Porto</b> : la francesinha, la Ribeira et les caves de Gaia font le voyage classique. Les habitants s'appellent <i lang="pt-PT">os portuenses</i>, ou familièrement <i lang="pt-PT">os tripeiros</i>.`
      ]
    }
  };

  /* ─── T3 — Quando eu era pequena ─────────────── */
  var T3 = {
    id: `a2-3`, level: `A2`,
    title: `Quando eu era pequena`,
    titleFr: `Quand j'étais petite`,
    theme: `Souvenirs · Alentejo`,
    sentences: [
      [
        {w:`— Quando eu era pequena,`, p:`ˈkwɐ̃du ˈew ˈɛɾɐ pɨˈkenɐ`, t:`quand j'étais petite`},
        {w:`vivia numa aldeia`, p:`viˈviɐ ˈnumɐ aɫˈdɐjɐ`, t:`je vivais dans un village`},
        {w:`sem eletricidade.`, p:`sɐ̃j ilɛtɾisiˈdadɨ`, t:`sans électricité`}
      ],
      [
        {w:`À noite,`, p:`a ˈnojtɨ`, t:`le soir`, x:1},
        {w:`a minha mãe acendia`, p:`ɐ ˈmiɲɐ ˈmɐ̃j ɐsẽˈdiɐ`, t:`ma mère allumait`},
        {w:`o candeeiro a petróleo.`, p:`u kɐ̃diˈɐjɾu ɐ pɨˈtɾɔlju`, t:`la lampe à pétrole`}
      ],
      [
        {w:`Não havia televisão:`, p:`ˈnɐ̃w ɐˈviɐ tɨlɨviˈzɐ̃w`, t:`il n'y avait pas de télévision`},
        {w:`os vizinhos contavam histórias.`, p:`uʒ viˈziɲuʃ kõˈtavɐ̃w iʃˈtɔɾjɐʃ`, t:`les voisins racontaient des histoires`}
      ],
      [
        {w:`A escola ficava longe,`, p:`ɐ ɨʃˈkɔlɐ fiˈkavɐ ˈlõʒɨ`, t:`l'école se trouvait loin`},
        {w:`a cinco quilómetros.`, p:`ɐ ˈsĩku kiˈlɔmɨtɾuʃ`, t:`à cinq kilomètres`}
      ],
      [
        {w:`Eu e os meus irmãos`, p:`ˈew i uʒ ˈmewz iɾˈmɐ̃wʃ`, t:`mes frères et moi`},
        {w:`íamos a pé todos os dias,`, p:`ˈiɐmuz ɐ ˈpɛ ˈtoduz uʒ ˈdiɐʃ`, t:`nous y allions à pied tous les jours`},
        {w:`mesmo com chuva.`, p:`ˈmeʒmu kõ ˈʃuvɐ`, t:`même sous la pluie`}
      ],
      [
        {w:`No verão,`, p:`nu vɨˈɾɐ̃w`, t:`l'été`},
        {w:`ajudávamos o meu pai`, p:`ɐʒuˈdavɐmuz u ˈmew ˈpaj`, t:`nous aidions mon père`},
        {w:`no campo.`, p:`nu ˈkɐ̃pu`, t:`aux champs`}
      ],
      [
        {w:`Fazia muito calor`, p:`fɐˈziɐ ˈmũjtu kɐˈloɾ`, t:`il faisait très chaud`},
        {w:`e o trabalho era duro.`, p:`i u tɾɐˈbaʎu ˈɛɾɐ ˈduɾu`, t:`et le travail était dur`}
      ],
      [
        {w:`Mas aos domingos,`, p:`mɐz awʒ duˈmĩɡuʃ`, t:`mais le dimanche`},
        {w:`havia sempre festa:`, p:`ɐˈviɐ ˈsẽpɾɨ ˈfɛʃtɐ`, t:`il y avait toujours la fête`},
        {w:`os homens cantavam`, p:`uz ˈɔmɐ̃jʃ kɐ̃ˈtavɐ̃w`, t:`les hommes chantaient`},
        {w:`o cante alentejano.`, p:`u ˈkɐ̃tɨ ɐlẽtɨˈʒɐnu`, t:`le chant polyphonique de l'Alentejo`}
      ],
      [
        {w:`— E eras feliz, avó?`, p:`i ˈɛɾɐʃ fɨˈliz ɐˈvɔ`, t:`et tu étais heureuse, grand-mère ?`},
        {w:`— pergunta a Marta.`, p:`pɨɾˈɡũtɐ ɐ ˈmaɾtɐ`, t:`demande Marta`}
      ],
      [
        {w:`— Éramos pobres,`, p:`ˈɛɾɐmuʃ ˈpɔbɾɨʃ`, t:`nous étions pauvres`},
        {w:`mas éramos felizes.`, p:`mɐz ˈɛɾɐmuʃ fɨˈlizɨʃ`, t:`mais nous étions heureux`}
      ]
    ],

    vocabulary: [
      {w:`eletricidade`, p:`ilɛtɾisiˈdadɨ`, fr:`électricité`, b:`eletricidade`, gr:`nom féminin`},
      {w:`acender`, p:`ɐsẽˈdeɾ`, fr:`allumer (feu, lampe) ; apagar = éteindre`, b:`acender · verbe en -er`, gr:`verbe`},
      {w:`candeeiro`, p:`kɐ̃diˈɐjɾu`, fr:`lampe ; réverbère`, b:`candeeiro`, gr:`nom masculin`},
      {w:`petróleo`, p:`pɨˈtɾɔlju`, fr:`pétrole`, b:`petróleo`, gr:`nom masculin`},
      {w:`havia`, p:`ɐˈviɐ`, fr:`il y avait (imparfait de há)`, b:`haver · verbe impersonnel`, gr:`verbe`},
      {w:`televisão`, p:`tɨlɨviˈzɐ̃w`, fr:`télévision`, b:`televisão (pl. televisões)`, gr:`nom féminin`},
      {w:`contar`, p:`kõˈtaɾ`, fr:`raconter ; compter`, b:`contar · verbe en -ar`, gr:`verbe`},
      {w:`história`, p:`iʃˈtɔɾjɐ`, fr:`histoire (récit et discipline)`, b:`história`, gr:`nom féminin`},
      {w:`quilómetro`, p:`kiˈlɔmɨtɾu`, fr:`kilomètre (Brésil : quilômetro)`, b:`quilómetro`, gr:`nom masculin`},
      {w:`mesmo`, p:`ˈmeʒmu`, fr:`même ; mesmo com = même avec`, b:`mesmo, mesma`, gr:`adverbe / adjectif`},
      {w:`chuva`, p:`ˈʃuvɐ`, fr:`pluie ; chover = pleuvoir`, b:`chuva`, gr:`nom féminin`},
      {w:`ajudar`, p:`ɐʒuˈdaɾ`, fr:`aider`, b:`ajudar · verbe en -ar`, gr:`verbe`},
      {w:`campo`, p:`ˈkɐ̃pu`, fr:`champ ; la campagne`, b:`campo`, gr:`nom masculin`},
      {w:`calor`, p:`kɐˈloɾ`, fr:`chaleur ; faz calor = il fait chaud`, b:`calor`, gr:`nom masculin`},
      {w:`duro`, p:`ˈduɾu`, fr:`dur`, b:`duro, dura`, gr:`adjectif`},
      {w:`homem`, p:`ˈɔmɐ̃j`, fr:`homme`, b:`homem (pl. homens)`, gr:`nom masculin`},
      {w:`cante alentejano`, p:`ˈkɐ̃tɨ ɐlẽtɨˈʒɐnu`, fr:`chant choral a cappella de l'Alentejo, patrimoine de l'UNESCO`, b:`cante`, gr:`nom masculin`},
      {w:`pobre`, p:`ˈpɔbɾɨ`, fr:`pauvre`, b:`pobre (pl. pobres)`, gr:`adjectif invariable en genre`}
    ],

    grammar: {
      key: `imperfeito`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">pretérito imperfeito</i> : habitudes et descriptions`,
      excerpt: [
        `Quando eu <mark>era</mark> pequena, <mark>vivia</mark> numa aldeia sem eletricidade.`,
        `Eu e os meus irmãos <mark>íamos</mark> a pé todos os dias. No verão, <mark>ajudávamos</mark> o meu pai.`,
        `<mark>Fazia</mark> muito calor e o trabalho <mark>era</mark> duro. Não <mark>havia</mark> televisão.`
      ],
      exp: `<p>L'<i lang="pt-PT">imperfeito</i> sert à raconter <b>comment c'était</b> : les habitudes (<i lang="pt-PT">íamos a pé todos os dias</i>), les descriptions (<i lang="pt-PT">o trabalho era duro</i>), le décor, l'âge, la météo.</p>
<p>Il est très régulier. Les verbes en <i lang="pt-PT">-ar</i> font <b>-ava</b>, ceux en <i lang="pt-PT">-er</i> et <i lang="pt-PT">-ir</i> font <b>-ia</b>. Seuls quatre verbes sont irréguliers : <i lang="pt-PT">ser</i> (era), <i lang="pt-PT">ter</i> (tinha), <i lang="pt-PT">vir</i> (vinha), <i lang="pt-PT">pôr</i> (punha).</p>
<p>À la forme <i lang="pt-PT">nós</i>, l'accent recule d'une syllabe et s'écrit : <i lang="pt-PT">ajudávamos</i>, <i lang="pt-PT">íamos</i>, <i lang="pt-PT">éramos</i>.</p>`,
      table: {
        head: [`Personne`, `cantar`, `viver`, `ser`, `ter`],
        rows: [
          [`eu`, `cant<b>ava</b>`, `viv<b>ia</b>`, `<b>era</b>`, `<b>tinha</b>`],
          [`tu`, `cant<b>avas</b>`, `viv<b>ias</b>`, `<b>eras</b>`, `<b>tinhas</b>`],
          [`ele / ela / você`, `cant<b>ava</b>`, `viv<b>ia</b>`, `<b>era</b>`, `<b>tinha</b>`],
          [`nós`, `cant<b>ávamos</b>`, `viv<b>íamos</b>`, `<b>éramos</b>`, `<b>tínhamos</b>`],
          [`eles / elas / vocês`, `cant<b>avam</b>`, `viv<b>iam</b>`, `<b>eram</b>`, `<b>tinham</b>`]
        ]
      },
      compare: `<p>Bonne nouvelle : l'<i lang="pt-PT">imperfeito</i> s'emploie <b>comme l'imparfait français</b>. <i lang="pt-PT">Quando eu era pequena, vivia…</i> = « quand j'étais petite, je vivais… ».</p>
<p>Comme en français, <i lang="pt-PT">eu</i> et <i lang="pt-PT">ele</i> ont la même forme (<i lang="pt-PT">vivia</i>). Le pronom sert alors à lever l'ambiguïté : <i lang="pt-PT">eu era</i>, <i lang="pt-PT">ela era</i>.</p>`,
      also: [
        `<b>Havia</b> = « il y avait », l'imparfait de <i lang="pt-PT">há</i>. Lui aussi reste invariable : <i lang="pt-PT">havia muitas pessoas</i>.`,
        `<b>Ficar</b> pour situer un lieu : <i lang="pt-PT">a escola ficava longe</i> = « l'école se trouvait loin ».`,
        `<b>Cante alentejano</b> : chant a cappella de groupes de travailleurs, inscrit au patrimoine immatériel de l'UNESCO en 2014.`
      ]
    }
  };

  /* ─── T4 — Como conheci o Rui ────────────────── */
  var T4 = {
    id: `a2-4`, level: `A2`,
    title: `Como conheci o Rui`,
    titleFr: `Comment j'ai rencontré Rui`,
    theme: `Récit · rencontre`,
    sentences: [
      [
        {w:`Há dois anos,`, p:`ˈa ˈdojz ˈɐnuʃ`, t:`il y a deux ans`},
        {w:`numa sexta-feira de novembro,`, p:`ˈnumɐ ˈsɐjʃtɐ ˈfɐjɾɐ dɨ nuˈvẽbɾu`, t:`un vendredi de novembre`, pw:1},
        {w:`chovia muito em Lisboa.`, p:`ʃuˈviɐ ˈmũjtu ɐ̃j liʒˈboɐ`, t:`il pleuvait beaucoup à Lisbonne`}
      ],
      [
        {w:`Eu estava no elétrico 28`, p:`ˈew ɨʃˈtavɐ nu iˈlɛtɾiku ˈvĩtɨ i ˈojtu`, t:`j'étais dans le tram 28`, pw:1, say:`Eu estava no elétrico vinte e oito`},
        {w:`e ia para casa.`, p:`i ˈiɐ ˈpɐɾɐ ˈkazɐ`, t:`et je rentrais chez moi`}
      ],
      [
        {w:`O elétrico estava cheio`, p:`u iˈlɛtɾiku ɨʃˈtavɐ ˈʃɐju`, t:`le tram était plein`},
        {w:`e as pessoas`, p:`i ɐʃ pɨˈsoɐʃ`, t:`et les gens`},
        {w:`estavam molhadas.`, p:`ɨʃˈtavɐ̃w muˈʎadɐʃ`, t:`étaient mouillés`}
      ],
      [
        {w:`De repente,`, p:`dɨ ʁɨˈpẽtɨ`, t:`tout à coup`, x:1},
        {w:`o elétrico parou.`, p:`u iˈlɛtɾiku pɐˈɾo`, t:`le tram s'est arrêté`}
      ],
      [
        {w:`Um rapaz alto,`, p:`ũ ʁɐˈpaz ˈaɫtu`, t:`un grand garçon`},
        {w:`que tinha um guarda-chuva amarelo,`, p:`kɨ ˈtiɲɐ ũ ɡwaɾdɐˈʃuvɐ ɐmɐˈɾɛlu`, t:`qui avait un parapluie jaune`},
        {w:`perguntou-me:`, p:`pɨɾɡũˈtomɨ`, t:`m'a demandé`}
      ],
      [
        {w:`«Desculpa,`, p:`dɨʃˈkuɫpɐ`, t:`excuse-moi`},
        {w:`sabes o que aconteceu?»`, p:`ˈsabɨz u kɨ ɐkõtɨˈsew`, t:`tu sais ce qui s'est passé ?`}
      ],
      [
        {w:`Tinha um sotaque brasileiro`, p:`ˈtiɲɐ ũ suˈtakɨ bɾɐziˈlɐjɾu`, t:`il avait un accent brésilien`},
        {w:`muito simpático.`, p:`ˈmũjtu sĩˈpatiku`, t:`très sympathique`}
      ],
      [
        {w:`Esperámos meia hora`, p:`ɨʃpɨˈɾamuʒ ˈmɐjɐ ˈɔɾɐ`, t:`nous avons attendu une demi-heure`, ff:1},
        {w:`e conversámos sobre tudo.`, p:`i kõvɨɾˈsamuʃ ˈsobɾɨ ˈtudu`, t:`et nous avons parlé de tout`}
      ],
      [
        {w:`Quando o elétrico`, p:`ˈkwɐ̃du u iˈlɛtɾiku`, t:`quand le tram`},
        {w:`voltou a andar,`, p:`voɫˈto ɐ ɐ̃ˈdaɾ`, t:`est reparti`},
        {w:`já éramos amigos.`, p:`ˈʒa ˈɛɾɐmuz ɐˈmiɡuʃ`, t:`nous étions déjà amis`}
      ],
      [
        {w:`Ele saiu na Graça`, p:`ˈelɨ sɐˈiw nɐ ˈɡɾasɐ`, t:`il est descendu à Graça (quartier)`},
        {w:`e deu-me o número dele.`, p:`i ˈdewmɨ u ˈnumɨɾu ˈdelɨ`, t:`et m'a donné son numéro`}
      ],
      [
        {w:`Nessa noite,`, p:`ˈnɛsɐ ˈnojtɨ`, t:`cette nuit-là`},
        {w:`não consegui dormir.`, p:`ˈnɐ̃w kõsɨˈɡi duɾˈmiɾ`, t:`je n'ai pas réussi à dormir`}
      ]
    ],

    vocabulary: [
      {w:`novembro`, p:`nuˈvẽbɾu`, fr:`novembre`, b:`novembro`, gr:`nom masculin`},
      {w:`chover`, p:`ʃuˈveɾ`, fr:`pleuvoir`, b:`chover · verbe impersonnel en -er`, gr:`verbe`},
      {w:`cheio`, p:`ˈʃɐju`, fr:`plein, rempli`, b:`cheio, cheia`, gr:`adjectif`},
      {w:`molhado`, p:`muˈʎadu`, fr:`mouillé`, b:`molhado, molhada`, gr:`adjectif`},
      {w:`de repente`, p:`dɨ ʁɨˈpẽtɨ`, fr:`tout à coup, soudain`, b:`de repente`, gr:`locution adverbiale`},
      {w:`parar`, p:`pɐˈɾaɾ`, fr:`s'arrêter ; arrêter`, b:`parar · verbe en -ar`, gr:`verbe`},
      {w:`alto`, p:`ˈaɫtu`, fr:`grand (de taille) ; haut ; fort (voix)`, b:`alto, alta`, gr:`adjectif`},
      {w:`guarda-chuva`, p:`ɡwaɾdɐˈʃuvɐ`, fr:`parapluie`, b:`guarda-chuva (pl. guarda-chuvas)`, gr:`nom masculin`},
      {w:`acontecer`, p:`ɐkõtɨˈseɾ`, fr:`arriver, se passer`, b:`acontecer · verbe en -er`, gr:`verbe`},
      {w:`sotaque`, p:`suˈtakɨ`, fr:`accent (régional ou étranger)`, b:`sotaque`, gr:`nom masculin`},
      {w:`esperar`, p:`ɨʃpɨˈɾaɾ`, fr:`attendre ; espérer`, b:`esperar · verbe en -ar`, gr:`verbe`, ff:`Esperar veut d'abord dire « attendre » : esperar o autocarro. Le sens « espérer » existe aussi.`},
      {w:`hora`, p:`ˈɔɾɐ`, fr:`heure ; meia hora = une demi-heure`, b:`hora`, gr:`nom féminin`},
      {w:`conversar`, p:`kõvɨɾˈsaɾ`, fr:`bavarder, discuter`, b:`conversar · verbe en -ar`, gr:`verbe`},
      {w:`voltar a`, p:`voɫˈtaɾ ɐ`, fr:`se remettre à, recommencer ; voltar = revenir`, b:`voltar · verbe en -ar`, gr:`périphrase`},
      {w:`já`, p:`ˈʒa`, fr:`déjà ; tout de suite`, b:`já`, gr:`adverbe`},
      {w:`sair`, p:`sɐˈiɾ`, fr:`sortir ; descendre (d'un transport)`, b:`sair · verbe irrégulier (saio, sais, sai)`, gr:`verbe`},
      {w:`dar`, p:`ˈdaɾ`, fr:`donner`, b:`dar · verbe irrégulier (dou, dás, dá ; passé : dei, deu)`, gr:`verbe`},
      {w:`número`, p:`ˈnumɨɾu`, fr:`numéro ; nombre`, b:`número`, gr:`nom masculin`},
      {w:`conseguir`, p:`kõsɨˈɡiɾ`, fr:`réussir à, arriver à`, b:`conseguir · verbe en -ir (consigo)`, gr:`verbe`},
      {w:`dormir`, p:`duɾˈmiɾ`, fr:`dormir`, b:`dormir · verbe en -ir (durmo, dormes)`, gr:`verbe`}
    ],

    grammar: {
      key: `perf-imperf`,
      cat: `Conjugaison`,
      concept: `<i lang="pt-PT">Perfeito</i> ou <i lang="pt-PT">imperfeito</i> ? Raconter une histoire`,
      excerpt: [
        `<mark>Chovia</mark> muito em Lisboa. Eu <mark>estava</mark> no elétrico e <mark>ia</mark> para casa.`,
        `De repente, o elétrico <mark>parou</mark>. Um rapaz alto, que <mark>tinha</mark> um guarda-chuva amarelo, <mark>perguntou</mark>-me…`,
        `Quando o elétrico <mark>voltou</mark> a andar, já <mark>éramos</mark> amigos.`
      ],
      exp: `<p>Un récit au passé mélange les deux temps, chacun avec son rôle.</p>
<p>L'<b>imperfeito</b> pose le <b>décor</b> : la météo (<i lang="pt-PT">chovia</i>), la situation (<i lang="pt-PT">estava no elétrico</i>), les descriptions (<i lang="pt-PT">tinha um guarda-chuva amarelo</i>), ce qui était en train de se passer (<i lang="pt-PT">ia para casa</i>).</p>
<p>Le <b>perfeito</b> fait <b>avancer l'histoire</b> : chaque événement nouveau, terminé, qu'on pourrait numéroter (<i lang="pt-PT">parou</i>, <i lang="pt-PT">perguntou</i>, <i lang="pt-PT">esperámos</i>, <i lang="pt-PT">saiu</i>).</p>`,
      table: {
        head: [`Imperfeito : le décor`, `Perfeito : les événements`],
        rows: [
          [`chovia, estava, ia para casa`, `o elétrico parou`],
          [`o elétrico estava cheio`, `um rapaz perguntou-me`],
          [`tinha um sotaque brasileiro`, `esperámos meia hora, conversámos`],
          [`já éramos amigos`, `ele saiu na Graça e deu-me o número`],
          [`question : « comment c'était ? »`, `question : « et ensuite, que s'est-il passé ? »`]
        ]
      },
      compare: `<p>C'est exactement le partage <b>imparfait / passé composé</b> du français : « il pleuvait, j'étais dans le tram… tout à coup, le tram s'est arrêté ». Si le temps vous paraît naturel en français, il l'est presque toujours en portugais.</p>
<p>Seule différence de forme : là où le français écrit un passé composé avec « avoir » ou « être », le portugais emploie le <i lang="pt-PT">perfeito</i> en un seul mot.</p>`,
      also: [
        `<b>Há + durée</b> pour situer un souvenir : <i lang="pt-PT">há dois anos</i> = « il y a deux ans ».`,
        `<b>Pronom après le verbe</b> : <i lang="pt-PT">perguntou-me</i>, <i lang="pt-PT">deu-me</i>. Dans une phrase affirmative, le pronom se place après le verbe, avec un trait d'union.`,
        `<b>O 28</b> : le tram jaune le plus célèbre de Lisbonne relie Martim Moniz à Campo de Ourique en passant par Graça, l'Alfama et le Chiado.`
      ]
    }
  };

  /* ─── T5 — O que estás a fazer? ──────────────── */
  var T5 = {
    id: `a2-5`, level: `A2`,
    title: `O que estás a fazer?`,
    titleFr: `Qu'est-ce que tu fais ?`,
    theme: `Au téléphone · samedi matin`,
    sentences: [
      [
        {w:`É sábado de manhã`, p:`ˈɛ ˈsabɐdu dɨ mɐˈɲɐ̃`, t:`c'est samedi matin`},
        {w:`e o telemóvel da Marta toca.`, p:`i u tɛlɛˈmɔvɛɫ dɐ ˈmaɾtɐ ˈtɔkɐ`, t:`et le portable de Marta sonne`}
      ],
      [
        {w:`— Olá, mana!`, p:`ɔˈla ˈmɐnɐ`, t:`salut, sœurette !`},
        {w:`O que estás a fazer?`, p:`u kɨ ɨʃˈtaz ɐ fɐˈzeɾ`, t:`qu'est-ce que tu es en train de faire ?`}
      ],
      [
        {w:`— Estou a ler o jornal`, p:`ɨʃˈto ɐ ˈleɾ u ʒuɾˈnaɫ`, t:`je suis en train de lire le journal`},
        {w:`na varanda.`, p:`nɐ vɐˈɾɐ̃dɐ`, t:`sur le balcon`}
      ],
      [
        {w:`— E o Rui?`, p:`i u ˈʁuj`, t:`et Rui ?`}
      ],
      [
        {w:`— Está na cozinha.`, p:`ɨʃˈta nɐ kuˈziɲɐ`, t:`il est dans la cuisine`},
        {w:`Está a preparar o almoço.`, p:`ɨʃˈta ɐ pɾɨpɐˈɾaɾ u aɫˈmosu`, t:`il est en train de préparer le déjeuner`}
      ],
      [
        {w:`Ouve-se a voz do Rui:`, p:`ˈovɨsɨ ɐ ˈvɔʒ du ˈʁuj`, t:`on entend la voix de Rui`},
        {w:`«Estou fazendo feijoada!»`, p:`ɨʃˈto fɐˈzẽdu fɐjʒuˈadɐ`, t:`je fais une feijoada ! (tournure brésilienne)`}
      ],
      [
        {w:`— Ouviste?`, p:`oˈviʃtɨ`, t:`tu as entendu ?`},
        {w:`Ele diz «fazendo»,`, p:`ˈelɨ ˈdiʃ fɐˈzẽdu`, t:`il dit « fazendo »`},
        {w:`à brasileira.`, p:`a bɾɐziˈlɐjɾɐ`, t:`à la brésilienne`, x:1}
      ],
      [
        {w:`Aqui dizemos «a fazer».`, p:`ɐˈki diˈzemuz ɐ fɐˈzeɾ`, t:`ici, on dit « a fazer »`}
      ],
      [
        {w:`— Eu sei!`, p:`ˈew ˈsɐj`, t:`je sais !`},
        {w:`E o gato?`, p:`i u ˈɡatu`, t:`et le chat ?`}
      ],
      [
        {w:`— O gato está a dormir`, p:`u ˈɡatu ɨʃˈta ɐ duɾˈmiɾ`, t:`le chat est en train de dormir`},
        {w:`no sofá,`, p:`nu suˈfa`, t:`sur le canapé`},
        {w:`como sempre.`, p:`ˈkomu ˈsẽpɾɨ`, t:`comme toujours`}
      ],
      [
        {w:`— Que inveja!`, p:`kɨ ĩˈvɐʒɐ`, t:`je suis jalouse ! (litt. « quelle envie ! »)`, x:1},
        {w:`Eu estou a trabalhar`, p:`ˈew ɨʃˈto ɐ tɾɐbɐˈʎaɾ`, t:`moi, je suis en train de travailler`},
        {w:`no escritório…`, p:`nu ɨʃkɾiˈtɔɾju`, t:`au bureau…`, ff:1}
      ],
      [
        {w:`— Então vem almoçar connosco!`, p:`ẽˈtɐ̃w ˈvɐ̃j aɫmuˈsaɾ kuˈnoʃku`, t:`alors viens déjeuner avec nous !`},
        {w:`A feijoada está quase pronta.`, p:`ɐ fɐjʒuˈadɐ ɨʃˈta ˈkwazɨ ˈpɾõtɐ`, t:`la feijoada est presque prête`, ff:1}
      ]
    ],

    vocabulary: [
      {w:`tocar`, p:`tuˈkaɾ`, fr:`sonner ; jouer (d'un instrument) ; toucher`, b:`tocar · verbe en -ar`, gr:`verbe`},
      {w:`mana`, p:`ˈmɐnɐ`, fr:`sœurette (familier) ; mano = frérot`, b:`mano, mana`, gr:`nom`},
      {w:`jornal`, p:`ʒuɾˈnaɫ`, fr:`journal (presse)`, b:`jornal (pl. jornais)`, gr:`nom masculin`},
      {w:`ouvir`, p:`oˈviɾ`, fr:`entendre, écouter`, b:`ouvir · verbe irrégulier (oiço / ouço, ouves)`, gr:`verbe`},
      {w:`feijoada`, p:`fɐjʒuˈadɐ`, fr:`ragoût de haricots et de viandes (plat portugais et brésilien)`, b:`feijão = haricot`, gr:`nom féminin`},
      {w:`à brasileira`, p:`a bɾɐziˈlɐjɾɐ`, fr:`à la brésilienne ; à portuguesa = à la portugaise`, b:`brasileiro`, gr:`locution adverbiale`},
      {w:`gato`, p:`ˈɡatu`, fr:`chat`, b:`gato, gata`, gr:`nom masculin`},
      {w:`inveja`, p:`ĩˈvɐʒɐ`, fr:`envie, jalousie ; que inveja! = je t'envie !`, b:`inveja`, gr:`nom féminin`},
      {w:`escritório`, p:`ɨʃkɾiˈtɔɾju`, fr:`bureau (lieu de travail)`, b:`escritório`, gr:`nom masculin`, ff:`≠ « écritoire ». Le meuble « bureau » se dit secretária.`},
      {w:`quase`, p:`ˈkwazɨ`, fr:`presque`, b:`quase`, gr:`adverbe`},
      {w:`pronto`, p:`ˈpɾõtu`, fr:`prêt ; pronto! = bon, voilà !`, b:`pronto, pronta`, gr:`adjectif`, ff:`≠ « prompt ». Pronto = prêt. À l'oral, pronto! clôt une discussion : « bon, voilà ».`}
    ],

    grammar: {
      key: `estar-a`,
      cat: `Conjugaison`,
      concept: `<i lang="pt-PT">Estar a</i> + infinitif : l'action en cours`,
      excerpt: [
        `— O que <mark>estás a fazer</mark>? — <mark>Estou a ler</mark> o jornal na varanda.`,
        `O Rui <mark>está a preparar</mark> o almoço. O gato <mark>está a dormir</mark> no sofá.`,
        `Ele diz «<mark>fazendo</mark>», à brasileira. Aqui dizemos «<mark>a fazer</mark>».`
      ],
      exp: `<p>Pour dire qu'une action est <b>en train de se faire</b>, le portugais du Portugal utilise <b>estar a + infinitif</b> : <i lang="pt-PT">estou a ler</i> = « je suis en train de lire ».</p>
<p>Seul <i lang="pt-PT">estar</i> se conjugue ; <i lang="pt-PT">a</i> et l'infinitif ne bougent pas. La tournure marche à tous les temps : <i lang="pt-PT">estava a dormir</i> (il était en train de dormir).</p>
<p>Le Brésil dit la même chose avec le <b>gérondif</b> : <i lang="pt-BR">estou lendo</i>, <i lang="pt-BR">estou fazendo</i>. C'est ce qu'entend Marta quand Rui crie depuis la cuisine.</p>`,
      table: {
        head: [`Personne`, `Portugal`, `Brésil`],
        rows: [
          [`eu`, `<b>estou a</b> ler`, `estou lendo`],
          [`tu`, `<b>estás a</b> fazer`, `(você) está fazendo`],
          [`ele / ela / você`, `<b>está a</b> preparar`, `está preparando`],
          [`nós`, `<b>estamos a</b> trabalhar`, `estamos trabalhando`],
          [`eles / elas / vocês`, `<b>estão a</b> dormir`, `estão dormindo`]
        ]
      },
      compare: `<p>En français, « je lis » peut vouloir dire « je suis en train de lire ». En portugais, on marque plus souvent l'action en cours : à la question <i lang="pt-PT">O que estás a fazer?</i>, on répond <i lang="pt-PT">estou a ler</i> plutôt que <i lang="pt-PT">leio</i>.</p>
<p>Le présent simple garde les habitudes : <i lang="pt-PT">leio o jornal todos os dias</i> (je lis le journal tous les jours).</p>`,
      also: [
        `<b>Vem!</b> : impératif de <i lang="pt-PT">vir</i> avec <i lang="pt-PT">tu</i>. <i lang="pt-PT">Vem almoçar connosco</i> = « viens déjeuner avec nous ».`,
        `<b>Ouve-se</b> : « on entend ». Le pronom <i lang="pt-PT">se</i> rend le verbe impersonnel, comme « on » en français.`,
        `<b>Mana, mano</b> : façon affectueuse d'appeler sa sœur ou son frère.`
      ]
    }
  };

  /* ─── T6 — Férias nos Açores ─────────────────── */
  var T6 = {
    id: `a2-6`, level: `A2`,
    title: `Férias nos Açores`,
    titleFr: `Vacances aux Açores`,
    theme: `Projets · Açores`,
    sentences: [
      [
        {w:`Este verão,`, p:`ˈeʃtɨ vɨˈɾɐ̃w`, t:`cet été`},
        {w:`a Marta e o Rui vão passar as férias`, p:`ɐ ˈmaɾtɐ i u ˈʁuj ˈvɐ̃w pɐˈsaɾ ɐʃ ˈfɛɾjɐʃ`, t:`Marta et Rui vont passer leurs vacances`},
        {w:`nos Açores.`, p:`nuz ɐˈsoɾɨʃ`, t:`aux Açores`}
      ],
      [
        {w:`Vão apanhar o avião em julho`, p:`ˈvɐ̃w ɐpɐˈɲaɾ u ɐviˈɐ̃w ɐ̃j ˈʒuʎu`, t:`ils vont prendre l'avion en juillet`},
        {w:`e vão ficar dez dias`, p:`i ˈvɐ̃w fiˈkaɾ ˈdɛʒ ˈdiɐʃ`, t:`et vont rester dix jours`},
        {w:`em São Miguel.`, p:`ɐ̃j ˈsɐ̃w miˈɡɛɫ`, t:`à São Miguel (la plus grande île)`}
      ],
      [
        {w:`— O que vamos fazer lá?`, p:`u kɨ ˈvɐmuʃ fɐˈzeɾ ˈla`, t:`qu'est-ce qu'on va faire là-bas ?`},
        {w:`— pergunta o Rui.`, p:`pɨɾˈɡũtɐ u ˈʁuj`, t:`demande Rui`}
      ],
      [
        {w:`— Primeiro,`, p:`pɾiˈmɐjɾu`, t:`d'abord`},
        {w:`vamos ver as Sete Cidades:`, p:`ˈvɐmuʒ ˈveɾ ɐʃ ˈsɛtɨ siˈdadɨʃ`, t:`on va voir les Sete Cidades`},
        {w:`há dois lagos,`, p:`ˈa ˈdojʒ ˈlaɡuʃ`, t:`il y a deux lacs`},
        {w:`um verde e um azul.`, p:`ũ ˈveɾdɨ i ũ ɐˈzuɫ`, t:`un vert et un bleu`}
      ],
      [
        {w:`Depois,`, p:`dɨˈpojʃ`, t:`ensuite`},
        {w:`vamos tomar banho`, p:`ˈvɐmuʃ tuˈmaɾ ˈbɐɲu`, t:`on va se baigner`, x:1},
        {w:`nas águas quentes das Furnas.`, p:`nɐz ˈaɡwɐʃ ˈkẽtɨʒ dɐʃ ˈfuɾnɐʃ`, t:`dans les eaux chaudes de Furnas`}
      ],
      [
        {w:`— E vamos comer o cozido?`, p:`i ˈvɐmuʃ kuˈmeɾ u kuˈzidu`, t:`et on va manger le pot-au-feu ?`}
      ],
      [
        {w:`— Claro!`, p:`ˈklaɾu`, t:`bien sûr !`},
        {w:`Lá, cozinham o cozido`, p:`ˈla kuˈziɲɐ̃w u kuˈzidu`, t:`là-bas, on cuit le pot-au-feu`},
        {w:`debaixo da terra,`, p:`dɨˈbajʃu dɐ ˈtɛʁɐ`, t:`sous la terre`},
        {w:`com o calor do vulcão.`, p:`kõ u kɐˈloɾ du vuɫˈkɐ̃w`, t:`avec la chaleur du volcan`}
      ],
      [
        {w:`— E o tempo?`, p:`i u ˈtẽpu`, t:`et la météo ?`},
        {w:`Nos Açores chove muito.`, p:`nuz ɐˈsoɾɨʃ ˈʃɔvɨ ˈmũjtu`, t:`aux Açores, il pleut beaucoup`}
      ],
      [
        {w:`— Vamos levar impermeáveis.`, p:`ˈvɐmuʒ lɨˈvaɾ ĩpɨɾmiˈavɐjʃ`, t:`on va emporter des imperméables`},
        {w:`E vamos ver baleias!`, p:`i ˈvɐmuʒ ˈveɾ bɐˈlɐjɐʃ`, t:`et on va voir des baleines !`}
      ],
      [
        {w:`— Vai ser`, p:`ˈvaj ˈseɾ`, t:`ça va être`},
        {w:`a melhor viagem do ano!`, p:`ɐ mɨˈʎɔɾ viˈaʒɐ̃j du ˈɐnu`, t:`le meilleur voyage de l'année !`}
      ]
    ],

    vocabulary: [
      {w:`férias`, p:`ˈfɛɾjɐʃ`, fr:`vacances (toujours au pluriel)`, b:`férias`, gr:`nom féminin pluriel`},
      {w:`avião`, p:`ɐviˈɐ̃w`, fr:`avion`, b:`avião (pl. aviões)`, gr:`nom masculin`},
      {w:`julho`, p:`ˈʒuʎu`, fr:`juillet`, b:`julho`, gr:`nom masculin`},
      {w:`São Miguel`, p:`ˈsɐ̃w miˈɡɛɫ`, fr:`São Miguel, la plus grande île des Açores`, b:`São Miguel`, gr:`nom propre`},
      {w:`primeiro`, p:`pɾiˈmɐjɾu`, fr:`premier ; d'abord`, b:`primeiro, primeira`, gr:`adjectif / adverbe`},
      {w:`lago`, p:`ˈlaɡu`, fr:`lac`, b:`lago`, gr:`nom masculin`},
      {w:`tomar banho`, p:`tuˈmaɾ ˈbɐɲu`, fr:`se baigner ; prendre une douche ou un bain`, b:`tomar + banho`, gr:`expression`},
      {w:`cozido`, p:`kuˈzidu`, fr:`pot-au-feu portugais (viandes, chouriço, légumes)`, b:`cozido`, gr:`nom masculin`},
      {w:`cozinhar`, p:`kuziˈɲaɾ`, fr:`cuisiner, faire cuire`, b:`cozinhar · verbe en -ar`, gr:`verbe`},
      {w:`debaixo de`, p:`dɨˈbajʃu dɨ`, fr:`sous, en dessous de`, b:`debaixo`, gr:`locution prépositive`},
      {w:`terra`, p:`ˈtɛʁɐ`, fr:`terre ; pays natal`, b:`terra`, gr:`nom féminin`},
      {w:`vulcão`, p:`vuɫˈkɐ̃w`, fr:`volcan`, b:`vulcão (pl. vulcões)`, gr:`nom masculin`},
      {w:`impermeável`, p:`ĩpɨɾmiˈavɛɫ`, fr:`imperméable (vêtement et adjectif)`, b:`impermeável (pl. impermeáveis)`, gr:`nom masculin / adjectif`},
      {w:`baleia`, p:`bɐˈlɐjɐ`, fr:`baleine`, b:`baleia`, gr:`nom féminin`},
      {w:`melhor`, p:`mɨˈʎɔɾ`, fr:`meilleur ; mieux`, b:`melhor (pl. melhores)`, gr:`adjectif / adverbe`}
    ],

    grammar: {
      key: `ir-inf`,
      cat: `Conjugaison`,
      concept: `<i lang="pt-PT">Ir</i> + infinitif : parler de l'avenir`,
      excerpt: [
        `A Marta e o Rui <mark>vão passar</mark> as férias nos Açores.`,
        `— O que <mark>vamos fazer</mark> lá? — Primeiro, <mark>vamos ver</mark> as Sete Cidades.`,
        `— <mark>Vai ser</mark> a melhor viagem do ano!`
      ],
      exp: `<p>Pour parler de projets, on emploie <b>ir</b> au présent + <b>infinitif</b>, comme « aller + infinitif » en français : <i lang="pt-PT">vamos ver</i> = « nous allons voir ».</p>
<p>Dans la conversation, c'est la façon normale d'exprimer le futur. Le futur simple (<i lang="pt-PT">veremos</i>) existe, mais il sonne écrit ou solennel ; il viendra au niveau B1.</p>`,
      table: {
        head: [`Personne`, `ir`, `+ infinitif`],
        rows: [
          [`eu`, `<b>vou</b>`, `apanhar o avião`],
          [`tu`, `<b>vais</b>`, `levar um impermeável`],
          [`ele / ela / você`, `<b>vai</b>`, `ser a melhor viagem`],
          [`nós`, `<b>vamos</b>`, `ver baleias`],
          [`eles / elas / vocês`, `<b>vão</b>`, `passar as férias nos Açores`]
        ]
      },
      compare: `<p>La construction est identique au français. Seule différence : on évite <i lang="pt-PT">vou ir</i> (« je vais aller »). On dit simplement <i lang="pt-PT">vou aos Açores</i>, le présent de <i lang="pt-PT">ir</i> suffit.</p>
<p><i lang="pt-PT">Vamos!</i> seul veut dire « allons-y ! », et <i lang="pt-PT">vamos ver</i> peut aussi vouloir dire « on verra ».</p>`,
      also: [
        `<b>Superlatif</b> : <i lang="pt-PT">a melhor viagem do ano</i> = « le meilleur voyage de l'année ». <i lang="pt-PT">Melhor</i> est le comparatif irrégulier de <i lang="pt-PT">bom</i>.`,
        `<b>Tomar banho</b> : se baigner à la mer ou dans une source, ou prendre sa douche à la maison.`,
        `<b>Les Açores</b> : neuf îles volcaniques au milieu de l'Atlantique. À Furnas, le <i lang="pt-PT">cozido</i> cuit six heures dans le sol chaud.`
      ]
    }
  };

  /* ─── T7 — A casa do Rui ─────────────────────── */
  var T7 = {
    id: `a2-7`, level: `A2`,
    title: `A casa do Rui`,
    titleFr: `La maison de Rui`,
    theme: `Logement · arrivée à Lisbonne`,
    sentences: [
      [
        {w:`Quando o Rui chegou a Lisboa,`, p:`ˈkwɐ̃du u ˈʁuj ʃɨˈɡo ɐ liʒˈboɐ`, t:`quand Rui est arrivé à Lisbonne`},
        {w:`ficou em casa de um amigo.`, p:`fiˈko ɐ̃j ˈkazɐ dɨ ũ ɐˈmiɡu`, t:`il est resté chez un ami (ficar = rester)`}
      ],
      [
        {w:`Ficou lá três meses,`, p:`fiˈko ˈla ˈtɾeʒ ˈmezɨʃ`, t:`il y est resté trois mois`},
        {w:`a dormir no sofá.`, p:`ɐ duɾˈmiɾ nu suˈfa`, t:`à dormir sur le canapé`}
      ],
      [
        {w:`Depois, encontrou um apartamento.`, p:`dɨˈpojz ẽkõˈtɾo ũ ɐpɐɾtɐˈmẽtu`, t:`ensuite, il a trouvé un appartement`},
        {w:`Fica na Graça,`, p:`ˈfikɐ nɐ ˈɡɾasɐ`, t:`il se trouve à Graça (ficar = se trouver)`},
        {w:`perto do miradouro.`, p:`ˈpɛɾtu du miɾɐˈdoɾu`, t:`près du belvédère`}
      ],
      [
        {w:`Quando viu a vista do terraço,`, p:`ˈkwɐ̃du ˈviw ɐ ˈviʃtɐ du tɨˈʁasu`, t:`quand il a vu la vue depuis la terrasse`},
        {w:`ficou de boca aberta.`, p:`fiˈko dɨ ˈbokɐ ɐˈbɛɾtɐ`, t:`il est resté bouche bée`, x:1}
      ],
      [
        {w:`— Fico com ele!`, p:`ˈfiku kõ ˈelɨ`, t:`je le prends ! (ficar com = garder, prendre)`},
        {w:`— disse ao senhorio.`, p:`ˈdisɨ aw sɨɲuˈɾiu`, t:`a-t-il dit au propriétaire`}
      ],
      [
        {w:`O apartamento é pequeno`, p:`u ɐpɐɾtɐˈmẽtu ˈɛ pɨˈkenu`, t:`l'appartement est petit`},
        {w:`e fica no último andar.`, p:`i ˈfikɐ nu ˈuɫtimu ɐ̃ˈdaɾ`, t:`et se trouve au dernier étage`}
      ],
      [
        {w:`No inverno,`, p:`nu ĩˈvɛɾnu`, t:`en hiver`},
        {w:`a casa fica muito fria.`, p:`ɐ ˈkazɐ ˈfikɐ ˈmũjtu ˈfɾiɐ`, t:`la maison devient très froide (ficar = devenir)`}
      ],
      [
        {w:`O Rui ficou constipado`, p:`u ˈʁuj fiˈko kõʃtiˈpadu`, t:`Rui a attrapé un rhume`, ff:1},
        {w:`na primeira semana!`, p:`nɐ pɾiˈmɐjɾɐ sɨˈmɐnɐ`, t:`dès la première semaine !`}
      ],
      [
        {w:`Mas não ficou triste:`, p:`mɐʒ ˈnɐ̃w fiˈko ˈtɾiʃtɨ`, t:`mais il ne s'est pas laissé abattre`},
        {w:`comprou um aquecedor`, p:`kõˈpɾo ũ ɐkɛsɨˈdoɾ`, t:`il a acheté un radiateur`},
        {w:`e ficou tudo bem.`, p:`i fiˈko ˈtudu ˈbɐ̃j`, t:`et tout s'est arrangé`}
      ],
      [
        {w:`O Rui ficou de mostrar a casa`, p:`u ˈʁuj fiˈko dɨ muʃˈtɾaɾ ɐ ˈkazɐ`, t:`Rui a promis de montrer la maison`},
        {w:`à avó Rosa`, p:`a ɐˈvɔ ˈʁɔzɐ`, t:`à grand-mère Rosa`},
        {w:`em agosto.`, p:`ɐ̃j ɐˈɡoʃtu`, t:`en août`}
      ]
    ],

    vocabulary: [
      {w:`ficar`, p:`fiˈkaɾ`, fr:`rester ; se trouver ; devenir (selon le contexte)`, b:`ficar · verbe en -ar (passé : fiquei, ficou)`, gr:`verbe`},
      {w:`mês`, p:`ˈmeʃ`, fr:`mois`, b:`mês (pl. meses)`, gr:`nom masculin`},
      {w:`encontrar`, p:`ẽkõˈtɾaɾ`, fr:`trouver ; rencontrer`, b:`encontrar · verbe en -ar`, gr:`verbe`},
      {w:`perto de`, p:`ˈpɛɾtu dɨ`, fr:`près de`, b:`perto`, gr:`locution prépositive`},
      {w:`miradouro`, p:`miɾɐˈdoɾu`, fr:`belvédère, point de vue panoramique`, b:`miradouro`, gr:`nom masculin`},
      {w:`vista`, p:`ˈviʃtɐ`, fr:`vue`, b:`vista`, gr:`nom féminin`},
      {w:`terraço`, p:`tɨˈʁasu`, fr:`terrasse (d'une maison)`, b:`terraço`, gr:`nom masculin`},
      {w:`ficar de boca aberta`, p:`fiˈkaɾ dɨ ˈbokɐ ɐˈbɛɾtɐ`, fr:`rester bouche bée`, b:`boca = bouche`, gr:`expression`},
      {w:`ficar com`, p:`fiˈkaɾ kõ`, fr:`garder, prendre (ce que l'on choisit)`, b:`ficar`, gr:`construction`},
      {w:`senhorio`, p:`sɨɲuˈɾiu`, fr:`propriétaire bailleur`, b:`senhorio, senhoria`, gr:`nom masculin`},
      {w:`último`, p:`ˈuɫtimu`, fr:`dernier`, b:`último, última`, gr:`adjectif`},
      {w:`inverno`, p:`ĩˈvɛɾnu`, fr:`hiver`, b:`inverno`, gr:`nom masculin`},
      {w:`constipado`, p:`kõʃtiˈpadu`, fr:`enrhumé ; ficar constipado = attraper un rhume`, b:`constipado, constipada`, gr:`adjectif`, ff:`≠ « constipé » ! Constipado = enrhumé. Une constipation se dit prisão de ventre.`},
      {w:`aquecedor`, p:`ɐkɛsɨˈdoɾ`, fr:`radiateur, chauffage d'appoint`, b:`aquecer = chauffer`, gr:`nom masculin`},
      {w:`ficar de`, p:`fiˈkaɾ dɨ`, fr:`promettre de, convenir de`, b:`ficar`, gr:`construction`},
      {w:`mostrar`, p:`muʃˈtɾaɾ`, fr:`montrer`, b:`mostrar · verbe en -ar`, gr:`verbe`}
    ],

    grammar: {
      key: `ficar`,
      cat: `Grammaire fondamentale`,
      concept: `<i lang="pt-PT">Ficar</i> : rester, se trouver, devenir`,
      excerpt: [
        `<mark>Ficou</mark> em casa de um amigo. <mark>Ficou</mark> lá três meses.`,
        `O apartamento <mark>fica</mark> na Graça. No inverno, a casa <mark>fica</mark> muito fria.`,
        `— <mark>Fico com</mark> ele! O Rui <mark>ficou de</mark> mostrar a casa à avó Rosa.`
      ],
      exp: `<p><i lang="pt-PT">Ficar</i> est l'un des verbes les plus utilisés du portugais. Son sens change selon ce qui le suit, mais l'idée de départ est toujours la même : <b>se retrouver dans un état ou un lieu</b>.</p>
<p>Il est régulier, avec un changement d'orthographe devant <i lang="pt-PT">e</i> pour garder le son « k » : <i lang="pt-PT">fiquei</i> (je suis resté), comme <i lang="pt-PT">tocar</i> → <i lang="pt-PT">toquei</i>.</p>`,
      table: {
        head: [`Construction`, `Sens`, `Exemple`],
        rows: [
          [`ficar + lieu`, `rester`, `Ficou em casa de um amigo.`],
          [`ficar (lieu fixe)`, `se trouver, être situé`, `O apartamento fica na Graça.`],
          [`ficar + adjectif`, `devenir (changement d'état)`, `A casa fica fria. Ficou constipado.`],
          [`ficar com`, `garder, prendre`, `Fico com ele!`],
          [`ficar de + infinitif`, `promettre de, convenir de`, `Ficou de mostrar a casa.`],
          [`ficar bem / mal`, `aller bien / mal (vêtement, attitude)`, `Esse casaco fica-te bem.`]
        ]
      },
      compare: `<p>Le français a besoin de plusieurs verbes pour ces sens : rester, se trouver, devenir, garder. Pour traduire <i lang="pt-PT">ficar</i>, demandez-vous ce qui <b>change ou ne change pas</b> : on reste quelque part, ou on devient quelque chose.</p>
<p><i lang="pt-PT">Ficar</i> + adjectif est souvent plus naturel que « devenir » : <i lang="pt-PT">ficou contente</i> = « il a été content », « ça lui a fait plaisir ».</p>`,
      also: [
        `<b>Ficar de boca aberta</b> : « rester bouche bée ».`,
        `<b>A + infinitif</b> : <i lang="pt-PT">a dormir no sofá</i> = « en dormant », « à dormir sur le canapé ». C'est la tournure typique du Portugal.`,
        `<b>Os miradouros</b> de Lisbonne (Graça, Senhora do Monte, Santa Luzia) offrent les plus belles vues sur la ville et le Tage.`
      ]
    }
  };

  /* ─── T8 — Uma encomenda para o Brasil ───────── */
  var T8 = {
    id: `a2-8`, level: `A2`,
    title: `Uma encomenda para o Brasil`,
    titleFr: `Un colis pour le Brésil`,
    theme: `La poste · démarches`,
    sentences: [
      [
        {w:`O Rui vai aos correios`, p:`u ˈʁuj ˈvaj awʃ kuˈʁɐjuʃ`, t:`Rui va à la poste`},
        {w:`para mandar uma encomenda`, p:`ˈpɐɾɐ mɐ̃ˈdaɾ ˈumɐ ẽkuˈmẽdɐ`, t:`pour envoyer un colis`},
        {w:`para a mãe.`, p:`ˈpɐɾɐ ɐ ˈmɐ̃j`, t:`à sa mère`}
      ],
      [
        {w:`A mãe dele vive em São Paulo`, p:`ɐ ˈmɐ̃j ˈdelɨ ˈvivɨ ɐ̃j ˈsɐ̃w ˈpawlu`, t:`sa mère vit à São Paulo`},
        {w:`e o aniversário dela`, p:`i u ɐnivɨɾˈsaɾju ˈdɛlɐ`, t:`et son anniversaire`},
        {w:`é na próxima semana.`, p:`ˈɛ nɐ ˈpɾɔsimɐ sɨˈmɐnɐ`, t:`est la semaine prochaine`}
      ],
      [
        {w:`Na caixa, há um xaile,`, p:`nɐ ˈkajʃɐ ˈa ũ ˈʃajlɨ`, t:`dans la boîte, il y a un châle`},
        {w:`um livro de poemas`, p:`ũ ˈlivɾu dɨ puˈemɐʃ`, t:`un livre de poèmes`},
        {w:`e chá dos Açores.`, p:`i ˈʃa duz ɐˈsoɾɨʃ`, t:`et du thé des Açores`}
      ],
      [
        {w:`— Bom dia.`, p:`ˈbõ ˈdiɐ`, t:`bonjour`},
        {w:`Quanto custa enviar isto`, p:`ˈkwɐ̃tu ˈkuʃtɐ ẽviˈaɾ ˈiʃtu`, t:`combien coûte l'envoi de ceci`},
        {w:`para o Brasil?`, p:`ˈpɐɾɐ u bɾɐˈziɫ`, t:`au Brésil ? (para : destination)`}
      ],
      [
        {w:`— Por avião,`, p:`puɾ ɐviˈɐ̃w`, t:`par avion (por : moyen)`},
        {w:`são trinta euros.`, p:`ˈsɐ̃w ˈtɾĩtɐ ˈewɾuʃ`, t:`c'est trente euros`},
        {w:`Por barco, é mais barato,`, p:`puɾ ˈbaɾku ˈɛ ˈmajʒ bɐˈɾatu`, t:`par bateau, c'est moins cher`},
        {w:`mas demora um mês.`, p:`mɐʒ dɨˈmɔɾɐ ũ ˈmeʃ`, t:`mais ça prend un mois`}
      ],
      [
        {w:`— Por avião, então.`, p:`puɾ ɐviˈɐ̃w ẽˈtɐ̃w`, t:`par avion, alors`},
        {w:`Tem de chegar`, p:`ˈtɐ̃j dɨ ʃɨˈɡaɾ`, t:`il doit arriver`},
        {w:`antes do dia quinze.`, p:`ˈɐ̃tɨʒ du ˈdiɐ ˈkĩzɨ`, t:`avant le quinze`}
      ],
      [
        {w:`— Paga por cartão`, p:`ˈpaɡɐ puɾ kɐɾˈtɐ̃w`, t:`vous payez par carte`},
        {w:`ou em dinheiro?`, p:`o ɐ̃j diˈɲɐjɾu`, t:`ou en espèces ?`}
      ],
      [
        {w:`— Por cartão.`, p:`puɾ kɐɾˈtɐ̃w`, t:`par carte`},
        {w:`Obrigado pela ajuda!`, p:`ɔbɾiˈɡadu pɨlɐ ɐˈʒudɐ`, t:`merci pour votre aide ! (por + a)`}
      ],
      [
        {w:`À saída,`, p:`a sɐˈidɐ`, t:`en sortant`},
        {w:`o Rui passa pelo jardim da Estrela`, p:`u ˈʁuj ˈpasɐ pɨlu ʒɐɾˈdĩ dɐ ɨʃˈtɾelɐ`, t:`Rui passe par le jardin da Estrela (por + o)`},
        {w:`e senta-se num banco.`, p:`i ˈsẽtɐsɨ nũ ˈbɐ̃ku`, t:`et s'assoit sur un banc`, ff:1}
      ],
      [
        {w:`Escreve uma mensagem para a mãe:`, p:`ɨʃˈkɾɛvɨ ˈumɐ mẽˈsaʒɐ̃j ˈpɐɾɐ ɐ ˈmɐ̃j`, t:`il écrit un message à sa mère`},
        {w:`«A tua prenda`, p:`ɐ ˈtuɐ ˈpɾẽdɐ`, t:`ton cadeau`},
        {w:`já está a caminho!»`, p:`ˈʒa ɨʃˈta ɐ kɐˈmiɲu`, t:`est déjà en route !`, x:1}
      ]
    ],

    vocabulary: [
      {w:`mandar`, p:`mɐ̃ˈdaɾ`, fr:`envoyer ; ordonner`, b:`mandar · verbe en -ar`, gr:`verbe`},
      {w:`encomenda`, p:`ẽkuˈmẽdɐ`, fr:`colis ; commande`, b:`encomenda`, gr:`nom féminin`},
      {w:`aniversário`, p:`ɐnivɨɾˈsaɾju`, fr:`anniversaire`, b:`aniversário`, gr:`nom masculin`},
      {w:`caixa`, p:`ˈkajʃɐ`, fr:`boîte ; caisse (magasin)`, b:`caixa`, gr:`nom féminin`},
      {w:`xaile`, p:`ˈʃajlɨ`, fr:`châle (Brésil : xale)`, b:`xaile`, gr:`nom masculin`},
      {w:`livro`, p:`ˈlivɾu`, fr:`livre`, b:`livro`, gr:`nom masculin`},
      {w:`poema`, p:`puˈemɐ`, fr:`poème (masculin, comme en français)`, b:`poema`, gr:`nom masculin`},
      {w:`chá`, p:`ˈʃa`, fr:`thé (les Açores ont les seules plantations de thé d'Europe)`, b:`chá`, gr:`nom masculin`},
      {w:`enviar`, p:`ẽviˈaɾ`, fr:`envoyer`, b:`enviar · verbe en -ar`, gr:`verbe`},
      {w:`barato`, p:`bɐˈɾatu`, fr:`bon marché, pas cher`, b:`barato, barata`, gr:`adjectif`},
      {w:`demorar`, p:`dɨmuˈɾaɾ`, fr:`prendre du temps, tarder`, b:`demorar · verbe en -ar`, gr:`verbe`, ff:`≠ « demeurer ». Demora um mês = ça prend un mois.`},
      {w:`antes de`, p:`ˈɐ̃tɨʒ dɨ`, fr:`avant (de)`, b:`antes`, gr:`locution prépositive`},
      {w:`cartão`, p:`kɐɾˈtɐ̃w`, fr:`carte (bancaire, de visite) ; carton`, b:`cartão (pl. cartões)`, gr:`nom masculin`},
      {w:`dinheiro`, p:`diˈɲɐjɾu`, fr:`argent ; em dinheiro = en espèces`, b:`dinheiro`, gr:`nom masculin`},
      {w:`ajuda`, p:`ɐˈʒudɐ`, fr:`aide`, b:`ajuda`, gr:`nom féminin`},
      {w:`saída`, p:`sɐˈidɐ`, fr:`sortie ; entrada = entrée`, b:`saída`, gr:`nom féminin`},
      {w:`jardim`, p:`ʒɐɾˈdĩ`, fr:`jardin public, parc`, b:`jardim (pl. jardins)`, gr:`nom masculin`},
      {w:`sentar-se`, p:`sẽˈtaɾsɨ`, fr:`s'asseoir`, b:`sentar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`banco`, p:`ˈbɐ̃ku`, fr:`banc ; banque`, b:`banco`, gr:`nom masculin`, ff:`Banco veut dire à la fois « banc » et « banque ». C'est le contexte qui tranche.`},
      {w:`prenda`, p:`ˈpɾẽdɐ`, fr:`cadeau (Portugal ; Brésil : presente)`, b:`prenda`, gr:`nom féminin`},
      {w:`a caminho`, p:`ɐ kɐˈmiɲu`, fr:`en route, en chemin`, b:`caminho = chemin`, gr:`locution adverbiale`}
    ],

    grammar: {
      key: `por-para`,
      cat: `Grammaire fondamentale`,
      concept: `<i lang="pt-PT">Por</i> ou <i lang="pt-PT">para</i> ?`,
      excerpt: [
        `O Rui vai aos correios <mark>para</mark> mandar uma encomenda <mark>para</mark> a mãe.`,
        `— <mark>Por</mark> avião, são trinta euros. <mark>Por</mark> barco, é mais barato.`,
        `Obrigado <mark>pela</mark> ajuda! O Rui passa <mark>pelo</mark> jardim da Estrela.`
      ],
      exp: `<p>Les deux se traduisent souvent par « pour » ou « par », mais ils ne se remplacent jamais l'un l'autre.</p>
<p><b>Para</b> regarde vers un <b>but</b> : la destination (<i lang="pt-PT">para o Brasil</i>), le destinataire (<i lang="pt-PT">para a mãe</i>), l'objectif (<i lang="pt-PT">para mandar</i>), une échéance (<i lang="pt-PT">para amanhã</i>).</p>
<p><b>Por</b> exprime le <b>chemin ou la cause</b> : le moyen (<i lang="pt-PT">por avião</i>, <i lang="pt-PT">por cartão</i>), le passage (<i lang="pt-PT">passa pelo jardim</i>), la raison (<i lang="pt-PT">obrigado pela ajuda</i>), l'échange (<i lang="pt-PT">por trinta euros</i>).</p>
<p><i lang="pt-PT">Por</i> se contracte avec l'article : <i lang="pt-PT">pelo, pela, pelos, pelas</i>. <i lang="pt-PT">Para</i> ne se contracte pas à l'écrit (à l'oral, on entend <i lang="pt-PT">pra</i>, <i lang="pt-PT">pró</i>).</p>`,
      table: {
        head: [``, `para (→ but)`, `por (→ chemin, cause)`],
        rows: [
          [`lieu`, `vou <b>para</b> casa (destination)`, `passo <b>pelo</b> jardim (traversée)`],
          [`personne`, `uma prenda <b>para</b> a mãe`, `escrito <b>por</b> Pessoa (agent)`],
          [`raison / but`, `<b>para</b> mandar (afin de)`, `obrigado <b>pela</b> ajuda (à cause de)`],
          [`moyen`, `—`, `<b>por</b> avião, <b>por</b> cartão`],
          [`temps`, `<b>para</b> o dia 15 (échéance)`, `<b>por</b> uma semana (durée approximative)`],
          [`échange`, `—`, `vendi-o <b>por</b> trinta euros`]
        ]
      },
      compare: `<p>Le piège classique : « merci pour » se dit <i lang="pt-PT">obrigado <b>por</b></i>, parce qu'on remercie <b>à cause de</b> quelque chose : <i lang="pt-PT">obrigado pela prenda</i>, <i lang="pt-PT">obrigado por tudo</i>.</p>
<p>« Par » reste presque toujours <i lang="pt-PT">por</i> : <i lang="pt-PT">por avião</i>, <i lang="pt-PT">por aqui</i> (par ici), <i lang="pt-PT">por exemplo</i>.</p>`,
      also: [
        `<b>Pronominal</b> : <i lang="pt-PT">senta-se</i> = « il s'assoit ». Le pronom suit le verbe dans une phrase affirmative.`,
        `<b>Payer</b> : <i lang="pt-PT">pagar por cartão</i> ou <i lang="pt-PT">com cartão</i>, mais <i lang="pt-PT">em dinheiro</i>.`,
        `<b>Os CTT</b> : la poste portugaise (<i lang="pt-PT">Correios de Portugal</i>). On dit <i lang="pt-PT">ir aos correios</i>.`
      ]
    }
  };

  /* ─── T9 — O telemóvel perdido ───────────────── */
  var T9 = {
    id: `a2-9`, level: `A2`,
    title: `O telemóvel perdido`,
    titleFr: `Le portable perdu`,
    theme: `Objet perdu · taxi`,
    sentences: [
      [
        {w:`Ontem à noite,`, p:`ˈõtɐ̃j a ˈnojtɨ`, t:`hier soir`},
        {w:`a Marta perdeu o telemóvel.`, p:`ɐ ˈmaɾtɐ pɨɾˈdew u tɛlɛˈmɔvɛɫ`, t:`Marta a perdu son portable`}
      ],
      [
        {w:`Procurou-o na mala,`, p:`pɾukuˈɾowu nɐ ˈmalɐ`, t:`elle l'a cherché dans son sac`, ff:1},
        {w:`nos bolsos, no chão…`, p:`nuʒ ˈboɫsuʃ nu ˈʃɐ̃w`, t:`dans ses poches, par terre…`},
        {w:`nada!`, p:`ˈnadɐ`, t:`rien !`}
      ],
      [
        {w:`— Onde é que o deixei?`, p:`ˈõdɨ ˈɛ kɨ u dɐjˈʃɐj`, t:`où est-ce que je l'ai laissé ?`},
        {w:`— perguntou ao Rui.`, p:`pɨɾɡũˈto aw ˈʁuj`, t:`a-t-elle demandé à Rui`}
      ],
      [
        {w:`— Talvez no táxi.`, p:`taɫˈveʒ nu ˈtaksi`, t:`peut-être dans le taxi`},
        {w:`Vou ligar para o teu número.`, p:`ˈvo liˈɡaɾ ˈpɐɾɐ u ˈtew ˈnumɨɾu`, t:`je vais appeler ton numéro`}
      ],
      [
        {w:`O Rui ligou`, p:`u ˈʁuj liˈɡo`, t:`Rui a appelé`},
        {w:`e alguém atendeu:`, p:`i aɫˈɡɐ̃j ɐtẽˈdew`, t:`et quelqu'un a répondu`, ff:1},
        {w:`era o taxista!`, p:`ˈɛɾɐ u takˈsiʃtɐ`, t:`c'était le chauffeur de taxi !`}
      ],
      [
        {w:`— Encontrei-o`, p:`ẽkõˈtɾɐju`, t:`je l'ai trouvé`},
        {w:`no banco de trás.`, p:`nu ˈbɐ̃ku dɨ ˈtɾaʃ`, t:`sur la banquette arrière`},
        {w:`Quer vir buscá-lo?`, p:`ˈkɛɾ ˈviɾ buʃˈkalu`, t:`vous voulez venir le chercher ?`}
      ],
      [
        {w:`— Sim, claro!`, p:`ˈsĩ ˈklaɾu`, t:`oui, bien sûr !`},
        {w:`Onde é que o posso encontrar?`, p:`ˈõdɨ ˈɛ kɨ u ˈpɔsu ẽkõˈtɾaɾ`, t:`où est-ce que je peux vous retrouver ?`}
      ],
      [
        {w:`— Estou no Rossio.`, p:`ɨʃˈto nu ʁuˈsiu`, t:`je suis au Rossio`},
        {w:`Espero-vos aqui.`, p:`ɨʃˈpɛɾuvuz ɐˈki`, t:`je vous attends ici`}
      ],
      [
        {w:`A Marta e o Rui`, p:`ɐ ˈmaɾtɐ i u ˈʁuj`, t:`Marta et Rui`},
        {w:`foram lá a correr.`, p:`ˈfoɾɐ̃w ˈla ɐ kuˈʁeɾ`, t:`y sont allés en courant`}
      ],
      [
        {w:`O taxista entregou o telemóvel à Marta,`, p:`u takˈsiʃtɐ ẽtɾɨˈɡo u tɛlɛˈmɔvɛɫ a ˈmaɾtɐ`, t:`le chauffeur a rendu le portable à Marta`},
        {w:`e ela abraçou-o!`, p:`i ˈɛlɐ ɐbɾɐˈsowu`, t:`et elle l'a serré dans ses bras !`}
      ],
      [
        {w:`— Obrigada!`, p:`ɔbɾiˈɡadɐ`, t:`merci !`},
        {w:`O senhor é um anjo!`, p:`u sɨˈɲoɾ ˈɛ ũ ˈɐ̃ʒu`, t:`vous êtes un ange !`}
      ],
      [
        {w:`Agora, a Marta guarda-o sempre`, p:`ɐˈɡɔɾɐ ɐ ˈmaɾtɐ ˈɡwaɾdɐu ˈsẽpɾɨ`, t:`maintenant, Marta le range toujours`},
        {w:`no bolso do casaco.`, p:`nu ˈboɫsu du kɐˈzaku`, t:`dans la poche de sa veste`}
      ]
    ],

    vocabulary: [
      {w:`perder`, p:`pɨɾˈdeɾ`, fr:`perdre`, b:`perder · verbe irrégulier (perco, perdes)`, gr:`verbe`},
      {w:`procurar`, p:`pɾukuˈɾaɾ`, fr:`chercher`, b:`procurar · verbe en -ar`, gr:`verbe`, ff:`≠ « procurer ». Procurar = chercher : procuro as chaves.`},
      {w:`mala`, p:`ˈmalɐ`, fr:`sac à main ; valise (mala de viagem)`, b:`mala`, gr:`nom féminin`, ff:`Uma mala est d'abord un sac à main, pas forcément une malle.`},
      {w:`bolso`, p:`ˈboɫsu`, fr:`poche`, b:`bolso`, gr:`nom masculin`},
      {w:`chão`, p:`ˈʃɐ̃w`, fr:`sol, plancher ; no chão = par terre`, b:`chão`, gr:`nom masculin`},
      {w:`deixar`, p:`dɐjˈʃaɾ`, fr:`laisser ; quitter`, b:`deixar · verbe en -ar`, gr:`verbe`},
      {w:`alguém`, p:`aɫˈɡɐ̃j`, fr:`quelqu'un`, b:`alguém`, gr:`pronom indéfini`},
      {w:`atender`, p:`ɐtẽˈdeɾ`, fr:`répondre (au téléphone) ; servir (un client)`, b:`atender · verbe en -er`, gr:`verbe`, ff:`≠ « attendre » (esperar). Atender o telefone = décrocher.`},
      {w:`taxista`, p:`takˈsiʃtɐ`, fr:`chauffeur de taxi`, b:`taxista (o / a)`, gr:`nom masculin et féminin`},
      {w:`de trás`, p:`dɨ ˈtɾaʃ`, fr:`arrière, de derrière`, b:`trás`, gr:`locution`},
      {w:`buscar`, p:`buʃˈkaɾ`, fr:`aller chercher, récupérer`, b:`buscar · verbe en -ar`, gr:`verbe`},
      {w:`correr`, p:`kuˈʁeɾ`, fr:`courir ; a correr = en courant, en vitesse`, b:`correr · verbe en -er`, gr:`verbe`},
      {w:`entregar`, p:`ẽtɾɨˈɡaɾ`, fr:`remettre, livrer, rendre`, b:`entregar · verbe en -ar`, gr:`verbe`},
      {w:`abraçar`, p:`ɐbɾɐˈsaɾ`, fr:`serrer dans ses bras ; um abraço = une accolade`, b:`abraçar · verbe en -ar`, gr:`verbe`, ff:`≠ « embrasser » (beijar). Abraçar = prendre dans ses bras.`},
      {w:`anjo`, p:`ˈɐ̃ʒu`, fr:`ange`, b:`anjo`, gr:`nom masculin`},
      {w:`agora`, p:`ɐˈɡɔɾɐ`, fr:`maintenant`, b:`agora`, gr:`adverbe`},
      {w:`guardar`, p:`ɡwɐɾˈdaɾ`, fr:`ranger, garder`, b:`guardar · verbe en -ar`, gr:`verbe`}
    ],

    grammar: {
      key: `enclise`,
      cat: `Pronoms clitiques`,
      concept: `Les pronoms compléments directs : <i lang="pt-PT">o, a, os, as</i>`,
      excerpt: [
        `<mark>Procurou-o</mark> na mala, nos bolsos, no chão… nada!`,
        `— <mark>Encontrei-o</mark> no banco de trás. Quer vir <mark>buscá-lo</mark>?`,
        `— Onde é que <mark>o</mark> deixei? A Marta <mark>guarda-o</mark> sempre no bolso.`
      ],
      exp: `<p>Pour ne pas répéter <i lang="pt-PT">o telemóvel</i>, on le remplace par <b>o</b> (le), <b>a</b> (la), <b>os</b>, <b>as</b> (les).</p>
<p><b>Place</b> : au Portugal, dans une phrase affirmative simple, le pronom se met <b>après le verbe</b>, avec un trait d'union : <i lang="pt-PT">procurou-o</i>, <i lang="pt-PT">encontrei-o</i>. C'est l'<i lang="pt-PT">ênclise</i>. Certains mots placés avant le verbe l'attirent devant : <i lang="pt-PT">não</i>, les mots interrogatifs, <i lang="pt-PT">que</i>… (<i lang="pt-PT">Onde é que o deixei?</i>). Le niveau B1 détaillera cette règle.</p>
<p><b>Forme</b> : le pronom change selon la fin du verbe, pour faciliter la prononciation.</p>`,
      table: {
        head: [`Le verbe finit par…`, `Le pronom devient…`, `Exemple`],
        rows: [
          [`une voyelle ou une semi-voyelle`, `o, a, os, as`, `procurou-<b>o</b>, encontrei-<b>o</b>`],
          [`-r, -s, -z (la consonne tombe)`, `lo, la, los, las`, `buscar → buscá-<b>lo</b> ; fazemos → fazemo-<b>lo</b>`],
          [`un son nasal (-m, -ão, -õe)`, `no, na, nos, nas`, `deixaram → deixaram-<b>no</b>`]
        ]
      },
      compare: `<p>En français, le pronom est toujours <b>avant</b> le verbe (« je l'ai trouvé »). Au Portugal, c'est l'inverse dans la plupart des phrases affirmatives : <i lang="pt-PT">encontrei-o</i>, littéralement « trouvai-le ». Au Brésil, le pronom passe plus souvent devant, comme en français.</p>
<p>Avec <i lang="pt-PT">buscar</i>, la forme <i lang="pt-PT">buscá-lo</i> prend un accent pour garder l'accent tonique sur le a.</p>`,
      also: [
        `<b>Vos</b> = « vous » (complément, à plusieurs) : <i lang="pt-PT">espero-vos aqui</i>, « je vous attends ici ».`,
        `<b>Atender</b> : répondre au téléphone ou servir un client, jamais « attendre ».`,
        `<b>Ir buscar</b> : « aller chercher » quelqu'un ou quelque chose : <i lang="pt-PT">vou buscar o pão</i>.`
      ]
    }
  };

  /* ─── T10 — Prendas de Natal ─────────────────── */
  var T10 = {
    id: `a2-10`, level: `A2`,
    title: `Prendas de Natal`,
    titleFr: `Cadeaux de Noël`,
    theme: `Noël · traditions`,
    sentences: [
      [
        {w:`Faltam duas semanas`, p:`ˈfaɫtɐ̃w ˈduɐʃ sɨˈmɐnɐʃ`, t:`il reste deux semaines`},
        {w:`para o Natal.`, p:`ˈpɐɾɐ u nɐˈtaɫ`, t:`avant Noël`}
      ],
      [
        {w:`A Marta e o Rui estão a fazer`, p:`ɐ ˈmaɾtɐ i u ˈʁuj ɨʃˈtɐ̃w ɐ fɐˈzeɾ`, t:`Marta et Rui sont en train de faire`},
        {w:`a lista das prendas.`, p:`ɐ ˈliʃtɐ dɐʃ ˈpɾẽdɐʃ`, t:`la liste des cadeaux`}
      ],
      [
        {w:`— O que vamos dar à tua mãe?`, p:`u kɨ ˈvɐmuʒ ˈdaɾ a ˈtuɐ ˈmɐ̃j`, t:`qu'est-ce qu'on va offrir à ta mère ?`},
        {w:`— pergunta o Rui.`, p:`pɨɾˈɡũtɐ u ˈʁuj`, t:`demande Rui`}
      ],
      [
        {w:`— Vamos dar-lhe`, p:`ˈvɐmuʒ ˈdaɾʎɨ`, t:`on va lui offrir`},
        {w:`um livro de receitas.`, p:`ũ ˈlivɾu dɨ ʁɨˈsɐjtɐʃ`, t:`un livre de recettes`},
        {w:`Ela adora cozinhar.`, p:`ˈɛlɐ ɐˈdɔɾɐ kuziˈɲaɾ`, t:`elle adore cuisiner`}
      ],
      [
        {w:`— E aos teus avós?`, p:`i awʃ ˈtewz ɐˈvɔʃ`, t:`et à tes grands-parents ?`}
      ],
      [
        {w:`— Oferecemos-lhes`, p:`ɔfɨɾɨˈsemuʒʎɨʃ`, t:`on leur offre`},
        {w:`uma fotografia da família,`, p:`ˈumɐ futuɡɾɐˈfiɐ dɐ fɐˈmiljɐ`, t:`une photo de la famille`},
        {w:`numa moldura bonita.`, p:`ˈnumɐ moɫˈduɾɐ buˈnitɐ`, t:`dans un joli cadre`}
      ],
      [
        {w:`— E à Sofia?`, p:`i a suˈfiɐ`, t:`et à Sofia ?`}
      ],
      [
        {w:`— Ela pediu-me um perfume.`, p:`ˈɛlɐ pɨˈdiwmɨ ũ pɨɾˈfumɨ`, t:`elle m'a demandé un parfum`},
        {w:`Já o comprei ontem.`, p:`ˈʒa u kõˈpɾɐj ˈõtɐ̃j`, t:`je l'ai déjà acheté hier`}
      ],
      [
        {w:`— E a mim,`, p:`i ɐ ˈmĩ`, t:`et à moi`},
        {w:`o que me dás?`, p:`u kɨ mɨ ˈdaʃ`, t:`qu'est-ce que tu m'offres ?`},
        {w:`— pergunta o Rui, a sorrir.`, p:`pɨɾˈɡũtɐ u ˈʁuj ɐ suˈʁiɾ`, t:`demande Rui en souriant`}
      ],
      [
        {w:`— A ti?`, p:`ɐ ˈti`, t:`à toi ?`},
        {w:`É surpresa!`, p:`ˈɛ suɾˈpɾezɐ`, t:`c'est une surprise !`},
        {w:`Não te digo nada.`, p:`ˈnɐ̃w tɨ ˈdiɡu ˈnadɐ`, t:`je ne te dis rien`}
      ],
      [
        {w:`Na consoada,`, p:`nɐ kõsuˈadɐ`, t:`au réveillon de Noël`},
        {w:`vão comer bacalhau`, p:`ˈvɐ̃w kuˈmeɾ bɐkɐˈʎaw`, t:`ils vont manger de la morue`},
        {w:`com batatas e couves`, p:`kõ bɐˈtatɐz i ˈkovɨʃ`, t:`avec des pommes de terre et des choux`},
        {w:`e, de sobremesa, bolo-rei.`, p:`i dɨ subɾɨˈmezɐ boluˈʁɐj`, t:`et, en dessert, la galette des rois portugaise`}
      ],
      [
        {w:`— Dizem-me que tem uma fava lá dentro…`, p:`ˈdizɐ̃jmɨ kɨ ˈtɐ̃j ˈumɐ ˈfavɐ ˈla ˈdẽtɾu`, t:`on me dit qu'il y a une fève dedans…`}
      ],
      [
        {w:`— Tem!`, p:`ˈtɐ̃j`, t:`oui !`},
        {w:`E quem a encontra`, p:`i ˈkɐ̃j ɐ ẽˈkõtɾɐ`, t:`et celui qui la trouve`},
        {w:`paga o bolo no ano seguinte!`, p:`ˈpaɡɐ u ˈbolu nu ˈɐnu sɨˈɡĩtɨ`, t:`paie le gâteau l'année suivante !`}
      ]
    ],

    vocabulary: [
      {w:`faltar`, p:`faɫˈtaɾ`, fr:`manquer ; faltam dois dias = il reste deux jours`, b:`faltar · verbe en -ar`, gr:`verbe`},
      {w:`Natal`, p:`nɐˈtaɫ`, fr:`Noël ; Feliz Natal! = Joyeux Noël !`, b:`Natal`, gr:`nom masculin`},
      {w:`lista`, p:`ˈliʃtɐ`, fr:`liste`, b:`lista`, gr:`nom féminin`},
      {w:`receita`, p:`ʁɨˈsɐjtɐ`, fr:`recette ; ordonnance médicale`, b:`receita`, gr:`nom féminin`},
      {w:`adorar`, p:`ɐduˈɾaɾ`, fr:`adorer`, b:`adorar · verbe en -ar`, gr:`verbe`},
      {w:`oferecer`, p:`ɔfɨɾɨˈseɾ`, fr:`offrir`, b:`oferecer · verbe en -er (ofereço)`, gr:`verbe`},
      {w:`fotografia`, p:`futuɡɾɐˈfiɐ`, fr:`photo (familier : foto)`, b:`fotografia`, gr:`nom féminin`},
      {w:`moldura`, p:`moɫˈduɾɐ`, fr:`cadre (photo, tableau)`, b:`moldura`, gr:`nom féminin`},
      {w:`pedir`, p:`pɨˈdiɾ`, fr:`demander (pour obtenir quelque chose)`, b:`pedir · verbe irrégulier (peço, pedes)`, gr:`verbe`, ff:`Pedir = demander une chose ; perguntar = poser une question.`},
      {w:`perfume`, p:`pɨɾˈfumɨ`, fr:`parfum`, b:`perfume`, gr:`nom masculin`},
      {w:`sorrir`, p:`suˈʁiɾ`, fr:`sourire ; a sorrir = en souriant`, b:`sorrir · verbe irrégulier (sorrio, sorris)`, gr:`verbe`},
      {w:`surpresa`, p:`suɾˈpɾezɐ`, fr:`surprise`, b:`surpresa`, gr:`nom féminin`},
      {w:`consoada`, p:`kõsuˈadɐ`, fr:`dîner du réveillon de Noël (le 24 au soir)`, b:`consoada`, gr:`nom féminin`},
      {w:`batata`, p:`bɐˈtatɐ`, fr:`pomme de terre`, b:`batata`, gr:`nom féminin`},
      {w:`couve`, p:`ˈkovɨ`, fr:`chou`, b:`couve`, gr:`nom féminin`},
      {w:`bolo-rei`, p:`boluˈʁɐj`, fr:`couronne briochée aux fruits confits, servie de Noël à l'Épiphanie`, b:`bolo-rei (pl. bolos-reis)`, gr:`nom masculin`},
      {w:`fava`, p:`ˈfavɐ`, fr:`fève`, b:`fava`, gr:`nom féminin`},
      {w:`dentro`, p:`ˈdẽtɾu`, fr:`dedans ; dentro de = à l'intérieur de`, b:`dentro`, gr:`adverbe`},
      {w:`bolo`, p:`ˈbolu`, fr:`gâteau`, b:`bolo`, gr:`nom masculin`}
    ],

    grammar: {
      key: `lhe`,
      cat: `Pronoms clitiques`,
      concept: `Les pronoms compléments indirects : <i lang="pt-PT">me, te, lhe, nos, lhes</i>`,
      excerpt: [
        `— O que vamos dar à tua mãe? — Vamos <mark>dar-lhe</mark> um livro de receitas.`,
        `— E aos teus avós? — <mark>Oferecemos-lhes</mark> uma fotografia da família.`,
        `— Ela <mark>pediu-me</mark> um perfume. — E a mim, o que <mark>me</mark> dás? — Não <mark>te</mark> digo nada.`
      ],
      exp: `<p>Le complément indirect répond à la question « à qui ? » : on donne <b>à</b> quelqu'un, on dit <b>à</b> quelqu'un. Le pronom remplace ce « à + personne ».</p>
<p><b>Lhe</b> = « lui » (à lui, à elle, et aussi « à vous » quand on vouvoie avec <i lang="pt-PT">você</i> ou <i lang="pt-PT">o senhor</i>). <b>Lhes</b> = « leur ».</p>
<p>La place suit la même règle que pour <i lang="pt-PT">o</i> / <i lang="pt-PT">a</i> : après le verbe dans une phrase affirmative (<i lang="pt-PT">pediu-me</i>), avant le verbe après <i lang="pt-PT">não</i>, <i lang="pt-PT">que</i> ou un mot interrogatif (<i lang="pt-PT">não te digo</i>, <i lang="pt-PT">o que me dás?</i>).</p>`,
      table: {
        head: [`Pronom`, `Sens`, `Exemple`],
        rows: [
          [`<b>me</b>`, `me, à moi`, `Ela pediu-<b>me</b> um perfume.`],
          [`<b>te</b>`, `te, à toi`, `Não <b>te</b> digo nada.`],
          [`<b>lhe</b>`, `lui ; à vous (você, o senhor)`, `Vamos dar-<b>lhe</b> um livro.`],
          [`<b>nos</b>`, `nous, à nous`, `Ofereceram-<b>nos</b> um bolo.`],
          [`<b>vos</b>`, `vous, à vous (plusieurs)`, `Digo-<b>vos</b> amanhã.`],
          [`<b>lhes</b>`, `leur`, `Oferecemos-<b>lhes</b> uma fotografia.`]
        ]
      },
      compare: `<p>Comme en français, on peut insister avec une forme forte : <i lang="pt-PT">E a mim?</i> (« et à moi ? »), <i lang="pt-PT">A ti?</i> (« à toi ? »). Ces formes <i lang="pt-PT">mim</i>, <i lang="pt-PT">ti</i> s'emploient après une préposition.</p>
<p>Avec <i lang="pt-PT">nós</i>, le s du verbe tombe devant <i lang="pt-PT">nos</i> (<i lang="pt-PT">levantamo-nos</i>) mais pas devant <i lang="pt-PT">lhe</i> : <i lang="pt-PT">oferecemos-lhes</i>.</p>`,
      also: [
        `<b>Pedir ou perguntar ?</b> On <i lang="pt-PT">pede</i> un objet ou un service (<i lang="pt-PT">pediu-me um perfume</i>). On <i lang="pt-PT">pergunta</i> une information (<i lang="pt-PT">perguntou-me as horas</i>).`,
        `<b>Faltar</b> pour compter un délai : <i lang="pt-PT">faltam duas semanas para o Natal</i>, « Noël est dans deux semaines ».`,
        `<b>A consoada</b> : le 24 décembre au soir, la famille mange la morue aux choux. Le <i lang="pt-PT">bolo-rei</i> cache une fève : celui qui la trouve offre le gâteau l'année suivante.`
      ]
    }
  };

  /* ─── T11 — Uma manhã difícil ────────────────── */
  var T11 = {
    id: `a2-11`, level: `A2`,
    title: `Uma manhã difícil`,
    titleFr: `Une matinée difficile`,
    theme: `Routine · imprévu`,
    sentences: [
      [
        {w:`Hoje, o Tiago acordou tarde:`, p:`ˈoʒɨ u tiˈaɡu ɐkuɾˈdo ˈtaɾdɨ`, t:`aujourd'hui, Tiago s'est réveillé tard`},
        {w:`esqueceu-se`, p:`ɨʃkɛˈsewsɨ`, t:`il a oublié`},
        {w:`de pôr o despertador.`, p:`dɨ ˈpoɾ u dɨʃpɨɾtɐˈdoɾ`, t:`de mettre le réveil`}
      ],
      [
        {w:`Levantou-se a correr,`, p:`lɨvɐ̃ˈtosɨ ɐ kuˈʁeɾ`, t:`il s'est levé en vitesse`},
        {w:`tomou um duche rápido`, p:`tuˈmo ũ ˈduʃɨ ˈʁapidu`, t:`il a pris une douche rapide`},
        {w:`e vestiu-se.`, p:`i vɨʃˈtiwsɨ`, t:`et s'est habillé`}
      ],
      [
        {w:`Não se penteou`, p:`ˈnɐ̃w sɨ pẽtiˈo`, t:`il ne s'est pas coiffé`},
        {w:`nem se barbeou.`, p:`ˈnɐ̃j sɨ bɐɾbiˈo`, t:`ni rasé`}
      ],
      [
        {w:`Quando chegou ao cais,`, p:`ˈkwɐ̃du ʃɨˈɡo aw ˈkajʃ`, t:`quand il est arrivé au quai`},
        {w:`o barco estava a partir.`, p:`u ˈbaɾku ɨʃˈtavɐ ɐ pɐɾˈtiɾ`, t:`le bateau était en train de partir`}
      ],
      [
        {w:`— Espere por mim!`, p:`ɨʃˈpɛɾɨ puɾ ˈmĩ`, t:`attendez-moi !`},
        {w:`— gritou,`, p:`ɡɾiˈto`, t:`a-t-il crié`},
        {w:`mas ninguém o ouviu.`, p:`mɐʒ nĩˈɡɐ̃j u oˈviw`, t:`mais personne ne l'a entendu`}
      ],
      [
        {w:`Sentou-se num banco`, p:`sẽˈtosɨ nũ ˈbɐ̃ku`, t:`il s'est assis sur un banc`},
        {w:`e preocupou-se:`, p:`i pɾiɔkuˈposɨ`, t:`et s'est inquiété`},
        {w:`«Vou chegar atrasado`, p:`ˈvo ʃɨˈɡaɾ ɐtɾɐˈzadu`, t:`je vais arriver en retard`},
        {w:`à reunião!»`, p:`a ʁiuniˈɐ̃w`, t:`à la réunion !`}
      ],
      [
        {w:`Depois, lembrou-se:`, p:`dɨˈpojʒ lẽˈbɾosɨ`, t:`puis il s'est souvenu`},
        {w:`hoje é sábado!`, p:`ˈoʒɨ ˈɛ ˈsabɐdu`, t:`aujourd'hui, c'est samedi !`},
        {w:`Não há reunião.`, p:`ˈnɐ̃w ˈa ʁiuniˈɐ̃w`, t:`il n'y a pas de réunion`}
      ],
      [
        {w:`O Tiago riu-se sozinho`, p:`u tiˈaɡu ˈʁiwsɨ sɔˈziɲu`, t:`Tiago a ri tout seul`},
        {w:`e voltou para casa.`, p:`i voɫˈto ˈpɐɾɐ ˈkazɐ`, t:`et il est rentré chez lui`}
      ],
      [
        {w:`Deitou-se outra vez`, p:`dɐjˈtosɨ ˈotɾɐ ˈveʃ`, t:`il s'est recouché`},
        {w:`e adormeceu logo.`, p:`i ɐduɾmɨˈsew ˈlɔɡu`, t:`et s'est endormi tout de suite`}
      ]
    ],

    vocabulary: [
      {w:`esquecer-se de`, p:`ɨʃkɛˈseɾsɨ dɨ`, fr:`oublier (de)`, b:`esquecer-se · verbe pronominal en -er (esqueço-me)`, gr:`verbe`},
      {w:`pôr`, p:`ˈpoɾ`, fr:`mettre, poser`, b:`pôr · verbe irrégulier (ponho, pões, põe)`, gr:`verbe`},
      {w:`despertador`, p:`dɨʃpɨɾtɐˈdoɾ`, fr:`réveil (réveille-matin)`, b:`despertador`, gr:`nom masculin`},
      {w:`levantar-se`, p:`lɨvɐ̃ˈtaɾsɨ`, fr:`se lever`, b:`levantar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`duche`, p:`ˈduʃɨ`, fr:`douche (Brésil : chuveiro)`, b:`duche`, gr:`nom masculin`},
      {w:`rápido`, p:`ˈʁapidu`, fr:`rapide`, b:`rápido, rápida`, gr:`adjectif`},
      {w:`vestir-se`, p:`vɨʃˈtiɾsɨ`, fr:`s'habiller`, b:`vestir-se · verbe pronominal en -ir (visto-me)`, gr:`verbe`},
      {w:`pentear-se`, p:`pẽtiˈaɾsɨ`, fr:`se coiffer, se peigner`, b:`pentear-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`nem`, p:`ˈnɐ̃j`, fr:`ni ; nem… nem = ni… ni`, b:`nem`, gr:`conjonction`},
      {w:`barbear-se`, p:`bɐɾbiˈaɾsɨ`, fr:`se raser`, b:`barbear-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`cais`, p:`ˈkajʃ`, fr:`quai (port, gare)`, b:`cais (invariable)`, gr:`nom masculin`},
      {w:`gritar`, p:`ɡɾiˈtaɾ`, fr:`crier`, b:`gritar · verbe en -ar`, gr:`verbe`},
      {w:`preocupar-se`, p:`pɾiɔkuˈpaɾsɨ`, fr:`s'inquiéter, se faire du souci`, b:`preocupar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`atrasado`, p:`ɐtɾɐˈzadu`, fr:`en retard`, b:`atrasado, atrasada`, gr:`adjectif`},
      {w:`reunião`, p:`ʁiuniˈɐ̃w`, fr:`réunion`, b:`reunião (pl. reuniões)`, gr:`nom féminin`},
      {w:`lembrar-se de`, p:`lẽˈbɾaɾsɨ dɨ`, fr:`se souvenir de`, b:`lembrar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`sozinho`, p:`sɔˈziɲu`, fr:`seul, tout seul`, b:`sozinho, sozinha`, gr:`adjectif`},
      {w:`adormecer`, p:`ɐduɾmɨˈseɾ`, fr:`s'endormir`, b:`adormecer · verbe en -er (adormeço)`, gr:`verbe`},
      {w:`logo`, p:`ˈlɔɡu`, fr:`tout de suite ; plus tard (até logo)`, b:`logo`, gr:`adverbe`, ff:`≠ « logo » (marque). Logo = tout de suite, aussitôt.`}
    ],

    grammar: {
      key: `reflexivos`,
      cat: `Pronoms clitiques`,
      concept: `Les verbes pronominaux : <i lang="pt-PT">levantar-se</i>, <i lang="pt-PT">esquecer-se</i>…`,
      excerpt: [
        `<mark>Levantou-se</mark> a correr, tomou um duche rápido e <mark>vestiu-se</mark>.`,
        `Não <mark>se penteou</mark> nem <mark>se barbeou</mark>.`,
        `Depois, <mark>lembrou-se</mark>: hoje é sábado! <mark>Deitou-se</mark> outra vez.`
      ],
      exp: `<p>Comme en français, beaucoup de verbes de la routine se conjuguent avec un pronom réfléchi : <i lang="pt-PT">levantar-se</i> (se lever), <i lang="pt-PT">vestir-se</i> (s'habiller), <i lang="pt-PT">deitar-se</i> (se coucher).</p>
<p>Le pronom suit la même règle de place que les autres : <b>après le verbe</b> dans une phrase affirmative (<i lang="pt-PT">levantou-se</i>), <b>avant</b> après <i lang="pt-PT">não</i>, <i lang="pt-PT">nem</i>, <i lang="pt-PT">que</i>… (<i lang="pt-PT">não se penteou</i>).</p>
<p>À la forme <i lang="pt-PT">nós</i>, le s final du verbe tombe devant <i lang="pt-PT">nos</i> : <i lang="pt-PT">levantamos</i> + <i lang="pt-PT">nos</i> → <i lang="pt-PT">levantamo-nos</i>.</p>`,
      table: {
        head: [`Personne`, `présent`, `perfeito`],
        rows: [
          [`eu`, `levanto-<b>me</b>`, `levantei-<b>me</b>`],
          [`tu`, `levantas-<b>te</b>`, `levantaste-<b>te</b>`],
          [`ele / ela / você`, `levanta-<b>se</b>`, `levantou-<b>se</b>`],
          [`nós`, `levantamo-<b>nos</b>`, `levantámo-<b>nos</b>`],
          [`eles / elas / vocês`, `levantam-<b>se</b>`, `levantaram-<b>se</b>`]
        ]
      },
      compare: `<p>Certains verbes sont pronominaux en portugais mais pas en français, et inversement. <i lang="pt-PT">Esquecer-se de</i> = « oublier » ; <i lang="pt-PT">rir-se</i> = « rire » ; mais <i lang="pt-PT">acordar</i> = « se réveiller » et <i lang="pt-PT">adormecer</i> = « s'endormir », sans pronom.</p>
<p><i lang="pt-PT">Lembrar-se de</i> = « se souvenir de » ; sans pronom, <i lang="pt-PT">lembrar</i> veut dire « rappeler » : <i lang="pt-PT">lembra-me amanhã</i> (rappelle-le-moi demain).</p>`,
      also: [
        `<b>Impératif poli</b> : <i lang="pt-PT">Espere por mim!</i> = « attendez-moi ! ». <i lang="pt-PT">Esperar por alguém</i> = attendre quelqu'un.`,
        `<b>Pronom après ninguém</b> : <i lang="pt-PT">ninguém o ouviu</i>. Les mots négatifs attirent le pronom devant le verbe.`,
        `<b>Logo</b> : « tout de suite » (<i lang="pt-PT">adormeceu logo</i>) ou « plus tard » (<i lang="pt-PT">até logo</i>).`
      ]
    }
  };

  /* ─── T12 — Lisboa ou Porto? ─────────────────── */
  var T12 = {
    id: `a2-12`, level: `A2`,
    title: `Lisboa ou Porto?`,
    titleFr: `Lisbonne ou Porto ?`,
    theme: `Débat · villes`,
    sentences: [
      [
        {w:`Ao jantar,`, p:`aw ʒɐ̃ˈtaɾ`, t:`au dîner`},
        {w:`o pai da Marta e o Rui discutem:`, p:`u ˈpaj dɐ ˈmaɾtɐ i u ˈʁuj diʃˈkutɐ̃j`, t:`le père de Marta et Rui débattent`},
        {w:`qual é a melhor cidade?`, p:`ˈkwaɫ ˈɛ ɐ mɨˈʎɔɾ siˈdadɨ`, t:`quelle est la meilleure ville ?`}
      ],
      [
        {w:`— Lisboa é maior`, p:`liʒˈboɐ ˈɛ mɐˈjɔɾ`, t:`Lisbonne est plus grande`},
        {w:`e mais animada do que o Porto,`, p:`i ˈmajz ɐniˈmadɐ du kɨ u ˈpoɾtu`, t:`et plus animée que Porto`},
        {w:`— diz o Rui.`, p:`ˈdiz u ˈʁuj`, t:`dit Rui`}
      ],
      [
        {w:`— Pois,`, p:`ˈpojʃ`, t:`oui, bon`},
        {w:`mas o Porto é mais bonito`, p:`mɐz u ˈpoɾtu ˈɛ ˈmajʒ buˈnitu`, t:`mais Porto est plus beau`},
        {w:`e menos caro!`, p:`i ˈmenuʃ ˈkaɾu`, t:`et moins cher !`},
        {w:`— responde o José.`, p:`ʁɨʃˈpõdɨ u ʒuˈzɛ`, t:`répond José`}
      ],
      [
        {w:`— Em Lisboa há mais sol.`, p:`ɐ̃j liʒˈboɐ ˈa ˈmajʃ ˈsɔɫ`, t:`à Lisbonne, il y a plus de soleil`}
      ],
      [
        {w:`— E no Porto`, p:`i nu ˈpoɾtu`, t:`et à Porto`},
        {w:`as pessoas são mais simpáticas.`, p:`ɐʃ pɨˈsoɐʃ ˈsɐ̃w ˈmajʃ sĩˈpatikɐʃ`, t:`les gens sont plus sympathiques`}
      ],
      [
        {w:`— A comida de Lisboa`, p:`ɐ kuˈmidɐ dɨ liʒˈboɐ`, t:`la cuisine de Lisbonne`},
        {w:`é tão boa como a do Porto.`, p:`ˈɛ ˈtɐ̃w ˈboɐ ˈkomu ɐ du ˈpoɾtu`, t:`est aussi bonne que celle de Porto`}
      ],
      [
        {w:`— Nunca!`, p:`ˈnũkɐ`, t:`jamais !`},
        {w:`A francesinha`, p:`ɐ fɾɐ̃sɨˈziɲɐ`, t:`la francesinha`},
        {w:`é o melhor prato do país!`, p:`ˈɛ u mɨˈʎɔɾ ˈpɾatu du pɐˈiʃ`, t:`est le meilleur plat du pays !`}
      ],
      [
        {w:`— Mas também é o mais pesado!`, p:`mɐʃ tɐ̃ˈbɐ̃j ˈɛ u ˈmajʃ pɨˈzadu`, t:`mais c'est aussi le plus lourd !`}
      ],
      [
        {w:`A Marta ri-se:`, p:`ɐ ˈmaɾtɐ ˈʁisɨ`, t:`Marta rit`},
        {w:`— Vocês são teimosíssimos!`, p:`voˈseʃ ˈsɐ̃w tɐjmuˈsisimuʃ`, t:`vous êtes têtus comme des mules !`}
      ],
      [
        {w:`Para mim, a melhor cidade`, p:`ˈpɐɾɐ ˈmĩ ɐ mɨˈʎɔɾ siˈdadɨ`, t:`pour moi, la meilleure ville`},
        {w:`é aquela`, p:`ˈɛ ɐˈkɛlɐ`, t:`c'est celle`},
        {w:`onde está a minha família.`, p:`ˈõdɨ ɨʃˈta ɐ ˈmiɲɐ fɐˈmiljɐ`, t:`où se trouve ma famille`}
      ]
    ],

    vocabulary: [
      {w:`discutir`, p:`diʃkuˈtiɾ`, fr:`débattre ; se disputer`, b:`discutir · verbe en -ir`, gr:`verbe`, ff:`Discutir est plus vif que « discuter » : on débat, voire on se dispute. Bavarder se dit conversar.`},
      {w:`qual`, p:`ˈkwaɫ`, fr:`quel, lequel (pl. quais)`, b:`qual (pl. quais)`, gr:`interrogatif`},
      {w:`maior`, p:`mɐˈjɔɾ`, fr:`plus grand ; o maior = le plus grand`, b:`grande → maior`, gr:`comparatif`},
      {w:`animado`, p:`ɐniˈmadu`, fr:`animé, vivant`, b:`animado, animada`, gr:`adjectif`},
      {w:`do que`, p:`du kɨ`, fr:`que (dans une comparaison : mais… do que)`, b:`do que`, gr:`conjonction`},
      {w:`menos`, p:`ˈmenuʃ`, fr:`moins`, b:`menos`, gr:`adverbe`},
      {w:`tão… como`, p:`ˈtɐ̃w ˈkomu`, fr:`aussi… que`, b:`tão`, gr:`comparatif`},
      {w:`comida`, p:`kuˈmidɐ`, fr:`nourriture, cuisine ; repas`, b:`comida`, gr:`nom féminin`},
      {w:`pesado`, p:`pɨˈzadu`, fr:`lourd`, b:`pesado, pesada`, gr:`adjectif`},
      {w:`teimoso`, p:`tɐjˈmozu`, fr:`têtu, obstiné`, b:`teimoso, teimosa`, gr:`adjectif`},
      {w:`vocês`, p:`voˈseʃ`, fr:`vous (pluriel, tutoiement ou vouvoiement)`, b:`você (pl. vocês)`, gr:`pronom`}
    ],

    grammar: {
      key: `comparativos`,
      cat: `Grammaire fondamentale`,
      concept: `Comparer : <i lang="pt-PT">mais… do que</i>, <i lang="pt-PT">tão… como</i>, <i lang="pt-PT">o melhor</i>`,
      excerpt: [
        `— Lisboa é <mark>maior</mark> e <mark>mais animada do que</mark> o Porto.`,
        `— A comida de Lisboa é <mark>tão boa como</mark> a do Porto.`,
        `— A francesinha é <mark>o melhor</mark> prato do país! — Vocês são <mark>teimosíssimos</mark>!`
      ],
      exp: `<p><b>Supériorité</b> : <i lang="pt-PT">mais</i> + adjectif + <i lang="pt-PT">do que</i> (« plus… que »). <b>Infériorité</b> : <i lang="pt-PT">menos</i> + adjectif + <i lang="pt-PT">do que</i>. <b>Égalité</b> : <i lang="pt-PT">tão</i> + adjectif + <i lang="pt-PT">como</i> (« aussi… que »).</p>
<p><b>Superlatif</b> : article + <i lang="pt-PT">mais</i> + adjectif : <i lang="pt-PT">o mais pesado</i>. Le complément prend <i lang="pt-PT">de</i> : <i lang="pt-PT">o melhor prato <b>do</b> país</i>.</p>
<p>Le suffixe <b>-íssimo</b> donne un sens très fort, « extrêmement » : <i lang="pt-PT">teimoso</i> → <i lang="pt-PT">teimosíssimo</i>, <i lang="pt-PT">caro</i> → <i lang="pt-PT">caríssimo</i>.</p>`,
      table: {
        head: [`Adjectif`, `Comparatif`, `Superlatif`],
        rows: [
          [`bom (bon)`, `<b>melhor</b> (meilleur)`, `o <b>melhor</b>`],
          [`mau (mauvais)`, `<b>pior</b> (pire)`, `o <b>pior</b>`],
          [`grande (grand)`, `<b>maior</b> (plus grand)`, `o <b>maior</b>`],
          [`pequeno (petit)`, `mais pequeno / <b>menor</b>`, `o mais pequeno`],
          [`bonito`, `mais bonito do que`, `o mais bonito`],
          [`caro`, `menos caro do que`, `<b>caríssimo</b> (très cher)`]
        ]
      },
      compare: `<p>« Que » dans une comparaison se dit <i lang="pt-PT">do que</i> (ou simplement <i lang="pt-PT">que</i>) : <i lang="pt-PT">mais animada do que o Porto</i>. « Aussi… que » devient <i lang="pt-PT">tão… como</i>.</p>
<p>Comme en français, on ne dit pas « plus bon » mais <i lang="pt-PT">melhor</i>. Au Portugal, on dit volontiers <i lang="pt-PT">mais pequeno</i> ; <i lang="pt-PT">menor</i> s'utilise surtout pour les quantités ou à l'écrit.</p>`,
      also: [
        `<b>Qual ?</b> = « quel ? », « lequel ? » : <i lang="pt-PT">qual é a melhor cidade?</i>`,
        `<b>Pois</b> en début de réplique annonce une objection polie : « oui, bon, mais… ».`,
        `<b>Lisboa contre Porto</b> : une rivalité affectueuse et ancienne, entre la capitale et la ville du nord qui a donné son nom au pays.`
      ]
    }
  };

  /* ─── T13 — A entrevista da Sofia ────────────── */
  var T13 = {
    id: `a2-13`, level: `A2`,
    title: `A entrevista da Sofia`,
    titleFr: `L'entretien de Sofia`,
    theme: `Travail · entretien d'embauche`,
    sentences: [
      [
        {w:`Ontem, a Sofia teve`, p:`ˈõtɐ̃j ɐ suˈfiɐ ˈtevɨ`, t:`hier, Sofia a eu`},
        {w:`uma entrevista de emprego`, p:`ˈumɐ ẽtɾɨˈviʃtɐ dɨ ẽˈpɾeɡu`, t:`un entretien d'embauche`},
        {w:`numa agência de viagens.`, p:`ˈnumɐ ɐˈʒẽsjɐ dɨ viˈaʒɐ̃jʃ`, t:`dans une agence de voyages`}
      ],
      [
        {w:`Acordou cedo`, p:`ɐkuɾˈdo ˈsedu`, t:`elle s'est réveillée tôt`},
        {w:`e vestiu-se cuidadosamente.`, p:`i vɨʃˈtiwsɨ kujdɐdɔzɐˈmẽtɨ`, t:`et s'est habillée avec soin`}
      ],
      [
        {w:`Infelizmente,`, p:`ĩfɨliʒˈmẽtɨ`, t:`malheureusement`},
        {w:`o metro estava avariado.`, p:`u ˈmɛtɾu ɨʃˈtavɐ ɐvɐɾiˈadu`, t:`le métro était en panne`}
      ],
      [
        {w:`Felizmente, apanhou um táxi`, p:`fɨliʒˈmẽtɨ ɐpɐˈɲo ũ ˈtaksi`, t:`heureusement, elle a pris un taxi`},
        {w:`e chegou exatamente à hora.`, p:`i ʃɨˈɡo izatɐˈmẽtɨ a ˈɔɾɐ`, t:`et est arrivée pile à l'heure`}
      ],
      [
        {w:`A diretora fez-lhe`, p:`ɐ diɾɛˈtoɾɐ ˈfeʒʎɨ`, t:`la directrice lui a posé`},
        {w:`muitas perguntas.`, p:`ˈmũjtɐʃ pɨɾˈɡũtɐʃ`, t:`beaucoup de questions`}
      ],
      [
        {w:`A Sofia respondeu calmamente`, p:`ɐ suˈfiɐ ʁɨʃpõˈdew kaɫmɐˈmẽtɨ`, t:`Sofia a répondu calmement`},
        {w:`e falou fluentemente`, p:`i fɐˈlo fluẽtɨˈmẽtɨ`, t:`et a parlé couramment`},
        {w:`inglês e francês.`, p:`ĩˈɡlez i fɾɐ̃ˈseʃ`, t:`anglais et français`}
      ],
      [
        {w:`— Porque quer trabalhar connosco?`, p:`puɾkɨ ˈkɛɾ tɾɐbɐˈʎaɾ kuˈnoʃku`, t:`pourquoi voulez-vous travailler avec nous ?`}
      ],
      [
        {w:`— Sinceramente,`, p:`sĩsɛɾɐˈmẽtɨ`, t:`sincèrement`},
        {w:`adoro viajar`, p:`ɐˈdɔɾu viɐˈʒaɾ`, t:`j'adore voyager`},
        {w:`e gosto de ajudar as pessoas.`, p:`i ˈɡɔʃtu dɨ ɐʒuˈdaɾ ɐʃ pɨˈsoɐʃ`, t:`et j'aime aider les gens`}
      ],
      [
        {w:`No fim, a diretora sorriu:`, p:`nu ˈfĩ ɐ diɾɛˈtoɾɐ suˈʁiw`, t:`à la fin, la directrice a souri`},
        {w:`«Normalmente,`, p:`nɔɾmaɫˈmẽtɨ`, t:`normalement`},
        {w:`respondemos numa semana.»`, p:`ʁɨʃpõˈdemuʒ ˈnumɐ sɨˈmɐnɐ`, t:`nous répondons sous une semaine`}
      ],
      [
        {w:`Mas hoje de manhã,`, p:`mɐz ˈoʒɨ dɨ mɐˈɲɐ̃`, t:`mais ce matin`},
        {w:`o telefone tocou:`, p:`u tɨlɨˈfɔnɨ tuˈko`, t:`le téléphone a sonné`},
        {w:`a Sofia conseguiu o emprego!`, p:`ɐ suˈfiɐ kõsɨˈɡiw u ẽˈpɾeɡu`, t:`Sofia a obtenu le poste !`}
      ],
      [
        {w:`Finalmente!`, p:`finaɫˈmẽtɨ`, t:`enfin !`}
      ]
    ],

    vocabulary: [
      {w:`entrevista`, p:`ẽtɾɨˈviʃtɐ`, fr:`entretien ; interview`, b:`entrevista`, gr:`nom féminin`},
      {w:`emprego`, p:`ẽˈpɾeɡu`, fr:`emploi, poste`, b:`emprego`, gr:`nom masculin`},
      {w:`agência de viagens`, p:`ɐˈʒẽsjɐ dɨ viˈaʒɐ̃jʃ`, fr:`agence de voyages`, b:`agência`, gr:`nom féminin`},
      {w:`cedo`, p:`ˈsedu`, fr:`tôt`, b:`cedo`, gr:`adverbe`},
      {w:`cuidadosamente`, p:`kujdɐdɔzɐˈmẽtɨ`, fr:`soigneusement, avec soin`, b:`cuidadoso → cuidadosa + -mente`, gr:`adverbe`},
      {w:`infelizmente`, p:`ĩfɨliʒˈmẽtɨ`, fr:`malheureusement`, b:`infeliz + -mente`, gr:`adverbe`},
      {w:`avariado`, p:`ɐvɐɾiˈadu`, fr:`en panne`, b:`avariado, avariada`, gr:`adjectif`, ff:`≠ « avarié » (abîmé, pourri). Avariado = en panne : o elevador está avariado.`},
      {w:`felizmente`, p:`fɨliʒˈmẽtɨ`, fr:`heureusement`, b:`feliz + -mente`, gr:`adverbe`},
      {w:`exatamente`, p:`izatɐˈmẽtɨ`, fr:`exactement`, b:`exato → exata + -mente`, gr:`adverbe`},
      {w:`diretor`, p:`diɾɛˈtoɾ`, fr:`directeur`, b:`diretor, diretora`, gr:`nom masculin`},
      {w:`calmamente`, p:`kaɫmɐˈmẽtɨ`, fr:`calmement`, b:`calmo → calma + -mente`, gr:`adverbe`},
      {w:`fluentemente`, p:`fluẽtɨˈmẽtɨ`, fr:`couramment (une langue)`, b:`fluente + -mente`, gr:`adverbe`},
      {w:`francês`, p:`fɾɐ̃ˈseʃ`, fr:`français`, b:`francês, francesa`, gr:`adjectif / nom`},
      {w:`sinceramente`, p:`sĩsɛɾɐˈmẽtɨ`, fr:`sincèrement, franchement`, b:`sincero → sincera + -mente`, gr:`adverbe`},
      {w:`viajar`, p:`viɐˈʒaɾ`, fr:`voyager`, b:`viajar · verbe en -ar`, gr:`verbe`},
      {w:`normalmente`, p:`nɔɾmaɫˈmẽtɨ`, fr:`normalement, d'habitude`, b:`normal + -mente`, gr:`adverbe`},
      {w:`telefone`, p:`tɨlɨˈfɔnɨ`, fr:`téléphone`, b:`telefone`, gr:`nom masculin`},
      {w:`finalmente`, p:`finaɫˈmẽtɨ`, fr:`enfin, finalement`, b:`final + -mente`, gr:`adverbe`}
    ],

    grammar: {
      key: `mente`,
      cat: `Morphologie et dérivation`,
      concept: `Les adverbes en <i lang="pt-PT">-mente</i>`,
      excerpt: [
        `<mark>Infelizmente</mark>, o metro estava avariado. <mark>Felizmente</mark>, apanhou um táxi.`,
        `A Sofia respondeu <mark>calmamente</mark> e falou <mark>fluentemente</mark> inglês e francês.`,
        `Vestiu-se <mark>cuidadosamente</mark>. <mark>Finalmente</mark>!`
      ],
      exp: `<p>Comme le suffixe « -ment » en français, <b>-mente</b> transforme un adjectif en adverbe de manière.</p>
<p>On l'ajoute à la forme <b>féminine</b> de l'adjectif : <i lang="pt-PT">cuidadoso</i> → <i lang="pt-PT">cuidadosa</i> → <i lang="pt-PT">cuidadosamente</i>. Les adjectifs invariables le prennent directement : <i lang="pt-PT">feliz</i> → <i lang="pt-PT">felizmente</i>, <i lang="pt-PT">normal</i> → <i lang="pt-PT">normalmente</i>.</p>
<p>L'accent écrit de l'adjectif disparaît, car l'accent tonique passe sur <i lang="pt-PT">-men-</i> : <i lang="pt-PT">rápido</i> → <i lang="pt-PT">rapidamente</i>, <i lang="pt-PT">fácil</i> → <i lang="pt-PT">facilmente</i>.</p>`,
      table: {
        head: [`Adjectif`, `Base`, `Adverbe`],
        rows: [
          [`calmo`, `calma`, `calma<b>mente</b>`],
          [`exato`, `exata`, `exata<b>mente</b>`],
          [`sincero`, `sincera`, `sincera<b>mente</b>`],
          [`feliz`, `feliz`, `feliz<b>mente</b>`],
          [`fluente`, `fluente`, `fluente<b>mente</b>`],
          [`rápido`, `rápida`, `rapida<b>mente</b> (sans accent)`]
        ]
      },
      compare: `<p>Deux adverbes coordonnés : seul le dernier prend <i lang="pt-PT">-mente</i>. <i lang="pt-PT">Respondeu calma e claramente</i> = « elle a répondu calmement et clairement ».</p>
<p><b>Faux amis</b> : <i lang="pt-PT">atualmente</i> = « actuellement », mais <i lang="pt-PT">eventualmente</i> = « éventuellement, peut-être » et non « finalement ». <i lang="pt-PT">Realmente</i> = « vraiment ».</p>`,
      also: [
        `<b>Fazer perguntas</b> : « poser des questions ». <i lang="pt-PT">Fez-lhe muitas perguntas</i> = « elle lui a posé beaucoup de questions ».`,
        `<b>Conseguir</b> + nom = « obtenir » : <i lang="pt-PT">conseguiu o emprego</i>. Avec un infinitif, « réussir à ».`,
        `<b>À hora</b> ou <b>a horas</b> : « à l'heure ». <i lang="pt-PT">Exatamente à hora</i> = « pile à l'heure ».`
      ]
    }
  };

  /* ─── T14 — Em casa da avó ───────────────────── */
  var T14 = {
    id: `a2-14`, level: `A2`,
    title: `Em casa da avó`,
    titleFr: `Chez grand-mère`,
    theme: `Famille · Alentejo · cuisine`,
    sentences: [
      [
        {w:`Em agosto,`, p:`ɐ̃j ɐˈɡoʃtu`, t:`en août`},
        {w:`a Marta e o Rui`, p:`ɐ ˈmaɾtɐ i u ˈʁuj`, t:`Marta et Rui`},
        {w:`foram visitar a avó Rosa.`, p:`ˈfoɾɐ̃w viziˈtaɾ ɐ ɐˈvɔ ˈʁɔzɐ`, t:`sont allés voir grand-mère Rosa`}
      ],
      [
        {w:`— Ai, a minha Martinha!`, p:`ˈaj ɐ ˈmiɲɐ mɐɾˈtiɲɐ`, t:`oh, ma petite Marta !`},
        {w:`Entrem, entrem!`, p:`ˈẽtɾɐ̃j ˈẽtɾɐ̃j`, t:`entrez, entrez !`}
      ],
      [
        {w:`— Avó, este é o Rui.`, p:`ɐˈvɔ ˈeʃtɨ ˈɛ u ˈʁuj`, t:`grand-mère, voici Rui`},
        {w:`— Muito prazer, filhinho!`, p:`ˈmũjtu pɾɐˈzeɾ fiˈʎiɲu`, t:`enchantée, mon petit !`}
      ],
      [
        {w:`A avó preparou um jantarão:`, p:`ɐ ɐˈvɔ pɾɨpɐˈɾo ũ ʒɐ̃tɐˈɾɐ̃w`, t:`grand-mère a préparé un énorme dîner`},
        {w:`sopa, ensopado de borrego`, p:`ˈsopɐ ẽsuˈpadu dɨ buˈʁeɡu`, t:`de la soupe, un ragoût d'agneau`},
        {w:`e pão alentejano.`, p:`i ˈpɐ̃w ɐlẽtɨˈʒɐnu`, t:`et du pain de l'Alentejo`}
      ],
      [
        {w:`— Coma mais um bocadinho, Rui.`, p:`ˈkomɐ ˈmajz ũ bukɐˈdiɲu ˈʁuj`, t:`reprenez-en un petit peu, Rui`},
        {w:`Está tão magrinho!`, p:`ɨʃˈta ˈtɐ̃w mɐˈɡɾiɲu`, t:`vous êtes si maigrichon !`}
      ],
      [
        {w:`O Rui comeu tudo`, p:`u ˈʁuj kuˈmew ˈtudu`, t:`Rui a tout mangé`},
        {w:`e ficou com uma barrigona.`, p:`i fiˈko kõ ˈumɐ bɐʁiˈɡonɐ`, t:`et s'est retrouvé avec un gros ventre`}
      ],
      [
        {w:`Depois do jantar,`, p:`dɨˈpojʒ du ʒɐ̃ˈtaɾ`, t:`après le dîner`},
        {w:`a avó fez um cafezinho`, p:`ɐ ɐˈvɔ ˈfez ũ kafɛˈziɲu`, t:`grand-mère a fait un petit café`},
        {w:`e trouxe um licorzinho caseiro.`, p:`i ˈtɾosɨ ũ likoɾˈziɲu kɐˈzɐjɾu`, t:`et a apporté une petite liqueur maison`}
      ],
      [
        {w:`— Só um copinho, avó!`, p:`ˈsɔ ũ kɔˈpiɲu ɐˈvɔ`, t:`juste un petit verre, grand-mère !`},
        {w:`— disse a Marta.`, p:`ˈdisɨ ɐ ˈmaɾtɐ`, t:`a dit Marta`}
      ],
      [
        {w:`Ficaram a conversar no alpendre,`, p:`fiˈkaɾɐ̃w ɐ kõvɨɾˈsaɾ nu aɫˈpẽdɾɨ`, t:`ils sont restés à bavarder sous l'auvent`},
        {w:`devagarinho,`, p:`dɨvɐɡɐˈɾiɲu`, t:`tout doucement`},
        {w:`até à meia-noite.`, p:`ɐˈtɛ a mɐjɐˈnojtɨ`, t:`jusqu'à minuit`}
      ],
      [
        {w:`Antes de dormir,`, p:`ˈɐ̃tɨʒ dɨ duɾˈmiɾ`, t:`avant d'aller dormir`},
        {w:`a avó disse baixinho à Marta:`, p:`ɐ ɐˈvɔ ˈdisɨ bajˈʃiɲu a ˈmaɾtɐ`, t:`grand-mère a dit tout bas à Marta`},
        {w:`«Gosto muito do teu rapaz.»`, p:`ˈɡɔʃtu ˈmũjtu du ˈtew ʁɐˈpaʃ`, t:`il me plaît beaucoup, ton garçon`}
      ]
    ],

    vocabulary: [
      {w:`ai`, p:`ˈaj`, fr:`aïe ; oh (émotion, surprise, tendresse)`, b:`ai`, gr:`interjection`},
      {w:`entrar`, p:`ẽˈtɾaɾ`, fr:`entrer`, b:`entrar · verbe en -ar`, gr:`verbe`},
      {w:`filhinho`, p:`fiˈʎiɲu`, fr:`mon petit, mon chou (affectueux, même pour un adulte)`, b:`filho + -inho`, gr:`nom masculin`},
      {w:`jantarão`, p:`ʒɐ̃tɐˈɾɐ̃w`, fr:`grand repas, festin`, b:`jantar + -ão`, gr:`nom masculin`},
      {w:`ensopado`, p:`ẽsuˈpadu`, fr:`ragoût servi sur des tranches de pain`, b:`ensopado`, gr:`nom masculin`},
      {w:`borrego`, p:`buˈʁeɡu`, fr:`agneau (viande)`, b:`borrego`, gr:`nom masculin`},
      {w:`alentejano`, p:`ɐlẽtɨˈʒɐnu`, fr:`de l'Alentejo`, b:`alentejano, alentejana`, gr:`adjectif / nom`},
      {w:`bocadinho`, p:`bukɐˈdiɲu`, fr:`un petit peu, un petit morceau`, b:`bocado + -inho`, gr:`nom masculin`},
      {w:`magro`, p:`ˈmaɡɾu`, fr:`maigre, mince ; magrinho = maigrichon`, b:`magro, magra`, gr:`adjectif`},
      {w:`barriga`, p:`bɐˈʁiɡɐ`, fr:`ventre ; barrigona = gros ventre`, b:`barriga`, gr:`nom féminin`},
      {w:`cafezinho`, p:`kafɛˈziɲu`, fr:`petit café (affectueux)`, b:`café + -zinho`, gr:`nom masculin`},
      {w:`licor`, p:`liˈkoɾ`, fr:`liqueur`, b:`licor (pl. licores)`, gr:`nom masculin`},
      {w:`caseiro`, p:`kɐˈzɐjɾu`, fr:`fait maison`, b:`caseiro, caseira`, gr:`adjectif`},
      {w:`alpendre`, p:`aɫˈpẽdɾɨ`, fr:`auvent, porche couvert`, b:`alpendre`, gr:`nom masculin`},
      {w:`devagar`, p:`dɨvɐˈɡaɾ`, fr:`lentement ; devagarinho = tout doucement`, b:`devagar`, gr:`adverbe`}
    ],

    grammar: {
      key: `inho`,
      cat: `Morphologie et dérivation`,
      concept: `Diminutifs et augmentatifs : <i lang="pt-PT">-inho</i>, <i lang="pt-PT">-zinho</i>, <i lang="pt-PT">-ão</i>`,
      excerpt: [
        `— Ai, a minha <mark>Martinha</mark>! — Muito prazer, <mark>filhinho</mark>!`,
        `— Coma mais um <mark>bocadinho</mark>, Rui. Está tão <mark>magrinho</mark>!`,
        `A avó preparou um <mark>jantarão</mark>. O Rui ficou com uma <mark>barrigona</mark>.`
      ],
      exp: `<p>Le portugais adore les <b>diminutifs</b>. Ils indiquent rarement la petite taille ; ils expriment surtout <b>la tendresse</b> (<i lang="pt-PT">Martinha</i>, <i lang="pt-PT">filhinho</i>), <b>la politesse</b> qui adoucit une demande (<i lang="pt-PT">um bocadinho</i>, <i lang="pt-PT">só um copinho</i>) ou <b>l'intensité</b> (<i lang="pt-PT">devagarinho</i> = tout doucement, <i lang="pt-PT">cedinho</i> = de très bonne heure).</p>
<p><b>Formation</b> : <i lang="pt-PT">-inho / -inha</i> remplace la voyelle finale non accentuée (<i lang="pt-PT">bocado</i> → <i lang="pt-PT">bocadinho</i>). Après une voyelle accentuée, une nasale ou une consonne, on ajoute <i lang="pt-PT">-zinho</i> (<i lang="pt-PT">café</i> → <i lang="pt-PT">cafezinho</i>, <i lang="pt-PT">licor</i> → <i lang="pt-PT">licorzinho</i>, <i lang="pt-PT">pão</i> → <i lang="pt-PT">pãozinho</i>).</p>
<p>Les <b>augmentatifs</b> en <i lang="pt-PT">-ão</i> (masculin) et <i lang="pt-PT">-ona</i> (féminin) grossissent ou exagèrent, parfois avec humour : <i lang="pt-PT">jantarão</i>, <i lang="pt-PT">barrigona</i>.</p>`,
      table: {
        head: [`Mot`, `Dérivé`, `Valeur`],
        rows: [
          [`Marta`, `Mart<b>inha</b>`, `tendresse`],
          [`bocado`, `bocad<b>inho</b>`, `politesse, petite quantité`],
          [`devagar`, `devagar<b>inho</b>`, `intensité (tout doucement)`],
          [`café`, `café<b>zinho</b>`, `convivialité`],
          [`jantar`, `jantar<b>ão</b>`, `grande taille, abondance`],
          [`barriga`, `barrig<b>ona</b>`, `exagération, humour`]
        ]
      },
      compare: `<p>Le français a « -et, -ette » (maisonnette, fillette), mais on ne peut pas l'ajouter à n'importe quel mot. En portugais, presque tout peut recevoir <i lang="pt-PT">-inho</i>, même un adverbe (<i lang="pt-PT">agorinha</i> = tout de suite) ou un adjectif (<i lang="pt-PT">pequenininho</i> = tout petit).</p>
<p>Certains dérivés ont pris un sens à part : <i lang="pt-PT">cartão</i> (carte) vient de <i lang="pt-PT">carta</i>, <i lang="pt-PT">portão</i> (portail) de <i lang="pt-PT">porta</i>, <i lang="pt-PT">folhinha</i> (calendrier) de <i lang="pt-PT">folha</i>.</p>`,
      also: [
        `<b>Vouvoiement de la grand-mère</b> : <i lang="pt-PT">coma</i>, <i lang="pt-PT">está</i> (3<sup>e</sup> personne) : elle vouvoie Rui qu'elle rencontre, tout en l'appelant <i lang="pt-PT">filhinho</i>.`,
        `<b>Entrem!</b> : impératif pluriel, « entrez ! ». On le répète souvent par hospitalité.`,
        `<b>Ficar a + infinitif</b> : <i lang="pt-PT">ficaram a conversar</i> = « ils sont restés à bavarder ».`
      ]
    }
  };

  /* ─── T15 — Dia de São Martinho ──────────────── */
  var T15 = {
    id: `a2-15`, level: `A2`,
    title: `Dia de São Martinho`,
    titleFr: `La Saint-Martin`,
    theme: `Fête · légende`,
    sentences: [
      [
        {w:`Hoje é dia onze de novembro,`, p:`ˈoʒɨ ˈɛ ˈdiɐ ˈõzɨ dɨ nuˈvẽbɾu`, t:`aujourd'hui, c'est le onze novembre`},
        {w:`dia de São Martinho.`, p:`ˈdiɐ dɨ ˈsɐ̃w mɐɾˈtiɲu`, t:`la Saint-Martin`}
      ],
      [
        {w:`Na escola da Marta,`, p:`nɐ ɨʃˈkɔlɐ dɐ ˈmaɾtɐ`, t:`à l'école de Marta`},
        {w:`há um magusto`, p:`ˈa ũ mɐˈɡuʃtu`, t:`il y a une fête des châtaignes`},
        {w:`desde as nove da manhã.`, p:`ˈdeʒdɨ ɐʒ ˈnɔvɨ dɐ mɐˈɲɐ̃`, t:`depuis neuf heures du matin`}
      ],
      [
        {w:`Os alunos já assaram castanhas`, p:`uz ɐˈlunuʒ ˈʒa ɐˈsaɾɐ̃w kɐʃˈtɐɲɐʃ`, t:`les élèves ont déjà grillé des châtaignes`},
        {w:`e ainda estão a assar mais.`, p:`i ɐˈĩdɐ ɨʃˈtɐ̃w ɐ ɐˈsaɾ ˈmajʃ`, t:`et ils en font encore griller`}
      ],
      [
        {w:`— Professora, já provou as castanhas?`, p:`pɾufɨˈsoɾɐ ˈʒa pɾuˈvo ɐʃ kɐʃˈtɐɲɐʃ`, t:`madame, vous avez déjà goûté les châtaignes ?`, ff:1},
        {w:`— pergunta o Duarte.`, p:`pɨɾˈɡũtɐ u duˈaɾtɨ`, t:`demande Duarte`}
      ],
      [
        {w:`— Ainda não!`, p:`ɐˈĩdɐ ˈnɐ̃w`, t:`pas encore !`},
        {w:`Dá-me uma, se faz favor.`, p:`ˈdamɨ ˈumɐ sɨ ˈfaʃ fɐˈvoɾ`, t:`donne-m'en une, s'il te plaît`}
      ],
      [
        {w:`A Marta conta-lhes`, p:`ɐ ˈmaɾtɐ ˈkõtɐʎɨʃ`, t:`Marta leur raconte`},
        {w:`a lenda de São Martinho:`, p:`ɐ ˈlẽdɐ dɨ ˈsɐ̃w mɐɾˈtiɲu`, t:`la légende de saint Martin`}
      ],
      [
        {w:`«Há muitos séculos,`, p:`ˈa ˈmũjtuʃ ˈsɛkuluʃ`, t:`il y a des siècles`},
        {w:`durante uma tempestade,`, p:`duˈɾɐ̃tɨ ˈumɐ tẽpɨʃˈtadɨ`, t:`pendant une tempête`},
        {w:`um soldado chamado Martinho`, p:`ũ soɫˈdadu ʃɐˈmadu mɐɾˈtiɲu`, t:`un soldat appelé Martin`},
        {w:`encontrou um pobre cheio de frio.`, p:`ẽkõˈtɾo ũ ˈpɔbɾɨ ˈʃɐju dɨ ˈfɾiu`, t:`rencontra un pauvre transi de froid`}
      ],
      [
        {w:`Cortou a capa ao meio`, p:`kuɾˈto ɐ ˈkapɐ aw ˈmɐju`, t:`il coupa sa cape en deux`},
        {w:`e deu-lhe metade.`, p:`i ˈdewʎɨ mɨˈtadɨ`, t:`et lui en donna la moitié`}
      ],
      [
        {w:`Nesse momento,`, p:`ˈnesɨ muˈmẽtu`, t:`à ce moment-là`},
        {w:`a chuva parou`, p:`ɐ ˈʃuvɐ pɐˈɾo`, t:`la pluie s'arrêta`},
        {w:`e o sol apareceu.»`, p:`i u ˈsɔɫ ɐpɐɾɨˈsew`, t:`et le soleil apparut`}
      ],
      [
        {w:`— É por isso que dizemos`, p:`ˈɛ puɾ ˈisu kɨ diˈzemuʃ`, t:`c'est pour ça qu'on dit`},
        {w:`«o verão de São Martinho»!`, p:`u vɨˈɾɐ̃w dɨ ˈsɐ̃w mɐɾˈtiɲu`, t:`« l'été de la Saint-Martin » !`, x:1}
      ],
      [
        {w:`— Já percebi!`, p:`ˈʒa pɨɾsɨˈbi`, t:`j'ai compris !`},
        {w:`— diz o Duarte,`, p:`ˈdiz u duˈaɾtɨ`, t:`dit Duarte`},
        {w:`com a boca cheia de castanhas.`, p:`kõ ɐ ˈbokɐ ˈʃɐjɐ dɨ kɐʃˈtɐɲɐʃ`, t:`la bouche pleine de châtaignes`}
      ]
    ],

    vocabulary: [
      {w:`São Martinho`, p:`ˈsɐ̃w mɐɾˈtiɲu`, fr:`la Saint-Martin, le 11 novembre`, b:`São Martinho`, gr:`nom propre`},
      {w:`magusto`, p:`mɐˈɡuʃtu`, fr:`fête des châtaignes grillées autour d'un feu`, b:`magusto`, gr:`nom masculin`},
      {w:`desde`, p:`ˈdeʒdɨ`, fr:`depuis (un point dans le temps) ; à partir de`, b:`desde`, gr:`préposition`},
      {w:`assar`, p:`ɐˈsaɾ`, fr:`griller, rôtir`, b:`assar · verbe en -ar`, gr:`verbe`},
      {w:`castanha`, p:`kɐʃˈtɐɲɐ`, fr:`châtaigne`, b:`castanha`, gr:`nom féminin`},
      {w:`provar`, p:`pɾuˈvaɾ`, fr:`goûter ; essayer`, b:`provar · verbe en -ar`, gr:`verbe`, ff:`Au quotidien, provar = goûter. « Prouver » est un sens secondaire.`},
      {w:`lenda`, p:`ˈlẽdɐ`, fr:`légende`, b:`lenda`, gr:`nom féminin`},
      {w:`século`, p:`ˈsɛkulu`, fr:`siècle`, b:`século`, gr:`nom masculin`},
      {w:`durante`, p:`duˈɾɐ̃tɨ`, fr:`pendant, durant`, b:`durante`, gr:`préposition`},
      {w:`tempestade`, p:`tẽpɨʃˈtadɨ`, fr:`tempête`, b:`tempestade`, gr:`nom féminin`},
      {w:`soldado`, p:`soɫˈdadu`, fr:`soldat`, b:`soldado`, gr:`nom masculin`},
      {w:`chamado`, p:`ʃɐˈmadu`, fr:`appelé, nommé`, b:`chamado, chamada`, gr:`adjectif`},
      {w:`cortar`, p:`kuɾˈtaɾ`, fr:`couper`, b:`cortar · verbe en -ar`, gr:`verbe`},
      {w:`capa`, p:`ˈkapɐ`, fr:`cape ; couverture (d'un livre)`, b:`capa`, gr:`nom féminin`},
      {w:`ao meio`, p:`aw ˈmɐju`, fr:`en deux, par le milieu`, b:`meio`, gr:`locution adverbiale`},
      {w:`metade`, p:`mɨˈtadɨ`, fr:`moitié`, b:`metade`, gr:`nom féminin`},
      {w:`momento`, p:`muˈmẽtu`, fr:`moment`, b:`momento`, gr:`nom masculin`},
      {w:`aparecer`, p:`ɐpɐɾɨˈseɾ`, fr:`apparaître`, b:`aparecer · verbe en -er (apareço)`, gr:`verbe`},
      {w:`por isso`, p:`puɾ ˈisu`, fr:`c'est pourquoi, donc`, b:`isso`, gr:`locution`},
      {w:`boca`, p:`ˈbokɐ`, fr:`bouche`, b:`boca`, gr:`nom féminin`}
    ],

    grammar: {
      key: `tempo`,
      cat: `Syntaxe avancée`,
      concept: `Situer dans le temps : <i lang="pt-PT">já</i>, <i lang="pt-PT">ainda</i>, <i lang="pt-PT">desde</i>, <i lang="pt-PT">há</i>, <i lang="pt-PT">durante</i>`,
      excerpt: [
        `Há um magusto <mark>desde</mark> as nove da manhã. Os alunos <mark>já</mark> assaram castanhas e <mark>ainda</mark> estão a assar mais.`,
        `— Professora, <mark>já</mark> provou as castanhas? — <mark>Ainda não</mark>!`,
        `«<mark>Há</mark> muitos séculos, <mark>durante</mark> uma tempestade…»`
      ],
      exp: `<p><b>Já</b> = « déjà ». Dans une question, il demande si une chose a eu lieu : <i lang="pt-PT">Já provou?</i> On répond <i lang="pt-PT">Já!</i> (oui, c'est fait) ou <i lang="pt-PT">Ainda não</i> (pas encore).</p>
<p><b>Ainda</b> = « encore, toujours » : l'action continue. <b>Já não</b> = « ne… plus » : <i lang="pt-PT">já não chove</i> (il ne pleut plus).</p>
<p><b>Desde</b> + un point de départ (une heure, une date) ; <b>há</b> + une durée (« il y a » ou « depuis ») ; <b>durante</b> + une période (« pendant »).</p>`,
      table: {
        head: [`Mot`, `Sens`, `Exemple`],
        rows: [
          [`<b>já</b>`, `déjà ; tout de suite`, `Já assaram castanhas. Já vou!`],
          [`<b>ainda</b>`, `encore, toujours`, `Ainda estão a assar.`],
          [`<b>ainda não</b>`, `pas encore`, `Ainda não provei.`],
          [`<b>já não</b>`, `ne… plus`, `Já não chove.`],
          [`<b>desde</b> + moment`, `depuis`, `desde as nove, desde 2020`],
          [`<b>há</b> + durée`, `il y a ; depuis`, `há muitos séculos, há duas horas`],
          [`<b>durante</b> + période`, `pendant`, `durante uma tempestade`]
        ]
      },
      compare: `<p>« Depuis » se dit de deux façons. Devant un <b>moment</b> : <i lang="pt-PT">desde as nove</i>. Devant une <b>durée</b> : <i lang="pt-PT">há duas horas</i> ou <i lang="pt-PT">há duas horas que…</i> (<i lang="pt-PT">Estou aqui há duas horas</i> = « je suis ici depuis deux heures »).</p>
<p>Le portugais répond volontiers par un seul adverbe : <i lang="pt-PT">Já!</i>, <i lang="pt-PT">Ainda não.</i>, là où le français dit « oui, c'est fait » ou « non, pas encore ».</p>`,
      also: [
        `<b>Récit de légende</b> : le <i lang="pt-PT">perfeito</i> enchaîne les actions (<i lang="pt-PT">encontrou, cortou, deu, parou, apareceu</i>), comme le passé simple d'un conte.`,
        `<b>Já percebi</b> : « j'ai compris », « ça y est, je comprends ». Formule très courante.`,
        `<b>O verão de São Martinho</b> : les quelques jours doux et ensoleillés qui arrivent souvent autour du 11 novembre.`
      ]
    }
  };

  /* ─── T16 — Os anos do Rui ───────────────────── */
  var T16 = {
    id: `a2-16`, level: `A2`,
    title: `Os anos do Rui`,
    titleFr: `L'anniversaire de Rui`,
    theme: `Fête · expressions`,
    sentences: [
      [
        {w:`Amanhã o Rui faz anos:`, p:`amɐˈɲɐ̃ u ˈʁuj ˈfaz ˈɐnuʃ`, t:`demain, c'est l'anniversaire de Rui`, x:1},
        {w:`trinta e dois!`, p:`ˈtɾĩtɐ i ˈdojʃ`, t:`trente-deux ans !`}
      ],
      [
        {w:`A Marta quer fazer-lhe`, p:`ɐ ˈmaɾtɐ ˈkɛɾ fɐˈzeɾʎɨ`, t:`Marta veut lui faire`},
        {w:`uma festa surpresa em casa.`, p:`ˈumɐ ˈfɛʃtɐ suɾˈpɾezɐ ɐ̃j ˈkazɐ`, t:`une fête surprise à la maison`}
      ],
      [
        {w:`— Tiago, dava-me jeito a tua ajuda.`, p:`tiˈaɡu ˈdavɐmɨ ˈʒɐjtu ɐ ˈtuɐ ɐˈʒudɐ`, t:`Tiago, ton aide me serait bien utile`, x:1},
        {w:`Podes vir mais cedo?`, p:`ˈpɔdɨʒ ˈviɾ ˈmajʃ ˈsedu`, t:`tu peux venir plus tôt ?`}
      ],
      [
        {w:`— Claro! Fazer um bolo?`, p:`ˈklaɾu fɐˈzeɾ ũ ˈbolu`, t:`bien sûr ! faire un gâteau ?`},
        {w:`Isso é canja!`, p:`ˈisu ˈɛ ˈkɐ̃ʒɐ`, t:`c'est du gâteau ! (litt. « c'est du bouillon de poule »)`, x:1}
      ],
      [
        {w:`A Marta comprou-lhe uma prenda:`, p:`ɐ ˈmaɾtɐ kõˈpɾoʎɨ ˈumɐ ˈpɾẽdɐ`, t:`Marta lui a acheté un cadeau`},
        {w:`dois bilhetes para um concerto.`, p:`ˈdojʒ biˈʎetɨʃ ˈpɐɾɐ ũ kõˈseɾtu`, t:`deux billets pour un concert`},
        {w:`Custaram os olhos da cara!`, p:`kuʃˈtaɾɐ̃w uz ˈɔʎuʒ dɐ ˈkaɾɐ`, t:`ils ont coûté les yeux de la tête !`, x:1}
      ],
      [
        {w:`No dia da festa,`, p:`nu ˈdiɐ dɐ ˈfɛʃtɐ`, t:`le jour de la fête`},
        {w:`o Tiago meteu água:`, p:`u tiˈaɡu mɨˈtew ˈaɡwɐ`, t:`Tiago a fait une gaffe`, x:1}
      ],
      [
        {w:`telefonou ao Rui e disse:`, p:`tɨlɨfuˈno aw ˈʁuj i ˈdisɨ`, t:`il a téléphoné à Rui et a dit`},
        {w:`«Até logo na festa!»`, p:`ɐˈtɛ ˈlɔɡu nɐ ˈfɛʃtɐ`, t:`à tout à l'heure à la fête !`}
      ],
      [
        {w:`— Que festa?`, p:`kɨ ˈfɛʃtɐ`, t:`quelle fête ?`},
        {w:`— perguntou o Rui.`, p:`pɨɾɡũˈto u ˈʁuj`, t:`a demandé Rui`}
      ],
      [
        {w:`— Nenhuma! Desculpa,`, p:`nɨˈɲumɐ dɨʃˈkuɫpɐ`, t:`aucune ! excuse-moi`},
        {w:`estou com pressa!`, p:`ɨʃˈto kõ ˈpɾɛsɐ`, t:`je suis pressé !`, x:1},
        {w:`— e desligou.`, p:`i dɨʒliˈɡo`, t:`et il a raccroché`}
      ],
      [
        {w:`À noite, o Rui chegou a casa`, p:`a ˈnojtɨ u ˈʁuj ʃɨˈɡo ɐ ˈkazɐ`, t:`le soir, Rui est rentré à la maison`},
        {w:`e todos gritaram:`, p:`i ˈtoduʒ ɡɾiˈtaɾɐ̃w`, t:`et tout le monde a crié`},
        {w:`«Parabéns!»`, p:`pɐɾɐˈbɐ̃jʃ`, t:`joyeux anniversaire !`}
      ],
      [
        {w:`Ele fingiu surpresa,`, p:`ˈelɨ fĩˈʒiw suɾˈpɾezɐ`, t:`il a fait semblant d'être surpris`},
        {w:`mas a Marta percebeu tudo.`, p:`mɐz ɐ ˈmaɾtɐ pɨɾsɨˈbew ˈtudu`, t:`mais Marta a tout compris`}
      ],
      [
        {w:`— Então já sabias?`, p:`ẽˈtɐ̃w ˈʒa sɐˈbiɐʃ`, t:`alors tu le savais déjà ?`},
        {w:`— Sabia.`, p:`sɐˈbiɐ`, t:`oui (litt. « je savais »)`},
        {w:`Mas a festa foi a melhor prenda!`, p:`mɐz ɐ ˈfɛʃtɐ ˈfoj ɐ mɨˈʎɔɾ ˈpɾẽdɐ`, t:`mais la fête a été le plus beau cadeau !`}
      ],
      [
        {w:`— Tenho saudades do Brasil,`, p:`ˈtɐɲu sawˈdadɨʒ du bɾɐˈziɫ`, t:`le Brésil me manque`, x:1},
        {w:`mas aqui sinto-me em casa.`, p:`mɐz ɐˈki ˈsĩtumɨ ɐ̃j ˈkazɐ`, t:`mais ici, je me sens chez moi`}
      ]
    ],

    vocabulary: [
      {w:`fazer anos`, p:`fɐˈzeɾ ˈɐnuʃ`, fr:`avoir son anniversaire ; faço anos amanhã = c'est mon anniversaire demain`, b:`fazer + anos`, gr:`expression`},
      {w:`dar jeito`, p:`ˈdaɾ ˈʒɐjtu`, fr:`être utile, arranger ; dava-me jeito = ça m'arrangerait`, b:`dar + jeito`, gr:`expression`},
      {w:`é canja`, p:`ˈɛ ˈkɐ̃ʒɐ`, fr:`c'est du gâteau, c'est très facile (canja = bouillon de poule)`, b:`canja`, gr:`expression`},
      {w:`concerto`, p:`kõˈseɾtu`, fr:`concert`, b:`concerto`, gr:`nom masculin`},
      {w:`custar os olhos da cara`, p:`kuʃˈtaɾ uz ˈɔʎuʒ dɐ ˈkaɾɐ`, fr:`coûter les yeux de la tête`, b:`olho, cara`, gr:`expression`},
      {w:`meter água`, p:`mɨˈteɾ ˈaɡwɐ`, fr:`faire une gaffe, se planter (litt. « prendre l'eau »)`, b:`meter · verbe en -er`, gr:`expression`},
      {w:`nenhum`, p:`nɨˈɲũ`, fr:`aucun ; nenhuma = aucune`, b:`nenhum, nenhuma`, gr:`adjectif / pronom indéfini`},
      {w:`estar com pressa`, p:`ɨʃˈtaɾ kõ ˈpɾɛsɐ`, fr:`être pressé`, b:`pressa`, gr:`expression`},
      {w:`desligar`, p:`dɨʒliˈɡaɾ`, fr:`raccrocher ; éteindre (un appareil)`, b:`desligar · verbe en -ar`, gr:`verbe`},
      {w:`fingir`, p:`fĩˈʒiɾ`, fr:`faire semblant, feindre`, b:`fingir · verbe en -ir (finjo)`, gr:`verbe`},
      {w:`ter saudades de`, p:`ˈteɾ sawˈdadɨʒ dɨ`, fr:`regretter l'absence de ; tenho saudades tuas = tu me manques`, b:`saudade`, gr:`expression`},
      {w:`sentir-se em casa`, p:`sẽˈtiɾsɨ ɐ̃j ˈkazɐ`, fr:`se sentir chez soi`, b:`sentir-se · verbe pronominal (sinto-me)`, gr:`expression`}
    ],

    grammar: {
      key: `expressoes2`,
      cat: `Expressions idiomatiques`,
      concept: `Expressions idiomatiques : <i lang="pt-PT">fazer anos</i>, <i lang="pt-PT">é canja</i>, <i lang="pt-PT">meter água</i>…`,
      excerpt: [
        `Amanhã o Rui <mark>faz anos</mark>. — Tiago, <mark>dava-me jeito</mark> a tua ajuda.`,
        `— Fazer um bolo? Isso <mark>é canja</mark>! Os bilhetes <mark>custaram os olhos da cara</mark>!`,
        `O Tiago <mark>meteu água</mark>. — <mark>Tenho saudades</mark> do Brasil, mas aqui <mark>sinto-me em casa</mark>.`
      ],
      exp: `<p>Une expression idiomatique ne se traduit pas mot à mot. Il faut l'apprendre en bloc, comme un mot de vocabulaire. Le site les souligne en pointillé dans les textes.</p>
<p>Certaines ont un équivalent français presque identique (<i lang="pt-PT">custar os olhos da cara</i>). D'autres partent d'une image très différente : pour dire que c'est facile, le français parle de gâteau, le portugais de <i lang="pt-PT">canja</i>, le bouillon de poule.</p>`,
      table: {
        head: [`Expression`, `Mot à mot`, `Sens`],
        rows: [
          [`<b>fazer anos</b>`, `faire des ans`, `avoir son anniversaire`],
          [`<b>dar jeito</b>`, `donner de l'adresse`, `être pratique, arranger`],
          [`<b>ser canja</b>`, `être du bouillon de poule`, `être facile, c'est du gâteau`],
          [`<b>custar os olhos da cara</b>`, `coûter les yeux du visage`, `coûter les yeux de la tête`],
          [`<b>meter água</b>`, `mettre de l'eau`, `faire une gaffe`],
          [`<b>estar com pressa</b>`, `être avec hâte`, `être pressé`],
          [`<b>ter saudades de</b>`, `avoir des saudades de`, `regretter l'absence de, manquer`]
        ]
      },
      compare: `<p><b>Fazer anos</b> : on ne dit pas <i lang="pt-PT">ter aniversário</i>. <i lang="pt-PT">Quando fazes anos?</i> = « c'est quand ton anniversaire ? ». <i lang="pt-PT">Faço trinta anos</i> = « j'ai trente ans aujourd'hui ».</p>
<p><b>Saudade</b> se construit à l'envers du français : <i lang="pt-PT">tenho saudades do Brasil</i> (j'ai la saudade du Brésil) = « le Brésil <b>me</b> manque ».</p>`,
      also: [
        `<b>Dava-me jeito</b> : l'imparfait adoucit la demande, comme un conditionnel : « ça m'arrangerait ».`,
        `<b>Parabéns!</b> : « joyeux anniversaire ! » et « félicitations ! ». On chante aussi <i lang="pt-PT">Parabéns a você</i>.`,
        `<b>Desligar</b> : « raccrocher » au téléphone, ou « éteindre » un appareil. Son contraire est <i lang="pt-PT">ligar</i>.`
      ]
    }
  };

  return [T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13, T14, T15, T16];

}());
