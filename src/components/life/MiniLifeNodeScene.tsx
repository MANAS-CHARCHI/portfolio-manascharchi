import type { LifeYearEntry } from '../../data/lifeData';

function MiniHead({
  cx,
  cy,
  r = 7,
  hair = 'kid',
  glasses = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  hair?: 'baby' | 'kid' | 'teen' | 'adult';
  glasses?: boolean;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#F5C6A5" stroke="#3E2723" strokeWidth="1.1" />
      {hair === 'baby' ? (
        <path
          d={`M ${cx - 2} ${cy - r + 1} Q ${cx} ${cy - r - 3} ${cx + 2} ${cy - r + 1}`}
          fill="none"
          stroke="#262020"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M ${cx - r + 0.5} ${cy - 1.5} Q ${cx} ${cy - r - 3} ${cx + r - 0.5} ${cy - 1.5} Q ${cx} ${cy - r + 3} ${cx - r + 0.5} ${cy - 1.5} Z`}
          fill="#1F1B1B"
        />
      )}
      <circle cx={cx - r * 0.34} cy={cy - 0.4} r="0.9" fill="#18181B" />
      <circle cx={cx + r * 0.34} cy={cy - 0.4} r="0.9" fill="#18181B" />
      {glasses && (
        <g stroke="#1E293B" strokeWidth="0.9" fill="none">
          <rect x={cx - r * 0.65} y={cy - 2.4} width={r * 0.52} height="3.8" rx="1" />
          <rect x={cx + r * 0.12} y={cy - 2.4} width={r * 0.52} height="3.8" rx="1" />
        </g>
      )}
      <path
        d={`M ${cx - 2.2} ${cy + 2.4} Q ${cx} ${cy + 4.2} ${cx + 2.2} ${cy + 2.4}`}
        fill="none"
        stroke="#5D4037"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>
  );
}

export function MiniLifeNodeScene({ entry }: { entry: LifeYearEntry }) {
  const { scene, year } = entry;

  if (scene === 'future-blank') {
    return (
      <svg viewBox="0 0 64 40" className="lt-mini-svg lt-future-svg" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="56"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.45"
        />
        <line
          x1="16"
          y1="20"
          x2="48"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 56" className="lt-mini-svg" aria-hidden="true">
      {scene === 'birth' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#FFFBEB" />
          <circle cx="96" cy="14" r="7" fill="#FDE68A" />
          <path d="M34 44 Q60 52 86 44" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="38" y="26" width="44" height="17" rx="6" fill="#D97706" />
          <rect x="41" y="29" width="38" height="11" rx="4" fill="#FEF3C7" />
          <MiniHead cx={50} cy={29} r={6.5} hair="baby" />
        </g>
      )}

      {scene === 'toddler' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#FFFBEB" />
          <rect x="22" y="34" width="12" height="12" rx="2" fill="#EF4444" />
          <rect x="36" y="34" width="12" height="12" rx="2" fill="#3B82F6" />
          <g transform="translate(64, 14)">
            <rect x="5" y="16" width="14" height="17" rx="4" fill="#F59E0B" />
            <line x1="8" y1="33" x2="6" y2="40" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="33" x2="18" y2="40" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
            <MiniHead cx={12} cy={9} r={6.8} hair="kid" />
          </g>
        </g>
      )}

      {scene === 'bike-school' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#FFF7ED" />
          <circle cx="72" cy="12" r="5.5" fill="#FCD34D" />
          <rect x="86" y="23" width="28" height="19" rx="2" fill="#FFFBEB" stroke="#EA580C" strokeWidth="1.2" />
          <polygon points="84,23 100,13 116,23" fill="#EA580C" />
          <rect x="97" y="32" width="6" height="10" fill="#78350F" />
          <rect x="0" y="42" width="120" height="14" fill="#334155" />
          <line x1="0" y1="49" x2="120" y2="49" stroke="#FDE047" strokeWidth="1.4" strokeDasharray="6 4" className="lt-road-dash" />
          <g className="lt-bike-bob">
            <g transform="translate(20, 40)">
              <circle cx="0" cy="0" r="8" fill="#0F172A" />
              <circle cx="0" cy="0" r="4.5" fill="#CBD5E1" />
              <g className="lt-wheel-spin">
                <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#475569" strokeWidth="1" />
                <line x1="0" y1="-4.5" x2="0" y2="4.5" stroke="#475569" strokeWidth="1" />
              </g>
            </g>
            <g transform="translate(62, 40)">
              <circle cx="0" cy="0" r="8" fill="#0F172A" />
              <circle cx="0" cy="0" r="4.5" fill="#CBD5E1" />
              <g className="lt-wheel-spin">
                <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#475569" strokeWidth="1" />
                <line x1="0" y1="-4.5" x2="0" y2="4.5" stroke="#475569" strokeWidth="1" />
              </g>
            </g>
            <path d="M20 40 L32 29 L50 29 L62 40" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="23" y="26" width="22" height="5" rx="2.5" fill="#1E293B" />
            <line x1="52" y1="22" x2="62" y2="40" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="58" cy="26" r="2.6" fill="#FEF08A" />
            <rect x="22" y="16" width="4.5" height="8" rx="1.5" fill="#F59E0B" />
            <rect x="25" y="15" width="9" height="11" rx="3" fill="#3B82F6" />
            <MiniHead cx={30} cy={10} r={5} hair="kid" />
            <rect x="37" y="12" width="11" height="16" rx="3" fill="#0F766E" />
            <line x1="47" y1="17" x2="54" y2="22" stroke="#F5C6A5" strokeWidth="2" strokeLinecap="round" />
            <MiniHead cx={42} cy={6.5} r={5.8} hair="adult" />
          </g>
        </g>
      )}

      {scene === 'primary-school' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#FFF7ED" />
          <rect x="48" y="10" width="60" height="34" rx="4" fill="#14532D" stroke="#92400E" strokeWidth="2.5" />
          <text x="78" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FEF08A" fontFamily="monospace">
            {entry.stageTag}
          </text>
          <g transform="translate(18, 14)">
            <rect x="-3" y="16" width="7" height="14" rx="2" fill="#EA580C" />
            <rect x="3" y="15" width="14" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <polygon points="10,16 8.5,24 10,27 11.5,24" fill="#DC2626" />
            <MiniHead cx={10} cy={8} r={6.5} hair="kid" />
          </g>
        </g>
      )}

      {scene === 'school-transfer' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#F0FDFA" />
          <rect x="8" y="20" width="36" height="24" rx="3" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.2" />
          <text x="26" y="35" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#9A3412">SSVM-1</text>
          <path d="M47 32 L68 32" stroke="#0F766E" strokeWidth="2.2" />
          <polygon points="67,28 74,32 67,36" fill="#0F766E" />
          <rect x="76" y="16" width="36" height="28" rx="3" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.4" />
          <text x="94" y="33" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#0F766E">SSVM-2</text>
        </g>
      )}

      {scene === 'high-school' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#F0FDFA" />
          <rect x="48" y="10" width="60" height="34" rx="4" fill="#0F172A" stroke="#0D9488" strokeWidth="2" />
          <text x="78" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5EEAD4" fontFamily="monospace">
            {entry.stageTag}
          </text>
          <g transform="translate(18, 13)">
            <rect x="3" y="15" width="14" height="22" rx="4" fill="#14B8A6" />
            <MiniHead cx={10} cy={8} r={6.5} hair="teen" />
          </g>
        </g>
      )}

      {(scene === 'plus-two' || scene === 'plus-two-grad') && (
        <g>
          <rect width="120" height="56" rx="8" fill="#EFF6FF" />
          <g transform="translate(80, 29)" stroke="#2563EB" strokeWidth="1.2" fill="none">
            <ellipse rx="16" ry="5.5" transform="rotate(30)" />
            <ellipse rx="16" ry="5.5" transform="rotate(-30)" />
            <circle cx="0" cy="0" r="2.6" fill="#2563EB" />
          </g>
          <g transform="translate(20, 13)">
            <rect x="3" y="16" width="15" height="22" rx="4" fill="#2563EB" />
            <MiniHead cx={10.5} cy={9} r={6.5} hair="teen" />
            {scene === 'plus-two-grad' && (
              <polygon points="1,2 10.5,-3 20,2 10.5,6" fill="#0F172A" />
            )}
          </g>
        </g>
      )}

      {scene === 'bca' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#1E1B4B" />
          <rect x="48" y="12" width="58" height="30" rx="4" fill="#0F172A" stroke="#6366F1" strokeWidth="1.3" />
          <text x="77" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#34D399" fontFamily="monospace">
            {`{ BCA }`}
          </text>
          <g transform="translate(18, 14)">
            <rect x="3" y="16" width="16" height="22" rx="4" fill="#4F46E5" />
            <MiniHead cx={11} cy={9} r={6.5} hair="adult" />
          </g>
        </g>
      )}

      {scene === 'ojee-mca' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#1E1B4B" />
          <g transform="translate(80, 28)">
            <circle cx="0" cy="0" r="16" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#78350F">OJEE</text>
            <text x="0" y="7" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#78350F" fontFamily="monospace">
              {year === 2022 ? '#85' : 'MCA'}
            </text>
          </g>
          <g transform="translate(18, 14)">
            <rect x="3" y="16" width="16" height="22" rx="4" fill="#7C3AED" />
            <MiniHead cx={11} cy={9} r={6.5} hair="adult" glasses />
          </g>
        </g>
      )}

      {scene === 'gate-2025' && (
        <g>
          <rect width="120" height="56" rx="8" fill="#0F172A" />
          <rect x="46" y="10" width="64" height="36" rx="6" fill="#064E3B" stroke="#FBBF24" strokeWidth="1.5" />
          <text x="78" y="25" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FDE047" fontFamily="monospace">
            GATE CSE
          </text>
          <text x="78" y="38" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">
            2025 ✓
          </text>
          <g transform="translate(15, 14)">
            <rect x="3" y="16" width="16" height="24" rx="4" fill="#059669" />
            <MiniHead cx={11} cy={9} r={6.5} hair="adult" glasses />
          </g>
        </g>
      )}

      {(scene === 'engineer' || scene === 'engineer-now') && (
        <g>
          <rect width="120" height="56" rx="8" fill="#0F172A" />
          <rect x="48" y="12" width="58" height="28" rx="4" fill="#020617" stroke="#34D399" strokeWidth="1.4" />
          <line x1="55" y1="21" x2="80" y2="21" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="27" x2="94" y2="27" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <line x1="59" y1="33" x2="84" y2="33" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          {scene === 'engineer-now' && (
            <circle cx="98" cy="18" r="3.2" fill="#34D399" className="lt-pulse-dot" />
          )}
          <g transform="translate(16, 14)">
            <rect x="3" y="16" width="16" height="24" rx="4" fill="#059669" />
            <MiniHead cx={11} cy={9} r={6.5} hair="adult" glasses />
          </g>
        </g>
      )}
    </svg>
  );
}
