import { Calendar, BookOpen, Award, Clock } from 'lucide-react';
import EventCard from '../../components/EventCard';
import { MOCK_EVENTS } from '../../data/mockData';

const Overview = () => {
  const registeredEvents = [MOCK_EVENTS[0], MOCK_EVENTS[1]];
  const recommendedEvents = [MOCK_EVENTS[2], MOCK_EVENTS[3]];

  return (
    <>
      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-icon" style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}>
            <Calendar size={24} />
          </div>
          <div className="stat-info">
            <h3>Registered Events</h3>
            <p className="stat-value">2</p>
          </div>
        </div>
        <div className="stat-card card">
          <div className="stat-icon" style={{ backgroundColor: '#fce7f3', color: '#db2777' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <h3>Joined Clubs</h3>
            <p className="stat-value">1</p>
          </div>
        </div>
        <div className="stat-card card">
          <div className="stat-icon" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
            <Award size={24} />
          </div>
          <div className="stat-info">
            <h3>Certificates</h3>
            <p className="stat-value">3</p>
          </div>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-header-simple">
          <h2>Your Upcoming Events</h2>
          <a href="/student-dashboard/events" className="text-link">View all</a>
        </div>
        <div className="grid grid-2">
          {registeredEvents.map(event => (
            <div key={event.id} className="mini-event-card card">
              <div className="mini-date">
                <span className="month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="day">{new Date(event.date).getDate()}</span>
              </div>
              <div className="mini-info">
                <h4>{event.title}</h4>
                <p><Clock size={14} /> {event.schedule.split(',')[0]}</p>
              </div>
              <a href={`/events/${event.id}`} className="btn btn-outline btn-sm">View</a>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Recommended For You</h2>
        <div className="grid grid-2">
          {recommendedEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Overview;
