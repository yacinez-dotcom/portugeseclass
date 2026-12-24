/* ═══════════════════════════════════════════════
   BRIQUE VOCABULAIRE THÉMATIQUE — B2
   Format d'un thème : { theme, group, intro, br?, words:[…] }
   Format d'un mot : { w, p, fr, b, gr, ff?, br?, say? }
   RÈGLE : toutes les strings en backticks `...`
═══════════════════════════════════════════════ */
'use strict';

var B2_VOCAB_THEMATIC = [

  {
    theme: `Louer, acheter, habiter`, group: `Vie quotidienne`,
    intro: `Les annonces indiquent la typologie : un T2 a deux chambres plus le salon. La « caução » (dépôt de garantie) vaut souvent deux mois de loyer, parfois plus à Lisbonne.`,
    words: [
      {w:`inquilino`, p:`ĩkiˈlinu`, fr:`locataire`, b:`inquilino, inquilina`, gr:`nom masculin`},
      {w:`contrato de arrendamento`, p:`kõˈtɾatu dɨ ɐʁẽdɐˈmẽtu`, fr:`bail, contrat de location`, b:`arrendar = louer`, gr:`nom masculin`},
      {w:`caução`, p:`kawˈsɐ̃w`, fr:`caution, dépôt de garantie`, b:`caução (pl. cauções)`, gr:`nom féminin`},
      {w:`T2`, p:`ˈte ˈdojʃ`, fr:`appartement à deux chambres (T0 = studio, T1 = une chambre…)`, b:`tipologia`, gr:`nom masculin`, pw:1},
      {w:`assoalhada`, p:`ɐsuɐˈʎadɐ`, fr:`pièce habitable (chambre ou salon)`, b:`soalho = parquet`, gr:`nom féminin`},
      {w:`condomínio`, p:`kõduˈminju`, fr:`copropriété ; charges de copropriété`, b:`condomínio`, gr:`nom masculin`},
      {w:`recibo de renda`, p:`ʁɨˈsibu dɨ ˈʁẽdɐ`, fr:`quittance de loyer (émise en ligne aux Finanças)`, b:`recibo`, gr:`nom masculin`},
      {w:`despejo`, p:`dɨʃˈpɐʒu`, fr:`expulsion (d'un locataire)`, b:`despejar = vider, expulser`, gr:`nom masculin`},
      {w:`escritura`, p:`ɨʃkɾiˈtuɾɐ`, fr:`acte de vente (chez le notaire)`, b:`escrever → escritura`, gr:`nom féminin`, ff:`Escritura = acte notarié ; « l'écriture » se dit escrita.`},
      {w:`certificado energético`, p:`sɨɾtifiˈkadu inɨɾˈʒɛtiku`, fr:`diagnostic de performance énergétique (DPE)`, b:`certificado`, gr:`nom masculin`},
      {w:`remodelação`, p:`ʁɨmudɨlɐˈsɐ̃w`, fr:`rénovation, réaménagement ; remaniement (politique)`, b:`remodelar + -ção`, gr:`nom féminin`},
      {w:`gentrificação`, p:`ʒẽtɾifikɐˈsɐ̃w`, fr:`gentrification`, b:`gentrificar`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Commander un café comme un local`, group: `Vie quotidienne`,
    intro: `Chaque café a son nom, et il change entre Lisbonne et Porto. On commande au comptoir, debout, et on paie en partant.`,
    words: [
      {w:`meia de leite`, p:`ˈmɐjɐ dɨ ˈlɐjtɨ`, fr:`moitié café, moitié lait chaud, dans une tasse`, b:`meia = moitié`, gr:`nom féminin`},
      {w:`abatanado`, p:`ɐbɐtɐˈnadu`, fr:`café allongé à l'eau chaude (≈ americano)`, b:`abatanado`, gr:`nom masculin`},
      {w:`pingo`, p:`ˈpĩɡu`, fr:`expresso avec une goutte de lait (Lisbonne)`, b:`pingo = goutte`, gr:`nom masculin`},
      {w:`garoto`, p:`ɡɐˈɾotu`, fr:`petit café au lait pour enfants (Lisbonne)`, b:`garoto = gamin`, gr:`nom masculin`},
      {w:`cimbalino`, p:`sĩbɐˈlinu`, fr:`expresso, à Porto (de la marque de machines La Cimbali)`, b:`cimbalino`, gr:`nom masculin`},
      {w:`carioca de limão`, p:`kɐɾiˈɔkɐ dɨ liˈmɐ̃w`, fr:`infusion d'écorce de citron, servie dans une tasse à café`, b:`carioca`, gr:`nom masculin`},
      {w:`descafeinado`, p:`dɨʃkɐfɐjˈnadu`, fr:`déca`, b:`des- + cafeína`, gr:`nom masculin`},
      {w:`tosta mista`, p:`ˈtɔʃtɐ ˈmiʃtɐ`, fr:`croque-monsieur (jambon-fromage)`, b:`tosta`, gr:`nom féminin`},
      {w:`água das pedras`, p:`ˈaɡwɐ dɐʃ ˈpɛdɾɐʃ`, fr:`eau gazeuse naturelle (marque devenue nom commun)`, b:`água`, gr:`nom féminin`},
      {w:`lanche`, p:`ˈlɐ̃ʃɨ`, fr:`goûter, collation de l'après-midi`, b:`lanchar = goûter`, gr:`nom masculin`},
      {w:`ao balcão`, p:`aw baɫˈkɐ̃w`, fr:`au comptoir (moins cher qu'en salle)`, b:`balcão`, gr:`locution adverbiale`},
      {w:`chávena escaldada`, p:`ˈʃavɨnɐ ɨʃkaɫˈdadɐ`, fr:`tasse ébouillantée (préchauffée) : pour que le café reste chaud`, b:`escaldar = ébouillanter`, gr:`nom féminin`},
    ]
  },

  {
    theme: `Fêtes de juin`, group: `Culture portugaise`,
    intro: `En juin, chaque ville fête son saint : Santo António à Lisbonne (le 13), São João à Porto (le 24). On danse dans les rues décorées, entre sardines grillées et vin rouge.`,
    words: [
      {w:`Santos Populares`, p:`ˈsɐ̃tuʃ pupuˈlaɾɨʃ`, fr:`fêtes populaires de juin (Santo António, São João, São Pedro)`, b:`santo`, gr:`nom masculin pluriel`},
      {w:`arraial`, p:`ɐʁɐiˈaɫ`, fr:`fête de quartier en plein air, avec musique et grillades`, b:`arraial (pl. arraiais)`, gr:`nom masculin`},
      {w:`sardinha assada`, p:`sɐɾˈdiɲɐ ɐˈsadɐ`, fr:`sardine grillée, servie sur une tranche de pain`, b:`sardinha`, gr:`nom féminin`},
      {w:`marchas populares`, p:`ˈmaɾʃɐʃ pupuˈlaɾɨʃ`, fr:`défilé costumé des quartiers de Lisbonne, avenue da Liberdade, le 12 juin`, b:`marcha`, gr:`nom féminin pluriel`},
      {w:`bailarico`, p:`bajlɐˈɾiku`, fr:`bal populaire`, b:`baile + -arico`, gr:`nom masculin`},
      {w:`balão de São João`, p:`bɐˈlɐ̃w dɨ ˈsɐ̃w ʒuˈɐ̃w`, fr:`lanterne de papier qu'on lâche dans le ciel de Porto la nuit du 23 juin`, b:`balão = ballon`, gr:`nom masculin`},
      {w:`farturas`, p:`fɐɾˈtuɾɐʃ`, fr:`beignets en spirale saupoudrés de sucre et de cannelle (≈ churros)`, b:`fartura`, gr:`nom féminin pluriel`},
      {w:`casamenteiro`, p:`kɐzɐmẽˈtɐjɾu`, fr:`marieur ; Santo António, le saint casamenteiro, protège les amoureux`, b:`casamento + -eiro`, gr:`adjectif`},
      {w:`noivas de Santo António`, p:`ˈnojvɐʒ dɨ ˈsɐ̃tu ɐ̃ˈtɔnju`, fr:`couples mariés ensemble chaque année à Lisbonne le jour de Santo António`, b:`noiva = fiancée, mariée`, gr:`nom féminin pluriel`},
      {w:`quadra popular`, p:`ˈkwadɾɐ pupuˈlaɾ`, fr:`petit poème de quatre vers, piqué sur un drapeau dans le pot de basilic`, b:`quadra = quatrain`, gr:`nom féminin`},
      {w:`alho-porro`, p:`aʎuˈpoʁu`, fr:`poireau (on le fait sentir aux passants à la São João)`, b:`alho = ail`, gr:`nom masculin`},
      {w:`castanhas assadas`, p:`kɐʃˈtɐɲɐz ɐˈsadɐʃ`, fr:`châtaignes grillées, vendues dans la rue en automne`, b:`castanha`, gr:`nom féminin pluriel`}
    ]
  },

  {
    theme: `Grandes dates de l'histoire`, group: `Culture portugaise`,
    intro: `Des Découvertes au XVᵉ siècle jusqu'à l'entrée dans la CEE en 1986, en passant par 48 ans de dictature et la révolution des Œillets.`,
    words: [
      {w:`os Descobrimentos`, p:`uʒ dɨʃkubɾiˈmẽtuʃ`, fr:`les Grandes Découvertes (XVᵉ-XVIᵉ s.)`, b:`descobrir`, gr:`nom masculin pluriel`},
      {w:`caravela`, p:`kɐɾɐˈvɛlɐ`, fr:`caravelle`, b:`caravela`, gr:`nom féminin`},
      {w:`Infante D. Henrique`, p:`ĩˈfɐ̃tɨ ˈdõ ẽˈʁikɨ`, fr:`Henri le Navigateur (1394-1460), initiateur des explorations`, b:`infante = prince`, gr:`nom propre`, pw:1},
      {w:`Vasco da Gama`, p:`ˈvaʃku dɐ ˈɡɐmɐ`, fr:`navigateur, premier à atteindre l'Inde par la mer (1498)`, b:`Vasco da Gama`, gr:`nom propre`},
      {w:`Padrão dos Descobrimentos`, p:`pɐˈdɾɐ̃w duʒ dɨʃkubɾiˈmẽtuʃ`, fr:`monument aux Découvertes, à Belém`, b:`padrão = borne de pierre`, gr:`nom propre`},
      {w:`o Estado Novo`, p:`u ɨʃˈtadu ˈnovu`, fr:`la dictature de Salazar puis Caetano (1933-1974)`, b:`estado`, gr:`nom propre`},
      {w:`a PIDE`, p:`ɐ ˈpidɨ`, fr:`la police politique de l'Estado Novo`, b:`Polícia Internacional e de Defesa do Estado`, gr:`nom propre`},
      {w:`guerra colonial`, p:`ˈɡɛʁɐ kulunjˈaɫ`, fr:`guerre coloniale (Angola, Mozambique, Guinée, 1961-1974)`, b:`guerra`, gr:`nom féminin`},
      {w:`Capitães de Abril`, p:`kɐpiˈtɐ̃jʒ dɨ ɐˈbɾiɫ`, fr:`les jeunes officiers qui ont mené la révolution du 25 avril 1974`, b:`capitão (pl. capitães)`, gr:`nom masculin pluriel`},
      {w:`Revolução dos Cravos`, p:`ʁɨvuluˈsɐ̃w duʃ ˈkɾavuʃ`, fr:`révolution des Œillets, presque sans violence`, b:`revolução`, gr:`nom propre`},
      {w:`retornados`, p:`ʁɨtuɾˈnaduʃ`, fr:`Portugais rapatriés des anciennes colonies en 1975`, b:`retornar = revenir`, gr:`nom masculin pluriel`},
      {w:`adesão à CEE`, p:`ɐdɨˈzɐ̃w a ˈse ˈɛ ˈɛ`, fr:`entrée dans la Communauté européenne (1986)`, b:`adesão`, gr:`nom féminin`, pw:1}
    ]
  },

  {
    theme: `Le monde du travail`, group: `Sujets modernes`,
    intro: `Le contrat « sem termo » est l'équivalent du CDI. Les jeunes enchaînent souvent les contrats « a prazo » ou travaillent à « recibos verdes ».`,
    words: [
      {w:`contrato sem termo`, p:`kõˈtɾatu sɐ̃j ˈtɐɾmu`, fr:`CDI (contrat à durée indéterminée)`, b:`termo = terme`, gr:`nom masculin`},
      {w:`contrato a prazo`, p:`kõˈtɾatu ɐ ˈpɾazu`, fr:`CDD (contrat à durée déterminée)`, b:`prazo`, gr:`nom masculin`},
      {w:`período experimental`, p:`pɨˈɾiudu ɐjʃpɨɾimẽˈtaɫ`, fr:`période d'essai`, b:`período`, gr:`nom masculin`},
      {w:`despedimento`, p:`dɨʃpɨdiˈmẽtu`, fr:`licenciement ; ser despedido = être licencié`, b:`despedir + -mento`, gr:`nom masculin`, ff:`Despedir-se = dire au revoir ; despedir alguém = licencier quelqu'un.`},
      {w:`indemnização`, p:`ĩdɐmnizɐˈsɐ̃w`, fr:`indemnité`, b:`indemnizar`, gr:`nom féminin`, br:`indenização`},
      {w:`subsídio de desemprego`, p:`subˈsidju dɨ dɨzẽˈpɾeɡu`, fr:`allocation chômage`, b:`desemprego`, gr:`nom masculin`},
      {w:`sindicato`, p:`sĩdiˈkatu`, fr:`syndicat`, b:`sindicato`, gr:`nom masculin`},
      {w:`greve`, p:`ˈɡɾɛvɨ`, fr:`grève ; fazer greve = faire grève`, b:`greve`, gr:`nom féminin`},
      {w:`horas extraordinárias`, p:`ˈɔɾɐz ɐjʃtɾɐɔɾdiˈnaɾjɐʃ`, fr:`heures supplémentaires`, b:`extraordinário`, gr:`nom féminin pluriel`, br:`horas extras`},
      {w:`recursos humanos`, p:`ʁɨˈkuɾsuz uˈmɐnuʃ`, fr:`ressources humaines (RH)`, b:`recurso`, gr:`nom masculin pluriel`},
      {w:`trabalho por turnos`, p:`tɾɐˈbaʎu puɾ ˈtuɾnuʃ`, fr:`travail posté, en équipes (de jour / de nuit)`, b:`turno = équipe, poste`, gr:`nom masculin`},
      {w:`baixa de parentalidade`, p:`ˈbajʃɐ dɨ pɐɾẽtɐliˈdadɨ`, fr:`congé parental (licença parental, dans la loi)`, b:`parental`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Justice et sécurité`, group: `Société`,
    intro: `Deux polices : la PSP en ville, la GNR à la campagne et sur les routes. Les tribunaux sont souvent lents, et c'est un sujet récurrent dans la presse.`,
    words: [
      {w:`tribunal`, p:`tɾibuˈnaɫ`, fr:`tribunal`, b:`tribunal (pl. tribunais)`, gr:`nom masculin`},
      {w:`advogado`, p:`ɐdvuˈɡadu`, fr:`avocat (personne)`, b:`advogado, advogada`, gr:`nom masculin`, ff:`« L'avocat » (fruit) se dit abacate.`},
      {w:`juiz`, p:`ʒuˈiʃ`, fr:`juge ; juíza = juge (femme)`, b:`juiz (pl. juízes)`, gr:`nom masculin`},
      {w:`processo`, p:`pɾuˈsɛsu`, fr:`procès ; dossier, procédure`, b:`processo`, gr:`nom masculin`},
      {w:`multa`, p:`ˈmuɫtɐ`, fr:`amende ; levar uma multa = prendre une amende`, b:`multa ; multar`, gr:`nom féminin`},
      {w:`apresentar queixa`, p:`ɐpɾɨzẽˈtaɾ ˈkɐjʃɐ`, fr:`porter plainte`, b:`queixa = plainte`, gr:`expression`},
      {w:`arguido`, p:`ɐɾˈɡwidu`, fr:`mis en examen, suspect officiel (mot très fréquent dans la presse)`, b:`arguir`, gr:`nom masculin`},
      {w:`PSP`, p:`ˈpe ˈɛsɨ ˈpe`, fr:`Polícia de Segurança Pública : police urbaine`, b:`polícia`, gr:`nom féminin`, pw:1},
      {w:`GNR`, p:`ˈʒe ˈɛnɨ ˈɛʁɨ`, fr:`Guarda Nacional Republicana : gendarmerie`, b:`guarda`, gr:`nom féminin`, pw:1},
      {w:`direitos`, p:`diˈɾɐjtuʃ`, fr:`droits ; direitos humanos = droits de l'homme`, b:`direito`, gr:`nom masculin pluriel`},
      {w:`igualdade`, p:`iɡwaɫˈdadɨ`, fr:`égalité`, b:`igual + -dade`, gr:`nom féminin`},
      {w:`burla`, p:`ˈbuɾlɐ`, fr:`escroquerie, arnaque`, b:`burlar = escroquer`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Numérique et intelligence artificielle`, group: `Sujets modernes`,
    intro: `Le Portugal a son propre vocabulaire informatique, souvent différent du Brésil : on dit « palavra-passe » et « portátil ».`,
    words: [
      {w:`inteligência artificial`, p:`ĩtɨliˈʒẽsjɐ ɐɾtifisiˈaɫ`, fr:`intelligence artificielle (IA)`, b:`inteligência`, gr:`nom féminin`},
      {w:`algoritmo`, p:`aɫɡuˈɾitmu`, fr:`algorithme`, b:`algoritmo`, gr:`nom masculin`},
      {w:`dados pessoais`, p:`ˈdaduʃ pɨsuˈajʃ`, fr:`données personnelles ; RGPD = RGPD`, b:`dado`, gr:`nom masculin pluriel`},
      {w:`autenticação`, p:`awtẽtikɐˈsɐ̃w`, fr:`authentification ; autenticação de dois fatores = double authentification`, b:`autenticar`, gr:`nom féminin`},
      {w:`armazenamento`, p:`ɐɾmɐzɨnɐˈmẽtu`, fr:`stockage (de données)`, b:`armazém = entrepôt`, gr:`nom masculin`},
      {w:`carregador`, p:`kɐʁɨɡɐˈdoɾ`, fr:`chargeur`, b:`carregar + -dor`, gr:`nom masculin`},
      {w:`atualização`, p:`ɐtuɐlizɐˈsɐ̃w`, fr:`mise à jour`, b:`atualizar`, gr:`nom féminin`},
      {w:`nuvem`, p:`ˈnuvɐ̃j`, fr:`nuage ; le cloud (guardar na nuvem)`, b:`nuvem (pl. nuvens)`, gr:`nom féminin`},
      {w:`ciberataque`, p:`sibɛɾɐˈtakɨ`, fr:`cyberattaque`, b:`ciber- + ataque`, gr:`nom masculin`},
      {w:`burla informática`, p:`ˈbuɾlɐ ĩfuɾˈmatikɐ`, fr:`arnaque en ligne, hameçonnage`, b:`burla`, gr:`nom féminin`},
      {w:`ecrã tátil`, p:`ɛˈkɾɐ̃ ˈtatiɫ`, fr:`écran tactile`, b:`tátil`, gr:`nom masculin`, br:`tela sensível ao toque, touchscreen`},
      {w:`ligação`, p:`liɡɐˈsɐ̃w`, fr:`connexion ; lien (internet) ; appel téléphonique`, b:`ligar + -ção`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Créateurs portugais`, group: `Culture portugaise`,
    intro: `Architecture, peinture, cinéma, musique : quelques noms que tout Portugais connaît, et dont on parle dans les journaux.`,
    words: [
      {w:`Álvaro Siza`, p:`ˈaɫvɐɾu ˈsizɐ`, fr:`architecte de Porto, prix Pritzker 1992 (piscines de Leça, reconstruction du Chiado)`, b:`Siza Vieira`, gr:`nom propre`},
      {w:`Paula Rego`, p:`ˈpawlɐ ˈʁeɡu`, fr:`peintre (1935-2022) ; la Casa das Histórias, à Cascais, lui est consacrée`, b:`Paula Rego`, gr:`nom propre`},
      {w:`Manoel de Oliveira`, p:`mɐnuˈɛɫ dɨ ɔliˈvɐjɾɐ`, fr:`cinéaste de Porto, qui a tourné jusqu'à plus de 100 ans`, b:`Manoel de Oliveira`, gr:`nom propre`},
      {w:`Mariza`, p:`mɐˈɾizɐ`, fr:`chanteuse de fado, héritière d'Amália sur les scènes du monde`, b:`Mariza`, gr:`nom propre`},
      {w:`Madredeus`, p:`madɾɨˈdewʃ`, fr:`groupe des années 1990, révélé par le film Lisbon Story de Wim Wenders`, b:`Madre de Deus`, gr:`nom propre`},
      {w:`Festival da Canção`, p:`fɨʃtiˈvaɫ dɐ kɐ̃ˈsɐ̃w`, fr:`concours national qui choisit la chanson de l'Eurovision (victoire en 2017)`, b:`canção`, gr:`nom propre`},
      {w:`Lobo Antunes`, p:`ˈlobu ɐ̃ˈtunɨʃ`, fr:`romancier, ancien psychiatre militaire en Angola`, b:`António Lobo Antunes`, gr:`nom propre`},
      {w:`crónica`, p:`ˈkɾɔnikɐ`, fr:`chronique (texte d'opinion ou d'humeur dans la presse)`, b:`crónica ; cronista`, gr:`nom féminin`, br:`crônica`},
      {w:`exposição`, p:`ɐjʃpuziˈsɐ̃w`, fr:`exposition`, b:`expor → exposição`, gr:`nom féminin`},
      {w:`estreia`, p:`ɨʃˈtɾɐjɐ`, fr:`première (film, pièce), sortie en salles`, b:`estrear`, gr:`nom féminin`},
      {w:`realizador`, p:`ʁiɐlizɐˈdoɾ`, fr:`réalisateur (cinéma)`, b:`realizar + -dor`, gr:`nom masculin`, br:`diretor`},
      {w:`Acordo Ortográfico`, p:`ɐˈkoɾdu ɔɾtuˈɡɾafiku`, fr:`réforme de l'orthographe commune aux pays lusophones (1990, appliquée au Portugal depuis 2009)`, b:`acordo = accord`, gr:`nom propre`}
    ]
  },

  {
    theme: `Spécialités régionales`, group: `Culture portugaise`,
    intro: `Chaque région a ses plats et ses douceurs, souvent nées dans les couvents, d'où le nom de « doces conventuais ».`,
    words: [
      {w:`alheira`, p:`ɐˈʎɐjɾɐ`, fr:`saucisse de volaille et de pain, inventée par les juifs de Trás-os-Montes pour paraître manger du porc`, b:`alho → alheira`, gr:`nom féminin`},
      {w:`leitão da Bairrada`, p:`lɐjˈtɐ̃w dɐ bajˈʁadɐ`, fr:`cochon de lait rôti, spécialité de la région de Bairrada`, b:`leite → leitão`, gr:`nom masculin`},
      {w:`polvo à lagareiro`, p:`ˈpoɫvu a lɐɡɐˈɾɐjɾu`, fr:`poulpe rôti au four, pommes de terre écrasées et beaucoup d'huile d'olive`, b:`lagar = pressoir à huile`, gr:`nom masculin`},
      {w:`açorda`, p:`ɐˈsoɾdɐ`, fr:`soupe de pain à l'ail, à la coriandre et à l'œuf poché (Alentejo)`, b:`açorda`, gr:`nom féminin`},
      {w:`migas`, p:`ˈmiɡɐʃ`, fr:`pain émietté poêlé à l'ail, avec du porc (Alentejo)`, b:`miga = miette`, gr:`nom féminin pluriel`},
      {w:`arroz de pato`, p:`ɐˈʁoʒ dɨ ˈpatu`, fr:`riz au canard gratiné, avec du chouriço`, b:`pato = canard`, gr:`nom masculin`},
      {w:`ovos moles`, p:`ˈɔvuʒ ˈmɔlɨʃ`, fr:`douceur d'Aveiro à base de jaune d'œuf et de sucre, dans une hostie en forme de coquillage`, b:`ovo ; mole`, gr:`nom masculin pluriel`},
      {w:`queijada`, p:`kɐjˈʒadɐ`, fr:`petite tarte au fromage frais (célèbres à Sintra)`, b:`queijo → queijada`, gr:`nom féminin`},
      {w:`travesseiro`, p:`tɾɐvɨˈsɐjɾu`, fr:`feuilleté à la crème d'amandes de Sintra (litt. « oreiller »)`, b:`travesseiro`, gr:`nom masculin`},
      {w:`doces conventuais`, p:`ˈdosɨʃ kõvẽtuˈajʃ`, fr:`pâtisseries des couvents, riches en jaunes d'œufs`, b:`convento`, gr:`nom masculin pluriel`},
      {w:`bolo do caco`, p:`ˈbolu du ˈkaku`, fr:`pain plat de Madère, cuit sur une pierre et servi au beurre à l'ail`, b:`caco = tesson`, gr:`nom masculin`},
      {w:`ginja`, p:`ˈʒĩʒɐ`, fr:`griotte ; par extension, la liqueur (ginjinha)`, b:`ginja`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Portugal / Brésil : pièges du quotidien`, group: `PT-PT / PT-BR`, br: true,
    intro: `Certains mots changent de sens d'un côté à l'autre de l'Atlantique, parfois jusqu'au malentendu gênant.`,
    words: [
      {w:`peúgas`, p:`piˈuɡɐʃ`, fr:`chaussettes (Nord du Portugal ; à Lisbonne on dit aussi meias)`, b:`peúga`, gr:`nom féminin pluriel`, br:`meias`},
      {w:`cuecas`, p:`kuˈɛkɐʃ`, fr:`slip, culotte (pour homme et femme)`, b:`cueca`, gr:`nom féminin pluriel`, br:`cueca (homme), calcinha (femme)`},
      {w:`constipação`, p:`kõʃtipɐˈsɐ̃w`, fr:`rhume`, b:`constipado`, gr:`nom féminin`, ff:`Constipação = rhume, pas « constipation » (prisão de ventre).`, br:`resfriado`},
      {w:`esquentador`, p:`ɨʃkẽtɐˈdoɾ`, fr:`chauffe-eau à gaz`, b:`esquentar = chauffer`, gr:`nom masculin`, br:`aquecedor`},
      {w:`sanita`, p:`sɐˈnitɐ`, fr:`cuvette des toilettes`, b:`sanita`, gr:`nom féminin`, br:`vaso sanitário, privada`},
      {w:`betão`, p:`bɨˈtɐ̃w`, fr:`béton`, b:`betão`, gr:`nom masculin`, br:`concreto`},
      {w:`ementa`, p:`iˈmẽtɐ`, fr:`menu, carte (au restaurant)`, b:`ementa`, gr:`nom féminin`, br:`cardápio`},
      {w:`empregado de mesa`, p:`ẽpɾɨˈɡadu dɨ ˈmezɐ`, fr:`serveur`, b:`empregado`, gr:`nom masculin`, br:`garçom`},
      {w:`hospedeira de bordo`, p:`ɔʃpɨˈdɐjɾɐ dɨ ˈboɾdu`, fr:`hôtesse de l'air`, b:`hospedeira`, gr:`nom féminin`, br:`comissária de bordo, aeromoça`},
      {w:`miúdo`, p:`miˈudu`, fr:`gamin, gosse ; os miúdos = les enfants`, b:`miúdo, miúda`, gr:`nom masculin`, br:`garoto, criança`},
      {w:`ténis`, p:`ˈtɛniʃ`, fr:`baskets ; le tennis (sport)`, b:`ténis (invariable)`, gr:`nom masculin`, br:`tênis`},
      {w:`registo`, p:`ʁɨˈʒiʃtu`, fr:`enregistrement, registre ; registo civil = état civil`, b:`registar`, gr:`nom masculin`, br:`registro`}
    ]
  }

];
