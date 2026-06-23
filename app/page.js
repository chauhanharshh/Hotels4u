import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Properties from '@/components/Properties'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import AOSInit from '@/components/AOSInit'
import JsonLd from '@/components/JsonLd'

export default function Home() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Hotels4U",
    "url": "https://www.hotels4u.in",
    "logo": "https://www.hotels4u.in/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918941000583",
      "contactType": "reservations",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi"]
    },
    "sameAs": [
      "https://www.facebook.com/hotels4u",
      "https://www.instagram.com/hotels4u.in/"
    ]
  }

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hotels4U Uttarakhand",
    "image": "https://www.hotels4u.in/og-image.jpg",
    "url": "https://www.hotels4u.in",
    "telephone": "+918941000583",
    "priceRange": "₹₹-₹₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Haridwar, Uttarakhand",
      "addressLocality": "Haridwar",
      "addressRegion": "Uttarakhand",
      "postalCode": "249401",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 29.9457,
      "longitude": 78.1642
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "120"
    }
  }

  const agencySchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Hotels4U Tours & Travel",
    "url": "https://www.hotels4u.in/tours",
    "description": "Tour packages for Char Dham Yatra, Rishikesh, Nainital, Mussoorie & Uttarakhand",
    "areaServed": "Uttarakhand, India"
  }

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={localSchema} />
      <JsonLd data={agencySchema} />
      <AOSInit />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Properties />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
