import type { ReactNode } from 'react';
import { useEnvironment } from '@/context/EnvironmentContext';

/**
 * Original characters for the hero poster, one per role.
 * Lit from the left by the role colour, so they relight with the rest of the site.
 */

const LIGHT = 'rgb(var(--role-bright))';
const ROLE = 'rgb(var(--role))';

/** Draws one side, then its mirror image in shadow. */
const Mirrored = ({ children }: { children: ReactNode }) => (
  <>
    <g>{children}</g>
    <g transform="translate(800 0) scale(-1 1)" style={{ filter: 'brightness(0.72)' }}>
      {children}
    </g>
  </>
);

/** Worn by whoever is on stage while the Christmas decorations are up. */
const SantaHat = () => (
  <g>
    <path d="M292 104 Q318 -26 430 -44 Q540 -40 588 92 L566 104 Q520 40 486 38 Q506 66 508 104 Z" fill="#a81d28" />
    <path d="M292 104 Q318 -26 430 -44 Q372 -8 356 104 Z" fill="#dc3a45" />
    <path d="M486 38 Q506 66 508 104 H470 Q474 64 452 30 Z" fill="#74101a" />
    <circle cx="578" cy="112" r="29" fill="#f4efe6" />
    <path d="M590 86 A29 29 0 0 1 566 138 Q592 126 590 86 Z" fill="#a9a3ab" opacity=".7" />
    <path d="M290 92 Q400 66 510 92 Q528 100 524 120 Q520 136 506 134 Q400 108 294 134 Q278 134 276 118 Q276 98 290 92 Z" fill="#f4efe6" />
    <path d="M430 80 Q480 84 510 92 Q528 100 524 120 Q520 136 506 134 Q470 124 432 121 Z" fill="#a9a3ab" opacity=".6" />
  </g>
);

const Frame = ({ id, label, hat, children }: { id: string; label: string; hat?: string; children: ReactNode }) => {
  const { showChristmas } = useEnvironment();
  return (
  <svg viewBox="0 0 800 900" role="img" aria-label={label}>
    <defs>
      <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5c5a66" />
        <stop offset=".45" stopColor="#302f38" />
        <stop offset="1" stopColor="#121216" />
      </linearGradient>
      <linearGradient id={`${id}-deep`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2c2b33" />
        <stop offset="1" stopColor="#0e0e12" />
      </linearGradient>
      <linearGradient id={`${id}-bone`} x1="0" y1="0" x2="1" y2=".5">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset=".5" stopColor="#d9d2c8" />
        <stop offset="1" stopColor="#6d6770" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={LIGHT} />
        <stop offset="1" stopColor={ROLE} stopOpacity=".15" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#fff" />
        <stop offset=".35" stopColor={LIGHT} />
        <stop offset="1" stopColor={ROLE} stopOpacity="0" />
      </radialGradient>
    </defs>
    {children}
    {showChristmas && <g transform={hat}><SantaHat /></g>}
  </svg>
  );
};

/** The Orchestrator is a painted picture rather than a drawing, so its orange light is baked in. */
const Orchestrator = ({ label }: { label: string }) => (
  <Frame id="orchestrator" label={label} hat="translate(58 39) scale(.85)">
    <image href="/orchestrator.webp" x="-62" y="23" width="887" height="880" />
  </Frame>
);

/** Bastion is assembled like masonry: interlocking blocks around a lit doorway. */
const Bastion = ({ label }: { label: string }) => (
  <Frame id="bastion" label={label}>
    {/* Solid core behind the masonry */}
    <path d="M210 400 L340 428 H460 L590 400 L650 560 V900 H150 V560 Z" fill="#17171c" />
    <Mirrored>
      {/* Stacked shoulders */}
      <path d="M206 392 L330 424 V560 H150 L122 470 Z" fill="url(#bastion-cloth)" />
      <path d="M122 470 L42 510 L22 640 L148 646 L150 560 Z" fill="url(#bastion-cloth)" />
      <path d="M22 652 L148 658 L142 780 L16 764 Z" fill="url(#bastion-deep)" />
      <path d="M14 776 L140 792 L138 900 H4 Z" fill="url(#bastion-cloth)" />
      <path d="M206 392 L122 470 L42 510 L22 640 M22 652 L16 764 M14 776 L4 900" fill="none" stroke="url(#bastion-rim)" strokeWidth="7" />
      <path d="M206 392 L330 424" fill="none" stroke={LIGHT} strokeWidth="4" opacity=".8" />
      {/* Chest courses */}
      <path d="M160 572 H256 V668 H156 Z" fill="url(#bastion-deep)" />
      <path d="M266 572 H330 V668 H266 Z" fill="url(#bastion-cloth)" />
      <path d="M156 680 H212 V780 H152 Z" fill="url(#bastion-cloth)" />
      <path d="M222 680 H312 V780 H222 Z" fill="url(#bastion-deep)" />
      <path d="M152 792 H262 V900 H150 Z" fill="url(#bastion-deep)" />
      <path d="M272 792 H312 V900 H272 Z" fill="url(#bastion-cloth)" />
      <path d="M160 572 H256 M266 572 H330 M156 680 H212 M222 680 H312 M152 792 H262" stroke={LIGHT} strokeWidth="2.5" opacity=".45" />
      {/* Neck */}
      <path d="M340 380 H400 V436 H340 Z" fill="url(#bastion-deep)" />
    </Mirrored>
    {/* Breastplate slab */}
    <path d="M322 446 L400 462 L478 446 L470 556 L400 588 L330 556 Z" fill="url(#bastion-cloth)" />
    <path d="M400 462 L322 446 L330 556 L400 588" fill="none" stroke="url(#bastion-rim)" strokeWidth="5" />
    {/* Head: a tapering keystone, cut into a lit face and a shadowed one */}
    <path d="M286 58 H514 V98 H286 Z" fill="url(#bastion-deep)" />
    <path d="M262 98 H538 L496 380 H304 Z" fill="url(#bastion-cloth)" />
    <path d="M262 98 H352 L334 380 H304 Z" fill="#5a5864" />
    <path d="M538 98 H476 L462 380 H496 Z" fill="#0f0f13" />
    <path d="M514 58 H286 V98 H262 L304 380" fill="none" stroke="url(#bastion-rim)" strokeWidth="8" strokeLinejoin="round" />
    <path d="M278 188 H522 L518 214 H282 Z" fill="#0c0c10" />
    <path d="M298 300 H502 M302 330 H498" stroke="#0c0c10" strokeWidth="8" />
    {/* Two unequal windows for eyes */}
    <path d="M308 222 H376 V256 H314 Z" fill={LIGHT} />
    <path d="M308 222 H376 V230 H309 Z" fill="#fff" />
    <path d="M424 222 H470 V256 H424 Z" fill={LIGHT} opacity=".75" />
    {/* Lit doorway, left ajar */}
    <path d="M334 900 V640 L400 572 L466 640 V900 Z" fill="#0c0c10" />
    <path d="M348 900 V648 L400 594 L452 648 V900 Z" fill="url(#bastion-rim)" />
    <path d="M400 594 L452 648 V900 H400 Z" fill="#17171c" />
    <path d="M400 594 V900" stroke="#fff" strokeWidth="4" />
    <circle cx="414" cy="760" r="6" fill={LIGHT} />
  </Frame>
);

/** Lumen keeps a living specimen in a glass helmet, and wears a moth's wings as a cloak. */
const Lumen = ({ label }: { label: string }) => (
  <Frame id="lumen" label={label}>
    <Mirrored>
      {/* Wing cloak, in overlapping scales */}
      <path d="M392 440 Q210 420 96 548 Q22 640 18 900 H392 Z" fill="url(#lumen-deep)" />
      <path d="M350 448 Q222 440 132 548 Q170 602 236 584 Q318 560 350 448 Z" fill="url(#lumen-cloth)" />
      <path d="M132 548 Q56 640 52 760 Q112 790 164 724 Q208 660 236 584 Q170 602 132 548 Z" fill="url(#lumen-cloth)" />
      <path d="M52 760 Q34 830 34 900 H190 Q206 800 164 724 Q112 790 52 760 Z" fill="url(#lumen-deep)" />
      <path d="M350 448 Q222 440 132 548 Q56 640 52 760 Q34 830 34 900" fill="none" stroke="url(#lumen-rim)" strokeWidth="6" />
      <path d="M340 460 Q246 490 236 584 Q208 660 164 724 Q206 800 190 900" fill="none" stroke={LIGHT} strokeWidth="2.5" opacity=".5" />
      <circle cx="146" cy="660" r="36" fill="#0d0d11" />
      <circle cx="146" cy="660" r="36" fill="none" stroke={LIGHT} strokeWidth="3" opacity=".8" />
      <circle cx="146" cy="660" r="15" fill={ROLE} />
      {/* Coat and buckles */}
      <path d="M400 470 L292 480 L246 660 L264 900 H400 Z" fill="url(#lumen-cloth)" />
      <path d="M400 640 H252 V668 H400 Z M400 760 H256 V788 H400 Z" fill="#0d0d11" />
      <path d="M292 480 L246 660 L264 900" fill="none" stroke="url(#lumen-rim)" strokeWidth="4" />
      {/* Helmet collar */}
      <path d="M400 420 H266 Q250 452 270 486 H400 Z" fill="url(#lumen-cloth)" />
      <path d="M400 420 H266 Q250 452 270 486" fill="none" stroke={LIGHT} strokeWidth="4" />
      {/* Feathered antennae */}
      <path d="M310 118 Q262 60 196 40" fill="none" stroke="#4a4852" strokeWidth="9" strokeLinecap="round" />
      <path d="M296 102 L262 116 M276 82 L240 96 M254 66 L218 78 M288 92 L288 56 M264 72 L260 38 M238 56 L230 26" stroke={LIGHT} strokeWidth="5" strokeLinecap="round" />
    </Mirrored>
    <path d="M374 640 H426 V668 H374 Z M374 760 H426 V788 H374 Z" fill="url(#lumen-bone)" />
    {/* Glass globe */}
    <circle cx="400" cy="262" r="176" fill="#0f1114" />
    <circle cx="400" cy="270" r="150" fill="url(#lumen-glow)" opacity=".55" />
    {/* The specimen: a seedling with two broad leaves */}
    <path d="M400 424 Q392 340 400 246" fill="none" stroke="#f4f1ea" strokeWidth="9" strokeLinecap="round" />
    <path d="M398 330 Q296 330 286 226 Q382 232 398 330 Z" fill="url(#lumen-bone)" />
    <path d="M402 300 Q504 296 516 190 Q418 200 402 300 Z" fill={LIGHT} />
    <path d="M398 330 Q350 270 286 226 M402 300 Q452 240 516 190" fill="none" stroke="#15161a" strokeWidth="3.5" />
    <g className="figure-lights">
      <circle cx="400" cy="232" r="42" fill="url(#lumen-glow)" />
    </g>
    <circle cx="400" cy="262" r="176" fill="none" stroke="#55535e" strokeWidth="10" />
    <path d="M276 386 A176 176 0 0 1 340 96" fill="none" stroke="url(#lumen-rim)" strokeWidth="10" strokeLinecap="round" />
    <path d="M262 250 Q268 178 322 136" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" opacity=".75" />
  </Frame>
);

export const heroFigures = { orchestrator: Orchestrator, architect: Bastion, researcher: Lumen };
