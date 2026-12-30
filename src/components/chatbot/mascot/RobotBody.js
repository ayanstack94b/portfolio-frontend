export default function RobotBody({ gradients }) {
  return (
    <g className="robot-body">
      {/* Neck connection */}
      <rect
        x="137"
        y="202"
        width="46"
        height="30"
        rx="12"
        fill={`url(#${gradients.brown})`}
        stroke="#211711"
        strokeWidth="4"
      />

      {/* Shoulder joint */}
      <ellipse
        cx="160"
        cy="231"
        rx="82"
        ry="25"
        fill={`url(#${gradients.brown})`}
        stroke="#382820"
        strokeWidth="5"
      />

      {/* Main torso */}
      <path
        d="M91 231
           Q93 218 110 220
           Q160 234 210 220
           Q228 218 230 231
           L222 290
           Q220 313 194 319
           L126 319
           Q100 313 98 290 Z"
        fill={`url(#${gradients.shellLight})`}
        stroke="#382820"
        strokeWidth="6"
      />

      {/* Chest side shadows */}
      <path
        d="M101 245 Q108 267 108 294"
        stroke="#BCA184"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
      />

      <path
        d="M219 245 Q212 267 212 294"
        stroke="#BCA184"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Chest panel */}
      <rect
        x="126"
        y="248"
        width="68"
        height="48"
        rx="13"
        fill={`url(#${gradients.brown})`}
        stroke="#4A3021"
        strokeWidth="4"
      />

      {/* Coding symbol */}
      <path
        d="M146 263 L135 272 L146 281 M174 263 L185 272 L174 281 M166 261 L155 284"
        stroke="#F9A640"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lower torso connector */}
      <path
        d="M128 315 L128 326 Q160 340 192 326 L192 315"
        fill={`url(#${gradients.brown})`}
        stroke="#382820"
        strokeWidth="4"
      />

      {/* Orange accent */}
      <path
        d="M144 323 Q160 329 176 323"
        stroke="#E98A35"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}
