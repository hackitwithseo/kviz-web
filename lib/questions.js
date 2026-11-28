// Banka otázek – dějepis: Kultura 17. a 18. století (učebnice str. 32–39).
// Každý řádek: [obtížnost, otázka, možnost A, B, C, D, index správné (0-3)]
// ---------------------------------------------------------------

const RAW = [
  // ---------- JEDNODUCHÉ ----------
  ['easy', 'Ve kterých stoletích měl barokní sloh vrchol?', '15. a 16. století', '16. a 17. století', '17. a 18. století', '18. a 19. století', 2],
  ['easy', 'Co původně znamená slovo baroko?', 'Kamenný most', 'Nový svět', 'Nepravidelná perla', 'Zlatý věk', 2],
  ['easy', 'Který církevní řád silně ovlivnil barokní umění a vzdělávání?', 'Františkáni', 'Jezuité', 'Dominikáni', 'Benediktini', 1],
  ['easy', 'Na co kladlo baroko největší důraz?', 'Na strohou jednoduchost', 'Na city, nadsázku a symboliku', 'Na přesné proporce antiky', 'Na funkčnost staveb', 1],
  ['easy', 'Kdo byl Jan Blažej Santini-Aichel?', 'Sochař', 'Barokní architekt', 'Barokní malíř', 'Skladatel', 1],
  ['easy', 'Pro kterého malíře je typický šerosvit (práce se světlem a stínem)?', 'Petr Brandl', 'Antonio Canova', 'Diego Velázquez', 'Rembrandt van Rijn', 3],
  ['easy', 'Kteří dva sochaři vytvořili řadu soch na Karlově mostě?', 'Canova a Thorvaldsen', 'Bernini a Michelangelo', 'Škréta a Brandl', 'Braun a Brokoff', 3],
  ['easy', 'Který hudební žánr vznikl v období baroka?', 'Symfonie', 'Opera', 'Jazz', 'Valčík', 1],
  ['easy', 'Kdo složil Čtvero ročních období?', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Georg Friedrich Händel', 'Antonio Vivaldi', 3],
  ['easy', 'Kdo složil Braniborské koncerty?', 'Ludwig van Beethoven', 'Jan Dismas Zelenka', 'Johann Sebastian Bach', 'Antonio Vivaldi', 2],
  ['easy', 'Kdo složil oratorium Mesiáš?', 'Antonio Vivaldi', 'Joseph Haydn', 'Adam Michna z Otradovic', 'Georg Friedrich Händel', 3],
  ['easy', 'Čím je typické rokoko?', 'Přísnou symetrií a strohostí', 'Hravostí, jemností a bohatou výzdobou', 'Úplným odmítnutím výzdoby', 'Napodobováním Egypta', 1],
  ['easy', 'Kdy se v Evropě prosadil klasicismus?', 'Až po roce 1900', 'V 16. století', 'V první polovině 18. století', 'Ve druhé polovině 18. století', 3],
  ['easy', 'Čím se klasicismus inspiroval?', 'Egyptem', 'Barokem', 'Gotikou', 'Antikou – Řeckem a Římem', 3],
  ['easy', 'Kdo namaloval obraz Přísaha Horatiů?', 'Rembrandt van Rijn', 'Petr Brandl', 'Diego Velázquez', 'Jacques-Louis David', 3],
  ['easy', 'Který sochař vytvořil sousoší Amor a Psyché?', 'Matyáš Bernard Braun', 'Gian Lorenzo Bernini', 'Antonio Canova', 'Bertel Thorvaldsen', 2],
  ['easy', 'Co byl empír?', 'Divadelní hra', 'Styl vycházející z antických vzorů, spojený s Napoleonem', 'Hudební žánr 17. století', 'Způsob malby šerosvitem', 1],
  ['easy', 'Který zámek je u nás příkladem empírové stavby?', 'Konopiště', 'Hluboká', 'Kačina', 'Karlštejn', 2],
  ['easy', 'Kdo napsal Robinson Crusoe?', 'Daniel Defoe', 'Molière', 'Carlo Goldoni', 'Jonathan Swift', 0],
  ['easy', 'Kdo napsal Gulliverovy cesty?', 'Daniel Defoe', 'Jonathan Swift', 'Molière', 'Jean Racine', 1],
  ['easy', 'Čím byl Molière?', 'Německý skladatel', 'Francouzský dramatik a herec', 'Italský malíř', 'Anglický vědec', 1],
  ['easy', 'Kdo napsal komedii Sluha dvou pánů?', 'William Shakespeare', 'Jean-Baptiste Poquelin', 'Molière', 'Carlo Goldoni', 3],
  ['easy', 'Kdo složil Malou noční hudbu?', 'Wolfgang Amadeus Mozart', 'Joseph Haydn', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 0],
  ['easy', 'Kdo složil Měsíční sonátu?', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Antonio Vivaldi', 'Jan Dismas Zelenka', 1],
  ['easy', 'Který vědec formuloval zákon všeobecné gravitace?', 'Galileo Galilei', 'Isaac Newton', 'Carl Linné', 'Antoine Laurent Lavoisier', 1],
  ['easy', 'Kdo zavedl dvouslovné (binomické) názvosloví v biologii?', 'Antoine Laurent Lavoisier', 'Charles Darwin', 'Isaac Newton', 'Carl Linné', 3],
  ['easy', 'Kdo napsal operu Don Giovanni?', 'Wolfgang Amadeus Mozart', 'Christoph Willibald Gluck', 'Antonio Vivaldi', 'Ludwig van Beethoven', 0],
  ['easy', 'Kdo stál u základů spisovné češtiny a vydal první mluvnici?', 'Josef Dobrovský', 'Václav Matěj Kramérius', 'Jan Ámos Komenský', 'Bedřich Smetana', 0],
  ['easy', 'Kdo založil Českou expedici, která vydávala knihy v češtině?', 'Josef Jungmann', 'Josef Dobrovský', 'Václav Matěj Kramérius', 'Karel Hynek Mácha', 2],
  ['easy', 'Který malíř baroka působil jako dvorní malíř ve Španělsku?', 'Rembrandt van Rijn', 'Karel Škréta', 'Peter Paul Rubens', 'Diego Velázquez', 3],
  // ---------- TĚŽŠÍ ----------
  ['hard', 'Kteří dva architekti jsou nejvýznamnějšími představiteli baroka v českých zemích?', 'Canova a Thorvaldsen', 'David a Kupecký', 'Brandl a Škréta', 'Santini-Aichel a Dientzenhoferové', 3],
  ['hard', 'Čím je jedinečný styl Jana Blažeje Santiniho-Aichla?', 'Spojuje gotické prvky s barokní výzdobou (barokní gotika)', 'Staví výhradně z mramoru', 'Napodobuje egyptské chrámy', 'Používá jen dřevo', 0],
  ['hard', 'Kteří čeští malíři patří k vrcholu barokního malířství u nás?', 'Václav Hollar a Petr Brandl', 'Karel Škréta a Petr Brandl', 'Josef Mánes a Antonín Chittussi', 'Jan Kupecký a Karel Škréta', 1],
  ['hard', 'Kdo byl Jan Kupecký?', 'Český skladatel', 'Francouzský dramatik', 'Český barokní portrétista působící v cizině', 'Italský sochař', 2],
  ['hard', 'Čím je charakteristická barokní architektura oproti renesanční?', 'Dynamikou, iluzí pohybu a hrou světla a stínu', 'Naprostou absencí výzdoby', 'Návratem k antickým chrámům', 'Jednoduchostí a klidem', 0],
  ['hard', 'Kteří skladatelé patří mezi české barokní autory?', 'Adam Michna z Otradovic, Pavel Josef Vejvanovský, Jan Dismas Zelenka', 'Mozart, Beethoven, Haydn', 'Smetana, Dvořák, Janáček', 'Vivaldi, Bach, Händel', 0],
  ['hard', 'V které zemi se zrodila opera a kde působil Antonio Vivaldi?', 'V Anglii', 'V Itálii', 'Ve Francii', 'V Německu', 1],
  ['hard', 'Jak se jmenoval původně Molière?', 'Jean Racine', 'Pierre Corneille', 'Jean-Baptiste Poquelin', 'Carlo Goldoni', 2],
  ['hard', 'Která hra NENÍ od Molièra?', 'Tartuffe', 'Zdravý nemocný', 'Mirandolina', 'Lakomec', 2],
  ['hard', 'Co byla komedie dell’arte?', 'Improvizované divadlo s typickými postavami (harlekýn, kolombína)', 'Dvorská opera', 'Církevní hra o světcích', 'Tragédie psaná v latině', 0],
  ['hard', 'Kterou hru napsal Carlo Goldoni?', 'Gulliverovy cesty', 'Poprask na laguně', 'Lakomec', 'Robinson Crusoe', 1],
  ['hard', 'Které tři typy řeckých sloupů rozlišuje klasicismus?', 'Malý, střední, velký', 'Kulatý, hranatý, šikmý', 'Dórský, jónský, korintský', 'Řecký, římský, egyptský', 2],
  ['hard', 'Co přinesl klasicismus do architektury měst?', 'Jen kostely a kláštery', 'Hradby a bašty', 'Výhradně zámecké parky', 'Muzea, galerie, školy a činžovní domy – důraz na funkčnost', 3],
  ['hard', 'Které stavby jsou typické pro klasicismus?', 'Muzea, galerie, školy, činžovní domy', 'Katedrály s gotickými oblouky', 'Barokní kostely s kopulemi', 'Hrady s věžemi', 0],
  ['hard', 'Co je typické pro francouzský park, jaký je u Versailles?', 'Vodní plochy bez cest', 'Pravidelná symetrie, rovné cesty a stříhané dřeviny', 'Divoká, neuspořádaná příroda', 'Jen ovocné sady', 1],
  ['hard', 'Čím byl empír ovlivněn kromě antiky?', 'Barokní hudbou', 'Čínským uměním', 'Egyptskou výpravou Napoleona Bonaparteho', 'Gotikou', 2],
  ['hard', 'Který dánský sochař patří ke klasicismu?', 'Antonio Canova', 'Matyáš Bernard Braun', 'Gian Lorenzo Bernini', 'Bertel Thorvaldsen', 3],
  ['hard', 'Jaké téma zpracovává Canovova socha Thésea?', 'Boj s kentaurem', 'Ukřižování', 'Tanec nymf', 'Jízdu na koni', 0],
  ['hard', 'Kdo zavedl moderní chemické názvosloví?', 'Robert Boyle', 'Antoine Laurent Lavoisier', 'Isaac Newton', 'Carl Linné', 1],
  ['hard', 'Které Mozartovy opery patří k nejznámějším?', 'Čtvero ročních období', 'Prodaná nevěsta', 'Don Giovanni, Figarova svatba, Kouzelná flétna', 'Mesiáš, Samson', 2],
  ['hard', 'Ve kterém městě Mozart rád působil a kde měl úspěch s Donem Giovannim?', 'V Paříži', 'V Londýně', 'V Benátkách', 'V Praze', 3],
  ['hard', 'Které dílo Mozarta zůstalo nedokončené?', 'Requiem', 'Malá noční hudba', 'Kouzelná flétna', 'Figarova svatba', 0],
  ['hard', 'Jak se nazývá Beethovenova Symfonie č. 5?', 'Nedokončená', 'Osudová', 'Z Nového světa', 'Pastorální', 1],
  ['hard', 'Který hudební druh je typický pro klasicismus?', 'Gregoriánský chorál', 'Šanson', 'Symfonie, sonáta a koncert', 'Madrigal a moteto', 2],
  ['hard', 'Jakým jazykem se v českých zemích v 18. století úředně psalo?', 'Česky', 'Latinsky', 'Francouzsky', 'Německy', 3],
  ['hard', 'Proč bylo dílo Josefa Dobrovského pro češtinu důležité?', 'Položil základy spisovné češtiny a napsal její mluvnici', 'Zavedl češtinu jako jazyk úřadů', 'Přeložil Bibli do češtiny', 'Založil první české divadlo', 0],
  ['hard', 'Kteří autoři jsou spojeni s prvním českým literárním jazykem a obrozením?', 'Newton a Linné', 'Josef Dobrovský a Václav Matěj Kramérius', 'Molière a Goldoni', 'Defoe a Swift', 1],
  ['hard', 'Co bylo hlavním cílem osvícenství v oblasti vzdělanosti?', 'Zákaz tisku', 'Výuka pouze šlechty', 'Rozvoj věd a šíření vzdělanosti, knihy v národních jazycích', 'Návrat k latinským textům', 2],
  ['hard', 'Kdo byl Peter Paul Rubens?', 'Italský sochař', 'Německý skladatel', 'Francouzský král', 'Vlámský barokní malíř', 3],
  ['hard', 'Jaký vztah mělo baroko k církvi?', 'Bylo s církví úzce spjaté a sloužilo k jejímu oslavení', 'Církev baroko zakazovala', 'Baroko bylo čistě světské', 'Baroko vzniklo v protestantských zemích', 0],
];

export const QUESTIONS = RAW.map(([difficulty, text, a, b, c, d, answer], i) => ({
  id: i + 1,
  difficulty,
  text,
  options: [a, b, c, d],
  answer,
}));

export const ALL_MODES = [
  { id: 'easy', label: 'Jednodušší', description: 'Základní pojmy a jména' },
  { id: 'hard', label: 'Těžší', description: 'Podrobnosti a souvislosti' },
  { id: 'all', label: 'Mix', description: 'Všechny otázky dohromady' },
];

export function poolFor(mode) {
  if (mode === 'easy') return QUESTIONS.filter((q) => q.difficulty === 'easy');
  if (mode === 'hard') return QUESTIONS.filter((q) => q.difficulty === 'hard');
  return [...QUESTIONS];
}
