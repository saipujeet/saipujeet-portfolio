import type { Project } from '../types/portfolio';

/**
 * Editable featured project catalog & detail-page content.
 * All claims strictly match the verified project descriptions provided.
 */
export const projectsData: Project[] = [
  {
    id: 'foodbridge',
    slug: 'foodbridge',
    title: 'FoodBridge',
    subtitle: 'Smart Time-Aware Surplus Food Distribution & NGO Matching System',
    category: 'Java Full Stack',
    featured: true,
    statusBadge: 'Java Full Stack · H2 In-Memory',
    thumbnailPath: null,
    summary:
      'A Java Full Stack application connecting surplus food donors with nearby NGOs through location-based and time-aware matching, role-specific dashboards, and coordinated delivery workflows.',
    roles: ['Donor', 'NGO', 'Volunteer', 'Admin'],
    stackGroups: [
      {
        label: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Spring WebSocket'],
      },
      { label: 'Database', items: ['H2 Database'] },
      {
        label: 'Frontend',
        items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Axios', 'React Router', 'Leaflet'],
      },
    ],
    allStack: [
      'Java 17',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Spring WebSocket',
      'H2 Database',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Axios',
      'React Router',
      'Leaflet',
    ],
    highlights: [
      'Donor, NGO, Volunteer, and Admin role-based workflows and dashboards',
      'Location-based NGO matching starting at 5 km and expanding as food time decreases',
      'Time-aware surplus food donation management lifecycle',
      'Pickup and delivery coordination with Leaflet map visualization',
    ],
    honestyNotes: [
      'Current backend uses an in-memory H2 database (not MySQL or persistent production storage).',
      'Does not claim live GPS tracking, AI predictions, fully automated matching, or verified concurrency safety.',
    ],
    screenshots: [
      {
        id: 'fb-dashboard',
        title: 'Role Dashboards',
        caption: 'Add a screenshot of your Donor, NGO, Volunteer, or Admin dashboard.',
        filePath: null,
        placeholderHint: 'public/screenshots/foodbridge/dashboard.png',
      },
      {
        id: 'fb-matching-map',
        title: 'Location & Radius View',
        caption: 'Add a screenshot showing the Leaflet map and NGO matching view.',
        filePath: null,
        placeholderHint: 'public/screenshots/foodbridge/matching-map.png',
      },
      {
        id: 'fb-donation-flow',
        title: 'Donation Management',
        caption: 'Add a screenshot of the donation submission and coordination flow.',
        filePath: null,
        placeholderHint: 'public/screenshots/foodbridge/donation-flow.png',
      },
    ],
    links: {
      github: {
        label: 'View Source on GitHub',
        url: 'https://github.com/saipujeet/food-bridge',
      },
      demo: {
        label: 'Live Demo',
        url: null,
        isPlaceholder: true,
        placeholderNote: 'Not publicly deployed yet. Add URL in src/data/projects.ts when available.',
      },
      apiDocs: {
        label: 'API Documentation',
        url: null,
        isPlaceholder: true,
        placeholderNote: 'Add Swagger / OpenAPI docs URL here once hosted.',
      },
    },
    caseStudy: {
      problem:
        'Surplus food from restaurants, events, or individuals spoils quickly when there is no structured way to notify nearby NGOs and coordinate pickup before the food window expires.',
      solution:
        'FoodBridge provides a unified web platform with dedicated workflows for Donors, NGOs, Volunteers, and Admins. Donations are submitted with location and time sensitivity, matched initially within a 5 km radius that expands as remaining time decreases, and tracked through structured pickup and delivery coordination dashboards.',
      architecture: {
        summary:
          'Layered Spring Boot 3.2.3 backend communicating over REST (Axios) and WebSocket channels with a React 19 + TypeScript frontend.',
        nodes: [
          {
            id: 'fb-client',
            label: 'React 19 + TypeScript UI',
            subtitle: 'Vite · Tailwind CSS · Leaflet',
            layer: 'client',
            detail:
              'Role-specific dashboards for Donors, NGOs, Volunteers, and Admins using React Router for navigation, Axios for HTTP calls, and Leaflet for map visualization.',
            tags: ['React 19', 'TypeScript', 'Leaflet'],
          },
          {
            id: 'fb-security',
            label: 'Spring Security Layer',
            subtitle: 'Role-Based Access Control',
            layer: 'api',
            detail:
              'Authenticates requests and enforces access boundaries between Donor, NGO, Volunteer, and Admin routes before handing off to controllers.',
            tags: ['Spring Security', 'RBAC'],
          },
          {
            id: 'fb-api',
            label: 'Spring Boot Controllers & Services',
            subtitle: 'Java 17 · REST & Matching Logic',
            layer: 'service',
            detail:
              'Coordinates donation lifecycle management, 5 km initial matching radius expansion as food time decreases, and delivery coordination rules.',
            tags: ['Java 17', 'Spring Boot 3.2.3'],
          },
          {
            id: 'fb-ws',
            label: 'Spring WebSocket',
            subtitle: 'Event Push Layer',
            layer: 'realtime',
            detail:
              'Supports WebSocket messaging between the backend and role dashboards for workflow status updates.',
            tags: ['Spring WebSocket'],
          },
          {
            id: 'fb-db',
            label: 'H2 Database (In-Memory)',
            subtitle: 'Spring Data JPA Persistence',
            layer: 'data',
            detail:
              'Stores entities via Spring Data JPA repositories in an in-memory H2 instance suitable for local development and demos (not persistent production storage).',
            tags: ['Spring Data JPA', 'H2 In-Memory'],
          },
        ],
        connections: [
          'React UI sends typed REST requests via Axios through Spring Security.',
          'Authorized requests execute inside Spring Boot services implementing donation & radius-expansion logic.',
          'Spring Data JPA persists domain entities into the current in-memory H2 database.',
          'Spring WebSocket enables push-based updates to connected client views.',
        ],
      },
      keyFeatures: [
        {
          title: 'Multi-Role Workflows & RBAC',
          description:
            'Separate Donor, NGO, Volunteer, and Admin flows protected by Spring Security role-based access rules.',
        },
        {
          title: 'Time-Aware Radius Matching',
          description:
            'Initial 5 km NGO matching radius that expands as the remaining time window on a surplus donation decreases.',
        },
        {
          title: 'Donation Management',
          description:
            'Structured creation, listing, and status progression for surplus food donations across participating roles.',
        },
        {
          title: 'Delivery Coordination & Dashboards',
          description:
            'Role-specific dashboards combined with Leaflet map views to coordinate pickup and distribution tasks.',
        },
      ],
      challenges: [
        {
          title: 'Separating Four Distinct Role Journeys',
          problem:
            'Donors, NGOs, Volunteers, and Admins each need focused views and must not trigger actions meant for another role.',
          approach:
            'Modeled explicit role permissions with Spring Security on the backend and dedicated route-guarded dashboard views in React Router.',
        },
        {
          title: 'Balancing Proximity and Urgency',
          problem:
            'Matching strictly within a fixed small radius leaves urgent donations unclaimed when nearby NGOs are unavailable.',
          approach:
            'Designed a time-aware radius rule starting at 5 km and expanding as remaining food time shrinks so urgent donations surface to a broader area.',
        },
        {
          title: 'Keeping Storage Scope Honest and Ready to Evolve',
          problem:
            'In-memory H2 keeps setup lightweight for local development and evaluation, but resets data when the server restarts.',
          approach:
            'Relied on Spring Data JPA repository abstractions so persistence remains cleanly decoupled from business logic when migrating to a persistent database later.',
        },
      ],
      implementationDetails: [
        'Java 17 & Spring Boot 3.2.3 backend structured around Spring Data JPA entities and repositories.',
        'Spring Security enforces role-based access across Donor, NGO, Volunteer, and Admin workflows.',
        'Spring WebSocket included for real-time backend-to-client messaging channels.',
        'React 19 + TypeScript frontend bundled with Vite, styled with Tailwind CSS, using Axios and React Router.',
        'Leaflet renders map-based location context for donation and NGO coordination.',
      ],
      currentScopeNote:
        'Scope transparency: FoodBridge currently runs on an in-memory H2 database for development/demo use. Features such as persistent production storage (e.g., MySQL), live GPS tracking, AI-driven forecasting, fully automated matching, and verified concurrency safety are not claimed as completed.',
    },
  },
  {
    id: 'trustpay',
    slug: 'trustpay',
    title: 'TrustPay',
    subtitle: 'Client-Worker Escrow Platform',
    category: 'Full-Stack Web Platform',
    featured: true,
    statusBadge: 'Node.js · PostgreSQL · Prisma',
    thumbnailPath: null,
    summary:
      'A full-stack client-worker escrow platform covering service requests, contracts, e-signatures, milestone-based wallet/escrow funding, fund releases, real-time chat, invoices, and certificates.',
    roles: ['Client', 'Worker'],
    stackGroups: [
      { label: 'Frontend', items: ['React'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'Socket.IO', 'JWT'] },
      { label: 'Data & Platform', items: ['PostgreSQL', 'Prisma', 'Supabase'] },
    ],
    allStack: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'Supabase',
      'Socket.IO',
      'JWT',
    ],
    highlights: [
      'Service requests, structured contracts, and e-signature workflows',
      'Milestone-based escrow wallet funding, fund releases, and transaction history',
      'JWT authentication with role-based client and worker access',
      'Real-time chat and workflow notifications powered by Socket.IO',
    ],
    honestyNotes: [
      'Does not integrate with real payment gateways or process real money transfers.',
      'Does not claim automated fraud detection or production deployment.',
    ],
    screenshots: [
      {
        id: 'tp-contracts',
        title: 'Service Requests & Contracts',
        caption: 'Add a screenshot of the contract creation and e-signature flow.',
        filePath: null,
        placeholderHint: 'public/screenshots/trustpay/contracts.png',
      },
      {
        id: 'tp-milestones',
        title: 'Milestones & Escrow Ledger',
        caption: 'Add a screenshot of the milestone funding and fund release screen.',
        filePath: null,
        placeholderHint: 'public/screenshots/trustpay/milestones.png',
      },
      {
        id: 'tp-chat',
        title: 'Real-Time Chat & Notifications',
        caption: 'Add a screenshot of the Socket.IO client-worker messaging workspace.',
        filePath: null,
        placeholderHint: 'public/screenshots/trustpay/chat.png',
      },
    ],
    links: {
      github: {
        label: 'GitHub Repository',
        url: null,
        isPlaceholder: true,
        placeholderNote: 'Editable placeholder — add your TrustPay repo URL in src/data/projects.ts.',
      },
      demo: {
        label: 'Live Demo',
        url: null,
        isPlaceholder: true,
        placeholderNote: 'Editable placeholder — add your TrustPay demo URL in src/data/projects.ts.',
      },
      apiDocs: {
        label: 'API Documentation',
        url: null,
        isPlaceholder: true,
        placeholderNote: 'Optional — add API documentation URL in src/data/projects.ts.',
      },
    },
    caseStudy: {
      problem:
        'Freelance and contract engagements between clients and workers often lack a structured place to manage agreements, verify milestone deliverables, track staged payments, and keep communication aligned with invoices and records.',
      solution:
        'TrustPay organizes the entire engagement lifecycle inside one platform—from initial service requests and signed contracts to milestone-based wallet/escrow funding, staged fund releases, transaction logs, chat/notifications, invoices, and completion certificates.',
      architecture: {
        summary:
          'Express.js + Node.js API backed by PostgreSQL via Prisma and Supabase, paired with Socket.IO for real-time messaging and a React.js client.',
        nodes: [
          {
            id: 'tp-client',
            label: 'React.js Client',
            subtitle: 'Client & Worker Workspaces',
            layer: 'client',
            detail:
              'Dedicated workflows for service requests, contract review, e-signatures, milestone management, wallet/escrow views, invoices, and certificates.',
            tags: ['React.js'],
          },
          {
            id: 'tp-auth',
            label: 'JWT Auth Middleware',
            subtitle: 'Role-Based Authentication',
            layer: 'api',
            detail:
              'Verifies JSON Web Tokens and enforces client vs. worker permissions across contract, milestone, and wallet endpoints.',
            tags: ['JWT', 'RBAC'],
          },
          {
            id: 'tp-api',
            label: 'Node.js & Express.js API',
            subtitle: 'Contracts · Milestones · Escrow',
            layer: 'service',
            detail:
              'Handles service requests, contract state transitions, e-signatures, milestone funding, fund release records, transaction history, invoices, and certificates.',
            tags: ['Node.js', 'Express.js'],
          },
          {
            id: 'tp-socket',
            label: 'Socket.IO Server',
            subtitle: 'Chat & Notifications',
            layer: 'realtime',
            detail:
              'Delivers real-time client-worker messaging and event notifications tied to active agreements and milestone updates.',
            tags: ['Socket.IO'],
          },
          {
            id: 'tp-db',
            label: 'PostgreSQL + Prisma',
            subtitle: 'Managed via Supabase',
            layer: 'data',
            detail:
              'Strongly typed relational schema via Prisma modeling users, service requests, contracts, e-signatures, milestones, transactions, invoices, and certificates.',
            tags: ['PostgreSQL', 'Prisma', 'Supabase'],
          },
        ],
        connections: [
          'React.js frontend interacts with Express.js REST endpoints authenticated with JWTs.',
          'Node.js service handlers coordinate contract, milestone, and simulated wallet/escrow ledger states.',
          'Prisma ORM executes typed relational operations against PostgreSQL hosted on Supabase.',
          'Socket.IO maintains bidirectional channels for chat messages and live notifications.',
        ],
      },
      keyFeatures: [
        {
          title: 'Service Requests, Contracts & E-Signatures',
          description:
            'Guided workflow turning service requests into formal contracts with e-signature capture before work begins.',
        },
        {
          title: 'Milestones & Escrow Wallet Flow',
          description:
            'Milestone-based funding and fund release workflows with full transaction history tracking inside the platform ledger.',
        },
        {
          title: 'Real-Time Chat & Notifications',
          description:
            'Integrated Socket.IO messaging and notifications keeping client-worker communication linked to the project.',
        },
        {
          title: 'Invoices & Certificates',
          description:
            'Structured records including transaction history, invoices, and completion certificates.',
        },
      ],
      challenges: [
        {
          title: 'Modeling Connected Financial & Contract Entities',
          problem:
            'Contracts, e-signatures, milestones, transactions, invoices, and certificates must stay relationally consistent.',
          approach:
            'Used PostgreSQL with Prisma ORM to maintain strongly typed relationships and clear lifecycle records across every agreement.',
        },
        {
          title: 'Enforcing Strict Client vs. Worker Actions',
          problem:
            'Funding and releasing milestones must only be triggered by authorized roles at valid contract stages.',
          approach:
            'Applied JWT-based role authentication across Express routes so each party only accesses permitted state transitions.',
        },
        {
          title: 'Pairing Async Workflows with Instant Communication',
          problem:
            'Milestone clarifications slow down when chat is disconnected from the contract workspace.',
          approach:
            'Integrated Socket.IO directly alongside the REST API for real-time chat and status notifications.',
        },
      ],
      implementationDetails: [
        'Node.js and Express.js backend exposing structured routes for requests, contracts, milestones, and wallet records.',
        'PostgreSQL database managed via Supabase and accessed through Prisma ORM.',
        'JWT role-based authentication separating client and worker permissions.',
        'Socket.IO powers real-time client-worker chat and workflow notifications.',
        'React.js frontend surfacing contracts, e-signatures, milestone funding, invoices, and certificates.',
      ],
      currentScopeNote:
        'Scope transparency: TrustPay models internal wallet/escrow funding and release workflows. It does not claim live payment gateway integrations, real money transfers, fraud detection, or production deployment details.',
    },
  },
];
