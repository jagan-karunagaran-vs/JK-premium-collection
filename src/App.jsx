import { useState, useMemo } from "react";
import "./App.css";
import "./styles/navbar.css";
import "./styles/product.css";
import products from "./data/products";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import FilterSort from "./components/FilterSort";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    []
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim())
      list = list.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name-asc") list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "name-desc") list.sort((a, b) => b.title.localeCompare(a.title));
    return list;
  }, [search, category, sort]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="app">
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <main
  className="shop-main"
  id="shop"
>
        <div className="shop-header-controls">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="filter-row">
          <FilterSort
            categories={categories}
            activeCategory={category}
            onCategory={setCategory}
            sort={sort}
            onSort={setSort}
          />
          <span className="results-count">{filtered.length} products</span>
        </div>

        <ProductList products={filtered} onAddToCart={addToCart} />
      </main>

      <div
        className={`cart-overlay ${cartOpen ? "open" : ""}`}
        onClick={() => setCartOpen(false)}
      />
      <Cart
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
      <section
  id="about"
  style={{
    padding: "120px 20px",
    background: "#111",
    color: "white",
    textAlign: "center",
  }}
>
  <h2
    style={{
      fontSize: "3rem",
      marginBottom: "20px",
    }}
  >
    About Us
  </h2>

  <p
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      lineHeight: "1.8",
      color: "#aaa",
      fontSize: "1.0rem",
    }}
  >
    JK Premium Collection is a luxury
    ecommerce experience built with
    React. We provide premium fashion,
    electronics, accessories, and modern
    lifestyle products with elegant
    design and smooth shopping
    experience.
  </p>
</section>
    </div>
    
  );
}
