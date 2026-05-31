import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page container">
      <div className="page-header text-center">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">Have questions? We&apos;d love to hear from you.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info card">
          <h2>Get in Touch</h2>
          <p className="contact-desc">
            Whether you have a question about events, clubs, or the platform, our team is ready to answer all your questions.
          </p>

          <div className="info-item">
            <div className="icon-circle">
              <Mail size={20} />
            </div>
            <div>
              <h3>Email</h3>
              <p>contact@acadeventhub.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-circle">
              <Phone size={20} />
            </div>
            <div>
              <h3>Phone</h3>
              <p>+91 9000000000</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-circle">
              <MapPin size={20} />
            </div>
            <div>
              <h3>Location</h3>
              <p>ABC Institute of Technology Campus</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container card">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="you@college.edu" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-full mt-4">
              <Send size={18} className="mr-2" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
