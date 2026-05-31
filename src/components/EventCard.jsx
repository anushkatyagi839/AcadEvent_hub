import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, Users, ArrowRight } from 'lucide-react';
import './EventCard.css';

const EventCard = ({ event }) => {
  return (
    <div className="card event-card">
      <div className="event-image">
        <img src={event.image} alt={event.title} />
        <span className="event-category">{event.category}</span>
      </div>
      <div className="event-content">
        <h3 className="event-title">{event.title}</h3>
        <p className="event-description">{event.description}</p>
        
        <div className="event-meta">
          <div className="meta-item">
            <CalendarIcon size={16} />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="meta-item">
            <Users size={16} />
            <span>{event.registered} / {event.capacity} registered</span>
          </div>
        </div>
        
        <Link to={`/events/${event.id}`} className="btn btn-outline btn-full">
          View Details <ArrowRight size={16} className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
