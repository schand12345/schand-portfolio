// Newest first.
export const experience = [
  {
    company: 'iSolved',
    role: 'Principal Software Engineer',
    location: 'Hyderabad, Telangana',
    dates: 'Nov 2025 – Present',
    approval: 'isolved',
    problem: 'A large multi-tenant HCM platform serving 8M+ users from 195K clients needed to stay fast while legacy functionality moved to a modern architecture.',
    built: [
      'Cloud-native microservices and Angular 20 microfrontends, including tax payment processing end to end.',
      'OIDC authentication and single sign-on between two HCM platforms.',
      'AI Groomer, which runs Claude agents in parallel to prepare backlog items.',
    ],
    impact: [
      'Consistent sub-second response times through performance tuning.',
      'Backlog grooming cut from 1 hour to 5 minutes per item (AI Groomer, Level Up hackathon finalist).',
      '6 other teams adopted AI Groomer, cutting their grooming time by 90%.',
    ],
    tech: ['Angular 20', 'TypeScript', 'C#', '.NET Core', 'Python', 'Microservices', 'SQL Server', 'PostgreSQL', 'Cosmos DB', 'Databricks Lakebase', 'Docker', 'Kubernetes', 'CI/CD', 'Azure', 'Application Insights', 'Azure DevOps', 'Dapr', 'Claude API'],
  },
  {
    company: 'CyberArk',
    nowPartOf: 'Palo Alto Networks',
    role: 'Senior Full Stack Developer',
    location: 'Hyderabad, Telangana',
    dates: 'Mar 2021 – Oct 2025',
    problem: 'Enterprises needed to sign people in securely, keep accounts in step as staff join and leave, and protect privileged credentials, without slow screens.',
    built: [
      'SSO, multi-factor authentication and SCIM-based onboarding and offboarding.',
      'PAM functionality for privileged accounts, with SailPoint identity governance integration.',
      'IAM microservices deployed on Azure Kubernetes Service.',
    ],
    impact: [
      'PAM/IAM object fetch latency reduced by 65% with caching.',
      'API performance improved by 30% through index and query optimization.',
      'Better user experience from paginated APIs.',
    ],
    tech: ['React', 'TypeScript', 'Ext JS', 'ASP.NET Core', 'Python', 'Microservices', 'SQL Server', 'PostgreSQL', 'Docker', 'Kubernetes', 'CI/CD', 'Azure', 'AKS', 'API Management', 'Key Vault', 'Service Bus', 'Azure Monitor'],
  },
  {
    company: 'UWorld',
    role: 'Senior Software Developer',
    location: 'Hyderabad, Telangana',
    dates: 'Mar 2020 – Mar 2021',
    problem: 'Medical students in the US needed an engaging way to prepare for exams, and schools needed to manage their classes and users.',
    built: [
      'Multimedia training content: videos, interactive modules and simulations.',
      'Test creation and practice for students, plus administration for schools and classes.',
      'Role-based access control for admins, faculty and students.',
    ],
    impact: [
      'Learner engagement up 35%, with improved knowledge retention.',
      'A design based on SOLID principles that could absorb growing traffic.',
    ],
    tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'Web API', 'Azure', 'SQL Server'],
  },
  {
    company: 'Blue Yonder',
    role: 'Software Engineer Intermediate',
    location: 'Hyderabad, Telangana',
    dates: 'Jan 2017 – Mar 2020',
    problem: 'A supply chain store operations product had to handle growing traffic while staying responsive and secure.',
    built: [
      'Order, item and food management modules.',
      'Redis, Memcached and CDN caching.',
      'JWT authentication with expiry and refresh token flows across microservices.',
    ],
    impact: [
      'API performance improved by 30%.',
      'Seamless, secure user sessions across services.',
    ],
    tech: ['C#', 'Web API', 'Entity Framework', 'Microservices', 'SQL Server', 'Redis', 'Memcached', 'Ext JS', 'jQuery'],
  },
  {
    company: 'AVEVA Software Solutions',
    role: 'Software Engineer',
    location: 'Hyderabad, Telangana',
    dates: 'Jan 2015 – Dec 2016',
    problem: 'Engineering teams in different locations needed to share design information concurrently, under differing security requirements.',
    built: [
      'A WCF communication channel over HTTP, TCP and WSHttp.',
      'A tree model of the location hierarchy, traversed with BFS and DFS to deliver design data.',
    ],
    impact: [
      'Fast, fault-tolerant sharing between hub and child locations.',
    ],
    tech: ['C#', 'C++', 'WCF', 'Web API', 'SQL Server'],
  },
  {
    company: 'Zen Technologies',
    role: 'Software Engineer',
    location: 'Hyderabad, Telangana',
    dates: 'Jan 2012 – Dec 2014',
    problem: 'A war gaming exercise had to be configured centrally and run across several live simulators.',
    built: [
      'High-level and low-level design of the war gaming system.',
      'C#/C++ marshalling to talk to tactical, mortar and tank simulators, with visuals on the OGRE engine.',
    ],
    impact: [
      'One controller station could set up and start the exercise remotely.',
      'Game data was saved for reporting.',
    ],
    tech: ['C#', 'C++', 'WPF', 'WinForms', 'OGRE', 'SQL Server'],
  },
]
