export const profile = {
  name: 'Samrat Kumar Borah',
  role: 'Software Engineer',
  location: 'Bangalore, India',
  email: 'samratborah111@gmail.com',
  phone: '+91 9101053595',
  linkedin: 'LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/samrat-borah11/',
  websiteUrl: 'https://www.samratborah.in/',
  summary:
    'Software Engineer specializing in cross-platform mobile applications using React Native, TypeScript, and Node.js. Experienced in fintech, healthcare, CI/CD automation, scalable architecture, and performance optimization.',
  resumeUrl: '/samrat-kumar-borah-resume.pdf',
};

export const highlights = [
  { value: '90%+', label: 'React Native codebase contribution on RentSavvy' },
  { value: '35%', label: 'faster reimbursement processing for healthcare workflows' },
  { value: '4 hrs', label: 'release cycle after CI/CD automation, down from 2 days' },
  { value: '20%', label: 'screen load-time improvement through rendering and API work' },
];

export const skillGroups = [
  {
    title: 'Mobile',
    tone: 'pine',
    skills: ['React Native', 'React.js', 'Expo', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend',
    tone: 'brass',
    skills: ['Node.js', 'Express.js', 'Prisma', 'REST APIs'],
  },
  {
    title: 'DevOps',
    tone: 'slate',
    skills: ['GitHub Actions', 'Fastlane', 'CircleCI', 'Docker'],
  },
  {
    title: 'Testing & Tools',
    tone: 'rose',
    skills: ['Detox', 'Jest', 'Firebase', 'Postman', 'Git'],
  },
  {
    title: 'Languages',
    tone: 'violet',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++'],
  },
];

export const projects = [
  {
    title: 'RentSavvy',
    type: 'Fintech platform',
    problem:
      'Tenants and property teams needed a reliable mobile-first workflow for installment plans, lease management, and secure rent payment flows in the UAE market.',
    solution:
      'Built core React Native experiences, payment states, reusable TypeScript structure, and release-ready mobile flows across Android and iOS.',
    impact:
      'Contributed to more than 90% of the React Native codebase while improving maintainability and payment journey reliability.',
    stack: ['React Native', 'TypeScript', 'REST APIs', 'Payments', 'App Store', 'Play Store'],
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.tenant.rentsavvy',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/app/id6758211604',
      },
    ],
    featured: true,
  },
  {
    title: 'Healthcare Insurance Platform',
    type: 'US healthcare',
    problem:
      'Insurance reimbursement workflows were slow and operationally heavy for users working through healthcare claims.',
    solution:
      'Engineered React Native workflows focused on clean state handling, predictable API flows, and scalable mobile architecture.',
    impact: 'Reduced reimbursement processing time by 35%.',
    stack: ['React Native', 'TypeScript', 'Healthcare', 'API workflows', 'App Store'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/coremax-cloud/id6739446104',
      },
    ],
    featured: true,
  },
  {
    title: 'CalorieTracker',
    type: 'AI health app',
    problem:
      'Users need fast food logging without turning health tracking into a daily chore.',
    solution:
      'Created an AI-powered React Native app with food recognition, calorie tracking, and health analytics.',
    impact:
      'Turned fragmented nutrition inputs into an approachable mobile health analytics experience.',
    stack: ['React Native', 'AI', 'Health analytics', 'Mobile UX'],
    featured: false,
  },
  {
    title: 'Unibuddy',
    type: 'University management',
    problem:
      'Campus operations need clear dashboards and attendance visibility for daily academic management.',
    solution:
      'Built a live university management platform with dashboards and attendance tracking.',
    impact:
      'Created a centralized interface for operational visibility across university workflows.',
    stack: ['React.js', 'Dashboards', 'Attendance', 'Web app'],
    links: [
      {
        label: 'Live',
        url: 'https://university-management-webapp.vercel.app/',
      },
    ],
    featured: false,
  },
  {
    title: 'samease CLI',
    type: 'Developer tooling',
    problem:
      'Starting a React Native project repeatedly creates avoidable setup time and configuration drift.',
    solution:
      'Published an npm CLI tool that scaffolds React Native projects with ready-to-use structure.',
    impact: 'Reduced project setup time by 70%.',
    stack: ['Node.js', 'npm CLI', 'React Native', 'Automation'],
    featured: false,
  },
];

export const experience = [
  {
    title: 'Software Development Engineer 1',
    company: 'Octopi-labs',
    period: 'Sept 2024 - Present',
    location: 'Bangalore, India',
    points: [
      'Engineered a React Native insurance platform for the US healthcare market, reducing reimbursement processing time by 35%.',
      'Led development of RentSavvy, a UAE fintech platform supporting installment plans, lease management, and secure payment flows.',
      'Designed reusable TypeScript-based architecture to improve scalability and maintainability.',
      'Automated Android and iOS release pipelines using GitHub Actions and Fastlane, reducing release cycles from 2 days to 4 hours.',
      'Optimized rendering and API handling, improving screen load times by 20%.',
    ],
  },
  {
    title: 'Software Development Intern',
    company: 'Octopi-labs',
    period: 'March 2024 - Sept 2024',
    location: 'Bangalore, India',
    points: [
      'Built a React Native wallet application with secure payment workflows, supporting 500+ users within the first month.',
    ],
  },
];

export const achievements = [
  'Participated twice in Hacktoberfest contributing to open-source repositories.',
  'Won multiple coding competitions at the college level.',
  'MCA from Tezpur University and BCA from GIMT Guwahati.',
];

export const projectFilters = ['All', 'Mobile', 'Fintech', 'AI', 'Tooling', 'Web'];
