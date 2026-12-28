export default function GlitchTransition() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-40
        overflow-hidden
        rounded-xl
      "
    >
      {/* Horizontal distortion bands */}
      <span
        className="
          absolute
          left-0
          top-[28%]
          h-px
          w-full
          bg-primary/70
          opacity-0
          animate-[glitch_7s_steps(2,end)_infinite]
        "
      />

      <span
        className="
          absolute
          right-0
          top-[52%]
          h-[2px]
          w-[65%]
          bg-white/40
          opacity-0
          animate-[glitch_7s_steps(2,end)_infinite_0.15s]
        "
      />

      <span
        className="
          absolute
          left-0
          top-[73%]
          h-px
          w-[80%]
          bg-primary/50
          opacity-0
          animate-[glitch_7s_steps(2,end)_infinite_0.3s]
        "
      />

      {/* Subtle RGB-style accent */}
      <div
        className="
        absolute
        inset-0
        bg-primary/[0.025]
        mix-blend-screen
      "
      />
    </div>
  );
}
