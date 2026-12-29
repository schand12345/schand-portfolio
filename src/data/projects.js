import { identityDesign } from './identityDesign'

// `design` is an interactive diagram. `flow` is drawn top to bottom. A step with several items is shown as parallel boxes.
export const projects = [
  {
    slug: 'ai-groomer',
    title: 'AI Groomer',
    summary: 'Parallel Claude agents that get backlog items ready before sprint work begins.',
    tag: 'Level Up hackathon finalist',
    approval: 'isolved',
    tech: ['ASP.NET Core', 'Claude API', 'Azure DevOps', 'Multi-agent'],
    problem:
      'Grooming a backlog item took about an hour, and requirement gaps often surfaced only after work had started.',
    built:
      'An ASP.NET Core Web API that reads Azure DevOps backlog items and runs four Claude agents in parallel. They flag gaps and risks, draft clarifying questions for product owners, estimate effort and suggest high-level test cases. A readiness score is tracked across repeat reviews.',
    result:
      'Grooming time fell from 1 hour to 5 minutes per item. 6 other teams adopted it, and it was a Level Up hackathon finalist.',
    flow: [
      ['Azure DevOps backlog item'],
      ['ASP.NET Core Web API'],
      ['Gaps and risks', 'Clarifying questions', 'Effort estimate', 'Test cases'],
      ['Readiness score'],
      ['Formatted comment for the team'],
    ],
  },
  {
    slug: 'hcm-platform-modernization',
    title: 'HCM platform modernization',
    summary: 'Moving a multi-tenant HCM platform to microservices and Angular 20 microfrontends.',
    tag: 'iSolved',
    approval: 'isolved',
    tech: ['Microservices', 'Angular 20 microfrontends', 'Databricks Lakebase', 'PostgreSQL', 'SQL Server', 'Azure', 'Application Insights', 'Azure DevOps', 'Kubernetes', 'Dapr'],
    problem: 'Legacy functionality had to become faster and more resilient on a platform serving 8M+ users from 195K clients.',
    built: 'Cloud-native microservices and Angular 20 microfrontends on Azure and Kubernetes with Dapr, using SQL Server, PostgreSQL and Databricks Lakebase, delivered through Azure DevOps and observed with Application Insights.',
    result: 'Teams can deploy independently, and response times stay consistently sub-second.',
    flow: [
      ['Angular 20 microfrontends'],
      ['Microservices on Kubernetes with Dapr'],
      ['SQL Server', 'PostgreSQL', 'Databricks Lakebase'],
      ['Application Insights'],
    ],
  },
  {
    slug: 'tax-payment-hub',
    title: 'Tax payment hub',
    summary: 'Tax payment processing on microfrontends and .NET services.',
    approval: 'isolved',
    tech: ['Angular 20', 'PrimeNG', 'C#', '.NET', 'SQL Server'],
    problem:
      'Payment processing and auditing logic was hard to maintain, and tax liability summaries needed to be faster without mixing up tenant data.',
    built:
      'Tax payment processing end to end with Angular 20 and PrimeNG microfrontends and C#/.NET services. SQL Server stored procedures became asynchronous C# methods, and summaries use parallel processing with tenant-aware caching.',
    result:
      'Payment processing delivered, batch auditing is easier to maintain, and summaries are faster while each tenant’s data stays correct.',
    flow: [
      ['Angular 20 microfrontend'],
      ['.NET payment service'],
      ['Parallel processing', 'Tenant-aware cache'],
      ['SQL Server'],
    ],
  },
  {
    slug: 'oidc-sso',
    title: 'OIDC SSO and deep linking',
    summary: 'One sign-in across two HCM platforms.',
    approval: 'isolved',
    tech: ['OIDC', 'OAuth2', 'SSO', '.NET'],
    problem: 'Users moving between two HCM platforms had to sign in again.',
    built:
      'OIDC authentication and single sign-on between the two platforms, plus a deep-linking proof of concept with implementation guides for the team.',
    result: 'Users get secure access across both platforms without signing in again.',
    flow: [
      ['User in platform A'],
      ['OIDC authorization request'],
      ['Identity provider'],
      ['Token validation'],
      ['Deep link into platform B'],
    ],
  },
  {
    slug: 'lakebase-multi-tenant',
    title: 'Multi-tenant data access on Databricks Lakebase',
    summary: 'Tenant isolation for data on Lakebase.',
    approval: 'isolved',
    tech: ['Databricks Lakebase', '.NET', 'Multi-tenancy'],
    problem: 'Many tenants share one data platform, and each must only ever reach its own data.',
    built: 'A multi-tenant data access layer on Databricks Lakebase.',
    result: 'Each tenant’s data is kept isolated and secure.',
    flow: [['Request with tenant identity'], ['Tenant-aware data access'], ['Databricks Lakebase']],
  },
  {
    slug: 'identity-platform',
    title: 'CyberArk Identity platform',
    summary: 'SSO, MFA, provisioning and privileged access for enterprise customers.',
    tech: ['React', 'ASP.NET Core', 'SCIM', 'PAM', 'SailPoint', 'Azure', 'AKS', 'API Management', 'Key Vault', 'Service Bus', 'Azure Monitor'],
    problem:
      'Enterprises need to sign people in safely, keep accounts in step as staff join and leave, and protect privileged credentials.',
    built:
      'SSO, multi-factor authentication, SCIM provisioning, PAM capabilities and SailPoint integration, delivered as microservices with caching and query tuning.',
    result: 'PAM/IAM object fetch latency cut by 65% and API performance improved by 30%.',
    design: identityDesign,
  },
  {
    slug: 'flourish-counseling-space',
    title: 'Flourish Counseling Space',
    summary: 'A live website where clients book counseling sessions.',
    tag: 'Live',
    approval: 'flourish',
    permissionNote: 'Shown with the owner’s permission',
    link: { label: 'Visit the live site', url: 'https://flourishcounselingspace.github.io/fcs' },
    tech: ['Angular', 'Booking', 'Responsive'],
    problem: 'A counseling practice needed a simple way for clients to learn about its services and book a session.',
    built: 'An Angular booking website covering services, counselor profiles and appointment requests.',
    result: 'Live and used by clients for counseling bookings and appointment management.',
    flow: [['Visitor'], ['Services and counselors'], ['Booking request'], ['Appointment']],
  },
  {
    slug: 'stock-screening-agent',
    title: 'Stock screening agent',
    summary: 'A personal AI agent that screens Indian and US investments against strict quality filters.',
    tag: 'Personal project',
    disclaimer: 'Research only. Not financial advice.',
    tech: ['Claude Code agents', 'Web research', 'Markdown reports'],
    problem: 'Comparing stocks, ETFs and mutual funds by hand is slow, and it is easy to bend your own rules.',
    built:
      'A Claude Code agent that gathers current data, calculates valuation, growth and cash flow metrics, and applies fixed quality filters. Every figure carries its source and date.',
    result: 'A ranked research shortlist saved as a report, with risks and data gaps stated plainly.',
    flow: [
      ['Horizon and risk level'],
      ['Gather sourced data'],
      ['Stocks', 'ETFs', 'Mutual funds'],
      ['Quality filters'],
      ['Ranked research report'],
    ],
  },
]
