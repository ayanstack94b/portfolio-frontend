export default function RobotHead({ gradients, state = "idle", glowId }) {
  const eyeColor = "#FFB84D";

  const eyes = {
    idle: (
      <>
        <ellipse cx="116" cy="112" rx="9" ry="13" />
        <ellipse cx="198" cy="112" rx="9" ry="13" />
      </>
    ),

    happy: (
      <>
        <path d="M103 119 Q116 97 130 119" />
        <path d="M184 119 Q198 97 211 119" />
      </>
    ),

    thinking: (
      <>
        <ellipse cx="116" cy="112" rx="8" ry="11" />
        <ellipse cx="198" cy="112" rx="8" ry="11" />
      </>
    ),

    listening: (
      <>
        <ellipse cx="116" cy="112" rx="10" ry="14" />
        <ellipse cx="198" cy="112" rx="10" ry="14" />
      </>
    ),

    typing: (
      <>
        <circle cx="116" cy="112" r="7" />
        <circle cx="198" cy="112" r="7" />
      </>
    ),

    helping: (
      <>
        <ellipse cx="116" cy="112" rx="9" ry="13" />
        <ellipse cx="198" cy="112" rx="9" ry="13" />
      </>
    ),
  };

  return (
    <g className="robot-head">
      {/* Antenna */}
      <path
        d="M153 64 Q151 42 163 31"
        stroke="#382820"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M153 64 Q151 42 163 31"
        stroke="#A77A50"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="164" cy="25" r="13" fill={`url(#${gradients.brown})`} />
      <circle cx="164" cy="25" r="8" fill={`url(#${gradients.orange})`} />
      <circle cx="161" cy="22" r="3" fill="#FFF1CE" />

      {/* Headphone connectors */}
      <path
        d="M65 115 Q53 130 58 155"
        stroke="#382820"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M255 115 Q267 130 262 155"
        stroke="#382820"
        strokeWidth="13"
        strokeLinecap="round"
      />

      {/* Left headphone */}
      <ellipse
        cx="60"
        cy="148"
        rx="18"
        ry="29"
        fill={`url(#${gradients.brown})`}
      />
      <ellipse
        cx="60"
        cy="148"
        rx="12"
        ry="21"
        fill={`url(#${gradients.orange})`}
      />
      <ellipse cx="60" cy="148" rx="6" ry="14" fill="#57331F" />

      {/* Right headphone */}
      <ellipse
        cx="260"
        cy="148"
        rx="18"
        ry="29"
        fill={`url(#${gradients.brown})`}
      />
      <ellipse
        cx="260"
        cy="148"
        rx="12"
        ry="21"
        fill={`url(#${gradients.orange})`}
      />
      <ellipse cx="260" cy="148" rx="6" ry="14" fill="#57331F" />

      {/* Head shell */}
      <path
        d="M66 103
           Q66 63 108 53
           Q160 36 212 53
           Q254 64 254 105
           L253 160
           Q249 194 219 208
           Q160 229 101 208
           Q70 194 66 160 Z"
        fill={`url(#${gradients.shell})`}
        stroke="#382820"
        strokeWidth="7"
      />

      {/* Shell highlight */}
      <path
        d="M91 79 Q125 52 170 55"
        stroke="#FFF9EB"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.9"
      />

      <path
        d="M91 185 Q160 217 229 185"
        stroke="#AD9275"
        strokeWidth="3"
        opacity="0.5"
        fill="none"
      />

      {/* Dark visor */}
      <path
        d="M80 116
           Q82 91 116 85
           Q160 74 204 85
           Q239 91 240 116
           L239 154
           Q236 181 211 190
           Q160 207 109 190
           Q84 181 81 154 Z"
        fill={`url(#${gradients.brown})`}
        stroke="#4A3021"
        strokeWidth="3"
      />

      {/* Animated eyes */}
      <g
        className="robot-eyes"
        stroke={eyeColor}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={eyeColor}
        filter={`url(#${glowId})`}
      >
        {eyes[state] || eyes.idle}
      </g>

      {/* Small eye highlights */}
      <g className="robot-eye-highlights" fill="#FFF3D5">
        <circle cx="113" cy="107" r="2.5" />
        <circle cx="195" cy="107" r="2.5" />
      </g>

      {/* Visor reflection */}
      <path
        d="M95 100 Q113 89 132 91"
        stroke="#A67A55"
        strokeWidth="2"
        opacity="0.4"
        strokeLinecap="round"
      />

      {/* Mechanical neck */}
      <path
        d="M125 207 L124 219 Q160 235 196 219 L195 207"
        fill={`url(#${gradients.brown})`}
        stroke="#382820"
        strokeWidth="4"
      />
    </g>
  );
}
