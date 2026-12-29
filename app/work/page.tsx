import Idea from '@/components/Idea'
import Projects from '@/components/Projects'

export const metadata = { title:'Work' }

export default function Work() {
  return <main className="work-page"><Projects all /><Idea /></main>
}
