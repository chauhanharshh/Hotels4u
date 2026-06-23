'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsOfService() {
  return (
    <div className="min-h-screen font-inter" style={{ background: 'var(--beige-light)' }}>
      <Navbar />

      <section className="pt-40 pb-16 px-8 relative" style={{ background: 'linear-gradient(to bottom, var(--cream), var(--beige-primary))' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Terms of Service</h1>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-[800px] mx-auto bg-white p-10 md:p-16 rounded-[30px] shadow-sm border border-gold-pale/30 text-[1.05rem] leading-relaxed" style={{ color: 'var(--text-dark)' }}>
          
          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8 first:mt-0">1. Agreement to Terms</h2>
          <p className="mb-6 opacity-80">
            By accessing or using our website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">2. Booking and Reservations</h2>
          <p className="mb-4 opacity-80">When you make a booking through Uttrakhand Hotels4U, you agree to the following:</p>
          <ul className="list-disc pl-6 mb-6 opacity-80 space-y-2">
            <li>You must provide accurate, current, and complete information during the booking process.</li>
            <li>All bookings are subject to availability and confirmation by the specific property.</li>
            <li>Payment terms, cancellation policies, and house rules vary by property and will be communicated to you prior to confirmation.</li>
          </ul>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">3. Use License</h2>
          <p className="mb-6 opacity-80">
            Permission is granted to temporarily download one copy of the materials (information or software) on Uttrakhand Hotels4U's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">4. Disclaimer</h2>
          <p className="mb-6 opacity-80">
            The materials on Uttrakhand Hotels4U's website are provided on an 'as is' basis. Uttrakhand Hotels4U makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">5. Limitations</h2>
          <p className="mb-6 opacity-80">
            In no event shall Uttrakhand Hotels4U or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Uttrakhand Hotels4U's website.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">6. Governing Law</h2>
          <p className="opacity-80">
            These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Uttarakhand.
          </p>

        </div>
      </section>

      <Footer />
    </div>
  )
}
