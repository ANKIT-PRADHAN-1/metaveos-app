import { useState } from 'react';
import './Contact.css';
import './Home.css'; /* page-transition */

export default function Contact() {
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch("https://formsubmit.co/ajax/management@chandanbusinessmanagement.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="contact-section page-transition">
      <div className="contact-container">
        <div className="contact-accent-line"></div>
        <h2 className="contact-title">Let's Build the Future</h2>
        <p className="contact-desc">
          Collaborate with our elite technical team to scale your vision. <br />
          Or email us at: <a href="mailto:management@chandanbusinessmanagement.com" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>management@chandanbusinessmanagement.com</a>
        </p>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label className="form-label">Corporate Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
              placeholder="contact@company.com" 
              className="form-input" 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Project Brief</label>
            <textarea 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required 
              placeholder="Technical requirements..." 
              className="form-textarea"
            ></textarea>
          </div>
          <button type="submit" disabled={status === 'loading'} className={`submit-btn ${status === 'loading' ? 'pulsing' : ''}`}>
            {status === 'loading' ? 'Sending...' : 'Initiate Contact'}
          </button>

          {status === 'success' && (
            <div className="status-box success-box">
              ✅ Message Sent Successfully! Our elite team will contact you within 24 hours.
            </div>
          )}
          {status === 'error' && (
            <div className="status-box error-box">
              ❌ Oops! Something went wrong. Please try again.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
