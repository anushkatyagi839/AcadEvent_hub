import React, { useState } from 'react';
import EventCard from '../components/EventCard';
import { MOCK_EVENTS } from '../data/mockData';
import { Filter } from 'lucide-react';
import './EventsPage.css';

const EventsPage = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Tech', 'Cultural', 'Fest', 'Workshop'];
  
  const filteredEvents = filter === 'All' 
    ? MOCK_EVENTS 
    : MOCK_EVENTS.filter(event => event.category === filter);

  return (
    <div className="events-page container">
      <div className="page-header">
        <h1 className="page-title">Discover Events</h1>
        <p className="page-subtitle">Find and register for the best events happening on campus.</p>
      </div>

      <div className="filters-section">
        <div className="filter-header">
          <Filter size={20} />
          <span>Filter by Category:</span>
        </div>
        <div className="filter-buttons">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`btn filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-3">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
        {filteredEvents.length === 0 && (
          <div className="no-events">
            <p>No events found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
