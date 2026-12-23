import { motion } from 'framer-motion';

const LIGHT = 'rgb(var(--role-bright))';
const ROLE = 'rgb(var(--role))';

const BASE = 'M52 262 Q44 206 88 188 Q122 176 156 190 Q198 208 190 262 Q186 292 122 293 Q58 292 52 262 Z';
const CHEST = 'M74 166 Q72 128 108 121 Q150 116 166 146 Q176 180 154 200 Q122 216 92 201 Q75 190 74 166 Z';
const HEAD = 'M84 88 Q84 54 118 50 Q154 48 160 82 Q162 116 126 122 Q88 122 84 88 Z';

/** Lit from the left, like the hero figures. The scarf and lantern take the role colour. */
export const SnowmanFigure = ({ waving, scared }: { waving: boolean; scared: boolean }) => (
  <svg viewBox="0 0 250 300" className="block h-[172px] w-auto overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="snowman-snow" x1="0" y1="0" x2="1" y2=".7">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".5" stopColor="#dfe7f3" />
        <stop offset="1" stopColor="#8d9cba" />
      </linearGradient>
      <radialGradient id="snowman-glow">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".3" stopColor={LIGHT} />
        <stop offset="1" stopColor={ROLE} stopOpacity="0" />
      </radialGradient>
      <clipPath id="snowman-base"><path d={BASE} /></clipPath>
      <clipPath id="snowman-chest"><path d={CHEST} /></clipPath>
      <clipPath id="snowman-head"><path d={HEAD} /></clipPath>
    </defs>

    {/* Raised twig arm, behind the body */}
    <g className={waving ? 'snowman-arm snowman-wave' : 'snowman-arm'} fill="none" stroke="#7a5842" strokeLinecap="round" strokeLinejoin="round">
      <path d="M160 156 Q188 142 206 108" strokeWidth="7" />
      <path d="M206 108 L200 86 M206 108 L222 90 M198 122 L220 118" strokeWidth="5" />
    </g>

    {/* Body: each ball drops a shadow on the one beneath */}
    <path d={BASE} fill="url(#snowman-snow)" />
    <g clipPath="url(#snowman-base)">
      <path d="M200 180 Q184 262 92 296 H210 Z" fill="#62718f" opacity=".45" />
      <ellipse cx="124" cy="196" rx="56" ry="18" fill="#62718f" opacity=".5" />
    </g>
    <path d={CHEST} fill="url(#snowman-snow)" />
    <g clipPath="url(#snowman-chest)">
      <path d="M176 122 Q168 188 104 214 H182 Z" fill="#62718f" opacity=".42" />
      <ellipse cx="122" cy="128" rx="42" ry="14" fill="#62718f" opacity=".5" />
    </g>
    <path d="M62 246 Q62 222 78 208 M84 176 Q80 160 86 148" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M78 262 l10 4 M100 274 l7 1 M94 186 l7 4" stroke="#9fb0cb" strokeWidth="3" strokeLinecap="round" />
    {/* Coal buttons */}
    <path d="M110 160 l7 -4 7 5 -2 8 -9 1 Z M111 183 l8 -3 6 6 -4 7 -9 -2 Z M112 226 l8 -4 7 6 -4 8 -9 -1 Z" fill="#17171c" />

    {/* Lantern arm */}
    <path d="M82 158 Q54 160 36 180 M50 168 L40 160" fill="none" stroke="#8b664d" strokeWidth="7" strokeLinecap="round" />
    <circle className="figure-lights" cx="35" cy="219" r="42" fill="url(#snowman-glow)" opacity=".75" />
    <path d="M24 200 Q35 168 46 200" fill="none" stroke="#3b3a44" strokeWidth="4" />
    <path d="M20 200 H50 L46 192 H24 Z M20 238 H50 V245 H20 Z" fill="#2b2a32" />
    <path d="M23 200 H47 V238 H23 Z" fill={LIGHT} />
    <path d="M35 208 Q44 222 35 232 Q26 222 35 208 Z" fill="#fff" />
    <path d="M23 200 V238 M47 200 V238" stroke="#2b2a32" strokeWidth="4" />

    <g transform="rotate(-5 122 120)">
      {/* Head */}
      <path d={HEAD} fill="url(#snowman-snow)" />
      <g clipPath="url(#snowman-head)">
        <path d="M166 50 Q160 104 106 126 H168 Z" fill="#62718f" opacity=".42" />
        <path d="M80 48 H166 V64 Q122 76 80 66 Z" fill="#62718f" opacity=".5" />
      </g>
      <g className="snowman-eyes" fill="#17171c">
        <ellipse cx="103" cy="82" rx={scared ? 6.5 : 5} ry={scared ? 9 : 6.5} />
        <ellipse cx="135" cy="81" rx={scared ? 6.5 : 5} ry={scared ? 9 : 6.5} />
      </g>
      <circle cx="101" cy="79.5" r="1.7" fill="#fff" />
      <circle cx="133" cy="78.5" r="1.7" fill="#fff" />
      {scared ? (
        <ellipse cx="121" cy="109" rx="7" ry="8" fill="#17171c" />
      ) : (
        <path d="M97 101 Q117 116 141 99" fill="none" stroke="#17171c" strokeWidth="4" strokeLinecap="round" strokeDasharray=".1 8.5" />
      )}
      {/* Carrot */}
      <path d="M121 86 Q112 84 72 97 Q108 104 122 97 Q127 91 121 86 Z" fill="#f28a2e" />
      <path d="M72 97 Q108 104 122 97 Q126 93 124 90 Q104 97 72 97 Z" fill="#b9531a" />
      <path d="M108 89 l2 5 M96 92 l1 4" stroke="#b9531a" strokeWidth="2" strokeLinecap="round" />

      {/* Battered top hat with settled snow */}
      <g transform="rotate(9 122 56)">
        <path d="M92 54 L86 8 Q120 -2 156 7 L152 54 Z" fill="#25242b" />
        <path d="M92 54 L86 8 Q94 5 102 4 L107 55 Z" fill="#4c4a56" />
        <path d="M90 38 Q122 46 153.5 38 L152 54 H92 Z" fill={ROLE} />
        <path d="M90 38 Q98 41 105.5 42 L107 55 H92 Z" fill={LIGHT} />
        <path d="M66 54 Q122 66 178 53 Q180 62 168 65 Q122 74 74 65 Q64 62 66 54 Z" fill="#34333c" />
        <path d="M66 54 Q92 60 122 60" fill="none" stroke="#66636f" strokeWidth="3" strokeLinecap="round" />
        <path d="M85 11 Q88 -3 106 -3 Q124 -12 138 -3 Q155 -4 157 9 Q148 15 140 9 Q128 16 116 9 Q102 17 85 11 Z" fill="#fff" />
      </g>
    </g>

    {/* Scarf: wrapped band, then a fringed tail */}
    <path d="M136 124 L160 122 L172 178 L146 184 Z" fill={ROLE} />
    <path d="M141 145 L164 141 M144 162 L168 157" stroke={LIGHT} strokeWidth="5" />
    <path d="M148 183 l2 11 M156 182 l2 11 M165 180 l3 10" stroke={ROLE} strokeWidth="4" strokeLinecap="round" />
    <path d="M78 112 Q120 132 164 108 Q172 118 164 130 Q122 150 80 133 Q72 122 78 112 Z" fill={ROLE} />
    <path d="M78 112 Q92 119 106 121 L104 141 Q91 138 80 133 Q72 122 78 112 Z" fill={LIGHT} />
    <path d="M118 123 l-1 18 M132 121 l1 18 M146 117 l3 18" stroke="#000" strokeOpacity=".22" strokeWidth="3" />
  </svg>
);

const SPLASH = [
  [-118, -40, 9], [-92, -92, 7], [-60, -58, 11], [-34, -122, 6], [-8, -84, 8],
  [22, -128, 7], [48, -70, 10], [76, -104, 6], [104, -52, 9], [126, -22, 6],
];

/** What is left after a long fall: a heap, with everything he wore on top of it. */
export const CrushedSnowman = () => (
  <svg viewBox="0 0 250 300" className="block h-[172px] w-auto overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="heap-snow" x1="0" y1="0" x2="1" y2=".8">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".5" stopColor="#dfe7f3" />
        <stop offset="1" stopColor="#8d9cba" />
      </linearGradient>
    </defs>
    {SPLASH.map(([dx, dy, r]) => (
      <motion.circle
        key={dx}
        cx={125}
        cy={262}
        r={r}
        fill="#fff"
        initial={{ x: 0, y: 0, opacity: 1 }}
        animate={{ x: dx, y: [0, dy, 24], opacity: [1, 1, 0] }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      />
    ))}
    <g fill="none" stroke="#7a5842" strokeLinecap="round">
      <path d="M196 252 Q214 226 216 196 M216 196 L204 178 M216 196 L232 182" strokeWidth="6" />
      <path d="M52 260 Q34 242 14 240 M26 241 L16 228" strokeWidth="6" />
    </g>
    <path d="M4 293 Q10 266 44 262 Q56 232 94 236 Q124 214 158 236 Q194 232 206 262 Q240 266 246 293 Z" fill="url(#heap-snow)" />
    <path d="M246 293 Q240 266 206 262 Q198 240 176 236 Q196 268 120 293 Z" fill="#62718f" opacity=".4" />
    <path d="M22 280 Q30 270 50 270 M66 254 Q76 243 94 245" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    {/* Scarf, half buried */}
    <path d="M52 268 Q92 286 150 262 L156 280 Q98 304 48 286 Z" fill={ROLE} />
    <path d="M52 268 Q66 274 82 276 L80 294 Q62 292 48 286 Z" fill={LIGHT} />
    {/* Dizzy eyes, still looking up */}
    <path d="M98 246 l9 9 M107 246 l-9 9 M132 243 l9 9 M141 243 l-9 9" stroke="#17171c" strokeWidth="4" strokeLinecap="round" />
    <path d="M118 254 Q108 254 74 266 Q108 270 120 264 Q124 258 118 254 Z" fill="#f28a2e" />
    <path d="M176 272 l8 -4 7 5 -3 8 -9 1 Z M206 281 l7 -3 6 5 -4 6 -8 0 Z" fill="#17171c" />
    {/* Hat, squashed flat */}
    <g transform="rotate(-9 124 226)">
      <path d="M90 222 L84 200 Q98 206 108 196 Q124 204 140 195 Q152 203 164 198 L158 222 Z" fill="#25242b" />
      <path d="M88 212 Q124 222 161 211 L158 223 H90 Z" fill={ROLE} />
      <path d="M66 222 Q124 234 182 221 Q184 230 172 233 Q124 242 74 233 Q64 230 66 222 Z" fill="#34333c" />
    </g>
  </svg>
);
