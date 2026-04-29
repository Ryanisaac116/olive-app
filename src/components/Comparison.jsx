import { Check, X } from 'lucide-react';

const features = [
  'Independent Lab Testing Data',
  'Seed Oil Detection',
  'Holistic Health Score (out of 100)',
  'Harmful Additive Alerts',
  'Personalized Recommendations',
  'Over 1 Million Products',
  'Restaurant Finder (Healthy Fats)',
  'No Brand Deals or Ads',
  'Expert-Backed Insights',
  'Family-Focused Design'
];

const competitors = [
  { name: 'Olive', checks: [true, true, true, true, true, true, true, true, true, true] },
  { name: 'Yuka', checks: [false, false, false, true, false, true, false, false, false, false] },
  { name: 'Bobby Approved', checks: [false, true, false, true, false, false, false, false, false, false] }
];

export default function Comparison() {
  return (
    <section className="comparison" id="comparison">
      <div className="container">
        <p className="section-label" style={{ color: '#7CB98B' }}>Compare</p>
        <h2>Olive Food Scanner App vs. The Rest</h2>

        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              {competitors.map((c, i) => (
                <th key={i} className={i === 0 ? 'olive-col' : ''}>{c.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feat, fi) => (
              <tr key={fi}>
                <td>{feat}</td>
                {competitors.map((c, ci) => (
                  <td key={ci}>
                    {c.checks[fi]
                      ? <Check size={20} className="check-icon" />
                      : <X size={20} className="x-icon" />
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="comparison-cta">
          <a href="#" className="btn-primary" style={{ background: '#7CB98B', padding: '14px 32px' }}>
            Download for iOS
          </a>
        </div>
      </div>
    </section>
  );
}
