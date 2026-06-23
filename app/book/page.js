'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AOSInit from '@/components/AOSInit'
import Properties, { properties } from '@/components/Properties'

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    hotelName: properties[0]?.name || '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // WhatsApp Formatting
    const waNumber = "918941000583"
    const text = `*Hotel Booking Request*\n*Hotel:* ${formData.hotelName}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Check-in:* ${formData.checkIn}\n*Check-out:* ${formData.checkOut}\n*Guests:* ${formData.guests}\n*Message:* ${formData.message}\n\n*Request Via:* https://www.hotels4u.in/book`

    const encodedText = encodeURIComponent(text)
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`
    
    // Open WhatsApp IMMEDIATELY
    window.open(waUrl, '_blank')

    // Trigger Email API (EmailJS)
    const emailData = {
      from_name: formData.name,
      from_email: formData.email,
      email: formData.email,
      to_email: formData.email,
      reply_to: formData.email,
      phone: formData.phone,
      hotel_name: formData.hotelName,
      checkin: formData.checkIn,
      checkout: formData.checkOut,
      guests: formData.guests,
      message: formData.message,
      subject: `Hotel Booking Request: ${formData.hotelName}`
    }

    const sendEmails = async () => {
      try {
        const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
        const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        const NOTIFICATION_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_NOTIFICATION_TEMPLATE_ID
        const AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID

        if (!SERVICE_ID || !PUBLIC_KEY) {
          console.error("EmailJS Error: Missing Environment Variables")
          return
        }

        emailjs.init(PUBLIC_KEY)

        console.log("Sending Booking Emails...")
        const [res1, res2] = await Promise.all([
          emailjs.send(SERVICE_ID, NOTIFICATION_TEMPLATE_ID, emailData),
          emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, emailData)
        ])
        
        console.log("Owner Notification Status:", res1.status, res1.text)
        console.log("Client Auto-reply Status:", res2.status, res2.text)
      } catch (err) {
        console.error("EmailJS Error:", err)
      }
    }

    sendEmails()

    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen font-inter" style={{ background: 'var(--beige-light)' }}>
      <AOSInit />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-4 px-8 relative text-center" style={{ background: 'linear-gradient(to bottom, var(--cream), var(--beige-primary))' }}>
        <div className="max-w-[1000px] mx-auto pt-10" data-aos="fade-up">
          <span className="font-semibold uppercase tracking-widest text-[0.9rem] mb-4 block" style={{ color: 'var(--gold-dark)' }}>
            Plan Your Trip
          </span>
          <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">Book Your Stay</h1>
          <p className="text-lg max-w-[600px] mx-auto mb-10" style={{ color: 'var(--text-muted)' }}>
            Select a property and send us your booking details. We'll confirm your reservation instantly via WhatsApp.
          </p>
          <a 
            href="#booking-form"
            className="inline-block px-10 py-4 rounded-full font-bold text-lg transition-transform hover:scale-[1.02] shadow-xl"
            style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))', color: 'white' }}
          >
            Book Now
          </a>
        </div>
      </section>

      {/* Show the Properties Component */}
      <Properties paddingTop="20px" />

      {/* Booking Form Section */}
      <section id="booking-form" className="py-24 px-8 relative" style={{ background: 'var(--beige-primary)' }}>
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-playfair font-bold mb-4">Reservation Details</h2>
            <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
              Fill in your details below to finalize your booking inquiry.
            </p>
          </div>

          <div className="bg-white p-10 rounded-[30px] shadow-2xl border border-gold-pale/30" data-aos="zoom-in">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-6">✅</div>
                <h3 className="text-2xl font-playfair font-bold mb-4">Inquiry Received!</h3>
                <p className="text-muted mb-8">We have opened WhatsApp for you to finalize the details. We will also get back to you via email shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 rounded-full border border-[var(--gold-primary)] text-[var(--gold-dark)] font-semibold"
                >
                  Book Another Stay
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase font-bold tracking-widest opacity-60">Select Property</label>
                  <select 
                    name="hotelName"
                    value={formData.hotelName}
                    onChange={handleChange}
                    required
                    className="p-4 bg-[var(--beige-light)] rounded-xl border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)] font-semibold text-lg"
                  >
                    <option value="" disabled>Choose a Hotel</option>
                    {properties.map((prop, idx) => (
                      <option key={idx} value={prop.name}>{prop.name} - {prop.location.replace('📍 ', '')}</option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                      placeholder="Enter your name" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                      placeholder="+91" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Check-in Date</label>
                    <input 
                      type="date" 
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Check-out Date</label>
                    <input 
                      type="date" 
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Number of Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]"
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Guests</option>)}
                      <option value="10+">10+ Guests (Group)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-bold tracking-widest opacity-60">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                      placeholder="email@example.com" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase font-bold tracking-widest opacity-60">Special Requests / Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3" 
                    className="p-3 bg-[var(--beige-light)] rounded-lg border border-[var(--gold-pale)]/50 focus:outline-none focus:border-[var(--gold-primary)]" 
                    placeholder="Any specific requirements?"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full py-4 rounded-xl font-bold text-lg transition-transform hover:scale-[1.02]" 
                  style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))', color: 'white' }}
                >
                  Confirm Booking via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}
