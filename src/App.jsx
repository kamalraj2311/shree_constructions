import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  HardHat,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react';
import { CATEGORIES, WHY_US } from './data/catalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryVisual from './components/CategoryVisual';
import ServicesSpotlight from './components/ServicesSpotlight';
import MaterialEstimator from './components/MaterialEstimator';
import QuoteDrawer from './components/QuoteDrawer';

const WHY_ICONS = [ShieldCheck, Truck, Wallet, HardHat];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteItems, setQuoteItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    projectType: 'Residential Construction',
    message: '',
  });

  // Scroll-reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedCategory, searchQuery]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleToggleQuoteItem = (item) => {
    setQuoteItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        showToast(`Removed "${item.name}" from quote list`);
        return prev.filter((i) => i.id !== item.id);
      }
      showToast(`Added "${item.name}" to quote list`);
      return [...prev, item];
    });
  };

  const handleAddEstimate = (item) => {
    setQuoteItems((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
    showToast('Material estimate added to your Quote List!');
    setDrawerOpen(true);
  };

  const handleHeroCategoryJump = (catId) => {
    setSelectedCategory(catId);
    setSearchQuery('');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATEGORIES.filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        if (!q) return cat;
        const catMatches = cat.name.toLowerCase().includes(q);
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.spec.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
        if (catMatches) return cat;
        if (matchingItems.length > 0) return { ...cat, items: matchingItems };
        return null;
      })
      .filter(Boolean);
  }, [selectedCategory, searchQuery]);

  const handleSubmitQuoteFromDrawer = () => {
    setDrawerOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setFormState((prev) => ({
      ...prev,
      message: `Interested in quote for: ${quoteItems.map((i) => i.name).join(', ')}`,
    }));
    showToast('Quote items attached to the inquiry form below!');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    showToast(`Thank you ${formState.name || 'Client'}! Our team will contact you shortly.`);
    setFormState({ name: '', phone: '', projectType: 'Residential Construction', message: '' });
  };

  return (
    <div>
      <Navbar quoteCount={quoteItems.length} onOpenQuote={() => setDrawerOpen(true)} />

      <main>
        <Hero onSelectCategory={handleHeroCategoryJump} />

        {/* Products & Services Catalog */}
        <section id="catalog" className="section">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="section-eyebrow">Complete Product &amp; Service Lineup</span>
                <h2 className="section-title">What Shree Construction Offers</h2>
                <p className="section-subtitle">
                  Explore all 7 divisions—from foundation Cement &amp; Steel to finishing Plumbing,
                  Electricals, and Turnkey Construction Services.
                </p>
              </div>
            </div>

            <div className="catalog-controls reveal">
              <div className="search-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search Cement, TMT, AAC Blocks, CPVC, Interior Design..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-pills" role="tablist" aria-label="Category filter">
                <button
                  type="button"
                  className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  All Divisions (7)
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.number}. {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '3rem 1rem',
                  background: '#fff',
                  borderRadius: '20px',
                  border: '1px solid rgba(15,23,42,0.08)',
                }}
              >
                <Layers size={32} color="#d97706" style={{ margin: '0 auto 0.75rem' }} />
                <h3>No matching materials or services found</h3>
                <p style={{ color: '#64748b', marginTop: '0.35rem' }}>
                  Try clearing your search or selecting &ldquo;All Divisions&rdquo;.
                </p>
              </div>
            ) : (
              <div className="catalog-grid">
                {filteredCategories.map((cat) => (
                  <article key={cat.id} className="category-card reveal">
                    <div className="category-media">
                      <CategoryVisual category={cat} />
                      <div className="category-media-overlay">
                        <div className="category-top-row">
                          <span className="category-num">Division {cat.number}</span>
                          <span
                            className="category-badge"
                            style={{ backgroundColor: cat.accent }}
                          >
                            {cat.badge}
                          </span>
                        </div>
                        <div className="category-title-wrap">
                          <h3>{cat.name}</h3>
                          <p>{cat.tagline}</p>
                        </div>
                      </div>
                    </div>

                    <div className="category-body">
                      {cat.items.map((item) => {
                        const isAdded = quoteItems.some((q) => q.id === item.id);
                        return (
                          <div key={item.id} className="item-row">
                            <div className="item-info">
                              <h4>{item.name}</h4>
                              <div className="item-spec">{item.spec}</div>
                              <p className="item-desc">{item.description}</p>
                            </div>
                            <button
                              type="button"
                              className={`add-item-btn ${isAdded ? 'added' : ''}`}
                              onClick={() =>
                                handleToggleQuoteItem({
                                  id: item.id,
                                  name: item.name,
                                  category: cat.name,
                                  unit: item.unit,
                                })
                              }
                            >
                              {isAdded ? <Check size={14} /> : <Plus size={14} />}
                              <span>{isAdded ? 'Added' : 'Quote'}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <ServicesSpotlight onBookService={handleToggleQuoteItem} />

        <MaterialEstimator onAddEstimate={handleAddEstimate} />

        {/* Why Choose Us */}
        <section id="why-us" className="section" style={{ paddingTop: '1rem' }}>
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="section-eyebrow">The Shree Advantage</span>
                <h2 className="section-title">Why Builders &amp; Homeowners Trust Us</h2>
              </div>
            </div>

            <div className="why-grid">
              {WHY_US.map((item, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <div key={item.title} className="why-card reveal">
                    <div className="why-icon">
                      <Icon size={24} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact & Quote Request */}
        <section id="contact" className="section section-dark">
          <div className="container contact-grid">
            <div className="reveal">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 className="section-title">Ready to Start Your Project?</h2>
              <p className="section-subtitle">
                Request bulk material rates, schedule a site visit, or book an architectural
                consultation with Shree Construction Company.
              </p>

              <div className="contact-info-cards">
                <div className="contact-info-card">
                  <Phone size={20} color="#fbbf24" />
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Sales &amp; Dispatch</div>
                    <a href="tel:8838638491" style={{ fontWeight: 600 }}>
                      +91 8838638491
                    </a>
                  </div>
                </div>
                <div className="contact-info-card">
                  <Mail size={20} color="#fbbf24" />
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Project Inquiries</div>
                    <div style={{ fontWeight: 600 }}>quotes@shreeconstructions.demo</div>
                  </div>
                </div>
                <div className="contact-info-card">
                  <MapPin size={20} color="#fbbf24" />
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Head Office &amp; Yard</div>
                    <div style={{ fontWeight: 600 }}>Industrial Ring Road, Sector 4</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={handleContactSubmit}>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>
                Request a Free Quote
              </h3>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="client-name">Your Name</label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="client-phone">Phone Number</label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="+91 98xxx xxxxx"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="project-type">Requirement Type</label>
                <select
                  id="project-type"
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                >
                  <option>Bulk Building Materials</option>
                  <option>Residential Construction</option>
                  <option>Commercial Construction</option>
                  <option>House Renovation &amp; Interiors</option>
                  <option>Building Plan &amp; 3D Design</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="project-notes">Materials / Project Details</label>
                <textarea
                  id="project-notes"
                  rows={4}
                  placeholder="Tell us your required materials, built-up area, or site location..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#fff' }}>Shree Construction Company</strong> — Building
            Materials &amp; Turnkey Engineering
          </div>
          <div>Demo Showcase Website • Suggested Catalogue Presentation</div>
        </div>
      </footer>

      <QuoteDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={quoteItems}
        onRemove={(id) => setQuoteItems((prev) => prev.filter((i) => i.id !== id))}
        onSubmitQuote={handleSubmitQuoteFromDrawer}
      />

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} color="#fbbf24" />
          <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{toast}</span>
        </div>
      )}
    </div>
  );
}
