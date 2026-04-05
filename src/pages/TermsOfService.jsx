import { useEffect } from 'react';
import './DocumentPage.css';

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="document-container">
      <div className="document-header">
        <p className="document-subtitle">Legal</p>
        <h1 className="document-title">Terms of Service</h1>
        <p className="document-content">Effective Date: April 2026</p>
      </div>

      <div className="document-content glass" style={{ padding: '3rem', borderRadius: '20px' }}>
        <section>
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing or using the services provided by Metaveos Consultancy Pvt Ltd, you agree to 
            be bound by these Terms of Service. If you do not agree, you must not access or use our services. 
            These terms regulate your relationship with our consulting engineers and digital platforms.
          </p>
        </section>

        <section>
          <h2>User Obligations</h2>
          <p>As a user or corporate entity engaging with our services, you agree to:</p>
          <ul>
            <li>Provide accurate and precise information regarding technical requirements and architectural constraints during consultation phases.</li>
            <li>Maintain the confidentiality of any private deployment keys or proprietary algorithms we share during our engagement.</li>
            <li>Refrain from utilizing our application frameworks or marketing assets for unauthorized, illicit, or legally compromised activities.</li>
          </ul>
        </section>

        <section>
          <h2>Intellectual Property Rights</h2>
          <p>
            Unless otherwise agreed upon in a tailored Master Service Agreement (MSA), all source files, compiled code, 
            design assets, marketing templates, and architectural diagrams produced by Metaveos remain the intellectual 
            property of Metaveos Consultancy until full invoicing clears. Upon payment, distribution and IP rights map to 
            the individual agreements executed by both parties.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>
          <p>
            In no event shall Metaveos Consultancy Pvt Ltd, nor its directors, employees, partners, agents, suppliers, 
            or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including 
            without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
          </p>
          <ul>
            <li>Your access to or use of or inability to access or use the Service;</li>
            <li>Any conduct or content of any third party on the Service;</li>
            <li>Any critical bugs, downtime, or security breaches from third-party server environments hosting the delivered infrastructure.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
