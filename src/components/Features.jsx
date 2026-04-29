import { CheckCircle, Eye, Shield, Heart } from 'lucide-react';

const features = [
  {
    icon: <Eye />,
    title: 'Achieve Nutritional Clarity',
    items: [
      'Olive breaks down every ingredient into clear, actionable information.',
      'Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.',
      'Our ranking system is designed by registered holistic health experts, ensuring informed decisions.'
    ]
  },
  {
    icon: <Shield />,
    title: 'Proactive Ingredient Filtering',
    items: [
      'Olive flags harmful additives and controversial ingredients before they become mainstream concerns.',
      'Keeps you ahead of potential food safety concerns.',
      'Gives busy parents the confidence to make safer food choices every time.'
    ]
  },
  {
    icon: <Heart />,
    title: 'Real Health Outcomes for Your Family',
    items: [
      'Empowers parents to feel more in control of their family\'s health.',
      'Delivers personalized suggestions for healthier food choices.',
      'Promotes long-term well-being through informed, balanced decisions.'
    ]
  }
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features-header">
          <p className="section-label" style={{ color: '#7CB98B' }}>Features</p>
          <h2>Why Parents Choose Olive</h2>
          <p>Expert-backed nutrition insights that help you make the best choices for your family.</p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <ul>
                {f.items.map((item, j) => (
                  <li key={j}>
                    <CheckCircle />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      <div className="filter-tickers" style={{ marginTop: '80px' }}>
        <div className="ticker-row positive">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px' }}>
              <span className="ticker-tag positive-tag"><CheckCircle /> Organic Ingredients</span>
              <span className="ticker-tag positive-tag"><CheckCircle /> Low PFAS</span>
              <span className="ticker-tag positive-tag"><CheckCircle /> Gluten-Free</span>
              <span className="ticker-tag positive-tag"><CheckCircle /> Grass-Fed</span>
              <span className="ticker-tag positive-tag"><CheckCircle /> Clean Label</span>
              <span className="ticker-tag positive-tag"><CheckCircle /> Non-GMO</span>
            </div>
          ))}
        </div>
        <div className="ticker-row negative">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px' }}>
              <span className="ticker-tag negative-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg> Carrageenan</span>
              <span className="ticker-tag negative-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg> Artificial Colors</span>
              <span className="ticker-tag negative-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg> Seed Oils</span>
              <span className="ticker-tag negative-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg> High Fructose Corn Syrup</span>
              <span className="ticker-tag negative-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg> Xanthan Gum</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
