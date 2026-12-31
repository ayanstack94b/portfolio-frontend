// WorkCover.js
import "./WorkCover.css";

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

      {/* Custom visual composition */}
      <div className="work-cover__visual" aria-hidden="true">
        <div className="work-cover__visual-label">
          <span>IDEA</span>
          <span>INTO</span>
          <span>PRODUCT</span>
        </div>

        <div className="work-cover__orbit work-cover__orbit--outer" />
        <div className="work-cover__orbit work-cover__orbit--inner" />

        <div className="work-cover__visual-center">
          <span className="work-cover__center-symbol">✳</span>
        </div>

        <div className="work-cover__shape work-cover__shape--orange" />

        <div className="work-cover__shape work-cover__shape--brown">
          <span>↗</span>
        </div>

        <div className="work-cover__shape work-cover__shape--beige" />

        <div className="work-cover__visual-caption">
          <span>THINK</span>
          <span>BUILD</span>
          <span>REFINE</span>
        </div>

        <div className="work-cover__visual-index">
          <span>01</span>
          <span>—</span>
          <span>∞</span>
        </div>
      </div>
    </section>
  );
}
