/* ═══════════════════════════════════════════════
   BRIQUE DONNÉES — B1 · Intermédio (Seuil)
   Fil rouge : Marta, Rui, Sofia et leur entourage face aux choix de la vie d'adulte
   et aux sujets de société (travail, environnement, santé, culture).
   RÈGLE : toutes les strings en backticks `...`
   Phonétique : API, prononciation standard de Lisbonne.
   Chunk : w = texte affiché, p = API, t = traduction
           x:1 = expression figée · ff:1 = faux ami
           pw:1 = mot composé ou nombre à plusieurs accents (contrôle du nombre de mots)
═══════════════════════════════════════════════ */
'use strict';

var B1_TEXTS = (function () {

  /* ─── T1 — Tenho andado cansada ──────────────── */
  var T1 = {
    id: `b1-1`, level: `B1`,
    title: `Tenho andado cansada`,
    titleFr: `Je suis fatiguée ces temps-ci`,
    theme: `Santé · rythme de vie`,
    sentences: [
      [
        {w:`— Estás com má cara.`, p:`ɨʃˈtaʃ kõ ˈma ˈkaɾɐ`, t:`tu as mauvaise mine`, x:1},
        {w:`O que se passa?`, p:`u kɨ sɨ ˈpasɐ`, t:`qu'est-ce qui se passe ?`, x:1}
      ],
      [
        {w:`— Tenho andado muito cansada.`, p:`ˈtɐɲu ɐ̃ˈdadu ˈmũjtu kɐ̃ˈsadɐ`, t:`je suis très fatiguée ces temps-ci`}
      ],
      [
        {w:`Nas últimas semanas,`, p:`nɐz ˈuɫtimɐʃ sɨˈmɐnɐʃ`, t:`ces dernières semaines`},
        {w:`tenho dormido mal`, p:`ˈtɐɲu duɾˈmidu ˈmaɫ`, t:`je dors mal (depuis un moment)`},
        {w:`e tenho trabalhado até tarde.`, p:`i ˈtɐɲu tɾɐbɐˈʎadu ɐˈtɛ ˈtaɾdɨ`, t:`et je travaille tard (régulièrement)`}
      ],
      [
        {w:`— E o Rui?`, p:`i u ˈʁuj`, t:`et Rui ?`},
        {w:`Tem-te ajudado?`, p:`ˈtɐ̃jtɨ ɐʒuˈdadu`, t:`il t'aide, en ce moment ?`}
      ],
      [
        {w:`— Tem, coitado.`, p:`ˈtɐ̃j kojˈtadu`, t:`oui, le pauvre`},
        {w:`Tem feito o jantar todos os dias.`, p:`ˈtɐ̃j ˈfɐjtu u ʒɐ̃ˈtaɾ ˈtoduz uʒ ˈdiɐʃ`, t:`il fait le dîner tous les jours`}
      ],
      [
        {w:`Mas temos saído pouco`, p:`mɐʃ ˈtemuʃ sɐˈidu ˈpoku`, t:`mais on sort peu`},
        {w:`e quase não temos visto os amigos.`, p:`i ˈkwazɨ ˈnɐ̃w ˈtemuʒ ˈviʃtu uz ɐˈmiɡuʃ`, t:`et on ne voit presque plus nos amis`}
      ],
      [
        {w:`— Já foste ao médico?`, p:`ˈʒa ˈfoʃtɨ aw ˈmɛdiku`, t:`tu es allée chez le médecin ?`}
      ],
      [
        {w:`— Fui na semana passada.`, p:`ˈfuj nɐ sɨˈmɐnɐ pɐˈsadɐ`, t:`j'y suis allée la semaine dernière`},
        {w:`Disse-me que preciso de férias.`, p:`ˈdisɨmɨ kɨ pɾɨˈsizu dɨ ˈfɛɾjɐʃ`, t:`il m'a dit que j'avais besoin de vacances`}
      ],
      [
        {w:`— Pois, este ano`, p:`ˈpojʒ ˈeʃtɨ ˈɐnu`, t:`c'est vrai, cette année`},
        {w:`tens tido pouco descanso.`, p:`ˈtɐ̃jʃ ˈtidu ˈpoku dɨʃˈkɐ̃su`, t:`tu as eu peu de repos`}
      ],
      [
        {w:`— É verdade.`, p:`ˈɛ vɨɾˈdadɨ`, t:`c'est vrai`},
        {w:`Ultimamente,`, p:`uɫtimɐˈmẽtɨ`, t:`ces derniers temps`},
        {w:`tenho pensado em mudar de escola.`, p:`ˈtɐɲu pẽˈsadu ɐ̃j muˈdaɾ dɨ ɨʃˈkɔlɐ`, t:`je pense à changer d'école`}
      ],
      [
        {w:`— A sério?`, p:`ɐ ˈsɛɾju`, t:`sérieusement ?`, x:1},
        {w:`Então, pensa bem, mana.`, p:`ẽˈtɐ̃w ˈpẽsɐ ˈbɐ̃j ˈmɐnɐ`, t:`alors réfléchis bien, sœurette`},
        {w:`Não há pressa.`, p:`ˈnɐ̃w ˈa ˈpɾɛsɐ`, t:`rien ne presse`}
      ]
    ],

    vocabulary: [
      {w:`estar com má cara`, p:`ɨʃˈtaɾ kõ ˈma ˈkaɾɐ`, fr:`avoir mauvaise mine`, b:`cara = visage`, gr:`expression`},
      {w:`o que se passa?`, p:`u kɨ sɨ ˈpasɐ`, fr:`qu'est-ce qui se passe ?, qu'est-ce qui ne va pas ?`, b:`passar-se`, gr:`expression`},
      {w:`andar + adjectif`, p:`ɐ̃ˈdaɾ`, fr:`être ces temps-ci : ando cansado = je suis fatigué en ce moment`, b:`andar · verbe en -ar`, gr:`construction`},
      {w:`mal`, p:`ˈmaɫ`, fr:`mal (adverbe) ; dormir mal = mal dormir`, b:`mal`, gr:`adverbe`},
      {w:`coitado`, p:`kojˈtadu`, fr:`le pauvre, la pauvre (compassion)`, b:`coitado, coitada`, gr:`adjectif / nom`},
      {w:`visto`, p:`ˈviʃtu`, fr:`vu (participe irrégulier de ver) ; aussi : visa`, b:`ver → visto`, gr:`participe`},
      {w:`precisar de`, p:`pɾɨsiˈzaɾ dɨ`, fr:`avoir besoin de`, b:`precisar · verbe en -ar`, gr:`verbe`},
      {w:`descanso`, p:`dɨʃˈkɐ̃su`, fr:`repos`, b:`descanso`, gr:`nom masculin`},
      {w:`verdade`, p:`vɨɾˈdadɨ`, fr:`vérité ; é verdade = c'est vrai`, b:`verdade`, gr:`nom féminin`},
      {w:`ultimamente`, p:`uɫtimɐˈmẽtɨ`, fr:`ces derniers temps, dernièrement`, b:`último + -mente`, gr:`adverbe`},
      {w:`pensar em`, p:`pẽˈsaɾ ɐ̃j`, fr:`penser à, songer à`, b:`pensar · verbe en -ar`, gr:`verbe`},
      {w:`mudar de`, p:`muˈdaɾ dɨ`, fr:`changer de (travail, maison, avis)`, b:`mudar · verbe en -ar`, gr:`verbe`},
      {w:`a sério?`, p:`ɐ ˈsɛɾju`, fr:`sérieusement ?, c'est vrai ?`, b:`sério`, gr:`expression`},
      {w:`pressa`, p:`ˈpɾɛsɐ`, fr:`hâte ; não há pressa = rien ne presse`, b:`pressa`, gr:`nom féminin`}
    ],

    grammar: {
      key: `perf-composto`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">pretérito perfeito composto</i> : « ces derniers temps »`,
      excerpt: [
        `— <mark>Tenho andado</mark> muito cansada. Nas últimas semanas, <mark>tenho dormido</mark> mal.`,
        `Mas <mark>temos saído</mark> pouco e quase não <mark>temos visto</mark> os amigos.`,
        `— Já <mark>foste</mark> ao médico? — <mark>Fui</mark> na semana passada.`
      ],
      exp: `<p>Le <i lang="pt-PT">perfeito composto</i> se forme avec <b>ter</b> au présent + <b>participe passé</b> : <i lang="pt-PT">tenho dormido</i>, <i lang="pt-PT">temos saído</i>.</p>
<p>Malgré sa forme, il ne correspond <b>pas</b> au passé composé français. Il exprime une action qui <b>se répète ou se prolonge du passé jusqu'à aujourd'hui</b>, et qui n'est pas finie : <i lang="pt-PT">tenho dormido mal</i> = « je dors mal ces derniers temps ».</p>
<p>Pour une action ponctuelle et terminée, le portugais garde le <i lang="pt-PT">perfeito simples</i> : <i lang="pt-PT">fui ao médico na semana passada</i> = « je suis allée chez le médecin la semaine dernière ».</p>`,
      table: {
        head: [`Personne`, `ter`, `+ participe`, `Sens`],
        rows: [
          [`eu`, `<b>tenho</b>`, `dormido`, `je dors (mal) ces temps-ci`],
          [`tu`, `<b>tens</b>`, `tido`, `tu as (peu de repos) ces temps-ci`],
          [`ele / ela`, `<b>tem</b>`, `feito`, `il fait (le dîner) tous les jours`],
          [`nós`, `<b>temos</b>`, `saído`, `nous sortons (peu) dernièrement`],
          [`eles / elas`, `<b>têm</b>`, `trabalhado`, `ils travaillent beaucoup ces temps-ci`]
        ]
      },
      compare: `<p>Piège classique : « j'ai été malade » se dit <i lang="pt-PT">estive doente</i> (une fois, c'est fini). <i lang="pt-PT">Tenho estado doente</i> veut dire « je suis souvent malade ces derniers temps ».</p>
<p>Le français traduit souvent le <i lang="pt-PT">perfeito composto</i> par un <b>présent</b> accompagné d'un repère : « ces temps-ci », « dernièrement », « depuis quelques semaines ».</p>
<p>Participes irréguliers à connaître : <i lang="pt-PT">feito</i> (fazer), <i lang="pt-PT">visto</i> (ver), <i lang="pt-PT">dito</i> (dizer), <i lang="pt-PT">escrito</i> (escrever), <i lang="pt-PT">posto</i> (pôr), <i lang="pt-PT">vindo</i> (vir), <i lang="pt-PT">aberto</i> (abrir).</p>`,
      also: [
        `<b>Andar + adjectif</b> : <i lang="pt-PT">tenho andado cansada</i>. <i lang="pt-PT">Andar</i> marque un état qui dure en ce moment.`,
        `<b>Pronom</b> : <i lang="pt-PT">tem-te ajudado?</i> Le pronom se place après l'auxiliaire <i lang="pt-PT">ter</i>, jamais après le participe.`,
        `<b>Discours rapporté</b> : <i lang="pt-PT">disse-me que preciso de férias</i>. Le portugais garde souvent le présent là où le français passe à l'imparfait.`
      ]
    }
  };

  /* ─── T2 — Lisboa em 2050 ────────────────────── */
  var T2 = {
    id: `b1-2`, level: `B1`,
    title: `Lisboa em 2050`,
    titleFr: `Lisbonne en 2050`,
    theme: `Avenir · ville · climat`,
    sentences: [
      [
        {w:`Como será Lisboa`, p:`ˈkomu sɨˈɾa liʒˈboɐ`, t:`comment sera Lisbonne`},
        {w:`em 2050?`, p:`ɐ̃j ˈdojʒ ˈmiɫ i sĩˈkwẽtɐ`, t:`en 2050 ?`, pw:1}
      ],
      [
        {w:`Esta foi a pergunta`, p:`ˈɛʃtɐ ˈfoj ɐ pɨɾˈɡũtɐ`, t:`c'était la question`},
        {w:`que a professora Marta`, p:`kɨ ɐ pɾufɨˈsoɾɐ ˈmaɾtɐ`, t:`que la professeure Marta`},
        {w:`fez aos alunos.`, p:`ˈfez awz ɐˈlunuʃ`, t:`a posée aux élèves`}
      ],
      [
        {w:`A Inês escreveu:`, p:`ɐ iˈnez ɨʃkɾɨˈvew`, t:`Inês a écrit`},
        {w:`«Em 2050,`, p:`ɐ̃j ˈdojʒ ˈmiɫ i sĩˈkwẽtɐ`, t:`en 2050`, pw:1},
        {w:`haverá menos carros`, p:`ɐvɨˈɾa ˈmenuʃ ˈkaʁuʃ`, t:`il y aura moins de voitures`},
        {w:`e mais bicicletas.`, p:`i ˈmajʒ bisiˈklɛtɐʃ`, t:`et plus de vélos`}
      ],
      [
        {w:`Os autocarros`, p:`uz awtɔˈkaʁuʃ`, t:`les bus`},
        {w:`andarão sem condutor.`, p:`ɐ̃dɐˈɾɐ̃w sɐ̃j kõduˈtoɾ`, t:`rouleront sans chauffeur`}
      ],
      [
        {w:`Com o aquecimento global,`, p:`kõ u ɐkɛsiˈmẽtu ɡluˈbaɫ`, t:`avec le réchauffement climatique`},
        {w:`o nível do mar subirá`, p:`u ˈnivɛɫ du ˈmaɾ subiˈɾa`, t:`le niveau de la mer montera`},
        {w:`e a Baixa terá de ser protegida.`, p:`i ɐ ˈbajʃɐ tɨˈɾa dɨ ˈseɾ pɾutɨˈʒidɐ`, t:`et la Baixa devra être protégée`}
      ],
      [
        {w:`As pessoas trabalharão menos horas`, p:`ɐʃ pɨˈsoɐʃ tɾɐbɐʎɐˈɾɐ̃w ˈmenuz ˈɔɾɐʃ`, t:`les gens travailleront moins d'heures`},
        {w:`e farão mais desporto.`, p:`i fɐˈɾɐ̃w ˈmajʒ dɨʃˈpoɾtu`, t:`et feront plus de sport`}
      ],
      [
        {w:`E eu?`, p:`i ˈew`, t:`et moi ?`},
        {w:`Terei quarenta anos`, p:`tɨˈɾɐj kwɐˈɾẽtɐ ˈɐnuʃ`, t:`j'aurai quarante ans`},
        {w:`e serei engenheira.»`, p:`i sɨˈɾɐj ẽʒɨˈɲɐjɾɐ`, t:`et je serai ingénieure`}
      ],
      [
        {w:`A Marta gostou do texto,`, p:`ɐ ˈmaɾtɐ ɡuʃˈto du ˈtɐjʃtu`, t:`Marta a aimé le texte`},
        {w:`mas pensou:`, p:`mɐʃ pẽˈso`, t:`mais elle a pensé`},
        {w:`«Onde estará a Inês`, p:`ˈõdɨ ɨʃtɐˈɾa ɐ iˈneʃ`, t:`où sera Inês`},
        {w:`daqui a vinte e cinco anos?»`, p:`dɐˈki ɐ ˈvĩtɨ i ˈsĩku ˈɐnuʃ`, t:`dans vingt-cinq ans ?`, x:1}
      ],
      [
        {w:`No intervalo, um aluno pergunta:`, p:`nu ĩtɨɾˈvalu ũ ɐˈlunu pɨɾˈɡũtɐ`, t:`à la récréation, un élève demande`},
        {w:`— Que horas são, professora?`, p:`kɨ ˈɔɾɐʃ ˈsɐ̃w pɾufɨˈsoɾɐ`, t:`quelle heure est-il, madame ?`}
      ],
      [
        {w:`— Serão onze e meia…`, p:`sɨˈɾɐ̃w ˈõzɨ i ˈmɐjɐ`, t:`il doit être onze heures et demie… (futur de probabilité)`},
        {w:`o meu relógio parou!`, p:`u ˈmew ʁɨˈlɔʒju pɐˈɾo`, t:`ma montre s'est arrêtée !`}
      ]
    ],

    vocabulary: [
      {w:`carro`, p:`ˈkaʁu`, fr:`voiture`, b:`carro`, gr:`nom masculin`},
      {w:`haverá`, p:`ɐvɨˈɾa`, fr:`il y aura (futur de há)`, b:`haver · verbe impersonnel`, gr:`verbe`},
      {w:`condutor`, p:`kõduˈtoɾ`, fr:`conducteur, chauffeur`, b:`condutor, condutora`, gr:`nom masculin`},
      {w:`aquecimento global`, p:`ɐkɛsiˈmẽtu ɡluˈbaɫ`, fr:`réchauffement climatique`, b:`aquecimento`, gr:`nom masculin`},
      {w:`nível`, p:`ˈnivɛɫ`, fr:`niveau`, b:`nível (pl. níveis)`, gr:`nom masculin`},
      {w:`subir`, p:`suˈbiɾ`, fr:`monter, augmenter`, b:`subir · verbe en -ir (subo, sobes, sobe)`, gr:`verbe`, ff:`≠ « subir ». Subir = monter. « Subir une épreuve » se dit sofrer.`},
      {w:`proteger`, p:`pɾutɨˈʒeɾ`, fr:`protéger`, b:`proteger · verbe en -er (protejo)`, gr:`verbe`},
      {w:`desporto`, p:`dɨʃˈpoɾtu`, fr:`sport (Brésil : esporte)`, b:`desporto`, gr:`nom masculin`},
      {w:`engenheiro`, p:`ẽʒɨˈɲɐjɾu`, fr:`ingénieur`, b:`engenheiro, engenheira`, gr:`nom masculin`},
      {w:`texto`, p:`ˈtɐjʃtu`, fr:`texte`, b:`texto`, gr:`nom masculin`},
      {w:`daqui a`, p:`dɐˈki ɐ`, fr:`dans (+ durée à venir) : daqui a dois anos = dans deux ans`, b:`de + aqui`, gr:`locution`},
      {w:`intervalo`, p:`ĩtɨɾˈvalu`, fr:`récréation ; pause, entracte`, b:`intervalo`, gr:`nom masculin`},
      {w:`relógio`, p:`ʁɨˈlɔʒju`, fr:`montre ; horloge`, b:`relógio`, gr:`nom masculin`}
    ],

    grammar: {
      key: `futuro`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">futuro simples</i> : l'avenir écrit et la probabilité`,
      excerpt: [
        `«Em 2050, <mark>haverá</mark> menos carros. O nível do mar <mark>subirá</mark>. As pessoas <mark>farão</mark> mais desporto.»`,
        `«<mark>Terei</mark> quarenta anos e <mark>serei</mark> engenheira.»`,
        `— Que horas são? — <mark>Serão</mark> onze e meia… — Onde <mark>estará</mark> a Inês daqui a vinte e cinco anos?`
      ],
      exp: `<p>Le futur simple se forme sur l'<b>infinitif entier</b>, auquel on ajoute <b>-ei, -ás, -á, -emos, -ão</b> : <i lang="pt-PT">subir</i> → <i lang="pt-PT">subirá</i>. Trois verbes perdent leur <i lang="pt-PT">-ze-</i> : <i lang="pt-PT">dizer</i> → <i lang="pt-PT">direi</i>, <i lang="pt-PT">fazer</i> → <i lang="pt-PT">farei</i>, <i lang="pt-PT">trazer</i> → <i lang="pt-PT">trarei</i>.</p>
<p>À l'oral, les Portugais préfèrent <i lang="pt-PT">ir</i> + infinitif (<i lang="pt-PT">vai haver menos carros</i>). Le futur simple appartient surtout à l'<b>écrit</b> : une rédaction, un article, une prévision. C'est pour cela qu'Inês l'emploie.</p>
<p>Il a un second emploi très vivant : la <b>supposition</b>. <i lang="pt-PT">Serão onze e meia</i> = « il doit être onze heures et demie ». <i lang="pt-PT">Onde estará a Inês?</i> = « où peut bien être Inês ? ».</p>`,
      table: {
        head: [`Personne`, `ser`, `ter`, `fazer`],
        rows: [
          [`eu`, `ser<b>ei</b>`, `ter<b>ei</b>`, `far<b>ei</b>`],
          [`tu`, `ser<b>ás</b>`, `ter<b>ás</b>`, `far<b>ás</b>`],
          [`ele / ela / você`, `ser<b>á</b>`, `ter<b>á</b>`, `far<b>á</b>`],
          [`nós`, `ser<b>emos</b>`, `ter<b>emos</b>`, `far<b>emos</b>`],
          [`eles / elas / vocês`, `ser<b>ão</b>`, `ter<b>ão</b>`, `far<b>ão</b>`]
        ]
      },
      compare: `<p>La formation est presque la même qu'en français (« je serai, tu auras »). Le français emploie lui aussi le futur pour supposer : « il sera encore en retard ». En portugais, c'est encore plus courant, surtout avec <i lang="pt-PT">ser</i> et <i lang="pt-PT">estar</i>.</p>
<p>« Dans deux ans » se dit <i lang="pt-PT">daqui a dois anos</i>. Pour une durée passée, on utilise <i lang="pt-PT">há</i> : <i lang="pt-PT">há dois anos</i>.</p>`,
      also: [
        `<b>Passif</b> : <i lang="pt-PT">terá de ser protegida</i> = « devra être protégée ». Le participe s'accorde avec le sujet (<i lang="pt-PT">a Baixa</i>).`,
        `<b>Haverá</b> : futur de <i lang="pt-PT">há</i>, invariable comme lui : <i lang="pt-PT">haverá menos carros</i>.`,
        `<b>Desporto</b> : « sport » au Portugal ; le Brésil dit <i lang="pt-BR">esporte</i>.`
      ]
    }
  };

  /* ─── T3 — Na Junta de Freguesia ─────────────── */
  var T3 = {
    id: `b1-3`, level: `B1`,
    title: `Na Junta de Freguesia`,
    titleFr: `À la mairie de quartier`,
    theme: `Démarches · politesse`,
    sentences: [
      [
        {w:`O Rui precisa de um atestado de residência`, p:`u ˈʁuj pɾɨˈsizɐ dɨ ũ ɐtɨʃˈtadu dɨ ʁɨziˈdẽsjɐ`, t:`Rui a besoin d'un certificat de résidence`},
        {w:`para trocar a carta de condução.`, p:`ˈpɐɾɐ tɾuˈkaɾ ɐ ˈkaɾtɐ dɨ kõduˈsɐ̃w`, t:`pour échanger son permis de conduire`}
      ],
      [
        {w:`Vai à Junta de Freguesia`, p:`ˈvaj a ˈʒũtɐ dɨ fɾɨɡɨˈziɐ`, t:`il va à la mairie de quartier`},
        {w:`de São Vicente.`, p:`dɨ ˈsɐ̃w viˈsẽtɨ`, t:`de São Vicente`}
      ],
      [
        {w:`— Boa tarde.`, p:`ˈboɐ ˈtaɾdɨ`, t:`bonjour`},
        {w:`Queria pedir um atestado de residência.`, p:`kɨˈɾiɐ pɨˈdiɾ ũ ɐtɨʃˈtadu dɨ ʁɨziˈdẽsjɐ`, t:`je voudrais demander un certificat de résidence`}
      ],
      [
        {w:`— Com certeza.`, p:`kõ sɨɾˈtezɐ`, t:`bien sûr`, x:1},
        {w:`Poderia mostrar-me`, p:`pudɨˈɾiɐ muʃˈtɾaɾmɨ`, t:`pourriez-vous me montrer`},
        {w:`o seu documento de identificação`, p:`u ˈsew dukuˈmẽtu dɨ idẽtifikɐˈsɐ̃w`, t:`votre pièce d'identité`},
        {w:`e um comprovativo de morada?`, p:`i ũ kõpɾuvɐˈtivu dɨ muˈɾadɐ`, t:`et un justificatif de domicile ?`}
      ],
      [
        {w:`— Tenho aqui o passaporte.`, p:`ˈtɐɲu ɐˈki u pasɐˈpɔɾtɨ`, t:`j'ai mon passeport ici`},
        {w:`Serviria uma fatura da luz?`, p:`sɨɾviˈɾiɐ ˈumɐ fɐˈtuɾɐ dɐ ˈluʃ`, t:`une facture d'électricité conviendrait-elle ?`}
      ],
      [
        {w:`— Serviria, sim.`, p:`sɨɾviˈɾiɐ ˈsĩ`, t:`oui, elle conviendrait`},
        {w:`Também precisaria`, p:`tɐ̃ˈbɐ̃j pɾɨsizɐˈɾiɐ`, t:`il vous faudrait aussi`},
        {w:`de duas testemunhas`, p:`dɨ ˈduɐʃ tɨʃtɨˈmuɲɐʃ`, t:`deux témoins`},
        {w:`da freguesia.`, p:`dɐ fɾɨɡɨˈziɐ`, t:`du quartier`}
      ],
      [
        {w:`— Duas testemunhas?`, p:`ˈduɐʃ tɨʃtɨˈmuɲɐʃ`, t:`deux témoins ?`},
        {w:`Eu não sabia!`, p:`ˈew ˈnɐ̃w sɐˈbiɐ`, t:`je ne savais pas !`}
      ],
      [
        {w:`— Não se preocupe.`, p:`ˈnɐ̃w sɨ pɾiɔˈkupɨ`, t:`ne vous inquiétez pas`},
        {w:`Os seus vizinhos`, p:`uʃ ˈsewʒ viˈziɲuʃ`, t:`vos voisins`},
        {w:`poderiam vir consigo.`, p:`pudɨˈɾiɐ̃w ˈviɾ kõˈsiɡu`, t:`pourraient venir avec vous`}
      ],
      [
        {w:`— Que boa ideia!`, p:`kɨ ˈboɐ iˈdɐjɐ`, t:`quelle bonne idée !`},
        {w:`Gostaria de voltar amanhã de manhã.`, p:`ɡuʃtɐˈɾiɐ dɨ voɫˈtaɾ amɐˈɲɐ̃ dɨ mɐˈɲɐ̃`, t:`j'aimerais revenir demain matin`},
        {w:`A que horas abrem?`, p:`ɐ kɨ ˈɔɾɐz ˈabɾɐ̃j`, t:`à quelle heure ouvrez-vous ?`}
      ],
      [
        {w:`— Às nove.`, p:`aʒ ˈnɔvɨ`, t:`à neuf heures`},
        {w:`O atestado custa cinco euros.`, p:`u ɐtɨʃˈtadu ˈkuʃtɐ ˈsĩku ˈewɾuʃ`, t:`le certificat coûte cinq euros`}
      ],
      [
        {w:`No dia seguinte,`, p:`nu ˈdiɐ sɨˈɡĩtɨ`, t:`le lendemain`, x:1},
        {w:`o Rui voltou`, p:`u ˈʁuj voɫˈto`, t:`Rui est revenu`},
        {w:`com a Dona Lurdes e o senhor Abel.`, p:`kõ ɐ ˈdonɐ ˈluɾdɨz i u sɨˈɲoɾ ɐˈbɛɫ`, t:`avec Dona Lurdes et monsieur Abel`}
      ],
      [
        {w:`— Eu faria tudo`, p:`ˈew fɐˈɾiɐ ˈtudu`, t:`je ferais tout`},
        {w:`pelo nosso brasileiro!`, p:`pɨlu ˈnɔsu bɾɐziˈlɐjɾu`, t:`pour notre Brésilien !`},
        {w:`— disse a Dona Lurdes.`, p:`ˈdisɨ ɐ ˈdonɐ ˈluɾdɨʃ`, t:`a dit Dona Lurdes`}
      ]
    ],

    vocabulary: [
      {w:`atestado`, p:`ɐtɨʃˈtadu`, fr:`certificat, attestation ; atestado médico = certificat médical`, b:`atestado`, gr:`nom masculin`},
      {w:`residência`, p:`ʁɨziˈdẽsjɐ`, fr:`résidence, domicile`, b:`residência`, gr:`nom féminin`},
      {w:`trocar`, p:`tɾuˈkaɾ`, fr:`échanger ; changer (de vêtements, d'argent)`, b:`trocar · verbe en -ar (troquei)`, gr:`verbe`},
      {w:`Junta de Freguesia`, p:`ˈʒũtɐ dɨ fɾɨɡɨˈziɐ`, fr:`administration de la paroisse civile, équivalent d'une mairie d'arrondissement`, b:`junta`, gr:`nom féminin`},
      {w:`freguesia`, p:`fɾɨɡɨˈziɐ`, fr:`paroisse civile, plus petite division administrative`, b:`freguesia`, gr:`nom féminin`},
      {w:`com certeza`, p:`kõ sɨɾˈtezɐ`, fr:`bien sûr, certainement`, b:`certeza`, gr:`locution adverbiale`},
      {w:`documento de identificação`, p:`dukuˈmẽtu dɨ idẽtifikɐˈsɐ̃w`, fr:`pièce d'identité`, b:`documento`, gr:`nom masculin`},
      {w:`comprovativo`, p:`kõpɾuvɐˈtivu`, fr:`justificatif, reçu`, b:`comprovativo`, gr:`nom masculin`},
      {w:`morada`, p:`muˈɾadɐ`, fr:`adresse postale`, b:`morada`, gr:`nom féminin`},
      {w:`fatura`, p:`fɐˈtuɾɐ`, fr:`facture`, b:`fatura`, gr:`nom féminin`},
      {w:`servir`, p:`sɨɾˈviɾ`, fr:`servir ; convenir, faire l'affaire`, b:`servir · verbe en -ir (sirvo, serves)`, gr:`verbe`},
      {w:`testemunha`, p:`tɨʃtɨˈmuɲɐ`, fr:`témoin (toujours féminin, même pour un homme)`, b:`testemunha`, gr:`nom féminin`},
      {w:`consigo`, p:`kõˈsiɡu`, fr:`avec vous (vouvoiement) ; avec soi`, b:`com + si`, gr:`pronom`}
    ],

    grammar: {
      key: `condicional`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">condicional</i> : politesse, souhait, hypothèse`,
      excerpt: [
        `— <mark>Poderia</mark> mostrar-me o seu documento de identificação?`,
        `— <mark>Serviria</mark> uma fatura da luz? — Os seus vizinhos <mark>poderiam</mark> vir consigo.`,
        `— <mark>Gostaria</mark> de voltar amanhã. — Eu <mark>faria</mark> tudo pelo nosso brasileiro!`
      ],
      exp: `<p>Le conditionnel se forme comme le futur, sur l'<b>infinitif</b>, avec les terminaisons <b>-ia, -ias, -ia, -íamos, -iam</b> : <i lang="pt-PT">poder</i> → <i lang="pt-PT">poderia</i>. Les mêmes trois verbes raccourcissent : <i lang="pt-PT">faria</i>, <i lang="pt-PT">diria</i>, <i lang="pt-PT">traria</i>.</p>
<p>Il sert à <b>adoucir une demande</b> (<i lang="pt-PT">poderia mostrar-me…?</i>), à exprimer un <b>souhait</b> (<i lang="pt-PT">gostaria de voltar</i>) ou une <b>hypothèse</b> (<i lang="pt-PT">eu faria tudo</i>).</p>
<p><b>Spécificité portugaise</b> : à l'oral, l'imparfait remplace très souvent le conditionnel. On dit <i lang="pt-PT">queria</i> plutôt que <i lang="pt-PT">quereria</i>, <i lang="pt-PT">gostava</i> plutôt que <i lang="pt-PT">gostaria</i>, <i lang="pt-PT">podia</i> plutôt que <i lang="pt-PT">poderia</i>. Le conditionnel garde un ton plus soigné, celui d'un guichet ou d'une lettre.</p>`,
      table: {
        head: [`Personne`, `poder`, `gostar`, `fazer`],
        rows: [
          [`eu`, `poder<b>ia</b>`, `gostar<b>ia</b>`, `far<b>ia</b>`],
          [`tu`, `poder<b>ias</b>`, `gostar<b>ias</b>`, `far<b>ias</b>`],
          [`ele / ela / você`, `poder<b>ia</b>`, `gostar<b>ia</b>`, `far<b>ia</b>`],
          [`nós`, `poder<b>íamos</b>`, `gostar<b>íamos</b>`, `far<b>íamos</b>`],
          [`eles / elas / vocês`, `poder<b>iam</b>`, `gostar<b>iam</b>`, `far<b>iam</b>`]
        ]
      },
      compare: `<p>L'usage est très proche du français : « pourriez-vous… ? », « j'aimerais… ». Les terminaisons ressemblent à celles de l'imparfait français (« -ais, -ait »).</p>
<p>Avec un pronom, le portugais soutenu le glisse <b>au milieu</b> du verbe (<i lang="pt-PT">mostrar-me-ia</i>) : c'est la <i lang="pt-PT">mesóclise</i>, vue au niveau B2. Au quotidien, on la contourne : <i lang="pt-PT">poderia mostrar-me</i>.</p>`,
      also: [
        `<b>Queria</b> : l'imparfait de politesse, le plus courant au guichet : <i lang="pt-PT">queria pedir um atestado</i>.`,
        `<b>Consigo</b> : « avec vous » quand on vouvoie. Ne pas confondre avec <i lang="pt-PT">consigo</i>, « je réussis » (verbe <i lang="pt-PT">conseguir</i>).`,
        `<b>A Junta de Freguesia</b> délivre les attestations de résidence. Les deux témoins doivent être inscrits sur les listes électorales de la freguesia.`
      ]
    }
  };

  /* ─── T4 — Conselhos para o primeiro dia ─────── */
  var T4 = {
    id: `b1-4`, level: `B1`,
    title: `Conselhos para o primeiro dia`,
    titleFr: `Conseils pour le premier jour`,
    theme: `Travail · premier emploi`,
    sentences: [
      [
        {w:`É o primeiro dia da Sofia`, p:`ˈɛ u pɾiˈmɐjɾu ˈdiɐ dɐ suˈfiɐ`, t:`c'est le premier jour de Sofia`},
        {w:`na agência de viagens.`, p:`nɐ ɐˈʒẽsjɐ dɨ viˈaʒɐ̃jʃ`, t:`à l'agence de voyages`}
      ],
      [
        {w:`A colega mais antiga, a Graça,`, p:`ɐ kuˈlɛɡɐ ˈmajz ɐ̃ˈtiɡɐ ɐ ˈɡɾasɐ`, t:`la collègue la plus ancienne, Graça`},
        {w:`dá-lhe alguns conselhos.`, p:`ˈdaʎɨ aɫˈɡũʃ kõˈsɐʎuʃ`, t:`lui donne quelques conseils`, ff:1}
      ],
      [
        {w:`— Aqui, é importante`, p:`ɐˈki ˈɛ ĩpuɾˈtɐ̃tɨ`, t:`ici, il est important`},
        {w:`que chegues a horas`, p:`kɨ ˈʃɛɡɨz ɐ ˈɔɾɐʃ`, t:`que tu arrives à l'heure`},
        {w:`e que sejas simpática com os clientes.`, p:`i kɨ ˈsɐʒɐʃ sĩˈpatikɐ kõ uʃ kliˈẽtɨʃ`, t:`et que tu sois aimable avec les clients`}
      ],
      [
        {w:`— Claro.`, p:`ˈklaɾu`, t:`bien sûr`},
        {w:`E que mais?`, p:`i kɨ ˈmajʃ`, t:`et quoi d'autre ?`}
      ],
      [
        {w:`— É preciso que saibas ouvir.`, p:`ˈɛ pɾɨˈsizu kɨ ˈsajbɐz oˈviɾ`, t:`il faut que tu saches écouter`},
        {w:`Muitos clientes`, p:`ˈmũjtuʃ kliˈẽtɨʃ`, t:`beaucoup de clients`},
        {w:`não sabem o que querem.`, p:`ˈnɐ̃w ˈsabɐ̃j u kɨ ˈkɛɾɐ̃j`, t:`ne savent pas ce qu'ils veulent`}
      ],
      [
        {w:`É bom que tenhas paciência`, p:`ˈɛ ˈbõ kɨ ˈtɐɲɐʃ pɐsiˈẽsjɐ`, t:`c'est bien que tu aies de la patience`},
        {w:`e que lhes dês várias opções.`, p:`i kɨ ʎɨʒ ˈdeʒ ˈvaɾjɐz ɔpˈsõjʃ`, t:`et que tu leur donnes plusieurs options`}
      ],
      [
        {w:`— E quando o voo está cheio?`, p:`i ˈkwɐ̃du u ˈvou ɨʃˈta ˈʃɐju`, t:`et quand le vol est complet ?`}
      ],
      [
        {w:`— Nesse caso,`, p:`ˈnesɨ ˈkazu`, t:`dans ce cas`},
        {w:`é melhor que lhes proponhas`, p:`ˈɛ mɨˈʎɔɾ kɨ ʎɨʃ pɾuˈpoɲɐʃ`, t:`il vaut mieux que tu leur proposes`},
        {w:`outra data.`, p:`ˈotɾɐ ˈdatɐ`, t:`une autre date`}
      ],
      [
        {w:`E é fundamental`, p:`i ˈɛ fũdɐmẽˈtaɫ`, t:`et il est essentiel`},
        {w:`que verifiques sempre os passaportes.`, p:`kɨ vɨɾiˈfikɨʃ ˈsẽpɾɨ uʃ pasɐˈpɔɾtɨʃ`, t:`que tu vérifies toujours les passeports`}
      ],
      [
        {w:`— Há mais alguma regra?`, p:`ˈa ˈmajz aɫˈɡumɐ ˈʁɛɡɾɐ`, t:`il y a une autre règle ?`}
      ],
      [
        {w:`— Só uma:`, p:`ˈsɔ ˈumɐ`, t:`une seule`},
        {w:`é proibido que vás almoçar sem mim!`, p:`ˈɛ pɾujˈbidu kɨ ˈvaz aɫmuˈsaɾ sɐ̃j ˈmĩ`, t:`interdit d'aller déjeuner sans moi !`}
      ]
    ],

    vocabulary: [
      {w:`conselho`, p:`kõˈsɐʎu`, fr:`conseil (avis donné)`, b:`conselho`, gr:`nom masculin`, ff:`Ne pas confondre avec concelho [kõˈsɐʎu], la commune : même prononciation, autre sens.`},
      {w:`algum`, p:`aɫˈɡũ`, fr:`quelque ; alguns, algumas = quelques`, b:`algum, alguma`, gr:`adjectif indéfini`},
      {w:`importante`, p:`ĩpuɾˈtɐ̃tɨ`, fr:`important ; é importante que + conjonctif`, b:`importante`, gr:`adjectif invariable en genre`},
      {w:`cliente`, p:`kliˈẽtɨ`, fr:`client`, b:`cliente (o / a)`, gr:`nom`},
      {w:`é preciso que`, p:`ˈɛ pɾɨˈsizu kɨ`, fr:`il faut que (+ conjonctif)`, b:`preciso`, gr:`expression`},
      {w:`paciência`, p:`pɐsiˈẽsjɐ`, fr:`patience ; paciência! = tant pis !`, b:`paciência`, gr:`nom féminin`},
      {w:`opção`, p:`ɔpˈsɐ̃w`, fr:`option, choix`, b:`opção (pl. opções)`, gr:`nom féminin`},
      {w:`voo`, p:`ˈvou`, fr:`vol (avion)`, b:`voo ; voar = voler`, gr:`nom masculin`},
      {w:`caso`, p:`ˈkazu`, fr:`cas ; nesse caso = dans ce cas`, b:`caso`, gr:`nom masculin`},
      {w:`propor`, p:`pɾuˈpoɾ`, fr:`proposer`, b:`propor · verbe irrégulier, comme pôr (proponho)`, gr:`verbe`},
      {w:`data`, p:`ˈdatɐ`, fr:`date`, b:`data`, gr:`nom féminin`},
      {w:`fundamental`, p:`fũdɐmẽˈtaɫ`, fr:`essentiel, fondamental`, b:`fundamental (pl. fundamentais)`, gr:`adjectif invariable en genre`},
      {w:`verificar`, p:`vɨɾifiˈkaɾ`, fr:`vérifier`, b:`verificar · verbe en -ar (verifique)`, gr:`verbe`},
      {w:`regra`, p:`ˈʁɛɡɾɐ`, fr:`règle`, b:`regra`, gr:`nom féminin`},
      {w:`proibido`, p:`pɾujˈbidu`, fr:`interdit`, b:`proibido, proibida`, gr:`adjectif`}
    ],

    grammar: {
      key: `conj-presente`,
      cat: `Conjugaison`,
      concept: `Le <i lang="pt-PT">presente do conjuntivo</i> : formation et irréguliers`,
      excerpt: [
        `— É importante que <mark>chegues</mark> a horas e que <mark>sejas</mark> simpática com os clientes.`,
        `— É preciso que <mark>saibas</mark> ouvir. É bom que <mark>tenhas</mark> paciência e que lhes <mark>dês</mark> várias opções.`,
        `É melhor que lhes <mark>proponhas</mark> outra data. — É proibido que <mark>vás</mark> almoçar sem mim!`
      ],
      exp: `<p>Le <i lang="pt-PT">conjuntivo</i> est le subjonctif portugais. On l'emploie ici après des expressions impersonnelles + <i lang="pt-PT">que</i> : <i lang="pt-PT">é importante que</i>, <i lang="pt-PT">é preciso que</i>, <i lang="pt-PT">é bom que</i>, <i lang="pt-PT">é melhor que</i>.</p>
<p><b>Formation</b> : on part de la 1<sup>re</sup> personne du présent, on enlève le <i lang="pt-PT">-o</i>, et on met la <b>voyelle « opposée »</b> : <i lang="pt-PT">-e</i> pour les verbes en <i lang="pt-PT">-ar</i>, <i lang="pt-PT">-a</i> pour ceux en <i lang="pt-PT">-er</i> et <i lang="pt-PT">-ir</i>. <i lang="pt-PT">Tenho</i> → <i lang="pt-PT">tenha</i>, <i lang="pt-PT">proponho</i> → <i lang="pt-PT">proponha</i>, <i lang="pt-PT">chego</i> → <i lang="pt-PT">chegue</i>.</p>
<p>L'orthographe s'adapte pour garder le son : <i lang="pt-PT">chegar</i> → <i lang="pt-PT">chegue</i>, <i lang="pt-PT">verificar</i> → <i lang="pt-PT">verifique</i>, <i lang="pt-PT">começar</i> → <i lang="pt-PT">comece</i>.</p>
<p>Sept verbes ne suivent pas cette règle : <i lang="pt-PT">ser</i> (seja), <i lang="pt-PT">estar</i> (esteja), <i lang="pt-PT">ir</i> (vá), <i lang="pt-PT">saber</i> (saiba), <i lang="pt-PT">haver</i> (haja), <i lang="pt-PT">dar</i> (dê), <i lang="pt-PT">querer</i> (queira).</p>`,
      table: {
        head: [`Personne`, `chegar`, `ter`, `ser`, `ir`, `saber`],
        rows: [
          [`eu`, `cheg<b>ue</b>`, `tenh<b>a</b>`, `<b>seja</b>`, `<b>vá</b>`, `<b>saiba</b>`],
          [`tu`, `cheg<b>ues</b>`, `tenh<b>as</b>`, `<b>sejas</b>`, `<b>vás</b>`, `<b>saibas</b>`],
          [`ele / ela / você`, `cheg<b>ue</b>`, `tenh<b>a</b>`, `<b>seja</b>`, `<b>vá</b>`, `<b>saiba</b>`],
          [`nós`, `cheg<b>uemos</b>`, `tenh<b>amos</b>`, `<b>sejamos</b>`, `<b>vamos</b>`, `<b>saibamos</b>`],
          [`eles / elas / vocês`, `cheg<b>uem</b>`, `tenh<b>am</b>`, `<b>sejam</b>`, `<b>vão</b>`, `<b>saibam</b>`]
        ]
      },
      compare: `<p>Le français emploie aussi le subjonctif après « il faut que », « il est important que ». La logique est la même, et beaucoup de formes se ressemblent : « que tu sois » / <i lang="pt-PT">que sejas</i>, « que tu saches » / <i lang="pt-PT">que saibas</i>.</p>
<p>Différence : le portugais l'utilise <b>plus souvent</b> que le français, notamment après <i lang="pt-PT">talvez</i> (« peut-être ») et pour parler d'un futur incertain. Les deux textes suivants y reviennent.</p>`,
      also: [
        `<b>Conselho / concelho</b> : un conseil / une commune. Même prononciation, orthographe différente.`,
        `<b>Superlatif</b> : <i lang="pt-PT">a colega mais antiga</i> = « la collègue la plus ancienne ».`,
        `<b>Lhes</b> avant le verbe : <i lang="pt-PT">que lhes dês</i>. Après <i lang="pt-PT">que</i>, le pronom passe toujours devant le verbe.`
      ]
    }
  };

  /* ─── T5 — O casamento do Tiago ──────────────── */
  var T5 = {
    id: `b1-5`, level: `B1`,
    title: `O casamento do Tiago`,
    titleFr: `Le mariage de Tiago`,
    theme: `Fête · émotions`,
    sentences: [
      [
        {w:`O Tiago vai casar-se com a Ana`, p:`u tiˈaɡu ˈvaj kɐˈzaɾsɨ kõ ɐ ˈɐnɐ`, t:`Tiago va se marier avec Ana`},
        {w:`em junho.`, p:`ɐ̃j ˈʒuɲu`, t:`en juin`}
      ],
      [
        {w:`Está nervoso`, p:`ɨʃˈta nɨɾˈvozu`, t:`il est nerveux`},
        {w:`e liga ao Rui todos os dias.`, p:`i ˈliɡɐ aw ˈʁuj ˈtoduz uʒ ˈdiɐʃ`, t:`et appelle Rui tous les jours`}
      ],
      [
        {w:`— Espero que não chova`, p:`ɨʃˈpɛɾu kɨ ˈnɐ̃w ˈʃovɐ`, t:`j'espère qu'il ne pleuvra pas`},
        {w:`no dia do casamento!`, p:`nu ˈdiɐ du kɐzɐˈmẽtu`, t:`le jour du mariage !`}
      ],
      [
        {w:`Tenho medo que os convidados se percam`, p:`ˈtɐɲu ˈmedu kɨ uʃ kõviˈdaduʃ sɨ ˈpɛɾkɐ̃w`, t:`j'ai peur que les invités se perdent`},
        {w:`a caminho da quinta.`, p:`ɐ kɐˈmiɲu dɐ ˈkĩtɐ`, t:`en route vers le domaine`, ff:1}
      ],
      [
        {w:`— Calma, homem.`, p:`ˈkaɫmɐ ˈɔmɐ̃j`, t:`du calme, mon vieux`},
        {w:`Talvez esteja sol:`, p:`taɫˈvez ɨʃˈtɐʒɐ ˈsɔɫ`, t:`il fera peut-être beau`},
        {w:`em junho é normal.`, p:`ɐ̃j ˈʒuɲu ˈɛ nɔɾˈmaɫ`, t:`en juin, c'est normal`}
      ],
      [
        {w:`— Duvido que o fotógrafo chegue a horas.`, p:`duˈvidu kɨ u fuˈtɔɡɾɐfu ˈʃɛɡɨ ɐ ˈɔɾɐʃ`, t:`je doute que le photographe arrive à l'heure`},
        {w:`Ele atrasa-se sempre!`, p:`ˈelɨ ɐˈtɾazɐsɨ ˈsẽpɾɨ`, t:`il est toujours en retard !`}
      ],
      [
        {w:`— Acho que estás a exagerar.`, p:`ˈaʃu kɨ ɨʃˈtaz ɐ izɐʒɨˈɾaɾ`, t:`je trouve que tu exagères (indicatif)`}
      ],
      [
        {w:`Não acredito que alguma coisa corra mal.`, p:`ˈnɐ̃w ɐkɾɨˈditu kɨ aɫˈɡumɐ ˈkojzɐ ˈkoʁɐ ˈmaɫ`, t:`je ne crois pas que quoi que ce soit tourne mal`}
      ],
      [
        {w:`— Oxalá tenhas razão!`, p:`ɔʃɐˈla ˈtɐɲɐʒ ʁɐˈzɐ̃w`, t:`pourvu que tu aies raison !`},
        {w:`E a Ana quer que eu faça um discurso…`, p:`i ɐ ˈɐnɐ ˈkɛɾ kɨ ˈew ˈfasɐ ũ diʃˈkuɾsu`, t:`et Ana veut que je fasse un discours…`}
      ],
      [
        {w:`— Um discurso?`, p:`ũ diʃˈkuɾsu`, t:`un discours ?`},
        {w:`Ainda bem que és tu e não eu!`, p:`ɐˈĩdɐ ˈbɐ̃j kɨ ˈɛʃ ˈtu i ˈnɐ̃w ˈew`, t:`heureusement que c'est toi et pas moi ! (indicatif)`}
      ]
    ],

    vocabulary: [
      {w:`casar-se com`, p:`kɐˈzaɾsɨ kõ`, fr:`se marier avec, épouser`, b:`casar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`nervoso`, p:`nɨɾˈvozu`, fr:`nerveux, stressé`, b:`nervoso, nervosa [nɨɾˈvɔzɐ]`, gr:`adjectif`},
      {w:`esperar que`, p:`ɨʃpɨˈɾaɾ kɨ`, fr:`espérer que (+ conjonctif)`, b:`esperar · verbe en -ar`, gr:`construction`},
      {w:`casamento`, p:`kɐzɐˈmẽtu`, fr:`mariage`, b:`casamento`, gr:`nom masculin`},
      {w:`ter medo que`, p:`ˈteɾ ˈmedu kɨ`, fr:`avoir peur que (+ conjonctif)`, b:`medo`, gr:`construction`},
      {w:`convidado`, p:`kõviˈdadu`, fr:`invité`, b:`convidado, convidada`, gr:`nom masculin`},
      {w:`perder-se`, p:`pɨɾˈdeɾsɨ`, fr:`se perdre`, b:`perder-se · verbe pronominal irrégulier (perco-me)`, gr:`verbe`},
      {w:`quinta`, p:`ˈkĩtɐ`, fr:`domaine, propriété à la campagne (où l'on fête souvent les mariages)`, b:`quinta`, gr:`nom féminin`, ff:`Uma quinta est un domaine agricole, pas une « quinte ». Quinta-feira = jeudi.`},
      {w:`calma`, p:`ˈkaɫmɐ`, fr:`calme ; calma! = du calme !`, b:`calma`, gr:`nom féminin`},
      {w:`duvidar`, p:`duviˈdaɾ`, fr:`douter ; duvido que + conjonctif`, b:`duvidar · verbe en -ar`, gr:`verbe`},
      {w:`fotógrafo`, p:`fuˈtɔɡɾɐfu`, fr:`photographe`, b:`fotógrafo, fotógrafa`, gr:`nom masculin`},
      {w:`atrasar-se`, p:`ɐtɾɐˈzaɾsɨ`, fr:`être en retard, prendre du retard`, b:`atrasar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`achar que`, p:`ɐˈʃaɾ kɨ`, fr:`trouver que, penser que (+ indicatif)`, b:`achar · verbe en -ar`, gr:`construction`},
      {w:`exagerar`, p:`izɐʒɨˈɾaɾ`, fr:`exagérer`, b:`exagerar · verbe en -ar`, gr:`verbe`},
      {w:`acreditar`, p:`ɐkɾɨdiˈtaɾ`, fr:`croire ; não acredito que + conjonctif`, b:`acreditar · verbe en -ar`, gr:`verbe`},
      {w:`correr mal`, p:`kuˈʁeɾ ˈmaɫ`, fr:`mal se passer ; correr bem = bien se passer`, b:`correr`, gr:`expression`},
      {w:`oxalá`, p:`ɔʃɐˈla`, fr:`pourvu que, si seulement (+ conjonctif)`, b:`oxalá (de l'arabe in sha' Allah)`, gr:`interjection`},
      {w:`ter razão`, p:`ˈteɾ ʁɐˈzɐ̃w`, fr:`avoir raison`, b:`razão (pl. razões)`, gr:`expression`},
      {w:`discurso`, p:`diʃˈkuɾsu`, fr:`discours`, b:`discurso`, gr:`nom masculin`}
    ],

    grammar: {
      key: `conj-emocao`,
      cat: `Conjugaison`,
      concept: `Le conjonctif pour un souhait, un doute, un sentiment`,
      excerpt: [
        `— <mark>Espero que</mark> não <mark>chova</mark>! <mark>Tenho medo que</mark> os convidados se <mark>percam</mark>.`,
        `— <mark>Talvez esteja</mark> sol. — <mark>Duvido que</mark> o fotógrafo <mark>chegue</mark> a horas.`,
        `— <mark>Acho que estás</mark> a exagerar. <mark>Não acredito que</mark> alguma coisa <mark>corra</mark> mal. — <mark>Oxalá tenhas</mark> razão!`
      ],
      exp: `<p>Le conjonctif présente une action comme <b>souhaitée, crainte ou incertaine</b>, et non comme un fait. On le trouve après les verbes et expressions de :</p>
<p>· <b>souhait, volonté</b> : <i lang="pt-PT">esperar que</i>, <i lang="pt-PT">querer que</i>, <i lang="pt-PT">oxalá</i> ;<br>· <b>sentiment</b> : <i lang="pt-PT">ter medo que</i>, <i lang="pt-PT">ficar contente que</i>, <i lang="pt-PT">é pena que</i> ;<br>· <b>doute</b> : <i lang="pt-PT">duvidar que</i>, <i lang="pt-PT">não acreditar que</i>, <i lang="pt-PT">não achar que</i>, <i lang="pt-PT">talvez</i>.</p>
<p>À l'inverse, une <b>opinion affirmée</b> ou un <b>fait</b> prend l'indicatif : <i lang="pt-PT">acho que estás a exagerar</i>, <i lang="pt-PT">ainda bem que és tu</i>.</p>`,
      table: {
        head: [`Indicatif (fait, opinion)`, `Conjonctif (souhait, doute)`],
        rows: [
          [`Acho que <b>está</b> sol.`, `Não acho que <b>esteja</b> sol.`],
          [`Acredito que <b>corre</b> bem.`, `Não acredito que <b>corra</b> mal.`],
          [`Sei que ele <b>chega</b> a horas.`, `Duvido que ele <b>chegue</b> a horas.`],
          [`Ainda bem que <b>és</b> tu.`, `Espero que <b>sejas</b> tu.`],
          [`Talvez (+ verbe après) → toujours conjonctif :`, `Talvez <b>esteja</b> sol.`]
        ]
      },
      compare: `<p>Le français fonctionne de la même façon (« je pense qu'il <b>vient</b> » / « je ne pense pas qu'il <b>vienne</b> »), avec deux différences.</p>
<p><b>Esperar que</b> prend le conjonctif, alors que « espérer que » prend l'indicatif en français : <i lang="pt-PT">espero que não chova</i> = « j'espère qu'il ne pleuvra pas ».</p>
<p><b>Talvez</b> (« peut-être ») placé avant le verbe entraîne le conjonctif : <i lang="pt-PT">talvez esteja sol</i>. Placé après, il garde l'indicatif : <i lang="pt-PT">está sol, talvez</i>.</p>`,
      also: [
        `<b>Querer que</b> + conjonctif : <i lang="pt-PT">a Ana quer que eu faça um discurso</i> (fazer → faço → faça).`,
        `<b>Oxalá</b> vient de l'arabe <i>in sha' Allah</i>, héritage de la présence musulmane dans la péninsule. Il est toujours suivi du conjonctif.`,
        `<b>Uma quinta</b> : un domaine agricole, souvent loué pour les mariages au Portugal.`
      ]
    }
  };

  /* ─── T6 — Voluntários por um dia ────────────── */
  var T6 = {
    id: `b1-6`, level: `B1`,
    title: `Voluntários por um dia`,
    titleFr: `Bénévoles d'un jour`,
    theme: `Solidarité · société`,
    sentences: [
      [
        {w:`Este fim de semana,`, p:`ˈeʃtɨ ˈfĩ dɨ sɨˈmɐnɐ`, t:`ce week-end`},
        {w:`a Sofia e o Rui`, p:`ɐ suˈfiɐ i u ˈʁuj`, t:`Sofia et Rui`},
        {w:`são voluntários no Banco Alimentar.`, p:`ˈsɐ̃w vulũˈtaɾjuʒ nu ˈbɐ̃ku ɐlimẽˈtaɾ`, t:`sont bénévoles à la Banque alimentaire`}
      ],
      [
        {w:`Estão à porta de um supermercado`, p:`ɨʃˈtɐ̃w a ˈpɔɾtɐ dɨ ũ supɛɾmɨɾˈkadu`, t:`ils sont à l'entrée d'un supermarché`},
        {w:`para que as pessoas doem alimentos.`, p:`ˈpɐɾɐ kɨ ɐʃ pɨˈsoɐʒ ˈdoɐ̃j ɐliˈmẽtuʃ`, t:`pour que les gens donnent de la nourriture`}
      ],
      [
        {w:`— Bom dia!`, p:`ˈbõ ˈdiɐ`, t:`bonjour !`},
        {w:`Embora não seja obrigatório,`, p:`ẽˈbɔɾɐ ˈnɐ̃w ˈsɐʒɐ ɔbɾiɡɐˈtɔɾju`, t:`bien que ce ne soit pas obligatoire`},
        {w:`pode ajudar com um pacote de arroz`, p:`ˈpɔdɨ ɐʒuˈdaɾ kõ ũ pɐˈkɔtɨ dɨ ɐˈʁoʃ`, t:`vous pouvez aider avec un paquet de riz`},
        {w:`ou de leite.`, p:`o dɨ ˈlɐjtɨ`, t:`ou une brique de lait`}
      ],
      [
        {w:`Muitos clientes aceitam,`, p:`ˈmũjtuʃ kliˈẽtɨz ɐˈsɐjtɐ̃w`, t:`beaucoup de clients acceptent`},
        {w:`desde que seja simples.`, p:`ˈdeʒdɨ kɨ ˈsɐʒɐ ˈsĩplɨʃ`, t:`pourvu que ce soit simple`}
      ],
      [
        {w:`Uma senhora dá dois sacos cheios`, p:`ˈumɐ sɨˈɲɔɾɐ ˈda ˈdojʃ ˈsakuʃ ˈʃɐjuʃ`, t:`une dame donne deux sacs pleins`},
        {w:`sem que ninguém lhe peça nada.`, p:`sɐ̃j kɨ nĩˈɡɐ̃j ʎɨ ˈpɛsɐ ˈnadɐ`, t:`sans que personne ne lui demande rien`}
      ],
      [
        {w:`— Leve este papel,`, p:`ˈlɛvɨ ˈeʃtɨ pɐˈpɛɫ`, t:`prenez ce papier`},
        {w:`caso queira saber mais`, p:`ˈkazu ˈkɐjɾɐ sɐˈbeɾ ˈmajʃ`, t:`au cas où vous voudriez en savoir plus`},
        {w:`sobre o projeto.`, p:`ˈsobɾɨ u pɾuˈʒɛtu`, t:`sur le projet`}
      ],
      [
        {w:`À tarde,`, p:`a ˈtaɾdɨ`, t:`l'après-midi`},
        {w:`antes que o supermercado feche,`, p:`ˈɐ̃tɨʃ kɨ u supɛɾmɨɾˈkadu ˈfɐʃɨ`, t:`avant que le supermarché ferme`},
        {w:`contam os produtos.`, p:`ˈkõtɐ̃w uʃ pɾuˈdutuʃ`, t:`ils comptent les produits`}
      ],
      [
        {w:`Juntaram trezentos quilos de comida!`, p:`ʒũˈtaɾɐ̃w tɾɨˈzẽtuʃ ˈkiluʒ dɨ kuˈmidɐ`, t:`ils ont rassemblé trois cents kilos de nourriture !`}
      ],
      [
        {w:`— Vamos continuar`, p:`ˈvɐmuʃ kõtinuˈaɾ`, t:`nous allons continuer`},
        {w:`até que não haja fome no bairro,`, p:`ɐˈtɛ kɨ ˈnɐ̃w ˈaʒɐ ˈfɔmɨ nu ˈbajʁu`, t:`jusqu'à ce qu'il n'y ait plus de faim dans le quartier`},
        {w:`— diz a Sofia.`, p:`ˈdiz ɐ suˈfiɐ`, t:`dit Sofia`}
      ],
      [
        {w:`— Podes contar comigo,`, p:`ˈpɔdɨʃ kõˈtaɾ kuˈmiɡu`, t:`tu peux compter sur moi`},
        {w:`a não ser que chova!`, p:`ɐ ˈnɐ̃w ˈseɾ kɨ ˈʃovɐ`, t:`à moins qu'il pleuve !`}
      ]
    ],

    vocabulary: [
      {w:`voluntário`, p:`vulũˈtaɾju`, fr:`bénévole ; volontaire`, b:`voluntário, voluntária`, gr:`nom / adjectif`},
      {w:`Banco Alimentar`, p:`ˈbɐ̃ku ɐlimẽˈtaɾ`, fr:`Banque alimentaire (collectes dans les supermarchés)`, b:`banco`, gr:`nom propre`},
      {w:`supermercado`, p:`supɛɾmɨɾˈkadu`, fr:`supermarché`, b:`supermercado`, gr:`nom masculin`},
      {w:`para que`, p:`ˈpɐɾɐ kɨ`, fr:`pour que, afin que (+ conjonctif)`, b:`para que`, gr:`conjonction`},
      {w:`doar`, p:`duˈaɾ`, fr:`donner (faire un don)`, b:`doar · verbe en -ar (doo, doas)`, gr:`verbe`},
      {w:`alimento`, p:`ɐliˈmẽtu`, fr:`aliment ; os alimentos = la nourriture`, b:`alimento`, gr:`nom masculin`},
      {w:`embora`, p:`ẽˈbɔɾɐ`, fr:`bien que, quoique (+ conjonctif) ; ir-se embora = s'en aller`, b:`embora`, gr:`conjonction`},
      {w:`obrigatório`, p:`ɔbɾiɡɐˈtɔɾju`, fr:`obligatoire`, b:`obrigatório, obrigatória`, gr:`adjectif`},
      {w:`pacote`, p:`pɐˈkɔtɨ`, fr:`paquet ; brique (de lait)`, b:`pacote`, gr:`nom masculin`},
      {w:`leite`, p:`ˈlɐjtɨ`, fr:`lait`, b:`leite`, gr:`nom masculin`},
      {w:`aceitar`, p:`ɐsɐjˈtaɾ`, fr:`accepter`, b:`aceitar · verbe en -ar`, gr:`verbe`},
      {w:`desde que`, p:`ˈdeʒdɨ kɨ`, fr:`pourvu que, à condition que (+ conjonctif) ; depuis que (+ indicatif)`, b:`desde que`, gr:`conjonction`},
      {w:`simples`, p:`ˈsĩplɨʃ`, fr:`simple (invariable)`, b:`simples`, gr:`adjectif invariable`},
      {w:`saco`, p:`ˈsaku`, fr:`sac (de courses)`, b:`saco`, gr:`nom masculin`},
      {w:`sem que`, p:`sɐ̃j kɨ`, fr:`sans que (+ conjonctif)`, b:`sem que`, gr:`conjonction`},
      {w:`papel`, p:`pɐˈpɛɫ`, fr:`papier ; rôle`, b:`papel (pl. papéis)`, gr:`nom masculin`},
      {w:`caso (conjonction)`, p:`ˈkazu`, fr:`au cas où, si jamais (+ conjonctif)`, b:`caso`, gr:`conjonction`},
      {w:`projeto`, p:`pɾuˈʒɛtu`, fr:`projet`, b:`projeto`, gr:`nom masculin`},
      {w:`antes que`, p:`ˈɐ̃tɨʃ kɨ`, fr:`avant que (+ conjonctif)`, b:`antes que`, gr:`conjonction`},
      {w:`fechar`, p:`fɨˈʃaɾ`, fr:`fermer`, b:`fechar · verbe en -ar (fecho [ˈfɐʃu])`, gr:`verbe`},
      {w:`produto`, p:`pɾuˈdutu`, fr:`produit`, b:`produto`, gr:`nom masculin`},
      {w:`juntar`, p:`ʒũˈtaɾ`, fr:`rassembler, réunir ; ajouter (en cuisine)`, b:`juntar · verbe en -ar`, gr:`verbe`},
      {w:`trezentos`, p:`tɾɨˈzẽtuʃ`, fr:`trois cents`, b:`trezentos, trezentas`, gr:`nombre`},
      {w:`até que`, p:`ɐˈtɛ kɨ`, fr:`jusqu'à ce que (+ conjonctif)`, b:`até que`, gr:`conjonction`},
      {w:`fome`, p:`ˈfɔmɨ`, fr:`faim ; ter fome = avoir faim`, b:`fome`, gr:`nom féminin`},
      {w:`a não ser que`, p:`ɐ ˈnɐ̃w ˈseɾ kɨ`, fr:`à moins que (+ conjonctif)`, b:`ser`, gr:`conjonction`}
    ],

    grammar: {
      key: `conj-conjuncoes`,
      cat: `Syntaxe avancée`,
      concept: `Le conjonctif après <i lang="pt-PT">para que</i>, <i lang="pt-PT">embora</i>, <i lang="pt-PT">antes que</i>, <i lang="pt-PT">caso</i>…`,
      excerpt: [
        `Estão à porta de um supermercado <mark>para que</mark> as pessoas <mark>doem</mark> alimentos.`,
        `<mark>Embora</mark> não <mark>seja</mark> obrigatório, pode ajudar. — Leve este papel, <mark>caso queira</mark> saber mais.`,
        `<mark>Antes que</mark> o supermercado <mark>feche</mark>, contam os produtos. — <mark>Até que</mark> não <mark>haja</mark> fome no bairro.`
      ],
      exp: `<p>Certaines conjonctions introduisent toujours une action <b>non réalisée</b> : un but, une condition, une concession, une limite dans le temps. Elles sont suivies du conjonctif.</p>
<p>Les plus fréquentes sont regroupées dans le tableau. Elles correspondent presque toutes à des conjonctions qui demandent aussi le subjonctif en français.</p>
<p><b>Desde que</b> a deux sens : « pourvu que » avec le conjonctif (<i lang="pt-PT">desde que seja simples</i>), « depuis que » avec l'indicatif (<i lang="pt-PT">desde que vivo aqui</i>).</p>`,
      table: {
        head: [`Conjonction`, `Sens`, `Exemple`],
        rows: [
          [`<b>para que</b>`, `pour que`, `para que as pessoas doem`],
          [`<b>embora</b>`, `bien que`, `embora não seja obrigatório`],
          [`<b>desde que</b>`, `pourvu que`, `desde que seja simples`],
          [`<b>sem que</b>`, `sans que`, `sem que ninguém lhe peça`],
          [`<b>caso</b>`, `au cas où`, `caso queira saber mais`],
          [`<b>antes que</b>`, `avant que`, `antes que o supermercado feche`],
          [`<b>até que</b>`, `jusqu'à ce que`, `até que não haja fome`],
          [`<b>a não ser que</b>`, `à moins que`, `a não ser que chova`]
        ]
      },
      compare: `<p><b>Caso</b> est suivi du conjonctif présent, alors que « au cas où » prend le conditionnel en français : <i lang="pt-PT">caso queira</i> = « au cas où vous voudriez ».</p>
<p>Avec un sujet unique, on préfère souvent une préposition + infinitif : <i lang="pt-PT">antes de fechar</i> (avant de fermer), <i lang="pt-PT">para ajudar</i> (pour aider), <i lang="pt-PT">sem pedir</i> (sans demander). Le conjonctif s'impose quand <b>les sujets diffèrent</b>.</p>`,
      also: [
        `<b>Haja</b> : conjonctif de <i lang="pt-PT">haver</i>, invariable comme <i lang="pt-PT">há</i> : <i lang="pt-PT">até que não haja fome</i>.`,
        `<b>Vouvoiement</b> : <i lang="pt-PT">leve este papel</i>. Avec <i lang="pt-PT">você</i> ou <i lang="pt-PT">o senhor</i>, l'impératif emprunte la forme du conjonctif (texte suivant).`,
        `<b>O Banco Alimentar Contra a Fome</b> organise deux grandes collectes par an dans les supermarchés portugais, au printemps et en décembre.`
      ]
    }
  };

  /* ─── T7 — O arroz doce da avó ───────────────── */
  var T7 = {
    id: `b1-7`, level: `B1`,
    title: `O arroz doce da avó`,
    titleFr: `Le riz au lait de grand-mère`,
    theme: `Cuisine · recette`,
    sentences: [
      [
        {w:`A Marta telefona à avó:`, p:`ɐ ˈmaɾtɐ tɨlɨˈfɔnɐ a ɐˈvɔ`, t:`Marta téléphone à sa grand-mère`},
        {w:`quer fazer arroz doce para o Natal.`, p:`ˈkɛɾ fɐˈzeɾ ɐˈʁoʒ ˈdosɨ ˈpɐɾɐ u nɐˈtaɫ`, t:`elle veut faire du riz au lait pour Noël`}
      ],
      [
        {w:`— Ai, filha, é fácil.`, p:`ˈaj ˈfiʎɐ ˈɛ ˈfasiɫ`, t:`oh, ma fille, c'est facile`},
        {w:`Tira um papel e escreve.`, p:`ˈtiɾɐ ũ pɐˈpɛɫ i ɨʃˈkɾɛvɨ`, t:`prends une feuille et écris`}
      ],
      [
        {w:`Põe um litro de leite ao lume`, p:`ˈpõj ũ ˈlitɾu dɨ ˈlɐjtɨ aw ˈlumɨ`, t:`mets un litre de lait sur le feu`},
        {w:`com uma casca de limão`, p:`kõ ˈumɐ ˈkaʃkɐ dɨ liˈmɐ̃w`, t:`avec un zeste de citron`},
        {w:`e um pau de canela.`, p:`i ũ ˈpaw dɨ kɐˈnɛlɐ`, t:`et un bâton de cannelle`}
      ],
      [
        {w:`Quando ferver,`, p:`ˈkwɐ̃du fɨɾˈveɾ`, t:`quand il bouillira`},
        {w:`junta o arroz`, p:`ˈʒũtɐ u ɐˈʁoʃ`, t:`ajoute le riz`},
        {w:`e mexe devagar.`, p:`i ˈmɐʃɨ dɨvɐˈɡaɾ`, t:`et remue doucement`}
      ],
      [
        {w:`Não deixes o arroz agarrar`, p:`ˈnɐ̃w ˈdɐjʃɨz u ɐˈʁoz ɐɡɐˈʁaɾ`, t:`ne laisse pas le riz attacher`},
        {w:`ao fundo do tacho!`, p:`aw ˈfũdu du ˈtaʃu`, t:`au fond de la casserole !`}
      ],
      [
        {w:`— E o açúcar, avó?`, p:`i u ɐˈsukɐɾ ɐˈvɔ`, t:`et le sucre, grand-mère ?`}
      ],
      [
        {w:`— Só no fim.`, p:`ˈsɔ nu ˈfĩ`, t:`seulement à la fin`},
        {w:`Desliga o lume`, p:`dɨʒˈliɡɐ u ˈlumɨ`, t:`éteins le feu`},
        {w:`e junta as gemas, uma a uma.`, p:`i ˈʒũtɐ ɐʒ ˈʒemɐz ˈumɐ ɐ ˈumɐ`, t:`et ajoute les jaunes d'œuf, un par un`}
      ],
      [
        {w:`Não ponhas muito açúcar:`, p:`ˈnɐ̃w ˈpoɲɐʒ ˈmũjtu ɐˈsukɐɾ`, t:`ne mets pas trop de sucre`},
        {w:`o arroz doce não deve ser enjoativo.`, p:`u ɐˈʁoʒ ˈdosɨ ˈnɐ̃w ˈdɛvɨ ˈseɾ ẽʒuɐˈtivu`, t:`le riz au lait ne doit pas être écœurant`}
      ],
      [
        {w:`Depois, deita-o numa travessa`, p:`dɨˈpojʒ ˈdɐjtɐu ˈnumɐ tɾɐˈvɛsɐ`, t:`ensuite, verse-le dans un plat`, ff:1},
        {w:`e faz desenhos com canela.`, p:`i ˈfaʒ dɨˈzɐɲuʃ kõ kɐˈnɛlɐ`, t:`et fais des dessins à la cannelle`}
      ],
      [
        {w:`— E quantas pessoas dá?`, p:`i ˈkwɐ̃tɐʃ pɨˈsoɐʒ ˈda`, t:`et c'est pour combien de personnes ?`},
        {w:`— Dá para seis…`, p:`ˈda ˈpɐɾɐ ˈsɐjʃ`, t:`ça suffit pour six…`, x:1},
        {w:`ou para três gulosos!`, p:`o ˈpɐɾɐ ˈtɾeʒ ɡuˈlozuʃ`, t:`ou pour trois gourmands !`}
      ],
      [
        {w:`No fim, a avó diz:`, p:`nu ˈfĩ ɐ ɐˈvɔ ˈdiʃ`, t:`à la fin, grand-mère dit`},
        {w:`— E não te esqueças:`, p:`i ˈnɐ̃w tɨ ɨʃˈkɛsɐʃ`, t:`et n'oublie pas`},
        {w:`o segredo é fazer tudo com amor.`, p:`u sɨˈɡɾedu ˈɛ fɐˈzeɾ ˈtudu kõ ɐˈmoɾ`, t:`le secret, c'est de tout faire avec amour`}
      ]
    ],

    vocabulary: [
      {w:`arroz doce`, p:`ɐˈʁoʒ ˈdosɨ`, fr:`riz au lait à la cannelle, dessert de fête`, b:`arroz`, gr:`nom masculin`},
      {w:`fácil`, p:`ˈfasiɫ`, fr:`facile ; difícil = difficile`, b:`fácil (pl. fáceis)`, gr:`adjectif invariable en genre`},
      {w:`tirar`, p:`tiˈɾaɾ`, fr:`prendre, sortir, enlever ; tirar uma foto = prendre une photo`, b:`tirar · verbe en -ar`, gr:`verbe`},
      {w:`litro`, p:`ˈlitɾu`, fr:`litre`, b:`litro`, gr:`nom masculin`},
      {w:`lume`, p:`ˈlumɨ`, fr:`feu (de cuisson, de cheminée) ; ao lume = sur le feu`, b:`lume`, gr:`nom masculin`},
      {w:`casca`, p:`ˈkaʃkɐ`, fr:`écorce, peau, coquille ; casca de limão = zeste`, b:`casca`, gr:`nom féminin`},
      {w:`limão`, p:`liˈmɐ̃w`, fr:`citron`, b:`limão (pl. limões)`, gr:`nom masculin`},
      {w:`canela`, p:`kɐˈnɛlɐ`, fr:`cannelle ; pau de canela = bâton de cannelle`, b:`canela`, gr:`nom féminin`},
      {w:`ferver`, p:`fɨɾˈveɾ`, fr:`bouillir`, b:`ferver · verbe en -er`, gr:`verbe`},
      {w:`mexer`, p:`mɨˈʃeɾ`, fr:`remuer, mélanger ; toucher (mexer em)`, b:`mexer · verbe en -er (mexo [ˈmɐʃu])`, gr:`verbe`},
      {w:`agarrar`, p:`ɐɡɐˈʁaɾ`, fr:`attraper, saisir ; attacher (au fond de la casserole)`, b:`agarrar · verbe en -ar`, gr:`verbe`},
      {w:`fundo`, p:`ˈfũdu`, fr:`fond ; profond (adjectif)`, b:`fundo`, gr:`nom masculin`},
      {w:`tacho`, p:`ˈtaʃu`, fr:`casserole, marmite`, b:`tacho`, gr:`nom masculin`},
      {w:`açúcar`, p:`ɐˈsukɐɾ`, fr:`sucre`, b:`açúcar`, gr:`nom masculin`},
      {w:`gema`, p:`ˈʒemɐ`, fr:`jaune d'œuf ; clara = blanc d'œuf`, b:`gema`, gr:`nom féminin`},
      {w:`enjoativo`, p:`ẽʒuɐˈtivu`, fr:`écœurant (trop sucré)`, b:`enjoativo, enjoativa`, gr:`adjectif`},
      {w:`deitar`, p:`dɐjˈtaɾ`, fr:`verser, mettre ; jeter (deitar fora) ; deitar-se = se coucher`, b:`deitar · verbe en -ar`, gr:`verbe`, ff:`Sans pronom, deitar veut dire « verser » ou « mettre ». Deitar fora = jeter. Deitar-se = se coucher.`},
      {w:`travessa`, p:`tɾɐˈvɛsɐ`, fr:`plat de service ; ruelle`, b:`travessa`, gr:`nom féminin`},
      {w:`desenho`, p:`dɨˈzɐɲu`, fr:`dessin`, b:`desenho`, gr:`nom masculin`},
      {w:`dar para`, p:`ˈdaɾ ˈpɐɾɐ`, fr:`suffire pour, être assez pour`, b:`dar`, gr:`expression`},
      {w:`guloso`, p:`ɡuˈlozu`, fr:`gourmand (de sucreries)`, b:`guloso, gulosa [ɡuˈlɔzɐ]`, gr:`adjectif / nom`},
      {w:`segredo`, p:`sɨˈɡɾedu`, fr:`secret`, b:`segredo`, gr:`nom masculin`},
      {w:`amor`, p:`ɐˈmoɾ`, fr:`amour ; meu amor = mon amour`, b:`amor`, gr:`nom masculin`}
    ],

    grammar: {
      key: `imperativo`,
      cat: `Conjugaison`,
      concept: `L'impératif affirmatif et négatif`,
      excerpt: [
        `<mark>Tira</mark> um papel e <mark>escreve</mark>. <mark>Põe</mark> um litro de leite ao lume.`,
        `<mark>Não deixes</mark> o arroz agarrar! <mark>Não ponhas</mark> muito açúcar.`,
        `<mark>Deita-o</mark> numa travessa. — E <mark>não te esqueças</mark>: o segredo é fazer tudo com amor.`
      ],
      exp: `<p><b>Avec tu, à l'affirmatif</b> : on prend la 3<sup>e</sup> personne du présent : <i lang="pt-PT">ele tira</i> → <i lang="pt-PT">tira!</i>, <i lang="pt-PT">ele escreve</i> → <i lang="pt-PT">escreve!</i>, <i lang="pt-PT">ele põe</i> → <i lang="pt-PT">põe!</i>. Rares exceptions : <i lang="pt-PT">sê</i> (ser), <i lang="pt-PT">diz</i> (dizer), <i lang="pt-PT">faz</i> (fazer).</p>
<p><b>Avec tu, au négatif</b> : on passe au <b>conjonctif</b> : <i lang="pt-PT">não deixes</i>, <i lang="pt-PT">não ponhas</i>, <i lang="pt-PT">não te esqueças</i>.</p>
<p><b>Avec você, o senhor, a senhora</b> : toujours le conjonctif, affirmatif comme négatif : <i lang="pt-PT">leve</i>, <i lang="pt-PT">não leve</i> ; <i lang="pt-PT">ponha</i>, <i lang="pt-PT">não ponha</i>.</p>
<p><b>Pronoms</b> : après le verbe à l'affirmatif (<i lang="pt-PT">deita-o</i>), avant le verbe au négatif (<i lang="pt-PT">não te esqueças</i>).</p>`,
      table: {
        head: [`Verbe`, `tu (affirmatif)`, `tu (négatif)`, `você (affirmatif)`, `você (négatif)`],
        rows: [
          [`deixar`, `<b>deixa</b>`, `não <b>deixes</b>`, `<b>deixe</b>`, `não <b>deixe</b>`],
          [`mexer`, `<b>mexe</b>`, `não <b>mexas</b>`, `<b>mexa</b>`, `não <b>mexa</b>`],
          [`pôr`, `<b>põe</b>`, `não <b>ponhas</b>`, `<b>ponha</b>`, `não <b>ponha</b>`],
          [`fazer`, `<b>faz</b>`, `não <b>faças</b>`, `<b>faça</b>`, `não <b>faça</b>`],
          [`ir`, `<b>vai</b>`, `não <b>vás</b>`, `<b>vá</b>`, `não <b>vá</b>`],
          [`ser`, `<b>sê</b>`, `não <b>sejas</b>`, `<b>seja</b>`, `não <b>seja</b>`]
        ]
      },
      compare: `<p>En français, l'impératif garde la même forme au négatif (« prends / ne prends pas »). En portugais, la forme <b>change</b> avec <i lang="pt-PT">tu</i> : <i lang="pt-PT">tira!</i> mais <i lang="pt-PT">não tires!</i>. C'est l'erreur la plus fréquente des francophones.</p>
<p>Les recettes écrites utilisent souvent le vouvoiement (<i lang="pt-PT">junte o arroz, mexa devagar</i>) ou l'infinitif (<i lang="pt-PT">juntar o arroz</i>). La grand-mère, elle, tutoie sa petite-fille.</p>`,
      also: [
        `<b>Quando ferver</b> : « quand il bouillira ». Après <i lang="pt-PT">quando</i> tourné vers l'avenir, le portugais emploie le futur du conjonctif, étudié au niveau B2.`,
        `<b>Deitar</b> sans pronom = « verser, mettre » ; <i lang="pt-PT">deitar fora</i> = « jeter » ; <i lang="pt-PT">deitar-se</i> = « se coucher ».`,
        `<b>Arroz doce</b> : dessert incontournable des fêtes, décoré de motifs à la cannelle (croisillons, initiales, cœurs).`
      ]
    }
  };

  /* ─── T8 — O cão desaparecido ────────────────── */
  var T8 = {
    id: `b1-8`, level: `B1`,
    title: `O cão desaparecido`,
    titleFr: `Le chien disparu`,
    theme: `Quartier · entraide`,
    sentences: [
      [
        {w:`O cão da Dona Lurdes`, p:`u ˈkɐ̃w dɐ ˈdonɐ ˈluɾdɨʃ`, t:`le chien de Dona Lurdes`},
        {w:`desapareceu ontem à tarde.`, p:`dɨzɐpɐɾɨˈsew ˈõtɐ̃j a ˈtaɾdɨ`, t:`a disparu hier après-midi`}
      ],
      [
        {w:`— Alguém o viu?`, p:`aɫˈɡɐ̃j u ˈviw`, t:`quelqu'un l'a vu ?`},
        {w:`— pergunta ela a toda a gente.`, p:`pɨɾˈɡũtɐ ˈɛlɐ ɐ ˈtodɐ ɐ ˈʒẽtɨ`, t:`demande-t-elle à tout le monde`, x:1}
      ],
      [
        {w:`— Eu não o vi,`, p:`ˈew ˈnɐ̃w u ˈvi`, t:`moi, je ne l'ai pas vu`},
        {w:`mas ajudo-a a procurá-lo,`, p:`mɐz ɐˈʒuduɐ ɐ pɾukuˈɾalu`, t:`mais je vous aide à le chercher`},
        {w:`— diz o Rui.`, p:`ˈdiz u ˈʁuj`, t:`dit Rui`}
      ],
      [
        {w:`Também a Marta se oferece para ajudar.`, p:`tɐ̃ˈbɐ̃j ɐ ˈmaɾtɐ sɨ ɔfɨˈɾɛsɨ ˈpɐɾɐ ɐʒuˈdaɾ`, t:`Marta aussi se propose pour aider`}
      ],
      [
        {w:`Fazem cartazes`, p:`ˈfazɐ̃j kɐɾˈtazɨʃ`, t:`ils font des affiches`},
        {w:`e colam-nos nas paredes do bairro.`, p:`i ˈkɔlɐ̃wnuʃ nɐʃ pɐˈɾedɨʒ du ˈbajʁu`, t:`et les collent sur les murs du quartier`}
      ],
      [
        {w:`— Já lhe disse`, p:`ˈʒa ʎɨ ˈdisɨ`, t:`je vous l'ai déjà dit`},
        {w:`que ele foge sempre que vê um gato!`, p:`kɨ ˈelɨ ˈfɔʒɨ ˈsẽpɾɨ kɨ ˈve ũ ˈɡatu`, t:`il s'enfuit chaque fois qu'il voit un chat !`}
      ],
      [
        {w:`Ninguém o encontra no jardim`, p:`nĩˈɡɐ̃j u ẽˈkõtɾɐ nu ʒɐɾˈdĩ`, t:`personne ne le trouve dans le jardin`},
        {w:`nem no mercado.`, p:`ˈnɐ̃j nu mɨɾˈkadu`, t:`ni au marché`}
      ],
      [
        {w:`À noite,`, p:`a ˈnojtɨ`, t:`le soir`},
        {w:`o telefone da Dona Lurdes toca.`, p:`u tɨlɨˈfɔnɨ dɐ ˈdonɐ ˈluɾdɨʃ ˈtɔkɐ`, t:`le téléphone de Dona Lurdes sonne`}
      ],
      [
        {w:`— Boa noite.`, p:`ˈboɐ ˈnojtɨ`, t:`bonsoir`},
        {w:`Acho que o seu cão está aqui,`, p:`ˈaʃu kɨ u ˈsew ˈkɐ̃w ɨʃˈta ɐˈki`, t:`je crois que votre chien est ici`},
        {w:`na pastelaria.`, p:`nɐ pɐʃtɨlɐˈɾiɐ`, t:`à la pâtisserie`}
      ],
      [
        {w:`A coleira diz que se chama Pirata,`, p:`ɐ kuˈlɐjɾɐ ˈdiʃ kɨ sɨ ˈʃɐmɐ piˈɾatɐ`, t:`le collier dit qu'il s'appelle Pirate`},
        {w:`e ele não sai de perto dos bolos!`, p:`i ˈelɨ ˈnɐ̃w ˈsaj dɨ ˈpɛɾtu duʒ ˈboluʃ`, t:`et il ne s'éloigne pas des gâteaux !`}
      ],
      [
        {w:`A Dona Lurdes ri-se:`, p:`ɐ ˈdonɐ ˈluɾdɨʒ ˈʁisɨ`, t:`Dona Lurdes rit`},
        {w:`— Esse cão sabe`, p:`ˈesɨ ˈkɐ̃w ˈsabɨ`, t:`ce chien sait`},
        {w:`onde se come bem!`, p:`ˈõdɨ sɨ ˈkɔmɨ ˈbɐ̃j`, t:`où l'on mange bien !`}
      ]
    ],

    vocabulary: [
      {w:`cão`, p:`ˈkɐ̃w`, fr:`chien (pl. cães) ; cadela = chienne`, b:`cão (pl. cães)`, gr:`nom masculin`},
      {w:`desaparecer`, p:`dɨzɐpɐɾɨˈseɾ`, fr:`disparaître`, b:`desaparecer · verbe en -er (desapareço)`, gr:`verbe`},
      {w:`toda a gente`, p:`ˈtodɐ ɐ ˈʒẽtɨ`, fr:`tout le monde (verbe au singulier)`, b:`gente`, gr:`expression`},
      {w:`ajudar a`, p:`ɐʒuˈdaɾ ɐ`, fr:`aider à (+ infinitif)`, b:`ajudar`, gr:`construction`},
      {w:`oferecer-se para`, p:`ɔfɨɾɨˈseɾsɨ ˈpɐɾɐ`, fr:`se proposer pour`, b:`oferecer-se`, gr:`construction`},
      {w:`cartaz`, p:`kɐɾˈtaʃ`, fr:`affiche`, b:`cartaz (pl. cartazes)`, gr:`nom masculin`},
      {w:`colar`, p:`kuˈlaɾ`, fr:`coller ; um colar = un collier (bijou)`, b:`colar · verbe en -ar`, gr:`verbe`},
      {w:`parede`, p:`pɐˈɾedɨ`, fr:`mur (intérieur ou extérieur)`, b:`parede`, gr:`nom féminin`},
      {w:`fugir`, p:`fuˈʒiɾ`, fr:`fuir, s'enfuir, se sauver`, b:`fugir · verbe irrégulier (fujo, foges, foge)`, gr:`verbe`},
      {w:`sempre que`, p:`ˈsẽpɾɨ kɨ`, fr:`chaque fois que`, b:`sempre que`, gr:`conjonction`},
      {w:`coleira`, p:`kuˈlɐjɾɐ`, fr:`collier (d'animal)`, b:`coleira`, gr:`nom féminin`},
      {w:`de perto`, p:`dɨ ˈpɛɾtu`, fr:`de près ; não sair de perto de = ne pas s'éloigner de`, b:`perto`, gr:`locution adverbiale`}
    ],

    grammar: {
      key: `proclise`,
      cat: `Pronoms clitiques`,
      concept: `Avant ou après le verbe ? La <i lang="pt-PT">próclise</i>`,
      excerpt: [
        `— <mark>Alguém o viu</mark>? — Eu <mark>não o vi</mark>, mas <mark>ajudo-a</mark> a <mark>procurá-lo</mark>.`,
        `<mark>Também</mark> a Marta <mark>se oferece</mark>. — <mark>Já lhe disse</mark>… <mark>Ninguém o encontra</mark>.`,
        `Fazem cartazes e <mark>colam-nos</mark>. A coleira diz <mark>que se chama</mark> Pirata. Sabe <mark>onde se come</mark> bem!`
      ],
      exp: `<p>Au Portugal, le pronom se place par défaut <b>après le verbe</b> (<i lang="pt-PT">ênclise</i>) : <i lang="pt-PT">ajudo-a</i>, <i lang="pt-PT">colam-nos</i>, <i lang="pt-PT">ri-se</i>.</p>
<p>Mais certains mots placés <b>avant le verbe</b> « attirent » le pronom devant lui : c'est la <i lang="pt-PT">próclise</i>. Il faut les connaître, car l'erreur s'entend immédiatement.</p>
<p>Le tableau les regroupe. Une astuce : ce sont surtout des mots <b>négatifs</b>, des <b>adverbes courts</b>, des mots <b>interrogatifs ou relatifs</b>, et la conjonction <i lang="pt-PT">que</i>.</p>`,
      table: {
        head: [`Mot attracteur`, `Exemple (próclise)`, `Sans ce mot (ênclise)`],
        rows: [
          [`négation : <b>não, nunca, nem</b>`, `Não <b>o</b> vi.`, `Vi-<b>o</b>.`],
          [`indéfinis : <b>alguém, ninguém, todos, tudo</b>`, `Alguém <b>o</b> viu? Ninguém <b>o</b> encontra.`, `Encontraram-<b>no</b>.`],
          [`adverbes : <b>já, também, só, ainda, sempre</b>`, `Já <b>lhe</b> disse. Também a Marta <b>se</b> oferece.`, `Disse-<b>lhe</b>.`],
          [`<b>que</b> et les relatifs`, `Diz que <b>se</b> chama Pirata.`, `Chama-<b>se</b> Pirata.`],
          [`interrogatifs : <b>onde, quem, como, porque</b>`, `Sabe onde <b>se</b> come bem.`, `Come-<b>se</b> bem aqui.`]
        ]
      },
      compare: `<p>Le français place toujours le pronom avant le verbe conjugué. Le portugais du Portugal ne le fait qu'après un mot attracteur. Le Brésil, lui, le met presque toujours devant, comme en français : <i lang="pt-BR">ele me disse</i> au Brésil, <i lang="pt-PT">ele disse-me</i> au Portugal.</p>
<p>Le sujet seul n'attire pas le pronom : <i lang="pt-PT">a Marta oferece-se</i>, mais <i lang="pt-PT">também a Marta se oferece</i>.</p>`,
      also: [
        `<b>Colam-nos</b> : après un verbe finissant par un son nasal (<i lang="pt-PT">-m</i>), <i lang="pt-PT">os</i> devient <i lang="pt-PT">nos</i>.`,
        `<b>Ajudo-a</b> : Rui vouvoie Dona Lurdes ; <i lang="pt-PT">a</i> = « vous » (à une femme).`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">onde se come bem</i> = « où l'on mange bien ». Le niveau B2 reviendra sur cette tournure.`
      ]
    }
  };

  /* ─── T9 — Incêndio na serra ─────────────────── */
  var T9 = {
    id: `b1-9`, level: `B1`,
    title: `Incêndio na serra`,
    titleFr: `Incendie dans la montagne`,
    theme: `Actualité · environnement`,
    sentences: [
      [
        {w:`Ontem, um incêndio florestal`, p:`ˈõtɐ̃j ũ ĩˈsẽdju fluɾɨʃˈtaɫ`, t:`hier, un incendie de forêt`},
        {w:`começou numa serra`, p:`kumɨˈso ˈnumɐ ˈsɛʁɐ`, t:`s'est déclaré dans une montagne`},
        {w:`perto de Castelo Branco.`, p:`ˈpɛɾtu dɨ kɐʃˈtɛlu ˈbɾɐ̃ku`, t:`près de Castelo Branco`}
      ],
      [
        {w:`Por causa do vento forte,`, p:`puɾ ˈkawzɐ du ˈvẽtu ˈfɔɾtɨ`, t:`à cause du vent fort`},
        {w:`duas aldeias foram evacuadas.`, p:`ˈduɐz aɫˈdɐjɐʃ ˈfoɾɐ̃w ivɐkuˈadɐʃ`, t:`deux villages ont été évacués`}
      ],
      [
        {w:`Os moradores foram levados`, p:`uʒ muɾɐˈdoɾɨʃ ˈfoɾɐ̃w lɨˈvaduʃ`, t:`les habitants ont été emmenés`},
        {w:`para o pavilhão da escola.`, p:`ˈpɐɾɐ u pɐviˈʎɐ̃w dɐ ɨʃˈkɔlɐ`, t:`au gymnase de l'école`}
      ],
      [
        {w:`Centenas de bombeiros`, p:`sẽˈtenɐʒ dɨ bõˈbɐjɾuʃ`, t:`des centaines de pompiers`},
        {w:`foram enviados para a zona.`, p:`ˈfoɾɐ̃w ẽviˈaduʃ ˈpɐɾɐ ɐ ˈzonɐ`, t:`ont été envoyés sur place`}
      ],
      [
        {w:`Ao fim de dez horas,`, p:`aw ˈfĩ dɨ ˈdɛz ˈɔɾɐʃ`, t:`au bout de dix heures`},
        {w:`o fogo foi finalmente extinto.`, p:`u ˈfoɡu ˈfoj finaɫˈmẽtɨ ɐjʃˈtĩtu`, t:`le feu a finalement été éteint`}
      ],
      [
        {w:`Felizmente, ninguém ficou ferido,`, p:`fɨliʒˈmẽtɨ nĩˈɡɐ̃j fiˈko fɨˈɾidu`, t:`heureusement, personne n'a été blessé`},
        {w:`e os animais foram salvos.`, p:`i uz ɐniˈmajʃ ˈfoɾɐ̃w ˈsaɫvuʃ`, t:`et les animaux ont été sauvés`}
      ],
      [
        {w:`Hoje de manhã,`, p:`ˈoʒɨ dɨ mɐˈɲɐ̃`, t:`ce matin`},
        {w:`as estradas já estão abertas,`, p:`ɐz ɨʃˈtɾadɐʒ ˈʒa ɨʃˈtɐ̃w ɐˈbɛɾtɐʃ`, t:`les routes sont déjà rouvertes`},
        {w:`mas a floresta está queimada.`, p:`mɐz ɐ fluˈɾɛʃtɐ ɨʃˈta kɐjˈmadɐ`, t:`mais la forêt est brûlée`}
      ],
      [
        {w:`Segundo as autoridades,`, p:`sɨˈɡũdu ɐz awtuɾiˈdadɨʃ`, t:`selon les autorités`},
        {w:`o fogo terá começado`, p:`u ˈfoɡu tɨˈɾa kumɨˈsadu`, t:`le feu aurait commencé`},
        {w:`com uma queimada mal apagada.`, p:`kõ ˈumɐ kɐjˈmadɐ ˈmaɫ ɐpɐˈɡadɐ`, t:`à cause d'un brûlage mal éteint`}
      ],
      [
        {w:`Este verão, os bombeiros`, p:`ˈeʃtɨ vɨˈɾɐ̃w uʒ bõˈbɐjɾuʃ`, t:`cet été, les pompiers`},
        {w:`têm extinguido dezenas de fogos.`, p:`ˈtɐ̃jɐ̃j ɐjʃtĩˈɡidu dɨˈzenɐʒ dɨ ˈfɔɡuʃ`, t:`ont éteint des dizaines d'incendies`}
      ],
      [
        {w:`O apoio do Governo já foi aceite`, p:`u ɐˈpoju du ɡuˈveɾnu ˈʒa ˈfoj ɐˈsɐjtɨ`, t:`l'aide du gouvernement a déjà été acceptée`},
        {w:`pela câmara municipal.`, p:`pɨlɐ ˈkɐmɐɾɐ munisiˈpaɫ`, t:`par la mairie`}
      ]
    ],

    vocabulary: [
      {w:`incêndio`, p:`ĩˈsẽdju`, fr:`incendie ; incêndio florestal = feu de forêt`, b:`incêndio`, gr:`nom masculin`},
      {w:`florestal`, p:`fluɾɨʃˈtaɫ`, fr:`forestier, de forêt`, b:`florestal (pl. florestais)`, gr:`adjectif`},
      {w:`serra`, p:`ˈsɛʁɐ`, fr:`montagne, chaîne de montagnes ; aussi : scie`, b:`serra`, gr:`nom féminin`},
      {w:`por causa de`, p:`puɾ ˈkawzɐ dɨ`, fr:`à cause de`, b:`causa`, gr:`locution prépositive`},
      {w:`forte`, p:`ˈfɔɾtɨ`, fr:`fort`, b:`forte (pl. fortes)`, gr:`adjectif invariable en genre`},
      {w:`evacuar`, p:`ivɐkuˈaɾ`, fr:`évacuer`, b:`evacuar · verbe en -ar`, gr:`verbe`},
      {w:`morador`, p:`muɾɐˈdoɾ`, fr:`habitant, résident`, b:`morador, moradora`, gr:`nom masculin`},
      {w:`pavilhão`, p:`pɐviˈʎɐ̃w`, fr:`gymnase, salle des sports ; pavillon d'exposition`, b:`pavilhão (pl. pavilhões)`, gr:`nom masculin`, ff:`Un pavilhão n'est pas une maison individuelle (moradia) : c'est un grand bâtiment, souvent un gymnase.`},
      {w:`centena`, p:`sẽˈtenɐ`, fr:`centaine`, b:`centena`, gr:`nom féminin`},
      {w:`bombeiro`, p:`bõˈbɐjɾu`, fr:`pompier`, b:`bombeiro, bombeira`, gr:`nom masculin`},
      {w:`zona`, p:`ˈzonɐ`, fr:`zone, secteur`, b:`zona`, gr:`nom féminin`},
      {w:`fogo`, p:`ˈfoɡu`, fr:`feu ; incendie (pl. fogos [ˈfɔɡuʃ])`, b:`fogo`, gr:`nom masculin`},
      {w:`extinto`, p:`ɐjʃˈtĩtu`, fr:`éteint (participe court de extinguir, avec ser et estar)`, b:`extinguir → extinguido / extinto`, gr:`participe`},
      {w:`ferido`, p:`fɨˈɾidu`, fr:`blessé`, b:`ferir → ferido`, gr:`adjectif / participe`},
      {w:`salvo`, p:`ˈsaɫvu`, fr:`sauvé (participe court de salvar)`, b:`salvar → salvado / salvo`, gr:`participe`},
      {w:`estrada`, p:`ɨʃˈtɾadɐ`, fr:`route`, b:`estrada`, gr:`nom féminin`},
      {w:`floresta`, p:`fluˈɾɛʃtɐ`, fr:`forêt`, b:`floresta`, gr:`nom féminin`},
      {w:`queimado`, p:`kɐjˈmadu`, fr:`brûlé`, b:`queimar → queimado`, gr:`adjectif / participe`},
      {w:`segundo`, p:`sɨˈɡũdu`, fr:`selon (préposition) ; deuxième ; seconde`, b:`segundo`, gr:`préposition`},
      {w:`autoridade`, p:`awtuɾiˈdadɨ`, fr:`autorité`, b:`autoridade`, gr:`nom féminin`},
      {w:`queimada`, p:`kɐjˈmadɐ`, fr:`brûlage de végétaux dans les champs`, b:`queimada`, gr:`nom féminin`},
      {w:`apagar`, p:`ɐpɐˈɡaɾ`, fr:`éteindre ; effacer`, b:`apagar · verbe en -ar (apaguei)`, gr:`verbe`},
      {w:`dezena`, p:`dɨˈzenɐ`, fr:`dizaine`, b:`dezena`, gr:`nom féminin`},
      {w:`apoio`, p:`ɐˈpoju`, fr:`soutien, aide`, b:`apoio`, gr:`nom masculin`},
      {w:`Governo`, p:`ɡuˈveɾnu`, fr:`gouvernement`, b:`governo`, gr:`nom masculin`},
      {w:`aceite`, p:`ɐˈsɐjtɨ`, fr:`accepté (participe court de aceitar, avec ser et estar)`, b:`aceitar → aceitado / aceite`, gr:`participe`}
    ],

    grammar: {
      key: `participios`,
      cat: `Conjugaison`,
      concept: `Participes, doubles participes et voix passive`,
      excerpt: [
        `Duas aldeias <mark>foram evacuadas</mark>. Os moradores <mark>foram levados</mark> para o pavilhão.`,
        `O fogo <mark>foi</mark> finalmente <mark>extinto</mark>. — Os bombeiros <mark>têm extinguido</mark> dezenas de fogos.`,
        `As estradas já <mark>estão abertas</mark>, mas a floresta <mark>está queimada</mark>. O apoio <mark>foi aceite</mark>.`
      ],
      exp: `<p><b>La voix passive</b> se forme avec <b>ser</b> + participe, qui s'accorde avec le sujet : <i lang="pt-PT">duas aldeias foram evacuadas</i>. L'agent est introduit par <i lang="pt-PT">por</i> (<i lang="pt-PT">pela câmara</i>). C'est une tournure typique de la presse.</p>
<p><b>Estar + participe</b> décrit le <b>résultat</b> : <i lang="pt-PT">a floresta está queimada</i> (elle est brûlée, c'est un état), à côté de <i lang="pt-PT">foi queimada</i> (l'action a eu lieu).</p>
<p><b>Doubles participes</b> : quelques verbes en ont deux. La forme longue, régulière, s'emploie avec <b>ter</b> (<i lang="pt-PT">têm extinguido</i>). La forme courte s'emploie avec <b>ser</b> et <b>estar</b> (<i lang="pt-PT">foi extinto</i>, <i lang="pt-PT">foi aceite</i>).</p>`,
      table: {
        head: [`Infinitif`, `avec ter (long)`, `avec ser / estar (court)`],
        rows: [
          [`aceitar`, `tinha aceitado`, `foi <b>aceite</b>`],
          [`entregar`, `tem entregado`, `está <b>entregue</b>`],
          [`extinguir`, `têm extinguido`, `foi <b>extinto</b>`],
          [`salvar`, `tinha salvado`, `foram <b>salvos</b>`],
          [`acender`, `tinha acendido`, `está <b>aceso</b>`],
          [`prender`, `tinham prendido`, `foi <b>preso</b> (arrêté)`],
          [`pagar · ganhar · gastar`, `tenho <b>pago</b> · <b>ganho</b> · <b>gasto</b>`, `(forme courte partout)`]
        ]
      },
      compare: `<p>Le passif fonctionne comme en français (« ont été évacués »). Mais le portugais oral le remplace souvent par une tournure avec <i lang="pt-PT">se</i> (<i lang="pt-PT">evacuaram-se duas aldeias</i>) ou par la 3<sup>e</sup> personne du pluriel (<i lang="pt-PT">evacuaram duas aldeias</i>), comme le « on » français.</p>
<p><i lang="pt-PT">Aceite</i> est la forme du Portugal ; le Brésil dit <i lang="pt-BR">aceito</i>.</p>`,
      also: [
        `<b>Futuro composto journalistique</b> : <i lang="pt-PT">o fogo terá começado</i> = « le feu aurait commencé ». La presse portugaise l'utilise pour une information non confirmée, comme le conditionnel en français.`,
        `<b>Ficar ferido</b> : « être blessé » (le résultat d'un accident). <i lang="pt-PT">Ficar</i> remplace souvent <i lang="pt-PT">ser</i> dans ce cas.`,
        `<b>Os incêndios</b> : chaque été, le Portugal mobilise des milliers de <i lang="pt-PT">bombeiros</i>, en grande partie volontaires.`
      ]
    }
  };

  /* ─── T10 — A Linha do Douro ─────────────────── */
  var T10 = {
    id: `b1-10`, level: `B1`,
    title: `A Linha do Douro`,
    titleFr: `La ligne du Douro`,
    theme: `Voyage · vignoble`,
    sentences: [
      [
        {w:`Em setembro,`, p:`ɐ̃j sɨˈtẽbɾu`, t:`en septembre`},
        {w:`a Marta e o Rui fizeram a Linha do Douro`, p:`ɐ ˈmaɾtɐ i u ˈʁuj fiˈzɛɾɐ̃w ɐ ˈliɲɐ du ˈdoɾu`, t:`Marta et Rui ont pris la ligne du Douro`},
        {w:`de comboio.`, p:`dɨ kõˈbɔju`, t:`en train`}
      ],
      [
        {w:`Saindo do Porto de manhã cedo,`, p:`sɐˈĩdu du ˈpoɾtu dɨ mɐˈɲɐ̃ ˈsedu`, t:`partis de Porto tôt le matin`},
        {w:`chegaram ao Pinhão ao meio-dia.`, p:`ʃɨˈɡaɾɐ̃w aw piˈɲɐ̃w aw mɐjuˈdiɐ`, t:`ils sont arrivés à Pinhão à midi`}
      ],
      [
        {w:`O comboio vai seguindo o rio,`, p:`u kõˈbɔju ˈvaj sɨˈɡĩdu u ˈʁiu`, t:`le train suit le fleuve, peu à peu`},
        {w:`entre socalcos cheios de vinhas.`, p:`ˈẽtɾɨ suˈkaɫkuʃ ˈʃɐjuʒ dɨ ˈviɲɐʃ`, t:`entre des terrasses couvertes de vignes`}
      ],
      [
        {w:`Olhando pela janela,`, p:`oˈʎɐ̃du pɨlɐ ʒɐˈnɛlɐ`, t:`en regardant par la fenêtre`},
        {w:`o Rui não conseguia parar`, p:`u ˈʁuj ˈnɐ̃w kõsɨˈɡiɐ pɐˈɾaɾ`, t:`Rui n'arrivait pas à s'arrêter`},
        {w:`de tirar fotografias.`, p:`dɨ tiˈɾaɾ futuɡɾɐˈfiɐʃ`, t:`de prendre des photos`}
      ],
      [
        {w:`Era época de vindimas:`, p:`ˈɛɾɐ ˈɛpukɐ dɨ vĩˈdimɐʃ`, t:`c'était la saison des vendanges`},
        {w:`os trabalhadores iam apanhando as uvas`, p:`uʃ tɾɐbɐʎɐˈdoɾɨz ˈiɐ̃w ɐpɐˈɲɐ̃du ɐz ˈuvɐʃ`, t:`les ouvriers cueillaient le raisin, peu à peu`},
        {w:`à mão.`, p:`a ˈmɐ̃w`, t:`à la main`, x:1}
      ],
      [
        {w:`Numa quinta, um produtor convidou-os`, p:`ˈnumɐ ˈkĩtɐ ũ pɾuduˈtoɾ kõviˈdowuʃ`, t:`dans un domaine, un producteur les a invités`},
        {w:`a provar o vinho,`, p:`ɐ pɾuˈvaɾ u ˈviɲu`, t:`à goûter le vin`},
        {w:`explicando cada passo da produção.`, p:`ɐjʃpliˈkɐ̃du ˈkɐdɐ ˈpasu dɐ pɾuduˈsɐ̃w`, t:`en expliquant chaque étape de la production`}
      ],
      [
        {w:`— Bebendo assim ao almoço,`, p:`bɨˈbẽdu ɐˈsĩ aw aɫˈmosu`, t:`si on boit comme ça au déjeuner`},
        {w:`não vamos conseguir voltar!`, p:`ˈnɐ̃w ˈvɐmuʃ kõsɨˈɡiɾ voɫˈtaɾ`, t:`on ne va pas réussir à rentrer !`},
        {w:`— riu-se a Marta.`, p:`ˈʁiwsɨ ɐ ˈmaɾtɐ`, t:`a ri Marta`}
      ],
      [
        {w:`À tarde, estando os dois cansados,`, p:`a ˈtaɾdɨ ɨʃˈtɐ̃du uʒ ˈdojʃ kɐ̃ˈsaduʃ`, t:`l'après-midi, comme ils étaient fatigués tous les deux`},
        {w:`sentaram-se à sombra`, p:`sẽˈtaɾɐ̃wsɨ a ˈsõbɾɐ`, t:`ils se sont assis à l'ombre`},
        {w:`de uma oliveira.`, p:`dɨ ˈumɐ oliˈvɐjɾɐ`, t:`d'un olivier`}
      ],
      [
        {w:`No Alentejo, diriam:`, p:`nu ɐlẽˈtɐʒu diˈɾiɐ̃w`, t:`dans l'Alentejo, on dirait`},
        {w:`«Estamos descansando.»`, p:`ɨʃˈtɐmuʒ dɨʃkɐ̃ˈsɐ̃du`, t:`« nous sommes en train de nous reposer » (gérondif)`},
        {w:`Em Lisboa, diz-se:`, p:`ɐ̃j liʒˈboɐ ˈdiʃsɨ`, t:`à Lisbonne, on dit`},
        {w:`«Estamos a descansar.»`, p:`ɨʃˈtɐmuz ɐ dɨʃkɐ̃ˈsaɾ`, t:`« nous sommes en train de nous reposer » (a + infinitif)`}
      ],
      [
        {w:`Voltaram ao Porto já de noite,`, p:`voɫˈtaɾɐ̃w aw ˈpoɾtu ˈʒa dɨ ˈnojtɨ`, t:`ils sont rentrés à Porto à la nuit tombée`},
        {w:`prometendo regressar no ano seguinte.`, p:`pɾumɨˈtẽdu ʁɨɡɾɨˈsaɾ nu ˈɐnu sɨˈɡĩtɨ`, t:`en se promettant de revenir l'année suivante`}
      ]
    ],

    vocabulary: [
      {w:`setembro`, p:`sɨˈtẽbɾu`, fr:`septembre`, b:`setembro`, gr:`nom masculin`},
      {w:`Linha do Douro`, p:`ˈliɲɐ du ˈdoɾu`, fr:`ligne de chemin de fer qui longe le Douro, de Porto au Pocinho`, b:`linha`, gr:`nom propre`},
      {w:`seguir`, p:`sɨˈɡiɾ`, fr:`suivre ; continuer`, b:`seguir · verbe en -ir (sigo, segues)`, gr:`verbe`},
      {w:`socalco`, p:`suˈkaɫku`, fr:`terrasse de culture (sur une pente)`, b:`socalco`, gr:`nom masculin`},
      {w:`vinha`, p:`ˈviɲɐ`, fr:`vigne, vignoble`, b:`vinha`, gr:`nom féminin`},
      {w:`olhar`, p:`oˈʎaɾ`, fr:`regarder`, b:`olhar · verbe en -ar`, gr:`verbe`},
      {w:`parar de`, p:`pɐˈɾaɾ dɨ`, fr:`arrêter de (+ infinitif)`, b:`parar`, gr:`construction`},
      {w:`época`, p:`ˈɛpukɐ`, fr:`époque ; saison`, b:`época`, gr:`nom féminin`},
      {w:`vindima`, p:`vĩˈdimɐ`, fr:`vendange`, b:`vindima`, gr:`nom féminin`},
      {w:`trabalhador`, p:`tɾɐbɐʎɐˈdoɾ`, fr:`travailleur, ouvrier`, b:`trabalhador, trabalhadora`, gr:`nom masculin`},
      {w:`uva`, p:`ˈuvɐ`, fr:`grain de raisin ; as uvas = le raisin`, b:`uva`, gr:`nom féminin`},
      {w:`à mão`, p:`a ˈmɐ̃w`, fr:`à la main`, b:`mão`, gr:`locution adverbiale`},
      {w:`produtor`, p:`pɾuduˈtoɾ`, fr:`producteur`, b:`produtor, produtora`, gr:`nom masculin`},
      {w:`convidar`, p:`kõviˈdaɾ`, fr:`inviter`, b:`convidar · verbe en -ar`, gr:`verbe`},
      {w:`explicar`, p:`ɐjʃpliˈkaɾ`, fr:`expliquer`, b:`explicar · verbe en -ar (expliquei)`, gr:`verbe`},
      {w:`passo`, p:`ˈpasu`, fr:`pas ; étape`, b:`passo`, gr:`nom masculin`},
      {w:`produção`, p:`pɾuduˈsɐ̃w`, fr:`production`, b:`produção (pl. produções)`, gr:`nom féminin`},
      {w:`assim`, p:`ɐˈsĩ`, fr:`ainsi, comme ça`, b:`assim`, gr:`adverbe`},
      {w:`sombra`, p:`ˈsõbɾɐ`, fr:`ombre`, b:`sombra`, gr:`nom féminin`},
      {w:`oliveira`, p:`oliˈvɐjɾɐ`, fr:`olivier ; azeitona = olive ; azeite = huile d'olive`, b:`oliveira`, gr:`nom féminin`},
      {w:`regressar`, p:`ʁɨɡɾɨˈsaɾ`, fr:`revenir, rentrer`, b:`regressar · verbe en -ar`, gr:`verbe`},
      {w:`prometer`, p:`pɾumɨˈteɾ`, fr:`promettre`, b:`prometer · verbe en -er`, gr:`verbe`}
    ],

    grammar: {
      key: `gerundio`,
      cat: `Conjugaison`,
      concept: `Le gérondif : quand le Portugal l'emploie`,
      excerpt: [
        `<mark>Saindo</mark> do Porto de manhã cedo, chegaram ao Pinhão ao meio-dia.`,
        `O comboio <mark>vai seguindo</mark> o rio. Os trabalhadores <mark>iam apanhando</mark> as uvas.`,
        `<mark>Estando</mark> os dois cansados, sentaram-se. — No Alentejo: «Estamos <mark>descansando</mark>.» Em Lisboa: «Estamos a descansar.»`
      ],
      exp: `<p>Le gérondif se forme en remplaçant le <i lang="pt-PT">-r</i> de l'infinitif par <b>-ndo</b> : <i lang="pt-PT">sair</i> → <i lang="pt-PT">saindo</i>, <i lang="pt-PT">olhar</i> → <i lang="pt-PT">olhando</i>, <i lang="pt-PT">beber</i> → <i lang="pt-PT">bebendo</i>. Il est invariable et entièrement régulier.</p>
<p>Au Portugal, il ne sert presque jamais pour l'action en cours (on dit <i lang="pt-PT">estar a</i> + infinitif), sauf dans l'Alentejo et l'Algarve. Il garde trois emplois courants :</p>
<p>· en <b>début de phrase</b>, pour le temps, la cause ou la condition : <i lang="pt-PT">saindo do Porto…</i>, <i lang="pt-PT">estando cansados…</i>, <i lang="pt-PT">bebendo assim…</i> ;<br>· pour la <b>manière</b>, après le verbe principal : <i lang="pt-PT">convidou-os, explicando cada passo</i> ;<br>· avec <b>ir</b>, pour une progression lente : <i lang="pt-PT">vai seguindo</i>, <i lang="pt-PT">iam apanhando</i> (« peu à peu »).</p>`,
      table: {
        head: [`Emploi`, `Exemple`, `En français`],
        rows: [
          [`temps`, `<b>Saindo</b> do Porto, chegaram ao meio-dia.`, `partis de Porto…`],
          [`cause`, `<b>Estando</b> cansados, sentaram-se.`, `comme ils étaient fatigués…`],
          [`condition`, `<b>Bebendo</b> assim, não voltamos!`, `si on boit comme ça…`],
          [`manière`, `Convidou-os, <b>explicando</b> tudo.`, `en expliquant tout`],
          [`ir + gérondif`, `O comboio <b>vai seguindo</b> o rio.`, `suit le fleuve peu à peu`],
          [`action en cours (Brésil, Sud)`, `Estamos <b>descansando</b>.`, `= estamos a descansar (Lisbonne)`]
        ]
      },
      compare: `<p>Le gérondif portugais couvre à la fois le gérondif (« en regardant ») et le participe présent français (« sortant de Porto »). Il n'a jamais de préposition devant lui : <i lang="pt-PT">olhando</i>, pas « em olhando ».</p>
<p>En série brésilienne, vous l'entendrez partout (<i lang="pt-BR">estou falando</i>). Au Portugal, ça sonne brésilien ou méridional : à Lisbonne, préférez <i lang="pt-PT">estou a falar</i>.</p>`,
      also: [
        `<b>Conditionnel</b> : <i lang="pt-PT">no Alentejo, diriam…</i> = « dans l'Alentejo, on dirait… ».`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">diz-se</i> = « on dit ».`,
        `<b>Le Douro</b> : premier vignoble délimité au monde (1756), classé au patrimoine mondial. Ses terrasses de schiste produisent le vin de Porto.`
      ]
    }
  };

  /* ─── T11 — O Tiago deixou de fumar ──────────── */
  var T11 = {
    id: `b1-11`, level: `B1`,
    title: `O Tiago deixou de fumar`,
    titleFr: `Tiago a arrêté de fumer`,
    theme: `Santé · habitudes`,
    sentences: [
      [
        {w:`O Tiago acabou de fazer quarenta anos`, p:`u tiˈaɡu ɐkɐˈbo dɨ fɐˈzeɾ kwɐˈɾẽtɐ ˈɐnuʃ`, t:`Tiago vient d'avoir quarante ans`},
        {w:`e decidiu mudar de vida.`, p:`i dɨsiˈdiw muˈdaɾ dɨ ˈvidɐ`, t:`et a décidé de changer de vie`}
      ],
      [
        {w:`Primeiro, deixou de fumar.`, p:`pɾiˈmɐjɾu dɐjˈʃo dɨ fuˈmaɾ`, t:`d'abord, il a arrêté de fumer`},
        {w:`Fumava um maço por dia`, p:`fuˈmavɐ ũ ˈmasu puɾ ˈdiɐ`, t:`il fumait un paquet par jour`},
        {w:`desde os vinte anos.`, p:`ˈdeʒdɨ uʒ ˈvĩtɨ ˈɐnuʃ`, t:`depuis l'âge de vingt ans`}
      ],
      [
        {w:`Depois, começou a correr`, p:`dɨˈpojʃ kumɨˈso ɐ kuˈʁeɾ`, t:`ensuite, il s'est mis à courir`},
        {w:`três vezes por semana`, p:`ˈtɾeʒ ˈvezɨʃ puɾ sɨˈmɐnɐ`, t:`trois fois par semaine`},
        {w:`à beira-rio.`, p:`a ˈbɐjɾɐ ˈʁiu`, t:`au bord du fleuve`, pw:1}
      ],
      [
        {w:`Ao princípio,`, p:`aw pɾĩˈsipju`, t:`au début`, x:1},
        {w:`cansava-se depressa`, p:`kɐ̃ˈsavɐsɨ dɨˈpɾɛsɐ`, t:`il se fatiguait vite`},
        {w:`e tinha de parar.`, p:`i ˈtiɲɐ dɨ pɐˈɾaɾ`, t:`et devait s'arrêter`}
      ],
      [
        {w:`Agora, costuma fazer dez quilómetros`, p:`ɐˈɡɔɾɐ kuʃˈtumɐ fɐˈzeɾ ˈdɛʃ kiˈlɔmɨtɾuʃ`, t:`maintenant, il fait d'habitude dix kilomètres`},
        {w:`sem problemas.`, p:`sɐ̃j pɾuˈblemɐʃ`, t:`sans problème`}
      ],
      [
        {w:`— Anda a treinar`, p:`ˈɐ̃dɐ ɐ tɾɐjˈnaɾ`, t:`il s'entraîne en ce moment`},
        {w:`para uma meia maratona!`, p:`ˈpɐɾɐ ˈumɐ ˈmɐjɐ mɐɾɐˈtonɐ`, t:`pour un semi-marathon !`},
        {w:`— conta a Ana, orgulhosa.`, p:`ˈkõtɐ ɐ ˈɐnɐ ɔɾɡuˈʎɔzɐ`, t:`raconte Ana, fière`}
      ],
      [
        {w:`Mas na semana passada, numa festa,`, p:`mɐʒ nɐ sɨˈmɐnɐ pɐˈsadɐ ˈnumɐ ˈfɛʃtɐ`, t:`mais la semaine dernière, à une fête`},
        {w:`voltou a fumar um cigarro.`, p:`voɫˈto ɐ fuˈmaɾ ũ siˈɡaʁu`, t:`il a refumé une cigarette`}
      ],
      [
        {w:`— Nunca mais volto a fazer isso!`, p:`ˈnũkɐ ˈmajʒ ˈvɔɫtu ɐ fɐˈzeɾ ˈisu`, t:`je ne recommencerai plus jamais !`},
        {w:`— prometeu.`, p:`pɾumɨˈtew`, t:`a-t-il promis`}
      ],
      [
        {w:`O médico ficou contente:`, p:`u ˈmɛdiku fiˈko kõˈtẽtɨ`, t:`le médecin était content`},
        {w:`«Continue assim`, p:`kõtiˈnuɨ ɐˈsĩ`, t:`continuez comme ça`},
        {w:`e vai chegar aos cem anos!»`, p:`i ˈvaj ʃɨˈɡaɾ awʃ ˈsɐ̃j ˈɐnuʃ`, t:`et vous allez arriver à cent ans !`}
      ],
      [
        {w:`O Tiago está quase a conseguir:`, p:`u tiˈaɡu ɨʃˈta ˈkwazɨ ɐ kõsɨˈɡiɾ`, t:`Tiago est sur le point de réussir`},
        {w:`há três meses que não fuma.`, p:`ˈa ˈtɾeʒ ˈmezɨʃ kɨ ˈnɐ̃w ˈfumɐ`, t:`il ne fume plus depuis trois mois`}
      ]
    ],

    vocabulary: [
      {w:`acabar de`, p:`ɐkɐˈbaɾ dɨ`, fr:`venir de (+ infinitif) ; acabei de chegar = je viens d'arriver`, b:`acabar · verbe en -ar`, gr:`périphrase`},
      {w:`decidir`, p:`dɨsiˈdiɾ`, fr:`décider`, b:`decidir · verbe en -ir`, gr:`verbe`},
      {w:`vida`, p:`ˈvidɐ`, fr:`vie`, b:`vida`, gr:`nom féminin`},
      {w:`deixar de`, p:`dɐjˈʃaɾ dɨ`, fr:`arrêter de, cesser de (+ infinitif)`, b:`deixar`, gr:`périphrase`},
      {w:`fumar`, p:`fuˈmaɾ`, fr:`fumer`, b:`fumar · verbe en -ar`, gr:`verbe`},
      {w:`maço`, p:`ˈmasu`, fr:`paquet (de cigarettes)`, b:`maço`, gr:`nom masculin`},
      {w:`começar a`, p:`kumɨˈsaɾ ɐ`, fr:`commencer à, se mettre à (+ infinitif)`, b:`começar · verbe en -ar (comecei)`, gr:`périphrase`},
      {w:`à beira-rio`, p:`a ˈbɐjɾɐ ˈʁiu`, fr:`au bord du fleuve ; à beira-mar = au bord de la mer`, b:`beira`, gr:`locution adverbiale`},
      {w:`ao princípio`, p:`aw pɾĩˈsipju`, fr:`au début`, b:`princípio`, gr:`locution adverbiale`},
      {w:`cansar-se`, p:`kɐ̃ˈsaɾsɨ`, fr:`se fatiguer`, b:`cansar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`depressa`, p:`dɨˈpɾɛsɐ`, fr:`vite`, b:`depressa`, gr:`adverbe`, ff:`≠ « déprimé » (deprimido). Depressa = vite.`},
      {w:`costumar`, p:`kuʃtuˈmaɾ`, fr:`avoir l'habitude de (+ infinitif) ; costumo correr = je cours d'habitude`, b:`costumar · verbe en -ar`, gr:`périphrase`},
      {w:`problema`, p:`pɾuˈblemɐ`, fr:`problème (masculin)`, b:`problema`, gr:`nom masculin`},
      {w:`andar a`, p:`ɐ̃ˈdaɾ ɐ`, fr:`être en train de (activité qui dure) : anda a treinar = il s'entraîne en ce moment`, b:`andar`, gr:`périphrase`},
      {w:`treinar`, p:`tɾɐjˈnaɾ`, fr:`s'entraîner ; entraîner`, b:`treinar · verbe en -ar`, gr:`verbe`},
      {w:`maratona`, p:`mɐɾɐˈtonɐ`, fr:`marathon (féminin) ; meia maratona = semi-marathon`, b:`maratona`, gr:`nom féminin`},
      {w:`orgulhoso`, p:`ɔɾɡuˈʎozu`, fr:`fier`, b:`orgulhoso, orgulhosa [ɔɾɡuˈʎɔzɐ]`, gr:`adjectif`},
      {w:`cigarro`, p:`siˈɡaʁu`, fr:`cigarette (masculin)`, b:`cigarro`, gr:`nom masculin`},
      {w:`nunca mais`, p:`ˈnũkɐ ˈmajʃ`, fr:`plus jamais`, b:`nunca`, gr:`locution adverbiale`},
      {w:`contente`, p:`kõˈtẽtɨ`, fr:`content`, b:`contente`, gr:`adjectif invariable en genre`},
      {w:`continuar`, p:`kõtinuˈaɾ`, fr:`continuer ; continuar a + infinitif`, b:`continuar · verbe en -ar`, gr:`verbe`},
      {w:`estar quase a`, p:`ɨʃˈtaɾ ˈkwazɨ ɐ`, fr:`être sur le point de, être près de (+ infinitif)`, b:`estar`, gr:`périphrase`}
    ],

    grammar: {
      key: `perifrases`,
      cat: `Conjugaison`,
      concept: `Les périphrases verbales : <i lang="pt-PT">acabar de</i>, <i lang="pt-PT">deixar de</i>, <i lang="pt-PT">voltar a</i>…`,
      excerpt: [
        `O Tiago <mark>acabou de fazer</mark> quarenta anos. Primeiro, <mark>deixou de fumar</mark>. Depois, <mark>começou a correr</mark>.`,
        `Agora, <mark>costuma fazer</mark> dez quilómetros. — <mark>Anda a treinar</mark> para uma meia maratona!`,
        `<mark>Voltou a fumar</mark> um cigarro. — Nunca mais <mark>volto a fazer</mark> isso! — Está <mark>quase a conseguir</mark>.`
      ],
      exp: `<p>Une périphrase associe un verbe conjugué, souvent une préposition, et un <b>infinitif</b>. Le verbe conjugué ajoute une nuance de <b>temps ou d'aspect</b> : le début, la fin, la répétition, l'habitude.</p>
<p>Le portugais en emploie beaucoup, et certaines n'ont pas d'équivalent direct en français : <i lang="pt-PT">voltar a</i> (« re- », refaire), <i lang="pt-PT">costumar</i> (« d'habitude »), <i lang="pt-PT">andar a</i> (« ces temps-ci »).</p>`,
      table: {
        head: [`Périphrase`, `Sens`, `Exemple`],
        rows: [
          [`<b>começar a</b> + inf.`, `commencer à`, `Começou a correr.`],
          [`<b>acabar de</b> + inf.`, `venir de`, `Acabou de fazer quarenta anos.`],
          [`<b>deixar de</b> + inf.`, `arrêter de`, `Deixou de fumar.`],
          [`<b>voltar a</b> + inf.`, `re- (recommencer)`, `Voltou a fumar.`],
          [`<b>costumar</b> + inf.`, `avoir l'habitude de`, `Costuma fazer dez quilómetros.`],
          [`<b>andar a</b> + inf.`, `être en train de (ces temps-ci)`, `Anda a treinar.`],
          [`<b>estar quase a</b> + inf.`, `être sur le point de`, `Está quase a conseguir.`],
          [`<b>continuar a</b> + inf.`, `continuer à`, `Continua a correr.`]
        ]
      },
      compare: `<p>« Venir de » se dit <i lang="pt-PT">acabar de</i>, jamais <i lang="pt-PT">vir de</i> : <i lang="pt-PT">acabei de comer</i> = « je viens de manger ».</p>
<p>Le préfixe français « re- » se traduit souvent par <i lang="pt-PT">voltar a</i> : <i lang="pt-PT">voltou a ligar</i> = « il a rappelé », <i lang="pt-PT">voltei a ler</i> = « j'ai relu ».</p>
<p>Avec <i lang="pt-PT">costumar</i>, le présent suffit pour une habitude actuelle (<i lang="pt-PT">costumo correr</i>) ; l'imparfait, pour une habitude passée (<i lang="pt-PT">costumava correr</i> = « je courais d'habitude »).</p>`,
      also: [
        `<b>Há + durée + que</b> : <i lang="pt-PT">há três meses que não fuma</i> = « il ne fume plus depuis trois mois ».`,
        `<b>Imperativo de vouvoiement</b> : <i lang="pt-PT">continue assim</i> = « continuez comme ça ».`,
        `<b>Depressa</b> : « vite ». Faux ami de « déprimé », qui se dit <i lang="pt-PT">deprimido</i>.`
      ]
    }
  };

  /* ─── T12 — As profissões do futuro ──────────── */
  var T12 = {
    id: `b1-12`, level: `B1`,
    title: `As profissões do futuro`,
    titleFr: `Les métiers de demain`,
    theme: `Travail · société`,
    sentences: [
      [
        {w:`Segundo um estudo recente,`, p:`sɨˈɡũdu ũ ɨʃˈtudu ʁɨˈsẽtɨ`, t:`selon une étude récente`},
        {w:`a digitalização`, p:`ɐ diʒitɐlizɐˈsɐ̃w`, t:`la numérisation`},
        {w:`vai mudar o mercado de trabalho.`, p:`ˈvaj muˈdaɾ u mɨɾˈkadu dɨ tɾɐˈbaʎu`, t:`va changer le marché du travail`}
      ],
      [
        {w:`Nos próximos dez anos,`, p:`nuʃ ˈpɾɔsimuʒ ˈdɛz ˈɐnuʃ`, t:`dans les dix prochaines années`},
        {w:`haverá uma grande procura`, p:`ɐvɨˈɾa ˈumɐ ˈɡɾɐ̃dɨ pɾɔˈkuɾɐ`, t:`il y aura une forte demande`, ff:1},
        {w:`de programadores`, p:`dɨ pɾuɡɾɐmɐˈdoɾɨʃ`, t:`de développeurs`},
        {w:`e de especialistas em cibersegurança.`, p:`i dɨ ɨʃpɨsjɐˈliʃtɐz ɐ̃j sibɛɾsɨɡuˈɾɐ̃sɐ`, t:`et de spécialistes en cybersécurité`}
      ],
      [
        {w:`Na área da saúde,`, p:`nɐ ˈaɾjɐ dɐ sɐˈudɨ`, t:`dans le domaine de la santé`},
        {w:`a necessidade de enfermeiros e de cuidadores`, p:`ɐ nɨsɨsiˈdadɨ dɨ ẽfɨɾˈmɐjɾuz i dɨ kujdɐˈdoɾɨʃ`, t:`le besoin d'infirmiers et d'aides-soignants`},
        {w:`também vai crescer,`, p:`tɐ̃ˈbɐ̃j ˈvaj kɾɨʃˈseɾ`, t:`va aussi augmenter`},
        {w:`por causa do envelhecimento da população.`, p:`puɾ ˈkawzɐ du ẽvɨʎɨsiˈmẽtu dɐ pupulɐˈsɐ̃w`, t:`à cause du vieillissement de la population`}
      ],
      [
        {w:`Ao mesmo tempo,`, p:`aw ˈmeʒmu ˈtẽpu`, t:`en même temps`, x:1},
        {w:`algumas profissões tradicionais`, p:`aɫˈɡumɐʃ pɾufiˈsõjʃ tɾɐdisjuˈnajʃ`, t:`certains métiers traditionnels`},
        {w:`estão em risco:`, p:`ɨʃˈtɐ̃w ɐ̃j ˈʁiʃku`, t:`sont menacés`}
      ],
      [
        {w:`caixas de supermercado,`, p:`ˈkajʃɐʒ dɨ supɛɾmɨɾˈkadu`, t:`caissiers de supermarché`},
        {w:`carteiros, operadores de call center…`, p:`kɐɾˈtɐjɾuz ɔpɨɾɐˈdoɾɨʒ dɨ ˈkɔɫ ˈsẽtɐɾ`, t:`facteurs, téléconseillers…`}
      ],
      [
        {w:`Mas nem tudo é automatização:`, p:`mɐʒ ˈnɐ̃j ˈtudu ˈɛ awtumɐtizɐˈsɐ̃w`, t:`mais tout n'est pas automatisation`},
        {w:`os sapateiros e os padeiros`, p:`uʃ sɐpɐˈtɐjɾuz i uʃ pɐˈdɐjɾuʃ`, t:`les cordonniers et les boulangers`},
        {w:`continuam a ter clientes fiéis.`, p:`kõˈtinuɐ̃w ɐ ˈteɾ kliˈẽtɨʃ fiˈɛjʃ`, t:`gardent des clients fidèles`}
      ],
      [
        {w:`Para os especialistas,`, p:`ˈpɐɾɐ uz ɨʃpɨsjɐˈliʃtɐʃ`, t:`pour les spécialistes`},
        {w:`a solução passa pela formação contínua.`, p:`ɐ suluˈsɐ̃w ˈpasɐ pɨlɐ fuɾmɐˈsɐ̃w kõˈtinuɐ`, t:`la solution passe par la formation continue`}
      ],
      [
        {w:`«A capacidade de aprender`, p:`ɐ kɐpɐsiˈdadɨ dɨ ɐpɾẽˈdeɾ`, t:`la capacité d'apprendre`},
        {w:`é mais importante do que o diploma»,`, p:`ˈɛ ˈmajz ĩpuɾˈtɐ̃tɨ du kɨ u diˈplomɐ`, t:`est plus importante que le diplôme`},
        {w:`afirma uma investigadora`, p:`ɐˈfiɾmɐ ˈumɐ ĩvɨʃtiɡɐˈdoɾɐ`, t:`affirme une chercheuse`},
        {w:`da Universidade do Minho.`, p:`dɐ univɨɾsiˈdadɨ du ˈmiɲu`, t:`de l'université du Minho`}
      ],
      [
        {w:`O Rui, que é programador,`, p:`u ˈʁuj kɨ ˈɛ pɾuɡɾɐmɐˈdoɾ`, t:`Rui, qui est développeur`},
        {w:`lê a notícia em voz alta:`, p:`ˈle ɐ nuˈtisjɐ ɐ̃j ˈvɔz ˈaɫtɐ`, t:`lit la nouvelle à voix haute`}
      ],
      [
        {w:`— Afinal, a minha profissão tem futuro!`, p:`ɐfiˈnaɫ ɐ ˈmiɲɐ pɾufiˈsɐ̃w ˈtɐ̃j fuˈtuɾu`, t:`finalement, mon métier a de l'avenir !`},
        {w:`— E a minha?`, p:`i ɐ ˈmiɲɐ`, t:`et le mien ?`},
        {w:`— pergunta a Marta.`, p:`pɨɾˈɡũtɐ ɐ ˈmaɾtɐ`, t:`demande Marta`}
      ]
    ],

    vocabulary: [
      {w:`estudo`, p:`ɨʃˈtudu`, fr:`étude`, b:`estudo`, gr:`nom masculin`},
      {w:`recente`, p:`ʁɨˈsẽtɨ`, fr:`récent`, b:`recente`, gr:`adjectif invariable en genre`},
      {w:`digitalização`, p:`diʒitɐlizɐˈsɐ̃w`, fr:`numérisation, transition numérique`, b:`digitalizar + -ção`, gr:`nom féminin`},
      {w:`mercado de trabalho`, p:`mɨɾˈkadu dɨ tɾɐˈbaʎu`, fr:`marché du travail`, b:`mercado`, gr:`nom masculin`},
      {w:`procura`, p:`pɾɔˈkuɾɐ`, fr:`demande (économie) ; recherche`, b:`procurar → procura`, gr:`nom féminin`, ff:`≠ « procuration » (procuração). A procura = la demande ; a oferta = l'offre.`},
      {w:`programador`, p:`pɾuɡɾɐmɐˈdoɾ`, fr:`développeur, programmeur`, b:`programar + -dor`, gr:`nom masculin`},
      {w:`especialista`, p:`ɨʃpɨsjɐˈliʃtɐ`, fr:`spécialiste, expert`, b:`especial + -ista`, gr:`nom masculin et féminin`},
      {w:`cibersegurança`, p:`sibɛɾsɨɡuˈɾɐ̃sɐ`, fr:`cybersécurité`, b:`segurança`, gr:`nom féminin`},
      {w:`área`, p:`ˈaɾjɐ`, fr:`domaine, secteur ; zone, surface`, b:`área`, gr:`nom féminin`},
      {w:`saúde`, p:`sɐˈudɨ`, fr:`santé ; saúde! = à votre santé ! / à vos souhaits !`, b:`saúde`, gr:`nom féminin`},
      {w:`necessidade`, p:`nɨsɨsiˈdadɨ`, fr:`besoin, nécessité`, b:`necessário + -dade`, gr:`nom féminin`},
      {w:`cuidador`, p:`kujdɐˈdoɾ`, fr:`aide-soignant, aidant`, b:`cuidar + -dor`, gr:`nom masculin`},
      {w:`crescer`, p:`kɾɨʃˈseɾ`, fr:`grandir, croître, augmenter`, b:`crescer · verbe en -er (cresço)`, gr:`verbe`},
      {w:`envelhecimento`, p:`ẽvɨʎɨsiˈmẽtu`, fr:`vieillissement`, b:`envelhecer + -mento`, gr:`nom masculin`},
      {w:`população`, p:`pupulɐˈsɐ̃w`, fr:`population`, b:`população (pl. populações)`, gr:`nom féminin`},
      {w:`ao mesmo tempo`, p:`aw ˈmeʒmu ˈtẽpu`, fr:`en même temps`, b:`tempo`, gr:`locution adverbiale`},
      {w:`profissão`, p:`pɾufiˈsɐ̃w`, fr:`métier, profession`, b:`profissão (pl. profissões)`, gr:`nom féminin`},
      {w:`tradicional`, p:`tɾɐdisjuˈnaɫ`, fr:`traditionnel`, b:`tradicional (pl. tradicionais)`, gr:`adjectif`},
      {w:`em risco`, p:`ɐ̃j ˈʁiʃku`, fr:`menacé, en danger`, b:`risco`, gr:`locution`},
      {w:`carteiro`, p:`kɐɾˈtɐjɾu`, fr:`facteur`, b:`carta + -eiro`, gr:`nom masculin`},
      {w:`automatização`, p:`awtumɐtizɐˈsɐ̃w`, fr:`automatisation`, b:`automatizar + -ção`, gr:`nom féminin`},
      {w:`sapateiro`, p:`sɐpɐˈtɐjɾu`, fr:`cordonnier`, b:`sapato + -eiro`, gr:`nom masculin`},
      {w:`padeiro`, p:`pɐˈdɐjɾu`, fr:`boulanger`, b:`pão + -eiro`, gr:`nom masculin`},
      {w:`fiel`, p:`fiˈɛɫ`, fr:`fidèle`, b:`fiel (pl. fiéis)`, gr:`adjectif invariable en genre`},
      {w:`solução`, p:`suluˈsɐ̃w`, fr:`solution`, b:`solução (pl. soluções)`, gr:`nom féminin`},
      {w:`formação`, p:`fuɾmɐˈsɐ̃w`, fr:`formation`, b:`formar + -ção`, gr:`nom féminin`},
      {w:`contínuo`, p:`kõˈtinuu`, fr:`continu`, b:`contínuo, contínua`, gr:`adjectif`},
      {w:`capacidade`, p:`kɐpɐsiˈdadɨ`, fr:`capacité`, b:`capaz + -idade`, gr:`nom féminin`},
      {w:`aprender`, p:`ɐpɾẽˈdeɾ`, fr:`apprendre (soi-même) ; ensinar = apprendre à quelqu'un`, b:`aprender · verbe en -er`, gr:`verbe`},
      {w:`diploma`, p:`diˈplomɐ`, fr:`diplôme (masculin)`, b:`diploma`, gr:`nom masculin`},
      {w:`investigador`, p:`ĩvɨʃtiɡɐˈdoɾ`, fr:`chercheur (scientifique)`, b:`investigar + -dor`, gr:`nom masculin`, ff:`Un investigador est d'abord un chercheur universitaire, pas seulement un enquêteur.`},
      {w:`universidade`, p:`univɨɾsiˈdadɨ`, fr:`université`, b:`universidade`, gr:`nom féminin`},
      {w:`notícia`, p:`nuˈtisjɐ`, fr:`nouvelle, information ; as notícias = les informations`, b:`notícia`, gr:`nom féminin`},
      {w:`em voz alta`, p:`ɐ̃j ˈvɔz ˈaɫtɐ`, fr:`à voix haute`, b:`voz`, gr:`locution adverbiale`},
      {w:`afinal`, p:`ɐfiˈnaɫ`, fr:`finalement, en fin de compte, en fait`, b:`afinal`, gr:`adverbe`},
      {w:`futuro`, p:`fuˈtuɾu`, fr:`avenir ; futur`, b:`futuro`, gr:`nom masculin`}
    ],

    grammar: {
      key: `sufixos`,
      cat: `Morphologie et dérivation`,
      concept: `Les suffixes nominaux : <i lang="pt-PT">-ção</i>, <i lang="pt-PT">-dade</i>, <i lang="pt-PT">-mento</i>, <i lang="pt-PT">-eiro</i>…`,
      excerpt: [
        `A <mark>digitalização</mark> vai mudar o mercado de trabalho. A solução passa pela <mark>formação</mark> contínua.`,
        `A <mark>necessidade</mark> de enfermeiros e de cuidadores vai crescer, por causa do <mark>envelhecimento</mark> da população.`,
        `<mark>Carteiros</mark>, <mark>operadores</mark>… Os <mark>sapateiros</mark> e os <mark>padeiros</mark> continuam a ter clientes fiéis.`
      ],
      exp: `<p>Comme en français, le portugais fabrique des noms en ajoutant un suffixe à un verbe, un adjectif ou un autre nom. Les connaître permet de comprendre des centaines de mots nouveaux, surtout dans la presse.</p>
<p>Le suffixe donne aussi le <b>genre</b> : les mots en <i lang="pt-PT">-ção</i> et en <i lang="pt-PT">-dade</i> sont féminins, ceux en <i lang="pt-PT">-mento</i> masculins.</p>
<p>Beaucoup correspondent directement à un suffixe français : <i lang="pt-PT">-ção</i> = « -tion », <i lang="pt-PT">-dade</i> = « -té », <i lang="pt-PT">-mento</i> = « -ment ».</p>`,
      table: {
        head: [`Suffixe`, `Sens, genre`, `Exemples`, `En français`],
        rows: [
          [`<b>-ção</b> (pl. -ções)`, `action, résultat · fém.`, `formação, solução, digitalização`, `-tion`],
          [`<b>-dade</b>`, `qualité · fém.`, `necessidade, capacidade, universidade`, `-té`],
          [`<b>-mento</b>`, `action, processus · masc.`, `envelhecimento, aquecimento`, `-ment`],
          [`<b>-eiro / -eira</b>`, `métier, arbre`, `carteiro, padeiro, sapateiro ; laranjeira`, `-ier`],
          [`<b>-dor / -dora</b>`, `personne qui agit`, `programador, cuidador, investigador`, `-eur, -euse`],
          [`<b>-ista</b>`, `spécialiste, partisan`, `especialista, taxista, fadista`, `-iste`]
        ]
      },
      compare: `<p>Les correspondances sont fiables, mais pas toujours : « le vieillissement » = <i lang="pt-PT">o envelhecimento</i> (même logique), mais « la boulangerie » = <i lang="pt-PT">a padaria</i> et « le boulanger » = <i lang="pt-PT">o padeiro</i>, sans lien évident avec le français.</p>
<p>Attention au pluriel des mots en <i lang="pt-PT">-ção</i> : toujours <b>-ções</b> (<i lang="pt-PT">profissões</i>, <i lang="pt-PT">soluções</i>).</p>`,
      also: [
        `<b>Relative en apposition</b> : <i lang="pt-PT">o Rui, que é programador, lê…</i> Les relatifs reviennent au texte suivant.`,
        `<b>Futur</b> : <i lang="pt-PT">haverá uma grande procura</i>. Dans un article de presse, le futur simple est naturel.`,
        `<b>A procura / a oferta</b> : « la demande / l'offre ». <i lang="pt-PT">Procurar</i> veut dire « chercher » (A2).`
      ]
    }
  };

  /* ─── T13 — Na casa de Fernando Pessoa ───────── */
  var T13 = {
    id: `b1-13`, level: `B1`,
    title: `Na casa de Fernando Pessoa`,
    titleFr: `Dans la maison de Fernando Pessoa`,
    theme: `Littérature · visite`,
    sentences: [
      [
        {w:`A turma da Marta visitou`, p:`ɐ ˈtuɾmɐ dɐ ˈmaɾtɐ viziˈto`, t:`la classe de Marta a visité`},
        {w:`a Casa Fernando Pessoa,`, p:`ɐ ˈkazɐ fɨɾˈnɐ̃du pɨˈsoɐ`, t:`la Maison Fernando Pessoa`},
        {w:`em Campo de Ourique.`, p:`ɐ̃j ˈkɐ̃pu dɨ oˈɾikɨ`, t:`à Campo de Ourique`}
      ],
      [
        {w:`É a casa onde o poeta viveu`, p:`ˈɛ ɐ ˈkazɐ ˈõdɨ u puˈɛtɐ viˈvew`, t:`c'est la maison où le poète a vécu`},
        {w:`os últimos quinze anos da sua vida.`, p:`uz ˈuɫtimuʃ ˈkĩzɨ ˈɐnuʒ dɐ ˈsuɐ ˈvidɐ`, t:`les quinze dernières années de sa vie`}
      ],
      [
        {w:`Pessoa é um escritor`, p:`pɨˈsoɐ ˈɛ ũ ɨʃkɾiˈtoɾ`, t:`Pessoa est un écrivain`},
        {w:`cuja obra é conhecida`, p:`ˈkuʒɐ ˈɔbɾɐ ˈɛ kuɲɨˈsidɐ`, t:`dont l'œuvre est connue`},
        {w:`no mundo inteiro.`, p:`nu ˈmũdu ĩˈtɐjɾu`, t:`dans le monde entier`}
      ],
      [
        {w:`A guia, que se chamava Helena,`, p:`ɐ ˈɡiɐ kɨ sɨ ʃɐˈmavɐ ɛˈlenɐ`, t:`la guide, qui s'appelait Helena`},
        {w:`explicou os heterónimos:`, p:`ɐjʃpliˈko uz ɛtɨˈɾɔnimuʃ`, t:`a expliqué les hétéronymes`}
      ],
      [
        {w:`«São poetas imaginários`, p:`ˈsɐ̃w puˈɛtɐz imɐʒiˈnaɾjuʃ`, t:`ce sont des poètes imaginaires`},
        {w:`a quem Pessoa deu`, p:`ɐ ˈkɐ̃j pɨˈsoɐ ˈdew`, t:`à qui Pessoa a donné`},
        {w:`um nome, uma vida e um estilo.`, p:`ũ ˈnomɨ ˈumɐ ˈvidɐ i ũ ɨʃˈtilu`, t:`un nom, une vie et un style`}
      ],
      [
        {w:`Alberto Caeiro, o mestre,`, p:`aɫˈbɛɾtu kɐˈɐjɾu u ˈmɛʃtɾɨ`, t:`Alberto Caeiro, le maître`},
        {w:`era um homem do campo`, p:`ˈɛɾɐ ũ ˈɔmɐ̃j du ˈkɐ̃pu`, t:`était un homme de la campagne`},
        {w:`para quem só existia o que se vê.`, p:`ˈpɐɾɐ ˈkɐ̃j ˈsɔ izɨʃˈtiɐ u kɨ sɨ ˈve`, t:`pour qui seul existait ce que l'on voit`}
      ],
      [
        {w:`Ricardo Reis era um médico`, p:`ʁiˈkaɾdu ˈʁɐjʃ ˈɛɾɐ ũ ˈmɛdiku`, t:`Ricardo Reis était un médecin`},
        {w:`cujos poemas imitam os clássicos.`, p:`ˈkuʒuʃ puˈemɐz iˈmitɐ̃w uʃ ˈklasikuʃ`, t:`dont les poèmes imitent les classiques`}
      ],
      [
        {w:`E Álvaro de Campos, o engenheiro,`, p:`i ˈaɫvɐɾu dɨ ˈkɐ̃puz u ẽʒɨˈɲɐjɾu`, t:`et Álvaro de Campos, l'ingénieur`},
        {w:`escrevia sobre as máquinas`, p:`ɨʃkɾɨˈviɐ ˈsobɾɨ ɐʒ ˈmakinɐʃ`, t:`écrivait sur les machines`},
        {w:`e a cidade moderna.»`, p:`i ɐ siˈdadɨ muˈdɛɾnɐ`, t:`et la ville moderne`}
      ],
      [
        {w:`Um aluno perguntou:`, p:`ũ ɐˈlunu pɨɾɡũˈto`, t:`un élève a demandé`},
        {w:`— Qual era o verdadeiro Pessoa?`, p:`ˈkwaɫ ˈɛɾɐ u vɨɾdɐˈdɐjɾu pɨˈsoɐ`, t:`lequel était le vrai Pessoa ?`}
      ],
      [
        {w:`— Essa é a pergunta`, p:`ˈɛsɐ ˈɛ ɐ pɨɾˈɡũtɐ`, t:`c'est la question`},
        {w:`à qual ninguém consegue responder!`, p:`a ˈkwaɫ nĩˈɡɐ̃j kõˈsɛɡɨ ʁɨʃpõˈdeɾ`, t:`à laquelle personne ne sait répondre !`},
        {w:`— respondeu a guia.`, p:`ʁɨʃpõˈdew ɐ ˈɡiɐ`, t:`a répondu la guide`}
      ],
      [
        {w:`À saída, a Marta comprou um livro`, p:`a sɐˈidɐ ɐ ˈmaɾtɐ kõˈpɾo ũ ˈlivɾu`, t:`à la sortie, Marta a acheté un livre`},
        {w:`no qual estava escrito:`, p:`nu ˈkwaɫ ɨʃˈtavɐ ɨʃˈkɾitu`, t:`dans lequel était écrit`},
        {w:`«O poeta é um fingidor.»`, p:`u puˈɛtɐ ˈɛ ũ fĩʒiˈdoɾ`, t:`« le poète est un simulateur » (Pessoa, Autopsicografia)`}
      ]
    ],

    vocabulary: [
      {w:`turma`, p:`ˈtuɾmɐ`, fr:`classe (groupe d'élèves)`, b:`turma`, gr:`nom féminin`, ff:`La « classe » comme groupe se dit turma ; a sala de aula est la salle de classe.`},
      {w:`cujo`, p:`ˈkuʒu`, fr:`dont le, dont la (s'accorde avec ce qui suit : cuja obra, cujos poemas)`, b:`cujo, cuja, cujos, cujas`, gr:`pronom relatif`},
      {w:`obra`, p:`ˈɔbɾɐ`, fr:`œuvre ; as obras = les travaux`, b:`obra`, gr:`nom féminin`},
      {w:`conhecido`, p:`kuɲɨˈsidu`, fr:`connu`, b:`conhecido, conhecida`, gr:`adjectif / participe`},
      {w:`mundo inteiro`, p:`ˈmũdu ĩˈtɐjɾu`, fr:`le monde entier`, b:`mundo, inteiro`, gr:`expression`},
      {w:`guia`, p:`ˈɡiɐ`, fr:`guide (personne : o / a guia ; livre : o guia)`, b:`guia`, gr:`nom`},
      {w:`imaginário`, p:`imɐʒiˈnaɾju`, fr:`imaginaire`, b:`imaginário, imaginária`, gr:`adjectif`},
      {w:`a quem`, p:`ɐ ˈkɐ̃j`, fr:`à qui (relatif, pour une personne)`, b:`quem`, gr:`pronom relatif`},
      {w:`estilo`, p:`ɨʃˈtilu`, fr:`style`, b:`estilo`, gr:`nom masculin`},
      {w:`mestre`, p:`ˈmɛʃtɾɨ`, fr:`maître ; mestrado = master (diplôme)`, b:`mestre`, gr:`nom masculin`},
      {w:`para quem`, p:`ˈpɐɾɐ ˈkɐ̃j`, fr:`pour qui (relatif)`, b:`quem`, gr:`pronom relatif`},
      {w:`existir`, p:`izɨʃˈtiɾ`, fr:`exister`, b:`existir · verbe en -ir`, gr:`verbe`},
      {w:`imitar`, p:`imiˈtaɾ`, fr:`imiter`, b:`imitar · verbe en -ar`, gr:`verbe`},
      {w:`clássico`, p:`ˈklasiku`, fr:`classique ; os clássicos = les auteurs antiques`, b:`clássico, clássica`, gr:`adjectif / nom`},
      {w:`máquina`, p:`ˈmakinɐ`, fr:`machine ; máquina fotográfica = appareil photo`, b:`máquina`, gr:`nom féminin`},
      {w:`moderno`, p:`muˈdɛɾnu`, fr:`moderne`, b:`moderno, moderna`, gr:`adjectif`},
      {w:`verdadeiro`, p:`vɨɾdɐˈdɐjɾu`, fr:`vrai, véritable`, b:`verdadeiro, verdadeira`, gr:`adjectif`},
      {w:`o qual`, p:`u ˈkwaɫ`, fr:`lequel, laquelle (après une préposition : à qual, no qual)`, b:`o qual, a qual, os quais, as quais`, gr:`pronom relatif`},
      {w:`escrito`, p:`ɨʃˈkɾitu`, fr:`écrit (participe irrégulier de escrever)`, b:`escrever → escrito`, gr:`participe`},
      {w:`fingidor`, p:`fĩʒiˈdoɾ`, fr:`simulateur, celui qui feint`, b:`fingir + -dor`, gr:`nom masculin`}
    ],

    grammar: {
      key: `relativos`,
      cat: `Syntaxe avancée`,
      concept: `Les pronoms relatifs : <i lang="pt-PT">que</i>, <i lang="pt-PT">quem</i>, <i lang="pt-PT">onde</i>, <i lang="pt-PT">cujo</i>, <i lang="pt-PT">o qual</i>`,
      excerpt: [
        `É a casa <mark>onde</mark> o poeta viveu. A guia, <mark>que</mark> se chamava Helena, explicou os heterónimos.`,
        `São poetas imaginários <mark>a quem</mark> Pessoa deu um nome. Pessoa é um escritor <mark>cuja</mark> obra é conhecida no mundo inteiro.`,
        `Essa é a pergunta <mark>à qual</mark> ninguém consegue responder. Comprou um livro <mark>no qual</mark> estava escrito…`
      ],
      exp: `<p><b>Que</b> est le relatif passe-partout, pour les personnes comme pour les choses, sujet ou complément : <i lang="pt-PT">a guia, que se chamava Helena</i> (« qui »), <i lang="pt-PT">o livro que comprei</i> (« que »).</p>
<p><b>Quem</b> remplace une personne <b>après une préposition</b> : <i lang="pt-PT">a quem</i>, <i lang="pt-PT">para quem</i>, <i lang="pt-PT">com quem</i>.</p>
<p><b>Onde</b> remplace un lieu : <i lang="pt-PT">a casa onde viveu</i>.</p>
<p><b>Cujo</b> exprime la possession, comme « dont le / dont la ». Il s'accorde avec le nom <b>qui suit</b> : <i lang="pt-PT">cuja obra</i>, <i lang="pt-PT">cujos poemas</i>.</p>
<p><b>O qual</b> (a qual, os quais, as quais) s'emploie surtout après une préposition, dans un style soigné : <i lang="pt-PT">à qual</i>, <i lang="pt-PT">no qual</i>.</p>`,
      table: {
        head: [`Relatif`, `Emploi`, `Exemple`, `En français`],
        rows: [
          [`<b>que</b>`, `sujet ou complément`, `a guia que se chamava Helena`, `qui, que`],
          [`<b>prép. + quem</b>`, `personne après préposition`, `poetas a quem deu um nome`, `à qui, pour qui`],
          [`<b>onde</b>`, `lieu`, `a casa onde viveu`, `où`],
          [`<b>cujo / cuja</b>`, `possession`, `um escritor cuja obra…`, `dont le, dont la`],
          [`<b>prép. + o qual</b>`, `après préposition (soutenu)`, `a pergunta à qual…`, `à laquelle, dans lequel`],
          [`<b>o que</b>`, `« ce que, ce qui »`, `só existia o que se vê`, `ce que`]
        ]
      },
      compare: `<p><b>« Dont »</b> n'a pas d'équivalent unique : <i lang="pt-PT">cujo</i> pour la possession (« l'écrivain dont l'œuvre… »), mais <i lang="pt-PT">de que</i> pour un complément en <i lang="pt-PT">de</i> (<i lang="pt-PT">o livro de que te falei</i> = « le livre dont je t'ai parlé »).</p>
<p>Avec <i lang="pt-PT">cujo</i>, jamais d'article : <i lang="pt-PT">cuja obra</i>, et non « cuja a obra ».</p>`,
      also: [
        `<b>Os heterónimos</b> : Pessoa a créé des dizaines d'auteurs fictifs, chacun avec sa biographie et son style. Les trois principaux sont Caeiro, Reis et Campos.`,
        `<b>Que attire le pronom</b> : <i lang="pt-PT">que se chamava</i>. Le relatif fait passer le pronom avant le verbe.`,
        `<b>« O poeta é um fingidor »</b> : premier vers d'<i>Autopsicografia</i> (1932), l'un des poèmes les plus cités de Pessoa.`
      ]
    }
  };

  /* ─── T14 — O tio que foi para França ────────── */
  var T14 = {
    id: `b1-14`, level: `B1`,
    title: `O tio que foi para França`,
    titleFr: `L'oncle parti en France`,
    theme: `Émigration · mémoire`,
    sentences: [
      [
        {w:`No Natal, a Marta conversou com o tio-avô Manuel,`, p:`nu nɐˈtaɫ ɐ ˈmaɾtɐ kõvɨɾˈso kõ u ˈtiu ɐˈvo mɐnuˈɛɫ`, t:`à Noël, Marta a discuté avec son grand-oncle Manuel`, pw:1},
        {w:`que emigrou para França em 1964.`, p:`kɨ imiˈɡɾo ˈpɐɾɐ ˈfɾɐ̃sɐ ɐ̃j ˈmiɫ i nɔˈvɛsẽtuʃ i sɨˈsẽtɐ i ˈkwatɾu`, t:`qui a émigré en France en 1964`, pw:1}
      ],
      [
        {w:`— Naquele tempo,`, p:`nɐˈkelɨ ˈtẽpu`, t:`à cette époque`},
        {w:`muitos portugueses sonhavam`, p:`ˈmũjtuʃ puɾtuˈɡezɨʃ suˈɲavɐ̃w`, t:`beaucoup de Portugais rêvaient`},
        {w:`com uma vida melhor.`, p:`kõ ˈumɐ ˈvidɐ mɨˈʎɔɾ`, t:`d'une vie meilleure`}
      ],
      [
        {w:`Eu atravessei a fronteira a pé,`, p:`ˈew ɐtɾɐvɨˈsɐj ɐ fɾõˈtɐjɾɐ ɐ ˈpɛ`, t:`j'ai traversé la frontière à pied`},
        {w:`a salto, sem passaporte.`, p:`ɐ ˈsaɫtu sɐ̃j pasɐˈpɔɾtɨ`, t:`clandestinement, sans passeport`, x:1}
      ],
      [
        {w:`— E não tinha medo?`, p:`i ˈnɐ̃w ˈtiɲɐ ˈmedu`, t:`et vous n'aviez pas peur ?`},
        {w:`— Tinha, mas pensava na família`, p:`ˈtiɲɐ mɐʃ pẽˈsavɐ nɐ fɐˈmiljɐ`, t:`si, mais je pensais à la famille`},
        {w:`e não desisti.`, p:`i ˈnɐ̃w dɨziʃˈti`, t:`et je n'ai pas renoncé`}
      ],
      [
        {w:`Em Paris, trabalhei nas obras`, p:`ɐ̃j pɐˈɾiʃ tɾɐbɐˈʎɐj nɐz ˈɔbɾɐʃ`, t:`à Paris, j'ai travaillé sur les chantiers`},
        {w:`e morei num bairro de lata`, p:`i muˈɾɐj nũ ˈbajʁu dɨ ˈlatɐ`, t:`et j'ai vécu dans un bidonville`},
        {w:`em Champigny.`, p:`ɐ̃j ʃɐ̃piˈɲi`, t:`à Champigny`}
      ],
      [
        {w:`Contava com a ajuda`, p:`kõˈtavɐ kõ ɐ ɐˈʒudɐ`, t:`je comptais sur l'aide`},
        {w:`dos amigos da aldeia.`, p:`duz ɐˈmiɡuʒ dɐ aɫˈdɐjɐ`, t:`des amis du village`}
      ],
      [
        {w:`Mais tarde, casei com uma francesa`, p:`ˈmajʃ ˈtaɾdɨ kɐˈzɐj kõ ˈumɐ fɾɐ̃ˈsezɐ`, t:`plus tard, j'ai épousé une Française`},
        {w:`e acabei por ficar lá.`, p:`i ɐkɐˈbɐj puɾ fiˈkaɾ ˈla`, t:`et j'ai fini par rester là-bas`}
      ],
      [
        {w:`— Lembra-se muito de Portugal?`, p:`ˈlẽbɾɐsɨ ˈmũjtu dɨ puɾtuˈɡaɫ`, t:`vous pensez souvent au Portugal ?`}
      ],
      [
        {w:`— Todos os dias!`, p:`ˈtoduz uʒ ˈdiɐʃ`, t:`tous les jours !`},
        {w:`Gosto de França,`, p:`ˈɡɔʃtu dɨ ˈfɾɐ̃sɐ`, t:`j'aime la France`},
        {w:`mas nunca deixei de pensar na minha terra.`, p:`mɐʒ ˈnũkɐ dɐjˈʃɐj dɨ pẽˈsaɾ nɐ ˈmiɲɐ ˈtɛʁɐ`, t:`mais je n'ai jamais cessé de penser à mon pays`}
      ],
      [
        {w:`Agora, insisto em passar os verões na aldeia.`, p:`ɐˈɡɔɾɐ ĩˈsiʃtu ɐ̃j pɐˈsaɾ uʒ vɨˈɾõjʒ nɐ aɫˈdɐjɐ`, t:`maintenant, je tiens à passer mes étés au village`},
        {w:`Os meus netos riem-se`, p:`uʒ ˈmewʒ ˈnɛtuʒ ˈʁiɐ̃jsɨ`, t:`mes petits-enfants se moquent`},
        {w:`do meu francês com sotaque!`, p:`du ˈmew fɾɐ̃ˈseʃ kõ suˈtakɨ`, t:`de mon français avec un accent !`}
      ],
      [
        {w:`— E eles falam português?`, p:`i ˈelɨʃ ˈfalɐ̃w puɾtuˈɡeʃ`, t:`et eux, ils parlent portugais ?`},
        {w:`— Falam…`, p:`ˈfalɐ̃w`, t:`oui…`},
        {w:`e eu dependo deles para usar o telemóvel!`, p:`i ˈew dɨˈpẽdu ˈdelɨʃ ˈpɐɾɐ uˈzaɾ u tɛlɛˈmɔvɛɫ`, t:`et je dépends d'eux pour me servir du portable !`}
      ]
    ],

    vocabulary: [
      {w:`tio-avô`, p:`ˈtiu ɐˈvo`, fr:`grand-oncle ; tia-avó = grand-tante`, b:`tio-avô (pl. tios-avôs)`, gr:`nom masculin`},
      {w:`emigrar`, p:`imiˈɡɾaɾ`, fr:`émigrer ; emigrar para = émigrer vers`, b:`emigrar · verbe en -ar`, gr:`verbe`},
      {w:`França`, p:`ˈfɾɐ̃sɐ`, fr:`la France (souvent sans article : ir para França)`, b:`França`, gr:`nom propre`},
      {w:`naquele`, p:`nɐˈkelɨ`, fr:`dans ce…-là ; naquele tempo = à cette époque`, b:`em + aquele`, gr:`contraction`},
      {w:`sonhar com`, p:`suˈɲaɾ kõ`, fr:`rêver de`, b:`sonhar · verbe en -ar`, gr:`verbe`},
      {w:`atravessar`, p:`ɐtɾɐvɨˈsaɾ`, fr:`traverser`, b:`atravessar · verbe en -ar`, gr:`verbe`},
      {w:`fronteira`, p:`fɾõˈtɐjɾɐ`, fr:`frontière`, b:`fronteira`, gr:`nom féminin`},
      {w:`a salto`, p:`ɐ ˈsaɫtu`, fr:`clandestinement (passer la frontière sans papiers, dans les années 1960)`, b:`salto = saut`, gr:`locution adverbiale`},
      {w:`desistir de`, p:`dɨziʃˈtiɾ dɨ`, fr:`renoncer à, abandonner`, b:`desistir · verbe en -ir`, gr:`verbe`, ff:`≠ « se désister » au sens juridique. Desistir = abandonner, laisser tomber.`},
      {w:`as obras`, p:`ɐz ˈɔbɾɐʃ`, fr:`les travaux ; o trabalho nas obras = le travail sur les chantiers`, b:`obra`, gr:`nom féminin pluriel`},
      {w:`bairro de lata`, p:`ˈbajʁu dɨ ˈlatɐ`, fr:`bidonville (lata = fer-blanc)`, b:`bairro`, gr:`nom masculin`},
      {w:`contar com`, p:`kõˈtaɾ kõ`, fr:`compter sur`, b:`contar · verbe en -ar`, gr:`verbe`},
      {w:`acabar por`, p:`ɐkɐˈbaɾ puɾ`, fr:`finir par (+ infinitif)`, b:`acabar`, gr:`périphrase`},
      {w:`insistir em`, p:`ĩsiʃˈtiɾ ɐ̃j`, fr:`insister pour, tenir à`, b:`insistir · verbe en -ir`, gr:`verbe`},
      {w:`rir-se de`, p:`ˈʁiɾsɨ dɨ`, fr:`se moquer de, rire de`, b:`rir-se`, gr:`verbe`},
      {w:`depender de`, p:`dɨpẽˈdeɾ dɨ`, fr:`dépendre de`, b:`depender · verbe en -er`, gr:`verbe`},
      {w:`usar`, p:`uˈzaɾ`, fr:`utiliser, se servir de ; porter (un vêtement)`, b:`usar · verbe en -ar`, gr:`verbe`, ff:`Usar = utiliser. « User » (abîmer) se dit gastar.`}
    ],

    grammar: {
      key: `verbos-prep`,
      cat: `Grammaire fondamentale`,
      concept: `Les verbes à préposition : <i lang="pt-PT">pensar em</i>, <i lang="pt-PT">sonhar com</i>, <i lang="pt-PT">contar com</i>…`,
      excerpt: [
        `Muitos portugueses <mark>sonhavam com</mark> uma vida melhor. — Tinha medo, mas <mark>pensava na</mark> família e não <mark>desisti</mark>.`,
        `<mark>Contava com</mark> a ajuda dos amigos. <mark>Casei com</mark> uma francesa e <mark>acabei por</mark> ficar lá.`,
        `Agora, <mark>insisto em</mark> passar os verões na aldeia. Os netos <mark>riem-se do</mark> meu francês. Eu <mark>dependo deles</mark>.`
      ],
      exp: `<p>Beaucoup de verbes portugais exigent une <b>préposition fixe</b> devant leur complément, et elle ne correspond pas toujours au français. Il faut les apprendre ensemble, comme un bloc : <i lang="pt-PT">pensar em</i>, et non « pensar a ».</p>
<p>La préposition se contracte avec l'article, comme d'habitude : <i lang="pt-PT">pensava <b>na</b> família</i> (em + a), <i lang="pt-PT">riem-se <b>do</b> meu francês</i> (de + o), <i lang="pt-PT">dependo <b>deles</b></i> (de + eles).</p>`,
      table: {
        head: [`Verbe portugais`, `Préposition`, `En français`],
        rows: [
          [`pensar`, `<b>em</b>`, `penser <b>à</b>`],
          [`sonhar`, `<b>com</b>`, `rêver <b>de</b>`],
          [`casar(-se)`, `<b>com</b>`, `épouser (sans préposition)`],
          [`contar`, `<b>com</b>`, `compter <b>sur</b>`],
          [`insistir`, `<b>em</b>`, `insister <b>pour</b>, tenir <b>à</b>`],
          [`desistir`, `<b>de</b>`, `renoncer <b>à</b>`],
          [`gostar · lembrar-se · depender · rir-se`, `<b>de</b>`, `aimer · se souvenir de · dépendre de · se moquer de`],
          [`acabar`, `<b>por</b> + inf.`, `finir <b>par</b>`]
        ]
      },
      compare: `<p>Les pièges principaux viennent de <b>em</b> et de <b>com</b>, là où le français dit « à », « de » ou rien du tout : <i lang="pt-PT">penso em ti</i> (je pense à toi), <i lang="pt-PT">sonho contigo</i> (je rêve de toi), <i lang="pt-PT">casou com a Ana</i> (il a épousé Ana).</p>
<p>Avec un infinitif, la préposition reste : <i lang="pt-PT">insisto em passar</i>, <i lang="pt-PT">desisti de fumar</i>, <i lang="pt-PT">penso em mudar</i>.</p>`,
      also: [
        `<b>França sans article</b> : on dit <i lang="pt-PT">ir para França</i>, <i lang="pt-PT">viver em França</i>, mais <i lang="pt-PT">gosto da França</i> ou <i lang="pt-PT">de França</i>, les deux se disent.`,
        `<b>Vouvoyer un aîné</b> : <i lang="pt-PT">lembra-se muito de Portugal?</i> Marta s'adresse à son grand-oncle à la 3<sup>e</sup> personne.`,
        `<b>A emigração</b> : dans les années 1960, des centaines de milliers de Portugais sont partis en France, souvent <i lang="pt-PT">a salto</i>, pour fuir la pauvreté, la dictature et la guerre coloniale.`
      ]
    }
  };

  /* ─── T15 — Teletrabalho: sim ou não? ────────── */
  var T15 = {
    id: `b1-15`, level: `B1`,
    title: `Teletrabalho: sim ou não?`,
    titleFr: `Télétravail : oui ou non ?`,
    theme: `Opinion · travail`,
    sentences: [
      [
        {w:`Desde a pandemia,`, p:`ˈdeʒdɨ ɐ pɐ̃dɨˈmiɐ`, t:`depuis la pandémie`},
        {w:`o teletrabalho tornou-se comum`, p:`u tɛlɛtɾɐˈbaʎu tuɾˈnosɨ kuˈmũ`, t:`le télétravail est devenu courant`},
        {w:`em Portugal.`, p:`ɐ̃j puɾtuˈɡaɫ`, t:`au Portugal`}
      ],
      [
        {w:`Por um lado,`, p:`puɾ ũ ˈladu`, t:`d'un côté`, x:1},
        {w:`tem vantagens evidentes:`, p:`ˈtɐ̃j vɐ̃ˈtaʒɐ̃jz iviˈdẽtɨʃ`, t:`il a des avantages évidents`},
        {w:`poupa-se tempo e dinheiro nos transportes.`, p:`ˈpopɐsɨ ˈtẽpu i diˈɲɐjɾu nuʃ tɾɐ̃ʃˈpɔɾtɨʃ`, t:`on économise du temps et de l'argent dans les transports`}
      ],
      [
        {w:`Além disso,`, p:`ɐˈlɐ̃j ˈdisu`, t:`de plus`, x:1},
        {w:`podemos organizar melhor o dia.`, p:`puˈdemuz ɔɾɡɐniˈzaɾ mɨˈʎɔɾ u ˈdiɐ`, t:`nous pouvons mieux organiser notre journée`}
      ],
      [
        {w:`Por outro lado,`, p:`puɾ ˈotɾu ˈladu`, t:`d'un autre côté`, x:1},
        {w:`há quem se sinta sozinho em casa.`, p:`ˈa ˈkɐ̃j sɨ ˈsĩtɐ sɔˈziɲu ɐ̃j ˈkazɐ`, t:`certains se sentent seuls chez eux`}
      ],
      [
        {w:`Aliás,`, p:`ɐliˈaʃ`, t:`d'ailleurs`},
        {w:`vários estudos mostram`, p:`ˈvaɾjuz ɨʃˈtuduʒ ˈmɔʃtɾɐ̃w`, t:`plusieurs études montrent`},
        {w:`que a falta de contacto`, p:`kɨ ɐ ˈfaɫtɐ dɨ kõˈtatu`, t:`que le manque de contact`},
        {w:`prejudica a criatividade.`, p:`pɾɨʒuˈdikɐ ɐ kɾiɐtiviˈdadɨ`, t:`nuit à la créativité`}
      ],
      [
        {w:`No entanto,`, p:`nu ẽˈtɐ̃tu`, t:`cependant`, x:1},
        {w:`voltar ao escritório todos os dias`, p:`voɫˈtaɾ aw ɨʃkɾiˈtɔɾju ˈtoduz uʒ ˈdiɐʃ`, t:`retourner au bureau tous les jours`},
        {w:`também não é a solução.`, p:`tɐ̃ˈbɐ̃j ˈnɐ̃w ˈɛ ɐ suluˈsɐ̃w`, t:`n'est pas non plus la solution`}
      ],
      [
        {w:`Ou seja,`, p:`ˈo ˈsɐʒɐ`, t:`autrement dit`, x:1},
        {w:`o ideal talvez seja um modelo híbrido:`, p:`u idiˈaɫ taɫˈveʃ ˈsɐʒɐ ũ muˈdelu ˈibɾidu`, t:`l'idéal serait peut-être un modèle hybride`},
        {w:`dois dias em casa,`, p:`ˈdojʒ ˈdiɐz ɐ̃j ˈkazɐ`, t:`deux jours à la maison`},
        {w:`três no escritório.`, p:`ˈtɾeʒ nu ɨʃkɾiˈtɔɾju`, t:`trois au bureau`}
      ],
      [
        {w:`Apesar de tudo,`, p:`ɐpɨˈzaɾ dɨ ˈtudu`, t:`malgré tout`, x:1},
        {w:`cada pessoa é diferente.`, p:`ˈkɐdɐ pɨˈsoɐ ˈɛ difɨˈɾẽtɨ`, t:`chaque personne est différente`}
      ],
      [
        {w:`Portanto,`, p:`puɾˈtɐ̃tu`, t:`par conséquent`},
        {w:`as empresas deviam ouvir os trabalhadores`, p:`ɐz ẽˈpɾezɐʒ dɨˈviɐ̃w oˈviɾ uʃ tɾɐbɐʎɐˈdoɾɨʃ`, t:`les entreprises devraient écouter les salariés`},
        {w:`antes de decidir.`, p:`ˈɐ̃tɨʒ dɨ dɨsiˈdiɾ`, t:`avant de décider`}
      ],
      [
        {w:`Em suma,`, p:`ɐ̃j ˈsumɐ`, t:`en somme`, x:1},
        {w:`o teletrabalho não é bom nem mau:`, p:`u tɛlɛtɾɐˈbaʎu ˈnɐ̃w ˈɛ ˈbõ ˈnɐ̃j ˈmaw`, t:`le télétravail n'est ni bon ni mauvais`},
        {w:`depende de como é feito.`, p:`dɨˈpẽdɨ dɨ ˈkomu ˈɛ ˈfɐjtu`, t:`tout dépend de la façon dont il est fait`}
      ],
      [
        {w:`Rui Mendes, programador`, p:`ˈʁuj ˈmẽdɨʃ pɾuɡɾɐmɐˈdoɾ`, t:`Rui Mendes, développeur`}
      ]
    ],

    vocabulary: [
      {w:`pandemia`, p:`pɐ̃dɨˈmiɐ`, fr:`pandémie`, b:`pandemia`, gr:`nom féminin`},
      {w:`tornar-se`, p:`tuɾˈnaɾsɨ`, fr:`devenir (changement durable)`, b:`tornar-se · verbe pronominal en -ar`, gr:`verbe`},
      {w:`comum`, p:`kuˈmũ`, fr:`courant, commun`, b:`comum (pl. comuns)`, gr:`adjectif invariable en genre`},
      {w:`por um lado`, p:`puɾ ũ ˈladu`, fr:`d'un côté ; por outro lado = d'un autre côté`, b:`lado`, gr:`connecteur`},
      {w:`vantagem`, p:`vɐ̃ˈtaʒɐ̃j`, fr:`avantage (féminin) ; desvantagem = inconvénient`, b:`vantagem (pl. vantagens)`, gr:`nom féminin`},
      {w:`evidente`, p:`iviˈdẽtɨ`, fr:`évident`, b:`evidente`, gr:`adjectif invariable en genre`},
      {w:`poupar`, p:`poˈpaɾ`, fr:`économiser, épargner`, b:`poupar · verbe en -ar`, gr:`verbe`},
      {w:`transporte`, p:`tɾɐ̃ʃˈpɔɾtɨ`, fr:`transport ; os transportes públicos = les transports en commun`, b:`transporte`, gr:`nom masculin`},
      {w:`além disso`, p:`ɐˈlɐ̃j ˈdisu`, fr:`de plus, en outre`, b:`além`, gr:`connecteur`},
      {w:`organizar`, p:`ɔɾɡɐniˈzaɾ`, fr:`organiser`, b:`organizar · verbe en -ar`, gr:`verbe`},
      {w:`há quem`, p:`ˈa ˈkɐ̃j`, fr:`certains, il y a des gens qui (+ conjonctif)`, b:`haver + quem`, gr:`expression`},
      {w:`aliás`, p:`ɐliˈaʃ`, fr:`d'ailleurs ; ou plutôt (pour se corriger)`, b:`aliás`, gr:`connecteur`},
      {w:`falta`, p:`ˈfaɫtɐ`, fr:`manque ; faute (sport) ; fazer falta = manquer`, b:`falta`, gr:`nom féminin`},
      {w:`contacto`, p:`kõˈtatu`, fr:`contact (Brésil : contato)`, b:`contacto`, gr:`nom masculin`},
      {w:`prejudicar`, p:`pɾɨʒudiˈkaɾ`, fr:`nuire à, porter préjudice à`, b:`prejudicar · verbe en -ar`, gr:`verbe`},
      {w:`criatividade`, p:`kɾiɐtiviˈdadɨ`, fr:`créativité`, b:`criativo + -idade`, gr:`nom féminin`},
      {w:`no entanto`, p:`nu ẽˈtɐ̃tu`, fr:`cependant, pourtant`, b:`entanto`, gr:`connecteur`},
      {w:`ou seja`, p:`ˈo ˈsɐʒɐ`, fr:`c'est-à-dire, autrement dit`, b:`ser`, gr:`connecteur`},
      {w:`ideal`, p:`idiˈaɫ`, fr:`idéal (nom et adjectif)`, b:`ideal (pl. ideais)`, gr:`nom / adjectif`},
      {w:`modelo`, p:`muˈdelu`, fr:`modèle`, b:`modelo`, gr:`nom masculin`},
      {w:`híbrido`, p:`ˈibɾidu`, fr:`hybride`, b:`híbrido, híbrida`, gr:`adjectif`},
      {w:`apesar de`, p:`ɐpɨˈzaɾ dɨ`, fr:`malgré ; apesar de tudo = malgré tout`, b:`apesar`, gr:`connecteur`},
      {w:`portanto`, p:`puɾˈtɐ̃tu`, fr:`donc, par conséquent`, b:`portanto`, gr:`connecteur`, ff:`≠ « pourtant » ! Portanto = donc. « Pourtant » se dit no entanto ou contudo.`},
      {w:`dever`, p:`dɨˈveɾ`, fr:`devoir ; deviam (imparfait) = ils devraient`, b:`dever · verbe en -er`, gr:`verbe`},
      {w:`em suma`, p:`ɐ̃j ˈsumɐ`, fr:`en somme, bref`, b:`suma`, gr:`connecteur`},
      {w:`mau`, p:`ˈmaw`, fr:`mauvais ; má = mauvaise`, b:`mau, má`, gr:`adjectif`}
    ],

    grammar: {
      key: `conectores`,
      cat: `Syntaxe avancée`,
      concept: `Les connecteurs : organiser une opinion`,
      excerpt: [
        `<mark>Por um lado</mark>, tem vantagens evidentes. <mark>Além disso</mark>, podemos organizar melhor o dia. <mark>Por outro lado</mark>, há quem se sinta sozinho.`,
        `<mark>Aliás</mark>, vários estudos mostram… <mark>No entanto</mark>, voltar ao escritório também não é a solução. <mark>Ou seja</mark>, o ideal talvez seja um modelo híbrido.`,
        `<mark>Portanto</mark>, as empresas deviam ouvir os trabalhadores. <mark>Em suma</mark>, depende de como é feito.`
      ],
      exp: `<p>Un texte d'opinion se tient grâce à ses connecteurs. Ils annoncent ce qui suit : un argument de plus, une objection, une reformulation, une conséquence, une conclusion.</p>
<p>Ils se placent en tête de phrase, suivis d'une virgule, et ne changent pas le verbe. Seuls <i lang="pt-PT">apesar de</i> (« malgré ») et <i lang="pt-PT">embora</i> (« bien que ») demandent une construction particulière : <i lang="pt-PT">apesar de</i> + nom ou infinitif, <i lang="pt-PT">embora</i> + conjonctif.</p>`,
      table: {
        head: [`Fonction`, `Connecteurs`, `En français`],
        rows: [
          [`deux côtés`, `<b>por um lado… por outro lado</b>`, `d'un côté… de l'autre`],
          [`ajout`, `<b>além disso</b>, também, ainda por cima`, `de plus, en outre`],
          [`précision`, `<b>aliás</b>`, `d'ailleurs`],
          [`opposition`, `<b>no entanto</b>, contudo, mas`, `cependant, pourtant`],
          [`reformulation`, `<b>ou seja</b>, isto é`, `c'est-à-dire`],
          [`concession`, `<b>apesar de</b> + nom, <b>embora</b> + conj.`, `malgré, bien que`],
          [`conséquence`, `<b>portanto</b>, por isso, assim`, `donc, par conséquent`],
          [`conclusion`, `<b>em suma</b>, em conclusão`, `en somme, bref`]
        ]
      },
      compare: `<p><b>Le piège n° 1</b> : <i lang="pt-PT">portanto</i> veut dire <b>« donc »</b>, pas « pourtant ». « Pourtant » se dit <i lang="pt-PT">no entanto</i> ou <i lang="pt-PT">contudo</i>.</p>
<p><i lang="pt-PT">Aliás</i> a aussi un sens de correction à l'oral : <i lang="pt-PT">segunda, aliás, terça</i> = « lundi, enfin non, mardi ».</p>`,
      also: [
        `<b>Há quem</b> + conjonctif : <i lang="pt-PT">há quem se sinta sozinho</i> = « certains se sentent seuls ».`,
        `<b>Deviam</b> : l'imparfait de <i lang="pt-PT">dever</i> sert de conditionnel : « elles devraient ».`,
        `<b>Se impersonnel</b> : <i lang="pt-PT">poupa-se tempo</i> = « on économise du temps ».`
      ]
    }
  };

  /* ─── T16 — Uma vaquinha para o Tiago ────────── */
  var T16 = {
    id: `b1-16`, level: `B1`,
    title: `Uma vaquinha para o Tiago`,
    titleFr: `Une cagnotte pour Tiago`,
    theme: `Amitié · expressions`,
    sentences: [
      [
        {w:`Esta semana,`, p:`ˈɛʃtɐ sɨˈmɐnɐ`, t:`cette semaine`},
        {w:`o velho carro do Tiago foi com os porcos:`, p:`u ˈvɛʎu ˈkaʁu du tiˈaɡu ˈfoj kõ uʃ ˈpɔɾkuʃ`, t:`la vieille voiture de Tiago a rendu l'âme`, x:1},
        {w:`o motor morreu.`, p:`u muˈtoɾ muˈʁew`, t:`le moteur est mort`}
      ],
      [
        {w:`Desde então,`, p:`ˈdeʒdɨ ẽˈtɐ̃w`, t:`depuis`},
        {w:`o Tiago anda com os azeites:`, p:`u tiˈaɡu ˈɐ̃dɐ kõ uz ɐˈzɐjtɨʃ`, t:`Tiago est de mauvaise humeur`, x:1},
        {w:`ninguém lhe pode dizer nada!`, p:`nĩˈɡɐ̃j ʎɨ ˈpɔdɨ diˈzeɾ ˈnadɐ`, t:`personne ne peut rien lui dire !`}
      ],
      [
        {w:`Para mais, chove a potes`, p:`ˈpɐɾɐ ˈmajʃ ˈʃɔvɨ ɐ ˈpɔtɨʃ`, t:`en plus, il pleut des cordes`, x:1},
        {w:`e ele tem de ir de autocarro`, p:`i ˈelɨ ˈtɐ̃j dɨ ˈiɾ dɨ awtɔˈkaʁu`, t:`et il doit prendre le bus`},
        {w:`para o trabalho.`, p:`ˈpɐɾɐ u tɾɐˈbaʎu`, t:`pour aller au travail`}
      ],
      [
        {w:`Os amigos tiveram uma ideia:`, p:`uz ɐˈmiɡuʃ tiˈvɛɾɐ̃w ˈumɐ iˈdɐjɐ`, t:`ses amis ont eu une idée`},
        {w:`fazer uma vaquinha`, p:`fɐˈzeɾ ˈumɐ vɐˈkiɲɐ`, t:`faire une cagnotte`, x:1},
        {w:`para lhe comprar uma bicicleta elétrica.`, p:`ˈpɐɾɐ ʎɨ kõˈpɾaɾ ˈumɐ bisiˈklɛtɐ iˈlɛtɾikɐ`, t:`pour lui acheter un vélo électrique`}
      ],
      [
        {w:`— Juntar o dinheiro`, p:`ʒũˈtaɾ u diˈɲɐjɾu`, t:`réunir l'argent`},
        {w:`não vai ser pera doce,`, p:`ˈnɐ̃w ˈvaj ˈseɾ ˈpeɾɐ ˈdosɨ`, t:`ça ne va pas être une partie de plaisir`, x:1},
        {w:`— avisou a Sofia.`, p:`ɐviˈzo ɐ suˈfiɐ`, t:`a prévenu Sofia`, ff:1}
      ],
      [
        {w:`Mas em três dias,`, p:`mɐz ɐ̃j ˈtɾeʒ ˈdiɐʃ`, t:`mais en trois jours`},
        {w:`vinte pessoas contribuíram.`, p:`ˈvĩtɨ pɨˈsoɐʃ kõtɾibuˈiɾɐ̃w`, t:`vingt personnes ont participé`}
      ],
      [
        {w:`O problema foi o Rui:`, p:`u pɾuˈblemɐ ˈfoj u ˈʁuj`, t:`le problème, ça a été Rui`},
        {w:`quase deu com a língua nos dentes`, p:`ˈkwazɨ ˈdew kõ ɐ ˈlĩɡwɐ nuʒ ˈdẽtɨʃ`, t:`il a failli vendre la mèche`, x:1},
        {w:`ao jantar.`, p:`aw ʒɐ̃ˈtaɾ`, t:`au dîner`}
      ],
      [
        {w:`— Rui, se falas,`, p:`ˈʁuj sɨ ˈfalɐʃ`, t:`Rui, si tu parles`},
        {w:`quem paga as favas és tu!`, p:`ˈkɐ̃j ˈpaɡɐ ɐʃ ˈfavɐz ˈɛʃ ˈtu`, t:`c'est toi qui paieras les pots cassés !`, x:1},
        {w:`— sussurrou a Marta.`, p:`susuˈʁo ɐ ˈmaɾtɐ`, t:`a chuchoté Marta`}
      ],
      [
        {w:`No sábado,`, p:`nu ˈsabɐdu`, t:`samedi`},
        {w:`entregaram-lhe a bicicleta,`, p:`ẽtɾɨˈɡaɾɐ̃wʎɨ ɐ bisiˈklɛtɐ`, t:`ils lui ont offert le vélo`},
        {w:`com um laço vermelho.`, p:`kõ ũ ˈlasu vɨɾˈmɐʎu`, t:`avec un nœud rouge`}
      ],
      [
        {w:`O Tiago ficou sem palavras…`, p:`u tiˈaɡu fiˈko sɐ̃j pɐˈlavɾɐʃ`, t:`Tiago est resté sans voix…`, x:1},
        {w:`e com um grande sorriso.`, p:`i kõ ũ ˈɡɾɐ̃dɨ suˈʁizu`, t:`et avec un grand sourire`}
      ],
      [
        {w:`— Afinal, não vale a pena andar com os azeites!`, p:`ɐfiˈnaɫ ˈnɐ̃w ˈvalɨ ɐ ˈpenɐ ɐ̃ˈdaɾ kõ uz ɐˈzɐjtɨʃ`, t:`finalement, ça ne sert à rien d'être de mauvaise humeur !`},
        {w:`— disse ele, a rir.`, p:`ˈdisɨ ˈelɨ ɐ ˈʁiɾ`, t:`a-t-il dit en riant`}
      ]
    ],

    vocabulary: [
      {w:`velho`, p:`ˈvɛʎu`, fr:`vieux, âgé ; ancien`, b:`velho, velha`, gr:`adjectif`},
      {w:`ir com os porcos`, p:`ˈiɾ kõ uʃ ˈpɔɾkuʃ`, fr:`rendre l'âme, mourir ; être fichu (familier, litt. « partir avec les cochons »)`, b:`porco = cochon`, gr:`expression`},
      {w:`motor`, p:`muˈtoɾ`, fr:`moteur`, b:`motor`, gr:`nom masculin`},
      {w:`morrer`, p:`muˈʁeɾ`, fr:`mourir`, b:`morrer · verbe en -er (participe : morto, morrido)`, gr:`verbe`},
      {w:`desde então`, p:`ˈdeʒdɨ ẽˈtɐ̃w`, fr:`depuis (lors)`, b:`então`, gr:`locution adverbiale`},
      {w:`estar com os azeites`, p:`ɨʃˈtaɾ kõ uz ɐˈzɐjtɨʃ`, fr:`être de mauvaise humeur, être mal luné (litt. « être avec les huiles d'olive »)`, b:`azeite = huile d'olive`, gr:`expression`},
      {w:`para mais`, p:`ˈpɐɾɐ ˈmajʃ`, fr:`en plus, de surcroît`, b:`mais`, gr:`locution`},
      {w:`chover a potes`, p:`ʃuˈveɾ ɐ ˈpɔtɨʃ`, fr:`pleuvoir des cordes (litt. « pleuvoir à pots »)`, b:`pote = pot`, gr:`expression`},
      {w:`fazer uma vaquinha`, p:`fɐˈzeɾ ˈumɐ vɐˈkiɲɐ`, fr:`faire une cagnotte, se cotiser (litt. « faire une petite vache »)`, b:`vaca + -inha`, gr:`expression`},
      {w:`não ser pera doce`, p:`ˈnɐ̃w ˈseɾ ˈpeɾɐ ˈdosɨ`, fr:`ne pas être facile, ne pas être une partie de plaisir (litt. « ne pas être une poire sucrée »)`, b:`pera = poire`, gr:`expression`},
      {w:`avisar`, p:`ɐviˈzaɾ`, fr:`prévenir, avertir`, b:`avisar · verbe en -ar`, gr:`verbe`, ff:`≠ « aviser » (apercevoir, décider). Avisar = prévenir quelqu'un.`},
      {w:`contribuir`, p:`kõtɾibuˈiɾ`, fr:`contribuer, participer`, b:`contribuir · verbe en -ir (contribuo, contribuis)`, gr:`verbe`},
      {w:`dar com a língua nos dentes`, p:`ˈdaɾ kõ ɐ ˈlĩɡwɐ nuʒ ˈdẽtɨʃ`, fr:`vendre la mèche (litt. « donner de la langue contre les dents »)`, b:`língua = langue`, gr:`expression`},
      {w:`pagar as favas`, p:`pɐˈɡaɾ ɐʃ ˈfavɐʃ`, fr:`payer les pots cassés (litt. « payer les fèves »)`, b:`fava = fève`, gr:`expression`},
      {w:`sussurrar`, p:`susuˈʁaɾ`, fr:`chuchoter, murmurer`, b:`sussurrar · verbe en -ar`, gr:`verbe`},
      {w:`laço`, p:`ˈlasu`, fr:`nœud (ruban) ; lien`, b:`laço`, gr:`nom masculin`},
      {w:`ficar sem palavras`, p:`fiˈkaɾ sɐ̃j pɐˈlavɾɐʃ`, fr:`rester sans voix`, b:`palavra = mot`, gr:`expression`},
      {w:`sorriso`, p:`suˈʁizu`, fr:`sourire (nom)`, b:`sorriso`, gr:`nom masculin`},
      {w:`não vale a pena`, p:`ˈnɐ̃w ˈvalɨ ɐ ˈpenɐ`, fr:`ça ne vaut pas la peine, inutile de`, b:`valer`, gr:`expression`}
    ],

    grammar: {
      key: `idiomaticas-b1`,
      cat: `Expressions idiomatiques`,
      concept: `Expressions imagées : <i lang="pt-PT">estar com os azeites</i>, <i lang="pt-PT">fazer uma vaquinha</i>…`,
      excerpt: [
        `O velho carro do Tiago <mark>foi com os porcos</mark>. Desde então, o Tiago <mark>anda com os azeites</mark>.`,
        `Para mais, <mark>chove a potes</mark>. Os amigos tiveram uma ideia: <mark>fazer uma vaquinha</mark>. — Não vai ser <mark>pera doce</mark>!`,
        `O Rui quase <mark>deu com a língua nos dentes</mark>. — Quem <mark>paga as favas</mark> és tu! O Tiago <mark>ficou sem palavras</mark>.`
      ],
      exp: `<p>Ces expressions sont typiques du Portugal : beaucoup se rattachent à la vie rurale et à la cuisine (l'huile d'olive, les fèves, les poires, les cochons). On les entend tous les jours, à la télévision comme au café.</p>
<p>Elles se conjuguent comme n'importe quel verbe : <i lang="pt-PT">estar</i> ou <i lang="pt-PT">andar com os azeites</i>, <i lang="pt-PT">foi com os porcos</i> (au passé), <i lang="pt-PT">quem paga as favas</i>.</p>`,
      table: {
        head: [`Expression`, `Mot à mot`, `Équivalent français`],
        rows: [
          [`<b>estar com os azeites</b>`, `être avec les huiles d'olive`, `être de mauvaise humeur`],
          [`<b>ir com os porcos</b>`, `partir avec les cochons`, `rendre l'âme, être fichu`],
          [`<b>fazer uma vaquinha</b>`, `faire une petite vache`, `faire une cagnotte`],
          [`<b>chover a potes</b>`, `pleuvoir à pots`, `pleuvoir des cordes`],
          [`<b>não ser pera doce</b>`, `ne pas être une poire sucrée`, `ne pas être une partie de plaisir`],
          [`<b>dar com a língua nos dentes</b>`, `donner de la langue contre les dents`, `vendre la mèche`],
          [`<b>pagar as favas</b>`, `payer les fèves`, `payer les pots cassés`],
          [`<b>ficar sem palavras</b>`, `rester sans mots`, `rester sans voix`]
        ]
      },
      compare: `<p>Le français et le portugais ont souvent la même idée avec une autre image : il pleut « des cordes » d'un côté, <i lang="pt-PT">a potes</i> de l'autre ; on paie « les pots cassés » ou <i lang="pt-PT">as favas</i>.</p>
<p><i lang="pt-PT">Fazer uma vaquinha</i> se dit aussi au Brésil. Les autres expressions de ce texte sont surtout portugaises : un Brésilien dirait <i lang="pt-BR">está de mau humor</i> plutôt que <i lang="pt-PT">está com os azeites</i>.</p>`,
      also: [
        `<b>Se + présent</b> pour une condition réelle : <i lang="pt-PT">se falas, quem paga as favas és tu</i> = « si tu parles, c'est toi qui paies ».`,
        `<b>Andar com</b> : <i lang="pt-PT">anda com os azeites</i> insiste sur la durée, « il est de mauvaise humeur depuis des jours ».`,
        `<b>A rir</b> : « en riant ». Le Portugal préfère <i lang="pt-PT">a</i> + infinitif au gérondif.`
      ]
    }
  };

  return [T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13, T14, T15, T16];

}());
