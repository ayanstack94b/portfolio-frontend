import Image from "next/image";


const projects = [
  {
    id: "dashboard-back",
    title: "Product Dashboard",
    image: "/images/dashboard1.png",
    alt: "Product dashboard interface",
    position: "back",
  },
  {
    id: "dashboard-front",
    title: "Analytics Interface",
    image: "/images/dashboard2.jpg",
    alt: "Analytics dashboard interface",
    position: "front",
  },
  {
    id: "dashboard-third",
    title: "Business Platform",
    image: "/images/dashboard3.jpg",
    alt: "Business platform interface",
    position: "back",
  },
  {
    id: "dashboard-fourth",
    title: "Digital Experience",
    image: "/images/dashboard4.png",
    alt: "Digital experience interface",
    position: "front",
  },
];


export default function ProjectLayers() {
  return (
    <div className="absolute inset-0">
      {projects.map((project) => (
        <div
          key={project.id}
          className={`
            absolute
            overflow-hidden
            rounded-xl
            border border-white/15
            bg-[#211F1D]
            shadow-[0_24px_60px_rgba(56,40,32,0.22)]
            ${
              project.position === "back"
                ? "left-[2%] top-[5%] z-10 w-[78%] -rotate-6 opacity-90"
                : "right-[1%] bottom-[3%] z-20 w-[82%] rotate-3"
            }
          `}
        >
          {/* Dashboard window header */}
          <div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#292725] px-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C66A35]" />
              <span className="h-2 w-2 rounded-full bg-[#D9C8AD]/60" />
              <span className="h-2 w-2 rounded-full bg-white/30" />
            </div>

            <span className="text-[9px] font-medium tracking-wider text-white/60">
              {project.title}
            </span>

            <span className="text-[8px] tracking-wider text-[#C66A35]">
              UI / UX
            </span>
          </div>

          {/* Dashboard image */}
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              priority={project.position === "front"}
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
