import { useEffect, useState } from 'react';
import { ArrowRight, Calculator, ShieldCheck } from 'lucide-react';
import { CATEGORIES, STATS } from '../data/catalog';

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="stat-value">
      {count}
      {suffix}
    </div>
  );
}

export default function Hero({ onSelectCategory }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src="/hero-construction.jpg"
          alt=""
          className="hero-bg-image"
        />
        <div className="hero-bg-overlay" />
      </div>
      <div className="hero-grid-bg" />
      <div className="hero-glow" />
      <div className="hero-glow-2" />

      <div className="container hero-layout">
        <div>
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span>Complete Building Materials &amp; Turnkey Solutions</span>
          </div>

          <h1 className="hero-title">
            Building Tomorrow’s <span>Landmarks</span> with Precision &amp; Trust.
          </h1>

          <p className="hero-desc">
            From ISI-certified Cement, TMT Steel, Bricks &amp; Aggregates to Plumbing, Electricals,
            and full Residential &amp; Commercial Construction—Shree Construction Company delivers
            everything your site demands under one roof.
          </p>

          <div className="hero-ctas">
            <a href="#catalog" className="btn-primary">
              <span>Explore 7 Divisions</span>
              <ArrowRight size={18} />
            </a>
            <a href="#estimator" className="btn-secondary">
              <Calculator size={18} />
              <span>Material Calculator</span>
            </a>
          </div>

          <div className="hero-stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-main">
            <div className="hero-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="#fbbf24" />
                <strong style={{ fontSize: '0.98rem' }}>7 Core Supply &amp; Build Divisions</strong>
              </div>
              <span className="hero-card-badge">Direct Site Delivery</span>
            </div>

            <p style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
              Click any division below to jump directly to its products &amp; specifications:
            </p>

            <div className="hero-division-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="hero-division-chip"
                  onClick={() => onSelectCategory(cat.id)}
                >
                  <span className="hero-division-num">{cat.number}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
