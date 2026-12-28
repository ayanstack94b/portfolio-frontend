export default function ScanBeam() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-30
        overflow-hidden
        rounded-xl
      "
    >
      {/* Scanning light */}
      <div
        className="
          absolute
          left-0
          top-0
          h-px
          w-full
          bg-primary
          shadow-[0_0_10px_2px_rgba(198,106,53,0.45)]
          animate-[scan_5s_ease-in-out_infinite]
        "
      />

      {/* Soft light glow */}
      <div
        className="
          absolute
          left-0
          top-0
          h-12
          w-full
          bg-gradient-to-b
          from-primary/15
          to-transparent
          animate-[scan_5s_ease-in-out_infinite]
        "
      />
    </div>
  );
}
