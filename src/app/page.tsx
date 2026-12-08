"use client";
import { useState } from "react";

const DISTRICTS = ["All Malawi","Blantyre","Lilongwe","Mzuzu","Zomba","Karonga","Mangochi","Salima","Dedza","Thyolo","Chikwawa","Mzimba","Kasungu","Mchinji","Ntcheu","Balaka","Machinga","Phalombe","Mulanje","Chiradzulu","Nsanje","Chitipa","Rumphi","Nkhata Bay","Nkhotakota","Dowa","Ntchisi","Mwanza","Neno"];
const DARK = "#0A0F1E";
const DARK2 = "#141C33";
const GOLD = "#F59E0B";

function ServiceMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="service-mark">
      <path d="M14.8 6.2a5.1 5.1 0 0 0-6.6 6.6l-5 5a2 2 0 0 0 2.8 2.8l5-5a5.1 5.1 0 0 0 6.6-6.6l-3 3-2.8-2.8 3-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m17.2 14.8 3.1 3.1a1.8 1.8 0 0 1-2.5 2.5l-3.1-3.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    "Phone Repair": <><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></>,
    Electrical: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z" />,
    Plumbing: <path d="M12 22a7 7 0 0 0 7-7c0-3.5-4.5-9-6.1-11a1.2 1.2 0 0 0-1.8 0C9.5 6 5 11.5 5 15a7 7 0 0 0 7 7Z" />,
    "Car Mechanic": <><path d="m5 17-1 3v1h16v-1l-1-3"/><path d="m5 17 1.5-6h11L19 17"/><path d="M7 11l1.5-4h7L17 11"/><path d="M4 17h16M7 20h.01M17 20h.01"/></>,
    "Appliance Repair": <><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14M15 6v1M15 14v2"/></>,
    Carpentry: <><path d="m14 6 4 4"/><path d="m17 3 4 4-3 3-4-4 3-3Z"/><path d="m3 21 10-10"/><path d="m5 19 2 2"/></>,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="service-mark">{icons[name]}</svg>;
}

function Icon({ name }: { name: "arrow" | "down" | "star" | "pin" | "search" | "chevronLeft" | "chevronRight" | "plus" | "info" | "tools" | "compare" }) {
  const paths = {
    arrow: <path d="M5 19 19 5M7 5h12v12" />,
    down: <path d="M12 4v16m0 0 7-7m-7 7-7-7" />,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    tools: <><path d="M14.8 6.2a5.1 5.1 0 0 0-6.6 6.6l-5 5a2 2 0 0 0 2.8 2.8l5-5a5.1 5.1 0 0 0 6.6-6.6l-3 3-2.8-2.8 3-3Z"/><path d="m17.2 14.8 3.1 3.1a1.8 1.8 0 0 1-2.5 2.5l-3.1-3.1"/></>,
    compare: <><path d="M4 7h15m0 0-4-4m4 4-4 4M20 17H5m0 0 4-4m-4 4 4 4"/></>,
  };
  return <svg className="ui-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function Home() {
  const [open, setOpen] = useState<string>("Phone Repair");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Malawi");
  const [idx, setIdx] = useState<Record<string, number>>({});
  const myPhone = "0881417950";

  const services = [
    { name: "Phone Repair", techs: [
      { name: "Davie Jonah", area: "Blantyre, Limbe", rating: "5.0", phone: "0888771254", desc: "Screen, Battery, Charging Port, Software / Unlock" },
      { name: "Victor Willy", area: "Blantyre, Limbe", rating: "4.9", phone: "0880992554", desc: "Screen, Battery, Charging Port, Software" },
      { name: "Rhodrick Benjamin", area: "Blantyre, Limbe", rating: "4.8", phone: "0882060741", desc: "Screen, Battery, Software, Unlock" },
      { name: "Mike Mitambo", area: "Blantyre, Limbe", rating: "4.6", phone: "0991234568", desc: "Screen, Software, Unlock" },
    ]},
    { name: "Electrical", techs: [
      { name: "Joseph Kaunda", area: "Blantyre, Soche", rating: "4.9", phone: "0881112233", desc: "House Wiring, Fittings, Power Backup" },
      { name: "Blessings Mvula", area: "Lilongwe, Area 47", rating: "4.7", phone: "0992223344", desc: "Wiring, Sockets, Lights, DB Board" },
      { name: "Sarah Mphatso", area: "Ntcheu, Ntcheu Boma", rating: "4.6", phone: "0992233447", desc: "Wiring, Lights, Sockets" },
    ]},
    { name: "Plumbing", techs: [
      { name: "Moses Nyirenda", area: "Blantyre, Naperi", rating: "4.8", phone: "0887778899", desc: "Leaking Pipes, Taps, Toilets, Tanks" },
      { name: "Ruth Mphande", area: "Lilongwe, Area 3", rating: "4.7", phone: "0998889900", desc: "Bathroom, Kitchen, Water Tanks" },
      { name: "Mercy Zgambo", area: "Kasungu, Kasungu Town", rating: "4.9", phone: "0998899013", desc: "Installation, Leaks, Tanks" },
    ]},
    { name: "Car Mechanic", techs: [
      { name: "Shakil Latif", area: "Blantyre, Limbe", rating: "4.9", phone: "0885996666", desc: "Engine, Brakes, Service, Suspension" },
      { name: "Kelvin Chisale", area: "Lilongwe, Biwi", rating: "4.7", phone: "0994455667", desc: "Diagnostics, Engine, Gearbox" },
      { name: "Hope Nkhoma", area: "Kasungu, Kasungu Town", rating: "4.9", phone: "0994455670", desc: "Diagnostics, Service, Brakes" },
    ]},
    { name: "Appliance Repair", techs: [
      { name: "Felix Mvula", area: "Blantyre, Manja", rating: "4.7", phone: "0889900112", desc: "Fridge, Freezer, Washing Machine" },
      { name: "Esther Mvula", area: "Ntcheu, Ntcheu Boma", rating: "4.9", phone: "0990011226", desc: "Fridge, Cooker, TV" },
    ]},
    { name: "Carpentry", techs: [
      { name: "Stanley Mkandawire", area: "Blantyre, Chilomoni", rating: "4.8", phone: "0885566779", desc: "Doors, Tables, Chairs, Wardrobes" },
      { name: "Hope Banda", area: "Kasungu, Kasungu Town", rating: "4.9", phone: "0996677893", desc: "Kitchen Cabinets, Tables, Beds" },
    ]},
  ];

  const q = search.toLowerCase().trim();
  const filteredServices = services.map((s) => {
    const techs = s.techs.filter((t) => {
      const matchQ = !q || s.name.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.area.toLowerCase().includes(q);
      const matchLoc = location === "All Malawi" || t.area.toLowerCase().includes(location.toLowerCase());
      return matchQ && matchLoc;
    });
    return { ...s, techs };
  }).filter((s) => s.techs.length > 0);

  const active = filteredServices.find((s) => s.name === open) || filteredServices[0];
  const current = active ? Math.min(idx[active.name] || 0, active.techs.length - 1) : 0;
  const t = active?.techs[current];
  const isSearching = q !== "" || location !== "All Malawi";
  const go = (dir: number) => {
    if (!active) return;
    setIdx((p) => ({ ...p, [active.name]: (((p[active.name] || 0) + dir) % active.techs.length + active.techs.length) % active.techs.length }));
  };

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="FixIt Malawi home"><span className="brand-mark"><ServiceMark /></span><span>FixIt <b>Malawi</b></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a><a href="#why-fixit">Why FixIt</a><a href="#how-it-works">How it works</a><a href="#faq">FAQs</a>
        </nav>
        <a className="button button-dark nav-cta" href="#join-provider">List your service <Icon name="arrow" /></a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation"><a href="#services">Find a service</a><a href="#why-fixit">Why FixIt</a><a href="#how-it-works">How it works</a><a href="#faq">FAQs</a><a href="#join-provider">Join as a provider</a></nav>
        </details>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot"></span> MALAWI-WIDE SERVICE DIRECTORY</p>
          <h1><span className="hero-title-line">Find the right hands</span><em className="hero-title-line">for the job.</em></h1>
          <p className="hero-description">From a broken phone to a leaking tap, find local service providers and contact them directly.</p>
          <div className="hero-actions"><a className="button button-orange" href="#services">Explore services <Icon name="down" /></a><a className="text-link" href="#how-it-works">See how it works <Icon name="arrow" /></a></div>
          <form className="hero-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <label className="search-field"><span>What do you need?</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try plumbing or phone repair" /></label>
            <label className="search-field district-field"><span>Your district</span><select value={location} onChange={(event) => setLocation(event.target.value)}>{DISTRICTS.map((district) => <option key={district} value={district}>{district}</option>)}</select></label>
            <button className="search-submit" type="submit"><span>Search</span><Icon name="search" /></button>
          </form>
          {isSearching && <p className="search-status" aria-live="polite">Showing {filteredServices.reduce((count, service) => count + service.techs.length, 0)} providers{search && <> for <b>{search}</b></>} in <b>{location}</b>. <button type="button" onClick={() => { setSearch(""); setLocation("All Malawi"); }}>Clear filters</button></p>}
          <div className="hero-footnote"><span><b>28</b> districts to explore</span><i></i><span>Call or WhatsApp providers directly</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1721332150382-d4114ee27eff?auto=format&fit=crop&w=1500&q=85" alt="A person working on a laptop with a pen" fetchPriority="high" />
            <div className="image-caption"><span className="caption-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m12 3 1.7 6.1L20 11l-6.3 1.9L12 19l-1.7-6.1L4 11l6.3-1.9L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" fill="currentColor"/></svg></span><span><b>Good work starts with the right person.</b><small>Find help for the jobs that keep life moving.</small></span></div>
          </div>
          <div className="hero-stamp" aria-hidden="true"><span>FIXIT</span><b>MW</b></div>
        </div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading-row"><div><p className="eyebrow">FIND YOUR SPECIALIST</p><h2>What needs fixing?</h2><p className="section-intro">Choose a service to browse providers and the work they do.</p></div><div className="section-index"><span>01</span><i></i><span>06</span></div></div>
        {filteredServices.length ? <>
          <div className="service-grid" role="group" aria-label="Choose a service">
            {filteredServices.map((service) => <button key={service.name} className={active?.name === service.name ? "service-tile is-active" : "service-tile"} aria-pressed={active?.name === service.name} onClick={() => { setOpen(service.name); setIdx((previous) => ({ ...previous, [service.name]: 0 })); }}>
              <span className="service-tile-top"><span className="service-icon"><ServiceIcon name={service.name} /></span><span className="tile-arrow"><Icon name="arrow" /></span></span><span className="service-tile-name">{service.name}</span><span className="service-tile-count">{service.techs.length} listed providers</span>
            </button>)}
          </div>
          {active && t && <section className="provider-panel" aria-live="polite" aria-label={active.name + " providers"}>
            <div className="provider-panel-head"><div><p className="eyebrow">A PROVIDER TO START WITH</p><span className="provider-category">{active.name}</span></div><span className="provider-count">{current + 1} <i>/</i> {active.techs.length}</span></div>
            <div key={active.name + "-" + current} className="provider-card">
              <div className="provider-monogram" aria-hidden="true">{t.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
              <div className="provider-details"><div className="provider-title-row"><h3>{t.name}</h3><span className="rating-chip"><Icon name="star" /> {t.rating} <small>/ 5 listed rating</small></span></div>
                <p className="provider-area"><Icon name="pin" /> {t.area}</p><p className="provider-description">{t.desc}</p>
                <div className="provider-actions"><a className="button button-dark" href={"tel:+265" + t.phone.slice(1)}>Call provider <Icon name="arrow" /></a><a className="button button-whatsapp" href={"https://wa.me/265" + t.phone.slice(1) + "?text=" + encodeURIComponent("Hi " + t.name + ", I found you on FixIt Malawi. I need " + active.name + " in " + t.area + ".")} target="_blank" rel="noreferrer">WhatsApp <Icon name="arrow" /></a></div>
              </div>
              <div className="provider-controls"><button type="button" aria-label="Previous provider" onClick={() => go(-1)}><Icon name="chevronLeft" /></button><button type="button" aria-label="Next provider" onClick={() => go(1)}><Icon name="chevronRight" /></button></div>
            </div>
            <div className="provider-pager" aria-label="Select a provider">{active.techs.map((person, index) => <button key={person.phone} type="button" className={index === current ? "pager-name is-current" : "pager-name"} aria-pressed={index === current} onClick={() => setIdx((previous) => ({ ...previous, [active.name]: index }))}>{person.name}</button>)}</div>
          </section>}
        </> : <div className="empty-state"><span className="empty-mark"><Icon name="search" /></span><h3>No providers match those filters yet.</h3><p>Try another service or district, or clear your search to see all listings.</p><button className="button button-dark" type="button" onClick={() => { setSearch(""); setLocation("All Malawi"); }}>Clear search</button></div>}
      </section>

      <section className="why-section" id="why-fixit"><div className="why-inner section-wrap">
        <div className="why-copy"><p className="eyebrow eyebrow-light">WHY FIXIT MALAWI</p><h2>Local skills.<br /><em>Easier to find.</em></h2><p>FixIt Malawi brings everyday repair services together in one place. Search by service and district, compare provider details, then choose who to contact.</p><a className="light-link" href="#services">Browse the directory <Icon name="arrow" /></a></div>
        <div className="why-points"><article><span className="point-number">01</span><div><h3>Search by district</h3><p>Explore listings across Malawi's 28 districts.</p></div></article><article><span className="point-number">02</span><div><h3>Compare at your pace</h3><p>Review provider areas and listed services before you reach out.</p></div></article><article><span className="point-number">03</span><div><h3>Contact directly</h3><p>Speak with providers by phone or WhatsApp to agree the details.</p></div></article></div>
      </div></section>

      <section className="process-section section-wrap" id="how-it-works">
        <div className="section-heading-row"><div><p className="eyebrow">A SIMPLE WAY TO GET STARTED</p><h2>From search to solution.</h2></div><p className="section-intro process-intro">You choose the provider and arrange the work directly with them.</p></div>
        <div className="process-grid"><article><span className="process-no">01</span><span className="process-symbol"><Icon name="search" /></span><h3>Find a service</h3><p>Choose the work you need and select your district.</p></article><article><span className="process-no">02</span><span className="process-symbol"><Icon name="compare" /></span><h3>Review providers</h3><p>Browse provider details, service areas and contact options.</p></article><article><span className="process-no">03</span><span className="process-symbol"><Icon name="arrow" /></span><h3>Get in touch</h3><p>Call or WhatsApp to discuss the job, timing and price.</p></article></div>
      </section>

      <section className="join-section" id="join-provider"><div className="join-inner section-wrap">
        <div><p className="eyebrow">FOR MALAWI'S SERVICE PROFESSIONALS</p><h2>Good at what you do?<br /><em>Let people find you.</em></h2></div>
        <div className="join-copy"><p>Contact the FixIt Malawi owner to ask about joining the service directory.</p><div className="join-actions"><a className="button button-dark" href={"tel:+265" + myPhone.slice(1)}>Call the owner <Icon name="arrow" /></a><a className="button button-outline" href={"https://wa.me/265" + myPhone.slice(1) + "?text=" + encodeURIComponent("Hi FixIt Malawi, I am a service provider and would like to join the directory.")} target="_blank" rel="noreferrer">WhatsApp <Icon name="arrow" /></a><a className="button button-outline" href="mailto:dajohjonahdavie@gmail.com?subject=Join%20FixIt%20Malawi%20as%20a%20provider">Email the owner <Icon name="arrow" /></a></div><p className="owner-email">dajohjonahdavie@gmail.com</p></div>
      </div></section>

      <section className="feedback-section section-wrap"><div className="feedback-copy"><p className="eyebrow">CUSTOMER FEEDBACK</p><h2>Your experience matters.</h2><p>Had a problem with a provider? Tell the FixIt Malawi owner what happened, including the provider's name and your district. Your message will be reviewed privately.</p></div><div className="feedback-actions"><a className="button button-dark" href={"https://wa.me/265" + myPhone.slice(1) + "?text=" + encodeURIComponent("Hi FixIt Malawi, I would like to report a problem with a service provider. Provider name: ___. District: ___. What happened: ___.")} target="_blank" rel="noreferrer">Send feedback on WhatsApp <Icon name="arrow" /></a><a className="text-link" href="mailto:dajohjonahdavie@gmail.com?subject=FixIt%20Malawi%20customer%20feedback">Email the owner <Icon name="arrow" /></a></div></section>

      <section className="faq-section section-wrap" id="faq"><div className="faq-heading"><p className="eyebrow">GOOD TO KNOW</p><h2>Frequently asked<br /><em>questions.</em></h2><p>Quick answers before you get started.</p></div><div className="faq-list">
        <details><summary>How do I book a service?<span><Icon name="plus" /></span></summary><p>Call or WhatsApp a provider from their listing. Discuss the job, price and timing directly before agreeing to the work.</p></details>
        <details><summary>Does FixIt Malawi employ providers?<span><Icon name="plus" /></span></summary><p>No. FixIt Malawi is a directory that connects customers with independent providers. You and the provider agree on the work and price together.</p></details>
        <details><summary>What if I have a problem with a provider?<span><Icon name="plus" /></span></summary><p>Use the WhatsApp or email feedback links above. Include the provider's name, your district and a clear description. Your message goes to the website owner for review.</p></details>
        <details><summary>Does the website store my search or feedback?<span><Icon name="plus" /></span></summary><p>Search filters stay in your browser. Feedback is sent using WhatsApp or email, where your message is handled by that service. The site does not currently have accounts or an online booking form.</p></details>
      </div></section>

      <section className="privacy-bar section-wrap" id="privacy"><span className="privacy-icon"><Icon name="info" /></span><p><b>Privacy in brief.</b> Searching does not require an account. If you contact a provider or send feedback, your message and contact details are shared through the service you choose. Questions? <a href="mailto:dajohjonahdavie@gmail.com">Contact the owner.</a></p></section>

      <footer className="site-footer"><div className="footer-main section-wrap">
        <a className="brand brand-footer" href="#" aria-label="FixIt Malawi home"><span className="brand-mark"><ServiceMark /></span><span>FixIt <b>Malawi</b></span></a><p>Local services, easier to find.</p>
        <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#why-fixit">Why FixIt</a><a href="#how-it-works">How it works</a><a href="#faq">FAQs</a><a href="#privacy">Privacy</a></nav>
        <div className="footer-contact"><a href={"tel:+265" + myPhone.slice(1)}>+265 881 417 950</a><a href="mailto:dajohjonahdavie@gmail.com">dajohjonahdavie@gmail.com</a></div>
      </div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} FixIt Malawi</span><span>Independent providers. Direct contact.</span></div></footer>
    </main>
  );
}
