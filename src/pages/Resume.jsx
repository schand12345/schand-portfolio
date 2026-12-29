import { FiDownload } from 'react-icons/fi'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import { profile } from '../data/profile'

export default function Resume() {
  const { url, fileName } = profile.resume

  return (
    <>
      <PageHeader title="Resume" />
      <div className="mb-6 flex flex-wrap gap-3">
        <Button href={url} download={fileName} icon={FiDownload}>
          Download Resume
        </Button>
        {/* Many phone browsers cannot show a PDF inline, so always offer a direct link. */}
        <Button href={url} variant="outline" target="_blank" rel="noreferrer">
          Open PDF
        </Button>
      </div>
      <object data={url} type="application/pdf" title={`${profile.name} resume`} className="card h-[80vh] w-full overflow-hidden">
        <p className="p-6">Your browser cannot display the PDF here. Use the buttons above to open or download it.</p>
      </object>
    </>
  )
}
