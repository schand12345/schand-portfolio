// Icons published by each organisation.
const logos = {
  iSolved: 'isolved.png',
  CyberArk: 'cyberark.svg',
  UWorld: 'uworld.ico',
  'Blue Yonder': 'blueyonder.png',
  'AVEVA Software Solutions': 'aveva.png',
  'Zen Technologies': 'zen.png',
  'University of Hyderabad': 'uoh.png',
  'Flourish Counseling Space': 'flourish.png',
  'Palo Alto Networks': 'paloalto.png',
}

export default function CompanyLogo({ name, className = 'size-5' }) {
  // Matches the start, so "CyberArk (now Palo Alto Networks)" finds CyberArk.
  const key = Object.keys(logos).find((item) => name.startsWith(item))
  if (!key) return null

  // Decorative: the name is always written next to it. White keeps dark logos visible in dark mode.
  return <img src={`${import.meta.env.BASE_URL}logos/${logos[key]}`} alt="" className={`${className} flex-none rounded bg-white object-contain p-px`} />
}
