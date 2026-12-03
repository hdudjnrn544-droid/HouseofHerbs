import { useEffect, useMemo, useRef, useState } from "react";
import { featuredHerb, herbCategories, herbs } from "./herbs.js";
import fallbackImage from "./assets/hero.png";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const pageSize = 12;

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function HerbProfile({ herb, onClose, onSelectRelated }) {
  const dialogRef = useRef(null);
  const relatedHerbs = herb.relatedIds
    .map((id) => herbs.find((item) => item.id === id))
    .filter(Boolean);

  useEffect(() => {
    dialogRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="herb-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="herb-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="herb-profile-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          className="herb-dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close botanical profile"
        >
          ×
        </button>
        <img
          className="herb-profile-image"
          src={herb.image}
          alt={`Illustrative botanical photograph for ${herb.commonName}; species not confirmed`}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="herb-profile-content">
          <p className="eyebrow">BOTANICAL PROFILE · {herb.evidenceLevel}</p>
          <h2 id="herb-profile-title">{herb.commonName}</h2>
          <p className="herb-profile-scientific">
            <i>{herb.scientificName}</i> · {herb.family}
          </p>
          <p className="herb-image-note">{herb.imageNote}</p>

          <dl className="herb-profile-facts">
            <div>
              <dt>Native region</dt>
              <dd>{herb.nativeRegion}</dd>
            </div>
            <div>
              <dt>Classification</dt>
              <dd>{herb.plantClassification.join(" · ")}</dd>
            </div>
            <div>
              <dt>Parts used / documented</dt>
              <dd>{herb.partsUsed.join(", ")}</dd>
            </div>
          </dl>

          <div className="herb-profile-sections">
            <ProfileField title="Botanical description" value={herb.botanicalDescription} />
            <ProfileField title="Traditional and cultural context" value={herb.traditionalUses} />
            <ProfileField title="Chemical constituents" value={herb.chemicalConstituents} />
            <ProfileField title="Scientific research" value={herb.scientificResearch} />
            <ProfileField title="Human clinical evidence" value={herb.humanClinicalEvidence} />
            <ProfileField title="Traditional preparation" value={herb.traditionalPreparation} />
            <ProfileField title="Cultivation" value={herb.cultivation} />
            <ProfileField title="Safety concerns" value={herb.safetyConcerns} />
            <ProfileField title="Possible medication interactions" value={herb.medicationInteractions} />
            <ProfileField title="Toxicity" value={herb.toxicityInformation} />
            <ProfileField title="Conservation status" value={herb.conservationStatus} />
          </div>

          {relatedHerbs.length > 0 && (
            <section className="herb-related" aria-labelledby="related-plants-title">
              <h3 id="related-plants-title">Related plants</h3>
              <div>
                {relatedHerbs.map((related) => (
                  <button
                    key={related.id}
                    type="button"
                    onClick={() => onSelectRelated(related)}
                  >
                    {related.commonName}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="herb-references" aria-labelledby="herb-references-title">
            <h3 id="herb-references-title">Research and references</h3>
            <p>
              Database and literature search links are starting points, not
              citations to specific studies or evidence of efficacy.
            </p>
            <ul>
              {herb.references.map((reference) => (
                <li key={reference.url}>
                  <a href={reference.url} target="_blank" rel="noreferrer">
                    {reference.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}

function ProfileField({ title, value }) {
  return (
    <section className="herb-profile-field">
      <h3>{title}</h3>
      <p>{value}</p>
    </section>
  );
}

function HerbCard({ herb, onOpen }) {
  return (
    <article className="herb-card">
      <button
        className="herb-card-open"
        type="button"
        onClick={() => onOpen(herb)}
        aria-label={`Open ${herb.commonName} botanical profile`}
      >
        <span className="herb-card-photo">
          <img
            src={herb.image}
            alt={`Illustrative botanical photograph for ${herb.commonName}; species not confirmed`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
          <span className="herb-photo-label">BOTANICAL INDEX</span>
        </span>
        <span className="herb-card-copy">
          <span className="herb-card-heading">
            <span>{herb.category}</span>
            <span>{herb.evidenceLevel}</span>
          </span>
          <strong>{herb.commonName}</strong>
          <i>{herb.scientificName}</i>
          <span className="herb-card-region">{herb.nativeRegion}</span>
          <span className="herb-card-link">View botanical profile ↗</span>
        </span>
      </button>
    </article>
  );
}

function HerbLibrary() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLetter, setActiveLetter] = useState("");
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [selectedHerb, setSelectedHerb] = useState(null);

  const availableLetters = useMemo(
    () => new Set(herbs.map((herb) => herb.commonName[0].toUpperCase())),
    []
  );

  const filteredHerbs = useMemo(() => {
    const normalizedQuery = normalize(search.trim());

    return herbs
      .filter((herb) => {
        const matchesCategory =
          activeCategory === "All" ||
          herb.plantClassification.includes(activeCategory);
        const matchesLetter =
          !activeLetter ||
          herb.commonName.toUpperCase().startsWith(activeLetter);
        const searchableText = normalize(
          [
            herb.commonName,
            herb.scientificName,
            herb.family,
            herb.nativeRegion,
            ...herb.plantClassification
          ].join(" ")
        );

        return (
          matchesCategory &&
          matchesLetter &&
          searchableText.includes(normalizedQuery)
        );
      })
      .sort((first, second) =>
        first.commonName.localeCompare(second.commonName)
      );
  }, [activeCategory, activeLetter, search]);

  const resetVisibleCount = (updateFilter) => {
    setVisibleCount(pageSize);
    updateFilter();
  };

  return (
    <section className="topics herb-library" id="herb-topics" aria-labelledby="herb-library-title">
      <div className="herb-library-intro">
        <div>
          <p className="eyebrow">THE BOTANICAL ENCYCLOPEDIA</p>
          <h2 id="herb-library-title">A living library of plants.</h2>
          <p>
            Explore botanical identities, traditions, research, and safety
            information. Each profile distinguishes documented facts from
            information that still needs review.
          </p>
        </div>
        <label className="herb-search-label">
          <span>Search by common name, scientific name, family, or region</span>
          <input
            className="search-input herb-search"
            type="search"
            placeholder="Try “ashwagandha” or “Withania somnifera”"
            value={search}
            onChange={(event) =>
              resetVisibleCount(() => setSearch(event.target.value))
            }
          />
        </label>
      </div>

      <article className="herb-featured">
        <img
          src={featuredHerb.image}
          alt={`Illustrative botanical photograph for ${featuredHerb.commonName}; species not confirmed`}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="herb-featured-copy">
          <p className="eyebrow">PLANT OF THE DAY</p>
          <h3>{featuredHerb.commonName}</h3>
          <p className="herb-featured-scientific">
            <i>{featuredHerb.scientificName}</i>
          </p>
          <p>
            {featuredHerb.nativeRegion}. Explore its profile for current
            taxonomy links, research searches, and carefully qualified notes.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => setSelectedHerb(featuredHerb)}
          >
            Discover this plant
          </button>
        </div>
      </article>

      <div className="herb-library-controls">
        <div>
          <p className="herb-control-label">Browse by category</p>
          <div className="herb-filters" aria-label="Filter plants by category">
            <button
              type="button"
              className={activeCategory === "All" ? "herb-filter active" : "herb-filter"}
              aria-pressed={activeCategory === "All"}
              onClick={() =>
                resetVisibleCount(() => setActiveCategory("All"))
              }
            >
              All plants
            </button>
            {herbCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "herb-filter active" : "herb-filter"}
                aria-pressed={activeCategory === category}
                onClick={() =>
                  resetVisibleCount(() => setActiveCategory(category))
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="herb-control-label">Browse alphabetically</p>
          <nav className="herb-alphabet" aria-label="Browse plants alphabetically">
            <button
              type="button"
              className={!activeLetter ? "active" : ""}
              aria-pressed={!activeLetter}
              onClick={() => resetVisibleCount(() => setActiveLetter(""))}
            >
              All
            </button>
            {alphabet.map((letter) => (
              <button
                type="button"
                key={letter}
                className={activeLetter === letter ? "active" : ""}
                aria-label={`Browse plants beginning with ${letter}`}
                aria-pressed={activeLetter === letter}
                disabled={!availableLetters.has(letter)}
                onClick={() =>
                  resetVisibleCount(() => setActiveLetter(letter))
                }
              >
                {letter}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="herb-results-heading" aria-live="polite">
        <h3>Botanical index</h3>
        <span>
          {filteredHerbs.length} {filteredHerbs.length === 1 ? "plant" : "plants"}
        </span>
      </div>

      {filteredHerbs.length > 0 ? (
        <div className="herb-grid">
          {filteredHerbs.slice(0, visibleCount).map((herb) => (
            <HerbCard key={herb.id} herb={herb} onOpen={setSelectedHerb} />
          ))}
        </div>
      ) : (
        <p className="herb-no-results" role="status">
          No plants match those filters. Try another name or category.
        </p>
      )}

      {visibleCount < filteredHerbs.length && (
        <button
          type="button"
          className="herb-load-more"
          onClick={() => setVisibleCount((count) => count + pageSize)}
        >
          Load more plants
        </button>
      )}

      <aside className="herb-evidence-note">
        <h3>How to read this library</h3>
        <p>
          Evidence labels describe the kind of information available, not a
          recommendation. Traditional use, laboratory findings, and human
          clinical evidence are distinct. A database search is not proof of
          safety or effectiveness. Unknown or unreviewed fields are identified
          explicitly rather than filled with assumptions.
        </p>
        <p>
          Educational content only; it is not medical advice and does not
          replace diagnosis or treatment. Never ingest an unidentified plant
          or mushroom. For poisoning or a possible dangerous interaction,
          contact local emergency services or poison control.
        </p>
      </aside>

      {selectedHerb && (
        <HerbProfile
          herb={selectedHerb}
          onClose={() => setSelectedHerb(null)}
          onSelectRelated={setSelectedHerb}
        />
      )}
    </section>
  );
}

export default HerbLibrary;
