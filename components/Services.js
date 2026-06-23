'use client'

const services = [
  { icon: '🏨', title: 'Hotel Management', desc: 'End-to-end operational management including front office and housekeeping.' },
  { icon: '💻', title: 'PMS Software', desc: 'Proprietary Property Management System with booking engines.' },
  { icon: '🍽️', title: 'Restaurant Software', desc: 'Complete F&B management covering POS and inventory.' },
  { icon: '📈', title: 'Revenue Optimization', desc: 'Dynamic pricing strategies and yield management.' },
  { icon: '✨', title: 'Branding & Marketing', desc: 'Digital marketing and luxury brand positioning.' },
]

export default function Services() {
  return (
    <section id="services" style={{ padding: '100px 5%', background: 'white' }}>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span
            className="font-semibold uppercase tracking-widest text-[0.9rem] mb-4 block"
            style={{ color: 'var(--gold-dark)' }}
          >
            What We Offer
          </span>
          <h2 className="section-h2">Our Services</h2>
          <p className="max-w-[600px] mx-auto text-[1.1rem]" style={{ color: 'var(--text-muted)' }}>
            Comprehensive hospitality solutions powered by technology.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {services.map((svc, i) => (
            <div
              key={i}
              className="rounded-[16px] p-10 text-center transition-all duration-500 cursor-default"
              style={{ background: 'var(--beige-light)' }}
              data-aos="zoom-in"
              data-aos-delay={i * 100}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.background = 'white'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.background = 'var(--beige-light)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-[70px] h-[70px] rounded-full flex items-center justify-center mx-auto mb-5 text-[1.8rem]"
                style={{ background: 'linear-gradient(135deg, var(--gold-pale), white)' }}
              >
                {svc.icon}
              </div>
              <h3 className="font-playfair font-semibold text-lg mb-3">{svc.title}</h3>
              <p className="text-[0.9rem] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
        {/* Travel Partner CTA */}
        <div
          className="mt-20 p-12 rounded-[30px] text-center relative overflow-hidden"
          style={{ background: 'var(--text-dark)' }}
          data-aos="fade-up"
        >
          <div className="relative z-10">
            <span className="text-gold-primary uppercase tracking-[0.2em] font-bold text-xs mb-4 block">Travel Partner</span>
            <h2 className="text-white font-playfair text-3xl md:text-4xl mb-6">Get your assured travels and transport with <span className="text-gold-primary">MapsMyWay</span></h2>
            <a
              href="https://www.mapsmyway.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 rounded-full font-bold text-lg transition-all duration-300"
              style={{ background: 'var(--gold-primary)', color: 'white' }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)'
                e.target.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'none'
                e.target.style.boxShadow = 'none'
              }}
            >
              Explore Packages
            </a>
          </div>
          {/* Subtle background pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--gold-primary) 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
      </div>
    </section>
  )
}
