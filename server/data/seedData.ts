import bcrypt from 'bcryptjs';
import { User, EventItem, AnnouncementItem, MentorshipRequestItem, DiscussionPostItem, NotificationItem } from '../types.js';

// Pre-hashed default password 'password123'
const defaultPasswordHash = bcrypt.hashSync('password123', 10);

export const initialUsers: User[] = [
  // ADMIN
  {
    id: 'usr_admin_1',
    email: 'admin@university.edu',
    password: defaultPasswordHash,
    name: 'Prof. Dr. Syed Akhter Hossain',
    role: 'admin',
    status: 'active',
    createdAt: '2025-01-10T08:00:00.000Z',
    updatedAt: '2025-01-10T08:00:00.000Z',
    profile: {
      userId: 'usr_admin_1',
      department: 'Faculty of Science & Information Technology',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
      headline: 'Dean & Professor | Pioneer in Bengali NLP & ICT Education in Bangladesh',
      bio: 'Leading higher education innovation, international collaborations, and alumni advancement at Daffodil International University (DIU), Bangladesh. Renowned researcher in Bengali Natural Language Processing and AI systems.',
      location: 'Dhaka, Bangladesh',
      skills: ['Educational Leadership', 'Bengali NLP', 'Machine Learning', 'Strategic AI Planning', 'Alumni Relations'],
      availableForMentorship: true,
      mentorshipTopics: ['Higher Studies Abroad', 'Research in AI & NLP', 'Academic Careers in Bangladesh'],
      createdAt: '2025-01-10T08:00:00.000Z',
      updatedAt: '2025-01-10T08:00:00.000Z',
    }
  },

  // TEACHERS / PROFESSORS (Bangladesh)
  {
    id: 'usr_teacher_1',
    email: 'teacher@university.edu',
    password: defaultPasswordHash,
    name: 'Prof. Dr. Touhid Bhuiyan',
    role: 'teacher',
    status: 'active',
    createdAt: '2025-01-12T09:00:00.000Z',
    updatedAt: '2025-01-12T09:00:00.000Z',
    profile: {
      userId: 'usr_teacher_1',
      department: 'Department of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      headline: 'Professor & Head, Dept. of Software Engineering | Cyber Security & AI Governance',
      bio: 'Passionate educator and researcher in Cyber Security, Trust Management in Cloud Computing, and Software Engineering methodologies at Daffodil Smart City.',
      currentPosition: 'Professor & Department Head',
      company: 'Daffodil International University',
      courses: ['SWE401: Software Architecture & Design', 'SWE305: Cyber Security & Cryptography', 'SWE620: Enterprise Systems'],
      location: 'Daffodil Smart City, Dhaka, Bangladesh',
      skills: ['Software Architecture', 'Cyber Security', 'Cloud Security', 'Agile & DevOps', 'Distributed Systems'],
      availableForMentorship: true,
      mentorshipTopics: ['Software Engineering Careers in BD', 'Cyber Security Certifications', 'Final Year Thesis & Capstone'],
      createdAt: '2025-01-12T09:00:00.000Z',
      updatedAt: '2025-01-12T09:00:00.000Z',
    }
  },
  {
    id: 'usr_teacher_2',
    email: 'dr.sheak.noori@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Dr. Sheak Rashed Haider Noori',
    role: 'teacher',
    status: 'active',
    createdAt: '2025-01-14T09:30:00.000Z',
    updatedAt: '2025-01-14T09:30:00.000Z',
    profile: {
      userId: 'usr_teacher_2',
      department: 'Department of Computer Science & Engineering (CSE)',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      headline: 'Associate Professor & Associate Head | Data Science & Big Data Analytics',
      bio: 'Author of numerous IEEE publications in Machine Learning, Big Data Analytics, and Bioinformatics. Leading research on machine intelligence applications for South Asian regional datasets.',
      currentPosition: 'Associate Professor & Associate Head (CSE)',
      company: 'Daffodil International University',
      courses: ['CSE412: Machine Learning', 'CSE498: Big Data Analytics', 'CSE213: Advanced Object Oriented Programming'],
      location: 'Dhaka, Bangladesh',
      skills: ['Data Science', 'Big Data', 'Python', 'Machine Learning', 'Bioinformatics', 'TensorFlow'],
      availableForMentorship: true,
      mentorshipTopics: ['Data Science Careers', 'IEEE Research Papers', 'Master / PhD Preparation Abroad'],
      createdAt: '2025-01-14T09:30:00.000Z',
      updatedAt: '2025-01-14T09:30:00.000Z',
    }
  },
  {
    id: 'usr_teacher_3',
    email: 'dr.imran.mahmud@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Dr. Imran Mahmud',
    role: 'teacher',
    status: 'active',
    createdAt: '2025-01-15T09:30:00.000Z',
    updatedAt: '2025-01-15T09:30:00.000Z',
    profile: {
      userId: 'usr_teacher_3',
      department: 'Department of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
      headline: 'Associate Professor | Human-Computer Interaction & Tech Innovation',
      bio: 'Researching Structural Equation Modeling (SEM), Usability Engineering, and Startup Entrepreneurship in Bangladesh.',
      currentPosition: 'Associate Professor',
      company: 'Daffodil International University',
      courses: ['SWE222: UI/UX & Human-Computer Interaction', 'SWE312: Software Testing & QA', 'ENT101: Tech Entrepreneurship'],
      location: 'Dhaka, Bangladesh',
      skills: ['HCI', 'UI/UX Research', 'SEM-PLS', 'Product Innovation', 'Startup Mentorship'],
      availableForMentorship: true,
      mentorshipTopics: ['UI/UX Case Studies', 'Tech Startup Incubation in BD', 'Academic Research Methods'],
      createdAt: '2025-01-15T09:30:00.000Z',
      updatedAt: '2025-01-15T09:30:00.000Z',
    }
  },
  {
    id: 'usr_teacher_4',
    email: 'prof.firoz.mahmud@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Prof. Dr. Firoz Mahmud',
    role: 'teacher',
    status: 'active',
    createdAt: '2025-01-16T09:30:00.000Z',
    updatedAt: '2025-01-16T09:30:00.000Z',
    profile: {
      userId: 'usr_teacher_4',
      department: 'Department of Computer Science & Engineering (CSE)',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      headline: 'Professor of Computer Science | Distributed Cloud Computing & Networks',
      bio: 'Specialist in Computer Networks, Network Security, and Distributed Cloud Computing architectures. Guiding competitive programming teams and national hackathons.',
      currentPosition: 'Professor',
      company: 'Daffodil International University',
      courses: ['CSE311: Database Management Systems', 'CSE323: Computer Networks', 'CSE421: Cloud Computing'],
      location: 'Dhaka, Bangladesh',
      skills: ['Computer Networks', 'Cloud Computing', 'Database Systems', 'Network Security'],
      availableForMentorship: true,
      mentorshipTopics: ['Network Engineering', 'ICPC Regional Prep', 'Cloud Architecture'],
      createdAt: '2025-01-16T09:30:00.000Z',
      updatedAt: '2025-01-16T09:30:00.000Z',
    }
  },

  // ALUMNI (Top Bangladeshi Tech Companies & Global Diaspora)
  {
    id: 'usr_alumni_1',
    email: 'alumni@university.edu',
    password: defaultPasswordHash,
    name: 'Tanvir Hasan',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-15T10:00:00.000Z',
    updatedAt: '2025-01-15T10:00:00.000Z',
    profile: {
      userId: 'usr_alumni_1',
      department: 'Computer Science & Engineering',
      graduationYear: 2018,
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      headline: 'Lead Software Architect @ bKash Limited | Ex-Brain Station 23',
      bio: 'DIU Alumnus (Class of 2018). Currently leading fintech core payment orchestration and real-time transaction processing at bKash. Keen to mentor students in backend engineering, distributed message queues (Kafka), and software interview preparation in Bangladesh.',
      currentPosition: 'Lead Software Architect',
      company: 'bKash Limited',
      industry: 'FinTech & Mobile Financial Services',
      location: 'Dhaka, Bangladesh',
      skills: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Microservices', 'Distributed Systems', 'System Design'],
      experience: [
        { company: 'bKash Limited', role: 'Lead Software Architect', period: '2022 - Present', description: 'Architecting high-concurrency payment switches processing 15M+ daily transactions.' },
        { company: 'Brain Station 23', role: 'Senior Software Engineer', period: '2018 - 2022', description: 'Built enterprise cloud banking solutions for domestic and international clients.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/tanvir-hasan-bkash',
      githubUrl: 'https://github.com/tanvir-hasan-dev',
      availableForMentorship: true,
      mentorshipTopics: ['FinTech Engineering at bKash', 'Backend System Design', 'Java & Spring Ecosystem', 'Mock Technical Interviews'],
      createdAt: '2025-01-15T10:00:00.000Z',
      updatedAt: '2025-01-15T10:00:00.000Z',
    }
  },
  {
    id: 'usr_alumni_2',
    email: 'nafisa.anjum@pathao.com',
    password: defaultPasswordHash,
    name: 'Nafisa Anjum',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-16T11:00:00.000Z',
    updatedAt: '2025-01-16T11:00:00.000Z',
    profile: {
      userId: 'usr_alumni_2',
      department: 'Software Engineering',
      graduationYear: 2019,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
      headline: 'Principal Product Manager @ Pathao Food & Logistics | Ex-ShopUp',
      bio: 'DIU Alumna (Class of 2019). Transitioned from software engineering into product leadership. Managing hyper-growth product teams driving last-mile delivery and digital payments across Bangladesh.',
      currentPosition: 'Principal Product Manager',
      company: 'Pathao',
      industry: 'Ride-sharing, Logistics & E-Commerce',
      location: 'Dhaka, Bangladesh',
      skills: ['Product Management', 'Data-Driven Growth', 'User Research', 'Agile Product Lifecycle', 'Fintech'],
      experience: [
        { company: 'Pathao', role: 'Principal Product Manager', period: '2022 - Present', description: 'Spearheading product innovations for Pathao Food and merchant financing.' },
        { company: 'ShopUp', role: 'Product Manager', period: '2019 - 2022', description: 'Built supply-chain automation tools for 100k+ micro-merchants in Bangladesh.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/nafisa-anjum-pathao',
      availableForMentorship: true,
      mentorshipTopics: ['Breaking into Product Management in BD', 'Product Analytics', 'Tech Resume Optimization', 'Women in Tech BD'],
      createdAt: '2025-01-16T11:00:00.000Z',
      updatedAt: '2025-01-16T11:00:00.000Z',
    }
  },
  {
    id: 'usr_alumni_3',
    email: 'rafeul.alam@brainstation-23.com',
    password: defaultPasswordHash,
    name: 'Rafeul Alam',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-17T09:00:00.000Z',
    updatedAt: '2025-01-17T09:00:00.000Z',
    profile: {
      userId: 'usr_alumni_3',
      department: 'Computer Science & Engineering',
      graduationYear: 2017,
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face',
      headline: 'Head of AI & Machine Learning @ Brain Station 23 | GSoC Mentor',
      bio: 'Leading 40+ AI engineers building generative AI, Bengali NLP transformers, and automated document vision for global enterprise clients from Dhaka.',
      currentPosition: 'Head of AI & Data Science',
      company: 'Brain Station 23',
      industry: 'Software Export & AI Solutions',
      location: 'Dhaka, Bangladesh',
      skills: ['PyTorch', 'Bengali NLP', 'Computer Vision', 'LLM Fine-Tuning', 'FastAPI', 'MLOps'],
      experience: [
        { company: 'Brain Station 23', role: 'Head of AI', period: '2021 - Present', description: 'Leading enterprise AI models, computer vision for smart manufacturing, and LLM implementations.' },
        { company: 'Samsung R&D Institute Bangladesh', role: 'Lead ML Engineer', period: '2017 - 2021', description: 'Developed neural acoustic models for on-device voice processing.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/rafeul-alam-ai',
      availableForMentorship: true,
      mentorshipTopics: ['Machine Learning Roadmaps', 'Bengali NLP Projects', 'Google Summer of Code (GSoC)', 'Interviewing at Top BD Software Firms'],
      createdAt: '2025-01-17T09:00:00.000Z',
      updatedAt: '2025-01-17T09:00:00.000Z',
    }
  },
  {
    id: 'usr_alumni_4',
    email: 'farhana.yasmin@optimizely.com',
    password: defaultPasswordHash,
    name: 'Farhana Yasmin',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-18T14:00:00.000Z',
    updatedAt: '2025-01-18T14:00:00.000Z',
    profile: {
      userId: 'usr_alumni_4',
      department: 'Software Engineering',
      graduationYear: 2020,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      headline: 'Staff Frontend Engineer @ Optimizely Dhaka | Ex-Cefalo Bangladesh',
      bio: 'Passionate about React 19, TypeScript architecture, web performance, and modern CSS. Active speaker at Dhaka JS and Tech Community events.',
      currentPosition: 'Staff Frontend Engineer',
      company: 'Optimizely',
      industry: 'Digital Experience & SaaS',
      location: 'Dhaka, Bangladesh',
      skills: ['React', 'TypeScript', 'Next.js', 'Web Performance', 'Tailwind CSS', 'Micro-Frontends'],
      experience: [
        { company: 'Optimizely', role: 'Staff Frontend Engineer', period: '2023 - Present', description: 'Architecting high-performance experimentation suites used by Fortune 500 companies.' },
        { company: 'Cefalo Bangladesh', role: 'Senior Frontend Developer', period: '2020 - 2023', description: 'Built Scandinavian publishing platforms and CMS solutions.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/farhana-yasmin-frontend',
      availableForMentorship: true,
      mentorshipTopics: ['Frontend Mastery in React/TypeScript', 'Portfolio & GitHub Review', 'Remote Tech Job Opportunities'],
      createdAt: '2025-01-18T14:00:00.000Z',
      updatedAt: '2025-01-18T14:00:00.000Z',
    }
  },
  {
    id: 'usr_alumni_5',
    email: 'zahidul.islam@therap.com',
    password: defaultPasswordHash,
    name: 'Zahidul Islam',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-19T10:00:00.000Z',
    updatedAt: '2025-01-19T10:00:00.000Z',
    profile: {
      userId: 'usr_alumni_5',
      department: 'Computer Science & Engineering',
      graduationYear: 2019,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      headline: 'Lead Cloud Infrastructure & DevOps Engineer @ Therap (BD) Ltd.',
      bio: 'Managing resilient HIPAA-compliant cloud systems serving US electronic health records. Expert in Kubernetes, Terraform, AWS, and Linux internals.',
      currentPosition: 'Lead Cloud & DevOps Engineer',
      company: 'Therap (BD) Ltd.',
      industry: 'Healthcare SaaS & Cloud Infrastructure',
      location: 'Dhaka, Bangladesh',
      skills: ['Kubernetes', 'AWS', 'Docker', 'Terraform', 'CI/CD Pipelines', 'Linux Systems', 'PostgreSQL'],
      experience: [
        { company: 'Therap (BD) Ltd.', role: 'Lead DevOps Engineer', period: '2021 - Present', description: 'Architecting zero-downtime deployment pipelines for mission-critical healthcare systems.' },
        { company: 'TigerIT Bangladesh', role: 'DevOps & Systems Engineer', period: '2019 - 2021', description: 'Maintained biometric identity infrastructure and databases.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/zahidul-islam-devops',
      availableForMentorship: true,
      mentorshipTopics: ['DevOps & Cloud Engineering', 'Therap BD Recruitment Process', 'AWS & Kubernetes Hands-On'],
      createdAt: '2025-01-19T10:00:00.000Z',
      updatedAt: '2025-01-19T10:00:00.000Z',
    }
  },
  {
    id: 'usr_alumni_6',
    email: 'tariqul.islam@tigerit.com',
    password: defaultPasswordHash,
    name: 'Tariqul Islam',
    role: 'alumni',
    status: 'active',
    createdAt: '2025-01-20T12:00:00.000Z',
    updatedAt: '2025-01-20T12:00:00.000Z',
    profile: {
      userId: 'usr_alumni_6',
      department: 'Software Engineering',
      graduationYear: 2016,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      headline: 'Principal Cybersecurity Architect @ TigerIT Bangladesh',
      bio: '10+ years architecting national-scale biometric identification systems, automated border control, and zero-trust enterprise security architectures.',
      currentPosition: 'Principal Security Architect',
      company: 'TigerIT Bangladesh',
      industry: 'National Identity & Cyber Defense',
      location: 'Dhaka, Bangladesh',
      skills: ['Cybersecurity', 'Zero Trust', 'Biometrics', 'Penetration Testing', 'Identity Management', 'Cryptography'],
      experience: [
        { company: 'TigerIT Bangladesh', role: 'Principal Security Architect', period: '2020 - Present', description: 'Securing mission-critical identity servers and cryptographic vaults.' }
      ],
      linkedinUrl: 'https://linkedin.com/in/tariqul-islam-sec',
      availableForMentorship: true,
      mentorshipTopics: ['Cybersecurity Careers', 'Ethical Hacking & Bug Bounty', 'Security Engineering'],
      createdAt: '2025-01-20T12:00:00.000Z',
      updatedAt: '2025-01-20T12:00:00.000Z',
    }
  },

  // STUDENTS (Daffodil International University & Bangladesh)
  {
    id: 'usr_student_1',
    email: 'student@university.edu',
    password: defaultPasswordHash,
    name: 'Kabir Ahmed',
    role: 'student',
    status: 'active',
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-02-01T10:00:00.000Z',
    profile: {
      userId: 'usr_student_1',
      department: 'Computer Science & Engineering',
      graduationYear: 2026,
      avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=face',
      headline: 'Undergraduate CSE Student @ DIU | Competitive Programmer & Full-Stack Developer',
      bio: 'Junior CSE student at Daffodil International University (DSC Campus). President of DIU Competitive Programming Club. Solved 1200+ problems on Codeforces/LeetCode and passionate about building scalable full-stack applications with React and Node.js.',
      location: 'Daffodil Smart City, Dhaka, Bangladesh',
      skills: ['C++', 'Algorithms & Data Structures', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      githubUrl: 'https://github.com/kabir-diu',
      linkedinUrl: 'https://linkedin.com/in/kabir-ahmed-diu',
      availableForMentorship: false,
      createdAt: '2025-02-01T10:00:00.000Z',
      updatedAt: '2025-02-01T10:00:00.000Z',
    }
  },
  {
    id: 'usr_student_2',
    email: 'samira.khan@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Samira Khan',
    role: 'student',
    status: 'active',
    createdAt: '2025-02-02T11:00:00.000Z',
    updatedAt: '2025-02-02T11:00:00.000Z',
    profile: {
      userId: 'usr_student_2',
      department: 'Software Engineering',
      graduationYear: 2026,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      headline: 'Junior Software Engineering Student @ DIU | AI & Bengali NLP Researcher',
      bio: 'Passionate about machine learning and Natural Language Processing for low-resource South Asian languages. Working on Bengali text summarization and sentiment analysis at DIU AI Lab.',
      location: 'Dhaka, Bangladesh',
      skills: ['Python', 'PyTorch', 'Bengali NLP', 'Transformers', 'FastAPI', 'Machine Learning'],
      githubUrl: 'https://github.com/samirakhan-ai',
      availableForMentorship: false,
      createdAt: '2025-02-02T11:00:00.000Z',
      updatedAt: '2025-02-02T11:00:00.000Z',
    }
  },
  {
    id: 'usr_student_3',
    email: 'tanvir.ahmed@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Tanvir Ahmed',
    role: 'student',
    status: 'active',
    createdAt: '2025-02-03T12:00:00.000Z',
    updatedAt: '2025-02-03T12:00:00.000Z',
    profile: {
      userId: 'usr_student_3',
      department: 'Computer Science & Engineering',
      graduationYear: 2027,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face',
      headline: 'Sophomore CSE Student @ DIU | Mobile Developer (Flutter / React Native)',
      bio: 'Building cross-platform mobile apps for local campus services, transport tracking, and student welfare.',
      location: 'Dhanmondi, Dhaka, Bangladesh',
      skills: ['Flutter', 'Dart', 'React Native', 'Firebase', 'Mobile UI/UX'],
      availableForMentorship: false,
      createdAt: '2025-02-03T12:00:00.000Z',
      updatedAt: '2025-02-03T12:00:00.000Z',
    }
  },
  {
    id: 'usr_student_4',
    email: 'nusrat.jahan@diu.edu.bd',
    password: defaultPasswordHash,
    name: 'Nusrat Jahan',
    role: 'student',
    status: 'active',
    createdAt: '2025-02-04T14:00:00.000Z',
    updatedAt: '2025-02-04T14:00:00.000Z',
    profile: {
      userId: 'usr_student_4',
      department: 'Software Engineering',
      graduationYear: 2026,
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop&crop=face',
      headline: 'SWE Senior @ DIU | Product Design & Human-Computer Interaction Lead',
      bio: 'UI/UX enthusiast, Figma wizard, and passionate about crafting accessible digital products for Bangladeshi users.',
      location: 'Dhaka, Bangladesh',
      skills: ['Figma', 'UI/UX Design', 'Design Systems', 'User Testing', 'Tailwind CSS'],
      availableForMentorship: false,
      createdAt: '2025-02-04T14:00:00.000Z',
      updatedAt: '2025-02-04T14:00:00.000Z',
    }
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'evt_1',
    title: 'Bangladesh Tech & Alumni Career Fair 2026',
    description: 'Connect with 30+ leading software companies, fintech giants (bKash, Pathao, Nagad), and IT exporters (Brain Station 23, Therap BD, Optimizely) for on-spot interviews, resume reviews, and engineering tech talks at Daffodil Smart City.',
    date: '2026-09-15',
    time: '10:00 AM - 05:30 PM BST',
    location: 'Auditorium 71, Daffodil Smart City (DSC Campus), Ashulia, Dhaka',
    category: 'Career Fair',
    organizerId: 'usr_admin_1',
    organizerName: 'Prof. Dr. Syed Akhter Hossain (Dean, FSIT)',
    capacity: 650,
    registeredCount: 412,
    tags: ['Career', 'bKash', 'Hiring', 'Fintech', 'SoftwareJobs'],
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop',
    createdAt: '2026-08-01T10:00:00.000Z',
    updatedAt: '2026-08-01T10:00:00.000Z'
  },
  {
    id: 'evt_2',
    title: 'National AI & Bengali NLP Research Summit',
    description: 'Keynote sessions by renowned Bangladeshi AI researchers and diaspora scientists on frontier Large Language Models for Bengali, voice synthesis, and biomedical AI applications.',
    date: '2026-09-22',
    time: '02:00 PM - 07:00 PM BST',
    location: 'International Conference Hall, DIU & Online Live Stream',
    category: 'Tech Talk',
    organizerId: 'usr_teacher_2',
    organizerName: 'Dr. Sheak Rashed Haider Noori',
    capacity: 500,
    registeredCount: 388,
    tags: ['AI', 'BengaliNLP', 'Research', 'MachineLearning', 'DIU'],
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=500&fit=crop',
    createdAt: '2026-08-05T10:00:00.000Z',
    updatedAt: '2026-08-05T10:00:00.000Z'
  },
  {
    id: 'evt_3',
    title: 'National Collegiate Programming Contest (ICPC) Boot Camp',
    description: 'Intensive 3-day algorithmic problem-solving camp featuring national ICPC judges, grandmasters, and alumni coaches from top Bangladeshi tech companies.',
    date: '2026-10-02',
    time: '09:00 AM - 06:00 PM BST',
    location: 'Advanced Computing Lab 4, DSC Campus, Ashulia',
    category: 'Workshop',
    organizerId: 'usr_teacher_1',
    organizerName: 'Prof. Dr. Touhid Bhuiyan',
    capacity: 120,
    registeredCount: 115,
    tags: ['ICPC', 'Algorithms', 'CompetitiveProgramming', 'C++'],
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop',
    createdAt: '2026-08-10T10:00:00.000Z',
    updatedAt: '2026-08-10T10:00:00.000Z'
  },
  {
    id: 'evt_4',
    title: 'FinTech at Scale: Architecting High-Concurrency Systems for bKash',
    description: 'Exclusive masterclass by Tanvir Hasan (Lead Architect @ bKash) on handling 15M+ daily financial transactions with zero downtime, event streaming with Kafka, and disaster recovery.',
    date: '2026-10-18',
    time: '07:30 PM - 09:30 PM BST',
    location: 'Online Interactive Webinar (Zoom & AlumniCollab Portal)',
    category: 'Webinar',
    organizerId: 'usr_alumni_1',
    organizerName: 'Tanvir Hasan (Lead Architect @ bKash)',
    capacity: 800,
    registeredCount: 520,
    tags: ['Fintech', 'bKash', 'Architecture', 'Kafka', 'Java'],
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=500&fit=crop',
    createdAt: '2026-08-12T10:00:00.000Z',
    updatedAt: '2026-08-12T10:00:00.000Z'
  },
  {
    id: 'evt_5',
    title: 'Annual Grand Alumni Reunion Gala & Mentorship Awards 2026',
    description: 'Celebrating 20+ years of university excellence. Reconnect with faculty, batchmates, and outstanding alumni award winners with cultural performances and grand dinner.',
    date: '2026-11-20',
    time: '06:00 PM - 10:30 PM BST',
    location: 'Grand Ballroom, Pan Pacific Sonargaon, Dhaka, Bangladesh',
    category: 'Reunion',
    organizerId: 'usr_admin_1',
    organizerName: 'Daffodil Alumni Association Office',
    capacity: 900,
    registeredCount: 740,
    tags: ['AlumniReunion', 'Networking', 'DIU', 'AwardsNight'],
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=500&fit=crop',
    createdAt: '2026-08-15T10:00:00.000Z',
    updatedAt: '2026-08-15T10:00:00.000Z'
  }
];

export const initialAnnouncements: AnnouncementItem[] = [
  {
    id: 'ann_1',
    title: 'Fall 2026 University Alumni Mentorship Cohort is Now Open!',
    content: 'We are thrilled to announce the launch of our Fall 2026 Mentorship Cohort. Over 75+ esteemed alumni working in top Bangladeshi tech firms (bKash, Pathao, Brain Station 23, Therap BD) and global leaders (Google, Microsoft, Meta) are offering 1-on-1 career guidance, resume critiques, and research advice.',
    authorId: 'usr_admin_1',
    authorName: 'Prof. Dr. Syed Akhter Hossain (Dean, FSIT)',
    authorRole: 'admin',
    category: 'Academic',
    isPinned: true,
    createdAt: '2026-08-25T08:00:00.000Z',
    updatedAt: '2026-08-25T08:00:00.000Z'
  },
  {
    id: 'ann_2',
    title: 'bKash, Brain Station 23 & Therap BD On-Campus Recruitment Drive',
    content: 'Graduating seniors and alumni looking for new career opportunities: On-campus aptitude tests and technical interviews will take place on Sept 18 at Daffodil Smart City. Make sure your AlumniCollab profile is updated with your latest resume and portfolio link.',
    authorId: 'usr_teacher_1',
    authorName: 'Prof. Dr. Touhid Bhuiyan (Head, SWE)',
    authorRole: 'teacher',
    category: 'Career',
    isPinned: true,
    createdAt: '2026-08-24T10:30:00.000Z',
    updatedAt: '2026-08-24T10:30:00.000Z'
  },
  {
    id: 'ann_3',
    title: 'ICT Division & Alumni Innovation Fund: ৳5,00,000 Seed Grants for Student Startups',
    content: 'Applications are now open for student-led and alumni-mentored tech startups. The grant includes ৳5,00,000 equity-free seed capital, lab access at Daffodil Innovation Hub, and mentorship from Bangladeshi angel investors.',
    authorId: 'usr_admin_1',
    authorName: 'DIU Innovation & Incubation Center',
    authorRole: 'admin',
    category: 'Important',
    isPinned: false,
    createdAt: '2026-08-22T14:15:00.000Z',
    updatedAt: '2026-08-22T14:15:00.000Z'
  }
];

export const initialMentorshipRequests: MentorshipRequestItem[] = [
  {
    id: 'req_1',
    studentId: 'usr_student_1',
    mentorId: 'usr_alumni_1',
    student: initialUsers.find(u => u.id === 'usr_student_1'),
    mentor: initialUsers.find(u => u.id === 'usr_alumni_1'),
    topic: 'bKash Software Engineer Preparation & Distributed Systems',
    message: 'Assalamu Alaikum Tanvir Bhai, I am Kabir, 3rd year CSE student at DIU. I have completed projects in Spring Boot and Kafka, and I would love your feedback on my portfolio for bKash backend engineering roles.',
    preferredSchedule: 'Saturday evenings (BST)',
    status: 'Accepted',
    feedback: 'Scheduled for Saturday 8:30 PM BST via Google Meet.',
    createdAt: '2026-08-20T14:30:00.000Z',
    updatedAt: '2026-08-21T09:00:00.000Z'
  },
  {
    id: 'req_2',
    studentId: 'usr_student_2',
    mentorId: 'usr_alumni_3',
    student: initialUsers.find(u => u.id === 'usr_student_2'),
    mentor: initialUsers.find(u => u.id === 'usr_alumni_3'),
    topic: 'Bengali LLM Fine-Tuning & GSoC Proposal Guidance',
    message: 'Hello Rafeul Bhai, I am working on Bengali speech and NLP tokenizers at DIU AI Lab. Seeking your guidance on open-source contributions and preparing a strong GSoC proposal.',
    preferredSchedule: 'Friday afternoons',
    status: 'Pending',
    createdAt: '2026-08-26T16:00:00.000Z',
    updatedAt: '2026-08-26T16:00:00.000Z'
  }
];

export const initialPosts: DiscussionPostItem[] = [
  {
    id: 'post_1',
    authorId: 'usr_alumni_1',
    authorName: 'Tanvir Hasan',
    authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
    authorRole: 'alumni',
    authorDepartment: 'bKash Limited (Class of 2018)',
    title: 'Top 5 things I wish I knew before starting my engineering career at top Bangladeshi Tech Giants',
    content: `When I graduated from DIU in 2018 and started my journey at Brain Station 23 and now bKash, I realized that real-world engineering differs immensely from classroom assignments:

1. **Clean Code & System Design > Complex One-Liners**: In enterprise fintech systems handling millions of transactions, readability, maintainability, and idempotent operations are paramount.
2. **Master Asynchronous Processing & Message Queues**: Learn RabbitMQ, Kafka, and Redis caching early.
3. **Database Indexing & Query Profiling**: 90% of production latency bottlenecks come from unoptimized SQL joins or missing indexes.
4. **Proactive Communication**: In cross-functional teams with Product Managers and DevOps, clear documentation prevents costly rollback incidents.
5. **Leverage the DIU Alumni Network**: Our graduates are in key positions across bKash, Pathao, Therap, TigerIT, and global firms—never hesitate to reach out!

Feel free to ask any questions below regarding preparation for software engineer interviews in Bangladesh!`,
    category: 'Career',
    tags: ['CareerAdvice', 'bKash', 'SoftwareEngineering', 'Fintech', 'BangladeshTech'],
    likesCount: 42,
    likedUserIds: ['usr_student_1', 'usr_student_2', 'usr_student_3', 'usr_teacher_1'],
    commentsCount: 3,
    createdAt: '2026-08-24T12:00:00.000Z',
    updatedAt: '2026-08-24T12:00:00.000Z',
    comments: [
      {
        id: 'comm_1',
        postId: 'post_1',
        authorId: 'usr_student_1',
        authorName: 'Kabir Ahmed',
        authorAvatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=face',
        authorRole: 'student',
        content: 'Tanvir Bhai, this is super insightful! For students targeting bKash or Therap BD, how much weight is given to Competitive Programming vs Project Portfolios?',
        createdAt: '2026-08-24T13:15:00.000Z',
        updatedAt: '2026-08-24T13:15:00.000Z'
      },
      {
        id: 'comm_2',
        postId: 'post_1',
        authorId: 'usr_alumni_1',
        authorName: 'Tanvir Hasan',
        authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
        authorRole: 'alumni',
        content: '@Kabir Competitive programming gives you a solid problem-solving foundation to clear preliminary online screening rounds, but your architectural projects and understanding of databases are what win you the final offer!',
        createdAt: '2026-08-24T14:00:00.000Z',
        updatedAt: '2026-08-24T14:00:00.000Z'
      }
    ]
  },
  {
    id: 'post_2',
    authorId: 'usr_teacher_1',
    authorName: 'Prof. Dr. Touhid Bhuiyan',
    authorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
    authorRole: 'teacher',
    authorDepartment: 'Department of Software Engineering',
    title: 'Guidance on Final Year Projects & Capstone Research for 2026-2027 Cohorts',
    content: `Dear Software Engineering and CSE students:

For the upcoming Capstone and Final Year Design Projects, the department strongly encourages projects that solve real problems in Bangladesh:
- Digital agriculture and supply-chain transparency
- Bengali NLP, OCR, and assistive technologies
- Healthcare information security and tele-medicine
- Micro-merchant financial inclusion solutions

Please connect with alumni mentors on this portal to get industry co-supervisors for your capstone!`,
    category: 'Study',
    tags: ['Capstone', 'SWE', 'Research', 'DIU', 'FinalYearProject'],
    likesCount: 38,
    likedUserIds: ['usr_student_1', 'usr_student_2', 'usr_alumni_2'],
    commentsCount: 1,
    createdAt: '2026-08-25T09:00:00.000Z',
    updatedAt: '2026-08-25T09:00:00.000Z',
    comments: [
      {
        id: 'comm_3',
        postId: 'post_2',
        authorId: 'usr_student_2',
        authorName: 'Samira Khan',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
        authorRole: 'student',
        content: 'Thank you Sir! Our team has proposed a Bengali Medical Dialogue Agent under your guidance.',
        createdAt: '2026-08-25T11:00:00.000Z',
        updatedAt: '2026-08-25T11:00:00.000Z'
      }
    ]
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    userId: 'usr_student_1',
    senderId: 'usr_alumni_1',
    senderName: 'Tanvir Hasan',
    senderAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
    type: 'mentorship_accepted',
    title: 'Mentorship Request Accepted!',
    message: 'Tanvir Hasan (Lead Architect @ bKash) accepted your mentorship request: "bKash Software Engineer Preparation & Distributed Systems".',
    link: '/mentorship',
    isRead: false,
    createdAt: '2026-08-27T10:00:00.000Z'
  },
  {
    id: 'notif_2',
    userId: 'usr_student_1',
    senderId: 'usr_admin_1',
    senderName: 'Prof. Dr. Syed Akhter Hossain',
    senderAvatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
    type: 'announcement',
    title: 'New Campus Announcement',
    message: 'Fall 2026 University Alumni Mentorship Cohort is Now Open!',
    link: '/announcements',
    isRead: false,
    createdAt: '2026-08-25T08:05:00.000Z'
  }
];
