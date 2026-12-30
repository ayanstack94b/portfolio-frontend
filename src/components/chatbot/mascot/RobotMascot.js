"use client";

import { useEffect, useId, useState } from "react";

import RobotHead from "./RobotHead";
import RobotBody from "./RobotBody";
import RobotArms from "./RobotArms";
import RobotWheel from "./RobotWheel";

import "./RobotMascot.css";

const ACTIVITIES = [
  { name: "thinking", duration: 3500, weight: 3 },
  { name: "helping", duration: 3000, weight: 4 },
  { name: "spinning", duration: 2200, weight: 1 },
  { name: "roaming", duration: 3500, weight: 2 },
];

function getRandomActivity() {
  const weightedActivities = ACTIVITIES.flatMap((activity) =>
    Array(activity.weight).fill(activity),
  );

  return weightedActivities[
    Math.floor(Math.random() * weightedActivities.length)
  ];
}

export default function RobotMascot({
  state = "idle",
  size = 220,
  className = "",
  auto = false,
}) {
  const id = useId().replace(/:/g, "");

  const [activity, setActivity] = useState("idle");

  useEffect(() => {
    if (!auto) return;

    let activityTimer;
    let idleTimer;
    let cancelled = false;

    function scheduleActivity() {
      const nextActivity = getRandomActivity();
      console.log("🤖 Robot activity:", nextActivity.name);
      setActivity(nextActivity.name);

      activityTimer = setTimeout(() => {
        if (cancelled) return;

        scheduleActivity();
      }, nextActivity.duration);
    }

    scheduleActivity();

    return () => {
      cancelled = true;
      clearTimeout(activityTimer);
      clearTimeout(idleTimer);
    };
  }, [auto]);

  const currentState = auto ? activity : state;

  const headState =
    currentState === "thinking"
      ? "thinking"
      : currentState === "helping"
        ? "helping"
        : "idle";

  const gradients = {
    shell: `${id}-shell`,
    shellLight: `${id}-shell-light`,
    brown: `${id}-brown`,
    orange: `${id}-orange`,
    wheel: `${id}-wheel`,
  };

  return (
    <div
      className={`robot-mascot robot-mascot--${currentState} ${className}`}
      style={{ width: size, height: size * 1.12 }}
      role="img"
      aria-label={`Portfolio assistant robot, ${currentState}`}
    >
      <svg
        viewBox="0 0 370 360"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradients.shell} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF9EC" />
            <stop offset="45%" stopColor="#E8D5B9" />
            <stop offset="100%" stopColor="#BFA58A" />
          </linearGradient>

          <linearGradient
            id={gradients.shellLight}
            x1="0"
            y1="0"
            x2="0.8"
            y2="1"
          >
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="100%" stopColor="#DCC5A5" />
          </linearGradient>

          <linearGradient id={gradients.brown} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#65402B" />
            <stop offset="55%" stopColor="#382820" />
            <stop offset="100%" stopColor="#211711" />
          </linearGradient>

          <linearGradient id={gradients.orange} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD18A" />
            <stop offset="100%" stopColor="#C66A35" />
          </linearGradient>

          <linearGradient id={gradients.wheel} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#805335" />
            <stop offset="50%" stopColor="#382820" />
            <stop offset="100%" stopColor="#1C120D" />
          </linearGradient>

          <filter
            id={`${id}-glow`}
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id={`${id}-shadow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <ellipse
          cx="160"
          cy="345"
          rx="65"
          ry="9"
          fill="#382820"
          opacity="0.16"
          filter={`url(#${id}-shadow)`}
        />

        <RobotBody gradients={gradients} />
        <RobotArms gradients={gradients} />
        <RobotWheel gradients={gradients} />

        <RobotHead
          gradients={gradients}
          state={headState}
          glowId={`${id}-glow`}
        />
      </svg>
    </div>
  );
}
