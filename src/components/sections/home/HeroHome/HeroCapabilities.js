const capabilities = [
  {
    number: "01",
    label: "Product Design",
  },
  {
    number: "02",
    label: "Web Development",
  },
  {
    number: "03",
    label: "Business Solutions",
  },
];

export default function HeroCapabilities() {
  return (
    <div className="mt-14 grid w-full grid-cols-3 border-t border-border pt-5">
      {capabilities.map((capability) => (
        <div key={capability.number} className="flex flex-col gap-2">
          <span className="text-xs font-medium tracking-wider text-primary">
            {capability.number}
          </span>

          <span className="text-[11px] font-semibold leading-relaxed text-foreground sm:text-xs">
            {capability.label}
          </span>
        </div>
      ))}
    </div>
  );
}
