import { useEffect, useRef, useState } from "react";
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import HerbLibrary from "./HerbLibrary.jsx";
import { herbs } from "./herbs.js";
import { products } from "./products.js";
import fallbackImage from "./assets/hero.png";

const copyrightYear = new Date().getFullYear();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Header({ cartCount, openCart, theme, onToggleTheme }) {
  const navItems = [
    ["/", "Home"],
    ["/shop", "Shop"],
    ["/herbs", "Herb Library"],
    ["/wellness", "Wellness"],
    ["/recipes", "Recipes"],
    ["/journal", "Journal"],
    ["/studio", "3D Studio"],
    ["/about", "About"],
    ["/contact", "Contact"]
  ];

  return (
    <>
      <div className="announcement">A MORE NATURAL WAY TO EXPLORE WELLNESS</div>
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
        </div>
      </header>
    </>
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

const studioEffects = [
  ["auto-spin", "Auto rotation"],
  ["floating", "Floating display"],
  ["leaf-sway", "Leaf sway"],
  ["soft-shadow", "Soft shadow"],
  ["spotlight", "Spotlight"],
  ["wire-grid", "Wire grid"],
  ["measurement", "Scale marks"],
  ["xray", "X-ray glow"],
  ["glass", "Glass layers"],
  ["mirror", "Mirror view"],
  ["outline", "Edge outline"],
  ["particles", "Pollen particles"],
  ["vignette", "Vignette"],
  ["warm-light", "Warm light"],
  ["cool-light", "Cool light"],
  ["monochrome", "Monochrome"],
  ["high-contrast", "High contrast"],
  ["bloom", "Soft bloom"],
  ["reflection", "Floor reflection"],
  ["depth-lines", "Depth lines"],
  ["parallax", "Parallax depth"],
  ["slow-motion", "Slow-motion spin"],
  ["reverse-spin", "Reverse spin"],
  ["hover-lift", "Hover lift"],
  ["breathing", "Breathing scale"],
  ["soft-focus", "Soft focus"],
  ["color-study", "Color study"],
  ["diorama", "Diorama stage"],
  ["night-glow", "Night glow"],
  ["golden-edge", "Golden edge"]
];

const exclusiveStudioEffects = [
  ["auto-spin", "reverse-spin", "floating"],
  ["xray", "warm-light", "cool-light", "monochrome", "high-contrast", "bloom", "outline", "soft-focus", "color-study", "night-glow"],
  ["wire-grid", "measurement", "depth-lines"]
];

const studioSpecimens = ["lavender", "rosemary", "turmeric", "chamomile", "peppermint"]
  .map((id) => herbs.find((herb) => herb.id === id))
  .filter(Boolean);

const seasons = ["Spring", "Summer", "Autumn", "Winter"];
const growthStages = ["Seed", "Sprout", "Leaf", "Flower"];
const weatherOptions = ["Calm", "Breeze", "Rain"];

function BotanicalStudioPage() {
  const [specimenId, setSpecimenId] = useState(studioSpecimens[0]?.id ?? herbs[0].id);
  const [activeEffects, setActiveEffects] = useState(["soft-shadow", "leaf-sway"]);
  const [hour, setHour] = useState(10);
  const [season, setSeason] = useState("Spring");
  const [growth, setGrowth] = useState("Leaf");
  const [weather, setWeather] = useState("Calm");
  const [timeLapse, setTimeLapse] = useState(false);
  const [rotation, setRotation] = useState({ x: -5, y: 0 });
  const dragStart = useRef(null);
  const specimen = herbs.find((herb) => herb.id === specimenId) ?? herbs[0];
  const isNight = hour < 6 || hour >= 19;

  useEffect(() => {
    if (!timeLapse) return undefined;
    const timer = window.setInterval(() => {
      setHour((current) => (current + 1) % 24);
      setGrowth((current) => growthStages[(growthStages.indexOf(current) + 1) % growthStages.length]);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [timeLapse]);

  const toggleEffect = (effect) => {
    setActiveEffects((current) => {
      if (current.includes(effect)) return current.filter((item) => item !== effect);
      if (effect === "slow-motion") {
        return [...current.filter((item) => !["auto-spin", "reverse-spin", "floating"].includes(item)), "auto-spin", effect];
      }
      const exclusiveGroup = exclusiveStudioEffects.find((group) => group.includes(effect)) ?? [];
      return [...current.filter((item) => !exclusiveGroup.includes(item)), effect];
    });
  };

  const handlePointerDown = (event) => {
    dragStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragStart.current) return;
    const dx = event.clientX - dragStart.current.x;
    const dy = event.clientY - dragStart.current.y;
    dragStart.current = { x: event.clientX, y: event.clientY };
    setRotation((current) => ({
      x: Math.max(-35, Math.min(35, current.x - dy * 0.35)),
      y: current.y + dx * 0.45
    }));
  };

  const sceneClasses = [
    "studio-scene",
    isNight ? "is-night" : "is-day",
    `season-${season.toLowerCase()}`,
    `weather-${weather.toLowerCase()}`,
    `growth-${growth.toLowerCase()}`,
    ...activeEffects.map((effect) => `effect-${effect}`)
  ].join(" ");

  return (
    <main className="studio-page">
      <header className="studio-heading">
        <p className="eyebrow">BOTANICAL INTERACTIVE</p>
        <h1>3D Botanical Studio</h1>
        <p>Rotate a botanical study, explore 30 visual effects, and move through five time-based scene controls.</p>
      </header>

      <section className={sceneClasses} aria-label={`${specimen.commonName} interactive botanical scene`}>
        <div
          className="studio-viewer"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => { dragStart.current = null; }}
          onPointerCancel={() => { dragStart.current = null; }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setRotation((current) => ({ ...current, y: current.y - 12 }));
            if (event.key === "ArrowRight") setRotation((current) => ({ ...current, y: current.y + 12 }));
            if (event.key === "ArrowUp") setRotation((current) => ({ ...current, x: Math.max(-35, current.x - 8) }));
            if (event.key === "ArrowDown") setRotation((current) => ({ ...current, x: Math.min(35, current.x + 8) }));
          }}
          role="img"
          aria-label={`Interactive illustration of ${specimen.commonName}. Drag to rotate; use arrow keys to tilt.`}
          tabIndex={0}
          style={{ "--scene-rotate-x": `${rotation.x}deg`, "--scene-rotate-y": `${rotation.y}deg` }}
        >
          <div className="studio-backdrop" />
          <span className="studio-grid-overlay" aria-hidden="true" />
          <div className="studio-specimen">
            <img src={specimen.image} alt="" draggable="false" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
            <span className="studio-specimen-label">{specimen.commonName}</span>
          </div>
          <span className="studio-weather-overlay" aria-hidden="true" />
          <span className="studio-scene-meta">{season} · {growth} · {weather}</span>
          <span className="studio-clock" aria-live="polite">{String(hour).padStart(2, "0")}:00</span>
        </div>

        <div className="studio-controls">
          <label>
            Choose a botanical
            <select value={specimenId} onChange={(event) => setSpecimenId(event.target.value)}>
              {studioSpecimens.map((herb) => <option key={herb.id} value={herb.id}>{herb.commonName}</option>)}
            </select>
          </label>
          <button type="button" className="studio-reset" onClick={() => setRotation({ x: -5, y: 0 })}>Reset view</button>
        </div>

        <section className="studio-effects" aria-labelledby="studio-effects-title">
          <div className="studio-section-heading">
            <div><p className="eyebrow">THIRTY OPTIONAL EFFECTS</p><h2 id="studio-effects-title">Shape the 3D view</h2></div>
            <span>{activeEffects.length} enabled</span>
          </div>
          <div className="studio-effect-grid">
            {studioEffects.map(([id, label]) => (
              <button
                type="button"
                key={id}
                className={activeEffects.includes(id) ? "studio-effect active" : "studio-effect"}
                aria-pressed={activeEffects.includes(id)}
                onClick={() => toggleEffect(id)}
              >
                <span aria-hidden="true">{activeEffects.includes(id) ? "✓" : "+"}</span>{label}
              </button>
            ))}
          </div>
        </section>

        <section className="studio-time" aria-labelledby="studio-time-title">
          <div className="studio-section-heading">
            <div><p className="eyebrow">TIME-BASED SCENE CONTROLS</p><h2 id="studio-time-title">A living moment</h2></div>
            <button type="button" className="studio-reset" aria-pressed={timeLapse} onClick={() => setTimeLapse((current) => !current)}>
              {timeLapse ? "Pause time-lapse" : "Play time-lapse"}
            </button>
          </div>
          <div className="studio-time-grid">
            <label className="studio-time-control">
              <span>1 · Daylight: {String(hour).padStart(2, "0")}:00</span>
              <input type="range" min="0" max="23" value={hour} onChange={(event) => setHour(Number(event.target.value))} aria-label="Set scene time of day" />
            </label>
            <fieldset className="studio-time-control">
              <legend>2 · Season</legend>
              <div className="studio-choice-row">{seasons.map((item) => <button type="button" key={item} aria-pressed={season === item} className={season === item ? "active" : ""} onClick={() => setSeason(item)}>{item}</button>)}</div>
            </fieldset>
            <fieldset className="studio-time-control">
              <legend>3 · Growth stage</legend>
              <div className="studio-choice-row">{growthStages.map((item) => <button type="button" key={item} aria-pressed={growth === item} className={growth === item ? "active" : ""} onClick={() => setGrowth(item)}>{item}</button>)}</div>
            </fieldset>
            <fieldset className="studio-time-control">
              <legend>4 · Weather</legend>
              <div className="studio-choice-row">{weatherOptions.map((item) => <button type="button" key={item} aria-pressed={weather === item} className={weather === item ? "active" : ""} onClick={() => setWeather(item)}>{item}</button>)}</div>
            </fieldset>
            <p className="studio-time-control studio-disclaimer">
              <strong>5 · Time-lapse</strong>
              {timeLapse ? "Scene time and growth stage are advancing automatically." : "Play time-lapse to advance the scene time and growth stage."}
            </p>
          </div>
        </section>
        <p className="studio-note">Illustrative visual effects only. This is not a botanically accurate 3D model, real weather simulation, or medical guidance.</p>
      </section>
    </main>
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
      <section className="intro">
        <p className="eyebrow">WELCOME TO HOUSE OF HERBS</p>
        <h2>A little closer to nature.</h2>
        <p>A place to discover herbs, explore botanical products, and build a more intentional relationship with wellness.</p>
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
          ["/recipes", "Recipes & Remedies", "Discover thoughtful plant-inspired preparations with clear safety context.", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=900"],
          ["/journal", "Botanical Journal", "Read stories about plants, seasonal rituals, and sustainable sourcing.", "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900"]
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

const journalPosts = [
  { id: "medicinal-gardens", title: "The quiet life of medicinal gardens", category: "Cultivation", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900", text: "Placeholder editorial: a seasonal look at how thoughtful cultivation supports plant quality and biodiversity." },
  { id: "botanical-labels", title: "Reading a botanical label", category: "Education", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900", text: "Placeholder editorial: understand common names, scientific names, plant parts, and evidence labels." },
  { id: "responsible-sourcing", title: "A considered approach to sourcing", category: "Sourcing", image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=900", text: "Placeholder editorial: sustainable sourcing, traceability, and the questions to ask suppliers." }
];

function JournalPage() {
  return (
    <main>
      <PageHero eyebrow="BOTANICAL JOURNAL" title="Notes from the apothecary." text="Stories, plant knowledge, and responsible ideas for a closer relationship with nature." />
      <section className="journal-grid">
        {journalPosts.map((post) => (
          <Link className="journal-card" to={`/journal/${post.id}`} key={post.id}>
            <img src={post.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
            <div><p className="eyebrow">{post.category}</p><h2>{post.title}</h2><p>{post.text}</p><span className="feature-card-link">Read article ↗</span></div>
          </Link>
        ))}
      </section>
    </main>
  );
}

function JournalArticlePage() {
  const { articleId } = useParams();
  const article = journalPosts.find((post) => post.id === articleId);
  if (!article) return <Navigate to="/journal" replace />;

  return (
    <main>
      <article className="detail-page">
        <Link className="back-link" to="/journal">← Back to journal</Link>
        <div className="journal-article">
          <img src={article.image} alt="" onError={(event) => { event.currentTarget.src = fallbackImage; }} />
          <div>
            <p className="eyebrow">{article.category} · BOTANICAL JOURNAL</p>
            <h1>{article.title}</h1>
            <p className="journal-lead">{article.text}</p>
            <p className="placeholder-note">This article is placeholder editorial content and should be reviewed and completed by the House of Herbs team before publication.</p>
            <p>Plant knowledge depends on accurate identification, transparent sourcing, and clear evidence. This page is a starting point for the topic, not a substitute for expert review or professional advice.</p>
            <p>We will expand this article with researched references, regional context, and practical guidance once the underlying information has been verified.</p>
            <Link className="primary-button" to="/herbs">Explore the Herb Library</Link>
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
    <HashRouter>
      <ScrollToTop />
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
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:articleId" element={<JournalArticlePage />} />
        <Route path="/wellness/:serviceId" element={<WellnessServicePage />} />
        <Route path="/studio" element={<BotanicalStudioPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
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
  );
}

export default App;
