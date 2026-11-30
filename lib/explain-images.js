// Obrázek k odůvodnění – vybírá se podle tématu otázky a odůvodnění.
const IMAGES = {
  barokoArchitektura: {
    src: '/img/baroko-architektura.svg',
    alt: 'Ilustrace barokní architektury',
  },
  barokoHudba: { src: '/img/baroko-hudba.svg', alt: 'Ilustrace barokní hudby' },
  barokoVytvarne: {
    src: '/img/baroko-malirstvi.svg',
    alt: 'Ilustrace barokního malířství a sochařství',
  },
  klasicismusArchitektura: {
    src: '/img/klasicismus-architektura.svg',
    alt: 'Ilustrace klasicistní architektury',
  },
  klasicismusHudba: {
    src: '/img/klasicismus-hudba.svg',
    alt: 'Ilustrace klasicistní hudby',
  },
  osvicenstvi: {
    src: '/img/osvicenstvi.svg',
    alt: 'Ilustrace osvícenství, divadla a literatury',
  },
};

const CLASSIC = /klasicis|klasicist|osvícen|empír|antick|rokok|revolution/i;

const RULES = [
  [
    /architekt|kostel|chrám|palác|zámek|kupol|sloup|fasád|stavb|zahrad|interiér|sál|věží|divadl/i,
    'architektura',
  ],
  [/hudb|hudeb|oper|symfon|sonát|skladb|skladatel|koncert|housl|klavír|varhan|orchestr|mše|árie|kvartet/i, 'hudba'],
  [/malíř|malb|obraz|portrét|plátn|kresb|štětc|soch|mramor|bust|reliéf|karikatur|graf/i, 'vytvarne'],
];

export function explainImage(question) {
  const haystack = `${question.text} ${question.explanation} ${(question.options || []).join(' ')}`;
  const classic = CLASSIC.test(haystack);

  for (const [test, kind] of RULES) {
    if (!test.test(haystack)) continue;
    if (kind === 'architektura') {
      return classic ? IMAGES.klasicismusArchitektura : IMAGES.barokoArchitektura;
    }
    if (kind === 'hudba') {
      return classic ? IMAGES.klasicismusHudba : IMAGES.barokoHudba;
    }
    return IMAGES.barokoVytvarne;
  }

  return classic ? IMAGES.osvicenstvi : IMAGES.barokoVytvarne;
}
