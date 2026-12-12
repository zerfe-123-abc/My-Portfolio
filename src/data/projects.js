export const projects = [
  {
    id: 'medhanit-bet',
    number: '01',
    name: 'Medhanit-Bet',
    status: 'In Progress',
    category: 'Pharmacy & Medicine Discovery Platform',
    description:
      'A pharmacy and medicine discovery platform designed to help people find medicines and explore pharmacy availability.',
    features: [
      'Medicine search and discovery',
      'Pharmacy-specific medicine availability',
      'Inventory and batch tracking',
      'Pharmacy locations and map-based selection',
      'Medicine prices and expiry information',
      'Pharmacy management and reporting',
    ],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Leaflet',
      'OpenStreetMap',
    ],
    liveUrl: null,
    githubUrl: null,
    previewType: 'medhanit',
    screenshotPath: null,
    screenshotHint: null,
    caseStudy: {
      overview:
        'Medhanit-Bet is an in-progress full-stack platform connecting patients with local pharmacies by surfacing real-time medicine availability, pricing, expiry dates, and map-based pharmacy locations.',
      problem:
        'Finding whether a specific medicine is in stock at a nearby pharmacy often requires visiting multiple locations in person without knowing availability or pricing upfront.',
      solution:
        'Designing a unified web application where users can search medicines, compare pharmacy availability and prices on an interactive map, and pharmacy staff can manage inventory batches and reporting.',
      contribution:
        'Designing the full-stack architecture, REST APIs, role-based pharmacy management workflows, MongoDB inventory/batch schemas, and Leaflet/OpenStreetMap location integration.',
      decisions:
        'Using MongoDB with Mongoose for flexible batch and expiry tracking, JWT authentication for pharmacy staff accounts, and Leaflet with OpenStreetMap for lightweight, open map-based pharmacy selection.',
    },
  },
  {
    id: 'teamflow',
    number: '02',
    name: 'TeamFlow',
    status: 'Completed & Deployed',
    category: 'Team & Project Management Platform',
    description:
      'A full-stack team and project management platform that helps teams organize projects, coordinate tasks, manage members, and track collaboration.',
    features: [
      'Team creation and management',
      'Invitations and member management',
      'Project and task management',
      'Task comments and activity tracking',
      'Notifications',
      'Role-based access control',
      'Archived projects and teams',
    ],
    technologies: [
      'React',
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    liveUrl: 'https://team-work-eta.vercel.app/',
    githubUrl: 'https://github.com/zerfe-123-abc/TeamWork',
    previewType: 'screenshot',
    screenshotPath: '/images/projects/team-flow.png',
    screenshotHint: 'public/images/projects/teamflow.png',
    caseStudy: {
      overview:
        'TeamFlow is a deployed full-stack collaboration workspace built to help teams structure projects, assign tasks, communicate through comments, and keep track of team activity.',
      problem:
        'Small teams and student groups need a focused workspace to coordinate tasks, manage member roles, and track project progress without switching across fragmented tools.',
      solution:
        'Built a full-stack web application supporting team creation, member invitations, project and task boards, task comments, notifications, role-based permissions, and archiving.',
      contribution:
        'Designed and implemented both the React frontend and the Node.js/Express/MongoDB backend, including JWT authentication and role-based access control.',
      decisions:
        'Structured separate team, project, task, and notification collections in MongoDB with Mongoose, and enforced role-based permissions in Express middleware so only authorized members can manage teams or archive projects.',
    },
  },
  {
    id: 'fintrack',
    number: '03',
    name: 'FinTrack',
    status: 'Completed & Deployed',
    category: 'Personal Finance & Budget Management',
    description:
      'A personal finance tracking application designed to help users manage income, expenses, and budgets while monitoring their financial activity.',
    features: [
      'Income and expense tracking',
      'Transaction management',
      'Monthly category budget monitoring',
      'Interactive financial analytics charts',
    ],
    technologies: [
      'React 19',
      'Vite',
      'Tailwind CSS v4',
      'React Context API',
      'React Router',
      'Recharts',
      'Lucide React',
      'localStorage',
    ],
    liveUrl: 'https://fintrack-two-virid.vercel.app/',
    githubUrl: 'https://github.com/zerfe-123-abc/fintrack',
    previewType: 'screenshot',
    screenshotPath: '/images/projects/finTrack.png',
    screenshotHint: 'public/images/projects/finTrack.png',
    caseStudy: {
      overview:
        'FinTrack is a deployed client-side personal finance application that helps users record income and expenses, set monthly category budgets, and visualize spending patterns.',
      problem:
        'Without a clear view of monthly category limits and transaction history, it is difficult to track where money goes and stay within planned budgets.',
      solution:
        'Built a multi-view React application with a dashboard overview, transaction management, category budget tracking, and Recharts visualizations persisted in localStorage.',
      contribution:
        'Implemented the full frontend application, state management with React Context API, client-side routing with React Router, data visualization with Recharts, and localStorage persistence.',
      decisions:
        'Used React Context API paired with localStorage so users can immediately track transactions and view analytics without requiring account registration or a backend server.',
    },
  },
  {
    id: 'moviehub',
    number: '04',
    name: 'MovieHub',
    status: 'Completed',
    category: 'Movie Discovery Application',
    description:
      'A movie discovery application that helps users explore movies, search for titles, and organize movies they want to watch.',
    features: [
      'Movie discovery',
      'Title search',
      'Movie details view',
      'Saved favorites',
      'Movie information powered by TMDB API',
    ],
    technologies: ['React', 'TMDB API', 'LocalStorage'],
    liveUrl: "https://movie-search-app-phi-eight.vercel.app/",
    githubUrl: "https://github.com/zerfe-123-abc/Movie_Search_App",
    previewType: 'screenshot',
    screenshotPath: '/images/projects/movieHub.png',
    screenshotHint: 'public/images/projects/movieHub.png',
    caseStudy: {
      overview:
        'MovieHub is a React movie discovery application that integrates with the TMDB API so users can browse titles, search for movies, view movie details, and save favorites.',
      problem:
        'Users looking for something to watch need a fast way to search movie titles, inspect key details, and keep a personal list of favorites.',
      solution:
        'Created a clean React interface connected to TMDB API endpoints for discovery and search, with LocalStorage persistence for saved favorites.',
      contribution:
        'Built the React components, integrated TMDB API data fetching, and implemented LocalStorage persistence for saved favorite movies.',
      decisions:
        'Stored saved favorites in browser LocalStorage for instant persistence across sessions without requiring user authentication.',
    },
  },
]
