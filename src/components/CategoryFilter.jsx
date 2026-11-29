import { capitalize } from "../utils/format";

const pillClass = (isActive) =>
  `rounded-full border px-4 py-2 text-sm font-medium transition ${
    isActive
      ? "border-gold-solid bg-gold-solid text-black"
      : "border-line text-muted hover:border-gold hover:text-fg"
  }`;

function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => onChange("")} className={pillClass(active === "")}>
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={pillClass(active === category)}
        >
          {capitalize(category)}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;