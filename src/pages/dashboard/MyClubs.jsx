import ClubCard from '../../components/ClubCard';
import { MOCK_CLUBS } from '../../data/mockData';

const MyClubs = () => {
  const joinedClubs = [MOCK_CLUBS[0]];

  return (
    <div className="dashboard-section">
      <h2 style={{ marginBottom: '1.5rem' }}>My Joined Clubs</h2>
      <div className="grid grid-2">
        {joinedClubs.map(club => (
          <ClubCard key={club.id} club={club} />
        ))}
        {joinedClubs.length === 0 && (
          <p>You haven&apos;t joined any clubs yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyClubs;
