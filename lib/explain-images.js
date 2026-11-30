// Obrázek k odůvodnění – vybírá se podle tématu otázky a odůvodnění.
const IMAGES = {
  barokoArchitektura: {
    src: '/img/baroko-architektura.jpg',
    alt: 'Ilustrace barokní architektury',
  },
  barokoHudba: { src: '/img/baroko-hudba.jpg', alt: 'Ilustrace barokní hudby' },
  barokoVytvarne: {
    src: '/img/baroko-malirstvi.jpg',
    alt: 'Ilustrace barokního malířství a sochařství',
  },
  klasicismusArchitektura: {
    src: '/img/klasicismus-architektura.jpg',
    alt: 'Ilustrace klasicistní architektury',
  },
  klasicismusHudba: {
    src: '/img/klasicismus-hudba.jpg',
    alt: 'Ilustrace klasicistní hudby',
  },
  osvicenstvi: {
    src: '/img/osvicenstvi.jpg',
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
