import Link from 'next/link'
import Button from '@/components/ui/Button'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceCard from '@/components/ui/ServiceCard'
import ValueCard from '@/components/ui/ValueCard'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative text-white py-20 lg:py-32 animate-fade-in bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/bg2.jpg)' }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
        
        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
              Empowering Progress, Engineering Success
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              Welcome to <span className="text-gold-accent-400 font-semibold">Global Group USA</span>, 
              your trusted partner in management and financial engineering consulting for a rapidly 
              changing world. We believe in transforming complex challenges into opportunities for 
              growth, ensuring your organizational and financial goals become shared success stories.
            </p>
            
            {/* Key Highlights */}
            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10 text-left">
              {[
                '30+ years of cross-sector consulting expertise',
                'Global, diverse expert teams delivering measurable results',
                'Holistic solutions for businesses, governments, and nonprofit organizations',
                'Values-led commitment to integrity, professionalism, and tangible impact',
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 text-gold-accent-400 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-base md:text-lg">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-lg md:text-xl text-gold-accent-300 font-serif italic mb-8">
              &quot;Let&apos;s chart a course toward sustainable success together.&quot;
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="primary">
                  Get Started Today
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="secondary">
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeader
              title="Who We Are"
              subtitle="Global Group USA is a leading management and financial engineering consulting firm with a track record that extends across industries and regions."
            />
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our collective expertise harnesses rigorous quantitative analysis, innovative strategy, 
              and deep sectoral knowledge to deliver actionable solutions tailored to each client&apos;s 
              unique context. With 30+ years at the forefront of consulting, we serve enterprises, 
              governments, and NGOs with multilingual, international teams.
            </p>
            <Link href="/about">
              <Button variant="text" size="lg">
                Learn More About Us →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="section-container">
          <SectionHeader
            title="Our Services"
            subtitle="Comprehensive consulting solutions tailored to your unique challenges"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Management Consulting"
              description="Strategic planning, organizational transformation, change management, and leadership development to drive sustainable business performance."
              features={[
                'Strategic Planning and Execution',
                'Organizational Performance',
                'Change Management',
                'Risk Management',
                'Policy & Regulatory Advisory',
              ]}
            />
            <ServiceCard
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Financial Engineering"
              description="Advanced quantitative analytics, corporate finance advisory, and risk management to optimize financial performance and compliance."
              features={[
                'Quantitative Analytics',
                'Corporate Finance Advisory',
                'Risk Management Analytics',
                'Stress-Testing & Compliance',
                'Wealth & Tax Optimization',
              ]}
            />
            <ServiceCard
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Sector-Specific Solutions"
              description="Tailored consulting for wealth management, public sector, renewable energy, and international trade with deep industry expertise."
              features={[
                'Wealth & Asset Management',
                'Public Sector Consulting',
                'Renewable Energy Strategy',
                'International Trade Facilitation',
              ]}
            />
          </div>
          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="primary" size="lg">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide every engagement and relationship"
          />
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="Integrity"
              description="We uphold the highest standards of honesty, transparency, and ethical conduct in all our work."
            />
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="Expertise"
              description="Deep technical knowledge and decades of experience across finance, economics, and strategic management."
            />
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Innovation"
              description="Pioneering new approaches and leveraging cutting-edge tools to solve complex challenges."
            />
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              }
              title="Impact"
              description="Delivering measurable, sustainable results that create lasting value for our clients and stakeholders."
            />
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              title="Diversity"
              description="Embracing diverse perspectives and global talent to foster inclusive, innovative solutions."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-blue text-white">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
            Ready to Transform Your Organization?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let&apos;s discuss how our consulting expertise can help you achieve your strategic goals 
            and drive sustainable success.
          </p>
          <Link href="/contact">
            <Button variant="primary" size="lg">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}

