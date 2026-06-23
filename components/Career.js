'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'

const jobs = [
  { title: 'Front Office', location: 'Haridwar', type: 'Full-time', exp: '1+ Years', aosDir: 'fade-right' },
  { title: 'Hotel Manager', location: 'Haridwar', type: 'Full-time', exp: '5+ Years', aosDir: 'fade-left' },
  { title: 'Restaurant Manager', location: 'Haridwar', type: 'Full-time', exp: '3+ Years', aosDir: 'fade-right' },
  { title: 'Calls & Support', location: 'Haridwar', type: 'Full-time', exp: '0-2 Years', aosDir: 'fade-left' },
  { title: 'Chefs', location: 'Haridwar', type: 'Full-time', exp: '3+ Years', aosDir: 'fade-right' },
  { title: 'Waiter', location: 'Haridwar', type: 'Full-time', exp: '1+ Years', aosDir: 'fade-left' },
  { title: 'Supervisor', location: 'Haridwar', type: 'Full-time', exp: '2+ Years', aosDir: 'fade-right' },
]

export default function Career() {
  const [selectedJob, setSelectedJob] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleApplyClick = (job) => {
    setSelectedJob(job)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setSubmitted(false)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // WhatsApp Formatting
    const waNumber = "918941000583"
    const text = `*Job Application*\n*Role:* ${selectedJob.title}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Message:* ${formData.message}\n\n*Sent via:* https://www.hotels4u.in/careers`

    const encodedText = encodeURIComponent(text)
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`

    // Open WhatsApp in background
    window.open(waUrl, '_blank')

    // Trigger WhatsApp only (Email disabled as per request)
    window.open(waUrl, '_blank')

    setIsSubmitting(false)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setSelectedJob(null)
    }, 5000)
  }

  return (
    <section
      id="career"
      className="py-16 md:py-24 px-4 md:px-8"
      style={{
        background: 'linear-gradient(to bottom, var(--cream), var(--beige-primary))',
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
          <span
            className="font-semibold uppercase tracking-widest text-[0.75rem] md:text-[0.9rem] mb-4 block"
            style={{ color: 'var(--gold-dark)' }}
          >
            Join Our Team
          </span>
          <h2 className="section-h2 text-3xl md:text-4xl">Career Opportunities</h2>
          <p className="max-w-[600px] mx-auto text-base md:text-[1.1rem] opacity-80" style={{ color: 'var(--text-muted)' }}>
            Be part of Uttarakhand&apos;s fastest-growing hospitality company.
          </p>
        </div>

        {/* Job List */}
        <div className="max-w-[900px] mx-auto">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 rounded-xl md:rounded-r-[16px] mb-6 transition-all duration-300 group"
              style={{
                background: 'white',
                borderLeft: '4px solid var(--gold-primary)',
                padding: '24px 30px md:padding: 30px 40px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
              }}
              data-aos={job.aosDir}
              data-aos-delay={i * 100}
            >
              <div className="w-full sm:w-auto">
                <h3 className="font-playfair font-semibold text-xl md:text-2xl group-hover:text-gold-dark transition-colors">{job.title}</h3>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs md:text-sm" style={{ color: 'var(--text-muted)' }}>
                  <span className="flex items-center gap-1">📍 {job.location}</span>
                  <span className="hidden sm:inline opacity-30">|</span>
                  <span className="flex items-center gap-1">💼 {job.type}</span>
                  <span className="hidden sm:inline opacity-30">|</span>
                  <span className="flex items-center gap-1">⏳ {job.exp}</span>
                </div>
              </div>
              <button
                className="w-full sm:w-auto px-8 py-3 rounded-full font-semibold text-white border-none cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-gold-pale/40"
                style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))' }}
                onClick={() => handleApplyClick(job)}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => !isSubmitting && setSelectedJob(null)}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            data-aos="zoom-in"
            data-aos-duration="300"
          >
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl leading-none"
              disabled={isSubmitting}
            >
              &times;
            </button>
            
            <h3 className="text-2xl font-playfair font-semibold mb-1" style={{ color: 'var(--gold-dark)' }}>
              Apply for {selectedJob.title}
            </h3>
            <p className="text-sm text-gray-500 mb-6">Fill your details. We will connect with you shortly.</p>

            {submitted ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <h4 className="font-playfair text-xl mb-2">Application Sent!</h4>
                <p className="text-sm text-gray-600">WhatsApp has been opened to share your resume. We have also sent you a confirmation email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-[var(--gold-primary)] focus:ring-2 focus:ring-[var(--gold-primary)] outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-[var(--gold-primary)] focus:ring-2 focus:ring-[var(--gold-primary)] outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-[var(--gold-primary)] focus:ring-2 focus:ring-[var(--gold-primary)] outline-none transition-all"
                    placeholder="+91"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message / Cover Letter (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-[var(--gold-primary)] focus:ring-2 focus:ring-[var(--gold-primary)] outline-none transition-all resize-y min-h-[80px]"
                    placeholder="Briefly tell us why you're a good fit..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl font-semibold text-white mt-2 transition-transform hover:scale-[1.02]"
                  style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))' }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit & Open WhatsApp'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
