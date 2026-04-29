import { Scan, FlaskConical, Lightbulb } from 'lucide-react';

const steps = [
  {
    icon: <Scan />,
    step: 'Step 1',
    title: 'Scan & Detect',
    desc: "Simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan."
  },
  {
    icon: <FlaskConical />,
    step: 'Step 2',
    title: 'Data Analysis & Validation',
    desc: 'After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.'
  },
  {
    icon: <Lightbulb />,
    step: 'Step 3',
    title: 'Actionable Insights & Recommendations',
    desc: 'Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices.'
  }
];

const recipes = [
  'Veggie Spaghetti Squash', 'Chhole (Chickpea Curry)', 'Lentil and Spinach Soup',
  'Stuffed Bell Peppers with Rice', 'Mediterranean Quinoa Salad',
  'Veggie Spaghetti Squash', 'Chhole (Chickpea Curry)', 'Lentil and Spinach Soup',
  'Stuffed Bell Peppers with Rice', 'Mediterranean Quinoa Salad'
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <p className="section-label">How It Works</p>

        <div className="hiw-grid">
          {steps.map((s, i) => (
            <div className="hiw-card" key={i}>
              <div className="hiw-icon">{s.icon}</div>
              <p className="hiw-step">{s.step}</p>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Recipe ticker */}
        <div className="recipe-ticker-wrap" style={{ marginTop: 48 }}>
          <div className="recipe-ticker">
            {[...recipes, ...recipes].map((r, i) => (
              <span className="recipe-chip" key={i}>{r}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
