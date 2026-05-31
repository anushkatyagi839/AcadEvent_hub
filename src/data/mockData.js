export const MOCK_EVENTS = [
  {
    id: 1,
    title: 'National DevCon Hackathon 2026',
    date: '2026-06-15',
    category: 'Tech',
    organizedBy: 'Coding Club',
    sponsor: 'Microsoft',
    description: 'A premium 48-hour national level software engineering marathon. Innovate, hack, and build next-generation applications under the mentorship of senior engineers from Microsoft.',
    capacity: 200,
    registered: 187,
    speakers: ['Satya Nadella (Keynote)', 'Dr. Elizabeth Chen (Azure SDE Lead)'],
    schedule: 'Day 1: Opening & Ideation, Day 2: Hacking & Mentoring, Day 3: Pitching & Awards',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    recentRegistrants: ['Rahul Sharma', 'Ananya Iyer', 'Vikram Sen', 'Sneha Paul', 'Karthik Rao']
  },
  {
    id: 2,
    title: 'AI & Generative AI Innovation Summit',
    date: '2026-05-20',
    category: 'Workshop',
    organizedBy: 'AI/ML Club',
    sponsor: 'NVIDIA',
    description: 'Explore state-of-the-art Generative AI architectures, LLM fine-tuning methodologies, and deploy custom vector-database agents using modern frameworks. Hands-on labs supported by NVIDIA cloud compute infrastructure.',
    capacity: 50,
    registered: 46,
    speakers: ['Jensen Huang (AI Visionary)', 'Dr. Alan Turing (GenAI Researcher)'],
    schedule: '10:00 AM: LLM Fundamentals, 1:00 PM: RAG Architectures, 3:00 PM: Agentic Workflow Labs',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    recentRegistrants: ['Pooja Mehta', 'Amit Patel', 'Neha Sharma', 'Rohan Gupta']
  },
  {
    id: 3,
    title: 'SaaS Brand & UI/UX Designathon',
    date: '2026-07-10',
    category: 'Workshop',
    organizedBy: 'Design Club',
    sponsor: 'Figma',
    description: 'A premium creative designathon focusing on product design, user experience mapping, high-fidelity wireframing, and interactive prototyping for enterprise scale B2B SaaS platforms.',
    capacity: 150,
    registered: 124,
    speakers: ['Dylan Field (Figma CEO)', 'Jessica Walsh (Creative Director)'],
    schedule: 'Day 1: UX Research & Persona Mapping, Day 2: UI Designing in Figma, Day 3: Prototyping & Review',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    recentRegistrants: ['Tanya Sen', 'Varun Nair', 'Riya Bose', 'Deepak Joshi']
  },
  {
    id: 4,
    title: 'AcadEvent Hub Ventures: Startup Pitch 2026',
    date: '2026-06-05',
    category: 'Tech',
    organizedBy: 'Design Club',
    sponsor: 'Sequoia Capital',
    description: 'The ultimate entrepreneurial launchpad for student innovators. Pitch your venture to premium venture capital investors, receive critical business feedback, and win seed funding up to $50,000.',
    capacity: 100,
    registered: 82,
    speakers: ['VC Partner Sequoia', 'Amitabh Kant (G20 Sherpa & Advisor)', 'Nikhil Kamath (Zerodha Co-founder)'],
    schedule: '09:00 AM: Inauguration, 10:00 AM: Cohort Pitches (Round 1), 2:00 PM: Finalist Presentations, 4:30 PM: Funding Announcements',
    image: '/startup_pitch_cover.png',
    recentRegistrants: ['Siddharth Roy', 'Ishaan Varma', 'Tanvi Shah', 'Mayank Arora']
  },
  {
    id: 5,
    title: 'RoboQuest: Autonomous Robotics Challenge',
    date: '2026-06-25',
    category: 'Tech',
    organizedBy: 'Robotics Club',
    sponsor: 'Tesla',
    description: 'Build and deploy fully autonomous navigation algorithms on miniature physical bots. Competitors must solve a dynamic maze-obstacle course without human intervention using LIDAR and computer vision.',
    capacity: 40,
    registered: 28,
    speakers: ['Andrej Karpathy (Autopilot Architect)', 'Dr. Robert Wood (Robotics Professor)'],
    schedule: '10:00 AM: Tech Inspection, 11:30 AM: Autonomous Maze Runs, 3:30 PM: Time Trial Finales',
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    recentRegistrants: ['Aryan Dixit', 'Kabir Sethi', 'Aditya Verma']
  }
];

export const MOCK_CLUBS = [
  {
    id: 1,
    name: 'Coding Club',
    members: 350,
    description: 'For competitive programming, full-stack software development, and open source enthusiasts.',
    icon: 'Terminal',
    leads: ['Rahul Sharma (President)', 'Ananya Iyer (Vice-President)'],
    achievements: ['Won Smart India Hackathon 2025', '100+ members placed in tier-1 companies']
  },
  {
    id: 2,
    name: 'AI/ML Club',
    members: 200,
    description: 'Exploring machine learning, deep learning, NLP, computer vision, and generative AI systems.',
    icon: 'Brain',
    leads: ['Amit Patel (President)', 'Pooja Mehta (AI Lead)'],
    achievements: ['Published 3 research papers in IEEE', 'Hosted National Data Science Cup 2025']
  },
  {
    id: 3,
    name: 'Robotics Club',
    members: 150,
    description: 'Building robots, embedded programming, IoT solutions, and autonomous design fests.',
    icon: 'Cpu',
    leads: ['Aryan Dixit (Robotics Lead)', 'Kabir Sethi (IoT Lead)'],
    achievements: ['Top 3 in National RoboCon 2025', 'Built Solar-powered autonomous campus cart']
  },
  {
    id: 4,
    name: 'Design Club',
    members: 120,
    description: 'Focusing on UI/UX product design, brand strategies, wireframing, and digital aesthetics.',
    icon: 'PenTool',
    leads: ['Tanya Sen (Design Lead)', 'Varun Nair (Creative Lead)'],
    achievements: ['Designed branding for AcadEvent Hub', 'Conducted UI/UX workshops for 400+ students']
  }
];

export const MOCK_JOBS = [
  {
    id: 1,
    title: 'Software Development Engineer (SDE) Intern',
    company: 'Microsoft',
    logo: 'https://img.icons8.com/color/48/microsoft.png',
    stipend: '₹80,000 / month',
    duration: '2 Months (Summer Intern)',
    location: 'Bangalore, India (On-site)',
    type: 'Tech',
    description: 'Work on premium enterprise cloud services using Azure and modern distributed frameworks. Gain hands-on mentoring from senior software architects.',
    deadline: '2026-06-10',
    eligibility: 'B.Tech CSE/IT, CGPA >= 8.5, Batch 2027',
    skills: 'C++, Java, Data Structures, System Design'
  },
  {
    id: 2,
    title: 'Associate Consultant - Tech Advisory',
    company: 'Deloitte',
    logo: '/deloitte.svg',
    stipend: '₹12.4 LPA (CTC)',
    duration: 'Full-time Career Drive',
    location: 'Hyderabad, India (Hybrid)',
    type: 'Consulting',
    description: 'Advise premium fortune-500 companies on cloud migration strategies, technology risk modeling, and large-scale digital transformations.',
    deadline: '2026-06-08',
    eligibility: 'B.Tech/M.Tech (All Branches), CGPA >= 7.0, Batch 2026',
    skills: 'Tech Consulting, Business Analysis, Cloud Security'
  },
  {
    id: 3,
    title: 'AI & GenAI Research Fellow',
    company: 'NVIDIA',
    logo: 'https://img.icons8.com/color/48/nvidia.png',
    stipend: '₹1,20,000 / month',
    duration: '6 Months (Co-op Intern)',
    location: 'Pune, India (Hybrid)',
    type: 'Tech',
    description: 'Work with the Deep Learning Research division to build highly-optimized LLM pipelines, accelerate RAG frameworks, and train domain-specific vision transformers.',
    deadline: '2026-06-15',
    eligibility: 'B.Tech/M.Tech/Ph.D in AI/ML or Mathematics, CGPA >= 9.0',
    skills: 'PyTorch, CUDA Programming, Transformers, TensorRT'
  },
  {
    id: 4,
    title: 'Product (UI/UX) Design Intern',
    company: 'Figma',
    logo: 'https://img.icons8.com/color/48/figma--v1.png',
    stipend: '₹60,000 / month',
    duration: '3 Months (Intern)',
    location: 'Remote, India',
    type: 'Design',
    description: 'Collaborate with global design leaders to map user flows, build high-fidelity wireframes, and run usability tests for new collaborative designer features.',
    deadline: '2026-06-12',
    eligibility: 'B.Des / M.Des / B.Tech with premium Design Portfolio',
    skills: 'Figma, Figma Slides, User Research, Interactive Prototyping'
  },
  {
    id: 5,
    title: 'Cloud DevOps Associate',
    company: 'Amazon',
    logo: 'https://img.icons8.com/color/48/amazon.png',
    stipend: '₹18.6 LPA (CTC)',
    duration: 'Full-time Career Drive',
    location: 'Bangalore, India (On-site)',
    type: 'Tech',
    description: 'Architect, implement, and maintain secure, high-throughput cloud infrastructure pipelines using AWS, Kubernetes, Terraform, and advanced monitoring metrics.',
    deadline: '2026-06-20',
    eligibility: 'B.Tech/M.Tech CSE/IT/ECE, CGPA >= 8.0, Batch 2026',
    skills: 'AWS, Docker, Kubernetes, Terraform, Shell Scripting'
  }
];

export const TRUSTED_PARTNERS = [
  { id: 1, name: 'Google', logo: 'https://img.icons8.com/color/96/google-logo.png', drives: 12, recruits: 45 },
  { id: 2, name: 'Microsoft', logo: 'https://img.icons8.com/color/96/microsoft.png', drives: 8, recruits: 32 },
  { id: 3, name: 'Amazon', logo: 'https://img.icons8.com/color/96/amazon.png', drives: 6, recruits: 24 },
  { id: 4, name: 'NVIDIA', logo: 'https://img.icons8.com/color/96/nvidia.png', drives: 4, recruits: 12 },
  { id: 5, name: 'Deloitte', logo: '/deloitte.svg', drives: 15, recruits: 86 },
  { id: 6, name: 'Accenture', logo: '/accenture.svg', drives: 18, recruits: 112 }
];
