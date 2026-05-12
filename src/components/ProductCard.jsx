import { useState } from "react";

const styles = {
  card: {
  position: "relative",
  background: "linear-gradient(145deg, #1a1612 0%, #0f0d0a 100%)",
  border: "1px solid #2a2218",
  borderRadius: "16px",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  height: "100%",
},

  cardHover: {
    transform: "translateY(-8px)",
    boxShadow:
      "0 24px 60px rgba(196, 142, 40, 0.18), 0 8px 24px rgba(0,0,0,0.5)",
  },

  imageWrapper: {
    position: "relative",
    width: "100%",
    paddingTop: "72%",
    overflow: "hidden",
    background: "#120f0a",
  },

  image: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
  },

  imageHover: {
    transform: "scale(1.07)",
  },

  imageOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top, rgba(10,8,5,0.85) 0%, transparent 55%)",
    pointerEvents: "none",
  },

  categoryBadge: {
    position: "absolute",
    top: "14px",
    left: "14px",
    background: "rgba(196, 142, 40, 0.15)",
    border: "1px solid rgba(196, 142, 40, 0.4)",
    color: "#c48e28",
    fontSize: "10px",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "700",
    letterSpacing: "2px",
    textTransform: "uppercase",
    padding: "5px 12px",
    borderRadius: "50px",
    backdropFilter: "blur(6px)",
  },

  shimmerLine: {
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "60%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(196,142,40,0.08), transparent)",
    pointerEvents: "none",
    transition: "left 0.6s ease",
  },

  shimmerLineHover: {
    left: "160%",
  },

  body: {
    padding: "20px 22px 22px",
    display: "flex",
    flexDirection: "column",
    flex: 1,
    gap: "10px",
  },

  title: {
    margin: 0,
    fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
    fontWeight: "600",
    color: "#f0e6cc",
    lineHeight: 1.25,
    letterSpacing: "0.01em",
  },

  divider: {
    width: "36px",
    height: "2px",
    background: "linear-gradient(90deg, #c48e28, #e8b84b)",
    borderRadius: "2px",
    border: "none",
    margin: "2px 0",
  },

  description: {
    margin: 0,
    fontSize: "0.82rem",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "400",
    color: "#7a6e5e",
    lineHeight: 1.65,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    flex: 1,
  },

  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "6px",
    gap: "12px",
  },

  price: {
    fontSize: "1.4rem",
  fontWeight: "600",
  color: "#c48e28",
  letterSpacing: "0.02em",
  lineHeight: 1,
  fontFamily: "Arial, sans-serif",
  },

  priceCurrency: {
    fontSize: "1em",
    marginRight: "4px",
    opacity: 1,
  },

  addToCartBtn: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background:
      "linear-gradient(135deg, #c48e28 0%, #e8b84b 100%)",
    color: "#0f0d0a",
    border: "none",
    borderRadius: "8px",
    padding: "10px 18px",
    fontSize: "11px",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "700",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "all 0.25s ease",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },

  addToCartBtnHover: {
    background:
      "linear-gradient(135deg, #e8b84b 0%, #f5cc6a 100%)",
    transform: "scale(1.04)",
    boxShadow: "0 6px 20px rgba(196,142,40,0.35)",
  },

  addToCartBtnActive: {
    transform: "scale(0.97)",
  },

  cartIcon: {
    width: "14px",
    height: "14px",
    flexShrink: 0,
  },

  addedIndicator: {
    position: "absolute",
    top: "14px",
    right: "14px",
    background: "rgba(196,142,40,0.9)",
    color: "#0f0d0a",
    fontSize: "10px",
    fontFamily: "'Montserrat', 'Arial', sans-serif",
    fontWeight: "700",
    letterSpacing: "1px",
    padding: "4px 10px",
    borderRadius: "50px",
    opacity: 0,
    transform: "translateY(-6px)",
    transition: "all 0.3s ease",
    pointerEvents: "none",
  },

  addedIndicatorVisible: {
    opacity: 1,
    transform: "translateY(0)",
  },
};

export default function ProductCard({
  product,
  onAddToCart,
}) {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [btnActive, setBtnActive] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);

    setJustAdded(true);

    setTimeout(() => {
      setJustAdded(false);
    }, 1600);
  };

  return (
    <article
      style={{
        ...styles.card,
        ...(hovered ? styles.cardHover : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Montserrat:wght@400;700&display=swap');
      `}</style>

      <div style={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            ...styles.image,
            ...(hovered ? styles.imageHover : {}),
          }}
          loading="lazy"
        />

        <div style={styles.imageOverlay} />

        <div
          style={{
            ...styles.shimmerLine,
            ...(hovered
              ? styles.shimmerLineHover
              : {}),
          }}
        />

        <span style={styles.categoryBadge}>
          {product.category}
        </span>

        <span
          style={{
            ...styles.addedIndicator,
            ...(justAdded
              ? styles.addedIndicatorVisible
              : {}),
          }}
        >
          ✓ Added
        </span>
      </div>

      <div style={styles.body}>
        <h2 style={styles.title}>
          {product.title}
        </h2>

        <hr style={styles.divider} />

        <p style={styles.description}>
          {product.description}
        </p>

        <div style={styles.footer}>
          <span style={styles.price}>
            <span style={styles.priceCurrency}>
              $
            </span>

            {typeof product.price === "number"
              ? product.price.toFixed(2)
              : product.price}
          </span>

          <button
            style={{
              ...styles.addToCartBtn,
              ...(btnHovered
                ? styles.addToCartBtnHover
                : {}),
              ...(btnActive
                ? styles.addToCartBtnActive
                : {}),
            }}
            onMouseEnter={() =>
              setBtnHovered(true)
            }
            onMouseLeave={() => {
              setBtnHovered(false);
              setBtnActive(false);
            }}
            onMouseDown={() =>
              setBtnActive(true)
            }
            onMouseUp={() =>
              setBtnActive(false)
            }
            onClick={handleAddToCart}
            aria-label={`Add ${product.title} to cart`}
          >
            <svg
              style={styles.cartIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />

              <circle cx="20" cy="21" r="1" />

              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>

            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}