import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DocumentPage.css';

export default function SupportCenter() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="document-container">
      <div className="document-header">
        <p className="document-subtitle">Client Support</p>
        <h1 className="document-title">Support Center</h1>
        <p className="document-content">How can our engineering and marketing teams assist you?</p>
      </div>

      <div className="document-content">
        <section>
          <h2>Frequently Asked Questions (FAQ)</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I request a technical consultation?</h3>
              <p>
                Navigate to the <Link to="/hire-us" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>Hire Us</Link> page, 
                fill out the comprehensive requirements form, and provide your budget and technical objectives. Our elite lead engineers will review it and reply within 24 hours.
              </p>
            </div>

            <div className="faq-item">
              <h3>What are your standard project timelines?</h3>
              <p>
                A standard Full-Stack Web Application takes between 4 to 8 weeks depending on backend complexity and 
                third-party API integrations. Marketing and basic UI prototypes can be deployed within 1 to 3 weeks.
              </p>
            </div>

            <div className="faq-item">
              <h3>Do you provide post-deployment support?</h3>
              <p>
                Absolutely. We offer tailored Monthly Retainer Packages that include server-cost management, continuous CI/CD 
                pipeline integration, cybersecurity patching, and ongoing marketing metric analysis.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>What tech stack does Metaveos specialize in?</h3>
              <p>
                Our core expertise lies in React/Next.js/Node.js ecosystems, Python (AI Models), standard relational/non-relational SQL (MongoDB/PostgreSQL), and complex AWS cloud infrastructure.
              </p>
            </div>
          </div>
        </section>

        <section className="support-cta">
          <h2>Still Need Help?</h2>
          <p style={{ marginBottom: '2rem' }}>Our elite operations hub is ready to assist you closely with any architectural blockers or queries.</p>
          <Link to="/hire-us" className="custom-btn btn-primary" style={{ padding: '1rem 3rem' }}>
            Open a Support Ticket
          </Link>
        </section>
      </div>
    </div>
  );
}
