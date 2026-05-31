import EventCard from '../../components/EventCard';
import { MOCK_EVENTS } from '../../data/mockData';

const MyEvents = () => {
  const registeredEvents = [MOCK_EVENTS[0], MOCK_EVENTS[1]];

  return (
    <div className="dashboard-section">
      <h2 style={{ marginBottom: '1.5rem' }}>My Registered Events</h2>
      <div className="grid grid-2">
        {registeredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default MyEvents;
