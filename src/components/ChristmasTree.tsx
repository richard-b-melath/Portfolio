const TIERS = [
  'M150 40 L214 150 Q150 172 86 150 Z',
  'M150 104 L240 244 Q150 274 60 244 Z',
  'M150 184 L268 342 Q150 378 32 342 Z',
  'M150 274 L292 440 Q150 482 8 440 Z',
];

const LIGHTS = [
  [128, 128, '#ffd27a'], [168, 144, '#ff6b5e'], [104, 206, '#7fe0ae'], [146, 226, '#ffd27a'], [196, 218, '#ffd27a'],
  [84, 306, '#ffd27a'], [130, 328, '#ff6b5e'], [182, 322, '#ffd27a'], [226, 306, '#7fe0ae'],
  [60, 404, '#ff6b5e'], [112, 424, '#ffd27a'], [170, 428, '#7fe0ae'], [232, 408, '#ffd27a'],
] as const;

/** Dark pine with warm lights. Stands behind the hero figure. */
export const ChristmasTree = () => (
  <svg viewBox="0 0 300 500" aria-hidden="true">
    <path d="M134 440 H166 V500 H134 Z" fill="#3a2a22" />
    {[...TIERS].reverse().map((d, i) => (
      <g key={d}>
        <path d={d} fill={['#0f3626', '#134330', '#174f39', '#1c5c43'][i]} />
        <path d={d} fill="none" stroke="#3b8f6b" strokeWidth="2.5" opacity=".55" />
      </g>
    ))}
    {[[78, 236], [212, 240], [48, 336], [118, 356], [246, 336], [36, 436], [150, 460], [262, 436]].map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x - 15} ${y} Q${x} ${y - 9} ${x + 15} ${y} Q${x} ${y + 10} ${x - 15} ${y} Z`} fill="#f4f8ff" opacity=".9" />
    ))}
    {LIGHTS.map(([x, y, color], i) => (
      <g key={i} className="christmas-bulb" style={{ animationDelay: `${i * -0.53}s` }}>
        <circle cx={x} cy={y} r="16" fill={color} opacity=".22" />
        <circle cx={x} cy={y} r="5.5" fill={color} />
      </g>
    ))}
    <circle cx="150" cy="34" r="42" fill="#ffd27a" opacity=".2" />
    <path d="M150 4 L158 25 L180 27 L163 41 L169 63 L150 51 L131 63 L137 41 L120 27 L142 25 Z" fill="#ffd27a" />
  </svg>
);
