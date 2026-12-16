import { Trash2, X, Send, ClipboardList } from 'lucide-react';

export default function QuoteDrawer({ isOpen, onClose, items, onRemove, onSubmitQuote }) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ClipboardList size={20} color="#d97706" />
            <h3 style={{ fontSize: '1.15rem' }}>Your Quote List ({items.length})</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close quote drawer">
            <X size={22} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748b' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.4rem', color: '#0f172a' }}>
                No items selected yet
              </p>
              <p style={{ fontSize: '0.88rem' }}>
                Browse our 7 divisions and click <strong>+ Quote</strong> on any product or service
                to build your inquiry.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="drawer-item">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#d97706', fontWeight: 600 }}>
                    {item.category} • {item.unit}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name}`}
                  style={{ color: '#ef4444', padding: '0.35rem' }}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={onSubmitQuote}
            >
              <Send size={17} />
              <span>Request Instant Quote</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
