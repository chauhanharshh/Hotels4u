'use client'

import React, { useEffect, useState } from 'react'
import ThreeDModel from './ThreeDModel'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        padding: '80px 5%',
        background: '#0a1628',
        isolation: 'isolate',
      }}
    >
      {/* Background Layers */}
      <div className="absolute inset-0 -z-20 marble-texture opacity-20" />

      {/* Floating Orbs and Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute rounded-full"
          style={{
            width: '300px', height: '300px',
            top: '10%', left: '10%',
            background: 'linear-gradient(135deg, rgba(10, 30, 80, 0.4), rgba(201, 168, 76, 0.1))',
            filter: 'blur(60px)',
            animation: 'floatOrbs 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '400px', height: '400px',
            bottom: '10%', right: '5%',
            background: 'linear-gradient(135deg, rgba(13, 31, 60, 0.6), rgba(10, 22, 40, 0.3))',
            filter: 'blur(80px)',
            animation: 'floatOrbs 25s ease-in-out infinite alternate',
          }}
        />
        {[
          { top: '20%', left: '20%', delay: '0s' },
          { bottom: '30%', right: '20%', delay: '-5s' },
          { top: '60%', left: '15%', delay: '-10s' },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: '6px', height: '6px',
              background: 'var(--gold-primary)',
              opacity: 0.4,
              boxShadow: '0 0 20px var(--gold-primary)',
              animation: `floatParticles 15s ease-in-out infinite`,
              animationDelay: pos.delay,
              ...pos,
            }}
          />
        ))}
      </div>

      {/* Subtle Golden Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          width: '120vh',
          height: '120vh',
          background: 'radial-gradient(circle, rgba(201, 168, 76, 0.08) 0%, rgba(10, 22, 40, 0) 70%)',
          animation: 'glowPulse 8s ease-in-out infinite',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-8 items-center justify-center">

          {/* Left Column: 3D Model - Centered */}
          <div className="relative flex justify-center items-center order-1 w-full h-full">
            {/* Large radial glow behind model */}
            <div
              className="absolute pointer-events-none"
              style={{
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle at center, rgba(201,168,76,0.04) 0%, transparent 65%)',
                zIndex: -1,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            />

            <div
              className="relative transition-all duration-700 ease-out flex items-center justify-center"
              style={{
                width: '320px',
                height: '320px',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'scale(1)' : 'scale(0.9)',
              }}
            >
              <ThreeDModel />
            </div>
          </div>

          {/* Right Column: Content */}
          <div
            className="flex flex-col items-start text-left transition-all duration-1000 ease-out order-2"
            style={{
              paddingLeft: '20px',
              justifyContent: 'center',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateX(0)' : 'translateX(50px)',
            }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-6 rounded-full uppercase tracking-widest text-[10px] md:text-xs"
              style={{
                padding: '0.8rem 1.5rem',
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(201, 168, 76, 0.4)',
                color: '#c9a84c',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              }}
            >
              <span style={{ color: 'var(--gold-primary)', fontSize: '0.6rem' }}>★</span>
              Uttarakhand&apos;s Premier Hotel Management Company
              <span style={{ color: 'var(--gold-primary)', fontSize: '0.6rem' }}>★</span>
            </div>

            {/* Title */}
            <h1
              className="hero-title-premium mb-4"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
                lineHeight: 1.1,
                color: '#ffffff',
                letterSpacing: '-1px',
              }}
            >
              <span className="block mb-2">Uttarakhand&apos;s Most Trusted</span>
              <span className="block" style={{ background: 'linear-gradient(135deg, var(--gold-dark), var(--gold-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Hotel Partner
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="transition-all duration-300 mb-8"
              style={{
                fontSize: '1.1rem',
                color: '#a8b8d0',
                lineHeight: 1.7,
                maxWidth: '550px',
                letterSpacing: '0.3px',
              }}
            >
              From Haridwar to everywhere, from boutique stays to heritage resorts —
              we run the operations, you earn the reputation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 md:gap-5">
              <a
                href="/book"
                className="btn-premium-primary relative inline-flex items-center gap-3 rounded-full font-semibold text-white no-underline overflow-hidden"
                style={{
                  padding: '1.1rem 2.2rem',
                  background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                  border: 'none',
                  fontSize: '0.95rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <div className="btn-shine" />
                Book Your Stay
                <span className="btn-arrow">↗</span>
              </a>

              <a
                href="#contact"
                className="btn-premium-secondary relative inline-flex items-center rounded-full font-semibold no-underline overflow-hidden"
                style={{
                  padding: '1.1rem 2.2rem',
                  background: 'transparent',
                  color: 'var(--gold-primary)',
                  border: '2px solid var(--gold-primary)',
                  fontSize: '0.95rem',
                  transition: 'all 0.4s ease',
                }}
              >
                <div className="btn-fill" />
                List Your Property
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade - Blending into deep navy */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{
          height: '60px',
          background: 'linear-gradient(to bottom, transparent, #0a1628)',
          zIndex: 5
        }}
      />
    </section>
  )
}

