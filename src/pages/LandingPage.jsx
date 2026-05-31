import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, ShieldCheck, MapPin, DollarSign } from 'lucide-react';
import EventCard from '../components/EventCard';
import ClubCard from '../components/ClubCard';
import { MOCK_EVENTS, MOCK_CLUBS, MOCK_JOBS, TRUSTED_PARTNERS } from '../data/mockData';
import './LandingPage.css';

const LandingPage = () => {
  const featuredEvents = MOCK_EVENTS.slice(0, 3);
  const featuredClubs = MOCK_CLUBS.slice(0, 4);
  const featuredJobs = MOCK_JOBS.slice(0, 2);

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Disrupt, Participate, and <span className="gradient-text">Elevate</span> Campus Life
            </h1>
            <p className="hero-subtitle">
              The premier campus operations business orchestrating high-fidelity fests, technical innovation challenges, and institutional placement drives at ABC Institute of Technology.
            </p>
            <div className="hero-actions">
              <Link to="/events" className="btn btn-gradient btn-lg">
                Explore Drives & Fests <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link to="/roadmap" className="btn btn-outline btn-lg">
                Placement Portal
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="/startup_pitch_cover.png" 
              alt="Premium startup pitch cover" 
              className="rounded-image shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Featured Drives & Events */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Active Corporate Events & Fests</h2>
              <p className="section-subtitle">Premium innovation drives sponsored by global corporate leaders.</p>
            </div>
            <Link to="/events" className="view-all-link">
              View all events <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-3">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Placement Board Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Campus Placement Opportunities</h2>
              <p className="section-subtitle">
                <span className="badge mr-2"><ShieldCheck size={12} className="mr-2" /> Verified</span> 
                Active openings approved by the ABC Campus Placement Cell.
              </p>
            </div>
            <Link to="/roadmap" className="view-all-link">
              Go to Placement Portal <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="jobs-preview-grid">
            {featuredJobs.map(job => (
              <div key={job.id} className="job-preview-card card">
                <div className="job-header">
                  <img src={job.logo} alt={job.company} className="job-company-logo" />
                  <div className="job-title-info">
                    <h3>{job.title}</h3>
                    <span className="job-company-name">{job.company}</span>
                  </div>
                </div>
                
                <div className="job-meta-row">
                  <div className="job-meta-item">
                    <DollarSign size={16} />
                    <span>{job.stipend}</span>
                  </div>
                  <div className="job-meta-item">
                    <Briefcase size={16} />
                    <span>{job.duration}</span>
                  </div>
                  <div className="job-meta-item">
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                </div>
                
                <p className="job-desc">{job.description}</p>
                
                <Link to={`/roadmap?tab=jobs&apply=${job.id}`} className="btn btn-outline btn-full">
                  Apply on Career Hub <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Recruitment Partners */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center" style={{ display: 'block', marginBottom: '3rem' }}>
            <h2 className="section-title">Trusted Recruitment Partners</h2>
            <p className="section-subtitle">Industry leaders actively hiring from our campus placement drives.</p>
          </div>
          
          <div className="partners-grid">
            {TRUSTED_PARTNERS.map(partner => (
              <div key={partner.id} className="partner-card">
                <img src={partner.logo} alt={partner.name} className="partner-logo" />
                <h4>{partner.name}</h4>
                <p>{partner.recruits}+ Offers Extended</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Innovation Guilds & Clubs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Campus Guilds & Innovation Clubs</h2>
              <p className="section-subtitle">Incubation cells driving advanced engineering and digital design.</p>
            </div>
            <Link to="/clubs" className="view-all-link">
              Explore all clubs <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-4">
            {featuredClubs.map(club => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        </div>
      </section>

      {/* About Operations */}
      <section className="section bg-primary text-white">
        <div className="container about-container">
          <div className="about-content">
            <h2>Synergizing Campus Innovation</h2>
            <p>
              At ABC Institute of Technology, we operate a robust enterprise model connecting top-tier global corporations, campus research centers, and elite student talent. By coordinating structured learning paths, corporate hackathons, and certified placement drives, AcadEvent Hub delivers a working platform that shapes tomorrow&apos;s technology leaders.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container about-container">
          <div className="about-content">
            <h2>Ready to Incubate Your Idea?</h2>
            <p>Get in touch with our event operations cell to coordinate sponsorships, club drives, or placement recruitment schedules.</p>
            <Link to="/contact" className="btn btn-gradient btn-lg mt-6" style={{ marginTop: '2rem' }}>
              Connect with Operations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
