import React, { useMemo, useState } from 'react';
import {
  Search, MapPin, Heart, Plus, SlidersHorizontal, Map, List,
  Compass, Navigation, Clock3, Camera, User, ShoppingBag,
  ChevronRight, ChevronDown, X, Check, ArrowRight, Sparkles,
  CalendarDays, ShieldCheck, CreditCard, Store, Send, Trash2,
  PackageCheck, Circle
} from 'lucide-react';

const listingsSeed = [
  {
    id: 101,
    title: 'Midtown Mid-Century & Heirloom Estate',
    type: 'Estate Sale',
    address: '2418 E 26th St',
    city: 'Tulsa',
    state: 'OK',
    distance: 3.4,
    date: 'Sat–Sun',
    hours: '8 AM–3 PM',
    preview: 'Fri Preview 5–7 PM',
    photos: 14,
    tags: ['Mid-Century', 'Vinyl', 'Pyrex', 'Tools'],
    description: 'Walnut credenzas, vintage Pyrex, brass lamps, 400+ vinyl LPs, and Craftsman garage tools.',
    featured: true,
    accent: 'estate',
    items: [
      { id: 'a', name: '1960s Walnut Credenza', price: 240, status: 'available' },
      { id: 'b', name: 'Vintage Pyrex Mixing Bowl Set', price: 45, status: 'available' }
    ]
  },
  {
    id: 102,
    title: 'Brookside Multi-Family Moving Sale',
    type: 'Garage Sale',
    address: '3812 S Peoria Ave',
    city: 'Tulsa',
    state: 'OK',
    distance: 4.8,
    date: 'Saturday',
    hours: '7:30 AM–1 PM',
    photos: 9,
    tags: ['Baby & Kids', 'Furniture', 'Patio'],
    description: 'UPPAbaby stroller, oak dining table, kids clothing, kitchen appliances, and patio loungers.',
    accent: 'garage',
    items: [
      { id: 'c', name: 'UPPAbaby Vista Stroller', price: 165, status: 'available' },
      { id: 'd', name: 'Oak Dining Table + 4 Chairs', price: 120, status: 'available' }
    ]
  },
  {
    id: 103,
    title: 'Collector Workshop & Antiques Liquidation',
    type: 'Estate Sale',
    address: '8915 S Yale Ave',
    city: 'Tulsa',
    state: 'OK',
    distance: 8.6,
    date: 'Fri–Sun',
    hours: '9 AM–4 PM',
    preview: 'Thu Walk-Through 4–6 PM',
    photos: 18,
    tags: ['Antiques', 'Workshop', 'Coins', 'Art'],
    description: 'Woodworking tools, Morgan dollars, antique clocks, Southwest pottery, and cast iron.',
    featured: true,
    accent: 'estate',
    items: [{ id: 'e', name: 'Delta 14" Band Saw', price: 290, status: 'available' }]
  },
  {
    id: 104,
    title: 'Broken Arrow Downsizing Yard Sale',
    type: 'Garage Sale',
    address: '1104 W Elm Pl',
    city: 'Broken Arrow',
    state: 'OK',
    distance: 14.2,
    date: 'Saturday',
    hours: '8 AM–2 PM',
    photos: 7,
    tags: ['Garden', 'Outdoor', 'Books'],
    description: 'Honda mower, ceramic planters, Weber grill, bookshelves, tents, and framed prints.',
    accent: 'garage',
    items: [{ id: 'f', name: 'Honda Lawn Mower', price: 140, status: 'available' }]
  },
  {
    id: 105,
    title: 'South Congress Audio & Gaming Sale',
    type: 'Garage Sale',
    address: '1403 S Congress Ave',
    city: 'Austin',
    state: 'TX',
    distance: 0,
    date: 'Sunday',
    hours: '9 AM–2 PM',
    photos: 11,
    tags: ['Audio', 'Gaming', 'Office'],
    description: 'Studio monitors, mechanical keyboards, retro consoles, and a Herman Miller chair.',
    accent: 'garage',
    items: [{ id: 'g', name: 'Herman Miller Task Chair', price: 350, status: 'available' }]
  },
  {
    id: 108,
    title: 'Green Country Live & Catalog Auction',
    type: 'Auction',
    address: '4120 S Sheridan Rd',
    city: 'Tulsa',
    state: 'OK',
    distance: 6.2,
    date: 'Saturday',
    hours: '10 AM–4 PM',
    preview: 'Fri Inspection 1–6 PM',
    photos: 24,
    tags: ['Auction', 'Jewelry', 'Sculpture', 'Tools'],
    description: 'Bronze sculptures, garden benches, mid-century lamps, estate jewelry, and shop equipment.',
    featured: true,
    accent: 'auction',
    items: [{ id: 'h', name: 'Victorian Garden Bench', price: 185, status: 'available' }]
  }
];

function Logo({ compact = false }) {
  return (
    <div className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <rect x="3" y="3" width="42" height="42" rx="13" fill="#163a2a" />
          <path d="M12 16h24M24 16v17" stroke="#f7f4e9" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M12 33c7 4 16-3 24 1" stroke="#70a97a" strokeWidth="2" strokeDasharray="2.5 2.5" />
          <circle cx="36" cy="34" r="2.5" fill="#e7c56b" />
        </svg>
      </div>
      {!compact && <span>Treasure<span>Trail</span></span>}
    </div>
  );
}

function SaleVisual({ sale }) {
  return (
    <div className={`sale-visual ${sale.accent}`}>
      <div className="visual-grid" />
      <div className="visual-top">
        <span><Sparkles size={12} /> {sale.type === 'Auction' ? 'Live & catalog preview' : 'Curated sale highlights'}</span>
        <span><Camera size={12} /> {sale.photos} photos</span>
      </div>
      <div className="visual-art">
        {sale.accent === 'auction' ? <ShoppingBag size={52} /> :
          sale.accent === 'estate' ? <PackageCheck size={52} /> : <Store size={52} />}
      </div>
      <div className="visual-tags">
        {sale.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
      </div>
    </div>
  );
}

function App() {
  const [view, setView] = useState('discover');
  const [displayMode, setDisplayMode] = useState('list');
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('OK');
  const [typeFilter, setTypeFilter] = useState('All');
  const [saved, setSaved] = useState(new Set([103]));
  const [selected, setSelected] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  const listings = useMemo(() => listingsSeed.filter(sale => {
    const matchesQuery = !query || `${sale.title} ${sale.city} ${sale.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchesState = stateFilter === 'All' || sale.state === stateFilter;
    const matchesType = typeFilter === 'All' || sale.type === typeFilter;
    return matchesQuery && matchesState && matchesType;
  }), [query, stateFilter, typeFilter]);

  const notify = message => {
    setToast(message);
    window.clearTimeout(window.__toast);
    window.__toast = window.setTimeout(() => setToast(''), 2600);
  };

  const toggleSaved = id => {
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      notify(next.has(id) ? 'Saved to your trail' : 'Removed from saved');
      return next;
    });
  };

  const reserveItem = item => {
    notify(`${item.name} reserved — seller confirmation pending`);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => setView('discover')}><Logo /></button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={view === 'discover' ? 'active' : ''} onClick={() => setView('discover')}><Compass size={17} /> Discover</button>
          <button className={view === 'saved' ? 'active' : ''} onClick={() => setView('saved')}><Heart size={17} /> Saved <b>{saved.size}</b></button>
          <button className={view === 'sell' ? 'active' : ''} onClick={() => setView('sell')}><Plus size={17} /> Sell</button>
        </nav>
        <button className="profile-button" onClick={() => setProfileOpen(true)} aria-label="Open profile">
          <span>R</span>
        </button>
      </header>

      {view === 'discover' && (
        <main>
          <section className="search-hero">
            <div className="hero-copy">
              <p className="eyebrow">Your neighborhood is full of finds</p>
              <h1>What are you looking for?</h1>
            </div>
            <div className="search-row">
              <label className="search-box">
                <Search size={19} />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “vinyl”, “tools”, or “mid-century”" />
              </label>
              <label className="location-box">
                <MapPin size={18} />
                <select value={stateFilter} onChange={e => setStateFilter(e.target.value)}>
                  <option value="All">All States</option>
                  {['OK','TX','CA','NY','FL','WA','CO','IL','GA'].map(s => <option key={s}>{s}</option>)}
                </select>
                <ChevronDown size={16} />
              </label>
              <button className="filter-button" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={18} /> Filters</button>
            </div>
          </section>

          <section className="category-bar">
            {['All','Garage Sale','Estate Sale','Auction'].map(type => (
              <button key={type} className={typeFilter === type ? 'active' : ''} onClick={() => setTypeFilter(type)}>
                {type === 'All' ? <><Compass size={15}/> Nearby</> : type === 'Garage Sale' ? <><Store size={15}/> Garage sales</> : type === 'Estate Sale' ? <><PackageCheck size={15}/> Estate sales</> : <><ShoppingBag size={15}/> Auctions</>}
              </button>
            ))}
          </section>

          <section className="results-header">
            <div>
              <h2>{stateFilter === 'All' ? 'Sales near you' : `Sales in ${stateFilter}`}</h2>
              <p>{listings.length} active trails in this area</p>
            </div>
            <div className="view-toggle" aria-label="Display mode">
              <button className={displayMode === 'list' ? 'active' : ''} onClick={() => setDisplayMode('list')}><List size={16} /> List</button>
              <button className={displayMode === 'map' ? 'active' : ''} onClick={() => setDisplayMode('map')}><Map size={16} /> Map</button>
            </div>
          </section>

          {displayMode === 'map' ? (
            <section className="map-layout">
              <div className="map-canvas">
                <div className="map-road r1" /><div className="map-road r2" /><div className="map-road r3" />
                {listings.map((sale, i) => (
                  <button key={sale.id} className={`map-pin pin-${i}`} onClick={() => setSelected(sale)} style={{ left: `${18 + (i * 13) % 66}%`, top: `${22 + (i * 19) % 58}%` }}>
                    <MapPin size={18} fill="currentColor" />
                  </button>
                ))}
                <button className="locate-button" onClick={() => notify('Map centered on your location')}><Navigation size={17} /></button>
              </div>
              <div className="map-results">
                {listings.map(sale => <SaleCard key={sale.id} sale={sale} saved={saved.has(sale.id)} onSave={() => toggleSaved(sale.id)} onOpen={() => setSelected(sale)} />)}
              </div>
            </section>
          ) : (
            <section className="listing-grid">
              {listings.map(sale => <SaleCard key={sale.id} sale={sale} saved={saved.has(sale.id)} onSave={() => toggleSaved(sale.id)} onOpen={() => setSelected(sale)} />)}
              {listings.length === 0 && <div className="empty-state"><Compass size={38} /><h3>No trails found</h3><p>Try another category or state.</p></div>}
            </section>
          )}
        </main>
      )}

      {view === 'saved' && (
        <main className="inner-page">
          <div className="page-heading"><div><p className="eyebrow">Your collection</p><h1>Saved trails</h1></div></div>
          <section className="listing-grid">
            {listingsSeed.filter(s => saved.has(s.id)).map(sale => <SaleCard key={sale.id} sale={sale} saved onSave={() => toggleSaved(sale.id)} onOpen={() => setSelected(sale)} />)}
            {saved.size === 0 && <div className="empty-state"><Heart size={38} /><h3>Your trail is empty</h3><p>Save a sale to come back to it later.</p></div>}
          </section>
        </main>
      )}

      {view === 'sell' && <SellPage onPublish={() => { setView('discover'); notify('Your sale draft is ready to publish'); }} />}

      {selected && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}>
          <article className="detail-modal">
            <button className="modal-close" onClick={() => setSelected(null)}><X size={20} /></button>
            <SaleVisual sale={selected} />
            <div className="detail-body">
              <div className="detail-title">
                <div><span className="type-label">{selected.type}</span><h2>{selected.title}</h2></div>
                <button className={`detail-save ${saved.has(selected.id) ? 'saved' : ''}`} onClick={() => toggleSaved(selected.id)}><Heart size={20} fill={saved.has(selected.id) ? 'currentColor' : 'none'} /></button>
              </div>
              <p className="detail-description">{selected.description}</p>
              <div className="detail-facts">
                <div><CalendarDays size={18} /><span><b>{selected.date}</b><small>{selected.hours}</small></span></div>
                <div><MapPin size={18} /><span><b>{selected.address}</b><small>{selected.city}, {selected.state}</small></span></div>
              </div>
              {selected.preview && <div className="preview-note"><Clock3 size={16} /> Preview: {selected.preview}</div>}
              <h3>Shop items</h3>
              <div className="item-list">
                {selected.items.map(item => (
                  <div className="item-row" key={item.id}>
                    <div className="item-thumb"><ShoppingBag size={19} /></div>
                    <div><b>{item.name}</b><small>{item.status === 'available' ? 'Available' : 'Reserved'}</small></div>
                    <strong>${item.price}</strong>
                    <button onClick={() => reserveItem(item)}>Reserve</button>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}

      {filtersOpen && (
        <div className="drawer-backdrop" onMouseDown={e => e.target === e.currentTarget && setFiltersOpen(false)}>
          <aside className="filter-drawer">
            <div className="drawer-head"><h2>Filters</h2><button onClick={() => setFiltersOpen(false)}><X size={20} /></button></div>
            <div className="filter-section"><h3>Sale type</h3>{['All','Garage Sale','Estate Sale','Auction'].map(type => <button key={type} className={typeFilter === type ? 'selected' : ''} onClick={() => setTypeFilter(type)}>{type}<span>{typeFilter === type && <Check size={14} />}</span></button>)}</div>
            <div className="filter-section"><h3>Distance</h3><input type="range" min="5" max="50" defaultValue="25" /><div className="range-labels"><span>5 mi</span><b>25 mi</b><span>50 mi</span></div></div>
            <button className="apply-button" onClick={() => setFiltersOpen(false)}>Show {listings.length} results</button>
          </aside>
        </div>
      )}

      {profileOpen && (
        <div className="drawer-backdrop" onMouseDown={e => e.target === e.currentTarget && setProfileOpen(false)}>
          <aside className="profile-drawer">
            <div className="drawer-head"><h2>My TreasureTrail</h2><button onClick={() => setProfileOpen(false)}><X size={20} /></button></div>
            <div className="profile-card"><div className="avatar">R</div><div><b>Rachel R.</b><small>Tulsa, OK</small></div></div>
            <button onClick={() => { setProfileOpen(false); setView('saved'); }}><Heart size={18}/> Saved trails <ChevronRight size={16}/></button>
            <button onClick={() => notify('No messages yet')}><Send size={18}/> Messages <ChevronRight size={16}/></button>
            <button onClick={() => notify('Payout settings opened')}><CreditCard size={18}/> Payouts <ChevronRight size={16}/></button>
          </aside>
        </div>
      )}
      {toast && <div className="toast"><CheckCircleIcon />{toast}</div>}
    </div>
  );
}

function CheckCircleIcon() {
  return <span className="toast-icon"><Check size={13} /></span>;
}

function SaleCard({ sale, saved, onSave, onOpen }) {
  return (
    <article className="sale-card">
      <button className="card-visual" onClick={onOpen} aria-label={`View ${sale.title}`}><SaleVisual sale={sale} /></button>
      <button className={`save-button ${saved ? 'saved' : ''}`} onClick={onSave} aria-label={saved ? 'Unsave listing' : 'Save listing'}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
      {sale.featured && <span className="featured-pill"><Sparkles size={11}/> Featured</span>}
      <button className="card-content" onClick={onOpen}>
        <span className="card-type">{sale.type}</span>
        <h3>{sale.title}</h3>
        <div className="card-location"><MapPin size={14}/><span>{sale.address}, {sale.city}, {sale.state}</span>{sale.distance > 0 && <b>{sale.distance} mi</b>}</div>
        <div className="card-footer"><span><CalendarDays size={14}/>{sale.date} · {sale.hours}</span><ChevronRight size={17}/></div>
      </button>
    </article>
  );
}

function SellPage({ onPublish }) {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Garage Sale');
  return (
    <main className="sell-page">
      <div className="sell-intro">
        <div><p className="eyebrow">For sellers</p><h1>Turn your extra things into someone else's treasure.</h1><p>Create a polished listing and reach nearby collectors in minutes.</p></div>
        <div className="sell-stats"><span><b>2.4x</b><small>more local views</small></span><span><b>12 min</b><small>average setup</small></span></div>
      </div>
      <section className="sell-form-card">
        <div className="stepper"><span className={step >= 1 ? 'active' : ''}>1 Details</span><i/><span className={step >= 2 ? 'active' : ''}>2 Location</span><i/><span className={step >= 3 ? 'active' : ''}>3 Photos</span></div>
        {step === 1 && <div className="form-grid">
          <label><span>Listing title</span><input value={title} onChange={e => setTitle(e.target.value)} placeholder="Example: Midtown vintage garage sale" /></label>
          <label><span>Sale type</span><select value={type} onChange={e => setType(e.target.value)}><option>Garage Sale</option><option>Estate Sale</option><option>Auction</option></select></label>
          <label className="wide"><span>Description</span><textarea placeholder="Describe the best items and what makes this sale worth the trip..." /></label>
        </div>}
        {step === 2 && <div className="form-grid">
          <label><span>Street address</span><input placeholder="2418 E 26th St" /></label>
          <label><span>City</span><input placeholder="Tulsa" /></label>
          <label><span>State</span><input placeholder="OK" /></label>
          <label><span>ZIP code</span><input placeholder="74114" /></label>
        </div>}
        {step === 3 && <div className="photo-drop"><Camera size={32}/><h3>Add sale photos</h3><p>Drop up to 24 images here, or browse your files.</p><button>Choose photos</button></div>}
        <div className="form-actions">
          {step > 1 && <button className="back-button" onClick={() => setStep(step - 1)}>Back</button>}
          <button className="continue-button" onClick={() => step < 3 ? setStep(step + 1) : onPublish()}>{step < 3 ? 'Continue' : 'Publish sale'}<ArrowRight size={17}/></button>
        </div>
      </section>
    </main>
  );
}

export default App;
