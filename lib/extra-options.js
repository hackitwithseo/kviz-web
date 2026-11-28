// Pátá možnost ke každé výběrové otázce, aby měl výběr pět odpovědí (A–E).
// Formát: [text páté možnosti, přesunout správnou odpověď na E?]
// Pořadí odpovídá: EASY_MC (20), HARD_MC_A (10), HARD_MC_B (10).
// Osm otázek má správnou odpověď na E, aby byla písmena rozložená rovnoměrně.

export const EXTRA_OPTIONS = [
  // EASY_MC
  ['19. a 20. století', true],
  ['Zdobený sloup', true],
  ['Na antické ideály a klid', true],
  ['Dvorní malíř ve Vídni', true],
  ['Český malíř 19. století', false],
  ['Škréta a Kupecký', false],
  ['Rovnými střechami a úzkými okny', false],
  ['Český barokní architekt', false],
  ['Portrétem panovníka a zátiším', true],
  ['Jacques-Louis David', false],
  ['Jan Kupecký', false],
  ['Opereta', false],
  ['Ve druhé polovině 19. století', false],
  ['Renesancí a manýrismem', false],
  ['Antonio Canova', false],
  ['Ferdinand Maxmilián Brokoff', false],
  ['Podle množství zlacení a štuků', false],
  ['Hrady a tvrze s padacím mostem', false],
  ['Sochařský styl 16. století', false],
  ['Přísnými antickými sloupy a štíty', false],
  // HARD_MC_A
  ['Dientzenhoferové a Braun', false],
  ['Navrhuje jen zahrady a parky', true],
  ['Plochými fasádami a absencí kopulí', false],
  ['Brandl a Santini', false],
  ['Český barokní architekt', false],
  ['Baroko církev ignorovalo a tvořilo pro šlechtu', false],
  ['Michna, Zelenka a Vivaldi', false],
  ['Ve Španělsku', false],
  ['Iluzivní malba na stropě', false],
  ['Klidným kontrapostem bez gest', false],
  // HARD_MC_B
  ['Volně rostoucí stromy a klikaté cesty', true],
  ['Čínským a japonským uměním', true],
  ['Portréty měšťanů a zátiší s ovocem', false],
  ['Bohatými drapériemi a diagonálním pohybem', false],
  ['Odmítal symetrii a nahradil ji volnou kompozicí', false],
  ['Zrušil jednotu místa, času a děje', false],
  ['Monumentálními kostely a tmavými barvami', false],
  ['Lehčími formami a jemnými pastely', false],
  ['Uzavřením univerzit a zákazem knih', false],
  ['Italsky', false],
];
