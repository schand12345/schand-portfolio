// Stops a deploy that would publish anything still awaiting permission.
import { readFileSync } from 'node:fs'
import { approvals } from '../src/data/approvals.js'

const resume = readFileSync(new URL('../resume/resume.html', import.meta.url), 'utf8').toLowerCase()
const namesInResume = { isolved: 'isolved', flourish: 'flourish' }

const problems = Object.entries(approvals)
  .filter(([, item]) => !item.approved)
  .flatMap(([key, item]) => [
    ...(item.visible ? [`${item.label}: visible on the website`] : []),
    ...(resume.includes(namesInResume[key]) ? [`${item.label}: named in the resume PDF`] : []),
  ])

if (problems.length) {
  console.error('Not deploying. Still waiting for approval:')
  problems.forEach((problem) => console.error(`  - ${problem}`))
  console.error('See "Before you publish" in README.md.')
  process.exit(1)
}
console.log('Approvals OK.')
