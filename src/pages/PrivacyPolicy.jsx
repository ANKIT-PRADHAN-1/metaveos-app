import { useEffect } from 'react';
import './DocumentPage.css';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="document-container">
      <div className="document-header">
        <p className="document-subtitle">Legal</p>
        <h1 className="document-title">Privacy Policy</h1>
        <p className="document-content">Effective Date: April 2026</p>
      </div>

      <div className="document-content glass" style={{ padding: '3rem', borderRadius: '20px' }}>
        <section>
          <h2>Data Collection</h2>
          <p>
            At Metaveos Consultancy Pvt Ltd, we prioritize your privacy and data security. 
            We collect personal information that you voluntarily provide to us when you register on our 
            applications, express an interest in obtaining information about us or our products and services, 
            or otherwise communicate with us.
          </p>
          <p>The personal information that we collect depends on the context of your interactions with us and may include:</p>
          <ul>
            <li>Names, Corporate Emails, and Phone Numbers.</li>
            <li>Information regarding your technical infrastructure and business objectives.</li>
            <li>Usage data and analytical metrics collected passively through cookies.</li>
          </ul>
        </section>

        <section>
          <h2>How We Use Your Information</h2>
          <p>We use personal information collected via our Website for a variety of business purposes described below:</p>
          <ul>
            <li><strong>To facilitate account creation and logon process:</strong> For internal dashboards and portals.</li>
            <li><strong>To send administrative information to you:</strong> Such as product, service, and new feature information and/or information about changes to our terms, conditions, and policies.</li>
            <li><strong>To fulfill and manage your consultation requests:</strong> Resolving application logic and formulating deployment architecture.</li>
            <li><strong>To monitor and analyze trends and usage:</strong> We aggregate metadata to provide optimized user experiences.</li>
          </ul>
        </section>

        <section>
          <h2>Data Security</h2>
          <p>
            We have implemented appropriate technical and organizational security measures strictly designed to protect the security of any personal information we process.
            However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure. 
            We mandate HTTPS connections and enforce rigorous encryption patterns for databases in-rest.
          </p>
        </section>

        <section>
          <h2>Third-Party Services</h2>
          <p>
            We may share your data with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf and require access to such information to do that work.
            Examples include payment processing, data analysis, email delivery, hosting services, customer service, and marketing efforts (e.g., Formspree for forms).
          </p>
        </section>
      </div>
    </div>
  );
}
