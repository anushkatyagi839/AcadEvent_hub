import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, ShieldCheck, Send } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Institutional notifications active for: ${email}`);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content-grid">
          
          {/* Column 1: Brand & Verified Badge */}
          <div className="footer-column footer-brand-column">
            <div className="footer-logo">
              <svg className="logo-svg" width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="url(#footer-logo-grad)" />
                <path d="M10 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M22 6V9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <rect x="7" y="8" width="18" height="16" rx="3" stroke="white" strokeWidth="2"/>
                <path d="M7 13H25" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="17" r="1.5" fill="#22D3EE"/>
                <circle cx="16" cy="17" r="1.5" fill="#22D3EE"/>
                <circle cx="20" cy="17" r="1.5" fill="white"/>
                <path d="M11 21H21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7"/>
                <defs>
                  <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7C3AED" />
                    <stop offset="1" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="logo-text">AcadEvent <span className="gradient-text">Hub</span></span>
            </div>
            <p className="footer-desc">
              Official campus events operations and career opportunities management system. Bridging the gap between corporate drives, student fests, and clubs.
            </p>
            <div className="footer-verified-badge">
              <ShieldCheck size={16} className="badge-icon-verified" />
              <span>Placement Cell Approved Portal</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-column">
            <h4 className="footer-col-title">Portal Hub</h4>
            <div className="footer-links-list">
              <a href="/events">Corporate Events</a>
              <a href="/clubs">Campus Club Fests</a>
              <a href="/roadmap">Opportunities & SDE Board</a>
              <a href="/contact">Support Center</a>
            </div>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="footer-column footer-contact-column">
            <h4 className="footer-col-title">Placement Cell</h4>
            <div className="footer-contact-list">
              <div className="contact-item">
                <MapPin size={16} className="contact-icon" />
                <span>Room 102, Innovation Blocks, Campus Campus</span>
              </div>
              <div className="contact-item">
                <Mail size={16} className="contact-icon" />
                <a href="mailto:placements@acadevent.edu">placements@acadevent.edu</a>
              </div>
              <div className="contact-item">
                <Phone size={16} className="contact-icon" />
                <span>+91 (080) 2567-8910</span>
              </div>
            </div>
          </div>

          {/* Column 4: Alerts Signup */}
          <div className="footer-column footer-subscribe-column">
            <h4 className="footer-col-title">Placement Drive Alerts</h4>
            <p className="subscribe-desc">Stay ahead of the curve. Join our newsletter to receive direct alerts about SDE drives, hackathons, and webinars.</p>
            <form onSubmit={handleSubscribe} className="footer-subscribe-form">
              <input 
                type="email" 
                placeholder="Institutional email..." 
                className="subscribe-input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="subscribe-btn" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">&copy; 2026 AcadEvent Hub (Placement Cell Division). All rights reserved.</p>
          <div className="footer-social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon-btn">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon-btn">
              <Github size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-icon-btn">
              <Twitter size={18} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
