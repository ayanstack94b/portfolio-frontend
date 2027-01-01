"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { projects } from "@/src/data/projects";
import "./WorkCover.css";

const chartStages = [
  { label: "PLAN", value: 18 },
  { label: "DESIGN", value: 34 },
  { label: "BUILD", value: 52 },
  { label: "TEST", value: 72 },
  { label: "SCALE", value: 96 },
];

const publishedProjectCount = projects.filter(
  (project) => project.publicationStatus === "published",
).length;


function AnimatedGrowthCount() {
  const count = useMotionValue(0);

  const roundedCount = useTransform(
    count,
    (latest) => `+${Math.round(latest)}%`,
  );

  useEffect(() => {
    const controls = animate(count, 96, {
      duration: 2,
      delay: 0.8,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count]);

  return <motion.strong>{roundedCount}</motion.strong>;
}


export default function WorkCover() {
  return (
    <section className="work-cover">
      <div className="work-cover__content">
        <span className="work-cover__eyebrow">A COLLECTION OF MY WORK</span>

        <h1 className="work-cover__title">
          A closer look at
          <span> the things I build.</span>
        </h1>

        <p className="work-cover__description">
          From digital experiences to business ideas, explore the projects,
          experiments and solutions shaped through design and development.
        </p>

        <div className="work-cover__meta">
          <span>DESIGN</span>
          <span className="work-cover__meta-divider">/</span>
          <span>DEVELOPMENT</span>
          <span className="work-cover__meta-divider">/</span>
          <span>EXPERIMENTS</span>
        </div>
      </div>

      <div className="work-cover__dashboard">
        <div className="work-cover__dashboard-header">
          <motion.div
            className="work-cover__growth-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="work-cover__growth-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="work-cover__growth-copy">
              <span>GROW WITH ME</span>
              <AnimatedGrowthCount />
            </div>
          </motion.div>

          <div className="work-cover__project-count">
            <span>PROJECTS</span>
            <strong>{String(publishedProjectCount).padStart(2, "0")}</strong>
          </div>
        </div>

        <div
          className="work-cover__chart"
          role="img"
          aria-label="Illustrative growth chart showing five stages: Plan, Design, Build, Test and Scale."
        >
          <div className="work-cover__chart-axis">
            {[100, 80, 60, 40, 20, 0].map((value) => (
              <span key={value}>{value}%</span>
            ))}
          </div>

          <div className="work-cover__chart-main">
            <div className="work-cover__chart-grid">
              {[0, 1, 2, 3, 4, 5].map((line) => (
                <span key={line} />
              ))}
            </div>

            <svg
              className="work-cover__chart-line"
              viewBox="0 0 500 250"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 48 205 L 148 165 L 248 125 L 348 78 L 448 20"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 1.8,
                  delay: 0.5,
                  ease: "easeInOut",
                }}
              />

              {chartStages.map((stage, index) => {
                const x = 48 + index * 100;
                const y = 250 - stage.value * 2.3;

                return (
                  <motion.circle
                    key={stage.label}
                    cx={x}
                    cy={y}
                    r="6"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.8 + index * 0.2,
                    }}
                  />
                );
              })}
            </svg>

            <div className="work-cover__chart-bars">
              {chartStages.map((stage, index) => (
                <div className="work-cover__chart-column" key={stage.label}>
                  <motion.span
                    className={`work-cover__chart-value ${
                      index === chartStages.length - 1 ? "is-highlighted" : ""
                    }`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.8 + index * 0.2,
                    }}
                  >
                    {stage.value}%
                  </motion.span>

                  <motion.div
                    className={`work-cover__chart-bar work-cover__chart-bar--${index + 1}`}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.25 + index * 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ height: `${stage.value}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="work-cover__chart-labels">
              {chartStages.map((stage) => (
                <span key={stage.label}>{stage.label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
