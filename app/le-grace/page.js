import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Le Grace Haridwar | Luxury Stay — Book Now',
  description: 'Hotel Le Grace — Luxury hotel in Uttarakhand. Book rooms online for best rates. Group bookings, pilgrimage & corporate stays welcome.',
  keywords: ['hotel le grace', 'le grace haridwar', 'le grace hotel booking', 'luxury hotel haridwar'],
  alternates: { canonical: 'https://www.hotels4u.in/le-grace' },
  openGraph: { title: 'Hotel Le Grace Haridwar', url: 'https://www.hotels4u.in/le-grace', images: [{ url: '/images/legrace/lf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Le Grace',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Experience Elegance in the Heart of Haridwar',
  heroImage: '/images/legrace/lf.jpeg',
  gallery: [
    '/images/legrace/l1.jpeg',
    '/images/legrace/l2.jpeg',
    '/images/legrace/l3.jpeg',
    '/images/legrace/l4.jpeg',
  ],
  about: 'Hotel Le Grace offers a perfect blend of luxury and comfort, located in the spiritual heart of Haridwar. Our property is designed for those who appreciate the finer things in life, providing a peaceful escape with stunning views and world-class hospitality.',
  amenities: [
    { title: 'Free Wi-Fi', icon: '📶' },
    { title: 'Rooftop Cafe', icon: '☕' },
    { title: 'Luxury Spa', icon: '🧖‍♀️' },
    { title: 'Mountain View', icon: '🏔️' },
    { title: 'Fine Dining', icon: '🍽️' },
    { title: 'Gym', icon: '💪' },
    { title: 'Valet Parking', icon: '🚗' },
    { title: 'Concierge', icon: '🛎️' }
  ],
  rooms: [
    { type: 'Standard Room', price: '₹2,500', image: '/images/legrace/l1.jpeg' },
    { type: 'Deluxe Room', price: '₹5,000', image: '/images/legrace/l2.jpeg' },
  ]
}

export default function LeGracePage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
