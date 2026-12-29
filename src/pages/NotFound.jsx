import Button from '../components/Button'
import PageHeader from '../components/PageHeader'

export default function NotFound() {
  return (
    <div className="py-10">
      <PageHeader title="Page not found" intro="That page does not exist." />
      <Button to="/">Back home</Button>
    </div>
  )
}
