import React from "react";

const styles = {
  cart: {
    position: "fixed",
    top: 0,
    right: 0,
    width: "380px",
    height: "100vh",
    background: "#111",
    color: "#fff",
    padding: "20px",
    boxSizing: "border-box",
    overflowY: "auto",
    zIndex: 1000,
    transition: "0.3s ease",
  },

  hidden: {
    transform: "translateX(100%)",
  },

  visible: {
    transform: "translateX(0)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    margin: 0,
  },

  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
  },

  item: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    borderBottom: "1px solid #333",
    paddingBottom: "15px",
  },

  image: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "8px",
  },

  info: {
    flex: 1,
  },

  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },

  qtyBtn: {
    width: "30px",
    height: "30px",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },

  removeBtn: {
    marginTop: "10px",
    background: "crimson",
    color: "#fff",
    border: "none",
    padding: "8px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  total: {
    marginTop: "20px",
    fontSize: "22px",
    fontWeight: "bold",
  },
};

export default function Cart({
  open,
  items = [],
  onClose,
  onRemove,
  onUpdateQty,
}) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div
      style={{
        ...styles.cart,
        ...(open ? styles.visible : styles.hidden),
      }}
    >
      <div style={styles.header}>
        <h2 style={styles.title}>Your Cart</h2>

        <button
          style={styles.closeBtn}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} style={styles.item}>
              <img
                src={item.image}
                alt={item.title}
                style={styles.image}
              />

              <div style={styles.info}>
                <h4>{item.title}</h4>

                <p>
                  $
                  {(item.price * item.qty).toFixed(2)}
                </p>

                <div style={styles.qtyControls}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() =>
                      onUpdateQty(
                        item.id,
                        item.qty - 1
                      )
                    }
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    style={styles.qtyBtn}
                    onClick={() =>
                      onUpdateQty(
                        item.id,
                        item.qty + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  style={styles.removeBtn}
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={styles.total}>
            Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}