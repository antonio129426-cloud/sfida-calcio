/* Archivio della manche «Istinto puro»: chi ha giocato in quali squadre.
   Dati: Wikidata (licenza libera CC0), scaricati il 23 dicembre 2026.
   sq = squadre e nazionali: [nome, altri modi di scriverlo].
   g  = giocatori con almeno due di queste squadre, dal più al meno famoso: Nome|codici delle squadre.
   agg = aggiunte a mano, più facili: ["Nome Cognome", "Squadra", "Squadra", ...] */
window.SQUADRE = {
agg: [
  // ["Mario Esempio", "Inter", "Lecce"],
],
sq: [["Juventus", "Juve"],
["Inter", "Internazionale"],
["Milan"],
["Roma"],
["Lazio"],
["Napoli"],
["Fiorentina", "Viola"],
["Atalanta"],
["Bologna"],
["Torino", "Toro"],
["Sampdoria", "Samp"],
["Genoa"],
["Udinese"],
["Parma"],
["Cagliari"],
["Verona", "Hellas Verona", "Hellas"],
["Chievo"],
["Palermo"],
["Catania"],
["Lecce"],
["Bari"],
["Brescia"],
["Empoli"],
["Sassuolo"],
["Monza"],
["Venezia"],
["Como"],
["Perugia"],
["Reggina"],
["Reggiana"],
["Piacenza"],
["Vicenza"],
["Padova"],
["Cremonese"],
["Salernitana"],
["Cesena"],
["Pisa"],
["Siena"],
["Livorno"],
["Pescara"],
["Spezia"],
["Frosinone"],
["Modena"],
["Foggia"],
["Ascoli"],
["Ternana"],
["Avellino"],
["Benevento"],
["Crotone"],
["Messina"],
["Treviso"],
["Ancona"],
["Triestina"],
["Spal"],
["Real Madrid"],
["Barcellona", "Barça"],
["Atlético Madrid", "Atletico"],
["Valencia"],
["Siviglia", "Sevilla"],
["Betis"],
["Villarreal"],
["Deportivo La Coruña", "Deportivo"],
["Athletic Bilbao", "Athletic", "Bilbao"],
["Real Sociedad"],
["Real Saragozza", "Saragozza", "Zaragoza"],
["Manchester United", "Man United", "Man Utd", "United"],
["Manchester City", "City", "Man City"],
["Liverpool"],
["Chelsea"],
["Arsenal"],
["Tottenham", "Spurs"],
["Newcastle", "Newcastle United"],
["Everton"],
["Aston Villa"],
["West Ham"],
["Leeds"],
["Leicester"],
["Fulham"],
["Watford"],
["Bayern Monaco", "Bayern", "Bayern Munich"],
["Borussia Dortmund", "Dortmund", "BVB"],
["Bayer Leverkusen", "Leverkusen"],
["Schalke 04", "Schalke"],
["Werder Brema", "Werder", "Brema"],
["Wolfsburg"],
["Amburgo", "HSV"],
["Eintracht Francoforte", "Eintracht"],
["Lipsia", "RB Lipsia", "Leipzig"],
["PSG", "Paris Saint-Germain", "Paris"],
["Marsiglia", "Marseille"],
["Lione", "Lyon"],
["Monaco"],
["Lilla", "Lille"],
["Nizza", "Nice"],
["Bordeaux"],
["Ajax"],
["PSV"],
["Feyenoord"],
["Benfica"],
["Porto"],
["Sporting Lisbona", "Sporting"],
["Galatasaray"],
["Fenerbahçe"],
["Beşiktaş"],
["Celtic"],
["Rangers"],
["Anderlecht"],
["Bruges", "Club Bruges"],
["Olympiakos", "Olympiacos"],
["Shakhtar Donetsk", "Shakhtar"],
["Dinamo Kiev", "Dynamo Kiev"],
["Zenit", "Zenit San Pietroburgo"],
["Dinamo Zagabria"],
["Stella Rossa", "Crvena Zvezda"],
["Basilea", "Basel"],
["Boca Juniors", "Boca"],
["River Plate", "River"],
["Santos"],
["Flamengo"],
["San Paolo", "Sao Paulo"],
["Corinthians"],
["LA Galaxy", "Los Angeles Galaxy"],
["Inter Miami"],
["Al-Nassr"],
["Al-Hilal", "Al Hilal"],
["Italia"],
["Francia"],
["Germania"],
["Spagna"],
["Inghilterra"],
["Portogallo"],
["Olanda", "Paesi Bassi", "Nederland"],
["Belgio"],
["Croazia"],
["Argentina"],
["Brasile"],
["Uruguay"]],
g: `Lionel Messi|3q1j3e2g
Cristiano Ronaldo|3f001t3m1i2s
Pelé|3r39
Diego Armando Maradona|3q1j37051m
Neymar|3g1j3r2g39
Zinédine Zidane|2m3i001i
David Beckham|3l3d1t022g1i
Kylian Mbappé|3i2j2g1i
Johan Cruijff|2n1j2p3n
Francesco Totti|3h03
Ronaldo|1j3r3c01022o1i
Zlatan Ibrahimović|2n1j01003d1t022g
Franz Beckenbauer|2d273j
Ronaldinho|1j3r3a022g
Luka Modrić|3p34021i1y
Gianluigi Buffon|3h002g0d
Luis Suárez|2n1k1j3e1v3s
Karim Benzema|3g3i2i1i
Mesut Özil|1x2u3j1i2a2b
Mohamed Salah|361w061v03
Robert Lewandowski|1j2728
Andrés Iniesta|1j3k
Frank Lampard|1w3l1u22
Michel Platini|3i00
Thierry Henry|1x1j3i002j
Lamine Yamal|1j3k
Miroslav Klose|273j042b
Iker Casillas|2r1i3k
Wayne Rooney|203l1t
Antoine Griezmann|1k1j3i1r
Kaká|3r3a021i3b
Manuel Neuer|273j2a
Robin van Persie|1x2u2p1t3n
Erling Haaland|281u
Harry Kane|273l241y
Steven Gerrard|3l3d1v
Josep Guardiola|1j0l033k
Xavi|1j3k
Thomas Müller|273j
Eusébio|2q3m
George Weah|1w1u2h022j2g
Gareth Bale|1i1y
Kevin De Bruyne|3o1w1u052b2c
Ferenc Puskás|1i3k
Paul Pogba|3i001t2j
Sadio Mané|3f271v
Eden Hazard|3o1w2k1i
Arjen Robben|271w3n2o1i
Didier Drogba|1w2t2h
Mario Balotelli|0l0b013h1v1u2h020o2l
James Rodríguez|27202j302r1i3b
Fernando Torres|1k1w1v023k
Samuel Eto'o|1j1w20011i0a
Lukas Podolski|1x272t3j01
Alfredo Di Stéfano|3q371i383k
Carlo Ancelotti|3h020d03
Gerard Piqué|1j1t1s3k
Gerd Müller|273j
Roberto Baggio|18080l06013h00020v
Sergio Agüero|3q1k1j1u
Sergio Ramos|2g1i1m3k
Olivier Giroud|1x1w3i2k02
Franck Ribéry|27063i2t2h0y
Romelu Lukaku|2y3o1w202u011t0503
Gary Lineker|1j203l241y
Marco van Basten|2n023n
George Best|251t
Xabi Alonso|271v1i1r3k
Marcus Rashford|211j3l1t
Andrij Ševčenko|1w3202
Thibaut Courtois|1k3o1w1i
Diego Forlán|1k011t3s1o
Philipp Lahm|273j
Alessandro Del Piero|3h000w
Toni Kroos|29273j1i
Edinson Cavani|371t052g0h3s1l
Cesc Fàbregas|1x1j1w0q2j3k
Ousmane Dembélé|1j283i2g
Andrea Pirlo|0l013h00020s
Daniel Alves|1j3r002g3b1m
Ángel Di María|3q2q001t2g1i
Lothar Matthäus|273j01
David Villa|1k1j1s3k1l
Fabio Cannavaro|013h00050d1i
Hugo Lloris|3i2i2l1y
Michael Ballack|29271w3j
Raúl González Blanco|1i2a3k
Oliver Kahn|273j
Bobby Charlton|3l1t
Vinícius Júnior|3r3a1i
Roberto Carlos|3r3c2u011i
Paolo Maldini|3h02
David de Gea|1k061t3k
Éric Cantona|2m3i231t2h
Sergio Busquets|1j3e3k
Jude Bellingham|283l1i
John Terry|211w3l
Ivan Rakitić|1j363p2a1m
Michael Owen|3l1v1t1z1i
Paulo Dybala|3q000h03
Romário|2n1j3r3a2o1l
Marcelo Vieira da Silva Júnior|3r301i
Son Heung-min|2d291y
Luís Figo|1j013m1i2s
Casemiro|3r3e1t2r1i3b
Jérôme Boateng|2d273j2i1u0y
Carles Puyol|1j3k
Garrincha|3r3c3a
Jordi Alba|1j3e3k1l
Rivaldo|1j3r3c1p02303b
Didier Deschamps|2m1w3i002h1l
Riyad Mahrez|241u
Wesley Sneijder|2n2t012l3n1i
Marco Reus|283j3d
Hernán Crespo|3q1w0b0104020d38
Nemanja Vidić|011t35
Edwin van der Sar|2n25001t3n
Raphaël Varane|0q3i1t1i
Mario Götze|27282e3j2o
David Silva|1u1r3k1l
N'Golo Kanté|1w2u3i24
Yaya Touré|1j1u2j30
Dennis Bergkamp|2n1x013n
Jordan Henderson|2n1w3l1v
Jürgen Klinsmann|273j012j0a1y
Robinho|3r1u021i39
Mario Mandžukić|1k273p3400022c
Arturo Vidal|1j273a0100
Diego Godín|1k0e013s1o
Rodri|1k1j1u3k1o
Philippe Coutinho|211j273r011v39
Raheem Sterling|1x1w2p3l1v1u
Bastian Schweinsteiger|273j1t
Ruud van Nistelrooij|2d1t3n2o1i
Pepe|2v2r3m1i
Zico|3r3a0c
Gonzalo Higuaín|3q1w3e0002051i38
Carlos Tévez|3q373c001u1t22
Sami Khedira|3j001i
Mats Hummels|27283j03
Juan Mata|1w2t1t3k1l
Pepe Reina|211j270q041v02053k1o
Ruud Gullit|1w2p023n2o0a
Alexis Sánchez|1x1j011t2h381m0c
Thiago Silva|3r1w022g2r
Petr Čech|1x1w
Alan Shearer|3l1z
Rio Ferdinand|3l231t22
Virgil van Dijk|2w1v3n
Lilian Thuram|1j3i002j0d
Alisson Becker|3r1v03
Henrix Mxit'aryan|1x28011t0331
Achraf Hakimi|28012g1i
Víctor Valdés|1j1t3k
Nani|2u041t3m2s1l0p
Ashley Cole|1x1w3l3d03
Kevin Keegan|2d3l1v1z
Javier Mascherano|3q1j3c1v3822
Harry Maguire|3l241t
Diogo Jota|1k1v2r3m
David Luiz|1x2q3r1w3a2g3b
Diego Costa|1k3r1w3k
Pierre-Emerick Aubameyang|1x1j281w1p2k2h022j
Paul Scholes|3l1t
Patrick Vieira|1x3i01001u02
Giorgio Chiellini|063h001203
Keylor Navas|2g1i
Hidetoshi Nakata|08060d0r03
Ivan Perišić|27282z3p012o1y2c
Wojciech Szczęsny|1x1j0003
Aaron Ramsey|1x002l2x
Mario Gómez|272v063j2c
Arda Turan|1k1j2t
Javier Zanetti|3q01
Roberto Firmino|3r1v
Bukayo Saka|1x3l
Joshua Kimmich|273j2f
Mikel Arteta|1x1j202g2x1r
Paolo Rossi|0q3h00020r0f0v
Hristo Stoičkov|3f1j0d
Leonardo Bonucci|0k2u0b013h0002101e
Álvaro Arbeloa|1p1v1i1s3k22
Xherdan Shaqiri|3627012i1v
Emmanuel Adebayor|1x1u2j1i1y
Álvaro Morata|1k1w0q2t00021i3k
Andrej Aršavin|1x33
Bruno Miguel Borges Fernandes|1t3m0a2s0c
Anderson Luís de Souza|1j2q1w3c2r3m
Pedri|1j3k
Ashley Young|21203l011t26
Daniel Carvajal|291i3k
Frank Rijkaard|2n023n1s2s
David Trezeguet|3i002j38
Mario Kempes|3q381l
Michael Laudrup|2n1j00041i
Nicolas Anelka|1x1w2u3i001v1u2g1i
Klaas-Jan Huntelaar|2n023n2o1i2a
Michael Carrick|3l1t1y22
Christian Eriksen|2n011t1y2c
Ferran Torres|1j1u2g3k1l
André Schürrle|29281w253j2c
Edin Džeko|2u06011u032a2c
Shinji Kagawa|2v281t1s
Marc-André ter Stegen|2n1j3j
Javier Hernández|293d1t1i1m22
Gabriel Batistuta|3q3706013803
Memphis Depay|1k1j3c2i1t3n2o
Patrice Evra|3i001t2h2j0o2l22
Éric Abidal|1j3i2k2i2j30
Ronald Koeman|2n1j2p3n2o
Vincent Kompany|2d2y3o1u
Dunga|3r3c06131039
Luis Enrique|1j1i3k
Park Ji-sung|1t2o
Samuel Umtiti|1j3i0j2k2i
Dino Zoff|3h00050c
Diego Simeone|3q1k0104101m
Salvatore Schillaci|013h001d
David Alaba|271i0c
Raúl Albiol|05101i3k1l1o
Αrda Güler|2u1i
Gavi|1j3k
Filippo Inzaghi|073h00020d0u0s0f
Jordan Pickford|203l
Radamel Falcao|1k1w2t1t2j2r38
Rafael van der Vaart|2n2d1n3n1i1y
Makoto Hasebe|2e2c
Gheorghe Hagi|1j0l2t1i
Federico Valverde|1p1i3s
Giuseppe Meazza|07013h0002
Yūto Nagatomo|0z2t012h
Kai Havertz|1x291w3j
Theo Walcott|1x203l
Julian Draxler|2q3j2g2a2c
Dejan Lovren|3p342i1v33
Jens Lehmann|1x283j022a
Jamie Vardy|0x3l24
Khvicha K'varatskhelia|052g
Givanildo Vieira de Souza|3r2r33
Per Mertesacker|1x3j2b
Takumi Minamino|1v2j
Fredrik Ljungberg|1x2w22
İlkay Gündoğan|1j282t3j1u
Samir Nasri|2y1x3i1u2h1m22
Davor Šuker|1x3p341i1m22
Gianluigi Donnarumma|3h1u022g
Lautaro Martínez|3q01
Declan Rice|1x3l22
César Azpilicueta|1k1w2h1m3k
Dirk Kuijt|2u2p1v3n
Clarence Seedorf|2n01023n1i0a
Roberto Mancini|083h04240a
Julián Álvarez|3q1k1u38
Takashi Inui|1n2e
Ansu Fati|1j2j3k
Francisco Román Alarcón|1n1i1m3k1l
Luke Shaw|3l1t
Antonio Rüdiger|1w3j1i03
Michael Essien|1w2i021i
Dele Alli|2v0q203l1y
Gennaro Gattuso|3h020r2x0y
Mauro Icardi|3q2t012g0a
Karl-Heinz Rummenigge|273j01
Pavel Nedvěd|0004
Jamie Carragher|3l1v
Robbie Keane|212w013d231v1y22
Thiago Alcántara|1j271v3k
Cafu|3r021s033b
Alberto Gilardino|080m060b3h020h0d130u140f
Luis Antonio Valencia|1t1o
Branislav Ivanović|1w33
Peter Schmeichel|211u1t2s
Jesús Navas|1u1m3k
Ricardo Quaresma|1j2v1w012r3m2s
Marek Hamšík|0l05
Bebeto|3r1p3a1m
Antonio Conte|3h000j
Phil Foden|3l1u
Emiliano Martínez|3q1x211w
Gary Neville|3l1t
Divock Origi|3o2k1v022c
Shkodran Mustafi|1x203j0a2a1l
Cole Palmer|1w3l1u
Jakub Błaszczykowski|28062c
Daniele De Rossi|373h03
Martin Ødegaard|1x1i1r
Thomas Vermaelen|2n1x1j3o03
Julio Cesar Soares Espíndola|2q3r0g3a01
Santiago Cazorla|1x3k1o
Joe Hart|2w3l1u091y22
Danny Welbeck|1x1w3l1t26
Bacary Sagna|1x1b3i1u
Bruno Alves|0e2u0d2r3m2x33
Aleksandr Keržakov|1m33
Sergio Romero|3q371t2j0a0p
Claudio Ranieri|0i0h03
Trent Alexander-Arnold|3l1v1i
Kasper Schmeichel|2y2w23241u2l
Mauricio Pochettino|3q2m2g
Mário Zagallo|3r3a
Fred|3r2i
Fábio Coentrão|2q2j3m1i1s2s
Nacho|1i3k
Ricardo Carvalho|1w2j2r3m1i
Willian|1x3r1w3c253031
Sócrates|3r3c063a39
Toby Alderweireld|2n1k3o1y
Kevin-Prince Boateng|1j2v282e060b020o0n2a1y
Bernardo Silva|2q1u2j3m1i
Antonio Di Natale|0m3h0c
Leroy Sané|272t3j1u2a
Nicklas Bendtner|1x002c
Leighton Baines|203l
Roy Keane|2w1t
Franco Baresi|3h02
Fabien Barthez|3i1t2h2j
James Milner|213l231v1u1z
Marcel Desailly|1w3i2h02
Dani Olmo|1j342f3k
Philip Anthony Jones|3l1t
Asamoah Gyan|160c
Maya Yoshida|3d0a2a
Denis Čeryšev|1i1m1l0p1o
Marouane Fellaini|3o201t
Koke|1k3k
Kazuyoshi Miura|340b39
Timo Werner|1w3j2f1y
Ciro Immobile|2v08280b3h000413111m09
Paul Breitner|273j1i
Fernandinho|3r1u31
Leonardo Nascimento de Araújo|3r3a022g3b1l
Kyle Walker|213l1u021y
Michael Olise|273i
Vicente del Bosque|1i3k
Mateo Kovačić|1w3p34011u1i
Jamil Musiala|273j
Jack Wilshere|1x3l22
Axel Witsel|1k3o2q282l33
Dimităr Berbatov|29251t2j1y
Nicolás Otamendi|3q2q1u2r381l
Patrick Kluivert|2n1j2k021z3n2o1l
Bobby Robson|253l
Maxi Rodríguez|3q1k1v
Thiago Motta|1k1j3r0b013h2g
Oscar dos Santos Emboaba Júnior|3r1w3b
Benjamin Pavard|273i012k2h
Alessandro Nesta|3h0402
João Félix|3f1k1j2q1w023m
Cody Gakpo|1v3n2o
Tomáš Rosický|1x28
Claudio Bravo|1j1n1u1r
Jan Vertonghen|2n2y3o2q1y
Kepa Arrizabalaga|1x1q1w1i3k
Rodrygo Goes|3r1i39
Rudi Völler|293j2h032b
Granit Xhaka|1x3629
Lucas Vázquez|291i3k
Eduardo Camavinga|3i1i
Diego Milito|3q0b011s
Alexandre Pato|3r1w3c023b1o
Kolo Touré|1x2w1v1u
Andreas Brehme|273j011s
Fabio Capello|3h0002031h
Darijo Srna|0e3p31
Bojan Krkić|2n1j0203
Claudio Marchisio|0m3h0033
Kenny Dalglish|2w1v
Fernando Llorente|1q00051m3k1y0c
Blaise Matuidi|3i3e002g
Adrien Rabiot|3i002h022g
Juan Román Riquelme|3q1j371o
Just Fontaine|3i2l
Shunsuke Nakamura|2w0s
John Stones|203l011u
Gabriel Jesus|1x1j3r1u
Frenkie de Jong|2n1j3n
Richarlison|3r201y26
Alexander Isak|281v1z1r
Rivelino|3g3r3c
Victor Osimhen|2t2k052c
Emre Can|2927283j001v
Raphinha|1j3r232s
Chris Smalling|253l1t2r03
Rafael Leão|2t2k023m2s
Jadon Giampiero Boniperti Sancho|21281w3l1t
Marco Verratti|3h2g13
Hakim Ziyech|2n1w2t
Dimitri Payet|3i2k2h22
João Cancelo|3g1j272q01001u3m1l
Enzo Fernández|3q2q1w1u38
Andrea Barzagli|180g3h000h0u2c
Mark van Bommel|1j27023n2o
Benedikt Höwedes|3j002a
Marco Asensio|212u2g1i3k
Ibrahim Afellay|1j3n302o2a
Marco Materazzi|20013h041d0r
Giovanni van Bronckhorst|1x1j2p3n2x
Lorenzo Insigne|173h05130a
Pedro Rodríguez Ledesma|1j1w04033k
Claude Makelélé|1w3i2h2g1i
Rafael Márquez|1j2j0f
Adil Rami|2u3i2k2h021m1l
Sulley Muntari|1p0102130c
Gordon Banks|3l24
Gary Cahill|211w3l
Federico Chiesa|063h001v
Dragan Stojković|2h350f
Enner Valencia|37202u22
Luis Díaz|271v2r
Rui Patrício|073m032s
Marcos Rojo|3q371t2s
Luis Aragonés|1k1n1i3k
Kingsley Coman|3f273i002g
Aleksandar Mitrović|3g2y251z
Nico Williams|1q3k
Robert Pires|1x213i2h1o
Stephan El Shaarawy|0b3h022j0w03
Paul Gascoigne|203l041z2x1y
Daley Blind|2n271t3n
Jack Grealish|21203l1u
Laurent Blanc|1j3i011t2h05
Raul Meireles|1w2u1v2r3m
Henrik Larsson|1j2w2p1t
Maicon|3r011u2j03
Milan Baroš|212t2i1v
Antonio Cassano|0k013h020d1i030a0f
Florent Malouda|1w3i2i
Rui Costa|2q06023m
Hakan Şükür|2t010d09
Tim Howard|201t
Landon Donovan|2927203d
Jan Oblak|1k2q
Vedran Ćorluka|293p341u1y
Anthony Martial|3i2i1t2j1m
Daniel Sturridge|1w3l1v1u
João Moutinho|2j2r3m2s
Marc Cucurella|1j1w1i3k
Christian Pulisic|281w02
Takefusa Kubo|1i1r1o
Gigi Riva|0e3h0d
Bixente Lizarazu|1q272m3i2g
Carlos Vela|1x1r
Sergi Roberto|1j0q3d3k
Hakan Çalhanoğlu|2d290102
Désiré Doué|3i2g
Miralem Pjanić|1j2v002i03
Eric Dier|273l2j2s1y
Martín Demichelis|3q1k271u38
Ivica Olić|2d273p342c
Adriano Leite Ribeiro|3r3c063a010d033b
Ryan Babel|2n2v1p252t1v3n
Edgar Davids|2n1j0100023n1y
Jurij Žirkov|1w33
Fernando Gago|3q371i031l
Jermain Defoe|3l2x1y22
William Gallas|1x1w3i2h1y
Gareth Barry|21203l1u
Lucas Hernández|1k27373i2g
Fernando Muslera|2t043s
Clint Dempsey|251y
Mikel Oyarzabal|1r3k
Jari Litmanen|2n1j251v
Dušan Vlahović|2v0600
Matthijs de Ligt|2n27001t3n
Alexis Mac Allister|3q371v
Massimiliano Allegri|0e12050w0r1310
Douglas Costa|273r0g003d31
Ahmed Musa|3f24
David Ospina|3f1x052l
Viktor Gyökeres|1x2s
Jules Koundé|1j2m3i1m
Aurélien Tchouaméni|2m3i2j1i
Serge Gnabry|1x273j2b
Zbigniew Boniek|0003
Nuri Şahin|282p1v1i2b
Florian Wirtz|293j1v
Dries Mertens|3o2t052o
Simon Mignolet|3o2z1v
Raymond Kopa|3i1i
Jean-Pierre Papin|272m2z3i2h02
Daniel Passarella|3q060138
Andreas Christensen|1j1w
Jorginho|29273r3a3b
Peter Crouch|213l1v1y
Salomon Kalou|1w2p2k
Renato Sanches|272q2k2g3m03
Mikel Merino|1x281z1r3k
Javier Saviola|3q1j2q2j301i381m0f
Luca Toni|270l0m060b3h00160h031e0f0v
Steve Mandanda|3i2h
John Arne Riise|251v2j03
Bobby Moore|253l22
Esteban Cambiasso|3q0124301i38
Alex Oxlade-Chamberlain|1x2v2w3l1v
Omar Sívori|3q3h000538
Ibrahima Konaté|3i2f1v1i
Lionel Scaloni|3q071p0422
Marko Arnautović|0801352b22
Jun'ichi Inamoto|1x2e252t
Nacho Monreal|1x1r3k
Careca|3r053b39
Ramón Díaz|3q1a06012j0538
Filipe Luís Kasmirski|2n1k3r1w1p3a
Georginio Wijnaldum|2p1v1z3n2g2o03
Mason Mount|1w3l1t
Giovanni Trapattoni|3h00
Fabio Quagliarella|18063h00050a090c
Leon Goretzka|21273j2a
André Ayew|2u2h22
Jesse Lingard|3c3l241t22
Lucas Digne|211j203i2k2g03
José Paulo Bezerra Maciel Júnior|1j3r3c1y
Peter Bosz|2p3n
Jasper Cillessen|2n1j3n1l
Arkadiusz Milik|2n29002h05
Youri Tielemans|2y213o241t2j
Marko Marin|2y1w063j301m352b
Holger Badstuber|273j2a
Roman Weidenfeller|283j
Héctor Bellerín|1x1j1n3k2s26
Gianluca Zambrotta|1j0k0q3h0002
Glen Johnson|1w3l1v22
Maarten Stekelenburg|2n20252j3n03
Walter Samuel|3q3637011i03
Dejan Stanković|010435
Javi Martínez|1q273k
Rüştü Reçber|1j2v2u
Gervinho|1x2k0d03
Simon Kjær|072u2k020h031m2c
Youri Djorkaeff|3i012j2g
Samir Handanovič|01041e0c
Frank de Boer|2n1j2t3n2x
Aleksandar Kolarov|01041u03
Denis Law|1u1t09
Ezequiel Garay|3q2q1i1l33
Nemanja Matić|2q1w2i1t030n
Gareth Southgate|213l
Oleh Protasov|3230
Kōji Nakata|362h
Marcos Aoás Corrêa|3r3c2g03
Reece James|1w3l
Łukasz Fabiański|1x22
Danilo Luiz da Silva|3r3a001u2r1i39
Juan Sebastián Verón|3q371w01041t0d0a
Juan Cuadrado|071w0601000j100c
Yann Sommer|36272z01
Kieran Trippier|1k3l1u1z1y
Claudio Pizarro|271w2b
Vincent Aboubakar|3f2v0o2r
Pau Cubarsí|1j3k
Julen Lopetegui|1j1i3k
Alexandre Lacazette|1x3i2i
Matthias Ginter|283j
Andrew Robertson|1v1y
Lucimar Ferreira da Silva|29273r01003b
Ander Herrera|1q371t2g1s3k
Luka Jović|2q2e06021i35
Paulo Ferreira|1w2r3m
Joe Cole|211w3l2k1v22
Aaron Lennon|203l231y
Stefan de Vrij|2p01043n
Laurent Koscielny|1x2m3i
Philippe Mexès|3i0203
Dida|3r3c02
Christian Vieri|071k06013h0004022j10090p
Hatem Ben Arfa|2m3i2k2i2h1z2l2g
Djibril Cissé|3i041v2h0v
Emile Heskey|213l241v
Éver Banega|3q1k37011m1l
Martin Škrtel|072u1v33
Sokratis Papastathopoulos|1x1n280b02302b
Fabián Ruiz Peña|1n052g3k
Joan Capdevila|1k2q1p3k1o
Giōrgos Karagkounīs|2q2501
Thomas Meunier|3o282z2k2g
Ritsu Dōan|2e2o
Phil Jagielka|203l
Stephan Lichtsteiner|1x00042k
Ignazio Abate|0m3h0216050u09
Gianni Rivera|3h02
Unai Simón|1q3k
Peter Shilton|3l2422
Brahim Abdelkader Díaz|1u021i3k
Iago Aspas|1v1m3k
Haris Seferović|2q2e062t0j1r
José Antonio Reyes|1x1k2q1i1m3k
Osvaldo Ardiles|3q2g1y
Dominik Sbolzai|2f1v
Éder Militão|3r2r1i3b
Eric Maxim Choupo-Moting|2d272g2a
Bryan Ruiz|252o392s
Domagoj Vida|292v3p3234
Ross Barkley|211w203l232l
Atsushi Yanagisawa|1d0a
Yassine Bounou|3g1k1s1m
Daniele Massaro|063h020o03
Mattia De Sciglio|0m3h002i02
Marcelo Brozović|3f3p3401
Aymeric Laporte|3f1q1u3k
Yannick Carrasco|1k3o2j
Owen Hargreaves|273l1u1t
Anthony Gordon|1j203l1z
Giovani dos Santos|1j2t3d1y1o
Leandro Paredes|3q370g0m002g0333
Fábio Henrique Tavares|3r1v2j1i
Danny Rose|3l231z1y26
John Heitinga|2n1k20253n
Robert Enke|1j2q2u3j
Alessandro Florenzi|1c3h022g031l
Jonathan Tah|2d29273j
Breel Embolo|362j2a
Riccardo Montolivo|07063h02
Mark Schwarzer|1w2524
Niko Kovač|2d29273p
Ederson Moraes|2q3r2u1u
Presnel Kimpembe|3i2g
Nigel de Jong|2n2d2t3d1u023n
Rafael Pereira da Silva|3r2i1t
Jérémy Toulalan|2m3i2i2j
André Onana|2n011t
Eiður Guðjohnsen|1j2z1w252j2o1y
Gilberto Silva|1x3r
Martín Cáceres|1j0e06003d041m3s0f1o
Yakubu Aiyegbeni|2024
Fernando Hierro|1i3k
Giōrgos Samaras|3g2w1u1s
Giacinto Facchetti|013h
Sol Campbell|1x3l1z1y22
Marcos Llorente|1k1i3k
Johan Neeskens|2n1j3n
Manuel Locatelli|3h00020n
Teddy Sheringham|3l1t1y22
Gianluca Vialli|1w0x3h000a
Pablo Zabaleta|3q1u22
Emmanuel Petit|1x1j1w3i2j
Javier Pastore|3q2g0h03
Jonny Evans|241t
Ryo Miyaichi|1x2p
Scott McTominay|1t05
Bernd Leno|1x29253j
Lisandro Martínez|2n3q1t
Carlos Alberto Torres|3r3a39
Victor Moses|1w2u011v22
Jorge Valdano|3q1i1s
Hernanes|3r0100043b
Txiki Begiristain|1j1p1r3k
Kalidou Koulibaly|3g1w05
Danijel Subašić|3p2j
Paulo Futre|1k2q2h022r3m0t0s2s22
Jorginho|1x1w3a3h050f
Gerald Vanenburg|2n3n2o
Hamit Altıntop|272t1i2a
Sepp Maier|273j
Daniel Van Buyten|2d273o1u2h
Matteo Darmian|08013h1t020w0h0d09
Medhi Benatia|27002h030c
Andrej Kramarić|3p3424
Radja Nainggolan|3o0e010u031h
Gylfi Sigurðsson|201y
Adam Lallana|3l1v
Rodrigo de Paul|3q1k3e0c1l
Moussa Sissoko|3i1z1y26
Gabriel Martinelli|3g1x3r
Neto Murara|1x1j3r06001l
Nuno Mendes|2g3m2s
Bradley Barcola|3i2i1v2g
Gunnar Nordahl|0203
Yoann Gourcuff|2m3i2i02
Kevin Trapp|2e3j2g
Sead Kolašinac|1x072h2a
Pablo Aimar|3q2q1s381l
José Giménez|1k1p3s
Andy Carroll|2m3l1v1z22
Julio Salinas|1q1k1j1p3k
Nélson Semedo|1j2q2u3m
Franck Kessié|071j0z02
Carlos Marchena|2q1p1m3k1l1o
Mathieu Valbuena|2u3i2i2h30
Jérémy Ménez|0k2m3i022j2g0s03
Roberto Ayala|3q02051s381l1o
Gaël Clichy|1x3i1u
Rodrigo Bentancur|37001y3s
Oleksandr Zinčenko|2n1x1u2o31
Daichi Kamada|2e04
Adrian Mutu|0z1w060100120d0f
Denzel Dumfries|013n2o1i
Manuel Akanji|3628011u
David Raya|1x3k
Álvaro Odriozola|27061i1r3k
Nicolò Barella|0e0q013h
Obafemi Martins|011z0t2c
Alex Iwobi|1x2025
Denis Zakaria|1w002j
Takehiro Tomiyasu|2n1x08
Jonás Gutiérrez|3q1p1z
Rúben Dias|2q1u3m
Hélder Postiga|1p042r3m1s2s1y1l
Ian Rush|00231v1z
Álvaro Negredo|2v1u1i1m3k1l
Theo Hernández|3g1k3i021i1r
Giuseppe Bergomi|013h
Ezequiel Lavezzi|3q0b052g
Seydou Doumbia|361z032s
Salvatore Sirigu|1f0x060b3h052l2g0h1m090p
Andrij Jarmolenko|283222
Luuk de Jong|1j1z3n2o2r1m
Erik Lamela|3q38031m1y
Naohiro Takahara|2d372e
Ernesto Valverde|1q1j3k
Sjarhej Alejnikaŭ|000j
Jordan Ayew|21242h
Kieran Gibbs|1x3l3e
Raphaël Guerreiro|27283m
Uwe Seeler|2d3j
Uli Hoeneß|273j
Darwin Núñez|3g2q1v3s
Anderson Luís de Abreu Oliveira|3r061t2r
Tomasz Kuszczak|1t26
Matthias Sammer|283j01
Nwankwo Kanu|2n1x01
Arne Friedrich|3j2c
Rayan Cherki|3i2i1u
Ricardo Rodríguez|1n022o092c
Wes Brown|3l1t
Patrick Mboma|0e2g0d
Tom Cleverley|21203l241t26
Benjamin Foster|3l1t26
Manuel Almunia|1x2622
Kobbie Mainoo|3l1t
Niklas Süle|27283j
Alexander Sørloth|1k2f1r1o
Mario Pašalić|071w3p022j
Federico Bernardeschi|081c063h00
Ollie Watkins|3g213l
Dani Ceballos|1x1n1i3k
Yerry Mina|1j0e2006
Christian Panucci|1w0b013h022j0d1i03
Eduardo Alves da Silva|1x3p343a31
Mathieu Debuchy|1x2m3i2k1z
Philippe Senderos|1x212025022x1l
Mauro Camoranesi|3h000f
Seydou Keita|1j2h031m1l
Alberto Aquilani|063h001v0213030n2s1g
Jerzy Dudek|2p1v1i
Burak Yılmaz|2v2u2t2k
Luís Fabiano|3r2r3b1m
José María Gutiérrez|2v1i3k
Aljaksandr Hleb|1x1j2c
Alexandre Song|1x1j22
Sami Hyypiä|291v
Raúl Jiménez|1k2q25
Joey Barton|3l1u2h1z2x
Emre Belözoğlu|1k2u2t011z
Dayot Upamecano|273i2f
Zinho|3r3a
Lucas Neill|202t2622
Andy Cole|1x253l1u1t1z
Ben Chilwell|1w3l24
Ademola Lookman|071k2025242f
David Seaman|1x3l231u
Jairzinho|3r2h
Paulo Wanchope|1u22
Michy Batshuayi|3o2v281w2e2u2t2h1l
Wout Weghorst|2n2v1t3n2c
Rodrigo Palacio|3q37080l0b01
Luciano Spalletti|0m14
Vinnie Jones|1w23
Siniša Mihajlović|0104030a35
Marc Bartra|1j1n283k
Nikola Kalinić|1k3p0602030f
César Luis Menotti|3q3739
Didi|3r1i3b
Jô|3r3c202t1u
Lucas Moura|3r2g3b1y
César Sampaio|3r3c1p3b39
Paulo Roberto Falcão|3r033b
Gary Medel|2v3708011m
Niclas Füllkrug|283j022b22
José Salomón Rondón|201z3833
Šime Vrsaljko|1k3p340b01300n
Alfreð Finnbogason|301r
Alpay Özalan|212v2u
Lucas Biglia|2y3q0402
Uwe Bein|2d2e3j
Anatolij Tymoščuk|273133
Slaven Bilić|3p2022
Pablo Sarabia|2g1i1m3k2s
Francisco Alcácer|1j283k1l1o
Ryan Gravenberch|2n271v3n
William Saliba|1x3i2h2l
Ronald Araújo|1j1v3s
Kamil Glik|0k1b2j0h09
Noni Madueke|1x1w3l2o38
Vitinha|2g2r3m
Ayase Ueda|2p2k
Fabian Schär|361p1z
Nacer Chadli|2y3o2j1y
Dante Bonfim Costa Santos|273r2k2l2c
Gianfranco Zola|0e1w3h050d
Torsten Frings|27283j2b
Phillip Cocu|1j3n2o
Aggelos Charisteas|2n3f292p2a2b
Nabil Fekir|1n3i2i
Oliver Bierhoff|2d180g3j022j0c
Felix Magath|2d3j
Marcell Jansen|2d273j
Vedad Ibišević|2g2a
André Silva|2e2f022r3m1r1m2b
Corentin Tolisso|273i2i
Thomas Lemar|1k3i2j
Patrik Schick|292f030a
Lucas Torreira|1x1k062t130a3s
Mike Maignan|3i2k02
Yohan Cabaye|3i2k1z2g
Massimo Ambrosini|180z063h02030v
André-Pierre Gignac|3i2h
Daniel Güiza|1j2u3k
Khalid Boulahrouz|2d1w2p3n1m2s
Vincenzo Iaquinta|0z3h000w0c
Andrés Guardado|291n1p2o1l
Robert Green|1w3l2322
Marcus Thuram|3i01
Marc Overmars|2n1x1j3n
Kurt Zouma|1w203i22
Alessandro Costacurta|3h020o
Rinus Michels|2n3n
Juan Francisco Torres|1k1i3b3k
Fabio Grosso|013h002i0h0r
Ferland Mendy|3i2i1i
Demetrio Albertini|071k1j3h04020w
Claudio Caniggia|3q072q372x38030f
Tony Adams|1x3l
Jürgen Kohler|27283j00
Guillermo Stábile|3q0b050h
Stevan Jovetić|06011u2j301m
Ivan Strinić|3p02050a
Loris Karius|2v1v1z2a
Luiz Gustavo Dias|3f273r2u2h3b2c
Matheus Cunha|1k3r2f1t
Alcides Ghiggia|3h02033s
Jon Andoni Goikoetxea|1q1j1r3k
Luiz Antônio da Costa|3r3c0r3b3909
Victor Lindelöf|212q1t
Arthur Melo|1j3r06001v39
Idrissa Gueye|21202k2g
Davide Astori|0e0x063h0203
Alberto Moreno Pérez|0q1v1m3k1o
Louis Saha|203i25041t1z1y
Hugo Sánchez|1k1i
Francisco Gento|1i3k
José María Callejón|06051i3k
Sardar Azmoun|290333
Jay-Jay Okocha|2e2u2g
Eric García|1j1u3k
Christian Abbiati|1k3h00020o09
Gabriel Heinze|3q1t2h2g1i032s
Leandro Trossard|1x3o2v
Manu Trigueros|1j1o
Thorgan Hazard|2y3o281w2o
Piotr Zieliński|0m01050c
Saúl Ñíguez|1k1w3a1m3k
Luis Muriel|07060j0a1m0c
João Neves|2q2g3m
Fermín López|1j3k
Joseph Yobo|202u2h
Giovanni Di Lorenzo|0m3h050s
Jan Koller|2y282j
Thomas Partey|1x1k1o
Kevin Kurányi|3j2a
Lars Bender|293j
Paolo Guerrero|2d273c3a
Robin Gosens|07063j012a
Roque Santa Cruz|271n1u
Marcel Schmelzer|283j
Nathan Aké|1w2u1u3n26
Joe Gomez|3l1v
Sofyan Amrabat|2n1n2z2u2p061t0f
Abou Diaby|1x3i2h
Steven Pienaar|2n28201y
Dwight Yorke|211t
K'akhaber K'aladze|320b02
Iván Zamorano|011i1m
Mirko Vučinić|000j03
Juninho Pernambucano|3r2i
Ramires|2q3r1w
Harry Kewell|2t231v
Nicolás Burdisso|3q370b010309
Wayne Bridge|1w253l1u22
Miloš Krasić|2u00
Michael Bradley|210g03
Shay Given|212w1u1z
Stipe Pletikosa|3p1p311y
Enzo Francescoli|0e2h38093s
Roberto Soldado|2u1i3k1y1l1o
Eren Derdiyok|36292t
Sylvain Wiltord|1x2m1p3i2i2h
Geoff Hurst|3l22
Mark Hughes|1j271w201t
Artur Boruc|2w06
Emerson Ferreira da Rosa|293r00021i0339
Zvonimir Boban|0k3p3402
Goran Pandev|1f2t0b0104050d14
Diogo Dalot|1t022r3m
Noussair Mazraoui|2n1t
Luis Suárez|1j1p010a3k
Alphonse Areola|3i252g1i1o22
Nihat Kahveci|2v1r1o
Eberechi Eze|1x3l
Christian Karembeu|3i301i0a
Roberto Donadoni|073h02
Vincenzo Montella|0m250b3h030a
Robert Prosinečki|1j3p341i1m35
Silvio Piola|3h000409
Simone Inzaghi|073h040u0a
Sandro Mazzola|013h
Vavá|1k3r
Leônidas|3r3a3b
Antonio Candreva|0z013h0004120d0y0a190c
Ante Rebić|2v3p2e060j2f020f
Julian Brandt|2n29283j
Luizão|3r3c1p3a3b39
Diego Lugano|2u2g3b3s
Emilio Butragueño|1i3k
Marcos Alonso Mendoza|1j1w061i3k
Edmundo|3r3c063a0539
Andrea Belotti|2q0e0q063h160h0309
André Gomes|1j2q202k3m1l
Pedro Troglio|3q1804380f
Alex Sandro|3r3a002r39
Richard Witschge|2n1j2m3n
Joël Matip|1v2a
Thomas Hitzlsperger|2127203j04222c
Karim Adeyemi|1j283j
Jérémy Doku|2y3o1u
Leonardo Spinazzola|070m3h00050r03110v
Charles De Ketelaere|073o2z02
Joško Gvardiol|3p342f1u
Niko Kranjčar|3p32342x1y
Hugo Almeida|2v0z2r3m2b
Nico Paz|3q0q1i
Endrick Felipe Moreira de Sousa|3r2i1i
Diego Benaglio|2j2c
Wissam Ben Yedder|3i2j1m
Grzegorz Krychowiak|2m2g1m
Andreas Möller|282e3j002a
Mehmet Scholl|273j
Kevin Großkreutz|282t3j
Adama Traoré|211j1p253k22
Kelechi Iheanacho|241u
Sergej Milinković-Savić|3g04
Fabian Delph|21203l231u
Márcio Rafael Ferreira de Souza|273r3a0b303b2a
Craig Bellamy|2w1v1u1z22
Raymond Domenech|2m3i2i2g
Jaroslav Plašil|2m0i2j
Kō Itakura|2n1u2a
Stewart Downing|213l1v22
Simone Pepe|0e0g3h000h130u030c
Álvaro Recoba|01093s0p
Vasilīs Torosidīs|083003
Cristian Chivu|2n0103
Valon Behrami|2d0l060b04050c0f2622
Morgan De Sanctis|2t3h002j0513031m0c
Scott Parker|1w253l1z1y22
Christopher Nkunku|1w3i2f022g
Denis Suárez|1x1j1u1m1o
Michael Krohn-Dehli|2n1p1m
Nahuel Molina|3q1k37030c
Francesco Toldo|06013h020f
Savo Milošević|210d1s
Mário Fernandes|3r33
Benjamin Mendy|3i1u2h2j
Cristian Romero|3q071k0b001y
Igor Tudor|3p0011
Esteban Granero|1i1r
Moise Kean|0q20063h002g0f
Gaetano Scirea|073h00
Lucas Paquetá|3r3a2i0222
Gaizka Mendieta|1j043k1l
Cláudio Taffarel|3r0m2t0d0t0s
Mauricio Isla|0e2u3a002h0c
Cesare Maldini|3h02091g
Andoni Iraola|1q3k
Juan Alberto Schiaffino|3h02033s
Sofiane Feghouli|2t1l22
Valerij Lobanovs'kyj|3231
Renato Augusto|293r3c3a
Nicolás Tagliafico|2n3q2i
Asmir Begović|1w202402
Bernd Schuster|1k1j293j1i
Marco Borriello|070e0m0b3h00020s030a1h1e1g22
Lassana Diarra|1x1w3i2h2g1i
Basile Boli|3i2h2j2x
Aritz Aduriz|1q3k1l
Gerónimo Rulli|2n3q1u2h1r1o
Sergiño Dest|2n1j022o
Bruno Guimarães|1x3r2i1z
Christian Benteke|213o1v
Mason Greenwood|2u3l1t2h
Randal Kolo Muani|2e3i002g1y
Aleix Vidal|1j1i1m3k
Xavi Simons|2f3n2g2o1y
Néstor Gorosito|3q38
Dušan Tadić|2n2u
David James|213l1v1u2622
Folarin Balogun|1x2j
Christoph Kramer|293j
Alejandro Balde|1j3k
Massimo Oddo|273h040j020o050f
Joselu|1p2e1z1i3k
Rogério Ceni|3r3b
Dejan Savićević|0235
Sebastian Kehl|283j
Miloš Degenek|3g35
José Luis Gayà|3k1l
Christoph Metzelder|283j1i2a
Clément Lenglet|211k1j2q3i1m1y
José Manuel Pinto|1j1n
Nikola Vlašić|3p200922
Naby Keïta|2f1v2b
Shaun Wright-Phillips|1w3l1u
Exequiel Palacios|3q2938
Nuno Gomes|2q063m
Roberto Di Matteo|1w3h04
Gabriel Milito|3q1j1s
Yossi Benayoun|2n1x1w1v22
Olof Mellberg|2100301o
Alexander Frei|3628
Gregory van der Wiel|2n0e2u3n2g
Simão Sabrosa|1k1j2q2v3m2s
Mathieu Flamini|1x3i2h02
Dominic Calvert-Lewin|203l23
Mateja Kežman|1k1w2u2g2o33
Nikola Žigić|351l
Theofanīs Gkekas|292e
Jon Dahl Tomasson|2p021z1o
Nicolas Pépé|1x2k2l1o
Jaap Stam|2n041t023n2o
Tiago Mendes|1k2q1w002i3m
Phil Neville|203l1t
Giampaolo Pazzini|0706013h020a0f
Pauleta|2m1p2g3m
Brian Laudrup|2n271w06022x
Vladimir Stojković|2s35
Andoni Zubizarreta|1q1j1r3k1l
Darron Gibson|201t
Jimmy Floyd Hasselbaink|1k1w233n
Eduardo Vargas|20051l
Simone Perrotta|0k0g3h000s03
Marco Amelia|1w0b3h0j12020h0d0r030v
Lucas Leiva|3r041v
Karel Poborský|2q041t
Mark Viduka|2w34231z
Florian Thauvin|3i2k2h1z0c
Edmílson|1j3r2i1s3b1o
Ariel Ortega|3q2u0d380a1l
Tim Krul|2n1z3n
Oleg Salenko|322x1l33
Eduardo dos Reis Carvalho|2q1w340b3m
Lorik Cana|2t042h2g
Enzo Maresca|080600300h0u0a1m0f
Marcus Berg|2d2o
Mamadou Sakho|3i1v2g
Abedi Pelé|2k2i2h09
Luis de la Fuente|1q1m
Dudu Cearense|3r30
Marc Guéhi|1w3l1u
Fernando Morientes|1v2h2j1i1s3k1l
Rafael Alcántara|1j3r012g1r
Cédric Soares|1x25013m3b2s
Djalminha|3r1p3a
Marcel Sabitzer|27282f1t
Edílson|2q3r3c3a
Moussa Dembélé|3o251y
Antony|2n1n3r1t3b
Benjamin Šeško|2f1t
Martín Zubimendi|1x1r3k
Giampiero Boniperti|3h00
Carlos Bacca|2z021m1o
Sébastien Haller|2n282e22
Malo Gusto|1w3i2i
Valdo Filho|2q3r2g39
Ángel Correa|3q1k38
Stefan Kießling|293j
Loïc Rémy|1w3i2k2i2h1z2l
Tomislav Marić|3p2c
Tomislav Erceg|1f3p0r
Paulo Silas|3r0z0a3b2s
Hasan Salihamidžić|2d27002c
Andreas Köpke|2e3j2h
Ron-Robert Zieler|3j241t
Roy Makaay|271p2p3n
Ivan Klasnić|3p2b
Marko Pjaca|2y3p340m060b002a09
Dominik Livaković|1j3p342u
Hirving Lozano|3d052o
Sidney Govou|3i2i
Sergio Canales|1n1i1r3k1l
Marek Jankulovski|02050c
Matthew Upson|1x3l2422
Matt Busby|1v1u
Giovani Lo Celso|3q1n2g1y1o
Gilmar Rinaldi|3r3a013b
Antônio Carlos Zago|2v3r3c033b39
Marko Pantelić|2n302g35
Alex Rodrigo Dias da Costa|3r1w022g2o39
Míchel Salgado|1i3k
Juan Fernando Quintero|132r38
Cesare Prandelli|070x00
Kim Källström|1x2i
Maximiliano Pereira|2q2r3s
Aiden McGeady|2w20
Martin Braithwaite|1j2m
Suso|0b1v021m
Carlos Soler|2g1r1l22
Santiago Cañizares|1i3k1l
Mattéo Guendouzi|1x2u3i042h
Émerson Leão|3r3c
Jevhen Konopljanka|2a311m
Joaquín|1n063k1l
Alf Ramsey|3l1y
Vítor Baía|1j2r3m
Demba Ba|2v1w1z22
Federico Balzaretti|063h000h031109
Kwadwo Asamoah|0e0100090c
Paul Ince|3l011v1t22
Claudio Gentile|063h000u
Juraj Kucka|0b020d26
João Miranda|1k3r013b
Diego López Rodríguez|021i1m3k1o
Carles Rexach|1j3k
Rúben Amorim|2q3m
Thiago Neves|3g2d3r3a
Rodrigo Moreno Machado|2q3a231i3k1l
Marcelinho Carioca|3f3r3c3a391l
Simone Zaza|18073h000a0n091l22
Willy Sagnol|273i2j
Wilfredo Caballero|3q371w1u
Manuel Agudo Durán|1j2q1u1m3k
Jurij Nykyforov|322o
Fábio Simplício|3r0h0d033b
Mychajlo Mudryk|1w311y
Gonçalo Ramos|2q022g3m
Márcio Passos de Albuquerque|3c3a3b
Dmitrij Radčenko|1p33
José Altafini|3r3h000205
Djibril Sidibé|203i2k2j
João Mário|2q2v013m2s22
Nathaniel Clyne|3l1v
Amad Diallo|071t2x
Chris Wood|23241z
Yussuf Poulsen|2d2f
Alessio Romagnoli|3h0402030a
Adriano Correia|1j2v3r1m
Tim Wiese|3j2b
Moacir Rodrigues dos Santos|1k3r3c3a1m
Pierre-Emile Højbjerg|272h2a1y
Warren Zaïre-Emery|3i2g
Alejandro Garnacho|3q211w1t
Asier Illarramendi|1i1r3k
Davy Klaassen|2n20013n2b
Sebastián Abreu|1p1r383s
Morgan Schneiderlin|203i1t2l
Adnan Januzaj|3o281t1r1m
Oliver Neuville|293j
Thomas Häßler|283j0003
Yōsuke Ideguchi|2w23
Remo Freuler|070830
Malcom Filipe Silva de Oliveira|3g1j2m3r3c33
Mehdi Taremi|01302r
Magrão|3r3c
Sébastien Squillaci|1x3i2i2j1m
Daniel Parejo|1i1l1o
John Carew|212v2i031l22
Juan Bernat|272q2g3k1l1o
Marcos Senna|3c3k1o
Gary Speed|20231z
Kalvin Phillips|3l231u22
Andreas Isaksson|001u2o
Juan Silveira dos Santos|293r3a03
Christian Poulsen|2n001v2a1m
Kasper Dolberg|2n2y2l1m
Fabricio Coloccini|3q1k371p021z1o
Walter Gargano|01050d3s
Johan Djourou|2d1x1h
Alberto Acosta|3q372s
Luisão|2q3r
José Bosingwa|1w2r3m
Ludovic Giuly|1j3i2i2j2g03
Darren Bent|21253l1y
Fábio Pereira da Silva|3r1t
Benni McCarthy|2n2r22
Taye Taiwo|322h02
Stephen Appiah|080l0z2u000d0c
Sebastian Giovinco|3g0m3h000d0a
Stefan Savić|1k061u
Nikica Jelavić|3p202x22
Bogdan Lobonț|2n0603
Fábio Santos Romeu|3r3c2j3b39
Juliano Belletti|1j3r1w3b1o
Miguel Veloso|320b103m2s0f
Donyell Malen|21283n2o03
Blerim Džemaili|082t0b050d09
Gabriel Magalhães|1x3r342k
Mbaye Niang|2m0m0b020a0926
Christian Stuani|0s3s
Gylmar dos Santos Neves|3r3c39
Youssef En-Nesyri|2u1m
Ismaïla Sarr|2h26
Duncan Edwards|3l1t
Aaron Ramsdale|1x3l1z
Paulino Alcántara|1j3k
Omar Marmoush|2e1u1y2c
Ricardo Lucas|3r3b39
Robin Le Normand|1k1r3k
Vincent Candela|183i1d03110c
Mario Yepes|070g022g38
Fernando Redondo|3q021i
Valerij Karpin|1r1l
Aldair|2q3r3a0b03
Marcelo Salas|000438
Serhij Rebrov|322u311y22
Márcio Amoroso|283r3c3a020d3b0c
Kevin Mirallas|3o20062k30
Teófilo Cubillas|362r
Sebastián Coates|1v2s3s
Enzo Bearzot|0i013h09
Jack Charlton|3l23
Beto|2r3m1m2s
Ian Wright|1x2w3l22
Marco Tardelli|0q013h0010
Cristian Rodríguez|1k2q2g0d2r3s
Timothy Weah|2w002k2h2g
Mohamed Elneny|1x362v
Antonio Rukavina|281o
Alessandro Altobelli|0l013h00
Domenico Berardi|3h000n
Gerard Deulofeu|1j200y1m3k
Lassad Nouioui|2w1p
Salem Al-Dawsari|3g1o
Milan Badelj|2d3p34060b04
Günter Netzer|3j1i
Stefan Effenberg|27063j2c
Jay Bothroyd|1x3l0r
Vlada Avramov|18070e0613091e0v
Baltazar Maria de Morais Júnior|1k3r3a2r
Washington Stecanela Cerqueira|3r2u3b
Uwe Rahn|2e3j
Jesé Rodríguez|1n2g1i0a2s
Wim Jansen|2n2p3n
Hugo Campagnaro|3q0105130u0a
Sigfried Held|283j
Tinga|283r2s
Toninho Cerezo|3r030a3b
Gerard Moreno|3k1o
Michael Richard Dawson|3l1y
Antonio Cabrini|07080x3h00
Wilfried Zaha|2t3l2i1t
Fábio Júnior|3r3c03
Lorenzo Staelens|2y3o2z
Milan Škriniar|2u012g0a
Erik Durm|282e3j
Birkir Bjarnason|21360l130a
Enzo Pérez|3q2q381l
Fred|3r2u1t31
Carlos Mozer|2q3r3a2h
Ronaldão|3r3a3b39
Francisco Conceição|2n002r3m
Gerald Asamoah|3j2a
Piero Hincapié|1x29
Mariano Díaz Mejía|2i1i1m
Nicolas Jackson|21271w1o
Joan Garcia|1j3k
Aleksej Mirančuk|0709
Joris Mathijsen|2d2p3n
Yan Diomande|2f1i
Hans Gillhaus|3n2o
John van Loen|2n2y2p3n
Mathew Ryan|1x2z1r031l
Hans-Jörg Butt|2d29272q3j
Nick Pope|3l1z
Ricardo Costa|2k2r3m1l2c
Zvjezdan Misimović|272t2c
William Troost-Ekong|0y1y0c26
Munir El Haddadi|1j1m3k1l
Sven Bender|29283j
Stilijan Petrov|212w
Mikaël Silvestre|1x3i011t2b
Ante Budimir|3p1c0a
João Paulo|0k3r3c
João Carlos|3r3c
Ricardo Alexandre dos Santos|3r3c
Paulo Jamelli|3r3c1s3b39
Alexandre Lopes|3r3c
Donizete Oliveira|3r3b
Edu Manga|3r3c
Emmanuel Eboué|1x2t
Damien Duff|1w251z
Eric Bailly|2v1t2h1o
Emanuele Giaccherini|080z0g3h0005
Iñaki Williams|1q3k
Oséas|3r39
Pavel Pogrebnjak|2533
Kieran Tierney|1x2w1r
Antonio Puerta|1m3k
André-Frank Zambo Anguissa|252h051o
Graziano Pellè|0i0z1c2p3h0j0d0a
Álvaro Pereira|012r3b3s
Hayden Foxe|2n2322
Filip Kostić|2d2e2u002o
Frank Lebœuf|1w3i2h
Oriol Romeu|1j1w1l
Silvestre Varela|0d2r3m2s
Alessandro Bastoni|07013h0d
Merih Demiral|07000n2s
Walter Zenga|013h0w0y0a
William Carvalho|1n3m2s
Pedro Neto|1w043m
Jefferson Farfán|2o2a
Ognjen Vukojević|3p3234
Ricardo Zamora|1j2l1i3k
Jimmy Greaves|281w3l021y22
Angelo Ogbonna|1c3h00092622
Jack Butland|3l231t2x
Marc Albrighton|2124
John Charles|002303
Cristián Zapata|0b020c1o
Raúl García Escudero|1q1k3k
Pavel Horváth|2t2s
Piermario Morosini|180708120w0s0c0v
Sérgio Conceição|01040d2r3m
Héctor Moreno|2o1r03
Federico Fazio|3q030y1m1y
Mehmet Topal|2v2u2t1l
Joel Campbell|1x1n15302s1o
Thomas Heaton|213l1t
Péter Gulácsi|2f1v1o
Leopoldo Luque|3q3839
Cenk Tosun|2v2e202u
Adílson Batista|3r3c
Aleksandr Kokorin|0633
Callum Hudson-Odoi|291w3l
Marouane tobbosi|1x2m22
Pedro Porro|1j1u3k2s1y
Steven N'Zonzi|3i2t031m
Humberlito Borges|3r3b39
Antonio Adán|1k1n0e1i2s
Edu Marangon|3r3a2r3909
Rade Bogdanović|1k2b
Andrej Panavić|2d34
Franco Armani|3q38
Jurriën Timber|2n1x3n
Emerson Palmieri|1w3h2i2h0h033922
Hennie Meijer|2n3n
Mohammed Kudus|2n1y22
Nico Schlotterbeck|283j
Rasmus Højlund|071t05
Waldemar Aurelio de Oliveira Filho|273r3a39
Ned Zelić|282e
Tin Jedvaj|293p3403
Michael Keane|203l241t
Christian Atsu|1w201z2r
Bodo Illgner|3j1i
Alejandro Grimaldo|1k292q3k
Pieter Huistra|3n2x
Álex Baena|1k3k1o
Ismael Saibari|272o
Riccardo Calafiori|1x36080b3h03
Francisco Varallo|3q37
John Charles Barnes|3l1v1z26
Iñigo Martínez|3f1q1j1r3k
Dean Huijsen|001i033k
Diego Ribas da Cunha|1k3r2u3a002r392b2c
Hans Gamper|1j36
Goran Jurić|3p3435
Kolbeinn Sigþórsson|2n2t
Gabriel Agbonlahor|213l26
Giorgian De Arrascaeta|3a3s
Ayoze Pérez|1n241z3k1o
Harald Schumacher|27282u3j2a
Klaus Augenthaler|273j
Jean-Marie Pfaff|273o
Danijel Pranjić|273p342s
Alex Telles|3f3r2t011t2r1m
Cristian Zaccardo|083h020h0d140v2c
Nelson Haedo Valdez|282e301l2b
Simon Rolfes|293j2b
Jan Bednarek|212r
Gonçalo Guedes|2q2g3m1r1l1o
Jesús Vallejo|2e1i1s
Joubert Araújo Martins|3r3a053b
Edvaldo Oliveira Chaves|3r3b39
Márcio Miranda Freitas Rocha da Silva|3r3c
Nelsinho|3r3c3a3b
Ramon Menezes|293r
Hwang Hee-chan|2d2f2a
Anthony Réveillère|3i2i051l
Eljero Elia|2n2d2p003n2b
Felipe Melo|3r063a2t0100
Robbie Fowler|3l231v1u
Elano|3r3a2t1u3931
Matías Vecino|0e0m0601043s
Robert da Silva Almeida|3r3c39
Alessandro Cambalhota|3r3c2r39
Marques Batista de Abreu|3r3c3a3b
Martin Petrov|1k1u2c
Maxwell Scherrer Cabelino Andrade|2n1j3r0m012g
Petr Jiráček|2d2c
Michel Vorm|3n1y
Joleon Lescott|21203l1u
Alessandro Diamanti|07080l0m063h120h0r2622
Albert Riera|2m2t1v1u303k0c26
Víctor Ibarbo|0e0326
Antonio Nocerino|1a1b1c0b3h001d020h0d0u0922
Alex Meret|3h051h0c
Tranquillo Barnetta|292e2a
Christian Corrêa Dionísio|2m3r3c2t2g3b
Emre Mor|282u2t30
Giuseppe Rossi|060b3h1t1z0d1h1o
Predrag Mijatović|061i1l
Brad Friedel|212t1v1z1y
Lucho González|3q2h2r38
Fabio Borini|1w3h1v020d030a0f
Tammy Abraham|212v1w3l0203
Fikayo Tomori|1w3l02
Martín Montoya|1j1n011l
Emir Spahić|2d291m
Elif Elmas|072u2f0509
Gonzalo Montiel|3q381m
Boudewijn Zenden|1j1w1v2h3n2o
Ronald de Boer|2n1j3n2x
Ezri Konsa|1x213l
Robert Kovač|2927283p3400
Fernando Picún|2p3s
Éder|2k3m
Dean Henderson|3l1t
Edson Álvarez|2n2u22
Angelo Peruzzi|013h0004030f
Ryan Bertrand|211w3l24
Kevin Strootman|0e0b2h3n2o03
Jean Tigana|2m3i2i2h
Bryan Robson|3l1t
Weston McKennie|00232a
László Kubala|3g1j3k
Vágner Love|2v3r3c3a2j
Francisco Javier García|2q1n1u1i3k33
José Antonio Camacho|1i3k
Lasse Schøne|2n0b
Luis Monti|3q373h00
Gianluca Pagliuca|1808013h0a
Abel Hernández|0h3s
Fredy Guarín|37012r
Ki Sung-yueng|2w1z
Adem Ljajić|2v06010309
Admir Mehmedi|29322c
Younès Belhanda|322t2l2a
Steven Davis|21252x
Gabriel Fernández Arenas|1k1s
Teemu Pukki|2w2a1m
Željko Petrović|342o1m
Teun Koopmeiners|07003n
Bryan Cristante|072q020h1303
Nicolás González|3q1k0600
Jürgen Grabowski|2e3j
Paolo Di Canio|2w000402051922
Alejandro Sabella|3q2338
Conor Gallagher|1k1w3l1y
Juan Jesus|3r0105030p
Frank Ordenewitz|2d3j2b
Francisco Ernandi Lima da Silva|3r3c1z
Martin Dúbravka|1t1z1y
Ramón Medina Bello|3q38
Pedro Rocha|3b2s3s
James McCarthy|2w20
Isaac Cuenca|2n1j1p
Míchel|1i3k
Eliaquim Mangala|203i1u2r1l
Mladen Mladenović|3p34
Igor Cvitanović|3p341r
Sven Ulreich|2d27
Sebastian Rudy|273j2a
Morgan Rogers|211w3l1u
Martin Harnik|2d2b
Antonio de la Cruz|1j3k
Michael Rummenigge|27283j
Jeremie Frimpong|292w1v3n
Giacomo Bonaventura|07063h020w
Luiz Adriano|3r0231
Tim Borowski|273j2b
Danilo Pereira|2g0d2r3m
Georges Mikautadze|2n2i1o
Federico Marchetti|0e1c0b3h0414091e
Mattia Perin|0b3h000w0h13
Leroy Fer|2p3n
Thomas Delaney|2y281m2b
Alejandro Gómez|070i0o0w1m
Elliot Anderson|3l1u1z
Bafétimbi Gomis|3g3i2t2i2h
Hakan Yakın|362t2g
Antônio Benedito da Silva|3r3a
Islam Slimani|2y2u242i2j1z2s
Bernard Duarte|3r2031
Gabriel Mercado|3q381m
Alen Halilović|2d1j3p3402
Piotr Trochowski|2d273j1m
Robert Huth|1w3j24
René Adler|2d293j
Keita Baldé|0e01042j0o0a
Tiémoué Bakayoko|1w3i022j05
Clemens Fritz|293j2b
Cristian Pavón|3q373d
Silvio Spann|340r
Marcos Acuña|3q371m2s
James Maddison|3l241y
Timothy Castagne|073o2524
Ruben Loftus-Cheek|1w253l02
Borja Iglesias|291n1s3k1l1o
Evair|073r3b
Alexander Manninger|1x080l06001v11090c
Bruno Martins Indi|2p3n2r
Geremi|1w1z1i
Didier Zokora|1m1y
Ledley King|3l1y
Carlos Alberto Dias|3r3a
Euller|3r3b
Júlio Baptista|1x3r1i033b1m
Lorenzo Pellegrini|3h030n
Robert Andrich|293j
Federico Dimarco|180m013h0d0f
Paul Robinson|3l231y
Carlos Salcido|252o
Alan Smith|3l231t1z
Micah Richards|21063l1u
Edson Braafheid|272w043n
Christian Maggio|1b063h0j050a1e0v
Óscar Cardozo|2q30
Ron Vlaar|212p3n
Matteo Pessina|0i3h0j020o14
Dennis Rommedahl|2n302o
Federico Macheda|1t0a
Park Chu-young|1x2j26
Andrij Voronin|291v
Almir de Souza Fraga|3r3b39
Krzysztof Piątek|060b020y
Tomáš Ujfaluši|2d1k062t
Daniele Bonera|0l3h020d1o
Hans Vanaken|3o2z
Gilberto Ribeiro Gonçalves|3r3c3a
Argel Fucks|2q3r2r39
Steve Finnan|251v
Richard Dunne|21201u
Zé Sérgio|3r3b39
José Enrique|1v1z1s1l1o
Euzebiusz Smolarek|282p
Bruno Cortês|2q3r3b
Diogo Costa|2r3m
Jarrod Bowen|3l22
Martin Kelly|3l1v
José Fonte|2q2k3m22
Kyōgo Furuhashi|2w3d
Gérson|3r3a3b
Kim Min-jae|272u05
Nayef Aguerd|2h1r22
Steve McManaman|3l1v1u1i
Maniche|1k2q1w012r3m2s
Jordi Cruijff|2n1j1t3n
Gaël Kakuta|1w1p25041m
Juan Foyth|3q1y1o
David Albelda|3k1l1o
Martin O'Neill|251u
Scott Carson|213l231v1u
Michal Kadlec|292u
Nicolas N'Koulou|2i2h2j0926
Pat Jennings|1x201y26
Alain Giresse|2m3i2h
Luigi Di Biagio|180l17013h040o03
Jérémy Mathieu|1j3i2s1l
Abdul Rahman Baba|1w2a
Héctor Scarone|1j010h3s
Kōstas Mītroglou|2q252t2h302o
Dedryck Boyata|3o2z2w1u
Jackson Martínez|1k2r
Ray Clemence|3l1v1y
Bruno Soriano Llido|3k1o
Zito|3r39
Jonathan de Guzmán|0g2e2p053n1o
Albin Ekdal|2d080e000a1114
Sandro Tonali|0l3h021z1y
Ricardo Pereira|1n243m2s
Jorginho Putinatti|3r3c39
Elivélton|3r3c3b
Josip Iličič|07060h
Rickie Lambert|3l1v
Yukinari Sugawara|0e2b
Aaron Wan-Bissaka|211t22
Elseid Hysaj|0m0405
Zé Roberto|2d29273r3a1i39
Harvey Elliott|21251v1l
Mirko Hrgović|342c
Roniéliton Pereira Santos|3g3r3a3b39
Robert Sánchez|1w0q3k
Jonathan David|1k002k
Juan Musso|3q071k0c
Dejan Kulusevski|07000d1y
Sebastian Rode|27282e
Mikhail Q'avelashvili|361u
França|293r3b
José Oscar Bernardi|3r3b
Gérald Passi|3i2j
Axel Rodrigues de Arruda|3r3b391m
Marco Parolo|0z0q3h040d0f
Senne Lammens|3o2z1t
Giorgi Mamardashvili|1v1l
El Hadji Diouf|231v2x
Hugo Ekitike|2e3i1v2g
Carlos Alberto Sánchez Moreno|21062622
Nico O'Reilly|3l1u
Heiko Westermann|2n2d1n3j2a
Mark Bowen|1y22
Joël Veltman|2n3n22
Kevin Volland|293j2j
Diego Llorente|1n231i1r033k
Mario Lemina|252t002h2l
Dennis Aogo|2d3j2a
Christian Ziege|273j1v021y
Bruno Petković|080i3p340t0f
José Holebas|300326
Lee Kang-in|1k2g1l
Zdeněk Grygera|2n2500
Christophe Dugarry|1j2m3i2h02
Rúben Neves|2r3m
Heurelho Gomes|3r2o1y26
Dominic Solanke|1w3l1v1y
Nádson|3r3c
Miklós Fehér|2q2r
Harry Winks|0e3l240a1y
Ola Aina|1w09
Sérgio Manoel|3r39
Artem Dovbyk|0803
Denílson Pereira Neves|1x3b
André Ooijer|2n3n2o
Domenico Criscito|0b013h000t0a33
Martín Palermo|3q1n371o
David Suazo|2q0e0i0b01
Frédéric Kanouté|2i1m1y22
Andrés Palop|291m3k1l1o
Jean Makoun|212k2i30
Juan Pablo Sorín|2d3q1j00042g381o
Marc-Vivien Foé|2i1u22
Héctor Herrera|1k2r
Quique Setién|1k3k
Dario Šimić|3p3401022j
Santiago Arias|1k292o2s
Francisco Trincão|1j3m2s
Jeison Murillo|010c
Ádám Szalai|1i2a
Sergio Reguilón|1k373e1t1i1m3k1y
Raimundo Orsi|3q373a3h00
Adrien Silva|242j3m0a2s
Gonzalo Castro|29283j
Douglas Luiz|213r001u
David Neres|2n2q3r053b31
Urby Emanuelson|2n0725023n030f
Luis Javier García Sanz|1k1j1v3k
Nicky Butt|3l1t1z
Manuel Fernandes|2q2v203m1l
Gökhan Inler|2v24050c
Theodoros Zagorakis|0824
Javier Clemente|1q1n
Marat Izmajlov|2r2s
Cheik Tioté|2y1z
Rob Rensenbrink|2y2z3n
Denis Irwin|231t
Sebastian Prödl|0c262b
Celestine Babayaro|2y1w3d1z
Iker Muniain|1q3k
Júnior|3a1309
Denílson de Oliveira|3f1n2m3r3a3b
Achille Emana|3g1n
Sylvinho|1x1j3r3c1u
Dino Baggio|1f013h00040d091g
Marc Wilmots|3o2m2a
Oscar Ruggeri|1f3q371i38
Fraser Forster|2w3l1z1y
Franco Causio|013h000j0h0s1g0c
Christian Fuchs|242a
Markel Susaeta|1q3k
Ciaran Clark|211z
Marc Janko|362r
Gianpiero Combi|3h00
Alessandro Matri|0l0e060b3h0004020n
Teófilo Gutiérrez|382s
Pablo Armero|3a02050c22
John Guidetti|2w2p1u
Nuno Espírito Santo|1p2r
Steve Perryman|3l1y
Quini|1j3k
Tijjani Reijnders|1u023n
Pau Torres|213k1o
Alessio Cerci|071k0l060b3h0210030y090f
Costel Pantilimon|1p1u26
Hans-Georg Schwarzenbeck|273j
Mario Gavranović|342a
Alexis Saelemaekers|2y3o080203
Dan Burn|253l1z
Pascal Groß|283j
Cristian Tello|1j1n062r3k
Cheikhou Kouyaté|2y22
Altay Bayındır|2u1t
Marko Livaja|070z0m01
Serge Aurier|2t2g1y1o
Giovanni Simeone|0e060b0538090f
Aleksandar Dragović|3629322435
Marcos Paulo Alves|3r2s0c
Joshua Zirkzee|2y27081t3n0d
Mahmoud Hassan|2y21
Diego Laxalt|082w0m0b0102093s
Kiko Casilla|231i3k
Osmar Donizete Cândido|2q3r3c
Gustavo Zapata|3q38
Claudio Biaggio|3q2m
Ørjan Nyland|212f1m
Felipe Anderson|3r042r3922
Roberto Pereyra|3q0100380c26
Yéremi Pino|3k1o
André Carrillo|3g2q3c2s26
Giuliano Simeone|3q1k1s
Álvaro Fernández|2q1w1p1t1i
Guillermo Varela|1t1i3s
Ubaldo Fillol|3q1k3a38
Anthony Lopes|2i3m
Gabriel Barbosa|2q3r3a0139
Tita|293r3a13
Kevin Nolan|1z22
Dietmar Hamann|273j1v1u1z
Daniele Rugani|2n0e0m0600
David Odonkor|1n283j
Tyrone Mings|213l
Éder|0l0z0m15013h0a3b
Vlad Chiricheș|0x050n1y
Francis Coquelin|1x1l1o
Bernardo Fernandes da Silva|273r3c3b39
Émerson Carvalho da Silva|3r3b
Duje Ćaleta-Car|3p2i2h1r0n
Daryl Janmaat|2p1z3n26
Alou Diarra|272m3i2i1v2h2x22
Konrad Laimer|272f
Donny van de Beek|2n2e201t3n
Onyinye Ndidi|2v24
Mohamed Sissoko|06001v2g1i1l
Vladimír Weiss|1u30132x
Gelson Fernandes|0g2e241u2s0c
Thilo Kehrer|2n3j2j2g2a22
John Paintsil|252422
Fábio Aurélio|1v3b1l
Benjamin Henrichs|293j2f2j
Carles Aleñá|1j1n
Kōstas Tsimikas|1v3003
Hilderaldo Bellini|3r3b
Joakim Mæhle|072c
Vito Mannone|1x2k2j
Moussa Wagué|1j2l
Aziz Behich|3f2o
James Alan Ball|1x203l
Hugo Viana|1z3m2s1l
Graeme Souness|1v2x0a1y
Glenn Hoddle|1w3l2j1y
Giourkas Seitaridis|1k2r
Rubén Baraja|1k3k1l
Nicolás Lodeiro|2n373c3s
Daniel Wass|1k2q1l
Vladimír Šmicer|2m1v
Jonjo Shelvey|3l1v1z
Sergio Goycochea|3q38
Tom Starke|2d2927
Angelo Schiavio|083h
Papa Bouba Diop|2522
Stéphane M'Bia|2h1m
Raí|3r2g3b
José Ernesto Sosa|3q1k272v2u0205
Telmo Zarraonaindía|1q3k
Mikel San José|1q1v3k
Jan Ceulemans|3o2z
Kévin Gameiro|1k3i2g1m1l
Gordon Schildenfeld|2v3p342e
Gianluca Pessotto|083h0002090f
Ricardo Álvarez|3q012r0a
Mariano Andújar|3q0i050h
Vieirinha|2r3m2c
Radomir Antić|2u1s
Faustino Asprilla|1z0d
Eduardo Salvio|3q1k2q37
Muhamed Bešić|2d20
Nordin Amrabat|3f2t2o26
Germán Pezzella|3q1n0638
Bas Dost|2z2e3n2s2c
Rafael Tolói|07033b
David Ginola|21203i1z2l2g1y
Youssoufa Moukoko|283j2l
Nicolas Lombaerts|3o33
Hans-Peter Briegel|3j0a0f
Amancio Amaro Varela|1p1i3k
Bernd Hölzenbein|2e3j
Diego Perotti|3q372u0b030y1m
Calum Chambers|1x21253l
Ricard Puig Martí|1j3d
Davide Zappacosta|071a1w0b3h0309
Antoni Ramallets|1j3k
Francesco Acerbi|0g0b013h04020s0n141g
Gábor Király|21292522
Duván Zapata|07050a090c
Jean-Clair Todibo|1j2q3i2l2a22
Youssouf Fofana|3i022j1m
Markus Babbel|2d273j1v
Curtis Jones|3l011v
João Pedro|3r1w26
Leandro Damião|1n3r3a39
Zion Suzuki|210d
Jordan Veretout|21063i2i2h03
Bertrand Traoré|2n211w2i1o
Cédric Bakambu|1n2t2h301o
Bart Verbruggen|2y3n
Mubarak Wakaso|2w1o
Gustavo Gómez|3702
Carlos Renato Frederico|3r3b
Lovre Kalinić|213p
Grégory Coupet|1k3i2i2g
Leander Dendoncker|2y213o05
Mickaël Landreau|3i2k2g
Manuel Lanzini|3q3822
Diego Contento|272m
Jens Nowotny|29343j
Julian Green|2d27
Nabil Bentaleb|2k1z2a1y
Julian Weigl|2q283j
Ivan Toney|3l1z
Roman Jaremčuk|2q2z322i301l
Jonathan dos Santos|1j3d1o
Layvin Kurzawa|3i252j2g
Gelson Martins|1k2j303m2s
Guido Rodríguez|3q1n381l22
Mahmoud Dahoud|282e3j
Aaron Mokoena|2n29
Andreas Pereira|3r3a25041t1l
Ainsley Maitland-Niles|1x203l2i03
Danny Drinkwater|211w3l241t26
João Pedro da Silva Pereira|2q3m2s1l
Cengiz Ünder|2v2u242h03
Lucas Ocampos|2n3q0b2h022j381m
Vicente Guaita|0d1l
Serhou Guirassy|282k
Nadiem Amiri|290b
Hwang In-beom|2p302r35
Jordy Clasie|2z2p3n
Tyler Adams|232f
Alexander Nübel|272v2j2a
Zlatko Zahovič|2q302r1l
Oguchi Onyewu|021z2s
Ismaël Bennacer|1x340m2h02
José Alberto Costa|2r3m
Davide Calabria|083h02
Nilmar|3r3c2i391o
Victor Obinna|0g0122
Milan Jovanović|2y1v31
Valter Birsa|0e0g0b0209
Antolín Alcaraz|2z2006
Tore André Flo|1w232x11
Ali Karimi|272a
Pervis Estupiñán|021o26
Gianluca Scamacca|18070x0b3h0n22
Axel Disasi|211w3i2j22
Vincenzo Scifo|2y3o2m012j09
Cicinho|3r1i033b1o
Josip Drmić|2d2934
Mathias Jørgensen|2y2u3d2o
Allan Marques Loureiro|3r20050c
Eduardo Antunes Coimbra|3r2u3a30
Ethan Ampadu|1w232f140p
Aliou Cissé|2k2g
Edivaldo|3r3b
Udo Lattek|1j292728
Jean-Alain Boumsong|3i002i1z2x
Manuel Ugarte|1t2g2s3s
Miroslav Stoch|1w2u
Matías Fernández|06022s1o
Rolando|2y012h052r3m
Wilfred Bouma|213n2o
Josip Šimunić|2d3p34
Carlos Gamarra|1k2q3c3a01
Claudio López|3q041l
Ulf Kirsten|293j
Cosmin Contra|1k02
Iván Helguera|1i033k1l
Willy van de Kerkhof|3n2o
Dmytro Čyhryns'kyj|1j31
Marcin Wasilewski|2y24
Rio Mavuba|2m3i2k1o
Luis Fernández|1n3i2g
Maxi López|1j0i0g1c02380a090c
Daniel Osvaldo|07370806013h000j2r03
Patrick van Aanholt|2t241z3n2o
Ciro Ferrara|3h0005
Gordon Strachan|231t
Adrián López Álvarez|1k1p2r3k1o
Juan Carlos Valerón|1k1p3k
Mustapha Hadji|211p2s
Johnny Rep|2n1n2p3n1l
Shota Arveladze|2n2x
Luciano Vietto|1k251m1o
Santiago Giménez|2p022r
Gabriel Paletta|07373h1v020o0d
Sam Johnstone|212w3l1t
Stefan Reuter|27283j00
Bruno Conti|0b3h03
Sejad Salihović|2d01
Pedro Petrone|063s
Roger Hunt|3l1v
Horst Hrubesch|2d283j
Trevoh Chalobah|1w3l
Luka Milivojević|2y3035
Chris Coleman|251u
Pietro Rava|3h00
Giancarlo Antognoni|063h
Bernard Lacombe|2m3i2i
Marko Dmitrović|1m35
Lutsharel Geertruida|2p2f3n2o
Juan Camilo Zúñiga|08051126
Stefan Kuntz|2v3j
Taribo West|0102
Ragnar Klavan|0e1v
Jack Cork|1w3l26
Rainer Bonhof|3j1l
Alfredo Foni|3h00040w0c
Zeki Çelik|002k03
Thomas Berthold|272e3j030f
Emile Smith Rowe|1x253l2f
Orkun Kökcü|2q2v2p
Thiago Almada|3q1k38
Jorge Solari|3q38
Mihailo Petrović|3435
Serdar Taşçı|273j
Amauri|0g0m063h001d050h0d0u09
Roberto Bettega|3h00
Michael Gregoritsch|2d2a
Matteo Politano|013h050r13030n
David Pizarro|06011u030c
Federico Fernández|3q051z
Cristian Ansaldi|3q1k270b010d0933
Rémy Cabella|3i2k2h1z30
Geoffrey Kondogbia|1k3i012h2j1m1l
Lukáš Hrádecký|292e2j
Stefano Pioli|06000w0d0f
Jonas Hofmann|29283j
Daniel da Silva|3r39
Odion Ighalo|3g0z1t0c26
Antonio Nusa|2z2f
Óscar Mingueza|1j3k
Nico González|1j1u1z2r1l
Anthony Elanga|1t1z
Silvan Widmer|360c
Laurent Ciman|3o2z
Fraizer Campbell|3l1t1y
Aleksandar Pavlović|273j
Gordon Milne|3l1v
Gabriel Paulista|1x1k2v3c1l1o
Michael Rensing|2927
Etrit Berisha|070m041h09
Bernd Schneider|292e3j
Karl-Heinz Riedle|28253j041v2b
Sebastian Boenisch|292a2b
Edinaldo Batista Libânio|3r3b2c
Lukas Klostermann|3j2f
Filip Bradarić|0e3p
Klaus Allofs|2m3j2h2b
Alessandro Schöpf|272a
Srečko Katanec|340a
Joaquín Correa|0100042h0a1m
Cédric Carrasso|2m3i2t2h
Danny Ward|241v
Ozan Tufan|2u26
Zizinho|3r3a3b
Angeliño|1p2t2f1u2o03
Issa Diop|2522
Quincy Promes|2n3n1m
Carlos Bocanegra|252x
Mahamadou Diarra|252i2j1i
Demy de Zeeuw|2n2y3n
Sōtīrīs Kyrgiakos|2e1v2x2c
Zoltán Czibor|1j3603
Armand Traoré|1x00
Jan Vennegoor of Hesselink|2w3n2o
Doniéber Alexander Marangon|3r3c1v0339
Miguel Layún|072r1m1o26
Stephen Warnock|213l231v
Johan Elmander|2p2t
Lucas Pérez Martínez|1x1p322o22
Ryan Sessegnon|251y
James Ward-Prowse|3l22
Salih Özcan|2v282c
Tom Huddlestone|3l1y
David Raum|3j2f
Marten de Roon|073n03
Royston Drenthe|202p3n1i
Jeffrén Suárez|1j2s
Aïssa Mandi|1n2k1o
Dominic Adiyiah|020s
Mladen Petrić|2d36283p2522
Daniel Miguel Alves Gomes|3m2s33
Aimé Jacquet|3i2i
Luís Miguel Brito Garcia Monteiro|2q3m1l
Freddy Adu|2q2j
Jermaine Pennant|1x231v1s26
Jack Rodwell|203l1u
Julio Cruz|3q082p010438
René van de Kerkhof|043n2o
Rene Krhin|0801
Aron Winter|2n01043n
Costinha|071k2j2r3m
Moussa Sow|2u2k
Diego Alves|3r3a1l
Charlie Adam|1v2x
Les Ferdinand|2v3l241z1y2622
Abel Aguilar|181p1s0c
Dixie Dean|203l
Paulo Jorge Gomes Bento|2q3m2s
Pierre van Hooijdonk|2q2w2u2p3n
Jardel|1f3r2t2r2s
Andrej Kančel'skis|3g3220061u1t2x31
Uli Stielike|3j1i
DaMarcus Beasley|3d1u2o2x
Sergio García de la Fuente|1j1n1s3k
Alen Bokšić|3p00042h
Gunnar Gren|060b02
Faryd Mondragón|2t1s
Trevor Francis|073l1u2x0a
Adrián San Miguel del Castillo|1n1v22
Aaron Cresswell|3l22
Reiss Nelson|1x2p25
Weverson Leandro Oliveira Moura|3r39
Iomar do Nascimento|3r060j1l
Valentino Mazzola|3h090p
Michu|053k
Gabriele Oriali|06013h
Francesco Graziani|063h03090c
Kurt Hamrin|060002050w
Mario Basler|273j2b
Olaf Thon|273j2a
Manfred Kaltz|2d2m3j
Piet Keizer|2n3n
Fulvio Collovati|0b013h02030c
Mário Rui|2q0m050d3m0314
Gleison Bremer|3r0009
Daniel Bertoni|3q06051m0c
Nicolae Stanciu|2y0b
Ashkan Dejagah|252c
Matija Nastasić|061u2a
Kōnstantinos Mavropanos|1x22
Ludwig Augustinsson|2y211m2b
Danny Ings|213l1v22
Tarcisio Burgnich|013h00050h0c
Martin Peters|3l1y22
Callum Wilson|3l1z22
Carlos Pachamé|3q37
Timo Hildebrand|2e3j2a2s1l
Andros Townsend|203l231z1y26
Sergio Rico|252g1m3k
Fredi Bobic|283j
Jakub Piotr Kiwior|1x2r14
Strahinja Pavlović|36022j
Juan Esnáider|3q1k002r1i1s38
Wesley Llorafana|1w24
Micky van de Ven|3n1y2c
Robin Olsen|210e2003
Adam Johnson|3l231u26
Andreas Cornelius|072m0d
Armando Broja|1w2025
Wlliam Pacho|2e2g
John Anthony Brooks|2q2c
Nick Woltemade|3j001z2b
Samuel Kuffour|2n27120309
Matheus Nunes|1u3m2s
Mike Hanke|3j2a2c
James Trafford|3l1u
Jarell Quansah|293l1v
Ethan Nwaneri|1x282h
Milos Kerkez|1v02
Steven Berghuis|2p3n26
Joel Pohjanpalo|2d290h0p
Ayyoub Bouaddi|2k1u
Diego Tristán|1n1p123k22
Víctor Muñoz|1v1i3k
Franco Mastantuono|3q061i38
Brett Holman|212p
Marco Di Vaio|0k080g0b3h00042j0d0y1l0f
Kyle Lafferty|0h2x0s
Thiago Cionek|1a160w0h0s1h
Rafa Silva|2q2v3m
Patrik Berger|21281v
James Michael Collins|2122
Roberto Gagliardini|070z01140v
Koen Casteels|3o2b2c
Vanja Milinković-Savić|181t051h09
Sandro Ramírez|1j201m1l
Thomas Strakosha|040y
Jason Denayer|3o2w2t2i1u
Borja Mayoral|1i032c
Çağlar Söyüncü|1k2u24
Roberto De Zerbi|1a0l0i0q17020o050w
José Basanta|3q06
Carlo Cudicini|1w0q3d04021y
Rigobert Song|2t1v0y22
Terence Kongolo|2p252j3n
Tomás Rincón|2d0b000a3909
Stijn Schaars|3n2o2s
Rubén de la Red|1i3k
Mark González|1n1v1r
Henrique Hilário|1w2r3m
Juan Gutiérrez Moreno|1k1n3k
Stefano Sensi|0z010o0a0n
Kevin Phillips|213l2426
Giuseppe Favalli|0x013h0402
Axel Tuanzebe|211t05
Steven Sidwell|1x211w25
Ömer Toprak|29282b
Lovro Majer|3p342c
Gianluca Mancini|07063h0r03
Nicolò Zaniolo|0601
Carl Jenkinson|1x3l22
Kieron Dyer|3l1z22
Ciprian Marica|2a31
Angelo Palombo|06013h0a
Armando Gonçalves Teixeira|2q3m
Daniel James|25231t
Jetro Willems|2e1z3n2o
Jonathan Woodgate|3l231z1i1y
Roberto Abbondanzieri|3q37
Vikash Dhorasoo|2m3i2i12022g
Sergio Gómez Martín|2y281u1r
Amine Gouiri|2i2h2l
Joseba Etxeberria|1q1r3k
Viktor Onopko|3231
Bernard Lama|3i2k2g22
Mauro Tassotti|3h0402
Lewis Holtby|2d253j2a1y
Paulo Sousa|2q2801000d3m2s
Mauricio Pellegrino|3q1j1v1l
Dražan Jerković|3p34
Ruud Krol|2n053n
Gheorghe Popescu|1j2t0j2o1y
Santiago Solari|3q1k011i38
Fernando Couto|1j040d2r3m
Roque Júnior|293r230211
Michel Preud'homme|3o2q
Andrea Ranocchia|0k0b013h0o0r0a
Glenn Whelan|211u
Bora Milutinović|2j2l
Darko Pančev|0135
Anton Polster|1m09
Robert Jarni|0k1n3p001i09
Mark Bresciano|0m040h0d
Traianos Dellas|0r03
Patrick Bamford|1w3l
Manuel Sanchís Hontiyuelo|1i3k
Włodzimierz Smolarek|2e2p
Emil Kostadinov|271p2u2r
Mauro Silva|3r1p
Nobby Stiles|3l1t
Pietro Vierchowod|0q063h00020r0u030a
Josip Pivarić|3p3234
Viv Anderson|1x3l1t
Miguel Muñoz|1i3k
Victor Ikpeba|1n282j
Gian Piero Gasperini|000h130t0y
Nicolás Gaitán|3q1k2q372k
Giovanni Ferrari|08013h00
George Cohen|253l
Clodoaldo|3r39
Giovane Élber|273r2i02
Atiba Hutchinson|2v2o
Gastón Ramírez|080o0a3s
Tyrell Malacia|2p1t
Christophe Jallet|3i2i2l2g
Mateo Retegui|07370b3h
Jeremain Lens|2v322u3n2o
Bouna Sarr|272h
Andy King|242x
Augusto Fernández|3q1k381l
Renan Lodi|3g1k3r2h
Helmut Haller|083j00
Brian Brobbey|2n2f3n
Róbert Mak|1u33
Giacomo Raspadori|050n
Isaac Kiese Thelin|2y292m
Kostas Manolas|0530030y
Pietro Anastasi|18013h00
Christian Cueva|3b39
Karim Bellarabi|293j
Felice Borel|3h000509
Conor Coady|203l241v
Neco Williams|251v
Iñaki Peña|1j2t
Mohamed Zidan|2d1j282b
Mauro Zárate|370601042622
Emmanuel Emenike|2u3022
Igor Thiago|3r2z
Benoît Costil|2m3i2k0y
Illja Zabarnyj|322g
Murat Yakın|362u
Maximilian Arnold|3j2c
Marc Casadó|1j1p3k
Ibrahim Mbaye|212g
Lucas Piazón|1w0g2e25
Milan Borjan|3738
Kenedy|1w3a1z26
Tomáš Vaclík|36301m
Moussa Dembélé|1k2w252i
Philipp Max|2e3j2o2a
Sebastian Deisler|273j
João Palhinha|272q253m2s1y
Miloš Veljković|351y2b
Marko Grujić|1v2r35
Mladen Krstajić|2a2b
Kevin Kampl|29282f
Steven Bergwijn|2n3n2o1y
Xaver Schlager|2f2c
Christian Kabasele|3o0c26
Michail Antonio|2622
Joelinton|3r1z
Leon Bailey|21293003
Yusuf Yazıcı|2k30
Marco Storari|1f0e06001d02050r030a
Harry Wilson|25231v
Marco Delvecchio|180l013h0d030c0p
Tahith Chong|2z1t2b
Luis Alberto Romero Alconchel|1j1p041v1m
Jacek Krzynówek|292c
Robin Koch|2e3j23
Leon Osman|203l
Tanguy Ndombele|3i2t2i052l1y
Filip Đuričić|2y1b2q0a0n
Michel Aebischer|0810
Brad Jones|3f2p1v
Tomáš Sivok|2v0c
Fabrizio Ravanelli|1a3h00042h0r0t
Przemysław Tytoń|2n1p2o
Clemente Rodríguez|3q373b
Diego Pérez|082j3s
Emmanuel Frimpong|1x25
Mart Poom|1x26
Lisandro López|3q2i2r
Jesper Grønkjær|2n1k1w
Jermaine Jenas|213l1z1y
Leo Skiri Østigård|0b05
Romano Schmid|152b
Dado Pršo|3p2j2x
Fernando Navarro|1j1p1m3k
Kléberson|2v3r3a1t
Sébastien Frey|063i0b010d0f
Albert Ferrer|1j1w3k
Vurnon Anita|2n231z3n
Răzvan Raț|3122
Bojan Jokić|0g1o
Marius Trésor|2m3i2h
Erwin Koeman|3n2o
Henrique Adriano Buss|1j293r3c05
Ronaldo Aparecido Rodrigues|3r2j2a0c2b2c
Sergio Batista|3q38
Terry Venables|1w3l1y
Miguel Ángel Nadal|1j3k
Serginho|3r3a023b
Rafik Halliche|2q25
Kaan Ayhan|2e2t0n2a
Giuseppe Signori|0817013h040u0a
Paolo Montero|07003s
Carlos Alonso González|1i3k
Chancel Mbemba|2y2k2h1z2r
Hans van Breukelen|3n2o
Oleksij Mychajlyčenko|322x0a
Michael Reiziger|2n1j023n2o
Cláudio Ibrahim Vaz Leal|3r0l3c3a0b2r
Mark Iuliano|083h001d0o0y0a
Siem de Jong|2n1z3n2o
Stuart Pearce|3l1u1z22
Boštjan Cesar|0z0g342h
Cha Bum-kun|292e
Carlos Carmona|070s
Duško Tošić|1n2v352b
Felipe Caicedo|360b01041u2s
Kennet Andersson|0k082u042k
Quique Sánchez Flores|1i1s3k1l
Pablo Dorado|383s
Manuel Amoros|3i2i2h2j
Vitalij Mykolenko|3220
Ramiro Funes Mori|3f3q20381o
Luís Carlos Novo Neto|2u3m112s33
Eddie Nketiah|1x3l23
Matt Doherty|1k1y
Emmanuel Amuneke|1j2s
Danny Blind|2n3n
Sunday Oliseh|2n28000t
Mauro Ramos|3r3b39
Enrico Albertosi|0e063h0214
Roberto Boninsegna|0e013h000f
Américo Gallego|3q38
Andreas Samaris|2q30
José Macia|3r39
Miguel Ángel Moyà|1k1r1l
Joel Robles|1k1n2023
Loïs Openda|3o2z002i2f
Zakaria Aboukhlal|2o09
Christian Träsch|3j2c
Jesús Manuel Corona|2r1m
Karl-Heinz Schnellinger|3j0203
Étienne Capoue|3i1y1o26
Ciprian Tătărușanu|062i02
Maxence Lacroix|1w3i2c
Marco van Ginkel|1w023n2o
José Sá|302r
Nemanja Gudelj|2n1m2s
Max Meyer|2u3j2a
Dani Vivian|1q3k
Odilon Kossounou|07292z
Tanguy Kouassi|272k2g1m
Rafael Moreno Aranzadi|1q3k
Eran Zahavi|2o0h
Maximilian Beier|283j
Radu Drăgușin|060b000y0a1y
Malick Thiaw|021z2a
Pierre Kalulu|0002
Gonçalo Inácio|3m2s
Liam Delap|1w1u
Carney Chukwuemeka|21281w
Levi Colwill|1w3l
Roméo Lavia|1w1u
Pape Matar Sarr|001y
Kristjan Asllani|0m01
Simon Adingra|2n2j
Luka Vušković|2d3p1y
Vitor Roque|1j1n3r
Karim El Ahmadi|212p
Zdravko Kuzmanović|3606010c
Ángelo Henríquez|341t1s
Abde Ezzalzouli|1j1n
Max Kruse|2u3j2b2c
Christophe Galtier|2k2h0o
Jimmy Durmaz|2t30
Youssouf Sabaly|1n2m2g
Allan Saint-Maximin|2u2j1z2l
Halil Altıntop|2e2a
David Jarolím|2d27
Stefano Sturaro|0i0b3h00162s0f
Koffi Ndri Romaric|1s1m
Aaron Hunt|2d3j2b2c
Jonathan Spector|1t22
Mislav Oršić|3414
Yvon Mvogo|2f2o
Andrej Lunëv|2933
Jorge Fucile|2r393s
Gianluca Gaudino|270g
Samu Castillejo|020n1l1o
Clément Grenier|3i2i03
Emiliano Buendía|2129
Jeffrey Bruma|2d1w2p243n2o
Željko Kalac|24020r
Abdou Diallo|282f2j2g
Seko Fofana|3f251u2r0c
Douglas Pereira dos Santos|1j2q2v3b
Mario Hermoso|1k291i033k
Álex Remiro|1q1r3k
Tosin Adarabioyo|1w251u1y
Liédson|3c3a2r3m2s
Ádám Nagy|081014
Dodi Lukebakio|2y3o2q26
Hugo Broos|2y3o2z
Arnaut Groeneveld|2z203n1y1l1o
Josip Brekalo|3p3406092c
Yves Bissouma|2n2k1y
Nemanja Radonjić|2q2h033509
Vicente Iborra|24301m
Ahmed Hegazy|060r
Erik Pieters|3n2o
Gaël Givet|3i2h2j
Cucho Hernández|1n26
Niclas Alexandersson|2022
Andrew Johnson|20253l
Ralf Fährmann|2e2a
Marco Friedl|272b
Krépin Diatta|2z2j26
Christian Wilhelmsson|3g2y1p3d03
Pablo Hernández Domínguez|233k1l
Borja Valero|06011i3k1o
Simone Barone|0e0g3h120w0h0d09
Óscar Ustari|3q373e
Aaron Hughes|21251z
Michel Bastos|3r2p2k2i033b2a
Ritchie De Laet|213o241t
Noa Lang|2n2z2t052o
Alan Hutton|212x1y
Fernando Meira|2q2t3m1s33
Martin Jol|273n
Tuncay Şanlı|2u2c
Hugo Guillamón|3k1l
Chris Eagles|1t26
Roger Guerreiro|3c3a
Sander Boschker|2n3n
Davide Santon|0z013h1z03
Vicente|3k1l
Cristiano Lucarelli|073h0j12050w0d0r31091l
Marek Čech|080q2r
Kyriakos Papadopoulos|2d292f302a
John Mensah|0g0x0b2i16
Valeri Božinov|06000j1u0d132s190f0v
Reto Ziegler|2d2u000a0n1y
Jan Kromkamp|1v3n2o1o
Kily González|3q37011s1l
Dan Gosling|201z26
Guillaume Hoarau|2m3i2g
Nuno Valente|202r3m2s
Curtis Davies|2124
Patrik Andersson|1j27
Sébastien Bassong|1z1y26
Jorge Campos|3d1i
Iván Campo|1i3k1l
Arie Haan|2n2y3n2o
Danko Lazović|292p2o33
Daniel Aranzubía|1q1k1p3k
Franky Van Der Elst|3o2z
Darko Kovačević|0004301r35
Antonio Barragán|1n1p1v1l
Alexandros Tziolis|2j112b
Marcus Allbäck|210k
Ganso|3r3b391m
Arouna Koné|202o1m
Martin Dahlin|2d03
Riechedly Bazoer|2n3n
John Aldridge|1v1r
Joel Obi|0g010d0s0y09
Jaroslav Rakyc'kyj|3133
Emiliano Insúa|3q1k372t3d1v2s
Peter Beardsley|20253l1v1u1t1z
Chris Waddle|3l2h1z1y
Sol Bamba|1k23242g0h1y
Timmy Simons|3o2z2o
Nereo Rocco|3h050w1g
Paul Van Himst|2y3o
Eric Gerets|3o022o
Giorgio Chinaglia|3h04
Arthur Friedenreich|3r3a3b39
Néstor Sensini|3q040d0c
Walter Mazzarri|0e0m0616130t
Ricardo Domingos Barbosa Pereira|242l2r3m
Alexander Büttner|2n2y1t
Chris Baird|2526
Hörður Magnússon|0z0014
Shaun Maloney|212w
Pierluigi Casiraghi|1w3h00040o
Agustín Orión|3q37
Yannick Bolasie|2y21202s
Joe Willock|1x1z
Sergej Barbarez|2d2928
Rabah Madjer|2r1l
Steven Defour|2y3o2r
Billy Gilmour|1w05
Miroslav Đukić|1p1l
René Houseman|3q38
Joshua King|202u1t26
Emlyn Hughes|3l1v
Stéphane Ruffier|3i2j
Nery Pumpido|3q1n38
Lorenzo Buffon|060b013h02
Leo Franco|3q1k2t1s
Luigi Allemandi|013h0004030p
Abel Xavier|0k2q202t3d1v2o3m03
Sandro Wagner|272b
Moussa Diaby|21291c3i2g
Juan Antonio Pizzi|1j2r383k1l1o
Christian Nørgaard|2d06
Ozan Kabak|2t1v2a
Mert Müldür|2u0n
Quinten Timber|2p2h3n
Djed Spence|0b3l01231y
Kamil Grabara|002c
Daniel Amartey|2v24
Benoît Badiashile|1w3i2j05
Davide Frattesi|180m013h040o0n
James Tarkowski|203l
Tajon Buchanan|2z011o
Victor Boniface|292b
Hansi Müller|0q3j01
Phil Bardsley|211t2x
Ian Maatsen|21281w
José Luis Brown|3q37
Facundo Pellistri|1t3s
Nabil Dirar|2z2u2j
Ruslan Malinovs'kyj|070b2h
Cássio Ramos|3r3c2o
Slaviša Jokanović|1w1p
Gareth McAuley|242x
Amadou Onana|2d213o202k
Chadi Riad|1j1n
Fábio Carvalho|252f1v
Douglas dos Santos Justino de Melo|2d3r0c33
Markus Rosenberg|2n2b
Antonio Sanabria|1n0x0b030n09
Iliman Ndiaye|201u2h
Mamadou Sarr|1w2i1r
Dan Petrescu|1w170b
Stephen Ireland|211u1z
Maghnes Akliouche|3i2j2g
Rico Lewis|3l1u
Marc Guiu|1j1w2f
Alberto Paloschi|070e0g0b020d111h
Osama Hawsawi|3g2y
Stéphane Guivarc'h|3i1z2x
Angelo Di Livio|063h000w0r0t0s03
Manolo Gabbiadini|07083h00050a
Daniel Caligiuri|2a2c
Álvaro González|3704093s
Vincent Janssen|212u3n1y
Oscar Hiljemark|0b2o0h
Andreas Beck|2v3j
Carlton Cole|212w1w3l22
Arthur Masuaku|2v3022
Klaus Fischer|3j2a
Sammir|3p34
Guillermo Franco|1o22
Kléber Laude Pinheiro|3r2r
Roland Sallai|2t0h
Rick Karsdorp|2p3n03
Jakub Jankto|180e0a0c
Aly Cissokho|213i2i1v302r1l
Viktor Kovalenko|070m3114
Nordi Mukiele|292f2g
Aleix García Serrano|291u3k1o
Borna Sosa|2n3p3409
Andrea Poli|08013h02160a0n1e
Lars Jacobsen|2d2022
Jason Čulina|2n2o
Marco Bizot|2n213n
Zoltán Stieber|2d21
Nicolás de la Cruz|3a38
Pablo Fornals|1o22
Albert Guðmundsson|060b042o
Sadiq Umar|080r2x1r0314091l
Freddy Rincón|3c051i39
Ross Turnbull|1w23
Jorge Eduardo Sánchez|2n2r
Eray Cömert|36091l
Ludovic Obraniak|2m2k2b
Marcelo Gallardo|3q2j2g38
Malang Sarr|1w2j2l2r
Shane Duffy|2w2025
Alexandros Tzorvas|0b0h
Ignacio Zoco|1i3k
Emil Hallfreðsson|150w0s1y0c0f
Amine Harit|2h2a
Roman Neustädter|2u3j2a
Viktor Cyhankov|2n32
Pascal Chimbonda|3i1y
Abdelhamid Sabiri|18060a
Ben White|1x3l23
Jermaine Jones|292v2e3j3d2a
Radoslav Kováč|3622
David Rozehnal|2d2z042k1z2g
David Bentley|1x3l1y22
Emanuel Pogatetz|2922
Emerson Royal|1j1n3a021y
Mido|2n2h031y22
Rodrigo Taddei|0r0311
Bebé|2q2v1t1s
Simon Davies|20251y
Cha Du-Ri|292w2e
Martin Keown|1x21203l24
Salvatore Bocchetti|18150b3h02130f
Juan Manuel Vargas|1n0i060b
Michał Żewłakow|2y30
Danny Simpson|241t1z
Franco Di Santo|3q1w2a2b
Jamie Redknapp|3l1v1y
David Platt|1x210k3l001t0a
Mario Bolatti|3q062r
Sonny Anderson|1j3r2i2h2j1o
Håvard Nordtveit|1x2522
Djamel Mesbah|1a361c0j12020d0a
Alfonso Pérez|1j1n2h1i3k
Abelardo Fernández Antuña|1j3k
Jonathan Castro Otto|1k3k
Thomas Gravesen|2d2w201i
Albert Luque|2n1j1p1z3k
Aleksandar Luković|18350c33
Geōrgios Tzavellas|2e2j
Martin Jørgensen|060c
Sergej Semak|2g33
Mehdi Mahdavikia|2d2e
Sergio Asenjo|1k3k1o
Fernando Amorebieta|1q25
Pascal Zuberbühler|362925
Jordan Lukaku|2y3o040v
Johnny Haynes|253l
Jeff Schlupp|2w24
Quinton Fortune|1k0l1t1y
Shabani Nonda|2t2j03
Henning Berg|1t2x
Jonas Gonçalves Oliveira|2q3r391l
Giuseppe Baresi|013h16
Peter Bonetti|1w3l
Matías Almeyda|3q0l01040d381m
Ray Wilkins|1w3l1t022g2x
Wim Kieft|2n2m3n2o1009
Mario Stanić|2q2z1w3p340d
Enrico Chiesa|0x063h04160d0a11
Damiano Tommasi|013h030f
Cristiano Doni|07080l3h160a
Luis Arconada|1r3k
Anthony Vanden Borre|2y3o060b
Tomas Brolin|230d
Mario Suárez Mata|1k063k1l26
Marcelo Moreno|3a312b
Aitor Karanka|1q1i3k
Daniel Amokachi|2v2z20
Finidi George|2n1n
Johan Vásquez|0x0b
Maxime Gonalons|3i2i031m
Everton Ribeiro|3r3c3a
Okan Buruk|2v2t01
Aljoša Asanović|3p05
Aaron Mooy|2w1u
Andreas Weimann|2126
Thomas Helmer|27283j
José Santamaría|1i3k3s
Roberto Dinamite|1j3r
James Chester|211t
Frederik Rønnow|2e2a
José Ángel Iribar|1q3k
Khéphren Thuram|3i002j2l
Morten Hjulmand|1k0j2s
Sven Botman|2k1z
Amar Dedić|2q2h1z
Karlheinz Förster|3j2h
DeAndre Yedlin|2t3e1z1y
Heinz Lindner|362e
Tomáš Kalas|1w25
Kerem Demirbay|2d292t
El Arbi Hillel Soudani|3430
Łukasz Skorupski|080m03
Nicolai Jørgensen|292p
Malik Tillman|29272o2x
Arthur Theate|3o082e
Fernando Reges|2t1u2r1m
Kerem Aktürkoğlu|2q2u2t
Nathaniel Chalobah|1w253l0526
Dennis Praet|2y3o240a09
Matias Fernandez-Pardo|3o2k1z
Diego Moreira|2q1w02
Leny Yoro|2k1t
Samu Omorodion|1k2r3k
Brandon Mechele|3o2z
Chuba Akpom|2n1x232k
Zózimo|3r3a
Carlos Cuéllar|212x
Miralem Sulejmani|2n2q
Yuri Lodigin|3033
Patrick Dorgu|0j1t
Pontus Jansson|2309
Fehmi Mert Günok|2v2u
Marcelo Alfonso Díaz|2d36
Bobby Zamora|253l1y22
Frank Baumann|3j2b
Saïd Benrahma|2i2l22
Aílton Gonçalves da Silva|2d2v2a352b
Andreas Herzog|273d2b
Lukas Lerager|2m0b
Renato Steffen|362c
Rade Krunić|0m2u02350f
Jamaal Lascelles|241z
Jens Jeremies|273j
Fabián Balbuena|3c22
Orestis Karnezis|2k050c26
Marko Rog|0e3p34051m
Marius Wolf|282e3j
Nahitan Nández|370e3s
Pau López|1n03
Sabri Lamouchi|3i0b012i2h2j0d
Lucas Martínez Quarta|0638
Răzvan Marin|2n0e0m
Mauricio Pinilla|070e0g0b01000h032s
Hedwiges Maduro|2n3n1m1l
Florian Grillitsch|2n152b
Park Joo-ho|3628
Zvonimir Soldo|3p34
Yaya Sanogo|2n1x
Dávid Hancko|1k2p06
Andries Noppert|173n
Benjamin Stambouli|2g2a1y
Paul Lambert|282w
Javier Aquino|1j1o
Jan Wouters|2n272p3n2o
Nigel Reo-Coker|2122
Ramazan Özcan|292v
Manuel Jiménez Jiménez|1m3k
Djibril Sow|2e0b1m
Matías Viña|3a38030n
Johan Vonlanthen|0l2o
Kieran Richardson|21253l1t22
Luke Young|213l1y
Jay Spearing|241v
Giancarlo González|083d0h
Luca Antonini|1f180m0b1202160w130a11
Diego Cavalieri|3r0z1v
Saadi Gheddafi|0r0a0c
Jorge Andrade|1p002r3m
Stefano Mauri|0l3h04160c
Denny Landzaat|2n2p3n
François Clerc|3i2i2l
Daniel Pacheco|1k1j1n1v
Germán Lux|3q1p38
Abel Balbo|3q37060d38030c
Luís Boa Morte|1x253m2s22
Nélson Miguel Castro Oliveira|2q1p3m
Paolo De Ceglie|1b0b002h0d11
Juninho Paulista|1k3r2w3a3b
Édgar Barreto|070h0s0a
Lee Young-pyo|3g282o1y
Benoît Trémoulinas|2m323i1m
Ljuboslav Penev|1k1l
Francesco Coco|181j013h1202090v
David Limberský|161y
Sergi Barjuan|1k1j3k
Roger Byrne|3l1t
Émile Mpenza|2d3o1u2a
Matteo Ferrari|0k2v200b013h0j0d031h
Roberto Acuña|371p1s
João Pinto|1k2q3m2s
Gary McAllister|23241v
Alain Boghossian|3i2h050d0a
Adel Taarabt|2q250b021y
Willem van Hanegem|2p3n
Roman Erëmenko|32110c
Wesley Sonck|2n3o2z
György Garics|070805
Martín Vázquez|1p2h1i3k09
Thomas Doll|2d0k2e3j04
Danilo D'Ambrosio|06010o09
Giovanni Galli|063h02050d09
Toni Turek|2e3j
Steve Clarke|1w22
Ronny Johnsen|212v1t1z
Mattia Destro|18080m0b013h020t0311
Otávio Monteiro|3f2r
Norman Hunter|3l23
Łukasz Teodorczyk|2y320c0v
Tomáš Skuhravý|0b2s
Colin Bell|3l1u
Mapou Yanga-Mbiwa|3i2i1z03
Lacina Traoré|202j
Alberto Tarantini|3q3738
Aldo Serena|0k0q013h000209
Ryan Mason|3l1y
Steven Naismith|202x
José Martínez Sánchez|1i3k
Marco Bode|3j2b
Roberto Rosato|0b3h0209
Roberto Cherro|3q37
Ivan Tričkovski|2z35
Bill Foulkes|3l1t
Alassane Pléa|3i2i2l2o
Otto Addo|2d28
Joe Rodon|231y
Hans Tilkowski|282e3j
Horst-Dieter Höttges|3j2b
Ian Callaghan|3l1v
José Cuciuffo|3q37
Eraldo Monzeglio|083h03
Andreas Hinkel|2w3j1m
Mark Flekken|293n
Arijanet Murić|1u0n
Osman Bukari|2y35
András Schäfer|0g0b
Crysencio Summerville|3g22
Jean Seri|2m252t2l
Gonzalo Plata|3a2s
Ilaix Moriba|1j2f1l
Abdelaziz Barrada|2h2g
Mitchell Weiser|29272b
Matz Sels|2y3o1z
Wolfgang Dremmler|273j
Enrique Guaita|3q3h03
Hércules Brito Ruas|3r3c3a
Víctor Machín Pérez|1k1m3k
Uroš Spajić|2y2p35
Davy Pröpper|3n2o
Stefan Ortega|1u30
Paul Verhaegh|3n2o2c
Fagner Conserva Lemos|3r3c2o2c
Alen Stevanović|0k010h1409
Lazar Marković|2y2q2u251v2s
Ardon Jashari|2z02
Fran García|1n1i3k
Matěj Vydra|2z0c26
Abdul Fatawu Issahaku|242s
Zeno Debast|2y3o2s
Federico Gatti|153h00
Mateo Musacchio|3q0402381o
Charles N'Zogbia|213i1z
Ben Gannon-Doak|2w1v
Philipp Degen|36281v
Jamie Gittens|281w
Bruma|2q2u2t2f302o3m1r2s
Manuel Friedrich|29283j2b
Niklas Moisander|2n0a2b
Duje Čop|0e3p34
Noureddine Naybet|1p2s1y
Enes Ünal|1u1o
Valentino Lazaro|2q011z09
Migjen Basha|070k0q1509
Patrick Roberts|2w251u
Tyler Blackett|2w1t
Diego Carlos Santos Silva|210q2u0d3b1m
Berat Djimsiti|071a1b
Vedat Muriqi|2u04
Maxwel Cornet|0b2i22
Amir Rrahmani|34050f
Gonçalo Paciência|2e302r2a
Luis del Sol|1n001i033k
Carsten Jancker|273j0c
Emil Audero|000h0a
Yann M'Vila|3i0130
Michel Hidalgo|3i2j
Gérson Santos da Silva|063a2h0333
Milot Rashica|2v2t2b
Alexander Schlager|2f2b
Jonathan Ikone|0q062k2g
Antonín Barák|060j0a0c0f
Timothy Fosu-Mensah|29251t3n
John Ruddy|203l1z
Steven Caulker|2u3l1v1y
Roy Carroll|1t302x22
Franco Vázquez|0x3h0h0d1m
Guus Til|2p3n2o
Bartosz Salamon|0l0e171502130a1h
Herbert Prohaska|0103
Brown Ideye|3230
Marcelino Martínez|1s3k
Sebastian Szymański|2u2p
Harvey Barnes|3l241z
Adri van Tiggelen|2y3n2o
Luis Suárez|2h1s2s26
Ivan Obradović|2y1s
Tal Ben Haim|1w1u22
Joey Veerman|283n2o
Simon Poulsen|2o0a
Gabriel Obertan|2m1t1z
Vincenzo Grella|0m0d1909
Scott Sinclair|212w1w1u
Danny Murphy|253l1v1y
Alex Král|2a22
Abdul Kader Keïta|2t2k2i
Abdoulaye Diagne-Faye|1z22
Sebastián Eguren|3s1o
Juan Pablo Ángel|213d38
Dickson Etuhu|251u
Alexis Ruano Delgado|2v1m1l
Eric Djemba-Djemba|211t
Nathan Delfouneso|2124
Landry Nguémo|2m2w
Younes Kaboul|3i1y26
Tobias Linderoth|202p2t
Javier Manquillo|1k1v2h1z
Cristian Brocchi|06013h04020f
Cristiano Zanetti|0l0e06013h000t0s030p
Stefano Fiore|0g063h04120w0d090c1l
Cristian Daniel Ledesma|3h040j3919
Andrés D'Alessandro|3q1s382c
Fran Mérida|1x1k1j1r
Sylvain Distin|201u1z2g
Hans Sarpei|292a2c
Marcelo Zalayeta|080m00050r1m3s
Steve von Bergen|0z0b0h
Iván de la Peña|1j042h3k
Gilberto da Silva Melo|3r3a011y
Paolo Cannavaro|050d0n0f
Marek Heinz|2d2t
Stéphane Henchoz|2d2w1v
Jaroslav Drobný|2d252b
César Sánchez|1i1s3k1y1l
Ricardo Oliveira|1n3r021s3b391l
Egidio Arévalo|0h3s
Marc Planus|2m3i
Pablo Piatti|3q1l
Nick Powell|241t
Tim de Cler|2n2p3n
Gabriel Tamaș|2t26
Juan Pablo Carrizo|3q0e0i01041s38
Nampalys Mendy|242j2l
Aurélien Chedjou|2t2k1o
Simone Padoin|18070e000v
Florin Răducioiu|0k0l022j0f22
Tugay Kerimoğlu|2t2x
Germán Burgos|3q1k38
Antonee Robinson|2025
Hélton|3r2r
Gabriel García de la Torre|2n1j3k
Justin Bijlow|2p0b3n
Claudio Reyna|291u2x2c
Eusebio Sacristán|1k1j3k
Oier Olazábal|1j1r
Jonathan Soriano|3g1j
Sávio|2m3r3a1i1s1r
Jan Mølby|2n1v
Ivan Ergić|3600
Boško Balaban|212z3p34
Remko Pasveer|2n2o
Yuri Berchiche|1q2g1r1y
Dominique Rocheteau|3i2g
Trevor Brooking|3l22
Ahmed Hassan|2y2v
Trent Sainsbury|012o
Attilio Ferraris|0k0i3h0403
Carlos Bianchi|3q2g
Steve Coppell|3l1t
Luca Antonelli|0k0m0b3h020o0d
Phil Neal|3l1v
Ruud Geels|2n2y2z2p3n2o
Nicola Berti|06013h0d1y
Amedeo Amadei|07013h0503
Daniel Fonseca|0e0q000538033s
Carlos Zambrano|2e2a
Mevlüt Erdinç|2u2g
Jocelyn Angloma|3i012k2h2g091l
Amarildo Tavares da Silveira|3r063a0203
Dirceu|181k1a1b3r0q0m050f
Garry Mendes Rodrigues|2u2t30
Guglielmo Vicario|0e0m3h000r1y0c0p
Jaka Bijol|230c
Ignacio Camacho|1k3k2c
Pierino Prati|063h02030y
Clinton Njie|2i2h1y
Mauro Bellugi|08013h05
Emil Krafth|081z
Oliver Skipp|241y
James Troisi|07001z
Yunus Akgün|2t24
Mats Wieffer|2p3n
Boulaye Dia|040y1o
Thomas Strunz|273j
Christian Gentner|3j2c
Aymen Abdennour|2h2j1l2b
Tomáš Hubočan|2h33
Eike Immel|283j1u
Mounir El Hamdaoui|2n061y
Jesús María Pereda|1j1i1m3k
Juanmi Jiménez|1n1r3k
Oh Hyun-gyu|2v2w
Marwin Hitz|36282c
Izet Hajrovic|342t2b
Luigi Bertolini|3h00
Umberto Caligaris|0l3h00
Diego Reyes|2u2r1r
Eliseu|2q043m1s
Arnau Tenas|2g1o
Pirmin Schwegler|292e
Maxim De Cuyper|3o2z
Juan Manuel Iturbe|2r38030f
Norberto Alonso|3q2h38
Talisca|3f2q2v2u
Lazaros Christodoulopoulos|08300a0f
Troy Deeney|2126
Mathys Tel|271y
Carlos Baleba|2k1t
Myles Lewis-Skelly|1x3l
Tim Matavž|0b2o
Lucas Beraldo|3r2g3b
Cristhian Mosquera|1x1l
Lorenzo Ebecilio|2n35
David O'Leary|1x23
Fabrizio Miccoli|2q063h000j020h0r19
Vladimir Jugović|1k0100042j0a35
Rabiu Afolabi|2j05
Kenny Tete|2n2i3n
André Almeida|2q3m
Leandro Castán|3r0e3c030a09
Petri Pasanen|2n2b
Nils Petersen|273j2b
Márcio Santos|2n2m3r063a3b39
Josué|3r3b2c
Maximiliano Meza|3q38
Johan Micoud|2m3i0d2b
Maximilian Philipp|282b2c
Ante Ćorić|3p3403
Sandro Salvadore|3h0002
Christian Wörns|29283j2g
Alexi Lalas|3d0w
Lewis Cook|3l23
Matt Targett|21251z
Rolando Mandragora|0b00130c
Mattia Caldara|070z000216140p
Marvin Martin|3i2k
Rey Manaj|0x01130a
Saša Lukić|2509
Pedro Obiang|1k0o0a0n22
Zlatko Dedić|0x0m150d0u
Zlatko Čajkovski|3p34
Fredrik Aursnes|2q2p
Cameron Borthwick-Jackson|231t
Moritz Leitner|2804
Borna Barišić|342x
Andrea Conti|07020d0r0a
Edimilson Fernandes|0622
Rafa Mir|1j1m1l
Jefferson Montero|1n1o
Hamza Choudhury|2426
Stefan Ilsanker|2e0b2f
Maximilian Wöber|2n232a1m2b
Paul Le Guen|3i2g
Emiliano Viviano|1x18080l0z06013h0h0a1h2s
Ryan Shawcross|3l3e1t
Denys Bojko|2v32
Marcel Schäfer|3j2c
Gökhan Zan|2v2t
Gino Colaussi|3h000w191g0v
Danny Blanchflower|211y
Hatem Trabelsi|2n3g1u
Nikola Katić|3p2x2a
Cuco Martina|202p
Nick Barmby|203l231v1y
Álvaro González Soberón|3f2h1s1o
Óliver Torres|1k2r1o
Riccardo Saponara|0m060b0j020a140f
Jan Polák|2y2c
Kyle Walker-Peters|3l1y
Alessandro Faioli Amantino|3r0102030p
Cris|293r3c2t2i
Pablo Barrera|1s22
André Clarindo dos Santos|1x3r3c2u3a
Paulo da Silva Barrios|0r1s0p
Benjamin Huggel|362e
Benoît Cheyrou|2k2h
Jon Flanagan|3l1v2x
Habib Beye|212h1z
Colin Kâzım-Richards|2w3c2u2p2t30
Leandro Cufré|3q342j0311
Miguel Ángel Angulo|3k2s1l1o
Julien Faubert|2m3i1i22
Santiago Ezquerro|1q1k1j3k
Gonzalo Rodríguez|3q061o
Mario Frick|3611190f
Oleguer Presas|2n1j
Luciano Narsingh|2n2p3n2o
Steve Staunton|211v
Efraín Juárez|1j2w1i1s
Paulo Sérgio|29273r3c03
Radosav Petrović|321s2s
Henri Camara|2w22
Nicola Legrottaglie|0k080i0g3h0002160t0s11
Giannīs Fetfatzidīs|0g0b301h
Alessandro Gamberini|080g060b3h050f
Iván Kaviedes|0r2r
Kerlon|2n0g01
Brian McBride|20252c
Siyabonga Nomvethe|0m0y0c
Patrick Müller|362i2j
Pablo Contreras|2j302s
Gustavo Poyet|1n1w1s1y3s
Gary Caldwell|2w1z
Jake Livermore|3l231y26
Jimmy Briand|2m3i2i
Andy Selva|0w0n1h0f
Nathan Redmond|2v3l
Florent Sinama-Pongolle|1k3i1v1s2s
Stephen Kelly|251y26
Marco Motta|07080i0b3h0003090c26
Josep Samitier|1j2l1i3k
Bonaventure Kalou|2p2g
Chris Hughton|1y22
Matías Kranevitter|3q1k381m33
Wim Jonk|2n013n2o
José Chamot|3q1k17040210
Guy Demel|2d1x2822
Don Revie|3l23241u
Fodé Ballo-Touré|252k022j
Manuel Pablo|1p3k
Slobodan Rajković|2d1w2o0h0r
Igor' Dobrovol'skij|1k0b2h
Luc Nilis|2y213o2o
Fabián Orellana|0c1l
Moreno Torricelli|063h00
Marash Kumbulla|030n0f
Héctor Yazalde|3q2h2s
Anthony Yeboah|2d2e23
Mohamed Diamé|1z22
Alessio Tacchinardi|070l3h001o
Norbert Gyömbér|0k0i0r13030y
Mile Svilar|2y2q03
Norman Whiteside|201t
Víctor Muñoz|1j1s0a3k
Mario Corso|0b013h
Bernard Genghini|2m3i2h2j
Jann-Fiete Arp|2d27
Jonathan Clauss|3i2h2l
Stefan Schwarz|1x292q061l
Azeglio Vicini|180l0z0a0v
Giuseppe Giannini|3h0j0503
Carsten Ramelow|293j
Søren Lerby|2n272j2o
Patrick Battiston|2m3i2j
Huub Stevens|3n2o
Túlio de Melo|2k0h
Francisco Buyo|1p1i1m3k
Alberico Evani|3h020t0s0a
Rafael Gordillo|1n1i3k
Barry Bannan|212w23
Alberto Botía|3g1j301m
Raúl Amarilla|1j1s
Virginio Rosetta|3h00
Alessandro Buongiorno|3h0509
Leon Balogun|2x2b
Carlos Andrés Sánchez|38393s
Alexsandro de Souza|3r2u3a0d
Angelo Anquilletti|073h020o
Luis Milla|1j1i3k1l
Emmanuel Agyemang-Badu|0c0f
Mario Gaspar Pérez|3k1o26
Angelo Domenghini|070e17013h030f
Jan Kirchhoff|272a
Mbark Boussoufa|2n2y1w
Diego Demme|3j2f05
Roger Ibañez da Silva|0704
Adam James Smith|231y
Rafael Cabral Barbosa|3r050a39
Bernd Förster|273j
Johan Mojica|071o
Dieter Hoeneß|273j
Bryan Gil|1m1y1l
Anatolij Trubin|2q31
Darko Lazović|0b350f
Jesper Lindstrøm|2e05
Kevin Mbabu|251z2x0a2c
Lucas Silva|3r2h1i
Michael Lang|362b
Troy Parrott|1n1y
Ricardinho|2v2m3r3c3b39
Bernard Dietz|3j2a
Joël Bats|3i2g
Max Gradel|2324
Sergio Escudero Palomo|1p1s2a1m
Wilfried Singo|2j09
Saphir Taïder|08010n
Roman Zozulja|1n32
Chrīstos Tzolīs|1x2z
Savinho|3r1u2o1y
Tino Livramento|3l1z
Daniel Pudil|0z26
Nathan Ngoy|3o2k
Neil El Aynaoui|2f03
Orlando Engelaar|3n2o2a
Glen Kamara|1x232x
Paul Wanner|272o
Lucas Severino|3r3c
Rafael Alkorta|1q1i3k
Winston Bogarde|2n1j1w023n
Steed Malbranque|252i1y
Lennart Karl|273j
Rio Ngumoha|3l1v
Marco Benassi|0601121609
Hachim Mastour|020t0s
Arijan Ademi|3p34
Andrea Bertolacci|0x0b3h0j02030a
Levin Öztunalı|2d292b
Pedro Mosquera|1p1i
Zakaria Bakkali|3o1p2o1l
José Mauri|0m020d
Lewis Baker|1w23
Matthew Jarvis|3l22
Wendell|292r3b
Alfred Gomis|1a080z0q1c0h0y1h09
Alfred Duncan|0e0601120a0n0p
Ralf Edström|2j2o
Demarai Gray|292024
Anthony Stewart Woodcock|1x3l
Craig Dawson|2622
Morten Thorsby|0x0b0a
Ianis Hagi|062x
Thomas Linke|273j2a
Stefan Šćepović|2z2w0a
Álvaro Domínguez Soto|1k1i3k
Florin Andone|1p2t
Felipe Augusto de Almeida Monteiro|1k3c2r
Tamás Kádár|321z
Zlatko Kranjčar|3p34
Vampeta|3r3c3a012g2o
Riccardo Ferri|013h0a
Ray Wilson|203l
Willian José|1n1i1s1r3b39
Allan Nyom|0c26
James Justin|3l2324
Jérôme Rothen|3i2j2g2x
Riccardo Orsolini|18070800
Marcos Lopes|2k1u2j2l301m
Mattia Zaccagni|3h040p0f
Pablo García|1k021i3s0p
Raffaele Palladino|1b1c0b3h00120o0d0y14
Abderrazak Hamdallah|3g3f
Angel Gomes|3l2k1t2h
Josh McEachran|1w26
Antonio López Guerrero|1k3k
Raúl Tamudo|1r3k
Marco Donadel|060j02050d0a0f
Mariano Pernía|1k3k
Eduardo César Gaspar|1x3r3c1l
Olivier Dacourt|203i25012303
Julien Escudé|2n2v3i1m
Shaka Hislop|1z22
Andy van der Meyde|2n20013n2o
Jeremy Toljan|282w0n
Johann Vogel|1n022o
Ümit Davala|2t01022b
Walter Pandiani|1p3s1o
Anderson Luiz de Carvalho|3r3c2j2g1i3b3922
Segundo Castillo|3g2035
Andrea Dossena|3h1v050h0u1e0c0f
Carlos Luciano da Silva|3r1w3b2a
Niki Zimling|2n2z0c
Quincy Owusu-Abeyie|2n1x
Karim Ziani|2h2c
Martin Laursen|21020d0f
Jan Laštůvka|253122
Pablo Ibáñez|1k3k
Diego Capel|2y1j0b1m3k2s
Raúl Bravo|23301i3k
Jerko Leko|3p3234122j
Jérémie Aliadière|1x2w22
Henri Saivet|2m1z
José Mari Bakero|1j1r3k
Henk Timmer|2n2p3n
Dennis Wise|1w3l24
Miguel Lopes|1n2i2r3m2s
Sérgio Paulo Barbosa Valente|3m1m
Lee Chun-soo|3f2p1r
Krisztián Németh|1v30
Boško Janković|0b0h350f
Magnus Hedman|1f2w1w
Guillermo Amor|1j063k1o
Diego Placente|3q292m38
Daniel Sánchez Ayala|1v1m
Servet Çetin|2u2t
Frank Arnesen|2n2y2o1l
Liam Brady|1x1801000a22
Eyong Enoh|2n25
Nicolás Pareja|2y3q1m
Andoni Goikoetxea|1q1k3k
Joan Verdú|1j1n1p06
Jádson|3r3c3b31
Jurica Vranješ|293p2b
Antar Yahia|3f012l
Miloš Ninković|3235
Carlos Pavón|3d050c
Salif Diao|1v2j
Mikel Alonso|1q1r
Fernando Gomes|2r3m2s
Ben Mee|241u
Steve Gohouri|082g
Cesare Bovo|0b0j0h0d130309
Ander Iturraspe|1q3k
Richard Ian Wright|1x203l1u22
Cristian Săpunaru|2r1s
Paul McGrath|211t
Gary Pallister|3l1t
Tomas Danilevičius|1x1a082z120d
Ivan Leko|2z3p
Sidney Sam|2d293j2a
Agne Simonsson|1i1r
Mickaël Cuisance|272h0a0p
Brais Méndez|1r3k
Nicola Sansone|081c3h0j0d0n1o
Bruno Bellone|3i2j
Didier Six|213i2t2h
Craig Cathcart|1t26
Mick McCarthy|2w2i1u
Jorge Costa|2r3m
Alfred Pfaff|2e3j
Amedeo Biavati|080i3h0s03
Amedeo Carboni|0k0m063h0d030a1l
Chendo|1i3k
Klas Ingesson|0k080j2h2o
Orlando Peçanha|373r39
Iago Falque|1j0k1b0b0003091y
Billy Meredith|1u1t
Eduardo Gonçalves de Oliveira|2v3b2a
Jesper Olsen|2n2m1t
Estanislao Basora|1j3k
Youssef El-Arabi|3g30
Dmitrij Bulykin|2n2y29
Andraž Šporar|362s
Tony Cascarino|212w1w2h
Mitchel Bakker|07292k2g
Sepp Piontek|3j2b
Sammy Bossut|3o2z
Claudio Borghi|3q0q3a0238
Julio Olarticoechea|3q3738
Felipe Santana|28302a
Cléber Santana|1k3a3b39
Roberto Pruzzo|060b3h03
Frank Mill|283j
Dmitrij Aleničev|0r2r03
Antonio Benarrivo|3h0w0d
Dīmītrios Papadopoulos|340j
Dieumerci Mbokani|2y322j2c
Robert Snodgrass|212322
Luis Cubilla|1j383s
Kenneth Taylor|2n04
Danilo Gabriel de Andrade|3c3b
Lucas Alario|292e38
Rogelio Funes Mori|3q2q38
Thomas Carroll|211y
James Garner|203l1t
Antonio Mirante|081c00020d030a11
Raoul Bellanova|072m0e013h021309
Saud Abdulhamid|3g03
Thomas Brdarić|293j2c
Raúl de Tomás|2q1i
Reinier Jesus Carvalho|283a151i
Leonardo Bittencourt|282b
Luis Artime|3q38
Romeo Benetti|013h00020h030a11
Arlind Ajeti|361c150w0t09
Alf-Inge Håland|231u
Jair da Costa|3r010339
Ernesto Mascheroni|013h3s
Marcus Hahnemann|2025
Robert de Pinho de Souza|1n3r2o
Omar Larrosa|3q37
Tiago Ilori|212m1v2s
Tommaso Rocchi|0q0m013h00040w1e0p
Cristiano Biraghi|070i0g06011309
Panagiotis Kone|080l060c
Yvon Le Roux|3i2h2j2g
Yunus Musah|021l
Koni De Winter|3o0m0b0002
Ismaël Koné|2h26
Claudio Echeverri|292q1u38
Sergi Gómez|1j1m
Philippe Clement|3o2z
Abdoulaye Doucouré|2026
Willi Schulz|2d3j2a
Sergio González|1p3k
Filip Đorđević|0g0435
Patrick Helmes|293j2c
Frank Rost|2d3j2a2b
Jairo Riedewald|2n3n
Jemerson|3c2j
Karim Rekik|1u2h3n2o1m
José Rodolfo Pires Ribeiro|3r3c01030a
Fabian Ernst|2d2v3j2a2b
Zīsīs Vryzas|060r09
Curro Torres|3k1l
Libor Kozák|210k0l0412
Vivian Woodward|1w3l1y
Reinaldo da Cruz Oliveira|3a2g3b39
Ivano Bordon|0l013h0a
Derrick Luckassen|2y2o35
Pierluigi Gollini|2107060b05031y0f
Anwar El Ghazi|2n21202k3n2o
Ismael Díaz|1p2r
Omar Elabdellaoui|2p2t1u30
Tonny Vilhena|2p3n0y
Essaïd Belkalem|0c26
Amadou Diawara|2y080503
Alcindo Sartori|3c3a3b
Marinaldo Cícero da Silva|303b
Suk Hyun-jun|2n2r
Yangel Herrera|1u1r
Jhon Lucumí|0800
Carles Pérez|1j03
Ulrich Ramé|2m3i
Francisco Femenía|1o26
Dieter Eilts|3j2b
Ángel Bossio|3q38
Ricky van Wolfswinkel|361n3n2s
Maicon Pereira de Oliveira|3a31
Jorge Andújar Moreno|2a1m
Hamza Mendyl|2k2a
Dennis Hadžikadunić|2d0a
Michael Murillo|2y2v2h
Mikel Balenziaga|1q1p1r
Alexander Meier|2d2e
Eugenio Mena|3b39
Abdelkader Ghezzal|0k0z0q1c2i0d11
Gastón Silva|093s
Diomansy Kamara|2w252416
Bakari Koné|2h2l
Nacer Barazite|1x2j
Michael Mancienne|2d1w
Paul Stalteri|251y2b
Pedro Miguel Mendes|2r3m2x2s1y
James Vaughan|2024
George Graham|1x211w1t
Dídac Vilà|1n02
Digão|1c0j020a
Asier del Horno|1q1w3k1l
Javier Garrido|041u1r
David Healy|25231t2x
McDonald Mariga|010d1r
Miguel Torres Gómez|301i
Teddy Lučić|290823
Erik Edman|091y
Ignacio González|2j1z3s1l
Henri Lansbury|1x212622
Matthew Etherington|1y22
Niall Quinn|1x1u
Dean Ashton|3l22
Mohamed Elyounoussi|362w
Rúben Micael|1k2r3m1s
Philippe Christanval|1j3i252h2j
Hassan Yebda|2q050c
Rodrigo Caio|3r3a3b
Alexander Merkel|0b020c26
Claudio Morel Rodríguez|371p
Javier Arizmendi|1k1p1s3k1l
Jesper Blomqvist|201t020d
Mikael Forssell|1w23
Marek Saganowski|2d2p
Adrian Ilie|2v2t1l
Lee Dixon|1x3l
Daniel Márcio Fernandes|2r3m33
Eric Addo|2z2o
Kyle Naughton|241y
Lee Addy|3435
Benoît Pedretti|3i2k2i2h
Kasey Keller|25241y
Ismael Urzaiz|2n1q1i3k
Julen Guerrero|1q3k
Daniel Majstorović|362w
Milan Rapaić|1f3p2u0r
Nikos Machlas|2n1m
Joe Jordan|231t020f
Frederik Sørensen|080013190f
Alejandro Damián Domínguez|3q30381l33
Terry Butcher|3l2x
Darren Anderton|3l1y
Luc Castaignos|2e2p012s
Carl Medjani|1v2j30
José Manuel Jurado|1k1i2a26
Ismaïl Aissati|2n2o
Bernard Diomède|3i1v
Gustavo López|3q1s
Stefano Tacconi|1a0b013h0012
Raimond Aumann|272v3j
Ledian Memushaj|1b0g0j13
Hjörtur Hermannsson|2o10
Marius Stankevičius|0l040a111m1l
Edgaras Jankauskas|2q2z2l2r1r
Marco Andreolli|180e0g010w030n1m0v
Francisco José Carrasco|1j3k
Timm Klose|362c
Danijel Ljuboja|2d2l2g2c
Facundo Roncaglia|3q37060b
Miguel Borja|1238
Jan Heintze|292o
Glenn Hysén|061v2o
Eldin Jakupović|2024
Amadeo Carrizo|3q38
Ilie Dumitrescu|1m1y22
Carlos Peucelle|3q38
Duncan Ferguson|201z2x
Marco Simone|0q3h022j2l2g
Kévin Constant|080g0b02
Júnior Baiano|3r3a3b2b
Erjon Bogdani|0z0g34120s0y110f
Gerard López|1j2j3k1l
Modeste Mbami|2h2g
Miodrag Belodedici|351l1o
Goran Vlaović|3p340w1l
Héctor Rial|2h1i3k
Raphaël Wicky|2d1k2b
Thomas Kraft|272i
José Amavisca|1p1i3k
Albert Celades|1j2m1i1s3k
Anders Limpar|1x0x20
Dušan Basta|040j350c
Ali Adnan Kadhim|070c
Thomas Christiansen|1j3k1o
Lothar Emmerich|283j
John Sivebæk|1t2j13
Alex Teixeira|011v31
Daniel Podence|302s
José Sanfilippo|3q37
Oğuzhan Özyakup|1x2v2p
John van 't Schip|2n0b3n
Paul Mariner|1x3l
Jacinto Quincoces|1i3k
Samir Ujkani|0g0x0m0b0h1009
Jordan Lečkov|2d2v2h
Ignasi Miquel|1x1j24
Lennart Skoglund|010h0a
Sone Aluko|252x
Marc Degryse|2y3o2z2o
Philippe Albert|2y3o251z
Pajtim Kasami|3625041v300h0a
Luís Miguel Afonso Fernandes|1k2q1p3m0c
Jean-Christophe Bahebeck|2g13
Silvio Marzolini|3q37
Antonio Juliano|083h05
Roberto Hilbert|292v3j
Giancarlo De Sisti|063h03
Nathaniel Phillips|2w1v
Rubén Castro|1n1p
Renato Ibarra|1j1i
Néstor Lorenzo|3q0k37
Oihan Sancet|1q3k
Fábio Silva|2y282o2r2x
Fábio Vieira|2d1x2r
Massimo Bonini|080z00
Władysław Żmuda|0x0f
Jesús Gámez Duarte|1k1z
Bill Nicholson|3l1y
Alejandro Scopelli|3q2q013h03
Pablo Marí|3g1x1p063a1u0o0c
Sergio Bertoni|0l0b3h161014
Marcelo Antônio Guedes Filho|2v2m2i2o39
Pietro Ferraris|013h0509
Jörg Böhme|2e3j2a
Fernando Olivella|1j3k
Jonathan Urretaviscaya|2q1p3s
Pietro Serantoni|013h000w030p
Sebastian Jung|2e3j2c
Nikola Maksimović|0b053509
Robson Ponte|292c
Luka Romero|0402
Stefanos Kapino|302b
Gabriel Vasconcelos Ferreira|3r0e0m0j02050r
Richmond Boakye|070b000n
Danny Graham|2326
José Ángel Valdés|2r1r031o
Heorhij Sudakov|2q31
Igor Matanović|3p2e
Fabio Pecchia|181a080q171500050a1109
Filip Jørgensen|1w1o
Benjamin Tahirović|2n03
Arthur Vermeeren|1k3o2f
Richard Ríos|2q3a
Denis Vavro|042c
Rémi Garde|1x213i2i
Facundo Ferreyra|2q1z31
Enrique Collar|1k3k1l
Ayden Heaven|1x1t
Marvin Compper|2w063j2f
Rubén Pardo|1n2m1r
Assane Diao|1n0q
Leon Britton|1x22
Ferruccio Valcareggi|18080l06021g0v
Zakaria Labyad|2n3c252o2s
Hwang Ui-jo|2m30
Davie Selke|2d2f2b
Paweł Dawidowicz|0h0f
Gregorio Benito|1i3k
Georges-Kévin N'Koudou|2h2j1y
Marcus Bettinelli|1w25
Matt Miazga|2y1w
Lee Seung-woo|1j0f
Srđan Babić|1r35
Lucas Boyé|3q3809
Patrick Owomoyela|2d283j2b
Jonathan Calleri|37083b22
Manuel Pasqual|0m063h0s1e
Justin Fashanu|1u1z22
Marco Marchionni|0m063h000d0u0a
Fábio de Jesus|3a39
Bruno Quadros|3a2t
Ivica Ivušić|0130
Aboubakar Kamara|252j30
Ivan Šunjić|3p34
Sérgio Oliveira|2t302r03
Quim|2q3m
Jenílson Ângelo de Souza|3r0d3b11
Santiago Denia|1k3k
Tommy Taylor|3l1t
Johannes Geis|2a1m
Uéslei|3a3b
Mattia Cassani|060b3h000h0d0a0f
Erwin Vandenbergh|2y3o2k
Marlon Harewood|211z22
Fabão|1n3a3b39
Ángel Labruna|3q38
Ricardo Gareca|3q3738
Yohan Benalouane|070z06240d
Uriel Antuna|3d1u
Isacio Calleja|1k3k
Francisco Miguel Narváez|1k3k
Vladimir Besčastnych|2u2b
Dennis Man|2o0d
Nigel Martyn|203l23
Sean Longstaff|231z
Jawad El Yamiq|0b0r1s
Renato Dirnei Florêncio|3r391m
Émerson Luiz Firmino|2d3b
Óscar Córdoba|2v370r
Derek Cornelius|2h2x
Yoan Gouffran|2m1z
Lomana LuaLua|1z30
Paul Konchesky|253l241v1y22
David N'Gog|1v2g
Emiliano Moretti|08060b3h00160d091l
Fernando Cavenaghi|3q2m381o
Darius Vassell|213l241u
Marko Babić|291n3p1s
Jonathan Zebina|0l0e3i0003
Teemu Tainio|2n1y
Danny Guthrie|251v1t1z
Julio César Cáceres|3738
Edgar Álvarez|0k0e121d0h1003
Custódio|3m2s
Cristian Molinaro|3h000d0y1109
Luigi Delneri|18170a111h0c0v
Niklas Stark|3j2b
Sander Westerveld|201v0o3n1r
Guido Pizarro|3q1m
Milenko Ačimovič|2k351y
Papy Djilobodji|1w2b
Rachid Ghezzal|2i2j
Péguy Luyindula|3i2i2h2g
Olivier Kapo|2w3i002j
Marc Crosas|1j2w2i
Ed de Goeij|1w2p3n
Romeo Castelen|2d2p3n
Bruno Metsu|2y2k2l
Valère Germain|2h2j2l
César Delgado|3q2i
Thomas Myhre|2v202x
Peter Reid|203l1u
Graeme Le Saux|1w3l
Mario Melchiot|2n1w3n
Daniel Díaz|3q1k37
Rod Fanni|3i2h2l
James Beattie|203l2x
Javier Balboa|1j2q1i
José Luis Caminero|1k1i3k
César Rodríguez Álvarez|1j1n3k
Vangelis Moras|0k080z0f
Francisco Jiménez Tejada|1p1z
Rafael Sóbis|1n3r
Jim Leighton|1x1t
Adelardo Rodríguez|1k3k
Rodrigo Tello|2v2s
John Hartson|1x2w22
Mehmet Aurélio|1n2v2u3a
Christopher Roy Sutton|212w1w3l
Jonathan Biabiany|0g0102160d0a
Piet Schrijvers|2n3n
Wayne Routledge|21251z1y
Nikola Pokrivač|3p342j
Adolfo Baloncieri|0q3h09
Arthur Numan|3n2o2x
Ciriaco Sforza|2701
Stefan Reinartz|292e3j
Alex Stepney|1w3l1t
Faas Wilkes|013n091l
Rubén Iván Martínez|2y1j1p
Sergej Juran|2q322r
Lukas Nmecha|2y1u
Kenny Miller|2w2x
Andrea Petagna|1807020a0v
Luis Hernández|373d
Alaixys Romao|2h30
Ricardo Sá Pinto|3m1r2s
Jérémy Morel|2i2h
Darío Cvitanich|2n372l38
Morgan Amalfitano|3i2k2h22
Miguel Pardeza|1i1s3k
Neil Lennon|2w241u
Luca Marchegiani|0l0g3h0409
Ricardo Gomes|2q3r2g
Víctor Aristizábal|3b391l
Gyula Zsengellér|1f03
Bruno Pezzey|2e2b
Albert Sambi Lokonga|2d2y1x1m
Roberto Jiménez Gago|1k2q301s22
Joachim Björklund|2x1l0p0v
Rubén Sosa Ardaiz|2801041s3s
Nicolas Raskin|3o2x
Leonardo Balerdi|3q37282h03
Nevio Scala|061701020o030v
Igor Štimac|3p22
Denis Alibec|0801
Héctor Enrique|3q38
Jean François Gillet|0k3o080i0o091e
André Bahia|2p3a
Constant Djakpa|292e
Luigi Apolloni|3h0d0t0f
Javier Irureta|1q1k1n3k
Laurie Cunningham|3l241t2h1i
Terry McDermott|3l1v1z
Tanju Çolak|2u2t
Ray Kennedy|1x3l1v
Ugo Locatelli|070l013h00
Mutiu Adepoju|1i1r
Mehdi Carcela-González|3o2q30
Dmitrij Charin|2w1w
Mario Evaristo|3q370b2l
Oscar Ortiz|3q38
Ivan Jurić|3p1c0b1m
Pedro Gonçalves|063m2s
Coutinho|3r39
Jorge Wagner|1n3c3b
Jackson Porozo|3039
Sandro Raniere Guimarães Cordeiro|3r1y
Dieter Müller|2m3j
Larbi Ben Barek|1k3i2h
Éder Álvarez Balanta|362z382a
Giuseppe Cavanna|1b3h05
Jhon Durán|3f212q2u33
Anass Salah-Eddine|2n03
Modibo Maïga|3f22
Jacob Ramsey|211z
Alessandro Birindelli|0m3h0010
Miguel Trauco|3a1m
Dieter Herzog|293j
Wolfgang Rolff|2d293j
Marlos|3b31
Morgan Sanson|212h2l
Petar Stojanović|340m0y0a
Mert Nobre|2v2u
Mário Coluna|2q2i3m
Roger Piantoni|3i2l
Jeroen Zoet|3n2o14
José Manuel Ochotorena|1i3k1l
Josep Fusté|1j3k
Rodrigo Ely|1a020s
Manuel Ferreira|3q38
Aldo Duscher|3q1p1m2s
Odisseas Vlachodimos|2q1z1m
Iván Piris|033b2s0c
Marvin Ducksch|283j2b
Robbie Rogers|3d23
Daniele Padelli|1a0k0q1c011v100a090c
Imanol Agirretxe|1q1r
Michele Andreolo|080i3h04053s
Aldo Olivieri|0l3h0w090f
Velibor Vasović|2n35
Tom Cairney|2523
Leonardo Pavoletti|0e0b050n
Luiz Henrique André Rosa da Silva|1n3r33
Mohamed El Amine Amoura|2l2c
Hugo Gatti|3q3738
Frank Stapleton|2n2y1x1t
Foued Kadir|1n2h
Archie Gray|231y
Joaquin Seys|3o2z
Gustavo Puerta|2930
Nathan-Dylan Saliba|2y1o
Carlos Gilberto Nascimento Silva|3r3c
Renato Portaluppi|3r3a03
Mario Varglien|3h001g
Nelsinho Baptista|3b39
Zat Knight|21253l
Gedion Zelalem|1x2x
Klaus Fichtel|3j2a2b
Oliver Zelenika|3p34
Tom Lawrence|20241t
Adrián Cubas|3713
Joey Jones|1w1v
Adam Maher|3n2o
George Pușcaș|0k1b0b010h10
Simon Sluga|3p14
Christian Pander|3j2a
Paolo Pulici|063h090c
Timothée Kolodziejczak|2i2l1m
Peter Osgood|1w3l
Leandro Lessa Azevedo|3c3b
Ervin Zukanović|070g0605030a
Miguel Ángel Ferrer|1k1p3k1l
Jordan Larsson|1j2a
Ibai Gómez|1q1p
Jorge Carrascal|3a381m
Jasmin Kurtić|07060h0d0n1h09
Jeff Reine-Adélaïde|1x2i
Stefan Ristovski|0k1c150d14
Diego Alonso|1k3s1l
Emerson Thome|2q1w
Lopes Tigrão|3a39
Lionel Charbonnier|3i2x
Bryan Roy|2n173n
Borivoje Kostić|18350v
Ivica Kralj|2o2r
Ángel Romano|373s
Ânderson Polga|3r3c2s
Karl Mai|273j
José Campaña|2r0a1m
Vladimir Petrović|1x35
Gaël Bigirimana|1z2x
Josuha Guilavogui|1k3i2c
Alan Pulido|301i
Jonathas|0l131r1m09
Martin Terrier|2k2i
Jerdy Schouten|083n2o
Pietro Pellegri|0b2j
Martin Hongla|1j0f
Manor Solomon|2523311y
Éder Aleixo de Assis|3r2u39
Vahid Hashemian|2d27
Iván Marcano|1n30031o
Severino Reija|1p1s3k
Óscar García Junyent|1j1l
Abdoulay Konko|071c0b0004111m
Diego Rolán|2m1p3s
Ariel Ibagaza|3q1k301o
David Mateos|1i1s
Danny Mills|3l231u
Stuart Taylor|1x2123241u
Chris Kirkland|3l241v
Cheick Diabaté|1b2m
Søren Larsen|2p2a
Jonathan Santana|382c
Tolgay Arslan|2d2v
Stephen Carr|1z1y
Mamadou Niang|2v2u2h
Øyvind Leonhardsen|211v1y
Musashi Mizushima|3b39
Mbwana Samata|212u
Zurab Khizanishvili|1z2x
Luca Castellazzi|0l0i010o0w130s0a09
Djamel Abdoun|1u30
Jesper Christiansen|2x2c
Pablo Orbaiz|1q303k
Léo Baptistão|1k1n1o
Maksym Koval'|1p32
Felipe Mattioni|2002
Agustín Aranzábal|1s1r3k
Peter Løvenkrands|1z2x2a
Pierre Womé|18080l2501030v2b
Thimothée Atouba|2n2d361y
Souleymane Diawara|2m2h2l
Lee Bowyer|3l231z22
Lloyd Kelly|001z
Carlos Diogo|1i1s383s
Manu del Moral|1k1m3k
Per Krøldrup|2006130c
Lukman Haruna|322j
Nikolaj Mihajlov|1v0f
Pascal Feindouno|3f2m2j
Flávio Conceição|283r1p2t1i
Robbie Savage|241t
Mohamed Kader|180d0v
Alberto Facundo Costa|3q060b1l
Francisco Pavón|1i1s
Rami Shaaban|1x22
Víctor Ruiz|2v051l1o
Pedro Munitis|1p1i3k
Aleksej Smertin|2m1w25
Branko Oblak|272a
Ikechukwu Uche|1s1o
Nolberto Solano|2137241z22
Fabio Liverani|0e063h04050h0r
Gilberto Martínez|0l0j0o030a
Salvador Sadurní|1j3k
Eusebio Di Francesco|1f0m3h0r0u03
Ricardo Roberto Barreto da Rocha|3r3a1i3b392s
Fredrik Stenman|292z
Johnny Giles|231t
David Nugent|3l241v
Beñat Etxebarria|1q1n3k
Matías Silvestre|370i0m01020h0a
Ricardo Gallego|1i3k0c
Peter Withe|213l1z
Javier Urruticoechea|1j1r3k
Dennis Viollet|3l1t
Igor Bišćan|3p341v
Alexander Kačaniklić|251v26
Badr El Kaddouri|2w32
Lorenzo De Silvestri|063h040a
José Ramón Alexanko|1q1j3k
Pat Rice|1x26
Bart Goor|2y3o2p
Predrag Đorđević|3035
José Francisco Molina|1k1p3k1l1o
Christian Schulz|3j2b
Stjepan Tomas|0q3p342u2t0v
Rodney Strasser|0b0j12020d0s
Breno Vinícius Borges|273b
Stanislav Manolev|252o
Migueli|1j3k
Brian McClair|212w1t
Juan Gómez González|1k1i3k
Mohamed Kallon|3g080e0b012j0s0v
Raffael Caetano de Araújo|322a
Yassine Benzia|2k2i30
Bernardo Corradi|0e0g013h041u0d0s110c1l
Javi Gracia|1r1o
Ezekiel Fryers|1t1y
Flemming Povlsen|282o
Samed Yeşil|291v
Lars Ricken|283j
Juan Manuel Asensi|1j3k
Atilio Demaría|3q013h
John Jensen|2d1x
Roberto Soriano|0m3h0a
Bruno Uvini|3r053b39111y
Paulo Sérgio Rosa|3r3c391l
Manuel da Costa|06302o0a22
Roberto Mussi|3h020d09
Serey Die|361w
Franco Selvaggi|0e013h0319090c
Jonas Thern|2q052x03
José Manuel Moreno|3q3738
Paulo César Lima|3r3c3a2h
Raúl Bobadilla|3638
Fernando De Napoli|1a0e3h02050t
Emiliano Rigoni|0733
Brian Kidd|1x203l1u1t
Gianluca Lapadula|0z1500050d13
José Iraragorri|1q3k
Carlos Alberto de Oliveira|3c2t3b
Emmanuel Rivière|1c2j1z
Georges Grün|2y3o0d0t0s
Miguel Ángel Britos|080526
Franky Vercauteren|2y3o
Serhij Kryvcov|3e31
Ander Barrenetxea|1r3k
Nuno Tavares|1x2q
Ivan Cavaleiro|2q1p252j3m
Francis Lee|3l1u
Aristide Guarneri|080q0x013h05
Thomas Dooley|292a
Armando Castellazzi|013h
John Bosman|2n2y3n2o
Issa Kaboré|2q1u2b
Samuel Lino|1k3r3a1l
Jackie Milburn|3l1z
Giacomo Bulgarelli|083h
Daniel Bravo|3i2i2h2j2l2g0d
Johnny Cardoso|1k1n
Panagiotis Tachtsidis|0e0i0z0b0j3003090f
Roberto de Assis Moreira|3c2s
Aleksandr Zavarov|3200
Luca Marrone|000n110f
Gianpiero Marini|013h0s1g
Rüdiger Abramczik|282t3j2a
Domingos da Guia|373r3c3a
Jean Vincent|3i2k
Tommy Docherty|1x2w1w
Franco Tancredi|3h020309
Haris Vučkić|1z2x
Oliver Norwood|251t
Alex McCarthy|3l23
Luis Islas|3q1k
Kiernan Dewsbury-Hall|1w2024
Miguel Gutiérrez|29051i
Thomas Helveg|01020c
Harald Nielsen|0801050a
James Tavernier|231z2x
Vid Belec|1c010a
Maryan Wisnieski|3i0a
Kees Rijvers|2p3n
Glen De Boeck|2y3o
Federico Peluso|073h00040n19
Mario Bertini|0m06013h
Joaquín Peiró|1k01033k09
Lucas Chevalier|2k2g
Heiðar Helguson|2526
Ilias Akhomach|1j1o
Lewis Hall|1w3l1z
Mika Godts|2n3o2g
Mateus Fernandes|3m2s1y22
Yankuba Minteh|2p1z
José Águas|2q3m
Alan Mullery|253l1y
Yvon Douis|3i2k2j
Marcelo Lipatín|0k2g
Mikael Ishak|1c0d
Renato Zaccarelli|0i3h090f
Feliciano Rivilla|1k3k
Michael Tarnat|273j1u
Jean-Paul Boëtius|362p3n
Isaac Hayden|1x1z
Rúben Vezo|301l
Wesley Hoedt|2y043n
Jørn Andersen|2d2e
Ezequiel Ponce|2k03
Andreas Görlitz|273j
Craig Moore|1z2x
Roy Beerens|3n2o
Éverton Santos|3c2g
Paulinho McLaren|2r39
Guga|3a39
Rafael Santos Borré|1k2e381o2b
Lukáš Haraslín|0d0n
Julio Alberto Moreno|1k1j3k
Wesley Moraes Ferreira da Silva|212z
Dejan Petković|3a1i391m350p
Omar El Kaddouri|0l0m051h09
Zetti|3r3b39
Fábio Alves Félix|3c39
Zlatan Muslimović|18071d0w0d0r0c
Gláucio|2p3a
Josef Martínez|3e09
Floyd Ayité|2m25
Giacomo Losi|0x3h03
Ânderson Lima|3b39
José Carlos Ferreira Filho|3c2r
Vitor Júnior|3c3439
André Cruz|3r3a02052s09
Nikos Ntampizas|241z30
Olivier Ntcham|2w0b1u
Cedric Itten|362b
Dino Sani|373r3c023b
Wilson Rodrigues Fonseca|3c0b
Francisco Jémez Martín|1p1s3k
Moestafa El Kabir|2n0e
Zvonimir Vukić|1k31
Daryl Murphy|2w1z
Ángel López|1n3k1o
Uroš Račić|351l
Rômulo Souza Orestes Caldeira|0l0600040f
Afriyie Acquah|0m0h0d0a09
Luis Sinisterra|2p23
Carlos Lapetra|1s3k
Jean-Pierre Adams|3i2l2g
Kenny Sansom|1x203l1z26
Álvaro Fernández Llorente|1p2j1m3k
Ivo Iličević|2d3p
Flavio Roma|0g173h04022j0u0p
Michael Johnson|20241u
Claudio Beauvue|1p2i
Kōstas Stafylidīs|2925
Mariano Ferreira Filho|2m2t1m
Luis Amaranto Perea|1k37
Dario Knežević|3p0012
Ted Drake|1x3l
Stefano Okaka|2y0k0l253h160d030a14
Roberto Fernández Bonillo|1j3k1l1o
Ibrahim Ba|2m3i2h020r
Dejan Ljubicic|342a
Behrang Safari|2y36
Gai Assulin|1j1u
Reinhard Libuda|283j2a
Marco Caneira|2q2m013m0s2s1l
Germán Denis|3q070z050c
Hamer Bouazza|2526
Danny Koevermans|3n2o
Nicky Shorey|21253l
Luciano Galletti|3q1k05300d1s
Houssine Kharja|060b012g0u03112s19
Mark Bosnich|211w1t
Nicolás Fedor|2w1l
Seol Ki-hyeon|3g2y25
Darío Silva|0e1m3s
Tomislav Dujmović|3p341s
Mika Väyrynen|3d232o
Tom De Mul|2n3o1m
Eddie Lewis|253d23
Javier Portillo|2z061i
Tamás Hajnal|282a
Daniel Andersson|1f0k0g0h0p
Miroslav Karhan|1n2v2c
Matteo Brighi|07080l0g0m3h000d0r030n09
Rafał Wolski|0k06
Carl Valeri|010n1h19
David Batty|3l231z
Adolfo Pedernera|3q38
Bruno Zuculini|3q1u381l0f
Lautaro Acosta|371m
Marcelo Bordon|3r3b2a
Darren O'Dea|2w23
Pat Bonner|2w24
Herbert Kilpin|0102
Steven Vitória|2q2r
Guilherme Siqueira|1f1k2q01040c1l
Anthony Šerić|2v0l3p040d0f
Vedran Runje|2v3p2h
Ousmane Dabo|18073i01041u2j0d0v
Ilija Nestorovski|0h0c
Robert Acquafresca|07080e0b01091e
Khalilou Fadiga|2z01
Fabián Estoyanoff|3f1p3s1l
Albert Nađ|1n1p
Sammy Lee|3l1v
Phil Thompson|3l1v
Paul Merson|1x213l
Julio dos Santos|272c
Stefan Johansen|2w25
Denis Drăguș|1c0b
Fabián Carini|0e01003s
Francisco Yeste|1q30
Otman Bakkal|2p3n2o
Mike Williamson|1z26
Marcus Bent|2024
Giandomenico Mesto|0x0b3h050s0c
Paul Bosvelt|2p1u3n
Gaizka Toquero|1q1s1r
Rodolfo Rodríguez|392s3s
Grzegorz Rasiak|1y26
Joey Didulica|2n3p
Sascha Riether|253j2a2c
Mohammed Rabiu|0a0c
Sacha Kljestan|2y3d
Márton Fülöp|241u1y
Javier de Pedro|0r1r3k
Szabolcs Huszti|2e33
Arnold Mühren|2n1t3n
Manuel Bento|2q3m
Neil Webb|3l1t
Mbo Mpenza|2y3o2t2s
Dmitrij Chochlov|2o1r
Ezequiel Schelotto|070i0z0g013h0d0n2s
Luciano Figueroa|3q370b381o
Valentín Castellanos|0422
Luis Carniglia|372l
Carles Gil|211p1l
Carlos Alberto Peña|3q1i
José Ángel Crespo|21080w1m0f
Dion Dublin|212w3l241t
Wim Suurbier|2n2j3n2a
Dean Saunders|212q2t1v
Berry van Aerle|3n2o
Anfilogino Guarisi|3r3c3h04
Rubén Pérez del Mármol|1k1n1p09
Jean-Luc Ettori|3i2j
Anthony Modeste|2m282l
Pierre-Michel Lasogga|2d292a2c
Bruno Labbadia|2d273j2b
Lorenzo Minotti|0e0z3h0d091e
Giorgi Kinkladze|2n371u
Fábio Camilo de Brito|3c2s
Javi Puado|1s3k
Carlos Augusto|3r3c010o
Adrián Bernabé|1j1u
Jérémie Bréchet|2m3i012i2o1r
Antonio Angelillo|3q370b013h0203
Glenn Strömberg|072q
Gökhan Töre|2d2v1w22
Sebastiano Esposito|2y0k360e0m010a1h0p
Bernhard Klodt|3j2a
Miguel Ángel Alonso|1j1r3k
Alemão|071k3r053b
Ravel Morrison|041t22
Franco Foda|36293j
Rubinho|3c0b00120h090f
Ognjen Vranješ|2y35
Fernandão|3r2h3b
Jupp Kapellmann|273j
Änis Ben-Hatira|2d2e
Roberto Anzolin|073h000o0h0v
Marcin Bulka|2l2g
Gernot Rohr|272m
Giancarlo Bercellino|0l3h0004
Edgar Ié|1j2p2k
Ricardo Villa|3q1y
Miguel Ángel Brindisi|3q37
Gökhan Gönül|2v2u
Serginho Chulapa|3r3c3b39
Allan McGregor|2v2x
Jarrad Branthwaite|203l2o
Friaça|3r3b
José Roberto de Oliveira|2q3a2a
Miguel Ángel González Suárez|1i3k
Marquitos|1i3k
Luis Regueiro|1i3k
Eric Deflandre|3o2z2i
Josef Posipal|2d3j
Fritz Laband|2d3j2b
Oleksandr Karavajev|322u31
Matty James|241t
Steve Bould|1x3l
Daniel Carriço|3m1m2s
Stan Mortensen|1x3l
Destiny Udogie|3h1y0c0f
Hernán Medford|3417
Diego Tardelli|1n3r3a2o3b
Caner Erkin|2v2u2t01
Gerry Byrne|3l1v
Salif Keïta|2h2s1l
Ishak Belfodil|08012i120d
Shane Ferguson|1z2x
Sébastien Corchia|2q3i2k1m
Marco Cassetti|0q3h0j030c0f26
Caíco|3a39
Carlo Ceresoli|07080b013h00
Carlo Parola|3h04
Ken Sema|0c26
Dominique Dropsy|2m3i
Luigi Radice|3h020w1g
Yannick Stopyra|2m3i
Kenneth Vermeer|2n2z2p3n
Daniel Sanchez|2l2g
Rodrigo Mora|2r03
Ricardo van Rhijn|2n2z3n
Slavoljub Muslin|2k35
Sjarhej Karnilenka|3233
Hernán Pérez|301o
Isaiah Brown|1w23
Julio Hernán Rossi|3638
Manuel Velázquez|1i3k
Francesco Morini|3h000a
Ramón Grosso|1k1i3k
Maxime Lestienne|2z0b2o
Alessio Cragno|0l0e0o0a
Giovanni Sio|361r2c
Giuliano Sarti|06013h00
Robert Taylor|3e3d
Javi Navarro|1m3k1l
Nicola Leali|180l0z17150b00300r140f
Aleksandăr Tonev|212w15
Mario Genta|0l0b3h0014
Nigel Clough|3l1v1u
Hugo Henrique Assis do Nascimento|3c3a3b
Ben Godfrey|07203l
René Girard|2m3i
Carlos Carbonero|0z380a
Túlio Lustosa|3g3c
Rubén Olivera|1k0l060b000j0a3s
Edoardo Reja|1b0h1h
Charly Musonda|1n2w1w
Zoumana Camara|0m3i01232h2g
Nelson Vivas|3q1x370138
Santiago Ascacibar|3q370x
José Maria Rodrigues Alves|3r3c
Vladislav Radimov|1s33
Roberto Cabañas|372i
David Soria|1i1m
Ivan Kelava|340c
Luigi Meroni|0q0b3h09
Zé Castro|1k1p3m
Denis Odoi|2y3o2z25
Djimi Traoré|1v2h2j
István Nyers|1j0103
Ángel Lafita|1p1s
Antonio Puchades|3k1l
Aluísio Chaves Ribeiro Moraes Júnior|3239
Francisco Fernández Rodríguez|1j1m3k
Frode Grodås|1w2a1y
Mile Sterjovski|362k
Mathieu Bodmer|2k2i2l2g
Nikos Anastopoulos|1a30
Geert De Vlieger|2y3o2z1u
Nenad Bjelica|1n3p
Maxime Lopez|062h0n
Henry Onyekuru|202t30
Sambou Yatabaré|2j302b
Stéphane Demol|2y3o082r
Faiq Bolkiah|1x1w24
Luiz Felipe Ramos Marchi|1n3h042h0y
Han Kwang-song|0e0r
Francisco Javier Muñoz|1n1l
Sebastián Cristóforo|061m
Max Tonetto|080m3h0j020t030a
Miki Roqué|1n1v
Bakaye Traoré|0602
Jonathan Greening|251t
Gavin McCann|21203l
Ariel Garcé|3q38
Gianluca Curci|08030a11
Boubacar Sanogo|2d2b
Chris Killen|2w1u
Tümer Metin|2v2u
Mario Regueiro|3s1l
Adolfo Valencia|1k270t0s
Joseph-Désiré Job|2i2l
Danny Boffin|2y3o
Sebastián Leto|0i1v30
Nigel Winterburn|1x3l22
Iñaki Sáez|1q3k
Juanfran|2n2v1s3k1l
Unai Núñez|1q3k1l0f
Fábio Rochemback|1j3r2s
Ray Parlour|1x3l
Dorin Goian|0h2x14
Adékambi Olufadé|2k2l
Simon Elliott|253d
Nelson Cuevas|3839
Jörg Heinrich|28063j
Cyrille Regis|213l
Michael Gary Stevens|203l2x
Simone Verdi|0m020509
Joan José Nogués|1j1s3k
Alexander Baumjohann|272a
Cássio de Souza Soares|2t2a
Liam Miller|2w231t
Khouma el Babacar|06160w
Jiří Jarošík|2w1w1s
Cliff Bastin|1x3l
Vitorino Antunes|320j123m032s
Kees Kist|3n2g
Andrija Delibašić|2q1n1r
Ricardo López Felipe|1k1t3k
Tomasz Radzinski|2y2025
Vital' Kutuzaŭ|1a0k020d100a2s
Domingos Paciência|2r3m
Ilsinho|3r3b31
Erwin Hoffer|2e05
Marcelo Estigarribia|070g000a
Lorenzo Ariaudo|0e0m0b000n
Gonzalo Castro Irizábal|1r3s
Salvador González Marco|1p3k1l
Ederson|3r3a042i2l
Ivan Pelizzoli|070e3h0w130s031g0v
Michalis Kapsis|2m30
Everton Nogueira|3c2r3b
Alexandre Gallo|3c3b39
Roberto Severo|2m3m2s
Michael Agazzi|18070e0z0g17020n1g
Gabriel Calderón|3q1n2g
Marcelo Delgado|3q37
Sebastiano Rossi|0z0m3h020r
Luis Molowny|1i3k
Horst Szymaniak|0i3j01
Max Lorenz|3j2b
Steffen Freund|283j242a1y
Guillermo Barros Schelotto|3q37
Igor' Korneev|1j2p
Francisco Javier González|1p3k
Rodolfo Orlandini|3q370b2l
Marko Rehmer|2e3j
Lucien Muller|1j3i1i
Darío Rodríguez|2a3s
Aras Özbiliz|2n2v
Yacine Adli|2m06022g
Giampiero Pinzi|0l0g3h040w0c
Fernando Morena|373a3s1l
Hans Pflügler|273j
José Eulogio Gárate|1k3k
Eduardo Berizzo|3q2h38
Salih Uçan|0m2u03
Fernando Ricksen|3n2x33
Joan Segarra|1j3k
Gianni De Biasi|0l010h130t1e0v
Philippe Bergerôo|2m3i2k
Ronny Heberson Furtado de Araújo|3c2s
Igor' Šalimov|081701050c
Ruslan Niğmätullin|0y0f
Xabier Etxeita|1q3k
Ángel Rodríguez Díaz|1i1s
Antonio Rattín|3q37
Pietro Arcari|0x0b0205
Arif Erdem|2t1r
Anatolij Kon'kov|3231
Michele Canini|18070e0g0b0d
Iago Herrerín|1q1l
Karl Del'Haye|273j
Josep Martínez|1j0b012f3k
Ditmar Jakobs|2d3j
Martin Max|3j2a
Loris Benito|2q2m
Marco Sportiello|0706
Helmut Kremers|3j2a
Junior Messias|1c0b02
Gaston Taument|2y2q2p3n
Chris Woods|3l2x
Gary Bailey|3l1t
Constantin Gâlcă|1s1o
Francesco Antonioli|080z02160o100t030a
Juan Evaristo|3q37
George Eastham|1x3l1z
Des Walker|3l0a
Ljubomir Fejsa|2q30
Henrik Larsen|2110
Oleh Lužnyj|1x32
Heinz Kwiatkowski|283j2a
Giuliano Victor de Paula|3f3r3c2u3933
Salaheddine Bassir|3g1p2k
Giuseppe Dossena|080z3h0r0a090c
Morto l'ex calciatore argentino Roberto Perfumo|3q38
Jean-Marc Ferreri|2m3i2h
Sergio Floccari|07080b3h041d0d0n
David Stockdale|2524
Josip Radošević|3p05
Válber Costa|3r3c
Boris Živković|293p
Alan Kennedy|3l1v1z
Giovanni Lodetti|173h020a
Pedro Pasculli|3q0j
Tim Sherwood|3l1y26
Daniel Opare|2v2r1i
Matteo Ruggeri|21071k0y
Guido Masetti|3h030f
Pavel Srniček|0l1z22
Willy van der Kuijlen|3n2o
Gustavo Dezotti|3q0x04
Marcelo Trobbiani|3q371s
Ernesto Castano|3h001g0v
Jean-Jacques Marcel|3i2h
Sebastiano Nela|0b3h0503
Gert Verheyen|2y3o2z
Evann Guessand|212l
Raudnei Anversa Freire|1p2r
Almen Abdi|0c26
Beñat Turrientes|1r3k
Tom Bischof|273j
Valentín Carboni|3q0b012h0o
Héctor Fort|1j1r
Mikel González|1s1r
Ramón Osni Moreira Lage|3c3a
Jesús Garay|1q1j3k
René Vandereycken|2y3o2z0b
Levan Mch'edlidze|0m0h
Fernando Lucas Martins|3r0a31
Filip De Wilde|2y3o2s
Nico Van Kerckhoven|3o2a
Reginaldo Ferreira da Silva|060d111e
Piero Pasinati|0x3h021g
José Basualdo|3q37
José Araquistáin|1i1r3k
Josimar|3r3a1m
Karl-Heinz Körbel|2e3j
Emanuel Mammana|3q2i3833
Simone Scuffet|0e0q3h05140c
Antonio Maceda|1i3k
Nicolás López|030c0f
Carlos Fernández Luna|1p1r1m
Armando Izzo|1a0b0o05091g
Rubén Sobrino|1u1i1l
Fernando Chalana|2q2m3m
Tony Dorigo|211w3l2309
Mike Summerbee|3l1u
Jonjoe Kenny|2w202a
Karl Darlow|231z
Thomas Buffel|3o2p2x
Brandão|2h31
Alejandro Berenguer|1q09
Bartłomiej Drągowski|0m0614
Antônio Rinaldo Gonçalves|3r3b
Marvelous Nakamba|212z
Corentin Martins|2m1p3i
Josh Onomah|211y
Sheyi Ojo|251v2x
Marko Elsner|2l35
Almamy Touré|2e2j
Lucidio Sentimenti|3h000416090v
Andrea Consigli|070n
Lluís Carreras|1k1j
Marcel Augusto Ortolan|2q3b39
Zlatko Vujović|2m2l2g
Hugo Ibarra|3q372j2r
Eric Lichaj|2123
David Edward Martin|23241v22
José Fernando Fumagalli|3c39
Rodrigo Souto|3b39
Fabrício de Souza|3c3b
Raoul Lambert|3o2z
Nenad Tomović|0g060b0j35
Adam Ounas|2m052l
Mauricio Pineda|3q370e050c
José Carlos de Almeida|3r3b
Javier Manjarín|1p3k
Juan Antonio Señor|1i1s3k
Genar Andrinua|1q3k
Edvaldo Alves de Santa Rosa|3r3a
Jonas Eduardo Américo|3r3c39
Moderato Wisintainer|3r3a
Abel Braga|3r2g
Jelle Van Damme|2n2y3o3d2b
Erik Nevland|251t
Alberto Górriz|1r3k
Andy O'Brien|231z
Eraldo Pecci|08063h05090v
Derlis González Galeano|362q32
Kayke Rodrigues|3a39
Junior Malanda|2k2c
Ernesto Chevantón|070j2j1m3s
Edward Bosnar|3420
Pol Lirola|000n
Hasse Jeppson|070509
Alberto Bueno|2r1i
Mario Pizziolo|063h1219
Arnold Scholten|2n2p
Frédéric Veseli|1b0m1u1t0y
Jan Schlaudraff|273j
Ludovic Sané|2m2b
Valerio Fiori|0e0z0604020u
Abel Resino|1k3k
Rolando Bianchi|07080e041u0r0s09
Keirrison|1j2q0639
Enzo Zidane Fernández|001i3k
Rodrigo Possebon|1t390v
Pierre Kunde|1k30
Rubén Gracia|1k1p1s1o
Mauro Rosales|2n3q38
Adaílson Pereira Coelho|3c2c
Josemi|1v1o
Aldo Bobadilla|373c
Guglielmo Stendardo|070i00040j050r130y0a
Martin Petráš|0z0j1e1g
Rodolfo Arruabarrena|3q371o
Hossam Ghaly|3f2p1y
Ricardo Faty|290s03
Jimmy Bullard|2522
Meho Kodro|1j1r
Igor Budan|1f18070z3p0m0h0d0p
Giovanni Silva de Oliveira|3g1j3r3039
José Mari|1k1n021m3k1o
Trevor Sinclair|3l1u22
Antonio Donnarumma|0k0b050u
Eduard Sobol'|2z31
Szymon Żurkowski|0m06
Roberto Bonano|3q1j38
Laurent Robert|2q3i1z2g
Willy Aubameyang|1a28020o
Frank Richard George Lampard|3l22
Fabián Monzón|3q1n370i2i2l0c
Dorin Mateuț|0l1s0t
Luca Cigarini|07050d0a1m
Luis García Fernández|1i1s3k
Giuseppe Biava|070b040h
Alexander Zickler|273j
César Martín|1p3k
Miguel Reina|1k1j3k
Amdy Faye|232j1z2x
Lamine Diatta|2v2i2h1z
Antonio Alzamendi|383s
Jermaine Beckford|202324
Andrea Carnevale|1a0e0i3h05130t030c
Andreas Thom|292w3j
Bastian Oczipka|292e2a
Luca Bucci|0m3h050d0r0t09
Dadá Maravilha|3r3a
Pahiño|1p1i3k
Tony Sylva|2k2j
Oleh Kuznjecov|322x
Herbert Zimmermann|273j
Jonathan Cícero Moreira|010d39
Andy Goram|1t2x
Ola John|2d2q1p3n
Kyle Bartley|1x2x
Sammy McIlroy|1u1t
Anthony Stokes|1x2w
Aldo Maldera|08063h0203
Milan Biševac|042i2g35
Ivan Nielsen|2p2o
Víctor Sánchez del Amo|1n1p1i3k
Philipp Wollscheid|293j2c
Uli Stein|2d2e3j
Mauro Boselli|3q373c0b0h
Paolo Negro|080l3h0411
Jonathan Burkardt|2e3j
Dedê|283r
Alain Roche|2m3i2h2g1l
José Rodríguez Martínez|1p2t1i
Martí Ventolrà|1j1m3k
Lei Clijsters|3o2z
Nnamdi Oduamadi|0l1c0b0209
Rabbi Matondo|1u2a
Giancarlo Marocchi|083h00
Dany Nounkeu|2v2t
Tarik Oulida|2n1m
Lucas Beltrán|06381l
Carlos Aguilera|1k3k
Jonathan Rodríguez|2q1p3s
Hélder Costa|2q1p232j
Ivan Vargić|3p04
Norbert Eder|273j
Željko Matuš|3p34
José Pastoriza|3q2j
José Manuel Flores|1j0b
Henning Jensen|2n1i
Gastón Pereiro|0e0b2o193s
Konrad de la Fuente|1j2h30
Sacha Boey|272t
Alan Martin Smith|1x3l24
Gérard Janvion|3i2g
Matthias Herget|3j2a
Michael Frontzeck|3j1u
David Abraham|362e
Johnny Ekström|271n2e0m0t
Kurt Jara|2a1l
Miroslav Votava|1k283j2b
Oliver Reck|3j2a2b
Ray Houghton|21251v22
Salvador Ballesta|1k1m3k1l
Fritz Szepan|3j2a
Heiko Herrlich|29283j
Armando Picchi|013h121h
Caspar Memering|2d2m3j2a
Miran Pavlin|182r
John Collins|2w20252j
Stuart McCall|202x
John Connelly|3l1t
Marcos Aurélio|3c39
Alessandro Nunes Nascimento|2p3a
Branko Strupar|3o34
Nílton de Sordi|3r3b
Luís Oliveira|2y3o080e0i0q06170p
Benito Lorenzi|0l0m013h
Wim Rijsbergen|2p3n
Lido Vieri|013h09
Billy Sharp|3d23
Rolando Aarons|1z0f
Ernie Brandts|3n2o
Strahinja Eraković|3533
Falcão|3c3b39
Renato Olmi|0l0x013h00
Hennadij Lytovčenko|3230
Humberto Maschio|3q070806013h
Delvin Ndinga|2j30
Júnior Fernándes|2934
Francisco Aramburu|3r3a
Marcelo Ramos|3r3c2o3b
Giorgi Kochorashvili|1m2s
Stanley Menzo|2n2m3n2o
Stan Valckx|3n2o2s
Valdir Peres|3r3c3b
Fulvio Bernardini|013h0403
Marcos Leonardo|2n3g2q39
Ezio Pascutti|083h
Jonathan Hogg|2126
José Alexandre Alves Lindo|3b39
Gustavo Cuéllar|3g3a
Victor Kristiansen|0824
Nicolas Isimat-Mirin|2j2o
Rob Elliot|1z26
Thomas Smith|3l1v
Omari Hutchinson|1w02
Omar Colley|2v0a
Mario Gila Fuentes|04021i
Bryan Zaragoza|27033k
Marco Palestra|070e1w3h
Rob Friend|2e3d
Edinho|3r3a0c
Paweł Wszołek|0a0f
Geovany Quenda|1w2s
Luciano Castellini|3h0o0509
Pedro Manfredini|3q0l01030p
Giuseppe Savoldi|07083h05
Thierry Tusseau|2m3i
Pedro Suárez|3q37
Sidnei|2q1n2v1p
Mario Perazzolo|0l060b3h0w
Jorrit Hendrix|3n2o
Giannelli Imbula|2h2r1l
Lucas Lima|3r39
Antonio Čolak|0d2x14
Diego Rico|1s1r
Danilo Cataldi|1c04
Fernando Marçal|2q2i
Samuel Armenteros|2y2p
Jordan Amavi|212h2l
Marcel Tisserand|2j2c
Félix Sesúmaga|1q1j3k
Daniel García Carrillo|1q301r
Rúben Semedo|302r2s1o
Paulo Assunção|1k1p2r3b
Steve Hodge|213l231y26
Hrvoje Milić|3p1c060530
João Domingos Pinto|2r3m
Jo Inge Berget|2w0c
Ivor Broadis|3l1u1z
Giorgos Georgiadis|1z30
Kelvin Mateus de Oliveira|2r3b
Adama Traoré|2k2j
Jaume Doménech|1l1o
Ante Žanetić|2z3p
Mauro Arambarri|2m383s
Kenan Kodro|1q1s1r
Saidy Janko|2w1t
William Ayache|2m3i2h2l2g
Björn Engels|213o2z30
Ruud Vormer|2z2p
Patricio Gabarrón|1j04
Hugo Vieira|2q35
Pachín|1n1i3k
Adam Masina|080c26
Rodrigo Aguirre|0m0r0c
Jean-Kévin Augustin|232f2j2g
Sergio Gontán|1k0i
Joseba Llorente|1r1o
Sergi Canós|1j1v301l
Zoran Filipović|2q2z35
Djamel Belmadi|1u2h2g
Đoni Novak|2u30
Alberto Belsué|1s3k
Leonardo Cilaurren|1q383k
Leivinha|1k3r3b
Ali Lawgami|3g3f
Felipe Vizeu|3a0c
Zoran Mamić|293p34
Reinaldo Vicente Simão|3c2u
Uğur Boral|2v2u
Daniel Xuereb|3i2i2h2g
Geovanni Deiberson Maurício|1j2q3r1u
Charles Pickel|360x
James Brown|1t1y
Joel Camargo|3r2g39
Giovanni Stroppa|1a0l170b3h04020o0u0c
Maurice Norman|3l1y
Philippe Vercruysse|3g3f2m3i2h
Danny Wilson|1v2x
Jorge Bermúdez|2q3730
Attilio Giovannini|013h04
Alejandro Arribas|1p1m
Antonio Luna Rodríguez|211m140f
Roberto López Ufarte|1k1n1r3k
Jovane Cabral|302s
Dave Beasant|1w253l1z1y
Jlloyd Samuel|2122
Carlo Pinsoglio|001216130v
Brayan Perea|040r
Rodrigo Tiuí|392s
El Fardou Ben Nabouhane|3035
José Alberto Cañas|1n35
Damien Plessis|2i1v
Mike Phelan|3l1t
Juan Bautista Agüero|1i1m
Joe Mercer|1x203l
Ian Walker|3l241y
Nery Castillo|1u3031
Luis Jiménez|0z0601040d1922
Tabaré Viudez|0238
Davide Lanzafame|0k0l0i000h0d0r
Bruce Rioch|2120
Iván Sánchez-Rico Soto|1k1p1i
Ronald Waterreus|1u3n2o2x
José Luis Capón|1k3k
Frédéric Piquionne|3i2i2j22
Jure Balkovec|0k0m0f
Matuzalém|080l0b04050d0u1s310f
Paulo César Carpegiani|3r3a
Bernard Mendy|3i2g
Agustín Gaínza|1q3k
Boubakary Soumaré|242k1m
Emre Aşık|2v2u2t
David Weir|202x
Joe Bizera|0e3s
Michaël Ciani|2m3i3d042s
Rob Lee|3l1z22
Fernando Belluschi|3q0b302r38
Clément Chantôme|2m3i2g
Gaby Mudingayi|3o080z010409
David Connolly|2p242622
Avi Cohen|1v2x
Diego Gavilán|3a1z0c
Tomislav Butina|2z3p3430
Dražen Ladić|3p34
François Sterchele|3o2z
Volodymyr Jezers'kyj|3231
Igli Tare|080l04
Dorlan Pabón|1n0d3b1l
Steve Archibald|1j251y
Artur Jorge|2q2r3m
Tiago Djaló|002k2r
Jurgen Ekkelenkamp|2n0c
Franck Sauzée|073i2h2j
Marama Vahirua|2j2l
Jorge Otero|1k1n3k1l
Sergio Sánchez Ortega|1i1m
Bruno Peres|033b39
Samuele Longo|0e0x1p150b01160u1e0p0f0v
Leon Andreasen|252b
Pär Zetterberg|2y30
Angelo Sormani|18063h0205030a390v
Elias Mendes Trindade|1k3r3c3a2s
Sandro Puppo|010u030p
Dentinho|2v3c31
Francisco José Camarasa|3k1l
Cristiano Piccini|1n061214
Tim Flowers|3l241u
Giuseppe Furino|3h000h
Albano Bizzarri|3q0i0g0b04131i0c
Michael Chopra|1z26
Salva Sevilla|1n1p
Emiliano Velázquez|1k3s
Ramón Mutis|3q37
Salvatore Bagni|1a013h050r
Niclas Jensen|28251u2o
Nicolai Müller|2d3j
Roy Bentley|1w253l1z
Gonzalo Nicolás Martínez|3f3q38
Marco Sau|0e173h
Maicon Pereira Roque|2r3b
Dennis Diekmeier|2d2b
Jesús María Satrústegui|1r3k
Albert Brülls|0l3j16
Uwe Reinders|2m3j2b
Francesco Moriero|0e013h0j020503
Fatih Akyel|2u2t
Mehmet Ekici|272b
Bruno Giordano|18083h0405
Alfréd Schaffer|2d36272e
Antonello Cuccureddu|0l063h00
Júlio César da Silva|283r002b
Antonio Roma|3q37
Carlos Riolfo|0h3s
Roberto Miranda|3r3c3a
Manfred Burgsmüller|283j2b
Hans Bauer|273j
Patrick Ochs|272e2c
Günter Bernard|3j2b
Mark Hateley|3l23022j2x
Derlei|2q2r2s
Ryan Donk|1n2z2t
Günter Hermann|3j2b
Dieter Burdenski|3j2a2b
Norbert Nigbur|3j2a
Ivan Horvat|342e
José Carlos Bauer|3r3b
Sergio Brio|000j
Walter Schachner|1a0z1009
Humberto Coelho|2q2g3m
Fabián O'Neill|0e000r3s
Allan Clarke|253l2324
Ervin Skela|182e
Rui Jordão|2q3m1s2s
Paul-Georges Ntep|3i2c
Luigi De Agostini|013h000t0s0c0f
Alexandre Finazzi|3c3b
Pietro Paolo Virdis|0e3h000j020c
Fabio Cudicini|0l02030c
José Ángel Ziganda|1q3k
Celso Ayala|1k1n383b
Pedro Contreras|1n1i3k
Rob Witschge|2n2p3n
Pablo Forlán|3b3s
Kevin Sheedy|201v1z
Mohammed Abu|2e1u
Carlos Alberto Aguilera|0b093s
Mato Jajalo|3p0h11
Ron Greenwood|1w25
Marcos Alonso Peña|1k1j1i3k
Peter Broadbent|213l
Manuel Sanchís Martínez|1j1i3k
Soualiho Meïté|2k02
Attilio Lombardo|0x3h00040a
Lefter Küçükandonyadis|2u062l
David Wagner|2e2a
Sonny Kittel|2d2e
Felix Wiedwald|2e2b
Alberto Luiz de Souza|3c39
Souleymane Camara|2j2l
Albert Rust|3i2j
Mark Bunn|2124
Gordon McQueen|231t
Heriberto Herrera|1k3k
Fernando Cáceres|3q371s381l
Aleksandar Ignjovski|2e2b
Rinus Israël|2p3n
Jesús María Zamora|1r3k
Fernando Peyroteo|3m2s
Mamam Cherif Touré|2e2h
Rui Jorge|2r3m2s
Leonardo Ponzio|3q371s38
Viktor Čanov|3231
Marc Emmers|2y3o0r
Julio César Britos|1i3s
Carlo Annovazzi|1f073h02
Carlos Tapia|3q3738
Neeskens Kebano|252g
Jair Rosa Pinto|3r3a3b39
Juan Arza|1m3k
Luciano Re Cecconi|173h04
Bruno Chizzo|1f0m0b3h021g0c
Lajos Détári|1f082e0b30
Aitor Paredes|1q3k
Cristian Battocchio|0c26
Ansgar Knauff|282e
Carmelo Cedrún|1q3k
João Schmidt|073b
Mikel Agu|2z2r
Romano Fogli|080i3h0209
Cristian Volpato|030n
Giuseppe Zappella|1a0q020o
Delfí Geli|1k1j3k
Ike Shorunmu|362v
Cliff Jones|251y
François Remetter|2m3i
Giovanni Leoni|1v0w0d0a
Metin Oktay|2t0h
Sjaak Swart|2n3n
Dominique Colonna|3i2l
Dominique Baratelli|3i2l2g
Antônio Bento dos Santos|3g3b
Marek Koźmiński|1f0l0c
Jurij Vojnov|3233
Luciano Spinosi|0z3h0002030f
Fabricio Agosto Ramírez|1n2v1p25
Eduardo Pereira Rodrigues|3r32
Aaron Anselmino|371w
Tayfur Havutçu|2v2u
Pedro Fernández Sarmiento|1j2g
John Aston|3l1t
Wylan Cyprien|2l0d
Michel De Wolf|2y3o2h
Johan Walem|2y3o0i0d090c
Walter Casagrande|183r3c3a2r3b09
Ludo Coeck|2y183o01
Wim Anderiesen|2n3n
Mariano García Remón|1i3k
Hervin Ongenda|0g2g
Nenad Krstičić|080a35
Gino Cappello|083h020w
Fernando Cruz|2q2g3m
Aleksandar Pešić|0735
Álex Moreno|211j1n
Miha Zajc|0m2u0b
Federico Bonazzoli|0l010w0a
Edenílson Andrade dos Santos|3r3c0b0c
Joshua Brillante|0q0m06
Lucas Pratto|370b
Rudolf Kargus|2d3j
Willi Koslowski|3j2a
Franz Roth|273j
Ager Aketxe|1q1p1s
Ibrahim Amadou|2k1m
Domingos Duarte|1p2s
Leen Vente|2p3n
Unai López|1q1r
Harald Konopka|283j
Nikola Jakimovski|0k1b0q
Mërgim Vojvoda|0q090c
Ivan Provedel|0g0m160r100c
Lewis Morgan|2w3e
Junior Kabananga|3f2y
Reece Oxford|1y22
Gaëtan Englebert|3o2z
Gustavo Scarpa|303b
Anastasios Donis|002l0n
Grigoris Kastanos|0013
Bogdan Mychajličenko|2y323431
Roberto Ferreiro|3q38
Lee Martin|1t2x
Jerome Sinclair|1v26
Donato Gama da Silva|1k1p3k
Zé Elias|29083r3c0b013039
Guillaume Gillet|2y3o30
Nicolás Castillo|2z15
Zé Maria|3r3a010d0r
Pintado|3b39
Matthew Briggs|2526
Santiago Urquiaga|1q3k
Zoran Mirković|072u00
Luís Pereira|1k3r3c3a
Lucas Veríssimo|2q3r3c39
Cláudio Luiz Rodrigues Parise Leonel|3c33
Ignacio Eizaguirre|1r3k1l
Anthony Gardner|203l1y
Tente Sánchez|1j3k
Ramón de la Fuente|1q1k3k
Domilson Cordeiro dos Santos|0631
Léo Duarte|3a02
Élton Rodrigues Brandão|3f3c3a
Patrizio Sala|0z063h0o0d100a09
Giuseppe Moro|0k063h0w030a091e0f
Oreco|3r3c
Eduardo González Valiño|1k1p3k
Marcelinho|3r3a2h3b392c
Jean Petit|3i2j
Philippe Sandler|2y1u
Vital Borkelmans|3o2z
João Pedro|0e3h0h39
Santiago García|0h2b
Jair Marinho|3r3c
Borja González|211k1p1s
Alejandro Pozuelo|1n3e
Ardian Ismajli|0m1409
Panagiōtīs Retsos|29300f
Iulian Filipescu|1n2t
Abdoulay Diaby|2y2v2z2k2s
Éric Di Meco|3i2h2j
Caio Henrique|2n1k3r2j
Stephy Mavididi|1x00
Toni Doblas|1n051s
Giorgio Ghezzi|0b013h0216
Annibale Frossi|0k0q013h0w0c
Percy Tau|2y2z
Aarón Ñíguez|2x1l
Mark Uth|3j2a
José Luis Panizo|1q3k
Borja Viguera|1q1r
Max Grün|272c
Paolo Orlandoni|1f081701040u0s
Matt O'Riley|2w25
Carlos Martins|2q3m2s
Gustavo Munúa|1p063s
Sebastián Viera|3s1o
Michael John Ball|203l241u2o2x
François Van der Elst|2y3o22
Jorge Ribeiro|2q3m
Esteban Andrada|3q371s
Carlos Eduardo|3r3a
Bertrand Crasson|2y3o05
Antonio Chimenti|0e000j0o030y0c
Mariano González|3q010h2r
Mark Leonard Randall|1x18
Marco Padalino|0i0u0a0v
Alberto Zapater|0b1s2s
Koray Günter|282t0b0a0f
Edinaldo Gomes Pereira|082s0c
Gaetano D'Agostino|0k1b063h1d0h1303110c
Željko Brkić|0e110c
Michele Di Gregorio|01000o
Aitor Ocio|1q1m
Igor Gabilondo|1q1r
Stan Collymore|21253l241v
Valérien Ismaël|272b
Ayhan Akman|2v2t
Colin Hendry|1u2x
José Touré|2m3i2j
Jesús Dátolo|3q370530
Alcides Araújo Alves|2q1w2o392a
Phil Masinga|0k230y
Sebastián Battaglia|3q371o
David Fuster|301o
Alex Sandro da Silva|2d3r3a3b
Marco Ballotta|080l0z0104160d0t0s1e
Hannu Tihinen|2y22
Dominik Kohr|292e
Dario Dainelli|0l0g0m060b3h0j12160f
Edno|3c2o
Damià Abella|1j1n
Luís Eduardo Schmidt|1n3r3b
Júlio Sérgio|0j0339
Patrice Loko|3i2i2g
Elvir Bolić|2u2t35
Alan Curbishley|2122
Alex Pritchard|1y22
Friedel Lutz|2e3j
Paul Janes|2d2e3j
Andrea Cossu|0e3h0f
Ben Davies|1v2x
André Lerond|3i2i
Steve Marlet|3i252i2h2c
Igor' Simutenkov|080t
Moussa Maâzou|2m2j
Rubén Rochina|1j1s1l
Wilfried Hannes|3j2a
Andrzej Juskowiak|302s2c
Andy Gray|21202x
Mark Wright|3l1v
Luis García Postigo|1k1r
Markus Feulner|2728
Nicki Bille Nielsen|0s1o
Tomislav Ivković|342s35
Cyril Domoraud|2m012h022j
Carlos Humberto Paredes|2r0s2s
Enrique Romero|1n1p3k1l
Ivan Turina|3p34
Juan Marrero Pérez|1j1p1i3k1l
Mario Tokić|3p34
Evaristo de Macedo|1j3r3a1i
Ben Alnwick|23241y
Jean Djorkaeff|3i2i2h2g
Edu Dracena|3r3c2u3039
Waldemar de Brito|3r3a3b
Víctor Vázquez|1j2z3d
Kaio Jorge|0039
Gorka Elustondo|1q1r
Walter Junghans|29272a
Massimo Ficcadenti|1d090f
Dávid Strelec|0s14
Javairô Dilrosun|2p3n
Jaume Costa|1l1o
Tommaso Berni|060104130y0a1909
Jesse Joronen|0l25
Mounir Obbadi|2k2j2g0f
Akor Adams|1m0p
Ferdinand Coly|0d0r
Luis Hernández Rodríguez|241i
Maximiliano Moralez|3q07
Frank Sinclair|1w24
Michel Bibard|3i2g
Ottavio Bianchi|070l0e3h02051h
Lionello Manfredonia|3h000403
Pierre Issa|1w2h26
Tom Boyd|2w1w
Holger Hieronymus|2d3j
Zoltán Varga|2n28
Terem Moffi|2d2l2r
Michael Folorunsho|0e05
François Omam-Biyik|2h0a
Maurizio Gaudino|362e3j1u
Taylor Harwood-Bellis|2y3l1u
Giuseppe Galderisi|3h0004020w0f
Jacques Zoua|2d36
Wolfram Wuttke|2d3j2a
Gerhard Tremmel|272b
Matej Mitrović|2z3p
Walid Cheddira|1a0k150j050d0n
Serge Gakpé|070g0b2j
Tomo Šokota|2q3p342r
Marco Russ|2e2c
Don Howe|1x3l
Fernando Tissone|070a0c
Gianluigi Lentini|1f073h0209
Ulrich van Gobbel|2p2t3n
Pablo Bengoechea|1m3s
Túlio|3r3c
Patrick Suffo|3g1j
Louis Van Hege|3o02
Guillermo Gorostiza|1q3k1l
Ronny Rosenthal|2z1v1y26
Silvestre Igoa|1r3k1l
Bernard Casoni|3i2h
Aldo Donati|08013h03
Krunoslav Jurčić|3p340a09
Alan A'Court|3l1v
Miquel Soler|1k1j1i1s1m3k
Henk Groot|2n2p3n
Ezequiel Fernández|2937
Rodrigo Lima|2q39
Alfredo Rojas|3q1k1n3738
Javier Pinola|3q1k37
Kevin Campbell|1x2024
Juan Simón|3q372j
Turgay Şeren|2t38
Gonzalo Bergessio|3q2q0i1i0a
Matías Aguirregaray|0h3s
Sandro Cois|063h0u0a09
Diego Fuser|063h04020d0309
Mikel Lasa|1q1i1r3k
Titi Camara|1v2h22
Pedro María Artola|1j1r3k
Gino Pivatelli|083h02050f
Danilo Avelar|0e2a09
Natalio Perinetti|3q38
Eulogio Martínez|1k1j3k
Massimo Carrera|070k3h0005131e
Giorgio Ferrini|3h09
Bruno Mora|3h00020d0a
Mohamed-Ali Cho|2l1r
Marcus Gayle|2x26
James Lawrence|2n2y
Rômulo Borges Monteiro|3r3a
Anderson Roberto da Silva Luiz|2q3c
Laureano Sanabria Ruiz|1p1i
Fabio Miretti|2v0b3h00
Marquinhos|1x3b
Derek Kevan|1w3l1u
Daniel Ruiz-Bazán|1q3k
Wesley França|3r3a03
Alejo Véliz|1m1y
Miguel de las Cuevas|1k14
Claudio Sala|0b3h0o0509
Terry Yorath|231y
Theo de Jong|2p3n
Giorgio Scalvini|073h
Iván Fresneda|1i2s
Walter Meeuws|2n3o2z
Mouhamadou Dabo|2i1m
William Foulke|1w3l
Emre Çolak|1p2t
Ugo Ehiogu|213l232x
Egisto Pandolfini|0m06013h031h
Pim Doesburg|3n2o
Jacobo Ramón|0q1i
Deniz Gül|2t2r
Edmundo Piaggio|3q37
Paolo Barison|0b3h0205030a190p
Waldo Machado|3r1l
Julio Abbadie|0b3s
Víctor Espárrago|1m3s
Georges Bereta|3i2h
Thiago Pitarch|1k1i
Uroš Đurđević|300h
Riccardo Carapellese|0i0q0b3h0002141909
Luis Echeberría|1q3k
Kenneth Brylle|2y2z2h2o
Vicente Miera|1i3k
Michel Renquin|2y3o
Riza Durmisi|1n042l
Francesco Janich|07083h04
Ivano Blason|013h0w1g0f
Bálint Vécsei|080j
Josef de Souza Dias|3r2u2r3b
Giuseppe Wilson|3h04
Dirk Marcellis|3n2o
Samuel Gustafson|0r0f
Nick Viergever|2n3n
George McCartney|2322
Federico Mattiello|070g00
Giuseppe Casari|073h050w
Diego Rossi|2u3s
Phil Babb|1v2s
Mexer|2m2s
Pascal Cygan|1x2k1o
Alejandro Lembo|1n0d3s
Artur Moraes|2q0z0311
Juan Alonso Adelarpe|1i3k
Sergio Rodríguez García|1j1p
Luís Müller|3b39
Srđan Pecelj|1j35
Wilfrid Kaptoum|1j1n
Isaac Success|0c26
Russell Latapy|2r2x
Paul-José M'Poku|0e0g1y
Ramón Zabalo|1j3k
Paolo Conti|0k063h16030a0f
Giorgi Demet'radze|322p1r
Florian Lejeune|1u1o
Alberto Festa|2r3m
Leonel Vangioni|3q38
Sabin Merino|1q1p1s
Winston Parks|180c
Adalberto Peñaranda|0c26
Silvio Proto|2y3o0430
Florent Balmont|2k2i2l
Oriol Riera|1j1p
Ibrahima Mbaye|080112
Toni Lato|2o1l
Cristiano Lupatelli|080e0g060b0h0d03
Marcos Assunção|1n3r3a0339
Fabinho Santos|363a
Marlos Moreno|1p3a1u
Marcelo Saracchi|2t2f3s
Filip Benković|2w3p34240c
Jonathan Maidana|3q3738
Sylvain N'Diaye|2m2k2h2j
Comunardo Niccolai|0e3h0r
Pablo Paz|3q20
José Serrizuela|3q38
Peter Møller|252o
Leandro Cabrera|1k1c1s
Tomás Reñones|1k1j3k
Jack Harrison|231u
Eliseo Mouriño|3q37
Andrew Lonergan|2523
Mariano Trípodi|3739
Ramón Heredia|3q1k2g
Abdul Razak|1u22
Andrea Coda|0m120d130a0c
Luka Đorđević|0a33
Guillermo González del Río García|1m3k
Daniel Šarić|3p34
Elba de Pádua Lima|3r3c3b
Leonardo Astrada|3q38
Georges Heylens|2y3o
Sígfrid Gràcia|1j3k
Abdoulaye Ba|1p2u2r
Antonio Betancort|1p1i3k
Francisco López Alfaro|1m3k
François Bracci|2m3i2h
Marcel Artélésa|3i2h2j2l
Gerry Peyton|1w202522
Joseph Mermans|2y3o
João Justino Amaral dos Santos|3r3c39
Mario Magnozzi|3h1202
Wellington Nem|3r31
Simón Lecue|1n1i1s3k1l
Silvio Marić|3p341z2r
Romeu|3r3c
Dalbert Henrique|3a01
Josh Maja|2m25
Glenn Loovens|2w2p3n1s
Franco Zuculini|3q080b1s0f
Adrián Ortolá|1j1p
Éric Carrière|3i2i
Marcos do Nascimento Teixeira|2t1m
Andrea Pinamonti|0m0b01040n
Calvin Stengs|2p2l
Stefan Babović|2p1s
Francisco Montañés|1j1s
Pasieguito|3k1l
André Renato Soares Martins|303m2s
Jan Mlakar|060p
Óscar González Marcos|301s
Joseph-Antoine Bell|2m2h
Abdou Traoré|2m2l
Matthieu Chalmé|2m2k
Abdullah Ercan|2u2t
Matheus Dória|3r2h3b
Antti Niemi|252x
Mauro Esposito|0e0g3h13030c
Kubilay Türkyılmaz|080l2t
Corentin Jean|3e2j
Salomon Olembé|232h
Radostin Kišišev|2324
Adrie van Kraay|363n2o
Gavin Hoyte|1x26
Kerrea Gilbert|1x24
Michele Pazienza|08061700050t0c0v
Antonio Olmo|1j3k
Milan Đurić|180z0x1c0d
Nicolás Olivera|1m3s1l
Željko Čajkovski|342b
Ahmed Dokhi|3g3f
Greg Cunningham|241u
Jack Hobbs|241v
Rudi Assauer|282b
George Boateng|212p3n
Trevor Steven|203l2h2x
Anthony Mounier|07082i2l
Laurent Bonnart|2k2h2j
Mathías Cardacio|023s
Ustaritz Aldekoaotalora|1q1n
Manuele Blasi|063h000j050h0d0r1303
Stanley Nsoki|2l2g
Carlos Bueno|372g1r2s3s
Davide Di Gennaro|080e0b041202160w0h0s140v
Christian Obodo|060j0r090c
Paul Codrea|0k0b0h0r1109
Charlie Buchan|1x3l
Diego Klimowicz|282c
André Filipe Brás André|1p2r3m
Jamal Lewis|1z3b26
Marco André Zoro|2q1d0y
Matías Suárez|2y3q38
Araken|3r3a3b39
Giuseppe Baldo|3h04050w
Andreas Andersson|021z
Norbert Meier|3j2b
Francesco Bardi|0z0g150112
Haim Revivo|2u2t
Antonio Floro Flores|0g0b050r0a0n0c
Hrvoje Vejić|3p34
Daniele Baselli|0709
Ewerthon|283r3c1s
Brian Labone|203l
Srđan Lakić|2e2c
Përparim Hetemaj|1b0l0g0s
Khaled Aziz|3g3f
Francisco Rufete|1j3k1l
Juan Velasco Damas|1k1m3k
Aleandro Rosi|0g1c06150b04120d0r030n11
Marcelo Gonçalves|3r3a
Manfred Binz|280l2e3j
Sam Byram|2322
Francesco Guidolin|080p0f
Daniele Dessena|0e0d0a
Alan Peacock|3l23
Federico Cartabia|1p1l
Jajá|2p3a
Patrick Kisnorbo|2324
Doriva|3r2r0a3b
Rubén Paz|0b3s
Blaž Slišković|2h13
Roberto Tricella|08013h000f
Omero Tognon|3h02
Neco|3r3c
Pleun Strik|2p3n2o
Sebastián Riep|1j203038
Michael Zorc|283j
António Simões|2q3m
Christian Dalger|3i2j
José Guilherme Baldocchi|3r3c
Antonio Di Gennaro|0k063h0r0f
Mauricio Aros|3g2p
Alexandre Villaplane|3i2l
Mickaël Madar|1p203i2j2g
Alberto de la Bella|301r
Hipólito Rincón|1n1i3k
José Muguerza|1q3k
Bruno Gama|1p2r
Michael Konsel|030p
Paulo Rink|293j39
Lee Nguyen|3e2o
Erwin Kremers|3j2a
Sílvio Manuel Pereira|1k2q1p3m
George Armstrong|1x24
Arsenio Iglesias|1p1m
Massimo Maccarone|0m3h02160h0d0a11
Lee Sharpe|3l231t0a
Lisandro Ezequiel López|3q3701
Orlando Sá|252r3m
Clive Allen|1x2m1w3l1u1y22
Eyal Berkovic|2w1u22
Luke Garbutt|2025
Miguel Tendillo|1i3k1l
Vadis Odjidja-Ofoe|2d2y3o2z30
Ciriaco Errasti|1i3k
Stefan Klos|282x
José Luis Martí|1r1m
Steve McMahon|21203l1v1u
Roy Aitken|212w1z
Ivica Šurjak|2g1s0c
John Hansen|0004
Astrit Ajdarević|241v
Maik Taylor|2523
Lucas Bernardi|3q2h2j
Paul Parker|1w253l1t
Muzzy İzzet|1w24
Ryan Fredericks|251y22
José María Zárraga|1i3k
Ramón Calderé|1j1n3k
Francisco Farinós|013k1l1o
Bernard Bosquier|3i2h
Abdelilah Saber|052s09
Bent Christensen Arensøe|302a
Michelangelo Albertazzi|0812020f
Bobby Collins|2w2023
Borislav Cvetković|183435
Aldo Boffi|073h02
Marc Rieper|2w22
Claudio Husaín|3q050d38
Terry Cooper|3l23
Luca Caldirola|0l0z012b
Juan Carlos Lorenzo|1k37380a
Marinho Chagas|3r3b
Filippo Galli|0l02130t26
Juan Carlos Pérez López|1n1i1s
Oleksandr Hladkyj|3231
Edmundo Suárez|1q3k1l
Predrag Radosavljević|2035
Dario Hübner|1f0l0z0r0u
Georges Leekens|3o2z
Frankie Hejduk|293d
Martín Marculeta|1k1r3k
Gianni Guigou|0603111e3s
Nicolao Dumitru|0m12050s19
Flávio Campos|3a3b
Jan Furtok|2d2e
Ernesto Vidal|063s
Vladimir Vasilj|3p34
Bento|3f3r
Egil Østenstad|1u2x
Samuel Iling-Junior|210800
Carlo Mazzone|1803111h
Carmelo Simeone|3q37
Ikechi Anya|1m26
Lorenzo Lucca|2n050h100c
Dário Essugo|1w2s
Romain Alessandrini|3d2h
Bruno Berner|3624
Davor Jozić|0z14
Jardel Nivaldo Vieira|2q39
Ferran Jutglà|1j2z1l
Dominique Bathenay|3i2g
Jean Fernandez|2m2h
Jean-François Domergue|2m3i2k2i2h
Didier Couécou|2m3i2h2l
Vincent Guérin|3i2g
Markus Steinhöfer|36271n2e
Muhamed Mujić|2m34
Enrique Mateos|1n1i1m3k
Nico Claesen|3o1y
Nuno Capucho|2r3m2x2s
Mo Johnston|2w202x26
Warner Hahn|2n2y2p
Gabriel Moscardo|3c2g
Ted Ditchburn|3l1y
Léon Glovacki|3i2j
Jean-François Larios|1k3i2i2l
Jean-Marc Guillou|3i2l
Guillaume Bieganski|3i2k
Luizinho|3r2s
Igor' Kolyvanov|0817
Réver|3r3a2c
Paco Bienzobas|1r3k
Henk Fraser|2p3n
Julio Cardeñosa|1n3k
Luís Pedro Cavanda|0k3o0409
Raymond Kaelbel|3i2j
John de Wolf|2p3n
Ricardo Kishna|2n042k
Gabriel Boschilia|2j3b
Gerrie Mühren|2n1n3n
Giacomo Mari|070x3h000w0a
Gilberto Moraes Júnior|060f
Maarten Martens|2y3o
Paul Caligiuri|2d3d
Peter Van Der Heyden|3o2z2c
Sebastian De Maio|0l06150b
Andreas Reinke|2d2b
Aurelio Milani|0706013h0o0w0a1g
César Arzo Amposta|1s1o
Ionuț Nedelcearu|1c0h
Baptiste Santamaria|2l1l
Jakub Hromada|000a
Michael Robinson|1v1u
Mark Robins|241u1t
Martí Vergés|1j3k
Ludovico Bidoglio|3q37
Dirk Medved|3o2z
Robert Mounyet|3i2i
Agustín Rossi|3f37
Gabriel Silva|0b0c
Rafael Lesmes|1k1i3k
Willian Arão|3r3c2u3a39
Zlatan Bajramović|2e2a
Stan Bowles|3l1u
David Lombán|1j1l
Antonio Jiménez Sistachs|1k1j3k
Bryan Rabello|1p1i1m
Claudio Luiz Assuncao de Freitas|3a39
Roland Lamah|2y3o
Leonardo Rodríguez|3q07282h
Marc Valiente|1j1m
Eirik Bakke|2123
Craig Burley|2w1w
Alain Couriol|3i2j2g
Goran Đorović|1p35
Bjørn Tore Kvarme|1v1r
Ayrton Lucas Dantas de Medeiros|3r3a
Cláudio Caçapa|3r2i1z
Sebastián Losada|1k1i1m3k
Osvaldo Fattori|0l0q013h0a0v
Vicente Engonga|3k1l
Aloísio Pires Alves|1j3r2r
Stan Anderson|3l1z
João Batista da Silva|1a3r04
Thomas Eisfeld|1x25
Árpád Weisz|010w
Dániel Tőzsér|2t0b0d26
Marco Antônio de Mattos Filho|030c0f
Juan Manuel López|1k3k
Pedro Uralde|1q1k1p1r3k
Giuseppe Sabadini|180i3h020a
Leandro Remondini|3h040216050f
Emiliano Alfaro|043s
Francisco Villarroya|1p1i1s3k
Juan Sánchez Moreno|3k1l
Eduardo Roberto Stinghen|3r3c39
Diego Souza|2q3r3a
Antônio Lima dos Santos|3r39
Gabriel Alonso|1i3k
Carlos Germano|3r39
Peter Brabrook|1w3l22
Sergio Gori|0e013h000f0v
Georges Beaucourt|3i2k
Manuel Seoane|3q37
Daniel Prodan|1k1d2x
Josué Filipe Soares Pesqueira|2r3m
Didier Digard|1n2l2g
Ovie Ejaria|1v2x
Alexi Stival|3r39
Jesús Glaría Jordán|1k3k
Alfredo Ramos dos Santos|3r3a
Rafael Paz|1m3k
Giampaolo Menichelli|0l0e013h000d03
Alex Bruce|23241t
Jorge Cuenca|1j251o
Javier Paredes|1i1s
José Montiel|1b0s0c
Enrique Saura|3k1l
Youssef Chippo|3g2r
Erwin Vandendaele|2y3o2z
Charalampos Lykogiannīs|080e30
Abdeslam Ouaddou|2530
Brian McDermott|1x25
David Bellion|2m1t2l22
Agustín Sauto Arana|1q3k
Peter Luccin|1k2m2h2g1s
Gianmarco Zigoni|1a150b0j020o1h1e
Adaílton Martins Bolzan|080b2g0d0f
Nelson Rivas|011238
Jaime Graça|2q3m
Paul Dickov|1x23241u
Ardian Kozniku|3p34
Emanuel Gigliotti|3q37
Francesco Magnanelli|0g060d0n
Adrie Koster|3n2o
Francisco García Gómez|3k1l
Shefki Kuqi|251z
Antoine Cuissard|3i2l
Rildo|3r39
Pedro de Felipe|1i3k
Mirko Valdifiori|0z0m3h0405
Karim Saidi|2p0j
Hanno Balitsch|293j
Agostino Di Bartolomei|0z02030y0v
Ludovit Reis|2d2z
Willem Geubbels|2i2j
Rafael Marañón|1i3k
Alvin Martin|3l22
Bruno Cheyrou|2m3i2k1v2h
Carlo Nash|201u
Stefan Ishizaki|0b3d
Mate Bilić|3p1s
Bruno Cirillo|010j0s11
Rahman Rezaei|121d0r
Alessandro Rosina|0k0i0z3h0d11090f33
Fabián Canobbio|3s1l
Tobias Weis|2e3j
Gerd Strack|363j
Hans Cieslarczyk|283j
Abdullah Al-Hamdan|3g3f
Rudolf Gramlich|2e3j
Andrea Masiello|071a0k0b0011
Dalian Atkinson|212u1u1r
Vadim Demidov|2e1r
Joonas Kolkka|2p2o
Colin Calderwood|211y
André Bergdølmo|2n28
Josep Escolà|1j3k
André Felipe Ribeiro de Souza|2m3r3c3239
Stefano Sorrentino|0g00040h09
Mattias Asper|2v1r
Andrea Raggi|0k080m2j0h0a
Rolf Rüssmann|282z3j2a
Wallace Oliveira dos Santos|1w01
Jean Raphael Vanderlei Moreira|3r3b
Deivid de Souza|2m3c2u3a392s
José Augusto Torres|2q3m
Jonathan Pereira|1n1o
Jack Rowley|3l1t
Bernd Dreher|2927
Federico Barba|1b0g0m
Francisco Sousa dos Santos|3c3a39
Pontus Farnerud|2j2s
Ulrich Borowka|3j2b
Delio Toledo|1s0c
Saad Al-Harthi|3g3f
Massamasso Tchangai|3f1b0c
Michelangelo Rampulla|0z0x00
Giuseppe Pancaro|0e063h040209
Michael Schulz|283j2b
Frédéric Déhu|1j3i2h2g
Arnór Guðjohnsen|2y2m
Jelle Vossen|3o2z
Ruggiero Rizzitelli|270z3h0u0309
Juan Carlos Unzué|1j1m
Mariano Martín|1j3k
Fatih Tekke|2v33
Julio César Dely Valdés|0e2g
Coen Moulijn|2p3n
Marco Ruben|3q3732381o
José Luis Artetxe|1q3k
Valentin Mihăilă|070d
Reynald Pedros|3i2i2h050d
Marinho Peres|1j3r39
Jonathan Silva|3q37032s
Néstor Rossi|3q38
Antonio Mohamed|3q3706
Antonio Núñez|1p1v1i
Gonzalo de los Santos|1k3s1l
Franco Jara|3q2q30
Marià Gonzalvo|1j1s3k
Tanner Tessmann|2i0p
Reinhold Münzenberg|3j2b
Alexander Madlung|2e3j2c
Alexandre Czerniatynski|2y3o
Wolfgang Paul|283j
Manfred Manglitz|293j
Werner Krämer|2d3j
Fernando González Valenciaga|1q3k
José Perácio|3r3a
Alejandro Gálvez|1o2b
Nicola Amoruso|070q001d16050w0d0r0s0a1109
Jens Keller|2e2c
Norberto Bercique Gomes Betuncal|20060c
Anton Stach|3j23
Roland Wohlfarth|273j
Arnold Bruggink|3n2o
Rudolf Noack|2d3j
Damien Le Tallec|2835
Maurício dos Santos Nascimento|042s
Slobodan Komljenović|2e1s
Rudolf Bommer|2e3j
Dietmar Kühbauer|1r2c
Erland Johnsen|271w
Markus Schopp|2d0l
Roberto Solozábal|1k1n3k
Ugo Ferrante|063h0v
Joe Corrigan|3l1u
Garry Birtles|3l1t
Dwight Tiendalli|2n2p3n
Hervé Revelli|3i2l
Theo Janssen|2n3n
Peter van Vossen|2n2y2p3n2x
Tommy Lawton|1x1w203l
Bobô|3r3c
Tayfun Korkut|2v2u1r
Sergej Ovčinnikov|2q2r
Richard Gough|202x1y
Ivan Radovanović|07080g10
Carlos Alberto Gomes de Jesus|3r3c2r3b2b
Athanasios Petsos|29252b
Sjarhej Hurėnka|0d0u1s03
Manuel Sánchez Delgado|1k3k
Guy Lacombe|3i2k
Rui Barros|002h2j2r3m
Mustapha Dahleb|2l2g
David Rocastle|1x1w3l231u
Billy McKinlay|2524
Olivier Deschacht|2y3o
Gustavo Varela|2a3s
Francesco Caputo|0k0m0y11
Éder Ceccon|3b39
Ioan Lupescu|3g29
Anderson Bamba|292e3a
Mitchell Donald|2n35
Bernard Chiarelli|3i2k
Theo Snelders|3n2x
Bigode|3r3a
Claiton Fontoura dos Santos|3a39
Bram Nuytinck|2y0c
Patrick Vervoort|2y183o2m
Esteban Suárez|1k1m
José Ramos Delgado|3q3839
Lou Macari|2w1t
Delfín Benítez Cáceres|3q37
Youri Mulder|2n3n2a
Rubén Ayala|3q1k
Raimond van der Gouw|1t22
Eliseo Prado|3q38
Joaquim Rifé|1j3k
Jimmy Nicholl|1t2x
Javier Hernández Gutiérrez|1s1l
Yves Vanderhaeghe|2y3o
Igor Protti|0k04121d050t
Dario Krešić|293p
Julio Libonatti|3q0b3h09
Domingo Tarasconi|3q37
Fernando Gómez|3k1l
Juanele|1s3k
Josep Gonzalvo|1j1s3k
Laurie Hughes|3l1v
José Carlos da Costa Araújo|3r3a
Luciano Becchio|1j3723
Davor Vugrinec|070i3p340j
Natan Bernardo de Souza|1n3a05
Luther Blissett|3l0226
Marvin Sordell|2526
Francesco Lodi|180i0m150b0d0c0v
Piet Wildschut|3n2o
Jozo Šimunović|2w34
Alberto Cerri|000d0r130f
Nico Serrano|1q1o
Trevor Cherry|3l23
Ken Armstrong|1w3l
Eladio Silvestre|1j3k
Vincenzo Italiano|0g0b0w0r0f
Henry Cockburn|3l1t
Malcolm Macdonald|1x253l1z
Malick Fofana|3o2i
Quilindschy Hartman|2p3n
Willy Kambwala|1t1o
Adrian Knup|362t
Apostolos Vellios|1820
Gérard Soler|2m3i2k2j
Norberto Menéndez|3q3738
Dick van Dijk|2n2l3n
Nicolás Spolli|0i0g03
Edmondo Fabbri|070l010d0a
Julio Musimessi|3q37
Carlos Manuel|2q3m2s
Sven Vermant|3o2z2a
Jorge Bolaño|0j160d0a
Matías Delgado|362v38
Younousse Sankharé|2m2k2g
Jaime Pacheco|2r3m2s
François Bourbotte|3i2k
Ermindo Onega|3q38
Olivier Rouyer|3i2i
Sergen Yalçın|2v2u2t
Jorge Toro|160a0f
Ermes Muccinelli|0q3h0004
Stefano Eranio|0b3h02
Jean Dockx|2y3o
Julien Cools|3o2z
Oswaldo Silva|3r3c
José Diego Álvarez|1r3k
Mehdi Ben Slimane|3f2h
Roberto Muzzi|0e040w1003090c
José Seguer|1j1n3k
Sanjin Prcić|0r09
Carlo Biagi|3h0510
Fidel Uriarte|1q3k
Franco Brienza|1807080z173h0h0r0s11
Franky Vandendriessche|3o2z
Matías Nahuel Leiva|1j1n301o
Wallace Fortuna dos Santos|042j
Saša Zdjelar|3033
Achraf Lazaar|1b1z0h
Gianluca Caprari|0113030y0a
Paolo Castellini|1n0l0x120d030a09
Pierluigi Cera|0e0z3h0f
Raúl Rodríguez Navas|1r1m
Marius Žaliūkas|232x
Malky Mackay|2w2622
Armin Hodžić|341v
Jonathan Rodríguez Menéndez|1j04
Erik Palmer-Brown|1u2r
Javier Ambrois|373s
José Augusto de Almeida|2q3m
Cyril Théréau|2y0g060c
Béla Sárosi|0k082r1s
Jens Toornstra|2p3n
K'akhaber Tskhadadze|2e1u
José Oscar Herrera|070e3s
Naci Erdem|2u2t
Daniele Verde|1513030f
Roberto Colombo|080e020o050w1g
Rok Štraus|0l011d0y
Onel Hernández|2b2c
Stéphane Bruey|3i2i2j
Simon Dawkins|211y
Terry Fenwick|3l241y
Hishām Būsherwān|3f2k
Sjef van Run|3n2o
Juan Cruz Sol|1i3k1l
Antonio Biosca|1n3k
Trevor Ford|212o
Liam Bridcutt|1w2326
Ronaël Pierre-Gabriel|342j
Leo Van Der Elst|3o2z
Josh Cullen|2y22
Ruben Schaken|2p3n
Miguel Alfonso Herrero|1p1l
Hugo de León|3c38393s
Puck van Heel|2p3n
Daniele Gastaldello|080l0g1c3h000w0a11
Diego Valeri|3q2r
Frédéric Née|3i2i
Gilbert Van Binst|2y3o2z
Neil Sullivan|1w231y
Juan Mujica|2k3s
Giovanni Giacomazzi|0x013h0w0a
Fulvio Nesti|06013h1h
Lucas Perri|3r232i3b09
Zeffiro Furiassi|063h04
Eddie McGoldrick|1x1u
Rodrigo Tabata|2v39
Espen Baardsen|201y26
Píndaro|3r3a
Vicente Guillot|3k1l
Vitalij Chmel'nyc'kyj|3231
Sergio Berti|3q370d1s38
Fanīs Katergiannakīs|0e301m
Rolland Courbis|2h2j30
Rúben Vinagre|2j30
Alan McLoughlin|211t
Xoán Acuña Naya|1p3k
Ionuț Andrei Radu|1a0x0b010d0p
Gilberto Alves|3r3c
Salvador García|1j1s3k
Enrique Wolff|3q1i38
José Sacía|373s
Alcindo Martha de Freitas|3r39
Josip Weber|2y3o3p
Mengálvio|3r39
Hernán Díaz|3q38
Ilija Pantelić|2h2g
Jorge Pulido|1k1i
Gerry Armstrong|1y26
Zezé Procópio|3r3b
Roberto Emílio da Cunha|3r3a
Guillermo Eizaguirre|1m3k
Andi Zeqiri|3600
Kevin Hofland|2p3n2o2c
Marius Marin|100n
Sjaak Troost|2p3n
Matheus Jesus|3c39
Myziane Maolida|2i2l
Leonardo Santiago|2n2p
Abdisalam Ibrahim|1u30
Carlos Eduardo Ventura|2q2r
Nicolas Maurice-Belay|2m2j
Bernd Nickel|2e3j
Esteban Vigo|1j3k
Arthur Berry|20253l1v
Mariano Arrate|1r3k
Pablo Insua|1p2a
Oussama Tannane|2n3n
Aco Stojkov|0114
Massimo Taibi|18070q3h1t020u0s090p
Jan-Niklas Beste|2q282b
Jacques Abardonado|2h2l
Marin Leovac|3p34
Sunday Stephen Obayan|1n1l
Ernest Schultz|3i2i
David Jack|1x3l
Adão Nunes Dornelles|3r3a
Marco Rossi|0l2e0u0a09
Tore Reginiussen|0j2a
Jérémy Pied|2i2l
Marcel Aubour|3i2i2l
Sergio Bernardo Almirón|0k0i0m06002j0c0f
Santiago Vergini|3q0f
Fleury Di Nallo|3i2i
Jordan Teze|2j3n2o
José Perdomo|1n0b3s
Paul Baysse|2m2l
Amaury Bischoff|1x2b
Roberto Martínez Rípodas|1q3k
Hamed Junior Traorè|0b2h
Emílson Cribari|0m04052x110c
Haruna Babangida|2n1j30
Kiki Musampa|2n1k2m1u
Sergio Pellissier|0g3h001h
Giuseppe Sculli|0l0g1c0b00041d1613
Michel Morganella|360h
Jamie O'Hara|1x251y
Evander Sno|2n2w2p
Francesco Tavano|1a0m061210031l
Gary Ablett|201v
Alejandro Faurlín|0h38
Franck Jurietti|2m3i2i2h2j
André Strappe|3i2k
Werner Olk|273j
Mauro Formica|3q0h
José Sand|3q1p38
Juvenal|3r3a
Fernando Menegazzo|2m3r2z0i11
Julinho|3r06
Said Husejinović|342b
Mario David|3h1202030a0v
Fabiano Eller|1k3r3a39
Patricio Yáñez|1n1s
Eugenio Corini|0l0g00050h0u0a090f
Aki Schmidt|283j
Franck Songo'o|1j1p1s1r
Andy Townsend|211w
John Sheridan|231u
Richard Stearman|2524
Fabiano Ribeiro de Freitas|2u2r3b
Bobo Baldé|2w2h
Massimo Donati|070k2w1d020h0d0a090f
Paulo Santos|2q2r3m
Vratislav Greško|29010d
Goran Bunjevčević|351y
Diogo Figueiras|0b301m
Sinan Bolat|2z2t2r
Juan Zambudio Velasco|1j3k
Michael Thomas Turner|2501
Yasin Öztekin|282t
Omar Corbatta|3q37
Allan Nielsen|271y26
Javi Moreno|1k1j021s3k
Klaus Berggreen|100309
David Di Michele|0g173h0j0h0s0y090c22
Jürgen Kurbjuhn|2d3j
Jurandir de Freitas|3r3c3b
Jakob Streitle|273j
Ante Vukušić|3p13
Kevin Behrens|3j2c
Giuseppe Iachini|180q060h0p0f
Tim Hoogland|252a
Eloy Olaya|3k1l
Nestor Combin|3i002i0209
Ivica Mornar|2y3p2e1m
Lorenzo Crisetig|080e1c010d14
Alessandro Lucarelli|0l060b120h0d0u0s11
Jherson Vergara|1a0e12020d
Renzo Saravia|3q2r
Rubén Botta|0g0112
Fernando Muñoz|1j1i1m3k
Cédric Makiadi|2b2c
Johan Devrindt|2y3o2z2o
Carlos Roberto Gallo|3r3c
Ludwig Goldbrunner|273j
Vladislao Cap|3q38
Mal Donaghy|1w1t
Peter Nogly|2d3j
Peter Dietrich|3j2b
Heinz Hornig|3j2a
Delron Buckley|3628
Peter Hoekstra|2n3n2o
Borja Sainz|1q2r1s
Kévin Malcuit|2j05
Lorenzo Colombo|0b02
Martin Wagner|3j2c
Kerry Dixon|1w3l26
Modibo Diakité|0e1p061504130a
Mathias Ranégie|0c26
Fabian Giefer|292a
Collins John|25243n26
Mame Thiam|1a0m2u0100
Jacky Munaron|2y3o
Marc Hottiger|201z
Dante López|1c0b
Alberto Bigon|18170402050w1h0v
Hans Jakob|273j
Francisco Pedro Manuel Sá|3q3738
Innocent Emeghara|1211
Bjarne Goldbæk|1w252a
Jes Høgh|1w2u
Nicola Murru|0e0a
Nicolás Navarro|0538
Dimas Teixeira|2q2u002h3m2s
José Moreira|2q3m
Dave van den Bergh|2n3n
Peter Storey|1x253l
Pablo Thiam|272c
Gilles Grimandi|1x2j
Henrique Sereno|2r3m
Jobi McAnuff|2622
Bruno N'Gotty|3i242i2h022g0p
Davide Biondini|18070e0z0b3h0s0n0v
Mariano Pavone|3q1n3738
David Cobeño|1i1m
Gonzalo Sorondo|013s
Gordon Durie|1w2x1y
Logan Bailly|3o2w
Tomáš Řepka|0622
Nicola Ventola|070k08013h1109
Ivan Bošnjak|3p34
Björn Vleminckx|3o2z
José Luís Vidigal|12053m2s0c
Paulo André Rodrigues de Oliveira|3m2s
Sean Davis|251y
Lee Peltier|23241v
Colin Todd|203l
Bennie Muller|2n3n
Ronald Vargas|2y2z
John van den Brom|2n3n
Diego Rodríguez Fernández|1n1m3k
Rogelio Domínguez|3q3a1i38
Dubravko Pavličić|3p34
Diego Biseswar|2n2p
Richarlyson|3r3b
Bobby Smith|1w3l1y
Joe Royle|203l1u
Steve Foster|213l
Boukary Dramé|070g2g1r
Imanol Alguacil|1r1o
Kacper Urbański|080o
Nikola Jurčević|3p34
Victor Andrade|2q39
Bernabé Ferreyra|3q38
Simon Grayson|212324
Martín Pando|3q38
Serdar Aziz|2u2t
Francis Jeffers|1x203l2x
Luis Ibáñez|373435
Dany Verlinden|3o2z
Moacyr Claudino Pinto|3r3a38
Juan Barbas|3q0j1s
Daniel García Lara|1j301i1s3k
Manuel Sarabia|1q3k
Joel Antônio Martins|3r3a1l
Ljubinko Drulović|2q2r
Urko Rafael Pardo|1j30
Pep Chavarría|1w1s
Caleb Wiley|1w26
Gary Gillespie|2w1v
José Vicente Train|1p1i3k
Lior Refaelov|2y2z
Milton Viera|37303s
Héctor Puricelli|083h02
Federico Vairo|3q38
Gerry Hitchens|21070e3l0109
Alberto Mario González|3q37
Joseph Akpala|2z2b
Bruno Fernandes de Souza|3c3a
Marlon King|2326
John Goodall|3l26
Carlton Palmer|3l2326
Márkó Futács|242b
Umberto Colombo|073h000o0f
Diego Sinagra|0b05
Georges Carnus|3i2h
Konstantinos Koulierakis|032c
Gian Pietro Marchetti|073h00
Álex Valle|2w0q
Thierno Barry|36201o
Miloš Šestić|3035
Luca Fusi|0q3h00050a09
Cristian Baroni|3c2u3a
Xavier Torres Buigues|1j1n
Nicolás Bertolo|3q370h1s38
Jonathan Rowe|07082h
Alan McInally|21272w
David Johnson|203l1v1u
Emilio Caprile|070q0b3h0004
John Hollins|1x1w3l
Eddie Baily|3l1y
Jules Vandooren|3i2k
Oscar Heisserer|3i2i
Stefano Denswil|2n2z
Michael Brown|25231u1y
Josico|2u1o
Diamantino Miranda|2q3m
René Verheyen|3o2z
Gerard Plessers|2d3o
Ioan Sabău|0l2p0t
Nii Lamptey|2y212o0p
Jimmy Rimmer|1x213l1t
Johan Boskamp|2p3n
Marc Berdoll|3i2h
Simon Tahamata|2n2p3n
Juan Francisco Moreno Fuertes|1n1p1i26
Laurent Fournier|2m3i2i2h2g
Gianfranco Leoncini|073h00
Vicente Asensi|3k1l
Patricio Hernández|3q183809
Ali Benarbia|2m1u2j2g
Roberto Porta|013h3s
Jaime Lazcano|1k1i3k
Sergio Cervato|063h001h
Fabrizio Poletti|0e3h0a09
Frédéric Herpoel|2y3o
Francisco Javier Álvarez Uría|1i3k
Renato Cesarini|3q3h0038
Shaun Goater|1u1t
Renzo De Vecchi|0l0b3h02
Joseíto|1i3k
Albert Guðmundsson|1x022l2x
Martin Valjent|0g19
Francesc Rodríguez|1j3k
Davy Roef|2y1p
Gino Rossetti|3h051409
Ryder Matos|060c0f
Mbaye Diagne|2z2t00
Jean-Claude Piumi|3i2j
Ignacio Scocco|3q38
Kelvin Leerdam|2p3e3d
Rubén Cano|1k3k
Julien Darui|3i2k
Koldo Aguirre|1q3k
Siniša Anđelković|18160h
Ivica Iliev|0b1d
Antonio Barreca|0e09
José Ángel Pozo|1u1i
Nick Marsman|2p3e
Vukašin Jovanović|3533
Cristo González|1i0c
Cristian Espinoza|371o
Stefan Simič|1c02
Habib Bamogo|2h2l
Alberto Grassi|07050d
André Moreira|211k
Jordi Figueras|1n2z1i
Nélson Pereira|3m2s
Isidoro San José|1i3k
Leonardo Bonatini Lohner Maia|3g00
Vykintas Slivka|180016
Chris Mavinga|3d1v2g
Dick Schoenaker|2n3n
Gino Peruzzi|3q370i
Mike Verstraeten|2y3o
Pascal Plovie|3o2z
Luis María López Rekarte|1j1p1r3k
Paul Freier|293j
Jeremy Dudziak|2d28
Kléber Giacomazzi de Souza Freitas|3r323b
Enrico Rivolta|0q013h0205
Guido Vincenzi|013h0t0a
Guilherme dos Santos Torres|3c1p300c
Augusto Magli|08063h030c
Santiago Colombatto|0e0r0f
Pier Luigi Pizzaballa|073h02030f
André Filipe Bernardes Santos|1p3m2s
Luigi Simoni|0l060b000509
Artur Ioniță|1b0e16101g0f
Germano de Figueiredo|2q3m
Ertuğrul Sağlam|2v2u
Eduardo Costa|2m3r2h2j3b
Ânderson Miguel da Silva|0e140f
Rodrigo Ríos Lozano|1j1s1m
Amleto Frignani|0b3h020t0c
Diego Polenta|0k0b3d
Giorgio Puia|3h091g0v
Carlo Mattrel|1f0e3h000h1h
Spartaco Landini|013h050h
José Manuel Casado|1j1m
Jean-François De Sart|2y3o
Marijan Mrmić|2v3p
Hector Goetinck|3o2z
Heitor Canalli|3r3a09
Ton Pronk|2n3n
Ferdinand Adams|2y3o
Federico Santander|080s
Juan Santisteban|1n1i3k0p
Júlio César Santos Correa|2q02301i1r
Marcelino Pérez|1k3k
Jordi Ferrón|1j1s
José Carlos da Silva José|3m2s
Eddy Pieters Graafland|2n2p3n
Gerónimo Barbadillo|1a0c
Edmond Baraffe|3i2k
Albert Quixall|3l1t
Silva Batuta|1j3r3c3a3b39
Carlo Galli|0b3h04020h030c
Aluísio Francisco da Luz|3r3c3a
Alberto Gallardo|0e02
Adam Clayton|231u
Roderick Miranda|2q1p30
José Ufarte|1k3c3a3k
Viktor Zvjagincev|3231
Marco D'Alessandro|070k0z0412030c0f
Massimo Bruno|2y2f
Francisco Jesuíno Avanzi|3r3b39
Ernesto Albarracín|3q38
José María Belauste|1q3k
Arcadio López|3q373a
Jean Thissen|2y3o
Peter Doherty|1u1t
Landry Bonnefoi|001d
Thomas Heurtaux|0c0f
Nigel Spink|213l22
Jacob Rasmussen|0m2a
Olimpiu Moruțan|2t10
David Okereke|2z0x14
Vítor Hugo Gomes Passos|01302r
Néstor Fabbri|3q37
Alejandro Mancuso|3q373a
Natxo Insa|1s1l1o
André Dias|3r3a043b
Valentin Eysseric|062j2l
Piero Pastore|3h0004020w0r03
Hadi Sacko|2m23
José María Peña|1i3k
Klaus Wunder|273j2b
Maxime Le Marchand|252l
Luis Otero|1p3k
Paolo Vanoli|08063h0d2x0p0f0v
Saul Malatrasi|06013h02031h
Benjamin Siegrist|212w0b
Antonio López Habas|1k1m
Víctor Benítez|37011d02030p
Steven Caldwell|231z
Jorge Andrés Martínez|0i0z00113s
Leandro Grimi|02112s
Fernando Serena|1i3k
Eneko Bóveda|1q1p
Noé Pamarot|2l1y
Adriano Pereira da Silva|072j0h
Víctor Unamuno|1q1n
Ivo Pinto|342r
Oriol Busquets|1j00
Adrián Escudero|1k3k
Dedé Vital|3r3a
Lucas Orbán|3q372m381l
Afonsinho|3r3a
Aníbal Tarabini|3q372j
Maurice Martens|2y3o
Rodrigo Battaglia|3q2s
Eustathios Taularidīs|1x2k
Zouhair Feddal|1n0h0d112s
Enzo Robotti|0l063h0003
Joaquin Vázquez|1p3k
Ludovic Butelle|2z2k1l
Juan Culio|1p2t1s
Vicente Sánchez|2a3s
Fabio Firmani|18080i0g040s0p0v
Moïse Brou Apanga|0l0r
Dejan Joveljić|2e3d35
Javier Camuñas|1p1i1o
Christian Manfredini|0g060b00040r
Salvatore Aronica|181c06001d050h0s
Víctor Rodríguez Romero|1j1s
Andrea Mandorlini|180701090c
Mourad Meghni|0804
Franco Costanzo|3q363038
Darío Conca|3a38
Keith Fahey|1x21
Ivan Tomečak|3p34
Timo Konietzka|283j
Dieter Eckstein|2e3j2a22
Hans Nowak|273j2a
Andrea Fortunato|0q0b3h0010
Andrea Gasbarroni|0b000o0h0d0a09
Aleksandar Pantić|351o
Luciano Zauri|070g063h04130a
Oleg Reabciuk|2y30
Antoine Sibierski|2k1u1z
Domenico Di Carlo|180q0j120h191e0v
Roberto Baronio|18070l0g063h040r0t0s0c0v
Wendel Geraldo Maurício e Silva|2m39
Kenneth Perez|2n2o
Goku Joan Ángel Román|1j1u1o
Kerim Frei|2v25
Diogo Correa de Oliveira|3a39
Jérémy Clément|2i2g2x
Jan Poortvliet|3n2o
Günther Herrmann|3j2a
Simone Del Nero|0l0z0m040h
Graham Rix|1x1w3l
Petar Krpan|3p2s
Angelo Colombo|1a0k020o0c
Massimo Gobbi|0e0g063h020d1e
Julio César de León|1a060b1d0d0s09
Alfred Kelbassa|283j
Christian Bassedas|3q1z
Davide Faraoni|010r0c26
Dennis Appiah|2y2j
Domagoj Antolić|3p34
Matthew Connolly|1x26
Joseph Alcazar|3i2k2h2l
Mustafa Doğan|2v2u3j
Rodrigues Neto|373r3a
Grégoire Defrel|0z170d030a0n
Borja López|1p2j
Steve Stone|213l23
Elvir Baljić|2u2t1i
Dino da Costa|1807063h00030f
João Virgínia|1x2q20
Willi Giesemann|2d273j2c
Alex Raphael Meschini|3r3c
Raphael Wolf|2d2b
Pasquale Foggia|180e1c0m3h04020w0s0y0a1e
Jesús Capitán|1n3k
Daniel Sjölund|1v22
Christian Riganò|0x0m061d1119
Juan Carlos Muñoz|3q38
Nelson Gutiérrez|04383s0f
Borja Fernández|1p1i
Kepa Blanco|1m22
Philippe Léonard|3o2p2j2l
Eduardo Acevedo|1p3s
Antonio Vojak|0m0b3h000405
Jean-Philippe Durand|2m3i2i2h
Tamagnini Manuel Gomes Baptista|2q3m
Eusebio Castigliano|3h1409
Gianluca Gaetano|0e0x05
Hans Dorfner|273j
Kemar Roofe|2y232x
Ardico Magnini|060b3h
Roberto Piccoli|070e0m0b0j140f
Daniel Bierofka|293j
Jens Todt|3j2b
Giulio Donati|29010j0w
Sigmund Haringer|273j
Ralf Falkenmayer|292e3j
Jonathan Cristaldo|3q08
Danilo Silva|323b
Pablo Alfaro|1k1j1s1m
Sergio Martínez|371p3s
Aleksandar Katai|3d3035
Ebrima Colley|070f
Horațiu Moldovan|1k0n
Hamza Rafia|0x0j13
David Mendes da Silva|2n3n
Arne Selmosson|04030c
Maurizio Ganz|1f070l06013h02160o0d0a0p
Luigi Sepe|0m06050d10
Vinícius Souza|3a2c
Glenn Roeder|1z2622
Georg Volkert|2d3j
Gary Mabbutt|3l1y
Richard Dutruel|1j3i2g
Pierre-Alain Frau|2k2i2g
Carlos Secretário|2r3m1i
Claudio Maldonado|3c2u3a3b39
Iriney|1n26
Guglielmo Gabetto|3h0009
Ibrahima Bakayoko|20122h1d
Pape Diakhaté|322i
Souleymane Youla|2y2v2k
César Aparecido Rodrigues|083r3c010412
Frank Farina|0k2z2k
Stephen Makinwa|070g0q0b04160h0t0s
Luca Rossettini|080e0g0w11
Nemanja Pejčinović|2l35
Harry Vos|2p2o
Alexis Rolín|370i
Necati Ateş|2t1r
Stipe Perica|1w0c
Roman Kosecki|1k2t
Christian Dailly|2x22
Timothée Pembele|2m2g
Lars Hirschfeld|241y
Alan Kardec|2q3b39
Giovanni Viola|0l0q3h00
Gaizka Garitano|1q1r
Marc Van Der Linden|2y3o
Héctor Núñez|3s1l
Adri van Male|2p3n
Aldo Campatelli|08013h
Virgilio Fossati|013h
Bobby Tambling|1w3l
Alan Patrick|3a3931
Yksel Osmanovski|0k2m09
Daniele Adani|180l0m06013h0416
Giorgi Chanturia|1j0f
Tiberio Guarente|07080i0g0m1m0f
Bülent Eken|2t0h0y
Enrique Fernández|1j3s
Johan de Kock|3n2a
Bryan Bergougnoux|0j2i
Florian Maurice|3i2i2h2g
Mariano Barbosa|381m1l1o
Pat Crerand|2w1t
Gordon Hodgson|213l231v
Lee Hendrie|213l24
Sergio Araujo|1j37
Mike Doyle|3l1u
Ezequiel Muñoz|370b0h0a
Jorge da Silva|1k383s
Vincenzo Fiorillo|0012130s0a14
Francesco Bolzoni|150b010h1114
Daniele Conti|0e03
Francesco Pisano|1a0e
Cristian Pasquato|080m000j12160w13091g0c
Francisco Molinero|1k1n
Justo Tejada|1j1i3k
Roberto Mouzo|3q37
Federico Magallanes|071i1m093s0p
Karl Aage Præst|0004
Roger García Junyent|2n1j1o
Paul Okon|2z0604230v26
Francisco Lombardo|3q3738
Diego Luis López|0e3s
Hughie Gallacher|1w1z
Josip Tadić|2934
Jacopo Sala|2d071w0a0f
José Leandro Ferreira|3r3a
Ernesto Figueiredo|3m2s
Manuel Olivares Lapeña|1n1i1s1r3k
Ruben Buriani|0z3h020o05031h
Perica Ognjenović|321i35
Fitz Hall|1z2622
Jonathan Bond|3d26
Marko Lazetić|0235
Santiago Castro|0803
Gabriel Appelt|00121314
Neilton|3b39
Kevin Stewart|1v1y
Fernando Forestieri|180k0m0b110c0v26
Samuel Mbangula|08002b
Julen Agirrezabala|1q1l
Cher Ndour|2q2v063h2g
Tommaso Baldanzi|0m0b03
David Sadler|3l1t
Bruno Garzena|3h0016050v
Célestin Oliver|3i2h
Laurie Scott|1x3l
Federico Piovaccari|0l010a1e1g
Maino Neri|0l013h0416
David Herd|1x1t
David McCreery|1t1z
Giuseppe Bellusci|180i0m230h
Derek Dougan|2124
El Chadaille Bitshiabu|2t2f2g
Eddie Hapgood|1x3l
Luigi De Canio|120y
Drissa Diakité|2l30
John Metgod|2p3n1i1y
Eric Brook|3l1u
Matthias Heidemann|3j2b
Edevaldo|3r2r
Graeme Rutjes|2y3n
Eddy Treijtel|2p3n
Gianfranco Bedin|013h120a
Stellan Nilsson|0b2h
Rodolfo Volk|0610031g
Jules Bocandé|2l2g
Joseph Bonnel|3i2h
Jacques Grimonpon|2m2k2i
Gunnar Andersson|2m2h
Ernest Libérati|3i2k2h
Jason Wilcox|3l2324
Yohan Mollo|252j33
Juan Seminario|1j061s2s
Pierre Sinibaldi|3i2i
François Heutte|3i2k
Federico Sacchi|3q37
Stefano Colantuono|181a0q15100s19
Rinaldo Martino|3q373h00
Giovanni Francini|0l0b3h050t09
Algisto Lorenzato|3r3c
Luciano Favero|1a001d0y0f
Héctor De Bourgoing|3q2m3i2l38
Ignacio Pérez Santamaría|1n1r
Thomas Nordahl|2y00
Luigi Cevenini|0q013h001d02
Vítor Damas|3m2s
Roland Varga|0l17
Claudio Olinto de Carvalho|3r0e0039
Ezio Loik|3h02090p
Eugenio Bersellini|0l0j0o
Florian Jozefzoon|2n2o
Boli Bolingoli-Mbombo|2z2w
Gary Andrew Stevens|3l1y
Sebastian Lletget|3d22
Christian Maicon Hening|2e2c
Costa Pereira|2q3m
Geovani Silva|083r
Benito Carbone|18210q01050d0s03090v
Hendrie Krüzen|3n2o
Zdeněk Zlámal|0k0c
Lorenzo Tonelli|0m050a
Joop Hiele|2p3n
Jackie Henderson|1x25
Paulo Isidoro|3r39
Thorstein Helstad|232j
Keith Newton|203l
Osvaldo Filho|3r3b
Patrick O'Connell|1n1t
Roberto Gomes Pedrosa|3r3b
Édgar Méndez|1n1i
Mohamed Fares|041h0f
Chris Ikonomidis|07040y
Nwankwo Obiorah|010w0d
Luigi Sartor|1f0b013h000w0d0t03190f0v
Hermínio de Brito|3r3c3a
Jean Castaneda|3i2h
Américo Lopes|2r3m
Wilson Eduardo|342s
Jorge Griffa|3q1k
Wilf McGuinness|3l1t
Rino Marchesi|07063h04
Pedro Cubilla|383s
Shane Lowry|2123
Eugenio Leal|1k3k
Francisco Antúnez|1n1m3k
Baudilio Jáuregui|383s
Sebastiano Luperto|0m0j05
Yves Herbet|2y3i
Pascal Olmeta|2i2h
Scott Wootton|231v1t
Francesco Rizzo|080e0z060b3h
Oceano da Cruz|3m1r2s
Guillermo Rodríguez|0z093s0f
Harry Lubse|3n2o
Juan Carlos Rodríguez|1k1j3k1l
Karl Aage Hansen|070i000a
Andrejs Štolcers|2531
Giulio Migliaccio|070k060h19
Benevenuto|3r3a
Kelechi Nwakali|1x2r
Giuseppe Pezzella|0h0c
Zvonko Bego|2927
Alessandro Melli|1f3h02160d0r0a
Marino Perani|07083h0w
Michail Sivakoŭ|0e0u
Rafael Romo|0c26
Ángel Arocha|1k1j3k
Bas Paauwe|2p3n
Américo Tesoriere|3q37
Diego Ifrán|1p1r
Darren Jackson|2w1z
Luís Mesquita de Oliveira|3r3b
Sebastião Miranda da Silva Filho|3r3c3b
César Ramírez|3a2s
Philippe Vande Walle|3o2z
Carlos Squeo|3q37
Stanislav Karasi|2k35
Bruno Pereirinha|042s
Juan Manuel Villa|1i1s1r3k
Ronaldo Guiaro|2q2v39
Brian Deane|2q3l232422
Terry Phelan|1w2025231u
Alfredo De Vincenzi|3q0138
Allenby Chilton|3l1v1t
Vanderlei Eustáquio de Oliveira|3r3c39
Giōrgos Efraim|1x2x
Édson Boaro|3r3c
César Maluco|3r3c3a39
Federico Sáiz|1m3k
Angelo da Costa|1f080a
Leonardo de Matos Cruz|3a2h
David Villabona|1q1r
Marko Vešović|143509
Fabio Daprelà|0l0g0h22
Antonio Sastre|3q3b
Pascal Renier|3o2z
Rui Campos|3r3b39
José Augusto Brandão|3r3c
Roberto Cravero|0z3h0409
Gilbert Bodart|3o2m0l
Antônio Dias dos Santos|3r3a
Landry Dimata|2y2c
Édouard Cissé|2v2h2j2g22
Toifilou Maoulida|2h2j
Earl Barrett|21203l1u
Michael Thomas|1x2q3l1v
Bruno Gènèsio|2i2l
Christopher Lenz|2e2f
Philip Zinckernagel|3026
Mohammed Tchité|2y2z
Adolph Joseph DeLaGarza|3e3d
Sven Kums|2y0c
José Milton Melgar|3738
Paulo Nunes|3f2q3r3c3a
Giovanni De Prà|0b3h
Jean-Christophe Thouvenel|2m3i
Iván Amaya|1k0c
Mady Camara|3003
Oscar Más|3q1i38
Franjo Wölfl|3p34
Nils Middelboe|1w1z
Abderrahmane Mahjoub|3i2l
Tony Cotte|203l2422
Ricardo Rojas|2q38
Adrian Heath|21201u
Fausto Rossi|0l000v
Iñigo Ruiz de Galarreta|1q1s
Joaquim Carvalho|3m2s
Luis Marín Sabater|1k1i3k
Basarab Panduru|2q2r
Andoni Gorosabel|1q1r
Sabino Barinaga|1n1i1r
Aitor López Rekarte|1r3k
Mathias Schober|2d2a
Vasco Regini|0z0m17050a
Mohamed Sarr|1f072t021e
Bernardo Romeo|2d3q
Leandro Rinaudo|0k0z0012050h0y110v
Sammy Traoré|2l2g
Luís Vinício|0801050v
Jürgen Säumel|0l09
Renato Civelli|2k2h2l
Tyrone Mears|1u2h22
André Chorda|2m3i2l
Marcel Domingo|1k1n3i2h2l
André Guy|3i2k2i
Antonio de Nigris|391o
Bruno Henrique Corsini|3c0h
Carlos Eduardo de Oliveira Alves|3g2l2r
Lasse Sobiech|2d28
Marcos Venâncio de Albuquerque|2g39
Nélson Marcos|2q1n0h3m
Ariza Makukula|2q3m1m
Wolfgang Peters|283j
François Modesto|0e162j30
Ángel Comizzo|3q38
Yannick Djaló|2q3m2s
Barry Hulshoff|2n3n
Rodrigo Fabri|1k3r3a1i3b392s
Jorge López Montaña|1s1l1o
Jaime Valdés|070k06010j0d2s2b
Stefano Borgonovo|0l0q063h02130c
Leo Wilden|293j
Fabrice Abriel|2h2l2g
Martin Chivers|3l1y
Rolf Feltscher|3d0w0d
Riccardo Sottil|0613
Kléber de Carvalho Corrêa|363r3c39
Guilherme Milhomem Gusmão|3c32
Ivica Križanac|3p33
Giuseppe Mascara|1a0i0b3h050h0r130y
Gustavo Nery|3r3c1s3b392b
Cristian Hidalgo|1j1p
Pablo Amo|1k1p1s
Miroslav Stević|282u
Hans Bongartz|3j2a
Ramón Guzmán|1j3k
Agostinho Fortes Filho|3r3a
Alfredo Mostarda|3r39
José Juncosa|1k3k
Gian Marco Ferrari|1c0d0a
Andrés Chávez|373b
Adrian Fein|2d27
José Varacka|3q38
Granddi N'Goyi|232g0h
Daniel Fox|2w20
Jack Butler|1x253l
Aldo Simoncini|0z16
Robert Navarro|1q1j2j1r
António Sousa|2r3m2s
Mario Been|2p3n10
Josip Mišić|34142s
Bruno Venturini|063h0a14
Karel Geraerts|3o2z
Martim Silveira|373r
Pekka Lagerblom|2f2b
Horst Blankenburg|2n2d
Dietmar Danner|3j2a
Evandro Goebel|2r35
Mario Abrante|1k1j1n1s
Hélder Cristóvão|2q1p1z2g3m
Horst Heldt|2e3j
Dean Shiels|1x2x
Larnell Cole|251t
Marios Ikonomou|0k080e0a1h
Kurt Welzl|301l
Fabiano Santacroce|0l0q050w0d19
Cristian Villagra|3q38
Mathias Abel|2d2a
Darío Pereyra|3a3b3s
Paul Robinson|2326
Leandro Somoza|3q1n371o
Camel Meriem|2m3i2h2j2l
Julien Rodriguez|2h2j2x
Aguibou Camara|2k30
Jeffrey Sarpong|2n1r
Nicky Hofs|2p3n
Luís Carlos Correia Pinto|2q1p
Walter Baseggio|2y3o1e
Igor Bubnjić|0l3p0c
Ralf de Souza Teles|3r3c
Moritz Volz|1x252a
Fernando Baiano|3c3a2c
Giuliano Giannichedda|3h0004120c
Carlo Zotti|18030a
Leandro Fernández|3q38
Ebert William Amâncio|3c3239
Bruno Vale|2r3m
Rosendo Hernández|1k1n1s3k
Radivoje Ognjanović|3635
John Veldman|2n3n2o
Johnny Carey|201v1u1t
Ayub Daud|1c00
Bert Konterman|2p3n2x
Roberto Inglese|0g0513
Heleno de Freitas|373r39
Emanuele Calaiò|0i0b1d050d1311141909
Wilfried Puis|2y3o2z
Andrea Seculin|1a0g06
António Oliveira|1n2r3m2s
Jacques Simon|2m3i
Maurizio Domizzi|180l04120216050a0c0p
Mario Zatelli|3i2h
Ryan Tunnicliffe|251t
Mickaël Tavares|2d25
Larrys Mabiala|2l2g
Gordon Cowans|210k3l
Roberto Insigne|1a1b15050d0r0s
Federico Agliardi|080l0z0w0h
Jon Toral|1x1j2x
Dino Toppmöller|2e1u
Miguel Vítor|2q24
Fábio César Montezine|1a053b0c
John Gregory|213l
Rui Fonte|1x2q252k2s
Roberto Aballay|0b38
Keith Curle|3l1u
Gustavo Méndez|0e093s0v
Jorge Barrios|303s
Salvador Artigas|1j2m1r
Nicola Pozzi|0z0g0m02050d130a110v
Leandro Greco|0k0x170b12300r0u10030f
Miguel Ángel García Pérez-Roldán|1i1s
Mozart Santos Batista Júnior|2m3a120s
Waldemar Victorino|0e3s
Ibson|083c3a2r39
Diogo Luis Santo|3a3039
Quique Álvarez|1j1o
Charlie Nicholas|1x2w
Tijani Belaïd|012o
Gerardo García|1i1r1l1o
David Belenguer|1n1i
Pedro Barbosa|2r3m2s
José Claramunt|3k1l
Juan Cazares|3839
Hrvoje Čale|3p342c
José Antonio Zaldúa|1j3k
Vicente Piera|1j3k
Bruno Versavel|2y3o0r
Ernesto Grillo|3q3702
Raúl Belén|3q1j
Darren Potter|201v
Tommy Wright|203l
Bruno Pesaola|0b3h053803
Valerio Bacigalupo|0b3h09
Charlie George|1x3l
Neil Ruddock|3l1v1y22
Can Bartu|2u06040p
Erwin Waldner|3j1h
Aldo Ballarin|3h091g0p
Youness Mokhtar|3f2o
Carlos Santos de Jesus|343b
Elvio Banchero|0k0b3h0d031h
Fernando Diniz|3c3a39
Joel Ekstrand|0c26
Telasco Segovia|3e0a
Walter Abbott|203l
Joe Spence|3l1t
César Ruminski|3i2k
Wesley Gassova|3f3c1r
Sergi Domínguez|1j34
César Palacios|251i
Davide Chiumiento|0011
Adriano Gabiru|3r2h
Luca Rigoni|0g0b0h0d0u0s0v
Francesco Gabriotti|3h04
Armando Segato|0e063h090c
Giovanni Marchese|0k0i0g0b0y091e
Daniel Candeias|2q2r
Arcadio Venturi|0l013h03
Antonio Janni|3h09
Philippe Desmet|3o2k
Gabriel Vidović|2734
Dominique Bijotat|2m3i2j
Eddie Clamp|1x3l
Joe Baker|1x3l09
Edmond Abazi|2q1u
René Petit|3i1i
Scot Gemmill|2024
Didier Sénac|2m3i
Mats Rits|2n2z
Diego Aguirre|0630383b
Nathan Coe|012o
Walter Novellino|180i0x0m3h020r09
Emerson Moisés Costa|1k1p3a2r2x
Frank McLintock|1x24
Emiliano Bonazzoli|0l0z063h0w0d0s0a110f
Ernesto Farías|3q0h2r38
Roberto Matosas|383s
Stefano Lucchini|070z0x0m0a19
Paul Walsh|3l1v1u1y
Alessandro Gazzi|0k040h0s11091e
Allan Evans|2124
Juninho Fonseca|3r3c
Leonízio Fantoni|3r04
Federico Giunti|2v080l0g3h020d0r1e
Federico Edwards|3q37
Zak Whitbread|241v
François Brisson|3i2k2i2h2g
Lucas Evangelista|3b0c
Jordan Botaka|2z23
Marko Bakić|061409
Fabrizio Cacciatore|0g000t0s0a11091g0f
Jean-Philippe Rohr|3i2j2l
Liam Henderson|2w0f
Manuel Pucciarelli|0g0m
Pedrinho|3r0i
Giulio Cappelli|3h120a14
Marco Capuano|0e1309
Guillermo Molins|2y1n
John McClelland|232x26
Federico Ricci|1c03
Marius Müller|2f2a2c
Julio Pleguezuelo|1x1j
Samir Caetano de Souza Santos|3a26
Peter Houtman|2z2p3n2s
Kostas Lamprou|2n2p
Craig Davies|1u0f
Theo van Duivenbode|2n2p3n
Zoltán Sebescen|293j2c
Mladen Ramljak|342p
Gil Dias|2q062j30
Marko Janković|1c301h
Jean-Claude Darcheville|2m2x
Luke Chadwick|1t22
Max Woosnam|1w3l1u
Lucien Leduc|3i0p
André Horta|2q30
Adolfo Zeoli|383s
Ouasim Bouy|2d0l00230h
Samuel Bastien|2y1a0g
Pedro Zaballa|1j3k
Frederico Rosa|2q3m
Laurens De Bock|2z23
Manuel Duarte|2r3m
Juanan|1p1i
Antonio Guzmán|1k3k
Domingo Pérez|383s
Luis Manuel Orejuela|2n3b
Rodinei Marcelo de Almeida|3c3a3039
Álvaro Tejero|1i1s
Jean-Jacques Eydelie|2q2h
Will Buckley|2326
Pruden Sánchez|1k1i1s
Jorge Cadete|2q0l2w3m2s
Nordin Wooter|2n1s26
Louis Versyp|3o2z
Edimar Curitiba Fraga|0g3b
Juan Carlos Arteche|1k3k
Aitor Cantalapiedra|1j1o
Francisco Sierralta|0d0c
Ismail Azzaoui|1y2c
Lionel Letizi|3i2l2g2x
Michael Duberry|1w23
Goran Popov|3235
Andrea Lazzari|070k0e0z060u0c
Marcelo Sosa|1k383s
Alfonso Negro|063h05
Alfredo Pitto|0806013h12
Martí Riverola|1j0817
Gérard Delbeke|3o2z
Manuel Ortiz Toribio|1s1m
João Pedro Pereira Silva|1a0k200h0y
José Ferreira Neto|3r3c3b39
Andrea Favilli|1800
Virgilio Felice Levratto|0b013h040f
Silvio Longobucco|0e0019
Guillermo Burdisso|3q372t
Héctor Veira|3q3c1m
Gianluca Grava|0519
Álvaro Cervera|3k1l
Álvaro Magalhães|2q3m
José Ignacio Saénz Marín|1s3k1l
Vasilij Danilov|3133
Noronha|3r3b
Achille Piccini|1f0k063h05
José Oscar Flores|3q1p
Salvador Agra|1n11
Mel Charles|1x23
Tom De Sutter|2y3o2z
Sergio Contreras Pardo|2h2s
Giuseppe Viani|010004120y1e
Fabio Rossitto|063h050c0p
Agustín Sancho|1j3k
Russinho|3r3a
Diogo Salomão|1p2s
Refik Šabanadžović|3035
Leonardo Lourenço Bastos|2q3r39
Víctor Laguardia|1i1s
Marcelo Otero|1m3s0v
Armandinho|3r3b39
Thomas Mangani|0g2j
Peter Sillett|1w3l
Andrés Mendoza|2z2h
Georges Lamia|3i2l
Christian Perez|3i2k2j2g
Co Prins|2n3n
David Thomas Kelly|241z22
Martín Herrera|3725
Jerome Thomas|1x23
Pichi Alonso|1j1s3k
Rino Ferrario|013h00091g
Zoran Vujović|2m2l35
Canário|3r1i1s1m
Javier Espinosa|1j1o
Paride Tumburus|083h0v
Jan van Diepenbeek|2n3n
Humberto Tozzi|3r04
Diego Fabbrini|180m3h0h11140c26
Mauro Raphael|373r3b
Euclydes Barbosa|3r3c39
José dos Santos Lopes|3r3c
Hércules de Miranda|3r3c3b
Guilherme de Cássio Alves|3r3c3b
Filippo Romagna|0e00
Dīmītrīs Nikolaou|0k0m300h14
Gilles Rousset|3i2i2h
Amido Baldé|2w2s
José María Martín Bejarano-Serrano|1i1s
Manuel Anatol|1q1k3i1i
Antoni Torres|1j3k
Danny Pugh|231t
Samuel Grandsir|3d2j
Jon Guridi|1r1m
Carlos Aranda|1i1s1m1o
José María Movilla|1k1i1s
Fabio Galante|0m0b011209
José Francisco Rojo|1q3k
Miguel Ángel Guerrero Martín|301i
Fernando Sánchez Cipitria|1n1p1i3k
Alessandro Murgia|040r1h
Abdelkader Ben Bouali|3i2h
Christian Makoun|3e00
Davide Nicola|1f0b1311141909
Emiliano Mondonico|070x0o09
Enoch Adu|2z2l
Oscar López Hernández|1j1n04
Abdelaziz Ben Tifour|3i2j2l
Horace Bailey|3l24
Carlos Henrique|2m3a
Sabino Bilbao|1q3k
Francisco Pagazaurtundúa|1k3k
Domingo Gómez-Acedo|1q3k
Pedro Filipe Mendes|0d1i0n2s
Youssouf Falikou Fofana|3f2m2j
Čestmír Vycpálek|000h0d
Đorđe Rakić|0s35
Thierry Laurey|3i2h2g
Damián Escudero|371o
Leandro Romagnoli|3q2s
Julio César Jiménez|1j3s
Oriol Rosell|1j3d2s
Nico Pulzetti|0k080z0g120w11140f
Pedro Casado|1i3k
Stephen Henderson|2122
Serge Chiesa|3i2i
Ahmet Berman|2v2t
Pietro Terracciano|1a0i0m0y
Aimo Diana|0l3h0h0d0s0a090f
Franz Hasil|2p2a
Tommy Casey|231z
Kano|1w22
Ottavio Bugatti|013h051h
Miguel Ángel López|3q38
Ukra|2r3m
Werner Lorant|282e2a
Jacques Foix|3i2l
Andrey Gălăbinov|1a080b120s14
Savio Nsereko|080l0622
Denilson Martins Nascimento|2p2g
Andrea Mantovani|080g0h0r091g0v
Ahmad Benali|0l1c1u0h1310
Ricardo Sérgio Rocha Azevedo|2q3m1y
Melker Hallberg|180c
Paulo Vitor Barreto De Souza|0k02091e0c0p
André Breitenreiter|2d2c
Rubén González Rocha|1i1s
Osvaldo Bagnoli|021h0c0f
Gerald Sibon|2n2o
Mauricio Molina|3935
Daniele Galloppa|183h12160d03111g
Vladimir Koman|1a0k2j0a
Dick Been|2n2d3n
Cedric Mabwati|1k1n
Braulio Nóbrega|1k1s
Nicolas Ouédec|3i2g
Mario Santana|3q0z0g150b050h090p
Marjan Marković|320b35
Elzo|2q3r
Jürgen Werner|2d3j
Ramón Abeledo|3q37
Matteo Paro|180k0g1c0b000u111h0v
Paulo Machado|34302r3m
Daniel Montenegro|3q2h1s38
Grégory Vignal|1v2x
David Pegg|3l1t
Rémi Vogel|3i2j
René Schneider|2d283j
Xabier Castillo|1q1r
Fernando Miguel Fernández Escribano|1n1i
Hans-Günter Bruns|3j2a
Anthony Jung|2e2f
Gilles De Bilde|2y213o2o
Christopher Wreh|3g1x2j
Gustavo Henrique|3c2u3a39
António Veloso|2q3m
Attila Sallustro|3h050y
Edgar Bruno da Silva|2r3b35
Pierre Kerkhoffs|3n2o
Fábio Luciano|3r3c2u3a
Felipe Dal Bello|0z06010d110c
Jörg Albertz|2d3j2x
Wilfried Dalmat|2z0j2h
Fausto dos Santos|1j3r3a
Jucilei|3r3c
Víctor Manuel Fernández Gutiérrez|1i3k1o
Christian Nerlinger|27283j2x
Uroš Ćosić|0m151335
José Fernando Viana de Santana|2u3a
Stefano Celozzi|272e
Benjamin Lauth|2d3j
Tomás Tavares|362q
Kévin Rodrigues|3m1r
Luis Palma|2w30
Stéphane Dalmat|2m012h2g1y
Gilbert Gress|3i2h
Luigi Bruins|2p2l
Xandão|3b2s
Elinton Andrade|183a2h
Benedicto Zacconi|3r0409
Frank Swift|253l1v1u
Kelvin Etuhu|241u
Raymond Bellot|3i2j
Ricardo José Araújo Ferreira|0m02
Hogan Ephraim|2322
Javier Casquero|1k1m
Marcos García Barreno|1r1o
Juanma Ortiz|1k2x
Gheorghe Craioveanu|1r1o
Enrique de Lucas|1w2g
Jürgen Colin|2n2o
Evanílson|283r0d
Alejandro Alonso|3q2m2j
Dominic Matteo|231v
Bruno César|2q3r3c2s
Pablo Mouche|3q37
Jürgen Sundermann|363j
Luka Krajnc|0e0z0b0a
Adryan|0e3a23
Peter Thompson|3l1v
Juan Carlos Sarnari|3q38
Moreno Mannini|0q3h0a
Marco Branca|0e06013h0o0d030a0c
Daniel da Cruz Carvalho|2n1k2q3m2s22
Frank Wels|2p3n
Steve Howey|3l241u1z
Basri Dirimlili|2u2t
Wes Foderingham|252x
Amin Affane|1w2c
Bakary Saré|2y34
Ben Wijnstekers|2p3n
Dorge Kouemaha|2z2e
Carlo Carcano|07013h05
Didier Domi|231z302g
Jamal Alioui|0i1c2i0r
Kevin Richardson|1x21203l1r26
Lilian Laslandes|2m3i2l
Marcial Pina|1k1j3k
Dennis Gentenaar|2n28
Danny Tiatto|241u0y
Brilhante|3r3a
Fernando Giudicelli|2m3r1i2s09
Jan van Beveren|3n2o
Lauri Dalla Valle|25011v
Edwin Valencia|1i39
Krisztofer Horváth|1h09
Alphonse Tchami|372l
Manuel Badenes|1j1s3k1l
José Antonio García Calvo|1k1i3k
Dino Drpić|3p34
Juan Antonio Ipiña|1k1i1r3k
Rafael Iriondo|1q1n1r3k
Oleksandr Jakovenko|2y3206
Miguel Bossio|3s1l
Alfredo Pérez|3q38
Palhinha|3r3a3b
Sergio Brighenti|013h160w0a091g
Bruno Rodzik|3i2l
Francesco Romano|3h02050t091g0p
Rodolfo Cardoso|2d3q372b
Santiago Vernazza|3q020h380v
Cenk Gönen|2v2t
Marcel Lotka|29282a
Ángel Médici|3q37
Souleymane Coulibaly|0k111y
Francisco Geraldes|2e2s
Alexandre Geijo|0l0c0p26
Lamare Bogarde|211j
Nicolás Valentini|37060f
David Button|251y
Dave Watson|203l1v1z
David Watson|3l1u2b
Andreas Jungdal|0x02
Charlie Patino|1x1p
John Radford|1x3l22
Dani Rodríguez|1j341r
Divin Mubama|1u22
Unai Gómez|1q0c
Ander Astralaga|1q1j
Delfo Bellini|0b013h120a
Slobodan Medojević|2e2c
Guido Marilungo|070z0m0j0a14
Cristiano Del Grosso|18070k0e1311
Pablo Sebastián Álvarez|370i1s
Marco Rossi|0q060b0y
Leopoldo Conti|013h0w
Selçuk Yula|2u2t
Christopher Oualembo|0o2g
Ignace Kowalczyk|3i2h
Eduardo Manchón|1j1p3k
Derk Boerrigter|2n2w
Graham Stack|1x23
Leandro Salino|3a30
Nikola Gulan|0g0m06160a
Elvis Brajković|3p0f
Paulo Nagamura|1x3d3b
Emilio Sagi-Barba|1j3k
Nayim|1j1s1y
Alexandre da Silva Mariano|2q2v3r3c060d11
Jan Ruiter|2y3n
Raffaele Di Gennaro|011419
Honest Ahanor|070b3h
Jofre Torrents|2n1j
Tony Vairelles|2m3i2i
Neil Kilkenny|1x23
Rolando Schiavi|3q37
Éric Bauthéac|2k2l
Sam Hardy|213l1v
Paul Madeley|3l23
Olivier Veigneau|2j2l
Wim Meutstege|2n3n
Lazare Gianessi|3i2j
Hélder Barbosa|2r3m
Miguel Montuori|063h
Ernest Faber|3n2o
Alberto Orlando|063h1d05031h09
Keith Gillespie|241t1z
Eurico Gomes|2q2r3m2s
Jaime Sánchez Fernández|1p1i
Federico Munerati|3h000a14
Jovan Kirovski|283d1t2s
Sonny Silooy|2n3n
Mark Kennedy|1v1u
Simone Bentivoglio|0k0l0g00160w0a
Federico Di Francesco|0x0d131h
Paulinho Santos|2r3m
Franck Dumas|2h2j1z
Marco Biagianti|0i063h12
Alessandro Bianchi|0z013h0w
Paolo Bianco|070e0i170n1e
Gustavo Matosas|3b3s
Joseph Gonzales|3i2k2h
Cristian Ceballos|1j1y
Léo Lacroix|2d36
Gonzalo Escalante|370i
Ronnie Simpson|2w1z
James Bellamy|1x25
Sandy Turnbull|1u1t
Philippe Jeannol|3i2g
César Meli|2q37
Guido Vadalá|3700
Alberto Brignoli|1b0m000h0r0a19
Godfred Donsah|080e0h0f
Enrique Gensana|1j3k
Jordi López|1j1i1m
José Minella|3q38
Robert Murić|2n13
Xercès Louis|2m3i2i
Ronnie Rooke|1x253l
Lukas Schmitz|2a2b
Antón Arieta|1q3k
Kingsley Ehizibue|0b0c
Robert Sadowski|2i2j
Alex Cordaz|1c010d141e
Marcel Büchel|18080x0m00110f
Marvin Zeegelaar|2n2s0c26
João Carvalho|2q30
Jean-Marie Trappeniers|2y3o
Massimo Volta|0z0d0r0a0v
Michele Padovano|0q0b3h0005100t
Vasilij Kul'kov|2q2r33
Victor Agali|2h2l2a
Judilson Mamadu Tuncara Gomes|2q0b02
Alexandre Baptista|3m2s
Ubaldo Righetti|3h0j13030c
Brian Vandenbussche|3o2z
Alfonso Domínguez|383s
Noel Cantwell|1t22
Ramón Marsal|1i3k
Kastriot Dermaku|0l0m
Filip Manojlović|1p35
Steven Pressley|2w2x
Jan Verheyen|2y3o
Giannīs Anastasiou|2n2y
Miquel Nelom|2p3n
Wilmar Cabrera|2l3s1l
Pietro Genovesi|083h
José Antonio Delgado Villar|1k1n
Jérôme Leroy|2h2g
Roger Galera Flores|2q3r3c3a
Cesare Natali|0708060o0n090c
Miguel Loayza|1j3738
Daaf Drok|2y3n
Jorge Borelli|3q38
José Parodi|0b040w
Benito Sarti|3h000w0a
Luis Ernesto Castro|383s
José Manuel Pesudo|1j1n3k1l
Pierre Carteus|3o2z
Roberto Galia|180q3h000a0f
Arturo Lupoli|1x180i06150d101e
Pierino Fanna|07013h000c0p0f
Juan José Pizzuti|3q3738
Sylvio Hoffmann|3r3b39
Éric Roy|2i2h2l
Olivier Echouafni|2h2l
Armando Sá|2q231o
Quique Costas|1j3k
Neil Mellor|1v22
Cyril Knowles|3l1y
Álvaro Luiz Maior de Aquino|3a1s3b
Gonzalo Vargas|2j3s
José María Maguregi|1q1m3k
Andrea Russotto|0i1c3h0412050y1e
Dean Gorré|2n2p
Walter Montillo|3q39
Iván Pillud|3q0f
Quique Estebaranz|1k1j1m3k
José Berraondo|1i1r
Hilário da Conceição|3m2s
Federico Viviani|0w13030f
Rabiu Ibrahim|2w2o2s
Gabriel Schürrer|3q1p301r
Jaime Magalhães|2r3m
Jim Holton|2w1t
Leslie Compton|1x3l
Lee Clark|251z
Pedro María Zabalza|1q1j3k
Diego Martín Rodríguez|040c
Renato Cunha Valle|3r3a
Jimmy Quinn|2422
Ezequiel Cirigliano|380f
Edu Bedia|1j1s
Gianni Munari|0e0g060j0h0d0a0n1g0f26
José Verdú|1k1p
André Luiz Moreira|3r3c2h2g3b39
Edgar Çani|180k0i23160w0h130u10
José Casas Gris|1n3k
Fernando Correa|1k3s
Patxi Salinas|1q3k
Nourredine Kourichi|2m2k
Dequinha|3r3a
Paulinho de Almeida|3r38
Cabeção|3r3c
Walter de Souza Goulart|3r3a39
Luigi Scarabello|0b3h14
Jovan Stanković|1k2h35
Teobaldo Depetrini|3h0009
Juan Soriano|1n1m
Davide Biraschi|1a0b
Chris Willock|1x2q
Elio Capradossi|040314
Christophe Cocard|3i2i
John Scales|3l231v1y
Lluís Sastre|1j1s
Eduard Oriol|1j1s
Ilan Araújo Dall'Igna|3r3b22
Giovanni Invernizzi|0q0b013h091g0c0p
Marcos Arouca|3r3b39
Lucas Viatri|3q37
Jaime Romero Gómez|0k1i1s0c
Adolfo Aldana|1p1i3k
Desmond N'Ze|1a010f
Franck Dja Djédjé|2l2g
Miguel Ángel Lauri|3q3i
Souleymane Doukara|0i23
Guido Gratton|0q06013h04050d0v
Jack Crompton|1u1t
Walter Dietrich|362e
Silverio Izaguirre|1r3k
Juan Artola|1n1i1r1m3k
Ivan Jazbinšek|3p34
Marko Vejinović|2n2p
Adolf Urban|3j2a
Mustapha Zitouni|3i2j
Alex Nyarko|36202j2g
Fernando Peres|2r3m2s
Jadson|3a0c
Paco Llorente|1k1i3k
Mario Trebbi|3h020o09
Carl Hoefkens|3o2z
Bruno Montelongo|0802
Patxi Ferreira|1q1k1m3k1l
Jeff Chabot|0a14
Mick Jones|3l23
Peter John Taylor|3l1y
Ángel Atienza|1i1s
Junior Tallo|0k0g2k03
Karlo Letica|2z0a1h
Giuseppe Corradi|0b3h0016
Valerio Verre|0b0h0r13030a110c
Ronald Borchers|2e3j
Vladlen Jurčenko|2931
Antonio Benítez Fernández|1n3k
Georg Koch|342o
Bobby Evans|2w1w
Amílcar Barbuy|3r3c04
Éverton Cardoso da Silva|3a3b
Alejandro Rodríguez|0z0g0m0a
Robert Défossé|3i2k
Calum Davenport|1y2622
Romeo Menti|063h0002090v
Andrés Fleurquín|2t3s
Michele Paolucci|1f18070i000h110c0v
Rudolf Gellesch|3j2a
Pablo Barrientos|3q0i
César Pinares|0g1g
Gaetano Berardi|0l230a
Gary Mackay-Steven|2w251v
Eunan O'Kane|2023
Francisco Javier Aguilar|1i3k
Lampros Choutos|0701300s03
Herbert Neumann|083j300c
Gustau Biosca|1j3k
Ross McCormack|2125232x
Serdar Özkan|2v2t
Emerson da Conceição|2q2k
Dejan Stefanović|2535
Bruno Silva|2n3s
Giovanni Pasquale|0100120d11090c
Nicola Nanni|0z1c
António Lima Pereira|2r3m
Stefan Beinlich|2d21293j
Christoph Preuß|292e
Thiago Carleto|3b391l
Antonio Tomás|1p1s
Carlos Antonio Muñoz Cobo|1k1j3k
Massimo Mutarelli|07080e0b040h
José Antonio Dorado|1n1o
Musa Juwara|080g1c
Franco Israel|002s093s
Tuta (calciatore 1999)|2e3b
Antônio da Silva|36282e3a
Armando Vajushi|1a0g12
Serhat Akın|2y2u
Özcan Arkoç|2d2v2u
Michel Brusseaux|3i2l
Juan Familia-Castillo|2n1w
Andrea Colpani|070o
Jürgen Röber|29272b
Marco Kurz|282a
Alfonso Silva|1k3k
Stefan Wessels|362720
Félix Ruiz|1i3k
Michael Mols|2n2p3n2x
Alain Nef|0u1g0c
Jonny Hayes|2w24
Nikola Ninković|180g0m0b
Lucas Perrin|2d2h
Erik Meijer|2d291v3n2o
Christian Giménez|36372h
Marcello Trotta|1a251u050n26
Gary Kagelmacher|2j1i
Falko Götz|292t
Tobias Rau|273j2c
Franco Semioli|180g06013h0y0a19090v
Luis Pasarín|3k1l
Holger Fach|293j
Nuno Assis|2q3m2s
Johan Audel|2k2l
Barry Robson|2w2x
Jean Baratte|3i2k
Marc-Antoine Fortuné|2w2k
Elliot Grandin|2h2l
Chad Deering|2a2b2c
Matteo Contini|071a0k12020o050d1s111h
Juan Pablo Pino|3f2t2j30
Petar Borota|1w2r
Maik Franz|2e2c
Yaw Preko|2y2u
Souleymane Diamoutene|0k0j0r1303
Francisco Javier Peral|1j1p30
Iñigo Díaz de Cerio|1q1r
Javier López Vallejo|1s1o
Alan Tate|231t
Jean Bastien|3i2h
Oskars Kļava|212j1z
Romario Benzar|0j0r
Manus Vrauwdeunt|2p3n
Derek Johnstone|1w2x
José Del Solar|2v1l
Giovanni Tedesco|06170b0h0r0s0y
Alberto Rivera Pizarro|1n2h1i
Seth Johnson|3l23
Silvino Louro|2q2r3m
Ben Thatcher|241u1y
Bertus de Harder|2m3n
Vitor Gomes Pereira Junior|3d3b
Stéphane Van Der Heyden|3o2z2k
Jean Onana|2v0b
Mathías Abero|1a083s
Gláuber|3r1u
Mariano Izco|0i0z0g0r
Hernán Barcos|2s35
Adolfo Calisto|2q3m
Neri Cardozo|3q37
Jean-Luc Sassus|3i2i2g
Suat Mamat|2v2t
Waldyr|3r3a
Ildo Maneiro|2i3s
Doca|3r3a
Jagoš Vuković|302o350f
Severino Varela|373s
Craig Beattie|2w26
Javier López Carballo|2p1r
David Braz|3a39
Sergio Porrini|073h00020w2x
Alessandro Pistone|1820011z0p0v
Kwame Ayew|0j2s
Bruno Nicolè|3h000w030a
Félix Loustau|3q38
Renato Cappellini|0q060b013h03
Horacio Troche|383s
Rui Águas|2q2r3m0t
Rodrigo Mora|3f2q38
Rubén Pereira|370x00043s
João Morais|3m2s
Gregorio Blasco|1q383k
Riccardo Meggiorini|0k080g0b0114090f
Nelson López|3q38
César Peixoto|2q2r3m
Marcelo Pagani|3q011d38
Oier Zarraga|1q0c
Christian Giménez|371i
Chris Lawler|3l1v
Carl Cort|241z
Samuel Caballero|0y0c
Thiago Ribeiro|2m0e3b39
Carlos Rodrigues Corrêa|323a
Mario Rigamonti|0l3h09
Mandela Keita|3o0d
Sebastián Rambert|3q37011s38
Emirhan İlkhan|2v0a09
Pasquale Vivolo|0l0x0b3h0004
Ernesto Cucchiaroni|3q37020a
Felipe Lopes|2y2c
Paulo André Cren Benini|3c3b
Gé Fortgens|2n3n
Craig Forrest|1w22
Cícero Santos|3r3b392c
Dariusz Adamczuk|2e2x0c
Doug Livingstone|2w20
Julio Losada|303s
Marc Keller|3i22
Lucas Castro|0e0i0g
Federico Higuaín|2v3e38
Riza Lushta|0k000511
Osvaldo Zubeldía|3q37
Jamie Ashdown|1x23
Danny Hoesen|2n25
Vladan Lukić|1k35
Renato Curi|0q0r
Andrés Ponce|120a
Valentin Cojocaru|1c2p15
Adama Boiro|1q22
Sean Steur|2n1z
Laurent Di Lorto|3i2h
Pablo Guiñazú|3q0r
Pierre Flamion|3i2i2h
Pascal Nouma|2v2k2h2g
Mario Bergamaschi|0q3h020a
Laurent Robuschi|2m3i2h2j
Frank Barson|213l1t26
Mick Channon|3l1u1z
Jimmy Ashcroft|1x203l
Massimo Mauro|00050c
Saša Bjelanović|18070g0q3p340b0j1d0r090f0v
Sergio Volpi|070k080l3h0u0s0a0p
Fernando Macedo da Silva|1k1j
Weldon Santos de Andrade|3f2q39
Patrick Lodewijks|2p2o
Robert Prytz|072x0f
Joos Valgaeren|3o2z2w
Willy Brokamp|2n3n
Marko Perović|3635
Serge Branco|2e23
Sergi López Segú|1j1s
Jonathan Blondel|3o2z1y
Rubén Suñé|3q37
Antonio Langella|070k0e0g3h0c
Massimo Briaschi|0e0b000v
Martien Vreijsen|2p3n
Graziano Bini|0x0b01
Dario Bonetti|0l3h0002030a1h0f
Stijn Stijnen|3o2z
Jorge Manicera|3a3s
Giancarlo Cella|070i010u09
Luciano Chiarugi|08063h02050a
Caleb Ekuban|0g0b230f
Sessi D'Almeida|2m2g
Johnny Berry|3l1t
Jaime Báez|06121314
Cristóvão Borges|3r3c
Wellington Paulista|3922
Héctor Tapia|2k0r
Jorge Alberto Mendonça|1k1j1p
José Luis Borbolla|1p1i
José Luis Romero|1j1n
Hugo Leal|1k2q2g2r3m
Étienne Sansonetti|2h2j
Regi Blinker|2w2p3n
Ignacio Kortabarría|1r3k
Tommy Younger|231v
Walter Gómez|020h383s
Marco Ferrante|18080i01050d0r130u100t0y090f
Edoardo Goldaniga|0h0r10
Nicolás Figal|373e
Juan Carlos Pérez López|1j3k
Gianluca Comotto|180z060r0s03090v
Louis Hon|1n3i1i
Dominic Ball|2x1y
Jean Boyer|3i2h
Lloyd Dyer|212426
Mattia Vitale|0z00
Tony Morley|213l
Cesáreo Onzari|3q37
Alfons Peeters|2y3o
Cristóbal Parralo|1j2g3k
Custódio Pinto|2r3m
Rafael Souto|1k3s
Iarley|373c1i
Zlatko Škorić|2734
Gabriel Correa|1m3s
Andrea Pazzagli|18080i06020r030c
Sergio Santín|393s
Alecsandro|3a2s
Antonio Rozzi|0k041i11
Ricardo Arias|3k1l
Vujadin Savić|2m3526
Robert De Veen|3o2z
Adrien Tameze|072l0f
Mario Frustalupi|0z0m01040a
Federico Mancuello|3q3a
Urbano Ortega|1j3k
Ángel Pedraza|1j1o
Matheus Pereira da Silva|3c00
Mamadou Samassa|0g2h13
Sinan Gümüş|2t0b
Harry Hampton|213l
Mitar Mrkela|2v35
Ashley Fletcher|1t2622
Alberto Valentim do Carmo Nieto|3r3a3b110c
Felice Gasperi|083h
Silvio Pietroboni|013h
Libero Marchini|060b3h0409
Pasquale Marino|0i1d
Francisco Veza Fragoso|1j1s
Srećko Bogdan|3p34
Mohammed Gargo|27280b090c0p
Italo Galbiati|0q010s
Jean-Michel Ferri|3i1v
Kadri Aytaç|2u2t
Dragan Kanatlarovski|1p35
David Hay|2w1w
Ronnie Ekelund|1j1u
Jacques Teugels|2y3o
Jorge Luís Andrade da Silva|3r3a03
Alf Common|1x3l
Gordon West|203l
Manú|2q16
Willem Hesselink|273n
Ángel Guirado|1k1p
Aloísio José da Silva|3a2g3b
José Javier Barkero|1s1r
Soufiane Bidaoui|1c0d14
Jean-Pierre Tokoto|2m2h2g
Hussein Yasser|1u1t
Leonardo Costagliola|0k063h
Nílson Esídio Mora|3r3c3a
Unai Vergara|3k1o
Fabián Rinaudo|3q370i2s
Masahudu Alhassan|0b0r0c
Jean Van Steen|2y3o
Giovanni Varglien|3h000h
Jerónimo Figueroa Cabrera|1n1p
Germano Boettcher Sobrinho|3r3a
Ariel Augusto Nogueira|3r3a
Hippolyte Van den Bosch|2y3o
Mirsad Hibić|1k1m
Eugène Kabongo|2y2i
Paulo Henrique Souza de Oliveira|3r3a
José Eduardo Bischofe de Almeida|0b3911
Andrés Guglielminpietro|3q37080102
Samuel Okunowo|1j2q
Juan Carlos Heredia Anaya|1j2r383k
Pedro Jaro|1k1n1i
Walter Acevedo|3q1s38
Patrick Paauwe|2p3n2o
Kaba Diawara|1x2m2h2l2g22
Rubens Sambueza|3a38
Robert Nouzaret|2m2i
Agustín Cejas|3q3839
Tommy Coyne|2w22
Diego Latorre|3q060a
Augusto Inácio|2r3m2s
Halim Ben Mabrouk|2m2i
Alessandro Crescenzi|0k0x1c0r13030f
Luis Aguiar|2r2s
Léo Moura|3r3a3b
Felipe Jorge Loureiro|3r3a2t
José Luis Calderón|3q05
Carlos Scarone|373s
Mehmet Hetemaj|0o0s
Juan Antonio Larrañaga|1r3k
Peter Nicholas|1x1w26
Marcelo Sarvas|3c3d
Moussa Saïb|3f2j1y1l
Miguel Ángel Portugal|1i3k
Francisco Lima|080l0j033b
Rubens Josué da Costa|3r3a
Oleksandr Rybka|3231
Veludo|3r39
Evaldo dos Santos Fabiano|1p2r2s
Nenad Pralija|3p0s
Carlos Bossio|3q2q
Atilio García|373s
Emanuele Ndoj|0l0w03
Ricardo Altamirano|3q38
Barry Venison|2t3l1v1z
Pierre Lechantre|2k2h2j
Emil Bohinen|0b0y0p
Francesco Cassata|180m0b000n
Roberto Olabe del Arco|1k1p1r
Lumor Agbenyenu|2r2s
Kevin Bonifazi|111h09
Leongino Unzain|2m04
Barry Hayles|2524
Frank McGarvey|2w1v
José Henrique|2q3m
Mark Draper|2124
Lionel Carole|2q2t1m
David Unsworth|21203l22
Walter Corbett|213l
Ažbe Jug|2m2s
Sejad Halilović|3p34
Daniel Giménez Hernández|1n1p
Henk Schouten|2p3n
Domenico Morfeo|070l0e0x0601020d0f
Markus Münch|29272v0b
Mika Aaltonen|0801
Dejan Lazarević|0g0b160w0n09
Teddy Richert|2m2k
Francesco La Rosa|3h0h1g
Carl Dickinson|2326
Adílio|3r3a
Innocenzo Donina|070k0x0t0v
Juan Urkizu|1q1i3k
Gustavo Fernández|1m3s
Gaspar Rubio|1k1i
Rafael de Andrade Bittencourt|0e390f
Ramon de Morais Motta|2v3c3a
Roberto Leopardi|0b3s0v
Shéu Han|2q3m
André Pinto|2r3m2s
Ahmed Madouni|2928
Renato Buso|0e060004050u0a14
Otto Harder|2d3j
Bachirou Salou|282e
Antoine Bonifaci|083i012l090v
Alexandru Curtianu|2d33
Jimmy Hartwig|2d3j
Gert Dörfel|2d3j
Christian Schreier|293j
Alin Toșca|1b1n
Andrea Caracciolo|0l0q0b3h020h0r0a
Jan de Natris|2n3n
Ernst Kuzorra|3j2a
Ander Garitano|1q1s
Anderson Cléber Beraldo|2q3r3c2i3b
Michael Gray|2w3l231t
Edwin Zoetebier|2p2o
Harald Nickel|363j
Bruno Gaspar|0630
Leandro Machado|3r323a392s1l
Nigel Hasselbaink|2n1j2o
Michael Lumb|2p33
Athirson Mazzoli e Oliveira|293r3a0039
Dario Del Fabro|180e002313
Andy Sinton|3l1y
René Marsiglia|2k2l
Peru Nolaskoain|1q1p
Erik Morán|1q1s
Rolando Irusta|3q38
Átila|3r0w
Cezary Wilk|1p1s
Gino Gardassanich|060s
Martin Kree|2928
Derrick Williams|213d
Emanuel Insúa|370c
Jimmy Ross|1v1u
Erol Bulut|2e2u30
Harry Catterick|201t
Nicolas Frey|0g16
Roberto D'Aversa|1d020o130a11191e1g
Caiuby|3c3b2c
Gergely Rudolf|0k0b
Fabricio Fuentes|3q1o
Aldo Agroppi|0b3h0r1909
Marcelo Larrondo|06381109
César Prates|3r0g3c2t121i2s
Octavio Díaz|3q37
Samuel Ipoua|012l09
Federico Ceccherini|1c0612
Antonio Fuertes|3k1l
Hernâni|302r
Faris Pemi Moumbagna|0x2h
Geōrgios Kyriakopoulos|080o0n
António José Conceição Oliveira|2q3m
Antonio Guayre|3k1o
Antonijo Ježina|3p34
Antonio Pacheco|013s
António André|2r3m
Nicola Pavarini|0l0z0j120d0s11
Víctor Mollejo|1k1s
Dagoberto Moll|1j1p3s
Olcan Adın|2u2t
Rob de Wit|2n3n
Jérémy Berthod|2i2j
Juan Vizcaíno|1k1s3k
Mark McGhee|2d2w1z
Massimo Crippa|3h050d09
Johny Thio|3o2z
Franko Andrijašević|3p34
Frank Fahrenhorst|3j2b
Alessandro Potenza|1f0i0g06170b01160d
Brahim Hemdani|2h2x
George Wood|1x20
José Luis Veloso|1p1i3k
Ludwig Kögl|273j
Bruno Amione|0s0a0f
Gerardo Miranda|1j3k
Ruud Boffin|2o22
Peter Barnes|1n3l231u1t
Didier Agathe|212w
Marco Torsiglieri|372s
Michael Klukowski|2z2k
Massimo Coda|080x1c0d0y1e
Branko Bošković|2g35
Martin Amedick|282e
Nils-Eric Johansson|2724
Carlo Bigatto|3h00
Marco Grassi|2i2j2l19
Ramón Vega|0e2w1y26
Cesare Lovati|3h02
Lorenzo Pirola|0130
Stefan Hierländer|2f0a
Ronald Brebner|1w24
David Hellebuyck|2i2l2g
Jean-Michel Larqué|3i2g
Federico Insúa|3q37
Jonathan Legear|2y3o30
Goran Sablić|3p32
Mike Zonneveld|2n2o
Stefano Morrone|0g0m04120h0d0u100p
Coen Dillen|3n2o
Papa Waigo|180z060b0j0f
Tonel|342r3m2s
Mariano Bogliacino|0k0g0j05
Daniel Pancu|2v0z
Juan Ramón Rocha|3q37
Patrick McCarthy|241u
Atınç Nukan|2v2f
Rodolfo Micheli|3q38
Sean McDermott|1x23
Milan Purović|2s35
Giulio Falcone|08063h0d0a09
Alberto Sainz|3q38
Yanko Daučik|1k1n1i
Billy Davies|241t2x
Clarke Carlisle|2326
Cristóbal Jorquera|0b0d
Bedford Jezzard|253l26
Guillaume Warmuz|1x282h2j
Joseph Ujlaki|3i2l
Dorian Dervite|2k1y
Marvin Bakalorz|282e
Brian Greenhoff|3l231t
Helmut Benthaus|363j
Adil Ramzi|2o0c
Beniamino Vignola|1a0m000f
Bojan Đorđić|1t2x35
Ivan Dudić|2q2s35
Mohammed Camara|2w2k
Johannes Peters (1954)|070b3n
Facundo Bertoglio|3q32
Igor Pamić|3p34
Jim Taylor|253l
Pat Nevin|1w20
Jean-Claude Lemoult|3i2g
Sébastien Puygrenier|2j33
Tony Daley|213l26
Victor Sikora|2n3n
Wesley Lopes Beltrame|3r3b392b
Henri Bienvenu|2u1s
Jim Beglin|231v
Gennaro Delvecchio|070k0i3h0j0r0a
Nikola Petković|2e35
Ovidiu Petre|3f2t16
Ferdinando Coppola|18070802050u0t0s11090f
Sergio Corino|1q1r
Theo Lucius|2p3n2o
Dagoberto Pelentier|3r3b
Michele Serena|1k06013h000o0d0a0p0f
Luciano Siqueira de Oliveira|080g01
Marcelino Elena|1z3k
Cristian Zenoni|07083h00020o0a
Manuel Clarés|1j3k1o
Ángel Cuéllar|1j1n3k
David González Giraldo|231u
Edmar|3r3c3a1339
Mervan Çelik|132x
James McCrae|1t2x2622
Damien Grégorini|2h2l
Luca Antei|030n
Robert Špehar|2z3p2t2j2s0f
Mario Saralegui|383s
Bruno Marioni|372s1o
Bruno Mezenga|3a35
Guido Ara|3h16
Tommie Hoban|1x26
Michael Bridges|231z
Roberto Vitiello|0z0h0d110v
Luca Garritano|0z0g0116
Isaac Donkor|0k0z01
Giacomo Beretta|180b0j02
Enrique Gainzarain|3q38
Giuseppe Grezar|3h091g
Virgilio Maroso|3h09
Juary|181a3r0x012r39
Rodrigo Defendi|1a031y0c
Tony Warner|2w2523241v
Helton Leite|2q1p
Steve Leo Beleck|1c060c26
Geoffrey Mujangi Bia|3o26
Jota Silva|2v303m
Vítor Oliveira|0b2h
Alan Thompson|212w3l231z
Ryan Flamingo|2o0n
Claudio Terzi|08050h1114
Phil Parkes|3l22
Demba Touré|322i
Jon Martín|1r3k
Aleksandar Stanković|2z01
Santiago Mouriño|1k1s
Andrea Silenzi|3h050t090p
Jørgen Sørensen|0702
Mauricio Taricco|1n1y22
Felipe Seymour|0i0g0b14
Alan Matturro|0b31
Gary Megson|201u1z
Ilario Castagner|0d0r0t0s
Eddie Firmani|0b013h0a
Jack Reynolds (1881-1962)|1u26
Michel van de Korput|2p3n09
Jean-Marc Furlan|2m2i
Pierre Bernard|2m3i
Matteo Sereni|0l0m040u0a091e
Didier Tholot|362m
Diogo Silvestre Bittencourt|2y3b
Tschen La Ling|2n2p2h3n
José Borrelli|3q38
Sergio Battistini|0l06013h0214
Evaristo Beccalossi|0l010o0a
Jerry Mbakogu|0w0h
Conrad Harder|2f2s
John Fashanu|213l
Scott Duncan|2w1z2x
Patrick Parizon|3i2k
Stan Pearson|3l1t
Malaury Martin|2j0h
Francesco Benussi|180j120h11090c0p0f0v
Harold Hardman|203l1t
William Townley|3l1u
Robbie Slater|2y22
Aladji Bamba|2j1z
Amidu Salifu|0l0i06160r0v
Roger Magnusson|002h
Goran Vučević|1j3p
Iain Dowie|2522
Josip Šimić|2z3p34
Guillermo Giacomazzi|0m0j0h0r113s
Jurij Maksymov|322b
Gabriel Rodrigues dos Santos|3r3b
Julio Álvarez|1p1i
Willy Wellens|3o2z
Petăr Hubčev|2d2e
Giuseppe Chiappella|0e063h10
John Tréllez|3g37
Facundo Hernán Quiroga|3q05382s2c
Gilberto Noletti|0004020a
Valerio Bertotto|3h110c0p
Francesco Fedato|0k0i12160a0p
Renzo Burini|0z3h0402
Bruno Bolchi|07013h090f
Farès Bahlouli|2i2j
Willie Maley|2w1u
Petar Golubović|1003
Murdo MacLeod|282w
Gianfranco Petris|063h041e1g
Piero Campelli|013h
Michele Camporese|0k0z0m06
Joseph Minala|0k04
John Lukic|1x23
Jonathan Bottinelli|3q380a
Fernando Barrachina|3k1l
Vittorio Parigini|0g0q0r09
Alex Ferrari|081c0a0f
Ermanno Aebi|013h
Flavio Emoli|0b3h0005
Miguel de Andrés|1q3k
John Spencer|1w202x
Ivan Sharpe|2326
Jérôme Alonzo|2h2l2g
Victor Zvunka|3i2h
Dorvalino Alves Maciel|3c2r3b
Tommaso Maestrelli|0k3h03
Obbi Oularé|2z26
Jan van Dort|2n3n
Isnik Alimi|070g0v
Íñigo Eguaras|1q1s
Kit Symons|251u
Marcelo Djaló|2500
Francesco Colonnese|0x0104050311
Gianni Comandini|070z0b010211190v
José Eduardo de Araújo|2n3r0z0m0w0d
Mate Maleš|3p34
Janek Sternberg|2d2b
Jean Plaskie|2y3o
Arthur Rowley|2524
Harry Welfare|3a1v
Martin Samuelsen|1u22
Pieter Van den Bosch|2y3o
Gonzalo Martínez|050s0c
Otto Bumbel|3c3a
Antonio Ruiz|1p1i
Julio César Benítez|1j1s
Dave Halliday|1x1u
Pierre Hanon|2y3o2z
Assane Gnoukouri|010c
José Machin|1j1303
Vasile Mogoș|180k0g0x1c0t
Alen Peternac|3p341s
Walter Gaitán|371o
Georgi Nemsadze|0t0s
Jesús Landáburu|1k1j3k
Diego Farias|0e0g170w0n0f
Patryk Dziczek|040y
Sebastián Domínguez|3q3c
Matthew Kilgallon|2322
Augustine Ahinful|280p
Mouhamadou-Naby Sarr|2i2s
Christophe Landrin|2k2g
Gastón Sangoy|2n37
Marcelo Saralegui|1k093s
Sakari Mattila|18250c
Glenn Helder|1x2q3n
Davide Moscardelli|080z0g0j0u101g
Omar Milanetto|0l0q0b00160o0w
Oleh Bazylevyč|3231
Wladimiro Falcone|0q120a
Lino Marzorati|0e0m02160n
Diego Rivas|1k1r
Marcelinho Paulista|3r3c
Emílio Peixe|2q2r3m1m2s
Zsolt Laczkó|24300w0a0v
Zvezdan Čebinac|2o35
Zvjezdan Cvetković|1834
Eddie Krnčević|2y34
Paul Jones|1v26
Marco Lanna|3h1s030a
Eduardo Ricagni|370i0b3h000209
Frank McAvennie|212w22
Ignacio Fideleff|050d
Klaas Nuninga|2n3n
Sam Barkas|3l1u
Jack Bowers|3l24
Pierre Aubameyang|2l1g
Pegguy Arphexad|242k1v2h
Miguel Ángel Lozano|1j1n
Ángel Zubieta|1q1p3k
Funso Ojo|0g2o
Gaetano Monachello|1807012j0h13
Adrian Šemper|0g34
Inti Podestá|1m3s
António Folha|2r3m
Tote|1k2q1n1i
Robert Fleck|1w2x
Luiz Alberto|373r3a1r39
Gérson Magrão|322p3a392s
Reinaldo Merlo|3q38
João Batista Nunes de Oliveira|3r3a39
Jorge Benítez|3q37
Nico Rijnders|2n2z3n
Christopher Kanu|2n01
Jean-Louis Zanon|3i2h
Héctor Scotta|3q371m
Lawrence Vigouroux|1v1y
Frank Worthington|3l2324
Fatih Sonkaya|2v2r
Philippe Anziani|3i2j
Juan Insaurralde|3q37
Jan Johnsen Sørensen|2n2z2p
Jesús Solana|1i1s3k
Milan Milanović|180h110v
Jef Jurion|2y3o
Francisco Higuera|1s3k
Alan Brazil|1t1y
Javier Matilla|1n1o
Alfred Jäck|362k
Stjepan Andrijašević|3p2j
Mario Boyé|3q370b
Dermival Almeida Lima|3739
Iban Zubiaurre|1q1r
Isah Eliakwu|18010d141g
Nikola Lazetić|0g0q2u0b0412113509
Raimundo Pérez Lezama|1q3k
Íñigo López Montaña|1k1p
Juanjo Camacho|1i1s
Paolo Sammarco|0z0g15020a140c
Alfredo Ramos Castilho|3r3c3b39
Fábio Costa|3r3c39
Roberto Ríos Patus|1q1n3k
Bittor Alkiza|1q1r3k
Émile Bongiorni|3i09
Charlie Roberts|3l1t
Andrés Avelino Zapico Junquera|1i1s
Ruel Fox|1z1y
Jean-Eudes Aholou|2k2j
Marc Gual|1j1m
Maurizio Lanzaro|0m170b0h1s0s030y0f
Evan Williams|212w
Javier Hernán García|3q37
Emmanuel Okoduwa|3231
Alessandro Mori Nunes|3c323a39
Paulo Valentim|373r3b
Santiago Urtizberea|2m1r
Agustín Eizaguirre|1r3k
Antonio Álvarez Pérez|1n3k
José Yudica|3q37
Daniel Onega|3q38
Isaac Cofie|0g0b0u0n09
Don Hutchison|201v22
Oliver Kreuzer|3627
Patrick Blondeau|2m3i2h2j26
Konrad Heidkamp|273j
Michael Ricketts|3l23
Julian Dicks|1v22
Claudio Barragán|1p3k
Ramón Gabilondo|1k3k
Joseph Dines|1x3l1v
Abdullaziz Al-Dosari|3g3f
Mirko Kokotović|3p34
Toni Muñoz|1k3k
Stefano Nava|020w0d0t0a
Jonathan Fabbro|3738
José Luis Violeta|1s3k
Andrés Sabido|1i3k
José Quirante|1j1n1i
Domiciano Cavém|2q3m
Camilo Mayada|383s
Carlo Tagnin|0k0104160o09
Eugenio Lamanna|0k0q0b1114
Adrian Madaschi|070o14
Eddie Salcedo|0b013h0f
José Cardona|1k1l
José María Vidal|1i1s3k
Francisco Campos Salamanca|1k3k
Isidro Sánchez García-Figueras|1n1i
Gonzalo Castellani|371o
Giuseppe Vives|1f0j09
Les Allen|1w1y
Luiz Fernando Pereira da Silva|3a3b0f
Manuel Torres Pastor|1i1s
Marcelino Vaquero González|1p1m3k
Per Bredesen|0k041d020c
Nikola Jovanović|1t35
Mirko Stojanović|3435
Mauro Airez|3q0k2q
Paolo Tramezzani|070z0m010u1y0p
Pasquale Padalino|080q0617013h0j
Rafael Batista Hernández|1i1m
Roque Alfaro|3q38
Selim Ben Djemia|150b0w
Adrià Carmona|021s
Ahmed Barusso|0l2t0b12031109
Villiam Vecchi|0e0q021h
Agostinho Cá|1j2s
Willi Neuberger|282e3j2b
Ronald Maul|2d3j
Stephen Clemence|241y
Steve Simonsen|202x
Billy Walker|213l
Carlos Sosa|3q37
Renaldo|3r3c1p
Antonio Rosati|060j050r0n
Juan Narváez|1n1i
Cristian Galano|0k0d0v
Gary Rowett|2024
Gastón Brugman|0m3d0h0d13
Quique Ramos|1k3k
Emanuele Belardi|0z001605130s0c
Claudio Garella|1a04050a090c0f
Chinesinho|3r0i00160v
Patrice Luzi|1v2j
Alan Sunderland|1x3l
Jürgen Groh|2d3j
Guðlaugur Pétur Pétursson|2y2p
Nelson Abeijón|070e0q3s
Guy Dardenne|3o2z
Rúben Bentancourt|07082o
Felipe Avenatti|0819
Joe Hulme|1x3l
Micky Adams|2523
Héctor Martínez|3e38
Lukas Sinkiewicz|293j
Rodrigo de Souza Cardoso|3r3c3a
Antonio Filippini|0l04120h0d1e
António Frasco|2r3m
Alessio Zerbin|1505
Juan Ramón Carrasco|383b3s
Federico Bessone|1j23
Phil Woosnam|211u22
Mário Sérgio Pontes de Paiva|3r3a3b
Ron Saunders|2026
Levent Mercan|2u2a
Khalid Sinouh|2d2o
Laurent Delorge|2n2y
Gabriele Angella|0m0s110c26
Minas Hantzidis|2930
Jorge Casado|1n1i
Angelo Alessio|1a0k080016
Licá|2r3m
Moses Ashikodi|2x2622
Marco Silvestri|0e0g23160w0t0s0f
Matteo Bianchetti|0q0m01140f
Arnar Gunnlaugsson|2p24
Mario Bazina|3p34
Heinrich Schönfeld|0109
Jorge Vargas|0m120s14
Ondřej Mazuch|2y06
Luca Ceppitelli|0k0e0d0r
Alberto Bertuccelli|1f3h0003
Eric Viscaal|3n2o
Kees van Wonderen|2p3n
Tomás Hernández Burillo|1j1s3k
Antonio Powolny|010t
Laurent Batlles|2m2h
Jean-Paul Rostagni|2m3i2j2l2g
Paul Allen|1y22
Jules Dewaquez|3i2h2l
Cor van der Hart|2n2k3n
Joseph Enakarhire|2m2s
Tomáš Zápotočný|2v0c
Damiano Zenoni|073h0d0u0c
Stephen O'Halloran|2123
Dragoslav Stepanović|2e1u35
Francesco Baiano|1a0m06173h050d19
Luigi Vitale|08120519
Dieter Brenninger|273j
Mark Walters|213l1v2x
Stéphane Paille|2m3i2i2r
Larry Lloyd|3l1v
Oktay Derelioğlu|2v2u
Jerry de Jong|3n2o
Francesco Rocca|3h03
Sebá|302r
Stefano Beltrame|0k00160a
Stefano Sabelli|0k0l0b03
Steve Lomas|1u22
Lorenzo Amoruso|0k06132x
Victoriano Rivas Álvaro|1k1n
Piet Kruiver|2p3n2o0v
Fabrice Pancrate|1n1z2g
Charly Loubet|3i2h2l
Bob Latchford|203l
Daniele Portanova|1a080b1d050h0311
Benoît Cauet|0q012h2g09
Adriano Ferreira Pinto|070z0j0r
Bernd Rupp|3j2b
István Kozma|2m1v
Bruno Moraes|2r39
Guillermo Sara|1n37
Matteo Lovato|0w0f
Georgios Vagiannidis|012s
Matías Campos|110c
Alfred Preißler|283j
Enrico Canfari|0002
József Viola|0706010014
Samir Beloufa|020o
Yves Makabu-Makalambay|3o1w26
Daniel Villalba|3q38
Paul Reaney|3l23
Marcus Diniz|0q1c0j12020o0w0d
Pedro Calomino|3q37
Stéphane Porato|3i2h2j
Edgar Chadwick|203l1v
Edcarlos|2q3b
Paulo Alves|2r3m2s22
Estanislao Argote|1q3k
Ademir de Barros|3r3b
Thiago Heleno|3c35
Gennaro Iezzo|1a0e0i0g050f
Matías Lequi|1k0438
Massimo Margiotta|150j0r130u0t0c0v
Nenad Jestrović|2y35
Luigi Pieroni|2y3o
Thiago Schumacher|180c
Ricardo Bóvio|0i3c39
Onésimo Sánchez|1j1m
Michal Papadopulos|1x29
Marko Topić|340o2c
Manu Herrera|1n1i1s
Samuele Dalla Bona|07081w0j02050a0f
Albert Scanlon|1t1z
Jayden Oosterwolde|2u0d
Saïd Boutahar|2p1s
Mattia Valoti|1202130f
Robertas Poškus|2d33
Albert Grønbæk|2d0b
Alec Chamberlain|1w201v26
Prince Buaben|2n26
Carlos Alhinho|2q1n2r3m2s
Iván Pérez Muñoz|1n2m1p1i
Oscar Damiani|0b013h000402050d0v
John Robertson|1w202x
Perivaldo Dantas|3r3b
Neuton|0c26
Mikael Egill Ellertsson|0b140p
Egemen Korkmaz|2v2u
Damián Álvarez|0t0s38
Daniele Dichio|0j0a
Giovanni Sacco|0700040t
Jarkko Hurme|0c0f
Rob Jones|3l1v22
Matías Abelairas|2x38
Jack Parkinson|3l1v
Cristian Bucchi|1f18080e0i0z16050r1311190v
Carlos Andrade Souza|3r3b39
Gianluca Pegolo|0b0d0n110f
Gino Stacchini|0z3h00
Claus Thomsen|202c
Amos Mariani|070m063h000402050w0c
Jóhannes Karl Guðjónsson|211n24
Franco Bontadini|013h02
Jorge Higuaín|3738
Giuseppe Peruchetti|0l013h00
Domenico Marocchino|07080x3h000a
Roberto Trotta|3q3803
Juan Manuel Martínez|3q373c
Luca Pellegrini|0a090f
Oscar Ahumada|3q382c
David Henen|2y202j30
Yusuf Akçiçek|3g2u
Peter Davenport|3l1t
Jeremy Monga|241u
Dyego Rocha Coelho|083r3c
José Leonardo Ribeiro da Silva|3d3b
Adrián Ricchiuti|0i0b1219
Ottavio Barbieri|0b3h
Marco Baroni|1f08060j0o050w030c0f
Sebastiano Siviglia|07040j0d0s030f
Mauro Cetto|2k0h
Thomas Rytter|1m2c
Israel Puerto Pineda|1m1o
Jeff Ekhator|0b00
Noham Kamara|2i2g
Alain Moizan|3i2i2j
Richard Money|251v
Tolga Seyhan|2t31
Kenneth Monkou|1w2p
Wim De Coninck|2y3o
Gabriele Pin|00040d0u
Zafer Biryol|2v2u
Lucien Cossou|3i2i2j
Gaudenzio Bernasconi|073h0a
John Southworth|203l
Alan Hudson|1x1w3l
Sebastián Ariel Romero|3q1n
Pavol Farkaš|0g19
João Víctor Saraiva|033b2s
Walter De Greef|2y3o
Alessandro Grandoni|0412160a1909
Lúcio Wagner|2q1m
Gladstone Pereira della Valentina|002s0f
Dos Santos|2q2h2j
Pedro Espinha|2r3m
Fernand Goyvaerts|1j3o2z2l1i
Roberto Guana|18080l0e0z0g0h13
Yeso Amalfi|372h2j2l3b09
Charlie Athersmith|213l
Ali Sowe|0g0j1613
Steve Mokone|1j2h091l
Romolo Bizzotto|000h1h0f
Luiz Felipe Ventura dos Santos|3c3a
Walter Bressan|070z0g0n141e
Daniele Capelli|070z0w0s14
Joan Campins|1j1s
Amos Cardarelli|01030c
Leonardo Capezzi|1c0m060a
Marco Sangalli|1s1r
Rafa Soares|252r
Giancarlo Corradini|0b050t0n09
Giorgio Stivanello|00040w0p
Gohi Bi Cyriac|2y25
Nicolò Cherubin|18071a080s0f
Nicolás Freire|3e30
Petros Matheus dos Santos Araújo|3f1n3c3b
Andrei Agius|1d0y
Andrés Tello|0e0m00
Paweł Bochniewicz|0s0c
Luca Rizzo|070816100a
Michael Doyle|2w23
Rogério Fidélis Régis|3r3c2s
John Madden|2w1y
Ray Wood|3l1t
Ray Clarke|2n2z1z1y
Jônatas|3r3a
Andrew Hannah|201v
Gerry Taggart|241u
Ariel Lassiter|1j3e3d
Andrea Palazzi|011213
Aarón Escandell|1l1o
Ronald Spelbos|2n2z3n
Nathan Oduwa|2x1y
Sergio Marcos González|1k1o
Luca Lezzerini|1a0l060p
Renato Silva|3a3b
Matti Lund Nielsen|0r130f
Matías Rodríguez|370a
Cameron Stewart|231t
Osmar Ferreyra|3q2o38
Daniel Toribio|1j1o
Nicky Maynard|1x22
Terry Cooke|1u1t
Jean Baeza|3i2i2j
Pablo Álvarez Menéndez|0s3s
Blas Giunta|3q37
Rafael García Cortés|1i1s3k
Juan Sánchez Miño|3709
Alcides Silveira|1j373s
Richard Daddy Owobokiri|3g2q
José António|2q3m
António Jesus Oliveira|2q3m
Luís Sobrinho|2r3m
Manolo Villanova|1n1s
José Ramón Esnaola|1n1r
Jacques Stockman|2y3o
Junior Sambia|2i0y
Sebastián Gamarra|0l02
Mattia Bani|080g0b0h0d0t
Ralph Coates|3l1y
Pierre Laigle|3i2i0a
Prince-Désir Gouano|07000v
Sepp De Roover|3o2o
Michele Marcolini|18070k0g0w090v
Josep Raich|1j3k
Héctor Hernández Ortega|1s1r
Jordan Thompson|1t2x
Álex Carbonell|1j1l
Alain Goma|3i251z2g
Juan Joya|383s
Paul Rachubka|231t
Luís Carlos Winck|3r3c3a
Luis Cembranos|1j3k
Pablo Ledesma|3q370i
José Ivanaldo de Souza|3r3c3a3b
Johannes Pløger|00090c
Cláudio Adão|2q3r3c3a39
Charles Fabian Figueiredo Santos|1k373r3a
Andrej Kobelev|1n33
Dario Smoje|3p34020o19
Fernando Marqués|1k0d
Stefano Desideri|01120u030c
Valentino Degani|011e
Fausto Salsano|0m0d030a14
Dušan Savić|2k35
Giuseppe Santagostino|0702
Hernán Rodrigo López|093s
Marciano Vink|2n0b3n2o
Bibiano Zapirain|013s
Martin Lippens|2y3o
Narciso dos Santos|3r3a39
Srđan Spridonović|1d0v
Marco Tumminello|071c0j1303
Matheus Caldeira Vidotto de Oliveira|3r3c
Nacho Monsalve|1k1p
Zsolt Petry|2e2p
Jason Mayélé|0e0g
Ighli Vannucchi|0m0h0y140p
Henk Wery|2p3n
Ian Ure|1x1t
Martyn Waghorn|242x
Robert Flores|383s1o
Matt Moussilou|2k2h2l
Álvaro Novo|1k1r
Roberto Zárate|3q38
Marcelo Saragosa|3d3b
Stephen Crainey|2w23
Vlada Stošić|1n35
Grīgorīs Geōrgatos|0130
Marc Hendrikx|2y3o
Dimba|3c3a
Francisco Calvet|1j3k
Gabriel Álvez|303s
Gennaro Sardo|1a0i0z0g010u0y
Samuel Di Carmine|1c06150r0f
Hugo Porfírio|3f2q3m2s22
José Aurelio Gay|1i1s
Ricardo Serna|1j1p1m3k
Rustam Chudžamov|3231
Nicola Rigoni|0g0h0s0v
Jeda|180e0i1c0j0h0u110v
Santiago Morero|0z0g11
Nicky Walker|242x
José Luis Fernández|3q2q
Diogo Rincón|3c32
Tomasz Kupisz|180l0z0g0s
Paul Huntington|231z
Tiago Pinto|1p2s
Charles Albert Williams|1x1u1y
Massimo Marazzina|080g17013h160s030a1109
Herbert Burgess|3l1u1t
Bob McNab|1x3l
Tom Waring|21203l
Matthew Mills|241u
Lucas Castromán|3q37040c
Lorenzo Squizzi|0i0z0g000o0r0t0y1h
Agustín Elduayen|1k1p1r
Sebastián Ribas|0b012j38142s
Benito Díaz Iraola|1k1r
Paulinho Cascavel|2r2s
Esteban Fuertes|3q38
Asa Hartford|201u
Lucas Mareque|2r38
Eduardo Tuzzio|3q2h38
Esteban Areta|1j1n3k1l
Fernando de Abreu|2r09
Petăr Mihtarski|2r2c
Andoni Imaz|1q1r3k
Jesús Aranguren|1q3k
Andoni Cedrún|1q1s
Diego Cagna|3q371o
Vítor Paneira|2q3m
Serhij Kravčenko|3231
Nikola Čumić|301s
Zé Turbo|0i01
Rigoberto Rivas|0l01
Andy Hinchcliffe|203l1u
Julian Palmieri|1c2k2i
Albert Allen|213l
Albert Emon|3i2i2h2j
Tommie van der Leegte|2o2c
Rachid Tiberkanine|2n29
Roberto Nanni|1c321d11
Gustavo Barros Schelotto|371o
José Manuel Suárez Rivas|1l26
Pavol Bajza|1c0d
Alexander Scott|202x
Manuel Cervantes|1n1r
Giuseppe Giacone|3h0009
Colin Harvey|203l
Franck Passi|2h2j
Paulo César Arruda Parente|3r3a2g39
Henri Stambouli|2h2j
Félix Balyu|3o2z
Éric Assadourian|2k2i
Giuseppe Della Valle|083h
Ton Lokhoff|2p3n2o
Jean-François Hernández|1k2h
Jean Batmale|3i2l
Ingo Anderbrügge|282a
José Villarreal|3q1k3738
Klaus Täuber|292a
Mahir Sağlık|282c
Juan Martín Parodi|303s
Zvonimir Cimermančić|3p34
Louis Cardiet|3i2g
Alejandro Damián González|1a0e0r190f
Gerrit Bals|2n2o
Benito Joanet|1p1s
Paco Melo|1k3k
José Dominguez|2q3m2s1y
Islam Feruz|2w1w
Mark Pembridge|2q2025
Cliff Britton|203l1v
Luis Fariña|2q1p
Alberto Orzan|063h0c
Wim Bleijenberg|2n3n
Vasilīs Lampropoulos|1p30
Wim Addicks|2n3n
Adilson Tavares Varela|360b1m
Clyde Best|2p22
António Morato|2r3m2s
Johnny Byrne|253l22
Carlos Javier Acuña|1i0c26
Chema Antón|1n1i
Dario Marcolin|0e0x0b04050u0a
Christian Puggioni|0z0g0r0u100s0a
Rosimar Amancio|3c39
Jacques Vergnes|2m3i
Agustín Gajate|1r3k
Javier Ros|1s1r
Juan Carlos Touriño|1i3k
Ken Leek|241z
Leonardo Ramos|383s
Sebastián Ariel Méndez|3q1j
Leandro González Pirez|3e38
Ignacio Aguirrezabala|1q3k
Adrián Calello|0i0g3411
Mario Šitum|3414
Eduardo Herrera Bueno|1j3k
Alejandro Lanari|3q37
Fernando Gamboa|3q3738
Phil Hughes|231t
Joaquim Agostinho da Silva Ribeiro|2g1i1m
Mauricio Ugartemendia|1q3k
Rhodolfo|2v3a3b
Rubén Adán González|373s
Simone Missiroli|0e0s0n1e
Freddie Goodwin|231t
Roger Davies|2z24
Óscar Valdez|3k1l
Ângelo Martins|2q3m
Nicolas Gorobsov|0z090v
Ben Wilmot|0c26
Ryan McGivern|241u
Alberto Masi|000a1419
Airton Ribeiro Santos|2q3a
Giuseppe Gemiti|0k0g2e0b12160u0c
Simone Romagnoli|0l0x0m17021314
Franco Colomba|1a0816
Thomás Jaguaribe|3a0311
Vincenzo D'Amico|041909
Pasquale Mazzocchi|0d0r
Cristian Stellini|0k0q0b161h19
Ivica Banović|3p2b
Michael Tonge|231t
Ferdinand Keller|2d3j
Senne Lynen|2z2b
Andy Ducat|1x21253l
Florian Hartherz|2b2c
Kenny Swain|211w
Arthur Samuel Brown|253l
Gionatha Spinesi|0k0i0110
Andwélé Slory|2p3n
Andreas Wolf|2j2b
Andy Linighan|1x23
Pascal Baills|3i2h
John Gidman|21203l1v1u1t
Andy Melville|2522
Elvis Abbruscato|180g0x0j12130t0s091g0f0v
Thomas Hörster|293j
Michael Lamey|2n242o
Naim Krieziu|0503
Dimitrios Eleftheropoulos|181d02300311
Fons van Wissen|3n2o
Diego Falcinelli|06010r0n
Sezer Öztürk|292v2u
Christian Rahn|2d3j
Geoff Barnett|1x20
Geoff Strong|1x1v
Alan Stubbs|2w20
Roberto Marina|1k3k
Marcel Maltritz|2d2c
Manuel Bueno Cabral|1i1m3k
Jean-Paul van Gastel|0q2p3n19
Massimiliano Vieri|1f0005191g0f
Germán Gómez|1k3k
José Manuel Martínez Toral|1j3k
Lennart Czyborra|070b
Lucas Ontivero|2t1i
Len Shackleton|1x3l1z
Phil Taylor|3l1v
Duncan McKenzie|2y1w2023
Carlos Eduardo de Castro Lourenço|1f0g0m010u
Tomas Locatelli|07083h02111h0c
Antonio Hidalgo|1j1s
Ercole Rabitti|1f0q0014
Niels Oude Kamphuis|3n2a
Toni Conceição|2r3m
Caio Ribeiro|3r3a01053b39
Joaquín José Marín Ruz|301i
Elia Caprile|0k0e0m05
Salvatore Esposito|0g1h
Tcheco|3c39
Kevin MacDonald|241v2x
Aníbal Matellán|372a
Danilinho|1i392a
Juan Carlos Carcedo|1k2l2g1m
Ronaldo Moraes da Silva|3c39
Isaac Becerra|1j1i
Leandro Chichizola|3814
René Jacquet|2m2k
Mehmet Akgün|2v28
Enrico Delprato|0712
Fábio Bilica|1f0l2u3a0h390p
Mohamed El Yaagoubi|1j1r
Richard Núñez|1k3s
Ibrahim Sissoko|1p2c
Erwin Kostedde|283j2b
Rubén Pulido|1i1s
Ioannis Masmanidis|292c
Julio Buffarini|373b
Manolo Portanova|0b000t
Neno|2q3m
Vincenzo Rennella|1n0z0b
Ahmet Yildirim|2v2u2t
Srebrenko Repčić|2u35
Daniel Pavlović|150a
Luis Olaso|1k1i3k
Lorenzo Juarros|1q1r
Andrea Costa|080m0d0t0s0a
Jonathan Rossini|0k120d0a0n
Michael Fink|2v2e
Darren Huckerby|231u1z
Hugh Adcock|3l24
Stuart Pearson|3l1t22
Carl Fletcher|2622
Steve Morrow|1x26
Santiago Silva|370g3c06
Timothy Derijck|2p2o
Davide Brivio|07060b0j0f0v
Stewart Houston|1w1t2x
Albert Streit|2d2e2a2c
Giuseppe Baldini|0q060b013h0a
George Allan|2w1v
Simone Benedetti|0k0e010w1409
Şükrü Gülesin|2v2t040h
Rohan Ricketts|1x1y
Garth Crooks|1t1y
John Devey|213l
Jody Morris|1w23
Samuel Dahl|2q03
Gianfranco Zigoni|0l0b3h00030f
Santiago Idígoras|1r3k1l
Oscar Malbernat|3q37
Javi Guerrero|1k1i
Pier Luigi Cherubino|1n1s3k
Luigi Sala|070k0g0q020a0c
Cristian Raimondi|1807120h0v
René van der Gijp|3n2o
Gary Charles|212q3l2422
Gaztelu|1r3k
Giuseppe Aliberti|3h09
Darío Franco|3q1s
Bojan Neziri|312c
Carlos Adrián Valdez|0s111e3s
Eduardo Luís|2q2r3m
Vermelhinho|2r3m
Jack Crayston|1x3l
Rafael Acosta|0e0c
Ilyos Zeytullayev|1c0b00130s090f0v
Alessio Scarpi|1f0e0b010s
Raúl Moro|2n0419
Manuel Pamić|0g1511
Emanuele Terranova|150j120h0n0v
Nicolás Córdova|180k0l1c121d0d0r
Ezequiel González|3706
Mario Cvitanović|3p340b050p0f
Błażej Augustyn|180i0v
Wason Rentería|2r39
Pablo Granoche|0z0g160w141g3s
Fernando Giner|3k1l
Cenk Özkacar|2i1l
Mirco Antenucci|1f180i23101419090p
Edvin Murati|2k2g
Moritz Jenz|2w2a2c
Bortolo Mutti|070l0i0113
Aldo Bet|013h02030f
Jean-Pierre Cyprien|1c3i0j2h0y09
Daniele Cacia|18080z060j0w0u0s1h190f
Charlie Miller|242x26
Ivano Bonetti|07080l0b000a09
Christian Terlizzi|0i0z3h0h130a11
Giovanni Vecchina|3h000w090p
Christophe Grégoire|2y3o
Koba Koindredi|2s1l
Paul Elliott|212w1w10
Vic Watson|3l22
Brian Little|213l
Ken Brown|3l22
Jacopo Fazzini|0m06
Pablo Maia|3r3b
Jean-Mattéo Bahoya|2e23
Youssef Chermiti|202x2s
Hans Kraay|2p3n
Salvatore Fresi|080i0617013h00050r0y
Claudio Rivalta|070z0r14090v
Alberto Di Chiara|063h0j0d0r0t03
Cláudio Pitbull|2r39
Germán Herrera|3c1r
Cristian Llama|0i06
Cristian Manuel Chávez|3q37
Rodrigo Archubi|3038
Steinar Nilsen|0205
Aldo Cevenini|013h02
David Mitchell|1w2e2p1z2x
Brooke Norton-Cuffy|1x0b
Mike Marsh|2t1v22
Gionata Mingozzi|0j0r0a1e
Marco Pisano|180k0l040h0d0a090p0v
Kevin Poole|2124
Luc Borrelli|2i2g
Mathieu Valverde|2m2i
Jehad Muntasser|1x070i0m0r1e1g
Sergio Clerici|07080604050f
Régis Genaux|3o0c
Piá|18070i0j05091e
Juanma Gómez|1n1o
Gastón Sauro|36370i
Gill Swerts|3o2p
Ryan Craig Matthew Smith|1x24
João Tomás|2q1n3m
Jimmy Brain|1x1y
Veysel Sarı|2u2t
Juan Pablo Caffa|1n371s
Edvard Lasota|0t0y
Guilherme Raymundo do Prado|0i0z060r14
Erwin Lemmens|3o30
Nicolás Amodio|0j050u1e
Sixto Peralta|013809
Simone Loria|07080e000j031109
Sebastián Taborda|1p3s
Fábio dos Santos Barbosa|2i3b
Fernando Sales|1n1m
Robby Langers|2h2l
Kewullay Conteh|070g0h0u0p
John Oster|2023
Richard Daniel Hughes|1x07
Willo Flood|2w1u
Stevan Ostojić|2u2j35
Antonino Bernardini|070r030y090v
Vincent Laurini|0m06
Alfio Fontana|3h02030a1g
Frank Soo|203l24
Radmilo Mihajlović|27342e2a
Odvan|3r39
Luciano Bodini|070x01000f
Warley Silva dos Santos|3r3b0c
Andrea Bonomi|0l3h020u
Norberto Yácono|3q38
Luigi Burlando|0b3h
Ciro Capuano|080i0m0h10
George Male|1x3l
Harry Chambers|3l1v
Gonçalo Brandão|0z000d3m11
Cléber Janderson Pereira Reis|2d3c
Tomislav Gomelt|0k1c1y
Valerio Rosseti|18070z0011
Paolo Zanetti|18070m0t090v
Anselmo de Moraes|0b0h
Giuseppe Virgili|0k063h12090c
Nuno Coelho|2r2s
Angelo Carbone|070k0602050u0t19
Gonzalo Mastriani|1c0d
Fran Brodić|2z34
Léo Lima|3r3a2r3b39
Emerson Pereira da Silva|3c0r3b
Moisés Delgado López|1j1m
Giorgio Rossano|0k00020h
Adrian Stoian|180k0g1c0b121303
Alexis Zapata|0r0n0c
Manuel Pazos|1k1i
Luca Mazzitelli|0l0b030n
Eneko Arieta|1q3k
Íñigo Liceranzu|1q3k
Marco Rigoni|0g0b000w13191g
Pop Robson|1w201z22
Francesco Della Rocca|1a080l063h0w0h0r0n11
Lamine Sakho|232h
Steve Harkness|2q1v
Lee Chapman|1x202322
Fabrice Begeorgi|2h2b
Nando Yosu|1q1l
Sidcley|3c32
Paweł Jaroszyński|0g0b130y
Michele Somma|0l1p0m0003
João Artur Rosa Alves|3m2s
Miguel Ângelo Moita Garcia|0s2s
Serhij Serebrennikov|2z32
Damiano Ferronetti|0b0d0319091g0c
Manuel Fernandes|3m2s
Jack Alderson|1j3l1z
José Bravo Domínguez|1j3k
Yusuf Şimşek|2v2u
Nikita Contini|05111h
Pedro Sernagiotto|3r003b
Claudio Marangoni|3q37
Negueba|3a3b
Pablo Pintos|043s
Pedro Regueiro|1n1i3k
Zizi Roberts|020o30
Alessandro Parisi|0k3h1d0h0t091g
Yordi|1k1s1m
Carlos Enrique|3q38
Yony González|2q3c3d
Antonino La Gumina|0m0h
Gorka Santamaría|1q1p
Rainer Ohlhauser|273j
Milan Janković|2y1i35
Lorenzo Venuti|0l060j13
John Goossens|2n2p
Cássio Barros|3r39
Alessandro Deiola|0e0d14
Sylvain Legwinski|2m252j
Dominique Malonga|0z172j090v
Harry Forrester|212x
Jan de Boer|2n3n
Luís Henrique Pereira dos Santos|3r3a2j
Emanuele Del Vecchio|373r02050w3b390f
Flávio Minuano|3r3c2r39
Víctor Daniel Bravo|1k1j
Adick Koot|2k3n2o
Alessandro Pierini|063h0d0s0c
Pablo Migliore|3734
Zvonko Pamić|2934
Luis Helguera|1f061s0c0v
Massimo Paganin|07080l06010t0a0v
Luís Carlos Tóffoli|373a0j
Serhij Atel'kin|0j31
Edo Ophof|2n3n
Serafín Aedo|1n383k
Tony Agana|2326
Tom Bromilow|3l1v
Dorval Rodrigues|3r39
Olivier Bernard|2i1z2x
Lee Cook|2526
Ian Pearce|1w2522
Bert Freeman|1x21203l
Martin Djetou|3i252j2l0d
Attila Filkor|1a0k0112020n1g
Paulo Madeira|2q3m
Roberto Juan Martínez|1i3k
Cláudio Christovam de Pinho|3r3c3b39
Johnnier Montaño|0d0u0f
Gregore de Magalhães da Silva|3e39
Leonardo José Aparecido Moura|3931
Daniele Paponi|1f080z060d0r
Norberto Höfling|040v
Theo Laseroms|2p3n
Tinus Bosselaar|2p3n
Luca Siligardi|0k0801120d0u1g0f
Toni Calvo|1j0d
Alejandro Cichero|2q0e
David White|3l231u
John Deehan|211u
Charlie Mitten|251t
Emmanuel Latte Lath|0713
Sylvio Pirillo|3r3a
Jordi Lardín|1k3k
Jesús Seba|1s1o
Oleh Matvjejev|3231
Raffaele Maiello|1c0m0519
Federico Hernán Domínguez|3q38
Marco Sala|013h02
Luciano Sánchez|1p3k
Fabián Basualdo|3q38
Claudio García|3q2i
Július Korostelev|07000h0d0s
Fabio Sciacca|0i190v
Marcelo Djian|3r3c2i
Carlos Diarte|1n1s1l
Óscar Téllez|3k1l1o
Matteo Rubin|080g160d11090f
Daniel Bilos|3q37
Cristiano Lombardi|0411
Jordy Gaspar|2i2j
Édouard Kargu|2m3i
Jimmy Bloomfield|1x22
Bruno Germain|3i2h2g
Omar Sahnoun|2m3i
Luka Adžić|2y35
Justin Lonwijk|2y32
Alberto Dossena|0r11
Kosi Saka|2d28
Rubén Da Silva|370x04383s
Pitu|1j1n1p
Ernesto Lazzatti|3q37
Adolfo Gori|0l3h000h1h
Ahmed Ouattara|362s
Miguel Ángel Bustillo|1j1s3k
Abderrahman Ibrir|2m3i2h
David Bardsley|3l26
Ömer Rıza|1x22
Enea Zuffi|3h0009
Mário Silva|2r3m
Fabio Paratici|0h0u0n
Gustavo Albella|373b
José Luis Ribera|1p1r
José Cobos|2l2g
Stéphane Ziani|2m1p
Marcel Dib|2m3i2h2j
Giovanni Fanello|0i02050t09
Mark De Man|2y3o
Issa Cissokho|0k0b
Warren Barton|3l1z
Jack Sharp|21203l
Oskar Rohr|273j
Peter Reichel|2e3j
Gerhard Kleppinger|282a
Sabin Ilie|2u1l
John Dempsey|1w25
Edwin Dutton|3j1z
Ray Crawford|3l22
Pio Ferraris|3h00
Julian Gray|1x25
René Fenouillière|1j3i
Roger Mendy|2j13
Jean-Claude Billong|1b170y
David Vidal|1p1o
Božidar Bandović|3035
Armando Álvarez|1k1p3k
Marcos Vales|1p1s1m3k
Luis Miguel Ramis|1p1i1m
Ratko Kacijan|3p34
Pierre Pleimelding|3i2k2j
Domenico Maietta|1a081c0m15001d0r1g0f
Mascarenhas|2q2s
Francesco Cozza|0e0b0j020t0s0y11090v
Derek Temple|203l
Harry Bradshaw|3l1v1y22
Barry Bridges|1w3l
Frank Blunstone|1w3l
Alberto Pomini|0h0n0f
Marcelo Leite Pereira|0i3a
Willis Edwards|3l23
Ambrogio Pelagalli|07020u03
Mariano Torres|373c
Alessandro Orlando|0e0600020w0d0a1e0c
Alfonso Rodríguez Salas|1j1s3k
Beniamino Di Giacomo|1f0z013h051h09
Damjan Đoković|080z120o14
Kujtim Shala|3p34
Rinus Bennaars|2p3n
Nicola Caricola|0k0b0009
Carlo Nervo|083h0o
Carlo Reguzzoni|083h
Fabio Pisacane|1f1a0e0g0x0b19
Enrico Sardi|0b3h
Volkmar Groß|3j2a
Edoardo Mariani|0b3h0402
Fernando Ferretti|3r39
Gerry Daly|241t
José Marcelo Januário de Araújo|3c2r1s
Oliverio Jesús Álvarez|1n3k
Jimmy Allen|213l
Joaquim Santana|2q3m
José María Amorrortu|1q1s
José Puig Puig|1j3k
Iselín Santos Ovejero|3q1k1s
José Antonio Salguero García|1i1m
Paco Clos|1j3k
Goran Milojević|351o
Leonardo Sigali|341o
Marcello Gazzola|181a0i0d0n0p
Marco Crimi|0k080z14
Marquinhos Gabriel|3f3c39
Orazio Rancati|0z0b010d0t1g
Epifanio Fernández Berridi|1r3k1l
Moussa Koné|071a0z1713
Pintinho|3r1m
Jimmy Bannister|1u1t
Cor van der Hoeven|2n3n
José Carlos Tofolo Júnior|18390c0v
Syarhey Herasimets|323133
Marcos Rogério Ricci Lopes|3a39
Andreaw Gravillon|181b01130n
Carlos Morete|3q37381m
Género Zeefuik|2n2o
Venancio Pérez García|1q3k
Alípio|2q1i
Nicolò Casale|0r0f
Moreno Ferrario|1a050311
Ingo Hertzsch|2d292e3j2f
Manfred Bockenfeld|3j2b
Knut Reinhardt|29283j
Bernd Hobsch|3j2b
Ianis Zicu|010d
Andy Cunningham|1z2x
Mirko Antonucci|1303
André Hoekstra|2p3n
Jorge Comas|3q37
Carlos Mac Allister|3q37
Davide Fontolan|080e0b010d0c
Paco Fortes|1j3k
Stephen Hughes|1x202526
José-Karl Pierre-Fanfan|2j2g2x
David Burrows|201v22
Daniele Mannini|0l0j05100a11
Félix Quesada|1i3k
Emmanuel Ledesma|1c0b0y
Filip Janković|0i0d35
Dietmar Beiersdorfer|2d3j0t2b
Armin Görtz|2e3j
Heiko Scholz|293j2b
Giuliano Giuliani|0q050c0f
Charles Takyi|2d2a
Zvonko Milojević|2y35
Élton José Xavier Gomes|3f3c
Gary Williams|212326
Rob van Dijk|2p2o
Cor van der Gijp|2p3n
Francisco Carlos Martins Vidal|3c39
René Eijkelkamp|2z3n2o2a
Stefano Guberti|180k0r030a1109
Maurizio Iorio|180k0l06170b010u03090f
Willamis de Souza Silva|2g3b
António José Bastos Lopes|2q3m
Michel Adopo|070e09
Jan Klaassens|2p3n
Hugo Guerra|373s
Johnny Brooks|1w3l1y
Birger Maertens|3o2z
Murat Şahin|2v2u
Jan-Arie van der Heijden|2n2p
Fernando Henrique|3r39
Ricardo Soares Florêncio|3r39
Thomas Manfredini|07080i060b0n1h0c0v
Lucio Filomeno|010c
Christian Thielsen Keller|0409
William Aitken|001z2x
Rodrigo Alvim|3a2c
Lilian Brassier|2e2h
Juan Armet|1n1m3k
Marko Pajač|0e0r
Carlos Grossmüller|0j2a3s
Kay Voser|3625
Sebastián Saja|3q0l1s
Davide Mandelli|0g0o1109
David Sesa|0j051h
Giuseppe Vavassori|080i3h00
Marco Reich|3j352b
Nenad Lalatović|31352c
David Sommeil|2m1u2h
Chris Powell|3l242622
Tony Hateley|211w1v
Alex Forbes|1x25
Karim Laribi|080z1725010h0n0f
Eddie Kelly|1x24
Miljenko Mumlek|3p34
Henry Giménez|083s
Paulo Luiz Beraldo Santos|3c3a39
Raman Chibsah|15000d0n
Matías Defederico|3q3c
Rob Wielaert|2n2o
Vasil Shkurtaj|2n04
Billy Koumetio|2i1v
Juan Maldonado Jaimez Júnior|1x3r3a3b39
Julio Zamora|3q38
Tabaré Silva|1m3s
Juan Antonio González Crespo|1k3s
Serhij Ščerbakov|312s
Bilal Kısa|2u2t
Jérôme Bonnissel|2m1p252h2x
Ciro Polito|071a0i130y0n
Michael Rabušic|1c0r0f
Brian Talbot|1x253l26
Daniel Fernández Artola|1j2p
Archimede Morleo|081c0j
Cristóbal Martí|1j3k
Indiana Vassilev|213e
Enrico Alfonso|0g0x0116100p0v
Francisco Gallardo|1p1m
Tomasz Iwan|2p2o
Álvaro Rodríguez Ros|1k3k
Bernd Martin|273j
Josef Pöttinger|273j
Sylvain Monsoreau|2i2j
Alan Wright|2123
Catilina Aubameyang|1f020t1g
Mike Duxbury|203l1t
Cédric Roussel|3o0l
Alec Lindsay|3l1v
José Alves|3c39
Fabio Bazzani|080l3h04120r130a1h0p
David Lopes|3d2r
João Paulo Andrade|2r2s
Mitchell van der Gaag|3f2o
André Luís Garcia|2q3r2h3b39
Koen Daerden|3o2z
Walter López|1b0l0j143s22
José Calado|2q1n3m
Cândido de Oliveira|2q3m
Iván Carril|1j1p
Umberto Malvano|0002
Linus Hallenius|0b0w
Wellington Aparecido Martins|3c3b
Eros Pisano|0b0h100f
Cristian Raúl Ledesma|2d3q3038
Jimmy Davis|1t26
Fons Bastijns|3o2z
Jefferson Andrade Siqueira|061512
Simone Vergassola|0a1109
Matteo Gianello|0g050a110f
Cody Drameh|0b23
Jonathan Bachini|0l3h000j0d110c
Emilio Badini|083h1h
Davide Baiocco|0l0i0x000r0u0s11
Nedo Sonetti|0s0y14
Jean-Alain Fanchone|0c26
Filippo Maniero|18070l020w0h0d2x0a090p0f
Massimo Piloni|0013
Alberto Cavasin|071a0k0z0w1h1e0f
Mark Yeates|241y26
Paulo Bernardo|2q2w
Arnau Comas|1j361p
Oumar Dieng|2k2g0a
Dave Hickson|21201v
David James Webb|1w2422
Kevin Carlos|360e2l
Tony Currie|3l2326
Danny Wallace|3l1t
Tim Iroegbunam|2120
Răzvan Sava|090c
Juan Gauto|361p
Gabriele Perico|070e0z120o
Mario Sampirisi|0g0b020v
Jesús Herrera Alonso|1i1r3k
Iñigo Larrainzar|1q3k
Fabrizio Di Mauro|1a063h040t03
Jasmin Agić|3p34
Alberto Marchetti|180e3h000c
Esteban Herrera|371d
Wallace Reis da Silva|3c3a
Pedro Valentín Mora|1j3k
Patryk Peda|0h1h
Ognjen Mimović|2u3533
Frank Verlaat|2n3n2b
Antonio Bocchetti|1c15050d130u0y0n
Nicky Ajose|231t
Fabian Sporkslede|2n0g
Samuel Johnson|2y2u
Vedin Musić|0q160w091e
Manuel Belleri|07080m040j1h0c
Adriano Bassetto|070z3h0a110v
Gastone Bean|0b3h02050u1h
Marco Rossi|0k0z160d0r0a11
Stefan Kutschke|2f2c
Darko Butorović|3p2r
Renato Marin|2g03
Saffet Sancaklı|2v2u2t
Ferdi Vierklau|2n3n
Roel Wiersma|3n2o
Mamadou Diakité|0q1c
Alfonso De Lucia|120o050d0y
Erwin Stein|2e3j
Salvatore Masiello|180k1d0h0u090c0p0v
Marijan Buljat|3p34
Riccardo Bonetto|18080m000412
Vilson Džoni|342a
Pierpaolo Bisoli|0l0e0m0r
Fellipe Bastos|2q2o
Mauro Bicicli|0l0i0b010d0v
Mark de Vries|2324
Richard Cresswell|2324
Luca Crecco|04161319
Pasquale Domenico Rocco|0e0x010r10091e0p
Roberto Bordin|070z050d0u141g0v
Massimo Brambilla|080e0o0d0t1109
Pasquale Bruno|0q06000j09
Henrique Dourado|3a39
Günay Güvenç|2v2t
Heinz Steinmann|3j2b
Giacomo Tedesco|080i050h0s0y
Tomáš Vestenický|1603
Jordan Graham|2125
Kingsley Boateng|0k0i02
Saulo Decarli|1a12
Hallam Hope|201u
Alain Oyarzun|1s1r
Ewandro|3b0c
Roberto Sosa|18371d050c
Gianfranco Matteoli|0e0q013h0r0t0a
Senah Mango|2h2j
Goran Drulić|1s35
Pietro Carmignani|0q060005
Moris Carrozzieri|070k0j0h0a
Catê|3a0a3b
Luís Carlos Quintanilha|3r3c
Fabio Ceravolo|070d100s19
Ezekiel Henty|020r14
Kevin Méndez|0r03
Xavier Gravelaine|3i2h2j2g26
Racine Coly|0l2l
Washington Tais|1n3s
José María Orúe|1q3k
Ignacio Castillo|0k06150j10
João António Ferreira Resende Alves|2q2g3m
Antonio Montico|1f0k3h000c
Sam Sodje|2326
Dominique Casagrande|2g1m
Álvaro Ampuero|0w0d0y
Hernane|3f3a3b
Zenon de Souza Farias|3r3c
Pol García Tena|1j0q0x1c000v
Lukáš Zima|0b120r0t0p
Willian Lanes de Lima|1n3a
Juan Lozano|2y1i
Jean Cornelis|2y3o
Accursio Bentivegna|180q0h
Hudson Rodrigues dos Santos|3b39
Mamadou Tounkara|1c040y
Samuel Firmino de Jesus|2y3b2b
Franco Cordova|1a0l0i013h04030y
Sanchez Watt|1x23
Mickey Thomas|1w20231t
Juan Vairo|370038
Dries Boussatta|2n3n
Ronald Graafland|2n2p
Ariel Rojas|3q38
Paul Goddard|3l1z22
Amara Simba|3i2k2j2g
David Córcoles|1j1l
Paulo Almeida|2q3r3c39
José Luis García Traid|1n1s3k
Willians Domingos Fernandes|3c3a0c
Tonći Kukoč|0l0q12
Alberto Frison|0i150b0y0a1e0v
Jordi Vinyals|1j1n1p1o
Toninho Guerreiro|3r3a3b39
José Percudani|3q1k
Clément Diop|3e3d
Jean-Noël Huck|3i2l2g
Stéphane Dumont|2k2j
John Doherty|241t
Piet Romeijn|2p3n
Fernand Boone|3o2z
Pieter Collen|3o2p
Jordi Pablo|1k1o
Mychajlo Mychajlov|3231
Ribair Rodríguez|3711
William Prunier|2m3i1t2h05
Gabriel Hauche|3q0g
Steve Watson|21201z
Marcos Corrêa dos Santos|3r3a
Adrian Piț|10031g
Ronny Gašperčić|3o1n
Elpídio Barbosa Conceição|3a2h3b
Ricardo Noir|1j37
Leandro Amaral|3r3c063a3b
Hany Said|0k061d
Oscar Dertycia|3q06
César Belli|3r3c2g
Jersson González|2t38
Nabatingue Toko|2m2l2g
Ivan Gvozdenović|2z35
Joshua Perez|0612
Gennaro Ruotolo|0b3h12
Roberto Stellone|150b0j050d0s09
Francisco Lojacono|3q063h030a0v
Marco Zanchi|070k080g001d0c0f0v
Fabiano Lima Rodrigues|2u0b0r0s3b0v
Vágner Rogério Nunes|3r033b39
James Debbah|2y2i2j2l2g
Franck Gava|3i2i2j2g
Grégory Paisley|2l2g
Jérémy Taravel|342k
Procópio Cardoso|3r3b
Ismael Urtubi|1q3k
Luis Tevenet|1k1m
Armin Bačinovič|0h0f
Juan Mercier|3f3q
Miloš Bursać|2i35
Silvano Raggio Garibaldi|0b10
Alin Stoica|2y2z11
Djalma Dias|3r39
Simone Edera|0d0p
Lamin Jallow|0z0g
César Láinez|1s1o
Martijn Reuser|2n3n
Jorge Daniel Martínez|3q371s38
Joško Jeličić|3p341m
Roberto Vieri|080600030a
Edgar Pacheco|2q3m1i
Sandro Mendes|2r1o
Carlos Arano|0r3811
Fernando Uribe|0g3a
Juan Funes|373038
Paolo Dellafiore|0z010w0h0d0r1114091e
Marc Pfertzel|3612
Lionel Potillon|2g1r
Cees van Kooten|2k3n
Sandro Grande|0l15
Jakob Friis-Hansen|2d2m2k
Salvador Ichazo|0k0b09
Gonzalo Barreto|040y
Tom Soetaers|2n2y3o
Fabio Caserta|070i0z0j0h
Célio Silva|3r3c3a
Tomislav Rukavina|3p340p
Pedro Paulo de Oliveira|3r39
Hugo Ventura|2r2s
Txomin Nagore|1q1k
Savvas Gkentsoglou|0k120a14
Piet Ouderland|2n3n
Mohammed Aliyu Datti|020o0w11
Biurrun|1q1r
Juan Krupoviesa|372h
Milivoje Vitakić|2k35
Finn Porath|2d2a
Senna Miangue|0e01
Çağdaş Atan|362v
Matías Donnet|370p
Bruno Rodriguez|2j2g
Roland Mitoraj|2m3i2g
Philippe Fargeon|2m3i
Luís Trochillo|3r3c
Abdesselem Ben Mohammed|2m3i
Simone Lo Faso|060h11
Amato Ciciretti|050d03
Filippo Melegoni|070b13
Orji Okwonkwo|080l
Mamadou Coulibaly|0h130y190c
Éder Luís|2q3b
Carlos Marinelli|3709
Adriano Rossato|2r1r
Constantin Nica|071a0z
Alfons Groenendijk|2n1u
Paul Bodin|1w1z
José García Castro|1i381m
Berasaluce|1i1r
Danny Webber|231t26
Claude Quittet|3i2j2l
Jurrie Koolhof|3n2o
Dennis Șerban|1l1o
Eugenio Fascetti|0800041d
Gaëtan Huard|2m2h
Lluís Pujol|1j3k
Aad Bak|2p3n
Manfred Schwabl|273j
Abderazzak Jadid|0k0l0x0d13100y0v
Jorge Rinaldi|3q3738
Henri Biancheri|3i2j
Alexander Bade|2d28
Bernd Dörfel|2d3j
Roger Van Gool|3o2z
Willi Lippens|283n
Iwan Roberts|2426
Hamílton de Souza|3r2s
Sergio Castelletti|063h041909
Richard Boucher|3i2h
Leonardo Colella|3c00
Wilson Carlos Mano|3r3c
Cristian Borja|3a35
Antonio Gómez Pérez|1i1m
Ricardo Bango|1m3k
Juanmi García|1p1i1s3k
Sven Neuhaus|2d2f
Cor Veldhoen|2p3n
Christopher Buchtmann|251v
Miguel González Pérez|1k1n1s3k
Alan Sheehan|2324
José Travassos|3m2s
Víctor Trossero|3q372j38
Torbjörn Jonsson|1n0603
Rune Börjesson|000h
Antonio García Navajas|1i3k
Antonio Sabato|18013h09
Brian Montenegro|2322
Cesare Poli|0e010v
Robert Kiernan|2x26
César Brito|2q3m
Jacques Novi|3i2h2g
Claudemir Vítor Marques|3r3c1i3b
Eduardo José Gomes Camessele Mendes|2q2r3m
Ferruccio Mazzola|0601040p
Fosco Becattini|0b3h
Francesco Renzetti|0z0b0w
Wayne Brown|2426
Giorgio Frezzolini|18070g01040j02160c0p
Giorgio Venturin|1k0e3h040509
Raymond Atteveld|2022
Juul Ellerman|3n2o
Heraldo Bezerra|1k373k
Humberto Rosa|00050w0a
Ignacio Salcedo|1k3k
Ivan Martić|140f
Federico Casarini|18080e
Lucas Mugni|3q3a
Mario Giubertoni|010h0f
Nemanja Mitrovič|0801
Nicolas Viola|0h0s19
Pedro Herrera|1q1s
Mário João|2q3m
Vincenzo Camilleri|0l0s
Raúl Machado|2q3m
Roger Carvalho|080b3b
Salvatore Esposito|0m063h05110f
Sergio Santarini|013h03
Bobby Davison|2324
Wilde Gomes da Silva|3r39
Ben Sheaf|1x22
Federico Baschirotto|180x0j
Matteo Bruscagin|020o
Ugo Tomeazzi|01160o0509
Vincenzo Guerini|0l063h
Henri Skiba|3i2j
Frank Berghuis|2t3n2o
Jean Carlos Dondé|2d2p
Lennard Sowah|2d1x
Luca Clemenza|18000w
Arno Steffenhagen|2n2d3j
Yves Mariot|3i2i2l
Pasi Rautiainen|272b
Roger Scotti|3i2h
Kyle Scott|1w1z
Xian Emmers|0x01
Alfredo Donnarumma|0l0i0q0m130y
Theo Bücker|282a
Itamar Batista da Silva|3a3b
Alberto Perea Correoso|1k1j
Antonio González Álvarez|1k3k
Narcís Martí Filosia|1j3k
Juan Francisco Rodríguez Herrera|1k1s1m3k
Manuel Zúñiga|1m3k
Dave Bacuzzi|1x1u
Hans Boskamp|2n3n
André Luciano da Silva|3911091e
Carlos Veglio|3q37
Fausto Pari|013h16050d0u0a1h
Francis Piasecki|3i2g
Paul Bracewell|20253l1z
Marco Macina|1f08020d0t
Mehmet Yozgatlı|2v2u2t
Ken McNaught|21201u
Dejan Stojanović|081c
Pietro Accardi|0l0m0h0a
Guillermo Sanguinetti|20043s
Marc-André Kruska|282z
Andrea Sottil|070i060b0s090c
Raphael Martinho|180i0z0f
Tomas Švedkauskas|18061303
Des Bremner|2125
Bálint Bajner|281622
Ilombe Mboyo|3o1i
Cléber Américo da Conceição|3r39
Paulão|2q3r
Bradley Orr|201z
Bernard Zénier|2m3i2h
José Luis Pérez-Payá|1k1i1r
Geraldo Dutra Pereira|3r2g2r
Enzo Menegotti|3h0216030c0f
Diethelm Ferner|3j2b
Jeroen Simaeys|3o2z
Claudio Bellucci|081216050a0p
Stein Huysegems|3o2p
Alessandro Vogliacco|0x0b000w
Marco Olivieri|0m00
Jacopo Dezi|0k1c0m050d0r
Nahuel Valentini|181214
Jean-François Jodar|3i2i
John Mortimore|1n1w
Laurent Courtois|3d2i22
Viktor Budjanskij|181a000j0s0c
Rafael Scheidt|3r2w3c
Colin Coosemans|2y2z
César Vinício Cervo de Luca|0i0g0x0w
Giuseppe De Luca|070k
José Daniel Ponce|3q37
Mick Harford|1w3l1z
Marco Ezio Fossati|180k0e020o0r0f
Matt Smith|2523
Lys Gomis|1817150j1h09
Manuel Lanzarote|1j1s
Dirk Heinen|292e
Filipe Oliveira|1w0d09
Dominik Schmidt|2e2b
Cliff Holton|1x26
Kurt Niedermayer|273j
Jan Mulder|2n2y3n
Johnny Dusbaba|2n2y3n
Jimmy Greenhoff|231t
Jon Sammels|1x24
Ibrahim Maaroufi|010v
Karim Bridji|2n2y
Carlos Matheu|3q070e11
Lúcio Carlos Cajueiro Souza|3r3b
Jesús Méndez|3q1j3738
Giancarlo Camolese|040w0s090v
Ivan Vukomanović|2m35
Marco Negri|080e120r2x190c0v
Douglas dos Santos|3r3c
Douglas Packer|001311
Oliver Kragl|1c17152c
Pedro Antonio Sánchez Moñino|1p1s
Pedro Martins|3m2s
Terry Dyson|251y
Vic Groves|1x1y
Cyrille Pouget|3i2h2g
Alan Devonshire|3l2622
Peter Boeve|2n3n
Bobby Gould|1x22
Balázs Balogh|0m0j
Rui Bento|2q3m2s
Simone Colombi|070e160w0h0d
Ádám Simon|0k0h
Walter Erviti|3q37
Michael Hughes|1u22
Vic Nurenberg|2i2l
Ilija Ivić|303509
Willie Stevenson|1v2x
Willie Young|1x1y
Cedric van der Gun|2n28
Luciano Alfieri|021e
Bernard Pardo|2m3i2k2h2g
Marcello Agnoletto|3h160w0a1e0v
Giuseppe Materazzi|0k000j0s
Nicolás Colazo|3q37
Toni Grande|1i3k
Ricardo Mangas|2m2s
Wolfgang Kraus|272e
Gerhard Siedl|36273j
Peter Grosser|273j
Mirko Savini|1806050h
Marko Mlinarić|3p34
Phil Boyer|3l1u
Nicolas Plestan|2k2j2a
Mark Crossley|251t
Matthias Lepiller|060f
Burak Kaplan|292v
Pat van den Hauwe|201y
Miloš Dimitrijević|0g35
Sherjill MacDonald|2n2d2y
José Pérez|1j1l1o
Beyruth|3r3c3a
Ivair Ferreira|3r3c
Rafael Obrador|2q1p1i09
Virginio De Paoli|0l3h0002100p
Rolando Zárate|3q1i38
Piet Fransen|2p3n
Patrick Cubaynes|3i2h
Léonard Specht|2m3i
Gustavo Franchin Schiavolin|0j2a
Raffaele Ametrano|1a0e1c0m0b001d050y0c0f
Ivan Fatić|180z0g0m0b010j0y0f0v
Eddy Baggio|1f180i06100y140v
Daniele Balli|0m100y19
Ruud Brood|2p3n
Diego Perrone|0i3s
Paulo César de Araújo|3b39
Joe Nagbe|2j2l
Gabriel Charpentier|181a150b0d0s
Rareș Ilie|0m2l
Alessandro Zanoli|0b050y0a
Tom Taiwo|1w23
Lilian Nalis|0g24
Gianluigi Savoldi|070z00120a0v
Fernando Viola|080e0b0004
Benito Boldi|0i0z001h
Paul Stewart|3l1v1u1y
Gordon Hill|3l1t
Malcom Adu Ares|1q1s
Armando Miranda|0i3c3a00
Federico Nieto|0b2x0f
Moacir Bastos|3a0p
Stefano Torrisi|1k083h2h160d0t0s09
Marc Nygaard|0l0i0v
Facundo Sava|3725
Sandro Hiroshi|3a3b
Daniele Vantaggiato|0k081c120w0d1309
Enea Masiero|010a
Gianluca Festa|0e0103
Dan Ekner|1k062h2o1h
Massimo Brambati|0k0m0h1909
Giorgio Morini|013h0203
Washington César Santos|3r3c
Durval|3r39
Pedro González Martínez|1k1m
Simone Giordano|180u0a
César Carignano|3q36
Davide Bassi|070m0b0d0n1409
Mark Edusei|0k0i0j0u030a09
Elia Legati|1c022j0w0d0p
Mel Sterland|3l232x
Enrico Fantini|080g0x06001216090p
Horacio Peralta|0e3a3s
Axel Tape|292g
Nicola Belmonte|0k0i0r110c
Valerio Virga|180h03
James Walker|1y22
Sébastien Hamel|2h2j
Piet van der Kuil|2n3n2o
Olivier De Cock|3o2z
Gérald Cid|2m2l
Ikechukwu Kalu|02100a
Oscar Moens|0b3n2o
Valmir Nafiu|2d36
José Vitor Moreira Semedo|0e2s
Paul Telfer|2w23
Tiago Calvano|1j0r
Kiatprawut Saiwaeo|2z1u
Johan Zuidema|2n3n
Silvino Bercellino|00120o0h
Amarildo Souza do Amaral|0z043b09
John Thorrington|291t
Grégoire Puel|2i2l
John Jairo Mosquera|382b
Mauro Bressan|0k0e0q06170b020r0p
Alessandro Calori|0l0r100c0p
Grégory Dufer|3o2z
Henk Houwaart|2z3n
Javier Fernández Abruñedo|1j1p
Sergio Cidoncha|1k1s
Giuseppe Papadopulo|0k04120y
Massimiliano Cappioli|07080e3h0h0r030c
Emmanuel Cascione|0z060d130s22
Riccardo Cazzola|070z120r
Petar Mamić|3415
Paulo Costinha|2r2s
Marcello Castellini|080m3h0d0r0a
Emidio Cavigioli|3h09
Gabriele Cioffi|181409
Mirko Gori|150d
Adewale Wahab|0t0319
Gérson da Silva|3r39
Nicanor Sagarduy Gonzalo|1q3k
Liam O'Brien|1t1z
Jonathan Carril|1k1j1p
Ashley Ward|241u
Manlio Scopigno|050y
Lee Martin|2w1t
Alun Evans|211v
Luca Valzania|070z13
Johnnie Jackson|1y2622
Andree Wiedener|2e2b
Karamoko Cissé|071b0f
Roberto Tancredi|0l001219
Leonardo Morosini|0l01
Carlos Embalo|0l0j0h
Caio Rangel|0e3a
Gaston Camara|0k0l0116
Ismail H'maidat|180l030v
Daniel Kenedy|2q2g2r
Gustavo Campanharo|060f
Rafael Páez|081v
Alessio da Cruz|2n0d
Juan Manuel Ramos|0i0d
Matteo Ricci|0r0314
Manuel Torres Jiménez|1n2a1o
Harmony Ikande|020o
Jean-Jacques N'Domba|2i2h
Lorenco Šimić|0m0a
Isaac Carcelén|1n1s
Juan Ramón Fernández|3q2838
Ibán Espadas|1q1s
David Pirri|1j1p1s
Andrea Mei|0g1c010u
Dick Schneider|2p3n
Mohammed Sylla|2w24
Daniel Chiriță|3133
Marcelo Cañete|373b
Roberto Monserrat|3q38
Josep Moratalla|1j1p
Vasyl Pryima|1509
Jonas Portin|180w0d
Almir Pernambuquinho|373r3c063a0b39
Roberto Dias|3r3b
Tomás Guzmán|1c001d0u111419
Filippo Costa|0g10
Roberto Crivello|150014
Wladimir Rodrigues dos Santos|3r3c39
Rudolf Nafziger|273j
Roni Kalderon|2n2p
Arturo Calabresi|0l120314
Nicolas Haas|070h
Alessandro Piu|0m14
Davide Succi|080z0g0q020w0h1h
Juan Manuel Delgado Moreno|1k1p
Antonio Ghomsi|1a0b1d0r0y11
Steve Olfers|2p2o
Loris Dominissini|1d0t1g0c
Gilmar Popoca|3a3b39
David Fernández Miramontes|2w1p1m
Daniele Zoratto|0l0z3h0w0d
Pablo Ricchetti|3819
Eloge Koffi Yao Guy|1c010d
Idrissa Touré|002f
Óscar Álvarez|1j1n1p
Gene Gnocchi|0b0d
Ricardo Verón|1c0s0y11
Alberto Fontana|070k0z0g01050h1h
Ângelo Mariano de Almeida|3c1c170j0d11
Fabio Moro|0g020o0d0y09
Davide Possanzini|0l0i0x0h0s0a09
Giuseppe Scurto|0g0h030a1h1e1g
Michele Paramatti|08000t1h
Davide Moro|0m120y
Dieter Elsneg|150a
Jon Harley|1w252622
Michel Kreek|2n3n0w0r
Bruno Mazzia|0l00040r0s0p
Carlos Miguel|3r3b2s
César Caneda|1q1m
Manuel Vasques|3m2s
Paulo Roberto|3r3c3b39
Canhoteiro|3r3b
Erik Kuld Jensen|2k2i2h
Serhiy Pohodin|3231
Serhij Popov|3133
Marco Malagò|0g0b111g0p
Delém|3r38
Marcelo Escudero|3q38
Ricardo Ribeiro Fernandes|2r2s
Steve Guppy|2w3l23241z
Fabrice Moreau|2h2g35
Tiago Gomes|2q3m
Federico Rodríguez|080b0u
Juan Manuel Díaz Martínez|383s
Anastasios Aulōnitīs|1830
Stefano Rossini|070q0x060b010j0d0u0t190c
Simone Tiribocchi|1f071b0g0m040j11090v
Francesco Modesto|18081c0b0w0h0d130s
Germán Pacheco|1k37022b22
Gabriel Cedrés|37383s
Luc Sanders|3o2z
Leonel Pilipauskas|1k3s
Rodrigo Baldasso da Costa|323a3b
Antonio Longás|1j1s
Nicolás Corvetto|1g0c
Franjo Prce|0l04
Jeff Blockley|1x3l24
André Rey|3i2l
Fabrice Fernandes|252h2x
Albert Vanucci|3i2h2j
Angelo Hugues|2i2j
Éric Pécout|3i2j2g
Yoan Severin|002i
Christian Capone|0713
Saša Ilić|2322
Flávio Pinto de Souza|3r39
Giuseppe Colucci|2m0l0i0z0g171216130s030f
Gianluca Signorini|0b120d100319
Wim Hofkens|2y3n
Milorad Ratković|1m35
Moisés García|1s1m1o
Alberto Vitoria|1i3k
Alex Dias|2g3b
Andrea Soncin|18071a060w0r090p
Demetrius Ferreira|2h05
Artur Correia|2q3m2s
Martín Domínguez|1j3k
Francisco García Hernández|1i3k
Djavan Anderson|2n04
Russell Osman|3l24
Paulo Sérgio Gralak|2m3c
Ernesto Mastrángelo|3q3738
Carmelo Micciche|3i2h
Fred Pickering|203l
Daniel Horlaville|3i2g
Daniel Solsona|3k1l
Roberto Rambaudi|07170b3h040r091e
Fabijan Komljenović|3p342a
Fabrice Poullain|3i2j2l2g
Francesco Flachi|1f0k0l0m060a
Santiago Aragón|1i1s
Georges Casolari|3i2j
Giovanni Galeone|0o0c
Sebastián Fleitas|1i1m
Josh Bowler|2030
Carlos António Gomes|3m2s
Carlos Xavier|3m1r2s
Jacques Faivre|3i2l
Norbert Nachtweih|272e
Jean-Luc Dogon|2m3i
Nabil Taïder|0q0d
John Salako|253l
Gérard Buscher|3i2l
José Caeiro|1r1l
Dieter Schatzschneider|2d2a
Helmut Winklhofer|2927
Siegfried Reich|282c
Jacques Pereira|2r3m
Manuel Arteaga|0h0d
Keith Weller|1w3l241y
Mickey Walsh|202r
Ali Güneş|2v2u
Nicolás Domingo|0b38
Philippe Redon|2m2g
Gavin Peacock|1w1z
Phil Chisnall|1v1t
Alan Empereur|06120f
Jérôme Gnako|2m3i2j2l
Bruno Renan|3r311o
Alfredo Santaelena|1k1p1m
Fernando Martínez|1p1m3k1l
Jordy Brouwer|2n1v3n
Pierluigi Frattali|1a150d030f0v
Pierre Dréossi|2k2l2g
Michel Mézy|3i2k
Daniele Fortunato|070k00090v
Željko Pavlović|2y3p34
Arturo Di Napoli|0m011d050h0u0y110p0v
Raymond Victoria|272p
Said Ahmed Said|0b010o
Dino Fava Passaro|08050y1e1g0c
Luca Mezzano|07080l0g010r0s091e1g0f
Tony Kay|203l
Agustín Gisasola|1q3k
Wilson Francisco Alves|3r39
Željko Adžić|3p34
Saidu Adeshina|0t19
Severino Lojodice|0l0x000o030a
Juan Fernández|1n1m
Ted MacDougall|1v1t22
Ezio Vendrame|050w111h0c0v
Bruno Pizzul|0i0x0c
Ángel Clemente Rojas|3q37
Oleksandr Babij|3133
Giampiero Maini|1f18083h0j020d030p0v
António Pacheco|2q3m0t2s
Antonio Manicone|170b013h0h0r0c
Andrea Rispoli|0l0j0w0h0d0a19
Radoslav Kirilov|0g0x0p
Carlos Barisio|3738
Claudio Merlo|06013h0j
Daniel Adejo|0s0v
Robert Gucher|150b100v
Roger Albertsen|2p30
Orazio Russo|0i0j0w0r1h
Carlos Julio Martínez|1j1o
Claiton Machado dos Santos|0k080g1c02
John Curtis|241t
Rúben Lima|2q34
Egidio Guarnacci|063h03
Francisco Pineda|1i1s3k
Giovanni Martusciello|0i0m0b0h
Giancarlo Danova|070i06021409
Giulio Nuciari|020o0a19
Howard Gayle|251v1z
Jorge Gabrich|3q1j
José María García Lafuente|1q1j1n
José Ricardo da Silva|030a0v
José Ángel Rojo|1q3k
Juan Gómez Taleb|1g0f
Gustavo Lombardi|3q38
Niccolò Zanellato|1c02
Ignacio Uribe|1q3k
Giuseppe Pillon|000w141e
Gabriel Moya|1k1m3k1l
Michele Ferri|070e0z020h0a1g0v
Giuseppe Aquaro|0g17
Marco Mancosu|1b0e0m0j
Leo Štulac|0m0d
Mario Ielpo|0e0b040211
Mario Killer|3q1n
Luciano Marangon|013h0005030f0v
Luigi Danova|0z0q3h000j09
Luigi Giorgi|18070z0h1114
Elio Rinero|0k0b00040s0y1h0f
Moreno Longo|0e0g09
Massimo Rastelli|1a0q050u0s
Niccolò Galli|1x08060d09
Dante Crippa|0l000w0t1h
Massimo Giacomini|0l0b04021g0c
Roberto Mozzini|08013h09
Rafael Galhardo|2y3a39
Ralph Milne|1t22
Santiago Villafañe|371i
Seninho|2r3m
William John Anderson|211t
George Moncur|1y22
William Negri|080b3h0h0v
Sérgio Ricardo Messias Neves|3g3c2u
Mehdi Léris|0g00
Carlos Curbelo|3i2l
Mervyn Day|212322
Sam Abouo|3f2j
Danilo Soddimo|1f15130y0a
Frank Neubarth|3j2b
Germán Hornos|1m3s
Sven Kmetsch|2d3j2a
Ugo Ukah|0d0t
Alois Reinhardt|29273j
Thomas Wolter|3j2b
Jürgen Milewski|2d3j
Erdal Keser|282t
Herbert Waas|2d29083j
Victor Simões|2z3a
Andrea Esposito|080z0b0j12
Antônio Carlos Capocasali|3c3a
Juan Carlos Álvarez|1m3k1l
Ignacio Conte|1m3k
Enrique Martín Sánchez|1j1o
Sebastián Cruzado|2q1n3k
Diego Ribera|1m1l
Ceyhun Eriş|2u2t
Chris Crowe|3l23
Emilio Morollón|1i3k
Giangiacomo Magnani|000w0r0n
Jean Ferreira Narde|3c3a3b
Kees Krijgh|3n2o
Dragan Mladenović|2x1r35
Emanuel Rivas|0k12140f
José Gálvez Estévez|1n1l
Cristian Lema|2q37
Damir Krznar|3p34
Daniel Ciofani|150d0r13
David Hodgson|3l1v
Dido|3a39
Tommy Baldwin|1x1w1t
Mike Hooper|241v1z
Franco Signorelli|0m0y1419
Fábio Paím|1w2s
Raúl Dos Santos|3s1o
Fernando Mendes (calciatore 1937)|3m2s
Filippo Falco|1b080e0z0j0r130s35
Francisco Bizcocho|1n3k
Alan Davies|1t1z
Nathan Kabasele|2y09
Andrea Pisanu|080e0d110f
Víctor Torres Mestre|1n2m1i
Eddy Gnahoré|181c050h0r
George Robb|3l1y
Ali Bouafia|2i2h
Frank Pingel|2u2k1z
Anselmo Robbiati|1f0q06010o050r
Bastian Schulz|2f2c
Ricardo Batista|252s
Erick Ferigra|1809
Leigh Bromby|2326
Fabrice Fiorèse|2i2h2g
Dušan Đokić|2z35
José Tavares|2q2r3m
Bart Carlier|2j3n
Antonino Asta|3h0o050h09
Antonino Barillà|0d0s0a
Angelo Martino Colombo|0e001d0f
Sebastián Alabanda|1n3k
José Antonio Ramos Huete|1j3k
Hussain Shae'an|3g3f
Miguel Ángel Raimondo|3q38
Rohan Ince|1w25
Alexandre Licata|2k2j
Julian Joachim|212324
John Beresford|1u1z
John Burridge|211u1z
Berkant Göktan|272v2t
André Betta|2m3i
Adilson dos Santos|1n1m35
Paul Vandenberg|2y3o
Ivan Franceschini|0z0g0b2h0d0s0y09
José Maria Pedroto|2r3m
Kevin Agudelo|060b
Kevin Horlock|1u22
Vítor Baptista|2q3m
Gaizka Larrazabal|1q1s
Zakaria Eddahchouri|1p2p
Rod Wallace|232x
Anthony Basso|1b0c
José Gonçalves|360p
Manuel Ruiz Sosa|1k1m3k
Gerhard Poschner|280p
Federico Almerares|3q3638
David Hopkin|1w23
Carlos Renato de Abreu|3r3c3a39
Minervino Pietra|2q3m
Mílton Alves da Silva|3r38
Nathan Blake|2324
Neale Cooper|212x
Sebastián Cejas|180m06100311
Paul Beesley|231u
Graham Roberts|1w3l2x1y
Somália|3g2p39
Sergio Zárate|2d1f3q
Alberto Fontanesi|3h041h0c0f
Raúl Madero|3q37
Brian Close|1x23
Ron Henry|3l1y
Feyyaz Uçar|2v2u
Vicente Piquer|3k1l
Salvatore Molina|070z17160r
Francisco Copado|2d2e
Luca Castiglia|0z0m000t1h090v
Carlos Alcántara|1p1o
Reece Brown|1t26
Rui Correia|2r3m2s
Hans Weilbächer|2e3j
Richie Wellens|241t
Jim Furnell|1x1v
Michael Mutzel|2e2c
Ben Marshall|241t
Róbert Feczesin|180l0w
Massimo Agostini|1f0z02050d0314
Alessandro Agostini|0e0m061119090f
Ángel Castellanos|3k1l
Peter Hermann|2d29
Erich Maas|273j
Herbert Laumen|3j2b
Martín Rivas|010r3s
Juan José López|3q3738
Jan Everse|2n2p3n
Wyn Davies|1u1t1z
Héctor Canteros|3q3a1o
Frederico Rodrigues de Oliveira|3r3a
Christian Cellay|3q37
Jürgen Cavens|3o2h
Michele Mignani|0o0a111h1g
Felice Piccolo|0g0q0m00040s14
Pavão|2r3m
Albert Gemmrich|2m3i2k2l
Nicolò Napoli|1b0e001d0s
Alessandro Renica|050a0f0v
Luca Ariatti|18070g060j130t
Vincenzo Sicignano|0g150j0h0d
Manuel Coppola|0i0z0m0b0j1d0d0y111909
Domenico Penzo|0k1b0l000o050u030f
Carmine Coppola|153h121d0y1h1g0v
Alessandro Tuia|040o0y
Darko Anić|2z35
Luis Alberto Romero|0e38
Jess Vanstrattan|1f0g000f
Marco Zambelli|0l0m
Dudu|3r1m
Rildo de Andrade Felicissimo|3c39
Marco Migliorini|1a0g0q09
Mariano Pulido|1m3k
Álex Petxarroman|1q1p1r
Suf Podgoreanu|0314
David Nish|3l24
Rodney Marsh|253l1u
Gustavo Bartelt|2103
Cyril Rool|2m2h2j2l
Richiard Vanigli|1f0m0j1202
Florian Myrtaj|0z160r0n0f
Alan Maybury|2324
Pierluigi Orlandini|070l010j020d0p0f
Olivier Renard|16050c
Michael Javier Ortega|1j29
Damián Macaluso|0i380a0p
Valentino Lai|0h0y1g0p
Emerson Ramos Borges|120w0s
Mykhailo Stelmakh|3231
Ebenezer Annan|0835
Simone Farina|0i03
Diego Ângelo|0b39
Martin Lejsal|0w0s0p
Donald Agu|2e0y
Filipe da Costa|230t
Riccardo Zampagna|070i1d0r0n11191g0v
Yaser Yıldız|2v2t
Eros Beraldo|0z0b020w
Erminio Rullo|010j1d16051g
Erminio Favalli|0x1701000h
Alessandro Bernardini|0g120d0y
Maximiliano Pellegrino|070z
Joris Van Hout|2y3o
Axel Konan|0j09
Silvano Benedetti|180h0d0309
Stefano Bettarini|080e0g06013h0d0y0a0p
Lorenzo Bettini|0l0104160h030c
Francesco Di Mariano|0j03
Félix Lacuesta|2m2k2i2j
Jamie Clapham|23241y
Nicola Caccia|1f070k0q0m0b16050u
Gianfranco Bozzao|06000u0y1h
Haris Škoro|3409
Mauro Bonomi|080e0z0x040509
Giancarlo Cadé|070e0i3h0s
Najib Ammari|2h14
Markus Anfang|292a
Tamer Tuna|2v2t
Andrea Tabanelli|0e0z0j230w10
Javier Escalza|1q3k
Orlando Trustfull|2p3n
Andrea Campagnolo|180e0i0z0b0s03111g0v
Angelo Caroli|0i00
Hans van der Hoek|2p3n
Nicolas Andrade|0c0f
Marco Calderoni|180k0g0j0h0u
Goran Tomić|0s0v
Stefano Carobbi|060j02
Xabier Eskurza|1q1j1l
Cesarino Cervellati|083h
Giovanni Cervone|1a0l0b0d030f
Nicola Mora|0k17050d130u1409
Vinny Samways|201m1y
Vincenzo Chiarenza|071a0k00040a1g0c
Maurizio Ciaramitaro|1a0z0g12160h0d0y0v
Domenico Caso|06013h04050r09
Leandro Ávila|3g3r3a
Wilson Gottardo|3r3a3b
Roberto Cevoli|0z1c160t0s09
Lúcio Flávio|3b39
Raul Plassmann|3r3a3b
Mattia Mustacchio|1f180l0r0a0v
Alejandro Escalona|2q3809
Jack Barmby|241t
Seyi Adeleke|040y
Ian Storey-Moore|3l1t
John Bailey|201z
Francisco Güerri|1s3k
Gil Baiano|3r2s
Benedito de Assis da Silva|3r3b
Cabralzinho|3a39
Jorge Domínguez|3q372l
Jimmy Melia|3l1v
Paul Harrison|231v
Giorgio Turchi|080e0z000v
Federico Dionisi|15121d0y
Juan Antonio Deusto|1q3k
Klaus Matischak|2a2b
Juan José Jiménez Collar|1i3k
César Gómez|1i03
Edson Luis da Silva|3c2h2s
César Henrique Martins|2q3a
Julian Michel|2k2i
Gabriele Moncini|0z00
Matteo Fedele|0k0z17
Mike Newell|20241v22
Magnus Troest|21070b0d
Manuel Gavilán|1n080u
Mirko Pigliacelli|150h0d130s030n
Elos Elonga-Ekakia|2y2z
Zoran Ban|170013
Stefano Seedorf|2n0o
Andrés Schetino|0612
Dave Clement|253l
Davide Di Molfetta|1b02
Didier Christophe|3i2k2j
Orestes Júnior Alves|3b39
Danijel Hrman|3p34
Mariano Juan|2n38
Volodymyr Horily|3233
Pedro Silva|3c392s
Pascal Testroet|2a2b
Iranildo|3r3a
Manel Expósito|1k1j
Mario Zanabria|3q37
Michael Anderson Pereira da Silva|323a39
Jorginho Paulista|372o3b0c
André Leone|3c110v
Alejandro Da Silva|170c
Aírton Pavilhão|3r39
Alberto Márcico|3q37
Patricio Toranzo|3q1j38
Sebastián Sosa Sánchez|0m0h
Claudiomiro Estrais Ferreira|3r3a
Ernesto Torregrossa|0l0q1c0o100a0c0f
Louis Floch|3i2j2g
Grégory Lacombe|3i2j
Antonio Oviedo|1k1i1m
René Gardien|3i2k
Dennis Tueart|3l1u
Frank Wignall|203l
Patrick Drewes|282c
Francesco Scardina|180z0g1c000v
Juande|1n14
Dany N'Guessan|242x
Sebastián Prediguer|3q372r
Edoardo Soleri|0314
Joachim Fernandez|2m020o0c
Frank Oliver Ongfiang|2m0z0h0p
Sébastien Pérez|2t2h
Robert Englaro|0717
Leandro Bonfim|2o2r3b
Marko Perović|1f0x0535
Toni Moral|1j1i
Fabiano Pereira da Costa|3r3b39
Guus Haak|2p3n
Alexis Ferrero|3q38
Luciano de Souza|3c3039
Gert Claessens|3o2z
Filipe Gomes Ribeiro|0q060j0w0r0311
Leonardo Migliónico|0j120u0a
Antonio Paganin|0708010a0c0f
Zoran Njeguš|1k1m35
Luca Di Matteo|1c0j0w0h130v
Gerard Kerkum|2p3n
Abdurahman Al-Obaid|3g3f
Ton Blanker|2n1s
Matteo Guardalben|18160h0d0u0a1e0f0v
Cané|0k05
Luca Vigiani|0806120s
Krassimir Čomakov|0x0j
Peter Lübeke|2n2d
Árpád Fazekas|2y27
Leonardo dos Santos Silva|2p3a
Matías Caruzzo|3q37
Maksim Demenko|3233
Martín Cardetti|2g38
Pablo Barzola|3q38
Cristian Chávez|1j05
Francisco Javier Sánchez Broto|2w1s1o
José Borello|3q37
Julián Velázquez|3q0h
Serge Dié|1a1b2l0s
Jos Volders|2y3o2z
Joël Muller|2i2l
Manuel Giandonato|0z000j120w0d130y0v
Bodinho|3r3a
Enrique Vidallé|3q37
Mingo|1j1n
Roman Maksymyuk|3233
Gordon Nutt|1x2o
Roberto Belangero|3r3c
Michele Rinaldi|070k1b0d0c
Leonardo Talamonti|070438
Denis Glavina|3234
Ivan Artipoli|170416130a
Reinier Kreijermaat|2p3n
Nicola Pasini|0b140p
Wolfgang Solz|2e3j
Bernard Guignedoux|2j2g
Danny Clapton|1x3l
Alain Cantareil|2h2l
Jan Koprivec|0k0e0r0c
Arnaud Dos Santos|2m2k2j
Stéphane Oméonga|2y1a0b
Pierre Desiré Zebli|18010r
Filippo Bandinelli|060r
Risto Vidaković|1n35
Angelo Pagotto|1c0m02050r0t0a091g
Adriano Novellini|07080e000h
Darío Scotto|3q37
Giuseppe Taglialatela|1a0k1b06050h1119
Joe Haverty|1x2w
Wélton|3a3d
Bruno Siciliano|0k3r000p0v
Yanik Frick|120r11
Des Lyttle|2426
Jordan Stewart|2426
Christian Coste|3i2k
Clayton Ferreira Cruz|2r2s
Dario Grava|3i2l
Vicente Pernía|3q37
Francesco Statuto|3h0w0u03090c
Francis Camerini|3i2l
Francis Meynieu|2m3i
François Ludo|3i2j
Robertinho|3r3a
Gérson Caçapa|0k2u0j
Giovanni Invernizzi|0q0t0s0a
Giovanni Romano|000c0p
Jean-Claude Bras|3i2g
Jean-Marc Ferratge|2m3i2j
Jean-Pierre Destrumelle|2h2g
Jean-Pierre Dogliani|3i2h2j2g
Jean Gallice|2m3i2i
Arie van Lent|2e2b
Jonny Otten|3j2b
Filip Tapalović|3p2a
Marco Ferreira|1k2q242r3m
Iacopo La Rocca|041e
Volkan Ünlü|2v2a
Michael Woods|1w23
Pascal Gastien|2h2l
Darren Peacock|1z22
İlyas Tüfekçi|2u2t2a
Ralph Brand|1u2x
Raymond Keruzoré|3i2h
Raúl Conti|070k002j3809
Roberto Zywica|3q38
Roger Jouve|3i2l
Joël Henry|2k2l
Lamberto Leonardi|071b001603
Marc Molitor|3i2l
Gabriel Amato|1n372x38
Horacio Ameli|383b
Ivan Rocha|1k3b
Eusebio Ríos|1n3k
Nuno Miguel Prata Coelho|2q2r
Omar da Fonseca|2j2g
Pancho González|372l
Pasquale Luiso|1f1a0g0j130u0y0a090v
Philippe Tibeuf|3i2j
Andrés Mendieta|1p1i1o
Roy Präger|2d2c
André Gumprecht|290j
Giovanni Vastola|08010u0v
João Baptista Martins|3m2s
Alan Waddle|241v
Arthur Milton|1x3l
Hans Segers|2o1y
Stéphane Collet|2l1r
Tommy Wright|1u1z
Martin Novoselac|3430
Yves Triantafyllos|3i30
Zoran Jovičić|0a35
Ángel Rambert|3i2i
Raffaele Bianco|0k1b00160r0u14
Fabio Gatti|0i0x16050r0v
Massimo Pedrazzini|1d020y191g
Anthony Marchi|00091y0v
Alessandro Nista|1f230d1009
Antonino Ragusa|0z0b130s0y191e0f0v
Boadu Maxwell Acosty|0g06160t
Bruno Giorgi|0h0t
Alessandro Longhi|0l0n1g
Alessio Sestu|1a0k0l0g040s0y0a111e0v
Amador Lorenzo|1j1i
Andrés Martínez|080j3s
Jimmy Payne|201v
Dionisio Villalba|1p0c
Cosme da Silva Campos|3r39
Daniele Croce|0z0m13
Egon Horst|2d2a
Luuk Balkestein|2p3n
Anthony Edgar|1g22
Ednilson|2q03
Davide Pinato|07020o0u0a
Chiquinho Carlos|2q3a
Enzo Ferrari|0b120o0h0c
Enzo Gambaro|0z0602050d0t0s0a1g
Fabio Petruzzi|080l3h030c
Bernd Gersdorff|273j
Fernando Nélson|212r3m2s
Francesco Mancini|0k170405100y
Gianluca Sansone|0k08150a0n1109
Gonzalo Díaz Beitia|1q1k1j
Joel Acosta|371311
Jacinto Santos|2q2r3m
Ivanílton Sérgio Guedes|3r39
Ivo Pulga|080e160d0v
Jorge Theiler|3q38
José Albornoz|3q38
José Luis Pavoni|3q38
José María Lasa|1q1s
José Roberto Marques|3r3c3b
Juan José Valencia|1q1m
Luis Costa Juan|1i1s
Luis Coll|1j1l
Javier Subirats|3k1l
Jesús García Pitarch|1l1o
Lamberto Zauli|080x160h0a0v
Jesús Galván Carrillo|1m1o
Jesús García Sanjuán|1s1o
Xavier Roca Mateo|1j1o
Andrea Ardito|080q0j1109
Lorenzo D'Anna|0g0q060u1e
Lucas Correa|1a04
Luciano Zecchini|0l3h020r0a09
Luis Alfageme|1b0l0x0w1319
Luis Prais|1j3s
Manuel Martínez Canales|1q1i1s3k
Marco Landucci|1a0l06010d0p0f
Martín del Campo|383s
Nenad Sakić|0j0a35
Nicola Ravaglia|0z0x0d1h0v
Pierluigi Ronzon|073h0402050a
Mick Martin|1t1z
Milton Luiz de Souza Filho|3r0q3a
Moreno Roggi|1a0m063h
Mustafa Arslanović|1834
Narciso Soldan|0i0102091e1g
Fabrizio Ferron|07080q01020a0f
Matteo Scozzarella|070d1419
Pasquale Schiattarella|1f0k120a1409
Óscar Arpón|1j1n
Roberto Fernando Frojuello|3r383b
Hugo Coscia|3q3738
Raffaele Pucino|1a0g05130n
Rui Filipe|2r3m
Salvatore Matrecano|1b17050d0r0c
Sergio Pellizzaro|070m010h0r03
Vito D'Amato|0i0z150104030f
Simone Ganz|180q0002130f
Ally Dick|2n1y
Davide Bariti|1a051g0v
Emmanuel Gyasi|101409
Cosimo Nocera|173h
Slobodan Škrbić|2k35
Patrick Ciurria|1114
Simone Bastoni|1114
Aílton da Silva|0k3c
Stephan Paßlack|2e3j
Anderson Alves da Silva|3r3a
Oleksandr Spivak|3133
Pascal Borel|2f2b
Thomas Kroth|2d282e3j
António Morato|3m2s
Bill Dodgin, Jr.|1x25
Anthony Barness|1w22
Andrea Luci|1806001213
Jesuli|1r1m
Alessandro De Vitis|06160w0d0a1h
Alessandro Martinelli|0l160a0p
Antonio Vutov|0j0c
Juan Sabas|1k1n
José Félix Guerrero|1q1r
Manuel Alfaro|1k1o
Danny Granville|1w231u
Danny Cadamarteri|20252324
Darren Caskey|1y26
Chris Day|1y26
Bright Addae|181c0d
Raffaele Di Fusco|0j05090v
Marcelo Tejera|370e3s
Božidar Senčar|2734
Carlos Peruena|1n3s
Damir Milinović|3p34
Damián Rodríguez|313s
Emilio Guerra|1k1j
Juan José Urruti|3q1l
Francesco Zampano|130a0c0f
Francisco Palmeiro|2q3m
Paolo Tornaghi|0q01
Sani Emmanuel|040y
Matteo Gentili|070s140v
Pierre Vermeulen|2p3n2g
Ralf Weber|2e3j
Narciso Doval|3q3a
Dževad Turković|3p34
Rod Belfitt|202523
Willie Bell|2324
Gabriel Neves|3b3s
Horst Heese|2d2e
Emídio Rafael Augusto Silva|2r2s
Michaël Goossens|3o0b2a
Ramiro Rodrigues Valente|1k3r39
Juan Carlos Rojo|1j1n3k
Diego Centurión|030c
Enric Ribelles|1j3k1l
Gabriele Corbo|0814
Ian Bishop|201u22
Jackie Sewell|213l
Marko Mitrović|0l1w
Michael O'Grady|3l23
Clive Walker|1w25
Marino Defendi|070k0g0j
Antonio Esposito|360e
Kenny Dyer|1x1y
André Anderson Pomilio da SIlva|040y
Juan José Enríquez Gómez|1k1j
Francesco Di Tacchio|1806150r10
François Grenet|2m2l
José Juan Luque|1k1m
Adrian Mihalcea|0b0f
Jorginho|3r39
José Carrete|3k1l
Adrián Lapeña|1p1r
Juan Planelles|1i1s3k1l
Julián Rubio|1j1m
Stefano Cugurra Teco|030a
Neil Cox|2126
Neil Shipperley|1w26
Engin Verel|2y2u2t2k
Mihai Bălașa|1c03
Mark Brown|2w2x
Luis Miguel Escalada|372r
Carlos Alberto Alves Garcia|362q
Dan Petersen|2n2y2j
Mário Moinhos|2q3m
Nicola Bellomo|180k0g14090v
Lee O'Connor|2w1t
Frédéric Roux|2m2i
Ken Shellito|1w3l
Nigel Spackman|1w1v2x
Christian Bassila|2i22
Manoel Morais Amorim|3r3c
David Balleri|0q0j120w0d0a
Emanuele Filippini|080l04120h0d1e
Juan Carlos Menseguez|382c
Javier Yubero|1n1r
Trevor Benjamin|2426
Viv Busby|251z
Mert Yılmaz|272f
Victorio Cocco|3q371p38
Franco Tongya|002h
Tony McNamara|201v
Uendel Pereira Gonçalves|3c3a
Pietro Ghedin|0i060413110p
Attila Ladinsky|2y1n2p
Attilio Tesser|0i050r1e0c
Erhan Önal|272u2t
Stewart Robson|1x22
Thorsten Legat|2e2a2b
Benno Möhlmann|2d2b
Andrea Agostinelli|071a0b040j1605
Juan López Hita|1m3k
Mino Serrano|1i1m
Giancarlo Alessandrelli|0706000t19
Wilhelm Sturm|283j
Theodor Redder|283j
Björn Runström|080g0625
Klaus Gerwien|3j2c
Márcio Bittencourt|3r3c
Roberto Bisconti|3o0o2l
Edgar Borges Olivera|2k3s
Đorđe Milić|2v35
Željko Vuković|3p34
Samassi Abou|2i22
Cédrick Fiston|2m2g
Daniel Ravier|3i2i
Nico Frommer|2e2f
Fabiano Medina da Silva|070j0o0w14
Jesús Tato|1j1s
Roberto Costa Cabral|3r39
Aílton Delfino|2q3b
Harald Wapenaar|2p0c
Kingsley Umunegbu|08020y
Frits Soetekouw|2n3n
Simon Laner|0e0f
Salvatore Lanna|080g3h020t0s09
Erhan Albayrak|2u2b
Enrico Annoni|2w0q0309
Franco Baldini|0k081713
Cristian Arrieta|0b0j
Giovanni Azzini|0l3h0w
Ricky Hill|3l24
Alex Calderoni|070z0o0w091e1g
Ray Lewington|1w25
Warren Bradley|3l1t
Chris Whyte|1x2322
Gennaro Scarlato|1c15051419090c0v
Chris Fairclough|231y
Fernando Orsi|040d0311
Lorenzo Tassi|0l01
Vinicio Verza|0z0q00021e0f0v
Antonio Balzano|0k0e0z13
Christian Brand|2b2c
Matías Masiero|0b10
Malcolm Allen|211z26
José Taira|3m1m
Vitor Saba|0l1c3a11
Michael Francis O'Halloran|2w2x
Daniel Dumbrăvanu|0b1d111h
Andrea Compagno|0i09
Colin Gibson|21241t
Mirko Conte|011d050u0a0p0v
Sébastien Faure|2i2x
Carlo Dell'Omodarme|0q000d1h
Jon Macken|1u1t
Giuseppe Zaniboni|070z0x000o
Matevž Vidovšek|070s
Luigi Turci|0z0x0a1e0c
Alessandro Dal Canto|08000r091e0p0v
Claus-Dieter Wollitz|292a2c
Miguel Martínez|1j1s
Mario Barluzzi|0i01021e
Marco Antonio De Marchi|080q0003
Daniele Corvia|0l0m0j031119
David Speedie|1w241v22
José María Lumbreras|1s1r
Pablo Niño|1n1i
Jaime de Almeida|3r3a3b
Bruno Caires|2q2s
Jesús Muñoz|1k1p1s
Yeremay Hernández|1p1i
Matteo Serafini|0l0i0x0m12020u110p0v
Robinho Júnior|0b39
Paul Shaw|1x3l
Leozinho|3r30
Tibor Szalay|1j2v1m
Paul Ramírez|180c
Bernard Boissier|3i2i
Jon Iñaki Aspiazu|1q1p
Teodoro Matos Santana|3b39
Corrado Benedetti|080i0z120r
Sauro Tomà|0k0l1409
Marco Bernacci|18080z121609
Gianluca Musacci|0i0m150w0d14
Ferdinando Sforzini|181a0k041605130n0c0f0v
Daniele Berretta|1f070l0e030v
Guglielmo Burelli|08000c0v
Sergio Buso|080e0w10
Bruno Limido|071a080z000j
Raoul Bortoletto|0e0m063h031e
Moreno Aoas Vidal|3c0c
Paulo Sérgio da Costa|2m012r0s0p
Tommaso Bianchi|180g23160u0n
Roberto Landi|160u11
Garry Parker|2124
Filippo Carobbio|071a0k0b0s1114
Daniele Carnasciali|07080l063h140p
Juriy Cannarsa|1512130s0y
Lorenzo Morón|1n1m
Stefano Vecchi|011h14
Daniel Bessa|080q010f0v
Faisal Bangal|1807
Luis Alberto Acosta|383s
Sergio Campana|080v
Andrea Catellani|0i160t0n14
Gustavo Lazzaretti de Araújo|1w1e0c
Ronaldo Soares Giovanelli|3r3c
Rodrigo José Queiroz Chagas|293r3c
Renato Cipollini|070l0q0m06011h
Jesús María Zubiarraín Arguiñano|1k1r
Sam Byrne|201t
Alberto Pelagotti|0l0m10
Filippo De Col|0z02140f
Francesco Forte|0x010r1014
José Pablo García Castany|1j1s
Jan Hable|1806
Warren Aspinall|2120
Daniele Ragatzu|0e0f
José Broissart|3i2i
Nicola Madonna|18070q0w140v
Mark Farrington|202p
Rab Douglas|2w24
Bruno Carvalho|3r3a
Ronald Huth|1v0v
Vanderson da Silva Souza|3a3b
Andoni Lakabeg|1q1o
José Manuel Sempere|3k1l
Andrea Maccoppi|0u0a
Alberto Bica|383s
Fahri Tatan|2v2u
Gianvito Plasmati|070i1c17110v
Paolo Viganò|0l000o0h03
Carlos Ángel López|3q3738
Júnior César|3a3b
Henri Toivomäki|2n07
Olavo|3r3c39
Mattia Aramu|0b1211090p
Lars Müller|282f
Marcos Ariel de Paula|070k1b0g171d020w
Joel Untersee|0l0m00
Alberto Pérez Zabala|1q1k
Robert Rico|2m3i
Ettore Gliozzi|0z0w100n11
Nabil Jaadi|2y180c
Pietro Ceccaroni|0w14
Andrea Fulignati|0z1h
Enrico Baldini|180114
Tiago Casasola|0q2503
Giuseppe Panico|0z0b
Enzo Concina|0z0o0u
Mourad Bounoua|362e
Dávid Ivan|0k0g0a
Marko Muslin|2j2l35
Diego De Ascentis|070k0q120209
Mustafa Yücedağ|2n2u2t
Paolo Vernazza|1x26
Ricardo Bagadur|0l060y
César Laraignée|3q38
Gino Orlando|3r3b
Andriy Kovtun|3231
Francis Severeyns|3o10
Frédéric Peiremans|2y3o1r
Luis Liendo|183714
Juan José García Granero|1i1s
Vedran Ješe|3p34
Massimo Zappino|0i0g0q1715
Riccardo Maniero|180k0i001319
Juan Antonio|180l0d380a
Johnny Gorman|1u1t
Lucas Simón|130u
Geraldo Cleofas Dias Alves|3r3a
José Cano López|1j1n1s3k
Niels Bennike|0b1h
Gennadiy Popovich|3133
Mauricio Sperduti|3q0h
Edison Suárez|1s3s
Víctor Zapata|3q38
Gian Filippo Felicioli|18020r0f
Gennaro Tutino|1a0k050v
Francisco Javier García Verdugo|1k1p1s1l
Raşit Çetiner|2u2t
Francesco Margiotta|000o0p
Arthur Yamga|0g1311
Davy Oyen|2y3o2o
Ranko Stojić|2y34
Ab Fafié|2p2o
Luís Loureiro|3m2s
Nordin Jbari|2y3o2z
Sébastien Piocelle|1c0f
Éric Cubilier|2j2l2g
Gustavo Vassallo|2l0h
Sébastien Carole|232j2l22
Stefan Schwoch|12051h090p0v
Stefano Fanucci|1f12130319
Tomi Petrescu|1824
Anderson Sebastião Cardoso|3c3a
Leandro Caruso|380c
Riccardo Perpetuini|0x1c17040y
Francesco Pratali|0m1109
Francesco Valiani|0k08120d11
Mario Martiradonna|0e0t
Simone Aresti|0e13
Carlos Alberto Bianchezi|073r
Sebastián Rosano|0e3s
Davide Grassi|0d1g
Pedro Beda|3c3a
Boiadeiro|3r3c3a
Konstantinos Loumpoutis|0r11
Tommaso Vailatti|3h1219091e0v
Luciano Zavagno|1f0i1009
Gustavo Reggi|1c0s
Rey Volpato|0k0m00120w0u11
Patrick Colleter|2m2h2g
Kevin Lacruz|1n1s
Salvatore Foti|180l0m0j1d0u0a1e0c0p0v
David Brocken|2y3o
Raúl de La Cruz Chaparro|3q38
Walter Rodekamp|3j2a
Massimo Paci|1f180l0b000j0d101119
Saša Stojanović|2o35
Vlado Kasalo|3p34
Alassane També|0b2g
Dinho|3r1p3b39
Walker Américo Frônio|2n3c
Mirnes Šišić|3035
Daniel Kofi Agyei|1b06
Peter Kemper|3n2o
Elvis Hammond|2524
Alan Neilson|251z
Geoffrey Claeys|2y3o2p
Frans Bouwmeester|2p3n
Felice Natalino|1c010f
Bruno Basto|2q2m2p
César Falletti|080h19
Sandy Martens|3o2z
Giammario Piscitella|0m0b161303
Wilhelm Huberts|2e03
Ettore Mendicino|180q1c040y11
Cristian Melinte|0h0u
Bernard Gardon|3i2k2j
Bernard Lefèvre|2k2h
Kevin Hitchcock|1w2622
Georges Peyroche|3i2k
Giovanni Crociata|0l02
Yusupha Bobb|0g0w
Luca Vido|070w0r
Miguel Maza|170s
Edmur Ribeiro|3r3a
Aleksandar Ilić|2y2z35
Alex Cropley|1x211z
Aminu Sani|072z
Koen Sanders|3o2z
Andrea Lombardo|070r
Antonio Percassi|070z
Víctor Sotomayor|3q0f
Joaquín Parra|1k1n1i
Diego Crosa|3q1n37
Michel Valke|2p2i3n2o
Dante Micheli|06171h
Tiago Pereira|2q2r
Fabrizio Ficini|0k0m060a
Val Baiano|3a39
Frédéric Meyrieu|2m2h
Giuseppe Patrucco|0b000o0d
Olivier Doll|2y3o
Tommy Craig|211z
James Chambers|2426
Jason Crowe|1x23
Thomas Hengen|2v282c
Jean-Pierre Bade|2m2h
Jimmy Meadows|3l1u
Joseph Allon|1w1z
Johnny Wheeler|3l1v
Matija Boben|121319
Henrik Nielsen|2u2k
Josip Gašpar|3p34
José Delfim|2h3m2s
Abdullahi Nura|0r0314
Timo Röttger|292f
Steffen Karl|281u
Klaus Stürmer|2d3j
Stefan Reisch|362z3j
Richard Kreß|2e3j
Homero Guaglianone|043s
Roger Quenolle|3i2g
Matt Jackson|2026
Peter Beadle|1y26
Les Sealey|211t22
Robert Lemaître|2m3i2k
Robert Péri|2m3i
Ferry Koczur|3i2l
Lauro Toneatto|0m11
Luc Sonor|3i2j
Lyazid Sandjak|2l2g
Daniel Jara Martínez|0b0h
Marco Zamboni|0g1c000j16050s0a1h140c0f
Michel De Groote|2y3o
Héctor Berenguel|1p1m
Antoñito|1n1m
Patrick Delamontagne|3i2h2j
Daniel Ola|0z0g04
Ramón Vázquez García|1p1m3k
Michel Pavon|1n2m
Alexander Laas|2d2f2c
Dieter Frey|272b
Domingos Alexandre Martins Costa|2q3m2c
Mark Fotheringham|2w25
Marco Di Loreto|060r09
Giuseppe Mazzarelli|0k1u
Vittorio Tosto|181a0m060b050u0y0a09
Émile Antonio|2i2l
Rui Rodrigues|2q3m
Ron Tindall|1w22
Aldo Osorio|1c0j
Aleksandar Kocić|0m0r35
Petar Mićin|0g0c
Éric Guérit|2m2j2l
Živan Ljukovčan|2u35
Agnaldo Cordeiro Pereira|2y3c
Akande Ajide|02030p
Alberto Ginulfi|0x06030f
Alberto Giuliatto|0j0d1e0p
Ronnie O'Brien|1c00
Filippo Boniperti|181c0m000d
Renato Pilipović|3p34
Silvester Sabolčki|3p34
Sergio Fortunato|3q0r
Stéphane Mahé|2w2g
Stanley Ibe|1f0b
Virgílio Marques Mendes|2r3m
Yannick Fischer|2m2h
Yves Chauveau|3i2i2j
Dario Passoni|0g0112050u110p
Fausto Rossini|07080i0q122l0a0c
Dennis van Wijk|2n2z
Antonio Mazzotta|0i0z1c0j0h13
Antonio Rigamonti|070q0x1d02
Amedeo Mangone|0k080l020d0u03
Andrea Orlandini|063h050t
Andrei Frascarelli|1k1n3a39
Battista Rota|07081h
Valentin Năstase|18080b0h
Claudio Foscarini|070u1e
Corrado Grabbi|1f0g0b001d1619
Ruud Kaiser|2n2l
Riccardo Allegretti|1a0k1b0g0q0m02160o0t1g0p
Caetano Prósperi Calil|0i1c0615120y3911
Daniele Russo|0r13
Davide Gavazzi|1a0q020a190v
Diego Raimondi|0r10
Carlo Osti|071a000u0c
Carlo Sartori|1b080j1t1h
Casuco|1i1s
Celeste Pin|060r110f
Francesco Signori|160a0v
Dominique Rustichelli|2k2h2l
Edmilson Gonçalves Pimenta|2g2r2s
Egidio Morbello|011d031h
Fernando Ansola|1n1r3k1l
Fernando Tirapu|1q1l
Frédéric Tatarian|2h2l
Gianluca Sordo|0k020h100t09
Franco Superchi|063h030f
Giorgio Dellagiovanna|0l01
Giovan Battista Pirovano|063h0f
Ian Ross|211v
Gregor Židan|3p34
José Germano de Sales|3r3a0b02
Juarez de Souza Teixeira|080q0j110c
Manolo Hierro|1j1n
Ismael Santiago|1j1n
Leandro Guerreiro|05130y
Héctor Demarco|083s0v
Ignacio Lores Varela|180k0h100v
Giuseppe Marchioro|020d
Giuseppe Massa|1a010405
Giuseppe Volpecina|06050h100f
Andrea Zanchetta|0g0x17010j0s0v
Giuseppe Cozzolino|0g0q0x0j1h
Giuseppe De Feudis|0z0q010j0w09
Mark Falco|1w2x1y26
Luigi Martini|3h041211
Mario Facco|1a01040d
Manuel Etura|1q3k
Marco Romizi|0k060t
Mariano Echeverría|3q37
Mario Maraschi|080e0604020a0v
Liam Graham|180o0v
Luca Luzardi|180l04050t
Luciano Abecasis|1338
Luciano Gaudino|0k15020s
Marco Aurélio Cunha dos Santos|0h1h2s0v
Nello Santin|020a090v
Osarimen Ebagua|0k0i0q1314090v
Pedro Correia|2q1c
Mirko Eramo|0k1c0m0o0u0a19
Mirko Taccola|0e011d050h131019
Mário Tilico|1k3b
Massimo Silva|180x01041d020o13
Maurizio Turone|080b0203
Maurizio Trombetta|1h1g0c
Pablo Fernando Hernández|3s0p
Paolo Poggi|1f0k0d0u03090c0p
Riccardo Sogliano|0211
Rijat Shala|0e170y
Aírton Beleza|3r3c3a3b
Robert Maah|0k0q
Rafael Tesser|1b0j
Rafael Pereira da Silva|3a1d3b
Ragnar Nikolay Larsen|0b04
Rodrigo Dias Carneiro|3g3a
Bruno Vicente|0q0w0d1e
Romeu Evangelista|3r3c
Rufo Emiliano Verga|0806040j020d0p
Silvio Rudman|370w
Simone Motta|180k0z1g0c
Vinicio Espinal|071b1c0o0p
William Douglas Humia Menezes|3r2s
Andrea De Vito|1a1d02
Ihor Zhabchenko|323133
Ihor Zaytsev|3231
Denis Kljuev|2p2a
Fabrizio Caligara|0e00
Stefano Gori|0l02
Michael Cia|071b0q101g
Stefano Salvatori|0706020d1h
Cyril Chapuis|232h
Acúrcio Carrelo|2r3m
Alex Forsyth|1x1t2x
Alessandro Zamperini|180416031922
Samuele Olivi|180z130u0y0p
Massimo Bonanni|180k0b040h13030a0v
Valur Gíslason|1x23
Anton Blackwood|1x1y
Predrag Stevanović|2a2b
Ricardo Esteves|2q0s0v
Andrea Capone|0e0y1e0v
Andrea Cocco|0e0z130s0p0f0v
Alessandro Iacobucci|0d1114
Antonio Reyes González|1n1o
Artur Santos|2q3m
Danny Thomas (1961)|3l1y
David Noble|1x2622
Eddie Lowe|21253l
Mauro Sérgio Viriato Mendes|3r3b39
Oscar Acosta|3q38
László Kaszás|1j1i0p
Bruno Martella|1c0r13100a
Bruno Urribarri|3738
Camillo Ciano|1a0z1c050w0d
Paul Dalglish|2w1v1z
Davide Adorni|0z0d
Geoff Horsfield|252324
Fred Hill|3l1u
Bernard Rahis|3i2k
Martin Hayes|1x2w
Brian Marwood|1x3l
Choe Song-hyok|060r
Enzo Ferrero|3q37
Fabio Lucioni|1b0j0s111419
Francisco Santiago Reyes|1k3a38
Beniamino Abate|1b0e011d050t0c
Bruno Abbatini|1a0z0w03
Michael Madsen|0k2c
Armando Madonna|07040u1h
Sergej Ivanovič Podpalyj|3133
Dennis Iapichino|361211
Édson José da Silva|3b35
Eleuterio Santos|1s3k
Ian Baird|231z
Franco Carrera|0i17000d1h
Kingsley Michael|080r
Heinz Gründel|2d2e
Gordon Davies|1w251u
Felipe Mesones|1n37
Jamie Day|1x3l
Horace Armitage|2u2t
Norberto Madurga|3q37
Benjamin Lawrence Gordon|1w23
Iván Moreno y Fabianesi|2r1o
Antonio Carannante|181a0j050u
Felipe Sanchón|1j0c
Marcos Vicente dos Santos|293a3b39
Jimmy Conway|251u
Marco Sala|010n
Juan Manuel Sara|0t0s
Luca Mazzoni|120w19
Jiménez|1j1n
Markus Schupp|2d36272e
Johnny Morrissey|201v
Tristan Peersman|2y3o
Giulio Zignoli|0k0e02
Zaine Pierre|0b1d
Thomas Chatelle|2y3o
Federico Pisani|070o
Zac Thompson|2023
Tjörven De Brul|3o2z
Nicolás Martínez|3q30
Luis Antonio Amuchástegui|3q38
Ali Kemal Denizci|2v2u
Michael Branch|201u
Mike Pinner|211w1t
Yannick Quesnel|2q2m2h2j
Steven Benda|2p25
Sergio Carpanesi|1f060h030a1h
Mato Miloš|0r1114
Mattia Sprocati|071c040d0r0t
Michele Cremonesi|0x1c0r
Luís Carlos Nunes da Silva|3r3a
João Paulo di Fábio|0e0q
José María Quevedo|1k1m
Didier Dheedene|2y3o
Endoğan Adili|362t
Bobby Petta|2w2p25
William Viali|1f18070z0x060j0o0h0r1e0p
Mory Koné|1c0d
Nick Rizzo|1f1v19
Nicolò Brighenti|0g1g0v
Paul Power|201u
Peter Beagrie|201u
Ray Bloomfield|1x21
Octávio Machado|2r3m
Recep Adanır|2v2t
Ricardo Perdomo|383s
Riccardo Improta|080z0g0b0w
Riccardo Piscitelli|1b02
Bengt Lindskog|010c
Givanildo Oliveira|3r3c
Ousmane Dramé|180j0w2s0p
Pietro Iemmello|1b0617150r0n14
Rajko Janjanin|3435
Ramón Montesinos|1j3k
Bernard Lambourde|2m1w
Laurent Charvet|1w1u1z
Robbie Elliott|231z
Tony Coton|1u1t26
Toumani Diagouraga|2326
José Orlando Vinha Rocha Semedo|2r3m
Zezé|3r3a
Paulo Torres|3m2s
Miroslav Tanjga|2u35
Rubenilson Monteiro Ferreira|3a2l
Ryan Watson|2024
Saša Peršon|3p34
Serhiy Datsenko|3231
Servílio de Jesus Filho|3r3c
Fernando Ávalos|36373c
Gustavo Neffa|370x00
Angelo Gregucci|3h040t09
Davide Zoboli|1b0l160o0d09
Lambert Verdonk|2h3n2o
Willie Carlin|241v
Alfredo Aglietti|0g050s0f
Axel Kruse|362e
Juca|3m2s
Jürgen Schütz|280l3j1d0309
Marco Achilli|01120o0u
Piero Aggradi|0z000o0h
Francisco Javier Sánchez Jara|1j1n
Juan José Sánchez Maqueda|1i1l
Lothar Sippel|282e
Heinz Kördell|3j2a
Uwe Hain|2d2c
Markus Happe|292a
Markus Daun|292b
Bogdan Pătrașcu|0g0w0u
Jürgen Wegmann|27282a
Bratislav Živković|0a35
Everson Pereira da Silva|2q2m2l2g
Andreu Bosch Pujol|1j1n3k
Jochen Seitz|2d2a
Gerard Bergholtz|2y2p3n
Thomas Thorninger|2o0r0c
Michele Fini|1f181a0e0i0y11
César Jiménez Jiménez|1i1s
Peter Ressel|2y2p3n2o
Moisés Matias de Andrade|3r3c3a2g
Darío Flores|0r3s
Juan Surraco|1f0j121d16090c3s
Mauro Navas|370c
Alberto Coramini|000w10
Giulio Corsini|0703
Marco Esposito|1f0k0g020o101g
Adriano Lombardi|1a0z0q0m060r0u
Davy Schollen|2y3o
Conor Clifford|1w24
Michele Arcari|0l0x
Matteo Ardemagni|18070g02160w0r141g
Gino Armano|0109
Daniele Arrigoni|1f0z111g0c
Gianluca Atzori|0m0h0r0s1909
Mirza Varešanović|2m30
Luca Fusco|1c0b1d0y
Jimmy McNulty|201v
Nicola Santoni|0k0l0z0h14
Filippo Savi|0o0d1h
Gianluca Galasso|0k15030y191g
Mikel Goti|1q1r
Simone Pasa|010w
Carl Magnay|1w23
Luigi Balzarini|070l02160u
Diaw Doudou|1f1a0k0z0r09
Federico Laurito|0m120c0p
Alessandro Sgrigna|0k010t091g0f0v
Natal de Carvalho Baroni|3r3c
Brandãozinho|2j2l39
Damiano Quintieri|0110
Davide Marchini|080e0g121h141g
Guido Onor|0004121d0o0y
Fausto Landini|181b080003
Paulo de Almeida|3r3a
Néstor Errea|3q37
Adriano Bonaiuti|0z000w0h130c0f
Andrea Giallombardo|180i1704121d0d0r03
Carlo Petrini|080z0b0j020319090f
Daniele Franceschini|0g17040j0a
Andrea Parola|180e0u100t0a1g
Simone Pesce|180i0x
Gianluca Freddi|0l0j0s0311
Ernie Taylor|3l1t1z
Steve Williams|1x3l
Andrei Coubiș|020a
Andrea Ivan|1807061712130y11
Domenico Maggiora|0e0i00030a
Manfred Kastl|2d29
Jürgen Hartmann|2d36
Joelson|071b0x100s11
Saliou Lassissi|060d030a
Davide Bottone|15090v
Detlev Dammeier|2d2c
Johaneko Louis-Jean|1q2m
Massimo Battara|080j0y0a0n1h
Giovanni Bartolucci|1c06000o1011
Vincenzo Sarno|0l170w0s1g
Carlos Pellicer Vázquez|1j1p1l
José María Martín Rodríguez|1k1j1p3k1l
Andrea Guerra|0g0o0h0y0p0f
Josef Kaczor|2e2p
Aleksandar Kristić|0y35
László Szőke|0l1g0c
Emanuel Bentil|273d
Cristian Bertani|0q0a0p
Renato Benaglia|0i06030f0v
Enzo Benedetti|0h14
Faysal El Idrissi|3f2k
Giovanni Bia|080l01050d0r0t0c
Luís Filipe|1k2q2s
Harvey Esajas|2n2p02
Djair Kaye de Brito|3g3r3c3a043b
Riccardo Colombo|0s0y091g0c
Mattia Biso|1f180i150o0a14
Mario Bortolazzi|07060b12020d0f
Floriano Vanzo|2z0d
Lamberto Boranga|0l0z060d0r0t
Giorgio Bresciani|1f07080e0x050t1109
Oscar Brevi|180q0h090p
Damiano Longhi|160w130t1e
Fabio Bonci|070z0b000d0r0t
Giorgio Braglia|0l061702160503
Alessandro Budel|0l0e0m0b0j020d14091g
José María Franco|093s
Fred Schaub|282e
Mario Salgado|1a0l1719090f
Roberto Breda|0i0b121d0d0y0a1h0c
Pierluigi Brivio|070b0o05130p0v
David Cross|1u22
Hans-Georg Dulz|2d28
Giorgio Mariani|180z060116050h0n0f
Luca Martinelli|0g0m1d
Michele Fornasier|061t130a
Maicon de Silva Moreira|120s
Victor da Silva|0l0g13
Renan Wagner|17011g
Andrea Camplone|1f0r13
Francesco Canella|060b011d0c0p
Denis Godeas|0k0g0q0x121d0h1e1g0c0p
Francesco Grandolfo|0k0g
Francesco Carpenetti|060h030a1g
Alessandro Carrozza|070j10140f
Costanzo Celestini|181a0510
Werner Weist|282b
Celestino Celio|0i0b013h020w030y
Vito Chimenti|1a040h0y
Massimo Ciocci|1f0z0b010w1h
Matteo Ciofani|180k151319
Válber|3r3a3b39
Pedro Oliveira|16102r
Bert Slater|1v26
Dimitris Stefanakos|3c30
Marco Modolo|010d0p
Andrea Magrassi|0l0a
Vinícius Freitas|040w0r
Wallyson Mallmann|1u2l2s
Imre Varadi|20231u1z
Lorenzo Stovini|0l0i0m0j0s030v
Ian Marshall|2024
Pedro Kamata|0k11
Manuel Iori|0z0g12020w1009
John McCarthy|3e3d
Giovanni Abate|1a0l0h
Ransford Selasi|0j13
Wagner Fernando Velloso|3r39
Ian Feuer|2z22
Steven Lewerenz|2d2f
Jorge Dominichi|3q38
Enrico Lanzi|0z020o0r
Karl Corneliusson|050y
Harry van der Laan|2p3n
Milan Berck Beelenkamp|2n0b
Manuel Fischnaller|000s
Christian Mouritsen|1u1z
Júlio Alves|1k2v
Pizo Gómez|1q1k
José Ignacio Churruca|1q3k
Federico Moretti|180i160w0d0a140v
Pablo Andrés González|0h11
Claudio Cabrera|3q3738
Claudio Herrera|0e1d
Krisztián Tamás|0214
Leandro Guaita|360v
Enrique Villalba|2y38
Oualid El Hasni|0o1g0v
Marco Pinato|020v
Gareth Williams|2426
Giorgio Corona|0i1d
Marco Fortin|0e01111e0v
Luciano Comaschi|0l1c05
Antonio Comi|0q0309
Maximilian Heidenreich|362e2c
Andrea Conti|1f03
Corrado Colombo|18070k0l01120u100a14090f
Marciel Silva da Silva|3c03
Matteo Liviero|000j0r
Philippe Brunel|2k2h
Bryan Verboom|2y3o
Mykhaylo Olefirenko|3231
Toine van Mierlo|3n2o
Raimundo Nonato Tavares da Silva|3r3c3a3b
Innocent Hamga|1j2h
Spase Dilevski|2o1y
Alessandro Lambrughi|1202
Hans Galjé|2n2z
Hernâni Neves|2q3m
Tomás González Rivera|1k1l
José Luis Loreto|1n1s
Julián Magallanes|0x0v
Eric Lanini|0q000w
Alessandro Micai|0k0q0h0s0y
Henk Vos|2p2o
Sergio Buenacasa|001s
Pauke Meijers|2p3n
Marcos Joaquim dos Santos|2o2s
Peet Petersen|2n3n
Richard Orlans|2y3o
Paul Courant|3o2z
Nicolò Fazzi|070z1c060r
Jan van Deinsen|2p3n
Michele Rocca|010a
Filip Raičević|120v
Alan Foggon|1t1z
Zoumana Bakayogo|242g
Jimmy Algerino|2j2g0p
Toni Kurbos|2j2l
Matthias Verreth|0k0l
Hugo Miguel Fernandes Vieira|0a2s
Volodymyr Kovalyuk|3231
Simone Gozzi|0e160t
Maximiliano Uggè|010o
Martin van Geel|2n2p
Luca Saudati|070q0m0j020o0r14
Simone Dallamano|0l0z
Luigi Lavecchia|18081c001d
Mirco Gasparetto|0g0x0m0b020w10
Tony Gale|2522
Francesco Lunardini|0d1g
Triguinho|2y1j39
Theo Klöckner|3j2b
Dimas Gonçalves de Oliveira|0g0o
Ronaldo Pompeu da Silva|0m040w0y
José Espinal|070z
Alberto Quadri|1a0l01040o0w0r14
Alan Harper|201v1u
Noel Blake|2123
Rob McDonald|2v1z2o2s
Robert Kok|2n36
Youssef Sofiane|2k22
Werner Görts|292b
Alessio Manzoni|070l150w0d14
Romano Perticone|0z0x0m1202160a0f
Davide Somma|230r
Luca Palmiero|0513
Bertrand Reuzeau|2k2h
Billy Dodds|1w2x
Alioune Touré|1u2g
Antoine Pazur|3i2k
Alain Cornu|3i2l
Fabrizio Melara|040j0s
Giacomo Calò|1b0z150a
Anton Krešić|071a0x0w
Klaus Zaczyk|2d3j
Emiliano Tarana|1f160d0r0u19
Gérard de Nooijer|2p3n
Dimitris Nalitzis|0r2s0c
Alberto Malusci|0i06170j2h
Babú|1a0i0j030y1g0p0f
Antonio Tempestilli|0q0103
Augusto Matine|2q3m
Líbero Parri|1l1o
Gary Woods|1t26
Matjaž Florjančič|0x1c0m09
Özkan Koçtürk|292u
Colin Viljoen|1w3l1u
Claude Arribas|2m2g
Cédric Anselin|2m2k
Daniel Dutuel|2m2h
Davide Dionigi|0k0q1c060216050u0t0s0a1419090v
Didier Santini|2k2h
Djibril Diawara|2j09
Doris Fuakuputu|0z0q
Dražen Biškup|3p34
Dražen Bolić|1f0y0v
Ermanno Scaramuzzi|070l000y0f
Farès Bousdira|3i2l
Filipe Ramos|3m2s
Augusto Rocha|3m2s
Frédéric Pierre|2y3o
Gaetano Fontana|1806050w0s
George McCluskey|2w23
Gino Raffin|0l00120h0p
Giuliano Musiello|071a170b00031h0f
Carlo Volpi|0l000o0h0d0r0t0a
Jean Deloffre|3i2l2g
Jürgen Rische|2f2c
Dieter Zembski|3j2b
Ian Durrant|202x
Jorge Couto|2r3m
Martin Dobson|203l
Riccardo Scimeca|2124
Raúl Nogués|2k2h2j2l
Rafael Bondi|1f1d0r0y
René Charrier|3i2h
João Manuel Pinto Tomé|2q2r3m
Juan Carlos Morrone|1a061704
Kévin Diaz|2j2l
Louis Gomis|2m2l
Luigi Riccio|1f0r0u2x0n19
Marco Pacione|070b000t090f
Mauro Minelli|070i0x150n1g0f
Nicolas Laspalles|0j2g
Nicolás Bremec|180x170v
Roland Storme|3o2z
Oscar Massei|011h1g
Osvaldo Potente|3q37
Paulo Miranda de Oliveira|2m3a
Philippe Raschke|2m2j
Pierre Phelipon|2m2g
Thomas Pichlmann|140f
Patrick Bettoni|180t0v
Milan Jirásek|010n
Adriano Fedele|08010c0f
Adriano Reginato|0e091e0v
Akeem Omolade|0t091e
Albano Vicariotto|020w0h10090v
Roland Guillas|2m3i
Samuel Quina|2q3m
Sarr Boubacar|2h2g
Aleksandar Benko|3p34
Vincenzo Traspedini|07170b000o090f
Daniele De Vezze|180k1b060b121d0h0t0309
Antonio Di Nardo|1b150w
Antonio Piccolo|17120u14
Alessandro Doga|0g0j120a
Alessandro Frara|0815001419
Alfonso Delgado|041h
Anderson Luiz Schveitzer|1f0l0w390p
Andrea De Falco|1f0k1b0g0613100n
Andrea Icardi|0704020f
Andrea Manzo|1a06020w0a0c0v
Andrea Mazzarani|1c16050c
Andrés Yllana|0l0f
Angelo Orlando|0x011g0c
Angelo Paina|07020w1h1g
António Fonseca|2q3m
Dante Mircoli|0i0a
Corrado Verdelli|0x010o
Corrado Viciani|0q060b
Cristian Gabriel Fernández|140p
César Pellegrín|00193s
Simon Barjie|0q0o
Sergio Girardi|0b010h
Antonio Aquilanti|181b0613
Daniele Magliocchetti|180e0t031g0f
Daniele Martinelli|1119090v
Darío Felman|3q371l
Denis Tonucci|0k0l0z160u0v
Carmelo Imbriani|1b170b050y
Chico Fraga|3r3b
Christian Lantignotti|0e0z020o0w0t111e
Claudio De Sousa|1f0q041d1309
Engin İpekoğlu|2v2u
Francisco Aguilar|1k3k
Fabio Enzo|0z17050s030y0p0f
Steve Pinau|0b2j
Enrico Piccioni|0x0m0h0d0r
Esteban Gutiérrez Fernández|1i1s
Ezio Sella|1f080l06030a0f
Fábio Alves Macedo|3r3a
Fabio Marangon|001g0f0v
Fabio Vignaroli|0k080q04160o0d0y
Fausto Pizzi|0x0b01050d0r0t1e0c0v
Felice Evacuo|1a1b0615040d14
Matteo Melara|18080x121409
Eduardo Amorim|3r3c
Elmo Bovio|013b
Emanuele Pesaresi|1f2q0g0x0405130a19091g
Emiliano Mascetti|0q10090f
Francesco Scaratti|03111h0f
Fernando Quintanilla|1q1n
Francesco Dettori|1a0g0x0w0r131g
Giuliano Fortunato|040j021g0v
Gianmarco Calleri|040o
Gaetano Troja|0k0l0i050h
Giuliano Taccola|0b03
Gianvito Misuraca|0h0d100v
Franco Zaglio|0x0b013h04031h
Fábio Nunes|0d2r
Giovanni Ferretti|01160h0t
Giovanni Koetting|1f001h0c
Ian Bennett|231z
James Aggrey|1w25
José Márcio Pereira da Silva|3r3a3b
Juan Carlos Lallana|3q38
Juan José Estella|1j1m3k
José Belman|1p1s
Horacio Erpen|0n1g0p
Giuseppe Rizzo|0r130s
Gleison Pinto dos Santos|070b0o0s
Antonio Meola|1c12
Luigi Maldera|020o0u0f
Ljubiša Dunđerski|070q1e
Luciano Magistrelli|07021e1g
Luciano Tessari|060h030f
Luigi Garzya|0k0x0j0s0309
Luigi Giuliano|3h0309
Luigi Moltrasio|0q3h040y09
Marcel Román|150b
Marcello Cottafava|0j0a1h1e1g
Marcello Montanari|0k01120t0p
Mario Tortul|1f3h0w0a191g
Manfred Ritschel|283j2a
Micky Quinn|1z26
Ibrahim Babatunde|0d0u
Omar Torri|020o
Oscar Passet|3q38
Mauro Milanese|1f0x013h050d0r0y091g
Mauro Sandreani|0b16030v
Michele Nappi|0r03
Egidio Notaristefano|080q0j0r
Massimiliano Benassi|0j0r0s0n11
Massimo Orlando|070600020s
Mattia Stefanelli|0z1c
Maurilio Prini|0m063h04
Maurizio D'Angelo|0g05
Maurizio Pugliesi|0m1310
Seamus McDonagh|201t
Ricciotti Greatti|0e060h0t
Robert Anderson Cavalheiro|0q0b0w0t1e0p0f
Roberto Filippi|07080z050w0s0v
Nadir Minotti|070q1c1711
Raffaele De Martino|1a1c031e0c
Raúl Valbuena|1i1s
Roberto Lovati|3h040o1009
Roberto Maltagliati|1f0e0d0u1409
Roberto Policano|0b050309
William Jidayi|1a0w0n
Rosario Di Vincenzo|0b01040a1g
Rubén Maldonado|0g050p
Rômulo Togni|1a131h
Sandro Tovalieri|1f071a0k0e0r130t030a19
Sebastián Bueno|1b0r
Sergio Ferrari|030f
Silvano Fontolan|180q010f
Trevor Morley|1u22
Valerio Di Cesare|1a0k0l1w040d090v
Raúl Asencio|1a1b0b0j10
Vincenzo Montefusco|173h050v
Vincenzo Torrente|0k0b
Walter De Vecchi|1808020o050t
Walter Sabatini|0h0d0r030p0v
Yan Cleiton de Lima Razera|3r3a
Giedrius Matulevičius|0d0a
Stefano De Angelis|1a0e0b0y
Stefano Pellegrini|1a0k03
Stelio Nardin|3h050c
Thomas Job|18080x13100a
Valdir Bigode|3f2q3b39
Vantuir|3r3a
Vincenzo Esposito|070z0409
Buru|3c03
Marcelo José da Silva|0r39
Oleg Smolyaninov|3133
Victor Irineu de Souza|150j0o13
Ademar Pantera|3r3a
Franck Kanouté|1813
Piet Steenbergen|2p3n
Fabrizio Grillo|1c0412130311
Alec Farrall|2026
Andy Rankin|2026
Barney Daniels|1u1t
Andy Impey|2422
Carlos Roberto|3r39
Bobby Brown|2526
Alexandre José Oliveira|341o
Andrea Barberis|1c0h10
Andrés Rebottaro|3q37
Ahmed Al-Fraidi|3g3f
Albertino Pereira|2r3m
Alessandro Bassoli|080g0x161h
António Dias Teixeira|2r3m
Mário Custódio Nazaré|2v3c
Emanuele Padella|181b0d
Vítor Baltasar|3m2s
Joaquín Enrique Valerio|1n1i
Billy McAdams|231u
Evandro Brandão|2q1t
Darren Beckford|251u
Colin Grainger|3l23
David Oldfield|241u
Zé Beto|2r3m
Tebaldo Bigliardi|07050h
Julio Gutiérrez|1d130c
Armando Perna|12160w0h0d0y0c
Bruno Malias|3739
Carlos Duarte|2r3m
Carlos Manuel da Silva Cunha|2q1i
Andrea Rossi|0k0l0z000d130y11
Sead Kapetanović|282c
Chico Faria|3m2s
Chris Adams|1y26
Chris McGrath|1t1y
Colin Hill|1x24
Daniel Cappelletti|0q0w0h0n
Daniel Paulista|3c39
Andy Gray|213l1y
Gary Brazil|251z
Dennis Bailey|2526
Franck Moussa|2422
Fabio Maistro|06040y
Enrique Montero|1m3k
Federico Melchiorri|0e0w0r1311
Fernando Mendes|2q2r3m2s
Matteo Abbate|1f0x0u0f
Italo Acconcia|0m060b16030y0c
Cristiano Bergodi|040w13
Torben Hoffmann|292e
Dennis Bond|1y26
Diego Carlos de Oliveira|3c3a
Guy Whittingham|2126
Graham Fenton|2124
George Heslop|201u1z
Uğur Tütüneker|272t
Davide Bombardini|071b080z0h100s030y
Sandy Clark|2x22
Gerardo Reinoso|3q3738
Fábio Augusto|3c3a
Guillermo Morigi|3q1l
Hernâni Ferreira da Silva|2r3m
Eder Vilarchao|1q1n
Enrique Lora|1m3k
Enrique Morán|1k1j1n
İsmail Kurt|2u2t
Jim Standen|1x22
Víctor Mareco|0l0f
Laurent Verbiest|2y3o
Nicola Ascoli|0m150s
Philip Haagdoren|2y3o
Pat Heard|21201z
Jakub Vojtuš|0g01
Jason Banton|1x241v1y
Javier Oliete|1j1o
Jaílson|2q3c
Jefferson Alves Oliveira|160r0y0c0p0v
Joaquim Dinis|2r3m2s
Simone Sini|0k0j120r1003
Enrico Cucchi|0k0m0601
Julio César Toresani|3738
Marco Moscati|120r
Ivan Cvjetković|3p34
Rubén Horacio Galletti|3q3738
Rubén Vega|1r1m
John Chenhall|1x25
Kevin Reeves|3l1u
Laurie Brown|1x251y
Viktor Fomin|3231
Emanuele Manitta|0k080i0j121d0511
Simone Grippo|360g150u
Melinho|1i1o
John Hendrie|231z
Jorge Duilio Benitez|373a
José María Sánchez Lage|1p381l
José Roberto Lucini|3c0o
Julio Saldaña|3q37
Keje Molenaar|2n2p3n
Leonardo Gatto|1807100y0v
Micky Hazard|1w1y
Marcelo Gómez|3q38
Mattia Montini|0k1b12
Milivoj Bračun|3435
Manoel José Dias|3c3a
Manuel Ruiz Pérez|1p1s
Francesco Montervino|1f0i050d0y
Lionel Pizzinat|0k0p0f
Gérard Desanghere|2y3o
Glyn Hodges|1z26
Moses Barnett|1x20
Myles Anderson|0g0o
Gaël Genevier|0i2i120r101109
Reg Matthews|1w3l
Paul Cooper|241u
Paul Furlong|1w26
Paul Kitson|241z22
Ondřej Herzán|0j140f
Saulo Squarsone Rodrigues dos Santos|390c
Ole Bjørnmose|2d2b
Pat Dunne|201t
Quim|2r3m
Rachid Arma|100t1h090v
Stan Crowther|211w1t
Tommy Caton|1x1u
Michaël Fabre|0806
Terry Hibbitt|231z
Tony Towers|3l1u
Henri Alberto|2i2j
Vicente Estavillo|303s
Lucas Cantoro|170o0w10
Nicola Mingazzini|07080h1014
Roberto Floriano|0110
Răzvan Popa|011s
Salvatore D'Elia|18000p0v
Scott Marshall|1x2w
Sebastián Gallegos|1k0q
Sidney Moraes|3r3b
Simone Corazza|0a0p
Tommy Christensen|242o
Tommy Jackson|201t
Stefano Argilli|0x15121611
Michaël Cordier|2y2z
Alex Brunner|080e0q170y191g
Lenny Pidgeley|1w26
Şenol Birol|2v2u
Wayne Andrews|2326
Gabriele Aldegani|1a0k1b0g0x12020o130u1e
Stefan Blank|2a2b
Bakary Diakité|2e2l
Harald Klose|292a
Dieter Schlindwein|2e2b
Robert Wulnikowski|2f2a
Mario Desiderio|3q0i04
Amos Adani|0816
Aparecido Lima|3c3b
Júlio César da Silva Gurjol|3a38
Manfred Pohlschmidt|2d2a
Erich Bäumler|2e3j
Willi Schröder|3j2b
Riccardo Taddei|0l0x060b1g
Sérgio Araújo|3r3a
Walter Davoine|373s
Álvaro|1k39
Ali Lukunku|2t2k2j
Fabrizio Casazza|040a090c0p0f
Umberto Eusepi|1f1b0b040r100t030y
Francesco Bega|0l0e0q060b0o1g
Giorgio Mastropasqua|07080i00040r0u19
Hugo Zarich|3q3738
Stéphane Pichot|2k2g
Matt Heath|2324
Marco Ambrosio|070l1w0g100t0y0a
Gabriele Ambrosetti|0l1w0u0p0v
Christian Amoroso|18080m0610
Roberto Antonelli|180b020o030v
Lelio Antoniotti|0004090v
Nicky Summerbee|241u
Tommy Mooney|2126
Pat Howard|1x1z
John Hawley|1x23
Francesco Ruopolo|070w0d0t1g
Moyses Ferreira Alves|3c3a3b
Werner Dreßel|2d282b
Marijan Kovačević|2d2c
Leonel Ríos|0b0s
Christian Tiboni|1807170o0w0u100s0n0c0f
Geraldo José da Silva|3c3a
Johnny MacLeod|1x21
Phil Gray|251y
Jimmy Robertson|1x1y
Leandro De Petris|0l1g
Micky Block|1w26
Stefano Pettinari|0q1c0j1303110v
Manuel Pedro Gomes|3m2s
Josip Brezovec|3414
Alan Paris|2426
Niccolò Belloni|01161419
Jerri Ariel Farias Hahn|3f39
Javier Martón|1q1r
Amine Ghazoini|1815
Jokin Gabilondo|1s1r
Luigi Pasetti|0800020h0u1h
Marco Osio|0m0d09
Elio Gustinetti|07171h0c
Dario Venitucci|1a1700121e
Henning Bürger|2e2a
Davis Curiale|1c150j0h1g0v
Antimo Iunco|0k0g0y14090f
Guido Macor|0i0b000o0d1h1e
Domenico Casati|070l000r10
Joseph Dayo Oshadogan|172j100s0319
Mirko Pieri|120r0a0c
Olivier Nsiabamfumu|181c
Blažej Vaščák|0z0j1e
Justin Heekeren|2y2a
Michael Spies|2d2c
Georgios Kyriazis|0i0y1g
Danijel Štefulj|3p34
Ivan Režić|0130
Luis Cardoso|3q37
Alessandro Bastrini|0e0i0q01160y0a0n190v
Pablo Olmedo|1k1i
Ender Konca|2e2u
Tommaso Bellazzini|060j0p0v
Enrico Schirinzi|1c01
Elwin Schlebrowski|283j
Dietmar Roth|2e2a
Robson Alves da Silva|3r3a
Miljenko Kovačić|0l34
Edson Rolando Silva Sousa|2o1y
Abdulaziz Al-Aazmi|3g3f
Pedro Costa Ferreira|1f0j1d0n
Alessandro Rinaldi|07080g040u031g0f
Mauro Bertarelli|1f0m0a
Giovanni Bertini|181b0i0603
Ezio Bertuzzo|07080l0z1c09
Fabrice Henry|362h
Dario Bergamelli|070i0x0o0s0y0f
Serge Blanc|2i2h
Aladje|0g0w0n
Ariedo Braida|0l0z0o0h0d100c
Emiliano Bigica|0k0m06050y
Francesco Bini|0x0u0s1e
Antonio Buscè|080m0w100s
Salvatore Burrai|0e0x17160o1119
Daniele Buzzegoli|180m061014
Andrea Borsa|031h
Francesco Volpe|0b00120u1h1g
Christophe Sanchez|082m0p
Brian Godfrey|2120
Loris Boni|0x13030a
Stefano Botta|0z0b0s190v
Andrea Bovo|0k0w0h130y140p
Lorenzo Bucchi|1619
Dario Biasi|0e0z150b110f
Giorgio Biasiolo|0j020v
Gianni Bui|080402101h090f
Andrea Servi|030y
Fabian Franke|2d2f
Frank Gerster|272e
Simone Boldini|18070q020514
Umberto Calcagno|1a1b0a
Egidio Calloni|0q01020h0r0f
Andrea Cano|15040w
Nazzareno Canuti|0i0b0102
Kevin Langley|201u
Marco Capparella|181a0i050r
Guido Carboni|1b0m11
Alessandro Camisa|0j0v
Marco Chiosa|1a0k0r09
Jamir Gomes|2q3a
Doudou Mangni|180716
Thiago Rockenbach|2f2b
Luigi Castaldo|1f1a1b
Tarcisio Catanese|1f080q0x050d0t0s
Cesare Cattaneo|1a0q02190c0f0v
Alberto Comazzi|1f0q04020o140f
Gianluca Cherubini|0t030v
Odoacre Chierico|180z0110030c
Mario Cassano|0m060o0u0s0a
Giancarlo Ceccarelli|1a0l04
Luca Ceccarelli|080z0w0y
Luca Cecconi|080l0i0q0m060h10
Luis Fernando Centi|18070q120u1h1e
Matteo Centurioni|0e0j161e0p
Giacomo Cipriani|181a1b080j0u0a1h
Claude Peretti|2h2j
Panagiōtīs Gkōnias|1c1d30
Jami Rafati|0b12
John Mitten|241z
Antonio Hidalgo De Carlos|1s1o
Christian Maldini|0l02
Steve Brignall|1x2w
Manuel Díaz Gil|1p1m
Luca Bittante|1a0e0m06
Agostino Camigliano|0l0c
Guillaume Gigliotti|180k0g1c0m172j0y
Lorenzo Lollo|0m0614
Marco De Vito|0g0s
Dan Twardzik|270q
Gustavo Vagenin|0j1d0y
Cristian Buonaiuto|1b0w0r13
Richard Lugo|0k0c
Yves Baraye|0g0d0c
Rocco Placentino|1a170r
Andrés Parada Alvite|1j1p1l
José Antonio Urtiaga|1k1r
Carlo Lenci|0x0m000j0o10
Horst Bertl|2d28
Cristian Daminuță|010216
Francisco Espíldora|1i1o
Antonio Aldonza|1q1r
Mattia Lombardo|0x0a
Antón Martínez|1n1l
Caio Secco|1c0d
Juri Cisotti|0g141g0v
José Carlos Nascimento|3a2r
Llorenç Rifé|1j1p
Sascha Jusufi|2d2a
Leonardo Colucci|080e0z0x04160t0f
Leon Črnčič|0724
Tiziano Polenghi|0x010j0o0y0n
Antônio Rondinelli|3r3c3a
Edoardo Ceria|0700
Diamante Crispino|0q05
Leonhard Haas|2d27
Enrique Claramunt|1l1o
Francesco Urso|0z0v
Dimitri Bisoli|0e0z
Luigi Milan|070i060c0p
Giovanni Cornacchini|08020w0r0u0t190v
Manuel Scavone|0k0j0d
Emanuele Concetti|0i0g1c040o0r
Mathew Olorunleke|1d0t
Kevin Roelandts|3o2z
André De Nul|2y3o
Massimiliano Gatto|0g0s
Luca Paganini|1503
Antonio Elia Bastianoni|0i12
Vitaliy Sobolev|3231
Massimo Loviso|18080x1c0j120d09
Michael Stegmayer|272c
Mehmet Aksu|2v2t
Geert Broeckaert|3o2z
Maurice Cook|2526
Massimiliano Carlini|0x15
Armando Anastasio|050w0d
Willy Janssen|3n2o
Mario Paglialunga|0i1s
Dražen Brnčić|1f0x01020o0p0v
Franco Rotella|070b101h1g
Chris Guthrie|251z
Vasyl Yevsieiev|3231
Manuel António|2r3m
Carlos Freire|3m2s
Facundo Lescano|0b0d09
Antonio Palumbo|0a19
René Notten|2n2p3n
Rigobert Gruber|2e2b
Sébastien Bruzzese|2y2z
Gunter Verjans|3o2z
Milan Lešnjak|2z35
Hans-Jürgen Gundelach|2e2b
Valdeir|2m3r3a3b
Alessio Vita|0z0o0n0v
Alessandro Capello|080e010w
Jacopo Dall'Oglio|0l0s
Kieran Kennedy|241u
Eduardo González Ruiz|1i3k
Jean-Marie Aubry|2k2j
Stefan Kohn|292l2a2b
Stephan Kling|2d27
Michał Miśkiewicz|0g02
Simone Perilli|0r0t030n
Pier Janssen|2y3o
Dan Thomassen|0w1g
Clyde Wijnhard|2n23
Lorenzo Di Livio|0s0311
Guido Vandone|0j09
Salvatore Pinna|130y
Sergio Hellings|2y24
Gilbert Bailliu|3o2z
Mattia Notari|0i02
Evangelos Nastos|180r0v
Wayne Clarke|20241u
Benjamin Onwuachi|000y
José Luis González Vázquez|1r1l
Oeki Hoekema|3n2o
Alexis Ferrante|0l1719
Roberto Mirri|0i0m060p
Serhij Vasyl'ovyč Kuznecov|3233
Lucio Dell'Angelo|0706020o0f0v
Uwe Grauer|282a
Peter Marinello|1x25
Thomas Reichenberger|292e
Carlos Chaínho|2r1s
Marcel De Corte|2y3o
Dennis Adeniran|2025
Nicolas Sahnoun|2m25
Franco Lerda|0l0z0g05091g
Tomas Daumantas|2z2a
Wolfgang Patzke|292a
Luca Fiordilino|0j0h
André Guesdon|2m2j2l
Mauro Coppolaro|0s0c
Jacopo Petriccione|0e060j
Moustapha Seck|0m0403
Jan Peters (1953)|2p3n
Andrea Pierobon|1h1e0p
Carl Shutt|231u
Charles Ducasse|2m2h1r
Chris Makin|242h
Boris Mathis|202i
Andrea Padula|360o
Frits Vanden Boer|2y3o
Djuric Winklaar|0j1h
Ernesto Terra|070i13
Fernando Zappia|2k38
Frédéric Brando|2h2j
Generoso Rossi|0k0i1c0j0h111g0p
Gennaro Esposito|0z050r0y110f
Gianni Rossi|0k000p
Giuseppe Gaspari|1f180i001216
Franco Ferrari|0l0u
Jean-Louis Leonetti|2m2h2l2g
José Luis Lopes Costa e Silva|2q3m
Guy Poitevin|2k2l
Hans Christiaens|3o2z
Renzo Garlaschelli|0q04
Kevin Pressman|2324
Chico Hamilton|211w
Robert Buigues|2m2h
Antonio Santurro|080d
Julien Brellier|010y0p
Julien Rantier|070r0u0f0v
Kelly Berville|2i2l
Laurent Lanteri|172j11
Laurent Leroy|2m2g
Lilian Martin|2h2j
Lionel Pérez|2m1z
Luca Mondini|1b0q0x0104050w0t0a141e0v
Marius Walter|3i2k2i2j
Amandio Malta da Silva|2q3m
Manoel da Silva Filho|2o2s
Marcel Adamczyk|3i2k
Massimiliano Giacobbo|1f17001d13
Massimiliano Rosa|0e000w0y1h0p
Matt Jones|2324
Mike Galloway|2w24
Miladin Bečanović|2k2h
Mersad Kovačević|2v2t
Alberto Albístegi Zamacola|1p1r
Pierre Michelin|3i2k
Juan Garrido Canales|1p1i
Luca Ferri|180h03
José Gil Gordillo|1j1p
Primo Sentimenti|0k04160d0c
Gennaro Scognamiglio|1b0z1c0d0r130y
Michael Hatz|0j0t
Alessandro Del Grosso|0k0i05100y
Žarko Olarević|2k2h
Achille Coser|18070z120v
Adolfo Sormani|1a050d
Adriano Mezavilla|0i0z0r100s
Alberto Maria Fontana|000h0t03090f
Alberto Rivolta|01120d
Romarin Billong|2i22
Daniele Daino|1f080216050r
Stefano Sacchetti|160u0a
Gianluca Litteri|010y190v
Veldin Karić|3p3409
Umberto Pinardi|0q00040c
Aziz Esel Bülent|2v1h
Aniello Cutolo|1b1c12050w0r130f
Antonino D'Agostino|18070e0d1e
Antonio Giosa|1a0q0j1d160s0v
Antonio Marino|180j0s0c0p
Antonio Narciso|0k17161g
Bernardino Fabbian|17010t
Alessandro Mazzola|0u0t090f
Alessandro Pellicori|1a1b0z170j0u09
Alex Cazumba|3d3b
Andrea Gentile|1c001d0o0w091g
Andrea Lisuzzo|170h1014
Andrea Mazzantini|01120r11140p
Andrea Tarozzi|080q060w0n19
António Mendes|2q3m
Antônio Rodrigues Filho|3r3c3b
Ariel Krasouski|373s
Armando Pantanelli|1a0e0i010r0t
Arnaldo Lucentini|063h040a1g
Leonidas Ferreira de Paulo Junior|2q3c
Astutillo Malgioglio|07080l0x010403
Colin Lee|1w1y
Carlo Della Corna|0q0r0c
Dino Spadetto|0k010d0a0p
Dragan Vukoja|170b130y
Claudio Lombardo|010d0r0y
Claudio Vinazzani|0405
Corrado Nastasio|070e0j12160t
Cristian Servidei|0j0w031h190p
Cédric Baseya|2k0o
Damiano Zanon|0k1b150r1319
Daniele Delli Carri|06170b130u1109
Carlalberto Ludi|040d100t
Daniele Mori|180l0m0c
Daniele Tacconi|020o0r130t
Dario Morello|080b010t0n
David Dei|1f1b1c0m061g
Davide Falcioni|0i0600120d1e0v
Diego Santos Oliveira|080g0w0p0v
Carlo Muraro|18010c
Carlos Augusto José Lira|3r3a
Carmine Esposito|1a0m060a0v
Carmine Gautieri|070k0z0m050r130u03
Carmine Nunziata|0l17010w09
Celso Posio|0l3h05
Cristian La Grottería|1f0w0h1h0p
Ciro De Cesare|0g0q150u0y1114
Enej Jelenič|0b120w
Enrico Zampa|040y19
Enrique Santiago Fernández|3q38
Enzo Magnanini|0k0d0r0p
Enéas|083r0c
Ernestino Ramella|0u19
Evans Soligo|0h0y1h1g0p0f0v
Evert Skoglund|010j0u
Fabio Nigro|150438
Fabio Roselli|170s1h1e
Fabrizio Lorieri|180b010j0u030y1409
Federico Giampaolo|180k1c0b00160h130y140f
Andrea Sussi|1f181a080l0z0b0r0s0y1h19
Emanuele D'Anna|181b0g020u10
Emanuele Testardi|130a
Emanuele Troise|0817050y19
Emeka Jude Ugali|0o0p
Francesco Scarpa|170y
Francesco Scorsa|18080z17
Francesco Vincenzi|18080l0q0j020o030v
Feliciano Magro|360c
Filippo Dal Moro|0m030a190c0p
Filippo Porcari|1a0k020w0d1014
Francesco Galeoto|1c0b1d0h130y1e
Gennaro Volpe|180m
Franz Carr|21241z0t22
Frank Carrodus|211u
Giorgio Veneri|070q
Gaetano Masucci|150n09
Giacomo Ferri|0j0s09
Giacomo La Rosa|041d0h13030y
Giacomo Modica|1f1d0w0h19
Giancarlo Pasinato|1801021e
Giovanni Morabito|0z1c0b1d0s0f0v
Giovanni Piacentini|070806160w03
Giovanni Vavassori|070e05
Giuliano Terraneo|040j020o09
Gianluca Gaudenzi|1f0l0e0z1202160o130f
Gianluca Nicco|150r13
Gianluca Petrachi|1f0x0j0h0r090p
Gianni De Rosa|0e0q02050h0r19
Adriano Laaber|3c3a
Franco Pancheri|0z0q0x010c
Franco Pedroni|0q02
Fábio Eduardo Cribari|0m12
Gabriele Paonessa|1a080z0q1c050d0r0v
Giorgio Lucenti|0e0i0m15050h0u03
Giorgio Rognoni|0z170216
Giorgio Tinazzi|01160h0c0f
Giovan Battista Fabbri|1d161h
Giovanni Lopez|0405090v
Giovanni Mei|07080z0x16
Ian Selley|1x25
Ivano Trotta|00050w1e
Jero Shakpoke|082l0h0t11
José Carlos|2q3m
José García|07083s
José Rita|2q2s
João Paulo de Lima Filho|3r3c3a39
Juan Manuel Aróstegui|370y
Juliano Elizeu Vicentini|3a0j10
Kévin Vinetot|1c0b0j
Rafael Jacques|1n3b
Natanael Macedo|3b39
Lambros Vangelis|110f
Guido Magherini|180e04020h
Gélson Baresi|3r3a
Hans Venneker|2p3n
Hugo Enyinnaya|0k1712
Giuseppe Scienza|0i0z170u0t0s090p
Giuseppe Zinetti|180813031g
Goffredo Stabellini|0j0d03
Giuseppe Farina|3h0a090c
Giuseppe Greco|1808040j09
Giuseppe Greco|0k0z0g0q0b160w100a0p
Giuseppe Lorenzo|080z0a
Marco Sansovini|0x17130314
Marco Sinigaglia|0g0q0o09
Marco Turati|1f0z160f
Marco Veronese|0z0g01160o0s140p0v
Marco Zaffaroni|0o09
Mariano Stendardo|070x0b0j1d050r100y191e
Mario Da Pozzo|0b01050f
Leonardo Menichini|1806031g0f
Liborio Liguori|0k0s03
Livio Pin|080q00050r0s0c0p
Lorenzo Del Prete|0i1c15000r1311
Lorenzo Laverone|18060s0n0v
Luca Franchini|1f18010o0w
Lucas Rimoldi|150b
Luciano Panetti|160309
Manuel Albino Morim Maçães|2r3m2s
Manuel Gerolin|08030c
Mario Renosto|1d02031g0p
Maurizio Venturi|0l0e020h
Paul Rideout|210k202x
Nicolas Giani|0x010r1h140v
Nicola Carlo Pagani|0x150r130s1h
Nicola Ferrari|1c16140f
Nicola Padoin|0m020t14
Nicola Zanini|18070q0b000o05130a1e1g0f0v
Nélio|3r3a
Oscar Righetti|1c010u1h
Pierluigi Frosio|0z0r
Piero Dotti|0701041d0p
Piero Gardoni|070t0s
Mauro Gatti|01050w0t
Mauro Vigorito|0e0j1g0p0v
Michelangelo Minieri|181a0i06040r1g0v
Michele Marconi|070j1h0p
Michele Troiano|180g160o0n
Milton da Cunha Mendonça|3r39
Mirko Pavinato|080v
Márcio Rossini|3r3a39
Nassim Mendil|1f181a0i0s0y14
Duccio Innocenti|070k06041d0v
Massimo Gadda|1f0z12020t1h
Massimo Palanca|0q1505
Massimo Storgato|071a0z00040c0f
Massimo Tarantino|080i0q010o051g
Matteo Piccinni|0q0w100c
Maurizio Neri|1f0l060405100t
Palmiro Di Dio|0k17050s19
Paolo Frascatore|1b130t0s030n
Paolo Sirena|01031e0f
Paolo Stringara|1a080111
Paulo Pereira|2q0b2r0t0s
Scott Minto|2q1w22
Renato Gandolfi|0b040u09
Renato Olive|080i0j050d0r
Ricardo Canals|3s0v
Riccardo Nardini|181a0i0m17160t0s
Raffaele Sergio|1f1b3h0405090c
Raffaele Schiavi|0l0i150j0w0d130y140v
Roberto Galbiati|060104131409
Roberto Lorenzini|1f0q0b020u09
Roberto Previtali|070x14
Roberto Tavola|071a0e00040s1h
Robson Toledo|180q0x050r1g0c
Rodolfo Vanoli|0q0j1h0c
Romano Galvani|1a080x0113
Romano Micelli|08173h05
Ronaldo Vanin|1a1b0j0d0r09
Roque Ditro|3q3738
Salvatore Miceli|0i050u0a190p
Salvatore Vicari|181a1d0o0h0s0f
Sergio Domini|0l0z0b0416031h
Sergio Morin|01051h0f
Sergiu Suciu|0x1c0j090p
Silvano Martina|0l0b0104090f
Silvano Moro|3h020w1e0c0v
Silvano Villa|180e17020a
Simone Iacoponi|0m0o0d
Simone Salviato|0k120w130p
Steve Walford|1x1y22
Stefano Moreo|0h100p
Steve Kember|1w24
Vincenzo Pepe|1a0x1d0d130y0p
Vitangelo Spadavecchia|0k0i13
Vito Falconieri|180i1c0d0t09
Vito Grieco|0k0i1c160t14
Vittorio Mero|0l0d19
Walter Franzot|030c0f
Walter Pontel|0i01050w0h0c
Federico Carraro|06160w
Benjamin|3c3a
Maxime Leverbe|0e0g100a
Luca Ravanelli|0w0d
Stefano Cuoghi|02160d0r10
Stefano Dall'Acqua|0i170t0s1e
Stefano Maccoppi|1f0k0q0u
Sérgio Luís de Araújo|3a39
Tazio Roversi|083h0f
Thiago Gosling|3a0b
Tonino Sorrentino|1a0d0r
Trevor Trevisan|0w100y0p0v
Ugo Pozzan|083h04100f
Umberto Del Core|1f0i0z170r
Vaguinho|3r3c
Jeffrey Hoogervorst|1j1i
Jefferson Severino|0d3b
Abel Miglietti|2q2r3m
Adelino Nunes|2q3m
Marco Carraro|0717010r13
János Kuszmann|1n2v04
Saul Abrantes|2q3m
Andy Ritchie|231t
Andy Arnott|251t
Birol Pekel|2v2u
Alessandro Marchi|080x15120u
Alfredo Moreira|3m2s
Andre Blackman|1x2w1y
Andrea Adamo|0h0t
Andrea Cossu|1f1g
Andrea Mancini|011u
Andrea Paolucci|0z0613
Andrea Raimondi|1b0w0p
Andrea Tozzo|060a0f
Andy Dibble|1u2x
Andrea Cupi|0m0503
Andrea Gessa|0z1513
Ahmad Abbas|3g3f
Aiman Napoli|1c0116100f
Alberto Almici|18071a0z0w0f
Alberto Fonseca|2q3m
Alessandro Bruno|1b1213
Alessandro Favalli|0z0x0w0d
Antonio Cinelli|0e0z0g040n0v
António Amaral|2r3m
António Botelho|3m2s
António Paula|2q2r3m
Arthur Graham|231t
Biagio Meccariello|0l0j19
Charlie Hartfield|1x25
Dave Dunmore|1y22
Dave Thomas|203l
Chris Garland|1w24
Chris Turner|231t
David Livermore|1x23
Brian Jackson|1x1v
Craig Hignett|23241v
Brian Dear|2522
Brian Greenhalgh|212426
Wilfred Osuji|02160w
Bradley Diallo|3d2h
Carlos Andrés García|3s0p
Carlos César Matheus|3a3b
Carlos Jurado|1n3s
Andreas Fischer|2d29
Giuseppe Cardone|080z02160d0u0p0v
Alessandro Iandoli|1a13
Celso de Matos|2r3m
Daniele Casiraghi|1f0j0d
Danilo Russo|0b140v
Danny Milosevic|2w23
Dario|3r3a
David Cordón|1k1m
David Júlio|3m2s
Davide Agazzi|070i12
Dennis Uphill|1y26
Filippo Lombardi|1f08
Eddie Lewis|1t22
Terry Mancini|1x26
Colin Pates|1x1w
Fábio Baiano|3c3a39
Gabriel Mendes|2r3m2s
Gareth Farrelly|212024
Emiliano Rey|1j37
Fabio Concas|0a19
Fabio Mazzeo|150r0y
Federico Del Grosso|1f0119
Fernando Caiado|2q3m
Fernando Gomes de Jesus|3a3b
Filippo Perucchini|180q0j02
Francesco Ardizzone|0h0t
Francisco Vital|2q1n2r3m2s
Alessandro Abbondanza|1c040o05100y
Giuseppe Abruzzese|1a1c0j1g
Enrico Catuzzi|050r
Stefano Angeleri|0700
Frano Mlinar|340c
Edoardo Pazzagli|1806020o
Emanuele Suagher|070z1c10
Graham Stuart|1w20
Graham Baker|251u
Terry Gibson|1t1y
Romuald Peiser|292g
Norbert Janzon|272a
Dionisio Arce|04050h0a1h09
George O'Boyle|2m1u
Geuvânio|3a39
Gianmario Comi|1a12020s
Giuseppe Figliomeni|1c010v
Giuseppe Prestia|181c0h0d
Fernando Diego Pellegrino|380y
Ian Andrews|2w2324
Mike Pejic|21203l
Jim Langley|253l23
Sabri Dino|2v2t
Jimmy Carter|1x1v
Fabio Lauria|0d0t0p
Romano Voltolina|0z000d110p
Angelo Iorio|0x0b0u
Didier Angan|2l2g0f
Giorgio Sterchele|080e0r03190v
Jean Paulo Fernandes|3c3a
Jean Romaric Kevin Koffi|160503
Jimmy Hill|201z
Joaquim Oliveira Duarte|3m2s
José María Araquistáin|1r1m3k
Ihor Korniyets|3231
Pablo Islas|370p
Ivan Marconi|0l0x010a
Jimmy Neighbour|1y22
Keith Dublin|1w26
Kevin Pilkington|2w1t
John Pemberton|231t
John Vaughan|2522
Leroy Rosenior|2522
Walter Bianchi|0l0z020d090f
Tom Van Mol|3o2o
Alessandro Romeo|180a
Getúlio|3r3b
John Dunn|211w
John McGregor|231v2x
Jorge Manuel Lopes Silva|2q3m
José Leal|3m2s
Juan Landaida|1b1g0p
Karim Azizou|0x1g
Leandro Netto de Macedo|3c1p
Leonardo Blanchard|0l1511
Leonardo Mancuso|0013
Mark Grew|2524
Neil Heaney|1x1u
Nicholas Cusack|2524
Marcello Falzerano|181a0y
Marco Costantino|00160a1h
Marco Vanzini|3g3s
Marcos Miranda|0g06
Michele Rigione|0z0g0x1701
Miguel Pérez|2j1i1s
Mihail Ivanov|170u11
Nicholas Caglioni|071c0j1d160y
Lucenilde Pereira da Silva|3a39
Luis Alberto Carranza|3q37
Luís Norton de Matos|2q3m
Vincenzo Palumbo|360m0h1310
Francesco Migliore|1c2i14
Daniel Rosin|272f
Mohamed Coly|0x0d
Monteiro da Costa|2r3m
Mário Jorge da Silva Pinto Fernandes|3m2s
Nana Welbeck|070l
Gennaro Borrelli|0l0e1513
Peter Goy|1x26
Perry Digweed|1w2526
Raphael Meade|1x1n2s
Ray Evans|251y
Paul Brooker|2524
Riccardo Fiamozzi|0b0j13
Ricardo Paciocco|0j02100s09
Simone Pavan|0712160a0p
Romain Argyroudis|2l30
Nélson Fernandes|2q3m2s
Orlando Urbano|0q000r0t0v
Pedro Venâncio|3m2s
Pellegrino Albanese|010n
Reinaldo Gomes|2q3m
Renato Santos|3c3a
Ricardo Villar|0z0q0x1g0c
Riccardo Bocalon|0x011e0p
Spencer Prior|241u
Atilla Birlik|2v0b
Steve Whitworth|3l24
Stuart Lewis|1x1y
Tommy Robson|1w1z
Vic Keeble|1z22
Rufus Brevett|252422
Thomas McNulty|1v1t
Vanderson Scardovelli|3c111e
Vinícius Pacheco|3a35
Claudio Vargas|1e0c0p
Rivaldo González|1a0k0b1h0p
Rodrigo Beckham|3c20
Roger Davidson|1x25
Rolando|2r3m
Salvatore Accursi|0e1d050r0y
Samba N'Diaye|2y2k
Sergio Viotti|0l0g0x0o1g
Simone Esposito|18000t
Slavko Ištvanić|3p34
Felipe Sodinha|0k0l1g0c
Stan Horne|21251u
Stefano Giacomelli|0113190v
Stefano Scappini|100a19
Stephen Glass|1z26
Ted McMinn|2x1m
Tibi|2r3m
Tom Walley|1x26
Paolo Giovannelli|180z001003
Mauro Zironelli|0g0616130p0v
Nermin Šabić|3435
Bobby Mimms|201u1y
Wayne Biggins|2w1u
Alexander Kutschera|272e
Karl-Heinz Spikofski|290i09
Zsolt Bognár|151d
Erik Domaschke|292f
Cristian Agnelli|1b170j0y1h0f
Adesvaldo José de Lima|2q3c39
Néstor Isella|3738
Ramón Centurión|3738
Andrea Alberti|0l0z0o
Enrico Albrigi|0i121h090f
Timo Kunert|2d2a
Uwe Kliemann|2e3j
Günter Güttler|272a
Stefan Schnoor|2d2c
Uwe Wassmer|362a
Antonio Aloisi|180e0z0s09
Terry Dixon|1y22
Yaúca|2q3m
Angelo Carvalho|2r3m
Édson Andrade Almeida|3b0c
Óscar Montalbán Ramos|1p1i
Ștefan Popescu|0e0z2h160319
Neil Pointon|201u
Jeff Derreck Clarke|1u1z
Luigi Scaglia|0l0x0d09
Niccolò Giannetti|0e00121114
Jean Carlos da Silva Ferreira|3c3a39
Ronaldo Drummond|3r39
Giovanni De Min|10031g0f
Cesare Nay|0014091g
Leen Barth|2y2z
Serhiy Zhuravlyov|3231
Vlado Bozinovski|2z2s
Stefano Chiodi|080402
Vasco Faísca|18010w2s0v
Markus Husterer|272e
Clive Clarke|2422
Maurizio Anastasi|1f1a0i0z
Michele Anaclerio|0k1b0u0v
Luigi Anaclerio|0k0q0r1e0f
Filippo Antonelli Agomeri|180k0g1d0o130t091g
Ivano Baldanzeddu|1f1a0m140f
Francesco Baldini|0b00050r0s
Nemanja Tošić|1p35
Mario Ardizzon|08030p
Tommaso Arrigoni|0z0q111h
Fabio Artico|0m001d130u0s1h19
Salvatore Aurelio|0z1c150b0y0f
Salvatore Avallone|1a0004
Klaus Bachlechner|0801100f
Ney de Oliveira|3c3a
Alan Gowling|1t1z
Joaquim Murça|3m2s
Bruno Ballarini|0q0f
Burkhard Segler|292728
Carlo l'Ami|2p2o
Marcello Troisi|3c39
Niccolò Manfredini|06160t14
Ken DeMange|231v
Luca Ceccarelli|0i06010211140p0f
Javier Claut|381o
Wilker Pereira dos Santos|0b1e
Romeu Fernando Fernandes da Silva|2q2r3m2s
Valter Costa|3m2s
Joaquim Jorge|2r3m
Nicolò De Cesare|010o
Luca Ricci|180z14
Simone Calvano|070f
Manuel Turchi|0w1303
Vladislav Blănuță|3213
Saad Al Nasser|3g3f
Unai Rementeria Castro|1q1r
Tibo Persyn|2z01
Patrizio Masini|150b
Carlo Perrone|181a040j03
Diego Pellegrini|1f0m0d0r0v
Derek Mountfield|2120
Francesco Parravicini|0706120h0d111e
Eli Louhenapessy|2n0c
Cléo Hickman|1j3a
Leandro Díaz|371o
Matteo Colombi|0109
Gilmar Jorge dos Santos|3a3b
Simone Basso|1c15120d14
Bruno Baveni|0b02
Alessandro Bazzoni|0w140v
Nicola Beati|1c15010r141g
Massimo Filardi|181a1b05
Maurizio Bedin|000j0o0w0a1h0c
Luigi Beghetto|0e0g0b130u1e0v
Erdoğan Arıca|2u2t
Lóránd Szatmári|1a0s0y
Mike Whitlow|2324
Massimo Barbuti|18170d141e
Marco Barollo|0l0z0m010j190p
Antonio Bellavista|0k1e0f
José Antonio Tejedor|1p1s
Luca Belingheri|180z0q0b12160w1109
Igor Oyono|1q1o
Matteo Duțu|0402
Massimo Berta|170t
Gianluca Berti|1f0z0m060b0h0d100t030a09
Lucio Bertogna|060o030p
Piero Betello|0l0m050h03
Franco Bergamaschi|0z170b02161e0f
Giorgio Bernardin|010j030a1h1g
Daniele Bernazzani|01100s
Andrea Bernini|050r0s0a
Massimo Ganci|0k150o130u0s0y1e
Mirko Bellodi|0d0t
Gianfranco Bellotto|180l160s0a
Denis Dasoul|170r
Antonio Palma|070q
Adriano Russo|150r11
Piero Braglia|0i0x061g
Roberto Biffi|1702160h0d
Patrizio Billio|1f120o190f
Jonatan Binotto|18080l0z0g0q013h001g0f
Massimo Borgobello|0g0o0y191g0p
Paolo Borelli|0d130314
Diego Bortoluzzi|071a0l0u111e0p0v
Riccardo Brosco|181303191g0f
Stefano Bono|1f180l100t0p
Simone Bonomi|1a0k0g1c02050r110f
Ezio Brevi|0i0q0b0s11191g0p
Valter Bonacina|070o03
Aquilino Bonfanti|0i01020s0f
Enore Boscolo|0w03091g0c0v
Thierry Audel|101g
Pietro Biagioli|060w1009
Andrea Bruniera|1f071h0c
Andrea Bracaletti|1a0z0b0n1h
Giovanni Bucaro|181a080617161h
Gianluigi Bianco|1a1b0x0m150a0n0v
Paul Holz|282a
Tommaso Coletti|0l1713
Salvatore Bruno|1f180k0l0i0g0x16050n1h09
Paweł Wojtala|2d2b
Massimiliano Caputo|180l0y
Giovanni Speranza|2e0o
Giacomo Zappacosta|060j13
Francesco Carbone|181a0g1715040w11091g
Massimiliano Cappellini|070q0m17020o0u
Ennio Cardoni|1f070m0b120311
Roberto Cardinale|1a0r0s0y14
Gaetano Caridi|1a0x0s
Boban Lazić|2n30
Nicola Campedelli|0z160y
Francesco De Rose|0j0s
Pasquale Maiorino|0x160v
Umberto Germano|000w
Fernando Pereira de Pinho Júnior|2d3a
Adriano Louzada|3a100s
Mariano Arini|1a0503
Simone Aldrovandi|0g161h
Klaus Theiss|2d2e
Luca Capecchi|0e101h
Hans Schulz|2d2b
Heinz-Josef Koitka|2d2e
Gianpaolo Castorina|1f020o11
Fabio Catacchini|150d
Davide Carrus|1f0k080e0m0615160y1h
Helmut Kapitulski|283j
Simone Cavalli|0k0z0g151d160s0v
Luca Cavallo|0e0b0o0r13111h19
Vincenzo Chianese|070q17130y1e0v
Carlos Arredondo|3q37
Elvis Kabashi|001213
Roberto Casone|0q020a19
Idilio Cei|040h11
Marco Cellini|1712160r1h1g0v
Giancarlo Centi|1a0q01
Felice Centofanti|1f0b010w0h0f
Ivan Castiglia|0i0q0s0y110v
Herbert Meyer|282b
Salvatore Amirante|0w0a
Federico Angiulli|1a0t
Francesco Anacoura|01000d
Marco Armellino|0x0j0s
Alex Pontons|0l020a
Pedro Ricardo Quintela Henriques|2q2r
Marco Cunico|0w1h0v
Carlo Mammarella|1f130y1g
José Jara González|0b38
Michele Cavion|18000t0v
Adriano Montalto|181d0y
Daniele Sciaudone|0k0i0y14
Jacopo Galimberti|010o0d
Manuel Marras|1314
Andrea Schiavone|0z00121611
Matteo Di Gennaro|18120d
Vasilios Karagounis|300s0c
Riccardo Melgrati|0z0q01
Giuseppe Palma|050v
Davide Bertoncini|0q150b160u
Heliodoro Castaño Pedrosa|1n1i
René Hofman|2p3n
Precious Monye Onyabor|3g0t
Jaroslav Šedivec|0i1c0r0y1g
Žan Benedičič|180q2302
Omar Correa|383s
Jorge Villazán|383s
Leonardo Raúl Villa|1g0p
Giuseppe Torromino|1c0j091e
Emil Zubin|0w0p
Giuseppe Zampano|1c0a
Chedric Seedorf|2n01020o1i
Jackie Sinclair|241z
Fumaça|2q1z
Filippo Carini|0j160w10
Sergio Codognato|0i01160y
Paul Taylor|2y1u
Alessio Viola|1b17150o0s
Jürgen Glowacz|292b
Michael Ferrante|1b22
Clóvis Bento da Cruz|2q3c39
Pietro Visconti|1a0x0u
Deian Boldor|081713030f
Daniele Donnarumma|0q05
Luca Nizzetto|0x16
Stefano Padovan|1c00130v
Davide Cinaglia|180309
Giovanni Fietta|0q0x141e
Emanuele Gatto|0g1109
Davide Marsura|0l160c
Alfredo de los Santos|383s
Dave Carlton|2522
Antonio Roberto Cabrera|3q37
Renzo Contratto|0706100c
Riccardo Corallo|181a0x041d0t0y1h1409
Giordano Colausig|0l0b01000r030v
Roberto Cortellini|0l0z161h1e
Nicola Corrent|0q02160o050y11190f
Marco Ferrari|1a0d
Marinus Bester|2d2a2b
Markus Feldhoff|292c
Luigi Consonni|00050y1h
Alessandro Conticchio|1a0e010j09
Claudio Coralli|0x0m0s
Marcus Steegmann|2d28
Nicola Iannotti|1b12
Paul Wilkinson|2026
Mikael Yourassowsky|2y37
Matías Cuffa|0g170w10
Peter Endrulat|282a
Willie Gardiner|242x
Geremy Lombardi|010o0d
Johad Ferretti|1b021h
Dávid Forgács|0710
Antonio Pais Castroagudín|1j1s
Gianluca Di Chiara|170j0h0d0r0t
Leonardo Fontanesi|0l0z0n
Benito Rubiñán|1p1i
Simone Emmanuello|07000r
Andrea Arrighini|1a10
Claudio Morra|090f
Lorenzo Paramatti|08011d11
Adedoyin Sanni|0l13
Alain Mendy|0d03
Albert Cluytens|2y3o
Emmanuel Karagiannis|2y3o
Lyle Della-Verde|251y
Cristian Dell'Orco|180d0n
Willie Penman|1z2x
Aniello Salzano|1c0p
Giovanni Sbrissa|0z0n110v
Ivan Lanni|180j1003
Nicola Falasco|0l0z0r03
Des McLean|1x2w
Rubén Palomeque|080q0x
Jacopo Manconi|0j12
Semih Yuvakuran|2u2t
Sandro Bloudek|0x02
Peter Mollez|3o2z
Stefan Studer|2d2e
Simone Vitale|1513
Carlo Ferrario|0g0o
Matthias Stammann|292c
Willy Geurts|2y3o
Sandro Ciotti|1f04
Wim van Til|2p3n
Lino Grava|01020o090f
Matteo Teoldi|020p
Willy Carbo|2z2p
Willem Korsten|231y
Uwe Tschiskale|272a
Thorsten Flick|2e05
Gaston De Wael|2y3o
Tommaso Romito|05130y
Alexis Nicolas|211w
Alexander Conrad|282e
Alfred Pyka|3j2a
Peter Creve|3o2z
Ignacio Castro García|1j1p
Alexandre Bonnot|2g26
Gennaro Acampora|01050r14
Giovanni Di Noia|0z0g
Giovanni Terrani|010r
Alec Cleland|202x
Alessio Sarti|0z020d
Alhandra|2r2s
Amadou Konte|1d14
Javier Sagarzazu|1p1r
Garry Brady|1z1y
Darren Kenton|2324
Christophe Pignol|2k2j
Daniel Bernard|2j2g
David Robertson|232x
Diogo Tavares|1f0q150b1d0o19
Domenico Botticella|170y
Franck Vandecasteele|2l2g
François Lemasson|2i2h2g
Gianfranco Dell'Innocenti|08031h0c0v
Gianluca Falsini|070i0o0w0d0s110f
Gilbert Bonvin|2i2l
Ruiter|2m2j
Gianluca Savoldi|18071a1c0o05100s0p
Cesare Rickler|080g160u10
Jacky Bonnevay|2h2l
Jean-François Daniel|2m2k2l
Jean-Christophe Marquet|0b2h2l
Jean-Pierre Bosser|2l2g
Jean-Pierre Teisseire|2i2l
Henri Zambelli|2i2h2l
José Carlos Leite de Sousa|2q2r
José Ferdinando Puglia|0k000h3b2s
Ian Wilson|2v2024
Jean-Manuel Thetis|2h1m
Johnny Ecker|2k2h
Johnny Gavin|1y26
Jorge Humberto Raggi|010v
Messias Timula|2q3m
Alan Suddick|3l1z
Nicolas Raynier|2k2j
Rob McKinnon|1t1z
Roberto Onorati|1a060b042l
Julien Stopyra|3i2h2j
Ambrogio Valadè|17010h1h
Laurent Mohellebi|2j2g
Carlos Medrano|1j38
Ludwig Norbert|2x1y
Luigi Fuin|00040h0f
Manuel Garriga|2m3i
Maxime Fulgenzy|3i2h
Mickaël Rol|2i2l
Juan María Mujika Izaguirre|1p1r
Mário Teixeira da Costa|2q2s
Nicolas Bonnal|2k2j
Oussama Essabr|1c000v
Pascal Fugier|2i2h
Philippe N'Dioro|2i2l
Pietro Zammuto|1a000u1e
José Pérides|2q3m2s
Tommy Johnson|212w20
Aldo Dolcetti|1a0z001d10
Aldo Firicano|0e060y0c
Aldo Nardi|0m0309
Aldo Scaramucci|0611
Éric Boucher|2m2i
Éric Decroix|2k2h
Achille Fraschini|0l011d0o050w0f0v
Agatino Cuttone|0z0r0s09
Agostino Garofalo|0k160y111409
Allan Pierre Baclet|150j0v
Alberto Nocerino|1a1b1c
Alberto Reif|070105031h0f0v
Alberto Savino|0l0j05190p
Salvatore Jacolino|0l000u1h19
Sandro Salvioni|0l170d
Serge Roy|3i2h2j2l
Stephen Hughes|242x
Angiolino Gasparini|180l010o0f
Angelo Rea|1a0z1d0n
Antonio Di Carlo|1f0b0d0r0u03
Antonio Rizzolo|18071a040j0w0h13100t19
Bruno Nobili|181a0e13030a
Bruno Padulazzi|0109
Alessandro Frau|1a010h1003
Alessandro Noselli|1a0n1g0c
Alessandro Pedroni|0x010o091e
Alessandro Romano|0l0z0b040o050f
Alessandro Scanziani|180q0b01120a
Alessandro Tulli|0j120u030y1g0v
Alessandro Turini|0q1c020f
Alessio Scarchilli|0j030a090c
Alex Pederzoli|18080q1c000w0t0p
Alex Pinardi|070e0x0j160v
Amaro Viana Barbosa|3r3c00
Anderson Luís Pinheiro|1c053b
Andrea Cristiano|180m
Andrea Fabbrini|1c16090v
Andrea Milani|1f0k0l04161g
Andrea Rabito|0x1202160w0t0a19
Angelino Rosa|03190p
Angelo Longoni|073h0402
Angelo Paradiso|0z040j0510
Antonio Soda|0k0m0h1h1g
Armanno Favalli|0l0x17
Ari Hercílio|3r3c
Carlos Horacio Salinas|3q3738
Domenico Di Cecco|1a0i0g
Claudio Ferrarese|0e0x050u0y1419090f
Claudio Pani|0e160u1g
Claudio Valigi|1b1d0w0r0319
Cosimo Sarli|1c1d2l09
Damir Stojak|2e05
Daniane Jawad|080b0r
Daniel Maa Boumsong|011e
Daniele Davin|0e0d09
Daniele Di Donato|180h1109
Bruno Ruzza|0w1e
Emanuele Morini|17030v
Carlo Gervasoni|0k0q0x0u0f
Daniele Ficagna|0z0m06151114
Daniele Gasparetto|07160w1h
Daniele Gregori|1b0q0b130y0p
Daniele Martinetti|030n09
Dario Dolci|02161h190v
Dario Rossi|18150j161310031h19
David D'Antoni|0z0m150b0y190p
Davide Giorgino|0j0d1g
Davide Matteini|1c0m120w0h0d130t0v
Davide Morello|1f1009
Davide Saverino|180x120t141e0p
Davide Sinigaglia|070z0b010o0w0d0t19
Denilson Gabionetta|1c0d100y09
Carlo Sabatini|0q0r
Carlo Soldo|01040o1g
Carmelo Mancuso|180q0j1d020o
Danny Uchechi|2422
Francesco Marianini|0m0j1g
Enrico Guarna|1f180k14
Ernesto Galli|0l0z1h0c0v
Eros Schiavon|1a0w1h1e
Ettore Marchi|1b0n1g
Ettore Trevisan|0k2l0u0s1g
Fabio Gallo|070l0q011419091e
Fabio Viviani|0q020o1e0v
Fabrizio Larini|0x010h0d0t1h
Federico Gerardi|1f180q0o0s0y0c0p
Federico Rizzi|0x0y1g
Federico Viviani|1c10
Felice Mancini|1513
Lorenzo Pasqualini|181c0d0y
Edo Patregnani|1h0v
Eduardo Neves|3r3c
Elvio Salvori|18070617030c
Emanuele Curcio|1d03
Emanuele Ferraro|2d1f180l0u0y
Emidio Oddi|1f18030c0f
Emiliano Díaz|1a38
Emiliano Salvetti|080z0n1h0f
Francesco Stanco|1610
Francesco Zanoncelli|18070l0e1c0m0b0j020o0w1h
Ferdinando Miniussi|1a0k011g0c
Ferdinando Vitofrancesco|0x0j020r
Fermo Favini|070l0q0t
Fernando Pandolfi|3q370r
Fernando Pasquinelli|3724
Filippo Cristante|1f1d0w0u
Filippo Tasso|0j0o0h0u030n
Flavio Destro|180z0m130s09
Flavio Lazzari|180m1d160w130c
Francesco Cosenza|1f1a0j0s
Francesco De Francesco|0q0x0b0j020y1h1e
Francesco Fonte|1a0k1b1704
Francesco Millesi|1a0i170y14
Gaetano Vasari|0e0z0j0h0a
Gaetano Vastola|181a0y
Gennaro Monaco|0i0m05
Gennaro Olivieri|0r030y1h
Gennaro Rambone|0l050y0p
Gennaro Troianiello|0817150h0y0n11190f
Giacomo Filippi|171d191e
Giacomo Gattuso|0i0q0y1h
Giampaolo Di Magno|1703
Giampietro Perrulli|18120r130y0c0v
Giancarlo Galdiolo|060w0a
Giovanni Orfei|180i04160h0t0y090p0f
Giovanni Passiglia|1f010r100v
Giovanni Sartori|0g020a190c0p
Giandomenico Costi|1f0l1d0216110p
Gianluca Francesconi|0b0005130t
Gianmatteo Mareggini|06120h1119
Giannantonio Sperotto|1a050t030c0v
Gianpiero Piovani|0l0e120d0u
Fulvio Francesconi|0i0q0t030a
Gabriele Paoletti|1d160t03090c
Gaetano De Rosa|0k0b050h0s
Gaetano Grieco|1a0m170b0o050d
Giorgio Di Vicino|0k1c0j05130u0y1h1419
Giorgio Roselli|0k0801130a0v
Giorgio Rumignani|1011
Giovanni Griffith|070l0m0h0d03
Giovanni Ignoffo|1a1b171d050h0r0y
Giovanni La Camera|1b0q0w0s
Ivano Della Morte|181a0z0g0b040j0o0t090v
Ivone De Franceschi|0k0g0w0y2s0p
Jim McCalliog|1w1t
Juri Tamburini|180z160y0v
Leandro Vitiello|181b0x050v
Guido Ugolotti|1a1003
Irakli Shekiladze|0m14
Ismael Rivero|383s
Ivan Piccoli|1f0z
Giuseppe Pavone|17011309
Giuseppe Pugliese|0o0y0f
Giuseppe Russo|180i1c1d190f
Giuseppe Secchi|07020w031g0c
Giuseppe Tamborini|0x0s030a
Graziano Mannari|1a0q020d1011
Giuseppe Gatta|0j0o1314
Mark Robson|1y2622
Marco Piccioni|18040o0w0n
Marco Roccati|1f080m06050r
Marino Magrin|07000f
Mario Mereghetti|0701040c
Lennart Bak|170y
Leonardo Pettinari|07060s
Leopoldo Raimondi|0d030p
Lino Golin|17020o0f
Lorenzo Scarafoni|1f180k0z0h101g
Lorenzo Sibilano|0k1c0f
Louise Parfait|180z1c0b0j0u10
Luca Mattei|0q06100c
Luca Tedeschi|080x1c0d14191e
Luciano De Paola|070l0e1c1504
Lucio Mujesan|1a0k081d030y0p0f
Luigi Della Rocca|07080i0x0j101g
Luigi Martinelli|180g11090f
Luigi Mascalaito|0z0112100f
Luigi Menti|0w0v
Luis María Zugazaga|1q1p
Luis Pentrelli|3q37060c
Mahamet Diagouraga|080g161h
Manolo Pestrin|180z0x15041d0h0y09
Manuel Scalise|180y
Marco Domenichini|0m0613
Marco Gori|0x0m0o
Marco Gorzegno|0l0m000n14
Marco Mancinelli|1f180f0v
Mark Strukelj|100t031e1g
Massimiliano Farris|1a13101909
Massimiliano Esposito|0l0g04050r0t191g0p0f
Massimiliano Fusani|0k0g01160r0n
Massimiliano Marsili|1603
Massimiliano Scaglia|1f0k061e0f
Massimiliano Tacchinardi|011d
Massimo Drago|1a0i1c
Paul Miller|1y26
Massimo Gotti|18070m0w190c
Nello Di Costanzo|0205
Nicola Donazzan|010n
Nicola Princivalli|1f171d0y1g0p
Nunzio Di Roberto|0z1c171505
Orlando Pereira|3r390c
Piergiorgio Negrisolo|130t030a0n0f
Piergiuseppe Maritato|0q0600120t0s0v
Pierre Giorgio Regonesi|070m00
Pietro De Giorgio|1c0m151d050r
Filippo Sgarbi|010r
Mauro Nardoni|0l120h0t030v
Mauro Valentini|070e
Maximiliano Cejas|1b19
Michele Cossato|070g060r0p0f
Michele De Nadai|04020o030y
Michele Di Piedi|060r
Michele Tardioli|0z0r13
Miguel Medina|0r0c
Mirko Cudini|181a0e0b0o0r0y090v
Mirko Pagliarini|1a1c0b10
Natale Gonnella|070q01130f
Natalino Fossati|0b0a09
Nazzareno Tarantino|1c0m1e
Massimo Lotti|1b0j0p
Massimo Minetti|0q0b1d02100t1e0f
Massimo Pellegrini|1f0e0m01160o0n1h
Matteo Mandorlini|0l0w0d0u1014
Matteo Pivotto|0g0j160h031g0f
Mattia Graffiedi|1f0z060216050u11191g
Mattia Marchesetti|0g0x0a1g0v
Maurizio Lauro|1f180z0s19
Maurizio Nassi|1f0l050w0s
Nello Governato|0q0104090v
Paolo Alberto Faccini|1a0w0d0r100314
Paolo Dal Fiume|050r090c
Paolo Foglio|18070g0b0s110p0f
Paolo Grossi|0l11190f
Paolo Mandelli|1701041d160o0t0n
Paolo Monelli|180k06040o130v
Paolo Ponzo|0z0b160t14
Pascasio Sola|3q38
Paulo Cabral|2q3m
Richard Lee|2526
Renzo Gobbo|0l0q1d0p
Renzo Rossi|0q0104
Riccardo Fissore|07010j14090v
Riccardo Innocenti|020r1h
Riccardo Maspero|0x060j0r0t0a090v
Pietro Maiellaro|1a0k1b060h0p
Pietro Santin|0y1h
Pietro Strada|080l0x0b0d0r0t0y0a
Raffaele Gragnaniello|1a0j05
Raffaele Longo|1b060b16050h0d030y090v
Raffaele Rubino|0k0r0y1109
Raúl Alberto González|3q0l1c0y
Renato Dehò|1f010o
Roberto Goretti|1f0k080q17050r0t
Roberto Montorsi|000o0w
Roberto Scarnecchia|02051003
Roberto Sorrentino|080e0i05
Roberto Soldà|070q00040o0f
Roberto Tacchini|0k01
Roger José de Noronha Silva|3a3b39
Romeo Papini|0j131419
Rosario Pergolizzi|18080l050w0h0s
Ruben Garlini|070q
Salvatore Ferraro|1b010219
Salvatore Mastronunzio|1f180m17151114
Salvatore Russo|1f050y19
Salvatore Sullo|1a1d130t
Sandro Vanello|08010h0f
Sean Sogliano|1f0b050r09
Sergio Marcon|1f0g0u0a190c0v
Sergio Petrelli|1f3h000410030f
Settimio Lucci|1f1a0m040u03190c0f
Silvio Francesconi|190c
Simone Guerra|1b0u140p
Tomislav Šarić|1c0d
Stefan Moore|2124
Vincenzo Romano|1a080m0b03
Vincenzo Sommese|1f18160u090v
Vincenzo Zazzaro|020s0y
Vittorio Micolucci|180k130c
Wagner Diniz|3b39
William Pianu|0k001e1g0p
Zoran Živković|3p34
Luís Carlos Gálter|3c3a
Oleksandr Damin|3233
Milan Jeremić|2q35
Alessio Luciani|040y
Piet Keur|2p3n
Nathan Holland|2022
Jérémie Broh|0w0d
Siumar Ferreira Nazaré|0w1e
Stefano Di Chiara|180e0x0b040j1d1h
Stefano Ferrario|0i0q0j0d19
Stefano Garzon|1a0g0x130f
Stefano Gioacchini|0r0y0p
Stefano Impallomeni|0z0d1303
Stefano Lombardi|1f18080i0b01040216050r1e
Stefano Lorenzi|070g13101h1e
Stefano Pellegrini|160o030a0c
Stefano Vavoli|0b0f
Toninho Carlos|3r39
Ugo Tosetto|1a1b02160o1h0v
Valentino Valli|070q021h
Valerio Foglio|070o100s0v
Valerio Spadoni|0703
Vanderley Lázaro|3r3c
Vedran Celjak|1b0w0a
Vincenzo Marruocco|1a0e170j1d0y
Simone Sannibale|040y
Davide Facchin|020w0s
Adda Djeziri|242x
Lorenzo Andrenacci|0l0q
Alessandro Berardi|040f
Enrico Bearzotti|0w0f
Allan Young|1x1w
Arthur Horsfield|1z26
Alan Birchenall|1w24
Alan Dickens|1w22
Alfie Stokes|251y26
Andy Malcolm|1w22
Billy Jennings|2622
Billy Houghton|2426
Barry Stobart|211u
Ben Gill|1x26
Billy Stewart|1j1v
Alessandro Moro|18171e0c
Alessandro Sbaffo|181a0g0q0u0s
Alfredo Murça|2r3m
Amedeo Benedetti|0g100s
Andrea Bertin|0g01
Andrew Mitchell|1u2x
Andrija Balajić|3p2s
Andrés Bertolotti|3q37
Andy Graver|241z
Andy Lochhead|2124
Angelo Corsi|131h
Andrea Migliorini|121h0p
Albert Franks|1z2x
Alberto Gerbo|1f17011g
Alberto Libertazzi|1f0011
Alberto Marchiori|0b0v
Alec Gaskell|1t1z
Alessandro Ligi|1a0k0z1c0d1g0v
Alessandro Livi|01020c
Antonio Caracciolo|0k0l0x0b010f
António Eleutério dos Santos|2r3m
Paco Salillas|1s1o
Danny Hill|1y26
Dave Metchick|1x25
David Byrne|251y26
David Jenkins|1x1y
Clive Wilson|1w1u1y
Dale Gordon|2x22
Davide Luppi|160n0f
Gianluca Luppi|07080z0600050p
Bruno Agnello|3g39
Callum Tapping|2w1y
Carlos Simões|2r3m
Clive Colbridge|231u
Mohamed Fofana|0y1h
Daniel Semenzato|0q0x15010j1e0p
Daniele Pedrelli|0z0110141e
David Rennie|2324
Davide Carcuro|1c060y191e0p
Davide Colomba|18081c170d1h
Ersan Doğu|2t2b
Enrico Malatesta|0q0x
Gary Stanley|1w20
Fábio Augusto Machado|3c3b
Salvador Martins|2q3m
Gaël Etock|1j2s
Eric Herrera|1a0j
Eric Smith|2w23
Fabrizio Di Bella|04120u
Fabrizio Paghera|1a0l3h0f
Federico Furlan|0l020o19
Federico Groppioni|0k05
Fernando Cafasso|381e
Fernando Freitas|2r3m
Fernando Perdigão|2r3m
Fernando Tomé|3m2s
Filippo Mancini|011u
Francesco Nicastro|0i0r1310
Francesco Russo|1a09
Francisco Nóbrega|2r3m
Giuseppe Accardi|0817010h0t0p
Diego Bogado|381e
Dino Marino|010j
Domenico Germinale|1b0q17011h
Dragan Stevanović|352c
Dênis Oliveira de Souza|3c39
Edoardo Catinali|1f0r0u
Gordon Marshall|2w1z
Harry Worley|1w24
Ray Iggleden|2324
Juan Ignacio Otero|1n1p
Gennaro Ruggiero|0k0h
George Johnston|1x25
Giacomo Bindi|1c17010o0w11
Gianluca Sampietro|1f100a
Gianni Fabiano|0q0d
Gilson Luís Pinheiro Júnior|3c0r
Giovanni Bruno|0q150t
Giovanni Proietti|0i0r
Giuseppe Statella|0k1b0y09
Glenn Keeley|201z
Graham Moore|1w1t
Ian Thomas-Moore|2322
Jason Drysdale|1z26
Hasan Vezir|2u2t
Mehmet Oğuz|2u2t
Gary Chivers|1w26
Graziano Battistini|0k1h1e0c0f
Marco Monti|0701040t0s
Francesco Turrini|1f0q050d0u
Santiago Aloi|3826
Iñigo Lizarralde|1q1s
Jimmy Holmes|241y
Jimmy Smith|2w1z
Joaquim Pacheco|3m2s
Joaquim Neves|2r3m
Angelo Antonazzo|18080g0m15160s
Vasco Tagliavini|17010c
Ahmed Abdulla|1x22
Juan Carlos Blanco|1s3s
Matteo Lignani|120r
Ian Davies|1u1z
Francesco Rampi|120o0r0t
Jack McClelland|1x25
Keith Bradley|2120
John Ryan|1x251u
Junior Lewis|2524
John Moncur|1y22
Ken Mulhearn|201u
Lawrie Madden|1x24
Wietse Veenstra|2z3n2o
Alessandro Cucciari|0j1d160r030a11190f
John Olufemi|0h0p
Johnny McNichol|1w1z
Jorge Soares da Silva|2r3m
José Ferreira Pinto|2q3m2s
José de Jesus Mendes|3m2s
João Fonseca|2q2r3m
Julian Uccello|1c02
Kelvin Matute|0z1c1g0c
Ken Nicholas|1x26
Kevin Stead|1x1y
Leandro Martínez|0x0d19
Leonardo Perez|180k10
Lito|3m2s
Loris Damonte|0b1d
Gabriele Rolando|0h0a
Andy Firth|1v2x
Daniele Sommariva|0b0o13
Mark Blake|2124
Mark Higgins|201t
Mark Lillis|211u
Mark Seagraves|1v1u
Mark Ward|201u22
Neil McDonald|201z
Matthew Spring|2326
Malcolm Webster|1x25
Nigel Callaghan|2126
Marco Firenze|1c0d11
Mário da Silva Mateus|3m2s
Mario Pacilli|1a0x0j19
Martin Russell|241t
Martino Borghese|0k0q0b01121314
Matteo Chinellato|060b020w0t0p
Matteo Lanzoni|0k0q170a
Mattia Minesso|0g0w0v
Maurizio Thermes|171603
Michele Franco|0k0q0x120w0r0y
Miguel Arcanjo|2r3m
Mike Walsh|201u
Milan Bortel|0i1h
Armin Eck|2d27
Nicola Ciccolo|0g01041d0f0v
Luca Ghiringhelli|021h
Luca Tremolada|0l0q010u100t
Luigi Falcone|0i0j
Lúcio Soares|3m2s
Manuel Caldeira|3m2s
Manuel Francisco Serra|2q3m
Manuel Mancini|041d0y110f
Daniel Ünal|3603
Enrico Morello|1d0d0t1h
Drissa Diarra|0j0r
Onofrio Barone|0k171d0h0f
Mário Lino|3m2s
Nelinho|2q3m
Manuel António Couto Guimarães|2q3m
Robert Stillo|0b0d0r
Peter Bodak|1u1t
Paul Fitzpatrick|241v
Cristiano Novembre|000j
Lorenzo Carotti|1b0q0x0d
Nuno Santos|2q23
Oladipupo Martins|010t
Paolo Rossi|0o0t09
Paolo Rozzio|0610
Pascual Garrido|371g
Paul Ritchie|1u2x
Quim Berto|2q2s
Ramzi Aya|060t
Reginaldo Araújo|3a3b39
Ricardo Bitancort|383s
Simon Brown|251y
Simon Royce|241u
Stephen Pears|1v1t
Robert Hopkins|211u
Tommy Thompson|213l1z
Steve Earle|2524
Rob Burch|1y22
Terry Bullivant|2125
TJ Moncur|1x25
Tony Parks|251y22
Tony Sealy|25242s
Trevor Ross|1x20
Vedat Uysal|2u2t
Ross Flitney|1x25
Scott Sellars|231z
Virgílio Lopes|3m2s
Gian Piero Ghio|071a0l01040o050a
Carlos Alberto Araújo Prestes|3r39
Tonči Žilić|110f
Romeu Almeida|2r3m
Rubens Rodrigues dos Santos Júnior|3c2r
Samuele Romeo|0m0h
Serafim Pereira|2q2r3m
Silvio Luiz Oliveira de Paula|3r3c3a
Simone Farelli|1f1c1311
Simone Palermo|0x170u031e
Stefano Layeni|1b0q0p
Steve Foley|251v
Thomas Albanese|1f11
Timothy Nocchi|000w0r14
Tom Stanton|1x1v
Tony Cunningham|1u1z
Trevor Hockey|211z
Richard Budding|2p3n
Jacopo Balestri|16100s0y09
Marco Carparelli|0g0q0x0m0b100a1109
Viviano Guida|0l010o1h
Miguel García Martín|1p1i
Brian Kettle|3l1v
Burhanettin Kaymak|2e2t
Bernard Schuiteman|292p
Dirk Weetendorf|2d2b
Claudio Della Penna|0319
Paolo Acerbis|0i121g0v
Angelo Aimo|0q160r1e
Juan Andrés Gómez|1k1r38
Tite|3c39
Matthias Ruländer|282b2c
Jochen Kientz|2d2e
Franz-Josef Tenhagen|283j
Domenico Cristiano|18040o050y0p
Brian O'Neil|2w2c
Yonese Hanine|180g1c
Yuriy Hulyayev|3231
Óscar Duarte|2r3m
Marco Martini|150w0r130t
Luca Tognozzi|0l06130s
Luigi Piangerelli|0l0z060j1g
Gesualdo Piacenti|0o0d13030a1h
Leonardo Occhipinti|0l0e0q06010u10
Norberto Outes|3q37
Jorge Caetano Rubens|3r3b
Sérgio Lopes|3r3b
Emanuele Berrettoni|180i1c04050r1h0f
Fabio Calcaterra|0k0i0z0104111h
Emanuele Pesoli|1f13110p0f0v
Sergio Magistrelli|070q010j0h0a
Antonio Zito|1a1b1c0y1119
Luca Tomasig|070e0w0t
Domenico Fontana|02050v
Guerrino Rossi|0e0z0x00111h
Giovanni Migliorini|0q01040t0v
Daniele Amerini|0615160h130s0p0f0v
Claudio Ambu|18150b01040o0r
Roberto Amodio|1a0j1d05
Luca Anania|1a0i010j120w13
Paolo Baldieri|1a0m0j0r131003
Ignazio Arcoleo|0b0h0s
Antonio Azimonti|0b030c
Giancarlo Bacci|0806020w03090c
Dario Baccin|1f180z0g0005191e
Roberto Badiani|0412050a
Milan Ćalasan|3435
Nathan Lowndes|2326
Costanzo Balleri|0112161h09
Giacomo Banchelli|070e0m060t0c
Andrea Bandini|0l010t
Andrea Romanò|1c01
Márcio Ferreira|3b39
Ilario Aloe|1801
Edson Cegonha|3c3b
Francesco Franzese|1f0f
Mathieu Moreau|0114190p
Alessio Tombesi|1a0g150d0r1g
Marco Moro|181d1h14090p
Frank Large|2524
Gianluca Zanetti|0z0x1712020o0d13
Gianluigi Rigoni|0w0v
Matteo Placida|0q020o
Mattia Rinaldini|181b020w
Riccardo Pasi|080x160d
Valerio Anastasi|0g0o0t
Mariano Romano|0o0n11
Jacopo Fortunato|0q011h1e
Pedras|2q3m2s
Giampaolo Calzi|0r0t0a0v
Massimo Gazzoli|0m0b10
Eros Bagnara|011e
Nicolas Bovi|0e0t
Luca Lulli|0q13
Morris Molinari|18150o0t0y1g0c
Brian Rowan|2126
Unai Veiga|1q1r
Jon Guruzeta|1q1r
Manuel Ríos Quintanilla|1p3k1l
General Viana|373s
Antonio La Palma|1a0k0j05
Marcial de Mello Castro|3c3a
Mikel Loinaz Balda|1r1o
Álex Alfaro|1p1l
Dennis Gyamfi|3424
Cleberson Souza Santos|2o3b
Marcel De Bellis|180v
José de la Sagra Fermín|1k1j
Auro Enzo Basiliani|140f
Urs Güntensperger|362e
Alberto Batistoni|0z0603140f
Francesco Battaglia|0g1h090p
Massimo Beghetto|080g0r0p0v
Pierangelo Belli|020f
Giorgio Barbolini|01160w0t03
Giuseppe Baronchelli|0l0i0z060j
Simone Santarelli|1704
Jan Oliveras|3403
Eder García|1q1r
Davide Belotti|010o1e0v
Paolo Benetti|1802111g0p
Roberto Bergamaschi|0l0e0b01100t14
Erik Regtop|2n2l
Samuel Wiafe|0b16
Gabriele Calvani|150b
Alessio Bruno|130v
Francesco Di Gennaro|05130f
Luca Calapai|0i16
Andrea Mancini|130v
Remo Bicchierai|0i0m01
Giambattista Bonis|0114
Claudio Bizzarri|06040p
Filip Krstić|121l
Luca Birigozzi|1b100319
Sebastiano Buzzin|0i06010f
Francesco Stella|2x11
Pietro Broccini|010a1h140p
William Bronzoni|120d14
Giovanni Bolzoni|0b050y0a
Antonino Bonvissuto|1f180k0x1c150t0v
Mauro Briano|170o0s091g
Emanuele Brioschi|0k080q0x0p
Ruud Suurendonk|2n2j
Mario Brugnera|080e06
Gabriele Bongiorni|180x
Raffaele Biancolino|1f1a1d0y0p
Filippo Petterini|0r13
Franz Krauthausen|272a
Vittorio Caporale|0805090c
Thomas Kläsener|2f2a
Werner Ipta|272a
Dirk Lellek|362b
Luigi Cappanera|0j100a14
Francesco Cappelli|030p
Paolo Carbone|170a
Davide Caremi|1f0q1513
Alessio Campagnacci|1b0r0s11
Alfonso Camorani|1a060j130y1114191e
Salvatore Campilongo|1a0m1504020h0y0p
Alfredo Cariello|180g1c150y
Marcello Campolonghi|0l0z0q0x1c0j020o0u0t11
Marco Candrina|0k1b17
Giacomo Callegari|0611
Vlad Marin|0003
José Cabrera Bazán|1n1m
Abou Diop|1c0j1909
Pape Dia|1a0c
Patrice Marquet|2m2g
Jorge Amaral Rodrigues|2q2s
Michael Kostner|2d2e
Christian Cesaretti|0m150o
Sauro Catellani|0116050d0c0f0v
Giovanni Cattozzo|07081e
Roberto Cesati|010d130u
Gabriello Carotti|18020t0v
Eupremio Carruezzo|1f0e0q120o0t0y0p
Helmut Schmidt|2728
Holger Hiemann|2d2c
Walter Casaroli|0q0m0d13031g
Armando Cavazzuti|0e160h100s030c0p
Daniele Chiarini|06100c
Tommaso Chiecchi|0g17161h
Romano Cazzaniga|0o0s09
Antonio Ceccarini|1a0i1d0r
Mario Castellazzi|0i0x12030n14
Franco Cerilli|010o0w130v
Catello Cimmino|181a0q02
Nicola Ciotola|1a0q05100f
Stefano Civeriati|01120p0v
Gianfranco Circati|0e17160w0d0y191e
Davide Voltan|1c0w
Helmut Rahner|0t0s
Roberto Bocareli Silva|392s
Santos Bedoya|1p1i
Remie Streete|1z2x
Ben Greenhalgh|0q01
Alessandro Cesarini|1114
Angelo D'Angelo|1a1h
Leonardo Bianchi|0m10
Andrea Marconi|0q0p
Alessio Benedetti|0x0r
Leandro Campagna|150d
Gaetano Capogrosso|180u110p
Giovanbattista Catalano|0d13
Federico Maracchi|1e1g0p
Samuele Pizza|1a0m0o
Rosario Licata|0q171h0c
Emiliano Massimo|1a03
Antonio Bocchetti|0j0w
Giuseppe Giovinco|0010
Leonardo Terigi|1c11
Elio De Silvestro|000t
Nicolas Di Filippo|0s11
Jevrem Kosnić|0h100s
Carmine Palumbo|0x0j05
Mattia Sandrini|0d0v
Matteo Solini|0g010t0s11
Matteo Cincilla|010d
Nicola Lancini|0l0p
Federico Scappi|0g010t
Gabriele Zerbo|0g0h
Sergio Garufi|0i0s
Ian Snodin|2023
Mattia Desole|01020o
Juan Carlos Mamelli|1n38
Juan Luis Irazusta|1j1s
Ramón de Pablo Marañón|1k1j
Gladestony Estevão Paulino da Silva|1t3b
Moses Odjer|0i0y
Emanuele Bardelloni|0l0q0p
Elio Calderini|0i150r
Francesco Corapi|1b0d
Vincenzo De Liguori|1f1b
Desiderio Garufo|0i0d
Antonio Montella|1d100y
Daniel Alonso|1m3s
Ruben Gerardo Grighini|0p0v
Moreno Beretta|100a
Andrea Tripicchio|1c0s
Giuseppe Aquino|1f1815
Tommaso Silvestri|001h
John Cushley|2w22
Kurt Eigl|2d29
Paolo Facchinetti|070b0w
Jürgen Luginger|292a
Luca Milesi|071b
Daniele Celiento|0511
Serafín García Muñoz|1j1p
Cristiano Scazzola|0b160o1014
Alessandro Vecchi|0d1h
Carlo Crialese|0z0x0d
Luca Del Papa|0013
Daniele Forte|0z17
Valerio Nava|18071h
Emanuele Fonte|0l0z
Nicolò Lolli|0z0d
Antonio Romano|0l0z01
Federico Serraiocco|0l0g0v
Gianluca Turchetta|0z0j0d
Luke Simpson|2426
Davide Cordone|0i0b0112020o19
Gianni Corelli|051h1419
Roberto Colacone|1f180q0x170b160o0d1h1e0v
Andrés Ramírez|1j1s
Antonio Colomban|0e02
Claudio Correnti|0k0q0t
Nicolò Consolini|080z0n
Pierluigi Cappelluzzo|13110f
Ben Marden|1x26
Zoran Švonja|0d0y
Lorenzo Prisco|130y
Davide Petermann|0h0s
Yves Lenaerts|2z2o
Dimitri Mbuyu|3o2z
Jean-Marie Houben|2y3o
Michele Russo|0w11
Riccardo Cocuzza|010d
Ivano Comba|000u1h1419
Pasquale De Vita|070o0f
Luca Barlocco|070q00
Davide Cais|07000t
Simone Rosso|0l09
Emanuele Rovini|0m1h0c
Giuseppe Ruggiero|1800
Tom Sweenie|1x24
Erik Panizzi|0t1h0v
Roberto Gimelli|1f101g
Andrej Modić|0l020v
Mattia Altobelli|1713
Edoardo Defendi|0l0q
Alberto Filippini|070q0x0w0y0n1h0p
Kevin Magri|0g0s0v
Mirko Bruccini|0x0t14
Andrea Beduschi|0j0o1h
Cristian Bunino|001211
Luca Checchin|0l0f
Fabio Eguelfi|070z0x01
Lorenzo Filippini|0k0z1c04
Dario Maltese|0h0t
Mark Redshaw|3d1u1t1g
Giuseppe Messina|0i0t
Giovanni Cristofari|1b0q0h03
Alan Tyrer|1x20
Théodore Szkudlapski|3i2j
Brian Pinas|2p1z
Abe Knoop|2n2p
Eef Mulders|3n2o
André Stafleu|2p3n
Jacques Culot|2y3o
Vincenzo Tommasone|01040s
Ange Di Caro|2m2h
Daniele Mignanelli|1813
Harry Taylor|251z
Christian D'Urso|1803
Giuseppe Scalera|0613
Roberto Pirrello|120h
Michael Fabbro|0g1011
Matteo Legittimo|180j0y
Simone Palombi|040j0y
Luca Germoni|040d0r
Ahmed Guilouzi|0z16
Amaro Nadal|1m3s
Andy Walker|2w1z
Arsénio Duarte|2q3m
Felino Jardim|2p3n
Casimir Nowotarski|2m2k
Christian Montes|2m2j
Claude Robin|2k2i
David Terrier|1z2l22
Dennis Esposito|010o0t
Domenico Volpati|0l0q0o0t090f
Francesco Stacchino|0x00
François Degelas|2y3o
François Milazzo|2h2l
Giovanni Improta|1a0j050a1h
Luca Crosta|0e02
Jean-Claude Nadon|2k2i
Jean-Marc Martinez|2i2h
Jean Hédiart|2m3i2h
Helmi Loussaief|2j14
Gordon Marshall|2w2x
Rik Matthys|2y3o
Jocelyn Rico|2l2g
Rodrigo Fernandes Alflen|3g39
Federico Varano|070z
Luc Beyens|3o2z
Marc Delaroche|2m2j
Marcel Defalco|2h2g
Marcel Nowak|2i2j
Michel Audrain|2m2h
Mohammed Abderrazak|2i2l
Mustapha Ben M'Barek|2m3i
Pascal Rousseau|2k2h
Patrice Feussi|0b0r100y
Philippe Chanlot|2k2h
Pierluigi Borghetti|0l1c0r19
Pietro Fioravanti|0z00040u
Pires Constantino|2i2h
Plinio Serena|1b0x000j0c0v
Stuart Slater|2w242622
Aldo Dorigo|011g
Aldo Nardin|17040j0519
Aldo Nicoli|17010413
Aldo Sensibile|0j03
Adelio Moro|18070z0x01020f
Adelmo Paris|080l
Adelmo Prenna|0i05031h
Adriano Piraccini|0k0z01
Adriano Zancopè|0i160w111e0v
Alberto Cossentino|0h0t1g
Thierry Oleksiak|2k2l
Thierry Rabat|2k2g
Willie Falconer|2w26
Simone Braglia|0q0b0j020o0r
Angelo Recchi|1f180z0113
Angelo Spanio|0z050d0314090p
Antonio Criniti|1a0l0e0i0h0r0s1g
Antonio Criscimanni|1a0b120510031h0c
Antonio Dell'Oglio|1806010o
Antonio Marcellini|0i0311
Antonio Marasco|1a160h0t0p0f
Bernardo Rogora|0l060w0y
Biagio Pagano|070k12160s0a09
Bidre'ce Azor|0j0a1h
Bruno Gerzelli|1f0y0p
Bruno Petroni|070i0b01
Alessandro Sturba|0i12030y110p0f
Alessandro Vinci|0m0v
Alessandro Zoppetti|180i0x0j0r13100s0y1e
Alfonso Fraile|1i1s
Amerigo Paradiso|1a0817010t0n111h19
Américo Murolo|3a0v
Andrea Cottini|1f0z0r0t
Andrea D'Agostino|0g17
Andrea Mengoni|181a1b0z0g15130u
Angelo Pereni|0i0h0v
Arnoldo Granella|2m0b2l
Arturo Gentili|071g
Attilio Sorbi|080w1003190p
Carlo Facchin|0i040o0t0s1h090v
Domenico Doardo|1b0x0b091e0f0v
Domenico Giampà|180q1c1d160y19
Dragutin Ristić|1b1c
Claudio Guglielmoni|0z011610
Claudio Maselli|080l0b0o
Claudio Pellegrini|1a0604050h090c
Claudio Pelosi|180i0x0m1519
Cristian Silvestri|180i0j0319
Daniele Degano|1f1c1d020o0d0u10
Gilberto Zanoletti|0x0f0v
Carlo Furlanis|0k080m3h
Carlo Luisi|181b16130u10
Daniele Federici|1501
Daniele Quadrini|1f040w030n1e
Dario Donà|1f08020t1e0f0v
David Giubilato|080i15050r0y11190p0v
Davide Drascek|0p0v
Davide Micillo|1f18070l0z0b000d0s
Dino Galparoli|0l0t0c
Dino Pagliari|061h190v
Carlo Teodorani|0z020t190f
Ciro Ginestra|1c15160w0r0y111h190p
Ciro Muro|040510
Duino Gorin|0z020o0p
Enis Nadarević|0k0z0b
Enrico Nicolini|1808050a
Enrique Martegani|37040w0h
Enzo Matteucci|1f01030a1h
Eugenio Perico|18070x14
Eugenio Rizzolini|0l0102
Fabio Di Sauro|1f1a1b0x01020t0s
Fabio Lupo|1f1a0k0z
Fabio Macellari|080e010j1g
Fabrizio Romondini|1a0w030y140p
Federico Crovari|040o0w1e0v
Federico Masi|0k060p
Edmondo Lorenzini|080l
Eduardo Endériz|1j1s1m
Emiliano Melis|1b0e
Emiliano Testini|0i170r141g
Francesco Sanetti|0b12
Francisco Chagas Eloia|0b2r39
Francisco Santamaría|1s3k
Franco Chiavarini|0z1g
Franco Dori|1d030p
Franco Frasi|030p0f
Emilio Docente|1f1a1d0r19
Fernando Veneranda|0l060b0h
Ferro Tontini|0i1603
Francesco Dell'Anno|01040y190c
Francesco Gallina|0z0b0v
Francesco Liguori|081719
Giulio Drago|070k0x0m001g
Gaetano Salvemini|0q0m0102110p
Giacomo Libera|070k0q1701
Giammarco Frezza|0g17010h13030y091e
Giampaolo Parisi|1a170y
Giampiero Vitali|0l06041h1g
Giancarlo Rebizzi|0k0l011g
Giovanni Roccotelli|181a0e0z171309
Giancarlo Snidaro|1f070u0s
Giancarlo Vitali|060b050w1h
Gianluca De Angelis|1f1715160f
Gianluca De Ponti|181a080z060a
Gianluca Grassadonia|0e0g17020y0p
Gildo Rizzato|0m1h1g
Franco Peccenini|0319
Franco Vannini|0q170r
Frederic Massara|0h1309
Fulvio Simonini|070z0w0u0s0c0p
Fulvio Varljen|12091g
Gabriel Enzo Ferrari|170r0a19
Gabriele Grossi|0k0j050r0t030v
Gabriele Morganti|1f0z0q0y1h0v
Giorgio Gorgone|0e0g0r131g
Giorgio Magnocavallo|070l0q0m0b01041h1g
Giorgio Pellizzaro|0l170a
Giosuè Stucchi|0l030c
Giovanni Dall'Igna|080x0a1h14
Giovanni Lorini|0l0b020o0p0v
Ivan Tisci|1a1c170b16130v
Iñaki Hurtado|1s1l1o
Jone Spartano|0l0i05030c
José Luis Moretti Sánchez|0k10
José Mamede|0b1d0r0s0y
Juan Carlos Irurieta|3q38
Kris Thackray|1f0s1e
Ferdinando Del Sole|0013
Ignacio Garate|1q1p
Ivan Javorčić|070l1c1e
Ivan Rajčić|0k1b150f
Giuseppe Minaudo|1f070x010u090c
Giuseppe Pellicanò|0k0m06
Giuseppe Perrone|18171h
Giuseppe Spalazzi|0k080b0h0u
Giuseppe Tomasini|0l0e0s
Graziano Landoni|070i040h0u19
Giuseppe Doldi|07170112
Giuseppe Galluzzo|1f0k0x1c020o1h14
Giuseppe Incocciati|1807080m020510
Marco Paoloni|181b0x0319
Marco Pecorari|181a1c0m0b000j141g
Marco Quadrini|0b050h03
Marco Russo|0w0s
Marco Zaninelli|0z141e
Marino Lombardo|0z13091g
Mario Donadoni|070x0w
Licio Rossetti|0b010u111g
Livio Fongaro|0b01
Lorenzo Rossetti|0z0q0b020w1g
Luca Amoruso|1a0i1c1716
Luca Tabbiani|0k0x0b101g
Luciano Gariboldi|070k010t0f
Luciano Iturrino|1q1r
Luciano Nobili|0h130t
Luciano Piquè|0b0w0c
Luigi Malafronte|1f1b050h03
Luigi Panarelli|1a1c061705030y091e
Luigi Robbiati|0z010h0t
Luís Filipe Vieira Carvalho|3m2s
Maickel Ferrier|0i0y
Marcello Diomedi|0k060419
Marcello Marrocco|0b160519
Marco Di Costanzo|2l0t1g
Marco Nappi|070l0z0q060b041h190c
Mario Somma|1a0b0y
Mario Zurlini|050d
Massimiliano Ossari|0x0w
Massimiliano Varricchio|0x050w13101h141e
Maurizio Moretti|181h
Nello Russo|1c010o0w1314
Nicola Lo Buono|0413
Aleksandr Alpatov|3231
Oliviero Garlini|1f18070z0q0m0104
Omero Losi|160t03
Orazio Sorbello|1a0i160w0h13
Oscar Mantegari|3q38
Pedro Lavín|1q1p
Pier Paolo Scarrone|0k0b12020d0s
Pierluigi Di Già|08010h0d130t0p
Pierluigi Magri|0l0j
Mavillo Gheller|0o1e
Michele Pietranera|0i17160o0w0t
Mirco Sadotti|0z0j020o0w130t0y1h0p
Narciso Pezzotti|0m1h
Massimo Lattuca|150311
Massimo Susic|0x1d0o0d101e1g0c
Matías Miramontes|1f0x151g0p
Maurizio Peccarisi|1f181a0z0s0y091g0p
Ottorino Piotti|071a0q0b02
Panushanth Kulenthiran|0h03
Paolo Guastalvino|1f1b0d0r0v
Paolo Pestrin|0b0w0u0309
Pasquale Fiore|1a0q050c
Pietro Mariani|1b080l0w090p
Renzo Rovatti|01050h
Ricardo Chará|0e0m0c
Roberto Derlin|0q0b140v
Pietro Pianta|1f070e0x0w0v
Poerio Mascella|0k0q120o19
Remo Vigni|0l0i0o0w0a
Roberto Magnani|1f1d160d0t1e0v
Roberto Mandressi|0i0q02130u
Roberto Passarin|010h1g
Roberto Poluzzi|0q01
Roberto Rizzo|060j0r0y
Rocco Sabato|0e0i0z0m101g
Rodrigue Boisfer|0b0r0p
Ronei Paulo Travi|3r3b
Rosario Rampanti|080l05101h09
Salif Dianda|190f
Salvatore Antonio Nobile|0z010j130s
Salvatore D'Alterio|171d130y
Salvatore Giunta|0l0q020w0f
Salvatore Vullo|1a080i0h0a09
Santos Seara Higo Oliveira|0i0g
Sebastiano Vecchiola|1f070b05130t0p
Sergio Frascoli|0o13031h0p
Sigvard Löfgren|041h
Simone Paolo Puleo|1a1c17020o
Simone Rizzato|1f0g0r0s09
Vincenzo Santoruvo|0k15
Vittorio Pusceddu|180e0m060b05090c0f
Simone Moschin|0g11
Stefano Dicuonzo|1b0010
Stefano Guidoni|1a0x000o0h0r0t0y0p0f
Samuele Perisan|0w0c
Vincenzo Iacopino|0i0m0o0a0f
Abdou Doumbia|180q0j0d1311
Adam Carson|1v1u1t
Adama Fofana|0l0q01
Adelino Teixeira|2r3m
Ademar Marques|2r3m2s
Agostinho Caetano|2r3m
Antonio Vacca|120d
Michele Nardi|0d11
António Barros|2q3m
Alan Mayes|1w26
Alan Shackleton|2023
Alessandro Gherardi|0x061d1g
Andy Hill|1u1t
Bobby McAlinden|211u
Maximiliano Cantera|1j1i
Alessandro Piovesan|0b0w100p
Alessandro Ruggeri|0u0s
Alessandro Scialpi|0q0j0p
Alessandro Turchetta|06150v
Alessandro Volpe|040y
Alexis Carra|2i0v
Alfie Conn, Jr.|2w2x1y
Allen McKnight|2w22
Alonso Piola|010n
Andrea Bavena|1a01
Andrea Burato|0g0f
Andrea Cappa|130v
Andrea Cesaro|01030y
Andrea D'amico|0i0t
Andrea Doninelli|1b0b160f
Andrea Ferrari|070o
Andrea Gasparri|0d11
Andrea Giacomini|18030y190v
Andrea Ingegneri|080z0h
Andrea Rossini|0z150d0t
Andrea Sala|0119
Andrea Signorini|1b0b
Andrea Vignali|010d0n14
Angelo Bencivenga|0q0j120d19
Angelo Gregorio|080z
Aniello Panariello|0m11
Antonino Saviano|0g050s
Alan Kirkman|1u1z
Alberto Gallinetta|01000d
Alberto Galuppo|1f0z0x0d101e0p
Alessandro Bettega|000o11
Alessandro Cibocchi|1909
Alessandro De Leidi|0717
Alessandro Elia|080d
Alessandro Evangelisti|121h
Alessandro Gambadori|18120o100n
Alessandro Malomo|030f
Alessandro Marotta|0k1b0x111419
Antonio Croce|011d0w
Antonio Gaeta|1f18
Antonio Gammone|0k0q
Antonio Piccolo|0009
António Manuel Nogueira|3m2s
Armando Manhiça|2r3m2s
Armando Visconti|1a0k03
Arnaldo Bonfanti|070t
Aílton Lira|3b39
Barrie Thomas|241z
Danny Cullip|2526
Dave Simmons|1x21
Christopher Jones|1u1y
David Kerslake|231y
David Lawson|201z
Colin West|2x26
Colin Foster|2622
Carl Muggleton|2w241v
Davide Mandorlini|0r0p0f
Denis Maccan|0l0r0p
Brian Carey|241t
Carlo Ilari|1800
Andreas Voss|292c
Eder Baù|1c020w13141g
Christian Conti|180k0q0r130f
Christian Scarlato|10030y
Christophe Lestrade|2m2g
Claudio Cavalieri|1a03
Claudio Costanzo|180a
Colin Meldrum|1x26
Cosimo Chiricò|18170j0d
Cristiano Camillucci|1f0m
Daniel Bradaschia|1e1g0c
Daniel Offredi|1a020t
Daniele Bazzoffia|0d0r
Daniele Ferri|0l0z
Daniele Giorico|0e161e0p
Daniele Greco|18040n
Daniele Morante|041e0f
Dario Bova|0z05
Dario Campagna|0x000u0p0f
Dario D'Ambrosio|060j0o111g
Dave Gibson|2124
Dave Underwood|251v26
Davide Bertolucci|0p0f
Davide Cattaneo|1b0x010o
Angelo Orazi|1b13030c0f
Dennis Fidler|1u1t
Gavin Ward|2124
Gaetano Ungaro|0r0s
Emiliano Dei|1b19
Fábio Ayres|160r0y0c
Fabio Ceccarelli|0g171e
Fabio Cusaro|0z0o
Fabio Giordano|17131009
Fabio Lebran|0q1c0d0r1h0p
Fabio Visone|1a170o
Fabio Virgili|050d19
Fabrizio Anselmi|100n0f
Fausto Ferrari|1808100n
Federico Mannini|01111g
Federico Piazza|0x02
Felice Prevete|1c0m
Fernando Folha|2q3m
Filippo Maria Scardina|0q03
Francesco Finocchio|0x0d10
Francesco Pambianchi|170d1h
Francesco Ripa|0r10
Francesco Scotti|1f0604
Francesco Vassallo|0h11
Francesco Virdis|0z160o130a
Francesco Zizzari|17130s14
Renato Acanfora|010o
Denny Cardin|0717
Diego Manzoni|0b0d
Diego Reis|0g0x
Domenico Danti|0s11190v
Domenico Maiese|010o
Eamonn O'Keefe|3g20
Edoardo Blondett|120a
Edoardo Pacini|180d0y1e
Eduardo Luís Carloto|1b010r1e0p
Elio Pecoraro|030a
Emanuele Bianchi|0r0u0a
Emanuele Nordi|151h
Marco Imperiale|0m11
Andrea Seno|080q17010w1e0p
Gerald Hillringhaus|272a
Gerry Creaney|2w1u
Giacomo Bassoli|080z
Giacomo Casoli|0q0x0m0614
Giacomo Di Donato|0g0v
Giacomo Tulli|1f0z100v
Giacomo Venturi|080x
Giancarlo Carloni|18151d0319
Gianluca De Angelis|1a1b0d0f
Gianluca Di Giulio|1b0f
Gianluca Segarelli|1f0z0w0r
Gianluca Toscano|180210
Gianmarco Ingrosso|180j
Giorgio Capece|181h
Giovanni Kyeremateng|18010o1e
Giovanni Taormina|0q0a
Giovanni Tomi|18170j
Giulio Sanseverino|0h0r10
Giuseppe Alessi|12050t1409
Giuseppe Di Masi|1a170h100t03
Giuseppe Ingrassia|0h0f
Giuseppe Morosi|010t0y
Giuseppe Pacini|0d11
Giuseppe Ticli|01020o0w0t
Glasner da Silva Albuquerque|000j
Glenn Burvill|2522
Gordon Smith|211y
Gordon Smith|361u2x
Graeme Sinclair|2w1u
Simone Dell'Agnello|0112
Guy Ipoua|1k1m09
Eduardo Saporiti|3q38
Liam Jacob|1v1t
Giuseppe Fornito|0513
Ken Morgan|2526
Antonio Porcino|120s
Jason Cundy|1w1y
Kevin Cannavò|0m0w0h140p
Sergio Realini|010j1e
Simone Confalone|080z001419
Jacopo Sciamanna|040s
Jimmy Harrower|1v1z
Jimmy Fell|201z
Ian MacFarlane|1w24
Luis Roberto Magalhaes|3c3a
Italo Mattioli|170j0y
Ivan Pedrelli|1b0817120p0f
Guy Delhumeau|2l2g
Johnny Linaker|201u
Juri Toppan|0i1701141e0c
John O'Kane|201t
Ken Furphy|2026
Kevin Lock|2522
Alain Bettagno|3o2z
Joe Baillie|2w24
Joe McLaughlin|1w26
John Buckley|2w2324
John Cutbush|251y
John Price|211v
Jorge Plácido|2r3m2s
José António Lima|3m2s
José Barroso|2r3m
José Coelho|2r3m
João Laranjeira|2q3m2s
Keivan Zarineh|0003
Kévin Barralon|2k2i
Lorenzo Marchionni|180g0016
Lorenzo Morelli|060t0p
Lorenzo Poli|1b03
Loïc Lumbilla|012c
Luca Berardocco|0q1c0d1310
Mitchell Thomas|1y22
Mark Pearson|251t
Mark Stimson|1z1y
Mike Johnson|251z
Mike Stowell|201u
Marcello Lambrughi|0n1e
Marco Bonura|0i0z0112020o
Marco Briganti|0x0o
Marco Gallozzi|0g0m0w0s
Marco Mallus|1f0q0t1e
Marco Martin|131e
Marco Piccinni|0k0u
Mario Rebecchi|0x0b010d
Martin Thomas|211z1y
Martino Olivetti|0g021h
Massimiliano Taddei|060p
Massimiliano Zazzetta|0q000w10
Massimo De Martin|0t0v
Matteo Boccaccini|080l
Matteo Momentè|0x010p
Matteo Negrini|0m1h19
Matteo Prandelli|0q1d11
Mattia Altobelli|1a011h14
Mattia Evangelisti|0z0v
Mattia Gallon|0e1e
Mattia Filippi|0z0v
Mattia Masiero|1f09
Mattia Passarini|1f0g0x060n
Mattia Pin|0d0n
Miguel Alberto Marques|3m2s
Miguel Peirano|1m3s
Luca Ferretti|020d0t
Luca Gentili|1f010r
Luca Lacrimini|1f15050r
Luca Santonocito|2w0102
Lucas Finazzi|0l0g0x
Luciano Foschi|0x04
Luigi Grassi|180y
Luigi Palumbo|0z0d
Luigi Sorrentino|0o05
Luisito Campisi|070o0f
Maikol Negro|1b0y
Manuel Benetti|0o0n1e0v
Manuel Ricci|1a040o0t0y
Patrizio Fimiani|1b0i03
Geraldo Pereira|3r3b
Fabio Cinetti|0g0q01120o2l09
Mirko Guadalupi|0r11
Mirko Ranieri|0r1y
Mohamed Traoré|0z1c170d
Nana Eshun|280c
Nascimento|2r3m
Nazzareno Belfasti|0016
Neil McNab|231u1y
Nicola Ferrari|0a0n
Nicola Napolitano|0x0114
Nicola Russo|0d11
Nicolas Cinalli|1c0r
Nii Nortey Ashong|0614
Niko Bianconi|000v
Peter Eastoe|2024
Ray Hankin|1x23
Okoroji Henry|060t
Facundo Bonvín|371z
Paolo Campinoti|010o14
Paolo Castelli|0e0q1c01160o0t14
Paolo Dametto|0e0t
Paolo Marchi|0g0q01
Patrick Kalambay|1f0q021g
Paulo José Rocha|3m2s
Petar Puaca|0x35
Peter Garland|1z1y
Peter O'Sullivan|251t
Pietro Baccolo|150w0d
Pietro Balistreri|0x0h0r100s19
Piá|3c39
Raffaele Alcibiade|000j13
Raffaele Coscia|1703
Angelo Raffaele Nolè|1d0t19
Renato Dossena|0q0m0p
Renato Ricci|1a01
Riccardo Casini|080d
Simon Morgan|2524
Steve Hunt|213l
Rick Holden|1u26
Ricky George|1y26
Richard Flash|211t26
Steve Sims|212426
Roger Cross|2522
Robert Codner|241y
Steve Sherwood|1w26
Tony Grant|201u
Tony Scott|2122
Tony Whelan|1u1t
Umberto Improta|0y1g
Vito Di Bari|0x150s0p0f
Claudio Sclosa|0k080q0x041009
Richard Gabriel Marcone|110f0v
Richard Hill|2426
Rini van Woerden|2p3n
Roberto Mancinelli|1b04
Roberto Massaro|1f0q06020d0y1g
Roberto Maurantonio|180k0u
Rodolfo Reis|2r3m
Ronnie Mauge|251u
Ronny Toma|0102
Roy Low|1y26
Rui Palhares|3m2s
Sacha Cori|0z0m11190p
Salvatore Caturano|180k0m0j1d
Salvatore Del Sole|0d0r
Salvatore Margarita|180p
Samir Lacheheb|0119
Samuel Fraguito|3m2s
Sebastiano Girelli|0d0t0n
Sharu Naraji|1s09
Simone Ciancio|0j0a
Simone Fautario|0q150110
Simone Malatesta|1800160d0p
Simone Masini|180z0o0s
Simone Pecorini|180m010n
Stefano Del Sante|060r
Stefano Fortunato|160d0p0v
Stefano Marchetti|1b0w1e0p
Stefano Olivieri|1f0g13
Stefano Pardini|0r0t
Stefano Russo|180l0j0d0y
Tommaso Ghinassi|0b11
Tommy Hughes|211w
Ton van Engelen|2p3n2o
Tozé (calciatore 1965)|2r3m
Uidemar|3r3a
Umberto Cazzola|1f0k0r1h
Nicola Silvestri|0l0b0u1g0p
Paolo Mastrantonio|1a0b030p0v
Walter Zastrau|3j2a
Wayne Quinn|1z22
Wilf Rostron|1x26
Wilfred Tranter|251t
Paolo Agabitini|1819
Antônio Franco Coelho Prado|3c3b
Massimo Albiero|1a0q0w1h
Fabio Albinelli|080z0d
Horst Trimhold|282e3j
Walter Allievi|0i0d0r03
Luca Altomare|050t1h
Cristian Altinier|181b0q0w0f
Vítor Manuel Gonçalves|3m2s
Warren Jacmot|2i2x
Wellington Pinto Fraga|0114
David Mounard|1b170y11
Geraldo Freitas Nascimento|3c3a
Glauco Tomasin|030a1h
Mauro Amenta|060b0h0r131003
Antonio Annibale|0z0110
Aldo Anzuini|040v
Giandomenico Baldisseri|0z0t1h0p
Amedeo Baldizzone|070e0u
Stefano Avogadri|180x010u1011
Guglielmo Bacci|0r0t03190c0v
Paulo Roberto Ferreira Primo|3c3a
Tales Flamínio Carlos|3c3a
John Lacy|251y
John Stirk|3l26
Stuart Rimmer|2026
Antonio Moyano|1k1s
Michel dos Reis Santana|3b39
Marcelo Antônio Sangaletti|3c39
Marcos Cortez|3a39
Peixinho|3b39
Xhulian Rrudho|1f0g
Dinu Sânmărtean|271u1i
Francesco Favasuli|181d100s
Matteo Bonatti|0m17
Ivan Loseto|0k0f
Matteo Scapini|1h0f0v
Francesco Rossi|0g1711
Samuele Bettoni|060t
Guido Davì|1b0h
Romano Tozzi Borsoi|190c
Dominic Vose|2522
Andrea Sbraga|1a040w100y11
Aquilino Etxarri Olloquiegi|1r1l
Paulo César Camassutti|3c3b
Juan Luis Amigo Ferreiro|1n1p
Elijah Gift|1q1v
Tudor Mendel-Idowu|2y1w
Rubén Bilbao Barruetabeña|1q1k1n
Gabriele Piccinini|100t
Bruno Beatrice|0z06011119
Manuel Idígoras Aspiazu|1p1m
Manuel Quevedo|1p1i
Lucas Taibo|1p2s
Patrick Valverde|3a39
Diego Daldosso|0o0d
Alessandro Marcandalli|0b0t
Bartosz Wolski|0z0b
Paolo Beruatto|1a040o09
Thomas Zechel|292a
Mathis Eboué|1w26
Paul-Ferdinand Heidkamp|282k
Luca Cacioli|1f0d0r
Giovanni Serrapica|0d0n
Simone Magnaghi|070x0p
Andrea Staffolani|1f0d
Rudolf Kölbl|0b0w
Mario Boccalatte|0o0t
Pasqualino Borsellino|080h19
Luigi Caffarelli|05130c
Luigi Boccolini|01040513
Roberto Bruno|070x000o0d130c
Aldo Cantarutti|18070l0i040o10090v
Renato Caocci|0e0b000h
Federico Caputi|070i0o13
Luigi Capuzzo|0e000w1h1e0p0f
Alan Carlet|0e100t14
Alberto Carelli|070i0d09
Fabrizio Cammarata|0e000d130y090f
Carlo Cardascio|0k0h
Paolo Carosi|0i040c
Antonio León Blanco|1n1i
Florentino López|1i1l
Antoine Martínez|2m2h
Alfonso Navarro Perona|1j1i
Héctor Ramos|1i3s
Giuseppe Imburgia|0q011419
Petar Kostadinović|1f000j
Hans-Joachim Andree|282e
Francesco Casagrande|0e0q060o0w0a
Stefano Baraldo|0m0u
Giacomo Chinellato|0e0i001303
Angelo Cereser|0809
Nicola Chiricallo|0k04
Paolo Cimpiel|080l0z130f
Gianfranco Cinello|1a0q0x0m0j191g0c
John Marsden|2w1v
Eddie Smith|1w26
Jimmy Lindsay|2622
Imperio Carcione|1b0r0y
Fabrizio Bramati|0z1c0411
Simone Bruni|010d0v
Alin Bucuroiu|110c
Filippo Capitanio|0z0q0t0v
Michele Mangiapelo|150a
Simone Sales|070x0j0p
Daniele Fioretti|0z0b
Alex Teodorani|0z0o1h
Luca Fiordiani|0d0r
Salvatore Gallo|0g0p
Luca Pompilio|170j
Nicolò Sperotto|0t09
Cristiano Spirito|040d
Nicolò Corticchia|0q000v
Davide D'Appolonia|0p0v
Miloš Malivojević|0d0v
Cristian Pedrinelli|0l0d
Igor Radrezza|0o0w
Richard-Quentin Samnick|0k2g
Marco Schiavino|180q
Marco Guzzo|110f
Fernando Spinelli|0g0638
Miguel Azcárate|1n1r
Eugenio Pazzaglia|1011
Tarık Kutver|2u2t
Julio Iglesias Santamaría|1k1n
Sedat Balkanlı|2u2t
Ignacio Alustiza|1q1s
Jonathan Vidallé|1a0x
Davide Ferrari|0l0q
Andrea Menegon|0w0p
Manolo Mosciaro|1c10
Antonio Collar Monterrubio|1k1p
Denis Baumgartner|120a
Youssou Lo|010c0v
Ricardo Mier|373s
Pietro Manganelli|0d11
Carlos García|000d0r
Ador Gjuci|0s09
Ciro Danucci|0i0z0t19
Thomas Pedrabissi|0z01
Andrea Scicchitano|180d100311
Caio De Cenco|0z0o0w0t1h
Michele Murolo|0y140v
Daniele Gragnoli|18040d
Emiliano Storani|180d
Oliviero Conti|02160a0v
Renato Copparoni|0e090f
Carlo Cornacchia|1f070e050t09
Daan den Bleijker|2p3n
Luca Giannone|081c050t
Gianluca Colonnello|0j0r13
Pierluigi Consonni|0k0y
Giovanni Colonnelli|0d0t
Régis Roch|2h2j
Jacques Rémond|2j2g
Alan Mansley|2025
Andy Feeley|1w24
David McKellar|1u1z2x
Gianmarco Gerevini|080l
Francesco Ferrini|0z0r14
Idriz Toskic|0k0g0o
Daniele Bernasconi|0o0d
Alessandro Luparini|0d11
António Fernando Barbosa da Silva|2r3m
Andrés Rodríguez Serrano|1j1s
Alessandro Piacenti|180d0r19
Giuliano Laezza|050s
Ángel Oliveros Jiménez|1j1s
Rogelio Pampols|1p1s
Manuel Bermúdez Arias|1k1p
Ralf Balzis|2d2e
Roman Geszlecht|292a
Fred Blankemeijer|2p3n
Riccardo Barbuti|130n
Andrea Scrugli|1b13
Matteo Tomei|0w1g
Vittorio Triarico|1c0j
Pedro Prospitti|3q383b
Olivier Bernard|2i2j
Shaun Newton|2422
Bruno Petrachi|0j0o
Carmine Parlato|1a0w
Joe Pritchard|1v1y
Fabrizio De Poli|120w1h1e
Alberto Boniotti|0l0w
Guus Uhlenbeek|2n25
Claude Lowitz|2h2g
Matteo Ricci|0m12
Thomas Rohrbach|2e30
Tim Gutberlet|2728
Winfried Berkemeier|362a
Guido Nicolaes|2y3o
Andrés Alonso García|1n1i
Tucho De la Torre|1p1s
Bernard Bureau|2k2g
Bob Sénoussi|2k2l
Benhur Babaoğlu|2u2t
Éric Dewilder|2m2h
Petar Zivkov|0w0s
Fabio Castellano|1807
Andrea Vassallo|0l02
Marco Frediani|180d
Leo Donnellan|1w25
Carlos Santiago Cela Pereira|1n1i
Joss Didiba|000r
Luca Crescenzi|0s11
Fabiano Souza|3b39
Alessandro Iannuzzi|040j1d020o0r130s0v
Dominique Leclercq|2k2g
Ettore Mannucci|0011
Jacques Debeillex|2m2k
Jean-Louis Buron|3i2h
Gérard Grizzetti|0b2j
Henri Lewandowicz|2k2i
Guy Hatchi|2i2h
Roberto Murgita|0b050u0a1e0v
Marc Pascal|2m2h2l
Mariano Marchetti|1f0l0e0i17000w0h0v
Maurizio Rossi|0j0w13111e0p0v
Maurizio Schincaglia|070x00191e0v
Michel Habera|2i2j
Michel Watteau|3i2k
Nello Malizia|070e0w0r
Piergiorgio Sartore|0q000p
Pietro Fusco|0i0m051314
Michel N'Gom|2h2g
Éric Péan|2m2k2i
Adrualdo Barroso da Silva|3a1s
Secondo Donino|0011
Stanislas Curyl|3i2h
Wilson Gomes|3c3a
Anselmo Giorcelli|080o
Antonio De Vitis|050h0u0y0c0f
Antonio Pasinato|020y
Alessandro Sbrizzo|050w130s
Alessandro Vitali|0205
Alexandru Pena|0k03
Almamy Doumbia|0k0i0r
Attilio Galassini|04030f
Attilio Perotti|0q0b010d
Domenico Progna|070k0j10
Domenico Toscano|0s1e
Claudio Rimbaldo|0605091g
Cleto Polonia|0u0a1g0f
Bruno Santon|0e120p
Davide Olivares|0k080q01040j1h
Dino Panzanato|0116050v
Carlo Perrone|070k0m0w1g0v
Carlo Raffaele Trezzi|1a17010r
Claudio Desolati|06170b11
Ettore Recagni|040t
Fabio Tinazzi|0r0t031e
Francesco Rossi|0q1c0o1h
Felice Pulici|18040o
Filippo Fedeli|0m06101h19
Francesco Mileti|1a0l0b0j0u0v
Francesco Randon|07080l0i
Giacomo Vianello|070q12050h19
Gian Paolo Manighetti|0k0e0o0u0a1e
Giancarlo Gallesi|0b020o
Giancarlo Salvi|020a0v
Giovanni Molino|040509
Giovanni Pisano|170b130y14
Giovanni Serao|0w0t1h0f
Giovanni Sulcis|0e0g0r
Gianni Meanti|0e02
Gianpaolo Spagnulo|0b0r1310
Giordano Galli|1f16
Giorgio Dal Monte|0b02
Giorgio Sereni|0w0h0t
Giovanni Loseto|0k13
Hugo Pena|3q38
Yago Del Piero|0z01
José Ignacio Oñaederra|1q1s
Hashimu Garba|0g0w1h
Heriberto Correa|3q2j
Igor Zaniolo|0b1d0y0a1419
Giuseppe Manfreda|121e
Giuseppe Marchetto|0l160h090v
Grégory Campi|0k2k2j
Giuseppe Ferrero|0e0b020o
Luigi Sacchetti|0l060f
Marcello Fiorentini|0413
Mario Liberalato|020f
Mario Mazzoni|180k0m0611
Lido Mazzoni|1801120y
Lorenzo Crocetti|060r11
Luciano Sola|0k02050w0t
Gigi Marulla|1a0b
Luigi Polentes|0m04160r
Luís Antônio Neto|3r39
Piero Gonfiantini|0610
Piero Volpi|0q0t19
Orlando Fanasca|0619
Piero Persico|18070e0s1h
Mauro Viviani|0b09
Michele Gelsi|06120d0r130c
Michele Tarallo|0k0b0o0w
Michele Zanutta|0d130t0a0p
Miguel Ángel Bordón|3q37
Miodrag Vukotić|0m02
Natale Nobili|01121h
Paolo Ziliani|0l1c050t0s1e
Renato Greco|0x170j0o130y
Renzo Ragonesi|080l0z160d0t1h0p
Riccardo Toros|06020h1h1g
Roberto Fontanini|010o
Pietro Puzone|0i0514
Raimondo Marino|040j05
Roberto Russo|080z0b1g0c
Rosario Rivellino|050d
Rossano Giampaglia|18120a14
Salvatore Monaco|0i170r0y19
Serafín Areta|1q1n
Vlado Šmit|07080e131h1e
Víctor Marro|1q1l
Walter Speggiorin|060b04050r0v
Marco Aurélio Morais dos Santos|3c3a
Vladimir Mudrinić|3533
Sergei Neyman|1n33
Stefano Antezza|0q14
Tommaso Fantacci|0m0w
Cristian Hadžiosmanović|120s
Luca Iotti|1802
Sergio Contessa|0j0w0s
Davide Merelli|070w
Stefano Visi|1a3h0w13190p
Theofilos Karasavvidīs|0i0q150o30
Lorenzo Paolucci|1f13
Giacomo Ricci|120d
Ulisse Gualtieri|121609
Eros De Santis|0311
Oumar Toure|0100
Bert Read|1u1t
Bobby Howfield|2526
Alessio De Petrillo|0m17
Bobby Laverick|1w20
Bobby McDonald|21231u
Bobby Shinton|1u1z
Alessio Ambrogetti|0z0q
Alessio Briglia|0z0f
Alessio Lanotte|0114
Alex Benvenga|0q0j10
Alex Oprey|0y39
Amadou Samb|0g0x0o0f
Amedeo Calliari|0g0o
Ameth Fall|0i0z0y
Andrea Arrigoni|070j19
Andrea Briotti|05030n
Andrea Caroppo|0l0h0f
Andrea Chiopris Gori|0g0q0c
Andrea Ferretti|0z0d14
Andrea Gaveglia|1a1d05
Andrea Lussardi|010u0s
Andrea Mandorlini|180v
Andrea Musacco|1503
Andrea Pansera|07081d0w
Andy Kennedy|2x26
Angelo Pizzetti|01160n19
Angelo Siniscalchi|181b130y
Antonio Broso|1c1d
Aldo Curti|0d03
Alessandro Borgese|1f0o0r0n
Alessandro Manni|1b190c
Antonio Esposito|010o0w0u141e
Antonio Magli|0l0q15
Antonio Rizzo|0x060r0s0314
Antōnīs Natsouras|0g0x09
António Aparício|2i3m
António Taí|2r3m
Armando Colafrancesco|1a0311
Arthur Daniels|1u26
Attilio Nicodemo|06172l0h03
Bill Paterson|1z2x
Charlie Livesey|1w26
Danny Williamson|2022
David Mehew|3l23
Colin Waldron|1w1t
Colin Gordon|2524
Brendan Ormsby|2123
Carl Tiler|2120
Davide Favaro|0d1e
Davide Faraon|0w0r
Davide Tonani|0g01
Davide Zomer|1f18111e0f
Cedric Gondo|0613
Brian Reid|1z2x
Carlo Camilli|180r1319
Carmine Biagio Gatti|050d
Carmine Cucciniello|1a0r0a
Charlie Woods|1z26
Claudio Cafiero|1c03
Claudio Scarzanella|1c19
Cristian Lizzori|011419
Cristian Longobardi|0z0d
Cristian Ranalli|0e0z170t03
Dani Sénna|0209
Daniele Fiorentino|0k0p
Daniele Giordano|2w0j0r
Dario Alberto Polverini|1003
Dave MacKinnon|1x2x
Davide Bagnacani|0u03
Davide Cecotti|011g
Fabrizio Anzalone|0x0b14
Dennis Rofe|1w24
Garry Thompson|2126
Gary Plumley|2426
Franco Da Dalt|0q170a1g0f
Franco Masetto|180e0z01
Fulvio Flavoni|0z15
Gabriele Puccio|010o0d0f
Gary Kelly|1z22
Robert William De Souza Ribeiro|0g0j
Emiliano Landolina|0g03
Enrico Cortese|021h0f
Enrico Rossi Chauvenet|010o0w0p0f
Eugenio Calvarese|1a13
Fabio Ferraresi|211a0g13
Fabio Meduri|07170o
Fabrizio Biava|011419
Felice Cavaliere|151e
Fernando Festas|3m2s
Filippo Forò|0r1g0v
Filippo Fracaro|0g01
Francesco Bossa|0q0c
Francesco Cangi|0x0r1h0f
Francesco Checcucci|0g1c060d
Francesco Navazzotti|020o0s
Francesco Quintavalla|080g1h
Francis Zé|0x0a
Francisco Caló|3m2s
Derek Parlane|231u2x
Derek Strickland|242x
Diego Mella|010d
Divine Fonjock|1h1e
Domenico Girardi|1b0g160y0f
Domenico Zampaglione|0g0s
Donovan Maury|1b0r
Doug Rougvie|1w25
Edevaldo Grimaldi|0r0n
George Hutchinson|231y
Stefano Scognamillo|180d
Gennaro Fragiello|080q0y0n
George Meek|2324
Giacomo Chiazzolino|000d
Giampiero Pocetta|1c150h19
Gianluca Giovannini|180w190p
Gianluca Temelin|070x1d0t1h1e
Giorgio Merlano|001e
Giorgio Santarelli|181a0i04
Giorgio Schiavini|010n
Giovanni Formiconi|1b0c
Giovanni Scampini|0210
Giuseppe Caccavallo|1c0j0d
Gordon Boyd|252x
Gregor Stevens|242x
Adolfo Bielli|3q37
Harry Williams|1t22
Josh Debayo|2524
Andrew Marie-Sainte|1205
Mattia Persano|0j16
Ian Ormondroyd|2124
Jacopo Fanucchi|0m10
Jean-Louis Desvignes|2m2i
Attilio Frizzi|0b1h09
Jean Ondoa|0x0a
Jim Melrose|2w23241u
Jim Pearson|201z
Erik Gerbi|000a
Hugh Burns|252x
Ian White|2w24
Ilario Cozzi|0l011210
Ilario Lamberti|0k0c
Ivan Reali|181701
Ricardo Arrien|1q1r
Joe Kirkup|1w22
Keith Robson|241z22
Kevin Scott|1z1y
Kyle Nix|211t
John Sissons|1w22
John Smith|1y22
Laureta|2r3m
Geraldo Scotto|3b39
Norbert Dörmann|282a
John Dowie|2w25
John Gorman|2w1y
John McNamee|2w1z
John Ryden|1y26
Kadir Caidi|080z
Ken Chisholm|2324
Leonardo Massoni|0r0n0f
Leonardo Moracci|0g0f
Limbergo Taccola|10030f
Lindsay Hamilton|232x
Lorenzo Burzigotti|170s
Lorenzo Collacchioni|1a06100y11
Lorenzo Degeri|0x01
Lorenzo Farinelli|0r1g
Martin Hodge|2024
Mirko Stefani|0x151d020d0t
Mark Newson|251y
Neil Smith|251y
Luís Carlos da Silva Marques|2q3m
Manuel Panini|0i1715
Manuel Sinato|0q1c00
Marcello Possenti|070t0s
Marco Antônio|3b0p
Marco Giambruno|0q1003
Marco Guidone|0o0w10
Marco Martina Rini|0l0x0f
Marco Taccucci|0o0r0p
Marco Varaldi|01021h
Marco Vianello|1a020n
Mario Artistico|1513190c
Mario Stancanelli|12020w0n1g
Mario Titone|100n
Mark Gavin|2326
Matteo Bogani|01020n
Matteo D'Alessandro|0o0t0s
Matteo Deinite|0102
Matteo Lunati|0q021h
Matteo Pelatti|0q020o0t0n14
Matteo Rossi|0b14
Mattia Turetta|0l0w0n
Mauro Persiani|1b1503
Mauro Rizzo|0j03
Michele Florindo|0w14
Mike Kenning|2126
Luca Fiuzzi|0m0o0t
Luca Percassi|0714
Luca Scapuzzi|0q1u11
Luca Stocchi|010u
Luca Spinetti|0g0603
Luigi Stillo|0t03
Luiz Antônio de Oliveira|3a39
Maikol Benassi|120d
Manuel Canini|0l0z01
Manuel Nocciolini|060d10
Gianluca Triuzzi|0o050h0d1314
Mirko Martucci|0b1h
Mohamed Berthé|2g22
Mohamed Sesay|020o
Nestor Djengoue|0g01
Niccolò Galli|0z0w0d0f
Nicola Capellini|080z0p
Nicola Cosentini|000d
Nicola Piras|0g01
Peter Feely|1w25
Peter Haddock|231z
Paolo Seppani|1503
Paul Kerr|2124
Paul Mahorn|251y
Paul Moran|241z1y
Riccardo Musetti|0x0d0a141e
Riccardo Ragni|1813
Riccardo Ramazzotti|0114
Paolo Castellazzi|0a1h19
Paolo Ginestra|170112020d0n191g
Pasquale Berardi|0k1h
Pasquale D'Aniello|0814
Pasquale Lattanzi|1a010c
Pat McMahon|212w
Pietro Tripoli|180h0d
Raffaele Imparato|0i0r0y0v
Raffaele Ioime|0i1h1g
Raffaele Nuzzo|01120t
Riccardo Capogna|040d
Riccardo Durandi|1g0c
Simon Webster|1y22
Richard Jobson|231u26
Terry Hurlock|252x22
Ronny Goodlass|2025
Trevor Christie|241u
Vincenzo Maiolo|0q1202
Vincenzo Sgambato|1b17010j05
Roberto Bortolotto|020w
Roberto Corradi|0i1c0o14
Roberto Ghelli|1801
Roberto Menassi|0o0r
Rocco D'Aiello|1d0h091g
Salvatore Giardina|0g100n
Salvatore Sandomenico|0d0s
Shadi Ghosheh|1d0p
Simone Bracalello|0q0a
Simone Calori|0e0r100y0v
Simone Guerri|0611
Simone Malacarne|0x1e
Simone Tonelli|0z0p0v
Simonluca Agazzone|0o1h14
Solomon Enow|0d0a14
Stefano Di Fiordo|1b040w0u03
Stefano Pastrello|020f
Stefano Procida|0519
Stefano Prizio|0o13
Stephen Grindlay|2w1z
Stuart Searle|1w26
Sulaiman Sesay-Fullah|010d
Thomas Fabbri|0z0d
Thomas Som|1b0q0d
Tiago Henrique Gonçalves|3c01
Tiziano Maggiolini|150h13190p
Tommaso Scuffia|060j
Tommy Wright|2324
Toon Meerman|2p3n
Stefano Mazzocco|0o0w0t0v
Wally Hinshelwood|1w25
Berardino Capocchiano|1a0k04
Paolo Agostini|1f0z09
Ivan Aiardi|0j1d0o
David Linde i Sales|1j1m
Jordi Vila i Soler|1j1n
Giuseppe Sibilli|0i10
Walter Chiarella|1719
William Stanger|2g2x
William da Silva Barbosa|0q0f
Wilson Wood|1z2x
Wágner Fogolari|1b16
Zsolt Tamási|180d0c
Aitor Aguirre|1q1m
Simone Giacchetta|0b050s09
Hugo José Duarte|3c3a
Sidnei José Tobias|3a3b39
Sérgio Wágner Valentin|3c3b
Carlos Cezar de Souza|3b1h
Daniele Baldini|0m11
Edoardo Artistico|1f1c150o050r13030y090f0v
Gaetano Auteri|0b0o0h
Ray Ranson|1u1z
Jason Soloman|2526
Lorenzo Balestro|0k0g000s
Márcio Alexandre Bastos da Costa|3c3a
Caldeira|3a39
Marcelo Luís Pimentel|3a3b
Andrei Mărginean|1d0n19
Durval Correia Nunes|3a3b
Jair Bala|3a39
Marcos Adriano Gonçalves de Barros|3a3b39
Valeriano Balloni|1f121h
Alessio Bandieri|16050w0p
Claudio Bandoni|0k060104050h0d0a0p
Giorgio Barbana|080h1014
Sergio Ramírez|3a3s
Martin Henderson|242x
Roberto Cortese|0g170h
Mirko Lulić|3435
Thanasis Topouzis|180y
Dante Maiani|1a0q0m0o0c0p
José Carvajal Puente|1n1m
Attilio Gregori|0k0b0t03110c0p0f
Claudio Maiani|080x000w0p0v
Asier Grande|1q1o
Pietro Battara|080a0v
Lorenzo Battaglia|1a0k0i0b0h
Adelmo Battistella|0q0f
Miguel María Aldalur Lasa|1p1s
Tino|1p1s
Ezio Bardelli|0i0q020a
Antonio Barengo|1f000o
Giampiero Bartoli|0q061712
Giorgio Bartolini|000d
Manuel Gallego Trapero|1k1p
Imanol Salazar|382s
Ignacio Irusquieta|1k1p
Candi Gómez|1q1s1l
Denys|3c3b
Adrian Lickūnas|0x0r
Badr Al-Deayea|3g3f
Rodolfo Gutiérrez|1p1s
Giuliano Bertarelli|180z06131h
Paolo Benedetti|1a0b0j0510
Gianfranco Bertoletti|0i0z010o
Quinto Bertoloni|0y09
Ivan Bertuolo|070j0h13
Marino Bergamasco|111g0c
Walter Berlini|120w
Xanti Oyharçabal|1q1r
Alberto Bernardi|0q09
Fabrizio Berni|0z060b0r0v
Pietro Bersia|0e09
Carlo Belloni|021g
Giorgio Bernardis|0i0m0t0v
Matteo Lucarelli|17010d1h
Pello Arana|1q1r
Augusto Owusu|000t
Enzo Biato|0k0z0b12091g
Enrico Burlando|040o0u100c
Rosario Biondo|080q0j0h0n
Ciro Bilardi|0l0i1c12190c
Fulvio Bonomi|18070x0a
Antonio Bordon|080z170b0c
Paolo Bordoni|07130u
Luigi Bodi|07080509
Stefano Bonometti|1f0l
Claudio Bonomi|0i0m060j05130t0a09
Giorgio Bittolo|0z0b11
Edi Bivi|0k0x06120o131g
Sergio Borgo|170414
Natale Borsani|070409
Giordano Caini|0l0i170u0t
Carlo Borghi|180i09
Fabio Brini|181a0c0v
Marco Bizzarri|180n0f
Roberto Bocchino|180a09
Cesare Butti|0k0e0r09
Luigi Caldana|1d1e0f
Nicola Boselli|07080u
Luigi Brugola|070o05
Alvaro Biagini|070i0h
Ferdinando Bozzi|1b0z09
Luciano Bruni|06120t110f
Giovanni Brutto|0019
Antonio Buccione|0k0s
Stefano Bianconi|0k0e0m10
Vittorio Calvani|0k0b04120h0t
Jürgen Weber|282b
Gerd Kasperski|282a
Hans-Gerd Schildt|282b
Renzo Cappellaro|0e0b0v
Mustafa Güven|2v2u
Pietro Cappellino|0b120f
Angelo Carella|1a0k0j12
Antonio Cardillo|19090p
Roberto Caremi|1d0o0y
Giovanni Carnevali|180z0t
Renato Campanini|180w0t1h
Massimiliano Caniato|0g010o090c0p
Sergio Campolo|1f0i061d0r0s
Vladimir Kovačić|2d34
Angelo Castronaro|080b1h
Rosario Castronovo|1d0f
Herbert Schröder|272b
Maurizio Codispoti|070z171h
Giovanni Cattai|020u1g0p
Giuseppe Cattaneo|070z0q05
Gianni Cavezzi|1f0e0q0j0w0319
Marco Carrara|1f0w0s
Ciro Caruso|1b05130t
Stefano Casale|08170j0s0y0a11
Gianfranco Casarsa|0k060r1h0c
Dario Cavallito|0q000o0d131h
Maurizio Cavazzoni|180i0t1h
Andrea Caverzan|000w14191e0c0p
Yves Benoit Bationo|0m0d0r
Francesco Casisa|0k040h0y19
Espedito Chionna|0h13
Isaac Ntow|0l0g0q
Davide Recchiuti|0l0g
Fabio Cazzola|0k0z
Domenico Cecere|1a1d050h131e
Francesco Ciampoli|0e0i0b13
Renzo Castagnini|0i12
Giulio Castelli|0b0509
Alviero Chiorri|080x0a
Luigi Ciarlantini|130u030v
Massimo Cicconi|0i0q060h131h
Marco Paolini|0z0d
Otello Catania|0z0b
Moro Alhassan|0z0b0v
Federico Smanio|0x1e
Mario Sabbatella|07380a
Alex Gibbs|0o0d
Giorgio Canali|0q13
Fabrice Mège|2j2l
Paolo Santarelli|151d
Antonio Marcolini|0k1g
Ranieri Galluzzo|020h0c
Rafa Delgado|1k1p
Rossano Pinti|0r0y
Ali Çoban|2v2t
Zafer Dinçer|2u2t
Kurt Christensen|070i04
Olivier Roussey|2i2h
Ionuț Radu|0g0h
Lino De Petrillo|1b1210
Alessandro Pellegrini|0i09
Ney Bala|3b39
Terry Melling|1z26
Ludwig Landerer|272e
Giampiero Convalle|0d14
Nicola Coppola|1b17020o0s19
Juan Sornichero|1p1i
Angelo Colla|0b0d0u
Gaudenzio Colla|070z0s
Mattia Collauto|0k0q0x090p
Luigi Corino|1f1b0l0b041d1g0c
Mario Corti|0i0o0a
Mario Colombo|0q04
Giuseppe Compagno|1f071a0h130u0t
Bruno Conca|0y1g
Paolo Manunza|0e06160u
Gianni Colombo|0k09
Tommaso Cancelloni|0d0r
Alberto Colombo|0q0o
Selçuk Hergül|2u2t
Tacettin Ergürsel|2u2t
Arcangelo Sciannimanico|1a0k170s0y19
Francisco Javier Álvarez Maristany|1j1p
Fabrizio Pratticò|0s11
Maide Capacci|1f0e
Amador Cortés|1k1p
Lluís Castañer i Viñas|1j1s
Mario Donatelli|1b1g
Roberto José Battaglia|070i3c00
Gerhard Mair|2y2z
Abdoul Rahman Issah|1d0c
Carlo Maluta|1b0m111g
Terenzio Polverini|0819
Erich Hahn|272e
Sergio Barragán|1k1p
Marco Di Benedetto|0013
Sergio D'autilia|1701
Corrado Teneggi|0q0j120f
Fernando Kuyumchoglu|3038
Alain Vandeputte|2k2g
Luca Baldassin|0g0w0c
Matteo Brunelli|0g02
Alphonse Cassar|2k2h
André Perrin|2k2i
Ivan De Santis|1802
Luigi Molino|0e0z
Ángel Segurola Olarreaga|1i1r
Edoardo Bovolon|0q0c
Alessandro Zagano|0806000j020r0u1h
Alessio Stamilla|0r0u0f
Bruno Onorato Fochesato|001h
Felice Di Cecco|0l0z13
Irlian Ceka|180403
Christian Delachet|2m2h2j
Daniel Viaene|2k2h
Davide Pellegrini|0i06100p0f
Dominique Thomas|2m2k
Edmond Boulle|2m2h
Ernesto Gianella|2j2l
Vincent Mannaert|3o2z
Fabien Piveteau|2j2l
Fernand Devlaminck|2k2i
Francesco Della Monica|1a0l0x0m000y14
Franco Vignola|2h2l
Frédéric Zago|2i2j
Georges Prost|2i2j
Giovanni Rossi|0x0u14
Miguel Ángel Lamata Bravo|1k1m
Daniele Grandi|07080q0o
Jean-Jacques Kretzschmar|2k2j
Jean-Marc Valadier|2i2j
Jean-Paul Bernad|2i2l
Jean-Pierre Orts|2k2i
Guglielmo Oppezzo|000h0a
Héctor José Maison|2i2l
René Bocchi|2k2i2l
Riccardo Maritozzi|0l0e170h1h090c
Robert Germain|2k2j2l
Luciano Miani|0e0x060010190c0v
Lucien Farmanian|2i2h
Mario Nocentini|2h2j
José Pastinelli|2k2h
Alberto Grossetti|0i020o0r19
Aldo Romano|0l1h
Aldo Fontana|0i0q0d14
Aldo Novelli|0k060j0y09
Abdoulaye Diarra|0e01
Abel Vieytez|3q38
Aladino Valoti|070l1c0h0d0u1h0f0v
Alberto Malavasi|0h0t
Alberto Recchia|1a15041d0d0y
Régis Bruneton|2h2l
Stefano Francescon|0009
Stephane Roche|2i2l
Vittorio Ghiandi|0i0q0b100f
Nino Malinverni|0i0m
Zbigniew Misiaszek|2k2i2h
Amilcare Ferretti|0i0q0609
Andrea Cuicchi|1a0i0x160w0n09
Angelo Volpato|0i3h09
Aniello Parisi|1a1c17
Antonio De Bellis|0h0p
Antonio Ghedini|18170f
Antonio Giammarinaro|0k161309
Antonio Renna|0806040j12
Antonio Rocca|071b17
Bruno Pace|080w0h130f
Alessandro Manetti|0b040w0p0f
Alessandro Pane|0i0m0n0f
Alessandro Vitali|080e0i060v
Alfonso Greco|0e0i04101h
Alfredo Magni|0q010o
Alvaro Gasparini|0z1003
Amedeo Gasparini|0l061205
Andrea Da Rold|18130f
Andrea Giordano|0g0w
Andrea Prunecchi|1f16130a1909
Andrea Rocchigiani|06110v
Andrea Tagliaferri|0u14
Armando Ferroni|1a060b
Attilio Maldera|0k0z02
Augusto Scala|07080z
Aurelio Santagostino|070e02
Claudio Grauso|1b120o14
Claudio Tarocco|1b0x0b0s
Claudio Tinaglia|0r0y
Claudio Turella|170d
Claudio Vagheggi|0405130c0v
Corrado Marmo|070k0z0s1h
Cristiano Pavone|1f07080q1c010j1d0r0y
Cristiano Scalabrelli|0z06050u1909
Cristiano Scapolo|07080105030v
Damiano Morra|0i0d
Daniele Limonta|020p
Danilo Pileggi|181a080e09
David Fiorentini|180r10
Diego Zanetti|040v
Carlo Regalia|0e0o
Carlo Riccetelli|0l0i03
Carlo Ricchetti|0z170o0y
Carlo Ripari|1a05100f0v
Carmelo Miceli|180j0o
Cataldo Montesanto|180o050r
Ciro Ferrara|050h0y
Claudio Darni|0d0y11
Ennio Mastalli|080i170j120o
Enrico Prato|020o
Enzo Riccomini|0m06
Eraldo Mancin|0e06130p0f
Ermanno Cristin|120o0a
Ermanno Tarabbia|0k09
Ermenegildo Valle|0319
Eros Fassetta|020o0f
Eugenio Fumagalli|1a170h
Eugenio Gamba|0q0o13
Ezio Rossi|0j091e0f
Fabian Valtolina|080g020o0u0a0p
Fabio Rossi|0b14
Fabrizio Gorin|0b0h090v
Fausto Daolio|020d130y1g0f
Fausto Lucarelli|3q38
Fausto Pinto da Silva|0h2s
Fausto Silipo|0b0h
Elia Greco|04051g
Elio Vanara|0b0r
Elvi Pianca|0j0s0c0p
Emanuele Pellizzaro|0w0v
Emanuele Tresoldi|070z1h
Emiliano Farina|0e0x020a1e
Emiliano Macchi|0z0605110f0v
Francesco Zerbini|0w0r0u0p
Franco Cresci|0816
Franco Fasoli|0k17020o
Franco Ferrari|0b0d
Franco Florio|1f170o031e
Fiorino Pepe|0z0o0h1h
Francesco Marino|0l0j130s0c
Francesco Palmieri|0k080j130u0y0a
Francesco Pedone|0k0q0t0a0p
Gaetano Musella|080m050w0h
Gaspare Umile|050s
Giacomo Dicara|1f0k0r13190v
Giacomo Perego|000o0w1e0c
Giacomo Violini|0l0x0h1e
Giambattista Moschino|04090f
Giampaolo Montesano|0e160h0c
Giampiero Dalle Vedove|0k170r1h
Giancarlo Filippini|022l0p0f
Giancarlo Finardi|070x
Giancarlo Magnavacca|070x02
Giovanni Pallavicini|0k0m
Giovanni Sgarbossa|170w0c
Giovanni Toschi|0z170s09
Giovanni Urban|0z0b00120r
Giuliano Fiorini|080l170b040u11190p
Giuliano Manfredi|160d0n09
Giuliano Melosi|0g130y0v
Giuliano Vincenzi|0q0o
Giancarlo Savoia|070q0r0f
Giancarlo Tacchi|1a170b0j0w13
Giancarlo Vasini|0k0l0z0x
Gianfranco Platto|070x19
Gianluca Lamacchi|0q0b130u110f
Gianluca Pacchiarotti|132a
Gianluigi Galbagini|0x0c0f
Gianni Seghedoni|0k04160t
Gianpaolo Rossi|07060o
Gilberto D'Ignazio Pulpito|1f0c0v
Giordano Mattavelli|0o09
Franco Mancini|0k080r
Franco Nanni|080l0004
Franco Ogliari|0b1h
Franco Rampazzo|0t0p0f
Franco Sattolo|0a09
Franco Turchetta|0l0z0f
Gabriele Graziani|0x1109
Giorgio De Trizio|0k13
Giorgio Fanti|0l1c1303
Giorgio Fogar|1b0l020h0t1h1g
Giorgio Garbarini|0q0b0a
Giorgio Ramusani|0o0h0t0c
Giorgio Repetto|1a0d130a
Giorgio Valmassoi|080b
Giovanni Guerrini|0q060a
Giovanni Indiveri|180k1b0z1310
Giovanni Medeot|0c0p
Guido Zucchini|0q0o0r0t
Hugo Natteri|01131g
Ivan Rizzardi|0k0x05
Juan Carlos Tacchi|0509
Julio Barrios|383s
Lamberto Piovanelli|07000r100f
Lando Macchi|0k131409
Guglielmo Costantini|05101h
Guido Tieghi|120t09
Ideo Stefani|070b0p
Ido Sgrazzutti|0h0c
Italo Florio|0k060t
Italo Ghizzardi|0k0f
Ivan Gregori|080e0b0v
Giuseppe Meraviglia|071h
Giuseppe Pallavicini|0o0t090v
Giuseppe Picella|070r0t0p
Giuseppe Recagno|0l0a
Giuseppe Regali|0o0d0u
Giuseppe Fabris|130t0v
Giuseppe Fagni|120f
Giuseppe Gallo|0l021613
Giuseppe Galtarossa|0w1e
Giuseppe Lelj|060r0t0a0f0v
Luigi Ferrari|0k0j0s
Marco Pecoraro Scanio|1f1a0e0b010j0y
Marco Piga|071a0i120s
Marco Rossi|0z0d140p
Marco Savorani|0q130u03
Marco Schenardi|1f080l0x0t0n190v
Marco Sesia|1f0s1909
Mario Manzo|0l0z0q0y
Luca Della Scala|0i0m06
Luciano Marchetti|0h0t
Luciano Orati|1b171d
Luciano Redegalli|010o0r
Luciano Teneggi|0i171009
Luciano Venturini|0g06120f
Ludovico Tubaro|08090c
Luigi Parodi|0m0a
Luigi Russo|0q020w0u19
Luigi Sanseverino|0o1003
Luigi Traverso|1a0v
Luigi Zambaiti|06010j
Luigi Zannier|070i020w0f
Luis César Carniglia|0z020o0a
Luvanor Donizete Borges|0i3a39
Luís Gabriel Sacilotto|0z0j0r11
Marcello Gamberini|36080i0n1g
Marcello Tentorio|0k080i0u0t0a
Marcelo Etchegaray|3q38
Marco De Simone|0e0i05
Marco Franceschetti|06020w0a0f
Marco Mazza|1504
Marco Nicoletti|0q0x0v
Mario Pieri|1f0a
Mario Piga|071a040h0r
Mario Scarpa|12160d0r
Mario Torti|120h0t14
Martino Traversa|08060j020r130a11
Massimiliano Favo|1f18050h0y
Massimiliano Ferrigno|0q0r
Massimiliano Guidetti|0x0w0t14
Massimo De Solda|1b0q020w0u
Piero Cucchi|040u1909
Nello Saltutti|0617020a
Nerio Ulivieri|0q0m171205100c0f
Nicola D'Ottavio|1a1b0l0i1g0f
Nicola Traini|1a0q0r19
Octavio Trillini|3q38
Odilio Moro|0l0u1h19
Oreste Lamagni|0e0m
Pier Ugo Melandri|0b3h
Pierluigi Giunti|0o0y0v
Pierluigi Pagni|041h
Pierluigi Prete|0m150s11
Pietro Dalio|0o1g
Mattia Bonetto|010s
Mauro Ferroni|0a0f
Mauro Lessi|1209
Mauro Picasso|1f170b0t
Mauro Vaiani|0i0m1219
Max Mayer|360b
Michelangelo Sulfaro|1c060403140v
Michele Manenti|0i0m02160y
Michele Rogliani|0w0v
Mirko Costa|0w130u
Massimo Mancini|1f0q0m060r
Massimo Piscedda|181a0411
Matteo Villa|0e0b02050t
Maurizio Franzone|0e0q0u0s0y
Maurizio Poli|0e150s
Paco Soares|0m0a
Paolino Stanzial|06120u1h0v
Paolo Cozzi|1a0m06170o
Paolo Cristallini|080u10090v
Paolo De Toffol|0o0w1h
Paolo Erba|0k1c010d
Paolo Ferrario|080z04020o0r19
Paolo Franzoni|1a0q1504120u0t1909
Paolo List|0817
Paolo Montanari|0i020t
Paolo Morelli|0q0b120w0t1h
Paolo Nuti|0706170f
Paolo Pandrin|0w19
Paolo Petraz|0l160r0y
Paolo Rachini|130y
Romano Marinai|10190f
Renato Fioravanti|0e0h030y
Renzo Uzzecchini|1f0i0d0a
René Seghini|3q3708
Rinaldo Frezza|0l160w0r
Rino Rado|080i0t
Pietro Ghetti|18080b
Pietro Miniussi|170d0y1g
Pietro Sabatini|1b0l0a
Piotr Matys|0b2o
Raffaele Trentini|17150f
Roberto Mazzanti|070l0600120w0t0f
Roberto Melgrati|0q0r
Roberto Oltramari|1817161h
Roberto Paci|1f0d0t
Roberto Quagliozzi|1f0e
Roberto Ranzani|1b1c0b0t1h
Roberto Rigotto|070b120s0y0v
Roberto Ripa|1f0k060r190c
Rodolfo Giorgetti|1f0k0j0y
Salvatore Garritano|07080a1909
Sauro Fattori|071a06170h0s1h0f
Sergio Eberini|0q0t1e
Sergio Maddè|0z02090f
Sergio Perin|0i0m
Sergio Reggiani|180i0s0a1h
Sergio Spuri|1f0c0f
Silvano Pravisano|0b0d090c
Silvio Paolucci|181b0l1c0h19
Vincenzo Montalbano|18160h100s0c0f
Vincenzo Moretti|1a0x0b
Vincenzo Occhetta|0b0002
Lorenzo Bardini|0z06
Matteo Di Piazza|0g0j
Giuseppe Maimone|0j0s
Tiziano Tulissi|070s
Alessandro Turrin|070s
Claudio Sparacello|0w0s
Ivan Rondanini|0l11
Stefano Dalla Costa|1a130y14
Stefano Fattori|0u0t0y19090f0v
Stefano Garuti|1a0k080r10
Stefano Marini|100s
Stefano Ricci|1f010j0y11
Stefano Sottili|070806141g
Steno Gola|1f180x061309
Michele Emmausso|0s11
Alessio Cristiani|0q11
Filippo Damian|0g0q
Danilo Bulevardi|1311
Alessandro Favaro|0w0c
Iacopo Galli|1214
Davide Riccardi|0j0c0f
Claudio Santini|1811
Tiziano Mutti|1a0q0b010u
Tonino Martino|0m120s
Tullio Ghersetich|0e0m060o0y
Tullio Gritti|0l090f
Ugo Rosin|0b0h0a
Valerio Majo|0k0i050h13
Vando Freddi|0w0u
Vincenzo Faleo|1b17
Vincenzo Gasperi|07080l04160w1h
Vincenzo Lambertini|0l0e13
Adaon Kalalla|2y3o
Gianmarco De Feo|1811
Samuele Parlati|180j
Giovanni Pinto|180d
Matteo Cortesi|0l0q
Luca Zanon|0611
Alex Redolfi|0q0s
Andy Thomas|251z
Bobby Svarc|2426
Claudiu Micovschi|1a0b0s
Alessio Chiaverini|1f10
Alex Mathie|2w1z
Alex Reid|1z2x
Ally Mauchlen|2324
Amara Konaté|0d03
André Cuneaz|0x00
Angelo Cimadomo|1805
Alan Stephenson|2522
Arthur Tyrer|231u
Billy Russell|2w20
Alberto De Francesco|040s14
Marco Piredda|0e0q
Luca Cognigni|1f18
Eyob Zambataro|070w
Leonardo Nunzella|0j0d
Alessandro Quaini|0b10
Colin Mackleworth|2422
Gary Penrice|2126
Nicola Sambo|0g1214
Paolo Baiocco|130s
Federico Erba|0z03
Diego Bortolozzo|1y1e
Edmund Hottor|01021g0p
George Hannah|1u1z
Lorenzo Crisanto|0311
Geoff Nulty|201z
Gordon Dalziel|1u2x
Dante Lugo|3q1k37
Domingo Arcángel López|1p38
Luca Maniero|010w0h
James Saunders|1w1t26
Zlatan Arnautović|2v34
Ergün Acuner|2v2t
Şevki Şenlen|2u2t
Güngör Tekin|2u2t
Jean Mbida|0i0q010v
Jimmy Walsh|2w24
Alessandro Santopadre|070r
Federico Valietti|1c0b010v
Emerson Espinoza|010d
Márcio Saraiva|3b39
John Sainty|3l1y
John Connolly|201z
John Whitehead|201v
Jonathan Bumbu|0z2k
Reinis Reinholds|0w10
Neil Mustoe|3l1t
Miodrag Đurđević|3634
Emilio Farina|0l0o
Luciano Paganini|0k080z0d
Nicholas Costantini|0b19
Nicola Del Pivo|0z0q0d
Perry Suckling|1u2622
Nelson Cancela|073s
Pavle Kiš|292o
Renato Biasi|0g09
Tommy Harmer|1w1y26
Vincenzo Patrick Guglielmelli|180r
Roberto Cochrane|3q37
Samy Derras|111e
Stefan Nenadović|010o
Thierry Ekwalla|2h0p
Tommy Henderson|2w23
Pietro Adorni|040o050h0u
José Luis Vara|1n1p
José Vicente Cuxart|1l1o
Raoul Albani|1504
Marcello Albino|1f1a0e0x160r091g
Bruno Alfier|0h0d0p
Blaise Mamoum|2d2b
William Douglas|1u1t
Enrique Espinoza|3q37
Gilson Porto|3c39
Elio Angelini|000h0c
Paolo Annoni|0k0q0b0j0o130t19
Pietro Baisi|0i0d100n09
Alfio Balbiano|0j1409
Michele Baldi|0g0q0r130p
Antonio Baldoni|0d10
Giovanni Ardemagni|0k0o
Giuseppe Argentesi|0l1009
Tiziano Ascagni|0l0x000d14191g0c
Roberto Bacchin|0k17090c
Romano Bagatti|041h
Bruno Baiardo|0z12160r1009
Felice Barbetta|1c0s
Giuseppe Barbieri|1d0h100a1e
Santo Barbato|1c05
Váldson Mendes Bezerra|3c3a
Arturo Ballabio|0o0h
Ivo Ballardini|1f0816
Andrés Barrera Baigorri|1q1s
Amedeo Balestrieri|0b0d0r1009
Mihael Onișa|0u09
Walter Ballarin|0w13190p0v
Fabiano Ballarin|0z0g1e0p
Leandro Alves Pereira|3b39
Joselino Martins de Jesus|3a39
Marco Aurélio Barbosa|3b39
Marco Cerdá|3a39
Félix Lendo|2h2l
Guy Cauvin|2k2l
Giampiero Bandini|0411191g
Gabriele Baraldi|1f0q0110
Davide Lampugnani|1b040510
Alberto Fumagalli|0l0m
Alessandro Quaggiotto|080l0b13
Bernardino Busi|0l0b0s
Sergio Zuccheri|0z060d0t
Renzo Sassi|040d0c
Agostino De Nardi|0k0q0h0t
Guido Bona|0w1011
Giuseppe Palazzese|1a1c1h
Giuseppe Nuoto|070b
Marco Colle|1a1h
Olívio Pires Pitta|3c3b
Paulo Teixeira Soares|3r3a
Giuseppe Carillo|1819090p
Mario Cocco|0h0t
Rodolfo Dapena Dapena|1k1n
Juan Pedro Ascery|2l3s
Galder Zubizarreta|1q1r
Iker San Vicente|1q1j
Cristian Sanz Díaz|1q1j
Falín|1i3k
Gregorio Basilico|0q0b0s
Alfredo Bassani|0g0q0x01
Franco Bassetti|0l0i100f
Franco Battisodo|080z0d
Ermanno Beccati|1a0m0j0t1h
Sante Begalli|0b0f
Adriano Bardin|180z0w1h0v
Luca Bartolini|06100t19
Roberto Bellinazzi|0q0x16190p
Giuseppe Bellini|0e0615
Valeriano Barbiero|0e0w0t
Costanzo Barcella|070z
Lorenzo Barlassina|0i01160h
Roberto Barozzi|0e0i0z12
Stefano Bellè|1f1504130p
Candiano Barranco|0e101h
Iñigo Rodríguez|1q1r
Juanito Rodríguez|1p1i
Anartz Peña|1q1s
Ekaitz Redondo|1q1i
Jaime Blanco Núñez|1n1p1i
Ander Ezpeleta|1q1r
Oliviero Belcastro|0y1e
Alexandre Bueno|3b39
Perico Calvo|3k1l
Giuseppe Barucco|0l160u
Dario Baruffi|020o0h0f
Alberto Baruzzi|0z0t
Carlos Gerardo Russo|1j38
Alessio Castellini|0i10
Stefano Palmucci|0d131g
Davide Cipolletti|0d13
Tibor Lőrincz|272e
Attilio Berti|0w0v
Giancarlo Beltrami|12020o0f
Helmut Nerlinger|2728
Renato Bertocchi|120h1h
Rodolfo Beltrandi|06050c
Claudio Bencina|0x0h090c0p0f
Salvatore Bertuccelli|1a1b
Arturo Bertuccioli|1b1h
Sergio Bertola|0e0f
Luigi Bertoli|070e0x100t0y
Luigi Bertolini|120t0n
Luciano Bertoni|070l1c170d
Luigi Bertossi|0w0c0p
Alfonso Bertozzi|0d0u0t0f0v
Mirko Benevelli|07170w0d
Massimiliano Benfari|0m14
Gino Bertucco|050f
Mirko Benin|0q0x0619
Roberto Benincasa|0i120t
Alberto Benini|0z0b0r
Giorgio Benini|150413
Dante Bertoneri|1a0d0r09
Alessandro Bertoni|1a0604100t
Alessandro Bertoni|1d161h190p
Stefano Bettella|0m0b0w
Giorgio Bettini|0j1d1009
Michele Benedetto|000d
Paolo Bettolini|040o
Antonio Bettoni|1f171h
Federico Bettoni|0z0617
Mauro Benvenuti|0i060h
Giovan Battista Benvenuto|06150b1e
Candido Beretta|0l0q0w0c0p
Matteo Beretta|1c0o0t141g
Bruno Beretti|020o
Alberto Bergossi|1a0k080h1h
Primo Berlinghieri|0q0213
Sergio Bettini|020h
Pietro Bettoli|020h0d
Ubaldo Biagetti|0j19
Antonio Bernardi|0l111g
Romano Bernard|1g0c0v
Ernesto Apuzzo|1b0q1704
Remigio Bellini|0q0y0v
Galeazzo Bello|0z000s
Vito Bernardis|0b12
Paolo Bernasconi|040d191g
Corrado Bernicchi|080d0a
Fabio Bellotti|1a080z0j1d020o110p0f
Daniele Bellotto|0y191e
Francesco Bellucci|1a0k0e0j1d1e
Andrea Bergamo|1808160w0r0s
Stefano Bernini|0o0h0u
Giuliano Belluzzi|0k0j0s0y19
Emilio Belmonte|1b0h0s0y1e
Lucio Bernardini|181a0e0r1h
Alessandro Debenedetti|0z0b
Edoardo Braiati|00101h0v
Umberto Boniardi|0i0q
Mario Bulli|0r10111h
Salvatore Buoncammino|17150h
Eugenio Brambilla|0b0u1h
Ivo Brancaleoni|0k0q0s09
Mario Brandani|15100t11
Adriano Birtig|1c141e0c
Fabio Bonini|0z0t
Amedeo Bonistalli|070w0u
Giuseppe Bressani|0l0m0d1h0c
Francesco Bizzai|1h191g
Girolamo Bizzarri|0l0z160t0s1h09
Guido Biondi|0e0i0j0r
Enrico Buonocore|1f151d05190p
Angelo Buratti|0l01
Emilio Busetto|0e10
Emiliano Biliotti|06170j12111h0p
Marco Billia|0o0y0c0p
Danilo Bonini|0k0t
Giovanni Brenna|180o1h
Pierluigi Busatta|0b1e0f
Onorio Busnelli|070h1h
Mauro Boccafresca|1a0o1019
Angelo Boccardi|070813
Basilio Cabas|1c160d0y0c
Vittorio Bissi|0q0d0u0f
Giorgio Blasig|12160c
Antonio Bogoni|180e0z
Francesco Boito|0m0b0w0t0c
Marco Bolis|020o
Gabriele Bolognesi|1f070q0o
Giancarlo Bolognesi|0z0616
Giorgio Bravi|040311
Paolo Bravo|0z0q1211
Stefano Butti|0q1g
Luciano Buzzacchera|0i0w09
Rino Bon|0w0h0t
Rodolfo Bonacchi|0k0m
Enrico Cairoli|121h
José Cafaro|0l02
Giuseppe Cafasso|000j0t1h
Theodor Rieländer|2928
Antonio Bitetti|181a0e0s
Fausto Borin|0z0x0c
Gianfranco Borsari|0m1516
Francesco Brignani|0z01040w0h14
Giorgio Brigo|010d
Mirco Brilli|0i0b120h1h140f
Marco Cacciatori|0r0t0v
Jörg Hoßbach|2d2c
Marco Borghetto|0g1e
Giuseppe Bortolotti|171h
Stefano Brondi|1f0k080r0a
Orlando Biagi|060u
Alessio Brogi|0k0x160o14
Fabio Borzoni|0d0t
Oriano Boschin|080j160y1h
Ivano Bosdaves|070l17051h0c
Guido Bistazzoni|020w0a1g
Ezio Blangero|0o1h09
Giorgio Bolognesi|0e000w10
Roberto Bombardi|1f08160a0v
Franco Bonora|080j0y0c
Giuseppe Brescia|17160r1h
Carlo Bresciani|0k06170j0a1h
Luigi Bretti|0k121g
Ademaro Breviglieri|0q1d0o10
Giuseppe Maria Butti|0q0b0h0v
Franco Caccia|1f070a19
Patrizio Bonafè|0z160u0f0v
Giulio Bonafin|080c0p0v
Antonio Bonaldi|0q0m0513
Enio Bonaldi|1a0j12160p0v
Italo Bonatti|0o0f
Giovanni Bonavita|071h0p
Emilio Bonci|0i0z1c0v
Alessandro Bonesso|0i0z0t09
Angelo Borri|010o
Pierpaolo Bresciani|080i17020o0h0t11190p
Mario Bresolin|0b121e1g
Holger Ballwanz|2d2c
Alberto Briaschi|1f0r0v
Massimo Brioschi|1f0o0w0u
Massimo Cacciatori|180e01040a
Ferruccio Caceffo|0i0a
Mario Bonfiglio|1f181a1b16131019
Antonio Bongiorni|1f1a0s14
Giovanni Bosi|18080z160h1e
Luigi Brotto|0l1609
Roberto Bosco|061613100t
Andrea Boscolo|0w0t1h191e1g0p
Giorgio Boscolo|1a0b16
Giovanni Botteghi|1216100y
Giovanni Botti|0l1c06
Nicola Bovari|1f0k1b01
Maurizio Braghin|1a0u1g
Denis Brunazzi|0z010t1g
Luca Brunetti|0l040r0a
Riccardo Budoni|0l0m040u1114
Luigi Bugiardini|1f181a0h1h
Luigi Buglioni|1f0k0z12100t
Piero Biagini|0m0b03
Pietro Biagini|0l0d0t1909
Walter Biagini|1a0i0b0d091g
Oberdan Biagioni|0l1c17040c
Osvaldo Biancardi|0i0m0j02160d
Paolo Biancardi|080l0g120t
Stanislao Bozzi|1a1b170w09
Sergio Brunetta|0l0c
Novilio Bruschini|17121409
Andrea Bianchi|0b14
Paolo Braca|051h
Riccardo Bracaloni|070g0o14
Adelchi Brach|021g
Roberto Bucchioni|08160a
Mario Buccilli|071a1b
Massimo Bianchi|080h190v
David Bianchini|170w
Cristian Biancone|181a1713100v
Jean-Guy Akpa Akpro|1c1g
Omar Correia|101g
Fabián Urzain Egido|1k1p
Andrea Bianchi|0h03111h1g0c
Giuseppe Cadé|070e
Mario Calosi|1a0q0m06050v
Luigi Calza|0x121h
Gabriele Cantagallo|1h1g
Mario Cantarelli|0k0o13
Marco Calonaci|170y
Marco Calonaci|0m160a
Vito Callioni|070q120t0a14090v
Giampiero Calloni|0t0f
Pilade Canuti|070x0f
Virginio Canzi|0l0z0o05
Mario Capelli|0l0p
Josef Hofmeister|282e
Dario Rizzoni|0x09
Günter Wilmovius|2a2b
Lorenzo Cappa|0k08121h
Danilo Ravani|0l0x
Antonio Capone|1a0j16050y1h
Giancarlo Capucci|060v
Adriano Rossi|0x011d0o0d
Adriano Capra|0d09
Bruno Capra|0817
Vladimiro Caramel|0s0y0v
Jürgen Papies|292e
Gianni Basile|0610
Fabrizio Caracciolo|180i01130y11
Markus Schwiderowski|282a
Antonio Caprioli|070u
Roberto Cappellacci|0q160h0u0t
Bernd Bressem|2d2c
Rinaldo Cappellini|0600
Franco Cardani|0q0b0f
Giuseppe Cardano|1d020f
Guy Mengual|2j2l
Laurent Lassagne|2m2i
Sergio Carantini|0p0f0v
Luigi Carello|0r09
Eddo Carlet|0r09
Italo Carminati|080q020o0w0u
Mario Camilloni|0i010t1h
Giuseppe Calzolari|0k1d160d
Alberto Cambiaghi|0l020t1e
Pietro Camozzi|171516130s
Alfredo Cardinale|1a1c0d
Marco Cari|1504
Federico Amenta|0w09
Castrense Campanella|1d0h0v
Cesare Campagnoli|0q01160o0v
Franco Campidonico|1b0q0b00
Giuseppe Campione|081h
Giorgio Campagna|080603
Vittorio Carioli|070p
Franco Baucè|0e0q0y
Bruno Camporese|0w0u
Enrico Cannata|1b0d10
Andrea Pallanch|0e0h0c
Ezio Candido|0j03
Franco Canali|0216
Beniamino Cancian|090p
Roberto Canestrari|0k080e16
Davide Cangini|0z0t14
Gianni Candussi|1a0u
Bruno Caneo|0b0h0d0r1003
Gianni Caleffi|120w0d
Angelo Calisti|180z0y0c
Ernesto Calisti|0615040f
Marcello Castoldi|0l100y1h
Michele Catalano|0k17120y
Fabrizio Catelli|071a0q0r1g
Aldo Catalani|0o0t
Biagio Catalano|0k0w0a
Brunello Cocciuti|1f040s0y11
Massimiliano Catena|0t09
Giovanni Caterino|1b1c0h
Cristiano Cervato|0w1e
Egidio Cattaneo|071a0l0y
Roberto Catterina|0l0t190p
Daniele Catto|0o14190p
Ersilio Cerone|1a131g
Damiano Cesari|0z0u0t11
Carlo Cervetto|0k100a111419
Alessandro Cesaretti|1f0g1c1d0o130t031e
Enrico Cavalieri|1a080b12160o
Renato Cavalieri|1610
Ezio Cavagnetto|0q0b0r0v
Giancarlo Cavaliere|1f18
Andrea Carozza|0k1310
Diego Caverzan|070x0w0c0f
Massimo Cherubini|0i0m
Thorsten Kohn|2d2c
Armando Carta|0l11
Franco Carradori|0l040h
Angelo Carrano|0k0h0d13
Giorgio Carrera|080h0t090v
Mario Massimo Caruso|181716050d
Pasquale Casale|1a1b0e0i0510
Mario Cavallini|111h
Antonio Cavallo|10090c
Maurizio Cavazzini|160d
Pasquale Cavicchia|1f060w130y19
Hermann-Dieter Bellut|2e2c
Carlo Cherubini|18060r0y11190v
Roberto Chiappara|0m16141e0v
Pietro Chiappin|160a0p0v
Luca Chiappino|0b0o1h140v
Adílton|3a3b
Antonio Alberti|0x14
Mario Antonioli|0x0o
Ruggero Casari|0l0x1c0h0f
Armando Cascione|1a050s
Piero Cazzaniga|0q091g
Roberto Chierici|0l16
Marco Cecilli|0815020h
Gastone Celio|0w0u
Pierluigi Cencetti|0l061211
Alessandro Castagna|120v
Riccardo Castagna|0x0p0v
Ercole Castaldo|0m0y0c
Dante Castellazzi|04160h0t11
Rino Ceccardi|020h130t
Enrico Cecchi|160h0r1h
Albino Cella|0l0q120u
Riccardo Cenci|040u
Giampaolo Ceramicola|1f0k0l0z0j0s0y
Aldo Cerantola|0q170h
Raffaele Cerbone|0l0g0m0w1h0p
Bruno Chinellato|0q040y
Michele Chirico|1603
Flavio Chiti|0e16090p
Roberto Chiti|0z0u10
Silvano Chiumento|070b0w0v
Nello Cianci|170j1d0y
John Lumsden|1x21
Carlo Alberto Cernuschi|0e0h0d
Alfredo Ciannameo|1f1h
Giampaolo Ciarcià|1b1c0y1419
Franco Ciardi|0701
Giovanni Ciccarelli|0e051h1g
Santino Ciceri|02160o100s0f
Bruno Cicogna|0k130p
Pier Luigi Cignani|04160o0h0u0y191g
Luciano Cilona|1a0802
Roberto Ciccotelli|1f0r0y19
Claudio Ciceri|0i0t0f
Giuseppe Castiglione|1f1a11
Christian Cimarelli|0g06170j0t
Rodolfo Cimenti|17141e
Giuliano Castoldi|1807
Raffaello Ciocca|0e0h13
Stefano Ciucci|170j100t19
Giordano Cinquetti|0j0r130c0f
Loriano Cipriani|0i0m0b000j
Andrea Cisco|0m0v
Filippo Citterio|180l0x0402050h
Gianfranco Clerici|1d0s
Claudio Clementi|07111e0c0p0v
Alberto Clementoni|061216
Fermino Cassin|120511
Giuseppe Catalano|0s1g0c
Giancarlo Catarsi|0q0y1h
Manlio Cipolla|0q010r
Tiziano Quarella|100f
Vincenzo Migotti|1e0p
Francesco Grazioli|0m0b0j12
Dante Fortini|0d0r1h
Angelo Ogliari|0x0t
Marcello Personeni|070x0u
Francesco Pilati|080t
Tiziano Ramon|070l0u1e1g0p
Renato Ronconi|0e0z0y0f
Corrado Serato|130t0p
Vittorio Taddia|0x0u1h
Luigi Traini|18131h
Giovanni Trapletti|18070u14
Giovanni Veglianetti|0i0z1c
Luca Vigna|130f
Luigi Garagna|0j02
Marco Bruzzano|0x00
Marco Firpo|0l09
Marco Marchi|0e0613
Roberto Chiancone|0s0y
Giorgio Lunerti|1b171d0h0s
Egidio Casazza|0b1h
Antonio Monguzzi|1d11
Ferruccio Francia|0o1h
Franco Civolani|1f0m1210
Franco Gianesello|0o0v
Franco Nicolini|0b19
Italo Marra|0q030v
Carlo Melchior|1h0c
Ettore Donati|0m0s0a
Giovanni Trainini|0l0q1g
Giuseppe Gagliardi|0e0o100v
Armando Varini|0q0p
Sergio Bonassin|0w0s1909
Silvio Semintendi|1g0c
Dieter Tippelt|2d2b
Matteo Anania|0r10
Waldomir Pacheco Buca|2d3b
Alfredo Pastore|1a0y
Andrea Sbrana|060410
Anselmo Bislenghi|0j0y
Nevio Ferrari|0x03
Nilo Palazzoli|0i0q
Pietro Sportillo|1b171d0r091g
Renato Falcomer|0b0114
Bruno Pinna|181a04130y
Carlo Nesi|0411
Cosimo Malacari|1a0j
Crocefisso Miglietta|1f0w0d0r1h19
Giovanni Calegari|0o0d0p
Claudio Pressich|0x010h0t
Luciano Savian|0h100t
Italo Castellani|0z10
Karl-Heinz Borutta|272a
Wolfgang Vöge|2928
Armando Serlupini|0r1119
Attilio Tornetti|0x01
Bella|0b00
Rocco Giannone|0y19
Silvano Colusso|161e0p
Gabriele Zamagna|121d0d
Mario Bonczuk|3q38
Mario Dal Molin|0z0o0h
Ricardo dos Santos|3s1o
Francesc Domènec Roselló Roca|1j1n
Ali Soydan|2u2t
Giulio Becagli|0z1114
Luigi D'Indri|080p
Bruno Favalli|0812
István Horwart|0l0v
József Gulyás|0q0x
Giovanni Rossi|0q1d19
Manuel Vegazo Bermejo|1p1s
Niyazi Tamakan|2u2t
Piero Comisso|0q1g
Luciano Casadei|0r0311
Bruno Bruschettini|1a0k0d11
Franco Carminati|0j0o0p
Giovanni Battista Fracassetti|071b0m0o0d11
Jürgen Ey|272b
Bruno Franceschina|0k1409
Tommaso Maurizi|151d0u19
Pier Luigi Galli|0j10
Antonio Zani|080p
Elio Grappone|1a1704
Mario Meggiorini|0x0f
Nando Barchiesi|180y
Osvaldo Verdi|0m01100f
Tiziano Panozzo|1g0v
Vittore Erba|120u0t
Enrico Bastiani|0t11
Pierantonio Bortot|0i0x0s09
Morris Manolo Ripa|1504
Vittorio Regeni|1c1014
Dino Gobbi|100f
Luca Lomi|0q1h0f
Guglielmo Coppola|0e0i060w0d0u11
Maurizio Coppola|0e0w
Pierluigi Corellas|0e16
Maurizio Codogno|0716191e
Giuseppe Corbellini|0z0m020d0u0y
Stefano Papiri|0e151h
Romano Collovati|161g0c
Alessandro Colasante|1b0e0i0q0b111909
Giovanni Colasante|1f0i170u14
Michele Colasanto|1f1b17
Luciano Malaman|1a150h1h
Renato Marson|1f1a021g
Paolo Maruzzo|0u0v
Mario Colautti|180k12
Natale Colla|060u
Dionisio Collavini|1a01050w
Angelo Colletta|1a0o0a
Renzo Corni|160t0s0a09
Corrado Corradi|050d0t0p
Roberto Corradi|17021e
Sidio Corradi|080z0b0v
Gino Corradini|0b0t
Luigi Zerbio|0l0r0n
Ottorino Bossi|0i01
Luciano Falsiroli|0j0f
Massimiliano Corrado|0l0z0b160r0t
Tito Corsi|0m0j0t
Domenico De Simone|1a1b0z100f
Antonio Corso|0b110f
Gino Cortellezzi|0709
Mauro Colombini|180z1611
Adelio Colombo|0z01121014
Gianni Comini|070q0x0s14
Giovanni Colosio|0l0b0p
Lorenzo Colpo|0o0y
Giovanni Colzato|080l0d1h
Rosario Compagno|1b170h
Luca Compagnon|0x0c
Angelo Conca|0e170116
Enrico Conca|070l0x
Gianmario Consonni|070q160o1h190p
Giampaolo Cominato|0w0r0y
Rudi Abele Compiani|0x060j0v
Angelo Consagra|0k17111g
Giovanni Console|1a1216140v
Claudio Canzian|191e0p
Andrea Conte|15020h
Karl Loweg|2a2b
Luigi Calda|0d14
Antonio Colombo|0b1h
Davide Tedoldi|1f1a0z1d1e
Daniele Conti|0z14
Giuseppe Colombo|0j1h
Angelo Colombo|1816
Andrea Bottazzi|160u1h0p
Paolo Cangini|1f0k
Graziano Vinti|1f0h0r0n1g
Giampaolo Pinna|1f11
Michele Scaringella|1d0h
Davide Campofranco|0z0h
Luigi Lorini|0m020d
Riccardo Monguzzi|0g0o1h
Antonio Tessariol|0u1e
Vincenzo Minguzzi|0e1613
Virginio Costa|0q0o0t
Franco Ghiadoni|0q120u10
Ferruccio Bimbi|0i0m101h
Guido Soldani|0o0u
Bülent Eralp|272t
Luigi Podestà|160t
Ralf Ewen|292c
Manlio Compagno|0i17120311
Giuseppe Testa|0i01160h1311
Stefano Marra|0o030c
Aldo d'Ambrosi|0b0j0y11
Conor Borg|0g03
Luigi Voltattorni|1a16
Gianni Uccelli|0x0d
Pietro Valenzano|0z0105
Pietro Manzoni|0i0q
Enrico Perego|0o1e
Antonino Barraco|0i0h
Diego Pupo|1c121d
Franco Cacciatori|180o0r10
Leonardo Rossi|080i0m121d0u1h0v
Ugo Tani|12160y
Leopoldo Pardini|0x12
Stefan Toonen|2p2o
Stephan Täuber|2a2c
Stéphane Coqu|0j2k
Henri Braizat|2m2k2h
Michel Flos|2m2h
Edgar Nobs|2d2c
Vasco Marinelli|0z06160y
Paolo Ciclitira|0q1g0c
Giorgio d'Arpino|0k04
Stéphane Plancque|2m2k
Antonio Kuk|021g
Vincenzo D'Isanto|1b0b0y19
Bruno Ragazzo|0w14
Thorsten Wörsdörfer|29272a
Rik Schouw|2n2o
Albrecht Wachsmann|272e
Vincenzo Maenza|0z14
Stefano D'Aversa|1303
André Amitrano|2j2l
Alphonse Le Gall|2m2h
André Ferri|2m2i2l
Albert Domenech|2i2h
Anthony Garcia|2k2j
Antoine Keller|2h2j
Manuel Villalba|1k1n
António Fidalgo|2q2s
Claude Andrien|2m2k
Claude Petyt|2m2k2j
Cédric Carrez|2k2l
Ettore Ninni|0z00
Ferdinando Giuliano|1c14
Francis Magny|2k2j
Georges Thomas|2j2l
Jacques Bonnet|2h2l
Jacques Casolari|2k2h2l
James Poncet|2h2l
Jean-Charles De Bono|2m2h
François Villa|2m2j
Jean-Claude Chemier|2k2i
Jean-Louis Masse|2m2j
Jean-Pierre Knayer|2k2i2h
Robert Meuris|2k2j
Roger Ricort|2k2j2l
Roger Tivoli|2k2h
Jérôme Lorant|2h2g
Michel Albaladéjo|2k2h
Orlando Gauthier|2k2h
Pascal Françoise|2k2l
Patrick Rabathaly|2k2l
Philippe Piette|2k2h
Alberto Sironi|070q0x0s
Aldo De Fazio|040y
Aldo Monardi|0b0d
Aldo Monza|1f0q01160d
Aldo Perni|0i12
Aldo Raimondi|0i0q0s
Aldo Santoni|0k0l0q
Aldo Secco|0w1e
Aldo Vascellari|1e0c0p
Alessandro Chiodini|1f0l0q0x0b11
Alessandro De Poli|0m0j1e1g
Éric Benoit|2h2j
Adamo Puccini|0i0q
Adelino Zennaro|0m0y09
Adelmo Eufemi|1c04120c
Adelmo Ponzoni|0q16
Adilio Pugliese|0l1h
Adolfo Daniele Speranza|18130u0y
Alex Taribello|0t1g
Adriano Maschietto|0o130p0f
Adriano Martelli|0q0m
Adriano Polenta|0i13
Adriano Tedoldi|1b0l
Adriano Zanier|0z031h140c
Agide Lenzi|1210
Agostino Iacobelli|1f1a0x0m050u0s110c
Alberto Fommei|07120a
Alberto Giacomin|0z12020u
Alberto Latini|0m0o0h0t
Alberto Mantelli|0z160d0t0y
Alberto Mantovani|0e0d09
Alberto Nardi|0g061e
Alberto Novelli|120w0a1h1g
Alberto Rizzati|070d0t0f
Alberto Tonoli|0k11
Alberto Torresin|010o130s1g0f
Alberto Urban|1a0b1g0c
Alberto Valsecchi|070w
Rolland Ehrhardt|2k2h
Antonio Montanari|181h
Arcadio Spinozzi|08040s0f
Bruno Ducati|020d
Bruno Jacoboni|1f0j0s
Andreej Zuczkowski|0k10
Angelo Pierleoni|181b0l0z
Angelo Quintavalle|0b0o0w
Angelo Rimbano|0816050w
Angelo Ruffinoni|0116
Angelo Terracenere|0k130t
Angelo Torriglia|0e12
Angelo Trentin|0i0p
Angelo Trevisan|0m0b1g0c0v
Angelo Venturelli|0k0z15120d
Angelo Villa|07041h
Antonino Gerbaudo|0e09
Antonino Imborgia|0e0j0h0t
Antonino Praticò|130p0v
Antonio Cortigiano|0k17
Antonio Crusco|0e0i0o
Antonio D'Angelo|0k0y
Antonio Genzano|0z170a
Antonio Giorgetti|0q130y
Antonio La Fortezza|0k1d
Antonio Labonia|1c04
Antonio Logozzo|181a080e0a0f
Antonio Lonardi|0k0q0b
Totò Lopez|0k040h13
Antonio Maggioni|071a0b00040h0f
Antonio Marangi|1d130s
Antonio Martorella|13101h
Antonio Matteoni|0l0b160d0r
Antonio Mattioli|0413
Antonio Maurizio Schillaci|040h
Antonio Mion|121h1e
Antonio Morello|181119
Antonio Nicolazzini|0m0y09
Antonio Obbedio|1d10
Antonio Panizzolo|0q0o0w
Antonio Pellis|1209
Antonio Perego|080z1h0v
Antonio Pin|0w0a0c0v
Antonio Ravot|0e0m0w190v
Antonio Roberto Camatta|090p
Antonio Rondon|1f0l1e0v
Antonio Sassarini|170h14
Antonio Schiavoni|0e15
Biagio Dreossi|0j12050t
Biagio Grasso|1a0e14
Brenno Fontanesi|1a1c02050y
Brenno Milani|1f16
Bruno Dal Bon|100t0f
Bruno Divina|070s
Bruno Fantini|0k04160t0p
Bruno Franzini|080x04160a
Bruno Ghezzani|1210
Bruno Gioia|040d10
Bruno Gremese|070b090c0v
Bruno Incarbona|0h0y19
Bruno Matassini|0x1h
Bruno Micheloni|0e0i020h
Bruno Piaser|1a160d
Bruno Piccioni|0b0r
Alessandro Lamonica|0z0a0p
Alessandro Lazzarini|0q1610
Alessandro Mannini|0k0x061310
Alessandro Marzio|0i0110
Alessandro Monticciolo|1f181a0z0s1e
Alessandro Morello|1f0j0p
Alessandro Porro|0817
Alessandro Roccatagliata|070u
Alessandro Scarponi|0z0t09
Alessandro Teodorani|1f0z1g
Alessandro Toti|0419
Alessandro Zaninelli|1a0l0d031h090f
Alessandro Zanin|0h0c
Alessio Delpiano|0l000o0r
Alessio Pirri|0x0b0w0t0s0y1h
Alessio Tendi|0k0q0612
Alex Visentin|0s1h1e
Alfonso Dante Mion|070s0v
Alfredo Franci|0b16
Alfredo Genovesio|1f1h09
Alfredo Lulich|010d0y09
Alfredo Napoleoni|0i04
Alfredo Paolicchi|0706140f
Alfredo Savoldi|0l0q0o10
Alfredo Schiavo|0w1e
Altibano Maselli|121h
Alvaro Sellani|041d0y11
Alvise Zago|08131009
Amedeo Stenti|050f0v
Andrea Deflorio|1c0t0y
Andrea Del Bianco|0z101g
Andrea Di Cintio|07160u0n
Andrea Esposito|050s
Andrea Galassi|0z0d0u0t
Andrea Manucci|0x19
Andrea Mazzaferro|0i0n
Andrea Messersì|1f1h0v
Andrea Mitri|0o191g
Andrea Pepi|070z11
Andrea Pinzan|0w0r0n1g
Andrea Pistella|0e11
Andrea Poggi|070t090p
Andrea Salvadori|070i0m1h
Andrea Sardini|0z100t
Andrea Stimpfl|07171g
Andrea Tentoni|1f0g0x130u
Andrea Turato|0l0w0t190p
Andrea Valdinoci|07020y1e
Andrea Vascotto|060s
Andrea Zanuttig|01100t1e0p
Andreino Repetti|0j1d0a
Angelo Crialesi|1b0l0i17010u0y0p
Angelo Cupini|0k040w0c0v
Angelo Del Favero|0l0y0p
Angelo Deruggiero|0k0s19
Angelo Frappampina|0k0805
Angelo Gandini|0q02160t
Angelo Lodi|160d
Angelo Montenovo|0r0y1h0f
Angelo Montrone|0k0e0x060w13
Angelo Ottani|0x160n
Angelo Panara|0k0b0d
Antonio Sconziano|1a0q0w0d0r
Antonio Seveso|0i02
Antonio Soncini|160d0y
Antonio Terracciano|1g0f
Antonio Toffanin|0k0t
Antonio Torreano|010y
Antonio Vettore|1f0l020s
Araldo Pirola|0i160o
Arduino Sigarini|1f0k1b021g
Armando Macci|040t
Armando Onesti|0d0u
Arrigo Dolso|1b040o0c
Arturo Massari|1510
Arturo Morelli|1h0c
Arturo Vianello|010410111h19
Attilio Gelli|0p0v
Attilio Papis|0m1d09
Attilio Santarelli|080e
Augusto Di Muri|0k0l0b001614
Augusto Gabriele|1f0z0d0t0a0v
Augusto Gentilini|1a0l0b1303
Aulo Fogar|070p
Aulo Gelio Lucchi|1h0f
Aurelio Galli|0k08
Bartolomeo Di Michele|130y
Bartolomeo Tarantino|030p
Battista Festa|070z16
Benedetto De Angelis|0x0b020p
Benito Meroni|070q0w0t1e
Benito Zanutto|0m0d
Doriano Pozzato|080z0q17
Claudio Vellani|0j16
Claudio Turchetto|1a0l0i060r0s0v
Divo Vannucci|0j02
Domenico De Dominicis|0i0m0t1419
Domenico De Vito|120s0y1h1g
Domenico Delli Pizzi|1a0z
Domenico Giacomarro|031g0f
Domenico La Forgia|080e170y0c
Domenico Labrocca|1f0i04
Domenico Moro|1f07141g
Domenico Mussino|0e1h
Domenico Neri|0q0m0t
Domenico Parola|0r101h
Donatello Gasparini|1709
Claudio Finetti|0o0h0t
Claudio Galassi|0w0c
Claudio Garzelli|1b080l
Claudio Grimaudo|0h0t0y
Claudio Lunini|0l0f
Claudio Luperto|0b0j
Claudio Macciò|1807
Claudio Mantovani|070k0z020r
Claudio Mascheretti|0710
Claudio Montepagani|1719
Claudio Nitti|0k0z160r
Claudio Onofri|1a0i0b09
Claudio Ottoni|080q170w0r19
Claudio Piccinetti|1b0i06
Claudio Pribaz|1f0c
Claudio Ricciarelli|061214
Claudio Testoni|0l0b0t
Claudio Venturi|01160u1h0p
Claudio Vertova|070m040o
Clemente Gotti|0i0o0a
Clemente Mattei|0i040y
Cornelio Donati|0w0d
Corrado Perli|1a0h0t190f
Corrado Urbano|0k0m170y
Cosimo Francioso|1a0b0j0o0n0p
Costante Tivelli|0k170t0s0y1h
Costantino De Andreis|04050y
Costantino Fava|1a040j120d0r0t1e
Costantino Idini|0e0w1h
Cris Gilioli|0x160t0n
Cristian Polidori|0o101g
Cristian Trapella|1f0x0b0u0s
Dalmazio Cuttica|0q0b160f
Damiano Moscardi|1f06170b130u0y0v
Bruno Ranieri|050s
Bruno Visentin|0k0e0w13110p
Bruno Volponi|1f0b0j
Bruno Zanolla|170u1h19
Carlo Crippa|0q0h09
Carlo De Bernardi|070z160u1e0c
Carlo Di Cristofaro|0112
Carlo Gambini|0e03
Carlo Gori|0m121d
Carlo Jacomuzzi|0a19090f
Carlo Lancini|080l0h0s
Carlo Lucchesi|0h03
Carlo Matteucci|080q0w0d0f
Daniele Filisetti|07040p
Daniele Moretti|130u11
Daniele Pasa|0b0w0d0y1e1g0c
Danilo Ferrari|1a0r1h19
Danilo Mayer|0j1e
Danilo Ronzani|0k13
Danilo Torriglia|0e12131119
Danilo Zini|18070t
Danio Montani|070x0r140v
Dante Corengia|0k15
Dante Lodrini|1a0i011d
Dante Voglino|1d09
Dario Di Giannatale|1a1c1d13
Dario Levanto|1a0j1g
Dario Marigo|0i04020r
Dario Pighin|040h1h0c
Dario Sanguin|0z04160w0r0v
Dario Seratoni|0b0u
Dario Stolfa|131g
David Stefani|1a1712110c
Davide Lucarelli|1a0x0w10
Davide Mezzanotti|0l1205130y090v
Davide Moretti|080o10
Davide Tentoni|1f180w0r0p
Davide Torchia|1b0j1h
Davide Zannoni|1f0e0d0t0c
Denis Mendoza|0l0q0b0u190c
Desiderio Marchesi|1a0e0i02131g
Devis Tonini|0w1014
Diego Fanin|0y0f
Diego Ficarra|0d1g0v
Diego Gastón Herrera|370h03
Diego Giannattasio|1a0k0j
Diego Zanin|0w0s0a191g0p
Dimitri Pinti|040d0t0c0v
Dino D'Alessi|0l061g0c0p
Dino Di Carlo|1f080j0d
Dino Gozzi|0p0v
Dino Landini|160u0s0f
Dino Lucianetti|1f0u0t1h
Dino Pavanello|0w1e0f
Carlo Mezzi|0k0d1g
Carlo Mupo|1a0k170s
Carlo Novelli|06050a1h
Carlo Odorizzi|0b0h0f
Carlo Osellame|070e160h1e
Carlo Pascucci|181a0615
Carlo Redolfi|0e1g
Carlo Sassarini|1f180k0z0q0b1h1419091e
Carlo Scaccabarozzi|020w0u
Carlo Taldo|070i0z0q16
Carlo Trevisanello|181a080q0p
Carlo Vanini|081310
Carlos Aurellio|0l1h
Carlos Bello|0a2s
Carlos Heidel Feresin|3b1h
Carmelo La Torre|0k19
Carmelo Parpiglia|1a0m0j0s
Carmine Della Pietra|050y19
Carmine Gentile|07170b0y0f
Cataldo Gambino|170j0y
Cesare Franchini|050y0f
Cesare Maccacaro|0b0f
Cesare Reina|020u1g
Cesare Vitale|120w0t0n
Cesare Zamboni|0l0c
Cesidio Oddi|0x0h0p
Christian Scalzo|0b121114
Christian Terni|1a0q0x0o0y19
Ciro Pezzella|1a0j0a1h
Claudio De Tommasi|0k160y
Claudio Di Prete|0610
Claudio Di Pucchio|1a040y
Claudio Fermanelli|0q010w0h0d0r111h
Emilio Doveri|1119
Emilio Gratton|1f12
Emilio Lavezzari|0q02
Emilio Monaldi|1a0q010j
Emmerich Tarabocchia|0k0b0j
Enea Moruzzi|070w0d0t0c
Ennio Dal Bianco|0w0v
Ennio Fiaschi|0q0j0f
Ennio Pellegrini|0613
Ennio Testa|070h0t0a
Enrico Cuoghi|0q16
Enrico Dordoni|070a14
Enrico Franchi|0i0g
Enrico Gualazzi|0e0x0b
Enrico Larini|020o1g0f0v
Enrico Loranzi|0e0u0f
Enrico Maniero|1b151605
Enrico Mazzucchi|0e00120t
Enrico Minto|130c
Enrico Motta|0o090v
Enrico Muzzio|1h0c0p
Enrico Nieri|0i1d0y1g
Enrico Nova|070l0h0u
Enrico Pagliari|0l160n11
Enrico Pionetti|1f0l0x0j0y0a
Enrico Pratesi|0z1h09
Enrico Spinosi|0e040t
Enrico Todesco|0q0b0410
Enrico Vella|070i0b040a
Enzo De Giovanni|0l160c
Enzo Fabbri|1409
Enzo Mocellin|050w190v
Enzo Rosignoli|0b051h
Enzo Scaini|0o0r090f0v
Enzo Vecchiè|1b010s1h
Erasmo Lucido|080519
Erasmo Zamperlini|0h1h0f
Ermanno Righetto|0i0d0a
Erminio Marussi|0w1e0c
Ernesto Marcolini|0o1g
Ernesto Peroncini|0o0t
Eros Lovo|170f
Eugenio Fantini|0z060o0h0p0f
Eugenio Sgarbossa|040t1h091g
Ezio Galasso|1a0t140c0v
Ezio Galbiati|070h0t
Ezio Gelain|0z0m001h
Ezio Lombardi|010y0p
Ezio Minigutti|18080l
Ezio Panero|0j091g
Fabiano Speggiorin|0z160s140v
Fabio Cucchi|1f070k0z16
Fabio Di Sole|060s1h
Fabio Di Venanzio|1815160w1e1g
Fabio Favi|0z120h
Fabio Ferrario|0m06170h0s
Fabio Ferri|0k080z0x0r0f
Fabio Frugali|0e020a14
Fabio Lucidi|1f1h
Fabio Marchioro|0800130v
Fabio Massimi|1a1003
Fabio Poli|080e041611
Fabio Tricarico|0m010o0a1409
Fabrizio Fabris|0519
Fabrizio Ferrigno|1b050w100s
Fabrizio Fioretti|1a0k130u110f
Fabrizio Lucchi|0k0z0m
Fabrizio Mastini|0z0p
Fabrizio Provitali|1a0e160r03141g0p0v
Fabrizio Salvatori|0i160w1303
Farnese Masoni|0x1205130t
Faustino Goffi|0o0w1h1e1g
Faustino Turra|080l0i
Fausto Inselvini|0l1704
Fausto Vicino|0d1e0p
Federico Frigerio|0l17
Federico Righi|080i0z0s
Federico Rossi|1a06100a0c
Felice Garzilli|0x020s
Eder Rigonat|1f0k1e1g
Edoardo Dal Pos|1h0v
Eduard Bauer|360b
Egidio Fumagalli|1504020y
Egidio Ingrosso|0j0s
Egidio Salvi|0l05
Eligio Nicolini|070x0s190v
Elio Ferrazzi|0l0q0o0h
Elio Grani|0k0i0m0j0h09
Elio Letari|0e0q0b
Elio Parolini|1a1c0113
Elio Rampinelli|070y
Elios Vaccari|0p0f
Eliseo Croci|1a0i0m0b0j101h
Eliseo Zerlin|0w0f
Emanuele Dalla Fontana|090v
Emanuele Gattelli|070e0w
Emanuele Venturelli|101g
Emiliano De Juliis|1a1311
Emiliano Giordano|0a11
Emiliano Milone|0a14
Francesco Siviero|1b031h140c
Francesco Stanzione|170o050y
Francesco Tudisco|1a0t0y
Francesco Varicelli|0x121h
Francesco Volpato|0k0o050t1e
Francesco Zana|0q0r
Franco Danova|17020o
Franco De Cecco|120c0p
Franco De Falco|0i0z0q0t0y111g
Franco Deasti|0o0h0d0t
Franco Dinelli|140c
Franco Ermini|1f1b080i0r09
Franco Fabbri|1f080z0w1h
Franco Falcetta|1d160h
Franco Fontana|0l11
Franco Fontanot|040o
Franco Gabrieli|040w0u
Franco Galletti|0k010t
Franco Giavara|0i0a
Franco Giraudo|0j0u0y
Franco Grillone|0e120w1009
Franco Ipsaro Passione|1a100f
Franco Landri|0q020h
Franco Lievore|0o1h
Franco Luison|1g0v
Felice Secondini|0b0r130u100v
Ferdinando Di Stefano|1f1610
Ferdinando Donati|0m1h19
Ferdinando Gasparini|160f0v
Ferdinando Rossi|1a0d0u1909
Ferdinando Ruffini|0w1g
Ferdinando Scarpa|1b0i19
Ferdinando Signorelli|0i0b0s140f
Ferruccio Mariani|1a1b1011
Ferruccio Santamaria|0i050h
Filippo Furiani|0x0h10
Filippo Masolini|0l0z0q0x0b160o10091g
Filippo Medri|0e0z191g
Fiorenzo D'Ainzara|181a11
Flaviano Zandoli|180z000w0t
Flavio Del Barba|0j0u0s09
Flavio Fiorio|1f0g0w0r1e0p0f
Flavio Giampieretti|0m16
Flavio Pozzani|010f
Flavio Ronchi|1a0m011216
Fortunato Loddi|040j10
Fortunato Torrisi|180i0q041909
Francesco Antonio Pisicchio|0k0e0y11
Francesco Clementini|0x0o1419
Francesco Fiori|0r1419
Francesco Gazzaneo|1a080m10
Francesco La Rosa|0j1d0h0s1g
Francesco Malighetti|0l0q170y
Francesco Nocera|1f1a17
Francesco Palo|050u
Francesco Pantaleoni|081d0w1e
Francesco Patino|0i17130p
Francesco Radio|1b0m19
Giorgio Ferrara|1a080l0s1h14
Gianfranco Geromel|1619
Giampiero Grevi|0w0h0t
Franco Pezzato|0m170w0y1h19
Gian Battista Odone|0b1e
Gaetano Legnaro|1804
Gaetano Montenegro|1c0j0h0u
Gaetano Vergazzola|120y0a
Gastone Giacinti|0z17
Gastone Lenzi|1409
Gastone Rizzato|0h031h0p
Gaudenzio Trentini|0r1h
Germano Travagini|021g0c
Giacinto Goldaniga|070b
Giacomo Cosmano|0k1c17
Giacomo Del Gratta|06041610
Giacomo Ferrari|160o
Giacomo Grisa|0j1d
Giacomo Lorenzini|0q1c1202160h100s1e
Giacomo Mazzi|0m0s11
Giacomo Murelli|1a080w0d
Giacomo Paniccia|1a0q040t
Giacomo Piangerelli|1a080z0f
Giacomo Zunico|0l0j0d
Giampaolo Lampredi|0i0z0w0t
Giampaolo Lanzetti|0l0o
Giampaolo Piaceri|1f0e0b041009
Giampaolo Saurini|070l0e040w0h
Giampiero D'Angiulli|0o0t
Giampiero Scaglia|150h0u1g
Giampietro Spagnolo|0i0t
Gian Filippo Reali|071a060o0u1h
Gian Nicola Pinotti|1a170o130u09
Gian Paolo Facchinetti|1614
Gian Paolo Galuppi|0q1c161h0v
Gian Pietro Martinelli|070q0m
Gian Pietro Tagliaferri|1a08121h0c
Gianbattista Scugugia|0e0z0r11
Gianbattista Servidati|0f0v
Giancarlo Fabrello|1e0v
Giancarlo Forlani|0o0t0c
Giancarlo Fusato|0w0v
Giancarlo Magi|0i0617
Giancarlo Marini|0i0m0b04
Giancarlo Migliavacca|020u
Giancarlo Mezzalira|0e0o0t1h
Giancarlo Morelli|0b0r0a14
Giancarlo Oddi|0z3h04
Giancarlo Olivotto|1b130s
Giancarlo Pistorello|0b020o0s
Giancarlo Prato|0o0h0a09
Giancarlo Roffi|0712160r0y140p
Giovanni Meregalli|040d130t19
Giovanni Mialich|08050h0a1h09
Giovanni Pagliari|0o0r
Giovanni Palma|0x0t
Giovanni Paschetta|0i1c
Giovanni Pasolini|0m120o
Giovanni Perissinotto|030c
Giovanni Picat Re|0i0j1209
Giovanni Pirola|070q160d130s
Giovanni Quadri|180i0o0d1009
Giovanni Re|0j160a
Giovanni Simonato|0m0v
Giovanni Simonini|0i1d16
Giovanni Soncin|0q0s1e1g
Giovanni Sorce|0h0d1h
Giovanni Sperotto|0x060w1e0v
Giovanni Spinelli|180y
Giovanni Talami|0x0612160a19
Giovanni Zamperlini|1d0h0f
Giovanni Zavaglio|070x0p0f
Giuliano Gentilini|080g0x01120w0t0v
Giuliano Giovetti|0q16090f
Giuliano Giorgi|070l0m0614
Giuliano Groppi|0l0c
Giuliano Pez|1a1g
Giuliano Turatti|120w10
Giulio Cesare Spagni|160h1h0p
Giulio Sega|0k0d100f
Giancarlo Versolatto|1a0d09
Gianfelice Schiavone|0l05
Gianfranco De Bernardi|180t1h
Gianfranco De Marchi|130p
Gianfranco Ganzer|0z020w1h091g
Gianfranco Garbuglia|040c
Gianfranco Motta|0o13
Gianfranco Parlato|1f0z130t14
Gianfranco Serioli|070l0o0u1g
Gianfranco Trombini|0i0m091e
Gianfranco Zeli|180i19
Gianluca Franchini|1f1a0d0t
Gianluca Hervatin|1f160o0d1g
Gianluca Leoni|0z141e
Gianluca Nocentini|0e1511
Gianluca Presicci|0812160r10
Gianluca Righetti|0z0m0d14
Gianluca Ricci|1f0k0z0w0r
Gianluigi Maggioni|0x0o0h
Gianluigi Stefanini|0q0o1h0f
Gianluigi Valleriani|0811
Gianni Cristiani|0x0m0610
Gianni Facchinello|1d0o0r1309
Gianni Fermi|0i0x12020t0y1h
Gianni Flamigni|0l0z0j0o0d10
Gianni Grossi|160p
Gianni Marco Sansonetti|1a0i01160511
Gianni Merighi|16050s
Gianni Migliorini|0i0r0t11
Gianni Molinari|0e060d0p
Gianni Palanca|0h13
Gianni Sandri|0h030c
Gianni Sassaroli|1a1504
Gianni Tanello|120f
Gianpaolo Grudina|0e1210
Gianpaolo Incerti|0716
Giampiero Mangiarotti|161h
Gianpietro Torri|0x0y
Gianvito Geotti|0k0l0q010h0r
Gilbert Perrucconi|0h0t0s
Gilberto Bonini|0x19
Gilberto Mancini|180j0f
Gill Voria|1a1b0r1311
Gino Cossaro|1g0c
Gino Menozzi|0i0d
Giobatta Zoppelletto|0t0v
Giordano Negretti|1a0l0j
Franco Magnaghi|0k0o
Franco Marchegiani|181a15040j1310
Franco Marini|08040t
Franco Marmiroli|0x0b160d03
Franco Martinelli|160f
Franco Maselli|0h0t
Franco Mori|0q0o0w0r0a
Franco Nanni|0p0f
Franco Paleari|120h0d0c0f
Franco Panizza (calciatore)|1f0i19
Franco Panza|0j16
Franco Pavoni|0j0y
Franco Pezzullo|0412160y
Franco Raimondi|0l0d0y
Franco Rosati|130y
Franco Rosi|040j
Franco Salvadè|0b0o1g
Franco Stefanini|0q0f
Franco Tacelli|0s1h
Franco Vanzini|0k0l17150s
Franco Viviani|0b0j120p
Fulvio Fellet|0w1e0c0p
Fulvio Fonda|0b0j16
Fulvio Mosca|0o0h
Fulvio Rondini|0o0r
Fulvio Zuccheri|080z0x0t0c
Fulvio Zonch|0m02
Gabriele De Toni|0e030f
Gabriele Guizzo|1f130s140p
Gabriele Matricciani|160u
Gabriele Messina|070k0l1c17160h0y
Gabriele Piampiani|0l0m0b0o0v
Gabriele Podavini|0l0b0411
Gabriele Ratti|0k0q1019
Gabriele Savino|0l041e0v
Gabriele Valentini|0z120u0f
Gabriele Zagati|0z0g111h
Gaetano Gaeta|0k1c160y
Gaetano Lo Nero|1a0h130y
Giorgio De Giorgis|0l0x0a1g0c
Giorgio De Rossi|070h0u
Giorgio Enzo|18070j09
Giorgio Gambin|0m0u111h
Giorgio Gennari|0806160w
Giorgio Girol|0i0q
Giorgio La Vista|180k0r1311
Giorgio Majoli|0g17050f
Giorgio Michelotti|0i0q0v
Giorgio Mognon|0q0b100t1e
Giorgio Odling|17010s0c
Giorgio Papais|0o0u1g0c
Giorgio Pellegrini|101g
Giorgio Redeghieri|1a170d0r0u0a1h0v
Giorgio Taormina|0h0y
Giorgio Valentinuzzi|08011e0p0f0v
Giorgio Vignando|070m0u0t09
Giorgio Visconti|080d0t
Giorgio Zoff|1f1a0j0u0y
Giovan Battista Pienti|0k0t0a
Giovanni Carlo Ferrari|1a0e040j0o130y
Giovanni Costariol|040s03
Giovanni Di Rocco|180i1c05
Giovanni Dini|1211
Giovanni Fasce|1a080q0m0b101h0p
Giovanni Ferradini|071605
Giovanni Ferraro|051h
Giovanni Francesco Pozza|1a0g100s19
Giovanni Fumagalli|1c1d0o14
Giovanni Gavazzi|0i0t
Giovanni Giuseppe Di Meglio|1c171d0o
Giovanni Grabesu|0y0a
Giovanni Ivano Guerra|0l0b0s
Giovanni Mangini|0l0214
Giovanni Marin|0i021h
Giovanni Masiello|041909
Giuseppe Longoni|0e0q0601160v
Giuseppe Orlando|1h14091g0p
Ivan Romanzini|0l0w0v
Ivanoe Nolli|1f080x140p
Ivanoe Lanzara|0y091e0p
Ivo Perissinotto|0z0h
Ivo Vetrano|1a16
Jason Rodrigues Corrêa|3a2s
Jimmy Fialdini|1f0q1c1510
José Curti|3q0w380a091g
José Giarrizzo|3q0h
Juan Carlos Guzmán|3q38
Juan Turchi|0i0r14
Karl Stöcker|0b09
Kurt Lies|0b02
Lauro Pomaro|1h1g
Guglielmo Ferrante|1a17
Guido Del Grosso|1f0e000o
Guido Di Deo|1b150y19
Guido Di Fabio|0d130u11
Guido Postiglione|0k050h0f
Guido Visco Gilardi|0k0o0f
Harold Swift|0b09
Hubert Pircher|18070h
Hugo Rubini|1f0014
Ignazio Gnoffo|0h0s0v
Innocente Meroi|0i0d0a0c
Italo Del Negro|1g0c
Italo Mazzero|091g
Italo Schiavi|181a0s
Ivan Del Prato|0710
Ivan Firotto|180q0b1h
Ivan Gamberini|080l14
Giuseppe Malavasi|080j10
Giuseppe Manarin|0q0w0t14
Giuseppe Marino|0i01160v
Giuseppe Marozzi|180q1g
Giuseppe Mascheroni|1g0v
Giuseppe Maschi|080g
Giuseppe Matassoni|0l0z0f
Giuseppe Moschioni|0l0q17
Giuseppe Novellino|0m061h
Giuseppe Pomati|080h0d0u
Giuseppe Porrino|0x110f
Giuseppe Pregnolato|1f1h14
Giuseppe Radaelli|0q02
Giuseppe Romano|0i0q1d0h1g
Giuseppe Salerno|0e1d
Giuseppe Santamato|0k17
Giuseppe Santonico|071a04120s
Giuseppe Spezzani|160n
Giuseppe Trinchero|0q17040o0s0a
Giuseppe Unere|1f0i120u09
Giuseppe Valsecchi|070r0y1g
Giuseppe Zandonà|1a0e0o0y
Giusto Lodi|0l0b120v
Glauco Cozzi|040f
Glauco Gilardoni|0l0b0j050w
Graziano De Luca|0k0j1119
Graziano Gori|0z021h140v
Graziano Mazzoni|1a0x1211
Graziano Piagnerelli|1f0z170h130v
Gregorio Mauro|1b17
Gualtiero Grandini|171g
Giuseppe Corti|0b04020o0d0c
Giuseppe Cosma|060w100f0v
Giuseppe D'Avino|0m040y
Giuseppe De Gradi|0q0x0r0u1h0v
Giuseppe De Martino|1f0k0l0m13
Giuseppe Del Zotto|0w0c0f
Giuseppe Di Bari|171e
Giuseppe Donatelli|130y19
Giuseppe Erba|090v
Giuseppe Ferazzoli|1a0q130u19
Giuseppe Formica|0l0b0v
Giuseppe Fornaciari|1a171h
Giuseppe Fusi|0m170w
Giuseppe Gaggiotti|0l0i0b0116050u
Giuseppe Giavardi|0q011e
Giuseppe Giorgino|0k0l0j
Giuseppe Guerini|170h0a
Giuseppe Ingrosso|0k0z170y
Giuseppe Lorenzetti|170412
Giuseppe Luceri|1f0j19
Marco Onorati|0i03
Marco Piovanelli|0l0z0b040o0u0f
Marco Pullo|020h0d10
Marco Romiti|1f0y0v
Marco Rossinelli|06130a14
Marco Saltarelli|040o0r
Marco Sanna|0e0a09
Marco Serra|0j0h
Marco Sgrò|1f070q0b0o0a1119
Marco Stella|181a130u
Marco Tartari|0t1h0f
Marco Torresani|0l0x17120d09
Marcos Locatelli|0b09
Mariano Melonari|1d0o
Mariano Riva|0z0q1019090c
Mariano Sotgia|0w0d0p0v
Marino D'Aloisio|0i160w0t1419
Marino Palese|070z0q0j0c
Marino Rossetti|18010v
Mario Dalla Pietra|0j0w
Mario De Prati|0e0b010u
Mario Deotto|040t0y
Mario Faccenda|060b10
Mario Fara|0k080i0o
Mario Ferrari|0l0s0p
Mario Giacomi|130f
Mario Goretti|0e0r
Mario Grandi|0k061610
Mario Guidetti|1f0q050u0f0v
Mario La Canna|1c0s1h
Mario Lemme|1f0z160o0d130t0y0v
Mario Manera|070l0e0b0u0t
Mario Marini|0f0v
Mario Morello|18000r0a
Mario Musiello|180q160w1e
Mario Nicolini|1b0l0x
Mario Pantaleoni|0e0b1e0c
Mario Paradisi|1a0i0q0m06
Leonardo Grosso|0b160r1h09
Leonardo Surro|041211
Leonello Leoni|0z0b0f
Leopoldo Fabris|1f1712
Leto Prunecchi|0w0h0a
Lidio Maietti|0z0t1h
Lino Villa|001d
Lionello Massimelli|080f
Lionello Tulissi|1e1g0f
Livio Filiput|0k08
Livio Gardiman|0j160p
Livio Ghioni|0q020o
Livio Luppi|0m0b16090f
Livio Manzin|0k0j0w0s091e0v
Livio Maranzano|160s0y19
Livio Puccioni|0i0m01090c
Lorenzo Ferrante|1a0j120y
Lorenzo Frison|0h1309
Lorenzo Marronaro|080m040o0c
Lorenzo Mossini|0l0q0u0t
Lorenzo Piccoli|1a0b0y0f
Lorenzo Righi|0112160w0u1e
Loris Del Nevo|180e001d0r0t1h191g
Loris Lonardi|0h0f
Loris Pradella|080q0o0w0a1e0c
Luca Evangelisti|1f080j0r
Luca Giannini|1009
Luca Landonio|0w09
Luca Marcato|18120u101e
Luca Matteassi|0u140f
Luca Minopoli|181a130u
Luca Monari|1a0411
Luca Moz|1a0q0m06161e
Luca Pastine|0b09
Luca Pierotti|0r0y0n
Luca Ungari|0q0x1609
Luciano Delfino|0b190c
Luciano Facchini|1a080w0d11
Luciano Fusari|0l0b
Luciano Fusini|080z15
Luciano Giusti|060w
Luciano Limena|0i09
Luciano Loschi|071e0c
Luciano Manni|3h1109
Luciano Masiero|171h
Luciano Monticolo|02050a1g
Luciano Pacco|0y0f
Luciano Pirazzini|1f0u11
Luciano Poppi|070b020s
Luciano Rigato|0m0j0a
Luciano Scroccaro|020w0p
Luciano Speggiorin|0p0v
Luciano Testa|0y0v
Luciano Zamparo|0z0q0b0v
Luciano Zanardello|1712161e
Lucio Fasolato|0w1h
Lucio Mongardi|070w0d1h
Lucio Nobile|0q00
Luigi De Robertis|0k160h
Luigi De Rosa|0k13
Luigi Dipasquale|0l0r
Luigi Ferrero|000h13
Luigi Ganassi|0t03
Luigi Geatti|1e0c
Luigi Giandomenico|1f00160o0r0t0p
Luigi Gigante|0y0c
Luigi Gorlani|0l1e
Luigi Gozzoli|080q0r10
Luigi Imparato|0k1b020y
Luigi Mainardi|120r0a11
Luigi Manueli|070b0f
Luigi Muraro|180i0t0v
Luigi Origgi|0l0i0q
Luigi Pagliuca|1f0i0z060r141g0f
Luigi Pendibene|0h0s09
Luigi Porro|180k131g
Luigi Punziano|0k051h
Luigi Rocca|010u11
Luigi Robotti|0z1c0b160y
Luigi Saccavino|070c
Luigi Sanzone|1c16
Luigi Sardei|0k0l0h0t
Luigi Scarascia|0x16
Luigi Simoni|0u100s09
Luigi Toschi|0l120a
Luigi Trevisan|0j1e1g
Luigi Villa|0q17010w
Luigino Dal Prà|1a0y1h1g0v
Luigino Pasciullo|070m0h1g0v
Luigino Vallongo|070q0h0s14
Manlio Muccini|0k081h
Manlio Zanini|1g0v
Manlio Vigna|100a
Manuel Marcuz|1f0i0w0c
Manuel Milana|18041d1h
Manuele Guzzo|0610
Marcello Grassi|18070k0x0r1314
Marcello Neri|1f0z0r0p
Marcello Trevisan|0j05
Marco Fazzi|020s
Marco Giandebiaggi|0x0d0n0f
Marco Gori|180m0r
Marco Marocchi|0817120d0t14
Marco Masi|1f0b050u1009
Marco Mazzoli|120v
Marco Merlo|0l0x12
Marco Monza|080q1d0o
Mario Pasquina|0x0w
Mario Perego|1b060o050v
Mario Pistacchi|04160o0h0t0s
Mario Rossi|121d
Mario Russo|070j03190v
Mario Santececca|1504
Mario Sestili|0y0c
Mario Sichel|0q12
Mario Tesconi|0p0f
Mario Tomy|040t
Mario Tribuzio|1c0j0o0t
Mario Valeri|0e06040y
Mario Villa|0h0t
Mario Vivani|1816
Mario Zanon|0x0v
Mario Zimolo|0i0z0m1d1h
Martino Melis|0g0m0f
Marzio Lugnan|070j0c0p
Massimiliano De Silvestro|0i0y1h0f
Massimiliano Fanesi|1f1a0m130t191e
Massimiliano Fiondella|18060a1h14
Massimiliano Nardecchia|040o0u1409
Massimiliano Notari|0q001g
Massimiliano Pisciotta|1a0h13
Massimiliano Tangorra|1f180k1b170b0r0t1g
Massimo De Stefanis|1f040h0r
Massimo Demartis|181a0i0r13
Massimo Epifani|1713
Massimo Gallaccio|1009
Oliviero Visentin|040y
Paolo Tomasoni|0d0u1g0p
Massimo Migliorini|180619
Nello Orlandi|0k04100t
Nereo Manzardo|0i01091e0v
Nevio Favaro|060b050y0p
Nico Facciolo|0t1g
Nicola De Simone|1b06
Nicola Di Bitonto|180k0e
Nicola Di Leo|1a0r0c
Nicola Diliso|1a0e0i1c0r130s0f0v
Nicola Fusaro|0i0o
Nicola Innocentin|1f0d
Nicola Losacco|1d1g
Nicola Marangon|080l1e0p0f
Nicola Mariniello|1a0i170j13
Nicola Martini|1b100y
Nicola Novali|0x0c
Nicola Ripa|1b0617
Nicola Zanone|0m00160r130a0c0v
Nicolò Sciacca|170t0p
Nunzio Falco|12020t
Oliviero Di Stefano|0m0h
Olmes Neri|15160d0t0s
Onofrio Loseto|0k0x0m13
Orano Rolfo|0l00
Oreste Didonè|180q0n
Oreste Roccasecca|0r03
Oriano Grop|080l0b131h0v
Orlando Rozzoni|070i06041h190c
Oscar Lesca|0e0w0p
Oscar Magoni|1f07080b051g
Oscar Tacchi|1f1a0b0j140v
Osvaldo Mancini|181b
Osvaldo Motto|0o14
Osvaldo Riva|0z1h
Pellegrino Valente|1a17050a0f
Pier Antonio Torroni|160r0n14
Pier Giovanni Rutzittu|0x0b0j0o0r
Pier Giuseppe Mosti|0i170b13
Pier Luigi Del Bene|0x050y0c
Pier Luigi Giani|0l0q1h
Pier Luigi Masoni|180m0414
Pier Luigi Meciani|1f101119
Pier Luigi Nicoli|0l0i0g170w0c
Pierluigi Lambrugo|080q
Piero Ferri|0o0h0u0t
Piero Fraccapani|1a0i020w0y
Piero Golin|0e050w
Piero Lenzi|0m061712100p
Piero Merlo|170t1h
Piero Ribechini|12100a
Pierpaolo Manservisi|0604120510
Pietro De Santis|0j0h
Mauro Facci|050y
Mauro Gibellini|080z0q0w0r1h0f
Mauro Joriatti|130t111h0f
Mauro Listanti|0z0b0u0f
Mauro Manzoni|1b04
Mauro Marmaglio|010h0f
Mauro Mayer|16191e0p
Mauro Melotti|0l161h1e
Mauro Meluso|0x17040y
Mauro Nardini|0e1216
Mauro Pasqualini|080i0z0o
Mauro Rabitti|160t0n
Mauro Rosin|0l170r100s0a19
Mauro Rufo|1f1a041h
Mauro Tuccini|12100y
Mauro Vittiglio|0r0s
Michele Menolascina|181a1b14
Michele Nicoletto|0w0v
Michele Pintauro|0q0m0h
Michele Zeoli|0i040w131g
Miguel Ángel Longo|070e00
Miloš Dobrijević|100y
Mirco Gubellini|0a1h1g
Mirco Paganelli|1f0i1h09
Moreno Morbiducci|0z0q0d0r
Moriano Tampucci|0e13
Murphy|0b10
Narciso Donzelli|1e0f
Natale Picano|0m0h19
Natalino De Rossi|0b11
Natalino Gottardo|0k0u09
Massimo Giannelli|080l
Massimo Ginelli|020t
Massimo Gregori|0i0r03
Massimo Lombardini|0g0q0x090v
Massimo Lupini|0j0r0a11
Massimo Mariotto|0q060s0c
Massimo Mauti|1c0b0r
Massimo Meani|160o0n
Massimo Melucci|180u10141g0p
Massimo Perra|0e150r13
Massimo Rovellini|0e13
Massimo Scoponi|1a1614
Massimo Venturini|1a130y0a
Matteo Santucci|130y
Matteo Superbi|0z1c0j0y1h
Maurilio Valpreda|0q0a
Maurizio Ferrarese|090v
Maurizio Gaiardi|070x0j0u0c
Maurizio Giovannelli|181a0e0i0q0b1h
Maurizio Gridelli|0k0s1109
Maurizio Grosselli|010w0u
Maurizio Laureri|0k0q010o
Maurizio Lizzani|1f1a0p
Maurizio Longobardo|0i02100s
Maurizio Lucchetti|0y0v
Maurizio Marchei|070r19
Maurizio Marin|0z040s11
Maurizio Memo|0708170w0t1h1e0v
Maurizio Miranda|170h
Maurizio Montesi|1a04
Maurizio Moscatelli|1f0z040u14
Maurizio Orlandi|1f0z0j0a
Maurizio Raggi|0s0319
Maurizio Raise|0i0j
Maurizio Restelli|0e06050w0t0v
Maurizio Ronco|0o0h
Maurizio Rossi|071a0813
Maurizio Vincioni|1f12160s03
Mauro Della Bianchina|0b0u100y
Mauro Della Martira|06040r
Nello Cusin|080l0q04131e
Mauro Di Cicco|0h131h
Ottavio Palladini|130v
Pacifico Cuman|0105
Pantaleo De Gennaro|0i050y14
Paolo Crucitti|1c1d0s19
Paolo Dall'Oro|0i0r0y19
Paolo De Giovanni|170b0s
Paolo Di Sarno|0l0419091e0c
Paolo Doni|0b0u1h
Paolo Doto|191g
Paolo Ferrari|0w1e0c
Paolo Ferro|1f13
Paolo Franceschelli|1b0g000d0y
Paolo Garzelli|0k1712
Paolo Lazzotti|0706171h
Paolo Lombardo|1202160s
Paolo Manfredini|0u0t
Paolo Marcora|0k09
Paolo Mariani|0l0b161g0v
Paolo Martelli|0z0609
Paolo Mazzeni|0816190v
Paolo Miano|0b050w130c
Paolo Misuri|0619
Paolo Morosi|060w0h0t
Paolo Mozzini|0q0x0t
Paolo Perugi|060o0t
Paolo Petitti|0r03
Paolo Piras|1c0j1d0h0s1h
Paolo Pochesci|180419
Paolo Ramora|0q0b0y
Paolo Rosi|06160a190v
Paolo Sacchetti|1808160t0y0n
Paolo Sciaccaluga|1c0a110f
Paolo Tusino|0j1d0t0y
Paolo Tuttino|1a160u100a0c
Paolo Vaini|0l10
Pasquale De Vincenzo|1701120s14
Pasquale Di Giovanni|1704
Pasquale Fanesi|0l0z170w0c
Pasquale Iachini|0l0q060b1g
Pasquale Logarzo|1d0o0r100y1h
Pasquale Logiudice|1c0h11
Pasquale Loseto|0k0j13
Pasquale Minuti|181a1011
Pasquale Sensibile|0q1g
Pasquale Suppa|0w0h0r130u
Pasquale Traini|0z0r13
Roberto Ranghino|190f
Rubens Merighi|041609
Rolando Marchetti|1119
Renato Gelio|0l0i0x011g
Renato Luchitta|080z1c1h19
Renato Luosi|0q0w0h0d0f
Renato Martini|0l0h0d0t0a
Renato Miele|0i04101h
Renato Mola|0l17120u0v
Renato Piccoli|1a0d0t111e0f
Renato Rambaldelli|0i0q09
Renato Sali|07080l170s
Renato Spurio|1f040o
Renato Toso|1g0c
Renato Valenti|1g0c
Renzo Biondani|17020y
Renzo Fantazzi|0i0z0x0t
Renzo Selmo|1a0b0f
Renzo Tasso|180q010w0r
Renzo Venturi|06030v
Riccardo Fimognari|0z100s1h09
Riccardo Gissi|0t191e1g
Riccardo Mascheroni|0b05
Riccardo Pasqualetto|0w1g
Riccardo Rovinelli|0t19
Riki Di Bin|0i12160d0u09
Rinaldo Olivieri|07041h1g
Rinaldo Piraccini|170416
Rinaldo Seri|0l0b
Rinaldo Settembrino|0w0y
Rino Di Fraia|040u14
Rino Gandini|0d0u1g0f
Rino Gritti|1a040u19
Robert Forte|0h0r1h
Roberto Corti|180e0c
Roberto De Petri|0e0w0s0v
Roberto Di Nicola|0q0d0r0u1e
Roberto Dore|0e0d190p
Roberto Fogli|090p
Pietro Fiorindi|0i17010r0f
Pietro Fontana|0419
Pietro Gonella|0b14
Pietro Parente|1f0k0q0b0j120t090p
Pietro Pittofrati|0l0q0u
Pietro Podestà|0i0a
Pietro Torrini|0l06
Pietro Zaini|1816
Primo Germano|1f0219
Primo Luigi Galasi|0a11
Primo Maragliulo|0l0j0o14
Raffaele Costantino|1f1a0j10
Raffaele Di Risio|1a0y1g
Raffaele Paolino|0e01160p
Raffaele Quaranta|0k1c10
Raffaele Schicchi|181a0d
Raffaello Vernacchia|070z0m0612161909
Raffaello Vescovi|0l0e10
Remo Lancioni|090v
Remo Morelli|0e0i0d1h
Renato Damonti|0l0u
Roberto Franzon|0l0m0r
Renato Dini|0y1h0f
Renato Faloppa|0m020v
Roberto Galletti|0x06160w0r
Roberto Gasparroni|0d10
Roberto Gori|0412
Roberto Incontri|12020o19
Roberto Leschio|0e13
Roberto Manganotto|040o0c
Roberto Marconcini|180o0r100y1h14
Roberto Miggiano|1a0m0j0y
Roberto Musso|061e
Roberto Parlanti|06160d0t0p
Roberto Pidone|0i1710
Roberto Prini|080a1h
Roberto Putelli|160w111h
Roberto Renzi|0q020w0h0y1h19
Roberto Rolla|17101h1419
Roberto Romei|130a
Roberto Rossi|0z1h0p
Roberto Serone|0e2l0r09
Roberto Simonetta|0b0w0u111g
Roberto Spollon|0g0o0p
Roberto Stefanello|160t0v
Roberto Tombolato|0z0w
Roberto Vichi|0q0u03
Rocco Cotroneo|0z0m160o0h130s
Rocco De Marco|1a1b17120d0s0a
Rocco Fotia|050a
Rocco Pagano|1f000r130c
Rolando Vicovaro|150h0f
Romano Donzelli|0d0t
Romano Di Bari|0l030f
Romano Farinelli|0k0z090p
Romano Forin|1c0w
Romano Grassi|0q0o
Romano Guido Nimis|0z12020w0r0s
Romano Taccola|0l06120o1h1g
Rosario Sasso|0k170s
Rosolo Vailati|1a0h1g
Rubens Pasino|181c00160o05100s
Ruggero Radice|1a0q0x0o0u111h
Salam Dené|06040w0y
Salvador Calvanese|070i0b00
Salvatore Cascella|1b121h09
Salvatore Di Somma|1a0j13
Salvatore Guastella|0k14
Salvatore Martire|0513
Salvatore Soviero|1a1c0b0r0s0y0p
Salvatore Tarantino|0h0p
Sandro Crivelli|100t1909
Sandro Crispino|0j19
Sandro Danelutti|0k0h0t1g0c
Sandro Joan|04100y0f
Sandro Medolago|0701
Sandro Tiberi|070e03110v
Sandro Vignini|06160t0y11
Sante Crepaldi|060u
Santino Maestri|0l0o0h13100a
Santo Perrotta|120y14
Sauro Fracassa|1f0m0b0u
Sauro Frutti|080x160t
Sauro Massi|1b0w0r131h
Sauro Petrini|1a0z0a
Savino Mosca|0j0r
Sergio Facchi|1b0l
Sergio Geminiani|0l0z1d0s
Sergio Giovannone|1a0y1h
Sergio Lancini|0816111h0p
Sergio Notarnicola|17040u09
Sergio Osterman|0b0o0v
Sergio Paolinelli|0l0x0h1h
Sergio Pensotti|071011
Sergio Pini|060v
Sergio Pison|180e0w1g
Sergio Quoiani|0i1d
Sergio Rodaro|040y0c
Sergio Rossetti|0l0i0b
Sergio Santelli|0e0j03091g
Sergio Sega|1h1e0f
Sergio Taddei|1a13090f
Sergio Tenente|180q02031g
Sergio Verderi|0b0d
Sergio Vezzoso|180a14
Sergio Vriz|0c0f
Sileno Passalacqua|060r0t19
Silvano Flaborea|0q0t0f
Silvano Gelli|061h190v
Silvano Mencacci|1h0p
Silvano Pivotto|040r
Silvano Toncelli|0i0b
Silvano Vincenzi|0d090p
Silvio Franchi|1d03
Silvio Giusti|1f0g0q110p
Silvio Gori|0m1019
Silvio Picci|0i10091g
Silvio Smersy|0q010w0d0t
Silvio Vittorio Giampietro|0b120w0h13
Silvio Zanon|1f0i0x0t
Simone Erba|0x0j120o
Simone Veronese|0e01120s
Siro D'Alessandro|1b0e051310
Stefano Marcucci|180j020r
Stefano Mariani|0l120w0d1109
Vittorio Zanetti (calciatore)|0z160d
Vincenzo Riccio|1a1b11
Vincenzo Mirra|0m0411
Vincenzo Onorato|1d0s
Vincenzo Pandullo|180q0m1h
Vincenzo Proietti Farinelli|0403
Vincenzo Reverchon|0e0a
Vincenzo Rigamonti|0q0o09
Vincenzo Rodia|181b0y19
Vincenzo Tavarilli|070k0l1716
Vincenzo Zucchini|181a0604130y0v
Vinicio Sabbatini|0k0q10
Visconti Follador|0413
Vitaliano Temellin|0j13
Vito Florio|040s
Vito Graziani|0l0e0w0r100t19
Vito Lasalandra|0q120t0c
Vito Petruzzelli|0k1712
Vito Sante Miolli|0e090p
Vittorino Mantovani|021e1g
Vittorio Cozzella|0l0z05130y191e
Vittorio Marini|0x1h09
Vittorio Masci|160h0y
Vittorio Pinciarelli|180z0m130s
Vittorio Schifilliti|1f0i
Vittorio Spimi|0k0z
Walter Ciappi|0z1014
Walter Dondoni|180i010j120o0w0d0r
Walter Forante|0a14
Walter Frisoni|0l0w0t
Walter Grezzani|0j191e0f
Walter Mirabelli|180q0x0p
Walter Mirabelli|0j09
Walter Monaco|0j0p
Walter Viganò|0x0112100y
Willi Pittana|0i0c0p0v
Zelico Petrovic|0i0v
Zino Zani|12160s
Georges Taberner|2i2j
Atila Varga|000a
Spartaco Donati|0y0f
Stefano Dadina|0z0s
Stefano Daniel|0m061d0t11
Stefano De Agostini|070q0x050w0t0c0p
Stefano Ferretti|1f0m04131h
Stefano Fontana|1f18020u
Stefano Ghirardello|1a0g0q0x0b11140p0f
Stefano Malacarne|040y
Stefano Melchiori|040j160t
Stefano Mobili|180e161011
Stefano Polesel|0w0p0f
Stefano Quattrini|1d0u
Stefano Rebonato|0x06131e0f
Stefano Strappa|1a0h1g0c
Stefano Trevisanello|1a0o0w130t0p0f
Stefano Trinchera|1c0j
Stelio Darin|020d0c
Tiziano Manfrin|0b01020r1h
Davide Monteleone|0w0h
Tiziano De Patre|1f070e0j0o130p
Tiziano Stevan|0u0y0c
Tomaso Tatti|0k0r1h14
Tommaso Napoli|0i17
Tullio Tinti|08170y
Ubaldo Spanio|0i0a0p
Ugo Gregorin|0m060v
Ugo Napolitano|050s
Ulderico Sacchella|0k0l1c3h0j0o0h
Umberto Depetrini|0k1219090f
Umberto Meggiolaro|0t1g
Umberto Ratti|0l0b
Umberto Strucchi|0i160t
Valentino Leonarduzzi|061e1g0c0v
Valeriano Fiorin|0z170b0h0d11090p
Valeriano Prestanti|0i060j130v
Valerio Gazzani|0j0r19
Valerio Mazzucato|0q120n1h140p
Vanni Moscon|0u0t0y
Vanni Pessotto|0x0t14
Vasco Dugini|1f0z0j0r
Vieri Magli|0m060b0r
Viero Vignoli|1a0e160t03
Vincenzo Damiano|1c1605
Vincenzo Di Giovanni|0b1g
Vincenzo Di Mauro|050t
Vincenzo Esposito|1f1a0e0i0z0o0d0f
Vincenzo Fusco|1a0y
Vincenzo Lamia Caputo|0x0w0h1h
Vincenzo Laveneziana|170h
Vincenzo Marino|0e0i0j12050y
Vincenzo Matrone|0x06170y
Vincenzo Mazzeo|0l0e0j0o0w0r130f
Alessandro Pin|0l0j
Andreas Winkler|272c
Giulio Camarlinghi|0612
Michele Moro|0e12
Rosario Aquino|0412
Abramo Pagani|1813
Pío Alonso|1k1s
Luca Battistelli|1813
Giovanni Bodini|0l121e
Ezio Bettini|0l0q
Giordano Bellei|160d13
Massimo Mattolini|0i0617050w0r
Antonio Elia Acerbis|0k040o130c0f
Ferruccio Achilli|0k010j
Cristian Adami|091e0p0v
Luciano Adami|0l0u
Romano Agostinelli|0l160a
Alfiero Agostinelli|1f1c
Mauro Agretti|0m0d0r0t1119
Gesualdo Albanese|1a160t0v
Giuseppe Alberga|0k1d
Renzo Aldi|180z0m011d051114
Salvatore Alfieri|1f1813
Mario Alfieri|0m10
Roberto Aliboni|0l0z120h19
Sebastiano Alicata|0i0h
Fabio Alteri|0z1c1213
Ermanno Alloni|0x0103
Simone Altobelli|1f0j160h19
Marco Ambrogioni|0z0b0r0y
Carmine Amato|1a0h
Willie Ferguson|2w1u
Adalberto Melo de Oliveira Júnior|3c3a
Bruno Bacchetta|0b020r
Alessandro Ambrosi|1f0i1c0o10
Paolo Ammoniaci|0z040h
Luigi Amicarelli|050y0p0f
Giuseppe Anaclerio|1f1a08150b160w100t1h14
Roberto Andreoli|0m0d0y
Luigi Angelini|020t
Giuseppe Angelini|0z0w11
Giuliano Andreuzza|0b040w0d1319
Mario Ansaldi|0z0m16
Giuseppe Antonaccio|060w0h13
Bruno Antoniazzi|1h0f
Mauro Antonioli|0g0q
Pasquale Apa|0i131h
Silvestro Baldacci|0r0p
Igino Balestra|0j1211
Roberto Balestri|1210
Christian Araboni|0t0y1g
Antonio Arcadio|1a0m050r0y1119
Roberto Arco|0b14
Osvaldo Arecco|0x130a
Enrico Arienti|0w0s
Luciano Aristei|080l121h19
Michele Armenise|0k0z1310
Pietro Armenise|0k170s0p
Salvatore Armidoro|1f05
Domenico Arnuzzo|0t0a
Alfredo Arrigoni|0u0a
Sossio Aruta|181b171513
Fabio Aselli|0z0q0d0t0a
Giovanni Asnicar|0k0u1h1419
Pietro Assennato|07170h1h
Vincenzo Attrice|0r0u0s11
Pierangelo Avanzi|0l0x
Carlo Azzali|120d0r
Claudio Azzali|06120h0d1h0p
Claudio Azzali|080e0x120u10
Marco Babini|0l0o
Eros Baccalini|0k14
Alcide Baccari|0k0c
Dino Baccheretti|0e0q
Bruno Bacchetti|1h1g
Mauro Bacchin|180l0617020w1e
Pietro Bacchini|0x0y0p
Roberto Bacci|0q0416090f
Michele Bacis|071a0x060b0o1g
Alessio Badari|0e160o0d0t0p
Camillo Baffi|0l0x0y
Sergio Bagatti|010t0c0v
Cristian Baglieri|1f170j050w
Carmelo Bagnato|0k060j0y19
Giuseppe Bagnato|0j0s1g
Peter Timko|3a39
Gustav Dowtas|252x
Jorge Luís Matheus de Almeida|3c3a
Marcelo Passos|3a39
Mazinho Loyola|3c3b
Ben Klefisch|292f
Shu'aib Kabir|1j27
Kadir Lobo|2e3d
Stefano Guerra|0t0v
Isaac Olusola Akindutire|1w05
Sunday Olayemi|1w1v
Ibrahim Oreagba|1w05
Francesco Bertolotti|160d
Emanuele Politti|160c0f
Marco Giannitti|18150r
Enzo Bravi|0e12050h
Antonino Calascibetta|0h0t
Italo Biagi|0k06
Denis Boshnjaku|0403
Roberto Cau|0k0q151d0o
Marco Cerioni|1f08
Roberto Furlan|020d
Nicola Canzian|07161h
Roberto Taurino|0r0p
Stefano Bianciardi|1b09
Emilio Zangara|170h0y
Giorgio Zamuner|0q0m160t1h1g0v
Giancarlo Bardelli|0s09
Piero Bianco|170d0y
Raffaele Solimeno|1g0p
Silvio Bertani|0z03
Angelo Maccagni|0k0j
Angelo Tasca|0i0h
Antonio Favaro|0q0b120w11
Andrea Menghini|1209
Cristian Mauro|0s1h0c
Cristiano Di Loreto|1504
Daniel García Duque|0r1l
Francesco Nieto|0u14
Georgean Bordeanu|151d
Gianluca Zattarin|0g0w101g
Franco Tripodi|04130s
Gabriele Scandurra|1a0i0r19
Laurent Sanda|1f0b
Italo Rui|0h0t
Marco Vendrame|1f061e
Luca Pinton|1d160d111e1g
Nevio Varglien|180l0x091g
Mauro Roberto|0n0f
Saul Santarelli|0i0z1d1314090v
Stefano Mercuri|1c0w09
Francesco Campolattano|0g0q
Bruno Lombardi|0e12
Sabastian Abreu|3a1m
Andrey Santos Mayr|3a3b
Giuseppe Anastasi|170j0f
Michele Andrisani|0k0h10
Franco Audisio|0z09
Giuseppe Avagliano|0q0416
Salvadore Bacci|0l0j1h1e
Matteo Baiocchi|1711`
};
