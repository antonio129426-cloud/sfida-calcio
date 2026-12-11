/* Sfida calcio — archivio domande.
   Puoi aggiungere o modificare domande qui: rispetta lo stesso formato.
   a = risposta, alt = altre risposte accettate, n = nota mostrata dopo la risposta.
   Il cognome di una persona viene accettato in automatico. */
window.DOMANDE = {

/* ---------- DOMANDE SECCHE (a prenotazione) ---------- */
secche: [
 {q:"Chi ha vinto il Pallone d'Oro 2006?", a:"Fabio Cannavaro"},
 {q:"In che anno l'Italia ha vinto il suo primo Mondiale?", a:"1934"},
 {q:"Chi ha segnato il rigore decisivo nella finale di Berlino 2006?", a:"Fabio Grosso"},
 {q:"Chi è il miglior marcatore di sempre della Serie A?", a:"Silvio Piola", n:"274 gol."},
 {q:"Quale squadra italiana ha vinto la Champions League 2010?", a:"Inter", alt:["internazionale"]},
 {q:"Chi allenava il Leicester campione d'Inghilterra nel 2016?", a:"Claudio Ranieri"},
 {q:"Quale squadra è soprannominata «la Vecchia Signora»?", a:"Juventus", alt:["juve"]},
 {q:"Chi ha segnato il gol decisivo nella finale di Euro 2016 Portogallo-Francia?", a:"Eder", alt:["éder"]},
 {q:"Chi fu il capocannoniere di Italia '90?", a:"Salvatore Schillaci", alt:["toto schillaci","totò schillaci"]},
 {q:"In quale stagione l'Hellas Verona ha vinto lo scudetto? (anno di fine)", a:"1985", alt:["1984-85","84-85","1984 85"]},
 {q:"Chi è il calciatore con più presenze nella storia della Serie A?", a:"Gianluigi Buffon", alt:["gigi buffon"], n:"657 presenze."},
 {q:"Quale squadra ha vinto la prima edizione della Conference League, nel 2022?", a:"Roma", alt:["as roma"]},
 {q:"Chi era il commissario tecnico dell'Italia campione d'Europa nel 2021?", a:"Roberto Mancini"},
 {q:"Chi segnò il 2-0 dell'Italia nella semifinale contro la Germania a Dortmund 2006?", a:"Alessandro Del Piero", alt:["del piero"]},
 {q:"In quale squadra Andoni Zubizarreta vinse la Coppa dei Campioni 1992?", a:"Barcellona", alt:["barcelona","barca","barça"]},
 {q:"Chi era il portiere e capitano dell'Italia campione del mondo 1982?", a:"Dino Zoff"},
 {q:"Chi aprì le marcature nella finale Italia-Germania Ovest del 1982?", a:"Paolo Rossi", alt:["pablito"]},
 {q:"Contro quale squadra il Milan vinse la finale di Champions 2003 a Manchester?", a:"Juventus", alt:["juve"]},
 {q:"Come finirono i 120 minuti della finale di Istanbul 2005 Milan-Liverpool?", a:"3-3", alt:["3 a 3","tre a tre"]},
 {q:"Chi fu il capocannoniere della Serie A 2022-23?", a:"Victor Osimhen", n:"26 gol, Napoli campione."},
 {q:"Quale squadra vinse lo scudetto 2000-01?", a:"Roma", alt:["as roma"]},
 {q:"Quale squadra vinse lo scudetto 1999-2000?", a:"Lazio"},
 {q:"In quale stadio si è giocata la finale dei Mondiali 2014?", a:"Maracanã", alt:["maracana"]},
 {q:"Chi è il miglior marcatore nella storia dei Mondiali?", a:"Miroslav Klose", n:"16 gol."},
 {q:"Quale nazionale vinse a sorpresa Euro 2004?", a:"Grecia"},
 {q:"Chi allenava il Milan che vinse lo scudetto 1991-92 senza perdere una partita?", a:"Fabio Capello"},
 {q:"Quale squadra vinse la Premier League 2003-04 senza mai perdere?", a:"Arsenal"},
 {q:"Chi ha vinto la Champions League 2023?", a:"Manchester City", alt:["city","man city"]},
 {q:"Quale calciatore era soprannominato «il Divin Codino»?", a:"Roberto Baggio"},
 {q:"Quale calciatore era soprannominato «Pinturicchio»?", a:"Alessandro Del Piero", alt:["del piero"]},
 {q:"Contro chi perse l'Italia la finale di Euro 2000?", a:"Francia"},
 {q:"Chi segnò il golden gol nella finale di Euro 2000?", a:"David Trezeguet"},
 {q:"Chi pareggiò per la Francia all'ultimo minuto di recupero della finale di Euro 2000?", a:"Sylvain Wiltord"},
 {q:"Quale squadra italiana vinse la Coppa UEFA 1999 battendo il Marsiglia?", a:"Parma"},
 {q:"Chi era il commissario tecnico dell'Italia ai Mondiali di USA '94?", a:"Arrigo Sacchi"},
 {q:"Quale squadra vinse lo scudetto 2022-23?", a:"Napoli", alt:["ssc napoli"]},
 {q:"Chi segnò il «gol del secolo» all'Inghilterra a Messico '86?", a:"Diego Armando Maradona", alt:["maradona","diego maradona"]},
 {q:"Chi segnò il gol decisivo per l'Inter nella finale di Champions 2010? (doppietta)", a:"Diego Milito", alt:["principe"]},
 {q:"Quale nazionale ha vinto Euro 2024?", a:"Spagna"},
 {q:"Chi allenava il Napoli dello scudetto 2022-23?", a:"Luciano Spalletti"},
 {q:"Quale squadra ha vinto la Champions League 2025?", a:"Paris Saint-Germain", alt:["psg","paris saint germain","paris sg"]},
 {q:"Chi segnò il gol dell'Italia nella finale di Euro 2021 a Wembley?", a:"Leonardo Bonucci"}
],

/* ---------- INDOVINA IL DETTAGLIO (scene famose, a prenotazione) ---------- */
dettaglio: [
 {q:"Finale di Berlino 2006: chi ricevette la testata di Zidane?", a:"Marco Materazzi"},
 {q:"Euro 2000, semifinale ai rigori contro l'Olanda: chi calciò il rigore «a cucchiaio»?", a:"Francesco Totti"},
 {q:"Derby di Manchester 2011: chi mostrò la maglietta «Why always me?» dopo un gol?", a:"Mario Balotelli"},
 {q:"Finale del 1982: di chi è l'urlo più famoso del calcio italiano, dopo il 2-0?", a:"Marco Tardelli"},
 {q:"Wembley 1995: quale portiere colombiano parò con il «colpo dello scorpione»?", a:"René Higuita", alt:["higuita"]},
 {q:"Finale di USA '94: chi tirò alto l'ultimo rigore dell'Italia?", a:"Roberto Baggio"},
 {q:"Semifinale di Italia '90 Inghilterra-Germania Ovest: quale inglese pianse dopo un'ammonizione?", a:"Paul Gascoigne", alt:["gazza"]},
 {q:"Mondiale 2010, Germania-Inghilterra: chi segnò il «gol fantasma» non convalidato?", a:"Frank Lampard"},
 {q:"Finale di Istanbul 2005: quale portiere ballava sulla linea durante i rigori?", a:"Jerzy Dudek"},
 {q:"Europei 1976: quale cecoslovacco inventò il rigore «a cucchiaio» in finale?", a:"Antonín Panenka", alt:["panenka"]},
 {q:"Mondiale 2014: chi morse Giorgio Chiellini durante Italia-Uruguay?", a:"Luis Suárez", alt:["suarez"]},
 {q:"Spareggio Francia-Irlanda 2009: chi si aggiustò il pallone con la mano prima del gol decisivo?", a:"Thierry Henry"},
 {q:"Derby di Roma 1999: chi mostrò la maglietta «Vi ho purgato ancora»?", a:"Francesco Totti"},
 {q:"Juventus-Real Madrid 2018: chi segnò in rovesciata e fu applaudito dallo Stadium?", a:"Cristiano Ronaldo", alt:["cr7"]},
 {q:"Inter-Sampdoria 2010: quale allenatore mimò le manette verso la tribuna?", a:"José Mourinho", alt:["mourinho"]},
 {q:"Torneo di Francia 1997: chi segnò la punizione «a banana» contro la Francia?", a:"Roberto Carlos"},
 {q:"Finale di Euro 2020: chi parò il rigore decisivo a Saka?", a:"Gianluigi Donnarumma"},
 {q:"Finale di Euro '88: chi segnò al volo da posizione impossibile contro l'URSS?", a:"Marco van Basten", alt:["van basten"]},
 {q:"Chi esultava aprendo le braccia come un aeroplano?", a:"Vincenzo Montella", alt:["aeroplanino"]},
 {q:"Finale di Champions 2007 ad Atene: chi mostrò la maglietta «I belong to Jesus»?", a:"Kaká", alt:["kaka","ricardo kaka"]},
 {q:"Semifinale 2006 a Dortmund: chi corse urlando e scuotendo la testa dopo l'1-0 alla Germania?", a:"Fabio Grosso"},
 {q:"Corea-Italia 2002: quale italiano fu espulso per una presunta simulazione?", a:"Francesco Totti"}
],

/* ---------- IDENTIKIT (indizi dal più difficile al più facile) ---------- */
identikit: [
 {a:"Andrea Pirlo", clues:["Ha esordito in Serie A con la squadra della sua città.","Ha chiuso la carriera negli Stati Uniti, al New York City.","Ha vinto due Champions League con il Milan.","Rigore a cucchiaio contro l'Inghilterra a Euro 2012.","Regista campione del mondo 2006, detto «il Maestro»."]},
 {a:"Gabriel Batistuta", alt:["batigol"], clues:["Ha giocato in Newell's, River Plate e Boca Juniors.","Ha chiuso la carriera in Qatar.","Nel 2001 ha vinto lo scudetto con la Roma.","A Firenze gli hanno dedicato una statua.","Il suo soprannome era «Batigol»."]},
 {a:"Roberto Baggio", clues:["È nato a Caldogno, in provincia di Vicenza.","È buddista.","Ha giocato in sei squadre di Serie A, tra cui Bologna e Brescia.","Pallone d'Oro 1993.","Il Divin Codino."]},
 {a:"Paolo Maldini", clues:["Suo padre è stato capitano di una squadra campione d'Europa nel 1963.","Ha giocato in una sola squadra in tutta la carriera.","Ha vinto 5 Coppe dei Campioni/Champions League.","Più tardi è diventato direttore tecnico dello stesso club.","Il numero 3 del Milan è stato ritirato in suo onore."]},
 {a:"Francesco Totti", clues:["Ha esordito in Serie A a 16 anni, nel 1993, con Boškov in panchina.","Scarpa d'Oro 2007.","Campione del mondo 2006.","Ha giocato in una sola squadra.","«Er Pupone», capitano giallorosso."]},
 {a:"Zlatan Ibrahimović", alt:["ibrahimovic","ibra"], clues:["Da ragazzo ha praticato il taekwondo.","Ha giocato in Ajax, PSG, Manchester United e LA Galaxy.","Ha giocato in Olanda, Spagna, Francia, Inghilterra e Stati Uniti.","È svedese, di origini balcaniche.","Si fa chiamare semplicemente «Ibra»."]},
 {a:"Gianluigi Buffon", clues:["Ha esordito in Serie A a 17 anni contro il Milan.","Ha giocato una stagione al Paris Saint-Germain.","Detiene il record di presenze in Serie A.","Campione del mondo 2006.","Il portiere più famoso d'Italia, «Gigi»."]},
 {a:"Javier Zanetti", alt:["pupi"], clues:["Arrivò in Italia nel 1995 dal Banfield.","Detiene il record di presenze con la sua squadra.","Ha alzato la Champions League 2010 da capitano.","Soprannominato «Pupi».","Capitano argentino dell'Inter del Triplete, poi vicepresidente."]},
 {a:"Diego Armando Maradona", alt:["maradona","diego maradona"], clues:["Ha giocato in Argentinos Juniors, Boca, Barcellona, Siviglia e Newell's.","Ha vinto due scudetti in Italia.","Campione del mondo nel 1986.","«La mano de Dios».","«El Pibe de Oro»."]},
 {a:"Alessandro Nesta", clues:["Ha chiuso la carriera tra Canada e India.","Si è infortunato durante il Mondiale 2006.","Ha vinto due Champions League con il Milan.","Era il capitano della Lazio dello scudetto 2000.","Difensore centrale romano, elegantissimo."]},
 {a:"Andriy Shevchenko", alt:["sheva","shevchenko"], clues:["È cresciuto nella Dinamo Kiev.","Ha giocato anche nel Chelsea.","Pallone d'Oro 2004.","Segnò il rigore decisivo nella finale di Manchester 2003.","Attaccante ucraino del Milan, «Sheva»."]},
 {a:"Ronaldo", alt:["ronaldo nazario","il fenomeno","ronaldo luis nazario"], clues:["Ha giocato in Cruzeiro, PSV e Corinthians.","Ha vestito le maglie di Inter, Real Madrid e Milan.","Due Palloni d'Oro, 1997 e 2002.","Otto gol nel Mondiale 2002.","«Il Fenomeno»."]}
],

/* ---------- INDOVINALO DALLA CARRIERA (6 squadre consecutive) ---------- */
carriera: [
 {a:"Zlatan Ibrahimović", alt:["ibrahimovic","ibra"], clubs:["Malmö","Ajax","Juventus","Inter","Barcellona","Milan"]},
 {a:"Christian Vieri", alt:["bobo vieri"], clubs:["Atalanta","Juventus","Atlético Madrid","Lazio","Inter","Milan"]},
 {a:"Hernán Crespo", alt:["crespo"], clubs:["River Plate","Parma","Lazio","Inter","Chelsea","Milan"]},
 {a:"Edgar Davids", clubs:["Ajax","Milan","Juventus","Barcellona","Inter","Tottenham"]},
 {a:"Mario Balotelli", clubs:["Inter","Manchester City","Milan","Liverpool","Milan","Nizza"]},
 {a:"Antonio Cassano", clubs:["Bari","Roma","Real Madrid","Sampdoria","Milan","Inter"]},
 {a:"Andrea Pirlo", clubs:["Reggina","Inter","Brescia","Milan","Juventus","New York City"]},
 {a:"Fabio Cannavaro", clubs:["Napoli","Parma","Inter","Juventus","Real Madrid","Juventus"]},
 {a:"Gonzalo Higuaín", alt:["higuain","pipita"], clubs:["River Plate","Real Madrid","Napoli","Juventus","Milan","Chelsea"]},
 {a:"Romelu Lukaku", clubs:["Everton","Manchester United","Inter","Chelsea","Inter","Roma"]},
 {a:"Roberto Baggio", clubs:["Vicenza","Fiorentina","Juventus","Milan","Bologna","Inter"]},
 {a:"Ronaldo", alt:["ronaldo nazario","il fenomeno"], clubs:["Cruzeiro","PSV","Barcellona","Inter","Real Madrid","Milan"]},
 {a:"Christian Panucci", clubs:["Milan","Real Madrid","Inter","Chelsea","Monaco","Roma"]},
 {a:"Carlo Ancelotti", n:"Era la carriera da allenatore!", clubs:["Juventus (allenatore)","Milan","Chelsea","Paris Saint-Germain","Real Madrid","Bayern Monaco"]},
 {a:"Edinson Cavani", clubs:["Danubio","Palermo","Napoli","Paris Saint-Germain","Manchester United","Valencia"]}
],

/* ---------- FORMAZIONE CON I BUCHI (4 giocatori da trovare) ---------- */
formazioni: [
 {title:"Milan – finale di Champions 2003 (Manchester)", known:["POR Dida","DC Nesta","TS Maldini","CC Gattuso","REG Pirlo","ATT Inzaghi","ATT Shevchenko"],
  slots:[{label:"Terzino destro",a:"Alessandro Costacurta",alt:["billy costacurta"]},{label:"Terzino sinistro",a:"Kakha Kaladze",alt:["kaladze"]},{label:"Centrocampista",a:"Clarence Seedorf"},{label:"Trequartista",a:"Rui Costa",alt:["manuel rui costa"]}]},
 {title:"Inter – finale di Champions 2010 (Madrid)", known:["POR Júlio César","TD Maicon","DC Samuel","CC Zanetti","AT Eto'o","TQ Sneijder","ATT Milito"],
  slots:[{label:"Difensore centrale",a:"Lúcio",alt:["lucio"]},{label:"Terzino sinistro",a:"Cristian Chivu"},{label:"Mediano",a:"Esteban Cambiasso"},{label:"Ala sinistra",a:"Goran Pandev"}]},
 {title:"Italia – finale del Mondiale 1982 (Madrid)", known:["POR Zoff","DIF Gentile","LIB Scirea","TS Cabrini","CC Tardelli","AD Conti","ATT Rossi"],
  slots:[{label:"Difensore (il più giovane)",a:"Giuseppe Bergomi",alt:["beppe bergomi","zio bergomi"]},{label:"Difensore centrale",a:"Fulvio Collovati"},{label:"Centrocampista",a:"Gabriele Oriali",alt:["lele oriali"]},{label:"Attaccante",a:"Francesco Graziani",alt:["ciccio graziani"]}]},
 {title:"Juventus – finale di Champions 1996 (Roma)", known:["POR Peruzzi","DC Ferrara","DC Vierchowod","CC Conte","CC Deschamps","ATT Vialli","ATT Del Piero"],
  slots:[{label:"Terzino destro",a:"Moreno Torricelli"},{label:"Terzino sinistro",a:"Gianluca Pessotto"},{label:"Regista portoghese",a:"Paulo Sousa"},{label:"Attaccante",a:"Fabrizio Ravanelli",alt:["penna bianca"]}]},
 {title:"Italia – finale di Euro 2021 (Wembley)", known:["POR Donnarumma","DC Bonucci","DC Chiellini","CC Barella","REG Jorginho","AD Chiesa","ATT Immobile"],
  slots:[{label:"Terzino destro",a:"Giovanni Di Lorenzo",alt:["di lorenzo"]},{label:"Terzino sinistro",a:"Emerson Palmieri",alt:["emerson"]},{label:"Mezzala",a:"Marco Verratti"},{label:"Ala sinistra",a:"Lorenzo Insigne"}]}
],

/* ---------- CALCI DI RIGORE (classifica da completare) ---------- */
rigori: [
 {title:"Squadre con più scudetti (fino al 2025)", slots:[
  {label:"1° · 36",a:"Juventus",alt:["juve"]},{label:"2° · 20",a:"Inter"},{label:"3° · 19",a:"Milan"},{label:"4° · 9",a:"Genoa"},
  {label:"5° · 7",a:"Torino",alt:["toro"]},{label:"5° · 7",a:"Bologna"},{label:"5° · 7",a:"Pro Vercelli"},{label:"8° · 4",a:"Napoli"},{label:"9° · 3",a:"Roma"}]},
 {title:"Più presenze nella Nazionale italiana", slots:[
  {label:"1° · 176",a:"Gianluigi Buffon"},{label:"2° · 136",a:"Fabio Cannavaro"},{label:"3° · 126",a:"Paolo Maldini"},{label:"4° · 121",a:"Leonardo Bonucci"},
  {label:"5° · 117",a:"Giorgio Chiellini"},{label:"5° · 117",a:"Daniele De Rossi"},{label:"7° · 116",a:"Andrea Pirlo"},{label:"8° · 112",a:"Dino Zoff"},
  {label:"9° · 98",a:"Gianluca Zambrotta"},{label:"10° · 94",a:"Giacinto Facchetti"}]},
 {title:"Più Palloni d'Oro vinti (fino al 2025)", slots:[
  {label:"1° · 8",a:"Lionel Messi",alt:["leo messi"]},{label:"2° · 5",a:"Cristiano Ronaldo",alt:["cr7"]},{label:"3° · 3",a:"Johan Cruijff",alt:["cruyff","cruijff"]},
  {label:"3° · 3",a:"Michel Platini"},{label:"3° · 3",a:"Marco van Basten",alt:["van basten"]},{label:"6° · 2",a:"Alfredo Di Stéfano",alt:["di stefano"]},
  {label:"6° · 2",a:"Franz Beckenbauer"},{label:"6° · 2",a:"Kevin Keegan"},{label:"6° · 2",a:"Karl-Heinz Rummenigge",alt:["rummenigge"]},{label:"6° · 2",a:"Ronaldo",alt:["ronaldo nazario","il fenomeno"]}]},
 {title:"Club con più Coppe dei Campioni/Champions (fino al 2025)", slots:[
  {label:"1° · 15",a:"Real Madrid",alt:["real"]},{label:"2° · 7",a:"Milan"},{label:"3° · 6",a:"Bayern Monaco",alt:["bayern","bayern munchen","bayern monaco di baviera"]},
  {label:"3° · 6",a:"Liverpool"},{label:"5° · 5",a:"Barcellona",alt:["barcelona","barca"]},{label:"6° · 4",a:"Ajax"},{label:"7° · 3",a:"Inter"},{label:"7° · 3",a:"Manchester United",alt:["man united","united"]}]}
],

/* ---------- DINNE 20 (elenchi lunghi) ---------- */
dinne: [
 {title:"Dinne 20: i convocati dell'Italia campione del mondo 2006 (sono 23)", target:20, slots:[
  "Gianluigi Buffon","Angelo Peruzzi","Marco Amelia","Gianluca Zambrotta","Fabio Cannavaro","Marco Materazzi","Fabio Grosso","Alessandro Nesta","Massimo Oddo","Andrea Barzagli","Cristian Zaccardo",
  "Andrea Pirlo","Gennaro Gattuso","Daniele De Rossi","Simone Perrotta","Mauro Camoranesi","Simone Barone","Francesco Totti","Alessandro Del Piero","Luca Toni","Alberto Gilardino","Vincenzo Iaquinta",{a:"Filippo Inzaghi",alt:["pippo inzaghi","inzaghi"]}]},
 {title:"Dinne 20: le squadre della Serie A 2024-25", target:20, slots:[
  "Atalanta","Bologna","Cagliari","Como","Empoli","Fiorentina","Genoa",{a:"Hellas Verona",alt:["verona"]},"Inter",{a:"Juventus",alt:["juve"]},"Lazio","Lecce","Milan","Monza","Napoli","Parma","Roma","Torino","Udinese","Venezia"]},
 {title:"Dinne 16: le squadre che hanno vinto almeno uno scudetto", target:16, slots:[
  {a:"Juventus",alt:["juve"]},"Inter","Milan","Genoa","Torino","Pro Vercelli","Bologna","Roma","Napoli","Lazio","Fiorentina","Casale","Novese","Cagliari",{a:"Hellas Verona",alt:["verona"]},"Sampdoria"]},
 {title:"Dinne 15: le nazioni che hanno ospitato un Mondiale (fino al 2026, sono 19)", target:15, slots:[
  "Uruguay","Italia","Francia","Brasile","Svizzera","Svezia","Cile","Inghilterra","Messico",{a:"Germania",alt:["germania ovest"]},"Argentina","Spagna",{a:"Stati Uniti",alt:["usa","america"]},{a:"Corea del Sud",alt:["corea"]},"Giappone","Sudafrica","Russia","Qatar","Canada"]}
],

/* ---------- FORMAZIONI TITOLARI "UNO A TESTA" (22 giocatori) ---------- */
titolari: [
 {title:"Finale Mondiale 2006: Italia-Francia, i 22 titolari", slots:[
  {label:"ITA POR",a:"Gianluigi Buffon"},{label:"ITA TD",a:"Gianluca Zambrotta"},{label:"ITA DC",a:"Fabio Cannavaro"},{label:"ITA DC",a:"Marco Materazzi"},{label:"ITA TS",a:"Fabio Grosso"},
  {label:"ITA CC",a:"Mauro Camoranesi"},{label:"ITA CC",a:"Gennaro Gattuso",alt:["rino gattuso"]},{label:"ITA CC",a:"Andrea Pirlo"},{label:"ITA CC",a:"Simone Perrotta"},{label:"ITA TQ",a:"Francesco Totti"},{label:"ITA ATT",a:"Luca Toni"},
  {label:"FRA POR",a:"Fabien Barthez"},{label:"FRA TD",a:"Willy Sagnol"},{label:"FRA DC",a:"Lilian Thuram"},{label:"FRA DC",a:"William Gallas"},{label:"FRA TS",a:"Éric Abidal",alt:["abidal"]},
  {label:"FRA CC",a:"Patrick Vieira"},{label:"FRA CC",a:"Claude Makélélé",alt:["makelele"]},{label:"FRA AD",a:"Franck Ribéry",alt:["ribery"]},{label:"FRA TQ",a:"Zinedine Zidane",alt:["zizou"]},{label:"FRA AS",a:"Florent Malouda"},{label:"FRA ATT",a:"Thierry Henry"}]},
 {title:"Finale Euro 2020 (giocata nel 2021): Italia-Inghilterra, i 22 titolari", slots:[
  {label:"ITA POR",a:"Gianluigi Donnarumma"},{label:"ITA TD",a:"Giovanni Di Lorenzo"},{label:"ITA DC",a:"Leonardo Bonucci"},{label:"ITA DC",a:"Giorgio Chiellini"},{label:"ITA TS",a:"Emerson Palmieri",alt:["emerson"]},
  {label:"ITA CC",a:"Nicolò Barella",alt:["barella"]},{label:"ITA REG",a:"Jorginho"},{label:"ITA CC",a:"Marco Verratti"},{label:"ITA AD",a:"Federico Chiesa"},{label:"ITA ATT",a:"Ciro Immobile"},{label:"ITA AS",a:"Lorenzo Insigne"},
  {label:"ENG POR",a:"Jordan Pickford"},{label:"ENG DC",a:"Kyle Walker"},{label:"ENG DC",a:"John Stones"},{label:"ENG DC",a:"Harry Maguire"},{label:"ENG ED",a:"Kieran Trippier"},
  {label:"ENG CC",a:"Declan Rice"},{label:"ENG CC",a:"Kalvin Phillips"},{label:"ENG ES",a:"Luke Shaw"},{label:"ENG TQ",a:"Mason Mount"},{label:"ENG AT",a:"Raheem Sterling"},{label:"ENG ATT",a:"Harry Kane"}]}
],

/* ---------- NOMI, CITTÀ, STADI ---------- */
ncs: {
 "Nomi": [
  {q:"Qual è il nome di battesimo di Zola, il fantasista del Napoli e del Chelsea?", a:"Gianfranco"},
  {q:"Qual è il nome di Vialli, centravanti di Sampdoria e Juventus?", a:"Gianluca"},
  {q:"Qual è il nome di Zenga, portiere dell'Inter anni '80?", a:"Walter"},
  {q:"Qual è il nome di Signori, bomber della Lazio?", a:"Giuseppe", alt:["beppe","beppe-gol"]},
  {q:"Qual è il nome di Ravanelli, «Penna Bianca»?", a:"Fabrizio"},
  {q:"Qual è il nome di Gattuso, mediano del Milan?", a:"Gennaro", alt:["rino"]},
  {q:"Qual è il nome di Toldo, portiere di Fiorentina e Inter?", a:"Francesco"},
  {q:"Qual è il nome di Peruzzi, portiere di Juve e Lazio?", a:"Angelo"},
  {q:"Qual è il nome di Di Natale, bomber dell'Udinese?", a:"Antonio", alt:["toto","totò"]},
  {q:"Qual è il nome di Albertini, regista del Milan di Sacchi e Capello?", a:"Demetrio"},
  {q:"Qual è il nome di Scirea, libero della Juventus?", a:"Gaetano"},
  {q:"Qual è il nome di Camoranesi, campione del mondo 2006?", a:"Mauro"},
  {q:"Qual è il nome di Costacurta, difensore del Milan?", a:"Alessandro", alt:["billy"]},
  {q:"Qual è il nome di Bergomi, «lo Zio» dell'Inter?", a:"Giuseppe", alt:["beppe"]}
 ],
 "Città": [
  {q:"In quale città gioca la Real Sociedad?", a:"San Sebastián", alt:["san sebastian","donostia"]},
  {q:"In quale città gioca il Celta?", a:"Vigo"},
  {q:"In quale città gioca l'Athletic Club?", a:"Bilbao"},
  {q:"In quale città gioca il Feyenoord?", a:"Rotterdam"},
  {q:"In quale città gioca il PSV?", a:"Eindhoven"},
  {q:"In quale città gioca il Galatasaray?", a:"Istanbul"},
  {q:"In quale città gioca l'Olympiacos?", a:"Il Pireo", alt:["pireo","atene"]},
  {q:"In quale città gioca lo Zenit?", a:"San Pietroburgo"},
  {q:"In quale città gioca il Peñarol?", a:"Montevideo"},
  {q:"In quale città ha sede la Virtus Entella?", a:"Chiavari"},
  {q:"In quale città gioca la Juve Stabia?", a:"Castellammare di Stabia", alt:["castellammare"]},
  {q:"In quale città gioca la Pro Patria?", a:"Busto Arsizio"},
  {q:"In quale città gioca l'Anderlecht?", a:"Bruxelles", alt:["brussels"]},
  {q:"In quale città gioca la Stella Rossa?", a:"Belgrado"},
  {q:"In quale città gioca il Celtic?", a:"Glasgow"}
 ],
 "Stadi": [
  {q:"Come si chiama lo stadio della Fiorentina?", a:"Artemio Franchi", alt:["franchi"]},
  {q:"Come si chiama lo stadio di Genoa e Sampdoria?", a:"Luigi Ferraris", alt:["ferraris","marassi"]},
  {q:"Come si chiama lo stadio del Lecce?", a:"Via del Mare"},
  {q:"Come si chiama lo stadio del Bologna?", a:"Renato Dall'Ara", alt:["dall ara","dallara"]},
  {q:"Come si chiama lo stadio dell'Hellas Verona?", a:"Marcantonio Bentegodi", alt:["bentegodi"]},
  {q:"Come si chiama lo stadio del Parma?", a:"Ennio Tardini", alt:["tardini"]},
  {q:"Come si chiama lo stadio del Bari?", a:"San Nicola"},
  {q:"Come si chiama lo stadio del Palermo?", a:"Renzo Barbera", alt:["barbera","favorita"]},
  {q:"Come si chiama lo stadio del Liverpool?", a:"Anfield"},
  {q:"Come si chiama lo stadio del Borussia Dortmund (nome storico)?", a:"Westfalenstadion", alt:["signal iduna park","westfalen"]},
  {q:"Come si chiama lo stadio del Boca Juniors?", a:"La Bombonera", alt:["bombonera","alberto j armando"]},
  {q:"Come si chiama lo stadio del Benfica?", a:"Estádio da Luz", alt:["da luz","luz"]},
  {q:"Come si chiama lo stadio dell'Ajax?", a:"Johan Cruijff ArenA", alt:["cruijff arena","cruyff arena","amsterdam arena"]},
  {q:"Come si chiama lo stadio del Crotone?", a:"Ezio Scida", alt:["scida"]}
 ]
},

/* ---------- RISPOSTA MULTIPLA ---------- */
multipla: [
 {q:"In che anno il Napoli ha vinto il suo primo scudetto?", o:["1985","1987","1989","1990"], c:1},
 {q:"Quante nazionali hanno partecipato al Mondiale 2026?", o:["32","40","48","64"], c:2},
 {q:"Quale di questi portieri ha vinto il Pallone d'Oro?", o:["Buffon","Neuer","Lev Jašin","Casillas"], c:2, n:"Jašin nel 1963."},
 {q:"Chi detiene il record di gol in una sola edizione dei Mondiali?", o:["Klose","Just Fontaine","Ronaldo","Gerd Müller"], c:1, n:"13 gol nel 1958."},
 {q:"In che anno si giocò il primo Mondiale?", o:["1926","1930","1934","1950"], c:1},
 {q:"Quale di queste squadre non ha mai vinto la Coppa UEFA/Europa League?", o:["Parma","Napoli","Fiorentina","Juventus"], c:2},
 {q:"Chi allenava la Sampdoria campione d'Italia nel 1991?", o:["Vujadin Boškov","Sven-Göran Eriksson","Giovanni Trapattoni","Emiliano Mondonico"], c:0},
 {q:"In quale città si giocò la finale del Mondiale 1990?", o:["Milano","Napoli","Roma","Torino"], c:2},
 {q:"Chi vinse il Mondiale 1990?", o:["Argentina","Germania Ovest","Italia","Inghilterra"], c:1},
 {q:"In quale squadra Alessandro Del Piero ha chiuso la carriera?", o:["Juventus","Sydney FC","Delhi Dynamos","LA Galaxy"], c:2},
 {q:"Quanti gol segnò Paolo Rossi al Mondiale 1982?", o:["4","5","6","7"], c:2},
 {q:"Quale di questi club non ha mai vinto lo scudetto?", o:["Atalanta","Cagliari","Verona","Sampdoria"], c:0},
 {q:"Quale allenatore era soprannominato «il Mago»?", o:["Helenio Herrera","Nereo Rocco","Giovanni Trapattoni","Fulvio Bernardini"], c:0},
 {q:"Quale squadra italiana vinse la Coppa delle Coppe 1999?", o:["Lazio","Parma","Sampdoria","Fiorentina"], c:0},
 {q:"Quale nazionale eliminò l'Italia al Mondiale 2002?", o:["Giappone","Corea del Sud","Croazia","Messico"], c:1},
 {q:"Chi arbitrò Corea del Sud-Italia nel 2002?", o:["Byron Moreno","Pierluigi Collina","Gamal Al-Ghandour","Anders Frisk"], c:0},
 {q:"In quale stadio la Juventus vinse la Champions 1996?", o:["Wembley","San Siro","Olimpico di Roma","Santiago Bernabéu"], c:2},
 {q:"Quanti scudetti consecutivi vinse la Juventus dal 2012 al 2020?", o:["7","8","9","10"], c:2},
 {q:"Chi ha segnato il gol più veloce nella storia dei Mondiali?", o:["Hakan Şükür","Christian Vieri","Miroslav Klose","Bebeto"], c:0, n:"Dopo 11 secondi, contro la Corea del Sud nel 2002."},
 {q:"Quale squadra perse le finali di Champions 2000 e 2001?", o:["Atlético Madrid","Valencia","Bayer Leverkusen","Juventus"], c:1},
 {q:"Quale di questi ha vinto il Mondiale sia da giocatore sia da allenatore?", o:["Zidane","Klinsmann","Didier Deschamps","Maradona"], c:2},
 {q:"Qual è il soprannome dell'Udinese?", o:["Zebrette","Grifoni","Lupi","Dorici"], c:0},
 {q:"Lo stadio «Ezio Scida» è la casa di quale squadra?", o:["Catanzaro","Cosenza","Crotone","Reggina"], c:2},
 {q:"Quante volte l'Italia ha vinto l'Europeo?", o:["1","2","3","4"], c:1, n:"1968 e 2021."},
 {q:"Contro chi l'Italia perse la finale di Euro 2012?", o:["Germania","Spagna","Portogallo","Inghilterra"], c:1, n:"4-0 a Kiev."},
 {q:"Chi segnò l'ultimo rigore dell'Italia nella finale del 2006?", o:["Pirlo","Del Piero","Grosso","De Rossi"], c:2}
],

/* ---------- COME SI SCRIVE (ortografia) ---------- */
scrivi: [
 {q:"Il portiere basco del Barcellona e della Spagna, campione d'Europa nel 1992. Scrivi il cognome.", pron:"«Zubi-sar-réta»", a:"Zubizarreta"},
 {q:"Portiere polacco di Juventus e Arsenal. Scrivi nome e cognome.", pron:"«Vóicièch Scènsni»", a:"Wojciech Szczęsny"},
 {q:"L'ala georgiana del Napoli campione d'Italia 2023. Scrivi il cognome.", pron:"«Kvara-tskhé-lia»", a:"Kvaratskhelia"},
 {q:"Centrocampista armeno di Roma e Inter. Scrivi il cognome.", pron:"«Mkhitar-ián»", a:"Mkhitaryan"},
 {q:"Il centrocampista tedesco del Bayern campione del mondo 2014. Scrivi il cognome.", pron:"«Sciuàin-stàigher»", a:"Schweinsteiger"},
 {q:"Il trequartista olandese del Triplete dell'Inter. Scrivi il cognome.", pron:"«Snàider»", a:"Sneijder"},
 {q:"Il centravanti polacco di Dortmund, Bayern e Barcellona. Scrivi il cognome.", pron:"«Levan-dóvski»", a:"Lewandowski"},
 {q:"Il bomber olandese del Manchester United e del Real Madrid. Scrivi il cognome.", pron:"«van Nìstel-rói»", a:"van Nistelrooy"},
 {q:"Il fuoriclasse rumeno di Real, Barcellona e Brescia. Scrivi il nome.", pron:"«Ghiórghe»", a:"Gheorghe"},
 {q:"Il centrocampista serbo della Lazio. Scrivi il cognome (doppio).", pron:"«Milìnkovic Sàvic»", a:"Milinković-Savić"},
 {q:"Il centrocampista ungherese del Liverpool. Scrivi il cognome.", pron:"«Sóbos-lai»", a:"Szoboszlai"},
 {q:"L'attaccante polacco della Juventus e della Roma anni '80. Scrivi il nome.", pron:"«Zbìgnief»", a:"Zbigniew"},
 {q:"L'attaccante serbo di Fiorentina e Juventus. Scrivi nome e cognome.", pron:"«Dùsciàn Vlàhovic»", a:"Dušan Vlahović"},
 {q:"L'attaccante messicano famoso per la «cuauhtemiña». Scrivi il nome.", pron:"«Kua-uté-moc»", a:"Cuauhtémoc"},
 {q:"L'attaccante islandese del Chelsea e del Barcellona. Scrivi il cognome.", pron:"«Gùd-iònsen»", a:"Gudjohnsen", alt:["guðjohnsen"]},
 {q:"Il centrocampista polacco di Siviglia e PSG. Scrivi il cognome.", pron:"«Kri-hó-viak»", a:"Krychowiak"}
],

/* ---------- SOPRA O SOTTO (chi ne ha di più?) ---------- */
sopra: [
 {q:"Chi ha segnato più gol in Serie A?", o:["Francesco Totti","Antonio Di Natale"], c:0, n:"250 contro 209."},
 {q:"Quale stadio ha più posti?", o:["San Siro","Olimpico di Roma"], c:0, n:"Circa 75.800 contro 70.600."},
 {q:"Chi ha vinto più Champions League/Coppe dei Campioni?", o:["Bayern Monaco","Barcellona"], c:0, n:"6 contro 5."},
 {q:"Chi ha più presenze in Nazionale?", o:["Paolo Maldini","Andrea Pirlo"], c:0, n:"126 contro 116."},
 {q:"Chi ha vinto più scudetti?", o:["Genoa","Torino"], c:0, n:"9 contro 7."},
 {q:"Chi ha vinto più Palloni d'Oro?", o:["Marco van Basten","Ronaldo il Fenomeno"], c:0, n:"3 contro 2."},
 {q:"Chi ha segnato di più in una singola Serie A?", o:["Higuaín 2015-16","Nordahl 1949-50"], c:0, n:"36 contro 35."},
 {q:"Quale stadio ha più posti?", o:["Camp Nou","Wembley"], c:0},
 {q:"Quale club è più antico?", o:["Genoa","Juventus"], c:0, n:"1893 contro 1897."},
 {q:"Chi ha segnato più gol in Champions League?", o:["Cristiano Ronaldo","Lionel Messi"], c:0, n:"140 contro 129."},
 {q:"Chi ha vinto più Coppe Italia?", o:["Juventus","Roma"], c:0, n:"15 contro 9."},
 {q:"Chi ha vinto più Europei?", o:["Spagna","Germania"], c:0, n:"4 contro 3."},
 {q:"Chi segnò più gol al Mondiale 2002?", o:["Ronaldo","Klose"], c:0, n:"8 contro 5."},
 {q:"Chi ha più presenze con il Milan?", o:["Paolo Maldini","Franco Baresi"], c:0, n:"902 contro 719."},
 {q:"Chi è più alto?", o:["Peter Crouch","Zlatan Ibrahimović"], c:0, n:"2,01 m contro 1,95 m."},
 {q:"Chi ha vinto più scudetti da allenatore?", o:["Giovanni Trapattoni","Marcello Lippi"], c:0, n:"7 contro 5."},
 {q:"Chi ha segnato più gol in Serie A?", o:["Alessandro Del Piero","Gabriel Batistuta"], c:0, n:"188 contro 184."},
 {q:"Chi ha vinto più Mondiali?", o:["Italia","Argentina"], c:0, n:"4 contro 3 (fino al 2022)."}
],

/* ---------- L'INTRUSO ---------- */
intruso: [
 {q:"Chi NON era tra i campioni del mondo 2006?", o:["Gattuso","Nesta","Iaquinta","Vieri"], c:3},
 {q:"Chi NON ha vinto la Champions League con il Milan?", o:["Seedorf","Shevchenko","Kaká","Ibrahimović"], c:3},
 {q:"Chi NON ha mai giocato nella Juventus?", o:["Vieri","Ibrahimović","Baggio","Totti"], c:3},
 {q:"Quale stadio NON è in Italia?", o:["Ferraris","Dall'Ara","Mestalla","Tardini"], c:2, n:"Il Mestalla è a Valencia."},
 {q:"Chi NON ha vinto il Pallone d'Oro?", o:["Rivera","Baggio","Cannavaro","Buffon"], c:3},
 {q:"Quale nazionale NON ha mai vinto l'Europeo?", o:["Grecia","Danimarca","Belgio","Cecoslovacchia"], c:2},
 {q:"Quale club NON è portoghese?", o:["Benfica","Porto","Celta","Sporting"], c:2},
 {q:"Quale allenatore NON ha vinto la Champions con un club italiano?", o:["Sacchi","Capello","Lippi","Ranieri"], c:3},
 {q:"Chi NON ha giocato nel Napoli di Maradona?", o:["Careca","Alemão","Zola","Rummenigge"], c:3},
 {q:"Quale portiere NON è stato campione del mondo con l'Italia?", o:["Zoff","Buffon","Combi","Zenga"], c:3},
 {q:"Chi NON è stato capocannoniere di un Mondiale?", o:["Schillaci","Paolo Rossi","Ronaldo","Roberto Baggio"], c:3},
 {q:"Chi NON ha vinto la Champions da allenatore del Real Madrid?", o:["Ancelotti","Zidane","Del Bosque","Mourinho"], c:3},
 {q:"Quale squadra inglese NON ha mai vinto la Coppa dei Campioni/Champions?", o:["Liverpool","Aston Villa","Nottingham Forest","Arsenal"], c:3},
 {q:"Chi NON ha vinto il Pallone d'Oro con la maglia del Milan?", o:["Gullit","Van Basten","Weah","Maldini"], c:3},
 {q:"Chi NON è nato a Roma?", o:["Totti","De Rossi","Nesta","Del Piero"], c:3, n:"Del Piero è di Conegliano."}
],

/* ---------- IL FILO ROSSO (cosa li unisce?) ---------- */
filo: [
 {q:"Pirlo, Ibrahimović, Seedorf", a:"Hanno giocato sia nell'Inter sia nel Milan", k:[["inter"],["milan"],["derby"]]},
 {q:"Zoff, Bearzot, Lippi", a:"Hanno vinto un Mondiale con l'Italia", k:[["mondial"],["mondo"]]},
 {q:"Weah, Shevchenko, Kaká", a:"Pallone d'Oro da giocatori del Milan", k:[["pallone"]]},
 {q:"Batistuta, Rui Costa, Toldo", a:"Erano bandiere della Fiorentina negli anni '90", k:[["fiorentina"],["viola"]]},
 {q:"Nesta, Nedvěd, Verón", a:"Giocavano nella Lazio dello scudetto 2000", k:[["lazio"]]},
 {q:"Baresi, Massaro, Baggio", a:"Sbagliarono un rigore nella finale di USA '94", k:[["rigor"]]},
 {q:"Klinsmann, Brehme, Matthäus", a:"I tedeschi dell'Inter di Trapattoni", k:[["inter"]]},
 {q:"Gullit, Van Basten, Rijkaard", a:"Gli olandesi del Milan di Sacchi", k:[["olandes"],["milan"]]},
 {q:"Lewandowski, Klose, Podolski", a:"Sono nati in Polonia", k:[["polon"],["polacc"]]},
 {q:"Pirlo, Totti, Panenka", a:"Famosi rigori a cucchiaio", k:[["cucchiaio"],["panenka"],["scavetto"]]},
 {q:"Cruijff, Guardiola, Xavi", a:"Giocatori e poi allenatori del Barcellona", k:[["barcellona"],["barca"],["barcelona"]]},
 {q:"Totti, Montella, Batistuta", a:"Gli attaccanti della Roma dello scudetto 2001", k:[["roma"]]},
 {q:"Chiellini, Bonucci, Barzagli", a:"La difesa BBC della Juventus", k:[["juve"],["bbc"]]},
 {q:"Careca, Alemão, Maradona", a:"Sudamericani del Napoli scudettato", k:[["napoli"]]}
],

/* ---------- CRONOLOGIA (dal più vecchio al più recente) ---------- */
crono: [
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["L'Italia vince il Mondiale in Spagna",1982],["La Juventus vince la Champions a Roma",1996],["Il Milan perde la finale di Istanbul",2005],["L'Inter fa il Triplete",2010]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["La Grecia vince l'Europeo",2004],["Scoppia Calciopoli",2006],["Il Leicester vince la Premier",2016],["Il Napoli di Spalletti vince lo scudetto",2023]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Si gioca il primo Mondiale",1930],["Il «Maracanazo» dell'Uruguay",1950],["Pelé vince il suo primo Mondiale",1958],["L'Inghilterra campione del mondo",1966]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Nasce la Champions League",1992],["Tre punti a vittoria in Serie A",1994],["La sentenza Bosman",1995],["Debutta il VAR in Serie A",2017]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Primo Pallone d'Oro di Platini",1983],["Maradona arriva al Napoli",1984],["Il Verona vince lo scudetto",1985],["La Sampdoria vince lo scudetto",1991]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Ronaldo il Fenomeno arriva all'Inter",1997],["Ibrahimović arriva al Milan la prima volta",2010],["Higuaín passa alla Juventus",2016],["Cristiano Ronaldo arriva alla Juventus",2018]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Finale di Euro persa col golden gol",2000],["Corea del Sud-Italia e l'arbitro Moreno",2002],["La notte di Berlino",2006],["Finale di Euro persa 4-0 con la Spagna",2012]]},
 {q:"Metti in ordine dal più vecchio al più recente", ev:[["Il Milan di Sacchi vince la Coppa dei Campioni",1989],["Il Parma vince la Coppa UEFA contro la Juve",1995],["La Lazio vince la Coppa delle Coppe",1999],["La Roma vince la Conference League",2022]]}
],

/* ---------- ALL'ASTA (elenchi) ---------- */
aste: [
 {title:"I club che hanno vinto la Champions League dal 2000 al 2025", slots:[{a:"Real Madrid",alt:["real"]},{a:"Bayern Monaco",alt:["bayern"]},"Milan","Porto","Liverpool",{a:"Barcellona",alt:["barca","barcelona"]},{a:"Manchester United",alt:["united","man united"]},"Inter","Chelsea",{a:"Manchester City",alt:["city","man city"]},{a:"Paris Saint-Germain",alt:["psg","paris saint germain"]}]},
 {title:"Le nazionali campioni d'Europa (fino al 2024)", slots:[{a:"Unione Sovietica",alt:["urss"]},"Spagna","Italia",{a:"Germania",alt:["germania ovest"]},"Cecoslovacchia","Francia",{a:"Olanda",alt:["paesi bassi"]},"Danimarca","Grecia","Portogallo"]},
 {title:"Le nazionali campioni del mondo (fino al 2022)", slots:["Brasile",{a:"Germania",alt:["germania ovest"]},"Italia","Argentina","Uruguay","Francia","Inghilterra","Spagna"]},
 {title:"Le nazioni che hanno ospitato un Mondiale (fino al 2026)", slots:["Uruguay","Italia","Francia","Brasile","Svizzera","Svezia","Cile","Inghilterra","Messico",{a:"Germania",alt:["germania ovest"]},"Argentina","Spagna",{a:"Stati Uniti",alt:["usa"]},{a:"Corea del Sud",alt:["corea"]},"Giappone","Sudafrica","Russia","Qatar","Canada"]},
 {title:"Le squadre della Serie A 2024-25", slots:["Atalanta","Bologna","Cagliari","Como","Empoli","Fiorentina","Genoa",{a:"Hellas Verona",alt:["verona"]},"Inter",{a:"Juventus",alt:["juve"]},"Lazio","Lecce","Milan","Monza","Napoli","Parma","Roma","Torino","Udinese","Venezia"]}
],

/* ---------- DOMANDE PER LA LODE (difficili) ---------- */
lode: [
 {q:"Quale tedesco, scudettato col Verona nel 1985, da ragazzo era un atleta di decathlon?", a:"Hans-Peter Briegel", alt:["briegel"]},
 {q:"Chi segnò il gol vittoria del Manchester United al 93' della finale di Champions 1999?", a:"Ole Gunnar Solskjær", alt:["solskjaer","solskjær"]},
 {q:"Contro quale squadra il Milan abbandonò il campo nella «notte dei riflettori» del 1991?", a:"Olympique Marsiglia", alt:["marsiglia","marseille","om"]},
 {q:"Chi arbitrò la finale del Mondiale 2002 Brasile-Germania?", a:"Pierluigi Collina"},
 {q:"In quale città il Milan batté 4-0 il Barcellona nella finale del 1994?", a:"Atene"},
 {q:"Chi era il portiere della Grecia campione d'Europa nel 2004?", a:"Antonios Nikopolidis", alt:["nikopolidis"]},
 {q:"Chi segnò il gol della Grecia nella finale di Euro 2004?", a:"Angelos Charisteas", alt:["charisteas"]},
 {q:"Quale squadra vinse la prima Coppa Italia, nel 1922?", a:"Vado"},
 {q:"Chi è stato il primo africano a vincere il Pallone d'Oro?", a:"George Weah"},
 {q:"Chi segnò il gol decisivo dell'Uruguay nel «Maracanazo» del 1950?", a:"Alcides Ghiggia"},
 {q:"In quale squadra giocava Totò Schillaci prima di passare alla Juventus?", a:"Messina"},
 {q:"Chi allenava l'Hellas Verona campione d'Italia nel 1985?", a:"Osvaldo Bagnoli"}
]
};
