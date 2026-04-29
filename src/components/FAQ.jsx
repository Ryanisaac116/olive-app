import { useState } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'What is the Food Scanner App and how does it work?',
    a: 'Olive is a food scanner app that lets you scan product barcodes to instantly analyze ingredients. It compares them against our extensive database and provides a health score out of 100, flags harmful additives, and suggests healthier alternatives — all backed by holistic health experts.'
  },
  {
    q: 'How does Olive ensure the accuracy of the Food Scanner App results?',
    a: 'We maintain an extensive, regularly updated database of over 1 million products. Our scoring system is developed by registered holistic health experts, and we use independent lab testing data to verify product claims and detect hidden ingredients.'
  },
  {
    q: 'Which products can I scan with the Food Scanner App?',
    a: 'You can scan virtually any packaged food product with a barcode. Our database contains over 1 million products and is growing daily. If a product isn\'t found, you can request it be added and we\'ll typically have it available within 24-48 hours.'
  },
  {
    q: "Can the Food Scanner App be customized to my family's dietary needs?",
    a: 'Yes! Olive allows you to set dietary preferences and allergies for each family member. The app will then personalize its recommendations and alerts based on your family\'s specific needs, whether that includes gluten-free, dairy-free, or other dietary requirements.'
  },
  {
    q: 'Is my data secure when I use Olive?',
    a: 'Absolutely. We take data privacy seriously. Your personal information and scanning history are encrypted and stored securely. We never sell your data to third parties, and we never monetize through brand deals or affiliate links.'
  },
  {
    q: 'When will the Android version of the Food Scanner App be available?',
    a: 'We\'re actively developing the Android version of Olive. Sign up for our newsletter to be the first to know when it launches. In the meantime, Olive is available on iOS devices through the App Store.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-header">
          <p className="section-label">FAQ</p>
          <h2>Frequently Asked Questions by Parents</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className="faq-item" key={i}>
              <button
                className={`faq-question ${openIndex === i ? 'open' : ''}`}
                onClick={() => toggle(i)}
              >
                {faq.q}
                <Plus size={24} />
              </button>
              <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
