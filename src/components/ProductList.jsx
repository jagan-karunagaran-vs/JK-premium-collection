import ProductCard from "./ProductCard";

const styles = {
  section: {
    width: "100%",
    padding: "48px 24px 80px",
    boxSizing: "border-box",
    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
  },

  header: {
    textAlign: "center",
    marginBottom: "52px",
  },

  eyebrow: {
    display: "inline-block",
    fontSize: "10px",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "700",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: "#c48e28",
    marginBottom: "14px",
    opacity: 0.9,
  },

  heading: {
    margin: "0 0 16px",
    fontSize: "clamp(2rem, 5vw, 3rem)",
    fontWeight: "600",
    color: "#f0e6cc",
    lineHeight: 1.15,
    letterSpacing: "0.01em",
  },

  headingAccent: {
    background:
      "linear-gradient(90deg, #c48e28, #e8b84b, #c48e28)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  dividerWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "14px",
    marginTop: "10px",
  },

  dividerLine: {
    width: "60px",
    height: "1px",
    background:
      "linear-gradient(90deg, transparent, #c48e28)",
    border: "none",
  },

  dividerLineMirrored: {
    width: "60px",
    height: "1px",
    background:
      "linear-gradient(90deg, #c48e28, transparent)",
    border: "none",
  },

  dividerDiamond: {
    width: "6px",
    height: "6px",
    background: "#c48e28",
    transform: "rotate(45deg)",
    flexShrink: 0,
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
    gap: "28px",
    maxWidth: "1280px",
    margin: "0 auto",
  },

  emptyWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 24px",
    textAlign: "center",
    gap: "20px",
  },

  emptyIconRing: {
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    border: "2px solid rgba(196,142,40,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyIcon: {
    width: "32px",
    height: "32px",
    color: "#c48e28",
    opacity: 0.6,
  },

  emptyTitle: {
    margin: 0,
    fontSize: "1.4rem",
    fontWeight: "600",
    color: "#f0e6cc",
    opacity: 0.7,
  },

  emptySubtitle: {
    margin: 0,
    fontSize: "0.82rem",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    color: "#5a5044",
    letterSpacing: "0.03em",
  },

  count: {
    textAlign: "center",
    marginBottom: "32px",
    fontSize: "11px",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "600",
    letterSpacing: "2.5px",
    textTransform: "uppercase",
    color: "#4a4236",
  },
};

export default function ProductList({
  products,
  onAddToCart,
}) {
  return (
    <section
  style={styles.section}
  id="collections"
>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Montserrat:wght@400;600;700&display=swap');
      `}</style>

      <header style={styles.header}>
        <span style={styles.eyebrow}>
          Curated Collection
        </span>

        <h2 style={styles.heading}>
          Our{" "}
          <span style={styles.headingAccent}>
            Finest
          </span>{" "}
          Selection
        </h2>

        <div style={styles.dividerWrapper}>
          <hr style={styles.dividerLine} />

          <div style={styles.dividerDiamond} />

          <hr
            style={styles.dividerLineMirrored}
          />
        </div>
      </header>

      {products && products.length > 0 && (
        <p style={styles.count}>
          {products.length}{" "}
          {products.length === 1
            ? "Item"
            : "Items"}{" "}
          Available
        </p>
      )}

      {!products || products.length === 0 ? (
        <div
          style={styles.emptyWrapper}
          role="status"
          aria-live="polite"
        >
          <div style={styles.emptyIconRing}>
            <svg
              style={styles.emptyIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle
                cx="11"
                cy="11"
                r="8"
              />

              <line
                x1="21"
                y1="21"
                x2="16.65"
                y2="16.65"
              />
            </svg>
          </div>

          <p style={styles.emptyTitle}>
            No products found
          </p>

          <p style={styles.emptySubtitle}>
            Try adjusting your search or
            filters
          </p>
        </div>
      ) : (
        <ul
          style={{
            ...styles.grid,
            listStyle: "none",
            margin: "0 auto",
            padding: 0,
          }}
          aria-label="Product listing"
        >
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}