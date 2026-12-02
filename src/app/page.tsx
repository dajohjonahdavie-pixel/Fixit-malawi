"use client";
import { useState } from "react";

const DISTRICTS = ["All Malawi","Blantyre","Lilongwe","Mzuzu","Zomba","Karonga","Mangochi","Salima","Dedza","Thyolo","Chikwawa","Mzimba","Kasungu","Mchinji","Ntcheu","Balaka","Machinga","Phalombe","Mulanje","Chiradzulu","Nsanje","Chitipa","Rumphi","Nkhata Bay","Nkhotakota","Dowa","Ntchisi","Mwanza","Neno"];
const DARK = "#0A0F1E";
const DARK2 = "#141C33";
const GOLD = "#F59E0B";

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
      { name: "Chifundo Banda", area: "Lilongwe, Area 18", rating: "4.8", phone: "0999123456", desc: "Screen, Battery, Software, Water Damage" },
      { name: "Mphatso Phiri", area: "Mzuzu, Chibavi", rating: "4.7", phone: "0882345678", desc: "iPhone, Samsung, Tecno, Infinix - Screen & Battery" },
      { name: "Grace Mussa", area: "Zomba, Namihema", rating: "4.9", phone: "0993456789", desc: "Charging Port, Software, Unlock, Battery" },
      { name: "Yamikani Nkhoma", area: "Mangochi, Mangochi Town", rating: "4.6", phone: "0884567890", desc: "Screen, Battery, Software" },
      { name: "Tadala Chirwa", area: "Karonga, Karonga Town", rating: "4.8", phone: "0995678901", desc: "All phones - Screen, Battery, Charging Port" },
      { name: "Blessings Kasiya", area: "Salima, Salima Town", rating: "4.7", phone: "0886789012", desc: "Screen, Battery, Software" },
      { name: "Chimwemwe Mphande", area: "Dedza, Dedza Boma", rating: "4.6", phone: "0997890123", desc: "Screen, Charging Port, Unlock" },
      { name: "Madalitso Chisale", area: "Thyolo, Thyolo Boma", rating: "4.8", phone: "0888901234", desc: "Battery, Screen, Water Damage" },
      { name: "Fatsani Ngoma", area: "Chikwawa, Ngabu", rating: "4.7", phone: "0999012345", desc: "Screen, Battery, Software" },
      { name: "Wongani Mvula", area: "Mzimba, Mzimba Boma", rating: "4.9", phone: "0880123456", desc: "All phones - Screen, Battery, Charging Port" },
      { name: "Thokozani Banda", area: "Kasungu, Kasungu Town", rating: "4.6", phone: "0991234568", desc: "Screen, Software, Unlock" },
    ]},
    { name: "Electrical", techs: [
      { name: "Joseph Kaunda", area: "Blantyre, Soche", rating: "4.9", phone: "0881112233", desc: "House Wiring, Fittings, Power Backup" },
      { name: "Blessings Mvula", area: "Lilongwe, Area 47", rating: "4.7", phone: "0992223344", desc: "Wiring, Sockets, Lights, DB Board" },
      { name: "Peter Gondwe", area: "Mzuzu, Mzuzu City", rating: "4.8", phone: "0883334455", desc: "House Wiring, Solar Installation" },
      { name: "Aisha Patel", area: "Zomba, Mulunguzi", rating: "4.6", phone: "0994445566", desc: "Electrical Repair, Installation" },
      { name: "Daniel Chikondi", area: "Thyolo, Thyolo Boma", rating: "4.7", phone: "0885556677", desc: "Wiring, Fittings, Generator" },
      { name: "Esther Kumwenda", area: "Salima, Salima Town", rating: "4.9", phone: "0996667788", desc: "House Wiring, Solar, Lights" },
      { name: "Moses Chiwale", area: "Mangochi, Monkey Bay", rating: "4.6", phone: "0887778890", desc: "Wiring, Solar, Fittings" },
      { name: "Ruth Kamanga", area: "Karonga, Chilumba", rating: "4.8", phone: "0998889901", desc: "House Wiring, Repair" },
      { name: "Isaac Mbewe", area: "Dedza, Golomoti", rating: "4.5", phone: "0889990012", desc: "Wiring, DB Board, Lights" },
      { name: "Chifundo Zgambo", area: "Mzimba, Ekwendeni", rating: "4.7", phone: "0990001123", desc: "Solar, Wiring, Installation" },
      { name: "Gift Nkhoma", area: "Kasungu, Kasungu Town", rating: "4.8", phone: "0881122336", desc: "House Wiring, Fittings" },
      { name: "Sarah Mphatso", area: "Ntcheu, Ntcheu Boma", rating: "4.6", phone: "0992233447", desc: "Wiring, Lights, Sockets" },
    ]},
    { name: "Plumbing", techs: [
      { name: "Moses Nyirenda", area: "Blantyre, Naperi", rating: "4.8", phone: "0887778899", desc: "Leaking Pipes, Taps, Toilets, Tanks" },
      { name: "Ruth Mphande", area: "Lilongwe, Area 3", rating: "4.7", phone: "0998889900", desc: "Bathroom, Kitchen, Water Tanks" },
      { name: "Isaac Tembo", area: "Mzuzu, Chiputula", rating: "4.6", phone: "0889990011", desc: "Pipes, Geyser, Toilet Repair" },
      { name: "Chimwemwe Zulu", area: "Zomba, Chingale", rating: "4.9", phone: "0990001122", desc: "Leaks, Installation, Drainage" },
      { name: "Samuel Mbewe", area: "Dedza, Dedza Boma", rating: "4.5", phone: "0881122334", desc: "Plumbing Installation, Repair" },
      { name: "Fatsani Kamanga", area: "Chikwawa, Ngabu", rating: "4.8", phone: "0992233445", desc: "Taps, Pipes, Tanks, Toilets" },
      { name: "Patrick Phiri", area: "Mangochi, Mangochi Town", rating: "4.7", phone: "0883344558", desc: "Pipes, Tanks, Toilets" },
      { name: "Grace Chisale", area: "Karonga, Karonga Town", rating: "4.6", phone: "0994455669", desc: "Leaks, Bathroom, Kitchen" },
      { name: "Daniel Mvula", area: "Salima, Senga Bay", rating: "4.8", phone: "0885566780", desc: "Taps, Pipes, Tanks" },
      { name: "Esther Banda", area: "Mzimba, Mzimba Boma", rating: "4.7", phone: "0996677891", desc: "Plumbing, Drainage" },
      { name: "Kelvin Mhango", area: "Thyolo, Luchenza", rating: "4.6", phone: "0887788902", desc: "Toilets, Pipes, Tanks" },
      { name: "Mercy Zgambo", area: "Kasungu, Kasungu Town", rating: "4.9", phone: "0998899013", desc: "Installation, Leaks, Tanks" },
    ]},
    { name: "Car Mechanic", techs: [
      { name: "Bright Msiska", area: "Blantyre, Chichiri", rating: "4.9", phone: "0883344556", desc: "Engine, Brakes, Service, Suspension" },
      { name: "Kelvin Chisale", area: "Lilongwe, Biwi", rating: "4.7", phone: "0994455667", desc: "Diagnostics, Engine, Gearbox" },
      { name: "Patrick Mhango", area: "Mzuzu, Katoto", rating: "4.8", phone: "0885566778", desc: "Service, Brakes, Clutch" },
      { name: "Limbani Kachere", area: "Zomba, Mponda", rating: "4.6", phone: "0996677889", desc: "Engine Repair, Service" },
      { name: "Wongani Banda", area: "Mangochi, Monkey Bay", rating: "4.7", phone: "0887788990", desc: "Car Service, Tyres, Brakes" },
      { name: "Dalitso Moyo", area: "Karonga, Chilumba", rating: "4.8", phone: "0998899001", desc: "Diagnostics, Engine, Electrical" },
      { name: "Felix Chirwa", area: "Salima, Salima Town", rating: "4.6", phone: "0889900114", desc: "Service, Brakes, Engine" },
      { name: "Mphatso Mvula", area: "Dedza, Dedza Boma", rating: "4.7", phone: "0990011225", desc: "Engine, Gearbox, Service" },
      { name: "Chimwemwe Banda", area: "Thyolo, Thyolo Boma", rating: "4.8", phone: "0881122337", desc: "Brakes, Service, Suspension" },
      { name: "Gift Chikondi", area: "Chikwawa, Chikwawa Boma", rating: "4.5", phone: "0992233448", desc: "Engine, Diagnostics" },
      { name: "Joseph Mphande", area: "Mzimba, Ekwendeni", rating: "4.7", phone: "0883344559", desc: "Service, Engine, Clutch" },
      { name: "Hope Nkhoma", area: "Kasungu, Kasungu Town", rating: "4.9", phone: "0994455670", desc: "Diagnostics, Service, Brakes" },
    ]},
    { name: "Appliance Repair", techs: [
      { name: "Felix Mvula", area: "Blantyre, Manja", rating: "4.7", phone: "0889900112", desc: "Fridge, Freezer, Washing Machine" },
      { name: "Mercy Nkhoma", area: "Lilongwe, Area 25", rating: "4.8", phone: "0990011223", desc: "Fridge, Cooker, TV Repair" },
      { name: "George Phiri", area: "Mzuzu, Zolozolo", rating: "4.6", phone: "0881122335", desc: "Fridge, Microwave, Fan" },
      { name: "Hope Chiwanda", area: "Zomba, Thondwe", rating: "4.9", phone: "0992233446", desc: "Fridge, Washing Machine, Cooker" },
      { name: "Gift Malunga", area: "Thyolo, Luchenza", rating: "4.5", phone: "0883344557", desc: "TV, Fridge, Sound System" },
      { name: "Thandiwe Mzimu", area: "Salima, Senga Bay", rating: "4.8", phone: "0994455668", desc: "Fridge, Freezer, Washing Machine" },
      { name: "Blessings Chirwa", area: "Mangochi, Mangochi Town", rating: "4.7", phone: "0885566770", desc: "Fridge, TV, Cooker" },
      { name: "Chifundo Mbewe", area: "Karonga, Karonga Town", rating: "4.6", phone: "0996677881", desc: "Fridge, Washing Machine" },
      { name: "Peter Banda", area: "Dedza, Dedza Boma", rating: "4.8", phone: "0887788992", desc: "Fridge, Freezer, Fan" },
      { name: "Ruth Chikondi", area: "Mzimba, Mzimba Boma", rating: "4.7", phone: "0998899003", desc: "TV, Fridge, Cooker" },
      { name: "Samuel Phiri", area: "Kasungu, Kasungu Town", rating: "4.6", phone: "0889900115", desc: "Fridge, Washing Machine, Microwave" },
      { name: "Esther Mvula", area: "Ntcheu, Ntcheu Boma", rating: "4.9", phone: "0990011226", desc: "Fridge, Cooker, TV" },
    ]},
    { name: "Carpentry", techs: [
      { name: "Stanley Mkandawire", area: "Blantyre, Chilomoni", rating: "4.8", phone: "0885566779", desc: "Doors, Tables, Chairs, Wardrobes" },
      { name: "Emmanuel Kalua", area: "Lilongwe, Kawale", rating: "4.7", phone: "0996677880", desc: "Furniture, Roofing, Doors" },
      { name: "James Zgambo", area: "Mzuzu, Ekwendeni", rating: "4.9", phone: "0887788991", desc: "Tables, Beds, Wardrobes" },
      { name: "Lucy Mbewe", area: "Zomba, Domasi", rating: "4.6", phone: "0998899002", desc: "Furniture Repair, Kitchen Cabinets" },
      { name: "Victor Chiwale", area: "Dedza, Golomoti", rating: "4.7", phone: "0889900113", desc: "Doors, Windows, Furniture" },
      { name: "Zione Mphatso", area: "Chikwawa, Chikwawa Boma", rating: "4.8", phone: "0990011224", desc: "Beds, Tables, Wardrobes, Doors" },
      { name: "Moses Banda", area: "Mangochi, Monkey Bay", rating: "4.6", phone: "0881122338", desc: "Tables, Chairs, Beds" },
      { name: "Grace Phiri", area: "Karonga, Chilumba", rating: "4.7", phone: "0992233449", desc: "Wardrobes, Doors, Tables" },
      { name: "Daniel Mphande", area: "Salima, Salima Town", rating: "4.8", phone: "0883344560", desc: "Furniture, Doors, Roofing" },
      { name: "Chimwemwe Kalua", area: "Mzimba, Mzimba Boma", rating: "4.7", phone: "0994455671", desc: "Beds, Tables, Wardrobes" },
      { name: "Peter Mvula", area: "Thyolo, Thyolo Boma", rating: "4.6", phone: "0885566782", desc: "Doors, Windows, Furniture" },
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
    <main style={{ fontFamily: "Arial, sans-serif", background: DARK, color: "white", minHeight: "100vh", margin: 0 }}>
      <header style={{ background: DARK, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1E293B", maxWidth: 1200, margin: "0 auto" }}>
        <strong style={{ fontSize: 22, color: "white" }}>FixIt Malawi</strong>
        <div style={{ display: "flex", gap: 16, fontSize: 14, alignItems: "center" }}>
          <span>Find Technicians</span><span>How it works</span>
          <span style={{ background: GOLD, color: DARK, padding: "8px 14px", borderRadius: 10, fontWeight: "bold" }}>Join as Technician</span>
        </div>
      </header>

      <div style={{ background: `linear-gradient(135deg, ${DARK}, ${DARK2})`, color: "white", padding: "50px 20px", textAlign: "center", borderBottom: `1px solid #1E293B` }}>
        <h1 style={{ fontSize: 38, margin: 0 }}>Find a Trusted Technician in Malawi</h1>
        <p style={{ opacity: 0.85, fontSize: 16 }}>Connect with verified plumbers, electricians, mechanics and phone repair experts near you.</p>
        <div style={{ background: "white", maxWidth: 700, margin: "22px auto", padding: 6, borderRadius: 14, display: "flex", gap: 6, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search: Phone Repair, Davie, Screen, Fridge..." style={{ flex: 2, border: "none", outline: "none", padding: 12, color: "#111", fontSize: 15, background: "white" }} />
          <select value={location} onChange={(e) => setLocation(e.target.value)} style={{ flex: 1, border: "none", outline: "none", padding: 12, color: "#111", fontSize: 15, background: "white", cursor: "pointer" }}>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button style={{ background: GOLD, color: DARK, border: "none", padding: "12px 20px", borderRadius: 10, fontWeight: "bold", cursor: "pointer" }}>Search</button>
        </div>
        {isSearching && <p style={{ fontSize: 14 }}>Showing results {search && <>for: <b>{search}</b> </>}in: <b>{location}</b> - <span onClick={() => { setSearch(""); setLocation("All Malawi"); }} style={{ textDecoration: "underline", cursor: "pointer" }}>Clear search</span></p>}
        {!isSearching && <p style={{ fontSize: 13, opacity: 0.8 }}>Choose your district above - 28 districts</p>}
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 20 }}>
        <h2 style={{ fontSize: 28, marginBottom: 4 }}>{isSearching ? "Search Results" : "Popular Services"}</h2>
        <p style={{ color: "#94A3B8", marginTop: 0 }}>FixIt Malawi is for all services. Tap a service below, then swipe technicians one at a time.</p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
          {filteredServices.map((s) => (
            <button key={s.name} onClick={() => { setOpen(s.name); setIdx((p) => ({ ...p, [s.name]: 0 })); }} style={{ flex: 1, minWidth: 140, background: open === s.name ? GOLD : DARK2, color: open === s.name ? DARK : "white", border: open === s.name ? `2px solid ${GOLD}` : "1px solid #334155", padding: "14px 10px", borderRadius: 14, cursor: "pointer" }}>
              <b style={{ fontSize: 16, display: "block" }}>{s.name}</b>
              <span style={{ fontSize: 12, opacity: 0.9 }}>{s.techs.length} Technicians</span>
            </button>
          ))}
        </div>

        {filteredServices.length === 0 && <p style={{ background: DARK2, padding: 20, borderRadius: 12, marginTop: 16 }}>No technician found for "{search}" in "{location}". Try another district or clear search.</p>}

        {active && t && (
          <div style={{ marginTop: 16, background: `linear-gradient(135deg, ${DARK2}, #1E293B)`, border: `1px solid #334155`, borderRadius: 20, padding: 24, color: "white", display: "flex", gap: 24, alignItems: "center" }}>
            <div style={{ width: 90, height: 90, borderRadius: "50%", background: GOLD, color: DARK, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: "bold", flexShrink: 0 }}>{t.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <h3 style={{ margin: 0, fontSize: 28 }}>{t.name}</h3>
                <span style={{ background: GOLD, color: DARK, padding: "4px 10px", borderRadius: 20, fontSize: 13, fontWeight: "bold" }}>⭐ {t.rating} / 5</span>
                <span style={{ background: "rgba(255,255,255,0.15)", padding: "4px 10px", borderRadius: 20, fontSize: 13 }}>{active.name}</span>
              </div>
              <p style={{ margin: "8px 0 0", fontSize: 16, color: "#CBD5E1" }}>📍 {t.area}</p>
              <p style={{ margin: "10px 0", fontSize: 15, background: "rgba(255,255,255,0.1)", padding: "10px 12px", borderRadius: 10, display: "inline-block" }}>{t.desc}</p>
              <p style={{ margin: "6px 0 14px", fontSize: 15 }}>📞 {t.phone}</p>
              <div style={{ display: "flex", gap: 10 }}>
                <a href={`tel:+265${t.phone.slice(1)}`} style={{ background: "white", color: DARK, padding: "12px 24px", borderRadius: 10, textDecoration: "none", fontWeight: "bold" }}>Call Now</a>
                <a href={`https://wa.me/265${t.phone.slice(1)}?text=${encodeURIComponent(`Hi ${t.name}, I found you on FixIt Malawi. I need ${active.name} in ${t.area}.`)}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "12px 24px", borderRadius: 10, textDecoration: "none", fontWeight: "bold" }}>WhatsApp</a>
              </div>
            </div>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <b style={{ fontSize: 14 }}>{current + 1} of {active.techs.length}</b>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button onClick={() => go(-1)} style={{ background: "white", color: DARK, border: "none", width: 44, height: 44, borderRadius: "50%", cursor: "pointer", fontSize: 18, fontWeight: "bold" }}>◀</button>
                <button onClick={() => go(1)} style={{ background: GOLD, color: DARK, border: "none", width: 44, height: 44, borderRadius: "50%", cursor: "pointer", fontSize: 18, fontWeight: "bold" }}>▶</button>
              </div>
              <p style={{ fontSize: 12, marginTop: 8, opacity: 0.8 }}>Tap ▶ for next<br />technician</p>
            </div>
          </div>
        )}

        {active && (
          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
            {active.techs.map((person, i) => (
              <span key={person.phone} onClick={() => setIdx((p) => ({ ...p, [active.name]: i }))} style={{ padding: "6px 10px", borderRadius: 20, background: i === current ? GOLD : DARK2, color: i === current ? DARK : "white", fontSize: 12, cursor: "pointer", border: "1px solid #334155" }}>{person.name.split(" ")[0]}</span>
            ))}
          </div>
        )}

        <h2 style={{ marginTop: 32, fontSize: 26 }}>How It Works</h2>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1, background: DARK2, padding: 18, borderRadius: 16, border: "1px solid #334155" }}><b style={{ fontSize: 17 }}>1. Search</b><p style={{ color: "#94A3B8", fontSize: 14 }}>Choose your district, find a technician near you</p></div>
          <div style={{ flex: 1, background: DARK2, padding: 18, borderRadius: 16, border: "1px solid #334155" }}><b style={{ fontSize: 17 }}>2. Compare</b><p style={{ color: "#94A3B8", fontSize: 14 }}>Swipe one by one, check ratings</p></div>
          <div style={{ flex: 1, background: DARK2, padding: 18, borderRadius: 16, border: "1px solid #334155" }}><b style={{ fontSize: 17 }}>3. Contact</b><p style={{ color: "#94A3B8", fontSize: 14 }}>Call or WhatsApp directly</p></div>
        </div>

        <div style={{ background: DARK2, border: "1px solid #334155", color: "white", padding: 16, borderRadius: 14, textAlign: "center", marginTop: 26 }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>Are you a technician?</h3>
          <p style={{ margin: "6px 0", fontSize: 14, color: "#CBD5E1" }}>Join FixIt Malawi and get more customers. Call / WhatsApp: <b>{myPhone}</b></p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <a href={`tel:+265881417950`} style={{ background: "white", color: DARK, padding: "8px 16px", borderRadius: 8, textDecoration: "none", fontWeight: "bold", fontSize: 14 }}>Call {myPhone}</a>
            <a href={`https://wa.me/265881417950?text=${encodeURIComponent("Hi FixIt Malawi, I want to join as a technician.")}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "8px 16px", borderRadius: 8, textDecoration: "none", fontWeight: "bold", fontSize: 14 }}>WhatsApp to Join</a>
          </div>
        </div>
      </div>

      {/* THE DARK BOX YOU LIKED - FOOTER */}
      <footer style={{ background: DARK, borderTop: "1px solid #1E293B", padding: "28px 20px", textAlign: "center", marginTop: 10 }}>
        <h3 style={{ margin: 0, fontSize: 20, color: "white" }}>FixIt Malawi - Blantyre</h3>
        <p style={{ margin: "10px 0 0", fontSize: 14, color: "#CBD5E1" }}>WhatsApp: +265 881417950 • Mon-Sat 7am - 6pm • Emergency: 24/7</p>
        <p style={{ margin: "10px 0 0", fontSize: 13, color: "#64748B" }}>© 2026 FixIt Malawi. Built in Blantyre.</p>
      </footer>
    </main>
  );
}