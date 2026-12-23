"use client";
import { useEffect, useState } from "react";
const DISTRICTS = [
  "All Malawi",
  "Blantyre",
  "Lilongwe",
  "Mzuzu",
  "Zomba",
  "Karonga",
  "Mangochi",
  "Salima",
  "Dedza",
  "Thyolo",
  "Chikwawa",
  "Mzimba",
  "Kasungu",
  "Mchinji",
  "Ntcheu",
  "Balaka",
  "Machinga",
  "Phalombe",
  "Mulanje",
  "Chiradzulu",
  "Nsanje",
  "Chitipa",
  "Rumphi",
  "Nkhata Bay",
  "Nkhotakota",
  "Dowa",
  "Ntchisi",
  "Mwanza",
  "Neno",
];
const DARK = "#0A0F1E";
const DARK2 = "#141C33";
const GOLD = "#F59E0B";
function ServiceMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="service-mark"
    >
      <path
        d="M14.8 6.2a5.1 5.1 0 0 0-6.6 6.6l-5 5a2 2 0 0 0 2.8 2.8l5-5a5.1 5.1 0 0 0 6.6-6.6l-3 3-2.8-2.8 3-3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m17.2 14.8 3.1 3.1a1.8 1.8 0 0 1-2.5 2.5l-3.1-3.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    "Electronics & Technology": (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01M2 6h2m16 0h2" />
      </>
    ),
    "Automotive & Transport": (
      <>
        <path d="m5 17-1 3v1h16v-1l-1-3" />
        <path d="m5 17 1.5-6h11L19 17" />
        <path d="M7 11l1.5-4h7L17 11" />
        <path d="M4 17h16M7 20h.01M17 20h.01" />
      </>
    ),
    "Food & Agriculture": (
      <>
        <path d="M3 10h18l-2 10H5L3 10Z" />
        <path d="M5 10 7 4h10l2 6M8 14h.01M12 14h.01M16 14h.01" />
      </>
    ),
    "Fashion & Beauty": (
      <>
        <path d="M5 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM19 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 7l10 10M17 7 7 17M5 8l4 4m10-4-4 4" />
      </>
    ),
    "Construction & Home Services": (
      <>
        <path d="m14 6 4 4" />
        <path d="m17 3 4 4-3 3-4-4 3-3Z" />
        <path d="m3 21 10-10" />
        <path d="m5 19 2 2" />
        <path d="m4 10 6-6 4 4" />
      </>
    ),
    "Professional & General Services": (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="service-mark"
    >
      {icons[name]}
    </svg>
  );
}
function Icon({
  name,
}: {
  name:
    | "arrow"
    | "down"
    | "star"
    | "pin"
    | "search"
    | "chevronLeft"
    | "chevronRight"
    | "plus"
    | "info"
    | "tools"
    | "compare";
}) {
  const paths = {
    arrow: <path d="M5 19 19 5M7 5h12v12" />,
    down: <path d="M12 4v16m0 0 7-7m-7 7-7-7" />,
    star: (
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </>
    ),
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-8h.01" />
      </>
    ),
    tools: (
      <>
        <path d="M14.8 6.2a5.1 5.1 0 0 0-6.6 6.6l-5 5a2 2 0 0 0 2.8 2.8l5-5a5.1 5.1 0 0 0 6.6-6.6l-3 3-2.8-2.8 3-3Z" />
        <path d="m17.2 14.8 3.1 3.1a1.8 1.8 0 0 1-2.5 2.5l-3.1-3.1" />
      </>
    ),
    compare: (
      <>
        <path d="M4 7h15m0 0-4-4m4 4-4 4M20 17H5m0 0 4-4m-4 4 4 4" />
      </>
    ),
  };
  return (
    <svg
      className="ui-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
type Provider = {
  name: string;
  area: string;
  rating: string;
  phone: string;
  whatsapp?: string;
  calls?: string[];
  desc: string;
};
type Review = { stars: number; text: string; date: string };
function providerCardDescription(provider: Provider) {
  if (
    provider.name === "Bright Koneliwa" ||
    provider.name === "Eagle Eye Shots"
  ) {
    return provider.desc.replace(/Calls:\s*0\d{9},?\s*/g, "");
  }
  return provider.desc;
}
function ProviderDetail({
  provider,
  category,
  onBack,
  reviews,
  onReview,
}: {
  provider: Provider;
  category: string;
  onBack: () => void;
  reviews: Review[];
  onReview: (stars: number, text: string) => void;
}) {
  const [reviewStars, setReviewStars] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const average = reviews.length
    ? (reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length).toFixed(1)
    : null;
  const callPhones = provider.calls || [provider.phone];
  const whatsappPhone = provider.whatsapp || provider.phone;
  return (
    <section
      className="provider-detail-page"
      aria-label={`${provider.name} profile`}
    >
      <button
        type="button"
        className="all-services-link provider-detail-back"
        onClick={onBack}
      >
        ← Back to {category}
      </button>
      <div className="provider-detail-hero">
        <div className="provider-detail-avatar">
          {provider.name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div>
          <span className="verified-badge">Verified provider</span>
          <h2>{provider.name}</h2>
          <p>
            <Icon name="pin" /> {provider.area}
          </p>
          <span className="rating-chip">
            <Icon name="star" /> {average ? `${average} (${reviews.length} reviews)` : "New - No reviews yet"}
          </span>
        </div>
      </div>
      <div className="provider-detail-actions">
        {callPhones.map((phone) => (
          <a
            key={phone}
            className="button button-dark"
            href={`tel:+265${phone.slice(1)}`}
          >
            Call {callPhones.length > 1 ? phone : "Now"}
          </a>
        ))}
        <a
          className="button button-whatsapp"
          href={`https://wa.me/265${whatsappPhone.slice(1)}?text=${encodeURIComponent(`Hi ${provider.name}, I found you on FixIt Malawi.`)}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
        <a
          className="button button-outline"
          href={`https://wa.me/265${whatsappPhone.slice(1)}?text=${encodeURIComponent(`Hi ${provider.name}, I would like to book ${category}.`)}`}
          target="_blank"
          rel="noreferrer"
        >
          Book
        </a>
      </div>
      <section className="provider-detail-section">
        <p className="eyebrow">ABOUT THE PROVIDER</p>
        <h3>What {provider.name.split(" ")[0]} does</h3>
        <p>
          {provider.name.split(" ")[0]} provides {provider.desc.toLowerCase()}{" "}
          in {provider.area}. Contact directly to discuss your job and arrange a
          price.
        </p>
      </section>
      <section className="provider-detail-bottom">
        <article className="provider-detail-section">
          <p className="eyebrow">CUSTOMER FEEDBACK</p>
          <h3>Reviews</h3>
          {reviews.length ? reviews.map((review, index) => (
            <p key={`${review.date}-${index}`}>⭐ {review.stars}/5 — {review.text}</p>
          )) : <p>No customer reviews yet.</p>}
          <form onSubmit={(event) => { event.preventDefault(); if (reviewText.trim()) { onReview(reviewStars, reviewText.trim()); setReviewText(""); } }}>
            <label>Rate this provider <select value={reviewStars} onChange={(event) => setReviewStars(Number(event.target.value))}>{[5, 4, 3, 2, 1].map((stars) => <option key={stars} value={stars}>{stars} stars</option>)}</select></label>
            <label>Your review <textarea maxLength={300} required value={reviewText} onChange={(event) => setReviewText(event.target.value)} /></label>
            <button className="button button-outline" type="submit">Leave a review</button>
          </form>
        </article>
        <article className="provider-detail-section">
          <p className="eyebrow">SERVICES</p>
          <h3>Services & pricing</h3>
          <p>{provider.desc}</p>
          <small>Contact provider for prices.</small>
        </article>
      </section>
    </section>
  );
}
export default function Home() {
  const [open, setOpen] = useState<string | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Malawi");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [reviewsByProvider, setReviewsByProvider] = useState<Record<string, Review[]>>({});
  const myPhone = "0881417950";
  const services: {
    name: string;
    subtitle: string;
    techs: Provider[];
  }[] = [
    {
      name: "Electronics & Technology",
      subtitle: "Phone repairs, computers, accessories, laptops & gadgets",
      techs: [
        {
          name: "Davie Jonah",
          area: "Blantyre, Limbe",
          rating: "5.0",
          phone: "0888771254",
          desc: "Screen, Battery, Charging Port, Software / Unlock",
        },
        {
          name: "Victor Willy",
          area: "Blantyre, Limbe",
          rating: "4.9",
          phone: "0880992554",
          desc: "Screen, Battery, Charging Port, Software",
        },
        {
          name: "Rhodrick Benjamin",
          area: "Blantyre, Limbe",
          rating: "4.8",
          phone: "0882060741",
          desc: "Screen, Battery, Software, Unlock",
        },
        {
          name: "Mike Mitambo",
          area: "Blantyre, Limbe",
          rating: "4.6",
          phone: "0991234568",
          desc: "Screen, Software, Unlock",
        },
        {
          name: "Bright Koneliwa",
          area: "Blantyre, Bangwe",
          rating: "5.0",
          phone: "0980978818",
          desc: "Calls: 0890791410, Flashing, Unlock, Repair",
        },
        {
          name: "Kennedy Sanudi",
          area: "Mulanje, Chinakanaka",
          rating: "New",
          phone: "0881152768",
          desc: "Phone repair",
        },
        {
          name: "Clifton Mabeti",
          area: "Mzuzu",
          rating: "New",
          phone: "0881814944",
          desc: "Phone repair",
        },
      ],
    },
    {
      name: "Automotive & Transport",
      subtitle: "Car sales, spare parts, mechanics, car hire & logistics",
      techs: [
        {
          name: "Lameck Musayo",
          area: "Blantyre, Limbe",
          rating: "New",
          phone: "0999806014",
          desc: "Mechanic",
        },
        {
          name: "Prince Salijeni",
          area: "Blantyre, Limbe",
          rating: "New",
          phone: "0987235555",
          desc: "Mechanic",
        },
        {
          name: "Jimmy Malindi",
          area: "Blantyre, Limbe",
          rating: "New",
          phone: "0888749464",
          desc: "Mechanic",
        },
      ],
    },
    {
      name: "Food & Agriculture",
      subtitle: "Restaurants, catering, groceries, farming & food processing",
      techs: [
        {
          name: "Khalaumba Tasty Foods",
          area: "Ginnery Corner",
          rating: "New",
          phone: "0880900900",
          calls: ["0880900900", "0993258904"],
          desc: "Tasty foods",
        },
      ],
    },
    {
      name: "Fashion & Beauty",
      subtitle: "Clothing, shoes, cosmetics, salons, barbers & tailoring",
      techs: [
        {
          name: "Beautiful Things by Cy",
          area: "Area 49, Lilongwe (we send nation-wide)",
          rating: "New",
          phone: "0886192420",
          desc: "Handbags and Shoes",
        },
        {
          name: "Paul's Slippers Zone",
          area: "Online shop",
          rating: "New",
          phone: "0986857188",
          calls: ["0986857188", "0892324794"],
          whatsapp: "0997669251",
          desc: "Quality Slippers Online Shop",
        },
      ],
    },
    {
      name: "Professional & General Services",
      subtitle: "Tutoring, photography, design, printing, consultancy & events",
      techs: [
        {
          name: "Eagle Eye Shots",
          area: "Blantyre, Chigumula",
          rating: "5.0",
          phone: "0884798967",
          desc: "Calls: 0998491710, Photography, Videography",
        },
      ],
    },
    {
      name: "Construction & Home Services",
      subtitle:
        "Building, plumbing, electrical, painting, carpentry & furniture",
      techs: [],
    },
  ];
  const q = search.toLowerCase().trim();
  const filteredServices = services.map((s) => {
    const techs = s.techs.filter((t) => {
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.area.toLowerCase().includes(q);
      const matchLoc =
        location === "All Malawi" ||
        t.area.toLowerCase().includes(location.toLowerCase());
      return matchQ && matchLoc;
    }).sort((a, b) => {
      const reviewsA = reviewsByProvider[a.phone] || [];
      const reviewsB = reviewsByProvider[b.phone] || [];
      const ratingA = reviewsA.length ? reviewsA.reduce((sum, review) => sum + review.stars, 0) / reviewsA.length : -1;
      const ratingB = reviewsB.length ? reviewsB.reduce((sum, review) => sum + review.stars, 0) / reviewsB.length : -1;
      return ratingB - ratingA;
    });
    return { ...s, techs };
  });
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("fixit-malawi-favorites");
      if (saved) setFavorites(JSON.parse(saved));
    } catch {
      /* Ignore unavailable or invalid browser storage. */
    }
    setFavoritesReady(true);
  }, []);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("fixit-malawi-reviews");
      if (saved) setReviewsByProvider(JSON.parse(saved));
    } catch { /* Ignore unavailable or invalid browser storage. */ }
  }, []);
  const addReview = (phone: string, stars: number, text: string) => {
    setReviewsByProvider((current) => {
      const updated = { ...current, [phone]: [...(current[phone] || []), { stars, text, date: new Date().toISOString() }] };
      try { window.localStorage.setItem("fixit-malawi-reviews", JSON.stringify(updated)); } catch { /* Keep the review for this visit. */ }
      return updated;
    });
  };
  useEffect(() => {
    if (favoritesReady) {
      try {
        window.localStorage.setItem(
          "fixit-malawi-favorites",
          JSON.stringify(favorites),
        );
      } catch {
        /* Favorites still work for this visit when storage is unavailable. */
      }
    }
  }, [favorites, favoritesReady]);
  const toggleFavorite = (phone: string) =>
    setFavorites((current) =>
      current.includes(phone)
        ? current.filter((item) => item !== phone)
        : [...current, phone],
    );
  const favoriteProviders = services
    .flatMap((service) =>
      service.techs.map((person) => ({ ...person, category: service.name })),
    )
    .filter((person) => favorites.includes(person.phone));
  const active = filteredServices.find((s) => s.name === open);
  const selected = active?.techs.find(
    (person) => person.phone === selectedProvider,
  );
  const isSearching = q !== "" || location !== "All Malawi";
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="FixIt Malawi home">
          <img
            src="/fixit-malawi-logo-white.svg"
            alt="FixIt Malawi — Find the right hands for your job"
          />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#favorites">
            Favorites{favorites.length > 0 ? ` (${favorites.length})` : ""}
          </a>
          <a href="#why-fixit">Why FixIt</a>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="button button-dark nav-cta" href="#join-provider">
          List your service <Icon name="arrow" />
        </a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            <span></span>
            <span></span>
          </summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Find a service</a>
            <a href="#why-fixit">Why FixIt</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQs</a>
            <a href="#join-provider">Join as a provider</a>
          </nav>
        </details>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> MALAWI-WIDE SERVICE DIRECTORY
          </p>
          <h1>
            <span className="hero-title-line">Find the right hands</span>
            <em className="hero-title-line">for the job.</em>
          </h1>
          <p className="hero-description">
            From a broken phone to a leaking tap, find local service providers
            and contact them directly.
          </p>
          <div className="hero-actions">
            <a className="button button-orange" href="#services">
              Explore services <Icon name="down" />
            </a>
            <a className="text-link" href="#how-it-works">
              See how it works <Icon name="arrow" />
            </a>
          </div>
          <form
            className="hero-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="search-field">
              <span>What do you need?</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Try plumbing or phone repair"
              />
            </label>
            <label className="search-field district-field">
              <span>Your district</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {DISTRICTS.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </label>
            <button className="search-submit" type="submit">
              <span>Search</span>
              <Icon name="search" />
            </button>
          </form>
          {isSearching && (
            <p className="search-status" aria-live="polite">
              Showing{" "}
              {filteredServices.reduce(
                (count, service) => count + service.techs.length,
                0,
              )}{" "}
              providers
              {search && (
                <>
                  {" "}
                  for <b>{search}</b>
                </>
              )}{" "}
              in <b>{location}</b>.{" "}
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setLocation("All Malawi");
                }}
              >
                Clear filters
              </button>
            </p>
          )}
          <div className="hero-footnote">
            <span>
              <b>28</b> districts to explore
            </span>
            <i></i>
            <span>Call or WhatsApp providers directly</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1721332150382-d4114ee27eff?auto=format&fit=crop&w=1500&q=85"
              alt="A person working on a laptop with a pen"
              fetchPriority="high"
            />
            <div className="image-caption">
              <span className="caption-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="m12 3 1.7 6.1L20 11l-6.3 1.9L12 19l-1.7-6.1L4 11l6.3-1.9L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span>
                <b>Good work starts with the right person.</b>
                <small>Find help for the jobs that keep life moving.</small>
              </span>
            </div>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span>FIXIT</span>
            <b>MW</b>
          </div>
        </div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading-row">
          <div>
            <h2>What do you need?</h2>
            <p className="section-intro">
              Tap a category to find trusted providers near you
            </p>
          </div>
          <div className="section-index">
            <span>01</span>
            <i></i>
            <span>06</span>
          </div>
        </div>
        {selected ? (
          <ProviderDetail
            provider={selected}
            category={active?.name || "Services"}
            onBack={() => setSelectedProvider(null)}
            reviews={reviewsByProvider[selected.phone] || []}
            onReview={(stars, text) => addReview(selected.phone, stars, text)}
          />
        ) : active ? (
          active.techs.length ? (
            <section
              className="provider-panel provider-results"
              aria-live="polite"
              aria-label={active.name + " providers"}
            >
              <div className="provider-panel-head">
                <div>
                  <button
                    type="button"
                    className="all-services-link"
                    onClick={() => setOpen(null)}
                  >
                    ← All services
                  </button>
                  <span className="provider-category">{active.name}</span>
                </div>
                <span className="provider-count">
                  {active.techs.length}{" "}
                  {active.techs.length === 1 ? "provider" : "providers"}
                </span>
              </div>
              <div className="provider-results-list">
                {active.techs.map((person) => {
                  const whatsappPhone = person.whatsapp || person.phone;
                  return (
                    <article
                      className="provider-result-card provider-list-button"
                      key={person.phone}
                      role="button"
                      tabIndex={0}
                      onClick={(event) => {
                        if ((event.target as HTMLElement).closest("a, button"))
                          return;
                        setSelectedProvider(person.phone);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ")
                          setSelectedProvider(person.phone);
                      }}
                    >
                      <div className="provider-monogram" aria-hidden="true">
                        {person.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div className="provider-details">
                        <div className="provider-title-row">
                          <h3>{person.name}</h3>
                          <span className="rating-chip">
                            <Icon name="star" /> {reviewsByProvider[person.phone]?.length ? `${(reviewsByProvider[person.phone].reduce((sum, review) => sum + review.stars, 0) / reviewsByProvider[person.phone].length).toFixed(1)} ⭐ (${reviewsByProvider[person.phone].length} reviews)` : "New - No reviews yet"}
                          </span>
                        </div>
                        <p className="provider-area">
                          <Icon name="pin" /> {person.area}
                        </p>
                        <p className="provider-description">
                          {providerCardDescription(person)}
                        </p>
                      </div>
                      <div className="provider-actions">
                        <button
                          className="favorite-button"
                          type="button"
                          aria-pressed={favorites.includes(person.phone)}
                          aria-label={
                            favorites.includes(person.phone)
                              ? `Remove ${person.name} from favorites`
                              : `Add ${person.name} to favorites`
                          }
                          onClick={() => toggleFavorite(person.phone)}
                        >
                          {favorites.includes(person.phone)
                            ? "♥ Saved"
                            : "♡ Save"}
                        </button>
                        <a
                          className="button button-dark"
                          href={"tel:+265" + person.phone.slice(1)}
                        >
                          Call provider <Icon name="arrow" />
                        </a>
                        <a
                          className="button button-whatsapp"
                          href={
                            "https://wa.me/265" +
                            whatsappPhone.slice(1) +
                            "?text=" +
                            encodeURIComponent(
                              "Hi " +
                                person.name +
                                ", I found you on FixIt Malawi. I need " +
                                active.name +
                                " in " +
                                person.area +
                                ".",
                            )
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          WhatsApp <Icon name="arrow" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <span className="empty-mark">
                <Icon name="search" />
              </span>
              <h3>No providers are listed in this category yet.</h3>
              <p>Search all categories or check back as more providers join.</p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => setOpen(null)}
              >
                View all categories
              </button>
            </div>
          )
        ) : (
          <>
            <div
              className="service-grid"
              role="group"
              aria-label="Choose a category"
            >
              {services.map((service) => (
                <button
                  key={service.name}
                  className="service-tile"
                  onClick={() => setOpen(service.name)}
                >
                  <span className="service-tile-top">
                    <span className="service-icon">
                      <ServiceIcon name={service.name} />
                    </span>
                    <span className="tile-arrow">
                      <Icon name="arrow" />
                    </span>
                  </span>
                  <span className="service-tile-name">{service.name}</span>
                  <span className="service-tile-count">{service.subtitle}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section
        className="favorites-section section-wrap"
        id="favorites"
        aria-labelledby="favorites-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">YOUR SHORTLIST</p>
            <h2 id="favorites-heading">Favorite providers</h2>
            <p className="section-intro">
              Save providers here to find them easily next time.
            </p>
          </div>
        </div>
        {favoriteProviders.length ? (
          <div className="provider-results-list">
            {favoriteProviders.map((person) => (
              <article
                className="provider-result-card favorite-card"
                key={person.phone}
              >
                <div className="provider-monogram" aria-hidden="true">
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="provider-details">
                  <div className="provider-title-row">
                    <h3>{person.name}</h3>
                    <span className="provider-category">{person.category}</span>
                  </div>
                  <p className="provider-area">
                    <Icon name="pin" /> {person.area}
                  </p>
                  <p className="provider-description">
                    {providerCardDescription(person)}
                  </p>
                </div>
                <div className="provider-actions">
                  <button
                    className="favorite-button is-saved"
                    type="button"
                    onClick={() => toggleFavorite(person.phone)}
                    aria-label={`Remove ${person.name} from favorites`}
                  >
                    ♥ Remove
                  </button>
                  <a
                    className="button button-dark"
                    href={"tel:+265" + person.phone.slice(1)}
                  >
                    Call provider <Icon name="arrow" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="favorites-empty">
            <span aria-hidden="true">♡</span>
            <p>
              No favorites saved yet. Open a service and tap “Save” on a
              provider to add them here.
            </p>
            <a className="text-link" href="#services">
              Browse services <Icon name="arrow" />
            </a>
          </div>
        )}
      </section>

      <section className="why-section" id="why-fixit">
        <div className="why-inner section-wrap">
          <div className="why-copy">
            <p className="eyebrow eyebrow-light">WHY FIXIT MALAWI</p>
            <h2>
              Local skills.
              <br />
              <em>Easier to find.</em>
            </h2>
            <p>
              FixIt Malawi brings everyday repair services together in one
              place. Search by service and district, compare provider details,
              then choose who to contact.
            </p>
            <a className="light-link" href="#services">
              Browse the directory <Icon name="arrow" />
            </a>
          </div>
          <div className="why-points">
            <article>
              <span className="point-number">01</span>
              <div>
                <h3>Search by district</h3>
                <p>Explore listings across Malawi's 28 districts.</p>
              </div>
            </article>
            <article>
              <span className="point-number">02</span>
              <div>
                <h3>Compare at your pace</h3>
                <p>
                  Review provider areas and listed services before you reach
                  out.
                </p>
              </div>
            </article>
            <article>
              <span className="point-number">03</span>
              <div>
                <h3>Contact directly</h3>
                <p>
                  Speak with providers by phone or WhatsApp to agree the
                  details.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="process-section section-wrap" id="how-it-works">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">A SIMPLE WAY TO GET STARTED</p>
            <h2>From search to solution.</h2>
          </div>
          <p className="section-intro process-intro">
            You choose the provider and arrange the work directly with them.
          </p>
        </div>
        <div className="process-grid">
          <article>
            <span className="process-no">01</span>
            <span className="process-symbol">
              <Icon name="search" />
            </span>
            <h3>Find a service</h3>
            <p>Choose the work you need and select your district.</p>
          </article>
          <article>
            <span className="process-no">02</span>
            <span className="process-symbol">
              <Icon name="compare" />
            </span>
            <h3>Review providers</h3>
            <p>Browse provider details, service areas and contact options.</p>
          </article>
          <article>
            <span className="process-no">03</span>
            <span className="process-symbol">
              <Icon name="arrow" />
            </span>
            <h3>Get in touch</h3>
            <p>Call or WhatsApp to discuss the job, timing and price.</p>
          </article>
        </div>
      </section>

      <section className="join-section" id="join-provider">
        <div className="join-inner section-wrap">
          <div>
            <p className="eyebrow">FOR MALAWI'S SERVICE PROFESSIONALS</p>
            <h2>
              Good at what you do?
              <br />
              <em>Let people find you.</em>
            </h2>
          </div>
          <div className="join-copy">
            <p>
              Contact the FixIt Malawi owner to ask about joining the service
              directory.
            </p>
            <div className="join-actions">
              <a
                className="button button-dark"
                href={"tel:+265" + myPhone.slice(1)}
              >
                Call the owner <Icon name="arrow" />
              </a>
              <a
                className="button button-outline"
                href={
                  "https://wa.me/265" +
                  myPhone.slice(1) +
                  "?text=" +
                  encodeURIComponent(
                    "Hi FixIt Malawi, I am a service provider and would like to join the directory.",
                  )
                }
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp <Icon name="arrow" />
              </a>
              <a
                className="button button-outline"
                href="mailto:dajohjonahdavie@gmail.com?subject=Join%20FixIt%20Malawi%20as%20a%20provider"
              >
                Email the owner <Icon name="arrow" />
              </a>
            </div>
            <p className="owner-email">dajohjonahdavie@gmail.com</p>
          </div>
        </div>
      </section>

      <section className="feedback-section section-wrap">
        <div className="feedback-copy">
          <p className="eyebrow">CUSTOMER FEEDBACK</p>
          <h2>Your experience matters.</h2>
          <p>
            Had a problem with a provider? Tell the FixIt Malawi owner what
            happened, including the provider's name and your district. Your
            message will be reviewed privately.
          </p>
        </div>
        <div className="feedback-actions">
          <a
            className="button button-dark"
            href={
              "https://wa.me/265" +
              myPhone.slice(1) +
              "?text=" +
              encodeURIComponent(
                "Hi FixIt Malawi, I would like to report a problem with a service provider. Provider name: ___. District: ___. What happened: ___.",
              )
            }
            target="_blank"
            rel="noreferrer"
          >
            Send feedback on WhatsApp <Icon name="arrow" />
          </a>
          <a
            className="text-link"
            href="mailto:dajohjonahdavie@gmail.com?subject=FixIt%20Malawi%20customer%20feedback"
          >
            Email the owner <Icon name="arrow" />
          </a>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="faq-heading">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>
            Frequently asked
            <br />
            <em>questions.</em>
          </h2>
          <p>Quick answers before you get started.</p>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              How do I book a service?
              <span>
                <Icon name="plus" />
              </span>
            </summary>
            <p>
              Call or WhatsApp a provider from their listing. Discuss the job,
              price and timing directly before agreeing to the work.
            </p>
          </details>
          <details>
            <summary>
              Does FixIt Malawi employ providers?
              <span>
                <Icon name="plus" />
              </span>
            </summary>
            <p>
              No. FixIt Malawi is a directory that connects customers with
              independent providers. You and the provider agree on the work and
              price together.
            </p>
          </details>
          <details>
            <summary>
              What if I have a problem with a provider?
              <span>
                <Icon name="plus" />
              </span>
            </summary>
            <p>
              Use the WhatsApp or email feedback links above. Include the
              provider's name, your district and a clear description. Your
              message goes to the website owner for review.
            </p>
          </details>
          <details>
            <summary>
              Does the website store my search or feedback?
              <span>
                <Icon name="plus" />
              </span>
            </summary>
            <p>
              Search filters stay in your browser. Feedback is sent using
              WhatsApp or email, where your message is handled by that service.
              The site does not currently have accounts or an online booking
              form.
            </p>
          </details>
        </div>
      </section>

      <section className="privacy-bar section-wrap" id="privacy">
        <span className="privacy-icon">
          <Icon name="info" />
        </span>
        <p>
          <b>Privacy in brief.</b> Searching does not require an account. If you
          contact a provider or send feedback, your message and contact details
          are shared through the service you choose. Questions?{" "}
          <a href="mailto:dajohjonahdavie@gmail.com">Contact the owner.</a>
        </p>
      </section>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <a
            className="brand brand-footer"
            href="#"
            aria-label="FixIt Malawi home"
          >
            <img
              src="/fixit-malawi-logo-white.svg"
              alt="FixIt Malawi — Find the right hands for your job"
            />
          </a>
          <nav aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#why-fixit">Why FixIt</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQs</a>
            <a href="#privacy">Privacy</a>
          </nav>
          <div className="footer-contact">
            <a href={"tel:+265" + myPhone.slice(1)}>+265 881 417 950</a>
            <a href="mailto:dajohjonahdavie@gmail.com">
              dajohjonahdavie@gmail.com
            </a>
          </div>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© {new Date().getFullYear()} FixIt Malawi</span>
          <span>Independent providers. Direct contact.</span>
        </div>
      </footer>
    </main>
  );
}
