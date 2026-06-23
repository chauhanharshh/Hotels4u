'use client'

const processSteps = [
  { icon: '🤝', title: 'Partnership', desc: 'We onboard your property with a comprehensive audit and customized management plan tailored to your goals.' },
  { icon: '⚙️', title: 'Integration', desc: 'Our technology suite seamlessly integrates with your existing systems for smooth operations from day one.' },
  { icon: '📊', title: 'Optimization', desc: 'Data-driven strategies continuously optimize revenue, occupancy, and guest satisfaction scores.' },
  { icon: '🌟', title: 'Excellence', desc: 'Ongoing training, quality checks, and brand stewardship ensure consistent 5-star experiences.' },
]

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 5%', background: 'white' }}>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span
            className="font-semibold uppercase tracking-widest text-[0.9rem] mb-4 block"
            style={{ color: 'var(--gold-dark)' }}
          >
            Who We Are
          </span>
          <h2 className="section-h2">About Uttrakhand Hotels4U</h2>
          <p className="max-w-[600px] mx-auto text-[1.1rem]" style={{ color: 'var(--text-muted)' }}>
            We are Uttarakhand&apos;s leading hotel management company, dedicated to transforming
            properties into thriving luxury destinations.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20" data-aos="fade-up" data-aos-delay="100">
          {[
            { num: '20+', label: 'Properties Managed' },
            { num: '9+', label: 'Years Experience' },
            { num: '98%', label: 'Client Satisfaction' },
            { num: '5★', label: 'Average Rating' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="font-playfair font-bold mb-2"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--gold-dark)' }}
              >
                {stat.num}
              </div>
              <div className="text-[0.9rem] font-medium" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {processSteps.map((step, i) => (
            <div
              key={i}
              className="rounded-[20px] p-10 text-center transition-all duration-500 cursor-default"
              style={{
                background: 'var(--beige-light)',
                border: '1px solid rgba(212, 175, 55, 0.1)',
              }}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl"
                style={{ background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.05))' }}
              >
                {step.icon}
              </div>
              <h3 className="font-playfair font-semibold text-xl mb-3">{step.title}</h3>
              <p className="text-[0.95rem] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
