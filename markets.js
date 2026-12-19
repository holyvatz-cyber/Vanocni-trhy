/* ---------- Data ----------
   Dates are approximate for season 2026/27 (based on usual patterns). Always verify with the organizer. */
window.MARKETS = [
  // Česko
  {n:"Staroměstské náměstí",c:"Praha",cc:"CZ",lat:50.0875,lng:14.4213,f:"2026-11-28",t:"2027-01-06",h:"10:00–22:00",d:"Nejslavnější pražské trhy s velkým vánočním stromem před Týnským chrámem, pódiem s programem a výhledem na orloj."},
  {n:"Václavské náměstí",c:"Praha",cc:"CZ",lat:50.0814,lng:14.4280,f:"2026-11-28",t:"2027-01-06",h:"10:00–22:00",d:"Dlouhá řada stánků v dolní části náměstí. Trdelníky, klobásy, svařák a řemeslné suvenýry."},
  {n:"Náměstí Míru",c:"Praha",cc:"CZ",lat:50.0755,lng:14.4372,f:"2026-11-28",t:"2026-12-24",h:"10:00–21:00",d:"Komornější trhy před kostelem sv. Ludmily, oblíbené u místních. Hodně ručních výrobků."},
  {n:"Pražský hrad",c:"Praha",cc:"CZ",lat:50.0904,lng:14.4004,f:"2026-11-28",t:"2027-01-06",h:"10:00–19:00",d:"Stánky na nádvoří u katedrály sv. Víta. Dobré spojit s procházkou Hradčany."},
  {n:"Náměstí Jiřího z Poděbrad",c:"Praha",cc:"CZ",lat:50.0779,lng:14.4500,f:"2026-11-28",t:"2026-12-24",h:"10:00–21:00",d:"Sousedské trhy na Vinohradech s farmářskými dobrotami a punčem."},
  {n:"Náměstí Svobody",c:"Brno",cc:"CZ",lat:49.1951,lng:16.6083,f:"2026-11-20",t:"2026-12-23",h:"10:00–22:00",d:"Hlavní brněnské trhy s velkým stromem a kulturním programem. Jsou jedny z nejživějších v ČR."},
  {n:"Zelný trh",c:"Brno",cc:"CZ",lat:49.1925,lng:16.6081,f:"2026-11-20",t:"2026-12-23",h:"10:00–21:00",d:"Betlém, pohádkový program pro děti a ochutnávky moravských vín."},
  {n:"Moravské náměstí",c:"Brno",cc:"CZ",lat:49.1985,lng:16.6085,f:"2026-11-20",t:"2026-12-23",h:"10:00–21:00",d:"Kluziště a gastro stánky. Dobrá volba pro rodiny."},
  {n:"Masarykovo náměstí",c:"Ostrava",cc:"CZ",lat:49.8357,lng:18.2925,f:"2026-11-20",t:"2026-12-23",h:"10:00–22:00",d:"Velký strom, pódium s koncerty a řemeslný jarmark v centru Ostravy."},
  {n:"Horní a Dolní náměstí",c:"Olomouc",cc:"CZ",lat:49.5938,lng:17.2509,f:"2026-11-20",t:"2026-12-23",h:"10:00–21:00",d:"Trhy kolem morového sloupu (UNESCO), vyhlídkové kolo a kluziště."},
  {n:"Náměstí Republiky",c:"Plzeň",cc:"CZ",lat:49.7477,lng:13.3776,f:"2026-11-27",t:"2026-12-23",h:"10:00–21:00",d:"Trhy pod katedrálou sv. Bartoloměje s kluzištěm a betlémem."},
  {n:"Náměstí Přemysla Otakara II.",c:"České Budějovice",cc:"CZ",lat:48.9745,lng:14.4743,f:"2026-11-27",t:"2026-12-23",h:"10:00–21:00",d:"Na jednom z největších náměstí v Evropě. Velký strom a pódium."},
  {n:"Advent v Krumlově",c:"Český Krumlov",cc:"CZ",lat:48.8109,lng:14.3152,f:"2026-11-27",t:"2027-01-06",h:"10:00–19:00",d:"Pohádková atmosféra historického města pod zámkem. Živý betlém a koncerty."},
  {n:"Masarykovo náměstí",c:"Hradec Králové",cc:"CZ",lat:50.2096,lng:15.8323,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Vánoční trhy a program v centru Hradce."},
  {n:"Pernštýnské náměstí",c:"Pardubice",cc:"CZ",lat:50.0383,lng:15.7787,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Pernštýnské náměstí s Zelenou bránou. Perníky a pardubické dobroty."},
  {n:"Náměstí Dr. E. Beneše",c:"Liberec",cc:"CZ",lat:50.7697,lng:15.0583,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Trhy před novorenesanční radnicí, sklářské a bižuterní ozdoby z Jizerských hor."},
  {n:"Lidické náměstí",c:"Ústí nad Labem",cc:"CZ",lat:50.6606,lng:14.0323,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Městské vánoční trhy s doprovodným programem."},
  {n:"Vánoční trhy v Dvořákových sadech",c:"Karlovy Vary",cc:"CZ",lat:50.2262,lng:12.8794,f:"2026-11-27",t:"2027-01-04",h:"10:00–20:00",d:"Trhy v lázeňském prostředí, karlovarské oplatky a Becherovka."},
  {n:"Masarykovo náměstí",c:"Jihlava",cc:"CZ",lat:49.3961,lng:15.5912,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Vánoční jarmark na jednom z největších náměstí v ČR."},
  {n:"Náměstí Míru",c:"Zlín",cc:"CZ",lat:49.2266,lng:17.6670,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Zlínské vánoční trhy s valašskými specialitami."},
  {n:"Advent v Telči",c:"Telč",cc:"CZ",lat:49.1842,lng:15.4528,f:"2026-11-28",t:"2026-12-20",h:"10:00–18:00",d:"Malebné renesanční náměstí (UNESCO). Komorní a velmi fotogenické."},
  {n:"Palackého náměstí",c:"Kutná Hora",cc:"CZ",lat:49.9488,lng:15.2681,f:"2026-11-28",t:"2026-12-23",h:"10:00–19:00",d:"Stříbrné město a vánoční trhy, které jde spojit s návštěvou chrámu sv. Barbory."},
  {n:"Žižkovo náměstí",c:"Tábor",cc:"CZ",lat:49.4136,lng:14.6577,f:"2026-11-28",t:"2026-12-23",h:"10:00–19:00",d:"Husitské město, vánoční trhy a program na historickém náměstí."},
  {n:"Velké náměstí",c:"Kroměříž",cc:"CZ",lat:49.2980,lng:17.3933,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Trhy pod arcibiskupským zámkem."},
  {n:"Masarykovo náměstí",c:"Třeboň",cc:"CZ",lat:49.0037,lng:14.7700,f:"2026-11-28",t:"2026-12-23",h:"10:00–18:00",d:"Jihočeské vánoční trhy s rybími specialitami a výprodejem kaprů."},
  {n:"Smetanovo náměstí",c:"Litomyšl",cc:"CZ",lat:49.8700,lng:16.3125,f:"2026-11-28",t:"2026-12-20",h:"10:00–18:00",d:"Zámecké město UNESCO a podloubí plná stánků."},
  {n:"Advent v Mikulově",c:"Mikulov",cc:"CZ",lat:48.8056,lng:16.6378,f:"2026-11-28",t:"2026-12-20",h:"10:00–19:00",d:"Vánoční trhy pod zámkem a ochutnávky pálavských vín."},
  {n:"Masarykovo náměstí",c:"Znojmo",cc:"CZ",lat:48.8555,lng:16.0488,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Znojemské vánoční trhy, burčák vystřídá svařené víno."},
  {n:"Horní náměstí",c:"Opava",cc:"CZ",lat:49.9381,lng:17.9024,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Slezské vánoční trhy kolem Hlásky."},
  // Německo
  {n:"Striezelmarkt",c:"Drážďany",cc:"DE",lat:51.0503,lng:13.7380,f:"2026-11-25",t:"2026-12-24",h:"10:00–21:00",d:"Nejstarší doložený vánoční trh v Německu (1434). Obří pyramida a drážďanská štola."},
  {n:"Weihnachtsmarkt",c:"Lipsko",cc:"DE",lat:51.3397,lng:12.3750,f:"2026-11-24",t:"2026-12-23",h:"10:00–21:00",d:"Přes 250 stánků v historickém centru, finská vesnička a středověký trh."},
  {n:"Christkindlesmarkt",c:"Norimberk",cc:"DE",lat:49.4539,lng:11.0775,f:"2026-11-27",t:"2026-12-24",h:"10:00–21:00",d:"Světoznámý trh na Hauptmarktu. Perníky Lebkuchen, klobásky a figurky ze sušených švestek."},
  {n:"Christkindlmarkt Marienplatz",c:"Mnichov",cc:"DE",lat:48.1374,lng:11.5755,f:"2026-11-23",t:"2026-12-24",h:"10:00–21:00",d:"Hlavní mnichovský trh před radnicí, denně koncerty z balkonu radnice."},
  {n:"Christkindlmarkt Neupfarrplatz",c:"Řezno",cc:"DE",lat:49.0186,lng:12.0965,f:"2026-11-23",t:"2026-12-23",h:"10:00–20:30",d:"Tradiční trh v centru Řezna."},
  {n:"Romantischer Weihnachtsmarkt Schloss Thurn und Taxis",c:"Řezno",cc:"DE",lat:49.0156,lng:12.0950,f:"2026-11-20",t:"2026-12-23",h:"11:00–22:00",d:"Romantický trh na zámeckých nádvořích, vstup je placený. Ohňové koše a řemesla."},
  {n:"Christkindlmarkt am Domplatz",c:"Pasov",cc:"DE",lat:48.5745,lng:13.4652,f:"2026-11-20",t:"2026-12-24",h:"10:00–20:00",d:"Trh pod dómem sv. Štěpána, blízko českých hranic."},
  {n:"Weihnachtszauber Gendarmenmarkt",c:"Berlín",cc:"DE",lat:52.5136,lng:13.3925,f:"2026-11-23",t:"2026-12-31",h:"12:00–22:00",d:"Elegantní trh mezi dvěma dómy, s kulturním programem."},
  {n:"Weihnachtsmarkt Schloss Charlottenburg",c:"Berlín",cc:"DE",lat:52.5208,lng:13.2957,f:"2026-11-23",t:"2026-12-26",h:"12:00–22:00",d:"Trh před barokním zámkem. Večer je zámek nasvícený."},
  {n:"Weihnachtsmarkt Domplatz",c:"Erfurt",cc:"DE",lat:50.9758,lng:11.0236,f:"2026-11-24",t:"2026-12-22",h:"10:00–21:00",d:"Trh pod katedrálou s velkou pyramidou a betlémem v životní velikosti."},
  {n:"Weihnachtsmarkt Maxplatz",c:"Bamberk",cc:"DE",lat:49.8935,lng:10.8870,f:"2026-11-23",t:"2026-12-23",h:"10:00–20:30",d:"Franský trh v městě UNESCO a bamberská stezka betlémů."},
  {n:"Reiterlesmarkt",c:"Rothenburg ob der Tauber",cc:"DE",lat:49.3772,lng:10.1789,f:"2026-11-27",t:"2026-12-23",h:"11:00–19:30",d:"Středověké hradbami obehnané městečko, sněhové koule (Schneeballen)."},
  {n:"Weihnachtsmarkt",c:"Annaberg-Buchholz",cc:"DE",lat:50.5793,lng:13.0036,f:"2026-11-27",t:"2026-12-23",h:"11:00–20:00",d:"Krušnohorská tradice: pyramidy, hornické průvody a dřevěné figurky."},
  {n:"Weihnachtsmarkt",c:"Seiffen",cc:"DE",lat:50.6475,lng:13.4530,f:"2026-11-27",t:"2026-12-23",h:"10:00–19:00",d:"Vesnice hraček v Krušných horách. Louskáčci a svíčkové pyramidy přímo od výrobců."},
  {n:"Christmarkt",c:"Freiberg",cc:"DE",lat:50.9170,lng:13.3417,f:"2026-11-26",t:"2026-12-23",h:"10:00–20:00",d:"Hornické město a velká pyramida na Obermarktu."},
  {n:"Wenzelsmarkt",c:"Budyšín",cc:"DE",lat:51.1814,lng:14.4244,f:"2026-11-26",t:"2026-12-23",h:"10:00–20:00",d:"Jeden z nejstarších trhů v Sasku, s lužickosrbskými tradicemi a malovanými kraslicemi."},
  {n:"Schlesischer Christkindelmarkt",c:"Zhořelec",cc:"DE",lat:51.1554,lng:14.9877,f:"2026-11-27",t:"2026-12-20",h:"11:00–20:00",d:"Slezský trh na Untermarktu, přes most se dá přejít do polského Zgorzelce."},
  {n:"Weihnachtsmarkt",c:"Chemnitz",cc:"DE",lat:50.8322,lng:12.9200,f:"2026-11-26",t:"2026-12-23",h:"10:00–20:00",d:"Krušnohorský trh s jednou z největších pyramid, Chemnitz je Evropským hlavním městem kultury 2025."},
  {n:"Christkindlesmarkt",c:"Augsburg",cc:"DE",lat:48.3690,lng:10.8980,f:"2026-11-23",t:"2026-12-24",h:"10:00–20:30",d:"Trh před renesanční radnicí. Andělé v oknech radnice zpívají."},
  {n:"Weihnachtsmarkt",c:"Würzburg",cc:"DE",lat:49.7944,lng:9.9294,f:"2026-11-27",t:"2026-12-23",h:"10:00–20:00",d:"Kolem Marienkapelle. Franské víno a Glühwein."},
  {n:"Stuttgarter Weihnachtsmarkt",c:"Stuttgart",cc:"DE",lat:48.7758,lng:9.1829,f:"2026-11-25",t:"2026-12-23",h:"10:00–21:00",d:"Jeden z největších trhů v Evropě, stánky s bohatě zdobenými střechami."},
  {n:"Weihnachtsmarkt am Römerberg",c:"Frankfurt n. M.",cc:"DE",lat:50.1106,lng:8.6821,f:"2026-11-23",t:"2026-12-22",h:"10:00–21:00",d:"Trh na Römerbergu a Paulsplatzu mezi hrázděnými domy."},
  {n:"Weihnachtsmarkt am Kölner Dom",c:"Kolín n. R.",cc:"DE",lat:50.9413,lng:6.9583,f:"2026-11-23",t:"2026-12-23",h:"11:00–21:00",d:"Trh přímo pod katedrálou s obřím světelným baldachýnem."},
  // Rakousko
  {n:"Wiener Christkindlmarkt Rathausplatz",c:"Vídeň",cc:"AT",lat:48.2108,lng:16.3576,f:"2026-11-13",t:"2026-12-26",h:"10:00–22:00",d:"Největší vídeňský trh před radnicí, světelný park a bruslařská dráha."},
  {n:"Weihnachtsmarkt Schloss Schönbrunn",c:"Vídeň",cc:"AT",lat:48.1845,lng:16.3122,f:"2026-11-21",t:"2027-01-04",h:"10:00–21:00",d:"Kvalitní řemesla před císařským zámkem, po Vánocích pokračuje novoroční trh."},
  {n:"Weihnachtsmarkt am Spittelberg",c:"Vídeň",cc:"AT",lat:48.2034,lng:16.3537,f:"2026-11-12",t:"2026-12-23",h:"14:00–21:30",d:"Biedermeierové uličky, umělecká řemesla. Atmosférou spíš alternativní."},
  {n:"Weihnachtsdorf Schloss Belvedere",c:"Vídeň",cc:"AT",lat:48.1915,lng:16.3809,f:"2026-11-20",t:"2026-12-23",h:"11:00–21:00",d:"Vánoční vesnička před barokním Belvederem."},
  {n:"Art Advent Karlsplatz",c:"Vídeň",cc:"AT",lat:48.1985,lng:16.3716,f:"2026-11-20",t:"2026-12-23",h:"12:00–20:00",d:"Umělecký trh před Karlskirche s bio gastronomií. Dětem se bude líbit sláma a poníci."},
  {n:"Salzburger Christkindlmarkt",c:"Salcburk",cc:"AT",lat:47.7980,lng:13.0470,f:"2026-11-19",t:"2027-01-01",h:"10:00–20:30",d:"Na Domplatzu a Residenzplatzu pod pevností. Jeden z nejstarších trhů v Rakousku."},
  {n:"Christkindlmarkt Hauptplatz",c:"Linec",cc:"AT",lat:48.3058,lng:14.2865,f:"2026-11-20",t:"2026-12-24",h:"10:00–21:00",d:"Na hlavním náměstí, kousek od českých hranic."},
  {n:"Christkindlmarkt Altstadt",c:"Innsbruck",cc:"AT",lat:47.2685,lng:11.3933,f:"2026-11-15",t:"2027-01-06",h:"11:00–21:00",d:"Pod Zlatou stříškou s alpskou kulisou."},
  {n:"Advent in Graz",c:"Štýrský Hradec",cc:"AT",lat:47.0712,lng:15.4383,f:"2026-11-20",t:"2026-12-24",h:"10:00–21:00",d:"Kolem 15 trhů v centru, mezi nimi ledový betlém na Landhaushofu."},
  {n:"Wolfgangseer Advent",c:"St. Wolfgang",cc:"AT",lat:47.7390,lng:13.4480,f:"2026-11-20",t:"2026-12-20",h:"čt–ne 10:00–19:00",d:"Romantický advent u jezera Wolfgangsee s plovoucí lucernou na jezeře."},
  {n:"Christkindlmarkt",c:"Steyr",cc:"AT",lat:48.0400,lng:14.4190,f:"2026-11-27",t:"2026-12-23",h:"10:00–19:00",d:"Gotické město a nedaleká obec Christkindl s vánoční poštou."},
  {n:"Christkindlmarkt Neuer Platz",c:"Klagenfurt",cc:"AT",lat:46.6240,lng:14.3080,f:"2026-11-13",t:"2026-12-24",h:"10:00–21:00",d:"Korutanský trh u kašny s drakem Lindwurm."},
  // Slovensko
  {n:"Hlavné a Františkánske námestie",c:"Bratislava",cc:"SK",lat:48.1435,lng:17.1083,f:"2026-11-20",t:"2026-12-23",h:"10:00–22:00",d:"Lokše, cigánska pečienka a medovina ve starém městě."},
  {n:"Vianočné trhy Hlavná ulica",c:"Košice",cc:"SK",lat:48.7206,lng:21.2583,f:"2026-11-20",t:"2026-12-23",h:"10:00–21:00",d:"Trh u katedrály sv. Alžběty s velkým stromem."},
  {n:"Vianočné trhy",c:"Banská Štiavnica",cc:"SK",lat:48.4588,lng:18.8930,f:"2026-11-28",t:"2026-12-23",h:"10:00–19:00",d:"Komorní trhy v historickém hornickém městě UNESCO."},
  {n:"Trnavské Vianoce",c:"Trnava",cc:"SK",lat:48.3774,lng:17.5872,f:"2026-11-27",t:"2026-12-23",h:"10:00–21:00",d:"Na Trojičném námestí, „malý Řím“ s mnoha věžemi."},
  {n:"Vianočné trhy Mariánske námestie",c:"Žilina",cc:"SK",lat:49.2232,lng:18.7393,f:"2026-11-27",t:"2026-12-23",h:"10:00–21:00",d:"Na náměstí s podloubím pod Katedrálou Najsvätejšej Trojice."},
  // Polsko
  {n:"Jarmark Bożonarodzeniowy",c:"Vratislav",cc:"PL",lat:51.1100,lng:17.0320,f:"2026-11-20",t:"2026-12-31",h:"10:00–21:00",d:"Jeden z nejhezčích trhů v Polsku, na rynku a ulici Świdnické. Hledejte trpaslíky!"},
  {n:"Targi Bożonarodzeniowe Rynek Główny",c:"Krakov",cc:"PL",lat:50.0617,lng:19.9373,f:"2026-11-27",t:"2027-01-01",h:"10:00–22:00",d:"Na největším středověkém náměstí Evropy, oscypek a pečené kaštany."},
  {n:"Jarmark Bożonarodzeniowy",c:"Katovice",cc:"PL",lat:50.2590,lng:19.0230,f:"2026-11-27",t:"2026-12-23",h:"10:00–21:00",d:"Moderní rynek v centru Katovic s vyhlídkovým kolem."},
  {n:"Betlejem Poznańskie",c:"Poznaň",cc:"PL",lat:52.4080,lng:16.9330,f:"2026-11-20",t:"2026-12-23",h:"11:00–21:00",d:"Na Placu Wolności a s festivalem ledových soch."},
  {n:"Jarmark Bożonarodzeniowy",c:"Varšava",cc:"PL",lat:52.2497,lng:21.0122,f:"2026-11-21",t:"2027-01-06",h:"11:00–21:00",d:"Na Starém Městě mezi Barbakanem a Rynkiem, světelná výzdoba Královské cesty."},
  {n:"Jarmark Bożonarodzeniowy",c:"Gdaňsk",cc:"PL",lat:54.3490,lng:18.6530,f:"2026-11-20",t:"2026-12-23",h:"11:00–21:00",d:"Na Targu Węglowym, s kolotočem a výhledem na hradby."},
];
window.COUNTRIES = {CZ:{flag:"🇨🇿",name:"Česko"},DE:{flag:"🇩🇪",name:"Německo"},AT:{flag:"🇦🇹",name:"Rakousko"},SK:{flag:"🇸🇰",name:"Slovensko"},PL:{flag:"🇵🇱",name:"Polsko"}};


/* ---------- More markets (compact form) ----------
   [city, country, lat, lng, place name]
   Dates/hours are a country default estimate (flag est:true) – shown in the app as "odhad". */
(() => {
  const DEF = {
    CZ:{f:"2026-11-28",t:"2026-12-23",h:"dle programu města"},
    DE:{f:"2026-11-26",t:"2026-12-23",h:"obvykle 11:00–20:00"},
    AT:{f:"2026-11-20",t:"2026-12-24",h:"obvykle 10:00–20:00"},
    SK:{f:"2026-11-27",t:"2026-12-23",h:"dle programu mesta"},
    PL:{f:"2026-11-28",t:"2026-12-23",h:"zwykle 11:00–20:00"},
  };
  const DESC = {
    CZ:"Městské vánoční trhy s doprovodným programem. Termín a dny konání jsou odhad: menší města často pořádají trh jen o víkendech nebo několik dní, ověřte je na webu města.",
    DE:"Weihnachtsmarkt v centru města. Termín je odhad podle obvyklého začátku německých trhů kolem 1. adventu, ověřte ho na webu města.",
    AT:"Adventní / vánoční trh. Termín je odhad podle obvyklé sezóny v Rakousku, některé trhy běží jen o víkendech. Ověřte ho u pořadatele.",
    SK:"Vianočné trhy v centru mesta. Termín je odhad, ověřte ho na webu města.",
    PL:"Jarmark Bożonarodzeniowy v centru města. Termín je odhad, ověřte ho na webu města.",
  };
  const L_ = [
    // ---- Česko: Praha a Brno – další místa
    ["Praha","CZ",50.0710,14.4040,"Anděl – Smíchov"],
    ["Praha","CZ",50.0927,14.4490,"Karlínské náměstí"],
    ["Praha","CZ",50.0645,14.4180,"Vyšehrad"],
    ["Praha","CZ",50.1000,14.3955,"Vítězné náměstí – Dejvice"],
    ["Brno","CZ",49.1944,16.6062,"Dominikánské náměstí"],
    ["Brno","CZ",49.1910,16.5935,"Mendlovo náměstí"],
    // ---- Středočeský kraj
    ["Kladno","CZ",50.1473,14.1029,"Náměstí Starosty Pavla"],
    ["Mladá Boleslav","CZ",50.4114,14.9039,"Staroměstské náměstí"],
    ["Kolín","CZ",50.0275,15.2004,"Karlovo náměstí"],
    ["Příbram","CZ",49.6899,14.0104,"Náměstí T. G. Masaryka"],
    ["Benešov","CZ",49.7817,14.6869,"Masarykovo náměstí"],
    ["Beroun","CZ",49.9638,14.0720,"Husovo náměstí"],
    ["Mělník","CZ",50.3504,14.4741,"Náměstí Míru"],
    ["Nymburk","CZ",50.1860,15.0417,"Náměstí Přemyslovců"],
    ["Poděbrady","CZ",50.1424,15.1189,"Jiřího náměstí"],
    ["Rakovník","CZ",50.1036,13.7337,"Husovo náměstí"],
    ["Kralupy nad Vltavou","CZ",50.2410,14.3110,"Palackého náměstí"],
    ["Brandýs nad Labem","CZ",50.1868,14.6630,"Masarykovo náměstí"],
    ["Říčany","CZ",49.9917,14.6543,"Masarykovo náměstí"],
    ["Slaný","CZ",50.2305,14.0869,"Masarykovo náměstí"],
    ["Čáslav","CZ",49.9106,15.3897,"Náměstí Jana Žižky"],
    ["Vlašim","CZ",49.7063,14.8987,"Žižkovo náměstí"],
    ["Sedlčany","CZ",49.6606,14.4266,"Náměstí T. G. Masaryka"],
    ["Mnichovo Hradiště","CZ",50.5272,14.9715,"Masarykovo náměstí"],
    ["Kutná Hora","CZ",49.9480,15.2655,"Vlašský dvůr"],
    // ---- Jihočeský kraj
    ["Písek","CZ",49.3088,14.1475,"Velké náměstí"],
    ["Strakonice","CZ",49.2614,13.9024,"Velké náměstí"],
    ["Prachatice","CZ",49.0127,13.9973,"Velké náměstí"],
    ["Jindřichův Hradec","CZ",49.1440,15.0030,"Náměstí Míru"],
    ["Milevsko","CZ",49.4510,14.3600,"Náměstí E. Beneše"],
    ["Vimperk","CZ",49.0526,13.7830,"Náměstí Svobody"],
    ["Soběslav","CZ",49.2595,14.7186,"Náměstí Republiky"],
    ["Kaplice","CZ",48.7385,14.4960,"Náměstí"],
    // ---- Plzeňský kraj
    ["Klatovy","CZ",49.3955,13.2951,"Náměstí Míru"],
    ["Domažlice","CZ",49.4405,12.9298,"Náměstí Míru"],
    ["Rokycany","CZ",49.7425,13.5947,"Masarykovo náměstí"],
    ["Tachov","CZ",49.7977,12.6363,"Náměstí Republiky"],
    ["Sušice","CZ",49.2311,13.5202,"Náměstí Svobody"],
    ["Horažďovice","CZ",49.3207,13.7010,"Mírové náměstí"],
    ["Stříbro","CZ",49.7530,13.0040,"Masarykovo náměstí"],
    // ---- Karlovarský kraj
    ["Cheb","CZ",50.0794,12.3707,"Náměstí Krále Jiřího z Poděbrad"],
    ["Sokolov","CZ",50.1810,12.6405,"Staré náměstí"],
    ["Mariánské Lázně","CZ",49.9646,12.7012,"Lázeňská kolonáda"],
    ["Františkovy Lázně","CZ",50.1205,12.3519,"Národní ulice"],
    ["Ostrov","CZ",50.3054,12.9470,"Mírové náměstí"],
    ["Loket","CZ",50.1866,12.7540,"Náměstí T. G. Masaryka"],
    // ---- Ústecký kraj
    ["Teplice","CZ",50.6403,13.8270,"Zámecké náměstí"],
    ["Děčín","CZ",50.7821,14.2148,"Masarykovo náměstí"],
    ["Most","CZ",50.5030,13.6362,"1. náměstí"],
    ["Chomutov","CZ",50.4605,13.4177,"Náměstí 1. máje"],
    ["Litoměřice","CZ",50.5338,14.1318,"Mírové náměstí"],
    ["Louny","CZ",50.3570,13.7965,"Mírové náměstí"],
    ["Žatec","CZ",50.3271,13.5460,"Náměstí Svobody"],
    ["Kadaň","CZ",50.3757,13.2711,"Mírové náměstí"],
    ["Roudnice nad Labem","CZ",50.4250,14.2614,"Karlovo náměstí"],
    ["Rumburk","CZ",50.9516,14.5570,"Masarykovo náměstí"],
    ["Varnsdorf","CZ",50.9115,14.6182,"Náměstí E. Beneše"],
    // ---- Liberecký kraj
    ["Jablonec nad Nisou","CZ",50.7243,15.1711,"Mírové náměstí"],
    ["Česká Lípa","CZ",50.6856,14.5377,"Náměstí T. G. Masaryka"],
    ["Turnov","CZ",50.5874,15.1568,"Náměstí Českého ráje"],
    ["Semily","CZ",50.6019,15.3355,"Riegrovo náměstí"],
    ["Frýdlant","CZ",50.9214,15.0797,"Náměstí T. G. Masaryka"],
    ["Nový Bor","CZ",50.7576,14.5557,"Náměstí Míru"],
    // ---- Královéhradecký kraj
    ["Trutnov","CZ",50.5610,15.9127,"Krakonošovo náměstí"],
    ["Náchod","CZ",50.4167,16.1629,"Masarykovo náměstí"],
    ["Jičín","CZ",50.4372,15.3517,"Valdštejnovo náměstí"],
    ["Rychnov nad Kněžnou","CZ",50.1630,16.2745,"Staré náměstí"],
    ["Dvůr Králové nad Labem","CZ",50.4318,15.8140,"Náměstí T. G. Masaryka"],
    ["Nové Město nad Metují","CZ",50.3443,16.1515,"Husovo náměstí"],
    ["Hořice","CZ",50.3660,15.6318,"Náměstí Jiřího z Poděbrad"],
    ["Vrchlabí","CZ",50.6270,15.6094,"Náměstí Míru"],
    ["Broumov","CZ",50.5855,16.3318,"Mírové náměstí"],
    // ---- Pardubický kraj
    ["Chrudim","CZ",49.9510,15.7955,"Resselovo náměstí"],
    ["Svitavy","CZ",49.7559,16.4685,"Náměstí Míru"],
    ["Ústí nad Orlicí","CZ",49.9738,16.3937,"Mírové náměstí"],
    ["Česká Třebová","CZ",49.9020,16.4440,"Staré náměstí"],
    ["Vysoké Mýto","CZ",49.9532,16.1617,"Náměstí Přemysla Otakara II."],
    ["Polička","CZ",49.7146,16.2655,"Palackého náměstí"],
    ["Lanškroun","CZ",49.9122,16.6120,"Náměstí J. M. Marků"],
    ["Holice","CZ",50.0660,15.9860,"Holubovo náměstí"],
    ["Žamberk","CZ",50.0860,16.4672,"Masarykovo náměstí"],
    ["Hlinsko","CZ",49.7622,15.9076,"Poděbradovo náměstí"],
    // ---- Kraj Vysočina
    ["Třebíč","CZ",49.2149,15.8817,"Karlovo náměstí"],
    ["Havlíčkův Brod","CZ",49.6078,15.5807,"Havlíčkovo náměstí"],
    ["Žďár nad Sázavou","CZ",49.5627,15.9393,"Náměstí Republiky"],
    ["Pelhřimov","CZ",49.4313,15.2234,"Masarykovo náměstí"],
    ["Velké Meziříčí","CZ",49.3552,16.0123,"Radniční náměstí"],
    ["Nové Město na Moravě","CZ",49.5614,16.0742,"Vratislavovo náměstí"],
    ["Humpolec","CZ",49.5415,15.3593,"Horní náměstí"],
    ["Chotěboř","CZ",49.7207,15.6702,"Náměstí T. G. Masaryka"],
    ["Moravské Budějovice","CZ",49.0521,15.8087,"Náměstí Míru"],
    ["Světlá nad Sázavou","CZ",49.6680,15.4040,"Náměstí Trčků z Lípy"],
    // ---- Jihomoravský kraj
    ["Blansko","CZ",49.3630,16.6440,"Náměstí Republiky"],
    ["Boskovice","CZ",49.4875,16.6600,"Masarykovo náměstí"],
    ["Vyškov","CZ",49.2775,16.9990,"Masarykovo náměstí"],
    ["Hodonín","CZ",48.8489,17.1324,"Masarykovo náměstí"],
    ["Břeclav","CZ",48.7590,16.8820,"Náměstí T. G. Masaryka"],
    ["Kyjov","CZ",49.0102,17.1225,"Masarykovo náměstí"],
    ["Valtice","CZ",48.7406,16.7550,"Náměstí Svobody"],
    ["Lednice","CZ",48.7990,16.8040,"Zámecké náměstí"],
    ["Slavkov u Brna","CZ",49.1530,16.8765,"Palackého náměstí"],
    ["Ivančice","CZ",49.1014,16.3775,"Palackého náměstí"],
    ["Tišnov","CZ",49.3487,16.4244,"Náměstí Míru"],
    ["Kuřim","CZ",49.2985,16.5315,"Jungmannova ulice"],
    ["Veselí nad Moravou","CZ",48.9536,17.3765,"Masarykovo náměstí"],
    // ---- Zlínský kraj
    ["Uherské Hradiště","CZ",49.0697,17.4597,"Masarykovo náměstí"],
    ["Vsetín","CZ",49.3387,17.9962,"Dolní náměstí"],
    ["Valašské Meziříčí","CZ",49.4718,17.9711,"Náměstí"],
    ["Rožnov pod Radhoštěm","CZ",49.4585,18.1430,"Masarykovo náměstí"],
    ["Uherský Brod","CZ",49.0251,17.6472,"Masarykovo náměstí"],
    ["Otrokovice","CZ",49.2100,17.5300,"Náměstí 3. května"],
    ["Holešov","CZ",49.3330,17.5780,"Náměstí Dr. E. Beneše"],
    ["Bystřice pod Hostýnem","CZ",49.3990,17.6740,"Masarykovo náměstí"],
    ["Vizovice","CZ",49.2229,17.8547,"Masarykovo náměstí"],
    ["Luhačovice","CZ",49.0998,17.7570,"Lázeňské náměstí"],
    // ---- Olomoucký kraj
    ["Prostějov","CZ",49.4720,17.1115,"Náměstí T. G. Masaryka"],
    ["Přerov","CZ",49.4555,17.4510,"Masarykovo náměstí"],
    ["Šumperk","CZ",49.9653,16.9706,"Náměstí Míru"],
    ["Jeseník","CZ",50.2297,17.2047,"Masarykovo náměstí"],
    ["Hranice","CZ",49.5480,17.7347,"Masarykovo náměstí"],
    ["Uničov","CZ",49.7709,17.1214,"Masarykovo náměstí"],
    ["Litovel","CZ",49.7012,17.0763,"Náměstí Přemysla Otakara"],
    ["Zábřeh","CZ",49.8826,16.8722,"Masarykovo náměstí"],
    ["Šternberk","CZ",49.7305,17.2988,"Hlavní náměstí"],
    ["Mohelnice","CZ",49.7768,16.9195,"Náměstí Svobody"],
    // ---- Moravskoslezský kraj
    ["Frýdek-Místek","CZ",49.6835,18.3497,"Náměstí Svobody"],
    ["Karviná","CZ",49.8565,18.5420,"Masarykovo náměstí"],
    ["Havířov","CZ",49.7799,18.4300,"Náměstí Republiky"],
    ["Nový Jičín","CZ",49.5944,18.0103,"Masarykovo náměstí"],
    ["Kopřivnice","CZ",49.5995,18.1447,"Masarykovo náměstí"],
    ["Příbor","CZ",49.6408,18.1450,"Náměstí Sigmunda Freuda"],
    ["Třinec","CZ",49.6778,18.6707,"Náměstí Svobody"],
    ["Český Těšín","CZ",49.7460,18.6260,"Náměstí ČSA"],
    ["Bruntál","CZ",49.9884,17.4647,"Náměstí Míru"],
    ["Krnov","CZ",50.0897,17.7039,"Hlavní náměstí"],
    ["Frenštát pod Radhoštěm","CZ",49.5481,18.2108,"Náměstí Míru"],
    ["Štramberk","CZ",49.5917,18.1180,"Náměstí"],
    ["Bílovec","CZ",49.7563,18.0157,"Slezské náměstí"],
    ["Bohumín","CZ",49.9040,18.3570,"Masarykovo náměstí"],
    ["Orlová","CZ",49.8450,18.4300,"Náměstí"],
    // ---- Německo: Bavorsko
    ["Cham","DE",49.2177,12.6650,"Marktplatz"],
    ["Furth im Wald","DE",49.3093,12.8424,"Stadtplatz"],
    ["Waldsassen","DE",50.0005,12.3060,"Basilikaplatz"],
    ["Weiden i. d. OPf.","DE",49.6747,12.1617,"Unterer Markt"],
    ["Amberg","DE",49.4447,11.8580,"Marktplatz"],
    ["Straubing","DE",48.8823,12.5730,"Theresienplatz"],
    ["Deggendorf","DE",48.8344,12.9622,"Luitpoldplatz"],
    ["Landshut","DE",48.5372,12.1520,"Freyung"],
    ["Bayreuth","DE",49.9440,11.5760,"Maximilianstraße"],
    ["Hof","DE",50.3185,11.9165,"Altstadt"],
    ["Coburg","DE",50.2584,10.9644,"Marktplatz"],
    ["Ingolstadt","DE",48.7633,11.4245,"Theaterplatz"],
    ["Freyung","DE",48.8070,13.5470,"Stadtplatz"],
    ["Zwiesel","DE",49.0167,13.2333,"Stadtplatz"],
    ["Bodenmais","DE",49.0670,13.0990,"Marktplatz"],
    ["Grafenau","DE",48.8580,13.3960,"Stadtplatz"],
    ["Kulmbach","DE",50.1040,11.4530,"Marktplatz"],
    ["Erlangen","DE",49.5970,11.0040,"Schlossplatz"],
    ["Fürth","DE",49.4770,10.9890,"Fürther Freiheit"],
    ["Rosenheim","DE",47.8560,12.1290,"Max-Josefs-Platz"],
    ["Berchtesgaden","DE",47.6310,13.0020,"Schlossplatz"],
    ["Altötting","DE",48.2267,12.6770,"Kapellplatz"],
    ["Burghausen","DE",48.1590,12.8310,"Stadtplatz"],
    ["Lindau","DE",47.5450,9.6840,"Hafen"],
    ["Ulm","DE",48.3984,9.9916,"Münsterplatz"],
    ["Mnichov","DE",48.1400,11.5780,"Residenz – Weihnachtsdorf"],
    ["Mnichov","DE",48.1530,11.5920,"Chinesischer Turm"],
    ["Mnichov","DE",48.1430,11.5760,"Mittelaltermarkt Wittelsbacherplatz"],
    ["Mnichov","DE",48.1320,11.5500,"Tollwood Winterfestival"],
    // ---- Německo: Sasko a Durynsko
    ["Drážďany","DE",51.0570,13.7420,"Augustusmarkt"],
    ["Drážďany","DE",51.0518,13.7417,"Advent an der Frauenkirche"],
    ["Drážďany","DE",51.0526,13.7377,"Mittelaltermarkt Stallhof"],
    ["Zwickau","DE",50.7180,12.4960,"Hauptmarkt"],
    ["Plauen","DE",50.4950,12.1370,"Altmarkt"],
    ["Zittau","DE",50.8960,14.8070,"Markt"],
    ["Pirna","DE",50.9620,13.9400,"Markt"],
    ["Míšeň","DE",51.1630,13.4720,"Markt"],
    ["Marienberg","DE",50.6510,13.1650,"Markt"],
    ["Schwarzenberg","DE",50.5440,12.7800,"Altstadt"],
    ["Oberwiesenthal","DE",50.4200,12.9700,"Markt"],
    ["Aue-Bad Schlema","DE",50.5870,12.7000,"Altmarkt"],
    ["Radebeul","DE",51.1070,13.6450,"Altkötzschenbroda"],
    ["Bad Schandau","DE",50.9180,14.1540,"Markt"],
    ["Königstein","DE",50.9190,14.0710,"Festung Königstein"],
    ["Výmar","DE",50.9800,11.3290,"Marktplatz"],
    ["Jena","DE",50.9280,11.5890,"Marktplatz"],
    ["Gera","DE",50.8790,12.0820,"Markt"],
    // ---- Německo: další velká města
    ["Berlín","DE",52.5219,13.4132,"Alexanderplatz"],
    ["Berlín","DE",52.5180,13.4080,"Rotes Rathaus"],
    ["Postupim","DE",52.3990,13.0610,"Brandenburger Straße"],
    ["Chotěbuz","DE",51.7600,14.3340,"Altmarkt"],
    ["Hamburk","DE",53.5503,9.9920,"Rathausmarkt"],
    ["Lübeck","DE",53.8670,10.6870,"Rathaus"],
    ["Heidelberg","DE",49.4120,8.7100,"Altstadt"],
    ["Esslingen","DE",48.7420,9.3080,"Mittelaltermarkt"],
    ["Freiburg im Breisgau","DE",47.9960,7.8490,"Rathausplatz"],
    // ---- Rakousko
    ["Vídeň","AT",48.2116,16.3651,"Altwiener Christkindlmarkt Freyung"],
    ["Vídeň","AT",48.2103,16.3680,"Advent am Hof"],
    ["Vídeň","AT",48.2045,16.3610,"Maria-Theresien-Platz"],
    ["Vídeň","AT",48.2166,16.3962,"Wintermarkt Riesenradplatz"],
    ["Baden bei Wien","AT",48.0073,16.2344,"Hauptplatz"],
    ["St. Pölten","AT",48.2047,15.6256,"Rathausplatz"],
    ["Krems an der Donau","AT",48.4100,15.6030,"Altstadt"],
    ["Wiener Neustadt","AT",47.8140,16.2430,"Hauptplatz"],
    ["Melk","AT",48.2270,15.3320,"Rathausplatz"],
    ["Mariazell","AT",47.7730,15.3200,"Hauptplatz"],
    ["Gmunden","AT",47.9180,13.7990,"Rathausplatz"],
    ["Bad Ischl","AT",47.7110,13.6200,"Kaiserstadt-Advent"],
    ["Hallstatt","AT",47.5620,13.6490,"Marktplatz"],
    ["Wels","AT",48.1570,14.0270,"Stadtplatz"],
    ["Freistadt","AT",48.5110,14.5040,"Hauptplatz"],
    ["Schärding","AT",48.4560,13.4320,"Stadtplatz"],
    ["Bad Leonfelden","AT",48.5210,14.2950,"Hauptplatz"],
    ["Salcburk","AT",47.7630,13.0610,"Hellbrunner Adventzauber"],
    ["Salcburk","AT",47.8050,13.0420,"Mirabellplatz"],
    ["Villach","AT",46.6130,13.8460,"Hauptplatz"],
    ["Bregenz","AT",47.5030,9.7470,"Kornmarktplatz"],
    ["Leoben","AT",47.3810,15.0940,"Hauptplatz"],
    ["Eisenstadt","AT",47.8460,16.5270,"Schloss Esterházy"],
    ["Kitzbühel","AT",47.4460,12.3920,"Altstadt"],
    ["Innsbruck","AT",47.2690,11.3920,"Marktplatz"],
    // ---- Slovensko
    ["Bratislava","SK",48.1420,17.1000,"Bratislavský hrad"],
    ["Nitra","SK",48.3140,18.0860,"Svätoplukovo námestie"],
    ["Banská Bystrica","SK",48.7360,19.1460,"Námestie SNP"],
    ["Prešov","SK",48.9980,21.2390,"Hlavná ulica"],
    ["Trenčín","SK",48.8940,18.0430,"Mierové námestie"],
    ["Poprad","SK",49.0560,20.2980,"Námestie sv. Egídia"],
    ["Martin","SK",49.0640,18.9230,"Divadelné námestie"],
    ["Piešťany","SK",48.5920,17.8270,"Winterova ulica"],
    ["Levoča","SK",49.0250,20.5880,"Námestie Majstra Pavla"],
    ["Bardejov","SK",49.2920,21.2760,"Radničné námestie"],
    ["Komárno","SK",47.7590,18.1280,"Námestie generála Klapku"],
    ["Skalica","SK",48.8450,17.2270,"Námestie slobody"],
    // ---- Polsko
    ["Opolí","PL",50.6680,17.9230,"Rynek"],
    ["Kladsko","PL",50.4370,16.6540,"Rynek"],
    ["Jelenia Góra","PL",50.9040,15.7340,"Plac Ratuszowy"],
    ["Svídnice","PL",50.8420,16.4890,"Rynek"],
    ["Valbřich","PL",50.7710,16.2840,"Rynek"],
    ["Lehnice","PL",51.2100,16.1610,"Rynek"],
    ["Bílsko-Bělá","PL",49.8230,19.0450,"Rynek"],
    ["Cieszyn","PL",49.7490,18.6320,"Rynek"],
    ["Gliwice","PL",50.2940,18.6650,"Rynek"],
    ["Ratiboř","PL",50.0920,18.2190,"Rynek"],
    ["Zakopane","PL",49.2960,19.9500,"Krupówki"],
    ["Lodž","PL",51.7690,19.4560,"Ulica Piotrkowska"],
    ["Toruň","PL",53.0100,18.6050,"Rynek Staromiejski"],
    ["Štětín","PL",53.4280,14.5560,"Plac Solidarności"],
    ["Zielona Góra","PL",51.9360,15.5060,"Stary Rynek"],
    ["Řešov","PL",50.0370,22.0050,"Rynek"],
    ["Lublin","PL",51.2480,22.5680,"Plac Zamkowy"],
    ["Čenstochová","PL",50.8110,19.1200,"Aleja NMP"],
    ["Boleslavec","PL",51.2640,15.5690,"Rynek"],
  ];
  for (const [c, cc, lat, lng, place] of L_){
    const d = DEF[cc];
    window.MARKETS.push({n: place || "Vánoční trhy", c, cc, lat, lng, f:d.f, t:d.t, h:d.h, d:DESC[cc], est:true});
  }
})();

/* ---------- Verified 2026/27 data (from 2026 sources, checked Nov 2026) ----------
   key: "City|Place"  → overrides. v:1 = dates confirmed by 2026 sources.
   tags: kluziste, betlem, deti, program, strom, kolo, unesco */
(() => {
  const U = {
    "Praha|Staroměstské náměstí": {f:"2026-11-28",t:"2027-01-06",h:"10:00–22:00",web:"https://prague.eu/cs/akce/vanocni-trhy-staromestske-namesti/",tags:["strom","program","unesco"]},
    "Praha|Václavské náměstí": {f:"2026-11-28",t:"2027-01-06",h:"10:00–22:00",web:"https://prague.eu/cs/akce/vanocni-trhy-vaclavske-namesti/",tags:["program"]},
    "Praha|Náměstí Míru": {f:"2026-11-20",t:"2026-12-24",tags:["strom"]},
    "Brno|Náměstí Svobody": {f:"2026-11-21",t:"2026-12-23",web:"https://www.gotobrno.cz/",tags:["strom","program"]},
    "Brno|Zelný trh": {f:"2026-11-13",t:"2026-12-31",web:"https://www.gotobrno.cz/",tags:["betlem","deti"]},
    "Brno|Moravské náměstí": {f:"2026-11-13",t:"2026-12-31",web:"https://www.gotobrno.cz/",tags:["kluziste","deti"]},
    "Brno|Dominikánské náměstí": {f:"2026-11-21",t:"2026-12-23",h:"dle programu města",web:"https://www.gotobrno.cz/",tags:["program"]},
    "Ostrava|Masarykovo náměstí": {f:"2026-11-21",t:"2027-01-06",web:"https://www.ostrava.cz/",tags:["strom","program","deti","betlem","kluziste"],
      d:"Ostravské Vánoce na čtyřech náměstích v centru: hlavní pódium a strom na Masarykově, program pro rodiny na Jiráskově náměstí a kluziště na náměstí Dr. E. Beneše."},
    "Olomouc|Horní a Dolní náměstí": {f:"2026-11-22",t:"2026-12-24",hv:1,h:"10:00–20:00 (gastro do 22:00)",web:"https://www.olomouc.eu/",tags:["strom","unesco","kluziste"],
      d:"Trhy na Horním a Dolním náměstí kolem sloupu Nejsvětější Trojice (UNESCO). Strom se rozsvítí 22. 11. v 18:00, kluziště Led&Fest je na Tržnici."},
    "Plzeň|Náměstí Republiky": {f:"2026-11-21",t:"2026-12-23",hv:1,h:"10:00–20:00",web:"https://www.plzen.eu/",tags:["strom","betlem","program"],
      d:"Adventní trhy pod katedrálou sv. Bartoloměje s betlémem a programem. Velká Mikulášská show 5. 12."},
    "České Budějovice|Náměstí Přemysla Otakara II.": {f:"2026-11-18",t:"2027-01-06",web:"https://www.c-budejovice.cz/",tags:["kluziste","strom","program"],
      d:"Českobudějovický advent na jednom z největších náměstí v Evropě. Kluziště kolem Samsonovy kašny, strom se rozsvítí 28. 11. v 16:30."},
    "Český Krumlov|Advent v Krumlově": {f:"2026-11-21",t:"2027-01-03",hv:1,h:"po–čt 11–18, pá–ne 10–19",web:"https://www.ckrumlov.info/advent",tags:["betlem","unesco","program"],
      d:"Vánoční trh na náměstí Svornosti v historickém centru pod zámkem (UNESCO). Strom se rozsvítí 29. 11. v 16:30."},
    "Hradec Králové|Masarykovo náměstí": {web:"https://www.hradeckralove.org/",h:"dle programu města",d:"Menší vánoční trhy na Masarykově náměstí. Hlavní trhy jsou na Velkém náměstí."},
    "Pardubice|Pernštýnské náměstí": {f:"2026-11-28",t:"2026-12-24",hv:1,h:"po–čt 13–18, pá 13–20, so 11–20, ne 11–19",web:"https://pardubice.eu/",tags:["strom","deti","program"],
      d:"Advent s vůní perníku na Pernštýnském náměstí. Strom se rozsvítí 29. 11. v 17:00, o adventních víkendech je program i na zámku a v Automatických mlýnech."},
    "Liberec|Náměstí Dr. E. Beneše": {f:"2026-11-26",t:"2026-12-23",h:"10:00–19:00",web:"https://www.visitliberec.eu/",tags:["strom"]},
    "Ústí nad Labem|Lidické náměstí": {f:"2026-11-29",t:"2026-12-23",h:"12:00–19:00",web:"https://www.usti-nad-labem.cz/",tags:["kluziste","program"]},
    "Karlovy Vary|Vánoční trhy v Dvořákových sadech": {f:"2026-11-29",t:"2027-01-01",web:"https://www.karlovyvary.cz/",tags:["betlem"]},
    "Jihlava|Masarykovo náměstí": {f:"2026-11-29",t:"2026-12-31",web:"https://www.jihlava.cz/",tags:["kluziste","strom"]},
    "Zlín|Náměstí Míru": {f:"2026-11-27",t:"2026-12-23",web:"https://www.zlin.eu/",tags:["strom","kolo"]},
    "Opava|Horní náměstí": {f:"2026-11-20",t:"2026-12-23",web:"https://www.opava-city.cz/",tags:["strom"]},
    "Kroměříž|Velké náměstí": {f:"2026-11-29",t:"2026-12-23",web:"https://www.mesto-kromeriz.cz/",tags:["strom","unesco"]},
    "Tábor|Žižkovo náměstí": {n:"Advent na náměstí T. G. Masaryka",lat:49.4139,lng:14.6683,f:"2026-11-27",t:"2027-01-03",web:"https://www.visittabor.eu/",tags:["betlem","deti"],
      d:"Adventní městečko se stylovými stánky, slaměným betlémem a Ježíškovou poštou."},
    "Cheb|Náměstí Krále Jiřího z Poděbrad": {f:"2026-11-28",t:"2026-12-23",web:"https://www.cheb.cz/",tags:["kluziste"],
      d:"Chebské vánoční trhy na historickém náměstí s kluzištěm."},
    "Třebíč|Karlovo náměstí": {f:"2026-12-04",t:"2026-12-20",web:"https://www.trebic.cz/",tags:["unesco"]},
    "Mikulov|Advent v Mikulově": {n:"Vánoce pod radnicí",f:"2026-12-12",t:"2026-12-13",hv:1,h:"jen 12.–13. 12.",web:"https://www.mikulov.cz/",
      d:"Dvoudenní vánoční trh pod radnicí s výhledem na zámek."},
    "Kutná Hora|Palackého náměstí": {f:"2026-12-05",t:"2026-12-19",days:["2026-12-05","2026-12-12","2026-12-19"],hv:1,h:"soboty 5., 12. a 19. 12.",web:"https://www.kutnahora.cz/",tags:["unesco"],
      d:"Adventní trhy na Palackého náměstí, jen o třech adventních sobotách."},
  };
  const NEW = [
    {n:"Náměstí Republiky",c:"Praha",cc:"CZ",lat:50.0877,lng:14.4283,f:"2026-11-25",t:"2026-12-24",h:"10:00–22:00",web:"https://prague.eu/cs/akce/vanocni-trhy-namesti-republiky/",
      d:"Vánoční trhy u Obecního domu a Prašné brány, kousek od Staroměstského náměstí.",v:1,tags:["program"]},
    {n:"Velké náměstí",c:"Hradec Králové",cc:"CZ",lat:50.2091,lng:15.8336,f:"2026-11-29",t:"2026-12-23",h:"dle programu města",web:"https://www.hradeckralove.org/",
      d:"Hlavní hradecké vánoční trhy na Velkém náměstí s adventním programem a rozsvícením stromu.",v:1,tags:["strom","program"]},
  ];
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o);
    if (o.f){ m.v = 1; delete m.est; }
  }
  window.MARKETS.push(...NEW);
  window.TAGS = {
    kluziste:{i:"⛸️",l:"Kluziště"}, betlem:{i:"🐑",l:"Betlém"}, deti:{i:"🎠",l:"Pro děti"}, program:{i:"🎶",l:"Program"},
    strom:{i:"🎄",l:"Velký strom"}, kolo:{i:"🎡",l:"Vyhlídkové kolo"}, unesco:{i:"🏛️",l:"Památka UNESCO"},
  };
})();

/* ---------- Verified 2026/27 data: neighbouring countries ---------- */
(() => {
  const U = {
    "Drážďany|Striezelmarkt": {f:"2026-11-25",t:"2026-12-24",web:"https://striezelmarkt.dresden.de/",tags:["strom","program","deti"],
      d:"Nejstarší doložený vánoční trh v Německu, letos už 592. ročník. Obří pyramida, drážďanská štola a krušnohorská řemesla na Altmarktu."},
    "Lipsko|Weihnachtsmarkt": {f:"2026-11-24",t:"2026-12-23",hv:1,h:"ne–čt 11–21, pá–so 11–22",web:"https://www.leipzig.de/",tags:["strom","program","deti"]},
    "Norimberk|Christkindlesmarkt": {f:"2026-11-27",t:"2026-12-24",hv:1,h:"10:00–21:00 (24. 12. do 14:00)",web:"https://www.christkindlesmarkt.de/",tags:["program","deti"],
      d:"Světoznámý trh na Hauptmarktu. Zahajuje ho Christkind 27. 11. v 17:30 z balkonu Frauenkirche. Perníky Lebkuchen, klobásky a figurky ze sušených švestek."},
    "Mnichov|Christkindlmarkt Marienplatz": {f:"2026-11-20",t:"2026-12-24",web:"https://www.muenchen.de/veranstaltungen/muenchner-christkindlmarkt-marienplatz",tags:["strom","program"]},
    "Vídeň|Wiener Christkindlmarkt Rathausplatz": {f:"2026-11-13",t:"2026-12-26",hv:1,h:"10:00–22:00 (24. 12. do 18:30)",web:"https://www.christkindlmarkt.at/",tags:["strom","kluziste","deti","program"]},
    "Vídeň|Weihnachtsmarkt Schloss Schönbrunn": {f:"2026-11-06",t:"2027-01-06",hv:1,h:"10:00–21:00 (24. 12. do 16:00, od 25. 12. do 19:00)",web:"https://www.weihnachtsmarkt-schoenbrunn.at/",tags:["unesco","program","deti"]},
    "Salcburk|Salzburger Christkindlmarkt": {f:"2026-11-19",t:"2027-01-01",web:"https://www.christkindlmarkt.co.at/",tags:["unesco","program"],
      d:"52. ročník trhu na Domplatzu, Residenzplatzu a části Kapitelplatzu pod pevností Hohensalzburg."},
    "Linec|Christkindlmarkt Hauptplatz": {f:"2026-11-21",t:"2026-12-24",hv:1,h:"10:00–21:00 (24. 12. 9–16)",tags:["strom"]},
    "Innsbruck|Christkindlmarkt Altstadt": {f:"2026-11-15",t:"2026-12-23",hv:1,h:"11:00–21:00",web:"https://www.innsbruck.info/",tags:["strom","unesco"]},
    "Innsbruck|Marktplatz": {f:"2026-11-13",t:"2026-12-23",web:"https://www.innsbruck.info/",d:"Trh na Marktplatzu u řeky Inn s výhledem na barevné domy a Alpy."},
    "Štýrský Hradec|Advent in Graz": {f:"2026-11-20",t:"2026-12-24",web:"https://www.graztourismus.at/advent/",tags:["kluziste","betlem","unesco"],
      d:"Patnáct adventních trhů v historickém centru (UNESCO). Hlavní je Christkindlmarkt na Hauptplatzu, kluziště Graz Winter World běží do konce ledna."},
    "Vratislav|Jarmark Bożonarodzeniowy": {f:"2026-11-20",t:"2027-01-07",hv:1,h:"10:00–21:00",web:"https://www.wroclaw.pl/",tags:["strom","deti","program"],
      d:"Jeden z nejhezčích trhů v Polsku na Rynku a ulici Świdnické, zahájení 20. 11. v 17:00. Hledejte vratislavské trpaslíky!"},
    "Pasov|Christkindlmarkt am Domplatz": {f:"2026-11-24",t:"2026-12-22",hv:1,h:"po–čt 10–20, pá–so 10–21, ne 11–20",web:"https://tourism.passau.de/",tags:["program"],
      d:"Trh pod dómem sv. Štěpána. Od středy do soboty ve 12:00 varhanní koncert na největších chrámových varhanách světa."},
    "Berlín|Weihnachtszauber Gendarmenmarkt": {f:"2026-11-23",t:"2026-12-31",web:"https://www.berlin.de/weihnachtsmarkt/",tags:["program"],
      d:"Elegantní trh mezi dvěma dómy se po rekonstrukci náměstí vrací na své místo. Končí silvestrovskou oslavou s ohňostrojem, vstup je placený."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 26. 11. 2026 (kudyznudy.cz event calendar 2026 + city sources) ---------- */
(() => {
  const K = "https://www.kudyznudy.cz/";
  const U = {
    "Nový Jičín|Masarykovo náměstí": {f:"2026-11-28",t:"2026-12-23",n:"Adventní jarmark – Masarykovo náměstí",web:K+"akce/adventni-jarmark-v-novem-jicine",tags:["strom"]},
    "Karviná|Masarykovo náměstí": {f:"2026-11-29",t:"2026-12-23",n:"Vánoční jarmark – Masarykovo nám. (Fryštát)",web:K+"akce/vanocni-koledovani-v-karvine-nazivo",tags:["strom","program"],
      d:"Vánoční jarmark v historickém Fryštátu. Začíná 29. 11. slavnostním rozsvícením vánočního stromu."},
    "Vysoké Mýto|Náměstí Přemysla Otakara II.": {f:"2026-11-28",t:"2026-11-28",n:"Adventní kujebácký jarmark",h:"jen sobota 28. 11.",hv:1,web:K+"akce/adventni-jarmark-ve-vysokem-myte",
      d:"Jednodenní adventní jarmark na jednom z největších čtvercových náměstí v Česku."},
    "Mnichovo Hradiště|Masarykovo náměstí": {f:"2026-12-12",t:"2026-12-12",n:"Vánoční jarmark na náměstí",h:"jen sobota 12. 12.",hv:1,web:K+"akce/valdstejnske-vanoce"},
    "Slaný|Masarykovo náměstí": {f:"2026-12-11",t:"2026-12-18",days:["2026-12-11","2026-12-18"],n:"Adventní jarmark",h:"pátky 11. a 18. 12.",hv:1,
      d:"Adventní jarmark na Masarykově náměstí, jen ve dva prosincové pátky."},
    "Kadaň|Mírové náměstí": {f:"2026-11-28",t:"2026-11-28",n:"Advent v Kadani – vánoční trhy",h:"sobota 28. 11., 10:00–18:00",hv:1,web:K+"akce/advent-2",tags:["strom","program"],
      d:"Jednodenní vánoční trhy s vystoupením sborů a programem pro děti, večer rozsvícení stromu a ohňostroj."},
    "Most|1. náměstí": {f:"2026-11-27",t:"2026-12-31",h:"10:00–18:00",hv:1,web:"https://www.mesto-most.cz/"},
    "Teplice|Zámecké náměstí": {f:"2026-11-21",t:"2026-12-23",n:"Teplické Vánoce",web:"https://www.teplice.cz/",tags:["program"],
      d:"Teplické Vánoce v centru lázeňského města. Rozsvícení stromu a slet andělů v Galerii Teplice 21. 11. Přesné místo stánků ověřte na webu města."},
    "Beroun|Husovo náměstí": {f:"2026-11-29",t:"2026-12-20",n:"Berounský advent",web:"https://www.mesto-beroun.cz/",tags:["strom","program"],
      d:"Dřevěné stánky s vánočním zbožím a občerstvením a řada kulturních akcí na Husově náměstí."},
    "Chrudim|Resselovo náměstí": {f:"2026-11-29",t:"2026-12-23",n:"Adventní trhy – Resselovo náměstí",web:"https://www.chrudim.eu/",tags:["strom"]},
    "Jičín|Valdštejnovo náměstí": {f:"2026-11-28",t:"2026-11-29",n:"Valdštejnské adventní trhy",h:"so 28. 11. od 9:00 – ne 29. 11. do 14:30",hv:1,web:K+"akce/valdstejnske-adventni-trhy-v-jicine",tags:["strom"],
      d:"Tradiční dvoudenní jarmark s řemeslnými a regionálními výrobky a programem k rozsvícení stromu."},
    "Turnov|Náměstí Českého ráje": {f:"2026-12-12",t:"2026-12-13",n:"Vánoční řemeslnické trhy",h:"jen 12.–13. 12.",hv:1,web:K+"akce/vanocni-trhy-v-turnove",tags:["deti"],
      d:"Řemeslníci z celé republiky a doprovodný program pro děti i dospělé."},
    "Strakonice|Velké náměstí": {n:"Adventní trhy pod Rumpálem (hrad)",lat:49.2579,lng:13.8999,f:"2026-12-04",t:"2026-12-06",h:"jen 4.–6. 12.",hv:1,web:"https://www.strakonice.eu/",
      d:"Adventní trhy na nádvoří strakonického hradu pod věží Rumpál s ukázkami řemesel."},
  };
  const NEW = [
    {n:"Staročeský vánoční trh",c:"Tábor",cc:"CZ",lat:49.4136,lng:14.6577,f:"2026-12-12",t:"2026-12-13",h:"so 12. 12. 9:00 – ne 13. 12. 17:00",hv:1,
      web:K+"akce/starocesky-vanocni-trh-v-tabore",d:"Dvoudenní staročeský trh v historickém centru na Žižkově náměstí.",tags:["program"]},
    {n:"Zámecké adventní dny (zámek)",c:"Jindřichův Hradec",cc:"CZ",lat:49.1443,lng:15.0018,f:"2026-12-11",t:"2026-12-12",h:"jen 11.–12. 12.",hv:1,
      web:K+"akce/adventni-dny-jindrichuv-hradec-1",d:"Adventní dny v areálu státního hradu a zámku Jindřichův Hradec.",tags:["program"]},
    {n:"Vánoční jarmark ve Valašském muzeu",c:"Rožnov pod Radhoštěm",cc:"CZ",lat:49.4603,lng:18.1502,f:"2026-12-12",t:"2026-12-13",h:"jen 12.–13. 12.",hv:1,
      web:K+"akce/vanocni-jarmark-12",d:"Vánoční jarmark v Dřevěném městečku Valašského muzea v přírodě: lidová řemesla, koledy a valašské zvyky.",tags:["betlem","deti"]},
    {n:"Valašský mikulášský jarmek",c:"Valašské Klobouky",cc:"CZ",lat:49.1406,lng:18.0077,f:"2026-12-05",t:"2026-12-05",h:"jen sobota 5. 12.",hv:1,
      web:K+"akce/valassky-mikulassky-jarmek",d:"Už 33. ročník tradičního mikulášského jarmarku s valašskými řemesly a čerty.",tags:["deti"]},
    {n:"Polabské vánoční trhy (výstaviště)",c:"Lysá nad Labem",cc:"CZ",lat:50.2006,lng:14.8326,f:"2026-12-04",t:"2026-12-20",
      days:["2026-12-04","2026-12-05","2026-12-06","2026-12-11","2026-12-12","2026-12-13","2026-12-18","2026-12-19","2026-12-20"],h:"pá–ne 4.–6., 11.–13. a 18.–20. 12.",hv:1,
      web:"https://www.vylysa.cz/",d:"Velké vánoční trhy na výstavišti, tři prodloužené adventní víkendy: Mikulášské, Stříbrné a Zlaté trhy.",tags:["deti","program"]},
  ];
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
  window.MARKETS.push(...NEW.map(m => ({...m, v:1})));
})();

/* ---------- Verified 2026/27 data: update 27. 11. 2026 (kudyznudy.cz event calendar 2026) ---------- */
(() => {
  const K = "https://www.kudyznudy.cz/";
  const U = {
    "Telč|Advent v Telči": {n:"Adventní trhy v Panském dvoře",f:"2026-11-21",t:"2026-11-21",h:"jen 21. 11., 9:00–17:00",hv:1,web:K+"akce/adventni-trhy-v-panskem-dvore",tags:["unesco"],
      d:"Jednodenní adventní trh na nádvoří Panského dvora s desítkami stánků a charitativním Stromečkem přání (dárky lze nosit do 20. 12.)."},
    "Vrchlabí|Náměstí Míru": {n:"Krkonošské adventní trhy",f:"2026-12-04",t:"2026-12-06",h:"jen 4.–6. 12.",hv:1,web:K+"akce/krkonosske-vanoce",tags:["strom"],
      d:"Víkendové adventní trhy v centru Vrchlabí, v pátek 4. 12. slavnostní rozsvícení stromu s živou hudbou."},
    "Frýdek-Místek|Náměstí Svobody": {n:"Adventní trhy – náměstí Svobody (Místek)",f:"2026-11-29",t:"2026-12-23",web:K+"akce/adventni-trhy-frydek-mistek",tags:["strom","program"],
      d:"Adventní trhy a rozsvícení vánočních stromů na náměstích ve Frýdku i v Místku."},
    "Krnov|Hlavní náměstí": {n:"Adventní trhy",f:"2026-12-05",t:"2026-12-13",web:K+"aktuality/10-tipu-kam-vyrazit-na-vanocni-trhy"},
    "Mariánské Lázně|Lázeňská kolonáda": {n:"Adventní trhy na kolonádě",f:"2026-11-27",t:"2026-12-20",
      days:["2026-11-27","2026-11-28","2026-11-29","2026-12-04","2026-12-05","2026-12-06","2026-12-18","2026-12-19","2026-12-20"],h:"1., 2. a 4. adventní víkend",web:K+"akce/adventni-trhy-na-kolonade",tags:["strom","program"],
      d:"Adventní trhy na Lázeňské kolonádě o adventních víkendech: rozsvícení stromu 28. 11. před pavilonem Křížového pramene, mikulášská nadílka a Rybova mše vánoční."},
    "Loket|Náměstí T. G. Masaryka": {n:"Krušnohorské vánoční trhy na hradě",lat:50.1862,lng:12.7537,f:"2026-12-12",t:"2026-12-13",h:"12.–13. 12., 10:00–18:00",hv:1,web:K+"akce/advent-na-hrade-loket-vanocni-trhy",tags:["program","deti"],
      d:"Vánoční trhy na hradě Loket s divadlem, koncerty, dobovým tržištěm a vánočními dílnami."},
  };
  const NEW = [
    {n:"Vánoční jarmark na frýdeckém zámku",c:"Frýdek-Místek",cc:"CZ",lat:49.6863,lng:18.3477,f:"2026-12-06",t:"2026-12-06",h:"neděle 6. 12., 9:00–15:00",hv:1,
      web:K+"akce/vanocni-jarmark-na-frydeckem-zamku-6",d:"Jednodenní vánoční jarmark na zámku ve Frýdku.",v:1},
  ];
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
  window.MARKETS.push(...NEW);
})();

/* ---------- Verified 2026/27 data: update 29. 11. 2026 ---------- */
(() => {
  const U = {
    "Prostějov|Náměstí T. G. Masaryka": {n:"Vánoční jarmark – nám. T. G. Masaryka",f:"2026-11-25",t:"2026-12-23",web:"https://www.prostejov.eu/",tags:["kluziste","strom"],
      d:"Vánoční jarmark s kluzištěm na hlavním náměstí. Strom se rozsvítí 27. 11. v 17:00, některé stánky s občerstvením zůstanou do 26. 12."},
    "Chomutov|Náměstí 1. máje": {n:"Chomutovské Vánoce",f:"2026-11-28",t:"2026-12-23",h:"10:00–19:00",hv:1,web:"https://visit.chomutov.cz/kalendar/chomutovske-vanoce/",tags:["kolo","strom","program"],
      d:"Vánoční trh na náměstí 1. máje s vyhlídkovým kolem a vánočním parkem. Strom se rozsvítí 29. 11. s ohňostrojem, program Chomutovských Vánoc pokračuje do 3. 1."},
    "Jablonec nad Nisou|Mírové náměstí": {n:"Vánoční slavnosti",f:"2026-12-16",t:"2026-12-20",h:"st–so 10:00–20:00, ne 10:00–16:00",hv:1,web:"https://www.kulturajablonec.cz/akce/vanocni-slavnosti/",tags:["program"],
      d:"Pětidenní Vánoční slavnosti se 150 prodejci v centru Jablonce. Strom na Mírovém náměstí se rozsvítí už 29. 11."},
    "Kladno|Náměstí Starosty Pavla": {f:"2026-11-29",t:"2026-12-27",web:"https://www.kudyznudy.cz/akce/vanocni-trhy-na-namesti-starosty-pavla-v-kladne",tags:["strom","kolo","deti"],
      d:"Vánoční trhy s charitativním stromem přání, vyhlídkovým kolem a vláčkem. Strom se rozsvítí 29. 11. v 18:00, stánky zůstanou i tři dny po Štědrém dni."},
    "Uherské Hradiště|Masarykovo náměstí": {n:"Vánoční jarmark – Masarykovo náměstí",f:"2026-11-27",t:"2027-01-06",web:"https://www.kudyznudy.cz/akce/vanocni-cas-velky-jarmark",tags:["strom","program"],
      d:"Malý vánoční jarmark běží od 27. 11. do 6. 1., Velký vánoční jarmark s více stánky a programem od 12. do 22. 12. Strom se rozsvítí 27. 11."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 1. 12. 2026 ---------- */
(() => {
  const U = {
    "Litoměřice|Mírové náměstí": {n:"Adventní trhy – Mírové náměstí",f:"2026-12-11",t:"2026-12-22",h:"11:00–19:00",hv:1,web:"https://www.litomerice.cz/",tags:["strom","program"],
      d:"Adventní trhy na jednom z největších náměstí v Česku. Strom se rozsvítil už 29. 11., stánky jsou od 11. do 22. 12."},
    "Písek|Velké náměstí": {n:"Advent v Písku",f:"2026-11-29",t:"2027-01-03",web:"https://www.adventvpisku.cz/",tags:["kluziste","betlem","strom","program"],
      d:"Adventní městečko s kluzištěm zdarma a zimním kinem na Velkém náměstí. Velké řemeslné trhy 11.–13. 12. i v Karlově ulici a na Kamenném mostě."},
    "Kolín|Karlovo náměstí": {n:"Advent v Kolíně",f:"2026-11-29",t:"2026-12-20",web:"https://www.mukolin.cz/",tags:["kluziste","strom","deti"],
      d:"Stánky, tradiční kolotoč a kluziště na Karlově náměstí. Kluziště běží až do 6. 1."},
    "Havířov|Náměstí Republiky": {n:"Vánoční městečko",f:"2026-11-27",t:"2026-12-20",web:"https://havirov-info.cz/",tags:["strom"],
      d:"Vánoční městečko na náměstí Republiky, strom se rozsvítil 28. 11. v 17:00."},
    "Bratislava|Hlavné a Františkánske námestie": {f:"2026-11-26",t:"2027-01-03",h:"10:00–22:00",hv:1,web:"https://www.visitbratislava.com/sk/podujatia/bratislavske-vianocne-trhy/",tags:["strom","program","deti"],
      d:"Hlavní trh na Hlavném námestí, program na Františkánskom, rodinná zóna na Primaciálnom a další stánky na Hviezdoslavovom námestí. Lokše, cigánska pečienka a medovina."},
    "Košice|Vianočné trhy Hlavná ulica": {f:"2026-12-01",t:"2026-12-31",days:["2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],h:"9:00–21:00 (24.–25. 12. zavřeno)",hv:1,web:"https://www.kosice.sk/",tags:["strom","program"],
      d:"Stánky podél Hlavné ulice od Immaculaty po Dolnú bránu u katedrály sv. Alžběty. Další trhy: Staromestské na Dominikánskom námestí a Župné v Katově baště."},
    "Krakov|Targi Bożonarodzeniowe Rynek Główny": {f:"2026-11-27",t:"2027-01-01",h:"ne–čt 9–22, pá–so 9–23",web:"https://krakowportal.pl/jarmark-bozonarodzeniowy-w-krakowie-2026-kiedy-otwarcie-na-rynku-glownym/",tags:["unesco","program"],
      d:"Trh na největším středověkém náměstí Evropy, oscypek a pečené kaštany. Podle některých zdrojů potrvá až do 6. 1."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 3. 12. 2026 (neighbouring countries) ---------- */
(() => {
  const U = {
    "Bamberk|Weihnachtsmarkt Maxplatz": {f:"2026-11-24",t:"2026-12-23",web:"https://www.bamberg.info/"},
    "Erfurt|Weihnachtsmarkt Domplatz": {f:"2026-11-24",t:"2026-12-22",web:"https://www.erfurt-tourismus.de/",tags:["strom","betlem","kolo"]},
    "Würzburg|Weihnachtsmarkt": {f:"2026-11-27",t:"2026-12-23",web:"https://www.wuerzburg.de/"},
    "Zwickau|Hauptmarkt": {n:"Zwickauer Weihnachtsmarkt",f:"2026-12-02",t:"2026-12-22",web:"https://www.sachsen-tourismus.de/typisch-sachsen/weihnachten/weihnachtsmaerkte"},
    "Drážďany|Mittelaltermarkt Stallhof": {f:"2026-11-25",t:"2026-12-23",web:"https://www.dresden.de/",tags:["program"],
      d:"Středověký vánoční trh v historickém Stallhofu Drážďanského zámku: řemesla, ohně, medovina a dobová hudba. Vstup je placený."},
    "Kolín n. R.|Weihnachtsmarkt am Kölner Dom": {f:"2026-11-16",t:"2026-12-23",tags:["strom","program"],
      d:"Trh přímo pod katedrálou s obřím světelným baldachýnem. Neděli 22. 11. (Totensonntag) má zavřeno."},
    "Frankfurt n. M.|Weihnachtsmarkt am Römerberg": {f:"2026-11-23",t:"2026-12-22",web:"https://www.frankfurt-tourismus.de/"},
    "Stuttgart|Stuttgarter Weihnachtsmarkt": {f:"2026-11-25",t:"2026-12-23",web:"https://www.stuttgarter-weihnachtsmarkt.de/"},
    "Vídeň|Weihnachtsmarkt am Spittelberg": {f:"2026-11-13",t:"2026-12-23",h:"po–pá 14:00–21:30, so–ne a svátky 11:00–21:30",hv:1,web:"https://www.wien.info/en/now-on/christmas/christmas-markets-342664"},
    "Vídeň|Weihnachtsdorf Schloss Belvedere": {n:"K&K-Markt beim Belvedere",f:"2026-11-20",t:"2026-12-31",h:"po–pá 11–21, so–ne 10–21 (24. a 31. 12. do 17)",hv:1,web:"https://www.wien.info/en/now-on/christmas/christmas-markets-342664",
      d:"Vánoční trh před barokním Belvederem, s výhledem na zámek."},
    "Poznaň|Betlejem Poznańskie": {f:"2026-11-20",t:"2027-01-06",web:"https://www.poznan.pl/",tags:["program"],
      d:"Vánoční trh na Placu Wolności a od 21. 11. i na Starém Rynku. Další část Betlejem Poznańskie běží na výstavišti MTP do 20. 12."},
    "Gdaňsk|Jarmark Bożonarodzeniowy": {f:"2026-11-20",t:"2026-12-23",web:"https://www.gdansk.pl/",tags:["kolo","deti"],
      d:"Trh na Targu Węglowym, Královské cestě a v okolních ulicích, s kolotočem a výhledem na hradby."},
    "Varšava|Jarmark Bożonarodzeniowy": {n:"Jarmark Warszawski – Plac Defilad",lat:52.2318,lng:21.0060,f:"2026-11-20",t:"2027-01-06",web:"https://warszawa.pl/",tags:["program"],
      d:"Hlavní varšavský vánoční trh na Placu Defilad a Placu Centralnym pod Palácem kultury a vědy."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 5. 12. 2026 ---------- */
(() => {
  const U = {
    "Žilina|Vianočné trhy Mariánske námestie": {f:"2026-11-26",t:"2027-01-01",tags:["program"],web:"https://www.zilina.sk/",
      d:"Vánoční trhy na náměstí s podloubím pod katedrálou. Letos s tanečním pavilonem."},
    "Trnava|Trnavské Vianoce": {n:"Advent na Trojičnom námestí",f:"2026-11-27",t:"2026-12-22",tags:["program"],web:"https://www.trnava.sk/",
      d:"Adventní trhy na Trojičnom námestí. Od 18. do 20. 12. se konají středověké vánoční trhy."},
    "Řezno|Christkindlmarkt Neupfarrplatz": {f:"2026-11-23",t:"2026-12-23",web:"https://www.regensburg.de/"},
    "Chemnitz|Weihnachtsmarkt": {f:"2026-11-27",t:"2026-12-23",web:"https://www.chemnitz.de/",tags:["program"],
      d:"Krušnohorský vánoční trh s velkou pyramidou. Hornický průvod (Bergparade) v sobotu 28. 11."},
    "Zhořelec|Schlesischer Christkindelmarkt": {f:"2026-12-04",t:"2026-12-20",web:"https://www.goerlitz.de/",
      d:"Slezský vánoční trh na Untermarktu. Od 11. do 13. 12. Brückenadvent na mostě do polského Zgorzelce."},
    "Zittau|Markt": {n:"Zittauer Weihnachtsmarkt mit Lichterfest",f:"2026-12-05",t:"2026-12-13",web:"https://www.sachsen-tourismus.de/typisch-sachsen/weihnachten/weihnachtsmaerkte"},
    "St. Wolfgang|Wolfgangseer Advent": {f:"2026-11-20",t:"2026-12-20",days:["2026-11-20","2026-11-21","2026-11-22","2026-11-25","2026-11-26","2026-11-27","2026-11-28","2026-11-29","2026-12-02","2026-12-03","2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-16","2026-12-17","2026-12-18","2026-12-19","2026-12-20"],h:"st–ne a 7.–8. 12.",tags:["program"]},
    "Zakopane|Krupówki": {n:"Jarmark Bożonarodzeniowy – Plac Niepodległości",lat:49.2965,lng:19.9530,f:"2026-11-26",t:"2026-12-30",web:"https://www.rmf24.pl/regiony/zakopane/news-jarmark-bozonarodzeniowy-zakopane-2026-program-termin-i-miej,nIdn,1027727",
      d:"Vánoční jarmark pod Tatrami na Placu Niepodległości, kousek od Krupówek. Oscypek a horalské speciality."},
    "Vratislav|Jarmark Bożonarodzeniowy": {d:"Jeden z nejhezčích trhů v Polsku na Rynku a ulici Świdnické, 24. a 25. 12. zavřeno. Hledejte vratislavské trpaslíky!"},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 7. 12. 2026 ---------- */
(() => {
  const U = {
    "Trutnov|Krakonošovo náměstí": {n:"Trutnovské Vánoce – trhy na Krakonošově náměstí",f:"2026-12-11",t:"2026-12-20",web:"https://www.trutnov.cz/",tags:["strom","program"],
      d:"Stánky na Krakonošově náměstí denně od 11. do 20. 12., další trhy v centru UFFO. Krampus průvod 19. 12. v 17:00."},
    "Havlíčkův Brod|Havlíčkovo náměstí": {n:"Vánoční trhy na Havlíčkově náměstí",f:"2026-12-16",t:"2026-12-23",h:"9:00–19:00",hv:1,web:"https://tic.muhb.cz/",tags:["program","deti"],
      d:"Vánoční trhy s kulturním programem a tvořivými dílnami. Řemeslný jarmark ve Staré radnici 13. 12."},
    "Přerov|Masarykovo náměstí": {n:"Vánoční trhy – nám. T. G. Masaryka",f:"2026-11-29",t:"2027-01-01",web:"https://www.prerov.eu/",tags:["kluziste","strom","program"],
      d:"16 stánků, kluziště a světelná show s videomappingem."},
    "Šumperk|Náměstí Míru": {n:"Adventní trhy u radnice",f:"2026-11-29",t:"2026-12-26",web:"https://www.sumperk.cz/",tags:["kluziste","program"],
      d:"Adventní trhy, koncerty a kluziště pod širým nebem na náměstí Míru u radnice."},
    "Třinec|Náměstí Svobody": {n:"Vánoční jarmark",f:"2026-11-29",t:"2026-11-29",h:"jen 29. 11., 10:00–18:30",hv:1,web:"https://www.trisia.cz/vanocni-jarmark-2026/",
      d:"Jednodenní vánoční jarmark na náměstí Svobody a v prostorách Trisie a kina Kosmos, s rozsvícením stromu."},
    "Český Těšín|Náměstí ČSA": {n:"Vánoční Těšín",f:"2026-11-27",t:"2026-12-18",tags:["strom","deti"],
      d:"Adventní program a jarmark na náměstí ČSA. Na polské straně v Cieszyně je trh od 1. do 23. 12."},
    "Hodonín|Masarykovo náměstí": {n:"Vánoční jarmark",f:"2026-11-29",t:"2026-12-20",web:"https://www.dkhodonin.eu/",
      d:"Řemeslný vánoční jarmark v plátěných stáncích, prodejci se střídají po týdnech a víkendech."},
    "Břeclav|Náměstí T. G. Masaryka": {n:"Břeclavské Vánoce (sady 28. října)",f:"2026-12-12",t:"2026-12-20",web:"https://breclav.eu/kultura-kalendar-akci/breclavske-vanoce",
      d:"Devítidenní vánoční jarmark v sadech 28. října. Rukodělné trhy v KD Delta 5.–6. 12."},
    "Vyškov|Masarykovo náměstí": {n:"Vánoční trhy",f:"2026-12-13",t:"2026-12-23",web:"https://www.vyskov-mesto.cz/",tags:["program"]},
    "Blansko|Náměstí Republiky": {n:"Blanenské Vánoce",f:"2026-11-25",t:"2026-12-24",web:"https://www.kulturablansko.cz/",tags:["strom","program"]},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 9. 12. 2026 ---------- */
(() => {
  const U = {
    "Děčín|Masarykovo náměstí": {f:"2026-11-28",t:"2026-12-31",h:"denně od 13:00",web:"https://www.mmdecin.cz/deni-ve-meste/5629-advent-nabidne-trhy-rozsviceni-stromu-vanocni-ulicku-ci-stezku",tags:["strom","program"],
      d:"Vánoční trhy na Masarykově náměstí a Vánoční ulička v Křížové ulici. Strom se rozsvítil 29. 11."},
    "Česká Lípa|Náměstí T. G. Masaryka": {n:"Adventní trhy na náměstí",f:"2026-11-30",t:"2026-12-23",web:"https://www.cl-kultura.cz/",tags:["strom"],
      d:"Adventní stánky na náměstí T. G. Masaryka po celý advent. Samostatné vánoční trhy v ambitu muzea 2.–6. 12."},
    "Vsetín|Dolní náměstí": {n:"Advent na Vsetíně – náměstí Svobody",lat:49.3395,lng:17.9935,f:"2026-12-04",t:"2026-12-31",web:"https://www.dkvsetin.cz/prodejni-jarmarky-a-farmarske-trhy",tags:["strom","program"],
      d:"Stánkový prodej na náměstí Svobody a adventní program až do Silvestra. Stromy se rozsvítily 29. 11."},
    "Jindřichův Hradec|Náměstí Míru": {n:"Vánoční trhy na náměstí Míru",f:"2026-12-05",t:"2026-12-06",h:"5.–6. 12., 10:00–17:00",hv:1,web:"https://infocentrum.jh.cz/",
      d:"Adventní víkend s vánočními trhy na náměstí a Zámeckými adventními dny na hradě a zámku."},
    "Třeboň|Masarykovo náměstí": {n:"Adventní trhy",f:"2026-11-28",t:"2026-12-19",days:["2026-11-28","2026-12-12","2026-12-19"],h:"28. 11., 12. a 19. 12.",tags:["strom"],
      d:"Adventní trhy na náměstí, 28. 11. s akcí Třeboň plná andělů a rozsvícením stromu. Řemeslné trhy na zámeckém nádvoří 5.–6. 12."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 11. 12. 2026 ---------- */
(() => {
  const U = {
    "Praha|Náměstí Jiřího z Poděbrad": {f:"2026-11-28",t:"2026-12-23",tags:["strom"]},
    "Opolí|Rynek": {f:"2026-11-27",t:"2026-12-23",web:"https://www.opole.pl/"},
    "Banská Bystrica|Námestie SNP": {f:"2026-11-27",t:"2026-12-31",web:"https://www.banskabystrica.sk/",tags:["strom","program"],
      d:"Vánoční trhy na námestí SNP a námestí Š. Moysesa, stánky otevřené dlouho do večera. Strom se rozsvítil až na Mikuláše."},
    "Trenčín|Mierové námestie": {f:"2026-11-27",t:"2026-12-23",tags:["strom","program"],
      d:"Vánoční trhy na Mierovom námestí, Hviezdoslavově ulici a Štúrově náměstí. Trenčín je letos Evropským hlavním městem kultury."},
    "Rothenburg ob der Tauber|Reiterlesmarkt": {f:"2026-11-20",t:"2026-12-23",h:"ne–čt 11–19, pá–so 11–20 (22. 11. zavřeno)",hv:1,web:"https://www.rothenburg-tourismus.de/reiterlesmarkt",
      d:"Středověké městečko obehnané hradbami a jeho tradiční Reiterlesmarkt. Slavnostní zahájení s postavou Reiterle 27. 11. v 17:00."},
    "Klagenfurt|Christkindlmarkt Neuer Platz": {f:"2026-11-14",t:"2026-12-24"},
    "Villach|Hauptplatz": {n:"Villacher Advent",f:"2026-11-13",t:"2026-12-31",d:"Adventní trhy v centru Villachu: Marktadvent, Hüttenadvent a Kunstadvent."},
    "Steyr|Christkindlmarkt": {n:"Adventdorf am Stadtplatz",f:"2026-11-13",t:"2026-12-24",
      d:"Adventní vesnička na gotickém Stadtplatzu. Christkindlmarkt na Promenade běží do 20. 12., nedaleká obec Christkindl má vánoční poštu."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 13. 12. 2026 ---------- */
(() => {
  const U = {
    "Katovice|Jarmark Bożonarodzeniowy": {f:"2026-11-20",t:"2027-01-10",web:"https://www.wkatowicach.eu/",tags:["kluziste","program"],
      d:"Vánoční trh na Rynku a Placu Obrońców Katowic s kluzištěm a osmi tematickými víkendy. Samostatný trh v Nikiszowci jen 11.–13. 12."},
    "Budyšín|Wenzelsmarkt": {f:"2026-11-27",t:"2026-12-22",h:"ne–čt 11–20, pá–so 11–21",hv:1,web:"https://www.wenzelsmarkt-bautzen.de/",
      d:"643. ročník jednoho z nejstarších trhů v Německu na Hauptmarktu, Reichenstraße a Kornmarktu, s lužickosrbskými tradicemi."},
    "Annaberg-Buchholz|Weihnachtsmarkt": {f:"2026-11-27",t:"2026-12-23"},
    "Seiffen|Weihnachtsmarkt": {f:"2026-11-27",t:"2026-12-20"},
    "Luhačovice|Lázeňské náměstí": {n:"Vánoční jarmark před radnicí",f:"2026-11-28",t:"2026-11-28",h:"jen 28. 11., 10:00–18:00",hv:1,tags:["strom"],
      d:"Tradiční jednodenní vánoční jarmark s punčem, zabijačkovými specialitami a rozsvícením stromu."},
    "Uherský Brod|Masarykovo náměstí": {n:"Kateřinský jarmark",f:"2026-11-27",t:"2026-11-28",h:"jen 27.–28. 11.",hv:1,tags:["strom"],
      d:"19. ročník Kateřinského jarmarku, 28. 11. rozsvícení stromu."},
    "Jeseník|Masarykovo náměstí": {n:"Adventní farmářské trhy",f:"2026-12-12",t:"2026-12-12",h:"jen 12. 12., 9:00–16:00",hv:1,web:"https://www.kudyznudy.cz/akce/adventni-jarmark-13"},
    "Bohumín|Masarykovo náměstí": {n:"Vánoční jarmark",f:"2026-11-28",t:"2026-11-28",h:"jen 28. 11., 8:00–15:00",hv:1,web:"https://www.bohumin.cz/",tags:["deti"],
      d:"Jednodenní jarmark s asi 70 stánky, dílničkami a Ježíškovou poštou na náměstí a ve foyer kina."},
    "Nitra|Svätoplukovo námestie": {n:"Nitrianske vianočné mestečko",f:"2026-11-27",t:"2026-12-31",web:"https://nitra.sk/vianoce2026/",tags:["strom","program"],
      d:"Třicet stánků na Svätoplukovom námestí. Slavnostní otevření 29. 11. se Světelným průvodem z Nitranského hradu."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 15. 12. 2026 ---------- */
(() => {
  const U = {
    "Znojmo|Masarykovo náměstí": {n:"Znojemský advent",f:"2026-11-29",t:"2026-12-31",web:"https://www.kudyznudy.cz/akce/znojemsky-advent-a-vanoce",tags:["kolo","program"],
      d:"Znojemský advent na Masarykově náměstí: zimní kino, ovečky a vyhlídkové kolo."},
    "Litomyšl|Smetanovo náměstí": {n:"Andělské adventní neděle",f:"2026-11-29",t:"2026-12-20",days:["2026-11-29","2026-12-06","2026-12-13","2026-12-20"],h:"jen adventní neděle",web:"https://www.litomysl.cz/",tags:["betlem","program","unesco"],
      d:"Čtyři adventní neděle s gurmánským trhem, výstavou betlémů a programem na náměstí."},
    "Augsburg|Christkindlesmarkt": {f:"2026-11-23",t:"2026-12-24",h:"ne–čt 10–20, pá–so 10–21:30 (24. 12. do 14)",hv:1,web:"https://www.augsburg.de/",tags:["program"]},
    "St. Pölten|Rathausplatz": {n:"Christkindlmarkt am Rathausplatz",f:"2026-11-20",t:"2026-12-23",h:"po–čt 16–21, pá–ne 13–21",hv:1},
    "Lodž|Ulica Piotrkowska": {f:"2026-11-28",t:"2026-12-23",d:"Jarmark na ulici Piotrkowské mezi pasážemi Rubinsteina a Schillera."},
    "Lublin|Plac Zamkowy": {n:"Jarmark Bożonarodzeniowy – Staré Město",f:"2026-12-17",t:"2026-12-20"},
    "Štětín|Plac Solidarności": {n:"Jarmark Bożonarodzeniowy – Plac Lotników",lat:53.4302,lng:14.5487,f:"2026-11-27",t:"2026-12-22",
      d:"Vánoční trh na Placu Lotników, placu Adamowicza a Aleji Kwiatowej."},
    "Jelenia Góra|Plac Ratuszowy": {f:"2026-12-11",t:"2026-12-13"},
    "Prešov|Hlavná ulica": {f:"2026-11-25",t:"2026-12-31",days:["2026-11-25","2026-11-26","2026-11-27","2026-11-28","2026-11-29","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31"],web:"https://www.gopresov.sk/",tags:["strom"],
      d:"Vánoční trhy na Hlavnej ulici, slavnostní otevření 25. 11. Na Štědrý den a 25. 12. zavřeno, pak pokračují do 31. 12."},
    "Banská Štiavnica|Vianočné trhy": {n:"Štjavnycký vjanočný jarmok (Kammerhof)",f:"2026-12-11",t:"2026-12-12",h:"jen 11.–12. 12.",hv:1,tags:["unesco"],
      d:"Řemeslný vánoční jarmark v historickém Kammerhofu v hornickém městě UNESCO."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 17. 12. 2026 ---------- */
(() => {
  const U = {
    "Toruň|Rynek Staromiejski": {f:"2026-11-20",t:"2027-01-06",tags:["unesco"],
      d:"Asi stovka stánků na Rynku Staromiejskim v gotickém městě UNESCO, s perníkovými atrakcemi – Toruň je proslulá perníkem."},
    "Hranice|Masarykovo náměstí": {n:"Vánoce v Hranicích",f:"2026-11-27",t:"2026-12-20",web:"https://www.kudyznudy.cz/akce/vanoce-v-hranicich-1",tags:["betlem","kluziste","strom"],
      d:"Vánoční trhy a kulturní program na Masarykově náměstí, nový dřevěný betlém v životní velikosti a bruslení zdarma."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();

/* ---------- Verified 2026/27 data: update 19. 12. 2026 ---------- */
(() => {
  const U = {
    "Pirna|Markt": {n:"Canalettomarkt",f:"2026-11-24",t:"2026-12-30",days:["2026-11-24","2026-11-25","2026-11-26","2026-11-27","2026-11-28","2026-11-29","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-12","2026-12-13","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-27","2026-12-28","2026-12-29","2026-12-30"],h:"po–čt 11–19, pá–so 11–21, ne 11–20",hv:1,web:"https://www.saechsische-schweiz.de/urlaub/winter/weihnachtsmaerkte",
      d:"Vánoční trh na tržním náměstí, které maloval Canaletto. Po Vánocích pokračuje 27.–30. 12., vstup zdarma."},
  };
  for (const m of window.MARKETS){
    const o = U[m.c + "|" + m.n];
    if (!o) continue;
    Object.assign(m, o); m.v = 1; delete m.est;
  }
})();
