import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Suvidha Deluxe Haridwar | Book Now — Best Rates',
  description: 'Hotel Suvidha Deluxe Haridwar — Book your stay online. Luxury rooms near Har Ki Pauri. Best rates for groups, pilgrimage & family stays.',
  keywords: ['hotel suvidha deluxe', 'suvidha deluxe haridwar', 'suvidha hotel haridwar', 'book suvidha hotel'],
  alternates: { canonical: 'https://www.hotels4u.in/suvidha-deluxe' },
  openGraph: { title: 'Hotel Suvidha Deluxe Haridwar', url: 'https://www.hotels4u.in/suvidha-deluxe', images: [{ url: '/images/suvidha/sf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Suvidha Deluxe',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Luxury Meets Tradition Near Har Ki Pauri',
  heroImage: '/images/suvidha/sf.jpeg',
  gallery: [
    '/images/suvidha/s1.jpeg',
    '/images/suvidha/s2.jpeg',
  ],
  about: 'Hotel Suvidha Deluxe is a premier luxury destination in Haridwar, located just a few minutes from the sacred Har Ki Pauri. We offer modern amenities combined with traditional hospitality, making it the perfect choice for families and large groups.',
  amenities: [
    { title: 'Free Wi-Fi', icon: '📶' },
    { title: 'Pure Veg Restaurant', icon: '🍲' },
    { title: 'Room Service', icon: '🛏️' },
    { title: 'Travel Desk', icon: '🗺️' },
    { title: 'AC Rooms', icon: '❄️' },
    { title: 'Parking', icon: '🅿️' },
    { title: 'Lift Facility', icon: '🛗' },
    { title: 'CCTV Security', icon: '🛡️' }
  ],
  rooms: [
    { type: 'Standard AC', price: '₹2,500', image: '/images/suvidha/s1.jpeg' },
    { type: 'Family Suite', price: '₹5,000', image: '/images/suvidha/s2.jpeg' },
  ]
}

export default function SuvidhaDeluxePage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
