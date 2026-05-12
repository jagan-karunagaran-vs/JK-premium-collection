const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap');

  .searchbar {
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 2.5rem 1.5rem 1rem;
  }

  .searchbar__wrapper {
    position: relative;
    width: 100%;
    max-width: 620px;
  }

  .searchbar__icon {
    position: absolute;
    left: 1.1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
    display: flex;
    align-items: center;
    pointer-events: none;
    transition: color 0.25s ease;
  }

  .searchbar__wrapper:focus-within .searchbar__icon {
    color: #d4af37;
  }

  .searchbar__input {
    width: 100%;
    height: 52px;
    padding: 0 3rem 0 3rem;
    background-color: #141414;
    border: 1px solid rgba(212, 175, 55, 0.2);
    border-radius: 2px;
    color: #f0ece4;
    font-family: 'Jost', sans-serif;
    font-size: 0.88rem;
    font-weight: 300;
    letter-spacing: 0.12em;
    outline: none;
    transition:
      border-color 0.25s ease,
      background-color 0.25s ease,
      box-shadow 0.25s ease;
    box-sizing: border-box;
  }

  .searchbar__input::placeholder {
    color: #555;
    letter-spacing: 0.18em;
    font-size: 0.8rem;
    text-transform: uppercase;
  }

  .searchbar__input:focus {
    border-color: #d4af37;
    background-color: #161616;
    box-shadow:
      0 0 0 3px rgba(212, 175, 55, 0.07),
      0 2px 24px rgba(0,0,0,0.4);
  }

  .searchbar__clear {
    position: absolute;
    right: 0.9rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: #555;
    display: flex;
    align-items: center;
    padding: 4px;
    border-radius: 2px;
    transition: color 0.2s ease;
    line-height: 1;
  }

  .searchbar__clear:hover {
    color: #d4af37;
  }

  .searchbar__divider {
    position: absolute;
    bottom: -1.2rem;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 1px;
    background:
      linear-gradient(
        90deg,
        transparent,
        rgba(212,175,55,0.4),
        transparent
      );
  }

  @media (max-width: 600px) {
    .searchbar {
      padding: 1.75rem 1rem 0.5rem;
    }

    .searchbar__input {
      height: 48px;
      font-size: 0.83rem;
    }
  }
`;

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line
      x1="21"
      y1="21"
      x2="16.65"
      y2="16.65"
    />
  </svg>
);

const ClearIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line
      x1="18"
      y1="6"
      x2="6"
      y2="18"
    />

    <line
      x1="6"
      y1="6"
      x2="18"
      y2="18"
    />
  </svg>
);

function SearchBar({
  value,
  onChange,
}) {

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange("");
  };

  return (
    <>
      <style>{styles}</style>

      <section className="searchbar">
        <div className="searchbar__wrapper">

          <span className="searchbar__icon">
            <SearchIcon />
          </span>

          <input
            className="searchbar__input"
            type="search"
            placeholder="Search products..."
            value={value}
            onChange={handleChange}
            autoComplete="off"
          />

          {value && (
            <button
              className="searchbar__clear"
              onClick={handleClear}
            >
              <ClearIcon />
            </button>
          )}

          <span className="searchbar__divider" />
        </div>
      </section>
    </>
  );
}

export default SearchBar;