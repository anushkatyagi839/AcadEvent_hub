import { Link } from 'react-router-dom';
import { Users, Terminal, Brain, Cpu, PenTool } from 'lucide-react';
import './ClubCard.css';

const getIcon = (iconName) => {
  switch (iconName) {
    case 'Terminal': return <Terminal size={32} className="club-icon-svg" />;
    case 'Brain': return <Brain size={32} className="club-icon-svg" />;
    case 'Cpu': return <Cpu size={32} className="club-icon-svg" />;
    case 'PenTool': return <PenTool size={32} className="club-icon-svg" />;
    default: return <Users size={32} className="club-icon-svg" />;
  }
};

const ClubCard = ({ club }) => {
  return (
    <div className="card club-card">
      <div className="club-icon-container">
        {getIcon(club.icon)}
      </div>
      <div className="club-content">
        <h3 className="club-name">{club.name}</h3>
        <p className="club-description">{club.description}</p>
        
        <div className="club-meta">
          <Users size={16} />
          <span>{club.members} Members</span>
        </div>
        
        <Link to={`/clubs/${club.id}`} className="btn btn-outline btn-full club-btn">
          View Club
        </Link>
      </div>
    </div>
  );
};

export default ClubCard;
