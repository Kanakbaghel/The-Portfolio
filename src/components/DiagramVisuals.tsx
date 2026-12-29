import React from 'react';

interface DiagramVisualProps {
  type: 'invoice' | 'sanyam' | 'repository' | 'vaani' | 'foodmatrix' | 'isotherm' | 'autopatch';
}

export const DiagramVisual: React.FC<DiagramVisualProps> = ({ type }) => {
  if (type === 'autopatch') {
    return (
      <div className="relative h-full w-full bg-[#EAEAE4] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="AutoPatch PR Agent pull request visual"
        >
          <defs>
            <pattern id="pr-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#DCDCD4" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="420" height="290" fill="url(#pr-grid)" />

          {/* Clean abstract Git branch / PR motif */}
          <path d="M116 74V216" stroke="#121316" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M116 184C116 146 210 156 210 112"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="116" cy="74" r="10" fill="#FFFFFF" stroke="#121316" strokeWidth="2.5" />
          <circle cx="116" cy="216" r="10" fill="#FFFFFF" stroke="#121316" strokeWidth="2.5" />
          <circle cx="210" cy="112" r="10" fill="#1D4ED8" />

          {/* Minimal label block */}
          <rect x="242" y="92" width="144" height="106" rx="6" fill="#FFFFFF" stroke="#D5D5CD" />
          <text
            x="258"
            y="124"
            fill="#6E717B"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            HACKATHON · TEAM
          </text>
          <text
            x="258"
            y="150"
            fill="#121316"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontSize="16"
            fontWeight="600"
          >
            AutoPatch
          </text>
          <text
            x="258"
            y="170"
            fill="#1D4ED8"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontSize="16"
            fontWeight="600"
          >
            PR Agent
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'isotherm') {
    return (
      <div className="relative h-full w-full bg-[#15181F] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="IsoTherm heat-risk contour mapping visual showing zones and relief facility markers"
        >
          <defs>
            <pattern id="iso-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#232833" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="420" height="290" fill="url(#iso-grid)" />

          {/* Isotherm contour layers (abstract, no fake numbers) */}
          <ellipse cx="195" cy="142" rx="142" ry="92" stroke="#364152" strokeWidth="1.25" fill="#1D4ED8" fillOpacity="0.08" />
          <ellipse cx="195" cy="142" rx="98" ry="64" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.25" fill="#1D4ED8" fillOpacity="0.16" />
          <ellipse cx="195" cy="142" rx="52" ry="34" stroke="#93C5FD" strokeOpacity="0.85" strokeWidth="1.5" fill="#1D4ED8" fillOpacity="0.34" />

          {/* Center risk node */}
          <circle cx="195" cy="142" r="5" fill="#F6F6F3" />

          {/* Nearby relief markers */}
          <circle cx="96" cy="96" r="4" fill="#60A5FA" />
          <text x="106" y="100" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Water
          </text>

          <circle cx="298" cy="106" r="4" fill="#60A5FA" />
          <text x="308" y="110" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Cooling
          </text>

          <circle cx="92" cy="196" r="4" fill="#60A5FA" />
          <text x="102" y="200" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Shade
          </text>

          <circle cx="288" cy="196" r="4" fill="#F6F6F3" />
          <text x="298" y="200" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Medical
          </text>

          <text x="34" y="42" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500">
            ISOTHERM · HEAT RISK MAP
          </text>
          <text x="34" y="264" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Temperature + environmental factors
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'invoice') {
    return (
      <div className="relative h-full w-full bg-[#14171D] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="Invoice Chaser AI agent architecture diagram"
        >
          <defs>
            <pattern id="inv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#222630" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="420" height="290" fill="url(#inv-grid)" />

          <rect x="34" y="42" width="144" height="58" rx="4" fill="#1E222B" stroke="#323845" />
          <text x="50" y="66" fill="#9AA1AF" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            INPUT LEDGER
          </text>
          <text x="50" y="85" fill="#F6F6F3" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="500">
            Unpaid Invoices
          </text>

          <rect x="242" y="42" width="144" height="58" rx="4" fill="#1D4ED8" stroke="#3B82F6" />
          <text x="258" y="66" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            STRANDS SDK
          </text>
          <text x="258" y="85" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="500">
            Risk &amp; Urgency Agent
          </text>

          <rect x="34" y="176" width="106" height="62" rx="4" fill="#1E222B" stroke="#323845" />
          <text x="48" y="201" fill="#9AA1AF" fontFamily="JetBrains Mono, monospace" fontSize="9">
            01
          </text>
          <text x="48" y="220" fill="#F6F6F3" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="500">
            Reminders
          </text>

          <rect x="157" y="176" width="106" height="62" rx="4" fill="#1E222B" stroke="#323845" />
          <text x="171" y="201" fill="#9AA1AF" fontFamily="JetBrains Mono, monospace" fontSize="9">
            02
          </text>
          <text x="171" y="220" fill="#F6F6F3" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="500">
            Instalments
          </text>

          <rect x="280" y="176" width="106" height="62" rx="4" fill="#1E222B" stroke="#323845" />
          <text x="294" y="201" fill="#9AA1AF" fontFamily="JetBrains Mono, monospace" fontSize="9">
            03
          </text>
          <text x="294" y="220" fill="#F6F6F3" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="500">
            Cash Forecast
          </text>

          <path d="M178 71H234" stroke="#60A5FA" strokeWidth="1.5" />
          <polygon points="240,71 232,67 232,75" fill="#60A5FA" />

          <path d="M314 100V138H87V168" stroke="#5A6170" strokeWidth="1.25" />
          <path d="M210 138V168" stroke="#5A6170" strokeWidth="1.25" />
          <path d="M333 138V168" stroke="#5A6170" strokeWidth="1.25" />
          <polygon points="87,174 83,166 91,166" fill="#5A6170" />
          <polygon points="210,174 206,166 214,166" fill="#5A6170" />
          <polygon points="333,174 329,166 337,166" fill="#5A6170" />
        </svg>
      </div>
    );
  }

  if (type === 'sanyam') {
    return (
      <div className="relative h-full w-full bg-[#ECECE6] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="Sanyam daily learning round structure diagram"
        >
          <rect x="44" y="34" width="332" height="222" rx="8" fill="#FFFFFF" stroke="#D5D5CD" />
          <line x1="44" y1="76" x2="376" y2="76" stroke="#ECECE6" strokeWidth="1.5" />

          <text x="64" y="60" fill="#121316" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="600">
            Sanyam · Daily Practice
          </text>
          <text x="308" y="59" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500">
            EN / हिंदी
          </text>

          {/* Session duration blocks */}
          <rect x="64" y="98" width="90" height="44" rx="5" fill="#F6F6F3" stroke="#E0E0D8" />
          <text x="86" y="124" fill="#121316" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="500">
            2 min
          </text>

          <rect x="165" y="98" width="90" height="44" rx="5" fill="#1D4ED8" />
          <text x="187" y="124" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="500">
            5 min
          </text>

          <rect x="266" y="98" width="90" height="44" rx="5" fill="#F6F6F3" stroke="#E0E0D8" />
          <text x="284" y="124" fill="#121316" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="500">
            10 min
          </text>

          {/* Track bars */}
          <text x="64" y="176" fill="#6E717B" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            FOCUS TRACKS
          </text>
          <rect x="64" y="188" width="292" height="10" rx="3" fill="#F0F0EA" />
          <rect x="64" y="188" width="218" height="10" rx="3" fill="#121316" />

          <rect x="64" y="208" width="292" height="10" rx="3" fill="#F0F0EA" />
          <rect x="64" y="208" width="164" height="10" rx="3" fill="#1D4ED8" />

          <text x="64" y="238" fill="#52555E" fontFamily="DM Sans, sans-serif" fontSize="11">
            Maths · Logic · Science · English · GK · Streaks
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'vaani') {
    return (
      <div className="relative h-full w-full bg-[#EAEAE4] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="Audio waveform with timestamped noise event detections"
        >
          {/* Baseline */}
          <line x1="36" y1="150" x2="384" y2="150" stroke="#C8C8C0" strokeWidth="1" />

          {/* Highlighted event windows */}
          <rect x="78" y="64" width="76" height="172" rx="4" fill="#1D4ED8" fillOpacity="0.1" stroke="#1D4ED8" strokeOpacity="0.45" strokeDasharray="3 3" />
          <text x="88" y="54" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="500">
            HORN · 01.4s
          </text>

          <rect x="234" y="64" width="92" height="172" rx="4" fill="#121316" fillOpacity="0.06" stroke="#121316" strokeOpacity="0.3" strokeDasharray="3 3" />
          <text x="242" y="54" fill="#121316" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="500">
            DOORBELL · 04.8s
          </text>

          {/* Waveform bars */}
          {[
            16, 28, 20, 44, 24, 62, 78, 92, 68, 84, 54, 30, 22, 36, 48, 28, 18, 40,
            66, 98, 72, 86, 60, 44, 26, 20, 32, 16,
          ].map((h, i) => {
            const x = 44 + i * 12;
            const inHorn = x >= 78 && x <= 152;
            const inBell = x >= 234 && x <= 324;
            return (
              <rect
                key={i}
                x={x}
                y={150 - h / 2}
                width="5"
                height={h}
                rx="2"
                fill={inHorn ? '#1D4ED8' : inBell ? '#121316' : '#9E9F9A'}
              />
            );
          })}

          <text x="36" y="262" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            IndoML 2026 · Speech Audio Segmentation Pipeline
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'foodmatrix') {
    return (
      <div className="relative h-full w-full bg-[#F1F1EC] flex items-center justify-center p-7 overflow-hidden">
        <svg
          viewBox="0 0 420 290"
          className="w-full h-full max-w-[380px]"
          fill="none"
          role="img"
          aria-label="Global food trade flow matrix and comparative dependency bars"
        >
          <text x="40" y="50" fill="#121316" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500">
            FAOSTAT · TRADE DEPENDENCY INDEX
          </text>
          <line x1="40" y1="64" x2="380" y2="64" stroke="#D7D7CE" strokeWidth="1" />

          {/* Clean architectural bar matrix */}
          {[
            { y: 88, label: 'Cereals', imp: 182, exp: 118 },
            { y: 126, label: 'Pulses', imp: 146, exp: 84 },
            { y: 164, label: 'Oils', imp: 204, exp: 92 },
            { y: 202, label: 'Dairy', imp: 112, exp: 138 },
          ].map((row) => (
            <g key={row.label}>
              <text x="40" y={row.y + 13} fill="#52555E" fontFamily="DM Sans, sans-serif" fontSize="11.5">
                {row.label}
              </text>
              <rect x="108" y={row.y} width={row.imp} height="9" rx="2" fill="#1D4ED8" />
              <rect x="108" y={row.y + 13} width={row.exp} height="9" rx="2" fill="#121316" />
            </g>
          ))}

          {/* Legend */}
          <rect x="40" y="250" width="10" height="6" rx="1" fill="#1D4ED8" />
          <text x="56" y="256" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Import exposure
          </text>
          <rect x="180" y="250" width="10" height="6" rx="1" fill="#121316" />
          <text x="196" y="256" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            Export capacity
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#EAEAE4] flex items-center justify-center p-7 overflow-hidden">
      <svg
        viewBox="0 0 420 290"
        className="w-full h-full max-w-[380px]"
        fill="none"
        role="img"
        aria-label="Structured repository hierarchy diagram for The Data Science Journey"
      >
        <path
          d="M40 58H380M40 116H380M40 174H380M40 232H380"
          stroke="#D6D6CE"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        <rect x="44" y="38" width="214" height="34" rx="4" fill="#121316" />
        <text
          x="58"
          y="59"
          fill="#F6F6F3"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fontWeight="500"
        >
          The_Data_Science_Journey
        </text>

        <path d="M84 72V232" stroke="#9B9E98" strokeWidth="1.25" />
        <path d="M84 110H128" stroke="#9B9E98" strokeWidth="1.25" />
        <path d="M84 150H128" stroke="#9B9E98" strokeWidth="1.25" />
        <path d="M84 191H128" stroke="#9B9E98" strokeWidth="1.25" />
        <path d="M84 232H128" stroke="#1D4ED8" strokeWidth="1.5" />

        <g>
          <rect x="128" y="94" width="234" height="32" rx="4" fill="#FFFFFF" stroke="#D4D4CC" />
          <text x="142" y="114" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            01–02 · Math, Stats &amp; Python
          </text>
        </g>
        <g>
          <rect x="128" y="134" width="234" height="32" rx="4" fill="#FFFFFF" stroke="#D4D4CC" />
          <text x="142" y="154" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            03–05 · R, SQL &amp; Power BI
          </text>
        </g>
        <g>
          <rect x="128" y="175" width="234" height="32" rx="4" fill="#FFFFFF" stroke="#D4D4CC" />
          <text x="142" y="195" fill="#52555E" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            06 · Machine Learning
          </text>
        </g>
        <g>
          <rect x="128" y="216" width="234" height="32" rx="4" fill="#1D4ED8" />
          <text x="142" y="236" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="500">
            07–08 · DL &amp; GenAI (In progress)
          </text>
        </g>
      </svg>
    </div>
  );
};
