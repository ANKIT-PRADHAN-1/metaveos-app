import { useState, useEffect } from 'react';
import './HireUs.css';

export default function HireUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  // Scroll to top automatically when navigating to this separate route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);
    
    const form = e.target;
    const data = new FormData(form);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/management@chandanbusinessmanagement.com", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus(null), 6000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="hire-us-container">
      <div className="hire-header">
        <h1 className="hire-title">Hire Our <span className="highlight-text">Elite Team</span></h1>
        <p className="hire-subtitle">
          Complete the application to schedule a technical consultation. We review all requests within 24 hours.
        </p>
      </div>
      
      <div className="hire-form-wrapper glass">
        <form onSubmit={handleSubmit} className="hire-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" required placeholder="Jane Doe" className="metallic-input" />
            </div>
            <div className="form-group">
              <label>Company/Organization</label>
              <input type="text" name="company" placeholder="Acme Corp" className="metallic-input" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" required placeholder="jane@example.com" className="metallic-input" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" placeholder="+1 (555) 000-0000" className="metallic-input" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Service Interested In *</label>
              <select name="service" required className="metallic-input" defaultValue="">
                <option value="" disabled>Select a service...</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Data Analysis">Data Analysis</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Growth Marketing">Growth Marketing</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Project Budget Range *</label>
              <select name="budget" required className="metallic-input" defaultValue="">
                <option value="" disabled>Select budget range...</option>
                <option value="Under $5k">Under $5k</option>
                <option value="$5k - $10k">$5k - $10k</option>
                <option value="$10k - $25k">$10k - $25k</option>
                <option value="$25k+">$25k+</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Detailed Project Requirements *</label>
            <textarea 
              name="requirements" 
              required 
              rows="6" 
              placeholder="Tell us about the project scope, timeline, and your core objectives..."
              className="metallic-input"
            ></textarea>
          </div>
          
          <button type="submit" disabled={isSubmitting} className={`primary-btn submit-btn ${isSubmitting ? 'pulsing' : ''}`}>
            {isSubmitting ? 'Sending...' : 'Submit Application'}
          </button>
          
          {formStatus === 'success' && (
            <div className="status-box success-box">
              ✅ Application Submitted Successfully! Our elite team will contact you within 24 hours.
            </div>
          )}
          {formStatus === 'error' && (
            <div className="status-box error-box">
              ❌ Oops! There was a problem submitting your application. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
