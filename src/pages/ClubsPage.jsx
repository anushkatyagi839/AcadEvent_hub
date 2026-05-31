import React from 'react';
import ClubCard from '../components/ClubCard';
import { MOCK_CLUBS } from '../data/mockData';

const ClubsPage = () => {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: 'calc(100vh - 140px)' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Campus Clubs</h1>
        <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          Join a club to meet like-minded peers, learn new skills, and work on exciting projects.
        </p>
      </div>

      <div className="grid grid-4" style={{ gap: '2rem' }}>
        {MOCK_CLUBS.map(club => (
          <ClubCard key={club.id} club={club} />
        ))}
      </div>
    </div>
  );
};

export default ClubsPage;
