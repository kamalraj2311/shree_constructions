import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

const SERVICE_DELIVERABLES = {
  'residential-construction': [
    'Soil Testing & Structural Design',
    'Turnkey RCC & Masonry Execution',
    'Plumbing, Electrical & Waterproofing',
    'Milestone Quality Inspection Reports',
  ],
  'commercial-construction': [
    'High-Load Structural Engineering',
    'Fire & Safety Code Compliance',
    'MEP & HVAC Conduit Integration',
    'Facade Glazing & Exterior Cladding',
  ],
  'house-renovation': [
    'Structural Audit & Retrofitting',
    'Damp-Proofing & Roof Waterproofing',
    'Flooring, Tiling & Facade Upgrade',
    'Modern Kitchen & Bath Remodeling',
  ],
  'interior-design': [
    '3D Photorealistic Renders',
    'Modular Kitchens & Wardrobes',
    'False Ceiling & Cove Lighting',
    'Custom Woodwork & Wall Finishes',
  ],
  'building-plan-design': [
    'Vastu-Compliant 2D Floor Plans',
    '3D Elevation & Walkthroughs',
    'Municipal Approval Drawings',
    'Detailed BOQ & Cost Estimation',
  ],
};

export default function ServicesSpotlight({ onBookService }) {
  const servicesCat = CATEGORIES.find((c) => c.id === 'services');
  const services = servicesCat?.items || [];
  const [activeId, setActiveId] = useState(services[0]?.id);
  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section id="services" className="section section-dark">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-eyebrow">End-to-End Execution</span>
            <h2 className="section-title">Construction &amp; Design Services</h2>
            <p className="section-subtitle">
              Beyond supplying top-grade materials, our engineering and design teams execute
              complete residential, commercial, and renovation projects.
            </p>
          </div>
        </div>

        <div className="services-layout">
          <div className="service-tabs reveal">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                className={`service-tab ${activeId === service.id ? 'active' : ''}`}
                onClick={() => setActiveId(service.id)}
              >
                <div>
                  <div className="service-tab-title">{service.name}</div>
                  <div className="service-tab-sub">{service.spec}</div>
                </div>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>

          {activeService && (
            <div key={activeService.id} className="service-detail-card">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#fbbf24',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem',
                }}
              >
                <Compass size={16} />
                <span>Turnkey Division</span>
              </div>

              <h3 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{activeService.name}</h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.98rem' }}>{activeService.description}</p>

              <div className="service-deliverables">
                {(SERVICE_DELIVERABLES[activeService.id] || []).map((point) => (
                  <div key={point} className="deliverable-chip">
                    <CheckCircle2 size={16} color="#fbbf24" style={{ flexShrink: 0 }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  onBookService({
                    id: activeService.id,
                    name: activeService.name,
                    category: 'Construction Services',
                    unit: activeService.unit,
                  })
                }
              >
                <span>Add Service to Quote</span>
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
