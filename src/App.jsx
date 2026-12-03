import { useEffect, useRef, useState } from "react";
import HerbLibrary from "./HerbLibrary.jsx";
import fallbackImage from "./assets/hero.png";

const copyrightYear = new Date().getFullYear();

const products = [
  { id: 1, name: "Organic Chamomile", category: "Teas", price: 14, description: "A gentle floral herbal tea for your evening ritual.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700" },
  { id: 2, name: "Botanical Wellness Blend", category: "Blends", price: 22, description: "A carefully selected blend of botanical ingredients.", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700" },
  { id: 3, name: "Pure Lavender", category: "Herbs", price: 16, description: "Aromatic lavender flowers for your botanical collection.", image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=700" },
  { id: 4, name: "Botanical Skin Oil", category: "Wellness", price: 28, description: "A botanical-inspired addition to your self-care routine.", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700" },
  { id: 5, name: "Peppermint Leaf Tea", category: "Teas", price: 13, description: "Cooling peppermint leaves for a fresh herbal infusion.", image: "https://images.unsplash.com/photo-1576092762791-dd9e9a3a7d90?w=700" },
  { id: 6, name: "Rooibos Red Tea", category: "Teas", price: 15, description: "Naturally caffeine-free South African red rooibos.", image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=700" },
  { id: 7, name: "Hibiscus Blossom Tea", category: "Teas", price: 15, description: "Tart, ruby-red hibiscus petals for a vibrant cup.", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=700" },
  { id: 8, name: "Calming Night Blend", category: "Blends", price: 24, description: "A soothing evening blend of flowers and aromatic herbs.", image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=700" },
  { id: 9, name: "Morning Herbal Blend", category: "Blends", price: 21, description: "An uplifting botanical blend for a fresh daily ritual.", image: "https://images.unsplash.com/photo-1547825407-2d060a3dc58c?w=700" },
  { id: 10, name: "Adaptogen Daily Blend", category: "Blends", price: 32, description: "A thoughtfully balanced botanical blend for everyday wellness.", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700" },
  { id: 11, name: "Rose Hips", category: "Herbs", price: 18, description: "Naturally tangy dried rose hips rich in plant character.", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700" },
  { id: 12, name: "Dried Rose Petals", category: "Herbs", price: 17, description: "Fragrant culinary-grade rose petals for tea and baking.", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=700" },
  { id: 13, name: "Lemon Balm Leaf", category: "Herbs", price: 15, description: "Bright, lemon-scented leaves for botanical infusions.", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700" },
  { id: 14, name: "Stinging Nettle Leaf", category: "Herbs", price: 14, description: "Earthy dried nettle leaf for traditional herbal blends.", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700" },
  { id: 15, name: "Holy Basil", category: "Herbs", price: 19, description: "Fragrant tulsi leaf selected for a restorative infusion.", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=700" },
  { id: 16, name: "Ashwagandha Root", category: "Herbs", price: 26, description: "Traditionally used ashwagandha root powder.", image: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?w=700" },
  { id: 17, name: "Turmeric Root Powder", category: "Herbs", price: 18, description: "Golden turmeric powder for cooking and botanical drinks.", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=700" },
  { id: 18, name: "Elderflower", category: "Herbs", price: 20, description: "Delicate elderflowers for fragrant herbal preparations.", image: "https://images.unsplash.com/photo-1469259942545-37a3b5d8f3d4?w=700" },
  { id: 19, name: "Calendula Flowers", category: "Herbs", price: 16, description: "Golden marigold petals for tea, cooking, and skincare.", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700" },
  { id: 20, name: "Dried Rosemary", category: "Herbs", price: 12, description: "Woodsy, aromatic rosemary for culinary use.", image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=700" },
  { id: 21, name: "Sage Leaf", category: "Herbs", price: 13, description: "Aromatic garden sage leaves for cooking and tea.", image: "https://images.unsplash.com/photo-1535189487909-a262ad10c165?w=700" },
  { id: 22, name: "Ginger Root Slices", category: "Herbs", price: 17, description: "Warming dried ginger slices for tea or cooking.", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700" },
  { id: 23, name: "Licorice Root", category: "Herbs", price: 18, description: "Naturally sweet dried licorice root cut and sifted.", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=700" },
  { id: 24, name: "Valerian Root", category: "Herbs", price: 19, description: "Traditional valerian root for evening botanical rituals.", image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?w=700" },
  { id: 25, name: "Skullcap Herb", category: "Herbs", price: 18, description: "American skullcap aerial parts for herbal blending.", image: "https://images.unsplash.com/photo-1531884070720-875c7622d4c6?w=700" },
  { id: 26, name: "Dandelion Root", category: "Herbs", price: 16, description: "Roasted dandelion root with a deep botanical flavor.", image: "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=700" },
  { id: 27, name: "Milk Thistle Seed", category: "Herbs", price: 19, description: "Whole milk thistle seed for grinding or blending.", image: "https://images.unsplash.com/photo-1509359223434-cab4e2b3a2a3?w=700" },
  { id: 28, name: "Ginger Turmeric Tea", category: "Teas", price: 16, description: "A warming golden tea blend with ginger and turmeric.", image: "https://images.unsplash.com/photo-1615485737651-580c9159c89a?w=700" },
  { id: 29, name: "Chai Spice Herbal Tea", category: "Teas", price: 17, description: "Cinnamon, cardamom, clove, and ginger in a cozy blend.", image: "https://images.unsplash.com/photo-1578899952107-9c390f1afcf7?w=700" },
  { id: 30, name: "Mint & Lemon Tea", category: "Teas", price: 14, description: "A bright caffeine-free blend of mint and citrus.", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=700" },
  { id: 31, name: "Berry Hibiscus Tea", category: "Teas", price: 16, description: "Hibiscus and berry botanicals with a tart finish.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700" },
  { id: 32, name: "Tulsi Rose Tea", category: "Teas", price: 18, description: "Holy basil and rose petals in a fragrant floral infusion.", image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700" },
  { id: 33, name: "Nettle & Mint Tea", category: "Teas", price: 15, description: "A crisp green herbal blend with cooling mint.", image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=700" },
  { id: 34, name: "Dreamtime Tea", category: "Teas", price: 19, description: "A soothing blend of chamomile, lavender, and lemon balm.", image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=700" },
  { id: 35, name: "Cacao Spice Blend", category: "Blends", price: 23, description: "Cacao, cinnamon, and warming spices for a comforting cup.", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=700" },
  { id: 36, name: "Digestive Tea Blend", category: "Blends", price: 20, description: "Fennel, ginger, and peppermint in a balanced herbal blend.", image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=700" },
  { id: 37, name: "Floral Immune Blend", category: "Blends", price: 25, description: "Aromatic flowers and roots crafted for seasonal rituals.", image: "https://images.unsplash.com/photo-1490736805581-3f144a8f7f2c?w=700" },
  { id: 38, name: "Golden Milk Blend", category: "Blends", price: 24, description: "Turmeric, cinnamon, ginger, and black pepper powder blend.", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700" },
  { id: 39, name: "Supergreen Botanical Blend", category: "Blends", price: 29, description: "A concentrated mix of nourishing green plant powders.", image: "https://images.unsplash.com/photo-1533630210868-4d32f1b4bf3d?w=700" },
  { id: 40, name: "Lavender Bath Soak", category: "Wellness", price: 22, description: "Mineral bath soak infused with calming lavender.", image: "https://images.unsplash.com/photo-1575410228941-7c4be2d24d5e?w=700" },
  { id: 41, name: "Rose Facial Mist", category: "Wellness", price: 20, description: "A gentle rose botanical mist for a refreshing skincare ritual.", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700" },
  { id: 42, name: "Calendula Balm", category: "Wellness", price: 18, description: "A nourishing botanical balm with golden calendula.", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=700" },
  { id: 43, name: "Aloe & Mint Gel", category: "Wellness", price: 19, description: "Cooling aloe gel accented with refreshing mint.", image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=700" },
  { id: 44, name: "Botanical Body Oil", category: "Wellness", price: 30, description: "A silky plant-oil blend for everyday moisturizing.", image: "https://images.unsplash.com/photo-1608571423539-e951a5b2b11c?w=700" },
  { id: 45, name: "Eucalyptus Shower Steamers", category: "Wellness", price: 21, description: "Aromatic steamers for an invigorating shower ritual.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700" },
  { id: 46, name: "Rose Quartz Roller", category: "Wellness", price: 24, description: "A smooth facial massage tool for a relaxing self-care routine.", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700" },
  { id: 47, name: "Cedarwood Diffuser Oil", category: "Wellness", price: 16, description: "Grounding cedarwood aroma for your diffuser.", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700" },
  { id: 48, name: "Botanical Hand Cream", category: "Wellness", price: 17, description: "A rich plant-based hand cream for dry, hardworking hands.", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700" },
  { id: 49, name: "Herbal Sleep Pillow", category: "Wellness", price: 27, description: "Lavender and chamomile sachet for a calming bedtime space.", image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=700" },
  { id: 50, name: "Forest Bath Soak", category: "Wellness", price: 26, description: "Mineral-rich soak inspired by cedar, pine, and moss.", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700" },
  { id: 51, name: "Herbal Tea Sampler", category: "Teas", price: 34, description: "A curated tasting set featuring six botanical teas.", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700" },
  { id: 52, name: "Botanical Apothecary Kit", category: "Blends", price: 48, description: "A complete starter collection of herbs and loose-leaf blends.", image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=700" }
];

const categories = ["All", "Teas", "Herbs", "Blends", "Wellness"];

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = window.localStorage.getItem("house-of-herbs-cart");
      if (!savedCart) return [];

      const parsedCart = JSON.parse(savedCart);
      if (!Array.isArray(parsedCart)) return [];

      return parsedCart
        .filter(
          (item) =>
            item &&
            products.some((product) => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        )
        .map((item) => {
          const product = products.find((candidate) => candidate.id === item.id);
          return { ...product, quantity: item.quantity };
        });
    } catch {
      return [];
    }
  });
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const cartPanelRef = useRef(null);

  useEffect(() => {
    window.localStorage.setItem("house-of-herbs-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!cartOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cartPanelRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setCartOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cartOpen]);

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

  const updateQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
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

        <button
          className="cart-button"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={cartOpen}
          onClick={() => setCartOpen(true)}
        >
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
            aria-label="Search the botanical collection"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                type="button"
                aria-pressed={category === item}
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
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(event) => {
                      event.currentTarget.src = fallbackImage;
                    }}
                  />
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

        <HerbLibrary />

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
        <span>© {copyrightYear} House of Herbs</span>
      </footer>

      {cartOpen && (
        <div
          className="cart-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <aside
            className="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex={-1}
            ref={cartPanelRef}
          >
            <div className="cart-heading">
              <h2 id="cart-title">Your Shopping Bag</h2>
              <button
                type="button"
                aria-label="Close shopping bag"
                onClick={() => setCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">Your bag is currently empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <div className="cart-quantity" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                    >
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