// TODO: Replace 'PASTE_GOOGLE_SEARCH_CONSOLE_CODE_HERE' with actual verification code from
// https://search.google.com/search-console — Add property → HTML tag method → copy content value
// TODO: Replace all +91XXXXXXXXXX with actual WhatsApp/phone number
// TODO: Replace YOUR ADDRESS with actual office address
// TODO: Add real og-image.jpg to /public folder (1200x630px recommended)
// TODO: Submit sitemap at: https://search.google.com/search-console after going live

import './globals.css'

export const metadata = {
  metadataBase: new URL('https://www.hotels4u.in'),
  title: {
    default: 'Hotels4U | Best Hotels in Haridwar, Rishikesh & Uttarakhand',
    template: '%s | Hotels4U Uttarakhand'
  },
  description: 'Book best hotels in Haridwar, Rishikesh, Dehradun & Uttarakhand. Luxury, budget & group bookings. Hotel Suvidha Deluxe, Le Grace, Nanda Hills, Ray Ban, Pearl Inn & more. Best rates guaranteed.',
  keywords: [
    // ── Haridwar Hotels ──
    'hotels in haridwar', 'hotel in haridwar', 'luxury hotels in haridwar',
    'budget hotel haridwar', 'best hotel haridwar', 'cheap hotel haridwar',
    'haridwar hotel booking', 'hotel near har ki pauri', 'hotel near ganga haridwar',
    'haridwar me hotel', 'dharamshala haridwar', 'haridwar stay',
    'pilgrimage hotel haridwar', 'yatra hotel haridwar', 'hotel near mansa devi',

    // ── Rishikesh Hotels ──
    'hotels in rishikesh', 'hotel in rishikesh', 'luxury hotel rishikesh',
    'budget hotel rishikesh', 'hotel near laxman jhula', 'hotel near ram jhula',
    'rishikesh hotel booking', 'resort in rishikesh', 'best hotel rishikesh',

    // ── Dehradun & Uttarakhand ──
    'hotels in dehradun', 'hotel in dehradun', 'hotel booking dehradun',
    'hotels in uttarakhand', 'best hotels uttarakhand', 'luxury hotels uttarakhand',
    'uttarakhand hotel booking', 'uttarakhand tourism hotel',

    // ── Hotel Suvidha Deluxe ──
    'hotel suvidha deluxe', 'suvidha deluxe haridwar', 'suvidha hotel haridwar',
    'hotel suvidha haridwar', 'suvidha deluxe', 'suvidha hotel',

    // ── Hotel Le Grace ──
    'hotel le grace', 'le grace haridwar', 'le grace uttarakhand',
    'hotel le grace booking', 'le grace hotel',

    // ── Hotel Ray Ban ──
    'hotel ray ban', 'ray ban hotel haridwar', 'rayban hotel uttarakhand',
    'hotel rayban', 'ray ban hotel booking',

    // ── Hotel Nanda Hills ──
    'hotel nanda hills', 'nanda hills haridwar', 'nanda hills hotel booking',
    'nanda hills uttarakhand', 'nanda hills resort',

    // ── Hotel Pearl Inn ──
    'hotel pearl inn', 'pearl inn haridwar', 'pearl inn hotel booking',
    'pearl inn uttarakhand',

    // ── Hotel King Plaza ──
    'hotel king plaza', 'king plaza haridwar', 'king plaza hotel booking',
    'king plaza uttarakhand',

    // ── Hotel Rishabh Ganga ──
    'hotel rishabh ganga', 'rishabh ganga haridwar', 'rishabh ganga hotel',
    'rishabh ganga booking', 'hotel near ganga rishikesh',

    // ── Booking Intent ──
    'book your stay', 'book hotel online', 'book room haridwar',
    'book room rishikesh', 'online hotel booking uttarakhand',
    'hotel booking near me', 'best hotel deals uttarakhand',
    'room booking haridwar', 'hotel reservation uttarakhand',

    // ── Taxi & Transport ──
    'book taxi haridwar', 'taxi haridwar to rishikesh', 'cab haridwar',
    'taxi booking uttarakhand', 'haridwar to dehradun taxi',
    'char dham taxi booking', 'cab booking haridwar',

    // ── Tours & Travel ──
    'tour and travels haridwar', 'tours and travels uttarakhand',
    'mapsmyway', 'maps my way tours', 'mapsmyway haridwar',
    'uttarakhand tour packages', 'char dham yatra package',
    'haridwar rishikesh tour package', 'rishikesh adventure tour',
    'nainital tour package', 'mussoorie tour package',
    'valley of flowers tour', 'kedarnath tour package',
    'badrinath tour package', 'char dham yatra booking',

    // ── Group Bookings ──
    'group hotel booking haridwar', 'group booking uttarakhand',
    'group tour haridwar', '100 log hotel haridwar',
    'pilgrimage group booking', 'corporate group booking uttarakhand',
    'bulk hotel booking', 'group stay haridwar',

    // ── Hotel Management & B2B ──
    'hotel management company uttarakhand', 'hotel management software',
    'hotel management software india', 'property management system hotel',
    'hotel pms software', 'hotel management services',
    'list your hotel', 'list hotel with us', 'hotel franchise uttarakhand',
    'partner hotel uttarakhand', 'hotel management company haridwar',
    'apna hotel manage karwao', 'hotel management company india',

    // ── Brand ──
    'hotels4u', 'hotels4u.in', 'uttarakhand hotels4u',
    'hotels 4 u uttarakhand', 'hotels for you uttarakhand',
  ],
  authors: [{ name: 'Hotels4U', url: 'https://www.hotels4u.in' }],
  creator: 'Hotels4U',
  publisher: 'Hotels4U',
  category: 'Hotel & Travel',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.hotels4u.in',
    siteName: 'Hotels4U Uttarakhand',
    title: 'Hotels4U | Best Hotels in Haridwar, Rishikesh & Uttarakhand',
    description: 'Book best hotels in Haridwar, Rishikesh & Uttarakhand. Group bookings, pilgrimage stays, tours & taxi. Best rates guaranteed.',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Hotels4U — Best Hotels in Haridwar & Uttarakhand'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hotels4U | Best Hotels in Haridwar & Uttarakhand',
    description: 'Book hotels, tours & taxi in Haridwar, Rishikesh & Uttarakhand.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.hotels4u.in',
    languages: {
      'en-IN': 'https://www.hotels4u.in',
    }
  },
  verification: {
    google: 'PASTE_GOOGLE_SEARCH_CONSOLE_CODE_HERE',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
