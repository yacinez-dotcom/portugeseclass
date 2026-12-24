/* ═══════════════════════════════════════════════
   BRIQUE VOCABULAIRE THÉMATIQUE — B1
   Format d'un thème : { theme, group, intro, br?, words:[…] }
   Format d'un mot : { w, p, fr, b, gr, ff?, br?, say? }
   RÈGLE : toutes les strings en backticks `...`
═══════════════════════════════════════════════ */
'use strict';

var B1_VOCAB_THEMATIC = [

  {
    theme: `L'environnement`, group: `Sujets modernes`,
    intro: `Sécheresses, incendies, montée de la mer : le Portugal est en première ligne du changement climatique. Il produit aussi une grande part de son électricité avec le vent, l'eau et le soleil.`,
    words: [
      {w:`alterações climáticas`, p:`aɫtɨɾɐˈsõjʃ kliˈmatikɐʃ`, fr:`changement climatique (litt. « altérations climatiques »)`, b:`alteração`, gr:`nom féminin pluriel`},
      {w:`onda de calor`, p:`ˈõdɐ dɨ kɐˈloɾ`, fr:`vague de chaleur, canicule`, b:`onda ; calor`, gr:`nom féminin`},
      {w:`ambiente`, p:`ɐ̃biˈẽtɨ`, fr:`environnement ; ambiance`, b:`ambiente`, gr:`nom masculin`},
      {w:`poluição`, p:`puluiˈsɐ̃w`, fr:`pollution`, b:`poluir + -ção`, gr:`nom féminin`},
      {w:`seca`, p:`ˈsekɐ`, fr:`sécheresse ; (familier) corvée, ennui : que seca! = quelle barbe !`, b:`seca`, gr:`nom féminin`},
      {w:`reciclar`, p:`ʁɨsiˈklaɾ`, fr:`recycler`, b:`reciclar · verbe en -ar`, gr:`verbe`},
      {w:`ecoponto`, p:`ɛkɔˈpõtu`, fr:`point de tri (conteneurs : amarelo = emballages, azul = papier, verde = verre)`, b:`ecoponto`, gr:`nom masculin`},
      {w:`energia renovável`, p:`inɨɾˈʒiɐ ʁɨnuˈvavɛɫ`, fr:`énergie renouvelable`, b:`renovável (pl. renováveis)`, gr:`nom féminin`},
      {w:`painel solar`, p:`pajˈnɛɫ suˈlaɾ`, fr:`panneau solaire`, b:`painel (pl. painéis)`, gr:`nom masculin`},
      {w:`desperdício`, p:`dɨʃpɨɾˈdisju`, fr:`gaspillage`, b:`desperdiçar = gaspiller`, gr:`nom masculin`},
      {w:`sustentável`, p:`suʃtẽˈtavɛɫ`, fr:`durable (développement, tourisme…)`, b:`sustentável (pl. sustentáveis)`, gr:`adjectif`},
      {w:`subida do nível do mar`, p:`suˈbidɐ du ˈnivɛɫ du ˈmaɾ`, fr:`montée du niveau de la mer`, b:`subir → subida`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Institutions et politique`, group: `Société`,
    intro: `Le Portugal est une république semi-présidentielle. Le président est élu au suffrage direct, le Premier ministre est issu du Parlement. Le 25 avril 1974, la révolution des Œillets a mis fin à 48 ans de dictature.`,
    words: [
      {w:`Assembleia da República`, p:`ɐsẽˈblɐjɐ dɐ ʁɨˈpublikɐ`, fr:`le Parlement portugais (une seule chambre, à São Bento)`, b:`assembleia`, gr:`nom propre`},
      {w:`deputado`, p:`dɨpuˈtadu`, fr:`député`, b:`deputado, deputada`, gr:`nom masculin`},
      {w:`Presidente da República`, p:`pɾɨziˈdẽtɨ dɐ ʁɨˈpublikɐ`, fr:`président de la République (élu pour 5 ans, siège à Belém)`, b:`presidente`, gr:`nom masculin`},
      {w:`primeiro-ministro`, p:`pɾimɐjɾu miˈniʃtɾu`, fr:`Premier ministre`, b:`primeiro-ministro (pl. primeiros-ministros)`, gr:`nom masculin`},
      {w:`eleições`, p:`ilɐjˈsõjʃ`, fr:`élections ; as autárquicas = les municipales ; as legislativas = les législatives`, b:`eleição`, gr:`nom féminin pluriel`},
      {w:`votar`, p:`vuˈtaɾ`, fr:`voter`, b:`votar · verbe en -ar ; o voto = le vote`, gr:`verbe`},
      {w:`partido`, p:`pɐɾˈtidu`, fr:`parti politique ; aussi : cassé (partir = casser)`, b:`partido`, gr:`nom masculin`, ff:`Partir veut aussi dire « casser » : o copo está partido = le verre est cassé.`},
      {w:`lei`, p:`ˈlɐj`, fr:`loi`, b:`lei (pl. leis)`, gr:`nom féminin`},
      {w:`autarquia`, p:`awtɐɾˈkiɐ`, fr:`collectivité locale, municipalité`, b:`autarquia ; autarca = élu local`, gr:`nom féminin`},
      {w:`cravo`, p:`ˈkɾavu`, fr:`œillet, symbole du 25 avril 1974`, b:`cravo`, gr:`nom masculin`},
      {w:`ditadura`, p:`ditɐˈduɾɐ`, fr:`dictature (l'Estado Novo de Salazar, 1933-1974)`, b:`ditadura`, gr:`nom féminin`},
      {w:`liberdade`, p:`libɨɾˈdadɨ`, fr:`liberté ; 25 de Abril, Dia da Liberdade`, b:`livre + -dade`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Les médias`, group: `Sujets modernes`,
    intro: `On regarde le « telejornal » (journal télévisé) sur RTP, SIC ou TVI. On lit la presse en ligne, et à la radio, les matinales de TSF ou de la Antena 1.`,
    words: [
      {w:`telejornal`, p:`tɛlɛʒuɾˈnaɫ`, fr:`journal télévisé`, b:`telejornal (pl. telejornais)`, gr:`nom masculin`},
      {w:`imprensa`, p:`ĩˈpɾẽsɐ`, fr:`presse`, b:`imprensa`, gr:`nom féminin`},
      {w:`jornalista`, p:`ʒuɾnɐˈliʃtɐ`, fr:`journaliste`, b:`jornal + -ista`, gr:`nom masculin et féminin`},
      {w:`manchete`, p:`mɐ̃ˈʃɛtɨ`, fr:`gros titre, une`, b:`manchete`, gr:`nom féminin`},
      {w:`reportagem`, p:`ʁɨpuɾˈtaʒɐ̃j`, fr:`reportage (féminin)`, b:`reportagem (pl. reportagens)`, gr:`nom féminin`},
      {w:`comentador`, p:`kumẽtɐˈdoɾ`, fr:`commentateur, éditorialiste télé (très présents dans les débats portugais)`, b:`comentar + -dor`, gr:`nom masculin`},
      {w:`canal`, p:`kɐˈnaɫ`, fr:`chaîne (télé, YouTube)`, b:`canal (pl. canais)`, gr:`nom masculin`},
      {w:`emissão`, p:`imiˈsɐ̃w`, fr:`émission, diffusion ; em direto = en direct`, b:`emitir + -ção`, gr:`nom féminin`},
      {w:`notícias falsas`, p:`nuˈtisjɐʃ ˈfaɫsɐʃ`, fr:`fausses informations, fake news`, b:`falso`, gr:`nom féminin pluriel`},
      {w:`redes sociais`, p:`ˈʁedɨʃ susiˈajʃ`, fr:`réseaux sociaux`, b:`rede = réseau, filet`, gr:`nom féminin pluriel`},
      {w:`assinatura`, p:`ɐsinɐˈtuɾɐ`, fr:`abonnement ; signature`, b:`assinar = signer, s'abonner`, gr:`nom féminin`},
      {w:`publicidade`, p:`publisiˈdadɨ`, fr:`publicité ; um anúncio = une annonce, un spot`, b:`público + -idade`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Argent et économie`, group: `Vie quotidienne`,
    intro: `Le salaire est versé en 14 mensualités, avec un mois en plus à Noël et un autre en été. La « renda » est le loyer : c'est un des grands sujets à Lisbonne.`,
    words: [
      {w:`salário mínimo`, p:`sɐˈlaɾju ˈminimu`, fr:`salaire minimum`, b:`salário`, gr:`nom masculin`},
      {w:`subsídio de Natal`, p:`subˈsidju dɨ nɐˈtaɫ`, fr:`13ᵉ mois (versé en novembre-décembre) ; subsídio de férias = 14ᵉ mois`, b:`subsídio`, gr:`nom masculin`},
      {w:`renda`, p:`ˈʁẽdɐ`, fr:`loyer ; aussi : dentelle`, b:`renda`, gr:`nom féminin`, ff:`≠ « rente ». A renda = le loyer. Au Brésil : aluguel ; et renda = revenu.`, br:`aluguel`},
      {w:`fiador`, p:`fiɐˈdoɾ`, fr:`garant (pour louer un logement)`, b:`fiador, fiadora`, gr:`nom masculin`},
      {w:`crédito à habitação`, p:`ˈkɾɛditu a ɐbitɐˈsɐ̃w`, fr:`prêt immobilier`, b:`crédito`, gr:`nom masculin`},
      {w:`juros`, p:`ˈʒuɾuʃ`, fr:`intérêts (d'un prêt) ; taxa de juro = taux d'intérêt`, b:`juro`, gr:`nom masculin pluriel`},
      {w:`inflação`, p:`ĩflɐˈsɐ̃w`, fr:`inflation`, b:`inflação`, gr:`nom féminin`},
      {w:`IVA`, p:`ˈivɐ`, fr:`TVA (Imposto sobre o Valor Acrescentado)`, b:`IVA`, gr:`nom masculin`},
      {w:`poupança`, p:`poˈpɐ̃sɐ`, fr:`épargne, économies`, b:`poupar → poupança`, gr:`nom féminin`},
      {w:`conta à ordem`, p:`ˈkõtɐ a ˈɔɾdɐ̃j`, fr:`compte courant`, b:`conta`, gr:`nom féminin`},
      {w:`recibos verdes`, p:`ʁɨˈsibuʒ ˈveɾdɨʃ`, fr:`statut d'indépendant (litt. « reçus verts », la facture du travailleur indépendant)`, b:`recibo`, gr:`nom masculin pluriel`},
      {w:`MB Way`, p:`ɛmɨˈbe ˈwɐj`, fr:`application de paiement entre particuliers, utilisée partout au Portugal`, b:`MB = Multibanco`, gr:`nom masculin`, pw:1}
    ]
  },

  {
    theme: `Papiers et administration`, group: `Vie quotidienne`,
    intro: `Pour vivre au Portugal, le NIF (numéro fiscal) est indispensable : on le demande pour un contrat, une facture, même pour une carte de fidélité. Beaucoup de démarches se font à la Loja do Cidadão, un guichet unique.`,
    words: [
      {w:`cartão de cidadão`, p:`kɐɾˈtɐ̃w dɨ sidɐˈdɐ̃w`, fr:`carte d'identité portugaise`, b:`cidadão (pl. cidadãos)`, gr:`nom masculin`},
      {w:`NIF`, p:`ˈnif`, fr:`numéro d'identification fiscale ; « Contribuinte? » = « Avec NIF sur la facture ? »`, b:`Número de Identificação Fiscal`, gr:`nom masculin`},
      {w:`Finanças`, p:`fiˈnɐ̃sɐʃ`, fr:`le fisc, les impôts (as Finanças)`, b:`finança`, gr:`nom féminin pluriel`},
      {w:`IRS`, p:`iɛˈʁɛsɨ`, fr:`impôt sur le revenu ; entregar o IRS = déclarer ses revenus`, b:`Imposto sobre o Rendimento`, gr:`nom masculin`},
      {w:`Segurança Social`, p:`sɨɡuˈɾɐ̃sɐ susiˈaɫ`, fr:`sécurité sociale (retraites, allocations)`, b:`segurança`, gr:`nom féminin`},
      {w:`Loja do Cidadão`, p:`ˈlɔʒɐ du sidɐˈdɐ̃w`, fr:`maison de services publics, guichet unique`, b:`loja`, gr:`nom propre`},
      {w:`senha`, p:`ˈsɐɲɐ`, fr:`ticket (file d'attente) ; mot de passe`, b:`senha`, gr:`nom féminin`},
      {w:`marcação`, p:`mɐɾkɐˈsɐ̃w`, fr:`rendez-vous (administratif, chez le coiffeur) ; marcar = prendre rendez-vous`, b:`marcar + -ção`, gr:`nom féminin`},
      {w:`certidão`, p:`sɨɾtiˈdɐ̃w`, fr:`extrait officiel (certidão de nascimento = acte de naissance)`, b:`certidão (pl. certidões)`, gr:`nom féminin`},
      {w:`prazo`, p:`ˈpɾazu`, fr:`délai, date limite`, b:`prazo`, gr:`nom masculin`},
      {w:`preencher`, p:`pɾiẽˈʃeɾ`, fr:`remplir (un formulaire)`, b:`preencher · verbe en -er`, gr:`verbe`},
      {w:`impresso`, p:`ĩˈpɾɛsu`, fr:`formulaire (papier) ; aussi : imprimé`, b:`imprimir → impresso`, gr:`nom masculin`}
    ]
  },

  {
    theme: `Santé et société`, group: `Société`,
    intro: `Le SNS (Serviço Nacional de Saúde) est le système public. Chaque habitant peut avoir un « médico de família ». La population vieillit vite, et la question des retraites et des maisons de retraite est très présente.`,
    words: [
      {w:`médico de família`, p:`ˈmɛdiku dɨ fɐˈmiljɐ`, fr:`médecin traitant, généraliste`, b:`médico`, gr:`nom masculin`},
      {w:`cartão de utente`, p:`kɐɾˈtɐ̃w dɨ uˈtẽtɨ`, fr:`carte d'usager du SNS ; utente = usager (d'un service public)`, b:`utente`, gr:`nom masculin`},
      {w:`farmácia de serviço`, p:`fɐɾˈmasjɐ dɨ sɨɾˈvisu`, fr:`pharmacie de garde`, b:`farmácia`, gr:`nom féminin`},
      {w:`baixa médica`, p:`ˈbajʃɐ ˈmɛdikɐ`, fr:`arrêt maladie ; estar de baixa = être en arrêt`, b:`baixa`, gr:`nom féminin`},
      {w:`vacina`, p:`vɐˈsinɐ`, fr:`vaccin`, b:`vacina ; vacinar`, gr:`nom féminin`},
      {w:`seguro de saúde`, p:`sɨˈɡuɾu dɨ sɐˈudɨ`, fr:`assurance santé privée (≈ mutuelle)`, b:`seguro`, gr:`nom masculin`},
      {w:`taxa moderadora`, p:`ˈtaʃɐ mudɨɾɐˈdoɾɐ`, fr:`ticket modérateur (petite somme payée au SNS)`, b:`taxa`, gr:`nom féminin`},
      {w:`reforma`, p:`ʁɨˈfɔɾmɐ`, fr:`retraite ; reformado = retraité`, b:`reforma`, gr:`nom féminin`, ff:`≠ « réforme » seulement : a reforma = la retraite. Estar reformado = être à la retraite.`, br:`aposentadoria`},
      {w:`lar de idosos`, p:`ˈlaɾ dɨ iˈdɔzuʃ`, fr:`maison de retraite`, b:`lar = foyer ; idoso = personne âgée`, gr:`nom masculin`},
      {w:`idoso`, p:`iˈdozu`, fr:`personne âgée ; âgé`, b:`idoso, idosa [iˈdɔzɐ]`, gr:`nom / adjectif`},
      {w:`esperança de vida`, p:`ɨʃpɨˈɾɐ̃sɐ dɨ ˈvidɐ`, fr:`espérance de vie`, b:`esperança`, gr:`nom féminin`},
      {w:`lista de espera`, p:`ˈliʃtɐ dɨ ɨʃˈpɛɾɐ`, fr:`liste d'attente`, b:`espera`, gr:`nom féminin`}
    ]
  },

  {
    theme: `La littérature portugaise`, group: `Culture portugaise`,
    intro: `Camões est le poète national, Pessoa le grand nom du XXᵉ siècle. José Saramago a reçu le prix Nobel en 1998, le seul de la langue portugaise.`,
    words: [
      {w:`obra-prima`, p:`ɔbɾɐˈpɾimɐ`, fr:`chef-d'œuvre`, b:`obra-prima (pl. obras-primas)`, gr:`nom féminin`},
      {w:`conto`, p:`ˈkõtu`, fr:`conte, nouvelle`, b:`conto ; contar = raconter`, gr:`nom masculin`},
      {w:`poesia`, p:`puɨˈziɐ`, fr:`poésie`, b:`poesia ; poema = poème (masculin)`, gr:`nom féminin`},
      {w:`personagem`, p:`pɨɾsuˈnaʒɐ̃j`, fr:`personnage`, b:`personagem (pl. personagens)`, gr:`nom féminin (ou masculin)`},
      {w:`Prémio Nobel`, p:`ˈpɾɛmju nuˈbɛɫ`, fr:`prix Nobel ; Brésil : Prêmio`, b:`prémio`, gr:`nom masculin`, br:`Prêmio Nobel`},
      {w:`Eça de Queirós`, p:`ˈɛsɐ dɨ kɐjˈɾɔʃ`, fr:`romancier réaliste du XIXᵉ s. (Os Maias, O Crime do Padre Amaro)`, b:`Eça de Queirós`, gr:`nom propre`},
      {w:`Sophia de Mello Breyner`, p:`suˈfiɐ dɨ ˈmɛlu ˈbɾɐjnɐɾ`, fr:`poétesse (1919-2004), la mer et la lumière ; ses vers sont dans les écoles`, b:`Sophia de Mello Breyner Andresen`, gr:`nom propre`},
      {w:`Florbela Espanca`, p:`floɾˈbɛlɐ ɨʃˈpɐ̃kɐ`, fr:`poétesse de l'Alentejo (1894-1930), sonnets passionnés`, b:`Florbela Espanca`, gr:`nom propre`},
      {w:`Ensaio sobre a Cegueira`, p:`ẽˈsaju ˈsobɾɨ ɐ sɨˈɡɐjɾɐ`, fr:`« L'Aveuglement », roman de Saramago (1995)`, b:`cegueira = cécité`, gr:`titre`},
      {w:`livraria`, p:`livɾɐˈɾiɐ`, fr:`librairie (la Bertrand, à Lisbonne, est la plus ancienne du monde encore ouverte)`, b:`livro + -aria`, gr:`nom féminin`, ff:`Livraria = librairie ; la bibliothèque se dit biblioteca.`},
      {w:`biblioteca`, p:`bibliuˈtɛkɐ`, fr:`bibliothèque`, b:`biblioteca`, gr:`nom féminin`},
      {w:`Feira do Livro`, p:`ˈfɐjɾɐ du ˈlivɾu`, fr:`salon du livre de Lisbonne, chaque printemps au parc Eduardo VII`, b:`feira`, gr:`nom propre`}
    ]
  },

  {
    theme: `Petiscos et tascas`, group: `Culture portugaise`,
    intro: `Les petiscos sont de petits plats à partager, servis dans les « tascas », des bistrots simples. On les accompagne d'une bière pression : « imperial » à Lisbonne, « fino » à Porto.`,
    words: [
      {w:`petisco`, p:`pɨˈtiʃku`, fr:`petit plat à partager (≈ tapas) ; petiscar = grignoter`, b:`petisco`, gr:`nom masculin`},
      {w:`tasca`, p:`ˈtaʃkɐ`, fr:`bistrot populaire, petite taverne`, b:`tasca`, gr:`nom féminin`},
      {w:`fino`, p:`ˈfinu`, fr:`bière pression (à Porto et dans le Nord) ; à Lisbonne : imperial`, b:`fino`, gr:`nom masculin`},
      {w:`caracóis`, p:`kɐɾɐˈkɔjʃ`, fr:`petits escargots (l'été, avec une bière)`, b:`caracol (pl. caracóis)`, gr:`nom masculin pluriel`},
      {w:`pica-pau`, p:`pikɐˈpaw`, fr:`dés de bœuf en sauce avec pickles (litt. « pic-vert »)`, b:`pica-pau`, gr:`nom masculin`},
      {w:`moelas`, p:`muˈɛlɐʃ`, fr:`gésiers de poulet en sauce tomate`, b:`moela`, gr:`nom féminin pluriel`},
      {w:`prego`, p:`ˈpɾɛɡu`, fr:`sandwich au steak (litt. « clou »)`, b:`prego`, gr:`nom masculin`},
      {w:`pastel de bacalhau`, p:`pɐʃˈtɛɫ dɨ bɐkɐˈʎaw`, fr:`beignet de morue (à Porto : bolinho de bacalhau)`, b:`pastel (pl. pastéis)`, gr:`nom masculin`},
      {w:`amêijoas`, p:`ɐˈmɐjʒuɐʃ`, fr:`palourdes ; à Bulhão Pato = à l'ail, à la coriandre et au citron`, b:`amêijoa`, gr:`nom féminin pluriel`},
      {w:`chouriço assado`, p:`ʃoˈɾisu ɐˈsadu`, fr:`chorizo flambé à l'eau-de-vie, sur un plat en terre`, b:`chouriço`, gr:`nom masculin`},
      {w:`queijo da serra`, p:`ˈkɐjʒu dɐ ˈsɛʁɐ`, fr:`fromage de brebis coulant de la Serra da Estrela`, b:`queijo`, gr:`nom masculin`},
      {w:`ginjinha`, p:`ʒĩˈʒiɲɐ`, fr:`liqueur de griotte, servie au verre au Rossio ou à Óbidos (dans un gobelet en chocolat)`, b:`ginja + -inha`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Régions et habitants`, group: `Culture portugaise`,
    intro: `Le Portugal est divisé entre le littoral, peuplé, et l'intérieur, qui se vide. Chaque région a ses surnoms : les Lisboètes sont des « alfacinhas », les habitants de Porto des « tripeiros ».`,
    words: [
      {w:`litoral`, p:`lituˈɾaɫ`, fr:`littoral, côte`, b:`litoral`, gr:`nom masculin`},
      {w:`interior`, p:`ĩtɨɾiˈoɾ`, fr:`l'intérieur du pays (rural, moins peuplé)`, b:`interior`, gr:`nom masculin`},
      {w:`Trás-os-Montes`, p:`tɾazuʒˈmõtɨʃ`, fr:`région du Nord-Est, « derrière les montagnes », terre de granit et de châtaignes`, b:`trás = derrière`, gr:`nom propre`},
      {w:`Beiras`, p:`ˈbɐjɾɐʃ`, fr:`régions du Centre (Beira Alta, Beira Baixa, Beira Litoral)`, b:`beira = bord`, gr:`nom propre`},
      {w:`Ribatejo`, p:`ʁibɐˈtɐʒu`, fr:`plaine du Tage : chevaux, taureaux, campinos`, b:`riba + Tejo`, gr:`nom propre`},
      {w:`alfacinha`, p:`aɫfɐˈsiɲɐ`, fr:`Lisboète (litt. « petite laitue »)`, b:`alface = laitue`, gr:`nom masculin et féminin`},
      {w:`tripeiro`, p:`tɾiˈpɐjɾu`, fr:`habitant de Porto (« mangeur de tripes », les tripas à moda do Porto)`, b:`tripa + -eiro`, gr:`nom masculin`},
      {w:`lisboeta`, p:`liʒbuˈetɐ`, fr:`lisboète (adjectif et nom)`, b:`Lisboa + -eta`, gr:`nom / adjectif`},
      {w:`portuense`, p:`puɾtuˈẽsɨ`, fr:`de Porto (registre neutre)`, b:`Porto + -ense`, gr:`nom / adjectif`},
      {w:`algarvio`, p:`aɫɡɐɾˈviu`, fr:`algarvien, de l'Algarve`, b:`algarvio, algarvia`, gr:`nom / adjectif`},
      {w:`açoriano`, p:`ɐsuɾiˈɐnu`, fr:`açorien, des Açores`, b:`açoriano, açoriana`, gr:`nom / adjectif`},
      {w:`desertificação`, p:`dɨzɨɾtifikɐˈsɐ̃w`, fr:`désertification (rurale : villages qui se vident)`, b:`deserto + -ficação`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Portugal / Brésil : grammaire et usages`, group: `PT-PT / PT-BR`, br: true,
    intro: `Au niveau B1, les différences ne sont plus seulement dans le vocabulaire. La place des pronoms, le gérondif et la façon de s'adresser aux gens changent aussi.`,
    words: [
      {w:`estou a falar`, p:`ɨʃˈto ɐ fɐˈlaɾ`, fr:`je suis en train de parler (estar a + infinitif)`, b:`estar a`, gr:`périphrase`, br:`estou falando`},
      {w:`diz-me`, p:`ˈdiʃmɨ`, fr:`dis-moi (pronom après le verbe)`, b:`dizer + me`, gr:`verbe + pronom`, br:`me diz`},
      {w:`o senhor / a senhora`, p:`u sɨˈɲoɾ ɐ sɨˈɲoɾɐ`, fr:`vous (politesse) ; le Brésil dit plutôt você ou o senhor pour les aînés`, b:`senhor`, gr:`pronom de politesse`, br:`você`, pw:1},
      {w:`bicha`, p:`ˈbiʃɐ`, fr:`file d'attente (usage traditionnel ; on dit de plus en plus fila)`, b:`bicha`, gr:`nom féminin`, br:`fila (bicha est une insulte au Brésil !)`},
      {w:`propina`, p:`pɾuˈpinɐ`, fr:`frais de scolarité (université)`, b:`propina`, gr:`nom féminin`, ff:`Au Brésil, propina = pot-de-vin !`, br:`mensalidade`},
      {w:`ecrã`, p:`ɛˈkɾɐ̃`, fr:`écran`, b:`ecrã (pl. ecrãs)`, gr:`nom masculin`, br:`tela`},
      {w:`apelido`, p:`ɐpɨˈlidu`, fr:`nom de famille`, b:`apelido`, gr:`nom masculin`, ff:`Au Brésil, apelido = surnom.`, br:`sobrenome`},
      {w:`montra`, p:`ˈmõtɾɐ`, fr:`vitrine (de magasin)`, b:`montra`, gr:`nom féminin`, br:`vitrine`},
      {w:`camião`, p:`kɐmiˈɐ̃w`, fr:`camion`, b:`camião (pl. camiões)`, gr:`nom masculin`, br:`caminhão`},
      {w:`bué`, p:`ˈbwɛ`, fr:`très, beaucoup (argot des jeunes Lisboètes, venu d'Angola) : bué fixe = trop cool`, b:`bué`, gr:`adverbe familier`, br:`muito, pra caramba`},
      {w:`contacto / facto`, p:`kõˈtatu ˈfatu`, fr:`contact / fait : le Portugal garde le c de contacto et facto ; il a disparu dans ótimo, ação`, b:`Acordo Ortográfico de 1990`, gr:`orthographe`, br:`contato / fato`, pw:1},
      {w:`peão`, p:`piˈɐ̃w`, fr:`piéton`, b:`peão (pl. peões)`, gr:`nom masculin`, br:`pedestre`},
    ]
  }

];
