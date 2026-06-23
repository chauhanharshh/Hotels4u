import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Ray Ban Haridwar | Book Rooms Online — Best Price',
  description: 'Hotel Ray Ban — Premium hotel in Uttarakhand. Book online for best rates. Group bookings, Char Dham yatra packages & corporate stays.',
  keywords: ['hotel ray ban', 'ray ban hotel haridwar', 'rayban hotel', 'hotel ray ban booking'],
  alternates: { canonical: 'https://www.hotels4u.in/ray-ban' },
  openGraph: { title: 'Hotel Ray Ban Haridwar', url: 'https://www.hotels4u.in/ray-ban', images: [{ url: '/images/rayban/rf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Ray Ban',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Modern Comfort Meets Spiritual Haridwar',
  heroImage: '/images/rayban/rf.jpeg',
  gallery: [
    '/images/rayban/r1.jpeg',
    '/images/rayban/r2.jpeg',
    '/images/rayban/r3.jpeg',
    '/images/rayban/rc.jpeg',
  ],
  about: 'Nestled in the heart of Haridwar, the spiritual soul of India, Hotel Ray Ban provides a modern retreat for seekers and travelers alike. We offer a vibrant atmosphere where spiritual energy meets contemporary luxury.',
  amenities: [
    { title: 'Infinity Pool', icon: '🏊‍♂️' },
    { title: 'Organic Kitchen', icon: '🥑' },
    { title: 'Meditation Hall', icon: '📿' },
    { title: 'Adventure Desk', icon: '🛶' },
    { title: 'Cafe Terrace', icon: '🍰' },
    { title: 'Fast Wi-Fi', icon: '⚡' },
    { title: 'Yoga Deck', icon: '🧘‍♀️' },
    { title: 'Bicycle Rental', icon: '🚲' }
  ],
  rooms: [
    { type: 'Solo Traveler Room', price: '₹2,500', image: '/images/rayban/r1.jpeg' },
    { type: 'Comfort Double', price: '₹5,000', image: '/images/rayban/r2.jpeg' },
  ]
}

export default function RayBanPage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
