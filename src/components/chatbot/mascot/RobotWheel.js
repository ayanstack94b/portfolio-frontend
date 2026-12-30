export default function RobotWheel({ gradients }) {
  return (
    <g className="robot-wheel">
      {/* Fixed suspension mount */}
      <path
        d="M139 306 Q160 296 181 306 L181 320 Q160 326 139 320 Z"
        fill={`url(#${gradients.brown})`}
        stroke="#211711"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Rotating circular wheel */}
      <g className="robot-wheel-rotor">
        {/* Outer rubber tyre */}
        <circle
          cx="160"
          cy="333"
          r="26"
          fill="#211711"
          stroke="#382820"
          strokeWidth="5"
        />

        {/* Tyre sidewall */}
        <circle
          cx="160"
          cy="333"
          r="20"
          fill={`url(#${gradients.wheel})`}
          stroke="#805335"
          strokeWidth="2"
        />

        {/* Orange inner rim */}
        <circle
          cx="160"
          cy="333"
          r="14"
          fill="#382820"
          stroke="#E88B35"
          strokeWidth="4"
        />

        {/* Wheel spokes */}
        <g stroke="#D99A5D" strokeWidth="2.5" strokeLinecap="round">
          <path d="M160 321 V345" />
          <path d="M148 333 H172" />
          <path d="M151.5 324.5 L168.5 341.5" />
          <path d="M168.5 324.5 L151.5 341.5" />
        </g>

        {/* Central axle */}
        <circle
          cx="160"
          cy="333"
          r="6"
          fill={`url(#${gradients.shellLight})`}
          stroke="#382820"
          strokeWidth="2.5"
        />

        <circle cx="160" cy="333" r="2" fill="#C66A35" />
      </g>
    </g>
  );
}
