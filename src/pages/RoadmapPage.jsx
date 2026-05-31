import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  ChevronRight, Code, Brain, Sparkles, Briefcase, Award, TrendingUp, 
  Search, ShieldCheck, X, CheckCircle, Send, UserCheck, ArrowRight 
} from 'lucide-react';
import { MOCK_JOBS, TRUSTED_PARTNERS } from '../data/mockData';
import './RoadmapPage.css';

const ROADMAPS = {
  developer: {
    title: 'Software Developer Path',
    icon: <Code size={24} />,
    color: '#3b82f6',
    stages: [
      {
        level: 'Beginner',
        title: 'Web Fundamentals',
        items: ['HTML, CSS, JavaScript Basics', 'Version Control (Git)', 'Basic Data Structures']
      },
      {
        level: 'Intermediate',
        title: 'Frontend/Backend Frameworks',
        items: ['React or Vue.js', 'Node.js & Express', 'Relational Databases (SQL)']
      },
      {
        level: 'Advanced',
        title: 'System Design & DevOps',
        items: ['Microservices Architecture', 'Docker & Kubernetes', 'CI/CD Pipelines']
      }
    ]
  },
  aiml: {
    title: 'AI/ML Path',
    icon: <Brain size={24} />,
    color: '#8b5cf6',
    stages: [
      {
        level: 'Beginner',
        title: 'Math & Programming',
        items: ['Linear Algebra & Calculus', 'Python Programming', 'Data Manipulation (Pandas)']
      },
      {
        level: 'Intermediate',
        title: 'Core Machine Learning',
        items: ['Supervised & Unsupervised Learning', 'Scikit-Learn', 'Model Evaluation']
      },
      {
        level: 'Advanced',
        title: 'Deep Learning',
        items: ['Neural Networks', 'TensorFlow / PyTorch', 'Computer Vision / NLP']
      }
    ]
  },
  genai: {
    title: 'Generative AI Path',
    icon: <Sparkles size={24} />,
    color: '#ec4899',
    stages: [
      {
        level: 'Beginner',
        title: 'Prompt Engineering',
        items: ['Understanding LLMs', 'Advanced Prompting Techniques', 'API Integrations (OpenAI)']
      },
      {
        level: 'Intermediate',
        title: 'RAG & Fine-Tuning',
        items: ['Vector Databases', 'Retrieval-Augmented Generation', 'LoRA / PEFT basics']
      },
      {
        level: 'Advanced',
        title: 'Agentic Systems',
        items: ['LangChain / LlamaIndex', 'Multi-Agent Systems', 'Deploying Custom Models']
      }
    ]
  }
};

const RoadmapPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'jobs';
  
  const [activeTab, setActiveTab] = useState(initialTab);
  const [activePath, setActivePath] = useState('developer');
  
  // Job Board States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  
  const [currentFormStep, setCurrentFormStep] = useState(1);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [resumeVerified, setResumeVerified] = useState(false);
  const [parserStatusText, setParserStatusText] = useState('');

  const [applyFormData, setApplyFormData] = useState({
    name: '',
    email: '',
    phone: '',
    regNo: '',
    cgpa: '',
    batch: '2026',
    department: 'Computer Science',
    resumeFile: null,
    coverNote: '',
    agreed: false,
    linkedin: '',
    github: '',
    backlogs: '0',
    selectedSkills: [],
    waiverNote: '',
    workMode: 'Hybrid'
  });

  const getRequiredCGPA = () => {
    if (!selectedJob || !selectedJob.eligibility) return 0;
    const match = selectedJob.eligibility.match(/CGPA\s*>=\s*([0-9.]+)/i);
    return match ? parseFloat(match[1]) : 0;
  };

  const isEligible = () => {
    const reqCGPA = getRequiredCGPA();
    if (!reqCGPA || !applyFormData.cgpa) return true;
    return parseFloat(applyFormData.cgpa) >= reqCGPA;
  };

  const getJobSkillsList = () => {
    if (!selectedJob || !selectedJob.skills) return [];
    return selectedJob.skills.split(',').map(s => s.trim());
  };

  const handleSkillToggle = (skill) => {
    setApplyFormData(prev => {
      const skills = prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill];
      return { ...prev, selectedSkills: skills };
    });
  };

  const handleSimulatedUpload = () => {
    setIsParsingResume(true);
    setParserStatusText('Connecting to secure verification server...');
    
    setTimeout(() => {
      setParserStatusText('Scanning resume document layout...');
    }, 400);

    setTimeout(() => {
      setParserStatusText('Matching academic credentials against Placement Database...');
    }, 800);

    setTimeout(() => {
      setIsParsingResume(false);
      setResumeVerified(true);
      
      const jobSkills = getJobSkillsList();
      setApplyFormData(prev => ({
        ...prev,
        resumeFile: `Resume_${prev.name.replace(/\s+/g, '') || 'Student'}_Verified.pdf`,
        selectedSkills: jobSkills.slice(0, Math.ceil(jobSkills.length * 0.75))
      }));
    }, 1200);
  };

  const handleRemoveFile = () => {
    setResumeVerified(false);
    setApplyFormData(prev => ({
      ...prev,
      resumeFile: null,
      selectedSkills: []
    }));
  };

  // Watch for job query parameter to trigger direct application popup (from landing page link)
  useEffect(() => {
    const jobParamId = searchParams.get('apply');
    if (jobParamId) {
      const job = MOCK_JOBS.find(j => j.id === parseInt(jobParamId));
      if (job) {
        handleApplyClick(job);
      }
    }
  }, [searchParams]);

  // Sync tab status with URL query
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
  };

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
    setApplicationSubmitted(false);
    setCurrentFormStep(1);
    setResumeVerified(false);
    setIsParsingResume(false);
    setApplyFormData({
      name: '',
      email: '',
      phone: '',
      regNo: '',
      cgpa: '',
      batch: '2026',
      department: 'Computer Science',
      resumeFile: null,
      coverNote: '',
      agreed: false,
      linkedin: '',
      github: '',
      backlogs: '0',
      selectedSkills: [],
      waiverNote: '',
      workMode: 'Hybrid'
    });
  };

  const handleNextStep = () => {
    if (currentFormStep === 1) {
      if (!applyFormData.name || !applyFormData.email || !applyFormData.phone) {
        alert('Please fill out Name, Email and Phone Number.');
        return;
      }
    } else if (currentFormStep === 2) {
      if (!applyFormData.regNo || !applyFormData.cgpa) {
        alert('Please fill out Registration ID and CGPA.');
        return;
      }
    }
    setCurrentFormStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setCurrentFormStep(prev => prev - 1);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applyFormData.resumeFile) {
      alert('Please upload your verified resume.');
      return;
    }
    setApplicationSubmitted(true);
  };

  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.skills.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'All' || job.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="roadmap-page container">
      <div className="page-header text-center">
        <h1 className="page-title">Careers & Opportunities Hub</h1>
        <p className="page-subtitle">Unified campus portal for placements, verified career pathways, and learning roadmaps.</p>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-navigation">
        <button 
          className={`tab-nav-btn ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => handleTabChange('jobs')}
        >
          <Briefcase size={18} /> Approved Job Board
        </button>
        <button 
          className={`tab-nav-btn ${activeTab === 'roadmaps' ? 'active' : ''}`}
          onClick={() => handleTabChange('roadmaps')}
        >
          <Award size={18} /> Career Roadmaps
        </button>
        <button 
          className={`tab-nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => handleTabChange('stats')}
        >
          <TrendingUp size={18} /> Recruitment Drive Stats
        </button>
      </div>

      {/* Tab 1: Approved Job Board */}
      {activeTab === 'jobs' && (
        <div>
          {/* Job Filter Bar */}
          <div className="job-filter-bar">
            <div className="search-wrapper">
              <Search className="search-icon-inside" size={20} />
              <input 
                type="text" 
                placeholder="Search jobs, skills, or companies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select 
              className="filter-select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Tech">Technology / SDE</option>
              <option value="Consulting">Consulting / Analyst</option>
              <option value="Design">Digital Design / UI-UX</option>
            </select>
          </div>

          {/* Jobs Listing */}
          <div className="jobs-grid">
            {filteredJobs.map(job => (
              <div key={job.id} className="job-card card">
                <div className="job-logo-container">
                  <img src={job.logo} alt={job.company} className="job-logo-img" />
                </div>
                
                <div className="job-body">
                  <div className="job-card-header">
                    <div className="job-card-title">
                      <h3>{job.title}</h3>
                      <span className="job-card-company">{job.company}</span>
                    </div>
                    <span className="job-badge-tag">{job.type}</span>
                  </div>

                  <div className="job-details-grid">
                    <div className="job-detail-card-item">
                      <h4>CTC / Stipend</h4>
                      <p>{job.stipend}</p>
                    </div>
                    <div className="job-detail-card-item">
                      <h4>Duration</h4>
                      <p>{job.duration}</p>
                    </div>
                    <div className="job-detail-card-item">
                      <h4>Location</h4>
                      <p>{job.location}</p>
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-light)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Job Description</h4>
                    <p style={{ fontSize: '0.925rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>{job.description}</p>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-light)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Required Tech Stack & Eligibility</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-accent)', fontWeight: 500, margin: '0 0 0.25rem 0' }}>💡 Skills: {job.skills}</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 0 }}>🎓 Eligibility: {job.eligibility}</p>
                  </div>

                  <div className="flex-between">
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                      Application Deadline: <strong style={{ color: 'var(--color-error)' }}>{job.deadline}</strong>
                    </span>
                    <button 
                      className="btn btn-gradient"
                      onClick={() => handleApplyClick(job)}
                    >
                      Apply Now <ArrowRight size={16} className="ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="card text-center" style={{ padding: '3rem 1.5rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem', margin: 0 }}>No matching placement drives found. Try adjusting your query filters.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Career Roadmaps */}
      {activeTab === 'roadmaps' && (
        <div className="roadmap-layout">
          <div className="roadmap-sidebar">
            {Object.entries(ROADMAPS).map(([key, data]) => (
              <button
                key={key}
                className={`path-btn ${activePath === key ? 'active' : ''}`}
                onClick={() => setActivePath(key)}
              >
                <span className="path-icon" style={{ color: data.color }}>{data.icon}</span>
                {data.title}
              </button>
            ))}
          </div>

          <div className="roadmap-content">
            <div className="roadmap-header" style={{ borderBottomColor: ROADMAPS[activePath].color }}>
              <span className="path-icon-large" style={{ color: ROADMAPS[activePath].color }}>
                {ROADMAPS[activePath].icon}
              </span>
              <h2>{ROADMAPS[activePath].title}</h2>
            </div>

            <div className="timeline">
              {ROADMAPS[activePath].stages.map((stage, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker" style={{ backgroundColor: ROADMAPS[activePath].color }}>
                    {index + 1}
                  </div>
                  <div className="timeline-content card">
                    <span className="stage-level" style={{ color: ROADMAPS[activePath].color }}>
                      {stage.level}
                    </span>
                    <h3>{stage.title}</h3>
                    <ul className="stage-list">
                      {stage.items.map((item, i) => (
                        <li key={i}>
                          <ChevronRight size={16} className="list-icon" style={{ color: ROADMAPS[activePath].color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Recruitment Drive Stats */}
      {activeTab === 'stats' && (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="grid grid-3" style={{ marginBottom: '3.5rem' }}>
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem' }}>
              <TrendingUp size={36} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Highest Package Secured</h3>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-text-primary)', margin: 0 }}>₹44.2 LPA</p>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Amazon SDE Co-op placement</span>
            </div>
            
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem' }}>
              <ShieldCheck size={36} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Drive Placement Rate</h3>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-success)', margin: 0 }}>92.4%</p>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>B.Tech 2025 Graduating Cohort</span>
            </div>

            <div className="card text-center" style={{ padding: '2.5rem 1.5rem' }}>
              <UserCheck size={36} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>Verified Partners</h3>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-text-primary)', margin: 0 }}>45+ Corp</p>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Active recruitment agreements</span>
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>Key Corporate Placements</h2>
          <div className="card" style={{ padding: '0.5rem', overflowX: 'auto' }}>
            <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <th style={{ padding: '1rem', color: 'var(--color-text-primary)' }}>Partner Company</th>
                  <th style={{ padding: '1rem', color: 'var(--color-text-primary)' }}>Drives Conducted</th>
                  <th style={{ padding: '1rem', color: 'var(--color-text-primary)' }}>Offers Extended</th>
                  <th style={{ padding: '1rem', color: 'var(--color-text-primary)' }}>Average Package</th>
                </tr>
              </thead>
              <tbody>
                {TRUSTED_PARTNERS.map(partner => (
                  <tr key={partner.id} style={{ borderBottom: '1px solid rgba(15,23,42,0.03)' }}>
                    <td style={{ padding: '1.25rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      <img src={partner.logo} alt={partner.name} style={{ width: '32px', height: '32px', objectFit: 'contain', background: 'white', padding: '2px', borderRadius: '4px' }} />
                      {partner.name}
                    </td>
                    <td style={{ padding: '1.25rem 1rem', color: 'var(--color-text-secondary)' }}>{partner.drives} Drives</td>
                    <td style={{ padding: '1.25rem 1rem', fontWeight: 600, color: 'var(--color-accent)' }}>{partner.recruits}+ Offers</td>
                    <td style={{ padding: '1.25rem 1rem', color: 'var(--color-text-primary)' }}>
                      {partner.name === 'Google' || partner.name === 'NVIDIA' ? '₹18.5 LPA' : '₹12.0 LPA'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* QUICK APPLY MODAL */}
      {showApplyModal && selectedJob && (
        <div className="apply-modal-backdrop" onClick={() => setShowApplyModal(false)}>
          <div className="apply-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowApplyModal(false)}>
              <X size={24} />
            </button>

            {!applicationSubmitted ? (
              <>
                <div className="modal-header">
                  <div className="modal-header-logo-title">
                    <img src={selectedJob.logo} alt={selectedJob.company} style={{ width: '48px', height: '48px', objectFit: 'contain', background: 'white', padding: '4px', borderRadius: '6px' }} />
                    <div style={{ textAlign: 'left' }}>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: 'var(--color-text-primary)' }}>Quick Apply</h2>
                      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                        Application for <strong style={{ color: 'var(--color-primary)' }}>{selectedJob.title}</strong> at {selectedJob.company}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Stepper */}
                <div className="form-stepper">
                  <div className={`step-item ${currentFormStep >= 1 ? 'active' : ''} ${currentFormStep > 1 ? 'completed' : ''}`}>
                    <span className="step-number">{currentFormStep > 1 ? '✓' : '1'}</span>
                    <span className="step-label">Contact</span>
                  </div>
                  <div className="step-divider"></div>
                  <div className={`step-item ${currentFormStep >= 2 ? 'active' : ''} ${currentFormStep > 2 ? 'completed' : ''}`}>
                    <span className="step-number">{currentFormStep > 2 ? '✓' : '2'}</span>
                    <span className="step-label">Academic</span>
                  </div>
                  <div className="step-divider"></div>
                  <div className={`step-item ${currentFormStep >= 3 ? 'active' : ''}`}>
                    <span className="step-number">3</span>
                    <span className="step-label">Verify</span>
                  </div>
                </div>

                <form onSubmit={handleApplySubmit} className="auth-form" style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '0.5rem', marginTop: '1rem' }}>
                  
                  {/* Step 1: Contact Details */}
                  {currentFormStep === 1 && (
                    <div className="step-content-pane">
                      <h3 className="step-section-title">Personal & Social Details</h3>
                      
                      <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                          <label htmlFor="modal-name">Full Name *</label>
                          <input 
                            type="text" 
                            id="modal-name" 
                            required 
                            placeholder="e.g. John Doe"
                            value={applyFormData.name}
                            onChange={(e) => setApplyFormData({ ...applyFormData, name: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-email">Institutional Email *</label>
                          <input 
                            type="email" 
                            id="modal-email" 
                            required 
                            placeholder="e.g. johndoe@college.edu"
                            value={applyFormData.email}
                            onChange={(e) => setApplyFormData({ ...applyFormData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                          <label htmlFor="modal-phone">Phone Number *</label>
                          <input 
                            type="tel" 
                            id="modal-phone" 
                            required 
                            placeholder="+91 90000 00000"
                            value={applyFormData.phone}
                            onChange={(e) => setApplyFormData({ ...applyFormData, phone: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-workmode">Preferred Work Mode</label>
                          <select 
                            id="modal-workmode"
                            value={applyFormData.workMode}
                            onChange={(e) => setApplyFormData({ ...applyFormData, workMode: e.target.value })}
                          >
                            <option value="On-site">On-site (Office)</option>
                            <option value="Hybrid">Hybrid Model</option>
                            <option value="Remote">100% Remote</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                          <label htmlFor="modal-linkedin">LinkedIn Profile URL</label>
                          <input 
                            type="url" 
                            id="modal-linkedin" 
                            placeholder="https://linkedin.com/in/username"
                            value={applyFormData.linkedin}
                            onChange={(e) => setApplyFormData({ ...applyFormData, linkedin: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-github">GitHub Profile URL</label>
                          <input 
                            type="url" 
                            id="modal-github" 
                            placeholder="https://github.com/username"
                            value={applyFormData.github}
                            onChange={(e) => setApplyFormData({ ...applyFormData, github: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="modal-actions-footer" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                        <button type="button" className="btn btn-gradient" onClick={handleNextStep}>
                          Next Step: Academic Profile <ChevronRight size={16} className="ml-2" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Academic Profile & Technical Skills */}
                  {currentFormStep === 2 && (
                    <div className="step-content-pane">
                      <h3 className="step-section-title">Academic & Technical Records</h3>
                      
                      <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                          <label htmlFor="modal-reg">College Registration ID *</label>
                          <input 
                            type="text" 
                            id="modal-reg" 
                            required 
                            placeholder="e.g. 2026CS1087"
                            value={applyFormData.regNo}
                            onChange={(e) => setApplyFormData({ ...applyFormData, regNo: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-cgpa">Current Cumulative CGPA *</label>
                          <input 
                            type="number" 
                            step="0.01" 
                            min="0"
                            max="10"
                            id="modal-cgpa" 
                            required 
                            placeholder="e.g. 8.75"
                            value={applyFormData.cgpa}
                            onChange={(e) => setApplyFormData({ ...applyFormData, cgpa: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                          <label htmlFor="modal-dept">Department *</label>
                          <select 
                            id="modal-dept"
                            value={applyFormData.department}
                            onChange={(e) => setApplyFormData({ ...applyFormData, department: e.target.value })}
                          >
                            <option value="Computer Science">CSE</option>
                            <option value="Information Tech">IT</option>
                            <option value="Electronics & Comm">ECE</option>
                            <option value="Mechanical Eng">ME</option>
                            <option value="Electrical Eng">EE</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-batch">Graduation Year *</label>
                          <select 
                            id="modal-batch"
                            value={applyFormData.batch}
                            onChange={(e) => setApplyFormData({ ...applyFormData, batch: e.target.value })}
                          >
                            <option value="2025">2025 Batch</option>
                            <option value="2026">2026 Batch</option>
                            <option value="2027">2027 Batch</option>
                            <option value="2028">2028 Batch</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="modal-backlogs">Active Backlogs</label>
                          <select 
                            id="modal-backlogs"
                            value={applyFormData.backlogs}
                            onChange={(e) => setApplyFormData({ ...applyFormData, backlogs: e.target.value })}
                          >
                            <option value="0">0 Backlogs</option>
                            <option value="1">1 Backlog</option>
                            <option value="2">2 Backlogs</option>
                            <option value="3+">3+ Backlogs</option>
                          </select>
                        </div>
                      </div>

                      {/* CGPA Eligibility Warning Dialog */}
                      {!isEligible() && (
                        <div className="eligibility-warning-box" style={{
                          background: 'rgba(225, 29, 72, 0.05)',
                          border: '1px solid rgba(225, 29, 72, 0.15)',
                          borderRadius: 'var(--radius-md)',
                          padding: '1rem',
                          marginBottom: '1rem'
                        }}>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                            <div>
                              <h4 style={{ margin: 0, color: 'var(--color-error)', fontSize: '0.9rem', fontWeight: 600 }}>CGPA Criteria Warning</h4>
                              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                This drive requires a minimum CGPA of <strong>{getRequiredCGPA()}</strong>. Your current entered CGPA is <strong>{applyFormData.cgpa}</strong>.
                              </p>
                            </div>
                          </div>
                          <div className="form-group" style={{ marginTop: '0.75rem' }}>
                            <label htmlFor="modal-waiver" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Request Placement Cell Waiver Justification *</label>
                            <textarea 
                              id="modal-waiver" 
                              rows="2" 
                              required
                              placeholder="Please explain why you should be considered (e.g. hackathon wins, major tech projects, research publications)..."
                              value={applyFormData.waiverNote}
                              onChange={(e) => setApplyFormData({ ...applyFormData, waiverNote: e.target.value })}
                              style={{ fontSize: '0.85rem' }}
                            ></textarea>
                          </div>
                        </div>
                      )}

                      {/* Dynamic Skill List */}
                      <div className="skills-checklist-section" style={{ marginTop: '1rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                          Mark Your Verified Competencies (matching required {selectedJob.company} stack)
                        </label>
                        <div className="skills-checkbox-grid">
                          {getJobSkillsList().map((skill, index) => (
                            <label key={index} className={`skill-check-tile ${applyFormData.selectedSkills.includes(skill) ? 'checked' : ''}`}>
                              <input 
                                type="checkbox" 
                                checked={applyFormData.selectedSkills.includes(skill)}
                                onChange={() => handleSkillToggle(skill)}
                              />
                              <span>{skill}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="modal-actions-footer" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                        <button type="button" className="btn btn-outline" onClick={handlePrevStep}>
                          Back
                        </button>
                        <button type="button" className="btn btn-gradient" onClick={handleNextStep}>
                          Next Step: Verification <ChevronRight size={16} className="ml-2" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Resume Upload, Remarks and Signoff */}
                  {currentFormStep === 3 && (
                    <div className="step-content-pane">
                      <h3 className="step-section-title">Credentials Verification & Submission</h3>
                      
                      {/* Secured Resume Verification */}
                      <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                        <label style={{ fontWeight: 600 }}>Official Candidate Resume (PDF only) *</label>
                        
                        {isParsingResume && (
                          <div className="resume-scanning-box">
                            <div className="scanning-bar"></div>
                            <div className="spinner-loader"></div>
                            <p style={{ margin: 0, fontWeight: 500, fontSize: '0.85rem' }}>{parserStatusText}</p>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Syncing secure key database...</span>
                          </div>
                        )}

                        {!isParsingResume && !applyFormData.resumeFile && (
                          <div 
                            onClick={handleSimulatedUpload}
                            className="resume-upload-dropzone"
                          >
                            <Send size={28} className="upload-arrow-icon" style={{ transform: 'rotate(-45deg)', color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
                            <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                              Upload College Verified Resume
                            </p>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                              System will verify hashes with the academic database
                            </span>
                          </div>
                        )}

                        {!isParsingResume && applyFormData.resumeFile && (
                          <div className="resume-verified-box" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            background: 'rgba(16, 185, 129, 0.06)',
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                            borderRadius: 'var(--radius-md)'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <CheckCircle size={24} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                              <div>
                                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                  {applyFormData.resumeFile}
                                </p>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600 }}>
                                  ✓ Document Verified & Decrypted (100% Integrity Match)
                                </span>
                              </div>
                            </div>
                            <button 
                              type="button" 
                              onClick={handleRemoveFile}
                              className="resume-remove-btn"
                            >
                              Reset
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                        <label htmlFor="modal-note">Cover Note / Remarks for HR (Optional)</label>
                        <textarea 
                          id="modal-note" 
                          rows="3" 
                          placeholder="Highlight specialized accomplishments or cover reasons for interest..."
                          value={applyFormData.coverNote}
                          onChange={(e) => setApplyFormData({ ...applyFormData, coverNote: e.target.value })}
                        ></textarea>
                      </div>

                      <div className="form-group" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '0.5rem', margin: '0.75rem 0' }}>
                        <input 
                          type="checkbox" 
                          id="modal-agree" 
                          required 
                          checked={applyFormData.agreed}
                          onChange={(e) => setApplyFormData({ ...applyFormData, agreed: e.target.checked })}
                          style={{ width: 'auto', marginTop: '0.25rem', cursor: 'pointer' }}
                        />
                        <label htmlFor="modal-agree" style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', cursor: 'pointer', userSelect: 'none', lineHeight: 1.4 }}>
                          I certify that all details, technical certifications, CGPA ({applyFormData.cgpa || 'N/A'}), and registration records are genuine and checked against the Placement Cell database. Any discrepancy will lead to immediate drive disqualification.
                        </label>
                      </div>

                      <div className="modal-actions-footer" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                        <button type="button" className="btn btn-outline" onClick={handlePrevStep}>
                          Back
                        </button>
                        <button 
                          type="submit" 
                          className="btn btn-gradient"
                          disabled={!applyFormData.resumeFile || !applyFormData.agreed || (!isEligible() && !applyFormData.waiverNote)}
                        >
                          Submit to {selectedJob.company} HR <Send size={16} className="ml-2" />
                        </button>
                      </div>
                    </div>
                  )}

                </form>
              </>
            ) : (
              /* Success Placement Application Receipt View */
              <div className="success-message-box" style={{ padding: '1rem 0 0 0' }}>
                <CheckCircle size={56} className="success-circle-icon" />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Application Verified & Filed!</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Your recruitment record is officially indexed. Details below:
                </p>

                {/* PDF Receipt Voucher */}
                <div className="receipt-voucher">
                  <div className="voucher-header">
                    <div className="voucher-logo-area">
                      <div className="voucher-brand">AcadEvent Hub</div>
                      <span className="voucher-badge">PLACEMENT PORTAL RECEIPT</span>
                    </div>
                    <div className="voucher-seal">
                      <span className="seal-check">✓</span>
                      <span>CELL VERIFIED</span>
                    </div>
                  </div>

                  <div className="voucher-divider"></div>

                  <div className="voucher-body-grid">
                    <div className="voucher-row">
                      <span className="v-label">Application ID</span>
                      <span className="v-value" style={{ fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        APP-{selectedJob.company.toUpperCase().slice(0, 3)}-{Math.floor(10000 + Math.random() * 90000)}
                      </span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Applicant Name</span>
                      <span className="v-value">{applyFormData.name}</span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Registration ID</span>
                      <span className="v-value">{applyFormData.regNo}</span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Applied Position</span>
                      <span className="v-value">{selectedJob.title}</span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Target Employer</span>
                      <span className="v-value">{selectedJob.company}</span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Verified CGPA</span>
                      <span className="v-value">
                        {applyFormData.cgpa} {isEligible() ? ' (Criteria Met)' : ' (Waiver Filed)'}
                      </span>
                    </div>
                    <div className="voucher-row">
                      <span className="v-label">Verified Skills</span>
                      <span className="v-value" style={{ fontSize: '0.8rem', color: 'var(--color-accent)' }}>
                        {applyFormData.selectedSkills.join(', ') || 'Standard Profile Stack'}
                      </span>
                    </div>
                  </div>

                  <div className="voucher-divider"></div>

                  <div className="voucher-barcode-area">
                    <svg className="barcode-svg" viewBox="0 0 100 20" style={{ width: '80%', height: '40px', display: 'block', margin: '0 auto 0.25rem' }}>
                      <rect width="1" height="20" x="5" fill="#000" />
                      <rect width="2" height="20" x="8" fill="#000" />
                      <rect width="1" height="20" x="12" fill="#000" />
                      <rect width="3" height="20" x="15" fill="#000" />
                      <rect width="1" height="20" x="20" fill="#000" />
                      <rect width="2" height="20" x="24" fill="#000" />
                      <rect width="1" height="20" x="28" fill="#000" />
                      <rect width="3" height="20" x="32" fill="#000" />
                      <rect width="2" height="20" x="37" fill="#000" />
                      <rect width="1" height="20" x="41" fill="#000" />
                      <rect width="4" height="20" x="45" fill="#000" />
                      <rect width="2" height="20" x="51" fill="#000" />
                      <rect width="1" height="20" x="55" fill="#000" />
                      <rect width="3" height="20" x="58" fill="#000" />
                      <rect width="1" height="20" x="63" fill="#000" />
                      <rect width="2" height="20" x="66" fill="#000" />
                      <rect width="1" height="20" x="70" fill="#000" />
                      <rect width="4" height="20" x="74" fill="#000" />
                      <rect width="2" height="20" x="80" fill="#000" />
                      <rect width="1" height="20" x="84" fill="#000" />
                      <rect width="3" height="20" x="87" fill="#000" />
                      <rect width="1" height="20" x="92" fill="#000" />
                    </svg>
                    <span className="barcode-number">SECURE CERTIFIED DRIVE VOUCHER</span>
                  </div>
                </div>

                {/* Progress Status Timeline */}
                <h4 style={{ margin: '1.5rem 0 0.75rem', fontSize: '1rem', color: 'var(--color-text-primary)' }}>Recruitment Drive Pipeline</h4>
                
                <div className="receipt-timeline">
                  <div className="r-time-item done">
                    <span className="r-time-check">✓</span>
                    <div className="r-time-text">
                      <h5>Profile Verified & Transmitted</h5>
                      <p>Resume file hash & academic data verified by Placement Cell</p>
                    </div>
                  </div>
                  <div className="r-time-item active">
                    <span className="r-time-check">2</span>
                    <div className="r-time-text">
                      <h5>Corporate HR Resume Screening</h5>
                      <p>Application currently queued in {selectedJob.company}'s ATS portal</p>
                    </div>
                  </div>
                  <div className="r-time-item">
                    <span className="r-time-check">3</span>
                    <div className="r-time-text">
                      <h5>Assessment & Interview Schedule</h5>
                      <p>Schedules and invites will be dispatched to {applyFormData.email}</p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '1.5rem' }}>
                  <button 
                    type="button"
                    className="btn btn-outline" 
                    onClick={() => {
                      alert('Voucher receipt downloaded to local storage and academic database synchronized!');
                    }}
                    style={{ flex: 1 }}
                  >
                    Download Receipt PDF
                  </button>
                  <button 
                    type="button"
                    className="btn btn-gradient"
                    onClick={() => setShowApplyModal(false)}
                    style={{ flex: 1 }}
                  >
                    Return to Portal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapPage;

