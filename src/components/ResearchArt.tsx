/** Small moving illustrations of what each paper is about. Motion lives in index.css. */

const LEAF = 'M70 214 C78 96 196 34 398 40 C402 176 300 268 142 246 C116 242 92 232 70 214 Z';

/** A leaf being scanned for disease: the light passes and the affected patches are marked. */
export const LeafScan = () => (
  <svg viewBox="0 0 480 290" className="w-full h-full" aria-hidden="true">
    <defs>
      <clipPath id="leaf-clip"><path d={LEAF} /></clipPath>
      <linearGradient id="leaf-fill" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#1d3b2e" />
        <stop offset="1" stopColor="#3f7a55" />
      </linearGradient>
      <linearGradient id="scan-fill" x1="0" x2="1">
        <stop offset="0" stopColor="rgb(var(--role-bright))" stopOpacity="0" />
        <stop offset="1" stopColor="rgb(var(--role-bright))" stopOpacity=".55" />
      </linearGradient>
    </defs>
    <path d="M30 262 Q52 240 70 214" fill="none" stroke="#3f7a55" strokeWidth="8" strokeLinecap="round" />
    <path d={LEAF} fill="url(#leaf-fill)" />
    <g clipPath="url(#leaf-clip)">
      <g fill="none" stroke="#8fc3a0" strokeOpacity=".45" strokeLinecap="round">
        <path d="M70 214 Q220 150 398 40" strokeWidth="5" />
        <path d="M138 184 Q140 130 176 86 M196 158 Q206 106 250 60 M258 126 Q276 84 318 46 M164 172 Q214 196 250 246 M226 144 Q282 162 312 210 M290 106 Q338 112 366 148" strokeWidth="2.5" />
      </g>
      <g fill="#b98a45">
        <circle cx="176" cy="122" r="13" /><circle cx="196" cy="138" r="6" />
        <circle cx="270" cy="188" r="15" /><circle cx="248" cy="202" r="7" />
        <circle cx="334" cy="84" r="11" />
      </g>
      <g className="leaf-scan">
        <rect x="-90" y="20" width="90" height="250" fill="url(#scan-fill)" />
        <path d="M0 20 V270" stroke="#fff" strokeWidth="2.5" />
      </g>
    </g>
    <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="square">
      <path className="leaf-mark leaf-mark-1" d="M152 114 V98 H168 M194 98 H212 V114 M212 138 V154 H194 M168 154 H152 V138" />
      <path className="leaf-mark leaf-mark-2" d="M230 182 V164 H248 M276 164 H294 V182 M294 200 V218 H276 M248 218 H230 V200" />
      <path className="leaf-mark leaf-mark-3" d="M314 76 V64 H326 M342 64 H354 V76 M354 92 V104 H342 M326 104 H314 V92" />
    </g>
  </svg>
);

/** A robot arm swinging its load along a planned path. */
export const RobotArm = () => (
  <svg viewBox="0 0 480 290" className="w-full h-full" aria-hidden="true">
    <path d="M0 262 H480" stroke="rgb(var(--ink) / .25)" strokeWidth="2" />
    <path d="M266 203 A110 110 0 0 1 421 190" fill="none" stroke="rgb(var(--role-bright))" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
    <path d="M186 262 L200 226 H280 L294 262 Z" fill="#34343d" />
    <g className="arm-shoulder">
      <path d="M222 234 L228 124 H252 L258 234 Z" fill="#d9d8de" />
      <path d="M240 234 L240 124 H252 L258 234 Z" fill="#a4a3ae" />
      <circle cx="240" cy="234" r="24" fill="#4a4a55" />
      <circle cx="240" cy="234" r="9" fill="rgb(var(--role-bright))" />
      <g className="arm-elbow">
        <path d="M240 108 L350 114 V134 L240 140 Z" fill="#d9d8de" />
        <path d="M240 124 H350 V134 L240 140 Z" fill="#a4a3ae" />
        <circle cx="240" cy="124" r="18" fill="#4a4a55" />
        <circle cx="240" cy="124" r="7" fill="rgb(var(--role-bright))" />
        <circle cx="350" cy="124" r="13" fill="#4a4a55" />
        <path d="M350 130 V150 M330 176 V152 H370 V176" fill="none" stroke="#d9d8de" strokeWidth="6" strokeLinejoin="round" />
        <rect x="334" y="158" width="32" height="32" rx="3" fill="rgb(var(--role))" />
        <path d="M334 168 H366" stroke="rgb(var(--role-bright))" strokeWidth="3" />
      </g>
    </g>
  </svg>
);
