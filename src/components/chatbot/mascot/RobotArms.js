export default function RobotArms({ gradients }) {
  return (
    <g className="robot-arms">
      {/* LEFT ARM — RELAXED */}

      <g className="robot-arm robot-arm--left">
        <circle
          cx="94"
          cy="239"
          r="17"
          fill={`url(#${gradients.brown})`}
          stroke="#382820"
          strokeWidth="5"
        />

        <path
          d="M89 250 Q67 266 72 282"
          stroke="#382820"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M89 250 Q67 266 72 282"
          stroke={`url(#${gradients.shell})`}
          strokeWidth="12"
          strokeLinecap="round"
        />

        <circle
          cx="72"
          cy="282"
          r="12"
          fill={`url(#${gradients.brown})`}
          stroke="#382820"
          strokeWidth="4"
        />

        <path
          d="M72 287 Q66 303 79 310"
          stroke="#382820"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M72 287 Q66 303 79 310"
          stroke={`url(#${gradients.shellLight})`}
          strokeWidth="12"
          strokeLinecap="round"
        />

        <path
          d="M78 303 Q65 298 57 307 Q49 315 59 326 Q68 337 83 331 Q96 326 89 313 Z"
          fill={`url(#${gradients.brown})`}
          stroke="#382820"
          strokeWidth="4"
        />

        <path
          d="M61 312 L55 306 M69 310 L64 301"
          stroke="#967052"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* RIGHT ARM — OUTWARD WAVING POSITION */}

      <g className="robot-arm robot-arm--right">
        {/* Shoulder */}
        <circle
          cx="226"
          cy="238"
          r="17"
          fill={`url(#${gradients.brown})`}
          stroke="#382820"
          strokeWidth="5"
        />

        {/* Upper arm */}
        <g className="robot-upper-arm">
          <path
            d="M235 232 Q260 225 276 210"
            stroke="#382820"
            strokeWidth="20"
            strokeLinecap="round"
          />

          <path
            d="M235 232 Q260 225 276 210"
            stroke={`url(#${gradients.shell})`}
            strokeWidth="13"
            strokeLinecap="round"
          />

          {/* Elbow */}
          <circle
            cx="276"
            cy="210"
            r="12"
            fill={`url(#${gradients.brown})`}
            stroke="#382820"
            strokeWidth="4"
          />

          {/* Forearm */}
          <g className="robot-forearm">
            <path
              d="M280 204 Q295 190 296 174"
              stroke="#382820"
              strokeWidth="19"
              strokeLinecap="round"
            />

            <path
              d="M280 204 Q295 190 296 174"
              stroke={`url(#${gradients.shellLight})`}
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Wrist */}
            <circle
              cx="296"
              cy="174"
              r="8"
              fill={`url(#${gradients.brown})`}
              stroke="#382820"
              strokeWidth="3"
            />

            {/* Hand */}
            <g className="robot-hand">
              <path
                d="M290 175
                   Q280 169 284 158
                   L289 145
                   Q292 139 298 144
                   Q301 147 298 155
                   L304 137
                   Q307 130 313 133
                   Q319 136 315 144
                   L311 157
                   L319 147
                   Q325 141 330 147
                   Q334 152 328 159
                   L317 174
                   Q306 186 290 175 Z"
                fill={`url(#${gradients.brown})`}
                stroke="#382820"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Finger details */}
              <path
                d="M298 154 L295 162 M312 148 L308 159 M324 157 L317 165"
                stroke="#A77A50"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}
