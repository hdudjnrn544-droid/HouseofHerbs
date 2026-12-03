import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Organic Chamomile",
    category: "Teas",
    price: 14,
    description: "A gentle floral herbal tea for your evening ritual.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700"
  },
  {
    id: 2,
    name: "Botanical Wellness Blend",
    category: "Blends",
    price: 22,
    description: "A carefully selected blend of botanical ingredients.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700"
  },
  {
    id: 3,
    name: "Pure Lavender",
    category: "Herbs",
    price: 16,
    description: "Aromatic lavender flowers for your botanical collection.",
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=700"
  },
  {
    id: 4,
    name: "Botanical Skin Oil",
    category: "Wellness",
    price: 28,
    description: "A botanical-inspired addition to your self-care routine.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
  }
];

const categories = ["All", "Teas", "Herbs", "Blends", "Wellness"];

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <div className="announcement">
        A MORE NATURAL WAY TO EXPLORE WELLNESS
      </div>

      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">H</span>
          <span>
            HOUSE <span className="brand-light">OF HERBS</span>
            <small>BOTANICAL APOTHECARY</small>
          </span>
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#learn">Herb Library</a>
          <a href="#services">Wellness</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="cart-button" onClick={() => setCartOpen(true)}>
          Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">ROOTED IN NATURE. MADE FOR WELLNESS.</p>
            <h1>
              Discover the
              <br />
              beauty of <em>herbs.</em>
            </h1>
            <p className="hero-description">
              Explore botanical treasures, thoughtful wellness products,
              and the knowledge behind the plants that surround us.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="primary-button">Explore the Shop</a>
              <a href="#learn" className="text-button">Discover Our World ↗</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-caption">
              <span>THE BOTANICAL COLLECTION</span>
              <span>01 / 04</span>
            </div>
          </div>
        </section>

        <section className="intro">
          <p className="eyebrow">WELCOME TO HOUSE OF HERBS</p>
          <h2>A little closer to nature.</h2>
          <p>
            A place to discover herbs, explore botanical products,
            and build a more intentional relationship with wellness.
          </p>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SHOP OUR COLLECTION</p>
              <h2>Botanical essentials.</h2>
            </div>
            <span className="product-count">
              {filteredProducts.length} PRODUCTS
            </span>
          </div>

          <input
            className="search-input"
            type="search"
            placeholder="Search our collection..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">{product.category}</span>
                </div>
                <div className="product-info">
                  <div className="product-title">
                    <h3>{product.name}</h3>
                    <span>${product.price.toFixed(2)}</span>
                  </div>
                  <p>{product.description}</p>
                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to bag +
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No products found. Try another search.</p>
          )}
        </section>

        <section className="learn-section" id="learn">
          <div className="learn-image"></div>
          <div className="learn-content">
            <p className="eyebrow">THE HERB LIBRARY</p>
            <h2>Knowledge grows naturally.</h2>
            <p>
              Get to know the plants, their traditional uses,
              botanical characteristics, and the science behind them.
            </p>
            <a href="#herb-topics" className="primary-button">
              Explore the Herb Library
            </a>
          </div>
        </section>

        <section className="topics" id="herb-topics">
          <div>
            <span>01</span>
            <h3>Herbal Knowledge</h3>
            <p>Discover botanical profiles and plant traditions.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Plant Education</h3>
            <p>Explore plant characteristics and growing information.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Wellness & Lifestyle</h3>
            <p>Learn about thoughtful botanical self-care.</p>
          </div>
        </section>

        <section className="services-section" id="services">
          <p className="eyebrow">A THOUGHTFUL APPROACH TO WELLNESS</p>
          <h2>Make room for your well-being.</h2>
          <p>
            Explore our wellness offerings and discover ways to
            incorporate botanical inspiration into everyday life.
          </p>
          <a href="#contact" className="primary-button">Explore Our Services</a>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>We'd love to hear from you.</h2>
            <p>
              Questions about our products, herbs, or services?
              Get in touch with House of Herbs.
            </p>
          </div>
          <a href="mailto:hello@houseofherbs.com" className="primary-button">
            Contact Us
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-brand">HOUSE OF HERBS</a>
        <p>Rooted in nature. Inspired by wellness.</p>
        <span>© {new Date().getFullYear()} House of Herbs</span>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cart-heading">
              <h2>Your Shopping Bag</h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">Your bag is currently empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>Quantity: {item.quantity}</p>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <button onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                ))}

                <div className="cart-total">
                  <strong>Subtotal</strong>
                  <strong>${total.toFixed(2)}</strong>
                </div>
              </>
            )}

            <p className="demo-note">
              Demonstration storefront. Checkout and payments are not active.
            </p>
          </aside>
        </div>
      )}
    </>
  );
}

export default App;