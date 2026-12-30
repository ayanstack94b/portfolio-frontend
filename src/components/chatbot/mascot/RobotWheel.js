export default function RobotWheel({ gradients }) {
  return (
    <g className="robot-wheel">
      {/* Wheel upper suspension */}
      <path
        d="M131 320 Q130 334 137 339 L183 339 Q190 334 189 320"
        fill={`url(#${gradients.brown})`}
        stroke="#211711"
        strokeWidth="5"
      />

      {/* Main wheel */}
      <path
        d="M122 317
           Q123 307 138 307
           L182 307
           Q197 307 198 320
           L199 338
           Q197 352 184 355
           L136 355
           Q123 351 122 338 Z"
        fill={`url(#${gradients.wheel})`}
        stroke="#211711"
        strokeWidth="6"
      />

      {/* Orange illuminated wheel ring */}
      <path
        d="M142 318
           Q160 312 178 318
           Q185 323 185 335
           Q185 347 177 349
           L143 349
           Q135 345 135 334
           Q135 323 142 318 Z"
        fill="none"
        stroke="#E88B35"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Inner glow */}
      <path
        d="M145 321 Q160 316 175 321"
        stroke="#FFC06B"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Wheel side detail */}
      <path
        d="M128 329 L128 339"
        stroke="#9A6843"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}
