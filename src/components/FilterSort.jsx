const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap');

  .filtersort {
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 2rem 1.5rem 0.5rem;
  }

  .filtersort__inner {
    width: 100%;
    max-width: 1280px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .filtersort__controls {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
  }

  .filtersort__group {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .filtersort__label {
    font-family: 'Jost', sans-serif;
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #666;
    padding-left: 0.1rem;
  }

  .filtersort__select-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .filtersort__select-wrapper::after {
    content: '';
    position: absolute;
    right: 0.85rem;
    top: 50%;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 5px solid #666;
    pointer-events: none;
  }

  .filtersort__select {
    appearance: none;
    -webkit-appearance: none;
    height: 44px;
    padding: 0 2.4rem 0 1rem;
    background-color: #141414;
    border: 1px solid rgba(212, 175, 55, 0.2);
    border-radius: 2px;
    color: #ccc;
    font-family: 'Jost', sans-serif;
    font-size: 0.78rem;
    outline: none;
    cursor: pointer;
    min-width: 180px;
  }

  .filtersort__select option {
    background-color: #1a1a1a;
    color: #ccc;
  }

  .filtersort__divider {
    width: 1px;
    height: 28px;
    background: rgba(212, 175, 55, 0.15);
  }

  .filtersort__result-count {
    font-family: 'Jost', sans-serif;
    font-size: 0.72rem;
    color: #555;
  }

  .filtersort__result-count span {
    color: #d4af37;
  }
`;

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price — Low to High" },
  { value: "price-desc", label: "Price — High to Low" },
  { value: "name-asc", label: "Name — A to Z" },
  { value: "name-desc", label: "Name — Z to A" },
];

function FilterSort({
  categories,
  activeCategory,
  onCategory,
  sort,
  onSort,
}) {
  return (
    <>
      <style>{styles}</style>

      <section className="filtersort">
        <div className="filtersort__inner">
          <div className="filtersort__controls">

            <div className="filtersort__group">
              <label className="filtersort__label">
                Category
              </label>

              <div className="filtersort__select-wrapper">
                <select
                  className="filtersort__select"
                  value={activeCategory}
                  onChange={(e) =>
                    onCategory(e.target.value)
                  }
                >
                  {categories.map((cat) => (
                    <option
                      key={cat}
                      value={cat}
                    >
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filtersort__divider" />

            <div className="filtersort__group">
              <label className="filtersort__label">
                Sort By
              </label>

              <div className="filtersort__select-wrapper">
                <select
                  className="filtersort__select"
                  value={sort}
                  onChange={(e) =>
                    onSort(e.target.value)
                  }
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FilterSort;