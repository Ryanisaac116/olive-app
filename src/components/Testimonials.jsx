import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Megan L.',
    initial: 'M',
    color: '#7CB98B',
    text: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry."
  },
  {
    name: 'Tina B.',
    initial: 'T',
    color: '#5A9E6F',
    text: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy."
  },
  {
    name: 'Lila M.',
    initial: 'L',
    color: '#3A7D5C',
    text: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly."
  }
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <p className="section-label">Testimonials</p>
          <h2>Real Mothers. <span>Real Results.</span></h2>
          <p style={{ color: 'var(--gray-600)', marginTop: 8 }}>
            Join thousands of satisfied parents who trust Olive to help them make healthier choices for their families.
          </p>
        </div>

        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <div className="testi-card" key={i}>
              <div className="testi-stars">
                {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="#D4A853" color="#D4A853" />)}
              </div>
              <p>"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color }}>{t.initial}</div>
                <span className="testi-name">{t.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="testi-link">
          <a href="#">read all 3,147+ reviews →</a>
        </div>
      </div>
    </section>
  );
}
