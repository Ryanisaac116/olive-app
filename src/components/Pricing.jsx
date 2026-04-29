import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="pricing-header">
          <p className="section-label">Pricing</p>
          <h2>Healthy Choices, Honest Pricing</h2>
          <p>Simple, transparent pricing. No hidden fees.</p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <p className="pricing-label">Monthly</p>
            <p className="pricing-price">$14.99<span>/mo</span></p>
            <p className="pricing-period">Billed monthly</p>
            <ul className="pricing-features">
              <li><Check size={18} /> Unlimited Scans</li>
              <li><Check size={18} /> Unlimited Database Searches</li>
              <li><Check size={18} /> Comprehensive Lab-Testing Data</li>
            </ul>
            <button className="pricing-btn pricing-btn-outline">Subscribe</button>
          </div>

          <div className="pricing-card featured">
            <p className="pricing-label">Yearly</p>
            <p className="pricing-price">$69.99<span>/yr</span></p>
            <p className="pricing-period">Billed annually — Save 60%</p>
            <ul className="pricing-features">
              <li><Check size={18} /> Everything in monthly plan</li>
              <li><Check size={18} /> Get 7 months free</li>
              <li><Check size={18} /> 60% Savings</li>
            </ul>
            <button className="pricing-btn pricing-btn-primary">Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
}
