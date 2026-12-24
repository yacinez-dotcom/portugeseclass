/* ═══════════════════════════════════════════════
   BRIQUE VOCABULAIRE THÉMATIQUE — A2
   Format d'un thème : { theme, group, intro, br?, words:[…] }
   Format d'un mot : { w, p, fr, b, gr, ff?, br?, say? }
   RÈGLE : toutes les strings en backticks `...`
═══════════════════════════════════════════════ */
'use strict';

var A2_VOCAB_THEMATIC = [

  {
    theme: `Voyager`, group: `Vie quotidienne`,
    intro: `De la réservation à l'arrivée. Au Portugal, beaucoup de logements touristiques sont des « alojamentos locais », loués par des particuliers.`,
    words: [
      {w:`aeroporto`, p:`ɐɛɾuˈpoɾtu`, fr:`aéroport`, b:`aeroporto`, gr:`nom masculin`},
      {w:`bagagem`, p:`bɐˈɡaʒɐ̃j`, fr:`bagages (singulier collectif)`, b:`bagagem (pl. bagagens)`, gr:`nom féminin`},
      {w:`passaporte`, p:`pasɐˈpɔɾtɨ`, fr:`passeport`, b:`passaporte`, gr:`nom masculin`},
      {w:`reserva`, p:`ʁɨˈzɛɾvɐ`, fr:`réservation`, b:`reserva ; reservar = réserver`, gr:`nom féminin`},
      {w:`quarto duplo`, p:`ˈkwaɾtu ˈduplu`, fr:`chambre double ; quarto individual = chambre simple`, b:`quarto`, gr:`nom masculin`},
      {w:`partida`, p:`pɐɾˈtidɐ`, fr:`départ`, b:`partida`, gr:`nom féminin`},
      {w:`chegada`, p:`ʃɨˈɡadɐ`, fr:`arrivée`, b:`chegada`, gr:`nom féminin`},
      {w:`atraso`, p:`ɐˈtɾazu`, fr:`retard`, b:`atraso`, gr:`nom masculin`},
      {w:`cancelar`, p:`kɐ̃sɨˈlaɾ`, fr:`annuler`, b:`cancelar · verbe en -ar`, gr:`verbe`},
      {w:`mapa`, p:`ˈmapɐ`, fr:`carte, plan (masculin !)`, b:`mapa`, gr:`nom masculin`},
      {w:`alojamento local`, p:`ɐluʒɐˈmẽtu luˈkaɫ`, fr:`location touristique chez un particulier`, b:`alojamento`, gr:`nom masculin`}
    ]
  },

  {
    theme: `La santé`, group: `Société`,
    intro: `On va d'abord au centro de saúde, le centre de santé du quartier, qui fait partie du service national de santé (SNS).`,
    words: [
      {w:`centro de saúde`, p:`ˈsẽtɾu dɨ sɐˈudɨ`, fr:`centre de santé, dispensaire public`, b:`centro`, gr:`nom masculin`},
      {w:`consulta`, p:`kõˈsuɫtɐ`, fr:`consultation, rendez-vous médical`, b:`consulta`, gr:`nom féminin`},
      {w:`urgência`, p:`uɾˈʒẽsjɐ`, fr:`urgence ; as urgências = les urgences (hôpital)`, b:`urgência`, gr:`nom féminin`},
      {w:`febre`, p:`ˈfɛbɾɨ`, fr:`fièvre`, b:`febre`, gr:`nom féminin`},
      {w:`dor de cabeça`, p:`ˈdoɾ dɨ kɐˈbesɐ`, fr:`mal de tête`, b:`dor (pl. dores)`, gr:`nom féminin`},
      {w:`tosse`, p:`ˈtɔsɨ`, fr:`toux`, b:`tosse`, gr:`nom féminin`},
      {w:`gripe`, p:`ˈɡɾipɨ`, fr:`grippe`, b:`gripe`, gr:`nom féminin`},
      {w:`comprimido`, p:`kõpɾiˈmidu`, fr:`comprimé`, b:`comprimido`, gr:`nom masculin`},
      {w:`SNS`, p:`ˈɛsɨ ˈɛnɨ ˈɛsɨ`, say:`esse ene esse`, fr:`Serviço Nacional de Saúde, le système de santé public`, b:`SNS`, gr:`sigle`},
      {w:`sentir-se mal`, p:`sẽˈtiɾsɨ ˈmaɫ`, fr:`se sentir mal`, b:`sentir-se`, gr:`expression`}
    ]
  },

  {
    theme: `Le travail`, group: `Société`,
    intro: `Vocabulaire de l'emploi. Attention : un reformado n'a rien à voir avec l'armée, c'est un retraité.`,
    words: [
      {w:`salário`, p:`sɐˈlaɾju`, fr:`salaire`, b:`salário`, gr:`nom masculin`},
      {w:`contrato`, p:`kõˈtɾatu`, fr:`contrat`, b:`contrato`, gr:`nom masculin`},
      {w:`chefe`, p:`ˈʃɛfɨ`, fr:`chef, patron`, b:`chefe (o / a)`, gr:`nom`},
      {w:`currículo`, p:`kuˈʁikulu`, fr:`CV`, b:`currículo`, gr:`nom masculin`},
      {w:`desempregado`, p:`dɨzẽpɾɨˈɡadu`, fr:`au chômage`, b:`desempregado, desempregada`, gr:`adjectif / nom`},
      {w:`horário`, p:`ɔˈɾaɾju`, fr:`horaires ; emploi du temps`, b:`horário`, gr:`nom masculin`},
      {w:`teletrabalho`, p:`tɛlɛtɾɐˈbaʎu`, fr:`télétravail`, b:`teletrabalho`, gr:`nom masculin`},
      {w:`reformado`, p:`ʁɨfuɾˈmadu`, fr:`retraité`, b:`reformado, reformada`, gr:`adjectif / nom`, ff:`≠ « réformé ». A reforma = la retraite.`},
      {w:`empresa`, p:`ẽˈpɾezɐ`, fr:`entreprise`, b:`empresa`, gr:`nom féminin`},
      {w:`ganhar`, p:`ɡɐˈɲaɾ`, fr:`gagner (de l'argent, un match)`, b:`ganhar · verbe en -ar`, gr:`verbe`}
    ]
  },

  {
    theme: `Le numérique`, group: `Société`,
    intro: `Le Portugal a ses propres mots pour l'informatique, souvent différents du Brésil : rato pour la souris, ficheiro pour le fichier.`,
    words: [
      {w:`computador`, p:`kõputɐˈdoɾ`, fr:`ordinateur`, b:`computador`, gr:`nom masculin`},
      {w:`portátil`, p:`puɾˈtatiɫ`, fr:`ordinateur portable`, b:`portátil (pl. portáteis)`, gr:`nom masculin`},
      {w:`rato`, p:`ˈʁatu`, fr:`souris (animal et informatique ; Brésil : mouse)`, b:`rato`, gr:`nom masculin`},
      {w:`teclado`, p:`tɛˈkladu`, fr:`clavier`, b:`teclado`, gr:`nom masculin`},
      {w:`palavra-passe`, p:`pɐlavɾɐˈpasɨ`, fr:`mot de passe (Brésil : senha)`, b:`palavra-passe`, gr:`nom féminin`},
      {w:`rede`, p:`ˈʁedɨ`, fr:`réseau ; filet ; as redes sociais = les réseaux sociaux`, b:`rede`, gr:`nom féminin`},
      {w:`descarregar`, p:`dɨʃkɐʁɨˈɡaɾ`, fr:`télécharger`, b:`descarregar · verbe en -ar`, gr:`verbe`},
      {w:`carregar`, p:`kɐʁɨˈɡaɾ`, fr:`charger (une batterie) ; appuyer sur (un bouton)`, b:`carregar · verbe en -ar`, gr:`verbe`},
      {w:`aplicação`, p:`ɐplikɐˈsɐ̃w`, fr:`application, appli`, b:`aplicação (pl. aplicações)`, gr:`nom féminin`},
      {w:`ficheiro`, p:`fiˈʃɐjɾu`, fr:`fichier (Brésil : arquivo)`, b:`ficheiro`, gr:`nom masculin`}
    ]
  },

  {
    theme: `Le temps qu'il fait`, group: `Vie quotidienne`,
    intro: `Avec estar pour l'état du ciel, fazer pour la température, haver pour un phénomène.`,
    words: [
      {w:`está nublado`, p:`ɨʃˈta nuˈbladu`, fr:`le ciel est couvert`, b:`nublado`, gr:`expression`},
      {w:`vento`, p:`ˈvẽtu`, fr:`vent ; está vento = il y a du vent`, b:`vento`, gr:`nom masculin`},
      {w:`neve`, p:`ˈnɛvɨ`, fr:`neige (en Serra da Estrela, en hiver)`, b:`neve`, gr:`nom féminin`},
      {w:`trovoada`, p:`tɾuvuˈadɐ`, fr:`orage`, b:`trovoada`, gr:`nom féminin`},
      {w:`nevoeiro`, p:`nɨvuˈɐjɾu`, fr:`brouillard`, b:`nevoeiro`, gr:`nom masculin`},
      {w:`previsão do tempo`, p:`pɾɨviˈzɐ̃w du ˈtẽpu`, fr:`prévisions météo`, b:`previsão`, gr:`nom féminin`},
      {w:`graus`, p:`ˈɡɾawʃ`, fr:`degrés ; estão vinte graus = il fait vingt degrés`, b:`grau`, gr:`nom masculin pluriel`},
      {w:`humidade`, p:`umiˈdadɨ`, fr:`humidité (Brésil : umidade)`, b:`humidade`, gr:`nom féminin`},
      {w:`primavera`, p:`pɾimɐˈvɛɾɐ`, fr:`printemps`, b:`primavera`, gr:`nom féminin`},
      {w:`outono`, p:`oˈtonu`, fr:`automne`, b:`outono`, gr:`nom masculin`}
    ]
  },

  {
    theme: `Le corps`, group: `Vie quotidienne`,
    intro: `Pour décrire une douleur : dói-me a cabeça (j'ai mal à la tête), tenho dores nas costas (j'ai mal au dos).`,
    words: [
      {w:`cabeça`, p:`kɐˈbesɐ`, fr:`tête`, b:`cabeça`, gr:`nom féminin`},
      {w:`olho`, p:`ˈoʎu`, fr:`œil (pl. olhos [ˈɔʎuʃ], avec o ouvert)`, b:`olho`, gr:`nom masculin`},
      {w:`braço`, p:`ˈbɾasu`, fr:`bras`, b:`braço`, gr:`nom masculin`},
      {w:`mão`, p:`ˈmɐ̃w`, fr:`main (féminin : a mão)`, b:`mão (pl. mãos)`, gr:`nom féminin`},
      {w:`perna`, p:`ˈpɛɾnɐ`, fr:`jambe`, b:`perna`, gr:`nom féminin`},
      {w:`costas`, p:`ˈkɔʃtɐʃ`, fr:`dos (toujours au pluriel)`, b:`costas`, gr:`nom féminin pluriel`, ff:`≠ « côtes » (costelas). As costas = le dos.`},
      {w:`dente`, p:`ˈdẽtɨ`, fr:`dent (masculin : o dente)`, b:`dente`, gr:`nom masculin`},
      {w:`coração`, p:`kuɾɐˈsɐ̃w`, fr:`cœur`, b:`coração (pl. corações)`, gr:`nom masculin`},
      {w:`ombro`, p:`ˈõbɾu`, fr:`épaule`, b:`ombro`, gr:`nom masculin`},
      {w:`doer`, p:`duˈeɾ`, fr:`faire mal ; dói-me = j'ai mal`, b:`doer · verbe (dói, doem)`, gr:`verbe`}
    ]
  },

  {
    theme: `Fêtes et traditions`, group: `Culture portugaise`,
    intro: `Le calendrier festif portugais, du Carnaval aux douze raisins secs du Nouvel An.`,
    words: [
      {w:`Carnaval`, p:`kɐɾnɐˈvaɫ`, fr:`carnaval (célèbre à Torres Vedras et Ovar)`, b:`Carnaval`, gr:`nom masculin`},
      {w:`Páscoa`, p:`ˈpaʃkwɐ`, fr:`Pâques ; on offre des amêndoas (dragées)`, b:`Páscoa`, gr:`nom féminin`},
      {w:`folar`, p:`fuˈlaɾ`, fr:`brioche de Pâques, parfois garnie d'un œuf ou de charcuterie`, b:`folar`, gr:`nom masculin`},
      {w:`São João`, p:`ˈsɐ̃w ʒuˈɐ̃w`, fr:`la Saint-Jean, grande fête de Porto (nuit du 23 au 24 juin)`, b:`São João`, gr:`nom propre`},
      {w:`martelinho`, p:`mɐɾtɨˈliɲu`, fr:`petit marteau en plastique dont on tape les passants à la Saint-Jean`, b:`martelo + -inho`, gr:`nom masculin`},
      {w:`fogo de artifício`, p:`ˈfoɡu dɨ ɐɾtiˈfisju`, fr:`feu d'artifice`, b:`fogo`, gr:`nom masculin`},
      {w:`romaria`, p:`ʁumɐˈɾiɐ`, fr:`fête patronale avec pèlerinage, typique du Minho`, b:`romaria`, gr:`nom féminin`},
      {w:`feriado`, p:`fɨɾiˈadu`, fr:`jour férié`, b:`feriado`, gr:`nom masculin`},
      {w:`Dia de Portugal`, p:`ˈdiɐ dɨ puɾtuˈɡaɫ`, fr:`le 10 juin, jour de Camões et des communautés portugaises`, b:`dia`, gr:`nom masculin`},
      {w:`passagem de ano`, p:`pɐˈsaʒɐ̃j dɨ ˈɐnu`, fr:`réveillon du Nouvel An ; on mange douze raisins secs (passas)`, b:`passagem`, gr:`nom féminin`}
    ]
  },

  {
    theme: `Livres et musique`, group: `Culture portugaise`,
    intro: `Quelques noms à connaître avant d'aller plus loin : le poète national, le poète aux multiples identités, la voix du fado, le prix Nobel.`,
    words: [
      {w:`Camões`, p:`kɐˈmõjʃ`, fr:`Luís de Camões (XVIe s.), auteur des Lusiades, l'épopée des Découvertes`, b:`Camões`, gr:`nom propre`},
      {w:`Os Lusíadas`, p:`uʒ luˈziɐdɐʃ`, fr:`Les Lusiades (1572), poème épique national`, b:`Lusíadas`, gr:`titre`},
      {w:`Fernando Pessoa`, p:`fɨɾˈnɐ̃du pɨˈsoɐ`, fr:`poète de Lisbonne (1888-1935) qui écrivait sous plusieurs noms`, b:`Pessoa`, gr:`nom propre`},
      {w:`heterónimo`, p:`ɛtɨˈɾɔnimu`, fr:`hétéronyme : auteur fictif doté de sa propre biographie (Alberto Caeiro, Ricardo Reis…)`, b:`heterónimo`, gr:`nom masculin`},
      {w:`José Saramago`, p:`ʒuˈzɛ sɐɾɐˈmaɡu`, fr:`romancier, prix Nobel de littérature 1998`, b:`Saramago`, gr:`nom propre`},
      {w:`Amália Rodrigues`, p:`ɐˈmaljɐ ʁuˈdɾiɡɨʃ`, fr:`la « reine du fado » (1920-1999)`, b:`Amália`, gr:`nom propre`},
      {w:`poeta`, p:`puˈɛtɐ`, fr:`poète (o poeta, a poetisa)`, b:`poeta`, gr:`nom masculin`},
      {w:`escritor`, p:`ɨʃkɾiˈtoɾ`, fr:`écrivain`, b:`escritor, escritora`, gr:`nom masculin`},
      {w:`romance`, p:`ʁuˈmɐ̃sɨ`, fr:`roman`, b:`romance`, gr:`nom masculin`, ff:`≠ « romance » (histoire d'amour). Um romance = un roman.`},
      {w:`Grândola, Vila Morena`, p:`ˈɡɾɐ̃dulɐ ˈvilɐ muˈɾenɐ`, fr:`chanson de Zeca Afonso, signal radio de la révolution du 25 avril 1974`, b:`Grândola`, gr:`titre`}
    ]
  },

  {
    theme: `La lusophonie`, group: `Culture portugaise`,
    intro: `Le portugais est la langue officielle de neuf pays, sur quatre continents. Ils forment la CPLP, la Communauté des pays de langue portugaise.`,
    words: [
      {w:`Angola`, p:`ɐ̃ˈɡɔlɐ`, fr:`Angola (sans article)`, b:`Angola`, gr:`nom propre`},
      {w:`Moçambique`, p:`musɐ̃ˈbikɨ`, fr:`Mozambique`, b:`Moçambique`, gr:`nom propre`},
      {w:`Guiné-Bissau`, p:`ɡiˈnɛ biˈsaw`, fr:`Guinée-Bissau`, b:`Guiné-Bissau`, gr:`nom propre`},
      {w:`São Tomé e Príncipe`, p:`ˈsɐ̃w tuˈmɛ i ˈpɾĩsipɨ`, fr:`São Tomé-et-Príncipe`, b:`São Tomé`, gr:`nom propre`},
      {w:`Timor-Leste`, p:`tiˈmoɾ ˈlɛʃtɨ`, fr:`Timor oriental`, b:`Timor-Leste`, gr:`nom propre`},
      {w:`Macau`, p:`mɐˈkaw`, fr:`Macao, ancien territoire portugais en Chine`, b:`Macau`, gr:`nom propre`},
      {w:`CPLP`, p:`ˈse ˈpe ˈɛlɨ ˈpe`, say:`cê pê éle pê`, fr:`Communauté des pays de langue portugaise`, b:`CPLP`, gr:`sigle`},
      {w:`crioulo`, p:`kɾiˈolu`, fr:`créole (au Cap-Vert, en Guinée-Bissau)`, b:`crioulo`, gr:`nom masculin`},
      {w:`morna`, p:`ˈmɔɾnɐ`, fr:`chant mélancolique du Cap-Vert, popularisé par Cesária Évora`, b:`morna`, gr:`nom féminin`},
      {w:`kizomba`, p:`kiˈzõbɐ`, fr:`musique et danse d'origine angolaise`, b:`kizomba`, gr:`nom féminin`},
      {w:`emigrante`, p:`imiˈɡɾɐ̃tɨ`, fr:`émigré ; beaucoup de Portugais vivent en France`, b:`emigrante (o / a)`, gr:`nom`}
    ]
  },

  {
    theme: `Portugal / Brésil : la suite`, group: `PT-PT / PT-BR`, br: true,
    intro: `D'autres mots du quotidien qui changent, notamment dans le football, les magasins et l'informatique.`,
    words: [
      {w:`talho`, p:`ˈtaʎu`, fr:`boucherie`, b:`talho`, gr:`nom masculin`, br:`açougue`},
      {w:`ananás`, p:`ɐnɐˈnaʃ`, fr:`ananas`, b:`ananás`, gr:`nom masculin`, br:`abacaxi`},
      {w:`fato de banho`, p:`ˈfatu dɨ ˈbɐɲu`, fr:`maillot de bain`, b:`fato`, gr:`nom masculin`, br:`maiô`},
      {w:`equipa`, p:`iˈkipɐ`, fr:`équipe`, b:`equipa`, gr:`nom féminin`, br:`equipe, time`},
      {w:`golo`, p:`ˈɡolu`, fr:`but (football)`, b:`golo`, gr:`nom masculin`, br:`gol`},
      {w:`guarda-redes`, p:`ɡwaɾdɐˈʁedɨʃ`, fr:`gardien de but`, b:`guarda-redes (invariable)`, gr:`nom masculin`, br:`goleiro`},
      {w:`relvado`, p:`ʁɛɫˈvadu`, fr:`pelouse, terrain`, b:`relvado`, gr:`nom masculin`, br:`gramado`},
      {w:`passadeira`, p:`pɐsɐˈdɐjɾɐ`, fr:`passage piéton ; aussi : tapis roulant`, b:`passadeira`, gr:`nom féminin`, br:`faixa de pedestres`},
      {w:`carta de condução`, p:`ˈkaɾtɐ dɨ kõduˈsɐ̃w`, fr:`permis de conduire`, b:`carta`, gr:`nom féminin`, br:`carteira de motorista`},
      {w:`utilizador`, p:`utilizɐˈdoɾ`, fr:`utilisateur`, b:`utilizador`, gr:`nom masculin`, br:`usuário`},
      {w:`registar`, p:`ʁɨʒiʃˈtaɾ`, fr:`enregistrer, inscrire`, b:`registar · verbe en -ar`, gr:`verbe`, br:`registrar`},
      {w:`duche`, p:`ˈduʃɨ`, fr:`douche`, b:`duche`, gr:`nom masculin`, br:`chuveiro, banho`}
    ]
  }

];
