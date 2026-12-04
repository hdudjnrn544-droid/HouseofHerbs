import { useEffect, useRef, useState } from "react";
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import HerbLibrary from "./HerbLibrary.jsx";
import { herbs } from "./herbs.js";
import { products } from "./products.js";
import fallbackImage from "./assets/hero.png";
import PyramidLoader from "./PyramidLoader.jsx";
import { AuthProvider } from "./auth/AuthProvider.jsx";
import useAuth from "./auth/useAuth.js";
import { LoginPage, SignupPage } from "./auth/AuthPages.jsx";

const copyrightYear = new Date().getFullYear();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function RouteTransitionLoader() {
  const { pathname } = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return undefined;
    }

    setIsLoading(true);
    const timeoutId = window.setTimeout(() => setIsLoading(false), 600);
    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  if (!isLoading) return null;

  return (
    <div className="route-transition-overlay" role="status" aria-label="Loading page">
      <span className="visually-hidden">Loading page</span>
      <PyramidLoader />
    </div>
  );
}

function Header({ cartCount, openCart, theme, onToggleTheme }) {
  const { user, signOut } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  const navItems = [
    ["/", "Home"],
    ["/shop", "Shop"],
    ["/herbs", "Herb Library"],
    ["/wellness", "Wellness"],
    ["/recipes", "Recipes"],
    ["/about", "About"],
    ["/contact", "Contact"]
  ];

  return (
      <header className="header">
        <Link className="brand" to="/">
          <span className="brand-mark">H</span>
          <span>
            HOUSE <span className="brand-light">OF HERBS</span>
            <small>BOTANICAL APOTHECARY</small>
          </span>
        </Link>
        <nav className="navigation" aria-label="Primary navigation">
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? "active" : ""}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="account-name">{user.name}</span>
              <button
                className="account-link"
                type="button"
                onClick={async () => {
                  setLogoutError("");
                  try {
                    await signOut();
                  } catch (error) {
                    setLogoutError(error.message);
                  }
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link className="account-link login-link" to="/login">Log in</Link>
              <Link className="account-link signup-link" to="/signup">Sign up</Link>
            </>
          )}
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={onToggleTheme}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
          <button className="cart-button" type="button" aria-haspopup="dialog" onClick={openCart}>
            Bag ({cartCount})
          </button>
          {logoutError && <p className="header-auth-error" role="alert">{logoutError}</p>}
        </div>
      </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-brand">HOUSE OF HERBS</Link>
      <p>Rooted in nature. Inspired by wellness.</p>
      <nav aria-label="Footer navigation">
        <Link to="/shop">Shop</Link>
        <Link to="/herbs">Herb Library</Link>
        <Link to="/recipes">Recipes</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <span>© {copyrightYear} House of Herbs</span>
    </footer>
  );
}

function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {image && <img src={image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />}
    </section>
  );
}

function BotanicalOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const orbitItems = [
    { title: products[0].name, type: `Shop · ${products[0].category}`, image: products[0].image, path: `/shop/${products[0].id}` },
    { title: products[5].name, type: `Shop · ${products[5].category}`, image: products[5].image, path: `/shop/${products[5].id}` },
    ...["ashwagandha", "lavender", "turmeric"].map((id) => {
      const herb = herbs.find((item) => item.id === id);
      return { title: herb.commonName, type: "Herb library", image: herb.image, path: `/herbs/${herb.id}` };
    })
  ];

  const move = (direction) => {
    setActiveIndex((index) => (index + direction + orbitItems.length) % orbitItems.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <section className="botanical-orbit" aria-labelledby="botanical-orbit-title" onKeyDown={handleKeyDown}>
      <div className="botanical-orbit-heading">
        <p className="eyebrow">A CLOSER LOOK</p>
        <h2 id="botanical-orbit-title">Explore the collection in 3D.</h2>
        <p>Rotate through selected botanicals and open any item for its full profile.</p>
      </div>
      <div className="orbit-stage" role="region" aria-label="Interactive 3D botanical carousel">
        {orbitItems.map((item, index) => {
          const offset = ((index - activeIndex + orbitItems.length + Math.floor(orbitItems.length / 2)) % orbitItems.length) - Math.floor(orbitItems.length / 2);
          return (
            <Link
              className={`orbit-card${offset === 0 ? " is-active" : ""}`}
              to={item.path}
              key={item.title}
              aria-current={offset === 0 ? "true" : undefined}
              aria-label={`${item.title}, ${item.type}`}
              style={{
                "--orbit-x": `${offset * 145}px`,
                "--orbit-z": `${(2 - Math.abs(offset)) * 30}px`,
                "--orbit-angle": `${offset * -19}deg`,
                "--orbit-opacity": 1 - Math.abs(offset) * 0.2,
                zIndex: 5 - Math.abs(offset)
              }}
            >
              <img src={item.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
              <span className="orbit-card-shade" />
              <span className="orbit-card-copy"><small>{item.type}</small><strong>{item.title}</strong><span>Open item ↗</span></span>
            </Link>
          );
        })}
      </div>
      <div className="orbit-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Show previous botanical">←</button>
        <span aria-live="polite">{activeIndex + 1} / {orbitItems.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Show next botanical">→</button>
      </div>
      <p className="orbit-hint">Use the arrows or ← / → keys to rotate</p>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">ROOTED IN NATURE. MADE FOR WELLNESS.</p>
          <h1>Discover the<br />beauty of <em>herbs.</em></h1>
          <p className="hero-description">Explore botanical treasures, thoughtful wellness products, and the knowledge behind the plants that surround us.</p>
          <div className="hero-actions">
            <Link to="/shop" className="primary-button">Explore the Shop</Link>
            <Link to="/herbs" className="text-button">Discover Our World ↗</Link>
          </div>
        </div>
        <div className="hero-image"><div className="image-caption"><span>THE BOTANICAL COLLECTION</span><span>01 / 04</span></div></div>
      </section>
      <BotanicalOrbit />
      <section className="learn-section">
        <div className="learn-image"></div>
        <div className="learn-content">
          <p className="eyebrow">THE HERB LIBRARY</p>
          <h2>Knowledge grows naturally.</h2>
          <p>Get to know the plants, their traditional uses, botanical characteristics, and the science behind them.</p>
          <Link to="/herbs" className="primary-button">Explore the Herb Library</Link>
        </div>
      </section>
      <section className="home-feature-grid">
        {[
          ["/shop", "Our Collection", "Explore teas, herbs, botanical blends, and wellness essentials.", products[0].image],
          ["/recipes", "Recipes & Remedies", "Discover thoughtful plant-inspired preparations with clear safety context.", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=900"]
        ].map(([to, title, text, image]) => (
          <Link className="feature-card" to={to} key={title}>
            <img src={image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
            <div><p className="eyebrow">HOUSE OF HERBS</p><h2>{title}</h2><p>{text}</p><span>Explore ↗</span></div>
          </Link>
        ))}
      </section>
    </>
  );
}

function WishlistButton({ product, isSaved, toggleWishlist }) {
  return (
    <button
      className={`wishlist-button${isSaved ? " is-saved" : ""}`}
      type="button"
      aria-label={isSaved ? `Remove ${product.name} from saved products` : `Save ${product.name} for later`}
      aria-pressed={isSaved}
      onClick={() => toggleWishlist(product.id)}
    >
      <span aria-hidden="true">{isSaved ? "♥" : "♡"}</span>
    </button>
  );
}

function ShopPage({ addToCart, savedProducts, toggleWishlist }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);
  const categories = ["All", "Teas", "Herbs", "Blends", "Wellness"];
  const matches = products.filter((product) =>
    (category === "All" || product.category === category) &&
    (!savedOnly || savedProducts.includes(product.id)) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  const filtered = [...matches].sort((a, b) => {
    if (sortOrder === "name") return a.name.localeCompare(b.name);
    if (sortOrder === "price-low") return a.price - b.price || a.id - b.id;
    if (sortOrder === "price-high") return b.price - a.price || a.id - b.id;
    return a.id - b.id;
  });

  return (
    <main>
      <PageHero eyebrow="SHOP OUR COLLECTION" title="Botanical essentials." text="Curated plant products for tea, aromatics, culinary use, and everyday rituals." />
      <section className="shop-section page-shop">
        <div className="section-heading"><div><p className="eyebrow">THE APOTHECARY</p><h2>Explore the collection.</h2></div><span className="product-count">{filtered.length} PRODUCTS</span></div>
        <div className="shop-tools">
          <input className="search-input" type="search" placeholder="Search our collection..." aria-label="Search the botanical collection" value={search} onChange={(event) => setSearch(event.target.value)} />
          <label className="sort-control">Sort products
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="name">Name: A to Z</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
            </select>
          </label>
        </div>
        <div className="filters">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? "filter active" : "filter"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
          <button type="button" className={savedOnly ? "filter active" : "filter"} aria-pressed={savedOnly} onClick={() => setSavedOnly((current) => !current)}>Saved ({savedProducts.length})</button>
        </div>
        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <Link className="product-image-link" to={`/shop/${product.id}`} aria-label={`View ${product.name}`}>
                  <img src={product.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
                  <span className="product-tag">{product.isPlaceholder ? "New concept" : product.category}</span>
                </Link>
                <WishlistButton product={product} isSaved={savedProducts.includes(product.id)} toggleWishlist={toggleWishlist} />
              </div>
              <div className="product-info">
                <div className="product-title"><h3><Link to={`/shop/${product.id}`}>{product.name}</Link></h3><span>${product.price.toFixed(2)}</span></div>
                <p>{product.description}</p>
                <button className="add-button" type="button" onClick={() => addToCart(product)}>Add to bag +</button>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="empty-message">{savedOnly && savedProducts.length === 0 ? "You have not saved any products yet. Select the heart on a product to save it." : "No products found. Try changing your search or filters."}</p>}
      </section>
    </main>
  );
}

function ProductPage({ addToCart, savedProducts, toggleWishlist }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return <Navigate to="/shop" replace />;

  return (
    <article className="detail-page">
      <Link className="back-link" to="/shop">← Back to shop</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.src = fallbackImage; }} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="detail-price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p className="placeholder-note">{product.isPlaceholder ? "New concept listing. Ingredients, final pricing, and availability are illustrative placeholders pending supplier and inventory review." : "Product availability and full ingredient details are placeholder information pending inventory and supplier verification."}</p>
          <button className="primary-button" type="button" onClick={() => addToCart(product)}>Add to bag +</button>
          <WishlistButton product={product} isSaved={savedProducts.includes(product.id)} toggleWishlist={toggleWishlist} />
        </div>
      </div>
    </article>
  );
}

function HerbProfilePage() {
  const { herbId } = useParams();
  const herb = herbs.find((item) => item.id === herbId);
  if (!herb) return <Navigate to="/herbs" replace />;
  const related = herb.relatedIds.map((id) => herbs.find((item) => item.id === id)).filter(Boolean);
  const fields = [
    ["Botanical description", herb.botanicalDescription], ["Traditional and cultural context", herb.traditionalUses],
    ["Chemical constituents", herb.chemicalConstituents], ["Scientific research", herb.scientificResearch],
    ["Human clinical evidence", herb.humanClinicalEvidence], ["Traditional preparation", herb.traditionalPreparation],
    ["Cultivation", herb.cultivation], ["Safety concerns", herb.safetyConcerns],
    ["Possible medication interactions", herb.medicationInteractions], ["Toxicity", herb.toxicityInformation],
    ["Conservation status", herb.conservationStatus]
  ];

  return (
    <article className="detail-page herb-profile-page">
      <Link className="back-link" to="/herbs">← Back to herb library</Link>
      <div className="herb-profile-hero">
        <img src={herb.image} alt={`Illustrative botanical photograph for ${herb.commonName}`} onError={(event) => { event.currentTarget.src = fallbackImage; }} />
        <div><p className="eyebrow">BOTANICAL PROFILE · {herb.evidenceLevel}</p><h1>{herb.commonName}</h1><p className="herb-profile-scientific"><i>{herb.scientificName}</i> · {herb.family}</p><p className="herb-image-note">{herb.imageNote}</p></div>
      </div>
      <dl className="herb-profile-facts">
        <div><dt>Native region</dt><dd>{herb.nativeRegion}</dd></div>
        <div><dt>Classification</dt><dd>{herb.plantClassification.join(" · ")}</dd></div>
        <div><dt>Parts used / documented</dt><dd>{herb.partsUsed.join(", ")}</dd></div>
      </dl>
      <div className="herb-profile-sections">
        {fields.map(([title, value]) => <section className="herb-profile-field" key={title}><h2>{title}</h2><p>{value}</p></section>)}
      </div>
      {related.length > 0 && <section className="related-links"><h2>Related plants</h2><div>{related.map((item) => <Link key={item.id} to={`/herbs/${item.id}`}>{item.commonName} ↗</Link>)}</div></section>}
      <section className="herb-references"><h2>Research and references</h2><p>Database and literature search links are starting points, not citations to specific studies.</p><ul>{herb.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a></li>)}</ul></section>
    </article>
  );
}

const recipes = [
  { id: "calming-evening-tea", title: "Calming Evening Tea", category: "Tea", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900", summary: "A gentle, caffeine-free placeholder recipe featuring chamomile and lemon balm.", note: "Recipe details and exact quantities require review by a qualified herbal practitioner.", relatedHerbs: ["chamomile", "lemon-balm"] },
  { id: "golden-milk", title: "Golden Milk Ritual", category: "Blend", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=900", summary: "A warming plant-based drink built around turmeric and aromatic spices.", note: "Use food-grade ingredients and review medication interactions before use.", relatedHerbs: ["turmeric", "ginger"] },
  { id: "garden-herb-infusion", title: "Garden Herb Infusion", category: "Infusion", image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=900", summary: "A simple floral and aromatic infusion for a refreshing everyday ritual.", note: "For educational use only; identify plants carefully before preparation.", relatedHerbs: ["lavender", "peppermint"] }
];

function RecipesPage() {
  return (
    <main>
      <PageHero eyebrow="RECIPES AND REMEDIES" title="Plant-inspired rituals." text="Education-first recipes and botanical preparations. All details remain clearly distinct from medical treatment." />
      <section className="editorial-grid">
        {recipes.map((recipe) => (
          <Link className="editorial-card" to={`/recipes/${recipe.id}`} key={recipe.id}>
            <img src={recipe.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
            <div><p className="eyebrow">{recipe.category}</p><h2>{recipe.title}</h2><p>{recipe.summary}</p><span className="feature-card-link">Read recipe ↗</span></div>
          </Link>
        ))}
      </section>
      <section className="safety-banner"><h2>Use plants responsibly</h2><p>These placeholders are not medical advice. Verify plant identity, allergies, contraindications, medication interactions, and local food safety guidance before use.</p><Link to="/herbs" className="primary-button">Explore botanical profiles</Link></section>
    </main>
  );
}

function RecipeDetailPage() {
  const { recipeId } = useParams();
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe) return <Navigate to="/recipes" replace />;
  const relatedHerbs = recipe.relatedHerbs.map((id) => herbs.find((herb) => herb.id === id)).filter(Boolean);

  return (
    <main>
      <article className="detail-page">
        <Link className="back-link" to="/recipes">← Back to recipes</Link>
        <div className="detail-layout">
          <div className="detail-image"><img src={recipe.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} /></div>
          <div className="detail-copy">
            <p className="eyebrow">{recipe.category} · RECIPE NOTES</p>
            <h1>{recipe.title}</h1>
            <p>{recipe.summary}</p>
            <p className="placeholder-note">{recipe.note}</p>
            <p>Preparation steps and quantities are intentionally not provided until the recipe is reviewed for safety and accuracy.</p>
            <h2>Plants featured</h2>
            <div className="related-links">{relatedHerbs.map((herb) => <Link key={herb.id} to={`/herbs/${herb.id}`}>{herb.commonName} ↗</Link>)}</div>
            <Link className="text-button" to="/herbs">Read botanical safety profiles</Link>
          </div>
        </div>
      </article>
    </main>
  );
}

const wellnessServices = [
  { id: "botanical-education", title: "Botanical Education", text: "Placeholder service page content. Provide educational guidance on plants, teas, and traditional contexts." },
  { id: "product-discovery", title: "Product Discovery", text: "Placeholder service page content. Explore collection categories and identify questions to discuss with a qualified professional." },
  { id: "seasonal-rituals", title: "Seasonal Wellness Rituals", text: "Placeholder service page content. Learn about non-clinical routines and responsible, everyday plant use." }
];

function WellnessPage() {
  return (
    <main>
      <PageHero eyebrow="WELLNESS SERVICES" title="Make room for well-being." text="Wellness information and botanical education, with no automated diagnosis or booking." />
      <section className="service-grid">
        {wellnessServices.map((service) => <Link className="service-card" to={`/wellness/${service.id}`} key={service.id}><p className="eyebrow">HOUSE OF HERBS</p><h2>{service.title}</h2><p>{service.text}</p><span className="feature-card-link">Learn more ↗</span></Link>)}
      </section>
      <section className="contact-band"><h2>Ask about an offering</h2><p>Contact us for verified service information and availability.</p><Link to="/contact" className="primary-button">Contact House of Herbs</Link></section>
    </main>
  );
}

function WellnessServicePage() {
  const { serviceId } = useParams();
  const service = wellnessServices.find((item) => item.id === serviceId);
  if (!service) return <Navigate to="/wellness" replace />;

  return (
    <main>
      <article className="detail-page">
        <Link className="back-link" to="/wellness">← Back to wellness</Link>
        <section className="service-detail">
          <p className="eyebrow">WELLNESS SERVICES · INFORMATION</p>
          <h1>{service.title}</h1>
          <p>{service.text}</p>
          <p className="placeholder-note">This service description is placeholder information. No appointments or clinical services can be booked through this website.</p>
          <h2>Explore related information</h2>
          <div className="related-links"><Link to="/herbs">Herb Library ↗</Link><Link to="/recipes">Recipes and Remedies ↗</Link><Link to="/contact">Contact us ↗</Link></div>
        </section>
      </article>
    </main>
  );
}

function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="ABOUT HOUSE OF HERBS" title="A thoughtful botanical home." text="This section uses clearly identified placeholder copy until your business story and credentials are provided." image="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1100" />
      <section className="about-layout">
        <article><p className="eyebrow">OUR APPROACH</p><h2>Nature, knowledge, and care.</h2><p>House of Herbs is envisioned as a welcoming botanical apothecary for plant discovery, education, and considered everyday rituals.</p></article>
        <article><p className="eyebrow">EDITORIAL PLACEHOLDER</p><h2>Our story belongs here.</h2><p>Add your founding story, location, sourcing principles, team credentials, and the qualifications of any practitioners featured on this site.</p></article>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="LET'S CONNECT" title="We'd love to hear from you." text="Questions about products, herbs, or wellness education are welcome." />
      <section className="contact-layout">
        <div><p className="eyebrow">CONTACT DETAILS</p><h2>House of Herbs</h2><p><strong>Email:</strong> <a href="mailto:hello@houseofherbs.com">hello@houseofherbs.com</a></p><p className="placeholder-note">Phone number, street address, and business hours are placeholders awaiting confirmation.</p></div>
        <form className="contact-form" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const subject = encodeURIComponent("House of Herbs website inquiry");
          const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
          window.location.href = `mailto:hello@houseofherbs.com?subject=${subject}&body=${body}`;
        }}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows="6" required /></label>
          <button className="primary-button" type="submit">Send via email</button>
          <p className="placeholder-note">Static demo form: connect an approved form provider before it can send messages.</p>
        </form>
      </section>
    </main>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem("house-of-herbs-theme");
      if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    } catch {
      // Fall back to the operating system preference when storage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = window.localStorage.getItem("house-of-herbs-cart");
      if (!savedCart) return [];
      const parsedCart = JSON.parse(savedCart);
      if (!Array.isArray(parsedCart)) return [];
      return parsedCart
        .filter((item) => item && products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
        .map((item) => ({ ...products.find((product) => product.id === item.id), quantity: item.quantity }));
    } catch {
      return [];
    }
  });
  const [savedProducts, setSavedProducts] = useState(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem("house-of-herbs-saved-products") ?? "[]");
      if (!Array.isArray(stored)) return [];
      return products.filter((product) => stored.includes(product.id)).map((product) => product.id);
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const cartPanelRef = useRef(null);

  useEffect(() => window.localStorage.setItem("house-of-herbs-cart", JSON.stringify(cart)), [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem("house-of-herbs-saved-products", JSON.stringify(savedProducts));
    } catch {
      // Saved products remain available for the current page view.
    }
  }, [savedProducts]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = "dark";
    try {
      window.localStorage.setItem("house-of-herbs-theme", theme);
    } catch {
      // The selected theme remains active for this page view.
    }
  }, [theme]);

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

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
  };
  const updateQuantity = (id, change) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item).filter((item) => item.quantity > 0));
  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const toggleWishlist = (id) => setSavedProducts((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AuthProvider>
    <HashRouter>
      <ScrollToTop />
      <RouteTransitionLoader />
      <Header
        cartCount={cartCount}
        openCart={() => setCartOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage addToCart={addToCart} savedProducts={savedProducts} toggleWishlist={toggleWishlist} />} />
        <Route path="/shop/:productId" element={<ProductPage addToCart={addToCart} savedProducts={savedProducts} toggleWishlist={toggleWishlist} />} />
        <Route path="/herbs" element={<HerbLibrary />} />
        <Route path="/herbs/:herbId" element={<HerbProfilePage />} />
        <Route path="/wellness" element={<WellnessPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/recipes/:recipeId" element={<RecipeDetailPage />} />
        <Route path="/wellness/:serviceId" element={<WellnessServicePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />

      {cartOpen && (
        <div className="cart-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false);
        }}>
          <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabIndex={-1} ref={cartPanelRef}>
            <div className="cart-heading"><h2 id="cart-title">Your Shopping Bag</h2><button type="button" aria-label="Close shopping bag" onClick={() => setCartOpen(false)}>✕</button></div>
            {cart.length === 0 ? <p className="empty-message">Your bag is currently empty.</p> : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div><strong>{item.name}</strong><div className="cart-quantity" aria-label={`Quantity for ${item.name}`}><button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, -1)}>−</button><span aria-live="polite">{item.quantity}</span><button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, 1)}>+</button></div><span>${(item.price * item.quantity).toFixed(2)}</span></div>
                    <button type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
                <div className="cart-total"><strong>Subtotal</strong><strong>${total.toFixed(2)}</strong></div>
              </>
            )}
            <p className="demo-note">Demonstration storefront. Checkout and payments are not active.</p>
          </aside>
        </div>
      )}
    </HashRouter>
    </AuthProvider>
  );
}

export default App;
