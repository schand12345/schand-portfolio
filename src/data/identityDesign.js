// x and y are percentages of the diagram box. `links` are drawn from the first node to the second.
export const identityDesign = {
  nodes: [
    { id: 'user', name: 'User', x: 26, y: 9, text: 'Employees and administrators signing in to their applications.' },
    { id: 'hr', name: 'HR system', x: 74, y: 9, text: 'The source of truth for who joins, changes role or leaves.' },
    { id: 'sso', name: 'SSO and multi-factor authentication', x: 26, y: 36, text: 'One sign-in across applications, with a second factor to confirm identity.' },
    { id: 'scim', name: 'SCIM provisioning', x: 74, y: 36, text: 'Creates, updates and removes accounts automatically for onboarding and offboarding.' },
    { id: 'platform', name: 'Identity platform services', x: 50, y: 63, text: 'Microservices for authentication, privileged accounts, password rotation and audit logging.' },
    { id: 'pam', name: 'PAM vault', x: 26, y: 90, text: 'Stores and protects privileged accounts, passwords and secrets in Safes.' },
    { id: 'sailpoint', name: 'SailPoint governance', x: 74, y: 90, text: 'Identity governance: who has access to what, and whether they still should.' },
  ],
  links: [
    ['user', 'sso'],
    ['hr', 'scim'],
    ['sso', 'platform'],
    ['scim', 'platform'],
    ['platform', 'pam'],
    ['platform', 'sailpoint'],
  ],
  cloudLabel: 'Runs on Azure',
  cloud: [
    { id: 'azure', name: 'Azure', text: 'The cloud platform hosting the services, with Azure AD and Azure DevOps.' },
    { id: 'aks', name: 'AKS', text: 'Azure Kubernetes Service orchestrates and scales the containerized microservices.' },
    { id: 'apim', name: 'API Management', text: 'The managed front door for the platform APIs.' },
    { id: 'keyvault', name: 'Key Vault', text: 'Keeps keys, secrets and certificates out of code and configuration.' },
    { id: 'servicebus', name: 'Service Bus', text: 'Asynchronous messaging between services.' },
    { id: 'monitor', name: 'Monitor', text: 'Health, logs and alerts for the running services.' },
  ],
}
