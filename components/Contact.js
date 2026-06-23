'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import emailjs from '@emailjs/browser'

const DynamicMap = dynamic(
  () => import('./ui/interactive-map').then((mod) => mod.AdvancedMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-primary"></div>
      </div>
    )
  }
)

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    propertyName: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("Form submission started...")

    // WhatsApp Formatting
    const waNumber = "918941000583"
    const text = `*Property Partnership Inquiry*\n*Property:* ${formData.propertyName}\n*Partner:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Message:* ${formData.message}\n\n*Sent via:* https://www.hotels4u.in`

    const encodedText = encodeURIComponent(text)
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`

    // Open WhatsApp IMMEDIATELY (to avoid popup blockers)
    window.open(waUrl, '_blank')

    // Trigger WhatsApp only (Email disabled as per request)
    window.open(waUrl, '_blank')

    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" style={{ padding: '100px 5%', background: 'white' }}>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span
            className="font-semibold uppercase tracking-widest text-[0.9rem] mb-4 block"
            style={{ color: 'var(--gold-dark)' }}
          >
            Get In Touch
          </span>
          <h2 className="section-h2">List Your Property</h2>
          <p className="max-w-[600px] mx-auto text-[1.1rem]" style={{ color: 'var(--text-muted)' }}>
            Ready to partner? Contact our team today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-[1200px] mx-auto">
          {/* Form */}
          <div
            className="rounded-[24px] p-12"
            style={{ background: 'var(--beige-light)' }}
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            {submitted ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-playfair text-2xl mb-2">Inquiry Sent!</h3>
                <p style={{ color: 'var(--text-muted)' }}>WhatsApp has been opened to connect with our team. We will also review your details and contact you shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-8 py-3 rounded-full border border-gold-primary text-gold-dark font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {[
                  { label: 'Property Name', name: 'propertyName', type: 'text', placeholder: 'Hotel Name' },
                  { label: 'Your Name', name: 'name', type: 'text', placeholder: 'Full Name' },
                  { label: 'Email', name: 'email', type: 'email', placeholder: 'email@example.com' },
                  { label: 'Phone', name: 'phone', type: 'tel', placeholder: '+91' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block mb-2 font-medium" style={{ color: 'var(--text-dark)' }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full rounded-[12px] font-inter text-base transition-all duration-300"
                      style={{
                        padding: '14px 18px',
                        border: '1.5px solid rgba(212, 175, 55, 0.3)',
                        background: 'white',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--gold-primary)'
                        e.target.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.1)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                        e.target.style.boxShadow = 'none'
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label className="block mb-2 font-medium" style={{ color: 'var(--text-dark)' }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your property..."
                    required
                    className="w-full rounded-[12px] font-inter text-base transition-all duration-300 resize-y"
                    style={{
                      padding: '14px 18px',
                      border: '1.5px solid rgba(212, 175, 55, 0.3)',
                      background: 'white',
                      outline: 'none',
                      minHeight: '150px',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-primary)'
                      e.target.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.1)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-[12px] text-[1.1rem] font-semibold text-white border-none cursor-pointer transition-all duration-300"
                  style={{
                    padding: '16px',
                    background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)'
                    e.target.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'none'
                    e.target.style.boxShadow = 'none'
                  }}
                >
                  Send Partnership Request
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div
            className="pt-5 flex flex-col gap-6"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {[
              {
                icon: '📍',
                title: 'Head Office',
                lines: ['Haridwar, Uttarakhand'],
              },
              {
                icon: '📞',
                title: 'Phone',
                lines: ['+91 8941000583', '+91 8941000584', '+91 8938053133'],
              },
              {
                icon: '✉️',
                title: 'Email',
                lines: ['info@hotels4u.in'],
              },
            ].map((info, i) => (
              <div
                key={i}
                className="flex items-start gap-5 rounded-[12px] p-5"
                style={{ background: 'var(--beige-light)' }}
              >
                <div
                  className="w-[50px] h-[50px] rounded-full flex items-center justify-center text-[1.2rem] flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, var(--gold-pale), white)' }}
                >
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-playfair font-semibold mb-1">{info.title}</h4>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Interactive Map */}
            <div className="relative mt-4 h-[350px] rounded-[24px] overflow-hidden shadow-lg border border-gold-pale/30">
              <DynamicMap
                center={[29.9470548, 78.1590185]}
                zoom={18}
                enableControls={true}
                autoLocate={true}
                markers={[
                  {
                    id: 1,
                    position: [29.9470548, 78.1590185],
                    color: 'gold',
                    size: 'large',
                    popup: {
                      title: 'Uttrakhand Hotels4U',
                      content: 'Head Office: Suvidha Deluxe, Haridwar'
                    }
                  }
                ]}
                style={{ height: '100%', width: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
