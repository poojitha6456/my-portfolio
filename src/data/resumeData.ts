// ============================================================================
// Single Source of Truth — All content derived directly from the resume of
// Siripuram Poojitha. Update this file to update the entire site.
// ============================================================================

export const personalInfo = {
  name: 'Siripuram Poojitha',
  firstName: 'Poojitha',
  title: 'Computer Science Engineering Student',
  roles: ['Aspiring Software Engineer', 'Python Developer', 'AI/ML Enthusiast', 'Problem Solver'],
  tagline:
    'Building thoughtful, reliable software — from secure desktop applications to AI-powered platforms — while learning something new every single day.',
  email: 'siripurampoojitha6456@gmail.com',
  phone: '+91-7993165814',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/poojitha6456',
  linkedin: 'https://linkedin.com/in/poojitha-siripuram-8a2aa5325',
  githubUsername: 'poojitha6456',
  resumeUrl: '/resume.pdf',
  avatarPlaceholder: '/images/profile-placeholder.svg',
};

export const about = {
  intro:
    "I'm a Computer Science and Engineering undergraduate at BVRIT Hyderabad College of Engineering for Women, driven by a genuine curiosity for how software can solve real, human problems. My academic journey — from a 9.8 CGPA in school to a 9.93 in my pre-university course — reflects consistency and discipline, but what excites me most is applying that same rigor to building things that work.",
  paragraphs: [
    'My focus areas are Python, Java, and core computer science fundamentals — Data Structures & Algorithms, Object-Oriented Programming, and Database Management Systems. I enjoy taking a problem apart, understanding its edges, and designing a solution that is both correct and maintainable.',
    "I've built projects ranging from a secure, role-based banking management system to an AI-powered career guidance platform, and I actively seek out internships, mentorship programs, and hackathons that push me outside my comfort zone — from the 1M1B Green Internship to being selected as a Grace Hopper Celebration India (GHCI) 2025 Scholar.",
    "I care about writing code that other people can read, learning continuously, and using technology as a lever for meaningful impact — whether that's sustainability, accessibility, or simply making someone's workflow a little easier.",
  ],
  highlights: [
    { label: 'Current CGPA', value: '9.54', icon: 'GraduationCap' },
    { label: 'Projects Built', value: '2+', icon: 'Code2' },
    { label: 'Programs & Internships', value: '4+', icon: 'Briefcase' },
    { label: 'Achievements', value: '6+', icon: 'Trophy' },
  ],
  strengths: [
    {
      title: 'Problem Solving',
      description:
        'Comfortable breaking down ambiguous problems into structured, solvable pieces using strong DSA fundamentals.',
    },
    {
      title: 'Continuous Learning',
      description:
        'Actively pursues programs like Infosys Springboard and Viswam AI to stay current with emerging technology.',
    },
    {
      title: 'Ownership & Craft',
      description:
        'Applies modular design and clean architecture even in academic projects, prioritizing maintainability.',
    },
    {
      title: 'Collaboration',
      description:
        'Experience as a Campus Ambassador and scholarship mentee, comfortable working across teams and communities.',
    },
  ],
  goals:
    'My near-term goal is to secure a software engineering role where I can contribute to real production systems while deepening my expertise in backend development and applied AI/ML — and long-term, to build technology that creates measurable, positive impact.',
};

export const education = [
  {
    id: 'edu-1',
    institution: 'BVRIT Hyderabad College of Engineering for Women',
    degree: 'B.Tech in Computer Science and Engineering',
    duration: '2024 – Expected 2028',
    cgpa: '9.54',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
    ],
    achievements: [
      'Selected as GHCI (Grace Hopper Celebration India) 2025 Scholar',
      'Selected for Infosys Springboard Cohort-8',
    ],
    current: true,
  },
  {
    id: 'edu-2',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, Basar',
    degree: 'Pre-University Course',
    duration: '2022 – 2024',
    cgpa: '9.93',
    coursework: ['Mathematics', 'Physics', 'Computer Science Foundations'],
    achievements: ['Graduated with distinction, 9.93 CGPA'],
    current: false,
  },
  {
    id: 'edu-3',
    institution: 'Telangana State Model School, Jakkapally',
    degree: 'Secondary School Certificate (SSC)',
    duration: '2022',
    cgpa: '9.8',
    coursework: ['Core Sciences', 'Mathematics'],
    achievements: ['Graduated with distinction, 9.8 CGPA'],
    current: false,
  },
];

export type SkillCategory = {
  category: string;
  icon: string;
  skills: string[];
};

export const skills: SkillCategory[] = [
  {
    category: 'Programming Languages',
    icon: 'Code2',
    skills: ['Java', 'Python', 'C', 'SQL'],
  },
  {
    category: 'Core Concepts',
    icon: 'Brain',
    skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS'],
  },
  {
    category: 'Web Technologies',
    icon: 'Globe',
    skills: ['HTML', 'CSS'],
  },
  {
    category: 'Development',
    icon: 'Layers',
    skills: ['GUI Applications', 'CLI Applications', 'Streamlit'],
  },
  {
    category: 'Tools & Version Control',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'LaTeX'],
  },
  {
    category: 'AI / ML',
    icon: 'Sparkles',
    skills: ['Prompt Engineering', 'AI Fundamentals', 'Streamlit AI Apps'],
  },
  {
    category: 'Soft Skills',
    icon: 'Users',
    skills: ['Problem Solving', 'Communication', 'Logical Thinking', 'Adaptability'],
  },
];

export const projects = [
  {
    id: 'bank-management-system',
    title: 'Bank Application Management System',
    description:
      'A secure, multi-user desktop banking application built with Python and Tkinter, featuring authentication and role-based access control for different user types.',
    problem:
      'Traditional banking simulations often skip real-world concerns like access control and persistent, queryable storage — this project set out to model a genuinely secure, multi-user system end to end.',
    features: [
      'Secure multi-user authentication system',
      'Role-based access control for different privilege levels',
      'Persistent storage using an integrated SQLite database',
      'Optimized queries for fast transaction retrieval',
      'Modular architecture for scalability and maintainability',
    ],
    architecture:
      'A layered desktop architecture: a Tkinter-based presentation layer handles UI and input validation, a service layer enforces business rules and role permissions, and a data-access layer talks to SQLite through optimized, parameterized queries — keeping each concern independently testable and replaceable.',
    technologies: ['Python', 'Tkinter', 'SQLite'],
    tags: ['Desktop App', 'Security', 'Database'],
    github: 'https://github.com/poojitha6456/Modern_bank_system',
    demo: null,
    image: '/images/projects/bank-system.svg',
    featured: true,
  },
  {
    id: 'career-intelligence-system',
    title: 'Autonomous Career Intelligence System',
    description:
      'An AI-powered career guidance platform that recommends personalized career paths based on a user\u2019s skills and interests, built with Python and Streamlit.',
    problem:
      'Students and early-career professionals often struggle to translate their existing skill set into a concrete, actionable career roadmap — this platform bridges that gap with AI-driven recommendations.',
    features: [
      'Personalized career path recommendations based on skills and interests',
      'Intelligent career roadmap generation module',
      'Resume-to-job matching support',
      'Interactive, easy-to-use Streamlit interface',
    ],
    architecture:
      'A Streamlit front-end collects user skills and interests, which are passed to a recommendation module that scores potential career paths and generates a roadmap; a separate matching module compares parsed resume data against job requirements to support resume-job alignment.',
    technologies: ['Python', 'Streamlit', 'AI/ML'],
    tags: ['AI/ML', 'Streamlit', 'Career Tech'],
    github: 'https://github.com/Jyothika-07-24/career-compass-ai',
    demo: null,
    image: '/images/projects/career-ai.svg',
    featured: true,
  },
];

export const experience = [
  {
    id: 'exp-1',
    role: 'Intern',
    organization: '1M1B Green Internship Program',
    duration: 'Program Duration',
    type: 'Internship',
    description:
      'Analyzed sustainability-focused problem statements, conducted research, evaluated solution feasibility, and proposed technology-driven solutions addressing environmental and social challenges.',
  },
  {
    id: 'exp-2',
    role: 'Scholar & Mentee',
    organization: 'Kiran Girls Scholarship and Mentorship Program',
    duration: 'Ongoing',
    type: 'Mentorship',
    description:
      'Selected for academic excellence and leadership potential, receiving structured technical mentorship and career guidance.',
  },
  {
    id: 'exp-3',
    role: 'Campus Ambassador',
    organization: 'Abekus',
    duration: 'Ongoing',
    type: 'Leadership',
    description:
      'Promoting career opportunities, hackathons, internships, and student engagement initiatives across campus.',
  },
  {
  id: 'exp-4',
  role: 'Unstop Campus Champion',
  organization: 'Unstop',
  duration: 'Ongoing',
  type: 'Leadership',
  description:
    'Representing Unstop on campus by driving student engagement, promoting hackathons, internships, competitions, and career opportunities while building awareness of emerging industry trends and fostering a vibrant student community.',
},
  
];

export const certifications = [
  {
    id: 'cert-1',
    title: 'GHCI 2025 Scholar',
    organization: 'Grace Hopper Celebration India',
    date: '2025',
    credentialPlaceholder: true,
  },
  {
    id: 'cert-2',
    title: 'Certificate of Excellence — Quantum Computing',
    organization: 'Inter Institutional Inclusive Innovations Center (i4C)',
    date: '8-Week Program',
    credentialPlaceholder: true,
  },
  {
    id: 'cert-3',
    title: 'Infosys Springboard Cohort-8',
    organization: 'Infosys Springboard',
    date: 'Cohort 8',
    credentialPlaceholder: true,
  },
];

export const achievements = [
  {
    id: 'ach-1',
    title: 'GHCI 2025 Scholar',
    description: 'Selected as a Grace Hopper Celebration India (GHCI) 2025 Scholar.',
    icon: 'Award',
    category: 'Scholarship',
  },
  {
    id: 'ach-2',
    title: 'Quantum Computing Certificate of Excellence',
    description:
      'Awarded by the Inter Institutional Inclusive Innovations Center (i4C) after an 8-week program.',
    icon: 'Atom',
    category: 'Certification',
  },
  {
    id: 'ach-3',
    title: 'Infosys Springboard Cohort-8',
    description: 'Selected for a cohort focused on technical and professional skill development.',
    icon: 'Rocket',
    category: 'Program',
  },
  {
    id: 'ach-4',
    title: 'Codestorm 2K25',
    description: 'Participant in the National Level Coding Competition.',
    icon: 'Code',
    category: 'Competition',
  },
  {
    id: 'ach-5',
    title: 'WebNova & MSME Hackathon',
    description:
      'Participant at WebNova (Institute of Aeronautical Engineering) and the MSME Hackathon.',
    icon: 'Trophy',
    category: 'Hackathon',
  },
  {
    id: 'ach-6',
    title: 'Google Girl Hackathon',
    description: 'Participant in the Google Girl Hackathon.',
    icon: 'Sparkles',
    category: 'Hackathon',
  },
  {
    id: 'ach-7',
    title: 'Smart India Hackathon 2025',
    description: 'Selected for the Smart India Hackathon 2025 Internal Hackathon.',
    icon: 'Flag',
    category: 'Hackathon',
  },
];

export const codingProfiles = [
  {
    id: 'github',
    platform: 'GitHub',
    username: '@poojitha6456',
    url: 'https://github.com/poojitha6456',
    icon: 'Github',
    stat: 'View Repositories',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    username: '@SIRIPURAM_POOJITHA',
    url: 'https://leetcode.com/u/SIRIPURAM_POOJITHA/',
    icon: 'leetcode',
    stat: 'View Profile',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    username: '@24wh1a05r3',
    url: 'https://www.hackerrank.com/profile/24wh1a05r3',
    icon: 'hackerrank',
    stat: 'View Profile',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    username: '@bvr24wh1a05r3',
    url: 'https://www.codechef.com/users/bvr24wh1a05r3',
    icon: 'codechef',
    stat: 'View Profile',
  },
];


export const currentlyLearning = [
  {
    title: 'Advanced Data Structures & Algorithms',
    description:
      'Deepening problem-solving speed and pattern recognition for technical interviews.',
    icon: 'Brain',
  },
  {
    title: 'AI/ML Fundamentals',
    description:
      'Building on prompt engineering and Streamlit AI apps toward applied machine learning.',
    icon: 'Sparkles',
  },
  {
    title: 'Modern Web Development',
    description: 'Expanding from HTML/CSS foundations toward full-stack development.',
    icon: 'Globe',
  },
];

export const testimonials = [
  {
    id: 't1',
    name: 'Placeholder Mentor',
    role: 'Program Mentor',
    content:
      'Placeholder testimonial — replace with real feedback from a mentor, professor, or teammate once available.',
    avatar: '/images/testimonials/placeholder-1.svg',
  },
  {
    id: 't2',
    name: 'Placeholder Teammate',
    role: 'Hackathon Teammate',
    content:
      'Placeholder testimonial — replace with real feedback highlighting collaboration and technical contribution.',
    avatar: '/images/testimonials/placeholder-2.svg',
  },
  {
    id: 't3',
    name: 'Placeholder Faculty',
    role: 'Faculty Advisor',
    content:
      'Placeholder testimonial — replace with real feedback about academic performance and initiative.',
    avatar: '/images/testimonials/placeholder-3.svg',
  },
];

export const faqs = [
  {
    question: 'What kind of roles are you looking for?',
    answer:
      'I\u2019m looking for software engineering internships and entry-level roles, particularly ones involving backend development, Python, or applied AI/ML, where I can contribute to real production systems while continuing to grow.',
  },
  {
    question: 'What technologies do you work with?',
    answer:
      'My core strengths are Java, Python, C, and SQL, with strong fundamentals in Data Structures & Algorithms, OOP, and DBMS. I\u2019ve also built GUI and CLI applications and worked with Streamlit for AI-powered interfaces.',
  },
  {
    question: 'Are you open to internships and hackathons?',
    answer:
      'Yes — I actively participate in hackathons and structured programs; recent examples include the Smart India Hackathon 2025, Google Girl Hackathon, and the MSME Hackathon.',
  },
  {
    question: 'How can I get in touch?',
    answer:
      'The fastest way is email at siripurampoojitha6456@gmail.com, or connect with me on LinkedIn. You can also use the contact form on this site.',
  },
];

export const featuredStats = [
  { label: 'Current CGPA', value: 9.54, suffix: '', icon: 'GraduationCap' },
  { label: 'Projects Completed', value: 2, suffix: '+', icon: 'FolderGit2' },
  { label: 'Certifications & Programs', value: 5, suffix: '+', icon: 'BadgeCheck' },
  { label: 'Hackathons Participated', value: 5, suffix: '+', icon: 'Trophy' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
