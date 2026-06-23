'use client'

import { useState } from 'react'
import Link from 'next/link'
import AOSInit from './AOSInit'
import JsonLd from './JsonLd'
import emailjs from '@emailjs/browser'
import Footer from './Footer'

export default function HotelPageTemplate({ hotelData }) {
  const { name, location, tagline, about, amenities, rooms } = hotelData

  const schema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": name,
    "url": `https://www.hotels4u.in/${hotelData.name.replace('Hotel ', '').toLowerCase().replace(/\s+/g, '-')}`,
    "image": `https://www.hotels4u.in${hotelData.heroImage}`,
    "priceRange": "₹₹-₹₹₹",
    "paymentAccepted": "Cash, Credit Card, UPI, Net Banking",
    "currenciesAccepted": "INR",
    "checkinTime": "12:00",
    "checkoutTime": "11:00",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Haridwar",
      "addressRegion": "Uttarakhand",
      "addressCountry": "IN"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Free WiFi", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Room Service", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Parking", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Restaurant", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Group Booking", "value": true }
    ]
  }
  const [submitted, setSubmitted] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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
    console.log("Hotel booking submission started...")
    
    // WhatsApp Formatting
    const waNumber = "918941000583"
    const text = `*Hotel:* ${name}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Check-in:* ${formData.checkIn}\n*Check-out:* ${formData.checkOut}\n*Guests:* ${formData.guests}\n*Message:* ${formData.message}\n\n*Request Via:* https://www.hotels4u.in`

    const encodedText = encodeURIComponent(text)
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`
    
    // Open WhatsApp IMMEDIATELY (to avoid popup blockers)
    window.open(waUrl, '_blank')

    // Trigger Email API (EmailJS)
    const emailData = {
      from_name: formData.name,
      from_email: formData.email,
      email: formData.email,        // Added as backup
      to_email: formData.email,     // Added as backup
      reply_to: formData.email,     // Good practice
      phone: formData.phone,
      checkin: formData.checkIn,
      checkout: formData.checkOut,
      guests: formData.guests,
      message: formData.message,
      hotel_name: name,
      subject: `Booking Request Raised: ${name}`
    }

    const sendEmails = async () => {
      try {
        const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
        const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        const NOTIFICATION_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_NOTIFICATION_TEMPLATE_ID
        const AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID

        if (!SERVICE_ID || !PUBLIC_KEY) {
          console.error("EmailJS Error: Missing Environment Variables. Please restart your server.")
          return
        }

        emailjs.init(PUBLIC_KEY)

        console.log("Sending Emails...")
        const [res1, res2] = await Promise.all([
          emailjs.send(SERVICE_ID, NOTIFICATION_TEMPLATE_ID, emailData),
          emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, emailData)
        ])
        
        console.log("Owner Notification:", res1.status, res1.text)
        console.log("Client Auto-reply:", res2.status, res2.text)
        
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
      <JsonLd data={schema} />
      
      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10 transition-all duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white text-4xl hover:text-gold-primary transition-colors z-[110]"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage(null)
            }}
          >
            ×
          </button>
          <div className="relative max-w-5xl w-full h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage} 
              alt="Full view" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in duration-300"
            />
          </div>
        </div>
      )}

      <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6 px-8 bg-white/80 backdrop-blur-md border-b border-gold-pale/30">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">
          <Link href="/" className="no-underline flex items-center gap-3 group">
            <img 
              src="/images/logo_h4u.png" 
              alt="H4U Logo" 
              className="w-14 h-14 object-contain" 
            />
            <span className="hidden sm:inline font-playfair font-bold text-2xl" style={{ color: 'var(--gold-dark)' }}>Uttrakhand Hotels4U</span>
          </Link>
          <Link 
            href="/"
            className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 group whitespace-nowrap flex-shrink-0"
            style={{ border: '1.5px solid var(--gold-primary)', color: 'var(--gold-dark)' }}
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div data-aos="fade-right" className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-gold-pale/50 mb-6 shadow-sm">
                <span className="text-gold-dark">📍</span>
                <span className="text-xs md:text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--gold-dark)' }}>{location}</span>
              </div>
              <h1 className="font-playfair font-bold mb-6 leading-tight" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                {name}
              </h1>
              <p className="text-lg md:text-xl italic mb-8 opacity-80" style={{ color: 'var(--text-muted)' }}>
                "{tagline}"
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="#booking"
                  className="inline-block px-10 py-4 rounded-full font-bold text-lg transition-all duration-500 shadow-xl hover:-translate-y-1"
                  style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-dark))', color: 'white' }}
                >
                  Book Your Stay
                </a>
              </div>
            </div>
            
            <div className="relative aspect-[4/3] md:aspect-video lg:aspect-[4/3] rounded-[24px] md:rounded-[30px] overflow-hidden shadow-2xl" data-aos="fade-left">
              {hotelData.heroImage ? (
                <img 
                  src={hotelData.heroImage} 
                  alt={name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 cursor-pointer" 
                  onClick={() => setSelectedImage(hotelData.heroImage)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'var(--beige-primary)' }}>
                  <span className="text-8xl font-playfair italic opacity-10" style={{ color: 'var(--gold-dark)' }}>
                    {name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 px-6 md:px-8 bg-white">
        <div className="max-w-[1000px] mx-auto text-center" data-aos="fade-up">
          <span className="uppercase tracking-[0.3em] text-[0.75rem] md:text-sm font-semibold mb-6 block" style={{ color: 'var(--gold-dark)' }}>
            Exquisite Experience
          </span>
          <h2 className="section-h2 mb-8 md:mb-10 text-3xl md:text-4xl">About The Property</h2>
          <p className="text-base md:text-xl leading-relaxed max-w-[800px] mx-auto opacity-90" style={{ color: 'var(--text-muted)' }}>
            {about}
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      {hotelData.gallery && hotelData.gallery.length > 0 && (
        <section className="py-16 md:py-24 px-4 md:px-8 bg-white border-t border-gold-pale/20">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
              <h2 className="section-h2 text-2xl md:text-3xl">Property Gallery</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {hotelData.gallery.map((img, i) => (
                <div 
                  key={i} 
                  className="relative aspect-square rounded-[16px] md:rounded-[20px] overflow-hidden group shadow-lg cursor-pointer"
                  data-aos="zoom-in"
                  data-aos-delay={i * 100}
                  onClick={() => setSelectedImage(img)}
                >
                  <img 
                    src={img} 
                    alt={`Gallery ${i}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">🔍</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Rooms Section */}
      <section className="py-16 md:py-24 px-6 md:px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
            <h2 className="section-h2 text-2xl md:text-3xl">Curated Accommodations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {rooms.map((room, idx) => (
              <div 
                key={idx} 
                className="group flex flex-col h-full rounded-[24px] md:rounded-[30px] overflow-hidden transition-all duration-500 border border-gold-pale/30 hover:shadow-2xl"
                style={{ background: 'var(--beige-light)' }}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
              >
                <div className="h-64 relative overflow-hidden bg-white/50">
                  {room.image ? (
                    <img 
                      src={room.image} 
                      alt={room.type} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 cursor-pointer" 
                      onClick={() => setSelectedImage(room.image)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'var(--beige-primary)' }}>
                      <span className="text-4xl font-playfair italic opacity-20" style={{ color: 'var(--gold-dark)' }}>{room.type[0]}</span>
                    </div>
                  )}
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-semibold mb-4">{room.type}</h3>
                  <div className="flex-grow"></div>
                  <div className="flex justify-between items-center pt-6 border-t border-gold-pale/50">
                    <div className="flex flex-col">
                      <span className="text-xl font-bold" style={{ color: 'var(--gold-dark)' }}>{room.price}</span>
                      <span className="text-[10px] opacity-60 font-medium uppercase tracking-tight">* Prices may vary</span>
                    </div>
                    <span className="text-sm font-medium uppercase tracking-widest text-muted">Per Night</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Bookings Section */}
      <section className="py-24 px-8" style={{ background: 'var(--beige-primary)' }}>
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="mb-16" data-aos="fade-up">
            <span className="uppercase tracking-[0.2em] text-sm font-bold mb-4 block" style={{ color: 'var(--gold-dark)' }}>
              Bulk Reservations
            </span>
            <h2 className="section-h2 text-4xl mb-6">Group & Corporate Bookings</h2>
            <p className="text-lg max-w-[800px] mx-auto" style={{ color: 'var(--text-muted)' }}>
              We welcome large groups — from pilgrimages and family gatherings to corporate retreats and school trips. Our property is equipped to handle groups of 50 to 500+ people with ease.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: 'Group Tours', icon: '🚌', desc: '50 to 150 people, special group rates and dedicated coordinators.' },
              { title: 'Corporate Retreats', icon: '🏢', desc: 'Seamless team outings, workshops, and high-end offsite meetings.' },
              { title: 'Pilgrimage Groups', icon: '🛕', desc: 'Specialized arrangements for Char Dham and Uttarakhand yatra groups.' }
            ].map((card, i) => (
              <div 
                key={i} 
                className="bg-white p-10 rounded-[30px] border border-gold-pale/30 shadow-sm transition-all duration-300 hover:shadow-xl"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="text-5xl mb-6">{card.icon}</div>
                <h3 className="text-xl font-bold mb-4">{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.desc}</p>
              </div>
            ))}
          </div>

          <div data-aos="zoom-in">
            <a 
              href="#booking"
              className="inline-block px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
              style={{ border: '2px solid var(--gold-primary)', color: 'var(--gold-dark)', background: 'white' }}
            >
              Enquire for Group Booking
            </a>
          </div>
        </div>
      </section>

      {/* Booking/Contact Section */}
      <section id="booking" className="py-24 px-8" style={{ background: 'linear-gradient(to bottom, white, var(--beige-primary))' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl font-playfair font-bold mb-8 leading-tight">Plan Your Ultimate Getaway At {name}</h2>
              <div className="space-y-6">
                {[
                  { label: 'Address', val: location, icon: '📍' },
                  { label: 'Reservations', val: '+91 8941000583, +91 8941000584, +91 8938053133', icon: '📞' },
                  { label: 'Email', val: 'info@hotels4u.in', icon: '✉️' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-sm border border-gold-pale/50 text-xl">{item.icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold opacity-50">{item.label}</p>
                      <p className="font-semibold text-lg">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[30px] shadow-2xl border border-gold-pale/30" data-aos="fade-left">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-6">✅</div>
                  <h3 className="text-2xl font-playfair font-bold mb-4">Inquiry Received!</h3>
                  <p className="text-muted mb-8">We have opened WhatsApp for you to finalize the details. We will also get back to you via email shortly.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 rounded-full border border-gold-primary text-gold-dark font-semibold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase font-bold tracking-widest opacity-60">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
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
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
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
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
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
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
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
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary"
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
                        className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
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
                      rows="4" 
                      className="p-3 bg-beige-light rounded-lg border border-gold-pale/20 focus:outline-none focus:border-gold-primary" 
                      placeholder="Any specific requirements?"
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-lg active:scale-[0.98]" style={{ background: 'var(--text-dark)', color: 'var(--gold-pale)' }}>
                    Book via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  )
}
