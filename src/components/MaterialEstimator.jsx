import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';

const TIERS = [
  { id: 'basic', label: 'Economy', mult: 0.92 },
  { id: 'standard', label: 'Standard', mult: 1.0 },
  { id: 'premium', label: 'Premium', mult: 1.12 },
];

export default function MaterialEstimator({ onAddEstimate }) {
  const [area, setArea] = useState(1200);
  const [tier, setTier] = useState('standard');

  const estimate = useMemo(() => {
    const mult = TIERS.find((t) => t.id === tier)?.mult || 1;
    return {
      cementBags: Math.round(area * 0.42 * mult),
      steelTons: (area * 0.004 * mult).toFixed(2),
      bricks: Math.round(area * 19 * mult),
      sandCft: Math.round(area * 1.8 * mult),
      aggregateCft: Math.round(area * 1.35 * mult),
    };
  }, [area, tier]);

  return (
    <section id="estimator" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-eyebrow">Interactive Planning Tool</span>
            <h2 className="section-title">Instant Material Estimator</h2>
            <p className="section-subtitle">
              Slide your built-up area to estimate approximate quantities of Cement, TMT Steel,
              Bricks, and Aggregates for your project.
            </p>
          </div>
        </div>

        <div className="estimator-card reveal">
          <div className="estimator-controls">
            <div>
              <div className="range-header">
                <label htmlFor="area-slider" style={{ fontWeight: 600 }}>
                  Built-Up Area (Sq. Ft.)
                </label>
                <span className="range-value">{area.toLocaleString()} sq. ft.</span>
              </div>
              <input
                id="area-slider"
                type="range"
                min="400"
                max="10000"
                step="100"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="range-slider"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  color: '#64748b',
                  marginTop: '0.35rem',
                }}
              >
                <span>400 sq. ft.</span>
                <span>5,000 sq. ft.</span>
                <span>10,000 sq. ft.</span>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.6rem' }}>Specification Grade</div>
              <div className="tier-buttons">
                {TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`tier-btn ${tier === t.id ? 'active' : ''}`}
                    onClick={() => setTier(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ justifyContent: 'center' }}
              onClick={() =>
                onAddEstimate({
                  id: `estimate-${area}-${tier}`,
                  name: `Project BOQ (${area} sq. ft. • ${tier.toUpperCase()})`,
                  category: 'Material Estimate',
                  unit: `${estimate.cementBags} Bags Cement, ${estimate.steelTons}T Steel`,
                })
              }
            >
              <Calculator size={18} />
              <span>Add Estimate to Quote List</span>
            </button>
          </div>

          <div>
            <div className="estimator-results">
              <div className="estimate-tile">
                <div className="estimate-tile-val">{estimate.cementBags.toLocaleString()}</div>
                <div className="estimate-tile-lbl">Cement Bags (50 kg)</div>
              </div>
              <div className="estimate-tile">
                <div className="estimate-tile-val">{estimate.steelTons} Tons</div>
                <div className="estimate-tile-lbl">TMT Steel Reinforcement</div>
              </div>
              <div className="estimate-tile">
                <div className="estimate-tile-val">{estimate.bricks.toLocaleString()}</div>
                <div className="estimate-tile-lbl">Bricks / Block Units</div>
              </div>
              <div className="estimate-tile">
                <div className="estimate-tile-val">
                  {(estimate.sandCft + estimate.aggregateCft).toLocaleString()} cft
                </div>
                <div className="estimate-tile-lbl">Sand &amp; Blue Metal</div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
                fontSize: '0.82rem',
                color: '#475569',
              }}
            >
              <CheckCircle2 size={16} color="#059669" />
              <span>Thumb-rule estimate for quick budgeting. Request a custom BOQ for exacts.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
