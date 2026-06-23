import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Nanda Hills Uttarakhand | Luxury Hill Stay — Book Now',
  description: 'Hotel Nanda Hills — Luxury stay in the hills of Uttarakhand. Book your room online. Group packages, family tours & pilgrimage stays.',
  keywords: ['hotel nanda hills', 'nanda hills haridwar', 'nanda hills hotel', 'nanda hills booking'],
  alternates: { canonical: 'https://www.hotels4u.in/nanda-hills' },
  openGraph: { title: 'Hotel Nanda Hills Uttarakhand', url: 'https://www.hotels4u.in/nanda-hills', images: [{ url: '/images/nandahills/nf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Nanda Hills',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Boutique Luxury Overlooking the Holy City',
  heroImage: '/images/nh/nf.jpeg',
  gallery: [
    '/images/nh/n1.jpeg',
    '/images/nh/n2.jpeg',
    '/images/nh/n3.jpeg',
    '/images/nh/n4.jpeg',
  ],
  about: 'A boutique hotel that redefines luxury with its minimalist design and breathtaking views. Located in the spiritual hub of Haridwar, Hotel Nanda Hills is the preferred choice for business and leisure travelers seeking sophistication.',
  amenities: [
    { title: 'Garden Lounge', icon: '🏡' },
    { title: 'Fine Dining', icon: '🍷' },
    { title: 'Smart Rooms', icon: '📱' },
    { title: 'Concierge Service', icon: '🤵' },
    { title: 'Library', icon: '📚' },
    { title: 'Business Center', icon: '💼' },
    { title: 'Rain Shower', icon: '🚿' },
    { title: 'High-speed Wi-Fi', icon: '📶' }
  ],
  rooms: [
    { type: 'Standard Boutique', price: '₹2,500', image: '/images/nh/n1.jpeg' },
    { type: 'Hill View Deluxe', price: '₹5,000', image: '/images/nh/n2.jpeg' },
  ]
}

export default function NandaHillsPage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
