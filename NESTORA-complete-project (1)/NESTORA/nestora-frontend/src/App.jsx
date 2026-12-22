import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API = '/api';
const sampleProperties = [
  { id: 'willow', title: 'The Willow Residence', city: 'Bengaluru', propertyType: 'Villa', price: 24500000, bedrooms: 4, bathrooms: 3, areaSqft: 2800, imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400', description: 'A contemporary residence designed for elegant living, with generous interiors, natural light and a peaceful atmosphere.' },
  { id: 'ivory', title: 'The Ivory Apartment', city: 'Hyderabad', propertyType: 'Apartment', price: 12500000, bedrooms: 3, bathrooms: 2, areaSqft: 1850, imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400', description: 'A refined modern apartment featuring elegant interiors, comfortable living spaces and thoughtful details.' },
  { id: 'palm', title: 'The Palm Villa', city: 'Goa', propertyType: 'Villa', price: 31000000, bedrooms: 4, bathrooms: 4, areaSqft: 3200, imageUrl: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400', description: 'An inviting luxury villa with generous living spaces and the relaxed charm of Goa.' }
];
const rooms = [
  { id: 'living', name: 'Living Room', size: '320 sq.ft.', description: 'A spacious living area for relaxing and entertaining.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400' },
  { id: 'dining', name: 'Dining Room', size: '180 sq.ft.', description: 'An elegant dining area designed for everyday meals and gatherings.', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400' },
  { id: 'kitchen', name: 'Kitchen', size: '140 sq.ft.', description: 'A modern kitchen with a practical layout and generous counter space.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400' },
  { id: 'master', name: 'Master Bedroom', size: '220 sq.ft.', description: 'A private bedroom with a comfortable sleeping area and wardrobe space.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400' },
  { id: 'bedroom2', name: 'Bedroom 2', size: '160 sq.ft.', description: 'A bright additional bedroom suitable for family or guests.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400' },
  { id: 'bath', name: 'Bathroom', size: '65 sq.ft.', description: 'A modern bathroom with shower and vanity space.', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1400' },
  { id: 'balcony', name: 'Balcony', size: '100 sq.ft.', description: 'An outdoor space to relax and enjoy the surroundings.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400' }
];
const money = (value) => {
  const n = Number(value || 0);
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2).replace(/\.00$/, '')} Crore`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1).replace(/\.0$/, '')} Lakh`;
  return `₹${n.toLocaleString('en-IN')}`;
};
const normalize = (p) => ({ ...p, name: p.title || p.name, type: p.propertyType || p.type, beds: p.bedrooms ?? p.beds, baths: p.bathrooms ?? p.baths, area: `${Number(p.areaSqft ?? String(p.area || '0').replace(/[^0-9.]/g, '')) || 0} sq.ft.`, priceLabel: typeof p.price === 'string' && p.price.includes('₹') ? p.price : money(p.price), images: p.images?.length ? p.images : [p.imageUrl || sampleProperties[0].imageUrl] });

function App() {
  const [properties, setProperties] = useState(sampleProperties.map(normalize));
  const [apiOnline, setApiOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('nestora-favorites') || '[]'));
  const [compareIds, setCompareIds] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selected, setSelected] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [modal, setModal] = useState('');
  const [notice, setNotice] = useState('');
  const [enquiry, setEnquiry] = useState({ name: '', email: '', phone: '', message: '' });
  const [listing, setListing] = useState({ title: '', city: '', propertyType: 'Apartment', price: '', bedrooms: '2', bathrooms: '2', areaSqft: '', imageUrl: '', description: '', sellerEmail: '' });
  const [enquiries, setEnquiries] = useState([]);

  const loadProperties = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API}/properties`);
      if (!response.ok) throw new Error('API unavailable');
      const data = await response.json();
      setProperties(data.map(normalize)); setApiOnline(true);
    } catch {
      setApiOnline(false); setProperties(sampleProperties.map(normalize));
    } finally { setLoading(false); }
  };
  useEffect(() => { loadProperties(); }, []);
  useEffect(() => { localStorage.setItem('nestora-favorites', JSON.stringify(favorites)); }, [favorites]);
  const filtered = useMemo(() => properties.filter(p => p.city.toLowerCase().includes(location.toLowerCase()) && (!propertyType || p.type.toLowerCase() === propertyType.toLowerCase()) && (!showFavorites || favorites.includes(p.id))), [properties, location, propertyType, showFavorites, favorites]);
  const compared = properties.filter(p => compareIds.includes(p.id));
  const scrollToListings = () => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  const openProperty = (p) => { setSelected(p); setActiveImage(0); setSelectedRoom(rooms[0]); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const toggleFavorite = (id) => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const toggleCompare = (id) => setCompareIds(old => old.includes(id) ? old.filter(x => x !== id) : old.length < 3 ? [...old, id] : old);
  const flash = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 3500); };
  const submitEnquiry = async (e) => {
    e.preventDefault();
    const body = { ...enquiry, propertyId: Number(selected.id) || 0, propertyTitle: selected.name };
    try {
      const r = await fetch(`${API}/enquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error();
      flash('Your enquiry has been sent to the seller.'); setModal(''); setEnquiry({ name: '', email: '', phone: '', message: '' });
    } catch { flash(apiOnline ? 'Could not send enquiry. Please try again.' : 'Start the Java backend to save enquiries.'); }
  };
  const submitListing = async (e) => {
    e.preventDefault();
    const body = { ...listing, price: Number(listing.price), bedrooms: Number(listing.bedrooms), bathrooms: Number(listing.bathrooms), areaSqft: Number(listing.areaSqft) };
    try {
      const r = await fetch(`${API}/properties`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error();
      const saved = normalize(await r.json()); setProperties(old => [saved, ...old]); setModal(''); setListing({ title: '', city: '', propertyType: 'Apartment', price: '', bedrooms: '2', bathrooms: '2', areaSqft: '', imageUrl: '', description: '', sellerEmail: '' }); flash('Property published successfully.');
    } catch { flash('Connect and start the Java backend before publishing a listing.'); }
  };
  const loadAdmin = async () => {
    try { const r = await fetch(`${API}/enquiries`); if (!r.ok) throw new Error(); setEnquiries(await r.json()); setModal('admin'); }
    catch { flash('Admin inbox needs the Java backend to be running.'); }
  };

  const FloorRoom = ({ id, x, y, width, height, label, icon }) => {
    const active = selectedRoom.id === id;
    return <g onClick={() => setSelectedRoom(rooms.find(r => r.id === id))} style={{ cursor: 'pointer' }}>
      <rect x={x} y={y} width={width} height={height} fill={active ? '#e5d4b4' : '#f5f1e9'} stroke={active ? '#ad8950' : '#44443d'} strokeWidth={active ? 5 : 3} />
      <text x={x + width / 2} y={y + 32} textAnchor="middle" fontSize="15" fontWeight="600" fill="#292923">{label}</text>
      <text x={x + width / 2} y={y + height / 2 + 12} textAnchor="middle" fontSize="28">{icon}</text>
    </g>;
  };

  return <div className="website">
    <nav className="navbar">
      <h2 className="logo" onClick={() => { setSelected(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>NESTORA<span>.</span></h2>
      <div className="nav-links"><a href="#home">Home</a><a href="#properties" onClick={() => { setSelected(null); setShowFavorites(false); }}>Properties</a><a href="#locations">Locations</a><a href="#about">About</a></div>
      <button className="saved-count" onClick={() => { setSelected(null); setShowFavorites(v => !v); scrollToListings(); }}>♡ Saved ({favorites.length})</button>
      <button className="nav-button" onClick={() => setModal('listing')}>List Your Property ↗</button>
    </nav>

    {!selected && <section className="hero" id="home"><div className="hero-content">
      <p className="eyebrow">DISCOVER A BETTER WAY TO LIVE</p><h1>Find a place<br />that feels like <span>yours.</span></h1>
      <p className="hero-description">Discover exceptional homes, beautiful spaces and properties worth calling your own.</p>
      <div className="search-box"><div><label>LOCATION</label><input placeholder="Where do you want to live?" value={location} onChange={e => setLocation(e.target.value)} /></div><div><label>PROPERTY TYPE</label><select value={propertyType} onChange={e => setPropertyType(e.target.value)}><option value="">All property types</option><option>Apartment</option><option>Villa</option><option>House</option><option>Plot</option></select></div><button onClick={scrollToListings}>Search ↗</button></div>
    </div><div className="hero-note"><span>01 — 04</span><p>Spaces designed for living.</p></div></section>}

    <section className="featured" id="properties">
      {selected ? <div className="property-detail">
        <button className="back-button" onClick={() => setSelected(null)}>← Back to Properties</button>
        <img className="detail-image" src={selected.images[activeImage]} alt={selected.name} />
        <div className="detail-gallery">{selected.images.map((image, i) => <img key={image + i} src={image} alt={`${selected.name} view ${i + 1}`} className={activeImage === i ? 'active-thumbnail' : ''} onClick={() => setActiveImage(i)} />)}</div>
        <div className="detail-content"><p className="eyebrow">{selected.city.toUpperCase()}, INDIA</p><h2>{selected.name}</h2><h3>{selected.priceLabel}</h3>
          <div className="detail-specs"><span>🛏 {selected.beds} Bedrooms</span><span>🛁 {selected.baths} Bathrooms</span><span>⌂ {selected.area}</span><span>⌂ {selected.type}</span></div>
          <h3>About this property</h3><p className="detail-description">{selected.description}</p>
          <div className="detail-actions"><button className="contact-button" onClick={() => setModal('enquiry')}>Contact Seller ↗</button><button className="outline-action" onClick={() => toggleFavorite(selected.id)}>{favorites.includes(selected.id) ? '♥ Saved' : '♡ Save property'}</button><button className="outline-action" onClick={() => toggleCompare(selected.id)}>{compareIds.includes(selected.id) ? '✓ Added to compare' : '＋ Compare'}</button></div>
        </div>
        <div className="virtual-tour-section"><p className="eyebrow">EXPLORE THE INTERIORS</p><h2>Step inside your future home.</h2><p>Select a room below or click a room on the floor plan to explore its interior.</p>
          <div className="room-tabs">{rooms.map(room => <button key={room.id} className={selectedRoom.id === room.id ? 'room-tab active' : 'room-tab'} onClick={() => setSelectedRoom(room)}>{room.name}</button>)}</div>
          <div className="room-preview"><img src={selectedRoom.image} alt={selectedRoom.name} /><div><h3>{selectedRoom.name}</h3><p>{selectedRoom.description}</p><span>{selectedRoom.size}</span></div></div>
          <span className="tour-note">INTERIOR PHOTO PREVIEW · NOT A LIVE 360° PANORAMA</span>
        </div>
        <div className="floor-plan-section"><p className="eyebrow">ARCHITECTURAL EXPERIENCE</p><h2>Explore every corner.</h2><p className="floor-plan-intro">Select any room on the floor plan. Its matching room preview above will update automatically.</p>
          <div className="floor-plan-container"><div className="floor-plan-drawing"><svg viewBox="0 0 700 490" role="img" aria-label="Interactive conceptual floor plan" style={{ width: '100%', height: 'auto' }}>
            <rect x="12" y="12" width="676" height="466" fill="#e9e2d4" stroke="#292923" strokeWidth="8" />
            <FloorRoom id="living" x={18} y={18} width={320} height={235} label="LIVING ROOM" icon="🛋️" /><FloorRoom id="dining" x={342} y={18} width={190} height={235} label="DINING" icon="🍽️" /><FloorRoom id="kitchen" x={536} y={18} width={146} height={235} label="KITCHEN" icon="🍳" /><FloorRoom id="master" x={18} y={259} width={260} height={213} label="MASTER BEDROOM" icon="🛏️" /><FloorRoom id="bedroom2" x={282} y={259} width={230} height={213} label="BEDROOM 2" icon="🛏️" /><FloorRoom id="bath" x={516} y={259} width={166} height={110} label="BATHROOM" icon="🚿" /><FloorRoom id="balcony" x={516} y={375} width={166} height={97} label="BALCONY" icon="🌿" />
          </svg></div><div className="floor-room-details"><p className="eyebrow">SELECTED SPACE</p><h3>{selectedRoom.name}</h3><span className="floor-room-size">{selectedRoom.size}</span><p>{selectedRoom.description}</p><span className="floor-room-hint">SELECT ANOTHER ROOM TO EXPLORE</span></div></div>
          <p className="floor-plan-disclaimer">CONCEPTUAL DEMO FLOOR PLAN · NOT AN APPROVED ARCHITECTURAL DRAWING</p>
        </div>
      </div> : <>
        <div className="section-heading"><div><p className="eyebrow">{showFavorites ? 'YOUR COLLECTION' : 'HANDPICKED FOR YOU'}</p><h2>{showFavorites ? <>Your saved places.<br />All in one space.</> : <>Exceptional places.<br />Extraordinary living.</>}</h2></div><a href="#properties" onClick={() => setShowFavorites(false)}>Explore all properties ↗</a></div>
        <div className="api-status"><span className={apiOnline ? 'status-dot online' : 'status-dot'} />{apiOnline ? 'Live database connected' : 'Preview mode · connect backend for live listings'}{loading ? ' · Loading…' : ''}</div>
        <div className="property-grid">{filtered.map(p => <article className="property-card" key={p.id} onClick={() => openProperty(p)}>
          <button className={`favorite-btn ${favorites.includes(p.id) ? 'active' : ''}`} onClick={e => { e.stopPropagation(); toggleFavorite(p.id); }}>{favorites.includes(p.id) ? '♥' : '♡'}</button>
          <img src={p.images[0]} alt={p.name} /><div className="property-info"><p>{p.city.toUpperCase()}, INDIA</p><h3>{p.name}</h3><span>{p.beds} Beds · {p.baths} Baths · {p.area}</span><h4>{p.priceLabel}</h4><button className="compare-toggle" onClick={e => { e.stopPropagation(); toggleCompare(p.id); }}>{compareIds.includes(p.id) ? '✓ Added to compare' : '＋ Add to compare'}</button></div>
        </article>)}{filtered.length === 0 && <p className="no-results">{showFavorites ? 'No saved properties yet. Tap the heart on a property to save it.' : 'No properties found. Try another search.'}</p>}</div>
      </>}
    </section>

    {!selected && <section className="locations-section" id="locations"><p className="eyebrow">FIND YOUR CORNER OF THE WORLD</p><h2>Explore by destination.</h2><div className="destination-grid">{['Bengaluru', 'Hyderabad', 'Goa'].map(city => <button key={city} onClick={() => { setLocation(city); setShowFavorites(false); scrollToListings(); }}>{city}<span>Explore homes ↗</span></button>)}</div></section>}
    <footer id="about"><h2>NESTORA<span>.</span></h2><p>Find your place. Discover your space.</p><div className="footer-links"><button onClick={() => setModal('listing')}>List a property</button><button onClick={loadAdmin}>Enquiry inbox</button></div><p>© 2026 NESTORA. All rights reserved.</p></footer>

    {compareIds.length > 0 && <aside className="compare-bar"><span>{compareIds.length} of 3 properties selected</span><button onClick={() => setModal('compare')}>Compare properties</button><button className="text-button" onClick={() => setCompareIds([])}>Clear</button></aside>}
    {notice && <div className="toast">{notice}</div>}

    {modal && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(''); }}><section className="modal-card">
      <button className="modal-close" onClick={() => setModal('')} aria-label="Close">×</button>
      {modal === 'enquiry' && <><p className="eyebrow">LET'S TALK PROPERTY</p><h2>Enquire about {selected?.name}</h2><form onSubmit={submitEnquiry} className="modal-form"><label>Your name<input required value={enquiry.name} onChange={e => setEnquiry({ ...enquiry, name: e.target.value })} /></label><label>Email address<input required type="email" value={enquiry.email} onChange={e => setEnquiry({ ...enquiry, email: e.target.value })} /></label><label>Phone number<input required value={enquiry.phone} onChange={e => setEnquiry({ ...enquiry, phone: e.target.value })} /></label><label>Message<textarea value={enquiry.message} onChange={e => setEnquiry({ ...enquiry, message: e.target.value })} placeholder="I'm interested in viewing this property…" /></label><button type="submit" className="contact-button">Send enquiry ↗</button></form></>}
      {modal === 'listing' && <><p className="eyebrow">SELL WITH NESTORA</p><h2>List your property.</h2><form onSubmit={submitListing} className="modal-form two-col"><label>Property title<input required value={listing.title} onChange={e => setListing({ ...listing, title: e.target.value })} /></label><label>City<input required value={listing.city} onChange={e => setListing({ ...listing, city: e.target.value })} /></label><label>Property type<select value={listing.propertyType} onChange={e => setListing({ ...listing, propertyType: e.target.value })}><option>Apartment</option><option>Villa</option><option>House</option><option>Plot</option></select></label><label>Price in INR<input required type="number" min="1" value={listing.price} onChange={e => setListing({ ...listing, price: e.target.value })} /></label><label>Bedrooms<input required type="number" min="0" value={listing.bedrooms} onChange={e => setListing({ ...listing, bedrooms: e.target.value })} /></label><label>Bathrooms<input required type="number" min="0" value={listing.bathrooms} onChange={e => setListing({ ...listing, bathrooms: e.target.value })} /></label><label>Area (sq.ft.)<input required type="number" min="1" value={listing.areaSqft} onChange={e => setListing({ ...listing, areaSqft: e.target.value })} /></label><label>Seller email<input required type="email" value={listing.sellerEmail} onChange={e => setListing({ ...listing, sellerEmail: e.target.value })} /></label><label className="full-field">Main image URL<input type="url" placeholder="https://…" value={listing.imageUrl} onChange={e => setListing({ ...listing, imageUrl: e.target.value })} /></label><label className="full-field">Description<textarea required value={listing.description} onChange={e => setListing({ ...listing, description: e.target.value })} /></label><button type="submit" className="contact-button full-field">Publish property ↗</button></form></>}
      {modal === 'compare' && <><p className="eyebrow">SIDE-BY-SIDE</p><h2>Compare properties.</h2><div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>Details</th>{compared.map(p => <th key={p.id}>{p.name}</th>)}</tr></thead><tbody>{[['City', p => p.city], ['Type', p => p.type], ['Price', p => p.priceLabel], ['Bedrooms', p => p.beds], ['Bathrooms', p => p.baths], ['Area', p => p.area]].map(([label, getter]) => <tr key={label}><td>{label}</td>{compared.map(p => <td key={p.id}>{getter(p)}</td>)}</tr>)}</tbody></table></div></>}
      {modal === 'admin' && <><p className="eyebrow">SELLER MANAGEMENT</p><h2>Enquiry inbox.</h2><p className="admin-note">Development inbox · protect this endpoint with authentication before public deployment.</p><div className="enquiry-list">{enquiries.length ? enquiries.map(item => <article key={item.id}><strong>{item.propertyTitle}</strong><p>{item.name} · {item.email} · {item.phone}</p><p>{item.message || 'No message provided.'}</p><small>{new Date(item.createdAt).toLocaleString()}</small></article>) : <p>No enquiries received yet.</p>}</div></>}
    </section></div>}
  </div>;
}
export default App;
