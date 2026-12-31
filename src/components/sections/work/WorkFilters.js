// WorkFilters.js
import "./WorkFilters.css";

const filterCategories = [
  {
    label: "All Works",
    value: "all",
  },
  {
    label: "Web Platforms",
    value: "web-platforms",
  },
  {
    label: "Commerce",
    value: "commerce",
  },
  {
    label: "Experiments",
    value: "experiments",
  },
];

export default function WorkFilters({ activeFilter = "all", onFilterChange }) {
  return (
    <nav className="work-filters" aria-label="Filter projects by category">
      <div className="work-filters__list">
        {filterCategories.map((category) => {
          const isActive = activeFilter === category.value;

          return (
            <button
              key={category.value}
              type="button"
              className={`work-filters__button ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onFilterChange?.(category.value)}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
