export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_DATA = {
  brand: 'musrat.jsx',
  profile: {
    name: 'Mohd. Musrat',
    nickname: 'Kamran',
    badge: 'Computer Engineering Student | Aspiring Developer',
    subtitlePrefix: 'Building Ideas into',
    subtitleAccent: 'Web Applications',
    intro:
      "I'm passionate about software development, the MERN stack, and problem-solving. I enjoy learning new technologies and building projects that turn ideas into practical solutions.",
    resumeUrl: '/assets/myResume.pdf',
    techHighlights: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/Musrat001' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
      { label: 'Email', href: 'mailto:mohdmusrat733@gmail.com' },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/eggandcode?igsh=MXhtcHF2bWExcnAxeA==',
      },
    ],
  },
  about: {
    headingName: 'Mohd. Musrat',
    paragraphs: [
      'I am a Computer Engineering diploma student at Jamia Millia Islamia, New Delhi, with a passion for software development, problem-solving, and building practical applications.',
      'I enjoy working with JavaScript and the MERN stack to develop web applications, explore backend technologies, and turn ideas into functional projects. I am also strengthening my understanding of data structures and algorithms as I continue my journey toward becoming a skilled software developer.',
    ],
    highlights: [
      {
        id: 'education',
        title: 'Education',
        detail: 'Jamia Millia Islamia, New Delhi',
      },
      {
        id: 'focus',
        title: 'Focus',
        detail: 'Full-Stack Web Development',
      },
      {
        id: 'mindset',
        title: 'Mindset',
        detail: 'Continuous Learning & Building Projects',
      },
    ],
  },
  skills: [
    {
      name: 'JavaScript',
      category: 'Programming Language',
      description:
        'I use JavaScript to build interactive web applications, handle asynchronous operations, work with APIs, and manipulate the DOM.',
      tags: ['ES6+', 'Async / Await', 'API Integration'],
    },
    {
      name: 'Node.js',
      category: 'Backend Development',
      description:
        'I use Node.js to develop backend applications and work with server-side JavaScript. I am expanding my knowledge of backend development and building full-stack projects.',
      tags: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      name: 'React.js',
      category: 'Frontend Development',
      description:
        'I use React to build component-based user interfaces, manage application state, handle events, and create interactive web applications.',
      tags: ['Components', 'Hooks', 'State Management'],
    },
    {
      name: 'MongoDB',
      category: 'Database',
      description:
        'I use MongoDB to store and manage application data in a document-oriented database and integrate it with backend applications using Mongoose.',
      tags: ['NoSQL', 'Mongoose', 'Data Modeling'],
    },
    {
      name: 'HTML & CSS',
      category: 'Frontend Development',
      description:
        'I use HTML and CSS to structure web pages and create responsive layouts, styled components, and modern user interfaces.',
      tags: ['HTML5', 'CSS3', 'Responsive Design'],
    },
    {
      name: 'C / C++',
      category: 'Programming Language',
      description:
        'I have a solid foundation in C and C++, including programming fundamentals, problem-solving, memory management, and understanding how programs work at a lower level.',
      tags: ['OOP', 'Memory Management', 'Problem Solving'],
    },
    {
      name: 'Python',
      category: 'Programming Language',
      description:
        'I use Python to develop programs and explore different libraries for simplifying tasks, solving problems, and building projects efficiently.',
      tags: ['Python Basics', 'Libraries', 'Scripting'],
    },
    {
      name: 'MySQL',
      category: 'Database',
      description:
        'I work with relational databases and SQL queries to perform CRUD operations, retrieve information, and organize structured data efficiently.',
      tags: ['SQL', 'CRUD Operations', 'Relational Database'],
    },
  ],
  projects: [
    {
      id: 'realtime-chat-app',
      name: 'Real-Time Chat Application',
      status: 'Full Stack Project',
      image: '/assets/projects/chat-app.svg',
      imageAlt: 'Real-Time Chat Application interface preview',
      description:
        'A full-stack real-time messaging application built using the MERN stack that enables users to communicate through instant one-to-one messaging, view conversation history, and share images.',
      features: [
        'Secure user authentication using JWT and bcrypt',
        'Instant messaging with Socket.IO',
        'Private one-to-one conversations',
        'Persistent message history using MongoDB',
        'Image sharing with Cloudinary',
        'Responsive interface built with React and Tailwind CSS',
      ],
      techStack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'Tailwind CSS',
        'JWT',
        'Cloudinary',
      ],
      liveUrl: 'https://fronend-of-chat-app.vercel.app',
      githubLinks: [
        { label: 'Frontend', url: 'https://github.com/Musrat001/FronendOfChatApp' },
        { label: 'Backend', url: 'https://github.com/Musrat001/BackendOfChatApp' },
      ],
    },
    {
      id: 'calculator',
      name: 'Calculator',
      status: 'Mini Project',
      image: '/assets/projects/calculator.svg',
      imageAlt: 'Calculator web application preview',
      description:
        'A simple calculator built using HTML, CSS, and JavaScript to perform numeric calculations. This project helped me understand JavaScript event handling, DOM manipulation, and basic mathematical operations.',
      features: [],
      techStack: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://musrat001.github.io/mini-projects-of-js/js%20practice/11_eleven.html',
      githubLinks: [{ label: 'GitHub', url: 'https://github.com/musrat001/mini-projects-of-js' }],
    },
    {
      id: 'weather-app',
      name: 'Weather App',
      status: 'API Integration',
      image: '/assets/projects/weather-app.svg',
      imageAlt: 'Weather App dashboard preview',
      description:
        'A weather application that fetches real-time weather information from an external API and displays relevant weather data. This project helped me understand API integration, asynchronous JavaScript, and dynamic data rendering.',
      features: [],
      techStack: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
      liveUrl: 'https://musrat001.github.io/weatherApp/weatherApp/weatherApp.html',
      githubLinks: [{ label: 'GitHub', url: 'https://github.com/musrat001/weatherApp' }],
    },
  ],
  experience: [
    {
      id: 'mern-builder',
      role: 'Full-Stack MERN Developer (Project-Based)',
      organization: 'Independent Projects & Open Source',
      period: '2025 — Present',
      summary:
        'Designing and shipping full-stack web applications using React, Node.js, Express, and MongoDB, including real-time Socket.IO messaging, JWT authentication, and cloud media integration.',
      highlights: ['MERN Stack', 'REST APIs', 'Real-Time WebSockets'],
    },
    {
      id: 'web-foundations',
      role: 'Frontend & JavaScript Developer',
      organization: 'Self-Directed Engineering Practice',
      period: '2024 — 2025',
      summary:
        'Built interactive browser utilities and API-driven applications while mastering asynchronous JavaScript, DOM manipulation, and responsive CSS layouts.',
      highlights: ['JavaScript ES6+', 'API Integration', 'Responsive UI'],
    },
  ],
  achievements: [
    {
      id: 'chat-app-deployment',
      title: 'End-to-End Full-Stack Chat Deployment',
      badge: 'Full Stack',
      description:
        'Architected, built, and deployed a real-time one-to-one chat application with separated frontend and backend repositories, Socket.IO messaging, and Cloudinary image uploads.',
    },
    {
      id: 'dsa-foundation',
      title: 'Core Programming & DSA Foundation',
      badge: 'Engineering',
      description:
        'Built a strong grounding in C/C++, Python, memory management, and Data Structures & Algorithms alongside relational and NoSQL databases.',
    },
    {
      id: 'eggandcode',
      title: 'Coding Journey & Community Sharing',
      badge: 'Community',
      description:
        'Documenting software development learnings and practical coding projects through @musrat.jsx and EggAndCode.',
    },
  ],
  education: [
    {
      id: 'jmi-diploma',
      degree: 'Diploma in Computer Engineering',
      institution: 'Jamia Millia Islamia, New Delhi',
      status: 'In Progress',
      description:
        'Focused on computer engineering fundamentals, C/C++, Python, relational databases (MySQL), data structures, algorithms, and full-stack web development.',
    },
  ],
  contactChannels: [
    {
      id: 'email',
      label: 'Email',
      value: 'mohdmusrat733@gmail.com',
      href: 'mailto:mohdmusrat733@gmail.com',
      external: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: "Let's have a conversation",
      href: 'https://wa.me/919839795112',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Connect with me professionally',
      href: 'https://www.linkedin.com/',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Explore my projects and code',
      href: 'https://github.com/Musrat001',
      external: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '@musrat.jsx',
      href: 'https://www.instagram.com/',
      external: true,
    },
    {
      id: 'eggandcode',
      label: 'EggAndCode',
      value: 'Follow my coding journey',
      href: 'https://www.instagram.com/eggandcode?igsh=MXhtcHF2bWExcnAxeA==',
      external: true,
    },
  ],
};
