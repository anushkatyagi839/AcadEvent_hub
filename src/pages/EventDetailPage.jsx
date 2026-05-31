import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_EVENTS } from '../data/mockData';
import { Calendar, Clock, MapPin, ArrowLeft, Ticket } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './EventDetailPage.css';

const EventDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [isRegistered, setIsRegistered] = useState(false);
  
  // Find the event
  const initialEvent = MOCK_EVENTS.find(e => e.id === parseInt(id));
  const [event, setEvent] = useState(initialEvent);

  const [regForm, setRegForm] = useState({
    fullName: user?.name || '',
    regId: '',
    department: 'Computer Science',
    year: '3rd Year',
    mealPreference: 'None',
    agreed: false
  });

  if (!event) {
    return <div className="container text-center" style={{ padding: '8rem 1.5rem' }}><h2>Event not found</h2></div>;
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegForm({
      ...regForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!regForm.agreed) {
      alert("Please agree to the Code of Conduct and Participation Policy.");
      return;
    }
    
    // Simulate live update by incrementing event registration count in state
    setEvent(prev => ({
      ...prev,
      registered: prev.registered + 1
    }));
    setIsRegistered(true);
  };

  // Calculate registration progress percentage
  const progressPercent = Math.min((event.registered / event.capacity) * 100, 100);
  const slotsLeft = Math.max(event.capacity - event.registered, 0);

  // Dynamic booking reference code
  const bookingCode = `AEH-${event.id}0${event.registered + 721}-${Math.floor(100 + Math.random() * 900)}`;

  return (
    <div className="event-detail-page">
      <div className="event-hero" style={{ backgroundImage: `linear-gradient(rgba(9, 13, 22, 0.8), rgba(9, 13, 22, 0.95)), url(${event.image})` }}>
        <div className="container">
          <Link to="/events" className="back-link">
            <ArrowLeft size={20} /> Back to Corporate Events
          </Link>
          <span className="event-badge">{event.category}</span>
          <h1 className="event-title-large">{event.title}</h1>
        </div>
      </div>

      <div className="container detail-content">
        <div className="detail-main">
          <section className="detail-section">
            <h2>About this Event</h2>
            <p>{event.description}</p>
            <p>This innovation drive connects student engineering talent directly with active industry professionals. Sponsors will run assessment tests, evaluate group submissions, and conduct spot placement reviews for top cohorts.</p>
          </section>

          <section className="detail-section">
            <h2>Event Schedule & Timeline</h2>
            <div className="schedule-box">
              <Clock className="schedule-icon" size={24} />
              <p>{event.schedule}</p>
            </div>
          </section>

          <section className="detail-section">
            <h2>Sponsors & Key Speakers</h2>
            <ul className="speakers-list">
              {event.speakers.map((speaker, index) => (
                <li key={index} className="speaker-item">
                  <div className="speaker-avatar">{speaker.charAt(0)}</div>
                  <div>
                    <span style={{ display: 'block' }}>{speaker}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-accent)' }}>Executive Speaker</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="detail-sidebar">
          {isRegistered ? (
            /* Premium Digital E-Ticket */
            <div className="digital-ticket-container">
              <div className="ticket-header-strip">
                <Ticket size={14} className="mr-2" style={{ verticalAlign: 'middle' }} /> Official E-Ticket
              </div>
              
              <div className="ticket-body-info">
                <h3 className="ticket-event-title">{event.title}</h3>
                
                <div className="ticket-meta-fields">
                  <div className="ticket-meta-item">
                    <h4>Attendee</h4>
                    <p>{regForm.fullName}</p>
                  </div>
                  <div className="ticket-meta-item">
                    <h4>ID / REG NO</h4>
                    <p>{regForm.regId || (user ? '2026CS1023' : 'GUEST-USER')}</p>
                  </div>
                  <div className="ticket-meta-item">
                    <h4>Date</h4>
                    <p>{new Date(event.date).toLocaleDateString()}</p>
                  </div>
                  <div className="ticket-meta-item">
                    <h4>Location</h4>
                    <p>Main Innovation Hall</p>
                  </div>
                  <div className="ticket-meta-item">
                    <h4>Department</h4>
                    <p>{regForm.department}</p>
                  </div>
                  <div className="ticket-meta-item">
                    <h4>Meal Preference</h4>
                    <p>{regForm.mealPreference}</p>
                  </div>
                </div>

                {/* Simulated notches */}
                <div className="ticket-divider-notch">
                  <div className="notch-left"></div>
                  <div className="notch-dashed-line"></div>
                  <div className="notch-right"></div>
                </div>
              </div>

              <div className="ticket-scan-footer">
                <div className="barcode-simulated"></div>
                <span className="ticket-booking-id">{bookingCode}</span>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.75rem', margin: '0.5rem 0 0 0', textAlign: 'center' }}>
                  Show barcode at entrance for campus check-in.
                </p>
              </div>
            </div>
          ) : (
            /* Professional Registration Ticket Form */
            <div className="registration-card card">
              <h3>Secure Your Ticket</h3>

              {/* Dynamic Registration Meter */}
              <div className="registration-meter-container">
                <div className="meter-header">
                  <span style={{ color: 'var(--color-accent)' }}>{event.registered} / {event.capacity} Filled</span>
                  <span style={{ color: slotsLeft <= 10 ? 'var(--color-error)' : 'var(--color-text-secondary)' }}>
                    {slotsLeft <= 10 ? `⚠️ Only ${slotsLeft} left!` : `${slotsLeft} slots available`}
                  </span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
              </div>

              <div className="meta-list">
                <div className="meta-item-large">
                  <Calendar size={20} />
                  <div>
                    <strong>Scheduled Date</strong>
                    <p>{new Date(event.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="meta-item-large">
                  <MapPin size={20} />
                  <div>
                    <strong>Location</strong>
                    <p>Main Innovation Cell Auditorium</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleRegisterSubmit} className="auth-form" style={{ marginTop: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="reg-name">Attendee Name</label>
                  <input 
                    type="text" 
                    id="reg-name" 
                    name="fullName"
                    required
                    placeholder="John Doe"
                    value={regForm.fullName}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="reg-id">Student Reg ID</label>
                  <input 
                    type="text" 
                    id="reg-id" 
                    name="regId"
                    required
                    placeholder="2026CS1023"
                    value={regForm.regId}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label htmlFor="reg-dept">Department</label>
                    <select 
                      id="reg-dept" 
                      name="department"
                      value={regForm.department}
                      onChange={handleFormChange}
                    >
                      <option value="Computer Science">CSE</option>
                      <option value="Information Tech">IT</option>
                      <option value="Electronics & Comm">ECE</option>
                      <option value="Mechanical Eng">ME</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-year">Year</label>
                    <select 
                      id="reg-year" 
                      name="year"
                      value={regForm.year}
                      onChange={handleFormChange}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="reg-meal">Dietary / Meal Preference</label>
                  <select 
                    id="reg-meal" 
                    name="mealPreference"
                    value={regForm.mealPreference}
                    onChange={handleFormChange}
                  >
                    <option value="None">No Meals / Not Required</option>
                    <option value="Vegetarian">Vegetarian Pack</option>
                    <option value="Non-Vegetarian">Non-Vegetarian Pack</option>
                    <option value="Vegan">Vegan Pack</option>
                  </select>
                </div>

                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '0.5rem', margin: '0.5rem 0' }}>
                  <input 
                    type="checkbox" 
                    id="reg-agree" 
                    name="agreed"
                    checked={regForm.agreed}
                    onChange={handleFormChange}
                    style={{ marginTop: '0.25rem', width: 'auto', cursor: 'pointer' }}
                    required
                  />
                  <label htmlFor="reg-agree" style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', cursor: 'pointer', userSelect: 'none' }}>
                    I agree to the Event Code of Conduct and ABC Institute participation policies.
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-gradient btn-full btn-large"
                  disabled={event.registered >= event.capacity}
                >
                  {event.registered >= event.capacity ? 'Registration Full' : 'Confirm Registration'}
                </button>
              </form>

              {/* Recent Signups Feed */}
              <div className="recent-signups">
                <h4>Recently Registered</h4>
                <div className="signup-avatars-list">
                  {event.recentRegistrants.slice(0, 4).map((name, index) => {
                    const initials = name.split(' ').map(n => n.charAt(0)).join('');
                    return (
                      <div key={index} className="signup-avatar-bubble" title={name}>
                        {initials}
                      </div>
                    );
                  })}
                  <span className="signup-avatars-caption">+{slotsLeft} remaining spots</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;
