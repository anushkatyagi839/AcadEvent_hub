import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_CLUBS, MOCK_EVENTS } from '../data/mockData';
import { ArrowLeft, Users, Terminal, Brain, Cpu, PenTool, CheckCircle } from 'lucide-react';
import EventCard from '../components/EventCard';
import './ClubDetailPage.css';

const getIcon = (iconName) => {
  switch (iconName) {
    case 'Terminal': return <Terminal size={48} className="club-detail-icon-svg" />;
    case 'Brain': return <Brain size={48} className="club-detail-icon-svg" />;
    case 'Cpu': return <Cpu size={48} className="club-detail-icon-svg" />;
    case 'PenTool': return <PenTool size={48} className="club-detail-icon-svg" />;
    default: return <Users size={48} className="club-detail-icon-svg" />;
  }
};

const ClubDetailPage = () => {
  const { id } = useParams();
  const club = MOCK_CLUBS.find(c => c.id === parseInt(id));
  const [isJoined, setIsJoined] = useState(false);

  if (!club) {
    return <div className="container" style={{ padding: '4rem 1.5rem' }}>Club not found</div>;
  }

  // Find events hosted by this club (mocking: let's just show the first 2 events)
  const clubEvents = MOCK_EVENTS.slice(0, 2);

  const handleJoin = () => {
    setIsJoined(true);
  };

  return (
    <div className="club-detail-page">
      <div className="club-hero">
        <div className="container">
          <Link to="/clubs" className="back-link">
            <ArrowLeft size={20} /> Back to Clubs
          </Link>
          <div className="club-hero-content">
            <div className="club-detail-icon-container">
              {getIcon(club.icon)}
            </div>
            <div className="club-hero-info">
              <h1 className="club-title-large">{club.name}</h1>
              <div className="club-hero-meta">
                <Users size={18} />
                <span>{club.members} Members</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container club-main-content">
        <div className="club-main">
          <section className="club-section">
            <h2>About the Club</h2>
            <p className="club-description-large">{club.description}</p>
            <p>Welcome to the {club.name}! We are a community of passionate individuals dedicated to learning, building, and growing together. Join us to participate in workshops, projects, and networking events.</p>
          </section>

          <section className="club-section">
            <h2>Events Hosted by {club.name}</h2>
            <div className="grid grid-2">
              {clubEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        </div>

        <div className="club-sidebar">
          <div className="card club-action-card">
            <h3>Join the Community</h3>
            <p>Get access to exclusive events, mentorship, and project collaborations.</p>
            
            {isJoined ? (
              <div className="joined-success">
                <CheckCircle size={24} />
                <span>You are a member!</span>
              </div>
            ) : (
              <button className="btn btn-primary btn-full btn-large" onClick={handleJoin}>
                Join Club
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClubDetailPage;
