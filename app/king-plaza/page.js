import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel King Plaza Haridwar | Book Your Stay — Best Price',
  description: 'Hotel King Plaza — Best hotel in Uttarakhand. Luxury rooms, group bookings & pilgrimage packages. Book online for best rates.',
  keywords: ['hotel king plaza', 'king plaza haridwar', 'king plaza hotel booking', 'king plaza uttarakhand'],
  alternates: { canonical: 'https://www.hotels4u.in/king-plaza' },
  openGraph: { title: 'Hotel King Plaza Haridwar', url: 'https://www.hotels4u.in/king-plaza', images: [{ url: '/images/kingplaza/kf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel King Plaza',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Your Royal Gateway to the Divine City',
  heroImage: '/images/kp/k1.jpeg',
  gallery: [
    '/images/kp/k2.jpeg',
    '/images/kp/k3.jpeg',
    '/images/kp/k4.jpeg',
    '/images/kp/k5.jpeg',
  ],
  about: 'Located conveniently near the heart of the city, Hotel King Plaza offers grand rooms and impeccable service. We provide a regal experience for our guests, ensuring every stay is memorable and majestic.',
  amenities: [
    { title: 'Banquet Hall', icon: '🏛️' },
    { title: 'Restaurant', icon: '🍲' },
    { title: 'Travel Desk', icon: '🚆' },
    { title: 'Free Wi-Fi', icon: '📶' },
    { title: 'Room Service', icon: '🛎️' },
    { title: 'Laundry', icon: '🧺' },
    { title: 'Parking', icon: '🅿️' },
    { title: 'AC Rooms', icon: '❄️' }
  ],
  rooms: [
    { type: 'Standard AC', price: '₹2,500', image: '/images/kp/k2.jpeg' },
    { type: 'Executive Room', price: '₹5,000', image: '/images/kp/k3.jpeg' },
  ]
}

export default function KingPlazaPage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
