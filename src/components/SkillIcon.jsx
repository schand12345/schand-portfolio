import { DiMsqlServer } from 'react-icons/di'
import { FiCpu, FiCloud, FiCode, FiDatabase, FiGlobe, FiLayers, FiRepeat, FiServer, FiTool } from 'react-icons/fi'
import { SiAngular, SiBitbucket, SiClaude, SiClaudecode, SiCplusplus, SiCss, SiDapr, SiDocker, SiDotnet, SiFastapi, SiGit, SiGithub, SiHtml5, SiJavascript, SiJenkins, SiJira, SiJquery, SiKubernetes, SiModelcontextprotocol, SiMongodb, SiMysql, SiPostgresql, SiPostman, SiProgress, SiPython, SiReact, SiSencha, SiSubversion, SiTypescript } from 'react-icons/si'
import { TbBrandCSharp, TbBrandVisualStudio, TbSql } from 'react-icons/tb'
import { VscAzure, VscAzureDevops } from 'react-icons/vsc'

// [icon, brand colour]. Without a colour the icon follows the text, so dark logos stay visible in dark mode.
const icons = {
  'Claude API': [SiClaude, '#d97757'],
  'Claude Code skills': [SiClaudecode, '#d97757'],
  MCP: [SiModelcontextprotocol],
  'C#': [TbBrandCSharp, '#9b4f96'],
  Python: [SiPython, '#3776ab'],
  'C++': [SiCplusplus, '#00599c'],
  JavaScript: [SiJavascript, '#d4a900'],
  TypeScript: [SiTypescript, '#3178c6'],
  SQL: [TbSql],
  HTML5: [SiHtml5, '#e34f26'],
  'ASP.NET Core': [SiDotnet, '#8a63d2'],
  'ASP.NET MVC': [SiDotnet, '#8a63d2'],
  '.NET Core': [SiDotnet, '#8a63d2'],
  FastAPI: [SiFastapi, '#009688'],
  Dapr: [SiDapr, '#3b5bdb'],
  React: [SiReact, '#149eca'],
  Angular: [SiAngular, '#dd0031'],
  'Ext JS': [SiSencha, '#86bc40'],
  'Kendo UI': [SiProgress, '#5ce500'],
  jQuery: [SiJquery, '#0769ad'],
  CSS: [SiCss, '#8a63d2'],
  'Microsoft Azure': [VscAzure, '#0078d4'],
  Docker: [SiDocker, '#2496ed'],
  Kubernetes: [SiKubernetes, '#326ce5'],
  AKS: [SiKubernetes, '#326ce5'],
  'SQL Server': [DiMsqlServer, '#cc2927'],
  PostgreSQL: [SiPostgresql, '#4169e1'],
  MySQL: [SiMysql, '#4479a1'],
  MongoDB: [SiMongodb, '#47a248'],
  'Cosmos DB': [VscAzure, '#0078d4'],
  'Visual Studio': [TbBrandVisualStudio, '#8a63d2'],
  'Azure DevOps': [VscAzureDevops, '#0078d4'],
  TFS: [VscAzureDevops, '#0078d4'],
  Git: [SiGit, '#f05032'],
  GitHub: [SiGithub],
  Bitbucket: [SiBitbucket, '#2684ff'],
  SVN: [SiSubversion, '#809cc9'],
  Jenkins: [SiJenkins, '#d24939'],
  Postman: [SiPostman, '#ff6c37'],
  JIRA: [SiJira, '#2684ff'],
}

// Group headings get a plain symbol, so groups of ideas rather than products still have one.
const groups = {
  AI: [FiCpu],
  Languages: [FiCode],
  Frameworks: [FiLayers],
  Web: [FiGlobe],
  Cloud: [FiCloud],
  'System Design': [FiServer],
  Databases: [FiDatabase],
  Tools: [FiTool],
  Methodologies: [FiRepeat],
}

export default function SkillIcon({ name, group = false, className = '' }) {
  const [Icon, color] = (group ? groups : icons)[name] ?? []
  if (!Icon) return null

  return <Icon className={`flex-none ${className}`} style={{ color }} aria-hidden="true" />
}
