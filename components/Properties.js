'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export const properties = [
  {
    badge: 'Haridwar',
    name: 'Hotel Suvidha Deluxe',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 30+ Rooms',
    rating: '⭐ 4.8',
    status: 'Active',
    link: '/suvidha-deluxe',
    isExternal: false,
    images: ['/images/suvidha/sf.jpeg', '/images/suvidha/s1.jpeg', '/images/suvidha/s2.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel Le Grace',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 17 Rooms',
    rating: '⭐ 4.9',
    status: 'Active',
    link: '/le-grace',
    isExternal: false,
    images: ['/images/legrace/lf.jpeg', '/images/legrace/l1.jpeg', '/images/legrace/l2.jpeg', '/images/legrace/l3.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel Pearl Inn',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 10 Rooms',
    rating: '⭐ 4.7',
    status: 'Active',
    link: '/pearl-inn',
    isExternal: false,
    images: ['/images/pi/pf.jpeg', '/images/pi/p1.jpeg', '/images/pi/p2.jpeg', '/images/pi/p3.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel Ray Ban',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 17 Rooms',
    rating: '⭐ 4.6',
    status: 'Active',
    link: '/ray-ban',
    isExternal: false,
    images: ['/images/rayban/rf.jpeg', '/images/rayban/r1.jpeg', '/images/rayban/r2.jpeg', '/images/rayban/r3.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel Nanda Hills',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 10 Rooms',
    rating: '⭐ 4.8',
    status: 'Active',
    link: '/nanda-hills',
    isExternal: false,
    images: ['/images/nh/nf.jpeg', '/images/nh/n1.jpeg', '/images/nh/n2.jpeg', '/images/nh/n3.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel King Plaza',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 10+ Rooms',
    rating: '⭐ 4.5',
    status: 'Active',
    link: '/king-plaza',
    isExternal: false,
    images: ['/images/kp/k1.jpeg', '/images/kp/k2.jpeg', '/images/kp/k3.jpeg', '/images/kp/k4.jpeg']
  },
  {
    badge: 'Haridwar',
    name: 'Hotel Rishabh Ganga',
    location: '📍 Haridwar, Uttarakhand',
    rooms: '🛏️ 10 Rooms',
    rating: '⭐ 4.9',
    status: 'Active',
    link: '/rishabh-ganga',
    isExternal: false,
    images: ['/images/rg/rf.jpeg', '/images/rg/r1.jpeg', '/images/rg/r2.jpeg', '/images/rg/r3.jpeg']
  },
]

function PropertyCard({ prop, index, onImageClick }) {
  const [currentImg, setCurrentImg] = useState(0)
  const hasImages = prop.images && prop.images.length > 0

  useEffect(() => {
    if (!hasImages) return

    const interval = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % prop.images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [hasImages, prop.images?.length])

  return (
    <div
      className="rounded-[20px] overflow-hidden transition-all duration-500 flex flex-col h-full group"
      style={{ background: 'white', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' }}
      data-aos="fade-up"
      data-aos-delay={index * 100}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-12px)'
        e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none'
        e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)'
      }}
    >
      {/* Image Container */}
      <div
        className="h-64 w-full relative overflow-hidden cursor-pointer"
        style={{ background: 'var(--beige-light)' }}
        onClick={() => hasImages && onImageClick(prop.images[currentImg])}
      >
        {hasImages ? (
          <div className="w-full h-full relative">
            {prop.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${prop.name} ${i}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentImg ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                  }`}
                style={{ transitionProperty: 'opacity, transform' }}
              />
            ))}
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">🔍</span>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <span className="text-4xl font-playfair italic" style={{ color: 'var(--gold-dark)' }}>
              {prop.name.split(' ').map((n) => n[0]).join('')}
            </span>
          </div>
        )}
        <div
          className="absolute top-5 right-5 rounded-full text-[0.85rem] font-semibold px-4 py-2 z-10"
          style={{ background: 'white', color: 'var(--gold-dark)', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
        >
          {prop.badge}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="font-playfair font-semibold text-xl mb-3">{prop.name}</h3>
        <div className="flex flex-col gap-1 text-[0.9rem] mb-6 flex-grow" style={{ color: 'var(--text-muted)' }}>
          <span>{prop.location}</span>
          <span>{prop.rooms}</span>
          <span>{prop.rating}</span>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-sm font-semibold" style={{ color: '#22c55e' }}>● Active</span>

          {prop.isExternal ? (
            <a
              href={prop.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full text-[0.9rem] font-semibold no-underline transition-all duration-300"
              style={{ border: '1.5px solid var(--gold-primary)', color: 'var(--gold-dark)', background: 'transparent' }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--gold-primary)'
                e.target.style.color = 'white'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent'
                e.target.style.color = 'var(--gold-dark)'
              }}
            >
              View Details
            </a>
          ) : (
            <Link
              href={prop.link}
              className="px-6 py-2 rounded-full text-[0.9rem] font-semibold no-underline transition-all duration-300"
              style={{ border: '1.5px solid var(--gold-primary)', color: 'var(--gold-dark)', background: 'transparent' }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--gold-primary)'
                e.target.style.color = 'white'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent'
                e.target.style.color = 'var(--gold-dark)'
              }}
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Properties({ paddingTop = '100px' }) {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section
      id="properties"
      style={{
        padding: `${paddingTop} 5% 100px`,
        background: 'linear-gradient(to bottom, var(--beige-primary), var(--cream))',
      }}
    >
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

      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span
            className="font-semibold uppercase tracking-widest text-[0.9rem] mb-4 block"
            style={{ color: 'var(--gold-dark)' }}
          >
            Our Portfolio
          </span>
          <h2 className="section-h2">Featured Properties</h2>
          <p className="max-w-[600px] mx-auto text-[1.1rem]" style={{ color: 'var(--text-muted)' }}>
            Discover our curated collection of premium properties managed across Uttarakhand.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop, i) => (
            <PropertyCard key={i} prop={prop} index={i} onImageClick={setSelectedImage} />
          ))}
        </div>
      </div>
    </section>
  )
}

