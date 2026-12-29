const asset = (file) => `${import.meta.env.BASE_URL}${file}`

export const profile = {
  name: 'Soumyajit Chand',
  title: 'Principal Full-Stack Software Developer',
  location: 'Hyderabad, India',
  headline: 'Building scalable platforms and AI tools teams actually use.',
  subtitle:
    'Principal Full-Stack Software Developer with 15+ years across HCM, identity and access management, supply chain and learning platforms.',
  badges: [
    { text: 'Level Up Hackathon Finalist', note: 'AI Groomer', approval: 'isolved' },
    { text: 'MCA entrance (OJEE) rank 2' },
    { text: 'Microsoft Certified C# Developer' },
    { text: 'IBM TGMC national-level project certification' },
  ],
  // A cut-out with a transparent background, 4:5. The green backdrop comes from Home.jsx.
  portrait: { src: asset('portrait.webp'), alt: 'Soumyajit Chand in a beige blazer' },
  resume: { url: asset('Soumyajit_Chand_Resume.pdf'), fileName: 'Soumyajit_Chand_Resume.pdf' },

  highlights: [
    { text: 'Multi-tenant platform serving 8M+ users from 195K clients', approval: 'isolved' },
    { text: 'OIDC, SSO and identity expertise' },
    { text: 'AI tooling adopted by 6 teams', approval: 'isolved' },
  ],

  stats: {
    experience: { value: '15+', label: 'years experience' },
    scale: { value: '8M+', label: 'users, 195K clients', approval: 'isolved' },
    award: { value: 'AI Groomer', label: 'Level Up hackathon finalist', approval: 'isolved' },
  },

  about: [
    "I'm a full-stack developer who has spent more than 15 years building web and desktop software for HCM, cybersecurity, supply chain and learning platforms. I enjoy the whole journey: working out what is really needed, designing the system, shipping it and keeping it healthy.",
    'Most of my work is in C# and .NET on the back end, with Angular and React on the front end, backed by SQL and NoSQL databases. When I design, I lean on SOLID principles and patterns such as Factory, Builder, Singleton, Decorator, Observer, Facade and Adapter, because code that is easy to change is code that lasts.',
    'Identity is a thread that runs through my career. I have implemented authentication and authorization with OpenID Connect and OAuth2, along with single sign-on, multi-factor authentication and user provisioning.',
    'Lately I have been building AI tools that remove real friction from a team’s week. I like learning new technology most when it turns into something people choose to use.',
  ],

  contact: {
    phoneLabel: '+91 94933 32285',
    phone: 'tel:+919493332285',
    whatsapp: 'https://wa.me/919493332285?text=Hi%20Soumyajit%2C%20I%20found%20your%20portfolio...',
    emailAddress: 'chand.soumyajit24@gmail.com',
    emailSubject: 'Opportunity for Soumyajit Chand',
    linkedin: 'https://www.linkedin.com/in/schand12345/',
    github: 'https://github.com/schand12345',
  },
}

export const mailto = (body) => {
  const { emailAddress, emailSubject } = profile.contact
  const query = `subject=${encodeURIComponent(emailSubject)}`
  return `mailto:${emailAddress}?${query}${body ? `&body=${encodeURIComponent(body)}` : ''}`
}
