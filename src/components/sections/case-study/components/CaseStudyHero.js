import Image from "next/image";

export default function CaseStudyHero({ caseStudy }) {
  const { hero, metadata } = caseStudy;

  return (
    <section className="case-study-hero section-padding">
      <div className="container">
        <div className="case-study-hero__content">
          <span className="section-label">{hero.eyebrow}</span>

          <h1 className="mt-5 max-w-4xl text-5xl leading-tight md:text-7xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {hero.description}
          </p>

          {metadata.category?.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {metadata.category.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-xs font-semibold md:text-sm"
                >
                  {category}
                </li>
              ))}
            </ul>
          )}

          {metadata.liveUrl && (
            <a
              href={metadata.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="main-cta mt-8"
            >
              Visit live website
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {hero.coverImage && (
          <div className="case-study-hero__visual mt-16">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={hero.coverImage}
                alt={`${hero.title} website desktop and mobile preview`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
