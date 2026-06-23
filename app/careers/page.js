import Navbar from '@/components/Navbar'
import Career from '@/components/Career'
import Footer from '@/components/Footer'
import AOSInit from '@/components/AOSInit'

export const metadata = {
  title: 'Careers | Uttrakhand Hotels4U',
  description: 'Join our team at Uttrakhand Hotels4U. Explore offline job opportunities in Haridwar including Front Office, Managers, Chefs, and more.',
}

export default function CareersPage() {
  return (
    <>
      <AOSInit />
      <Navbar />
      <main className="pt-20">
        <Career />
      </main>
      <Footer />
    </>
  )
}
