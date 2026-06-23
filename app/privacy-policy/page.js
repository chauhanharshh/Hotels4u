'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen font-inter" style={{ background: 'var(--beige-light)' }}>
      <Navbar />

      <section className="pt-40 pb-16 px-8 relative" style={{ background: 'linear-gradient(to bottom, var(--cream), var(--beige-primary))' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Privacy Policy</h1>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-[800px] mx-auto bg-white p-10 md:p-16 rounded-[30px] shadow-sm border border-gold-pale/30 text-[1.05rem] leading-relaxed" style={{ color: 'var(--text-dark)' }}>
          
          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8 first:mt-0">1. Information We Collect</h2>
          <p className="mb-6 opacity-80">
            We collect information you provide directly to us when you request a booking, subscribe to our newsletter, fill out a form, or communicate with us. This may include your name, email address, phone number, payment information, and any other details you choose to provide.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">2. How We Use Your Information</h2>
          <p className="mb-4 opacity-80">We use the information we collect to:</p>
          <ul className="list-disc pl-6 mb-6 opacity-80 space-y-2">
            <li>Process your bookings and manage your stay at our properties.</li>
            <li>Send you technical notices, updates, security alerts, and support messages.</li>
            <li>Respond to your comments, questions, and customer service requests.</li>
            <li>Communicate with you about products, services, offers, and events offered by Uttrakhand Hotels4U.</li>
          </ul>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">3. Sharing of Information</h2>
          <p className="mb-6 opacity-80">
            We do not share your personal information with third parties except as necessary to fulfill your booking (e.g., with specific hotel management teams), comply with the law, or protect our rights. We may share aggregated or de-identified information that cannot reasonably be used to identify you.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">4. Security</h2>
          <p className="mb-6 opacity-80">
            We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
          </p>

          <h2 className="text-2xl font-playfair font-bold mb-4 mt-8">5. Contact Us</h2>
          <p className="opacity-80">
            If you have any questions about this Privacy Policy, please contact us at: <br/><br/>
            <strong>Email:</strong> info@hotels4u.in<br/>
            <strong>Phone:</strong> +91 8941000583<br/>
            <strong>Address:</strong> Haridwar, Uttarakhand, India - 249401
          </p>

        </div>
      </section>

      <Footer />
    </div>
  )
}
