import type { SceneId } from "@/lib/content/al-ayyam-quest";

// Original inline SVG scenes for the Al-Ayyam journey — warm Egyptian palette,
// period-appropriate village/Nile motifs. No photos, no external assets, no faces.

const SKY_DAY = ["#f8c66d", "#f3a45b", "#e8845c"] as const; // warm sunrise
const SKY_NILE = ["#bfe3f0", "#8fcbe3", "#e8c98f"] as const;

function Sky({ colors, night }: { colors: readonly string[]; night?: boolean }) {
  const id = `sky-${colors[0].slice(1)}${night ? "n" : ""}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#1b2a4a" : colors[0]} />
          <stop offset="60%" stopColor={night ? "#31456e" : colors[1]} />
          <stop offset="100%" stopColor={night ? "#8a6d5c" : colors[2]} />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#${id})`} />
    </>
  );
}

function Sun({ x = 620, y = 90, r = 42 }: { x?: number; y?: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 18} fill="#ffdf9e" opacity="0.35" />
      <circle cx={x} cy={y} r={r} fill="#ffdf9e" />
    </g>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C -4 -40 4 -70 0 -100" stroke="#7a4a2b" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g stroke="#2f7a3d" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M0 -100 C -30 -112 -52 -108 -70 -92" />
        <path d="M0 -100 C -24 -122 -44 -124 -62 -116" />
        <path d="M0 -100 C 30 -112 52 -108 70 -92" />
        <path d="M0 -100 C 24 -122 44 -124 62 -116" />
        <path d="M0 -100 C -6 -126 -2 -138 6 -146" />
      </g>
      <circle cx="-8" cy="-98" r="6" fill="#c9742b" />
      <circle cx="6" cy="-102" r="6" fill="#c9742b" />
    </g>
  );
}

function House({ x, y, w = 120, h = 90 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#caa06a" />
      <rect width={w} height="10" fill="#b3874f" />
      <rect x={w / 2 - 14} y={h - 44} width="28" height="44" rx="12" fill="#6b4423" />
      <rect x="14" y="22" width="18" height="18" fill="#7c5a36" />
      <rect x={w - 32} y="22" width="18" height="18" fill="#7c5a36" />
    </g>
  );
}

function Minaret({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-120" width="18" height="120" fill="#d9b380" />
      <rect x="-14" y="-134" width="28" height="14" fill="#b3874f" />
      <path d="M-9 -134 L0 -162 L9 -134 Z" fill="#8a5a2e" />
      <circle cx="0" cy="-166" r="4" fill="#e8c98f" />
    </g>
  );
}

function Dome({ x, y, s = 1, c = "#e8e2d2" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 0 A46 46 0 0 1 46 0 Z" fill={c} />
      <rect x="-50" y="-4" width="100" height="8" fill="#b8ad93" />
    </g>
  );
}

function Reeds({ x, y, n = 7 }: { x: number; y: number; n?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#3f8a4d" strokeWidth="4" strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => (
        <path key={i} d={`M${i * 10} 0 C ${i * 10 - 3} -22 ${i * 10 + 3} -34 ${i * 10} -48`} fill="none" />
      ))}
    </g>
  );
}

function SceneBody({ scene }: { scene: SceneId }) {
  switch (scene) {
    case "village":
      return (
        <>
          <Sky colors={SKY_DAY} />
          <Sun />
          <rect y="330" width="800" height="120" fill="#d9b380" />
          <rect y="322" width="800" height="10" fill="#c49a63" />
          <House x={110} y={252} />
          <House x={270} y={272} w={100} h={70} />
          <Minaret x={560} y={322} />
          <Palm x={440} y={330} />
          <Palm x={660} y={335} s={0.85} />
          <Palm x={70} y={340} s={0.7} />
        </>
      );
    case "canal":
      return (
        <>
          <Sky colors={SKY_NILE} />
          <Sun x={160} y={80} r={36} />
          <rect y="300" width="800" height="150" fill="#4d9cc2" />
          <rect y="292" width="800" height="12" fill="#c49a63" />
          <path d="M0 340 Q 200 330 400 340 T 800 340" stroke="#7cc0dd" strokeWidth="5" fill="none" opacity="0.7" />
          <path d="M0 390 Q 200 380 400 390 T 800 390" stroke="#7cc0dd" strokeWidth="5" fill="none" opacity="0.5" />
          <g transform="translate(360 268)">
            <path d="M-70 24 Q 0 44 70 24 L 56 40 Q 0 56 -56 40 Z" fill="#8a5a2e" />
            <rect x="-4" y="-52" width="7" height="70" fill="#6b4423" />
            <path d="M3 -50 L56 18 L3 18 Z" fill="#f2e7ce" />
          </g>
          <Reeds x={60} y={296} />
          <Reeds x={640} y={296} n={9} />
          <Reeds x={180} y={298} n={5} />
        </>
      );
    case "home":
      return (
        <>
          <Sky colors={SKY_DAY} />
          <Sun x={120} y={80} r={34} />
          <rect y="330" width="800" height="120" fill="#d9b380" />
          <g transform="translate(240 170)">
            <rect width="320" height="170" fill="#caa06a" />
            <rect width="320" height="14" fill="#b3874f" />
            <rect x="130" y="76" width="60" height="94" rx="26" fill="#6b4423" />
            <circle cx="160" cy="52" r="20" fill="#8a5a2e" />
            <rect x="34" y="44" width="34" height="34" fill="#7c5a36" />
            <rect x="252" y="44" width="34" height="34" fill="#7c5a36" />
          </g>
          <Palm x={170} y={336} s={0.95} />
          <g transform="translate(630 336)">
            <circle r="34" cy="-30" fill="#3f8a4d" />
            <rect x="-5" y="-18" width="10" height="24" fill="#7a4a2b" />
          </g>
        </>
      );
    case "kuttab":
      return (
        <>
          <Sky colors={SKY_DAY} />
          <rect y="330" width="800" height="120" fill="#d9b380" />
          <g transform="translate(230 150)">
            <rect width="340" height="190" fill="#d3ab74" />
            <path d="M0 0 A170 60 0 0 1 340 0 Z" fill="#b3874f" />
            <path d="M130 190 v-78 a40 40 0 0 1 80 0 v78 Z" fill="#5e3d20" />
            <rect x="26" y="60" width="40" height="52" rx="16" fill="#8a5a2e" />
            <rect x="274" y="60" width="40" height="52" rx="16" fill="#8a5a2e" />
          </g>
          <g transform="translate(400 388)">
            <path d="M-44 0 L-30 -26 L30 -26 L44 0 Z" fill="#6b4423" />
            <path d="M-38 -28 Q 0 -44 38 -28 L 30 -20 Q 0 -34 -30 -20 Z" fill="#f2e7ce" />
          </g>
          <Palm x={130} y={336} s={0.9} />
          <Palm x={676} y={336} s={0.9} />
        </>
      );
    case "moulid":
      return (
        <>
          <Sky colors={SKY_DAY} night />
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={i} cx={40 + i * 44} cy={30 + (i % 3) * 26} r={i % 4 === 0 ? 2.4 : 1.5} fill="#fff7dd" opacity="0.9" />
          ))}
          <circle cx="640" cy="80" r="40" fill="#f6ecd2" />
          <circle cx="624" cy="72" r="34" fill="#e4d3ac" opacity="0.5" />
          <rect y="330" width="800" height="120" fill="#8a6d4c" />
          <path d="M0 120 L800 60" stroke="#e8c98f" strokeWidth="3" />
          <path d="M0 170 L800 110" stroke="#e8c98f" strokeWidth="3" />
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 30 + i * 66;
            const y = 118 - x * 0.075;
            const colors = ["#e05c4d", "#f2b53a", "#4d9cc2", "#7cb56a"];
            return <path key={i} d={`M${x} ${y} l14 26 l-28 0 Z`} fill={colors[i % 4]} />;
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 44 + i * 66;
            const y = 168 - x * 0.075;
            const colors = ["#f2b53a", "#4d9cc2", "#e05c4d", "#7cb56a"];
            return <path key={i} d={`M${x} ${y} l12 22 l-24 0 Z`} fill={colors[i % 4]} />;
          })}
          <Minaret x={150} y={330} />
          <House x={300} y={250} w={140} h={84} />
          <House x={500} y={262} w={110} h={72} />
        </>
      );
    case "town":
      return (
        <>
          <Sky colors={SKY_DAY} />
          <Sun x={650} y={80} r={38} />
          <rect y="330" width="800" height="120" fill="#c49a63" />
          <g transform="translate(90 210)">
            <rect width="130" height="124" fill="#bd9260" />
            <rect x="18" y="22" width="24" height="30" fill="#7c5a36" />
            <rect x="88" y="22" width="24" height="30" fill="#7c5a36" />
            <rect x="18" y="70" width="24" height="30" fill="#7c5a36" />
            <rect x="88" y="70" width="24" height="30" fill="#7c5a36" />
          </g>
          <Dome x={400} y={240} s={1.5} />
          <rect x="330" y="236" width="140" height="98" fill="#d3c6a8" />
          <Minaret x={480} y={334} s={1.25} />
          <Minaret x={318} y={334} s={1.1} />
          <g transform="translate(580 240)">
            <rect width="120" height="94" fill="#caa06a" />
            <rect x="20" y="20" width="22" height="26" fill="#7c5a36" />
            <rect x="78" y="20" width="22" height="26" fill="#7c5a36" />
          </g>
        </>
      );
    case "journey":
      return (
        <>
          <Sky colors={["#f6b75e", "#ee9a55", "#d97e56"]} />
          <Sun x={400} y={110} r={52} />
          <rect y="330" width="800" height="120" fill="#caa06a" />
          <path d="M330 450 C 380 380 420 356 400 330 C 380 306 430 290 470 268 L 500 240 L 516 246 C 470 278 430 300 448 326 C 466 352 420 384 380 450 Z" fill="#8a6d4c" />
          <g opacity="0.85">
            <Dome x={620} y={205} s={0.6} c="#5e4a68" />
            <Minaret x={668} y={238} s={0.55} />
            <rect x="560" y="216" width="120" height="24" fill="#5e4a68" />
            <rect x="540" y="222" width="26" height="18" fill="#5e4a68" />
          </g>
          <Palm x={140} y={338} />
          <Palm x={230} y={344} s={0.8} />
          <Palm x={690} y={340} s={0.9} />
        </>
      );
    case "azhar":
      return (
        <>
          <Sky colors={["#e8b25f", "#dd9250", "#c97a4e"]} />
          <rect y="330" width="800" height="120" fill="#b9937a" />
          <g transform="translate(400 336)">
            <rect x="-180" y="-120" width="360" height="120" fill="#e2cfa9" />
            <path d="M-180 -120 h360 v-14 h-360 Z" fill="#c9ad7e" />
            {Array.from({ length: 5 }).map((_, i) => (
              <path key={i} d={`M${-150 + i * 70} 0 v-56 a26 26 0 0 1 52 0 v56 Z`} fill="#8a6d4c" transform="translate(-13 0)" />
            ))}
            <Dome x={0} y={-134} s={1.1} c="#f0e6cf" />
          </g>
          <Minaret x={160} y={336} s={1.3} />
          <Minaret x={640} y={336} s={1.15} />
        </>
      );
    case "books":
      return (
        <>
          <Sky colors={["#7a5a86", "#a06a6e", "#e0a45c"]} />
          <circle cx="640" cy="86" r="34" fill="#f6ecd2" opacity="0.9" />
          <rect y="330" width="800" height="120" fill="#6e4f3a" />
          <g transform="translate(400 330)">
            <rect x="-170" y="-34" width="150" height="34" rx="4" fill="#7d3b3b" />
            <rect x="-162" y="-62" width="134" height="30" rx="4" fill="#2f5d50" />
            <rect x="-156" y="-88" width="122" height="28" rx="4" fill="#8a6d3b" />
            <path d="M30 -20 Q 92 -44 158 -20 L 158 -4 Q 92 -28 30 -4 Z" fill="#f2e7ce" />
            <path d="M30 -20 L30 -4" stroke="#c9b98f" strokeWidth="3" />
            <path d="M158 -20 L158 -4" stroke="#c9b98f" strokeWidth="3" />
            <path d="M94 -30 L94 -10" stroke="#c9b98f" strokeWidth="2" />
          </g>
          <g transform="translate(120 336)">
            <rect x="-26" y="-70" width="52" height="70" rx="6" fill="#8a5a2e" />
            <circle cy="-52" r="14" fill="#ffdf9e" opacity="0.85" />
            <rect x="-4" y="-38" width="8" height="38" fill="#5e3d20" />
          </g>
        </>
      );
    case "ship":
      return (
        <>
          <Sky colors={["#f2b57e", "#d98d6a", "#5f7ba0"]} />
          <Sun x={130} y={96} r={40} />
          <rect y="288" width="800" height="162" fill="#3f6d8e" />
          <path d="M0 320 Q 100 310 200 320 T 400 320 T 600 320 T 800 320" stroke="#5b87a8" strokeWidth="5" fill="none" opacity="0.8" />
          <path d="M0 360 Q 100 350 200 360 T 400 360 T 600 360 T 800 360" stroke="#5b87a8" strokeWidth="5" fill="none" opacity="0.55" />
          <g transform="translate(430 258)">
            <path d="M-210 40 L 218 40 L 178 96 Q 0 118 -178 96 Z" fill="#3a3f4a" />
            <rect x="-196" y="14" width="388" height="28" fill="#e8e2d2" />
            <rect x="-160" y="-12" width="300" height="28" fill="#d9d2bd" />
            <rect x="-150" y="-40" width="34" height="32" fill="#8a4a3a" />
            <rect x="-150" y="-48" width="34" height="10" fill="#3a3f4a" />
            <rect x="-60" y="-40" width="34" height="32" fill="#8a4a3a" />
            <rect x="-60" y="-48" width="34" height="10" fill="#3a3f4a" />
            <path d="M-133 -56 q 6 -14 2 -26 M-43 -56 q 6 -14 2 -26" stroke="#b8b0a0" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.6" />
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx={-170 + i * 42} cy={28} r={5} fill="#f2e7ce" opacity="0.9" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <rect key={i} x={-146 + i * 42} y={-4} width={14} height={12} rx={2} fill="#7c8aa0" />
            ))}
            <rect x="150" y="-70" width="8" height="44" fill="#6b5a44" />
            <path d="M158 -70 l 34 12 l -34 12 Z" fill="#c94f3d" />
          </g>
        </>
      );
    case "paris":
      return (
        <>
          <Sky colors={["#e8d9b8", "#cfc0a4", "#a8a4b4"]} />
          <circle cx="660" cy="84" r="36" fill="#f6ecd2" opacity="0.85" />
          <rect y="330" width="800" height="120" fill="#8d7a66" />
          <g transform="translate(400 330)" fill="#5e4a44">
            <path d="M-70 0 Q -40 -60 -18 -110 L -10 -110 L -8 -160 Q -6 -190 -3 -205 L -3 -218 L 3 -218 L 3 -205 Q 6 -190 8 -160 L 10 -110 L 18 -110 Q 40 -60 70 0 Z" />
            <path d="M-42 0 Q 0 -44 42 0 Z" fill="#8d7a66" />
            <rect x="-24" y="-116" width="48" height="8" />
            <rect x="-11" y="-166" width="22" height="7" />
          </g>
          <g transform="translate(40 180)">
            <rect width="180" height="150" fill="#cbb894" />
            <path d="M0 0 h180 l -12 -26 h -156 Z" fill="#6e5a4e" />
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((_, c) => (
                <rect key={`${r}-${c}`} x={18 + c * 40} y={26 + r * 40} width={20} height={26} fill="#7c6a52" />
              ))
            )}
            <rect y="140" width="180" height="10" fill="#a8946e" />
          </g>
          <g transform="translate(560 196)">
            <rect width="200" height="134" fill="#d4c19c" />
            <path d="M0 0 h200 l -14 -24 h -172 Z" fill="#6e5a4e" />
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((_, c) => (
                <rect key={`${r}-${c}`} x={20 + c * 44} y={22 + r * 38} width={22} height={26} fill="#7c6a52" />
              ))
            )}
            <rect y="124" width="200" height="10" fill="#ab9878" />
          </g>
          <g transform="translate(520 330)">
            <rect x="-4" y="-58" width="8" height="58" fill="#4a3a30" />
            <circle cy="-66" r="12" fill="#ffdf9e" opacity="0.9" />
          </g>
        </>
      );
  }
}

export default function Scene({
  scene,
  className,
  title,
}: {
  scene: SceneId;
  className?: string;
  title?: string;
}) {
  return (
    <svg viewBox="0 0 800 450" className={className} role="img" aria-label={title ?? scene} preserveAspectRatio="xMidYMid slice">
      <SceneBody scene={scene} />
    </svg>
  );
}
