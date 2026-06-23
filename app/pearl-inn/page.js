import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Pearl Inn Haridwar | Book Online — Best Rates',
  description: 'Hotel Pearl Inn — Premium hotel in Uttarakhand. Book rooms at best rates. Ideal for pilgrimage groups, families & corporate stays.',
  keywords: ['hotel pearl inn', 'pearl inn haridwar', 'pearl inn booking', 'pearl inn uttarakhand'],
  alternates: { canonical: 'https://www.hotels4u.in/pearl-inn' },
  openGraph: { title: 'Hotel Pearl Inn Haridwar', url: 'https://www.hotels4u.in/pearl-inn', images: [{ url: '/images/pi/pf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Pearl Inn',
  location: 'Haridwar, Uttarakhand',
  tagline: 'A Serene Sanctuary by the Holy Ganges',
  heroImage: '/images/pi/pf.jpeg',
  gallery: [
    '/images/pi/p1.jpeg',
    '/images/pi/p2.jpeg',
    '/images/pi/p3.jpeg',
  ],
  about: 'Experience the spiritual essence of Haridwar with world-class hospitality at Hotel Pearl Inn. Located just steps away from the sacred Har Ki Pauri, our hotel provides a tranquil environment for pilgrims and tourists seeking peace and comfort.',
  amenities: [
    { title: 'Riverside View', icon: '🌊' },
    { title: 'Pure Veg Dining', icon: '🥗' },
    { title: '24/7 Room Service', icon: '🛏️' },
    { title: 'Yoga Center', icon: '🧘‍♂️' },
    { title: 'Ganga Aarti Guide', icon: '🪔' },
    { title: 'Free Wi-Fi', icon: '📶' },
    { title: 'Travel Desk', icon: '🗺️' },
    { title: 'Ayurvedic Spa', icon: '🌿' }
  ],
  rooms: [
    { type: 'Standard Room', price: '₹2,500', image: '/images/pi/p1.jpeg' },
    { type: 'Ganga View Room', price: '₹5,000', image: '/images/pi/p2.jpeg' },
  ]
}

export default function PearlInnPage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
