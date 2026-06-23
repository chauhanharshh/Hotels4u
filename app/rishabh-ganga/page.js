import HotelPageTemplate from '@/components/HotelPageTemplate'

export const metadata = {
  title: 'Hotel Rishabh Ganga Haridwar | Ganga View Rooms — Book Now',
  description: 'Hotel Rishabh Ganga — Stay near the holy Ganga in Haridwar. Book pilgrim packages, group tours & luxury rooms. Best rates guaranteed.',
  keywords: ['hotel rishabh ganga', 'rishabh ganga haridwar', 'hotel near ganga haridwar', 'rishabh ganga booking'],
  alternates: { canonical: 'https://www.hotels4u.in/rishabh-ganga' },
  openGraph: { title: 'Hotel Rishabh Ganga Haridwar', url: 'https://www.hotels4u.in/rishabh-ganga', images: [{ url: '/images/rg/rf.jpeg' }] }
}

const hotelData = {
  name: 'Hotel Rishabh Ganga',
  location: 'Haridwar, Uttarakhand',
  tagline: 'Wake Up to the Sound of the Sacred River',
  heroImage: '/images/rg/rf.jpeg',
  gallery: [
    '/images/rg/r1.jpeg',
    '/images/rg/r2.jpeg',
    '/images/rg/r3.jpeg',
    '/images/rg/r4.jpeg',
  ],
  about: 'Hotel Rishabh Ganga offers a unique riverside stay with traditional architecture and modern luxury. Situated directly on the banks of the Ganges, our property provides an unparalleled spiritual experience with the comfort of a luxury hotel.',
  amenities: [
    { title: 'Private Ghat', icon: '🛶' },
    { title: 'Ayurvedic Spa', icon: '🌿' },
    { title: 'Riverfront Suites', icon: '🌅' },
    { title: 'Satsang Hall', icon: '🕉️' },
    { title: 'Yoga Deck', icon: '🧘‍♂️' },
    { title: 'Organic Cafe', icon: '🥗' },
    { title: 'Ganga View', icon: '🌊' },
    { title: 'Pick & Drop', icon: '🚐' }
  ],
  rooms: [
    { type: 'Ganga Heritage', price: '₹2,500', image: '/images/rg/r1.jpeg' },
    { type: 'Luxury Riverfront', price: '₹5,000', image: '/images/rg/r2.jpeg' },
  ]
}

export default function RishabhGangaPage() {
  return <HotelPageTemplate hotelData={hotelData} />
}
