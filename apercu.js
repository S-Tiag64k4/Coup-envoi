// Vraies données enregistrées le 25 décembre 2026 (suite dans calendrier.js).
// L'appli ne s'en sert que si elle n'arrive pas à joindre le service de scores.
const T = s => s.trim().split('\n').map(l => l.split('|'));
window.APERCU = {
  detail: {
    '401876368': {
      f: ['3-4-2-1', '4-2-3-1'],
      // numero|nom|poste|titulaire|entre|sorti
      j: [T(`
1|Dominik Greif|G|1||
19|Moussa Niakhaté|CD|1||
3|Nicolás Tagliafico|CD-L|1||59'
20|Felix Bacher|CD-R|1||71'
8|Corentin Tolisso|CM-L|1||
6|Tanner Tessmann|CM-R|1||
16|Abner|LM|1||
13|Zachary Athekame|RM|1||
18|Khalis Merah|F|1||83'
11|Keito Nakamura|CF-L|1||
7|Ernest Nuamah|CF-R|1||71'
99|Noah Nartey|SUB||59'|
21|Ruben Kluivert|SUB||71'|
26|Kail Boudache|SUB||71'|
45|Rémi Himbert|SUB||83'|`), T(`
1|Jeffrey de Lange|G|1||
21|Nayef Aguerd|CD-L|1||
4|CJ Egan-Riley|CD-R|1||
25|Ulisses Garcia|LB|1||65'
22|Timothy Weah|RB|1||
8|Himad Abdelli|AM|1||
6|Tochukwu Nnadi|LM|1||
23|Pierre-Emile Højbjerg|RM|1||
9|Amine Gouiri|F|1||
14|Igor Paixão|AM-L|1||
77|Amine Harit|AM-R|1||88'
46|Alexi Koum|SUB||65'|
74|Kelyann Bezahaf|SUB||88'|
11|Neal Maupay|SUB|||
7|Angel Gomes|SUB|||
48|Keyliane Abdallah|SUB|||
19|Geoffrey Kondogbia|SUB|||`)],
      ev: T(`
18'|goal|a|Amine Gouiri|Pierre-Emile Højbjerg
27'|goal|h|Zachary Athekame|
33'|yellow-card|h|Nicolás Tagliafico|
35'|penalty---scored|a|Amine Gouiri|
59'|substitution|h|Noah Nartey|Nicolás Tagliafico
65'|substitution|a|Alexi Koum|Ulisses Garcia
71'|substitution|h|Kail Boudache|Ernest Nuamah
71'|substitution|h|Ruben Kluivert|Felix Bacher
83'|substitution|h|Rémi Himbert|Khalis Merah
88'|substitution|a|Kelyann Bezahaf|Amine Harit`),
      s: {possessionPct:[60.9,39.1],totalShots:[27,6],shotsOnTarget:[7,3],blockedShots:[10,1],wonCorners:[11,2],totalPasses:[535,365],accuratePasses:[466,299],totalCrosses:[46,9],foulsCommitted:[11,13],yellowCards:[1,0],redCards:[0,0],offsides:[0,4],saves:[1,6],totalTackles:[20,14],interceptions:[7,10],totalClearance:[11,50]}
    }
  },
  // rang|equipe|id|sigle|J|G|N|P|BP|BC|Pts|zone
  tables: {
    'fra.1': T(`
1|Paris Saint-Germain|160|PSG|14|11|2|1|31|12|35|Champions League
2|Marseille|176|OM|14|9|0|5|29|18|27|Champions League
3|Paris FC|6851|PFC|14|7|3|4|21|13|24|Champions League
4|Lyon|167|LYO|14|7|2|5|20|15|23|Champions League qualifying
5|Monaco|174|MON|14|6|5|3|21|18|23|Europa League
6|Rennes|169|REN|14|7|2|5|32|30|23|Europa League
7|Lille|166|LIL|14|6|4|4|16|13|22|Conference League qualifying
8|Lorient|273|LOR|14|6|4|4|14|11|22|
9|Brest|6997|BRE|14|6|3|5|23|17|21|
10|Lens|175|RCL|14|6|2|6|25|20|20|
11|Nice|2502|NIC|14|6|2|6|22|19|20|
12|Toulouse|179|TOU|14|4|6|4|20|20|18|
13|Le Mans|2697|MNS|14|3|6|5|17|24|15|
14|Troyes|170|TRY|14|4|2|8|13|24|14|
15|Strasbourg|180|STR|14|4|1|9|21|27|13|
16|Auxerre|172|AUX|14|3|4|7|16|29|13|Relegation playoff
17|Angers|7868|ANG|14|3|2|9|13|30|11|Relegation
18|Le Havre|3236|HAC|14|2|2|10|14|28|8|Relegation`),
    'eng.1': T(`
1|Arsenal|359|ARS|16|11|4|1|28|14|37|Champions League
2|Man City|382|MNC|16|9|4|3|32|21|31|Champions League
3|Brighton|331|BHA|16|9|3|4|32|11|30|Champions League
4|Liverpool|364|LIV|16|8|5|3|23|16|29|Champions League
5|Leeds|357|LEE|16|7|6|3|22|12|27|Europa League
6|Brentford|337|BRE|16|6|7|3|29|17|25|
7|Aston Villa|362|AVL|16|6|7|3|29|23|25|
8|Newcastle|361|NEW|16|7|4|5|25|21|25|
9|Hull City|306|HUL|16|6|6|4|22|16|24|
10|Chelsea|363|CHE|16|7|2|7|30|29|23|
11|Bournemouth|349|BOU|16|6|5|5|22|22|23|
12|Tottenham|367|TOT|16|5|5|6|17|17|20|
13|Nottingham Forest|393|NFO|16|4|6|6|17|21|18|
14|Everton|368|EVE|16|4|6|6|18|23|18|
15|Coventry|388|COV|16|5|1|10|17|34|16|
16|Sunderland|366|SUN|16|3|5|8|14|25|14|
17|Fulham|370|FUL|16|2|7|7|15|23|13|
18|Crystal Palace|384|CRY|16|3|3|10|22|38|12|Relegation
19|Ipswich|373|IPS|16|3|3|10|18|35|12|Relegation
20|Man United|360|MAN|16|2|5|9|21|35|11|Relegation`),
    'esp.1': T(`
1|Barcelona|83|BAR|18|17|0|1|71|18|51|Champions League
2|Real Madrid|86|RMA|18|14|1|3|47|14|43|Champions League
3|Atlético Madrid|1068|ATM|18|12|2|4|39|22|38|Champions League
4|Real Betis|244|BET|17|9|4|4|29|25|31|Champions League
5|Sevilla|243|SEV|17|8|5|4|32|23|29|Champions League
6|Athletic Club|93|ATH|17|7|6|4|28|18|27|Europa League
7|Villarreal|102|VIL|17|8|3|6|29|21|27|Conference League qualifying
8|Real Sociedad|89|RSO|18|8|1|9|28|37|25|
9|Alavés|96|ALA|17|6|6|5|27|24|24|
10|Espanyol|88|ESP|17|5|6|6|19|17|21|Europa League
11|Rayo Vallecano|101|RAY|17|6|3|8|21|32|21|
12|Racing Santander|87|RAC|17|6|3|8|25|40|21|
13|Deportivo|90|DEP|17|4|7|6|20|27|19|
14|Osasuna|97|OSA|17|5|4|8|17|32|19|
15|Valencia|94|VAL|17|4|5|8|15|25|17|
16|Getafe|2922|GET|17|4|4|9|9|26|16|
17|Celta Vigo|85|CEL|17|2|8|7|14|21|14|
18|Levante|1538|LEV|17|2|7|8|22|31|13|Relegation
19|Elche|3751|ELC|17|2|6|9|17|28|12|Relegation
20|Málaga|99|MCF|17|0|5|12|15|43|5|Relegation`),
    'ita.1': T(`
1|Lazio|112|LAZ|16|13|3|0|40|15|42|Champions League
2|Internazionale|110|INT|16|11|4|1|48|25|37|Champions League
3|AC Milan|103|MIL|16|10|5|1|32|16|35|Champions League
4|AS Roma|104|ROM|16|10|3|3|41|17|33|Champions League
5|Como|2572|COM|16|10|3|3|26|14|33|Europa League
6|Juventus|111|JUV|16|8|3|5|27|17|27|Europa League
7|Frosinone|4057|FRO|16|8|3|5|37|32|27|Conference League qualifying
8|Bologna|107|BOL|16|7|4|5|22|18|25|
9|Atalanta|105|ATA|16|6|5|5|30|29|23|
10|Napoli|114|NAP|16|5|6|5|22|18|21|
11|Torino|239|TOR|16|5|4|7|22|25|19|
12|Monza|4007|MON|16|6|1|9|26|31|19|
13|Cagliari|2925|CAG|16|5|2|9|11|22|17|
14|Genoa|3263|GEN|16|5|2|9|15|27|17|
15|Sassuolo|3997|SAS|16|4|3|9|22|34|15|
16|Lecce|113|LEC|16|4|1|11|15|33|13|
17|Fiorentina|109|FIO|16|3|3|10|21|34|12|
18|Udinese|118|UDI|16|3|3|10|18|33|12|Relegation
19|Venezia|17530|VEN|16|3|2|11|11|28|11|Relegation
20|Parma|115|PAR|16|3|2|11|12|30|11|Relegation`),
    'ger.1': T(`
1|Bayer Leverkusen|131|B04|14|10|1|3|36|20|31|Champions League
2|SC Freiburg|126|SCF|14|9|3|2|30|15|30|Champions League
3|Borussia Dortmund|124|DOR|14|9|3|2|23|13|30|Champions League
4|Bayern Munich|132|MUN|14|8|5|1|34|13|29|Champions League
5|RB Leipzig|11420|RBL|14|8|1|5|38|23|25|Europa League
6|FC Augsburg|3841|FCA|14|6|3|5|34|27|21|Europa League
7|SV Elversberg|10388|ELV|14|6|2|6|27|28|20|Conference League qualifying
8|Eintracht Frankfurt|125|SGE|14|5|5|4|23|29|20|
9|TSG Hoffenheim|7911|TSG|14|6|1|7|25|25|19|
10|Werder Bremen|137|SVW|14|5|4|5|25|25|19|
11|FC Cologne|122|KOE|14|4|5|5|22|20|17|
12|Mainz|2950|M05|14|5|2|7|27|30|17|
13|VfB Stuttgart|134|VFB|14|5|2|7|22|25|17|
14|Hamburg SV|127|HSV|14|5|2|7|14|29|17|
15|SC Paderborn 07|3307|SCP|14|3|4|7|19|24|13|
16|Schalke 04|133|S04|14|3|4|7|11|22|13|Relegation playoff
17|1. FC Union Berlin|598|FCU|14|1|4|9|12|37|7|Relegation
18|Borussia Mönchengladbach|268|BMG|14|1|3|10|19|36|6|Relegation`),
    'uefa.champions': T(`
1|Real Madrid|86|RMA|6|6|0|0|22|10|18|Round of 16
2|Barcelona|83|BAR|6|5|0|1|20|8|15|Round of 16
3|Paris Saint-Germain|160|PSG|6|4|2|0|23|8|14|Round of 16
4|Como|2572|COM|6|4|1|1|20|6|13|Round of 16
5|Real Betis|244|BET|6|4|1|1|10|6|13|Round of 16
6|Borussia Dortmund|124|DOR|6|4|1|1|10|7|13|Round of 16
7|Liverpool|364|LIV|6|4|0|2|18|12|12|Round of 16
8|Sporting CP|2250|SCP|6|3|2|1|10|6|11|Round of 16
9|Arsenal|359|ARS|6|3|2|1|11|8|11|Playoff
10|Aston Villa|362|AVL|6|3|1|2|13|8|10|Playoff
11|Man City|382|MNC|6|3|1|2|15|11|10|Playoff
12|Galatasaray|432|GAL|6|3|1|2|12|12|10|Playoff
13|Internazionale|110|INT|6|3|0|3|11|8|9|Playoff
14|FC Porto|437|FCP|6|3|0|3|9|8|9|Playoff
15|Club Brugge|570|BRU|6|3|0|3|12|12|9|Playoff
16|Villarreal|102|VIL|6|3|0|3|13|16|9|Playoff
17|Fenerbahce|436|FEN|6|2|3|1|9|13|9|Playoff
18|Bayern Munich|132|MUN|6|2|2|2|16|12|8|Playoff
19|Atlético Madrid|1068|ATM|6|2|2|2|7|6|8|Playoff
20|Man United|360|MAN|6|2|2|2|11|11|8|Playoff
21|Shakhtar Donetsk|493|SHK|6|2|1|3|7|5|7|Playoff
22|LASK Linz|4411|LAS|6|2|1|3|12|12|7|Playoff
23|VfB Stuttgart|134|VFB|6|2|1|3|7|7|7|Playoff
24|Viking FK|510|VFK|6|2|1|3|12|14|7|Playoff
25|Napoli|114|NAP|6|2|1|3|10|14|7|Eliminated
26|RB Leipzig|11420|RBL|6|2|1|3|9|13|7|Eliminated
27|Lille|166|LIL|6|2|1|3|7|11|7|Eliminated
28|Bodo/Glimt|2980|BOD|6|2|1|3|5|13|7|Eliminated
29|AS Roma|104|ROM|6|1|3|2|12|10|6|Eliminated
30|Lens|175|RCL|6|2|0|4|9|19|6|Eliminated
31|PSV Eindhoven|148|PSV|6|1|2|3|5|10|5|Eliminated
32|Slavia Prague|494|SLP|6|1|1|4|10|13|4|Eliminated
33|AEK Athens|887|AEK|6|1|1|4|8|15|4|Eliminated
34|Feyenoord Rotterdam|142|FEY|6|1|0|5|6|15|3|Eliminated
35|Sabah FK|21922|SAB|6|1|0|5|7|18|3|Eliminated
36|Slovan Bratislava|521|SLB|6|0|0|6|1|22|0|Eliminated`)
  },
  buteurs: {
    'fra.1': [T(`
Esteban Lepaul|Rennes|12
Amine Gouiri|Marseille|11
Lassine Sinayoko|Paris FC|9
Elye Wahi|Nice|9
Cameron Archer|Auxerre|7
Boulaye Dia|Rennes|7
Ludovic Ajorque|Brest|6
Louis Mafouta|Le Mans|6
Josh Maja|Le Havre|6
Ferran Torres|Paris Saint-Germain|6
Casper Tengstedt|Toulouse|6
Amine El Ouazzani|Angers|6`), T(`
Florian Thauvin|Lens|9
Cristian Cásseres Jr.|Toulouse|6
Mahamadou Nagida|Rennes|5
Lassine Sinayoko|Paris FC|5
Amine Gouiri|Marseille|4
Jonathan Clauss|Nice|4
Gessime Yassine|Strasbourg|4
Corentin Tolisso|Lyon|4
Zachary Athekame|Lyon|3
Branco van den Boomen|Angers|3
Gauthier Hein|Nice|3
Kandet Diawara|Troyes|3`)]
  }
};
